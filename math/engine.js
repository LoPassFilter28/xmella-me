import {envelope} from "./waveform.js"

const clamp = x => Math.max(0, Math.min(1, x))
export const score = {kind:"score", name:"Cardinality", duration:56, bars:envelope}
const media = navigator.mediaDevices
const stopTracks = stream => stream?.getTracks().forEach(t => t.stop())

// One graph for the lifetime of the document. The analyser measures the input
// before monitor gain. Muting the speakers never turns off the instruments.
export class SoundEngine extends EventTarget {
  track = score
  offset = 0
  level = .8
  muted = false
  repeat = false
  section = null
  playing = false
  pending = false
  request = 0
  revision = 0
  film = false
  frame = {bass:0, mid:0, high:0, rms:0, beat:false, left:new Float32Array(1024),
    right:new Float32Array(1024), bins:new Uint8Array(1024), spectrum:new Float32Array(96)}

  constructor() {
    super()
    this.url = window.embeddedScore || new URL("../math/cardinality-120.mp3",location.href).href
    this.restore = {track:score, offset:0}
    this.media = new Audio()
    this.media.preload = "metadata"
    this.media.addEventListener("ended",()=>{ if(this.track.streamed && this.media.ended)this.finish() })
    this.media.addEventListener("error",()=>{
      if (this.track.streamed && this.media.error) {this.pause(); this.error("Cannot read this file. Try another audio format.")}
    })
    addEventListener("pagehide",()=>{
      this.cancel()
      if(this.live)this.disconnect()
      this.pause()
    })
  }

  changed() { this.dispatchEvent(new Event("change")) }
  error(message) { this.dispatchEvent(new CustomEvent("problem",{detail:message})) }
  get live(){ return this.track.kind==="live" }
  get duration(){ return this.track.duration }
  get range(){
    if(!this.film && this.section!==null)return [this.section*8,this.section*8+8]
    return [0,this.duration]
  }
  get time(){
    if(this.track.streamed)return this.media.currentTime
    if(!this.playing)return this.offset
    const t=this.offset+this.ctx.currentTime-this.started
    if(this.live)return t
    const [start,end]=this.range
    return this.loop && t>=end ? start+(t-start)%(end-start) : Math.min(t,end)
  }
  get loop(){ return this.film || this.repeat || this.section!==null }

  unlock(){
    if(!this.ctx){
      const Context=window.AudioContext||window.webkitAudioContext
      if(!Context)throw Error("Web Audio is unavailable in this browser.")
      const c=this.ctx=new Context()
      this.input=c.createGain()
      this.input.channelCountMode="explicit"
      this.input.channelCount=2
      this.fft=c.createAnalyser()
      this.fft.fftSize=2048
      this.fft.smoothingTimeConstant=.56
      this.monitor=c.createGain()
      this.monitor.gain.value=this.muted?0:this.level
      this.input.connect(this.fft).connect(this.monitor).connect(c.destination)
      this.fileNode=c.createMediaElementSource(this.media)
      this.fileNode.connect(this.input)
      const split=c.createChannelSplitter(2)
      this.input.connect(split)
      this.channels=[0,1].map(i=>{
        const analyser=c.createAnalyser()
        analyser.fftSize=1024
        split.connect(analyser,i)
        return analyser
      })
      const hz=c.sampleRate/2048
      this.bands=[[30,160],[160,2500],[2500,14000]].map(pair=>pair.map(v=>Math.round(v/hz)))
      this.indices=Array.from({length:97},(_,i)=>Math.min(1024,Math.round(30*600**(i/96)/hz)))
      this.resetAnalysis()
    }
    if(this.ctx.state!=="running")this.ctx.resume().catch(()=>this.error("Press Play again to enable audio."))
    return this.ctx
  }

  resetAnalysis(){
    const f=this.frame
    f.left.fill(0); f.right.fill(0); f.spectrum.fill(0); f.bins.fill(0)
    f.bass=f.mid=f.high=f.rms=this.lowAverage=this.prevBass=0
    f.beat=false
    this.lastBeat=-1000
    this.revision++
  }

