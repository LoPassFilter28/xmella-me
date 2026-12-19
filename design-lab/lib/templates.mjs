import { story, embellish, sky } from "./stories.mjs"
import { scoreMarkup } from "./score.mjs"
import { tr, esc, theme, images, tokens } from "./model.mjs"

const chapters = {
  alpine: [
    "At sunrise the path begins behind the last house. We follow a line of cairns up through the larches.|Al amanecer la ruta nace detrás de la última casa. Seguimos los hitos entre los alerces.",
    "The trees fall away. A ribbon of limestone leads to a saddle where the wind blows from both valleys.|Se acaban los árboles. Una cinta de caliza llega al collado donde sopla el viento de ambos valles.",
    "A blue circle opens below. For an hour we sit and watch the clouds cross the water.|Se abre un círculo azul. Pasamos una hora viendo las nubes cruzar el agua.",
  ],
  study: [
    "Write one message at three sizes. Let the largest line answer the first question a visitor will ask.|Escribe un mensaje en tres tamaños. Haz que el texto mayor responda la primera pregunta de la visita.",
    "Use 8 pixels between related lines and 24 between groups. Squint to check the rhythm.|Usa 8 píxeles entre líneas relacionadas y 24 entre grupos. Entrecierra los ojos para comprobar el ritmo.",
    "Turn the screen to grayscale. Can you still spot the next action? Add weight or a clear outline.|Pasa a escala de grises. ¿Aún se distingue el siguiente paso? Añade peso o un borde claro.",
  ],
  void: [
    "A frame is a sample of time. Seventeen frames become a small city, blinking in the dark.|Un fotograma es una muestra de tiempo. Diecisiete se vuelven una ciudad que parpadea a oscuras.",
    "We printed the same street until the ink filled every space between the windows.|Imprimimos la misma calle hasta llenar los huecos entre ventanas con tinta.",
    "The last page is the sound of the shutter after everyone leaves.|La última página es el sonido del obturador cuando ya se han ido todos.",
  ],
  swell: ["0.8 m  ·  8 s  ·  NE 12 km/h", "1.2 m  ·  11 s  ·  NE 8 km/h", "1.5 m  ·  12 s  ·  E 10 km/h"],
  commons: ["10:00  ·  Café Sur", "15:30  ·  Taller 7", "19:00  ·  Casa Alta"],
  signal: [
    "const bus = new EventTarget()",
    "bus.addEventListener('live', console.log)",
    "bus.dispatchEvent(new Event('live'))",
  ],
  codex: [
    ":root { --accent: #284bb7 }",
    "h1 { font: 600 3rem/1.1 system-ui }",
    "main { padding: clamp(1rem, 5vw, 4rem) }",
  ],
}
export const bars = (a) => a.map((n) => `<i style="height:${n}%"></i>`).join("")
export function template(s, o, lang, path, mini) {
  const t = (v) => tr(v, lang),
    k = s.key,
    g = s.goal,
    d = theme(s, o),
    opts = t(s.options).split(","),
    sub = t(s.sub)
  const photo = (img) => path + "art/" + img + ".webp"
  const pic = s.photo
    ? `<img class="d-photo" src="${photo(s.photo)}" alt="" loading="${mini ? "lazy" : "eager"}">`
    : ""
  const panels = {
    ledger: `<div class="d-data"><b>$84,290</b> <em>↗ 12.8%</em><div class="d-bars">${bars([34, 58, 47, 61, 35, 69, 53, 81, 66, 74, 95, 84])}</div><small class="d-months">${Array.from({ length: 12 }, (_, i) => `<span>${String(i + 1).padStart(2, "0")}</span>`).join("")}</small></div>`,
    signal: `<pre class="d-code">●  ●  ●\n\n<span>→ ${t("Connected|Conectado")}</span>\n\n  { "id": "sg_851",\n    "status": 200,\n    "time": "31ms" }\n\n<span>▮</span></pre>`,
    orbit: `<div class="d-space"><i></i><i></i><i></i></div>`,
    care: `<div class="d-week"><b>✚　${sub}</b><div>${Array.from({ length: 28 }, (_, i) => `<i>${i + 1}</i>`).join("")}</div></div>`,
    study: `<div class="d-notes"><b>Aa</b><i>✳</i><small>01 / 03</small></div>`,
    codex: `<pre class="d-code">:root {\n  --accent: #284bb7;\n}\n\n<span>h1 { color: var(--accent) }</span></pre>`,
    prism: mini ? "" : '<canvas class="d-light"></canvas><div class="d-stars"></div>',
  }
  const score = k === "prism" ? scoreMarkup(d, t) : null
  const body = mini ? "" : (score?.body ?? story(s, o, lang, path, chapters))
  return `<div class="ds ds-${k} ${d.backdrop ? "has-sky" : ""} ${d.action ? "d-use-" + d.action : ""} ${d.echo ? "d-use-echo" : ""} ${d.lite ? "d-still" : ""}" lang="${lang}" style="${tokens(s, o)}--veil:${d.intensity / 100}" data-design="${k}" data-goal="${g}">
 <div class="d-hero">${pic}${panels[k] || ""}${k === "prism" ? (!mini && d.backdrop ? sky(d.backdrop) : "") : embellish(s, t, d, mini)}
 <div class="d-top"><b>${esc(d.brand || s.brand)}</b><button data-go>${sub}　 ↘</button></div>
 <div class="d-lead"><h1${d.title || s.font !== d.font ? ' class="d-custom" style="--heading-size:' + Math.min(7.2, 30 / Math.sqrt((d.title || t(s.title)).length)) + 'cqw"' : ""}>${esc(d.title || t(s.title))}</h1><p>${t(s.story)}</p>
 <button class="d-btn" data-go>${esc(d.cta || t(s.cta))}　↗</button></div>${score?.hero || ""}</div>
 ${mini ? "" : `<section class="d-body" tabindex="-1"><small>${t(s.kind)}　 /　 01</small><h2>${sub}</h2>${body}<output class="d-result" aria-live="polite"></output><button data-top>↑　${t("Back to top|Volver arriba")}</button></section>`}</div>`
}

