// Sunrise-Sunset.net REST API v1 — Node.js (20+) example
// Generate a free key at https://www.sunrise-sunset.net/api#key
// Run: SUNRISE_API_KEY=ss_live_... node examples/node.mjs

const apiKey = process.env.SUNRISE_API_KEY
if (!apiKey) {
  console.error('Set SUNRISE_API_KEY=ss_live_... first (free at https://www.sunrise-sunset.net/api#key)')
  process.exit(1)
}

const headers = { 'X-API-Key': apiKey }
const base = 'https://api.sunrise-sunset.net'

// 1. Fetch Berlin sunrise/sunset, golden hour, moon & curated viewpoints in one call
const sunRes = await fetch(
  `${base}/v1/sun?location=germany/berlin&include=moon,viewpoints&lang=en`,
  { headers },
)
const { data, links } = await sunRes.json()

console.log(`${data.location.name} (${data.date}, ${data.timezone})`)
console.log(`  Sunrise: ${data.sunrise} (${data.sun_angles.sunrise_azimuth_deg}° ${data.sun_angles.sunrise_compass})`)
console.log(`  Sunset:  ${data.sunset} (${data.sun_angles.sunset_azimuth_deg}° ${data.sun_angles.sunset_compass})`)
console.log(`  Evening Golden Hour: ${data.golden_hour.evening?.start} -> ${data.golden_hour.evening?.end}`)
console.log(`  Moon: ${data.moon.phase.name} (${data.moon.phase.illumination_pct}% illuminated)`)
console.log(`  Viewpoints available: ${data.viewpoints?.spots?.length ?? 0}`)
console.log(`  Web page: ${links.web}`)
console.log(`  Quota remaining today: ${sunRes.headers.get('x-ratelimit-remaining')}/${sunRes.headers.get('x-ratelimit-limit')}`)
