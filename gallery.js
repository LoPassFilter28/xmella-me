// xMella gallery. Motion direction credits are linked in the footer.
const root = document.documentElement,
  q = (s) => document.querySelector(s)
const main = q("main"),
  nav = q("nav"),
  projects = q("#projects"),
  lights = q("#lights"),
  primaryGrid = q("#primary-grid"),
  dominicanGrid = q("#dominican-grid"),
  openDominicanBtn = q("#open-dominican"),
  closeDominicanBtn = q("#close-dominican")
const cards = Array.from(nav.querySelectorAll(".card")),
  statue = q("figure"),
  bust = q(".bust"),
  pillar = q("#pillar")
const reduce = matchMedia("(prefers-reduced-motion:reduce)"),
  phone = matchMedia("(max-width:900px)")
const many = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("")
const polar = (a, r) => [70 + Math.cos(a) * r, 70 + Math.sin(a) * r].map((x) => x.toFixed(1)).join(" ")

// Math Visualizer phyllotaxis seeds
const seedsEl = q(".seeds")
if (seedsEl) {
  seedsEl.innerHTML = many(328, (i) => {
    const [x, y] = polar(i * 2.39996, 3.6 * Math.sqrt(i)).split(" ")
    return `<circle cx="${x}" cy="${y}" r="${(1.85 - i / 395).toFixed(2)}" fill="hsl(${42 + i * 0.42} 100% ${78 - i * 0.05}%)"/>`
  })
}

// Tito Mella marine compass rose
const marineEl = q(".marine")
if (marineEl) {
  marineEl.innerHTML =
    `<g stroke="#97ffe3" stroke-width=".55" opacity=".79">${many(6, (i) => `<circle cx="70" cy="70" r="${34 + i * i * 0.8}"/>`)}${many(48, (i) => `<path d="M${polar((i * Math.PI) / 24, 38)}L${polar((i * Math.PI) / 24, i % 4 ? 41 : 48)}"/>`)}</g><g transform="rotate(21 70 70)">${many(8, (i) => `<g transform="rotate(${i * 45} 70 70)"><path fill="#ffe2a5" d="M70 70 63 65 70 ${i % 2 ? 44 : 14}Z"/><path fill="#afa779" d="M70 70 77 65 70 ${i % 2 ? 44 : 14}Z"/></g>`)}</g><circle cx="70" cy="70" r="6" fill="#143e47" stroke="#ffe6a6"/>`
}

// Sound of Discrete Math procedural torus-wave + K6 lattice + wake bars
const latticeEl = q(".lattice")
if (latticeEl) {
  const k6 = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI * 2 * i) / 6 - Math.PI / 6
    return [122 + Math.cos(a) * 34, 66 + Math.sin(a) * 34]
  })
  let edges = ""
  for (let i = 0; i < 6; i++) {
    for (let j = i + 1; j < 6; j++) {
      edges += `<line x1="${k6[i][0].toFixed(1)}" y1="${k6[i][1].toFixed(1)}" x2="${k6[j][0].toFixed(1)}" y2="${k6[j][1].toFixed(1)}"/>`
    }
  }
  const rings = many(7, (i) => {
    const rx = 20 + i * 7.5
    const ry = 42 - i * 2.5
    return `<ellipse cx="122" cy="66" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" transform="rotate(${i * 18 - 24} 122 66)" stroke="${i % 2 ? "#4cc9f0" : "#ff7a45"}" stroke-width=".9" opacity="${(0.42 - i * 0.04).toFixed(2)}"/>`
  })
  const bars = many(16, (i) => {
    const x = 68 + i * 6.2
    const h = 10 + Math.sin(i * 0.65) * 10 + (i === 9 ? 16 : i === 8 || i === 10 ? 11 : 0)
    const y = 114 - h * 0.5
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="3" height="${h.toFixed(1)}" rx="1.5" fill="${i < 10 ? "#ff8656" : "#4cc9f0"}" opacity="${i < 10 ? "0.9" : "0.45"}"/>`
  })
  const nodes = k6
    .map(
      ([x, y], i) =>
        `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 2 ? 3.2 : 2.5}" fill="${i % 2 ? "#ffd8c2" : "#4cc9f0"}"/>`,
    )
    .join("")
  latticeEl.innerHTML =
    `<g fill="none">${rings}</g>` +
    `<g stroke="#ff9c6e" stroke-width=".85" opacity=".46">${edges}</g>` +
    `<g>${nodes}</g>` +
    `<g>${bars}</g>`
}

let anim = [],
  open = true,
  inDominican = false

function animateStage(stage, initial = false) {
  anim.forEach((a) => a.cancel())
  if (reduce.matches || !window.Animation) return
  const targets = Array.from(stage.querySelectorAll(".card"))
  anim = targets.map((el, i) => {
    const angle = el.style.getPropertyValue("--tilt") || "0deg"
    return el.animate(
      [
        { transform: "translateY(20px) scale(.42)", opacity: 0 },
        { opacity: 1, offset: 0.42 },
        { transform: "scale(1.045) rotate(" + angle + ")", offset: 0.73 },
        { transform: "scale(1) rotate(" + angle + ")", opacity: 1 },
      ],
      {
        duration: initial ? 620 : 520,
        delay: i * 50,
        easing: "cubic-bezier(.22,.84,.33,1)",
        fill: "backwards",
      },
    )
  })
}

