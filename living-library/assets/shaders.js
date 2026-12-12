// Living Library / WebGL 2. All vertex and fragment programs are local.
const GLSL = {
shared:`#version 300 es
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler3D;
precision highp sampler2DShadow;
uniform float density;
uniform float t,l,u,rad,aspect,h;
uniform vec4 snd,sun,lens,flower;
uniform vec3 eye,camX,camY,camZ,org;
uniform int part,field,earth,wet;
uniform float flip;
uniform vec2 jitter;
uniform sampler2D bands;
float note(float id,float delay){
    float now=clamp(t-delay,0.,109.99);
    float row=floor(now/11.);
    return 1.14*textureLod(bands,vec2((row*24.+mod(id,24.)+.5)/240.,(now*100.-row*1100.+.5)/1100.),0.).r;
}
uniform sampler3D randoms;
#define P 3.14159265359
#define Q 6.28318530718
#define S smoothstep
#define bass snd.x
#define openK flower.x
#define spin flower.z
#define heat flower.w
const vec3 gold=vec3(1.,.499,.123),pearl=vec3(1.,.889,.69),blue=vec3(.089,.514,.912);
float sat(float x){return clamp(x,0.,1.);}
float wave(float r){return .5+.5*sin(r);}
float sq(float x){return x*x;}
float bell(float x){return exp(-x*x);}
float sm(float v){return v*v*(3.-2.*v);}
vec3 tri(vec3 v){v=fract(v);return v*v*(3.-2.*v);}
float lum(vec3 c){return dot(c,vec3(.222,.707,.071));}
float rnd(float v){uint x=uint(v+1.)*747796405u+2891336453u; x=((x>>((x>>28u)+4u))^x)*277803737u;return float((x>>22u)^x)/4294967296.;}
vec3 r3(float i){return vec3(rnd(3.*i),rnd(3.*i+1.),rnd(3.*i+2.));}
float hash(vec2 p){vec3 k=fract(vec3(p.xyx)*vec3(.132,.103,.176));k+=dot(k,k.yzx+33.33);return fract((k.x+k.y)*k.z);}
float noise(vec3 p){return textureLod(randoms,(floor(p)+tri(p)+.5)/128.,0.).r;}
float fb(vec3 p){float n=.0,a=.52;for(int k=0;k<5;k++){n+=a*noise(p);p=p.zxy*2.08+vec3(3.5,7.,2.);a*=.49;}return n;}
float turbulence(vec3 p){float n=.0,a=.54;for(int k=0;k<6;k++){n+=a*abs(2.*noise(p)-1.);p=p.zxy*2.11+vec3(8.5,13.,52.);a*=.5;}return n;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
mat3 X(float a){float c=cos(a),s=sin(a);return mat3(1,0,0,0,c,s,0,-s,c);}
mat3 Y(float a){float c=cos(a),s=sin(a);return mat3(c,0,-s,0,1,0,s,0,c);}
mat3 Z(float a){float c=cos(a),s=sin(a);return mat3(c,s,0,-s,c,0,0,0,1);}
mat3 master(){return X(flower.y);}
vec3 light(){return normalize(vec3(sun.x,sun.y,-1));}
vec3 origin(){return eye*vec3(1,flip,1);}
vec3 ray(vec2 uv){vec2 m=(uv-.5)*vec2(aspect,1.)-jitter/h;return normalize(camZ*lens.x+camX*m.x+camY*m.y)*vec3(1,flip,1);}
vec3 project(vec3 p){vec3 d=(p-origin())*vec3(1,flip,1);return vec3(dot(d,camX),dot(d,camY),dot(d,camZ));}
vec4 screen(vec3 p){vec3 a=project(p);return vec4(2.*(lens.x*a.xy+jitter*a.z/h)/vec2(aspect,1.),1.00031*a.z-.054,a.z);}
float coc(float z){return min(5.,lens.z*13.*abs(lens.y-z)/max(.1,z));}
uniform sampler2DShadow shadeMap;
uniform int shadowpass;
float extent(){return (part==0||part==5||part==9||part==17||part>=19)?34.:17.;}
vec3 inLight(vec3 wp){
    vec3 k=light();
    vec3 x=normalize(cross(k,vec3(0,1,0)));
    vec3 y=cross(x,k);
    vec3 d=wp-org;
    return vec3(dot(d,x)/extent(), dot(d,y)/extent(), -dot(d,k)/86.);
}
float shadow(vec3 wp,vec3 n){
    if(part==23)return 1.;
    float c=abs(dot(n,light()));
    vec3 coord=.5+.5*inLight(wp+n*sign(dot(n,light()))*extent()*.00155*(1.-c));
    coord.z-=.000101+.000061*(1.-c);
    float v=.0;
    for(int j=0;j<5;j++){
        vec2 d=vec2(cos(float(j)*2.4),sin(float(j)*2.4));
        v+=texture(shadeMap,vec3(coord.xy+d*sqrt(float(j))*.000257,coord.z));
    }
    float edge=max(abs(coord.x-.5),abs(coord.y-.5));
    return mix(v/5.,.47,S(.451,.50,edge));
}
vec3 ambient(vec3 d){
    return mix(vec3(.034,.082,.108),vec3(.008,.018,.041),sun.w)+vec3(.51,.45,.32)*exp(-abs(d.y)*5.8)*(.098+sun.z*.45);
}
vec3 fog(vec3 c,vec3 p,vec3 rd){
    float dist=length(p-origin());
    float foggy=(1.-sun.w)*(.0042+.0037*exp(-.16*max(0.,p.y)));
    vec3 air=mix(vec3(.059,.145,.184),vec3(.93,.53,.24)*1.08,pow(sat(dot(rd,light())),6.))*sun.z;
    float shafts=pow(wave(13.*atan(p.z,p.x)+.71*t),4.);
    return mix(air,c,exp(-dist*foggy*(.67+.47*shafts)));
}
vec3 spherical(float a,float b){return vec3(cos(a)*cos(b),sin(b),sin(a)*cos(b));}
vec3 current(float k,float v,float tm){
    float phase=k*Q/5.;
    float q=v*10.+phase+1.4*sin(.74*v+3.*k+tm*.29);
    float a=2.4*v-tm*1.11+phase;
    return vec3(12.*v,1.37*sin(a)+.61*sin(q+.48*tm)+.22*cos(21.*v+tm),-1.8+3.75*cos(a+.3*sin(q))+.68*sin(q));
}
vec3 medusa(int j){
    if(j==0)return vec3(.51*sin(.66*l),1.58+.49*l+.22*cos(3.1*l)-1.47,.0);
    vec3 a=r3(8.+float(j));
    return vec3((float(j%2)*2.-1.)*(4.+float(j)*.81),-6.41+13.4*a.y+l*(.53+.26*a.x),-5.-a.z*10.);
}
float scaleM(int j){return j==0?1.:.37+.91*rnd(float(j)*34.);}
float inhale(int j){return wave(l*3.1+float(j)*4.7);}


mat3 equator(){return Z(.337+.024*sin(.16*t))*X(.263+.047*sin(.14*t));}
`,
plane:`out vec2 uv;
void main(){uv=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);gl_Position=vec4(uv*2.-1.,.999999,1.);}
`,
body:`in vec2 uv;
uniform int form,group,count;
out vec3 pos,normal,local;
out vec2 st;
flat out int mat;
flat out float index;
void tile(out vec3 v,out vec3 n){
 int f=gl_VertexID/4;
 vec2 xy=uv*2.-1.;
 if(f<2){n=vec3(0,0,f==0?1:-1);v=vec3(xy,n.z);}
 else if(f<4){n=vec3(f==2?1:-1,0,0);v=vec3(n.x,xy);}
 else{n=vec3(0,f==4?1:-1,0);v=vec3(xy.x,n.y,xy.y);}
}
vec2 mould(int row){
 const vec2 profile[32]=vec2[32](
    vec2(-.27,1.75),vec2(.23,1.75),vec2(.27,1.61),vec2(.54,1.61),vec2(.55,1.42),vec2(.61,1.47),
    vec2(.73,1.48),vec2(.85,1.26),vec2(.91,1.22),vec2(.94,1.34),vec2(1.05,1.34),vec2(1.18,1.04),
    vec2(1.34,1.04),vec2(1.39,1.12),vec2(1.47,1.12),vec2(1.58,1.),vec2(3.37,1.02),vec2(10.52,.879),
    vec2(10.68,.943),vec2(10.77,.949),vec2(10.78,.88),vec2(10.99,.89),vec2(11.1,1.1),vec2(11.19,1.131),
    vec2(11.29,1.03),vec2(11.61,1.252),vec2(11.87,1.48),vec2(11.95,1.51),vec2(12.05,1.51),
    vec2(12.09,1.62),vec2(12.34,1.62),vec2(12.38,.0));
 return profile[clamp(row,0,31)];
}
void main(){
 int id=gl_InstanceID;float i=float(id),m=float(count);
 float a=uv.x,b=uv.y;
 index=i;st=uv;mat=0;local=vec3(0.);normal=vec3(0.);
 vec3 rnd3=r3(i+83.);
 if(form==0){
    vec3 n=spherical(a*Q,(b-.5)*P);
    local=n;normal=(part==23?Y(.54-t*.018)*Z(.26):earth==1&&part>18?X(-.36)*Y(-.161*t-1.82)*Z(.24):Y(-.124*t)*Z(.18))*n;pos=org+rad*normal;mat=earth==1?4:3;
 }
 if(form>=1&&form<=4){
    float mult=group==0?1.:group==1?1.63:.78;
    float units=group==1?40.:group==2?18.:32.;
    float r=group==1?53.6:group==2?13.7:27.1;
    float k=form==3?floor(i/4.):form==4?floor(i*.5):i;
    float theta=Q*(k+.5)/units;
    vec3 item=r3(k+22.);
    float rise=part==9?S(0.,.9,u):.0;
    vec3 base=vec3(0,-.2,0);
    mat3 orient=Y(theta);
    vec3 floorP=orient*vec3(0.,0.,r);
    bool hidden=(group==2&&cos(theta)>.64)||(group==0&&cos(theta)>.1&&part==0&&abs(sin(theta))<.32);
    if(group==2)hidden=cos(theta)>.73||cos(theta)<-.42;
    if(group==0&&part>=21)hidden=cos(theta)>.27;
    if(part>=21)base.y-=(19.*mult)*(1.-S(102.55+item.x*.7,104.98+item.z*.77,t));
    if(hidden){gl_Position=vec4(2,2,2,1);return;}
    base+=floorP+vec3(0,rise*(item.y*16.-5.),0);
    if(part==9)orient=orient*X(rise*(.18+item.z*1.34))*Z((item.x-.5)*rise);
    float w=r*sin(P/units)/mult;
    vec3 unit;
    if(form==1){
        int row=int(round(31.*b));vec2 p=mould(row);
        float shaft=S(1.39,1.58,p.x)*(1.-S(10.52,10.77,p.x));
        float grooves=pow(abs(sin(a*P*24.)),.76);
        float rr=p.y*(1.-grooves*.078*shaft)*.78;
        unit=vec3(rr*sin(Q*a),p.x,rr*cos(Q*a));
        if(row==6||row==7||row==10||row==14||row==19||row==21||row==26||row==28||row==30)mat=1;
        else mat=0;
        st=vec2(a,p.x);
        if(row==16||row==17)normal=orient*normalize(vec3(sin(Q*a),.014,cos(Q*a)));
    }
    if(form==2){
        // Projected barrel vault between adjacent capitals
        float z=b*4.;float q=min(3.,floor(z));float f=fract(z);
        vec2 ring=q<.5?vec2(f,.69):q<1.5?vec2(1.,.69-f*1.38):q<2.5?vec2(1.-f,-.69):vec2(0.,-.69+f*1.38);
        float arc=a*P;
        float radius=w-.45+.78*ring.x;
        unit=vec3(w+radius*cos(arc),12.34+radius*sin(arc),ring.y-.155);
        unit=Y(.5*Q/units)*(unit-vec3(w,0,0))+vec3(w*cos(P/units),0,-w*sin(P/units));
        mat=5;
    }
    if(form==3){
        vec3 v,n;tile(v,n);float tier=mod(i,4.);
        float ht=tier==0.?12.32:tier==1.?12.67+w:tier==2.?13.22+w:13.71+w;
        vec3 size=vec3(tier==0.?1.31:w*1.004,tier==0.?.14:tier==1.?.108:tier==2.?.447:.092,tier==0.?1.31:tier==1.?1.08:tier==2.?.87:1.14);
        unit=size*v+vec3(0.,ht,0.);
        normal=orient*n;mat=tier==1.||tier==3.?1:tier==2.?6:0;
    }
    if(form==4){
        float arc=a*Q;
        float y=mod(i,2.)==0.?11.63:.6;
        unit=vec3((.96+.054*cos(b*Q))*sin(arc),y+.054*sin(b*Q),(.96+.054*cos(b*Q))*cos(arc));
        mat=2;
    }
    local=unit;pos=base+orient*unit*mult;
 }
 if(form==5||form==6){
    float layer=form==5?floor(i/5.):floor(i/96.);
    float signR=mod(layer,2.)==0.?1.:-1.;
    float theta=spin*signR*(.73+.12*layer)+1.03*layer;
    mat3 ax=master()*Z((.023+.21*layer+.15*sin(t*1.5+layer))*(part==7?.24:1.))*X(.14*sin(.73*t+layer))*Y(theta);
    float radius=rad+.42+layer*.71;
    if(form==5){
        float strip=mod(i,5.);
        float scale=strip==0.?.081:strip<3.?.031:.013;
        float r=radius+(strip==0.?0.:strip==1.?-.133:strip==2.?.133:strip==3.?.19:-.19);
        vec3 n=Y(a*Q)*vec3(0,sin(b*Q),cos(b*Q));
        local=Y(a*Q)*vec3(0,0,r)+scale*n;
        normal=ax*n;
        mat=strip<3.?7:2;
    }else{
        vec3 v,n;tile(v,n);float az=Q*mod(i,96.)/96.;
        float hit=pow(wave(az*6.-t*5.+layer),5.)*(.41+.68*snd.z+.23*bass);
        float key=mod(i,8.)==0.?1.:.0;
        float excite=note(i,layer*.052);
        vec3 size=vec3(.026*radius,.056+.132*hit+.088*key+.244*excite,.156+.098*key+.071*excite);
        local=Y(az)*(v*size+vec3(0,0,radius));
        normal=ax*Y(az)*n;
        mat=key>0.?16:id%3==0?1:8;
    }
    pos=org+ax*local*(part==21?1.-.82*S(102.38,103.94,t):1.);
 }
 if(form==7){
    float row=floor(i/24.),q=mod(i,24.);
    float phi=Q*(q+row*.473)/24.;
    float tier=row/3.;
    float open=sat(openK+(tier-.49)*.34+.052*sin(phi*4.+2.*t)+.037*bass+.023*note(q,row*.04));
    float angle=.025+open*(1.02+.67*tier)+.086*sin(3.*a+1.4*t+phi);
    float len=5.46+.43*tier+rad*.44;
    float bow=1.38*sin(P*a)*(1.-open*.665);
    float rim=.71+1.68*tier+.52*(rad-1.3);
    float rho=mix(rim+bow,rim*.51+bow,sm(a))+len*sin(angle)*a;
    float y=(-1.45-1.11*tier-.49*(rad-1.3))+len*a*cos(angle)+.96*open*sin(a*P*1.44);
    float c=2.*b-1.;
    float width=(.003+1.41*pow(max(.0001,sin(a*P)),.73)*(.68+.49*a))*(.81+.36*tier);
    float rib=(.27*c*c+.039*abs(sin(14.*c))-.079*bell(c*15.))*width;
    float dist=rho+rib*cos(angle);
    local=vec3(width*c,y-rib*sin(angle),dist);
    mat3 ax=master()*Y(phi+spin*(mod(row,2.)==0.?1.:-.73)+a*.27+.04*sin(t+5.*a));
    pos=org+ax*local;
    mat=9+int(row);
 }
 if(form==8){
    float ring=floor(i*.5);float hnd=mod(i,2.)==0.?1.:-1.;
    float theta=a*Q;float w=theta*(2.+mod(ring,3.))+hnd*2.6*t+ring;
    float rr=rad*(1.124+.064*ring)+.126*sin(w)+.064*sin(theta*13.+t);
    float pitch=.23*sin(w+theta)+.11*cos(theta*3.-t);
    mat3 ax=master()*Z(.52*i+spin*.43)*X((.11+ring*.283)*hnd+sin(t)*.16)*Y(theta);
    local=vec3(.0,pitch+(.0047+.002*bass)*sin(b*Q),rr+.006*cos(b*Q));
    pos=org+ax*local*(part==22?1.-.87*S(104.24,105.91,t):1.);mat=2;
 }
 if(form==9||form==10){
    float phase=t*.41;
    if(form==9){
        vec3 v,n;tile(v,n);
        float j=floor(i/12.);float k=mod(i,12.);
        float f=fract(j/46.+u*.70);
        float twist=Q*k/12.+f*6.+phase;
        float rr=4.51-.9*cos(f*14.-l*3.);
        mat3 ax=Z(twist)*Y(.38+.42*sin(7.*f+phase))*X(f*4.5);
        local=v*vec3(.093+.051*bass,.84+.39*rnd3.z,.37);
        pos=Z(twist)*vec3(0,rr,11.72-f*44.)+ax*local;
        normal=ax*n;mat=id%4==0?16:8;
    }else{
        float k=i*Q/20.;
        float zz=a*46.;
        float rr=3.05+.51*sin(zz*.48-l*2.31+k)+.01*cos(b*Q);
        local=Z(k+phase+zz*.158)*vec3(0,rr,12.-zz+.009*sin(b*Q));
        pos=local;mat=2;
    }
 }
 if(form==11||form==12){
    if(form==11){
        vec3 v,n;tile(v,n);float strand=mod(i,2.);
        float y=(floor(i*.5)-97.)*.273;
        float k=y*.67+strand*P+t*1.11;
        float r=2.21+.23*sin(y*.81-t*3.);
        mat3 ax=Y(k)*Z(-.24);
        local=v*vec3(.49,.068,.56+.36*pow(wave(y*1.2-l*4.),6.));
        pos=ax*local+Y(k)*vec3(0,y,r);
        normal=ax*n;mat=id%16<2?16:id%8<2?1:8;
    }else{
        float y=a*52.-26.+.014*sin(Q*b);
        float k=y*.67+mod(i,2.)*P+t*1.11;
        float r=2.21+.23*sin(y*.81-t*3.)+(.76+.014*cos(Q*b))*cos(.042+i*.713);
        local=Y(k)*vec3(.64*sin(.042+i*.713),y,r);
        pos=local;mat=2;
    }
 }
 if(form==13||form==14){
    float phi=form==13?i*2.39996:a*Q;
    float r=rad+1.96+(form==13?rnd3.y:fract(i*.228))*(part==17?7.:3.1);
    float ang=phi+t*(.29+1.49/r);
    float y=(form==13?rnd3.x-.5:0.)*.47+1.1*sin(ang*3.+t+.72*r);
    if(part==17){y+=5.71*(rnd3.x-.5)*(1.-u);r-=u*1.3;}
    mat3 ax=master()*Y(ang);
    vec3 shift=vec3(0,y,r);
    if(form==13){
        vec3 v,n;tile(v,n);
        mat3 tilt=Z(.45+.16*y+.63*sin(t+phi))*X(phi+.54*t);
        float size=part==17?.93:.49;
        local=size*v*vec3(.132,.236,.014);local.z+=.053*v.x*v.x;
        pos=org+ax*(shift+tilt*local);
        normal=ax*tilt*n;mat=id%4==0?1:id%25==1?16:8;
    }else{
        local=shift+vec3(.0,.013*sin(b*Q),.013*cos(b*Q));pos=org+ax*local*(part==22?1.-.87*S(104.24,105.91,t):1.);mat=2;
    }
 }
 if(form==18){
    float jf=floor(i/64.);
    int j=int(jf);
    float phi=i*Q/64.;
    float len=5.8+3.3*rnd3.z;
    float s=len*a;
    float delay=-s*.77+l*2.23+phi;
    float rad0=1.67-.39*inhale(j);
    float r=rad0*(1.-a*.47)+.14*sin(delay)+a*.31*sin(.78*delay);
    vec3 d=Y(phi+.49*s+.19*sin(delay))*vec3(0.,-.29-s,r);
    d+=vec3(-s*.291+a*.94*cos(delay),.04*sin(phi),a*.44*sin(delay*1.3));
    d+=vec3(.009*cos(b*Q),0.,.009*sin(b*Q));
    pos=medusa(j)+Z(.145*sin(l*1.4+jf)-.19)*d*scaleM(j);
    local=d;mat=17;
 }
 if(form>=15&&form<18){
    int j=form==15?id:form==16?id/36:id/24;
    float k=float(j),f=inhale(j);
    vec3 anchor=medusa(j);
    float phi=form==15?Q*a:form==16?i*Q/36.:i*Q/24.;
    float v=form==15?b:form==16?a:1.;
    float R0=1.86-.39*f;
    float R1=R0*pow(sin(v*1.67),.91)*(1.+.044*cos(phi*24.)*v*v);
    float H=1.49+.24*f;
    float yy=H*cos(v*1.8)+.14*sin(phi*12.+l)*v*v*v;
    vec3 d=Y(phi)*vec3(0,0,1);
    local=vec3(0,yy,0)+d*R1;
    if(form==15){mat=14;}
    if(form==16){local+=d*(.021+.013*cos(b*Q))+vec3(.0,.013*sin(b*Q),0);mat=2;}
    if(form==17){
        float s=a*(4.33+2.91*rnd3.y);float z=.55*l-.87*s+phi;
        vec2 q=vec2(.61*cos(z),.63*sin(z*1.3))*a;
        float ribbon=.014+.103*rnd3.x*(1.-a);
        local.xz*=.86-.76*a+.12*cos(s*2.-l*2.);
        local+=vec3(q.x-.23*s,-s,q.y)+Y(phi+1.63*s+.84*l)*vec3(ribbon*(2.*b-1.),0.,0.);
        mat=id%3==0?2:15;
    }
    pos=anchor+Z(.145*sin(l*1.4+k)-.19)*local*scaleM(j);
 }

 if(form==19){
    float theta=Q*a;
    mat3 axis=equator();
    float r=4.51+i*.132+.92*step(7.5,i);
    if(i>=10.){axis=Z(.36)*X(1.35+.008*i);r=4.87+(i-10.)*.072+.86*step(11.5,i);}
    float tube=(id==2||id==7||id==10)?.021:.0102;
    vec3 unit=vec3(cos(theta),0.,sin(theta));
    normal=axis*(vec3(0,1,0)*sin(Q*b)+unit*cos(Q*b));
    local=r*unit;
    pos=axis*local+tube*normal;
    mat=18;
 }
 if(form==20){
    float radius=i==0.?.222:i==1.?.122:.061;
    local=spherical(Q*a,(b-.5)*P);
    float theta=t*(.053-.007*i)+.91+2.14*i;
    normal=local;pos=equator()*(vec3(cos(theta),0.,sin(theta))*(4.51+floor(i*2.7)*.132))+local*radius;
    mat=19;
 }
 gl_Position=shadowpass==1?vec4(inLight(pos),1.):screen(pos);
}
`,
surface:`in vec3 pos,normal,local;
in vec2 st;
flat in int mat;
flat in float index;
out vec4 col;
float seam(float v,float w){return 1.-S(w,w+max(.001,min(.22,fwidth(v))),abs(v));}
float edge(float v,float f){return abs(fract(v*f+.5)-.5);}
vec3 surround(vec3 d){
    float key=dot(light(),d);
    float angle=atan(d.z,d.x);
    float height=abs(d.y);
    vec3 c=vec3(.023,.041,.06)+vec3(.12,.18,.24)*max(0.,d.y);
    float dome=pow(wave(angle*27.),3.);
    float gate=bell(2.3*(d.y-.18))*(.054+1.41*dome+.23*wave(angle*13.));
    c+=vec3(1.,.86,.65)*gate*(.35+.8*sat(key));
    c+=pearl*(2.38*bell((height-.24)*24.)+.84*bell((d.y-.74)*8.));
    c+=pearl*(18.*pow(sat(key),96.)+4.6*pow(sat(key),11.));
    c+=vec3(.32,.63,.99)*pow(sat(dot(d,normalize(vec3(-.65,.31,.18)))),16.)*2.25;
    return c;
}
vec3 globe(vec3 n,vec3 v,float ndv){
    vec3 w=local;
    float x=fb(w*2.55+2.36);
    vec3 q=4.72*w+vec3(x*2.,.6*x,x*x);
    float r=fb(q);
    float fine=turbulence(q*8.8);
    float ht=.58*x+.5*r+.062*(fine-.42);
    float land=S(.521,.537,ht);
    float frost=S(.759,.993,abs(w.y)+.115*fine);
    float city=noise(w*392.+3.)*noise(w*167.);
    vec3 key=normalize(vec3(sun.x,sun.y,-.016+.103*sin(t*.49)));
    if(part>=19)key=normalize(vec3(.78+.23*sun.x,.43,.17));
    if(part==23)key=normalize(vec3(-.86,.61,-.55));
    float solar=dot(n,key);
    float sky=pow(sat(1.-ndv),2.96);
    float deep=S(.06,.59,.54-ht);
    vec3 sea=mix(vec3(.01,.123,.204),vec3(.003,.025,.07),S(0.,.119,.536-ht));
    vec3 continent=mix(vec3(.031,.093,.066),vec3(.364,.229,.084),S(.166,.64,fine+.28*x));
    vec3 albedo=mix(mix(sea,continent,land),vec3(.48,.59,.65),frost);
    vec3 cloud=X(.23)*Y(.028*t)*w;
    cloud.xz=rot(.31*fb(cloud*4.)+.057*sin(cloud.y*23.))*cloud.xz;
    float density=fb(cloud*12.+fb(cloud*7.));
    float c=S(.47,.758,density+.24*(fine-.398))*S(.32,.79,noise(cloud*4.)+.2);
    albedo=mix(albedo,pearl*.86,c);
    vec3 lit=albedo*(vec3(.048,.083,.122)+2.46*pearl*S(-.18,.61,solar));
    lit+=pearl*(1.-land)*pow(sat(dot(reflect(-v,n),key)),119.)*2.8;
    float lights=(pow(city,4.)*39.+.04)*bell((ht-.546)*38.)*(1.-S(-.37,.02,solar));
    lit+=gold*lights*land*(.63+.67*bass);
    lit+=sky*mix(vec3(.027,.126,.283),vec3(.41,1.16,1.97),S(-.58,.38,solar));
    lit+=gold*pow(1.-ndv,5.)*pow(sat(solar+.29),5.)*3.4;

    if(part==23){
       float lightZone=S(-.12,.72,solar);
       vec3 marine=mix(vec3(.0027,.013,.024),vec3(.046,.197,.22),lightZone)*(.41+1.07*fine);
       float distanceToSea=abs(ht-.532);
       vec3 mineral=mix(vec3(.012,.038,.043),vec3(.29,.166,.062),fine)*(.18+2.51*lightZone);
       mineral*=.56+.85*noise(734.*w);
       float fleck=pow(sat(city*1.53),6.);
       float intensity=exp(-distanceToSea*24.);
       vec3 gilt=vec3(1.,.55,.182);
       lit=mix(marine,mineral,land);
       lit+=gilt*(.24+1.95*fleck)*exp(-distanceToSea*205.)*(.37+fine);
       lit+=gilt*(fleck*3.47+.005)*intensity*land;
       lit+=gilt*(.095+3.73*lightZone)*pow(1.-ndv,3.);
       lit+=vec3(.042,.26,.34)*pow(1.-ndv,4.)*(1.-lightZone);
       lit+=pearl*(.78+c)*lightZone*c*.34;
    }
    return lit;
}
void main(){
    if(wet==1&&pos.y<-.032)discard;
    vec3 v=normalize(origin()-pos);
    vec3 n=normalize(cross(dFdx(pos),dFdy(pos)));
    if(dot(normal,normal)>.1)n=normalize(normal);
    if(dot(v,n)<0.)n=-n;
    float fres=sat(dot(n,v));
    float rim=pow(1.-fres,3.4);
    float a=st.x,b=st.y;
    vec3 key=light();
    vec3 shad=vec3(0);
    if(mat==18){
       float s=cos(Q*a-.053*t-1.2*index);
       float dash=pow(wave(Q*a*133.+t*.27),6.);
       shad=vec3(1.,.57,.23)*(.31+.86*pow(abs(s),4.)+.4*dash+2.13*pow(sat(s),121.));
    }else if(mat==19){
       shad=vec3(.14,.064,.013)*surround(reflect(-v,n))+pearl*.96*pow(sat(dot(n,normalize(vec3(-.52,.8,.3)))),10.)+gold*.81*rim;
    }else if(mat==4){
       shad=globe(n,v,fres);
    }else if(mat==3){
       vec3 g=local;
       float veins=turbulence(g*3.4+t*.044);
       float surf=fb(g*5.+veins+t*.08);
       float seams=bell(58.*(veins-.29))*S(.4,.68,surf);
       float line=abs(dot(n,v));
       vec3 env=surround(reflect(-v,n));
       shad=vec3(.002,.004,.006)+env*vec3(.022,.051,.081)*(.39+.58*rim)*(.48+.74*surf);
       shad+=pow(surf,4.)*vec3(.026,.128,.23);
       float belt=abs(local.y);
       float goldline=seam(belt-.604,.00168)+seam(belt-.628,.0014);
       float skyDial=seam(edge(atan(local.z,local.x)/Q,128.),.079)*S(.616,.62,belt)*(1.-S(.631,.65,belt));
       shad+=gold*.39*(goldline+.69*skyDial)*(.24+.77*surf);
       shad+=gold*heat*((.73+snd.z*.63)*seams+.47*pow(veins,5.)+.84*rim+4.2*exp(-10.*line));
       shad+=pearl*pow(sat(dot(reflect(-v,n),key)),78.)*.91;
    }else{
       vec3 q=local;
       float edgeBox=min(min(st.x,st.y),min(1.-st.x,1.-st.y));
       float metal=mat==1||mat==2||mat==7?1.:0.;
       float glow=0.,occ=1.;vec3 dye=vec3(.91,.858,.76);
       float bright=0.;
       float rough=0.;
       if(mat==0){
          occ=.688+.264*S(.1,2.,pos.y);
          if(st.y>1.5)occ*=.85+.15*sin(24.*Q*a);
       }
       if(mat==2)glow=1.73+.79*snd.w+.39*sin(index+t*4.);
       if(mat==5){
          float joint=edge(a,24.);
          float trim=edge(b,4.);
          metal=max(seam(trim,.046),seam(joint,.028));
          occ=.71+.22*S(.02,.15,joint);
          glow=.59*seam(a-.5,.011);
       }
       if(mat==6){
          float flute=edge(a,28.);
          metal=max(seam(edgeBox,.051),seam(flute,.053));
          occ=.71+.19*cos(a*Q*28.);
       }
       if(mat==7){
          float etch=seam(edge(a,176.),.079);
          occ=1.-.77*etch;
          glow=seam(edge(b,3.),.047)*.26;
       }
       if(mat==16){
          float frame=seam(edgeBox-.125,.027)+seam(edgeBox,.061);
          float x=abs(a-.5),y=abs(b-.5);
          float star=seam(x+y-.271,.019)+seam(x+y-.172,.009);
          float cell=sat(frame+star);
          metal=1.;
          float stroke=note(index,.0);
          glow=.046+cell*(.73+stroke*2.63)+bell(length(st-.5)*12.)*(.38+1.73*stroke);
          occ=(.45+.42*cell)*(.58+.39*S(.0,.037,edgeBox));
       }
       if(mat==17){
          metal=.6;
          dye=vec3(.04,.26,.43);
          glow=(.27+1.14*wave(16.*a-l*4.+index*.16))*(1.-a);
          shad+=vec3(.022,.67,1.12)*(.31+.41*wave(29.*a-l*4.7))*(1.-a);
       }
       if(mat==8){
          metal=max(seam(edgeBox,.028),seam(edgeBox-.084,.007));
          occ=.81+.19*S(.0,.13,edgeBox);
          float attack=note(index,.04);
          glow=.13*attack*attack+metal*.54*attack;
          bright=.14+.16*attack;
       }
       if(mat>=9&&mat<=12){
          float side=abs(2.*b-1.);
          float sz=a+.18*pow(side,1.6);
          float veins=seam(edge(sz,32.),.032)*S(.06,.51,side);
          float rib=seam(side,.027)+seam(side-.081,.005);
          metal=sat(rib+seam(1.-side,.042)+seam(side-.877,.008)+veins*.71);
          float glint=bell((a-fract(t*.48-index*.051))*11.);
          float strike=note(index,0.086);
          float hot=pow(wave(sz*14.-t*5.2+index*Q/24.),5.);
          glow=(.27+hot*.82+.73*bass)*(.72*seam(1.-side,.018)+seam(side,.016)+veins*.29)+glint*metal*(.43+.86*strike);
          occ=.36+.68*S(.08,.92,a);
          if(mat==10)dye=vec3(.019,.086,.117);
          if(mat==11)metal=.92;
          bright=.31+.29*S(.15,.73,a);
          q=vec3(local.xy*.86,index*.77);
       }
       if(mat==14){
          float cell=edge(a,36.);
          float rib=seam(cell,.048);
          float film=S(.05,.98,sin(112.*b+8.*sin(48.*P*a)-t*4.));
          metal=sat(.28+.52*rib+.39*seam(1.-b,.046));
          dye=mix(vec3(.036,.128,.227),vec3(.64,.897,1.),.04+rim);
          bright=.31;
          glow=.24*film+rib+.43*bell((b-.87)*24.)+.44*pow(1.-b,2.);
          shad+=blue*(.25+.54*rim)*film;
       }
       if(mat==15){dye=vec3(.029,.218,.287);metal=.52;glow=.12+.17*wave(35.*a-t*5.);}
       if(part==14&&mat==2)glow*=.61+.34*wave(a*13.-t*5.);
       if(part==22&&pos.y<13.){
          float waveY=(t-105.87)*6.92-abs(pos.x)*.23;
          glow+=.45*bell(2.7*(waveY-pos.y))*metal;
       }
       float granite=fb(q*.66+7.);
       float veining=turbulence(q*2.+vec3(2.*granite));
       float fracture=bell(42.*(veining-.353));
       float veins=sat(.23+1.12*granite+.209*veining);
       float brush=noise(q*vec3(113.,272.,91.));
       n=normalize(n+(.036+.021*metal)*(brush-.5)*vec3(.4,.76,-.63));
       vec3 r=reflect(-v,n);
       vec3 marble=dye*(.82+.19*veins-.19*fracture-.18*S(.42,.72,veining));
       vec3 env=surround(r);
       float sunlit=sat(dot(key,n));
       float sunMask=shadow(pos,n);
       float keyWeight=.044+.956*sunMask;
       float fill=sat(dot(n,normalize(vec3(-.7,.49,.59))));
       float shade=.55+.38*S(.14,.71,wave(16.*atan(pos.z,pos.x)+.27*t+.069*pos.y));
       vec3 diff=vec3(.014,.031,.045)+sunlit*pearl*(2.15*sun.z+.32)*shade*keyWeight;
       diff+=vec3(.37,.58,.76)*fill*.28+gold*.18*sat(-n.y)+bright*.41;
       diff*=.55+.45*sunMask;
       vec3 bounce=org-pos;
       float range=max(.05,length(bounce)-rad);
       diff+=gold*heat*1.22*sat(dot(normalize(bounce),n))/(1.+.36*range*range);
       env*=.17+.72*max(.0,sunMask)+.05*rim;
       vec3 stone=diff*marble+env*(.011+.166*rim)+pearl*.009;
       vec3 gilded=vec3(.94,.493,.145)*(env*(.69+.21*brush)+diff*.19)+.19*rim*env;
       shad+=occ*mix(stone,gilded,metal);
       shad+=gold*(glow*(.29+.47*heat)*(.69+.31*sunMask)+.016*fracture);
       if(part==14){
           float energy=wave(15.*(mat==14?b:a)-5.7*t);
           shad+=vec3(.053,.611,1.)*(mat==14?.17:.051)*pow(energy,3.);
       }
       if(mat==9||mat==12)shad+=pearl*.055*pow(1.-fres,2.);
    }
    vec3 outLight=fog(shad,pos,-v);
    col=vec4(max(vec3(0.),outLight),min(172.,project(pos).z));
}
`,
sky:`in vec2 uv;
out vec4 outCol;
float stars(vec2 q,float stride){
    q*=stride;vec2 a=floor(q);
    float seed=hash(a+3.641);
    vec2 delta=fract(q)-(.18+.64*vec2(hash(a),hash(a+.182)));
    float dist=dot(delta,delta);
    return step(.76,seed)*exp(-dist*265.)*(.043+pow(seed,33.)*2.4)*(.7+.3*cos(seed*72.+t*.85));
}
void main(){
    vec3 d=ray(uv),key=light();
    float f=sat(dot(key,d));
    float y=d.y+.002;
    float east=pow(f,3.);
    float night=sun.w;
    float band=d.y-.41*d.x+.12*d.z-.05*sin(t*.14);
    vec3 gas=d*3.5+vec3(.004*t,12.,6.);
    float mist=fb(gas);float high=turbulence(gas*3.15);
    float arms=bell((band+.42*(mist-.5))*2.77);
    float g=arms*pow(sat(mist*1.92-high*.68),3.);
    vec3 dust=mix(vec3(.023,.139,.248),vec3(.391,.247,.139),S(.27,.72,mist+.38*d.x));
    vec3 space=vec3(.0014,.004,.011)+dust*(.023*mist+g*(.19+.48*high));
    vec2 st=vec2(atan(d.x,d.z),asin(d.y));
    float points=stars(st,68.)+.63*stars(st,152.)+.31*stars(st,316.);
    space+=points*mix(vec3(.54,.82,1.),pearl,mist)*(.57+arms*1.9);
    vec3 cloudpos=vec3(d.x,d.z,t*.0014)/(.075+max(.0,y));
    float volume=fb(cloudpos*.89+vec3(.013*t,.107*t,4.)+.2*mist);
    float edge=turbulence(cloudpos*2.56+volume*.7);
    float layer=volume-.24*edge;
    float viewHeight=sat(y);
    float sunset=exp(-6.4*viewHeight);
    vec3 horizon=mix(vec3(.18,.27,.35),vec3(1.29,.58,.214),east);
    vec3 sky=mix(vec3(.013,.058,.097),horizon,sunset);
    vec3 lining=mix(vec3(.055,.093,.133),vec3(.914,.59,.274),east*(.35+sunset*.64));
    lining*=.36+(1.-S(.42,.59,layer))*1.9;
    sky=mix(sky,lining,S(.336,.56,layer)*(1.-S(.29,.81,viewHeight)));
    sky*=sun.z*.82;
    float ridge=.011+.035*noise(vec3(7.*d.xz,1.))+.06*turbulence(vec3(d.xz*21.,.53));
    sky=mix(sky,vec3(.029,.056,.067)+east*vec3(.36,.16,.054),.72*(1.-S(ridge-.004,ridge+.002,y)));
    vec3 c=space*(night+.83*S(.025,.56,y)*(1.-night))+(1.-night)*sky;
    float sunD=length(key-d);
    c+=vec3(1.,.64,.271)*sun.z*(1.-night)*(.21*pow(f,9.)+.74*pow(f,93.)+3.46*pow(f,1030.)+7.*(1.-S(.015,.0168,sunD)));
    c+=sun.z*(1.-night)*vec3(.092,.048,.017)*bell((y-.04)*18.);
    // Scattered light around the dark core
    if(wet==1||part==4||part==18||part==12||part==13){
        vec3 v=org-origin();
        float dst=length(cross(v,d))/rad;
        float side=atan(dot(d,camY),dot(d,camX));
        float rim=exp(-2.8*abs(dst-1.));
        float burnt=fb(d*15.+vec3(.08*t,.0,.2));
        c+=(earth==1?vec3(.022,.128,.238):gold*.79)*(1.15*rim*rim+.26*rim)*(.42+burnt)*heat;
    }
    if(wet==1)c=mix(vec3(.021,.048,.076)*(sun.z+.29)+.36*east*gold*sun.z*(1.-night),c,S(-.015,.039,d.y));
    if(part==4||part==18||part==21){
        vec3 w=normalize(d-dot(d,normalize(org-origin()))*normalize(org-origin()));
        float r=length(cross(org-origin(),d))/rad;
        float plasma=turbulence(w*7.+vec3(.0,l*.43,r*1.94));
        float flame=pow(sat((plasma-.11)*1.96),3.)*exp(-abs(r-1.03)*6.33);
        c+=gold*heat*(.12+3.17*flame)*exp(-abs(r-1.)*1.42);
    }
    if(part==14)c=c*vec3(.31,.67,1.11)+vec3(.001,.009,.019)*S(-.6,.83,d.y);
    if(part==16){
        float r=length(cross(origin(),d));
        c+=gold*(.49*exp(-abs(r-1.28)*4.)+.029*exp(-r*.37));
        c*=S(.87,1.29,r);
    }
    
    if(part==23){
       vec3 dir=normalize(org-origin());
       vec3 offset=d-dir*dot(dir,d);
       vec2 q=vec2(dot(offset,camX),dot(offset,camY))*length(origin())/rad;
       float side=dot(normalize(q+.0001),normalize(vec2(-.86,.61)));
       float r=length(q);
       vec2 torch=q-normalize(vec2(-.86,.61))*1.002;
       float light=pow(sat(side),7.);
       float arc=exp(-abs(r-1.)*6.53);
       c=vec3(.0013,.005,.011)+dust*vec3(.27,.52,.66)*(.059*mist+g*.34);
       c+=vec3(.018,.075,.088)*exp(-1.52*abs(r-1.))*(.42+high);
       c+=vec3(.58,.75,1.)*points*(.6+.67*arms);
       c+=vec3(1.,.53,.175)*(.63*arc*light*(1.13-high)+.12*light*exp(-1.3*abs(r-1.)));
       c+=pearl*(.045/pow(.009+length(torch),1.54))*exp(-3.2*length(torch));
       c+=gold*exp(-362.*abs(torch.y)-1.8*abs(torch.x))*.9;
    }
    outCol=vec4(c,172.);
}
`,
mote:`out vec3 tint;
out float br;
out float blur;
void main(){
 float i=float(gl_VertexID);vec3 z=r3(i);vec3 k=r3(i+714554.);
 float phase=Q*z.x;
 vec3 p=(z-.5)*vec3(43.,21.,42.);
 p.y+=4.+.75*sin(phase+t*.49)+.29*sin(t*.35+18.*z.z);
 p.x+=.55*cos(t*.57+i);
 float size=.39+2.42*pow(k.x,8.);
 float glow=.049+.467*pow(k.y,4.);
 tint=mix(gold,pearl,k.z);
 if(field==0&&i>15000.){
    float phi=k.x*Q+.64*t;
    float live=fract(z.x+.12*t);
    float spread=(z.y-.5)*k.y*k.y;
    float scale=rad+1.5+1.16*sin(t+phase)+live*(6.4+spread);
    if(part==12||part==13)scale*=2.;
    vec3 off=vec3(0,live*live*6.6-2.+sin(3.*phi+2.*live)+6.*spread,scale);
    p=org+Y(phi)*off;
    glow*=.56+.66*heat;
 }
 if(field==1&&i>3500.){
    float life=fract(k.y+(.31+.16*z.z)*t);
    float r=rad*(1.+life*life*3.8);
    float theta=phase+1.34*t+life*1.9+.17*sin(45.*z.x+t);
    p=org+Z(theta)*vec3(0,r,.17*r*(k.x-.5)+life*life*3.);
    glow*=1.45*(1.-life);
 }
 if(field==2){
    float f=fract(z.y+u*.92);
    float arm=floor(5.*z.x);
    float x=fract(z.x*5.);
    float theta=Q*arm/5.+1.04*l+f*14.+.42*x;
    float rr=2.05+1.43*sin(f*6.+l+arm*.09)+.87*pow(k.y,4.)*(k.z-.51);
    p=Z(theta)*vec3(.22*z.z,rr,10.-42.*f);
    glow*=1.1;
 }
 if(field==3){
    float y=fract(z.x+t*.022)*47.-23.5;
    float r=2.21+.23*sin(y*.81-t*3.);
    float kappa=y*.67+(z.y>.5?P:0.)+t*1.11;
    vec3 spread=(k-.5)*pow(z.z,2.)*2.11;
    p=Y(kappa)*vec3(.16*cos(6.*y+2.*l),y,r-.69)+spread;
    if(i<57700.){
        float d=floor((z.x-.5)*64.)*.647;
        p=Y(d*.67+t*1.11)*vec3(0,d,3.87*(z.z-.5))+.072*spread;
        tint=mix(vec3(.12,.66,.94),pearl,z.y);
    }
 }
 if(field==4){
    if(i>18000.){
       int j=int(9.*k.x);
       float f=fract(z.x+t*.19);
       float phi=z.z*Q;
       float r=1.48+.91*f+(k.z-.5)*.27;
       p=medusa(j)+Y(phi)*vec3(0.,-.11-4.72*f,r*scaleM(j));
       glow*=.88*(1.-f);
    }else{p.y-=4.;tint=blue;}
 }
 if(field==5){
    float strand=floor(z.y*5.);
    float v=z.x*2.-1.;
    float g=fract(z.y*5.)-.5;
    p=current(strand,v,t);
    float j=.037+.46*pow(wave(t*.63+v*4.),2.);
    float f=g*1.78+.27*sin(27.*v+t+z.z);
    p+=vec3(.072*(k.x-.5),f*.686+.13*sin(t*2.+v*31.+6.*g),1.21*g+.17*cos(Q*f));
    p+=j*(k-.5)*pow(z.z,3.)*2.78;
    tint=mix(vec3(.033,.27,.46),vec3(.167,.91,1.),z.z);
    if(strand<3.)tint=mix(gold,pearl,k.x);
    float sheet=pow(wave(g*Q*18.),8.);
    glow=(.036+.38*sheet+.91*pow(k.x,5.))*(.67+.67*bass);
    size=.71+1.78*pow(k.y,4.);
 }
 if(field==6){
    float radius=1.02+9.*pow(z.x,1.86);
    float theta=z.z*Q+5.31*l/(.5+radius);
    float arm=theta+2.21*log(radius)-1.72*l;
    float spiral=pow(wave(3.*arm),4.);
    float thick=pow(k.x,5.)*.53+.09;
    float height=thick*(z.y-.5)+.26*spiral+.34*sin(theta*2.+.57*radius+l);
    float edge=exp(-(radius-1.)*.55);
    float deflect=S(.0,1.,cos(theta-P));
    float warp=sat(1.13*deflect)*pow(1./radius,1.32);
    float inner=1.-S(1.01,2.14,radius);
    float rise=inner*1.42*deflect*mix(1.,-.62,step(.781,k.z));
    p=Y(theta)*vec3(0.,height*(1.3-.81*inner)+rise,radius);
    if(i<193000.*density){
        float a=Q*z.x;
        p=Y(atan(eye.x,eye.z))*Z(a)*vec3(0,1.28+(z.z-.5)*(.06+pow(k.y,5.)*.61),.32*(k.z-.5));
    }
    float power=.35+.76*pow(wave(7.*theta+.82*radius-3.4*l),6.);
    glow=(.16+.48*spiral+1.66*pow(k.y,6.))*power*(.27+1.6*edge)*(.71+.76*bass);
    tint=mix(vec3(.053,.46,.86),gold,S(.04,.46,edge));
    if(i<193000.*density)tint=pearl;
    size=.84+1.58*pow(k.y,3.);
 }

 if(field==7){
    float r=4.11+pow(k.y,1.8)*3.59;
    float theta=Q*z.x+t*.37/sqrt(r*r*r);
    p=equator()*vec3(r*cos(theta),.38*(k.z-.5)*pow(z.y,2.),r*sin(theta));
    glow=.48+pow(z.z,8.)*3.;
    size=.44+1.87*pow(k.x,4.);
    tint=mix(gold,pearl,k.z);
    if(i<18500.*density){
       p=vec3((z.xy-.5)*vec2(34.,21.),(z.z-.5)*22.);
       p.y+=.4*sin(.15*t+z.x);
       glow=.17+.93*k.y;
    }
 }
 float life=.32+.68*wave(t*(1.4+k.z*4.87)+i*4.17);
 vec4 clip0=screen(p);gl_Position=clip0;
 float dist=clip0.w;
 blur=min(21.,.85*coc(dist)+max(0.,4.-dist)*3.27);
 float px=min(6.4,9./max(1.2,dist))*size;
 float sz=min(32.,px+blur);
 gl_PointSize=max(1.1,sz*h/780.);
 br=min(3.,1./sqrt(density))*glow*life*(1.+.71*snd.w)*sq(px/max(.81,sz))*S(.09,1.5,dist);
 if(wet==1&&p.y<0.)br=0.;
}
`,
particle:`in vec3 tint;
in float br,blur;
out vec4 col;
void main(){
 float d=length(gl_PointCoord-.5);
 float x=mix(exp(-sq(4.73*d)),.34*(1.-S(.38,.5,d)),S(2.,7.,blur));
 col=vec4(tint*br*x*2.45,0.);
}
`,
pool:`in vec2 uv;
out vec4 col;
uniform sampler2D mirror;
float waveH(vec2 q){
    float dist=length(q);
    float amp=.043+.029*bass;
    float height=.089*sin(4.6*dist-4.*t)*(1.-S(3.,17.,dist));
    if(part==22){
        float delay=dist-5.8*(l-1.92);
        height+=.52*bell(delay*.75)*sin(3.*delay)+.23*bell((delay-1.71)*.7);
    }
    float k=1.;
    for(int j=0;j<5;j++){
        vec2 st=rot(.67*float(j))*q;
        height+=noise(vec3(st.x*.68,st.y*1.82,t*.54+.437*float(j)))*amp;
        q*=2.23;amp*=.459;
    }
    return height;
}
void main(){
    vec3 d=ray(uv);
    if(d.y>=-.00001)discard;
    vec3 p=eye-d*eye.y/d.y;
    vec4 clip0=screen(p);
    gl_FragDepth=min(.999996,.5+.5*clip0.z/clip0.w);
    float dist=length(p-eye);
    vec2 q=p.xz;
    float eps=.018+.0016*dist;
    float a=waveH(q);
    vec2 grad=(vec2(waveH(q+vec2(eps,0.)),waveH(q+vec2(0.,eps)))-a)/eps;
    vec3 n=normalize(vec3(-grad.x*.48,1.,-grad.y*.48));
    vec3 R=reflect(d,n)*vec3(1,-1,1);
    vec2 dst=.5+lens.x*vec2(dot(R,camX)/aspect,dot(R,camY))/max(.1,dot(R,camZ));
    vec2 adj=mix(uv,clamp(dst,.001,.999),.165+.25*sat(-d.y));
    float mist=S(36.,155.,dist);
    vec3 echo=textureLod(mirror,adj,.31+1.7*mist).rgb;
    float fres=pow(sat(1.+dot(d,n)),3.);
    float rt=length(p.xz);
    float phase=rt*2.88-3.14159*t;
    float ridge=pow(wave(phase+2.*a),18.)*exp(-rt*.157);
    vec3 lit=vec3(.006,.039,.049)*(.62+.59*a)+echo*(.5+.46*fres)*vec3(.89,.96,1.);
    vec3 sunray=reflect(d,n);
    float vis=shadow(p,vec3(.0,1.,.0));
    lit*=.69+.31*vis;
    lit+=pearl*sun.z*vis*pow(sat(dot(light(),sunray)),720.)*2.83;
    vec2 rip=normalize(d.xz);
    float shadeR=exp(-.064*rt*rt);
    lit+=gold*(.067*shadeR+ridge*(.24+.66*bass))*(.19+.78*heat);
    if(part==7||part==22){
        float angle=atan(q.y,q.x);
        float x=rt+.079*a;
        float ph=angle+.207*l;
        float d=abs(fract((x-.16)/1.6)-.5)*1.6;
        float inner=abs(fract((x-.24)/1.6)-.5)*1.6;
        float lines=bell(44.*d)+.47*bell(94.*inner);
        float knot=abs(cos(12.*ph+floor(x*.625)*1.31))*.49;
        float ink=d-.32;
        float bands=bell((ink-knot)*48.)+bell((ink+knot)*48.);
        float marks=pow(wave(192.*ph),14.)*bell((d-.14)*22.);

        float k=part==7?S(.02,.18,u):S(.43,.79,u);
        lit+=k*gold*sat(.327*lines+.33*bands+.62*marks)*S(2.19,4.21,x)*(1.-S(9.,13.,x))*(.71+.42*cos(x*2.1-4.7*l));
    }
    if(part==22){
        float delay=rt-5.8*(l-1.92)+.21*a;
        lit+=gold*(1.04*bell(delay*3.8)+.59*bell((delay+1.71)*4.)+.23*bell(delay*.45))*S(1.8,2.6,l);
        lit+=gold*bell((rt-1.93)*2.86)*S(1.88,2.67,l)*(1.-S(3.67,4.52,l));
    }
    lit=mix(lit,vec3(.021,.048,.076)*(sun.z+.29)+.36*pow(sat(dot(d,light())),3.)*gold*sun.z*(1.-sun.w),mist);
    col=vec4(lit,min(172.,project(p).z));
}
`,
shadow:`void main(){}
`,
finish:`in vec2 uv;
uniform sampler2D film;
uniform float weight;
out vec4 col;
vec3 halo(vec2 q,float d){
    vec3 c=textureLod(film,q,d).rgb;
    return max(vec3(0),c-.41)*(.96+.04*d);
}
vec3 compress(vec3 c){
    return clamp((c*(2.51*c+.03))/(c*(2.43*c+.59)+.14),0.,1.);
}
void main(){
    vec2 q=(uv-.5)*vec2(aspect,1);
    vec4 scene=textureLod(film,uv,0.);
    float softness=log2(1.+.79*coc(scene.a)*h/860.);
    vec3 c=textureLod(film,uv,max(0.,softness-.23)).rgb;
    vec3 haze=vec3(0.);
    for(int j=1;j<=7;j++){
        float level=float(j);
        haze+=halo(uv+(vec2(.31,.37)*exp2(level)/h),level);
        haze+=halo(uv-(vec2(.31,.37)*exp2(level)/h),level);
    }
    vec3 line=vec3(0.);
    for(int j=1;j<8;j++){
        float x=float(j);
        line+=(halo(uv+vec2(.004*x*x,0),3.4)+halo(uv-vec2(.004*x*x,0),3.4))/(2.+x);
    }
    c+=.031*haze*vec3(.94,.86,.78)+.035*line*vec3(.78,.69,.57);
    if(wet==1 && sun.w<.89){
        vec3 d=ray(uv);
        float lightDist=max(.0,dot(d,light()));
        float alight=pow(lightDist,4.);
        float ent=min(44.,scene.a/max(.01,dot(d,camZ)));
        float start=hash(gl_FragCoord.xy+fract(t*82.));
        float scatter=.0;
        for(int j=0;j<10;j++){
            float s=(float(j)+start)/10.;
            vec3 p=eye+d*ent*s;
            vec3 z=.5+.5*inLight(p);
            float shadow0=texture(shadeMap,z);
            scatter+=shadow0*(1.-S(.459,.50,max(abs(z.x-.5),abs(z.y-.5))))*exp(-max(.0,p.y)*.121);
        }
        vec3 radiance=(.00041*vec3(.39,.61,.87)+alight*vec3(.0157,.0094,.0043))*sun.z;
        c+=scatter*(ent/10.)*radiance*(1.-sun.w);
    }
    if(part==23){
        vec2 pos=(uv-.5)*vec2(aspect,1.)-jitter/h;
        vec2 focus=pos-normalize(vec2(-.86,.61))*lens.x*rad/sqrt(dot(eye,eye)-rad*rad);
        c+=pearl*1.04*exp(-44.*length(focus))+vec3(1.,.41,.095)*exp(-7.*abs(focus.x)-410.*abs(focus.y))*.66;
    }
    c*=lens.w*(1.-.46*dot(uv-.5,uv-.5));
    if(part==4||part==18)c+=pearl*pow(u,19.)*1.57;
    if(part==5||part==19)c+=pearl*(1.-S(.0,.24,l))*1.57;
    float sh=lum(c);
    c=mix(vec3(sh),c,1.025);
    c=max(c-.003,vec3(0.));
    c=compress(c*.68);
    c=pow(c,vec3(.478,.469,.458));
    c=mix(c,c*vec3(1.02,.984,.957)+vec3(.003,.012,.026),.7);
    float grain=hash(gl_FragCoord.xy+t*.627)-hash(gl_FragCoord.yx+t*2.193);
    c+=grain*(.014+.017*(1.-sat(sh)));
    float fade=part==23?1.:S(0.,.66,t)*(1.-S(107.63,109.92,t));
    col=vec4(c*fade,1.)*weight;
}
`,
};
