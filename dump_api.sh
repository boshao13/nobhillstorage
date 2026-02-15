#!/usr/bin/env bash
set -euo pipefail

BASE="http://127.0.0.1:8081"
TS="$(date +%Y%m%d-%H%M%S)"
OUT="dumps/$TS"
mkdir -p "$OUT"

# Helper to hit endpoints and save clean JSON
hit() {
  local path="$1"
  local url="$BASE$path"
  [[ "$url" == *\?* ]] && url="$url&nocache=1" || url="$url?nocache=1"
  local name
  name="$(echo "$path" | tr '/?&=' '__')"  # sanitize filename
  echo "→ Fetching $url"
  curl -sS "$url" -H "Accept: application/json" -o "$OUT/${name}.json"
}

# Health checks
hit "/api/health"
hit "/api/wss-test"
hit "/api/probe-availability"

# Availability sources
hit "/api/movein?raw=1"
hit "/api/location?raw=1"
hit "/api/available"

# Operational data
hit "/api/rentroll"
hit "/api/reviews"
hit "/api/images"
hit "/api/payment-portal"

echo
echo "✅ Saved JSON to: $OUT"
echo "Quick peek at file summaries:"
for f in "$OUT"/*.json; do
  echo "--- $(basename "$f")"
  jq 'if type=="object" then (keys|join(", ")) else type end' "$f" 2>/dev/null || echo "(not JSON)"
done

