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
    ledger: `<div class="d-data"><b>$84,290</b> <em>↗ 12.8%</em><div class="d-bars">${bars([34, 58, 47, 61, 35, 69, 53, 81, 66, 74, 95, 84])}</div><small>01　　 03　　 05　　 07　　 09　　 12</small></div>`,
    signal: `<pre class="d-code">●  ●  ●\n\n<span>→ ${t("Connected|Conectado")}</span>\n\n  { "id": "sg_851",\n    "status": 200,\n    "time": "31ms" }\n\n<span>▮</span></pre>`,
    orbit: `<div class="d-space"><i></i><i></i><i></i></div>`,
    care: `<div class="d-week"><b>✚　${sub}</b><div>${Array.from({ length: 28 }, (_, i) => `<i>${i + 1}</i>`).join("")}</div></div>`,
    study: `<div class="d-notes"><b>Aa</b><i>✳</i><small>01 / 03</small></div>`,
    codex: `<pre class="d-code">:root {\n  --accent: #284bb7;\n}\n\n<span>h1 { color: var(--accent) }</span></pre>`,
    prism: '<canvas class="d-light"></canvas><div class="d-stars"></div>',
  }
  const optionButtons = opts
    .map((v, i) => `<button data-select="${i}" aria-pressed="${i === 0}">${v}</button>`)
    .join("")
  const example =
    chapters[k]
      ?.map(
        (v, i) =>
          `<div class="d-reading" data-page="${i}" ${i ? "hidden" : ""}><b>0${i + 1}　${opts[i]}</b>${k === "codex" || k === "signal" ? `<pre>${esc(t(v))}</pre>` : `<p>${t(v)}</p>`}</div>`,
      )
      .join("") || ""
  let body = `<div class="d-row">${optionButtons}</div>${example}`
  const action = (label) => `<button class="d-btn" data-apply>${label}</button>`
  if (k === "signal" || k === "codex") body += action(t("Copy code|Copiar código"))
  if (k === "prism")
    body = `<div class="d-mix">${["hue", "speed", "fold"].map((v, i) => `<label>${opts[i]} <input type="range" data-mix="${v}" min="0" max="${i ? 2 : 360}" step="${i ? 0.05 : 1}" value="${d[v]}"><output>${d[v]}</output></label>`).join("")}</div>${action(t("Play tone|Reproducir tono"))} <button data-mute>${t("Stop|Detener")}</button>`
  if (k === "ledger")
    body += `<div class="d-bars">${bars([34, 58, 47, 61, 35, 69, 53, 81, 66, 74, 95, 84])}</div><b data-cash>$84,290</b>`
  if (k === "orbit") body += `<div class="d-planet"></div>`
  if (g === 1)
    body += `<div class="d-row"><label>${t("Quantity|Cantidad")} <input type="number" value="1" min="1" max="99"></label>${action(t("Add to bag|Añadir a la bolsa"))}<button data-mute>${t("Empty bag|Vaciar bolsa")}</button></div>`
  if (g === 2)
    body += images(s)
      .map(
        (v, i) =>
          `<figure data-page="${i}" ${i ? "hidden" : ""}><img loading="lazy" src="${photo(v)}" alt="${opts[i]}"><figcaption>0${i + 1} / 03　 ${opts[i]}</figcaption></figure>`,
      )
      .join("")
  if (g === 3)
    body += `<div class="d-row"><label>${t("Date|Fecha")} <input type="date" required></label>${action(t("Save draft|Guardar borrador"))}</div><small>${t("Preview only. No reservation will be sent.|Solo una vista previa. No se enviará ninguna reserva.")}</small>`
  if (k === "grove")
    body += `<label>${t("Months|Meses")} <input type="range" min="1" max="12" value="3"></label><p data-total></p>`
  if (k === "after" || k === "commons") body += action(t("Add or remove|Añadir o quitar"))
  if (k === "study" || (g === 5 && k !== "codex")) body += action(t("Next|Siguiente") + " →")
  return `<div class="ds ds-${k} ${d.action ? "d-use-" + d.action : ""} ${d.echo ? "d-use-echo" : ""} ${d.lite ? "d-still" : ""}" lang="${lang}" style="${tokens(s, o)}" data-design="${k}" data-goal="${g}">
 <div class="d-hero">${pic}${panels[k] || ""}
 <div class="d-top"><b>${esc(d.brand || s.brand)}</b><button data-go>${sub}　 ↘</button></div>
 <div class="d-lead"><h1${d.title || s.font !== d.font ? ' class="d-custom" style="--heading-size:' + Math.min(7.2, 30 / Math.sqrt((d.title || t(s.title)).length)) + 'cqw"' : ""}>${esc(d.title || t(s.title))}</h1><p>${t(s.story)}</p>
 <button class="d-btn" data-go>${esc(d.cta || t(s.cta))}　↗</button></div></div>
 ${mini ? "" : `<section class="d-body" tabindex="-1"><small>${t(s.kind)}　 /　 01</small><h2>${sub}</h2>${body}<output class="d-result" aria-live="polite"></output><button data-top>↑　${t("Back to top|Volver arriba")}</button></section>`}</div>`
}

