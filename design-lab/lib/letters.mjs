// Original Divino layouts. Inspiration and usage examples: https://reactbits.dev/advent/14
export const inspiration = "https://reactbits.dev/advent/14"
export const letters = [
  [
    "welcome",
    "Welcome|Bienvenida",
    "Forma",
    "#4934b5",
    "#f1eeff",
    "Your space is ready|Tu espacio está listo",
    "Welcome to Forma, Ana.|Te damos la bienvenida, Ana.",
    "Your first studio is open. Here are three ways to make it yours.|Tu primer estudio está abierto. Empieza por estos tres pasos.",
    "Open my studio|Abrir mi estudio",
    "Choose a name / Make your workspace recognizable\nStart a collection / Pin a palette and a typeface\nInvite a collaborator / Share a review link|Elige un nombre / Identifica tu espacio\nCrea una colección / Guarda colores y tipografías\nInvita a alguien / Comparte un enlace de revisión",
  ],
  [
    "transfer",
    "File transfer|Archivos",
    "Parcel",
    "#006356",
    "#d3f8ed",
    "A new collection is ready to download|Una nueva colección lista para descargar",
    "The files are yours.|Ya tienes los archivos.",
    "Irene shared the final identity kit with you. Your private link will be available for seven days.|Irene compartió contigo la identidad visual. El enlace privado estará disponible durante siete días.",
    "Download files|Descargar archivos",
    "Brand guide.pdf / 2.4 MB\nSymbols.zip / 8.1 MB\nPrint masters.zip / 24 MB|Manual de marca.pdf / 2.4 MB\nSímbolos.zip / 8.1 MB\nOriginales.zip / 24 MB",
  ],
  [
    "weekly",
    "Weekly summary|Resumen semanal",
    "Tempo",
    "#f2fa7e",
    "#171a1c",
    "Your studio this week|Esta semana en tu estudio",
    "Small steps add up.|Cada paso cuenta.",
    "Monday to Sunday, in numbers. See how your work found its audience this week.|De lunes a domingo en cifras. Descubre el alcance de tu trabajo esta semana.",
    "Read the report|Ver informe",
    "Visitors / 12,480\nNew subscribers / 324\nProjects published / 18|Visitantes / 12.480\nSuscripciones nuevas / 324\nProyectos publicados / 18",
  ],
  [
    "invite",
    "Invitation|Invitación",
    "Museo",
    "#89302d",
    "#ffdcc1",
    "An evening at the museum|Una noche en el museo",
    "After hours|Después del cierre",
    "Join us for a private tour of the new sculpture gallery, followed by dinner in the courtyard.|Acompáñanos en una visita privada a la nueva galería de escultura y una cena en el patio.",
    "Reserve my place|Reservar mi plaza",
    "Friday, 14 May / 19:30\nEast entrance / Garden hall\nAdmission / Two guests|Viernes 14 de mayo / 19:30\nEntrada este / Sala Jardín\nAdmisión / Dos personas",
  ],
  [
    "receipt",
    "Receipt|Recibo",
    "Studio 01",
    "#203853",
    "#e8f2fa",
    "Receipt for order 1846|Recibo del pedido 1846",
    "Thank you, Carla.|Gracias, Carla.",
    "Payment received for order 1846. We will send a tracking link when your package leaves the studio.|Recibimos el pago del pedido 1846. Te enviaremos el enlace de seguimiento al salir del estudio.",
    "View my order|Ver mi pedido",
    "Paper studies, Vol. 2 / $34.00\nShipping / $6.00\nTotal paid / $40.00|Estudios en papel, Vol. 2 / $34.00\nEnvío / $6.00\nTotal pagado / $40.00",
  ],
  [
    "journal",
    "Newsletter|Boletín",
    "Margen",
    "#f68443",
    "#ffefdb",
    "The Sunday letter, issue 08|Carta del domingo, edición 08",
    "A quieter kind of city.|La ciudad en silencio.",
    "Our photographer walked through the old quarter before the shops opened. These are the details that stayed with us.|Recorrimos el casco antiguo antes de que abrieran las tiendas. Estos detalles se quedaron con nosotros.",
    "Read the story|Leer la historia",
    "Architecture / Painted shutters\nInterview / The last sign painter\nField notes / Where the river turns|Arquitectura / Ventanas pintadas\nEntrevista / El último rotulista\nApuntes / La curva del río",
  ],
]
export const limits = {
  brand: 54,
  subject: 120,
  headline: 140,
  body: 800,
  action: 70,
  rows: 720,
  footer: 220,
  url: 480,
  unsubscribe: 480,
  accent: 7,
}
const esc = (s) =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;")
export function letterDefaults(id, lang = "en") {
  const t = (v) => v.split("|")[lang === "es" ? 1 : 0] || v.split("|")[0]
  const [, , brand, accent, , subject, headline, body, action, rows] = letters.find((l) => l[0] === id)
  return {
    brand,
    subject: t(subject),
    headline: t(headline),
    body: t(body),
    action: t(action),
    rows: t(rows),
    url: "https://example.com/",
    accent,
    footer: t("Studio · Santo Domingo|Estudio · Santo Domingo"),
    unsubscribe: ["weekly", "journal"].includes(id) ? "https://example.com/preferences" : "",
  }
}
export function mailURL(raw) {
  try {
    const url = new URL(raw)
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return ""
    return url.href
  } catch {
    return ""
  }
}
function ink(hex) {
  const [r, g, b] = hex
    .match(/[0-9a-f]{2}/gi)
    .map((n) => parseInt(n, 16) / 255)
    .map((n) => (n <= 0.04045 ? n / 12.92 : ((n + 0.055) / 1.055) ** 2.4))
  return r * 0.2126 + g * 0.7152 + b * 0.0722 > 0.18 ? "#070708" : "#ffffff"
}
export function renderLetter(id, lang = "en", values = {}) {
  const data = letters.find((l) => l[0] === id)
  if (!data) return { error: "Unknown email template" }
  const t = (a, b) => (lang === "es" ? b : a)
  const d = letterDefaults(id, lang)
  for (const [k, len] of Object.entries(limits))
    if (typeof values[k] === "string") d[k] = values[k].slice(0, len)
  const url = mailURL(d.url),
    opt = mailURL(d.unsubscribe)
  if (!url || (d.unsubscribe && !opt))
    return { error: t("Use complete http or https links.", "Usa enlaces completos con http o https.") }
  if (!/^#[0-9a-f]{6}$/i.test(d.accent)) return { error: "Invalid color" }
  const subject = d.subject.replace(/[\r\n]+/g, " ").trim()
  const text = [
    d.brand,
    d.headline,
    d.body,
    d.rows,
    d.action + " <" + url + ">",
    d.footer,
    opt && t("Unsubscribe", "Cancelar suscripción") + " <" + opt + ">",
  ]
    .filter(Boolean)
    .join("\n\n")
  const lines = d.rows
    .split(/\r?\n/)
    .filter(Boolean)
    .map((s) => s.split(" / "))
  const accent = d.accent,
    on = ink(accent),
    bg = data[4],
    dark = id === "weekly",
    paper = dark ? "#22262a" : "#ffffff",
    fg = dark ? "#ffffff" : "#171822",
    border = dark ? "#515256" : "#dedfe4",
    muted = dark ? "#c9cacc" : "#555760",
    serif = ["invite", "journal"].includes(id)
  const panel = (content, css = "") =>
    `<tr><td class="pad" style="padding:26px 38px;${css}">${content}</td></tr>`
  const rows = lines
    .map(([name, ...meta], i) => {
      const last = id === "receipt" && i === lines.length - 1
      const num =
        id === "welcome"
          ? `<td width="42" style="vertical-align:top;padding:13px 0"><span style="display:inline-block;border-radius:28px;width:28px;line-height:28px;text-align:center;color:${on};background:${accent};font-size:13px">${i + 1}</span></td>`
          : ""
      return `<tr>${num}<td style="padding:14px 6px 14px 0;border-bottom:1px solid ${border};font-size:${last ? 18 : 15}px;font-weight:${id === "welcome" || last ? 700 : 400}">${esc(name)}${id === "welcome" ? `<br><span style="font-size:14px;font-weight:400;color:${muted}">${esc(meta.join(" / "))}</span>` : ""}</td>${id !== "welcome" ? `<td align="right" style="width:38%;padding:13px 0;border-bottom:1px solid ${border};font-size:${dark ? 24 : last ? 18 : 15}px;font-weight:bold">${esc(meta.join(" / "))}</td>` : ""}</tr>`
    })
    .join("")
  const button = `<a target="_blank" rel="noopener" href="${esc(url)}" style="display:inline-block;max-width:100%;background-color:${accent};color:${on};border-radius:${id === "receipt" ? 5 : 30}px;text-decoration:none;padding:14px 24px;font:bold 16px Arial,sans-serif;box-sizing:border-box">${esc(d.action)} &#8599;</a>`
  const title = `<h1 style="font:${serif ? "normal 47px Georgia,serif" : "bold 38px Arial,sans-serif"};line-height:1.08;letter-spacing:-1.4px;margin:0 0 18px">${esc(d.headline)}</h1>`
  const intro = `<p style="font-size:16px;color:${muted};margin:0;line-height:1.6">${esc(d.body).replaceAll("\n", "<br>")}</p>`
  const brand = `<strong style="font-size:21px;letter-spacing:-.7px">${esc(d.brand)}</strong>`
  const list = `<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="table-layout:fixed;color:${fg}">${rows}</table>`
  const badge = `<span style="font-size:28px">${{ welcome: "&#10043;", transfer: "&#8595;", weekly: "&#9682;", invite: "&#10022;", receipt: "&#10003;", journal: "&#10042;" }[id]}</span> &nbsp; ${brand}`
  const header = panel(
    badge,
    `background-color:${accent};color:${on};${id === "invite" ? "text-align:center;" : ""}`,
  )
  const detail = panel(list, "padding-top:0;padding-bottom:0")
  const content = {
    welcome: header + panel(title + intro + "<br>" + button) + detail,
    transfer: header + panel(title + intro) + detail + panel(button),
    weekly: panel(badge + `<br><br>${title}${intro}`) + detail + panel(button),
    invite:
      panel(badge + "<br><br><br>" + title, `text-align:center;background-color:${accent};color:${on};`) +
      panel(intro, "text-align:center") +
      detail +
      panel(button, "text-align:center"),
    receipt:
      panel(badge, "border-top:7px solid " + accent) +
      panel(title + intro, "padding-top:0") +
      detail +
      panel(button),
    journal:
      panel(brand, "border-bottom:2px solid " + accent) +
      panel(title + intro, `background-color:${bg};`) +
      panel(button) +
      detail,
  }[id]
  const footer = panel(
    `${esc(d.footer)}${opt ? `<br><a style="color:inherit;text-decoration:underline" href="${esc(opt)}" target="_blank" rel="noopener">${t("Unsubscribe", "Cancelar suscripción")}</a>` : ""}`,
    `color:${muted};font-size:12px;line-height:1.6;`,
  )
  const html = `<!doctype html><html lang="${lang === "es" ? "es" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(subject)}</title><style>@media(max-width:480px){td.pad{padding-left:20px!important;padding-right:20px!important}h1{font-size:32px!important}td.outside{padding:12px!important}}</style></head><body style="margin:0;background-color:${bg};font:16px/1.45 Arial,sans-serif;overflow-wrap:anywhere;word-break:break-word"><div style="display:none;max-height:0;overflow:hidden;opacity:0">${esc(d.body.slice(0, 130))}</div><table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="table-layout:fixed"><tr><td align="center" class="outside" style="padding:32px 16px"><!--[if mso]><table role="presentation" width="600"><tr><td><![endif]--><table role="presentation" width="100%" align="center" cellspacing="0" cellpadding="0" style="table-layout:fixed;text-align:left;max-width:600px;background-color:${paper};color:${fg};border-radius:16px;overflow:hidden">${content}${footer}</table><!--[if mso]></td></tr></table><![endif]--></td></tr></table></body></html>`
  return { subject, html, text, source: inspiration }
}
