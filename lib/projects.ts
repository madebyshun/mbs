export const groups = ["Base", "Tools", "Research", "Design"] as const
export type Group = (typeof groups)[number]

/** A tile is either an image, or lettering set on one of the `.folio` art backgrounds. */
type Tile =
  | { image: string; imageLeft?: boolean; art?: never }
  | { image?: never; art: { style: "tape" | "studio" | "type" | "design"; text: string; mark?: string } }

export type Work = Tile & {
  group: Group
  name: string
  label: string
  desc: string
  href?: string
  /** `bun run shots` overwrites `image` with a fresh screenshot of `href`. */
  shot?: boolean
}

export const work: Work[] = [
  {
    group: "Base",
    name: "Quadra",
    label: "Onchain finance",
    desc: "A personal computer for Base. Launch a token, trade stocks or build a basket in one transaction.",
    image: "/folio/quadra.webp",
    href: "https://quadracomputer.xyz",
  },
  {
    group: "Base",
    name: "Basecity",
    label: "Game",
    desc: "A city built one block at a time by players. I designed Blocky and built the world around him.",
    image: "/images/basecity.jpg",
    imageLeft: true,
    href: "https://basecity.space",
  },
  {
    group: "Research",
    name: "Blue Studio",
    label: "In development",
    desc: "I’m exploring how to keep image editing, video generation and private chat in one creative workspace using Venice.",
    art: { style: "studio", text: "Blue Studio" },
  },
  {
    group: "Base",
    name: "Tape",
    label: "Markets",
    desc: "A trading interface for Base. I’m working on how traders move between the chart, order entry and open positions.",
    art: { style: "tape", text: "TAPE", mark: "/folio/tape-mark.svg" },
    href: "https://tapeperps.xyz",
  },
  {
    group: "Tools",
    name: "Blocky Stoodio",
    label: "Illustration",
    desc: "Describe a scene and generate an illustration featuring Blocky.",
    image: "/images/blocky-stoodio.jpg",
    href: "https://blockystoodio.xyz",
    shot: true,
  },
  {
    group: "Research",
    name: "BlueCube",
    label: "Hardware prototype",
    desc: "How much of an AI assistant fits on a 128 × 128 screen? My ESP32-S3 experiments bring a desktop character to life.",
    image: "/images/robot-1.jpg",
  },
  {
    group: "Base",
    name: "Blue Agent",
    label: "AI workspace",
    desc: "An early experiment in paying for AI with USDC. I built wallet tools and connected them to chat through MCP and x402.",
    image: "/images/blueagent.jpg",
    href: "https://blueagent.dev",
    shot: true,
  },
  {
    group: "Tools",
    name: "MBS Skills",
    label: "Open source",
    desc: "Design reviews for AI agents, covering logos, naming, landing pages and product interfaces.",
    art: { style: "type", text: "/skills" },
    href: "https://github.com/madebyshun/mbs-skills",
  },
  {
    group: "Tools",
    name: "Supergraphic",
    label: "Brand tool",
    desc: "Drop in an SVG mark and get a brand pattern back, as SVG or PNG.",
    image: "/folio/supergraphic.svg",
    href: "/tools/supergraphic",
  },
  {
    group: "Tools",
    name: "Blue Forge",
    label: "Image tool",
    desc: "A small portrait tool that puts your avatar in a green hoodie.",
    image: "/images/blue-forge.jpg",
    href: "https://hoodie-forge.vercel.app",
    shot: true,
  },
  {
    group: "Design",
    name: "Blocky",
    label: "Character identity",
    desc: "I drew a blue square with a face, then developed a palette and drawing rules so other people could illustrate him too.",
    image: "/images/blocky.jpg",
    href: "https://blockystoodio.xyz/blocky",
    shot: true,
  },
  {
    group: "Design",
    name: "Brand identity archive",
    label: "Behance",
    desc: "Before building software, I designed visual identities. These are some of my earlier projects.",
    art: { style: "design", text: "Shun Tr." },
    href: "https://www.behance.net/shuntr",
  },
  {
    group: "Design",
    name: "Visual references",
    label: "Pinterest",
    desc: "My Pinterest profile and saved visual references.",
    art: { style: "type", text: "Pins ↗" },
    href: "https://www.pinterest.com/congsontr/",
  },
]