// This function is also serialized into HTML exports. Keep dependencies explicit.
export function bindTemplate(root, prism, opts) {
  const k = root.dataset.design,
    g = +root.dataset.goal,
    t = (a, b) => (root.lang === "es" ? b : a)
  const q = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)],
    buttons = all("[data-select]"),
    labels = buttons.map((v) => v.textContent)
  let pick = 0,
    audio,
    oscillator,
    stop,
    bag = [],
    set = new Set(),
    phase = 0
  const say = (m) => (q(".d-result").textContent = m)
  const date = q("input[type=date]")
  if (date) {
    const now = new Date()
    date.min = date.value = new Date(+now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  }
  const change = () => {
    if (k === "grove") {
      let n = +q("input").value
      q("[data-total]").textContent = n + " × $" + labels[pick] + " = $" + n * +labels[pick]
    }
    if (k === "prism") {
      const mix = { ...opts }
      for (const input of all("[data-mix]")) {
        mix[input.dataset.mix] = +input.value
        input.nextElementSibling.textContent = input.value
      }
      stop?.()
      stop = prism(q("canvas"), mix)
      if (oscillator)
        oscillator.frequency.setTargetAtTime(110 + mix.hue + mix.fold * 55, audio.currentTime, 0.04)
    }
  }
  const select = (i) => {
    pick = i
    buttons.forEach((b, j) => b.setAttribute("aria-pressed", String(i === j)))
    all("[data-page]").forEach((p) => (p.hidden = +p.dataset.page !== i))
    if (k === "orbit") q(".d-planet").style.filter = "hue-rotate(" + 120 * i + "deg)"
    if (k === "ledger") {
      let nums = [
        [34, 58, 47, 61, 35, 69, 53, 81, 66, 74, 95, 84],
        [22, 27, 32, 36, 29, 25, 39, 46, 45, 30, 27, 36],
        [12, 31, 15, 25, 6, 44, 14, 35, 21, 44, 68, 48],
      ][i]
      all(".d-body .d-bars i").forEach((el, j) => (el.style.height = nums[j] + "%"))
      q("[data-cash]").textContent = ["$84,290", "$44,421", "$39,869"][i]
    }
    if (g === 3) say("")
    change()
  }
  const mute = () => {
    audio?.close()
    audio = null
    oscillator = null
  }
  function click(e) {
    const b = e.target.closest("button")
    if (!b) return
    const a = b.dataset
    if ("select" in a) select(+a.select)
    if ("top" in a) {
      root.scrollIntoView({ block: "start" })
      q("[data-go]").focus({ preventScroll: true })
    }
    if ("go" in a) {
      if (k === "ledger" && b.classList.contains("d-btn")) {
        const link = document.createElement("a")
        link.href =
          "data:text/csv;charset=utf-8," + encodeURIComponent(labels.join(",") + "\n84290,44421,39869")
        link.download = "daybook.csv"
        link.click()
        return
      }
      if (k === "orbit" && b.classList.contains("d-btn")) {
        q(".d-space").style.filter = "hue-rotate(" + ++phase * 83 + "deg)"
        q(".d-space").style.rotate = phase * 66 + "deg"
        return
      }
      q("section").focus({ preventScroll: true })
      q("section").scrollIntoView({
        block: "nearest",
        behavior: opts.lite || matchMedia("(prefers-reduced-motion:reduce)").matches ? "instant" : "smooth",
      })
    }
    if ("mute" in a) {
      mute()
      bag = []
      say(g === 1 ? t("Bag empty", "Bolsa vacía") : "")
    }
    if ("apply" in a) {
      if (k === "prism") {
        mute()
        if (!window.AudioContext) return say(t("Audio unavailable", "Audio no disponible"))
        audio = new AudioContext()
        oscillator = audio.createOscillator()
        const vol = audio.createGain()
        vol.gain.value = 0.035
        oscillator.connect(vol).connect(audio.destination)
        oscillator.start()
        oscillator.stop(audio.currentTime + 6)
        oscillator.onended = () => {
          if (oscillator === eTone) mute()
        }
        const eTone = oscillator
        change()
      }
      if (k === "signal" || k === "codex") {
        const code = q("[data-page]:not([hidden]) pre").textContent
        if (navigator.clipboard)
          navigator.clipboard.writeText(code).then(
            () => say(t("Copied", "Copiado")),
            () => say(code),
          )
        else say(code)
      }
      if (g === 1) {
        const input = q("input")
        if (!input.reportValidity()) return
        bag.push(input.value + " × " + labels[pick])
        say(t("Bag · ", "Bolsa · ") + bag.join(" / "))
      }
      if (g === 3) {
        if (date.reportValidity()) say(t("Draft", "Borrador") + " · " + date.value + " · " + labels[pick])
      }
      if (k === "after" || k === "commons") {
        set.has(pick) ? set.delete(pick) : set.add(pick)
        say(
          [...set]
            .sort()
            .map((i) => labels[i])
            .join(" / ") || t("No events selected", "Sin eventos elegidos"),
        )
      }
      if (k === "study" || (g === 5 && k !== "codex")) select((pick + 1) % buttons.length)
    }
  }
  const hero = q(".d-hero"),
    main = q(".d-lead button")
  if (opts.action === "magnet" && !opts.lite && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
    hero.onpointermove = (e) => {
      const r = main.getBoundingClientRect(),
        x = e.clientX - r.left - r.width / 2,
        y = e.clientY - r.top - r.height / 2
      main.style.translate = Math.hypot(x, y) < r.width ? x * 0.17 + "px " + y * 0.22 + "px" : ""
    }
    hero.onpointerleave = () => (main.style.translate = "")
  }
  change()
  root.addEventListener("click", click)
  root.addEventListener("input", change)
  return () => {
    hero.onpointermove = hero.onpointerleave = null
    mute()
    stop?.()
    root.removeEventListener("click", click)
    root.removeEventListener("input", change)
  }
}
