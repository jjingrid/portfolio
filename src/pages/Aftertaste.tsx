import { ProjectNavigation, CaseLayout, Caption, Info, useRowScroll } from "../components/Site"
import PhoneTrio from "../components/PhoneTrio"
import JourneyBoard from "../components/JourneyBoard"
import AnnotatedScreens, { type Note } from "../components/AnnotatedScreens"
import aftertasteMark from "../assets/aftertaste-mark-tagline-2.png"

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

const PAIRS: [string, string, string][] = [
    ["I remember the taste, not the name, so searches come up empty.", "Search by memory", "Describe what you remember: the taste, the place, when you last had it. No recipe name needed."],
    ["Online recipes are generic. They never taste like home.", "Ask the people who remember", "Post your clues and people who grew up with the same food reply with their own family version."],
    ["Recipes and the stories behind them are scattered and fading.", "Your memory space", "Every recipe you find, or make, is kept with its photo and story in a collection of your own."],
    ["Social platforms reward content, not shared experience.", "Replies that reconnect", "Strangers who loved the same taste answer with comfort and their own stories, so a lost recipe turns into a connection."],
]

const MARKET: [string, string, string, string][] = [
    ["Google Search", "Keyword search for recipes", "Vague descriptions return irrelevant results", "Search by memory clues: taste, place, occasion"],
    ["AI chatbots", "Guesses a recipe from a description", "Can be wrong, and has no lived experience", "Real people who share the memory confirm it"],
    ["Reddit r/TipOfMyFork", "A community names unknown foods", "Unstructured posts; it ends once the recipe is named", "Structured clues, regional matching, ongoing connection"],
    ["Recipe apps", "Save and share recipes (Heirloom, Nivaala)", "Built for recipes you already know", "Share memories beyond family, with people who relate"],
    ["Cultural restaurants", "Ready-made familiar food", "Their version may not match yours", "Personal versions and stories from people like you"],
    ["Social apps", "Food content on Rednote, Instagram, Threads", "Fragmented conversations, no memory matching", "Low-commitment, memory-based connection at your own pace"],
]

// the eight problem statements from our deck, shortened; [3] is the one we picked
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
const MAP: [string, number, number][] = [
    ["Google Search", 12, 18],
    ["Recipe apps", 26, 40],
    ["Cultural restaurants", 14, 58],
    ["AI chatbots", 64, 14],
    ["Social apps", 30, 82],
    ["Reddit r/TipOfMyFork", 66, 62],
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
    { side: "right", phone: 1, top: 46, dot: [92, 46], title: "Pinned by you", text: "The poster pins the reply that helped most, so it stays at the top." },
    { side: "right", phone: 1, top: 64, dot: [92, 64], title: "A recipe inside the reply", text: "Replies can carry a whole family recipe, one tap away." },
    { side: "right", phone: 1, top: 82, dot: [84, 71], title: "Mark as found", text: "Once the recipe is found, the post says so and the search is closed." },
]

