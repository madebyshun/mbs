export type Card = {
  name: string
  sub: string
  desc: string
  href?: string
  cta?: string
  image?: string
  status?: "Live" | "In research"
  tags?: string[]
}

export const projects: Card[] = [
  {
    name: "blueagent",
    status: "Live",
    tags: ["Base", "USDC", "x402"],
    sub: "blueagent.dev",
    desc: "A non-custodial AI workspace on Base. Create a wallet, top up USDC for credits, then spend them across every frontier model — reasoning, code, live web, onchain tools. No subscription, no token to hold, every number verifiable onchain.",
    href: "https://blueagent.dev",
    cta: "Visit",
    image: "/images/blueagent.jpg",
  },
  {
    name: "blocky",
    status: "Live",
    tags: ["Brand", "Illustration"],
    sub: "blockystoodio.xyz/blocky",
    desc: "The blue square on Base — drawn by hand for weeks before a model was involved. Nine fixed colours, one line weight, proportions scored by a script rather than eyeballed, so a hundred people can draw a hundred Blockys and still be adding to the same thing.",
    href: "https://blockystoodio.xyz/blocky",
    cta: "Visit",
    image: "/images/blocky.jpg",
  },
  {
    name: "physical robot",
    status: "In research",
    tags: ["Hardware", "Agents"],
    sub: "In research",
    desc: "A physical robot driven by BlueAgent's skills. Same agent, same wallet, same pay-per-call marketplace — pointed at hardware that moves in the real world instead of pixels on a screen.",
    image: "/images/robot-1.jpg",
  },
  {
    name: "ryker",
    status: "Live",
    tags: ["Internal tools", "AI"],
    sub: "ryker-solutions.com",
    desc: "Tooling for Ryker, a factory-direct millwork and materials supplier for hospitality. Internal tools that put AI to work inside a business that already runs — sourcing, samples, quality, logistics.",
    href: "https://www.ryker-solutions.com/",
    cta: "Visit",
    image: "/images/ryker.jpg",
  },
]

export const tools: Card[] = [
  {
    name: "blocky stoodio",
    status: "Live",
    tags: ["Image gen", "Blocky"],
    sub: "blockystoodio.xyz",
    desc: "Describe a scene and get Blocky in it, in one click, in the size you need.",
    href: "https://blockystoodio.xyz",
    cta: "Visit",
    image: "/images/blocky-stoodio.jpg",
  },
  {
    name: "blue forge",
    status: "Live",
    tags: ["Image gen", "No signup"],
    sub: "hoodie-forge.vercel.app",
    desc: "Drop a pfp and get it back in the green hoodie, everything else untouched. About ten seconds, no wallet, no signup, two free forges a day.",
    href: "https://hoodie-forge.vercel.app",
    cta: "Visit",
    image: "/images/blue-forge.jpg",
  },
  {
    name: "blueagent sdk",
    status: "Live",
    tags: ["TypeScript", "MCP", "AgentKit"],
    sub: "npm · @blueagent",
    desc: "The builder side of BlueAgent — a terminal UI, an MCP server for Claude Code and Cursor, a TypeScript SDK, and a Coinbase AgentKit plugin, all pointed at 31 x402 tools you pay for per call in USDC.",
    href: "https://github.com/madebyshun/blueagent-x402-services",
    cta: "Source",
  },
  {
    name: "mbs skills",
    status: "Live",
    tags: ["Agent skills", "Design"],
    sub: "madebyshun/mbs-skills",
    desc: "Nine design skills for AI agents — UI roasts, website and Web3 UX audits, landing page reviews, logo and token brand critique, naming. Drop one into any Claude-compatible runner.",
    href: "https://github.com/madebyshun/mbs-skills",
    cta: "Source",
  },
]
