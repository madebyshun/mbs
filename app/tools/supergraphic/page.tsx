import type { Metadata } from "next"
import SupergraphicStudio from "./SupergraphicStudio"

export const metadata: Metadata = {
  title: "supergraphic",
  description:
    "Drop an SVG logomark and generate corner supergraphics, seamless packaging patterns, and brand-matched backgrounds.",
}

export default function SupergraphicPage() {
  return <SupergraphicStudio />
}
