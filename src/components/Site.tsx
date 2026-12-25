import * as React from "react"
import { createPortal } from "react-dom"
import { PUBLISHED_PROJECTS } from "../lib/projects"
import { LINKS, SEEKING } from "../lib/site"
import { caseBackTarget, usePath } from "../lib/router"

/* ---------------- site navigation ---------------- */

const NAV_LINKS = [
    { label: "Home", href: "/" },
    { label: "Work", href: "/work" },
    { label: "About", href: "/about" },
    { label: "LinkedIn", href: LINKS.linkedin, external: true },
    { label: "Resume", href: LINKS.resume, external: true },
]

function SiteLinks() {
    const currentPath = usePath()
    return NAV_LINKS.map(({ label, href, external }) => (
        <a
            key={label}
            className="brand-link"
            href={href}
            aria-current={href === currentPath ? "page" : href === "/work" && (currentPath.startsWith("/work/") || currentPath === "/sock-goblin") ? "location" : undefined}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener" : undefined}
        >
            {label}
        </a>
    ))
}

function MenuButton() {
    const [open, setOpen] = React.useState(false)
    const menuRef = React.useRef<HTMLDialogElement>(null)
    React.useLayoutEffect(() => {
        if (!open) return
        const menu = menuRef.current
        if (!menu) return
        const overflow = document.body.style.overflow
        document.body.style.overflow = "hidden"
        menu.showModal()
        return () => {
            if (menu.open) menu.close()
            document.body.style.overflow = overflow
        }
    }, [open])
    return (
        <>
            <button className="menu-btn" aria-label="Open menu" aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(true)}>
                <span /><span />
            </button>
            {open && createPortal(
                <dialog className="menu" ref={menuRef} aria-label="Menu" onClose={() => setOpen(false)} onClick={(event) => {
                    const link = (event.target as Element).closest("a")
                    if (link && link.target !== "_blank") menuRef.current?.close()
                }}>
                    <div className="menu__top">
                        <span>Yuezhou Ingrid Jiang</span>
                        <button className="menu__close" aria-label="Close menu" onClick={() => menuRef.current?.close()}>
                            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round"><path d="M5 5l14 14M19 5L5 19" /></svg>
                        </button>
                    </div>
                    <nav className="menu__links" aria-label="Site menu">
                        <SiteLinks />
                    </nav>
                    <div className="menu__bottom">{SEEKING}</div>
                </dialog>,
                document.body
            )}
        </>
    )
}

/* ---------------- top bar + footer for inner pages ---------------- */

// hides the bar while the visitor reads down the page, and brings it back as soon as they scroll up
function useHideOnScroll() {
    const [hidden, setHidden] = React.useState(false)
    React.useEffect(() => {
        let last = window.scrollY
        let ticking = false
        const onScroll = () => {
            if (ticking) return
            ticking = true
            requestAnimationFrame(() => {
                const y = window.scrollY
                const delta = y - last
                if (y < 80) setHidden(false)
                else if (delta > 6) setHidden(true)
                else if (delta < -6) setHidden(false)
                if (Math.abs(delta) > 6 || y < 80) last = y
                ticking = false
            })
        }
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => window.removeEventListener("scroll", onScroll)
    }, [])
    return hidden
}

export function SiteBar({ caseStudy = false }: { caseStudy?: boolean }) {
    const hidden = useHideOnScroll()
    return (
        <header className={"site-bar" + (hidden ? " is-hidden" : "")}>
            {caseStudy ? (
                <a className="site-bar__back brand-link" href={caseBackTarget()}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        <path d="M20 12H4m6-6-6 6 6 6" />
                    </svg>
                    Back
                </a>
            ) : (
                <nav className="site-bar__links" aria-label="Main navigation">
                    <SiteLinks />
                </nav>
            )}
            <MenuButton />
        </header>
    )
}

