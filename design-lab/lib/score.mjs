// A single source for the live instrument, exported HTML, and MCP-rendered pages.
export function scoreMarkup(d, t) {
  const names = t("Opal,Aurora,Ember|Ópalo,Aurora,Brasa").split(",")
  const note = t("Step|Paso")
  const track = String(d.pattern ?? 15340232).padStart(8, "0")
  const field = (k, label, min, max, step, value) =>
    `<label>${t(label)}<output>${value}</output><input type="range" data-mix="${k}" min="${min}" max="${max}" step="${step}" value="${value}"></label>`
  const tones = ["C", "D", "E", "G", "A"]
  const transport = `<button class="d-btn pf-play" data-apply aria-pressed="false">▶　${t("Play loop|Reproducir")}</button>`
  const hero = `<div class="pf-scope"><button data-listen aria-label="${t("Play loop|Reproducir")}" aria-pressed="false"><b>▶</b><span>${Array.from({ length: 32 }, (_, i) => `<i style="--v:${10 + Math.round((Math.sin(i * 0.43) ** 2 * 0.62 + Math.cos(i * 0.14) ** 2 * 0.38) * 83)}%;--i:${i}"></i>`).join("")}</span><small>${d.bpm ?? 96} BPM</small></button></div>`
  const body = `<div class="pf-console"><canvas class="pf-river"></canvas>
 <div class="pf-line">${transport}<span class="pf-read">●　${t("8 steps|8 pasos")}　/　C</span></div>
 <div class="pf-scenes">${names.map((n, i) => `<button data-preset="${i}" aria-pressed="${i === (d.voice ?? 0)}"><i></i>${n}<small>${t(["Glass keys|Teclas de cristal", "Warm pad|Cuerdas suaves", "Soft pluck|Pulsos cortos"][i])}</small></button>`).join("")}</div>
 <div class="pf-board">
 <div class="pf-line"><b>${t("Tap a note to edit the melody.|Toca una nota para editar la melodía.")}</b><button data-empty>${t("Clear|Limpiar")}</button></div>
 <div class="pf-notes" role="group" aria-label="${t("Sequencer|Secuenciador")}">${[5, 4, 3, 2, 1].map((n) => `<span>${tones[n - 1]}</span>${Array.from(track, (v, i) => `<button data-step="${i}" data-note="${n}" aria-label="${note} ${i + 1}, ${tones[n - 1]}" aria-pressed="${+v === n}" style="--i:${i}"></button>`).join("")}`).join("")}<span></span>${Array.from(track, (_, i) => `<small>0${i + 1}</small>`).join("")}</div>
 <div class="pf-line"><button data-dice>⤨　${t("Improvise|Improvisar")}</button><button data-wave>↓ WAV</button></div></div>
 <div class="pf-faders">${field("bpm", "Tempo · BPM|Ritmo · BPM", 60, 155, 1, d.bpm ?? 96)}${field("hue", "Spectrum|Espectro", 0, 360, 1, d.hue)}${field("speed", "Drift|Flujo", 0, 2, 0.05, d.speed)}${field("fold", "Depth|Profundidad", 0, 2, 0.05, d.fold)}</div>
 <input type="hidden" data-mix="pattern" value="${track}"><input type="hidden" data-mix="voice" value="${d.voice ?? 0}">
 <p>${t("Play the loop, then draw a new phrase. Tap a lit note again for a rest. WAV captures four bars with the final notes ringing out.|Reproduce el bucle y dibuja una nueva frase. Toca de nuevo una nota activa para silenciarla. El WAV captura cuatro compases y la cola de las notas.")}</p></div>`
  return { body, hero }
}
export function playScore(root, prism, settings) {
  const q = (s) => root.querySelector(s),
    all = (s) => [...root.querySelectorAll(s)],
    t = (a, b) => (root.lang === "es" ? b : a)
  const light = prism(q("canvas"), settings)
  if (!q(".pf-console")) return light
  const river = prism(q(".pf-river"), settings)
  const send = (patch) => {
    light.update(patch)
    river.update(patch)
  }
  const events = new AbortController(),
    on = (el, name, cb) => el.addEventListener(name, cb, { signal: events.signal })
  const ctl = (k) => q('[data-mix="' + k + '"]')
  const notes = () => ctl("pattern").value.padStart(8, "0").split("").map(Number)
  const scenes = [
    [0, 96, 1, 1, 15340232],
    [143, 72, 0.55, 1.45, 40532014],
    [302, 122, 1.5, 0.85, 13145230],
  ]
  const motion = () => !settings.lite && !matchMedia("(prefers-reduced-motion:reduce)").matches
  const say = (str) => (q(".d-result").textContent = str)
  let ctx,
    master,
    timeout,
    next,
    step = 0,
    pulses = new Set(),
    epoch = 0
  const bpm = () => +ctl("bpm").value
  function update() {
    const pattern = notes()
    all("[data-step]").forEach((b) =>
      b.setAttribute("aria-pressed", String(pattern[+b.dataset.step] === +b.dataset.note)),
    )
    all("[data-preset]").forEach((b) =>
      b.setAttribute("aria-pressed", String(+ctl("voice").value === +b.dataset.preset)),
    )
    q(".pf-scope small").textContent = bpm() + " BPM"
    all(".pf-faders input").forEach((input) => (input.previousElementSibling.textContent = input.value))
    root.style.setProperty("--hue", ctl("hue").value + "deg")
    send({ hue: +ctl("hue").value, fold: +ctl("fold").value, speed: +ctl("speed").value })
  }
  function patch(changes) {
    for (const [key, value] of Object.entries(changes)) {
      ctl(key).value = String(value)
      ctl(key).dispatchEvent(new Event("input", { bubbles: true }))
    }
    update()
  }
  // Voices share a pentatonic scale. The same envelopes are used by the offline renderer.
  function hit(context, destination, pitch, voice, when, seconds, beat) {
    const hz = [0, 261.626, 293.665, 329.628, 391.995, 440][pitch]
    const tone = (freq, level, attack, duration, shape, offset = 0) => {
      const osc = context.createOscillator(),
        g = context.createGain(),
        a = when + offset
      osc.type = shape
      osc.frequency.value = freq
      g.gain.setValueAtTime(0, a)
      g.gain.linearRampToValueAtTime(level, a + attack)
      g.gain.exponentialRampToValueAtTime(0.00005, a + duration)
      osc.connect(g).connect(destination)
      osc.start(a)
      osc.stop(a + duration + 0.01)
    }
    if (!pitch) return
    const warm = voice === 1,
      pluck = voice === 2,
      len = warm ? 2.8 : pluck ? 0.62 : 1.48
    tone(hz, 0.17, warm ? 0.18 : 0.012, len, warm ? "triangle" : "sine")
    tone(hz * 2.003, 0.052, 0.008, len * 0.65, "sine")
    tone(hz * (warm ? 1.498 : 3.002), 0.03, 0.012, len * 0.73, "sine")
    tone(hz, 0.041, 0.02, len * 0.57, "sine", seconds * 1.5)
    if (beat % 4 === 0) tone(hz * 0.5, 0.105, 0.028, len, "sine")
  }
  function playback(isOn) {
    q("[data-listen] b").textContent = isOn ? "Ⅱ" : "▶"
    q("[data-listen]").setAttribute("aria-label", isOn ? t("Pause", "Pausa") : t("Play loop", "Reproducir"))
    q("[data-apply]").textContent = isOn ? t("Ⅱ　Pause", "Ⅱ　Pausa") : t("▶　Play loop", "▶　Reproducir")
    for (const el of all("[data-apply],[data-listen]")) el.setAttribute("aria-pressed", String(isOn))
    root.classList.toggle("pf-on", isOn)
  }
  function stop() {
    ++epoch
    clearTimeout(timeout)
    for (const id of pulses) clearTimeout(id)
    pulses.clear()
    if (ctx) {
      const old = ctx
      master.gain.cancelScheduledValues(old.currentTime)
      master.gain.setTargetAtTime(0.00001, old.currentTime, 0.012)
      setTimeout(() => old.close().catch(() => {}), 90)
      ctx = null
    }
    playback(false)
    all(".pf-current").forEach((b) => b.classList.remove("pf-current"))
  }
  function tick() {
    if (!ctx) return
    if (next < ctx.currentTime - 0.2) next = ctx.currentTime + 0.02
    while (next < ctx.currentTime + 0.12) {
      const i = step,
        n = notes()[i],
        sec = 30 / bpm()
      hit(ctx, master, n, +ctl("voice").value, next, sec, i)
      const job = setTimeout(
        () => {
          pulses.delete(job)
          all("[data-step]").forEach((b) => b.classList.toggle("pf-current", +b.dataset.step === i))
          if (n && motion()) send({ pulse: n / 5 })
        },
        Math.max(0, (next - ctx.currentTime) * 1000),
      )
      pulses.add(job)
      step = (step + 1) % 8
      next += sec
    }
    timeout = setTimeout(tick, 36)
  }
  async function start() {
    if (ctx) {
      stop()
      return
    }
    const token = ++epoch
    try {
      ctx = new AudioContext()
      master = ctx.createGain()
      master.gain.value = 0.6
      master.connect(ctx.destination)
      await ctx.resume()
      if (token !== epoch) return
      playback(true)
      next = ctx.currentTime + 0.05
      step = 0
      tick()
    } catch {
      stop()
      say(t("Audio is unavailable here.", "El audio no está disponible aquí."))
    }
  }
  async function wav(button) {
    button.disabled = true
    button.textContent = "…"
    try {
      const rate = 44100,
        sec = 30 / bpm(),
        pattern = notes(),
        voice = +ctl("voice").value
      const offline = new OfflineAudioContext(1, Math.ceil(rate * (32 * sec + 3)), rate)
      const gain = offline.createGain()
      gain.gain.value = 0.6
      gain.connect(offline.destination)
      for (let i = 0; i < 32; i++) hit(offline, gain, pattern[i % 8], voice, i * sec, sec, i)
      const data = (await offline.startRendering()).getChannelData(0)
      if (events.signal.aborted) return
      const arr = new ArrayBuffer(44 + data.length * 2),
        view = new DataView(arr)
      const label = (i, s) => [...s].forEach((v, j) => view.setUint8(i + j, v.charCodeAt(0)))
      label(0, "RIFF")
      label(8, "WAVEfmt ")
      label(36, "data")
      for (const [i, v] of [
        [4, arr.byteLength - 8],
        [16, 16],
        [24, rate],
        [28, rate * 2],
        [40, arr.byteLength - 44],
      ])
        view.setUint32(i, v, true)
      for (const [i, v] of [
        [20, 1],
        [22, 1],
        [32, 2],
        [34, 16],
      ])
        view.setUint16(i, v, true)
      data.forEach((v, i) => view.setInt16(44 + i * 2, Math.max(-1, Math.min(1, v)) * 32767, true))
      const a = document.createElement("a")
      a.download = "Prism Flow.wav"
      a.href = URL.createObjectURL(new Blob([arr], { type: "audio/wav" }))
      a.click()
      setTimeout(() => URL.revokeObjectURL(a.href), 4000)
    } catch {
      say(t("Audio export is unavailable here.", "No se pudo exportar el audio."))
    } finally {
      button.disabled = false
      button.textContent = "↓ WAV"
    }
  }
  on(root, "click", (e) => {
    const el = e.target.closest("button")
    if (!el) return
    const v = el.dataset
    if ("go" in v || "top" in v) {
      const target = q("go" in v ? "section" : ".d-hero")
      const container = root.closest(".dv-window")
      if (container && container.scrollHeight>container.clientHeight)
        container.scrollTo({
          top: container.scrollTop + target.getBoundingClientRect().top - container.getBoundingClientRect().top,
          behavior: motion() ? "smooth" : "instant",
        })
      else target.scrollIntoView({ block: "start", behavior: motion() ? "smooth" : "instant" })
      if ("go" in v) q("section").focus({ preventScroll: true })
    }
    if ("apply" in v || "listen" in v) start()
    if ("wave" in v) wav(el)
    if ("empty" in v) patch({ pattern: 0 })
    if ("dice" in v)
      patch({
        pattern: Array.from(
          { length: 8 },
          (_, i) => Math.floor(Math.random() * 5) + (i % 2 === 0 ? 1 : 0),
        ).join(""),
      })
    if ("step" in v) {
      const arr = notes(),
        i = +v.step
      arr[i] = arr[i] === +v.note ? 0 : +v.note
      patch({ pattern: arr.join("") })
    }
    if ("preset" in v) {
      const [hue, tempo, speed, fold, pattern] = scenes[+v.preset]
      patch({ hue, bpm: tempo, speed, fold, pattern, voice: +v.preset })
    }
  })
  if (settings.action === "magnet" && motion()) {
    const hero = q(".d-hero"),
      button = q(".d-lead button")
    on(hero, "pointermove", (e) => {
      const r = button.getBoundingClientRect(),
        x = e.clientX - r.left - r.width / 2,
        y = e.clientY - r.top - r.height / 2
      button.style.translate = Math.hypot(x, y) < r.width ? x * 0.17 + "px " + y * 0.22 + "px" : ""
    })
    on(hero, "pointerleave", () => (button.style.translate = ""))
  }
  on(root, "input", update)
  on(document, "visibilitychange", () => {
    if (document.hidden) stop()
  })
  update()
  return () => {
    events.abort()
    stop()
    light()
    river()
  }
}

