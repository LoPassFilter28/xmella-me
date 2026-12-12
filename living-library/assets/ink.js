// Low-power interpretation. All marks are computed here, including the star atlas.
class Ink {
  constructor(canvas){
    this.el=canvas;this.c=canvas.getContext('2d',{alpha:false});
    this.sky=document.createElement('canvas');
  }
  resize(){
    const el=this.el,scale=Math.min(1.5,devicePixelRatio,1540/Math.max(el.clientWidth,el.clientHeight));
    const w=Math.max(2,Math.round(el.clientWidth*scale)),h=Math.max(2,Math.round(el.clientHeight*scale));
    if(w===this.w&&h===this.h)return;
    this.w=el.width=this.sky.width=w;this.h=el.height=this.sky.height=h;
    const ctx=this.sky.getContext('2d');
    let seed=713;
    function random(){seed^=seed<<13;seed^=seed>>>17;seed^=seed<<5;return (seed>>>0)/4294967296;}
    ctx.fillStyle='#030813';ctx.fillRect(0,0,w,h);
    for(let j=0;j<66;j++){
      const x=w*random(),y=h*(.22+x/w*.51+.47*(random()-.5)),r=(.12+.36*random())*w;
      const g=ctx.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,j%5===1?'#bd874313':'#08728b15');g.addColorStop(1,'#0d1f4600');
      ctx.fillStyle=g;ctx.fillRect(x-r,y-r,2*r,2*r);
    }
    ctx.fillStyle='#e5efff';
    for(let j=0;j<2500;j++){
      ctx.globalAlpha=.3+random()*.7;const k=.33+Math.pow(random(),4)*1.54;
      ctx.fillRect(random()*w,random()*h,k,k);
    }
  }
  paint(t,cover,level,dx,dy){
    this.resize();
    const {c,w,h}=this,ratio=w/h,A=score(t,cover,ratio,dx,dy).params;
    const {sin,cos,PI}=Math,Q=2*PI,p=A.part,[beat,low,mid,hi]=A.snd;
    c.drawImage(this.sky,0,0);
    c.save();
    const x=cover?(ratio<1.05?.5:.69):.5,y=cover?(ratio<1.05?.32:.49):.5;
    const R=Math.min(w,h)*(cover?(ratio<1.05?Math.min(.30,.152/ratio):.29):(.17+.043*sin(t*.48)+.026*beat));
    c.translate(w*x+R*.1*dx,h*y+R*.1*dy);c.scale(R,R);
    const halo=(x,y,r,color)=>{
      const g=c.createRadialGradient(x,y,0,x,y,r);
      g.addColorStop(0,color);g.addColorStop(1,'#00000000');
      c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);
    };
    const arc=(r,s,a=0,b=Q)=>{c.beginPath();c.ellipse(0,0,r,s,0,a,b);c.stroke()};
    const orbit=(front)=>{
      c.save();c.rotate(-.39+.06*sin(.37*t)+dx*.075);
      for(let i=0;i<23;i++){
        const radius=1.12+i*.038+.084*cos(.2*t+i*.24);
        c.lineWidth=(i%5===0?1.55:.64)/R;c.strokeStyle=i%3===1?'#f4bc69b3':'#fff0c778';
        const thick=radius*(.23+.045*sin(t*.25+i*.13));
        arc(radius,thick,front?0:PI,front?PI:Q);
        const phi=(i*2.4+t*(cover?.07:.33))%Q;
        if(front===(phi<=PI)){
          c.fillStyle='#ffdda4';c.beginPath();c.arc(radius*cos(phi),thick*sin(phi),i%7?.009:.032,0,Q);c.fill();
        }
      }c.restore()
    };
    const pulse=[5,7,8,19,20].includes(p),spiral=[6,10,11,15,16].includes(p);
    halo(0,0,2.43,'#106584cd');
    if(pulse||spiral){
      for(let j=2;j>=0;j--){
        c.save();c.rotate((j%2?-1:1)*t*.14);
        for(let i=0;i<24;i++){
          const d=1.18+.56*j+.19*sin(.8*t+i*.61)+mid*.3;
          c.rotate(Q/24);c.lineWidth=.85/R;
          const g=c.createLinearGradient(0,0,d,.3);g.addColorStop(0,'#04212d');g.addColorStop(.66,j%2?'#8a5020':'#1a414c');g.addColorStop(1,'#ffdc96');
          c.fillStyle=g;c.strokeStyle='#ffd78c';
          c.beginPath();c.moveTo(.27,0);c.bezierCurveTo(.43,-.26,d*.78,-.58,d,.16);
          c.bezierCurveTo(d*.78,-.04,.64,.58,.27,0);c.fill();c.stroke();
        }
        c.restore();
      }
    }
    if(spiral||p===14){
      c.fillStyle='#ffe6b9';
      for(let i=0;i<4900;i++){
        let r=.29+2.78*(i/4900),a=i%7*Q/7+r*r+.72*t+sin(i*.7)*.23;
        c.globalAlpha=.32+.4*sin(.61*i)+.22*hi;
        c.fillRect(r*cos(a),r*sin(a),.009,.009);
      }c.globalAlpha=1;
    }
    if(A.wet){
      c.save();c.translate(0,1.21);c.lineWidth=1/R;
      for(let i=0;i<26;i++){
        const r=(i*.26+t*.57)%6.76;c.strokeStyle='rgba(252,191,106,'+(.36/(1+r))+')';arc(r,.17*r);
      }c.restore();
    }
    c.lineWidth=1/R;c.strokeStyle='#d3a66688';arc(1.42,1.42);arc(1.46,1.46);
    orbit(false);
    const k=pulse?.63:spiral?.36:1;
    c.save();c.scale(k,k);
    const g=c.createRadialGradient(-.61,-.8,0,-.54,-.68,1.88);
    g.addColorStop(0,'#ffeca8');g.addColorStop(.14,'#a97337');g.addColorStop(.4,A.earth?'#10495a':'#162e3e');g.addColorStop(.84,'#010713');g.addColorStop(1,'#155066');
    c.fillStyle=g;c.beginPath();c.arc(0,0,1,0,Q);c.fill();c.clip();
    c.rotate(-.23);c.fillStyle='#ffe3ac';
    for(let i=0;i<9600;i++){
      const lat=sin(i*17.1),az=i*2.39996,lon=az+t*(cover?.031:.22);
      if(cos(lon)<0)continue;
      const a=sin(lon)*Math.sqrt(1-lat*lat),f=sin(17*lat+sin(az*3)*6)+sin(az*8+lat*4)+sin(36*lat+az*13)*.51;
      if(f>0){c.globalAlpha=.31+.39*sin(i*2.7)+.24*mid;c.fillRect(a,lat,.006,.006)}
    }
    c.restore();
    orbit(true);halo(-.74*k,-.685*k,.74,'#ffb45ca4');halo(-.74*k,-.685*k,.196,'#fff9d9');
    c.restore();
    if(!cover){c.fillStyle='rgba(0,0,0,'+(1-smooth(t/.66)*(1-smooth((t-107.63)/2.29)))+')';c.fillRect(0,0,w,h)}
  }
}
