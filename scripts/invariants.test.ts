import { describe, test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { work } from "../lib/projects.ts"
import { site } from "../lib/site.ts"

const ROOT = join(import.meta.dirname, "..")
const read = (rel: string) => readFileSync(join(ROOT, rel), "utf8")

describe("regression tests (past bugs)", () => {
  test("bug 861fa61: mobile nav & social links have >= 40px tap targets without horizontal overlap", () => {
    const css = read("app/globals.css")
    const mobileBlock = css.slice(css.indexOf("@media (max-width: 767px)"))
    assert.ok(mobileBlock.includes("min-height: 40px"))
    assert.ok(mobileBlock.includes("min-width: 40px"))
    // Counterexample fix: negative margin-inline on inline links caused adjacent social links to overlap
    assert.doesNotMatch(mobileBlock, /\.side-body\s+\.muted\s+a[^}]*margin-inline\s*:\s*-/)
  })

  test("homepage nav and filters keep >= 40px tap targets on mobile", () => {
    const css = read("app/folio.css")
    const mobile = css.slice(css.indexOf("@media (max-width: 800px)"))
    assert.match(mobile, /nav a, \.brand, button, \.intro a \{[^}]*min-height: 40px/)
  })

  test("bug b5a4e44: tsconfig.json excludes scripts so Next type-check does not fail on bun/playwright", () => {
    const tsconfig = JSON.parse(read("tsconfig.json"))
    assert.ok(Array.isArray(tsconfig.exclude))
    assert.ok(tsconfig.exclude.includes("scripts"))
  })
})

describe("implicit invariants & property checks", () => {
  test("links are https or internal routes", () => {
    for (const w of work) {
      if (!w.href) continue
      if (w.href.startsWith("/")) assert.ok(existsSync(join(ROOT, "app", w.href, "page.tsx")), `Missing route: ${w.href}`)
      else assert.equal(new URL(w.href).protocol, "https:")
    }
  })

  test("tile images exist, and screenshots have a page to shoot", () => {
    for (const w of work) {
      const src = w.image ?? w.art?.mark
      if (src) assert.ok(statSync(join(ROOT, "public", src)).size > 0, `Empty image: ${src}`)
      if (w.shot) assert.ok(w.href?.startsWith("https:") && w.image?.endsWith(".jpg"), w.name)
    }
  })

  test("unique names and non-empty copy", () => {
    assert.equal(new Set(work.map((w) => w.name)).size, work.length)
    for (const w of work) assert.ok(w.label.trim() && w.desc.trim(), w.name)
  })

  test("site metadata & social links invariants", () => {
    new URL(site.url)
    assert.ok(site.email.includes("@"))
    assert.ok(site.links.length >= 2)
    for (const l of [...site.links, ...site.archives]) {
      assert.equal(new URL(l.href).protocol, "https:")
      assert.ok(l.label.trim().length > 0)
    }
  })

  test("CSS motion safety & composability invariant", () => {
    const css = read("app/globals.css")
    assert.ok(css.includes("@media (prefers-reduced-motion: reduce)"))
    // Scroll reveal must animate `translate`, not `transform`, so card hover lift composes cleanly
    const revealBlock = css.slice(css.indexOf("@keyframes reveal"), css.indexOf("@supports"))
    assert.ok(revealBlock.includes("translate:"))
    assert.ok(!revealBlock.includes("transform:"))
  })

  test("page, layout & 404 structural invariants", () => {
    const page = read("app/page.tsx")
    const layout = read("app/layout.tsx")
    const notFound = read("app/not-found.tsx")
    assert.ok(page.includes('className="folio"') && page.includes("<WorkGrid />"))
    assert.ok(layout.includes("metadataBase") && layout.includes("openGraph"))
    assert.ok(notFound.includes('href="/"') && notFound.includes('className="bim"'))
  })

  test("no unused create-next-app starter SVGs in public/", () => {
    for (const f of ["file.svg", "globe.svg", "next.svg", "vercel.svg", "window.svg"]) {
      assert.equal(existsSync(join(ROOT, "public", f)), false, `Unused starter SVG remains: ${f}`)
    }
  })
})
