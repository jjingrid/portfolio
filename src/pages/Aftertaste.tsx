import { AllWorkLink, CaseLayout, Caption, Info, useRowScroll } from "../components/Site"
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
    { id: "users", label: "Who it’s for" },
    { id: "findings", label: "Findings → decisions" },
    { id: "features", label: "The prototype" },
    { id: "identity", label: "Visual identity" },
    { id: "outcome", label: "Outcome" },
    { id: "slides", label: "Slides" },
]

const STATS: [string, string, string][] = [
    ["1 in 3", "Ontarians was born outside Canada.", "Statistics Canada, 2021 Census"],
    ["19", "studies show food nostalgia is one of the strongest triggers for feeling connected to others.", "Frankenbach et al., 2021; Reid et al., 2023"],
    ["10%", "more self-reported loneliness among immigrants than among people born here.", "Statistics Canada, General Social Survey 2018"],
]

const PAIRS: [string, string, string][] = [
    ["I remember the taste, not the name, so searches come up empty.", "Search by memory", "Describe what you remember: the taste, the place, when you last had it. No dish name needed."],
    ["Online recipes are generic. They never taste like home.", "Ask the people who remember", "Post your clues and people who grew up with the same food reply with their own family version."],
    ["Recipes and the stories behind them are scattered and fading.", "Your memory space", "Every dish you find, or make, is kept with its photo, recipe and story in a collection of your own."],
    ["Social platforms reward content, not shared experience.", "Replies that reconnect", "Strangers who loved the same taste answer with comfort and their own stories, so a lost dish turns into a connection."],
]

const MARKET: [string, string, string, string][] = [
    ["Google Search", "Keyword search for dishes and recipes", "Vague descriptions return irrelevant results", "Search by memory clues: taste, place, occasion"],
    ["AI chatbots", "Guesses a dish from a description", "Can be wrong, and has no lived experience", "Real people who share the memory confirm it"],
    ["r/TipOfMyFork", "A community names unknown foods", "Unstructured posts; it ends once the dish is named", "Structured clues, regional matching, ongoing connection"],
    ["Recipe apps", "Save and share recipes (Heirloom, Nivaala)", "Built for recipes you already know", "Share memories beyond family, with people who relate"],
    ["Cultural restaurants", "Ready-made familiar dishes", "Their version may not match yours", "Personal versions and stories from people like you"],
    ["Social apps", "Food content on Rednote, Instagram, Threads", "Fragmented conversations, no memory matching", "Low-commitment, memory-based connection at your own pace"],
]

const d = (f: string) => a("doodles/" + f + ".png")

