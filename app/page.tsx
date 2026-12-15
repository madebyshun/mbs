import { site } from "@/lib/site"
import { projects, tools, type Card } from "@/lib/projects"

const sections = [
  { id: "projects", label: "Projects", items: projects },
  { id: "tools", label: "Tools", items: tools },
].filter((s) => s.items.length > 0)

const pad = (n: number) => String(n).padStart(2, "0")

export default function Home() {
  return (
    <div className="bim">
      <aside className="side">
        <div className="side-head">
          <div>
            <h1>{site.fullName}</h1>
            <p className="muted">{site.domain}</p>
          </div>
          <nav aria-label="Primary">
            {sections.map((s) => (
              <a key={s.id} href={`#${s.id}`}>
                {s.label}
              </a>
            ))}
            <a href={`mailto:${site.email}`}>Contact</a>
          </nav>
        </div>

        <div className="side-body">
          <p className="lede">{site.tagline}</p>
          <p>{site.intro}</p>
          <p className="muted">
            Find me on{" "}
            {site.links.map((link, i) => (
              <span key={link.href}>
                {i > 0 && (i === site.links.length - 1 ? " and " : ", ")}
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </span>
            ))}
            .
          </p>
          <p className="status">
            <span className="dot" aria-hidden="true" />
            Open to new work
          </p>
        </div>

        <footer>
          <p>
            © {site.established} {site.name}
          </p>
          <p>Last updated {site.lastUpdated}</p>
        </footer>
      </aside>

      <main>
        {sections.map((s) => (
          <section key={s.id} id={s.id}>
            <h2>
              <span className="idx">{pad(s.items.length)}</span>
              {s.label}
            </h2>
            <div className="cards">
              {s.items.map((item, i) => (
                <ProjectCard key={item.name} item={item} index={i + 1} eager={s.id === "projects" && i < 2} />
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}

function ProjectCard({ item, index, eager }: { item: Card; index: number; eager: boolean }) {
  const Tag = item.href ? "a" : "div"
  return (
    <Tag
      className="card"
      {...(item.href && { href: item.href, target: "_blank", rel: "noopener noreferrer" })}
    >
      <div className="tile">
        {item.image ? (
          <img
            src={item.image}
            alt={item.name}
            width={800}
            height={500}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
          />
        ) : (
          <div className="blank">{item.name}</div>
        )}
        <span className="num" aria-hidden="true">
          {pad(index)}
        </span>
      </div>
      <div className="meta">
        <div>
          <h3>{item.name}</h3>
          <p className="sub">{item.sub}</p>
        </div>
        {item.cta && (
          <span className="cta">
            {item.cta}
            <svg viewBox="0 0 256 256" aria-hidden="true">
              <line x1="64" y1="192" x2="192" y2="64" />
              <polyline points="88 64 192 64 192 168" />
            </svg>
          </span>
        )}
      </div>
      <p className="desc">{item.desc}</p>
    </Tag>
  )
}
