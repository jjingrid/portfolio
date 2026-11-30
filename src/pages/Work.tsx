import * as React from "react"
import BookingPreview from "../components/BookingPreview"
import { BackLink, MenuButton } from "../components/Site"
import { img } from "../lib/site"

type Project = { href: string; title: string; meta: string; desc: string; tags: string[]; cover: React.ReactNode }

const PROJECTS: Project[] = [
    {
        href: "/work/booking-me",
        title: "Booking Me",
        meta: "UX research & design · INF 1611 · 2026",
        desc: "A booking flow that starts with your free time, not the provider’s calendar.",
        tags: ["UX research", "Interviews", "Prototype"],
        cover: <div className="wp-card__preview"><BookingPreview speed={0.75} accent="#C2456E" label="" /></div>,
    },
    {
        href: "/work/aftertaste",
        title: "Aftertaste",
        meta: "Product design · Rekindle Designathon · 2nd place",
        desc: "Find a taste of home through other people’s food memories.",
        tags: ["UX research", "UI design"],
        cover: <img src="/assets/aftertaste/screens-1.jpg" alt="Aftertaste app screens" loading="lazy" />,
    },
    {
        href: "/work/common-ground",
        title: "Common Ground",
        meta: "Brand identity · DesignJam · 1st place",
        desc: "A full café brand identity, built in 7.5 hours.",
        tags: ["Branding", "Visual identity", "Web"],
        cover: <img src={img("k1o3XsQC9q7br0WiUQaWNQLgIs.jpg")} alt="Common Ground café storefront" loading="lazy" />,
    },
    {
        href: "/work/twin-paths-of-fate",
        title: "Twin Paths of Fate",
        meta: "Game & visual design · CCT419",
        desc: "A board game I designed every visual for, refined over 6 playtests.",
        tags: ["Visual design", "Playtesting"],
        cover: <img src={img("8mGLnw5ciliqR5nMeeomAsdY8jM.png")} alt="Twin Paths of Fate box and game board" loading="lazy" />,
    },
]

export default function Work() {
    return (
        <main className="wp">
            <header className="site-bar" style={{ position: "relative", zIndex: 2 }}>
                <BackLink to="/" />
                <MenuButton />
            </header>
            <div className="wp__body">
                <h1 className="work-page__title wp__title">All work</h1>
                <div className="wp__grid">
                    {PROJECTS.map((p) => (
                        <a className="wp-card" href={p.href} key={p.href}>
                            <div className="wp-card__cover">{p.cover}</div>
                            <p className="t-meta wp-card__meta">{p.meta}</p>
                            <h2 className="work-row__title">{p.title}</h2>
                            <p className="work-row__desc">{p.desc}</p>
                            <div className="tags">{p.tags.map((t) => <span className="tag" key={t}>{t}</span>)}</div>
                        </a>
                    ))}
                </div>
            </div>
        </main>
    )
}
