import * as React from "react"
import { BackToTop as PixelBackToTop } from "./Site"

/** The pixel back-to-top square, fixed to the corner so it follows you down every page. */
export default function BackToTop() {
    const [show, setShow] = React.useState(false)
    const [lift, setLift] = React.useState(false)
    React.useEffect(() => {
        const on = () => {
            setShow(window.scrollY > 600)
            // at the very bottom, float above the footer instead of covering it
            setLift(window.innerHeight + window.scrollY > document.documentElement.scrollHeight - 90)
        }
        on()
        window.addEventListener("scroll", on, { passive: true })
        return () => window.removeEventListener("scroll", on)
    }, [])
    return (
        <div className={"btt" + (show ? " is-on" : "") + (lift ? " is-lifted" : "")} aria-hidden={!show}>
            <PixelBackToTop tabIndex={show ? 0 : -1} />
        </div>
    )
}
