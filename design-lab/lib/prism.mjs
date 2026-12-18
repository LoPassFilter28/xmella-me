// Prism Flow · Divino. Pass a CSS-sized canvas. Call the returned cleanup on unmount.
export function prism(canvas, { speed = 1, fold = 1, hue = 0, pause = false, lite = false } = {}) {
  const c = canvas.getContext("2d")
  const motion = matchMedia("(prefers-reduced-motion: reduce)")
  let width,
    height,
    scale,
    raf,
    last = 0,
    t = 0,
    onScreen = false
  let targetX = 0,
    targetY = 0,
    x = 0,
    y = 0
  let energy = 0
  const { cos, sin, PI } = Math
  const color = (s) => "#" + s
  const gradients = [
    ["331c78", "7f40ed", "976dff", "94ffff", "5537f7", "ff82fa", "ea3792", "4616b0"],
    ["252550", "3029a0", "2467fe", "52eaff", "8054ff", "7344fe", "ff42be", "ffb99a", "ff4583", "5223a7"],
    ["281269", "4827b9", "f35bc4", "ffae80", "ff509e", "ab47f6", "5732d9", "3336f4", "47edff"],
  ]
  function draw() {
    const w = width / scale,
      h = height / scale
    c.setTransform(scale, 0, 0, scale, width * 0.65, height * 0.5)
    c.clearRect(-w, -h, 2 * w, 2 * h)
    const a = t + 0.5 * x,
      b = 40 * y + 32 * energy
    energy *= 0.88
    // A surface ruled between two offset splines. The front edge crosses the back twice.
    const sheet = (layer, start, end, point) => {
      const gradient = c.createLinearGradient(start, 0, end, 0)
      gradients[layer].forEach((hex, i, arr) => gradient.addColorStop(i / (arr.length - 1), color(hex)))
      c.strokeStyle = gradient
      c.globalCompositeOperation = "lighter"
      const lines = lite ? 120 : 264
      for (let i = 0; i <= lines; i++) {
        const u = i / lines
        const k = 0.5 - 0.5 * cos(PI * u)
        const crest = Math.pow(0.5 + 0.5 * cos(u * PI * 4 + layer * 1.3 + sin(a) * 0.6), 8)
        const rib = i % 4 === 0 ? 1.65 : 0.62
        c.globalAlpha = Math.min(
          0.98,
          (0.101 + energy * 0.12 + 0.24 * crest + 0.095 * u) * rib * (layer === 0 ? 0.64 : 1),
        )
        c.lineWidth = i % 4 === 0 ? 1.04 : 0.74
        if (i === 0 || i === lines) {
          c.lineWidth = 1.35
          c.globalAlpha = 0.84
        }
        c.beginPath()
        point(k, u, sin(u * PI) * fold, i)
        c.stroke()
      }
    }
    const wave = sin(a) * 36 * fold + b,
      drift = cos(a * 0.77) * 29 * fold + 18 * x
    // Mirrored tangent control points keep highlights continuous as the folds animate.
    sheet(0, -480, 465, (k, u, r) => {
      const px = 38 - 41 * k,
        py = -26 + 126 * k + wave,
        dx = 148 + drift,
        dy = 183 - 269 * k
      c.moveTo(-610, 205 - 64 * k)
      c.bezierCurveTo(-250, 210 - 110 * k, px - dx, py - dy, px, py)
      c.bezierCurveTo(px + dx, py + dy, 172, -144 + 236 * k, 545, -230 + 82 * k)
    })
    sheet(1, -390, 420, (k, u, r) => {
      const px = -8 + 109 * k,
        py = -82 + 203 * k + 0.66 * wave - 58 * r,
        dx = 123 + 42 * k,
        dy = 201 - 62 * k
      c.moveTo(-582, 262 - 94 * k)
      c.bezierCurveTo(-68 + drift - 245 * k, 251 - 271 * k, px - dx, py - dy, px, py)
      c.bezierCurveTo(px + dx, py + dy, 277, -218 + 247 * k + drift, 518, -217 + 205 * k)
    })
    sheet(2, -355, 438, (k, u, r) => {
      const px = 2 + 138 * k,
        py = 36 - 141 * k + 0.63 * wave + 52 * r,
        dx = 143 - 34 * k,
        dy = -190 + 89 * k
      c.moveTo(-560, 230 - 75 * k)
      c.bezierCurveTo(-263, 181 - 200 * k + drift, px - dx, py - dy, px, py)
      c.bezierCurveTo(px + dx, py + dy, 248, -10 + 342 * k + drift, 503, 216 - 182 * k)
    })
    c.globalAlpha = 1
    c.globalCompositeOperation = "source-over"
  }
  function frame(now) {
    raf = 0
    if (!onScreen || document.hidden) return
    if (now - last >= 32 || !last) {
      x += (targetX - x) * 0.09
      y += (targetY - y) * 0.09
      if (last) t += Math.min(60, now - last) * 0.0006 * speed
      last = now
      draw()
    }
    if (!motion.matches && !pause && !lite && speed) raf = requestAnimationFrame(frame)
  }
  function refresh() {
    if (!raf) {
      last = 0
      raf = requestAnimationFrame(frame)
    }
  }
  function resize() {
    const dpr = Math.min(lite ? 1 : 2, window.devicePixelRatio || 1)
    width = canvas.width = Math.max(1, canvas.clientWidth * dpr)
    height = canvas.height = Math.max(1, canvas.clientHeight * dpr)
    scale = Math.max(width / 1140, height / 372)
    canvas.style.filter = hue ? "hue-rotate(" + hue + "deg)" : ""
    draw()
    refresh()
  }
  function move(e) {
    const rect = canvas.getBoundingClientRect()
    targetX = (e.clientX - rect.left) / rect.width - 0.5
    targetY = (e.clientY - rect.top) / rect.height - 0.5
  }
  function leave() {
    targetX = targetY = 0
  }
  const io = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting
    refresh()
  })
  const ro = new ResizeObserver(resize)
  io.observe(canvas)
  ro.observe(canvas)
  const target = canvas.closest(".d-hero") || canvas
  target.addEventListener("pointermove", move)
  target.addEventListener("pointerleave", leave)
  document.addEventListener("visibilitychange", refresh)
  motion.addEventListener("change", refresh)
  resize()
  const dispose = () => {
    cancelAnimationFrame(raf)
    io.disconnect()
    ro.disconnect()
    target.removeEventListener("pointermove", move)
    target.removeEventListener("pointerleave", leave)
    document.removeEventListener("visibilitychange", refresh)
    motion.removeEventListener("change", refresh)
  }
  dispose.update = (patch) => {
    if (Number.isFinite(patch.hue)) {
      hue = patch.hue
      canvas.style.filter = "hue-rotate(" + hue + "deg)"
    }
    if (Number.isFinite(patch.pulse)) energy = patch.pulse
    if (Number.isFinite(patch.fold)) fold = patch.fold
    if (Number.isFinite(patch.speed)) speed = patch.speed
    if (!raf && onScreen) refresh()
  }
  return dispose
}
