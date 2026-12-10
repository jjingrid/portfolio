import * as React from "react"
import { img } from "../lib/site"

/**
 * Opening animation, every time the homepage is loaded or refreshed: a ring traces around my photo as it appears, my name rises,
 * hand-drawn confetti (colored-pencil stars, hearts, flowers and NCTzen notes) bursts around it,
 * then the whole thing closes into the page. It plays once per visit, and a click, key or scroll skips it.
 */
// colored-pencil palette
const COLORS = ["#e05aa8", "#4a7bd8", "#3fae7a", "#f0b81c", "#b98ae6", "#f08bb3"]
const MOBILE_SPLASH = "(max-width: 760px)"

type Piece = { x: number; y: number; r: number; s: number; d: number; kind: string; c: string }

function pieces(): Piece[] {
    // deterministic scatter that keeps the middle clear for the photo and name
    let seed = 7
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647)
    const kinds = ["sparkle", "star", "burst", "heart", "spiky", "sparkle", "flower", "star", "burst", "sparkle", "heart", "spiky"]
    const out: Piece[] = []
    let i = 0
    while (out.length < 38 && i < 500) {
        i++
        const x = 4 + rnd() * 92, y = 5 + rnd() * 90
        if (Math.abs(x - 50) < 17 && Math.abs(y - 50) < 24) continue
        if (out.some((p) => Math.hypot((p.x - x) * 1.6, p.y - y) < 9)) continue
        const n = out.length
        out.push({ x, y, r: Math.round(rnd() * 70 - 35), s: 0.8 + rnd() * 0.9, d: 0.62 + rnd() * 0.6, kind: kinds[n % kinds.length], c: COLORS[n % COLORS.length] })
    }
    // Keep the two NCTzen notes in their original positions.
    const byAngle = [...out].sort((p, q) => Math.atan2(p.y - 50, p.x - 50) - Math.atan2(q.y - 50, q.x - 50))
    for (const index of [5, 23]) {
        const piece = byAngle[index]
        if (piece) piece.kind = "tag"
    }
    return out
}

function Shape({ p }: { p: Piece }) {
    if (p.kind === "tag") return <span className="splash__tag" style={{ color: p.c }}>NCTzen ♡</span>
    const z = 34 * p.s
    const st = { fill: "none", stroke: p.c, strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
    return (
        <svg width={z} height={z} viewBox="0 0 30 30" style={{ overflow: "visible" }} filter="url(#pencil)">
            {p.kind === "sparkle" && <path {...st} d="M15 2 Q16 13 28 15 Q16 16.5 15 28 Q13.5 16.5 2 15 Q14 13.5 15 2 Z" />}
            {p.kind === "star" && <path {...st} d="M15 3 L18.5 11.5 L27 12 L20.5 17.5 L23 26.5 L15 21.5 L7 26.5 L9.5 17.5 L3 12 L11.5 11.5 L15.6 4.2" />}
            {p.kind === "burst" && <g {...st}><path d="M15 4 V26" /><path d="M5 9 L25 21" /><path d="M5 21 L25 9" /><path d="M9 4.5 L21 25.5" opacity=".7" /></g>}
            {p.kind === "spiky" && <path {...st} d="M15 2 L17 11 L26 5 L19.5 13.5 L29 16 L19.5 17.5 L24 26 L16 19.5 L13 28 L12.5 19 L4 24 L10 16.5 L1 13 L10.5 12 L6 4 L13.5 10.5 Z" />}
            {p.kind === "heart" && <path {...st} d="M15 25 C 6 18, 4 12, 8 8.5 C 11 6, 14 8, 15 11 C 16 8, 19 6, 22 8.5 C 26 12, 24 18, 15.5 24.6" />}
            {p.kind === "flower" && <g {...st}>{[0, 72, 144, 216, 288].map((a) => <ellipse key={a} cx="15" cy="8.5" rx="3.6" ry="5.5" transform={`rotate(${a} 15 15)`} />)}<circle cx="15" cy="15" r="2" fill={p.c} /></g>}
        </svg>
    )
}

/** Whether the opening animation will play on this page load. */
export function introWillPlay() {
    try {
        if (typeof window === "undefined") return false
        if (window.location.pathname !== "/") return false
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false
        if (window.sessionStorage.getItem("introSeen")) return false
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
    const tags = list.filter((piece) => piece.kind === "tag")

    React.useEffect(() => {
        if (state === "off") return
        document.documentElement.style.overflow = "hidden"
        try { window.sessionStorage.setItem("introSeen", "1") } catch (e) {}
        const duration = window.matchMedia(MOBILE_SPLASH).matches ? 1500 : 1900
        const t1 = window.setTimeout(() => setState("close"), duration)
        const skip = () => setState((now) => (now === "play" ? "close" : now))
        const events = ["pointerdown", "keydown", "wheel", "touchmove"]
        events.forEach((name) => window.addEventListener(name, skip, { passive: true }))
        return () => { clearTimeout(t1); events.forEach((name) => window.removeEventListener(name, skip)) }
    }, [state === "off"])
    React.useEffect(() => {
        if (state !== "close") return
        const duration = window.matchMedia(MOBILE_SPLASH).matches ? 320 : 520
        const t = window.setTimeout(() => { setState("off"); document.documentElement.style.overflow = "" }, duration)
        return () => clearTimeout(t)
    }, [state])

    if (state === "off") return null
    return (
        <div className={"splash" + (state === "close" ? " is-closing" : "")} aria-hidden="true">
            <svg className="splash__defs" aria-hidden="true" width="0" height="0">
                <filter id="pencil"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" /><feDisplacementMap in="SourceGraphic" scale="1.6" /></filter>
            </svg>
            <div className="splash__confetti" aria-hidden="true">
                {list.map((p, i) => (
                    <span key={i} className="splash__piece" data-near-tag={p.kind !== "tag" && tags.some((tag) => Math.abs(tag.y - p.y) < 7 && Math.abs(tag.x - p.x) < 24) ? "" : undefined} data-near-center={Math.abs(p.x - 50) < 28 && Math.abs(p.y - 50) < 18 ? "" : undefined} style={{ ["--x" as string]: p.x + "%", top: p.y + "%", ["--r" as string]: p.r + "deg", ["--delay" as string]: p.d + "s" }}>
                        <Shape p={p} />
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
            <p className="splash__skip">Click to skip</p>
        </div>
    )
}
