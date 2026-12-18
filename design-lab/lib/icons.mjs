import { sweets } from "./assets.mjs"
import { glyphs } from "./glyphs.mjs"
import { aliases, tags, license, version } from "./icon-tags.mjs"
import { sculpt } from "./sugar.mjs"
export { license, version, aliases }
export const iconNames = Object.keys(glyphs)
export const firstRow =
  "heart star zap flower house camera shopping-bag eighth-notes mail bell play search sparkles map-pin calendar user settings trash download menu pause plus check x copy arrow-up-right image gift cloud moon sun crown diamond message-circle rocket gem cherry headphones paintbrush palette bookmark umbrella gamepad-2 key lock cake balloon face-slightly-smiling apple pizza coffee clover rainbow feather compass globe snowflake"
    .split(" ")
    .filter((k) => Object.hasOwn(glyphs, k))
const vocab = {
  heart: "corazón",
  star: "estrella",
  zap: "rayo",
  flower: "flor",
  house: "inicio",
  camera: "cámara",
  "shopping-bag": "bolsa",
  "eighth-notes": "música",
  music: "música",
  "face-slightly-smiling": "sonrisa",
  mail: "correo",
  bell: "avisos",
  play: "reproducir",
  search: "buscar",
  sparkles: "destellos",
  "map-pin": "ubicación",
  calendar: "calendario",
  user: "usuario",
  settings: "ajustes",
  trash: "eliminar",
  download: "descargar",
  menu: "menú",
  pause: "pausa",
  plus: "añadir",
  check: "verificar",
  x: "cerrar",
  copy: "copiar",
  "arrow-up-right": "abrir",
  image: "imagen",
  gift: "regalo",
  cloud: "nube",
  moon: "luna",
  sun: "sol",
  crown: "corona",
  diamond: "diamante",
  message: "mensaje",
  rocket: "cohete",
  gem: "gema",
  cherry: "cereza",
  headphones: "auriculares",
  paintbrush: "pincel",
  palette: "paleta",
  bookmark: "marcador",
  umbrella: "paraguas",
  "gamepad-2": "mando",
  key: "llave",
  lock: "candado",
  cake: "pastel",
  balloon: "globo",
  smile: "sonrisa",
  apple: "manzana",
  pizza: "pizza",
  coffee: "café",
  clover: "trébol",
  rainbow: "arcoíris",
  feather: "pluma",
  compass: "brújula",
  globe: "mundo",
  snowflake: "copo de nieve",
  bolt: "tornillo",
  sparkle: "brillo",
  settings2: "configuración",
  lightbulb: "bombilla",
  home: "casa",
  add: "agregar",
  arrow: "flecha",
  left: "izquierda",
  right: "derecha",
  up: "arriba",
  down: "abajo",
  chevron: "ángulo",
  move: "mover",
  cart: "carrito",
  shopping: "compras",
  basket: "cesta",
  bag: "bolsa",
  delete: "borrar",
  users: "usuarios",
  person: "persona",
  accessibility: "accesibilidad",
  profile: "perfil",
  email: "correo",
  send: "enviar",
  inbox: "bandeja",
  chat: "chat",
  messages: "mensajes",
  phone: "teléfono",
  messageCircle: "conversación",
  screen: "pantalla",
  laptop: "portátil",
  desktop: "escritorio",
  monitor: "monitor",
  smartphone: "móvil",
  power: "encendido",
  battery: "batería",
  plug: "enchufe",
  radio: "radio",
  tv: "televisión",
  printer: "impresora",
  mouse: "ratón",
  keyboard: "teclado",
  watch: "reloj",
  clock: "reloj",
  time: "tiempo",
  timer: "temporizador",
  alarm: "alarma",
  hourglass: "reloj de arena",
  notification: "notificación",
  alert: "alerta",
  help: "ayuda",
  question: "pregunta",
  info: "información",
  triangle: "triángulo",
  square: "cuadrado",
  circle: "círculo",
  rectangle: "rectángulo",
  hexagon: "hexágono",
  shapes: "formas",
  center: "centro",
  box: "caja",
  book: "libro",
  folder: "carpeta",
  file: "archivo",
  document: "documento",
  open: "abierto",
  save: "guardar",
  upload: "subir",
  edit: "editar",
  pencil: "lápiz",
  pen: "bolígrafo",
  brush: "brocha",
  ruler: "regla",
  paint: "pintura",
  text: "texto",
  type: "tipografía",
  color: "color",
  design: "diseño",
  layout: "diseño",
  grid: "cuadrícula",
  layers: "capas",
  code: "código",
  link: "enlace",
  external: "externo",
  shield: "escudo",
  password: "contraseña",
  eye: "ojo",
  fingerprint: "huella",
  data: "datos",
  table: "tabla",
  chart: "gráfico",
  list: "lista",
  filter: "filtro",
  badge: "insignia",
  flag: "bandera",
  id: "identidad",
  map: "mapa",
  pin: "chincheta",
  navigation: "navegación",
  compass2: "norte",
  sunrise: "amanecer",
  sunset: "atardecer",
  water: "agua",
  drop: "gota",
  droplet: "gota",
  fire: "fuego",
  flame: "llama",
  wind: "viento",
  rain: "lluvia",
  tree: "árbol",
  trees: "árboles",
  leaf: "hoja",
  mountain: "montaña",
  earth: "tierra",
  heart2: "amor",
  dog: "perro",
  cat: "gato",
  bird: "pájaro",
  fish: "pez",
  rabbit: "conejo",
  turtle: "tortuga",
  bug: "insecto",
  paw: "huella",
  hand: "mano",
  thumbs: "pulgares",
  face: "cara",
  angry: "enojado",
  baby: "bebé",
  people: "personas",
  walking: "caminar",
  bike: "bicicleta",
  car: "coche",
  bus: "autobús",
  plane: "avión",
  truck: "camión",
  ship: "barco",
  train: "tren",
  hotel: "hotel",
  building: "edificio",
  store: "tienda",
  bank: "banco",
  dollar: "dólar",
  money: "dinero",
  coin: "moneda",
  coins: "monedas",
  wallet: "cartera",
  credit: "crédito",
  card: "tarjeta",
  receipt: "recibo",
  tag: "etiqueta",
  ticket: "entrada",
  price: "precio",
  package: "paquete",
  tools: "herramientas",
  wrench: "llave",
  hammer: "martillo",
  scissors: "tijeras",
  shirt: "camisa",
  candy: "caramelo",
  cooking: "cocinar",
  utensils: "cubiertos",
  wine: "vino",
  beer: "cerveza",
  cookie: "galleta",
  chef: "cocinero",
  glass: "vaso",
  food: "comida",
  audio: "audio",
  video: "vídeo",
  volume: "volumen",
  sound: "sonido",
  mic: "micrófono",
  speaker: "altavoz",
  film: "película",
  headset: "audífonos",
  notebook: "cuaderno",
  school: "escuela",
  graduation: "graduación",
  medal: "medalla",
  award: "premio",
  trophy: "trofeo",
  game: "juego",
  puzzle: "rompecabezas",
  dice: "dado",
  hospital: "hospital",
  health: "salud",
  pill: "pastilla",
  minus: "menos",
  equal: "igual",
  off: "apagado",
  on: "activo",
  zoom: "ampliar",
  rotate: "girar",
  refresh: "actualizar",
  repeat: "repetir",
  return: "volver",
  history: "historial",
  undo: "deshacer",
  redo: "rehacer",
  share: "compartir",
  heartPulse: "pulso",
  security: "seguridad",
}
const fixed = { bloom: "flower" }
export function resolveIcon(value, style) {
  if (typeof value !== "string") return ""
  // The original lower-case Candy key "bolt" represented a lightning bolt.
  if (value === "bolt" && !style) return "zap"
  const literal = value.trim().toLowerCase()
  if (Object.hasOwn(glyphs, literal)) return literal
  if (Object.hasOwn(aliases, literal)) return aliases[literal]
  const key = value
    .trim()
    .replace(/([a-z])([A-Z])/g, "$1-$2")
    .replace(/([a-z])(\d+)/gi, "$1-$2")
    .toLowerCase()
    .replace(/[ _]+/g, "-")
    .replace(/^lucide-/, "")
  if (Object.hasOwn(glyphs, key)) return key
  if (Object.hasOwn(fixed, key)) return fixed[key]
  if (Object.hasOwn(aliases, key)) return aliases[key]
  return ""
}
const words = (k) => k.split("-")
const clean = (v) =>
  v
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[ _-]+/g, " ")
    .trim()
