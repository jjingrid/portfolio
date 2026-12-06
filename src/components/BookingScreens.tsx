/** Three screens from the redesigned OneBook flow, fanned out. Used on the homepage card and the case study cover. */
export default function BookingScreens({ label = "In progress" }: { label?: string }) {
    const s = (n: number) => "/assets/booking/step-" + n + "-after.webp"
    return (
        <div className="bscreens">
            <img className="bscreens__phone bscreens__phone--l" src={s(3)} alt="OneBook: pick the hours you’re free" width={402} height={874} loading="lazy" />
            <img className="bscreens__phone bscreens__phone--c" src={s(1)} alt="OneBook home: your next appointment" width={402} height={874} loading="lazy" />
            <img className="bscreens__phone bscreens__phone--r" src={s(9)} alt="OneBook: booking confirmed" width={402} height={874} loading="lazy" />
            {label && <span className="bscreens__label">{label}</span>}
        </div>
    )
}
