// xMella gallery. Motion direction credits are linked in the footer.
const root = document.documentElement,
  q = (s) => document.querySelector(s)
const main = q("main"),
  nav = q("nav"),
  projects = q("#projects"),
  lights = q("#lights")
const cards = Array.from(nav.children),
  statue = q("figure"),
  bust = q(".bust"),
  pillar = q("#pillar")
const reduce = matchMedia("(prefers-reduced-motion:reduce)"),
  phone = matchMedia("(max-width:900px)")
const many = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join("")
const polar = (a, r) => [70 + Math.cos(a) * r, 70 + Math.sin(a) * r].map((x) => x.toFixed(1)).join(" ")
q(".seeds").innerHTML = many(328, (i) => {
  const [x, y] = polar(i * 2.39996, 3.6 * Math.sqrt(i)).split(" ")
  return `<circle cx="${x}" cy="${y}" r="${(1.85 - i / 395).toFixed(2)}" fill="hsl(${42 + i * 0.42} 100% ${78 - i * 0.05}%)"/>`
})
q(".marine").innerHTML =
  `<g stroke="#97ffe3" stroke-width=".55" opacity=".79">${many(6, (i) => `<circle cx="70" cy="70" r="${34 + i * i * 0.8}"/>`)}${many(48, (i) => `<path d="M${polar((i * Math.PI) / 24, 38)}L${polar((i * Math.PI) / 24, i % 4 ? 41 : 48)}"/>`)}</g><g transform="rotate(21 70 70)">${many(8, (i) => `<g transform="rotate(${i * 45} 70 70)"><path fill="#ffe2a5" d="M70 70 63 65 70 ${i % 2 ? 44 : 14}Z"/><path fill="#afa779" d="M70 70 77 65 70 ${i % 2 ? 44 : 14}Z"/></g>`)}</g><circle cx="70" cy="70" r="6" fill="#143e47" stroke="#ffe6a6"/>`
q(".pulse").innerHTML =
  many(
    35,
    (i) =>
      `<ellipse cx="70" cy="70" rx="56" ry="${18 + i * 0.46}" transform="rotate(${i * 4.8} 70 70)" fill="none" stroke="hsl(${22 + i * 6} 100% 78%)" stroke-width=".82"/>`,
  ) + `<circle cx="70" cy="70" r="9" fill="#ffe9c9"/>`
let anim = [],
  open = true
function menu(show, initial = false) {
  open = show
  anim.forEach((a) => a.cancel())
  projects.setAttribute("aria-expanded", String(show))
  nav.inert = !show
  main.classList.toggle("folded", !show)
  nav.style.visibility = show ? "visible" : "hidden"
  if (!show || reduce.matches || !window.Animation) return
  anim = cards.map((el, i) => {
    const angle = el.style.getPropertyValue("--tilt")
    return el.animate(
      [
        { transform: "translateY(20px) scale(.42)", opacity: 0 },
        { opacity: 1, offset: 0.42 },
        { transform: "scale(1.045) rotate(" + angle + ")", offset: 0.73 },
        { transform: "scale(1) rotate(" + angle + ")", opacity: 1 },
      ],
      {
        duration: initial ? 620 : 570,
        delay: i * 53,
        easing: "cubic-bezier(.22,.84,.33,1)",
        fill: "backwards",
      },
    )
  })
}
menu(true, true)
projects.addEventListener("click", () => menu(!open))
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && open && !main.hasAttribute("aria-busy")) {
    menu(false)
    projects.focus()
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
      buf.data[idx++] = Math.min(255,g * 1510)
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
