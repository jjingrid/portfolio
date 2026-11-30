import * as React from "react"

/**
 * A little carousel of phones: three on show (left, centre, right). Every few seconds they all
 * move one place to the left: right slides into the middle, the middle steps back to the left,
 * the left one slips away, and the next screen comes in on the right. Plays the screens in order.
 */
export default function PhoneTrio({ screens, seconds = 2.6, label }: { screens: string[]; seconds?: number; label: string }) {
    const [step, setStep] = React.useState(0)
    const ref = React.useRef<HTMLDivElement>(null)
    const n = screens.length

    React.useEffect(() => {
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
        let visible = true
        const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
        if (ref.current) io.observe(ref.current)
        const timer = window.setInterval(() => { if (visible && !document.hidden) setStep((s) => s + 1) }, seconds * 1000)
        return () => { clearInterval(timer); io.disconnect() }
    }, [seconds])

    // where each phone sits relative to the centre one
    const place = (j: number) => {
        const d = (((j - step) % n) + n) % n // 0 = centre, 1 = right, n-1 = left
        if (d === 0) return "centre"
        if (d === 1) return "right"
        if (d === n - 1) return "left"
        if (d === 2) return "next" // waiting off to the right
        return "gone" // just left, or further back
    }

    return (
        <div ref={ref} className="phone-trio" role="img" aria-label={label}>
            {screens.map((src, j) => (
                <img key={src} src={src} alt="" draggable={false} className={"phone-trio__phone is-" + place(j)} />
            ))}
        </div>
    )
}
