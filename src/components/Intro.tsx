import * as React from "react"
import cgMark from "../assets/brand-mark.png"
import { img } from "../lib/site"

/**
 * Opening animation, every time the homepage is loaded or refreshed: a ring traces around my photo as it appears and fades, my name rises,
 * confetti (simple shapes + doodles from Aftertaste and Common Ground) bursts around it,
 * then the whole thing closes into the page. Click anywhere to skip.
 */
const INK = "#17150f"
const COLORS = ["#c2456e", "#f2c14e", "#5aa9e6", "#3a8a4c", "#e8962e", "#BC4BBC"]
const DOODLES = ["cry", "yum", "meiwei", "laugh", "chef"].map((d) => "/assets/aftertaste/doodles/" + d + ".png")

type Piece = { x: number; y: number; r: number; s: number; d: number; kind: string; c: string }

function pieces(): Piece[] {
    // deterministic scatter that keeps the middle clear for the photo and name
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const kinds = ["square", "tri", "dot", "ring", "bar", "squiggle", "square", "tri", "dot", "bar", "squiggle", "ring"]
    const out: Piece[] = []
    let i = 0
    while (out.length < 34 && i < 400) {
        i++
        const x = 4 + rnd() * 92, y = 5 + rnd() * 90
        if (Math.abs(x - 50) < 17 && Math.abs(y - 50) < 24) continue
        if (out.some((p) => Math.hypot((p.x - x) * 1.6, p.y - y) < 10)) continue
        const n = out.length
        out.push({ x, y, r: Math.round(rnd() * 80 - 40), s: 1.1 + rnd() * 0.6, d: 1.0 + rnd() * 0.7, kind: kinds[n % kinds.length], c: COLORS[n % COLORS.length] })
    }
    // spread the doodles evenly around the middle: every 4th piece by angle
    const byAngle = [...out].sort((p, q) => Math.atan2(p.y - 50, p.x - 50) - Math.atan2(q.y - 50, q.x - 50))
    byAngle.forEach((p, k) => { if (k % 4 === 1) p.kind = k % 8 === 1 ? "cg" : "doodle" })
    return out
}

function Shape({ p, i }: { p: Piece; i: number }) {
    const sw = 2.2
    if (p.kind === "doodle") return <img src={DOODLES[i % DOODLES.length]} alt="" style={{ width: 58 * p.s, height: "auto" }} />
    if (p.kind === "cg") return <span style={{ display: "block", width: 64 * p.s, aspectRatio: "864 / 540", background: p.c, WebkitMask: `url(${cgMark}) center / contain no-repeat`, mask: `url(${cgMark}) center / contain no-repeat` }} />
    const z = 30 * p.s
    return (
        <svg width={z} height={z} viewBox="0 0 30 30" style={{ overflow: "visible" }}>
            {p.kind === "square" && <rect x="5" y="5" width="20" height="20" rx="3" fill={p.c} stroke={INK} strokeWidth={sw} />}
            {p.kind === "tri" && <path d="M15 4 L27 25 H3 Z" fill={p.c} stroke={INK} strokeWidth={sw} strokeLinejoin="round" />}
            {p.kind === "dot" && <circle cx="15" cy="15" r="10" fill={p.c} stroke={INK} strokeWidth={sw} />}
            {p.kind === "ring" && <circle cx="15" cy="15" r="9" fill="#fff" stroke={INK} strokeWidth={sw} />}
            {p.kind === "bar" && <rect x="2" y="11" width="26" height="8" rx="4" fill={p.c} stroke={INK} strokeWidth={sw} />}
            {p.kind === "squiggle" && <path d="M2 18 Q 8 6, 15 15 T 28 12" fill="none" stroke={INK} strokeWidth="3.2" strokeLinecap="round" />}
        </svg>
    )
}

/** Whether the opening animation will play on this page load. */
export function introWillPlay() {
    try {
        if (typeof window === "undefined") return false
        if (window.location.pathname !== "/") return false
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false
        return true
    } catch (e) { return false }
}

export default function Intro({ onReveal }: { onReveal?: () => void }) {
    const [state, setState] = React.useState<"off" | "play" | "close">(() => (introWillPlay() ? "play" : "off"))
    React.useEffect(() => {
        if (state !== "close") return
        const t = window.setTimeout(() => onReveal?.(), 60)
        return () => clearTimeout(t)
    }, [state])
    const list = React.useMemo(pieces, [])

    React.useEffect(() => {
        if (state === "off") return
        document.documentElement.style.overflow = "hidden"
        const t1 = window.setTimeout(() => setState("close"), state === "play" ? 3000 : 0)
        return () => { clearTimeout(t1) }
    }, [state === "off"])
    React.useEffect(() => {
        if (state !== "close") return
        const t = window.setTimeout(() => { setState("off"); document.documentElement.style.overflow = "" }, 720)
        return () => clearTimeout(t)
    }, [state])

    if (state === "off") return null
    return (
        <div className={"splash" + (state === "close" ? " is-closing" : "")} onClick={() => setState("close")} role="presentation">
            <div className="splash__confetti" aria-hidden="true">
                {list.map((p, i) => (
                    <span key={i} className="splash__piece" style={{ left: p.x + "%", top: p.y + "%", ["--r" as string]: p.r + "deg", animationDelay: p.d + "s" }}>
                        <Shape p={p} i={i} />
                    </span>
                ))}
            </div>
            <div className="splash__center">
                <p className="splash__name"><span>UX Designer</span>Ingrid Jiang</p>
                <div className="splash__circle">
                    <svg viewBox="0 0 100 100" aria-hidden="true">
                        <circle className="splash__track" cx="50" cy="50" r="48" />
                        <circle className="splash__progress" cx="50" cy="50" r="48" pathLength="100" />
                    </svg>
                    <img src={img("2WWwH9GJq36AppgArpaTinwZP5Q.jpg")} alt="" />
                </div>
            </div>
        </div>
    )
}
