# Sunrise-Sunset.net Public API & Remote MCP Server

Official developer examples, OpenAPI 3.1 specification, Postman collection, and Model Context Protocol (MCP) manifest for **[Sunrise-Sunset.net](https://www.sunrise-sunset.net/)**.

- **Developer Portal & Free API Key Generator:** https://www.sunrise-sunset.net/api ([Deutsch](https://www.sunrise-sunset.net/de/api))
- **REST API Base URL:** `https://api.sunrise-sunset.net`
- **Remote MCP Server (Streamable HTTP):** `https://api.sunrise-sunset.net/mcp`
- **OpenAPI 3.1 Spec:** https://api.sunrise-sunset.net/openapi.json

---

## Why Sunrise-Sunset.net API & MCP?

Unlike coordinate-only sun APIs, Sunrise-Sunset.net runs globally on **Cloudflare Edge** with built-in geographic and photography data:

- **32,539 cities & famous landmarks built in** (246 countries, EN & DE names, exact IANA timezones, nearby cities & landmarks) — query by `location=germany/berlin`, `q=Golden Gate Bridge`, or raw `lat`/`lon` with automatic timezone resolution.
- **222+ cities with curated sunrise & sunset viewpoints** (EN & DE) paired with live golden hour windows and compass azimuths.
- **Photography & solar geometry:** Golden hour (`-4°` to `+6°`), blue hour (`-6°` to `-4°`), civil/nautical/astronomical twilight, sunrise/sunset azimuths & 16-point compass bearings, solar shadow length ratio & shadow direction, horizon-elevation correction (`elevation`), and a **Sun Alignment Finder** (e.g. Manhattanhenge dates).
- **Moon & Astrophotography:** Moonrise/moonset, lunar phase & illumination %, next lunar quarters, and moon-free **Dark-Sky Windows**.
- **Daylight Comparison & Annual Almanac:** Compare 2–5 locations side-by-side (including simultaneous UTC daylight overlap) or fetch yearly extremes, DST shifts, solstices/equinoxes, and polar/white nights.

---

## Quick Start: Remote MCP Server

Endpoint: **`https://api.sunrise-sunset.net/mcp`** (Streamable HTTP, zero local install).

Works out of the box **without authentication** (shared 1,000 calls/day anonymous pool) for Claude.ai & ChatGPT, or pass a free personal API key from [sunrise-sunset.net/api](https://www.sunrise-sunset.net/api#key) via `Authorization: Bearer ss_live_...` for **1,000 dedicated calls/day**.

### Claude Code
```bash
# Keyless (shared 1,000 calls/day pool)
claude mcp add --transport http sunrise-sunset https://api.sunrise-sunset.net/mcp

# Or with a free personal API key (1,000 dedicated calls/day)
claude mcp add --transport http sunrise-sunset https://api.sunrise-sunset.net/mcp \
  --header "Authorization: Bearer ss_live_YOUR_API_KEY"
```

### Cursor (`~/.cursor/mcp.json` or `.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "sunrise-sunset": {
      "url": "https://api.sunrise-sunset.net/mcp",
      "headers": {
        "Authorization": "Bearer ss_live_YOUR_API_KEY"
      }
    }
  }
}
```

### Claude.ai / Claude Desktop & ChatGPT
1. Open **Settings → Connectors / Apps & Connectors → Add custom MCP / connector**.
2. Enter URL: `https://api.sunrise-sunset.net/mcp`
3. Select **No authentication**.