export const scoreCSS = `
.ds-prism{background:var(--paper);--soft:color-mix(in srgb,var(--ink-d) 14%, transparent)}
.ds-prism .d-hero{background:radial-gradient(ellipse at 74% 39%,#422477,transparent 67%),radial-gradient(ellipse at 68% 113%,#fe2e9c50,transparent 50%)}
.ds-prism .d-stars{background:radial-gradient(1.5px 1.5px at 25% 19%,#fff,transparent) 0 0/149px 109px,radial-gradient(1px 1px at 14% 82%,#ffe7feaa,transparent) 0 0/47px 39px,linear-gradient(90deg,var(--paper),transparent 63%)}
.ds-prism .d-top b{display:flex;align-items:center;gap:.5em}
.ds-prism .d-top b:before{content:"";display:block;width:1em;aspect-ratio:1;clip-path:polygon(50% 0,100% 100%,0 100%);background:linear-gradient(115deg,#3d64fe,#68edff,#fa6aff,#ffb795)}
.ds-prism .d-lead h1{font-weight:560;line-height:.94;letter-spacing:-.065em}
.ds-prism .d-lead button{box-shadow:0 0 2em #9a65fe66,inset 0 1px #fff;backdrop-filter:blur(10px)}
.pf-scope{position:absolute;right:5%;bottom:7%;isolation:isolate}
.pf-scope button{display:flex;align-items:center;gap:1em;font-size:1.65cqw;padding:.65em .95em .65em .58em;border-radius:3em;background:#170c35ac;border:.09em solid #ffffff42;color:white;backdrop-filter:blur(20px);box-shadow:0 .9em 2em #0b001d55,inset 0 1px #ffffff22}
.pf-scope b{display:grid;place-items:center;width:2.6em;aspect-ratio:1;color:#140e23;background:linear-gradient(140deg,#fff,#d3afff);border-radius:50%;font-size:.83em}
.pf-scope button span{display:flex;gap:.18em;align-items:center;height:1.9em}
.pf-scope i{width:.14em;height:var(--v);background:linear-gradient(#89feff,#c58aff,#ff83d0);border-radius:4px}
.pf-on .pf-scope i{animation:pf-eq .45s ease-in-out alternate infinite;animation-delay:calc(-.12s * var(--i))}
@keyframes pf-eq{to{transform:scaleY(.28)}}
.ds-prism section.d-body{background:radial-gradient(ellipse at top right,#36275c88,transparent 66%);position:relative;overflow:hidden;padding-top:4cqw}
.ds-prism .d-body h2{font-size:max(32px,5.5cqw);margin-bottom:2.7cqw;font-weight:500}
.pf-console{font-size:clamp(14px,1.72cqw,26px)}
.pf-river{position:absolute;right:-6%;top:0;width:59%;height:18cqw;pointer-events:none;mask-image:linear-gradient(90deg,transparent 0,#000 45%,transparent),linear-gradient(#000 0,transparent 100%);mask-composite:intersect}
.pf-line,.pf-scenes{display:flex;align-items:center;justify-content:space-between;gap:.7em;position:relative;flex-wrap:wrap}
.pf-line b,.pf-line strong{font-weight:470}
.pf-line .pf-read{font:500 .72em monospace;color:var(--tint);letter-spacing:.06em}
.ds-prism .d-body .pf-line button:not(.d-btn){padding:.4em .65em;font-size:.92em;border:0;color:var(--tint)}
.ds-prism .d-body .pf-line button:hover{background:#ffffff17}
.ds-prism .d-body .pf-line button.d-btn:hover{background:var(--tint)}
.pf-scenes{margin:1.1em 0}
.ds-prism .d-body .pf-scenes button{flex:1;font-size:1.05em;line-height:1.2;text-align:left;position:relative;border-radius:min(1em,var(--curve));padding:1em;border:1px solid var(--soft);background:#b3a0ff09}
.ds-prism .d-body .pf-scenes button[aria-pressed=true]{border-color:var(--tint);background:color-mix(in srgb,var(--tint) 14%,transparent);color:inherit;box-shadow:0 0 1em #c28bff18}
.pf-scenes small{display:block;font-size:.72em;margin-top:.36em;letter-spacing:0}
.pf-scenes i{float:right;display:block;width:2.35em;aspect-ratio:1;border-radius:100%;background:radial-gradient(ellipse at 26% 24%,white,#e8aeff 14%,#8e30f2 45%,#fd7898 62%,#5c23f3 73%,#4c21ac);box-shadow:inset 0 .05em .2em #fff9,0 .32em .65em #08001966}
.pf-scenes button:nth-child(2) i{filter:hue-rotate(-110deg)}
.pf-scenes button:nth-child(3) i{filter:hue-rotate(92deg)}
.pf-board{padding:1.5em;background:linear-gradient(120deg,#ac87ff14,#ffffff04),#07051333;border:1px solid var(--soft);border-radius:min(1.25em,var(--curve))}
.pf-notes{display:grid;grid-template-columns:1.4em repeat(8,minmax(0,1fr));gap:.44em;margin:1.2em 0;align-items:center;color:var(--tint);font:500 .89em monospace;text-align:center}
.ds .pf-notes button{padding:0;min-height:2.2em;height:3.4cqw;background:#a5a3ff14;border:.075em solid #c5bfff10;border-radius:.45em;transition:background .14s,scale .2s}
.ds .pf-notes button:hover{scale:1.04;background:#b09fff44}
.ds .pf-notes button[aria-pressed=true]{--tone:calc(186deg + 20deg*var(--i));background:linear-gradient(140deg,hsl(var(--tone) 98% 86%),hsl(calc(var(--tone) + 28deg) 90% 60%));box-shadow:inset 0 1px 2px #fff8,0 .23em .98em hsl(var(--tone) 94% 62% / .29)}
.ds .pf-notes button.pf-current{border-color:var(--ink-d)}
.ds .pf-notes small{font-size:.85em}
.pf-faders{display:grid;grid-template-columns:1fr 1fr;gap:1em 2em;margin-top:1.6em}
.pf-faders output{float:right;font-family:monospace;color:var(--tint)}
.pf-faders label{font-size:.92em}
.ds-prism .d-body .pf-faders input{width:100%;margin:.64em 0}
.pf-console p{opacity:.78;font-size:.87em;line-height:1.5;max-width:64ch;padding-top:1em}
@container(max-width:580px){
.pf-scope{right:6%;bottom:5%}.pf-scope button{font-size:3.5cqw}
.pf-river{top:0;width:36%}
.pf-board{padding:.68em}.pf-notes{gap:.32em;grid-template-columns:1em repeat(8,minmax(0,1fr))}
.pf-scenes{gap:.45em}.ds-prism .d-body .pf-scenes button{padding:.7em .35em;text-align:center;font-size:.96em}
.pf-scenes i{float:none;margin:0 auto .6em}.pf-scenes small{min-height:2.7em}
.pf-faders{gap:1em}.pf-line{gap:.43em}.pf-line b{font-size:.91em}
.ds-prism .d-body .pf-line button{font-size:.9em;padding:.5em}
.ds-prism .d-body .pf-line button:not(.d-btn){padding:.4em .2em}
}
`
