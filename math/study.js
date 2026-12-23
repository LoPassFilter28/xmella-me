import {chapters} from "./score.js"
import {views} from "./stage.js"
import {score} from "./engine.js"
import {icon} from "./shell.js"
import {figure} from "./figures.js"

const $=id=>document.getElementById(id)
const attempts=chapters.map(c=>c.initial)

export function renderStudy(engine,index,view){
  const c=chapters[index], original=engine.track===score
  $("study").dataset.lesson=index
  $("study").style.setProperty("--tint",c.color)
  $("study").style.setProperty("--sea",c.second)
  $("lesson").textContent="0"+(index+1)+" / "+c.label
  $("figure").hidden=!original
  $("chapterTag").textContent=original?"Listening guide  /  0"+(index+1)+"  ·  "+c.subject:"Signal analysis"
  $("studytitle").textContent=original?c.heading:"What shape does a sound make?"
  $("theory").textContent=original?c.text:"A microphone or file supplies a sequence of samples. A Fourier transform breaks each short window into frequencies. Lower tones appear on the left of the spectrum and higher tones on the right."
  $("music").textContent=original?c.music:"Compare the kick with a cymbal or the sound of a spoken S. Watch which band rises first and how long it takes to fall. The phase view also reveals how much the left and right channels differ."
  $("prompt").textContent=original?c.trial:"The seven illustrated chapters follow Cardinality, the original 56-second score."
  $("choices").replaceChildren()
  $("answer").hidden=!original
  if(original){
    const choose=i=>{
      if(i!==null)attempts[index]=index===0?attempts[index]^(1<<i):i
      const a=attempts[index]
      $("figure").innerHTML=figure(index,a)
      ;[...$("choices").children].forEach((b,j)=>b.setAttribute("aria-pressed",index===0?!!(a&(1<<j)):a===j))
      $("answer").textContent=c.solve(a)
    }
    for(const [i,name] of c.choices.entries()){
      const b=document.createElement("button")
      b.textContent=name; b.onclick=()=>choose(i)
      $("choices").append(b)
    }
    choose(null)
  }else{
    const b=document.createElement("button")
    b.textContent="Open Cardinality"
    b.onclick=()=>{engine.switchTo(score);window.scrollTo(0,0)}
    $("choices").append(b)
  }
  $("figureTitle").textContent=original?c.part:"Frequency spectrum"
  $("hold").hidden=!original
  $("diagram").replaceChildren()
  if(original){
    for(let i=0;i<4;i++){
      const row=document.createElement("button")
      row.className="bar"
      row.title="Jump to bar "+(i+1)
      row.setAttribute("aria-label",row.title+". "+c.part+" on steps "+c.hits(i).join(", ")+". "+c.rows[i])
      row.innerHTML='<span>0'+(i+1)+'</span><span class="grid">'+Array.from({length:16},(_,j)=>'<i class="'+(c.hits(i).includes(j)?"on":"")+'"></i>').join("")+'</span><span>'+c.rows[i]+'</span>'
      row.onclick=()=>{engine.seek(index*8+2*i);engine.play()}
      $("diagram").append(row)
    }
  }else $("diagram").innerHTML='<canvas id="spectrum" width="800" height="200"></canvas>'
  $("diagramnote").textContent=original?
    "Choose a row to hear that bar in the mix. Each cell is a sixteenth note, numbered 0–15. Colored cells mark attacks before swing and echo.":
    "Each column shows the strongest FFT bin in a logarithmic band from 30 Hz to 18 kHz."
  showLens(view)
  updateStudy(engine,engine.time,engine.frame)
}
export function showLens(view){
  $("lens").textContent=views[view][0]
  $("mapping").textContent=views[view][2]
}
export function updateStudy(engine,time,f){
  const index=Number($("study").dataset.lesson)
  const here=engine.track!==score || time>=index*8 && time<(index+1)*8
  const action=engine.live?"Disconnect":engine.playing?"Pause":engine.track===score?"Play chapter":"Play"
  if($("listen").dataset.action!==action){
    $("listen").innerHTML=icon(engine.live?"stop":engine.playing?"pause":"play")+action
    $("listen").dataset.action=action
  }
  if(engine.track===score){
    const step=Math.max(0,Math.floor((time-index*8-.04)*8))
    for(const [i,b] of [...$("diagram").children].entries()){
      const active=here && i===Math.floor(step/16)&&time<56
      b.classList.toggle("active",active)
      const last=b.querySelector(".cursor")
      const next=active?b.querySelector(".grid").children[step%16]:null
      if(last!==next){last?.classList.remove("cursor");next?.classList.add("cursor")}
    }
    const loop=engine.section===index
    if($("hold").getAttribute("aria-pressed")!==String(loop)){
      $("hold").innerHTML=icon("repeat")+(loop?"End loop":"Loop & listen")
      $("hold").setAttribute("aria-pressed",loop)
    }
  }else{
    const ctx=$("spectrum").getContext("2d")
    ctx.clearRect(0,0,800,200)
    ctx.fillStyle=chapters[0].color
    f.spectrum.forEach((v,i)=>ctx.fillRect(i*8.33,200,5,-Math.max(1,v*196)))
  }
  $("level").textContent=engine.playing?(f.rms?Math.round(20*Math.log10(f.rms)):"−∞")+" dBFS RMS":"Paused"
  document.querySelectorAll("#meters i").forEach((el,i)=>el.style.setProperty("--v",(100*f[["bass","mid","high"][i]])+"%"))
}
