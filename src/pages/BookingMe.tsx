import PhoneTrio from "../components/PhoneTrio"
import KeyScreens, { type KeyScreen } from "../components/KeyScreens"
import { ProjectNavigation, CaseLayout, Caption, Info } from "../components/Site"

const screen = (n: number) => "/assets/booking/step-" + n + "-after.webp"
const before = (n: number) => "/assets/booking/step-" + n + "-before.jpg"

const TOC = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem" },
    { id: "idea", label: "The idea" },
    { id: "testing", label: "Testing & redesign" },
    { id: "design", label: "Booking walkthrough" },
    { id: "next", label: "What’s next" },
]

// the order of a booking: most apps vs OneBook
const ORDER: [string, string[]][] = [
    ["Clinic-first booking", ["Pick a clinic", "Open its calendar", "Hunt for a slot that fits"]],
    ["OneBook", ["Say when you’re free", "See clinics that fit", "Pick a time"]],
]

const AVAILABILITY_STEP = 2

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
        label: "Choose a clinic", title: "Only clinics that fit",
        text: "Restore has three openings between 5 and 8 pm. Showing the count lets Owen compare clinics before opening another calendar. The map pins use the same names as the list.",
        frames: [{ src: anim("clinic-0"), taps: [[50, 65.5]] }, { src: screen(4) }],
    },
    {
        label: "Choose a time", title: "Times inside your window",
        text: "Owen’s 5–8 pm window stays visible while he picks 6:15 pm. Fully booked slots have their own label, and the button repeats the selected start time.",
        frames: [{ src: anim("time-0"), taps: [[50, 54.7]] }, { src: screen(7) }],
    },
]

// the 9 screens we changed after testing: [name, what testers ran into, what changed]
const STEPS: [string, string, string][] = [
    ["Home", "Testers couldn’t tell if the calendar showed open slots or their own bookings.", "A labelled week of your bookings, with the next appointment big at the top."],
    ["Appointment type", "Five identical grey cards tired people out early.", "Short rows with examples you can scan, and “Step 1 of 7” from the start."],
    ["Your free time", "“Why pick a time twice?” and no clear selected day.", "Choose a day and mark the hours you’re free. The button repeats that range. The specific appointment time comes later."],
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
                            <p>Owen works full time and is only free after 5 pm. To book physiotherapy, he has to check individual clinic calendars for an evening slot.</p>
                            <p>OneBook starts with when you’re free, then shows only the clinics and times that fit.</p>
                            <p>On the team prototype, I refined the booking flow, revised the wireframes and built the interactions. I then designed and built the next iteration independently.</p>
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

                <Caption id="idea" label="02 - The idea" heading="Start with when, not who" body="Interview participants described fitting appointments into limited free time. We moved availability to the start so Owen could see which clinics had an evening slot before opening individual calendars." />
                <div className="bm-order">
                    {ORDER.map(([name, steps]) => (
                        <div className="bm-order__row" key={name}>
                            <p className="t-meta">{name}</p>
                            <ol>{steps.map((st) => <li key={st}>{st}</li>)}</ol>
                        </div>
                    ))}
                </div>

                <Caption id="testing" label="03 - Testing &amp; redesign" heading="Why pick a time twice?" body="Eight people tested the team prototype one-on-one, each booking an appointment from start to finish. We recorded 90% average task completion for that prototype. A tester’s question showed where the flow needed work: “Why pick a time twice?”" />
                <div className="ba">{baRow(AVAILABILITY_STEP)}</div>
                <p className="t-body">In my redesign, “Pick a range” gives people with a fixed window a way to narrow the search. “Any time” lets people with flexible schedules skip that filter. Once they choose a clinic, they can pick a time for the actual appointment.</p>

                <div className="at-sub"><h3 className="t-section">From a free evening to a 6:15 appointment</h3></div>
                <KeyScreens items={KEY} />

                <details className="cmp-more">
                    <summary>See the other eight before-and-after screens</summary>
                    <div className="ba">{STEPS.map((_, i) => i).filter((i) => i !== AVAILABILITY_STEP).map(baRow)}</div>
                </details>

                <Caption id="design" label="04 - Booking walkthrough" heading="Owen books a physio visit" body="In this scenario, Owen is free Thursday from 5 to 8 pm. He chooses Restore Physiotherapy and books the 6:15 pm slot." />
                <details className="cmp-more">
                    <summary>See the full nine-screen walkthrough</summary>
                    <p className="t-body">The availability screen shows a daytime sample range. The clinic and time screens show Owen’s evening booking.</p>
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
                </details>

                <Caption id="next" label="05 - What’s next" heading="Test the two time decisions" body="In the next usability round, I’d ask people to explain what they’re choosing at each time step. I’d also give them a day with no matching openings to see whether they can change their availability and recover the booking." />
            </div>

            <ProjectNavigation />
        </CaseLayout>
    )
}
