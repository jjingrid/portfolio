import StatusLine from "../components/StatusLine"
import ScrollRoute from "../components/ScrollRoute"
import ProjectList from "../components/ProjectList"
import { Coords } from "../components/Site"
import { img } from "../lib/site"

const CURRENTLY = [
    "seeking a Summer & Fall 2027 UX co-op | working on a board game I designed | wishing you happy holidays | getting ready for 2027, happy new year! | coding custom interactions in TypeScript",
    "on my third cold brew | collecting McDonald's Home Alone socks (skipping the burger, just the socks) | wrapping holiday gifts",
    "a holiday playlist on Spotify | humming holiday songs",
]

export default function Home() {
    return (
        <main>
            <section className="intro" id="top">
                <div className="intro__middle">
                    <div className="intro__left">
                        <h1 className="intro__name">
                            <span style={{ display: "block" }}>Yuezhou (Ingrid)</span>
                            <span className="intro__jiang">
                                Jiang
                                <span className="intro__photo-wrap">
                                    <a className="intro__photo" href="/about" aria-label="About me">
                                        <img src={img("2WWwH9GJq36AppgArpaTinwZP5Q.jpg")} alt="Yuezhou (Ingrid) Jiang" />
                                    </a>
                                    <span className="bubble bubble--1">Seeking Summer &amp; Fall 2027 Co-op opportunity</span>
                                    <span className="bubble bubble--2">click me!</span>
                                </span>
                            </span>
                        </h1>
                    </div>
                    <div className="intro__right">
                        <p className="intro__sub">UX Design &amp; Research · Branding &amp; Content Creation</p>
                        <StatusLine label="Currently:" parts={CURRENTLY} fontSize={15} align="left" color="#2a2723" labelColor="#6e6a62" accent="#C2456E" typeSpeed={45} holdSeconds={3} />
                    </div>
                </div>
            </section>

            <section className="selected" id="work">
                <div className="selected__route">
                    <ScrollRoute color="#1a1814" target="Selected" accent="#C2456E" fromTop fromEdge startX={30} endInset={319} />
                </div>
                <div className="selected__inner">
                    <h2 className="selected__title">Selected work</h2>
                    <ProjectList heading="h3" selectedOnly />
                    <a className="link selected__all" href="/work">See all work</a>
                </div>
            </section>

            <Coords />
        </main>
    )
}
