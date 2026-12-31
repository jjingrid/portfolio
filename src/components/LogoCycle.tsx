import * as React from "react"

/**
 * Crops a logo-system grid (columns = colorways, rows = lockups) and cycles through colorways.
 */
export default function LogoCycle(rawProps) {
    const props = { ...LogoCycle.defaultProps, ...rawProps }
    const { image, cols, rows, seconds, gap, tileRatio, zoom, outlinedColumns } = props
    const z = Math.max(1, zoom || 1)
    // play order of the colorway columns, e.g. "1,3,2,4"
    const seq = React.useMemo(() => {
        const s = String(props.order || "").split(/[^0-9]+/).filter(Boolean).map((v) => parseInt(v, 10) - 1).filter((v) => v >= 0 && v < cols)
        return s.length ? s : Array.from({ length: cols }, (_, i) => i)
    }, [props.order, cols])
    const src = image
    const [c, setC] = React.useState(0)
    // the source grid isn't perfectly even, so find where each logo actually sits and centre on it
    const [centers, setCenters] = React.useState(null)
    React.useEffect(() => {
        if (!src) return
        const img = new Image()
        img.onload = () => {
            try {
                const W = 900, H = Math.round((W * img.naturalHeight) / img.naturalWidth)
                const cv = document.createElement("canvas"); cv.width = W; cv.height = H
                const ctx = cv.getContext("2d"); ctx.drawImage(img, 0, 0, W, H)
                const d = ctx.getImageData(0, 0, W, H).data
                const out = {}
                for (let r = 0; r < rows; r++) for (let k = 0; k < cols; k++) {
                    const x0 = Math.floor((k / cols) * W), x1 = Math.floor(((k + 1) / cols) * W)
                    const y0 = Math.floor((r / rows) * H), y1 = Math.floor(((r + 1) / rows) * H)
                    const ix = Math.round((x1 - x0) * 0.08), iy = Math.round((y1 - y0) * 0.08)
                    const bi = ((y0 + iy) * W + (x0 + ix)) * 4
                    const br = d[bi], bg = d[bi + 1], bb = d[bi + 2]
                    let mx = 1e9, my = 1e9, Mx = -1, My = -1
                    for (let y = y0 + iy; y < y1 - iy; y++) for (let x = x0 + ix; x < x1 - ix; x++) {
                        const i = (y * W + x) * 4
                        if (Math.abs(d[i] - br) + Math.abs(d[i + 1] - bg) + Math.abs(d[i + 2] - bb) > 90) { if (x < mx) mx = x; if (x > Mx) Mx = x; if (y < my) my = y; if (y > My) My = y }
                    }
                    if (Mx > 0) out[r + "," + k] = [(mx + Mx) / 2 / W, (my + My) / 2 / H]
                }
                setCenters(out)
            } catch (e) {}
        }
        img.src = src
    }, [src, rows, cols])
    // crop one tile out of the grid, zoomed around its centre
    const pos = (n, i) => { const t = n * z; return t <= 1 ? 50 : (((i + 0.5) / n) * t - 0.5) / (t - 1) * 100 }
    const at = (r, k) => {
        const m = centers && centers[r + "," + k]
        if (!m) return pos(cols, k) + "% " + pos(rows, r) + "%"
        const px = cols * z === 1 ? 50 : ((0.5 - m[0] * cols * z) / (1 - cols * z)) * 100
        const py = rows * z === 1 ? 50 : ((0.5 - m[1] * rows * z) / (1 - rows * z)) * 100
        return px + "% " + py + "%"
    }
    // autoplay; any click restarts the timer, and hovering pauses it so people can look
    const [restart, setRestart] = React.useState(0)
    const [paused, setPaused] = React.useState(false)
    React.useEffect(() => {
        if (paused) return
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
        const id = setInterval(() => setC((v) => (v + 1) % seq.length), seconds * 1000)
        return () => clearInterval(id)
    }, [seq.length, seconds, restart, paused])
    const go = (n) => { setC(((n % seq.length) + seq.length) % seq.length); setRestart((v) => v + 1) }
    const cur = c % seq.length
    return (
        <div style={{ width: "100%" }} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(" + rows + ", minmax(0, 1fr))", gap, cursor: "pointer" }} onClick={() => go(cur + 1)} title="Next colourway">
                {Array.from({ length: rows }).map((_, r) => (
                    <div key={r} style={{ position: "relative", aspectRatio: String(tileRatio), overflow: "hidden" }}>
                        {src && Array.from({ length: cols }).map((_, k) => (
                            <div key={k} role={k === seq[c % seq.length] && r === 0 ? "img" : undefined} aria-label={k === seq[c % seq.length] && r === 0 ? props.alt : undefined}
                                style={{
                                    position: "absolute",
                                    inset: 0,
                                    backgroundImage: "url(" + src + ")",
                                    backgroundSize: cols * z * 100 + "% " + rows * z * 100 + "%",
                                    backgroundPosition: at(r, k),
                                    boxShadow: outlinedColumns?.includes(k + 1) ? "inset 0 0 0 1px var(--line)" : undefined,
                                    opacity: k === seq[cur] ? 1 : 0,
                                    transition: "opacity 1s ease",
                                }} />
                        ))}
                    </div>
                ))}
            </div>
            <div className="logo-cycle__nav">
                <button type="button" className="logo-cycle__arrow" aria-label="Previous colourway" onClick={() => go(cur - 1)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
                </button>
                {seq.map((_, k) => (
                    <button key={k} type="button" className="logo-cycle__dot" aria-label={"Colourway " + (k + 1)} aria-pressed={k === cur} onClick={() => go(k)}>
                        <span aria-hidden="true" style={{ background: k === cur ? "#1a1814" : "#d6d3cd" }} />
                    </button>
                ))}
                <button type="button" className="logo-cycle__arrow" aria-label="Next colourway" onClick={() => go(cur + 1)}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
                </button>
            </div>
        </div>
    )
}

LogoCycle.defaultProps = { zoom: 1, cols: 4, rows: 3, seconds: 1.8, gap: 12, tileRatio: 1.34, alt: "Common Ground logo system" }
