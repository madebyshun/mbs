import type { ComponentType } from "react";
import { BsClaude } from "react-icons/bs";
import { SiEthereum, SiModelcontextprotocol, SiSolidity } from "react-icons/si";
import NextjsIcon from "@/components/icons/nextjs";
import ReactIcon from "@/components/icons/react";
import TailwindIcon from "@/components/icons/tailwind";
import TSIcon from "@/components/icons/ts";

const groups: { label: string; items: [string, ComponentType<{ size: string }>][] }[] = [
  { label: "Language", items: [["TypeScript", TSIcon], ["Solidity", SiSolidity]] },
  { label: "Frontend", items: [["Next.js", NextjsIcon], ["React", ReactIcon], ["Tailwind CSS", TailwindIcon]] },
  { label: "Onchain", items: [["viem", SiEthereum]] },
  { label: "Workflow & AI", items: [["Claude", BsClaude], ["MCP", SiModelcontextprotocol]] },
];

export function Skills() {
  return (
    <section className="cv-auto border-t border-dashed pt-6">
      <h2 className="section-heading">Stack</h2>
      {groups.map((group, index) => (
        <div
          key={group.label}
          className="flex flex-col gap-2.5 border-b px-6 py-3.5 last:border-none sm:flex-row sm:items-center sm:gap-6"
        >
          <span className="w-36 shrink-0 font-mono text-xs tracking-wider text-muted-foreground">
            {`0${index + 1} ${group.label}`}
          </span>
          <div className="flex flex-1 flex-wrap gap-2">
            {group.items.map(([name, Icon]) => (
              <div
                key={name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-dashed px-3 py-1 text-sm text-muted-foreground"
              >
                <Icon size="18" />
                <span className="font-medium">{name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </section>
  );
}
