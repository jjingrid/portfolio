/**
 * The phones ride along a slow belt, side by side, in order (1 → 8, then round again).
 * About three are in view at a time; the list is drawn twice so the loop has no seam.
 */
export default function PhoneTrio({ screens, seconds = 3.2, label }: { screens: string[]; seconds?: number; label: string }) {
    return (
        <div className="phone-trio" role="img" aria-label={label}>
            <div className="phone-trio__track" style={{ animationDuration: screens.length * seconds + "s" }}>
                {[...screens, ...screens].map((src, i) => (
                    <img key={i} src={src} alt="" width={560} height={1149} draggable={false} className="phone-trio__phone" />
                ))}
            </div>
        </div>
    )
}
