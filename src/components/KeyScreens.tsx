import * as React from "react"

/**
 * Key screens, one at a time. On wide screens the phone stays put while the text scrolls past,
 * and each block swaps in its screen, draws a highlight around the part it talks about and taps it.
 * On narrow screens every block carries its own phone and animates when it scrolls into view.
 * box = [left, top, width, height] and tap = [x, y], all in % of the screen image.
 */
export type KeyScreen = { src: string; label: string; title: string; text: string; box: [number, number, number, number]; tap: [number, number] }

function Phone({ item, on, alt }: { item: KeyScreen; on: boolean; alt: string }) {
    const [l, t, w, h] = item.box
    return (
        <div className={"ks__layer" + (on ? " is-on" : "")}>
            <img src={item.src} alt={alt} width={402} height={874} loading="lazy" />
            <span className="ks__box" style={{ left: l + "%", top: t + "%", width: w + "%", height: h + "%" }} />
            <span className="ks__tap" style={{ left: item.tap[0] + "%", top: item.tap[1] + "%" }} />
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
