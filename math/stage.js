import {sculpture} from "./sculpture.js"

const {sin,cos,PI,hypot,min,max}=Math, turn=2*PI
const reduced=matchMedia("(prefers-reduced-motion: reduce)")
const lite=matchMedia("(max-width: 760px)").matches || navigator.hardwareConcurrency<=4
export const views=[
  ["Sculpture","Drag to rotate","Low frequencies swell the form. Treble lights the surface. Each chapter traces a different path through space."],
  ["Ribbon","Drag to rotate","Each ring samples a frequency band. Bass thickens the ribbon and the upper frequencies pull its threads apart."],
  ["Hypercube","Drag to rotate","The 16 vertices encode four binary choices. Each of the 32 edges changes just one bit. Bass expands the projection."],
  ["Phase X/Y","Drag to zoom","Height measures the sum of the stereo channels and width measures their difference. A mono signal draws a vertical line."],
  ["Terrain","Drag to tilt","Read low to high frequencies from left to right. The front ridge is the newest spectrum. Older slices recede into the distance."]
]
const quiet={bass:0,mid:0,high:0,spectrum:new Float32Array(96)}
function size(canvas,limit){
  const ratio=min(devicePixelRatio||1,lite?1.6:2,limit/max(1,canvas.clientWidth,canvas.clientHeight))
  canvas.width=max(1,Math.round(canvas.clientWidth*ratio))
  canvas.height=max(1,Math.round(canvas.clientHeight*ratio))
}

