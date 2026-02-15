// src/Admin.jsx - Professional Enterprise Edition
import React, { useEffect, useMemo, useState, useCallback, useRef } from "react";
import styled, { keyframes, css } from "styled-components";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
  LineChart,
  Line,
  AreaChart,
  Area,
} from "recharts";
import {
  FiRefreshCcw, FiExternalLink, FiClock, FiMapPin, FiPhone, FiMail, 
  FiUsers, FiImage, FiDollarSign, FiGift, FiCalendar, FiShield, 
  FiBox, FiTruck, FiAlertTriangle, FiCheckCircle, FiSearch,
  FiDownload, FiPrinter, FiEdit, FiTrash2, FiPlus, FiFilter,
  FiChevronRight, FiChevronDown, FiMessageSquare, FiSend,
  FiBell, FiSettings, FiHome, FiTrendingUp, FiTrendingDown,
  FiCreditCard, FiFileText, FiClipboard, FiUserPlus, FiLogIn,
  FiLogOut, FiLock, FiUnlock, FiKey, FiActivity, FiBarChart2,
  FiPieChart, FiList, FiGrid, FiMoreVertical, FiX, FiCheck,
  FiInfo, FiHelpCircle, FiStar, FiThumbsUp, FiThumbsDown,
  FiArchive, FiTag, FiBookmark, FiCopy, FiShare2
} from "react-icons/fi";
import emailjs from "@emailjs/browser";

/* ---------------------------- CONFIG / THEME ---------------------------- */
const BRAND = {
  orange: "#ff6a00",
  orange2: "#ff8533",
  orangeLight: "rgba(255,106,0,.15)",
  bgDark: "#0f0f0f",
  panel: "#1a1a1a",
  panel2: "#121212",
  panelHover: "#1f1f1f",
  text: "#ffffff",
  textDim: "#a0a0a0",
  textMuted: "#666666",
  border: "#292929",
  borderLight: "#333333",
  success: "#22c55e",
  successLight: "rgba(34,197,94,.15)",
  warn: "#f59e0b",
  warnLight: "rgba(245,158,11,.15)",
  danger: "#ef4444",
  dangerLight: "rgba(239,68,68,.15)",
  info: "#3b82f6",
  infoLight: "rgba(59,130,246,.15)",
  purple: "#8b5cf6",
  purpleLight: "rgba(139,92,246,.15)",
  pink: "#ec4899",
  pinkLight: "rgba(236,72,153,.15)",
  cyan: "#06b6d4",
  cyanLight: "rgba(6,182,212,.15)",
};

const PIE_COLORS = [BRAND.orange, BRAND.success, BRAND.info, BRAND.warn, BRAND.danger, BRAND.purple, BRAND.pink, BRAND.cyan];

const API_BASE =
  (import.meta?.env && import.meta.env.VITE_API_BASE) ||
  process.env.REACT_APP_API_BASE ||
  "http://127.0.0.1:8081";

/** EmailJS wiring */
const EMAILJS = {
  serviceId: "service_z8yo3zn",
  templateId: "template_33hd8vv",
  publicKey: "FhNLnTAtmHTwmh26D",
};

/** Business context */
const BUSINESS_NAME = "Nob Hill Storage";
const LOCATION_NAME = "Nob Hill Storage (Central Ave)";
const UHAUL_REVIEW_URL =
  "https://www.uhaul.com/Locations/Self-Storage-near-Albuquerque-NM-87108/1038931/#reviews";
const PORTAL_URL = "https://www.uhaul.com/Storage/";
const SUPPORT_EMAIL = "office@nobhillstorage.com";
const SUPPORT_PHONE = "(505) 585-4100";
const LOGO_URL = "";

async function fetchJSON(path) {
  const url = `${API_BASE}${path}`;
  const r = await fetch(url, { headers: { Accept: "application/json" } });
  const txt = await r.text();
  let json = null;
  try {
    json = JSON.parse(txt);
  } catch {
    /* not JSON */
  }
  if (!r.ok) {
    const err = new Error(`HTTP ${r.status}`);
    err.status = r.status;
    err.body = json || txt;
    throw err;
  }
  return json;
}

/* --------------------------------- UTILS -------------------------------- */
const toCurrency = (n) =>
  typeof n === "number"
    ? n.toLocaleString(undefined, { style: "currency", currency: "USD" })
    : "—";

const toCompactCurrency = (n) => {
  if (typeof n !== "number") return "—";
  if (n >= 1000000) return `$${(n / 1000000).toFixed(1)}M`;
  if (n >= 1000) return `$${(n / 1000).toFixed(1)}K`;
  return toCurrency(n);
};

const safeNum = (v) => (Number.isFinite(+v) ? +v : 0);

const fmtSizeFromObj = (obj) => {
  const s =
    obj?.unitSize ??
    obj?.sizeDescriptionsField ??
    obj?.size ??
    (obj?.length && obj?.width ? `${obj.width}x${obj.length}` : null);
  return (s || "Unknown").toUpperCase();
};

const areaFromSize = (size) => {
  const m = String(size).match(/^(\d+)\s*[xX]\s*(\d+)$/);
  return m ? Number(m[1]) * Number(m[2]) : Number.POSITIVE_INFINITY;
};

const clampPct = (n) => Math.max(0, Math.min(100, Math.round(n)));

const formatDate = (dateStr) => {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr.slice(0, 10);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
};

const formatDateShort = (dateStr) => {
  if (!dateStr) return "—";
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return dateStr.slice(0, 10);
  return d.toLocaleDateString(undefined, { month: "short", day: "numeric" });
};

const formatTime = (timeStr) => {
  if (!timeStr) return "—";
  if (timeStr.includes("AM") || timeStr.includes("PM")) return timeStr;
  const parts = timeStr.split(":");
  if (parts.length >= 2) {
    let h = parseInt(parts[0], 10);
    const m = parts[1];
    const ampm = h >= 12 ? "PM" : "AM";
    h = h % 12 || 12;
    return `${h}:${m} ${ampm}`;
  }
  return timeStr;
};

const getDayName = (day) => {
  const names = {
    sunday: "Sun", monday: "Mon", tuesday: "Tue", wednesday: "Wed",
    thursday: "Thu", friday: "Fri", saturday: "Sat",
  };
  return names[day.toLowerCase()] || day;
};

const daysSince = (dateStr) => {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  const now = new Date();
  return Math.floor((now - d) / (1000 * 60 * 60 * 24));
};

const daysUntil = (dateStr) => {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d.getTime())) return null;
  const now = new Date();
  return Math.floor((d - now) / (1000 * 60 * 60 * 24));
};

const isOverdue = (paidThru) => {
  if (!paidThru) return false;
  const d = new Date(paidThru);
  return d < new Date();
};

const getOverdueDays = (paidThru) => {
  if (!paidThru) return 0;
  const d = new Date(paidThru);
  const now = new Date();
  if (d >= now) return 0;
  return Math.floor((now - d) / (1000 * 60 * 60 * 24));
};

const getAgingBucket = (paidThru) => {
  const days = getOverdueDays(paidThru);
  if (days === 0) return "current";
  if (days <= 30) return "1-30";
  if (days <= 60) return "31-60";
  if (days <= 90) return "61-90";
  return "90+";
};

const timeAgo = (dateStr) => {
  const days = daysSince(dateStr);
  if (days === null) return "—";
  if (days === 0) return "Today";
  if (days === 1) return "Yesterday";
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)} weeks ago`;
  if (days < 365) return `${Math.floor(days / 30)} months ago`;
  return `${Math.floor(days / 365)} years ago`;
};

// CSV Export helper
const exportToCSV = (data, filename) => {
  if (!data || data.length === 0) return;
  const headers = Object.keys(data[0]);
  const csvContent = [
    headers.join(","),
    ...data.map(row => headers.map(h => {
      const val = row[h];
      if (val === null || val === undefined) return "";
      if (typeof val === "string" && (val.includes(",") || val.includes('"') || val.includes("\n"))) {
        return `"${val.replace(/"/g, '""')}"`;
      }
      return val;
    }).join(","))
  ].join("\n");
  
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = `${filename}_${new Date().toISOString().slice(0, 10)}.csv`;
  link.click();
};

function buildBySize({ movein, location, available }) {
  const map = new Map();
  const addRow = (size, { total, vacant, minPrice }) => {
    const key = (size || "Unknown").toUpperCase();
    if (!map.has(key)) map.set(key, { size: key, totalUnits: 0, vacantUnits: 0, minPrice: null });
    const e = map.get(key);
    if (Number.isFinite(total)) e.totalUnits += Math.max(0, total);
    if (Number.isFinite(vacant)) e.vacantUnits += Math.max(0, vacant);
    if (minPrice != null) e.minPrice = e.minPrice == null ? +minPrice : Math.min(e.minPrice, +minPrice);
  };

  if (location?.info?.units) {
    for (const it of location.info.units) {
      const size = fmtSizeFromObj(it);
      const total = (typeof it?.totalUnits === "number" ? it.totalUnits : 0) || (Array.isArray(it?.units) ? it.units.length : 0);
      const vacant = typeof it?.vacantUnits === "number" ? it.vacantUnits : 0;
      const price = it?.monthly ?? it?.streetRate ?? (typeof it?.price === "number" ? it.price : null);
      addRow(size, { total, vacant, minPrice: price });
    }
  }

  if (movein) {
    const arr = Array.isArray(movein) ? movein : Array.isArray(movein.availableUnits) ? movein.availableUnits : Array.isArray(movein.units) ? movein.units : null;
    if (arr) {
      for (const it of arr) {
        const size = fmtSizeFromObj(it);
        const total = (typeof it?.totalUnits === "number" ? it.totalUnits : 0) || (Array.isArray(it?.units) ? it.units.length : 0) || undefined;
        const vacant = typeof it?.vacantUnits === "number" ? it.vacantUnits : undefined;
        const price = it?.monthly ?? it?.streetRate ?? (typeof it?.price === "number" ? it.price : null);
        addRow(size, { total, vacant, minPrice: price });
      }
    }
    if (Array.isArray(movein.summary)) {
      for (const r of movein.summary) addRow(r.size, { total: undefined, vacant: r.count, minPrice: r.minPrice });
    }
  }

  if (Array.isArray(location?.unitsSummary)) {
    for (const r of location.unitsSummary) addRow(r.size, { total: undefined, vacant: r.count, minPrice: r.minPrice });
  }

  if (Array.isArray(available?.sizes)) {
    for (const r of available.sizes) addRow(r.size, { total: undefined, vacant: r.count, minPrice: r.minPrice });
  }

  const list = Array.from(map.values());
  list.sort((a, b) => areaFromSize(a.size) - areaFromSize(b.size));
  return list;
}

function computeKPIs({ bySize, rentroll, location, waitingList }) {
  let totalUnits = 0;
  let vacantUnits = 0;
  if (Array.isArray(location?.info?.units)) {
    for (const it of location.info.units) {
      const total = (typeof it?.totalUnits === "number" ? it.totalUnits : 0) || (Array.isArray(it?.units) ? it.units.length : 0);
      const vacant = typeof it?.vacantUnits === "number" ? it.vacantUnits : 0;
      totalUnits += safeNum(total);
      vacantUnits += safeNum(vacant);
    }
  } else {
    for (const r of bySize) {
      totalUnits += r.totalUnits > 0 ? r.totalUnits : 0;
      vacantUnits += safeNum(r.vacantUnits);
    }
    if (totalUnits === 0) totalUnits = null;
  }

  let occPct = null;
  let occupiedUnits = null;
  if (totalUnits != null) {
    occupiedUnits = Math.max(0, totalUnits - vacantUnits);
    occPct = totalUnits > 0 ? (occupiedUnits / totalUnits) * 100 : null;
  }

  let arBalance = 0;
  let streetRateSum = 0;
  let delinquentCount = 0;
  let insuranceCount = 0;
  let customers = 0;
  let monthlyRevenue = 0;
  let totalInsuranceRevenue = 0;

  // Aging buckets
  const aging = { current: 0, "1-30": 0, "31-60": 0, "61-90": 0, "90+": 0 };
  const agingCount = { current: 0, "1-30": 0, "31-60": 0, "61-90": 0, "90+": 0 };

  if (Array.isArray(rentroll?.rentRoll)) {
    for (const row of rentroll.rentRoll) {
      const bal = safeNum(row.balance);
      const rate = safeNum(row.streetRate);
      const ins = safeNum(row.insurance);
      
      arBalance += bal;
      streetRateSum += rate;
      monthlyRevenue += rate + ins;
      totalInsuranceRevenue += ins;
      
      if (bal > 0.01) {
        delinquentCount += 1;
        const bucket = getAgingBucket(row.paidThru);
        aging[bucket] = (aging[bucket] || 0) + bal;
        agingCount[bucket] = (agingCount[bucket] || 0) + 1;
      } else {
        aging.current += 0;
        agingCount.current += 1;
      }
      
      if (ins > 0) insuranceCount += 1;
      customers += 1;
    }
  }

  const insuranceRate = customers > 0 ? (insuranceCount / customers) * 100 : null;
  const waitingListCount = Array.isArray(waitingList?.waitingList) ? waitingList.waitingList.length : 0;
  const avgRent = customers > 0 ? streetRateSum / customers : 0;
  const revenuePerUnit = occupiedUnits > 0 ? monthlyRevenue / occupiedUnits : 0;

  return {
    totalUnits, vacantUnits, occupiedUnits, occPct,
    arBalance, streetRateSum, monthlyRevenue, totalInsuranceRevenue,
    delinquentCount, insuranceRate, insuranceCount, customers,
    waitingListCount, aging, agingCount, avgRent, revenuePerUnit,
  };
}

