export const stackGroups = ["Frontend", "Onchain", "AI", "Tools"] as const
export type StackGroup = (typeof stackGroups)[number]

export const stack: { name: string; group: StackGroup }[] = [
  { name: "Next.js", group: "Frontend" },
  { name: "React", group: "Frontend" },
  { name: "TypeScript", group: "Frontend" },
  { name: "Tailwind CSS", group: "Frontend" },
  { name: "Base", group: "Onchain" },
  { name: "USDC", group: "Onchain" },
  { name: "x402", group: "Onchain" },
  { name: "AgentKit", group: "Onchain" },
  { name: "Claude Code", group: "AI" },
  { name: "MCP", group: "AI" },
  { name: "Agent skills", group: "AI" },
  { name: "Bun", group: "Tools" },
  { name: "Vercel", group: "Tools" },
  { name: "GitHub", group: "Tools" },
  { name: "Playwright", group: "Tools" },
]