### MCP Tools (8), Prompts (2) & Resource (1)
| Tool | Description |
| :--- | :--- |
| `search_locations` | Search 32,539 cities and landmarks for IDs, coordinates, and IANA timezones |
| `get_sun_times` | Sunrise, sunset, golden/blue hour, twilight, azimuths, live phase (`include_moon`, `include_viewpoints`) |
| `get_sun_times_range` | Multi-day or full-month solar calendar (up to 366 days) |
| `get_sun_position` | Instantaneous solar altitude, azimuth, compass bearing & shadow geometry (or 24h series) |
| `get_moon_and_stargazing` | Moonrise/moonset, phase, illumination %, next quarters & dark-sky stargazing window |
| `get_sunrise_sunset_viewpoints` | Curated sunrise & sunset photography viewpoints for 220+ cities + golden hour context |
| `get_yearly_sun_extremes` | Annual solar almanac, equinoxes/solstices, white nights & optional azimuth alignment finder |
| `compare_locations_daylight` | Compare 2–5 cities including simultaneous UTC daylight overlap |

Prompts: `plan_golden_hour_shoot`, `plan_stargazing_night` · Resource: `sunrise-sunset://docs/overview`

---

## Quick Start: REST API v1

1. Generate a free personal API key (no account or email required) at **https://www.sunrise-sunset.net/api#key**.
2. Pass it in `X-API-Key: ss_live_...` or `Authorization: Bearer ss_live_...`.

```bash
curl -H "X-API-Key: ss_live_YOUR_API_KEY" \
  "https://api.sunrise-sunset.net/v1/sun?location=germany/berlin&include=moon,viewpoints&lang=en"
```

### REST Endpoints
| Method | Endpoint | Description | Units |
| :--- | :--- | :--- | :---: |
| `GET` | `/v1/sun` | Daily sun times, golden/blue hour, twilight, azimuths, live phase, optional `include=moon,viewpoints,nearby` | 1 |
| `GET` | `/v1/sun/range` | Date range up to 366 days (`start`/`end` or `month=YYYY-MM`) | 1–12 |
| `GET` | `/v1/sun/position` | Solar altitude, azimuth, compass & shadow ratio (`at` or full-day `date` + `step`) | 1 |
| `GET` | `/v1/sun/year` | Yearly solar almanac, extremes, DST shifts, seasons & polar/white nights | 2 |
| `GET` | `/v1/sun/alignment` | Find dates in a year when the Sun crosses a target azimuth & altitude (e.g. Manhattanhenge) | 2 |
| `GET` | `/v1/moon` | Moonrise/moonset, phase, illumination %, next quarters & dark-sky astrophotography window | 1 |
| `GET` | `/v1/locations/search` | Search 32,539 cities and landmarks | 1 |
| `GET` | `/v1/locations/{country}/{slug}` | Location metadata, coordinates, timezone, nearby cities & landmarks | 1 |
| `GET` | `/v1/viewpoints` | List all 222+ cities with curated sunrise/sunset viewpoints | 1 |
| `GET` | `/v1/viewpoints/{country}/{slug}` | Curated photo spots (EN/DE) + golden hour & sunrise/sunset compass bearings | 1 |
| `GET` | `/v1/compare` | Compare 2–5 locations side-by-side + simultaneous UTC daylight overlap | 1 |
| `GET` | `/v1/keys/me` | Check daily usage and remaining quota | 0 |
| `POST` | `/v1/keys/revoke` | Immediately revoke your API key | 0 |

See [`examples/`](./examples/) for runnable cURL, Node.js, and Python scripts, [`openapi.json`](./openapi.json) for the OpenAPI 3.1 schema, and [`postman_collection.json`](./postman_collection.json) for Postman.

---

## Rate Limits & Attribution

- **Personal API Key:** 1,000 units/day (UTC), 30 requests/minute burst (free, no email required).
- **Anonymous MCP Pool:** 1,000 units/day shared across unauthenticated clients, 15 requests/minute per network.
- **Attribution:** Free to use with visible attribution linking to [Sunrise-Sunset.net](https://www.sunrise-sunset.net/). Every response includes a canonical page link under `links.web`. Location metadata is adapted from [GeoNames](https://www.geonames.org/) ([CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)).

## License

Examples, OpenAPI specification, Postman collection, and manifest in this repository are released under the [MIT License](./LICENSE).