const PixelUp = () => (
    <svg className="to-top__arrow" viewBox="0 0 14 14" shapeRendering="crispEdges" fill="#1a1814" aria-hidden="true">
        <rect x="6" y="3" width="2" height="1" /><rect x="5" y="4" width="4" height="1" /><rect x="4" y="5" width="6" height="1" />
        <rect x="3" y="6" width="2" height="1" /><rect x="9" y="6" width="2" height="1" /><rect x="6" y="5" width="2" height="6" />
    </svg>
)
const PixelFrame = () => (
    <svg viewBox="0 0 14 14" shapeRendering="crispEdges" fill="#1a1814" aria-hidden="true">
        <rect x="1" y="0" width="12" height="1" /><rect x="1" y="13" width="12" height="1" /><rect x="0" y="1" width="1" height="12" /><rect x="13" y="1" width="1" height="12" />
    </svg>
)

/** Pixel arrow: a slow, eased trip back to the top while the arrow "flies". */
export function BackToTop({ tabIndex }: { tabIndex?: number }) {
    const [flying, setFlying] = React.useState(false)
    const busy = React.useRef(false)
    const go = () => {
        const start = window.scrollY
        if (busy.current || start <= 0) return
        busy.current = true
        setFlying(true)
        const dur = Math.min(2400, Math.max(1400, start * 0.3))
        const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
        let cancelled = false
        const stop = () => { cancelled = true }
        window.addEventListener("wheel", stop, { once: true, passive: true })
        window.addEventListener("touchstart", stop, { once: true, passive: true })
        const t0 = performance.now()
        const tick = (now: number) => {
            const p = Math.min(1, (now - t0) / dur)
            if (!cancelled) window.scrollTo(0, start * (1 - ease(p)))
            if (p < 1 && !cancelled) requestAnimationFrame(tick)
            else {
                window.removeEventListener("wheel", stop)
                window.removeEventListener("touchstart", stop)
                busy.current = false
                setFlying(false)
            }
        }
        requestAnimationFrame(tick)
    }
    return (
        <button className={"to-top" + (flying ? " is-flying" : "")} aria-label="Back to top" tabIndex={tabIndex} onClick={go}>
            <PixelUp />
            <PixelFrame />
        </button>
    )
}

export function SiteFooter() {
    return (
        <footer className="site-footer">
            <span>© 2026 Yuezhou Ingrid Jiang</span>
            <span>Toronto, Canada</span>
        </footer>
    )
}

/** Toronto's coordinates up the right edge; they "travel" a little as you scroll, like moving across a map. */
export function Coords() {
    const [y, setY] = React.useState(0)
    React.useEffect(() => {
        let raf = 0
        const onScroll = () => {
            if (!raf) raf = requestAnimationFrame(() => {
                raf = 0
                const v = Math.round((window.scrollY || 0) / 5) * 5
                setY((old) => (old === v ? old : v))
            })
        }
        onScroll()
        window.addEventListener("scroll", onScroll, { passive: true })
        return () => { window.removeEventListener("scroll", onScroll); cancelAnimationFrame(raf) }
    }, [])
    const lat = (43.6532 - y * 0.00002).toFixed(4)
    const lng = (79.3832 + y * 0.000015).toFixed(4)
    return <p className="coords" aria-hidden="true">{lat}° N, {lng}° W</p>
}

/* ---------------- case study building blocks ---------------- */

/** Text with blank lines turned into paragraphs and single line breaks kept. */
/** [[words]] in a paragraph become a highlighted span */
function highlight(line: string) {
    return line.split(/\[\[|\]\]/).map((part, k) => (k % 2 ? <span className="hl" key={k}>{part}</span> : part))
}

export function Paras({ text }: { text: string }) {
    return (
        <>
            {text.trim().split(/\n\s*\n/).map((p, i) => (
                <p key={i}>{p.split("\n").map((l, j) => (j ? [<br key={j} />, highlight(l)] : highlight(l)))}</p>
            ))}
        </>
    )
}
export function Lines({ text }: { text: string }) {
    return <>{text.split("\n").map((l, j) => (j ? [<br key={j} />, l] : l))}</>
}

type TocItem = { id: string; label: string }

