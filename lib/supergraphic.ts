export type SupergraphicMode =
  | "corner-crop"
  | "diagonal-wrap"
  | "seamless-grid"
  | "brick-offset"
  | "echo-outline"
  | "radial-stamp"

export type AspectPreset = "16:9" | "1:1" | "og" | "4:5"

export type ParsedSvg = {
  viewBox: string
  width: number
  height: number
  inner: string
}

export type SupergraphicConfig = {
  svg: ParsedSvg
  mode: SupergraphicMode
  aspect: AspectPreset
  bgColor: string
  markColor: string
  monochrome: boolean
  opacity: number
  scale: number
  rotation: number
  showCenterMark: boolean
}

export const ASPECT_PRESETS: Record<
  AspectPreset,
  { label: string; width: number; height: number }
> = {
  "16:9": { label: "16:9 Hero", width: 1600, height: 900 },
  "1:1": { label: "1:1 Square", width: 1200, height: 1200 },
  og: { label: "1200×630 OG", width: 1200, height: 630 },
  "4:5": { label: "4:5 Carousel", width: 1080, height: 1350 },
}

export const MODE_LIST: {
  id: SupergraphicMode
  num: string
  name: string
  hint: string
}[] = [
  {
    id: "corner-crop",
    num: "01",
    name: "Corner Crop",
    hint: "Oversized mark cropped at opposing corners",
  },
  {
    id: "diagonal-wrap",
    num: "02",
    name: "Diagonal Wrap",
    hint: "Angled bleed across top-left and bottom-right",
  },
  {
    id: "seamless-grid",
    num: "03",
    name: "Seamless Grid",
    hint: "Uniform orthogonal repeat for packaging",
  },
  {
    id: "brick-offset",
    num: "04",
    name: "Brick Offset",
    hint: "Half-drop textile & wrapping repeat",
  },
  {
    id: "echo-outline",
    num: "05",
    name: "Echo Outline",
    hint: "Layered geometric echo for decks & web",
  },
  {
    id: "radial-stamp",
    num: "06",
    name: "Radial Stamp",
    hint: "Alternating rotated stamp pattern",
  },
]

export const PALETTE_PRESETS: {
  name: string
  bg: string
  mark: string
}[] = [
  { name: "Lime / Navy", bg: "#B8EB63", mark: "#1D3042" },
  { name: "Cobalt / Paper", bg: "#0052FF", mark: "#FFFFFF" },
  { name: "Paper / Ink", bg: "#F5F5F2", mark: "#111111" },
  { name: "Obsidian / Mint", bg: "#101414", mark: "#32D583" },
  { name: "Terracotta / Gold", bg: "#9A4D34", mark: "#F3D39C" },
  { name: "Navy / Sand", bg: "#13213C", mark: "#E5C687" },
]

