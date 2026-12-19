// Pixel curtain inspired by reactbits.dev/advent/12. Divino uses only a brief outgoing sweep.
;(() => {
  const reduced = matchMedia("(prefers-reduced-motion:reduce)")
  const overlay = document.createElement("canvas"),
    ctx = overlay.getContext("2d")
  const half = 1250,
    storage = "xm-pixel-pass"
  let frame = 0,
    wait = 0,
    enter = false
  const root = document.documentElement
  function clear() {
    cancelAnimationFrame(frame)
    clearTimeout(wait)
    overlay.remove()
    root.removeAttribute("data-crossing")
    if (!enter) document.querySelector("main[aria-busy]")?.removeAttribute("aria-busy")
    const mask = document.getElementById("xm-cover")
    if (mask) mask.remove()
  }
  addEventListener("pagehide", clear)
  addEventListener("pageshow", (e) => {
    if (e.persisted) clear()
  })
  function sweep(p, arriving, done, quick = false) {
    if (!ctx || reduced.matches) {
      clear()
      done()
      return
    }
    const w = innerWidth,
      h = innerHeight,
      cell = Math.max(11, Math.ceil(Math.max(w, h) / 66))
    overlay.width = w
    overlay.height = h
    overlay.setAttribute("aria-hidden", "true")
    overlay.style.cssText =
      "position:fixed;inset:0;width:100%;height:100%;z-index:2147483647;pointer-events:none"
    root.append(overlay)
    if (!quick) root.setAttribute("data-crossing", "")
    const ox = w * p.x,
      oy = h * p.y,
      d = Math.hypot(Math.max(ox, w - ox), Math.max(oy, h - oy))
    const cells = []
    for (let y = 0; y < h; y += cell)
      for (let x = 0; x < w; x += cell) {
        const f = Math.hypot(x - ox, y - oy) / d
        cells.push([x, y, Math.max(0, f * 0.68 + Math.random() * 0.15), Math.random() * 0.4 + 0.6])
      }
    const duration = quick ? 220 : half
    const start = performance.now() - (quick ? 40 : 0)
    function animate(now) {
      const u = reduced.matches ? 1 : Math.min(1, (now - start) / duration),
        v = u * u * (3 - 2 * u)
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = p.color
      for (const [x, y, lag, lit] of cells) {
        const a = Math.max(0, Math.min(1, (v - lag) / 0.17)),
          s = arriving ? 1 - a : a
        if (!s) continue
        const margin = Math.floor((1 - s) * cell * 0.5)
        ctx.globalAlpha = s === 1 ? 1 : lit
        ctx.fillRect(x + margin, y + margin, cell - 2 * margin, cell - 2 * margin)
      }
      if (u < 1) frame = requestAnimationFrame(animate)
      else done()
    }
    animate(quick ? start + 40 : start)
    document.getElementById("xm-cover")?.remove()
  }
  if (window.xmIncoming) {
    try {
      sessionStorage.removeItem(storage)
    } catch {}
    enter = true
    const play = () => requestAnimationFrame(() => sweep(window.xmIncoming, true, clear))
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", play, { once: true })
    else play()
    return
  }
  const nav = document.getElementById("collection")
  if (!nav) return
  nav.addEventListener("click", (e) => {
    const link = e.target.closest("a[data-color]")
    if (
      !link ||
      e.defaultPrevented ||
      e.button ||
      e.ctrlKey ||
      e.altKey ||
      e.metaKey ||
      e.shiftKey ||
      link.target ||
      reduced.matches ||
      !ctx
    )
      return
    if (root.hasAttribute("data-crossing")) {
      e.preventDefault()
      return
    }
    const r = link.getBoundingClientRect()
    const p = {
      x: (e.detail ? e.clientX : r.x + r.width / 2) / innerWidth,
      y: (e.detail ? e.clientY : r.y + r.height / 2) / innerHeight,
      color: link.dataset.color,
      path: link.pathname,
    }
    // Let the native link navigate immediately. Never pass a curtain into Divino.
    if (location.pathname === "/" && link.origin === location.origin && link.pathname === "/divino/") {
      clear()
      sweep(p, false, clear, true)
      wait = setTimeout(clear, 240)
      return
    }
    e.preventDefault()
    if (link.origin === location.origin) {
      const hint = document.createElement("link")
      hint.rel = "prefetch"
      hint.href = link.href
      document.head.append(hint)
    }
    document.querySelector("main").setAttribute("aria-busy", "true")
    sweep(p, false, () => {
      if (link.origin === location.origin)
        try {
          sessionStorage.setItem(storage, JSON.stringify({ ...p, until: Date.now() + 9000 }))
        } catch {}
      location.assign(link.href)
      wait = setTimeout(clear, 3500)
    })
  })
  addEventListener("keydown", (e) => {
    if (!enter && e.key === "Escape") clear()
  })
})()
