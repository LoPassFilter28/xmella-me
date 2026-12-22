import {initial, cardinality, tracks, chapters, selectPatch, renderSound} from "../discrete/studio.js?v=2"
import {instruments} from "./stage.js"
import {sculpture} from "./sculpture.js"
import {envelope} from "./waveform.js"

const $ = id => document.getElementById(id)
const audio = $("audio"), seek = $("seek"), player = $("player"), library = $("library")
const paint = instruments(toggle)
const sections = [
  ["Sets","Power Set Dub","|𝒫(B)| = 2⁴ = 16","The subsets of four notes shape the opening dub chords.","#ffad70","#55e6dc",
    '<circle cx="12" cy="8.5" r="6"/><circle cx="8.5" cy="14.5" r="6"/><circle cx="15.5" cy="14.5" r="6"/>'],
  ["Sequences","Fibonacci Echo","Fₙ = Fₙ₋₁ + Fₙ₋₂","Fibonacci numbers set the bass pattern against a dotted eighth-note echo.","#64d6ff","#ffb159",
    '<path d="M13 13a1 1 0 0 1-2 0 2 2 0 0 1 4 0 3.5 3.5 0 0 1-7 0 5.5 5.5 0 0 1 11 0 8.5 8.5 0 0 1-17 0A11 11 0 0 1 15 2"/>'],
  ["Logic","Truth Table","(p ∨ r) ∧ ¬q","The truth table opens and closes a gate on the percussion.","#cf9bff","#70e3e4",
    '<circle cx="8.5" cy="12" r="6.75"/><circle cx="15.5" cy="12" r="6.75"/><path d="m10 8 4 4-4 4"/>'],
  ["Graphs","Six Vertices","K₆  ·  15 edges","The lead follows a walk through a graph over a six-voice pad.","#6aefbf","#ffd386",
    '<path d="m12 2 9 5v10l-9 5-9-5V7zm0 0v20M3 7l18 10M3 17 21 7M3 7l9 15 9-15ZM3 17 12 2l9 15Z"/>'],
  ["Combinations","Rhodes in Six","3! = 6","The electric piano cycles through all six ways to order three notes.","#ff859b","#ffa653",
    '<path d="M3 4h18v16H3zm6 0v16m6-16v16M3 10h18M3 15h18"/><path d="M4 5h4v4H4zm6 6h4v3h-4zm6 5h4v3h-4z" fill="currentColor"/>'],
  ["Functions","Mirror Shift","f⁻¹ ∘ f = I","A mirrored bass and treble pattern meets a melody shifted by ten steps.","#ffdb75","#83b5fe",
    '<path d="M2 12C2 2 9 6 12 12s10 10 10 0-7-6-10 0-10 10-10 0Z"/>'],
  ["Boolean","Binary Finale","D5E8₁₆","A sixteen-bit pattern sets the last chord stabs before the echo fades.","#49e6d1","#ea82ee",
    '<path d="m12 2 9 5v10l-9 5-9-5V7Zm0 20V12L3 7m9 5 9-5M3 17l9-5 9 5M12 2v10"/>']
]
const colors = sections.map(s=>s.slice(4,6))
let current, part=-1, token=0, url, bars=envelope, waveWidth=0
let ctx, fft, samples, gain, level=0, sheen=0, frame, immersive=false
let duration=56, playing=false, ready=false, queued=false, pendingTime=0, failed=false
let lastTick=-1
const wave = $("wave"), pen=wave.getContext("2d")
const clamp = x=>Math.min(1,Math.max(0,x))
const format = sec=>Math.floor(sec/60)+":"+String(Math.floor(sec%60)).padStart(2,"0")
const scene = sculpture($("geometry"),()=>[audio.currentTime,level,sheen],colors[0])
let rnd=850
const rand=()=> (rnd=Math.imul(rnd,48271)>>>0)/4294967296
document.querySelector(".dust").innerHTML=Array.from({length:170},()=>
  `<i style="left:${rand()*100}%;top:${rand()*100}%;opacity:${rand()*.62};transform:scale(${.4+rand()*.75})"></i>`
).join("")

