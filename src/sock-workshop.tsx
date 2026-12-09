import * as React from "react"
import { createRoot } from "react-dom/client"
import { ART_SIZE, PATTERNS, PATCHES, YARNS, drawPair, getPatchPosition } from "./sock-workshop-art"
import type { Design } from "./sock-workshop-art"
import "./sock-workshop.css"

const ASSETS = "/sock-goblin/assets/"
const INITIAL: Design = { cut: "Crew", yarn: 0, trim: 5, pattern: "Plain", stamps: [] }
const PATCH_LIMIT = 8
const PATCH_SPOTS = [
    { x: 128, y: 139 }, { x: 142, y: 179 }, { x: 111, y: 219 }, { x: 81, y: 257 },
    { x: 130, y: 251 }, { x: 159, y: 216 }, { x: 40, y: 267 }, { x: 146, y: 109 },
]

type Tool =
    | { type: "cut"; value: Design["cut"] }
    | { type: "yarn" | "trim" | "patch"; index: number }
    | { type: "pattern"; value: Design["pattern"] }

type Point = { x: number; y: number }

function ToolArt({ tool }: { tool: Tool }) {
    switch (tool.type) {
        case "yarn":
        case "trim":
            return <span className="ws-yarn-ball" style={{ "--yarn": YARNS[tool.index].hex } as React.CSSProperties} />
        case "pattern":
            return <span className="ws-fabric" data-pattern={tool.value} />
        case "patch":
            return <span className="ws-stamp" style={{ "--stamp": PATCHES[tool.index].colour } as React.CSSProperties}>
                {PATCHES[tool.index].glyph}
            </span>
        case "cut":
            return <span className="ws-cut" data-cut={tool.value} />
    }
}

