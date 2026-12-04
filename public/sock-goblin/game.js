"use strict"

const levelSeconds = [15, 13, 11, 9, 7]
const pairsPerRound = 5
const patterns = [
  { id: "stars", name: "Star Dust", motif: "Green sock with yellow stars" },
  { id: "potatoes", name: "Couch Potatoes", motif: "Red sock with little potatoes" },
  { id: "cherries", name: "Cherry on Top", motif: "Cream sock with cherries" },
  { id: "checker", name: "Check Please", motif: "Blue sock with a green checkerboard" },
  { id: "dots", name: "Bubble Pop", motif: "Purple polka dot sock" },
  { id: "trees", name: "Tree Farm", motif: "Gold sock with little green fir trees" },
  { id: "hearts", name: "Love Notes", motif: "Pink sock with berry-red hearts" },
  { id: "snow", name: "Snow Day", motif: "Teal sock with cream snowflakes" },
  { id: "stripes", name: "Candy Cane", motif: "Coral sock with diagonal cream stripes" },
  { id: "bows", name: "Gift Wrap", motif: "Grape-purple sock with yellow bows" },
  { id: "citrus", name: "Orange Peel", motif: "Orange sock with citrus slices" },
  { id: "night", name: "Night Owl", motif: "Indigo sock with yellow crescent moons" },
  { id: "mushroom", name: "Forager", motif: "Cream sock with red mushrooms" },
  { id: "mint", name: "Mint Match", motif: "Teal sock with mint-green diamonds" },
]
const rewards = [
  {
    id: "special",
    name: "Home Alone · Red",
    image: "assets/holiday-sock.webp",
    motif: "Red holiday sock with a green cuff and toe, cream knit patterns, and a hands-on-cheeks face",
  },
  { id: "home-green", name: "Home Alone · Green", image: "assets/home-alone-green.webp", motif: "Green sock with a gold-faced character in a Santa hat" },
  { id: "home-purple", name: "Home Alone · Purple", image: "assets/home-alone-purple.webp", motif: "Purple sock with a green-faced character in a striped hat" },
  { id: "home-blue", name: "Home Alone · Blue", image: "assets/home-alone-blue.webp", motif: "Blue sock with red trim and a character in a dark cap" },
  { id: "aurora", name: "Northern Lights", motif: "Indigo sock with pale aqua sparkles" },
  { id: "penguin", name: "Penguin Parade", motif: "Blue sock with small penguins and a pink cuff" },
  { id: "ginger", name: "Gingerbread Club", motif: "Green sock with gingerbread faces" },
]
const sockStories = {
  stars: "For the nights when the snow looks like stardust.",
  potatoes: "Best worn under a blanket with the remote within reach.",
  cherries: "A little taste of summer in the middle of winter.",
  checker: "A picnic blanket, shrunk down to sock size.",
  dots: "A little bubble wrap for your feet.",
  trees: "A tiny tree farm that fits inside your boots.",
  hearts: "A love note you can wear on your feet.",
  snow: "For watching the first flakes from the warm side of the window.",
  stripes: "The candy cane that survived the holidays.",
  bows: "The gift wrap worth keeping.",
  citrus: "For peeling oranges at the kitchen table.",
  night: "For the walk home after the last streetlights come on.",
  mushroom: "A little forest floor under each boot.",
  mint: "Like the mint you find at the bottom of your coat pocket.",
  aurora: "Piggy stayed up to watch these lights.",
  penguin: "A whole parade of tiny waddles.",
  ginger: "Fresh from Piggy’s very small oven.",
  "home-green": "A little Christmas green for the movie marathon.",
  "home-purple": "The purple pair from Piggy’s holiday sock hunt.",
  "home-blue": "The blue pair goes with Piggy’s favourite winter pyjamas.",
  special: "I went to McDonald’s for the socks.",
}
const albumItems = [...patterns, ...rewards]
const storageKey = "sock-goblin.collection.v1"
const pile = document.querySelector("#pile")
const start = document.querySelector("#start")
const timer = document.querySelector("#timer")
const progress = document.querySelector("#time-progress")
const pairCount = document.querySelector("#pair-count")
const pairDots = [...document.querySelectorAll(".pair-dots i")]
const feedback = document.querySelector("#feedback")
const album = document.querySelector("#album")
const result = document.querySelector("#result")

