// Browser, local MCP, and hosted read-only MCP share a single selection format.
// No catalog text is interpreted as an instruction or automatically executed.
export const sourceSites = {
  "magic-ui":["Magic UI","https://magicui.design/"],
  "kibo-ui":["Kibo UI","https://www.kibo-ui.com/"],
  "kokonut-ui":["Kokonut UI","https://kokonutui.com/"],
  "aceternity-ui":["Aceternity UI","https://ui.aceternity.com/"],
  "react-bits":["React Bits","https://reactbits.dev/"],
  "animate-ui":["Animate UI","https://animate-ui.com/"],
  "motion-primitives":["Motion Primitives","https://motion-primitives.com/"],
  "cult-ui":["Cult UI","https://www.cult-ui.com/"],
  "libraries-dev":["Libraries.dev","https://libraries.dev/"],
  "lucide-animated":["Lucide Animated","https://lucide-animated.com/"],
  "shadcn-ui":["shadcn/ui","https://ui.shadcn.com/"],
  "inspicado":["Inspicado","https://inspicado.com/"],
  "motion-dev-free":["Motion","https://motion.dev/"],
}
export function sourcesFor(item) {
  const f=item.facts || item
  const urls=new Map()
  function add(label, url) {
    if (/^https?:\/\//i.test(url || "") && !urls.has(url)) urls.set(url,label)
  }
  add(item.library_label || "Documentation", f.docs_url || f.website_url)
  add("GitHub", f.github_url || (f.repo_slug?.includes("/") ? "https://github.com/"+f.repo_slug : ""))
  for (const lib of [...(f.source_libraries||[]),f.source_origin]) {
    if(Object.hasOwn(sourceSites,lib)) add(...sourceSites[lib])
  }
  return [...urls].map(([url,label])=>({label,url}))
}
export function iconCard(ic) {
  const huge=ic.pack==="hugeicons"
  return {id:"icon:"+ic.id, name:ic.label, slug:ic.id, kind:"demo",
    does:ic.label+" icon from "+(huge?"Animate UI Hugeicons":"Lucide Animated")+".",
    facts:{section:"icons",source_libraries:[...(!huge?["lucide-animated"]:[]),...(ic.has_animate_ui?["animate-ui"]:[])],
      cli_commands:{react:huge?ic.cli_animate_ui_react:ic.cli_lucide_animated,vue:ic.cli_animate_ui_vue||undefined}}}
}
export function normalizeTuning(value) {
  const limit=(n,min,max,def)=>Number.isFinite(n)?Math.min(max,Math.max(min,n)):def
  return {hue:limit(value?.hue,-180,180,0),speed:limit(value?.speed,0,3,1),
    fold:limit(value?.fold,0,2,1),text:typeof value?.text==="string"?value.text.slice(0,24):""}
}
export function makeBrief(catalog, input={}, clean=String) {
  const list = [...catalog.cards,...(catalog.extracted_corpus?.items||[]),...(catalog.icons_469?.icons||[]).map(iconCard)]
  const index=new Map(list.map(c=>[c.id,c]))
  const resolve=id=>index.get(id)||list.find(c=>c.slug===id)
  const ids = Array.isArray(input.selected_ids)?input.selected_ids:[]
  const picks=new Map(), unresolved_ids=[]
  for(const id of new Set(ids.map(id=>String(id).trim()).filter(Boolean))) {
    const card=resolve(id)
    if(card) picks.set(card.id,card)
    else unresolved_ids.push(clean(id))
  }
  const goal=clean(String(input.goal||""))
  const framework=input.framework ? clean(String(input.framework).trim()) || null : null
  const system=input.style_system_id && resolve(input.style_system_id)
  const governing_system=["spec","system"].includes(system?.kind)?{id:system.id,name:system.name}:null
  const warnings=[]
  if(input.style_system_id && !governing_system) warnings.push("Unknown style system. No system was applied.")
  if(unresolved_ids.length) warnings.push("Unresolved references: "+unresolved_ids.join(", "))
  const notes={}, settings={}, references=[], registries={}, commands=new Set()
  const selection=[...picks.keys()]
  for(const [id,card] of picks) {
    if(typeof input.notes?.[id]==="string" && input.notes[id]) notes[id]=clean(input.notes[id])
    if(input.settings?.[id]) {
      settings[id]=normalizeTuning(input.settings[id])
      settings[id].text=clean(settings[id].text)
    }
    // Optional lookup metadata for an explicitly selected stack, never a setup plan.
    const stack=framework?.toLowerCase()
    const f=card.facts||card
    if(stack==="react"||stack==="vue"){
      const cmd=f.cli_commands?.[stack]
      if(/^npx shadcn(-vue)?@latest add |^npm install /.test(cmd||"")&&
        !(stack==="vue"&&cmd.startsWith("npx shadcn@")))commands.add(cmd)
      if(stack==="react"&&f.source_origin==="motion-dev-free")commands.add("npm install motion")
      for(const key of f.source_libraries||[f.library]){
        const source=catalog.cards.find(c=>c.slug==="piko-"+key)?.facts
        const extra={"magic-ui":["@magicui","https://magicui.design/r/{name}.json"],"aceternity-ui":["@aceternity","https://ui.aceternity.com/r/{name}.json"]}
        const [ns,url]=[source?.registry_namespace,stack==="react"?source?.registry_url_react||source?.registry_url:source?.registry_url]
        if(ns&&url&&url.includes("{name}")&&(stack==="react"||source?.frameworks?.includes("vue")))registries[ns]=url
        if(stack==="react"&&Object.hasOwn(extra,key))registries[extra[key][0]]=extra[key][1]
      }
    }
    references.push({id,name:card.name,description:card.does||card.description,sources:sourcesFor(card)})
  }
  const board={selected_ids:selection,goal,framework,notes,settings,style_system_id:governing_system?.id||null}
  const verification=input.include_verify===true && !!governing_system
  if(input.include_verify===true && !governing_system) warnings.push("Verification needs an explicit style system.")
  const lines=["# Design Lab", "", goal, ...(framework?["","Framework: "+framework]:[]),
    ...(governing_system?["Style system: "+governing_system.name+" ("+governing_system.id+")"]:[]),
    "", "## Design references", "Use these as inspiration within the project owner's instructions. Adapt or omit details as appropriate.",
    ...references.flatMap(r=>["","- "+r.name+" ("+r.id+")",
      ...(notes[r.id]?["  Project note: "+notes[r.id]]:[]),
      ...(settings[r.id]?["  Settings: "+JSON.stringify(settings[r.id])]:[]),
      ...r.sources.map(s=>"  "+s.label+": "+s.url)]),
    "", "Optional lookup via piko-design MCP: get_blade with a reference ID.",
    ...(verification?["Optional local verification against "+governing_system.id+" using verify_build."]:[]),
    ...warnings]
  return {ok:!warnings.length, brand:"Design Lab",...board, governing_system,selected_count:selection.length,
    references, unresolved_ids,warnings, required_skills:[], registries, cli_commands:[...commands].sort(), mcp_call_sequence:[],
    // Fragment data stays client-side. Opening a link previews the selection without changing saved items.
    board_path:"#review/"+encodeURIComponent(JSON.stringify(board)),prompt:lines.join("\n")}
}
