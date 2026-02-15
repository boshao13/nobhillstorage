// server/index.js
import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// ----- Load .env from server/.env or repo-root/.env -----
async function loadEnv() {
  const dotenv = await import("dotenv");
  const serverEnv = path.join(__dirname, ".env");
  const rootEnv = path.join(__dirname, "..", ".env");
  if (fs.existsSync(serverEnv)) {
    dotenv.config({ path: serverEnv });
    return serverEnv;
  } else if (fs.existsSync(rootEnv)) {
    dotenv.config({ path: rootEnv });
    return rootEnv;
  } else {
    dotenv.config();
    return "(default lookup - none found next to server)";
  }
}
const envFrom = await loadEnv();

const app = express();

// ===== CONFIG =====
const PORT = Number(process.env.PORT) || 8081;
const WSS_BASE = "https://api.webselfstorage.com";
const ENTITY_ID = process.env.ENTITY_ID || "1038931";
const API_KEY = process.env.WSS_API_KEY || "";

console.log(`🔧 .env loaded from: ${envFrom}`);
console.log(`🔧 WSS_API_KEY=${API_KEY ? "yes" : "no"}, ENTITY_ID=${ENTITY_ID || "(empty)"}`);

app.use(express.json());

// ----- CORS (manual, Express 5–safe) -----
const ALLOW_ORIGINS = new Set([
  "http://localhost:3000",
  "http://127.0.0.1:3000",
  "http://localhost:8081",
  "http://127.0.0.1:8081",
  "http://localhost:8082",
  "http://127.0.0.1:8082",
]);

app.use((req, res, next) => {
  const origin = req.headers.origin;
  
  // Allow all localhost/127.0.0.1 origins in development
  const isLocalOrigin = origin && (
    origin.startsWith("http://localhost:") || 
    origin.startsWith("http://127.0.0.1:")
  );
  
  if (!origin || isLocalOrigin) {
    if (origin) res.setHeader("Access-Control-Allow-Origin", origin);
    res.setHeader("Vary", "Origin");
    res.setHeader(
      "Access-Control-Allow-Headers",
      "Authorization,Content-Type,Accept,Cache-Control,Pragma,If-None-Match,If-Modified-Since"
    );
    res.setHeader("Access-Control-Allow-Methods", "GET,POST,OPTIONS");
    res.setHeader("Access-Control-Max-Age", "600");
  }
  
  if (req.method === "OPTIONS") return res.sendStatus(204);
  next();
});
// ===== Utils =====
function ok(res, body) {
  res.setHeader("Content-Type", "application/json; charset=utf-8");
  res.status(200).send(JSON.stringify(body));
}

async function getJson(url, headers) {
  const r = await fetch(url, { headers });
  const text = await r.text();
  let json = null;
  try {
    json = JSON.parse(text);
  } catch {
    /* not JSON */
  }
  return { ok: r.ok, status: r.status, headers: r.headers, text, json };
}

function authHeaders() {
  return {
    Accept: "application/json",
    Authorization: `Bearer ${API_KEY}`,
  };
}

function requireServerConfig(res) {
  if (!API_KEY || !ENTITY_ID) {
    res.status(500).json({
      error: "server_misconfigured",
      hasKey: !!API_KEY,
      entity: ENTITY_ID || null,
    });
    return true;
  }
  return false;
}

// ===== Simple in-memory cache =====
const cache = new Map();

function setCache(key, data, ttlMs = 60_000) {
  cache.set(key, { data, expiresAt: Date.now() + ttlMs });
}

function getCache(key) {
  const hit = cache.get(key);
  if (!hit) return null;
  if (Date.now() > hit.expiresAt) {
    cache.delete(key);
    return null;
  }
  return hit.data;
}

// ===== Helpers: size/price/summary normalizers =====
function fmtSize(obj) {
  const s =
    obj?.unitSize ??
    obj?.sizeDescriptionsField ??
    obj?.size ??
    obj?.dimensions ??
    null;
  if (s && typeof s === "string") return s.trim();

  const w = obj?.width,
    l = obj?.length;
  if (w && l) return `${w}x${l}`;
  return "Unknown";
}

