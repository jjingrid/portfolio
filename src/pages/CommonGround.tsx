import * as React from "react"
import LogoCycle from "../components/LogoCycle"
import SleeveWrap from "../components/SleeveWrap"
import IgProfile from "../components/IgProfile"
import StoryPlayer from "../components/StoryPlayer"
import DeviceScroll from "../components/DeviceScroll"
import { BrandMark } from "../components/Marks"
import { ProjectNavigation, CaseHead, CaseLayout, Caption, SlideDeck } from "../components/Site"
import { img } from "../lib/site"
import "./common-ground-details.css"

const TOC = [
    { id: "overview", label: "Overview" },
    { id: "logo", label: "Logo" },
    { id: "identity", label: "Visual system" },
    { id: "website", label: "Website" },
    { id: "sleeve", label: "Cup sleeve" },
    { id: "instagram", label: "Opening campaign" },
    { id: "guidelines", label: "Brand guidelines" },
]

const LOGO = img("BzKOiAfA06wBmQJIwXvk6nNDVE.png")
const DIELINE = img("L7zL44CGYOpyClZAboZY8SY1cec.png")
const HOMEPAGE = img("nm44hoFGfT4GsAp25XcFj7zon6U.png")

const MARK_DETAILS = [
    { label: "Wordmark", src: LOGO, sourceSize: [2288, 1292], rect: [60, 45, 440, 330], alt: "The stacked Common Ground wordmark with three linked figures in place of the two m’s.", text: "The orange, blue and purple dots are the figures’ heads." },
    { label: "Cup sleeve", src: DIELINE, sourceSize: [3226, 1126], rect: [1900, 60, 1140, 855], alt: "A coffee cup wearing the orange Common Ground sleeve, with the large white figures facing out.", text: "On the sleeve, the figures get big enough to read on their own." },
    { label: "Website", src: HOMEPAGE, sourceSize: [1440, 3358], rect: [0, 0, 1440, 900], alt: "The Common Ground homepage banner, with a row of linked figures above the Find Your Common Ground headline.", text: "I used a longer row of linked figures above the homepage headline." },
] as const

// The supporting visual-system slides, cropped to their content in % of the original.
const SYSTEM: { label: string; slide: number; box: [number, number, number, number]; alt: string; text: string; narrow?: boolean }[] = [
    { label: "Type", slide: 7, box: [4, 25, 90, 60], alt: "Common Ground type system: Bricolage Grotesque and DM Sans", text: "The wordmark’s typeface carries into the website headlines." },
    { label: "Colour", slide: 8, box: [4, 25, 92, 60], alt: "Common Ground palette: navy #22213E, orange #F2A65A, blue #1C6A96, purple #BC4BBC", text: "On the website, orange, blue and purple appear as small dots on off-white." },
    { label: "Inspiration", slide: 4, box: [55, 10, 44, 82], alt: "Hand-drawn doodles inspired by HEYTEA", narrow: true, text: "HEYTEA’s playful, hand-drawn style, made softer with pastel colours and friendly doodles for a cozier café." },
]

/** Shows one part of a slide image: box = [x, y, width, height] in % of the image. */
function Crop({ src, box, alt, narrow, sourceSize = [16, 9] }: {
    src: string; box: [number, number, number, number]; alt: string; narrow?: boolean; sourceSize?: readonly [number, number]
}) {
    const [x, y, w, h] = box
    const [width, height] = sourceSize
    return (
        <div className="cg-crop" style={{ aspectRatio: `${width * w} / ${height * h}`, width: narrow ? "52%" : "100%" }}>
            <img src={src} alt={alt} loading="lazy" style={{ width: (100 / w) * 100 + "%", left: (-x / w) * 100 + "%", top: (-y / h) * 100 + "%" }} />
        </div>
    )
}

const SLIDES = [
    "zLrnjvLS7KT5w79hl8zwPnvVQ.jpg", "pDO8F2BKsAozLhVjGPLEkJmhpQ.jpg", "qnpuCMRXBoWdFmZ4ZX5lRe0s.jpg", "xKU1GNAEtcPs1yvhj8lpVKVflw.jpg",
    "KoEkBr9PJy44c4NgjAODhDpu7EY.jpg", "28hCQ38t62cyEfKmXpXIwVU.jpg", "L01jBn1MC8OBOD4OZAMdHJ2TT0.jpg", "dQsBBhNkuOqRsmQHfSbzH17C0Q.jpg",
    "L0998sfvZtWr9hi2qJCgqXGDt8w.jpg", "ctgKaJ4W0f02Jz6suHELPTB69m8.jpg", "dcW6kSyMS03L4H2AheLJUJIUVA.jpg", "WbrvZFNStQbYk7mUqnVZ31ioXA.jpg",
    "Rq16t00OnVWtrC4c38ecXsAKjqE.jpg",
]

