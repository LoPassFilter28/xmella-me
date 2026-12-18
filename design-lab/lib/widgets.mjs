import { widgetByName } from "./collection.mjs"
// The same markup is used for the gallery, inspector and portable HTML.
export function widget(k, t, path) {
  const meta = widgetByName[k]
  if (!meta) return ""
  const button = (key, content, label = "", attr = "") =>
    `<button type="button" data-act="${key}" ${label ? 'aria-label="' + t(label) + '"' : ""} ${attr}>${content}</button>`
  const set = (labels, selected = 0) =>
    `<div class="dw-choices">${labels.map((label, i) => button(i, t(label), "", 'aria-pressed="' + (i === selected) + '"')).join("")}</div>`
  const pic = meta.photo ? `<img loading="lazy" src="${path}art/${meta.photo}.webp" alt="">` : ""
  const slider = (name, min, max, v) =>
    `<input type="range" aria-label="${t(name)}" min="${min}" max="${max}" value="${v}">`
  const step = (n) =>
    `<div class="dw-step">${button("less", "−", "Decrease|Reducir")}<b>${n}</b>${button("more", "+", "Increase|Aumentar")}</div>`
  const bar = (text, value) => `<div class="dw-row"><b>${t(text)}</b><output>${t(value)}</output></div>`
  const boxes = (items) =>
    items
      .map(
        (text, i) =>
          `<label><input type="checkbox" ${i === 0 ? "checked" : ""}><span>${t(text)}</span></label>`,
      )
      .join("")
  let html = ""
  switch (k) {
    case "seats":
      html =
        bar("Orchestra · A-C|Platea · A-C", "2　/　$36") +
        `<div class="dw-screen"></div><div class="dw-seats">${Array.from({ length: 24 }, (_, i) => {
          const id = "ABC"[i >> 3] + (1 + (i % 8))
          return button(
            i,
            "",
            id,
            [2, 3, 6, 9, 13, 16, 22].includes(i) ? "disabled" : 'aria-pressed="' + [11, 12].includes(i) + '"',
          )
        }).join("")}</div>`
      break
    case "stay":
      html = `<div class="dw-row">${button("prev", "←", "Previous week|Semana anterior")}<b>${t("Jun 8 - 21|8 - 21 jun")}</b>${button("next", "→", "Next week|Semana siguiente")}</div><div class="dw-dates">${Array.from({ length: 14 }, (_, i) => button(i, 8 + i, "", 'aria-pressed="' + (i >= 3 && i <= 7) + '"')).join("")}</div><output>4 ${t("nights|noches")}</output>`
      break
    case "zone":
      html = `<div class="dw-cities">${["New York|Nueva York", "Madrid", "Tokyo|Tokio"].map((v, i) => `<div><small>${t(v)}</small><b>${["08:00", "14:00", "22:00"][i]}</b></div>`).join("")}</div>${bar("UTC", "13:00")}${slider("Hour in UTC|Hora en UTC", 0, 23, 13)}`
      break
    case "recipe":
      html = `${pic}<div>${bar("Pasta", "2 ×")}${step(2)}${boxes(["200 g · Pasta", "60 g · Parmesan|60 g · Parmesano", "30 g · Basil|30 g · Albahaca"])}</div>`
      break
    case "basket":
      html = `${pic}<div><small>STUDIO 01</small><b>${t("Headphones|Auriculares")}</b>${step(2)}<output>$196</output></div>`
      break
    case "variant":
      html = `<div>${pic}</div><div><small>RUN　/　01</small><b>${t("Crimson|Carmesí")}</b><div class="dw-colors">${["Crimson|Carmesí", "Azure|Azul", "Lime|Lima"].map((v, i) => button("c" + i, "", v, 'aria-pressed="' + (i === 0) + '"')).join("")}</div>${set(["38", "39", "40", "41"], 1)}<output>EU 39　·　$120</output></div>`
      break
    case "split":
      html = `<div class="dw-row"><label>${t("Bill|Cuenta")} · $ <input type="number" min="0" max="99999" step=".01" value="80" inputmode="decimal"></label>${step(2)}</div>${set(["0%", "10%", "15%", "20%"], 2)}${bar("Per person|Por persona", "$46.00")}`
      break
    case "voucher":
      html = `<div class="dw-stub">20%<small>DIVINO</small></div><div><strong>${t("Promo code|Código de oferta")}</strong><div><input aria-label="${t("Code|Código")}" value="DIVINO" maxlength="12">${button("claim", "→", "Apply code|Aplicar código")}</div><output>${t("Total")}　$50</output></div>`
      break
    case "budget":
      html =
        bar("Max. price|Precio máx.", "$140") +
        `<div class="dw-hist">${[2, 3, 4, 8, 6, 5, 2, 6, 4, 2].map((v, i) => `<i data-units="${v}" style="height:${v * 12}%;opacity:${i < 7 ? 1 : 0.2}"></i>`).join("")}</div>${slider("Budget|Presupuesto", 1, 10, 7)}<small>30 ${t("results|resultados")}</small>`
      break
    case "matrix":
      html = `${set(["Air", "Pro", "Max"], 1)}<div class="dw-compare">${["Audio", "Battery|Batería", "Weight|Peso"].map((v, i) => bar(v, ["Hi-Fi", "32 h", "210 g"][i])).join("")}</div>`
      break
    case "crop":
      html = `<div>${pic}</div><div>${bar("Crop|Recorte", "50%")}${slider("Position|Posición", 0, 100, 50)}${set(["1∶1", "4∶3", "16∶9"])}${button("css", t("Copy CSS|Copiar CSS"))}</div>`
      break
    case "read":
      html = `<b>Aa</b><div><strong>${t("Contrast|Contraste")}</strong><output>14.3∶1</output><div class="dw-row">${["#28134e", "#fff2ac"].map((v, i) => `<input type="color" aria-label="${t(i ? "Background|Fondo" : "Text|Texto")}" value="${v}">`).join("")}</div><small>AAA</small></div>`
      break
    case "tags":
      html = `<strong>${t("Project tags|Etiquetas")}</strong><div class="dw-tags">${["Studio|Estudio", "Art|Arte", "Web"].map((v, i) => button("tag", t(v) + " ×")).join("")}</div><div class="dw-row"><input maxlength="14" placeholder="${t("Add a tag…|Añade una etiqueta…")}" aria-label="${t("Tag|Etiqueta")}">${button("add", "+", "Add|Añadir")}</div><output>3 / 5</output>`
      break
    case "consent":
      html = `<div class="dw-row"><b>${t("Privacy|Privacidad")}</b><output>${t("Local demo|Demo local")}</output></div>${boxes(["Essential|Esenciales", "Statistics|Estadísticas", "Personalization|Personalización"])}${button("accept", t("Save choices|Guardar selección"))}`
      html = html.replace("checked", "checked disabled")
      break
    case "crumb":
      html = `<nav>${["Home|Inicio", "Work|Obras", "Print|Papel"].map((v, i) => button(i, t(v))).join("<i>/</i>")}</nav><div class="dw-row">${["Art|Arte", "Books|Libros", "Covers|Tapas"].map((v, i) => button("folder" + i, "<b></b><span>" + t(v) + "</span>")).join("")}</div>`
      break
    case "sort":
      html = `<table><thead><tr>${["Team|Equipo", "Won|Ganó", "Pts"].map((v, i) => `<th ${i === 2 ? 'aria-sort="descending"' : ""}>${button(i, t(v) + "<span>" + (i === 2 ? " ↓" : " ↕") + "</span>")}</th>`).join("")}</tr></thead><tbody>${[
        ["Vega", 8, 29],
        ["Alta", 9, 28],
        ["Sol", 6, 19],
      ]
        .map(
          ([v, n, p], i) =>
            `<tr><td><i style="background:${["#c581ff", "#54e6d7", "#ffb028"][i]}"></i>${v}</td><td>${n}</td><td>${p}</td></tr>`,
        )
        .join("")}</tbody></table>`
      break
    case "poll":
      html = `<div class="dw-row"><b>${t("Next issue?|Próximo tema")}</b><output>25 ${t("votes|votos")}</output></div>${["Culture|Cultura", "Design|Diseño", "Travel|Viajes"].map((v, i) => button(i, `<b>${t(v)}</b><span>${[32, 48, 20][i]}%</span>`, "", `aria-pressed="false" style="--share:${[32, 48, 20][i]}%"`)).join("")}`
      break
    case "ring":
      html = `<div class="dw-donut"><output>52%</output></div><div><b>${t("Traffic|Tráfico")}</b>${["Direct|Directo", "Social|Redes", "Search|Búsqueda"].map((v, i) => button(i, "<i></i>" + t(v), "", 'aria-pressed="' + (i === 0) + '"')).join("")}</div>`
      break
    case "keys":
      html = `<output>0</output><div>${["7", "8", "9", "÷", "AC", "4", "5", "6", "×", "−", "1", "2", "3", "+", "=", "0", "."].map((n, i) => button(i, n)).join("")}</div>`
      break
    case "page":
      html = `<div class="dw-row"><strong>${t("Reading list|Lecturas")}</strong><output>1 / 4</output></div><div class="dw-shelf">${["Light|Luz", "Space|Espacio", "Texture|Textura"].map((v, i) => `<div><b>0${i + 1}</b>${t(v)}</div>`).join("")}</div>${set(["1", "2", "3", "4"])}`
      break
  }
  return `<div class="dw dw-${k}">${html}</div>`
}

// Serialized with each export. No eval, external requests or account needed.
export function interact(root) {
  const k = root.dataset.piece,
    es = root.lang === "es",
    t = (en, spanish) => (es ? spanish : en)
  const box = root.querySelector(".dw"),
    q = (s) => box.querySelector(s),
    all = (s) => [...box.querySelectorAll(s)]
  const out = q("output"),
    input = q("input"),
    ctrl = new AbortController()
  const button = (s, fn) => box.addEventListener(s, fn, { signal: ctrl.signal })
  const push = (node, v) => node.setAttribute("aria-pressed", String(v))
  const total = (v) => "$" + v.toFixed(2)
  const label = (i) => q('[data-act="' + i + '"]')
  let qty = 2,
    choice = k === "split" ? 2 : k === "matrix" || k === "variant" ? 1 : 0
  const redraw = () => {
    const controls = all(".dw-choices button")
    controls.forEach((el, i) => push(el, i === choice))
    if (q(".dw-step")) {
      q(".dw-step b").textContent = qty
      label("less").disabled = qty === 1
      label("more").disabled = qty >= 12
    }
    if (k === "recipe") {
      out.textContent = qty + " ×"
      all("label span").forEach(
        (el, i) => (el.textContent = qty * [100, 30, 15][i] + " g · " + el.textContent.split(" · ").pop()),
      )
    }
    if (k === "basket") out.textContent = "$" + qty * 98
    if (k === "split")
      out.textContent =
        input.value !== "" && input.validity.valid
          ? total((+input.value * (1 + [0, 0.1, 0.15, 0.2][choice])) / qty)
          : t("Check bill", "Revisa la cuenta")
    if (k === "variant") out.textContent = "EU " + (38 + choice) + "　·　$120"
    if (k === "matrix")
      all("output").forEach(
        (el, i) =>
          (el.textContent = [
            ["AAC", "18 h", "154 g"],
            ["Hi-Fi", "32 h", "210 g"],
            ["Studio", "48 h", "258 g"],
          ][choice][i]),
      )
    if (k === "budget") {
      let units = 0
      all(".dw-hist i").forEach((el, i) => {
        const active = i < +input.value
        if (active) units += +el.dataset.units
        el.style.opacity = active ? 1 : 0.2
      })
      out.textContent = "$" + 20 * +input.value
      q("small").textContent = units + t(" results", " resultados")
    }
    if (k === "crop") {
      const img = q("img")
      img.style.objectPosition = "50% " + input.value + "%"
      img.style.aspectRatio = ["1/1", "4/3", "16/9"][choice]
      out.textContent = input.value + "%"
      if (label("css")) label("css").textContent = t("Copy CSS", "Copiar CSS")
    }
    if (k === "read") {
      const [ink, paper] = all("input").map((i) => i.value)
      const light = (color) =>
        color
          .slice(1)
          .match(/../g)
          .reduce((sum, byte, i) => {
            const channel = parseInt(byte, 16) / 255
            return (
              sum +
              [0.2126, 0.7152, 0.0722][i] *
                (channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4)
            )
          }, 0.05)
      const a = light(ink),
        b = light(paper),
        ratio = Math.max(a, b) / Math.min(a, b)
      q("b").style.color = ink
      q("b").style.background = paper
      out.textContent = ratio.toFixed(2) + "∶1"
      q("small").textContent = ratio >= 7 ? "AAA" : ratio >= 4.5 ? "AA" : t("Low", "Bajo")
    }
    if (k === "zone") {
      const date = new Date()
      date.setUTCHours(+input.value, 0, 0, 0)
      all(".dw-cities b").forEach(
        (v, i) =>
          (v.textContent = new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            hourCycle: "h23",
            timeZone: ["America/New_York", "Europe/Madrid", "Asia/Tokyo"][i],
          }).format(date)),
      )
      out.textContent = date.toISOString().slice(11, 16)
    }
    if (k === "page") {
      const names = t(
        "Light,Space,Texture,Form,Color,Type,Scale,Contrast,Depth,Tone,Weight,Grid",
        "Luz,Espacio,Textura,Forma,Color,Letra,Escala,Contraste,Fondo,Tono,Peso,Rejilla",
      ).split(",")
      all(".dw-shelf div").forEach((v, i) => {
        const n = choice * 3 + i
        v.firstChild.textContent = String(n + 1).padStart(2, "0")
        v.lastChild.textContent = names[n]
      })
      out.textContent = choice + 1 + " / 4"
    }
  }
  let offset = 0,
    from = 3,
    to = 7
  const day = (i) => {
    const d = new Date()
    d.setHours(12, 0, 0, 0)
    d.setDate(d.getDate() + i)
    return d
  }
  const dateLabel = (i) => day(i).toLocaleDateString(root.lang, { month: "short", day: "numeric" })
  const dates = () => {
    label("prev").disabled = offset <= 0
    label("next").disabled = offset >= 350
    q(".dw-row b").textContent = dateLabel(offset) + " - " + dateLabel(offset + 13)
    all(".dw-dates button").forEach((b, i) => {
      const n = offset + i
      b.textContent = day(n).getDate()
      b.setAttribute("aria-label", dateLabel(n))
      push(b, n === from || n === to || (n > from && n < to))
      b.classList.toggle("edge", n === from || n === to)
    })
    out.textContent =
      dateLabel(from) +
      (to === null
        ? t(" · Select end", " · Elige salida")
        : " → " +
          dateLabel(to) +
          " · " +
          (to - from) +
          (to - from === 1 ? t(" night", " noche") : t(" nights", " noches")))
  }
  const tags = () => {
    const n = all('[data-act="tag"]').length
    label("add").disabled = n >= 5
    input.disabled = n >= 5
    out.textContent = n + " / 5"
  }
  const addTag = () => {
    const v = input.value.trim().slice(0, 14),
      list = all('[data-act="tag"]')
    if (!v || list.length >= 5 || list.some((el) => el.textContent.toLowerCase() === v.toLowerCase() + " ×"))
      return
    const next = document.createElement("button")
    next.type = "button"
    next.textContent = v + " ×"
    next.dataset.act = "tag"
    q(".dw-tags").append(next)
    input.value = ""
    tags()
    if (!input.disabled) input.focus()
  }
  let acc = null,
    op = "",
    fresh = true
  const keypress = (v) => {
    if (v === "AC") {
      acc = null
      fresh = true
      op = ""
      out.textContent = "0"
      return
    }
    if (/[0-9.]/.test(v)) {
      let n = fresh ? "0" : out.textContent
      fresh = false
      if (n.length > 8 || (v === "." && n.includes("."))) return
      out.textContent = n === "0" && v !== "." ? v : n + v
      return
    }
    if (!fresh || acc === null) {
      const a = +out.textContent
      acc = op === "+" ? acc + a : op === "−" ? acc - a : op === "×" ? acc * a : op === "÷" ? acc / a : a
      if (!Number.isFinite(acc)) {
        keypress("AC")
        out.textContent = "Error"
        return
      }
      out.textContent = String(+acc.toPrecision(8))
    }
    fresh = true
    op = v === "=" ? "" : v
    if (!op) acc = null
  }
  const crumb = [t("Home", "Inicio"), t("Work", "Obras"), t("Print", "Papel")]
  const folders = [t("Art", "Arte"), t("Books", "Libros"), t("Covers", "Tapas")]
  let depth = 2
  button("click", async (e) => {
    const el = e.target.closest("button")
    if (!el || el.disabled) return
    const action = el.dataset.act,
      i = +action
    if (action === "more" || action === "less") {
      qty = Math.max(1, Math.min(12, qty + (action === "more" ? 1 : -1)))
      redraw()
    }
    if (el.closest(".dw-choices")) {
      choice = i
      redraw()
    }
    if (k === "seats") {
      push(el, el.getAttribute("aria-pressed") !== "true")
      const n = all('[aria-pressed="true"]').length
      out.textContent = n + "　/　$" + n * 18
    }
    if (k === "stay") {
      if (action === "prev" || action === "next") offset += action === "prev" ? -7 : 7
      else if (to !== null || offset + i <= from) {
        from = offset + i
        to = null
      } else to = offset + i
      dates()
    }
    if (k === "variant" && action.startsWith("c")) {
      all(".dw-colors button").forEach((v) => push(v, v === el))
      q("b").textContent = el.getAttribute("aria-label")
      box.style.setProperty("--shoe", ["0deg", "218deg", "89deg"][+action[1]])
    }
    if (k === "voucher") {
      const active = input.value.trim().toUpperCase() === "DIVINO"
      out.textContent = active ? "✓　$40" : t("Try DIVINO", "Usa DIVINO")
      box.classList.toggle("claimed", active)
    }
    if (k === "crop" && action === "css") {
      const snippet =
        "aspect-ratio:" +
        q("img").style.aspectRatio +
        ";object-fit:cover;object-position:50% " +
        input.value +
        "%;"
      try {
        await navigator.clipboard.writeText(snippet)
        el.textContent = t("Copied ✓", "Copiado ✓")
      } catch {
        el.textContent = t("Select CSS", "Elige CSS")
        const text = document.createElement("textarea")
        text.readOnly = true
        text.value = snippet
        text.setAttribute("aria-label", "CSS")
        el.replaceWith(text)
        text.focus()
        text.select()
        text.addEventListener(
          "blur",
          () => {
            text.replaceWith(el)
            el.textContent = t("Copy CSS", "Copiar CSS")
          },
          { once: true },
        )
      }
    }
    if (k === "tags") {
      if (action === "tag") {
        el.remove()
        tags()
      } else addTag()
    }
    if (k === "consent") {
      out.textContent = "✓ " + all("input:checked").length + " / 3"
      el.textContent = t("Saved here", "Guardado aquí")
    }
    if (k === "crumb") {
      if (action.startsWith("folder")) {
        const next = el.querySelector("span").textContent
        if (depth === 2) {
          depth = 1
          crumb[1] = next
        } else {
          depth++
          crumb[depth] = next
        }
      } else depth = i
      all("nav button").forEach((v, j) => {
        v.textContent = crumb[j]
        v.hidden = j > depth
        v.setAttribute("aria-current", j === depth ? "page" : "false")
      })
      all("nav i").forEach((v, j) => (v.hidden = j >= depth))
      all(".dw-row button span").forEach(
        (v, j) =>
          (v.textContent = [
            [t("Work", "Obras"), t("Play", "Ocio"), t("Ideas", "Ideas")],
            [t("Print", "Papel"), "Web", "Film"],
            folders,
          ][depth][j]),
      )
    }
    if (k === "sort") {
      const header = el.parentElement,
        up = header.getAttribute("aria-sort") !== "ascending"
      all("th").forEach((th) => {
        th.removeAttribute("aria-sort")
        th.querySelector("span").textContent = " ↕"
      })
      header.setAttribute("aria-sort", up ? "ascending" : "descending")
      el.querySelector("span").textContent = up ? " ↑" : " ↓"
      const cell = (tr) => tr.cells[i].textContent
      all("tbody tr")
        .sort((a, b) => (up ? 1 : -1) * cell(a).localeCompare(cell(b), root.lang, { numeric: true }))
        .forEach((tr) => q("tbody").append(tr))
    }
    if (k === "poll") {
      const cancel = el.getAttribute("aria-pressed") === "true",
        n = cancel ? 25 : 26
      all("button").forEach((b, j) => {
        push(b, !cancel && b === el)
        const share = (([8, 12, 5][j] + (!cancel && b === el ? 1 : 0)) * 100) / n
        b.style.setProperty("--share", share + "%")
        b.querySelector("span").textContent = Math.round(share) + "%"
      })
      out.textContent = n + t(" votes", " votos")
    }
    if (k === "ring") {
      all("button").forEach((b) => push(b, b === el))
      out.textContent = [52, 31, 17][i] + "%"
      out.style.color = ["#97fedb", "#d0b2ff", "#ffc585"][i]
    }
    if (k === "keys") keypress(el.textContent)
  })
  button("input", () => {
    redraw()
    if (k === "consent") {
      out.textContent = t("Unsaved", "Sin guardar")
      label("accept").textContent = t("Save choices", "Guardar selección")
    }
    if (k === "voucher") {
      box.classList.remove("claimed")
      out.textContent = "Total　$50"
    }
  })
  button("keydown", (e) => {
    if (k === "tags" && e.target === input && e.key === "Enter" && !e.isComposing) {
      e.preventDefault()
      addTag()
    }
    if (k === "voucher" && e.key === "Enter" && e.target === input) {
      e.preventDefault()
      label("claim").click()
    }
  })
  redraw()
  if (k === "stay") dates()
  return () => ctrl.abort()
}
