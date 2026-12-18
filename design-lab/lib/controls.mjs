import { fieldNames } from "./collection.mjs"
import { sky } from "./stories.mjs"
export function control(k, t, path) {
  if (fieldNames.includes(k)) return sky(k)
  const btn = (label, attr = "", html) =>
    `<button ${attr} aria-label="${t(label)}">${html || t(label)}</button>`
  const choices = (arr, attr) => arr.map((v, i) => btn(v, "data-" + attr + '="' + i + '"')).join("")
  switch (k) {
    case "tilt":
      return `<button class="pass" aria-pressed="false"><span><b>❋　DIVINO</b><i>◒</i></span><strong>${t("All access|Pase total")}</strong><span><small>DV · 0035</small><small>${t("Flip|Girar")} ↗</small></span></button>`
    case "gauge":
      return `<div class="meter"><div><i></i><b>62%</b></div><input type="range" aria-label="${t("Fill|Nivel")}" value="62" min="0" max="100"></div>`
    case "spring":
      return `<button role="switch" aria-checked="false" aria-label="${t("Night mode|Modo nocturno")}"><i></i><b></b></button>`
    case "pin":
      return `<div class="hot"><img src="${path}art/headphones.webp" alt="${t("Headphones|Auriculares")}">${["Memory foam|Espuma viscoelástica", "Soft headband|Diadema suave", "40 mm driver|Transductor de 40 mm"].map((v, i) => btn(v, `data-hot="${i}" aria-pressed="${i === 0}"`, "+")).join("")}<output>${t("Memory foam|Espuma viscoelástica")}</output></div>`
    case "palette":
      return `<div class="g-ramp"><div>${["#4a38fa", "#fc51ac", "#ffa65b"].map((v, i) => `<label style="background:${v}"><input type="color" aria-label="${t("Color")} ${i + 1}" value="${v}"><span>${v}</span></label>`).join("")}</div>${btn("⧉　Copy CSS|⧉　Copiar CSS")}</div>`
    case "spot":
      return `<div class="g-search"><label>⌕ <input type="search" aria-label="${t("Search|Buscar")}" placeholder="${t("Find an action|Buscar acción")}"></label><div>${choices(["✦　New project|✦　Nuevo proyecto", "⧉　Duplicate|⧉　Duplicar", "↓　Export|↓　Exportar"], "pick")}</div><output hidden></output></div>`
    case "rank":
      return `<div class="g-rank">${[1, 2, 3, 4, 5].map((i) => btn(i + " / 5", `data-rank="${i}" aria-pressed="${i <= 4}"`, "★")).join("")}<output>4 / 5</output></div>`
    case "drop":
      return `<label class="g-drop"><input type="file" accept="image/png,image/jpeg,image/webp,image/gif"><span>↑</span><img hidden alt=""><output>${t("Drop a photo or browse|Suelta una foto o elige una")}</output><small>${t("Local preview only|Solo vista previa local")}</small></label>`
    case "digits":
      return `<label class="g-digits"><b>${t("Try four digits|Prueba cuatro dígitos")}</b><div>${[0, 1, 2, 3].map((v, i) => "<i>" + (i < 2 ? i + 2 : "") + "</i>").join("")}</div><input aria-label="${t("Sample digits|Dígitos de prueba")}" type="text" inputmode="numeric" maxlength="4" autocomplete="off" value="23"><output>2 / 4</output></label>`
    case "branch":
      return `<div class="g-files"><details open><summary>Divino</summary><details open><summary>assets</summary><span>◈　iris.svg</span><span>◈　prism.webp</span></details><details><summary>src</summary><span>◇　index.js</span></details></details></div>`
    case "inbox":
      return `<div class="g-mail"><h3>${t("Updates|Novedades")} <output>3</output></h3>${["Mara · +1", "Nico · ✓", "Yuna · ★"].map((v, i) => `<div><i>${v[0]}</i>${v}${btn("Dismiss|Descartar", "", "×")}</div>`).join("")}${btn("Restore|Restaurar", "hidden")}</div>`
    case "timer":
      return `<div class="g-clock">${btn("Start or pause|Iniciar o pausar", 'aria-pressed="false"', "<b>05:00</b><small>▶</small>")}${btn("Reset|Reiniciar", "", "↻")}</div>`
    case "writer":
      return `<div class="g-note"><textarea maxlength="60" aria-label="${t("Caption|Descripción")}">${t("Make it memorable.|Hazlo memorable.")}</textarea><output>${t("Make it memorable.|Hazlo memorable.").length} / 60</output></div>`
    case "menu":
      return `<div class="g-wheel">${["Message|Mensaje", "Favorite|Favorito", "Edit|Editar", "Add|Añadir", "Photo|Foto"].map((v, i) => btn(v, `data-wheel="${i}" style="--i:${i}"`, ["✉", "♥", "✎", "＋", "◩"][i])).join("")}${btn("Menu|Menú", 'aria-expanded="true" class="hub"', "×")}<output></output></div>`
    case "calc":
      return `<div class="g-estimate"><span>${t("Project estimate|Presupuesto")}</span><b>$1,800</b><label>${t("Pages|Páginas")} <output>4</output><input type="range" min="1" max="12" value="4"></label><label><input type="checkbox">　${t("Motion|Animación")} +$500</label></div>`
    case "drawer":
      return `<div class="g-drawer"><span>${t("Work|Obras")}</span>${btn("Menu|Menú", 'aria-expanded="true"', "☰")}<nav>${choices(["Work|Obras", "Studio|Estudio", "Contact|Contacto"], "jump")}</nav></div>`
  }
}