function soundGraph(){
  if (!ctx && (window.AudioContext || window.webkitAudioContext)) {
    ctx=new (window.AudioContext || window.webkitAudioContext)()
    fft=ctx.createAnalyser()
    fft.fftSize=2048
    fft.smoothingTimeConstant=.67
    samples=new Uint8Array(fft.frequencyBinCount)
    gain=ctx.createGain()
    ctx.createMediaElementSource(audio).connect(fft).connect(gain).connect(ctx.destination)
    audio.volume=1
    volume()
  }
  if(ctx && ctx.state!=="running")ctx.resume().catch(()=>{})
}
function volume(){
  const v=Number($("volume").value)/100, muted=$("mute").getAttribute("aria-pressed")==="true"
  if(gain)gain.gain.setTargetAtTime(muted?0:v,ctx.currentTime,.016)
  else audio.volume=muted?0:v
}
function drawWave(){
  const w=wave.width,h=wave.height, n=Math.floor(waveWidth/4.25)
  if(!n)return
  const t=clamp((ready ? audio.currentTime : pendingTime)/duration), scale=w/n
  pen.clearRect(0,0,w,h)
  for(let i=0;i<n;i++){
    const q=bars[Math.floor(i*bars.length/n)]/255
    const a=h*(.08+.84*q*q)
    pen.fillStyle=i/n<=t ? sections[part][4] : "#82929691"
    pen.fillRect(i*scale,(h-a)*.5,Math.max(1,scale*.52),a)
  }
  pen.fillStyle=sections[part][4]
  pen.fillRect(t*(w-3),0,3,h)
}
new ResizeObserver(()=>{
  waveWidth=wave.clientWidth
  wave.width=waveWidth*2
  wave.height=wave.clientHeight*2
  if(part>=0)drawWave()
}).observe(wave)
function update(){
  const i=sections[part]
  const isSet=current===cardinality
  document.documentElement.style.setProperty("--tint",i[4])
  document.documentElement.style.setProperty("--sea",i[5])
  $("position").textContent=isSet ? "0"+(part+1)+" / 07" : "Loop"
  $("part").textContent=isSet?i[1]:current.moduleName
  $("formula").textContent=isSet ? i[2] : current.family
  $("explanation").textContent=i[3]
  $("mini").textContent=playing?"Pause":"Play"
  $("mini").setAttribute("aria-label",playing?"Pause":"Play")
  for(const [index,btn] of [...$("movements").children].entries())btn.setAttribute("aria-current",String(index===part))
  scene.update(part,colors[part],playing)
  paint({name:current.name,palette:colors[part],playing,focus:immersive})
}
function sync(force=true){
  const t=ready ? audio.currentTime : pendingTime
  const index=current===cardinality ? Math.min(6, Math.floor(t/8)) : Math.max(0,chapters.findIndex(x=>x.moduleId===current.module))
  if(index!==part){part=index;update()}
  const tick=Math.floor(t*30)
  if(!force && tick===lastTick)return
  lastTick=tick
  seek.value=t
  if(force || $("time").textContent!==format(t)){
    seek.setAttribute("aria-valuetext",format(t)+" of "+format(duration))
    $("time").textContent=format(t)
  }
  drawWave()
}
function tick(){
  frame=0
  if(!playing||document.hidden)return
  if(fft){
    fft.getByteFrequencyData(samples)
    let low=0,high=0
    for(let i=1;i<=6;i++)low+=samples[i]
    for(let i=120;i<300;i++)high+=samples[i]
    level+=(clamp((low/6-96)/145)-level)*.36
    sheen+=(clamp(high/180/110)-sheen)*.32
  }
  sync(false)
  frame=requestAnimationFrame(tick)
}
function running(on){
  playing=on
  if(!playing){level=0;sheen=0}
  if(immersive)showControls()
  update()
  cancelAnimationFrame(frame)
  sync()
  if(on)tick()
}
function seekTo(t){
  pendingTime=Math.max(0,Math.min(duration,t))
  if(ready)audio.currentTime=pendingTime
  sync()
  scene.update(part,colors[part],playing)
}
function toggle(){
  if(!audio.paused){audio.pause();return}
  soundGraph()
  if(failed){load(current,true);return}
  if(!url){
    queued=!queued
    $("status").textContent=queued?"Starting playback…":"Preparing sound…"
    return
  }
  if(audio.ended || audio.currentTime>=duration-.01)seekTo(0)
  const id=token
  audio.play().catch(e=>{
    if(id!==token || e.name==="AbortError")return
    $("status").textContent="Playback stopped. Try Play again or choose another track."
    running(false)
  })
}
function skip(step){
  if(current===cardinality)seekTo(8*((part+7+step)%7))
  else load(tracks[(tracks.indexOf(current)+step+tracks.length)%tracks.length],playing)
}
function measure(buffer){
  const data=new Int16Array(buffer,44)
  const size=Math.floor(data.length/480)
  return Array.from({length:480},(_,i)=>{
    let power=0
    for(let j=0;j<size;j+=8)power+=(data[i*size+j]/32768)**2
    return Math.round(255*clamp(Math.sqrt(power*8/size)*1.9))
  })
}
async function load(track,resume=false) {
  const id=++token
  ready=false; failed=false; queued=resume; pendingTime=0
  level=0; sheen=0
  audio.pause()
  cancelAnimationFrame(frame)
  playing=false
  audio.removeAttribute("src")
  audio.load()
  if(url){URL.revokeObjectURL(url);url=null}
  current=track
  const set=track===cardinality
  $("status").textContent=set?"":"Rendering sound…"
  document.title=track.name+" · Discrete Math Visualizer | xMella.me"
  $("style").textContent=track.style
  $("edition").textContent=set ? "Seven-part set" : "Sound Lab"
  $("bpm").textContent=track.bpm+" BPM"
  $("movements").hidden=$("explanation").hidden=!set
  $("prev").setAttribute("aria-label",$("prev").title=set?"Previous chapter":"Previous track")
  $("next").setAttribute("aria-label",$("next").title=set?"Next chapter":"Next track")
  document.body.classList.toggle("patch",!set)
  for(const b of $("choices").children)b.setAttribute("aria-current",String(b.dataset.id===current.id))
  duration=Number(track.duration)
  $("duration").textContent=format(duration)
  seek.max=duration
  part=-1
  bars=set?envelope:[0]
  sync()
  selectPatch(track)
  try {
    // Blobs allow exact chapter seeks even on hosts without byte ranges.
    const file=await renderSound(track)
    if(id!==token)return
    if(!set){
      const data=await file.arrayBuffer()
      if(id!==token)return
      bars=measure(data)
    }
    url=URL.createObjectURL(file)
    audio.onloadedmetadata=()=>{
      if(id!==token || audio.currentSrc!==url)return
      ready=true
      $("status").textContent=""
      if(pendingTime>0)seekTo(pendingTime)
      drawWave()
    }
    audio.src=url
    if(queued){queued=false;toggle()}
  } catch {
    if(id===token)playbackError()
  }
}
function playbackError(){
  failed=true
  $("status").textContent="Audio unavailable. Press Play to retry."
  running(false)
}
let savedScroll=0
let fadeTimer
function showControls(){
  clearTimeout(fadeTimer)
  player.classList.remove("unobstructed")
  if(playing && immersive && !matchMedia("(prefers-reduced-motion: reduce)").matches){
    fadeTimer=setTimeout(()=>player.classList.add("unobstructed"),3200)
  }
}
async function focusView(){
  const enter=!immersive
  if(enter)savedScroll=window.scrollY
  if(enter && player.requestFullscreen){
    try { await player.requestFullscreen() } catch {}
  } else if(!enter && document.fullscreenElement){
    await document.exitFullscreen().catch(()=>{})
  }
  setFocus(enter)
}
function setFocus(on){
  if(on===immersive)return
  immersive=on
  document.body.classList.toggle("immersive",on)
  document.querySelector("header").inert=on
  showControls()
  if(!on)window.scrollTo(0,savedScroll)
  $("focus").setAttribute("aria-pressed",String(on))
  $("focus").querySelector("path").setAttribute("d",on?"M4 9h5V4m6 0v5h5M4 15h5v5m6 0v-5h5":"M9 4H4v5m11-5h5v5M4 15v5h5m6 0h5v-5")
  $("focus").title=on?"Exit immersive view":"Immersive view (F)"
  update()
}

