"""Sunrise-Sunset.net REST API v1 — Python example.

Generate a free personal API key at: https://www.sunrise-sunset.net/api#key
Run: SUNRISE_API_KEY=ss_live_... python3 examples/python.py
"""
import os
import sys
import requests

API_KEY = os.environ.get("SUNRISE_API_KEY")
if not API_KEY:
    sys.exit("Set SUNRISE_API_KEY=ss_live_... first (free at https://www.sunrise-sunset.net/api#key)")

BASE = "https://api.sunrise-sunset.net"
HEADERS = {"X-API-Key": API_KEY}

# 1. Fetch curated viewpoints + today's golden hour for Vienna
res = requests.get(
    f"{BASE}/v1/viewpoints/austria/vienna",
    params={"lang": "en"},
    headers=HEADERS,
    timeout=10,
)
res.raise_for_status()
payload = res.json()
data = payload["data"]

print(f"{data['location']['name']} — {data['spots_count']} curated sunrise/sunset viewpoints")
print("Sunset:", data["sun_context"]["sunset"], f"({data['sun_context']['sunset_compass']})")
for spot in data["spots"][:3]:
    print(f"  - {spot['name']}")
print("Details:", payload["links"]["web"])
print("Quota remaining:", res.headers.get("X-RateLimit-Remaining"), "/", res.headers.get("X-RateLimit-Limit"))