function Workshop() {
    const [design, setDesign] = React.useState(INITIAL)
    const [patch, setPatch] = React.useState<number | null>(null)
    const [packed, setPacked] = React.useState(false)
    const [notice, setNotice] = React.useState("")
    const [held, setHeld] = React.useState<(Point & { tool: Tool }) | null>(null)
    const [overSock, setOverSock] = React.useState(false)
    const press = React.useRef<(Point & { pointerId: number; moved: boolean }) | null>(null)
    const suppressClick = React.useRef(false)
    const canvas = React.useRef<HTMLCanvasElement>(null)
    const toolsTitle = React.useRef<HTMLHeadingElement>(null)
    const focusTools = React.useRef(false)
    const atLimit = design.stamps.length >= PATCH_LIMIT

    React.useEffect(() => {
        if (canvas.current) drawPair(canvas.current, design)
    }, [design])

    React.useLayoutEffect(() => {
        if (!focusTools.current) return
        focusTools.current = false
        toolsTitle.current?.focus({ preventScroll: true })
    }, [packed])

    function addPatch(kind: number, point: Point) {
        if (atLimit) {
            setNotice("The pair is full. Undo a stamp to make a little room.")
            return
        }
        setDesign({ ...design, stamps: [...design.stamps, { ...point, kind }] })
        setNotice(`${PATCHES[kind].name} stamped on both socks.`)
    }

    function applyTool(tool: Tool, point?: Point) {
        switch (tool.type) {
            case "cut": {
                if (design.cut === tool.value) return
                // The ankle stays in place as the leg gets longer or shorter.
                const legRatio = tool.value === "Ankle" ? 67 / 140 : 140 / 67
                const stamps = design.stamps.map((stamp) => stamp.y < 160
                    ? { ...stamp, y: 160 + (stamp.y - 160) * legRatio }
                    : stamp)
                setDesign({ ...design, cut: tool.value, stamps })
                setNotice(`${tool.value} socks.`)
                break
            }
            case "yarn":
            case "trim":
                setDesign({ ...design, [tool.type]: tool.index })
                setNotice(`${YARNS[tool.index].name} ${tool.type === "trim" ? "trim" : "socks"}.`)
                break
            case "pattern":
                setDesign({ ...design, pattern: tool.value })
                setNotice(`${tool.value} fabric.`)
                break
            case "patch":
                setPatch(tool.index)
                if (point) addPatch(tool.index, point)
                else setNotice(`${PATCHES[tool.index].name} picked up. Tap a sock to stamp it.`)
                break
        }
    }

    function positionOnSock(tool: Tool, x: number, y: number) {
        return canvas.current ? getPatchPosition(canvas.current, design, x, y, tool.type === "patch" ? undefined : 0) : null
    }

    function resetDrag() {
        press.current = null
        setHeld(null)
        setOverSock(false)
    }

    function toolButton(tool: Tool, label: string, selected: boolean, showLabel = true) {
        return (
            <button key={label} type="button" className={`ws-tool ws-tool--${tool.type}`}
                aria-label={label} title={label} aria-pressed={selected}
                onClick={(event) => {
                    if (!event.detail || !suppressClick.current) applyTool(tool)
                    suppressClick.current = false
                }}
                onPointerDown={(event) => {
                    if (!event.isPrimary || event.button !== 0) return
                    suppressClick.current = false
                    event.currentTarget.setPointerCapture(event.pointerId)
                    press.current = { x: event.clientX, y: event.clientY, pointerId: event.pointerId, moved: false }
                }}
                onPointerMove={(event) => {
                    const start = press.current
                    if (!start || start.pointerId !== event.pointerId) return
                    const { clientX: x, clientY: y } = event
                    if (!start.moved && Math.hypot(x - start.x, y - start.y) < 8) return
                    start.moved = true
                    setHeld({ x, y, tool })
                    setOverSock(!!positionOnSock(tool, x, y))
                }}
                onPointerUp={(event) => {
                    const start = press.current
                    if (!start || start.pointerId !== event.pointerId) return
                    resetDrag()
                    if (!start.moved) return
                    suppressClick.current = true
                    const point = positionOnSock(tool, event.clientX, event.clientY)
                    if (point) applyTool(tool, point)
                    else setNotice("Drop it on either sock.")
                }}
                onLostPointerCapture={(event) => {
                    if (press.current?.pointerId === event.pointerId) resetDrag()
                }}>
                <span aria-hidden="true"><ToolArt tool={tool} /></span>
                {showLabel && label}
            </button>
        )
    }

    function stampSock(event: React.MouseEvent<HTMLCanvasElement>) {
        if (packed || patch === null) return
        const point = positionOnSock({ type: "patch", index: patch }, event.clientX, event.clientY)
        if (point) addPatch(patch, point)
        else setNotice("Try a spot a little farther inside the sock.")
    }

    function downloadPair() {
        if (!canvas.current) return
        const link = document.createElement("a")
        link.download = "my-sock-goblin-pair.png"
        link.href = canvas.current.toDataURL("image/png")
        link.click()
    }

    function openWorktable(reset: boolean) {
        if (reset) {
            setDesign(INITIAL)
            setPatch(null)
        }
        focusTools.current = true
        setPacked(false)
        setNotice("")
    }

    const patchDescription = design.stamps.length === 1 ? "1 patch" : `${design.stamps.length} patches`
    const preview = `${YARNS[design.yarn].name} ${design.cut.toLowerCase()} socks with ${YARNS[design.trim].name.toLowerCase()} trim, ${design.pattern.toLowerCase()}${design.stamps.length ? ` and ${patchDescription}` : ""}`

    return (
        <main className="ws">
            <a href="/sock-goblin/" className="ws-back"><span aria-hidden="true">←</span> Sock Goblin</a>
            <h1>Piggy’s Sock Workshop</h1>

            <section className="ws-table" aria-label="Sock-making table">
                <div className="ws-worktop">
                    <div className={`ws-mat${packed ? " is-wrapped" : ""}${overSock ? " is-over-sock" : ""}`}>
                        <canvas ref={canvas} className={!packed && patch !== null && !atLimit ? "ws-stamping" : ""}
                            width={ART_SIZE.width * 2} height={ART_SIZE.height * 2}
                            role="img" aria-label={preview} onClick={stampSock}>
                            {preview}
                        </canvas>
                        {packed && <img className="ws-wrap-effect" src={ASSETS + "blind-box.webp"} alt="" />}
                    </div>
                    <div className="ws-helper">
                        <img src={ASSETS + (packed ? "pig-blind-box.webp" : "cheering-pig.webp")} alt="" width="84" height="84" />
                        <p>{packed ? "All tucked in. I’d wear those!" : "Here are your socks! Drag something onto one to try it on both."}</p>
                    </div>
                </div>

                <div className="ws-tools">
                    <h2 ref={toolsTitle} tabIndex={-1}>{packed ? "All wrapped!" : "Make them yours"}</h2>
                    {!packed ? (
                        <>
                            <div className="ws-shelves">
                                <fieldset className="ws-field ws-style">
                                    <legend>Sock shape</legend>
                                    <div className="ws-options">
                                        {(["Crew", "Ankle"] as const).map((cut) => toolButton({ type: "cut", value: cut }, cut, cut === design.cut))}
                                    </div>
                                </fieldset>
                                <fieldset className="ws-field ws-patterns">
                                    <legend>Fabric</legend>
                                    <div className="ws-options">
                                        {PATTERNS.map((pattern) => toolButton({ type: "pattern", value: pattern }, pattern, pattern === design.pattern))}
                                    </div>
                                </fieldset>
                            </div>
                            {([["yarn", "Main yarn"], ["trim", "Cuff, heel & toe"]] as const).map(([type, label]) => (
                                <fieldset key={type} className="ws-field">
                                    <legend>{label} <span>{YARNS[design[type]].name}</span></legend>
                                    <div className="ws-yarns">
                                        {YARNS.map((yarn, index) => toolButton({ type, index }, `${label}: ${yarn.name}`, index === design[type], false))}
                                    </div>
                                </fieldset>
                            ))}
                            <fieldset className="ws-field">
                                <legend>Stamps</legend>
                                <div className="ws-options ws-patches">
                                    {PATCHES.map(({ name }, index) => toolButton({ type: "patch", index }, name, patch === index))}
                                </div>
                            </fieldset>
                            <div className="ws-actions">
                                <button type="button" className="ws-plain" disabled={patch === null || atLimit} onClick={() => {
                                    if (patch === null) return
                                    const openSpot = PATCH_SPOTS.find((point) => !design.stamps.some(
                                        (stamp) => Math.hypot(point.x - stamp.x, point.y - stamp.y) < 22,
                                    ))
                                    addPatch(patch, openSpot ?? PATCH_SPOTS[design.stamps.length])
                                }}>Add stamp</button>
                                <button type="button" className="ws-plain" disabled={!design.stamps.length}
                                    onClick={() => {
                                        setDesign({ ...design, stamps: design.stamps.slice(0, -1) })
                                        setNotice("Last stamp lifted off.")
                                    }}>Undo stamp</button>
                                <button className="ws-primary" type="button" onClick={() => {
                                    focusTools.current = true
                                    setPacked(true)
                                    setNotice("Your socks are wrapped and ready to download.")
                                }}>Give to Piggy</button>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="ws-parcel">
                                <img src={ASSETS + "blind-box.webp"} alt="" width="134" height="134" />
                                <p>Take your new pair home, or make one for a friend.</p>
                            </div>
                            <div className="ws-actions">
                                <button className="ws-primary" type="button" onClick={downloadPair}>Download PNG</button>
                                <button className="ws-plain" type="button" onClick={() => openWorktable(false)}>Keep editing</button>
                                <button className="ws-plain" type="button" onClick={() => openWorktable(true)}>Make another</button>
                            </div>
                        </>
                    )}
                    <p className="ws-status" role="status">{notice}</p>
                </div>
            </section>
            {held && <div className={`ws-held${overSock ? " is-over-sock" : ""}`} aria-hidden="true"
                style={{ transform: `translate(${held.x}px, ${held.y}px)` }}>
                <ToolArt tool={held.tool} />
            </div>}
        </main>
    )
}

createRoot(document.getElementById("workshop")!).render(<Workshop />)
