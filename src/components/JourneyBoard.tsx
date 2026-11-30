/**
 * Personas and journey maps on one board: two persona cards side by side, then each person's
 * journey with its emotion curve, the pain point at every stage, and how Aftertaste answers it.
 */

type Persona = {
    key: string
    tag: string
    name: string
    initial: string
    color: string
    quote: string
    meta: string[]
    story: string
    goals: string[]
    needs: string[]
    pains: string[]
    behaviour: string[]
}

type Stage = { name: string; emoji: string; mood: number; pain: string; solution: string }

const PERSONAS: Persona[] = [
    {
        key: "sophia",
        tag: "Persona 1 · The Seeker",
        name: "Sophia",
        initial: "S",
        color: "#e8962e",
        quote: "Reconnect with the past through taste.",
        meta: ["23 · University student", "Recently moved to Canada"],
        story: "Away from her family, she craves the dishes she grew up eating, but only remembers fragments of their flavours, textures and the moments around them.",
        goals: ["Rediscover childhood dishes", "Recreate familiar flavours away from home", "Reconnect with her cultural roots"],
        needs: ["Memory-based recipe discovery", "Authentic, personal recipe variations", "Accessible cooking instructions"],
        pains: ["Can't remember dish names or ingredients", "Family recipes are often undocumented", "Online recipes don't match her memories"],
        behaviour: ["Searches online with vague descriptions", "Asks family members for recipes", "Tries different versions of familiar dishes"],
    },
    {
        key: "phoebe",
        tag: "Persona 2 · The Provider",
        name: "Phoebe",
        initial: "P",
        color: "#8f9d33",
        quote: "Preserve the past and pass it forward.",
        meta: ["45 · Working professional", "Long-term immigrant, grew up in China"],
        story: "She loves recreating dishes from her childhood and photographs every one she gets right, but her recipes and memories are scattered across different places.",
        goals: ["Document rediscovered childhood recipes", "Preserve the stories behind meaningful dishes", "Help others rediscover familiar flavours"],
        needs: ["Easy recipe and memory documentation", "A personal collection of meaningful dishes", "A community with shared cultural memories"],
        pains: ["Recipes are scattered across notes and photos", "Emotional memories are rarely saved with recipes", "Few chances to share with people who relate"],
        behaviour: ["Photographs homemade dishes", "Experiments with traditional recipes", "Shares food discoveries with friends and family"],
    },
]

const JOURNEYS: Record<string, Stage[]> = {
    sophia: [
        { name: "Nostalgic trigger", emoji: "🥹", mood: 0.82, pain: "Limited recollection of the dish", solution: "Story of the day sparks and shares memories" },
        { name: "Search online", emoji: "🤔", mood: 0.74, pain: "Hard to search without knowing the name", solution: "Search by memory: taste, place, when" },
        { name: "Compare recipes", emoji: "😞", mood: 0.12, pain: "Too many variations, no personal context", solution: "Replies from people who share the memory" },
        { name: "Recreate the dish", emoji: "😐", mood: 0.4, pain: "Unfamiliar ingredients, unclear instructions", solution: "Family versions shared as recipe & story" },
        { name: "Reflect on taste", emoji: "🙁", mood: 0.28, pain: "Hard to recreate the remembered flavour", solution: "Keep each attempt and its story in your memory space" },
    ],
    phoebe: [
        { name: "Rediscover a dish", emoji: "😋", mood: 0.62, pain: "The original recipe can be hard to trace", solution: "Clue-based requests the community can answer" },
        { name: "Reconnect with memory", emoji: "🥰", mood: 0.88, pain: "Emotions and senses are hard to capture", solution: "Posts pair the recipe with its story and photos" },
        { name: "Document recipe", emoji: "🙁", mood: 0.32, pain: "Information scattered across different tools", solution: "One memory space for recipe, photo and story" },
        { name: "Share with others", emoji: "😌", mood: 0.6, pain: "Hard to reach people with similar memories", solution: "Replies that reconnect strangers through a taste" },
        { name: "Revisit records", emoji: "🙁", mood: 0.1, pain: "Old records get buried or forgotten", solution: "A scrapbook that keeps every dish easy to find" },
    ],
}

function List({ title, items }: { title: string; items: string[] }) {
    return (
        <div className="jb-card__list">
            <p className="jb-card__h">{title}</p>
            <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
    )
}

function Curve({ stages, color }: { stages: Stage[]; color: string }) {
    const n = stages.length
    const x = (i: number) => ((i + 0.5) / n) * 100
    const y = (m: number) => 8 + (1 - m) * 84
    const line = stages.map((s, i) => (i ? "L" : "M") + x(i) + " " + y(s.mood)).join(" ")
    return (
        <div className="jr__curve">
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <path d={line + ` L${x(n - 1)} 100 L${x(0)} 100 Z`} fill={color} opacity="0.12" />
                <path d={line} fill="none" stroke={color} strokeWidth="2" vectorEffect="non-scaling-stroke" />
            </svg>
            {stages.map((s, i) => (
                <span key={i} className="jr__emoji" style={{ left: x(i) + "%", top: y(s.mood) + "%" }}>{s.emoji}</span>
            ))}
            <span className="jr__axis jr__axis--top">Good</span>
            <span className="jr__axis jr__axis--bottom">Bad</span>
        </div>
    )
}

export default function JourneyBoard() {
    return (
        <div className="jb">
            <div className="jb__personas">
                {PERSONAS.map((p) => (
                    <div className="jb-card" key={p.key} style={{ ["--c" as string]: p.color }}>
                        <span className="jb__chip">{p.tag}</span>
                        <div className="jb-card__body">
                            <div className="jb-card__who">
                                <p className="jb-card__quote">“{p.quote}”</p>
                                <span className="jb-card__avatar" aria-hidden="true">{p.initial}</span>
                                <p className="jb-card__name">{p.name}</p>
                                {p.meta.map((m) => <p className="jb-card__meta" key={m}>{m}</p>)}
                            </div>
                            <div className="jb-card__lists">
                                <p className="jb-card__story">{p.story}</p>
                                <List title="Goal" items={p.goals} />
                                <List title="Need" items={p.needs} />
                                <List title="Pain points" items={p.pains} />
                            </div>
                        </div>
                        <div className="jb-card__foot"><List title="Behaviour" items={p.behaviour} /></div>
                    </div>
                ))}
            </div>

            <div className="jb__journeys">
                <span className="jb__chip jb__chip--plain">User journey map</span>
                <div className="jb__scroll">
                    {PERSONAS.map((p) => {
                        const stages = JOURNEYS[p.key]
                        return (
                            <div className="jr" key={p.key} style={{ ["--c" as string]: p.color }}>
                                <p className="jr__who"><span className="jb-card__avatar jb-card__avatar--sm">{p.initial}</span>{p.name}’s journey</p>
                                <div className="jr__grid">
                                    <p className="jr__label">Stage</p>
                                    {stages.map((s) => <p className="jr__stage" key={s.name}>{s.name}</p>)}
                                    <p className="jr__label">Emotion</p>
                                    <div className="jr__span"><Curve stages={stages} color={p.color} /></div>
                                    <p className="jr__label">Pain point</p>
                                    {stages.map((s) => <p className="jr__pain" key={s.pain}>{s.pain}</p>)}
                                    <p className="jr__label jr__label--sol">Aftertaste</p>
                                    {stages.map((s) => <p className="jr__sol" key={s.solution}><span aria-hidden="true">↓</span>{s.solution}</p>)}
                                </div>
                            </div>
                        )
                    })}
                </div>
            </div>
        </div>
    )
}
