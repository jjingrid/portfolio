import * as React from "react"

type RouteProps = {
    portrait: React.RefObject<HTMLSpanElement>
    intro: React.RefObject<HTMLDivElement>
    title: React.RefObject<HTMLHeadingElement>
}

export default function ScrollRoute({ portrait, intro, title }: RouteProps) {
    const ref = React.useRef<HTMLDivElement>(null)
    const maskId = React.useId()
    const [layout, setLayout] = React.useState<{ x: number; y: number; endX: number; endY: number; width: number }>()
    const [progress, setProgress] = React.useState(0)

    React.useEffect(() => {
        const route = ref.current
        const photo = portrait.current
        const bio = intro.current
        const heading = title.current
        if (!route || !photo || !bio || !heading) return

        let frame = 0
        let shown = 0
        let goal = 0
        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
        const tick = () => {
            const delta = goal - shown
            shown = reducedMotion.matches || Math.abs(delta) < 0.002 ? goal : shown + delta * 0.1
            setProgress(shown)
            frame = shown === goal ? 0 : requestAnimationFrame(tick)
        }
        const updateProgress = () => {
            const end = heading.getBoundingClientRect().top + window.scrollY - window.innerHeight * 0.75
            goal = Math.min(1, Math.max(0, window.scrollY) / Math.max(1, end))
            if (!frame) frame = requestAnimationFrame(tick)
        }
        const measure = () => {
            const bounds = route.getBoundingClientRect()
            const photoBounds = photo.getBoundingClientRect()
            const headingBounds = heading.getBoundingClientRect()
            // When the intro stacks, keep the route below the bio so it never crosses text.
            const start = getComputedStyle(bio).flexDirection === "column"
                ? bio.getBoundingClientRect().bottom
                : photoBounds.bottom
            setLayout({
                x: photoBounds.left + photoBounds.width / 2 - bounds.left,
                y: start + 16 - bounds.top,
                endX: headingBounds.right - bounds.left + 24,
                endY: headingBounds.top + headingBounds.height / 2 - bounds.top,
                width: bounds.width,
            })
            updateProgress()
        }

        const observer = new ResizeObserver(measure)
        for (const element of [route, photo, bio, heading]) observer.observe(element)
        // The intro translates into place without changing its layout dimensions.
        bio.addEventListener("animationend", measure)
        window.addEventListener("resize", measure)
        window.addEventListener("scroll", updateProgress, { passive: true })
        measure()
        return () => {
            observer.disconnect()
            bio.removeEventListener("animationend", measure)
            window.removeEventListener("resize", measure)
            window.removeEventListener("scroll", updateProgress)
            cancelAnimationFrame(frame)
        }
    }, [portrait, intro, title])

    if (!layout || progress === 0) return <div ref={ref} className="scroll-route" aria-hidden="true" />

    const { x, y, endX, endY, width } = layout
    const bendX = Math.min(width - 10, Math.max(x, endX) + 56)
    const length = endY - y
    const path = `M ${x} ${y} C ${x} ${y + length * 0.55}, ${bendX} ${endY}, ${endX} ${endY}`
    return (
        <div ref={ref} className="scroll-route" aria-hidden="true">
            <svg width="100%" height="100%">
                <defs>
                    <mask id={maskId} maskUnits="userSpaceOnUse" x={-12} y={y - 12} width={width + 24} height={length + 24}>
                        <path d={path} pathLength={1} fill="none" stroke="#fff" strokeWidth={10} strokeDasharray="1 1" strokeDashoffset={1 - progress} />
                    </mask>
                </defs>
                <path d={path} fill="none" stroke="#1a1814" strokeWidth={1.4} strokeDasharray="5 7" strokeLinecap="round" mask={`url(#${maskId})`} />
                {progress > 0.985 && <circle cx={endX} cy={endY} r={4.5} fill="var(--pink)" />}
            </svg>
        </div>
    )
}