export const SAMPLE_MARKS: { name: string; raw: string }[] = [
  {
    name: "Weave",
    raw: `<svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg">
  <rect x="8" y="8" width="32" height="32" rx="4" fill="#1D3042"/>
  <rect x="80" y="40" width="32" height="32" rx="4" fill="#1D3042"/>
  <path d="M40 24C56 24 52 56 80 56V40C64 40 68 8 40 8V24Z" fill="#1D3042"/>
  <path d="M40 40C52 40 52 72 80 72V56C64 56 64 24 40 24V40Z" fill="#1D3042"/>
</svg>`,
  },
  {
    name: "Cross",
    raw: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M36 10H64V36H90V64H64V90H36V64H10V36H36V10Z" fill="#000"/>
  <circle cx="50" cy="50" r="10" fill="#fff"/>
</svg>`,
  },
  {
    name: "Ripple",
    raw: `<svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
  <path d="M50 14C50 14 68 38 68 50C68 59.9 59.9 68 50 68C40.1 68 32 59.9 32 50C32 38 50 14 50 14Z" fill="#000"/>
  <path d="M18 76C36 82 64 82 82 76" stroke="#000" stroke-width="7" stroke-linecap="round" fill="none"/>
  <path d="M28 89C41 93 59 93 72 89" stroke="#000" stroke-width="7" stroke-linecap="round" fill="none"/>
</svg>`,
  },
]

export function parseSvgString(raw: string): ParsedSvg | null {
  if (typeof window === "undefined") return null
  const parser = new DOMParser()
  const doc = parser.parseFromString(raw.trim(), "image/svg+xml")
  const svgEl = doc.querySelector("svg")
  if (!svgEl || doc.querySelector("parsererror")) return null

  // The mark is rendered inline, so drop anything in an uploaded file that could run code
  svgEl.querySelectorAll("script, foreignObject").forEach((el) => el.remove())
  svgEl.querySelectorAll("*").forEach((el) => {
    for (const attr of [...el.attributes]) {
      if (/^on/i.test(attr.name) || /^\s*javascript:/i.test(attr.value)) el.removeAttribute(attr.name)
    }
  })

  let vb = svgEl.getAttribute("viewBox")?.trim()
  let width = 100
  let height = 100

  if (vb) {
    const parts = vb.split(/[\s,]+/).map(Number)
    if (parts.length === 4 && parts.every((n) => Number.isFinite(n)) && parts[2] > 0 && parts[3] > 0) {
      width = parts[2]
      height = parts[3]
    } else {
      vb = "0 0 100 100"
    }
  } else {
    const wAttr = parseFloat(svgEl.getAttribute("width") || "")
    const hAttr = parseFloat(svgEl.getAttribute("height") || "")
    width = Number.isFinite(wAttr) && wAttr > 0 ? wAttr : 100
    height = Number.isFinite(hAttr) && hAttr > 0 ? hAttr : 100
    vb = `0 0 ${width} ${height}`
  }

  return {
    viewBox: vb,
    width,
    height,
    inner: svgEl.innerHTML,
  }
}

function recolorInnerSvg(inner: string, color: string): string {
  // Replace explicit fills/strokes (except 'none' or 'transparent') with markColor
  return inner
    .replace(/fill="(?!none|transparent|url\()[^"]*"/gi, `fill="${color}"`)
    .replace(/stroke="(?!none|transparent|url\()[^"]*"/gi, `stroke="${color}"`)
    .replace(/fill='(?!none|transparent|url\()[^']*'/gi, `fill='${color}'`)
    .replace(/stroke='(?!none|transparent|url\()[^']*'/gi, `stroke='${color}'`)
}

export function buildSupergraphicSvg(config: SupergraphicConfig): string {
  const { width: W, height: H } = ASPECT_PRESETS[config.aspect]
  const { svg, mode, bgColor, markColor, monochrome, opacity, scale, rotation, showCenterMark } =
    config

  const innerContent = monochrome ? recolorInnerSvg(svg.inner, markColor) : svg.inner
  const aspect = svg.width / svg.height || 1
  const minDim = Math.min(W, H)

  const symbolDef = `<symbol id="mbs-mark" viewBox="${svg.viewBox}" fill="${
    monochrome ? markColor : "currentColor"
  }">${innerContent}</symbol>`

  let body = ""

  if (mode === "corner-crop") {
    const markH = minDim * (0.65 * scale)
    const markW = markH * aspect
    const trX = W - markW * 0.62
    const trY = -markH * 0.34
    const blX = -markW * 0.38
    const blY = H - markH * 0.66

    body = `
      <g opacity="${opacity}">
        <use href="#mbs-mark" x="${trX.toFixed(1)}" y="${trY.toFixed(1)}" width="${markW.toFixed(
          1
        )}" height="${markH.toFixed(1)}" transform="rotate(${rotation} ${(trX + markW / 2).toFixed(
          1
        )} ${(trY + markH / 2).toFixed(1)})" />
        <use href="#mbs-mark" x="${blX.toFixed(1)}" y="${blY.toFixed(1)}" width="${markW.toFixed(
          1
        )}" height="${markH.toFixed(1)}" transform="rotate(${rotation + 180} ${(
          blX +
          markW / 2
        ).toFixed(1)} ${(blY + markH / 2).toFixed(1)})" />
      </g>`
  } else if (mode === "diagonal-wrap") {
    const markH = minDim * (0.78 * scale)
    const markW = markH * aspect
    const tlX = -markW * 0.35
    const tlY = -markH * 0.35
    const brX = W - markW * 0.65
    const brY = H - markH * 0.65
    const angle = rotation - 24

    body = `
      <g opacity="${opacity}">
        <use href="#mbs-mark" x="${tlX.toFixed(1)}" y="${tlY.toFixed(1)}" width="${markW.toFixed(
          1
        )}" height="${markH.toFixed(1)}" transform="rotate(${angle} ${(tlX + markW / 2).toFixed(
          1
        )} ${(tlY + markH / 2).toFixed(1)})" />
        <use href="#mbs-mark" x="${brX.toFixed(1)}" y="${brY.toFixed(1)}" width="${markW.toFixed(
          1
        )}" height="${markH.toFixed(1)}" transform="rotate(${angle} ${(brX + markW / 2).toFixed(
          1
        )} ${(brY + markH / 2).toFixed(1)})" />
      </g>`
  } else if (mode === "seamless-grid" || mode === "brick-offset" || mode === "radial-stamp") {
    const cellSize = Math.max(80, minDim * 0.22 * scale)
    const markH = cellSize * 0.56
    const markW = markH * aspect
    const stepX = Math.max(markW * 1.45, cellSize)
    const stepY = Math.max(markH * 1.45, cellSize)

    const items: string[] = []
    let row = 0
    for (let y = -stepY; y < H + stepY; y += stepY) {
      const xOffset = mode === "brick-offset" && row % 2 === 1 ? stepX / 2 : 0
      let col = 0
      for (let x = -stepX; x < W + stepX; x += stepX) {
        const px = x + xOffset + (stepX - markW) / 2
        const py = y + (stepY - markH) / 2
        const cx = px + markW / 2
        const cy = py + markH / 2
        const itemRot =
          mode === "radial-stamp" ? rotation + ((row + col) % 2 === 0 ? 15 : -15) : rotation
        items.push(
          `<use href="#mbs-mark" x="${px.toFixed(1)}" y="${py.toFixed(
            1
          )}" width="${markW.toFixed(1)}" height="${markH.toFixed(
            1
          )}" transform="rotate(${itemRot} ${cx.toFixed(1)} ${cy.toFixed(1)})" />`
        )
        col++
      }
      row++
    }
    body = `<g opacity="${opacity}">${items.join("")}</g>`
  } else if (mode === "echo-outline") {
    const baseH = minDim * (0.44 * scale)
    const layers = [1, 1.42, 1.9, 2.45]
    const items = layers.map((mult, idx) => {
      const h = baseH * mult
      const w = h * aspect
      const x = (W - w) / 2
      const y = (H - h) / 2
      const layerOpacity = Math.max(0.06, opacity * (1 - idx * 0.24))
      return `<use href="#mbs-mark" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(
        1
      )}" height="${h.toFixed(1)}" opacity="${layerOpacity.toFixed(
        2
      )}" transform="rotate(${rotation + idx * 4} ${(W / 2).toFixed(1)} ${(H / 2).toFixed(1)})" />`
    })
    body = items.reverse().join("")
  }

  let centerMark = ""
  if (showCenterMark && mode !== "echo-outline") {
    const cH = minDim * 0.14
    const cW = cH * aspect
    const cX = (W - cW) / 2
    const cY = (H - cH) / 2
    centerMark = `<use href="#mbs-mark" x="${cX.toFixed(1)}" y="${cY.toFixed(
      1
    )}" width="${cW.toFixed(1)}" height="${cH.toFixed(1)}" />`
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <defs>${symbolDef}</defs>
  <rect width="${W}" height="${H}" fill="${bgColor}" />
  ${body}
  ${centerMark}
</svg>`
}

function hexToRgb(hex: string): [number, number, number] | null {
  const clean = hex.replace("#", "").trim()
  if (clean.length === 3) {
    const r = parseInt(clean[0] + clean[0], 16)
    const g = parseInt(clean[1] + clean[1], 16)
    const b = parseInt(clean[2] + clean[2], 16)
    return [r, g, b]
  }
  if (clean.length === 6) {
    const r = parseInt(clean.slice(0, 2), 16)
    const g = parseInt(clean.slice(2, 4), 16)
    const b = parseInt(clean.slice(4, 6), 16)
    if ([r, g, b].some(Number.isNaN)) return null
    return [r, g, b]
  }
  return null
}

function relativeLuminance(rgb: [number, number, number]): number {
  const [r, g, b] = rgb.map((v) => {
    const s = v / 255
    return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4)
  })
  return 0.2126 * r + 0.7152 * g + 0.0722 * b
}

export function getContrastRatio(hexA: string, hexB: string): number {
  const a = hexToRgb(hexA)
  const b = hexToRgb(hexB)
  if (!a || !b) return 1
  const l1 = relativeLuminance(a)
  const l2 = relativeLuminance(b)
  const lighter = Math.max(l1, l2)
  const darker = Math.min(l1, l2)
  return (lighter + 0.05) / (darker + 0.05)
}
