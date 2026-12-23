import {SoundEngine,score} from "./engine.js"
import {chapters,clock,partAt} from "./score.js"
import {createStage,views} from "./stage.js"
import {mount,icon} from "./shell.js"
import {sources} from "./sources.js"
import {renderStudy,showLens,updateStudy} from "./study.js"

const $=id=>document.getElementById(id)
const engine=new SoundEngine()
mount()
const layouts=document.querySelectorAll("[data-layout]")
const modeButtons=[...$("modes").children], chapterButtons=[...$("chapters").children]
const reduced=matchMedia("(prefers-reduced-motion: reduce)")
const standalone=location.protocol==="file:"
let lab=false,focus=false,view=0,chapter=-1,track,raf=0,lastTick=-1,film,hideTimer,noticeTimer
let savedScroll=0,lastUpdate=-Infinity,showStudy=false
let reading=false
const stage=createStage($("surface"),wake)
sources(engine)
let rng=117
const random=()=>(rng=Math.imul(rng,48271)>>>0)/4294967296
document.querySelector(".dust").innerHTML=Array.from({length:216},()=>
  '<i style="left:'+random()*100+'%;top:'+random()*100+'%;opacity:'+random()*.62+';transform:scale('+(.4+random()*.84)+')"></i>'
).join("")
const wave=$("wave"), pen=wave.getContext("2d")
new ResizeObserver(()=>{
  const ratio=Math.min(devicePixelRatio||1,2)
  wave.width=Math.round(wave.clientWidth*ratio);wave.height=Math.round(wave.clientHeight*ratio)
  lastTick=-1;wake()
}).observe(wave)
new IntersectionObserver(([entry])=>{showStudy=entry.isIntersecting;lastUpdate=-Infinity;wake()}).observe($("study"))