function toBalanceBuckets(rentroll) {
  const buckets = [
    { key: "0", label: "$0", count: 0, total: 0 },
    { key: "1-50", label: "$1–$50", count: 0, total: 0 },
    { key: "50-200", label: "$50–$200", count: 0, total: 0 },
    { key: "200-500", label: "$200–$500", count: 0, total: 0 },
    { key: "500+", label: "$500+", count: 0, total: 0 },
  ];
  const rows = Array.isArray(rentroll?.rentRoll) ? rentroll.rentRoll : [];
  for (const r of rows) {
    const bal = safeNum(r.balance);
    let i = 0;
    if (bal <= 0.01) i = 0;
    else if (bal <= 50) i = 1;
    else if (bal <= 200) i = 2;
    else if (bal <= 500) i = 3;
    else i = 4;
    buckets[i].count += 1;
    buckets[i].total += bal;
  }
  return buckets.map((b) => ({ ...b, total: Math.round(b.total * 100) / 100 }));
}

function normalizeCustomers(rentroll) {
  const rows = Array.isArray(rentroll?.rentRoll) ? rentroll.rentRoll : [];
  return rows.map((r, i) => {
    const overdueDays = getOverdueDays(r.paidThru);
    return {
      id: r.contractUnitId || r.customerId || `row-${i}`,
      name: r.customerName || "—",
      unit: r.roomNumber || r.unitNumber || "—",
      size: fmtSizeFromObj(r),
      paidThru: (r.paidThru || "").slice(0, 10) || "—",
      balance: safeNum(r.balance),
      streetRate: safeNum(r.streetRate),
      email: r.email || r.emailAddress || r.customerEmail || "",
      phone: r.phone || r.customerPhoneNumber || r.primaryPhone || "",
      insurance: safeNum(r.insurance) > 0,
      insuranceAmount: safeNum(r.insurance),
      moveInDate: r.dateMovedIn || "",
      daysOccupied: safeNum(r.daysOccupied),
      address: [r.address1, r.address2, r.city, r.stateName, r.zip].filter(Boolean).join(", "),
      overdueDays,
      agingBucket: overdueDays > 0 ? getAgingBucket(r.paidThru) : "current",
      isDelinquent: safeNum(r.balance) > 0.01,
      priority: overdueDays > 90 ? "critical" : overdueDays > 60 ? "high" : overdueDays > 30 ? "medium" : overdueDays > 0 ? "low" : "none",
    };
  });
}

function normalizeWaitingList(waitingList) {
  const rows = Array.isArray(waitingList?.waitingList) ? waitingList.waitingList : [];
  return rows.map((r, i) => ({
    id: r.waitingListID || `wl-${i}`,
    name: [r.personFirstName, r.personLastName].filter(Boolean).join(" ") || "—",
    firstName: r.personFirstName || "",
    lastName: r.personLastName || "",
    email: r.emailAddress || "",
    phone: r.mobilePhone || r.homePhone || r.businessPhone || "",
    desiredSize: r.desiredSizeCodeDescription || r.desiredSizeCode || r.desiredRoom || "—",
    desiredRate: r.desiredSizeCodeRate,
    dateNeeded: r.dateNeeded || "",
    createDate: r.createDate || "",
    duration: r.duration || "",
    notes: r.notes || [],
    active: r.active !== false,
    address: [r.primaryAddress1, r.primaryCity, r.primaryStateAbbreviation, r.primaryZip].filter(Boolean).join(", "),
    daysWaiting: daysSince(r.createDate),
  }));
}

/* ------------------------------- ANIMATION ------------------------------- */
const fadeInUp = keyframes`
  0% { opacity: 0; transform: translateY(8px); }
  100% { opacity: 1; transform: translateY(0); }
`;
const fadeIn = keyframes`
  0% { opacity: 0; }
  100% { opacity: 1; }
`;
const shimmer = keyframes`
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
`;
const breathe = keyframes`
  0% { box-shadow: 0 0 0 rgba(255,106,0,0.0); }
  50% { box-shadow: 0 0 32px rgba(255,106,0,0.15); }
  100% { box-shadow: 0 0 0 rgba(255,106,0,0.0); }
`;
const pulse = keyframes`
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
`;
const slideIn = keyframes`
  0% { transform: translateX(100%); opacity: 0; }
  100% { transform: translateX(0); opacity: 1; }
`;

/* -------------------------------- STYLES --------------------------------- */
const Page = styled.div`
  min-height: 100vh;
  background: radial-gradient(1200px 800px at 20% -10%, #1c0f07 0%, ${BRAND.bgDark} 40%, #000 100%);
  color: ${BRAND.text};
  padding: 80px 16px 48px;
`;

const Container = styled.div`
  max-width: 1600px;
  margin: 0 auto;
`;

const TopBar = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  margin-bottom: 20px;
  animation: ${fadeInUp} 0.4s ease both;
  flex-wrap: wrap;
`;

const TitleSection = styled.div`
  display: flex;
  align-items: center;
  gap: 16px;
`;

const Logo = styled.div`
  width: 48px;
  height: 48px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${BRAND.orange}, ${BRAND.orange2});
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: 800;
  font-size: 20px;
`;

const TitleBlock = styled.div``;

const Title = styled.h1`
  margin: 0;
  line-height: 1.1;
  font-size: clamp(1.2rem, 2vw, 1.6rem);
  background: linear-gradient(135deg, ${BRAND.orange}, ${BRAND.orange2});
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
`;

const Subtle = styled.p`
  margin: 4px 0 0;
  color: ${BRAND.textDim};
  font-size: 0.85rem;
`;

const TopActions = styled.div`
  display: flex;
  gap: 10px;
  align-items: center;
`;

const GlobalSearch = styled.div`
  position: relative;
  width: 280px;
  @media (max-width: 768px) {
    width: 100%;
  }
`;

const SearchIcon = styled(FiSearch)`
  position: absolute;
  left: 12px;
  top: 50%;
  transform: translateY(-50%);
  color: ${BRAND.textDim};
`;

const SearchInput = styled.input`
  width: 100%;
  padding: 10px 12px 10px 38px;
  border-radius: 10px;
  border: 1px solid ${BRAND.border};
  background: ${BRAND.panel2};
  color: ${BRAND.text};
  font-size: 0.9rem;
  transition: all 0.15s ease;
  
  &:focus {
    outline: none;
    border-color: ${BRAND.orange};
    box-shadow: 0 0 0 3px ${BRAND.orangeLight};
  }
  
  &::placeholder {
    color: ${BRAND.textMuted};
  }
`;

const IconButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid ${BRAND.border};
  background: ${BRAND.panel};
  color: ${BRAND.text};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
  position: relative;
  
  &:hover {
    border-color: ${BRAND.orange};
    background: ${BRAND.panelHover};
  }
`;

const NotificationBadge = styled.span`
  position: absolute;
  top: -4px;
  right: -4px;
  background: ${BRAND.danger};
  color: white;
  font-size: 10px;
  font-weight: 700;
  padding: 2px 5px;
  border-radius: 10px;
  min-width: 18px;
  text-align: center;
`;

const RefreshBtn = styled.button`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 16px;
  border-radius: 10px;
  border: 1px solid ${BRAND.border};
  background: linear-gradient(180deg, ${BRAND.panel}, ${BRAND.panel2});
  color: ${BRAND.text};
  cursor: pointer;
  font-weight: 500;
  transition: all 0.15s ease;
  
  &:hover {
    transform: translateY(-1px);
    border-color: ${BRAND.orange};
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.35);
  }
`;

const TabBar = styled.div`
  display: flex;
  gap: 4px;
  margin-bottom: 20px;
  flex-wrap: wrap;
  background: rgba(0, 0, 0, 0.4);
  padding: 6px;
  border-radius: 14px;
  border: 1px solid ${BRAND.border};
`;

const Tab = styled.button`
  padding: 10px 18px;
  border-radius: 10px;
  border: none;
  cursor: pointer;
  background: ${(p) => (p.$active ? `linear-gradient(135deg, ${BRAND.orange}, ${BRAND.orange2})` : "transparent")};
  color: ${(p) => (p.$active ? "#fff" : BRAND.textDim)};
  font-weight: 600;
  font-size: 0.9rem;
  transition: all 0.15s ease;
  display: flex;
  align-items: center;
  gap: 8px;
  
  &:hover {
    background: ${(p) => (p.$active ? `linear-gradient(135deg, ${BRAND.orange}, ${BRAND.orange2})` : "rgba(255,255,255,0.08)")};
    color: ${(p) => (p.$active ? "#fff" : BRAND.text)};
  }
  
  svg {
    font-size: 16px;
  }
`;

const TabBadge = styled.span`
  background: ${p => p.$color || "rgba(255,255,255,0.2)"};
  color: ${p => p.$textColor || "#fff"};
  padding: 2px 8px;
  border-radius: 10px;
  font-size: 0.75rem;
  font-weight: 700;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(${(p) => p.$min || 260}px, 1fr));
  gap: ${(p) => p.$gap || 16}px;
  margin: ${(p) => p.$my || 0}px 0;
`;

const KPICard = styled.div`
  border: 1px solid ${BRAND.border};
  background: linear-gradient(180deg, ${BRAND.panel}, ${BRAND.panel2});
  border-radius: 16px;
  padding: 18px;
  position: relative;
  animation: ${fadeInUp} 0.4s ease both;
  animation-delay: ${(p) => p.$delay || 0}ms;
  overflow: hidden;
  
  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 3px;
    background: ${p => p.$accent || BRAND.orange};
    opacity: 0.8;
  }
`;

const KPIHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
`;

const KPIIcon = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${(p) => p.$bg || BRAND.orangeLight};
  color: ${(p) => p.$color || BRAND.orange};
  font-size: 20px;
`;

const KPITrend = styled.div`
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${p => p.$up ? BRAND.successLight : p.$down ? BRAND.dangerLight : "rgba(255,255,255,0.06)"};
  color: ${p => p.$up ? BRAND.success : p.$down ? BRAND.danger : BRAND.textDim};
`;

const KPIName = styled.div`
  font-size: 0.85rem;
  color: ${BRAND.textDim};
  margin-bottom: 6px;
`;

const KPIValue = styled.div`
  font-size: clamp(1.4rem, 2.4vw, 1.8rem);
  font-weight: 700;
  line-height: 1.2;
`;

const KPISub = styled.div`
  margin-top: 6px;
  font-size: 0.8rem;
  color: ${BRAND.textDim};
`;

const Panel = styled.div`
  border: 1px solid ${BRAND.border};
  background: linear-gradient(180deg, ${BRAND.panel}, ${BRAND.panel2});
  border-radius: 16px;
  padding: 18px;
  animation: ${fadeInUp} 0.4s ease both;
`;

const PanelHeader = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 16px;
  flex-wrap: wrap;
  gap: 12px;
  
  h3 {
    margin: 0;
    font-size: 1rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    gap: 10px;
    
    svg {
      color: ${BRAND.orange};
    }
  }
`;

const PanelSubtitle = styled.span`
  color: ${BRAND.textDim};
  font-size: 0.85rem;
`;

const PanelActions = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
`;

const Skeleton = styled.div`
  border-radius: 10px;
  height: ${(p) => p.$h || 12}px;
  background: linear-gradient(90deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.06));
  background-size: 200% 100%;
  animation: ${shimmer} 1.8s linear infinite;
`;

const Table = styled.div`
  width: 100%;
  border-collapse: collapse;
  overflow: hidden;
  border-radius: 12px;
  border: 1px solid ${BRAND.border};
`;

const Tr = styled.div`
  display: grid;
  grid-template-columns: ${(p) => p.$cols || "1.2fr .7fr .7fr .6fr .6fr auto"};
  gap: 12px;
  padding: 12px 14px;
  border-bottom: 1px solid ${BRAND.border};
  background: ${(p) => (p.$head ? "rgba(255,255,255,0.03)" : p.$highlight ? "rgba(255,106,0,0.05)" : "transparent")};
  font-weight: ${(p) => (p.$head ? 600 : 400)};
  font-size: ${(p) => (p.$head ? "0.8rem" : "0.9rem")};
  color: ${(p) => (p.$head ? BRAND.textDim : p.$muted ? BRAND.textDim : BRAND.text)};
  text-transform: ${(p) => (p.$head ? "uppercase" : "none")};
  letter-spacing: ${(p) => (p.$head ? "0.5px" : "0")};
  transition: background 0.15s ease;
  align-items: center;
  
  &:last-child {
    border-bottom: none;
  }
  
  &:not(:first-child):hover {
    background: rgba(255, 255, 255, 0.03);
  }
`;