export function operate(root, prism, o) {
  const key = root.dataset.piece,
    q = (v) => root.querySelector(v),
    all = (v) => [...root.querySelectorAll(v)],
    ctrl = new AbortController(),
    t = (a, b) => (root.lang === "es" ? b : a)
  const on = (el, event, fn) => el?.addEventListener(event, fn, { signal: ctrl.signal })
  const output = (text) => (q("output").textContent = text),
    bind = (name, f) => on(root, name, f)
  const input = q("input,textarea"),
    button = q("button")
  const motion = !o.lite && !matchMedia("(prefers-reduced-motion:reduce)").matches
  let timer, url
  if (key === "tilt") {
    if (motion) {
      on(button, "pointermove", (e) => {
        const b = button.getBoundingClientRect()
        button.style.setProperty("--x", (e.clientX - b.left) / b.width - 0.5)
        button.style.setProperty("--y", (e.clientY - b.top) / b.height - 0.5)
      })
      on(button, "pointerleave", () => {
        button.style.setProperty("--x", 0)
        button.style.setProperty("--y", 0)
      })
    }
    on(button, "click", () => {
      const back = button.getAttribute("aria-pressed") === "false"
      button.setAttribute("aria-pressed", String(back))
      q("strong").textContent = back ? "0035  •  0928" : t("All access", "Pase total")
      if (motion) button.animate([{ rotate: "y 80deg" }, { rotate: "y 0deg" }], { duration: 330 })
    })
  }
  if (key === "gauge")
    on(input, "input", () => {
      q("b").textContent = input.value + "%"
      root.style.setProperty("--water", input.value + "%")
    })
  if (key === "spring")
    on(button, "click", () =>
      button.setAttribute("aria-checked", String(button.getAttribute("aria-checked") === "false")),
    )
  if (key === "pin")
    bind("click", (e) => {
      const b = e.target.closest("button")
      if (!b) return
      all("button").forEach((el) => el.setAttribute("aria-pressed", String(b === el)))
      output(b.getAttribute("aria-label"))
    })
  if (key === "palette") {
    const gradient = () =>
      "linear-gradient(120deg, " +
      all("input")
        .map((a) => a.value)
        .join(", ") +
      ")"
    bind("input", (e) => {
      e.target.parentElement.style.background = e.target.value
      e.target.nextElementSibling.textContent = e.target.value
      q(".d-inside").style.background = gradient()
    })
    on(button, "click", async () => {
      try {
        await navigator.clipboard.writeText("background: " + gradient() + ";")
        button.textContent = t("Copied ✓", "Copiado ✓")
      } catch {
        button.textContent = gradient()
      }
      clearTimeout(timer)
      timer = setTimeout(() => (button.textContent = button.getAttribute("aria-label")), 1800)
    })
  }
  if (key === "spot") {
    const opts = all("button")
    let index = 0
    const show = () => {
      const shown = opts.filter((v) => !v.hidden)
      if (!shown.length) {
        output(t("No matches", "Sin resultados"))
        q("output").hidden = false
        return
      }
      index = (index + shown.length) % shown.length
      shown.forEach((v, i) => v.setAttribute("aria-pressed", String(i === index)))
    }
    on(input, "input", () => {
      q("output").hidden = true
      opts.forEach((b) => (b.hidden = !b.textContent.toLowerCase().includes(input.value.toLowerCase())))
      index = 0
      show()
    })
    on(input, "keydown", (e) => {
      if (["ArrowUp", "ArrowDown", "Enter"].includes(e.key)) {
        e.preventDefault()
        if (e.key === "Enter") return opts.filter((v) => !v.hidden)[index]?.click()
        index += e.key === "ArrowDown" ? 1 : -1
        show()
      }
    })
    opts.forEach((b) =>
      on(b, "click", () => {
        input.value = ""
        opts.forEach((v) => (v.hidden = true))
        output("✓ " + b.textContent)
        q("output").hidden = false
        input.focus()
      }),
    )
    show()
  }
  if (key === "rank") {
    let rating = 4
    const show = (n) => {
      all("button").forEach((el, i) => el.setAttribute("aria-pressed", String(i < n)))
      output(n + " / 5")
    }
    all("button").forEach((b, i) => {
      on(b, "pointerenter", () => show(i + 1))
      on(b, "click", () => {
        rating = i + 1
        show(rating)
      })
    })
    on(root, "pointerleave", () => show(rating))
  }
  if (key === "drop") {
    const img = q("img")
    function preview(f) {
      if (!f) return
      if (!["image/png", "image/webp", "image/jpeg", "image/gif"].includes(f.type) || f.size > 10000000) {
        output(t("Choose an image under 10 MB", "Elige una imagen de menos de 10 MB"))
        return
      }
      if (url) URL.revokeObjectURL(url)
      url = URL.createObjectURL(f)
      img.src = url
      img.hidden = false
      q("span").hidden = true
      output(f.name)
    }
    on(input, "change", () => preview(input.files[0]))
    bind("dragover", (e) => e.preventDefault())
    bind("drop", (e) => {
      e.preventDefault()
      preview(e.dataTransfer.files[0])
    })
  }
  if (key === "digits")
    on(input, "input", () => {
      input.value = input.value.replace(/\D/g, "").slice(0, 4)
      all("i").forEach((v, i) => (v.textContent = input.value[i] || ""))
      output(input.value.length === 4 ? "✓" : input.value.length + " / 4")
    })
  if (key === "inbox") {
    const items = all(".g-mail>div")
    const update = () => {
      const n = items.filter((v) => !v.hidden).length
      output(n)
      q(".g-mail>button").hidden = n === 3
    }
    items.forEach((v) =>
      on(v.querySelector("button"), "click", () => {
        v.hidden = true
        update()
      }),
    )
    on(q(".g-mail>button"), "click", () => {
      items.forEach((v) => (v.hidden = false))
      update()
    })
  }
  if (key === "timer") {
    let left = 300,
      end
    const paint = () => {
      q("b").textContent =
        String(Math.floor(left / 60)).padStart(2, "0") + ":" + String(left % 60).padStart(2, "0")
      q("small").textContent = timer ? "Ⅱ" : "▶"
      root.style.setProperty("--arc", (left / 300) * 360 + "deg")
      button.setAttribute("aria-pressed", String(!!timer))
    }
    function pause() {
      clearInterval(timer)
      timer = null
      paint()
    }
    on(button, "click", () => {
      if (timer) return pause()
      if (left === 0) left = 300
      end = Date.now() + left * 1000
      timer = setInterval(() => {
        left = Math.max(0, Math.ceil((end - Date.now()) / 1000))
        if (!left) pause()
        else paint()
      }, 200)
      paint()
    })
    on(all("button")[1], "click", () => {
      left = 300
      pause()
    })
  }
  if (key === "writer")
    on(input, "input", () => {
      output(input.value.length + " / 60")
      q("output").style.color = input.value.length >= 54 ? "#d44425" : ""
    })
  if (key === "menu") {
    const hub = q(".hub"),
      toggle = (open) => {
        hub.setAttribute("aria-expanded", String(open))
        all("[data-wheel]").forEach((v) => {
          v.tabIndex = open ? 0 : -1
          v.disabled = !open
        })
        hub.textContent = open ? "×" : "+"
      }
    on(hub, "click", () => {
      toggle(hub.getAttribute("aria-expanded") !== "true")
      output("")
    })
    all("[data-wheel]").forEach((b) =>
      on(b, "click", () => {
        output(b.getAttribute("aria-label"))
        toggle(false)
        hub.focus()
      }),
    )
  }
  if (key === "calc")
    bind("input", () => {
      const count = +input.value
      output(count)
      q("b").textContent =
        "$" + (450 * count + (q("[type=checkbox]").checked ? 500 : 0)).toLocaleString("en-US")
    })
  if (key === "drawer") {
    const toggle = (open) => {
      button.setAttribute("aria-expanded", String(open))
      q("nav").inert = !open
    }
    on(button, "click", () => toggle(button.getAttribute("aria-expanded") !== "true"))
    all("[data-jump]").forEach((v) =>
      on(v, "click", () => {
        q("span").textContent = v.textContent
        toggle(false)
        button.focus()
      }),
    )
  }
  return () => {
    ctrl.abort()
    clearInterval(timer)
    if (url) URL.revokeObjectURL(url)
  }
}
