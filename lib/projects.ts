import type { Cell } from "../config/types.ts"

export type Project = {
  name: string
  line: string
  href: string
  /** Month of the first commit, YYYY-MM. */
  started: string
  /** The site's own og:image, refreshed by `bun run shots`. */
  image: string
}

/** Newest first. */
export const projects: Project[] = [
  {
    name: "Blew",
    line: "Make posts like the teams you follow",
    href: "https://useblew.xyz",
    started: "2026-12",
    image: "/og/blew.jpg",
  },
  {
    name: "Tape",
    line: "Stock perps on Base, on public testnet",
    href: "https://tapeperps.xyz",
    started: "2026-12",
    image: "/og/tape.jpg",
  },
  {
    name: "Interaction Craft",
    line: "Agent skills for interfaces that feel right",
    href: "https://github.com/madebyshun/interaction-craft",
    started: "2026-12",
    image: "/og/interaction-craft.jpg",
  },
  {
    name: "delusional",
    line: "Pre-launch checks for vibe-coded apps",
    href: "https://github.com/madebyshun/delusional",
    started: "2026-11",
    image: "/og/delusional.jpg",
  },
  {
    name: "Basecity",
    line: "A voxel city built by Blockies",
    href: "https://basecity.space",
    started: "2026-10",
    image: "/og/basecity.jpg",
  },
  {
    name: "Quadra",
    line: "A personal computer for Base",
    href: "https://quadracomputer.xyz",
    started: "2026-09",
    image: "/og/quadra.jpg",
  },
  {
    name: "Base Mode",
    line: "Turn any photo into the blue",
    href: "https://basemode.app",
    started: "2026-09",
    image: "/og/base-mode.jpg",
  },
  {
    name: "Blocky Stoodio",
    line: "Describe a scene, get Blocky in it",
    href: "https://blockystoodio.xyz",
    started: "2026-09",
    image: "/og/blocky-stoodio.jpg",
  },
]

export const tools: Cell[] = [
  {
    title: "Interaction Craft",
    line: "Interaction skills for your agent",
    run: "npx skills add madebyshun/interaction-craft",
    href: "https://github.com/madebyshun/interaction-craft",
    sticker: "press-button",
    new: true,
  },
  {
    title: "delusional",
    line: "Checks your app before you ship it",
    run: "npx delusional ship .",
    href: "https://github.com/madebyshun/delusional",
    sticker: "status",
    new: true,
  },
]

export const design: Cell[] = [
  {
    title: "Blocky",
    line: "A blue square with a face, and the rules to draw him",
    href: "https://blockystoodio.xyz/blocky",
    sticker: "blocky",
  },
  {
    title: "Brand identity",
    line: "Earlier work, on Behance",
    href: "https://www.behance.net/shuntr",
    sticker: "pills",
  },
]
