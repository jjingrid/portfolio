import * as React from "react"
import { AllWorkLink, CaseHead, CaseLayout, Caption } from "../components/Site"
import { BrandMark } from "../components/Marks"
import aftertasteMark from "../assets/aftertaste-mark.png"

const a = (f: string) => "/assets/aftertaste/" + f

const TOC = [
    { id: "overview", label: "Overview" },
    { id: "brief", label: "The brief" },
    { id: "problem", label: "The problem" },
    { id: "research", label: "Research" },
    { id: "users", label: "Who it's for" },
    { id: "market", label: "What's out there" },
    { id: "design", label: "The design" },
    { id: "outcome", label: "Outcome" },
]

const QUESTIONS = [
    "How do people who've moved away from home experience losing foods tied to their memories?",
    "Would connecting with others who share those foods help?",
    "When people miss a food now, what do they do?",
    "What kinds of social interactions fit into their schedules?",
]

const STATS: [string, string, string][] = [
    ["1 in 3", "Ontarians was born outside Canada.", "Statistics Canada 2021 Census"],
    ["19", "studies show food nostalgia is one of the strongest triggers for feeling connected to others.", "Frankenbach et al., 2021; Reid et al., 2023"],
    ["10%", "more self-reported loneliness among immigrants than among people born here.", "Statistics Canada, General Social Survey 2018"],
]

const Fig = ({ file, alt, caption }: { file: string; alt: string; caption?: string }) => (
    <figure className="fig-block">
        <img className="fig" src={a(file)} alt={alt} loading="lazy" />
        {caption && <figcaption className="t-meta">{caption}</figcaption>}
    </figure>
)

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

            <div className="case-cover">
                <Caption first id="brief" label="01 - The brief" body="The theme was nostalgia: design from memory. The prompt asked how design and technology could help people preserve, revisit or share the moments, places and rituals that shaped them. We picked food, because it's the memory that's hardest to get back once you move away." />
                <Fig file="screens-1.jpg" alt="Four Aftertaste screens: home, search, a draft post and the published post" caption="Story of the day · Search by memory · Ask the community · Your request is live" />
            </div>

            <div className="case-stack">
                <Caption id="problem" label="02 - The problem" body="We wrote eight problem statements and kept one: younger generations struggle to recreate family dishes, because cooking knowledge is passed down by hand, not written down." />
                <Fig file="problems.jpg" alt="Eight problem statements, with the chosen one highlighted" />

                <Caption id="research" label="03 - Research" body="Four questions guided the research:" />
                <div className="rows">
                    {QUESTIONS.map((q, i) => (
                        <div key={i}>
                            <p className="t-meta num">{String(i + 1).padStart(2, "0")}</p>
                            <p className="t-nav grow">{q}</p>
                        </div>
                    ))}
                </div>
                <div className="grid-3">
                    {STATS.map(([n, text, src]) => (
                        <div className="stat" key={n}>
                            <p className="t-section">{n}</p>
                            <p className="t-muted ink">{text}</p>
                            <p className="t-meta">{src}</p>
                        </div>
                    ))}
                </div>

                <Caption id="users" label="04 - Who it's for" body="Two people, on either side of the same problem. Sophia just moved here for school and only remembers fragments of the dishes she grew up with. Phoebe has spent years recreating hers, but the recipes and the stories behind them are scattered across notes and photos. Both journeys dip at the same point: when a memory has to become something you can search for." />
                <Fig file="persona-sophia.jpg" alt="Persona: Sophia, the Seeker" />
                <Fig file="persona-phoebe.jpg" alt="Persona: Phoebe, the Provider" />
                <Fig file="journey-sophia.jpg" alt="Sophia's journey map" />
                <Fig file="journey-phoebe.jpg" alt="Phoebe's journey map" />

                <Caption id="market" label="05 - What's out there" body="Google and AI chatbots need a name to start with. r/TipOfMyFork gets close, but the posts are unstructured and the conversation ends once the dish is named. Recipe apps save recipes you already know. Nothing helps you go from a fuzzy memory to a dish, and then to the people who share it." />
                <Fig file="competitive.jpg" alt="Competitive analysis table" />
                <Fig file="competitors.jpg" alt="Screens from CookBook, Reddit, Google and Rednote" />

                <Caption id="design" label="06 - The design" body={"Instead of a dish name, you search with what you remember: the taste, the place, when you last had it. People who know the same food reply with clues, recipes and their own stories, and what you find goes into a memory space of your own.\n\nWe kept it warm and a little handmade: orange, olive and cream, Apple Garamond headings and hand-drawn doodles, so it feels closer to a family recipe book than a search engine."} />
                <Fig file="brand.jpg" alt="Aftertaste typography, colours, doodles and logo" />
                <Fig file="screens-2.jpg" alt="Published post, community replies and the collected memories space" caption="Follow the crumbs · Community replies · Build your own memory space" />

                <Caption id="outcome" label="07 - Outcome" body="We placed 2nd at Rekindle. In one day we went from a broad prompt to a researched, branded and clickable app, and presented it to the judges in four minutes." />
            </div>

            <AllWorkLink />
        </CaseLayout>
    )
}
