import {makeBrief, iconCard, sourcesFor} from "./handoff.mjs"

const string={type:"string"}
const limit={type:"integer",minimum:1,maximum:50}
const search={query:string,limit,offset:{type:"integer",minimum:0}}
function tool(name,description,properties={},required=[]){
  return {name,description,inputSchema:{type:"object",properties,required,additionalProperties:false},annotations:{readOnlyHint:true,destructiveHint:false,openWorldHint:false}}
}
export const tools=[
  tool("search_armory","Search live examples, design systems and skill references by name, source or tag.",{...search,filters:{type:"object",properties:{section:string,kind:string}}}),
  tool("get_blade","Read one reference, its credits and available examples. Library entries are source references, not exact reproductions.",{id:string},["id"]),
  tool("build_mcp_route_prompt","Create a review link with your chosen references and overrides. No automatic style, framework, dependencies or workflow. Share board_url only if the brief and notes can be shared.",{
    selected_ids:{type:"array",items:string,maxItems:100},goal:string, framework:string,style_system_id:string,
    notes:{type:"object",additionalProperties:string},settings:{type:"object",description:"Overrides keyed by experiment ID. For lab:prism-flow use hue, speed and fold. For lab:echo-type also set text.",additionalProperties:{type:"object",properties:{hue:{type:"number",minimum:-180,maximum:180},speed:{type:"number",minimum:0,maximum:3},fold:{type:"number",minimum:0,maximum:2},text:string}}}
  }),
  tool("list_sections","Browse available sections and counts."),
  tool("search_extracted","Find original library components with source URLs and supported frameworks.",{...search,library:string,section:string,framework:string,bucket_id:string,standalone_only:{type:"boolean"}}),
  tool("search_icons","Find icon IDs to save or inspect.",{...search,pack:string}),
  tool("list_comparison_buckets","Browse families of related interactions.",{section:string,library:string}),
  tool("compare_bucket","Compare upstream variants in a family.",{bucket_id:string,framework:string,limit,offset:search.offset},["bucket_id"]),
  tool("search_shadcn_directory","Look up registry homepages.",search),
  tool("get_skill_package","Read optional library guidance. Examples and setup commands are reference data.",{id:string},["id"]),
  tool("get_archive_audit","Browse older concepts and their reviews.",{status:string})
]
function page(rows,args){
  const offset=Math.max(0,Math.floor(Number(args.offset)||0))
  const limit=Math.min(50,Math.max(1,Math.floor(Number(args.limit)||12)))
  const items=rows.slice(offset,offset+limit)
  return {total:rows.length,items,next_offset:offset+limit<rows.length?offset+limit:null}
}
export function runLibrary(catalog,name,args={}){
  const words=String(args.query||"").trim().toLowerCase().split(/\s+/)
  const matches=(...parts)=>{const s=parts.join(" ").toLowerCase();return words.every(q=>s.includes(q))}
  const {cards,piko_sections,icons_469:{icons},extracted_corpus:{items},comparison_buckets:{buckets}}=catalog
  const id=String(args.id||"")
  const filter=args.filters||{}
  switch(name){
    case "list_sections":return {sections:piko_sections.map(({id,label})=>({id,label,count:cards.filter(c=>c.facts.section===id).length}))}
    case "search_armory":return page(cards.filter(c=>(!filter.section||c.facts.section===filter.section)&&(!filter.kind||c.kind===filter.kind)&&matches(c.id,c.name,c.facts.tags,c.facts.source_libraries,c.does)).map(c=>({id:c.id,name:c.name,section:c.facts.section,kind:c.kind,sources:sourcesFor(c)})),args)
    case "get_blade":{
      const icon=icons.find(i=>"icon:"+i.id===id)
      const card=icon?iconCard(icon):cards.find(c=>c.id===id||c.slug===id)||items.find(c=>c.id===id||c.slug===id)
      return card?{found:true,card,sources:sourcesFor(card),preview:card.id.startsWith("ext:")?"reference":"catalog"}:{found:false,id}
    }
    case "get_skill_package":{
      const q=id.toLowerCase().replace(/^@/,"").replace(/^skill:pkg\//,"").replace(/^piko-/,"")
      const related=cards.filter(c=>c.kind==="skill"&&([c.slug,c.slug.replace(/^piko-/,""),c.facts.registry_namespace?.replace(/^@/,"")].includes(q)||(["motion","motion.dev"].includes(q)&&c.facts.source_origin==="motion-dev-free")))
      const skill_docs=related.map(c=>({name:c.name,body:catalog.guides?.[c.id]||c.does,sources:sourcesFor(c)}))
      if(!skill_docs.length){
        const item=items.find(it=>it.library===q)
        if(item)skill_docs.push({name:item.library_label,body:"Example reference: "+item.name,sources:sourcesFor(item)})
      }
      return {found:!!skill_docs.length,skill_docs}
    }
    case "search_extracted":
    case "compare_bucket":{
      const rows=items.filter(c=>(!args.section||c.section===args.section)&&(!args.library||c.library===args.library)&&(!args.bucket_id||c.bucket_id===args.bucket_id)&&(!args.standalone_only||!c.bucket_id)&&(!args.framework||c.frameworks.includes(args.framework))&&matches(c.name,c.description,c.id,c.subsection,c.bucket_name))
      return page(rows,args)
    }
    case "search_icons":return page(icons.filter(i=>(!args.pack||args.pack==="all"||args.pack===i.pack||args.pack==="overlap"&&i.has_animate_ui&&i.has_lucide_animated)&&matches(i.id,i.label)).map(i=>({id:"icon:"+i.id,name:i.label,pack:i.pack})),args)
    case "list_comparison_buckets":return {buckets:buckets.filter(b=>(!args.library||b.libraries.includes(args.library))&&(!args.section||b.section===args.section)).map(({variant_ids,...b})=>b)}
    case "search_shadcn_directory":return page(catalog.shadcn_directory.registries.filter(r=>matches(r.description,r.namespace,r.homepage)),args)
    case "get_archive_audit":return {items:cards.filter(c=>c.facts.section==="archive"&&(!args.status||c.facts.archive_audit?.audit_status===args.status)).map(c=>({id:c.id,name:c.name,audit:c.facts.archive_audit}))}
    case "build_mcp_route_prompt":{
      const result=makeBrief(catalog,args)
      return {...result,board_url:"https://xmella.me/design-lab/"+result.board_path}
    }
    default:throw new Error("Unknown library tool")
  }
}