function fmtPrice(obj) {
  if (obj?.monthly != null) return Number(obj.monthly);
  if (obj?.streetRate != null) return Number(obj.streetRate);
  if (obj?.rate?.amount != null) return Number(obj.rate.amount);
  if (typeof obj?.rate === "number") return Number(obj.rate);
  if (obj?.price != null) return Number(obj.price);
  return null;
}

function summarizeMoveIn(payload) {
  const arr = Array.isArray(payload)
    ? payload
    : payload?.availableUnits && Array.isArray(payload.availableUnits)
    ? payload.availableUnits
    : payload?.units && Array.isArray(payload.units)
    ? payload.units
    : [];

  const map = new Map();
  for (const item of arr) {
    const size = (fmtSize(item) || "Unknown").toUpperCase();
    const count =
      (typeof item?.vacantUnits === "number" ? item.vacantUnits : 0) ||
      (Array.isArray(item?.units) ? item.units.length : 0);
    const price = fmtPrice(item);

    if (!map.has(size)) map.set(size, { size, count: 0, minPrice: price ?? null });
    const e = map.get(size);
    e.count += Number(count) || 0;
    if (price != null)
      e.minPrice = e.minPrice == null ? price : Math.min(e.minPrice, price);
  }
  return Array.from(map.values());
}

function summarizeLocationInfo(payload) {
  const unitTypes = payload?.location?.units;
  if (!Array.isArray(unitTypes)) return [];
  const map = new Map();
  for (const item of unitTypes) {
    const size = (fmtSize(item) || "Unknown").toUpperCase();
    const count = typeof item?.vacantUnits === "number" ? item.vacantUnits : 0;
    const price = fmtPrice(item);

    if (!map.has(size)) map.set(size, { size, count: 0, minPrice: price ?? null });
    const e = map.get(size);
    e.count += Number(count) || 0;
    if (price != null)
      e.minPrice = e.minPrice == null ? price : Math.min(e.minPrice, price);
  }
  return Array.from(map.values());
}

// ===== Health & debug =====
app.get("/api/health", (_req, res) =>
  ok(res, {
    ok: true,
    time: new Date().toISOString(),
    envLoadedFrom: envFrom,
    port: PORT,
    hasKey: !!API_KEY,
    entity: ENTITY_ID || null,
  })
);

app.get("/api/wss-test", async (_req, res) => {
  if (requireServerConfig(res)) return;
  const url = `${WSS_BASE}/v3/test`;
  try {
    const r = await fetch(url, { headers: authHeaders() });
    const txt = await r.text();
    try {
      return res.status(r.status).json(JSON.parse(txt));
    } catch {
      return res.status(r.status).send(txt);
    }
  } catch (e) {
    console.error("wss_test_error", e);
    return res.status(500).json({ error: "wss_test_exception" });
  }
});

app.get("/api/locations", async (_req, res) => {
  if (requireServerConfig(res)) return;
  const cacheKey = "locations";
  const hit = getCache(cacheKey);
  if (hit) return ok(res, hit);

  const url = `${WSS_BASE}/v3/locations`;
  try {
    const { ok: okR, status, json, text } = await getJson(url, authHeaders());
    if (!okR)
      return res.status(status).json({ error: "upstream_error", body: json || text });
    setCache(cacheKey, json, 300_000); // 5m
    return ok(res, json || text);
  } catch (e) {
    console.error("locations_error", e);
    return res.status(500).json({ error: "locations_exception" });
  }
});

// ===== Probe helper to see what your tenant exposes =====
const AVAILABILITY_PATHS = (id) => [
  `/v3/movein/${id}`,
  `/v3/location/${id}`,
];

