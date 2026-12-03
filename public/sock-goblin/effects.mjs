import initializeRive from "./assets/rive/canvas_advanced.mjs"

const sounds = window.Howl && Object.fromEntries(
  [["match", .24], ["tick", .13], ["win", .30]].map(([name, volume]) => [
    name, new window.Howl({ src: ["assets/" + name + ".wav"], volume }),
  ])
)
const soundButton = document.querySelector("#sound-toggle")
let soundEnabled = true
if (sounds) {
  soundButton.hidden = false
  soundButton.addEventListener("click", () => {
    soundEnabled = !soundEnabled
    soundButton.textContent = soundEnabled ? "Sound on" : "Sound off"
    soundButton.setAttribute("aria-pressed", String(soundEnabled))
    if (!soundEnabled) Object.values(sounds).forEach(sound => sound.stop())
  })
}

const canvas = document.querySelector("#victory-sparkles")
const result = document.querySelector("#result")
const reduced = matchMedia("(prefers-reduced-motion: reduce)")
let runtimePromise
let renderer
let burst = 0
function prepare() {
  if (reduced.matches) return
  runtimePromise ??= initializeRive({
    locateFile: file => new URL("./assets/rive/" + (file.includes("fallback") ? "rive_fallback.wasm" : "rive.wasm"), import.meta.url).href,
  }).catch(() => null)
}

async function celebrate() {
  if (reduced.matches) return
  prepare()
  const generation = ++burst
  const runtime = await runtimePromise
  if (!runtime || generation !== burst || !result.open) return
  renderer ??= runtime.makeRenderer(canvas)
  const path = runtime.renderFactory.makeRenderPath()
  const paint = runtime.renderFactory.makeRenderPaint()
  const colors = [0xffca69, 0xffa5b8, 0x9ce0bf, 0xaacfff]
  let start
  function draw(frame) {
    start ??= frame
    const progress = Math.min((frame - start) / 1050, 1)
    if (generation !== burst) return
    renderer.clear()
    if (!result.open || progress === 1) return
    for (let i = 0; i < 15; i++) {
      const angle = i * (2 * Math.PI / 15)
      const distance = 42 + 140 * (1 - (1 - progress) ** 2)
      const x = 240 + distance * Math.cos(angle)
      const y = 115 + distance * .60 * Math.sin(angle)
      const radius = (4 + (i % 3) * 2) * (1 - .55 * progress)
      path.reset()
      for (let point = 0; point < 8; point++) {
        const a = point * Math.PI / 4
        const r = point % 2 ? radius * .27 : radius
        path[point ? "lineTo" : "moveTo"](x + r * Math.cos(a), y + r * Math.sin(a))
      }
      path.close()
      const alpha = Math.round(255 * Math.min(1, (1 - progress) * 2.5))
      paint.color((alpha << 24) | colors[i % colors.length])
      renderer.drawPath(path, paint)
    }
    runtime.requestAnimationFrame(draw)
  }
  runtime.requestAnimationFrame(draw)
}

window.sockEffects = {
  prepare,
  play(name) {
    if (soundEnabled) sounds?.[name]?.play()
  },
  celebrate,
}
