/** Three screens from the redesigned Booking Me flow, fanned out. Used on the homepage card and the case study cover. */
export default function BookingScreens({ label = "In progress · final design under review" }: { label?: string }) {
    const s = (n: number) => "/assets/booking/step-" + n + "-after.jpg"
    return (
        <div className="bscreens">
            <img className="bscreens__phone bscreens__phone--l" src={s(3)} alt="Booking Me: pick the hours you’re free" width={402} height={874} loading="lazy" />
            <img className="bscreens__phone bscreens__phone--c" src={s(1)} alt="Booking Me home: your next appointment" width={402} height={874} loading="lazy" />
            <img className="bscreens__phone bscreens__phone--r" src={s(9)} alt="Booking Me: booking confirmed" width={402} height={874} loading="lazy" />
            {label && <span className="bscreens__label">{label}</span>}
        </div>
    )
}