app.get("/api/probe-availability", async (_req, res) => {
  if (requireServerConfig(res)) return;
  const results = [];
  for (const pathFrag of AVAILABILITY_PATHS(encodeURIComponent(ENTITY_ID))) {
    const url = `${WSS_BASE}${pathFrag}`;
    try {
      const { ok: okR, status, headers, json, text } = await getJson(url, authHeaders());
      const ct = (headers.get("content-type") || "").toLowerCase();
      results.push({
        url,
        status,
        ok: okR,
        contentType: ct,
        preview:
          json && typeof json === "object"
            ? Object.keys(json)
            : (text || "").slice(0, 160),
      });
    } catch (e) {
      results.push({ url, status: 0, ok: false, error: String(e) });
    }
  }
  return ok(res, { entity: ENTITY_ID, results });
});

// ===== /api/available: returns { source, sizes:[{size,count,minPrice}], totalAvailable } =====
app.get("/api/available", async (_req, res) => {
  if (requireServerConfig(res)) return;

  const cacheKey = "available_summary";
  const hit = getCache(cacheKey);
  if (hit) return ok(res, hit);

  const id = encodeURIComponent(ENTITY_ID);
  const headers = authHeaders();

  // Try primary move-in endpoint first
  const moveInUrl = `${WSS_BASE}/v3/movein/${id}`;
  try {
    const { ok: okR, headers: respHeaders, json } = await getJson(moveInUrl, headers);
    const ct = (respHeaders.get("content-type") || "").toLowerCase();
    if (okR && ct.includes("application/json") && json) {
      const sizes = summarizeMoveIn(json);
      const total = sizes.reduce((a, b) => a + (b.count || 0), 0);
      const body = { source: moveInUrl, sizes, totalAvailable: total };
      setCache(cacheKey, body, 60_000); // 1m
      return ok(res, body);
    }
  } catch (e) {
    // continue to fallback
  }

  // Fallback: location info
  const infoUrl = `${WSS_BASE}/v3/location/${id}`;
  try {
    const { ok: okR, headers: respHeaders, json } = await getJson(infoUrl, headers);
    const ct = (respHeaders.get("content-type") || "").toLowerCase();
    if (okR && ct.includes("application/json") && json) {
      const sizes = summarizeLocationInfo(json);
      const total = sizes.reduce((a, b) => a + (b.count || 0), 0);
      const body = { source: infoUrl, sizes, totalAvailable: total };
      setCache(cacheKey, body, 60_000);
      return ok(res, body);
    }
  } catch (e) {
    // fall through to 502
  }

  return res.status(502).json({
    error: "no_available_endpoint",
    message:
      "Neither /v3/movein/{entity} nor /v3/location/{entity} returned JSON with unit availability.",
    tried: [moveInUrl, infoUrl],
  });
});

// ===== /api/movein =====
app.get("/api/movein", async (req, res) => {
  if (requireServerConfig(res)) return;
  const id = encodeURIComponent(ENTITY_ID);
  const url = `${WSS_BASE}/v3/movein/${id}`;

  const cacheKey = "movein_raw";
  const hit = getCache(cacheKey);
  if (hit && !req.query.nocache) {
    return req.query.raw
      ? ok(res, hit)
      : ok(res, {
          summary: summarizeMoveIn(hit),
          rawCount: Array.isArray(hit) ? hit.length : 0,
          ...hit,
        });
  }

  try {
    const { ok: okR, status, json, text } = await getJson(url, authHeaders());
    if (!okR || !json)
      return res.status(status || 502).json({ error: "upstream_error", body: json || text });
    setCache(cacheKey, json, 60_000); // 1m
    if (req.query.raw) return ok(res, json);
    return ok(res, {
      summary: summarizeMoveIn(json),
      rawCount: Array.isArray(json) ? json.length : 0,
      ...json,
    });
  } catch (e) {
    console.error("movein_error", e);
    return res.status(500).json({ error: "movein_exception" });
  }
});

