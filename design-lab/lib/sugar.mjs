// Co-ordinates use the Lucide 24-unit canvas. Each color has a lit face,
// a saturated rim, and a darker bevel. All gradients use fixed user-space
// coordinates so horizontal and vertical paths work without bounding boxes.
const colors = [
  "ffd2ee ff79c3 ff176a aa1358",
  "fffcd1 ffda45 ff8e00 b34000",
  "c1f8ff 48d8ff 2472ff 2b228c",
  "f8dbff cb8cff 8541ff 451389",
  "d1fff7 44f5c7 02bc9d 04617d",
  "fff2dd ff9e6c ff504b b01247",
  "faffc0 c4fc5e 65cb19 137445",
  "dddfff 8e99ff 5140ec 33117c",
].map((v) => v.split(" ").map((s) => "#" + s))
const flavors = {
  house: 5,
  camera: 3,
  "shopping-bag": 0,
  "eighth-notes": 4,
  mail: 2,
  bell: 1,
  play: 0,
  search: 2,
  sparkles: 1,
  "map-pin": 5,
  calendar: 0,
  user: 7,
  settings: 3,
  trash: 2,
  download: 4,
  menu: 1,
  pause: 7,
  plus: 2,
  check: 6,
  x: 5,
  copy: 3,
  "arrow-up-right": 2,
  image: 4,
  gift: 0,
  cloud: 2,
  moon: 3,
  sun: 1,
  crown: 1,
  diamond: 4,
  gem: 2,
  "message-circle": 3,
  bookmark: 0,
  apple: 5,
  cherry: 0,
  rocket: 2,
  balloon: 0,
}
const designs = {
  house: [
    "M3 11Q2 10 4 8L10 3Q12 1 14 3L21 9Q22 10 21 11L20 12V19Q20 21 18 21H6Q4 21 4 19V12Z",
    "M10 21v-6q0-2 2-2t2 2v6",
  ],
  camera: [
    "M4 6H7L9 3.5H15L17 6H20Q22 6 22 9V18Q22 20 19 20H5Q2 20 2 18V9Q2 6 4 6Z",
    "M16 13a4 4 0 1 1-8 0a4 4 0 1 1 8 0M18.7 8.6h.2",
  ],
  "shopping-bag": ["M6 7H18Q20 7 20 9L21 19Q21 21 19 21H5Q3 21 3 19L4 9Q4 7 6 7Z", "M8 10V7a4 4 0 0 1 8 0v3"],
  "eighth-notes": ["M9 5L19 2Q21 1.5 21 4V16a3.5 3.5 0 1 1-3-3V8l-8 2v9a3.6 3.6 0 1 1-3-3.6V7Q7 5.5 9 5Z"],
  mail: ["M5 5H19Q22 5 22 8V17Q22 20 19 20H5Q2 20 2 17V8Q2 5 5 5Z", "M3 7l7 6q2 1.5 4 0l7-6"],
  bell: ["M10 4Q12 0 14 4Q19 5 19 12L21 16Q22 18 19 18H5Q2 18 3 16L5 12Q5 5 10 4ZM10 20Q12 24 14 20Z"],
  play: ["M6 5Q6 1 10 3L21 10Q23 12 20 14L10 21Q6 23 6 19Z"],
  sparkles: [
    "M8.5 6Q9.5 2 11 6L12.5 10.5L17 12Q21 13 17 14.5L12.5 16L11 21Q9.5 24 8.5 21L7 16L2.5 14.5Q-1 13 2.5 12L7 10.5ZM19 1L20 4L23 5L20 6L19 9L18 6L15 5L18 4Z",
  ],
  "map-pin": ["M11 21Q3 13 4 9a8 8 0 0 1 16 0Q21 13 13 21Q12 22 11 21Z", "M15 10a3 3 0 1 1-6 0a3 3 0 0 1 6 0"],
  calendar: [
    "M5 5H19Q21 5 21 8V19Q21 21 18 21H6Q3 21 3 19V8Q3 5 5 5Z",
    "M3.5 10h17M8 3v4M16 3v4M8 14h.1M12 14h.1M16 14h.1M8 17h.1M12 17h.1",
  ],
  user: ["M16.5 7a4.5 4.5 0 1 1-9 0a4.5 4.5 0 0 1 9 0M4 19Q5 14 12 14Q19 14 20 19Q21 22 17 22H7Q3 22 4 19Z"],
  pause: ["M5 6Q5 3 7.5 3T10 6V18Q10 21 7.5 21T5 18ZM15 6Q15 3 17.5 3T20 6V18Q20 21 17.5 21T15 18Z"],
  plus: [
    "M9.5 5a2.5 2.5 0 0 1 5 0v4.5H19a2.5 2.5 0 0 1 0 5h-4.5V19a2.5 2.5 0 0 1-5 0v-4.5H5a2.5 2.5 0 0 1 0-5h4.5Z",
  ],
  check: ["M3 13Q1 10 4 9Q5 8.5 7 10L10 13L18 5Q21 3 22 6Q23 7 21 9L12 19Q10 21 8 19Z"],
  image: [
    "M6 3H18Q21 3 21 6V18Q21 21 18 21H6Q3 21 3 18V6Q3 3 6 3Z",
    "M3 17L9 11L14 16L17 13L21 17M16.5 8a1.5 1.5 0 1 1-3 0a1.5 1.5 0 0 1 3 0",
  ],
  gift: ["M3 11H21V19Q21 21 19 21H5Q3 21 3 19ZM2 8H22V11H2Z", "M12 21V8M12 8Q3 8 6 4T12 8Q21 8 18 4T12 8"],
  cloud: ["M6 19Q2 19 2 15Q2 12 5 11C4 3 16 1 18 10Q23 10 23 15Q23 19 18 19Z"],
  moon: ["M12 3C1 14 20 19 21 12C21 21 8 25 4 16Q0 6 12 3Z"],
  crown: ["M3 6Q1 4 2 9L5 19H19L22 9Q23 4 21 6L16 10L13 4Q12 2 11 4L8 10Z", "M6 16h12"],
  "message-circle": ["M4 17C-5 1 23 -4 22 12C22 18 17 23 9 20L3 22Z", "M8 12h.1M12 12h.1M16 12h.1"],
  bookmark: ["M5 6Q5 3 8 3H16Q19 3 19 6V20Q19 22 17 21L12 17L7 21Q5 22 5 20Z"],
  diamond: ["M10 3Q12 1 14 3L21 10Q23 12 21 14L14 21Q12 23 10 21L3 14Q1 12 3 10Z"],
  gem: ["M3 8L7 3H17L21 8Q22 9 21 10L13 21Q12 22 11 21L3 10Q2 9 3 8Z", "M3 9H21M12 3L8 9L12 21L16 9Z"],
  balloon: ["M12 20C0 16 2 2 12 2C22 2 24 16 12 20Z", "M11 21h2"],
}
export function sculpt(name, id, shape) {
  const hash = [...name].reduce((n, c) => (n * 31 + c.charCodeAt(0)) >>> 0, 0)
  const [shine, light, face, edge] = colors[flavors[name] ?? hash % colors.length]
  const ref = (k) => `url(#${id}${k})`
  const gradient = (k, list, x = 9) =>
    `<linearGradient id="${id}${k}" gradientUnits="userSpaceOnUse" x1="6" y1="2" x2="${x}" y2="23">${list.map(([at, color]) => `<stop offset="${at}" stop-color="${color}"/>`).join("")}</linearGradient>`
  const sculpted = designs[name]
  const body = sculpted ? `<path d="${sculpted[0]}"/>` : shape
  const defs = `<defs><g id="${id}j">${body}</g>
 ${gradient(
   "r",
   [
     [0, shine],
     [0.29, light],
     [0.62, face],
     [0.85, face],
     [1, light],
   ],
   13,
 )}
 ${gradient(
   "e",
   [
     [0, light],
     [0.3, edge],
     [0.5, face],
     [0.8, edge],
     [1, face],
   ],
   20,
 )}
 ${gradient(
   "h",
   [
     [0, "white"],
     [0.42, shine],
     [0.9, light],
     [1, shine],
   ],
   11,
 )}
 </defs>`
  function layer(x, y, w, c, opacity = 1, fill = false, other = "") {
    return `<use href="#${id}j" x="${x}" y="${y}" stroke="${c}" stroke-width="${w}" color="${light}" fill="${fill ? c : "none"}" opacity="${opacity}" ${other}/>`
  }
  const core = ref("r"),
    base = ref("e")
  const width = body.length > 380 ? 2.04 : body.length > 205 ? 2.35 : name === "x" || name === "menu" ? 4 : 3.05
  const bevel = sculpted
    ? layer(0.45, 1.4, 1.2, edge, 1, true) +
      layer(0.23, 0.77, 1.82, base, 1, true) +
      layer(0, 0, 1.25, core, 1, true) +
      layer(0, 0.12, 0.6, shine, 0.42) +
      layer(0, 0, 0.48, "white", 0.78, false, 'stroke-dasharray="2.9 6 .4 11"') +
      `<clipPath id="${id}c"><use href="#${id}j"/></clipPath><g clip-path="${ref("c")}"><ellipse cx="9" cy="5" rx="12" ry="6" fill="white" opacity=".2" transform="rotate(-18 9 5)"/>${layer(0, -0.8, 1.65, edge, 0.27)}${layer(0.26, 0.68, 1.08, shine, 0.53)}</g>` +
      (sculpted[1]
        ? `<path d="${sculpted[1]}" transform="translate(0 .44)" stroke="${edge}" stroke-width="1.9"/><path d="${sculpted[1]}" stroke="${shine}" stroke-width="1.68"/>`
        : "")
    : layer(0.38, 1.11, width + 0.19, edge) +
      layer(0.18, 0.57, width + 0.42, base) +
      layer(0, 0, width, core) +
      layer(-0.26, -0.36, width * 0.55, light, 0.45) +
      layer(-0.28, -width * 0.25, width * 0.22, ref("h"), 0.88) +
      layer(-0.35, -width * 0.27, 0.32, "white", 0.92, false, 'stroke-dasharray="2.1 4 .5 7"')
  return defs + `<g stroke-linecap="round" stroke-linejoin="round" fill="none">${bevel}</g>`
}
