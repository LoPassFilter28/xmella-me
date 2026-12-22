import { mountLab, patches, renderSound as renderPatch, chapters } from "./assets/index-DgY3SiCk.js?studio=2"

const lab = document.getElementById("root")
const mode = lab ? "sound" : document.querySelector("#cinemaCanvas") ? "film" : "visual"
const requested = new URL(location.href).searchParams.get("patch")
const cardinality = {
  id: "cardinality", name: "Cardinality", bpm: 120, duration: 56, style: "Deep house · Dub techno",
  url: new URL("../math/cardinality-120.mp3", import.meta.url).href
}
const tracks = [cardinality, ...patches]
const initial = lab
  ? patches.find(item => item.id === requested) || patches[0]
  : mode === "film" && requested === "silent" ? null : tracks.find(item => item.id === requested) || cardinality

// The featured mix comes from the lab's full seven-chapter WAV export.
// Keep the 56 musical seconds and skip the empty render tail at the loop point.
async function renderSound(track) {
  if (track !== cardinality) return renderPatch(track)
  const res = await fetch(track.url)
  if (!res.ok) throw Error("Cardinality audio unavailable")
  return new File([await res.blob()], "Cardinality.mp3", { type: "audio/mpeg" })
}

class StudioNav extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <a class="portfolio" href="../" aria-label="Back to xMella.me">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 12H5m7-7-7 7 7 7"/></svg>
        xMella<span>.me</span>
      </a>
      <strong>Discrete Math</strong>
      <nav aria-label="Discrete Math">
        <a href="../math/" data-mode="visual">
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M1 12Q12-5 23 12 12 29 1 12Z"/></svg>
          Visualizer
        </a>
        <a href="../discrete/" data-mode="sound">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10v4m4.5-8v12M12 3v18m4.5-14v10M21 9v6"/></svg>
          Sound Lab
        </a>
        <a href="../math/film.html" data-mode="film" title="The Hidden Code">
          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="4"/><path d="M10 9v6l5-3Z"/></svg>
          Film
        </a>
      </nav>`
    this.querySelector(`[data-mode="${mode}"]`).setAttribute("aria-current", "page")
    this.select(initial)
  }

  select(track) {
    const explicit = track && track !== cardinality &&
      !(lab && track === patches[0] && !new URL(location.href).searchParams.has("patch"))
    for (const link of this.querySelectorAll("[data-mode]")) {
      link.search = explicit ? new URLSearchParams({patch: track.id}).toString() : ""
    }
  }
}
customElements.define("studio-nav", StudioNav)

function selectPatch(track) {
  document.querySelector("studio-nav").select(track)
  const url = new URL(location.href)
  if (lab && !url.searchParams.has("patch") && track === patches[0]) return
  if (track === cardinality) url.searchParams.delete("patch")
  else url.searchParams.set("patch", track?.id || "silent")
  if (url.href !== location.href) history.replaceState(history.state, "", url)
}

if (lab) mountLab(lab, initial, selectPatch)

export { initial, patches, tracks, chapters, cardinality, renderSound, selectPatch }