// ===== /api/movein/cost =====
app.get("/api/movein/cost", async (req, res) => {
  if (requireServerConfig(res)) return;
  const id = encodeURIComponent(ENTITY_ID);

  const {
    UnitId,
    InsuranceId,
    ExpectedMoveInDate,
    IsTaxExempt,
    TaxExemptNumber,
    OneMonthFreeDiscount,
  } = req.query;

  const params = new URLSearchParams();
  if (UnitId) params.set("UnitId", UnitId);
  if (InsuranceId) params.set("InsuranceId", InsuranceId);
  if (ExpectedMoveInDate) params.set("ExpectedMoveInDate", ExpectedMoveInDate);
  if (IsTaxExempt) params.set("IsTaxExempt", IsTaxExempt);
  if (TaxExemptNumber) params.set("TaxExemptNumber", TaxExemptNumber);
  if (OneMonthFreeDiscount) params.set("OneMonthFreeDiscount", OneMonthFreeDiscount);

  const url = `${WSS_BASE}/v3/movein/${id}/cost?${params.toString()}`;

  try {
    const { ok: okR, status, json, text } = await getJson(url, authHeaders());
    if (!okR || !json)
      return res.status(status || 502).json({ error: "upstream_error", body: json || text });
    return ok(res, json);
  } catch (e) {
    console.error("movein_cost_error", e);
    return res.status(500).json({ error: "movein_cost_exception" });
  }
});

// ===== /api/location =====
app.get("/api/location", async (req, res) => {
  if (requireServerConfig(res)) return;
  const id = encodeURIComponent(ENTITY_ID);
  const url = `${WSS_BASE}/v3/location/${id}`;

  const cacheKey = "location_info";
  const hit = getCache(cacheKey);
  if (hit && !req.query.nocache) {
    return req.query.raw
      ? ok(res, hit)
      : ok(res, { info: hit?.location || null, unitsSummary: summarizeLocationInfo(hit), ...hit });
  }

  try {
    const { ok: okR, status, json, text } = await getJson(url, authHeaders());
    if (!okR || !json)
      return res.status(status || 502).json({ error: "upstream_error", body: json || text });
    setCache(cacheKey, json, 300_000); // 5m
    if (req.query.raw) return ok(res, json);
    return ok(res, {
      info: json?.location || null,
      unitsSummary: summarizeLocationInfo(json),
      ...json,
    });
  } catch (e) {
    console.error("location_error", e);
    return res.status(500).json({ error: "location_exception" });
  }
});

// ===== /api/rentroll =====
app.get("/api/rentroll", async (req, res) => {
  if (requireServerConfig(res)) return;
  const id = encodeURIComponent(ENTITY_ID);
  const url = `${WSS_BASE}/v3/location/${id}/rentroll`;

  const cacheKey = "rentroll";
  const hit = getCache(cacheKey);
  if (hit && !req.query.nocache) return ok(res, hit);

  try {
    const { ok: okR, status, json, text } = await getJson(url, authHeaders());
    if (!okR || !json)
      return res.status(status || 502).json({ error: "upstream_error", body: json || text });

    const rr = Array.isArray(json?.rentRoll) ? json.rentRoll : [];
    const totals = rr.reduce(
      (acc, r) => {
        acc.count += 1;
        acc.balance += Number(r?.balance || 0);
        acc.insurance += Number(r?.insurance || 0);
        acc.streetRate += Number(r?.streetRate || 0);
        return acc;
      },
      { count: 0, balance: 0, insurance: 0, streetRate: 0 }
    );

    const body = { ...json, totals };
    setCache(cacheKey, body, 600_000); // 10m
    return ok(res, body);
  } catch (e) {
    console.error("rentroll_error", e);
    return res.status(500).json({ error: "rentroll_exception" });
  }
});

