import { site } from "@/lib/site"
import { Clock } from "./clock"
import { WorkGrid } from "./work-grid"

export default function Home() {
  return (
    <div className="folio" id="top">
      <header>
        <a className="brand" href="#top">
          <svg viewBox="0 0 32 32" aria-hidden="true">
            <path d="M13 0h6v9l7-7 4 4-7 7h9v6h-9l7 7-4 4-7-7v9h-6v-9l-7 7-4-4 7-7H0v-6h9L2 6l4-4 7 7z" />
          </svg>
          Made by Shun
        </a>
        <Clock />
        <nav aria-label="Social">
          {site.links.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label} ↗
            </a>
          ))}
        </nav>
      </header>

      <main>
        <section className="hero">
          <div className="face">
            <h1>
              Shun Tr<span>.</span>
            </h1>
            <img src="/folio/builder.webp" alt="Blocky holding a hammer" width={480} height={480} />
          </div>
          <div className="intro">
            <p>
              I’m Sơn, a designer and solo builder in Vietnam. I started in brand identity. Now I build products on
              Base and make tools for creators.
            </p>
            <a href={`mailto:${site.email}`}>Get in touch ↗</a>
          </div>
        </section>
        <WorkGrid />
      </main>

      <footer>
        <span>© 2026 Trịnh Công Sơn</span>
        <nav aria-label="Archives">
          {site.archives.map((l) => (
            <a key={l.href} href={l.href}>
              {l.label} ↗
            </a>
          ))}
          <a href="#top">Top ↑</a>
        </nav>
      </footer>
    </div>
  )
}