export default function Aftertaste() {
    const deck = useRowScroll<HTMLDivElement>()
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
                            <p>A community app for the recipes you can't name. Search with what you remember, ask the people who share the memory, and keep the story with the recipe.</p>
                            <p>We built it in one day at Rekindle Designathon, UW/UX × UW Blueprint @University of Waterloo, as a team of four. I worked on the UX research and the UI design.</p>
                        </div>
                    </div>
                    <div className="at-hero">
                        <PhoneTrio screens={[1, 2, 3, 4, 5, 6, 7, 8].map(phone)} label="Aftertaste app screens" />
                    </div>
                </div>
                <Info items={[["My role", "UX research\nUI design", true], ["Team", "Ron Luo\nWendy Su\nAlice Peng"], ["Timeline", "1 day"], ["Tools", "Figma", true]]} />
            </section>

            <div className="case-stack at-stack">
                <Caption first id="challenge" label="01 - Challenge" body="The theme was nostalgia: design from memory. We picked food, because it's the memory that's hardest to get back once you move away." />
                <blockquote className="at-quote">How might we use design and technology to help people preserve, revisit or share the personal moments, places and rituals that shaped who they are?</blockquote>

                <Caption id="research" label="02 - Research" body="We had one day, so all of our research was secondary. We did two things: desk research into published data and studies, and a competitive analysis of six tools people already use to find food." />
                <div className="at-sub"><p className="t-meta">Desk research</p><p className="t-body">Eight problem statements, narrowed to one.</p></div>
                <div className="pfun">
                    <div className="pfun__grid">
                        {PROBLEMS.map((t, i) => <p key={t} className={"pfun__card" + (i === PICKED ? " is-picked" : "")}>{t}</p>)}
                    </div>
                    <svg className="pfun__lines" viewBox="0 0 100 40" preserveAspectRatio="none" aria-hidden="true">
                        {[12.5, 37.5, 62.5, 87.5].map((x) => <path key={x} d={`M${x} 0 C ${x} 22, 50 18, 50 40`} />)}
                    </svg>
                </div>
                <p className="at-statement">People living away from home struggle to recreate the recipes they remember, because those foods live in people's hands and memories, not in searchable recipes. It leaves them disconnected from home, and from others who share those memories.</p>
                <div className="grid-3">
                    {STATS.map(([n, text, src, href]) => (
                        <div className="stat" key={n}>
                            <p className="t-section">{n}</p>
                            <p className="t-muted ink">{text}</p>
                            <a className="t-meta at-src" href={href} target="_blank" rel="noopener">{src} ↗</a>
                        </div>
                    ))}
                </div>

                <div className="at-sub"><p className="t-meta">Competitive analysis</p><h3 className="t-section">Six tools, one gap</h3><p className="t-body">Every tool we looked at either needs a name to start with, or stops once the recipe is found. None of them connect you to the people who share the memory.</p></div>
                <div className="pmap" role="img" aria-label="Positioning map: existing tools cluster around searching by name or using them alone. Aftertaste sits alone in the corner for searching by memory, together with other people.">
                    <div className="pmap__plot">
                        <span className="pmap__corner" />
                        {MAP.map(([n, x, y]) => <span key={n} className="pmap__dot" style={{ left: x + "%", bottom: y + "%" }}><i />{n}</span>)}
                        <span className="pmap__dot pmap__dot--us" style={{ left: "84%", bottom: "86%" }}><i />Aftertaste</span>
                    </div>
                    <p className="pmap__x"><span>Search by name</span><span>Search by memory →</span></p>
                    <p className="pmap__y"><span>Alone</span><span>With people who remember →</span></p>
                </div>
                <details className="cmp-more">
                    <summary>See the full comparison</summary>
                <div className="cmp">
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

                <Caption id="findings" label="03 - Key findings" body="We turned the research into two personas, one looking for a recipe and one holding it, and mapped their journeys. Both dip at the same point: when a memory has to become something you can search for." />
                <JourneyBoard />

                <Caption id="decisions" label="04 - Design decisions" body="Across both journeys, the same four problems kept coming up. Each one became a part of the app." />
                <div className="pairs">
                    {PAIRS.map(([pain, title, body], i) => (
                        <div key={title}>
                            <p className="t-meta pairs__num">{String(i + 1).padStart(2, "0")}</p>
                            <div className="pairs__pain"><p className="t-meta">Pain point</p><p className="t-title">“{pain}”</p></div>
                            <span className="pairs__arrow" aria-hidden="true">→</span>
                            <div className="pairs__sol"><p className="t-meta at-accent">So we designed</p><p className="t-title">{title}</p><p className="t-muted">{body}</p></div>
                        </div>
                    ))}
                </div>

                <Caption id="design" label="05 - Final design" body="High-fidelity Figma screens of the main flow: from a fuzzy memory to a found recipe, kept with its story." />

                <div className="at-sub">
                    <p className="t-meta">The main flow</p>
                    <h3 className="t-section">Finding a lost recipe, with Sophia</h3>
                </div>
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

                <div className="at-sub">
                    <p className="t-meta">A closer look</p>
                    <h3 className="t-section">Asking with clues</h3>
                    <p className="t-body">The hardest step is turning a feeling into something searchable. The request screen breaks a memory into parts anyone can respond to.</p>
                </div>
                <AnnotatedScreens screens={[phone(3)]} notes={ASK_NOTES} alt={["Ask with clues screen"]} />

                <div className="at-sub">
                    <p className="t-meta">A closer look</p>
                    <h3 className="t-section">From clues to an answer</h3>
                    <p className="t-body">Once a request is live, the post becomes a small board: the clues on top, the community underneath, and a clear moment when the recipe is found.</p>
                </div>
                <AnnotatedScreens screens={[phone(5), phone(6)]} notes={REPLY_NOTES} alt={["Published post with pinned clues", "Community replies with a family recipe"]} />

                <div className="at-sub"><p className="t-meta">Visual identity</p><p className="t-body">Warm and a little handmade: orange, olive and cream, Apple Garamond headings and hand-drawn doodles, so it feels closer to a family recipe book than a search engine.</p></div>
                <img className="fig" src={a("brand.jpg")} alt="Aftertaste typography, colours, doodles and logo" width={1600} height={824} loading="lazy" />

                <Caption id="outcome" label="06 - Outcome" body="2nd place at Rekindle, pitched to the judges in four minutes." />
                <div className="grid-4 at-outcome">
                    {OUTCOME.map(([n, t]) => <div className="stat" key={t}><p className="t-section">{n}</p><p className="t-muted ink">{t}</p></div>)}
                </div>
                <p className="t-muted at-note">Not tested with users yet: this is a concept, not a validated design. Usability testing with people living away from home would be the next step.</p>

                <Caption id="slides" label="07 - Slides" body="The 19 slides we presented to the judges. Scroll through them the way they saw it." />
                <div className="deck" ref={deck}>
                    {Array.from({ length: 19 }, (_, i) => {
                        const f = "slides/slide-" + String(i + 1).padStart(2, "0") + ".jpg"
                        return <img key={f} src={a(f)} alt={"Aftertaste presentation, slide " + (i + 1)} loading="lazy" draggable={false} />
                    })}
                </div>
            </div>

            <ProjectNavigation />
        </CaseLayout>
    )
}