function drawWave(t){
  const {width:w,height:h}=wave
  if(!w)return
  const count=Math.max(1,Math.floor(wave.clientWidth/4))
  const bars=engine.live?engine.frame.spectrum:track.bars
  const progress=engine.live?1:t/track.duration
  pen.clearRect(0,0,w,h)
  const tint=chapters[chapter].color
  for(let i=0;i<count;i++){
    const ratio=i/count
    const value=bars?bars[Math.floor(ratio*bars.length)]/(engine.live?1:255):0
    const m=bars?h*(.066+.86*value**1.53):2
    pen.fillStyle=ratio<progress?tint:track===score && Math.floor(ratio*7)===chapter?"#c6c8c4":"#75848b"
    pen.fillRect(ratio*w,(h-m)/2,w/count*.5,m)
  }
  if(!engine.live){
    pen.fillStyle=tint
    pen.fillRect((w-2)*progress,0,2,h)
  }
}
function wake(){
  if(!raf&&!document.hidden)raf=requestAnimationFrame(tick)
}
function tick(now){
  raf=0
  const time=engine.time, f=engine.analyse(now)
  const index=engine.track===score?partAt(time):0
  if(index!==chapter||track!==engine.track)describe()
  if(film?.open){
    if(film.draw(now,f)||engine.playing)wake()
    return
  }
  const motion=stage.draw({now,time,index,palette:[chapters[index].color,chapters[index].second],
    playing:engine.playing,frame:f,version:engine.revision})
  const stamp=Math.floor(time*30)
  if(stamp!==lastTick || engine.live){
    lastTick=stamp; drawWave(time)
    $("seek").value=time
    if($("time").textContent!==clock(time)){
      $("time").textContent=clock(time)
      $("seek").setAttribute("aria-valuetext",clock(time)+" of "+clock(track.duration))
    }
  }
  if(lab && showStudy && now-lastUpdate>55){
    updateStudy(engine,time,f);lastUpdate=now
  }
  if(engine.playing||motion)wake()
}
function describe(){
  const replaced=track!==engine.track
  track=engine.track
  const original=track===score
  chapter=original?partAt(engine.time):0
  const c=chapters[chapter], color=document.documentElement.style
  color.setProperty("--tint",c.color);color.setProperty("--sea",c.second)
  document.body.classList.toggle("external",!original)
  document.body.classList.toggle("live",engine.live)
  document.title=(lab?"Sound Lab":"Visualizer")+" · Discrete Math | xMella.me"
  $("eyebrow").innerHTML=original?(lab?icon("c"+chapter)+"Chapter 0"+(chapter+1)+" / "+c.subject:icon("record")+"Original score"):
    (engine.live?icon("lab")+"Live input":icon("record")+"Local track")
  $("title").textContent=lab&&original?c.title:track.name
  $("title").title=$("title").textContent
  $("metadata").innerHTML=original?(lab?c.formula:'Deep house · Dub techno <i></i> <span>120 BPM</span>'):
    engine.live?"Analysis only · Monitoring off":"On this device <i></i> <span>"+clock(track.duration)+"</span>"
  $("intro").textContent=original?c.intro:views[view][2]
  $("index").textContent=original?(lab?"Now playing":"0"+(chapter+1)+" / 07"):engine.live?"LIVE":"FILE"
  $("playing").textContent=original?(lab?"Cardinality":c.title):views[view][0]
  $("formula").textContent=original?(lab?"120 BPM  ·  4/4":c.formula):engine.live?"Input spectrum":"Local audio"
  $("seek").max=engine.live?1:track.duration
  $("seek").setAttribute("aria-valuetext",engine.live?"Live":clock(engine.time)+" of "+clock(track.duration))
  $("duration").textContent=engine.live?"LIVE":clock(track.duration)
  $("prev").title=original?"Previous chapter":"Back 10 seconds"
  $("next").title=original?"Next chapter":"Forward 10 seconds"
  for(const id of ["prev","next"])$(id).setAttribute("aria-label",$(id).title)
  $("cue").textContent=original?c.cue:views[view][2]
  $("learn").querySelector("span").textContent=lab?(original?"Study this chapter":"Read the signal"):original?"Explore the math":"Explore the signal"
  chapterButtons.forEach((b,i)=>b.setAttribute("aria-current",String(chapter===i)))
  if(lab && (!reading || replaced))renderStudy(engine,chapter,view)
  stage.invalidate();lastTick=-1;lastUpdate=-Infinity
}
function select(n){
  view=n
  modeButtons.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===n)))
  stage.select(n);showLens(n)
  $("gesture").innerHTML=icon("orbit")+views[n][1]
  if(engine.track!==score){
    $("playing").textContent=views[n][0]
    $("cue").textContent=$("intro").textContent=views[n][2]
  }
}
function pressed(id,value){$(id).setAttribute("aria-pressed",String(value))}
function controls(){
  const active=engine.playing||engine.pending
  const symbol=icon(engine.live?"stop":active?"pause":"play")
  const text=engine.live?"Disconnect":active?"Pause":"Play"
  $("play").innerHTML=symbol+text
  $("mini").innerHTML=symbol; $("mini").title=text
  $("mini").setAttribute("aria-label",text)
  $("mute").innerHTML=icon(engine.muted?"mute":"volume")
  $("volume").value=Math.round(engine.level*100)
  $("volume").style.setProperty("--v",engine.level*100+"%")
  pressed("mute",engine.muted);pressed("repeat",engine.repeat)
  pressed("loopPart",engine.section!==null)
  document.body.classList.toggle("passage",engine.section!==null)
  document.body.classList.toggle("repeating",engine.repeat)
  if(track!==engine.track||chapter!==(engine.track===score?partAt(engine.time):0))describe()
  if(lab)updateStudy(engine,engine.time,engine.frame)
  if(engine.pending)$("notice").textContent="Preparing audio…"
  else if($("notice").textContent==="Preparing audio…")$("notice").textContent=""
  if(focus)reveal()
  stage.invalidate();lastTick=-1;lastUpdate=-Infinity;wake()
}
engine.addEventListener("change",controls)
engine.addEventListener("problem",e=>{
  clearTimeout(noticeTimer)
  $("notice").textContent=e.detail
  noticeTimer=setTimeout(()=>$("notice").textContent="",6500)
})
function skip(step){
  if(engine.live)return
  engine.seek(track===score?(chapter+step+7)%7*8:engine.time+10*step)
}
$("prev").onclick=()=>skip(-1)
$("next").onclick=()=>skip(1)
$("play").onclick=$("mini").onclick=()=>engine.toggle()
$("volume").oninput=e=>engine.volume(e.target.valueAsNumber/100,e.target.value==="0")
$("mute").onclick=()=>engine.volume(engine.level||.8,!engine.muted)
$("seek").oninput=e=>engine.seek(e.target.valueAsNumber)
$("repeat").onclick=()=>engine.setLoop(!engine.repeat)
function loopChapter(){
  engine.setLoop(false,engine.section===null?chapter:null)
}
$("loopPart").onclick=loopChapter
const lessonIndex=()=>Number($("study").dataset.lesson)
$("hold").onclick=()=>{
  const index=lessonIndex()
  if(engine.section===index){engine.setLoop(false);return}
  engine.setLoop(false,index)
  engine.seek(index*8);engine.play()
}
$("listen").onclick=()=>{
  if(engine.track===score && !engine.playing && (engine.time>=56 || partAt(engine.time)!==lessonIndex()))engine.seek(lessonIndex()*8)
  engine.toggle()
}
function readLesson(n){
  reading=true
  renderStudy(engine,(n+7)%7,view)
  $("study").scrollIntoView({block:"start"})
}
$("earlier").onclick=()=>readLesson(lessonIndex()-1)
$("later").onclick=()=>readLesson(lessonIndex()+1)
$("returnStage").onclick=()=>{scrollTo(0,0);$("surface").focus({preventScroll:true})}
document.addEventListener("scroll",()=>{
  if(!lab||focus)return
  const top=$("study").getBoundingClientRect().top
  const next=top<innerHeight*.76
  if(reading && !next && lessonIndex()!==chapter)renderStudy(engine,chapter,view)
  reading=next
},{passive:true})
modeButtons.forEach((btn,i)=>btn.onclick=()=>select(i))
chapterButtons.forEach((btn,i)=>btn.onclick=()=>{
  engine.seek(i*8)
  if(lab && reading && lessonIndex()!==i)renderStudy(engine,i,view)
})

