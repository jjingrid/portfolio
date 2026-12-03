import AboutDesk from "../components/AboutDesk"
import { img, LINKS } from "../lib/site"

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
                        <p>Hi, I’m Ingrid. I’ve always been curious about how people find their way, through a city and through a digital experience.</p>
                        <p>Before UX, I worked in marketing. I’m now studying UX Design at the University of Toronto and looking for a UX co-op for Summer &amp; Fall 2027.</p>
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

                    <div className="about__links t-nav">
                        <a className="link" href="/work">View my work</a>
                        <a className="link" href={LINKS.email}>Email</a>
                        <a className="link" href={LINKS.linkedin} target="_blank" rel="noopener">LinkedIn</a>
                        <a className="link" href={LINKS.resume} target="_blank" rel="noopener">Resume</a>
                    </div>
                </div>
            </section>

        </main>
    )
}
