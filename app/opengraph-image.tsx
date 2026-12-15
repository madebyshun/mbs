import { ImageResponse } from "next/og"
import { site } from "@/lib/site"

export const alt = site.title
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#fff",
          color: "#151515",
          padding: 72,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, fontSize: 36 }}>
          <svg width="52" height="52" viewBox="0 0 32 32" fill="#0044ff">
            <path d="M13 0h6v9l7-7 4 4-7 7h9v6h-9l7 7-4 4-7-7v9h-6v-9l-7 7-4-4 7-7H0v-6h9L2 6l4-4 7 7z" />
          </svg>
          Made by Shun
        </div>
        <div style={{ display: "flex", fontSize: 250, letterSpacing: -18, lineHeight: 1 }}>
          Shun Tr<span style={{ color: "#0044ff" }}>.</span>
        </div>
        <div style={{ display: "flex", fontSize: 36, color: "#626262" }}>Designer & independent builder</div>
      </div>
    ),
    size,
  )
}
