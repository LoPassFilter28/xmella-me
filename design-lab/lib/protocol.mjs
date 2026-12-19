import { discover, groups } from "./studies.mjs"
import { letters, renderLetter, limits, inspiration } from "./letters.mjs"
import { fieldNames, families } from "./collection.mjs"
import {
  items,
  find,
  goals,
  vibes,
  categories,
  typefaces,
  tr,
  brief,
  base,
  share,
  normalize,
  localized,
  sources,
  styleSheet,
  theme,
} from "./model.mjs"
import { resolveIcon, searchIcons, svgIcon } from "./icons.mjs"
import { standalone } from "./engine.mjs"
const string = (maxLength = 100) => ({ type: "string", maxLength })
const choice = (values) => ({ type: "string", enum: values })
const num = (minimum, maximum) => ({ type: "number", minimum, maximum })
const color = { type: "string", pattern: "^#[a-fA-F0-9]{6}$" }
const language = choice(["en", "es"]),
  id = string()
const settings = {
  type: "object",
  properties: {
    action: choice(["stellar", "magnet"]),
    echo: { type: "boolean" },
    brand: string(28),
    title: string(70),
    cta: string(36),
    text: string(36),
    bg: color,
    ink: color,
    accent: color,
    font: choice(Object.keys(typefaces)),
    radius: num(0, 56),
    hue: num(0, 360),
    speed: num(0, 2),
    fold: num(0, 2),
    backdrop: choice(fieldNames),
    intensity: num(0, 100),
    bpm: { ...num(60, 155), multipleOf: 1, description: "Prism Flow tempo, whole beats per minute" },
    voice: { ...num(0, 2), multipleOf: 1, description: "Prism Flow voice 0 glass, 1 pad, 2 pluck" },
    pattern: {
      ...num(0, 55555555),
      multipleOf: 1,
      description:
        "Eight digits from 0 through 5. 0 is a rest, 1 to 5 are C D E G A. Leading rests may be omitted.",
    },
    lite: { type: "boolean" },
    size: num(24, 120),
    tracking: num(-6, 12),
    weight: num(100, 900),
  },
  additionalProperties: false,
}
const tool = (name, description, properties, required = []) => ({
  name,
  description,
  inputSchema: { type: "object", properties, required, additionalProperties: false },
  annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false, idempotentHint: true },
})
const board = {
  name: string(50),
  goal: string(1800),
  framework: string(90),
  language,
  selected_ids: { type: "array", items: id, maxItems: items.length },
  notes: { type: "object", additionalProperties: string(600) },
  settings: { type: "object", additionalProperties: settings },
}
export const tools = [
  tool(
    "email",
    "List the six email layouts or provide a template and optional copy to return HTML, subject and plain text. Preview only. Sample links and sender details need replacement before use.",
    {
      language,
      template: choice(letters.map((r) => r[0])),
      fields: {
        type: "object",
        properties: Object.fromEntries(
          Object.entries(limits).map(([k, max]) => [k, k === "accent" ? color : string(max)]),
        ),
        additionalProperties: false,
      },
    },
  ),
  tool(
    "studies",
    "Discover original Divino studies with direct links to their React Bits sources. Up to 24 results by default.",
    {
      language,
      group: choice(Object.keys(groups)),
      query: string(110),
      offset: { ...num(0, 1000), multipleOf: 1 },
      limit: { ...num(1, 150), multipleOf: 1 },
    },
  ),
  tool("browse", "List Divino designs and components. Filters are optional and results retain catalog order.", {
    query: string(150),
    category: choice(Object.keys(categories)),
    group: choice(Object.keys(families)),
    goal: choice(goals.map((s) => tr(s))),
    style: choice(vibes.map((s) => tr(s))),
    language,
  }),
  tool(
    "inspect",
    "Read an idea, supported design tokens, relevant examples, preview and original source links.",
    { id, language },
    ["id"],
  ),
  tool(
    "render",
    "Return a customizable, standalone HTML prototype or CSS variables. Photos and fonts use web URLs. Commerce and scheduling are local examples.",
    { id, settings, format: choice(["html", "css"]), language },
    ["id"],
  ),
  tool(
    "icon",
    "Search paired Candy and Lucide icons by query or page, or supply a name and style for an SVG. Omit name for up to 60 names by default. Candy uses hue, Lucide uses color and stroke. Use explicit style for unambiguous legacy names.",
    {
      name: string(100),
      style: choice(["candy", "lucide"]),
      query: string(100),
      offset: { ...num(0, 10000), multipleOf: 1 },
      limit: { ...num(1, 200), multipleOf: 1 },
      color,
      stroke: num(0.5, 4),
      hue: num(0, 360),
      size: num(12, 1024),
    },
  ),
  tool(
    "propose_bench",
    "Build a Work Bench review URL from the supplied choices, wording and overrides. Settings and notes are keyed by item ID. The link contains these data. No project is changed.",
    board,
    ["selected_ids"],
  ),
]
export const info = { name: "divino-mcp", title: "Divino MCP", version: "6.3.0" }
const versions = ["2025-11-25", "2025-06-18", "2025-03-26"]
const valid = (v, s) => {
  if (!s) return false
  if (s.enum) return s.enum.includes(v)
  if (s.type === "object")
    return (
      !!v &&
      typeof v === "object" &&
      !Array.isArray(v) &&
      (s.required || []).every((k) => Object.hasOwn(v, k)) &&
      Object.entries(v).every(([k, a]) =>
        valid(a, Object.hasOwn(s.properties || {}, k) ? s.properties[k] : s.additionalProperties),
      )
    )
  if (s.type === "array") return Array.isArray(v) && v.length <= s.maxItems && v.every((x) => valid(x, s.items))
  if (s.type === "number")
    return (
      Number.isFinite(v) &&
      v >= s.minimum &&
      v <= s.maximum &&
      (!s.multipleOf || Number.isInteger(v)) &&
      (s.maximum !== 55555555 || /^[0-5]{1,8}$/.test(String(v)))
    )
  if (s.type === "string")
    return (
      typeof v === "string" &&
      (!s.maxLength || v.length <= s.maxLength) &&
      (!s.pattern || new RegExp(s.pattern).test(v))
    )
  return typeof v === s.type
}
export function run(name, a) {
  const lang = a.language || "en",
    t = (v) => tr(v, lang)
  if (name === "email")
    return a.template
      ? renderLetter(a.template, lang, a.fields)
      : letters.map(([template, label]) => ({
          template,
          name: t(label),
          source: inspiration,
          preview: base + "#mail",
        }))
  if (name === "studies") {
    const hits = discover(a.query, a.group),
      from = a.offset || 0
    return {
      total: hits.length,
      items: hits
        .slice(from, from + (a.limit || 24))
        .map(({ name, group, id, es, source }) => ({
          name,
          group,
          source,
          preview: base + "#bits/" + id,
          ...(lang === "es" ? { es } : {}),
        })),
    }
  }
  const list = (s) => ({
    id: s.id,
    name: t(s.name),
    category: s.category,
    kind: t(s.kind),
    cost: s.cost,
    group: s.group,
    ...(s.category === "system" ? { goal: t(goals[s.goal]), style: t(vibes[s.vibe]) } : {}),
  })
  if (name === "browse")
    return items
      .filter(
        (s) =>
          (!a.group || s.group === a.group) &&
          (!a.category || a.category === s.category) &&
          (!a.goal || a.goal === tr(goals[s.goal])) &&
          (!a.style || a.style === tr(vibes[s.vibe])) &&
          (!a.query ||
            a.query
              .toLowerCase()
              .split(/\s+/)
              .every((v) => (localized(s, "en") + " " + localized(s, "es")).includes(v))),
      )
      .map(list)
  if (name === "icon") {
    if (a.name !== undefined) {
      const name = resolveIcon(a.name, a.style)
      if (!name) return { error: "Unknown icon", name: a.name }
      return {
        name,
        style: a.style || (["heart", "star", "bolt", "bloom"].includes(a.name) ? "candy" : "lucide"),
        svg: svgIcon(a.name, a),
        source: "https://lucide.dev/icons/" + name,
      }
    }
    const list = searchIcons(a.query),
      from = a.offset || 0
    return list.slice(from, from + (a.limit || 60))
  }
  if (name === "propose_bench") {
    const invalid = [...a.selected_ids, ...Object.keys(a.notes || {}), ...Object.keys(a.settings || {})].filter(
      (id) => !find(id) || !a.selected_ids.includes(id),
    )
    if (invalid.length) return { error: "Unknown or unselected IDs", ids: [...new Set(invalid)] }
    const b = normalize(a),
      url = share(b)
    return { board_url: url.length < 30000 ? url : null, project: b, markdown: brief(b, lang) }
  }
  const s = find(a.id)
  if (!s) return { error: "Unknown ID", id: a.id }
  if (name === "inspect")
    return {
      ...list(s),
      preview_url: base + "#item/" + s.id,
      description: t(s.story || s.kind),
      related: s.related,
      defaults: { ...theme(s, {}), ...(s.key === "prism" ? { pattern: 15340232, bpm: 96, voice: 0 } : {}) },
      brand: s.brand,
      headline: t(s.title),
      action: t(s.cta),
      sources: sources(s, a.settings),
    }
  return {
    id: s.id,
    format: a.format || "html",
    source: a.format === "css" ? styleSheet(s, a.settings) : standalone(s, a.settings, lang),
    sources: sources(s, a.settings),
  }
}
export function dispatch(msg) {
  const id = msg?.id ?? null,
    reply = (result) => ({ jsonrpc: "2.0", id, result }),
    fail = (code, message) => ({ jsonrpc: "2.0", id, error: { code, message } })
  if (
    msg?.jsonrpc !== "2.0" ||
    typeof msg.method !== "string" ||
    (msg.id !== undefined && !["string", "number"].includes(typeof msg.id))
  )
    return fail(-32600, "Invalid request")
  if (msg.id === undefined) return null
  const p = msg.params || {}
  switch (msg.method) {
    case "initialize":
      return reply({
        protocolVersion: versions.includes(p.protocolVersion) ? p.protocolVersion : versions[0],
        capabilities: { tools: {} },
        serverInfo: info,
      })
    case "ping":
      return reply({})
    case "tools/list":
      return reply({ tools })
    case "tools/call": {
      const tool = tools.find((t) => t.name === p.name),
        a = p.arguments ?? {}
      if (!tool || !valid(a, tool.inputSchema)) return fail(-32602, "Unknown tool or invalid parameters")
      const r = run(tool.name, a)
      return reply({ content: [{ type: "text", text: JSON.stringify(r) }], isError: !!r.error })
    }
    default:
      return fail(-32601, "Unknown method")
  }
}
export function parse(line) {
  try {
    return dispatch(JSON.parse(line))
  } catch (e) {
    return {
      jsonrpc: "2.0",
      id: null,
      error: {
        code: e instanceof SyntaxError ? -32700 : -32603,
        message: e instanceof SyntaxError ? "Invalid JSON" : "Request failed",
      },
    }
  }
}
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Accept, Mcp-Session-Id",
}
const empty = (status) => new Response(null, { status, headers: cors })
export function OPTIONS() {
  return empty(204)
}
export function GET() {
  return new Response(null, { status: 405, headers: { ...cors, Allow: "POST, OPTIONS" } })
}
export async function POST(request) {
  const version = request.headers.get("mcp-protocol-version")
  if (version && !versions.includes(version)) return empty(400)
  if (!request.headers.get("content-type")?.includes("application/json"))
    return empty(415)
  const text = await request.text()
  if (text.length > 65536) return empty(413)
  const r = parse(text)
  return r
    ? Response.json(r, {
        headers: { ...cors, "Cache-Control": "no-store" },
        status: [-32700, -32600].includes(r.error?.code) ? 400 : 200,
      })
    : empty(202)
}
