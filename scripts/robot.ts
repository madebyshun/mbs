import { chromium } from "playwright-core"

const WIDTH = 1600
const HEIGHT = 1000
const src = `file://${process.cwd()}/scripts/robot.html`

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: WIDTH, height: HEIGHT } })

for (const v of [1, 2, 3]) {
  await page.goto(`${src}?v=${v}`, { waitUntil: "load" })
  await page.waitForFunction(() => (window as any).__ready === true, { timeout: 30_000 })
  await page.screenshot({ path: `public/images/robot-${v}.jpg`, type: "jpeg", quality: 88 })
  console.log(`robot-${v}`)
}

await browser.close()
