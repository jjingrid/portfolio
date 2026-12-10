import { Fragment } from "react"
import { ProjectNavigation, CaseLayout, Caption, Info, SlideDeck } from "../components/Site"
import PhoneTrio from "../components/PhoneTrio"
import JourneyBoard from "../components/JourneyBoard"
import AnnotatedScreens, { type Note } from "../components/AnnotatedScreens"
import aftertasteMark from "../assets/aftertaste-mark-tagline-2.png"
import "./aftertaste-clues.css"

const a = (f: string) => "/assets/aftertaste/" + f
const phone = (n: number) => a("phone-" + n + ".webp")

const TOC = [
    { id: "overview", label: "Overview" },
    { id: "challenge", label: "Challenge" },
    { id: "research", label: "Research" },
    { id: "findings", label: "Key findings" },
    { id: "decisions", label: "Design decisions" },
    { id: "design", label: "Final design" },
    { id: "outcome", label: "Outcome" },
    { id: "slides", label: "Slides" },
]

const STATS: [string, string, string, string][] = [
    ["Nearly 1 in 3", "Ontarians was born outside Canada.", "Statistics Canada, 2021 Census", "https://www150.statcan.gc.ca/n1/daily-quotidien/221026/dq221026a-eng.htm"],
    ["19", "studies show food nostalgia is one of the strongest triggers for feeling connected to others.", "Frankenbach et al., 2021; Reid et al., 2023", "https://eprints.soton.ac.uk/441153/2/Frankenbach_et_al._2021_EJP.pdf"],
    ["10%", "more self-reported loneliness among immigrants than among people born here.", "Statistics Canada, General Social Survey 2018", "https://www150.statcan.gc.ca/n1/pub/36-28-0001/2021007/article/00001-eng.htm"],
]

const MARKET: [string, string, string, string][] = [
    ["Google Search", "Keyword search for recipes", "Vague descriptions return irrelevant results", "Search by memory clues: taste, place, occasion"],
    ["AI chatbots", "Guesses a recipe from a description", "Can be wrong, and has no lived experience", "Real people who share the memory confirm it"],
    ["Reddit r/TipOfMyFork", "A community names unknown foods", "Unstructured posts; it ends once the recipe is named", "Structured clues, regional matching, ongoing connection"],
    ["Recipe apps", "Save and share recipes (Heirloom, Nivaala)", "Built for recipes you already know", "Share memories beyond family, with people who relate"],
    ["Cultural restaurants", "Ready-made familiar food", "Their version may not match yours", "Personal versions and stories from people like you"],
    ["Social apps", "Food content on Rednote, Instagram, Threads", "Fragmented conversations, no memory matching", "Low-commitment, memory-based connection at your own pace"],
]

// The eight problem statements from the pitch deck, shortened for the case study.
const PROBLEMS = [
    "Newcomers can’t find, or even name, familiar food",
    "They remember the taste, not the name, so searches come up empty",
    "Family recipes are passed down by hand, never written down",
    "Social apps reward content, not shared memories",
    "Online recipes are generic and never taste like home",
    "Stories behind recipes are scattered across notes and photos",
    "Cooking for one feels pointless, so food rituals fade",
    "Few people around them relate, so food culture isn’t passed on",
]
const PICKED = 2

// where each tool sits: x = how you search (0 name → 100 memory), y = alone (0) → with others (100)
const MAP: [string, number, number, "left"?][] = [
    ["Google Search", 12, 18],
    ["Recipe apps", 26, 40],
    ["Restaurants", 14, 58],
    ["AI chatbots", 64, 14],
    ["Social apps", 30, 82, "left"],
    ["Reddit", 66, 62],
]

const OUTCOME: [string, string][] = [["2nd", "of 30 teams"], ["1 day", "from prompt to pitch"], ["4", "people on the team"], ["8", "high-fidelity screens"]]

const d = (f: string) => a("doodles/" + f + ".png")

