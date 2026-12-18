import { widgetByName, additions, familyFor, fieldNames, families, skyMap } from "./collection.mjs"
import { references } from "./references.mjs"
import { systems, goals, vibes, typefaces, photos, tr, categories } from "./catalog.mjs"
import { fontFiles, sweets } from "./assets.mjs"
export { systems, goals, vibes, typefaces, tr, categories, sweets }
export const base = "https://xmella.me/divino/"
export const endpoint = base + "mcp"
const rows = [
  ["stellar", "Stellar Button", "ui", "Glowing action with confirmation|Acción luminosa con confirmación"],
  ["echo", "Echo Type", "motion", "Kinetic lettering|Letras en movimiento"],
  ["candy", "Candy Icons", "icon", "Sculpted SVG set|Colección de SVG en relieve"],
  ["dock", "Glass Dock", "ui", "Floating navigation|Navegación flotante"],
  ["ribbons", "Prism Ribbons", "motion", "Pointer-reactive light|Luz que sigue el cursor"],
  ["orbital", "Helix", "motion", "Orbital loader|Indicador orbital"],
  ["compare", "Before / After|Antes y después", "ui", "Drag to compare|Arrastra para comparar"],
  ["chart", "Tide", "ui", "Interactive bar chart|Gráfico interactivo"],
  ["choice", "Switchboard", "ui", "Plan selector|Selector de planes"],
  ["stack", "Postcards|Postales", "ui", "Gallery stack|Galería apilada"],
  ["like", "Heartbeat|Latido", "ui", "Favorite toggle|Guardar favorito"],
  ["magnet", "Magnetic CTA|Botón magnético", "motion", "Pointer attraction|Atracción del cursor"],
  ["decoder", "Cipher", "motion", "Reveal on hover|Revelar al pasar el cursor"],
  ["steps", "Stepping Stones|Pasos", "ui", "Progress tracker|Indicador de progreso"],
  ["quantity", "Counter|Contador", "ui", "Quantity stepper|Selector de cantidad"],
  ["slots", "Day Picker|Agenda", "ui", "Appointment times|Horarios de citas"],
  ["vinyl", "Side A|Lado A", "motion", "Spinning turntable|Tocadiscos animado"],
  ["pulse", "Breathe|Respira", "motion", "Rhythmic waves|Ondas rítmicas"],
  ["faq", "Fold|Pliegue", "ui", "Accordion|Acordeón"],
  ["reveal", "Aperture|Apertura", "motion", "Image reveal|Revelado de imagen"],
  ["segments", "Pill Switch|Pestañas", "ui", "Segmented views|Vistas segmentadas"],
  ["copy", "Clipboard|Portapapeles", "ui", "Copy a snippet|Copiar un fragmento"],
  ["form", "Join In|Suscripción", "ui", "Email validation|Validación de correo"],
  ["toast", "Undo|Deshacer", "ui", "Reversible action|Acción reversible"],
]
export const pieces = [...rows, ...additions].map(([key, name, category, kind], i) => ({
  id: "piece:" + key,
  key,
  name,
  category,
  kind,
  group: familyFor(key),
  cost: key === "ribbons" || fieldNames.includes(key) ? "high" : "low",
  related: systems
    .filter((s) => s.related.includes("piece:" + key) || widgetByName[key]?.system === s.key)
    .map((s) => s.id)
    .slice(0, 3),
  photo:
    widgetByName[key]?.photo ||
    { pin: "headphones", compare: "house", stack: "lake", reveal: "dune" }[key] ||
    "",
}))
export const fontName = (k) => typefaces[k].replace(" Variable", "")
export const types = Object.keys(typefaces).map((k) => ({
  id: "type:" + k,
  key: k,
  font: k,
  name: fontName(k),
  kind: /Plex|Mono|Terminal|Code/.test(k)
    ? "Monospace|Monoespaciada"
    : /Instrument|Playfair|Cormorant|Newsreader|Bodoni|Fraunces/.test(k)
      ? "Serif|Con serifa"
      : "Sans serif|Sin serifa",
  category: "type",
  related: systems.filter((s) => s.font === k).map((s) => s.id),
  cost: "low",
}))
export const items = [...systems, ...pieces, ...types]
export const find = (id) => items.find((s) => s.id === id)
export const localized = (item, l) =>
  [
    item.name,
    item.kind,
    categories[item.category],
    goals[item.goal],
    vibes[item.vibe],
    item.title,
    item.story,
    item.sub,
    item.font,
    item.key,
    families[item.group]?.[0],
    item.id === "piece:form" ? "" : references[item.key]?.name,
  ]
    .map((s) => tr(s, l))
    .join(" ")
    .toLowerCase()
export const esc = (v) =>
  String(v ?? "").replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  )