function sockImage(item) {
  return item.image ?? "assets/winter-" + item.id + ".webp"
}

function readCollection() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || "[]")
    if (Array.isArray(saved)) return new Set(saved.filter(id => albumItems.some(item => item.id === id)))
  } catch {
    // The game also works in browsers that block storage.
  }
  return new Set()
}
const collected = readCollection()
const boxKey = "sock-goblin.blind-box-pending.v2"
let boxEarned = false
try {
  const pending = localStorage.getItem(boxKey)
  boxEarned = pending === "yes" || (
    pending === null && !collected.has("special") &&
    localStorage.getItem("sock-goblin.blind-box-earned.v1") === "yes"
  )
} catch {
  // The prize remains available in the current session when storage is blocked.
}

function earnBlindBox() {
  if (boxEarned || rewards.every(item => collected.has(item.id))) return
  boxEarned = true
  try {
    localStorage.setItem(boxKey, "yes")
  } catch {
    // Keep the earned box available in this session.
  }
}

function collect(id) {
  if (collected.has(id)) return
  collected.add(id)
  try {
    localStorage.setItem(storageKey, JSON.stringify([...collected]))
  } catch {
    // Keep the current session's collection available.
  }
}

let cards = []
let matched = new Set()
let selected = null
let settling = 0
let clock = 0
let deadline = 0
let remaining = levelSeconds[0] * 1000
let level = 0
let playing = false
let lastTickSound = 0
let roundMode = "shuffle"
let hintUsed = false
const hintButton = document.querySelector("#pig-hint")
const treeBulbs = [...document.querySelectorAll(".tree-bulbs i")]

function shuffle(items, random) {
  for (let i = items.length - 1; i > 0; i--) {
    const swap = Math.floor(random() * (i + 1))
    ;[items[i], items[swap]] = [items[swap], items[i]]
  }
  return items
}

function dailyKey() {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Toronto", year: "numeric", month: "2-digit", day: "2-digit",
  }).format(new Date())
}

function createPile(random = Math.random) {
  const roundPatterns = shuffle([...patterns], random).slice(0, pairsPerRound)
  const items = shuffle(roundPatterns.flatMap(pattern => ["Left", "Right"].map(side => ({ pattern, side }))), random)
  cards = items.map(({ pattern, side }) => {
    const button = document.createElement("button")
    const image = new Image(264, 288)
    button.type = "button"
    button.className = "sock"
    button.dataset.side = side
    button.setAttribute("aria-label", side + " · " + pattern.motif)
    button.setAttribute("aria-pressed", "false")
    button.disabled = !playing
    image.src = sockImage(pattern)
    image.alt = ""
    image.draggable = false
    button.append(image)
    const card = { pattern, button }
    button.addEventListener("click", () => pick(card))
    return card
  })
  pile.replaceChildren(...cards.map(card => card.button))
}

function say(message, tone = "") {
  feedback.textContent = message
  feedback.dataset.tone = tone
}

function renderScore() {
  treeBulbs.forEach((bulb, index) => bulb.classList.toggle("lit", index < matched.size))
  pile.dataset.treeLit = String(matched.size === pairsPerRound)
  pairCount.firstChild.textContent = String(matched.size)
  for (const [index, dot] of pairDots.entries()) dot.classList.toggle("filled", index < matched.size)
}

function renderTimer() {
  const seconds = Math.ceil(remaining / 1000)
  timer.textContent = "0:" + String(seconds).padStart(2, "0")
  timer.parentElement.classList.toggle("is-low", seconds <= 5)
  progress.value = remaining / 1000
}

