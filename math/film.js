import {MotionRenderer,CLIPS,CREDITS,VOICEOVER_CUES,getClipAt,getCueAt} from "./film-art.js"
import {icon} from "./shell.js"
import {clock} from "./score.js"

// The original film is a companion view. Its 180-second animation clock can
// scrub independently while the current mix continues through the same bus.
export function createFilm(engine,wake,back){
  const $=id=>document.getElementById(id)
  const dialog=$("film")
  dialog.innerHTML=`<div class="dlghead"><h2>The Hidden Code</h2>
    <button class="icon outline" aria-label="Close film" id="exitFilm">${icon("close")}</button></div>
    <div id="cinema">
      <canvas width="1920" height="1080" id="movieCanvas" aria-label="The Hidden Code, an illustrated tour of discrete mathematics"></canvas>
      <p id="caption"></p>
      <div class="filmrow">
        <button id="filmPlay" class="solid icon"></button><time id="filmTime">0:00</time>
        <input type="range" min="0" max="180" value="0" step="0.05" id="filmSeek" aria-label="Film position">
        <time>3:00</time><button id="fullFilm" class="icon" aria-label="Film fullscreen">${icon("expand")}</button>
      </div>
    </div>
    <div class="filmrow filmoptions">
      <select id="scenes" aria-label="Film scenes">${CLIPS.map(c=>`<option value="${c.start}">${c.num} · ${c.title}</option>`).join("")}</select>
      <button id="cc" aria-pressed="true" aria-label="Captions">CC</button>
      <select id="speed" aria-label="Animation speed">${[.5,.75,1,1.25,1.5,2].map(v=>`<option value="${v}" ${v===1?"selected":""}>${v}×</option>`).join("")}</select>
      <button id="rec">Record WebM</button>
    </div>
    <p id="soundtrack" class="note"></p>
    <details><summary>Transcript</summary>${VOICEOVER_CUES.map(c=>`<button data-time="${c.start}"><time>${clock(c.start)}</time>${c.text}</button>`).join("")}</details>
    <details><summary>Film references</summary>${CREDITS.map(c=>`<a href="${c.url}" rel="noopener noreferrer" target="_blank">${c.title} · ${c.author}</a>`).join("")}</details>`
  const canvas=$("movieCanvas")
  const renderer=new MotionRenderer(canvas)
  let t=0,last=0,running=false,lastCue=-1,recorder,lastClip=-1,recording
  function buttons(){
    $("filmPlay").innerHTML=icon(running?"pause":"play")
    $("filmPlay").setAttribute("aria-label",running?"Pause film":"Play film")
    $("rec").hidden=engine.live || !window.MediaRecorder || !canvas.captureStream || !MediaRecorder.isTypeSupported("video/webm")
    $("soundtrack").textContent=engine.live?"Live input · Analysis only":"Soundtrack · "+engine.track.name+"  /  The film uses the current mix on repeat. Scrubbing moves the film only."
  }
  const sync=()=>{
    if(!dialog.open)return
    if(!engine.live)running=engine.playing
    buttons();wake()
  }
  function finish(){
    if(recorder?.state==="recording")recorder.stop()
    renderer.burnCaptions=false
    $("rec").textContent="Record WebM"
  }
  function seek(v){
    t=Math.max(0,Math.min(v,180))
    last=performance.now()
    wake()
  }
  function toggle(){
    if(t>=180)seek(0)
    if(!engine.live)engine.toggle()
    else{running=!running;buttons()}
    last=performance.now();wake()
  }
  function draw(now,f){
    if(running){
      t=Math.min(180,t+Math.max(0,now-last)/1000*Number($("speed").value))
      if(t>=180){running=false;finish();if(!engine.live)engine.pause();buttons()}
    }
    last=now
    renderer.render(t,{subBass:f.bass,mids:f.mid,highs:f.high,isBeat:f.beat},!running&&t===0)
    $("filmTime").textContent=clock(t)
    $("filmSeek").value=t
    const cue=getCueAt(t),clip=getClipAt(t)
    if(lastCue!==cue?.id){
      $("caption").textContent=cue?.text||""
      lastCue=cue?.id
    }
    if(lastClip!==clip.num){
      $("scenes").value=clip.start; lastClip=clip.num
    }
    return running
  }
  $("exitFilm").onclick=back
  dialog.oncancel=e=>{e.preventDefault();back()}
  $("filmPlay").onclick=toggle
  $("filmSeek").oninput=e=>seek(+e.target.value)
  $("scenes").onchange=e=>seek(+e.target.value)
  for(const b of dialog.querySelectorAll("[data-time]"))b.onclick=()=>{seek(+b.dataset.time);dialog.scrollTop=0}
  $("cc").onclick=()=>{
    $("caption").hidden=!$("caption").hidden
    $("cc").setAttribute("aria-pressed",String(!$("caption").hidden))
    renderer.burnCaptions=recorder?.state==="recording" && !$("caption").hidden
    wake()
  }
  $("fullFilm").hidden=!$("cinema").requestFullscreen
  $("fullFilm").onclick=()=>document.fullscreenElement?document.exitFullscreen():$("cinema").requestFullscreen().catch(()=>{})
  dialog.onkeydown=e=>{
    if(e.target.closest("select,input")||e.ctrlKey||e.metaKey)return
    const k=e.key.toLowerCase()
    if(k===" "&&!e.target.closest("button")){e.preventDefault();toggle()}
    if(k==="c")$("cc").click()
    if(k==="f")$("fullFilm").click()
    if(k==="arrowleft"||k==="arrowright"){
      e.preventDefault()
      seek(CLIPS[(getClipAt(t).num+(k==="arrowleft"?9:0))%11].start)
    }
  }
  $("rec").onclick=()=>{
    if(recorder?.state==="recording"){finish();return}
    try{
      const audio=engine.recordingTap()
      const video=canvas.captureStream(30)
      const stream=new MediaStream([...video.getVideoTracks(),...audio.stream.getAudioTracks()])
      const parts=[]
      recording=audio
      recorder=new MediaRecorder(stream,{mimeType:"video/webm"})
      recorder.ondataavailable=e=>{if(e.data.size)parts.push(e.data)}
      recorder.onstop=()=>{
        stream.getTracks().forEach(t=>t.stop())
        audio.release()
        const link=document.createElement("a")
        link.href=URL.createObjectURL(new Blob(parts,{type:"video/webm"}))
        link.download="The Hidden Code.webm"
        link.click();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
      }
      renderer.burnCaptions=!$("caption").hidden
      recorder.start()
      $("rec").textContent="Save WebM"
      if(!running)toggle()
    }catch{
      recording?.release();finish()
      $("soundtrack").textContent="Recording unavailable in this browser."
    }
  }
  return {
    get open(){return dialog.open},
    show(){
      if(dialog.open)return
      dialog.showModal();dialog.scrollTop=0
      engine.setLoop(engine.repeat,engine.section,true)
      running=engine.playing;last=performance.now()
      engine.addEventListener("change",sync)
      buttons();wake()
    },
    draw,
    close(){
      finish()
      if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
      engine.removeEventListener("change",sync)
      dialog.close()
      engine.setLoop(engine.repeat,engine.section,false)
      wake()
    }
  }
}