/** Sidebar contents list; the section on screen gets a small pink square. */
function Toc({ letter, items }: { letter: string; items: TocItem[] }) {
    const [active, setActive] = React.useState(items[0]?.id)
    React.useEffect(() => {
        const header = document.querySelector<HTMLElement>(".site-bar")
        const update = () => {
            let cur = items[0]?.id
            const { scrollY, innerHeight } = window
            const atBottom = scrollY > 0 && scrollY + innerHeight >= document.documentElement.scrollHeight - 1
            // a section counts as current once its top passes 40% of the screen (it used to lag one section behind)
            const readingLine = atBottom ? innerHeight : Math.max((header?.offsetHeight ?? 0) + 32, innerHeight * 0.4)
            for (const it of items) {
                const el = document.getElementById(it.id)
                if (el && el.getBoundingClientRect().top < readingLine) cur = it.id
            }
            setActive(cur)
        }
        update()
        window.addEventListener("scroll", update, { passive: true })
        window.addEventListener("resize", update)
        return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update) }
    }, [items])
    const links = items.map((item) => (
        <a
            key={item.id}
            href={"#" + item.id}
            aria-current={item.id === active ? "location" : undefined}
            onClick={(event) => {
                if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
                const section = document.getElementById(item.id)
                if (!section) return
                const destination = section.querySelector<HTMLElement>("h1, h2, h3") ?? section
                if (!destination.hasAttribute("tabindex")) destination.tabIndex = -1
                destination.focus({ preventScroll: true })
            }}
        >
            {item.label}
        </a>
    ))

    return (
        <>
            <aside className="toc">
                <p className="t-meta toc__letter" aria-hidden="true">{letter}</p>
                <nav className="toc__items" aria-label="On this page">{links}</nav>
            </aside>
            <details className="toc-mobile">
                <summary>On this page</summary>
                <nav className="toc__items" aria-label="On this page">{links}</nav>
            </details>
        </>
    )
}

export function CaseLayout(props: { letter: string; toc: TocItem[]; decor?: React.ReactNode; children: React.ReactNode }) {
    return (
        <main className="case">
            {props.decor}
            <div className="case__layout">
                <Toc letter={props.letter} items={props.toc} />
                <div className="case__content">
                    <div className="case__main">{props.children}</div>
                </div>
            </div>
        </main>
    )
}

export function CaseHead(props: { id?: string; label: string; title: string; intro: string; info: [string, string, boolean?][] }) {
    return (
        <section className="case-head" id={props.id ?? "overview"}>
            <div className="case-head__text">
                <div className="case-head__left">
                    <p className="t-meta">{props.label}</p>
                    <h1 className="case-title">{props.title}</h1>
                </div>
                <div className="t-body"><Paras text={props.intro} /></div>
            </div>
            <Info items={props.info} />
        </section>
    )
}

export function Info({ items, id = "role" }: { items: [string, string, boolean?][]; id?: string }) {
    return (
        <div className="info" id={id}>
            {items.map(([k, v, ink]) => (
                <div key={k}>
                    <p className="t-meta">{k}</p>
                    <p className={"t-muted" + (ink ? " ink" : "")}><Lines text={v} /></p>
                </div>
            ))}
        </div>
    )
}

export function Caption(props: { id?: string; label?: string; heading?: string; body?: string; first?: boolean }) {
    return (
        <div className={"caption" + (props.first ? " caption--first" : "")} id={props.id}>
            {props.label && <p className="t-meta">{props.label}</p>}
            {props.heading && <h2 className="t-section">{props.heading}</h2>}
            {props.body && <div className="t-body"><Paras text={props.body} /></div>}
        </div>
    )
}

export function ProjectNavigation() {
    const path = usePath()
    const index = PUBLISHED_PROJECTS.findIndex((project) => project.path === path)
    const next = PUBLISHED_PROJECTS[(index + 1) % PUBLISHED_PROJECTS.length]
    return (
        <nav className="case-next" aria-label="Project navigation">
            <div>
                <p className="t-meta">Next project</p>
                <a className="link" href={next.path}>{next.title}</a>
            </div>
            <a className="link" href="/work">All work</a>
        </nav>
    )
}

