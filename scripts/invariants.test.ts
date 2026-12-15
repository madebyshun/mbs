import { describe, test } from "node:test"
import assert from "node:assert/strict"
import { existsSync, readFileSync, statSync } from "node:fs"
import { join } from "node:path"
import { design, projects, tools } from "../lib/projects.ts"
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

  test("bug b5a4e44: tsconfig.json excludes scripts so Next type-check does not fail on bun/playwright", () => {
    const tsconfig = JSON.parse(read("tsconfig.json"))
    assert.ok(Array.isArray(tsconfig.exclude))
    assert.ok(tsconfig.exclude.includes("scripts"))
  })
})

describe("implicit invariants & property checks", () => {
  test("links are https or internal routes", () => {
    for (const { href } of [...projects, ...tools, ...design]) {
      if (href.startsWith("/")) assert.ok(existsSync(join(ROOT, "app", href, "page.tsx")), `Missing route: ${href}`)
      else assert.equal(new URL(href).protocol, "https:")
    }
  })

  test("images and stickers exist", () => {
    for (const p of projects) {
      assert.ok(statSync(join(ROOT, "public", p.image)).size > 0, `Empty image: ${p.image}`)
    }
    const nav = [...read("config/site.ts").matchAll(/sticker: "([^"]+)"/g)].map((m) => m[1])
    for (const name of [...nav, ...[...tools, ...design].map((c) => c.sticker)]) {
      assert.ok(existsSync(join(ROOT, "public/stickers", `${name}.svg`)), `Missing sticker: ${name}`)
    }
  })

  test("projects are newest first with unique names", () => {
    const months = projects.map((p) => p.started)
    for (const m of months) assert.match(m, /^\d{4}-(0[1-9]|1[0-2])$/)
    assert.deepEqual(months, [...months].sort().reverse())
    assert.equal(new Set(projects.map((p) => p.name)).size, projects.length)
  })

  test("site metadata & social links invariants", () => {
    new URL(site.url)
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
    assert.ok(page.includes("sectionOrder.map"))
    assert.ok(layout.includes("metadataBase") && layout.includes("openGraph"))
    assert.ok(notFound.includes('href="/"') && notFound.includes('className="bim"'))
  })

  test("MIT notice for the adapted layout stays in the repo", () => {
    const notice = read("THIRD_PARTY_NOTICES.md")
    assert.ok(notice.includes("Copyright (c) 2026 Aditya Ojha") && notice.includes("Permission is hereby granted"))
  })

  test("no unused create-next-app starter SVGs in public/", () => {
    for (const f of ["file.svg", "globe.svg", "next.svg", "vercel.svg", "window.svg"]) {
      assert.equal(existsSync(join(ROOT, "public", f)), false, `Unused starter SVG remains: ${f}`)
    }
  })
})
