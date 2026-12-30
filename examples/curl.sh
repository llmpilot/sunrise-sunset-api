#!/usr/bin/env bash
# Sunrise-Sunset.net REST API v1 — cURL examples
# Generate a free personal API key at: https://www.sunrise-sunset.net/api#key
set -euo pipefail

API_KEY="${SUNRISE_API_KEY:?Set SUNRISE_API_KEY=ss_live_... first}"
BASE="https://api.sunrise-sunset.net"

echo "--- 1. Daily sun + moon + viewpoints for Berlin ---"
curl -sS -H "X-API-Key: ${API_KEY}" \
  "${BASE}/v1/sun?location=germany/berlin&include=moon,viewpoints&lang=en" | head -c 600
echo -e "\n"

echo "--- 2. Sun times by landmark search (Golden Gate Bridge) ---"
curl -sS -H "X-API-Key: ${API_KEY}" \
  "${BASE}/v1/sun?q=Golden%20Gate%20Bridge" | head -c 600
echo -e "\n"

echo "--- 3. Solar position & shadow ratio ---"
curl -sS -H "X-API-Key: ${API_KEY}" \
  "${BASE}/v1/sun/position?location=germany/berlin&at=2026-06-21T10:00:00Z"
echo -e "\n"

echo "--- 4. Manhattanhenge alignment finder (NYC, 299 deg sunset) ---"
curl -sS -H "X-API-Key: ${API_KEY}" \
  "${BASE}/v1/sun/alignment?location=united-states/new-york-city&year=2026&azimuth=299&tolerance=1.0"
echo -e "\n"

echo "--- 5. Compare Berlin, Tokyo, and New York City ---"
curl -sS -H "X-API-Key: ${API_KEY}" \
  "${BASE}/v1/compare?locations=germany/berlin,japan/tokyo,united-states/new-york-city"
echo -e "\n"
