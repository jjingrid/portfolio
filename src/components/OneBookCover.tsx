/** OneBook card cover: three still phones at staggered heights on a light ground. */
const side = (n: number) => "/assets/booking/step-" + n + "-after.webp"

export default function OneBookCover() {
    return (
        <div className="work-row__cover work-row__cover--onebook" role="img" aria-label="OneBook app screens: home, picking free time, booked">
            <div className="obc__trio">
                <div className="obc__p obc__p--1 obc__dev"><img src={side(1)} alt="" width={402} height={874} loading="lazy" /></div>
                <div className="obc__p obc__p--2 obc__dev"><img src={side(3)} alt="" width={402} height={874} loading="lazy" /></div>
                <div className="obc__p obc__p--3 obc__dev"><img src={side(9)} alt="" width={402} height={874} loading="lazy" /></div>
            </div>
        </div>
    )
}
