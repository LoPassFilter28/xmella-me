import { mountLab, patches, renderSound } from "./assets/index-DgY3SiCk.js?studio=1"

const lab = document.getElementById("root")
const requested = new URL(location.href).searchParams.get("patch")
const initial = patches.find(patch => patch.id === requested) || patches[0]

class StudioNav extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <a class="portfolio" href="../" aria-label="Back to xMella.me">
        <svg aria-hidden="true" viewBox="0 0 24 24"><path d="M19 12H5m7-7-7 7 7 7"/></svg>
        xMella<span>.me</span>
      </a>
      <strong>Discrete Math</strong>
      <nav aria-label="Discrete Math">
        <a href="../discrete/" data-mode="sound" ${lab ? 'aria-current="page"' : ""}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 10v4m4.5-8v12M12 3v18m4.5-14v10M21 9v6"/></svg>
          Sound Lab
        </a>
        <a href="../math/" data-mode="film" ${lab ? "" : 'aria-current="page"'}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M1 12Q12-5 23 12 12 29 1 12Z"/></svg>
          Visualizer
        </a>
      </nav>`
    this.select(initial)
  }

  select(patch) {
    for (const link of this.querySelectorAll("[data-mode]")) {
      link.search = new URLSearchParams({ patch: patch.id }).toString()
    }
  }
}
customElements.define("studio-nav", StudioNav)

function selectPatch(patch) {
  document.querySelector("studio-nav").select(patch)
  const url = new URL(location.href)
  if (url.searchParams.get("patch") === patch.id) return
  if (!url.searchParams.has("patch") && patch === patches[0]) return
  url.searchParams.set("patch", patch.id)
  history.replaceState(history.state, "", url)
}

if (lab) mountLab(lab, initial, selectPatch)

export { initial, patches, renderSound, selectPatch }
