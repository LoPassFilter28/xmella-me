// Parametric particle instruments. One point is one grain of luminous material.
class Constellations{
  constructor(canvas){
    const gl=this.g=canvas.getContext('webgl2',{alpha:false,depth:false,antialias:false});
    if(!gl)throw Error('No WebGL');
    this.canvas=canvas;
    function program(v,f){
      const p=gl.createProgram();
      for(const [type,source] of [[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){
        const s=gl.createShader(type);
        gl.shaderSource(s,'#version 300 es\nprecision highp float;\n'+source);
        gl.compileShader(s);
        if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));
        gl.attachShader(p,s);gl.deleteShader(s);
      }
      gl.linkProgram(p);
      if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p));
      gl.useProgram(p);const loc={};
      for(let i=0;i<gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS);i++){
        const name=gl.getActiveUniform(p,i).name.replace('[0]','');
        loc[name]=gl.getUniformLocation(p,name);
      }
      return {p,loc};
    }
    this.dots=program(`
      uniform vec2 resolution,mouse;
      uniform vec4 sound;
      uniform float t,eq[64],power;
      uniform int mode;
      out vec3 tint;
      const float TAU=6.2831853;
      const vec3 gold=vec3(1.,.50,.16),ice=vec3(.18,.69,.88),ivory=vec3(1.,.87,.6);
      float rand(uint i){
        i^=i>>16;i*=0x7feb352du;i^=i>>15;i*=0x846ca68bu;i^=i>>16;
        return float(i)/4294967295.;
      }
      mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
      float band(float x){
        float f=clamp(x,0.,1.)*62.;
        return mix(eq[int(f)],eq[int(f)+1],fract(f));
      }
      void main(){
        uint id=uint(gl_VertexID)*7u;
        float u=rand(id+1u),v=rand(id+2u),k=rand(id+3u),h=rand(id+4u),j=rand(id+5u);
        float bass=sound.x,mid=sound.y,treble=sound.z,beat=sound.w;
        float a=u*TAU,s=t*.21,scale=resolution.y/960.;
        vec3 p=vec3(0),col=ivory;
        float lum=.26,radius=1.8,focus=0.;
        float aspect=resolution.x/resolution.y;
        if(j<.056){
          // Distant moving dust, with a few large out-of-focus sparks.
          p=vec3((u-.5)*5.,(v-.5)*3.,k*2.-1.);
          p.xy=rot(.16*sin(s*.37)+s*.04)*p.xy;
          p.y+=.05*sin(s*2.+a*5.);
          col=mix(ice,ivory,k);
          lum=(.15+.13*sin(a*12.+t)+treble*.65)*(.1+pow(h,3.)*3.);
          radius=1.7+4.*pow(h,12.);
          if(j<.0015){radius=8.+32.*pow(h,3.);lum*=.071;}
        }else if(mode==0){
          // A torus folded on itself in seven lobes, surrounded by gold leaf orbits.
          float b=TAU*floor(v*78.)/78.+.011*(k-.5);
          float w=a*7.+s*2.,q=band(abs(sin(2.*a+s*.15)));
          float bend=.57*sin(a*3.+s*1.8)+.33*sin(w)+.52*bass;
          float tube=(.165+.054*sin(a*5.-s)+q*.112+.042*beat)*(1.+.09*(h-.5));
          float r=.622+.047*sin(5.*a+s)+tube*cos(b+bend*1.6)+.12*bass;
          float z=tube*sin(b+bend*1.6)+.22*sin(3.*a-s)+.11*sin(w+s+mid);
          if(j<.24){r=.86+floor(v*9.)*.018+.025*sin(a*4.+s+v*1.2);z=sin(a*2.+v*3.-s)*.21;lum=.18;col=gold;}
          else{col=mix(ice,ivory,smoothstep(-.7,.8,sin(b+w*.3+s)));col=mix(col,gold,.76*pow(abs(sin(w*.5)),3.));}
          p=vec3(r*cos(a),r*sin(a),z);
          p.xz=rot(.41*sin(.73*s)+mouse.x*.4)*p.xz;
          p.yz=rot(.36*cos(s*.84)+mouse.y*.32)*p.yz;
          p.xy=rot(.32*s)*p.xy;
          lum*=.46+pow(.5+.5*cos(b*3.+w+s),8.)*2.8+q*1.4+beat;
          if(h>.98){p*=.7+k*.65;lum*=1.7;}
          focus=p.z-.1;
        }else if(mode==1){
          // A woven sea. Depth gives a different time and pitch to every strand.
          float z=2.*floor(175.*v)/175.-1.,x=(u-.5)*5.8;
          float q=band(.8*abs(u-.5)+.5*v);
          float phi=3.4*x+5.*z-s*2.5+.7*sin(z*4.+x*2.+s);
          float y=.21*sin(phi)+.17*cos(1.7*x-3.5*z+s)+.09*sin(8.*x+z*5.+s*4.);
          y*=.87+q*.9+mid*.23;
          y+=.096*sin(x*1.9+s*2.)+(.08+.2*bass)*cos(x*2.7-z*3.-s*2.2);
          p=vec3(x,y-z*.49+.006*(k-.5),z);
          p.xy=rot(.09*cos(s*.58)+mouse.x*.15)*p.xy;
          p.yz=rot(.15*sin(s*.7)+mouse.y*.29)*p.yz;
          col=mix(vec3(.055,.54,.64),vec3(.30,.60,1.),.5+.5*sin(3.*z+x));
          col=mix(col,mix(ivory,gold,k),smoothstep(.04,.42,y)+.03);
          lum=.36+.18*cos(2.7*x+z*3.)+q*.58;
          if(h>.947){p.y+=.29*k*k*(1.+treble);lum*=2.7;radius=2.+2.*k;}
          focus=z+.16;
        }else{
          // Nested phyllotactic sails. Each radial fold samples the spectrum.
          float blade=floor(v*34.),b=fract(v*34.),l=blade/34.;
          float q=band(.08+.8*l),x=u*(1.-u)*4.;
          float theta=blade*2.39996323+.7*u+.3*sin(2.*s+l*6.)+s*.33;
          float size=(.33+.74*l)*(.92+.16*bass+.1*q);
          float r=.065+size*u;
          float breadth=pow(x,.73)*(.094+.22*l)*(.8+.3*mid+q*.23);
          float d=(floor(b*34.)/33.-.5)*2.;
          p=vec3(r,d*breadth+.003*(k-.5),size*(.37*sin(u*4.+s+blade*.48)+.17*d*d-.32*l)+.16);
          p.xy=rot(theta+.25*d*d*x)*p.xy;
          p.yz=rot(.56*cos(.81*s)+mouse.y*.28)*p.yz;
          p.xz=rot(.41*sin(.54*s)+mouse.x*.3)*p.xz;
          col=mix(vec3(.52,.16,.32),vec3(1.,.31,.11),.5+.5*sin(blade*2.+s));
          col=mix(col,ivory,pow(abs(d),4.));
          if(mod(blade,5.)<.5)col=mix(vec3(.2,.28,.68),ivory,u);
          lum=(.048+.13*u+.31*pow(abs(d),5.)+.64*pow(u,10.))*(1.+q+.7*beat);
          if(h>.966){p*=1.+.4*k;lum*=2.;}
          focus=p.z+.14;
        }
        float lens=3.9/(3.9-p.z),dof=abs(focus)*3.;
        float sz=max(1.2,(radius+dof+3.2*pow(k,43.))*scale*lens);
        gl_Position=vec4(p.xy*vec2(1./aspect,1.)*lens*min(1.,aspect*1.19),0.,1.);
        gl_PointSize=sz;
        tint=col*lum*(.27+1.25*h*h+treble*.37)*power*pow(1.9*scale/sz,1.33);
      }`,`
      in vec3 tint;out vec4 color;
      void main(){vec2 d=gl_PointCoord*2.-1.;float r=dot(d,d);color=vec4(tint*exp(-3.5*r),1.);}`);
    this.final=program(`
      out vec2 uv;void main(){uv=vec2((gl_VertexID<<1)&2,gl_VertexID&2);gl_Position=vec4(2.*uv-1.,0.,1.);}`,`
      uniform sampler2D field;
      uniform int mode;
      uniform float t;
      in vec2 uv;out vec4 color;
      void main(){
        vec3 c=textureLod(field,uv,0.).rgb*1.3;
        c+=textureLod(field,uv,2.).rgb*.52+textureLod(field,uv,4.).rgb*.65+textureLod(field,uv,6.).rgb*.83;
        c+=textureLod(field,uv,8.).rgb*.7;
        float glow=exp(-4.*length(uv-.5));
        vec3 sky=mode==2?vec3(.047,.011,.032):vec3(.006,.033,.062);
        c=1.-exp(-c*1.52);
        c+=sky*(.35+glow*1.6);
        c*=1.-.91*dot(uv-.5,uv-.5);
        float grain=fract(52.982*fract(dot(gl_FragCoord.xy+fract(t),vec2(.06711056,.00583715))));
        color=vec4(pow(c,vec3(.82))+.022*(grain-.5),1.);
      }`);
    this.tex=gl.createTexture();this.fb=gl.createFramebuffer();
    gl.bindTexture(gl.TEXTURE_2D,this.tex);
    for(const key of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T])gl.texParameteri(gl.TEXTURE_2D,key,gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);
    gl.bindFramebuffer(gl.FRAMEBUFFER,this.fb);
    gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,this.tex,0);
  }
  render(t,mode,eq,sound,mouse){
    const g=this.g,c=this.canvas,ratio=Math.min(devicePixelRatio,1.75,2020/Math.max(innerWidth,innerHeight));
    const w=Math.max(4,Math.floor(innerWidth*ratio)),h=Math.max(4,Math.floor(innerHeight*ratio));
    if(this.w!==w||this.h!==h){
      this.w=c.width=w;this.h=c.height=h;g.viewport(0,0,w,h);
      g.bindTexture(g.TEXTURE_2D,this.tex);
      g.texImage2D(g.TEXTURE_2D,0,g.RGBA8,w,h,0,g.RGBA,g.UNSIGNED_BYTE,null);
    }
    const count=Math.round(Math.min(480000,Math.max(105000,Math.sqrt(w*h)*295)));
    g.bindFramebuffer(g.FRAMEBUFFER,this.fb);g.clear(g.COLOR_BUFFER_BIT);
    g.enable(g.BLEND);g.blendFunc(g.ONE,g.ONE);g.useProgram(this.dots.p);
    const u=this.dots.loc;
    g.uniform1f(u.power,2.12*320000/count*Math.min(1,Math.pow(w/h,1.84)));
    g.uniform1fv(u.eq,eq);g.uniform4fv(u.sound,sound);g.uniform2fv(u.mouse,mouse);
    g.uniform2f(u.resolution,w,h);g.uniform1f(u.t,t);g.uniform1i(u.mode,mode);
    g.drawArrays(g.POINTS,0,count);
    g.bindFramebuffer(g.FRAMEBUFFER,null);g.disable(g.BLEND);
    g.generateMipmap(g.TEXTURE_2D);g.useProgram(this.final.p);
    g.uniform1f(this.final.loc.t,t);g.uniform1i(this.final.loc.mode,mode);g.drawArrays(g.TRIANGLES,0,3);
  }
}

