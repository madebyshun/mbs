import { chromium } from "playwright-core"
import { projects, tools } from "../lib/projects"

const WIDTH = 1600
const HEIGHT = 1000

// Only cards that ship a screenshot tile. Source-code cards fall back to the
// blank tile on purpose — a GitHub page crops to unreadable chrome at this size.
const targets = [...projects, ...tools]
  .filter((c) => c.href && c.image)
  .map((c) => ({ slug: c.name.replace(/\s+/g, "-"), url: c.href! }))

const browser = await chromium.launch()
// Taller viewport than the crop so bottom-anchored cookie bars fall outside the tile.
const page = await browser.newPage({
  viewport: { width: WIDTH, height: HEIGHT + 400 },
  // Lay out at desktop width, but emit ~1200px wide — the tile renders under 400px.
  deviceScaleFactor: 0.75,
})

for (const { slug, url } of targets) {
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45_000 })
  } catch {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45_000 })
  }
  await page.waitForTimeout(2500)
  await page.screenshot({
    path: `public/images/${slug}.jpg`,
    type: "jpeg",
    quality: 82,
    clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT },
  })
  console.log(`${slug} <- ${url}`)
}

await browser.close()
