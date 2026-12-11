import { useEffect } from "react"
import PhoneTrio from "../components/PhoneTrio"
import KeyScreens, { type KeyScreen } from "../components/KeyScreens"
import { ProjectNavigation, CaseLayout, Caption, Info } from "../components/Site"

const screen = (n: number) => "/assets/booking/step-" + n + "-after.webp"
const before = (n: number) => "/assets/booking/step-" + n + "-before.jpg"

const TOC = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem" },
    { id: "idea", label: "The solution" },
    { id: "testing", label: "Testing & redesign" },
    { id: "design", label: "Booking walkthrough" },
    { id: "visual", label: "Visual design" },
    { id: "next", label: "What’s next" },
]

// the order of a booking: most apps vs OneBook
const ORDER: [string, string[]][] = [
    ["Clinic-first booking", ["Pick a clinic", "Open its calendar", "Hunt for a slot that fits"]],
    ["OneBook", ["Say when you’re free", "See clinics that fit", "Pick a time"]],
]

const AVAILABILITY_STEP = 2

// big numbers across the whole project
const NUMBERS: [string, string][] = [["13", "booking tools reviewed"], ["12", "screener responses"], ["8", "interviews"], ["7 of 8", "used two or more booking channels"]]

// who did what, stage by stage: team stages are outlined, mine are filled
const PROCESS: { stage: string; who: "team" | "me"; items: string[] }[] = [
    { stage: "Research", who: "team", items: ["13-tool competitive review", "Screener survey", "8 interviews", "2 personas, 2 journey maps"] },
    { stage: "First prototype", who: "team", items: ["User flow", "Wireframes", "15-screen prototype"] },
    { stage: "Testing", who: "team", items: ["8 one-on-one rounds", "Golden-path booking task", "90% task completion"] },
    { stage: "Style tile", who: "me", items: ["Colours and type", "Components"] },
    { stage: "Redesign", who: "me", items: ["9 screens reworked from tester feedback", "New prototype with interactions"] },
]

// the visual system (Style Tile A)
// from Style Tile A: [name, hex, where it's used]
// colour palette: [use, name, hex, dark text on a light tile]
const COLOURS: [string, string, string, boolean][] = [
    ["Buttons · selected · links", "Primary", "#473DAA", false],
    ["Progress · toggle", "Lavender", "#7F73DD", false],
    ["Main text", "Ink", "#1C1C1E", false],
    ["Secondary text", "Slate", "#505359", false],
    ["Selected background", "Lavender tint", "#ECE9FB", true],
    ["Dividers · borders", "Line", "#E4E6EA", true],
    ["App background", "Paper", "#F2F4F7", true],
    ["Cards · sheets", "White", "#FFFFFF", true],
    ["Ratings only", "Star", "#C18630", false],
]
const TYPES: [string, string][] = [["Dental", "#6A90E5"], ["Beauty", "#DE7552"], ["Physio", "#3BA378"], ["Health", "#DE6D99"], ["Vision", "#C1862A"]]

// three findings from our research report
const HEARD: [string, string][] = [
    ["An open slot has to fit your life", "One interview participant stopped going because the provider’s hours overlapped with work and there were no weekend appointments. Another ended up going to a walk-in clinic on the weekend."],
    ["Keeping track depends on your routine", "Participants used provider emails, phone calendars, paper planners, or nothing at all. One found a 15-minute reminder far too late."],
    ["Booking is split across places", "Health, beauty and government services each use their own system, and 7 of 8 participants booked through two or more channels."],
]

// Owen, persona 1 from our report
const OWEN = {
    about: "A working adult with a busy schedule. He books for after work, around 5 pm, and values quick, few-step online booking.",
    needs: ["Book appointments online", "Find appointments after 5 pm", "Book quickly and easily"],
    frustrations: ["Having to call when he’d rather book online", "Finding availability after 5 pm", "Unclear registration deadlines"],
    habits: ["Books on the provider’s own website", "Finds providers on Google Maps or by recommendation", "Books a week or less in advance"],
    tracking: ["Digital calendar and email notifications", "Messages providers to reschedule", "Cancels on the provider’s website"],
    quote: "I just want to book my appointments online, rather than calling! And why aren’t there any appointments after work hours?!",
}