// Only the stage knows about rendering surfaces. Its input is a time and a
// read-only analysis frame, never an audio node or a transport.
export function createStage(root,wake){
  let [gl,paint]=root.querySelectorAll("canvas")
  const backdrop=document.getElementById("silk")
  const g=paint.getContext("2d"), field=backdrop.getContext("2d")
  let drawCloud
  try{drawCloud=sculpture(gl,lite,wake)}
  catch{
    // A driver can return a context but reject a shader. A replacement
    // surface can acquire a 2D context even after WebGL was initialized.
    const replacement=document.createElement("canvas")
    gl.replaceWith(replacement); gl=replacement
    drawCloud=sculpture(gl,true,wake,true)
  }
  let mode=0, last=-Infinity, lastField=-Infinity, moved=-Infinity, lastSlice=-Infinity
  let x=0,y=0,drag,visible=true,dirty=true,lastIndex=-1,revision=-1,sampled=false
  const pointer=new Float32Array(3), angles=views.map(()=>[0,0])
  const history=[]
  let trace=[]
  const invalidate=()=>{dirty=true;wake()}
  const resize=()=>{
    for(const c of [gl,paint])size(c,lite?1000:1700)
    size(backdrop,1950)
    lastField=-Infinity; invalidate()
  }
  const observer=new ResizeObserver(resize)
  observer.observe(root); observer.observe(backdrop)
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;invalidate()}).observe(root)
  reduced.addEventListener("change",invalidate)
  const reset=()=>{angles[mode]=[0,0];invalidate()}
  root.addEventListener("dblclick",reset)
  root.addEventListener("pointerdown",e=>{
    if(e.button!==0)return
    drag={px:e.clientX,py:e.clientY,a:x,b:y}
    root.setPointerCapture(e.pointerId)
  })
  root.addEventListener("lostpointercapture",()=>drag=null)
  root.addEventListener("pointermove",e=>{
    if(drag)angles[mode]=[drag.a+(e.clientX-drag.px)*.009,drag.b+(e.clientY-drag.py)*.009]
    if(!mode && !reduced.matches){
      const r=root.getBoundingClientRect(),s=min(r.width*.34,r.height*.356)
      pointer[0]=(e.clientX-r.left-r.width/2)/s
      pointer[1]=(r.top+r.height/2-e.clientY)/s
      moved=performance.now()
    }
    if(drag||!mode)invalidate()
  })
  root.addEventListener("keydown",e=>{
    if(e.ctrlKey||e.metaKey||e.altKey)return
    const angle=angles[mode]
    if(e.key==="Home")reset()
    else if(e.key==="ArrowLeft")angle[0]-=.2
    else if(e.key==="ArrowRight")angle[0]+=.2
    else if(e.key==="ArrowUp")angle[1]-=.2
    else if(e.key==="ArrowDown")angle[1]+=.2
    else return
    e.preventDefault(); e.stopPropagation(); invalidate()
  })
  function select(n){
    mode=n
    ;[x,y]=angles[n]
    gl.hidden=mode!==0; paint.hidden=mode===0
    root.setAttribute("aria-label",views[n][0]+". "+views[n][1]+" or use the arrow keys. Home resets the view.")
    root.dataset.mode=n
    resize()
  }

  function draw({now,time,index,palette,playing,frame,version}){
    if(!visible)return false
    const still=reduced.matches
    if(revision!==version){
      revision=version; history.length=0; trace=[]; sampled=false; lastSlice=-Infinity; dirty=true
    }
    if(playing && now-lastSlice>=38){
      sampled=true; lastSlice=now
      const row=history.length<54?new Float32Array(96):history.pop()
      row.set(frame.spectrum); history.unshift(row)
    }
    if(index!==lastIndex){lastIndex=index;lastField=-Infinity;dirty=true}
    if(!dirty && (!playing || still && mode!==3 && mode!==4))return false
    if(now-last<(still?100:lite?29:15) && !dirty)return true
    last=now; dirty=false
    const ease=still?1:.21, aim=angles[mode]
    x+=(aim[0]-x)*ease; y+=(aim[1]-y)*ease
    pointer[2]=still?0:max(0,1-(now-moved)/740)**2
    const t=still?0:time,audio=still?quiet:frame
    if(now-lastField>72 || !playing){
      threads(field,backdrop.width,backdrop.height,palette,t,audio.bass)
      lastField=now
    }
    let animating=false
    if(mode===0)animating=drawCloud({now,index,palette,t,x,y,audio,pointer,still})
    else{
      const w=paint.width,h=paint.height
      g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,h)
      g.save();g.translate(w/2,h/2)
      const scale=min(w/(mode===1||mode===4?2.05:1.68),h/1.65)
      g.scale(scale,scale)
      g.lineCap="round";g.lineJoin="round"
      const args={g,scale,t,x,y,palette,audio}
      if(mode===1)ribbon(args)
      if(mode===2)cube(args)
      if(mode===3){
        if(playing && !still){
          const path=new Path2D()
          for(let i=0;i<frame.left.length;i++){
            const a=frame.left[i],b=frame.right[i]
            path.lineTo((b-a)*.69,-(a+b)*.48)
          }
          trace.unshift(path);trace.length=min(trace.length,8)
        }else if(playing && still){
          const path=new Path2D()
          for(let i=0;i<frame.left.length;i++)path.lineTo((frame.right[i]-frame.left[i])*.69,-(frame.left[i]+frame.right[i])*.48)
          trace=[path]
        }
        phase(args,trace)
      }
      if(mode===4)terrain(args,history)
      g.restore()
    }
    const preview=(mode===3 && !trace.length)||(mode===4&&!sampled)
    root.dataset.preview=String(preview)
    dirty=animating || pointer[2]>0 || Math.abs(aim[0]-x)+Math.abs(aim[1]-y)>.001
    return dirty
  }
  select(0)
  return {select,draw,invalidate}
}

// A quiet interference pattern crosses the full stage behind both layouts.
function threads(g,w,h,[warm,cool],t,bass){
  g.clearRect(0,0,w,h)
  const grad=g.createLinearGradient(0,0,w,0)
  grad.addColorStop(0,warm);grad.addColorStop(.24,warm+"33")
  grad.addColorStop(.54,cool+"8a");grad.addColorStop(.75,warm+"ae");grad.addColorStop(1,cool)
  g.strokeStyle=grad; g.lineWidth=max(.65,w/1900)
  for(let j=0;j<45;j++){
    const v=j/44
    g.globalAlpha=.036+.20*v**2
    g.beginPath()
    for(let i=0;i<=165;i++){
      const u=i/165
      const wave=sin(u*6.15+v*2.5+t*.18)*.115+cos(u*13.4-v*1.9+t*.16)*(.044+.025*bass)
      g.lineTo(w*u,h*(.58+.32*v+wave+.11*cos(3*u+v*3.8)))
    }
    g.stroke()
  }
}