const Badge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 10px;
  border-radius: 20px;
  font-size: 0.75rem;
  font-weight: 600;
  background: ${(p) => p.$bg || "rgba(255,255,255,0.06)"};
  color: ${(p) => p.$color || BRAND.text};
  white-space: nowrap;
`;

const PriorityBadge = styled(Badge)`
  background: ${p => {
    switch(p.$priority) {
      case "critical": return BRAND.dangerLight;
      case "high": return BRAND.warnLight;
      case "medium": return BRAND.infoLight;
      case "low": return "rgba(255,255,255,0.06)";
      default: return BRAND.successLight;
    }
  }};
  color: ${p => {
    switch(p.$priority) {
      case "critical": return BRAND.danger;
      case "high": return BRAND.warn;
      case "medium": return BRAND.info;
      case "low": return BRAND.textDim;
      default: return BRAND.success;
    }
  }};
`;

const Button = styled.button`
  padding: 8px 14px;
  border-radius: 10px;
  border: 1px solid ${(p) => (p.$primary ? BRAND.orange : p.$danger ? BRAND.danger : BRAND.border)};
  background: ${(p) => (p.$primary ? `linear-gradient(135deg, ${BRAND.orange}, ${BRAND.orange2})` : p.$danger ? BRAND.danger : BRAND.panel)};
  color: #fff;
  cursor: pointer;
  font-weight: 600;
  font-size: 0.85rem;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  transition: all 0.15s ease;
  white-space: nowrap;
  
  &:hover:not(:disabled) {
    transform: translateY(-1px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const SmallButton = styled(Button)`
  padding: 6px 10px;
  font-size: 0.8rem;
`;

const Input = styled.input`
  background: ${BRAND.panel2};
  border: 1px solid ${BRAND.border};
  border-radius: 10px;
  padding: 10px 12px;
  color: #fff;
  width: 100%;
  font-size: 0.9rem;
  transition: all 0.15s ease;
  
  &:focus {
    border-color: ${BRAND.orange};
    box-shadow: 0 0 0 3px ${BRAND.orangeLight};
    outline: none;
  }
  
  &::placeholder {
    color: ${BRAND.textMuted};
  }
`;

const Select = styled.select`
  background: ${BRAND.panel2};
  border: 1px solid ${BRAND.border};
  border-radius: 10px;
  padding: 10px 12px;
  color: #fff;
  font-size: 0.9rem;
  cursor: pointer;
  transition: all 0.15s ease;
  
  &:focus {
    border-color: ${BRAND.orange};
    box-shadow: 0 0 0 3px ${BRAND.orangeLight};
    outline: none;
  }
`;

const Checkbox = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 0.85rem;
  color: ${BRAND.textDim};
  
  input {
    width: 18px;
    height: 18px;
    accent-color: ${BRAND.orange};
  }
`;

const TextArea = styled.textarea`
  background: ${BRAND.panel2};
  border: 1px solid ${BRAND.border};
  border-radius: 10px;
  padding: 10px 12px;
  color: #fff;
  width: 100%;
  font-size: 0.9rem;
  resize: vertical;
  min-height: 80px;
  font-family: inherit;
  transition: all 0.15s ease;
  
  &:focus {
    border-color: ${BRAND.orange};
    box-shadow: 0 0 0 3px ${BRAND.orangeLight};
    outline: none;
  }
`;

const FilterBar = styled.div`
  display: flex;
  gap: 12px;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 16px;
  padding: 12px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 12px;
  border: 1px solid ${BRAND.border};
`;

const FilterGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
`;

const FilterLabel = styled.span`
  font-size: 0.8rem;
  color: ${BRAND.textDim};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const QuickFilters = styled.div`
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
`;

const QuickFilter = styled.button`
  padding: 6px 12px;
  border-radius: 8px;
  border: 1px solid ${p => p.$active ? BRAND.orange : BRAND.border};
  background: ${p => p.$active ? BRAND.orangeLight : "transparent"};
  color: ${p => p.$active ? BRAND.orange : BRAND.textDim};
  font-size: 0.8rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.15s ease;
  display: flex;
  align-items: center;
  gap: 6px;
  
  &:hover {
    border-color: ${BRAND.orange};
    color: ${BRAND.orange};
  }
`;

const ActionBar = styled.div`
  display: flex;
  gap: 8px;
  justify-content: flex-end;
  flex-wrap: wrap;
`;

const Divider = styled.div`
  height: 1px;
  background: ${BRAND.border};
  margin: 20px 0;
`;

/* Alert/Notification Components */
const AlertCard = styled.div`
  display: flex;
  align-items: flex-start;
  gap: 14px;
  padding: 14px;
  border-radius: 12px;
  background: ${p => p.$bg || BRAND.dangerLight};
  border-left: 4px solid ${p => p.$color || BRAND.danger};
  margin-bottom: 10px;
  animation: ${fadeIn} 0.3s ease;
`;

const AlertIcon = styled.div`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${p => p.$bg || "rgba(239,68,68,0.2)"};
  color: ${p => p.$color || BRAND.danger};
  flex-shrink: 0;
`;

const AlertContent = styled.div`
  flex: 1;
  min-width: 0;
`;

const AlertTitle = styled.div`
  font-weight: 600;
  margin-bottom: 4px;
`;

const AlertText = styled.div`
  font-size: 0.85rem;
  color: ${BRAND.textDim};
`;

const AlertActions = styled.div`
  display: flex;
  gap: 8px;
  margin-top: 10px;
`;

/* Quick Actions Grid */
const QuickActionGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 12px;
`;

const QuickAction = styled.button`
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 20px 16px;
  border-radius: 14px;
  background: linear-gradient(180deg, ${BRAND.panel}, ${BRAND.panel2});
  border: 1px solid ${BRAND.border};
  color: ${BRAND.text};
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    border-color: ${BRAND.orange};
    transform: translateY(-3px);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
  }
  
  svg {
    font-size: 26px;
    color: ${p => p.$iconColor || BRAND.orange};
  }
  
  span {
    font-size: 0.85rem;
    font-weight: 500;
    text-align: center;
  }
`;

/* Stats Cards */
const StatRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  
  &:last-child {
    border-bottom: none;
  }
`;

const StatLabel = styled.span`
  font-size: 0.85rem;
  color: ${BRAND.textDim};
`;

const StatValue = styled.span`
  font-weight: 600;
  color: ${p => p.$color || BRAND.text};
`;

/* Activity Timeline */
const Timeline = styled.div`
  position: relative;
  padding-left: 24px;
  
  &::before {
    content: "";
    position: absolute;
    left: 7px;
    top: 0;
    bottom: 0;
    width: 2px;
    background: ${BRAND.border};
  }
`;

const TimelineItem = styled.div`
  position: relative;
  padding-bottom: 20px;
  
  &:last-child {
    padding-bottom: 0;
  }
  
  &::before {
    content: "";
    position: absolute;
    left: -20px;
    top: 4px;
    width: 12px;
    height: 12px;
    border-radius: 50%;
    background: ${p => p.$color || BRAND.orange};
    border: 2px solid ${BRAND.panel};
  }
`;

const TimelineTime = styled.div`
  font-size: 0.75rem;
  color: ${BRAND.textMuted};
  margin-bottom: 4px;
`;

const TimelineContent = styled.div`
  font-size: 0.9rem;
`;

/* Customer Card */
const CustomerCard = styled.div`
  padding: 16px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid ${BRAND.border};
  cursor: pointer;
  transition: all 0.15s ease;
  
  &:hover {
    background: rgba(255, 255, 255, 0.04);
    border-color: ${BRAND.orange};
  }
`;

const CustomerHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 12px;
`;

const CustomerName = styled.div`
  font-weight: 600;
  font-size: 1rem;
`;

const CustomerUnit = styled.div`
  font-size: 0.85rem;
  color: ${BRAND.textDim};
  margin-top: 2px;
`;

const CustomerStats = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 12px;
  margin-top: 12px;
`;

const CustomerStat = styled.div`
  font-size: 0.8rem;
  
  span:first-child {
    color: ${BRAND.textDim};
    display: block;
    margin-bottom: 2px;
  }
  
  span:last-child {
    font-weight: 600;
    color: ${p => p.$color || BRAND.text};
  }
`;

/* Modal Styles */
const Overlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 100;
  animation: ${fadeIn} 0.2s ease;
`;

const Modal = styled.div`
  width: min(800px, 94vw);
  max-height: 90vh;
  overflow-y: auto;
  border-radius: 20px;
  border: 1px solid ${BRAND.border};
  background: linear-gradient(180deg, ${BRAND.panel}, ${BRAND.panel2});
  padding: 24px;
  animation: ${slideIn} 0.3s ease;
`;

const ModalHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  padding-bottom: 16px;
  border-bottom: 1px solid ${BRAND.border};
  
  h2 {
    margin: 0;
    font-size: 1.2rem;
    display: flex;
    align-items: center;
    gap: 12px;
    
    svg {
      color: ${BRAND.orange};
    }
  }
`;

const CloseButton = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid ${BRAND.border};
  background: transparent;
  color: ${BRAND.textDim};
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.15s ease;
  
  &:hover {
    background: ${BRAND.dangerLight};
    border-color: ${BRAND.danger};
    color: ${BRAND.danger};
  }
`;

const ModalBody = styled.div``;

const ModalFooter = styled.div`
  display: flex;
  justify-content: flex-end;
  gap: 10px;
  margin-top: 24px;
  padding-top: 16px;
  border-top: 1px solid ${BRAND.border};
`;

const FormGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(${p => p.$cols || 2}, 1fr);
  gap: 16px;
  
  @media (max-width: 600px) {
    grid-template-columns: 1fr;
  }
`;

const FormField = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const FormLabel = styled.label`
  font-size: 0.8rem;
  color: ${BRAND.textDim};
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const ErrorMsg = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${BRAND.danger};
  font-size: 0.85rem;
  padding: 10px 14px;
  background: ${BRAND.dangerLight};
  border-radius: 10px;
  margin-top: 12px;
`;

const SuccessMsg = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  color: ${BRAND.success};
  font-size: 0.85rem;
  padding: 10px 14px;
  background: ${BRAND.successLight};
  border-radius: 10px;
  margin-top: 12px;
`;

const InfoRow = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid rgba(255, 255, 255, 0.05);
  
  svg {
    color: ${BRAND.orange};
    flex-shrink: 0;
    font-size: 18px;
  }
  
  &:last-child {
    border-bottom: none;
  }
`;

/* Aging Report Styles */
const AgingTable = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 12px;
  margin-top: 12px;
`;

const AgingCell = styled.div`
  padding: 16px;
  border-radius: 12px;
  text-align: center;
  background: ${p => p.$bg || "rgba(255,255,255,0.03)"};
  border: 1px solid ${p => p.$borderColor || BRAND.border};
  
  .label {
    font-size: 0.75rem;
    color: ${BRAND.textDim};
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 8px;
  }
  
  .amount {
    font-size: 1.1rem;
    font-weight: 700;
    color: ${p => p.$color || BRAND.text};
  }
  
  .count {
    font-size: 0.8rem;
    color: ${BRAND.textDim};
    margin-top: 4px;
  }
`;

/* Hours Grid */
const HoursGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
`;

const HoursDay = styled.div`
  padding: 12px 8px;
  border-radius: 10px;
  text-align: center;
  background: ${(p) => (p.$isOpen ? BRAND.successLight : BRAND.dangerLight)};
  border: 1px solid ${(p) => (p.$isOpen ? "rgba(34,197,94,0.3)" : "rgba(239,68,68,0.3)")};
  
  .day {
    font-weight: 600;
    margin-bottom: 6px;
    font-size: 0.85rem;
  }
  
  .hours {
    font-size: 0.75rem;
    color: ${BRAND.textDim};
  }
`;

const ImageGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 12px;
`;

const ImageCard = styled.div`
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid ${BRAND.border};
  aspect-ratio: 16/10;
  background: #000;
  cursor: pointer;
  transition: all 0.2s ease;
  
  &:hover {
    transform: scale(1.02);
    border-color: ${BRAND.orange};
  }
  
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`;

const FeatureTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 8px 14px;
  border-radius: 20px;
  font-size: 0.85rem;
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid ${BRAND.border};
  margin: 4px;
`;

const CouponCard = styled.div`
  padding: 16px;
  border-radius: 12px;
  background: linear-gradient(135deg, ${BRAND.orangeLight}, rgba(255, 133, 51, 0.1));
  border: 1px dashed ${BRAND.orange};
`;

const UnitCard = styled.div`
  padding: 16px;
  border-radius: 12px;
  background: rgba(255, 255, 255, 0.02);
  border: 1px solid ${BRAND.border};
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  flex-wrap: wrap;
  transition: all 0.15s ease;
  
  &:hover {
    border-color: ${BRAND.orange};
  }
`;

const CostBreakdown = styled.div`
  display: grid;
  gap: 8px;
  margin-top: 16px;
  padding: 16px;
  background: rgba(0, 0, 0, 0.2);
  border-radius: 12px;
`;

const CostRow = styled.div`
  display: flex;
  justify-content: space-between;
  padding: 10px 14px;
  background: rgba(255, 255, 255, 0.03);
  border-radius: 8px;
  
  &:last-child {
    background: ${BRAND.orangeLight};
    font-weight: 700;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 40px 20px;
  color: ${BRAND.textDim};
  
  svg {
    font-size: 48px;
    margin-bottom: 16px;
    opacity: 0.5;
  }
  
  h4 {
    margin: 0 0 8px;
    color: ${BRAND.text};
  }
  
  p {
    margin: 0;
    font-size: 0.9rem;
  }
`;

const LoadingOverlay = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 20px;
  
  svg {
    animation: ${pulse} 1s ease infinite;
    font-size: 48px;
    color: ${BRAND.orange};
  }
`;

/* ================================ COMPONENT ================================ */
export default function Admin() {
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState(null);
  const [activeTab, setActiveTab] = useState("dashboard");
  const [globalSearch, setGlobalSearch] = useState("");
  const [lastRefresh, setLastRefresh] = useState(new Date());

  // API data states
  const [movein, setMovein] = useState(null);
  const [location, setLocation] = useState(null);
  const [available, setAvailable] = useState(null);
  const [rentroll, setRentroll] = useState(null);
  const [reviews, setReviews] = useState(null);
  const [waitingList, setWaitingList] = useState(null);
  const [images, setImages] = useState(null);
  const [paymentPortalUrl, setPaymentPortalUrl] = useState(null);

  // UI States
  const [costCalc, setCostCalc] = useState({
    selectedUnit: null,
    selectedInsurance: null,
    moveInDate: new Date().toISOString().slice(0, 10),
    costResult: null,
    calculating: false,
  });

  // Customer filters
  const [custSearch, setCustSearch] = useState("");
  const [custFilter, setCustFilter] = useState("all"); // all, delinquent, current, critical
  const [custSort, setCustSort] = useState("balance_desc");

  // Review filters
  const [reviewFilter, setReviewFilter] = useState("all");

  // Modals
  const [modalOpen, setModalOpen] = useState(null); // 'coupon', 'customer', 'waitinglist', 'bulkEmail', 'moveIn'
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [selectedWLItem, setSelectedWLItem] = useState(null);

  // Coupon form
  const [couponForm, setCouponForm] = useState({
    to_name: "",
    to_email: "",
    coupon_amount: 15,
    coupon_code: "",
    expiration_date: "",
    note: "",
    verified_review: false,
  });
  const [sendState, setSendState] = useState({ sending: false, ok: "", error: "" });

  // Customer notes
  const [customerNotes, setCustomerNotes] = useState({});
  const [newNote, setNewNote] = useState("");

  // Bulk email
  const [bulkEmailRecipients, setBulkEmailRecipients] = useState([]);
  const [bulkEmailSubject, setBulkEmailSubject] = useState("");
  const [bulkEmailBody, setBulkEmailBody] = useState("");

  const load = useCallback(async () => {
    setErr(null);
    setLoading(true);
    try {
      const [mi, loc, rr, av, rv, wl, img, pp] = await Promise.allSettled([
        fetchJSON("/api/movein"),
        fetchJSON("/api/location"),
        fetchJSON("/api/rentroll"),
        fetchJSON("/api/available"),
        fetchJSON("/api/reviews").catch(() => null),
        fetchJSON("/api/waitinglist").catch(() => null),
        fetchJSON("/api/images").catch(() => null),
        fetchJSON("/api/paymentportal").catch(() => null),
      ]);

      if (mi.status === "fulfilled") setMovein(mi.value);
      if (loc.status === "fulfilled") setLocation(loc.value);
      if (rr.status === "fulfilled") setRentroll(rr.value);
      if (av.status === "fulfilled") setAvailable(av.value);
      if (rv.status === "fulfilled") setReviews(rv.value);
      if (wl.status === "fulfilled") setWaitingList(wl.value);
      if (img.status === "fulfilled") setImages(img.value);
      if (pp.status === "fulfilled") setPaymentPortalUrl(pp.value?.url);

      setLastRefresh(new Date());
    } catch (e) {
      setErr(typeof e?.body === "object" ? JSON.stringify(e.body) : String(e?.body || e?.message || e));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  useEffect(() => {
    const t = setInterval(load, 5 * 60 * 1000);
    return () => clearInterval(t);
  }, [load]);

  // Derived data
  const bySize = useMemo(() => buildBySize({ movein, location, available }), [movein, location, available]);
  const kpi = useMemo(() => computeKPIs({ bySize, rentroll, location, waitingList }), [bySize, rentroll, location, waitingList]);
  const balanceBuckets = useMemo(() => toBalanceBuckets(rentroll), [rentroll]);
  const customers = useMemo(() => normalizeCustomers(rentroll), [rentroll]);
  const waitingListItems = useMemo(() => normalizeWaitingList(waitingList), [waitingList]);

  const vacancyBar = useMemo(() => {
    return bySize.map((r) => ({
      size: r.size,
      Vacant: safeNum(r.vacantUnits),
      Total: safeNum(r.totalUnits || 0),
      price: r.minPrice,
    }));
  }, [bySize]);

  const locationInfo = location?.info || location?.location || location;
  const hoursOfOperation = locationInfo?.hoursOfOperation;
  const facilityFeatures = locationInfo?.facilityFeatures || [];
  const locationFeatures = locationInfo?.locationFeatures || [];
  const locationServices = locationInfo?.locationServices || [];
  const coupons = locationInfo?.coupons || [];
  const units = locationInfo?.units || [];
  const imageLinks = images?.imageLinks || [];

  // Occupancy pie
  const occupancyPie = useMemo(() => {
    if (kpi.totalUnits == null) return [];
    return [
      { name: "Occupied", value: kpi.occupiedUnits || 0 },
      { name: "Vacant", value: kpi.vacantUnits || 0 },
    ];
  }, [kpi]);

  // Insurance pie
  const insurancePie = useMemo(() => {
    if (!kpi.customers) return [];
    return [
      { name: "Insured", value: kpi.insuranceCount || 0 },
      { name: "Uninsured", value: kpi.customers - (kpi.insuranceCount || 0) },
    ];
  }, [kpi]);

  // Filtered customers
  const filteredCustomers = useMemo(() => {
    let list = customers.slice();
    
    // Global search
    if (globalSearch.trim()) {
      const q = globalSearch.trim().toLowerCase();
      list = list.filter((c) =>
        [c.name, c.unit, c.email, c.phone].join(" ").toLowerCase().includes(q)
      );
    }
    
    // Customer search
    if (custSearch.trim()) {
      const q = custSearch.trim().toLowerCase();
      list = list.filter((c) =>
        [c.name, c.unit, c.email, c.phone].join(" ").toLowerCase().includes(q)
      );
    }

    // Quick filter
    switch (custFilter) {
      case "delinquent":
        list = list.filter((c) => c.isDelinquent);
        break;
      case "current":
        list = list.filter((c) => !c.isDelinquent);
        break;
      case "critical":
        list = list.filter((c) => c.priority === "critical");
        break;
      case "no-insurance":
        list = list.filter((c) => !c.insurance);
        break;
    }

    // Sort
    switch (custSort) {
      case "name_asc":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "unit_asc":
        list.sort((a, b) => String(a.unit).localeCompare(String(b.unit)));
        break;
      case "balance_asc":
        list.sort((a, b) => a.balance - b.balance);
        break;
      case "overdue_desc":
        list.sort((a, b) => b.overdueDays - a.overdueDays);
        break;
      case "balance_desc":
      default:
        list.sort((a, b) => b.balance - a.balance);
    }

    return list;
  }, [customers, globalSearch, custSearch, custFilter, custSort]);

  // Reviews
  const normalizedReviews = useMemo(() => {
    const arr = Array.isArray(reviews?.reviews || reviews) ? reviews.reviews || reviews : [];
    return arr.map((r, i) => ({
      id: r.id || r.reviewId || `rev-${i}`,
      name: r.customerName || r.reviewerName || r.author || "Anonymous",
      rating: safeNum(r.rating || r.stars || r.score),
      text: r.review || r.comment || r.text || "",
      date: (r.date || r.reviewDate || "").slice(0, 10),
      reply: r.reply || "",
    }));
  }, [reviews]);

  const shownReviews = useMemo(() => {
    switch (reviewFilter) {
      case "good":
        return normalizedReviews.filter((r) => r.rating >= 4);
      case "meh":
        return normalizedReviews.filter((r) => r.rating === 3);
      case "bad":
        return normalizedReviews.filter((r) => r.rating > 0 && r.rating <= 2);
      default:
        return normalizedReviews;
    }
  }, [normalizedReviews, reviewFilter]);

  const avgRating = useMemo(() => {
    if (normalizedReviews.length === 0) return null;
    const sum = normalizedReviews.reduce((s, r) => s + r.rating, 0);
    return (sum / normalizedReviews.length).toFixed(1);
  }, [normalizedReviews]);

  // Alerts
  const alerts = useMemo(() => {
    const list = [];
    
    // Critical delinquent accounts
    const critical = customers.filter((c) => c.priority === "critical");
    if (critical.length > 0) {
      list.push({
        type: "danger",
        icon: FiAlertTriangle,
        title: `${critical.length} Critical Accounts (90+ days overdue)`,
        text: `Total at risk: ${toCurrency(critical.reduce((s, c) => s + c.balance, 0))}`,
        action: () => {
          setCustFilter("critical");
          setActiveTab("customers");
        },
        actionLabel: "View Accounts",
      });
    }
    
    // Waiting list with available units
    if (waitingListItems.length > 0 && kpi.vacantUnits > 0) {
      list.push({
        type: "info",
        icon: FiUsers,
        title: `${waitingListItems.length} prospects on waiting list`,
        text: `${kpi.vacantUnits} units currently available - consider reaching out`,
        action: () => setActiveTab("waitinglist"),
        actionLabel: "View Waiting List",
      });
    }
    
    // Low insurance uptake
    if (kpi.insuranceRate != null && kpi.insuranceRate < 50) {
      list.push({
        type: "warn",
        icon: FiShield,
        title: "Low Insurance Uptake",
        text: `Only ${Math.round(kpi.insuranceRate)}% of customers have insurance - opportunity to increase`,
        action: () => {
          setCustFilter("no-insurance");
          setActiveTab("customers");
        },
        actionLabel: "View Uninsured",
      });
    }
    
    // New reviews
    const recentBadReviews = normalizedReviews.filter((r) => r.rating <= 2 && daysSince(r.date) < 7);
    if (recentBadReviews.length > 0) {
      list.push({
        type: "danger",
        icon: FiStar,
        title: `${recentBadReviews.length} negative review(s) this week`,
        text: "Consider following up with these customers",
        action: () => {
          setReviewFilter("bad");
          setActiveTab("reviews");
        },
        actionLabel: "View Reviews",
      });
    }
    
    return list;
  }, [customers, waitingListItems, kpi, normalizedReviews]);

  // Coupon helpers
  const generateCode = () => {
    const ts = Date.now().toString(36).toUpperCase().slice(-6);
    const rnd = Math.random().toString(36).toUpperCase().slice(2, 6);
    return `NHS-${ts}-${rnd}`;
  };

  const defaultExpiry = () => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  };

  const openCouponModal = (seed = {}) => {
    setSendState({ sending: false, ok: "", error: "" });
    setCouponForm({
      to_name: seed.name || "",
      to_email: seed.email || "",
      coupon_amount: 15,
      coupon_code: generateCode(),
      expiration_date: defaultExpiry(),
      note: "",
      verified_review: false,
    });
    setModalOpen("coupon");
  };

  const sendCoupon = async () => {
    setSendState({ sending: true, ok: "", error: "" });
    try {
      if (!couponForm.verified_review) throw new Error("Please confirm a U-Haul review exists.");
      if (!couponForm.to_email || !/.+@.+\..+/.test(couponForm.to_email))
        throw new Error("Valid recipient email required.");

      const templateParams = {
        to_email: couponForm.to_email,
        to_name: couponForm.to_name || "Valued Customer",
        business_name: BUSINESS_NAME,
        location_name: LOCATION_NAME,
        uhaul_review_url: UHAUL_REVIEW_URL,
        portal_url: PORTAL_URL,
        support_email: SUPPORT_EMAIL,
        support_phone: SUPPORT_PHONE,
        logo_url: LOGO_URL,
        coupon_code: couponForm.coupon_code,
        coupon_amount: couponForm.coupon_amount,
        expiration_date: couponForm.expiration_date,
        subject: `Your $${couponForm.coupon_amount} rent credit – thank you for your review!`,
        title: "Thank you for your review",
        note: couponForm.note || "",
        reply_to: SUPPORT_EMAIL,
      };

      const res = await emailjs.send(EMAILJS.serviceId, EMAILJS.templateId, templateParams, {
        publicKey: EMAILJS.publicKey,
      });

      if (res?.status !== 200) throw new Error(`EmailJS error: ${res?.text || res?.status}`);

      try {
        localStorage.setItem(`coupon_sent:${templateParams.to_email}:${templateParams.coupon_code}`, new Date().toISOString());
      } catch {}

      setSendState({ sending: false, ok: "Coupon email sent successfully!", error: "" });
    } catch (e) {
      setSendState({ sending: false, ok: "", error: String(e?.message || e) });
    }
  };

  // Move-in cost calculator
  const calculateMoveInCost = async () => {
    if (!costCalc.selectedUnit) return;
    setCostCalc((s) => ({ ...s, calculating: true, costResult: null }));
    try {
      const params = new URLSearchParams({
        UnitId: costCalc.selectedUnit.unitId || costCalc.selectedUnit.rentableObjectId,
        ExpectedMoveInDate: costCalc.moveInDate,
      });
      if (costCalc.selectedInsurance) {
        params.set("InsuranceId", costCalc.selectedInsurance);
      }
      const result = await fetchJSON(`/api/movein/cost?${params.toString()}`);
      setCostCalc((s) => ({ ...s, calculating: false, costResult: result }));
    } catch (e) {
      console.error("Cost calc error:", e);
      setCostCalc((s) => ({ ...s, calculating: false }));
    }
  };

  // Export functions
  const exportCustomers = () => {
    const data = filteredCustomers.map((c) => ({
      Name: c.name,
      Unit: c.unit,
      Email: c.email,
      Phone: c.phone,
      Balance: c.balance,
      "Street Rate": c.streetRate,
      "Paid Thru": c.paidThru,
      "Days Overdue": c.overdueDays,
      Insurance: c.insurance ? "Yes" : "No",
      "Move-In Date": c.moveInDate,
    }));
    exportToCSV(data, "customers");
  };

  const exportDelinquent = () => {
    const data = customers
      .filter((c) => c.isDelinquent)
      .sort((a, b) => b.overdueDays - a.overdueDays)
      .map((c) => ({
        Name: c.name,
        Unit: c.unit,
        Email: c.email,
        Phone: c.phone,
        Balance: c.balance,
        "Days Overdue": c.overdueDays,
        "Aging Bucket": c.agingBucket,
        Priority: c.priority,
      }));
    exportToCSV(data, "delinquent_accounts");
  };

  /* ================================ RENDER ================================ */
  return (
    <Page>
      <Container>
        {/* Top Bar */}
        <TopBar>
          <TitleSection>
            <Logo>NH</Logo>
            <TitleBlock>
              <Title>Operations Dashboard</Title>
              <Subtle>
                {locationInfo?.name || BUSINESS_NAME} · Last updated {lastRefresh.toLocaleTimeString()}
              </Subtle>
            </TitleBlock>
          </TitleSection>

          <TopActions>
            <GlobalSearch>
              <SearchIcon />
              <SearchInput
                placeholder="Search customers, units..."
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
              />
            </GlobalSearch>

            <IconButton title="Notifications">
              <FiBell />
              {alerts.length > 0 && <NotificationBadge>{alerts.length}</NotificationBadge>}
            </IconButton>

            {paymentPortalUrl && (
              <RefreshBtn as="a" href={paymentPortalUrl} target="_blank" rel="noopener">
                <FiExternalLink /> Payment Portal
              </RefreshBtn>
            )}

            <RefreshBtn onClick={load}>
              <FiRefreshCcw /> Refresh
            </RefreshBtn>
          </TopActions>
        </TopBar>

        {/* Tab Navigation */}
        <TabBar>
          {[
            { id: "dashboard", label: "Dashboard", icon: <FiHome /> },
            { id: "financial", label: "Financial", icon: <FiDollarSign />, badge: kpi.delinquentCount > 0 ? kpi.delinquentCount : null, badgeColor: BRAND.dangerLight },
            { id: "customers", label: "Customers", icon: <FiUsers />, badge: customers.length },
            { id: "inventory", label: "Inventory", icon: <FiBox /> },
            { id: "waitinglist", label: "Waiting List", icon: <FiClipboard />, badge: waitingListItems.length > 0 ? waitingListItems.length : null, badgeColor: BRAND.infoLight },
            { id: "reviews", label: "Reviews", icon: <FiStar />, badge: avgRating ? `${avgRating}★` : null },
            { id: "facility", label: "Facility", icon: <FiMapPin /> },
          ].map((tab) => (
            <Tab key={tab.id} $active={activeTab === tab.id} onClick={() => setActiveTab(tab.id)}>
              {tab.icon} {tab.label}
              {tab.badge && (
                <TabBadge $color={tab.badgeColor}>{tab.badge}</TabBadge>
              )}
            </Tab>
          ))}
        </TabBar>

        {/* ================== DASHBOARD TAB ================== */}
        {activeTab === "dashboard" && (
          <>
            {/* Alerts */}
            {alerts.length > 0 && (
              <Panel style={{ marginBottom: 20 }}>
                <PanelHeader>
                  <h3><FiBell /> Action Required</h3>
                  <PanelSubtitle>{alerts.length} items need attention</PanelSubtitle>
                </PanelHeader>
                {alerts.map((alert, i) => (
                  <AlertCard
                    key={i}
                    $bg={alert.type === "danger" ? BRAND.dangerLight : alert.type === "warn" ? BRAND.warnLight : BRAND.infoLight}
                    $color={alert.type === "danger" ? BRAND.danger : alert.type === "warn" ? BRAND.warn : BRAND.info}
                  >
                    <AlertIcon
                      $bg={alert.type === "danger" ? "rgba(239,68,68,0.2)" : alert.type === "warn" ? "rgba(245,158,11,0.2)" : "rgba(59,130,246,0.2)"}
                      $color={alert.type === "danger" ? BRAND.danger : alert.type === "warn" ? BRAND.warn : BRAND.info}
                    >
                      <alert.icon />
                    </AlertIcon>
                    <AlertContent>
                      <AlertTitle>{alert.title}</AlertTitle>
                      <AlertText>{alert.text}</AlertText>
                      <AlertActions>
                        <SmallButton $primary onClick={alert.action}>
                          {alert.actionLabel} <FiChevronRight />
                        </SmallButton>
                      </AlertActions>
                    </AlertContent>
                  </AlertCard>
                ))}
              </Panel>
            )}

            {/* KPIs */}
            <Grid $min={180} $gap={16}>
              <KPICard $delay={0} $accent={BRAND.orange}>
                <KPIHeader>
                  <KPIIcon><FiBox /></KPIIcon>
                </KPIHeader>
                <KPIName>Total Units</KPIName>
                {loading ? <Skeleton $h={28} /> : <KPIValue>{kpi.totalUnits ?? "—"}</KPIValue>}
                <KPISub>{kpi.vacantUnits ?? 0} available</KPISub>
              </KPICard>

              <KPICard $delay={50} $accent={BRAND.success}>
                <KPIHeader>
                  <KPIIcon $bg={BRAND.successLight} $color={BRAND.success}><FiTrendingUp /></KPIIcon>
                </KPIHeader>
                <KPIName>Occupancy</KPIName>
                {loading ? <Skeleton $h={28} /> : (
                  <KPIValue>{kpi.occPct == null ? "—" : `${clampPct(kpi.occPct)}%`}</KPIValue>
                )}
                <KPISub>{kpi.occupiedUnits ?? 0} occupied</KPISub>
              </KPICard>

              <KPICard $delay={100} $accent={BRAND.info}>
                <KPIHeader>
                  <KPIIcon $bg={BRAND.infoLight} $color={BRAND.info}><FiDollarSign /></KPIIcon>
                </KPIHeader>
                <KPIName>Monthly Revenue</KPIName>
                {loading ? <Skeleton $h={28} /> : <KPIValue>{toCompactCurrency(kpi.monthlyRevenue)}</KPIValue>}
                <KPISub>Rent + Insurance</KPISub>
              </KPICard>

              <KPICard $delay={150} $accent={BRAND.warn}>
                <KPIHeader>
                  <KPIIcon $bg={BRAND.warnLight} $color={BRAND.warn}><FiAlertTriangle /></KPIIcon>
                </KPIHeader>
                <KPIName>AR Balance</KPIName>
                {loading ? <Skeleton $h={28} /> : <KPIValue>{toCurrency(kpi.arBalance)}</KPIValue>}
                <KPISub>{kpi.delinquentCount} delinquent</KPISub>
              </KPICard>

              <KPICard $delay={200} $accent={BRAND.purple}>
                <KPIHeader>
                  <KPIIcon $bg={BRAND.purpleLight} $color={BRAND.purple}><FiShield /></KPIIcon>
                </KPIHeader>
                <KPIName>Insurance</KPIName>
                {loading ? <Skeleton $h={28} /> : (
                  <KPIValue>{kpi.insuranceRate == null ? "—" : `${Math.round(kpi.insuranceRate)}%`}</KPIValue>
                )}
                <KPISub>{toCurrency(kpi.totalInsuranceRevenue)}/mo</KPISub>
              </KPICard>

              <KPICard $delay={250} $accent={BRAND.pink}>
                <KPIHeader>
                  <KPIIcon $bg={BRAND.pinkLight} $color={BRAND.pink}><FiUsers /></KPIIcon>
                </KPIHeader>
                <KPIName>Waiting List</KPIName>
                {loading ? <Skeleton $h={28} /> : <KPIValue>{kpi.waitingListCount}</KPIValue>}
                <KPISub>Prospects</KPISub>
              </KPICard>
            </Grid>

            {/* Charts Row */}
            <Grid $min={400} $gap={16} $my={20}>
              <Panel>
                <PanelHeader>
                  <h3><FiBarChart2 /> Vacancy by Size</h3>
                </PanelHeader>
                {loading ? <Skeleton $h={280} /> : bySize.length === 0 ? (
                  <EmptyState>
                    <FiBox />
                    <h4>No Data</h4>
                    <p>Unit availability data not available</p>
                  </EmptyState>
                ) : (
                  <div style={{ width: "100%", height: 280 }}>
                    <ResponsiveContainer>
                      <BarChart data={vacancyBar} barGap={4}>
                        <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
                        <XAxis dataKey="size" tick={{ fill: BRAND.textDim, fontSize: 11 }} />
                        <YAxis tick={{ fill: BRAND.textDim, fontSize: 11 }} allowDecimals={false} />
                        <Tooltip
                          contentStyle={{ background: BRAND.panel2, border: `1px solid ${BRAND.border}`, borderRadius: 8, color: BRAND.text }}
                          formatter={(value, name, props) => {
                            if (name === "Vacant" && props.payload.price) {
                              return [value, `Vacant (from ${toCurrency(props.payload.price)}/mo)`];
                            }
                            return [value, name];
                          }}
                        />
                        <Legend />
                        <Bar dataKey="Total" fill="rgba(255,255,255,.15)" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="Vacant" fill={BRAND.orange} radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                )}
              </Panel>

              <Panel>
                <PanelHeader>
                  <h3><FiPieChart /> Portfolio Breakdown</h3>
                </PanelHeader>
                <Grid $min={150} $gap={16}>
                  <div>
                    <div style={{ textAlign: "center", marginBottom: 10, fontSize: "0.85rem", color: BRAND.textDim }}>
                      Occupancy
                    </div>
                    {loading ? <Skeleton $h={140} /> : (
                      <div style={{ width: "100%", height: 140 }}>
                        <ResponsiveContainer>
                          <PieChart>
                            <Pie data={occupancyPie} cx="50%" cy="50%" innerRadius={35} outerRadius={55} dataKey="value">
                              <Cell fill={BRAND.success} />
                              <Cell fill={BRAND.danger} />
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </div>
                  <div>
                    <div style={{ textAlign: "center", marginBottom: 10, fontSize: "0.85rem", color: BRAND.textDim }}>
                      Insurance
                    </div>
                    {loading ? <Skeleton $h={140} /> : (
                      <div style={{ width: "100%", height: 140 }}>
                        <ResponsiveContainer>
                          <PieChart>
                            <Pie data={insurancePie} cx="50%" cy="50%" innerRadius={35} outerRadius={55} dataKey="value">
                              <Cell fill={BRAND.purple} />
                              <Cell fill="rgba(255,255,255,0.1)" />
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                      </div>
                    )}
                  </div>
                </Grid>
              </Panel>
            </Grid>

            {/* Quick Actions */}
            <Panel>
              <PanelHeader>
                <h3><FiActivity /> Quick Actions</h3>
              </PanelHeader>
              <QuickActionGrid>
                <QuickAction onClick={() => setActiveTab("customers")}>
                  <FiUsers />
                  <span>View Customers</span>
                </QuickAction>
                <QuickAction onClick={() => { setCustFilter("delinquent"); setActiveTab("customers"); }} $iconColor={BRAND.warn}>
                  <FiAlertTriangle />
                  <span>Delinquent ({kpi.delinquentCount})</span>
                </QuickAction>
                <QuickAction onClick={() => setActiveTab("waitinglist")} $iconColor={BRAND.info}>
                  <FiClipboard />
                  <span>Waiting List</span>
                </QuickAction>
                <QuickAction onClick={() => setActiveTab("inventory")} $iconColor={BRAND.success}>
                  <FiDollarSign />
                  <span>Cost Calculator</span>
                </QuickAction>
                <QuickAction onClick={() => window.open(UHAUL_REVIEW_URL, "_blank")} $iconColor={BRAND.purple}>
                  <FiExternalLink />
                  <span>U-Haul Reviews</span>
                </QuickAction>
                <QuickAction onClick={exportDelinquent} $iconColor={BRAND.cyan}>
                  <FiDownload />
                  <span>Export AR Report</span>
                </QuickAction>
              </QuickActionGrid>
            </Panel>
          </>
        )}

        {/* ================== FINANCIAL TAB ================== */}
        {activeTab === "financial" && (
          <>
            {/* Financial KPIs */}
            <Grid $min={200} $gap={16}>
              <KPICard $accent={BRAND.success}>
                <KPIIcon $bg={BRAND.successLight} $color={BRAND.success}><FiDollarSign /></KPIIcon>
                <KPIName>Monthly Rent Revenue</KPIName>
                <KPIValue>{toCurrency(kpi.streetRateSum)}</KPIValue>
              </KPICard>
              <KPICard $accent={BRAND.purple}>
                <KPIIcon $bg={BRAND.purpleLight} $color={BRAND.purple}><FiShield /></KPIIcon>
                <KPIName>Insurance Revenue</KPIName>
                <KPIValue>{toCurrency(kpi.totalInsuranceRevenue)}</KPIValue>
              </KPICard>
              <KPICard $accent={BRAND.warn}>
                <KPIIcon $bg={BRAND.warnLight} $color={BRAND.warn}><FiAlertTriangle /></KPIIcon>
                <KPIName>Accounts Receivable</KPIName>
                <KPIValue>{toCurrency(kpi.arBalance)}</KPIValue>
              </KPICard>
              <KPICard $accent={BRAND.info}>
                <KPIIcon $bg={BRAND.infoLight} $color={BRAND.info}><FiTrendingUp /></KPIIcon>
                <KPIName>Avg Rent/Unit</KPIName>
                <KPIValue>{toCurrency(kpi.avgRent)}</KPIValue>
              </KPICard>
            </Grid>

            {/* AR Aging Report */}
            <Panel style={{ marginTop: 20 }}>
              <PanelHeader>
                <h3><FiFileText /> Accounts Receivable Aging</h3>
                <PanelActions>
                  <Button onClick={exportDelinquent}>
                    <FiDownload /> Export Report
                  </Button>
                </PanelActions>
              </PanelHeader>
              
              <AgingTable>
                <AgingCell $bg={BRAND.successLight} $borderColor="rgba(34,197,94,0.3)" $color={BRAND.success}>
                  <div className="label">Current</div>
                  <div className="amount">{toCurrency(0)}</div>
                  <div className="count">{kpi.agingCount.current} accounts</div>
                </AgingCell>
                <AgingCell $color={BRAND.text}>
                  <div className="label">1-30 Days</div>
                  <div className="amount">{toCurrency(kpi.aging["1-30"])}</div>
                  <div className="count">{kpi.agingCount["1-30"]} accounts</div>
                </AgingCell>
                <AgingCell $bg={BRAND.warnLight} $borderColor="rgba(245,158,11,0.3)" $color={BRAND.warn}>
                  <div className="label">31-60 Days</div>
                  <div className="amount">{toCurrency(kpi.aging["31-60"])}</div>
                  <div className="count">{kpi.agingCount["31-60"]} accounts</div>
                </AgingCell>
                <AgingCell $bg={BRAND.orangeLight} $borderColor="rgba(255,106,0,0.3)" $color={BRAND.orange}>
                  <div className="label">61-90 Days</div>
                  <div className="amount">{toCurrency(kpi.aging["61-90"])}</div>
                  <div className="count">{kpi.agingCount["61-90"]} accounts</div>
                </AgingCell>
                <AgingCell $bg={BRAND.dangerLight} $borderColor="rgba(239,68,68,0.3)" $color={BRAND.danger}>
                  <div className="label">90+ Days</div>
                  <div className="amount">{toCurrency(kpi.aging["90+"])}</div>
                  <div className="count">{kpi.agingCount["90+"]} accounts</div>
                </AgingCell>
              </AgingTable>
            </Panel>

            {/* Collections Queue */}
            <Panel style={{ marginTop: 20 }}>
              <PanelHeader>
                <h3><FiAlertTriangle /> Collections Queue</h3>
                <PanelSubtitle>Prioritized by days overdue</PanelSubtitle>
              </PanelHeader>
              
              {loading ? <Skeleton $h={300} /> : (
                <Table>
                  <Tr $head $cols="1.2fr .6fr .6fr .7fr .6fr .6fr auto">
                    <div>Customer</div>
                    <div>Unit</div>
                    <div>Balance</div>
                    <div>Days Overdue</div>
                    <div>Last Payment</div>
                    <div>Priority</div>
                    <div>Actions</div>
                  </Tr>
                  {customers
                    .filter((c) => c.isDelinquent)
                    .sort((a, b) => b.overdueDays - a.overdueDays)
                    .slice(0, 20)
                    .map((c) => (
                      <Tr key={c.id} $cols="1.2fr .6fr .6fr .7fr .6fr .6fr auto" $highlight={c.priority === "critical"}>
                        <div>
                          <div style={{ fontWeight: 600 }}>{c.name}</div>
                          <div style={{ fontSize: "0.8rem", color: BRAND.textDim }}>{c.email || c.phone}</div>
                        </div>
                        <div>{c.unit}</div>
                        <div style={{ fontWeight: 600, color: BRAND.warn }}>{toCurrency(c.balance)}</div>
                        <div>{c.overdueDays} days</div>
                        <div style={{ color: BRAND.textDim }}>{formatDateShort(c.paidThru)}</div>
                        <div>
                          <PriorityBadge $priority={c.priority}>
                            {c.priority.toUpperCase()}
                          </PriorityBadge>
                        </div>
                        <ActionBar>
                          {c.email && (
                            <SmallButton onClick={() => window.open(`mailto:${c.email}?subject=Payment Reminder - ${BUSINESS_NAME}`)}>
                              <FiMail />
                            </SmallButton>
                          )}
                          {c.phone && (
                            <SmallButton onClick={() => window.open(`tel:${c.phone}`)}>
                              <FiPhone />
                            </SmallButton>
                          )}
                          <SmallButton onClick={() => { setSelectedCustomer(c); setModalOpen("customer"); }}>
                            <FiInfo />
                          </SmallButton>
                        </ActionBar>
                      </Tr>
                    ))}
                </Table>
              )}
            </Panel>

            {/* Balance Distribution Chart */}
            <Panel style={{ marginTop: 20 }}>
              <PanelHeader>
                <h3><FiBarChart2 /> Balance Distribution</h3>
              </PanelHeader>
              {loading ? <Skeleton $h={260} /> : (
                <div style={{ width: "100%", height: 260 }}>
                  <ResponsiveContainer>
                    <BarChart data={balanceBuckets}>
                      <CartesianGrid stroke="rgba(255,255,255,.08)" vertical={false} />
                      <XAxis dataKey="label" tick={{ fill: BRAND.textDim, fontSize: 11 }} />
                      <YAxis tick={{ fill: BRAND.textDim, fontSize: 11 }} allowDecimals={false} />
                      <Tooltip
                        formatter={(value, name) => {
                          if (name === "count") return [value, "Accounts"];
                          if (name === "total") return [toCurrency(value), "Total $"];
                          return [value, name];
                        }}
                        contentStyle={{ background: BRAND.panel2, border: `1px solid ${BRAND.border}`, borderRadius: 8 }}
                      />
                      <Legend />
                      <Bar dataKey="count" name="Accounts" fill={BRAND.orange} radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </Panel>
          </>
        )}

        {/* ================== CUSTOMERS TAB ================== */}
        {activeTab === "customers" && (
          <Panel>
            <PanelHeader>
              <h3><FiUsers /> Customer Directory</h3>
              <PanelActions>
                <Button onClick={exportCustomers}>
                  <FiDownload /> Export
                </Button>
              </PanelActions>
            </PanelHeader>

            <FilterBar>
              <FilterGroup style={{ flex: 1, minWidth: 200 }}>
                <FiSearch style={{ color: BRAND.textDim }} />
                <Input
                  placeholder="Search name, unit, email, phone..."
                  value={custSearch}
                  onChange={(e) => setCustSearch(e.target.value)}
                  style={{ maxWidth: 300 }}
                />
              </FilterGroup>

              <QuickFilters>
                <QuickFilter $active={custFilter === "all"} onClick={() => setCustFilter("all")}>
                  All ({customers.length})
                </QuickFilter>
                <QuickFilter $active={custFilter === "delinquent"} onClick={() => setCustFilter("delinquent")}>
                  <FiAlertTriangle /> Delinquent ({kpi.delinquentCount})
                </QuickFilter>
                <QuickFilter $active={custFilter === "current"} onClick={() => setCustFilter("current")}>
                  <FiCheckCircle /> Current
                </QuickFilter>
                <QuickFilter $active={custFilter === "no-insurance"} onClick={() => setCustFilter("no-insurance")}>
                  <FiShield /> No Insurance
                </QuickFilter>
              </QuickFilters>

              <Select value={custSort} onChange={(e) => setCustSort(e.target.value)}>
                <option value="balance_desc">Balance (High → Low)</option>
                <option value="balance_asc">Balance (Low → High)</option>
                <option value="overdue_desc">Days Overdue</option>
                <option value="name_asc">Name (A → Z)</option>
                <option value="unit_asc">Unit Number</option>
              </Select>
            </FilterBar>

            {loading ? (
              <LoadingOverlay><FiRefreshCcw /></LoadingOverlay>
            ) : filteredCustomers.length === 0 ? (
              <EmptyState>
                <FiUsers />
                <h4>No Customers Found</h4>
                <p>Try adjusting your search or filters</p>
              </EmptyState>
            ) : (
              <Table>
                <Tr $head $cols="1.4fr .5fr .8fr .6fr .6fr .5fr auto">
                  <div>Customer</div>
                  <div>Unit</div>
                  <div>Contact</div>
                  <div>Paid Thru</div>
                  <div>Balance</div>
                  <div>Status</div>
                  <div>Actions</div>
                </Tr>
                {filteredCustomers.slice(0, 50).map((c) => (
                  <Tr key={c.id} $cols="1.4fr .5fr .8fr .6fr .6fr .5fr auto" $highlight={c.priority === "critical"}>
                    <div>
                      <div style={{ fontWeight: 600, display: "flex", alignItems: "center", gap: 8 }}>
                        {c.name}
                        {c.insurance && (
                          <Badge $bg={BRAND.successLight} $color={BRAND.success}>
                            <FiShield size={10} />
                          </Badge>
                        )}
                      </div>
                      <div style={{ fontSize: "0.8rem", color: BRAND.textDim }}>
                        {c.daysOccupied} days · {toCurrency(c.streetRate)}/mo
                      </div>
                    </div>
                    <div style={{ fontWeight: 500 }}>{c.unit}</div>
                    <div style={{ fontSize: "0.85rem" }}>
                      {c.email && <div style={{ overflow: "hidden", textOverflow: "ellipsis" }}>{c.email}</div>}
                      {c.phone && <div style={{ color: BRAND.textDim }}>{c.phone}</div>}
                    </div>
                    <div style={{ color: c.overdueDays > 0 ? BRAND.warn : BRAND.textDim }}>
                      {formatDateShort(c.paidThru)}
                    </div>
                    <div style={{ fontWeight: 600, color: c.balance > 0 ? BRAND.warn : BRAND.success }}>
                      {toCurrency(c.balance)}
                    </div>
                    <div>
                      {c.isDelinquent ? (
                        <PriorityBadge $priority={c.priority}>{c.overdueDays}d</PriorityBadge>
                      ) : (
                        <Badge $bg={BRAND.successLight} $color={BRAND.success}>Current</Badge>
                      )}
                    </div>
                    <ActionBar>
                      <SmallButton onClick={() => { setSelectedCustomer(c); setModalOpen("customer"); }}>
                        View
                      </SmallButton>
                      <SmallButton onClick={() => openCouponModal({ name: c.name, email: c.email })}>
                        <FiGift />
                      </SmallButton>
                    </ActionBar>
                  </Tr>
                ))}
              </Table>
            )}
            {filteredCustomers.length > 50 && (
              <div style={{ textAlign: "center", padding: 16, color: BRAND.textDim }}>
                Showing 50 of {filteredCustomers.length} customers
              </div>
            )}
          </Panel>
        )}

        {/* ================== INVENTORY TAB ================== */}
        {activeTab === "inventory" && (
          <>
            <Grid $min={350} $gap={16}>
              <Panel style={{ gridColumn: "span 2" }}>
                <PanelHeader>
                  <h3><FiBox /> Available Units</h3>
                  <PanelSubtitle>{kpi.vacantUnits} units available</PanelSubtitle>
                </PanelHeader>
                {loading ? <Skeleton $h={300} /> : (
                  <Table>
                    <Tr $head $cols="1fr .7fr .6fr .6fr .8fr auto">
                      <div>Unit Size</div>
                      <div>Dimensions</div>
                      <div>Available</div>
                      <div>Total</div>
                      <div>Starting At</div>
                      <div>Actions</div>
                    </Tr>
                    {units.map((unit, idx) => (
                      <Tr key={unit.unitId || idx} $cols="1fr .7fr .6fr .6fr .8fr auto">
                        <div style={{ fontWeight: 600 }}>{fmtSizeFromObj(unit)}</div>
                        <div>{unit.length}' × {unit.width}' × {unit.height || "—"}'</div>
                        <div>
                          <Badge
                            $bg={unit.vacantUnits > 0 ? BRAND.successLight : BRAND.dangerLight}
                            $color={unit.vacantUnits > 0 ? BRAND.success : BRAND.danger}
                          >
                            {unit.vacantUnits ?? 0}
                          </Badge>
                        </div>
                        <div>{unit.totalUnits ?? "—"}</div>
                        <div style={{ color: BRAND.orange, fontWeight: 600 }}>
                          {toCurrency(unit.monthly)}/mo
                        </div>
                        <ActionBar>
                          <SmallButton $primary onClick={() => setCostCalc((s) => ({ ...s, selectedUnit: unit }))}>
                            <FiDollarSign /> Calculate
                          </SmallButton>
                        </ActionBar>
                      </Tr>
                    ))}
                  </Table>
                )}
              </Panel>
            </Grid>

            {/* Move-In Cost Calculator */}
            <Panel style={{ marginTop: 20 }}>
              <PanelHeader>
                <h3><FiDollarSign /> Move-In Cost Calculator</h3>
              </PanelHeader>

              <Grid $min={200} $gap={16}>
                <FormField>
                  <FormLabel>Select Unit</FormLabel>
                  <Select
                    value={costCalc.selectedUnit?.unitId || costCalc.selectedUnit?.rentableObjectId || ""}
                    onChange={(e) => {
                      const unit = units.find((u) => (u.unitId || u.rentableObjectId) === e.target.value);
                      setCostCalc((s) => ({ ...s, selectedUnit: unit, costResult: null }));
                    }}
                    style={{ width: "100%" }}
                  >
                    <option value="">Choose a unit...</option>
                    {units.map((u, i) => (
                      <option key={u.unitId || u.rentableObjectId || i} value={u.unitId || u.rentableObjectId}>
                        {fmtSizeFromObj(u)} - {toCurrency(u.monthly)}/mo
                      </option>
                    ))}
                  </Select>
                </FormField>

                <FormField>
                  <FormLabel>Move-In Date</FormLabel>
                  <Input
                    type="date"
                    value={costCalc.moveInDate}
                    onChange={(e) => setCostCalc((s) => ({ ...s, moveInDate: e.target.value, costResult: null }))}
                  />
                </FormField>

                <FormField>
                  <FormLabel>Insurance</FormLabel>
                  <Select
                    value={costCalc.selectedInsurance || ""}
                    onChange={(e) => setCostCalc((s) => ({ ...s, selectedInsurance: e.target.value || null, costResult: null }))}
                    style={{ width: "100%" }}
                  >
                    <option value="">No insurance</option>
                    {costCalc.selectedUnit?.insuranceOptions?.map((ins, i) => (
                      <option key={ins.insuranceId || i} value={ins.insuranceId}>
                        {ins.description || `$${ins.monthlyRate}/mo`}
                      </option>
                    ))}
                  </Select>
                </FormField>

                <FormField style={{ display: "flex", alignItems: "flex-end" }}>
                  <Button
                    $primary
                    onClick={calculateMoveInCost}
                    disabled={!costCalc.selectedUnit || costCalc.calculating}
                    style={{ width: "100%" }}
                  >
                    {costCalc.calculating ? "Calculating..." : "Calculate Total"}
                  </Button>
                </FormField>
              </Grid>

              {costCalc.costResult && (
                <CostBreakdown>
                  <h4 style={{ margin: "0 0 12px" }}>Cost Breakdown</h4>
                  {costCalc.costResult.costBreakDown && (
                    <>
                      <CostRow>
                        <span>Rent</span>
                        <span>{toCurrency(costCalc.costResult.costBreakDown.rent)}</span>
                      </CostRow>
                      <CostRow>
                        <span>Tax</span>
                        <span>{toCurrency(costCalc.costResult.costBreakDown.rentTax)}</span>
                      </CostRow>
                      {costCalc.costResult.costBreakDown.insurance > 0 && (
                        <CostRow>
                          <span>Insurance</span>
                          <span>{toCurrency(costCalc.costResult.costBreakDown.insurance)}</span>
                        </CostRow>
                      )}
                      {costCalc.costResult.costBreakDown.fees > 0 && (
                        <CostRow>
                          <span>Fees</span>
                          <span>{toCurrency(costCalc.costResult.costBreakDown.fees)}</span>
                        </CostRow>
                      )}
                      {costCalc.costResult.costBreakDown.moveInDeposit > 0 && (
                        <CostRow>
                          <span>Deposit</span>
                          <span>{toCurrency(costCalc.costResult.costBreakDown.moveInDeposit)}</span>
                        </CostRow>
                      )}
                    </>
                  )}
                  <CostRow>
                    <span>Total Due at Move-In</span>
                    <span>{toCurrency(costCalc.costResult.totalCost)}</span>
                  </CostRow>
                </CostBreakdown>
              )}
            </Panel>
          </>
        )}

        {/* ================== WAITING LIST TAB ================== */}
        {activeTab === "waitinglist" && (
          <Panel>
            <PanelHeader>
              <h3><FiClipboard /> Waiting List</h3>
              <PanelSubtitle>{waitingListItems.length} prospects</PanelSubtitle>
            </PanelHeader>

            {loading ? (
              <LoadingOverlay><FiRefreshCcw /></LoadingOverlay>
            ) : waitingListItems.length === 0 ? (
              <EmptyState>
                <FiClipboard />
                <h4>No Waiting List</h4>
                <p>No prospects currently on the waiting list</p>
              </EmptyState>
            ) : (
              <Table>
                <Tr $head $cols="1.2fr .8fr .8fr .6fr .6fr .5fr auto">
                  <div>Name</div>
                  <div>Desired Size</div>
                  <div>Contact</div>
                  <div>Date Needed</div>
                  <div>Waiting</div>
                  <div>Status</div>
                  <div>Actions</div>
                </Tr>
                {waitingListItems.map((item) => (
                  <Tr key={item.id} $cols="1.2fr .8fr .8fr .6fr .6fr .5fr auto">
                    <div style={{ fontWeight: 600 }}>{item.name}</div>
                    <div>
                      {item.desiredSize}
                      {item.desiredRate && (
                        <span style={{ color: BRAND.textDim, marginLeft: 6, fontSize: "0.85rem" }}>
                          ({toCurrency(item.desiredRate)})
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: "0.85rem" }}>
                      {item.email && <div>{item.email}</div>}
                      {item.phone && <div style={{ color: BRAND.textDim }}>{item.phone}</div>}
                    </div>
                    <div>{formatDateShort(item.dateNeeded)}</div>
                    <div style={{ color: BRAND.textDim }}>{item.daysWaiting} days</div>
                    <div>
                      <Badge $bg={item.active ? BRAND.successLight : "rgba(255,255,255,0.06)"} $color={item.active ? BRAND.success : BRAND.textDim}>
                        {item.active ? "Active" : "Inactive"}
                      </Badge>
                    </div>
                    <ActionBar>
                      {item.email && (
                        <SmallButton onClick={() => window.open(`mailto:${item.email}?subject=Unit Available at ${BUSINESS_NAME}`)}>
                          <FiMail />
                        </SmallButton>
                      )}
                      {item.phone && (
                        <SmallButton onClick={() => window.open(`tel:${item.phone}`)}>
                          <FiPhone />
                        </SmallButton>
                      )}
                      <SmallButton onClick={() => { setSelectedWLItem(item); setModalOpen("waitinglist"); }}>
                        View
                      </SmallButton>
                    </ActionBar>
                  </Tr>
                ))}
              </Table>
            )}
          </Panel>
        )}

        {/* ================== REVIEWS TAB ================== */}
        {activeTab === "reviews" && (
          <Panel>
            <PanelHeader>
              <h3><FiStar /> Customer Reviews</h3>
              <PanelSubtitle>
                {normalizedReviews.length} reviews
                {avgRating && ` · ${avgRating}★ average`}
              </PanelSubtitle>
            </PanelHeader>

            <FilterBar>
              <QuickFilters>
                <QuickFilter $active={reviewFilter === "all"} onClick={() => setReviewFilter("all")}>
                  All
                </QuickFilter>
                <QuickFilter $active={reviewFilter === "good"} onClick={() => setReviewFilter("good")}>
                  <FiThumbsUp /> 4-5★
                </QuickFilter>
                <QuickFilter $active={reviewFilter === "meh"} onClick={() => setReviewFilter("meh")}>
                  3★
                </QuickFilter>
                <QuickFilter $active={reviewFilter === "bad"} onClick={() => setReviewFilter("bad")}>
                  <FiThumbsDown /> 1-2★
                </QuickFilter>
              </QuickFilters>

              <Button onClick={() => window.open(UHAUL_REVIEW_URL, "_blank")}>
                <FiExternalLink /> View on U-Haul
              </Button>
            </FilterBar>

            {loading ? (
              <LoadingOverlay><FiRefreshCcw /></LoadingOverlay>
            ) : shownReviews.length === 0 ? (
              <EmptyState>
                <FiStar />
                <h4>No Reviews</h4>
                <p>No reviews match the selected filter</p>
              </EmptyState>
            ) : (
              <div style={{ display: "grid", gap: 12 }}>
                {shownReviews.map((r) => {
                  const color = r.rating >= 4 ? BRAND.success : r.rating === 3 ? BRAND.warn : BRAND.danger;
                  return (
                    <div
                      key={r.id}
                      style={{
                        border: `1px solid ${BRAND.border}`,
                        borderRadius: 12,
                        padding: 16,
                        background: "rgba(255,255,255,0.02)",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10 }}>
                        <div>
                          <span style={{ fontWeight: 700 }}>{r.name}</span>
                          <Badge $bg="rgba(255,255,255,.06)" $color={color} style={{ marginLeft: 10 }}>
                            {r.rating}★
                          </Badge>
                        </div>
                        <div style={{ color: BRAND.textDim, fontSize: "0.85rem" }}>{formatDate(r.date)}</div>
                      </div>
                      <div style={{ whiteSpace: "pre-wrap", marginBottom: 12 }}>
                        {r.text || <em style={{ opacity: 0.6 }}>No review text</em>}
                      </div>
                      {r.reply && (
                        <div style={{ background: BRAND.orangeLight, padding: 12, borderRadius: 8, marginBottom: 12 }}>
                          <div style={{ fontSize: "0.8rem", color: BRAND.textDim, marginBottom: 4 }}>Reply:</div>
                          <div>{r.reply}</div>
                        </div>
                      )}
                      <div style={{ display: "flex", gap: 8 }}>
                        {r.rating >= 4 && (
                          <SmallButton $primary onClick={() => openCouponModal({ name: r.name })}>
                            <FiGift /> Send Thank-You
                          </SmallButton>
                        )}
                        {r.rating <= 2 && (
                          <SmallButton onClick={() => window.open(`mailto:${SUPPORT_EMAIL}?subject=Review follow-up: ${encodeURIComponent(r.name)}`)}>
                            <FiMail /> Follow Up
                          </SmallButton>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </Panel>
        )}

        {/* ================== FACILITY TAB ================== */}
        {activeTab === "facility" && (
          <>
            <Grid $min={350} $gap={16}>
              <Panel>
                <PanelHeader>
                  <h3><FiMapPin /> Location Details</h3>
                </PanelHeader>
                <InfoRow>
                  <FiMapPin />
                  <div>
                    <div style={{ fontWeight: 600 }}>{locationInfo?.name || BUSINESS_NAME}</div>
                    <div style={{ color: BRAND.textDim }}>
                      {locationInfo?.address?.formattedAddress ||
                        [locationInfo?.address?.addressLine1, locationInfo?.address?.city, locationInfo?.address?.state, locationInfo?.address?.postalCode]
                          .filter(Boolean)
                          .join(", ")}
                    </div>
                  </div>
                </InfoRow>
                <InfoRow>
                  <FiPhone />
                  <div>{locationInfo?.phone || SUPPORT_PHONE}</div>
                </InfoRow>
                <InfoRow>
                  <FiMail />
                  <div>{SUPPORT_EMAIL}</div>
                </InfoRow>
                {locationInfo?.allowsReservations !== undefined && (
                  <InfoRow>
                    <FiCalendar />
                    <div>
                      Online Reservations:{" "}
                      <Badge
                        $bg={locationInfo.allowsReservations ? BRAND.successLight : BRAND.dangerLight}
                        $color={locationInfo.allowsReservations ? BRAND.success : BRAND.danger}
                      >
                        {locationInfo.allowsReservations ? "Enabled" : "Disabled"}
                      </Badge>
                    </div>
                  </InfoRow>
                )}
              </Panel>

              <Panel>
                <PanelHeader>
                  <h3><FiClock /> Hours of Operation</h3>
                </PanelHeader>
                {hoursOfOperation?.office ? (
                  <>
                    <div style={{ fontSize: "0.8rem", color: BRAND.textDim, marginBottom: 10 }}>Office Hours</div>
                    <HoursGrid>
                      {["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"].map((day) => {
                        const d = hoursOfOperation.office?.[day];
                        return (
                          <HoursDay key={day} $isOpen={d?.isOpen}>
                            <div className="day">{getDayName(day)}</div>
                            {d?.isOpen ? (
                              <div className="hours">
                                {formatTime(d.open)}-{formatTime(d.close)}
                              </div>
                            ) : (
                              <div className="hours">Closed</div>
                            )}
                          </HoursDay>
                        );
                      })}
                    </HoursGrid>
                  </>
                ) : (
                  <div style={{ opacity: 0.75 }}>Hours not available</div>
                )}
              </Panel>
            </Grid>

            {/* Features */}
            {(facilityFeatures.length > 0 || locationFeatures.length > 0) && (
              <Panel style={{ marginTop: 16 }}>
                <PanelHeader>
                  <h3><FiShield /> Facility Features</h3>
                </PanelHeader>
                <div style={{ display: "flex", flexWrap: "wrap", gap: 4 }}>
                  {facilityFeatures.map((f, i) => (
                    <FeatureTag key={i}>{f.description}</FeatureTag>
                  ))}
                  {locationFeatures.map((f, i) => (
                    <FeatureTag key={`lf-${i}`}>{f.description}</FeatureTag>
                  ))}
                </div>
              </Panel>
            )}

            {/* Services */}
            {locationServices.length > 0 && (
              <Panel style={{ marginTop: 16 }}>
                <PanelHeader>
                  <h3><FiDollarSign /> Additional Services</h3>
                </PanelHeader>
                <Table>
                  <Tr $head $cols="2fr 1fr .5fr">
                    <div>Service</div>
                    <div>Price</div>
                    <div>Taxable</div>
                  </Tr>
                  {locationServices.map((s, i) => (
                    <Tr key={i} $cols="2fr 1fr .5fr">
                      <div>{s.description}</div>
                      <div>{toCurrency(s.amount)}</div>
                      <div>{s.taxable === "Y" ? "Yes" : "No"}</div>
                    </Tr>
                  ))}
                </Table>
              </Panel>
            )}

            {/* Promotions */}
            {coupons.length > 0 && (
              <Panel style={{ marginTop: 16 }}>
                <PanelHeader>
                  <h3><FiGift /> Active Promotions</h3>
                </PanelHeader>
                <Grid $min={280} $gap={12}>
                  {coupons.map((coupon, i) => (
                    <CouponCard key={i}>
                      <div style={{ fontWeight: 700, marginBottom: 6 }}>{coupon.description}</div>
                      {coupon.instructions && (
                        <div style={{ fontSize: "0.85rem", color: BRAND.textDim }}>{coupon.instructions}</div>
                      )}
                    </CouponCard>
                  ))}
                </Grid>
              </Panel>
            )}

            {/* Images */}
            {imageLinks.length > 0 && (
              <Panel style={{ marginTop: 16 }}>
                <PanelHeader>
                  <h3><FiImage /> Facility Images</h3>
                  <PanelSubtitle>{imageLinks.length} photos</PanelSubtitle>
                </PanelHeader>
                <ImageGrid>
                  {imageLinks.map((url, i) => (
                    <ImageCard key={i}>
                      <img src={url} alt={`Facility ${i + 1}`} loading="lazy" />
                    </ImageCard>
                  ))}
                </ImageGrid>
              </Panel>
            )}
          </>
        )}

        {/* Error display */}
        {err && (
          <Panel style={{ marginTop: 20, borderColor: BRAND.danger }}>
            <PanelHeader>
              <h3 style={{ color: BRAND.danger }}><FiAlertTriangle /> Error</h3>
            </PanelHeader>
            <div style={{ color: BRAND.textDim, whiteSpace: "pre-wrap" }}>{String(err)}</div>
          </Panel>
        )}
      </Container>

      {/* ================== MODALS ================== */}

      {/* Coupon Modal */}
      {modalOpen === "coupon" && (
        <Overlay onClick={() => setModalOpen(null)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h2><FiGift /> Generate Coupon</h2>
              <CloseButton onClick={() => setModalOpen(null)}><FiX /></CloseButton>
            </ModalHeader>

            <ModalBody>
              <FormGrid>
                <FormField>
                  <FormLabel>Recipient Name</FormLabel>
                  <Input
                    placeholder="Customer name"
                    value={couponForm.to_name}
                    onChange={(e) => setCouponForm((s) => ({ ...s, to_name: e.target.value }))}
                  />
                </FormField>
                <FormField>
                  <FormLabel>Recipient Email</FormLabel>
                  <Input
                    placeholder="name@example.com"
                    value={couponForm.to_email}
                    onChange={(e) => setCouponForm((s) => ({ ...s, to_email: e.target.value }))}
                  />
                </FormField>
                <FormField>
                  <FormLabel>Coupon Amount ($)</FormLabel>
                  <Input
                    type="number"
                    min={1}
                    value={couponForm.coupon_amount}
                    onChange={(e) => setCouponForm((s) => ({ ...s, coupon_amount: Number(e.target.value || 0) }))}
                  />
                </FormField>
                <FormField>
                  <FormLabel>Coupon Code</FormLabel>
                  <Input
                    value={couponForm.coupon_code}
                    onChange={(e) => setCouponForm((s) => ({ ...s, coupon_code: e.target.value.toUpperCase() }))}
                  />
                </FormField>
                <FormField>
                  <FormLabel>Expires</FormLabel>
                  <Input
                    type="date"
                    value={couponForm.expiration_date}
                    onChange={(e) => setCouponForm((s) => ({ ...s, expiration_date: e.target.value }))}
                  />
                </FormField>
                <FormField>
                  <FormLabel>Note (Optional)</FormLabel>
                  <Input
                    placeholder="Internal note..."
                    value={couponForm.note}
                    onChange={(e) => setCouponForm((s) => ({ ...s, note: e.target.value }))}
                  />
                </FormField>
              </FormGrid>

              <div style={{ marginTop: 16 }}>
                <Checkbox>
                  <input
                    type="checkbox"
                    checked={couponForm.verified_review}
                    onChange={(e) => setCouponForm((s) => ({ ...s, verified_review: e.target.checked }))}
                  />
                  I verified a U-Haul review exists for this customer
                </Checkbox>
              </div>

              {sendState.error && <ErrorMsg><FiAlertTriangle /> {sendState.error}</ErrorMsg>}
              {sendState.ok && <SuccessMsg><FiCheckCircle /> {sendState.ok}</SuccessMsg>}
            </ModalBody>

            <ModalFooter>
              <Button onClick={() => setModalOpen(null)}>Cancel</Button>
              <Button $primary onClick={sendCoupon} disabled={sendState.sending || !couponForm.verified_review}>
                {sendState.sending ? "Sending..." : "Send Coupon Email"}
              </Button>
            </ModalFooter>
          </Modal>
        </Overlay>
      )}

      {/* Customer Detail Modal */}
      {modalOpen === "customer" && selectedCustomer && (
        <Overlay onClick={() => setModalOpen(null)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h2><FiUsers /> Customer Details</h2>
              <CloseButton onClick={() => setModalOpen(null)}><FiX /></CloseButton>
            </ModalHeader>

            <ModalBody>
              <div style={{ marginBottom: 20 }}>
                <h2 style={{ margin: "0 0 8px", display: "flex", alignItems: "center", gap: 12 }}>
                  {selectedCustomer.name}
                  {selectedCustomer.insurance && (
                    <Badge $bg={BRAND.successLight} $color={BRAND.success}>
                      <FiShield size={12} /> Insured
                    </Badge>
                  )}
                  {selectedCustomer.isDelinquent && (
                    <PriorityBadge $priority={selectedCustomer.priority}>
                      {selectedCustomer.overdueDays} days overdue
                    </PriorityBadge>
                  )}
                </h2>
              </div>

              <Grid $min={150} $gap={16}>
                <CustomerStat>
                  <span>Unit</span>
                  <span style={{ fontSize: "1.2rem" }}>{selectedCustomer.unit}</span>
                </CustomerStat>
                <CustomerStat>
                  <span>Monthly Rent</span>
                  <span>{toCurrency(selectedCustomer.streetRate)}</span>
                </CustomerStat>
                <CustomerStat $color={selectedCustomer.balance > 0 ? BRAND.warn : BRAND.success}>
                  <span>Balance</span>
                  <span>{toCurrency(selectedCustomer.balance)}</span>
                </CustomerStat>
                <CustomerStat>
                  <span>Paid Through</span>
                  <span>{formatDate(selectedCustomer.paidThru)}</span>
                </CustomerStat>
              </Grid>

              <Divider />

              <InfoRow>
                <FiMail />
                <div>{selectedCustomer.email || <em style={{ opacity: 0.6 }}>No email on file</em>}</div>
              </InfoRow>
              <InfoRow>
                <FiPhone />
                <div>{selectedCustomer.phone || <em style={{ opacity: 0.6 }}>No phone on file</em>}</div>
              </InfoRow>
              <InfoRow>
                <FiMapPin />
                <div>{selectedCustomer.address || <em style={{ opacity: 0.6 }}>No address on file</em>}</div>
              </InfoRow>
              <InfoRow>
                <FiCalendar />
                <div>Move-in: {formatDate(selectedCustomer.moveInDate)} ({selectedCustomer.daysOccupied} days)</div>
              </InfoRow>
              <InfoRow>
                <FiShield />
                <div>
                  Insurance:{" "}
                  {selectedCustomer.insurance ? (
                    <Badge $bg={BRAND.successLight} $color={BRAND.success}>
                      {toCurrency(selectedCustomer.insuranceAmount)}/mo
                    </Badge>
                  ) : (
                    <Badge $bg={BRAND.dangerLight} $color={BRAND.danger}>None</Badge>
                  )}
                </div>
              </InfoRow>
            </ModalBody>

            <ModalFooter>
              {selectedCustomer.email && (
                <Button onClick={() => window.open(`mailto:${selectedCustomer.email}`)}>
                  <FiMail /> Email
                </Button>
              )}
              {selectedCustomer.phone && (
                <Button onClick={() => window.open(`tel:${selectedCustomer.phone}`)}>
                  <FiPhone /> Call
                </Button>
              )}
              <Button
                onClick={() => {
                  setModalOpen(null);
                  openCouponModal({ name: selectedCustomer.name, email: selectedCustomer.email });
                }}
              >
                <FiGift /> Send Coupon
              </Button>
              <Button onClick={() => setModalOpen(null)}>Close</Button>
            </ModalFooter>
          </Modal>
        </Overlay>
      )}

      {/* Waiting List Modal */}
      {modalOpen === "waitinglist" && selectedWLItem && (
        <Overlay onClick={() => setModalOpen(null)}>
          <Modal onClick={(e) => e.stopPropagation()}>
            <ModalHeader>
              <h2><FiClipboard /> Waiting List Contact</h2>
              <CloseButton onClick={() => setModalOpen(null)}><FiX /></CloseButton>
            </ModalHeader>

            <ModalBody>
              <h2 style={{ margin: "0 0 16px" }}>{selectedWLItem.name}</h2>

              <Grid $min={150} $gap={16}>
                <CustomerStat>
                  <span>Desired Size</span>
                  <span style={{ fontSize: "1.1rem" }}>{selectedWLItem.desiredSize}</span>
                </CustomerStat>
                {selectedWLItem.desiredRate && (
                  <CustomerStat>
                    <span>Expected Rate</span>
                    <span>{toCurrency(selectedWLItem.desiredRate)}</span>
                  </CustomerStat>
                )}
                <CustomerStat>
                  <span>Date Needed</span>
                  <span>{formatDate(selectedWLItem.dateNeeded)}</span>
                </CustomerStat>
                <CustomerStat>
                  <span>Days Waiting</span>
                  <span>{selectedWLItem.daysWaiting}</span>
                </CustomerStat>
              </Grid>

              <Divider />

              <InfoRow>
                <FiMail />
                <div>{selectedWLItem.email || <em style={{ opacity: 0.6 }}>No email</em>}</div>
              </InfoRow>
              <InfoRow>
                <FiPhone />
                <div>{selectedWLItem.phone || <em style={{ opacity: 0.6 }}>No phone</em>}</div>
              </InfoRow>
              <InfoRow>
                <FiMapPin />
                <div>{selectedWLItem.address || <em style={{ opacity: 0.6 }}>No address</em>}</div>
              </InfoRow>
              <InfoRow>
                <FiCalendar />
                <div>Added: {formatDate(selectedWLItem.createDate)}</div>
              </InfoRow>

              {selectedWLItem.notes?.length > 0 && (
                <div style={{ marginTop: 16 }}>
                  <FormLabel>Notes</FormLabel>
                  <ul style={{ margin: "8px 0", paddingLeft: 20 }}>
                    {selectedWLItem.notes.map((note, i) => (
                      <li key={i} style={{ marginBottom: 4 }}>{note}</li>
                    ))}
                  </ul>
                </div>
              )}
            </ModalBody>

            <ModalFooter>
              {selectedWLItem.email && (
                <Button onClick={() => window.open(`mailto:${selectedWLItem.email}?subject=Unit Available at ${BUSINESS_NAME}`)}>
                  <FiMail /> Email
                </Button>
              )}
              {selectedWLItem.phone && (
                <Button onClick={() => window.open(`tel:${selectedWLItem.phone}`)}>
                  <FiPhone /> Call
                </Button>
              )}
              <Button onClick={() => setModalOpen(null)}>Close</Button>
            </ModalFooter>
          </Modal>
        </Overlay>
      )}
    </Page>
  );
}