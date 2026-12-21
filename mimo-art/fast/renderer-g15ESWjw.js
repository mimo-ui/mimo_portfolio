import{b as Z,m as Cn,f as bn,g as Ge,h as Me,n as rt,u as it,v as ct,i as lt,a as je,k as ft,t as On,o as dn,q as un,w as dt,x as vt,y as ht,z as pt,A as ut,B as mt,C as Fn,D as xt,E as Bn,F as yt,G as gt,H as bt,I as wt,J as kt,K as Nn,L as Tt,M as zt,N as Et,O as Re,P as Rt,Q as Ae,S as At,T as Lt,U as Mt,V as Pt,W as vn,l as Dt,X as St,Y as _t,Z as It}from"./index-CwOl3DDV.js";import{b as Ut,f as qt}from"./model-JU-PFAYp.js";function Ct(e,h,m){const n=h(`uniform sampler2D badgeImage;
 void main(){frag=texture(badgeImage,vec2(.5+vPosition.x,.5-vPosition.y));}`),o=e.createTexture();let k;return m.push(()=>{k?.dispose(),e.deleteTexture(o)}),e.activeTexture(e.TEXTURE12),e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.activeTexture(e.TEXTURE0),{update(u){k??=Ut();const p=k.render(u);e.activeTexture(e.TEXTURE12),e.bindTexture(e.TEXTURE_2D,o),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,p),e.activeTexture(e.TEXTURE0)},draw(u,p,a){n.use(u,p,...a),n.sampler("badgeImage",12),n.draw(0,0,1,1)}}}const Ft=`uniform highp sampler2DArray exhibitMap;
uniform sampler2D movie;
uniform vec4 pose,axes;
uniform vec2 foreshorten;
uniform float poster,shut;
void main(){
 // Inverse perspective mapping of the same plane used by the live sockets.
 vec2 delta=vPosition-pose.xy;
 mat2 basis=mat2(axes.xy-delta*foreshorten.x,axes.zw-delta*foreshorten.y);
 vec2 p=inverse(basis)*delta+.5;
 if(any(greaterThan(abs(p-.5),vec2(.5))))discard;
 vec4 video=poster>.5?texture(exhibitMap,vec3(p,3.)):texture(movie,p);
 video.rgb*=mix(vec3(.94,.967,1.),vec3(1.025,1.,.975),pose.w);
 video.rgb+=mix(vec3(.003,.009,.017),vec3(.037,.027,.014),pose.w)*soft((p.x-.19)*4.);
 if(shut>0.){
   // Collapse only the phosphor. Keep the grille, knobs and cabinet lit.
   vec2 uv=rot(p-vec2(.502,.529),.039);
   float tube=1.-ss(-.008,.007,box2(uv,vec2(.286,.17))-.039);
   float scan=1.-ss(.0,.025,abs(uv.y)-.21*(1.-ss(.0,.61,shut)));
   vec3 dark=vec3(.013,.014,.021)+vec3(.032)*soft((uv.y+.13)*22.);
   float width=.32*(1.-ss(.64,.99,shut));
   float line=soft(uv.y/.0026)+.24*soft(uv.y/.012);
   line*=(1.-ss(width-.02,width+.01,abs(uv.x)))*ss(.33,.63,shut)*(1.-ss(.87,1.,shut));
   video.rgb=mix(video.rgb,mix(dark,video.rgb,scan*(1.-ss(.49,.61,shut)))+vec3(.74,.88,1.)*line,tube);
 }
 frag=vec4(video.rgb,video.a*pose.z);
}
`;function hn(e){return e-.043*Z((e-.076)/.22)*(1-Z((e-.296)/.268))}function Vn(e,h,m=!1){if(h>=1)return e;const n=Z((h-.132)/.336),o=Z((h-.299)/.261),k=m?0:.018*Z((h-.42)/.12)-.024*Z((h-.53)/.076)+.006*Z((h-.606)/.083),u=Cn(-.277+.232*e.size*n,e.y,o)+k,[p,a]=e.rotation,i=Z((h-.575)/.238),g=m?p-.48*Z((.92-h)/.55):-2.33*(1-i)+.021*i*(1-Z((h-.813)/.057))+Math.atan2(Math.sin(p),Math.cos(p))*Z((h-.87)/.13);return{...e,x:e.x*o,y:u,size:e.size*n,rotation:[g,Cn(-.092,a,m?o:i)]}}const wn=`// Camera looks along +Z. All materials see the same high window on the
// left and a weaker amber return from the apartments across the street.
uniform vec4 windowKey;
uniform float sunlight;
#define skylight mix(vec3(.71,.877,1.),vec3(1.,.848,.603),sunlight)
const vec3 solar=vec3(1.,.779,.476);
const vec3 tungsten=vec3(1.,.588,.326);
float diffuseKey(vec3 n){
 return windowKey.w*ss(-.19,.94,dot(n,windowKey.xyz));
}
// A finite emitter seen in reflection space. Rougher surfaces spread
// the source and lose its mullion detail.
float pane(vec3 r,float rough){
 vec3 L=windowKey.xyz;
 vec3 u=normalize(cross(L,vec3(0.,0.,1.)));
 vec2 q=vec2(dot(r,u),dot(r,cross(L,u)));
 float w=.065+rough;
 float shape=1.-ss(-w*.65,w,box2(q,vec2(.39,.125)));
 float divide=soft((q.x+.155)/(.016+.12*rough));
 return windowKey.w*shape*(1.-.74*divide*soft(rough*7.))*ss(.38,.83,dot(r,L));
}
float amber(vec3 r){
 return soft((r.x-.84)*9.)*soft((r.y+.18)*3.8)*ss(-.13,.32,r.z);
}
vec3 windowSpec(vec3 r,float rough){
 return skylight*pane(r,rough)+tungsten*amber(r)*.49;
}
// Soft roll-off for concentrated specular returns.
vec3 expose(vec3 c){
 vec3 high=max(c-.72,vec3(0.));
 return min(c,vec3(.72))+.28*(1.-exp(-high/.28));
}
`,Bt=`// The source is the resolved scene before the floor materials are drawn.
// Sample the lower hemisphere across a rough horizontal plane. Limit the
// footprint to the stage so distant CRTs keep their own reflections.
uniform vec2 bounds,lens;
uniform float azimuth;
vec3 reflectedScene(vec2 point){
 vec3 rgb=textureLod(room,(point-lens)/bounds+.5,0.).rgb;
 return max(vec3(0.),rgb-vec3(.068,.108,.143));
}
void main(){
 vec2 v=vPosition;
 float distanceOut=-v.y-.311;
 float depth=.310944/max(.12,-v.y);
 vec2 world=rot(vec2(v.x*depth,(depth-1.)/.612),-azimuth);
 float fine=noiseAt(world*vec2(103.,392.));
 float seams=noiseAt(world*vec2(27.,95.));
 float rough=.57*fine+.43*seams-.5;
 float spread=.012+.122*distanceOut;
 vec2 p=vec2(v.x*(1.-.48*distanceOut)+rough*spread,-.311+1.46*distanceOut+rough*(.12+.46*distanceOut));
 vec2 dx=vec2(.84,.42)*spread;
 vec2 dy=vec2(.27,-1.48)*spread;
 vec3 refl=.28*reflectedScene(p)+.18*(reflectedScene(p-dx)+reflectedScene(p+dx)+reflectedScene(p+dy)+reflectedScene(p-dy));
 float weight=ss(.042,.079,distanceOut)*(1.-ss(.17,.39,distanceOut))*(1.-ss(.19,.39,abs(v.x)));
 refl*=vec3(1.08,1.31,1.53);
 frag=vec4(refl*(1.-.78*sunlight)*weight*(.095+.43*fine*fine+.12*seams),1.);
}
`,Nt=`// A continuous volume of wet graphite. The three shoulders migrate at
// different speeds, sharing surface normals as soon as they touch.
uniform vec3 chassis; // projected centre and radius of the original GLB
uniform float phase;
vec4 masses[3];
vec3 shape;
float tack,neckWidth,breakAge;
float meld(float a,float b,float k){
 float h=max(k-abs(a-b),0.);
 return min(a,b)-.25*h*h/k;
}
void preparePitch(){
 tack=1.-ss(.265,.501,phase);
 float take=ss(.062,.206,phase);
 for(int i=0;i<3;i++){
   float j=float(i);
   float feed=ss(.151+.032*j,.406+.029*j,phase);
   vec3 start=i==0?vec3(-.147,-.281,.016):i==1?vec3(.130,-.287,-.021):vec3(.018,-.304,-.098);
   float radius=(i==0?.091:i==1?.081:.065)*take*(1.-ss(.49,1.,feed));
   vec3 center=mix(start,vec3(chassis.xy,-.033),feed);
   center.y+=radius*(.12+.27*sin(3.14159*feed));
   center.x+=.022*sin(feed*3.14159)*(j-1.);
   masses[i]=vec4(center,radius);
 }
 shape=vec3(1.-.17*tack,1.+.44*tack,1.-.08*tack);
 neckWidth=.067*ss(.16,.32,phase)*(1.-ss(.355,.551,phase));
 breakAge=ss(.541,.624,phase);
}
float pitchD(vec3 p){
 vec3 q=p-vec3(chassis.xy,0.);
 q.x+=tack*(.019*sin(19.*q.y+phase*13.)+.017*q.z);
 float wrinkle=sin(32.*q.x+13.*q.y+phase*15.)*sin(23.*q.z-29.*q.y);
 float d=length(q*shape)-chassis.z*(1.+.049*wrinkle*tack);
 if(tack>.0){
   for(int i=0;i<3;i++){
     vec4 lump=masses[i];
     vec3 v=p-lump.xyz;
     v.y+=.011*sin(26.*v.x+float(i)*2.1+phase*10.)*tack;
     float side=length(v*vec3(.94,1.+.46*tack,1.02))-lump.w;
     d=meld(d,side,.0002+.82*lump.w);
   }
 }
 // The centre goes through zero before either end retracts. A rounded
 // meniscus stays on each side of the break instead of clipping a strand.
 if(phase>.16&&phase<.624){
   float h0=-.295;
   float h1=h0+max(.060,chassis.y-chassis.z+.043-h0)*ss(.16,.273,phase);
   float h=ss(h0,max(h0+.001,h1),p.y);
   vec2 axis=vec2(mix(-.013,chassis.x,h)+.011*sin(3.14159*h),.013*(1.-h));
   float reach=(1.-breakAge)*ss(.16,.274,phase);
   float spread=(.095*sq(1.-h)+.053*sq(h))*reach;
   float throat=neckWidth+spread-(.039*ss(.467,.56,phase)+.059*breakAge)*soft((h-.47)*3.65);
   float cord=length(vec3(p.xz-axis,p.y-mix(h0,h1,h)))-throat;
   d=meld(d,cord,.0002+.054*reach);
 }
 return d;
}
vec3 pitchNormal(vec3 p){
 vec2 e=vec2(.00053,-.00053);
 return normalize(e.xyy*pitchD(p+e.xyy)+e.yyx*pitchD(p+e.yyx)+
                  e.yxy*pitchD(p+e.yxy)+e.xxx*pitchD(p+e.xxx));
}
void main(){
 preparePitch();
 vec3 p=vec3(vPosition,-.34);
 float d=1.;
 for(int i=0;i<62;i++){
   d=pitchD(p);
   if(d<.00036||p.z>.29)break;
   p.z+=.59*d;
 }
 if(d>.00042||p.z>.29)discard;
 vec3 n=pitchNormal(p);
 vec3 r=reflect(vec3(0.,0.,1.),n);
 float f=pow(sat(1.+n.z),2.3);
 float above=p.y+.294-.184*p.z;
 float height=sat((p.y-chassis.y)/max(.001,chassis.z)*.5+.5);
 float dry=ss(.539,.689,phase+.067*height);
 float fade=ss(-.016,.027,above)*ss(.062,.134,phase);
 vec3 envColor=textureLod(room,.5+vec2(.46,.44)*r.xy,0.).rgb;
 vec3 tar=wetCarbon(n,r,f,envColor);
 tar+=passingLight()*.32*pow(sat(dot(r,passingDirection())),20.);
 vec3 satin=graphiteBase(n,f)+vec3(.025,.27,.25)*f*ss(.08,.99,n.x);
 satin+=.021*(noiseAt(p.xy*913.)-.5);
 vec3 color=mix(tar,satin,ss(.441,.653,phase+.102*height));
 color*=.19+.81*ss(-.006,.059,above);
 frag=vec4(color,fade*(1.-dry));
}
`,mn=`// Same satin substrate under the drying film and on the intact mesh.
vec3 graphiteBase(vec3 n,float edge){
 vec3 r=reflect(vec3(0.,0.,1.),n);
 float k=diffuseKey(n);
 vec3 body=vec3(.021,.028,.036)+vec3(.185,.211,.248)*k*k;
 body+=skylight*(.19*pane(r,.49)+.057*pane(r,.23));
 body+=skylight*edge*(.048+.54*k);
 body+=tungsten*(.093*amber(r)+.13*edge*ss(.36,.91,n.x)*soft((n.y+.42)*3.1));
 // Low bounce from the wet concrete falls off under the centre.
 body+=vec3(.058,.087,.113)*soft((n.y+.85)*6.)*soft((n.x+.33)*1.78);
 body+=sunlight*(vec3(.034,.038,.045)+solar*(.17*k+.24*edge*k));
 return body;
}
vec3 graphiteShell(vec2 uv,vec3 n,vec3 spec,float edge){
 return graphiteBase(n,edge)+.012*spec+.039*(noiseAt(uv*890.)-.5)+.022*(noiseAt(uv*vec2(97.,580.))-.5);
}
vec3 wetCarbon(vec3 n,vec3 r,float f,vec3 envColor){
 float k=diffuseKey(n);
 vec3 tar=vec3(.009,.013,.019)+vec3(.042,.058,.074)*k*k;
 tar+=envColor*(.22+.44*f);
 tar+=skylight*(.17*pane(r,.24)+.55*pane(r,.052)+(.04+.35*k)*f);
 tar+=tungsten*.24*amber(r);
 tar+=vec3(.18,.64,.66)*(.17*soft((r.x-.83)*15.)+.31*f)*ss(.23,.84,n.x);
 tar+=vec3(.18,.29,.39)*soft((r.y+.22)*15.)*soft((r.x+.36)*2.3);
 return expose(tar);
}
`,Ue=`float sat(float a){return clamp(a,0.,1.);}
const vec3 eye=vec3(0,2.0,-10);
const vec3 pink=vec3(1,.39,.18);
const vec3 sky=vec3(.61,.735,1);
const vec3 light=vec3(.98,.87,.84);
const float TAU=6.2831853;
float ss(float a,float b,float t){return smoothstep(a,b,t);}
float sq(float a){return a*a;}
float soft(float x){return exp(-x*x);}
float hash(vec2 p){vec3 p3=fract(p.xyx*vec3(.1031,.1030,.0973));p3+=vec3(dot(p3,p3.yzx+33.33));return fract((p3.x+p3.y)*p3.z);}
float noiseAt(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fBm(vec2 p){return noiseAt(p)*.53+noiseAt(p*2.27)*.26+noiseAt(p*5.21)*.14+noiseAt(p*12.67)*.07;}
vec2 rot(vec2 p,float a){return vec2(p.x*cos(a)-p.y*sin(a),p.x*sin(a)+p.y*cos(a));}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,max(q.y,q.z)),0.);}
float box2(vec2 p,vec2 b){vec2 q=abs(p)-b;return length(max(q,0.))+min(max(q.x,q.y),0.);}
float seg(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*sat(dot(p-a,v)/dot(v,v)));}
float cyl(vec3 p,float r,float w){return max(length(p.xy)-r,abs(p.z)-w);}
float ring(vec3 p,float r,float w){return length(vec2(length(p.xy)-r,p.z))-w;}
float diff(float t,float k,float a){return ss(0.,k,a-abs(t));}
vec3 env(vec3 d){
 vec3 c=mix(vec3(.04,.045,.08),vec3(.42,.56,.89),sat(d.y*.6+.46));
 c+=vec3(.82,.91,1.2)*soft((d.y-.54)*15.)+vec3(.93,.99,1.2)*soft((d.x-.48)*9.);
 c+=pink*soft((d.x+.77)*10.)*soft(d.y*3.)*1.5;
 c+=vec3(1.3,1.1,.97)*soft((d.y-.86)*18.);
 c+=vec3(.72,.66,.60)*soft((d.y+.24)*34.);
 c*=1.-.53*soft(d.y*9.);return c;
}
vec3 pigment(float p){return .56+.44*cos(p+vec3(0,-2.08,2.08));}

// OneAI logo swatches from public/art/oneai.svg, in the display RGB of this scene.
const vec3 oneBlue=vec3(0.,85.,254.)/255.; // #0055FE
const vec3 oneCyan=vec3(0.,255.,245.)/255.; // #00FFF5
`,kn=`// xy = direction in view space, z = energy, w = warm return trip.
uniform vec4 incident;
vec3 railTint(float warm){
 return mix(vec3(.25,.78,1.),vec3(1.,.50,.26),warm);
}
vec3 passingLight(){
 return incident.z*railTint(incident.w);
}
vec3 passingDirection(){
 return normalize(vec3(incident.xy,.46));
}
`,Hn=`// Signed distance to the mineral boundary in slab space. The original
// mesh can use screen derivatives. The ray-marched pool provides its footprint.
vec3 coinSlab(vec2 q,float boundary,float aa,vec3 spec,vec3 r,float band,
              float gloss,float occlusion,float facing,float edge,float key,vec3 behind){
   float macro=fBm(q*6.3),grain=noiseAt(q*190.);
   float h=boundary+.24*(macro-.50)+.014*(grain-.5);
   float width=aa>0.?aa:clamp(fwidth(h),.003,.035);
   float vein=1.-ss(.003,.009+width,abs(h));
   vec3 basalt=mix(vec3(.065,.078,.105),vec3(.385,.425,.50),sat(macro*.95+.54*(grain-.44)));
   basalt*=.47+.68*key+.34*(noiseAt(q*77.)-.5);
   basalt+=.088*spec+sky*(.26*ss(.83,.99,grain)*key+.11*edge);
   float clarity=ss(.03,.88,facing)*(.35+.65*key);
   vec3 glass=mix(vec3(.055,.037,.157),vec3(.52,.41,.84),clarity);
   glass+=vec3(.20,.174,.21)*soft((band+.23)*5.)+.11*(macro-.5);
   glass=glass*occlusion+.15*spec+.17*behind+.18*edge+gloss*sky*.73;
   glass+=.155*sky*soft((r.y+.47)*29.);
   vec3 gold=mix(vec3(.57,.31,.1),vec3(1.,.855,.58),key)+.2*spec;
   return mix(mix(glass,basalt,ss(-width,width,h)),gold,vein);
}
`,Vt=`layout(location=0) in vec3 vertex;
layout(location=1) in vec3 face;
layout(location=2) in vec4 home;
layout(location=3) in float loose;
layout(location=4) in vec2 kind;
uniform vec2 bounds,lens;
uniform float azimuth,clock,reserve,visibility;
uniform bool shadow;
uniform float sunBearing,sunlight;
uniform vec3 pull;

out vec3 normal,vLocal,corner;
out vec4 mineral;
vec3 spin(vec3 v,vec3 angles){
 v.xy=rot(v.xy,angles.x);
 v.yz=rot(v.yz,angles.y);
 v.xz=rot(v.xz,angles.z);
 return v;
}
void main(){
 float seed=home.w;
 vec3 center=home.xyz;
 center.xz=rot(center.xz,azimuth);
 float size=ss(seed*.36,.64+seed*.36,visibility);
 float radius=kind.y;
 float spinAmount=0.;
 if(loose>.5){
   size*=ss(seed*.52,.48+seed*.52,reserve);
   spinAmount=(1.-size)*.41;
 }else{
   size*=1.+reserve*.29;
   // Isolated blocks can lift, tilt and settle. No vertex deformation.
   vec2 here=vec2(center.x,center.y-.310944)/(1.+.612*center.z);
   vec2 delta=pull.xy-here;
   float distanceToPointer=length(delta);
   float influence=(1.-ss(.033,.163+radius,distanceToPointer))*pull.z;
   float weight=influence*(.42+.58*seed)*(1.-ss(.023,.046,radius)*.76);
   center.x+=delta.x*weight*.58;
   center.z-=max(0.,-delta.y)*weight*1.7;
   center.y+=weight*(.026+1.02*max(0.,delta.y)+.008*sin(clock*3.+seed*30.));
   spinAmount=weight*.35;
 }
 vec3 angles=vec3((seed-.5)*6.,1.75+seed*3.,2.7*seed)*spinAmount+vec3(0.,0.,azimuth);
 vec3 v=spin(vertex,angles)*size;
 normal=spin(face,angles);
 center.y*=size;
 vec3 at=center+v;
 vec3 screen=vec3(at.x,at.y-.310944,at.z)/(1.+.612*at.z);
 vLocal=vertex;
 corner=vec3(0.);corner[gl_VertexID%3]=1.;
 mineral=vec4(kind.x,seed,at.y,1.-ss(.008,.086,center.y));
 if(shadow){
   vec2 castDir=mix(vec2(.48,.15),rot(vec2(.294,-.74),sunBearing),sunlight);
   vec2 ground=center.xz+v.xz*1.26+castDir*at.y;
   screen=vec3(ground.x,-.310944,ground.y)/(1.+.612*ground.y);
   mineral.w*=sat(size);
 }
 gl_Position=vec4((screen.xy-lens)*2./bounds,screen.z,1.);
 if(size<.002)gl_Position=vec4(-3.,-3.,0.,1.);
}
`,Xt=`in vec3 normal,vLocal,corner;
in vec4 mineral;
uniform sampler2D room,slate;
uniform vec3 crtLight;
uniform bool shadow,cursor;
uniform float clock,sunBearing;
out vec4 frag;
void main(){
 float gem=mineral.x,seed=mineral.y;
 if(shadow){
   frag=vec4(vec3(.002,.004,.009)+gem*vec3(.013,.006,.036),.22*mineral.w);return;
 }
 vec3 n=normalize(normal);
 if(n.z>0.)n=-n;
 vec3 r=reflect(vec3(0.,0.,1.),n);
 vec3 spec=env(r);
 float edge=pow(1.-abs(n.z),3.);
 vec2 beam=rot(vec2(-.294,.74),sunBearing);
 vec3 sunDir=normalize(vec3(beam.x,1.,beam.y));
 float key=mix(diffuseKey(n),.52*diffuseKey(n)+.58*sat(dot(n,sunDir)),sunlight);
 vec2 q=vec2(vLocal.x+.5*vLocal.z,vLocal.y-.66*vLocal.z)+seed*.52;
 vec3 through=texture(room,(gl_FragCoord.xy+n.xy*17.)/vec2(textureSize(room,0))).rgb;
 float grain=texture(slate,q*7.).r;
 float glint=pane(r,.112)+.26*amber(r);
 vec3 distances=corner/max(fwidth(corner),vec3(.0001));
 float cut=1.-ss(.02,.64,min(distances.x,min(distances.y,distances.z)));
 vec3 c=coinSlab(q*6.,.62-gem*1.24,.02,spec*.65,r,r.x,.17*glint,.85,abs(n.z),edge,key,through);
 if(gem>.5){
   float plane=dot(n,vec3(.75,.41,.4));
   vec3 ray=refract(vec3(0.,0.,1.),n,.62);
   vec3 inside=vLocal+ray*.017;
   vec3 wall=normalize(vec3(.57,-.91+.54*seed,.43));
   float splitPlane=dot(inside,wall)*69.+seed;
   float reflection=ss(.29,.36,fract(splitPlane));
   float caustic=soft((fract(splitPlane)-.34)*27.);
   float depth=sat(.28-.46*plane+.37*seed-.18*reflection-9.*vLocal.y);
   vec3 glass=mix(vec3(.24,.135,.68),vec3(.045,.016,.17),depth);
   vec3 trapped=env(reflect(ray,wall));
   c=.19*c+glass*(.55+.61*key)+through*.38+trapped*(.042+.079*reflection);
   c+=vec3(.54,.47,1.)*(.49*glint+.16*caustic+.39*edge+.094*reflection);
   c+=vec3(.83,.86,1.)*(.036+.16*key+.46*glint)*cut;
   c+=vec3(.27,.18,.64)*soft((r.y-.22)*8.)*ss(-.25,.61,plane);
 }else{
   c*=.32+.89*grain+.22*seed;
   c+=sky*(.15*ss(.72,.97,grain)+.043*glint+.086*cut*key);
   float vein=abs(fBm(q*68.)-.47+.15*seed);
   c+=vec3(.94,.53,.16)*soft(vein*62.)*ss(.36,.77,seed)*(.3+.66*key);
 }
 if(cursor&&gem>.5){
   c=vec3(.08,.42,.55)*c.b+.30*through+.22*glint+.14*sky*cut*key;
 }else if(cursor)c*=vec3(.73,.96,1.12);
 c+=passingLight()*(.15*edge+.23*pow(sat(dot(r,passingDirection())),14.))+.034*crtLight;
 c*=.38+.63*key+.11*seed;
 c+=windowSpec(r,.046)*(.21+.38*gem)+skylight*cut*key*.14;
 c*=mix(.29,1.,ss(.001,.029,mineral.z));
 c+=sunlight*solar*(.094+.13*key+.16*edge);
 frag=vec4(c,1.);
}
`,Qe=e=>e===0||e===1||e===5,jt={azimuth:0,reserve:0,pull:[0,0,0]};function Gt(e,h,m,n){return e===0?jt:{azimuth:h,reserve:m,pull:n}}function Ot(e){let h=421+e;const m=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,n=(a,i)=>a+(i-a)*m(),o=[],k=[];function u(a,i,g,E,c=!1,b=0){const T=m(),s=g*n(.63,1.28),z=n(-1.45,1.45),l=E?n(.38,.86):n(.61,.97),d=n(-.48,.48),x=E?5:7,w=[],R=[],M=[],A=[a,b+s*.5,i,T,+c,+E,g],t=(v,y,S)=>[v*Math.cos(z)-S*Math.sin(z),y,v*Math.sin(z)+S*Math.cos(z)],f=t(n(-.33,.33)*g,s*n(.43,.87),g*n(-.24,.24));for(let v=0;v<x;v++){const y=(v+n(-.22,.22))*2*Math.PI/x,S=g*n(.69,1.15),L=S*Math.cos(y),P=S*l*Math.sin(y),F=E?n(.65,.98):n(.45,.88);w.push(t(L*.82,-s*.5,P*.82)),R.push(t(L,n(-.33,.09)*s,P)),M.push(t(L*F+d*s*.57,s*n(.15,.48)+d*L*.34,P*F))}function r(v,y,S){const L=v.map((I,N)=>I-y[N]),P=S.map((I,N)=>I-y[N]),F=[L[1]*P[2]-L[2]*P[1],L[2]*P[0]-L[0]*P[2],L[0]*P[1]-L[1]*P[0]],B=Math.hypot(...F);if(B<1e-10)return;const C=F.map(I=>I/B);for(const I of[v,y,S])o.push(...I,...C,...A)}for(let v=0;v<x;v++){const y=(v+1)%x;for(const[S,L]of[[w,R],[R,M]])r(S[v],S[y],L[v]),r(L[v],S[y],L[y]);r(M[v],M[y],f),r(w[v],[0,-s*.5,0],w[y])}}function p(a=1){const i=m()*Math.PI*2,g=Math.sqrt(m())*a*(1+.1*Math.sin(5*i)+.08*Math.cos(3*i+.7));return[.198*g*Math.cos(i),.122*g*Math.sin(i)]}for(let a=0;a<105;a++){const i=.006+.035*(1-a/105)**2;for(let g=0;g<80;g++){const[E,c]=p();if(!k.some(([b,T,s])=>Math.hypot(E-b,c-T)<.77*(i+s))){k.push([E,c,i]),u(E,c,i,m()<.48-.25*Math.sin(E*37+c*28));break}}}for(let a=0;a<118;a++){const[i,g]=p(1.41);u(i,g,n(.0017,.008),m()<.46)}for(let a=0;a<114;a++){const[i,g]=p(1.12);u(i,g,n(.009,.031),m()<.51,!0,.008)}return new Float32Array(o)}function Ht(e,h,m){const n=`#version 300 es
precision highp float;precision highp int;
`,o=e.createProgram();if(e.attachShader(o,h(n+Ue+Vt,e.VERTEX_SHADER)),e.attachShader(o,h(n+Ue+wn+Hn+kn+Xt,e.FRAGMENT_SHADER)),e.linkProgram(o),!e.getProgramParameter(o,e.LINK_STATUS))throw Error(e.getProgramInfoLog(o));m.push(()=>e.deleteProgram(o));const k={},u=a=>k[a]??=e.getUniformLocation(o,a),p=new Map;for(const a of[0,1,5]){const i=Ot(a),g=e.createVertexArray(),E=e.createBuffer();e.bindVertexArray(g),e.bindBuffer(e.ARRAY_BUFFER,E),e.bufferData(e.ARRAY_BUFFER,i,e.STATIC_DRAW);let c=0;for(const[b,T]of[3,3,4,1,2].entries())e.enableVertexAttribArray(b),e.vertexAttribPointer(b,T,e.FLOAT,!1,52,c),c+=T*4;p.set(a,{vao:g,count:i.length/13}),m.push(()=>{e.deleteBuffer(E),e.deleteVertexArray(g)})}return e.bindVertexArray(null),e.useProgram(o),e.uniform1i(u("room"),0),e.uniform1i(u("slate"),2),(a,i,g,E,c,b,T,s,z,l=!1)=>{if(c<=0)return;const{vao:d,count:x}=p.get(a),w=Gt(a,i.orbit||0,g,E);e.useProgram(o),e.uniform2fv(u("bounds"),i.view),e.uniform2fv(u("lens"),i.offset),e.uniform1i(u("cursor"),+(a===0)),e.uniform1f(u("reserve"),w.reserve),e.uniform1f(u("azimuth"),w.azimuth),e.uniform1f(u("clock"),i.time),e.uniform1f(u("visibility"),c),e.uniform1f(u("sunBearing"),i.orbit||0),e.uniform1f(u("sunlight"),z),e.uniform4fv(u("windowKey"),s),e.uniform3fv(u("pull"),w.pull),e.uniform4fv(u("incident"),b),e.uniform3fv(u("crtLight"),T),e.bindVertexArray(d),l&&(e.enable(e.DEPTH_TEST),e.depthMask(!1)),e.uniform1i(u("shadow"),1),e.drawArrays(e.TRIANGLES,0,x),e.uniform1i(u("shadow"),0),l?e.depthMask(!0):(e.enable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT)),e.drawArrays(e.TRIANGLES,0,x),e.disable(e.DEPTH_TEST),e.bindVertexArray(null)}}const xn=`float rockMap(vec3 p,sampler2D stone){
 vec2 uv=vec2(p.x-.46*p.z,-p.y+.7*p.z)*.339+.45;
 return textureLod(stone,uv,.66).r;
}
uniform sampler2D mineral;
vec3 mineralSkin(vec3 rock,vec3 p,vec3 n,vec3 V,float grain,float fres,float face,
                 float part,float b,float g,float ridges,vec3 feldspar,vec4 layer){
 float mineralWeight=layer.a*face*ss(.056,.17,part);
 vec3 basalt=rock*(.82+.22*grain)+.027*sky;
 basalt=mix(basalt,basalt*(.46+layer.rgb*1.48)+layer.rgb*.23,mineralWeight);
 basalt+=vec3(.08,.105,.152)*fres+light*.28*soft((V.y-.73)*7.)*soft((V.x+.39)*6.);
 basalt+=feldspar*g*(.463+.65*soft((V.y-.36)*6.));
 basalt+=vec3(.15,.23,.38)*ss(.73,.99,abs(n.x))*soft((p.z+.06)*21.);
 float seam=soft(b*12.);
 basalt+=feldspar*seam*(.11+.31*soft(ridges*29.));
 basalt*=1.-.30*(1.-face);
 return basalt;
}
vec3 chilledQuartz(vec3 p,float b,vec3 quartz,vec3 basalt,vec3 feldspar,float seam){
 float seam2=b+.068+.015*sin(21.*p.x);
 vec3 fusion=mix(quartz,basalt,ss(-.048,.032,b));
 fusion+=feldspar*(.56*soft((b+.003)*115.)+.29*soft((b+.009)*35.));
 fusion+=sky*.34*soft(seam2*117.)+vec3(.059,.077,.139)*seam;
 vec3 cold=fusion*vec3(.49,1.035,1.03);
 cold+=vec3(.003,.148,.149)*soft((b+.14)*3.6);
 cold+=vec3(.31,1.,.97)*(.51*soft(b*94.)+.087*soft(b*16.));
 return mix(cold,fusion,ss(.012,.089,b));
}
`,Xn=`uniform sampler2D orbMovie;
uniform highp sampler2DArray exhibitMap;
uniform float movingOrb;
vec4 orbLayer(vec2 uv){
 vec4 ball;
 if(movingOrb>.5){
   vec2 texel=uv*vec2(.5,1.);
   ball=vec4(textureLod(orbMovie,texel,0.).rgb,textureLod(orbMovie,texel+vec2(.5,0.),0.).r);
 }else ball=textureLod(exhibitMap,vec3(uv,2.),0.);
 return ball;
}
vec3 orbTransmission(vec3 glass,vec4 ball){
 vec3 tint=glass*vec3(.32,.36,.44)+vec3(.018,.026,.045);
 return mix(tint,ball.rgb,ball.a);
}
// Materials on the remaining collection studies.
vec3 studySurface(int k,vec3 base,vec3 p,vec3 n,vec3 ray,vec3 refl){
 vec3 al=vec3(.73,.73,.78);
 if(k==3){al=mix(base,vec3(.173,.57,.964),.81)+.21*ss(-.2,.24,p.y)+.19*soft((p.y-.127)*205.);}
 if(k==6){al=vec3(.19,.236,.33);if(p.y<-.04&&abs(p.x)<.18)al=vec3(.89,.81,.76);if(p.y>.092&&abs(p.x)<.146)al=vec3(.75,.78,.84);if(p.y>.119&&abs(p.x-.07)<.027)al=vec3(.16);}
 if(k==14)al=vec3(.49,.365,.29);
 if(k==10){al=p.z<-.129?vec3(.15,.16,.23):vec3(.72,.56,.44);if(p.z<-.129)al+=vec3(.59,.61,.66)*soft((length(p.xy-vec2(.044,0))-.083)*184.);}
 if(k==16)al=abs(p.y)<.123&&abs(p.x)<.219?vec3(.12,.14,.22):vec3(.93,.91,.85);
 if(k==18)al=vec3(.88,.87,.85);
 if(k==15)al=vec3(1.,.46,.147);
 if(k==17||k==8||k==4||k==11||k==13||k==12||k==9||k==19)return .11+.58*refl+.16*pow(max(0.,1.-abs(dot(n,ray))),3.);
 float lam=.68+.42*dot(n,normalize(vec3(-.5,.79,-.49)));
 return al*lam+refl*.13+.22*pow(max(0.,1.-abs(dot(n,ray))),4.);
}
`;function Wt(e=Math.random){const h=new Float32Array(Me*2),m=bn.flatMap((n,o)=>{const k=2.72+.32*e();return[0,1].map(u=>{const p=n.filter((z,l)=>z>=0&&+(Ge[o][l][0]>793)===u);if(!p.length)return;const a=k*Math.max(1,3/p.length),i=.5+u*k*.5+o*.47;let g=-1,E=-1,c=[],b=-1,T=0,s=0;return z=>{const l=z+i;for(;l>=a*(E+1);){if(E++,!c.length){c=p.slice();for(let R=c.length-1;R>0;R--){const M=Math.floor(e()*(R+1));[c[R],c[M]]=[c[M],c[R]]}c.length>1&&c[0]===b&&([c[0],c[1]]=[c[1],c[0]]);const w=c.length-1;w>1&&c[w]===g&&([c[w],c[1]]=[c[1],c[w]]),g=c[0]}b=c.shift(),T=a*E+.14*e(),s=k*(.87+.07*e())}const d=l-T,x=s-d;d<=0||x<=0||(h[2*b]=Z(d/.26)*Z(x/.21),h[2*b+1]=Z(1-d/.46)-Z(1-x/.35))}}).filter(Boolean)});return n=>{h.fill(0);for(const o of m)o(n);return h}}const pn=bn.flat().flatMap((e,h)=>e===rt?[h]:[]);function Kt(e,h){const m=[-1,0];if(h||!pn.length||e<.75)return m;const n=(e-.75)/1.12,o=Math.floor(n),k=.24+.2*Math.sin(2.17*o+.3),u=.57+.07*Math.cos(3.73*o),p=((n-o)*1.12-k)/u;return p>0&&p<1?[pn[o%pn.length],p]:m}const Le=e=>{const h=Math.sin(e*87.369)*43758.5453;return h-Math.floor(h)},Yt=e=>{const h=Math.max(0,Math.min(1,e));return h*h*(3-2*h)},me=(e,h,m)=>Yt((e-h)/(m-h)),Je=(e,h,m)=>e+(h-e)*m;function Zt(e,h=e,m=[0,0,0]){const o=Math.max(0,Math.floor((e-5.45)/9.6)),k=o%3,u=9.6*o+5.45+2.7*Le(o),p=4.65+1.3*Le(o+19),a=(e-u)/p,i=Le(o)>.48?-1:1,g=i*(a-.5),E=me(a,0,.13)*(1-me(a,.87,1)),c=Math.max(-600,Math.min(600,g*1200)),b=182+46*Le(o+9)-39*Math.cos(g*3.7)-52*g,T=[c,b,E,i],s=Math.floor(e/6.7),z=e-s*6.7,l=me(z,1.24,1.44)*(1-me(z,3.22,3.46)),d=me(z,3.26,3.48)*(1-me(z,4.02,4.27)),x=k===0?me(a,.123,.19)*(1-me(a,.87,.955)):0,w=m[2]*(1-me(h,1.5,4.4));let R=l*(Le(s+2)-.54)*1.54+.29*d+.038*Math.sin(e*1.65),M=-.24*l+.12*d;R=Je(R,.47+.56*Math.tanh(c/251),x),M=Je(M,-.84+.002*(b-160),x),R=Je(R,m[0],w),M=Je(M,-m[1],w);const A=v=>me(v,0,.084)*(1-me(v,.106,.248)),t=2.25+2.02*Le(s),f=Math.max(A(z-t),Le(s+1)>.72?A(z-t-.36):0,k===0?A(e-u-p-.16):0),r=.23+.77*me(Math.sin(.34*e-.9)+.38*Math.sin(.67*e),-.64,.94);return{courier:T,flightBank:k,gaze:[R,M,f,r]}}const Qt=`// Distant clouds are locked to the panorama, behind aircraft and rain.
// The channel and forks use fixed noise per discharge, never per frame.
float channelX(float y,float seed){
 float x=seed*31.43;
 return (noiseAt(vec2(.016*y,x))-.5)*44.+(noiseAt(vec2(.057*y,x))-.5)*21.
       +(noiseAt(vec2(.167*y,x))-.5)*10.+(noiseAt(vec2(.397*y,x))-.5)*4.;
}
float channelGlow(float x,float width){
 return .92*soft(x/width)+.33*soft(x/(width*3.3))+.17*soft(x/14.);
}
vec3 nightSky(vec3 city,vec2 px,int bank,float warm,float lod){
 float x=px.x-(bank==0?472.:bank==1?1260.:1684.);
 float y=px.y;
 float airspace=ss(.052,.165,city.b)*(1.-warm);
 float noise=fBm(px*vec2(.004,.012)+vec2(.061*clock,.012*clock));
 float height=1.-ss(176.,490.,y);
 float cloud=ss(.19,.78,noise);
 float rain=weather.x,fog=weather.y,storm=weather.z;
 float clear=1.-max(rain,fog);
 city*=1.-.28*storm*height*(.35+.65*cloud);
 if(clear>.001){
   vec2 cell=px/8.;
   float id=hash(floor(cell));
   float star=soft(length(fract(cell)-.5)*10.);
   city+=vec3(.49,.68,.98)*ss(.958,.998,id)*star*clear*airspace*(1.-ss(44.,211.,y));
   city+=clear*(airspace*height*vec3(.008,.017,.052)+warm*vec3(.10,.049,.021));
 }
 if(fog>.001){
   float band=soft((y-324.+noise*133.+.11*x)/224.);
   float distant=(.21+.79*ss(.025,.134,city.b))*(1.-.72*warm);
   float amount=fog*(.15*height+band*(.35+.55*cloud)+.068)*distant;
   city=mix(city,vec3(.356,.426,.505),sat(amount));
   city+=vec3(.19,.119,.074)*fog*warm*band;
 }
 if(weather.w>.0&&bank==int(strike.x)){
   float seed=strike.y+7.;
   float side=mod(strike.y,2.)==0.?1.:-1.;
   float dx=side*x+145.-.65*y-16.*sin(seed*8.);
   float volume=soft(dx/229.)*soft((y-80.)/200.);
   vec3 blue=vec3(.64,.765,1.);
   city+=blue*weather.w*volume*(.055+.49*airspace)*(.43+.77*cloud);
   if(strike.z>.001&&y<278.&&abs(dx)<220.){
     float aa=1.23+.67*lod;
     float arc=channelGlow(dx-channelX(y,seed),aa);
     float branches=0.;
     for(int i=0;i<4;i++){
       float j=float(i);
       float at=61.+j*34.;
       float f=y-at;
       if(f<=0.||f>105.)continue;
       float s=i%2==0?-1.:1.;
       float kink=channelX(f,seed+j+13.)-channelX(0.,seed+j+13.);
       float fork=channelX(at,seed)+s*f*1.21+.76*kink;
       branches+=channelGlow(dx-fork,.61*aa)*(1.-ss(0.,105.,f));
     }
     float cover=airspace*(1.-ss(172.,245.,y));
     city+=vec3(.83,.9,1.)*strike.z*(arc+.65*branches)*cover;
   }
 }
 return city;
}

// Far side of the window. Panorama pixels grow downwards. The near deck
// screens the stationary rolling stock in the city plate. The new cars
// ride the rail above it, shrinking into the distance.
vec3 railway(vec3 city, vec2 px, vec2 p, int bank) {
 bool upper=bank==2;
 float x=px.x, t=x-540.;
 float extent=upper?ss(1350.,1420.,x)*(1.-ss(1840.,1960.,x)):
                      ss(532.,540.,x)*(1.-ss(1300.,1440.,x));
 if(extent<.001)return city;
 float gauge=upper?.48:1.10-.36*ss(620.,1440.,x);
 float y=upper?282.-8.65*sqrt(max(0.,x-1330.)):277.+.046*t+.000076*t*t;
 float rise=upper?1.:17.*ss(564.,908.,x)*(1.-ss(1174.,1450.,x));
 float v=y-rise-px.y;
 if(v< -rise-12.||v>46.)return city;
 vec3 base=city;
 if(!upper&&v<2.){
    float band=ss(0.,.96,-v)*(1.-ss(rise+1.,rise+5.,-v));
    vec3 bridge=vec3(.027,.083,.104)*(.47+.53*soft((v+3.)*.32));
    bridge+=vec3(.029,.074,.086)*soft((v+rise*.74)*1.1);
    bridge*=.76+.24*ss(.1,.84,fract(x*.082));
    city=mix(city,bridge,band);
    city+=vec3(.075,.195,.22)*soft(v*1.04);
 }
 vec4 lamp=traffic[bank];
 float s=(lamp.x-p.x)*mix(1.,-1.,lamp.w)/gauge;
 float h=v/gauge;
 vec3 tint=railTint(lamp.w);
 vec3 emptyRail=city;
 if(s> -2.&&s<225.&&h> -1.&&h<19.){
    // Four coupled carriages. Rounded front and tapered rear fairings.
    float tip=max(0.,1.-min(s,222.-s)/24.);
    float roof=15.4-11.3*tip*tip;
    float interior=min(min(s,222.-s),min(h,roof-h));
    float shell=ss(-.7,.75,interior);
    float joint=abs(mod(s,55.5)-27.75);
    float windowBand=ss(4.7,5.9,h)*(1.-ss(10.8,12.,h));
    float section=ss(1.4,2.2,min(mod(s,8.),8.-mod(s,8.)));
    float shade=.43+.57*hash(vec2(floor(s/8.),lamp.w));
    vec3 hull=vec3(.057,.127,.149)*(.68+.66*soft((h-roof+2.)*.73));
    hull+=vec3(.08,.16,.19)*soft((roof-h-1.)*.86);
    hull*=1.-.72*ss(26.1,27.5,joint);
    hull=mix(hull,vec3(.016,.05,.072)+mix(tint,vec3(.87,.96,1.),.4)*(.09+.40*section*shade),windowBand*ss(2.,5.,interior)*(1.-ss(23.,26.,joint)));
    hull+=tint*(.21*soft((h-2.5)*1.33)+.31*soft((h-roof+.8)*1.5)*tip);
    hull+=vec3(.68,.07,.02)*soft((s-216.)*.46)*soft(h-3.);
    city=mix(city,hull,shell);
 }
 float front=soft((s-4.)*.21)*soft((h-3.6)*.47);
 city+=tint*(.19*soft(s/25.)*soft(h/11.)+.11*soft((s-108.)/103.)*soft((v+2.)/3.));
 city+=front*(vec3(.58)+.62*tint);
 city=mix(emptyRail,city,ss(.0,.17,lamp.z));
 return mix(base,city,extent);
}

// View-facing half of a 3D ellipsoid in the aircraft's local frame.
// Different radii keep the canopy, fuselage and thrusters distinct.
vec3 nacelle(vec3 bg,vec2 q,vec3 radius,vec3 finish){
 vec2 a=q/radius.xy;
 float z=1.-dot(a,a);
 if(z<-.28)return bg;
 vec3 n=normalize(vec3(a,sqrt(max(0.,z)))/radius);
 float lambert=sat(dot(n,vec3(.34,-.89,.29)));
 float shine=pow(sat(dot(n,vec3(.18,-.76,.62))),17.);
 vec3 body=finish*(.35+1.1*lambert)+vec3(.22,.39,.43)*shine;
 body+=vec3(.076,.16,.18)*pow(1.-n.z,3.);
 return mix(bg,body,ss(-.2,.14,z));
}
vec3 aircraft(vec3 city,vec2 p,int bank){
 if(bank!=int(flightBank)||courier.z<.001)return city;
 vec2 q=p-courier.xy-vec2(0.,float(bank)*16.);
 if(abs(q.x)>115.||abs(q.y)>54.)return city;
 q.x*=courier.w;
 q=rot(q,.055-.075*sin(clock*1.5))/mix(1.,.72,ss(0.,2.,float(bank)));
 vec3 body=city;
 vec3 paint=vec3(.044,.081,.105);
 body=nacelle(body,q-vec2(-15.,-6.),vec3(20.,3.6,4.),paint);
 body=nacelle(body,q-vec2(3.,-4.),vec3(17.,7.,8.),vec3(.038,.104,.135));
 body=nacelle(body,q,vec3(32.,6.9,7.),paint);
 body=nacelle(body,q-vec2(-13.,5.),vec3(20.,4.4,5.),paint);
 float panes=ss(.35,.78,cos(.91*q.x))*soft((q.x-5.)/15.)*soft((q.y+2.)*.86);
 body+=vec3(.68,.81,.76)*panes;
 float jets=soft((q.x+32.)/5.)*(soft((q.y-5.)*.48)+soft((q.y+6.)*.59));
 float jetMist=soft((q.x+37.)/20.)*soft(q.y/10.);
 body+=vec3(.20,.71,.98)*(jets+.19*jetMist);
 float nav=soft((q.x-27.)*.54)*soft(q.y*.58);
 body+=vec3(1.,.91,.68)*(nav+.20*soft(q.y/6.)*soft((q.x-29.)/10.));
 body+=vec3(.84,.12,.042)*soft((q.x+10.)*.41)*soft((q.y+9.)*.59)*soft(sin(3.6*clock)*3.);
 return mix(city,body,courier.z);
}

// A few pinlights on masts and small groups of inhabited windows.
vec3 inhabitants(vec3 city,vec2 px,float warm){
 vec2 cell=floor(px/vec2(21.,14.));
 float id=hash(cell+3.12);
 float phase=clock*.042+id*15.;
 float f=fract(phase);
 float switched=ss(.06,.092,f)*(1.-ss(.27,.292,f));
 // Ignore the large foreground panes and taper each cluster at its edges.
 vec2 margins=abs(fract(px/vec2(21.,14.))-.5);
 float group=(1.-ss(.32,.5,max(margins.x,margins.y)))*(1.-ss(488.,535.,px.y));
 city*=1.-.93*switched*warm*ss(.44,.55,id)*group;
 vec2 beacon=px.x<1100.?vec2(686.,47.):px.x<1810.?vec2(1710.,205.):vec2(1900.,54.);
 vec2 d=px-beacon;
 float blink=pow(.5+.5*sin(2.53*clock+.05*beacon.x),9.);
 city+=vec3(.87,.155,.065)*blink*(.76*exp(-dot(d,d)*.35)+.15*exp(-dot(d,d)*.02));
 return city;
}

// Wind and droplets have separate coordinates. Rain falls beyond the
// window. Water on the pane is pinned to the frame, with short trails.
vec3 drizzle(vec3 c,vec2 p,vec2 uv,float lod,int bank){
 float weight=weather.x*(.73+.27*gaze.w);
 if(weight<.001)return c;
 float wind=.14+.047*sin(clock*.75)+weather.z*.14;
 vec2 field=vec2(p.x+wind*p.y,p.y-clock*330.);
 vec2 block=floor(field/vec2(38.,97.));
 vec2 r=fract(field/vec2(38.,97.))-.5;
 float k=hash(block+float(bank));
 float line=soft((r.x-.67*(k-.5))*51.)*soft((r.y-.2*sin(183.*k))*13.);
 c+=vec3(.17,.239,.316)*weight*line*ss(.39,.56,k);
 vec2 nearField=vec2(p.x+wind*p.y,p.y-clock*521.)/vec2(23.,131.);
 float n=hash(floor(nearField)+5.4);
 vec2 streak=fract(nearField)-.5;
 float center=.64*(hash(floor(nearField)+1.77)-.5);
 float lengthFactor=7.6+8.*hash(floor(nearField)+3.);
 float nearRain=soft((streak.x-.76*(n-.5))*28.)*soft((streak.y-center)*lengthFactor);
 c+=skylight*(.122+.083*weather.z+.092*weather.w)*weight*nearRain*ss(.40,.62,n);
 vec2 pane=vec2(p.x/93.,p.y/156.);
 float col=floor(pane.x);
 float seed=hash(vec2(col,float(bank)));
 float age=clock*(.14+.23*seed)+seed*16.;
 pane.y-=age-.081*sin(age*6.);
 vec2 id=floor(pane);
 vec2 a=fract(pane)-.5;
 float drop=hash(id+8.1);
 if(drop>.50){
   a.x-=.68*(drop-.5)-.14+.014*sin(.068*p.y+seed*9.);
   vec2 d=a*vec2(93.,156.);
   float len=length(d*vec2(1.,.76));
   float strength=weight*ss(.51,.78,drop);
   if(len<4.2){
     vec3 refracted=textureLod(skyline,uv+d*vec2(.002,.007),lod+.9).rgb;
     c=mix(c,refracted*.72,strength*(1.-ss(1.3,3.6,len)));
     c+=vec3(.24,.37,.39)*strength*soft((len-2.25)*1.56)*ss(.0,2.,d.y);
   }
   if(d.y<0.)c+=vec3(.045,.067,.074)*strength*soft(d.x)*soft(d.y/23.);
 }
 return c;
}
`,Jt=[[.108,.112,.419,.112,.061,.167,.88,"#825641"],[.181,.181,.181,.494,.075,.086,1.14,"#b7aa91"],[.151,.105,.151,.248,.023,.069,1.02,"#474e59"],[.149,.143,.149,.251,.212,.145,1.09,"#52858b"],[.142,.058,.142,.149,.038,.012,.159,"#999c9b"],[.022,.022,.022,.048,.025,.012,.069,"#383e49"],[.112,.115,.112,.272,.16,.156,.72,"#635c59"]],Wn=[0,1,3,5,2,6,5,2,4,2,6,0,4,3,1,4,5,6,1,5,2,6,0,4,3,2,4];function yn(e,h,m){const n=Wn[e],[o,k,u,p,a,i,g,E]=Jt[n],c=[.061,.075,.05,.062,.027,.011,.063][n];return{type:n,l:o,t:k,r:u,b:p,corner:a,glass:i,deep:g,finish:E,inset:c,W:h/m+o+u,H:1+k+p}}function $t(e,h,m){const{type:n,l:o,t:k,r:u,finish:p,W:a,H:i,glass:g,corner:E}=h,c=a-o-u;e.setTransform(e.canvas.width/a,0,0,e.canvas.height/i,0,0);function b(t,f,r,v,y,S=0){e.fillStyle=y,e.beginPath(),e.roundRect(t,f,r,v,S),e.fill()}function T(t,f,r,v,...y){const S=e.createLinearGradient(t,f,r,v);return y.forEach((L,P)=>S.addColorStop(P/(y.length-1),L)),S}function s(t,f,r,v){e.fillStyle=v,e.beginPath(),e.arc(t,f,r,0,Math.PI*2),e.fill()}const z=(t,f,r)=>T(t-r,f-r,t+r,f+r,"#56595b","#d6d6c8","#686666","#a7a49a","#434347");function l(t,f,r,v){for(let y=6;y>0;y--)s(t+r*.055,f+r*.23,r*(1.03+y*.048),"#04070a22");s(t,f+.014,r*1.13,"#14181c"),s(t,f,r*1.08,z(t,f,r)),s(t,f,r,"#141619");for(let y=0;y<40;y++)s(t+.93*r*Math.cos(y*.157),f+.93*r*Math.sin(y*.157),r*.036,"#77716a");s(t-.003,f-.004,r*.87,"#aaa799"),s(t,f,r*.84,z(t,f,r)),s(t,f,r*.72,T(t-r,f-r,t+r,f+r,"#f0ebdb","#9d9b90","#4c5155"));for(let y=0;y<4;y++)e.strokeStyle="#ffffff24",e.lineWidth=.002,e.beginPath(),e.arc(t,f,r*(.42+.078*y),0,Math.PI*2),e.stroke();e.save(),e.translate(t,f),e.rotate(v),b(-.06*r,-.81*r,.12*r,.61*r,"#1a2124"),e.restore()}function d(t,f,r,v,y,S){b(t,f,r,v,"#24232a",.01);const L=r/y,P=v/S;for(let F=0;F<y;F++)for(let B=0;B<S;B++){const C=t+L*(F+.5),I=f+P*(B+.5);s(C,I+.0026,L*.404,"#716f69"),s(C,I,L*.4,"#08090c")}}const x=(t,f,r,v)=>{b(t,f+.006,r,v,"#ffffff44",.004),b(t,f,r,v,"#12151a",.004)};if(b(0,0,a,i,p),n===0){for(let f=0;f<280;f++)b(0,f*i/280,a,.004,f%3===0?"#13080433":"#ffb7831a");for(let f=0;f<69;f++){const r=f*.018;e.beginPath(),e.moveTo(.006,r),e.bezierCurveTo(a*.29,r+Math.sin(f*.11)*.066,a*.47,r-.031,a,r+.008),e.strokeStyle=f%2?"#36190885":"#d398644e",e.lineWidth=.006,e.stroke()}b(.034,.035,a-.068,i-.07,"#c3a270",.04),b(.045,.045,a-.09,i-.09,"#2c2827",.032);const t=a-.232;b(t-.145,.068,.295,i-.136,T(0,0,0,i,"#675f56","#292826","#48413b"),.012);for(const f of[.25,.566]){for(let r=-9;r<=9;r++){const v=r*.274;s(t+.125*Math.sin(v),f-.125*Math.cos(v),r%3?.004:.009,"#d1c6b1")}l(t,f,.094,f*9)}for(let f=0;f<10;f++)x(t-.117,.76+f*.035,.235,.021)}else if(n===1){b(.01,1.51,a-.02,.008,"#887f6d"),b(.011,1.567,a-.022,.05,"#7e7869"),x(a-.824,1.34,.649,.04),s(a-.121,1.358,.012,"#312b26"),b(.151,1.283,.14,.139,"#8d877f",.017);for(let t=0;t<4;t++)b(.17,1.304+t*.023,.097,.017,["#bdaa79","#c67146","#824959","#4a7271"][t]);for(let t=0;t<19;t++)x(.15+.031*t,1.593,.016,.063)}else if(n===2){for(const t of[.047,a-.047]){b(t-.04,.008,.08,i-.016,"#262d35",.01);for(const f of[.064,i-.062,.24,i-.24])s(t,f,.022,z(t,f,.02)),x(t-.014,f-.004,.028,.008)}b(o,1.15,c,.153,"#151921",.017);for(let t=0;t<7;t++){const f=o+.03+t*.069;b(f-.005,1.202,.064,.079,"#070a0d",.007),b(f,1.206,.055,.065,"#34383b",.006),b(f,1.205,.054,.054,T(0,1.205,0,1.26,"#e4dccc",t?"#999a96":"#cc7a41",t?"#696966":"#99562d"),.006)}for(let t=0;t<4;t++)l(a-u-.075-t*.132,1.226,.043,t*.58-.55);b(.172,.029,.216,.029,"#929698");for(let t=0;t<11;t++)b(a-u-.037-t*.025,.034,.015,.024,t<2?"#b5744c":"#648378")}else if(n===3){b(0,0,a,i,T(0,0,a,i,"#3a797e","#8cc0bc","#3d7a84","#23505e"),E);for(let t=0;t<48;t++)b(.055+t*(a-.11)/48,.11,.008,i-.22,"#ffffff1f");b(.025,.021,a-.05,i-.054,T(0,0,0,i,"#d6efeb","#488586","#0e4346"),E-.012),b(.038,.029,a-.076,i-.078,T(0,0,0,i,"#b5caca","#719394","#495c65"),E-.018);for(const t of[.278,a-.278]){s(t,1.241,.091,"#b4c6c4"),s(t,1.24,.08,"#395660");for(let f=1;f<=4;f++)for(let r=0;r<f*6;r++)s(t+f*.016*Math.cos(r*1.0472/f),1.24+f*.016*Math.sin(r*1.0472/f),.006,"#0b272e")}x(a*.5-.24,1.239,.48,.014),s(a*.5+.31,1.244,.027,"#aad9d1")}else if(n===4){for(const t of[.018,a-.114])d(t,.049,.096,1.027,7,65);b(o,1.088,c,.015,"#58595c");for(let t=0;t<5;t++)b(a-u-.11-t*.084,1.139,.064,.022,"#363a40",.01);s(a*.5,1.151,.021,"#292d33")}else n===5?(b(0,1.032,a,.003,"#7c8188"),b(a*.5-.04,1.043,.08,.006,"#9498a0")):(b(.021,.021,a-.042,i-.042,"#aaa49b",E),b(.036,.036,a-.072,i-.072,"#403c40",E-.016),d(.115,1.165,a-.623,.128,44,6),l(a-.206,1.226,.064,.31),l(a-.377,1.226,.064,-.76));const w=(t,f)=>{const r=h.inset*t;b(o-r,k-r,c+2*r,1+2*r,f,g+r)},R=n===1?["#8a7c68","#efdfba"]:n===3?["#20484d","#8da5a7"]:n===4?["#202531","#63636a"]:["#10141a","#555962"];w(1.08,T(0,k,0,k+1,"#ffffff57","#0b131968")),w(1,T(0,k,0,k+1,...R)),w(.33,"#080c12"),w(.22,T(0,k,0,k+1,"#101015","#484c4c"));let M=m+71;const A=()=>(M=Math.imul(1664525,M)+1013904223>>>0)/4294967296;if(n!==5)for(let t=0;t<180;t++){const f=A()*a,r=t%3?A()*i:(t%2?.019:i-.02)+A()*.012;b(f,r,.001+A()*.013,.002+A()*.003,A()<.55?"#ffffff34":"#140e0b45")}}function ea(e,h,m,n){const o=document.createElement("canvas");o.width=512,o.height=384;const k=o.getContext("2d",{alpha:!1}),u=e.createTexture(),p=e.TEXTURE_2D_ARRAY;e.uniform1i(h("panels"),10),e.activeTexture(e.TEXTURE10),e.bindTexture(p,u),e.texStorage3D(p,10,e.RGBA8,o.width,o.height,27);const a=new Float32Array(108);for(const[i,[,,g,E]]of n.flat().entries()){if(!g)continue;const c=yn(i,g,E);$t(k,c,i),a.set([c.l,c.t,c.W,c.H],i*4),e.texSubImage3D(p,0,0,0,i,o.width,o.height,1,e.RGBA,e.UNSIGNED_BYTE,o)}e.uniform4fv(h("cases[0]"),a),e.texParameteri(p,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.generateMipmap(p),e.activeTexture(e.TEXTURE0),m.push(()=>e.deleteTexture(u))}function na(e,h,m){ea(e,h,m,Ge);const n=[],o=[],k=[];let u,p=0;function a(l,d,x,w=1){return n.push(...l,...d,x,p,w),n.length/9-1}function i(l,d){for(let x=0;x<l.length;x++){const w=(x+1)%l.length;u.push(l[w],l[x],d[x],l[w],d[x],d[w])}}function g(l,d){const{l:x,r:w,t:R,b:M,W:A,H:t,corner:f,deep:r,type:v,glass:y,inset:S}=yn(p,l,d),L=A*d/2,P=t*d/2,F=(w-x)*d*.5,B=(M-R)*d*.5,C=v===4||v===5,I=d*[.055,.041,.021,.048,0,0,.062][v],N=d*S,K=d*[.021,.032,.014,.043,.016,.006,.031][v],V=-.01*d;let ne;function X(G,W,Q,se,D,H,U){const q=[];function te(J,O,j,ee){const[fe,ge]=U(J,O,j,ee);q.push(a([J,O,fe],ge,H,y))}for(let J=0;J<4;J++){const O=J===0||J===3?1:-1,j=J<2?1:-1;for(let ee=0;ee<=6;ee++){const fe=(J+ee/6)*Math.PI*.5,ge=Math.cos(fe),Oe=Math.sin(fe);te(G+(Q-D)*O+D*ge,W+(se-D)*j+D*Oe,ge,Oe)}for(let ee=1;ee<10;ee++){const fe=1-ee*.2;J%2?te(G+Q*O,W+(se-D)*j*fe,O,0):te(G+(Q-D)*O*fe,W+se*j,0,j)}}if(ne)i(ne,q);else{const J=a([0,0,V],[0,0,-1],0,y);q.forEach((O,j)=>u.push(J,O,q[(j+1)%q.length]))}ne=q}function oe(G,W){const Q=4*I/(l*l),se=3.5*I/(d*d);return[V+Q*G*G+se*W*W,[2*Q*G,2*se*W,-1]]}for(let G=1;G<=6;G++){const W=C?1:G/6;if(X(0,0,l*W/2,d*W/2,y*d*W,0,oe),C)break}for(const[G,W,Q]of[[.18,1,.14],[.3,.82,-.94],[.84,.05,-.84],[1,0,0]]){const se=G*N;X(0,0,l/2+se,d/2+se,y*d+se,0,(D,H,U,q)=>{const te=C?.48*N:oe(D*l/(l+2*se),H*d/(d+2*se))[0]-V+.01*d;return[V+W*te,[Q*U,Q*q,-Math.sqrt(1-Q*Q)]]})}const Y=(G,W,Q,se,D)=>X(F,B,L*G-W,P*G-W,Math.max(.6,f*d*G-W),D,(H,U,q,te)=>[Q,[q*Math.sin(se),te*Math.sin(se),-Math.cos(se)]]);Y(1,K,V,0,0);for(let G=1;G<=5;G++){const W=G*Math.PI/10;Y(1,K*(1-Math.sin(W)),V+K*(1-Math.cos(W)),W,1)}const le=d*(C?r*.35:.115),de=d*r;Y(1,0,le,Math.PI*.5,1),Y(1,.008*d,le+.006*d,2.3,1),Y(1,.011*d,le+.015*d,Math.PI*.5,2);const ie=v===3?.64:C?.98:v===1?.965:.76;Y(1,.011*d,de*(C?.88:.52),Math.PI*.5,2),Y(.984,.011*d,de*(C?.94:.57),2,2),Y(ie,.011*d,de*.96,1.76,3),Y(ie,.031*d,de,2.35,3)}function E(l,d,x,w=24){let R;for(let M=0;M<=w;M++){const A=M/w,t=1-A,[f,r,v,y]=l,S=f.map((C,I)=>t**3*C+3*t*t*A*r[I]+3*A*A*t*v[I]+A**3*y[I]),L=t*t*(r[0]-f[0])+2*A*t*(v[0]-r[0])+A*A*(y[0]-v[0]),P=t*t*(r[1]-f[1])+2*A*t*(v[1]-r[1])+A*A*(y[1]-v[1]),F=Math.atan2(P,L),B=[];for(let C=0;C<7;C++){const I=C*2*Math.PI/7,N=[-Math.sin(F)*Math.cos(I),Math.cos(F)*Math.cos(I),Math.sin(I)];B.push(a(S.map((K,V)=>K+N[V]*d),N,x,t*t*(1+2*A)))}R&&i(R,B),R=B}}for(const[l,d]of Ge.entries())for(const[x,w]of d.entries()){p=l*9+x,u=it[l][x]?o:k;const[R,M,A,t]=w;if(!A)continue;if(g(A,t),p===ct){for(let L=0;L<5;L++){let P;for(let F=0;F<=34;F++){const B=[];for(let C=0;C<10;C++){const I=C*Math.PI/5;B.push(a([F/34,Math.cos(I),Math.sin(I)],[0,0,1],8+L))}P&&i(P,B),P=B}}continue}const f=R<793?1:-1,r=Math.min(A*.22,t*yn(p,A,t).deep*.57),v=A*.34,y=t*.39,S=Math.sin(p*23.1);for(const L of[-1,1]){const P=L*v,F=P+26*S+L*(x%3)*9;E([[P,-y,r],[P,-y-60,r],[F,-M*.83,r+7],[F,-M-530,r+12]],A<110?1.62:2.22,4,9)}if(x%3!==1&&A>=120){const L=Math.min(730-M,y+105+72*S*S),P=v*S;E([[-v,y,r],[-v*1.24+P,L,r+22],[v*1.3+P,L+37,r+12],[v,y,r]],3.1,5)}if(A>130&&(M>380||x===0||x===4)){const L=784-M+12*S,P=f*(76+71*Math.cos(p*2.17)),F=3.7+1.15*S,B=f*(106+53*S),C=18+8*Math.sin(p*1.1),I=[P,L,94],N=[P+f*(32+35*S),L+C,98];E([[-f*v*.65,y,r],[-f*v*.6,L-76,r+28],[P-f*178,L,90],I],F,6,30),E([I,[P+B*.85,L,94],[P+B*1.29,L+C,98],N],F,7),E([[f*v*.71,y,r],[f*v*.9,L-29,r+22],[P-f*(143-66*S),L+C,96],N],F,6,30)}}const c=e.createVertexArray(),b=e.createBuffer(),T=e.createBuffer();e.bindVertexArray(c),e.bindBuffer(e.ARRAY_BUFFER,b),e.bufferData(e.ARRAY_BUFFER,new Float32Array(n),e.STATIC_DRAW);for(let l=0;l<3;l++)e.enableVertexAttribArray(l),e.vertexAttribPointer(l,3,e.FLOAT,!1,36,l*12);e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,T);const s=o.concat(k);e.bufferData(e.ELEMENT_ARRAY_BUFFER,new Uint32Array(s),e.STATIC_DRAW),e.bindVertexArray(null),m.push(()=>{e.deleteVertexArray(c),e.deleteBuffer(T),e.deleteBuffer(b)});const z=new Float32Array(432);return(l,d,x,w,R,M=0)=>{e.uniform2fv(h("leads[0]"),w.cords),e.uniform1f(h("approach"),w.pull);for(let A=0;A<27;A++){const t=lt(Math.floor(A/9),A%9,l,d,x,M);if(R?.[A]){const[f,r,v,y,S]=R[A];t[12]=f,t[13]=r;for(let L=0;L<3;L++){const P=L===0?v/t[3]:L===1?y/t[7]:.03+.97*S;for(let F=0;F<3;F++){const B=L*4+F;t[B]=(t[B]*S+(1-S)*+(F===L))*P}}}z.set(t,16*A),z[16*A+15]=Wn[A]}e.uniformMatrix4fv(h("mounts[0]"),!1,z),e.uniform1i(h("drawingRig"),1),e.bindVertexArray(c),e.clear(e.DEPTH_BUFFER_BIT),e.enable(e.DEPTH_TEST),e.drawElements(e.TRIANGLES,M===1?o.length:s.length,e.UNSIGNED_INT,0),e.disable(e.DEPTH_TEST),e.bindVertexArray(null),e.uniform1i(h("drawingRig"),0)}}const ta=`#version 300 es
precision highp float;
precision highp int;
layout(location=0) in vec3 local;
layout(location=1) in vec3 direction;
layout(location=2) in vec3 attr;
uniform vec2 bounds,lens;
uniform vec4 quad,layoutCRT;
uniform bool drawingRig;
uniform mat4 mounts[27];
uniform vec2 leads[20];
uniform float approach;
uniform vec4 cases[27];
out vec2 frontUV;
flat out float curvature;
flat out int chassis;
uniform float clock,azimuth;
out vec2 rack;
out vec2 vPosition;
out vec3 P,N;
flat out vec2 sizeCRT;
flat out int part,slot;
void main(){
 if(!drawingRig){
   vec2 uv=vec2(float((gl_VertexID>>1)&1),float(gl_VertexID&1));
   vPosition=quad.xy+(uv-.5)*quad.zw;
   gl_Position=vec4((vPosition-lens)*2./bounds,0.,1.);
   return;
 }
 part=int(attr.x);slot=int(attr.y);
 mat4 basis=mounts[slot];
 sizeCRT=vec2(basis[0].w,basis[1].w);
 chassis=int(basis[3].w);
 curvature=attr.z;
 vec4 panel=cases[slot];
 frontUV=((local.xy+.5*sizeCRT)/sizeCRT.y+panel.xy)/panel.zw;
 if(part>=8){
   int j=(part-8)*4;
   vec2 a=leads[j],b=leads[j+1],c=leads[j+2],d=leads[j+3];
   float t=local.x,u=1.-t;
   vec2 at=u*u*u*a+3.*u*u*t*b+3.*u*t*t*c+t*t*t*d;
   vec2 tangent=normalize(u*u*(b-a)+2.*u*t*(c-b)+t*t*(d-c));
   vec2 perp=vec2(-tangent.y,tangent.x);
   float radius=mix(part<10?.00215:.00336,part<10?.0045:.0054,approach);
   radius*=1.+.36*(1.-smoothstep(.0,.08,t))*float(part!=11&&part!=12);
   N=vec3(perp.x,-perp.y,0.)*local.y+vec3(0.,0.,local.z);
   vPosition=at+perp*local.y*radius;
   rack=vec2(vPosition.x*layoutCRT.x,496.-(vPosition.y-layoutCRT.z)*layoutCRT.y);
   P=local;
   gl_Position=vec4((vPosition-lens)*2./bounds,.53+local.z*.006,1.);
   return;
 }
 mat3 R=mat3(basis);
 vec3 delta=R*local;
 if(part==4||part==6){
    float follow=attr.z;
    delta=mix(local,delta,follow);
    delta.x+=13.*sin(clock*.86+float(slot)*2.13-follow*1.3)*follow*(1.-follow);
 }
 if(part==7)delta=local;
 // Remounting a portrait set moves its socket, never the loop on the floor.
 if(part==6||part==7)delta.y+=basis[2].w*(part==7?1.:1.-attr.z);
 float perspective=part>=4?1.:1.+delta.z/1050.;
 vec3 q=basis[3].xyz+vec3(delta.xy/perspective,delta.z);
 // Cable trays run behind the sets, even at an oblique camera angle.
 if(part>=4)q.z=390.+float(slot)*.35+delta.z*.28;
 vPosition=vec2(q.x/layoutCRT.x,(496.-q.y)/layoutCRT.y+layoutCRT.z);
 gl_Position=vec4((vPosition-lens)*2./bounds,q.z/690.,1.)*perspective;
 float angle=azimuth-float(slot/9)*2.09439510;
 rack=q.xy+vec2(757.25922*atan(sin(angle),cos(angle)),0.);
 N=R*direction;
 P=local;
}
`;function aa(e,h){const m=document.createElement("video");m.playsInline=m.muted=m.loop=!0;const n=e.createTexture();e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,null);for(const c of[e.TEXTURE_MIN_FILTER,e.TEXTURE_MAG_FILTER])e.texParameteri(e.TEXTURE_2D,c,e.LINEAR);e.activeTexture(e.TEXTURE0);let o=!1,k=!1,u=!1,p=!1,a=!1;function i(){const c=k&&!document.hidden;u!==c&&(u=c,c?m.play().catch(b=>{b.name!=="AbortError"&&console.warn("OneAI poster fallback:",b.message)}):m.pause())}document.addEventListener("visibilitychange",i);let g;function E(){p=!0,g=m.requestVideoFrameCallback(E)}return h.push(()=>{document.removeEventListener("visibilitychange",i),g!=null&&m.cancelVideoFrameCallback(g),m.pause(),m.removeAttribute("src"),m.load(),e.deleteTexture(n)}),{suspend(){k=!1,i()},update(c,b){return c&&!o&&(o=!0,m.src=je("oneai.webm"),m.preload="auto",m.requestVideoFrameCallback&&E()),k=c&&b,i(),c?(k&&!m.seeking&&m.readyState>=2&&(p||!a||!m.requestVideoFrameCallback)&&(e.activeTexture(e.TEXTURE7),e.bindTexture(e.TEXTURE_2D,n),e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,m),e.activeTexture(e.TEXTURE0),a=!0,p=!1),a):(a&&m.readyState>=1&&(m.currentTime=0),a=!1,!1)}}}const oa=`uniform float objectScale;
// Keep the inscription legible. The room refracts through a spherical
// lens, with the shell and inner reflections turning under a drag.
// A thin-walled spherical lens. A weak positive meniscus keeps the city upright
// in the middle. Near grazing incidence a second image folds into the wall.
vec3 galleryRay(vec2 uv,vec2 splitUV){
 return vec3(textureLod(room,uv+splitUV,0.).r,textureLod(room,uv,0.).g,textureLod(room,uv-splitUV,0.).b);
}
vec4 oneAIGlass(vec2 pos, vec2 screen){
 vec2 p=pos/.239;
 float radius=length(p);
 float pixel=max(fwidth(radius),.0018);
 float cover=1.-ss(1.-pixel*.56,1.+pixel*.56,radius);
 if(cover<=0.)return vec4(0.);
 float rr=radius*radius;
 float z=sqrt(max(.00001,1.-rr));
 float spin=sin(rotation.x);
 vec3 n=normalize(vec3(p,-z));
 vec3 r=reflect(vec3(0.,0.,1.),n);
 vec2 travel=objectScale/bounds;
 vec2 center=(screen-lens-pos*objectScale)/bounds+.5;
 vec2 sway=vec2(.012*spin,.009*look.y);
 float face=.77-.151*rr-.40*pow(1.-z,2.);
 vec2 ray=center+travel*(pos*face+sway*(.82-.57*rr));
 vec2 prism=travel*p*(.00025+.00094*rr+.0015*pow(rr,6.));
 vec3 city=galleryRay(ray,prism);
 // The scene already includes the window, moving trains and the hanging sets.
 // Preserve blacks between these points of light and avoid a milky base coat.
 vec3 body=city*mix(vec3(.90,1.15,1.30),vec3(.91,.984,1.),sunlight);
 float inner=ss(.67,.965,radius);
 body*=1.-.49*inner;
 vec3 back=galleryRay(center-travel*(p*(.24+.30*z)-sway),-prism*1.3);
 float wall=ss(.60,.93,radius)*(1.-ss(.96,1.,radius));
 body+=back*vec3(.49,.77,.98)*wall;
 // Catch highlights in the outside surface, including the reflection of the skyline.
 vec2 reflected=center+travel*(r.xy*vec2(.41,.34)+vec2(.032*spin,.052));
 vec3 roomBounce=textureLod(room,reflected,0.).rgb;
 float fresnel=.028+.972*pow(1.-z,4.);
 vec3 c=body+roomBounce*(.09+.75*fresnel+.22*inner);
 vec2 st=rot(p,-.055*spin)*vec2(.4625,-.4625)+.5;
 st.x-=.029*spin*z*z;
 vec4 film=orbLayer(st);
 // The moving inscription is carried by the source matte, independently
 // of its opal outer wall. Keep its changing silhouette and glossy colour.
 float core=1.-ss(.62,.83,radius);
 float symbol=ss(.145,.78,film.a)*core*(1.-ss(.222,.32,abs(p.y)));
 // Two separate luminous panels. Their reflected arcs move with the lens.
 float blue=max(0.,film.b-film.r);
 float az=p.x-.12*p.y+.043*spin;
 float leftArc=soft((p.y-.164-.07*spin)*1.46)*ss(.29,.81,-az);
 float rightArc=soft((p.y+.025+.08*spin)*1.62)*ss(.24,.82,az);
 float thinWall=ss(.51,.95,radius);
 float outer=soft((radius-.947-.013*p.y)*23.);
 float innerEdge=soft((radius-.835-.025*r.y)*24.);
 float sideLight=.21*thinWall+.56*outer+.115*innerEdge;
 float splitRight=ss(-.32,.33,az);
 vec3 caustic=mix(oneBlue,oneCyan,splitRight);
 vec3 shellLight=leftArc*oneBlue+rightArc*oneCyan;
 c*=1.-(.39*leftArc+.37*rightArc)*thinWall;
 c+=shellLight*sideLight;
 c+=vec3(.06,.11,.14)*(leftArc+rightArc)*outer*outer;
 // Above the mobile plinth, reflect the upper row of windows on the inside curve.
 float portrait=ss(1.16,1.83,bounds.y);
 vec3 farRoom=textureLod(room,vec2(.5+.36*r.x,.78+.144*r.y),0.).rgb;
 c+=farRoom*portrait*ss(.16,.72,p.y)*.46;
 float cyan=max(0.,film.g-film.r);
 c+=oneBlue*blue*(.055+.29*rr)*(.32+film.a);
 c+=oneCyan*cyan*rr*film.a*.36;
 c+=vec3(.18,.32,.50)*film.a*core*.19;
 vec3 printLight=film.rgb*1.06+body*.23;
 // Preserve the centre pearl and the changing white lettering. Intensify
 // only the saturated portions of the source movie during the dot sequence.
 float chroma=ss(.065,.24,film.b-film.r);
 float dots=1.-ss(.415,.52,abs(p.x));
 float outerDot=dots*ss(.10,.18,abs(p.x));
 vec3 enamel=mix(oneBlue,oneCyan,ss(-.10,.10,p.x));
 float glint=ss(.28,.85,film.r);
 vec3 bead=mix(enamel*(.77+.27*film.b),vec3(1.),glint);
 printLight=mix(printLight,bead,outerDot*chroma*.92);
 c=mix(c,printLight,symbol);
 // Rectangular window at the left and warm apartment lights at the right.
 float glancing=ss(.46,.98,radius);
 float cold=diffuseKey(n);
 float strip=soft((r.x+.89-.18*r.y)*14.)*soft((r.y-.065)*1.75)*ss(-.37,.19,r.z);
 float farWindow=soft((r.x-.865+.19*r.y)*25.)*soft((r.y+.14)*2.4)*ss(-.29,.38,r.z);
 float crown=soft((r.y-.68+.19*r.x)*16.)*ss(.11,.62,r.z);
 float skirting=soft((r.y+.53-.19*r.x)*22.)*ss(.36,.72,r.z);
 c+=skylight*(pane(r,.012)*.66+.07*pane(r,.155));
 c+=mix(oneBlue,vec3(.45,.76,1.),.37)*.69*strip+vec3(.58,.83,1.)*.17*crown+mix(oneCyan,vec3(1.),.47)*.58*farWindow;
 c+=mix(caustic,vec3(.87,.98,1.),.38)*skirting*(.21+.42*soft((p.x-.16)*6.));
 c+=oneCyan*.29*amber(r)+tungsten*.073*amber(r)*ss(.15,.57,-p.y);
 c+=crtLight*.19*rr*max(0.,dot(p,normalize(crtOrigin+vec2(.0001))));
 c+=passingLight()*.41*rr*pow(max(0.,dot(n,passingDirection())),8.);
 c+=sunlight*solar*(.21*glancing*cold+.14*pane(r,.08));
 // Sub-pixel line at the glass-air boundary. Intensity changes along the arc.
 float edge=soft((radius-.994)/max(.0038,pixel*.85));
 float rimPower=.09+.64*cold+.29*soft((p.y+.38)*4.)+.41*soft((p.x-.16)*5.)*ss(.65,.96,-p.y);
 c+=mix(vec3(.30,.64,.96),vec3(.92,.98,1.),cold)*rimPower*(edge+fresnel*.9);
 c+=oneBlue*glancing*soft((p.x+.89)*6.)*.22;
 vec3 boundary=mix(caustic,vec3(.74,.95,1.),.34);
 c+=boundary*edge*(.15+.48*rightArc+.27*leftArc);
 return vec4(expose(c),cover);
}
`;function sa(e,h,m,n,o){const k=`#version 300 es
precision highp float;precision highp int;uniform float clock;
`,u=k+n+o+`
 uniform vec2 bounds,lens;
 uniform vec2 heading;
 uniform float pixels,contrast;
 out vec4 tint;
 out float focus;
 void main(){
   float id=float(gl_VertexID);
   vec2 seed=vec2(mod(id,47.),floor(id/47.));
   float a=hash(seed+.61),b=hash(seed+5.177),c=hash(seed+19.87),d=hash(seed+72.32);
   float t=clock*(.17+.23*d)+a*51.;
   float r=2.95+6.3*sqrt(b);
   float theta=a*TAU+.043*sin(t*.62)+clock*(.0016+.0051*c);
   vec2 p=vec2(sin(theta),cos(theta))*r;
   float z=10.51+dot(p,heading.yx);
   float x=dot(p,vec2(heading.x,-heading.y));
   float y=.19+c*5.38+.19*cos(t)+.12*sin(.52*t+8.*b);
   vec2 uv=vec2(x,y-2.)/(.612*z);
   gl_Position=vec4((uv-lens)*2./bounds,0.,1.);
   float strength=soft(sunCoord(uv)*5.3);
   float nearness=1.-ss(2.,8.,z);
   float size=1.+2.45*pow(d,3.)+nearness*(1.4+6.7*hash(seed+33.));
   gl_PointSize=clamp(size*pixels/780.,1.5,18.);
   float air=ss(.16,.43,length(uv*vec2(1.,.84)));
   float pop=pow(.5+.5*sin(3.*t+17.*c),6.);
   float window=soft((uv.x+.28*sin(.59*clock)-.14*uv.y)*4.6);
   float lit=(.084+.375*strength+.36*strength*pop+.29*window)*(.35+.65*d)*(.17+.83*air);
   lit*=ss(.28,1.25,y)*ss(2.,4.8,z)*(1.-ss(11.,17.,z))*(1.-.84*contrast);
   focus=nearness;
   tint=vec4(mix(sky,daylightTint(),strength),lit);
 }`,p=k+`in vec4 tint;in float focus;out vec4 frag;
 void main(){
   vec2 p=gl_PointCoord*2.-1.;float rr=dot(p,p);
   float glow=exp(-rr*mix(3.4,1.74,focus))*(1.-smoothstep(.32,1.,rr));
   frag=vec4(tint.rgb*tint.a*glow,0.);
 }`,a=e.createProgram();if(e.attachShader(a,h(u,e.VERTEX_SHADER)),e.attachShader(a,h(p,e.FRAGMENT_SHADER)),e.linkProgram(a),!e.getProgramParameter(a,e.LINK_STATUS))throw Error(e.getProgramInfoLog(a));m.push(()=>e.deleteProgram(a));const i={},g=E=>i[E]??=e.getUniformLocation(a,E);return(E,c,b,T,s,z)=>{e.useProgram(a),e.uniform2fv(g("bounds"),E),e.uniform2fv(g("lens"),c),e.uniform2f(g("heading"),Math.cos(T),Math.sin(T)),e.uniform4fv(g("sun"),s),e.uniform1f(g("clock"),b),e.uniform1f(g("pixels"),e.drawingBufferHeight/E[1]),e.uniform1f(g("contrast"),z),e.drawArrays(e.POINTS,0,1360)}}const jn=`uniform vec4 sun;
uniform vec3 crtLight;
uniform vec2 crtOrigin;
uniform vec3 look;
vec3 daylightTint(){
 return mix(vec3(.54,.735,1.),vec3(1.,.785,.516),sun.z);
}
// Room reflections use the centroid of each broad ceiling opening.
float sunCoord(vec2 uv){
 return uv.x-sun.x+sun.y*(uv.y-.357);
}
float skylightRight(vec2 uv){
 float tilt=.51+.058*sin(.138*clock+2.1);
 return uv.x-(sun.x+1.01)-tilt*(uv.y-.357);
}
float rightGain(){
 return .46+.20*sin(.172*clock-.93)+.094*sin(.39*clock-1.18);
}
float apertureLight(float v,float blur){
 return .64*soft(v/(.097+blur))+.29*soft((v+.029)/(.235+blur));
}
// A hidden cove illuminates the dome first. The ceiling bounce and
// the lower, wider return have different footprints, with no cone edge.
vec3 ceilingBounce(vec2 uv,float z){
 float a=uv.x-sun.x,b=a-1.01;
 float cloud=noiseAt(vec2(uv.x*4.2+clock*.042,z*5.1-clock*.031))-.5;
 float left=a+.064*cloud+.015*sin(clock*.181);
 float right=b+.044*cloud-.019*cos(clock*.15);
 float nearL=soft((left+.044)/.158);
 float nearR=soft((right-.031)/.192);
 float wideL=soft((left-.045)/.316);
 float wideR=soft((right+.067)/.342);
 float lip=z-.021+.009*cloud;
 float upper=soft((lip-.018)/(.053+.033*wideL));
 float lower=soft((lip+.113)/.183);
 vec3 pearl=mix(daylightTint(),vec3(.75,.826,1.),.46);
 vec3 c=pearl*sun.w*(nearL*.32*upper+wideL*.136*lower);
 c+=sky*rightGain()*(nearR*.24*upper+wideR*.176*lower);
 // Reflected pools on the wall dissolve into one another below the cornice.
 vec2 l=vec2((left-.115-.087*(sun.y-.61))/.24,(z+.165)/.214);
 vec2 r=vec2((right+.12)/.257,(z+.14)/.209);
 c+=pearl*sun.w*.15*exp(-dot(l,l))+sky*rightGain()*.16*exp(-dot(r,r));
 // Indirect light is slightly occluded under the rolled ceiling edge.
 float shade=1.-.17*soft((z+.030)/.018);
 return c*(shade+.102*cloud);
}
`,ra=`// The Blender plate uses a frontal camera. Its painted rim must not turn
// into a band in the middle of the sphere. Light all six parts in view space,
// with grain anchored in model space; read the plate only for local details.
vec3 agentFinish(vec3 p,vec3 n,vec3 r,vec2 uv,int kind){
 float facing=sat(abs(n.z));
 float rim=pow(1.-facing,2.2);
 float visorPower=ss(.749,.855,assembly);
 float power=ss(.875,.975,assembly);
 vec3 shell=graphiteBase(n,rim);
 // Blend three grain projections continuously, including across the equator.
 vec3 w=abs(normalize(p));
 vec3 t=p*1350.;
 float grain=dot(w*w,vec3(noiseAt(t.yz),noiseAt(t.xz),noiseAt(t.xy)))-.5;
 vec3 weave=vec3(noiseAt(t.yz*vec2(.35,.032)),noiseAt(t.xz*vec2(.032,.35)),noiseAt(t.xy*vec2(.35,.032)));
 float fibre=dot(w*w,weave)-.5;
 shell+=(.046*grain+.021*fibre)*(.36+.99*ss(.02,.26,shell.b));
 shell+=vec3(.021,.042,.061)*soft((n.y-.55+.22*n.x)*5.)*ss(.1,.91,-n.x);
 shell+=vec3(.024,.045,.053)*soft((n.y+.68-.19*n.x)*6.)*ss(-.67,.63,n.x);
 // The underside catches reflected graphite while the body is grounded.
 float contact=1.-ss(.30,.55,assembly);
 shell*=1.-.55*contact*ss(.63,.99,-n.y);
 shell+=vec3(.012,.079,.077)*contact*soft((n.y+.84)*10.);
 vec3 c=shell;
 vec3 teal=vec3(.035,.78,.73);
 vec3 blue=vec3(.32,.44,.61);
 float right=ss(.05,.94,n.x);
 float left=ss(.28,.97,-n.x);
 c+=rim*(teal*right*(.24+.36*visorPower)+blue*left*.19);
 c+=teal*.074*right*soft((n.y-.08)*1.76)*ss(.37,1.,n.x);
 c+=passingLight()*(.18*rim+.20*pow(sat(dot(r,passingDirection())),16.));
 c+=crtLight*(.018+.10*rim)*sat(dot(n,normalize(vec3(crtOrigin,.29))));
 // The front and back share projected UVs. Only the front has markings.
 if(kind!=9){
   // Visor and badge coordinates belong to the original Blender projection.
   // The same UVs must work on the downsampled WebP used by the web build.
   vec2 px=uv*vec2(1440.,620.);
   vec3 ink=texture(photo,uv).rgb;
   vec2 q=px-vec2(710.,389.);
   q.y+=.000215*q.x*q.x;
   float visor=1.-ss(-3.,5.,box2(q,vec2(206.,47.))-6.);
   vec2 logo=px-vec2(718.,238.);
   float mark=1.-ss(59.,137.,length(logo*vec2(1.13,1.)));
   float halo=soft(length(logo*vec2(.009,.010)));
   c+=vec3(.004,.16,.154)*halo*power*ss(.0,.56,-p.z/.232);
   float flash=ss(.90,.96,assembly)*(1.-ss(.96,1.,assembly));
   float glyph=ss(.33,.57,ink.g-ink.r);
   vec3 badge=mix(c,ink+c*.26,power)+teal*flash*.43*glyph;
   c=mix(c,badge,mark);
   float sweep=ss(.742,.866,assembly);
   float awake=ss(-23.,23.,sweep*275.-25.-abs(q.x));
   float start=soft((q.y-49.)*.23)*awake*(1.-ss(.85,.925,assembly));
   vec3 glass=ink*(.27+.76*awake)+.022*env(r)+.045*c+teal*.50*start;
   glass+=skylight*.14*soft((q.y+43.+.031*q.x)*.28)*soft((q.x+113.)*.009);
   glass+=tungsten*.10*soft((q.x-180.)*.16)*soft(q.y*.018);
   glass*=1.-.79*ss(201.,214.,q.x);
   c=mix(c,glass,visor);
 }
 return c;
}
`,ia=["LowerShell","RearShell","LeftShell","RightShell","Crown","FrontPanel"];function ca(e){const h=[],m=[],n=[],o=[...e.matchAll(/vec2\(([-.\d]+),([-.\d]+)\)/g)].slice(0,7).map(([,p,a])=>[Number(p)*1.038,Number(a)*1.038]);function k(p,a,i){const g=a.map((T,s)=>T-p[s]),E=i.map((T,s)=>T-p[s]),c=[g[1]*E[2]-g[2]*E[1],g[2]*E[0]-g[0]*E[2],g[0]*E[1]-g[1]*E[0]],b=Math.hypot(...c);for(const[T,s,z]of[p,a,i])m.push(n.length),n.push(0),h.push(T,s,z,...c.map(l=>l/b),s-.326*T+.052,T,s,1)}const u=(p,a)=>[...o[p],a*.212];for(const[p,a,i]of[[0,1,2],[0,2,5],[2,3,4],[2,4,5],[0,5,6]])k(u(p,-1),u(a,-1),u(i,-1)),k(u(i,1),u(a,1),u(p,1));for(let p=0;p<7;p++){const a=(p+1)%7;k(u(p,1),u(a,1),u(p,-1)),k(u(p,-1),u(a,1),u(a,-1))}return{vertices:new Float32Array(h),indices:new Uint32Array(m),joints:new Uint8Array(n)}}function Gn(e){const h=[1/0,1/0,1/0],m=[-1/0,-1/0,-1/0];for(const n of e)for(let o=0;o<3;o++)h[o]=Math.min(h[o],n[o]),m[o]=Math.max(m[o],n[o]);return{pivot:h.map((n,o)=>(n+m[o])*.5),extent:m.map((n,o)=>n-h[o])}}function la(e,h){const{vertices:m,indices:n,joints:o,reverse:k}=e,u=[],p=[],a=[],i=[],g=[];let E=h+153;const c=()=>(E=Math.imul(E,1664525)+1013904223>>>0)/4294967296,b=Array.from(o,(w,R)=>m.subarray(R*10,R*10+10)),T=new Map;for(let w=0;w<b.length;w++)T.has(o[w])||T.set(o[w],[]),T.get(o[w]).push(b[w]);const s=new Map([...T].map(([w,R])=>[w,Gn(R).pivot])),z=new Map,l=new Int32Array(b.length).fill(-1);function d(w,R,M,A,t=[0,0,0,0]){return u.push(...w),a.push(R),g.push(...M,A),i.push(...t),a.length-1}for(let w=0;w<n.length;w+=3){const R=n[w],M=o[R];if(m[10*R+9]===1)z.has(M)||z.set(M,[]),z.get(M).push([b[R],b[n[w+1]],b[n[w+2]]]);else for(let A=w;A<w+3;A++){const t=n[A];l[t]<0&&(l[t]=d(b[t],M,s.get(M),(M*.618+.41)%1,k.subarray(4*t,4*t+4))),p.push(l[t])}}function x(w,R,M,A=!1){if(!w.length)return;const t=w.flat(),{pivot:f,extent:r}=Gn(t);if(M===0){const B=c();for(const C of w){const I=a.length;for(const N of C)d(N,R,f,B);for(let N=2;N<C.length;N++)p.push(I,I+N-1,I+N)}return}const v=r[0]>r[1]?0:1,y=[c()-.5,c()-.5,(c()-.5)*.4];y[v]=1;const S=(c()-.5)*r[v]*.28,L=B=>A?B[6]:y[0]*(B[0]-f[0])+y[1]*(B[1]-f[1])+y[2]*(B[2]-f[2])-S,P=[[],[]],F=[];for(const B of w){const C=[[],[]],I=[];let N=B.at(-1),K=L(N);for(const V of B){const ne=L(V);if(K<0!=ne<0){const X=K/(K-ne),oe=N.map((Y,le)=>Y+(V[le]-Y)*X);for(const Y of C)Y.push(oe);I.push(oe)}C[+(ne>=0)].push(V),N=V,K=ne}I.length===2&&F.push(I),C.forEach((V,ne)=>{V.length>2&&P[ne].push(V)})}if(F.length){const B=F[0][0].map((C,I)=>F.reduce((N,[K,V])=>N+K[I]+V[I],0)/(2*F.length));for(let C=0;C<2;C++){const I=A?[-.32,1,0]:y,N=K=>[...K.slice(0,3),...I.map(V=>(C?-1:1)*V/Math.hypot(...I)),...K.slice(6,9),11];for(const[K,V]of F)P[C].push([N(K),N(V),N(B)])}}for(const B of P)x(B,R,M-1)}for(const[w,R]of z)x(R,w,h===0?6:h===1?4:3,!0);return{vertices:new Float32Array(u),indices:new Uint32Array(p),joints:new Uint8Array(a),reverse:new Float32Array(i),centres:new Float32Array(g)}}const gn=`// Generated by assets-source/sculta/compile.mjs. XY profile from cursor.glb
const vec2 cutProfile[7]=vec2[7](vec2(-0.93000,1.53000),vec2(1.18000,-0.04500),vec2(0.35000,-0.08000),vec2(0.96400,-1.11800),vec2(0.37000,-1.41200),vec2(-0.28000,-0.36500),vec2(-0.93000,-1.03000));
const float coreZ=0.15600;
const vec2 footprint=vec2(1.91000,1.72000);
const vec2 pedestal=vec2(1.56200,1.29400);
const float paneGauge=0.03200;
const float capGauge=0.03800;
const float caseTop=4.23000;
const float caseBottom=0.02000;
const float tableTop=0.37700;
const float plateLow=0.31400;
const float baseTop=0.29600;
const float footTop=0.08400;
`,fa=`// All vertices on a piece carry the same pivot. Motion is evaluated in
// camera space after the existing pose, including a hand-rotated exit.
layout(location=5) in vec4 centerSeed;
uniform float assembly,azimuth;
uniform bool returning,assembling;
uniform int indexId;
out float locked;
vec3 tumble(vec3 v,vec3 a){
 v.yz=rot(v.yz,a.x);v.xz=rot(v.xz,a.y);v.xy=rot(v.xy,a.z);
 return v;
}
vec3 cursorView(vec3 p){
 p-=localToCamera(cursorAxis,rotation);
 p*=cursorUnit;
 float depth=1.+.612*objectScale*p.z;
 return vec3((p.xy-.612*anchor*p.z)/depth,p.z/depth);
}
void assemble(inout vec3 point,inout vec3 n){
 float seed=centerSeed.w;
 int joint=int(partId+.5);
 bool arrow=indexId==0;
 vec3 pivot=localToCamera((joints[joint]*vec4(centerSeed.xyz,1.)).xyz,rotation);
 if(arrow){point=cursorView(point);pivot=cursorView(pivot);}
 vec3 delta=point-pivot;
 float h=sat(.49+1.94*centerSeed.y*(arrow?.16:1.));
 float delay=max(0.,.49*h+.137*seed-.092);
 float span=.42+.092*seed;
 if(!arrow&&joint>=15){
   delay=joint==15?.315:.451;span=.48;
 }else if(indexId==5&&joint>=12){
   delay=.39+.055*(partId-12.);span=.45;
 }else if(indexId==1){
   delay=.095*mod(partId,5.)+.11*h+.066*seed;span=.43;
 }
 float u=sat((assembly-delay)/min(span,.973-delay));
 // On release gravity speeds up the descent. On arrival ease into the joint.
 float f=returning?1.-sq(1.-u):ss(0.,1.,u);
 float arch=sin(3.14159265*f);
 locked=f;
 vec2 bed=rot(vec2(.175,.098)*sqrt(fract(seed*47.73+.37))*vec2(cos(seed*91.),sin(seed*91.)),azimuth);
 vec3 foot=vec3(vec2(bed.x,-.293)/(1.+.612*bed.y),bed.y);
 vec3 target=vec3(anchor,0.)+objectScale*pivot;
 vec3 path=mix(foot,target,f);
 vec3 angles=vec3(4.8*(seed-.5),3.6*seed+.61,2.4*(fract(seed*91.)-.5))*(1.-f);
 float size=.37*ss(0.,.20,f)+.63*ss(.38,.98,f);
 float arc=.262*(seed-.5)+.061*sin(25.*seed+f*2.);
 path.x+=arch*arc;
 path.y+=arch*(.015+.054*fract(seed*17.2))*ss(.03,.24,target.y-foot.y);
 path.z-=arch*.088;
 if(!arrow&&joint>=15)angles.y+=3.7*(1.-f);
 if(indexId==5&&joint==12)angles*=.21;
 if(!returning)path.y+=.008*sin(6.2831853*u)*arch;
 n=tumble(n,angles);
 point=path+tumble(delta,angles)*objectScale*size;
 if(f<.0001)point=vec3(-4.);
}
`,da=`layout(location=4) in float partId;
uniform mat4 joints[17];
void posePart(inout vec3 position,inout vec3 normal,out vec3 effect){
 mat4 m=joints[int(partId+.5)];
 position=(m*vec4(position,1.)).xyz;
 normal=transpose(inverse(mat3(m)))*normal;
 effect=vec3(m[0].w,m[1].w,m[2].w);
}
`;function va(e,h){const m=new DataView(e);if(m.getUint32(0,!0)!==1179937895)throw Error("Invalid Sculta GLB");const n=m.getUint32(12,!0),o=28+n,k=JSON.parse(new TextDecoder().decode(new Uint8Array(e,20,n)));function u(T){const s=k.accessors[T],z=k.bufferViews[s.bufferView],l={5126:Float32Array,5123:Uint16Array,5125:Uint32Array}[s.componentType];return new l(e,o+(z.byteOffset||0)+(s.byteOffset||0),s.count*(s.type==="VEC3"?3:s.type==="VEC2"?2:1))}const p=3.13,a=.594/p,i=[],g=[],E=[],c=new Map;for(const T of k.nodes){let f=function(r,v,y){const S=2*(d*y-x*v),L=2*(x*r-l*y),P=2*(l*v-d*r);return[r+w*S+d*P-x*L,v+w*L+x*S-l*P,y+w*P+l*L-d*S]};if(h===1&&/^(Core|Point|Price)/.test(T.name))continue;const s=h===7,z=s?ia.indexOf(T.name):ft(T.name),[l,d,x,w]=T.rotation||[0,0,0,1],[R,M,A]=T.translation||[0,0,0],t=T.scale?.[0]??1;for(const r of k.meshes[T.mesh].primitives){let V=function(X,oe,Y){if(!B)return F;if(h===1){const ie=(X-N[0]-R)/(K[0]-N[0]),G=(oe+K[2]+A)/(K[2]-N[2]);return[G-.31*ie-[.56,.42,.61,.48,.65][C]+.155,ie,G]}const de=T.name.startsWith("Dash")?.497+.32*X+.026*C:-.457-.4*X+.062*C;return[oe-de,X+.31*Y,oe+.16*Y]};const v=u(r.attributes.POSITION),y=u(r.attributes.NORMAL),S=s?null:k.materials[r.material],L=u(r.indices),P=s?u(r.attributes.TEXCOORD_0):null,F=s?null:S.pbrMetallicRoughness.baseColorFactor.slice(0,3).map(X=>Math.sqrt(X)),B=/^(Dash|Sweep|Candle)/.test(T.name),C=Number(T.name.slice(-1)),I=s?T.name==="RearShell"?9:T.name==="FrontPanel"?10:8:B?1:/^(Hi|Lo|Orbit$|Orb0|btcMark|btcRim|btcBand|btcEtch)/.test(T.name)?6:/^(Orb1|usdt(Stem|Top|Orbit|Rim|Band|Etch)|eth(Rim|Etch|Band))/.test(T.name)?5:T.name.startsWith("btc")?2:T.name.startsWith("ethFacet")?7:T.name.startsWith("eth")?3:4,{min:N,max:K}=k.accessors[r.attributes.POSITION],ne=g.length/10;c.set(T.name,{first:ne,count:v.length/3,mesh:T.mesh});for(let X=0;X<v.length;X+=3){if(s){const W=.07877758913412565,Q=X/3*2;i.push(z),g.push(W*v[X],W*v[X+1],-W*v[X+2],y[X],y[X+1],-y[X+2],P[Q],P[Q+1],0,I);continue}const[oe,Y,le]=f(v[X],v[X+1],v[X+2]),[de,ie,G]=f(y[X],y[X+1],y[X+2]);i.push(z),g.push((oe*t+R)*a,-(le*t+A)*a,((h===5?.31:.15)-Y*t-M)*a,de,-G,-ie,...V(oe*t+R,-le*t-A,Y*t+M),I)}for(let X=0;X<L.length;X+=3){const oe=ne+L[X],Y=ne+L[X+1],le=ne+L[X+2];E.push(oe,Y,le)}}}const b=new Float32Array(g.length/10*4);for(const[T,s]of c){if(!T.endsWith("Back"))continue;const z=c.get(T.slice(0,-4));if(!z||z.mesh!==s.mesh||z.count!==s.count)throw Error("Unmatched coin die "+T);for(let l=0;l<s.count;l++){const d=(z.first+l)*10;b[(z.first+l)*4+3]=-1,b.set([g[d],g[d+1],g[d+2],1],(s.first+l)*4)}}return{vertices:new Float32Array(g),indices:new Uint32Array(E),reverse:b,joints:new Uint8Array(i)}}const Kn=`// Camera rays go to local space. Samples take the exact inverse path.
// An exhibit's local vertical (0,1,0) is unaffected by its turn.
// Area centroid of the seven-vertex outline, in its native units.
// Preserve the source coordinates for the stone grain and quartz seam.
const float cursorUnit=.99/(.612*10.12);
const vec3 cursorAxis=vec3(-.12112527,.00066513,0.);
vec3 cameraToLocal(vec3 p,vec2 angles) {
  p.yz=rot(p.yz,angles.y);
  p.xz=rot(p.xz,angles.x);
  return p;
}
vec3 localToCamera(vec3 p,vec2 angles) {
  p.xz=rot(p.xz,-angles.x);
  p.yz=rot(p.yz,-angles.y);
  return p;
}
`,ha=window.ART["coinw/Orbit"],pa=window.ART["coinw/Market"],ua=window.ART["botchain/Agent"],Tn=`#version 300 es
precision highp float;precision highp int;
`,ma=Tn+Ue+Kn+da+`
layout(location=0) in vec3 pos;
layout(location=1) in vec3 norm;
layout(location=2) in vec4 pigmentType;
layout(location=3) in vec4 frontDie;
uniform vec2 rotation,bounds,lens;
uniform float objectScale;
uniform vec2 anchor;
uniform bool baking;
out vec3 local,viewPos,normal,effect;
out vec4 paint,stamp;
`+fa+`
void main(){
 locked=1.;
 local=pos;
 vec3 moving=pos,n=norm;
 effect=vec3(0.);
 if(!baking)posePart(moving,n,effect);
 viewPos=localToCamera(moving,rotation);
 normal=localToCamera(n,rotation);
 paint=pigmentType;
 stamp=frontDie;
 vec3 at=vec3(viewPos.xy*objectScale+anchor,viewPos.z);
 if(assembling){at=viewPos;assemble(at,normal);}
 vec2 screen=(at.xy-lens)*2./bounds;
 gl_Position=baking ? vec4(pos.x*2./.594,-pos.y*2./.594,pos.z,1.) : vec4(screen,at.z,1.);
}`,xa=Tn+Ue+wn+mn+Hn+kn+xn+`
in vec3 local,viewPos,normal,effect;
in vec4 paint,stamp;
uniform float assembly;
uniform sampler2D slate;
in float locked;
uniform vec3 crtLight;
uniform vec2 crtOrigin;
uniform int indexId;
uniform vec2 rotation;
uniform sampler2D photo,depthMap,room;
out vec4 frag;
`+ra+`
void main(){
 float coverage=1.;
 bool cut=paint.w>10.5;
 if(cut&&locked>.997)discard;
 vec3 n=normalize(normal);
 vec3 r=reflect(vec3(0.,0.,1.),n);
 vec3 spec=env(r);
 float band=viewPos.x*2.8-viewPos.y*1.24+.15*sin(5.*local.y)+.29*r.x;
 float gloss=.35*soft((band-.173)*26.)+.20*soft((band-.26)*8.)+.13*soft((band+.42)*5.);
 float occlusion=1.-.26*soft((band+.12)*6.)-.25*soft((band-.52)*10.);
 float facing=abs(n.z),edge=pow(1.-facing,3.);
 float key=.24+.62*diffuseKey(n)+.15*facing;
 float fall=ss(-.145,.25,dot(viewPos.xy,windowKey.xy));
 vec3 catchlight=windowSpec(r,.09);
 float softBox=soft((r.x+.54)*6.)+soft((r.y-.42)*8.)*.68;
 int kind=int(paint.w+.5);
 vec3 c;
 if(indexId==0){
   float grain=rockMap(local,slate);
   float seam=paint.x+.105*(fBm(local.xy*vec2(7.,18.))-.5);
   vec4 layer=texture(mineral,.5+vec2(local.x,-local.y)/3.32);
   vec3 rock=sky*(.12+1.26*grain*grain)*(.52+.94*key);
   vec3 basalt=mineralSkin(rock,local,n,r,grain,edge,facing,paint.x,seam,0.,.2,light,layer)*vec3(.46,.63,.62);
   vec3 refraction=texture(room,(gl_FragCoord.xy+34.*n.xy)/vec2(textureSize(room,0))).rgb;
   vec3 glass=refraction*vec3(.44,.68,.80)+spec*(.16+.21*edge)+vec3(.01,.13,.25)+sky*(.32*gloss+.28*edge);
   c=chilledQuartz(local,seam,glass,basalt,light,soft(seam*12.));
   float flash=soft((assembly-.914)*29.)*soft(seam*16.);
   c+=vec3(.42,.97,1.)*flash;
   frag=vec4(expose(c*(.68+.35*key+.18*fall)+.28*catchlight),1.);return;
 }
 if(indexId==7){
   frag=vec4(agentFinish(local,n,r,paint.xy,kind),coverage);
   return;
 }
 if(kind==1||cut){
   // The same local seam is visible all the way around a candle or logo slab.
   vec2 q=paint.yz+vec2(.59,-1.73)*local.z;
   vec2 st=(gl_FragCoord.xy+41.*n.xy)/vec2(textureSize(room,0));
   c=coinSlab(q,cut?(paint.x<0.?-.6:.6):paint.x+effect.x,0.,spec,r,band,gloss,occlusion,facing,edge,key,texture(room,st).rgb);
 }else{
   vec3 base=kind==2?vec3(.79,.522,.238):kind==3?vec3(.255,.394,.566):
             kind==4?vec3(.045,.447,.354):kind==5?vec3(.81,.865,.99):
             kind==6?vec3(1.,.814,.546):paint.rgb*.86;
   float finish=(kind==5||kind==6)?.48:.235;
   float grain=hash(floor((local.xy+local.z*vec2(.27,.94))*2104.));
   c=base*(key*(.67+.34*occlusion)+finish*spec+.047*(grain-.5))
        +mix(base,light,.47)*(.19*softBox+gloss*.65+edge*.21);
 }
 // Project the supplied Cycles beauty pass only onto surfaces visible from
 // its own orthographic camera. Disoccluded surfaces use the live material.
 // Reuse the obverse sunburst and minute track, retaining live reflections.
 vec3 source=stamp.w>.5?stamp.xyz:local;
 vec2 uv=source.xy*vec2(1.,-1.)/.594+.5;
 vec2 px=vec2(.00062,0.);
 float front=texture(depthMap,uv).r;
 front=min(front,min(texture(depthMap,uv+px).r,texture(depthMap,uv-px).r));
 front=min(front,min(texture(depthMap,uv+px.yx).r,texture(depthMap,uv-px.yx).r));
 float dz=source.z*.5+.5-front;
 vec4 src=texture(photo,uv);
 float valid=(1.-ss(.002,.007,dz))*ss(.18,.82,src.a)*(abs(stamp.w)>.5 ? ss(.03,.62,facing) : ss(.44,.998,cos(rotation.x)));
 if(kind==1)valid*=1.-effect.z*(.26+.74*soft((paint.x+.5*effect.x)*5.));
 if(cut){valid=0.;c*=.68+.23*key;}
 c=mix(c,src.rgb,valid*.87*ss(.77,1.,locked));
 if(kind==1)c+=vec3(1.,.65,.19)*ss(.86,.945,assembly)*(1.-ss(.945,1.,assembly))*soft(paint.x*45.);
 if(kind==1)c+=vec3(.39,.217,.066)*effect.y*soft((paint.x+effect.x)*23.);
 c+=.05*abs(sin(rotation.x))*softBox;
 c+=passingLight()*(.24*edge+.38*pow(max(0.,dot(r,passingDirection())),14.));
 c+=crtLight*(.055+.28*edge)*max(0.,dot(n,normalize(vec3(crtOrigin,.29))));
  // Light the original engraving and cast alike, retaining the gold
 // interface. Conductors tint the reflected source.
 vec3 metalTint=(kind==2||kind==6)?vec3(1.,.76,.37):vec3(1.);
 float vein=kind==1?soft(paint.x*39.):0.;
 c*=mix(.44+.40*key+.34*fall,1.09,vein);
 if(kind==2||kind==6){
   float bevel=ss(.5,.93,facing);
   float sweep=soft((viewPos.x+.54*viewPos.y-.04+.12*r.x)*16.);
   c+=metalTint*(.075+.18*sweep+.16*key*(1.-bevel))+.095*c;
 }
 c+=sunlight*(.069*metalTint+solar*(.114*key+.26*edge*key));
 c+=metalTint*(catchlight*(kind==1?.23:.56)+skylight*.18*edge*diffuseKey(n));
 c+=tungsten*.12*ss(.42,.95,n.x)*soft((viewPos.y+.13)*6.);
 frag=vec4(expose(c),coverage);
}`;async function ya(e,h,m,n){const o=new Map,k=await Promise.all([[1,pa],[5,ha],[7,ua]].map(async([l,d])=>{const x=await(await fetch(d)).arrayBuffer();return{id:l,model:va(x,l),im:await m(l===7?je("bot-shell.png"):On(l))}})),u=h(ma,e.VERTEX_SHADER);function p(l){const d=e.createProgram();if(e.attachShader(d,u),e.attachShader(d,h(l,e.FRAGMENT_SHADER)),e.linkProgram(d),!e.getProgramParameter(d,e.LINK_STATUS))throw Error(e.getProgramInfoLog(d));return n.push(()=>e.deleteProgram(d)),d}const a=p(Tn+"void main(){}"),i=p(xa);function g(l,d,x,w,R,M){const A=e.createVertexArray();n.push(()=>e.deleteVertexArray(A)),e.bindVertexArray(A);function t(v,y){const S=e.createBuffer();e.bindBuffer(v,S),e.bufferData(v,y,e.STATIC_DRAW),n.push(()=>e.deleteBuffer(S))}t(e.ARRAY_BUFFER,l);let f=0;const r=d.reduce((v,y)=>v+y);return d.forEach((v,y)=>{e.enableVertexAttribArray(y),e.vertexAttribPointer(y,v,e.FLOAT,!1,r*4,f*4),f+=v}),t(e.ARRAY_BUFFER,x),e.enableVertexAttribArray(4),e.vertexAttribPointer(4,1,e.UNSIGNED_BYTE,!1,0,0),R&&(t(e.ARRAY_BUFFER,R),e.enableVertexAttribArray(3),e.vertexAttribPointer(3,4,e.FLOAT,!1,16,0)),M&&(t(e.ARRAY_BUFFER,M),e.enableVertexAttribArray(5),e.vertexAttribPointer(5,4,e.FLOAT,!1,16,0)),w&&t(e.ELEMENT_ARRAY_BUFFER,w),e.bindVertexArray(null),{vao:A,n:w?w.length:l.length/r}}function E(l,d){const x=e.createTexture();e.activeTexture(e.TEXTURE0+l),e.bindTexture(e.TEXTURE_2D,x);for(const w of[e.TEXTURE_WRAP_S,e.TEXTURE_WRAP_T])e.texParameteri(e.TEXTURE_2D,w,e.CLAMP_TO_EDGE);return e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,d),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MAG_FILTER,d===e.NEAREST?d:e.LINEAR),n.push(()=>e.deleteTexture(x)),x}const c=(l,d)=>{const x=la(l,d);return g(x.vertices,[3,3,4],x.joints,x.indices,x.reverse,x.centres)},b=c(ca(gn),0),T=e.createFramebuffer();e.bindFramebuffer(e.FRAMEBUFFER,T),e.drawBuffers([e.NONE]),e.readBuffer(e.NONE),e.enable(e.DEPTH_TEST),e.useProgram(a),e.uniform1i(e.getUniformLocation(a,"baking"),1),e.viewport(0,0,1024,1024);for(const{id:l,model:d,im:x}of k){const{vao:w,n:R}=g(d.vertices,[3,3,4],d.joints,d.indices,d.reverse),M=E(5,e.LINEAR_MIPMAP_LINEAR);if(e.texImage2D(e.TEXTURE_2D,0,e.RGBA,e.RGBA,e.UNSIGNED_BYTE,x),e.generateMipmap(e.TEXTURE_2D),l===7){o.set(l,{vao:w,n:R,photo:M,depth:null});continue}const A=c(d,l),t=E(6,e.NEAREST);if(e.texStorage2D(e.TEXTURE_2D,1,e.DEPTH_COMPONENT24,1024,1024),e.framebufferTexture2D(e.FRAMEBUFFER,e.DEPTH_ATTACHMENT,e.TEXTURE_2D,t,0),e.checkFramebufferStatus(e.FRAMEBUFFER)!==e.FRAMEBUFFER_COMPLETE)throw Error("CoinW depth target");e.clear(e.DEPTH_BUFFER_BIT),e.bindVertexArray(w),e.drawElements(e.TRIANGLES,R,e.UNSIGNED_INT,0),o.set(l,{vao:w,n:R,photo:M,depth:t,pieces:A})}e.bindVertexArray(null),e.bindFramebuffer(e.FRAMEBUFFER,null),e.deleteFramebuffer(T),e.disable(e.DEPTH_TEST),e.activeTexture(e.TEXTURE0);const s={},z=l=>s[l]??=e.getUniformLocation(i,l);return e.useProgram(i),e.uniform1i(z("slate"),2),e.uniform1i(z("mineral"),3),e.uniform1i(z("photo"),5),e.uniform1i(z("depthMap"),6),e.uniform1i(z("room"),0),o.paint=(l,d,x,w,R,M,A,t,f,r)=>{const v=d-x,y=o.get(l.id),S=l.id===0||v<1&&!!y.pieces,{vao:L,n:P}=l.id===0?b:S?y.pieces:y,{photo:F,depth:B}=y||{photo:null,depth:null};e.useProgram(i),e.activeTexture(e.TEXTURE5),e.bindTexture(e.TEXTURE_2D,F),e.activeTexture(e.TEXTURE6),e.bindTexture(e.TEXTURE_2D,B),e.activeTexture(e.TEXTURE0),e.uniform2fv(z("bounds"),w),e.uniform2fv(z("lens"),R),e.uniformMatrix4fv(z("joints[0]"),!1,l.joints),e.uniform2fv(z("rotation"),l.rotation),e.uniform1i(z("indexId"),l.id),e.uniform1f(z("objectScale"),l.size),e.uniform1f(z("sunlight"),r),e.uniform4fv(z("windowKey"),f),e.uniform4fv(z("incident"),t),e.uniform3fv(z("crtLight"),M),e.uniform2fv(z("crtOrigin"),A),e.uniform2f(z("anchor"),l.x,l.y),e.uniform1f(z("assembly"),v),e.uniform1i(z("assembling"),+S),e.uniform1i(z("returning"),+(x>0)),e.uniform1f(z("azimuth"),l.id===0?0:l.orbit),e.enable(e.DEPTH_TEST),e.clear(e.DEPTH_BUFFER_BIT),e.bindVertexArray(L),e.drawElements(e.TRIANGLES,P,e.UNSIGNED_INT,0),e.bindVertexArray(null),e.disable(e.DEPTH_TEST)},o}const ga=`// The floor, surface, drops and viewing ray share one perspective.
// Local units are measured in screen heights at the centre of the pool.
uniform vec2 bounds,lens;
uniform float opacity,reserve,agentLift;
float gather;
uniform vec3 pull,tip,surfaceChange;
uniform sampler2D slate;
const float thickness=.008;
uniform float pinch;
uniform vec4 detached;
// The plane component displaces the contact line and casts a matching shadow.
vec2 bank;
float wet,drawAmount,waterMix,carbonMix,impactAge;
vec2 impactPoint;
uniform vec4 swell;
uniform float azimuth,driftX;
uniform vec4 response; // compression, wave age, crest, free bead
const float distanceToCentre=1.6339869;
const float eyeHeight=.310944;
float mergeSurface(float a,float b,float k){
 float h=max(k-abs(a-b),0.)/k;
 return min(a,b)-h*h*k*.25;
}
float contour(vec2 q){
 vec2 p=rot(q,-azimuth)*1.36/(1.+.27*reserve);
 p*=1.+.17*gather;
 p.y*=1.19;
 p.x+=.018*sin(21.*p.y+clock*.49)+.011*sin(31.*p.y-clock*.51);
 p.y+=.024*sin(p.x*19.-clock*.63)+.012*cos(p.x*36.+clock*.48);
 float radius=.243+.016*response.x-.007*response.z+.011*sin(5.*clock*.25)+.013*swell.x-.021*swell.y;
 float d=length(p)-radius;
 d=mergeSurface(d,length(p-vec2(-.232,.01))-.052,.064);
 d=mergeSurface(d,length(p-vec2(.227,-.042))-.057,.053);
 d*=.91;
 if(waterMix>.001){
   // Small lobes follow the ground. Keep the contact line steadier than the waves.
   d+=waterMix*(.0042*sin(74.*p.x+13.*p.y)*cos(64.*p.y)+.0027*sin(130.*p.y+42.*p.x));
 }
 if(wet>.001){
   float extent=length(bank);
   vec2 axis=bank/max(extent,.00001);
   float along=dot(q,axis);
   float t=sat((along-.088)/max(.001,extent-.088));
   vec2 spine=axis*mix(.088,extent,t);
   float width=mix(.096,.013,t*(1.89-.89*t));
   width*=1.-.86*pinch*soft((t-.81)*11.);
   float tongue=length(q-spine)-width;
   tongue=mergeSurface(tongue,length(q-bank)-.019,.015);
   d=mix(d,mergeSurface(d,tongue,.061),wet);
 }
 return d;
}
float level(vec2 p){
 float radius=length(p);
 float wave=.0035*sin(24.*p.x+13.*p.y-clock*1.31)
           +.0022*sin(34.*p.y-11.*p.x+clock*1.42)
           +.0018*cos(38.*p.x-18.*p.y+clock*.75);
 float hit=(swell.w-.86)*.36;
 float ripple=(.005*swell.x+.003*swell.y)*sin(77.*(radius-hit))*soft((radius-hit)*11.);
 float d=length(p-vec2(driftX,0.));
 float crest=.039*response.z*soft(d*30.);
 float front=d-response.y*.23;
 ripple+=.006*soft(front*22.)*cos(front*76.)*(1.-ss(.62,1.24,response.y))*ss(.0,.16,response.y);
 float stroke=dot(p,bank)/max(.00001,dot(bank,bank));
 vec2 ridge=p-bank*clamp(stroke,0.,1.);
 float wake=exp(-dot(ridge,ridge)*670.)*ss(.02,.82,stroke);
 // Leave a short crest just behind the advancing edge.
 wake*=.55+.54*soft((stroke-.80)*4.8);
 float normalCap=.018+.009*reserve+thickness+.013*drawAmount*wake+.81*wave+ripple+crest-.008*response.x*soft(d*16.)+.009*soft(radius*6.)-.009*swell.x*soft(radius*13.);
 normalCap-=carbonMix*(.007+.57*wave+.65*ripple);
 normalCap+=.020*gather*soft(radius*15.);
 if(waterMix<=.001)return normalCap;
 // A falling droplet and its outgoing capillary wave share a clock and a centre.
 float ringDist=length(p-impactPoint);
 float phase=ringDist-.118*impactAge;
 float rings=cos(phase*132.+.81*sin(phase*34.))*soft(phase*16.)
             *ss(.0,.09,impactAge)*(1.-ss(.44,2.04,impactAge));
 float recoil=soft(ringDist*64.)*(.013*soft((impactAge-.117)*21.)-.003*soft(impactAge*29.));
 float detail=.00018*sin(108.*p.x+84.*p.y+clock*2.3+.92*sin(p.y*67.))+
              .00013*cos(185.*p.y-69.*p.x-clock*3.1+.83*sin(84.*p.x+clock));
 float depth=.0055+.005*reserve+.43*detail+.20*wave+.16*ripple+.00104*rings+recoil;
 depth+=.44*crest+.009*drawAmount*wake-.0013*response.x*soft(d*21.);
 return mix(normalCap,max(.0016,depth),waterMix);
}
// A rounded contact edge and a moving cap blend into a continuous meniscus.
float metal(vec3 p){
 float d=p.y-.043;
 if(p.y<.075){
   float cap=level(p.xz);
   float border=contour(p.xz);
   // Water thins continuously into the floor over the final few millimetres.
   cap*=mix(1.,.18+.82*ss(.0,.014,-border),waterMix);
   float rim=mix(.54,.27,waterMix)*cap;
   vec2 pair=vec2(border,max(p.y-cap,-p.y-.002))+rim;
   d=length(max(pair,0.))+min(max(pair.x,pair.y),0.)-rim;
 }
 // Sweep a tapered strand from the pool to the actual 3D target. The
 // independent transfer pulse is the only motion with a fixed upward axis.
 vec2 drift=vec2(.022*sin(clock*1.31),.019*cos(clock*.94));
 float upright=ss(.014,.114,tip.y);
 vec2 foot=mix(drift,bank*(.39-.34*upright),drawAmount);
 float tether=ss(0.,.35,drawAmount+swell.y*(1.-carbonMix));
 vec3 start=vec3(foot.x,mix(.01094,.003,waterMix),foot.y);
 vec3 endPt=mix(start,tip,drawAmount);
 endPt.y+=.090*swell.y*(1.-waterMix-carbonMix);
 endPt.x+=.009*sin(5.*swell.w)*swell.y;
 vec3 axis=endPt-start;
 float t=sat(dot(p-start,axis)/max(dot(axis,axis),.0000005));
 vec3 spine=start+t*axis;
 float arch=t*(1.-t);
 spine.y-=arch*.029*upright*drawAmount*ss(.012,.105,length(bank));
 spine.x+=.009*arch*sin(1.14*clock)*upright;
 float neck=mix(.027,.008,1.-sq(1.-t))*(1.-.29*waterMix);
 neck*=1.-.95*pinch*soft((t-.76)*10.);
 float l=length(p-spine)-neck;
 float bead=.011+.002*upright+.003*swell.y+.0016*pinch;
 if(detached.w>0.)bead*=.32;
 l=mergeSurface(l,length(p-endPt)-bead,.009);
 l+=.057*(waterMix+carbonMix)*(1.-tether);
 d=mergeSurface(d,l,mix(.029,.018,waterMix));
 if(swell.y+swell.z>.001){
   float surge=(swell.y+.52*swell.z)*(1.-.78*waterMix-.89*carbonMix);
   vec3 side=p-vec3(-.092-.019*sin(swell.w*5.),0.,.011);
   side.y*=.82;
   d=mergeSurface(d,length(side-vec3(0.,clamp(side.y,0.,.056*surge),0.))-.015*surge,.027);
   side=p-vec3(.069,clamp(p.y,0.,.037*surge),-.038);
   d=mergeSurface(d,length(side)-.027*surge,.034);
 }
 return d;
}
vec3 normalAt(vec3 p){
 const vec2 e=vec2(.00037,-.00037);
 return normalize(e.xyy*metal(p+e.xyy)+e.yyx*metal(p+e.yyx)
                +e.yxy*metal(p+e.yxy)+e.xxx*metal(p+e.xxx));
}
vec3 sceneAt(vec2 coord){
 return textureLod(room,clamp((coord-lens)/bounds+.5,.001,.999),0.).rgb;
}
// Time is shared with assembly. The new surface propagates
// from the centre before reaching the rim and the hovering satellites.
float transfer(vec3 p){
 float onset=.52*ss(.01,.39,length(p));
 return ss(onset,onset+.48,surfaceChange.z);
}
vec3 floorTint(int id){
 if(id==0)return vec3(.075,.82,.95);

 if(id==2)return vec3(.17,.22,.29);
 if(id==7)return vec3(.046,.72,.56);
 if(id==3)return vec3(.18,.54,.93);
 if(id==14||id==15)return vec3(.94,.52,.25);
 return vec3(.42,.49,.62);
}

// The material chart on the floor follows the physical stage. Each drop
// has its own chart on the sphere, independent of its flight or distance.
vec3 surface(int id,vec3 p,vec3 n,vec3 rd,float bead,vec3 r,vec3 reflection){
 vec2 plane=rot(p.xz,-azimuth);
 vec2 flow=vec2(sin(21.*plane.y+clock*.49),sin(19.*plane.x-clock*.63));
 vec2 chart=plane+.009*flow;
 chart.y+=(p.y-.025)*1.42;
 float facing=sat(-dot(n,rd));
 vec2 sphere=vec2(n.x,n.y-.18*facing);
 vec2 uv=mix(chart,sphere*.185,bead);
 float side=1.-ss(.003,.019,p.y);
 float wall=(1.-bead)*side;
 float edge=pow(1.-facing,3.);
 vec3 facet=env(r);
 vec3 spec=.54*facet+.46*reflection;
 vec2 transmitted=vPosition+refract(rd,n,1./1.516).xy*mix(.068,.016,bead);
 vec3 behind=sceneAt(transmitted);
 vec3 bounce=passingLight()*(.12*edge+.42*pow(sat(dot(r,passingDirection())),14.));
 bounce+=crtLight*(.028+.13*edge)*sat(dot(n,normalize(vec3(crtOrigin,.29))));

 if(id==0){
   // Use the cursor's slate height map, mineral layer and quartz seam.
   vec3 pos=vec3(uv*6.9,p.y*.8);
   float a=rockMap(pos,slate),b=rockMap(3.5*pos,slate);
   float grain=.56*a+.24*b+.20*fBm(pos.xy*4.);
   float part=pos.y-.326*pos.x+.16-.16*wall;
   float seam=part+.223*(fBm(pos.xy*vec2(7.,18.)+.82)-.52)+.113*(grain-.43);
   float ridges=abs(fBm(pos.xy*vec2(5.4,12.)+vec2(12.,-4.))-.52);
   float spark=soft((ridges-.009)*106.)*ss(.315,.58,grain);
   vec3 feldspar=mix(vec3(.71,.418,.197),vec3(.995,.91,.736),grain);
   vec4 layer=textureLod(mineral,.5+vec2(pos.x,-pos.y)/3.32,.54);
   vec3 rock=vec3(.63,.675,.79)*(.16+1.17*grain*grain)+.18*edge;
   vec3 basalt=mineralSkin(rock,pos,n,r,grain,sq(edge),1.,part,seam,spark,ridges,feldspar,layer)*vec3(.46,.63,.62);
   vec3 glass=behind*vec3(.46,.66,.75)+spec*(.16+.25*edge);
   glass+=vec3(.045,.18,.31)*(.37+.70*wall)+sky*.25*soft((r.y-.37)*23.);
   float branch=pos.y+.55+.191*pos.x-.153*sin(4.5*pos.x+1.3)-.026*(fBm(pos.xy*26.)-.5);
   glass+=vec3(.71,.867,1.)*(.29*soft(branch*191.)+.041*soft(branch*28.));
   glass+=sky*(.26*soft((p.y-.014)*641.)+.18*soft((p.y-.008)*1020.))*wall;
   vec3 fused=chilledQuartz(pos,seam,glass,basalt,feldspar,soft(seam*12.));
   return fused+vec3(.21,.59,.66)*soft(seam*21.)+bounce;
 }
 if(id==2){
   // The refracted ray meets the floor plane at the local water depth.
   // Keep the floor grain in register even when the camera orbits.
   vec3 T=refract(rd,n,1./1.333);
   float travel=min(.032,p.y/max(.19,-T.y));
   vec3 bottom=p+T*travel;
   vec2 floorUV=vec2(bottom.x,-eyeHeight)/(1.+.612*bottom.z);
   float raised=max(bead,ss(.012,.036,p.y));
   vec2 sampleAt=mix(floorUV,vPosition+.044*(T.xy-rd.xy),raised);
   vec3 ground=sceneAt(sampleAt);
   float F=.0204+.9796*pow(1.-facing,5.);
   // Reflect the live lower hemisphere, broken by moving wave slopes.
   vec2 coord=vec2(p.x+.11*r.x,-.115-1.21*p.z+.56*(r.y-.18));
   vec3 image=sceneAt(coord);
   vec2 ray=normalize(vec2(r.x+.0001,abs(r.y)+.13));
   vec4 shell=orbLayer(.5+ray*.445);
   vec3 horizon=orbTransmission(sceneAt(vec2(.53*r.x,.29*r.y)),shell);
   vec3 reflected=mix(image,horizon,.12+.54*raised);
   vec3 water=mix(ground*vec3(.82,.91,.98),reflected,.04+.81*F);
   // Narrow, broken specular glints from the room lights.
   // Broaden glints across steep ripple fronts to avoid pinprick aliasing.
   float footprint=soft((length(p.xz-impactPoint)-.118*impactAge)*19.)*
                   (1.-ss(.5,1.95,impactAge))*ss(0.,.09,impactAge);
   float focus=mix(1.,.27,footprint);
   float band=soft((r.y-.253-.16*r.x)*31.*focus)+.66*soft((r.y-.11+.05*r.x)*38.*focus);
   float horizonLine=soft((r.y-.197-.088*sin(r.x*8.))*40.*focus)*ss(-.03,.24,r.x);
   float sunspot=soft((r.x+.18)*15.)*soft((r.y-.21)*19.);
   float glint=soft((r.x-.35)*21.)+.84*soft((r.x+.42)*17.);
   float lip=soft((p.y-.0024)*511.)*(1.-raised);
   vec3 key=mix(vec3(.60,.79,1.),vec3(.93,.99,1.),ss(-.16,.19,p.x));
   water+=key*((.40*band+.29*horizonLine)*sqrt(focus)+.44*glint+.072*lip)*(.18+.82*F);
   water+=vec3(.85,.93,1.)*(.43*sunspot+.12*soft((r.y-.185)*23.)*soft((r.x-.15)*11.));
   water+=vec3(.85,.94,1.)*(.65*pow(sat(dot(r,normalize(vec3(-.33,.44,.84)))),84.)
        +.31*soft((r.y-.57)*14.)+.09*F);
   water+=.11*raised*facet+.17*raised*edge;
   // A droplet inverts the nearby floor and has a compact white catchlight.
   if(bead>.5){
     vec3 lensColor=sceneAt(vPosition-.061*n.xy);
     water=mix(.78*lensColor+.042*facet,water,.38+.55*edge);
     water+=vec3(.96,.97,1.)*(.92*soft(length(n.xy-vec2(-.30,.49))*5.6)+
              .48*soft((n.y+.69)*9.)*soft((n.x-.23)*1.8));
   }
   water+=raised*vec3(.79,.91,1.)*(.8*pow(sat(dot(n,normalize(vec3(-.36,.56,-.72)))),65.)+.34*soft((n.y+.6)*12.));
   {
     vec3 glow=mix(oneBlue,oneCyan,ss(-.052,.074,p.x+.013*n.x));
     float flank=ss(.018,.154,abs(p.x+.022*n.x));
     float cut=soft((r.y-.138+.066*r.x)*15.)+lip*.77+.46*F;
     water+=glow*(.15+.85*flank)*(.14+.47*cut+.14*raised);
   }
   float feather=(1.-raised)*ss(-.006,.0008,contour(p.xz));
   water=mix(water,sceneAt(vPosition),.96*feather);
   return expose(water*.84+.51*windowSpec(r,.089)+bounce);
 }
 if(id==7){
   // The floor is viewed at a grazing angle, unlike the front-facing
   // sphere. Use the actual eye ray for its Fresnel and occlusion.
   vec3 shell=graphiteShell(uv,n,spec,edge);
   vec3 bed=vec3(.016,.023,.031)+skylight*(.039+.057*edge)*diffuseKey(n);
   bed+=.26*sceneAt(vec2(p.x+.16*r.x,-.154-1.06*p.z+.33*(r.y-.18)));
   bed+=.029*(noiseAt(uv*951.)-.5);
   shell=mix(bed,shell,bead);
   float rim=ss(.62,.96,1.-abs(n.y));
   float glint=soft((r.y-.32)*9.)+.38*soft((r.x-.68)*13.);
   vec3 mint=vec3(.04,.97,.79);
   float accent=soft((p.y-.011)*482.)*(1.-bead)*rim+bead*pow(1.-facing,1.6);
   float lip=soft((p.y-.016)*620.)*rim*(1.-bead);
   vec3 key=.22*windowSpec(r,.28)+skylight*.17*soft((r.x+.29)*8.)*ss(.0,.98,n.y);
   float contact=ss(.06,.22,agentLift)*(1.-ss(.34,.52,agentLift));
   float ao=contact*soft(length(p.xz)*9.)*(1.-bead);
   float shade=soft((p.x-.054)*5.6)*soft(p.z*7.)*(1.-bead);
   vec3 finish=(shell+key)*(1.-.68*ao)*(1.-.65*shade)+mint*(.28*accent+.046*glint+.034*edge)*(.84+.16*sin(clock*1.74))
          +lip*vec3(.19,.21,.24)+.041*reflection+.42*bounce;
   float gloss=1.-ss(.522,.723,agentLift);
   if(gloss>.0){
     vec3 image=sceneAt(vec2(.53*r.x,.29*r.y));
     vec3 carbon=wetCarbon(n,r,edge,image)+.31*bounce;
     carbon*=1.-.47*(1.-bead)*ss(.55,.94,n.y);
     carbon+=vec3(.15,.22,.26)*soft((r.y-.27)*13.)*soft((r.x+.16)*3.);
     finish=mix(finish,carbon*(1.-.62*ao),gloss);
   }
   return finish;
 }
 vec3 study=studySurface(id,behind,vec3(uv,-.15*wall),n,rd,.5*spec+windowSpec(r,.11));
 return expose(study*(.41+.44*diffuseKey(n)-.22*soft((p.x-.04)*6.)*(1.-bead))+bounce);
}

// Wide strips from the curved ceiling, fluted walls and the live exhibit.
vec3 silver(vec3 p,vec3 n,vec3 rd,float bead){
 vec3 r=reflect(rd,n);
 float f=1.-sat(-dot(n,rd));
 float h=r.y+.08*sin(5.*r.x+.5*azimuth);
 vec3 c=mix(vec3(.038,.052,.087),vec3(.62,.687,.797),ss(-.06,.52,h));
 c+=vec3(.33,.338,.34)*soft((h-.75)*3.5);
 c*=1.-.88*soft((h-.064)*10.4)-.58*soft((h-.63)*17.);
 c+=vec3(.63,.72,.91)*soft((h-.257)*18.);
 c+=vec3(1.,.962,.928)*(.94*soft((h-.42)*51.)+.43*soft((h+.118)*55.));
 float side=r.x+.16*r.y+.13*sin(azimuth+.13*clock);
 c+=vec3(.72,.89,1.)*(.84*soft((side-.669)*21.)+.33*soft((side-.585)*42.));
 c+=vec3(1.,.865,.726)*(.91*soft((side+.587)*13.)+.42*soft((side+.734)*49.));
 c+=daylightTint()*.78*soft((r.x-sun.x*1.48+.079)*18.)*ss(.12,.3,h);
 c+=pigment(h*28.+side*7.)*.119*soft((h-.13)*15.);
 // Sample the just-rendered room including the moving object and its loose parts.
 vec2 coord=vec2(p.x*1.11+.19*r.x,.016-1.51*p.z+.34*(r.y-.16));
 vec3 reflected=sceneAt(coord);
 float mirror=(1.-ss(.16,.30,abs(coord.x)))*(1.-ss(.21,.34,abs(coord.y)))*ss(.28,.88,n.y);
 c=mix(c,reflected*1.21+vec3(.055,.070,.093),(.87-.39*bead)*mirror);
 vec3 lamp=normalize(vec3(crtOrigin.x,.31+crtOrigin.y,.47));
 vec3 rail=passingDirection();
 float flash=pow(max(0.,dot(rail,r)),21.);
 c+=passingLight()*(.68*flash+.19*soft((p.x-.19*incident.x)*13.)*ss(.05,.36,h));
 c+=crtLight*(.31*pow(max(0.,dot(lamp,r)),10.)+.12*max(0.,dot(lamp,n)));
 c+=.13*sceneAt(vec2(.58*r.x,.34*r.y))+.15*sky*pow(f,4.);
 c+=vec3(.22,.252,.342)*(.71*soft((h+.47)*4.)+.38*soft((h+.84)*9.));
 c*=vec3(.79,.91,.91);
 c+=vec3(.02,.28,.29)*soft((h-.29)*8.)*soft(side*1.65);
 c*=1.-.41*soft((h-.76)*7.)*soft(side*1.4);
 c+=vec3(.38,.058,.17)*soft((side+.73)*8.)*soft((h-.11)*6.);
 // Keep reflection as lighting input, never as a tinted metal base.
 float change=transfer(p);
 vec3 reflection=c;
 if(change<1.)c=surface(int(surfaceChange.x),p,n,rd,bead,r,reflection);
 if(change>0.)c=mix(c,surface(int(surfaceChange.y),p,n,rd,bead,r,reflection),change);
 c=c/(1.+.64*max(vec3(0.),c-.68));
 return c*mix(.46+.54*ss(.0,.013,p.y),1.,waterMix);
}
// Detached drops use analytic ray/sphere intersections, including a soft contact shadow.
void drop(vec3 ro,vec3 rd,vec3 center,float radius,vec2 floorPt,inout float nearest,inout vec3 norm,inout float shade){
 vec3 delta=center-ro;
 float t=dot(delta,rd);
 vec3 diff=rd*t-delta;
 float h=radius*radius-dot(diff,diff);
 if(h>0.){
   float z=t-sqrt(h);
   if(z<nearest){nearest=z;norm=(rd*z-delta)/radius;}
 }
 vec2 gap=(floorPt-center.xz)/(1.2*radius+.43*center.y);
 shade*=1.-.68*exp(-dot(gap,gap))/(1.+center.y*23.);
}
void main(){
 int fromId=int(surfaceChange.x),toId=int(surfaceChange.y);

 waterMix=mix(float(fromId==2),float(toId==2),ss(.04,.90,surfaceChange.z));
 carbonMix=mix(float(fromId==7),float(toId==7),ss(.04,.90,surfaceChange.z));
 gather=carbonMix*ss(.0,.259,agentLift)*(1.-ss(.26,.61,agentLift));
 float beat=mod(clock+.36,2.17);
 impactAge=beat-.52;
 float stepId=floor((clock+.36)/2.17);
 impactPoint=rot(vec2(.071*sin(stepId*4.7+.53),.044*cos(stepId*1.8+.7)),azimuth);
 vec2 uv=vPosition;
 vec3 ro=vec3(0.,eyeHeight,-distanceToCentre);
 vec3 rd=normalize(vec3(.612*uv,1.));
 float floorT=-ro.y/rd.y;
 vec2 g=(ro+rd*floorT).xz;
 float t=floorT;
 vec3 n=vec3(0.);
 float shadow=1.;
 float phase=clock*.93;
 if(waterMix>.01&&impactAge<0.&&swell.w>2.55){
   float fall=beat/.52;
   float size=.009*ss(.0,.19,beat)*waterMix;
   if(size>.0001)drop(ro,rd,vec3(impactPoint.x,.006+.124*(1.-fall*fall),impactPoint.y),size,g,t,n,shadow);
 }
 if(response.w>.001){
   float a=response.w;
   drop(ro,rd,vec3(driftX+.006*a,.036+.086*a,.001),.012*ss(.01,.38,a),g,t,n,shadow);
 }
 bank=tip.xz;
 drawAmount=ss(.002,.065,length(tip-vec3(0.,.010944,0.)));
 wet=ss(.122,.214,length(bank))*(1.-ss(.032,.085,tip.y));
 if(detached.w>.0001)drop(ro,rd,detached.xyz,detached.w,g,t,n,shadow);
 // Each tiny satellite has a different size, altitude and response to the pointer.
 for(int i=0;i<9;i++){
   float j=float(i);
   vec4 base;
   if(i==0)base=vec4(-.223,.098,.004,.012);
   else if(i==1)base=vec4(.196,.079,-.054,.015);
   else if(i==2)base=vec4(.262,.131,.024,.0068);
   else if(i==3)base=vec4(-.16,.063,-.064,.006);
   else if(i==4)base=vec4(-.278,.148,.038,.004);
   else if(i==5)base=vec4(.091,.058,-.085,.005);
   else if(i==6)base=vec4(.318,.010,-.071,.011);
   else if(i==7)base=vec4(-.306,.006,-.086,.007);
   else base=vec4(-.19,.009,-.203,.0095);
   base.w*=1.-waterMix*(i<6?.5:.32);
   vec3 point=base.xyz;
   if(i<6){
     float a=phase*(.73+.09*j)+3.78*j;
     point+=vec3(.018*sin(a*.81),.022*cos(a),.015*sin(a*1.7));

     if(i==1||i==3||i==5)point.y=mix(point.y,.84*base.w,waterMix);
     point.y+=.028*swell.y;
   }else point.x+=.005*sin(j*2.+phase);
   point.xz=rot(point.xz,azimuth);
   point.xz*=1.-.39*gather;
   point.y*=1.-.58*gather;
   point.xz*=1.+.069*response.x;
   point.y+=(.011+.005*sin(j))*(response.z-.49*response.x)*float(i<6);
   // Each satellite follows its own ray to the cursor. Resolve contact
   // with the floor by changing depth, keeping screen-space aim intact.
   float scale=1.+.612*point.z;
   vec2 screen=vec2(point.x,point.y-eyeHeight)/scale;
   vec2 delta=pull.xy-screen;
   float dist=length(delta);
   float reach=i<6?.102:.056;
   float gain=pull.z*(.49+.11*sin(1.3*j+1.2))*(1.-ss(.14,.56,dist));
   vec2 dest=screen+delta*min(gain,reach/max(.001,dist));
   // Ground-level droplets roll forwards when a ray falls below the floor.
   float low=base.w*.92-eyeHeight;
   if(dest.y*scale<low)scale=low/dest.y;
   point=vec3(dest.x*scale,eyeHeight+dest.y*scale,(scale-1.)/.612);
   drop(ro,rd,point,base.w,g,t,n,shadow);
 }
 float bead=1.;
 if(abs(uv.x)<.423&&uv.y<-.119){
   float limit=min(t,(distanceToCentre+.29)/rd.z);
   float nearPlane=max((distanceToCentre+min(-.31,bank.y-.092))/rd.z,(.174-ro.y)/rd.y);
   float dist=nearPlane;
   // At grazing angles a ray can skim the crest before meeting the back lip.
   for(int i=0;i<144;i++){
     if(dist>=limit)break;
     vec3 p=ro+dist*rd;
     float d=metal(p);
     if(d<.00032){t=dist;n=normalAt(p);bead=0.;break;}
     dist+=max(.00022,d*.70);
   }
 }
 if(t<floorT-.00001){
   vec3 p=ro+rd*t;
   vec3 c=silver(p,n,rd,bead);
   frag=vec4(c,opacity);return;
 }
 float edge=contour(g);
 float pool=soft(max(0.,edge)*24.);
 float rim=soft((edge-.005)*115.);
 float bounce=soft((edge-.043)*17.)*soft((uv.y+.378)*16.);
 float caustic=soft((edge-.019)*96.)*soft((uv.y+.37)*22.);

 vec3 color=sceneAt(uv)*shadow*(1.-mix(.62,.046,waterMix)*pool-mix(.23,.08,waterMix)*rim);
 vec3 tint=mix(floorTint(fromId),floorTint(toId),transfer(vec3(g.x,0.,g.y)));
 color+=tint*(1.-.69*waterMix)*(.17*bounce+.32*caustic)*(.5+.5*sin(46.*g.x+clock*.65));
 if(waterMix>.0){
   vec3 spill=mix(oneBlue,oneCyan,ss(-.046,.068,g.x));
   float reflection=soft((abs(g.x)-.126+.023*sin(g.y*21.))/.066);
   float gain=(.38+.62*noiseAt(g*vec2(151.,440.)))*reflection;
   color+=spill*waterMix*gain*(.23*bounce+.34*caustic);
 }
 frag=vec4(color,opacity);
}
`,ba=`// OneAI: the rising mass, trailing sheet and spray share a signed surface.
// Values are in exhibit space. Lift and capillary recoil run at different rates.
vec3 tideFoot,tideCore,tideAxes;
float tideRadius,neck,fold,phase;
vec4 drops[4];
void prepareTide(float u,vec2 origin){
 phase=u;
 float lift=ss(.015,.73,u);
 fold=1.-ss(.39,.88,u);
 tideFoot=vec3(-origin.x,-.306-origin.y,0.)/objectScale;
 tideCore=mix(tideFoot,vec3(0.),lift);
 tideCore.xy+=vec2(.057*sin(9.4*u),-.019*sin(14.*u))*sin(u*3.141593)*fold;
 tideRadius=.239*ss(0.,.75,u);
 float stretch=fold*(.28*sin(11.8*u-1.28)+.22*soft((u-.39)*6.));
 tideAxes=vec3(1.+.42*stretch,1./(1.+stretch),1.+.31*stretch);
 neck=.086*ss(0.,.19,u)*(1.-ss(.28,.61,u));
 for(int i=0;i<4;i++){
   float j=float(i),side=i%2==0?-1.:1.;
   float t=ss(.025+.047*j,.64+.059*j,u);
   float arc=sin(3.14159*t);
   vec3 start=tideFoot+vec3(side*(.071+.023*j),.0,.028*cos(j*2.));
   vec3 center=mix(start,vec3(0.),t)+arc*vec3(side*(.151+.017*j),.076+.063*sin(j*4.+.45),.093*cos(j*2.));
   float radius=(.008+.012*sq(cos(2.*j))+.008*(1.-t))*ss(0.,.21,t)*(1.-ss(.65,1.,t));
   drops[i]=vec4(center,radius);
 }
}
float tideD(vec3 p){
 vec3 q=(p-tideCore)*tideAxes;
 float wave=sin(27.*q.y+11.*phase+q.z*12.)*sin(23.*q.x-14.*phase);
 wave+=.40*sin(47.*q.x+38.*q.y-29.*phase)*cos(47.*q.z+9.*phase);
 float d=length(q)-tideRadius*(1.+.048*fold*wave);
 if(neck>.0003){
   vec3 axis=tideCore-tideFoot;
   float h=ss(0.,max(.036,axis.y),p.y-tideFoot.y);
   float curl=ss(.043,.207,axis.y);
   vec2 v=p.xz-mix(tideFoot.xz,tideCore.xz,h);
   float a=h*3.141593;
   v+=curl*sin(a)*vec2(.038*sin(5.*h+phase*8.),.023*cos(4.*h+phase*7.));
   v=rot(v,.73*sin(a*curl+phase*7.));
   float width=neck*mix(.69,.42+1.12*sq(1.-h)+.33*h*h,curl);
   float dy=p.y-mix(tideFoot.y,tideCore.y,h);
   float stream=length(vec3(v*vec2(.78,1.19),dy))-width;
   d=weld(d,stream,min(.082,neck*2.9));
 }
 for(int i=0;i<4;i++){
   vec4 bead=drops[i];
   if(bead.w>.00025)d=weld(d,length(p-bead.xyz)-bead.w,bead.w*1.38);
 }
 return max(d,tideFoot.y-.004-p.y);
}
vec3 tideNormal(vec3 p){
 vec2 e=vec2(.00053,-.00053);
 return normalize(e.xyy*tideD(p+e.xyy)+e.yyx*tideD(p+e.yyx)+
                  e.yxy*tideD(p+e.yxy)+e.xxx*tideD(p+e.xxx));
}
// Project the room through both interfaces. Internal reflection takes over
// at the critical angle, particularly along the folded sheet.
vec3 throughWater(vec3 p,vec3 n,vec2 screen){
 vec3 inside=refract(vec3(0.,0.,1.),n,1./1.333);
 float path=.002;
 for(int i=0;i<13;i++){
   float stepIn=-tideD(p+inside*path);
   if(stepIn<.00042)break;
   path+=.87*stepIn;
 }
 vec3 back=tideNormal(p+inside*path);
 vec3 outRay=refract(inside,-back,1.333);
 float critical=1.-ss(.66,.78,dot(inside,back));
 outRay=mix(outRay,reflect(inside,back),critical);
 vec2 offset=path*inside.xy+.46*outRay.xy;
 vec2 uv=(screen-lens+objectScale*offset)/bounds+.5;
 vec2 blur=vec2(.002,.003)/bounds;
 vec3 city=.5*textureLod(room,uv,0.).rgb+
           .25*(textureLod(room,uv-blur,0.).rgb+textureLod(room,uv+blur,0.).rgb);
 vec3 trans=exp(-path*vec3(2.94,1.46,.49));
 vec3 body=city*(1.6-.49*critical)*trans+vec3(.028,.112,.39)*(1.-trans);
 vec3 r=reflect(vec3(0.,0.,1.),n);
 float edge=pow(sat(1.+n.z),3.);
 float fresnel=.0204+.9796*edge;
 vec3 roomLight=textureLod(room,.5+vec2(.43,.45)*r.xy,0.).rgb;
 vec3 c=mix(body,.76*roomLight+vec3(.085,.162,.23),fresnel);
 float top=soft((r.y-.72+.12*r.x)*6.4)*ss(-.58,.17,-r.z);
 float window=soft((r.x+.82-.13*r.y)*6.7)*soft((r.y-.03)*1.9);
 float slash=soft((r.x-.71-.24*r.y)*17.)*ss(-.22,.38,r.y)*ss(-.67,.24,r.z);
 float lower=soft((outRay.y-.56+.23*outRay.x)*11.)*ss(.08,.68,-n.y);
 c+=vec3(.14,.42,1.)*window*.36+vec3(.76,.89,1.)*(.17*top+.32*slash+.26*lower);
 c+=vec3(.21,.84,1.)*(.16*critical+.32*ss(.52,.91,n.x)*soft((r.z-.47)*4.));
 c+=vec3(.83,.95,1.)*((.08+.37*diffuseKey(n))*edge+.42*soft((dot(inside,back)-.69)*34.));
 c+=crtLight*.17*edge+passingLight()*.25*pow(sat(dot(r,passingDirection())),14.);
 c+=windowSpec(r,.071)*.59+skylight*.115*pane(r,.23);
 c+=tungsten*amber(outRay)*.12;
 return expose(c);
}
vec4 formWater(vec2 pos,vec2 screen,float u,vec2 origin){
 if(u>=.97)return oneAIGlass(pos,screen);
 prepareTide(u,origin);
 float blend=ss(.645,.932,u);
 // Register the film to the moving water surface before the transfer.
 vec2 lensPos=(pos-tideCore.xy)*tideAxes.xy*(.239/max(.02,tideRadius));
 vec4 ball=blend>0.?oneAIGlass(lensPos,screen):vec4(0.);
 vec3 p=vec3(pos,-.36);
 float d=1.;
 for(int i=0;i<57;i++){
   d=tideD(p);
   if(d<.00042||p.z>.35)break;
   p.z+=d*.64;
 }
 if(d>.00049||p.z>.35)return vec4(ball.rgb,ball.a*blend);
 vec3 color=throughWater(p,tideNormal(p),screen);
 float alpha=mix(1.,ball.a,ss(.65,.85,u));
 return vec4(mix(color,ball.rgb,blend*ball.a/max(.0001,mix(1.,ball.a,blend))),alpha);
}
`,wa=`// Rising liquid lenses in view space. A smooth union bends normals across
// each contact patch and pinches off the neck above the floor.
float weld(float a,float b,float width){
 float h=max(width-abs(a-b),0.);
 return min(a,b)-.25*h*h/width;
}
vec4 lobes[9];
vec3 foot,hub;
float stemRadius,forming;
void prepareLiquid(float u,vec2 origin){
 forming=u;
 float lift=ss(.01,.8,u);
 foot=vec3(-origin.x,-.305-origin.y,0.)/objectScale;
 hub=mix(foot,vec3(0.),lift);
 hub.x+=.026*sin(u*9.)*(1.-lift);
 hub.y+=.023*sin(u*11.)*sin(u*3.141593);
 float radius=.239*ss(.0,.85,u);
 lobes[0]=vec4(hub,radius);
 stemRadius=.043*ss(0.,.26,u)*(1.-ss(.38,.69,u));
 for(int i=1;i<9;i++){
   float j=float(i),s=hash(vec2(j,4.29));
   float q=ss(.060*j-.043,.40+.049*j,u);
   float a=j*2.40+q*1.42;
   vec3 start=foot+vec3(.16*cos(a),.008,.11*sin(a));
   vec3 pos=mix(start,vec3(0.),q);
   pos+=sin(3.141593*q)*vec3(.137*cos(a),.116*(s+.24),.133*sin(a));
   float r=(.016+.043*s)*ss(0.,.19,q)*(1.-ss(.75,1.,q));
   lobes[i]=vec4(pos,r);
 }
}
float waterD(vec3 p){
 vec3 q=p-hub;
 q.y*=1.-.17*sin(forming*11.)*(1.-ss(.36,.83,forming));
 float d=length(q)-lobes[0].w;
 if(stemRadius>.00025){
   vec3 axis=hub-foot;
   float h=sat(dot(p-foot,axis)/max(.00001,dot(axis,axis)));
   vec3 v=p-foot-h*axis;
   v.x+=.018*sin(3.141593*h+forming*9.)*sin(h*3.141593);
   d=weld(d,length(v)-stemRadius*(.54+sq(1.-h)),.037);
 }
 for(int i=1;i<9;i++){
   vec4 l=lobes[i];
   if(l.w>.0004)d=weld(d,length(p-l.xyz)-l.w,min(.042,l.w));
 }
 return max(d,foot.y-.008-p.y);
}
// Remaining pieces are implicit solids. Morph their distance field itself
// so apertures open and surface normals settle onto the original geometry.
float phaseD(vec3 p,int id){
 if(forming<.31)return waterD(p);
 float t=ss(.31,.91,forming);
 float zoom=id==3?1.32:1.262;
 vec3 q=cameraToLocal(p-hub*(1.-t),rotation)*zoom;
 float shapeDistance=smallD(q,id)/zoom;
 float d=waterD(p);
 return mix(d,shapeDistance,t)-.028*t*(1.-t);
}
vec4 liquidLens(vec2 pos,vec2 screen,int id){
 vec3 p=vec3(pos,-.36);
 float d=1.;
 for(int i=0;i<46;i++){
   d=phaseD(p,id);
   if(d<.00058||p.z>.35)break;
   p.z+=d*.78;
 }
 if(d>.00064||p.z>.35)discard;
 vec2 e=vec2(.0006,0.);
 vec3 n=normalize(vec3(phaseD(p+e.xyy,id)-phaseD(p-e.xyy,id),phaseD(p+e.yxy,id)-phaseD(p-e.yxy,id),phaseD(p+e.yyx,id)-phaseD(p-e.yyx,id)));
 vec2 where=(screen-lens)/bounds+.5;
 vec3 ray=vec3(0.,0.,1.);
 vec3 r=reflect(ray,n);
 float zoom=id==3?1.32:1.262;
 vec3 c=studySurface(id,texture(room,where).rgb,cameraToLocal(p,rotation)*zoom,n,ray,.49*env(r)+windowSpec(r,.13));
 c=.978*expose(c*(.52+.43*diffuseKey(n)+.17*ss(-.16,.22,dot(pos*zoom,windowKey.xy))))+.014*sky;
 return vec4(c,1.);
}
`,ka=`// All stations share the same calibrated photographic set. The CRT faces
// carry individual signals, sampled in the local coordinates of each tube.
uniform sampler2D studio;
uniform float flightBank;
uniform float builderLight;
uniform vec4 weather;
uniform vec3 strike;
uniform vec4 traffic[3],courier,gaze;
in vec2 rack;
uniform highp sampler2DArray exhibitMap;
uniform vec4 faces[18],layoutCRT;
uniform int stations[27];
uniform vec2 statusLoss; // physical slot, normalized dropout time
uniform vec2 bounds,tune,reception,releaseSignal;
uniform vec3 action,chosen;
uniform float azimuth,roomContrast;
const vec2 plate=vec2(1586.,992.);
float luma(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}
vec3 setAt(vec2 p,float lod){
 return textureLod(studio,clamp(p/plate,vec2(.001),vec2(.999)),lod).rgb;
}

flat in vec2 sizeCRT;
uniform sampler2D orbMovie;
uniform float movingOrb;
uniform sampler2D badgeImage;
uniform float badgeLive;
vec3 projectImage(int id,vec2 uv,float lod){
 vec2 aperture=sizeCRT;
 vec2 q=(uv-.5)*aperture/min(aperture.x,aperture.y);
 vec2 st=.5+q*(id==2?1.13:id==7?1.0:.98);
 if(id==3)st=vec2(.5,.405)+q*.66;
 vec4 art=textureLod(exhibitMap,vec3(st,float(id)),lod+1.);
 if(id==4&&badgeLive>0.){
   vec2 coord=vec2(.5,.468)+.677*(st-.5);
   vec4 live=textureLod(badgeImage,coord,0.);
   live.a*=1.-ss(.766,.786,coord.y);
   art=mix(art,live,badgeLive);
 }
 if(id==2&&movingOrb>.5){
   vec2 texel=st*vec2(.5,1.);
   art=vec4(textureLod(orbMovie,texel,0.).rgb,textureLod(orbMovie,texel+vec2(.5,0.),0.).r);
 }
 if(any(greaterThan(abs(st-.5),vec2(.5))))art.a=0.;
 vec3 tint=id==7?vec3(.018,.21,.16):id==1||id==5?vec3(.14,.08,.22):vec3(.028,.16,.28);
 vec3 back=vec3(.013,.029,.049)+tint*soft(length(q)*2.54);
 return mix(back,art.rgb,art.a);
}

uniform vec2 titleCue[COUNT];
float letters(int id,vec2 uv,float level){
 return textureLod(exhibitMap,vec3(uv,float(COUNT+id)),level).a;
}
// A short tracking error breaks up only the type. The bezel, background
// and neighboring sets never jump, and the signal stays monochrome.
float titleSignal(int id,vec2 uv,float lod,float syncError,float grain){
 vec2 c=uv-.5;
 vec2 coord=.5+c*(1.+.087*dot(c,c));
 float level=max(0.,lod+.28);
 float t=floor(clock*23.)+float(id)*91.;
 float amount=abs(syncError);
 float band=floor(coord.y*53.);
 float tear=hash(vec2(band,t));
 float drift=(hash(vec2(t,13.))-.5)*.042;
 float shift=amount*(drift+step(.46,tear)*(tear-.69)*.56);
 coord.x+=shift;
 float line=hash(vec2(floor(coord.y*163.),t+1.));
 float glyph=letters(id,coord,level);
 float bloom=letters(id,coord,level+2.1);
 float trail=letters(id,coord+vec2(.006+.044*syncError,0.),level+.85);
 float phosphor=.57*glyph+.18*bloom+.092*trail;
 phosphor*=1.-amount*.82*step(.68,line);
 phosphor+=amount*(.41*trail+.22*grain*step(.87,tear)*soft(c.y*9.));
 float raster=.943+.057*sin(coord.y*307.+.36*clock);
 return .022+.042*soft(length(c)*2.8)+phosphor*raster;
}
float colorRecovery(float id){
 if(id==releaseSignal.x)return ss(.45,1.,releaseSignal.y);
 return id==chosen.x?ss(.45*reception.y,1.,reception.x):0.;
}
vec3 channel(vec2 p,int bank,int i,vec2 uv,float lod){
 int id=stations[9*bank+i];
 // A powered-down tube only catches reflections from the room.
 if(id==-1)return vec3(.012);
 float seed=float(13*bank+i)*1.137;
 float tick=floor(clock*19.);
 float h=uv.y;
 float r=hash(floor(p*vec2(.83,1.1))+vec2(tick*19.,seed));
 float roll=fract(clock*.117+seed);
 float flyback=soft((roll-h)*52.);
 float line=hash(vec2(floor(p.y*.55)+seed,tick));
 // A steady title sits below the glass, independent of tuning and signal loss.
 if(id==6){
   bool lower=h>.49;
   vec3 coord=vec3(uv,float(2*COUNT+(lower?2:1)));
   float light=lower?builderLight:1.;
   float level=max(lod-.3,0.);
   float glyph=textureLod(exhibitMap,coord,level).a;
   float glow=textureLod(exhibitMap,coord,level+2.).a;
   vec3 phosphor=mix(vec3(.93,.97,1.),vec3(.52,.94,1.),ss(.47,.53,h));
   float raster=.96+.04*sin(h*265.);
   float black=.014+.017*soft(length(uv-.5)*3.)+.008*r+.006*flyback;
   float hoverGlow=chosen.y==6.?chosen.z:0.;
   return vec3(.57,.84,1.)*(black+.046*hoverGlow)+phosphor*light*raster*(.87*glyph+(.16+.18*hoverGlow)*glow);
 }
 // A faint monochrome status, with a slow, independent phosphor sweep.
 if(id<0){
   vec2 q=(uv-.5)*vec2(sizeCRT.x/sizeCRT.y,1.);
   float small=1.-ss(95.,140.,sizeCRT.y);
   vec2 statusUV=.5+q*vec2(.75,1.)*(1.32-.21*small);
   float level=max(1.1+small*.86,lod);
   float glass=.021+.024*soft(length(q)*2.4)+.016*r+.007*line+.013*flyback;
   float gain=(.44+.12*small+.048*flyback)*(.93+.07*sin(p.y*2.2));
   float echo=0.;
   if(int(statusLoss.x)==9*bank+i){
     // A loss of horizontal lock, then a weaker echo as the tube recovers.
     float t=statusLoss.y;
     float tear=ss(0.,.12,t)*(1.-ss(.29,.58,t));
     float after=ss(.48,.63,t)*(1.-ss(.70,1.,t));
     float loss=tear+.47*after;
     float strip=hash(vec2(floor(statusUV.y*38.),tick+seed));
     float band=soft((uv.y-.32-.59*t)*14.);
     float slip=(strip-.5)*.23+(line-.5)*.032+.043*band;
     statusUV.x+=loss*slip;
     // Keep the sweep in the signal layer, beneath the glass reflections.
     glass+=loss*(.019+.027*r+band*(.14*r+.046*line));
     gain*=1.-.79*soft((t-.35)*9.)*tear+.36*after-.4*loss*step(.72,line);
     vec2 ghost=statusUV+vec2(.046*loss,-.005);
     echo=.16*loss*textureLod(exhibitMap,vec3(ghost,float(2*COUNT)),level+.6).a;
   }
   float glyph=textureLod(exhibitMap,vec3(statusUV,float(2*COUNT)),level).a;
   float phosphor=glyph*gain+echo;
   return vec3(.92,.99,1.)*(glass+phosphor);
 }
 float selected=chosen.x;
 float live=float(float(id)==selected);
 bool leaving=float(id)==releaseSignal.x;
 bool tuned=live>.5||leaving;
 float hover=leaving?releaseSignal.y:chosen.y==float(id)?chosen.z:0.;
 float change=live*action.x*(1.-ss(.05,.47,action.z));
 float sync=change*soft((fract(tune.x*1.2+.06)-h)*7.);
 float glitch=ss(.982,.999,hash(vec2(floor(clock*4.6),seed+7.7)))*soft((h-.35-.18*sin(clock*19.))*21.);
 float interference=max(sync,glitch);
 // A band of RF noise rolls through once before the color decoder locks.
 float phase=leaving?releaseSignal.y:reception.x;
 float burst=leaving?1.:live*reception.y;
 float sweep=soft((h-(phase*1.86-.17))*5.4);
 float snow=burst*ss(0.,.10,phase)*(1.-ss(.45,.75,phase));
 if(leaving)snow*=.78;
 float slip=(line-.5)*(interference*.12+snow*(.025+.068*sweep));
 uv.x+=slip;
 float edge=1.-ss(.396,.531,length((uv-.5)*vec2(.83,.72)));
 float colorLock=colorRecovery(float(id));
 vec2 cue=titleCue[id];
 float reveal=tuned?ss(.085,.43,phase):0.;
 vec3 image=projectImage(id,uv,lod);
 float gray=luma(image);
 // Quiet silhouettes fill the pauses between names. Neither the random
 // schedule nor a title tear may interrupt an established color preview.
 float idle=.019+.49*gray*(.935+.065*sin(p.y*2.15));
 if(cue.x>0. && reveal<1.){
   float loss=cue.y;
   if(tuned)loss+=snow*(leaving?-.83:.83);
   float nameSignal=titleSignal(id,uv,lod,clamp(loss,-1.,1.),r);
   idle=mix(idle,nameSignal,cue.x);
 }
 vec3 signal=vec3(idle);
 {
   // A little original colour survives in the standby phosphor. The title
   // stays neutral and the complete image still tunes in on hover.
   vec3 phosphor=(id==1||id==5)?vec3(1.02,.96,1.17):
     id==2?vec3(.75,1.06,1.26):id==7?vec3(.68,1.22,1.04):vec3(.98,1.02,1.13);
   vec3 colour=.69*mix(gray*phosphor,image,.48)*(.94+.06*sin(p.y*2.15));
   if(id==2){
     vec2 local=(uv-.5)*vec2(sizeCRT.x/sizeCRT.y,1.);
     vec3 phosphor=mix(oneBlue,oneCyan,ss(-.14,.14,local.x));
     float ring=soft((length(local)-.39)*18.);
     colour=colour*.74+phosphor*ring*(.13+.29*ss(.063,.279,abs(local.x)));
   }
   signal=mix(.007+colour,signal,cue.x);
 }
 if(tuned){
   vec3 picture=mix(vec3(gray)*.83,image*(1.04+.1*hover),colorLock);
   signal=mix(signal,picture,reveal);
   signal+=vec3(.005,.062,.094)*colorLock*(.48+.52*action.y)*edge;
 }
 if(tuned && phase<1.){
   float grain=hash(floor(p*vec2(.76,1.))+vec2(floor(clock*42.)*37.,seed));
   float rf=.028+.49*grain*grain+.067*line;
   signal=mix(signal,vec3(rf),snow*(.57+.39*sweep));
 }
 // A few analog lines lose sync on channel change, then settle.
 signal=mix(signal,vec3(.055+r*.28),.64*interference);
 signal*=.964+.036*sin(p.y*2.15)+.015*sin(clock*4.+seed);
 signal+=(r-.5)*.023+.009*flyback+.039*hover*edge;
 return max(signal,vec3(0.));
}

uniform bool drawingRig;
in vec3 P,N;
flat in int part,slot;
uniform highp sampler2DArray panels;
in vec2 frontUV;
flat in float curvature;
flat in int chassis;
uniform vec2 fadingStation;
uniform sampler2D skyline;
// Reflections from the opposite bays. Work in reflected view directions,
// so the skyline bends with the tube and stays still as its mount sways.
vec3 glassReturn(vec3 n,vec2 uv,float curve,vec3 spill){
 vec3 view=normalize(vec3(.78*vPosition.x,-.78*vPosition.y,1.));
 vec3 ray=reflect(view,n);
 vec2 eyeRay=rot(vec2(-ray.z,ray.x),azimuth-float(slot/9)*TAU/3.);
 float bearing=atan(eyeRay.y,eyeRay.x)+.24*(rack.x-793.)/793.;
 float elevation=-ray.y+.13*(398.-rack.y)/398.;
 float flatness=1.-ss(0.,.38,curve);
 float frost=chassis==4?1.:chassis==5?.63:chassis==2?.26:.05;
 float blur=.017+.083*frost;
 // A local pier between the two banks of windows. Their sill, upper
 // transom and mullions all share the same reflection projection.
 float x=abs(bearing)-.75;
 float h=elevation-.09+.13*sq(x);
 vec2 q=vec2(x,h);
 float opening=1.-ss(-blur,blur,box2(q,vec2(.42,.40)));
 float frame=1.-.91*soft((x+.18)/(.018+blur*.53))-.8*soft((x-.29)/(.012+blur*.5));
 frame*=1.-.86*soft((h-.224)/(.012+.46*blur));
 vec2 coord=vec2(.50-.31*bearing+.085*sin(float(slot/9)*TAU/3.),.46-.89*h);
 vec3 city=textureLod(skyline,clamp(coord,.002,.998),2.75+2.4*frost).rgb;
 float skyFade=ss(.07,.29,city.b+.08*h);
 vec3 daylight=mix(vec3(.055,.073,.095)+city*.53,
                    mix(vec3(.90,.877,.78),vec3(.39,.66,.92),ss(.05,.34,h)),skyFade);
 vec3 windows=mix(city*1.37+vec3(.044,.084,.132),daylight,sunlight);
 windows+=vec3(.42,.62,1.)*weather.w;
 float grazing=pow(1.-sat(dot(-view,n)),3.);
 float power=stations[slot]==-1?1.:stations[slot]<0?.76:.43;
 vec3 colour=windows*opening*frame*(.212-.125*frost+.27*grazing);
 // Soft bounce in the room, a ceiling light and a warm floor return.
 float ceiling=soft((elevation-.575+.115*x)/(.053+.15*frost));
 float floorGlow=soft((elevation+.41)/.094);
 colour+=vec3(.52,.71,.84)*(.035+.065*sunlight)*ss(-.31,.48,elevation);
 colour+=mix(vec3(.44,.78,.97),vec3(.95,.96,1.),sunlight)*ceiling*
         (.054+.112*sunlight)*soft((bearing+.35)*1.28);
 colour+=mix(vec3(.46,.16,.29),solar,sunlight)*floorGlow*.064*soft((bearing-.31)*1.8);
 // A matte coating spreads light across the LCD instead of forming
 // a sharp image. The steepest return occurs near the window side.
 float broad=soft((bearing+.26-.61*elevation)*2.5)*soft((elevation-.22)*2.3);
 colour+=flatness*mix(vec3(.028,.061,.078),vec3(.128,.154,.184),sunlight)*broad;
 colour+=spill*(.038+.14*opening)*soft(h*4.);
 vec3 base=mix(vec3(.038,.054,.056),vec3(.024,.028,.046),flatness);
 base*=.43+.88*sunlight+.29*soft(length(uv-.5)*3.);
 // Keep the phosphor area neutral. The thicker perimeter glass picks
 // up the colour of the surrounding light at oblique angles.
 vec3 total=(colour+base)*power;
 float edgeTint=ss(.28,.54,max(abs(uv.x-.5),abs(uv.y-.5)));
 return mix(vec3(luma(total)),total,.083+.82*edgeTint);
}
uniform sampler2D designCanvas;
uniform vec4 designFeed;
vec3 receiver(){
 int bank=slot/9,i=slot%9;
 vec3 n=normalize(N);
 vec2 halfSize=sizeCRT*.5;

 float key=max(0.,dot(n,normalize(vec3(-vPosition.x*1.4,-.91,-.38))));
 float rim=pow(max(0.,1.-abs(n.z)),2.);
 float skyBar=soft((n.y+.76)*6.)*ss(-.87,-.19,n.z);
 float haze=hash(floor(gl_FragCoord.xy))-.5;
 vec3 teal=vec3(.24,.47,.54);
 vec2 gap=(vPosition-crtOrigin)*vec2(5.9,7.6);
 vec3 lightSource=crtLight*exp(-dot(gap,gap));
 vec3 faceN=n*vec3(1.,-1.,1.);
 float exposure=.23+.77*soft((vPosition.x+.37)*3.2);
 vec3 metal=vec3(.016,.024,.036)+teal*(.12*key+.19*skyBar+.029*rim);
 metal+=skylight*exposure*(.108*diffuseKey(faceN)+.27*pane(reflect(vec3(0,0,1),faceN),.21));
 metal+=tungsten*.091*ss(.16,.73,vPosition.x)*ss(.02,.86,-n.x+.42*n.y);
 // Diffuse response on the shell and narrow grazing reflections on
 // its bevels. The phosphor image remains a separate emissive material.
 vec4 lamp=traffic[bank];
 vec2 gapLamp=rack-lamp.xy;
 vec3 incidence=normalize(vec3(-gapLamp,170.));
 float diffuse=sat(dot(n,incidence));
 float polish=pow(sat(dot(n,normalize(incidence-vec3(0.,0.,1.17)))),10.);
 float spread=soft(gapLamp.x/387.)*soft(gapLamp.y/505.);
 vec3 spill=railTint(lamp.w)*lamp.z*spread;
 float flyby=float(bank==int(flightBank))*soft((rack.x-courier.x)/225.)*soft((rack.y-courier.y)/240.);
 metal+=vec3(.28,.57,.69)*courier.z*flyby*(.11+.67*key+.16*rim);
 metal+=vec3(.54,.72,1.)*weather.w*(.067*key+.26*rim*key+.14*skyBar);
 float edgeSun=ss(.07,.94,n.x*sign(-vPosition.x)-.68*n.y);
 metal+=sunlight*(vec3(.102,.116,.123)+solar*(.29*key+.17*edgeSun+.41*skyBar+.32*rim*key));
 metal+=spill*(.083+.36*diffuse+.30*polish);
 if(part>=4){
   vec3 cord=vec3(.004,.009,.015)+teal*(.139*key+.31*pow(key,14.)+.061*rim);
   cord+=vec3(.082,.028,.05)*max(0.,n.y)*ss(.12,.62,.32-vPosition.y);
   cord+=skylight*weather.w*(.26*pow(key,7.)+.07*rim);
   cord+=sunlight*(vec3(.041,.05,.059)+solar*(.14*key+.19*pow(key,11.)));
   return (cord+.08*lightSource*key+spill*(.035+.23*diffuse))*(.86+.18*haze);
 }
 vec3 paint=chassis==0?vec3(.49,.24,.107):chassis==1?vec3(.90,.818,.664):
   chassis==3?vec3(.16,.46,.48):chassis==4?vec3(.70,.73,.76):
   chassis==6?vec3(.30,.275,.264):vec3(.20,.236,.282);
 // Finish variation is fixed to the object. Reserve high contrast for
 // machined edges rather than individual grains in the paint.
 vec2 grainUV=P.xy+vec2(81.7*float(slot),P.z*.87);
 float grain=noiseAt(grainUV*.78);
 float age=.61*noiseAt(grainUV*.057)+.39*noiseAt(grainUV*.29)-.5;
 float wear=chassis==5?.05:chassis==4?.21:.67;
 float gloss=chassis==3?1.:chassis==1?.21:chassis==4?.42:.61;
 vec3 incidentView=normalize(vec3(vPosition.x*.68,vPosition.y*.68,1.));
 vec3 bounce=reflect(incidentView,faceN);
 vec3 highlight=windowSpec(bounce,.16-.13*gloss)*(.08+.21*gloss);
 vec3 ambient=mix(vec3(.158,.204,.247),vec3(.49,.53,.59),sunlight);
 float falloff=1.14-.31*frontUV.y+.12*frontUV.x*sign(-vPosition.x);
 vec3 surface=paint*(ambient+.21*key+.09*sunlight)*falloff+metal*.41+highlight;
 surface*=1.+wear*(age*.23+.10*(grain-.5));
 if(part>=2){
   vec3 side=surface*(part==2?.62:.42);
   float z=P.z/sizeCRT.y;
   float vent=ss(.15,.21,z)*(1.-ss(.42,.46,z));
   float slits=ss(-.3,.20,cos(P.y*1.21))*ss(.42,.85,abs(n.x));
   if(chassis==3){
     side+=vec3(.011,.065,.075)*(.51+rim+skyBar);
     side*=.96+.04*cos(P.z*1.14);
   }else if(chassis==0){
     side*=.68+.52*noiseAt(P.yz*vec2(.68,.032));
   }else if(chassis!=5)side*=1.-.76*vent*slits;
   side*=1.-.55*soft((z-.134)*51.);
   side+=vec3(.07,.026,.032)*max(0.,n.y)*ss(0.,.18,-vPosition.y);
   return side*(1.+haze*.06)+lightSource*.041;
 }
 if(part==1){
   vec3 edge=surface*(.75+.22*key);
   edge+=vec3(.25,.62,.83)*(.075+.077*key)*(1.-sunlight)*rim;
   edge+=metal*(.22+.29*gloss)*pow(key,6.);
   return edge+lightSource*.063+.009*(grain-.5);
 }
 vec2 uv=P.xy/sizeCRT+.5;
 vec2 centered=uv-.5;
 float radius=curvature*sizeCRT.y;
 float curve=chassis==5||chassis==4?0.:chassis==2?.42:1.;
 vec2 d=abs(P.xy)-halfSize+radius;
 float aperture=length(max(d,0.))+min(max(d.x,d.y),0.)-radius;
 vec3 pattern=texture(panels,vec3(frontUV,float(slot))).rgb;
 const float widths[7]=float[7](.061,.075,.05,.062,.027,.011,.063);
 float edgeWidth=widths[chassis];
 float lipDepth=aperture/(edgeWidth*sizeCRT.y);
 float recess=1.-ss(.82,1.08,lipDepth);
 float cavity=ss(.12,.88,lipDepth);
 pattern*=1.+wear*(age*.37+.084*(grain-.5));
 vec3 bezel=pattern*(ambient+.091*sunlight+.13*key+metal*.18)*falloff;
 bezel+=highlight+metal*(.022+.175*rim)+lightSource*(.041+.08*recess);
 bezel*=mix(1.,.31+.69*cavity,recess);
 bezel+=recess*ss(.23,.51,lipDepth)*vec3(.074,.083,.103)*ss(.04,.53,centered.y);
 bezel+=vec3(.18,.33,.46)*.16*(1.-sunlight)*ss(.30,.53,-centered.y);
 bezel+=vec3(.67,.82,1.)*soft((lipDepth-.92)*11.)*(.025+.083*key);
 bezel+=.008*haze;
 if(chassis!=5&&stations[slot]!=-1){
   vec2 led=chassis==0?vec2(.88,.591):chassis==1?vec2(.186,.876):
             chassis==2?vec2(.57,.91):chassis==3?vec2(.61,.891):
             chassis==4?vec2(.586,.949):vec2(.66,.887);
   vec2 bulb=(frontUV-led)*sizeCRT;
   bezel+=vec3(.62,.207,.057)*(.79*soft(length(bulb)*.96)+.19*soft(length(bulb)*.27));
 }
 bezel+=.46*(1.-sunlight)*metal*rim+vec3(.08,.13,.21)*key*.24;
 if(aperture>1.)return bezel;
 uv+=centered*dot(centered,centered)*.074*curve;
 vec4 top=faces[2*i],bottom=faces[2*i+1];
 vec2 tex=mix(mix(top.xy,top.zw,uv.x),mix(bottom.xy,bottom.zw,uv.x),uv.y);
 float lod=max(0.,log2(max(.1,length(fwidth(tex))*.57)));
 vec3 image=channel(tex,bank,i,uv,lod);
 image*=1.-.43*ss(.22,.53,dot(centered,centered));
 // Occlusion from the lip darkens the upper edge more than the sill.
 float depth=-aperture;
 float shade=.34+.66*ss(0.,1.6+sizeCRT.y*(.02+.057*curve)*(1.-.68*centered.y),depth);
 vec3 reflected=glassReturn(n,uv,curve,spill);
 reflected*=1.+.056*age+.037*(grain-.5);
 // Internal reflection at the sealed perimeter, strongest at grazing angles.
 float edgeLight=ss(.09,.5,-centered.y-.42*centered.x)*(.22+.78*ss(.15,.56,abs(centered.x)));
 reflected+=vec3(.57,.79,.9)*curve*(.068+.14*sunlight)*edgeLight*
            (soft((depth-2.5)*.84)+.39*soft((depth-5.)*.19));
 image=image*shade+reflected*(.26+.74*shade);
 image+=vec3(.076,.091,.108)*curve*soft((depth-2.1)*1.18)*ss(.09,.52,centered.y);
 if(slot==2 && designFeed.x>0.){
   // The canvas lives in tube coordinates. The glass takes on reflections
   // and a fine raster only as the lens clears the front of the cabinet.
   float glass=designFeed.y;
   vec2 page=.5+centered*designFeed.zw*(1.+glass*dot(centered,centered)*.088);
   vec3 canvas=texture(designCanvas,page).rgb;
   float row=uv.y*212.;
   float raster=cos(TAU*row)*(1.-ss(.18,.62,fwidth(row)));
   float edge=smoothstep(.08,.51,dot(centered,centered));
   vec3 signal=canvas*vec3(.897,.966,1.)*(.95+.043*raster-.25*edge);
   signal*=shade*(1.-.16*glass);
   signal+=reflected*.69+vec3(.04,.073,.087)*soft(3.1*(centered.y+.35+.29*centered.x));
   image=mix(image,mix(canvas,signal,glass),designFeed.x);
 }
 return mix(image,bezel,ss(-.55,.58,aperture));
}
`,Ta=`// The plate supplies the phosphor images and distressed floor.
// The entire centre is a live stage: no baked pointer, beads or pool.
uniform float halfFov;
uniform float portraitRoom;
uniform vec4 caster;
uniform vec2 screenGlow;
uniform float pointerShade;
uniform vec3 slabs[40];
vec2 cursorOcclusion(vec2 point){
 vec3 hit=vec3(point,1.);
 float stone=0.,glass=0.;
 for(int i=0;i<5;i++){
   float edge=-1.;
   for(int j=0;j<8;j++)edge=max(edge,dot(slabs[8*i+j],hit));
   if(i==0)stone=1.-ss(-.007,.042,edge);
   else glass=max(glass,1.-ss(.0,.025,edge));
 }
 return vec2(stone,glass*(1.-stone));
}
vec3 stageLight(vec2 p){
 vec2 uv=(p-vec2(793,496))/992.;
 float cloud=fBm(uv*vec2(7.,9.)+clock*vec2(-.049,.017));
 float w=soft((uv.x+.029*look.x)*4.3);
 float cone=soft((uv.y+.53)*3.)*soft(uv.x*6.2);
 float fog=soft((uv.y-.19)*7.)*(.64+.69*cloud);
 vec3 base=vec3(.013,.045,.060)+vec3(.003,.080,.089)*w;
 base+=vec3(.05,.26,.267)*cone;
 base+=vec3(.024,.098,.111)*w*soft((uv.y-.015)*4.3)*(.68+.48*cloud);
 base+=vec3(.084,.106,.122)*fog;
 base+=vec3(.10,.017,.052)*soft((uv.x+.21)*7.)*fog;
 return base;
}
// Three bays overlook different districts. Texture coordinates are in
// panorama pixels. Distant architecture lags behind the nearer TV rig.

vec2 panorama(float x,float y,int bank){
 float center=bank==0?472.:bank==1?1260.:1684.;
 float offset=sin(azimuth-float(bank)*TAU/3.)*78.+look.x*9.;
 return vec2(center+x*mix(1.,.73,portraitRoom)-offset,y-6.*look.y)/vec2(2172.,724.);
}
// Relight the original panorama without moving any rooftops or rails.
// Atmospheric perspective is strongest beyond the first row of apartments.
vec3 sunnyCity(vec3 raw,vec2 px,float warm){
 float y=px.y;
 float horizontal=px.x-288.;
 vec2 d=vec2(horizontal,y-141.);
 float radius=length(d);
 float terrace=ss(0.,385.,y);
 float horizon=ss(.157+.119*terrace,.239+.162*terrace,raw.b);
 float sky=ss(.123+.102*terrace,.214+.142*terrace,raw.g)
         *(1.-ss(202.,422.,y))*(1.-warm);
 float tower=1.-ss(18.,34.,abs(px.x-689.));
 sky*=1.-tower*(1.-ss(209.,293.,y));
 // Protect the shaded foreground facade and the tank from sky fill.
 float tenements=(1.-ss(247.,264.,px.x))*ss(39.+.44*px.x,65.+.53*px.x,y);
 sky*=1.-.92*tenements;
 float cloud=fBm(px*vec2(.0034,.013)+vec2(-.042*clock,0.));
 float cirrus=ss(.39,.73,cloud+.10*noiseAt(px*vec2(.007,.042)-.04*clock));
 vec3 air=mix(vec3(.285,.589,.879),vec3(1.,.886,.713),ss(18.,317.,y));
 air=mix(air,vec3(1.,.975,.914),.81*cirrus);
 float sunHaze=soft(radius/251.);
 air=mix(air,vec3(1.,.906,.706),.85*sunHaze);
 float lightness=dot(raw,vec3(.33,.55,.12));
 float facade=pow(max(.0,lightness),.68);
 float depth=ss(.032,.27,raw.b)*(.31+.69*(1.-ss(285.,639.,y)));
 vec3 block=vec3(.063,.094,.147)+facade*vec3(.91,.913,.858);
 block+=depth*vec3(.173,.192,.211);
 block+=vec3(.15,.12,.07)*ss(.20,.53,raw.b)*horizon;
 block=mix(block,vec3(.275,.298,.32)+solar*.19*raw.r,warm);
 vec3 day=mix(block,air,sky);
 day+=vec3(1.,.615,.244)*(.146*sunHaze+.105*soft(radius/81.));
 day+=vec3(1.,.90,.55)*.110*soft(radius/42.);
 day=expose(day);
 day=mix(day,vec3(1.,1.,.978),1.-ss(15.,18.,radius));
 return min(day,vec3(1.));
}
vec3 district(vec2 p,int bank,float lod){
 float x=p.x-793.;
 vec2 uv=panorama(x,p.y,bank);
 vec3 city=textureLod(skyline,uv,.54+lod).rgb;
 vec3 raw=city;
 float warm=ss(.024,.19,city.r-city.b);
 // Sparse domestic lights breathe independently, with no global flash.
 float phase=hash(floor(uv*vec2(131.,62.)))*TAU;
 city*=1.+warm*.13*sin(.64*clock+phase);
 float contrast=1.-.29*soft(x/188.);
 city*=contrast*mix(vec3(.64,.73,.79),vec3(.53,.50,.45),warm);
 vec4 lamp=traffic[bank];
 vec2 px=uv*vec2(2172.,724.);
 vec2 localPoint=vec2(x,p.y);
 vec2 delta=localPoint-lamp.xy;
 city=inhabitants(city,px,warm);
 city=nightSky(city,px,bank,warm,lod);
 if(sunlight>.0)city=mix(city,sunnyCity(raw,px,warm),sunlight);
 city=railway(city,px,localPoint,bank);
 city=aircraft(city,localPoint,bank);
 city+=railTint(lamp.w)*lamp.z*soft(delta.x/193.)*soft(delta.y/262.)*(.029+.18*ss(.07,.31,luma(city)));
 city=drizzle(city,localPoint,uv,lod,bank);
 // Overcast night sky and the lit edges of the roofs share the same
 // high left opening. Keep the silhouettes crisp against the sky.
 float opening=soft((x+218.+.22*p.y)/213.)*soft((p.y-84.)/257.);
 float skyMask=ss(.041,.208,city.b)*(1.-warm);
 city*=mix(mix(.80,.94,warm)+.22*opening,1.,sunlight);
 city+=(1.-sunlight)*skylight*windowKey.w*skyMask*(.196*opening+.038*soft((p.y-128.)/248.));
 city+=(1.-sunlight)*tungsten*warm*.075*ss(.04,.28,city.r);
 {
   float blue=ss(.015,.14,city.b-city.r);
   float lit=ss(.043,.42,city.r)*warm;
   vec3 chilly=city*mix(vec3(.90,1.005,1.12),vec3(.735,1.0,1.168),blue);
   chilly.b+=.047*blue*ss(.15,.45,city.b);
   vec3 interior=city*vec3(1.42,1.26,.99)+vec3(.092,.042,.009)*lit;
   city=mix(city,expose(mix(chilly,interior,warm)),1.-sunlight);
 }
 return city;
}
vec3 studioView(vec2 p,int bank,float lod){
 float x=p.x-793.,dx=abs(x);
 float opening=mix(bank==0?449.:bank==1?478.:490.,714.,portraitRoom);
 float edge=opening-dx;
 float sill=710.+9.*sq(x/793.);
 float base=p.y-sill;
 vec3 wall=stageLight(p)*(.72-.21*ss(300.,646.,dx));
 wall+=sunlight*(vec3(.102,.117,.144)+vec3(.213,.186,.153)*soft(edge/158.));
 if(edge>-24.){
   vec3 city=district(p,bank,lod);
   float falloff=ss(-5.,126.,edge)*ss(-59.,172.,p.y);
   falloff=mix(falloff,ss(3.,42.,edge),sunlight);
   wall=mix(wall,city,mix(.96,1.,sunlight)*falloff);
   // Recessed vertical steel jambs, deep in the shadow of each rack.
   wall*=.22+.78*ss(10.,43.,abs(edge));
   wall+=vec3(.039,.094,.114)*soft((edge-11.)/1.6);
   wall+=vec3(.026,.048,.051)*soft((edge-15.)/2.);
 }
 wall+=sunlight*solar*(.45*soft((edge-9.)/2.7)+.17*soft((edge+16.)/54.));
 vec4 lamp=traffic[bank];
 float gap=x-lamp.x;
 vec3 shaft=railTint(lamp.w)*lamp.z;
 // Light refracted by the fluted return of the window frame.
 float bounceSide=soft(gap/370.)*soft((p.y-lamp.y)/390.);
 float rib=.85+.15*cos(edge*.38);
 wall+=skylight*weather.w*(.18*soft((edge-10.)/7.)+.046*soft(edge/65.));
 wall+=shaft*bounceSide*(.38*soft((edge-10.)/3.)+.115*soft((edge+22.)/65.)*rib+.052*soft((edge+93.)/136.));
 // Reflected spill behind the tuned CRT, with slow changes in exposure.
 vec2 spill=(vPosition-crtOrigin)*vec2(5.1,5.5);
 wall+=crtLight*exp(-dot(spill,spill))*(.175+.038*sin(2.3*clock))*(1.-ss(-120.,85.,edge));
 if(bank==int(flightBank))wall+=vec3(.105,.235,.27)*courier.z*soft((x-courier.x)/125.)*soft((p.y-courier.y)/140.)*soft(edge/46.);
 float lag=sin(clock*.94-.53)+.44*sin(clock*1.38+.65);
 float wire=p.y-133.-3.8*lag-3.*look.y+.00148*sq(p.x-806.-look.x*10.-6.*lag-8.*sin(3.*azimuth));
 if(p.y<150.&&dx<331.){
   wall*=1.-.89*soft(wire/1.42);
   wall+=vec3(.057,.117,.115)*soft((wire-1.32)/.73);
 }
 if(p.y<0.)wall*=exp(p.y*.006);
 if(base< -12.)return wall;
 float bounce=.36+.64*soft(dx/436.);
 vec3 steel=vec3(.012,.028,.039);
 steel+=vec3(.037,.09,.106)*bounce*(.62+.38*noiseAt(p*.31))*soft((base-2.)/3.5);
 steel+=vec3(.058,.097,.12)*bounce*soft((base-4.)/1.1);
 steel+=shaft*soft(gap/178.)*(.25*soft((base-3.)/1.65)+.064*soft(base/9.));
 steel+=sunlight*(vec3(.07,.084,.098)+solar*.45*soft((base-4.)/2.)*bounce);
 steel*=1.-.64*ss(8.,21.,base);
 return mix(wall,steel,ss(-10.,0.,base));
}
// Intersect the same ground plane used by the mercury, then rotate the
// hit into room space. Only the bare concrete is sampled near the pool.
vec3 groundPlane(vec2 v,vec2 world,float lod){
 vec2 grain=world*vec2(3.,4.);
 float detail=.51+.62*fBm(grain*11.)+.32*noiseAt(grain*68.);
 float wash=soft((v.x+.124)*3.3);
 float warmLight=soft((v.x-.302)*9.);
 vec3 tint=vec3(.024,.034,.044)+vec3(.024,.052,.069)*wash+vec3(.043,.019,.010)*warmLight;
 float strip=877.+107.*(1.-exp(-max(0.,-v.y-.24)*8.));
 // The broad wash is a reflection. Concrete detail stays in room space.
 vec3 surface=setAt(vec2(793.+v.x*760.,strip),max(lod,3.));
 float lampX=crtOrigin.x*(.77+.31*(-v.y-.28));
 float reflection=soft((v.x-lampX+.008*(detail-1.))*8.1)*soft((v.y+.295)*5.6);
 float glints=.28+.72*noiseAt(vec2(44.,262.)*world);
 vec3 ground=(tint+.10*surface+crtLight*.182*reflection*glints)*detail;
 return ground*(1.-.87*ss(.42,.92,-v.y));
}
void main(){
 if(drawingRig){
   float h=496.-(vPosition.y-layoutCRT.z)*layoutCRT.y;
   float fade=part>=4&&part<8?ss(.046,.185,layoutCRT.z)*ss(712.,784.,h):0.;
   // Leads and cabinet share a slot. Never let an invisible set write depth.
   float alpha=part<4&&stations[slot]==int(fadingStation.x)?fadingStation.y:1.;
   if(alpha<=0.)discard;
   frag=vec4(receiver(),alpha*(1.-fade));
   return;
 }
 vec2 v=vPosition;
 float turn=atan(2.*v.x*layoutCRT.x/layoutCRT.w*tan(halfFov))/(2.*halfFov)+azimuth*3./TAU;
 float sector=floor(turn+.5);
 vec2 p=vec2(793.+tan((turn-sector)*2.*halfFov)*layoutCRT.w/(2.*tan(halfFov)),496.-(v.y-layoutCRT.z)*layoutCRT.y);
 int bank=int(mod(sector,3.));
 float lod=max(0.,log2(max(.1,length(fwidth(v)*layoutCRT.xy)*.65)));
 float stretch=ss(.046,.185,layoutCRT.z);
 vec2 ground=vec2(793.+v.x*992.,496.-v.y*992.);
 // The wall keeps its own contrast and focus as it passes behind the model.
 vec3 c=studioView(p,bank,lod);
 if(stretch>0.){
    vec3 backdrop=stageLight(ground);
    backdrop*=.51-.24*soft((ground.y-15.)/208.);
    float recess=soft((v.x+.161-.44*v.y)*5.)*soft((v.y-.24)*2.6);
    backdrop+=skylight*recess*.074*windowKey.w;
    backdrop+=sunlight*(vec3(.122,.143,.161)+solar*(.32*recess+.114*soft((v.x+.036-.51*v.y)*8.)));
    float raised=mix(ss(708.,779.,p.y),ss(719.,759.,p.y),ss(.256,.526,layoutCRT.z));
    c=mix(c,backdrop,stretch*raised);
 }
 // The recessed sill meets one continuous floor. Reflections break up
 // in the rough concrete and stretch towards the viewer.
 float dy=p.y-710.-9.*sq((p.x-793.)/793.);
 float floorMix=mix(ss(21.,30.,dy),ss(.17,.274,-v.y),stretch);
 if(floorMix>0.){
   // The floor, the quartz and both shadows use one ray-plane hit.
   float depth=.310944/max(.12,-v.y);
   vec2 hit=vec2(v.x*depth,(depth-1.)/.612);
   vec2 floorXZ=rot(hit,-azimuth);
   vec3 floorLight=groundPlane(v,floorXZ,lod);
   float dx=abs(p.x-793.);
   float dist=max(0.,dy-25.);
   vec2 fine=floorXZ*vec2(139.,231.);
   float grain=mix(noiseAt(fine),.5,.82*ss(.68,2.4,length(fwidth(fine))));
   float ripple=noiseAt(floorXZ*vec2(37.,78.));
   float fade=exp(-dist*.008)*(1.-ss(294.,460.,dx*mix(1.,.65,portraitRoom)))*(1.-stretch);
   if(fade>.002){
     vec2 uv=panorama(p.x-793.+(grain-.5)*18.+(ripple-.5)*8.,684.-dist*.84+38.*(grain-.5),bank);
     vec3 city=textureLod(skyline,uv,2.6+lod+dist*.009).rgb;
     floorLight+=city*fade*(.55+.71*weather.x)*(.12+.61*grain+.41*ripple);
   }
   // Wet aggregate spreads the reflection vertically. Its broken
   // highlights stay on the ground rather than moving with the light.
   vec4 lamp=traffic[bank];
   float d=mix(dist,max(0.,-v.y-.18)*1030.,stretch);
   float offsetFromLamp=p.x-793.-lamp.x*(.8+.00058*d);
   float rough=.62*grain+.38*ripple-.50;
   float film=offsetFromLamp+rough*(38.+.31*d);
   float glint=soft(film/(38.+.18*d))*(.16+.84*grain*grain);
   float back=soft(film/(121.+.31*d))*(.38+.36*ripple);
   float footprint=soft((d-94.)/158.)*(1.-ss(495.,755.,dx));
   float penumbra=soft((offsetFromLamp-.2*d)/167.)*soft((d-77.)/105.);
   floorLight*=1.-.22*lamp.z*penumbra;
   floorLight+=lamp.z*railTint(lamp.w)*footprint*(.45*glint+.19*back);
   if(bank==int(flightBank)){
     float returnX=p.x-793.-courier.x*(.86+.00048*d)+30.*rough;
     floorLight+=vec3(.075,.158,.184)*courier.z*soft(returnX/69.)*soft((d-80.)/102.)*grain;
   }
   float occlusion=.44*soft((dx-547.)/202.)*soft((p.y-790.)/29.);
   floorLight*=(1.-occlusion)*mix(.22+.78*ss(21.,117.,dy),1.,stretch);
   if(bank==0 && stretch<1.){
     float paper=(1.-ss(99.,121.,abs(p.x-309.)))*(1.-ss(22.,36.,abs(p.y-817.)));
     floorLight=mix(floorLight,setAt(p,lod),paper*(1.-stretch));
   }
   // Broad light crossing the concrete, interrupted by the suspended
   // volume. Narrower, darker footprint as the mass approaches the ground.
   float z=(-v.y-.31);
   float x=(p.x-793.)/layoutCRT.x+.14-.69*z+.038*rough;
   float streak=soft(x/.092)+.51*soft((x+.139)/.035);
   float grit=.18+.78*grain*grain+.28*ripple;
   float skylobe=soft(x/.34)*soft((z-.01)/.17)*(1.-ss(480.,785.,dx));
   floorLight+=skylight*windowKey.w*(.128*skylobe+.21*streak*soft(z/.25))*grit;
   floorLight+=tungsten*.136*soft(((p.x-793.)/layoutCRT.x-.301+.32*z+.029*rough)/.067)*soft(z/.22)*grit;
   float tall=ss(.024,.168,caster.y);
   vec2 delta=vec2(v.x-caster.x,z);
   vec2 footprintXY=(delta-vec2(-.164*windowKey.x,.022)*tall)/vec2(.155+.071*tall,.038+.049*tall);
   float shade=exp(-dot(footprintXY,footprintXY));
   floorLight+=skylight*(.26*weather.w+.047*weather.x)*skylobe*grit;
   if(sunlight>.0){
     float axis=floorXZ.x+.14+.3973*floorXZ.y;
     float beam=ss(-.29,-.22,axis)*(1.-ss(.20,.26,axis));
     beam*=1.-.83*ss(.069,.09,axis)*(1.-ss(.11,.14,axis));
     float glimmer=soft((axis+.052+.019*rough)/.083);
     float sillFade=1.-ss(.64,1.35,length(floorXZ));
     float bounce=soft((axis+.038*rough)/.34)*soft((z-.01)/.17);
     vec3 stone=vec3(.139,.168,.197)*(.71+.58*grain);
     vec3 sunPatches=solar*(beam*(.39+.15*ripple)+.58*glimmer*grit+.174*bounce)*sillFade;
     floorLight=mix(floorLight,expose(stone+sunPatches+.25*floorLight),sunlight);
   }
   if(pointerShade>.0){
     vec2 blocked=cursorOcclusion(hit)*pointerShade*(.46+.54*ss(.13,.46,floorLight.r));
     floorLight*=1.-.69*blocked.x-vec3(.49,.34,.24)*blocked.y;
     floorLight+=vec3(.0,.053,.070)*blocked.y;
   }
   floorLight*=1.-(.71-.57*pointerShade)*shade*caster.z*caster.w;
   floorLight*=1.-.42*soft(delta.x/.211)*soft(delta.y/.034)*caster.z;
   floorLight+=screenGlow.x*vec3(.054,.038,.16)*soft((v.x-screenGlow.y)/.26)*soft((z-.058)/.083)*(.21+.79*grit);
   {
     // Broken window light on the wet concrete. Match the existing ground plane.
     float rippleKey=ss(.31,.89,grain)*(.48+.68*ripple);
     float coldLine=soft((x+.134)/.026)+.74*soft((x-.065)/.059);
     float warmLine=soft(((p.x-793.)/layoutCRT.x-.313+.32*z+.034*rough)/.034);
     vec3 reflected=vec3(.115,.48,.89)*coldLine*windowKey.w+tungsten*warmLine*.76;
     floorLight=mix(floorLight,floorLight*vec3(.86,.99,1.095)+reflected*.32*rippleKey*soft(z/.18),1.-sunlight);
   }
   c=mix(c,floorLight,floorMix);
 }
 c*=1.-.13*roomContrast;
 c+=.012*(hash(gl_FragCoord.xy)-.5);
 frag=vec4(max(c,vec3(0.)),1.);
}
`,za=`uniform float orbitBearing;
// The window stays in the room while the observer moves around it.
vec3 cursorSun(){
 vec2 horizontal=rot(vec2(-.294,.74),orbitBearing);
 return normalize(vec3(horizontal.x,1.,horizontal.y));
}
float arrow(vec2 p){
 float d=10.,s=1.;
 for(int j=0;j<7;j++){
   vec2 a=cutProfile[j],b=cutProfile[(j+1)%7],e=b-a,v=p-a;
   d=min(d,seg(p,a,b));
   bvec3 test=bvec3(p.y>=a.y,p.y<b.y,e.x*v.y>e.y*v.x);
   if(all(test)||!any(test))s=-s;
 }
 return s*d;
}
float monument(vec3 p){
 vec2 d=vec2(arrow(p.xy),abs(p.z)-coreZ);
 // A narrow flat lapidary bevel plus a very small honed edge.
 float shape=max(max(d.x,d.y)-.058,(d.x+d.y-.077)*.707107)-.003;
 float raw=ss(-.03,.06,p.y-.32*p.x+.015);
 float rough=raw==0.?0.:raw*(.045*(fBm((p.xy+vec2(.77,-.53)*p.z)*7.)-.5)+.011*(noiseAt((p.xy+vec2(-.41,.87)*p.z)*34.)-.5)); if(split<.00001)return shape+rough; float h=p.y-.284*p.x; float section=abs(fract(h*2.318+.062)-.5);float cut=(section-.505+.192*split)/2.417;return max(shape+rough,cut);
}
uniform vec2 bounds,lens;
// Silicate / clear quartz interface. All texture coordinates stay attached
// to the local volume, including on the opposite face of the rotating piece.
float flank(vec3 p,vec3 axis,sampler2D tex){
 vec2 side=vec2(p.y-.57*p.x+.26*p.z,p.z+.14*p.y+.16*p.x);
 return textureLod(tex,side*vec2(.44,.52)+.37,.62).r;
}
vec3 inclusion(vec3 rock,vec3 p,vec3 n,vec3 dir,vec3 scene,float grain){
 vec3 I=normalize(dir);
 vec3 V=localToCamera(reflect(I,n),rotation);
 float facing=sat(abs(dot(I,n)));
 float fres=pow(1.-facing,4.);
 float face=ss(.91,.999,abs(n.z));
 float part=p.y-.326*p.x+.052;
 vec2 tc=vec2(.5)+vec2(p.x,-p.y)/3.32;
 vec4 layer=textureLod(mineral,tc, .54);
 float b=part+.136*(fBm(p.xy*vec2(7.,18.)+.82)-.52)+.079*(grain-.43);
 float ridges=abs(fBm(p.xy*vec2(5.4,12.)+vec2(12.,-4.))-.52);
 float micro=hash(floor(p.xy*146.));
 vec3 feldspar=mix(vec3(.71,.418,.197),vec3(.995,.91,.736),grain);
 // Mixed Cycles illumination and real-time mineral sparkle, with the seam
 // kept irregular as the rock curves around the edge.
 float g=soft((ridges-.009)*106.)*ss(.315,.58,grain+.17*micro);
 vec3 basalt=mineralSkin(rock,p,n,V,grain,fres,face,part,b,g,ridges,feldspar,layer);
 float seam=soft(b*12.);
 float windowLight=soft((sunCoord(vPosition)+.058*look.x)*6.);
 float fleck=ss(.83,.996,micro)*soft((V.x+.32*look.x+sun.x)*7.);
 basalt+=daylightTint()*windowLight*(.45*fleck+.42*g+.12*fres+.065*facing);
 vec3 cameraN=localToCamera(n,rotation);
 float direct=sat(dot(cameraN,cursorSun()));
 float key=mix(diffuseKey(cameraN),.42*diffuseKey(cameraN)+.78*direct,sunlight);
 float fall=ss(-.19,.225,dot(vPosition,windowKey.xy));
 basalt*=vec3(.49,.61,.62)*(.44+.56*key+.39*fall);
 basalt=mix(basalt,basalt*vec3(1.31,1.08,.83)+vec3(.026,.029,.037)+solar*.157*key*fall,sunlight);
 basalt+=skylight*key*(.095*fall+.15*fres)+windowSpec(V,.24)*.11;
 basalt+=vec3(.011,.085,.094)*soft((b-.031)*12.);
 float rake=max(0.,dot(localToCamera(n,rotation),passingDirection()));
 float roll=soft((vPosition.x-.24*incident.x+.045*V.x)*6.);
 basalt+=passingLight()*(.21*rake*(.21+fres)+roll*(.059+.24*g+.35*fleck));
 basalt+=tungsten*.097*amber(V);
 if(b>.092)return basalt;
 // Move the transmitted ray to the opposite cut. A slanted facet can
 // leave through the side before reaching the back plane.
 vec3 T=refract(I,n,1./1.516);
 float ds=max(.0,min(1.6,(coreZ+.060-sign(T.z)*p.z)/max(.001,abs(T.z))));
 float d0=arrow(p.xy);
 vec3 exitPt=p+T*ds;
 if(arrow(exitPt.xy)>.058){
   float lo=0.,hi=ds;
   for(int i=0;i<6;i++){
     float m=(lo+hi)*.5;
     if(arrow(p.xy+m*T.xy)<.058)lo=m;else hi=m;
   }
   ds=hi;exitPt=p+T*ds;
 }
 float d1=arrow(exitPt.xy);
 float rail=abs(d1-.018);
 float chamfer=1.-face;
 float wall=1.-ss(.1,.56,abs(n.z));
 vec3 dirScreen=localToCamera(T-I,rotation);
 vec2 shift=(dirScreen.xy*.121+localToCamera(n,rotation).xy*.038)*min(1.,ds*3.+.27);
 vec2 q=(vPosition-lens+shift)/bounds+.5;
 vec2 pr=shift*(.043+.062*chamfer)/bounds;
 vec3 glass=vec3(textureLod(room,q+pr,0.).r,textureLod(room,q,0.).g,textureLod(room,q-pr,0.).b);
 vec4 core=textureLod(mineral,tc+vec2(T.x,-T.y)*.062,1.);
 vec3 through=mix(glass,core.rgb,core.a*.19);
 vec3 ice=through*exp(-vec3(.86,.53,.29)*ds);
 float angle=p.x*.78+p.y*.38+V.x*.51;
 float ribbon=p.y+.34*p.x-.23*V.y+.12*V.x;
 float wedge=ss(-.08,-.025,angle)*(1.-ss(.15,.34,angle));
 ice+=vec3(.049,.104,.177)*wedge;
 ice+=sky*(.172*soft((ribbon+.48)*11.)+.35*soft((ribbon+.57)*115.));
 ice*=1.-.39*soft((ribbon+.84)*6.)-.28*soft((angle+.22)*7.);
 vec3 spec=env(V);
 vec3 chroma=mix(vec3(.24,.5,.79),pigment(4.6*exitPt.y+2.7*exitPt.x+ds*4.9+1.35*V.x),.52);
 float facetDepth=(p.z+coreZ+.061)/.434;
 vec3 facet=vec3(.016,.032,.067)+.29*spec+.14*glass+chroma*(.195+.28*fres);
 vec3 edgeFilm=mix(vec3(.072,.126,.192),vec3(.262,.365,.495),ss(.16,.99,facetDepth));
 edgeFilm+=vec3(.125,.22,.29)*soft((facetDepth-.267)*12.)+.38*sky*soft((facetDepth-.153)*74.);
 edgeFilm+=vec3(.19,.238,.31)*soft((facetDepth-.85)*66.);
 edgeFilm+=.14*pigment(5.6*p.y+1.65*V.x+facetDepth*3.04)*soft((p.y+.77)*1.82);
 facet=mix(facet,edgeFilm+.148*spec,.81*wall);
 vec3 quartz=mix(ice,facet,.88*chamfer);
 quartz=mix(quartz,vec3(.018,.055,.099)+.23*chroma,.73*soft(rail*21.));
 quartz+=spec*(.042+.33*fres)+chroma*.36*soft((rail-.028)*68.);
 quartz+=vec3(.85,.945,1.)*.49*soft((d1-.012)*157.);
 quartz+=sky*.49*soft((d0-.016)*123.)+.35*light*soft((d0-.055)*142.);
 quartz=mix(quartz,facet,.86*wall);
 quartz+=passingLight()*(.18*fres+.33*chamfer)*roll;
 quartz+=.21*chroma*soft((d0+.018)*88.);
 // Localised inclusions in the specimen, rather than a screen overlay.
 for(int j=0;j<3;j++){
   vec2 uv=(p.xy+vec2(.79,.28)*p.z+T.xy*(.072+.122*float(j)))*float(13+j*11);
   float r=hash(floor(uv)+.28);
   vec2 l=fract(uv)-.15-.7*vec2(fract(r*187.),fract(r*682.));
   float rad=length(l*vec2(1.,1.28));
   float sparkle=ss(.71,.97,r)*(.72+.28*cos(clock*1.13+r*74.+V.x*3.));
   quartz+=sparkle*(vec3(.79,.91,1.)*soft(rad*14.)+.092*sky*soft(rad*4.));
 }
 // The internal fracture is parallax-correct at shallow angles.
 vec2 veinPt=p.xy+T.xy*.175;
 float branch=veinPt.y+.618+.191*veinPt.x-.153*sin(4.5*veinPt.x+1.3)-.026*(fBm(veinPt*26.)-.5);
 quartz+=face*vec3(.71,.867,1.)*(.29*soft(branch*191.)+.041*soft(branch*28.));
 quartz+=.083*face*pigment(branch*46.+3.)*soft((branch-.046)*17.);
 quartz=mix(quartz,edgeFilm+.145*spec+.13*glass,wall*.79);
  quartz*=.56+.28*key+.20*fall;
 quartz+=solar*sunlight*(.17*direct*chamfer+.46*pow(sat(dot(V,cursorSun())),45.));
 quartz+=skylight*.112*soft((d0-.048)*105.)+.086*sky*wall+windowSpec(V,.051)*.61+tungsten*amber(dirScreen)*.087;
 return expose(chilledQuartz(p,b,quartz,basalt,feldspar,seam));
}
// Use the floor camera for both the rigid body and the loose quartz.
vec3 stoneArrow(vec3 base,vec2 origin,float size,sampler2D stone){
 float unit=cursorUnit*size;
 vec3 o=cameraToLocal(vec3(-origin,-1./.612)/unit,rotation)+cursorAxis;
 vec3 dir=cameraToLocal(vec3(.612*vPosition,1.),rotation);
 vec3 safe=mix(vec3(.000001),dir,greaterThan(abs(dir),vec3(.000001)));
 vec3 boxA=(vec3(-1.05,-1.53,-.265)-o)/safe,boxB=(vec3(1.3,1.66,.265)-o)/safe;
 vec3 nearP=min(boxA,boxB),farP=max(boxA,boxB);
 float t=max(max(nearP.x,nearP.y),nearP.z);
 float last=min(min(farP.x,farP.y),farP.z);
 if(t>last)return vec3(-2.);
 vec3 p=o+dir*t;
 if(dot(p-dir*dot(p,dir)/dot(dir,dir),p-dir*dot(p,dir)/dot(dir,dir))>4.05)return vec3(-2.);
 for(int i=0;i<83;i++){
  p=o+t*dir;
  float d=monument(p);
  if(d<.0017){
    float z=t*unit-1./.612;
    gl_FragDepth=.5+.5*z/(1.+.612*z);
    vec3 e=vec3(.003,0,0);vec3 n=normalize(vec3(monument(p+e)-monument(p-e),monument(p+e.yxy)-monument(p-e.yxy),monument(p+e.yyx)-monument(p-e.yyx)));
    vec3 originalN=n;
    if(p.y-.326*p.x<-.188&&split<.001)return inclusion(vec3(0.),p,n,dir,base,.45);
    float a=rockMap(p,stone),b=rockMap(p*3.5,stone);
    float edgeRock=1.-ss(.24,.82,abs(n.z));
    vec3 axis=normalize(vec3(n.xy,.0001));
    float facets=flank(p,axis,stone);
    a=mix(a,facets,edgeRock);b=mix(b,flank(p*2.3,axis,stone),edgeRock);
    vec3 bump=vec3(rockMap(p+e*2.2,stone)-rockMap(p-e*1.8,stone),rockMap(p+e.yxy*1.8,stone)-rockMap(p-e.yxy*1.8,stone),0.);
    vec3 tangent=normalize(vec3(-axis.y,axis.x,.0001));
    vec3 chip=(flank(p+.012*tangent,axis,stone)-facets)*tangent+vec3(0.,0.,flank(p+e.yyx*4.,axis,stone)-facets);
    n=normalize(n-mix(bump*1.77,chip*2.45,edgeRock));
    vec3 viewN=localToCamera(n,rotation);
    float side=min(1.,diffuseKey(viewN));
    side=mix(side,.45*side+.68*sat(dot(viewN,cursorSun())),sunlight);
    side*=mix(.425+.315*abs(normalize(dir).z),1.,abs(originalN.z));float opposite=max(0.,dot(localToCamera(n,rotation),normalize(vec3(.93,-.28,.43))));
    float shine=pow(max(0.,1.-abs(dot(n,normalize(dir)))),3.);
    float tex=.56*a+.24*b+.2*fBm(p.xy*4.);
    vec3 lit=vec3(.63,.675,.79)*(.36+.69*tex)+vec3(.89,1.04,1.16)*(2.46*side)+vec3(1.,.54,.37)*.46*opposite;
    vec3 col=(tex*tex*1.92+.023)*lit+.108*sky+.18*shine;
    col+=skylight*pow(side,4.)*.38+pink*pow(opposite,5.)*.21;
    vec3 litNormal=localToCamera(n,rotation);
    col+=crtLight*(.07+.33*shine)*max(0.,dot(litNormal,normalize(vec3(crtOrigin,.29))));
    vec3 knee=max(col-.51,vec3(0.));col=min(col,vec3(.51))+.47*(1.-exp(-knee/.47));
    if(split>.01&&abs(fract((p.y-.284*p.x)*2.318+.062)-.5)>.499-.193*split){vec3 cutSurface=mix(base*.62+sky*.16+.19*env(reflect(normalize(dir),originalN)),vec3(.116,.149,.182)+vec3(.55,.59,.61)*tex,ss(-.07,.09,p.y-.32*p.x));
      cutSurface+=sky*.59*soft((abs(p.z)-coreZ-.047)*112.);
      return mix(col,cutSurface,ss(.74,.93,abs(originalN.y)));} return inclusion(col,p,originalN,dir,base,tex);
  }
  if(t>last)break;
  t+=d*.724;
 }
 return vec3(-2.);
}

`,Ea=`vec3 compactDisc(vec2 uv,float offset){
 float r=length(uv),a=atan(uv.y,uv.x)+offset;
 float band=.46+.26*cos(6.*a-.75)+.15*sin(3.*a+.5)+.065*sin(2.*a);
 vec3 c=vec3(.84,.89,.98)*band;
 c+=pigment(9.*a+1.2*r-.5)*(.14+.38*pow(abs(cos(a*2.0+.86)),4.)+.35*pow(abs(cos(a+.35)),17.));
 c+=vec3(.63,.7,1.)*pow(abs(cos(a*3.-.24)),28.)+vec3(.82,.62,.46)*pow(abs(cos(a+.34)),58.);
 c+=.031*sin(r*640.)+.022*cos(180.*r);
 if(r<.31||r>.976)c=.055+vec3(.65,.70,.82)*(.47+.33*sin(4.*a)+.12*cos(7.*a));
 if(r<.23)c=.08+vec3(.4,.44,.55)*(.5+.24*sin(3.*a));
 c+=.49*(soft((r-.315)*210.)+soft((r-.249)*250.)+soft((r-.112)*210.)+soft((r-.989)*250.));
 c-=.24*soft((r-.327)*150.);return c;
}
float smallD(vec3 p,int k){
 switch(k){
 case 0:return 1.;
 case 1:return max(cyl(p,.335,.011),.037-length(p.xy));
 case 2:return length(p)-.239*1.262;
 case 3:return min(box(p-vec3(0,-.023,-.018),vec3(.285,.16,.043)),box(p-vec3(-.157,.161,.029),vec3(.128,.022,.02)))-.014;
 case 4:{float a=atan(p.y,p.x);float j=round(a*12./TAU)*TAU/12.;return length(p-vec3(cos(j),sin(j),0)*.241)-.053;}
 case 5:return min(max(abs(p.y)-.26,abs(length(p.xz)-(.019+.134*ss(.0,.235,abs(p.y))))-.011),max(abs(abs(p.y)-.262)-.018,length(p.xz)-.195));
 case 6:return box(p,vec3(.223,.223,.019))-.017;
 case 8:{vec3 q=p;q.xy=rot(q.xy,.68);return min(ring(q-vec3(-.101,0,0),.15,.032),ring(q-vec3(.1,0,0),.15,.032));}
 case 9:{float a=atan(p.z,p.x);float r=.18+.12*p.y;float d=abs(length(p.xz)-r);return min(max(max(d-.012,abs(p.y)-.217),min(.033-abs(mod(abs(p.y),.049)),.76-cos(a*29.)) ),length(vec2(d,abs(p.y)-.217))-.025);}
 case 10:return min(box(p,vec3(.25,.121,.082))-.02,cyl(p+vec3(-.044,0,.076),.12,.075));
 case 11:return min(ring(p,.195,.078),length(p-vec3(.12,.07,-.1))-.122);
 case 12:{vec2 q=abs(p.xy);return min(length(vec2(length(p.xy)-.21,p.z))-.019,box(p,vec3(.036,.177,.036))-.023);}
 case 13:{float a=atan(p.y,p.x);return min(ring(p,.20,.036), ring(vec3(p.xz,p.y),.227,.027));}
 case 14:return min(max(abs(p.y)-.139,length(p.xz)-.228)-.036,ring(vec3(p.x,p.z,p.y-.166),.172,.012));
 case 15:{vec3 q=p;q.xy=rot(p.xy,.77);return min(box(q,vec3(.074,.22,.058)),box(q,vec3(.22,.074,.058)))-.016;}
 case 16:return min(box(p,vec3(.275,.164,.026))-.02,max(abs(p.x)-.272, max(abs(p.y)-.182,abs(p.z)-.019)));
 case 17:{float a=atan(p.y,p.x);return min(ring(p,.158,.075),length(p-vec3(.158,.10,-.034))-.103);}
 case 18:{return min(box(p,vec3(.135,.264,.019))-.024,ring(p+vec3(0,-.08,.026),.083,.018));}
 default:return min(ring(p,.189,.039),cyl(p,.083,.09));
 }
}
vec3 small(vec3 base,vec2 q,int k,float angle){
 if(k==0)return base;
 vec3 ray=vec3(0.,0.,1.);vec3 st=vec3(q,-.54);
 st=cameraToLocal(st,rotation);ray=cameraToLocal(ray,rotation);
 float t=.0;vec3 p;float d=1.;
 for(int j=0;j<45;j++){p=st+t*ray;d=smallD(p,k);if(d<.0015||t>1.)break;t+=d*.89;}
 if(d>.002||t>1.)return vec3(-2.);
 vec3 e=vec3(.001,0,0);vec3 n=normalize(vec3(smallD(p+e,k)-smallD(p-e,k),smallD(p+e.yxy,k)-smallD(p-e.yxy,k),smallD(p+e.yyx,k)-smallD(p-e.yyx,k))+.0000001);
 vec3 normal=localToCamera(n,rotation);
 vec3 r=localToCamera(reflect(ray,n),rotation);
 vec3 refl=.49*env(r)+windowSpec(r,.13);
 if(k==1){float r=length(p.xy);if(abs(p.z)<.009||r>.334)return .16+.75*refl;return compactDisc(p.xy/.334,.20+.27*sin(rotation.x-.32)+.14*sin(clock*.9));}
 if(k==5&&abs(p.y)<.237){float pinch=smoothstep(.0,.224,abs(p.y));float sand=1.-ss(.003,.008,abs(q.x)-.014-.12*pinch);float height=(.5+.5*sin(clock*.72));float pool=-.22+height*.14;float flow=smoothstep(.003,.012,.01-abs(q.x))*step(p.y,.001)*step(pool,p.y); sand*=min(1.,step(p.y,pool)+step(.002,p.y)*step(p.y,.158-height*.116)+flow);return mix(mix(base,.26+.51*refl,.36)+.28*pow(max(0.,1.-abs(dot(n,ray))),2.),vec3(.986,.723,.354),.78*min(sand,1.));}
 if(k==5){float a=atan(p.z,p.x);float brushed=.5+.5*cos(44.*a+.42);float etch=soft(sin(3.*a+.42)*19.);return .09+.59*refl+.16*pow(max(0.,1.-abs(dot(n,ray))),3.)+.033*brushed+.19*etch*sky;}
 vec3 c=studySurface(k,base,p,normal,vec3(0.,0.,1.),refl);
 return expose(c*(.52+.43*diffuseKey(normal)+.17*ss(-.16,.22,dot(q,windowKey.xy))));
}
`,Ra=`uniform float material;
uniform sampler2D slate;
uniform int indexId;
uniform float restored;
uniform vec2 anchor;
void main(){
 gl_FragDepth=gl_FragCoord.z;
 vec2 pos=(vPosition-anchor)/objectScale;
 vec2 uv=vPosition;
 float amount=material-restored;
 float growth=1.;
 if(indexId==2){
   float u=restored>0.?1.-restored*(.78+.22*restored):amount;
   frag=formWater(pos,uv,u,anchor);return;
 }
 vec3 bg=texture(room,(uv-lens)/bounds+.5).rgb;
 vec3 art;
 if(indexId==0){
   if(dot(pos,pos)>.137)discard;
   growth=ss(.86,.99,amount);
   art=stoneArrow(bg,anchor,objectScale,slate);
 }else{
   float zoom=indexId==3?1.32:1.262;
   if(amount<1.){
     float u=restored>0.?1.-restored*(.52+.48*restored):amount;
     if(u<.91){
       prepareLiquid(u,anchor);
       frag=liquidLens(pos,uv,indexId);return;
     }
   }
   art=small(bg,pos*zoom,indexId,.68);

 }
 if(art.r< -1.)discard;
 vec3 c=art*.978+.014*sky;
 c+=crtLight*.084*ss(.07,.26,dot(pos,normalize(crtOrigin+vec2(.0001))));
 float reflection=apertureLight(sunCoord(uv)+.034*look.x,.063);
 c+=skylight*(.019+.057*art)*reflection;
 frag=vec4(c,growth);
}
`,Aa={"&":"M8 10L1 3V1.6L2.6 0H4.1L5.5 1.4V2.8L0 6.9V8.5L1.5 10H4L8 5.4",A:"M0 10V3L2 0H5L7 3V10M0 6H7",B:"M0 0H5.5L7 1.5V3.6L5.6 5H0V0M0 5V10H5.5L7 8.5V6.4L5.6 5",C:"M7 2V1.5L5.5 0H1.6L0 1.6V8.4L1.6 10H5.5L7 8.5V8",D:"M0 0H4.5L7 2.5V7.5L4.5 10H0Z",E:"M7 0H0V10H7M0 5H5",F:"M7 0H0V10M0 5H5",G:"M7 1.6L5.4 0H1.6L0 1.6V8.4L1.6 10H5.4L7 8.4V5.5H4",H:"M0 0V10M7 0V10M0 5H7",I:"M0 0H4M2 0V10M0 10H4",J:"M7 0V8.4L5.4 10H1.6L0 8.4V7",K:"M0 0V10M7 0L0 6M3 3.5L7 10",L:"M0 0V10H7",M:"M0 10V0L4.5 6L9 0V10",N:"M0 10V0L7 10V0",O:"M1.7 0H5.3L7 1.7V8.3L5.3 10H1.7L0 8.3V1.7Z",P:"M0 10V0H5.5L7 1.5V4L5.5 5.5H0",Q:"M1.7 0H5.3L7 1.7V8.3L5.3 10H1.7L0 8.3V1.7ZM4 7L7 10",R:"M0 10V0H5.5L7 1.5V4L5.5 5.5H0M3.5 5.5L7 10",S:"M7 1.5L5.5 0H1.5L0 1.5V3.5L1.5 5H5.5L7 6.5V8.5L5.5 10H1.5L0 8.5",T:"M0 0H7M3.5 0V10",U:"M0 0V8.3L1.7 10H5.3L7 8.3V0",V:"M0 0V2L3.5 10L7 2V0",W:"M0 0V10L4.5 4L9 10V0",X:"M0 0L7 10M7 0L0 10",Y:"M0 0L3.5 5L7 0M3.5 5V10",Z:"M0 0H7L0 10H7","-":"M0 5H5"};function $e(e,h,m,{widthRatio:n=.755,heightRatio:o=.138,weight:k=1.22,y:u=.5}={}){const p=[...h.toUpperCase()],a=c=>({"&":8,I:4,M:9,W:9,"-":5}[c]??7)+3.4,i=p.reduce((c,b)=>c+a(b),0)-3.4,g=e.canvas.width,E=Math.min(g*n/i,g*o/(10*m));e.save(),e.translate(g*.5,g*u),e.scale(E,E*m),e.translate(-i*.5,-5),e.strokeStyle="white",e.lineJoin="bevel",e.lineCap="square",e.lineWidth=k;for(const c of p)c!==" "&&e.stroke(new Path2D(Aa[c])),e.translate(a(c),0);e.restore()}async function La(e,h,m){const n=await Promise.all(dn.map(c=>h(On(c)))),o=368,k=1+Math.floor(Math.log2(o)),u=document.createElement("canvas");u.width=u.height=o;const p=u.getContext("2d"),a=e.createTexture(),i=e.TEXTURE_2D_ARRAY;e.activeTexture(e.TEXTURE1),e.bindTexture(i,a),e.texStorage3D(i,k,e.RGBA8,o,o,Me*2+3),n.forEach((c,b)=>{const T=dn[b],s=o/Math.max(c.width,c.height),z=c.width*s,l=c.height*s;p.clearRect(0,0,o,o),p.drawImage(c,(o-z)*.5,(o-l)*.5,z,l),e.texSubImage3D(i,0,0,0,T,o,o,1,e.RGBA,e.UNSIGNED_BYTE,u)}),dn.forEach(c=>{const{sector:b,screen:T}=un(c),[,,s,z]=Ge[b][T];p.clearRect(0,0,o,o),$e(p,dt[c],s/z),e.texSubImage3D(i,0,0,0,c+Me,o,o,1,e.RGBA,e.UNSIGNED_BYTE,u)}),p.clearRect(0,0,o,o),$e(p,"NO SIGNAL",4/3),e.texSubImage3D(i,0,0,0,2*Me,o,o,1,e.RGBA,e.UNSIGNED_BYTE,u),p.clearRect(0,0,o,o);const[,,g,E]=Ge[0][6];$e(p,"Product Designer",g/E,{widthRatio:.844,heightRatio:.14,weight:1.64,y:.397}),e.texSubImage3D(i,0,0,0,2*Me+1,o,o,1,e.RGBA,e.UNSIGNED_BYTE,u),p.clearRect(0,0,o,o),$e(p,"& AI Builder",g/E,{widthRatio:.844,heightRatio:.15,weight:1.55,y:.59}),e.texSubImage3D(i,0,0,0,2*Me+2,o,o,1,e.RGBA,e.UNSIGNED_BYTE,u),e.texParameteri(i,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(i,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE),e.texParameteri(i,e.TEXTURE_MIN_FILTER,e.LINEAR_MIPMAP_LINEAR),e.texParameteri(i,e.TEXTURE_MAG_FILTER,e.LINEAR),e.generateMipmap(i),m.push(()=>e.deleteTexture(a))}const Ma=`#version 300 es
precision highp float; uniform vec2 bounds;uniform vec4 quad; uniform vec2 lens; out vec2 vPosition;void main(){vec2 uv=vec2(float((gl_VertexID>>1)&1),float(gl_VertexID&1));vPosition=quad.xy+(uv-.5)*quad.zw;gl_Position=vec4((vPosition-lens)*2./bounds,0.,1.);}`,Pa=`#version 300 es
precision highp float; precision highp int; in vec2 vPosition;out vec4 frag; uniform sampler2D room;uniform float clock;uniform float split;uniform vec2 rotation;
`,Xe=e=>new Promise((h,m)=>{const n=new Image;n.onload=()=>h(n),n.onerror=()=>m(new Error("Missing asset "+e.slice(0,48))),n.src=e});async function Ua(e,{cutout:h=!1,refresh:m}={}){const n=e.getContext("webgl2",{alpha:h,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!0});if(!n)throw new Error("WebGL 2 unavailable");const o=["slate.jpg","mineral.png"].map(D=>Xe(je(D))),k=[],u=Xe(je("studio.png")),p=Xe(je("city.png")),a=La(n,Xe,k);function i(D,H){const U=n.createShader(H);if(n.shaderSource(U,D),n.compileShader(U),!n.getShaderParameter(U,n.COMPILE_STATUS))throw new Error(n.getShaderInfoLog(U));return k.push(()=>n.deleteShader(U)),U}const g=i(Ma,n.VERTEX_SHADER),E=()=>new Promise(D=>requestAnimationFrame(()=>setTimeout(D,0)));function c(D,H=!1,U=null){const q=n.createProgram(),te=U||(H?ta:null);if(n.attachShader(q,te?i(te,n.VERTEX_SHADER):g),n.attachShader(q,i(Pa+Ue+gn+jn+kn+wn+D,n.FRAGMENT_SHADER)),n.linkProgram(q),!n.getProgramParameter(q,n.LINK_STATUS))throw new Error(n.getProgramInfoLog(q));k.push(()=>n.deleteProgram(q));const J={},O=j=>J[j]??(J[j]=n.getUniformLocation(q,j));n.useProgram(q),n.uniform1i(O("orbMovie"),7),n.uniform1i(O("studio"),8),n.uniform1i(O("skyline"),9);for(const[j,ee]of["room","exhibitMap","slate","mineral"].entries())n.uniform1i(O(ee),j);return{use:(j,ee,fe=0,ge=0)=>{n.useProgram(q),n.uniform2fv(O("lens"),[fe,ge]),n.uniform2fv(O("bounds"),j),n.uniform1f(O("clock"),ee)},set:(j,...ee)=>n["uniform"+ee.length+"fv"](O(j),ee),sampler:(j,ee)=>n.uniform1i(O(j),ee),rig:H?na(n,O,k):null,setOutline:j=>n.uniform3fv(O("slabs[0]"),j),setTraffic:j=>n.uniform4fv(O("traffic[0]"),j),setFaces:j=>n.uniform4fv(O("faces[0]"),j),setStandby:j=>n.uniform2fv(O("titleCue[0]"),j),setStations:j=>n.uniform1iv(O("stations[0]"),j),id:j=>n.uniform1i(O("indexId"),j),draw:(j,ee,fe,ge)=>{n.uniform4f(O("quad"),j,ee,fe,ge),n.drawArrays(n.TRIANGLE_STRIP,0,4)}}}const b=sa(n,i,k,Ue,jn),T=Wt();await E();const s=c("#define COUNT "+Me+`
`+ka+Qt+Ta,!0),z=n.createTexture();k.push(()=>n.deleteTexture(z)),n.activeTexture(n.TEXTURE13),n.bindTexture(n.TEXTURE_2D,z),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,null),n.activeTexture(n.TEXTURE0),s.sampler("designCanvas",13);let l=0,d=0;s.set("halfFov",vt),s.setFaces(ht.flat()),s.setStations(bn.flat()),await E();const x=c(Xn+xn+mn+ga),w=St();await E();const R=c(Kn+Xn+xn+za+Ea+oa+wa+ba+Ra);await E();const M=c(Bt),A=pt(n,c,k,h);await E();const t=c(mn+Nt),f=Ct(n,c,k),r=ut(n,c(Ft),k,m);let v="idle",y=!1;k.push(()=>{y=!0});function S(){v==="idle"&&(v="loading",Dt().then(([D,H])=>{y||(r.setFrames(D,H),v="ready")}).catch(()=>{v="failed"}))}const L=aa(n,k);await E();const P=await ya(n,i,Xe,k),F=mt(gn),B=Fn(0,0),C=Ht(n,i,k);await a;for(const[D,H]of(await Promise.all([...o,u,p])).entries()){const U=D>=o.length?8+D-o.length:D+2,q=n.createTexture();n.activeTexture(n.TEXTURE0+U),n.bindTexture(n.TEXTURE_2D,q),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,H),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,U===2?n.REPEAT:n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,U===2?n.REPEAT:n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR_MIPMAP_LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.generateMipmap(n.TEXTURE_2D),k.push(()=>n.deleteTexture(q))}n.enable(n.BLEND),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA),n.activeTexture(n.TEXTURE0);const I=n.createTexture();n.bindTexture(n.TEXTURE_2D,I),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MAG_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),k.push(()=>n.deleteTexture(I));let N,K,V=null,ne=null,X=null;const oe=.54,Y=.24,le=.16;let de,ie=-1,G=!1,W=-1,Q=-1;function se(D){const{orbit:H=0,time:U,view:q,current:te,previous:J,progress:O,hover:j,hoverAmount:ee,angle:fe,pulse:ge,split:Oe,hue:Da,scale:ve,offset:re}=D;(N!==e.width||K!==e.height)&&(N=e.width,K=e.height,n.viewport(0,0,N,K),n.bindTexture(n.TEXTURE_2D,I),n.texImage2D(n.TEXTURE_2D,0,n.RGB8,N,K,0,n.RGB,n.UNSIGNED_BYTE,null));const qe=Pt(U,H),we=D.look??[0,0,0],$=xt(O*Bn,J?.id,te.id),Yn=yt(te.id,J?.id,O),Ce=gt(q,U,H,we,Yn,D.sharkTime??1/0),{sourceAlpha:zn,pull:En}=Ce,ze=bt(U,we);function Rn(_,ae){const pe=ae?ge:0,ue=ae?ve:1,_e=_===0&&ae?Oe:0,Ie=It(ae?fe:H,H),Ne=_===Ae?[Ie,0]:_t(_,Ie,_e);_!==0&&(Ne[1]+=.24*ze.pitch);const fn=_===5?Lt(ae?D.coinTime??0:0,Ne[0]):1,Ze=_===0?ue*(1+.036*_e):fn*ue*(1+.24*ze.depth)*(_===2?1+.055*pe:1);return{id:_,orbit:H,size:Ze,x:0,badgeTime:D.badgeTime??0,y:_===0?D.cursorHeight??Mt(U):.018+.24*(ze.y-.037)+(_===2?.022:0)*pe,joints:_===0?B:P.has(_)?Fn(_,ae?D.coinTime??0:0):null,rotation:Ne,split:_e}}(X!==te||!V&&J)&&(V=J?ne?.id===J.id?ne:Rn(J.id,!1):null,X=te),J||(V=null),V&&(V.rotation[0]+=V.orbit-H,V.orbit=H),ne=Rn(te.id,!0),s.use(q,U,...re),s.set("sun",...qe),s.set("look",...we),s.set("azimuth",H),s.set("builderLight",D.keyboard?.light??0);const{lamps:Zn,incident:Pe}=wt(U,H,we);s.setTraffic(Zn),s.setStandby(T(U)),s.set("statusLoss",...Kt(U,D.paused));const{courier:Qn,gaze:Jn,flightBank:$n}=Zt(U,D.idle,we);s.set("courier",...Qn),s.set("flightBank",$n),s.set("gaze",...Jn),s.set("layoutCRT",...D.roomLayout||kt(q)),s.set("portraitRoom",Nn(q));const Fe=D.feed;if(Fe?.amount>0){const _=Fe.plate;(l!==_.width||d!==_.height)&&(n.activeTexture(n.TEXTURE13),n.bindTexture(n.TEXTURE_2D,z),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,n.RGBA,n.UNSIGNED_BYTE,_),n.generateMipmap(n.TEXTURE_2D),n.activeTexture(n.TEXTURE0),l=_.width,d=_.height),s.set("designFeed",Fe.amount,Fe.glass,...Fe.uv)}else l&&(n.activeTexture(n.TEXTURE13),n.bindTexture(n.TEXTURE_2D,z),n.texImage2D(n.TEXTURE_2D,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,null),n.generateMipmap(n.TEXTURE_2D),n.activeTexture(n.TEXTURE0),l=d=0),s.set("designFeed",0,0,1,1);const en=D.preview?-1:te.id,ke=j?.id??en,nn=ke!==en;if(D.paused)ie=Q=-1;else if(ke!==de){const _=ke===W?Math.max(0,Q-U)/Y:0;G&&(W=de,Q=U+Y*Math.min(1,(U-ie)/oe)),nn?ie=U-_*oe:ie=G?Math.max(U,Q-.45*Y):-1}else G&&!nn&&(ie=-1);de=ke,G=nn;const An=Math.max(0,Math.min(1,(U-ie)/(G?oe:le))),He=U<Q&&W!==ke;s.set("releaseSignal",He?W:-1,He?(Q-U)/Y:0),s.set("reception",An,+G),s.set("chosen",ve===0?-1:ke,j?.id??-1,ee),ke===en?s.set("action",$.door,$.lamp,$.gathering):s.set("action",0,0,1);const Ln=He?Z(((Q-U)/Y-.45)/.55):0,be=Ln>0?W:ke,Be=be<0?[0,0]:Tt(un(be),H,q,U,we),et=Z((.58-Math.abs(Be[0])/q[0])/.16),nt=Ln||Z((An-.45*G)/(1-.45*G)),tt=ve===0||be<0?0:et*nt*(.77+.22*ee+.04*Math.sin(2.13*U)),De=(be===5||be===1?[.59,.32,1]:be===2?[.088,.55,1]:be===0?[.08,.89,.92]:be===7?[.07,1,.78]:be===3?[.38,.36,1]:[.6,.81,1]).map(_=>_*tt*(be===Re?zn:1)),Mn=[-.68+.16*Math.sin(3*H),.77,-.28+.19*Math.cos(3*H+.8)],at=Math.hypot(...Mn),{air:We,strike:ot,day:xe}=D.weather??{day:1,air:[0,0,0,0],strike:[0,0,0]};s.set("weather",...We),s.set("strike",...ot);const Se=[...Mn.map(_=>_/at),.8+.34*qe[3]-.12*We[0]-.087*We[1]+.328*We[3]+.085*xe],Ke=_=>{_.set("sunlight",xe),_.set("windowKey",...Se),_.set("incident",...Pe),_.set("crtLight",...De),_.set("crtOrigin",...Be)};Ke(s);const Pn=te.id===2,Dn=ke===2||He&&W===2||!D.paused&&zt(un(2),H,q),tn=L.update(Pn||Dn||V?.id===2&&$.restored<1,(Dn||Pn&&$.material===1)&&!D.paused);s.set("movingOrb",+tn),s.set("tune",$.restored,$.material);const an=V?1-$.restored:0,Ye=Math.max(an,$.material),on=an>$.material?V:ne,he=on.id===7?Vn(on,hn(Ye),an>$.material):on,st=he.id===0?Et(he):he.id===7?he.y+.311-.232*he.size:(he.y+.115)*Z(Ye/.76);s.set("caster",he.id===Re?Ce.x:he.x,st,ve*(he.id===Re?En:Z(Ye/.45)),he.id===2?.42:1);const Sn=he.id===0&&ve>0?xe*Z((Ye-.43)/.46):0;s.set("pointerShade",Sn),Sn>0&&s.setOutline(F(he,H)),s.set("roomContrast",$.roomContrast),s.set("fadingStation",Re,zn),s.set("screenGlow",En*ve,Ce.x);const[ye,ce,Ee]=Rt(J?.id??te.id,te.id,O),sn=ve>0&&(ce===Ae||ye===Ae&&Ee<1);if(sn){const _=ce===Ae,ae=_?ne:V;f.update({time:ae.badgeTime,yaw:ae.rotation[0],size:ae.size,day:xe,clock:U,pointer:_&&O===1&&!D.paused&&D.attraction?qt(q,re,D.attraction,D.badgeGrab):null,amount:_?$.material:1-$.restored,weight:h?0:_?Ee:1-Ee,resolution:Math.round(Math.min(1392,Math.max(512,K/q[1])))})}s.sampler("badgeImage",12),s.set("badgeLive",sn&&ce===Ae?Z(($.material-.88)/.12):0),s.draw(...re,...q),s.rig(H,U,we,Ce,D.assembly,Nn(q)),n.bindTexture(n.TEXTURE_2D,I),n.copyTexSubImage2D(n.TEXTURE_2D,0,0,0,0,0,N,K),h&&(n.clearColor(0,0,0,0),n.clear(n.COLOR_BUFFER_BIT)),R.use(q,U,...re),Ke(R),R.set("orbitBearing",H),R.set("movingOrb",+tn),R.set("sun",...qe),R.set("look",...we);let rn=null;const cn=te.id===0&&$.material===1&&ve>0;function _n(_,ae,pe=0){if(pe>=1||ae<=0||_.size<=0)return;const{id:ue,y:_e,size:Ie,rotation:Ne,split:fn}=_;if(ue===vn)return A(D,_,ae,pe);if(ue===Re||ue===Ae)return;if(ue===7){const Ve=hn(ae-pe),qn=Vn(_,Ve,pe>0);Ve>=.465&&P.paint(qn,ae,pe,q,re,De,Be,Pe,Se,xe),Ve>.03&&Ve<.689&&(rn={body:qn,phase:Ve});return}if(P.has(ue))return P.paint(_,ae,pe,q,re,De,Be,Pe,Se,xe);const Ze=ae-pe;ue===0&&Ze<1&&(P.paint(_,ae,pe,q,re,De,Be,Pe,Se,xe),Ze<.86)||(R.use(q,U,...re),R.id(ue),R.set("objectScale",Ie),R.set("anchor",_.x,_e),R.set("rotation",...Ne),R.set("split",fn),R.set("restored",pe),R.set("material",ae),cn&&ue===0&&(n.enable(n.DEPTH_TEST),n.clear(n.DEPTH_BUFFER_BIT)),R.draw(_.x,_e-.041,Ie*.8,Ie*.88),cn&&ue===0&&n.disable(n.DEPTH_TEST))}if(V&&_n(V,1,$.restored),_n(ne,$.material),ce===Re?S():v==="failed"&&(v="idle"),r.draw(q,U,re,D.sharkTime??1/0,Ce,xe,ve),sn&&f.draw(q,U,re),h)return;n.activeTexture(n.TEXTURE0),n.bindTexture(n.TEXTURE_2D,I),n.copyTexSubImage2D(n.TEXTURE_2D,0,0,0,0,0,N,K);const Te=w(At(O*Bn,q,re,D.attraction??we),U),In=Qe(ce)||ce===Re||ce===Ae||ce===vn,ln=Qe(ye)||ye===Re||ye===Ae||ye===vn,Un=In?ln?0:1-Ee:ln?Ee:1;if(Un>0){x.use(q,U,...re),x.set("sun",...qe),x.set("azimuth",H),Ke(x),x.set("movingOrb",+tn),x.set("surfaceChange",...In?[ye,ye,1]:ln?[ce,ce,1]:[ye,ce,Ee]),x.set("agentLift",hn(te.id===7?$.material:V?.id===7?1-$.restored:0)),x.set("opacity",Un),x.set("reserve",$.reserve);const _=(1-Z(Te.pull[2]*3))*(1-Z(Te.bead[3]/.008))*Z((O-.77)/.21);x.set("response",ze.compression*_,ze.wave,ze.crest*_,ze.bead*_),x.set("driftX",ze.x),x.set("pinch",Te.pinch),x.set("detached",...Te.bead),x.set("tip",...Te.tip),x.set("pull",...Te.pull),x.set("swell",...Te.swell),x.draw(0,-.294,.94,.482)}if(ve>0&&(M.use(q,U,...re),M.set("azimuth",H),M.set("sunlight",xe),n.blendFunc(n.ONE,n.ONE),M.draw(0,-.511,.8,.4),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA)),ve>0&&Qe(ye)&&ye!==ce&&C(ye,D,$.reserve,Te.pull,1-Ee,Pe,De,Se,xe),ve>0&&Qe(ce)&&C(ce,D,$.reserve,Te.pull,Ee,Pe,De,Se,xe,cn),rn){const{body:_,phase:ae}=rn;t.use(q,U,...re),t.set("phase",ae),t.set("chassis",_.x,_.y,.232*_.size),Ke(t),t.draw(0,0,.68,.75)}n.blendFunc(n.ONE,n.ONE),b(q,re,U,H,qe,Math.max($.roomContrast,1.18*(D.feed?.amount??0))),n.blendFunc(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA)}return{paint:se,suspend:L.suspend,release(){k.forEach(D=>D())}}}export{Ua as renderer};
