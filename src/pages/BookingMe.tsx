import PhoneTrio from "../components/PhoneTrio"
import AnnotatedScreens, { type Note } from "../components/AnnotatedScreens"
import { ProjectNavigation, CaseLayout, Caption, Info } from "../components/Site"

const screen = (n: number) => "/assets/booking/step-" + n + "-after.webp"
const before = (n: number) => "/assets/booking/step-" + n + "-before.jpg"

const TOC = [
    { id: "overview", label: "Overview" },
    { id: "challenge", label: "Challenge" },
    { id: "research", label: "Research" },
    { id: "findings", label: "Key findings" },
    { id: "decisions", label: "Design decisions" },
    { id: "testing", label: "Testing" },
    { id: "design", label: "Final design" },
    { id: "next", label: "What’s next" },
]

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

// the availability screen, annotated with what changed after testing
const TIME_NOTES: Note[] = [
    { side: "right", phone: 0, top: 12, dot: [14, 16.6], title: "Step 2 of 7", text: "A progress bar on every booking screen, so you know how much is left." },
    { side: "left", phone: 0, top: 26, dot: [50, 25], title: "One day at a time", text: "Pick a day first. The hours come after, so there’s one decision at a time." },
    { side: "right", phone: 0, top: 56, dot: [69, 64], title: "A window, not a slot", text: "Pick a start and an end. The hours in between are shaded, so it reads as free time." },
    { side: "left", phone: 0, top: 84, dot: [10, 92], title: "The button says it back", text: "“Continue with 9 am – 5 pm.” The exact appointment time comes later." },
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

// Owen books a physio visit: [screen, title, what happens]
const STORY: [number, string, string][] = [
    [1, "Check the week", "Owen sees what’s booked, then taps Book an appointment."],
    [3, "Say when he’s free", "He picks Thursday and his free hours."],
    [4, "Pick a clinic", "Each clinic shows how many times fit."],
    [7, "Choose a time", "Only times inside his window. He takes 6:15."],
]
const STORY_END: [number, string, string] = [9, "Booked", "The time is the first thing he sees."]

export default function BookingMe() {
    return (
        <CaseLayout letter="B" toc={TOC}>
            <section className="case-head" id="overview">
                <div className="at-intro">
                    <div className="at-intro__text">
                        <p className="t-meta">UX Research &amp; Design · INF 1611 · Fall 2026</p>
                        <h1 className="case-title">Booking Me</h1>
                        <p className="bm-wip"><span aria-hidden="true" />Case study in progress</p>
                        <div className="t-body">
                            <p>Owen works full time and is only free after 5 pm. Most booking apps make him pick a clinic first, then hunt through calendars for an evening slot.</p>
                            <p>Booking Me starts with when you’re free, then shows only the clinics and times that fit.</p>
                        </div>
                    </div>
                    <div className="at-hero">
                        <PhoneTrio screens={[1, 2, 3, 4, 5, 6, 7, 8, 9].map(screen)} label="Booking Me app screens" />
                    </div>
                </div>
                <Info items={[["My role", "UX Research\nPrototyping", true], ["Team", "Lillian Fan\nAisha Khan\nAman Singh"], ["Timeline", "Fall 2026"], ["Tools", "Figma\nMicrosoft Teams", true]]} />
            </section>

            <div className="case-stack at-stack">
                <Caption id="challenge" label="01 - Challenge" heading="How do adults book, track and manage their appointments?" body="That was our team’s research question for INF 1611 at U of T. Under it sat a second one: what gets in the way? I wrote the user experience questions for our interview guide." />

                <Caption id="research" label="02 - Research" heading="We started by listening" body="A screener survey to find the right people, then one-on-one interviews over Teams. I ran two of them, de-identified and coded the transcripts, and wrote the background and methodology for our research report." />
                <div className="grid-4">
                    {RESEARCH.map(([n, t]) => <div className="stat" key={t}><p className="t-section">{n}</p><p className="t-muted">{t}</p></div>)}
                </div>

                <Caption id="findings" label="03 - Key findings" heading="Three things kept coming up" />
                <div className="grid-3">
                    {HEARD.map(([title, text]) => (
                        <div className="card" key={title}>
                            <p className="t-title">{title}</p>
                            <p className="t-muted">{text}</p>
                        </div>
                    ))}
                </div>

                <Caption id="decisions" label="04 - Design decisions" heading="Start with when, not who" body="Most booking apps ask “who?” first. For someone like Owen, the real question is “when?” So the flow asks for your free time before anything else, and every screen after it only shows what fits." />
                <AnnotatedScreens screens={[screen(3)]} notes={TIME_NOTES} alt={["When are you free screen"]} />

                <Caption id="testing" label="05 - Testing" heading="Eight rounds, one person each" body="I refined the user flow, fixed the wireframes against it, and built the prototype’s interactions. Each tester walked the golden path, booking an appointment from start to finish, and we changed the design between rounds." />
                <div className="grid-4 at-outcome">
                    {TESTING.map(([n, t]) => <div className="stat" key={t}><p className="t-section">{n}</p><p className="t-muted">{t}</p></div>)}
                </div>
                <div className="at-sub"><h3 className="t-section">What changed after testing</h3><p className="t-body">Nine screens, before and after.</p></div>
                <div className="ba">
                    {STEPS.map(([name, said, fix], i) => (
                        <div className="ba__row" key={name}>
                            <div className="ba__text">
                                <p className="t-meta">{String(i + 1).padStart(2, "0")} · {name}</p>
                                <p className="ba__said">{said}</p>
                                <p className="ba__fix">{fix}</p>
                            </div>
                            <figure className="ba__shot ba__shot--before"><img src={before(i + 1)} alt={name + ", before"} width={390} height={836} loading="lazy" /><figcaption>Before</figcaption></figure>
                            <figure className="ba__shot"><img src={screen(i + 1)} alt={name + ", after"} width={402} height={874} loading="lazy" /><figcaption>After</figcaption></figure>
                        </div>
                    ))}
                </div>

                <Caption id="design" label="06 - Final design" heading="Owen books a physio visit" />
                <div className="flow flow--plain">
                    {STORY.map(([n, title, text], i) => (
                        <div className="flow__step" key={title}>
                            <span className="flow__num">{i + 1}</span>
                            <p className="flow__title">{title}</p>
                            <p className="flow__text">{text}</p>
                            <img className="flow__screen" src={screen(n)} alt={title + " screen"} width={402} height={874} loading="lazy" />
                        </div>
                    ))}
                    <div className="flow__step flow__step--end">
                        <span className="flow__num">5</span>
                        <p className="flow__title">{STORY_END[1]}</p>
                        <p className="flow__text">{STORY_END[2]}</p>
                        <img className="flow__screen" src={screen(STORY_END[0])} alt={STORY_END[1] + " screen"} width={402} height={874} loading="lazy" />
                    </div>
                </div>

                <Caption id="next" label="07 - What’s next" heading="Still in progress" body="The visual design is still being refined. The research report and a full prototype walkthrough will be added here." />
            </div>

            <ProjectNavigation />
        </CaseLayout>
    )
}
