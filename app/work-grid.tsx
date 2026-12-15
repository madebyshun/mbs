"use client"

import { useState } from "react"
import { groups, work, type Group, type Work } from "@/lib/projects"

type Filter = "All" | Group

const pick = (f: Filter) => (f === "All" ? work : work.filter((w) => w.group === f))

export function WorkGrid() {
  const [filter, setFilter] = useState<Filter>("All")

  return (
    <>
      <div className="bar">
        <div className="filters" role="group" aria-label="Filter work">
          {(["All", ...groups] as Filter[]).map((f) => (
            <button key={f} type="button" aria-pressed={f === filter} onClick={() => setFilter(f)}>
              {f}
              <sup>{pick(f).length}</sup>
            </button>
          ))}
        </div>
        <span className="small">Selected work &nbsp; ↓</span>
      </div>
      <section className="work" aria-label="Selected work">
        {pick(filter).map((w) => (
          <WorkCard key={w.name} item={w} eager={work.indexOf(w) < 2} />
        ))}
      </section>
    </>
  )
}

function WorkCard({ item, eager }: { item: Work; eager: boolean }) {
  const { name, label, desc, href, image, art } = item
  const Tag = href ? "a" : "article"
  return (
    <Tag {...(href && { href })}>
      {art ? (
        <figure className={art.style}>
          <span>
            {art.mark && <img src={art.mark} alt="" />}
            {art.text}
          </span>
        </figure>
      ) : (
        <figure>
          <img
            src={image}
            alt=""
            loading={eager ? "eager" : "lazy"}
            style={item.imageLeft ? { objectPosition: "left" } : undefined}
          />
        </figure>
      )}
      <h2 className="caption">
        {name}
        {href && (href.startsWith("/") ? " →" : " ↗")}
        <span className="small">{label}</span>
      </h2>
      <p className="desc">{desc}</p>
    </Tag>
  )
}
