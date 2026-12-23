// Each chapter is sampled from a different 3D curve. Matching vertex indices
// make transitions continuous even if the listener skips several chapters.
const { sin, cos, sqrt, PI, hypot } = Math
const tau = 2 * PI
const curves = [
  t => [(sin(t) + 2*sin(2*t))*.346, (2*cos(2*t) - cos(t))*.346, -.51*sin(3*t)],
  t => {
    const k = t / tau, r = .115 + k*.91
    return [r*cos(4*t), r*sin(4*t), .5*(1-k) + .17*cos(2*t)]
  },
  (t,i) => {
    const angle = tau*(i%3)/3
    const x = .40 + .63*cos(t), y = .63*sin(t)
    return [x*cos(angle)-y*sin(angle), x*sin(angle)+y*cos(angle), .24*sin(2*t)]
  },
  (t,i) => {
    const endpoints = edges[i%15]
    const j = .5 + .5*cos(t)
    return endpoints[0].map((v,k) => v+(endpoints[1][k]-v)*j)
  },
  t => [.98*cos(3*t), .91*sin(4*t), .65*cos(5*t)],
  t => [1.08*sin(t), .5*sin(2*t), .63*cos(3*t)],
  t => {
    const r = .72 + .29*cos(7*t)
    return [r*cos(2*t), r*sin(2*t), .48*sin(7*t)]
  }
]
const nodes = Array.from({length:6},(_,i)=>[.97*sin(i*tau/6),.97*cos(i*tau/6),.38*(-1)**i])
const edges = nodes.flatMap((a,i)=>nodes.slice(i+1).map(b=>[a,b]))
const radii = [.19,.098,.143,.042,.074,.20,.119]
const wrap = [3,9,2,1,5,4,7]
const V = `
  precision highp float;
  attribute vec4 origin, target;
  attribute vec3 seed;
  uniform float progress, clock, pixels, bass, treble, halo, exposure;
  uniform float spectrum[96];
  uniform vec2 view, tilt;
  uniform vec3 fire, ice, pointer;
  varying vec3 colour;
  varying float energy;
  mat2 turn(float a) {return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main() {
    float m = smoothstep(0., 1., progress);
    vec4 shape = mix(origin,target,m);
    vec3 p = shape.xyz;
    // Distribute logarithmic FFT bands along the curve. Mirroring the
    // coordinate keeps the spectrum continuous across the seam.
    float band = spectrum[int(95. * abs(2. * seed.z - 1.))];
    // The glint circles each strand in eight beats at 120 BPM.
    float glint = pow(.5+.5*cos(6.283185*(seed.z-clock*.25)), 14.) * treble;
    float beat = .6+.4*sin(seed.z*8.+clock*2.7);
    float bend = sin(5.*p.y+clock*1.7+2.*p.z);
    p *= 1.+bass*(.032+.021*bend) + .018*bend;
    p.z += .065 * band;
    p.xy = turn(.09*sin(clock*.47)+.025*bass) * p.xy;
    p.xz = turn(tilt.x+.31*sin(clock*.38)) * p.xz;
    p.yz = turn(tilt.y+.22*cos(clock*.45)) * p.yz;
    float perspective = 3.6/(3.6-p.z);
    vec2 screen = p.xy * perspective;
    vec2 delta = screen - pointer.xy;
    float touch = pointer.z * exp(-12. * dot(delta,delta));
    screen += (.36 * delta + .16 * vec2(-delta.y, delta.x)) * touch;
    gl_Position = vec4(screen * view, 0., 1.);
    float pulse = .5+.5*cos(clock*3.1-seed.z*6.28318*4.+shape.w*1.7);
    float light = smoothstep(-1.05,.77,p.z);
    float point = seed.y*perspective*(1.+.15*treble+.16*pulse+.38*glint);
    gl_PointSize = max(1.,point*pixels*(1.+halo*6.));
    float mixAmount = smoothstep(.51,.88,shape.w);
    colour = mix(fire,ice,mixAmount);
    colour = mix(colour,vec3(1.,.94,.81),.21*pow(pulse,7.)+.13*step(2.8,point)+.4*glint);
    colour = mix(colour, ice, .72 * touch);
    energy = seed.x*(.15+.98*light)*(.69+.38*beat+.35*pulse+treble*.38);
    energy *= (1. + .7*touch + .45*band)*exposure/(1.+treble*.69);
    if(halo>.5) energy *= .027;
    else energy *= .86;
  }
`
const F = `
  precision mediump float;
  varying vec3 colour;
  varying float energy;
  void main(){
    vec2 d=gl_PointCoord*2.-1.;
    float alpha=max(0.,1.-dot(d,d));
    float intensity=energy*alpha*alpha;
    gl_FragColor=vec4(colour*intensity,intensity);
  }
`

