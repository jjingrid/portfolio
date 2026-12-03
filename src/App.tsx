import * as React from "react"
import { usePath } from "./lib/router"
import Home from "./pages/Home"
import Work from "./pages/Work"
import Play from "./pages/Play"
import About from "./pages/About"
import CommonGround from "./pages/CommonGround"
import TwinPaths from "./pages/TwinPaths"
import BookingMe from "./pages/BookingMe"
import Aftertaste from "./pages/Aftertaste"
import { SiteBar, SiteFooter } from "./components/Site"
import BackToTop from "./components/BackToTop"
import Intro, { introWillPlay } from "./components/Intro"

const NAME = "Ingrid Jiang"
const ROUTES: Record<string, { page: () => React.ReactElement; title: string }> = {
    "/": { page: Home, title: NAME },
    "/work": { page: Work, title: "Work" },
    "/play": { page: Play, title: "Play" },
    "/about": { page: About, title: "About" },
    "/work/common-ground": { page: CommonGround, title: "Common Ground" },
    "/work/twin-paths-of-fate": { page: TwinPaths, title: "Twin Paths of Fate" },
    "/work/booking-me": { page: BookingMe, title: "Booking Me" },
    "/work/aftertaste": { page: Aftertaste, title: "Aftertaste" },
}

function NotFound() {
    return (
        <main className="work-page">
            <div className="work-page__body" style={{ paddingTop: 120 }}>
                <p className="t-meta">404</p>
                <h1 className="t-section">This page doesn’t exist.</h1>
                <a className="link t-nav" href="/">Go home</a>
            </div>
        </main>
    )
}

export default function App() {
    const path = usePath()
    const route = ROUTES[path]
    React.useEffect(() => { document.title = route ? route.title : "Not found" }, [route])
    const Page = route ? route.page : NotFound
    // while the opening animation plays, hold the page back so its own animations start after it
    const [ready, setReady] = React.useState(() => !introWillPlay())
    // key: every page starts fresh (state, animations) like a real page load
    return (
        <>
            {ready && (
                <React.Fragment key={path}>
                    {path !== "/" && <SiteBar caseStudy={Boolean(route && path.startsWith("/work/"))} />}
                    <Page />
                    <SiteFooter />
                </React.Fragment>
            )}
            <BackToTop />
            <Intro onReveal={() => setReady(true)} />
        </>
    )
}
