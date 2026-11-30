import * as React from "react"
import BookingPreview from "../components/BookingPreview"
import { AllWorkLink, Caption, CaseLayout, Info, Paras } from "../components/Site"

const TOC = [
    { id: "role", label: "My role" },
    { id: "brief", label: "The question" },
    { id: "research", label: "Research" },
    { id: "heard", label: "What we heard" },
    { id: "decision", label: "Design decision" },
    { id: "testing", label: "Testing" },
    { id: "next", label: "What’s next" },
]

const STATS: [string, string][] = [
    ["12", "people answered our screener"],
    ["8", "were recruited for interviews (I ran and coded 2)"],
    ["8", "insights, which we synthesized into 6 design implications"],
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
                <BookingPreview speed={0.75} accent="#C2456E" label="Early prototype · New version in progress" />
            </div>

            <div className="bm-title" id="overview">
                <p className="t-meta">UX Research &amp; Design · INF 1611 · Fall 2026</p>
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

            <section className="bm-section" id="next">
                <Caption label="06 - What’s next" body="A new version is in progress. The full case study, with the research report and prototype screens, is coming soon." />
            </section>

            <AllWorkLink />
        </CaseLayout>
    )
}