  // Sample once per frame. The arrays are reused by the stage and meters.
  analyse(now){
    const f=this.frame
    f.beat=false
    if(!this.playing)return f
    this.fft.getByteFrequencyData(f.bins)
    this.channels[0].getFloatTimeDomainData(f.left)
    this.channels[1].getFloatTimeDomainData(f.right)
    let sum=0
    for(let i=0;i<f.left.length;i++)sum+=f.left[i]**2+f.right[i]**2
    f.rms=Math.sqrt(sum/(2*f.left.length))
    const dt=Math.min(100,now-(this.measured||now-16))
    this.measured=now
    for(let i=0;i<f.spectrum.length;i++){
      const first=this.indices[i],last=Math.max(first+1,this.indices[i+1])
      let peak=0
      for(let j=first;j<last;j++)peak=Math.max(peak,f.bins[j])
      f.spectrum[i]=(peak/255)**1.75
    }
    for(const [n,key] of ["bass","mid","high"].entries()){
      const [lo,hi]=this.bands[n]
      let power=0
      for(let i=lo;i<hi;i++)power+=f.bins[i]**2
      const v=clamp((Math.sqrt(power/(hi-lo))-12)/[220,161,110][n])
      f[key]+=(v-f[key])*(1-Math.exp(-dt/(v>f[key]?24:112)))
    }
    if(f.bass>Math.max(.25,this.lowAverage*1.17) && f.bass>this.prevBass && now-this.lastBeat>190){
      f.beat=true; this.lastBeat=now
    }
    this.lowAverage+=(f.bass-this.lowAverage)*(1-Math.exp(-dt/370))
    this.prevBass=f.bass
    return f
  }

  volume(level=this.level, muted=this.muted){
    this.level=level; this.muted=muted
    if(this.monitor)this.monitor.gain.setTargetAtTime(muted || this.live ? 0 : level,this.ctx.currentTime,.012)
    this.changed()
  }

  async prepareScore(){
    if(!this.decoding){
      this.decoding=fetch(this.url).then(r=>{
        if(!r.ok)throw Error("Score unavailable")
        return r.arrayBuffer()
      }).then(bytes=>this.ctx.decodeAudioData(bytes))
        .then(data=>score.buffer=data).catch(e=>{this.decoding=null;throw e})
    }
    return this.decoding
  }

  startBuffer(){
    this.stopBuffer()
    const src=this.voice=this.ctx.createBufferSource()
    src.buffer=this.track.buffer
    src.connect(this.input)
    src.onended=()=>{if(this.voice===src)this.finish()}
    this.configureLoop()
    this.started=this.ctx.currentTime
    src.start(0,this.offset)
  }
  stopBuffer(){
    if(!this.voice)return
    this.voice.onended=null
    this.voice.stop()
    this.voice.disconnect()
    this.voice=null
  }
  configureLoop(){
    this.media.loop=this.loop
    if(!this.voice)return
    const [a,b]=this.range
    this.voice.loopStart=a; this.voice.loopEnd=b; this.voice.loop=this.loop
  }
  setLoop(repeat,section=null,film=this.film){
    const t=this.time
    this.repeat=repeat; this.section=section; this.film=film
    this.configureLoop()
    const [a,b]=this.range
    if(!this.live && (t<a || (t>=b && this.loop)))this.seek(a)
    else if(this.playing && !this.track.streamed){
      this.offset=t; this.started=this.ctx.currentTime
    }
    this.changed()
  }
  async play(){
    if(this.live || this.playing || this.pending)return
    const nonce=++this.transportId
    this.pending=true; this.changed()
    try{
      this.unlock()
      if(this.track===score && !score.buffer)await this.prepareScore()
      if(nonce!==this.transportId)return
      if(this.time>=this.range[1]-.001)this.seek(this.range[0])
      if(this.track.streamed)await this.media.play()
      else this.startBuffer()
      if(nonce!==this.transportId)return
      this.playing=true
    }catch{
      if(nonce===this.transportId)this.error("Couldn’t start playback. Press Play to retry or choose another source.")
    }finally{
      if(nonce===this.transportId){this.pending=false;this.changed()}
    }
  }
  transportId=0
  pause(){
    if(this.live)return
    this.transportId++
    this.offset=this.time
    this.stopBuffer()
    this.media.pause()
    this.playing=this.pending=false
    this.changed()
  }
  toggle(){
    if(this.live)this.disconnect()
    else if(this.playing||this.pending)this.pause()
    else this.play()
  }
  finish(){
    this.pause()
    this.offset=this.duration
    this.changed()
  }
  seek(seconds){
    if(this.live)return
    const t=Math.max(0,Math.min(this.duration,seconds))
    if(!this.film && this.section!==null && Math.floor(t/8)!==this.section){
      this.section=Math.min(6,Math.floor(t/8))
      this.configureLoop()
    }
    this.offset=t
    if(this.track.streamed)this.media.currentTime=t
    else if(this.playing)this.startBuffer()
    this.resetAnalysis()
    this.changed()
  }

