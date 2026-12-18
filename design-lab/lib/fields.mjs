// Normalized 800 x 464 artboard, one animation clock per visible surface.
// Each field is standalone so the exporter only carries the selected drawing.
export const fields = {
  atlas({ c, t, x, y, dot, fill, stroke, pi, cache, cos, sin }) {
    const r = 169,
      rot = -0.32 + t * 0.19 + x * 2.5,
      tilt = 0.12 + y * 0.6
    if (!cache.land) {
      const shapes = [
        [
          [-169, 68],
          [-147, 72],
          [-131, 69],
          [-114, 72],
          [-95, 78],
          [-60, 64],
          [-59, 48],
          [-82, 32],
          [-82, 25],
          [-91, 29],
          [-94, 20],
          [-78, 8],
          [-83, 8],
          [-102, 20],
          [-116, 28],
          [-125, 49],
          [-140, 60],
          [-159, 55],
        ],
        [
          [-81, 10],
          [-65, 12],
          [-48, 1],
          [-34, -6],
          [-43, -23],
          [-53, -29],
          [-66, -55],
          [-75, -48],
          [-73, -26],
          [-81, -7],
        ],
        [
          [-72, 80],
          [-30, 84],
          [-14, 71],
          [-45, 59],
        ],
        [
          [-17, 17],
          [-7, 33],
          [11, 37],
          [34, 30],
          [43, 13],
          [52, 11],
          [42, -5],
          [37, -23],
          [28, -34],
          [16, -35],
          [10, -12],
          [5, 4],
          [-11, 5],
        ],
        [
          [-10, 36],
          [-8, 43],
          [9, 54],
          [6, 59],
          [22, 71],
          [41, 67],
          [67, 74],
          [102, 77],
          [151, 71],
          [178, 65],
          [158, 56],
          [133, 43],
          [122, 25],
          [105, 17],
          [101, 4],
          [91, 22],
          [78, 6],
          [68, 22],
          [53, 27],
          [49, 16],
          [36, 30],
          [23, 40],
          [10, 45],
          [3, 37],
        ],
        [
          [112, -22],
          [127, -13],
          [143, -14],
          [154, -28],
          [142, -39],
          [132, -32],
          [115, -36],
        ],
        [
          [46, -13],
          [50, -14],
          [47, -25],
          [44, -23],
        ],
        [
          [-8, 50],
          [0, 50],
          [-3, 58],
          [-8, 56],
        ],
        [
          [129, 30],
          [143, 45],
          [145, 40],
          [138, 32],
        ],
      ]
      cache.land = []
      for (let lat = -80; lat < 85; lat += 2.25)
        for (let lon = -180; lon < 180; lon += 2.25 / cos((lat * pi) / 180)) {
          const land = shapes.some((poly) => {
            let on = false
            for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
              const [a, b] = poly[i],
                [m, n] = poly[j]
              if (b > lat !== n > lat && lon < ((m - a) * (lat - b)) / (n - b) + a) on = !on
            }
            return on
          })
          cache.land.push([(lon * pi) / 180, cos((lat * pi) / 180), sin((lat * pi) / 180), land])
        }
    }
    const glow = c.createRadialGradient(-36, -60, 36, 0, 0, 230)
    ;["#11345b", "#0c1f42", "#275fa1", "#14296700"].forEach((v, i) =>
      glow.addColorStop([0, 0.53, 0.73, 1][i], v),
    )
    dot(0, 0, 231, glow)
    for (const [lon, cx, cy, l] of cache.land) {
      const z = cos(lon + rot) * cx,
        v = z * cos(tilt) + cy * sin(tilt)
      if (v < 0) continue
      dot(
        r * cx * sin(lon + rot),
        r * (-cy * cos(tilt) + z * sin(tilt)),
        l ? 1.25 + 0.9 * v : 1,
        l ? (cy > 0.3 ? "#b1f6ff" : "#78acff") : "#538bce73",
      )
    }
    for (let i = 0; i < 3; i++) {
      c.save()
      c.rotate(i * 1.03 - 0.34)
      stroke("#79bfff88", 1.3)
      c.beginPath()
      c.ellipse(0, 0, 250, 82, 0, 0, pi)
      c.stroke()
      const u = (t * 0.69 + i * 2.23) % pi
      dot(250 * cos(u), 82 * sin(u), 9, "#ffc28344")
      dot(250 * cos(u), 82 * sin(u), 3.5, "#ffe5a6")
      c.restore()
    }
  },
  veil({ c, t, x, y, sin, cos, pi, dot, rand }) {
    for (let i = 0; i < 165; i++)
      dot(rand(i) * 800 - 400, rand(i + 11) * 464 - 232, 0.4 + rand(i + 21), i % 3 ? "#c2ebffbb" : "#9afdfa99")
    c.globalCompositeOperation = "lighter"
    for (let j = 0; j < 2; j++) {
      for (let u = -410; u < 416; u += 3) {
        const p = u / 92 + t * 0.48 + j * 1.1
        const v = 20 + (j ? 52 : -10) + sin(p + x) * 40 + cos(p * 1.9) * 38 + sin(p * 3 + t * 0.31) * 9 + y * 70
        const a = 0.42 + 0.38 * sin(p * 0.85) + 0.12 * sin(u * 2)
        const glow = c.createLinearGradient(u, v, u + 43, v - 245)
        glow.addColorStop(0, "#ccffff00")
        glow.addColorStop(0.035, j ? "#dd82ff" : "#5bffd4")
        glow.addColorStop(0.21, j ? "#ab38fd82" : "#05d7c565")
        glow.addColorStop(1, "#563afa00")
        c.strokeStyle = glow
        c.lineWidth = 3.45
        c.globalAlpha = Math.max(0.03, a) * 0.65
        c.beginPath()
        c.moveTo(u, v)
        c.lineTo(u + 36 + cos(p * 0.1) * 33, v - 240)
        c.stroke()
      }
    }
  },
  warp({ c, x, y, t, rand, pi, cos, sin, stroke }) {
    const ox = x * 146,
      oy = y * 92
    for (let i = 0; i < 450; i++) {
      const p = (rand(i) + t * 0.23) % 1,
        a = i * 2.399 + sin(t * 0.31) * 0.23
      const r = 12 + 490 * p * p,
        z = r + 60 * p * p * p + 0.7
      stroke(["#72f3ff", "#5453fe", "#db62ff", "#ffbbdf", "#ff4994"][i % 5], 0.7 + 2 * p)
      c.globalAlpha = 0.2 + p * 0.76
      c.beginPath()
      c.moveTo(ox + r * cos(a), oy + r * sin(a) * 0.78)
      c.lineTo(ox + z * cos(a + 0.035), oy + z * sin(a + 0.035) * 0.78)
      c.stroke()
    }
  },
  sonar({ c, t, x, y, pi, sin, cos, stroke, dot }) {
    for (let i = 0; i < 43; i++) {
      const u = i / 42
      stroke(
        "hsla(" + (166 + u * 74) + ",95%,71%," + (0.36 + 0.42 * cos(u * 5) ** 2) + ")",
        i % 6 === 0 ? 2 : 0.9,
      )
      c.beginPath()
      for (let j = -430; j < 435; j += 7) {
        const a = j / 180 + u + t * 0.56
        const h = sin(a * 2) * cos(a * 0.37 - u) * 73 + sin(j * 0.013 - t * 0.6) * 36 + u * 195 - 95
        const b = Math.exp(-((j - 240 * x) ** 2) / 28000)
        c.lineTo(j, h + b * (106 * y + 46 * cos(t + u * 4)))
      }
      c.stroke()
    }
  },
  relief({ c, t, x, y, pi, sin, cos, stroke }) {
    for (let i = 1; i <= 42; i++) {
      const r = i * 10
      stroke(i % 5 ? "#f4d39c88" : "#fff3c7", i % 5 ? 1.15 : 2.1)
      c.beginPath()
      for (let a = 0; a < pi * 2 + 0.08; a += 0.048) {
        const f =
          r *
          (1 +
            0.098 * cos(3 * a + t * 0.36) +
            0.055 * sin(7 * a + r * 0.01) +
            0.09 * sin(4 * a + t * 0.4 + r * 0.02))
        c.lineTo(f * cos(a) + x * (170 - r * 0.3) + r * 0.13, f * sin(a) * 0.77 + y * (165 - r * 0.36))
      }
      c.stroke()
    }
  },
  prismatoid({ c, t, x, y, pi, cos, sin, stroke }) {
    const ph = (1 + Math.sqrt(5)) / 2,
      a = t * 0.41 + 0.53 + x * 2.5,
      b = t * 0.29 + y * 1.5
    const points = []
    for (let i of [-1, 1]) for (let j of [-1, 1]) points.push([0, i, j * ph], [i, j * ph, 0], [i * ph, 0, j])
    const pts = points.map(([X, Y, Z]) => {
      const dx = X * cos(a) + Z * sin(a),
        dz = -X * sin(a) + Z * cos(a),
        dy = Y * cos(b) - dz * sin(b),
        z = Y * sin(b) + dz * cos(b)
      const k = (107 * 6) / (6 - z)
      return [dx * k, dy * k, z]
    })
    const edge = (i, j) => Math.hypot(...points[i].map((v, k) => v - points[j][k])) < 2.1
    const faces = []
    for (let i = 0; i < 12; i++)
      for (let j = i + 1; j < 12; j++)
        for (let k = j + 1; k < 12; k++)
          if (edge(i, j) && edge(j, k) && edge(i, k))
            faces.push([pts[i], pts[j], pts[k], pts[i][2] + pts[j][2] + pts[k][2]])
    faces
      .sort((p, q) => p[3] - q[3])
      .forEach(([a, b, d, z], i) => {
        const g = c.createLinearGradient(a[0], a[1], (b[0] + d[0]) / 2, (b[1] + d[1]) / 2)
        const n = (a[0] + d[1]) * 1.7
        const hue = 226 + sin(n * 0.01) * 56 + z * 6
        for (const [o, l] of [
          [0, 90],
          [0.18, 42],
          [0.52, 65],
          [0.71, 94],
          [1, 51],
        ])
          g.addColorStop(o, "hsla(" + (hue + o * 83) + ",100%," + l + "%,.68)")
        c.fillStyle = g
        stroke("#eeffffb0", 1.6)
        c.beginPath()
        c.moveTo(a[0], a[1])
        c.lineTo(b[0], b[1])
        c.lineTo(d[0], d[1])
        c.closePath()
        c.fill()
        c.stroke()
      })
  },
  current({ c, t, x, y, pi, cos, sin, dot, stroke }) {
    for (let i = -30; i <= 30; i++)
      for (let j = -18; j <= 18; j++) {
        const u = i * 15,
          v = j * 15,
          d = Math.hypot(u - x * 250, v - y * 140)
        const a = sin(d * 0.034 - t * 2),
          b = cos(d * 0.034 - t * 2)
        dot(
          u + ((u - x * 250) / (d + 1)) * a * 7,
          v + b * 10,
          1.2 + (1 + a) * 2.1,
          "hsl(" + (285 + a * 50 + d * 0.17) + ",100%," + (65 + a * 16) + "%)",
        )
      }
  },
  ion({ c, t, x, y, pi, cos, sin, dot, stroke }) {
    c.globalCompositeOperation = "lighter"
    for (let i = 0; i < 72; i++) {
      const u = i / 72
      stroke("hsla(" + (310 - 180 * u) + ",94%,62%,.29)", 1.2)
      c.beginPath()
      for (let j = 0; j <= 180; j++) {
        const a = (j * pi) / 90,
          z = sin(a * 3 + t + u * 6) * 29 + cos(a * 5 - u * 5 + t * 0.72) * 19 + sin(a * 8 - t * 0.87) * 7
        const r = 137 + z + 18 * sin(u * 8 + a + x * 4)
        c.lineTo(r * cos(a) + x * 38, r * sin(a) + y * 50)
      }
      c.stroke()
    }
  },
}
export function runField(canvas, paint, options) {
  const target = canvas.closest(".d-hero") || canvas
  const c = canvas.getContext("2d"),
    { sin, cos, PI: pi } = Math,
    cache = {}
  const motion = matchMedia("(prefers-reduced-motion:reduce)")
  let x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    raf = 0,
    last = 0,
    clock = 0,
    visible = false
  const dot = (x, y, r, f) => {
    c.fillStyle = f
    c.beginPath()
    c.arc(x, y, r, 0, pi * 2)
    c.fill()
  }
  const stroke = (color, w) => {
    c.strokeStyle = color
    c.lineWidth = w
  }
  const rand = (i) => {
    let n = sin(42.487 * i + 9.988) * 28849.77
    return n - Math.floor(n)
  }
  function draw() {
    const w = canvas.width,
      h = canvas.height,
      k = Math.min(w / 800, h / 464)
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.clearRect(0, 0, w, h)
    c.save()
    c.translate(w / 2, h / 2)
    c.scale(k, k)
    paint({ c, t: clock, x, y, pi, sin, cos, dot, stroke, rand, cache })
    c.restore()
  }
  const play = () => visible && !options.lite && !motion.matches && !document.hidden && options.speed > 0
  function frame(now) {
    raf = 0
    if (!play()) return
    if (!last || now - last > 33) {
      clock += last ? Math.min(now - last, 80) * 0.001 * options.speed : 0
      last = now
      x += (tx - x) * 0.084
      y += (ty - y) * 0.084
      draw()
    }
    raf = requestAnimationFrame(frame)
  }
  function refresh() {
    if (!raf && play()) {
      last = 0
      raf = requestAnimationFrame(frame)
    }
  }
  function resize() {
    const d = Math.min(options.lite ? 1 : 1.6, devicePixelRatio || 1, 1400 / Math.max(1, canvas.clientWidth))
    canvas.width = Math.max(1, canvas.clientWidth * d)
    canvas.height = Math.max(1, canvas.clientHeight * d)
    draw()
  }
  const move = (e) => {
    const b = canvas.getBoundingClientRect()
    tx = ((e.clientX - b.left) / b.width) * 2 - 1
    ty = ((e.clientY - b.top) / b.height) * 2 - 1
  }
  const leave = () => {
    tx = 0
    ty = 0
  }
  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting
    refresh()
  })
  const ro = new ResizeObserver(resize)
  target.addEventListener("pointermove", move)
  target.addEventListener("pointerleave", leave)
  document.addEventListener("visibilitychange", refresh)
  motion.addEventListener("change", refresh)
  const drift =
    target.querySelector('[data-mix="speed"]') || target.parentElement?.querySelector('[data-mix="speed"]')
  const sync = () => {
    options.speed = +drift.value
    refresh()
  }
  drift?.addEventListener("input", sync)
  io.observe(canvas)
  ro.observe(canvas)
  resize()
  return () => {
    drift?.removeEventListener("input", sync)
    cancelAnimationFrame(raf)
    io.disconnect()
    ro.disconnect()
    target.removeEventListener("pointermove", move)
    target.removeEventListener("pointerleave", leave)
    document.removeEventListener("visibilitychange", refresh)
    motion.removeEventListener("change", refresh)
  }
}
