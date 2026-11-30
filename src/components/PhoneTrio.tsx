import * as React from "react"

/**
 * Three phones (left, centre, right). Every few seconds the screens move along by one,
 * so the whole flow plays in order: 1 2 3 → 2 3 4 → … → 8 1 2.
 */
export default function PhoneTrio({ screens, seconds = 2.6, label }: { screens: string[]; seconds?: number; label: string }) {
    const [step, setStep] = React.useState(0)
    const ref = React.useRef<HTMLDivElement>(null)

    React.useEffect(() => {
        if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return
        let timer = 0
        let visible = true
        const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting })
        if (ref.current) io.observe(ref.current)
        timer = window.setInterval(() => { if (visible && !document.hidden) setStep((s) => (s + 1) % screens.length) }, seconds * 1000)
        return () => { clearInterval(timer); io.disconnect() }
    }, [screens.length, seconds])

    const slots = ["left", "centre", "right"]
    return (
        <div ref={ref} className="phone-trio" role="img" aria-label={label}>
            {slots.map((slot, i) => (
                <div key={slot} className={"phone-trio__slot phone-trio__slot--" + slot}>
                    {screens.map((src, j) => (
                        <img
                            key={src}
                            src={src}
                            alt=""
                            draggable={false}
                            className={(step + i) % screens.length === j ? "is-on" : (step + i - 1 + screens.length) % screens.length === j ? "is-prev" : undefined}
                        />
                    ))}
                </div>
            ))}
        </div>
    )
}