// Sophia's story, step by step: [doodle, screen, title, what happens]
const STORY: [string, number, string, string][] = [
    ["cry", 1, "A craving hits", "Sophia misses the sweet, sticky snack her grandma bought her after school. She can't remember what it was called."],
    ["chef", 2, "Search by memory", "Google needs a name. Aftertaste asks what she remembers instead."],
    ["meiwei", 3, "Ask with clues", "She posts what she has: sweet, sticky, crispy, Changsha, around 2012."],
    ["laugh", 6, "Someone knows it", "A stranger replies with the name, tang you ba ba, and her own grandma's recipe."],
]
const STORY_END: [string, number, string, string] = ["yum", 8, "Make it, keep it", "She cooks it, then saves the dish, the recipe and the story to her memory space."]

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
    { side: "right", phone: 1, top: 82, dot: [84, 71], title: "Mark as found", text: "Once the dish is found, the post says so and the search is closed." },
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
                            <p>A community app for the dishes you can't name. Search with what you remember, ask the people who share the memory, and keep the story with the recipe.</p>
                            <p>We built it in one day at Rekindle Designathon, UW/UX × UW Blueprint @University of Waterloo, as a team of four.</p>
                        </div>
                        <div className="at-did">
                            <p className="t-meta">What I did</p>
                            <ul>
                                <li>Wrote the research questions and pulled the data behind the problem</li>
                                <li>Compared six existing tools in the competitive analysis</li>
                                <li>Designed the 8 high-fidelity screens in Figma</li>
                            </ul>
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

                <Caption id="research" label="02 - Research" body="With one day, our research was secondary: published data and studies, plus a review of six tools people already use to find food. We wrote eight problem statements, from newcomers who can't find familiar food to families whose recipes were never written down, and narrowed them to one:" />
                <p className="at-statement">People living away from home struggle to recreate the dishes they remember, because those foods live in people's hands and memories, not in searchable recipes. It leaves them disconnected from home, and from others who share those memories.</p>
                <div className="grid-3">
                    {STATS.map(([n, text, src]) => (
                        <div className="stat" key={n}>
                            <p className="t-section">{n}</p>
                            <p className="t-muted ink">{text}</p>
                            <p className="t-meta">{src}</p>
                        </div>
                    ))}
                </div>

                <div className="at-sub"><p className="t-meta">Competitive analysis</p><h3 className="t-section">Six tools, one gap</h3><p className="t-body">"Every tool we looked at either needs a name to start with, or stops once the dish is found. None of them connect you to the people who share the memory.</p></div>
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

                <Caption id="users" label="03 - Who it’s for" body="From the research we drew two personas. Two people on either side of the same problem: one is looking for a dish, the other holds the recipe. Both of their journeys dip at the same point, when a memory has to become something you can search for." />
                <JourneyBoard />

                <Caption id="findings" label="04 - Findings → decisions" body="Across both journeys, the same four problems kept coming up. Each one became a design decision." />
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

                <Caption id="features" label="05 - The prototype" body="It opens on a story, walks you from a fuzzy memory to a found dish, and keeps what you find." />
                <div className="feature">
                    <div className="feature__shots"><img src={phone(1)} alt="Story of the day screen" width={560} height={1149} loading="lazy" /></div>
                    <div className="feature__text">
                        <p className="t-meta">It opens on a story</p>
                        <h3 className="t-section">Story of the day</h3>
                        <p className="t-body">The app opens on one person's food memory, shown as a Polaroid: a street snack from Shanghai, the vendor, the story. It sets the tone before you search for anything, and reminds you that someone else misses a taste too.</p>
                    </div>
                </div>

                <div className="feature feature--flip">
                    <div className="feature__shots"><img src={phone(2)} alt="Home feed screen" width={560} height={1149} loading="lazy" /></div>
                    <div className="feature__text">
                        <p className="t-meta">Every dish has a story</p>
                        <h3 className="t-section">Recipes that come with a memory</h3>
                        <p className="t-body">On the home feed, every dish is posted with the memory behind it. Grandma's scallion pancakes come with the smell of her kitchen in the morning. Cards marked Recipe &amp; Story share both the recipe and the story; cards marked Help me remember are still waiting for someone who knows.</p>
                    </div>
                </div>

                <div className="at-sub">
                    <p className="t-meta">The main flow</p>
                    <h3 className="t-section">Finding a lost dish, with Sophia</h3>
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
                    <p className="t-body">Once a request is live, the post becomes a small board: the clues on top, the community underneath, and a clear moment when the dish is found.</p>
                </div>
                <AnnotatedScreens screens={[phone(5), phone(6)]} notes={REPLY_NOTES} alt={["Published post with pinned clues", "Community replies with a family recipe"]} />

                <Caption id="identity" label="06 - Visual identity" body="We kept it warm and a little handmade: orange, olive and cream, Apple Garamond headings and hand-drawn doodles, so it feels closer to a family recipe book than a search engine." />
                <img className="fig" src={a("brand.jpg")} alt="Aftertaste typography, colours, doodles and logo" loading="lazy" />

                <Caption id="outcome" label="07 - Outcome" body="We placed 2nd at Rekindle. In one day we went from a broad prompt to a researched, branded and clickable app, and presented it to the judges in four minutes. We didn’t have time to test it with users, so this is a concept, not a validated design. Usability testing with people living away from home would be the next step." />

                <Caption id="slides" label="08 - Slides" body="The 19 slides we presented to the judges. Scroll through them the way they saw it." />
                <div className="deck" ref={deck}>
                    {Array.from({ length: 19 }, (_, i) => {
                        const f = "slides/slide-" + String(i + 1).padStart(2, "0") + ".jpg"
                        return <img key={f} src={a(f)} alt={"Aftertaste presentation, slide " + (i + 1)} loading="lazy" draggable={false} />
                    })}
                </div>
            </div>

            <AllWorkLink />
        </CaseLayout>
    )
}