const NOTES = `12,7 | left |  | Little dots in the logo’s three colours, sprinkled in.
23,15 | left |  | Same typeface as the logo, so it all sounds like one voice.
75,6.5 | right |  | Our speech bubble, sneaking into the photo.
25,24.5 | left |  | Orange is the one we really want you to click.
18,32 | left |  | Hand-drawn bits, a little nod to HEYTEA.
70,35 | right |  | Real people making things, not just latte art.
90,56 | right |  | The iced coffee gets to break out of the box.
28,57.5 | left |  | Café, workshops, events. That’s it, that’s the menu.
12,67 | left |  | Off-white everywhere, so the colours get to pop.
45,76 | left |  | This squiggle walks you from the address to the map, like we’re taking you there ourselves.
76,77 | right |  | Right between U of T and TMU. Come find us!
85,90.5 | right |  | Come say hi on Instagram, X and Facebook.`

const IG = ["7J0G4Y9SeT3CnjtkX0pJrfo7Zjg.jpg", "YPOtX7yZKSprOnMobmg5DIYboN4.jpeg", "BS7FSuHF6gzFDKvsIoYAVZrF6s.jpeg", "BzKOiAfA06wBmQJIwXvk6nNDVE.png", "ESYfVJRbqOmfpeYhe8ObDto3wU.jpeg", "nm44hoFGfT4GsAp25XcFj7zon6U.png"].map(img)
const HIGHLIGHTS = ["BS7FSuHF6gzFDKvsIoYAVZrF6s.jpeg", "YPOtX7yZKSprOnMobmg5DIYboN4.jpeg", "ESYfVJRbqOmfpeYhe8ObDto3wU.jpeg", "nm44hoFGfT4GsAp25XcFj7zon6U.png"].map(img)

