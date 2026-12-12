// WebGL 2 renderer. Geometry, shadow depth, reflected sky, water, additive dust, then optics.
class Observatory {
  constructor(canvas){
    const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
    if(!gl||!gl.getExtension('EXT_color_buffer_float')) throw Error('Floating-point WebGL 2 unavailable');
    this.gl=gl;
    this.canvas=canvas;
    this.parallel=gl.getExtension('KHR_parallel_shader_compile');
    this.programs={};
    const shaders={};
    const compile=(key,stage)=>{
      if(shaders[key])return shaders[key];
      const s=gl.createShader(stage);
      gl.shaderSource(s,GLSL.shared+GLSL[key]);
      gl.compileShader(s);shaders[key]=s;return s;
    };
    for(const [name,vertex,fragment] of [['sky','plane','sky'],['body','body','surface'],['finish','plane','finish'],['caster','body','shadow'],['pool','plane','pool'],['dust','mote','particle']]){
      const prog=gl.createProgram();
      gl.attachShader(prog,compile(vertex,gl.VERTEX_SHADER));
      gl.attachShader(prog,compile(fragment,gl.FRAGMENT_SHADER));
      gl.bindAttribLocation(prog,0,'uv');gl.linkProgram(prog);
      this.programs[name]={id:prog,loc:{},integer:new Set()};
    }
    this.shaders=shaders;
    const fill=(i,wrap=gl.CLAMP_TO_EDGE,filter=gl.LINEAR,type=gl.TEXTURE_2D)=>{
      const tex=gl.createTexture();gl.activeTexture(gl.TEXTURE0+i);
      gl.bindTexture(type,tex);
      gl.texParameteri(type,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
      gl.texParameteri(type,gl.TEXTURE_MIN_FILTER,filter);
      gl.texParameteri(type,gl.TEXTURE_WRAP_S,wrap);gl.texParameteri(type,gl.TEXTURE_WRAP_T,wrap);
      return tex;
    };
    this.texture=fill;
    let seed=714;
    const noise=new Uint8Array(128*128*128);
    for(let i=0;i<noise.length;i++){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;noise[i]=seed>>>24;}
    fill(0,gl.REPEAT,gl.LINEAR,gl.TEXTURE_3D);
    gl.texParameteri(gl.TEXTURE_3D,gl.TEXTURE_WRAP_R,gl.REPEAT);
    gl.texImage3D(gl.TEXTURE_3D,0,gl.R8,128,128,128,0,gl.RED,gl.UNSIGNED_BYTE,noise);
    fill(5);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.R8,240,1100,0,gl.RED,gl.UNSIGNED_BYTE,music.subarray(44000));
    this.built=false;
    this.empty=gl.createVertexArray();
    this.meshes=[];
    this.modes=[{edge:840,dots:.19,map:768,mirror:.39},{edge:1440,dots:.52,map:1536,mirror:.56},{edge:2240,dots:1,map:2048,mirror:.71}];
  }
  ready(){
    if(this.built)return true;
    const g=this.gl,programs=Object.values(this.programs);
    if(this.parallel && programs.some(p=>!g.getProgramParameter(p.id,this.parallel.COMPLETION_STATUS_KHR)))return false;
    for(const [k,s] of Object.entries(this.shaders)){
      if(!g.getShaderParameter(s,g.COMPILE_STATUS))throw Error(k+': '+g.getShaderInfoLog(s));
      g.deleteShader(s);
    }
    for(const p of programs){
      if(!g.getProgramParameter(p.id,g.LINK_STATUS))throw Error(g.getProgramInfoLog(p.id));
      for(let i=0;i<g.getProgramParameter(p.id,g.ACTIVE_UNIFORMS);i++){
        const {name,type}=g.getActiveUniform(p.id,i);
        p.loc[name]=g.getUniformLocation(p.id,name);
        if([g.INT,g.SAMPLER_2D,g.SAMPLER_3D,g.SAMPLER_2D_SHADOW].includes(type))p.integer.add(name);
      }
      this.use(p,{bands:5,randoms:0,mirror:1,film:2,shadeMap:4,weight:1,flip:1,shadowpass:p===this.programs.caster?1:0});
    }
    return this.built=true;
  }
  use(p,params){
    const g=this.gl;g.useProgram(p.id);
    for(const key in params){
      const loc=p.loc[key];
      if(loc==null)continue;
      const n=params[key];
      if(typeof n==='number')p.integer.has(key)?g.uniform1i(loc,n):g.uniform1f(loc,n);
      else if(n.length===2)g.uniform2fv(loc,n);
      else if(n.length===3)g.uniform3fv(loc,n);
      else g.uniform4fv(loc,n);
    }
  }
  mesh(nx,ny,box=false){
    const g=this.gl,vertices=[],indices=[];
    for(let f=0;f<(box?6:1);f++){
      let start=vertices.length/2;
      for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
        vertices.push(i/nx,j/ny);
        const a=start+j*(nx+1)+i,b=a+nx+1;
        if(i<nx&&j<ny)indices.push(a,a+1,b,b,a+1,b+1);
      }
    }
    const vao=g.createVertexArray();
    g.bindVertexArray(vao);
    const vb=g.createBuffer(),ib=g.createBuffer();
    g.bindBuffer(g.ARRAY_BUFFER,vb);g.bufferData(g.ARRAY_BUFFER,new Float32Array(vertices),g.STATIC_DRAW);
    g.enableVertexAttribArray(0);g.vertexAttribPointer(0,2,g.FLOAT,false,0,0);
    g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),g.STATIC_DRAW);
    g.bindVertexArray(null);
    return {vao,len:indices.length};
  }
  makeMeshes(level){
    if(this.meshes[level])return this.meshes[level];
    const cube=this.mesh(1,1,true),mode=[.43,.7,1][level];
    // Preserve the profile of every capital and all four faces of each arch.
    const m=(a,b)=>this.mesh(Math.ceil(a*mode),Math.max(4,Math.ceil(b*mode)));
    return this.meshes[level]=[m(280,126),this.mesh([72,96,144][level],31),this.mesh(48,4),cube,m(64,8),m(264,14),cube,m(72,36),m(292,5),cube,m(298,5),cube,m(382,5),cube,m(300,5),m(192,75),m(44,5),m(64,6),m(64,4),this.mesh([242,344,512][level],6),m(62,32)];
  }
  target(w,h,unit,shadow=false){
    const g=this.gl,T=g.TEXTURE_2D,F=g.FRAMEBUFFER;
    const tex=this.texture(unit,g.CLAMP_TO_EDGE,shadow?g.LINEAR:g.LINEAR_MIPMAP_LINEAR);
    const fb=g.createFramebuffer();g.bindFramebuffer(F,fb);
    let depth=null;
    if(shadow){
      g.texStorage2D(T,1,g.DEPTH_COMPONENT24,w,h);
      g.texParameteri(T,g.TEXTURE_COMPARE_MODE,g.COMPARE_REF_TO_TEXTURE);
      g.texParameteri(T,g.TEXTURE_COMPARE_FUNC,g.LEQUAL);
      g.framebufferTexture2D(F,g.DEPTH_ATTACHMENT,T,tex,0);
      g.drawBuffers([g.NONE]);g.readBuffer(g.NONE);
    }else{
      g.texStorage2D(T,1+Math.floor(Math.log2(Math.max(w,h))),g.RGBA16F,w,h);
      g.framebufferTexture2D(F,g.COLOR_ATTACHMENT0,T,tex,0);
      depth=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,depth);
      g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT24,w,h);
      g.framebufferRenderbuffer(F,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,depth);
    }
    if(g.checkFramebufferStatus(F)!==g.FRAMEBUFFER_COMPLETE)throw Error('Render target unavailable');
    return {fb,w,h,tex,depth,unit};
  }
  resize(level,cover){
    const g=this.gl,m=this.modes[level],w=this.canvas.clientWidth,h=this.canvas.clientHeight;
    const scale=Math.min(Math.max(devicePixelRatio||1,cover&&level===2?1.55:1),m.edge/Math.max(w,h),Math.sqrt(.61*m.edge*m.edge/Math.max(1,w*h)));
    const W=Math.max(4,Math.round(w*scale)),H=Math.max(4,Math.round(h*scale));
    if(this.w===W&&this.h===H&&this.level===level)return;
    this.w=this.canvas.width=W;this.h=this.canvas.height=H;
    if(this.film){
      for(const z of [this.film,this.mirror,this.map]){
        g.deleteFramebuffer(z.fb);g.deleteTexture(z.tex);if(z.depth)g.deleteRenderbuffer(z.depth);
      }
    }
    this.level=level;
    this.meshSet=this.makeMeshes(level);
    this.film=this.target(W,H,2);
    this.mirror=this.target(Math.ceil(W*m.mirror),Math.ceil(H*m.mirror),1);
    this.map=this.target(m.map,m.map,4,true);
  }
  bind(z){
    const g=this.gl;g.bindFramebuffer(g.FRAMEBUFFER,z?z.fb:null);g.viewport(0,0,z?z.w:this.w,z?z.h:this.h);
    g.disable(g.BLEND);g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  }
  mip(z){
    const g=this.gl;g.bindFramebuffer(g.FRAMEBUFFER,null);
    g.activeTexture(g.TEXTURE0+z.unit);g.bindTexture(g.TEXTURE_2D,z.tex);g.generateMipmap(g.TEXTURE_2D);
  }
  plane(p,uniforms){
    const g=this.gl;this.use(p,uniforms);g.bindVertexArray(this.empty);g.drawArrays(g.TRIANGLES,0,3);
  }
  objects(p,layers,flip){
    const g=this.gl;g.enable(g.DEPTH_TEST);this.use(p,{flip});
    for(const [form,count,group=0] of layers){
      const v=this.meshSet[form];
      g.uniform1i(p.loc.form,form);
      if(p.loc.group)g.uniform1i(p.loc.group,group);
      if(p.loc.count)g.uniform1i(p.loc.count,count);
      g.bindVertexArray(v.vao);g.drawElementsInstanced(g.TRIANGLES,v.len,g.UNSIGNED_SHORT,0,count);
    }
  }
  paint(t,cover,level,dx,dy){
    this.resize(level,cover);
    const g=this.gl,P=this.programs,m=this.modes[level];
    const {layers,params,dust,shift}=score(t,cover,this.w/this.h,dx,dy);
    const density=m.dots;
    Object.assign(params,{aspect:this.w/this.h,h:this.h,density,jitter:shift.map(x=>x*this.h)});
    for(const pg of Object.values(P)) this.use(pg,params);
    if(!cover){this.bind(this.map);this.objects(P.caster,layers,1);}
    if(params.wet){
      this.bind(this.mirror);g.disable(g.DEPTH_TEST);this.plane(P.sky,{flip:-1});
      this.objects(P.body,layers,-1);this.mip(this.mirror);
    }
    this.bind(this.film);g.disable(g.DEPTH_TEST);this.plane(P.sky,{flip:1});
    this.objects(P.body,layers,1);
    if(params.wet)this.plane(P.pool,{});
    g.depthMask(false);g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);
    this.use(P.dust,{});g.bindVertexArray(this.empty);g.drawArrays(g.POINTS,0,Math.ceil(dust*density));
    this.mip(this.film);
    this.bind(null);g.disable(g.DEPTH_TEST);this.plane(P.finish,{});
  }
}
