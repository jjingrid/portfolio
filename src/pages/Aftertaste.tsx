import { AllWorkLink, CaseHead, CaseLayout, Caption, useRowScroll } from "../components/Site"
import { BrandMark } from "../components/Marks"
import PhoneTrio from "../components/PhoneTrio"
import JourneyBoard from "../components/JourneyBoard"
import aftertasteMark from "../assets/aftertaste-mark-tagline-2.png"

const a = (f: string) => "/assets/aftertaste/" + f
const phone = (n: number) => a("phone-" + n + ".webp")

const TOC = [
    { id: "overview", label: "Overview" },
    { id: "challenge", label: "Challenge" },
    { id: "problem", label: "Problem" },
    { id: "users", label: "Personas & journeys" },
    { id: "pain-points", label: "Pain points" },
    { id: "market", label: "Competitive analysis" },
    { id: "features", label: "Key features" },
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

const FLOW: [number, string, string][] = [
    [2, "Search by memory", "Start from what you remember, not a dish name."],
    [3, "Ask with clues", "Add the taste, the place and roughly when. Clue chips do the structuring."],
    [4, "Request goes live", "Your clues are pinned like notes, for others to follow the crumbs."],
    [6, "Replies that reconnect", "People who know the taste reply with recipes and stories. Mark it found."],
]

// numbered spots on the "Ask with clues" screen: [side, top % of the phone, x % of the phone, title, text]
const NOTES: ["left" | "right", number, number, string, string][] = [
    ["right", 23, 91, "A photo, if you have one", "Even a half-remembered picture gives people something to recognise."],
    ["left", 47, 9, "Your own words", "The story comes first: who bought it for you, where, and why it matters."],
    ["right", 65, 91, "Clue chips", "Sweet, sticky, crispy. Taste and texture become tags someone can match."],
    ["left", 79, 9, "Where you had it", "Location tags (China, Changsha, Hunan) find people from the same place."],
]

export default function Aftertaste() {
    const deck = useRowScroll<HTMLDivElement>()
    return (
        <CaseLayout
            letter="A"
            toc={TOC}
            decor={<div className="case__decor" style={{ width: 720, height: 460 }}><BrandMark src={aftertasteMark} ratio="1024 / 356" color="#2E1F1E" opacity={0.05} rotate={-8} shiftX={24} shiftY={22} scale={71} /></div>}
        >
            <CaseHead
                label="UX Design · Designathon · 2nd place"
                title="Aftertaste"
                intro={"Some dishes you can't look up. You remember the taste, the street, the person who made it, just not the name. Aftertaste is a community app for finding those dishes again, and keeping the story that comes with them.\n\nWe built it in one day at Rekindle, the UW/UX × UW Blueprint designathon, as a team of four. I worked on the research and the UI."}
                info={[["My role", "Research\nUI design", true], ["Team", "Ron Luo\nWendy Su\nAlice Peng"], ["Timeline", "1 day\nRekindle 2026 · 2nd place"], ["Tools", "Figma", true]]}
            />

            <div className="at-hero">
                <PhoneTrio screens={[1, 2, 3, 4, 5, 6, 7, 8].map(phone)} label="Aftertaste app screens" />
            </div>

            <div className="case-stack">
                <Caption id="challenge" label="01 - Challenge" body="The theme was nostalgia: design from memory. We picked food, because it's the memory that's hardest to get back once you move away." />
                <blockquote className="at-quote">How might we use design and technology to help people preserve, revisit or share the personal moments, places and rituals that shaped who they are?</blockquote>

                <Caption id="problem" label="02 - Problem" body="We wrote eight problem statements, from newcomers who can't find familiar food to families whose recipes were never written down, and narrowed them to one:" />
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

                <Caption id="users" label="03 - Personas & journeys" body="Two people on either side of the same problem: one is looking for a dish, the other holds the recipe. Both of their journeys dip at the same point, when a memory has to become something you can search for." />
                <JourneyBoard />

                <Caption id="pain-points" label="04 - Pain points" body="Across both journeys, the same four problems kept coming up. Each one became a part of the app." />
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

                <Caption id="market" label="05 - Competitive analysis" body="Every tool we looked at either needs a name to start with, or stops once the dish is found. None of them connect you to the people who share the memory." />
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

                <Caption id="features" label="06 - Key features" body="It opens on a story, walks you from a fuzzy memory to a found dish, and keeps what you find." />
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
                    <h3 className="t-section">Finding a lost dish, step by step</h3>
                </div>
                <div className="flow">
                    {FLOW.map(([n, title, text], i) => (
                        <div className="flow__step" key={title}>
                            <span className="flow__num">{i + 1}</span>
                            <p className="flow__title">{title}</p>
                            <p className="flow__text">{text}</p>
                            <img src={phone(n)} alt={title + " screen"} width={560} height={1149} loading="lazy" />
                        </div>
                    ))}
                    <div className="flow__step flow__step--end">
                        <span className="flow__num">5</span>
                        <p className="flow__title">Keep it in your memory space</p>
                        <p className="flow__text">The dish, the recipe and who you made it for, kept together in a scrapbook of your own.</p>
                        <img src={phone(7)} alt="Memory space screen" width={560} height={1149} loading="lazy" />
                    </div>
                </div>

                <div className="at-sub">
                    <p className="t-meta">A closer look</p>
                    <h3 className="t-section">Asking with clues</h3>
                    <p className="t-body">The hardest step is turning a feeling into something searchable. The request screen breaks a memory into parts anyone can respond to.</p>
                </div>
                <div className="anno">
                    {(["left", "right"] as const).map((side) => (
                        <div className={"anno__side anno__side--" + side} key={side}>
                            {NOTES.map(([s, top, , title, text], i) => s === side && (
                                <div className="anno__note" style={{ top: top + "%", order: i + 2 }} key={title}>
                                    <p className="anno__title"><span className="anno__badge">{i + 1}</span>{title}</p>
                                    <p className="anno__text">{text}</p>
                                </div>
                            ))}
                        </div>
                    ))}
                    <div className="anno__phone">
                        <img src={phone(3)} alt="Ask with clues screen" width={560} height={1149} loading="lazy" />
                        {NOTES.map(([, top, x], i) => <span className="anno__badge anno__dot" style={{ top: top + "%", left: x + "%" }} key={i}>{i + 1}</span>)}
                    </div>
                </div>

                <Caption id="identity" label="07 - Visual identity" body="We kept it warm and a little handmade: orange, olive and cream, Apple Garamond headings and hand-drawn doodles, so it feels closer to a family recipe book than a search engine." />
                <img className="fig" src={a("brand.jpg")} alt="Aftertaste typography, colours, doodles and logo" loading="lazy" />

                <Caption id="outcome" label="08 - Outcome" body="We placed 2nd at Rekindle. In one day we went from a broad prompt to a researched, branded and clickable app, and presented it to the judges in four minutes." />

                <Caption id="slides" label="09 - Slides" body="The 19 slides we presented to the judges. Scroll through them the way they saw it." />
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