// each finding, and the design decision that answers it: [finding no. (0 = the calendar gap), decision, screen]
const ANSWERS: [number, string, string, number][] = [
    [2, "Every booking in one week", "Home shows everything you’ve booked, and you can turn on a reminder 24 hours before.", 1],
    [3, "One app for every kind of appointment", "Dental, beauty, physio, health and vision all start from the same booking flow.", 2],
    [0, "Your bookings and your calendar, linked", "Busy hours from your connected calendar are greyed out before you pick a window. Once you book, the visit is added and updates if you reschedule or cancel.", 9],
]

// the screens that carry the idea, with the part each one is about
const TIME_CHOICES = [
    { title: "When I’m free", body: "Owen sets Thursday, 5–8 pm. OneBook looks for clinics with openings in that window.", screen: 3, action: "Continue with 5 pm – 8 pm" },
    { title: "What time I’m booking", body: "After choosing a clinic, Owen selects the 6:15–7:15 pm appointment.", screen: 7, action: "Continue with 6:15 pm" },
]

const anim = (name: string) => "/assets/booking/anim-" + name + ".webp"
const KEY: KeyScreen[] = [
    {
        label: "Choose a clinic", title: "Only clinics that fit",
        text: "Restore has three openings between 5 and 8 pm. Showing the count lets Owen compare clinics before opening another calendar. The map pins carry the same names and counts as the list.",
        frames: [{ src: anim("clinic-0"), taps: [[50, 69.2]] }, { src: screen(4) }],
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
    ["Appointment type", "Five identical grey cards tired people out early.", "Short rows with examples you can scan, and “Step 1 of 6” from the start."],
    ["Your free time", "“Why pick a time twice?” and no clear selected day.", "Choose a day and mark the hours you’re free. The button repeats that range. The specific appointment time comes later."],
    ["Choose a clinic", "People tapped a pin, then the list, to check they matched.", "A real map whose pins carry the same names as the list, plus how many times fit your hours."],
    ["Clinic details", "Continue got lost next to Call, Text and Email.", "One “Book” button with your window and open times beside it; Call, Text and Email moved into a Contact sheet."],
    ["Select a service", "Long, dense cards when people were already tired.", "One short card per service: price, length and one plain line, with a “Not sure which one?” link."],
    ["Choose a time", "Taken times looked disabled and nothing looked selected.", "One list: fully booked times crossed out, your free time shown on top."],
    ["Review booking", "Everything had the same weight.", "One card with the clinic photo, an Edit beside every detail, and a clear cancellation deadline."],
    ["Booking confirmed", "Two big buttons competed for attention.", "The time is the biggest thing on screen. The visit goes into your own calendar automatically and updates if you reschedule or cancel."],
]

// Owen books a physio visit, every screen: [title, what happens] — screen n = index + 1
const STORY: [string, string][] = [
    ["Check the week", "Sees what’s booked, taps Book an appointment."],
    ["Pick a type", "Physiotherapy."],
    ["Say when he’s free", "Thursday, 5 to 8 pm."],
    ["Pick a clinic", "Each clinic shows how many times fit."],
    ["Check the clinic", "Details, contact in a sheet, then Book."],
    ["Pick a service", "Initial assessment, $90."],
    ["Choose a time", "Only times in his window. He takes 6:15."],
    ["Review", "One card, then Confirm booking."],
    ["Booked", "The visit is added to his calendar automatically."],
    ["Back home", "The physio visit is in his week, marked New."],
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

// the app's typeface, loaded only on this page for the typography specimen
const JAKARTA = "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;700;800&display=swap"

// type scale: [style name, spec, sample, size, weight, caps]
const SCALE: [string, string, string, number, number, boolean][] = [
    ["Display", "34 · ExtraBold", "10:00 – 10:45 am", 34, 800, false],
    ["Title", "26 · ExtraBold", "Choose a time", 26, 800, false],
    ["Heading", "17 · Bold", "About this clinic", 17, 700, false],
    ["Body", "15 · Medium", "Sports injuries, back pain, mobility", 15, 500, false],
    ["Small", "13 · Medium", "Bloor Dental · 45 min", 13, 500, false],
    ["Label", "12 · Bold, caps", "Step 3 of 6 · Clinic", 12, 700, true],
]
const WEIGHTS: [string, number][] = [["Regular", 400], ["Medium", 500], ["Bold", 700], ["ExtraBold", 800]]
const PHOTOS: [string, string][] = [["photo-treatment", "Treatment room"], ["photo-dental", "Dental room"], ["photo-map", "Map"]]
const RULES: [string, string[]][] = [
    ["Layout, alignment and spacing", ["24 px side margins on every screen", "8-pt spacing: 4, 8, 12, 16, 24, 32", "Everything left-aligned to one edge", "Grey page, white cards, 20 px corners", "One main button, pinned to the bottom", "Step label and progress at the top of each booking step"]],
    ["Accessibility rules", ["Tap targets at least 44 × 44 pt, 12 px apart", "Body text 14–17, small text 13, never under 12", "Text contrast at least 4.5:1, icons at least 3:1", "Purple only for actions, selection and progress", "Selected = colour + filled circle, never colour alone", "Text on photos always sits on a dark fade"]],
]

export default function BookingMe() {
    useEffect(() => {
        if (document.querySelector(`link[href="${JAKARTA}"]`)) return
        const l = document.createElement("link"); l.rel = "stylesheet"; l.href = JAKARTA; document.head.appendChild(l)
    }, [])
    return (
        <CaseLayout letter="O" toc={TOC}>
            <section className="case-head" id="overview">
                <div className="at-intro">
                    <div className="at-intro__text">
                        <p className="t-meta">UX Research &amp; Design · School Project · Fall 2026</p>
                        <h1 className="case-title">OneBook</h1>
                        <div className="t-body">
                            <p>Owen works full time. For this physio visit, he is free Thursday from 5 to 8 pm, and he has to check individual clinic calendars for an evening slot.</p>
                            <p>OneBook greys out busy hours from your connected calendar. Pick a window, then see which clinics have openings that fit. Once you book, it adds the visit to your calendar.</p>
                        </div>
                    </div>
                    <div className="at-hero">
                        <PhoneTrio screens={[1, 2, 3, 4, 5, 6, 7, 8, 9].map(screen)} label="OneBook app screens" ratio={[402, 874]} />
                    </div>
                </div>
                <Info items={[["My role", "UX Research\nUI Design\nPrototyping", true], ["Team", "Lillian Fan\nAisha Khan\nAman Singh"], ["Timeline", "Fall 2026"], ["Tools", "Figma\nMicrosoft Teams", true]]} />
                <div className="bm-process" aria-label="How the work was split">
                    <p className="bm-process__legend"><span className="is-team">Team</span><span className="is-me">Me, independently</span></p>
                    <ol className="bm-process__list">
                        {PROCESS.map((p) => (
                            <li className={"bm-process__card is-" + p.who} key={p.stage}>
                                <p className="bm-process__stage">{p.stage}</p>
                                <ul>{p.items.map((it) => <li key={it}>{it}</li>)}</ul>
                            </li>
                        ))}
                    </ol>
                </div>
            </section>

            <div className="case-stack at-stack bm-stack">
                <Caption id="problem" label="01 - Problem" heading="Finding an appointment that fits your calendar" body="Our team asked how adults book, track and manage their appointments. Reviewing 13 booking tools, we found a gap: [[calendars know when you’re free]], [[booking tools know when the provider is open]], and nothing links the two. People compare them by hand." />
                <div className="bm-gap">
                    <div><p className="t-meta">Calendars</p><p className="t-title">Know when you’re free</p><p className="t-muted">Apple Calendar, Outlook, Cozi, paper planners</p></div>
                    <p className="bm-gap__none" aria-label="No link between them"><span aria-hidden="true">←</span>No link<span aria-hidden="true">→</span></p>
                    <div><p className="t-meta">Booking tools</p><p className="t-title">Know when the provider is open</p><p className="t-muted">Fresha, Vagaro, Jane App, ServiceOntario, phone calls</p></div>
                </div>
                <div className="bm-big">
                    {NUMBERS.map(([n, t]) => <div key={t}><p className="bm-big__n">{n}</p><p className="t-muted">{t}</p></div>)}
                </div>
                <div className="at-sub">
                    <h3 className="t-section">What we learned from 8 interviews</h3>
                    <p className="t-body">I wrote the interview questions and conducted and coded two of our eight interviews.</p>
                </div>
                <div className="grid-3">
                    {HEARD.map(([title, text], i) => (
                        <div className="card" key={title}>
                            <p className="bm-num">{String(i + 1).padStart(2, "0")}</p>
                            <p className="t-title">{title}</p>
                            <p className="t-muted">{text}</p>
                        </div>
                    ))}
                </div>

                <div className="bm-persona">
                    <div className="bm-persona__head">
                        <img className="bm-persona__img" src="/assets/booking/owen.webp" alt="Illustration of Owen, our first persona" width={219} height={251} loading="lazy" />
                        <p className="t-meta">Persona 1 of 2</p>
                        <p className="t-section">Owen, the online booker</p>
                        <p className="t-muted">{OWEN.about}</p>
                        <blockquote>“{OWEN.quote}”</blockquote>
                    </div>
                    <div className="bm-persona__lists">
                    <div><p className="t-meta">Core needs</p><ul>{OWEN.needs.map((n) => <li key={n}>{n}</li>)}</ul></div>
                    <div><p className="t-meta">Frustrations</p><ul>{OWEN.frustrations.map((n) => <li key={n}>{n}</li>)}</ul></div>
                    <div><p className="t-meta">Habits</p><ul>{OWEN.habits.map((n) => <li key={n}>{n}</li>)}</ul></div>
                    <div><p className="t-meta">Tracking &amp; changes</p><ul>{OWEN.tracking.map((n) => <li key={n}>{n}</li>)}</ul></div>
                    </div>
                </div>
                <p className="t-muted bm-persona__note">Our second persona, Heather, prefers to book with a real person. This version of OneBook is designed for Owen.</p>

                <Caption id="idea" label="02 - The solution" heading="Start with your free time" body="The interviews showed how work schedules can limit where people book. OneBook [[greys out busy hours from your connected calendar]]. Pick a window, then see which clinics have openings that fit. Once you book, OneBook [[adds the visit to your calendar]] and updates it if you reschedule." />
                <div className="bm-order">
                    {ORDER.map(([name, steps]) => (
                        <div className="bm-order__row" key={name}>
                            <p className="t-meta">{name}</p>
                            <ol>{steps.map((st) => <li key={st}>{st}</li>)}</ol>
                        </div>
                    ))}
                </div>
                <div className="bm-link" aria-label="How OneBook links your calendar and your bookings">
                    <figure>
                        <img src="/assets/booking/step-3-calendar.webp" alt="Set your free time with a connected calendar: busy hours from 9 am to 5 pm are greyed out" width={402} height={874} loading="lazy" />
                        <figcaption><p className="t-meta">Before booking</p><p className="t-title">Reads when you’re busy</p><p className="t-muted">Once his calendar is connected, busy hours turn grey on their own. He still picks a range or “Any time” as usual.</p></figcaption>
                    </figure>
                    <p className="bm-gap__none bm-link__mid"><span aria-hidden="true">←</span>Linked<span aria-hidden="true">→</span></p>
                    <figure>
                        <img src={screen(9)} alt="Booking confirmed: added to your Apple Calendar" width={402} height={874} loading="lazy" />
                        <figcaption><p className="t-meta">After booking</p><p className="t-title">Adds the visit</p><p className="t-muted">The appointment goes into his calendar and updates if he reschedules.</p></figcaption>
                    </figure>
                </div>


                <div className="at-sub"><h3 className="t-section">From findings to design</h3></div>
                <div className="bm-answers">
                    {ANSWERS.map(([f, title, text, n]) => (
                        <div className="bm-answers__row" key={title}>
                            {f === 0
                                ? <p className="bm-answers__from"><span className="bm-num">The gap</span>Nothing links calendars and booking tools</p>
                                : <p className="bm-answers__from"><span className="bm-num">{String(f).padStart(2, "0")}</span>{HEARD[f - 1][0]}</p>}
                            <span className="bm-answers__arrow" aria-hidden="true">→</span>
                            <div className="bm-answers__to"><p className="t-title">{title}</p><p className="t-muted">{text}</p></div>
                            <img className="bm-answers__shot" src={screen(n)} alt={title + " screen"} width={402} height={874} loading="lazy" />
                        </div>
                    ))}
                </div>

                <Caption id="testing" label="03 - Testing &amp; redesign" heading="Why pick a time twice?" body="Eight people tested the team’s 15-screen prototype one-on-one, each booking an appointment from start to finish. We recorded 90% average task completion for that prototype. A tester’s question showed where the flow needed work: “Why pick a time twice?”" />
                <div className="bm-link bm-twice">
                    <figure>
                        <img src={screen(TIME_CHOICES[0].screen)} alt={TIME_CHOICES[0].action} width={402} height={874} loading="lazy" />
                        <figcaption><p className="t-meta">First</p><p className="t-title">{TIME_CHOICES[0].title}</p><p className="t-muted">{TIME_CHOICES[0].body}</p></figcaption>
                    </figure>
                    <p className="bm-gap__none bm-link__mid">Pick a clinic<span aria-hidden="true">→</span></p>
                    <figure>
                        <img src={screen(TIME_CHOICES[1].screen)} alt={TIME_CHOICES[1].action} width={402} height={874} loading="lazy" />
                        <figcaption><p className="t-meta">Then</p><p className="t-title">{TIME_CHOICES[1].title}</p><p className="t-muted">{TIME_CHOICES[1].body}</p></figcaption>
                    </figure>
                </div>
                <p className="t-body">If you’re flexible, “Any time” skips the time filter. It includes openings that overlap with existing plans, even with a calendar connected.</p>

                <div className="at-sub"><h3 className="t-section">From a free evening to a 6:15 appointment</h3></div>
                <KeyScreens items={KEY} />

                <details className="cmp-more">
                    <summary>See all nine before-and-after comparisons</summary>
                    <div className="ba">{[AVAILABILITY_STEP, ...STEPS.map((_, i) => i).filter((i) => i !== AVAILABILITY_STEP)].map(baRow)}</div>
                </details>

                <Caption id="design" label="04 - Booking walkthrough" heading="Owen books a physio visit" body="In this scenario, Owen is free Thursday from 5 to 8 pm. He chooses Restore Physiotherapy and books the 6:15 pm slot." />
                <details className="cmp-more">
                    <summary>See the full ten-screen walkthrough</summary>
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

                <Caption id="visual" label="05 - Visual design" heading="Making a week of appointments easier to scan" />
                <figure className="bm-visual-example">
                    <figcaption className="t-body">
                        <p>On the home screen, I used different colours and icons for a dental check-up and a haircut. The labels still name each appointment, and the colour helps you spot its type when scanning the week.</p>
                    </figcaption>
                    <img className="bm-visual-example__zoom" src="/assets/booking/system/home-zoom.webp" alt="Close-up: the dental check-up in blue with a tooth icon, the haircut in peach with scissors" width={1140} height={635} loading="lazy" />
                </figure>
                <div className="at-sub bm-sub">
                    <h3 className="t-section">Typography</h3>
                    <p className="t-body">Plus Jakarta Sans: rounded, friendly and very readable at small sizes. One family for everything.</p>
                </div>
                <div className="bm-type">
                    <div className="bm-type__hero"><p className="bm-type__family">Plus Jakarta Sans</p><div className="bm-type__aa" aria-hidden="true"><span>Aa</span><i /><span className="bm-type__aa-knock">Aa</span></div></div>
                    <div className="bm-type__specs">
                        <div className="bm-type__weights">{WEIGHTS.map(([n, w]) => <div key={n} className="bm-type__weight"><p className="bm-type__wa" style={{ fontWeight: w }}>Aa</p><p className="bm-type__name">{n}<small>{w}</small></p></div>)}</div>
                        <div className="bm-type__scale">{SCALE.map(([n, spec, sample, size, w, caps]) => <div key={n} className="bm-type__row"><p className="bm-type__name">{n}<small>{spec}</small></p><p className="bm-type__sample" style={{ ["--s" as string]: size + "px", fontWeight: w, textTransform: caps ? "uppercase" : undefined }}>{sample}</p></div>)}</div>
                    </div>
                </div>
                <div className="at-sub bm-sub">
                    <h3 className="t-section">Colour palette</h3>
                    <p className="t-body">Purple is only used for actions, selection and progress. Everything else stays white and grey, so clinic photos and logos can bring their own colour.</p>
                </div>
                <div className="bm-palette">
                    {COLOURS.map(([use, name, hex, light], i) => (
                        <div key={name} className={"bm-palette__tile" + (i === 0 ? " bm-palette__tile--main" : "") + (light ? " is-light" : "")} style={{ background: hex }}>
                            <p className="bm-palette__use">{use}</p>
                            <p className="bm-palette__name">{name}<small>{hex}</small></p>
                        </div>
                    ))}
                </div>
                <p className="t-muted bm-palette__note">Category icons (only the small icon is coloured, cards stay white)</p>
                <div className="bm-palette__cats">{TYPES.map(([n, c]) => <div key={n}><span style={{ background: c }} /><p>{n}<small>{c}</small></p></div>)}</div>
                <details className="cmp-more bm-more">
                    <summary>See the components, photography and layout rules</summary>
                    <div className="at-sub bm-sub">
                        <h3 className="t-section">Components library</h3>
                        <p className="t-body">Every piece below is taken from the final prototype, with its states. One main button per screen; everything else is lighter.</p>
                    </div>
                    <figure className="bm-system__components"><img src="/assets/booking/system/components.webp" alt="Buttons, fields and controls, selection states, time slots, range picker, cards, info rows, progress bar and icons" width={1260} height={1274} loading="lazy" /></figure>
                    <div className="at-sub bm-sub">
                        <h3 className="t-section">Photography</h3>
                        <p className="t-body">Real, bright clinic rooms in natural light. Text on a photo always sits on a dark fade so it stays readable.</p>
                    </div>
                    <div className="bm-photos">
                        {PHOTOS.map(([src, cap]) => <figure key={src}><img src={"/assets/booking/system/" + src + ".webp"} alt={cap} width={392} height={260} loading="lazy" /><figcaption>{cap}</figcaption></figure>)}
                    </div>
                    <div className="at-sub bm-sub"><h3 className="t-section">Layout &amp; accessibility</h3></div>
                    <div className="bm-rules2">
                        {RULES.map(([h, items]) => <div key={h}><p className="t-meta">{h}</p><ul>{items.map((r) => <li key={r}>{r}</li>)}</ul></div>)}
                    </div>
                </details>

                <Caption id="next" label="06 - What’s next" heading="What I’d test next" body="We haven’t tested the redesigned flow yet. Next, I’d test whether people can tell the difference between setting their availability and choosing an appointment time. I’d also check whether greying out busy hours helps people choose a window that works for them, and whether they can adjust those hours when no appointments fit." />
                <div className="at-sub">
                    <h3 className="t-section">What was hard</h3>
                    <p className="t-body">Choosing a time took me the longest. Not everyone works 9 to 5, and many people only have a few short windows free. I kept asking how to bring the way people already track their schedule into a booking app, when not everyone keeps that schedule on a phone. That is why connecting a calendar is optional, and anyone can still set their free time by hand.</p>
                </div>
            </div>

            <ProjectNavigation />
        </CaseLayout>
    )
}
