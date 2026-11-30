/**
 * One or two phone screens with numbered spots on them and matching notes either side.
 * Each note sits at `top` (% of the phone height) in its side column; its dot sits at `dot`
 * ([x %, y %]) on the phone it belongs to. On narrow screens the notes stack under the phones.
 */

export type Note = { side: "left" | "right"; phone: number; top: number; dot: [number, number]; title: string; text: string }

export default function AnnotatedScreens({ screens, notes, alt }: { screens: string[]; notes: Note[]; alt: string[] }) {
    return (
        <div className={"anno" + (screens.length > 1 ? " anno--two" : "")}>
            {(["left", "right"] as const).map((side) => (
                <div className={"anno__side anno__side--" + side} key={side}>
                    {notes.map((n, i) => n.side === side && (
                        <div className="anno__note" style={{ top: n.top + "%", order: i + 2 }} key={n.title}>
                            <p className="anno__title"><span className="anno__badge">{i + 1}</span>{n.title}</p>
                            <p className="anno__text">{n.text}</p>
                        </div>
                    ))}
                </div>
            ))}
            <div className="anno__phones">
                {screens.map((src, p) => (
                    <div className="anno__phone" key={src}>
                        <img src={src} alt={alt[p]} width={560} height={1149} loading="lazy" />
                        {notes.map((n, i) => n.phone === p && (
                            <span className="anno__badge anno__dot" style={{ left: n.dot[0] + "%", top: n.dot[1] + "%" }} key={i}>{i + 1}</span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    )
}
