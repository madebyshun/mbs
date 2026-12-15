"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import {
  ASPECT_PRESETS,
  MODE_LIST,
  PALETTE_PRESETS,
  SAMPLE_MARKS,
  buildSupergraphicSvg,
  getContrastRatio,
  parseSvgString,
  type AspectPreset,
  type ParsedSvg,
  type SupergraphicMode,
} from "@/lib/supergraphic"

export default function SupergraphicStudio() {
  const fileInputRef = useRef<HTMLInputElement>(null)

  const [markName, setMarkName] = useState("Weave")
  const [rawSvg, setRawSvg] = useState(SAMPLE_MARKS[0].raw)
  const [parsedSvg, setParsedSvg] = useState<ParsedSvg | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [isDragging, setIsDragging] = useState(false)

  const [mode, setMode] = useState<SupergraphicMode>("corner-crop")
  const [aspect, setAspect] = useState<AspectPreset>("16:9")
  const [bgColor, setBgColor] = useState(PALETTE_PRESETS[0].bg)
  const [markColor, setMarkColor] = useState(PALETTE_PRESETS[0].mark)
  const [monochrome, setMonochrome] = useState(true)
  const [opacity, setOpacity] = useState(1)
  const [scale, setScale] = useState(1)
  const [rotation, setRotation] = useState(0)
  const [showCenterMark, setShowCenterMark] = useState(true)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const parsed = parseSvgString(rawSvg)
    if (parsed) {
      setParsedSvg(parsed)
      setError(null)
    } else {
      setError("Invalid SVG markup. Upload a clean .svg file.")
    }
  }, [rawSvg])

  const outputSvg = useMemo(() => {
    if (!parsedSvg) return ""
    return buildSupergraphicSvg({
      svg: parsedSvg,
      mode,
      aspect,
      bgColor,
      markColor,
      monochrome,
      opacity,
      scale,
      rotation,
      showCenterMark,
    })
  }, [parsedSvg, mode, aspect, bgColor, markColor, monochrome, opacity, scale, rotation, showCenterMark])

  const contrast = useMemo(() => getContrastRatio(bgColor, markColor), [bgColor, markColor])
  const contrastGrade = contrast >= 7 ? "AAA" : contrast >= 4.5 ? "AA" : contrast >= 3 ? "AA LARGE" : "LOW"

  const dimensions = ASPECT_PRESETS[aspect]

  function handleFile(file: File) {
    if (!file.name.toLowerCase().endsWith(".svg") && file.type !== "image/svg+xml") {
      setError("Only .svg files are supported.")
      return
    }
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setMarkName(file.name.replace(/\.svg$/i, ""))
        setRawSvg(reader.result)
      }
    }
    reader.readAsText(file)
  }

  function handleDownloadSvg() {
    if (!outputSvg) return
    const blob = new Blob([outputSvg], { type: "image/svg+xml;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${markName.toLowerCase().replace(/\s+/g, "-")}-${mode}.svg`
    a.click()
    URL.revokeObjectURL(url)
  }

  async function handleCopySvg() {
    if (!outputSvg) return
    await navigator.clipboard.writeText(outputSvg)
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }

  function handleDownloadPng() {
    if (!outputSvg) return
    const blob = new Blob([outputSvg], { type: "image/svg+xml;charset=utf-8" })
    const url = URL.createObjectURL(blob)
    const img = new Image()
    img.onload = () => {
      const exportScale = 2
      const canvas = document.createElement("canvas")
      canvas.width = dimensions.width * exportScale
      canvas.height = dimensions.height * exportScale
      const ctx = canvas.getContext("2d")
      if (ctx) {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        canvas.toBlob((pngBlob) => {
          if (!pngBlob) return
          const pngUrl = URL.createObjectURL(pngBlob)
          const a = document.createElement("a")
          a.href = pngUrl
          a.download = `${markName.toLowerCase().replace(/\s+/g, "-")}-${mode}.png`
          a.click()
          URL.revokeObjectURL(pngUrl)
        }, "image/png")
      }
      URL.revokeObjectURL(url)
    }
    img.src = url
  }

  return (
    <div className="bim">
      <aside className="side" style={{ gap: "28px" }}>
        <div className="side-head">
          <div>
            <h1>supergraphic</h1>
            <p className="muted">SVG mark to brand pattern</p>
          </div>
          <nav aria-label="Tool Navigation">
            <Link href="/">mbs.dev</Link>
          </nav>
        </div>

        <div className="side-body" style={{ gap: "22px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--sub)]">
              01 · Source Mark
            </span>
            <div
              onDragOver={(e) => {
                e.preventDefault()
                setIsDragging(true)
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault()
                setIsDragging(false)
                const file = e.dataTransfer.files?.[0]
                if (file) handleFile(file)
              }}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") fileInputRef.current?.click()
              }}
              className="cursor-pointer border p-3 transition-colors"
              style={{
                borderColor: isDragging ? "var(--accent)" : "var(--line)",
                background: isDragging ? "rgba(0, 82, 255, 0.05)" : "var(--tile)",
              }}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept=".svg,image/svg+xml"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) handleFile(file)
                }}
              />
              <div className="flex items-center justify-between gap-2 text-[13px]">
                <span className="font-medium truncate">{markName}.svg</span>
                <span className="font-mono text-[11px] text-[var(--accent)]">Upload SVG</span>
              </div>
              <p className="mt-1 text-[12px] text-[var(--soft)]">
                Drop an SVG file or click to replace.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {SAMPLE_MARKS.map((sample) => (
                <button
                  key={sample.name}
                  type="button"
                  onClick={() => {
                    setMarkName(sample.name)
                    setRawSvg(sample.raw)
                  }}
                  className="cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors"
                  style={{
                    borderColor: markName === sample.name ? "var(--ink)" : "var(--line)",
                    background: markName === sample.name ? "var(--ink)" : "#fff",
                    color: markName === sample.name ? "#fff" : "var(--soft)",
                  }}
                >
                  {sample.name}
                </button>
              ))}
            </div>
            {error && <p className="font-mono text-[11px] text-red-600">{error}</p>}
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div className="flex items-center justify-between">
              <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--sub)]">
                02 · Palette
              </span>
              <span className="font-mono text-[11px] text-[var(--sub)]">
                {contrast.toFixed(1)}:1 · {contrastGrade}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <label className="flex items-center gap-2 border border-[var(--line)] px-2.5 py-1.5 text-[12px]">
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value.toUpperCase())}
                  className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
                />
                <span className="font-mono text-[11px] uppercase">{bgColor}</span>
                <span className="ml-auto font-mono text-[10px] text-[var(--muted)]">BG</span>
              </label>

              <label className="flex items-center gap-2 border border-[var(--line)] px-2.5 py-1.5 text-[12px]">
                <input
                  type="color"
                  value={markColor}
                  onChange={(e) => setMarkColor(e.target.value.toUpperCase())}
                  className="h-4 w-4 cursor-pointer border-0 bg-transparent p-0"
                />
                <span className="font-mono text-[11px] uppercase">{markColor}</span>
                <span className="ml-auto font-mono text-[10px] text-[var(--muted)]">MK</span>
              </label>
            </div>

            <div className="grid grid-cols-3 gap-1.5">
              {PALETTE_PRESETS.map((p) => (
                <button
                  key={p.name}
                  type="button"
                  onClick={() => {
                    setBgColor(p.bg)
                    setMarkColor(p.mark)
                  }}
                  className="flex cursor-pointer items-center gap-1.5 border border-[var(--line)] px-2 py-1 text-left font-mono text-[10px] text-[var(--soft)] hover:border-[var(--ink)]"
                >
                  <span
                    className="inline-block h-2.5 w-2.5 shrink-0 border border-black/10"
                    style={{ background: p.bg }}
                  />
                  <span className="truncate">{p.name.split(" / ")[0]}</span>
                </button>
              ))}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <span className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--sub)]">
              03 · Geometry
            </span>

            <label className="flex flex-col gap-1 text-[12px]">
              <div className="flex justify-between font-mono text-[11px] text-[var(--soft)]">
                <span>Scale</span>
                <span>{scale.toFixed(2)}×</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="1.8"
                step="0.05"
                value={scale}
                onChange={(e) => setScale(Number(e.target.value))}
                className="accent-[var(--accent)]"
              />
            </label>

            <label className="flex flex-col gap-1 text-[12px]">
              <div className="flex justify-between font-mono text-[11px] text-[var(--soft)]">
                <span>Pattern Opacity</span>
                <span>{Math.round(opacity * 100)}%</span>
              </div>
              <input
                type="range"
                min="0.08"
                max="1"
                step="0.02"
                value={opacity}
                onChange={(e) => setOpacity(Number(e.target.value))}
                className="accent-[var(--accent)]"
              />
            </label>

            <label className="flex flex-col gap-1 text-[12px]">
              <div className="flex justify-between font-mono text-[11px] text-[var(--soft)]">
                <span>Rotation</span>
                <span>{rotation}°</span>
              </div>
              <input
                type="range"
                min="-45"
                max="45"
                step="1"
                value={rotation}
                onChange={(e) => setRotation(Number(e.target.value))}
                className="accent-[var(--accent)]"
              />
            </label>

            <div className="flex gap-3 pt-1 text-[12px]">
              <label className="flex cursor-pointer items-center gap-1.5 text-[var(--soft)]">
                <input
                  type="checkbox"
                  checked={monochrome}
                  onChange={(e) => setMonochrome(e.target.checked)}
                  className="accent-[var(--accent)]"
                />
                <span>Monochrome</span>
              </label>
              <label className="flex cursor-pointer items-center gap-1.5 text-[var(--soft)]">
                <input
                  type="checkbox"
                  checked={showCenterMark}
                  onChange={(e) => setShowCenterMark(e.target.checked)}
                  className="accent-[var(--accent)]"
                />
                <span>Center mark</span>
              </label>
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "8px", marginTop: "auto" }}>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={handleDownloadSvg}
                className="cursor-pointer bg-[var(--ink)] px-3 py-2 font-mono text-[12px] text-white transition-opacity hover:opacity-85"
              >
                Export SVG
              </button>
              <button
                type="button"
                onClick={handleDownloadPng}
                className="cursor-pointer border border-[var(--ink)] px-3 py-2 font-mono text-[12px] text-[var(--ink)] transition-colors hover:bg-[var(--tile)]"
              >
                Export PNG 2×
              </button>
            </div>
            <button
              type="button"
              onClick={handleCopySvg}
              className="cursor-pointer border border-[var(--line)] px-3 py-1.5 font-mono text-[11px] text-[var(--soft)] transition-colors hover:border-[var(--ink)] hover:text-[var(--ink)]"
            >
              {copied ? "Copied SVG to clipboard" : "Copy SVG code"}
            </button>
          </div>
        </div>
      </aside>

      <main style={{ gap: "36px" }}>
        <section>
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--line)] pb-2.5">
            <h2 style={{ borderBottom: "none", paddingBottom: 0 }}>
              <span className="idx">01</span>
              Preview · {dimensions.width}×{dimensions.height}
            </h2>
            <div className="flex flex-wrap gap-1.5">
              {(Object.keys(ASPECT_PRESETS) as AspectPreset[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setAspect(key)}
                  className="cursor-pointer border px-2.5 py-1 font-mono text-[11px] transition-colors"
                  style={{
                    borderColor: aspect === key ? "var(--accent)" : "var(--line)",
                    color: aspect === key ? "var(--accent)" : "var(--sub)",
                    background: aspect === key ? "rgba(0, 82, 255, 0.05)" : "#fff",
                  }}
                >
                  {ASPECT_PRESETS[key].label}
                </button>
              ))}
            </div>
          </div>

          <div
            className="flex items-center justify-center border border-[var(--line)] bg-[var(--tile)] p-4 md:p-8"
            style={{ minHeight: "420px" }}
          >
            {outputSvg ? (
              <div
                className="w-full overflow-hidden border border-black/5 shadow-sm [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
                style={{
                  maxWidth: aspect === "4:5" ? "440px" : aspect === "1:1" ? "520px" : "860px",
                  aspectRatio: `${dimensions.width} / ${dimensions.height}`,
                }}
                dangerouslySetInnerHTML={{ __html: outputSvg }}
              />
            ) : (
              <p className="font-mono text-[12px] text-[var(--sub)]">Waiting for valid SVG...</p>
            )}
          </div>
        </section>

        <section>
          <h2>
            <span className="idx">{String(MODE_LIST.length).padStart(2, "0")}</span>
            Layout Modes
          </h2>
          <div className="cards" style={{ gap: "20px" }}>
            {MODE_LIST.map((m) => {
              const active = mode === m.id
              const thumbSvg = parsedSvg
                ? buildSupergraphicSvg({
                    svg: parsedSvg,
                    mode: m.id,
                    aspect: "16:9",
                    bgColor,
                    markColor,
                    monochrome,
                    opacity,
                    scale,
                    rotation,
                    showCenterMark,
                  })
                : ""

              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className="card cursor-pointer text-left"
                >
                  <div
                    className="tile"
                    style={{
                      outline: active ? "2px solid var(--accent)" : "none",
                      background: active ? "rgba(0, 82, 255, 0.07)" : undefined,
                    }}
                  >
                    <div
                      className="h-full w-full overflow-hidden border border-black/5 [&>svg]:block [&>svg]:h-full [&>svg]:w-full"
                      dangerouslySetInnerHTML={{ __html: thumbSvg }}
                    />
                    <span className="num" style={active ? { opacity: 1, transform: "none" } : undefined}>
                      {m.num}
                    </span>
                  </div>
                  <div className="meta">
                    <div>
                      <h3>{m.name}</h3>
                      <p className="sub">{m.hint}</p>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </section>
      </main>
    </div>
  )
}