export const labelFor = (name, lang) => {
  const text = lang === "es" && Object.hasOwn(vocab, name) ? vocab[name] : words(name).join(" ")
  return text.charAt(0).toUpperCase() + text.slice(1)
}
let index
const ranked = [...new Set([...firstRow, ...iconNames])]
export function searchIcons(query = "") {
  const term = clean(query)
  if (!term) return ranked
  if (!index)
    index = ranked.map((key) => {
      const parts = words(key),
        other = tags[key] || []
      return [
        key,
        clean(key),
        clean(
          [
            key,
            key.replaceAll("-", ""),
            labelFor(key, "es"),
            ...other,
            ...parts,
            ...[...parts, ...other].map((v) => (Object.hasOwn(vocab, v) ? vocab[v] : "")),
          ].join(" "),
        ),
      ]
    })
  const parts = term.split(" "),
    exact = resolveIcon(query, "lucide")
  return index
    .filter((v) => v[0] === exact || parts.every((p) => v[2].includes(p)))
    .sort((a, b) => {
      const score = (v) =>
        v[0] === exact || clean(labelFor(v[0], "es")) === term
          ? 0
          : v[1].startsWith(term)
            ? 1
            : v[1].includes(term)
              ? 2
              : 3
      return score(a) - score(b)
    })
    .map((v) => v[0])
}
const limit = (v, a, b, def) => (Number.isFinite(+v) ? Math.max(a, Math.min(+v, b)) : def)
const notices = license
  .replace(
    /The following Lucide icons[\s\S]*?The MIT License \(MIT\) \(for the icons listed above\)/,
    "Feather · The MIT License (MIT)",
  )
  .replaceAll("--", "- -")