function clearClock() {
  window.clearInterval(clock)
  clock = 0
}

function tick() {
  remaining = Math.max(0, deadline - performance.now())
  renderTimer()
  const seconds = Math.ceil(remaining / 1000)
  if (seconds > 0 && seconds <= 5 && seconds !== lastTickSound) {
    lastTickSound = seconds
    window.sockEffects?.play("tick")
  }
  if (remaining === 0) finish(false)
}

function startClock() {
  deadline = performance.now() + remaining
  clock = window.setInterval(tick, 120)
}

let clearPigEntrance = null

function animatePigEntrance(board, fromHouse) {
  const animate = window.Motion?.animate
  if (!animate || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return
  const hero = document.querySelector(".winter-pig").getBoundingClientRect()
  const spectator = board.querySelector(".pig-cheer img")
  board.classList.add("pig-in-transit")
  const target = spectator.getBoundingClientRect()
  const sourceX = hero.left + hero.width * 175 / 1040
  const sourceY = hero.top + hero.height * 427 / 700
  const visible = (y, height) => y >= 0 && y + height <= window.innerHeight
  const travelsAcrossPage = fromHouse && visible(sourceY, hero.height * 199 / 700) && visible(target.top, target.height)
  const startX = travelsAcrossPage ? sourceX - target.left : -42
  const startY = travelsAcrossPage ? sourceY - target.top : 8
  const scale = travelsAcrossPage ? hero.width * 172 / 1040 / target.width : .9
  const runner = spectator.cloneNode()
  runner.setAttribute("aria-hidden", "true")
  Object.assign(runner.style, {
    position: "fixed", left: target.left + "px", top: target.top + "px",
    width: target.width + "px", zIndex: "10", pointerEvents: "none",
    transformOrigin: "top left",
  })
  document.body.append(runner)

  const pose = (x, y, size, angle) => `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${size})`
  const hop = animate(runner, {
    transform: [
      pose(startX, startY, scale, 0),
      pose(startX * .72, startY * .72 - 24, (scale * 2 + 1) / 3, -10),
      pose(startX * .42, startY * .42, (scale + 2) / 3, 7),
      pose(startX * .15, startY * .15 - 14, 1, -6),
      pose(0, 0, 1, 0),
    ],
  }, { duration: travelsAcrossPage ? .85 : .45, ease: "easeOut" })
  const cleanup = () => {
    if (clearPigEntrance !== cleanup) return
    clearPigEntrance = null
    runner.remove()
    board.classList.remove("pig-in-transit")
    hop.stop()
  }
  clearPigEntrance = cleanup
  hop.then(cleanup)
}

function giveHint() {
  if (!playing || hintUsed || settling || album.open) return
  tick()
  if (!playing) return
  const id = selected?.pattern.id ?? cards.find(card => !matched.has(card.pattern.id))?.pattern.id
  if (!id) return
  hintUsed = true
  hintButton.disabled = true
  hintButton.title = "Hint used this round"
  for (const card of cards.filter(card => card.pattern.id === id)) {
    card.button.classList.add("is-hinted")
    window.setTimeout(() => card.button.classList.remove("is-hinted"), 1750)
  }
  say("Piggy spotted a pair of " + patterns.find(pattern => pattern.id === id).name + " socks.", "yes")
}

function begin(mode = "shuffle") {
  roundMode = mode
  hintUsed = false
  hintButton.disabled = false
  hintButton.title = "Ask piggy for a hint"
  lastTickSound = 0
  window.sockEffects?.prepare()
  const fromHouse = !playing
  clearPigEntrance?.()
  if (result.open) result.close()
  clearClock()
  window.clearTimeout(settling)
  settling = 0
  selected = null
  matched = new Set()
  const seconds = mode === "daily" ? levelSeconds[0] : levelSeconds[level]
  remaining = seconds * 1000
  progress.max = seconds
  document.querySelector("#round-level").textContent = mode === "daily" ? "Daily challenge" : "Level " + (level + 1)
  playing = true
  pile.closest(".game-table").classList.add("is-playing")
  createPile(mode === "daily" ? new Math.seedrandom("sock-goblin-v1-" + dailyKey()) : Math.random)
  renderScore()
  renderTimer()
  say(mode === "daily" ? "Daily challenge · Today’s five pairs." : "Pick two socks with the same pattern.")
  start.textContent = "Restart round"
  startClock()
  cards[0].button.focus({ preventScroll: true })
  const board = pile.closest(".game-table")
  if (board.getBoundingClientRect().bottom > window.innerHeight) {
    board.scrollIntoView({ block: "nearest" })
  }
  animatePigEntrance(board, fromHouse)
}

function setSelected(card, value) {
  card.button.setAttribute("aria-pressed", String(value))
}

function pick(card) {
  if (!playing || album.open || settling || matched.has(card.pattern.id)) return
  tick()
  if (!playing) return
  if (!selected) {
    selected = card
    setSelected(card, true)
    say("Find the other sock with that pattern.")
    return
  }
  const first = selected
  selected = null
  if (first === card) {
    setSelected(card, false)
    say("Pick two socks with the same pattern.")
    return
  }

  if (first.pattern.id === card.pattern.id) {
    matched.add(card.pattern.id)
    collect(card.pattern.id)
    renderScore()
    for (const match of [first, card]) {
      setSelected(match, false)
      match.button.classList.add("is-match")
      match.button.disabled = true
    }
    say("Pair found! " + card.pattern.name + " goes in your collection.", "yes")
    if (matched.size === pairsPerRound) {
      earnBlindBox()
      finish(true)
    } else {
      window.sockEffects?.play("match")
      const next = cards.find(item => !item.button.disabled)
      next?.button.focus({ preventScroll: true })
    }
    return
  }

  setSelected(card, true)
  first.button.classList.add("is-mismatch")
  card.button.classList.add("is-mismatch")
  say("So close! Those patterns are different.", "no")
  settling = window.setTimeout(() => {
    for (const item of [first, card]) {
      setSelected(item, false)
      item.button.classList.remove("is-mismatch")
    }
    settling = 0
  }, 480)
}

function finish(won) {
  clearPigEntrance?.()
  clearClock()
  window.clearTimeout(settling)
  settling = 0
  selected = null
  playing = false
  pile.closest(".game-table").classList.remove("is-playing")
  for (const card of cards) {
    card.button.classList.remove("is-mismatch")
    setSelected(card, false)
    card.button.disabled = true
  }
  const advance = won && roundMode === "shuffle" && level < levelSeconds.length - 1
  if (advance) level += 1
  start.textContent = advance ? "Next level" : won ? "Play again" : "Try again"
  document.querySelector("#replay").textContent = start.textContent
  say(won ? "Every sock found its match!" : "Time’s up! Your pairs are in the collection.")
  renderResult(won)
  result.showModal()
  if (won) {
    window.sockEffects?.play("win")
    window.sockEffects?.celebrate()
  }
}

function renderResult(won, prize = null) {
  const canOpen = won && boxEarned && rewards.some(item => !collected.has(item.id))
  const art = document.querySelector("#result-art")
  const prizeArt = document.querySelector("#result-prize")
  art.src = canOpen ? "assets/pig-blind-box.webp" : won ? "assets/cheering-pig.webp" : "assets/crying-pig.webp"
  art.alt = canOpen ? "Piggy holding a wrapped blind box" : won ? "Piggy cheering" : "Piggy crying"
  prizeArt.parentElement.hidden = !prize
  if (prize) {
    prizeArt.src = sockImage(prize)
    prizeArt.alt = prize.motif
  }
  result.classList.toggle("is-victory", won)
  result.classList.toggle("is-timeout", !won)
  document.querySelector("#open-blind-box").hidden = !canOpen
  document.querySelector("#result-title").textContent = prize ? "Surprise! " + prize.name : won ? "You found all five!" : "Time’s up!"
  document.querySelector("#result-copy").textContent = canOpen
    ? "Piggy brought you a blind box. Open it to find out what’s inside!"
    : won
      ? prize ? prize.name + " is now in your collection." : "You’ve collected every blind-box design!"
      : "You matched " + matched.size + " of 5 pairs. The socks you found are saved in your collection."
}

document.querySelector("#open-blind-box").addEventListener("click", () => {
  if (!boxEarned) return
  const available = rewards.filter(item => !collected.has(item.id))
  if (!available.length) return
  const prize = available[Math.floor(Math.random() * available.length)]
  collect(prize.id)
  boxEarned = false
  try {
    localStorage.setItem(boxKey, "no")
  } catch {
    // Keep the opened state in the current session.
  }
  renderResult(true, prize)
  document.querySelector("#result-collection").focus()
  window.sockEffects?.play("win")
  window.sockEffects?.celebrate()
})

function showAlbum() {
  if (playing) {
    tick()
    if (!playing) return
    clearClock()
  }
  if (result.open) result.close()
  document.querySelector("#reopen-blind-box").hidden = !boxEarned || playing || rewards.every(item => collected.has(item.id))
  document.querySelector("#album-summary").textContent = collected.size + " of " + albumItems.length + " designs collected"
  const items = albumItems.map(item => {
    const unlocked = collected.has(item.id)
    const entry = document.createElement("li")
    const asset = new Image(264, 288)
    const label = document.createElement("span")
    const status = document.createElement("small")
    entry.dataset.locked = String(!unlocked)
    asset.alt = unlocked ? item.motif : ""
    const sealed = !unlocked && rewards.includes(item)
    asset.src = sealed ? "assets/blind-box.webp" : sockImage(item)
    label.textContent = sealed ? "Mystery blind box" : item.name
    status.textContent = unlocked ? "Collected" : sealed ? "Match all five" : "Locked"
    if (unlocked) {
      const tag = document.createElement("button")
      tag.type = "button"
      tag.className = "story-tag"
      tag.setAttribute("aria-label", "Flip " + item.name + " sock tag")
      tag.setAttribute("aria-pressed", "false")
      status.textContent = "Flip for story"
      const story = document.createElement("span")
      story.className = "sock-story"
      story.textContent = sockStories[item.id]
      story.hidden = true
      tag.append(asset, label, status, story)
      tag.addEventListener("click", () => {
        const flipped = story.hidden
        story.hidden = !flipped
        asset.hidden = flipped
        status.textContent = flipped ? "Flip back" : "Flip for story"
        tag.setAttribute("aria-pressed", String(flipped))
        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
          window.Motion?.animate(tag, { scaleX: [.82, 1], opacity: [.65, 1] }, { duration: .2 })
        }
      })
      entry.append(tag)
    } else {
      entry.append(asset, label, status)
    }
    return entry
  })
  document.querySelector("#album-list").replaceChildren(...items)
  album.showModal()
}

document.querySelector("#reopen-blind-box").addEventListener("click", () => {
  if (!boxEarned || playing) return
  album.close()
  renderResult(true)
  result.showModal()
})

album.addEventListener("close", () => {
  if (playing && !clock) startClock()
})
hintButton.addEventListener("click", giveHint)
start.addEventListener("click", () => begin())
document.querySelector("#daily").addEventListener("click", () => begin("daily"))
document.querySelector("#replay").addEventListener("click", () => begin(roundMode))
document.querySelector("#album-open").addEventListener("click", showAlbum)
document.querySelector("#result-collection").addEventListener("click", showAlbum)
document.querySelector("[data-close='album']").addEventListener("click", () => album.close())
createPile()
