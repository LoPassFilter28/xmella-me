import { widget } from "./widgets.mjs"
import { control } from "./controls.mjs"
import { tr, esc, theme, sweets, tokens, typefaces } from "./model.mjs"
import { bars } from "./templates.mjs"
export function piece(s, o, lang, path, uid) {
  const d = theme(s, o),
    k = s.key,
    t = (v) => tr(v, lang),
    a = (en, es) => (lang === "es" ? es : en)
  const txt = (v) => esc(d.text || t(v))
  const img = (name) => path + "art/" + name + ".webp"
  const buttons = (v, n = 0) =>
    t(v)
      .split(",")
      .map((str, i) => `<button aria-pressed="${i === n}">${str}</button>`)
      .join("")
  const group = (v, n) => `<div class="d-pills">${buttons(v, n)}</div>`
  const button = (label, text) => `<button aria-label="${t(label)}">${text}</button>`
  let html
  if (s.category === "type")
    html = `<div style="font:${d.weight} ${Math.min(d.size / 5.8, (d.text ? 140 : s.key === "Unbounded" ? 88 : 170) / (d.text || s.name).length)}cqw/1.07 var(--display);letter-spacing:${d.tracking / 100}em;">${txt(s.name)}</div>`
  else
    switch (k) {
      case "stellar":
        html = `<button>✦　${txt("Generate|Generar")}</button>`
        break
      case "echo":
        html = `<div style="font-size:${Math.min(28, 108 / (d.text?.length || 4))}cqw">${[4, 3, 2, 1, 0].map((i) => `<span style="--n:${i}" aria-hidden="${!!i}">${txt("Echo|Ecos")}</span>`).join("")}</div>`
        break
      case "candy":
        html = ["heart", "star", "bolt", "bloom"]
          .slice(0, 3)
          .map((v, i) =>
            button(
              ["Heart|Corazón", "Star|Estrella", "Lightning|Rayo"][i],
              sweets[v].replaceAll("cR0", uid + i),
            ),
          )
          .join("")
        break
      case "ribbons":
        html = "<canvas></canvas>"
        break
      case "dock":
        html = `<div class="d-pills">${["M9 18V5l12-2v13M9 18a3 3 0 1 1-3-3h3m12 1a3 3 0 1 1-3-3h3", "M3 7h4l2-3h6l2 3h4v13H3ZM16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0", "M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2Q2 12 12 22Q22 12 12 2", "M12 21L4 13C-3 4 8 0 12 7C16 0 27 4 20 13Z"].map((p, i) => `<button aria-label="${t(["Music|Música", "Camera|Cámara", "Web", "Favorites|Favoritos"][i])}" aria-pressed="${i === 1}"><svg viewBox="0 0 24 24"><path d="${p}" fill="none" stroke="white" stroke-width="2" stroke-linejoin="round"/></svg></button>`).join("")}</div>`
        break
      case "orbital":
      case "pulse":
        html = `<div>${Array.from({ length: 16 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>`
        break
      case "compare":
        html = `<img src="${img("house")}" alt=""><img src="${img("house")}" alt=""><input aria-label="${t("Compare|Comparar")}" type="range" min="0" max="100" value="46">`
        break
      case "chart":
        html = `<div><strong>€ 2,710</strong>　${group("7D,1M,1Y|7D,1M,1A")}<div class="d-bars">${bars([34, 58, 47, 61, 35, 69, 53, 81, 66, 74, 95, 84])}</div></div>`
        break
      case "choice":
        html = group("Solo · $9,Pro · $24,Team · $79|Solo · $9,Pro · $24,Equipo · $79", 1)
        break
      case "stack":
        html = button(
          "Next photo|Foto siguiente",
          ["surf", "forest", "lake"].map((v) => `<img loading="lazy" src="${img(v)}" alt="">`).join(""),
        )
        break
      case "like":
        html = `<button aria-pressed="true" aria-label="${t("Like|Me gusta")}">♥ <b>128</b></button>`
        break
      case "magnet":
        html = `<button>${txt("Say hi|Hola")} ↗</button>`
        break
      case "decoder":
        html = `<button>${txt("Decoded|Descifrado")}</button>`
        break
      case "steps":
        html = group("1,2,3,4", 1)
        break
      case "quantity":
        html = `<div class="d-pills">${button("Less|Menos", "−")}<output>2</output>${button("More|Más", "+")}</div>`
        break
      case "slots":
        html = `<div><strong>${a("Available times", "Horas disponibles")}</strong>${group("09:30,11:00,14:00", 1)}</div>`
        break
      case "vinyl":
        html = `<button aria-label="${a("Spin", "Girar")}" aria-pressed="false"></button>`
        break
      case "faq":
        html = `<div><details open><summary>${t("Can I make changes?|¿Puedo hacer cambios?")}</summary>${t("Yes, you can edit every detail.|Sí, puedes editar cada detalle.")}</details><details><summary>${t("How do I start?|¿Cómo empiezo?")}</summary>${t("Download the HTML file.|Descarga el archivo HTML.")}</details></div>`
        break
      case "reveal":
        html = `<button aria-pressed="false" aria-label="${t("Reveal|Mostrar")}"><img src="${img("dune")}" alt=""></button>`
        break
      case "segments":
        html = group("Week,Month,Year|Semana,Mes,Año")
        break
      case "copy":
        html = `<button>${txt("npm run dev")}　 ⧉</button>`
        break
      case "form":
        html = `<form><input type="email" required placeholder="${a("Your email", "Tu correo")}" aria-label="Email"><button>${txt("Join|Unirse")} →</button></form>`
        break
      case "toast":
        html = `<button>${t("Archive item|Archivar elemento")} ↓</button>`
        break
      default:
        html = widget(k, t, path) || control(k, t, path)
    }
  return `<div class="dp dp-${s.category === "type" ? "type" : k} ${d.lite || !d.speed ? "d-still" : ""}" lang="${lang}" style="${tokens(s, o)}" data-piece="${k}"><div class="d-inside">${html}</div></div>`
}
export function bindPiece(root, prism, opts) {
  const k = root.dataset.piece,
    a = (en, es) => (root.lang === "es" ? es : en),
    q = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)]
  if (k === "ribbons") return prism(q("canvas"), { ...opts, hue: 0 })
  const btn = q("button"),
    label = btn?.textContent,
    abort = new AbortController(),
    listeners = { signal: abort.signal }
  let timer
  const anim = () => !opts.lite && opts.speed && !matchMedia("(prefers-reduced-motion:reduce)").matches
  const feedback = (text) => {
    clearTimeout(timer)
    btn.textContent = text
    timer = setTimeout(() => (btn.textContent = label), 1500)
  }
  if (k === "form")
    q("form").addEventListener(
      "submit",
      (e) => {
        e.preventDefault()
        feedback(a("Valid ✓", "Válido ✓"))
      },
      listeners,
    )
  if (k === "compare") q("input").oninput = (e) => root.style.setProperty("--split", e.target.value + "%")
  if (k === "magnet") {
    root.onpointermove = (e) => {
      if (!anim()) return
      const r = root.getBoundingClientRect()
      btn.style.translate =
        ((e.clientX - r.left) / r.width - 0.5) * 52 + "% " + ((e.clientY - r.top) / r.height - 0.5) * 80 + "%"
    }
    root.onpointerleave = () => (btn.style.translate = "")
  }
  const decode = () => {
    if (!anim()) return
    let i = 0
    clearInterval(timer)
    timer = setInterval(() => {
      btn.textContent = [...label].map((v, j) => (j < i ? v : "01_X+≡"[Math.floor(Math.random() * 6)])).join("")
      if (++i > label.length) clearInterval(timer)
    }, 65)
  }
  if (k === "decoder") btn.onpointerenter = decode
  root.addEventListener(
    "click",
    (e) => {
      const b = e.target.closest("button")
      if (!b) return
      if (b.closest(".d-pills") && k !== "quantity") {
        const group = all("button"),
          i = group.indexOf(b)
        group.forEach((el) => el.setAttribute("aria-pressed", String(b === el)))
        if (k === "chart") {
          q("strong").textContent = ["€ 2,710", "€ 9,200", "€ 58,100"][i]
          all(".d-bars i").forEach((el, j) => (el.style.height = 24 + ((j * 29 + i * 16) % 74) + "%"))
        }
        return
      }
      if (b.hasAttribute("aria-pressed"))
        b.setAttribute("aria-pressed", String(b.getAttribute("aria-pressed") !== "true"))
      if (k === "like") q("b").textContent = b.getAttribute("aria-pressed") === "true" ? 128 : 127
      if (k === "decoder") decode()
      if (k === "quantity")
        q("output").textContent = Math.min(99, Math.max(0, +q("output").textContent + (b === btn ? -1 : 1)))
      if (k === "stellar") feedback(a("✓ Created", "✓ Creado"))
      if (k === "copy") {
        const text = label.replace("⧉", "").trim()
        if (navigator.clipboard)
          navigator.clipboard.writeText(text).then(
            () => feedback(a("Copied ✓", "Copiado ✓")),
            () => feedback(a("Select text", "Selecciona el texto")),
          )
      }
      if (k === "toast")
        b.textContent = b.textContent === label ? a("Archived　↶ Undo", "Archivado　↶ Deshacer") : label
      if (k === "stack") b.prepend(b.lastChild)
      if (["candy", "like", "stack", "magnet", "stellar"].includes(k) && anim())
        b.animate([{ scale: ".76" }, { scale: "1.17", rotate: "-8deg" }, { scale: "1" }], {
          duration: 420,
          easing: "ease-out",
        })
    },
    listeners,
  )
  return () => {
    abort.abort()
    clearTimeout(timer)
    root.onpointermove = root.onpointerleave = null
    if (btn) btn.onpointerenter = null
  }
}
