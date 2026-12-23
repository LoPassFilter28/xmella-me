import {score} from "./engine.js"
const $=id=>document.getElementById(id)
const devices=navigator.mediaDevices
const message=text=>$("sourceMessage").textContent=text

export function sources(engine){
  const dialog=$("sources")
  function state(){
    $("local").hidden=!engine.local
    if(engine.local)$("local").querySelector("b").textContent=engine.local.name
    $("end").hidden=!engine.live
    const current=engine.live?(engine.track.tab?"share":"connect"):engine.track===score?"original":"local"
    for(const id of ["original","local","share","connect"])$(id).setAttribute("aria-pressed",id===current)
    $("outputLabel").hidden=engine.live
    $("deviceNote").hidden=engine.live
  }
  async function listDevices(){
    const mic=!!devices?.getUserMedia, tab=!!devices?.getDisplayMedia
    $("connect").disabled=!mic
    $("share").disabled=!tab
    if(!mic)$("connect").querySelector("small").textContent="Requires HTTPS and microphone support."
    if(!tab)$("share").querySelector("small").textContent="Unavailable here. Try a desktop browser."
    let list=[]
    try{list=await devices.enumerateDevices()}catch{}
    const supportsSink=!!window.AudioContext?.prototype.setSinkId
    const fields=[["input","audioinput"],["output","audiooutput"]]
    for(const [id,kind] of fields){
      const select=$(id)
      const previous=id==="input"?select.value:engine.ctx?.sinkId
      select.length=1
      for(const device of list){
        if(device.kind!==kind||!device.deviceId||device.deviceId==="default"||!device.label)continue
        select.add(new Option(device.label,device.deviceId))
      }
      if(previous)select.value=previous
      if(select.selectedIndex===-1)select.selectedIndex=0
    }
    $("inputLabel").hidden=!mic || $("input").length===1
    if(supportsSink && devices?.selectAudioOutput)$("output").add(new Option("Choose another device…","pick"))
    $("output").disabled=!supportsSink||$("output").length===1
    $("deviceNote").textContent=$("output").disabled?"Use your system sound settings to change playback output.":""
  }
  $("source").onclick=()=>{
    message("");state();listDevices()
    dialog.showModal();dialog.scrollTop=0
  }
  $("close").onclick=()=>dialog.close()
  dialog.addEventListener("close",()=>{if(!dialog.open)engine.cancel()})
  dialog.onclick=e=>{
    if(e.target!==dialog)return
    const r=dialog.getBoundingClientRect()
    if(e.clientX<r.left||e.clientY<r.top||e.clientX>r.right||e.clientY>r.bottom)dialog.close()
  }
  const choose=track=>{
    if(engine.track!==track)engine.switchTo(track)
    dialog.close()
  }
  $("original").onclick=()=>choose(score)
  $("local").onclick=()=>choose(engine.local)
  $("end").onclick=()=>{engine.disconnect();dialog.close()}
  async function load(task,text){
    message(text)
    try{if(await task())dialog.close()}
    catch(e){message(e.message)}
  }
  $("connect").onclick=()=>load(()=>engine.connect("input",$("input").value),"Waiting for input permission…")
  $("share").onclick=()=>load(()=>engine.connect("tab"),"Select a tab or screen with audio enabled…")
  $("output").onchange=async e=>{
    try{await engine.setOutput(e.target.value);message("Playback output changed.")}
    catch{message("Output unchanged. Check your device permissions.")}
    listDevices()
  }
  $("browse").onclick=()=>$("file").click()
  function read(file){
    if(!file)return
    if(!dialog.open)$("source").click()
    load(()=>engine.addFile(file),"Opening audio locally…")
  }
  $("file").onchange=e=>{read(e.target.files[0]);e.target.value=""}
  for(const type of ["dragover","dragleave","drop"])document.addEventListener(type,e=>{
    if(!e.dataTransfer.types.includes("Files"))return
    e.preventDefault()
    if($("film").open)return
    const over=type==="dragover"
    $("drop").hidden=!over || dialog.open
    dialog.classList.toggle("dragging",over)
    if(type==="drop")read(e.dataTransfer.files[0])
  })
  devices?.addEventListener?.("devicechange",()=>{if(dialog.open)listDevices()})
  engine.addEventListener("change",state)
  state()
}
