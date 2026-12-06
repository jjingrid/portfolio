import PhoneTrio from "../components/PhoneTrio"
import KeyScreens, { type KeyScreen } from "../components/KeyScreens"
import { ProjectNavigation, CaseLayout, Caption, Info } from "../components/Site"

const screen = (n: number) => "/assets/booking/step-" + n + "-after.webp"
const before = (n: number) => "/assets/booking/step-" + n + "-before.jpg"

const TOC = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem" },
    { id: "idea", label: "The idea" },
    { id: "screens", label: "Key screens" },
    { id: "testing", label: "Testing" },
    { id: "design", label: "Final design" },
    { id: "next", label: "What’s next" },
]

// the order of a booking: most apps vs OneBook
const ORDER: [string, string[]][] = [
    ["Most booking apps", ["Pick a clinic", "Open its calendar", "Hunt for a slot that fits"]],
    ["OneBook", ["Say when you’re free", "See clinics that fit", "Pick a time"]],
]

// the before/after rows shown open; the rest sit behind "see all"
const KEY_STEPS = [0, 2, 6, 8]

const RESEARCH: [string, string][] = [
    ["12", "people answered our screener"],
    ["8", "were recruited for interviews"],
    ["2", "interviews I ran, de-identified and coded"],
    ["8 → 6", "insights, synthesized into 6 design implications"],
]

const HEARD: [string, string][] = [
    ["Too many places to book", "Each provider has its own app, website or phone line, so people switch between platforms just to make one appointment."],
    ["Appointments slip through", "With bookings spread across different places, it’s easy to forget one."],
    ["Time is the scarce part", "People have very little free time, so picking their own available slot matters more than picking a provider."],
]

// the screens that carry the idea, with the part each one is about
const anim = (name: string) => "/assets/booking/anim-" + name + ".webp"
const KEY: KeyScreen[] = [
    {
        label: "Your free time", title: "Say when you’re free",
        text: "Pick a day first, and only then do the hours appear. Tap a start and an end, and the hours in between fill in, so it reads as free time, not an appointment. The button says it back.",
        frames: [{ src: anim("free-0"), taps: [[50, 30]] }, { src: anim("free-1"), taps: [[32.5, 51.3], [85, 63.8]] }, { src: screen(3) }],
    },
    {
        label: "Choose a clinic", title: "Only clinics that fit",
        text: "Every clinic shows how many of its times fit your hours. The pins on the map are named like the list, and picking one highlights both.",
        frames: [{ src: anim("clinic-0"), taps: [[50, 65.5]] }, { src: screen(4) }],
    },
    {
        label: "Choose a time", title: "Times inside your window",
        text: "Your free time stays pinned at the top. Fully booked times are crossed out, and the one you pick is clearly selected. The button names it.",
        frames: [{ src: anim("time-0"), taps: [[50, 54.7]] }, { src: screen(7) }],
    },
    {
        label: "Home", title: "Every booking in one week",
        text: "Back home, the new appointment slots into your week next to everything else you’ve booked, marked New.",
        frames: [{ src: screen(1) }, { src: anim("home-1") }],
    },
]

const TESTING: [string, string][] = [["8", "rounds of one-on-one testing"], ["8", "people, one per round"], ["90%", "average task completion"], ["15", "screens in the prototype"]]

// the 9 screens we changed after testing: [name, what testers ran into, what changed]
const STEPS: [string, string, string][] = [
    ["Home", "Testers couldn’t tell if the calendar showed open slots or their own bookings.", "A labelled week of your bookings, with the next appointment big at the top."],
    ["Appointment type", "Five identical grey cards tired people out early.", "Short rows with examples you can scan, and “Step 1 of 7” from the start."],
    ["Your free time", "“Why pick a time twice?” and no clear selected day.", "Pick a day first, then drag the range of hours you’re free."],
    ["Choose a clinic", "People tapped a pin, then the list, to check they matched.", "Pins named like the list, and how many times fit your hours."],
    ["Clinic details", "Continue got lost next to Call, Text and Email.", "One “Book” button; contact options became small links."],
    ["Select a service", "Long, dense cards when people were already tired.", "One short card per service: price, length and one plain line."],
    ["Choose a time", "Taken times looked disabled and nothing looked selected.", "One list: fully booked times crossed out, your free time shown on top."],
    ["Review booking", "Everything had the same weight.", "One card, every Edit jumps straight back, a clear cancellation deadline."],
    ["Booking confirmed", "Two big buttons competed for attention.", "The time is the biggest thing on screen, with one main button."],
]

// Owen books a physio visit, every screen: [title, what happens] — screen n = index + 1
const STORY: [string, string][] = [
    ["Check the week", "Sees what’s booked, taps Book an appointment."],
    ["Pick a type", "Physiotherapy."],
    ["Say when he’s free", "Picks Thursday and his free hours."],
    ["Pick a clinic", "Each clinic shows how many times fit."],
    ["Check the clinic", "Details, then one Book button."],
    ["Pick a service", "Initial assessment, $90."],
    ["Choose a time", "Only times in his window. He takes 6:15."],
    ["Review", "One card, then Confirm booking."],
    ["Booked", "The time is the first thing he sees."],
]

