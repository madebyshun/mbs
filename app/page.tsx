import { site } from "@/lib/site"
import { projects, tools, type Card } from "@/lib/projects"
import { Stack } from "./stack"
import { ThemeToggle } from "./theme-toggle"

const contacts = [
  ...site.links,
  { label: "Mail", href: `mailto:${site.email}` },
]

// Deterministic pixel field for the banner — same squares on server and client.
const COLS = 40
const ROWS = 10
const cells = Array.from({ length: COLS * ROWS }, (_, i) => {
  const x = i % COLS
  const y = Math.floor(i / COLS)
  const n = Math.abs(Math.sin(x * 12.9898 + y * 78.233) * 43758.5453) % 1
  // Denser toward the bottom, so the field reads as a skyline of blocks.
  const on = n < 0.12 + (y / ROWS) * 0.6
  return { on, o: on ? 0.25 + ((n * 7) % 1) * 0.75 : 0, d: ((n * 13) % 1) * 6 }
})

export default function Home() {
  return (
    <div className="page">
      <header className="nav">
        <div className="col nav-in">
          <a href="#top" className="serif logo">
            {site.name}
          </a>
          <nav>
            <a href="#projects">Projects</a>
            <a href="#tools">Tools</a>
            <a href="#stack">Stack</a>
            <a href="#contact">Contact</a>
            <ThemeToggle />
          </nav>
        </div>
      </header>

      <main className="col" id="top">
        <div className="banner" aria-hidden="true">
          {cells.map((c, i) => (
            <i key={i} style={c.on ? { opacity: c.o, animationDelay: `-${c.d.toFixed(2)}s` } : undefined} data-on={c.on} />
          ))}
          <span>{site.domain}</span>
        </div>

        <section className="profile">
          <div className="avatar serif" aria-hidden="true">
            S
          </div>
          <div>
            <h1 className="serif">{site.fullName}</h1>
            <p className="role">{site.role}</p>
            <p className="loc">{site.location}</p>
          </div>
          <p className="status">
            <span className="dot" aria-hidden="true" />
            Open to new work
          </p>
        </section>

        <section>
          <div className="head">
            <h2>About</h2>
          </div>
          <ul className="about body">
            {site.about.map((line) => (
              <li key={line}>
                {line.split("**").map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}
              </li>
            ))}
          </ul>
        </section>

        <section id="contact">
          <div className="head">
            <h2>Contact</h2>
          </div>
          <div className="contacts">
            {contacts.map((c) => (
              <a key={c.label} href={c.href} target="_blank" rel="noreferrer">
                {c.label}
                <Arrow />
              </a>
            ))}
          </div>
        </section>

        <Grid id="projects" label="Projects" items={projects} />
        <Grid id="tools" label="Tools" items={tools} />

        <section id="stack">
          <Stack />
        </section>

        <section>
          <div className="head">
            <h2>Made it this far</h2>
          </div>
          <div className="cta-block">
            <p>Got an idea that needs design, code and an onchain part? I build all three.</p>
            <a className="pill" href={`mailto:${site.email}`}>
              Let&rsquo;s talk
              <Arrow />
            </a>
          </div>
        </section>

        <section className="quote">
          <p className="serif">&ldquo;{site.tagline}&rdquo;</p>
        </section>

        <footer>
          <p>
            Designed &amp; built by <strong>{site.fullName}</strong>
          </p>
          <p>
            © {site.established} {site.name} · Last updated {site.lastUpdated}
          </p>
        </footer>
      </main>
    </div>
  )
}

function Grid({ id, label, items }: { id: string; label: string; items: Card[] }) {
  return (
    <section id={id}>
      <div className="head">
        <h2>{label}</h2>
        <span className="count">{String(items.length).padStart(2, "0")}</span>
      </div>
      <div className="cards">
        {items.map((item) => (
          <ProjectCard key={item.name} item={item} />
        ))}
      </div>
    </section>
  )
}

function ProjectCard({ item }: { item: Card }) {
  const Tag = item.href ? "a" : "div"
  return (
    <Tag className="card" {...(item.href && { href: item.href, target: "_blank", rel: "noreferrer" })}>
      <div className="tile">
        {item.image ? (
          <img src={item.image} alt="" width={800} height={500} loading="lazy" />
        ) : (
          <div className="blank serif">{item.name}</div>
        )}
      </div>
      <div className="meta">
        <div>
          <h3>{item.name}</h3>
          <p className="sub">{item.sub}</p>
        </div>
        {item.status && (
          <span className="state" data-live={item.status === "Live"}>
            <span className="dot" aria-hidden="true" />
            {item.status}
          </span>
        )}
      </div>
      <p className="desc">{item.desc}</p>
      <div className="foot">
        <ul className="chips">
          {item.tags?.map((t) => <li key={t}>{t}</li>)}
        </ul>
        {item.cta && (
          <span className="cta">
            {item.cta}
            <Arrow />
          </span>
        )}
      </div>
    </Tag>
  )
}

function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 256 256" aria-hidden="true">
      <line x1="64" y1="192" x2="192" y2="64" />
      <polyline points="88 64 192 64 192 168" />
    </svg>
  )
}