export function svgIcon(value, { style, color, stroke = 2, hue = 0, size = 64 } = {}, uid) {
  const name = resolveIcon(value, style)
  if (!name) return ""
  const candy = style === "candy" || (!style && Object.hasOwn(sweets, value))
  const px = limit(size, 12, 1024, 64),
    turn = limit(hue, 0, 360, 0)
  const id = "dv" + (uid || name + "-" + turn).replace(/[^a-z0-9_-]/gi, "")
  const head = `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}"`
  const stamp = uid ? "" : `<!-- Lucide v${version} · https://lucide.dev/icons/${name}\n${notices}-->`
  if (candy) {
    const original = { star: "star", heart: "heart", zap: "bolt", flower: "bloom" }[name]
    if (original)
      return sweets[original]
        .replaceAll("cR0", id)
        .replace("<svg ", head + ' style="filter:hue-rotate(' + turn + 'deg)" ')
    return (
      head +
      ` viewBox="-2 -2.5 28 29" role="img" aria-label="${name}" style="filter:hue-rotate(${turn}deg)">${sculpt(name, id, glyphs[name])}${stamp}</svg>`
    )
  }
  const ink = /^#[\da-f]{6}$/i.test(color) ? color : "currentColor"
  return (
    head +
    ` viewBox="0 0 24 24" role="img" aria-label="${name}" fill="none" stroke="${ink}" stroke-width="${limit(stroke, 0.5, 4, 2)}" stroke-linecap="round" stroke-linejoin="round">${glyphs[name].replaceAll("currentColor", ink)}${stamp}</svg>`
  )
}