export default function CommonGround() {
    return (
        <CaseLayout
            letter="C"
            toc={TOC}
            decor={<div className="case__decor" style={{ width: 700, height: 520 }}><BrandMark color="#F2A65A" opacity={0.14} rotate={-10} shiftX={12} shiftY={4} scale={96} /></div>}
        >
            <CaseHead
                label="Brand Identity · DesignJam · 1st place"
                title="Common Ground"
                intro={"Where do you go between classes when you want to see a friend or make something together? That was the idea behind Common Ground, a fictional café and creative space between U of T and TMU.\n\nOur team of three had 7.5 hours at UDesign’s first DesignJam to give it an identity. We found our starting point in the name: two campuses, one place to meet halfway."}
                info={[["My role", "Brand Designer\nWeb Designer", true], ["Team", "Ron Luo\nWendy Su"], ["Timeline", "7.5 hours"], ["Tools", "Figma\nIllustrator", true]]}
            />

            <div className="case-cover">
                <Caption first id="logo" label="01 - Logo" heading="Three people in two letters" body="We turned the two m’s in “common” into three people holding hands. It gave the café a mark that could say something about the place before you ever walked in. The same three figures sit inside the wordmark and work on their own when there’s less room, in a stacked or a horizontal layout." />
                <LogoCycle image={LOGO} cols={4} rows={3} seconds={2.8} gap={16} zoom={1.35} tileRatio={1.34} order="1,3,2,4" outlinedColumns={[1, 3]} alt="Common Ground logo system" />
            </div>

            <div className="case-stack">
                <Caption id="identity" label="02 - Visual system" heading="The same people in three places" body="The three figures from the wordmark became a motif we could use across the café’s identity." />
                <div className="cg-mark-details">
                    {MARK_DETAILS.map(({ label, src, sourceSize, rect, alt, text }) => (
                        <figure key={label}>
                            <div className="cg-mark-details__image">
                                {label === "Cup sleeve"
                                    ? <div className="cg-mark-details__cup"><SleeveWrap mode="showcase" spinSpeed={0} startAngle={-95} dieline={DIELINE} cupColor="#F6F3EE" lidColor="#1d1d1f" slices={32} alt={alt} /></div>
                                    : label === "Website"
                                    ? <div className="cg-laptop"><div className="cg-laptop__screen"><Crop src={src} sourceSize={sourceSize} alt={alt} box={[0, 0, 100, 900 / 3358 * 100]} /></div><div className="cg-laptop__base" /></div>
                                    : rect
                                    ? <Crop src={src} sourceSize={sourceSize} alt={alt} box={[
                                        rect[0] / sourceSize[0] * 100,
                                        rect[1] / sourceSize[1] * 100,
                                        rect[2] / sourceSize[0] * 100,
                                        rect[3] / sourceSize[1] * 100,
                                    ]} />
                                    : <img src={src} alt={alt} width={sourceSize[0]} height={sourceSize[1]} loading="lazy" />}
                            </div>
                            <figcaption>
                                <h3 className="t-title">{label}</h3>
                                <p className="t-muted">{text}</p>
                            </figcaption>
                        </figure>
                    ))}
                </div>
                <details className="cmp-more">
                    <summary>See the typography, colours and illustration references</summary>
                    <div className="grid-2 cg-sys">
                        {SYSTEM.map((c) => (
                            <figure className="cg-sys__card" key={c.label}>
                                <p className="t-meta">{c.label}</p>
                                <div className="cg-sys__art">
                                    <Crop src={img(SLIDES[c.slide])} box={c.box} alt={c.alt} narrow={c.narrow} />
                                </div>
                                <figcaption>{c.text}</figcaption>
                            </figure>
                        ))}
                    </div>
                </details>

                <Caption id="website" label="03 - Website" heading="Three reasons to come in" body="I designed the website around three reasons to come in: coffee, a workshop or an event. I gave each its own place in the navigation. On the homepage, photos of people making things together show what a workshop visit might look like." />
                <DeviceScroll desktop={HOMEPAGE} notes={NOTES} laptopWidth={62} openOnScroll hint="Scroll inside the screen to explore the site" alt="Common Ground website homepage" />

                <Caption id="sleeve" label="04 - Cup sleeve" heading="The mark in your hand" body="The cup sleeve gives the mark a place in someone’s hand. We put the logo on one side and hand-drawn details on the other. Try wrapping the sleeve to see how the two sides come together." />
                <div className="sleeves">
                    <div><SleeveWrap mode="interactive" spinSpeed={24} dieline={DIELINE} cupColor="#F6F3EE" lidColor="#1d1d1f" slices={36} duration={2.8} hintFlat="Drag or click to wrap the sleeve" hintWrapped="Drag to turn the cup · Click to unwrap" alt="Common Ground coffee sleeve wrapping onto a coffee cup" /></div>
                    <div><SleeveWrap mode="showcase" spinSpeed={24} dieline={DIELINE} cupColor="#F6F3EE" lidColor="#1d1d1f" slices={32} duration={2.8} hintFlat="Drag or click to wrap the sleeve" hintWrapped="Drag to turn the cup · Click to unwrap" alt="Common Ground coffee cup with its sleeve, turning" /></div>
                </div>

                <Caption id="instagram" label="05 - Opening campaign" heading="One opening, two places to see it" body="We carried the same offer across the Instagram Story and grand opening poster: a free small drink with any pastry. In the Story, the offer gives someone a reason to stop scrolling. On the poster, the date and address sit next to it so someone who sees the post can plan a visit." />
                <div className="phones">
                    <div><IgProfile
                        posts={IG} highlights={HIGHLIGHTS} highlightNames="Menu, Events, Space, Team"
                        handle="commonground" name="Common Ground" category="Coffee shop"
                        bio={"A café and creative space between U of T and TMU\nMeet, make things, feel at home ☕\nOpening Fall 2026 on St. George St"}
                        link="commonground.com" postsCount="6" followers="1,248" following="182"
                        avatar={LOGO} avatarZoom={560} avatarX={4.3} avatarY={1.5}
                        ring1="#F2A65A" ring2="#BC4BBC" ring3="#1C6A96"
                        crops="50% 30% / cover; 52% 55% / auto 118%; center / cover; 94% 97% / auto 310%; center / cover; top / cover"
                        hint="Tap the profile picture"
                    /></div>
                    <div><StoryPlayer
                        postOnly handle="commonground" postSub="Common Ground Café"
                        avatar={LOGO} avatarZoom={560} avatarX={4.3} avatarY={1.5}
                        post="/assets/common-ground/poster.jpg"
                        alt="Grand opening poster for Common Ground Café"
                        caption="Grand opening October 17 at 9 am, 40 St. George Street. Free small drink with any pastry."
                    /></div>
                    <div><StoryPlayer
                        images={[img("7J0G4Y9SeT3CnjtkX0pJrfo7Zjg.jpg")]} seconds={5} handle="commonground" ago="2h"
                        avatar={LOGO} avatarZoom={560} avatarX={4.3} avatarY={1.5} startOnFeed
                        post={img("k1o3XsQC9q7br0WiUQaWNQLgIs.jpg")} postCrop="66% 50% / cover" friends="alex, sam, jordan" postSub="Common Ground Café"
                        likes="1,248 likes" caption="Something is brewing between U of T and TMU ☕ Opening October 17. Tap our story for the launch offer."
                        alt="Common Ground Instagram story"
                    /></div>
                </div>
                <p className="t-muted cg-note">Concept mockup. Common Ground is a fictional café from the DesignJam brief; the followers, likes and dates are placeholders.</p>

                <Caption id="guidelines" label="06 - Brand guidelines" heading="Everything in one pitch" body="We brought the identity, website and launch materials together in a 13-slide pitch. Common Ground placed first at UDesign’s DesignJam." />
                <SlideDeck slides={SLIDES.map((slide, i) => ({
                    src: img(slide),
                    alt: "Brand guidelines, slide " + (i + 1),
                }))} />
            </div>

            <ProjectNavigation />
        </CaseLayout>
    )
}