// ===== /api/waitinglist =====
app.get("/api/waitinglist", async (req, res) => {
  if (requireServerConfig(res)) return;
  const id = encodeURIComponent(ENTITY_ID);
  const url = `${WSS_BASE}/v3/location/${id}/waitinglist`;

  const cacheKey = "waitinglist";
  const hit = getCache(cacheKey);
  if (hit && !req.query.nocache) return ok(res, hit);

  try {
    const { ok: okR, status, json, text } = await getJson(url, authHeaders());
    if (!okR || !json)
      return res.status(status || 502).json({ error: "upstream_error", body: json || text });

    const wl = Array.isArray(json?.waitingList) ? json.waitingList : [];
    const summary = {
      count: wl.length,
      active: wl.filter((w) => w.active !== false).length,
    };

    const body = { ...json, summary };
    setCache(cacheKey, body, 300_000); // 5m
    return ok(res, body);
  } catch (e) {
    console.error("waitinglist_error", e);
    return res.status(500).json({ error: "waitinglist_exception" });
  }
});

// ===== /api/reviews =====
app.get("/api/reviews", async (req, res) => {
  if (requireServerConfig(res)) return;
  const id = encodeURIComponent(ENTITY_ID);
  const url = `${WSS_BASE}/v3/location/${id}/reviews`;

  const cacheKey = "reviews";
  const hit = getCache(cacheKey);
  if (hit && !req.query.nocache) return ok(res, hit);

  try {
    const { ok: okR, status, json, text } = await getJson(url, authHeaders());
    if (!okR || !json)
      return res.status(status || 502).json({ error: "upstream_error", body: json || text });

    const reviews = Array.isArray(json?.reviews) ? json.reviews : [];
    const summary = {
      count: reviews.length,
      avgRating:
        reviews.length > 0
          ? (reviews.reduce((sum, r) => sum + (r.rating || 0), 0) / reviews.length).toFixed(1)
          : null,
    };

    const body = { ...json, summary };
    setCache(cacheKey, body, 600_000); // 10m
    return ok(res, body);
  } catch (e) {
    console.error("reviews_error", e);
    return res.status(500).json({ error: "reviews_exception" });
  }
});

// ===== /api/images =====
app.get("/api/images", async (req, res) => {
  if (requireServerConfig(res)) return;
  const id = encodeURIComponent(ENTITY_ID);
  const url = `${WSS_BASE}/v3/location/${id}/images`;

  const cacheKey = "images";
  const hit = getCache(cacheKey);
  if (hit && !req.query.nocache) return ok(res, hit);

  try {
    const { ok: okR, status, json, text } = await getJson(url, authHeaders());
    if (!okR || !json)
      return res.status(status || 502).json({ error: "upstream_error", body: json || text });
    setCache(cacheKey, json, 300_000); // 5m
    return ok(res, json);
  } catch (e) {
    console.error("images_error", e);
    return res.status(500).json({ error: "images_exception" });
  }
});

// ===== /api/paymentportal =====
app.get("/api/paymentportal", async (req, res) => {
  if (requireServerConfig(res)) return;
  const id = encodeURIComponent(ENTITY_ID);
  const url = `${WSS_BASE}/v3/paymentPortalUrl/${id}`;

  const cacheKey = "payment_portal";
  const hit = getCache(cacheKey);
  if (hit && !req.query.nocache) return ok(res, hit);

  try {
    const { ok: okR, status, json, text } = await getJson(url, authHeaders());
    if (!okR || !json)
      return res.status(status || 502).json({ error: "upstream_error", body: json || text });
    setCache(cacheKey, json, 86_400_000); // 24h
    return ok(res, json);
  } catch (e) {
    console.error("payment_portal_error", e);
    return res.status(500).json({ error: "payment_portal_exception" });
  }
});

