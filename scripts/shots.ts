import { mkdirSync } from "node:fs"
import { chromium } from "playwright-core"
import { projects } from "../lib/projects"

/** Saves every project's og:image at 1200x630. */
const viewport = { width: 1200, height: 630 }

mkdirSync("public/og", { recursive: true })
const browser = await chromium.launch()

for (const { href, image } of projects) {
  const page = await browser.newPage({ viewport })
  await page.goto(href, { waitUntil: "load", timeout: 45_000 })
  const og = await page
    .locator('meta[property="og:image"]')
    .first()
    .getAttribute("content", { timeout: 5000 })
  if (!og) throw new Error(`${href}: no og:image`)

  const response = await fetch(new URL(og, href))
  if (!response.ok) throw new Error(`${href}: og:image returned ${response.status}`)
  const type = response.headers.get("content-type")
  const data = Buffer.from(await response.arrayBuffer()).toString("base64")
  await page.goto("about:blank")
  await page.setContent(
    `<body style="margin:0"><img style="display:block;width:100vw;height:100vh;object-fit:cover" src="data:${type};base64,${data}">`,
  )
  await page.locator("img").evaluate((img: HTMLImageElement) => img.decode())

  await page.screenshot({ path: `public${image}`, type: "jpeg", quality: 86 })
  console.log(`public${image} <- ${og}`)
  await page.close()
}

await browser.close()
