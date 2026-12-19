// Each brief has its own audience, interaction, and second act.
import { esc, images, tr, theme } from "./model.mjs"
import { skyMap } from "./collection.mjs"
export { skyMap }
export const sky = (k) => `<canvas class="sky sky-${k}" data-field="${k}" aria-hidden="true"></canvas>`
const lines = {
  ledger: [
    "12 months|12 meses",
    "Annual summary|Resumen anual",
    "Compare the three accounts. Choose a month to inspect its cash flow.|Compara las tres cuentas. Elige un mes para consultar el flujo de caja.",
  ],
  signal: [
    "SDK 1.4",
    "Local sandbox|Simulador local",
    "Run each event in the preview. Your listener runs entirely in this browser.|Ejecuta cada evento en la vista previa. El receptor funciona en este navegador.",
  ],
  orbit: [
    "01 / 03",
    "A universe in your hands|Un universo en tus manos",
    "Set the strength of gravity and follow the paths of three tiny worlds.|Ajusta la gravedad y sigue el recorrido de tres pequeños mundos.",
  ],
  form: [
    "No. 04",
    "Around the table|Alrededor de la mesa",
    "Rounded edges soften the frame. A curved back cradles the seat, leaving space for long dinners.|Los bordes suaves y el respaldo curvo invitan a las largas sobremesas.",
    "47 × 54 × 81 cm",
    "5.2 kg",
    "FSC · 04",
  ],
  flora: [
    "Botanica 01",
    "A little morning light|Un poco de luz por la mañana",
    "For an easy start, place your new leaf near a bright window. Rotate the pot every few weeks for even growth.|Coloca tu planta junto a una ventana luminosa. Gira la maceta cada pocas semanas para que crezca de manera uniforme.",
    "18-55 cm",
    "Ø 14 cm",
    "Ficus",
  ],
  sprint: [
    "SS 26",
    "Built for the last mile|Hasta el último kilómetro",
    "A breathable upper meets a sculpted sole. Pull the heel loop, lace up and find a street you have never run.|Una malla transpirable y una suela esculpida. Ajusta los cordones y descubre una calle nueva.",
    "210 g",
    "8 mm",
    "EU 38 / 44",
  ],
  hertz: [
    "Edition 09|Edición 09",
    "Hear the room disappear|Que se apague el ruido",
    "A sealed cup, removable cloth pads and a folding headband. The studio edition includes a long cable and carry case.|Copa cerrada, almohadillas de tela extraíbles y diadema plegable. La edición de estudio incluye un cable largo y un estuche.",
    "32 Ω",
    "275 g",
    "3.5 mm",
  ],
  grid: [
    "2019 / 25",
    "A house of light|Una casa de luz",
    "A slender opening between two rooms draws a strip of sun across the floor. Follow it from the kitchen to the courtyard.|Una abertura entre dos estancias dibuja una línea de sol en el suelo. Síguela de la cocina al patio.",
  ],
  muse: [
    "35 mm",
    "Between performances|Entre funciones",
    "A minute before the first note, a minute after the last. These are the small gestures that usually go unseen.|Un minuto antes de la primera nota y otro tras la última. Son los pequeños gestos que suelen pasar inadvertidos.",
  ],
  offset: [
    "® 2026",
    "An identity in motion|Una identidad en movimiento",
    "From a street poster to a record sleeve, the same mark bends and stretches to match the music.|Del cartel callejero a la funda de un disco, la misma marca se estira y cambia al ritmo de la música.",
  ],
  mirage: [
    "35° N",
    "Contours of time|Contornos del tiempo",
    "Wind leaves a trace on stone, water on a shore, light on film. Three photographs of the marks that remain.|El viento deja huella en la piedra, el agua en la costa y la luz en la película. Tres fotografías de las marcas que perduran.",
  ],
  care: [
    "30 min",
    "Before your visit|Antes de tu visita",
    "Use this local planner to find a time. No name or medical information is required.|Usa la agenda local para elegir una hora. No hace falta tu nombre ni información médica.",
  ],
  cove: [
    "08 suites",
    "The house by the water|La casa junto al agua",
    "Wake to citrus and coffee on the terrace. Follow the stone path down to a quiet stretch of coast.|Despierta con cítricos y café en la terraza. Sigue el sendero de piedra hasta una playa tranquila.",
  ],
  tavola: [
    "18:30 / 23:00",
    "From the kitchen|Desde la cocina",
    "Our menu follows the market. We roll, cut and fill the pasta each afternoon, just before service.|El menú sigue al mercado. Cada tarde amasamos, cortamos y rellenamos la pasta, justo antes del servicio.",
  ],
  sol: [
    "Studio 02|Estudio 02",
    "Your own rhythm|Tu propio ritmo",
    "Start with a slow sequence, build strength at the barre or end the day with guided rest. Mats are ready in the studio.|Empieza con una secuencia lenta, gana fuerza en la barra o termina el día con descanso guiado. Hay esterillas en el estudio.",
  ],
  study: [
    "3 × 5 min",
    "Practice by doing|Aprende con la práctica",
    "Change one detail in the example. Notice where your eye goes first, then mark the exercise complete.|Cambia un detalle en el ejemplo. Fíjate en lo que ves primero y marca el ejercicio como completado.",
  ],
  grove: [
    "36° N",
    "The canopy project|El proyecto del bosque",
    "A monthly pledge supports young trees, shade corridors and field crews. Explore a sample allocation before making a plan.|Una aportación mensual ayuda a los árboles jóvenes, las zonas de sombra y los equipos de campo. Explora una distribución de ejemplo.",
  ],
  commons: [
    "Saturday|Sábado",
    "Three stops in the neighborhood|Tres paradas en el barrio",
    "A morning tasting, a workshop after lunch, a reading at sundown. Put together your own Saturday walk.|Cata por la mañana, taller después de comer y lectura al atardecer. Prepara tu paseo del sábado.",
  ],
  after: [
    "22:00 / 03:00",
    "The warehouse|La nave",
    "From deep percussion to broken beats. Choose the sets you want to catch and keep the running order in your pocket.|De la percusión profunda a los ritmos rotos. Elige tus sesiones y lleva el horario en el bolsillo.",
  ],
  codex: [
    "v1.0",
    "Make it yours|Hazlo tuyo",
    "Adjust the token and copy the CSS. The live specimen uses the value you choose.|Ajusta la variable y copia el CSS. La muestra usa el valor elegido.",
  ],
  alpine: [
    "46° N  ·  12° E",
    "Three days on foot|Tres días a pie",
    "A notebook, a camera and a path over a pass. Trace our imagined itinerary one chapter at a time.|Un cuaderno, una cámara y un camino por el puerto. Recorre este itinerario imaginario capítulo a capítulo.",
  ],
  swell: [
    "S / 04",
    "Along the coast|A lo largo de la costa",
    "Watch the tide change through the morning. All measurements are illustrative.|Observa la marea a lo largo de la mañana. Las mediciones son ilustrativas.",
  ],
  void: [
    "Issue 17|Número 17",
    "An image in fragments|Una imagen en fragmentos",
    "Turn the dial to break the frame into printed dots. Each page samples the same landscape at a different frequency.|Gira el control para dividir la imagen en puntos impresos. Cada página muestra el paisaje a una frecuencia distinta.",
  ],
}
export const line = (s, l) => lines[s.key]?.map((v) => tr(v, l))
export function embellish(s, t, d, mini) {
  const k = s.key
  const rings = `<div class="x-rings">${Array.from({ length: 9 }, (_, i) => `<i style="--i:${i}"></i>`).join("")}</div>`
  const seal = `<svg aria-hidden="true" viewBox="-50 -50 100 100" class="x-seal">${[...t(k === "tavola" ? "FATTO A MANO · TAVOLA · " : "REDLINE • ATHLETICS • ")].map((v, i, a) => `<text fill="currentColor" x="0" y="-37" text-anchor="middle" transform="rotate(${(360 * i) / a.length})">${v}</text>`).join("")}<path d="M-19 0h38M0-19v38M-14 -14l28 28M14-14l-28 28" stroke="currentColor" stroke-width="4"/></svg>`
  const badge = lines[k] ? `<span class="x-edition">${t(lines[k][0])}</span>` : ""
  const visual = d.backdrop ? sky(d.backdrop) : skyMap[k] && k !== "grove" ? sky(skyMap[k]) : ""
  const motifs = {
    ledger: '<div class="x-glass"></div>',
    signal: '<span class="x-connect">●　200 OK</span>',
    orbit: '<div class="x-orbits">✷　　　 ✦</div>',
    form: '<div class="x-measure">┝　　 47 cm　　 ┥</div>',
    flora: '<div class="x-botany">✳</div>',
    sprint: seal,
    hertz: "",
    grid: '<div class="x-measure">＋　　　　　01　/　03</div>',
    muse: '<div class="x-film"></div>',
    offset: "",
    mirage: "",
    care: '<div class="x-pin">✚</div>',
    cove: "",
    tavola: seal,
    sol: rings,
    study: '<div class="x-plus">✦</div>',
    grove: '<div class="x-sun"></div>',
    commons: '<div class="x-tag">↗</div>',
    after: "",
    codex: '<div class="x-braces">{ }</div>',
    alpine: "",
    swell: "",
    void: '<div class="x-screen"></div><div class="x-cross">＋</div>',
  }
  return (mini ? "" : visual) + (motifs[k] || "") + badge
}
export function story(s, o, lang, path, chapters) {
  const t = (v) => tr(v, lang),
    d = theme(s, o),
    k = s.key,
    g = s.goal,
    labels = t(s.options).split(",")
  const [index, headline, intro, ...spec] = line(s, lang)
  const picture = (v, desc = "") => `<img src="${path}art/${v}.webp" loading="lazy" alt="${esc(desc)}">`
  const picks = `<div class="x-tabs">${labels.map((v, i) => `<button data-select="${i}" aria-pressed="${!i}">${v}</button>`).join("")}</div>`
  const cta = (lab, a = "apply") => `<button class="d-btn" data-${a}>${t(lab)}</button>`
  const action = (lab, a) => `<button data-${a}>${t(lab)}</button>`
  const slider = (label, min, max, val, attr = "detail") =>
    `<label class="x-slide">${t(label)}<input type="range" min="${min}" max="${max}" value="${val}" data-${attr}><output>${val}</output></label>`
  const meta = `<div class="x-intro"><small>${index}</small><h3>${headline}</h3><p>${intro}</p></div>`
  const pages =
    chapters[k]
      ?.map(
        (v, i) =>
          `<article data-page="${i}" ${i ? "hidden" : ""}><small>0${i + 1}　 /　 03</small><h3>${labels[i]}</h3>${k === "signal" || k === "codex" ? `<pre>${esc(t(v))}</pre>` : `<p>${t(v)}</p>`}</article>`,
      )
      .join("") || ""
  const data = (items) =>
    `<div class="x-facts">${items.map(([a, b]) => `<div><small>${t(a)}</small><b>${t(b)}</b></div>`).join("")}</div>`
  const price = {
    form: [285, 340, 295],
    flora: [28, 46, 72],
    sprint: [145, 145, 145, 145],
    hertz: [98, 156, 218],
  }
  const cost = { care: [0, 0, 0], cove: [180, 220, 280], tavola: [39, 39, 39], sol: [18, 22, 16] }
  const field = (label, control) => `<label>${t(label)}${control}</label>`
  const list = (items) =>
    `<div class="x-list">${items.map(([name, value], i) => `<div><small>0${i + 1}</small><strong>${t(name)}</strong><span>${t(value)}</span></div>`).join("")}</div>`
  let body = ""
  if (k === "ledger") {
    body = `${picks}<div class="x-slab x-money"><div class="x-flex"><b data-cash></b>${action("↓ CSV", "csv")}</div><div class="x-months">${Array.from({ length: 12 }, (_, i) => `<button data-month="${i}" aria-label="${t("Month|Mes")} ${i + 1}"><i></i>${String(i + 1).padStart(2, "0")}</button>`).join("")}</div><output data-focus></output></div>${meta}${data(labels.map((v, i) => [v, ["$84,290", "$44,421", "$39,869"][i]]))}`
  }
  if (k === "signal" || k === "codex") {
    body = `${picks}<div class="x-columns"><div class="x-slab x-console">${pages}${action("⧉　Copy code|⧉　Copiar código", "copy")}</div><div>${k === "codex" ? `<div class="x-sample">Aa <span>✳</span></div>${slider("Token|Variable", 0, 100, 56)}` : `<div class="x-feed" aria-live="polite"><code>● ${t("Ready|Listo")}</code></div>${cta("▷　Run event|▷　Ejecutar evento")}`}</div></div>${meta}${list(
      k === "signal"
        ? [
            ["POST /events", "202"],
            ["GET /events/:id", "200"],
            ["DELETE /events/:id", "204"],
          ]
        : [
            ["--accent", "HSL"],
            ["font-size", "rem"],
            ["padding", "px"],
          ],
    )}`
  }
  if (k === "orbit")
    body = `${picks}<div class="x-universe"><div><i></i><i></i><i></i></div><b data-world></b></div>${slider("Gravity|Gravedad", 1, 100, 46)}${meta}${data(
      [
        ["Iris", "1.6 g"],
        ["Luna", "0.16 g"],
        ["Io", "0.18 g"],
      ],
    )}`
  if (g === 1) {
    const captions = {
      form: ["Width|Ancho", "Mass|Peso", "Series|Serie"],
      flora: ["Height|Altura", "Pot|Maceta", "Family|Familia"],
      sprint: ["Mass|Peso", "Drop|Desnivel", "Size|Talla"],
      hertz: ["Impedance|Impedancia", "Mass|Peso", "Jack|Conexión"],
    }[k]
    body = `<div class="x-columns x-product" data-prices="${price[k]}"><div class="x-view">${picture(s.photo, t(s.title))}${action("＋　Zoom|＋　Ampliar", "zoom")}</div>
  <div><small>${esc(d.brand || s.brand)}</small><h3>${esc(d.title || t(s.title))}</h3>${picks}
  <div class="x-flex">${field("Quantity|Cantidad", '<input type="number" required min="1" max="99" value="1">')}<strong data-price></strong></div>
  ${cta("Add to bag|Añadir a la bolsa")}</div></div>
  <div class="x-slab x-bag" hidden><div class="x-flex"><strong>${t("Your bag|Tu bolsa")}</strong>${action("Empty bag|Vaciar bolsa", "mute")}</div><div data-cart></div><div class="x-flex"><span>Total</span><b data-grand></b></div></div>
  ${meta}${data(captions.map((v, i) => [v, spec[i]]))}`
  }
  if (g === 2) {
    const lines = {
      grid: ["Valencia · 145 m²", "Mallorca · 320 m²", "Lisboa · 84 m²"],
      muse: ["50 mm · f/1.8", "85 mm · f/2", "35 mm · f/2.8"],
      offset: ["Campaign|Campaña", "Identity|Identidad", "Art direction|Dirección de arte"],
      mirage: ["Utah · 01", "Dolomiti · 02", "Bavaria · 03"],
    }[k]
    const pics = images(s)
    body = `${picks}<div class="x-exhibit">${pics.map((v, i) => `<figure data-page="${i}" ${i ? "hidden" : ""}>${picture(v, labels[i])}<figcaption>${t(lines[i])}　/　${labels[i]}</figcaption></figure>`).join("")}
 <div class="x-flex">${action("←　Previous|←　Anterior", "prev")}${action("＋　Detail|＋　Detalle", "zoom")}${action("Next　→|Siguiente　→", "next")}</div></div>${meta}
 <div class="x-filmstrip">${pics.map((v, i) => `<button data-frame="${i}">${picture(v)}<b>0${i + 1}　${labels[i]}</b></button>`).join("")}</div>`
  }
  if (g === 3) {
    const details = {
      care: [
        ["Time|Duración", "30 min"],
        ["Format|Formato", "In person|Presencial"],
        ["Location|Lugar", "Centro · 12"],
      ],
      cove: [
        ["Patio", "$180"],
        ["Terraza", "$220"],
        ["Mar", "$280"],
      ],
      tavola: [
        ["Burrata · limone", "$9"],
        ["Ravioli · zucca", "$22"],
        ["Panna cotta · agrumi", "$8"],
      ],
      sol: [
        ["Flow · 08:00", "50 min"],
        ["Power · 12:00", "45 min"],
        ["Reset · 18:00", "40 min"],
      ],
    }[k]
    body = `<div class="x-plan" data-prices="${cost[k]}"><div class="x-slab">${field("Choose a date|Elige fecha", '<input type="date" required>')}${picks}
 ${k === "care" ? "" : field({ tavola: "People|Personas", cove: "Nights|Noches", sol: "Places|Plazas" }[k], '<input type="number" required min="1" max="' + (k === "cove" ? 14 : 8) + '" value="1">')}
 ${cta("Save draft|Guardar borrador")}</div><div class="x-ticket"><small>${t("Preview only|Solo vista previa")}</small><h3>${esc(d.brand || s.brand)}</h3><b data-summary></b><output data-price></output><p>${t("No booking will be sent.|No se enviará ninguna reserva.")}</p>${action("↓　Save plan|↓　Descargar plan", "plan")}</div></div>
 ${meta}${list(details)}`
  }
  if (k === "study")
    body = `${picks}<div class="x-columns"><div>${pages}${cta("Mark complete|Completar")}<output data-progress></output></div><div class="x-slab"><div class="x-practice"><b>Aa</b><p>${t("Words need room.|Las palabras necesitan espacio.")}</p></div>${slider("Experiment|Experimenta", 10, 100, 56)}</div></div>${meta}`
  if (k === "grove")
    body = `<div class="x-columns"><div class="x-earth">${d.backdrop ? "<b>✳</b>" : sky("atlas")}</div><div><small>${t("Monthly gift · USD|Aporte mensual · USD")}</small>${picks}${slider("Months|Meses", 1, 12, 3)}<p data-total></p>${cta("↓　Save plan|↓　Descargar plan", "plan")}</div></div>${meta}${data(
      [
        ["Trees|Árboles", "60%"],
        ["Crews|Equipos", "30%"],
        ["Tools|Herramientas", "10%"],
      ],
    )}`
  if (k === "after" || k === "commons") {
    const venues = k === "after" ? ["Room A|Sala A", "Room B|Sala B", "Room A|Sala A"] : chapters.commons
    body = `<div class="x-columns"><div>${labels.map((v, i) => `<button class="x-set" data-select="${i}" aria-pressed="${i === 0}"><small>0${i + 1}</small><span>${v}</span><small>${t(venues[i])}</small></button>`).join("")}${cta("＋　Add to schedule|＋　Añadir al horario")}</div><div class="x-ticket"><small>${t("My schedule|Mi horario")}</small><h3>${esc(d.brand || s.brand)}</h3><output data-lineup></output>${action("↓　Save plan|↓　Descargar plan", "plan")}</div></div>${meta}`
  }
  if (["void", "alpine", "swell"].includes(k)) {
    const extra =
      k === "void"
        ? `<div class="x-print">${picture("pic")}</div>${slider("Dot size|Tamaño de punto", 2, 22, 9)}`
        : k === "alpine"
          ? `<div class="x-route">${picture("lake")}<svg viewBox="0 0 300 150"><path d="M18 117Q72 148 103 76T183 59T278 26"/>${[
              [18, 117],
              [141, 43],
              [278, 26],
            ]
              .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="8"/>`)
              .join("")}</svg></div>`
          : `<div class="x-tide"><svg viewBox="0 0 300 150"><path d="M0 112Q58 50 116 88T230 62T310 20"/>${[
              [15, 99],
              [135, 97],
              [269, 24],
            ]
              .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="7"/>`)
              .join("")}</svg></div>`
    body = `${picks}<div class="x-columns"><div>${pages}<div class="x-flex">${action("←", "prev")}${cta("Next　→|Siguiente　→")}</div></div><div>${extra}</div></div>${meta}${data(
      k === "alpine"
        ? [
            ["Length|Distancia", "31 km"],
            ["Ascent|Ascenso", "1,285 m"],
            ["Nights|Noches", "2"],
          ]
        : k === "swell"
          ? [
              ["Dawn|Alba", "05:58"],
              ["High tide|Pleamar", "12:36"],
              ["Dusk|Ocaso", "18:04"],
            ]
          : [
              ["ISO", "800"],
              ["Scan|Escaneo", "600 dpi"],
              ["Paper|Papel", "120 g"],
            ],
    )}`
  }
  return body
}