// Use a local seeded stream so the paused frame and the live frame agree.
function cloud(count) {
  let state = 83927
  const random = () => (state=Math.imul(state,16807)>>>0)/4294967296
  const seed = new Float32Array(count*3)
  const params = []
  const lines = 88, resolution = Math.floor(count*.70/lines)
  for(let i=0; i<count; ++i) {
    const thread = i < lines*resolution
    const strand = thread ? Math.floor(i/resolution) : i
    const t = thread ? (i%resolution)/resolution : random()
    const a = thread ? strand/lines : random()
    const dust = !thread && random()<.23
    const star = random() > .994
    const size = star ? 2.7+random()*2.3 : (thread ? 1.44 : 1.05 + random()*1.36)
    const power = star ? 1.8 : (thread ? .55 : .25+random()*.73) * (dust?.56:1)
    seed.set([power,size,t],i*3)
    params.push([t*tau, a*tau, thread ? .97+.04*random() : dust ? 1.+random()**2*2.3 : sqrt(random()), strand])
  }
  const cache = []
  function positions(index) {
    if(cache[index])return cache[index]
    const values = cache[index] = new Float32Array(count*4)
    const path = curves[index]
    for(let i=0;i<count;i++){
      const [t,phi,weight,strand]=params[i]
      const a=path(t,strand), b=path(t+.001,strand)
      const dx=b[0]-a[0],dy=b[1]-a[1],dz=b[2]-a[2]
      const len=hypot(dx,dy)||1, full=hypot(dx,dy,dz)||1
      const u=dx/len, v=dy/len
      const spin=phi+wrap[index]*t+.38*sin(3*t+2*phi)
      const radius=radii[index]*weight*(.94+.18*cos(4*t+phi))
      const radial=radius*cos(spin), across=radius*sin(spin)
      values[4*i]=a[0]-v*radial-u*dz/full*across
      values[4*i+1]=a[1]+u*radial-v*dz/full*across
      values[4*i+2]=a[2]+len/full*across
      values[4*i+3]=.43+.27*cos(phi+t)+.23*sin(2*t+.7)+.15*cos(3*t)
    }
    return values
  }
  return { seed, positions }
}
function rgb(hex) { return hex.match(/[\da-f]{2}/ig).map(x=>parseInt(x,16)/255) }

