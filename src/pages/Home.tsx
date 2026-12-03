import * as React from "react"
import StatusLine from "../components/StatusLine"
import ScrollRoute from "../components/ScrollRoute"
import ProjectList from "../components/ProjectList"
import { Coords, HomeFooter, SiteBar } from "../components/Site"
import { img } from "../lib/site"

const CURRENTLY = [
    "seeking a Summer & Fall 2027 UX co-op | designing a booking app | coding custom interactions in TypeScript | interviewing people about their calendars",
    "on my third cold brew | collecting McDonald's Home Alone socks (skipping the burger, just the socks) | wrapping holiday gifts",
    "Tumbler on Spotify | humming Tumbler",
]

const rise = (delay: number, y: number) => ({ animationDelay: delay + "s", "--rise": y + "px" }) as React.CSSProperties

export default function Home() {
    const portrait = React.useRef<HTMLSpanElement>(null)
    const intro = React.useRef<HTMLDivElement>(null)
    const selectedTitle = React.useRef<HTMLHeadingElement>(null)

    return (
        <>
            <div className="home-first">
                <SiteBar />
                <section className="intro" id="top">
                    <div ref={intro} className="intro__middle rise" style={rise(0.2, 16)}>
                        <div className="intro__left rise" style={rise(0.1, 24)}>
                            <h1 className="intro__name">
                                <span style={{ display: "block" }}>Yuezhou (Ingrid)</span>
                                <span className="intro__jiang">
                                    Jiang
                                    <span ref={portrait} className="intro__photo-wrap">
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
                            <StatusLine label="Currently:" parts={CURRENTLY} fontSize={15} align="left" color="#2a2723" labelColor="#8a867f" accent="#C2456E" typeSpeed={45} holdSeconds={3} />
                        </div>
                    </div>
                </section>
            </div>

            <section className="selected" id="work">
                <div className="selected__route">
                    <ScrollRoute portrait={portrait} intro={intro} title={selectedTitle} />
                </div>
                <div className="selected__inner">
                    <h2 ref={selectedTitle} className="selected__title">Selected work</h2>
                    <ProjectList heading="h3" selectedOnly />
                    <a className="link selected__all" href="/work">See all work</a>
                </div>
            </section>

            <HomeFooter />
            <Coords />
        </>
    )
}