  // Device prompts and file validation can resolve out of order. Only replace
  // a working source after the new one has passed validation.
  cancel(){ ++this.request }
  switchTo(track,offset=0,resume=this.playing||this.pending){
    this.cancel()
    if(this.live){
      this.capture.disconnect()
      stopTracks(this.track.stream)
      this.playing=false
    }else{
      this.pause()
      if(track.kind==="live")this.restore={track:this.track,offset:this.offset}
    }
    if(this.media.hasAttribute("src")){
      const url=this.media.src
      this.media.removeAttribute("src"); this.media.load()
      URL.revokeObjectURL(url)
    }
    this.section=null; this.repeat=false
    this.track=track; this.offset=offset
    this.resetAnalysis()
    if(track.streamed){
      this.media.src=URL.createObjectURL(track.file)
      this.media.currentTime=offset
    }
    if(this.live){
      const gain=this.monitor.gain
      gain.cancelScheduledValues(this.ctx.currentTime)
      gain.setValueAtTime(0,this.ctx.currentTime)
      this.capture=this.ctx.createMediaStreamSource(track.stream)
      this.capture.connect(this.input)
      this.started=this.ctx.currentTime
      this.playing=true
      for(const t of track.stream.getTracks())t.onended=()=>{
        if(this.track===track)this.disconnect()
      }
    }
    this.configureLoop()
    this.volume()
    if(resume && !this.live)this.play()
  }
  disconnect(){
    if(!this.live)return
    this.switchTo(this.restore.track,this.restore.offset,false)
    this.restore={track:score,offset:0}
  }

  async addFile(file){
    const ticket=++this.request
    const c=this.unlock()
    const probe=new Audio()
    const url=URL.createObjectURL(file)
    try {
      await new Promise((resolve,reject)=>{
        probe.onloadedmetadata=resolve; probe.onerror=reject
        probe.preload="metadata"; probe.src=url
      })
      if(ticket!==this.request)return
      const duration=probe.duration
      if(!Number.isFinite(duration)||duration<=0)throw Error()
      const track={kind:"file",name:file.name.replace(/\.[^.]+$/,"")||file.name,duration,file,streamed:true}
      // Bound PCM memory. Longer recordings play directly from the file.
      if(duration<=240 && file.size<48*1024*1024){
        try {
          const pcm=await c.decodeAudioData(await file.arrayBuffer())
          track.buffer=pcm; track.duration=pcm.duration; track.streamed=false
          track.bars=waveform(pcm)
        }catch{/* The media element supports some additional codecs. */}
      }
      if(ticket!==this.request)return
      this.local=track
      this.switchTo(track)
      return true
    }catch{
      if(ticket===this.request)throw Error("This file couldn’t be opened. Try an MP3, WAV or M4A file.")
    }finally{
      probe.removeAttribute("src"); probe.load(); URL.revokeObjectURL(url)
    }
  }

  async connect(kind,deviceId){
    const ticket=++this.request
    this.unlock()
    const tab=kind==="tab"
    let stream
    try {
      stream=tab ? await media.getDisplayMedia({video:true,audio:true,preferCurrentTab:false,
        selfBrowserSurface:"exclude",systemAudio:"include"}) :
        await media.getUserMedia({audio:{deviceId:deviceId?{exact:deviceId}:undefined,
          echoCancellation:false,noiseSuppression:false,autoGainControl:false,channelCount:{ideal:2}}})
      const channel=stream.getAudioTracks().find(t=>t.readyState==="live")
      if(ticket!==this.request){stopTracks(stream);return}
      if(!channel)throw Error("no-audio")
      // Discard the screen track immediately. Only audio enters the graph.
      stream.getVideoTracks().forEach(t=>{t.stop(); stream.removeTrack(t)})
      this.switchTo({kind:"live",name:tab?"Shared audio":channel.label||"Live input",stream,tab})
      return true
    }catch(e){
      stopTracks(stream)
      if(ticket!==this.request)return
      if(e.message==="no-audio")throw Error("No audio was shared. Choose a tab and enable Share audio.")
      if(e.name==="NotAllowedError" || e.name==="AbortError")throw Error("Connection canceled or permission denied. Your current source is unchanged.")
      throw Error("No available audio input. Check your device and browser permissions.")
    }
  }
  async setOutput(deviceId){
    const c=this.unlock()
    if(!c.setSinkId)throw Error("Choose the output in system settings.")
    if(deviceId==="pick")deviceId=(await media.selectAudioOutput()).deviceId
    await c.setSinkId(deviceId)
  }
  recordingTap(){
    if(this.live)throw Error("Live capture is analysis only")
    const node=this.unlock().createMediaStreamDestination()
    this.monitor.connect(node)
    return {stream:node.stream,release:()=>this.monitor.disconnect(node)}
  }
}

function waveform(pcm){
  const channels=Array.from({length:pcm.numberOfChannels},(_,i)=>pcm.getChannelData(i))
  const bars=new Float32Array(900)
  const step=Math.max(1,Math.floor(pcm.length/bars.length))
  for(let i=0;i<bars.length;i++){
    let power=0,n=0
    for(const channel of channels)for(let j=i*step;j<Math.min((i+1)*step,channel.length);j+=4){
      power+=channel[j]**2; n++
    }
    bars[i]=Math.sqrt(power/(n||1))
  }
  const scale=255/(Math.max(...bars)||1)
  return bars.map(v=>v*scale)
}
