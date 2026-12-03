import piggySticker from "../assets/about-piggy.webp"
import AboutDesk from "../components/AboutDesk"
import { img, LINKS } from "../lib/site"

const ABOUT_SHORTCUTS = [
    { label: "Resume", href: LINKS.resume, newTab: true },
    { label: "LinkedIn", href: LINKS.linkedin, newTab: true },
    { label: "View my work", href: "/work" },
    { label: "Email", href: LINKS.email },
]

export default function About() {
    return (
        <main className="about">
            <section className="about__inner" aria-labelledby="about-title">
                <div className="about__desk">
                    <AboutDesk
                        portrait={img("VybzyNRYnmghzwQ9KaGoQDp1d8c.jpg")}
                        photoCaption="me, toronto 2026"
                        photoY={62}
                        cafe="Café name"
                        items="Peppermint mocha | 6.45; Gingerbread cookie | 3.25"
                        receiptNote="holiday fuel"
                        song="Tumbler"
                        artist="NCT DREAM"
                        spotifyUrl="https://open.spotify.com/track/5tdaGCu429DnUvgXuhC2YB"
                        duration="3:32"
                        album="DREAM AFTER DREAM"
                        cardNote="Warm drink, warm song. Winter on repeat."
                        playlist="Ingrid’s playlist"
                        holiday
                        hint={"psst! drag things around,\nclick the tape to play ✦"}
                        resumeUrl={LINKS.resume}
                        giftNote="a little something for you ♡"
                    />
                </div>
                <div className="about__text">
                    <h1 className="t-display about__title" id="about-title"><span>About me</span></h1>
                    <div className="about__body t-body">
                        <p>Hi, I’m Ingrid. I study UX design at U of T and work as a web development TA. I’ll happily run another round of testing to see if a change actually helped.</p>
                        <p>A little TMI about me? I love wearing colourful socks, and I collect the cute, goofy ones. I’ve even gone to McDonald’s just for the Home Alone socks.</p>
                        <p>
                            I have a{" "}
                            <span className="about__piggy-phrase">little <img className="about__piggy" src={piggySticker} alt="piggy" width="144" height="107" />.</span>
                        </p>
                        <p>I’m looking for a UX co-op for Summer and Fall 2027.</p>
                    </div>

                    <section className="about__education" aria-labelledby="education-title">
                        <h2 className="t-title" id="education-title">Education</h2>
                        <ul>
                            <li>
                                <strong>Master of Information · UX Design</strong>
                                <span>University of Toronto</span>
                            </li>
                            <li>
                                <strong>Honour Bachelor of Arts</strong>
                                <span>University of Toronto Mississauga</span>
                                <span>Geography &amp; Communication, Culture, Information and Technology</span>
                            </li>
                        </ul>
                    </section>
                </div>
            </section>

            <nav className="about__shortcuts" aria-label="Portfolio and contact links">
                <div className="about__stick-figure" aria-hidden="true">
                    <span className="about__stick-head" />
                    <span className="about__stick-body" />
                    <span className="about__stick-arms" />
                    <span className="about__stick-legs" />
                </div>
                {ABOUT_SHORTCUTS.map(({ label, href, newTab }) => (
                    <a className="about__shortcut" key={href} href={href} target={newTab ? "_blank" : undefined} rel={newTab ? "noopener" : undefined}>
                        <span className="about__folder-icon" aria-hidden="true" />
                        {label}
                    </a>
                ))}
            </nav>
        </main>
    )
}
