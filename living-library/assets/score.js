// Living Library · camera, choreography and optical parameters, in seconds.
// p=23 is a free-running overture. The film is p=0..22.
const cuts = [0,8,12,16,20,24,30,36,40,44,48,52,56,60,64,72,76,80,86,88,96,100,104,110];
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
function smooth(x){ x=clamp(x); return x*x*(3-2*x); }
const unit = a=>{let len=Math.hypot(...a);return a.map(x=>x/len)};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
window.transient=0;
const music = Uint8Array.from(atob(SPECTRUM),x=>x.charCodeAt(0));
function soundAt(t){
  let x=clamp(t*100,0,10998.999),i=Math.floor(x),f=x-i;
  return [0,1,2,3].map(k=>(music[4*i+k]*(1-f)+music[4*i+k+4]*f)*1.14/255);
}
function score(t,cover,ratio,dx,dy){
  const {sin,cos}=Math;
  let p=cover?23:clamp(cuts.findIndex(x=>x>Math.min(t,109.999))-1,0,22);
  let l=cover?t:t-cuts[p], u=cover?0:l/(cuts[p+1]-cuts[p]),v=.56*u+.44*smooth(u);
  let org=[0,4,0],eye,tar,rad=1.3,open=0,tilt=0,spin=.12*t,power=.45,earth=0,f=1.21,roll=0,focus=0,ap=.035,sun=[.27,.15,1.22,.2];
  let wet=1,dust=36000,field=0,gain=1,shift=[0,0];
  let layers=[];
  const orbit=(a,e,r)=>[org[0]+r*sin(a)*cos(e),org[1]+r*sin(e),org[2]+r*cos(a)*cos(e)];
  function hall(mode=0){
    layers.push([1,32,0],[2,32,0],[3,128,0],[4,64,0]);
    if(mode!==1)layers.push([1,40,1],[2,40,1],[3,160,1]);
    if(mode===2)layers.push([1,18,2],[2,18,2],[3,72,2]);
  }
  const core=()=>layers.push([0,1]), halo=(n=5)=>layers.push([8,2*n]), flower=()=>layers.push([7,96]);
  function rings(n,keys=true){layers.push([5,5*n]);if(keys)layers.push([6,96*n]);}
  switch(p){
    case 0:
      org=[0,3.4,0];tar=[0,3.03+.43*v,0];eye=orbit(.021-.023*v,-.096-.039*v,28-15.8*v);f=1.31+.18*v;
      sun=[-.38+.39*v,.053+.073*v,1.09,.34];power=.32+.38*v;rad=1.67;hall(2);core();halo(3);break;
    case 1:
      eye=orbit(-1.13+.64*v,.33-.227*v,5.75-1.32*v);tar=[-1.52+.68*v,4.53,-.39];roll=-.59+.46*v;
      f=1.59;ap=.27;focus=3.92-.42*v;tilt=1.225;spin=.21*t;power=.77;
      sun=[-.42,.27,1,.5];hall(1);rings(4);core();break;
    case 2:
      eye=orbit(.65*v,1.42-.50*v,6.7-1.6*v);tilt=.09+.58*v;spin=.23*t;roll=.57*v;power=.88;f=.97;
      core();rings(4);halo(3);sun=[-.47,.28,1,.46];break;
    case 3:
      eye=orbit(-.46+.48*v,.04,10.5-3.9*v);rad=1.52;tar=[0,4.03,0];f=1.49;power=.34+.6*v;
      tilt=1.5;spin=t*.56;sun=[-.08,.17,.51,.85];core();rings(2,false);halo(6);dust=84000;break;
    case 4:
      eye=orbit(.13-.13*v,.03-.03*v,5.13-3.07*v);rad=1.66;f=1.22-.52*v;tilt=1.56;power=1.1+v;
      sun=[0,.01,.58,1];core();halo(6);field=1;dust=145000;break;
    case 5:
      open=.12+.88*smooth(l/3.3);tilt=.15+.08*sin(l);org=[0,3.95+.87*v,0];tar=[0,org[1]+.41,0];rad=1.6;
      eye=orbit(-.29+.73*v,-.15+.64*v,14.3+5.5*smooth(u*1.7)-3.7*v);
      f=1.15-.16*v;spin=.23*t;power=1.27;sun=[.34-.51*v,.27,1.48,.25];hall();flower();core();halo();dust=112000;break;
    case 6:
      org=[0,0,0];tar=[0,0,-4];wet=0;eye=[.64*sin(l),.65*cos(l),10-6*v];roll=-.64+.99*v;
      f=.99+.25*v;sun=[.22,.21,.38,1];power=1.15;layers.push([9,552],[10,20]);field=2;dust=245000;break;
    case 7:
      open=.79+.19*sin(l*1.44);power=.95;spin=t*.37;eye=orbit(.24,1.563,17.2-4.9*v);roll=.12+.95*v;
      f=1.08;sun=[-.51,.34,.98,.39];core();flower();rings(3);halo(2);dust=56000;break;
    case 8:
      tilt=.4+.75*v;open=.93-.36*v;eye=orbit(2.21+.86*v,.22-.18*v,10.7-2.53*v);roll=-.11-.38*v;
      tar=[-1.2,4.5,0];f=1.38;ap=.13;sun=[-.67,.21,1.41,.13];hall(1);core();flower();halo();break;
    case 9:
      eye=orbit(-.21+.25*v,.09+.79*v,23-9*v);org=[0,5.6+3.2*v,0];f=1.01;roll=.05+.89*v;
      tilt=1.52-.78*v;spin=t*.43;rad=1.8;power=1.46;hall();rings(4);core();halo(4);
      sun=[-.72,.37,1.22,.37];dust=102000;break;
    case 10:case 11:
      org=[0,0,0];wet=0;power=1.38;sun=[-.42,.37,.61,.96];
      if(p===10){eye=[8*sin(.57*l),-5+l*2.36,8*cos(.57*l)];tar=[0,-3.5+l*2.27,0];roll=-.32+.53*v;f=1.06;}
      else{eye=[.36*sin(l),-7.4+l*3.19,.48*cos(l)];tar=[.3,23,.1];f=.77+.39*v;roll=-.33*l;}
      field=3;dust=195000;layers.push([11,390],[12,18]);break;
    case 12:case 13:
      org=[0,0,0];wet=0;earth=1;power=1.05;rad=4.1;sun=[-.81+.12*(t-56),.19+.068*(t-56),1.27,1];
      if(p===12){eye=orbit(-.52+.31*v,.32-.26*v,6.38+1.7*v);tar=[.48,3.14-.52*v,.55];roll=-.27+.14*v;f=1.22;}
      else{eye=orbit(.26+.36*v,-.19+.31*v,11.1+5.1*v);tar=[-1.81+2.06*v,.04,0];roll=.22-.16*v;f=1.19;
      tilt=.31;spin=.22*t;layers.push([13,468],[14,6]);}
      core();dust=27000;break;
    case 14:
      org=[0,0,0];wet=0;sun=[.47,.31,.51,1];eye=orbit(-.38+.92*v,-.19+.38*v,14.1-4.48*v);eye[1]+=2.21*v;
      tar=[-.85+1.67*v,-1.06+3.83*v,0];roll=.16-.37*v;f=1.19;ap=.174;power=1.03;
      layers.push([15,9],[16,324],[17,216],[18,576]);field=4;dust=98000;break;
    case 15:case 16:
      org=[0,0,0];wet=0;field=5;power=1.12;sun=[.87,.32,.42,1];dust=853000;
      if(p===15){eye=[-4+l*2.31,1.45-.94*v,8.26-2.8*v];tar=[1,.5,-1];roll=-.21+.48*v;f=1.06;}
      else{field=6;dust=960000;eye=orbit(-.43+.81*v,.59-.74*v,14.2-8.2*v);tar=[.22-.27*v,0,0];roll=-.37+.67*v;f=1.28;}
      break;
    case 17:
      org=[0,6.7,0];eye=orbit(-.47+1.39*v,-.23+.58*v,24-11.55*v);spin=.29*t;tilt=.54-.33*v;
      roll=-.09;power=1.25;rad=1.92;sun=[.44,.17,1.21,.31];hall();core();
      layers.push([13,636],[14,9]);halo(4);dust=140000;break;
    case 18:
      org=[0,5,0];eye=orbit(.33,.16-.12*v,7.83-2.3*v);wet=0;rad=2;power=.85+v;sun=[-.26,.09,.53,.92];
      core();halo(6);field=1;dust=155000;break;
    case 19:case 20:
      org=[0,5.45,0];rad=2.47;earth=1;power=1.27;f=1.19;tilt=.13;spin=t*.21;
      if(p===19){eye=orbit(-.36+.79*v,.62-.69*v,14.1+8.25*v);open=.29+.71*smooth(l/3.83);sun=[.83-.98*v,.23,1.33,.18];}
      else{eye=orbit(.43+.44*v,-.07+.85*v,22.35-11.13*v);open=1-.96*smooth(u);sun=[-.15-.59*v,.23-.17*v,1.33-.62*v,.18+.75*v];}
      hall();core();flower();halo(3);dust=127000;break;
    case 21:
      org=[0,3.93,0];eye=orbit(-.33+.42*v,.22-.39*v,9.6+5.13*v);power=1.3-.29*v;rad=1.91;tilt=1.54;spin=.67*t;
      f=1.23;sun=[.1,.03,.61,.91];core();rings(2,false);halo(3);field=1;dust=130000;if(t>102.4)hall();break;
    case 22:
      org=[0,3.93-6.26*smooth(l/4.94),0];tar=[0,3.93-3.76*smooth(l/4.63),0];
      eye=[1.305-1.305*v,1.44+1.18*v,14.46+10.08*v];rad=1.91;power=1.01-.79*smooth(u);tilt=1.54;spin=.67*t;
      sun=[.1,.03,.61-.54*v,.91];f=1.23;core();hall();halo(3);dust=45000;break;
    case 23:
      org=[0,0,0];wet=0;earth=1;power=.79;rad=3.64;
      eye=orbit(.14*sin(t*.13),.091+.021*cos(t*.12),16.4);
      f=ratio<1.05?Math.min(.677,ratio*1.39):clamp(ratio*.78,.91,1.53);
      shift=ratio<1.05?[0,.196]:[.191*ratio,.012];
      sun=[-.71,.47,.84,1];core();layers.push([19,14],[20,4]);field=7;dust=104000;break;
  }
  tar=tar||org;
  const to=tar.map((x,i)=>x-eye[i]);
  const z=unit(to),x=unit(cross(z,[0,1,0])),y=unit(cross(x,z));
  const xr=x.map((n,i)=>n*cos(roll)+y[i]*sin(roll)),yr=y.map((n,i)=>n*cos(roll)-x[i]*sin(roll));
  const distance=Math.hypot(...to), drag=cover?.075:.052;
  eye=eye.map((n,i)=>n+drag*distance*(xr[i]*dx-yr[i]*dy));
  const camZ=unit(tar.map((a,i)=>a-eye[i])),camY=unit(cross(xr,camZ)),camX=cross(camZ,camY);
  if(!cover)f*=Math.min(1, .16+.74*ratio);
  const bands=cover?[.4,.11,.3,.32]:soundAt(t);
  if(!cover)bands[2]+=.12*window.transient;
  return {layers,dust,shift,params:{part:p,t,l,u,eye,camX,camY,camZ,rad,earth,org,field,sun,
    flower:[open,tilt,spin,power],lens:[f,focus||distance,ap,gain],wet,snd:bands}};
}