// Sophia's story, step by step: [doodle, screen, title, what happens]
const STORY: [string, number, string, string][] = [
    ["cry", 1, "A craving hits", "Sophia misses the sweet, sticky snack her grandma bought her after school. She can't remember what it was called."],
    ["chef", 2, "Search by memory", "Google needs a name. Aftertaste asks what she remembers instead."],
    ["meiwei", 3, "Ask with clues", "She posts what she has: sweet, sticky, crispy, Changsha, around 2012."],
    ["laugh", 6, "Someone knows it", "A stranger replies with the name, tang you ba ba, and her own grandma's recipe."],
]
const STORY_END: [string, number, string, string] = ["yum", 8, "Make it, keep it", "She cooks it, then saves the recipe and the story to her memory space."]

const ASK_NOTES: Note[] = [
    { side: "right", phone: 0, top: 23, dot: [91, 23], title: "A photo, if you have one", text: "Even a half-remembered picture gives people something to recognise." },
    { side: "left", phone: 0, top: 47, dot: [9, 47], title: "Your own words", text: "The story comes first: who bought it for you, where, and why it matters." },
    { side: "right", phone: 0, top: 65, dot: [91, 65], title: "Clue chips", text: "Sweet, sticky, crispy. Taste and texture become tags someone can match." },
    { side: "left", phone: 0, top: 79, dot: [9, 79], title: "Where you had it", text: "Location tags (China, Changsha, Hunan) find people from the same place." },
]


const REPLY_NOTES: Note[] = [
    { side: "left", phone: 0, top: 30, dot: [8, 30], title: "Follow the crumbs", text: "Clues are pinned like notes on a board: ingredients, taste, where and when." },
    { side: "left", phone: 0, top: 78, dot: [8, 80], title: "Replies under the clues", text: "Helpers read the clues and answer in the same place." },
    { side: "right", phone: 1, top: 40, dot: [92, 46], title: "Pinned by you", text: "The poster pins the reply that helped most, so it stays at the top." },
    { side: "right", phone: 1, top: 60, dot: [92, 64], title: "A recipe inside the reply", text: "Replies can carry a whole family recipe, one tap away." },
    { side: "right", phone: 1, top: 86, dot: [84, 71], title: "Mark as found", text: "Once the recipe is found, the post says so and the search is closed." },
]

const CLUE_STEPS = [
    {
        label: "Request",
        title: "Sweet, sticky, crispy",
        description: "Sophia tells the story in her own words. The clue chips pull out what someone might recognise, and the location tags tell them where she ate it.",
        screen: 3,
        alt: "The request shows Sweet, Sticky, Crispy and After school as clues, with Changsha among the location tags.",
    },
    {
        label: "Community replies",
        title: "Tang you ba ba",
        description: "A reader recognises the snack and shares her grandma’s recipe. Sophia pins the reply right under her clues.",
        screen: 6,
        alt: "The pinned community reply names Tang you ba ba and includes a family recipe.",
    },
]

