import * as React from "react"
import AboutDesk from "../components/AboutDesk"
import { SiteBar, SiteFooter } from "../components/Site"
import { img, LINKS } from "../lib/site"

export default function About() {
    return (
        <>
            <SiteBar back="/" />
            <main className="about">
                <div className="about__inner">
                    <div className="about__desk">
                        <AboutDesk
                            portrait={img("VybzyNRYnmghzwQ9KaGoQDp1d8c.jpg")}
                            photoCaption="me, toronto 2026"
                            photoY={62}
                            cafe="Ingrid’s desk"
                            items="Peppermint mocha | ×3; Usability tests | ×8; Figma screens | ×15; Hours of sleep | 0"
                            total="1 portfolio"
                            receiptNote="worth it ♡"
                            song="Tumbler"
                            artist="NCT DREAM"
                            spotifyUrl="https://open.spotify.com/track/5tdaGCu429DnUvgXuhC2YB"
                            duration="3:32"
                            album="DREAM AFTER DREAM"
                            cardNote="Warm drink, warm song. Winter on repeat."
                            playlist="Ingrid’s playlist"
                            holiday
                            hint={"psst! drag things around,\nplay the tape, unfold the map ✦"}
                            resumeUrl={LINKS.resume}
                        />
                    </div>
                    <div className="about__text">
                        <p className="t-meta">About</p>
                        <h1 className="t-display">Hi, I’m Ingrid</h1>
                        <div className="about__body t-body">
                            <p>I’m a Master of Information student in UX Design at the University of Toronto. At UTM I double-majored in Geography and in Communication, Culture, Information &amp; Technology, where I learned web design and Human-Computer Interaction.</p>
                            <p style={{ marginTop: 0 }}>Geography is why I’m good at research. I turned real data into maps, like where people live and how they get around the city, and looked for the story in it. Before UX I worked in marketing, so I know what makes people stop scrolling, and what makes them leave.</p>
                            <p style={{ marginTop: 0 }}>I’m looking for a UX co-op for Summer &amp; Fall 2027.</p>
                        </div>
                        <div className="about__links t-nav">
                            <a className="link" href={LINKS.email}>Email</a>
                            <a className="link" href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn</a>
                            <a className="link" href={LINKS.resume} target="_blank" rel="noopener">Resume</a>
                        </div>
                    </div>
                </div>
            </main>
            <SiteFooter />
        </>
    )
}
