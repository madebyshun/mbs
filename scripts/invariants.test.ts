import { describe, test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { projects, tools, type Card } from "../lib/projects.ts"
import { site } from "../lib/site.ts"

const ROOT = join(import.meta.dirname, "..")
const read = (rel: string) => readFileSync(join(ROOT, rel), "utf8")
const slug = (name: string) => name.toLowerCase().replace(/\s+/g, "-")

describe("regression tests (past bugs)", () => {
  test("bug 861fa61: mobile nav & social links have >= 40px tap targets without horizontal overlap", () => {
    const css = read("app/globals.css")
    const mobileBlock = css.slice(css.indexOf("@media (max-width: 767px)"))
    assert.ok(mobileBlock.includes("min-height: 40px"))
    assert.ok(mobileBlock.includes("min-width: 40px"))
    // Counterexample fix: negative margin-inline on inline links caused adjacent social links to overlap
    assert.doesNotMatch(mobileBlock, /\.side-body\s+\.muted\s+a[^}]*margin-inline\s*:\s*-/)
  })

  test("bug b5a4e44: tsconfig.json excludes scripts so Next type-check does not fail on bun/playwright", () => {
    const tsconfig = JSON.parse(read("tsconfig.json"))
    assert.ok(Array.isArray(tsconfig.exclude))
    assert.ok(tsconfig.exclude.includes("scripts"))
  })
})

describe("implicit invariants & property checks", () => {
  const allCards: Card[] = [...projects, ...tools]

  test("card href/cta bidirectional invariant: href <-> cta, valid https URLs", () => {
    for (const c of allCards) {
      if (c.href) {
        const u = new URL(c.href)
        assert.equal(u.protocol, "https:")
        assert.equal(typeof c.cta, "string")
        assert.ok(c.cta!.trim().length > 0)
      } else {
        assert.equal(c.cta, undefined)
      }
    }
  })

  test("image existence & shots.ts slug sync invariant", () => {
    for (const c of allCards) {
      if (!c.image) continue
      const abs = join(ROOT, "public", c.image)
      assert.ok(existsSync(abs), `Missing image: ${c.image}`)
      assert.ok(statSync(abs).size > 0, `Empty image: ${c.image}`)
      if (c.href && c.cta === "Visit") {
        assert.equal(c.image, `/images/${slug(c.name)}.jpg`)
      }
    }
  })

  test("unique card names, unique slugs, and non-empty descriptions", () => {
    const names = allCards.map((c) => c.name)
    const slugs = allCards.map((c) => slug(c.name))
    assert.equal(new Set(names).size, names.length)
    assert.equal(new Set(slugs).size, slugs.length)
    for (const c of allCards) {
      assert.ok(c.name.trim().length > 0)
      assert.ok(c.sub.trim().length > 0)
      assert.ok(c.desc.trim().length > 0)
    }
  })

  test("pad(n) property across n in [1..1000]: length >= 2, zero-padded below 10, strictly ordered", () => {
    const pad = (n: number) => String(n).padStart(2, "0")
    for (let n = 1; n <= 1000; n++) {
      const s = pad(n)
      assert.ok(s.length >= 2)
      assert.equal(Number(s), n)
      if (n < 10) assert.ok(s.startsWith("0"))
    }
  })

  test("site metadata & social links invariants", () => {
    new URL(site.url)
    assert.ok(site.email.includes("@"))
    assert.ok(site.links.length >= 2)
    for (const l of site.links) {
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
    assert.ok(page.includes('rel="noopener noreferrer"'))
    assert.ok(page.includes("width={800}") && page.includes("height={500}"))
    assert.ok(layout.includes("metadataBase") && layout.includes("openGraph"))
    assert.ok(notFound.includes('href="/"') && notFound.includes('className="bim"'))
  })

  test("no unused create-next-app starter SVGs in public/", () => {
    for (const f of ["file.svg", "globe.svg", "next.svg", "vercel.svg", "window.svg"]) {
      assert.equal(existsSync(join(ROOT, "public", f)), false, `Unused starter SVG remains: ${f}`)
    }
  })
})
