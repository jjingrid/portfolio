export const ART_SIZE = { width: 580, height: 410 }

export const YARNS = [
    { name: "Cranberry", hex: "#b83a4d" },
    { name: "Pine", hex: "#286855" },
    { name: "Blueberry", hex: "#44598e" },
    { name: "Plum", hex: "#744d79" },
    { name: "Gingerbread", hex: "#b45e32" },
    { name: "Vanilla", hex: "#f9dfa3" },
] as const

export const PATTERNS = ["Plain", "Stripes", "Checks", "Snowfall"] as const
export const PATCHES = [
    { name: "Star", glyph: "✦", colour: "#ffe194" },
    { name: "Heart", glyph: "♥", colour: "#ff9eac" },
    { name: "Tree", glyph: "▲", colour: "#9bd5a8" },
    { name: "Snowflake", glyph: "✻", colour: "#f6f1e0" },
] as const

export type Stamp = { x: number; y: number; kind: number }
export type Design = { cut: "Crew" | "Ankle"; yarn: number; trim: number; pattern: typeof PATTERNS[number]; stamps: Stamp[] }

const SOCK_WIDTH = 200
const FRONT = { x: 121, y: 55 }
const BACK = { x: 254, y: 60 }
const PATCH_SIZE = 18

function sockShape(cut: Design["cut"]) {
    const top = cut === "Crew" ? 0 : 73
    return new Path2D(`M 91 ${top + 4} Q 128 ${top - 2} 167 ${top + 2}
        Q 181 ${top + 2} 181 ${top + 17} L 180 133 Q 179 157 190 174
        Q 207 204 190 232 Q 171 262 124 282 Q 72 306 36 300
        Q 5 295 4 268 Q 2 241 35 224 L 71 205 Q 95 191 91 165
        L 83 ${top + 19} Q 82 ${top + 7} 91 ${top + 4} Z`)
}

function drawPatch(context: CanvasRenderingContext2D, stamp: Stamp) {
    const { glyph, colour } = PATCHES[stamp.kind]
    context.save()
    context.translate(stamp.x, stamp.y)
    context.rotate((stamp.x % 19 - 9) * .02)
    context.font = "bold 32px system-ui"
    context.textBaseline = "middle"
    context.textAlign = "center"
    context.lineWidth = 3
    context.strokeStyle = "#2f2828"
    context.fillStyle = colour
    context.strokeText(glyph, 0, 0)
    context.fillText(glyph, 0, 0)
    context.restore()
}

function drawSock(context: CanvasRenderingContext2D, design: Design, x: number, y: number, mirror: boolean) {
    const shape = sockShape(design.cut)
    const top = design.cut === "Crew" ? 0 : 73
    context.save()
    context.translate(x + (mirror ? SOCK_WIDTH : 0), y)
    if (mirror) context.scale(-1, 1)
    context.fillStyle = YARNS[design.yarn].hex
    context.fill(shape)
    context.save()
    context.clip(shape)
    context.fillStyle = "#fff3d875"
    if (design.pattern === "Stripes") {
        context.save()
        context.rotate(-.31)
        for (let row = 32; row < 375; row += 29) context.fillRect(-92, row, 360, 9)
        context.restore()
    }
    if (design.pattern === "Checks") {
        for (let row = 2; row < 15; row++) {
            for (let column = 0; column < 10; column++) {
                if ((column + row) % 2 === 0) context.fillRect(column * 22, row * 22, 22, 22)
            }
        }
    }
    if (design.pattern === "Snowfall") {
        for (let row = 48; row < 320; row += 35) {
            for (let column = 12 + row % 21; column < 215; column += 37) {
                context.beginPath()
                context.arc(column, row, 3.25, 0, Math.PI * 2)
                context.fill()
            }
        }
    }

    context.fillStyle = YARNS[design.trim].hex
    context.fill(new Path2D(`M 72 ${top - 5} H 191 V ${top + 40} Q 141 ${top + 48} 72 ${top + 40} Z`))
    context.fill(new Path2D("M 3 226 Q 41 224 60 251 Q 78 275 57 308 L -5 307 Z"))
    context.fill(new Path2D("M 181 151 Q 154 153 152 181 Q 147 213 192 233 L 216 205 Z"))
    context.strokeStyle = "#35272b62"
    context.lineWidth = 1.15
    context.stroke(new Path2D(`M 84 ${top + 41} Q 137 ${top + 47} 181 ${top + 40}
        M 19 234 Q 55 245 60 281 M 181 160 Q 154 169 163 191 Q 168 206 189 217`))
    for (let rib = 93; rib < 180; rib += 7) {
        context.stroke(new Path2D(`M ${rib} ${top + 11} l 1 25`))
    }

    // A repeating, staggered knit stitch gives the yarn the same grain at any size.
    context.lineWidth = 1
    for (let row = top + 7; row < 305; row += 5) {
        for (let column = 3 + row % 3; column < 207; column += 5) {
            context.strokeStyle = (column + row) % 4 < 2 ? "#fff8de31" : "#372a3c26"
            context.beginPath()
            context.moveTo(column - 1, row - 1)
            context.lineTo(column, row + 1)
            context.lineTo(column + 1, row - 1)
            context.stroke()
        }
    }
    for (const stamp of design.stamps) drawPatch(context, stamp)
    context.restore()
    context.strokeStyle = "#39282d"
    context.lineWidth = 3
    context.stroke(shape)
    context.restore()
}

export function drawPair(canvas: HTMLCanvasElement, design: Design) {
    const context = canvas.getContext("2d")
    if (!context) return
    context.setTransform(canvas.width / ART_SIZE.width, 0, 0, canvas.height / ART_SIZE.height, 0, 0)
    context.clearRect(0, 0, ART_SIZE.width, ART_SIZE.height)
    drawSock(context, design, BACK.x, BACK.y, true)
    drawSock(context, design, FRONT.x, FRONT.y, false)
}

export function getPatchPosition(canvas: HTMLCanvasElement, design: Design, clientX: number, clientY: number, padding = PATCH_SIZE) {
    const rect = canvas.getBoundingClientRect()
    const x = (clientX - rect.left) * ART_SIZE.width / rect.width
    const y = (clientY - rect.top) * ART_SIZE.height / rect.height
    const context = canvas.getContext("2d")
    if (!context) return null
    const shape = sockShape(design.cut)
    const points = [
        { x: x - FRONT.x, y: y - FRONT.y },
        { x: BACK.x + SOCK_WIDTH - x, y: y - BACK.y },
    ]
    context.save()
    context.resetTransform()
    const hit = points.find((point) => [[0, 0], [-padding, 0], [padding, 0], [0, -padding], [0, padding]].every(
        ([dx, dy]) => context.isPointInPath(shape, point.x + dx, point.y + dy),
    ))
    context.restore()
    return hit ?? null
}