function ribbon({g,t,x,y,palette:[warm,cool],audio,scale}){
  const rings=[],count=lite?128:186
  const twist=.48+x+.43*sin(t*.46)
  const center=a=>{
    const u=.684*sin(a),v=.29*sin(2*a+twist)+.048*cos(3*a+t*.58),z=.47*cos(a)
    return [u,v*cos(y)-z*sin(y),v*sin(y)+z*cos(y)]
  }
  g.rotate(-.225+.08*sin(t*.35))
  for(let k=0;k<count;k++){
    const a=turn*k/count,[u,v,z]=center(a),[p,q,r]=center(a+.001)
    const dx=p-u,dy=q-v,dz=r-z,L=hypot(dx,dy)||1,full=hypot(dx,dy,dz)||1
    const nx=dx/L,ny=dy/L
    const amp=audio.spectrum[Math.floor(k/count*96)]
    const radius=(.171+.051*sin(3*a+t*.67)+.019*cos(7*a)+.07*amp)*(1+.18*audio.bass)
    const path=new Path2D()
    for(let i=0;i<=54;i++){
      const b=turn*i/54
      const d=radius*(1+.15*cos(3*b-3*a+t*.7)+.08*sin(2*b+a)+audio.high*.1*sin(5*b+t))
      const radial=d*cos(b),across=d*sin(b),perspective=1+.12*(z+across*L/full)
      path.lineTo((u-ny*radial-nx*dz/full*across)*perspective,(v+nx*radial-ny*dz/full*across)*perspective)
    }
    path.closePath()
    rings.push({path,z,a,amp})
  }
  rings.sort((a,b)=>a.z-b.z)
  for(const {path,z,a,amp} of rings){
    g.globalCompositeOperation="source-over"
    g.fillStyle="#071016"; g.globalAlpha=.071; g.fill(path)
    g.strokeStyle=cos(a*3+.6)>.6?cool:z>.32?"#fff0cd":warm
    g.globalAlpha=.52+z*.48+amp*.18;g.lineWidth=1.15/scale;g.stroke(path)
    g.globalCompositeOperation="lighter";g.lineWidth=4/scale;g.globalAlpha=.061;g.stroke(path)
  }
}

const vertices=Array.from({length:16},(_,i)=>[1,2,4,8].map(bit=>i&bit?1:-1))
const links=vertices.flatMap((_,i)=>[1,2,4,8].filter(bit=>!(bit&i)).map(bit=>[i,i|bit,bit]))
function cube({g,t,x,y,palette:[warm,cool],audio,scale}){
  const rotate=(a,b,r)=>[a*cos(r)-b*sin(r),a*sin(r)+b*cos(r)]
  const points=vertices.map(([a,b,c,d])=>{
    ;[a,d]=rotate(a,d,x+.23+t*.39)
    ;[c,d]=rotate(c,d,.18+t*.19)
    ;[b,c]=rotate(b,c,y+.45+t*.26)
    ;[a,c]=rotate(a,c,-.5+t*.21)
    ;[a,b]=rotate(a,b,.15)
    const size=.268*(1+.09*audio.bass)/(1-.21*d-.11*c)
    return [a*size,b*size,size]
  })
  g.globalCompositeOperation="lighter"
  for(let i=0;i<3;i++){
    g.beginPath();g.ellipse(0,0,.69+i*.055,.22+i*.045,-.34+.29*i+t*.033,0,turn)
    g.strokeStyle=warm;g.globalAlpha=.16;g.lineWidth=.8/scale;g.stroke()
  }
  for(const [i,j,bit] of links){
    const [a,b,z]=points[i],[c,d,w]=points[j],lit=bit===8
    const grad=g.createLinearGradient(a,b,c,d)
    grad.addColorStop(0,lit?cool:warm);grad.addColorStop(1,lit?warm:w>.33?"#ffeaca":cool)
    g.beginPath();g.moveTo(a,b);g.lineTo(c,d)
    g.strokeStyle=grad
    g.globalAlpha=min(1,.14+(z+w)*.9+.17*audio.mid)
    g.lineWidth=(.65+z*2.6)/scale;g.stroke()
    g.globalAlpha=.09;g.lineWidth=7/scale;g.stroke()
    for(let k=0;k<15;k++){
      const u=(k/15+t*.12)%1
      g.globalAlpha=k===0?.9:.27
      g.fillStyle=lit?cool:warm
      g.beginPath();g.arc(a+(c-a)*u,b+(d-b)*u,(k===0?1.8:.75)/scale,0,turn);g.fill()
    }
  }
  for(const [i,[a,b,z]] of points.entries()){
    const r=.13*z+.035
    const glow=g.createRadialGradient(a,b,0,a,b,r)
    glow.addColorStop(0,"#fff");glow.addColorStop(.16,i<8?warm:cool);glow.addColorStop(1,"transparent")
    g.globalAlpha=.9; g.fillStyle=glow;g.fillRect(a-r,b-r,2*r,2*r)
    g.fillStyle="#fff";g.beginPath();g.arc(a,b,.009+z*.018,0,turn);g.fill()
    if(scale>175){
      g.font=".042px Consolas,monospace";g.fillText(i.toString(2).padStart(4,"0"),a+.03,b-.025)
    }
  }
}

