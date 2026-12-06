import * as React from "react"

/**
 * Key screens, one at a time, played like the prototype: a finger taps, the screen changes.
 * On wide screens the phone stays put while the text scrolls past; each block plays its own taps.
 * On narrow screens every block carries its own phone and plays when it scrolls into view.
 * Each frame is a screen state; `taps` ([x %, y %] on that screen) happen in order before the next frame.
 */
export type KeyFrame = { src: string; taps?: [number, number][] }
export type KeyScreen = { label: string; title: string; text: string; frames: KeyFrame[] }

const HOLD = 900, TAP_GAP = 650, AFTER_TAP = 380, END_HOLD = 2600

/** frame index and current tap, looping while `on` */
function usePlayback(item: KeyScreen, on: boolean) {
    const [frame, setFrame] = React.useState(on ? 0 : item.frames.length - 1)
    const [tap, setTap] = React.useState<{ x: number; y: number; k: number } | null>(null)
    React.useEffect(() => {
        if (!on) { setFrame(item.frames.length - 1); setTap(null); return }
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

function Phone({ item, on, alt }: { item: KeyScreen; on: boolean; alt: string }) {
    const { frame, tap } = usePlayback(item, on)
    return (
        <div className={"ks__layer" + (on ? " is-on" : "")}>
            {item.frames.map((f, i) => (
                <img key={f.src} className={"ks__frame" + (i === frame ? " is-shown" : "")} src={f.src} alt={i === item.frames.length - 1 ? alt : ""} width={402} height={874} loading="lazy" />
            ))}
            {tap && <span className="ks__tap" key={tap.k} style={{ left: tap.x + "%", top: tap.y + "%" }} />}
        </div>
    )
}

export default function KeyScreens({ items }: { items: KeyScreen[] }) {
    const [active, setActive] = React.useState(0)
    const refs = React.useRef<(HTMLDivElement | null)[]>([])
    React.useEffect(() => {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => { if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i)) })
        }, { rootMargin: "-45% 0px -45% 0px" })
        refs.current.forEach((el) => el && io.observe(el))
        return () => io.disconnect()
    }, [])
    return (
        <div className="ks">
            <div className="ks__steps">
                {items.map((item, i) => (
                    <div className={"ks__step" + (i === active ? " is-active" : "")} data-i={i} ref={(el) => { refs.current[i] = el }} key={item.title}>
                        <p className="t-meta"><span className="ks__n">{i + 1}</span>{item.label}</p>
                        <h3 className="t-section">{item.title}</h3>
                        <p className="t-body">{item.text}</p>
                        <div className="ks__phone ks__phone--inline"><Phone item={item} on={i === active} alt={item.label + " screen"} /></div>
                    </div>
                ))}
            </div>
            <div className="ks__stage" aria-hidden="true">
                <div className="ks__phone">
                    {items.map((item, i) => <Phone item={item} on={i === active} alt="" key={item.title} />)}
                </div>
            </div>
        </div>
    )
}