/* ---------------- horizontal rows: wheel scrolls sideways, drag with the mouse ---------------- */

export function SlideDeck({ slides }: { slides: { src: string; alt: string }[] }) {
    const deck = useRowScroll<HTMLDivElement>()
    const [page, setPage] = React.useState(1)

    return (
        <div>
            <div className="deck" ref={deck} tabIndex={0} role="region" aria-label="Presentation slides" onScroll={({ currentTarget }) => {
                const { children, scrollLeft, scrollWidth, clientWidth } = currentTarget
                const first = children[0] as HTMLElement | undefined
                const second = children[1] as HTMLElement | undefined
                if (!first || !second) return
                const step = second.offsetLeft - first.offsetLeft
                const index = scrollLeft >= scrollWidth - clientWidth - 1
                    ? slides.length
                    : Math.min(slides.length, Math.round(scrollLeft / step) + 1)
                setPage(index)
            }}>
                {slides.map(({ src, alt }) => <img key={src} src={src} alt={alt} loading="lazy" draggable={false} />)}
            </div>
            <p className="deck__page t-meta" aria-label={`Slide ${page} of ${slides.length}`}>{page} / {slides.length}</p>
        </div>
    )
}

export function useRowScroll<T extends HTMLElement>() {
    const ref = React.useRef<T>(null)
    React.useEffect(() => {
        const el = ref.current
        if (!el) return
        let target = el.scrollLeft
        let anim = 0
        const step = () => {
            const diff = target - el.scrollLeft
            if (Math.abs(diff) < 0.5) { el.scrollLeft = target; anim = 0; return }
            el.scrollLeft += diff * 0.12
            anim = requestAnimationFrame(step)
        }
        const onWheel = (e: WheelEvent) => {
            if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return
            const max = el.scrollWidth - el.clientWidth
            if (max <= 0) return
            if (!anim) target = el.scrollLeft
            if ((e.deltaY < 0 && target <= 0) || (e.deltaY > 0 && target >= max - 1)) return
            e.preventDefault()
            const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaY
            target = Math.max(0, Math.min(max, target + d * 2.2))
            if (!anim) anim = requestAnimationFrame(step)
        }
        let down = false, sx = 0, sl = 0, lastX = 0, lastT = 0, vel = 0, moved = false
        const onDown = (e: PointerEvent) => {
            if (e.pointerType !== "mouse" || e.button !== 0) return
            down = true; moved = false; sx = e.clientX; sl = el.scrollLeft; lastX = e.clientX; lastT = performance.now(); vel = 0
            if (anim) { cancelAnimationFrame(anim); anim = 0 }
            el.style.cursor = "grabbing"
        }
        const onMove = (e: PointerEvent) => {
            if (!down) return
            const dx = e.clientX - sx
            if (Math.abs(dx) > 4) moved = true
            el.scrollLeft = sl - dx
            const now = performance.now()
            vel = (e.clientX - lastX) / Math.max(1, now - lastT)
            lastX = e.clientX; lastT = now
        }
        const onUp = () => {
            if (!down) return
            down = false
            el.style.cursor = "grab"
            const max = el.scrollWidth - el.clientWidth
            target = Math.max(0, Math.min(max, el.scrollLeft - vel * 260))
            if (!anim) anim = requestAnimationFrame(step)
        }
        const onClick = (e: MouseEvent) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false } }
        el.style.cursor = "grab"
        el.addEventListener("wheel", onWheel, { passive: false })
        el.addEventListener("pointerdown", onDown)
        window.addEventListener("pointermove", onMove)
        window.addEventListener("pointerup", onUp)
        el.addEventListener("click", onClick, true)
        return () => {
            el.removeEventListener("wheel", onWheel); el.removeEventListener("pointerdown", onDown)
            window.removeEventListener("pointermove", onMove); window.removeEventListener("pointerup", onUp)
            el.removeEventListener("click", onClick, true)
            if (anim) cancelAnimationFrame(anim)
        }
    }, [])
    return ref
}
