import { outline, sweets } from "./assets.mjs"
export const iconNames = [...Object.keys(sweets), ...Object.keys(outline)]
export const iconLabels =
  "Star,Heart,Bolt,Flower,Home,Search,Menu,Close,Open,Download,Copy,Check,Add,Delete,Like,Sparkles,Calendar,Bag,User,Alerts,Mail,Location,Image,Camera,Music,Play,Pause,Settings|Estrella,Corazón,Rayo,Flor,Inicio,Buscar,Menú,Cerrar,Abrir,Descargar,Copiar,Verificar,Añadir,Eliminar,Me gusta,Destellos,Calendario,Bolsa,Usuario,Avisos,Correo,Ubicación,Imagen,Cámara,Música,Reproducir,Pausa,Ajustes"
export function svgIcon(name, { color, stroke = 2, hue = 0, size = 64 } = {}, uid = "dv") {
  const px = Math.min(1024, Math.max(12, Number(size) || 64))
  if (Object.hasOwn(sweets, name))
    return sweets[name]
      .replaceAll("cR0", uid)
      .replace(
        "<svg ",
        `<svg xmlns="http://www.w3.org/2000/svg" width="${px}" height="${px}" style="filter:hue-rotate(${Number(hue) || 0}deg)" `,
      )
  if (!Object.hasOwn(outline, name)) return ""
  return (
    outline[name]
      .replaceAll('="24"', '="' + px + '"')
      .replace("currentColor", /^#[\da-f]{6}$/i.test(color) ? color : "currentColor")
      .replace('stroke-width="2"', 'stroke-width="' + Math.min(4, Math.max(0.5, Number(stroke) || 2)) + '"') +
    "<!-- Lucide · https://lucide.dev/license\n" +
    license +
    "-->"
  )
}
const license =
  'ISC License\n\nCopyright (c) for portions of Lucide are held by Cole Bemis 2013-2022 as part of Feather (MIT). All other copyright (c) for Lucide are held by Lucide Contributors 2022.\n\nPermission to use, copy, modify, and/or distribute this software for any\npurpose with or without fee is hereby granted, provided that the above\ncopyright notice and this permission notice appear in all copies.\n\nTHE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES\nWITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF\nMERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR\nANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES\nWHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN\nACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF\nOR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.\n'