const mini=document.createElement("button")
mini.id="mini"
mini.addEventListener("click",toggle)
$("prev").after(mini)
for(const [index,s] of sections.entries()){
  const b=document.createElement("button")
  b.innerHTML=`<svg aria-hidden="true" viewBox="0 0 24 24">${s[6]}</svg><span>${s[0]}</span>`
  b.title=s[1]
  b.setAttribute("aria-label",s[0]+" · "+s[1])
  b.style.setProperty("--chapter",s[4])
  b.addEventListener("click",()=>seekTo(index*8))
  $("movements").append(b)
}
for(const track of tracks){
  const b=document.createElement("button")
  b.className="library-row"+(track===cardinality?" featured":"")
  b.dataset.id=track.id
  const label=document.createElement("small")
  label.textContent=track===cardinality?"Full set · 0:56":track.bpm+" BPM"
  b.append(track.name,label)
  b.addEventListener("click",()=>{
    library.close()
    if(current!==track||!ready)load(track,playing)
  })
  $("choices").append(b)
}
$("browse").addEventListener("click",()=>{library.showModal();library.scrollTop=0})
$("close").addEventListener("click",()=>library.close())
library.addEventListener("click",e=>{
  if(e.target!==library)return
  const rect=library.getBoundingClientRect()
  if(e.clientX<rect.left || e.clientX>rect.right || e.clientY<rect.top || e.clientY>rect.bottom)library.close()
})
$("prev").addEventListener("click",()=>skip(-1))
$("next").addEventListener("click",()=>skip(1))
$("repeat").addEventListener("click",()=>{
  audio.loop=!audio.loop
  $("repeat").setAttribute("aria-pressed",String(audio.loop))
})
$("volume").addEventListener("input",()=>{
  $("mute").setAttribute("aria-pressed",String(Number($("volume").value)===0))
  volume()
})
$("mute").addEventListener("click",()=>{
  const muted=$("mute").getAttribute("aria-pressed")==="true"
  if(muted && !$("volume").valueAsNumber)$("volume").value=80
  $("mute").setAttribute("aria-pressed",String(!muted))
  volume()
})
$("focus").addEventListener("click",focusView)
for (const event of ["pointerdown","pointermove","focusin","keydown"]){
  player.addEventListener(event,()=>{ if(immersive)showControls() },{passive:true})
}
document.addEventListener("fullscreenchange",()=>setFocus(!!document.fullscreenElement))
audio.addEventListener("playing",()=>{$("status").textContent="";running(true)})
audio.addEventListener("pause",()=>running(false))
audio.addEventListener("ended",()=>running(false))
audio.addEventListener("error",()=>{if(audio.hasAttribute("src"))playbackError()})
seek.addEventListener("input",()=>seekTo(Number(seek.value)))
document.addEventListener("keydown",e=>{
  if(library.open || e.ctrlKey || e.altKey || e.metaKey || e.target.matches("input, select, textarea"))return
  if(e.code==="Space" && !e.target.closest("a,button")){e.preventDefault();toggle()}
  else if(e.key==="ArrowRight" || e.key==="ArrowLeft"){e.preventDefault();skip(e.key==="ArrowRight"?1:-1)}
  else if(e.key.toLowerCase()==="m")$("mute").click()
  else if(e.key.toLowerCase()==="f")focusView()
  else if(e.key==="Escape" && immersive)focusView()
})
document.addEventListener("visibilitychange",()=>{
  if(!document.hidden&&playing){cancelAnimationFrame(frame);tick()}
})
window.addEventListener("pagehide",()=>audio.pause())
volume()
load(initial)