export default function Aftertaste() {
    return (
        <CaseLayout
            letter="A"
            toc={TOC}
        >
            <section className="case-head" id="overview">
                <div className="at-intro">
                    <div className="at-intro__text">
                        <p className="t-meta">UX Design · Designathon · 2nd place</p>
                        <h1 className="at-intro__logo" style={{ WebkitMaskImage: `url(${aftertasteMark})`, maskImage: `url(${aftertasteMark})` }}><span className="sr-only">Aftertaste</span></h1>
                        <div className="t-body">
                            <p>Sweet, sticky, crispy. Sophia remembers the snack her grandma bought her after school in Changsha. She can’t remember what it was called.</p>
                            <p>Aftertaste is an app concept for finding recipes by asking people who might remember them. Sophia’s story shows how it works.</p>
                        </div>
                    </div>
                    <div className="at-hero">
                        <PhoneTrio screens={[1, 2, 3, 4, 5, 6, 7, 8].map(phone)} label="Aftertaste app screens" />
                    </div>
                </div>
                <Info items={[["My role", "UX Research\nUI Design", true], ["Team", "Ron Luo\nWendy Su\nAlice Peng"], ["Timeline", "1 Day"], ["Tools", "Figma", true]]} />
            </section>

            <div className="case-stack at-stack">
                <div className="at-split at-split--first">
                    <div className="at-split__copy">
                        <Caption id="challenge" label="01 - Challenge" heading="A recipe you can’t look up" body="The Rekindle Designathon brief was about nostalgia. We picked a problem we could explore in one day: how do you find a recipe that was passed down by hand when all you have is a memory of eating it?" />
                        <Caption id="research" label="02 - Research" heading="Searching without a name" body="I reviewed published studies and compared six ways to look for familiar food. Search engines work best with a name. Communities like r/TipOfMyFork will work with a description, but the clues can get buried in the thread." />
                    </div>
                    <figure className="at-evidence">
                        <figcaption className="t-meta">Where Aftertaste fits</figcaption>
                        <div className="pmap" role="img" aria-label="Positioning map: existing tools cluster around searching by name or using them alone. Aftertaste sits alone in the corner for searching by memory, together with other people.">
                            <div className="pmap__plot">
                                {MAP.map(([name, x, y, labelSide]) => (
                                    <span key={name} className={labelSide === "left" ? "pmap__dot pmap__dot--left" : "pmap__dot"} style={{ left: x + "%", bottom: y + "%" }}><i />{name}</span>
                                ))}
                                <span className="pmap__dot pmap__dot--left pmap__dot--us" style={{ left: "84%", bottom: "86%" }}><i />Aftertaste</span>
                            </div>
                            <p className="pmap__x"><span>Search by name</span><span>Search by memory →</span></p>
                            <p className="pmap__y"><span>Alone</span><span>With people who remember →</span></p>
                        </div>
                    </figure>
                </div>

                <div className="at-research-details">
                    <details className="cmp-more">
                        <summary>Read the desk research</summary>
                        <p className="t-body">We narrowed eight problem statements down to the one highlighted below.</p>
                        <div className="pfun">
                            <div className="pfun__grid">
                                {PROBLEMS.map((t, i) => <p key={t} className={"pfun__card" + (i === PICKED ? " is-picked" : "")}>{t}</p>)}
                            </div>
                        </div>
                        <div className="grid-3">
                            {STATS.map(([n, text, src, href]) => (
                                <div className="stat" key={n}>
                                    <p className="t-section">{n}</p>
                                    <p className="t-muted ink">{text}</p>
                                    <a className="t-meta at-src" href={href} target="_blank" rel="noopener">{src} ↗</a>
                                </div>
                            ))}
                        </div>
                    </details>

                    <details className="cmp-more">
                        <summary>See the full comparison</summary>
                        <div className="cmp" tabIndex={0} role="region" aria-label="Comparison of six ways to find familiar food">
                            <table>
                                <thead><tr><th>Solution</th><th>What it offers</th><th>Where it falls short</th><th>Our opportunity</th></tr></thead>
                                <tbody>
                                    {MARKET.map(([name, offer, gap, ours]) => (
                                        <tr key={name}><td className="ink">{name}</td><td>{offer}</td><td>{gap}</td><td className="ink cmp__ours">{ours}</td></tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </details>
                </div>

                <div className="at-split at-split--findings">
                    <Caption id="findings" label="03 - Key findings" heading="What a stranger could recognise" body="We mapped two scenarios from the desk research. One person remembers how the food tasted. The other might know the recipe from where it was eaten or when it was served. Both need a few specific details to make the connection." />
                    <figure className="at-evidence at-evidence--journey">
                        <img src={a("journey-sophia.jpg")} alt="Sophia’s journey from craving a familiar snack to trying to recreate it. Comparing recipes is her lowest point." width={1600} height={584} loading="lazy" />
                        <figcaption className="t-muted">In our scenario, Sophia has the hardest time when she compares recipes.</figcaption>
                    </figure>
                </div>
                <details className="cmp-more">
                    <summary>See the personas and journey maps</summary>
                    <JourneyBoard />
                </details>

                <Caption id="decisions" label="04 - Design decisions" heading="From a memory to a recipe" body="I designed the Request and Community replies screens to keep Sophia’s clues easy to spot. She can describe a snack without knowing its name, and someone who recognises it can reply with a recipe." />
                <div className="at-pair">
                    {CLUE_STEPS.map(({ label, title, description, screen, alt }, i) => (
                        <Fragment key={screen}>
                            {i === 1 && <p className="at-pair__mid">A reader replies<span aria-hidden="true">→</span></p>}
                            <figure className="at-pair__item">
                                <img src={phone(screen)} alt={alt} width={560} height={1149} loading="lazy" />
                                <figcaption>
                                    <p className="t-meta">{label}</p>
                                    <h3 className="t-title">{title}</h3>
                                    <p className="t-muted">{description}</p>
                                </figcaption>
                            </figure>
                        </Fragment>
                    ))}
                </div>
                <details className="cmp-more">
                    <summary>See the full Request and Community replies screens</summary>
                    <div className="at-clue-details">
                        <h3 className="t-section">Request</h3>
                        <AnnotatedScreens screens={[phone(3)]} notes={ASK_NOTES} alt={["Ask with clues screen"]} />
                        <h3 className="t-section">Community replies</h3>
                        <AnnotatedScreens screens={[phone(5), phone(6)]} notes={REPLY_NOTES} alt={["Published post with pinned clues", "Community replies with a family recipe"]} />
                    </div>
                </details>

                <Caption id="design" label="05 - Final design" heading="Sophia finds her recipe" />
                <div className="flow">
                    {STORY.map(([doodle, n, title, text], i) => (
                        <div className="flow__step" key={title}>
                            <img className="flow__doodle" src={d(doodle)} alt="" loading="lazy" />
                            <span className="flow__num">{i + 1}</span>
                            <p className="flow__title">{title}</p>
                            <p className="flow__text">{text}</p>
                            <img className="flow__screen" src={phone(n)} alt={title + " screen"} width={560} height={1149} loading="lazy" />
                        </div>
                    ))}
                    <div className="flow__step flow__step--end">
                        <img className="flow__doodle" src={d(STORY_END[0])} alt="" loading="lazy" />
                        <span className="flow__num">5</span>
                        <p className="flow__title">{STORY_END[2]}</p>
                        <p className="flow__text">{STORY_END[3]}</p>
                        <img className="flow__screen" src={phone(STORY_END[1])} alt={STORY_END[2] + " screen"} width={560} height={1149} loading="lazy" />
                    </div>
                </div>

                <div className="at-sub"><h3 className="t-section">A recipe book on screen</h3><p className="t-body">We used orange, olive and cream, Apple Garamond headings and hand-drawn doodles to give Aftertaste the feel of a family recipe book.</p></div>
                <img className="fig" src={a("brand.jpg")} alt="Aftertaste typography, colours, doodles and logo" width={1600} height={824} loading="lazy" />

                <Caption id="outcome" label="06 - Outcome" heading="What we brought to the pitch" body="We pitched our high-fidelity Figma screens in four minutes and placed second at Rekindle Designathon, hosted by UW/UX and UW Blueprint at the University of Waterloo." />
                <div className="grid-4 at-outcome">
                    {OUTCOME.map(([n, t]) => <div className="stat" key={t}><p className="t-section">{n}</p><p className="t-muted ink">{t}</p></div>)}
                </div>
                <p className="t-muted at-note">We haven’t tested the design with users yet. I’d start by asking people who live away from home to post a food memory and seeing which clues they reach for.</p>

                <Caption id="slides" label="07 - Slides" heading="Our pitch deck" body="The 19 slides we presented to the judges." />
                <SlideDeck slides={Array.from({ length: 19 }, (_, i) => ({
                    src: a("slides/slide-" + String(i + 1).padStart(2, "0") + ".jpg"),
                    alt: "Aftertaste presentation, slide " + (i + 1),
                }))} />
            </div>

            <ProjectNavigation />
        </CaseLayout>
    )
}
