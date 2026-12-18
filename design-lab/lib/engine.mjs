import { interact } from "./widgets.mjs"
import { widgetCSS } from "./widget-style.mjs"
import { widgetByName } from "./collection.mjs"
const widget = (s) => s.category === "ui" && Object.hasOwn(widgetByName, s.key)
import { additions } from "./collection.mjs"
import { operate } from "./controls.mjs"
import { controlCSS } from "./control-style.mjs"
const extra = (s) => s.category !== "system" && additions.some((v) => v[0] === s.key)
import { fields, runField } from "./fields.mjs"
import { skyMap } from "./stories.mjs"
import { storyCSS } from "./story-style.mjs"
import { playScore, scoreCSS } from "./score.mjs"
import { theme, esc, tr, base, styleSheet, sources } from "./model.mjs"
import { prism } from "./prism.mjs"
import { template, bindTemplate } from "./templates.mjs"
import { templateCSS } from "./template-style.mjs"
import { piece, bindPiece } from "./pieces.mjs"
import { pieceCSS } from "./piece-style.mjs"
export const css = templateCSS + storyCSS + scoreCSS + pieceCSS + controlCSS + widgetCSS
export function markup(s, o, l = "en", mini = false, uid = "dv", path = "./") {
  return s.category === "system" ? template(s, o, l, path, mini) : piece(s, o, l, path, uid)
}
export function attach(root, s, o) {
  const off = (
    s.key === "prism"
      ? playScore
      : s.category === "system"
        ? bindTemplate
        : widget(s)
          ? interact
          : extra(s)
            ? operate
            : bindPiece
  )(root, prism, theme(s, o))
  const canvas = root.querySelector("canvas[data-field]")
  const done = canvas ? runField(canvas, fields[canvas.dataset.field], theme(s, o)) : null
  return () => {
    off?.()
    done?.()
  }
}
export function standalone(s, o = {}, lang = "en", path = base) {
  const l = lang === "es" ? "es" : "en",
    d = theme(s, o)
  const { hue, fold, speed, lite, action } = d
  const light = s.key === "prism" || s.key === "ribbons"
  const source =
    s.key === "prism"
      ? playScore
      : s.category === "system"
        ? bindTemplate
        : widget(s)
          ? interact
          : extra(s)
            ? operate
            : bindPiece
  const field = s.category === "system" ? d.backdrop || skyMap[s.key] : s.key
  const painter = Object.hasOwn(fields, field) ? fields[field].toString().replace(/^[^(]+/, "function") : ""
  const frame = painter
    ? "(" +
      runField.toString() +
      ")(document.querySelector('canvas[data-field]'),(" +
      painter +
      ")," +
      JSON.stringify({ lite, speed }) +
      ");"
    : ""
  const links = sources(s, d)
    .map((v) => `<a href="${esc(v.url)}">${esc(v.name)}</a>`)
    .join(" · ")
  return `<!doctype html>
<html lang="${l}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(d.brand || tr(s.name, l))}</title>
<style>
${styleSheet(s, d)}
body{margin:0;background:var(--paper);color:var(--ink-d);font:14px 'Outfit Variable',sans-serif}
main{max-width:${s.category === "system" ? 1600 : 880}px;margin:auto}footer{padding:26px;text-align:center}a{color:inherit}
${s.category === "system" ? templateCSS + (s.key === "prism" ? scoreCSS + (d.backdrop ? storyCSS : "") : storyCSS) + pieceCSS.slice(pieceCSS.indexOf(".d-still *")) : templateCSS.slice(0, templateCSS.indexOf(".ds .d-hero")) + templateCSS.slice(templateCSS.indexOf(".d-bars{"), templateCSS.indexOf(".ds-prism")) + (extra(s) ? pieceCSS.slice(0, pieceCSS.indexOf(".d-pills")) + (widget(s) ? widgetCSS : controlCSS) + pieceCSS.slice(pieceCSS.indexOf(".d-still *")) : pieceCSS)}
</style></head><body><main>${markup(s, d, l, false, "dv", path)}</main>
<footer><a href="${base}#item/${s.id}">Divino</a> · ${links}</footer>
<script>(${source.toString()})(document.querySelector("main>div"),${light ? prism.toString() : "null"},${JSON.stringify({ hue, speed, fold, lite, action })});${frame}</script></body></html>`
}
