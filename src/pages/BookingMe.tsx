import * as React from "react"
import BookingScreens from "../components/BookingScreens"
import { AllWorkLink, Caption, CaseLayout, Info, Paras } from "../components/Site"

const TOC = [
    { id: "role", label: "My role" },
    { id: "brief", label: "The question" },
    { id: "research", label: "Research" },
    { id: "heard", label: "What we heard" },
    { id: "decision", label: "Design decision" },
    { id: "testing", label: "Testing" },
    { id: "redesign", label: "Before → after" },
    { id: "next", label: "What’s next" },
]

const STATS: [string, string][] = [
    ["12", "people answered our screener"],
    ["8", "were recruited for interviews (I ran and coded 2)"],
    ["8", "insights, which we synthesized into 6 design implications"],
]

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

const HEARD: [string, string][] = [
    ["Too many places to book", "Each provider has its own app, website or phone line, so people switch between platforms just to make one appointment."],
    ["Appointments slip through", "With bookings spread across different places, it’s easy to forget one."],
    ["Time is the scarce part", "People have very little free time, so being able to pick their own available slot matters more than picking a provider."],
]

export default function BookingMe() {
    return (
        <CaseLayout letter="B" toc={TOC}>
            <div className="bm-cover">
                <BookingScreens />
            </div>

            <div className="bm-title" id="overview">
                <p className="t-meta">UX Research &amp; Design · INF 1611 · Fall 2026</p>
                <p className="bm-wip"><span aria-hidden="true" />Case study in progress. The final design is under review.</p>
                <h1 className="case-title">Booking Me</h1>
                <div className="t-body">
                    <Paras text={"Booking an appointment around your own schedule, not the clinic’s. A team research project for INF 1611 at U of T, from a screener survey and interviews to a tested Figma prototype."} />
                </div>
            </div>

            <Info items={[["My role", "Interview questions & 2 interviews\nReport: background & methods\nUser flow & prototype", true], ["Team", "Lillian Fan\nAisha Khan\nAman Singh", true], ["Timeline", "Fall 2026\nINF 1611 @UofT", true], ["Tools", "Figma\nMicrosoft Teams", true]]} />

            <section className="bm-section" id="brief">
                <Caption label="01 - The question" heading="How do adults book, track and manage their appointments?" body="That was our team’s research question. Under it sat a second one: what gets in the way? I wrote the user experience questions for our interview guide." />
            </section>

            <section className="bm-section" id="research">
                <Caption label="02 - Research" heading="We started by listening." body="A screener survey to find the right people, then one-on-one interviews over Teams. I ran two of them, de-identified the transcripts and coded them, and wrote the background and methodology for our research report." />
                <div className="grid-3">
                    {STATS.map(([n, t]) => (
                        <div className="stat" key={t}><p className="t-section">{n}</p><p className="t-muted">{t}</p></div>
                    ))}
                </div>
            </section>

            <section className="bm-section" id="heard">
                <Caption label="03 - What we heard" heading="Three things kept coming up." />
                <div className="grid-3">
                    {HEARD.map(([title, text]) => (
                        <div className="card" key={title}>
                            <p className="t-title">{title}</p>
                            <p className="t-muted">{text}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bm-section" id="decision">
                <Caption label="04 - Design decision" heading="Most booking apps ask “who?” first. Our persona’s real question was “when?”" body="One of our personas works full time and is only free after 5pm. Picking a provider first meant clicking through calendars that never had an evening slot. So the flow starts with your free time, then shows only the providers who are open when you are." />
            </section>

            <section className="bm-section" id="testing">
                <Caption label="05 - Testing" heading="15 screens, 8 rounds of testing." body="I refined the user flow, fixed the wireframes against it, and built the prototype’s interactions. We tested it one-on-one with 8 people, one per round, and changed it between rounds. Each tester walked the golden path, booking an appointment from start to finish. Across all 8 rounds, average task completion was 90%." />
            </section>

            <section className="bm-section" id="redesign">
                <Caption label="06 - Before → after" heading="What changed after testing" body="Nine screens, before and after the rounds of testing." />
                <div className="ba">
                    {STEPS.map(([name, said, fix], i) => (
                        <div className="ba__row" key={name}>
                            <div className="ba__text">
                                <p className="t-meta">{String(i + 1).padStart(2, "0")} · {name}</p>
                                <p className="ba__said">{said}</p>
                                <p className="ba__fix">{fix}</p>
                            </div>
                            <figure className="ba__shot ba__shot--before"><img src={"/assets/booking/step-" + (i + 1) + "-before.jpg"} alt={name + ", before"} width={390} height={836} loading="lazy" /><figcaption>Before</figcaption></figure>
                            <figure className="ba__shot"><img src={"/assets/booking/step-" + (i + 1) + "-after.jpg"} alt={name + ", after"} width={402} height={874} loading="lazy" /><figcaption>After</figcaption></figure>
                        </div>
                    ))}
                </div>
            </section>

            <section className="bm-section" id="next">
                <Caption label="07 - What’s next" body="A new version is in progress. The full case study, with the research report and prototype screens, is coming soon." />
            </section>

            <AllWorkLink />
        </CaseLayout>
    )
}