function reveal(){
  clearTimeout(hideTimer)
  document.body.classList.remove("conceal")
  if(engine.playing && focus && !reduced.matches)hideTimer=setTimeout(()=>document.body.classList.add("conceal"),3200)
}
function immersive(on){
  if(focus===on)return
  focus=on
  if(on)savedScroll=scrollY
  document.body.classList.toggle("immersive",on)
  document.querySelector("header").inert=on
  $("study").inert=on
  $("focus").innerHTML=icon(on?"collapse":"expand")
  pressed("focus",on)
  $("focus").setAttribute("aria-label",on?"Exit immersive view":"Immersive view (F)")
  $("focus").title=$("focus").getAttribute("aria-label")
  reveal()
  if(!on)scrollTo(0,savedScroll)
  stage.invalidate()
}
async function toggleFocus(){
  if(focus){
    if(document.fullscreenElement)await document.exitFullscreen().catch(()=>{})
    immersive(false)
  }else{
    immersive(true)
    try{await $("player").requestFullscreen?.()}catch{/* CSS fallback remains interactive. */}
  }
}
$("focus").onclick=toggleFocus
for(const key of ["pointermove","focusin","keydown","pointerdown"])$("player").addEventListener(key,()=>{if(focus)reveal()})
document.addEventListener("fullscreenchange",()=>{if(!document.fullscreenElement)immersive(false)})
document.addEventListener("visibilitychange",()=>{
  if(document.hidden){cancelAnimationFrame(raf);raf=0}
  else stage.invalidate()
})

function route(){
  const url=new URL(location.href)
  const route=standalone?url.hash.slice(1):url.pathname
  const wantFilm=route.endsWith("film.html")||route==="film"
  if(!wantFilm && film?.open)film.close()
  if(!wantFilm || !track)lab=route==="lab"||/\/discrete(?:\/|$)/.test(route)
  reading=false
  document.body.classList.toggle("lab",lab)
  for(const a of layouts){
    if((a.dataset.layout==="lab")===lab)a.setAttribute("aria-current","page")
    else a.removeAttribute("aria-current")
  }
  $("study").hidden=!lab
  describe();controls()
  if(wantFilm)openFilm()
}
function navigate(link){
  const to=link.getAttribute("href")
  if(new URL(to,location.href).href!==location.href)history.pushState({studio:true},"",to)
  route()
  scrollTo(0,0)
}
async function openFilm(){
  try{
    const {createFilm}=await import("./film.js")
    if(standalone?location.hash!=="#film":!location.pathname.endsWith("/film.html"))return
    film??=createFilm(engine,wake,()=>{
      if(history.state?.studio)history.back()
      else {history.replaceState(null,"",layouts[0].getAttribute("href"));route()}
    })
    film.show()
  }catch(e){engine.error("The film could not be loaded.");console.error(e)}
}
for(const link of [...layouts,$("movie")]){
  if(standalone)link.href="#"+(link.dataset.layout||"film")
  link.onclick=e=>{
    if(e.ctrlKey||e.shiftKey||e.metaKey||e.altKey)return
    e.preventDefault();navigate(link)
  }
}
$("learn").onclick=()=>{
  if(!lab){navigate(layouts[1]);return}
  $("study").scrollIntoView({behavior:reduced.matches?"instant":"smooth",block:"start"})
}
addEventListener("popstate",route)
document.addEventListener("keydown",e=>{
  if(e.defaultPrevented||e.ctrlKey||e.altKey||e.metaKey||$("sources").open||$("film").open||e.target.closest("input,select,textarea"))return
  const key=e.key.toLowerCase()
  if(e.code==="Space"&&!e.target.closest("button,a")){e.preventDefault();engine.toggle()}
  else if(key==="arrowright"||key==="arrowleft"){e.preventDefault();skip(key==="arrowright"?1:-1)}
  else if(key==="m"&&!engine.live)$("mute").click()
  else if(key==="f")toggleFocus()
  else if(key==="escape"&&focus)toggleFocus()
  else if(/^[1-5]$/.test(key))select(Number(key)-1)
})
select(0)
route()