// Serialized into a standalone document by the exporter. No network or account access.
export function bindTemplate(root, prism, opts) {
  const k = root.dataset.design,
    g = +root.dataset.goal
  const q = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)]
  const buttons = all("[data-select]"),
    labels = buttons.map((v) => (v.querySelector("span") || v).textContent)
  const t = (a, b) => (root.lang === "es" ? b : a)
  const motion = () => !opts.lite && !matchMedia("(prefers-reduced-motion:reduce)").matches
  if (!q(".d-body")) return () => {}
  const ctrl = new AbortController(),
    listen = (el, name, fn) => el?.addEventListener(name, fn, { signal: ctrl.signal })
  const say = (value) => (q(".d-result").textContent = value)
  let pick = 0,
    month = 11,
    phase = 0,
    feed = 0
  const cart = labels.map(() => 0),
    selected = new Set(),
    numbers = q("input[type=number]"),
    date = q("input[type=date]"),
    slider = q("[data-detail]")
  const cash = (n) =>
    new Intl.NumberFormat(root.lang === "es" ? "es-US" : "en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    }).format(n)
  const amounts = q("[data-prices]")?.dataset.prices.split(",").map(Number)
  const monthly = [
    [4075, 5240, 6824, 5970, 6441, 6562, 6208, 9203, 7751, 8064, 9260],
    [2381, 3085, 4250, 3375, 3840, 3086, 3695, 4781, 3043, 3624, 4518],
  ]
  monthly.forEach((v, i) => v.push((i ? 44421 : 84290) - v.reduce((a, b) => a + b, 0)))
  monthly.push(monthly[0].map((v, i) => v - monthly[1][i]))
  function download(name, text, type = "text/plain") {
    const a = document.createElement("a")
    a.href = URL.createObjectURL(new Blob([text], { type }))
    a.download = name
    a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 3500)
  }
  if (date) {
    const now = new Date()
    date.min = date.value = new Date(+now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  }
  function change() {
    const n = +(numbers?.value ?? 1),
      quantity = numbers && !numbers.validity.valid ? 0 : n
    const v = +slider?.value
    if (slider) slider.nextElementSibling.textContent = String(v)
    if (k === "ledger") {
      const values = monthly[pick]
      q("[data-cash]").textContent = cash(values.reduce((a, b) => a + b, 0))
      all("[data-month]").forEach((b, i) => {
        b.setAttribute("aria-pressed", String(i === month))
        b.firstChild.style.height = Math.max(2, (values[i] / Math.max(...values)) * 80) + "%"
        b.title = cash(values[i])
      })
      const name = new Intl.DateTimeFormat(root.lang, { month: "long" }).format(new Date(2026, month, 1))
      q("[data-focus]").textContent = name + " · " + labels[pick] + "　" + cash(values[month])
    }
    if (g === 1) {
      q("[data-price]").textContent = cash(quantity * amounts[pick])
      const img = q(".x-view img")
      img.style.filter =
        k === "form" ? ["", "sepia(.7) brightness(.68)", "grayscale(.6) brightness(1.12)"][pick] : ""
      if (k === "flora") img.style.width = [69, 86, 100][pick] + "%"
      if (k === "hertz") img.style.filter = ["", "sepia(.6)", "grayscale(1) contrast(1.3)"][pick]
      q(".x-bag").hidden = !cart.some(Boolean)
      const rows = q("[data-cart]")
      rows.replaceChildren()
      cart.forEach((qty, i) => {
        if (!qty) return
        const row = document.createElement("div"),
          details = document.createElement("span"),
          remove = document.createElement("button")
        row.className = "x-flex"
        details.textContent = qty + " × " + labels[i] + " · " + cash(qty * amounts[i])
        remove.type = "button"
        remove.dataset.remove = i
        remove.textContent = "×"
        remove.setAttribute("aria-label", t("Remove ", "Quitar ") + labels[i])
        row.append(details, remove)
        rows.appendChild(row)
      })
      q("[data-grand]").textContent = cash(cart.reduce((sum, v, i) => sum + v * amounts[i], 0))
    }
    if (g === 3) {
      const when = date.value
        ? new Intl.DateTimeFormat(root.lang, { dateStyle: "medium" }).format(new Date(date.value + "T12:00"))
        : ""
      q("[data-summary]").textContent = [
        when,
        labels[pick],
        k === "sol" ? ["08:00", "12:00", "18:00"][pick] : "",
      ]
        .filter(Boolean)
        .join(" · ")
      q("[data-price]").textContent =
        k === "care"
          ? "30 min"
          : quantity + " × " + cash(amounts[pick]) + " = " + cash(quantity * amounts[pick])
      say("")
    }
    if (k === "study") {
      const preview = q(".x-practice")
      preview.firstChild.style.fontSize = 3 + v * 0.075 + "cqw"
      preview.firstChild.style.marginBottom = (pick === 1 ? v / 3 : 4) + "px"
      preview.firstChild.style.opacity = pick === 2 ? 0.15 + 0.0085 * v : 1
      q("[data-apply]").textContent = selected.has(pick)
        ? t("✓ Completed", "✓ Completado")
        : t("Mark complete", "Completar")
      q("[data-progress]").textContent = selected.size + " / 3"
    }
    if (k === "grove")
      q("[data-total]").textContent = v + " × " + cash(+labels[pick]) + " = " + cash(v * +labels[pick])
    if (k === "orbit") {
      q(".x-universe").style.setProperty("--period", String(14 - 0.12 * v) + "s")
      q(".x-universe").style.filter = "hue-rotate(" + pick * 92 + "deg)"
      q("[data-world]").textContent = labels[pick]
    }
    if (k === "after" || k === "commons") {
      q("[data-apply]").textContent = selected.has(pick)
        ? t("Remove set", "Quitar de mi horario")
        : t("Add to schedule", "Añadir al horario")
      q("[data-lineup]").textContent =
        [...selected]
          .sort()
          .map((i) => labels[i] + " · " + buttons[i].lastElementChild.textContent)
          .join("\n") || t("Select an event to begin.", "Elige un evento para empezar.")
      q("[data-plan]").disabled = !selected.size
      buttons.forEach((el, i) => el.classList.toggle("chosen-set", selected.has(i)))
    }
    if (k === "void") {
      q(".x-print").style.setProperty("--dot-size", v + "px")
      q(".x-print img").style.filter = ["grayscale(1)", "saturate(4)", "invert(1) grayscale(1)"][pick]
    }
    if (k === "codex") {
      const el = q(".x-sample"),
        color = "hsl(" + Math.round(v * 3.6) + " 72% 44%)",
        size = 1 + v * 0.05,
        pad = Math.round(v * 0.36)
      q("[data-page]:not([hidden]) pre").textContent = [
        ":root { --accent: " + color + " }",
        "h1 { font-size: " + size.toFixed(2) + "rem }",
        "main { padding: " + pad + "px }",
      ][pick]
      el.style.color = pick === 0 ? color : ""
      el.style.fontSize = pick === 1 ? size + "rem" : ""
      el.style.padding = pick === 2 ? pad + "px" : ""
    }
  }
  const choose = (i) => {
    pick = (i + buttons.length) % buttons.length
    buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(j === pick)))
    all("[data-page]").forEach((el) => (el.hidden = +el.dataset.page !== pick))
    all("[data-frame]").forEach((b, j) => b.setAttribute("aria-pressed", String(j === pick)))
    all(".x-columns circle").forEach((v, j) => v.classList.toggle("chosen-node", j === pick))
    if (k === "void") slider.value = [9, 4, 16][pick]
    if (k === "study") slider.value = [60, 82, 46][pick]
    if (k === "swell") q(".x-tide").style.setProperty("--tide", ["23%", "43%", "80%"][pick])
    say("")
    change()
  }
  const jump = (el) => {
    const host = root.closest(".dv-window")
    const behavior = motion() ? "smooth" : "instant"
    if (host && host.scrollHeight>host.clientHeight)
      host.scrollTo({
        top: host.scrollTop + el.getBoundingClientRect().top - host.getBoundingClientRect().top,
        behavior,
      })
    else el.scrollIntoView({ block: "start", behavior })
    el.focus({ preventScroll: true })
  }
  const csv = () =>
    download(
      "daybook.csv",
      [
        "M," + labels.join(","),
        ...monthly[0].map((_, i) => [i + 1, ...monthly.map((arr) => arr[i])].join(",")),
      ].join("\n"),
      "text/csv",
    )
  const valid = () => (!date || date.reportValidity()) && (!numbers || numbers.reportValidity())
  function click(e) {
    const b = e.target.closest("button")
    if (!b) return
    const a = b.dataset
    if ("select" in a) choose(+a.select)
    if ("month" in a) {
      month = +a.month
      change()
    }
    if ("frame" in a) {
      choose(+a.frame)
      jump(q(".d-body"))
    }
    if ("prev" in a) choose(pick - 1)
    if ("next" in a) choose(pick + 1)
    if ("top" in a) {
      jump(q(".d-hero"))
      q("[data-go]").focus({ preventScroll: true })
    }
    if ("go" in a) {
      if (k === "ledger" && b.classList.contains("d-btn")) return csv()
      if (k === "orbit" && b.classList.contains("d-btn")) {
        q(".d-space").style.filter = "hue-rotate(" + ++phase * 83 + "deg)"
        q(".d-space").style.rotate = phase * 66 + "deg"
        choose(phase % 3)
        return
      }
      jump(q(".d-body"))
    }
    if ("csv" in a) csv()
    if ("zoom" in a) {
      const v = q(".x-exhibit,.x-view"),
        on = v.classList.toggle("x-zoom")
      b.setAttribute("aria-pressed", String(on))
      b.textContent = on ? t("− Fit", "− Ajustar") : t("＋ Detail", "＋ Detalle")
    }
    if ("copy" in a) {
      const code = q("[data-page]:not([hidden]) pre").textContent
      if (navigator.clipboard)
        navigator.clipboard.writeText(code).then(
          () => say(t("Copied", "Copiado")),
          () => say(code),
        )
      else say(code)
    }
    if ("mute" in a) {
      cart.fill(0)
      change()
      say(t("Bag empty", "Bolsa vacía"))
    }
    if ("remove" in a) {
      cart[+a.remove] = 0
      change()
      say(t("Removed", "Eliminado"))
    }
    if ("plan" in a && valid()) {
      const text = all(".x-ticket h3,[data-summary],[data-price],[data-total],[data-lineup]")
        .map((v) => v.textContent)
        .join("\n")
      download(
        k + "-plan.txt",
        q(".d-top b").textContent + "\n" + text + "\n" + t("Local example only", "Solo ejemplo local"),
      )
    }
    if ("apply" in a && valid()) {
      if (g === 1) {
        cart[pick] += +numbers.value
        change()
        say(t("Added to bag", "Añadido a la bolsa") + " · " + labels[pick])
      }
      if (g === 3)
        say(
          t("Draft", "Borrador") +
            " · " +
            q("[data-summary]").textContent +
            " · " +
            q("[data-price]").textContent,
        )
      if (k === "after" || k === "commons" || k === "study") {
        selected.has(pick) ? selected.delete(pick) : selected.add(pick)
        change()
      }
      if (k === "signal") {
        const log = q(".x-feed"),
          line = document.createElement("code")
        line.textContent =
          String(++feed).padStart(2, "0") + " → " + labels[pick] + " · " + [200, 202, 200][pick]
        log.prepend(line)
        if (log.children.length > 5) log.lastChild.remove()
      }
      if (g === 5) choose(pick + 1)
    }
  }
  const hero = q(".d-hero"),
    main = q(".d-lead button")
  const zoom = q(".x-exhibit,.x-view")
  listen(zoom, "pointermove", (e) => {
    const r = zoom.getBoundingClientRect()
    zoom.style.setProperty(
      "--focus",
      (100 * (e.clientX - r.left)) / r.width + "% " + (100 * (e.clientY - r.top)) / r.height + "%",
    )
  })
  if (motion()) {
    listen(hero, "pointermove", (e) => {
      const rc = hero.getBoundingClientRect(),
        u = (e.clientX - rc.left) / rc.width - 0.5,
        v = (e.clientY - rc.top) / rc.height - 0.5
      hero.style.setProperty("--u", u)
      hero.style.setProperty("--v", v)
      if (opts.action === "magnet") {
        const r = main.getBoundingClientRect(),
          x = e.clientX - r.left - r.width / 2,
          y = e.clientY - r.top - r.height / 2
        main.style.translate = Math.hypot(x, y) < r.width ? x * 0.17 + "px " + y * 0.22 + "px" : ""
      }
    })
    listen(hero, "pointerleave", () => {
      hero.style.setProperty("--u", 0)
      hero.style.setProperty("--v", 0)
      main.style.translate = ""
    })
  }
  listen(root, "click", click)
  listen(root, "input", change)
  if (buttons.length) choose(0)
  return () => ctrl.abort()
}