function phase({g,scale,x,y,palette:[warm,cool]},trace){
  g.strokeStyle=cool;g.lineWidth=1/scale;g.globalAlpha=.2
  for(const r of [.19,.38,.57,.76]){g.beginPath();g.arc(0,0,r,0,turn);g.stroke()}
  for(let i=0;i<120;i++){
    const a=turn*i/120,d=i%15===0?0:i%5===0?.71:.744
    g.beginPath();g.moveTo(cos(a)*d,sin(a)*d);g.lineTo(cos(a)*.76,sin(a)*.76);g.stroke()
  }
  g.globalAlpha=.85;g.fillStyle="#fff4df";g.textAlign="center";g.font=".044px Consolas, monospace"
  g.fillText("L + R",0,-.785);g.fillText("R − L",.86,.015)
  g.scale(max(.2,min(4,1+x)),max(.2,min(4,1-y)))
  const paths=trace.length?trace:Array.from({length:8},(_,k)=>{
    const path=new Path2D()
    for(let j=0;j<=720;j++){
      const a=turn*j/720
      path.lineTo(.5*sin(3*a+k*.09),.53*cos(4*a+k*.11))
    }
    return path
  })
  g.globalCompositeOperation="lighter"
  paths.forEach((p,k)=>{
    g.strokeStyle=k>3?cool:warm;g.lineWidth=1.4/scale;g.globalAlpha=.85/(1+k*.65);g.stroke(p)
    g.lineWidth=5/scale;g.globalAlpha=.085/(1+k);g.stroke(p)
  })
}

function terrain({g,x,y,palette:[warm,cool],scale},history){
  const depth=min(.84,max(.26,.63+y*.18)),skew=.12+.23*sin(x)
  const color=g.createLinearGradient(-1,0,1,0)
  color.addColorStop(0,cool);color.addColorStop(.48,"#ffebcd");color.addColorStop(1,warm)
  for(let n=53;n>=0;n--){
    const k=n/53,row=history[n],width=.89-.37*k,base=.68-depth*1.68*k
    const path=new Path2D()
    for(let j=0;j<96;j++){
      const u=j/95
      const sample=row?row[j]:history.length?0:.15+.55*(.5+.5*cos(15*u+5*k+sin(k*6)))**2+.22*cos(36*u-10*k)**4
      const amplitude=sample*sin(u*PI)**.53
      path.lineTo((u*2-1)*width+skew*(k-.5),base-amplitude*(.62-.19*k))
    }
    const fill=new Path2D(path)
    fill.lineTo(width+skew*(k-.5),base+.19);fill.lineTo(-width+skew*(k-.5),base+.19)
    g.globalAlpha=.83;g.fillStyle="#081016";g.fill(fill)
    g.strokeStyle=color;g.lineWidth=(n===0?2:1.2)/scale;g.globalAlpha=.97-k*.72;g.stroke(path)
    g.globalAlpha=.07;g.lineWidth=5/scale;g.stroke(path)
  }
}
