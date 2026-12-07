import * as React from "react"

/**
 * Key screens, one at a time, played like the prototype: a finger taps, the screen changes.
 * Each phone sits next to its explanation and plays as its section scrolls into view.
 * Each frame is a screen state; `taps` ([x %, y %] on that screen) happen in order before the next frame.
 */
export type KeyFrame = { src: string; taps?: [number, number][] }
export type KeyScreen = { label: string; title: string; text: string; frames: KeyFrame[] }

const HOLD = 900, TAP_GAP = 650, AFTER_TAP = 380, END_HOLD = 2600

/** how long one play-through of a screen takes, in ms */
function runLength(item: KeyScreen) {
    let t = HOLD
    item.frames.slice(0, -1).forEach((f) => { t += Math.max(0, (f.taps?.length ?? 0) - 1) * TAP_GAP + AFTER_TAP + HOLD })
    return t + END_HOLD - HOLD
}

/** frame index and current tap, looping while `on` */
function usePlayback(item: KeyScreen, on: boolean) {
    // before (and between) plays, show the first state: nothing picked yet
    const [frame, setFrame] = React.useState(0)
    const [tap, setTap] = React.useState<{ x: number; y: number; k: number } | null>(null)
    React.useEffect(() => {
        if (!on) { setFrame(0); setTap(null); return }
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) { setFrame(item.frames.length - 1); return }
        const timers: number[] = []
        let k = 0
        const run = () => {
            setFrame(0); setTap(null)
            let t = HOLD
            item.frames.forEach((f, i) => {
                if (i === item.frames.length - 1) return
                ;(f.taps ?? []).forEach(([x, y], j) => {
                    timers.push(window.setTimeout(() => setTap({ x, y, k: ++k }), t))
                    if (j < (f.taps?.length ?? 0) - 1) t += TAP_GAP
                })
                t += AFTER_TAP
                timers.push(window.setTimeout(() => setFrame(i + 1), t))
                t += HOLD
            })
            timers.push(window.setTimeout(run, t + END_HOLD - HOLD))
        }
        run()
        return () => timers.forEach(clearTimeout)
    }, [on])
    return { frame, tap }
}

export function Phone({ item, on, alt }: { item: KeyScreen; on: boolean; alt: string }) {
    const { frame, tap } = usePlayback(item, on)
    return (
        <div className="ks__layer">
            {item.frames.map((f, i) => (
                <img key={f.src} className={"ks__frame" + (i === frame ? " is-shown" : "")} src={f.src} alt={i === item.frames.length - 1 ? alt : ""} width={402} height={874} loading="lazy" />
            ))}
            {tap && <span className="ks__tap" key={tap.k} style={{ left: tap.x + "%", top: tap.y + "%" }} />}
        </div>
    )
}

export default function KeyScreens({ items }: { items: KeyScreen[] }) {
    const [active, setActive] = React.useState<number[]>([])
    const refs = React.useRef<(HTMLElement | null)[]>([])
    React.useEffect(() => {
        const io = new IntersectionObserver((entries) => {
            setActive((previous) => {
                const visible = new Set(previous)
                for (const entry of entries) {
                    const index = Number((entry.target as HTMLElement).dataset.i)
                    if (entry.isIntersecting) visible.add(index)
                    else visible.delete(index)
                }
                return [...visible]
            })
        }, { rootMargin: "-15% 0px -15% 0px" })
        refs.current.forEach((el) => el && io.observe(el))
        return () => io.disconnect()
    }, [])
    // when several phones are on screen, they take turns instead of playing at once
    const visible = [...active].sort((a, b) => a - b)
    const [turn, setTurn] = React.useState(0)
    const playing = visible.length ? visible[turn % visible.length] : -1
    React.useEffect(() => {
        if (playing < 0 || visible.length < 2) return
        const timer = window.setTimeout(() => setTurn((x) => x + 1), runLength(items[playing]) - 60)
        return () => clearTimeout(timer)
    }, [playing, turn, visible.join()])
    return (
        <div className="ks">
            {items.map((item, i) => (
                <section className="ks__step" data-i={i} ref={(el) => { refs.current[i] = el }} key={item.title}>
                    <div className="ks__copy">
                        <p className="t-meta"><span className="ks__n">{i + 1}</span>{item.label}</p>
                        <h3 className="t-section">{item.title}</h3>
                        <p className="t-body">{item.text}</p>
                    </div>
                    <div className="ks__phone"><Phone item={item} on={i === playing} alt={item.label + " screen"} /></div>
                </section>
            ))}
        </div>
    )
}
