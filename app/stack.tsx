"use client"

import { useState } from "react"
import { stack, stackGroups, type StackGroup } from "@/lib/stack"

export function Stack() {
  const [group, setGroup] = useState<StackGroup | "All">("All")

  return (
    <>
      <div className="head">
        <h2>Stack</h2>
        <div className="filters" role="group" aria-label="Filter stack">
          {(["All", ...stackGroups] as const).map((g) => (
            <button key={g} type="button" aria-pressed={group === g} onClick={() => setGroup(g)}>
              {g}
            </button>
          ))}
        </div>
      </div>
      <ul className="chips body">
        {stack.map((s) => (
          <li key={s.name} data-off={group !== "All" && s.group !== group}>
            {s.name}
          </li>
        ))}
      </ul>
    </>
  )
}