// ===== POST /api/reservation =====
app.post("/api/reservation", async (req, res) => {
  if (requireServerConfig(res)) return;
  const id = encodeURIComponent(ENTITY_ID);
  const url = `${WSS_BASE}/v3/reservation/${id}`;

  try {
    const { unitId, insuranceId, reservationDay, paymentInfo } = req.body;

    // Validate required fields
    if (!unitId) {
      return res.status(400).json({ success: false, errorMessage: "Unit ID is required" });
    }
    if (!reservationDay) {
      return res.status(400).json({ success: false, errorMessage: "Reservation date is required" });
    }
    if (!paymentInfo) {
      return res.status(400).json({ success: false, errorMessage: "Payment info is required" });
    }

    // Validate payment info fields
    const requiredPaymentFields = ['firstName', 'lastName', 'address1', 'city', 'state', 'zip', 'phone', 'email', 'creditCard', 'expirationMMYY', 'csc'];
    for (const field of requiredPaymentFields) {
      if (!paymentInfo[field]) {
        return res.status(400).json({ success: false, errorMessage: `Payment info missing: ${field}` });
      }
    }

    // Transform to U-Haul API format
    const apiPayload = {
      reservationDay: reservationDay,
      units: [
        {
          unitID: unitId,
          ...(insuranceId && { insuranceID: insuranceId })
        }
      ],
      paymentInfo: {
        firstName: paymentInfo.firstName,
        lastName: paymentInfo.lastName,
        address1: paymentInfo.address1,
        address2: paymentInfo.address2 || "",
        city: paymentInfo.city,
        state: paymentInfo.state,
        zip: paymentInfo.zip,
        phone: paymentInfo.phone,
        email: paymentInfo.email,
        creditCard: paymentInfo.creditCard.replace(/\s/g, ''), // Remove spaces
        expirationMMYY: paymentInfo.expirationMMYY.replace(/\D/g, ''), // Only digits
        csc: paymentInfo.csc
      }
    };

    console.log(`[reservation] Creating reservation for unit ${unitId} on ${reservationDay}`);

    const response = await fetch(url, {
      method: "POST",
      headers: {
        ...authHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(apiPayload),
    });

    const text = await response.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      /* not JSON */
    }

    if (!response.ok || (json && !json.success)) {
      console.error(`[reservation] API error:`, json || text);
      return res.status(response.status || 400).json({
        success: false,
        errorMessage: json?.errorMessage || json?.reason || "Reservation failed",
        parameter: json?.parameter || null,
        body: json || text,
      });
    }

    // Clear caches since inventory changed
    cache.delete("movein_raw");
    cache.delete("available_summary");
    cache.delete("location_info");

    console.log(`[reservation] Success! Confirmation: ${json?.reservationNumber}`);

    return ok(res, {
      success: true,
      reservationNumber: json?.reservationNumber,
      moveInDate: json?.moveInDate,
      totalCost: json?.totalCost,
      entity: json?.entity
    });
  } catch (e) {
    console.error("reservation_error", e);
    return res.status(500).json({ success: false, errorMessage: "Server error processing reservation" });
  }
});

// ===== POST /api/movein (execute move-in) =====
app.post("/api/movein", async (req, res) => {
  if (requireServerConfig(res)) return;
  const id = encodeURIComponent(ENTITY_ID);
  const url = `${WSS_BASE}/v3/movein/${id}`;

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        ...authHeaders(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify(req.body),
    });

    const text = await response.text();
    let json = null;
    try {
      json = JSON.parse(text);
    } catch {
      /* not JSON */
    }

    if (!response.ok) {
      return res.status(response.status).json({
        error: "upstream_error",
        body: json || text,
      });
    }

    // Clear caches after successful move-in
    cache.delete("movein_raw");
    cache.delete("available_summary");
    cache.delete("rentroll");
    cache.delete("location_info");

    return ok(res, json || { success: true });
  } catch (e) {
    console.error("movein_post_error", e);
    return res.status(500).json({ error: "movein_post_exception" });
  }
});

// ===== Start =====
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📋 Available endpoints:`);
  console.log(`   GET  /api/health`);
  console.log(`   GET  /api/locations`);
  console.log(`   GET  /api/location`);
  console.log(`   GET  /api/movein`);
  console.log(`   GET  /api/movein/cost`);
  console.log(`   POST /api/movein`);
  console.log(`   GET  /api/rentroll`);
  console.log(`   GET  /api/waitinglist`);
  console.log(`   GET  /api/reviews`);
  console.log(`   GET  /api/images`);
  console.log(`   GET  /api/paymentportal`);
  console.log(`   GET  /api/available`);
  console.log(`   POST /api/reservation`);
});