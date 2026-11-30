import * as React from "react"
import { BackToTop as PixelBackToTop } from "./Site"

/** The pixel back-to-top square, fixed to the corner so it follows you down every page. */
export default function BackToTop() {
    const [show, setShow] = React.useState(false)
    React.useEffect(() => {
        const on = () => setShow(window.scrollY > 600)
        on()
        window.addEventListener("scroll", on, { passive: true })
        return () => window.removeEventListener("scroll", on)
    }, [])
    return (
        <div className={"btt" + (show ? " is-on" : "")} aria-hidden={!show}>
            <PixelBackToTop />
        </div>
    )
}