function baRow(i: number) {
    const [name, said, fix] = STEPS[i]
    return (
        <div className="ba__row" key={name}>
            <div className="ba__text">
                <p className="t-meta">{String(i + 1).padStart(2, "0")} · {name}</p>
                <p className="ba__said">{said}</p>
                <p className="ba__fix">{fix}</p>
            </div>
            <figure className="ba__shot ba__shot--before"><img src={before(i + 1)} alt={name + ", before"} width={390} height={836} loading="lazy" /><figcaption>Before · Team</figcaption></figure>
            <figure className="ba__shot"><img src={screen(i + 1)} alt={name + ", after"} width={402} height={874} loading="lazy" /><figcaption>After · My redesign</figcaption></figure>
        </div>
    )
}

export default function BookingMe() {
    return (
        <CaseLayout letter="O" toc={TOC}>
            <section className="case-head" id="overview">
                <div className="at-intro">
                    <div className="at-intro__text">
                        <p className="t-meta">UX Research &amp; Design · INF 1611 · Fall 2026</p>
                        <h1 className="case-title">OneBook</h1>
                        <p className="bm-wip"><span aria-hidden="true" />Case study in progress</p>
                        <div className="t-body">
                            <p>Owen works full time and is only free after 5 pm. Most booking apps make him pick a clinic first, then hunt through calendars for an evening slot.</p>
                            <p>OneBook starts with when you’re free, then shows only the clinics and times that fit.</p>
                            <p>The research and the first prototype were a team effort. The colour redesign is my own work.</p>
                        </div>
                    </div>
                    <div className="at-hero">
                        <PhoneTrio screens={[1, 2, 3, 4, 5, 6, 7, 8, 9].map(screen)} label="OneBook app screens" ratio={[402, 874]} />
                    </div>
                </div>
                <Info items={[["My role", "UX Research\nUI Design\nPrototyping", true], ["Team", "Lillian Fan\nAisha Khan\nAman Singh"], ["Timeline", "Fall 2026"], ["Tools", "Figma\nMicrosoft Teams", true]]} />
            </section>

            <div className="case-stack at-stack bm-stack">
                <Caption id="problem" label="01 - Problem" heading="Booking is scattered, and time is short" body="Our team’s research question for INF 1611 at U of T was how adults book, track and manage their appointments. I wrote the user experience questions for our interview guide, ran two of the interviews, coded them, and wrote the background and methodology for our report." />
                <div className="grid-4">
                    {RESEARCH.map(([n, t]) => <div className="stat" key={t}><p className="t-section">{n}</p><p className="t-muted">{t}</p></div>)}
                </div>
                <div className="at-sub"><h3 className="t-section">Three things kept coming up</h3></div>
                <div className="grid-3">
                    {HEARD.map(([title, text]) => (
                        <div className="card" key={title}>
                            <p className="t-title">{title}</p>
                            <p className="t-muted">{text}</p>
                        </div>
                    ))}
                </div>

                <Caption id="idea" label="02 - The idea" heading="Start with when, not who" body="Most booking apps ask “who?” first. For someone like Owen, the real question is “when?” So we flipped the order." />
                <div className="bm-order">
                    {ORDER.map(([name, steps]) => (
                        <div className="bm-order__row" key={name}>
                            <p className="t-meta">{name}</p>
                            <ol>{steps.map((st) => <li key={st}>{st}</li>)}</ol>
                        </div>
                    ))}
                </div>

                <Caption id="screens" label="03 - Key screens" heading="Four screens that do the work" body="From my colour redesign." />
                <KeyScreens items={KEY} />

                <Caption id="testing" label="04 - Testing" heading="Eight rounds, one person each" body="We tested our team’s prototype one-on-one with 8 people, one per round. For it, I refined the user flow, fixed the wireframes against it and built the interactions. Each tester walked the golden path, booking an appointment from start to finish." />
                <div className="grid-4 at-outcome">
                    {TESTING.map(([n, t]) => <div className="stat" key={t}><p className="t-section">{n}</p><p className="t-muted">{t}</p></div>)}
                </div>
                <div className="at-sub"><h3 className="t-section">What testers ran into, and what changed</h3><p className="t-body">Before is the team prototype we tested. After is my colour redesign, which I designed and built on my own.</p></div>
                <div className="ba">{KEY_STEPS.map(baRow)}</div>
                <details className="cmp-more">
                    <summary>See the other 5 screens</summary>
                    <div className="ba">{STEPS.map((_, i) => i).filter((i) => !KEY_STEPS.includes(i)).map(baRow)}</div>
                </details>

                <Caption id="design" label="05 - Final design" heading="Owen books a physio visit" body="Every screen of my colour redesign, which I designed and built on my own." />
                <div className="bm-flow">
                    {STORY.map(([title, text], i) => (
                        <div className="bm-flow__step" key={title}>
                            <span className="flow__num">{i + 1}</span>
                            <p className="flow__title">{title}</p>
                            <p className="flow__text">{text}</p>
                            <img className="flow__screen" src={screen(i + 1)} alt={title + " screen"} width={402} height={874} loading="lazy" />
                        </div>
                    ))}
                </div>

                <Caption id="next" label="06 - What’s next" heading="Still in progress" body="The visual design is still being refined. The research report and a full prototype walkthrough will be added here." />
            </div>

            <ProjectNavigation />
        </CaseLayout>
    )
}
