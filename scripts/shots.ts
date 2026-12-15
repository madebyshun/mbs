import { chromium } from "playwright-core"
import { projects, tools } from "../lib/projects"

const WIDTH = 1600
const HEIGHT = 1000

const targets = [...projects, ...tools]
  .filter((c) => c.href && (c.image || c.cta === "Visit"))
  .map((c) => ({
    out: c.image ? `public${c.image}` : `public/images/${c.name.replace(/\s+/g, "-")}.jpg`,
    url: c.href!,
  }))

const browser = await chromium.launch()
const page = await browser.newPage({
  viewport: { width: WIDTH, height: HEIGHT + 400 },
  deviceScaleFactor: 0.75,
})

for (const { out, url } of targets) {
  try {
    await page.goto(url, { waitUntil: "networkidle", timeout: 45_000 })
  } catch {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 45_000 })
  }
  await page.waitForTimeout(2500)
  await page.screenshot({
    path: out,
    type: "jpeg",
    quality: 82,
    clip: { x: 0, y: 0, width: WIDTH, height: HEIGHT },
  })
  console.log(`${out} <- ${url}`)
}

await browser.close()