function shader(gl, type, text) {
  const obj=gl.createShader(type)
  gl.shaderSource(obj,text)
  gl.compileShader(obj)
  if(!gl.getShaderParameter(obj,gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(obj))
  return obj
}

function renderer(gl, count, seed) {
  const program=gl.createProgram()
  gl.attachShader(program,shader(gl,gl.VERTEX_SHADER,V))
  gl.attachShader(program,shader(gl,gl.FRAGMENT_SHADER,F))
  gl.linkProgram(program)
  if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
  gl.useProgram(program)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE,gl.ONE)
  const uniforms={}
  for(const name of ["fire","ice","pixels","bass","treble","progress","clock","view","tilt","halo","pointer","exposure","spectrum[0]"])
    uniforms[name]=gl.getUniformLocation(program,name)
  function attribute(name, dims) {
    const loc=gl.getAttribLocation(program,name), buffer=gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
    gl.vertexAttribPointer(loc,dims,gl.FLOAT,false,0,0)
    gl.enableVertexAttribArray(loc)
    return data=>{
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer)
      gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW)
    }
  }
  attribute("seed",3)(seed)
  const from=attribute("origin",4), to=attribute("target",4)
  return {
    bind(a,b) { from(a); to(b) },
    draw(w,h,t,x,y,bass,high,progress,palette,pointer,index,spectrum){
      const radius=Math.min(w*.34,h*.346)
      gl.viewport(0,0,w,h)
      gl.clear(gl.COLOR_BUFFER_BIT)
      gl.uniform3fv(uniforms.fire,rgb(palette[0]))
      gl.uniform3fv(uniforms.ice,rgb(palette[1]))
      gl.uniform2f(uniforms.view,radius*2/w,radius*2/h)
      gl.uniform2f(uniforms.tilt,x,y)
      gl.uniform3fv(uniforms.pointer,pointer)
      gl.uniform1f(uniforms.progress,progress)
      gl.uniform1f(uniforms.clock,t)
      gl.uniform1f(uniforms.bass,bass)
      gl.uniform1f(uniforms.treble,high)
      gl.uniform1fv(uniforms["spectrum[0]"],spectrum)
      gl.uniform1f(uniforms.exposure,[.93,.52,.79,.70,.86,.79,.87][index])
      gl.uniform1f(uniforms.pixels,Math.max(.36,radius/168))
      gl.uniform1f(uniforms.halo,0)
      gl.drawArrays(gl.POINTS,0,count)
      gl.uniform1f(uniforms.halo,1)
      gl.drawArrays(gl.POINTS,0,count)
    }
  }
}

// Retain an interactive drawing on devices without hardware acceleration.
function fallback(canvas,seed){
  const ctx=canvas.getContext("2d")
  let points
  return {
    bind(a,b){ points=b },
    draw(w,h,t,x,y,bass,high,progress,palette){
      ctx.clearRect(0,0,w,h)
      const scale=Math.min(w,h)*.35*(1+.06*bass)
      ctx.globalCompositeOperation="lighter"
      x+=.3*sin(t*.38)
      for(let i=0,j=0;i<points.length;i+=4,j+=3){
        const [u,v,z]=[points[i],points[i+1],points[i+2]]
        const xx=u*cos(x)-z*sin(x),zz=z*cos(x)+u*sin(x)
        const yy=v*cos(y)-zz*sin(y)
        ctx.fillStyle=palette[points[i+3]>.63?1:0]
        ctx.globalAlpha=Math.min(1,seed[j]*(.54+zz*.27+high*.3))
        const s=seed[j+1]*scale/185
        ctx.fillRect(w*.5+xx*scale,h*.50-yy*scale,s,s)
      }
    }
  }
}

export function sculpture(canvas, lite, wake, force2D=false){
  const gl=!force2D && canvas.getContext("webgl",{alpha:true,antialias:false,premultipliedAlpha:true})
  const count=gl ? (lite?41000:83000) : 15840
  const {seed,positions}=cloud(count)
  let draw=gl ? renderer(gl,count,seed) : fallback(canvas,seed)
  let shape=0, changed=-Infinity, live=true
  draw.bind(positions(0),positions(0))
  canvas.addEventListener("webglcontextlost",e=>{e.preventDefault();live=false})
  canvas.addEventListener("webglcontextrestored",()=>{
    draw=renderer(gl,count,seed)
    draw.bind(positions(shape),positions(shape))
    live=true; wake()
  })
  return ({now,index,palette,t,x,y,audio,pointer,still})=>{
    if(!live)return false
    if(shape!==index){
      draw.bind(positions(shape),positions(index))
      changed=now; shape=index
    }
    const f=still?1:Math.min(1,(now-changed)/820)
    draw.draw(canvas.width,canvas.height,t,x+.09,y-.08,audio.bass,audio.high,f,palette,pointer,index,audio.spectrum)
    return f<1
  }
}
