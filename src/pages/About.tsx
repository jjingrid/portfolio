import piggySticker from "../assets/about-piggy.webp"
import { LINKS } from "../lib/site"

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
                <div className="about__text">
                    <h1 className="t-display" id="about-title">About me</h1>
                    <div className="about__body t-body">
                        <p>Hi, I’m Ingrid. I study UX design at U of T and work as a web development TA. I like showing people a draft early, while there’s still plenty to change. When someone points out where they got stuck, I’m happy to go back into the file and try a few more versions until it feels easier to use.</p>
                        <p>A little TMI about me? I love wearing colourful socks, and I collect the cute, goofy ones. I’ve even gone to McDonald’s just for the Home Alone socks.</p>
                        <p>
                            I have a{" "}
                            <span className="about__piggy-phrase">little <img className="about__piggy" src={piggySticker} alt="piggy" width="144" height="107" /></span>
                            {" "}who loves socks. Would you help my little pig collect socks?{" "}
                            <a className="link" href="/sock-goblin" data-native-navigation>Play Sock Goblin</a>, a little game I vibe-coded.
                        </p>
                        <p>I’m looking for a UX co-op for Summer and Fall 2027.</p>
                    </div>
                </div>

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
            </section>
        </main>
    )
}