const txt = (v, n = 100) => (typeof v === "string" ? v.slice(0, n) : "")
export function tune(v = {}) {
  const out = {}
  if (!v || typeof v !== "object") return out
  for (const k of ["brand", "title", "cta", "text"])
    if (txt(v[k]).trim()) out[k] = txt(v[k], k === "title" ? 70 : k === "brand" ? 28 : 36)
  for (const k of ["bg", "ink", "accent"]) if (/^#[\da-fA-F]{6}$/.test(txt(v[k]))) out[k] = v[k]
  for (const [k, max] of Object.entries({
    hue: 360,
    intensity: 100,
    speed: 2,
    fold: 2,
    radius: 56,
    size: 120,
    weight: 900,
    tracking: 12,
  }))
    if (Number.isFinite(v[k]))
      out[k] = Math.min(
        max,
        Math.max(k === "tracking" ? -6 : k === "weight" ? 100 : k === "size" ? 24 : 0, v[k]),
      )
  if (Object.hasOwn(typefaces, txt(v.font)) && typeof v.font === "string") out.font = v.font
  if (["stellar", "magnet"].includes(v.action)) out.action = v.action
  if (Number.isInteger(v.pattern) && /^[0-5]{1,8}$/.test(String(v.pattern))) out.pattern = v.pattern
  if (Number.isInteger(v.bpm) && v.bpm >= 60 && v.bpm <= 155) out.bpm = v.bpm
  if ([0, 1, 2].includes(v.voice)) out.voice = v.voice
  if (fieldNames.includes(v.backdrop)) out.backdrop = v.backdrop
  if (typeof v.echo === "boolean") out.echo = v.echo
  if (typeof v.lite === "boolean") out.lite = v.lite
  return out
}
export function theme(s, settings) {
  const o = tune(settings),
    [bg, ink, accent] = s.colors || ["#141226", "#ffffff", "#b5a2ff"]
  return {
    bg,
    ink,
    accent,
    radius: s.radius ?? 18,
    font: s.font || "Outfit",
    hue: 0,
    intensity: 64,
    fold: 1,
    speed: 1,
    size: 78,
    weight: 500,
    tracking: -2,
    ...o,
  }
}
export function contrast(a, b) {
  const luminance = (c) =>
    c
      .slice(1)
      .match(/../g)
      .reduce((l, h, i) => {
        const n = parseInt(h, 16) / 255
        return l + [0.2126, 0.7152, 0.0722][i] * (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4)
      }, 0.05)
  const x = luminance(a) / luminance(b)
  return Math.max(x, 1 / x)
}
export const tokens = (s, o) => {
  const d = theme(s, o)
  return `--paper:${d.bg};--ink-d:${d.ink};--tint:${d.accent};--on-tint:${contrast(d.accent, "#ffffff") > 4.5 ? "#fff" : "#101014"};--display:'${typefaces[d.font]}',sans-serif;--curve:${d.radius}px;--tempo:${3 / Math.max(0.05, d.speed)}s;--spread:${d.fold};--hue:${d.hue}deg;`
}
export const fontCSS = (k) =>
  `@font-face{font-family:'${typefaces[k]}';src:url('${base}assets/${fontFiles[k]}') format('woff2');font-weight:${fontFiles[k].includes("-wght-") ? "100 900" : "400"};font-display:swap}`
export const styleSheet = (s, o) =>
  [...new Set(["Outfit", theme(s, o).font])].map(fontCSS).join("\n") + "\n:root{" + tokens(s, o) + "}"
export const images = (s) =>
  ({
    grid: ["arch", "house", "hotel"],
    muse: ["portrait", "run", "concert"],
    offset: ["abstract", "shoe", "headphones"],
    mirage: ["dune", "lake", "forest"],
    stack: ["lake", "forest", "surf"],
  })[s.key] || (s.photo ? [s.photo] : [])
export const sources = (s, o = {}) =>
  [
    ...images(s).map((k) => ({
      name: "Unsplash · " + photos[k],
      url: "https://images.unsplash.com/photo-" + photos[k],
    })),
    ...(references[s.key] && s.id !== "piece:form" ? [references[s.key]] : []),
    ...(s.category === "system" && (fieldNames.includes(o?.backdrop) || skyMap[s.key])
      ? [references[fieldNames.includes(o?.backdrop) ? o.backdrop : skyMap[s.key]]]
      : []),
    ...new Set([theme(s, o).font, "Outfit"]),
  ].map((v) =>
    typeof v === "string"
      ? { name: fontName(v), url: "https://fonts.google.com/specimen/" + fontName(v).replaceAll(" ", "+") }
      : v,
  )
const alias = (id) =>
  ({
    "prism-flow": "ribbons",
    "stellar-button": "stellar",
    "echo-type": "echo",
    "candy-icons": "candy",
    "liquid-dock": "dock",
  })[String(id).split(":").pop()]
export function normalize(b = {}) {
  const raw = b && typeof b === "object" ? b : {},
    ids = [],
    settings = {},
    notes = {}
  for (const ref of Array.isArray(raw.selected_ids) ? raw.selected_ids : []) {
    if (typeof ref !== "string") continue
    const id = alias(ref) ? "piece:" + alias(ref) : ref
    if (!find(id) || ids.includes(id)) continue
    ids.push(id)
    if (raw.settings?.[ref]) settings[id] = tune(raw.settings[ref])
    if (txt(raw.notes?.[ref])) notes[id] = txt(raw.notes[ref], 600)
  }
  return {
    name: txt(raw.name, 50),
    goal: txt(raw.goal, 1800),
    framework: txt(raw.framework, 90),
    selected_ids: ids,
    settings,
    notes,
  }
}
export const share = (b) => base + "#review/" + encodeURIComponent(JSON.stringify(normalize(b)))
export function readLink(hash) {
  try {
    const b = JSON.parse(decodeURIComponent(hash.slice(7)))
    return Array.isArray(b?.selected_ids) ? normalize(b) : null
  } catch {
    return null
  }
}
export function brief(b, l = "en") {
  const t = (s) => tr(s, l)
  return [
    "# " + (b.name || "Divino · Work Bench"),
    b.goal,
    b.framework,
    ...b.selected_ids.map((id) => {
      const s = find(id)
      return (
        "## " +
        t(s.name) +
        " · " +
        id +
        "\n" +
        t(s.kind) +
        "\n" +
        (b.notes[id] || "") +
        "\n" +
        (Object.keys(b.settings[id] || {}).length ? JSON.stringify(b.settings[id]) + "\n" : "") +
        base +
        "#item/" +
        id +
        "\n" +
        sources(s, b.settings[s.id])
          .map((v) => v.url)
          .join("\n")
      )
    }),
  ]
    .filter(Boolean)
    .join("\n\n")
}
