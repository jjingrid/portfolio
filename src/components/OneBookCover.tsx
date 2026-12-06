import * as React from "react"
import { Phone, type KeyScreen } from "./KeyScreens"

/** OneBook card cover: one phone on a soft purple ground, playing the free-time pick (Thu, 5 pm, 8 pm) while in view. */
const anim = (name: string) => "/assets/booking/anim-" + name + ".webp"
const FREE_TIME: KeyScreen = {
    label: "", title: "Say when you’re free", text: "",
    frames: [
        { src: anim("free-0"), taps: [[50, 30]] },
        { src: anim("free-1"), taps: [[85, 63.8], [50.1, 76.4]] },
        { src: "/assets/booking/step-3-after.webp" },
    ],
}

export default function OneBookCover() {
    const ref = React.useRef<HTMLDivElement>(null)
    const [on, setOn] = React.useState(false)
    React.useEffect(() => {
        const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.4 })
        if (ref.current) io.observe(ref.current)
        return () => io.disconnect()
    }, [])
    return (
        <div ref={ref} className="work-row__cover work-row__cover--onebook" role="img" aria-label="OneBook: picking the hours you’re free">
            <div className="obc__phone"><Phone item={FREE_TIME} on={on} alt="" /></div>
        </div>
    )
}
