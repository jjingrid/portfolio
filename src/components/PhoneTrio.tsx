import * as React from "react"

/**
 * A 3D carousel of phones: the centre one faces you, the ones either side turn away.
 * Every few seconds everything steps one place to the left, playing the screens in order.
 */
export default function PhoneTrio({ screens, seconds = 2.6, label, ratio = [560, 1149] }: { screens: string[]; seconds?: number; label: string; ratio?: [number, number] }) {
    const [step, setStep] = React.useState(0)
    const ref = React.useRef<HTMLDivElement>(null)
    const n = screens.length

    React.useEffect(() => {
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
        let visible = true
        const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
        if (ref.current) io.observe(ref.current)
        // first move comes quickly so the page never looks frozen, then one step every few seconds
        let timer = 0
        const tick = () => { if (visible && !document.hidden) setStep((s) => s + 1); timer = window.setTimeout(tick, seconds * 1000) }
        timer = window.setTimeout(tick, 900)
        return () => { clearTimeout(timer); io.disconnect() }
    }, [seconds])

    // where each phone sits relative to the centre one
    const place = (j: number) => {
        const d = (((j - step) % n) + n) % n // 0 = centre, 1 = right, n-1 = left
        if (d === 0) return "centre"
        if (d === 1) return "right"
        if (d === n - 1) return "left"
        if (d === 2) return "next" // waiting off to the right
        return "gone"
    }

    return (
        <div ref={ref} className="phone-trio" role="img" aria-label={label}>
            {screens.map((src, j) => (
                <img key={src} src={src} alt="" width={ratio[0]} height={ratio[1]} style={{ aspectRatio: ratio[0] + " / " + ratio[1] }} draggable={false} className={"phone-trio__phone is-" + place(j)} />
            ))}
        </div>
    )
}