function setDominicanView(show, focusTarget = true) {
  inDominican = show
  if (primaryGrid && dominicanGrid) {
    primaryGrid.hidden = show
    dominicanGrid.hidden = !show
    openDominicanBtn?.setAttribute("aria-expanded", String(show))
    if (open) {
      animateStage(show ? dominicanGrid : primaryGrid, false)
    }
    if (focusTarget) {
      if (show) closeDominicanBtn?.focus()
      else openDominicanBtn?.focus()
    }
  }
}

function menu(show, initial = false) {
  open = show
  anim.forEach((a) => a.cancel())
  projects.setAttribute("aria-expanded", String(show))
  nav.inert = !show
  main.classList.toggle("folded", !show)
  nav.style.visibility = show ? "visible" : "hidden"
  if (!show) return
  animateStage(inDominican ? dominicanGrid : primaryGrid, initial)
}

menu(true, true)
projects.addEventListener("click", () => {
  if (open && inDominican) {
    setDominicanView(false, false)
    return
  }
  menu(!open)
})
openDominicanBtn?.addEventListener("click", () => setDominicanView(true, true))
closeDominicanBtn?.addEventListener("click", () => setDominicanView(false, true))

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && open && !main.hasAttribute("aria-busy")) {
    if (inDominican) {
      setDominicanView(false, true)
    } else {
      menu(false)
      projects.focus()
    }
  }
})

let lean = 0,
  charge = 0
statue.addEventListener("pointermove", aim, { passive: true })
statue.addEventListener(
  "pointerdown",
  (event) => {
    charge = 1
    aim(event)
  },
  { passive: true },
)
function aim(e) {
  if (!night || reduce.matches) return
  const r = bust.getBoundingClientRect()
  const clamp = (v) => Math.max(0.05, Math.min(0.95, v))
  const x = clamp((e.clientX - r.left) / r.width),
    y = clamp((e.clientY - r.top) / r.height)
  bust.style.setProperty("--x", x * 100 + "%")
  bust.style.setProperty("--y", y * 100 + "%")
  lean = (x - 0.5) * 0.34
}
statue.addEventListener("pointerleave", (e) => {
  if (e.pointerType === "touch") return
  bust.removeAttribute("style")
  lean = 0
})
for (const card of cards)
  card.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse" || reduce.matches) return
    const r = card.getBoundingClientRect()
    card.style.setProperty("--left", (100 * (e.clientX - r.left)) / r.width + "%")
    card.style.setProperty("--top", (100 * (e.clientY - r.top)) / r.height + "%")
  })
// Small procedural radiance texture. Keep it local to the figure and stop it off-screen.
let night = root.dataset.night === "true",
  visible = true,
  frame,
  prev = 0,
  bend = 0
const ctx = pillar.getContext("2d"),
  lite = phone.matches || navigator.connection?.saveData || (navigator.hardwareConcurrency || 8) <= 4
const W = (pillar.width = lite ? 136 : 248),
  H = (pillar.height = lite ? 130 : 252),
  buf = ctx?.createImageData(W, H)
const sin = Math.sin,
  cos = Math.cos
function paint(ms) {
  if (!ctx || !night || !visible || document.hidden) return
  if (!reduce.matches) frame = requestAnimationFrame(paint)
  if (ms && ms - prev < (lite ? 60 : 36)) return
  prev = ms
  const t = ms * 0.00065
  let idx = 0
  bend += (lean - bend) * 0.14
  charge *= 0.91
  for (let j = 0; j < H; j++) {
    const y = j / H - 0.5,
      twist = t + 6.5 * y,
      center = 0.51 + bend * y + 0.018 * sin(twist),
      swell = 0.14 + 0.065 * cos(twist * 0.8) + 0.09 * Math.abs(y) + 0.042 * charge
    const edge = 0.33 - 0.42 * y,
      dy = (0.62 - y) * 1.1,
      flame = cos(12 * y - t)
    for (let i = 0; i < W; i++) {
      const x = (i / W - center) / swell,
        d = x * x,
        wave = sin(3.5 * x + twist + sin(1.9 * x - 5 * y + t * 0.6)),
        r = Math.abs(x + 0.19 * wave)
      const rim = 1 / (1 + 330 * (r - 0.54) ** 2) + 0.69 / (1 + 760 * (r - 0.26 - 0.13 * flame) ** 2)
      const g =
        (0.32 / (1 + 1.6 * d) + 0.62 / (1 + 7 * d) + 0.09 / (1 + 0.6 * d) + rim * 0.42) *
        (1 + charge * 0.56) *
        Math.max(0, 1 - 4 * (i / W - 0.5) ** 2)
      const a = 0.55 + 0.45 * wave
      buf.data[idx++] = g * (156 + 80 * a + 72 * y)
      buf.data[idx++] = g * (116 + 51 * dy + 58 * (1 - a))
      buf.data[idx++] = g * (247 + 92 * edge)
      buf.data[idx++] = Math.min(255, g * 1510)
    }
  }
  ctx.putImageData(buf, 0, 0)
}
function update() {
  cancelAnimationFrame(frame)
  paint(0)
}
function light(on) {
  night = on
  root.dataset.night = String(on)
  lights.setAttribute("aria-pressed", String(on))
  q("meta[name=theme-color]").content = on ? "#090c14" : "#eeeae2"
  update()
}
lights.addEventListener("click", () => {
  light(!night)
  try {
    localStorage.setItem("xm-light", night ? "night" : "day")
  } catch {}
})
light(night)
reduce.addEventListener("change", () => {
  anim.forEach((a) => a.cancel())
  update()
})
document.addEventListener("visibilitychange", update)
new IntersectionObserver(([e]) => {
  visible = e.isIntersecting
  update()
}).observe(statue)
