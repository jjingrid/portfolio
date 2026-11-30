import { AllWorkLink, CaseHead, CaseLayout, Caption } from "../components/Site"
import { BrandMark } from "../components/Marks"
import aftertasteMark from "../assets/aftertaste-mark.png"

const a = (f: string) => "/assets/aftertaste/" + f
const phone = (n: number) => a("phone-" + n + ".webp")

const TOC = [
    { id: "overview", label: "Overview" },
    { id: "challenge", label: "The challenge" },
    { id: "problem", label: "The problem" },
    { id: "users", label: "Who it's for" },
    { id: "pain-points", label: "Pain points" },
    { id: "market", label: "What's out there" },
    { id: "features", label: "Key features" },
    { id: "identity", label: "Visual identity" },
    { id: "outcome", label: "Outcome" },
]

const STATS: [string, string, string][] = [
    ["1 in 3", "Ontarians was born outside Canada.", "Statistics Canada, 2021 Census"],
    ["19", "studies show food nostalgia is one of the strongest triggers for feeling connected to others.", "Frankenbach et al., 2021; Reid et al., 2023"],
    ["10%", "more self-reported loneliness among immigrants than among people born here.", "Statistics Canada, General Social Survey 2018"],
]

type Persona = { name: string; role: string; meta: string; story: string; goal: string; pains: string[] }
const PERSONAS: Persona[] = [
    {
        name: "Sophia",
        role: "The Seeker",
        meta: "23 · University student · Recently moved to Canada",
        story: "She craves the dishes she grew up with, but only remembers fragments: a flavour, a texture, the moment she ate it.",
        goal: "Rediscover childhood dishes and recreate them away from home.",
        pains: ["Can't remember dish names or ingredients", "Family recipes were never written down", "Online recipes don't match her memory"],
    },
    {
        name: "Phoebe",
        role: "The Provider",
        meta: "45 · Working professional · Long-term immigrant, grew up in China",
        story: "She has spent years recreating the dishes of her childhood, and photographs every one she gets right.",
        goal: "Keep the stories behind her recipes and help others find familiar flavours.",
        pains: ["Recipes are scattered across notes and photos", "The memories behind them rarely get saved", "Few people around her relate"],
    },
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

type Feature = { title: string; body: string; solves: string; shots: number[] }
const FEATURES: Feature[] = [
    {
        title: "Story of the day",
        body: "The app opens on one person's food memory, shown as a Polaroid: a street snack from Shanghai, the vendor, the story. It sets the tone before you search for anything, and reminds you that someone else misses a taste too.",
        solves: "Shared experience over content",
        shots: [1],
    },
    {
        title: "Search by memory",
        body: "The search bar asks what you remember, not what it's called. Below it, other people's open requests (\"What was this dessert called?\") let you help someone else while you look.",
        solves: "Can't remember the name",
        shots: [2],
    },
    {
        title: "Ask with clues",
        body: "A request is built from clues: how it tasted (sweet, sticky, crispy), where you had it and roughly when. Clue chips make vague memories structured enough for someone to recognise.",
        solves: "Can't remember the name",
        shots: [3, 4],
    },
    {
        title: "Follow the crumbs, then the replies",
        body: "Your clues are pinned like notes on a board. People reply with what the dish might be, their family recipe and their own story, and you mark the answer as found.",
        solves: "Recipes that don't taste like home",
        shots: [5, 6],
    },
    {
        title: "Build your own memory space",
        body: "Everything you rediscover goes into a scrapbook of your own: photos, ratings, the recipe and a note about who you made it for. It's the part of the app that grows with you.",
        solves: "Recipes and stories scattered",
        shots: [7, 8],
    },
]

export default function Aftertaste() {
    return (
        <CaseLayout
            letter="A"
            toc={TOC}
            decor={<div className="case__decor" style={{ width: 720, height: 460 }}><BrandMark src={aftertasteMark} ratio="1024 / 291" color="#2E1F1E" opacity={0.05} rotate={-8} shiftX={24} shiftY={22} scale={71} /></div>}
        >
            <CaseHead
                label="UX Design · Designathon · 2nd place"
                title="Aftertaste"
                intro={"Some dishes you can't look up. You remember the taste, the street, the person who made it, just not the name. Aftertaste is a community app for finding those dishes again, and keeping the story that comes with them.\n\nWe built it in one day at Rekindle, the UW/UX × UW Blueprint designathon, as a team of four. I worked on the research and the UI."}
                info={[["My role", "Research\nUI design", true], ["Team", "Ron Luo\nWendy Su\nAlice Peng"], ["Timeline", "1 day\nRekindle 2026 · 2nd place"], ["Tools", "Figma", true]]}
            />

            <div className="at-hero">
                {[2, 1, 4].map((n) => <img key={n} src={phone(n)} alt="" width={560} height={1149} />)}
            </div>

            <div className="case-stack">
                <Caption id="challenge" label="01 - The challenge" body="The theme was nostalgia: design from memory. We picked food, because it's the memory that's hardest to get back once you move away." />
                <blockquote className="at-quote">How might we use design and technology to help people preserve, revisit or share the personal moments, places and rituals that shaped who they are?</blockquote>

                <Caption id="problem" label="02 - The problem" body="We wrote eight problem statements, from newcomers who can't find familiar food to families whose recipes were never written down, and narrowed them to one:" />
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

                <Caption id="users" label="03 - Who it's for" body="Two people on either side of the same problem: one is looking for a dish, the other holds the recipe. Both of their journeys dip at the same point, when a memory has to become something you can search for." />
                <div className="grid-2">
                    {PERSONAS.map((p) => (
                        <div className="persona" key={p.name}>
                            <div>
                                <p className="t-title">{p.name}, {p.role}</p>
                                <p className="t-meta">{p.meta}</p>
                            </div>
                            <p className="t-muted ink">{p.story}</p>
                            <div className="persona__row"><p className="t-meta">Goal</p><p className="t-muted ink">{p.goal}</p></div>
                            <div className="persona__row">
                                <p className="t-meta">Pain points</p>
                                <ul>{p.pains.map((x) => <li key={x}>{x}</li>)}</ul>
                            </div>
                        </div>
                    ))}
                </div>

                <Caption id="pain-points" label="04 - Pain points → solutions" body="Each pain point from the research became one part of the app." />
                <div className="pairs">
                    {PAIRS.map(([pain, title, body], i) => (
                        <div key={title}>
                            <p className="t-meta pairs__num">{String(i + 1).padStart(2, "0")}</p>
                            <div className="pairs__pain"><p className="t-meta">Pain point</p><p className="t-title">“{pain}”</p></div>
                            <span className="pairs__arrow" aria-hidden="true">→</span>
                            <div className="pairs__sol"><p className="t-meta at-accent">Solution</p><p className="t-title">{title}</p><p className="t-muted">{body}</p></div>
                        </div>
                    ))}
                </div>

                <Caption id="market" label="05 - What's out there" body="Every tool we looked at either needs a name to start with, or stops once the dish is found. None of them connect you to the people who share the memory." />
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

                <Caption id="features" label="06 - Key features" body="Five screens carry the whole idea, from opening the app to keeping what you found." />
                <div className="features">
                    {FEATURES.map((f, i) => (
                        <div className={"feature" + (i % 2 ? " feature--flip" : "")} key={f.title}>
                            <div className="feature__shots">
                                {f.shots.map((n) => <img key={n} src={phone(n)} alt={f.title + " screen"} width={560} height={1149} loading="lazy" />)}
                            </div>
                            <div className="feature__text">
                                <p className="t-meta">Feature {String(i + 1).padStart(2, "0")}</p>
                                <h3 className="t-section">{f.title}</h3>
                                <p className="t-body">{f.body}</p>
                                <p className="feature__solves"><span className="t-meta">Solves</span>{f.solves}</p>
                            </div>
                        </div>
                    ))}
                </div>

                <Caption id="identity" label="07 - Visual identity" body="We kept it warm and a little handmade: orange, olive and cream, Apple Garamond headings and hand-drawn doodles, so it feels closer to a family recipe book than a search engine." />
                <img className="fig" src={a("brand.jpg")} alt="Aftertaste typography, colours, doodles and logo" loading="lazy" />

                <Caption id="outcome" label="08 - Outcome" body="We placed 2nd at Rekindle. In one day we went from a broad prompt to a researched, branded and clickable app, and presented it to the judges in four minutes." />
            </div>

            <AllWorkLink />
        </CaseLayout>
    )
}
