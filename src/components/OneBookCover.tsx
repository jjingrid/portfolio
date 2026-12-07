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

const side = (n: number) => "/assets/booking/step-" + n + "-after.webp"

export default function OneBookCover({ poster = false }: { poster?: boolean }) {
    const ref = React.useRef<HTMLDivElement>(null)
    const [on, setOn] = React.useState(false)
    React.useEffect(() => {
        const io = new IntersectionObserver(([e]) => setOn(e.isIntersecting), { threshold: 0.4 })
        if (ref.current) io.observe(ref.current)
        return () => io.disconnect()
    }, [])
    return (
        <div ref={ref} className={"work-row__cover work-row__cover--onebook" + (poster ? " obc--poster" : "")} role="img" aria-label="OneBook: picking the hours you’re free">
            {poster && <p className="obc__line">Start with<br />when.</p>}
            <div className="obc__row">
                {[1, 2].map((n) => <img key={n} className="obc__flat" src={side(n)} alt="" width={402} height={874} loading="lazy" />)}
                <div className="obc__phone"><Phone item={FREE_TIME} on={on} alt="" /></div>
                {[4, 7].map((n) => <img key={n} className="obc__flat" src={side(n)} alt="" width={402} height={874} loading="lazy" />)}
            </div>
        </div>
    )
}
