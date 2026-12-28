import{r as w,p as Gt,j as l,o as xd,R as Qe,e as vd,a as _d,b as ml,m as Wr,c as yd,i as Md,F as Sd,d as gl,f as xl,l as vl,w as k0}from"./index-DdxDqlpc.js";import{o as zl,e as bd,a as O0}from"./X.es-CKni66Qe.js";const wd="/mimo_portfolio/assets/ahome-N84gjx3q.webp",Ed="/mimo_portfolio/assets/clock-BY1mhTSP.webp",Ad="/mimo_portfolio/assets/home-BdPYSD2T.webp",Cd="/mimo_portfolio/assets/library-generated-MjltExXh.webp",Td="/mimo_portfolio/assets/listening-study-CZAS3pXF.webp",Rd="/mimo_portfolio/assets/room-original-3XeW84o2.webp",Ld="/mimo_portfolio/assets/thinkbad-B93QAUYQ.webp",Pd="/mimo_portfolio/assets/thinkend-DXu7JMJX.webp",Nd="/mimo_portfolio/assets/thinkrun-xdT4eJeZ.webp",Id="/mimo_portfolio/assets/traveltype-CKetWDF0.webp",po=n=>Math.min(1,Math.max(0,n));function Vl(n){const e=po(n);return e*e*(3-2*e)}function Ai(n,e,t){n.style.getPropertyValue(e)!==t&&(t?n.style.setProperty(e,t):n.style.removeProperty(e))}const la=n=>n<5e-4?"":String(+n.toFixed(3));function Fd(n,e,t){if(e<=0||e>=1)return"";const i=n.width,r=Math.ceil(n.height)+1,s=Math.min(i*.066,innerHeight*.078)*Math.sin(Math.PI*e),a=i*(t?.73-.44*e:.27+.44*e),o=s*(t?.18:.86),c=s-o,u=s*(t?.96:.06);return'path("M 0 '+o+" C "+a*.36+" "+o+" "+a*.55+" "+u+" "+a+" "+u+" S "+(a+(i-a)*.68)+" "+c+" "+(i+1)+" "+c+" V "+r+' H 0 Z")'}const Dd=".oa-dial,.oa-architect>div,.oa-comparison,.oa-english,.oa-cite";function Ud(n,e){const t=matchMedia("(prefers-reduced-motion: reduce)"),i=document.querySelector(".mast"),s=[...Array.from(n.children),...n.querySelectorAll(Dd)],a=n.querySelector(".oa-dial");let o=!1;const c=new Set(n.querySelectorAll(".oa-commission")),u=n.querySelector(".oa-system");let d=0;function h(){if(d=0,document.hidden){c.forEach(A=>Ai(A,"--press","")),e(0,t.matches,o);return}const v=(i==null?void 0:i.offsetHeight)||0,g=innerHeight,p=Math.max(1,g-v),S=v+p*.5,_=t.matches,y=s.map(A=>A.getBoundingClientRect());let L=0,E=Math.min(65,p*.14);for(let A=0;A<s.length;A++){const C=s[A],M=y[A],b=+C.dataset.chapter,U=!_&&M.top<g&&M.bottom>0;if(C===a){o=(Math.min(g,M.bottom)-Math.max(v,M.top))/Math.max(1,Math.min(M.height,p))>=(o?.54:.64);continue}if(U&&b){const X=Math.max(0,M.top-S,S-M.bottom);X<E&&(E=X,L=b)}const B=Math.max(1,Math.min(p*.49,M.height*.79)),j=U?1-Vl((g-M.top)/B):0,Z=U?1-Vl((M.bottom-v)/Math.min(p*.4,Math.max(1,M.height*.6))):0;if(Ai(C,"--enter",la(j)),Ai(C,"--leave",la(Z)),c.has(C)&&Ai(C,"--press",U&&M.bottom>v?"running":""),b===7||C===u){const X=U?po((g-M.top)/Math.min(p*.84,M.height*1.18)):0;Ai(C,"clip-path",Fd(M,X,C===u))}if(b===8){const X=U?po((g-M.top)/Math.min(p*.78,M.height*1.2)):0,q=Math.sin(Math.PI*X)**2;Ai(C,"--crossing",la(q))}}e(L,_,o)}function f(){d||(d=requestAnimationFrame(h))}function m(){cancelAnimationFrame(d),h()}const x=new ResizeObserver(f);return x.observe(n),i&&x.observe(i),h(),window.addEventListener("scroll",f,{passive:!0}),window.addEventListener("resize",f),document.addEventListener("visibilitychange",m),t.addEventListener("change",f),()=>{x.disconnect(),cancelAnimationFrame(d),window.removeEventListener("scroll",f),window.removeEventListener("resize",f),document.removeEventListener("visibilitychange",m),t.removeEventListener("change",f)}}const Ar=n=>Math.max(0,Math.min(1,n)),Nr=(n,e,t)=>n+(e-n)*t;function mo(n,e,t){const i=Ar((t-n)/(e-n));return i*i*(3-2*i)}const{sin:ai,cos:ca,PI:ua}=Math,gr=27,jl=2.18,da=3.2,kd=7.1,Gl=8.66;function Od(n,e,t,i,r){const s=document.createElement("canvas");s.width=n*2,s.height=e*2;const a=s.getContext("2d",{willReadFrequently:!0});if(!a)return null;a.scale(2,2),a.fillStyle=r.color,a.textBaseline="middle",a.textAlign="center",a.font=r.fontWeight+" "+r.fontSize+" "+r.fontFamily,a.letterSpacing=r.letterSpacing;const o=Math.min(1,n*.85/Math.max(...t.map(m=>a.measureText(m).width))),c=parseFloat(r.fontSize)*o;a.translate(n*.5,e*.54),a.scale(o,o);const u=parseFloat(r.lineHeight)/2;a.fillText(t[0],0,-u),a.fillText(t[1],i?0:parseFloat(r.fontSize)*.24,u);const d=a.getImageData(0,0,s.width,s.height).data,h=[],f=Math.max(1,c/20);for(let m=0;m<n/f;m++){const x=(m+.5)*f;for(let v=0;v<e/f;v++){const g=(v+.5)*f,p=Math.floor(g*2)*s.width+Math.floor(x*2);if(d[p*4+3]<80)continue;const S=ai((m*179+v+712)*55.619+10.15)*41761.23;h.push({x,y:g,u:x/n,delay:(S-Math.floor(S)-.5)*.0288})}}return h.length?{type:s,dots:h,step:f}:null}function Bd(n,e,t){const i=n.clientWidth,r=n.clientHeight,s=n.getContext("2d");if(!s||!i||!r)return null;const a=getComputedStyle(n),o=Od(i,r,e,t,a);if(!o)return null;const{type:c,dots:u,step:d}=o,h=Math.min(2.25,Math.max(1.5,devicePixelRatio));n.width=Math.round(i*h),n.height=Math.round(r*h),s.setTransform(n.width/i,0,0,n.height/r,0,0);const f=a.getPropertyValue("--voice-sky").trim(),m=s.createLinearGradient(.05*i,0,.95*i,0);m.addColorStop(0,f),m.addColorStop(.31,a.color),m.addColorStop(.59,a.color),m.addColorStop(1,f);const x=Math.max(96,Math.round(i/4.7)),v=.8*Math.min(1,i*.575/r),g=Math.max(.69,i/570),p=Array.from({length:x},(S,_)=>{const y=_/(x-1),L=.053+y*.894,E=Array.from({length:gr},(A,C)=>u[Math.floor((_*gr+C)*u.length/(x*gr))]);return{x:y,u:L,env:ai(ua*y)**1.25,targets:E}});return function(_,y,L,E){const A=1.34*y-.041;if(s.clearRect(0,0,i,r),A>.19){if(A<1.24){const C=s.createLinearGradient((A-.256)*i,0,(A-.166)*i,0);C.addColorStop(0,"white"),C.addColorStop(1,"transparent"),s.fillStyle=C,s.fillRect(0,0,i,r),s.globalCompositeOperation="source-in"}if(s.drawImage(c,0,0,i,r),s.globalCompositeOperation="source-over",A>=1.24)return}s.fillStyle=m;for(let C=0;C<gr;C++){const M=C/(gr-1),b=_*1.67-M*2.95,U=g*(.62+.6*ai(M*ua));s.beginPath();for(const{x:B,u:j,env:Z,targets:X}of p){const q=X[C],Q=A-q.u;if(Q>=.26)continue;const I=mo(-.013,.204,Q+.22*(q.u-j)+q.delay),le=13*B-b+.41*ai(6*B+_*1.5),xe=.158*ai(le)+.095*ca(21*B+_*1.4+M*4.17)+.042*ai(27*B-b*1.23),ee=.555+((M-.5)*(.19+.032*ca(14*B+b))+xe)*v*Z,ge=j*i+i*.032*(M-.5)*Z*ca(13*B-b*.7),Ae=r*(ee+E*.062*Math.exp(-((j-L)**2)/.018225)),V=U*(.73+.27*ai(15*B-M*6+_*3.5))*(.49+.51*Z),H=Nr(V,d*.55,I)*(1-mo(.195,.26,Q)),k=Nr(ge,q.x,I),P=Nr(Ae,q.y,I);s.moveTo(k+H,P),s.arc(k,P,H,0,2*ua)}s.globalAlpha=.19+.8*(1-M)**.79,s.fill()}s.globalAlpha=1}}function Hd(n,e){const t=n.parentElement;let i=!1,r=!1,s=!1,a,o,c,u=0,d=0,h=0,f=0,m=0,x=null,v=.5,g=0,p=0,S=0,_=-1/0;function y(){!u&&s&&!document.hidden&&(u=requestAnimationFrame(L))}function L(I){if(u=0,!s||document.hidden||!c&&(c=Bd(n,a,o),t.toggleAttribute("data-ready",!!c),!c))return;const le=d?Math.min(.067,(I-d)/1e3):0;d=I;const xe=(x==null?void 0:x.dragging)||I-_<840;i&&!r&&(h+=le,xe||(f=(f+le)%Gl));const ee=Ar((f-jl)/da)*(1-mo(kd,Gl,f)),ge=xe?S:r?1:ee;m=r||!i?ge:Nr(m,ge,1-Math.exp(-le*19)),g=Nr(g,xe?p:0,1-Math.exp(-le*12));const Ae=Math.round(10*da*m),V="00:0"+Math.floor(Ae/10)+"."+Ae%10;e.textContent!==V&&(e.textContent=V),c(h,m,v,g),i&&!r&&y()}function E(I){S=Ar(I),_=performance.now(),f=jl+S*da,y()}function A(I){const le=t.getBoundingClientRect();v=Ar((I.clientX-le.left)/le.width),p=Ar((I.clientY-le.top)/le.height)*2-1,E((v-.033)/.934)}function C(I){!I.isPrimary||I.button!==0||(x={id:I.pointerId,x:I.clientX,y:I.clientY,dragging:I.pointerType==="mouse"},x.dragging&&(t.setPointerCapture(I.pointerId),A(I)))}function M(I){if(I.isPrimary){if(!x){I.pointerType==="mouse"&&I.movementX&&!r&&A(I);return}if(x.id===I.pointerId){if(!x.dragging){const le=Math.abs(I.clientX-x.x),xe=Math.abs(I.clientY-x.y);if(Math.max(le,xe)<6)return;if(xe>=le){x=null;return}x.dragging=!0,t.setPointerCapture(I.pointerId)}A(I)}}}function b(I){(x==null?void 0:x.id)===I.pointerId&&(I.type==="pointerup"&&A(I),x=null)}function U(I){I.key!=="ArrowLeft"&&I.key!=="ArrowRight"||(I.preventDefault(),E(m+(I.key==="ArrowLeft"?-.14:.14)))}function B(){x=null,_=-1/0,d=0,cancelAnimationFrame(u),u=0}function j(){c=null,y()}const Z=new AbortController,X={signal:Z.signal};t.addEventListener("pointerdown",C,X),t.addEventListener("pointermove",M,X);for(const I of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(I,b,X);t.addEventListener("click",I=>{I.detail||E(m>.5?0:1)},X),t.addEventListener("keydown",U,X),window.addEventListener("palettechange",j,X),document.fonts.addEventListener("loadingdone",j,X),document.addEventListener("visibilitychange",()=>{B(),y()},X);const q=new ResizeObserver(j);q.observe(n);const Q=new IntersectionObserver(([I])=>{s=I.isIntersecting,s?y():(B(),h=f=m=g=0)},{rootMargin:"25% 0px"});return Q.observe(t),{update(I,le,xe,ee){a!==I&&(c=null),a=I,o=le,i=xe,r=ee,d=0,y()},destroy(){B(),Z.abort(),q.disconnect(),Q.disconnect()}}}const zd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M190,115.31,217.21,89.7l.26-.26a36,36,0,0,0-50.91-50.91c-.09.08-.17.17-.26.26L140.69,66,60.1,36.71A12,12,0,0,0,47.52,39.5l-24,24A12,12,0,0,0,25.34,82l59.83,39.88L75,132H56a12,12,0,0,0-8.48,3.51l-24,24a12,12,0,0,0,4,19.62l35.23,14.1,14.06,35.14.09.22a12,12,0,0,0,19.76,3.7l23.81-23.81A12,12,0,0,0,124,200V181l10.13-10.13L174,230.65a12,12,0,0,0,18.47,1.83l24-24a12,12,0,0,0,2.79-12.59Zm-4.11,89.85L146,145.33a12,12,0,0,0-8.8-5.28A11.66,11.66,0,0,0,136,140a12,12,0,0,0-8.49,3.52l-24,24A12,12,0,0,0,100,176v19l-7.62,7.62-9.24-23.1a12,12,0,0,0-6.69-6.69l-23.1-9.24L61,156H80a12,12,0,0,0,8.48-3.51l24-24A12,12,0,0,0,110.66,110L50.84,70.12l8.24-8.25,80.83,29.39a12,12,0,0,0,12.84-3.05l30.89-32.82a12,12,0,0,1,17,17l-32.82,30.89a12,12,0,0,0-3.06,12.84l29.4,80.82Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M209,81l-33,31,32,88-24,24-48-72-24,24v24L88,224,72,184,32,168l24-24H80l24-24L32,72,56,48l88,32,31-33A24,24,0,0,1,209,81Z",opacity:"0.2"}),w.createElement("path",{d:"M185.33,114.21l29.14-27.43.17-.16a32,32,0,0,0-45.26-45.26l-.16.17L141.79,70.67l-83-30.2a8,8,0,0,0-8.39,1.86l-24,24a8,8,0,0,0,1.22,12.31l63.89,42.59L76.69,136H56a8,8,0,0,0-5.65,2.34l-24,24A8,8,0,0,0,29,175.42l36.82,14.73,14.7,36.75.06.16a8,8,0,0,0,13.18,2.47l23.87-23.88A8,8,0,0,0,120,200V179.31l14.76-14.76,42.59,63.89a8,8,0,0,0,12.31,1.22l24-24a8,8,0,0,0,1.86-8.39Zm-.07,97.23-42.59-63.89A8,8,0,0,0,136.8,144a7.09,7.09,0,0,0-.79,0,8,8,0,0,0-5.66,2.34l-24,24A8,8,0,0,0,104,176v20.69L90.93,209.76,79.43,181A8,8,0,0,0,75,176.57l-28.74-11.5L59.32,152H80a8,8,0,0,0,5.66-2.34l24-24a8,8,0,0,0-1.22-12.32L44.56,70.74l13.5-13.49,83.22,30.26a8,8,0,0,0,8.56-2l30.94-32.88A16,16,0,0,1,203.4,75.22l-32.87,30.94a8,8,0,0,0-2,8.56l30.26,83.22Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M215.52,197.26a8,8,0,0,1-1.86,8.39l-24,24A8,8,0,0,1,184,232a7.09,7.09,0,0,1-.79,0,8,8,0,0,1-5.87-3.52l-44.07-66.12L112,183.59V208a8,8,0,0,1-2.34,5.65s-14,14.06-15.88,15.88A7.91,7.91,0,0,1,91,231.41a8,8,0,0,1-10.41-4.35l-.06-.15-14.7-36.76L29,175.42a8,8,0,0,1-2.69-13.08l16-16A8,8,0,0,1,48,144H72.4l21.27-21.27L27.56,78.65a8,8,0,0,1-1.22-12.32l24-24a8,8,0,0,1,8.39-1.86l85.94,31.25L176.2,40.19a28,28,0,0,1,39.6,39.6l-31.53,31.53Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M183,113.65l30.1-28.32.13-.13A30,30,0,0,0,170.8,42.77l-.13.13L142.35,73,58.05,42.35a6,6,0,0,0-6.29,1.39l-24,24A6,6,0,0,0,28.67,77l65.92,43.94L77.52,138H56a6,6,0,0,0-4.24,1.76l-24,24a6,6,0,0,0,2,9.82l37.62,15,15,37.56,0,.12a6,6,0,0,0,7.81,3.27,5.94,5.94,0,0,0,2.07-1.41l23.91-23.91A6,6,0,0,0,118,200V178.48l17.07-17.07L179,227.33a6,6,0,0,0,9.23.91l24-24a6,6,0,0,0,1.39-6.29Zm1.94,100.93L141,148.66a6,6,0,0,0-4.4-2.64l-.59,0a6,6,0,0,0-4.24,1.76l-24,24A6,6,0,0,0,106,176v21.52L90.2,213.32,77.57,181.77a6,6,0,0,0-3.34-3.35L42.68,165.8,58.49,150H80a6,6,0,0,0,4.25-1.76l24-24a6,6,0,0,0-.92-9.23L41.42,71.06,57.54,54.93,142,85.63a6,6,0,0,0,6.42-1.53l31-32.9A18,18,0,0,1,204.8,76.66l-32.9,31a6,6,0,0,0-1.53,6.42l30.7,84.41Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M185.33,114.21l29.14-27.42.17-.17a32,32,0,0,0-45.26-45.26c0,.06-.11.11-.17.17L141.79,70.67l-83-30.2a8,8,0,0,0-8.39,1.86l-24,24a8,8,0,0,0,1.22,12.31l63.89,42.59L76.69,136H56a8,8,0,0,0-5.65,2.34l-24,24A8,8,0,0,0,29,175.42l36.82,14.73,14.7,36.75.06.16a8,8,0,0,0,13.18,2.47l23.87-23.88A8,8,0,0,0,120,200V179.31l14.76-14.76,42.59,63.89a8,8,0,0,0,12.31,1.22l24-24a8,8,0,0,0,1.86-8.39Zm-.07,97.23-42.59-63.88A8,8,0,0,0,136.8,144c-.27,0-.53,0-.79,0a8,8,0,0,0-5.66,2.35l-24,24A8,8,0,0,0,104,176v20.69L90.93,209.76,79.43,181A8,8,0,0,0,75,176.57l-28.74-11.5L59.32,152H80a8,8,0,0,0,5.66-2.34l24-24a8,8,0,0,0-1.22-12.32L44.56,70.74l13.5-13.49,83.22,30.26a8,8,0,0,0,8.56-2L180.78,52.6A16,16,0,0,1,203.4,75.23l-32.87,30.93a8,8,0,0,0-2,8.56l30.26,83.22Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M180.67,113.1l31.05-29.23.09-.08a28,28,0,0,0-39.6-39.6l-.08.09L142.9,75.33,57.37,44.23a4,4,0,0,0-4.2.93l-24,24a4,4,0,0,0,.61,6.16l68,45.29L78.35,140H56a4,4,0,0,0-2.83,1.18l-24,24a4,4,0,0,0,1.34,6.54l38.42,15.36,15.34,38.37,0,.09a4,4,0,0,0,6.59,1.23l23.93-23.93A4,4,0,0,0,116,200V177.65l19.38-19.38,45.29,67.95a4,4,0,0,0,6.16.61l24-24a4,4,0,0,0,.93-4.2Zm4,104.62-45.29-67.94A4,4,0,0,0,136.4,148l-.39,0a4,4,0,0,0-2.83,1.18l-24,24A4,4,0,0,0,108,176v22.34L89.47,216.88,75.72,182.51a4,4,0,0,0-2.23-2.23L39.12,166.53,57.66,148H80a4,4,0,0,0,2.83-1.17l24-24a4,4,0,0,0-.61-6.16L38.28,71.37,57,52.62l85.61,31.13a4,4,0,0,0,4.28-1l31-32.93A20,20,0,0,1,206.2,78.09l-32.93,31a4,4,0,0,0-1,4.28L203.38,199Z"}))]]),B0=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:zd}));B0.displayName="AirplaneTiltIcon";const Vd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224,196h-4V40a12,12,0,0,0-12-12H152a12,12,0,0,0-12,12V76H96A12,12,0,0,0,84,88v36H48a12,12,0,0,0-12,12v60H32a12,12,0,0,0,0,24H224a12,12,0,0,0,0-24ZM164,52h32V196H164Zm-56,48h32v96H108ZM60,148H84v48H60Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,40V208H152V40Z",opacity:"0.2"}),w.createElement("path",{d:"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224,202H214V40a6,6,0,0,0-6-6H152a6,6,0,0,0-6,6V82H96a6,6,0,0,0-6,6v42H48a6,6,0,0,0-6,6v66H32a6,6,0,0,0,0,12H224a6,6,0,0,0,0-12ZM158,46h44V202H158ZM102,94h44V202H102ZM54,142H90v60H54Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224,204H212V40a4,4,0,0,0-4-4H152a4,4,0,0,0-4,4V84H96a4,4,0,0,0-4,4v44H48a4,4,0,0,0-4,4v68H32a4,4,0,0,0,0,8H224a4,4,0,0,0,0-8ZM156,44h48V204H156ZM100,92h48V204H100ZM52,140H92v64H52Z"}))]]),H0=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:Vd}));H0.displayName="ChartBarIcon";const jd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M180,232a12,12,0,0,1-12,12H88a12,12,0,0,1,0-24h80A12,12,0,0,1,180,232Zm40-128a91.51,91.51,0,0,1-35.17,72.35A12.26,12.26,0,0,0,180,186v2a20,20,0,0,1-20,20H96a20,20,0,0,1-20-20v-2a12,12,0,0,0-4.7-9.51A91.57,91.57,0,0,1,36,104.52C35.73,54.69,76,13.2,125.79,12A92,92,0,0,1,220,104Zm-24,0a68,68,0,0,0-69.65-68C89.56,36.88,59.8,67.55,60,104.38a67.71,67.71,0,0,0,26.1,53.19A35.87,35.87,0,0,1,100,184h56.1A36.13,36.13,0,0,1,170,157.49,67.68,67.68,0,0,0,196,104Zm-20.07-5.32a48.5,48.5,0,0,0-31.91-40,12,12,0,0,0-8,22.62,24.31,24.31,0,0,1,16.09,20,12,12,0,0,0,23.86-2.64Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,104a79.86,79.86,0,0,1-30.59,62.92A24.29,24.29,0,0,0,168,186v6a8,8,0,0,1-8,8H96a8,8,0,0,1-8-8v-6a24.11,24.11,0,0,0-9.3-19A79.87,79.87,0,0,1,48,104.45C47.76,61.09,82.72,25,126.07,24A80,80,0,0,1,208,104Z",opacity:"0.2"}),w.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-32.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M174,232a6,6,0,0,1-6,6H88a6,6,0,0,1,0-12h80A6,6,0,0,1,174,232Zm40-128a85.56,85.56,0,0,1-32.88,67.64A18.23,18.23,0,0,0,174,186v6a14,14,0,0,1-14,14H96a14,14,0,0,1-14-14v-6a18,18,0,0,0-7-14.23h0a85.59,85.59,0,0,1-33-67.24C41.74,57.91,79.39,19.12,125.93,18A86,86,0,0,1,214,104Zm-12,0a74,74,0,0,0-75.79-74C86.17,31,53.78,64.34,54,104.42a73.67,73.67,0,0,0,28.4,57.87A29.92,29.92,0,0,1,94,186v6a2,2,0,0,0,2,2h64a2,2,0,0,0,2-2v-6a30.18,30.18,0,0,1,11.7-23.78A73.59,73.59,0,0,0,202,104Zm-20.08-9A55.58,55.58,0,0,0,137,50.08a6,6,0,1,0-2,11.84C152.38,64.84,167.13,79.6,170.08,97a6,6,0,0,0,5.91,5,6.87,6.87,0,0,0,1-.08A6,6,0,0,0,181.92,95Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M172,232a4,4,0,0,1-4,4H88a4,4,0,0,1,0-8h80A4,4,0,0,1,172,232Zm40-128a83.59,83.59,0,0,1-32.11,66.06A20.2,20.2,0,0,0,172,186v6a12,12,0,0,1-12,12H96a12,12,0,0,1-12-12v-6a20,20,0,0,0-7.76-15.81A83.58,83.58,0,0,1,44,104.47C43.75,59,80.52,21.09,126,20a84,84,0,0,1,86,84Zm-8,0a76,76,0,0,0-77.83-76C85,29,51.77,63.27,52,104.43a75.62,75.62,0,0,0,29.17,59.43A28,28,0,0,1,92,186v6a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4v-6a28.14,28.14,0,0,1,10.94-22.2A75.62,75.62,0,0,0,204,104ZM136.66,52.06a4,4,0,0,0-1.32,7.88C153.53,63,169,78.45,172.06,96.67A4,4,0,0,0,176,100a3.88,3.88,0,0,0,.67-.06,4,4,0,0,0,3.27-4.61A53.51,53.51,0,0,0,136.66,52.06Z"}))]]),z0=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:jd}));z0.displayName="LightbulbIcon";function _l({src:n,desktop:e=!1,children:t}){const i=Qe.useId();return l.jsxs(l.Fragment,{children:[l.jsx("defs",{children:l.jsx("clipPath",{id:i,children:t})}),l.jsx("image",{href:n,width:e?1440:390,height:e?1024:844,clipPath:"url(#"+i+")"})]})}const Gd=["Who are you?","Plan a trip for me","Translate a product brief","Organize my project notes","Summarize this report","Write a business email"],Wd=[["Write an email",xd],["Plan a weekend trip",B0],["Summarize a report",H0],["Review a proposal",z0]];function V0({mobile:n=!1}){const e=n?195:844,t=n?[[68,516],[68,596]]:[[356,381],[1104,329],[380,635],[1104,693]],i=[["Polish writing","Make your writing flow naturally."],["Web search","Find answers with sources."],["Ask your library","Get answers from your files."],["Summarize files","Get a summary, then ask questions."]];return l.jsxs(l.Fragment,{children:[l.jsxs("g",{textAnchor:"middle",children:[l.jsx("text",{x:e,y:n?170:185,fill:"#4b5363",children:"Welcome to One AI"}),l.jsx("text",{x:e,y:n?209:236,fontWeight:"700",fontSize:n?22:38,letterSpacing:"-.035em",children:"What would you like to ask?"}),l.jsx("text",{x:e,y:n?437:773,fontWeight:"600",fill:"#0656ff",children:"Start a new chat"}),l.jsxs("text",{x:e,y:n?461:797,fill:"#596170",fontSize:"12",children:[n?"Tap":"Click"," the sphere to start a chat"]})]}),t.map(([r,s],a)=>l.jsxs("g",{children:[l.jsx("text",{x:r,y:s,fontSize:"16",fontWeight:"650",children:i[a][0]}),l.jsx("text",{x:r,y:s+28,fill:"#4b5363",children:i[a][1]})]},a)),l.jsx("text",{x:"76",y:n?717:835,fontWeight:"600",children:"Upgrade plan"}),l.jsx("text",{x:"76",y:n?739:857,fill:"#4b5363",fontSize:"12",children:"Unlock more AI tools"})]})}function j0({web:n}){return l.jsxs("svg",{role:"img","aria-label":"One AI home screen, desktop",className:"oa-ui oa-web oa-desktop",viewBox:"0 0 1440 1024",children:[l.jsxs("g",{fill:"white",fillOpacity:".4",stroke:"white",strokeOpacity:".6",children:[l.jsx("rect",{width:"248",height:"1024"}),l.jsx("rect",{x:"292",y:"24",width:"1104",height:"72",rx:"16"}),l.jsx("rect",{x:"16",y:"296",width:"216",height:"44",rx:"22"}),l.jsx("rect",{x:"16",y:"804",width:"216",height:"72",rx:"36"}),l.jsx("rect",{x:"334",y:"846",width:"1020",height:"128",rx:"24"})]}),l.jsx("rect",{x:"16",y:"96",width:"216",height:"44",rx:"22",fill:"#0556ff"}),l.jsx("rect",{x:"1140",y:"44",width:"112",height:"32",rx:"16",fill:"#d9edff"}),l.jsxs(_l,{src:n,desktop:!0,children:[l.jsx("rect",{width:"246",height:"84"}),l.jsx("rect",{x:"20",y:"154",width:"33",height:"78"}),l.jsx("circle",{cx:"38",cy:"318",r:"12"}),l.jsx("circle",{cx:"48",cy:"840",r:"22"}),l.jsx("rect",{x:"22",y:"900",width:"29",height:"88"}),l.jsx("rect",{x:"190",y:"966",width:"24",height:"12"}),l.jsx("circle",{cx:"1164",cy:"60",r:"10"}),l.jsx("rect",{x:"1264",y:"26",width:"128",height:"68"}),l.jsx("circle",{cx:"842",cy:"534",r:"206"}),[[338,388],[1086,336],[362,642],[1086,700]].map(([e,t])=>l.jsx("circle",{cx:e,cy:t,r:"11"},e+t))]}),l.jsx("text",{x:"124",y:"124",fill:"white",textAnchor:"middle",fontWeight:"600",children:"New chat"}),l.jsx("text",{x:"58",y:"176",children:"Chat history"}),l.jsx("text",{x:"58",y:"220",children:"Personal library"}),l.jsx("text",{x:"16",y:"284",fontWeight:"600",children:"Recent chats"}),l.jsx("text",{x:"60",y:"323",fill:"#596170",children:"Search recent chats"}),Gd.map((e,t)=>l.jsx("text",{x:"24",y:372+t*52,children:e},e)),l.jsx("text",{x:"58",y:"920",children:"Invite and earn"}),l.jsx("text",{x:"54",y:"970",children:"Signed out"}),l.jsx("text",{x:"54",y:"989",fontSize:"12",fill:"#596170",children:"Profile"}),l.jsx("text",{x:"1180",y:"66",fontWeight:"600",children:"Upgrade"}),l.jsx(V0,{}),l.jsx("text",{x:"358",y:"888",fontSize:"16",fontWeight:"650",children:"Try asking"}),Wd.map(([e,t],i)=>l.jsxs("g",{transform:"translate("+(358+i*249)+" 906)",children:[l.jsx("rect",{width:"226",height:"44",rx:"22",fill:"white",opacity:".65"}),l.jsx(t,{x:"22",y:"13",size:18,color:"#0556ff"}),l.jsx("text",{x:"50",y:"28",children:e})]},e))]})}function qd({web:n,phone:e}){return l.jsxs(l.Fragment,{children:[l.jsx(j0,{web:n}),l.jsxs("svg",{role:"img","aria-label":"One AI home screen, mobile",className:"oa-ui oa-web oa-mobile",viewBox:"0 0 390 844",children:[l.jsx("rect",{x:"16",y:"689",width:"358",height:"66",rx:"33",fill:"white",opacity:".72"}),l.jsxs(_l,{src:e,children:[l.jsx("rect",{width:"390",height:"88"}),l.jsx("circle",{cx:"194",cy:"324",r:"93"}),l.jsx("rect",{x:"23",y:"496",width:"34",height:"120"}),l.jsx("rect",{x:"174",y:"656",width:"41",height:"14"}),l.jsx("circle",{cx:"48",cy:"722",r:"22"}),l.jsx("rect",{x:"125",y:"823",width:"140",height:"10"})]}),l.jsx(V0,{mobile:!0})]})]})}const Zd=["Check sign-up data","Calculate conversion rates","Find the largest drop","Check sign-up totals","Summarize findings"],Xd={thinkrun:{title:"Thinking…",detail:["Comparing conversion rates for each step","across both weeks."],rows:[296,336,376,468,508]},thinkbad:{title:"Analysis interrupted",detail:["Couldn’t load the data. The first two steps","have been saved."],rows:[300,344,388,464,504]},thinkend:{title:"Deep thinking",detail:["Form submissions fell from 90% to 75%,","a drop of 15 percentage points."],rows:[300,344,388,480,524]}};function Yd({stage:n}){const{title:e,detail:t,rows:i}=Xd[n],r=n==="thinkend",s=n==="thinkbad",a=s?"#ff7778":"#82adff";return l.jsxs(l.Fragment,{children:[l.jsx("text",{x:"44",y:"259",fontSize:"16",fontWeight:"650",children:e}),l.jsxs("text",{x:"334",y:"259",textAnchor:"end",fill:"#a6afbe",children:[r?5:2," / 5 complete"]}),l.jsx("path",{d:"M28 "+i[0]+"V"+i[4],stroke:"#2b3341"}),Zd.map((o,c)=>{const u=c<2||r,d=u?"#f1f3f7":c===2?a:"#a6afbe",h=u?"Done":c===2?s?"Failed":"Running":s?"Skipped":"Pending";return l.jsxs("g",{transform:"translate(28 "+i[c]+")",children:[l.jsx("circle",{r:u||c===2?9:6,fill:u?"#0656ff":c===2&&s?a:"#171b22",stroke:u?"none":c===2?a:"#414855"}),u?l.jsx("path",{d:"M-4 0l3 3 5-6",fill:"none",stroke:"white",strokeWidth:"1.4"}):c===2&&(s?l.jsx("text",{y:"5",textAnchor:"middle",fill:"white",children:"!"}):l.jsx("circle",{r:"4",fill:a})),l.jsx("text",{x:"24",y:"5",fill:d,children:o}),l.jsx("text",{x:"308",y:"5",fill:u?"#a6afbe":d,textAnchor:"end",fontSize:"12",children:h})]},o)}),t.map((o,c)=>l.jsx("text",{x:"52",y:i[2]+36+c*22,fill:"#b0b8c5",children:o},o))]})}function $d({src:n,stage:e,label:t}){const i=e==="thinkrun";return l.jsxs("svg",{role:"img","aria-label":t,className:"oa-ui oa-hand",viewBox:"0 0 390 844",children:[l.jsx("rect",{x:"80",y:"104",width:"278",height:"72",rx:"16",fill:"#242a33"}),l.jsx("rect",{x:"16",y:"630",width:"358",height:"156",rx:"16",fill:"#23262e"}),l.jsxs(_l,{src:n,children:[l.jsx("rect",{width:"390",height:"88"}),l.jsx("rect",{x:"12",y:"189",width:"90",height:"33"}),l.jsx("rect",{x:"14",y:"240",width:"26",height:"26"}),i&&l.jsx("circle",{cx:"195",cy:"598",r:"20"}),l.jsx("circle",{cx:"40",cy:"664",r:"11"}),l.jsx("rect",{x:"28",y:"742",width:"113",height:"40"}),l.jsx("rect",{x:"283",y:"742",width:"80",height:"40"}),l.jsx("rect",{x:"135",y:"821",width:"120",height:"10"})]}),l.jsx("text",{x:"94",y:"126",children:"Compare sign-ups over two weeks."}),l.jsx("text",{x:"94",y:"146",children:"Where did conversion drop?"}),l.jsx("text",{x:"94",y:"166",children:"Suggest two things to check."}),l.jsx(Yd,{stage:e}),e==="thinkbad"&&l.jsxs(l.Fragment,{children:[l.jsx("text",{x:"16",y:"547",fill:"#b0b8c5",children:"Analysis failed. No credits used."}),l.jsx("rect",{x:"16",y:"564",width:"80",height:"44",rx:"22",fill:"#303641"}),l.jsx("text",{x:"56",y:"591",textAnchor:"middle",children:"Retry"})]}),e==="thinkend"&&l.jsxs(l.Fragment,{children:[l.jsx("text",{x:"16",y:"578",fontSize:"16",fontWeight:"650",children:"Fewer visitors submitted the form."}),l.jsx("text",{x:"16",y:"602",children:"Both weeks had 5,000 visitors. The drop from"}),l.jsx("text",{x:"16",y:"622",children:"90% to 75% meant 750 fewer submissions."})]}),l.jsx("text",{x:"58",y:"670",children:"Standard chat"}),l.jsx("text",{x:"32",y:"712",fontSize:"16",fill:"#b0b8c5",children:i?"Generating a response…":"Ask a follow-up…"}),i&&l.jsx("text",{x:"146",y:"767",fill:"#82adff",children:"Deep thinking"}),l.jsx("text",{x:"195",y:"808",fontSize:"12",textAnchor:"middle",fill:"#a6afbe",children:"One AI can make mistakes. Check important facts."})]})}const G0="/mimo_portfolio/assets/home-v1-CQLuVbDz.png",Wl="/mimo_portfolio/assets/home-v3-BX2JWEkZ.png",Kd=[[505,73,"Write"],[614,83,"Translate"],[736,69,"Photo math"],[840,72,"Q&A"],[952,76,"Edit photo"]],Jd=[["What are the key points in this file?","Read a file and ask follow-up questions"],["Make this sound more natural","Polish the wording without changing the meaning"],["Find information and check the sources","Search the web"],["Find answers in my documents","Try your personal library"]];function Qd(){return l.jsxs("svg",{viewBox:"0 0 1440 1024","aria-hidden":"true",fill:"#142344",fontSize:"14",fontWeight:"500",children:[l.jsx("image",{href:G0,width:"1440",height:"1024"}),l.jsx("rect",{x:"382",y:"397",width:"180",height:"28",fill:"white"}),l.jsx("text",{x:"385",y:"415",fill:"#6a7997",children:"Ask me anything…"}),Kd.map(([n,e,t])=>l.jsxs("g",{children:[l.jsx("rect",{x:n,y:"442",width:e,height:"30",fill:"white"}),l.jsx("text",{x:n+2,y:"463",fontSize:"12",children:t})]},t)),l.jsx("path",{d:"M397 510h145v30H397zM1290 509h85v30h-85z",fill:"white"}),l.jsx("text",{x:"400",y:"530",children:"For you"}),l.jsx("text",{x:"1369",y:"530",textAnchor:"end",children:"Refresh"}),Jd.map(([n,e],t)=>l.jsxs("g",{transform:"translate("+(t%2?937:415)+" "+(t<2?568:672)+")",children:[l.jsx("rect",{width:"430",height:"67",fill:"#f1f3f7"}),l.jsx("text",{x:"2",y:"23",fontSize:"16",fontWeight:"650",children:n}),l.jsx("text",{x:"2",y:"53",children:e})]},n))]})}function ql({en:n,current:e}){const t=e?n?"Free-form chat and task shortcuts":"自由提问与常用任务入口":n?"Persistent input and suggestions":"常驻输入框与推荐卡片",i=e?n?"Summarize files, next to the sphere":"玻璃球右侧的「附件总结」入口":n?"What are the key points in this file?":"「这份资料，有哪些重点？」推荐卡片";return l.jsxs("figure",{className:e?"oa-hd-new":"oa-hd-old",children:[l.jsxs("figcaption",{children:[l.jsx("b",{children:e?"V3":"V1"}),t]}),l.jsx("div",{className:"oa-hd-crop",role:"img","aria-label":i,children:l.jsx("div",{className:"oa-hd-art","aria-hidden":"true",children:n?e?l.jsx(j0,{web:Wl}):l.jsx(Qd,{}):l.jsx("img",{src:e?Wl:G0,width:"1440",height:"1024",loading:"lazy",decoding:"async",alt:""})})})]})}function eh({en:n}){return l.jsxs("section",{className:"oa-page oa-home-decision","aria-labelledby":"oa-hd-title",children:[l.jsxs("div",{className:"oa-hd-copy",children:[l.jsxs("div",{className:"oa-hd-tag",children:["OneAI",l.jsx("span",{children:"/"}),n?"Homepage redesign":"首页改版"]}),l.jsx("h2",{id:"oa-hd-title",children:n?l.jsxs(l.Fragment,{children:["Task-based",l.jsx("br",{})," navigation"]}):l.jsxs(l.Fragment,{children:["按任务组织",l.jsx("br",{}),"首页入口"]})}),l.jsx("p",{children:n?l.jsx(l.Fragment,{children:"The input box appears on demand. With “Summarize files,” users can select a document without writing a prompt."}):l.jsxs(l.Fragment,{children:["输入框按需展开。用户可通过",l.jsx("span",{className:"oa-hd-action",children:"「附件总结」"}),"直接选取文件，无需编写提示词。"]})}),l.jsx(ql,{en:n,current:!1})]}),l.jsx(ql,{en:n,current:!0})]})}const th=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M216.49,168.49a12,12,0,0,1-17,0L128,97,56.49,168.49a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,216.49,168.49Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,160H48l80-80Z",opacity:"0.2"}),w.createElement("path",{d:"M213.66,154.34l-80-80a8,8,0,0,0-11.32,0l-80,80A8,8,0,0,0,48,168H208a8,8,0,0,0,5.66-13.66ZM67.31,152,128,91.31,188.69,152Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M215.39,163.06A8,8,0,0,1,208,168H48a8,8,0,0,1-5.66-13.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,215.39,163.06Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M212.24,164.24a6,6,0,0,1-8.48,0L128,88.49,52.24,164.24a6,6,0,0,1-8.48-8.48l80-80a6,6,0,0,1,8.48,0l80,80A6,6,0,0,1,212.24,164.24Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M210.83,162.83a4,4,0,0,1-5.66,0L128,85.66,50.83,162.83a4,4,0,0,1-5.66-5.66l80-80a4,4,0,0,1,5.66,0l80,80A4,4,0,0,1,210.83,162.83Z"}))]]),W0=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:th}));W0.displayName="CaretUpIcon";const q0="/mimo_portfolio/assets/room-cherry-JFiKGeKO.png",nh="/mimo_portfolio/assets/chat-v0-original-DpTcWgeM.png",Ci=[[["普通对话","怎么开始学一门新语言？","先挑一个常用场景，比如点咖啡。今天学会一句点单用语，明天试着加上杯型和口味。"],["Chat","How do I start learning a language?","Pick a familiar situation, like ordering coffee. Learn one phrase today, then add a size and a flavor tomorrow."]],[["文本创作","帮我给准备演示的同事写句感谢。","谢谢你帮我梳理演示思路。尤其是开头的例子，让我一下就知道该怎么讲了。"],["Writing","Help me thank a colleague for preparing my presentation.","Thanks for helping me plan the presentation. Your opening example made it much easier to tell the story."]],[["多语言翻译","把「明天上午十点开会」翻译成英文。","The meeting starts at 10 a.m. tomorrow."],["Translation","Translate “The meeting starts at 10 a.m. tomorrow” into Chinese.","明天上午十点开会。"]],[["拍题答疑","2x + 3 = 11，第二步为什么要除以 2？","两边先减 3，得到 2x = 8。左边是两个 x，所以两边同时除以 2，就得到 x = 4。"],["Photo math","2x + 3 = 11. Why divide by 2 in the next step?","Subtract 3 from both sides to get 2x = 8. Since the left side has two copies of x, divide both sides by 2 to get x = 4."]],[["百科问答","为什么海水看起来是蓝色的？","阳光进入海水后，红光比蓝光更容易被吸收。散射回我们眼中的光里，蓝光占比更高。"],["Q&A","Why does the ocean look blue?","Water absorbs red light more readily than blue light. More of the light scattered back to our eyes is blue."]],[["AI 修图","保留白墙和原木茶几，换上青绿色沙发和樱桃挂画。"],["Photo editing","Keep the white wall and wood table. Add a green sofa and a painting of cherries."]]];function ih({en:n}){return l.jsxs("div",{className:"oa-cd-legacy",children:[l.jsx("img",{src:nh,loading:"lazy",draggable:"false",alt:n?"Writing, Translation and Photo math fit on screen. The fourth tool is cut off.":"旧版输入框上方只看得全文本创作、多语言翻译和拍题答疑，第四项只露出一角。"}),n&&l.jsxs("svg",{viewBox:"0 0 331 151","aria-hidden":"true",children:[l.jsx("path",{fill:"#f0f3f8",d:"M41 19h54v26H41zM130 19h67v26h-67zM233 19h59v26h-59z"}),l.jsxs("g",{fill:"#142344",fontSize:"10.3",fontWeight:"600",children:[l.jsx("text",{x:"44",y:"35",children:"Writing"}),l.jsx("text",{x:"132",y:"35",children:"Translate"}),l.jsx("text",{x:"234",y:"35",textLength:"54",lengthAdjust:"spacingAndGlyphs",children:"Photo math"})]}),l.jsx("path",{fill:"#fff",d:"M21 62h114v22H21z"}),l.jsx("text",{x:"23",y:"78",fontSize:"12.5",fill:"#718097",children:"Ask me anything…"})]})]})}function Zl({index:n}){return l.jsx("span",{"aria-hidden":"true",className:"oa-cd-icon",style:{"--row":n}})}function rh({en:n}){const[e,t]=w.useState(0),[i,r]=w.useState(!0),s=w.useRef(null),a=w.useRef(null),o=w.useId(),[c,u,d]=Ci[e][+n];function h(m){t(m),r(!1),s.current.focus({preventScroll:!0})}function f(m){var p;if(m.key==="Escape"&&i){m.preventDefault(),m.stopPropagation(),h(e);return}const x=(p=a.current)==null?void 0:p.children,v=x?Array.from(x).indexOf(m.target):-1,g={ArrowDown:v<0?e:(v+1)%Ci.length,ArrowUp:v<0?e:(v+Ci.length-1)%Ci.length,Home:0,End:Ci.length-1}[m.key];g!==void 0&&(m.preventDefault(),r(!0),requestAnimationFrame(()=>{var S;return(S=a.current)==null?void 0:S.children[g].focus({preventScroll:!0})}))}return l.jsxs("figure",{className:"oa-cd-figure",children:[l.jsxs("figcaption",{className:"oa-cd-label",children:["V3　",i?n?"Mode menu":"模式菜单":c]}),l.jsx("div",{className:"oa-cd-stage",onKeyDown:f,children:l.jsxs("div",{className:"oa-cd-demo",children:[i?l.jsx("div",{className:"oa-cd-menu",id:o,ref:a,role:"group","aria-label":n?"Conversation modes":"会话模式",children:Ci.map((m,x)=>l.jsxs("button",{type:"button","aria-pressed":e===x,onClick:()=>h(x),children:[l.jsx(Zl,{index:x}),m[+n][0]]},x))}):l.jsxs("div",{className:"oa-cd-example","aria-live":"polite",children:[l.jsx("div",{children:u}),l.jsx("strong",{children:"One AI"}),d||l.jsx("img",{className:"oa-cd-room",src:q0,alt:n?"Edited room with a green sofa and cherry artwork":"修图后的青绿色沙发和樱桃挂画"})]}),l.jsxs("div",{className:"oa-cd-input",children:[l.jsxs("button",{type:"button",ref:s,"aria-expanded":i,"aria-controls":i?o:void 0,onClick:m=>{r(!i),!i&&m.detail===0&&requestAnimationFrame(()=>{var x;return(x=a.current)==null?void 0:x.children[e].focus({preventScroll:!0})})},children:[l.jsx(Zl,{index:e}),c,l.jsx(W0,{"aria-hidden":"true"})]}),l.jsx("div",{className:"oa-cd-placeholder",children:n?i?"Ask me anything…":"Ask a follow-up…":i?"问我任何问题…":"继续提问…"}),l.jsx("div",{className:"oa-cd-toolbar","aria-hidden":"true","data-mode":e})]})]})})]})}function sh({en:n}){return l.jsxs("section",{className:"oa-chat-decision","aria-label":n?"OneAI app composer":"OneAI 会话框设计",children:[l.jsxs("div",{className:"oa-cd-copy",children:[l.jsxs("div",{className:"oa-cd-kicker",children:["OneAI　 /　",n?"Mobile composer":"App 会话输入框"]}),l.jsx("h2",{children:n?l.jsxs(l.Fragment,{children:["Switching",l.jsx("br",{})," chat modes"]}):l.jsxs(l.Fragment,{children:["在输入框内",l.jsx("br",{}),"切换模式"]})}),l.jsx("p",{children:n?"The active mode stays visible. A vertical menu shows all five tools without horizontal scrolling.":l.jsxs(l.Fragment,{children:["输入框保留当前模式。展开菜单后，",l.jsx("br",{}),"五项工具同时可见，无需横向滑动。"]})}),l.jsxs("figure",{className:"oa-cd-old",children:[l.jsx("figcaption",{className:"oa-cd-label",children:n?"Before　Scrollable tabs":"旧版　横向滚动标签"}),l.jsx(ih,{en:n})]})]}),l.jsx("div",{className:"oa-cd-new",children:l.jsx(rh,{en:n})})]})}const ah="/mimo_portfolio/assets/knowledge-original-ByqL0ZrN.png",ha="/mimo_portfolio/assets/knowledge-v3-BKpkRIwi.png";function oh(n){var o,c,u;const e=n.currentTarget.closest(".oa-story"),t=e==null?void 0:e.querySelector(".oa-knowledge");if(!t)return;const i=((o=document.querySelector(".mast"))==null?void 0:o.offsetHeight)||0,r=((u=(c=e.closest(".project"))==null?void 0:c.querySelector(".project-chapters"))==null?void 0:u.offsetHeight)||0,s=t.getBoundingClientRect(),a=i+Math.max(0,(window.innerHeight-i-r-s.height)/2);t.focus({preventScroll:!0}),window.scrollTo({top:window.scrollY+s.top-a,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function lh({en:n}){const e=n?"Original library with a file named Weekend trip.txt":"旧版知识库列表中的周末旅行计划.txt",t=n?"The weekend trip plan with its original text and a button to ask about it":"周末旅行计划的原文预览，下方是针对资料提问入口";return l.jsxs("section",{className:"oa-knowledge-decision","aria-label":n?"Personal library redesign":"个人知识库改版",children:[l.jsxs("div",{children:[l.jsxs("div",{className:"oa-kd-label",children:["OneAI　 /　",n?"Personal library":"个人知识库"]}),l.jsx("h2",{children:n?l.jsxs(l.Fragment,{children:["Questions in",l.jsx("br",{})," file previews"]}):l.jsxs(l.Fragment,{children:["在原文预览中",l.jsx("br",{}),"发起提问"]})}),l.jsx("p",{children:n?"Summaries help users identify the right file. The preview links each question to that file.":l.jsxs(l.Fragment,{children:["文件摘要帮助用户区分相似资料。",l.jsx("br",{}),"提问时，系统自动引用当前文件。"]})}),l.jsxs("figure",{className:"oa-kd-original",children:[l.jsxs("figcaption",{children:[n?"Before":"旧版",l.jsx("span",{className:"oa-kd-wide",children:n?"File list":"文件列表"}),l.jsx("span",{className:"oa-kd-small",children:n?"File names":"文件名称"})]}),l.jsx("div",{className:"oa-kd-cut",children:l.jsx("img",{src:ah,alt:e,width:"780",height:"494",loading:"lazy",decoding:"async"})})]})]}),l.jsxs("figure",{className:"oa-kd-current",children:[l.jsxs("figcaption",{children:["V3",l.jsx("span",{className:"oa-kd-wide",children:n?"Source preview and questions":"原文预览与提问入口"}),l.jsx("span",{className:"oa-kd-small",children:n?"Source preview and questions":"原文预览与提问入口"})]}),l.jsxs("div",{className:"oa-kd-stack",children:[l.jsx("img",{className:"oa-kd-wide",src:ha,alt:t,width:"794",height:"549",loading:"lazy",decoding:"async"}),l.jsxs("div",{className:"oa-kd-small",children:[l.jsx("div",{className:"oa-kd-cut",children:l.jsx("img",{src:ha,alt:t,width:"794",height:"549",loading:"lazy",decoding:"async"})}),l.jsx("div",{className:"oa-kd-cut",children:l.jsx("img",{src:ha,alt:"",width:"794",height:"549",loading:"lazy",decoding:"async"})})]}),l.jsx("button",{type:"button",className:"oa-kd-ask",onClick:oh,"aria-label":n?"Ask about this file, view the example":"针对资料提问，查看会话示例"})]})]})]})}const ch=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M216,48V88H40V48a8,8,0,0,1,8-8H208A8,8,0,0,1,216,48Z",opacity:"0.2"}),w.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,48H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,34H182V24a6,6,0,0,0-12,0V34H86V24a6,6,0,0,0-12,0V34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM48,46H74V56a6,6,0,0,0,12,0V46h84V56a6,6,0,0,0,12,0V46h26a2,2,0,0,1,2,2V82H46V48A2,2,0,0,1,48,46ZM208,210H48a2,2,0,0,1-2-2V94H210V208A2,2,0,0,1,208,210Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,36H180V24a4,4,0,0,0-8,0V36H84V24a4,4,0,0,0-8,0V36H48A12,12,0,0,0,36,48V208a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V48A12,12,0,0,0,208,36ZM48,44H76V56a4,4,0,0,0,8,0V44h88V56a4,4,0,0,0,8,0V44h28a4,4,0,0,1,4,4V84H44V48A4,4,0,0,1,48,44ZM208,212H48a4,4,0,0,1-4-4V92H212V208A4,4,0,0,1,208,212Z"}))]]),Z0=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:ch}));Z0.displayName="CalendarBlankIcon";const uh=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M93.82,116.64A12,12,0,0,0,100,106.15V40.74A12,12,0,0,0,83,29.83,108.26,108.26,0,0,0,20,128c0,3.37.16,6.76.47,10.1a12,12,0,0,0,17.76,9.38ZM76,62.06v37L44.81,116.36A84.39,84.39,0,0,1,76,62.06ZM128,20a12,12,0,0,0-12,12v89.53L39.18,166.27a12,12,0,0,0-4.3,16.46A108,108,0,1,0,128,20Zm0,192a84.47,84.47,0,0,1-65.57-31.5L134,138.79a12,12,0,0,0,6-10.37V44.85A84,84,0,0,1,128,212Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M96,37.5v72l-62.4,36A96,96,0,0,1,96,37.5Z",opacity:"0.2"}),w.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM232,128A104,104,0,0,1,38.32,180.7a8,8,0,0,1,2.87-11L120,123.83V32a8,8,0,0,1,8-8,104.05,104.05,0,0,1,89.74,51.48c.11.16.21.32.31.49s.2.37.29.55A103.34,103.34,0,0,1,232,128Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M102,109.5v-72a6,6,0,0,0-8-5.66A102,102,0,0,0,27.7,146.59a6,6,0,0,0,8.9,4.11l62.4-36A6,6,0,0,0,102,109.5ZM90,106l-51.66,29.8Q38,131.91,38,128A90.1,90.1,0,0,1,90,46.42Zm38-80a6,6,0,0,0-6,6v93L42.2,171.46a6,6,0,0,0-2.15,8.22A102,102,0,1,0,128,26Zm0,192a90.48,90.48,0,0,1-74.38-39.31L131,133.61a6,6,0,0,0,3-5.19V38.2A90,90,0,0,1,128,218Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M100,109.5v-72a4,4,0,0,0-5.33-3.77,100,100,0,0,0-65,112.5A4,4,0,0,0,35.6,149L98,113A4,4,0,0,0,100,109.5Zm-8-2.31L36.67,139.11A92,92,0,0,1,92,43.34ZM128,28a4,4,0,0,0-4,4v94.12L43.2,173.18a4,4,0,0,0-1.43,5.49A100,100,0,1,0,128,28Zm0,192a92.47,92.47,0,0,1-77.22-42L130,131.88a4,4,0,0,0,2-3.46V36.09A92,92,0,0,1,128,220Z"}))]]),X0=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:uh}));X0.displayName="ChartPieSliceIcon";const dh=[[1,1,0,0,0,0,1,2,3,2,1,2,4,3,1,2,2,3,8,10,8,3,2,1],[1,0,0,0,0,1,1,2,4,2,2,3,5,4,2,1,2,4,6,10,7,4,2,1],[0,1,0,1,0,1,2,5,4,1,2,3,5,3,2,1,3,5,8,12,10,5,4,2],[1,0,1,0,1,1,2,4,5,2,1,4,6,4,1,2,4,6,10,14,11,5,3,2],[1,1,0,0,0,1,2,3,2,2,3,4,5,3,2,3,4,3,7,9,8,4,2,2],[0,1,0,0,0,0,0,1,2,3,2,3,6,4,1,2,3,3,8,7,6,2,1,1],[1,0,0,0,0,1,1,2,3,3,3,5,7,4,4,3,2,4,8,9,8,4,3,1]],js={light:["#edf2f9","#d8e8fc","#bbdbff","#94d1fc","#64ccf5","#2dcbe6","#03c5d8","#00b1e6","#059ded","#0786f8","#096ffc","#0a5bfa","#084bf5","#083ed4","#072eb0"],dark:["#121519","#242a32","#203b69","#1253b8","#1062f8","#0f83ff","#08a2ff","#0abfff","#08d6f7","#00e5e1","#17eed8","#4bf5dd","#7bffe9","#aafff4","#e2fffd"]},Qr=n=>n.reduce((e,t)=>e+t,0);function hh(n){const e=n==="Free",t=dh.map((f,m)=>f.map((x,v)=>e?Math.floor(x/4):n==="Pro"?x*(6+(v+2*m)%5):x)),i=t.map(Qr),r=t[0].map((f,m)=>Qr(t.map(x=>x[m]))),s=Qr(i),a=Math.max(...t.flat()),o=t.flat().indexOf(a),c=r.slice(0,22).map((f,m)=>Qr(r.slice(m,m+3))),u=Math.max(...c),d=c.indexOf(u);return{cells:t.flat().map((f,m)=>{const x=Math.floor(m/24),v=m%24,g=f/a,p=f?e||g<.22?1:g>.55?4:2+(x+v)%2:0;return{day:x,hour:v,value:f,task:p,tone:Math.round(g*(js.light.length-1))}}),days:i,hours:r,peak:o,high:a,total:s,start:d,used:u,daily:e,toneCount:js.light.length}}const{sin:fa,cos:Xl,PI:fh}=Math,ph=n=>Math.min(1,Math.max(0,n)),Yl=n=>{const e=ph(n);return e*e*(3-2*e)};function mh(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function gh(n,e,t,i){const r=t.clientWidth,s=t.clientHeight,a=Math.min(2,Math.max(1.5,devicePixelRatio));n.width=Math.round(n.clientWidth*a),n.height=Math.round(n.clientHeight*a),e.setTransform(a,0,0,a,0,0);const o=t.querySelectorAll("[role=gridcell]"),c=parseFloat(getComputedStyle(t).rowGap),u=(r+c)/24,d=(s+c)/7,h=mh(5231),f=Math.max(.8,Math.min(1.55,r/486)),m=Math.min(150,Math.max(55,Math.floor(u*d*.38))),x=i.cells.map(({hour:g,day:p,tone:S},_)=>{const y=[];for(let L=0;L<m;L++){const E=(h()-.5)*(u-c),A=(h()-.5)*(d-c),C=h()*fh*2,M=h()**2;y.push({x:E,y:A,dx:M*Xl(C)*r*.095,dy:M*fa(C)*s*.24,speed:.6+h()*.8,size:f*(.54+h()*.88),phase:C})}return{node:o[_],tone:S,dots:y,x:(g+.5)*u-c*.5,y:(p+.5)*d-c*.5,dustTone:Math.round(6+S*(1-6/(i.toneCount-1))),delay:(g+2*h())/25*.54}});let v=!1;return(g,p,S,_)=>{if(!(v&&g===1)){v=g===1,e.clearRect(0,0,r,s);for(const y of x){if(v){y.node.style.removeProperty("--density");continue}const{node:L,dots:E,x:A,y:C,delay:M}=y,b=Yl((g-(p?M:.54-M))/.46),U=Yl((b-.72)/.28);if(L.style.setProperty("--density",U.toFixed(3)),U===1)continue;const B=1-b,j=A/r,Z=C/s,X=B*(1-j*.65),q=r*X*(.125-.25*j),Q=-s*(X*(.115-.2*j)+.05*B*fa(j*10+Z*3+S*1.25));e.fillStyle=_[B>.12?y.dustTone:y.tone],e.globalAlpha=(1-U)*(.84-.16*B);for(const I of E){const le=I.phase+S*I.speed+j*8,xe=A+I.x+q*I.speed+B*(I.dx+fa(le)*u*.57),ee=C+I.y+Q*I.speed+B*(I.dy+Xl(le)*d*.4+(s*.5-C)*.34);e.fillRect(xe,ee,I.size,I.size)}}}}}function xh(n,e,t,i){const r=n.getContext("2d");if(!r)return{update(){},destroy(){}};let s,a,o=0,c=0,u=0,d=0,h=!1,f=!1,m=!1,x=null,v=null,g=!1;function p(E){if(o=0,!h||document.hidden||!a)return;const A=c?Math.min(.08,(E-c)/1e3):0;c=E;const C=f&&!m&&x===null;C&&(u+=A,d=(d+A)%14);const M=C?d>4&&d<6.3?55:d>7&&d<10?t.peak:null:null;M!==v&&(v=M,i(M));const b=m||x!==null||!C&&g?1:Math.min(1,d/2.15,(14-d)/2.05);a(b,d<7,u,s),C&&(o=requestAnimationFrame(p))}function S(){cancelAnimationFrame(o),c=0,p(performance.now())}function _(){!h||!e.clientWidth||!e.clientHeight||(a=gh(n,r,e,t),S())}const y=new ResizeObserver(_);y.observe(e);const L=new IntersectionObserver(([E])=>{h=E.isIntersecting,h?_():(cancelAnimationFrame(o),a=null,d=0,g=!1)});return L.observe(e),{update(E,A,C,M){s=M,(C!==null||x!==null)&&(d=2.3),f=E,m=A,x=C,E&&(g=!0),S()},destroy(){cancelAnimationFrame(o),L.disconnect(),y.disconnect()}}}const Y0=[["周一","周二","周三","周四","周五","周六","周日"],["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]],$0=[["无消耗","普通对话","文本翻译","文本创作","对话生图"],["Idle","Chat","Translation","Writing","Images"]],vh=Array.from({length:24},(n,e)=>String(e).padStart(2,"0")),oi=n=>String(n).padStart(2,"0")+":00",li=(n,e)=>n.toLocaleString("en-US")+(e?n===1?" credit":" credits":" 点"),go=(n,e)=>Math.round(n*100/e)+"%";function _h(n){return window.addEventListener("palettechange",n),()=>window.removeEventListener("palettechange",n)}function yh(){return document.documentElement.dataset.theme==="dark"?js.dark:js.light}function Mh({cell:n,data:e,en:t}){const{day:i,hour:r,value:s,task:a}=n,o=e.days[i],c=r>=6&&r<18?vd:_d;return l.jsxs("div",{className:"oa-heat-tip","aria-hidden":"true","data-left":r>=12,style:{"--column":(r+.5)/24*100+"%","--row":(i+.5)/7*100+"%"},children:[l.jsxs("div",{className:"oa-heat-time",children:[l.jsx(c,{size:"1.2em",weight:"fill"}),Y0[+t][i],l.jsx("span",{children:oi(r)})]}),l.jsxs("div",{className:"oa-heat-detail",children:[l.jsxs("div",{children:[l.jsx("strong",{children:s}),t?s===1?"credit":"credits":"点",l.jsx("span",{children:$0[+t][a]})]}),l.jsxs("dl",{children:[l.jsxs("div",{children:[l.jsxs("dt",{children:[l.jsx(Z0,{weight:"fill"}),t?"Day total":"当日用量"]}),l.jsx("dd",{children:t?o:li(o,t)})]}),l.jsxs("div",{children:[l.jsxs("dt",{children:[l.jsx(X0,{weight:"fill"}),t?"Day share":"当日占比"]}),l.jsx("dd",{children:go(s,o)})]})]})]})]})}function Sh({plan:n,en:e,active:t,quiet:i,children:r}){const[s,,a]=n,o=w.useMemo(()=>hh(s),[s]),c=w.useSyncExternalStore(_h,yh),{cells:u,peak:d,total:h,used:f,start:m,daily:x}=o,v=Y0[+e],g=u[d],p=w.useId(),S=w.useRef(null),_=w.useRef(null),y=w.useRef(null),[L,E]=w.useState(null),[A,C]=w.useState(null),M=L??(t&&!i?A:null),b=u[M??d],U=a.toLocaleString("en-US"),B=h.toLocaleString("en-US");w.useLayoutEffect(()=>{const X=xh(S.current,_.current,o,C);return y.current=X,X.destroy},[o]),w.useLayoutEffect(()=>y.current.update(t,i,L,c),[t,i,L,c]),w.useLayoutEffect(()=>{t||E(null)},[t]);function j(X){if(X.pointerType==="touch"&&!X.buttons&&X.type==="pointermove")return;const q=_.current.getBoundingClientRect(),Q=(I,le)=>Math.min(le-1,Math.max(0,Math.floor(I*le)));E(24*Q((X.clientY-q.top)/q.height,7)+Q((X.clientX-q.left)/q.width,24))}function Z(X){const{day:q,hour:Q}=b,I=q*24+Q,le={ArrowLeft:I-(Q>0?1:0),ArrowRight:I+(Q<23?1:0),ArrowUp:I-(q>0?24:0),ArrowDown:I+(q<6?24:0),Home:q*24,End:q*24+23}[X.key];if(X.key==="Escape"){X.stopPropagation(),E(null);return}le!==void 0&&(X.preventDefault(),X.stopPropagation(),E(le))}return l.jsxs("div",{className:"oa-heat-panel","data-hot":M!==null,children:[l.jsxs("div",{className:"oa-heat-head",children:[l.jsxs("div",{children:[r,l.jsxs("span",{children:[s," · ",x?e?B+" used · "+U+"/day":"共用 "+B+" 点 · 每天 "+U+" 点":e?l.jsxs(l.Fragment,{children:[B," / ",U,l.jsx("span",{className:"oa-heat-unit",children:" credits"})]}):"已用 "+B+" / "+U+" 点"]})]}),l.jsxs("div",{className:"oa-heat-peak",children:[l.jsx("span",{children:e?"Peak hour":"高峰时段"}),l.jsxs("div",{children:[v[g.day],"  ",oi(g.hour)," ",l.jsx("b",{children:li(g.value,e)})]})]})]}),l.jsxs("div",{className:"oa-heat-plot",children:[l.jsx("div",{className:"oa-heat-days","aria-hidden":"true",children:v.map((X,q)=>l.jsx("span",{"data-lit":M!==null&&b.day===q,children:X},q))}),l.jsxs("div",{className:"oa-heat-body",children:[l.jsx("div",{ref:_,className:"oa-heat-grid",role:"grid","aria-readonly":"true",tabIndex:0,"aria-label":e?"Hourly credit usage":"每小时点数用量","aria-activedescendant":M!==null?p+"-"+M:void 0,onPointerDown:j,onPointerMove:j,onPointerLeave:X=>{X.pointerType!=="touch"&&E(null)},onPointerCancel:()=>E(null),onFocus:X=>{X.target.matches(":focus-visible")&&E(d)},onBlur:()=>E(null),onKeyDown:Z,children:v.map((X,q)=>l.jsx("div",{role:"row",children:u.slice(q*24,q*24+24).map(({hour:Q,value:I,task:le,tone:xe})=>{const ee=q*24+Q;return l.jsx("div",{id:p+"-"+ee,role:"gridcell","aria-selected":M===ee,"data-lit":b.day===q||b.hour===Q,"aria-label":[X,oi(Q),$0[+e][le],li(I,e),e?"Day total":"当日用量",li(o.days[q],e)].join(" "),style:{"--heat":c[xe]}},ee)})},q))}),l.jsx("canvas",{className:"oa-heat-dust",ref:S,"aria-hidden":"true"}),l.jsx(Mh,{cell:b,data:o,en:e})]}),l.jsx("div",{className:"oa-heat-hours","aria-hidden":"true",children:vh.map((X,q)=>l.jsx("span",{"data-lit":M!==null&&b.hour===q,children:q%3===0?X:""},q))})]}),l.jsxs("div",{className:"oa-heat-summary",children:[l.jsx("div",{children:e?oi(m)+" to "+oi(m+3)+" accounted for "+li(f,e)+", "+go(f,h)+" of the weekly total.":oi(m)+" 至 "+oi(m+3)+" 共使用 "+li(f,e)+"，占七日用量的 "+go(f,h)+"。"}),l.jsxs("div",{className:"oa-heat-scale",children:["0",l.jsx("i",{"aria-hidden":"true",style:{backgroundImage:"linear-gradient(to right,"+c.join(",")+")"}}),li(o.high,e),l.jsx("span",{children:"UTC+8"})]})]})]})}const bh=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M108,60A16,16,0,1,1,92,44,16,16,0,0,1,108,60Zm56,16a16,16,0,1,0-16-16A16,16,0,0,0,164,76ZM92,112a16,16,0,1,0,16,16A16,16,0,0,0,92,112Zm72,0a16,16,0,1,0,16,16A16,16,0,0,0,164,112ZM92,180a16,16,0,1,0,16,16A16,16,0,0,0,92,180Zm72,0a16,16,0,1,0,16,16A16,16,0,0,0,164,180Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,32V224a16,16,0,0,1-16,16H64a16,16,0,0,1-16-16V32A16,16,0,0,1,64,16H192A16,16,0,0,1,208,32Z",opacity:"0.2"}),w.createElement("path",{d:"M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M192,16H64A16,16,0,0,0,48,32V224a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V32A16,16,0,0,0,192,16ZM100,200a12,12,0,1,1,12-12A12,12,0,0,1,100,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,80Zm56,120a12,12,0,1,1,12-12A12,12,0,0,1,156,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,80Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M102,60A10,10,0,1,1,92,50,10,10,0,0,1,102,60Zm62,10a10,10,0,1,0-10-10A10,10,0,0,0,164,70ZM92,118a10,10,0,1,0,10,10A10,10,0,0,0,92,118Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,118ZM92,186a10,10,0,1,0,10,10A10,10,0,0,0,92,186Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,186Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M100,60a8,8,0,1,1-8-8A8,8,0,0,1,100,60Zm64,8a8,8,0,1,0-8-8A8,8,0,0,0,164,68ZM92,120a8,8,0,1,0,8,8A8,8,0,0,0,92,120Zm72,0a8,8,0,1,0,8,8A8,8,0,0,0,164,120ZM92,188a8,8,0,1,0,8,8A8,8,0,0,0,92,188Zm72,0a8,8,0,1,0,8,8A8,8,0,0,0,164,188Z"}))]]),K0=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:bh}));K0.displayName="DotsSixVerticalIcon";const wh=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M221.66,90.34,192,120,136,64l29.66-29.66a8,8,0,0,1,11.31,0L221.66,79A8,8,0,0,1,221.66,90.34Z",opacity:"0.2"}),w.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M225.9,74.78,181.21,30.09a14,14,0,0,0-19.8,0L38.1,153.41a13.94,13.94,0,0,0-4.1,9.9V208a14,14,0,0,0,14,14H92.69a13.94,13.94,0,0,0,9.9-4.1L225.9,94.58a14,14,0,0,0,0-19.8ZM94.1,209.41a2,2,0,0,1-1.41.59H48a2,2,0,0,1-2-2V163.31a2,2,0,0,1,.59-1.41L136,72.48,183.51,120ZM217.41,86.1,192,111.51,144.49,64,169.9,38.58a2,2,0,0,1,2.83,0l44.68,44.69a2,2,0,0,1,0,2.83Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224.49,76.2,179.8,31.51a12,12,0,0,0-17,0L133.17,61.17h0L39.52,154.83A11.9,11.9,0,0,0,36,163.31V208a12,12,0,0,0,12,12H92.69a12,12,0,0,0,8.48-3.51L224.48,93.17a12,12,0,0,0,0-17Zm-129,134.63A4,4,0,0,1,92.69,212H48a4,4,0,0,1-4-4V163.31a4,4,0,0,1,1.17-2.83L136,69.65,186.34,120ZM218.83,87.51,192,114.34,141.66,64l26.82-26.83a4,4,0,0,1,5.66,0l44.69,44.68a4,4,0,0,1,0,5.66Z"}))]]),J0=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:wh}));J0.displayName="PencilSimpleIcon";const Eh=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M216.49,79.52l-56-56A12,12,0,0,0,152,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V88A12,12,0,0,0,216.49,79.52ZM160,57l23,23H160ZM60,212V44h76V92a12,12,0,0,0,12,12h48V212Zm112-80a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,132Zm0,40a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,172Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,88H152V32Z",opacity:"0.2"}),w.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,176H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm-8-56V44l44,44Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M212.24,83.76l-56-56A6,6,0,0,0,152,26H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V88A6,6,0,0,0,212.24,83.76ZM158,46.48,193.52,82H158ZM200,218H56a2,2,0,0,1-2-2V40a2,2,0,0,1,2-2h90V88a6,6,0,0,0,6,6h50V216A2,2,0,0,1,200,218Zm-34-82a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,136Zm0,32a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,168Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M210.83,85.17l-56-56A4,4,0,0,0,152,28H56A12,12,0,0,0,44,40V216a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V88A4,4,0,0,0,210.83,85.17ZM156,41.65,198.34,84H156ZM200,220H56a4,4,0,0,1-4-4V40a4,4,0,0,1,4-4h92V88a4,4,0,0,0,4,4h52V216A4,4,0,0,1,200,220Zm-36-84a4,4,0,0,1-4,4H96a4,4,0,0,1,0-8h64A4,4,0,0,1,164,136Zm0,32a4,4,0,0,1-4,4H96a4,4,0,0,1,0-8h64A4,4,0,0,1,164,168Z"}))]]),Cr=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:Eh}));Cr.displayName="FileTextIcon";const Ah=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M250.73,210.63l-56-112a12,12,0,0,0-21.46,0l-20.52,41A84.2,84.2,0,0,1,114,126.22,107.48,107.48,0,0,0,139.33,68H160a12,12,0,0,0,0-24H108V32a12,12,0,0,0-24,0V44H32a12,12,0,0,0,0,24h83.13A83.69,83.69,0,0,1,96,110.35,84,84,0,0,1,83.6,91a12,12,0,1,0-21.81,10A107.55,107.55,0,0,0,78,126.24,83.54,83.54,0,0,1,32,140a12,12,0,0,0,0,24,107.47,107.47,0,0,0,64-21.07,108.4,108.4,0,0,0,45.39,19.44l-24.13,48.26a12,12,0,1,0,21.46,10.73L151.41,196h65.17l12.68,25.36a12,12,0,1,0,21.47-10.73ZM163.41,172,184,130.83,204.58,172Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224,184H144l40-80ZM96,127.56h0A95.78,95.78,0,0,0,128,56H64A95.78,95.78,0,0,0,96,127.56Z",opacity:"0.2"}),w.createElement("path",{d:"M247.15,212.42l-56-112a8,8,0,0,0-14.31,0l-21.71,43.43A88,88,0,0,1,108,126.93,103.65,103.65,0,0,0,135.69,64H160a8,8,0,0,0,0-16H104V32a8,8,0,0,0-16,0V48H32a8,8,0,0,0,0,16h87.63A87.7,87.7,0,0,1,96,116.35a87.74,87.74,0,0,1-19-31,8,8,0,1,0-15.08,5.34A103.63,103.63,0,0,0,84,127a87.55,87.55,0,0,1-52,17,8,8,0,0,0,0,16,103.46,103.46,0,0,0,64-22.08,104.18,104.18,0,0,0,51.44,21.31l-26.6,53.19a8,8,0,0,0,14.31,7.16L148.94,192h70.11l13.79,27.58A8,8,0,0,0,240,224a8,8,0,0,0,7.15-11.58ZM156.94,176,184,121.89,211.05,176Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M160,129.89,175.06,160H144.94l6.36-12.7v0ZM224,48V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM207.16,188.42l-40-80a8,8,0,0,0-14.32,0L139.66,134.8a62.31,62.31,0,0,1-23.61-10A79.61,79.61,0,0,0,135.6,80H152a8,8,0,0,0,0-16H112V56a8,8,0,0,0-16,0v8H56a8,8,0,0,0,0,16h63.48a63.73,63.73,0,0,1-15.3,34.05,65.93,65.93,0,0,1-9-13.61,8,8,0,0,0-14.32,7.12,81.75,81.75,0,0,0,11.4,17.15A63.62,63.62,0,0,1,56,136a8,8,0,0,0,0,16,79.56,79.56,0,0,0,48.11-16.13,78.33,78.33,0,0,0,28.18,13.66l-19.45,38.89a8,8,0,0,0,14.32,7.16L136.94,176h46.12l9.78,19.58a8,8,0,1,0,14.32-7.16Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M245.37,213.32l-56-112a6,6,0,0,0-10.74,0l-22.3,44.6A90,90,0,0,1,105,127.19,101.73,101.73,0,0,0,133.82,62H160a6,6,0,0,0,0-12H102V32a6,6,0,0,0-12,0V50H32a6,6,0,0,0,0,12h89.79A89.71,89.71,0,0,1,96,119.23,89.81,89.81,0,0,1,75.11,86,6,6,0,1,0,63.8,90,101.66,101.66,0,0,0,87,127.2,89.56,89.56,0,0,1,32,146a6,6,0,0,0,0,12,101.55,101.55,0,0,0,64-22.63,102.11,102.11,0,0,0,54.53,22.17l-27.89,55.78a6,6,0,0,0,10.74,5.36L147.71,190h72.58l14.34,28.68A6,6,0,0,0,240,222a5.87,5.87,0,0,0,2.68-.64A6,6,0,0,0,245.37,213.32ZM153.71,178,184,117.42,214.29,178Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M247.15,212.42l-56-112a8,8,0,0,0-14.31,0l-21.71,43.43A88,88,0,0,1,108,126.93,103.65,103.65,0,0,0,135.69,64H160a8,8,0,0,0,0-16H104V32a8,8,0,0,0-16,0V48H32a8,8,0,0,0,0,16h87.63A87.76,87.76,0,0,1,96,116.35a87.74,87.74,0,0,1-19-31,8,8,0,1,0-15.08,5.34A103.63,103.63,0,0,0,84,127a87.55,87.55,0,0,1-52,17,8,8,0,0,0,0,16,103.46,103.46,0,0,0,64-22.08,104.18,104.18,0,0,0,51.44,21.31l-26.6,53.19a8,8,0,0,0,14.31,7.16L148.94,192h70.11l13.79,27.58A8,8,0,0,0,240,224a8,8,0,0,0,7.15-11.58ZM156.94,176,184,121.89,211.05,176Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M243.58,214.21l-56-112a4,4,0,0,0-7.16,0L157.55,148A92.05,92.05,0,0,1,102,127.36,99.68,99.68,0,0,0,131.91,60H160a4,4,0,0,0,0-8H100V32a4,4,0,0,0-8,0V52H32a4,4,0,0,0,0,8h91.91A91.8,91.8,0,0,1,96,122.05,92,92,0,0,1,73.23,86.67a4,4,0,1,0-7.54,2.66,99.59,99.59,0,0,0,24.3,38A91.59,91.59,0,0,1,32,148a4,4,0,0,0,0,8,99.54,99.54,0,0,0,64-23.21,100.09,100.09,0,0,0,57.66,23l-29.22,58.43a4,4,0,1,0,7.16,3.58L146.47,188h75.06l14.89,29.79A4,4,0,0,0,240,220a4.12,4.12,0,0,0,1.79-.42A4,4,0,0,0,243.58,214.21ZM150.47,180,184,112.94,217.53,180Z"}))]]),Q0=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:Ah}));Q0.displayName="TranslateIcon";const Ch=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M200,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V40A20,20,0,0,0,200,20Zm-4,192H60V44H196ZM80,76A12,12,0,0,1,92,64h72a12,12,0,0,1,0,24H92A12,12,0,0,1,80,76Zm40,52a16,16,0,1,1-16-16A16,16,0,0,1,120,128Zm48,0a16,16,0,1,1-16-16A16,16,0,0,1,168,128Zm-48,48a16,16,0,1,1-16-16A16,16,0,0,1,120,176Zm48,0a16,16,0,1,1-16-16A16,16,0,0,1,168,176Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M176,64v48H80V64Z",opacity:"0.2"}),w.createElement("path",{d:"M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM88,200a12,12,0,1,1,12-12A12,12,0,0,1,88,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,88,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,128,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,128,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,168,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,168,160Zm16-56a8,8,0,0,1-8,8H80a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8h96a8,8,0,0,1,8,8Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M176,58H80a6,6,0,0,0-6,6v48a6,6,0,0,0,6,6h96a6,6,0,0,0,6-6V64A6,6,0,0,0,176,58Zm-6,48H86V70h84Zm30-80H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V40A14,14,0,0,0,200,26Zm2,190a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V40a2,2,0,0,1,2-2H200a2,2,0,0,1,2,2ZM98,148a10,10,0,1,1-10-10A10,10,0,0,1,98,148Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,138,148Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,178,148ZM98,188a10,10,0,1,1-10-10A10,10,0,0,1,98,188Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,138,188Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,178,188Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M176,60H80a4,4,0,0,0-4,4v48a4,4,0,0,0,4,4h96a4,4,0,0,0,4-4V64A4,4,0,0,0,176,60Zm-4,48H84V68h88Zm28-80H56A12,12,0,0,0,44,40V216a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V40A12,12,0,0,0,200,28Zm4,188a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V40a4,4,0,0,1,4-4H200a4,4,0,0,1,4,4ZM96,148a8,8,0,1,1-8-8A8,8,0,0,1,96,148Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,136,148Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,176,148ZM96,188a8,8,0,1,1-8-8A8,8,0,0,1,96,188Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,136,188Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,176,188Z"}))]]),eu=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:Ch}));eu.displayName="CalculatorIcon";const Th=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,44H160a43.86,43.86,0,0,0-32,13.85A43.86,43.86,0,0,0,96,44H24A12,12,0,0,0,12,56V200a12,12,0,0,0,12,12H96a20,20,0,0,1,20,20,12,12,0,0,0,24,0,20,20,0,0,1,20-20h72a12,12,0,0,0,12-12V56A12,12,0,0,0,232,44ZM96,188H36V68H96a20,20,0,0,1,20,20V192.81A43.79,43.79,0,0,0,96,188Zm124,0H160a43.71,43.71,0,0,0-20,4.83V88a20,20,0,0,1,20-20h60Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,56V200H160a32,32,0,0,0-32,32,32,32,0,0,0-32-32H24V56H96a32,32,0,0,1,32,32,32,32,0,0,1,32-32Z",opacity:"0.2"}),w.createElement("path",{d:"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,50H160a38,38,0,0,0-32,17.55A38,38,0,0,0,96,50H24a6,6,0,0,0-6,6V200a6,6,0,0,0,6,6H96a26,26,0,0,1,26,26,6,6,0,0,0,12,0,26,26,0,0,1,26-26h72a6,6,0,0,0,6-6V56A6,6,0,0,0,232,50ZM96,194H30V62H96a26,26,0,0,1,26,26V204.31A37.86,37.86,0,0,0,96,194Zm130,0H160a37.87,37.87,0,0,0-26,10.32V88a26,26,0,0,1,26-26h66Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,52H160a36,36,0,0,0-32,19.54A36,36,0,0,0,96,52H24a4,4,0,0,0-4,4V200a4,4,0,0,0,4,4H96a28,28,0,0,1,28,28,4,4,0,0,0,8,0,28,28,0,0,1,28-28h72a4,4,0,0,0,4-4V56A4,4,0,0,0,232,52ZM96,196H28V60H96a28,28,0,0,1,28,28V209.4A35.93,35.93,0,0,0,96,196Zm132,0H160a35.94,35.94,0,0,0-28,13.41V88a28,28,0,0,1,28-28h68Z"}))]]),tu=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:Th}));tu.displayName="BookOpenIcon";const Rh=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,28H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28Zm-4,24v63.72L186.14,97.86a20,20,0,0,0-28.28,0L52,203.72V52ZM85.66,204,172,117.66l32,32V204ZM76,96a20,20,0,1,1,20,20A20,20,0,0,1,76,96Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,40H48a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8h8.69L166.34,106.34a8,8,0,0,1,11.32,0L216,144.69V48A8,8,0,0,0,208,40ZM96,112a16,16,0,1,1,16-16A16,16,0,0,1,96,112Z",opacity:"0.2"}),w.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM208,208H76l96-96,36,36v60ZM96,120A24,24,0,1,0,72,96,24,24,0,0,0,96,120Zm0-32a8,8,0,1,1-8,8A8,8,0,0,1,96,88Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM80,96a16,16,0,1,1,16,16A16,16,0,0,1,80,96Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM46,208V48a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2v82.2l-28.1-28.1a14,14,0,0,0-19.8,0L54.2,210H48A2,2,0,0,1,46,208Zm162,2H71.17l99.41-99.41a2,2,0,0,1,2.83,0L210,147.17V208A2,2,0,0,1,208,210ZM96,118A22,22,0,1,0,74,96,22,22,0,0,0,96,118Zm0-32A10,10,0,1,1,86,96,10,10,0,0,1,96,86Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM208,208H76l96-96,36,36v60ZM96,120A24,24,0,1,0,72,96,24,24,0,0,0,96,120Zm0-32a8,8,0,1,1-8,8A8,8,0,0,1,96,88Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,36H48A12,12,0,0,0,36,48V208a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V48A12,12,0,0,0,208,36ZM44,208V48a4,4,0,0,1,4-4H208a4,4,0,0,1,4,4v87l-31.51-31.52a12,12,0,0,0-17,0L55,212H48A4,4,0,0,1,44,208Zm164,4H66.34L169.17,109.17a4,4,0,0,1,5.66,0L212,146.34V208A4,4,0,0,1,208,212ZM96,116A20,20,0,1,0,76,96,20,20,0,0,0,96,116Zm0-32A12,12,0,1,1,84,96,12,12,0,0,1,96,84Z"}))]]),nu=w.forwardRef((n,e)=>w.createElement(Gt,{ref:e,...n,weights:Rh}));nu.displayName="ImageSquareIcon";const yl="/mimo_portfolio/assets/oneai-i4bBvFH1.svg",Lh="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20168%20216'%20width='336'%20height='432'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%236aafe0'/%3e%3cstop%20offset='.32'%20stop-color='%23d8e7e9'/%3e%3cstop%20offset='.65'%20stop-color='%23fff4d9'/%3e%3cstop%20offset='1'%20stop-color='%23ffdfbd'/%3e%3c/linearGradient%3e%3clinearGradient%20id='lake'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%235eb9db'/%3e%3cstop%20offset='.68'%20stop-color='%231147b4'/%3e%3cstop%20offset='1'%20stop-color='%23062d83'/%3e%3c/linearGradient%3e%3cpattern%20id='print'%20width='2.2'%20height='3.4'%20patternUnits='userSpaceOnUse'%3e%3cpath%20stroke='%23051e74'%20stroke-width='.55'%20d='M0%20.4h3'/%3e%3c/pattern%3e%3c/defs%3e%3cpath%20fill='url(%23sky)'%20d='M0%200h168v165H0z'/%3e%3ccircle%20cx='115'%20cy='62'%20r='35.5'%20fill='%23fb442d'/%3e%3cg%20fill='%23fff7e5'%3e%3cpath%20d='M-2%2060h28l-13%202h27l-4%201H-2zM168%2070h-38l9%201h-17l46%202zM169%2080h-48l18%202h-24l54%202z'/%3e%3cpath%20d='M31%2026h50l-25%201.4H18zm133-8h-26l31-2zM0%2092l32-1-6%202h15l-41%202z'/%3e%3c/g%3e%3cpath%20fill='%23698fce'%20d='M0%20122l46-19%2025%207%2034-2%2013-4%205%201%2022-7%209%202%2017-5v69H0z'/%3e%3cpath%20fill='%23083498'%20d='M-3%20110C14%20104%2035%2087%2051%2069l6%201%204-2%206%201%206-1c21%2023%2041%2040%2065%2050l34%2014v23H-3z'/%3e%3cpath%20fill='%231262d5'%20d='M57%2074L11%20123l19-10L0%20140l59-17-10%2011%2019-3%201-32%2010%2016-3-27%2023%2024%2027%2012-19-13%2020%207L68%2072z'/%3e%3cpath%20fill='%23fffbe9'%20d='M-1%20111C18%20101%2034%2087%2051%2069l6%201%204-2%206%201%206-1q22%2027%2052%2045l-20-9%207%207-23-16%202%205-12-11%205%2011-14-17%204%2015-5-7-4%2015-1-22-9%2010%203-9-15%2020%203-10-17%2014%207-10-23%2014%208-10z'/%3e%3cpath%20fill='%238dc6e7'%20d='M60%2071l-8%2014%209-9-2%205%207-7%207%208-3-9%2010%208-7-11-9%201zM2%20118l26-16-10%2011zm90-22%2021%2011-12-4z'/%3e%3cg%20fill='none'%20stroke='%238bbfed'%20stroke-width='1.1'%3e%3cpath%20d='M59%2091l-26%2034m22-23-4%209-13%2012m30-21%205%2022m8-28%208%2016-5-5%208%2014m3-14%2021%2014m-82-18L8%20123'/%3e%3c/g%3e%3cpath%20fill='%23132467'%20d='M0%20132l14-4%2016%201%2015-5%2018%204%2010-4%2019%201%206-4%2021%209%2019-4%2031-15v46H0z'/%3e%3cpath%20fill='%23337fd5'%20d='M0%20121l24%208%2011-1%2013%205%2024%203%2018-2%2011-4%2010%202%2024-5%206%202%2027-8v34H0z'/%3e%3cpath%20fill='%23071f5e'%20d='M0%20131l7%202%202-5%202%206%204-2%2014%204%202-3%202%204%207%201%202-3%202%204%2028%204%2027-1%2013-4%208%201%208-4%2010%201%203-5%202%202%208-4%202-7%202%205%207-1%202-7%204%202v32H0z'/%3e%3cpath%20d='M0%20147h168v69H0z'%20fill='url(%23lake)'/%3e%3cg%20fill='%23fff8dd'%3e%3cpath%20d='M-2%20148h169l-35%201-85%20.7zm6%204%2076-1-10%202zm143%200%2023-1v2zM0%20157l38-1-13%202zm43%200%2049-1%2013%201zm41%207%2050-1-19%202zm-73%202%2057-2-17%202zm9%2010%2044-3-7%202zm-21%205%2033-2-17%202zm56%201%2033-1-13%201zm55-6%2056-2-11%202zm-31%2011%2054-2-29%202zm-77%203%2032-1-16%202z'/%3e%3cpath%20d='M0%20154l11%201H0zm35%207%2025-2%206%202zm49%2010%208-1%2037-1-7%202zm55-6%2028-2v1zm-14%2015%2019-2%2015%201zm-88%201%2010-2h12zm-33-9%2021-2H5z'/%3e%3c/g%3e%3cpath%20d='M0%200h168v216H0z'%20fill='url(%23print)'%20opacity='.22'/%3e%3cpath%20fill='%23fffbe2'%20d='M116%20161l-18-1q13-10%2018-28zm2-15%207%2015-7-1z'/%3e%3cpath%20fill='%230c214d'%20d='M117%20129h1v34h-1zm-23%2033%2040-1-8%205h-24z'/%3e%3cpath%20fill='%23fa6139'%20d='M118%20130l10%203-10%201z'/%3e%3cpath%20stroke='%23d7ecf8'%20d='M96%20167h42m-34%205h22m-21%206h9'/%3e%3cpath%20fill='%23071e62'%20d='M10%2043q10-2%2016%204%203-8%2011-10-7%205-10%2014-5-6-17-8zm22-11q7-1%2012%203%204-5%209-6-7%204-9%209-6-5-12-6z'/%3e%3cpath%20fill='none'%20stroke='%23fff6dd'%20stroke-width='1.1'%20d='M105%20199q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200'/%3e%3c/svg%3e",Ph="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20168%20216'%20width='336'%20height='432'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%2394cae7'/%3e%3cstop%20offset='.46'%20stop-color='%23fff5df'/%3e%3cstop%20offset='1'%20stop-color='%23ffd5a9'/%3e%3c/linearGradient%3e%3clinearGradient%20id='sea'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%232b93de'/%3e%3cstop%20offset='.55'%20stop-color='%231147b4'/%3e%3cstop%20offset='1'%20stop-color='%23062d83'/%3e%3c/linearGradient%3e%3cpattern%20id='lines'%20width='3'%20height='3.4'%20patternUnits='userSpaceOnUse'%3e%3cpath%20stroke='%23062669'%20stroke-width='.55'%20d='M0%20.4h3'/%3e%3c/pattern%3e%3cpath%20id='swell'%20d='M-8%20151q34-17%2091-1t98-5'/%3e%3c/defs%3e%3cpath%20fill='url(%23sky)'%20d='M0%200h168v171H0z'/%3e%3ccircle%20cx='90'%20cy='88'%20r='54'%20fill='%23fc492e'/%3e%3cpath%20d='M-4%2043h20l-7%202h24l-4%201H-4zm168-18h-64l19-2h51zm4%208h-50l19%202h35zm1%2021h-31l36-2zM0%2086h64L0%2089zm0%2013h39l-9%201h29l-59%202zm168%2018h-47l47%202z'%20fill='%23fff9e9'/%3e%3cpath%20d='M0%200h168v166H0z'%20fill='url(%23lines)'%20opacity='.19'/%3e%3cpath%20fill='%237eafdc'%20d='M0%20134c51%207%20100%2020%20168-2v58H0z'/%3e%3cpath%20fill='%23fff9e9'%20d='M0%20140c54-21%20118%2032%20168-10v56H0z'/%3e%3cpath%20fill='url(%23sea)'%20d='M0%20143q34-14%2090%203t80-12v82H0z'/%3e%3cg%20fill='none'%20stroke='%23fff5dc'%20stroke-width='1.45'%3e%3cuse%20href='%23swell'/%3e%3cuse%20href='%23swell'%20y='6'/%3e%3cuse%20href='%23swell'%20y='12'/%3e%3cuse%20href='%23swell'%20y='18'/%3e%3cuse%20href='%23swell'%20y='24'/%3e%3cuse%20href='%23swell'%20y='30'/%3e%3c/g%3e%3cpath%20fill='%2306287e'%20d='M0%20176c46-4%20118%2026%20168-20v39H0z'/%3e%3cpath%20stroke='%235bb8ef'%20d='M0%20178q119%2024%20170-16M31%20186q94%2010%20145-18'%20fill='none'/%3e%3c!--%20The%20two%20points%20of%20the%20tail,%20the%20far%20wing,%20then%20the%20white%20breast.%20--%3e%3cpath%20fill='%230a2157'%20d='M90%2093c36-3%2043%2022%2062%2059-16-7-26-18-33-25l3%207-13-11%203%207-14-12%202%206-22-12z'/%3e%3cpath%20fill='%231961c3'%20d='M94%20102q37%2013%2053%2044l-22-23%202%206z'/%3e%3cpath%20fill='%23061c58'%20d='M100%2079c10-2%2011-17%2027-15q9%201%2013%207l15%201-14%206c-8%2023-48%2034-76%2037q-25%2020-45%2043l19-38-31%207q28-11%2052-26z'/%3e%3cpath%20fill='%231958bc'%20d='M8%20127l52-26%2029-4q-45%2019-81%2030zm32%201%2035-20-23%205-15%2013z'/%3e%3cpath%20fill='%23fffaeb'%20d='M63%20113q37-11%2052-32l23-7c-11%2029-56%2037-75%2039z'/%3e%3cpath%20fill='%23fd5130'%20d='M126%2081q6-5%2015-6-1%206-9%2013z'/%3e%3cpath%20fill='%23fff2cf'%20d='M126%2068l9%202-6%203z'/%3e%3ccircle%20cx='130'%20cy='70.5'%20r='1.25'%20fill='%23141d2b'/%3e%3cpath%20fill='%23061d56'%20d='M108%2088C88%2041%2054%2025%206%2014q15%2014%2039%2024L26%2034l26%2014-17-3Q47%2055%2064%2060L48%2058l20%2011-13-1%2015%209-10-1%209%209-7-1%209%209-6-1%207%208-2%206q24-2%2038-18z'/%3e%3cpath%20fill='%23185abb'%20d='M20%2020C69%2033%2099%2067%20104%2085L93%2092%2070%2063l14%207-26-23%2017%208Q58%2036%2020%2020z'/%3e%3cpath%20fill='none'%20stroke='%2385bdec'%20stroke-width='1.45'%20d='M23%2022q55%2019%2074%2056M41%2039l29%2015M50%2052l20%209m-11%204%2017%208m-11%204%2015%207m-10%202%2011%205M123%20112l16%2021'/%3e%3cpath%20fill='%23fffae2'%20d='M62%20105l-8%206%205-1%208-6zm-9%205-9%205%203%201%2010-6z'/%3e%3cpath%20fill='none'%20stroke='%23fff6dd'%20stroke-width='1.1'%20d='M105%20199q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200'/%3e%3c/svg%3e",Nh="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20208%20116'%20width='416'%20height='232'%20color='%23132f62'%3e%3cdefs%3e%3cpath%20id='tide'%20d='M109%2037c17%200%2021-11%2039-11%2019%200%2023%2011%2040%2011%207%200%2013-2%2018-5'/%3e%3cpattern%20id='dry'%20width='29'%20height='37'%20patternUnits='userSpaceOnUse'%3e%3cpath%20fill='white'%20d='M0%200h29v37H0z'/%3e%3cpath%20stroke='black'%20stroke-width='1.25'%20d='M5%201v2m4%203h2m9-3h1m3%2017h3m-9%203h1m-7%209l-2-1M7%2017h1m12-5h2m0%2022h2M1%2025h2'/%3e%3c/pattern%3e%3cmask%20id='ink'%3e%3crect%20width='100%25'%20height='100%25'%20fill='url(%23dry)'/%3e%3c/mask%3e%3c/defs%3e%3cg%20mask='url(%23ink)'%3e%3cg%20stroke='currentColor'%20fill='none'%3e%3ccircle%20cx='58'%20cy='58'%20r='54'%20stroke-width='3'%20stroke-dasharray='120%201%2049%202%208%201%2075%201%205%202%2060'/%3e%3ccircle%20cx='58'%20cy='58'%20r='49.8'%20stroke-width='1.15'/%3e%3ccircle%20cx='58'%20cy='58'%20r='30.2'%20stroke-width='1.85'%20stroke-dasharray='64%201%2091%202%206%201%2070'/%3e%3cg%20stroke-width='2.4'%20stroke-linecap='round'%3e%3cuse%20href='%23tide'/%3e%3cuse%20href='%23tide'%20x='3'%20y='10'/%3e%3cuse%20href='%23tide'%20x='3'%20y='20'/%3e%3cuse%20href='%23tide'%20x='2'%20y='30'/%3e%3cuse%20href='%23tide'%20y='40'/%3e%3c/g%3e%3cpath%20stroke-width='3.4'%20stroke-linejoin='round'%20d='M38%2045.5h40v25H38zM38%2046l20%2015%2020-15m-27%2010L38%2070m27-14%2013%2014'/%3e%3c/g%3e%3cg%20fill='currentColor'%3e%3ccircle%20cx='18'%20cy='58'%20r='3.2'/%3e%3ccircle%20cx='98'%20cy='58'%20r='3.2'/%3e%3c!--%20Radial%20lettering%20stays%20identical%20in%20the%20offline%20edition.%20--%3e%3cg%20transform='translate(58%2058)'%20fill='none'%20stroke='currentColor'%20stroke-width='2.65'%20stroke-linecap='square'%3e%3cellipse%20transform='rotate(-44)'%20cy='-40'%20rx='4.7'%20ry='5.9'/%3e%3cpath%20transform='rotate(-22)'%20d='M-4-35v-10h.4L4-35v-10'/%3e%3cpath%20d='M3-45h-7v10h7m-6-5h5'/%3e%3cpath%20transform='rotate(25)'%20d='M-4.5-35l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(42)'%20d='M0-45v10'/%3e%3cpath%20transform='rotate(58)'%20d='M-4.5%2045l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(43)'%20d='M0%2035v10'/%3e%3cpath%20transform='rotate(28)'%20d='M-4%2045V35h5a3%203%200%200%201%200%206h-5m5%200%203%204'/%3e%3cpath%20transform='rotate(-2)'%20d='M-5%2045V35l5%207%205-7v10'/%3e%3cpath%20transform='rotate(-24)'%20d='M-4.5%2045l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(-39)'%20d='M0%2035v10'/%3e%3cpath%20transform='rotate(-54)'%20d='M-3%2035v10h6'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e",Ih=Object.assign({"./oneai/story/ahome.webp":wd,"./oneai/story/clock.webp":Ed,"./oneai/story/home.webp":Ad,"./oneai/story/library-generated.webp":Cd,"./oneai/story/listening-study.webp":Td,"./oneai/story/room-original.webp":Rd,"./oneai/story/thinkbad.webp":Ld,"./oneai/story/thinkend.webp":Pd,"./oneai/story/thinkrun.webp":Nd,"./oneai/story/traveltype.webp":Id}),Js=Qe.createContext(!1),iu=[["OneAI","OneAI"],["对话首页","Starting a chat"],["意图澄清","Clarifying intent"],["深度思考","Deep thinking"],["功能选择","Choosing a tool"],["语音输入","Voice input"],["附件问答","Attachments"],["写作与翻译","Writing & translation"],["编辑与重新生成","Editing & retrying"],["对话生图","Image generation"],["AI 修图","Photo editing"],["拍题答疑与联网问答","Solving & research"],["个人知识库","Personal library"],["历史对话","Chat history"],["会员订阅","Membership"],["七日用量","7-day usage"],["佣金钱包","Commission wallet"],["OneAI","OneAI"]],Ki=n=>Ih["./oneai/story/"+n+".webp"];function Si({asset:n,alt:e="",className:t=""}){const i=w.useContext(Js);return l.jsx("img",{className:t,src:Ki(n),alt:Array.isArray(e)?e[+i]:e,loading:"lazy",decoding:"async",draggable:"false"})}const Ml=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function Qs(n){const e=Qe.useRef(null);function t(r){const s=e.current;if(!s||r.pointerId!==s.id)return;const a=r.clientX-s.x,o=r.clientY-s.y;if(!s.horizontal&&Math.abs(a)>6&&Math.abs(a)>Math.abs(o)*1.25&&(s.horizontal=!0,r.currentTarget.setPointerCapture(s.id),r.currentTarget.dataset.dragging="true"),!s.horizontal)return;s.dx=a;const c=Math.max(-1,Math.min(1,a/s.width));r.currentTarget.style.setProperty("--pull",c)}function i(r){const s=e.current;if(!s||r.pointerId!==s.id)return;const a=r.currentTarget;e.current=null,r.type==="pointerup"&&s.horizontal&&Math.abs(s.dx)>Math.min(44,s.width*.16)&&n(s.dx<0?1:-1),delete a.dataset.dragging,a.style.removeProperty("--pull")}return{onPointerDown(r){!r.isPrimary||r.button!==0||r.target.closest("button")||(e.current={x:r.clientX,y:r.clientY,id:r.pointerId,width:r.currentTarget.clientWidth,dx:0})},onPointerMove:t,onPointerUp:i,onPointerCancel:i,onLostPointerCapture(r){r.target===r.currentTarget&&i(r)},onPointerLeave(r){var s;(s=e.current)!=null&&s.horizontal||i(r)},onKeyDown(r){r.key!=="ArrowRight"&&r.key!=="ArrowLeft"||(r.preventDefault(),n(r.key==="ArrowLeft"?-1:1))}}}const Fn=Qe.createContext({chapter:0,quiet:!1});function Fh(n){const[e,t]=w.useState(()=>({chapter:0,quiet:Ml(),dialVisible:!1}));return Qe.useLayoutEffect(()=>Ud(n.current,(i,r,s)=>{t(a=>a.chapter===i&&a.quiet===r&&a.dialVisible===s?a:{chapter:i,quiet:r,dialVisible:s})}),[n]),e}function qr(n,e,t=0){const{chapter:i,quiet:r}=w.useContext(Fn),[s,a]=w.useState(0),[o,c]=w.useState(null),u=i===n&&o===null&&!r,d=e.length,h=e[s];return Qe.useEffect(()=>{if(!u||!h)return;const f=setTimeout(()=>a(m=>(m+1)%d),h);return()=>clearTimeout(f)},[u,h,d,s]),[o??(r?t:s),c,u,r]}function Sl({text:n,playing:e=!0,ms:t,caret:i=!0}){const[r,s]=w.useState(0),{quiet:a}=w.useContext(Fn);return Qe.useEffect(()=>{if(!e&&r===0||a||r>=n.length)return;const o=setTimeout(()=>s(c=>c+1),t);return()=>clearTimeout(o)},[r,n,t,e,a]),l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"oa-sr",children:n}),l.jsx("span",{"aria-hidden":"true",className:i?"oa-typed":"",children:a?n:n.slice(0,r)})]})}function St({n,name:e,children:t,...i}){const r=w.useContext(Js);return l.jsx("section",{className:"oa-page oa-"+e,"data-chapter":n,tabIndex:-1,"aria-label":iu[n-1][+r],...i,children:t})}function Ln({n}){const e=w.useContext(Js);return l.jsx("h2",{className:"oa-title",children:iu[n-1][+e]})}function Dh({en:n}){return l.jsx("section",{className:"case-intro oa-intro","data-chapter":"1",children:l.jsxs("div",{className:"oa-lede",children:[l.jsx("h1",{tabIndex:-1,"aria-label":"OneAI",children:l.jsx("img",{src:yl,alt:"One AI",className:"oa-mark"})}),l.jsxs("div",{className:"oa-credit",children:[ml.product[+n],l.jsx("span",{children:n?"AI product & design system":"AI 产品与设计系统"}),l.jsx("span",{children:"Web   /   H5   /   App"})]})]})})}function Uh({en:n}){return l.jsx(St,{n:2,name:"home",children:l.jsx("div",{className:"oa-home-pair",children:n?l.jsx(qd,{web:Ki("home"),phone:Ki("ahome")}):l.jsxs("picture",{children:[l.jsx("source",{media:"(max-width: 740px)",srcSet:Ki("ahome")}),l.jsx(Si,{className:"oa-web",asset:"home",alt:"One AI 对话首页"})]})})})}const $l=[[3,9,3],[5,20,5],[10,40,10]],Ir=[15,30,60],pa=[["复习","Review","回顾昨天的内容","Review yesterday’s work"],["练习","Practice","完成一个练习","Complete an exercise"],["总结","Recap","记录今天的难点","Note what was difficult"]],kr=n=>(n%3+3)%3;function kh({en:n,position:e,change:t}){const i=Qe.useRef(null),[r,s]=w.useState(null),a=kr(e);function o(d){if(!d.isPrimary||d.button!==0)return;const h=d.currentTarget.getBoundingClientRect();i.current={x:d.clientX,id:d.pointerId,w:h.width,left:d.clientX-h.left<h.width*.29},d.currentTarget.setPointerCapture(d.pointerId),s(0)}function c(d){const h=i.current;(h==null?void 0:h.id)===d.pointerId&&s(Math.max(-1,Math.min(1,(h.x-d.clientX)/(.38*h.w))))}function u(d){const h=i.current;if((h==null?void 0:h.id)!==d.pointerId||(i.current=null,s(null),d.type!=="pointerup"))return;const f=h.x-d.clientX;Math.abs(f)>h.w*.085?t(Math.sign(f)):Math.abs(f)<7&&t(h.left?-1:1)}return l.jsx("div",{className:"oa-daily",role:"slider",tabIndex:0,"aria-label":n?"Minutes per day":"每天学习时长","aria-valuemin":15,"aria-valuemax":60,"aria-valuenow":Ir[a],"aria-valuetext":Ir[a]+(n?" min":" 分钟"),"data-dragging":r!==null,onPointerDown:o,onPointerMove:c,onPointerUp:u,onLostPointerCapture:u,onPointerCancel:u,onKeyDown:d=>{const h={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,Home:-a,End:2-a," ":1,Enter:1}[d.key];h!==void 0&&(d.preventDefault(),h&&t(h))},children:[-2,-1,0,1,2].map(d=>{const h=d-(r||0),f=Math.min(1,Math.abs(h));return l.jsx("span",{"aria-hidden":"true",style:{transform:"translateX("+h*38+"%) scale("+(1-.64*f)+")",opacity:Math.max(0,1-.66*Math.abs(h))},children:Ir[kr(e+d)]},e+d)})})}function Oh(n,e,t){const{quiet:i,dialVisible:r}=w.useContext(Fn),s=Qe.useRef(e),a=Qe.useRef(0);Qe.useLayoutEffect(()=>{const o=n.current;function c(v){a.current=v,o.style.setProperty("--oa-sweep",v.toFixed(5))}if(t||i){c(1);return}const u=r&&e!==s.current?0:a.current,d=r?1:0;if(s.current=e,c(u),u===d)return;const h=(d?1120:650)*Math.sqrt(Math.abs(d-u)),f=performance.now();let m;function x(v){const g=Math.min(1,Math.max(0,(v-f)/h)),p=1-(1-g)**2*(1+1.35*g);c(u+(d-u)*p),g<1&&(m=requestAnimationFrame(x))}return m=requestAnimationFrame(x),()=>cancelAnimationFrame(m)},[n,e,t,r,i])}function Bh({en:n}){const[e,t]=w.useState(1),[i,r]=w.useState(15),s=kr(e),a=Ir[s],o=$l[s],c=p=>p<o[0]?0:p<a-o[2]?1:2,u=c(i),d=Qe.useRef(null),[h,f]=w.useState(!1);Oh(d,a+"-"+u,h);function m(p){const S=kr(e+p),_=Ir[S]/a,y=$l[S],L=y.slice(0,u).reduce((E,A)=>E+A,0);r(Math.max(L,Math.min(L+y[u]-1,Math.floor((i+.5)*_)))),t(e+p)}function x(p){const S=d.current;if(!S.hasPointerCapture(p.pointerId)&&p.type!=="pointerdown")return;const _=S.getBoundingClientRect(),y=p.clientX-_.left-_.width/2,L=p.clientY-_.top-_.height/2;Math.hypot(y,L)<_.width*.12||r(Math.floor((Math.atan2(y,-L)/(2*Math.PI)+1)%1*a))}function v(p){r(Math.floor([o[0]/2,a/2,a-o[2]/2][p]))}function g(p){const S={ArrowLeft:i-1,ArrowDown:i-1,ArrowRight:i+1,ArrowUp:i+1,Home:0,End:a-1}[p.key];S!==void 0&&(p.preventDefault(),r((S+a)%a))}return l.jsxs(St,{n:3,name:"intent",children:[l.jsxs("div",{className:"oa-schedule",children:[l.jsxs("h2",{children:[n?"Weekly study plan":"一周学习计划",l.jsx("span",{children:n?"min / day":"分钟 / 天"})]}),l.jsx(kh,{en:n,position:e,change:m}),l.jsx("div",{className:"oa-study-key",children:pa.map(([p,S],_)=>l.jsxs("button",{type:"button","aria-pressed":u===_,onClick:()=>v(_),onPointerEnter:y=>{y.pointerType==="mouse"&&v(_)},children:[l.jsxs("span",{className:"oa-turn",children:[String(o[_]).padStart(2,"0"),"′"]},o[_]),n?S:p]},p))})]}),l.jsxs("div",{className:"oa-dial",ref:d,role:"slider",tabIndex:0,"aria-label":n?"Explore the study plan by minute":"按分钟查看学习计划","aria-valuemin":1,"aria-valuemax":a,"aria-valuenow":i+1,"aria-valuetext":i+1+(n?" min · ":" 分钟 · ")+pa[u][+n],onKeyDown:g,onPointerDown:p=>{!p.isPrimary||p.button!==0||(p.currentTarget.setPointerCapture(p.pointerId),f(!0),x(p))},onPointerMove:x,onLostPointerCapture:()=>f(!1),children:[l.jsxs("svg",{viewBox:"0 0 400 400","aria-hidden":"true",style:{"--tick-width":720/a+"px"},children:[l.jsx("g",{children:Array.from({length:a},(p,S)=>l.jsx("line",{x1:"200",x2:"200",y1:"26",y2:"71",transform:"rotate("+(S+.5)*360/a+" 200 200)",pathLength:"1","data-on":c(S)===u,"data-minute":S===i,style:{"--tick":S/a}},S))},a),l.jsx("circle",{className:"oa-scanner",cx:"200",cy:"10",r:"6"}),l.jsx("circle",{className:"oa-minute",cx:"200",cy:"10",r:"6",transform:"rotate("+(i+.5)*360/a+" 200 200)"})]}),l.jsxs("div",{className:"oa-clock-copy",children:[l.jsxs("span",{children:[o[u],"′"]}),pa[u][2+ +n]]},a+"-"+u)]})]})}const es=[["thinkrun","正在对比两周的注册数据","Comparing two weeks of sign-ups"],["thinkbad","数据读取中断，已保留前两步","Analysis stopped. The first two steps were saved."],["thinkend","表单提交率从 90% 降到了 75%","Form submissions fell from 90% to 75%."]];function Hh({en:n}){const[e,t]=w.useState(0),{chapter:i,quiet:r}=w.useContext(Fn),[s,a]=w.useState(!1),[o,c]=w.useState(!1),u=i===4&&!r&&!s&&!o,d=Qe.useCallback((f=1)=>t(m=>(m+f+es.length)%es.length),[]),h=Qs(d);return Qe.useEffect(()=>{if(!u)return;const f=setTimeout(d,4600);return()=>clearTimeout(f)},[u,e,d]),l.jsxs(St,{n:4,name:"thinking",children:[l.jsxs("div",{className:"oa-analysis",children:[l.jsx(Ln,{n:4}),l.jsx("h3",{children:n?l.jsxs(l.Fragment,{children:["Why did fewer people",l.jsx("br",{}),"finish signing up?"]}):l.jsxs(l.Fragment,{children:["注册转化率",l.jsx("br",{}),"为什么下降了？"]})}),l.jsx("p",{className:"oa-turn","aria-live":u?"off":"polite",children:es[e][n?2:1]},e)]}),l.jsx("div",{className:"oa-thinking-screen",tabIndex:0,role:"group","aria-label":n?"Analysis, arrow keys to switch":"分析过程，方向键切换",...h,onPointerEnter:f=>{f.pointerType==="mouse"&&a(!0)},onPointerLeave:f=>{h.onPointerLeave(f),a(!1)},onFocus:f=>c(f.target.matches(":focus-visible")),onBlur:()=>c(!1),children:es.map(([f,m,x],v)=>l.jsx("div",{inert:v!==e,"aria-hidden":v!==e,children:n?l.jsx($d,{src:Ki(f),stage:f,label:x}):l.jsx(Si,{asset:f,alt:m,className:"oa-hand"})},f))})]})}const Kl=[["文本创作","Writing","写封邮件，谢谢同事帮我准备演示。","Write a thank-you email to my colleague.",J0],["多语言翻译","Translation","把这条日语会议通知翻成中文。","Translate a meeting notice into Chinese.",Q0],["拍题答疑","Photo math","2x + 3 = 11，第二步为什么要除以 2？","2x + 3 = 11. Why divide by two?",eu],["百科问答","Q&A","怎么开始学一门新语言？","How do I start learning a language?",tu],["AI 修图","Photo editing","把墙换成鼠尾草绿，家具保持原样。","Paint the wall sage green. Keep the furniture.",nu]];function zh({en:n}){const[e,t,i]=qr(5,[3800,3800,4150,3500,3800]),[r,s]=w.useState(0),a=Qe.useRef(null);return Qe.useLayoutEffect(()=>{const o=a.current,c=()=>{const d=o.children[e];o.style.setProperty("--rail-left",d.offsetLeft+"px"),o.style.setProperty("--rail-top",d.offsetTop+3+"px"),o.style.setProperty("--rail-width",d.offsetWidth+"px"),o.style.setProperty("--rail-height",d.offsetHeight-6+"px")};c();const u=new ResizeObserver(c);return u.observe(o),u.observe(o.children[e]),()=>u.disconnect()},[e,n]),l.jsxs(St,{n:5,name:"tools",children:[l.jsx("h2",{children:n?"What would you like to ask?":"今天有什么想问的？"}),l.jsxs("div",{className:"oa-composer",children:[l.jsx("div",{className:"oa-preview","aria-live":r?"polite":"off",children:l.jsx(Sl,{text:Kl[e][2+ +n],playing:i||r>0,ms:n?32:74},[e,r,n].join("-"))}),l.jsx("div",{ref:a,className:"oa-modes",role:"group","aria-label":n?"Tools":"对话工具",children:Kl.map(([o,c,,,u],d)=>l.jsxs("button",{type:"button","aria-pressed":e===d,"data-chosen":e===d,onClick:()=>{t(d),s(h=>h+1)},children:[l.jsx(u,{}),n?c:o]},o))})]})]})}const Vh=[["请把新产品介绍","整理成三条重点。"],["Summarize the new product","in three points."]];function jh({en:n}){const{chapter:e,quiet:t}=w.useContext(Fn),i=e===6,r=Vh[+n],s=Qe.useRef(null),a=Qe.useRef(null),o=Qe.useRef(null);return Qe.useLayoutEffect(()=>{const c=Hd(s.current,a.current);return o.current=c,()=>c.destroy()},[]),Qe.useLayoutEffect(()=>{o.current.update(r,n,i,t)},[r,n,i,t]),l.jsx(St,{n:6,name:"voice",children:l.jsxs("div",{className:"oa-sound","data-playing":i&&!t,children:[l.jsxs("div",{className:"oa-take",children:[l.jsx(Ln,{n:6}),l.jsx("span",{className:"oa-time",ref:a,"aria-hidden":"true",children:"00:00.0"})]}),l.jsxs("button",{type:"button",className:"oa-voice-field","aria-label":(n?"Voice transcription. ":"语音转写。")+r.join(n?" ":""),"aria-description":n?"Drag horizontally or use the arrow keys to scrub.":"横向滑动或用左右方向键回看。",children:[l.jsx("canvas",{ref:s,"aria-hidden":"true"}),l.jsxs("span",{className:"oa-voice-copy","aria-hidden":"true",children:[r[0],l.jsx("br",{}),r[1]]})]})]})})}function Gh({pdf:n}){return n?l.jsx("svg",{className:"oa-print",viewBox:"0 0 340 112","aria-hidden":"true",children:Array.from({length:17},(e,t)=>l.jsx("path",{d:`M-4 ${108-t*3.4} C 80 ${110-t*7} 126 ${54+t*2.5} 194 ${56+t*2.25} S 278 ${80-t*3.8} 345 ${7+t*3.3}`},t))}):l.jsx("svg",{className:"oa-print",viewBox:"0 0 340 112","aria-hidden":"true",children:Array.from({length:10},(e,t)=>{const i=Array.from({length:30},(r,s)=>4.4+3.7*Math.sin(s*.28-2.3)+1.4*Math.cos(s*.55-.6)+s/9>=10-t?`M${s*11.44} ${3+t*11}h8v8h-8z`:"").join("");return l.jsxs("g",{children:[l.jsx("path",{className:"oa-gridmarks",d:Array.from({length:30},(r,s)=>`M${s*11.44+3} ${6+t*11}h2v2h-2z`).join("")}),l.jsx("path",{d:i})]},t)})})}function Jl({en:n,pdf:e=!1}){const t=e?n?"Product guide":"产品说明":n?"Data summary":"数据汇总";function i(r){if(Ml())return;const s=r.currentTarget.parentElement.querySelector(".oa-print");s.getAnimations({subtree:!0}).length||Array.from(s.children).forEach((a,o)=>{const c=e?{transform:"translateY(-3px)",opacity:.55}:{fill:"#0557ef",transform:"translateY(-2px)"};a.animate([{},c,{}],{duration:510,delay:e?o*19:(9-o)*34,easing:"ease-in-out"})})}return l.jsx("figure",{className:"oa-file "+(e?"oa-pdf":"oa-csv"),children:l.jsxs("div",{className:"oa-page-slot",children:[l.jsx("div",{className:"oa-file-body",children:l.jsxs("div",{className:"oa-file-face",children:[l.jsx("span",{children:t}),l.jsx("strong",{children:e?".pdf":".csv"}),l.jsx(Gh,{pdf:e})]})}),l.jsx("button",{type:"button","aria-label":t+(e?" PDF":" CSV")+(n?" · Play illustration":" · 播放图形动效"),onClick:i})]})})}function Wh({en:n}){return l.jsxs(St,{n:7,name:"files",children:[l.jsx(Jl,{en:n}),l.jsx(Jl,{en:n,pdf:!0})]})}const ru=[["谢谢你帮我准备这次演示。你的建议让我把思路整理得更清楚，也让我更有信心。很感谢你付出的时间和耐心。","Thank you for helping me prepare this presentation. Your suggestions helped me organize my thoughts and feel more confident. I really appreciate your time and patience."],["谢谢你帮我准备这次演示。你的建议帮了我很多，真的很感谢。","Thanks for helping me prepare this presentation. Your advice made a real difference."]],ts=(n,e,t)=>("l"+3*n+" "+3*e+"a5 5 0 0 0 "+10*n+" "+10*e+"l"+3*n+" "+3*e).repeat(t),qh="M0 0"+ts(1,0,12)+ts(0,1,15)+ts(-1,0,12)+ts(0,-1,15)+"Z";function su({compact:n=!1}){return l.jsxs("span",{className:"oa-stamp","aria-hidden":"true",children:[l.jsxs("span",{className:"oa-postprint",children:[l.jsx("svg",{viewBox:"-1 -1 194 242",fill:"#fffdf3",stroke:"#c6c3ae",strokeWidth:".95",children:l.jsx("path",{d:qh})}),!n&&l.jsx("img",{className:"oa-fuji",src:Lh,alt:"",draggable:"false"}),l.jsx("img",{className:"oa-swallow",src:Ph,alt:"",draggable:"false"}),l.jsx("img",{className:"oa-imprint",src:yl,alt:"",draggable:"false"})]}),!n&&l.jsx("img",{className:"oa-cancel",src:Nh,alt:"",draggable:"false"})]})}function Zh({en:n}){const[e,,,t]=qr(8,[1650,3150,2900,3400],1),i=[[[n?"Translation":"文本翻译","会議のお知らせ","明日の会議は午前10時に始まります。","ja"],[n?"Translation":"文本翻译",n?"Meeting notice":"会议通知",n?"Tomorrow’s meeting starts at 10 a.m.":"明天上午 10 点开会。",n?"en":"zh-CN"]],ru.map(r=>[n?"Email rewrite":"邮件改写",n?"Thank you for your help":"感谢你的帮助",r[+n],n?"en":"zh-CN"])];return l.jsx(St,{n:8,name:"writing",children:l.jsxs("div",{className:"oa-stationery","data-sealed":e%2===1,"data-letter":e<2?"translate":"rewrite",children:[l.jsxs("div",{className:"oa-letterhead",children:[l.jsx("h2",{children:i[e>>1][0][0]}),l.jsx(su,{})]}),l.jsx("div",{className:"oa-correspondence",children:i.map((r,s)=>l.jsx("div",{className:"oa-letter-pair","aria-hidden":s!==e>>1,children:r.map(([,a,o,c],u)=>l.jsxs("div",{lang:c,className:"oa-ink-copy","aria-hidden":u!==e%2,children:[l.jsx("h3",{children:a}),l.jsx("p",{children:o})]},c+u))},s))}),t&&l.jsx("p",{lang:"ja",className:"oa-original-line",children:i[0][0][2]})]})})}const Xh=[["把需求拆成","可执行的步骤。"," 3 步，每步交付什么？","先明确目标，再记录约束，最后拆分任务。"],["Break this brief into ","actionable steps.","3 steps with deliverables.","Define the goal, note the constraints and plan the work."]],Yh=[["明确目标","问题说明","Define the goal","Problem statement"],["记录约束","范围清单","Note constraints","Scope checklist"],["拆分任务","页面与状态清单","Plan the work","Screens and states"]];function $h({en:n}){const[e,,t,i]=qr(9,[1230,660,1200,0],3),[r,s,a,o]=Xh[+n],c=e===3;return l.jsx(St,{n:9,name:"editing",children:l.jsxs("div",{className:"oa-webchat","data-edit":e,children:[l.jsx("div",{className:"oa-userline",children:l.jsxs("div",{className:"oa-query",children:[l.jsx("span",{"aria-hidden":"true",children:r+a}),l.jsxs("p",{children:[r,e<2?l.jsx("span",{children:s}):e===2?l.jsx(Sl,{text:a,playing:t,ms:n?33:65},+n):a]})]})}),l.jsxs("div",{className:"oa-answer",children:[l.jsx("img",{src:yl,alt:"One AI"}),l.jsxs("div",{className:"oa-reply",children:[l.jsx("p",{"aria-hidden":c,children:o}),l.jsx("dl",{"aria-hidden":!c,children:Yh.map((u,d)=>l.jsxs("div",{style:{"--line":d},children:[l.jsx("dt",{children:u[n?2:0]}),l.jsx("dd",{children:u[n?3:1]})]},d))})]})]}),i&&l.jsx("span",{className:"oa-sr",children:r+s})]})})}function Kh({en:n}){return l.jsx(St,{n:10,name:"creation",children:l.jsxs("figure",{className:"oa-architect",children:[l.jsxs("figcaption",{className:"oa-visual-caption",children:[l.jsx(Ln,{n:10}),l.jsx("p",{children:n?"“A library by the sea, with curved white walls and warm afternoon light.”":"“在海边建一座图书馆，白色弧形建筑，落地窗，温暖的阳光。”"})]}),l.jsx("div",{children:l.jsx(Si,{asset:"library-generated",alt:["夕阳下的海边图书馆","A library by the sea at sunset"]})})]})})}function Jh({en:n}){const[e,t]=w.useState(50),[i,r]=w.useState(!1);return l.jsxs(St,{n:11,name:"photo",children:[l.jsxs("div",{className:"oa-visual-caption",children:[l.jsx(Ln,{n:11}),l.jsx("p",{children:n?"Keep the white wall and wood table. Add a bright green sofa and a painting of cherries.":"保留白墙和原木茶几，换上青绿色沙发和樱桃挂画。"})]}),l.jsxs("div",{className:"oa-comparison","data-touched":i,style:{"--cut":e+"%"},children:[l.jsx("img",{src:q0,loading:"lazy",decoding:"async",draggable:"false",alt:n?"Edited room with a green sofa, a pink throw and a painting of cherries":"修改后，青绿色沙发、粉色盖毯和樱桃挂画"}),l.jsx(Si,{asset:"room-original",alt:["原图，米白墙面与风景画","Original room with a cream wall and landscape"]}),l.jsx("span",{hidden:e<21,children:n?"Original":"原图"}),l.jsx("span",{hidden:e>79,children:n?"Edited":"修改后"}),l.jsx("input",{type:"range",min:"0",max:"100",value:e,onFocus:()=>r(!0),onPointerDown:()=>r(!0),onChange:s=>{r(!0),t(+s.target.value)},"aria-label":n?"Compare the original with the edited room":"拖动比较修图前后","aria-valuetext":(n?"Original ":"原图 ")+e+"%"}),l.jsx("div",{className:"oa-handle","aria-hidden":"true",children:l.jsx(K0,{size:".91em",weight:"bold"})})]})]})}function au(n,e){const[t,i]=w.useState(null),r=t??e,s=u=>i((r+u+n)%n),a=Qe.useRef(!1),o=Qs(s),c={...o,onPointerDown(u){a.current=!1,o.onPointerDown(u)},onPointerUp(u){a.current=!!u.currentTarget.dataset.dragging,o.onPointerUp(u)},onClick(u){(!a.current||!u.detail)&&s(1),a.current=!1},onKeyDown(u){u.key===" "||u.key==="Enter"?(u.preventDefault(),s(1)):o.onKeyDown(u)}};return{page:r,surface:c}}function Qh({en:n,preview:e}){const{page:t,surface:i}=au(3,e),r=["2x + 3 = 11","2x = 8","x = 4"];return l.jsx("div",{className:"oa-math",children:l.jsxs("div",{className:"oa-equation",role:"button",tabIndex:0,"data-step":t,...i,"aria-label":(n?"Solution step, ":"解题过程，")+r[t],children:[l.jsxs("div",{className:"oa-formula","aria-hidden":"true",children:[t!==2&&"2",l.jsx("i",{children:"x"}),t===0&&l.jsx("span",{children:" + 3"})," = ",[11,8,4][t]]},t),l.jsx("div",{className:"oa-units","aria-hidden":"true",children:[4,4,3].map((s,a)=>l.jsx("div",{children:Array.from({length:s},(o,c)=>l.jsx("i",{style:{"--n":c}},c))},a))})]})})}const ma=[["Hello, I’m …","你好，我是……","自我介绍","Introductions"],["A coffee, please.","请给我一杯咖啡。","点餐","Ordering"],["What time is it?","现在几点？","问时间","Asking the time"]];function ef({en:n,preview:e}){const{page:t,surface:i}=au(ma.length+1,e),r=t?ma[t-1].slice(0,2).join(" "):n?"Everyday English":"日常英语";return l.jsx("div",{className:"oa-english",children:l.jsx("div",{className:"oa-book",tabIndex:0,role:"button",...i,"aria-label":r,children:l.jsxs("div",{className:"oa-pages",style:{transform:"rotateY(calc(var(--pull,0) * 32deg))"},children:[ma.map(([s,a,o,c],u)=>l.jsxs("div",{"aria-hidden":u+1!==t,style:{zIndex:3-u},"data-turned":t>u+1,children:[l.jsx("b",{children:n?c:o}),l.jsx("strong",{children:s}),l.jsx("span",{children:a})]},s)),l.jsx("div",{className:"oa-cover","aria-hidden":!!t,"data-turned":!!t,children:l.jsx(Si,{asset:"listening-study",alt:["语言学习，书和耳机","Language study book and headphones"]})})]})})})}function tf({en:n}){const[e]=qr(12,[900,1200,1050,2650,2500,2650,0],2);return l.jsxs(St,{n:12,name:"questions",children:[l.jsx(Qh,{en:n,preview:Math.min(2,e)}),l.jsx(ef,{en:n,preview:e<3||e>5?0:e-2})]})}const Ti=[["选择资料","Select a file"],["回答中的引用","Cited in the answer"],["原文预览","Source document"]];function nf({page:n,en:e,turn:t}){const i=e?"Weekend trip.txt":"周末旅行计划.txt";return n===0?l.jsxs(l.Fragment,{children:[l.jsx("h3",{children:e?"Personal library":"引用个人知识库"}),l.jsxs("button",{type:"button",onClick:()=>t(1),children:[l.jsx(Cr,{}),i,l.jsx(O0,{})]}),l.jsxs("span",{children:[l.jsx(Cr,{}),e?"OneAI user guide.txt":"One AI 使用指南.txt"]}),l.jsxs("span",{children:[l.jsx(Cr,{}),e?"Quarterly report.pdf":"季度报告.pdf"]})]}):n===1?l.jsxs(l.Fragment,{children:[l.jsx("h3",{children:e?"What should I pack?":"周末旅行需要带什么？"}),l.jsxs("ul",{children:[l.jsx("li",{children:e?"ID and phone charger":"身份证、手机充电器"}),l.jsx("li",{children:e?"Light jacket and walking shoes":"轻便衣物、舒适的鞋"}),l.jsx("li",{children:e?"Sunscreen and umbrella":"防晒霜、雨伞"})]}),l.jsxs("button",{type:"button",onClick:()=>t(1),children:[l.jsx(Cr,{}),i]})]}):l.jsxs(l.Fragment,{children:[l.jsx("h3",{children:i}),l.jsx("p",{children:e?"Leave for the coast at 9 on Saturday and return on Sunday. Walk by the water and watch the sunset. Try the local market on Sunday morning.":"周六早上 9 点出发去海边小镇，周日下午返回。周六沿海散步，傍晚看日落。周日上午逛当地市集。"}),l.jsx("p",{children:e?"Bring ID, a light jacket, sunscreen, an umbrella, a charger and comfortable shoes.":"带上身份证、轻便衣物、防晒霜、雨伞、充电器和一双舒适的鞋。"})]})}function rf({en:n}){const[e,t]=w.useState(1),i=Qe.useRef(null),{chapter:r}=w.useContext(Fn),[s,a]=w.useState(!1),[o,c]=w.useState(0),u=Qe.useRef(!1);function d(m,x=!1){x||a(!0);const v=i.current.querySelector('[data-layer="0"]');if(v.contains(document.activeElement)&&i.current.focus({preventScroll:!0}),!Ml()){const g=getComputedStyle(v).transform,p=g==="none"?"translateX(0)":g,S=-m;for(const _ of i.current.getAnimations({subtree:!0}))_.id==="oa-file-turn"&&_.cancel();v.animate([{transform:p,zIndex:4,opacity:1},{transform:`translate(${S*74}%,-3%) rotate(${S*12}deg)`,zIndex:4,opacity:.92,offset:.45},{transform:`translate(${S*91}%,2%) rotate(${S*16}deg)`,zIndex:4,opacity:0,offset:.68},{transform:"translate(12%,1%) rotate(5deg) scale(.92)",opacity:0,offset:.7},{transform:m>0?"translate(11%,1%) rotate(5deg) scale(.93)":"translate(5.5%,.4%) rotate(2.5deg) scale(.97)",opacity:m>0?.56:.86}],{id:"oa-file-turn",duration:590,easing:"cubic-bezier(.33,.02,.22,1)"})}t(g=>(g+m+Ti.length)%Ti.length)}const{onKeyDown:h,...f}=Qs(d);return Qe.useEffect(()=>{if(r!==13||s||o===2)return;const m=setTimeout(()=>{d(o===0?1:-1,!0),c(x=>x+1)},o===0?3e3:4600);return()=>clearTimeout(m)},[r,s,o]),l.jsxs(St,{n:13,name:"knowledge",children:[l.jsxs("div",{className:"oa-doc",children:[l.jsx(Ln,{n:13}),l.jsxs("div",{className:"oa-docName",children:[n?l.jsxs(l.Fragment,{children:["Weekend",l.jsx("br",{}),"trip plan"]}):l.jsxs(l.Fragment,{children:["周末",l.jsx("br",{}),"旅行计划"]}),l.jsx("i",{children:".txt"})]})]}),l.jsx("div",{className:"oa-cite",children:l.jsx("div",{className:"oa-deck",ref:i,tabIndex:0,role:"group","aria-label":Ti[e][+n],...f,onFocus:()=>a(!0),onPointerDown:m=>{a(!0),u.current=!1,f.onPointerDown(m)},onPointerUp:m=>{u.current=!!m.currentTarget.dataset.dragging,f.onPointerUp(m)},onClick:m=>{!u.current&&!m.target.closest("button")&&d(1)},onKeyDown:m=>{m.target===m.currentTarget&&(m.key===" "||m.key==="Enter")?(m.preventDefault(),d(1)):h(m)},"aria-live":s?"polite":"off","aria-atomic":"true",children:Ti.map((m,x)=>{const v=(x-e+Ti.length)%Ti.length;return l.jsx("div",{className:"oa-sheet","data-layer":v,inert:v!==0,"data-leaf":x,children:l.jsx(nf,{page:x,en:n,turn:d})},x)})})})]})}const Ri=[[["旅行","trip"],["周末旅行，要带些什么？","What should I pack for a weekend trip?"],["身份证、充电器、轻便衣物。去海边的话，别忘了防晒霜和雨伞。","Take ID, a charger and light clothes. For the coast, add sunscreen and an umbrella."]],[["学习","study"],["一周学习计划","A weekly study plan"],["每天复习 5 分钟，练习 20 分钟，最后用 5 分钟记下难点。","Review for five minutes, practise for twenty, then spend five noting the hard parts."]],[["感谢","thank"],["感谢你的帮助","Thank you for your help"],ru[1]]];function sf({en:n}){const[e,t,i]=qr(14,[5050,5050,5050]),[r,s]=w.useState(!1);Qe.useLayoutEffect(()=>{i&&s(!0)},[i]);const[a,o]=w.useState(null),[c,u]=w.useState(0),d=Qe.useRef(null),h=a!==null,f=(h?a:Ri[e][0][+n]).trim().toLowerCase(),m=Ri.filter(A=>A.some(C=>C[+n].toLowerCase().includes(f))),x=h?m[Math.min(c,m.length-1)]:Ri[e],v=Ri.indexOf(x),g=()=>{h||(t(e),o(""),u(e))},p=A=>{h?m.length&&u((c+m.length+A)%m.length):(s(!0),t(kr(e+A)))},S=Qs(p);function _(A){const C=A.toLowerCase().indexOf(f);if(!f||C===-1)return A;const M=C+f.length;return l.jsxs(l.Fragment,{children:[A.slice(0,C),l.jsx("mark",{children:A.slice(C,M)}),A.slice(M)]})}function y(){d.current.blur(),o(null),t(null)}function L(A){A.nativeEvent.isComposing||(A.key==="Escape"?(A.stopPropagation(),y()):(A.key==="ArrowDown"||A.key==="ArrowUp"||A.key==="Enter")&&(A.preventDefault(),p(A.key==="ArrowUp"?-1:1)))}const E=[v,r,n].join("-");return l.jsxs(St,{n:14,name:"history",children:[l.jsx("div",{className:"oa-history-art","aria-hidden":"true",...S,children:l.jsx("div",{"data-scene":v,children:v===0?n?l.jsx("span",{className:"oa-trip",style:{backgroundImage:"url("+Ki("library-generated")+")"},children:"Trip"}):l.jsx(Si,{asset:"traveltype"}):v===1?l.jsx(Si,{asset:"clock"}):v===2?l.jsxs("em",{children:[n?"Thanks":"谢谢",l.jsx(su,{compact:!0})]}):l.jsx(zl,{weight:"thin"})},E)}),l.jsxs("div",{className:"oa-search",children:[l.jsx(Ln,{n:14}),l.jsxs("div",{className:"oa-field",children:[l.jsx(zl,{}),l.jsx("input",{type:"text",inputMode:"search",ref:d,value:a??"","aria-label":n?"Search chats":"搜索历史对话",placeholder:h?n?"Search chats":"搜索历史对话":"",onFocus:g,onKeyDown:L,onChange:A=>{o(A.target.value),u(0)},onBlur:()=>{a===""&&(o(null),t(null))}}),!h&&l.jsx("span",{className:"oa-term","aria-hidden":"true",children:r?l.jsx(Sl,{text:Ri[e][0][+n],ms:n?92:178,caret:!1}):Ri[e][0][+n]},E),h&&a&&l.jsx("button",{type:"button","aria-label":n?"Clear search":"清空搜索",onPointerDown:A=>A.preventDefault(),onClick:()=>{o(""),u(0),d.current.focus({preventScroll:!0})},children:l.jsx(bd,{})})]}),l.jsx("div",{className:"oa-found","aria-live":h?"polite":"off","data-auto":!h,"data-playing":i,children:x?l.jsxs("div",{children:[l.jsx("h3",{children:_(x[1][+n])}),l.jsx("p",{children:_(x[2][+n])})]},E):l.jsx("p",{children:n?"No matching chats":"没有匹配的对话"})})]})]})}const ns=[["Free",0,20,3,"日常使用","Everyday use"],["Plus",20,700,100,"进阶创作","Creative work"],["Pro",200,7e3,1e3,"高强度使用","Heavy use"]];function Ql({en:n,plan:e}){const[,t,i,r]=e;return l.jsxs(l.Fragment,{children:[l.jsxs("span",{children:[l.jsx("strong",{children:i.toLocaleString("en-US")}),t?n?"credits / 7 days":"通用点数 / 7 天":n?"basic text credits / day":"基础文字点数 / 天"]}),l.jsxs("span",{children:[l.jsx("strong",{children:r.toLocaleString("en-US")}),n?"library documents":"份知识库资料"]})]})}function ga(n,e=50,t=50,i=0){let r="";for(let s=0;s*n<102;s++){const a=+(s*n).toFixed(2),o=a-t;if(!i||Math.abs(o)>43){r+="M-20 "+a+"H120";continue}const c=+(a+i*(o*.67-3.6)*Math.exp(-o*o/345)).toFixed(2);r+=`M-45 ${a} H${e-38} C${e-17} ${a} ${e-17} ${c} ${e} ${c} S${e+17} ${a} ${e+38} ${a} H145`}return r}function af({symbol:n}){const e=Qe.useId(),t=Qe.useRef(null),i=Qe.useRef(null),r=n==="+"?1.11:1.46,{quiet:s}=w.useContext(Fn);return Qe.useEffect(()=>{if(s)return;const a=t.current,o=i.current,c=a.closest(".oa-card-face");let u=50,d=50,h=u,f=d,m=0,x=0,v=0,g=0,p=0;function S(L){const E=p?Math.min(2,(L-p)/16.67):1;p=L;const A=1-Math.exp(-.27*E);u+=(h-u)*A,d+=(f-d)*A,v=(v+(x-m)*.135*E)*Math.exp(-.42*E),m+=v*E;const C=Math.abs(x-m)+Math.abs(v)>.002||x&&Math.hypot(h-u,f-d)>.06;C||(m=x,v=p=0),a.setAttribute("d",ga(r,Math.round(u*10)/10,d,m));const M=(u-50)*.11*m;o.setAttribute("transform",`translate(50 50) skewX(${M}) scale(${1+.045*m} ${1+.075*m}) translate(-50 -50)`),g=C?requestAnimationFrame(S):0}function _(L){if(L.pointerType!=="mouse"||L.buttons)return;const E=a.getScreenCTM();if(!E)return;const A=new DOMPoint(L.clientX,L.clientY).matrixTransform(E.inverse());h=Math.max(0,Math.min(100,A.x)),f=Math.max(0,Math.min(100,A.y)),x=Math.min(1,Math.max(0,(78-Math.hypot(A.x-50,A.y-50))/36)),!g&&(x||m)&&(g=requestAnimationFrame(S))}function y(){x=0,!g&&m&&(g=requestAnimationFrame(S))}return c.addEventListener("pointermove",_),c.addEventListener("pointerleave",y),c.addEventListener("pointerdown",y),()=>{cancelAnimationFrame(g),c.removeEventListener("pointermove",_),c.removeEventListener("pointerleave",y),c.removeEventListener("pointerdown",y),a.setAttribute("d",ga(r)),o.removeAttribute("transform")}},[r,s]),l.jsx("i",{"aria-hidden":"true",children:l.jsxs("svg",{viewBox:"0 0 100 100",children:[l.jsx("defs",{children:l.jsx("clipPath",{id:e,children:l.jsx("text",{ref:i,x:"50",y:"85",textAnchor:"middle",fontSize:"100",children:n})})}),l.jsx("g",{clipPath:"url(#"+e+")",children:l.jsx("path",{ref:t,transform:"rotate(-12 50 50)",d:ga(r),fill:"none",stroke:"currentColor",strokeWidth:r*.4})})]})})}function of({en:n}){const{chapter:e,quiet:t}=w.useContext(Fn),[i,r]=w.useState([2,0,1]),[s,a]=w.useState(!1),o=i[2];function c(d){d!==o&&r(h=>[...h.filter(f=>f!==d),d]),a(!s&&d===o)}function u(d){if(d.key==="Escape"&&s){d.preventDefault(),d.stopPropagation(),a(!1),d.currentTarget.children[o].focus({preventScroll:!0});return}const h={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[d.key];if(!h)return;d.preventDefault();const f=s?[0,1,2]:i,m=Array.from(d.currentTarget.children).indexOf(d.target),x=f[f.indexOf(m)+h];x!==void 0&&d.currentTarget.children[x].focus({preventScroll:!0})}return l.jsxs(l.Fragment,{children:[l.jsx(St,{n:15,name:"plans","data-compare":s,children:l.jsxs("div",{className:"oa-plan-stage",children:[l.jsx(Ln,{n:15}),l.jsx("div",{className:"oa-wallet",role:"group","aria-label":n?"Membership plans":"会员套餐",onKeyDown:u,children:ns.map((d,h)=>{const[f,m,,,x,v]=d,g=i.indexOf(h),p=s?n?"Select":"选择":o===h?n?"Compare plans":"对比套餐":n?"View":"查看";return l.jsxs("button",{type:"button","data-plan":f,"data-depth":2-g,"aria-pressed":h===o,"aria-expanded":h===o?s:void 0,onClick:()=>c(h),style:{"--pos":g,"--column":h},children:[l.jsxs("span",{className:"oa-sr",children:[p," "]}),l.jsxs("span",{className:"oa-card-face",children:[l.jsx("span",{children:f}),l.jsx("b",{children:m?"$"+m+(n?" / mo":" / 月"):n?"Free plan":"免费"}),l.jsx("small",{children:n?v:x}),l.jsx(af,{symbol:["F","+","P"][h]})]}),l.jsx("span",{className:"oa-card-facts","aria-hidden":!s,children:l.jsx(Ql,{en:n,plan:d})})]},f)})}),l.jsx("div",{className:"oa-sub","aria-live":"polite","aria-hidden":s,children:l.jsxs("div",{className:"oa-benefits",children:[l.jsx("h3",{children:ns[o][0]}),l.jsx(Ql,{en:n,plan:ns[o]})]},o)})]})}),l.jsx(St,{n:16,name:"usage",children:l.jsx(Sh,{en:n,plan:ns[o],active:e===16,quiet:t,children:l.jsx(Ln,{n:16})},o)})]})}const lf=[["直推佣金","Direct referral","+$10"],["间推佣金","Indirect referral","+$5"]];function cf({en:n}){return l.jsxs(St,{n:17,name:"commission",children:[l.jsxs("div",{className:"oa-ledger",children:[l.jsx(Ln,{n:17}),l.jsx("p",{children:n?l.jsxs(l.Fragment,{children:["Invite friends.",l.jsx("br",{}),"Earn commission."]}):l.jsxs(l.Fragment,{children:["邀请好友",l.jsx("br",{}),"赚取佣金"]})})]}),l.jsx("div",{className:"oa-press-window",children:l.jsx("div",{className:"oa-feed",children:l.jsx("div",{className:"oa-roll",children:[0,1,2].map(e=>lf.map(([t,i,r],s)=>l.jsxs("div",{className:"oa-slip","aria-hidden":e!==1,children:[l.jsx("b",{children:n?i:t}),l.jsx("strong",{children:r})]},2*e+s)))})})})]})}function uf(){return l.jsx(St,{n:18,name:"system",children:l.jsx("div",{className:"case-plates",children:l.jsx("div",{className:"case-crop","data-film-end":"","data-film-art":"oneai",role:"img","aria-label":"OneAI"})})})}class df extends Qe.Component{getSnapshotBeforeUpdate(e){if(e.en===this.props.en)return null;const t=document.querySelector(".mast").offsetHeight+8;for(const i of this.props.storyRef.current.children){const r=i.getBoundingClientRect();if(r.top>t)return r.top<innerHeight?[i,0,r.top]:null;if(r.bottom>t)return[i,(t-r.top)/r.height,t]}return null}componentDidUpdate(e,t,i){if(!i)return;const[r,s,a]=i,o=r.getBoundingClientRect();window.scrollBy({top:o.top+s*o.height-a,behavior:"instant"})}render(){return l.jsx("div",{ref:this.props.storyRef,className:"oa-story",lang:this.props.en?"en":"zh-CN",children:this.props.children})}}const hf=[Uh,eh,Bh,Hh,zh,sh,jh,Wh,Zh,$h,Kh,Jh,tf,lh,rf,sf,of,cf,uf];function ff({en:n}){const e=Qe.useRef(null),t=Fh(e);return l.jsx(Js.Provider,{value:n,children:l.jsx(Fn.Provider,{value:t,children:l.jsxs(df,{en:n,storyRef:e,children:[l.jsx(Dh,{en:n}),hf.map(i=>l.jsx(i,{en:n},i.name))]})})})}function pf({en:n,sell:e,active:t,open:i,onToggle:r}){const s=n?e?"Sell":"Buy":e?"出售":"购买";return l.jsxs("div",{className:"cw-rest-ad",children:[l.jsxs("div",{className:"cw-rest-row",children:[l.jsxs("svg",{className:"cw-rest-token",viewBox:"0 0 24 24","aria-hidden":"true",children:[l.jsx("circle",{cx:"12",cy:"12",r:"12",fill:"#21a47e"}),l.jsx("path",{fill:"white",d:"M6 5h12v2.6h-4.5V12h-3V7.6H6zM10.5 13h3v6h-3z"}),l.jsx("ellipse",{cx:"12",cy:"11.5",rx:"8",ry:"1.4",fill:"none",stroke:"white",strokeWidth:".7"})]}),l.jsxs("span",{className:"cw-rest-order",children:[l.jsx("strong",{className:e?"cw-rest-sell":"",children:s})," USDT ",n?"with":"用"," CNY"]}),l.jsx("button",{type:"button",role:"switch","aria-label":n?s+" USDT ad":s+" USDT 广告","aria-checked":t,disabled:!i,className:"cw-rest-switch",onClick:r,children:l.jsx("span",{className:"cw-rest-track","aria-hidden":"true"})})]}),l.jsxs("div",{className:"cw-rest-price",children:["7.29 ",l.jsx("span",{children:"CNY"})]}),l.jsxs("div",{className:"cw-rest-field",children:[l.jsx("span",{children:n?"Available":"广告可用余额"}),l.jsx("span",{children:"100.23 USDT"})]}),l.jsxs("div",{className:"cw-rest-field",children:[l.jsx("span",{children:n?"Order limits":"单笔订单限额"}),l.jsx("span",{children:"500-1000 CNY"})]}),l.jsxs("div",{className:"cw-rest-methods",children:[l.jsx("span",{children:"Alipay"}),l.jsx("span",{children:"WeChat"}),l.jsx("span",{children:"Bank Transfer"})]})]})}function mf({en:n}){const[e,t]=w.useState(!0),[i,r]=w.useState([!0,!1]),[s,a]=w.useState(0);w.useEffect(()=>{if(!s)return;const c=setTimeout(()=>{s===1&&t(!1),a(s-1)},1e3);return()=>clearTimeout(c)},[s]);const o=s?n?"Cancel auto break":"取消自动休息":n?"Demo, take a break in 10 seconds":"演示，10 秒后自动休息";return l.jsxs("div",{className:"cw-rest-demo",lang:n?"en":"zh-CN",children:[l.jsx("div",{className:"cw-rest-title",children:n?"My ads":"我的广告"}),l.jsxs("div",{className:"cw-rest-status","data-open":e,children:[l.jsxs("button",{type:"button",className:"cw-rest-master",role:"switch","aria-checked":e,"aria-label":n?"Open for orders":"营业状态",onClick:()=>{a(0),t(!e)},children:[l.jsx("span",{children:n?e?"Open":"Closed":e?"营业中":"未营业"}),l.jsx("span",{className:"cw-rest-track","aria-hidden":"true"})]}),l.jsx("button",{type:"button",className:"cw-rest-auto",disabled:!e,title:o,"aria-label":o,"aria-pressed":!!s,onClick:()=>a(s?0:10),children:s?(n?"Demo · Cancel ":"演示 · 取消 ")+s+"s":n?"Auto break":"自动休息"})]}),l.jsx("div",{className:"cw-rest-list",children:i.map((c,u)=>l.jsx(pf,{en:n,sell:u===1,active:c,open:e,onToggle:()=>r(d=>d.map((h,f)=>u===f?!h:h))},u))})]})}const gf="/mimo_portfolio/assets/list-old-D5xtUbZo.png",xf="/mimo_portfolio/assets/list-new-jdCGs02p.png",vf="/mimo_portfolio/assets/order-detail-old-6gvb4Px_.png",_f="/mimo_portfolio/assets/order-detail-new-7g7MDNHX.png",yf="/mimo_portfolio/assets/trade-complete-old-BZD-vs-r.png",Mf="/mimo_portfolio/assets/trade-complete-new-zGZbrUIY.png",Sf=[[["筛选栏下直接列出报价","第一条报价前增加 T+2 限制提示"],["Offers follow the filters.","A T+2 withdrawal notice appears before the offers."]],[["底部并列取消交易与去支付","取消订单移到右上角，底部仅保留获取付款详情"],["Cancel and Pay share the bottom row.","Cancel moves to the top. Get payment details is the main action."]],[["底部只显示申诉","底部可以查看资产或寻求帮助"],["Only Appeal is available.","The receipt now offers View assets and Help."]]],xo=[{zh:["选商家","在比价前","展示提币限制",`首条报价上方标明 T+2 提币规则，
便于买家同时评估价格和提币时间。`],en:["Seller","Withdrawal","timing","The T+2 notice appears above the first offer so buyers can consider timing alongside price."],before:[gf,375,128,466,197,317],after:[xf,375,216,580,265,385]},{zh:["订单详情","区分查看详情","与实际付款","将「去支付」改为「获取付款详情」，明确下一步仅展示收款信息。"],en:["Order","Details before","payment","The new label, “Get payment details,” makes clear that the next step only displays payment instructions."],before:[vf,375,36,349,705,790],after:[_f,376,36,305,705,790]},{zh:["交易完成","从完成页","直接查看资产",`将「查看资产」设为完成页主操作，
方便买家核对到账情况。`],en:["Receipt","Checking","the deposit","“View assets” is the primary action on the receipt so buyers can check their balance."],before:[yf,375,87,246,705,790],after:[Mf,376,87,178,705,790]}];function ec({en:n,after:e=!1,stage:t}){const[i,r,s,a,o,c]=xo[t][e?"after":"before"],u=(d,h,f)=>l.jsx("div",{className:"cw-cut "+f,style:{aspectRatio:r+"/"+(h-d)},children:l.jsx("img",{alt:"",src:i,style:{top:-100*d/(h-d)+"%"},decoding:"async"})});return l.jsxs("figure",{className:e?"cw-after":"cw-before",children:[l.jsx("figcaption",{children:n?e?"After":"Before":e?"新版":"旧版"}),l.jsx("div",{className:"cw-proof",role:"img","aria-label":Sf[t][+n][+e],children:l.jsxs("div",{className:"cw-change",children:[u(s,a,"cw-upper"),t!==0&&l.jsxs("div",{className:"cw-break","aria-hidden":"true",children:[l.jsx("i",{}),l.jsx("i",{}),l.jsx("i",{})]}),u(o,c,"cw-detail")]},t)})]})}function bf({en:n}){const[e,t]=w.useState(1),i=n?"en":"zh",[,r,s,a]=xo[e][i];return l.jsxs("section",{className:"cw-decision cw-buyer","aria-labelledby":"cw-buyer-title",children:[l.jsxs("div",{className:"cw-decision-copy",children:[l.jsxs("div",{className:"cw-eyebrow",children:["C2C ",l.jsx("span",{children:"/"})," ",n?"Buyer journey":"买方交易流程"]}),l.jsx("div",{className:"cw-story-point","aria-live":"polite","aria-atomic":"true",children:l.jsxs("div",{className:"cw-change",children:[l.jsxs("h2",{id:"cw-buyer-title",children:[r,l.jsx("br",{}),s]}),l.jsx("p",{children:a.split(/(「[^」]+」|T\+2)/).map((o,c)=>c%2?l.jsx("span",{className:"cw-term",children:o},c):o)})]},e)}),l.jsx("div",{className:"cw-step-row",role:"group","aria-label":n?"Buying stages":"买方交易环节",children:xo.map((o,c)=>l.jsx("button",{type:"button","aria-pressed":c===e,onClick:()=>t(c),children:o[i][0]},c))})]}),l.jsx("div",{className:"cw-compare",children:l.jsxs("div",{className:"cw-pair","data-stage":e,children:[l.jsx(ec,{en:n,stage:e}),l.jsx(ec,{en:n,stage:e,after:!0})]})})]})}function wf({en:n}){return l.jsxs("section",{className:"cw-decision cw-merchant","aria-labelledby":"cw-merchant-title",children:[l.jsxs("div",{className:"cw-decision-copy",children:[l.jsxs("div",{className:"cw-eyebrow",children:[n?"New feature":"新增功能"," ",l.jsx("span",{children:"/"})," ",n?"Merchant breaks":"商家休息模式"]}),l.jsx("h2",{id:"cw-merchant-title",children:n?l.jsxs(l.Fragment,{children:["Pausing orders",l.jsx("br",{})," across all ads"]}):l.jsxs(l.Fragment,{children:["独立管理",l.jsx("br",{}),"商家接单状态"]})}),l.jsx("p",{children:n?"Merchants can pause all new orders with one switch. Each ad retains its settings when trading resumes.":l.jsxs(l.Fragment,{children:["商家可暂停接单，无需逐条关闭广告。",l.jsx("br",{}),"恢复营业时，各条广告保留原有设置。"]})})]}),l.jsx("div",{className:"cw-merchant-stage",children:l.jsx(mf,{en:n})})]})}const xa="/mimo_portfolio/assets/platform-DKaAZeT5.png",Ef="/mimo_portfolio/assets/platform-CGeBcily.webp",va=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,tc=55,Af=390,_a=[["ORDER","WAIT "],["PAID ","WAIT "],["PAID ","CHECK"],["DONE ","DONE "]],nc=[[[438,132,56,95],[499,137,61,97],[565,141,63,99],[634,147,66,99],[706,151,70,102]],[[438,243,56,98],[499,249,61,100],[565,255,63,101],[634,262,66,101],[706,269,70,104]]],Cf=[["买家下单，等待付款","Order placed. Awaiting payment."],["买家标记已付款","Buyer marked the order paid."],["买家已付款，卖家核实到账","Payment marked. The seller checks their account."],["卖家核实到账，放币完成","Receipt verified. The seller released the assets."]];function Tf({en:n}){const e=w.useRef(null),[t,i]=w.useState(()=>Wr!=="fast"||matchMedia("(max-width:740px)").matches?Ef:xa),[r,s]=w.useState(()=>t===xa||new URLSearchParams(location.search).get("at")==="board"),[a,o]=w.useState(!1);w.useEffect(()=>{if(r)return;const m=new IntersectionObserver(([v])=>{v.isIntersecting&&(s(!0),m.disconnect())},{rootMargin:"220px 0px"});m.observe(e.current);const x=setTimeout(()=>s(!0),3200);return()=>{clearTimeout(x),m.disconnect()}},[r]);const[[c,u],d]=w.useState(()=>va()?[2,2]:[0,0]),[h,f]=w.useState(!1);return w.useEffect(()=>{if(!a||va()||h)return;let m=[];const x=new IntersectionObserver(([v])=>{!v.isIntersecting||v.intersectionRatio<.37||(x.disconnect(),d([0,0]),m=[550,1230,4650,6850].map((g,p)=>setTimeout(()=>{const S=[1,2,3,2][p];d(([,_])=>[_,S])},g)))},{threshold:[0,.38]});return x.observe(e.current),()=>{x.disconnect(),m.forEach(clearTimeout)}},[h,a]),w.useEffect(()=>{if(c===u)return;const m=()=>d(v=>v[1]===u?[u,u]:v),x=setTimeout(m,Af+tc*(nc[0].length-1)+40);return document.addEventListener("visibilitychange",m),()=>{clearTimeout(x),document.removeEventListener("visibilitychange",m)}},[c,u]),l.jsxs("button",{className:"cw-plate cw-platform",ref:e,disabled:!a,style:{visibility:a?"visible":"hidden"},onClick:()=>{f(!0);const m=(u+1)%_a.length;d([va()?m:u,m])},"aria-label":Cf[u][n?1:0]+(n?" Next state":"，查看下一个状态"),children:[l.jsx("img",{src:r?t:void 0,alt:"",draggable:"false",fetchPriority:r&&!a?"high":"auto",onLoad:()=>o(!0),onError:()=>i(xa)}),nc.map((m,x)=>m.map(([v,g,p,S],_)=>{const y=_a[c][x][_],L=_a[u][x][_];return l.jsxs("span",{className:"cw-cell row"+x,style:{left:v/8.8+"%",top:g/4.95+"%",width:p/8.8+"%",height:S/4.95+"%","--delay":_*tc+"ms"},children:[l.jsx("i",{className:"cw-letter",children:L}),y!==L&&l.jsxs(Qe.Fragment,{children:[l.jsx("span",{className:"cw-half upper",children:l.jsx("i",{children:y})}),l.jsx("span",{className:"cw-half lower old",children:l.jsx("i",{children:y})}),l.jsx("span",{className:"cw-half lower new",children:l.jsx("i",{children:L})})]},u)]},x+"-"+_)}))]})}function Rf({en:n}){return l.jsxs("section",{className:"cw-spread cw-otc",children:[l.jsx(Tf,{en:n}),l.jsxs("div",{className:"cw-type",children:[l.jsx("h2",{children:n?"Peer-to-peer trading":"场外交易"}),l.jsx("h3",{children:n?l.jsxs(l.Fragment,{children:["Paid by the buyer.",l.jsx("br",{}),"Received by the seller?"]}):l.jsxs(l.Fragment,{children:["买家已付款，",l.jsx("br",{}),"卖家收到了吗？"]})})]})]})}const Or="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20115.892%20140'%20fill='%235227ff'%3e%3cpath%20d='M45.3916%2084.7734C45.3916%2090.0899%2049.6815%2094.4002%2054.9736%2094.4004H115.892V140H54.9736C24.6126%20140%200%20115.274%200%2084.7734V45H45.3916V84.7734Z'/%3e%3cpath%20d='M115.892%2045H45.3916V0H115.892V45Z'/%3e%3c/svg%3e",hn={width:85.6,height:53.98},Lf=(10.25+19.87)/2,bl=(19.23+28.55)/2,Gs=12.6,vo=11.4,Xi={left:Lf-Gs/2,top:bl-vo/2,width:Gs,height:vo},Pf={left:Xi.left/hn.width*100+"%",top:Xi.top/hn.height*100+"%",width:Xi.width/hn.width*100+"%",height:Xi.height/hn.height*100+"%"},Nf=bl/hn.height*100+"%",If="0 0 "+Gs*10+" "+vo*10,ic=[[[2,2],[32,2],[44,17],[44,30.5],[2,30.5]],[[2,32.7],[44,32.7],[44,55.9],[2,55.9]],[[2,58.1],[44,58.1],[44,81.3],[2,81.3]],[[2,83.5],[44,83.5],[44,97],[32,112],[2,112]]],Ff=[...ic,...ic.map(n=>n.map(([e,t])=>[Gs*10-e,t]))],Ws=115.892,ou=140,lu=.6,ya=(Xi.height+lu*2)/hn.height*630/45,cu=[[{x:(Xi.left-lu)/hn.width*1e3+(Ws/2-45.3916)*ya,y:bl/hn.height*630+(ou/2-22.5)*ya,scale:ya}],[{x:500,y:315,scale:2.82}],[{x:732,y:305,scale:5.08}]],Df=cu.map(n=>n.map(({x:e,y:t,scale:i})=>{const r=i*Ws,s=i*ou,a=(e-r/2)*100/(1e3-r),o=(t-s/2)*100/(630-s);return'url("'+Or+'") '+a+"% "+o+"% / "+r/10+"% "+s/6.3+"% no-repeat"}).join(", ")),[,[Ma]]=cu,Uf={"--field-x":(Ma.x-Ws/2*Ma.scale)/10+"%","--field-width":Ws*Ma.scale/10+"%"},kf=[["瓷白","Porcelain"],["钛银","Titanium"],["曜石黑","Obsidian"]],Of=["1024","0618","2017"];function rc({lip:n=!1}){const e=n?173:305;return l.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 400 "+e,preserveAspectRatio:"none",children:[l.jsx("rect",{x:"11",y:"11",width:"378",height:e-22,rx:n?12:17,stroke:"#030307",strokeWidth:"2.85",fill:"none"}),l.jsx("rect",{x:"11",y:"10.5",width:"378",height:e-22,rx:n?12:17,stroke:"#7a777e",strokeWidth:"1.55",strokeDasharray:"5.6 4.1",strokeLinecap:"round",fill:"none"})]})}const Bf=[["#898c97","#fffbef","#dad8d1","#818692","#f9fbff","#a2a5af"],["#9397a6","#f9fbff","#c5c8d1","#9093a3","#f8faff","#bcc4d0"],["#837e76","#f7f0df","#c2bdaf","#88837e","#f4eee0","#aca89f"]];function Hf({i:n}){const e="bank-metal-"+n;return l.jsxs("svg",{className:"bank-chip",viewBox:If,preserveAspectRatio:"none",style:Pf,"aria-hidden":"true",children:[l.jsxs("defs",{children:[[-12,12,0].map((t,i)=>l.jsx("linearGradient",{id:e+"-"+i,gradientUnits:"userSpaceOnUse",x1:"0",y1:"5",x2:"116",y2:"99",gradientTransform:"rotate("+t+" 63 57)",children:Bf[n].map((r,s)=>l.jsx("stop",{stopColor:r,offset:s/5},s))},i)),l.jsx("clipPath",{id:e+"-clip",children:l.jsx("rect",{x:"2",y:"2",width:"122",height:"110",rx:"14.5"})}),l.jsx("pattern",{id:e+"-hair",width:"2",height:"1.75",patternUnits:"userSpaceOnUse",children:l.jsx("path",{stroke:"white",strokeOpacity:".25",strokeWidth:".68",d:"M0 .45H2"})})]}),l.jsx("rect",{x:".7",y:".7",width:"124.6",height:"112.6",rx:"16",fill:"#46454e",stroke:"url(#"+e+"-2)",strokeWidth:"1.4"}),l.jsxs("g",{clipPath:"url(#"+e+"-clip)",stroke:"#fffef5",strokeOpacity:".64",strokeWidth:".52",strokeLinejoin:"round",children:[Ff.map((t,i)=>l.jsx("polygon",{points:t.map(r=>r.join(",")).join(" "),fill:"url(#"+e+"-"+i%3+")"},i)),l.jsx("path",{d:"M35 2H91L80 15H46ZM46 17H80V97H46ZM46 99H80L91 112H35Z",fill:"url(#"+e+"-1)"}),l.jsx("rect",{x:"2",y:"2",width:"122",height:"110",stroke:"none",fill:"url(#"+e+"-hair)"})]})]})}function zf(n){if(n.pointerType==="touch"||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const e=n.currentTarget;if(e.getAttribute("aria-pressed")!=="true")return;const t=e.getBoundingClientRect(),i=(n.clientX-t.left)/t.width-.5,r=(n.clientY-t.top)/t.height-.5;e.style.setProperty("--ry",i*16+"deg"),e.style.setProperty("--rx",-r*17+"deg"),e.style.setProperty("--sweep",i*110+r*30+"%")}function sc(n){for(const e of["--ry","--rx","--sweep"])n.currentTarget.style.removeProperty(e)}function Vf({en:n}){const[e,t]=w.useState(!1),[i,r]=w.useState(-1),s=w.useRef(null),a=()=>{s.current.dataset.peek="done",r(-1),t(!e)};function o(c){if(!e){a();return}r(i===c?-1:c)}return w.useEffect(()=>{const c=s.current;if(e||c.dataset.peek||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const u=new IntersectionObserver(([d])=>{d.intersectionRatio<.55||(u.disconnect(),c.dataset.peek="true")},{threshold:.55});return u.observe(c),()=>u.disconnect()},[e]),l.jsx("section",{className:"cw-wallet","aria-label":"CoinCard",onKeyDown:c=>{c.key==="Escape"&&e&&(c.stopPropagation(),i<0?a():r(-1))},children:l.jsxs("div",{ref:s,className:"cw-billfold","data-open":e,"data-focus":i>=0,children:[l.jsx("div",{className:"leather",children:l.jsx(rc,{})}),kf.map((c,u)=>l.jsxs("button",{type:"button","data-id":u,"aria-pressed":i===u,style:{"--lift":-42-13.55*u+"%","--chip-axis":Nf,aspectRatio:hn.width+" / "+hn.height},className:"bank-card","aria-label":c[n?1:0]+" CoinCard",onClick:d=>{sc(d),o(u)},onPointerMove:zf,onPointerLeave:sc,children:[l.jsx("span",{className:"bank-metal",style:{"--foil-mask":Df[u],...u===1?Uf:null},"aria-hidden":"true"}),l.jsxs("span",{className:"bank-logo",children:[u===2&&l.jsx("img",{src:Or,alt:""}),"CoinW"]}),l.jsx("svg",{className:"bank-waves",viewBox:"0 0 24 27","aria-hidden":"true",children:[0,1,2,3].map(d=>l.jsx("path",{d:"M"+(2+d*4.95)+" "+(10.2-d*2.65)+"q"+(2.6+d*2.1)+" "+(3.3+d*2.65)+" 0 "+(6.6+d*5.3),fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeWidth:"2.05"},d))}),l.jsx(Hf,{i:u}),l.jsxs("span",{className:"bank-base",children:[l.jsxs("span",{className:"bank-num",children:[l.jsx("i",{"aria-hidden":"true"}),Of[u]]}),l.jsx("span",{className:"bank-caption",children:"CoinCard"})]})]},u)),l.jsxs("button",{className:"leather leather-pocket","aria-expanded":e,type:"button","aria-label":e?n?"Close wallet":"合上卡夹":n?"Open wallet":"展开卡夹",onClick:a,children:[l.jsx(rc,{lip:!0}),l.jsxs("span",{className:"cw-deboss",children:[l.jsx("img",{src:Or,alt:""}),l.jsxs("span",{children:["CoinW ",l.jsx("b",{children:"Wallet"})]})]})]})]})})}const jf="/mimo_portfolio/assets/iris-DpfeEQ5g.png",Gf="/mimo_portfolio/assets/miles-UNEJmqO_.png",Wf="/mimo_portfolio/assets/snow-C8WGqAWf.png",qf="/mimo_portfolio/assets/nia-BqDcOtnT.png",Zf="/mimo_portfolio/assets/luca-IqYxvG0O.png",ac="/mimo_portfolio/assets/qa-asker-PDGnH5Og.png",Xf="/mimo_portfolio/assets/qa-asker-alt-Dg3fflS9.png",Yf={iris:["波动太大时我会暂停交易，等情况明朗再重新评估。","I pause when the market gets volatile and reassess when things settle."],miles:["每次复盘，我都会对照当时做决定的理由，看看哪些条件变了。","I look back at why I opened a position and check what has changed."],snow:["我会预先设定自己能承担的损失。触及上限时，我会停下来复盘。","I decide how much loss I can tolerate in advance. If I hit that limit, I stop and review."],nia:["我会提前写下自己的退出条件，复盘时再看有没有执行。","I write down my exit criteria, then check whether I followed them."],luca:["我会把盘中的波动和收盘后的变化分开记录，再检查自己的判断。","I log intraday swings and closing moves separately, then review my decisions."]};function Sa({avatar:n,question:e,person:t,answer:i,pending:r,en:s}){return l.jsxs("div",{className:"cw-qa-row",children:[l.jsxs("div",{children:[l.jsx("img",{src:n,alt:""}),l.jsx("strong",{children:e})]}),r?l.jsx("div",{className:"cw-qa-pending",children:s?"Awaiting reply · Local demo only":"等待回复 · 仅本地演示"}):l.jsxs("div",{children:[l.jsx("img",{src:t.src,alt:t.name}),l.jsx("span",{children:i})]})]})}const oc={mine:!1,writing:!1,draft:"",posted:[]};function $f({person:n,en:e,thread:t,update:i}){const{mine:r,writing:s,draft:a,posted:o}=t,c=w.useId(),u=w.useRef(null),d=w.useRef(null);function h(m={}){i({...m,writing:!1}),requestAnimationFrame(()=>{var x;return(x=u.current)==null?void 0:x.focus({preventScroll:!0})})}function f(m){m.preventDefault(),a.trim()&&h({posted:[a.trim(),...o],draft:"",mine:!0})}return l.jsxs("div",{className:"cw-qa-sheet",children:[l.jsxs("div",{className:"cw-qa-id",children:[l.jsx("img",{src:n.src,alt:""}),l.jsx("b",{children:n.name}),l.jsx("span",{children:e?"Trader Q&A":"带单问答"})]}),s?l.jsxs("form",{className:"cw-qa-form",onSubmit:f,onKeyDown:m=>{m.key==="Escape"&&(m.stopPropagation(),m.nativeEvent.isComposing||h())},children:[l.jsx("label",{htmlFor:c,children:e?"Ask "+n.name:"向 "+n.name+" 提问"}),l.jsx("textarea",{id:c,ref:d,value:a,maxLength:100,"aria-describedby":c+"-note",placeholder:e?"What would you like to know?":"想了解交易员的哪些做法？",onChange:m=>i({draft:m.target.value})}),l.jsxs("small",{id:c+"-note",children:[e?"Local demo only. Nothing will be sent.":"仅在本页演示，不会发送给交易员。",l.jsxs("span",{children:[a.length,"/100"]})]}),l.jsxs("div",{children:[l.jsx("button",{type:"button",onClick:()=>h(),children:e?"Cancel":"取消"}),l.jsx("button",{type:"submit",disabled:!a.trim(),children:e?"Preview question":"模拟提问"})]})]}):l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:"cw-qa-filter",children:[l.jsxs("button",{type:"button","aria-pressed":!r,onClick:()=>i({mine:!1}),children:[e?"All":"全部"," (",o.length+2,")"]}),l.jsxs("button",{type:"button","aria-pressed":r,onClick:()=>i({mine:!0}),children:[e?"Mine":"我的"," (",o.length+1,")"]}),l.jsxs("button",{ref:u,className:"cw-ask",type:"button",onClick:()=>{var m;yd.flushSync(()=>i({writing:!0})),(m=d.current)==null||m.focus({preventScroll:!0})},children:[l.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:l.jsx("path",{fill:"currentColor",d:"m3 15 12-12 5 5L8 20H3zM16.2 1.8a2.3 2.3 0 0 1 3.2 0l2.8 2.8a2.3 2.3 0 0 1 0 3.2l-.6.5-6-6zM1 22h22v2H1z"})}),e?"Ask":"提问"]})]}),l.jsxs("div",{className:"cw-qa-feed","aria-live":"polite",tabIndex:o.length?0:void 0,children:[o.map((m,x)=>l.jsx(Sa,{avatar:ac,question:m,pending:!0,en:e},x)),!r&&l.jsx(Sa,{avatar:Xf,person:n,question:e?"How do you handle a drawdown?":"遇到回撤，怎么做？",answer:e?n.en:n.zh}),l.jsx(Sa,{avatar:ac,person:n,question:e?"How do you manage risk?":"风险控制措施有哪些？",answer:Yf[n.id][e?1:0]})]},r+"-"+o.length)]})]})}function Kf({people:n,active:e,choose:t,en:i,ready:r}){const s=n[e],[a,o]=w.useState({});function c(u){o(d=>({...d,[s.id]:{...d[s.id]||oc,...u}}))}return l.jsxs("section",{className:"cw-decision cw-questions","aria-labelledby":"cw-questions-title",children:[l.jsx("div",{className:"cw-qa-scene","aria-hidden":"true",children:r&&l.jsx("img",{src:s.src,alt:""},s.id)}),l.jsxs("div",{className:"cw-decision-copy",children:[l.jsxs("div",{className:"cw-eyebrow",children:[i?"New feature":"新增功能"," ",l.jsx("span",{children:"/"})," ",i?"Trader Q&A":"跟单问答"]}),l.jsx("h2",{id:"cw-questions-title",children:i?l.jsxs(l.Fragment,{children:["Evaluating risk",l.jsx("br",{})," before copying"]}):l.jsxs(l.Fragment,{children:["在跟单前",l.jsx("br",{}),"了解风控策略"]})}),l.jsx("p",{children:i?"Public replies show how traders manage drawdowns, helping users assess whether a strategy fits their risk tolerance.":"用户可直接询问交易员如何应对回撤，也可参考公开答复评估策略风险。"}),l.jsx("div",{className:"cw-qa-people",role:"group","aria-label":i?"Select a trader":"选择交易员",children:n.map((u,d)=>l.jsx("button",{type:"button","aria-pressed":e===d,"aria-label":u.name,onClick:()=>t(d),children:l.jsx("img",{alt:"",loading:e===d?"eager":"lazy",src:r?u.src:void 0})},u.id))})]}),l.jsx("div",{className:"cw-qa-stage",children:r&&l.jsx($f,{en:i,person:s,thread:a[s.id]||oc,update:c},s.id)})]})}const ba=[{id:"iris",name:"Iris",src:jf,eye:.68,zh:"我先停一停，不加仓。",en:"I pause before adding more."},{id:"miles",name:"Miles",src:Gf,eye:.67,zh:"我会再看一遍入场理由。",en:"I revisit why I entered."},{id:"snow",name:"Kai",src:Wf,eye:.65,zh:"先减仓，再看走势。",en:"I trim first, then watch."},{id:"nia",name:"Nia",src:qf,eye:.31,zh:"我按原定的止损线走。",en:"I stick to my original stop."},{id:"luca",name:"Luca",src:Zf,eye:.31,zh:"我等收盘后再决定。",en:"I wait for the close."}],uu=n=>Math.min(1,Math.max(0,n));function du(n){return n=uu(n),n*n*(3-2*n)}function Jf(n){w.useLayoutEffect(()=>{const e=n.current,t=matchMedia("(prefers-reduced-motion: reduce)"),i=document.querySelector(".mast");let r=0,s=-1;function a(){r=0;const{top:d,height:h}=e.getBoundingClientRect(),f=(((i==null?void 0:i.offsetHeight)||0)-d)/h,m=t.matches?0:du((f-.19)/.43),x=t.matches?1:Math.max(.37,uu((1-f)/.733+.012)),v=m+2*(1-x);s!==v&&(s=v,e.style.setProperty("--face-height",x*100+"%"),e.style.setProperty("--fold",m.toFixed(4)),e.dataset.folding=m>=.14)}const o=()=>{r||(r=requestAnimationFrame(a))};a();const c=e.querySelector(".cw-person"),u=new ResizeObserver(d=>{for(const{target:h,contentRect:f}of d)if(h===e)o();else if(f.height){const m=Math.max(f.height,c.parentElement.clientWidth/5);e.style.setProperty("--face-scale",Math.max(1,(f.width+1)/m))}});return u.observe(e),u.observe(c),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),t.addEventListener("change",o),()=>{cancelAnimationFrame(r),u.disconnect(),window.removeEventListener("scroll",o),window.removeEventListener("resize",o),t.removeEventListener("change",o)}},[n])}function Qf(n,e){const t=w.useRef(e),i=w.useRef(null);w.useLayoutEffect(()=>{const r=Array.from(n.current.querySelectorAll(".cw-person")),s=matchMedia("(prefers-reduced-motion:reduce)"),a=r.map((d,h)=>{const f=+(h===t.current);return{lead:f,mid:f,share:f}});let o=0,c=0;function u(d){o=0;const h=Math.min(34,Math.max(0,d-c))*.0235;c=Math.max(c,d);const f=Math.exp(-h);let m=!1;a.forEach((v,g)=>{const p=+(g===t.current),S=v.lead-p,_=v.mid-p;v.share=p+(v.share-p+h*(_+.5*h*S))*f,v.mid=p+(_+h*S)*f,v.lead=p+S*f,Math.abs(v.share-p)>25e-5&&(m=!0)}),s.matches&&(m=!1);let x=0;a.forEach((v,g)=>{m||(v.share=v.mid=v.lead=+(g===t.current));const p=r[g].style;x!==v.left&&(p.setProperty("--before",x),v.left=x),v.share!==v.drawn&&(p.setProperty("--share",v.share),p.setProperty("--answer",du((v.share-.62)/.38)),v.drawn=v.share),x+=v.share}),m&&(o=requestAnimationFrame(u))}return u(0),i.current=()=>{o||(c=performance.now(),s.matches?u(c):o=requestAnimationFrame(u))},()=>cancelAnimationFrame(o)},[n]),w.useLayoutEffect(()=>{t.current!==e&&(t.current=e,i.current())},[e])}function lc({who:n,en:e}){return l.jsxs(l.Fragment,{children:[l.jsx("span",{children:e?n.en:n.zh}),l.jsx("b",{children:n.name})]})}function e1({en:n,ready:e=!0}){const t=w.useRef(null),i=w.useRef(null),[r,s]=w.useState(2);Jf(t),Qf(t,r);function a(d){if(d.pointerType!=="mouse"||t.current.dataset.folding==="true")return;const h=d.target.closest(".cw-person");h&&Number(h.dataset.index)!==r&&s(Number(h.dataset.index))}function o(d,h){const f={ArrowLeft:(h+4)%5,ArrowRight:(h+1)%5,Home:0,End:4}[d.key];f!=null&&(d.preventDefault(),s(f),t.current.querySelectorAll(".cw-person")[f].focus({preventScroll:!0}))}function c(d){d.pointerType==="touch"&&(i.current=[d.clientX,d.clientY])}function u(d){if(!i.current||d.pointerType!=="touch")return;const h=d.clientX-i.current[0],f=d.clientY-i.current[1];if(i.current=null,Math.abs(h)>35&&Math.abs(h)>Math.abs(f)*1.5){s((r+(h>0?4:1))%5);const m=d.currentTarget;m.dataset.drag=String(performance.now())}}return l.jsxs(l.Fragment,{children:[l.jsxs("section",{ref:t,className:"cw-follow","aria-labelledby":"cw-topic",children:[l.jsxs("header",{className:"cw-interview",children:[l.jsx("h2",{children:n?"Copy trading":"跟单交易"}),l.jsxs("h3",{id:"cw-topic",children:[n?"How do you handle a drawdown":"遇到回撤，怎么做",l.jsx("span",{children:n?"?":"？"})]})]}),l.jsx("div",{className:"cw-cast",role:"group","aria-label":n?"Trader Q&A":"交易员公开问答",onPointerDown:c,onPointerUp:u,onPointerCancel:()=>i.current=null,onPointerMove:a,onClickCapture:d=>{d.detail&&performance.now()-Number(d.currentTarget.dataset.drag||-1e3)<280&&d.stopPropagation()},children:ba.map((d,h)=>l.jsxs("button",{className:"cw-person",type:"button",style:{"--eye":d.eye,"--index":h},"data-index":h,"data-speaker":d.id,"aria-pressed":h===r,"aria-label":d.name+" · "+(n?d.en:d.zh),onKeyDown:f=>o(f,h),onClick:()=>s(h),onFocus:f=>{f.target.matches(":focus-visible")&&s(h)},children:[l.jsx("img",{src:e?d.src:void 0,alt:"",draggable:"false",decoding:"async"}),l.jsx("span",{"aria-hidden":"true",className:"cw-voice",children:l.jsx(lc,{who:d,en:n})})]},d.id))}),l.jsx("div",{className:"cw-mobile-voice","aria-hidden":"true",children:l.jsx("span",{children:l.jsx(lc,{who:ba[r],en:n})},r)})]}),l.jsx(Kf,{en:n,people:ba,active:r,choose:s,ready:e})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wl="170",t1=0,cc=1,n1=2,hu=1,i1=2,wn=3,Pn=0,Ut=1,An=2,Xn=0,Ji=1,_o=2,uc=3,dc=4,r1=5,di=100,s1=101,a1=102,o1=103,l1=104,c1=200,u1=201,d1=202,h1=203,yo=204,Mo=205,f1=206,p1=207,m1=208,g1=209,x1=210,v1=211,_1=212,y1=213,M1=214,So=0,bo=1,wo=2,tr=3,Eo=4,Ao=5,Co=6,To=7,fu=0,S1=1,b1=2,Yn=0,w1=1,E1=2,A1=3,C1=4,T1=5,R1=6,L1=7,pu=300,nr=301,ir=302,Ro=303,Lo=304,ea=306,Po=1e3,fi=1001,No=1002,nn=1003,P1=1004,is=1005,fn=1006,wa=1007,pi=1008,Nn=1009,mu=1010,gu=1011,Br=1012,El=1013,bi=1014,Cn=1015,Zr=1016,Al=1017,Cl=1018,rr=1020,xu=35902,vu=1021,_u=1022,tn=1023,yu=1024,Mu=1025,Qi=1026,sr=1027,Su=1028,Tl=1029,bu=1030,Rl=1031,Ll=1033,Is=33776,Fs=33777,Ds=33778,Us=33779,Io=35840,Fo=35841,Do=35842,Uo=35843,ko=36196,Oo=37492,Bo=37496,Ho=37808,zo=37809,Vo=37810,jo=37811,Go=37812,Wo=37813,qo=37814,Zo=37815,Xo=37816,Yo=37817,$o=37818,Ko=37819,Jo=37820,Qo=37821,ks=36492,el=36494,tl=36495,wu=36283,nl=36284,il=36285,rl=36286,N1=3200,I1=3201,F1=0,D1=1,qn="",Ht="srgb",or="srgb-linear",ta="linear",ot="srgb",Li=7680,hc=519,U1=512,k1=513,O1=514,Eu=515,B1=516,H1=517,z1=518,V1=519,fc=35044,pc="300 es",Tn=2e3,qs=2001;class lr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ea=Math.PI/180,sl=180/Math.PI;function cr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function j1(n,e){return(n%e+e)%e}function Aa(n,e,t){return(1-t)*n+t*e}function xr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Dt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class qe{constructor(e,t,i,r,s,a,o,c,u){qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,u)}set(e,t,i,r,s,a,o,c,u){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=i,d[7]=a,d[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],u=i[1],d=i[4],h=i[7],f=i[2],m=i[5],x=i[8],v=r[0],g=r[3],p=r[6],S=r[1],_=r[4],y=r[7],L=r[2],E=r[5],A=r[8];return s[0]=a*v+o*S+c*L,s[3]=a*g+o*_+c*E,s[6]=a*p+o*y+c*A,s[1]=u*v+d*S+h*L,s[4]=u*g+d*_+h*E,s[7]=u*p+d*y+h*A,s[2]=f*v+m*S+x*L,s[5]=f*g+m*_+x*E,s[8]=f*p+m*y+x*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],d=e[8];return t*a*d-t*o*u-i*s*d+i*o*c+r*s*u-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],d=e[8],h=d*a-o*u,f=o*c-d*s,m=u*s-a*c,x=t*h+i*f+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=h*v,e[1]=(r*u-d*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(d*t-r*c)*v,e[5]=(r*s-o*t)*v,e[6]=m*v,e[7]=(i*c-u*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),u=Math.sin(s);return this.set(i*c,i*u,-i*(c*a+u*o)+a+e,-r*u,r*c,-r*(-u*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ca.makeScale(e,t)),this}rotate(e){return this.premultiply(Ca.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ca.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ca=new qe;function Au(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Zs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function G1(){const n=Zs("canvas");return n.style.display="block",n}const mc={};function Tr(n){n in mc||(mc[n]=!0,console.warn(n))}function W1(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function q1(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Z1(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const et={enabled:!0,workingColorSpace:or,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(n.r=Rn(n.r),n.g=Rn(n.g),n.b=Rn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(n.r=er(n.r),n.g=er(n.g),n.b=er(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===qn?ta:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Rn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function er(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const gc=[.64,.33,.3,.6,.15,.06],xc=[.2126,.7152,.0722],vc=[.3127,.329],_c=new qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yc=new qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[or]:{primaries:gc,whitePoint:vc,transfer:ta,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:xc,workingColorSpaceConfig:{unpackColorSpace:Ht},outputColorSpaceConfig:{drawingBufferColorSpace:Ht}},[Ht]:{primaries:gc,whitePoint:vc,transfer:ot,toXYZ:_c,fromXYZ:yc,luminanceCoefficients:xc,outputColorSpaceConfig:{drawingBufferColorSpace:Ht}}});let Pi;class X1{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Pi===void 0&&(Pi=Zs("canvas")),Pi.width=e.width,Pi.height=e.height;const i=Pi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Pi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Zs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Rn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Rn(t[i]/255)*255):t[i]=Rn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Y1=0;class Cu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=cr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ta(r[a].image)):s.push(Ta(r[a]))}else s=Ta(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ta(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?X1.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $1=0;class It extends lr{constructor(e=It.DEFAULT_IMAGE,t=It.DEFAULT_MAPPING,i=fi,r=fi,s=fn,a=pi,o=tn,c=Nn,u=It.DEFAULT_ANISOTROPY,d=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=cr(),this.name="",this.source=new Cu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=c,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==pu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Po:e.x=e.x-Math.floor(e.x);break;case fi:e.x=e.x<0?0:1;break;case No:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Po:e.y=e.y-Math.floor(e.y);break;case fi:e.y=e.y<0?0:1;break;case No:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}It.DEFAULT_IMAGE=null;It.DEFAULT_MAPPING=pu;It.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,r=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,u=c[0],d=c[4],h=c[8],f=c[1],m=c[5],x=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(d-f)<.01&&Math.abs(h-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(d+f)<.1&&Math.abs(h+v)<.1&&Math.abs(x+g)<.1&&Math.abs(u+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(u+1)/2,y=(m+1)/2,L=(p+1)/2,E=(d+f)/4,A=(h+v)/4,C=(x+g)/4;return _>y&&_>L?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=A/i):y>L?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=C/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=A/s,r=C/s),this.set(i,r,s,t),this}let S=Math.sqrt((g-x)*(g-x)+(h-v)*(h-v)+(f-d)*(f-d));return Math.abs(S)<.001&&(S=1),this.x=(g-x)/S,this.y=(h-v)/S,this.z=(f-d)/S,this.w=Math.acos((u+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class K1 extends lr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new It(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new Cu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $n extends K1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Tu extends It{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class J1 extends It{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Xr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],u=i[r+1],d=i[r+2],h=i[r+3];const f=s[a+0],m=s[a+1],x=s[a+2],v=s[a+3];if(o===0){e[t+0]=c,e[t+1]=u,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=x,e[t+3]=v;return}if(h!==v||c!==f||u!==m||d!==x){let g=1-o;const p=c*f+u*m+d*x+h*v,S=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const L=Math.sqrt(_),E=Math.atan2(L,p*S);g=Math.sin(g*E)/L,o=Math.sin(o*E)/L}const y=o*S;if(c=c*g+f*y,u=u*g+m*y,d=d*g+x*y,h=h*g+v*y,g===1-o){const L=1/Math.sqrt(c*c+u*u+d*d+h*h);c*=L,u*=L,d*=L,h*=L}}e[t]=c,e[t+1]=u,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],u=i[r+2],d=i[r+3],h=s[a],f=s[a+1],m=s[a+2],x=s[a+3];return e[t]=o*x+d*h+c*m-u*f,e[t+1]=c*x+d*f+u*h-o*m,e[t+2]=u*x+d*m+o*f-c*h,e[t+3]=d*x-o*h-c*f-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,u=o(i/2),d=o(r/2),h=o(s/2),f=c(i/2),m=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=f*d*h+u*m*x,this._y=u*m*h-f*d*x,this._z=u*d*x+f*m*h,this._w=u*d*h-f*m*x;break;case"YXZ":this._x=f*d*h+u*m*x,this._y=u*m*h-f*d*x,this._z=u*d*x-f*m*h,this._w=u*d*h+f*m*x;break;case"ZXY":this._x=f*d*h-u*m*x,this._y=u*m*h+f*d*x,this._z=u*d*x+f*m*h,this._w=u*d*h-f*m*x;break;case"ZYX":this._x=f*d*h-u*m*x,this._y=u*m*h+f*d*x,this._z=u*d*x-f*m*h,this._w=u*d*h+f*m*x;break;case"YZX":this._x=f*d*h+u*m*x,this._y=u*m*h+f*d*x,this._z=u*d*x-f*m*h,this._w=u*d*h-f*m*x;break;case"XZY":this._x=f*d*h-u*m*x,this._y=u*m*h-f*d*x,this._z=u*d*x+f*m*h,this._w=u*d*h+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],u=t[2],d=t[6],h=t[10],f=i+o+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(d-c)*m,this._y=(s-u)*m,this._z=(a-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(d-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+u)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(s-u)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+d)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-r)/m,this._x=(s+u)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,u=t._z,d=t._w;return this._x=i*d+a*o+r*u-s*c,this._y=r*d+a*c+s*o-i*u,this._z=s*d+a*u+i*c-r*o,this._w=a*d-i*o-r*c-s*u,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const u=Math.sqrt(c),d=Math.atan2(u,o),h=Math.sin((1-t)*d)/u,f=Math.sin(t*d)/u;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class re{constructor(e=0,t=0,i=0){re.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,u=2*(a*r-o*i),d=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+c*u+a*h-o*d,this.y=i+c*d+o*u-s*h,this.z=r+c*h+s*d-a*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ra.copy(this).projectOnVector(e),this.sub(Ra)}reflect(e){return this.sub(Ra.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ra=new re,Mc=new Xr;class Yr{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($t.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($t.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=$t.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$t):$t.fromBufferAttribute(s,a),$t.applyMatrix4(e.matrixWorld),this.expandByPoint($t);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),rs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),rs.copy(i.boundingBox)),rs.applyMatrix4(e.matrixWorld),this.union(rs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,$t),$t.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vr),ss.subVectors(this.max,vr),Ni.subVectors(e.a,vr),Ii.subVectors(e.b,vr),Fi.subVectors(e.c,vr),Hn.subVectors(Ii,Ni),zn.subVectors(Fi,Ii),Jn.subVectors(Ni,Fi);let t=[0,-Hn.z,Hn.y,0,-zn.z,zn.y,0,-Jn.z,Jn.y,Hn.z,0,-Hn.x,zn.z,0,-zn.x,Jn.z,0,-Jn.x,-Hn.y,Hn.x,0,-zn.y,zn.x,0,-Jn.y,Jn.x,0];return!La(t,Ni,Ii,Fi,ss)||(t=[1,0,0,0,1,0,0,0,1],!La(t,Ni,Ii,Fi,ss))?!1:(as.crossVectors(Hn,zn),t=[as.x,as.y,as.z],La(t,Ni,Ii,Fi,ss))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$t).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($t).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(xn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const xn=[new re,new re,new re,new re,new re,new re,new re,new re],$t=new re,rs=new Yr,Ni=new re,Ii=new re,Fi=new re,Hn=new re,zn=new re,Jn=new re,vr=new re,ss=new re,as=new re,Qn=new re;function La(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Qn.fromArray(n,s);const o=r.x*Math.abs(Qn.x)+r.y*Math.abs(Qn.y)+r.z*Math.abs(Qn.z),c=e.dot(Qn),u=t.dot(Qn),d=i.dot(Qn);if(Math.max(-Math.max(c,u,d),Math.min(c,u,d))>o)return!1}return!0}const Q1=new Yr,_r=new re,Pa=new re;class Pl{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Q1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);const t=_r.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(_r,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Pa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(Pa)),this.expandByPoint(_r.copy(e.center).sub(Pa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const vn=new re,Na=new re,os=new re,Vn=new re,Ia=new re,ls=new re,Fa=new re;class ep{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(vn.copy(this.origin).addScaledVector(this.direction,t),vn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Na.copy(e).add(t).multiplyScalar(.5),os.copy(t).sub(e).normalize(),Vn.copy(this.origin).sub(Na);const s=e.distanceTo(t)*.5,a=-this.direction.dot(os),o=Vn.dot(this.direction),c=-Vn.dot(os),u=Vn.lengthSq(),d=Math.abs(1-a*a);let h,f,m,x;if(d>0)if(h=a*c-o,f=a*o-c,x=s*d,h>=0)if(f>=-x)if(f<=x){const v=1/d;h*=v,f*=v,m=h*(h+a*f+2*o)+f*(a*h+f+2*c)+u}else f=s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+u;else f=-s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+u;else f<=-x?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+u):f<=x?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+u):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+u);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*c)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Na).addScaledVector(os,f),m}intersectSphere(e,t){vn.subVectors(e.center,this.origin);const i=vn.dot(this.direction),r=vn.dot(vn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const u=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,f=this.origin;return u>=0?(i=(e.min.x-f.x)*u,r=(e.max.x-f.x)*u):(i=(e.max.x-f.x)*u,r=(e.min.x-f.x)*u),d>=0?(s=(e.min.y-f.y)*d,a=(e.max.y-f.y)*d):(s=(e.max.y-f.y)*d,a=(e.min.y-f.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,vn)!==null}intersectTriangle(e,t,i,r,s){Ia.subVectors(t,e),ls.subVectors(i,e),Fa.crossVectors(Ia,ls);let a=this.direction.dot(Fa),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Vn.subVectors(this.origin,e);const c=o*this.direction.dot(ls.crossVectors(Vn,ls));if(c<0)return null;const u=o*this.direction.dot(Ia.cross(Vn));if(u<0||c+u>a)return null;const d=-o*Vn.dot(Fa);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,i,r,s,a,o,c,u,d,h,f,m,x,v,g){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,u,d,h,f,m,x,v,g)}set(e,t,i,r,s,a,o,c,u,d,h,f,m,x,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=u,p[6]=d,p[10]=h,p[14]=f,p[3]=m,p[7]=x,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Di.setFromMatrixColumn(e,0).length(),s=1/Di.setFromMatrixColumn(e,1).length(),a=1/Di.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),u=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*d,m=a*h,x=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=u,t[1]=m+x*u,t[5]=f-v*u,t[9]=-o*c,t[2]=v-f*u,t[6]=x+m*u,t[10]=a*c}else if(e.order==="YXZ"){const f=c*d,m=c*h,x=u*d,v=u*h;t[0]=f+v*o,t[4]=x*o-m,t[8]=a*u,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=m*o-x,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){const f=c*d,m=c*h,x=u*d,v=u*h;t[0]=f-v*o,t[4]=-a*h,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*d,t[9]=v-f*o,t[2]=-a*u,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const f=a*d,m=a*h,x=o*d,v=o*h;t[0]=c*d,t[4]=x*u-m,t[8]=f*u+v,t[1]=c*h,t[5]=v*u+f,t[9]=m*u-x,t[2]=-u,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,m=a*u,x=o*c,v=o*u;t[0]=c*d,t[4]=v-f*h,t[8]=x*h+m,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-u*d,t[6]=m*h+x,t[10]=f-v*h}else if(e.order==="XZY"){const f=a*c,m=a*u,x=o*c,v=o*u;t[0]=c*d,t[4]=-h,t[8]=u*d,t[1]=f*h+v,t[5]=a*d,t[9]=m*h-x,t[2]=x*h-m,t[6]=o*d,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tp,e,np)}lookAt(e,t,i){const r=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),jn.crossVectors(i,Ot),jn.lengthSq()===0&&(Math.abs(i.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),jn.crossVectors(i,Ot)),jn.normalize(),cs.crossVectors(Ot,jn),r[0]=jn.x,r[4]=cs.x,r[8]=Ot.x,r[1]=jn.y,r[5]=cs.y,r[9]=Ot.y,r[2]=jn.z,r[6]=cs.z,r[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],u=i[12],d=i[1],h=i[5],f=i[9],m=i[13],x=i[2],v=i[6],g=i[10],p=i[14],S=i[3],_=i[7],y=i[11],L=i[15],E=r[0],A=r[4],C=r[8],M=r[12],b=r[1],U=r[5],B=r[9],j=r[13],Z=r[2],X=r[6],q=r[10],Q=r[14],I=r[3],le=r[7],xe=r[11],ee=r[15];return s[0]=a*E+o*b+c*Z+u*I,s[4]=a*A+o*U+c*X+u*le,s[8]=a*C+o*B+c*q+u*xe,s[12]=a*M+o*j+c*Q+u*ee,s[1]=d*E+h*b+f*Z+m*I,s[5]=d*A+h*U+f*X+m*le,s[9]=d*C+h*B+f*q+m*xe,s[13]=d*M+h*j+f*Q+m*ee,s[2]=x*E+v*b+g*Z+p*I,s[6]=x*A+v*U+g*X+p*le,s[10]=x*C+v*B+g*q+p*xe,s[14]=x*M+v*j+g*Q+p*ee,s[3]=S*E+_*b+y*Z+L*I,s[7]=S*A+_*U+y*X+L*le,s[11]=S*C+_*B+y*q+L*xe,s[15]=S*M+_*j+y*Q+L*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],u=e[13],d=e[2],h=e[6],f=e[10],m=e[14],x=e[3],v=e[7],g=e[11],p=e[15];return x*(+s*c*h-r*u*h-s*o*f+i*u*f+r*o*m-i*c*m)+v*(+t*c*m-t*u*f+s*a*f-r*a*m+r*u*d-s*c*d)+g*(+t*u*h-t*o*m-s*a*h+i*a*m+s*o*d-i*u*d)+p*(-r*o*d-t*c*h+t*o*f+r*a*h-i*a*f+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],u=e[7],d=e[8],h=e[9],f=e[10],m=e[11],x=e[12],v=e[13],g=e[14],p=e[15],S=h*g*u-v*f*u+v*c*m-o*g*m-h*c*p+o*f*p,_=x*f*u-d*g*u-x*c*m+a*g*m+d*c*p-a*f*p,y=d*v*u-x*h*u+x*o*m-a*v*m-d*o*p+a*h*p,L=x*h*c-d*v*c-x*o*f+a*v*f+d*o*g-a*h*g,E=t*S+i*_+r*y+s*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=S*A,e[1]=(v*f*s-h*g*s-v*r*m+i*g*m+h*r*p-i*f*p)*A,e[2]=(o*g*s-v*c*s+v*r*u-i*g*u-o*r*p+i*c*p)*A,e[3]=(h*c*s-o*f*s-h*r*u+i*f*u+o*r*m-i*c*m)*A,e[4]=_*A,e[5]=(d*g*s-x*f*s+x*r*m-t*g*m-d*r*p+t*f*p)*A,e[6]=(x*c*s-a*g*s-x*r*u+t*g*u+a*r*p-t*c*p)*A,e[7]=(a*f*s-d*c*s+d*r*u-t*f*u-a*r*m+t*c*m)*A,e[8]=y*A,e[9]=(x*h*s-d*v*s-x*i*m+t*v*m+d*i*p-t*h*p)*A,e[10]=(a*v*s-x*o*s+x*i*u-t*v*u-a*i*p+t*o*p)*A,e[11]=(d*o*s-a*h*s-d*i*u+t*h*u+a*i*m-t*o*m)*A,e[12]=L*A,e[13]=(d*v*r-x*h*r+x*i*f-t*v*f-d*i*g+t*h*g)*A,e[14]=(x*o*r-a*v*r-x*i*c+t*v*c+a*i*g-t*o*g)*A,e[15]=(a*h*r-d*o*r+d*i*c-t*h*c-a*i*f+t*o*f)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,u=s*a,d=s*o;return this.set(u*a+i,u*o-r*c,u*c+r*o,0,u*o+r*c,d*o+i,d*c-r*a,0,u*c-r*o,d*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,u=s+s,d=a+a,h=o+o,f=s*u,m=s*d,x=s*h,v=a*d,g=a*h,p=o*h,S=c*u,_=c*d,y=c*h,L=i.x,E=i.y,A=i.z;return r[0]=(1-(v+p))*L,r[1]=(m+y)*L,r[2]=(x-_)*L,r[3]=0,r[4]=(m-y)*E,r[5]=(1-(f+p))*E,r[6]=(g+S)*E,r[7]=0,r[8]=(x+_)*A,r[9]=(g-S)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Di.set(r[0],r[1],r[2]).length();const a=Di.set(r[4],r[5],r[6]).length(),o=Di.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Kt.copy(this);const u=1/s,d=1/a,h=1/o;return Kt.elements[0]*=u,Kt.elements[1]*=u,Kt.elements[2]*=u,Kt.elements[4]*=d,Kt.elements[5]*=d,Kt.elements[6]*=d,Kt.elements[8]*=h,Kt.elements[9]*=h,Kt.elements[10]*=h,t.setFromRotationMatrix(Kt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Tn){const c=this.elements,u=2*s/(t-e),d=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let m,x;if(o===Tn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===qs)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Tn){const c=this.elements,u=1/(t-e),d=1/(i-r),h=1/(a-s),f=(t+e)*u,m=(i+r)*d;let x,v;if(o===Tn)x=(a+s)*h,v=-2*h;else if(o===qs)x=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*u,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Di=new re,Kt=new ht,tp=new re(0,0,0),np=new re(1,1,1),jn=new re,cs=new re,Ot=new re,Sc=new ht,bc=new Xr;class In{constructor(e=0,t=0,i=0,r=In.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],u=r[5],d=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,u),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,u)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,u)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,u));break;case"YZX":this._z=Math.asin(Mt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,u),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,u),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return bc.setFromEuler(this),this.setFromQuaternion(bc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}In.DEFAULT_ORDER="XYZ";class Ru{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ip=0;const wc=new re,Ui=new Xr,_n=new ht,us=new re,yr=new re,rp=new re,sp=new Xr,Ec=new re(1,0,0),Ac=new re(0,1,0),Cc=new re(0,0,1),Tc={type:"added"},ap={type:"removed"},ki={type:"childadded",child:null},Da={type:"childremoved",child:null};class Vt extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new re,t=new In,i=new Xr,r=new re(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new qe}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ru,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.multiply(Ui),this}rotateOnWorldAxis(e,t){return Ui.setFromAxisAngle(e,t),this.quaternion.premultiply(Ui),this}rotateX(e){return this.rotateOnAxis(Ec,e)}rotateY(e){return this.rotateOnAxis(Ac,e)}rotateZ(e){return this.rotateOnAxis(Cc,e)}translateOnAxis(e,t){return wc.copy(e).applyQuaternion(this.quaternion),this.position.add(wc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ec,e)}translateY(e){return this.translateOnAxis(Ac,e)}translateZ(e){return this.translateOnAxis(Cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?us.copy(e):us.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(yr,us,this.up):_n.lookAt(us,yr,this.up),this.quaternion.setFromRotationMatrix(_n),r&&(_n.extractRotation(r.matrixWorld),Ui.setFromRotationMatrix(_n),this.quaternion.premultiply(Ui.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Tc),ki.child=e,this.dispatchEvent(ki),ki.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ap),Da.child=e,this.dispatchEvent(Da),Da.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),_n.multiply(e.parent.matrixWorld)),e.applyMatrix4(_n),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Tc),ki.child=e,this.dispatchEvent(ki),ki.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,e,rp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yr,sp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let u=0,d=c.length;u<d;u++){const h=c[u];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,u=this.material.length;c<u;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),u=a(e.textures),d=a(e.images),h=a(e.shapes),f=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),u.length>0&&(i.textures=u),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){const c=[];for(const u in o){const d=o[u];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Vt.DEFAULT_UP=new re(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Jt=new re,yn=new re,Ua=new re,Mn=new re,Oi=new re,Bi=new re,Rc=new re,ka=new re,Oa=new re,Ba=new re,Ha=new dt,za=new dt,Va=new dt;class en{constructor(e=new re,t=new re,i=new re){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Jt.subVectors(e,t),r.cross(Jt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Jt.subVectors(r,t),yn.subVectors(i,t),Ua.subVectors(e,t);const a=Jt.dot(Jt),o=Jt.dot(yn),c=Jt.dot(Ua),u=yn.dot(yn),d=yn.dot(Ua),h=a*u-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(u*c-o*d)*f,x=(a*d-o*c)*f;return s.set(1-m-x,x,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,Mn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Mn.x),c.addScaledVector(a,Mn.y),c.addScaledVector(o,Mn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return Ha.setScalar(0),za.setScalar(0),Va.setScalar(0),Ha.fromBufferAttribute(e,t),za.fromBufferAttribute(e,i),Va.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ha,s.x),a.addScaledVector(za,s.y),a.addScaledVector(Va,s.z),a}static isFrontFacing(e,t,i,r){return Jt.subVectors(i,t),yn.subVectors(e,t),Jt.cross(yn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),Jt.cross(yn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return en.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return en.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return en.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return en.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return en.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Oi.subVectors(r,i),Bi.subVectors(s,i),ka.subVectors(e,i);const c=Oi.dot(ka),u=Bi.dot(ka);if(c<=0&&u<=0)return t.copy(i);Oa.subVectors(e,r);const d=Oi.dot(Oa),h=Bi.dot(Oa);if(d>=0&&h<=d)return t.copy(r);const f=c*h-d*u;if(f<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(Oi,a);Ba.subVectors(e,s);const m=Oi.dot(Ba),x=Bi.dot(Ba);if(x>=0&&m<=x)return t.copy(s);const v=m*u-c*x;if(v<=0&&u>=0&&x<=0)return o=u/(u-x),t.copy(i).addScaledVector(Bi,o);const g=d*x-m*h;if(g<=0&&h-d>=0&&m-x>=0)return Rc.subVectors(s,r),o=(h-d)/(h-d+(m-x)),t.copy(r).addScaledVector(Rc,o);const p=1/(g+v+f);return a=v*p,o=f*p,t.copy(i).addScaledVector(Oi,a).addScaledVector(Bi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Lu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},ds={h:0,s:0,l:0};function ja(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class st{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ht){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=j1(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=ja(a,s,e+1/3),this.g=ja(a,s,e),this.b=ja(a,s,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,t=Ht){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ht){const i=Lu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Rn(e.r),this.g=Rn(e.g),this.b=Rn(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ht){return et.fromWorkingColorSpace(Ct.copy(this),e),Math.round(Mt(Ct.r*255,0,255))*65536+Math.round(Mt(Ct.g*255,0,255))*256+Math.round(Mt(Ct.b*255,0,255))}getHexString(e=Ht){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Ct.copy(this),t);const i=Ct.r,r=Ct.g,s=Ct.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,u;const d=(o+a)/2;if(o===a)c=0,u=0;else{const h=a-o;switch(u=d<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=u,e.l=d,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Ht){et.fromWorkingColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,r=Ct.b;return e!==Ht?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(ds);const i=Aa(Gn.h,ds.h,t),r=Aa(Gn.s,ds.s,t),s=Aa(Gn.l,ds.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new st;st.NAMES=Lu;let op=0;class na extends lr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=cr(),this.name="",this.blending=Ji,this.side=Pn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=Mo,this.blendEquation=di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=tr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Li,this.stencilZFail=Li,this.stencilZPass=Li,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Ji&&(i.blending=this.blending),this.side!==Pn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yo&&(i.blendSrc=this.blendSrc),this.blendDst!==Mo&&(i.blendDst=this.blendDst),this.blendEquation!==di&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==tr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Li&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Li&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Li&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Pu extends na{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=fu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pt=new re,hs=new be;class rn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=fc,this.updateRanges=[],this.gpuType=Cn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)hs.fromBufferAttribute(this,t),hs.applyMatrix3(e),this.setXY(t,hs.x,hs.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=xr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Dt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=xr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=xr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=xr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=xr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Dt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),r=Dt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Dt(t,this.array),i=Dt(i,this.array),r=Dt(r,this.array),s=Dt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==fc&&(e.usage=this.usage),e}}class Nu extends rn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Iu extends rn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends rn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let lp=0;const Zt=new ht,Ga=new Vt,Hi=new re,Bt=new Yr,Mr=new Yr,xt=new re;class Wt extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Au(e)?Iu:Nu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new qe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Zt.makeRotationFromQuaternion(e),this.applyMatrix4(Zt),this}rotateX(e){return Zt.makeRotationX(e),this.applyMatrix4(Zt),this}rotateY(e){return Zt.makeRotationY(e),this.applyMatrix4(Zt),this}rotateZ(e){return Zt.makeRotationZ(e),this.applyMatrix4(Zt),this}translate(e,t,i){return Zt.makeTranslation(e,t,i),this.applyMatrix4(Zt),this}scale(e,t,i){return Zt.makeScale(e,t,i),this.applyMatrix4(Zt),this}lookAt(e){return Ga.lookAt(e),Ga.updateMatrix(),this.applyMatrix4(Ga.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Bt.setFromBufferAttribute(s),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Bt.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Bt.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Bt.min),this.boundingBox.expandByPoint(Bt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){const i=this.boundingSphere.center;if(Bt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Mr.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Bt.min,Mr.min),Bt.expandByPoint(xt),xt.addVectors(Bt.max,Mr.max),Bt.expandByPoint(xt)):(Bt.expandByPoint(Mr.min),Bt.expandByPoint(Mr.max))}Bt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(xt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let u=0,d=o.count;u<d;u++)xt.fromBufferAttribute(o,u),c&&(Hi.fromBufferAttribute(e,u),xt.add(Hi)),r=Math.max(r,i.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let C=0;C<i.count;C++)o[C]=new re,c[C]=new re;const u=new re,d=new re,h=new re,f=new be,m=new be,x=new be,v=new re,g=new re;function p(C,M,b){u.fromBufferAttribute(i,C),d.fromBufferAttribute(i,M),h.fromBufferAttribute(i,b),f.fromBufferAttribute(s,C),m.fromBufferAttribute(s,M),x.fromBufferAttribute(s,b),d.sub(u),h.sub(u),m.sub(f),x.sub(f);const U=1/(m.x*x.y-x.x*m.y);isFinite(U)&&(v.copy(d).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(U),g.copy(h).multiplyScalar(m.x).addScaledVector(d,-x.x).multiplyScalar(U),o[C].add(v),o[M].add(v),o[b].add(v),c[C].add(g),c[M].add(g),c[b].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let C=0,M=S.length;C<M;++C){const b=S[C],U=b.start,B=b.count;for(let j=U,Z=U+B;j<Z;j+=3)p(e.getX(j+0),e.getX(j+1),e.getX(j+2))}const _=new re,y=new re,L=new re,E=new re;function A(C){L.fromBufferAttribute(r,C),E.copy(L);const M=o[C];_.copy(M),_.sub(L.multiplyScalar(L.dot(M))).normalize(),y.crossVectors(E,M);const U=y.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,U)}for(let C=0,M=S.length;C<M;++C){const b=S[C],U=b.start,B=b.count;for(let j=U,Z=U+B;j<Z;j+=3)A(e.getX(j+0)),A(e.getX(j+1)),A(e.getX(j+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new re,s=new re,a=new re,o=new re,c=new re,u=new re,d=new re,h=new re;if(e)for(let f=0,m=e.count;f<m;f+=3){const x=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),u.fromBufferAttribute(i,g),o.add(d),c.add(d),u.add(d),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,u.x,u.y,u.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),i.setXYZ(f+0,d.x,d.y,d.z),i.setXYZ(f+1,d.x,d.y,d.z),i.setXYZ(f+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,c){const u=o.array,d=o.itemSize,h=o.normalized,f=new u.constructor(c.length*d);let m=0,x=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*d;for(let p=0;p<d;p++)f[x++]=u[m++]}return new rn(f,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Wt,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],u=e(c,i);t.setAttribute(o,u)}const s=this.morphAttributes;for(const o in s){const c=[],u=s[o];for(let d=0,h=u.length;d<h;d++){const f=u[d],m=e(f,i);c.push(m)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const u=a[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const u in c)c[u]!==void 0&&(e[u]=c[u]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const u=i[c];e.data.attributes[c]=u.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const u=this.morphAttributes[c],d=[];for(let h=0,f=u.length;h<f;h++){const m=u[h];d.push(m.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const u in r){const d=r[u];this.setAttribute(u,d.clone(t))}const s=e.morphAttributes;for(const u in s){const d=[],h=s[u];for(let f=0,m=h.length;f<m;f++)d.push(h[f].clone(t));this.morphAttributes[u]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let u=0,d=a.length;u<d;u++){const h=a[u];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Lc=new ht,ei=new ep,fs=new Pl,Pc=new re,ps=new re,ms=new re,gs=new re,Wa=new re,xs=new re,Nc=new re,vs=new re;class Tt extends Vt{constructor(e=new Wt,t=new Pu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){xs.set(0,0,0);for(let c=0,u=s.length;c<u;c++){const d=o[c],h=s[c];d!==0&&(Wa.fromBufferAttribute(h,e),a?xs.addScaledVector(Wa,d):xs.addScaledVector(Wa.sub(t),d))}t.add(xs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fs.copy(i.boundingSphere),fs.applyMatrix4(s),ei.copy(e.ray).recast(e.near),!(fs.containsPoint(ei.origin)===!1&&(ei.intersectSphere(fs,Pc)===null||ei.origin.distanceToSquared(Pc)>(e.far-e.near)**2))&&(Lc.copy(s).invert(),ei.copy(e.ray).applyMatrix4(Lc),!(i.boundingBox!==null&&ei.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ei)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,u=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){const g=f[x],p=a[g.materialIndex],S=Math.max(g.start,m.start),_=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let y=S,L=_;y<L;y+=3){const E=o.getX(y),A=o.getX(y+1),C=o.getX(y+2);r=_s(this,p,e,i,u,d,h,E,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let g=x,p=v;g<p;g+=3){const S=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);r=_s(this,a,e,i,u,d,h,S,_,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){const g=f[x],p=a[g.materialIndex],S=Math.max(g.start,m.start),_=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let y=S,L=_;y<L;y+=3){const E=y,A=y+1,C=y+2;r=_s(this,p,e,i,u,d,h,E,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let g=x,p=v;g<p;g+=3){const S=g,_=g+1,y=g+2;r=_s(this,a,e,i,u,d,h,S,_,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function cp(n,e,t,i,r,s,a,o){let c;if(e.side===Ut?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Pn,o),c===null)return null;vs.copy(o),vs.applyMatrix4(n.matrixWorld);const u=t.ray.origin.distanceTo(vs);return u<t.near||u>t.far?null:{distance:u,point:vs.clone(),object:n}}function _s(n,e,t,i,r,s,a,o,c,u){n.getVertexPosition(o,ps),n.getVertexPosition(c,ms),n.getVertexPosition(u,gs);const d=cp(n,e,t,i,ps,ms,gs,Nc);if(d){const h=new re;en.getBarycoord(Nc,ps,ms,gs,h),r&&(d.uv=en.getInterpolatedAttribute(r,o,c,u,h,new be)),s&&(d.uv1=en.getInterpolatedAttribute(s,o,c,u,h,new be)),a&&(d.normal=en.getInterpolatedAttribute(a,o,c,u,h,new re),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const f={a:o,b:c,c:u,normal:new re,materialIndex:0};en.getNormal(ps,ms,gs,f.normal),d.face=f,d.barycoord=h}return d}class ur extends Wt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],u=[],d=[],h=[];let f=0,m=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ft(u,3)),this.setAttribute("normal",new ft(d,3)),this.setAttribute("uv",new ft(h,2));function x(v,g,p,S,_,y,L,E,A,C,M){const b=y/A,U=L/C,B=y/2,j=L/2,Z=E/2,X=A+1,q=C+1;let Q=0,I=0;const le=new re;for(let xe=0;xe<q;xe++){const ee=xe*U-j;for(let ge=0;ge<X;ge++){const Ae=ge*b-B;le[v]=Ae*S,le[g]=ee*_,le[p]=Z,u.push(le.x,le.y,le.z),le[v]=0,le[g]=0,le[p]=E>0?1:-1,d.push(le.x,le.y,le.z),h.push(ge/A),h.push(1-xe/C),Q+=1}}for(let xe=0;xe<C;xe++)for(let ee=0;ee<A;ee++){const ge=f+ee+X*xe,Ae=f+ee+X*(xe+1),V=f+(ee+1)+X*(xe+1),H=f+(ee+1)+X*xe;c.push(ge,Ae,H),c.push(Ae,V,H),I+=6}o.addGroup(m,I,M),m+=I,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ur(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ar(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Lt(n){const e={};for(let t=0;t<n.length;t++){const i=ar(n[t]);for(const r in i)e[r]=i[r]}return e}function up(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Fu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const dp={clone:ar,merge:Lt};var hp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class jt extends na{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=hp,this.fragmentShader=fp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=up(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Du extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Tn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Wn=new re,Ic=new be,Fc=new be;class zt extends Du{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=sl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ea*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sl*2*Math.atan(Math.tan(Ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Wn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z),Wn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Wn.x,Wn.y).multiplyScalar(-e/Wn.z)}getViewSize(e,t){return this.getViewBounds(e,Ic,Fc),t.subVectors(Fc,Ic)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ea*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,u=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/u,r*=a.width/c,i*=a.height/u}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const zi=-90,Vi=1;class pp extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new zt(zi,Vi,e,t);r.layers=this.layers,this.add(r);const s=new zt(zi,Vi,e,t);s.layers=this.layers,this.add(s);const a=new zt(zi,Vi,e,t);a.layers=this.layers,this.add(a);const o=new zt(zi,Vi,e,t);o.layers=this.layers,this.add(o);const c=new zt(zi,Vi,e,t);c.layers=this.layers,this.add(c);const u=new zt(zi,Vi,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const u of t)this.remove(u);if(e===Tn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,u,d]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,u),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(h,f,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class Uu extends It{constructor(e,t,i,r,s,a,o,c,u,d){e=e!==void 0?e:[],t=t!==void 0?t:nr,super(e,t,i,r,s,a,o,c,u,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mp extends $n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Uu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ur(5,5,5),s=new jt({name:"CubemapFromEquirect",uniforms:ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:Xn});s.uniforms.tEquirect.value=t;const a=new Tt(r,s),o=t.minFilter;return t.minFilter===pi&&(t.minFilter=fn),new pp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const qa=new re,gp=new re,xp=new qe;class ci{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=qa.subVectors(i,t).cross(gp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(qa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||xp.getNormalMatrix(e),r=this.coplanarPoint(qa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ti=new Pl,ys=new re;class ku{constructor(e=new ci,t=new ci,i=new ci,r=new ci,s=new ci,a=new ci){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Tn){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],c=r[3],u=r[4],d=r[5],h=r[6],f=r[7],m=r[8],x=r[9],v=r[10],g=r[11],p=r[12],S=r[13],_=r[14],y=r[15];if(i[0].setComponents(c-s,f-u,g-m,y-p).normalize(),i[1].setComponents(c+s,f+u,g+m,y+p).normalize(),i[2].setComponents(c+a,f+d,g+x,y+S).normalize(),i[3].setComponents(c-a,f-d,g-x,y-S).normalize(),i[4].setComponents(c-o,f-h,g-v,y-_).normalize(),t===Tn)i[5].setComponents(c+o,f+h,g+v,y+_).normalize();else if(t===qs)i[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ti.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ti.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ti)}intersectsSprite(e){return ti.center.set(0,0,0),ti.radius=.7071067811865476,ti.applyMatrix4(e.matrixWorld),this.intersectsSphere(ti)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ys.x=r.normal.x>0?e.max.x:e.min.x,ys.y=r.normal.y>0?e.max.y:e.min.y,ys.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ys)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Ou(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function vp(n){const e=new WeakMap;function t(o,c){const u=o.array,d=o.usage,h=u.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,u,d),o.onUploadCallback();let m;if(u instanceof Float32Array)m=n.FLOAT;else if(u instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)m=n.SHORT;else if(u instanceof Uint32Array)m=n.UNSIGNED_INT;else if(u instanceof Int32Array)m=n.INT;else if(u instanceof Int8Array)m=n.BYTE;else if(u instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:f,type:m,bytesPerElement:u.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,u){const d=c.array,h=c.updateRanges;if(n.bindBuffer(u,o),h.length===0)n.bufferSubData(u,0,d);else{h.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<h.length;m++){const x=h[f],v=h[m];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,h[f]=v)}h.length=f+1;for(let m=0,x=h.length;m<x;m++){const v=h[m];n.bufferSubData(u,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const u=e.get(o);if(u===void 0)e.set(o,t(o,c));else if(u.version<o.version){if(u.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,o,c),u.version=o.version}}return{get:r,remove:s,update:a}}class dr extends Wt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),u=o+1,d=c+1,h=e/o,f=t/c,m=[],x=[],v=[],g=[];for(let p=0;p<d;p++){const S=p*f-a;for(let _=0;_<u;_++){const y=_*h-s;x.push(y,-S,0),v.push(0,0,1),g.push(_/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let S=0;S<o;S++){const _=S+u*p,y=S+u*(p+1),L=S+1+u*(p+1),E=S+1+u*p;m.push(_,y,E),m.push(y,L,E)}this.setIndex(m),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new dr(e.width,e.height,e.widthSegments,e.heightSegments)}}var _p=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Mp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Sp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ep=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Ap=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Pp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Np=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Ip=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Dp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Up=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Op=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Hp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,zp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Vp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,jp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Gp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Wp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",$p=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Jp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,e2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,t2=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,n2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,r2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,s2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,o2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c2=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,u2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,d2=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,h2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,f2=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m2=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g2=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,x2=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,v2=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,y2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M2=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,S2=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b2=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w2=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,A2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,C2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,T2=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,R2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,L2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,P2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,N2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,I2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F2=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,D2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,U2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,k2=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,O2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,H2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,z2=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,V2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,j2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,G2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Z2=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,X2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Y2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,K2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,J2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,em=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,tm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,nm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,im=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,rm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,sm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,am=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,om=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,lm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,um=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dm=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,hm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,fm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,mm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,gm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,xm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const vm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_m=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Em=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Am=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Cm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Rm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Pm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Nm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Im=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Dm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Um=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,km=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Om=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Bm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Hm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,jm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gm=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wm=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ym=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$m=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Km=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:_p,alphahash_pars_fragment:yp,alphamap_fragment:Mp,alphamap_pars_fragment:Sp,alphatest_fragment:bp,alphatest_pars_fragment:wp,aomap_fragment:Ep,aomap_pars_fragment:Ap,batching_pars_vertex:Cp,batching_vertex:Tp,begin_vertex:Rp,beginnormal_vertex:Lp,bsdfs:Pp,iridescence_fragment:Np,bumpmap_pars_fragment:Ip,clipping_planes_fragment:Fp,clipping_planes_pars_fragment:Dp,clipping_planes_pars_vertex:Up,clipping_planes_vertex:kp,color_fragment:Op,color_pars_fragment:Bp,color_pars_vertex:Hp,color_vertex:zp,common:Vp,cube_uv_reflection_fragment:jp,defaultnormal_vertex:Gp,displacementmap_pars_vertex:Wp,displacementmap_vertex:qp,emissivemap_fragment:Zp,emissivemap_pars_fragment:Xp,colorspace_fragment:Yp,colorspace_pars_fragment:$p,envmap_fragment:Kp,envmap_common_pars_fragment:Jp,envmap_pars_fragment:Qp,envmap_pars_vertex:e2,envmap_physical_pars_fragment:d2,envmap_vertex:t2,fog_vertex:n2,fog_pars_vertex:i2,fog_fragment:r2,fog_pars_fragment:s2,gradientmap_pars_fragment:a2,lightmap_pars_fragment:o2,lights_lambert_fragment:l2,lights_lambert_pars_fragment:c2,lights_pars_begin:u2,lights_toon_fragment:h2,lights_toon_pars_fragment:f2,lights_phong_fragment:p2,lights_phong_pars_fragment:m2,lights_physical_fragment:g2,lights_physical_pars_fragment:x2,lights_fragment_begin:v2,lights_fragment_maps:_2,lights_fragment_end:y2,logdepthbuf_fragment:M2,logdepthbuf_pars_fragment:S2,logdepthbuf_pars_vertex:b2,logdepthbuf_vertex:w2,map_fragment:E2,map_pars_fragment:A2,map_particle_fragment:C2,map_particle_pars_fragment:T2,metalnessmap_fragment:R2,metalnessmap_pars_fragment:L2,morphinstance_vertex:P2,morphcolor_vertex:N2,morphnormal_vertex:I2,morphtarget_pars_vertex:F2,morphtarget_vertex:D2,normal_fragment_begin:U2,normal_fragment_maps:k2,normal_pars_fragment:O2,normal_pars_vertex:B2,normal_vertex:H2,normalmap_pars_fragment:z2,clearcoat_normal_fragment_begin:V2,clearcoat_normal_fragment_maps:j2,clearcoat_pars_fragment:G2,iridescence_pars_fragment:W2,opaque_fragment:q2,packing:Z2,premultiplied_alpha_fragment:X2,project_vertex:Y2,dithering_fragment:$2,dithering_pars_fragment:K2,roughnessmap_fragment:J2,roughnessmap_pars_fragment:Q2,shadowmap_pars_fragment:em,shadowmap_pars_vertex:tm,shadowmap_vertex:nm,shadowmask_pars_fragment:im,skinbase_vertex:rm,skinning_pars_vertex:sm,skinning_vertex:am,skinnormal_vertex:om,specularmap_fragment:lm,specularmap_pars_fragment:cm,tonemapping_fragment:um,tonemapping_pars_fragment:dm,transmission_fragment:hm,transmission_pars_fragment:fm,uv_pars_fragment:pm,uv_pars_vertex:mm,uv_vertex:gm,worldpos_vertex:xm,background_vert:vm,background_frag:_m,backgroundCube_vert:ym,backgroundCube_frag:Mm,cube_vert:Sm,cube_frag:bm,depth_vert:wm,depth_frag:Em,distanceRGBA_vert:Am,distanceRGBA_frag:Cm,equirect_vert:Tm,equirect_frag:Rm,linedashed_vert:Lm,linedashed_frag:Pm,meshbasic_vert:Nm,meshbasic_frag:Im,meshlambert_vert:Fm,meshlambert_frag:Dm,meshmatcap_vert:Um,meshmatcap_frag:km,meshnormal_vert:Om,meshnormal_frag:Bm,meshphong_vert:Hm,meshphong_frag:zm,meshphysical_vert:Vm,meshphysical_frag:jm,meshtoon_vert:Gm,meshtoon_frag:Wm,points_vert:qm,points_frag:Zm,shadow_vert:Xm,shadow_frag:Ym,sprite_vert:$m,sprite_frag:Km},De={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qe}},envmap:{envMap:{value:null},envMapRotation:{value:new qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qe},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0},uvTransform:{value:new qe}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qe},alphaMap:{value:null},alphaMapTransform:{value:new qe},alphaTest:{value:0}}},dn={basic:{uniforms:Lt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Lt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Lt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Lt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Lt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Lt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Lt([De.points,De.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Lt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Lt([De.common,De.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Lt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Lt([De.sprite,De.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qe}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Lt([De.common,De.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Lt([De.lights,De.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};dn.physical={uniforms:Lt([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qe},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qe},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qe},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qe},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qe},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qe}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Ms={r:0,b:0,g:0},ni=new In,Jm=new ht;function Qm(n,e,t,i,r,s,a){const o=new st(0);let c=s===!0?0:1,u,d,h=null,f=0,m=null;function x(S){let _=S.isScene===!0?S.background:null;return _&&_.isTexture&&(_=(S.backgroundBlurriness>0?t:e).get(_)),_}function v(S){let _=!1;const y=x(S);y===null?p(o,c):y&&y.isColor&&(p(y,1),_=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(S,_){const y=x(_);y&&(y.isCubeTexture||y.mapping===ea)?(d===void 0&&(d=new Tt(new ur(1,1,1),new jt({name:"BackgroundCubeMaterial",uniforms:ar(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(L,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),ni.copy(_.backgroundRotation),ni.x*=-1,ni.y*=-1,ni.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Jm.makeRotationFromEuler(ni)),d.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,(h!==y||f!==y.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,h=y,f=y.version,m=n.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(u===void 0&&(u=new Tt(new dr(2,2),new jt({name:"BackgroundMaterial",uniforms:ar(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Pn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),Object.defineProperty(u.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(u)),u.material.uniforms.t2D.value=y,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),u.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,m=n.toneMapping),u.layers.enableAll(),S.unshift(u,u.geometry,u.material,0,0,null))}function p(S,_){S.getRGB(Ms,Fu(n)),i.buffers.color.setClear(Ms.r,Ms.g,Ms.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(S,_=1){o.set(S),c=_,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,p(o,c)},render:v,addToRenderList:g}}function e3(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(b,U,B,j,Z){let X=!1;const q=h(j,B,U);s!==q&&(s=q,u(s.object)),X=m(b,j,B,Z),X&&x(b,j,B,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(b,U,B,j),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function c(){return n.createVertexArray()}function u(b){return n.bindVertexArray(b)}function d(b){return n.deleteVertexArray(b)}function h(b,U,B){const j=B.wireframe===!0;let Z=i[b.id];Z===void 0&&(Z={},i[b.id]=Z);let X=Z[U.id];X===void 0&&(X={},Z[U.id]=X);let q=X[j];return q===void 0&&(q=f(c()),X[j]=q),q}function f(b){const U=[],B=[],j=[];for(let Z=0;Z<t;Z++)U[Z]=0,B[Z]=0,j[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:B,attributeDivisors:j,object:b,attributes:{},index:null}}function m(b,U,B,j){const Z=s.attributes,X=U.attributes;let q=0;const Q=B.getAttributes();for(const I in Q)if(Q[I].location>=0){const xe=Z[I];let ee=X[I];if(ee===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(ee=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(ee=b.instanceColor)),xe===void 0||xe.attribute!==ee||ee&&xe.data!==ee.data)return!0;q++}return s.attributesNum!==q||s.index!==j}function x(b,U,B,j){const Z={},X=U.attributes;let q=0;const Q=B.getAttributes();for(const I in Q)if(Q[I].location>=0){let xe=X[I];xe===void 0&&(I==="instanceMatrix"&&b.instanceMatrix&&(xe=b.instanceMatrix),I==="instanceColor"&&b.instanceColor&&(xe=b.instanceColor));const ee={};ee.attribute=xe,xe&&xe.data&&(ee.data=xe.data),Z[I]=ee,q++}s.attributes=Z,s.attributesNum=q,s.index=j}function v(){const b=s.newAttributes;for(let U=0,B=b.length;U<B;U++)b[U]=0}function g(b){p(b,0)}function p(b,U){const B=s.newAttributes,j=s.enabledAttributes,Z=s.attributeDivisors;B[b]=1,j[b]===0&&(n.enableVertexAttribArray(b),j[b]=1),Z[b]!==U&&(n.vertexAttribDivisor(b,U),Z[b]=U)}function S(){const b=s.newAttributes,U=s.enabledAttributes;for(let B=0,j=U.length;B<j;B++)U[B]!==b[B]&&(n.disableVertexAttribArray(B),U[B]=0)}function _(b,U,B,j,Z,X,q){q===!0?n.vertexAttribIPointer(b,U,B,Z,X):n.vertexAttribPointer(b,U,B,j,Z,X)}function y(b,U,B,j){v();const Z=j.attributes,X=B.getAttributes(),q=U.defaultAttributeValues;for(const Q in X){const I=X[Q];if(I.location>=0){let le=Z[Q];if(le===void 0&&(Q==="instanceMatrix"&&b.instanceMatrix&&(le=b.instanceMatrix),Q==="instanceColor"&&b.instanceColor&&(le=b.instanceColor)),le!==void 0){const xe=le.normalized,ee=le.itemSize,ge=e.get(le);if(ge===void 0)continue;const Ae=ge.buffer,V=ge.type,H=ge.bytesPerElement,k=V===n.INT||V===n.UNSIGNED_INT||le.gpuType===El;if(le.isInterleavedBufferAttribute){const P=le.data,ae=P.stride,ve=le.offset;if(P.isInstancedInterleavedBuffer){for(let G=0;G<I.locationSize;G++)p(I.location+G,P.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let G=0;G<I.locationSize;G++)g(I.location+G);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let G=0;G<I.locationSize;G++)_(I.location+G,ee/I.locationSize,V,xe,ae*H,(ve+ee/I.locationSize*G)*H,k)}else{if(le.isInstancedBufferAttribute){for(let P=0;P<I.locationSize;P++)p(I.location+P,le.meshPerAttribute);b.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let P=0;P<I.locationSize;P++)g(I.location+P);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let P=0;P<I.locationSize;P++)_(I.location+P,ee/I.locationSize,V,xe,ee*H,ee/I.locationSize*P*H,k)}}else if(q!==void 0){const xe=q[Q];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(I.location,xe);break;case 3:n.vertexAttrib3fv(I.location,xe);break;case 4:n.vertexAttrib4fv(I.location,xe);break;default:n.vertexAttrib1fv(I.location,xe)}}}}S()}function L(){C();for(const b in i){const U=i[b];for(const B in U){const j=U[B];for(const Z in j)d(j[Z].object),delete j[Z];delete U[B]}delete i[b]}}function E(b){if(i[b.id]===void 0)return;const U=i[b.id];for(const B in U){const j=U[B];for(const Z in j)d(j[Z].object),delete j[Z];delete U[B]}delete i[b.id]}function A(b){for(const U in i){const B=i[U];if(B[b.id]===void 0)continue;const j=B[b.id];for(const Z in j)d(j[Z].object),delete j[Z];delete B[b.id]}}function C(){M(),a=!0,s!==r&&(s=r,u(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:C,resetDefaultState:M,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:S}}function t3(n,e,t){let i;function r(u){i=u}function s(u,d){n.drawArrays(i,u,d),t.update(d,i,1)}function a(u,d,h){h!==0&&(n.drawArraysInstanced(i,u,d,h),t.update(d,i,h))}function o(u,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,u,0,d,0,h);let m=0;for(let x=0;x<h;x++)m+=d[x];t.update(m,i,1)}function c(u,d,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<u.length;x++)a(u[x],d[x],f[x]);else{m.multiDrawArraysInstancedWEBGL(i,u,0,d,0,f,0,h);let x=0;for(let v=0;v<h;v++)x+=d[v]*f[v];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function n3(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==tn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const C=A===Zr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Nn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Cn&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp";const d=c(u);d!==u&&(console.warn("THREE.WebGLRenderer:",u,"not supported, using",d,"instead."),u=d);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),S=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:S,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:L,maxSamples:E}}function i3(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ci,o=new qe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=d(h,f,0)},this.setState=function(h,f,m){const x=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||x===null||x.length===0||s&&!g)s?d(null):u();else{const S=s?0:i,_=S*4;let y=p.clippingState||null;c.value=y,y=d(x,f,_,m);for(let L=0;L!==_;++L)y[L]=t[L];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=S}};function u(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,f,m,x){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,x!==!0||g===null){const p=m+v*4,S=f.matrixWorldInverse;o.getNormalMatrix(S),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=m;_!==v;++_,y+=4)a.copy(h[_]).applyMatrix4(S,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function r3(n){let e=new WeakMap;function t(a,o){return o===Ro?a.mapping=nr:o===Lo&&(a.mapping=ir),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Ro||o===Lo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const u=new mp(c.height);return u.fromEquirectangularTexture(n,a),e.set(a,u),a.addEventListener("dispose",r),t(u.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class al extends Du{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const u=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=u*this.view.offsetX,a=s+u*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Yi=4,Dc=[.125,.215,.35,.446,.526,.582],hi=20,Za=new al,Uc=new st;let Xa=null,Ya=0,$a=0,Ka=!1;const ui=(1+Math.sqrt(5))/2,ji=1/ui,kc=[new re(-ui,ji,0),new re(ui,ji,0),new re(-ji,0,ui),new re(ji,0,ui),new re(0,ui,-ji),new re(0,ui,ji),new re(-1,1,-1),new re(1,1,-1),new re(-1,1,1),new re(1,1,1)];class Oc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Xa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xa,Ya,$a),this._renderer.xr.enabled=Ka,e.scissorTest=!1,Ss(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xa=this._renderer.getRenderTarget(),Ya=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),Ka=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Zr,format:tn,colorSpace:or,depthBuffer:!1},r=Bc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Bc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=s3(s)),this._blurMaterial=a3(s,e,t)}return r}_compileMaterial(e){const t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,Za)}_sceneToCubeUV(e,t,i,r){const o=new zt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],d=this._renderer,h=d.autoClear,f=d.toneMapping;d.getClearColor(Uc),d.toneMapping=Yn,d.autoClear=!1;const m=new Pu({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1}),x=new Tt(new ur,m);let v=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,v=!0):(m.color.copy(Uc),v=!0);for(let p=0;p<6;p++){const S=p%3;S===0?(o.up.set(0,c[p],0),o.lookAt(u[p],0,0)):S===1?(o.up.set(0,0,c[p]),o.lookAt(0,u[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,u[p]));const _=this._cubeSize;Ss(r,S*_,p>2?_:0,_,_),d.setRenderTarget(r),v&&d.render(x,o),d.render(e,o)}x.geometry.dispose(),x.material.dispose(),d.toneMapping=f,d.autoClear=h,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===nr||e.mapping===ir;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=zc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;Ss(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Za)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=kc[(r-s-1)%kc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,u=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new Tt(this._lodPlanes[r],u),f=u.uniforms,m=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*hi-1),v=s/x,g=isFinite(s)?1+Math.floor(d*v):hi;g>hi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hi}`);const p=[];let S=0;for(let A=0;A<hi;++A){const C=A/v,M=Math.exp(-C*C/2);p.push(M),A===0?S+=M:A<g&&(S+=2*M)}for(let A=0;A<p.length;A++)p[A]=p[A]/S;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-i;const y=this._sizeLods[r],L=3*y*(r>_-Yi?r-_+Yi:0),E=4*(this._cubeSize-y);Ss(t,L,E,3*y,2*y),c.setRenderTarget(t),c.render(h,Za)}}function s3(n){const e=[],t=[],i=[];let r=n;const s=n-Yi+1+Dc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Yi?c=Dc[a-n+Yi-1]:a===0&&(c=0),i.push(c);const u=1/(o-2),d=-u,h=1+u,f=[d,d,h,d,h,h,d,d,h,h,d,h],m=6,x=6,v=3,g=2,p=1,S=new Float32Array(v*x*m),_=new Float32Array(g*x*m),y=new Float32Array(p*x*m);for(let E=0;E<m;E++){const A=E%3*2/3-1,C=E>2?0:-1,M=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];S.set(M,v*x*E),_.set(f,g*x*E);const b=[E,E,E,E,E,E];y.set(b,p*x*E)}const L=new Wt;L.setAttribute("position",new rn(S,v)),L.setAttribute("uv",new rn(_,g)),L.setAttribute("faceIndex",new rn(y,p)),e.push(L),r>Yi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Bc(n,e,t){const i=new $n(n,e,t);return i.texture.mapping=ea,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ss(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function a3(n,e,t){const i=new Float32Array(hi),r=new re(0,1,0);return new jt({name:"SphericalGaussianBlur",defines:{n:hi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Hc(){return new jt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function zc(){return new jt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Nl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xn,depthTest:!1,depthWrite:!1})}function Nl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function o3(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,u=c===Ro||c===Lo,d=c===nr||c===ir;if(u||d){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Oc(n)),h=u?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return u&&m&&m.height>0||d&&m&&r(m)?(t===null&&(t=new Oc(n)),h=u?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0;const u=6;for(let d=0;d<u;d++)o[d]!==void 0&&c++;return c===u}function s(o){const c=o.target;c.removeEventListener("dispose",s);const u=e.get(c);u!==void 0&&(e.delete(c),u.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function l3(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Tr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function c3(n,e,t,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);for(const x in f.morphAttributes){const v=f.morphAttributes[x];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const x in f)e.update(f[x],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const x in m){const v=m[x];for(let g=0,p=v.length;g<p;g++)e.update(v[g],n.ARRAY_BUFFER)}}function u(h){const f=[],m=h.index,x=h.attributes.position;let v=0;if(m!==null){const S=m.array;v=m.version;for(let _=0,y=S.length;_<y;_+=3){const L=S[_+0],E=S[_+1],A=S[_+2];f.push(L,E,E,A,A,L)}}else if(x!==void 0){const S=x.array;v=x.version;for(let _=0,y=S.length/3-1;_<y;_+=3){const L=_+0,E=_+1,A=_+2;f.push(L,E,E,A,A,L)}}else return;const g=new(Au(f)?Iu:Nu)(f,1);g.version=v;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function d(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&u(h)}else u(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function u3(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function c(f,m){n.drawElements(i,m,s,f*a),t.update(m,i,1)}function u(f,m,x){x!==0&&(n.drawElementsInstanced(i,m,s,f*a,x),t.update(m,i,x))}function d(f,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,i,1)}function h(f,m,x,v){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)u(f[p]/a,m[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,v,0,x);let p=0;for(let S=0;S<x;S++)p+=m[S]*v[S];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function d3(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function h3(n,e,t){const i=new WeakMap,r=new dt;function s(a,o,c){const u=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let M=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*L*4*h),A=new Tu(E,y,L,h);A.type=Cn,A.needsUpdate=!0;const C=_*4;for(let b=0;b<h;b++){const U=g[b],B=p[b],j=S[b],Z=y*L*4*b;for(let X=0;X<U.count;X++){const q=X*C;m===!0&&(r.fromBufferAttribute(U,X),E[Z+q+0]=r.x,E[Z+q+1]=r.y,E[Z+q+2]=r.z,E[Z+q+3]=0),x===!0&&(r.fromBufferAttribute(B,X),E[Z+q+4]=r.x,E[Z+q+5]=r.y,E[Z+q+6]=r.z,E[Z+q+7]=0),v===!0&&(r.fromBufferAttribute(j,X),E[Z+q+8]=r.x,E[Z+q+9]=r.y,E[Z+q+10]=r.z,E[Z+q+11]=j.itemSize===4?r.w:1)}}f={count:h,texture:A,size:new be(y,L)},i.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<u.length;v++)m+=u[v];const x=o.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",u)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function f3(n,e,t,i){let r=new WeakMap;function s(c){const u=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==u&&(f.update(),r.set(f,u))}return h}function a(){r=new WeakMap}function o(c){const u=c.target;u.removeEventListener("dispose",o),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:s,dispose:a}}class Bu extends It{constructor(e,t,i,r,s,a,o,c,u,d=Qi){if(d!==Qi&&d!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&d===Qi&&(i=bi),i===void 0&&d===sr&&(i=rr),super(null,r,s,a,o,c,d,i,u),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:nn,this.minFilter=c!==void 0?c:nn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Hu=new It,Vc=new Bu(1,1),zu=new Tu,Vu=new J1,ju=new Uu,jc=[],Gc=[],Wc=new Float32Array(16),qc=new Float32Array(9),Zc=new Float32Array(4);function hr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=jc[r];if(s===void 0&&(s=new Float32Array(r),jc[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ia(n,e){let t=Gc[e];t===void 0&&(t=new Int32Array(e),Gc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function p3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function m3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2fv(this.addr,e),gt(t,e)}}function g3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;n.uniform3fv(this.addr,e),gt(t,e)}}function x3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4fv(this.addr,e),gt(t,e)}}function v3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Zc.set(i),n.uniformMatrix2fv(this.addr,!1,Zc),gt(t,i)}}function _3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;qc.set(i),n.uniformMatrix3fv(this.addr,!1,qc),gt(t,i)}}function y3(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Wc.set(i),n.uniformMatrix4fv(this.addr,!1,Wc),gt(t,i)}}function M3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function S3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2iv(this.addr,e),gt(t,e)}}function b3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3iv(this.addr,e),gt(t,e)}}function w3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4iv(this.addr,e),gt(t,e)}}function E3(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function A3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2uiv(this.addr,e),gt(t,e)}}function C3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3uiv(this.addr,e),gt(t,e)}}function T3(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4uiv(this.addr,e),gt(t,e)}}function R3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Vc.compareFunction=Eu,s=Vc):s=Hu,t.setTexture2D(e||s,r)}function L3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Vu,r)}function P3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||ju,r)}function N3(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||zu,r)}function I3(n){switch(n){case 5126:return p3;case 35664:return m3;case 35665:return g3;case 35666:return x3;case 35674:return v3;case 35675:return _3;case 35676:return y3;case 5124:case 35670:return M3;case 35667:case 35671:return S3;case 35668:case 35672:return b3;case 35669:case 35673:return w3;case 5125:return E3;case 36294:return A3;case 36295:return C3;case 36296:return T3;case 35678:case 36198:case 36298:case 36306:case 35682:return R3;case 35679:case 36299:case 36307:return L3;case 35680:case 36300:case 36308:case 36293:return P3;case 36289:case 36303:case 36311:case 36292:return N3}}function F3(n,e){n.uniform1fv(this.addr,e)}function D3(n,e){const t=hr(e,this.size,2);n.uniform2fv(this.addr,t)}function U3(n,e){const t=hr(e,this.size,3);n.uniform3fv(this.addr,t)}function k3(n,e){const t=hr(e,this.size,4);n.uniform4fv(this.addr,t)}function O3(n,e){const t=hr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function B3(n,e){const t=hr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function H3(n,e){const t=hr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function z3(n,e){n.uniform1iv(this.addr,e)}function V3(n,e){n.uniform2iv(this.addr,e)}function j3(n,e){n.uniform3iv(this.addr,e)}function G3(n,e){n.uniform4iv(this.addr,e)}function W3(n,e){n.uniform1uiv(this.addr,e)}function q3(n,e){n.uniform2uiv(this.addr,e)}function Z3(n,e){n.uniform3uiv(this.addr,e)}function X3(n,e){n.uniform4uiv(this.addr,e)}function Y3(n,e,t){const i=this.cache,r=e.length,s=ia(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Hu,s[a])}function $3(n,e,t){const i=this.cache,r=e.length,s=ia(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Vu,s[a])}function K3(n,e,t){const i=this.cache,r=e.length,s=ia(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||ju,s[a])}function J3(n,e,t){const i=this.cache,r=e.length,s=ia(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||zu,s[a])}function Q3(n){switch(n){case 5126:return F3;case 35664:return D3;case 35665:return U3;case 35666:return k3;case 35674:return O3;case 35675:return B3;case 35676:return H3;case 5124:case 35670:return z3;case 35667:case 35671:return V3;case 35668:case 35672:return j3;case 35669:case 35673:return G3;case 5125:return W3;case 36294:return q3;case 36295:return Z3;case 36296:return X3;case 35678:case 36198:case 36298:case 36306:case 35682:return Y3;case 35679:case 36299:case 36307:return $3;case 35680:case 36300:case 36308:case 36293:return K3;case 36289:case 36303:case 36311:case 36292:return J3}}class eg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=I3(t.type)}}class tg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Q3(t.type)}}class ng{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Ja=/(\w+)(\])?(\[|\.)?/g;function Xc(n,e){n.seq.push(e),n.map[e.id]=e}function ig(n,e,t){const i=n.name,r=i.length;for(Ja.lastIndex=0;;){const s=Ja.exec(i),a=Ja.lastIndex;let o=s[1];const c=s[2]==="]",u=s[3];if(c&&(o=o|0),u===void 0||u==="["&&a+2===r){Xc(t,u===void 0?new eg(o,n,e):new tg(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new ng(o),Xc(t,h)),t=h}}}class Os{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);ig(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Yc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const rg=37297;let sg=0;function ag(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const $c=new qe;function og(n){et._getMatrix($c,et.workingColorSpace,n);const e=`mat3( ${$c.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case ta:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Kc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+ag(n.getShaderSource(e),a)}else return r}function lg(n,e){const t=og(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function cg(n,e){let t;switch(e){case w1:t="Linear";break;case E1:t="Reinhard";break;case A1:t="Cineon";break;case C1:t="ACESFilmic";break;case R1:t="AgX";break;case L1:t="Neutral";break;case T1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const bs=new re;function ug(){et.getLuminanceCoefficients(bs);const n=bs.x.toFixed(4),e=bs.y.toFixed(4),t=bs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function dg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function hg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function fg(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Rr(n){return n!==""}function Jc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Qc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const pg=/^[ \t]*#include +<([\w\d./]+)>/gm;function ol(n){return n.replace(pg,gg)}const mg=new Map;function gg(n,e){let t=$e[e];if(t===void 0){const i=mg.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ol(t)}const xg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function e0(n){return n.replace(xg,vg)}function vg(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function t0(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function _g(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===hu?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===i1?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===wn&&(e="SHADOWMAP_TYPE_VSM"),e}function yg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case ea:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Mg(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ir:e="ENVMAP_MODE_REFRACTION";break}return e}function Sg(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case fu:e="ENVMAP_BLENDING_MULTIPLY";break;case S1:e="ENVMAP_BLENDING_MIX";break;case b1:e="ENVMAP_BLENDING_ADD";break}return e}function bg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function wg(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=_g(t),u=yg(t),d=Mg(t),h=Sg(t),f=bg(t),m=dg(t),x=hg(s),v=r.createProgram();let g,p,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Rr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Rr).join(`
`),p.length>0&&(p+=`
`)):(g=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),p=[t0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Yn?"#define TONE_MAPPING":"",t.toneMapping!==Yn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Yn?cg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,lg("linearToOutputTexel",t.outputColorSpace),ug(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Rr).join(`
`)),a=ol(a),a=Jc(a,t),a=Qc(a,t),o=ol(o),o=Jc(o,t),o=Qc(o,t),a=e0(a),o=e0(o),t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===pc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===pc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=S+g+a,y=S+p+o,L=Yc(r,r.VERTEX_SHADER,_),E=Yc(r,r.FRAGMENT_SHADER,y);r.attachShader(v,L),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(U){if(n.debug.checkShaderErrors){const B=r.getProgramInfoLog(v).trim(),j=r.getShaderInfoLog(L).trim(),Z=r.getShaderInfoLog(E).trim();let X=!0,q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,L,E);else{const Q=Kc(r,L,"vertex"),I=Kc(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+U.name+`
Material Type: `+U.type+`

Program Info Log: `+B+`
`+Q+`
`+I)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(j===""||Z==="")&&(q=!1);q&&(U.diagnostics={runnable:X,programLog:B,vertexShader:{log:j,prefix:g},fragmentShader:{log:Z,prefix:p}})}r.deleteShader(L),r.deleteShader(E),C=new Os(r,v),M=fg(r,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(v,rg)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=sg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=E,this}let Eg=0;class Ag{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Cg(e),t.set(e,i)),i}}class Cg{constructor(e){this.id=Eg++,this.code=e,this.usedTimes=0}}function Tg(n,e,t,i,r,s,a){const o=new Ru,c=new Ag,u=new Set,d=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return u.add(M),M===0?"uv":`uv${M}`}function g(M,b,U,B,j){const Z=B.fog,X=j.geometry,q=M.isMeshStandardMaterial?B.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||q),I=Q&&Q.mapping===ea?Q.image.height:null,le=x[M.type];M.precision!==null&&(m=r.getMaxPrecision(M.precision),m!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",m,"instead."));const xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ee=xe!==void 0?xe.length:0;let ge=0;X.morphAttributes.position!==void 0&&(ge=1),X.morphAttributes.normal!==void 0&&(ge=2),X.morphAttributes.color!==void 0&&(ge=3);let Ae,V,H,k;if(le){const Ge=dn[le];Ae=Ge.vertexShader,V=Ge.fragmentShader}else Ae=M.vertexShader,V=M.fragmentShader,c.update(M),H=c.getVertexShaderID(M),k=c.getFragmentShaderID(M);const P=n.getRenderTarget(),ae=n.state.buffers.depth.getReversed(),ve=j.isInstancedMesh===!0,G=j.isBatchedMesh===!0,te=!!M.map,Y=!!M.matcap,ne=!!Q,R=!!M.aoMap,z=!!M.lightMap,W=!!M.bumpMap,J=!!M.normalMap,D=!!M.displacementMap,F=!!M.emissiveMap,se=!!M.metalnessMap,N=!!M.roughnessMap,T=M.anisotropy>0,ie=M.clearcoat>0,he=M.dispersion>0,de=M.iridescence>0,ue=M.sheen>0,Ce=M.transmission>0,Le=T&&!!M.anisotropyMap,Ie=ie&&!!M.clearcoatMap,We=ie&&!!M.clearcoatNormalMap,Ee=ie&&!!M.clearcoatRoughnessMap,K=de&&!!M.iridescenceMap,_e=de&&!!M.iridescenceThicknessMap,Me=ue&&!!M.sheenColorMap,Se=ue&&!!M.sheenRoughnessMap,Fe=!!M.specularMap,Re=!!M.specularColorMap,Ue=!!M.specularIntensityMap,$=Ce&&!!M.transmissionMap,we=Ce&&!!M.thicknessMap,fe=!!M.gradientMap,ye=!!M.alphaMap,Pe=M.alphaTest>0,Te=!!M.alphaHash,ke=!!M.extensions;let Ve=Yn;M.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ve=n.toneMapping);const tt={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:Ae,fragmentShader:V,defines:M.defines,customVertexShaderID:H,customFragmentShaderID:k,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:m,batching:G,batchingColor:G&&j._colorsTexture!==null,instancing:ve,instancingColor:ve&&j.instanceColor!==null,instancingMorph:ve&&j.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:P===null?n.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:or,alphaToCoverage:!!M.alphaToCoverage,map:te,matcap:Y,envMap:ne,envMapMode:ne&&Q.mapping,envMapCubeUVHeight:I,aoMap:R,lightMap:z,bumpMap:W,normalMap:J,displacementMap:f&&D,emissiveMap:F,normalMapObjectSpace:J&&M.normalMapType===D1,normalMapTangentSpace:J&&M.normalMapType===F1,metalnessMap:se,roughnessMap:N,anisotropy:T,anisotropyMap:Le,clearcoat:ie,clearcoatMap:Ie,clearcoatNormalMap:We,clearcoatRoughnessMap:Ee,dispersion:he,iridescence:de,iridescenceMap:K,iridescenceThicknessMap:_e,sheen:ue,sheenColorMap:Me,sheenRoughnessMap:Se,specularMap:Fe,specularColorMap:Re,specularIntensityMap:Ue,transmission:Ce,transmissionMap:$,thicknessMap:we,gradientMap:fe,opaque:M.transparent===!1&&M.blending===Ji&&M.alphaToCoverage===!1,alphaMap:ye,alphaTest:Pe,alphaHash:Te,combine:M.combine,mapUv:te&&v(M.map.channel),aoMapUv:R&&v(M.aoMap.channel),lightMapUv:z&&v(M.lightMap.channel),bumpMapUv:W&&v(M.bumpMap.channel),normalMapUv:J&&v(M.normalMap.channel),displacementMapUv:D&&v(M.displacementMap.channel),emissiveMapUv:F&&v(M.emissiveMap.channel),metalnessMapUv:se&&v(M.metalnessMap.channel),roughnessMapUv:N&&v(M.roughnessMap.channel),anisotropyMapUv:Le&&v(M.anisotropyMap.channel),clearcoatMapUv:Ie&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:We&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Se&&v(M.sheenRoughnessMap.channel),specularMapUv:Fe&&v(M.specularMap.channel),specularColorMapUv:Re&&v(M.specularColorMap.channel),specularIntensityMapUv:Ue&&v(M.specularIntensityMap.channel),transmissionMapUv:$&&v(M.transmissionMap.channel),thicknessMapUv:we&&v(M.thicknessMap.channel),alphaMapUv:ye&&v(M.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(J||T),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!X.attributes.uv&&(te||ye),fog:!!Z,useFog:M.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ae,skinning:j.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ge,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&U.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:te&&M.map.isVideoTexture===!0&&et.getTransfer(M.map.colorSpace)===ot,decodeVideoTextureEmissive:F&&M.emissiveMap.isVideoTexture===!0&&et.getTransfer(M.emissiveMap.colorSpace)===ot,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===An,flipSided:M.side===Ut,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:ke&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&M.extensions.multiDraw===!0||G)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return tt.vertexUv1s=u.has(1),tt.vertexUv2s=u.has(2),tt.vertexUv3s=u.has(3),u.clear(),tt}function p(M){const b=[];if(M.shaderID?b.push(M.shaderID):(b.push(M.customVertexShaderID),b.push(M.customFragmentShaderID)),M.defines!==void 0)for(const U in M.defines)b.push(U),b.push(M.defines[U]);return M.isRawShaderMaterial===!1&&(S(b,M),_(b,M),b.push(n.outputColorSpace)),b.push(M.customProgramCacheKey),b.join()}function S(M,b){M.push(b.precision),M.push(b.outputColorSpace),M.push(b.envMapMode),M.push(b.envMapCubeUVHeight),M.push(b.mapUv),M.push(b.alphaMapUv),M.push(b.lightMapUv),M.push(b.aoMapUv),M.push(b.bumpMapUv),M.push(b.normalMapUv),M.push(b.displacementMapUv),M.push(b.emissiveMapUv),M.push(b.metalnessMapUv),M.push(b.roughnessMapUv),M.push(b.anisotropyMapUv),M.push(b.clearcoatMapUv),M.push(b.clearcoatNormalMapUv),M.push(b.clearcoatRoughnessMapUv),M.push(b.iridescenceMapUv),M.push(b.iridescenceThicknessMapUv),M.push(b.sheenColorMapUv),M.push(b.sheenRoughnessMapUv),M.push(b.specularMapUv),M.push(b.specularColorMapUv),M.push(b.specularIntensityMapUv),M.push(b.transmissionMapUv),M.push(b.thicknessMapUv),M.push(b.combine),M.push(b.fogExp2),M.push(b.sizeAttenuation),M.push(b.morphTargetsCount),M.push(b.morphAttributeCount),M.push(b.numDirLights),M.push(b.numPointLights),M.push(b.numSpotLights),M.push(b.numSpotLightMaps),M.push(b.numHemiLights),M.push(b.numRectAreaLights),M.push(b.numDirLightShadows),M.push(b.numPointLightShadows),M.push(b.numSpotLightShadows),M.push(b.numSpotLightShadowsWithMaps),M.push(b.numLightProbes),M.push(b.shadowMapType),M.push(b.toneMapping),M.push(b.numClippingPlanes),M.push(b.numClipIntersection),M.push(b.depthPacking)}function _(M,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),M.push(o.mask)}function y(M){const b=x[M.type];let U;if(b){const B=dn[b];U=dp.clone(B.uniforms)}else U=M.uniforms;return U}function L(M,b){let U;for(let B=0,j=d.length;B<j;B++){const Z=d[B];if(Z.cacheKey===b){U=Z,++U.usedTimes;break}}return U===void 0&&(U=new wg(n,b,M,s),d.push(U)),U}function E(M){if(--M.usedTimes===0){const b=d.indexOf(M);d[b]=d[d.length-1],d.pop(),M.destroy()}}function A(M){c.remove(M)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:E,releaseShaderCache:A,programs:d,dispose:C}}function Rg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Lg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function n0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function i0(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,f,m,x,v,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:x,renderOrder:h.renderOrder,z:v,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function o(h,f,m,x,v,g){const p=a(h,f,m,x,v,g);m.transmission>0?i.push(p):m.transparent===!0?r.push(p):t.push(p)}function c(h,f,m,x,v,g){const p=a(h,f,m,x,v,g);m.transmission>0?i.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function u(h,f){t.length>1&&t.sort(h||Lg),i.length>1&&i.sort(f||n0),r.length>1&&r.sort(f||n0)}function d(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:d,sort:u}}function Pg(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new i0,n.set(i,[a])):r>=s.length?(a=new i0,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Ng(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new re,color:new st};break;case"SpotLight":t={position:new re,direction:new re,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new re,halfWidth:new re,halfHeight:new re};break}return n[e.id]=t,t}}}function Ig(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Fg=0;function Dg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Ug(n){const e=new Ng,t=Ig(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new re);const r=new re,s=new ht,a=new ht;function o(u){let d=0,h=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let m=0,x=0,v=0,g=0,p=0,S=0,_=0,y=0,L=0,E=0,A=0;u.sort(Dg);for(let M=0,b=u.length;M<b;M++){const U=u[M],B=U.color,j=U.intensity,Z=U.distance,X=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)d+=B.r*j,h+=B.g*j,f+=B.b*j;else if(U.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(U.sh.coefficients[q],j);A++}else if(U.isDirectionalLight){const q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const Q=U.shadow,I=t.get(U);I.shadowIntensity=Q.intensity,I.shadowBias=Q.bias,I.shadowNormalBias=Q.normalBias,I.shadowRadius=Q.radius,I.shadowMapSize=Q.mapSize,i.directionalShadow[m]=I,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=U.shadow.matrix,S++}i.directional[m]=q,m++}else if(U.isSpotLight){const q=e.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(B).multiplyScalar(j),q.distance=Z,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,i.spot[v]=q;const Q=U.shadow;if(U.map&&(i.spotLightMap[L]=U.map,L++,Q.updateMatrices(U),U.castShadow&&E++),i.spotLightMatrix[v]=Q.matrix,U.castShadow){const I=t.get(U);I.shadowIntensity=Q.intensity,I.shadowBias=Q.bias,I.shadowNormalBias=Q.normalBias,I.shadowRadius=Q.radius,I.shadowMapSize=Q.mapSize,i.spotShadow[v]=I,i.spotShadowMap[v]=X,y++}v++}else if(U.isRectAreaLight){const q=e.get(U);q.color.copy(B).multiplyScalar(j),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),i.rectArea[g]=q,g++}else if(U.isPointLight){const q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity),q.distance=U.distance,q.decay=U.decay,U.castShadow){const Q=U.shadow,I=t.get(U);I.shadowIntensity=Q.intensity,I.shadowBias=Q.bias,I.shadowNormalBias=Q.normalBias,I.shadowRadius=Q.radius,I.shadowMapSize=Q.mapSize,I.shadowCameraNear=Q.camera.near,I.shadowCameraFar=Q.camera.far,i.pointShadow[x]=I,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=U.shadow.matrix,_++}i.point[x]=q,x++}else if(U.isHemisphereLight){const q=e.get(U);q.skyColor.copy(U.color).multiplyScalar(j),q.groundColor.copy(U.groundColor).multiplyScalar(j),i.hemi[p]=q,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==m||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==S||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==L||C.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=S,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+L-E,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,C.directionalLength=m,C.pointLength=x,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=S,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=L,C.numLightProbes=A,i.version=Fg++)}function c(u,d){let h=0,f=0,m=0,x=0,v=0;const g=d.matrixWorldInverse;for(let p=0,S=u.length;p<S;p++){const _=u[p];if(_.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),h++}else if(_.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),m++}else if(_.isRectAreaLight){const y=i.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function r0(n){const e=new Ug(n),t=[],i=[];function r(d){u.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const u={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:u,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function kg(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new r0(n),e.set(r,[o])):s>=a.length?(o=new r0(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class Og extends na{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=N1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Bg extends na{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Hg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,zg=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function Vg(n,e,t){let i=new ku;const r=new be,s=new be,a=new dt,o=new Og({depthPacking:I1}),c=new Bg,u={},d=t.maxTextureSize,h={[Pn]:Ut,[Ut]:Pn,[An]:An},f=new jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:Hg,fragmentShader:zg}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const x=new Wt;x.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Tt(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hu;let p=this.type;this.render=function(E,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const M=n.getRenderTarget(),b=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Xn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const j=p!==wn&&this.type===wn,Z=p===wn&&this.type!==wn;for(let X=0,q=E.length;X<q;X++){const Q=E[X],I=Q.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const le=I.getFrameExtents();if(r.multiply(le),s.copy(I.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/le.x),r.x=s.x*le.x,I.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/le.y),r.y=s.y*le.y,I.mapSize.y=s.y)),I.map===null||j===!0||Z===!0){const ee=this.type!==wn?{minFilter:nn,magFilter:nn}:{};I.map!==null&&I.map.dispose(),I.map=new $n(r.x,r.y,ee),I.map.texture.name=Q.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();const xe=I.getViewportCount();for(let ee=0;ee<xe;ee++){const ge=I.getViewport(ee);a.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),B.viewport(a),I.updateMatrices(Q,ee),i=I.getFrustum(),y(A,C,I.camera,Q,this.type)}I.isPointLightShadow!==!0&&this.type===wn&&S(I,C),I.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,b,U)};function S(E,A){const C=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new $n(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,C,m,v,null)}function _(E,A,C,M){let b=null;const U=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(U!==void 0)b=U;else if(b=C.isPointLight===!0?c:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=b.uuid,j=A.uuid;let Z=u[B];Z===void 0&&(Z={},u[B]=Z);let X=Z[j];X===void 0&&(X=b.clone(),Z[j]=X,A.addEventListener("dispose",L)),b=X}if(b.visible=A.visible,b.wireframe=A.wireframe,M===wn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:h[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,C.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const B=n.properties.get(b);B.light=C}return b}function y(E,A,C,M,b){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===wn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const j=e.update(E),Z=E.material;if(Array.isArray(Z)){const X=j.groups;for(let q=0,Q=X.length;q<Q;q++){const I=X[q],le=Z[I.materialIndex];if(le&&le.visible){const xe=_(E,le,M,b);E.onBeforeShadow(n,E,A,C,j,xe,I),n.renderBufferDirect(C,null,j,xe,E,I),E.onAfterShadow(n,E,A,C,j,xe,I)}}}else if(Z.visible){const X=_(E,Z,M,b);E.onBeforeShadow(n,E,A,C,j,X,null),n.renderBufferDirect(C,null,j,X,E,null),E.onAfterShadow(n,E,A,C,j,X,null)}}const B=E.children;for(let j=0,Z=B.length;j<Z;j++)y(B[j],A,C,M,b)}function L(E){E.target.removeEventListener("dispose",L);for(const C in u){const M=u[C],b=E.target.uuid;b in M&&(M[b].dispose(),delete M[b])}}}const jg={[So]:bo,[wo]:Co,[Eo]:To,[tr]:Ao,[bo]:So,[Co]:wo,[To]:Eo,[Ao]:tr};function Gg(n,e){function t(){let $=!1;const we=new dt;let fe=null;const ye=new dt(0,0,0,0);return{setMask:function(Pe){fe!==Pe&&!$&&(n.colorMask(Pe,Pe,Pe,Pe),fe=Pe)},setLocked:function(Pe){$=Pe},setClear:function(Pe,Te,ke,Ve,tt){tt===!0&&(Pe*=Ve,Te*=Ve,ke*=Ve),we.set(Pe,Te,ke,Ve),ye.equals(we)===!1&&(n.clearColor(Pe,Te,ke,Ve),ye.copy(we))},reset:function(){$=!1,fe=null,ye.set(-1,0,0,0)}}}function i(){let $=!1,we=!1,fe=null,ye=null,Pe=null;return{setReversed:function(Te){if(we!==Te){const ke=e.get("EXT_clip_control");we?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const Ve=Pe;Pe=null,this.setClear(Ve)}we=Te},getReversed:function(){return we},setTest:function(Te){Te?P(n.DEPTH_TEST):ae(n.DEPTH_TEST)},setMask:function(Te){fe!==Te&&!$&&(n.depthMask(Te),fe=Te)},setFunc:function(Te){if(we&&(Te=jg[Te]),ye!==Te){switch(Te){case So:n.depthFunc(n.NEVER);break;case bo:n.depthFunc(n.ALWAYS);break;case wo:n.depthFunc(n.LESS);break;case tr:n.depthFunc(n.LEQUAL);break;case Eo:n.depthFunc(n.EQUAL);break;case Ao:n.depthFunc(n.GEQUAL);break;case Co:n.depthFunc(n.GREATER);break;case To:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=Te}},setLocked:function(Te){$=Te},setClear:function(Te){Pe!==Te&&(we&&(Te=1-Te),n.clearDepth(Te),Pe=Te)},reset:function(){$=!1,fe=null,ye=null,Pe=null,we=!1}}}function r(){let $=!1,we=null,fe=null,ye=null,Pe=null,Te=null,ke=null,Ve=null,tt=null;return{setTest:function(Ge){$||(Ge?P(n.STENCIL_TEST):ae(n.STENCIL_TEST))},setMask:function(Ge){we!==Ge&&!$&&(n.stencilMask(Ge),we=Ge)},setFunc:function(Ge,lt,Rt){(fe!==Ge||ye!==lt||Pe!==Rt)&&(n.stencilFunc(Ge,lt,Rt),fe=Ge,ye=lt,Pe=Rt)},setOp:function(Ge,lt,Rt){(Te!==Ge||ke!==lt||Ve!==Rt)&&(n.stencilOp(Ge,lt,Rt),Te=Ge,ke=lt,Ve=Rt)},setLocked:function(Ge){$=Ge},setClear:function(Ge){tt!==Ge&&(n.clearStencil(Ge),tt=Ge)},reset:function(){$=!1,we=null,fe=null,ye=null,Pe=null,Te=null,ke=null,Ve=null,tt=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,u=new WeakMap;let d={},h={},f=new WeakMap,m=[],x=null,v=!1,g=null,p=null,S=null,_=null,y=null,L=null,E=null,A=new st(0,0,0),C=0,M=!1,b=null,U=null,B=null,j=null,Z=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Q=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(I)[1]),q=Q>=1):I.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),q=Q>=2);let le=null,xe={};const ee=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),Ae=new dt().fromArray(ee),V=new dt().fromArray(ge);function H($,we,fe,ye){const Pe=new Uint8Array(4),Te=n.createTexture();n.bindTexture($,Te),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<fe;ke++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(we+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return Te}const k={};k[n.TEXTURE_2D]=H(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=H(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=H(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=H(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),P(n.DEPTH_TEST),a.setFunc(tr),W(!1),J(cc),P(n.CULL_FACE),R(Xn);function P($){d[$]!==!0&&(n.enable($),d[$]=!0)}function ae($){d[$]!==!1&&(n.disable($),d[$]=!1)}function ve($,we){return h[$]!==we?(n.bindFramebuffer($,we),h[$]=we,$===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=we),$===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=we),!0):!1}function G($,we){let fe=m,ye=!1;if($){fe=f.get(we),fe===void 0&&(fe=[],f.set(we,fe));const Pe=$.textures;if(fe.length!==Pe.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,ke=Pe.length;Te<ke;Te++)fe[Te]=n.COLOR_ATTACHMENT0+Te;fe.length=Pe.length,ye=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,ye=!0);ye&&n.drawBuffers(fe)}function te($){return x!==$?(n.useProgram($),x=$,!0):!1}const Y={[di]:n.FUNC_ADD,[s1]:n.FUNC_SUBTRACT,[a1]:n.FUNC_REVERSE_SUBTRACT};Y[o1]=n.MIN,Y[l1]=n.MAX;const ne={[c1]:n.ZERO,[u1]:n.ONE,[d1]:n.SRC_COLOR,[yo]:n.SRC_ALPHA,[x1]:n.SRC_ALPHA_SATURATE,[m1]:n.DST_COLOR,[f1]:n.DST_ALPHA,[h1]:n.ONE_MINUS_SRC_COLOR,[Mo]:n.ONE_MINUS_SRC_ALPHA,[g1]:n.ONE_MINUS_DST_COLOR,[p1]:n.ONE_MINUS_DST_ALPHA,[v1]:n.CONSTANT_COLOR,[_1]:n.ONE_MINUS_CONSTANT_COLOR,[y1]:n.CONSTANT_ALPHA,[M1]:n.ONE_MINUS_CONSTANT_ALPHA};function R($,we,fe,ye,Pe,Te,ke,Ve,tt,Ge){if($===Xn){v===!0&&(ae(n.BLEND),v=!1);return}if(v===!1&&(P(n.BLEND),v=!0),$!==r1){if($!==g||Ge!==M){if((p!==di||y!==di)&&(n.blendEquation(n.FUNC_ADD),p=di,y=di),Ge)switch($){case Ji:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFunc(n.ONE,n.ONE);break;case uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case Ji:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _o:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case uc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case dc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}S=null,_=null,L=null,E=null,A.set(0,0,0),C=0,g=$,M=Ge}return}Pe=Pe||we,Te=Te||fe,ke=ke||ye,(we!==p||Pe!==y)&&(n.blendEquationSeparate(Y[we],Y[Pe]),p=we,y=Pe),(fe!==S||ye!==_||Te!==L||ke!==E)&&(n.blendFuncSeparate(ne[fe],ne[ye],ne[Te],ne[ke]),S=fe,_=ye,L=Te,E=ke),(Ve.equals(A)===!1||tt!==C)&&(n.blendColor(Ve.r,Ve.g,Ve.b,tt),A.copy(Ve),C=tt),g=$,M=!1}function z($,we){$.side===An?ae(n.CULL_FACE):P(n.CULL_FACE);let fe=$.side===Ut;we&&(fe=!fe),W(fe),$.blending===Ji&&$.transparent===!1?R(Xn):R($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),s.setMask($.colorWrite);const ye=$.stencilWrite;o.setTest(ye),ye&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),F($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?P(n.SAMPLE_ALPHA_TO_COVERAGE):ae(n.SAMPLE_ALPHA_TO_COVERAGE)}function W($){b!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),b=$)}function J($){$!==t1?(P(n.CULL_FACE),$!==U&&($===cc?n.cullFace(n.BACK):$===n1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ae(n.CULL_FACE),U=$}function D($){$!==B&&(q&&n.lineWidth($),B=$)}function F($,we,fe){$?(P(n.POLYGON_OFFSET_FILL),(j!==we||Z!==fe)&&(n.polygonOffset(we,fe),j=we,Z=fe)):ae(n.POLYGON_OFFSET_FILL)}function se($){$?P(n.SCISSOR_TEST):ae(n.SCISSOR_TEST)}function N($){$===void 0&&($=n.TEXTURE0+X-1),le!==$&&(n.activeTexture($),le=$)}function T($,we,fe){fe===void 0&&(le===null?fe=n.TEXTURE0+X-1:fe=le);let ye=xe[fe];ye===void 0&&(ye={type:void 0,texture:void 0},xe[fe]=ye),(ye.type!==$||ye.texture!==we)&&(le!==fe&&(n.activeTexture(fe),le=fe),n.bindTexture($,we||k[$]),ye.type=$,ye.texture=we)}function ie(){const $=xe[le];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function he(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function de(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ue(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Le(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ie(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function We(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ee(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function K(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _e(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Me($){Ae.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Ae.copy($))}function Se($){V.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),V.copy($))}function Fe($,we){let fe=u.get(we);fe===void 0&&(fe=new WeakMap,u.set(we,fe));let ye=fe.get($);ye===void 0&&(ye=n.getUniformBlockIndex(we,$.name),fe.set($,ye))}function Re($,we){const ye=u.get(we).get($);c.get(we)!==ye&&(n.uniformBlockBinding(we,ye,$.__bindingPointIndex),c.set(we,ye))}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},le=null,xe={},h={},f=new WeakMap,m=[],x=null,v=!1,g=null,p=null,S=null,_=null,y=null,L=null,E=null,A=new st(0,0,0),C=0,M=!1,b=null,U=null,B=null,j=null,Z=null,Ae.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:P,disable:ae,bindFramebuffer:ve,drawBuffers:G,useProgram:te,setBlending:R,setMaterial:z,setFlipSided:W,setCullFace:J,setLineWidth:D,setPolygonOffset:F,setScissorTest:se,activeTexture:N,bindTexture:T,unbindTexture:ie,compressedTexImage2D:he,compressedTexImage3D:de,texImage2D:K,texImage3D:_e,updateUBOMapping:Fe,uniformBlockBinding:Re,texStorage2D:We,texStorage3D:Ee,texSubImage2D:ue,texSubImage3D:Ce,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ie,scissor:Me,viewport:Se,reset:Ue}}function s0(n,e,t,i){const r=Wg(i);switch(t){case vu:return n*e;case yu:return n*e;case Mu:return n*e*2;case Su:return n*e/r.components*r.byteLength;case Tl:return n*e/r.components*r.byteLength;case bu:return n*e*2/r.components*r.byteLength;case Rl:return n*e*2/r.components*r.byteLength;case _u:return n*e*3/r.components*r.byteLength;case tn:return n*e*4/r.components*r.byteLength;case Ll:return n*e*4/r.components*r.byteLength;case Is:case Fs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ds:case Us:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fo:case Uo:return Math.max(n,16)*Math.max(e,8)/4;case Io:case Do:return Math.max(n,8)*Math.max(e,8)/2;case ko:case Oo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ho:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case jo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Go:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case qo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case $o:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ko:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Qo:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case ks:case el:case tl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case wu:case nl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case il:case rl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wg(n){switch(n){case Nn:case mu:return{byteLength:1,components:1};case Br:case gu:case Zr:return{byteLength:2,components:1};case Al:case Cl:return{byteLength:2,components:4};case bi:case El:case Cn:return{byteLength:4,components:1};case xu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function qg(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new be,d=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(N,T){return m?new OffscreenCanvas(N,T):Zs("canvas")}function v(N,T,ie){let he=1;const de=se(N);if((de.width>ie||de.height>ie)&&(he=ie/Math.max(de.width,de.height)),he<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ue=Math.floor(he*de.width),Ce=Math.floor(he*de.height);h===void 0&&(h=x(ue,Ce));const Le=T?x(ue,Ce):h;return Le.width=ue,Le.height=Ce,Le.getContext("2d").drawImage(N,0,0,ue,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+ue+"x"+Ce+")."),Le}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),N;return N}function g(N){return N.generateMipmaps}function p(N){n.generateMipmap(N)}function S(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(N,T,ie,he,de=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ue=T;if(T===n.RED&&(ie===n.FLOAT&&(ue=n.R32F),ie===n.HALF_FLOAT&&(ue=n.R16F),ie===n.UNSIGNED_BYTE&&(ue=n.R8)),T===n.RED_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ue=n.R8UI),ie===n.UNSIGNED_SHORT&&(ue=n.R16UI),ie===n.UNSIGNED_INT&&(ue=n.R32UI),ie===n.BYTE&&(ue=n.R8I),ie===n.SHORT&&(ue=n.R16I),ie===n.INT&&(ue=n.R32I)),T===n.RG&&(ie===n.FLOAT&&(ue=n.RG32F),ie===n.HALF_FLOAT&&(ue=n.RG16F),ie===n.UNSIGNED_BYTE&&(ue=n.RG8)),T===n.RG_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ue=n.RG8UI),ie===n.UNSIGNED_SHORT&&(ue=n.RG16UI),ie===n.UNSIGNED_INT&&(ue=n.RG32UI),ie===n.BYTE&&(ue=n.RG8I),ie===n.SHORT&&(ue=n.RG16I),ie===n.INT&&(ue=n.RG32I)),T===n.RGB_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ue=n.RGB8UI),ie===n.UNSIGNED_SHORT&&(ue=n.RGB16UI),ie===n.UNSIGNED_INT&&(ue=n.RGB32UI),ie===n.BYTE&&(ue=n.RGB8I),ie===n.SHORT&&(ue=n.RGB16I),ie===n.INT&&(ue=n.RGB32I)),T===n.RGBA_INTEGER&&(ie===n.UNSIGNED_BYTE&&(ue=n.RGBA8UI),ie===n.UNSIGNED_SHORT&&(ue=n.RGBA16UI),ie===n.UNSIGNED_INT&&(ue=n.RGBA32UI),ie===n.BYTE&&(ue=n.RGBA8I),ie===n.SHORT&&(ue=n.RGBA16I),ie===n.INT&&(ue=n.RGBA32I)),T===n.RGB&&ie===n.UNSIGNED_INT_5_9_9_9_REV&&(ue=n.RGB9_E5),T===n.RGBA){const Ce=de?ta:et.getTransfer(he);ie===n.FLOAT&&(ue=n.RGBA32F),ie===n.HALF_FLOAT&&(ue=n.RGBA16F),ie===n.UNSIGNED_BYTE&&(ue=Ce===ot?n.SRGB8_ALPHA8:n.RGBA8),ie===n.UNSIGNED_SHORT_4_4_4_4&&(ue=n.RGBA4),ie===n.UNSIGNED_SHORT_5_5_5_1&&(ue=n.RGB5_A1)}return(ue===n.R16F||ue===n.R32F||ue===n.RG16F||ue===n.RG32F||ue===n.RGBA16F||ue===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ue}function y(N,T){let ie;return N?T===null||T===bi||T===rr?ie=n.DEPTH24_STENCIL8:T===Cn?ie=n.DEPTH32F_STENCIL8:T===Br&&(ie=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===bi||T===rr?ie=n.DEPTH_COMPONENT24:T===Cn?ie=n.DEPTH_COMPONENT32F:T===Br&&(ie=n.DEPTH_COMPONENT16),ie}function L(N,T){return g(N)===!0||N.isFramebufferTexture&&N.minFilter!==nn&&N.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function E(N){const T=N.target;T.removeEventListener("dispose",E),C(T),T.isVideoTexture&&d.delete(T)}function A(N){const T=N.target;T.removeEventListener("dispose",A),b(T)}function C(N){const T=i.get(N);if(T.__webglInit===void 0)return;const ie=N.source,he=f.get(ie);if(he){const de=he[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&M(N),Object.keys(he).length===0&&f.delete(ie)}i.remove(N)}function M(N){const T=i.get(N);n.deleteTexture(T.__webglTexture);const ie=N.source,he=f.get(ie);delete he[T.__cacheKey],a.memory.textures--}function b(N){const T=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let de=0;de<T.__webglFramebuffer[he].length;de++)n.deleteFramebuffer(T.__webglFramebuffer[he][de]);else n.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)n.deleteFramebuffer(T.__webglFramebuffer[he]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ie=N.textures;for(let he=0,de=ie.length;he<de;he++){const ue=i.get(ie[he]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(ie[he])}i.remove(N)}let U=0;function B(){U=0}function j(){const N=U;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),U+=1,N}function Z(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function X(N,T){const ie=i.get(N);if(N.isVideoTexture&&D(N),N.isRenderTargetTexture===!1&&N.version>0&&ie.__version!==N.version){const he=N.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(ie,N,T);return}}t.bindTexture(n.TEXTURE_2D,ie.__webglTexture,n.TEXTURE0+T)}function q(N,T){const ie=i.get(N);if(N.version>0&&ie.__version!==N.version){V(ie,N,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ie.__webglTexture,n.TEXTURE0+T)}function Q(N,T){const ie=i.get(N);if(N.version>0&&ie.__version!==N.version){V(ie,N,T);return}t.bindTexture(n.TEXTURE_3D,ie.__webglTexture,n.TEXTURE0+T)}function I(N,T){const ie=i.get(N);if(N.version>0&&ie.__version!==N.version){H(ie,N,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture,n.TEXTURE0+T)}const le={[Po]:n.REPEAT,[fi]:n.CLAMP_TO_EDGE,[No]:n.MIRRORED_REPEAT},xe={[nn]:n.NEAREST,[P1]:n.NEAREST_MIPMAP_NEAREST,[is]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[wa]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},ee={[U1]:n.NEVER,[V1]:n.ALWAYS,[k1]:n.LESS,[Eu]:n.LEQUAL,[O1]:n.EQUAL,[z1]:n.GEQUAL,[B1]:n.GREATER,[H1]:n.NOTEQUAL};function ge(N,T){if(T.type===Cn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===fn||T.magFilter===wa||T.magFilter===is||T.magFilter===pi||T.minFilter===fn||T.minFilter===wa||T.minFilter===is||T.minFilter===pi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,le[T.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,le[T.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,le[T.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,xe[T.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,xe[T.minFilter]),T.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===nn||T.minFilter!==is&&T.minFilter!==pi||T.type===Cn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(N,T){let ie=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",E));const he=T.source;let de=f.get(he);de===void 0&&(de={},f.set(he,de));const ue=Z(T);if(ue!==N.__cacheKey){de[ue]===void 0&&(de[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),de[ue].usedTimes++;const Ce=de[N.__cacheKey];Ce!==void 0&&(de[N.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(T)),N.__cacheKey=ue,N.__webglTexture=de[ue].texture}return ie}function V(N,T,ie){let he=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=n.TEXTURE_3D);const de=Ae(N,T),ue=T.source;t.bindTexture(he,N.__webglTexture,n.TEXTURE0+ie);const Ce=i.get(ue);if(ue.version!==Ce.__version||de===!0){t.activeTexture(n.TEXTURE0+ie);const Le=et.getPrimaries(et.workingColorSpace),Ie=T.colorSpace===qn?null:et.getPrimaries(T.colorSpace),We=T.colorSpace===qn||Le===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let Ee=v(T.image,!1,r.maxTextureSize);Ee=F(T,Ee);const K=s.convert(T.format,T.colorSpace),_e=s.convert(T.type);let Me=_(T.internalFormat,K,_e,T.colorSpace,T.isVideoTexture);ge(he,T);let Se;const Fe=T.mipmaps,Re=T.isVideoTexture!==!0,Ue=Ce.__version===void 0||de===!0,$=ue.dataReady,we=L(T,Ee);if(T.isDepthTexture)Me=y(T.format===sr,T.type),Ue&&(Re?t.texStorage2D(n.TEXTURE_2D,1,Me,Ee.width,Ee.height):t.texImage2D(n.TEXTURE_2D,0,Me,Ee.width,Ee.height,0,K,_e,null));else if(T.isDataTexture)if(Fe.length>0){Re&&Ue&&t.texStorage2D(n.TEXTURE_2D,we,Me,Fe[0].width,Fe[0].height);for(let fe=0,ye=Fe.length;fe<ye;fe++)Se=Fe[fe],Re?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,K,_e,Se.data):t.texImage2D(n.TEXTURE_2D,fe,Me,Se.width,Se.height,0,K,_e,Se.data);T.generateMipmaps=!1}else Re?(Ue&&t.texStorage2D(n.TEXTURE_2D,we,Me,Ee.width,Ee.height),$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee.width,Ee.height,K,_e,Ee.data)):t.texImage2D(n.TEXTURE_2D,0,Me,Ee.width,Ee.height,0,K,_e,Ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Re&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Me,Fe[0].width,Fe[0].height,Ee.depth);for(let fe=0,ye=Fe.length;fe<ye;fe++)if(Se=Fe[fe],T.format!==tn)if(K!==null)if(Re){if($)if(T.layerUpdates.size>0){const Pe=s0(Se.width,Se.height,T.format,T.type);for(const Te of T.layerUpdates){const ke=Se.data.subarray(Te*Pe/Se.data.BYTES_PER_ELEMENT,(Te+1)*Pe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Te,Se.width,Se.height,1,K,ke)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,Ee.depth,K,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Me,Se.width,Se.height,Ee.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,Ee.depth,K,_e,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Me,Se.width,Se.height,Ee.depth,0,K,_e,Se.data)}else{Re&&Ue&&t.texStorage2D(n.TEXTURE_2D,we,Me,Fe[0].width,Fe[0].height);for(let fe=0,ye=Fe.length;fe<ye;fe++)Se=Fe[fe],T.format!==tn?K!==null?Re?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,K,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Me,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,K,_e,Se.data):t.texImage2D(n.TEXTURE_2D,fe,Me,Se.width,Se.height,0,K,_e,Se.data)}else if(T.isDataArrayTexture)if(Re){if(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Me,Ee.width,Ee.height,Ee.depth),$)if(T.layerUpdates.size>0){const fe=s0(Ee.width,Ee.height,T.format,T.type);for(const ye of T.layerUpdates){const Pe=Ee.data.subarray(ye*fe/Ee.data.BYTES_PER_ELEMENT,(ye+1)*fe/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,Ee.width,Ee.height,1,K,_e,Pe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,K,_e,Ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,Ee.width,Ee.height,Ee.depth,0,K,_e,Ee.data);else if(T.isData3DTexture)Re?(Ue&&t.texStorage3D(n.TEXTURE_3D,we,Me,Ee.width,Ee.height,Ee.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,K,_e,Ee.data)):t.texImage3D(n.TEXTURE_3D,0,Me,Ee.width,Ee.height,Ee.depth,0,K,_e,Ee.data);else if(T.isFramebufferTexture){if(Ue)if(Re)t.texStorage2D(n.TEXTURE_2D,we,Me,Ee.width,Ee.height);else{let fe=Ee.width,ye=Ee.height;for(let Pe=0;Pe<we;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Me,fe,ye,0,K,_e,null),fe>>=1,ye>>=1}}else if(Fe.length>0){if(Re&&Ue){const fe=se(Fe[0]);t.texStorage2D(n.TEXTURE_2D,we,Me,fe.width,fe.height)}for(let fe=0,ye=Fe.length;fe<ye;fe++)Se=Fe[fe],Re?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,K,_e,Se):t.texImage2D(n.TEXTURE_2D,fe,Me,K,_e,Se);T.generateMipmaps=!1}else if(Re){if(Ue){const fe=se(Ee);t.texStorage2D(n.TEXTURE_2D,we,Me,fe.width,fe.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,K,_e,Ee)}else t.texImage2D(n.TEXTURE_2D,0,Me,K,_e,Ee);g(T)&&p(he),Ce.__version=ue.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function H(N,T,ie){if(T.image.length!==6)return;const he=Ae(N,T),de=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+ie);const ue=i.get(de);if(de.version!==ue.__version||he===!0){t.activeTexture(n.TEXTURE0+ie);const Ce=et.getPrimaries(et.workingColorSpace),Le=T.colorSpace===qn?null:et.getPrimaries(T.colorSpace),Ie=T.colorSpace===qn||Ce===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const We=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,K=[];for(let ye=0;ye<6;ye++)!We&&!Ee?K[ye]=v(T.image[ye],!0,r.maxCubemapSize):K[ye]=Ee?T.image[ye].image:T.image[ye],K[ye]=F(T,K[ye]);const _e=K[0],Me=s.convert(T.format,T.colorSpace),Se=s.convert(T.type),Fe=_(T.internalFormat,Me,Se,T.colorSpace),Re=T.isVideoTexture!==!0,Ue=ue.__version===void 0||he===!0,$=de.dataReady;let we=L(T,_e);ge(n.TEXTURE_CUBE_MAP,T);let fe;if(We){Re&&Ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Fe,_e.width,_e.height);for(let ye=0;ye<6;ye++){fe=K[ye].mipmaps;for(let Pe=0;Pe<fe.length;Pe++){const Te=fe[Pe];T.format!==tn?Me!==null?Re?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe,0,0,Te.width,Te.height,Me,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe,Fe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe,0,0,Te.width,Te.height,Me,Se,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe,Fe,Te.width,Te.height,0,Me,Se,Te.data)}}}else{if(fe=T.mipmaps,Re&&Ue){fe.length>0&&we++;const ye=se(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Fe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ee){Re?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,K[ye].width,K[ye].height,Me,Se,K[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Fe,K[ye].width,K[ye].height,0,Me,Se,K[ye].data);for(let Pe=0;Pe<fe.length;Pe++){const ke=fe[Pe].image[ye].image;Re?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe+1,0,0,ke.width,ke.height,Me,Se,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe+1,Fe,ke.width,ke.height,0,Me,Se,ke.data)}}else{Re?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Me,Se,K[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Fe,Me,Se,K[ye]);for(let Pe=0;Pe<fe.length;Pe++){const Te=fe[Pe];Re?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe+1,0,0,Me,Se,Te.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe+1,Fe,Me,Se,Te.image[ye])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),ue.__version=de.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function k(N,T,ie,he,de,ue){const Ce=s.convert(ie.format,ie.colorSpace),Le=s.convert(ie.type),Ie=_(ie.internalFormat,Ce,Le,ie.colorSpace),We=i.get(T),Ee=i.get(ie);if(Ee.__renderTarget=T,!We.__hasExternalTextures){const K=Math.max(1,T.width>>ue),_e=Math.max(1,T.height>>ue);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,ue,Ie,K,_e,T.depth,0,Ce,Le,null):t.texImage2D(de,ue,Ie,K,_e,0,Ce,Le,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),J(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,de,Ee.__webglTexture,0,W(T)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,de,Ee.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function P(N,T,ie){if(n.bindRenderbuffer(n.RENDERBUFFER,N),T.depthBuffer){const he=T.depthTexture,de=he&&he.isDepthTexture?he.type:null,ue=y(T.stencilBuffer,de),Ce=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=W(T);J(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,ue,T.width,T.height):ie?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,ue,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,ue,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,N)}else{const he=T.textures;for(let de=0;de<he.length;de++){const ue=he[de],Ce=s.convert(ue.format,ue.colorSpace),Le=s.convert(ue.type),Ie=_(ue.internalFormat,Ce,Le,ue.colorSpace),We=W(T);ie&&J(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ie,T.width,T.height):J(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,Ie,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ae(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=i.get(T.depthTexture);he.__renderTarget=T,(!he.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);const de=he.__webglTexture,ue=W(T);if(T.depthTexture.format===Qi)J(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(T.depthTexture.format===sr)J(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,ue):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ve(N){const T=i.get(N),ie=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const he=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){const de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",de)};he.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=he}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");ae(T.__webglFramebuffer,N)}else if(ie){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=n.createRenderbuffer(),P(T.__webglDepthbuffer[he],N,!1);else{const de=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,ue)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),P(T.__webglDepthbuffer,N,!1);else{const he=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function G(N,T,ie){const he=i.get(N);T!==void 0&&k(he.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ie!==void 0&&ve(N)}function te(N){const T=N.texture,ie=i.get(N),he=i.get(T);N.addEventListener("dispose",A);const de=N.textures,ue=N.isWebGLCubeRenderTarget===!0,Ce=de.length>1;if(Ce||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=T.version,a.memory.textures++),ue){ie.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer[Le]=[];for(let Ie=0;Ie<T.mipmaps.length;Ie++)ie.__webglFramebuffer[Le][Ie]=n.createFramebuffer()}else ie.__webglFramebuffer[Le]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Le=0;Le<T.mipmaps.length;Le++)ie.__webglFramebuffer[Le]=n.createFramebuffer()}else ie.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let Le=0,Ie=de.length;Le<Ie;Le++){const We=i.get(de[Le]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),a.memory.textures++)}if(N.samples>0&&J(N)===!1){ie.__webglMultisampledFramebuffer=n.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Le=0;Le<de.length;Le++){const Ie=de[Le];ie.__webglColorRenderbuffer[Le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ie.__webglColorRenderbuffer[Le]);const We=s.convert(Ie.format,Ie.colorSpace),Ee=s.convert(Ie.type),K=_(Ie.internalFormat,We,Ee,Ie.colorSpace,N.isXRRenderTarget===!0),_e=W(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,K,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,ie.__webglColorRenderbuffer[Le])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(ie.__webglDepthRenderbuffer=n.createRenderbuffer(),P(ie.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),ge(n.TEXTURE_CUBE_MAP,T);for(let Le=0;Le<6;Le++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)k(ie.__webglFramebuffer[Le][Ie],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ie);else k(ie.__webglFramebuffer[Le],N,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let Le=0,Ie=de.length;Le<Ie;Le++){const We=de[Le],Ee=i.get(We);t.bindTexture(n.TEXTURE_2D,Ee.__webglTexture),ge(n.TEXTURE_2D,We),k(ie.__webglFramebuffer,N,We,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,0),g(We)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Le=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Le=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Le,he.__webglTexture),ge(Le,T),T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)k(ie.__webglFramebuffer[Ie],N,T,n.COLOR_ATTACHMENT0,Le,Ie);else k(ie.__webglFramebuffer,N,T,n.COLOR_ATTACHMENT0,Le,0);g(T)&&p(Le),t.unbindTexture()}N.depthBuffer&&ve(N)}function Y(N){const T=N.textures;for(let ie=0,he=T.length;ie<he;ie++){const de=T[ie];if(g(de)){const ue=S(N),Ce=i.get(de).__webglTexture;t.bindTexture(ue,Ce),p(ue),t.unbindTexture()}}}const ne=[],R=[];function z(N){if(N.samples>0){if(J(N)===!1){const T=N.textures,ie=N.width,he=N.height;let de=n.COLOR_BUFFER_BIT;const ue=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(N),Le=T.length>1;if(Le)for(let Ie=0;Ie<T.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ie]);const We=i.get(T[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,We,0)}n.blitFramebuffer(0,0,ie,he,0,0,ie,he,de,n.NEAREST),c===!0&&(ne.length=0,R.length=0,ne.push(n.COLOR_ATTACHMENT0+Ie),N.depthBuffer&&N.resolveDepthBuffer===!1&&(ne.push(ue),R.push(ue),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,R)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Le)for(let Ie=0;Ie<T.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ie]);const We=i.get(T[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,We,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&c){const T=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function W(N){return Math.min(r.maxSamples,N.samples)}function J(N){const T=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function D(N){const T=a.render.frame;d.get(N)!==T&&(d.set(N,T),N.update())}function F(N,T){const ie=N.colorSpace,he=N.format,de=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||ie!==or&&ie!==qn&&(et.getTransfer(ie)===ot?(he!==tn||de!==Nn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),T}function se(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(u.width=N.naturalWidth||N.width,u.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(u.width=N.displayWidth,u.height=N.displayHeight):(u.width=N.width,u.height=N.height),u}this.allocateTextureUnit=j,this.resetTextureUnits=B,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=I,this.rebindTextures=G,this.setupRenderTarget=te,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=k,this.useMultisampledRTT=J}function Zg(n,e){function t(i,r=qn){let s;const a=et.getTransfer(r);if(i===Nn)return n.UNSIGNED_BYTE;if(i===Al)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===xu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mu)return n.BYTE;if(i===gu)return n.SHORT;if(i===Br)return n.UNSIGNED_SHORT;if(i===El)return n.INT;if(i===bi)return n.UNSIGNED_INT;if(i===Cn)return n.FLOAT;if(i===Zr)return n.HALF_FLOAT;if(i===vu)return n.ALPHA;if(i===_u)return n.RGB;if(i===tn)return n.RGBA;if(i===yu)return n.LUMINANCE;if(i===Mu)return n.LUMINANCE_ALPHA;if(i===Qi)return n.DEPTH_COMPONENT;if(i===sr)return n.DEPTH_STENCIL;if(i===Su)return n.RED;if(i===Tl)return n.RED_INTEGER;if(i===bu)return n.RG;if(i===Rl)return n.RG_INTEGER;if(i===Ll)return n.RGBA_INTEGER;if(i===Is||i===Fs||i===Ds||i===Us)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Is)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ds)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Us)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Is)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ds)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Us)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Io||i===Fo||i===Do||i===Uo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Io)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Do)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ko||i===Oo||i===Bo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===ko||i===Oo)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Bo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ho||i===zo||i===Vo||i===jo||i===Go||i===Wo||i===qo||i===Zo||i===Xo||i===Yo||i===$o||i===Ko||i===Jo||i===Qo)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ho)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===jo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Go)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===qo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Zo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Xo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===$o)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ko)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Jo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Qo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ks||i===el||i===tl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===ks)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===el)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===wu||i===nl||i===il||i===rl)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===ks)return s.COMPRESSED_RED_RGTC1_EXT;if(i===nl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===il)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===rl)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===rr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class Xg extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Zn extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yg={type:"move"};class Qa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(u,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const d=u.joints["index-finger-tip"],h=u.joints["thumb-tip"],f=d.position.distanceTo(h.position),m=.02,x=.005;u.inputState.pinching&&f>m+x?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&f<=m-x&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),u!==null&&(u.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const $g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Jg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new It,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new jt({vertexShader:$g,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new dr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Qg extends lr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,u=null,d=null,h=null,f=null,m=null,x=null;const v=new Jg,g=t.getContextAttributes();let p=null,S=null;const _=[],y=[],L=new be;let E=null;const A=new zt;A.viewport=new dt;const C=new zt;C.viewport=new dt;const M=[A,C],b=new Xg;let U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let H=_[V];return H===void 0&&(H=new Qa,_[V]=H),H.getTargetRaySpace()},this.getControllerGrip=function(V){let H=_[V];return H===void 0&&(H=new Qa,_[V]=H),H.getGripSpace()},this.getHand=function(V){let H=_[V];return H===void 0&&(H=new Qa,_[V]=H),H.getHandSpace()};function j(V){const H=y.indexOf(V.inputSource);if(H===-1)return;const k=_[H];k!==void 0&&(k.update(V.inputSource,V.frame,u||a),k.dispatchEvent({type:V.type,data:V.inputSource}))}function Z(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",Z),r.removeEventListener("inputsourceschange",X);for(let V=0;V<_.length;V++){const H=y[V];H!==null&&(y[V]=null,_[V].disconnect(H))}U=null,B=null,v.reset(),e.setRenderTarget(p),m=null,f=null,h=null,r=null,S=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||a},this.setReferenceSpace=function(V){u=V},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",Z),r.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){const H={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,H),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new $n(m.framebufferWidth,m.framebufferHeight,{format:tn,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let H=null,k=null,P=null;g.depth&&(P=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,H=g.stencil?sr:Qi,k=g.stencil?rr:bi);const ae={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(ae),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new $n(f.textureWidth,f.textureHeight,{format:tn,type:Nn,depthTexture:new Bu(f.textureWidth,f.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,H),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),u=null,a=await r.requestReferenceSpace(o),Ae.setContext(r),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(V){for(let H=0;H<V.removed.length;H++){const k=V.removed[H],P=y.indexOf(k);P>=0&&(y[P]=null,_[P].disconnect(k))}for(let H=0;H<V.added.length;H++){const k=V.added[H];let P=y.indexOf(k);if(P===-1){for(let ve=0;ve<_.length;ve++)if(ve>=y.length){y.push(k),P=ve;break}else if(y[ve]===null){y[ve]=k,P=ve;break}if(P===-1)break}const ae=_[P];ae&&ae.connect(k)}}const q=new re,Q=new re;function I(V,H,k){q.setFromMatrixPosition(H.matrixWorld),Q.setFromMatrixPosition(k.matrixWorld);const P=q.distanceTo(Q),ae=H.projectionMatrix.elements,ve=k.projectionMatrix.elements,G=ae[14]/(ae[10]-1),te=ae[14]/(ae[10]+1),Y=(ae[9]+1)/ae[5],ne=(ae[9]-1)/ae[5],R=(ae[8]-1)/ae[0],z=(ve[8]+1)/ve[0],W=G*R,J=G*z,D=P/(-R+z),F=D*-R;if(H.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(F),V.translateZ(D),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),ae[10]===-1)V.projectionMatrix.copy(H.projectionMatrix),V.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{const se=G+D,N=te+D,T=W-F,ie=J+(P-F),he=Y*te/N*se,de=ne*te/N*se;V.projectionMatrix.makePerspective(T,ie,he,de,se,N),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function le(V,H){H===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(H.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let H=V.near,k=V.far;v.texture!==null&&(v.depthNear>0&&(H=v.depthNear),v.depthFar>0&&(k=v.depthFar)),b.near=C.near=A.near=H,b.far=C.far=A.far=k,(U!==b.near||B!==b.far)&&(r.updateRenderState({depthNear:b.near,depthFar:b.far}),U=b.near,B=b.far),A.layers.mask=V.layers.mask|2,C.layers.mask=V.layers.mask|4,b.layers.mask=A.layers.mask|C.layers.mask;const P=V.parent,ae=b.cameras;le(b,P);for(let ve=0;ve<ae.length;ve++)le(ae[ve],P);ae.length===2?I(b,A,C):b.projectionMatrix.copy(A.projectionMatrix),xe(V,b,P)};function xe(V,H,k){k===null?V.matrix.copy(H.matrixWorld):(V.matrix.copy(k.matrixWorld),V.matrix.invert(),V.matrix.multiply(H.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(H.projectionMatrix),V.projectionMatrixInverse.copy(H.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=sl*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(V){c=V,f!==null&&(f.fixedFoveation=V),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(b)};let ee=null;function ge(V,H){if(d=H.getViewerPose(u||a),x=H,d!==null){const k=d.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let P=!1;k.length!==b.cameras.length&&(b.cameras.length=0,P=!0);for(let ve=0;ve<k.length;ve++){const G=k[ve];let te=null;if(m!==null)te=m.getViewport(G);else{const ne=h.getViewSubImage(f,G);te=ne.viewport,ve===0&&(e.setRenderTargetTextures(S,ne.colorTexture,f.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(S))}let Y=M[ve];Y===void 0&&(Y=new zt,Y.layers.enable(ve),Y.viewport=new dt,M[ve]=Y),Y.matrix.fromArray(G.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(G.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(te.x,te.y,te.width,te.height),ve===0&&(b.matrix.copy(Y.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),P===!0&&b.cameras.push(Y)}const ae=r.enabledFeatures;if(ae&&ae.includes("depth-sensing")){const ve=h.getDepthInformation(k[0]);ve&&ve.isValid&&ve.texture&&v.init(e,ve,r.renderState)}}for(let k=0;k<_.length;k++){const P=y[k],ae=_[k];P!==null&&ae!==void 0&&ae.update(P,H,u||a)}ee&&ee(V,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),x=null}const Ae=new Ou;Ae.setAnimationLoop(ge),this.setAnimationLoop=function(V){ee=V},this.dispose=function(){}}}const ii=new In,e4=new ht;function t4(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Fu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,S,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),d(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),x(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,S,_):p.isSpriteMaterial?u(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ut&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ut&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const S=e.get(p),_=S.envMap,y=S.envMapRotation;_&&(g.envMap.value=_,ii.copy(y),ii.x*=-1,ii.y*=-1,ii.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ii.y*=-1,ii.z*=-1),g.envMapRotation.value.setFromMatrix4(e4.makeRotationFromEuler(ii)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,S,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*S,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,S){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ut&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=S.texture,g.transmissionSamplerSize.value.set(S.width,S.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const S=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(S.matrixWorld),g.nearDistance.value=S.shadow.camera.near,g.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function n4(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(S,_){const y=_.program;i.uniformBlockBinding(S,y)}function u(S,_){let y=r[S.id];y===void 0&&(x(S),y=d(S),r[S.id]=y,S.addEventListener("dispose",g));const L=_.program;i.updateUBOMapping(S,L);const E=e.render.frame;s[S.id]!==E&&(f(S),s[S.id]=E)}function d(S){const _=h();S.__bindingPointIndex=_;const y=n.createBuffer(),L=S.__size,E=S.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,L,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function h(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){const _=r[S.id],y=S.uniforms,L=S.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,A=y.length;E<A;E++){const C=Array.isArray(y[E])?y[E]:[y[E]];for(let M=0,b=C.length;M<b;M++){const U=C[M];if(m(U,E,M,L)===!0){const B=U.__offset,j=Array.isArray(U.value)?U.value:[U.value];let Z=0;for(let X=0;X<j.length;X++){const q=j[X],Q=v(q);typeof q=="number"||typeof q=="boolean"?(U.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,B+Z,U.__data)):q.isMatrix3?(U.__data[0]=q.elements[0],U.__data[1]=q.elements[1],U.__data[2]=q.elements[2],U.__data[3]=0,U.__data[4]=q.elements[3],U.__data[5]=q.elements[4],U.__data[6]=q.elements[5],U.__data[7]=0,U.__data[8]=q.elements[6],U.__data[9]=q.elements[7],U.__data[10]=q.elements[8],U.__data[11]=0):(q.toArray(U.__data,Z),Z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,U.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(S,_,y,L){const E=S.value,A=_+"_"+y;if(L[A]===void 0)return typeof E=="number"||typeof E=="boolean"?L[A]=E:L[A]=E.clone(),!0;{const C=L[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return L[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function x(S){const _=S.uniforms;let y=0;const L=16;for(let A=0,C=_.length;A<C;A++){const M=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,U=M.length;b<U;b++){const B=M[b],j=Array.isArray(B.value)?B.value:[B.value];for(let Z=0,X=j.length;Z<X;Z++){const q=j[Z],Q=v(q),I=y%L,le=I%Q.boundary,xe=I+le;y+=le,xe!==0&&L-xe<Q.storage&&(y+=L-xe),B.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=Q.storage}}}const E=y%L;return E>0&&(y+=L-E),S.__size=y,S.__cache={},this}function v(S){const _={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(_.boundary=4,_.storage=4):S.isVector2?(_.boundary=8,_.storage=8):S.isVector3||S.isColor?(_.boundary=16,_.storage=12):S.isVector4?(_.boundary=16,_.storage=16):S.isMatrix3?(_.boundary=48,_.storage=48):S.isMatrix4?(_.boundary=64,_.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),_}function g(S){const _=S.target;_.removeEventListener("dispose",g);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const S in r)n.deleteBuffer(r[S]);a=[],r={},s={}}return{bind:c,update:u,dispose:p}}class Il{constructor(e={}){const{canvas:t=G1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:u=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const x=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const S=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ht,this.toneMapping=Yn,this.toneMappingExposure=1;const y=this;let L=!1,E=0,A=0,C=null,M=-1,b=null;const U=new dt,B=new dt;let j=null;const Z=new st(0);let X=0,q=t.width,Q=t.height,I=1,le=null,xe=null;const ee=new dt(0,0,q,Q),ge=new dt(0,0,q,Q);let Ae=!1;const V=new ku;let H=!1,k=!1;const P=new ht,ae=new ht,ve=new re,G=new dt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function ne(){return C===null?I:1}let R=i;function z(O,ce){return t.getContext(O,ce)}try{const O={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${wl}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),R===null){const ce="webgl2";if(R=z(ce,O),R===null)throw z(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let W,J,D,F,se,N,T,ie,he,de,ue,Ce,Le,Ie,We,Ee,K,_e,Me,Se,Fe,Re,Ue,$;function we(){W=new l3(R),W.init(),Re=new Zg(R,W),J=new n3(R,W,e,Re),D=new Gg(R,W),J.reverseDepthBuffer&&f&&D.buffers.depth.setReversed(!0),F=new d3(R),se=new Rg,N=new qg(R,W,D,se,J,Re,F),T=new r3(y),ie=new o3(y),he=new vp(R),Ue=new e3(R,he),de=new c3(R,he,F,Ue),ue=new f3(R,de,he,F),Me=new h3(R,J,N),Ee=new i3(se),Ce=new Tg(y,T,ie,W,J,Ue,Ee),Le=new t4(y,se),Ie=new Pg,We=new kg(W),_e=new Qm(y,T,ie,D,ue,m,c),K=new Vg(y,ue,J),$=new n4(R,F,J,D),Se=new t3(R,W,F),Fe=new u3(R,W,F),F.programs=Ce.programs,y.capabilities=J,y.extensions=W,y.properties=se,y.renderLists=Ie,y.shadowMap=K,y.state=D,y.info=F}we();const fe=new Qg(y,R);this.xr=fe,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const O=W.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=W.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(O){O!==void 0&&(I=O,this.setSize(q,Q,!1))},this.getSize=function(O){return O.set(q,Q)},this.setSize=function(O,ce,me=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=O,Q=ce,t.width=Math.floor(O*I),t.height=Math.floor(ce*I),me===!0&&(t.style.width=O+"px",t.style.height=ce+"px"),this.setViewport(0,0,O,ce)},this.getDrawingBufferSize=function(O){return O.set(q*I,Q*I).floor()},this.setDrawingBufferSize=function(O,ce,me){q=O,Q=ce,I=me,t.width=Math.floor(O*me),t.height=Math.floor(ce*me),this.setViewport(0,0,O,ce)},this.getCurrentViewport=function(O){return O.copy(U)},this.getViewport=function(O){return O.copy(ee)},this.setViewport=function(O,ce,me,pe){O.isVector4?ee.set(O.x,O.y,O.z,O.w):ee.set(O,ce,me,pe),D.viewport(U.copy(ee).multiplyScalar(I).round())},this.getScissor=function(O){return O.copy(ge)},this.setScissor=function(O,ce,me,pe){O.isVector4?ge.set(O.x,O.y,O.z,O.w):ge.set(O,ce,me,pe),D.scissor(B.copy(ge).multiplyScalar(I).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(O){D.setScissorTest(Ae=O)},this.setOpaqueSort=function(O){le=O},this.setTransparentSort=function(O){xe=O},this.getClearColor=function(O){return O.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(O=!0,ce=!0,me=!0){let pe=0;if(O){let oe=!1;if(C!==null){const Ne=C.texture.format;oe=Ne===Ll||Ne===Rl||Ne===Tl}if(oe){const Ne=C.texture.type,Oe=Ne===Nn||Ne===bi||Ne===Br||Ne===rr||Ne===Al||Ne===Cl,Be=_e.getClearColor(),ze=_e.getClearAlpha(),Ze=Be.r,Xe=Be.g,je=Be.b;Oe?(x[0]=Ze,x[1]=Xe,x[2]=je,x[3]=ze,R.clearBufferuiv(R.COLOR,0,x)):(v[0]=Ze,v[1]=Xe,v[2]=je,v[3]=ze,R.clearBufferiv(R.COLOR,0,v))}else pe|=R.COLOR_BUFFER_BIT}ce&&(pe|=R.DEPTH_BUFFER_BIT),me&&(pe|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),R.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ie.dispose(),We.dispose(),se.dispose(),T.dispose(),ie.dispose(),ue.dispose(),Ue.dispose(),$.dispose(),Ce.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",sn),fe.removeEventListener("sessionend",an),kt.stop()};function ye(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const O=F.autoReset,ce=K.enabled,me=K.autoUpdate,pe=K.needsUpdate,oe=K.type;we(),F.autoReset=O,K.enabled=ce,K.autoUpdate=me,K.needsUpdate=pe,K.type=oe}function Te(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function ke(O){const ce=O.target;ce.removeEventListener("dispose",ke),Ve(ce)}function Ve(O){tt(O),se.remove(O)}function tt(O){const ce=se.get(O).programs;ce!==void 0&&(ce.forEach(function(me){Ce.releaseProgram(me)}),O.isShaderMaterial&&Ce.releaseShaderCache(O))}this.renderBufferDirect=function(O,ce,me,pe,oe,Ne){ce===null&&(ce=te);const Oe=oe.isMesh&&oe.matrixWorld.determinant()<0,Be=$r(O,ce,me,pe,oe);D.setMaterial(pe,Oe);let ze=me.index,Ze=1;if(pe.wireframe===!0){if(ze=de.getWireframeAttribute(me),ze===void 0)return;Ze=2}const Xe=me.drawRange,je=me.attributes.position;let Ke=Xe.start*Ze,nt=(Xe.start+Xe.count)*Ze;Ne!==null&&(Ke=Math.max(Ke,Ne.start*Ze),nt=Math.min(nt,(Ne.start+Ne.count)*Ze)),ze!==null?(Ke=Math.max(Ke,0),nt=Math.min(nt,ze.count)):je!=null&&(Ke=Math.max(Ke,0),nt=Math.min(nt,je.count));const it=nt-Ke;if(it<0||it===1/0)return;Ue.setup(oe,pe,Be,me,ze);let yt,Ye=Se;if(ze!==null&&(yt=he.get(ze),Ye=Fe,Ye.setIndex(yt)),oe.isMesh)pe.wireframe===!0?(D.setLineWidth(pe.wireframeLinewidth*ne()),Ye.setMode(R.LINES)):Ye.setMode(R.TRIANGLES);else if(oe.isLine){let He=pe.linewidth;He===void 0&&(He=1),D.setLineWidth(He*ne()),oe.isLineSegments?Ye.setMode(R.LINES):oe.isLineLoop?Ye.setMode(R.LINE_LOOP):Ye.setMode(R.LINE_STRIP)}else oe.isPoints?Ye.setMode(R.POINTS):oe.isSprite&&Ye.setMode(R.TRIANGLES);if(oe.isBatchedMesh)if(oe._multiDrawInstances!==null)Ye.renderMultiDrawInstances(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount,oe._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))Ye.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const He=oe._multiDrawStarts,bt=oe._multiDrawCounts,Je=oe._multiDrawCount,wt=ze?he.get(ze).bytesPerElement:1,kn=se.get(pe).currentProgram.getUniforms();for(let Et=0;Et<Je;Et++)kn.setValue(R,"_gl_DrawID",Et),Ye.render(He[Et]/wt,bt[Et])}else if(oe.isInstancedMesh)Ye.renderInstances(Ke,it,oe.count);else if(me.isInstancedBufferGeometry){const He=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,bt=Math.min(me.instanceCount,He);Ye.renderInstances(Ke,it,bt)}else Ye.render(Ke,it)};function Ge(O,ce,me){O.transparent===!0&&O.side===An&&O.forceSinglePass===!1?(O.side=Ut,O.needsUpdate=!0,ln(O,ce,me),O.side=Pn,O.needsUpdate=!0,ln(O,ce,me),O.side=An):ln(O,ce,me)}this.compile=function(O,ce,me=null){me===null&&(me=O),p=We.get(me),p.init(ce),_.push(p),me.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ce.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),O!==me&&O.traverseVisible(function(oe){oe.isLight&&oe.layers.test(ce.layers)&&(p.pushLight(oe),oe.castShadow&&p.pushShadow(oe))}),p.setupLights();const pe=new Set;return O.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Ne=oe.material;if(Ne)if(Array.isArray(Ne))for(let Oe=0;Oe<Ne.length;Oe++){const Be=Ne[Oe];Ge(Be,me,oe),pe.add(Be)}else Ge(Ne,me,oe),pe.add(Ne)}),_.pop(),p=null,pe},this.compileAsync=function(O,ce,me=null){const pe=this.compile(O,ce,me);return new Promise(oe=>{function Ne(){if(pe.forEach(function(Oe){se.get(Oe).currentProgram.isReady()&&pe.delete(Oe)}),pe.size===0){oe(O);return}setTimeout(Ne,10)}W.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let lt=null;function Rt(O){lt&&lt(O)}function sn(){kt.stop()}function an(){kt.start()}const kt=new Ou;kt.setAnimationLoop(Rt),typeof self<"u"&&kt.setContext(self),this.setAnimationLoop=function(O){lt=O,fe.setAnimationLoop(O),O===null?kt.stop():kt.start()},fe.addEventListener("sessionstart",sn),fe.addEventListener("sessionend",an),this.render=function(O,ce){if(ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(ce),ce=fe.getCamera()),O.isScene===!0&&O.onBeforeRender(y,O,ce,C),p=We.get(O,_.length),p.init(ce),_.push(p),ae.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),V.setFromProjectionMatrix(ae),k=this.localClippingEnabled,H=Ee.init(this.clippingPlanes,k),g=Ie.get(O,S.length),g.init(),S.push(g),fe.enabled===!0&&fe.isPresenting===!0){const Ne=y.xr.getDepthSensingMesh();Ne!==null&&rt(Ne,ce,-1/0,y.sortObjects)}rt(O,ce,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(le,xe),Y=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Y&&_e.addToRenderList(g,O),this.info.render.frame++,H===!0&&Ee.beginShadows();const me=p.state.shadowsArray;K.render(me,O,ce),H===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const pe=g.opaque,oe=g.transmissive;if(p.setupLights(),ce.isArrayCamera){const Ne=ce.cameras;if(oe.length>0)for(let Oe=0,Be=Ne.length;Oe<Be;Oe++){const ze=Ne[Oe];Un(pe,oe,O,ze)}Y&&_e.render(O);for(let Oe=0,Be=Ne.length;Oe<Be;Oe++){const ze=Ne[Oe];Dn(g,O,ze,ze.viewport)}}else oe.length>0&&Un(pe,oe,O,ce),Y&&_e.render(O),Dn(g,O,ce);C!==null&&(N.updateMultisampleRenderTarget(C),N.updateRenderTargetMipmap(C)),O.isScene===!0&&O.onAfterRender(y,O,ce),Ue.resetDefaultState(),M=-1,b=null,_.pop(),_.length>0?(p=_[_.length-1],H===!0&&Ee.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,S.pop(),S.length>0?g=S[S.length-1]:g=null};function rt(O,ce,me,pe){if(O.visible===!1)return;if(O.layers.test(ce.layers)){if(O.isGroup)me=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ce);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||V.intersectsSprite(O)){pe&&G.setFromMatrixPosition(O.matrixWorld).applyMatrix4(ae);const Oe=ue.update(O),Be=O.material;Be.visible&&g.push(O,Oe,Be,me,G.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||V.intersectsObject(O))){const Oe=ue.update(O),Be=O.material;if(pe&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),G.copy(O.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),G.copy(Oe.boundingSphere.center)),G.applyMatrix4(O.matrixWorld).applyMatrix4(ae)),Array.isArray(Be)){const ze=Oe.groups;for(let Ze=0,Xe=ze.length;Ze<Xe;Ze++){const je=ze[Ze],Ke=Be[je.materialIndex];Ke&&Ke.visible&&g.push(O,Oe,Ke,me,G.z,je)}}else Be.visible&&g.push(O,Oe,Be,me,G.z,null)}}const Ne=O.children;for(let Oe=0,Be=Ne.length;Oe<Be;Oe++)rt(Ne[Oe],ce,me,pe)}function Dn(O,ce,me,pe){const oe=O.opaque,Ne=O.transmissive,Oe=O.transparent;p.setupLightsView(me),H===!0&&Ee.setGlobalState(y.clippingPlanes,me),pe&&D.viewport(U.copy(pe)),oe.length>0&&on(oe,ce,me),Ne.length>0&&on(Ne,ce,me),Oe.length>0&&on(Oe,ce,me),D.buffers.depth.setTest(!0),D.buffers.depth.setMask(!0),D.buffers.color.setMask(!0),D.setPolygonOffset(!1)}function Un(O,ce,me,pe){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[pe.id]===void 0&&(p.state.transmissionRenderTarget[pe.id]=new $n(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?Zr:Nn,minFilter:pi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const Ne=p.state.transmissionRenderTarget[pe.id],Oe=pe.viewport||U;Ne.setSize(Oe.z,Oe.w);const Be=y.getRenderTarget();y.setRenderTarget(Ne),y.getClearColor(Z),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Y&&_e.render(me);const ze=y.toneMapping;y.toneMapping=Yn;const Ze=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),p.setupLightsView(pe),H===!0&&Ee.setGlobalState(y.clippingPlanes,pe),on(O,me,pe),N.updateMultisampleRenderTarget(Ne),N.updateRenderTargetMipmap(Ne),W.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let je=0,Ke=ce.length;je<Ke;je++){const nt=ce[je],it=nt.object,yt=nt.geometry,Ye=nt.material,He=nt.group;if(Ye.side===An&&it.layers.test(pe.layers)){const bt=Ye.side;Ye.side=Ut,Ye.needsUpdate=!0,mr(it,me,pe,yt,Ye,He),Ye.side=bt,Ye.needsUpdate=!0,Xe=!0}}Xe===!0&&(N.updateMultisampleRenderTarget(Ne),N.updateRenderTargetMipmap(Ne))}y.setRenderTarget(Be),y.setClearColor(Z,X),Ze!==void 0&&(pe.viewport=Ze),y.toneMapping=ze}function on(O,ce,me){const pe=ce.isScene===!0?ce.overrideMaterial:null;for(let oe=0,Ne=O.length;oe<Ne;oe++){const Oe=O[oe],Be=Oe.object,ze=Oe.geometry,Ze=pe===null?Oe.material:pe,Xe=Oe.group;Be.layers.test(me.layers)&&mr(Be,ce,me,ze,Ze,Xe)}}function mr(O,ce,me,pe,oe,Ne){O.onBeforeRender(y,ce,me,pe,oe,Ne),O.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),oe.onBeforeRender(y,ce,me,pe,O,Ne),oe.transparent===!0&&oe.side===An&&oe.forceSinglePass===!1?(oe.side=Ut,oe.needsUpdate=!0,y.renderBufferDirect(me,ce,pe,oe,O,Ne),oe.side=Pn,oe.needsUpdate=!0,y.renderBufferDirect(me,ce,pe,oe,O,Ne),oe.side=An):y.renderBufferDirect(me,ce,pe,oe,O,Ne),O.onAfterRender(y,ce,me,pe,oe,Ne)}function ln(O,ce,me){ce.isScene!==!0&&(ce=te);const pe=se.get(O),oe=p.state.lights,Ne=p.state.shadowsArray,Oe=oe.state.version,Be=Ce.getParameters(O,oe.state,Ne,ce,me),ze=Ce.getProgramCacheKey(Be);let Ze=pe.programs;pe.environment=O.isMeshStandardMaterial?ce.environment:null,pe.fog=ce.fog,pe.envMap=(O.isMeshStandardMaterial?ie:T).get(O.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&O.envMap===null?ce.environmentRotation:O.envMapRotation,Ze===void 0&&(O.addEventListener("dispose",ke),Ze=new Map,pe.programs=Ze);let Xe=Ze.get(ze);if(Xe!==void 0){if(pe.currentProgram===Xe&&pe.lightsStateVersion===Oe)return _t(O,Be),Xe}else Be.uniforms=Ce.getUniforms(O),O.onBeforeCompile(Be,y),Xe=Ce.acquireProgram(Be,ze),Ze.set(ze,Xe),pe.uniforms=Be.uniforms;const je=pe.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(je.clippingPlanes=Ee.uniform),_t(O,Be),pe.needsLights=Jr(O),pe.lightsStateVersion=Oe,pe.needsLights&&(je.ambientLightColor.value=oe.state.ambient,je.lightProbe.value=oe.state.probe,je.directionalLights.value=oe.state.directional,je.directionalLightShadows.value=oe.state.directionalShadow,je.spotLights.value=oe.state.spot,je.spotLightShadows.value=oe.state.spotShadow,je.rectAreaLights.value=oe.state.rectArea,je.ltc_1.value=oe.state.rectAreaLTC1,je.ltc_2.value=oe.state.rectAreaLTC2,je.pointLights.value=oe.state.point,je.pointLightShadows.value=oe.state.pointShadow,je.hemisphereLights.value=oe.state.hemi,je.directionalShadowMap.value=oe.state.directionalShadowMap,je.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,je.spotShadowMap.value=oe.state.spotShadowMap,je.spotLightMatrix.value=oe.state.spotLightMatrix,je.spotLightMap.value=oe.state.spotLightMap,je.pointShadowMap.value=oe.state.pointShadowMap,je.pointShadowMatrix.value=oe.state.pointShadowMatrix),pe.currentProgram=Xe,pe.uniformsList=null,Xe}function Ei(O){if(O.uniformsList===null){const ce=O.currentProgram.getUniforms();O.uniformsList=Os.seqWithValue(ce.seq,O.uniforms)}return O.uniformsList}function _t(O,ce){const me=se.get(O);me.outputColorSpace=ce.outputColorSpace,me.batching=ce.batching,me.batchingColor=ce.batchingColor,me.instancing=ce.instancing,me.instancingColor=ce.instancingColor,me.instancingMorph=ce.instancingMorph,me.skinning=ce.skinning,me.morphTargets=ce.morphTargets,me.morphNormals=ce.morphNormals,me.morphColors=ce.morphColors,me.morphTargetsCount=ce.morphTargetsCount,me.numClippingPlanes=ce.numClippingPlanes,me.numIntersection=ce.numClipIntersection,me.vertexAlphas=ce.vertexAlphas,me.vertexTangents=ce.vertexTangents,me.toneMapping=ce.toneMapping}function $r(O,ce,me,pe,oe){ce.isScene!==!0&&(ce=te),N.resetTextureUnits();const Ne=ce.fog,Oe=pe.isMeshStandardMaterial?ce.environment:null,Be=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:or,ze=(pe.isMeshStandardMaterial?ie:T).get(pe.envMap||Oe),Ze=pe.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,Xe=!!me.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),je=!!me.morphAttributes.position,Ke=!!me.morphAttributes.normal,nt=!!me.morphAttributes.color;let it=Yn;pe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(it=y.toneMapping);const yt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Ye=yt!==void 0?yt.length:0,He=se.get(pe),bt=p.state.lights;if(H===!0&&(k===!0||O!==b)){const Ft=O===b&&pe.id===M;Ee.setState(pe,O,Ft)}let Je=!1;pe.version===He.__version?(He.needsLights&&He.lightsStateVersion!==bt.state.version||He.outputColorSpace!==Be||oe.isBatchedMesh&&He.batching===!1||!oe.isBatchedMesh&&He.batching===!0||oe.isBatchedMesh&&He.batchingColor===!0&&oe.colorTexture===null||oe.isBatchedMesh&&He.batchingColor===!1&&oe.colorTexture!==null||oe.isInstancedMesh&&He.instancing===!1||!oe.isInstancedMesh&&He.instancing===!0||oe.isSkinnedMesh&&He.skinning===!1||!oe.isSkinnedMesh&&He.skinning===!0||oe.isInstancedMesh&&He.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&He.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&He.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&He.instancingMorph===!1&&oe.morphTexture!==null||He.envMap!==ze||pe.fog===!0&&He.fog!==Ne||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ee.numPlanes||He.numIntersection!==Ee.numIntersection)||He.vertexAlphas!==Ze||He.vertexTangents!==Xe||He.morphTargets!==je||He.morphNormals!==Ke||He.morphColors!==nt||He.toneMapping!==it||He.morphTargetsCount!==Ye)&&(Je=!0):(Je=!0,He.__version=pe.version);let wt=He.currentProgram;Je===!0&&(wt=ln(pe,ce,oe));let kn=!1,Et=!1,Yt=!1;const at=wt.getUniforms(),qt=He.uniforms;if(D.useProgram(wt.program)&&(kn=!0,Et=!0,Yt=!0),pe.id!==M&&(M=pe.id,Et=!0),kn||b!==O){D.buffers.depth.getReversed()?(P.copy(O.projectionMatrix),q1(P),Z1(P),at.setValue(R,"projectionMatrix",P)):at.setValue(R,"projectionMatrix",O.projectionMatrix),at.setValue(R,"viewMatrix",O.matrixWorldInverse);const On=at.map.cameraPosition;On!==void 0&&On.setValue(R,ve.setFromMatrixPosition(O.matrixWorld)),J.logarithmicDepthBuffer&&at.setValue(R,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&at.setValue(R,"isOrthographic",O.isOrthographicCamera===!0),b!==O&&(b=O,Et=!0,Yt=!0)}if(oe.isSkinnedMesh){at.setOptional(R,oe,"bindMatrix"),at.setOptional(R,oe,"bindMatrixInverse");const Ft=oe.skeleton;Ft&&(Ft.boneTexture===null&&Ft.computeBoneTexture(),at.setValue(R,"boneTexture",Ft.boneTexture,N))}oe.isBatchedMesh&&(at.setOptional(R,oe,"batchingTexture"),at.setValue(R,"batchingTexture",oe._matricesTexture,N),at.setOptional(R,oe,"batchingIdTexture"),at.setValue(R,"batchingIdTexture",oe._indirectTexture,N),at.setOptional(R,oe,"batchingColorTexture"),oe._colorsTexture!==null&&at.setValue(R,"batchingColorTexture",oe._colorsTexture,N));const Kn=me.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&Me.update(oe,me,wt),(Et||He.receiveShadow!==oe.receiveShadow)&&(He.receiveShadow=oe.receiveShadow,at.setValue(R,"receiveShadow",oe.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(qt.envMap.value=ze,qt.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),pe.isMeshStandardMaterial&&pe.envMap===null&&ce.environment!==null&&(qt.envMapIntensity.value=ce.environmentIntensity),Et&&(at.setValue(R,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&Kr(qt,Yt),Ne&&pe.fog===!0&&Le.refreshFogUniforms(qt,Ne),Le.refreshMaterialUniforms(qt,pe,I,Q,p.state.transmissionRenderTarget[O.id]),Os.upload(R,Ei(He),qt,N)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Os.upload(R,Ei(He),qt,N),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&at.setValue(R,"center",oe.center),at.setValue(R,"modelViewMatrix",oe.modelViewMatrix),at.setValue(R,"normalMatrix",oe.normalMatrix),at.setValue(R,"modelMatrix",oe.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){const Ft=pe.uniformsGroups;for(let On=0,Bn=Ft.length;On<Bn;On++){const Hl=Ft[On];$.update(Hl,wt),$.bind(Hl,wt)}}return wt}function Kr(O,ce){O.ambientLightColor.needsUpdate=ce,O.lightProbe.needsUpdate=ce,O.directionalLights.needsUpdate=ce,O.directionalLightShadows.needsUpdate=ce,O.pointLights.needsUpdate=ce,O.pointLightShadows.needsUpdate=ce,O.spotLights.needsUpdate=ce,O.spotLightShadows.needsUpdate=ce,O.rectAreaLights.needsUpdate=ce,O.hemisphereLights.needsUpdate=ce}function Jr(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(O,ce,me){se.get(O.texture).__webglTexture=ce,se.get(O.depthTexture).__webglTexture=me;const pe=se.get(O);pe.__hasExternalTextures=!0,pe.__autoAllocateDepthBuffer=me===void 0,pe.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,ce){const me=se.get(O);me.__webglFramebuffer=ce,me.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(O,ce=0,me=0){C=O,E=ce,A=me;let pe=!0,oe=null,Ne=!1,Oe=!1;if(O){const ze=se.get(O);if(ze.__useDefaultFramebuffer!==void 0)D.bindFramebuffer(R.FRAMEBUFFER,null),pe=!1;else if(ze.__webglFramebuffer===void 0)N.setupRenderTarget(O);else if(ze.__hasExternalTextures)N.rebindTextures(O,se.get(O.texture).__webglTexture,se.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){const je=O.depthTexture;if(ze.__boundDepthTexture!==je){if(je!==null&&se.has(je)&&(O.width!==je.image.width||O.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(O)}}const Ze=O.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Oe=!0);const Xe=se.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Xe[ce])?oe=Xe[ce][me]:oe=Xe[ce],Ne=!0):O.samples>0&&N.useMultisampledRTT(O)===!1?oe=se.get(O).__webglMultisampledFramebuffer:Array.isArray(Xe)?oe=Xe[me]:oe=Xe,U.copy(O.viewport),B.copy(O.scissor),j=O.scissorTest}else U.copy(ee).multiplyScalar(I).floor(),B.copy(ge).multiplyScalar(I).floor(),j=Ae;if(D.bindFramebuffer(R.FRAMEBUFFER,oe)&&pe&&D.drawBuffers(O,oe),D.viewport(U),D.scissor(B),D.setScissorTest(j),Ne){const ze=se.get(O.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze.__webglTexture,me)}else if(Oe){const ze=se.get(O.texture),Ze=ce||0;R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,ze.__webglTexture,me||0,Ze)}M=-1},this.readRenderTargetPixels=function(O,ce,me,pe,oe,Ne,Oe){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=se.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){D.bindFramebuffer(R.FRAMEBUFFER,Be);try{const ze=O.texture,Ze=ze.format,Xe=ze.type;if(!J.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=O.width-pe&&me>=0&&me<=O.height-oe&&R.readPixels(ce,me,pe,oe,Re.convert(Ze),Re.convert(Xe),Ne)}finally{const ze=C!==null?se.get(C).__webglFramebuffer:null;D.bindFramebuffer(R.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(O,ce,me,pe,oe,Ne,Oe){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=se.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){const ze=O.texture,Ze=ze.format,Xe=ze.type;if(!J.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ce>=0&&ce<=O.width-pe&&me>=0&&me<=O.height-oe){D.bindFramebuffer(R.FRAMEBUFFER,Be);const je=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.bufferData(R.PIXEL_PACK_BUFFER,Ne.byteLength,R.STREAM_READ),R.readPixels(ce,me,pe,oe,Re.convert(Ze),Re.convert(Xe),0);const Ke=C!==null?se.get(C).__webglFramebuffer:null;D.bindFramebuffer(R.FRAMEBUFFER,Ke);const nt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await W1(R,nt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,je),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,Ne),R.deleteBuffer(je),R.deleteSync(nt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ce=null,me=0){O.isTexture!==!0&&(Tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ce=arguments[0]||null,O=arguments[1]);const pe=Math.pow(2,-me),oe=Math.floor(O.image.width*pe),Ne=Math.floor(O.image.height*pe),Oe=ce!==null?ce.x:0,Be=ce!==null?ce.y:0;N.setTexture2D(O,0),R.copyTexSubImage2D(R.TEXTURE_2D,me,0,0,Oe,Be,oe,Ne),D.unbindTexture()},this.copyTextureToTexture=function(O,ce,me=null,pe=null,oe=0){O.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture function signature has changed."),pe=arguments[0]||null,O=arguments[1],ce=arguments[2],oe=arguments[3]||0,me=null);let Ne,Oe,Be,ze,Ze,Xe,je,Ke,nt;const it=O.isCompressedTexture?O.mipmaps[oe]:O.image;me!==null?(Ne=me.max.x-me.min.x,Oe=me.max.y-me.min.y,Be=me.isBox3?me.max.z-me.min.z:1,ze=me.min.x,Ze=me.min.y,Xe=me.isBox3?me.min.z:0):(Ne=it.width,Oe=it.height,Be=it.depth||1,ze=0,Ze=0,Xe=0),pe!==null?(je=pe.x,Ke=pe.y,nt=pe.z):(je=0,Ke=0,nt=0);const yt=Re.convert(ce.format),Ye=Re.convert(ce.type);let He;ce.isData3DTexture?(N.setTexture3D(ce,0),He=R.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(N.setTexture2DArray(ce,0),He=R.TEXTURE_2D_ARRAY):(N.setTexture2D(ce,0),He=R.TEXTURE_2D),R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,ce.flipY),R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),R.pixelStorei(R.UNPACK_ALIGNMENT,ce.unpackAlignment);const bt=R.getParameter(R.UNPACK_ROW_LENGTH),Je=R.getParameter(R.UNPACK_IMAGE_HEIGHT),wt=R.getParameter(R.UNPACK_SKIP_PIXELS),kn=R.getParameter(R.UNPACK_SKIP_ROWS),Et=R.getParameter(R.UNPACK_SKIP_IMAGES);R.pixelStorei(R.UNPACK_ROW_LENGTH,it.width),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,it.height),R.pixelStorei(R.UNPACK_SKIP_PIXELS,ze),R.pixelStorei(R.UNPACK_SKIP_ROWS,Ze),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Xe);const Yt=O.isDataArrayTexture||O.isData3DTexture,at=ce.isDataArrayTexture||ce.isData3DTexture;if(O.isRenderTargetTexture||O.isDepthTexture){const qt=se.get(O),Kn=se.get(ce),Ft=se.get(qt.__renderTarget),On=se.get(Kn.__renderTarget);D.bindFramebuffer(R.READ_FRAMEBUFFER,Ft.__webglFramebuffer),D.bindFramebuffer(R.DRAW_FRAMEBUFFER,On.__webglFramebuffer);for(let Bn=0;Bn<Be;Bn++)Yt&&R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,se.get(O).__webglTexture,oe,Xe+Bn),O.isDepthTexture?(at&&R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,se.get(ce).__webglTexture,oe,nt+Bn),R.blitFramebuffer(ze,Ze,Ne,Oe,je,Ke,Ne,Oe,R.DEPTH_BUFFER_BIT,R.NEAREST)):at?R.copyTexSubImage3D(He,oe,je,Ke,nt+Bn,ze,Ze,Ne,Oe):R.copyTexSubImage2D(He,oe,je,Ke,nt+Bn,ze,Ze,Ne,Oe);D.bindFramebuffer(R.READ_FRAMEBUFFER,null),D.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else at?O.isDataTexture||O.isData3DTexture?R.texSubImage3D(He,oe,je,Ke,nt,Ne,Oe,Be,yt,Ye,it.data):ce.isCompressedArrayTexture?R.compressedTexSubImage3D(He,oe,je,Ke,nt,Ne,Oe,Be,yt,it.data):R.texSubImage3D(He,oe,je,Ke,nt,Ne,Oe,Be,yt,Ye,it):O.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,oe,je,Ke,Ne,Oe,yt,Ye,it.data):O.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,oe,je,Ke,it.width,it.height,yt,it.data):R.texSubImage2D(R.TEXTURE_2D,oe,je,Ke,Ne,Oe,yt,Ye,it);R.pixelStorei(R.UNPACK_ROW_LENGTH,bt),R.pixelStorei(R.UNPACK_IMAGE_HEIGHT,Je),R.pixelStorei(R.UNPACK_SKIP_PIXELS,wt),R.pixelStorei(R.UNPACK_SKIP_ROWS,kn),R.pixelStorei(R.UNPACK_SKIP_IMAGES,Et),oe===0&&ce.generateMipmaps&&R.generateMipmap(He),D.unbindTexture()},this.copyTextureToTexture3D=function(O,ce,me=null,pe=null,oe=0){return O.isTexture!==!0&&(Tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),me=arguments[0]||null,pe=arguments[1]||null,O=arguments[2],ce=arguments[3],oe=arguments[4]||0),Tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,ce,me,pe,oe)},this.initRenderTarget=function(O){se.get(O).__webglFramebuffer===void 0&&N.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?N.setTextureCube(O,0):O.isData3DTexture?N.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?N.setTexture2DArray(O,0):N.setTexture2D(O,0),D.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,D.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class Xs extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class i4 extends It{constructor(e,t,i,r,s,a,o,c,u){super(e,t,i,r,s,a,o,c,u),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,c=s-1,u;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),u=i[r]-a,u<0)o=r+1;else if(u>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);const d=i[r],f=i[r+1]-d,m=(a-d)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),c=t||(a.isVector2?new be:new re);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new re,r=[],s=[],a=[],o=new re,c=new ht;for(let m=0;m<=e;m++){const x=m/e;r[m]=this.getTangentAt(x,new re)}s[0]=new re,a[0]=new re;let u=Number.MAX_VALUE;const d=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);d<=u&&(u=d,i.set(1,0,0)),h<=u&&(u=h,i.set(0,1,0)),f<=u&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(Mt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(o,x))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(Mt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let x=1;x<=e;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],m*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Fl extends gn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new be){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(o),u=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const d=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,m=u-this.aY;c=f*d-m*h+this.aX,u=f*h+m*d+this.aY}return i.set(c,u)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class r4 extends Fl{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function Dl(){let n=0,e=0,t=0,i=0;function r(s,a,o,c){n=s,e=o,t=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,u){r(a,o,u*(o-s),u*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,u,d,h){let f=(a-s)/u-(o-s)/(u+d)+(o-a)/d,m=(o-a)/d-(c-a)/(d+h)+(c-o)/h;f*=d,m*=d,r(a,o,f,m)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const ws=new re,eo=new Dl,to=new Dl,no=new Dl;class Gu extends gn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new re){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let u,d;this.closed||o>0?u=r[(o-1)%s]:(ws.subVectors(r[0],r[1]).add(r[0]),u=ws);const h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?d=r[(o+2)%s]:(ws.subVectors(r[s-1],r[s-2]).add(r[s-1]),d=ws),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(u.distanceToSquared(h),m),v=Math.pow(h.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(d),m);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),eo.initNonuniformCatmullRom(u.x,h.x,f.x,d.x,x,v,g),to.initNonuniformCatmullRom(u.y,h.y,f.y,d.y,x,v,g),no.initNonuniformCatmullRom(u.z,h.z,f.z,d.z,x,v,g)}else this.curveType==="catmullrom"&&(eo.initCatmullRom(u.x,h.x,f.x,d.x,this.tension),to.initCatmullRom(u.y,h.y,f.y,d.y,this.tension),no.initCatmullRom(u.z,h.z,f.z,d.z,this.tension));return i.set(eo.calc(c),to.calc(c),no.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new re().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function a0(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,c=n*o;return(2*t-2*i+s+a)*c+(-3*t+3*i-2*s-a)*o+s*n+t}function s4(n,e){const t=1-n;return t*t*e}function a4(n,e){return 2*(1-n)*n*e}function o4(n,e){return n*n*e}function Fr(n,e,t,i){return s4(n,e)+a4(n,t)+o4(n,i)}function l4(n,e){const t=1-n;return t*t*t*e}function c4(n,e){const t=1-n;return 3*t*t*n*e}function u4(n,e){return 3*(1-n)*n*n*e}function d4(n,e){return n*n*n*e}function Dr(n,e,t,i,r){return l4(n,e)+c4(n,t)+u4(n,i)+d4(n,r)}class Wu extends gn{constructor(e=new be,t=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new be){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Dr(e,r.x,s.x,a.x,o.x),Dr(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class h4 extends gn{constructor(e=new re,t=new re,i=new re,r=new re){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new re){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Dr(e,r.x,s.x,a.x,o.x),Dr(e,r.y,s.y,a.y,o.y),Dr(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class qu extends gn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Zu extends gn{constructor(e=new re,t=new re){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new re){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Xu extends gn{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Fr(e,r.x,s.x,a.x),Fr(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Yu extends gn{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Fr(e,r.x,s.x,a.x),Fr(e,r.y,s.y,a.y),Fr(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class $u extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,c=r[a===0?a:a-1],u=r[a],d=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(a0(o,c.x,u.x,d.x,h.x),a0(o,c.y,u.y,d.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new be().fromArray(r))}return this}}var Ys=Object.freeze({__proto__:null,ArcCurve:r4,CatmullRomCurve3:Gu,CubicBezierCurve:Wu,CubicBezierCurve3:h4,EllipseCurve:Fl,LineCurve:qu,LineCurve3:Zu,QuadraticBezierCurve:Xu,QuadraticBezierCurve3:Yu,SplineCurve:$u});class Ku extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ys[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],c=o.getLength(),u=c===0?0:1-a/c;return o.getPointAt(u,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let u=0;u<c.length;u++){const d=c[u];i&&i.equals(d)||(t.push(d),i=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Ys[r.type]().fromJSON(r))}return this}}class xi extends Ku{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new qu(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Xu(this.currentPoint.clone(),new be(e,t),new be(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new Wu(this.currentPoint.clone(),new be(e,t),new be(i,r),new be(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new $u(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,c){const u=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+u,t+d,i,r,s,a,o,c),this}absellipse(e,t,i,r,s,a,o,c){const u=new Fl(e,t,i,r,s,a,o,c);if(this.curves.length>0){const h=u.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(u);const d=u.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ra extends Wt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Mt(r,0,Math.PI*2);const s=[],a=[],o=[],c=[],u=[],d=1/t,h=new re,f=new be,m=new re,x=new re,v=new re;let g=0,p=0;for(let S=0;S<=e.length-1;S++)switch(S){case 0:g=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,m.x=p*1,m.y=-g,m.z=p*0,v.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[S+1].x-e[S].x,p=e[S+1].y-e[S].y,m.x=p*1,m.y=-g,m.z=p*0,x.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),c.push(m.x,m.y,m.z),v.copy(x)}for(let S=0;S<=t;S++){const _=i+S*d*r,y=Math.sin(_),L=Math.cos(_);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*y,h.y=e[E].y,h.z=e[E].x*L,a.push(h.x,h.y,h.z),f.x=S/t,f.y=E/(e.length-1),o.push(f.x,f.y);const A=c[3*E+0]*y,C=c[3*E+1],M=c[3*E+0]*L;u.push(A,C,M)}}for(let S=0;S<t;S++)for(let _=0;_<e.length-1;_++){const y=_+S*e.length,L=y,E=y+e.length,A=y+e.length+1,C=y+1;s.push(L,E,C),s.push(A,C,E)}this.setIndex(s),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(u,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ra(e.points,e.segments,e.phiStart,e.phiLength)}}class sa extends Wt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const u=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],f=[],m=[];let x=0;const v=[],g=i/2;let p=0;S(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(d),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(m,2));function S(){const y=new re,L=new re;let E=0;const A=(t-e)/i;for(let C=0;C<=s;C++){const M=[],b=C/s,U=b*(t-e)+e;for(let B=0;B<=r;B++){const j=B/r,Z=j*c+o,X=Math.sin(Z),q=Math.cos(Z);L.x=U*X,L.y=-b*i+g,L.z=U*q,h.push(L.x,L.y,L.z),y.set(X,A,q).normalize(),f.push(y.x,y.y,y.z),m.push(j,1-b),M.push(x++)}v.push(M)}for(let C=0;C<r;C++)for(let M=0;M<s;M++){const b=v[M][C],U=v[M+1][C],B=v[M+1][C+1],j=v[M][C+1];(e>0||M!==0)&&(d.push(b,U,j),E+=3),(t>0||M!==s-1)&&(d.push(U,B,j),E+=3)}u.addGroup(p,E,0),p+=E}function _(y){const L=x,E=new be,A=new re;let C=0;const M=y===!0?e:t,b=y===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,g*b,0),f.push(0,b,0),m.push(.5,.5),x++;const U=x;for(let B=0;B<=r;B++){const Z=B/r*c+o,X=Math.cos(Z),q=Math.sin(Z);A.x=M*q,A.y=g*b,A.z=M*X,h.push(A.x,A.y,A.z),f.push(0,b,0),E.x=X*.5+.5,E.y=q*.5*b+.5,m.push(E.x,E.y),x++}for(let B=0;B<r;B++){const j=L+B,Z=U+B;y===!0?d.push(Z,Z+1,j):d.push(Z+1,Z,j),C+=3}u.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pn extends xi{constructor(e){super(e),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new xi().fromJSON(r))}return this}}const f4={triangulate:function(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Ju(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,c,u,d,h,f,m;if(i&&(s=v4(n,e,s,t)),n.length>80*t){o=u=n[0],c=d=n[1];for(let x=t;x<r;x+=t)h=n[x],f=n[x+1],h<o&&(o=h),f<c&&(c=f),h>u&&(u=h),f>d&&(d=f);m=Math.max(u-o,d-c),m=m!==0?32767/m:0}return Hr(s,a,t,o,c,m,0),a}};function Ju(n,e,t,i,r){let s,a;if(r===R4(n,e,t,i)>0)for(s=e;s<t;s+=i)a=o0(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=o0(s,n[s],n[s+1],a);return a&&aa(a,a.next)&&(Vr(a),a=a.next),a}function wi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(aa(t,t.next)||ct(t.prev,t,t.next)===0)){if(Vr(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Hr(n,e,t,i,r,s,a){if(!n)return;!a&&s&&b4(n,i,r,s);let o=n,c,u;for(;n.prev!==n.next;){if(c=n.prev,u=n.next,s?m4(n,i,r,s):p4(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(u.i/t|0),Vr(n),n=u.next,o=u.next;continue}if(n=u,n===o){a?a===1?(n=g4(wi(n),e,t),Hr(n,e,t,i,r,s,2)):a===2&&x4(n,e,t,i,r,s):Hr(wi(n),e,t,i,r,s,1);break}}}function p4(n){const e=n.prev,t=n,i=n.next;if(ct(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,c=t.y,u=i.y,d=r<s?r<a?r:a:s<a?s:a,h=o<c?o<u?o:u:c<u?c:u,f=r>s?r>a?r:a:s>a?s:a,m=o>c?o>u?o:u:c>u?c:u;let x=i.next;for(;x!==e;){if(x.x>=d&&x.x<=f&&x.y>=h&&x.y<=m&&$i(r,o,s,c,a,u,x.x,x.y)&&ct(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function m4(n,e,t,i){const r=n.prev,s=n,a=n.next;if(ct(r,s,a)>=0)return!1;const o=r.x,c=s.x,u=a.x,d=r.y,h=s.y,f=a.y,m=o<c?o<u?o:u:c<u?c:u,x=d<h?d<f?d:f:h<f?h:f,v=o>c?o>u?o:u:c>u?c:u,g=d>h?d>f?d:f:h>f?h:f,p=ll(m,x,e,t,i),S=ll(v,g,e,t,i);let _=n.prevZ,y=n.nextZ;for(;_&&_.z>=p&&y&&y.z<=S;){if(_.x>=m&&_.x<=v&&_.y>=x&&_.y<=g&&_!==r&&_!==a&&$i(o,d,c,h,u,f,_.x,_.y)&&ct(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=m&&y.x<=v&&y.y>=x&&y.y<=g&&y!==r&&y!==a&&$i(o,d,c,h,u,f,y.x,y.y)&&ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=m&&_.x<=v&&_.y>=x&&_.y<=g&&_!==r&&_!==a&&$i(o,d,c,h,u,f,_.x,_.y)&&ct(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=S;){if(y.x>=m&&y.x<=v&&y.y>=x&&y.y<=g&&y!==r&&y!==a&&$i(o,d,c,h,u,f,y.x,y.y)&&ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function g4(n,e,t){let i=n;do{const r=i.prev,s=i.next.next;!aa(r,s)&&Qu(r,i,i.next,s)&&zr(r,s)&&zr(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Vr(i),Vr(i.next),i=n=s),i=i.next}while(i!==n);return wi(i)}function x4(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&A4(a,o)){let c=ed(a,o);a=wi(a,a.next),c=wi(c,c.next),Hr(a,e,t,i,r,s,0),Hr(c,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function v4(n,e,t,i){const r=[];let s,a,o,c,u;for(s=0,a=e.length;s<a;s++)o=e[s]*i,c=s<a-1?e[s+1]*i:n.length,u=Ju(n,o,c,i,!1),u===u.next&&(u.steiner=!0),r.push(E4(u));for(r.sort(_4),s=0;s<r.length;s++)t=y4(r[s],t);return t}function _4(n,e){return n.x-e.x}function y4(n,e){const t=M4(n,e);if(!t)return e;const i=ed(t,n);return wi(i,i.next),wi(t,t.next)}function M4(n,e){let t=e,i=-1/0,r;const s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>i&&(i=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,c=r.x,u=r.y;let d=1/0,h;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&$i(a<u?s:i,a,c,u,a<u?i:s,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(s-t.x),zr(t,n)&&(h<d||h===d&&(t.x>r.x||t.x===r.x&&S4(r,t)))&&(r=t,d=h)),t=t.next;while(t!==o);return r}function S4(n,e){return ct(n.prev,n,e.prev)<0&&ct(e.next,n,n.next)<0}function b4(n,e,t,i){let r=n;do r.z===0&&(r.z=ll(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,w4(r)}function w4(n){let e,t,i,r,s,a,o,c,u=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<u&&(o++,i=i.nextZ,!!i);e++);for(c=u;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,u*=2}while(a>1);return n}function ll(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function E4(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function $i(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function A4(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!C4(n,e)&&(zr(n,e)&&zr(e,n)&&T4(n,e)&&(ct(n.prev,n,e.prev)||ct(n,e.prev,e))||aa(n,e)&&ct(n.prev,n,n.next)>0&&ct(e.prev,e,e.next)>0)}function ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function aa(n,e){return n.x===e.x&&n.y===e.y}function Qu(n,e,t,i){const r=As(ct(n,e,t)),s=As(ct(n,e,i)),a=As(ct(t,i,n)),o=As(ct(t,i,e));return!!(r!==s&&a!==o||r===0&&Es(n,t,e)||s===0&&Es(n,i,e)||a===0&&Es(t,n,i)||o===0&&Es(t,e,i))}function Es(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function As(n){return n>0?1:n<0?-1:0}function C4(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Qu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function zr(n,e){return ct(n.prev,n,n.next)<0?ct(n,e,n.next)>=0&&ct(n,n.prev,e)>=0:ct(n,e,n.prev)<0||ct(n,n.next,e)<0}function T4(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ed(n,e){const t=new cl(n.i,n.x,n.y),i=new cl(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function o0(n,e,t,i){const r=new cl(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function cl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function R4(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class vi{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return vi.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];l0(e),c0(i,e);let a=e.length;t.forEach(l0);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,c0(i,t[c]);const o=f4.triangulate(i,r);for(let c=0;c<o.length;c+=3)s.push(o.slice(c,c+3));return s}}function l0(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function c0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class fr extends Wt{constructor(e=new pn([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,c=e.length;o<c;o++){const u=e[o];a(u)}this.setAttribute("position",new ft(r,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function a(o){const c=[],u=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,S=t.UVGenerator!==void 0?t.UVGenerator:L4;let _,y=!1,L,E,A,C;p&&(_=p.getSpacedPoints(d),y=!0,f=!1,L=p.computeFrenetFrames(d,!1),E=new re,A=new re,C=new re),f||(g=0,m=0,x=0,v=0);const M=o.extractPoints(u);let b=M.shape;const U=M.holes;if(!vi.isClockWise(b)){b=b.reverse();for(let Y=0,ne=U.length;Y<ne;Y++){const R=U[Y];vi.isClockWise(R)&&(U[Y]=R.reverse())}}const j=vi.triangulateShape(b,U),Z=b;for(let Y=0,ne=U.length;Y<ne;Y++){const R=U[Y];b=b.concat(R)}function X(Y,ne,R){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ne,R)}const q=b.length,Q=j.length;function I(Y,ne,R){let z,W,J;const D=Y.x-ne.x,F=Y.y-ne.y,se=R.x-Y.x,N=R.y-Y.y,T=D*D+F*F,ie=D*N-F*se;if(Math.abs(ie)>Number.EPSILON){const he=Math.sqrt(T),de=Math.sqrt(se*se+N*N),ue=ne.x-F/he,Ce=ne.y+D/he,Le=R.x-N/de,Ie=R.y+se/de,We=((Le-ue)*N-(Ie-Ce)*se)/(D*N-F*se);z=ue+D*We-Y.x,W=Ce+F*We-Y.y;const Ee=z*z+W*W;if(Ee<=2)return new be(z,W);J=Math.sqrt(Ee/2)}else{let he=!1;D>Number.EPSILON?se>Number.EPSILON&&(he=!0):D<-Number.EPSILON?se<-Number.EPSILON&&(he=!0):Math.sign(F)===Math.sign(N)&&(he=!0),he?(z=-F,W=D,J=Math.sqrt(T)):(z=D,W=F,J=Math.sqrt(T/2))}return new be(z/J,W/J)}const le=[];for(let Y=0,ne=Z.length,R=ne-1,z=Y+1;Y<ne;Y++,R++,z++)R===ne&&(R=0),z===ne&&(z=0),le[Y]=I(Z[Y],Z[R],Z[z]);const xe=[];let ee,ge=le.concat();for(let Y=0,ne=U.length;Y<ne;Y++){const R=U[Y];ee=[];for(let z=0,W=R.length,J=W-1,D=z+1;z<W;z++,J++,D++)J===W&&(J=0),D===W&&(D=0),ee[z]=I(R[z],R[J],R[D]);xe.push(ee),ge=ge.concat(ee)}for(let Y=0;Y<g;Y++){const ne=Y/g,R=m*Math.cos(ne*Math.PI/2),z=x*Math.sin(ne*Math.PI/2)+v;for(let W=0,J=Z.length;W<J;W++){const D=X(Z[W],le[W],z);P(D.x,D.y,-R)}for(let W=0,J=U.length;W<J;W++){const D=U[W];ee=xe[W];for(let F=0,se=D.length;F<se;F++){const N=X(D[F],ee[F],z);P(N.x,N.y,-R)}}}const Ae=x+v;for(let Y=0;Y<q;Y++){const ne=f?X(b[Y],ge[Y],Ae):b[Y];y?(A.copy(L.normals[0]).multiplyScalar(ne.x),E.copy(L.binormals[0]).multiplyScalar(ne.y),C.copy(_[0]).add(A).add(E),P(C.x,C.y,C.z)):P(ne.x,ne.y,0)}for(let Y=1;Y<=d;Y++)for(let ne=0;ne<q;ne++){const R=f?X(b[ne],ge[ne],Ae):b[ne];y?(A.copy(L.normals[Y]).multiplyScalar(R.x),E.copy(L.binormals[Y]).multiplyScalar(R.y),C.copy(_[Y]).add(A).add(E),P(C.x,C.y,C.z)):P(R.x,R.y,h/d*Y)}for(let Y=g-1;Y>=0;Y--){const ne=Y/g,R=m*Math.cos(ne*Math.PI/2),z=x*Math.sin(ne*Math.PI/2)+v;for(let W=0,J=Z.length;W<J;W++){const D=X(Z[W],le[W],z);P(D.x,D.y,h+R)}for(let W=0,J=U.length;W<J;W++){const D=U[W];ee=xe[W];for(let F=0,se=D.length;F<se;F++){const N=X(D[F],ee[F],z);y?P(N.x,N.y+_[d-1].y,_[d-1].x+R):P(N.x,N.y,h+R)}}}V(),H();function V(){const Y=r.length/3;if(f){let ne=0,R=q*ne;for(let z=0;z<Q;z++){const W=j[z];ae(W[2]+R,W[1]+R,W[0]+R)}ne=d+g*2,R=q*ne;for(let z=0;z<Q;z++){const W=j[z];ae(W[0]+R,W[1]+R,W[2]+R)}}else{for(let ne=0;ne<Q;ne++){const R=j[ne];ae(R[2],R[1],R[0])}for(let ne=0;ne<Q;ne++){const R=j[ne];ae(R[0]+q*d,R[1]+q*d,R[2]+q*d)}}i.addGroup(Y,r.length/3-Y,0)}function H(){const Y=r.length/3;let ne=0;k(Z,ne),ne+=Z.length;for(let R=0,z=U.length;R<z;R++){const W=U[R];k(W,ne),ne+=W.length}i.addGroup(Y,r.length/3-Y,1)}function k(Y,ne){let R=Y.length;for(;--R>=0;){const z=R;let W=R-1;W<0&&(W=Y.length-1);for(let J=0,D=d+g*2;J<D;J++){const F=q*J,se=q*(J+1),N=ne+z+F,T=ne+W+F,ie=ne+W+se,he=ne+z+se;ve(N,T,ie,he)}}}function P(Y,ne,R){c.push(Y),c.push(ne),c.push(R)}function ae(Y,ne,R){G(Y),G(ne),G(R);const z=r.length/3,W=S.generateTopUV(i,r,z-3,z-2,z-1);te(W[0]),te(W[1]),te(W[2])}function ve(Y,ne,R,z){G(Y),G(ne),G(z),G(ne),G(R),G(z);const W=r.length/3,J=S.generateSideWallUV(i,r,W-6,W-3,W-2,W-1);te(J[0]),te(J[1]),te(J[3]),te(J[1]),te(J[2]),te(J[3])}function G(Y){r.push(c[Y*3+0]),r.push(c[Y*3+1]),r.push(c[Y*3+2])}function te(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return P4(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Ys[r.type]().fromJSON(r)),new fr(i,e.options)}}const L4={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],u=e[r*3],d=e[r*3+1];return[new be(s,a),new be(o,c),new be(u,d)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],u=e[i*3],d=e[i*3+1],h=e[i*3+2],f=e[r*3],m=e[r*3+1],x=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-d)<Math.abs(a-u)?[new be(a,1-c),new be(u,1-h),new be(f,1-x),new be(v,1-p)]:[new be(o,1-c),new be(d,1-h),new be(m,1-x),new be(g,1-p)]}};function P4(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class oa extends Wt{constructor(e=new Yu(new re(-1,-1,0),new re(-1,1,0),new re(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new re,c=new re,u=new be;let d=new re;const h=[],f=[],m=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(m,2));function v(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),S(),p()}function g(_){d=e.getPointAt(_/t,d);const y=a.normals[_],L=a.binormals[_];for(let E=0;E<=r;E++){const A=E/r*Math.PI*2,C=Math.sin(A),M=-Math.cos(A);c.x=M*y.x+C*L.x,c.y=M*y.y+C*L.y,c.z=M*y.z+C*L.z,c.normalize(),f.push(c.x,c.y,c.z),o.x=d.x+i*c.x,o.y=d.y+i*c.y,o.z=d.z+i*c.z,h.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=r;y++){const L=(r+1)*(_-1)+(y-1),E=(r+1)*_+(y-1),A=(r+1)*_+y,C=(r+1)*(_-1)+y;x.push(L,E,C),x.push(E,A,C)}}function S(){for(let _=0;_<=t;_++)for(let y=0;y<=r;y++)u.x=_/t,u.y=y/r,m.push(u.x,u.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new oa(new Ys[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}const u0={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class N4{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,c;const u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return u.push(d,h),this},this.removeHandler=function(d){const h=u.indexOf(d);return h!==-1&&u.splice(h,2),this},this.getHandler=function(d){for(let h=0,f=u.length;h<f;h+=2){const m=u[h],x=u[h+1];if(m.global&&(m.lastIndex=0),m.test(d))return x}return null}}}const I4=new N4;class Ul{constructor(e){this.manager=e!==void 0?e:I4,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";const Sn={};class F4 extends Error{constructor(e,t){super(e),this.response=t}}class D4 extends Ul{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=u0.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Sn[e]!==void 0){Sn[e].push({onLoad:t,onProgress:i,onError:r});return}Sn[e]=[],Sn[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(u=>{if(u.status===200||u.status===0){if(u.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||u.body===void 0||u.body.getReader===void 0)return u;const d=Sn[e],h=u.body.getReader(),f=u.headers.get("X-File-Size")||u.headers.get("Content-Length"),m=f?parseInt(f):0,x=m!==0;let v=0;const g=new ReadableStream({start(p){S();function S(){h.read().then(({done:_,value:y})=>{if(_)p.close();else{v+=y.byteLength;const L=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:m});for(let E=0,A=d.length;E<A;E++){const C=d[E];C.onProgress&&C.onProgress(L)}p.enqueue(y),S()}},_=>{p.error(_)})}}});return new Response(g)}else throw new F4(`fetch for "${u.url}" responded with ${u.status}: ${u.statusText}`,u)}).then(u=>{switch(c){case"arraybuffer":return u.arrayBuffer();case"blob":return u.blob();case"document":return u.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return u.json();default:if(o===void 0)return u.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,m=new TextDecoder(f);return u.arrayBuffer().then(x=>m.decode(x))}}}).then(u=>{u0.add(e,u);const d=Sn[e];delete Sn[e];for(let h=0,f=d.length;h<f;h++){const m=d[h];m.onLoad&&m.onLoad(u)}}).catch(u=>{const d=Sn[e];if(d===void 0)throw this.manager.itemError(e),u;delete Sn[e];for(let h=0,f=d.length;h<f;h++){const m=d[h];m.onError&&m.onError(u)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}const d0=new be;class td{constructor(e=new be(1/0,1/0),t=new be(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=d0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,d0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}class ri{constructor(){this.type="ShapePath",this.color=new st,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new xi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,s,a){return this.currentPath.bezierCurveTo(e,t,i,r,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){const S=[];for(let _=0,y=p.length;_<y;_++){const L=p[_],E=new pn;E.curves=L.curves,S.push(E)}return S}function i(p,S){const _=S.length;let y=!1;for(let L=_-1,E=0;E<_;L=E++){let A=S[L],C=S[E],M=C.x-A.x,b=C.y-A.y;if(Math.abs(b)>Number.EPSILON){if(b<0&&(A=S[E],M=-M,C=S[L],b=-b),p.y<A.y||p.y>C.y)continue;if(p.y===A.y){if(p.x===A.x)return!0}else{const U=b*(p.x-A.x)-M*(p.y-A.y);if(U===0)return!0;if(U<0)continue;y=!y}}else{if(p.y!==A.y)continue;if(C.x<=p.x&&p.x<=A.x||A.x<=p.x&&p.x<=C.x)return!0}}return y}const r=vi.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,o,c;const u=[];if(s.length===1)return o=s[0],c=new pn,c.curves=o.curves,u.push(c),u;let d=!r(s[0].getPoints());d=e?!d:d;const h=[],f=[];let m=[],x=0,v;f[x]=void 0,m[x]=[];for(let p=0,S=s.length;p<S;p++)o=s[p],v=o.getPoints(),a=r(v),a=e?!a:a,a?(!d&&f[x]&&x++,f[x]={s:new pn,p:v},f[x].s.curves=o.curves,d&&x++,m[x]=[]):m[x].push({h:o,p:v[0]});if(!f[0])return t(s);if(f.length>1){let p=!1,S=0;for(let _=0,y=f.length;_<y;_++)h[_]=[];for(let _=0,y=f.length;_<y;_++){const L=m[_];for(let E=0;E<L.length;E++){const A=L[E];let C=!0;for(let M=0;M<f.length;M++)i(A.p,f[M].p)&&(_!==M&&S++,C?(C=!1,h[M].push(A)):p=!0);C&&h[_].push(A)}}S>0&&p===!1&&(m=h)}let g;for(let p=0,S=f.length;p<S;p++){c=f[p].s,u.push(c),g=m[p];for(let _=0,y=g.length;_<y;_++)c.holes.push(g[_].h)}return u}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);const U4=Ht;class jr extends Ul{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,i,r){const s=this,a=new D4(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(o))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}parse(e){const t=this;function i(V,H){if(V.nodeType!==1)return;const k=y(V);let P=!1,ae=null;switch(V.nodeName){case"svg":H=x(V,H);break;case"style":s(V);break;case"g":H=x(V,H);break;case"path":H=x(V,H),V.hasAttribute("d")&&(ae=r(V));break;case"rect":H=x(V,H),ae=c(V);break;case"polygon":H=x(V,H),ae=u(V);break;case"polyline":H=x(V,H),ae=d(V);break;case"circle":H=x(V,H),ae=h(V);break;case"ellipse":H=x(V,H),ae=f(V);break;case"line":H=x(V,H),ae=m(V);break;case"defs":P=!0;break;case"use":H=x(V,H);const te=(V.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),Y=V.viewportElement.getElementById(te);Y?i(Y,H):console.warn("SVGLoader: 'use node' references non-existent node id: "+te);break}ae&&(H.fill!==void 0&&H.fill!=="none"&&ae.color.setStyle(H.fill,U4),E(ae,ee),B.push(ae),ae.userData={node:V,style:H});const ve=V.childNodes;for(let G=0;G<ve.length;G++){const te=ve[G];P&&te.nodeName!=="style"&&te.nodeName!=="defs"||i(te,H)}k&&(Z.pop(),Z.length>0?ee.copy(Z[Z.length-1]):ee.identity())}function r(V){const H=new ri,k=new be,P=new be,ae=new be;let ve=!0,G=!1;const te=V.getAttribute("d");if(te===""||te==="none")return null;const Y=te.match(/[a-df-z][^a-df-z]*/ig);for(let ne=0,R=Y.length;ne<R;ne++){const z=Y[ne],W=z.charAt(0),J=z.slice(1).trim();ve===!0&&(G=!0,ve=!1);let D;switch(W){case"M":D=g(J);for(let F=0,se=D.length;F<se;F+=2)k.x=D[F+0],k.y=D[F+1],P.x=k.x,P.y=k.y,F===0?H.moveTo(k.x,k.y):H.lineTo(k.x,k.y),F===0&&ae.copy(k);break;case"H":D=g(J);for(let F=0,se=D.length;F<se;F++)k.x=D[F],P.x=k.x,P.y=k.y,H.lineTo(k.x,k.y),F===0&&G===!0&&ae.copy(k);break;case"V":D=g(J);for(let F=0,se=D.length;F<se;F++)k.y=D[F],P.x=k.x,P.y=k.y,H.lineTo(k.x,k.y),F===0&&G===!0&&ae.copy(k);break;case"L":D=g(J);for(let F=0,se=D.length;F<se;F+=2)k.x=D[F+0],k.y=D[F+1],P.x=k.x,P.y=k.y,H.lineTo(k.x,k.y),F===0&&G===!0&&ae.copy(k);break;case"C":D=g(J);for(let F=0,se=D.length;F<se;F+=6)H.bezierCurveTo(D[F+0],D[F+1],D[F+2],D[F+3],D[F+4],D[F+5]),P.x=D[F+2],P.y=D[F+3],k.x=D[F+4],k.y=D[F+5],F===0&&G===!0&&ae.copy(k);break;case"S":D=g(J);for(let F=0,se=D.length;F<se;F+=4)H.bezierCurveTo(v(k.x,P.x),v(k.y,P.y),D[F+0],D[F+1],D[F+2],D[F+3]),P.x=D[F+0],P.y=D[F+1],k.x=D[F+2],k.y=D[F+3],F===0&&G===!0&&ae.copy(k);break;case"Q":D=g(J);for(let F=0,se=D.length;F<se;F+=4)H.quadraticCurveTo(D[F+0],D[F+1],D[F+2],D[F+3]),P.x=D[F+0],P.y=D[F+1],k.x=D[F+2],k.y=D[F+3],F===0&&G===!0&&ae.copy(k);break;case"T":D=g(J);for(let F=0,se=D.length;F<se;F+=2){const N=v(k.x,P.x),T=v(k.y,P.y);H.quadraticCurveTo(N,T,D[F+0],D[F+1]),P.x=N,P.y=T,k.x=D[F+0],k.y=D[F+1],F===0&&G===!0&&ae.copy(k)}break;case"A":D=g(J,[3,4],7);for(let F=0,se=D.length;F<se;F+=7){if(D[F+5]==k.x&&D[F+6]==k.y)continue;const N=k.clone();k.x=D[F+5],k.y=D[F+6],P.x=k.x,P.y=k.y,a(H,D[F],D[F+1],D[F+2],D[F+3],D[F+4],N,k),F===0&&G===!0&&ae.copy(k)}break;case"m":D=g(J);for(let F=0,se=D.length;F<se;F+=2)k.x+=D[F+0],k.y+=D[F+1],P.x=k.x,P.y=k.y,F===0?H.moveTo(k.x,k.y):H.lineTo(k.x,k.y),F===0&&ae.copy(k);break;case"h":D=g(J);for(let F=0,se=D.length;F<se;F++)k.x+=D[F],P.x=k.x,P.y=k.y,H.lineTo(k.x,k.y),F===0&&G===!0&&ae.copy(k);break;case"v":D=g(J);for(let F=0,se=D.length;F<se;F++)k.y+=D[F],P.x=k.x,P.y=k.y,H.lineTo(k.x,k.y),F===0&&G===!0&&ae.copy(k);break;case"l":D=g(J);for(let F=0,se=D.length;F<se;F+=2)k.x+=D[F+0],k.y+=D[F+1],P.x=k.x,P.y=k.y,H.lineTo(k.x,k.y),F===0&&G===!0&&ae.copy(k);break;case"c":D=g(J);for(let F=0,se=D.length;F<se;F+=6)H.bezierCurveTo(k.x+D[F+0],k.y+D[F+1],k.x+D[F+2],k.y+D[F+3],k.x+D[F+4],k.y+D[F+5]),P.x=k.x+D[F+2],P.y=k.y+D[F+3],k.x+=D[F+4],k.y+=D[F+5],F===0&&G===!0&&ae.copy(k);break;case"s":D=g(J);for(let F=0,se=D.length;F<se;F+=4)H.bezierCurveTo(v(k.x,P.x),v(k.y,P.y),k.x+D[F+0],k.y+D[F+1],k.x+D[F+2],k.y+D[F+3]),P.x=k.x+D[F+0],P.y=k.y+D[F+1],k.x+=D[F+2],k.y+=D[F+3],F===0&&G===!0&&ae.copy(k);break;case"q":D=g(J);for(let F=0,se=D.length;F<se;F+=4)H.quadraticCurveTo(k.x+D[F+0],k.y+D[F+1],k.x+D[F+2],k.y+D[F+3]),P.x=k.x+D[F+0],P.y=k.y+D[F+1],k.x+=D[F+2],k.y+=D[F+3],F===0&&G===!0&&ae.copy(k);break;case"t":D=g(J);for(let F=0,se=D.length;F<se;F+=2){const N=v(k.x,P.x),T=v(k.y,P.y);H.quadraticCurveTo(N,T,k.x+D[F+0],k.y+D[F+1]),P.x=N,P.y=T,k.x=k.x+D[F+0],k.y=k.y+D[F+1],F===0&&G===!0&&ae.copy(k)}break;case"a":D=g(J,[3,4],7);for(let F=0,se=D.length;F<se;F+=7){if(D[F+5]==0&&D[F+6]==0)continue;const N=k.clone();k.x+=D[F+5],k.y+=D[F+6],P.x=k.x,P.y=k.y,a(H,D[F],D[F+1],D[F+2],D[F+3],D[F+4],N,k),F===0&&G===!0&&ae.copy(k)}break;case"Z":case"z":H.currentPath.autoClose=!0,H.currentPath.curves.length>0&&(k.copy(ae),H.currentPath.currentPoint.copy(k),ve=!0);break;default:console.warn(z)}G=!1}return H}function s(V){if(!(!V.sheet||!V.sheet.cssRules||!V.sheet.cssRules.length))for(let H=0;H<V.sheet.cssRules.length;H++){const k=V.sheet.cssRules[H];if(k.type!==1)continue;const P=k.selectorText.split(/,/gm).filter(Boolean).map(ae=>ae.trim());for(let ae=0;ae<P.length;ae++){const ve=Object.fromEntries(Object.entries(k.style).filter(([,G])=>G!==""));j[P[ae]]=Object.assign(j[P[ae]]||{},ve)}}}function a(V,H,k,P,ae,ve,G,te){if(H==0||k==0){V.lineTo(te.x,te.y);return}P=P*Math.PI/180,H=Math.abs(H),k=Math.abs(k);const Y=(G.x-te.x)/2,ne=(G.y-te.y)/2,R=Math.cos(P)*Y+Math.sin(P)*ne,z=-Math.sin(P)*Y+Math.cos(P)*ne;let W=H*H,J=k*k;const D=R*R,F=z*z,se=D/W+F/J;if(se>1){const We=Math.sqrt(se);H=We*H,k=We*k,W=H*H,J=k*k}const N=W*F+J*D,T=(W*J-N)/N;let ie=Math.sqrt(Math.max(0,T));ae===ve&&(ie=-ie);const he=ie*H*z/k,de=-ie*k*R/H,ue=Math.cos(P)*he-Math.sin(P)*de+(G.x+te.x)/2,Ce=Math.sin(P)*he+Math.cos(P)*de+(G.y+te.y)/2,Le=o(1,0,(R-he)/H,(z-de)/k),Ie=o((R-he)/H,(z-de)/k,(-R-he)/H,(-z-de)/k)%(Math.PI*2);V.currentPath.absellipse(ue,Ce,H,k,Le,Le+Ie,ve===0,P)}function o(V,H,k,P){const ae=V*k+H*P,ve=Math.sqrt(V*V+H*H)*Math.sqrt(k*k+P*P);let G=Math.acos(Math.max(-1,Math.min(1,ae/ve)));return V*P-H*k<0&&(G=-G),G}function c(V){const H=_(V.getAttribute("x")||0),k=_(V.getAttribute("y")||0),P=_(V.getAttribute("rx")||V.getAttribute("ry")||0),ae=_(V.getAttribute("ry")||V.getAttribute("rx")||0),ve=_(V.getAttribute("width")),G=_(V.getAttribute("height")),te=1-.551915024494,Y=new ri;return Y.moveTo(H+P,k),Y.lineTo(H+ve-P,k),(P!==0||ae!==0)&&Y.bezierCurveTo(H+ve-P*te,k,H+ve,k+ae*te,H+ve,k+ae),Y.lineTo(H+ve,k+G-ae),(P!==0||ae!==0)&&Y.bezierCurveTo(H+ve,k+G-ae*te,H+ve-P*te,k+G,H+ve-P,k+G),Y.lineTo(H+P,k+G),(P!==0||ae!==0)&&Y.bezierCurveTo(H+P*te,k+G,H,k+G-ae*te,H,k+G-ae),Y.lineTo(H,k+ae),(P!==0||ae!==0)&&Y.bezierCurveTo(H,k+ae*te,H+P*te,k,H+P,k),Y}function u(V){function H(ve,G,te){const Y=_(G),ne=_(te);ae===0?P.moveTo(Y,ne):P.lineTo(Y,ne),ae++}const k=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,P=new ri;let ae=0;return V.getAttribute("points").replace(k,H),P.currentPath.autoClose=!0,P}function d(V){function H(ve,G,te){const Y=_(G),ne=_(te);ae===0?P.moveTo(Y,ne):P.lineTo(Y,ne),ae++}const k=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,P=new ri;let ae=0;return V.getAttribute("points").replace(k,H),P.currentPath.autoClose=!1,P}function h(V){const H=_(V.getAttribute("cx")||0),k=_(V.getAttribute("cy")||0),P=_(V.getAttribute("r")||0),ae=new xi;ae.absarc(H,k,P,0,Math.PI*2);const ve=new ri;return ve.subPaths.push(ae),ve}function f(V){const H=_(V.getAttribute("cx")||0),k=_(V.getAttribute("cy")||0),P=_(V.getAttribute("rx")||0),ae=_(V.getAttribute("ry")||0),ve=new xi;ve.absellipse(H,k,P,ae,0,Math.PI*2);const G=new ri;return G.subPaths.push(ve),G}function m(V){const H=_(V.getAttribute("x1")||0),k=_(V.getAttribute("y1")||0),P=_(V.getAttribute("x2")||0),ae=_(V.getAttribute("y2")||0),ve=new ri;return ve.moveTo(H,k),ve.lineTo(P,ae),ve.currentPath.autoClose=!1,ve}function x(V,H){H=Object.assign({},H);let k={};if(V.hasAttribute("class")){const G=V.getAttribute("class").split(/\s/).filter(Boolean).map(te=>te.trim());for(let te=0;te<G.length;te++)k=Object.assign(k,j["."+G[te]])}V.hasAttribute("id")&&(k=Object.assign(k,j["#"+V.getAttribute("id")]));function P(G,te,Y){Y===void 0&&(Y=function(R){return R.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),R}),V.hasAttribute(G)&&(H[te]=Y(V.getAttribute(G))),k[G]&&(H[te]=Y(k[G])),V.style&&V.style[G]!==""&&(H[te]=Y(V.style[G]))}function ae(G){return Math.max(0,Math.min(1,_(G)))}function ve(G){return Math.max(0,_(G))}return P("fill","fill"),P("fill-opacity","fillOpacity",ae),P("fill-rule","fillRule"),P("opacity","opacity",ae),P("stroke","stroke"),P("stroke-opacity","strokeOpacity",ae),P("stroke-width","strokeWidth",ve),P("stroke-linejoin","strokeLineJoin"),P("stroke-linecap","strokeLineCap"),P("stroke-miterlimit","strokeMiterLimit",ve),P("visibility","visibility"),H}function v(V,H){return V-(H-V)}function g(V,H,k){if(typeof V!="string")throw new TypeError("Invalid input: "+typeof V);const P={WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ae=0,ve=1,G=2,te=3;let Y=ae,ne=!0,R="",z="";const W=[];function J(N,T,ie){const he=new SyntaxError('Unexpected character "'+N+'" at index '+T+".");throw he.partial=ie,he}function D(){R!==""&&(z===""?W.push(Number(R)):W.push(Number(R)*Math.pow(10,Number(z)))),R="",z=""}let F;const se=V.length;for(let N=0;N<se;N++){if(F=V[N],Array.isArray(H)&&H.includes(W.length%k)&&P.FLAGS.test(F)){Y=ve,R=F,D();continue}if(Y===ae){if(P.WHITESPACE.test(F))continue;if(P.DIGIT.test(F)||P.SIGN.test(F)){Y=ve,R=F;continue}if(P.POINT.test(F)){Y=G,R=F;continue}P.COMMA.test(F)&&(ne&&J(F,N,W),ne=!0)}if(Y===ve){if(P.DIGIT.test(F)){R+=F;continue}if(P.POINT.test(F)){R+=F,Y=G;continue}if(P.EXP.test(F)){Y=te;continue}P.SIGN.test(F)&&R.length===1&&P.SIGN.test(R[0])&&J(F,N,W)}if(Y===G){if(P.DIGIT.test(F)){R+=F;continue}if(P.EXP.test(F)){Y=te;continue}P.POINT.test(F)&&R[R.length-1]==="."&&J(F,N,W)}if(Y===te){if(P.DIGIT.test(F)){z+=F;continue}if(P.SIGN.test(F)){if(z===""){z+=F;continue}z.length===1&&P.SIGN.test(z)&&J(F,N,W)}}P.WHITESPACE.test(F)?(D(),Y=ae,ne=!1):P.COMMA.test(F)?(D(),Y=ae,ne=!0):P.SIGN.test(F)?(D(),Y=ve,R=F):P.POINT.test(F)?(D(),Y=G,R=F):J(F,N,W)}return D(),W}const p=["mm","cm","in","pt","pc","px"],S={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function _(V){let H="px";if(typeof V=="string"||V instanceof String)for(let P=0,ae=p.length;P<ae;P++){const ve=p[P];if(V.endsWith(ve)){H=ve,V=V.substring(0,V.length-ve.length);break}}let k;return H==="px"&&t.defaultUnit!=="px"?k=S.in[t.defaultUnit]/t.defaultDPI:(k=S[H][t.defaultUnit],k<0&&(k=S[H].in*t.defaultDPI)),k*parseFloat(V)}function y(V){if(!(V.hasAttribute("transform")||V.nodeName==="use"&&(V.hasAttribute("x")||V.hasAttribute("y"))))return null;const H=L(V);return Z.length>0&&H.premultiply(Z[Z.length-1]),ee.copy(H),Z.push(H),H}function L(V){const H=new qe,k=X;if(V.nodeName==="use"&&(V.hasAttribute("x")||V.hasAttribute("y"))){const P=_(V.getAttribute("x")),ae=_(V.getAttribute("y"));H.translate(P,ae)}if(V.hasAttribute("transform")){const P=V.getAttribute("transform").split(")");for(let ae=P.length-1;ae>=0;ae--){const ve=P[ae].trim();if(ve==="")continue;const G=ve.indexOf("("),te=ve.length;if(G>0&&G<te){const Y=ve.slice(0,G),ne=g(ve.slice(G+1));switch(k.identity(),Y){case"translate":if(ne.length>=1){const R=ne[0];let z=0;ne.length>=2&&(z=ne[1]),k.translate(R,z)}break;case"rotate":if(ne.length>=1){let R=0,z=0,W=0;R=ne[0]*Math.PI/180,ne.length>=3&&(z=ne[1],W=ne[2]),q.makeTranslation(-z,-W),Q.makeRotation(R),I.multiplyMatrices(Q,q),q.makeTranslation(z,W),k.multiplyMatrices(q,I)}break;case"scale":if(ne.length>=1){const R=ne[0];let z=R;ne.length>=2&&(z=ne[1]),k.scale(R,z)}break;case"skewX":ne.length===1&&k.set(1,Math.tan(ne[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":ne.length===1&&k.set(1,0,0,Math.tan(ne[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":ne.length===6&&k.set(ne[0],ne[2],ne[4],ne[1],ne[3],ne[5],0,0,1);break}}H.premultiply(k)}}return H}function E(V,H){function k(G){xe.set(G.x,G.y,1).applyMatrix3(H),G.set(xe.x,xe.y)}function P(G){const te=G.xRadius,Y=G.yRadius,ne=Math.cos(G.aRotation),R=Math.sin(G.aRotation),z=new re(te*ne,te*R,0),W=new re(-Y*R,Y*ne,0),J=z.applyMatrix3(H),D=W.applyMatrix3(H),F=X.set(J.x,D.x,0,J.y,D.y,0,0,0,1),se=q.copy(F).invert(),ie=Q.copy(se).transpose().multiply(se).elements,he=U(ie[0],ie[1],ie[4]),de=Math.sqrt(he.rt1),ue=Math.sqrt(he.rt2);if(G.xRadius=1/de,G.yRadius=1/ue,G.aRotation=Math.atan2(he.sn,he.cs),!((G.aEndAngle-G.aStartAngle)%(2*Math.PI)<Number.EPSILON)){const Le=q.set(de,0,0,0,ue,0,0,0,1),Ie=Q.set(he.cs,he.sn,0,-he.sn,he.cs,0,0,0,1),We=Le.multiply(Ie).multiply(F),Ee=K=>{const{x:_e,y:Me}=new re(Math.cos(K),Math.sin(K),0).applyMatrix3(We);return Math.atan2(Me,_e)};G.aStartAngle=Ee(G.aStartAngle),G.aEndAngle=Ee(G.aEndAngle),A(H)&&(G.aClockwise=!G.aClockwise)}}function ae(G){const te=M(H),Y=b(H);G.xRadius*=te,G.yRadius*=Y;const ne=te>Number.EPSILON?Math.atan2(H.elements[1],H.elements[0]):Math.atan2(-H.elements[3],H.elements[4]);G.aRotation+=ne,A(H)&&(G.aStartAngle*=-1,G.aEndAngle*=-1,G.aClockwise=!G.aClockwise)}const ve=V.subPaths;for(let G=0,te=ve.length;G<te;G++){const ne=ve[G].curves;for(let R=0;R<ne.length;R++){const z=ne[R];z.isLineCurve?(k(z.v1),k(z.v2)):z.isCubicBezierCurve?(k(z.v0),k(z.v1),k(z.v2),k(z.v3)):z.isQuadraticBezierCurve?(k(z.v0),k(z.v1),k(z.v2)):z.isEllipseCurve&&(le.set(z.aX,z.aY),k(le),z.aX=le.x,z.aY=le.y,C(H)?P(z):ae(z))}}}function A(V){const H=V.elements;return H[0]*H[4]-H[1]*H[3]<0}function C(V){const H=V.elements,k=H[0]*H[3]+H[1]*H[4];if(k===0)return!1;const P=M(V),ae=b(V);return Math.abs(k/(P*ae))>Number.EPSILON}function M(V){const H=V.elements;return Math.sqrt(H[0]*H[0]+H[1]*H[1])}function b(V){const H=V.elements;return Math.sqrt(H[3]*H[3]+H[4]*H[4])}function U(V,H,k){let P,ae,ve,G,te;const Y=V+k,ne=V-k,R=Math.sqrt(ne*ne+4*H*H);return Y>0?(P=.5*(Y+R),te=1/P,ae=V*te*k-H*te*H):Y<0?ae=.5*(Y-R):(P=.5*R,ae=-.5*R),ne>0?ve=ne+R:ve=ne-R,Math.abs(ve)>2*Math.abs(H)?(te=-2*H/ve,G=1/Math.sqrt(1+te*te),ve=te*G):Math.abs(H)===0?(ve=1,G=0):(te=-.5*ve/H,ve=1/Math.sqrt(1+te*te),G=te*ve),ne>0&&(te=ve,ve=-G,G=te),{rt1:P,rt2:ae,cs:ve,sn:G}}const B=[],j={},Z=[],X=new qe,q=new qe,Q=new qe,I=new qe,le=new be,xe=new re,ee=new qe,ge=new DOMParser().parseFromString(e,"image/svg+xml");return i(ge.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:B,xml:ge.documentElement}}static createShapes(e){const i={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},r={loc:i.ORIGIN,t:0};function s(v,g,p,S){const _=v.x,y=g.x,L=p.x,E=S.x,A=v.y,C=g.y,M=p.y,b=S.y,U=(E-L)*(A-M)-(b-M)*(_-L),B=(y-_)*(A-M)-(C-A)*(_-L),j=(b-M)*(y-_)-(E-L)*(C-A),Z=U/j,X=B/j;if(j===0&&U!==0||Z<=0||Z>=1||X<0||X>1)return null;if(U===0&&j===0){for(let q=0;q<2;q++)if(a(q===0?p:S,v,g),r.loc==i.ORIGIN){const Q=q===0?p:S;return{x:Q.x,y:Q.y,t:r.t}}else if(r.loc==i.BETWEEN){const Q=+(_+r.t*(y-_)).toPrecision(10),I=+(A+r.t*(C-A)).toPrecision(10);return{x:Q,y:I,t:r.t}}return null}else{for(let I=0;I<2;I++)if(a(I===0?p:S,v,g),r.loc==i.ORIGIN){const le=I===0?p:S;return{x:le.x,y:le.y,t:r.t}}const q=+(_+Z*(y-_)).toPrecision(10),Q=+(A+Z*(C-A)).toPrecision(10);return{x:q,y:Q,t:Z}}}function a(v,g,p){const S=p.x-g.x,_=p.y-g.y,y=v.x-g.x,L=v.y-g.y,E=S*L-y*_;if(v.x===g.x&&v.y===g.y){r.loc=i.ORIGIN,r.t=0;return}if(v.x===p.x&&v.y===p.y){r.loc=i.DESTINATION,r.t=1;return}if(E<-Number.EPSILON){r.loc=i.LEFT;return}if(E>Number.EPSILON){r.loc=i.RIGHT;return}if(S*y<0||_*L<0){r.loc=i.BEHIND;return}if(Math.sqrt(S*S+_*_)<Math.sqrt(y*y+L*L)){r.loc=i.BEYOND;return}let A;S!==0?A=y/S:A=L/_,r.loc=i.BETWEEN,r.t=A}function o(v,g){const p=[],S=[];for(let _=1;_<v.length;_++){const y=v[_-1],L=v[_];for(let E=1;E<g.length;E++){const A=g[E-1],C=g[E],M=s(y,L,A,C);M!==null&&p.find(b=>b.t<=M.t+Number.EPSILON&&b.t>=M.t-Number.EPSILON)===void 0&&(p.push(M),S.push(new be(M.x,M.y)))}}return S}function c(v,g,p){const S=new be;g.getCenter(S);const _=[];return p.forEach(y=>{y.boundingBox.containsPoint(S)&&o(v,y.points).forEach(E=>{_.push({identifier:y.identifier,isCW:y.isCW,point:E})})}),_.sort((y,L)=>y.point.x-L.point.x),_}function u(v,g,p,S,_){(_==null||_==="")&&(_="nonzero");const y=new be;v.boundingBox.getCenter(y);const L=[new be(p,y.y),new be(S,y.y)],E=c(L,v.boundingBox,g);E.sort((B,j)=>B.point.x-j.point.x);const A=[],C=[];E.forEach(B=>{B.identifier===v.identifier?A.push(B):C.push(B)});const M=A[0].point.x,b=[];let U=0;for(;U<C.length&&C[U].point.x<M;)b.length>0&&b[b.length-1]===C[U].identifier?b.pop():b.push(C[U].identifier),U++;if(b.push(v.identifier),_==="evenodd"){const B=b.length%2===0,j=b[b.length-2];return{identifier:v.identifier,isHole:B,for:j}}else if(_==="nonzero"){let B=!0,j=null,Z=null;for(let X=0;X<b.length;X++){const q=b[X];B?(Z=g[q].isCW,B=!1,j=q):Z!==g[q].isCW&&(Z=g[q].isCW,B=!0)}return{identifier:v.identifier,isHole:B,for:j}}else console.warn('fill-rule: "'+_+'" is currently not implemented.')}let d=999999999,h=-999999999,f=e.subPaths.map(v=>{const g=v.getPoints();let p=-999999999,S=999999999,_=-999999999,y=999999999;for(let L=0;L<g.length;L++){const E=g[L];E.y>p&&(p=E.y),E.y<S&&(S=E.y),E.x>_&&(_=E.x),E.x<y&&(y=E.x)}return h<=_&&(h=_+1),d>=y&&(d=y-1),{curves:v.curves,points:g,isCW:vi.isClockWise(g),identifier:-1,boundingBox:new td(new be(y,S),new be(_,p))}});f=f.filter(v=>v.points.length>1);for(let v=0;v<f.length;v++)f[v].identifier=v;const m=f.map(v=>u(v,f,d,h,e.userData?e.userData.style.fillRule:void 0)),x=[];return f.forEach(v=>{if(!m[v.identifier].isHole){const p=new pn;p.curves=v.curves,m.filter(_=>_.isHole&&_.for===v.identifier).forEach(_=>{const y=f[_.identifier],L=new xi;L.curves=y.curves,p.holes.push(L)}),x.push(p)}}),x}static getStrokeStyle(e,t,i,r,s){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",i=i!==void 0?i:"miter",r=r!==void 0?r:"butt",s=s!==void 0?s:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:i,strokeLineCap:r,strokeMiterLimit:s}}static pointsToStroke(e,t,i,r){const s=[],a=[],o=[];if(jr.pointsToStrokeWithBuffers(e,t,i,r,s,a,o)===0)return null;const c=new Wt;return c.setAttribute("position",new ft(s,3)),c.setAttribute("normal",new ft(a,3)),c.setAttribute("uv",new ft(o,2)),c}static pointsToStrokeWithBuffers(e,t,i,r,s,a,o,c){const u=new be,d=new be,h=new be,f=new be,m=new be,x=new be,v=new be,g=new be,p=new be,S=new be,_=new be,y=new be,L=new be,E=new be,A=new be,C=new be,M=new be;i=i!==void 0?i:12,r=r!==void 0?r:.001,c=c!==void 0?c:0,e=ne(e);const b=e.length;if(b<2)return 0;const U=e[0].equals(e[b-1]);let B,j=e[0],Z;const X=t.strokeWidth/2,q=1/(b-1);let Q=0,I,le,xe,ee,ge=!1,Ae=0,V=c*3,H=c*2;k(e[0],e[1],u).multiplyScalar(X),g.copy(e[0]).sub(u),p.copy(e[0]).add(u),S.copy(g),_.copy(p);for(let R=1;R<b;R++){B=e[R],R===b-1?U?Z=e[1]:Z=void 0:Z=e[R+1];const z=u;if(k(j,B,z),h.copy(z).multiplyScalar(X),y.copy(B).sub(h),L.copy(B).add(h),I=Q+q,le=!1,Z!==void 0){k(B,Z,d),h.copy(d).multiplyScalar(X),E.copy(B).sub(h),A.copy(B).add(h),xe=!0,h.subVectors(Z,j),z.dot(h)<0&&(xe=!1),R===1&&(ge=xe),h.subVectors(Z,B),h.normalize();const W=Math.abs(z.dot(h));if(W>Number.EPSILON){const J=X/W;h.multiplyScalar(-J),f.subVectors(B,j),m.copy(f).setLength(J).add(h),C.copy(m).negate();const D=m.length(),F=f.length();f.divideScalar(F),x.subVectors(Z,B);const se=x.length();switch(x.divideScalar(se),f.dot(C)<F&&x.dot(C)<se&&(le=!0),M.copy(m).add(B),C.add(B),ee=!1,le?xe?(A.copy(C),L.copy(C)):(E.copy(C),y.copy(C)):ve(),t.strokeLineJoin){case"bevel":G(xe,le,I);break;case"round":te(xe,le),xe?ae(B,y,E,I,0):ae(B,A,L,I,1);break;case"miter":case"miter-clip":default:const N=X*t.strokeMiterLimit/D;if(N<1)if(t.strokeLineJoin!=="miter-clip"){G(xe,le,I);break}else te(xe,le),xe?(x.subVectors(M,y).multiplyScalar(N).add(y),v.subVectors(M,E).multiplyScalar(N).add(E),P(y,I,0),P(x,I,0),P(B,I,.5),P(B,I,.5),P(x,I,0),P(v,I,0),P(B,I,.5),P(v,I,0),P(E,I,0)):(x.subVectors(M,L).multiplyScalar(N).add(L),v.subVectors(M,A).multiplyScalar(N).add(A),P(L,I,1),P(x,I,1),P(B,I,.5),P(B,I,.5),P(x,I,1),P(v,I,1),P(B,I,.5),P(v,I,1),P(A,I,1));else le?(xe?(P(p,Q,1),P(g,Q,0),P(M,I,0),P(p,Q,1),P(M,I,0),P(C,I,1)):(P(p,Q,1),P(g,Q,0),P(M,I,1),P(g,Q,0),P(C,I,0),P(M,I,1)),xe?E.copy(M):A.copy(M)):xe?(P(y,I,0),P(M,I,0),P(B,I,.5),P(B,I,.5),P(M,I,0),P(E,I,0)):(P(L,I,1),P(M,I,1),P(B,I,.5),P(B,I,.5),P(M,I,1),P(A,I,1)),ee=!0;break}}else ve()}else ve();!U&&R===b-1&&Y(e[0],S,_,xe,!0,Q),Q=I,j=B,g.copy(E),p.copy(A)}if(!U)Y(B,y,L,xe,!1,I);else if(le&&s){let R=M,z=C;ge!==xe&&(R=C,z=M),xe?(ee||ge)&&(z.toArray(s,0),z.toArray(s,9),ee&&R.toArray(s,3)):(ee||!ge)&&(z.toArray(s,3),z.toArray(s,9),ee&&R.toArray(s,0))}return Ae;function k(R,z,W){return W.subVectors(z,R),W.set(-W.y,W.x).normalize()}function P(R,z,W){s&&(s[V]=R.x,s[V+1]=R.y,s[V+2]=0,a&&(a[V]=0,a[V+1]=0,a[V+2]=1),V+=3,o&&(o[H]=z,o[H+1]=W,H+=2)),Ae+=3}function ae(R,z,W,J,D){u.copy(z).sub(R).normalize(),d.copy(W).sub(R).normalize();let F=Math.PI;const se=u.dot(d);Math.abs(se)<1&&(F=Math.abs(Math.acos(se))),F/=i,h.copy(z);for(let N=0,T=i-1;N<T;N++)f.copy(h).rotateAround(R,F),P(h,J,D),P(f,J,D),P(R,J,.5),h.copy(f);P(f,J,D),P(W,J,D),P(R,J,.5)}function ve(){P(p,Q,1),P(g,Q,0),P(y,I,0),P(p,Q,1),P(y,I,0),P(L,I,1)}function G(R,z,W){z?R?(P(p,Q,1),P(g,Q,0),P(y,I,0),P(p,Q,1),P(y,I,0),P(C,I,1),P(y,W,0),P(E,W,0),P(C,W,.5)):(P(p,Q,1),P(g,Q,0),P(L,I,1),P(g,Q,0),P(C,I,0),P(L,I,1),P(L,W,1),P(C,W,0),P(A,W,1)):R?(P(y,W,0),P(E,W,0),P(B,W,.5)):(P(L,W,1),P(A,W,0),P(B,W,.5))}function te(R,z){z&&(R?(P(p,Q,1),P(g,Q,0),P(y,I,0),P(p,Q,1),P(y,I,0),P(C,I,1),P(y,Q,0),P(B,I,.5),P(C,I,1),P(B,I,.5),P(E,Q,0),P(C,I,1)):(P(p,Q,1),P(g,Q,0),P(L,I,1),P(g,Q,0),P(C,I,0),P(L,I,1),P(L,Q,1),P(C,I,0),P(B,I,.5),P(B,I,.5),P(C,I,0),P(A,Q,1)))}function Y(R,z,W,J,D,F){switch(t.strokeLineCap){case"round":D?ae(R,W,z,F,.5):ae(R,z,W,F,.5);break;case"square":if(D)u.subVectors(z,R),d.set(u.y,-u.x),h.addVectors(u,d).add(R),f.subVectors(d,u).add(R),J?(h.toArray(s,3),f.toArray(s,0),f.toArray(s,9)):(h.toArray(s,3),o[7]===1?f.toArray(s,9):h.toArray(s,9),f.toArray(s,0));else{u.subVectors(W,R),d.set(u.y,-u.x),h.addVectors(u,d).add(R),f.subVectors(d,u).add(R);const se=s.length;J?(h.toArray(s,se-3),f.toArray(s,se-6),f.toArray(s,se-12)):(f.toArray(s,se-6),h.toArray(s,se-3),f.toArray(s,se-12))}break}}function ne(R){let z=!1;for(let J=1,D=R.length-1;J<D;J++)if(R[J].distanceTo(R[J+1])<r){z=!0;break}if(!z)return R;const W=[];W.push(R[0]);for(let J=1,D=R.length-1;J<D;J++)R[J].distanceTo(R[J+1])>=r&&W.push(R[J]);return W.push(R[R.length-1]),W}}}const k4=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="489.038" height="489.038" viewBox="0 0 489.038 489.038" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group 2147220727">
<path id="Vector" d="M368.51 22.7358C353.953 8.17833 334.209 2.44142e-05 313.621 2.44142e-05H175.374C154.782 2.44142e-05 135.034 8.18206 120.476 22.7454L22.7263 120.529C8.1746 135.086 0 154.826 0 175.408V313.671C0 334.259 8.17833 354.003 22.7358 368.56L120.477 466.302C135.035 480.859 154.779 489.038 175.366 489.038H313.629C334.212 489.038 353.952 480.863 368.509 466.311L466.292 368.562C480.855 354.004 489.038 334.255 489.038 313.663V175.416C489.038 154.829 480.859 135.085 466.302 120.527L368.51 22.7358Z" fill="url(#paint0_linear_0_29)"/>
</g>
<defs>
<linearGradient id="paint0_linear_0_29" x1="244.519" y1="2.44142e-05" x2="244.519" y2="489.038" gradientUnits="userSpaceOnUse">
<stop stop-color="#14151A"/>
<stop offset="1" stop-color="#0F1258"/>
</linearGradient>
</defs>
</svg>
`,O4=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="326.109" height="95.1168" viewBox="0 0 326.109 95.1168" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Vector 14044" filter="url(#filter0_diin_0_26)">
<path d="M6.55428 82.8185L115.545 18.051C144.828 0.649653 181.281 0.649657 210.564 18.051L319.554 82.8185" stroke-width="10" stroke="url(#paint0_linear_0_26)" shape-rendering="crispEdges"/>
</g>
<defs>
<filter id="filter0_diin_0_26" x="2.38419e-07" y="-1" width="326.109" height="96.1168" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_26"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2"/>
<feGaussianBlur stdDeviation="0.7"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_26"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-4" dy="-1"/>
<feGaussianBlur stdDeviation="0.8"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_26" result="effect3_innerShadow_0_26"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="7100" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect3_innerShadow_0_26" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect4_noise_0_26">
<feMergeNode in="effect3_innerShadow_0_26" />
<feMergeNode in="color1" />
</feMerge>
<feBlend mode="normal" in="effect4_noise_0_26" in2="effect1_dropShadow_0_26" result="effect4_noise_0_26"/>
</filter>
<linearGradient id="paint0_linear_0_26" x1="-66.5866" y1="46.4737" x2="269.535" y2="56.7552" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFF0EC" stop-opacity="0.92549"/>
<stop offset="0.548077" stop-color="#CA583E"/>
<stop offset="1" stop-color="#FFF0EC"/>
</linearGradient>
</defs>
</svg>
`,B4=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="64.0332" height="57.2929" viewBox="0 0 64.0332 57.2929" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group 2147220846" filter="url(#filter0)">
<g id="Group 2147220743">
<g id="Group 2147220742">
<path id="Vector" d="M10.1105 5.05529C10.1105 3.71455 9.5779 2.42873 8.62986 1.48069C7.68181 0.532641 6.39599 3.53892e-05 5.05525 3.53892e-05C3.71452 3.53892e-05 2.42869 0.532641 1.48065 1.48069C0.532606 2.42873 0 3.71455 0 5.05529V52.2377C0 53.5784 0.532606 54.8642 1.48065 55.8123C2.42869 56.7603 3.71452 57.2929 5.05525 57.2929H58.978C60.3187 57.2929 61.6045 56.7603 62.5526 55.8123C63.5006 54.8642 64.0332 53.5784 64.0332 52.2377C64.0332 50.8969 63.5006 49.6111 62.5526 48.6631C61.6045 47.715 60.3187 47.1824 58.978 47.1824H12.1105C11.0059 47.1824 10.1105 46.287 10.1105 45.1824V5.05529Z" fill-rule="evenodd" clip-rule="evenodd" fill="url(#paint0_linear_0_6)"/>
</g>
</g>
<rect id="Rectangle 346278360" x="15.244" y="14.5396" width="19.0694" height="28.6042" rx="9.53472" fill="url(#paint1_linear_0_6)"/>
<rect id="Rectangle 346278361" x="38.1327" y="1.19037" width="19.0694" height="41.9528" rx="9.53472" fill="url(#paint2_linear_0_6)"/>
</g>
<defs>
<filter id="filter0" x="0" y="0"  width="66.6332" height="60.0929" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="2"/>
<feGaussianBlur stdDeviation="0.8"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_0_6"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="-2"/>
<feGaussianBlur stdDeviation="0.6"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.0327556 0 0 0 0 0.0555581 0 0 0 0 0.157133 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect1_innerShadow_0_6" result="effect2_innerShadow_0_6"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="7671" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect2_innerShadow_0_6" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect3_noise_0_6">
<feMergeNode in="effect2_innerShadow_0_6" />
<feMergeNode in="color1" />
</feMerge>
</filter>
<linearGradient id="paint0_linear_0_6" x1="31" y1="-52" x2="32.0166" y2="57.2929" gradientUnits="userSpaceOnUse">
<stop stop-color="#CA583E"/>
<stop offset="0.571636" stop-color="white"/>
<stop offset="1" stop-color="#DF6773"/>
</linearGradient>
<linearGradient id="paint1_linear_0_6" x1="24.476" y1="-11.422" x2="25.3267" y2="43.1352" gradientUnits="userSpaceOnUse">
<stop stop-color="#CA583E"/>
<stop offset="0.571636" stop-color="white"/>
<stop offset="1" stop-color="#DF6773"/>
</linearGradient>
<linearGradient id="paint2_linear_0_6" x1="47.3646" y1="-36.8867" x2="49.1942" y2="43.1082" gradientUnits="userSpaceOnUse">
<stop stop-color="#CA583E"/>
<stop offset="0.571636" stop-color="white"/>
<stop offset="1" stop-color="#DF6773"/>
</linearGradient>
</defs>
</svg>
`,H4=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="184.432" height="150.544" viewBox="0 0 184.432 150.544" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Union" filter="url(#filter0_di_0_12)">
<path d="M5.07617 67.7266C6.51163 66.8978 8.83896 66.8978 10.2744 67.7266L22.7031 74.9023L30.5049 70.3984C34.8113 67.9123 41.7933 67.9122 46.0996 70.3984L131.442 119.671C135.748 122.157 135.748 126.189 131.442 128.675L110.649 140.68C106.343 143.166 99.3611 143.166 95.0547 140.68L9.71191 91.4062C5.40555 88.92 5.40555 84.8896 9.71191 82.4033L17.5049 77.9033L5.07617 70.7275C3.64074 69.8988 3.64079 68.5553 5.07617 67.7266ZM49.2578 42.2236C50.6933 41.3952 53.0208 41.395 54.4561 42.2236L84.0654 59.3184L91.873 54.8115C96.1794 52.3253 103.161 52.3253 107.468 54.8115L132.677 69.3662C136.983 71.8525 136.983 75.8838 132.677 78.3701L124.869 82.877L163.08 104.938C164.516 105.767 164.516 107.111 163.08 107.939C161.645 108.768 159.317 108.768 157.882 107.939L119.671 85.8779L111.884 90.375C107.577 92.861 100.595 92.8612 96.2891 90.375L71.0801 75.8193C66.7737 73.3331 66.7737 69.3027 71.0801 66.8164L78.8662 62.3203L49.2578 45.2256C47.8224 44.3968 47.8224 43.0524 49.2578 42.2236ZM65.5332 0.62207C66.9687 -0.20669 69.296 -0.20669 70.7314 0.62207L87.46 10.2803L95.2559 5.78027C99.5622 3.29399 106.544 3.29399 110.851 5.78027L163.979 36.4541C168.286 38.9403 168.286 42.9708 163.979 45.457L156.184 49.957L179.356 63.3359C180.792 64.1647 180.792 65.5091 179.356 66.3379C177.921 67.1665 175.594 67.1665 174.158 66.3379L150.985 52.959L143.187 57.4619C138.88 59.9482 131.898 59.9482 127.592 57.4619L74.4629 26.7881C70.1568 24.3018 70.1569 20.2714 74.4629 17.7852L82.2627 13.2812L65.5332 3.62305C64.0978 2.79433 64.098 1.45084 65.5332 0.62207Z" fill="url(#paint0_linear_0_12)"/>
</g>
<defs>
<filter id="filter0_di_0_12" x="0" y="-2" width="184.432" height="152.544" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.580961 0 0 0 0 0.0760823 0 0 0 0 0.0400196 0 0 0 1 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_12"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_12" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-2"/>
<feGaussianBlur stdDeviation="1.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.842773 0 0 0 0 0.640205 0 0 0 0 0.381929 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_12"/>
</filter>
<linearGradient id="paint0_linear_0_12" x1="92.2162" y1="-6.98496e-10" x2="92.2162" y2="142.544" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFDBD7"/>
<stop offset="0.466346" stop-color="white"/>
<stop offset="0.985577" stop-color="#FFCCC4"/>
</linearGradient>
</defs>
</svg>
`,h0=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="537.985" height="527.789" viewBox="0 0 537.985 527.789" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group 2147220997">
<path id="Polygon 51" d="M246.254 7.24866C260.786 0.250456 277.714 0.250444 292.246 7.24864L458.522 87.3227C473.054 94.3209 483.608 107.556 487.197 123.28L528.264 303.205C531.853 318.93 528.086 335.434 518.03 348.044L402.963 492.332C392.907 504.943 377.655 512.287 361.526 512.287H176.974C160.845 512.287 145.594 504.943 135.537 492.332L20.4709 348.044C10.4145 335.434 6.64773 318.93 10.2368 303.205L51.3035 123.281C54.8926 107.556 65.4469 94.3209 79.9788 87.3227L246.254 7.24866Z" fill="url(#paint0_linear_0_10)"/>
<g id="Vector 14047" filter="url(#filter0_diin_0_10)">
<path d="M110.908 460L219.898 395.233C249.181 377.831 285.634 377.831 314.917 395.233L423.908 460" stroke-width="10" stroke="url(#paint1_linear_0_10)"/>
</g>
<g id="Polygon 47 (Stroke)" filter="url(#filter1_diin_0_10)">
<path d="M245.996 5.24865C260.528 -1.74955 277.457 -1.74955 291.989 5.24865L459.827 86.0758C474.359 93.074 484.914 106.309 488.503 122.034L529.955 303.65C533.544 319.375 529.778 335.879 519.722 348.489L403.573 494.134L403.098 494.721C393.2 506.778 378.489 513.862 362.892 514.084L362.136 514.089V504.089C375.222 504.089 387.596 498.13 395.755 487.899L511.904 342.255C520.063 332.023 523.118 318.633 520.206 305.876L478.753 124.258C475.841 111.501 467.278 100.763 455.489 95.0856L287.65 14.2584C275.86 8.58063 262.125 8.58063 250.335 14.2584L82.4963 95.0856C70.7064 100.763 62.1437 111.501 59.2317 124.258L17.7786 305.876C14.8667 318.633 17.9223 332.023 26.0813 342.255L142.23 487.899C150.389 498.13 162.763 504.089 175.849 504.089V514.089L175.093 514.084C159.495 513.862 144.785 506.778 134.887 494.721L134.411 494.134L18.2629 348.489C8.36382 336.076 4.55957 319.89 7.86645 304.388L8.02954 303.65L49.4817 122.034C53.0147 106.555 63.2972 93.4887 77.4788 86.4088L78.1575 86.0758L245.996 5.24865ZM362.136 504.089V514.089H175.849V504.089H362.136Z" fill="url(#paint2_linear_0_10)"/>
</g>
</g>
<defs>
<filter id="filter0_diin_0_10" x="104.353" y="376.182" width="326.109" height="96.1168" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_10"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2"/>
<feGaussianBlur stdDeviation="0.7"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_10"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-4" dy="-1"/>
<feGaussianBlur stdDeviation="0.8"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_10" result="effect3_innerShadow_0_10"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="7100" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect3_innerShadow_0_10" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect4_noise_0_10">
<feMergeNode in="effect3_innerShadow_0_10" />
<feMergeNode in="color1" />
</feMerge>
<feBlend mode="normal" in="effect4_noise_0_10" in2="effect1_dropShadow_0_10" result="effect4_noise_0_10"/>
</filter>
<filter id="filter1_diin_0_10" x="4.35413e-08" y="-1.3" width="537.985" height="529.089" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="7"/>
<feGaussianBlur stdDeviation="3.35"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_10"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="1"/>
<feGaussianBlur stdDeviation="0.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_10"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-4"/>
<feGaussianBlur stdDeviation="0.65"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.137255 0 0 0 0 0.14902 0 0 0 0 0.34902 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_10" result="effect3_innerShadow_0_10"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="9993" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect3_innerShadow_0_10" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect4_noise_0_10">
<feMergeNode in="effect3_innerShadow_0_10" />
<feMergeNode in="color1" />
</feMerge>
<feBlend mode="normal" in="effect4_noise_0_10" in2="effect1_dropShadow_0_10" result="effect4_noise_0_10"/>
</filter>
<linearGradient id="paint0_linear_0_10" x1="269.25" y1="-3.82568" x2="269.25" y2="539.174" gradientUnits="userSpaceOnUse">
<stop/>
<stop offset="1" stop-color="#0F1258"/>
</linearGradient>
<linearGradient id="paint1_linear_0_10" x1="37.7666" y1="423.655" x2="373.888" y2="433.937" gradientUnits="userSpaceOnUse">
<stop stop-color="#DFE2FF"/>
<stop offset="0.548077" stop-color="#695EFF"/>
<stop offset="1" stop-color="#DFE2FF"/>
</linearGradient>
<linearGradient id="paint2_linear_0_10" x1="85.4075" y1="90.1743" x2="410.408" y2="488.174" gradientUnits="userSpaceOnUse">
<stop stop-color="#DFE2FF"/>
<stop offset="0.168269" stop-color="#DFE2FF"/>
<stop offset="0.413462" stop-color="#695EFF"/>
<stop offset="1" stop-color="#B2B2FF"/>
</linearGradient>
</defs>
</svg>
`,f0=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="261" height="330" viewBox="0 0 261 330" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group 2147221010">
<path id="Vector" d="M245.254 145.722C238.278 129.997 228.135 115.882 215.462 104.262L205.004 94.6527C204.649 94.3353 204.222 94.1101 203.76 93.9968C203.298 93.8836 202.815 93.8856 202.353 94.0029C201.892 94.1202 201.467 94.349 201.114 94.6694C200.762 94.9898 200.494 95.3918 200.333 95.8403L195.661 109.265C192.75 117.686 187.395 126.288 179.812 134.745C179.309 135.285 178.734 135.429 178.339 135.465C177.944 135.501 177.333 135.429 176.794 134.925C176.29 134.493 176.039 133.846 176.075 133.198C177.404 111.532 170.936 87.0948 156.776 60.4984C145.061 38.4007 128.781 21.1616 108.441 9.14097L93.5983 0.395461C91.6577 -0.756212 89.178 0.755357 89.2858 3.02271L90.0765 20.2978C90.6155 32.1024 89.2499 42.5395 86.0155 51.213C82.0624 61.83 76.3843 71.6912 69.1249 80.5447C64.073 86.6977 58.347 92.263 52.0546 97.136C36.9 108.803 24.5773 123.752 16.0094 140.864C7.46249 158.125 3.01043 177.129 3 196.396C3 213.383 6.34218 229.83 12.9547 245.342C19.3396 260.276 28.5536 273.83 40.0875 285.254C51.7312 296.771 65.2437 305.841 80.3015 312.139C95.8983 318.689 112.43 322 129.5 322C146.57 322 163.101 318.689 178.698 312.175C193.719 305.913 207.378 296.782 218.912 285.29C230.556 273.774 239.684 260.314 246.045 245.378C252.648 229.909 256.035 213.255 256 196.432C256 178.869 252.406 161.81 245.254 145.722Z" fill="url(#paint0_linear_0_6)"/>
<g id="Vector_2" filter="url(#filter0_dii_0_6)">
<mask id="stroke0_0_6" fill="white">
<path d="M246.254 145.722C239.278 129.997 229.135 115.882 216.462 104.262L206.004 94.6527C205.649 94.3353 205.222 94.1101 204.76 93.9968C204.298 93.8836 203.815 93.8856 203.353 94.0029C202.892 94.1202 202.467 94.349 202.114 94.6694C201.762 94.9898 201.494 95.3918 201.333 95.8403L196.661 109.265C193.75 117.686 188.395 126.288 180.812 134.745C180.309 135.285 179.734 135.429 179.339 135.465C178.944 135.501 178.333 135.429 177.794 134.925C177.29 134.493 177.039 133.846 177.075 133.198C178.404 111.532 171.936 87.0948 157.776 60.4984C146.061 38.4007 129.781 21.1616 109.441 9.14097L94.5983 0.395461C92.6577 -0.756212 90.178 0.755357 90.2858 3.02271L91.0765 20.2978C91.6155 32.1024 90.2499 42.5395 87.0155 51.213C83.0624 61.83 77.3843 71.6912 70.1249 80.5447C65.073 86.6977 59.347 92.263 53.0546 97.136C37.9 108.803 25.5773 123.752 17.0094 140.864C8.46249 158.125 4.01043 177.129 4 196.396C4 213.383 7.34218 229.83 13.9547 245.342C20.3396 260.276 29.5536 273.83 41.0875 285.254C52.7312 296.771 66.2437 305.841 81.3015 312.139C96.8983 318.689 113.43 322 130.5 322C147.57 322 164.101 318.689 179.698 312.175C194.719 305.913 208.378 296.782 219.912 285.29C231.556 273.774 240.684 260.314 247.045 245.378C253.648 229.909 257.035 213.255 257 196.432C257 178.869 253.406 161.81 246.254 145.722Z"/>
</mask>
<path d="M246.254 145.722C239.278 129.997 229.135 115.882 216.462 104.262L206.004 94.6527C205.649 94.3353 205.222 94.1101 204.76 93.9969C204.298 93.8836 203.815 93.8856 203.353 94.0029C202.892 94.1202 202.467 94.349 202.114 94.6694C201.762 94.9898 201.494 95.3918 201.333 95.8403L196.661 109.265C193.75 117.686 188.395 126.288 180.812 134.745C180.309 135.285 179.734 135.429 179.339 135.465C178.944 135.501 178.333 135.429 177.794 134.925C177.29 134.493 177.039 133.846 177.075 133.198C178.404 111.532 171.936 87.0948 157.776 60.4984C146.061 38.4006 129.781 21.1616 109.441 9.14097L94.5983 0.395461C92.6577 -0.756212 90.178 0.755357 90.2858 3.02271L91.0765 20.2978C91.6155 32.1024 90.2499 42.5395 87.0155 51.213C83.0624 61.83 77.3843 71.6912 70.1249 80.5447C65.073 86.6977 59.347 92.263 53.0546 97.136C37.9 108.803 25.5773 123.752 17.0094 140.864C8.4625 158.125 4.01043 177.129 4 196.396C4 213.383 7.34218 229.83 13.9547 245.342C20.3396 260.276 29.5536 273.83 41.0875 285.254C52.7312 296.771 66.2437 305.841 81.3015 312.139C96.8983 318.689 113.43 322 130.5 322C147.57 322 164.101 318.689 179.698 312.175C194.719 305.913 208.378 296.782 219.912 285.29C231.556 273.774 240.684 260.314 247.045 245.378C253.648 229.909 257.035 213.255 257 196.432C257 178.869 253.406 161.81 246.254 145.722Z" stroke-width="16" stroke="url(#paint1_linear_0_6)" shape-rendering="crispEdges" mask="url(#stroke0_0_6)"/>
</g>
<g id="Polygon 54" filter="url(#filter1_di_0_6)">
<path d="M185.06 194.543C187.71 196.085 187.71 199.915 185.06 201.457L103.262 249.061C100.595 250.613 97.25 248.689 97.25 245.604L97.25 150.396C97.25 147.311 100.595 145.387 103.262 146.939L185.06 194.543Z" fill="url(#paint2_linear_0_6)"/>
</g>
</g>
<defs>
<filter id="filter0_dii_0_6" x="0" y="-1.2" width="261" height="331.2" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_6"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_6" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="-3"/>
<feGaussianBlur stdDeviation="0.6"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_6"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="1"/>
<feGaussianBlur stdDeviation="0.2"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_6" result="effect3_innerShadow_0_6"/>
</filter>
<filter id="filter1_di_0_6" x="93.25" y="144.39" width="97.7976" height="113.219" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.0470588 0 0 0 0 0.0392157 0 0 0 0 0.27451 0 0 0 0.6 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_6"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_6" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-2"/>
<feGaussianBlur stdDeviation="1.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.321569 0 0 0 0 0.152941 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_6"/>
</filter>
<linearGradient id="paint0_linear_0_6" x1="129.5" y1="0" x2="129.5" y2="322" gradientUnits="userSpaceOnUse">
<stop stop-color="#7FFDFF"/>
<stop offset="0.543269" stop-color="#8C6FFF"/>
<stop offset="1" stop-color="#2F22FF"/>
</linearGradient>
<linearGradient id="paint1_linear_0_6" x1="130.5" y1="0" x2="130.5" y2="322" gradientUnits="userSpaceOnUse">
<stop stop-color="#DFE2FF"/>
<stop offset="0.456731" stop-color="#695EFF"/>
<stop offset="1" stop-color="#B2B2FF"/>
</linearGradient>
<linearGradient id="paint2_linear_0_6" x1="191" y1="198" x2="66" y2="198" gradientUnits="userSpaceOnUse">
<stop offset="0.0336538" stop-color="#DFE2FF"/>
<stop offset="0.456731" stop-color="white"/>
<stop offset="1" stop-color="#B0B0FF"/>
</linearGradient>
</defs>
</svg>
`,z4=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="122.33" height="52.5803" viewBox="0 0 122.33 52.5803" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group 2147221015" filter="url(#filter0_iin_0_4)">
<g id="Vector" filter="url(#filter1_d_0_4)">
<path d="M97.043 0H27.2901C14.9791 0 5 9.97907 5 22.2901C5 34.6012 14.9791 44.5803 27.2901 44.5803H97.04C109.351 44.5803 119.33 34.6012 119.33 22.2901C119.333 9.97907 109.354 0 97.043 0ZM42.2499 33.2221H26.79V12.3939H32.3063V29.002H42.2469V33.2221H42.2499ZM51.2375 33.2221H45.7212V12.3939H51.2375V33.2221ZM69.3165 33.2221H63.6315L54.1999 12.3939H60.0891L64.8567 22.9205C65.4367 24.2167 65.9132 25.51 66.4577 27.3122C67.1058 25.3146 67.5823 24.1605 68.1268 22.9205L72.8263 12.3939H78.5794L69.3165 33.2221ZM97.5431 16.617H87.055V20.698H96.3505V24.6961H87.055V29.002H97.5431V33.2251H81.5417V12.3939H97.5431V16.617Z" fill="url(#paint0_linear_0_4)"/>
</g>
</g>
<defs>
<filter id="filter0_iin_0_4" x="4" y="-1.2" width="116.93" height="47.3803" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="-2"/>
<feGaussianBlur stdDeviation="0.6"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="2"/>
<feGaussianBlur stdDeviation="0.8"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect1_innerShadow_0_4" result="effect2_innerShadow_0_4"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="5446" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect2_innerShadow_0_4" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect3_noise_0_4">
<feMergeNode in="effect2_innerShadow_0_4" />
<feMergeNode in="color1" />
</feMerge>
</filter>
<filter id="filter1_d_0_4" x="0" y="0" width="122.33" height="52.5803" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
</filter>
<linearGradient id="paint0_linear_0_4" x1="62.1651" y1="0" x2="62.1651" y2="44.5803" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="#695EFF"/>
</linearGradient>
</defs>
</svg>
`,Sr=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="621" height="621" viewBox="0 0 621 621" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="&#231;&#142;&#176;&#232;&#180;&#167;&#230;&#148;&#182;&#231;&#155;&#138;&#228;&#185;&#139;&#231;&#142;&#139;Lv.1">
<path id="Polygon 46" d="M275 72.4959C296.967 59.813 324.033 59.813 346 72.4959L498.868 160.754C520.835 173.437 534.368 196.876 534.368 222.242V398.758C534.368 424.124 520.835 447.563 498.868 460.246L346 548.504C324.033 561.187 296.967 561.187 275 548.504L122.132 460.246C100.165 447.563 86.6324 424.124 86.6324 398.758V222.242C86.6324 196.876 100.165 173.437 122.132 160.754L275 72.4959Z" fill="url(#paint0_linear_0_4)"/>
<g id="Vector 14044" filter="url(#filter0_diin_0_4)">
<path d="M164 489L261.773 430.538C291.164 412.964 327.836 412.964 357.227 430.538L455 489" stroke-width="10" stroke="url(#paint1_linear_0_4)"/>
</g>
<g id="Polygon 45 (Stroke)" filter="url(#filter1_diin_0_4)">
<path d="M532.162 222.92C532.162 197.922 518.826 174.824 497.178 162.325L345.484 74.745C323.836 62.2463 297.164 62.2463 275.516 74.745L123.822 162.325C102.174 174.824 88.8379 197.922 88.8379 222.92V398.08C88.8379 423.077 102.174 446.176 123.822 458.675L275.516 546.255C297.164 558.753 323.836 558.753 345.484 546.255L497.178 458.675C518.826 446.176 532.162 423.077 532.162 398.08V222.92ZM542.162 398.08L542.15 399.418C541.683 427.472 526.533 453.273 502.178 467.335L350.484 554.915L349.32 555.574C324.791 569.196 294.871 568.977 270.516 554.915L118.822 467.335C94.08 453.05 78.8379 426.65 78.8379 398.08V222.92C78.8379 194.35 94.08 167.95 118.822 153.665L270.516 66.0848C295.258 51.7998 325.742 51.7998 350.484 66.0848L502.178 153.665C526.92 167.95 542.162 194.35 542.162 222.92V398.08Z" fill="url(#paint2_linear_0_4)"/>
</g>
<g id="Vector" filter="url(#filter2_iin_0_4)">
<path d="M311 464C320.331 464 328.95 465.727 335.372 468.673C338.576 470.143 341.398 471.989 343.461 474.229C345.369 476.298 346.752 478.846 346.971 481.765L347 482.571V497.429C347 500.69 345.546 503.516 343.461 505.771C341.398 508.011 338.58 509.857 335.372 511.327C328.95 514.273 320.331 516 311 516C301.669 516 293.05 514.273 286.628 511.327C283.424 509.857 280.602 508.011 278.539 505.771C276.631 503.702 275.248 501.154 275.029 498.235L275 497.429V482.571C275 479.31 276.454 476.484 278.539 474.229C280.602 471.989 283.42 470.143 286.628 468.673C293.05 465.727 301.669 464 311 464ZM339.8 494.011C338.45 494.925 336.956 495.742 335.372 496.47C328.95 499.416 320.331 501.143 311 501.143C301.669 501.143 293.05 499.416 286.628 496.47C285.092 495.77 283.612 494.948 282.2 494.011V497.429C282.2 498.272 282.56 499.353 283.755 500.653C284.968 501.967 286.894 503.323 289.551 504.541C294.858 506.974 302.439 508.571 311 508.571C319.561 508.571 327.142 506.974 332.449 504.541C335.106 503.323 337.032 501.967 338.245 500.653C339.444 499.353 339.8 498.272 339.8 497.429V494.011Z" fill="url(#paint3_linear_0_4)"/>
</g>
<g id="Group 2147221023">
<path id="Union" d="M310.584 152C332.874 152 350.944 167.388 350.944 186.371C350.944 198.204 343.911 208.625 333.223 214.808L374.309 284.785L414.511 267.653C410.061 262.128 407.448 255.445 407.448 248.239C407.448 229.256 425.518 213.868 447.808 213.868C470.098 213.868 488.168 229.256 488.168 248.239C488.168 263.416 476.602 276.257 460.578 280.811L414.905 416.993C412.925 422.895 406.584 426.969 399.376 426.969H221.792C214.584 426.969 208.243 422.895 206.263 416.993L160.574 280.811C144.558 276.253 133 263.412 133 248.239C133 229.256 151.07 213.868 173.36 213.868C195.65 213.868 213.72 229.256 213.72 248.239C213.72 255.448 211.095 262.127 206.641 267.653L246.859 284.785L287.929 214.808C277.247 208.624 270.224 198.2 270.224 186.371C270.224 167.388 288.294 152 310.584 152Z" fill="url(#paint4_linear_0_4)"/>
<g id="Union (Stroke)" filter="url(#filter3_dii_0_4)">
<path d="M399.376 418.969V426.969H221.792V418.969H399.376ZM480.168 248.239C480.168 234.832 466.933 221.868 447.808 221.868C428.683 221.868 415.448 234.832 415.448 248.239C415.448 253.443 417.32 258.388 420.741 262.635L427.373 270.868L370.972 294.903L322.248 211.915L329.218 207.883C337.921 202.848 342.944 194.826 342.944 186.371C342.944 172.964 329.709 160 310.584 160C291.459 160 278.224 172.964 278.224 186.371C278.224 194.828 283.243 202.852 291.936 207.885L298.901 211.916L250.197 294.902L193.775 270.868L200.412 262.634C203.842 258.377 205.72 253.435 205.72 248.239C205.72 234.832 192.485 221.868 173.36 221.868C154.235 221.868 141 234.832 141 248.239C141 258.844 149.065 268.971 162.138 272.933L162.764 273.116L166.817 274.27L213.848 414.448C214.523 416.461 217.306 418.969 221.792 418.969V426.969L221.119 426.957C214.416 426.72 208.57 422.965 206.461 417.541L206.263 416.993L160.574 280.812C144.808 276.325 133.362 263.811 133.009 248.948L133 248.239C133 229.257 151.07 213.868 173.36 213.868L174.401 213.879C196.21 214.349 213.72 229.553 213.72 248.239L213.712 248.913C213.554 255.864 210.956 262.3 206.642 267.653L246.859 284.785L287.929 214.808C277.414 208.72 270.445 198.525 270.229 186.925L270.224 186.371C270.224 167.388 288.294 152 310.584 152L311.626 152.011C333.435 152.481 350.944 167.685 350.944 186.371L350.938 186.925C350.723 198.528 343.744 208.721 333.224 214.808L374.309 284.785L414.511 267.653C410.199 262.301 407.612 255.862 407.455 248.913L407.448 248.239C407.448 229.257 425.517 213.868 447.808 213.868L448.85 213.879C470.658 214.349 488.168 229.553 488.168 248.239L488.159 248.949C487.805 263.816 476.351 276.329 460.578 280.812L414.905 416.993L414.707 417.541C412.598 422.965 406.752 426.72 400.049 426.957L399.376 426.969V418.969C403.861 418.969 406.645 416.461 407.32 414.448L454.334 274.269L458.391 273.116C471.84 269.294 480.168 259.014 480.168 248.239Z" fill="url(#paint5_linear_0_4)"/>
</g>
<g id="Rectangle 346278327" filter="url(#filter4_di_0_4)">
<rect x="225.686" y="352.805" width="46.3432" height="51.4925" rx="23.1716" fill="url(#paint6_linear_0_4)"/>
</g>
<g id="Rectangle 346278328" filter="url(#filter5_di_0_4)">
<rect x="284.388" y="332.208" width="50.4626" height="72.0894" rx="25.2313" fill="url(#paint7_linear_0_4)"/>
</g>
<g id="Rectangle 346278329" filter="url(#filter6_di_0_4)">
<rect x="347.209" y="306.461" width="46.3432" height="97.8357" rx="23.1716" fill="url(#paint8_linear_0_4)"/>
</g>
</g>
</g>
<defs>
<filter id="filter0_diin_0_4" x="157.434" y="411.357" width="304.132" height="89.9342" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2"/>
<feGaussianBlur stdDeviation="0.7"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-4" dy="-1"/>
<feGaussianBlur stdDeviation="0.8"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_4" result="effect3_innerShadow_0_4"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="7100" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect3_innerShadow_0_4" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect4_noise_0_4">
<feMergeNode in="effect3_innerShadow_0_4" />
<feMergeNode in="color1" />
</feMerge>
<feBlend mode="normal" in="effect4_noise_0_4" in2="effect1_dropShadow_0_4" result="effect4_noise_0_4"/>
</filter>
<filter id="filter1_diin_0_4" x="72.1379" y="54.0711" width="476.724" height="525.258" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="7"/>
<feGaussianBlur stdDeviation="3.35"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="1"/>
<feGaussianBlur stdDeviation="0.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-4"/>
<feGaussianBlur stdDeviation="0.65"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.137092 0 0 0 0 0.147643 0 0 0 0 0.348126 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_4" result="effect3_innerShadow_0_4"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="5662" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect3_innerShadow_0_4" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect4_noise_0_4">
<feMergeNode in="effect3_innerShadow_0_4" />
<feMergeNode in="color1" />
</feMerge>
<feBlend mode="normal" in="effect4_noise_0_4" in2="effect1_dropShadow_0_4" result="effect4_noise_0_4"/>
</filter>
<filter id="filter2_iin_0_4" x="274" y="462.8" width="74.6" height="54.8" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="-2"/>
<feGaussianBlur stdDeviation="0.6"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.0313726 0 0 0 0 0.054902 0 0 0 0 0.156863 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="2"/>
<feGaussianBlur stdDeviation="0.8"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect1_innerShadow_0_4" result="effect2_innerShadow_0_4"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="7326" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect2_innerShadow_0_4" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect3_noise_0_4">
<feMergeNode in="effect2_innerShadow_0_4" />
<feMergeNode in="color1" />
</feMerge>
</filter>
<filter id="filter3_dii_0_4" x="129" y="150.8" width="363.168" height="284.169" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="-3"/>
<feGaussianBlur stdDeviation="0.6"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="1"/>
<feGaussianBlur stdDeviation="0.2"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_4" result="effect3_innerShadow_0_4"/>
</filter>
<filter id="filter4_di_0_4" x="221.686" y="350.805" width="54.3432" height="61.4925" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.733333 0 0 0 0 0.352941 0 0 0 0 0.0196078 0 0 0 1 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-2"/>
<feGaussianBlur stdDeviation="1.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.843137 0 0 0 0 0.639216 0 0 0 0 0.380392 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
</filter>
<filter id="filter5_di_0_4" x="280.388" y="330.208" width="58.4626" height="82.0894" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.733333 0 0 0 0 0.352941 0 0 0 0 0.0196078 0 0 0 1 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-2"/>
<feGaussianBlur stdDeviation="1.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.843137 0 0 0 0 0.639216 0 0 0 0 0.380392 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
</filter>
<filter id="filter6_di_0_4" x="343.209" y="304.461" width="54.3432" height="107.836" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.733333 0 0 0 0 0.352941 0 0 0 0 0.0196078 0 0 0 1 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-2"/>
<feGaussianBlur stdDeviation="1.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.843137 0 0 0 0 0.639216 0 0 0 0 0.380392 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
</filter>
<linearGradient id="paint0_linear_0_4" x1="310.5" y1="52" x2="310.5" y2="569" gradientUnits="userSpaceOnUse">
<stop stop-color="#14151A"/>
<stop offset="1" stop-color="#0F1258"/>
</linearGradient>
<linearGradient id="paint1_linear_0_4" x1="96" y1="455" x2="408.5" y2="464.5" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFFCEC"/>
<stop offset="0.548077" stop-color="#C29040"/>
<stop offset="1" stop-color="#FFFCEC"/>
</linearGradient>
<linearGradient id="paint2_linear_0_4" x1="113.5" y1="148" x2="431" y2="520.5" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFFCEC"/>
<stop offset="0.115385" stop-color="#FFFCEC"/>
<stop offset="0.50517" stop-color="#C29040"/>
<stop offset="1" stop-color="#E0B678"/>
</linearGradient>
<linearGradient id="paint3_linear_0_4" x1="311" y1="424.409" x2="311" y2="516" gradientUnits="userSpaceOnUse">
<stop stop-color="#C29040"/>
<stop offset="0.5" stop-color="white"/>
<stop offset="1" stop-color="#E9A943"/>
</linearGradient>
<linearGradient id="paint4_linear_0_4" x1="310.584" y1="152" x2="310.584" y2="426.969" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFD2E2"/>
<stop offset="1" stop-color="#FFC35A"/>
</linearGradient>
<linearGradient id="paint5_linear_0_4" x1="310.584" y1="152" x2="310.584" y2="426.969" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFFCEC"/>
<stop offset="0.461538" stop-color="#C29040"/>
<stop offset="1" stop-color="#E8C671"/>
</linearGradient>
<linearGradient id="paint6_linear_0_4" x1="248.858" y1="352.805" x2="248.858" y2="404.297" gradientUnits="userSpaceOnUse">
<stop offset="0.331731" stop-color="white"/>
<stop offset="1" stop-color="#FFDFEA"/>
</linearGradient>
<linearGradient id="paint7_linear_0_4" x1="309.619" y1="332.208" x2="309.619" y2="404.297" gradientUnits="userSpaceOnUse">
<stop offset="0.331731" stop-color="white"/>
<stop offset="1" stop-color="#FFDFEA"/>
</linearGradient>
<linearGradient id="paint8_linear_0_4" x1="370.38" y1="306.461" x2="370.38" y2="404.297" gradientUnits="userSpaceOnUse">
<stop offset="0.331731" stop-color="white"/>
<stop offset="1" stop-color="#FFDFEA"/>
</linearGradient>
</defs>
</svg>
`,p0=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="524.4" height="524.7" viewBox="0 0 524.4 524.7" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group 2147220999">
<circle id="Ellipse 16061" cx="261.408" cy="255.5" r="255.5" fill="url(#paint0_linear_0_22)"/>
<g id="Vector 14048" filter="url(#filter0_diin_0_22)">
<path d="M104.908 453L213.898 388.233C243.181 370.831 279.634 370.831 308.917 388.233L417.908 453" stroke-width="10" stroke="url(#paint1_linear_0_22)"/>
</g>
<g id="Ellipse 16058 (Stroke)" filter="url(#filter1_diin_0_22)">
<path d="M507.7 255.5C507.7 119.914 397.786 10 262.2 10C126.614 10 16.7 119.914 16.7 255.5C16.7 391.086 126.614 501 262.2 501V511C121.091 511 6.7 396.609 6.7 255.5C6.7 114.391 121.091 0 262.2 0C403.309 0 517.7 114.391 517.7 255.5C517.7 396.609 403.309 511 262.2 511V501C397.786 501 507.7 391.086 507.7 255.5Z" fill="url(#paint2_linear_0_22)"/>
</g>
</g>
<defs>
<filter id="filter0_diin_0_22" x="98.3532" y="369.182" width="326.109" height="96.1168" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_22"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2"/>
<feGaussianBlur stdDeviation="0.7"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_22"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-4" dy="-1"/>
<feGaussianBlur stdDeviation="0.8"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_22" result="effect3_innerShadow_0_22"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="7100" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect3_innerShadow_0_22" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect4_noise_0_22">
<feMergeNode in="effect3_innerShadow_0_22" />
<feMergeNode in="color1" />
</feMerge>
<feBlend mode="normal" in="effect4_noise_0_22" in2="effect1_dropShadow_0_22" result="effect4_noise_0_22"/>
</filter>
<filter id="filter1_diin_0_22" x="0" y="-1.3" width="524.4" height="526" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="7"/>
<feGaussianBlur stdDeviation="3.35"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_22"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="1"/>
<feGaussianBlur stdDeviation="0.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_22"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-4"/>
<feGaussianBlur stdDeviation="0.65"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.137255 0 0 0 0 0.14902 0 0 0 0 0.34902 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_22" result="effect3_innerShadow_0_22"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="9993" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="0 0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect3_innerShadow_0_22" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect4_noise_0_22">
<feMergeNode in="effect3_innerShadow_0_22" />
<feMergeNode in="color1" />
</feMerge>
<feBlend mode="normal" in="effect4_noise_0_22" in2="effect1_dropShadow_0_22" result="effect4_noise_0_22"/>
</filter>
<linearGradient id="paint0_linear_0_22" x1="261.408" y1="0" x2="261.408" y2="511" gradientUnits="userSpaceOnUse">
<stop/>
<stop offset="1" stop-color="#0F1258"/>
</linearGradient>
<linearGradient id="paint1_linear_0_22" x1="31.7666" y1="416.655" x2="367.888" y2="426.937" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFF0EC"/>
<stop offset="0.548077" stop-color="#CA583E"/>
<stop offset="1" stop-color="#FFF0EC"/>
</linearGradient>
<linearGradient id="paint2_linear_0_22" x1="112.908" y1="56" x2="429.908" y2="440" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFF0EC"/>
<stop offset="0.1246" stop-color="#FFF0EC"/>
<stop offset="0.5" stop-color="#CA583E"/>
<stop offset="1" stop-color="#DF6773"/>
</linearGradient>
</defs>
</svg>
`,V4=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="66.1775" height="66" viewBox="0 0 66.1775 66" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group 2147221015" filter="url(#filter0)">
<g id="Group 2147221014" filter="url(#filter1)">
<path id="Vector" d="M28.6631 57.9999H16.5402C10.1671 57.9999 5 52.8347 5 46.4598V36.9976C5 30.6246 10.1671 25.4574 16.5402 25.4574H28.6631C35.0361 25.4574 40.2033 30.6246 40.2033 36.9976V46.4598C40.2033 52.8347 35.0381 57.9999 28.6631 57.9999Z" fill="url(#paint0_linear_0_16)"/>
<path id="Vector_2" d="M22.6028 23.0823C16.2297 23.0823 11.0626 17.9152 11.0626 11.5421C11.0606 5.16713 16.2278 0 22.6028 0C28.9758 0 34.1429 5.16713 34.1429 11.5402C34.1429 17.9152 28.9758 23.0823 22.6028 23.0823Z" fill="url(#paint1_linear_0_16)"/>
<path id="Vector_3" d="M49.1021 29.6406C44.0044 29.6406 39.8734 25.5077 39.8734 20.4119C39.8734 15.3142 44.0064 11.1832 49.1021 11.1832C54.1998 11.1832 58.3308 15.3162 58.3308 20.4119C58.3308 25.5077 54.1978 29.6406 49.1021 29.6406Z" fill="url(#paint2_linear_0_16)"/>
<path id="Vector_4" d="M51.6373 31.9752H46.5666C45.3221 31.9752 44.1259 32.174 43.0029 32.5386C43.4428 33.9472 43.6782 35.4444 43.6782 36.9977V46.4598C43.6782 50.1142 42.3642 53.4676 40.1839 56.0744C42.0131 57.2899 44.205 58 46.5666 58H51.6373C58.0104 58 63.1775 52.8328 63.1775 46.4598V43.5154C63.1775 37.1424 58.0104 31.9752 51.6373 31.9752Z" fill="url(#paint3_linear_0_16)"/>
</g>
</g>
<defs>
<filter id="filter0" x="-2.49988" y="0"  width="60.7775" height="60.8" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="-2"/>
<feGaussianBlur stdDeviation="0.6"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_0_16"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="2"/>
<feGaussianBlur stdDeviation="0.8"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect1_innerShadow_0_16" result="effect2_innerShadow_0_16"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="5446" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect2_innerShadow_0_16" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect3_noise_0_16">
<feMergeNode in="effect2_innerShadow_0_16" />
<feMergeNode in="color1" />
</feMerge>
</filter>
<filter id="filter1" x="-2.49988" y="0"  width="66.1775" height="66" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_16"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_16" result="shape"/>
</filter>
<linearGradient id="paint0_linear_0_16" x1="22.6016" y1="25.4574" x2="22.6016" y2="57.9999" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="#CA583E"/>
</linearGradient>
<linearGradient id="paint1_linear_0_16" x1="22.6028" y1="0" x2="22.6028" y2="23.0823" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="#CA583E"/>
</linearGradient>
<linearGradient id="paint2_linear_0_16" x1="49.1021" y1="11.1832" x2="49.1021" y2="29.6406" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="#CA583E"/>
</linearGradient>
<linearGradient id="paint3_linear_0_16" x1="51.6807" y1="31.9752" x2="51.6807" y2="58" gradientUnits="userSpaceOnUse">
<stop stop-color="white"/>
<stop offset="1" stop-color="#CA583E"/>
</linearGradient>
</defs>
</svg>
`,io=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="335.427" height="309.353" viewBox="0 0 335.427 309.353" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group 2147221064">
<circle id="Ellipse 16075" cx="145" cy="160" r="141" fill="url(#paint0_linear_0_4)"/>
<g id="Ellipse 16072" filter="url(#filter0_dii_0_4)">
<circle cx="145" cy="160.353" r="137" stroke-width="8" stroke="url(#paint1_linear_0_4)" shape-rendering="crispEdges"/>
</g>
<g id="Vector" filter="url(#filter1_di_0_4)">
<path d="M277.356 7.37338C282.075 5.97496 287.154 6.50818 291.478 8.85578C295.801 11.2034 299.015 15.1731 300.412 19.8921C300.686 20.8127 301.053 21.9724 301.512 23.3711C302.933 22.9935 304.104 22.669 305.026 22.3976C309.717 21.0184 314.762 21.5468 319.065 23.8679C323.367 26.189 326.579 30.1153 328.002 34.7935C329.425 39.4717 328.945 44.5238 326.666 48.8518C324.387 53.1799 320.493 56.4342 315.83 57.9075L279.966 68.5424C279.022 68.8221 278.006 68.7154 277.142 68.2459C276.277 67.7764 275.634 66.9824 275.355 66.0386L264.741 30.1713C263.43 25.4772 264.019 20.4549 266.378 16.189C268.738 11.9231 272.683 8.75774 277.356 7.37338Z" fill-rule="evenodd" clip-rule="evenodd" fill="url(#paint2_linear_0_4)"/>
</g>
<g id="Subtract" filter="url(#filter2_di_0_4)">
<path d="M221.211 147.341C228.717 143.433 237.947 147.416 238.757 155.845C242.068 190.903 224.338 226.056 191.201 243.306C158.064 260.556 119.05 254.941 92.2812 232.095L92.2314 232.12C85.792 226.622 87.8227 216.778 95.3291 212.87L221.211 147.341ZM109.456 126.304C112.817 126.249 115.909 128.091 117.478 131.104C119.046 134.116 118.781 137.706 116.809 140.428L87.7812 180.646C85.1016 184.3 80.1638 185.426 76.1934 183.225C72.2233 181.023 70.5758 176.17 72.3008 172.008L81.5488 149.744L58.0322 144.6C53.6336 143.625 50.603 139.491 51.0771 134.976L51.1025 135.025C51.5767 130.51 55.306 127.063 59.8623 127.014L109.456 126.304ZM171.15 69.0186C173.83 65.364 178.767 64.2372 182.737 66.4385C186.708 68.6397 188.356 73.4935 186.631 77.6553L186.706 77.6797L177.356 99.8701L200.873 105.015C205.272 105.989 208.302 110.124 207.828 114.639C207.354 119.153 203.625 122.601 199.069 122.65L149.476 123.359C146.115 123.414 143.021 121.573 141.453 118.561C139.885 115.548 140.15 111.957 142.123 109.235L171.15 69.0186Z" fill="url(#paint3_linear_0_4)"/>
</g>
</g>
<defs>
<filter id="filter0_dii_0_4" x="0" y="18.1525" width="290" height="291.2" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="-3"/>
<feGaussianBlur stdDeviation="0.6"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.95 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="1"/>
<feGaussianBlur stdDeviation="0.2"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_4" result="effect3_innerShadow_0_4"/>
</filter>
<filter id="filter1_di_0_4" x="260.057" y="4.60843" width="72.7487" height="72.0869" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.580392 0 0 0 0 0.0745098 0 0 0 0 0.0392157 0 0 0 1 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-2"/>
<feGaussianBlur stdDeviation="1.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.843137 0 0 0 0 0.639216 0 0 0 0 0.380392 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
</filter>
<filter id="filter2_di_0_4" x="47.0283" y="63.3154" width="196.122" height="198.076" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.580392 0 0 0 0 0.0745098 0 0 0 0 0.0392157 0 0 0 1 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-2"/>
<feGaussianBlur stdDeviation="1.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.843137 0 0 0 0 0.639216 0 0 0 0 0.380392 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
</filter>
<linearGradient id="paint0_linear_0_4" x1="145" y1="19" x2="145" y2="301" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFE1FD"/>
<stop offset="1" stop-color="#F079B3"/>
</linearGradient>
<linearGradient id="paint1_linear_0_4" x1="145" y1="19.3525" x2="145" y2="301.353" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFF0EC"/>
<stop offset="0.533654" stop-color="#CA583E"/>
<stop offset="1" stop-color="#DF6773"/>
</linearGradient>
<linearGradient id="paint2_linear_0_4" x1="305.298" y1="16.3598" x2="277.128" y2="68.2387" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFE8E5"/>
<stop offset="0.504808" stop-color="white"/>
<stop offset="1" stop-color="#FFDBD7"/>
</linearGradient>
<linearGradient id="paint3_linear_0_4" x1="145.089" y1="65.3154" x2="145.089" y2="253.392" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFE8E5"/>
<stop offset="0.504808" stop-color="white"/>
<stop offset="1" stop-color="#FFDBD7"/>
</linearGradient>
</defs>
</svg>
`,si=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="621" height="621" viewBox="0 0 621 621" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="&#231;&#173;&#150;&#231;&#149;&#165;&#228;&#186;&#164;&#230;&#152;&#147;&#232;&#190;&#190;&#228;&#186;&#186;Lv.3">
<path id="Vector" d="M239.001 79.0331C245.277 78.9572 251.434 77.3074 256.908 74.2349L291.708 54.7004C303.111 48.2996 317.024 48.2991 328.428 54.699L363.249 74.2419C368.722 77.3136 374.879 78.9629 381.155 79.0387L421.035 79.5203C434.106 79.6781 446.151 86.6284 452.829 97.8652L473.248 132.226C476.448 137.61 480.944 142.107 486.328 145.307L520.665 165.718C531.891 172.391 538.839 184.423 539.006 197.481L539.519 237.433C539.599 243.691 541.244 249.83 544.303 255.289L563.835 290.145C570.22 301.538 570.219 315.431 563.833 326.823L544.3 361.672C541.239 367.133 539.593 373.273 539.513 379.533L539.002 419.475C538.835 432.533 531.889 444.564 520.664 451.238L486.328 471.652C480.947 474.851 476.452 479.346 473.253 484.728L452.84 519.069C446.167 530.295 434.136 537.242 421.077 537.41L381.125 537.922C374.867 538.002 368.729 539.647 363.269 542.706L328.413 562.239C317.021 568.623 303.127 568.622 291.735 562.237L256.89 542.705C251.427 539.643 245.284 537.997 239.021 537.918L199.055 537.415C185.985 537.25 173.943 530.294 167.271 519.053L146.913 484.757C143.71 479.359 139.203 474.852 133.806 471.648L99.471 451.263C88.2269 444.588 81.2708 432.538 81.1126 419.463L80.6298 379.557C80.5538 373.281 78.904 367.124 75.8316 361.65L56.297 326.85C49.8963 315.447 49.8958 301.534 56.2956 290.131L75.8366 255.313C78.9096 249.837 80.5589 243.678 80.6335 237.4L81.1073 197.495C81.2626 184.412 88.2233 172.356 99.4755 165.68L133.797 145.317C139.197 142.113 143.707 137.605 146.912 132.206L167.295 97.8743C173.971 86.6302 186.02 79.6741 199.095 79.5159L239.001 79.0331Z" fill="url(#paint0_linear_0_4)"/>
<g id="Vector 14044" filter="url(#filter0_diin_0_4)">
<path d="M154 495L262.99 430.233C292.273 412.831 328.727 412.831 358.009 430.233L467 495" stroke-width="10" stroke="url(#paint1_linear_0_4)"/>
</g>
<g id="Vector_2" filter="url(#filter1_iin_0_4)">
<path d="M331.889 477.278C333.51 477.278 335.064 477.922 336.21 479.068C337.356 480.214 338 481.768 338 483.389V510.889C338 512.51 337.356 514.064 336.21 515.21C335.064 516.356 333.51 517 331.889 517H304.389C302.768 517 301.214 516.356 300.068 515.21C298.922 514.064 298.278 512.51 298.278 510.889V501.722H316.611C318.232 501.722 319.786 501.078 320.932 499.932C322.078 498.786 322.722 497.232 322.722 495.611V477.278H331.889ZM316.611 462C318.232 462 319.786 462.644 320.932 463.79C322.078 464.936 322.722 466.49 322.722 468.111V477.278H304.389C302.768 477.278 301.214 477.922 300.068 479.068C298.922 480.214 298.278 481.768 298.278 483.389V501.722H289.111C287.49 501.722 285.936 501.078 284.79 499.932C283.644 498.786 283 497.232 283 495.611V468.111C283 466.49 283.644 464.936 284.79 463.79C285.936 462.644 287.49 462 289.111 462H316.611ZM316.611 483.389V495.611H304.389V483.389H316.611Z" fill="url(#paint2_linear_0_4)"/>
</g>
<g id="Vector (Stroke)" filter="url(#filter2_diin_0_4)">
<path d="M164.512 97.1606C171.631 85.1704 184.48 77.7527 198.423 77.5839L237.416 77.1125C243.899 77.034 250.264 75.3799 255.961 72.2978L256.51 71.996L290.515 52.9079C302.674 46.0825 317.511 46.0818 329.671 52.9063L363.697 72.0025C369.533 75.2781 376.098 77.037 382.79 77.1178L421.758 77.5882C435.696 77.7566 448.541 85.1685 455.661 97.1509L475.616 130.728C479.028 136.469 483.822 141.265 489.563 144.678L523.119 164.625C535.09 171.74 542.498 184.57 542.677 198.495L543.177 237.538L543.19 238.163C543.374 244.619 545.119 250.939 548.28 256.579L567.367 290.642C574.175 302.791 574.174 317.606 567.365 329.754L548.276 363.81L547.975 364.357C544.904 370.042 543.255 376.389 543.172 382.856L542.673 421.888L542.659 422.54C542.262 436.212 534.9 448.754 523.117 455.759L489.564 475.708L489.028 476.032C483.527 479.42 478.926 484.092 475.621 489.651L455.672 523.211C448.668 534.995 436.126 542.357 422.453 542.755L421.802 542.768L382.759 543.27C376.085 543.355 369.539 545.109 363.717 548.372L329.655 567.459C317.696 574.16 303.154 574.264 291.115 567.771L290.544 567.457L256.491 548.37C250.847 545.207 244.524 543.461 238.063 543.278L237.437 543.266L198.381 542.774C184.661 542.601 172.003 535.41 164.825 523.752L164.488 523.194L144.596 489.682C141.287 484.107 136.673 479.422 131.156 476.028L130.619 475.704L97.0688 455.785C85.2659 448.778 77.8937 436.217 77.5052 422.527L77.4921 421.874L77.0207 382.881C76.9422 376.398 75.288 370.033 72.206 364.336L71.9042 363.787L52.8161 329.782C46.0972 317.813 45.9916 303.249 52.4996 291.198L52.8145 290.626L71.9086 256.604C75.1855 250.765 76.9443 244.197 77.0238 237.502L77.4869 198.511C77.6527 184.56 85.0753 171.704 97.0739 164.585L130.61 144.688C136.368 141.272 141.177 136.465 144.595 130.708L164.512 97.1606ZM198.544 87.5836C188.087 87.7102 178.45 93.2735 173.111 102.266L153.194 135.813C148.921 143.01 142.91 149.018 135.713 153.289L102.177 173.185C93.1776 178.525 87.6106 188.167 87.4864 198.63L87.0232 237.621C86.9238 245.99 84.7256 254.2 80.6296 261.498L61.5356 295.52C56.4171 304.64 56.4177 315.768 61.5369 324.888L80.6238 358.891C84.7193 366.187 86.9185 374.395 87.0197 382.761L87.4918 421.753C87.6183 432.21 93.1817 441.847 102.174 447.186L135.725 467.105C142.918 471.376 148.926 477.383 153.196 484.577L173.087 518.09C178.423 527.079 188.054 532.643 198.507 532.774L237.563 533.267C245.911 533.372 254.099 535.565 261.381 539.647L295.433 558.734C304.544 563.841 315.655 563.841 324.767 558.736L358.829 539.648C366.107 535.57 374.289 533.377 382.631 533.27L421.674 532.769C432.117 532.635 441.74 527.079 447.077 518.101L467.025 484.542C471.289 477.369 477.28 471.376 484.453 467.112L518.006 447.163C526.984 441.826 532.539 432.203 532.673 421.76L533.172 382.728C533.279 374.384 535.473 366.198 539.553 358.919L558.642 324.864C563.749 315.753 563.75 304.642 558.644 295.53L539.556 261.468C535.478 254.19 533.286 246.008 533.179 237.666L532.678 198.623C532.544 188.18 526.987 178.557 518.009 173.22L484.454 153.274C477.277 149.009 471.284 143.014 467.019 135.837L447.065 102.26C441.724 93.2731 432.091 87.7144 421.637 87.5881L382.669 87.1178C374.304 87.0167 366.098 84.8178 358.803 80.7235L324.777 61.6274C315.657 56.5089 304.529 56.5095 295.41 61.6287L261.406 80.7156C254.11 84.8111 245.902 87.0103 237.536 87.1115L198.544 87.5836Z" fill="url(#paint3_linear_0_4)"/>
</g>
<g id="Group 2147221032">
<g id="Group 2147221022">
<path id="Star 4" d="M305.539 131.206C308.135 127.305 313.865 127.305 316.461 131.206L364.85 203.913C366.088 205.772 368.186 206.874 370.419 206.837L469.305 205.216C474.719 205.127 477.904 211.265 474.713 215.64L425.491 283.135C423.811 285.438 423.811 288.562 425.491 290.865L474.713 358.36C477.904 362.735 474.719 368.873 469.305 368.784L370.419 367.163C368.186 367.126 366.088 368.228 364.85 370.087L316.461 442.794C313.865 446.695 308.135 446.695 305.539 442.794L257.15 370.087C255.912 368.228 253.814 367.126 251.581 367.163L152.695 368.784C147.281 368.873 144.096 362.735 147.287 358.36L196.509 290.865C198.189 288.562 198.189 285.438 196.509 283.135L147.287 215.64C144.096 211.265 147.281 205.127 152.695 205.216L251.581 206.837C253.814 206.874 255.912 205.772 257.15 203.913L305.539 131.206Z" fill="url(#paint4_linear_0_4)"/>
</g>
<g id="Vector_3" filter="url(#filter3_di_0_4)">
<path d="M260.579 332.907C255.478 335.434 249.801 330.711 251.357 325.236L264.108 280.354L222.89 250.977C217.878 247.405 220.101 239.52 226.24 239.091L281.935 235.202L305.042 190.521C307.483 185.801 314.23 185.79 316.686 190.502L339.985 235.202L395.674 239.091C401.814 239.52 404.037 247.406 399.023 250.978L357.789 280.354L370.548 325.261C372.102 330.732 366.433 335.454 361.333 332.936L310.846 308.009L260.579 332.907Z" fill="url(#paint5_linear_0_4)"/>
</g>
<g id="Star 5 (Stroke)" filter="url(#filter4_dii_0_4)">
<path d="M305.539 131.205C308.135 127.305 313.865 127.305 316.461 131.205L364.851 203.913C366.088 205.772 368.186 206.874 370.419 206.837L469.306 205.216C474.72 205.127 477.903 211.266 474.713 215.641L425.491 283.135C423.812 285.438 423.812 288.562 425.491 290.865L474.713 358.36C477.903 362.735 474.72 368.873 469.306 368.784L370.419 367.163C368.186 367.127 366.088 368.228 364.851 370.087L316.461 442.795L316.209 443.149C313.597 446.577 308.403 446.577 305.791 443.149L305.539 442.795L257.149 370.087C255.912 368.228 253.814 367.127 251.581 367.163L152.694 368.784C147.28 368.873 144.097 362.735 147.287 358.36L196.509 290.865C198.136 288.634 198.187 285.632 196.661 283.353L196.509 283.135L147.287 215.641C144.097 211.266 147.28 205.127 152.694 205.216L251.581 206.837C253.675 206.871 255.649 205.905 256.907 204.252L257.149 203.913L305.539 131.205ZM263.81 208.345C261.063 212.471 256.405 214.917 251.449 214.836L155.454 213.262L202.973 278.421C206.701 283.533 206.701 290.467 202.973 295.579L155.454 360.738L251.449 359.164L251.913 359.163C256.54 359.234 260.861 361.504 263.546 365.273L263.81 365.656L311 436.56L358.19 365.656L358.454 365.273C361.139 361.504 365.46 359.234 370.087 359.163L370.551 359.164L466.545 360.738L419.027 295.579C415.299 290.467 415.299 283.533 419.027 278.421L466.545 213.262L370.551 214.836C365.595 214.917 360.937 212.471 358.19 208.345L311 137.44L263.81 208.345Z" fill="url(#paint6_linear_0_4)"/>
</g>
<g id="Vector 14052 (Stroke)" filter="url(#filter5_dii_0_4)">
<path d="M211.346 147.008C212.998 145.542 215.526 145.693 216.992 147.346L244.492 178.346C245.958 179.998 245.807 182.526 244.154 183.992C242.502 185.458 239.974 185.307 238.508 183.654L211.008 152.654C209.542 151.002 209.693 148.474 211.346 147.008Z" fill="url(#paint7_linear_0_4)"/>
</g>
<g id="Vector 14053 (Stroke)" filter="url(#filter6_dii_0_4)">
<path d="M410.154 147.008C408.502 145.542 405.974 145.693 404.508 147.346L377.008 178.346C375.542 179.998 375.693 182.526 377.346 183.992C378.998 185.458 381.526 185.307 382.992 183.654L410.492 152.654C411.958 151.002 411.807 148.474 410.154 147.008Z" fill="url(#paint8_linear_0_4)"/>
</g>
</g>
</g>
<defs>
<filter id="filter0_diin_0_4" x="147.446" y="411.182" width="326.109" height="96.1168" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="2"/>
<feGaussianBlur stdDeviation="0.7"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-4" dy="-1"/>
<feGaussianBlur stdDeviation="0.8"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_4" result="effect3_innerShadow_0_4"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="7100" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect3_innerShadow_0_4" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect4_noise_0_4">
<feMergeNode in="effect3_innerShadow_0_4" />
<feMergeNode in="color1" />
</feMerge>
<feBlend mode="normal" in="effect4_noise_0_4" in2="effect1_dropShadow_0_4" result="effect4_noise_0_4"/>
</filter>
<filter id="filter1_iin_0_4" x="282" y="460.8" width="57.6" height="57.8" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="-2"/>
<feGaussianBlur stdDeviation="0.6"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.0313726 0 0 0 0 0.054902 0 0 0 0 0.156863 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="shape" result="effect1_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="2"/>
<feGaussianBlur stdDeviation="0.8"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect1_innerShadow_0_4" result="effect2_innerShadow_0_4"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="981" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect2_innerShadow_0_4" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect3_noise_0_4">
<feMergeNode in="effect2_innerShadow_0_4" />
<feMergeNode in="color1" />
</feMerge>
</filter>
<filter id="filter2_diin_0_4" x="40.9965" y="46.4884" width="538.176" height="539.776" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="7"/>
<feGaussianBlur stdDeviation="3.35"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="1"/>
<feGaussianBlur stdDeviation="0.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-4"/>
<feGaussianBlur stdDeviation="0.65"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.137255 0 0 0 0 0.14902 0 0 0 0 0.34902 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_4" result="effect3_innerShadow_0_4"/>
<feTurbulence type="fractalNoise" baseFrequency="5 5" stitchTiles="stitch" numOctaves="3" result="noise" seed="8824" />
<feColorMatrix in="noise" type="luminanceToAlpha" result="alphaNoise" />
<feComponentTransfer in="alphaNoise" result="coloredNoise1">
<feFuncA type="discrete" tableValues="0 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 "/>
</feComponentTransfer>
<feComposite operator="in" in2="effect3_innerShadow_0_4" in="coloredNoise1" result="noise1Clipped" />
<feFlood flood-color="rgba(0, 0, 0, 0.25)" result="color1Flood" />
<feComposite operator="in" in2="noise1Clipped" in="color1Flood" result="color1" />
<feMerge result="effect4_noise_0_4">
<feMergeNode in="effect3_innerShadow_0_4" />
<feMergeNode in="color1" />
</feMerge>
<feBlend mode="normal" in="effect4_noise_0_4" in2="effect1_dropShadow_0_4" result="effect4_noise_0_4"/>
</filter>
<filter id="filter3_di_0_4" x="216.128" y="184.975" width="189.658" height="156.657" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.0470588 0 0 0 0 0.0392157 0 0 0 0 0.27451 0 0 0 0.6 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="-2"/>
<feGaussianBlur stdDeviation="1.55"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0.321569 0 0 0 0 0.152941 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
</filter>
<filter id="filter4_dii_0_4" x="142.015" y="127.08" width="337.97" height="326.64" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="-3"/>
<feGaussianBlur stdDeviation="0.6"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="1"/>
<feGaussianBlur stdDeviation="0.2"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_4" result="effect3_innerShadow_0_4"/>
</filter>
<filter id="filter5_dii_0_4" x="206" y="144.8" width="43.4998" height="48.1998" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1" dy="-3"/>
<feGaussianBlur stdDeviation="0.6"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="2" dy="1"/>
<feGaussianBlur stdDeviation="0.2"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_4" result="effect3_innerShadow_0_4"/>
</filter>
<filter id="filter6_dii_0_4" x="372" y="145.6" width="43.4998" height="47.3998" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dy="4"/>
<feGaussianBlur stdDeviation="2"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_0_4"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_0_4" result="shape"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="-1"/>
<feGaussianBlur stdDeviation="0.6"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0"/>
<feBlend mode="normal" in2="shape" result="effect2_innerShadow_0_4"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset dx="1" dy="-1"/>
<feGaussianBlur stdDeviation="0.2"/>
<feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/>
<feColorMatrix type="matrix" values="0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 0 0 0 1 0"/>
<feBlend mode="normal" in2="effect2_innerShadow_0_4" result="effect3_innerShadow_0_4"/>
</filter>
<linearGradient id="paint0_linear_0_4" x1="309.707" y1="57.5985" x2="309.707" y2="562.587" gradientUnits="userSpaceOnUse">
<stop stop-color="#14151A"/>
<stop offset="1" stop-color="#0F1258"/>
</linearGradient>
<linearGradient id="paint1_linear_0_4" x1="80.8591" y1="458.655" x2="416.981" y2="468.937" gradientUnits="userSpaceOnUse">
<stop stop-color="#DFE2FF"/>
<stop offset="0.548077" stop-color="#695EFF"/>
<stop offset="1" stop-color="#DFE2FF"/>
</linearGradient>
<linearGradient id="paint2_linear_0_4" x1="310.5" y1="431" x2="310.5" y2="517" gradientUnits="userSpaceOnUse">
<stop stop-color="#695EFF"/>
<stop offset="0.461538" stop-color="white"/>
<stop offset="1" stop-color="#695EFF"/>
</linearGradient>
<linearGradient id="paint3_linear_0_4" x1="62.2256" y1="60.3301" x2="376.03" y2="556.311" gradientUnits="userSpaceOnUse">
<stop stop-color="#DFE2FF"/>
<stop offset="0.221154" stop-color="#DFE2FF"/>
<stop offset="0.485577" stop-color="#695EFF"/>
<stop offset="1" stop-color="#B2B2FF"/>
</linearGradient>
<linearGradient id="paint4_linear_0_4" x1="311" y1="123" x2="311" y2="451" gradientUnits="userSpaceOnUse">
<stop stop-color="#7FFDFF"/>
<stop offset="0.403846" stop-color="#8C6FFF"/>
<stop offset="1" stop-color="#2F22FF"/>
</linearGradient>
<linearGradient id="paint5_linear_0_4" x1="310.96" y1="179.298" x2="310.96" y2="339.48" gradientUnits="userSpaceOnUse">
<stop offset="0.0336538" stop-color="#EBEDFF"/>
<stop offset="0.442308" stop-color="white"/>
<stop offset="0.961538" stop-color="#DFE2FF"/>
</linearGradient>
<linearGradient id="paint6_linear_0_4" x1="311" y1="128.28" x2="311" y2="445.72" gradientUnits="userSpaceOnUse">
<stop stop-color="#DFE2FF"/>
<stop offset="0.461538" stop-color="#695EFF"/>
<stop offset="1" stop-color="#B2B2FF"/>
</linearGradient>
<linearGradient id="paint7_linear_0_4" x1="227.75" y1="146" x2="227.75" y2="185" gradientUnits="userSpaceOnUse">
<stop stop-color="#DFE2FF"/>
<stop offset="0.461538" stop-color="#695EFF"/>
<stop offset="1" stop-color="#B2B2FF"/>
</linearGradient>
<linearGradient id="paint8_linear_0_4" x1="393.75" y1="146" x2="393.75" y2="185" gradientUnits="userSpaceOnUse">
<stop stop-color="#DFE2FF"/>
<stop offset="0.461538" stop-color="#695EFF"/>
<stop offset="1" stop-color="#B2B2FF"/>
</linearGradient>
</defs>
</svg>
`,j4=new jr,ro=new Map;function nd(n,e,t=0,i=0){return ro.has(n)||ro.set(n,j4.parse(n.replace(/url\(#[^)]+\)/g,"#fff")).paths),ro.get(n)[e].subPaths.map(r=>r.getPoints(18).map(s=>new be(s.x+t,s.y+i)))}function kl(n,e=310.5){return n.map(t=>new be((t.x-e)/6.21,(e-t.y)/6.21))}function ut(n,e,t,i){return kl(nd(n,e,t,i)[0])}function br(n,e,t,i){return nd(n,e,t,i).map(r=>kl(r))}function m0(n){const e=new pn,t=113.8,i=20.48;return e.moveTo(-t+i,-t),e.lineTo(t-i,-t),e.quadraticCurveTo(t,-t,t,-t+i),e.lineTo(t,t-i),e.quadraticCurveTo(t,t,t-i,t),e.lineTo(-t+i,t),e.quadraticCurveTo(-t,t,-t,t-i),e.lineTo(-t,-t+i),e.quadraticCurveTo(-t,-t,-t+i,-t),kl(e.getPoints(10).map(r=>new be(310.1+.866025*(r.x+r.y),n+.5*(r.x-r.y))))}const Cs=[{name:"合约带单狂人",colors:[16758679,16760283,15286129],outline:ut(k4,0,66,66),line:ut(O4,0,147.45,409.18),plates:[m0(317.8),m0(249.8)],marks:br(H4,0,211,173.9),foot:[0,1,2].map(n=>ut(B4,n,278,460))},{name:"直播流量风暴",colors:[12044799,7986943,4268539],outline:ut(h0,0,41.3,54),line:ut(h0,1,41.3,54),plates:[ut(f0,0,180,124)],marks:[ut(f0,3,180,124)],foot:br(z4,0,248,480.8),holes:!0},{name:"现货收益之王",colors:[16762732,16771550,16755505],outline:ut(Sr,0),line:ut(Sr,1),plates:[ut(Sr,4)],marks:[6,7,8].map(n=>ut(Sr,n)),foot:br(Sr,3),holes:!0},{name:"社区人气爆棚",colors:[16756112,16764129,16334197],outline:ut(p0,0,49.09,55),line:ut(p0,1,49.09,55),plates:[ut(io,0,140,140)],marks:br(io,3,140,140),details:[ut(io,2,140,140)],foot:[0,1,2,3].map(n=>ut(V4,n,277,469))},{name:"策略交易达人",colors:[12696319,9688831,5649151],outline:ut(si,0),line:ut(si,1),plates:[ut(si,4)],marks:[ut(si,5)],details:[ut(si,7),ut(si,8)],foot:br(si,2)}],G4=`uniform float daylight,seated;
uniform vec3 gold,hi,lo;
uniform float kind;
uniform sampler2D shade;
varying vec3 P,N,V;
float sq(float x){return x*x;}
float gl(vec3 r,vec3 c,float w,float h){
 vec3 u=normalize(cross(vec3(.0,1.,.0),c));
 vec3 v=normalize(cross(c,u));
 return smoothstep(.02,.32,dot(r,c))*exp(-sq(sq(dot(r,u)/w))-sq(sq(dot(r,v)/h)));
}
float hash(vec2 p){
 vec3 p3=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
 p3+=dot(p3,p3.yzx+33.33);return fract((p3.x+p3.y)*p3.z);
}
vec3 lighting(vec3 r){
 vec3 k=vec3(.085,.106,.17)+vec3(.087,.086,.096)*(1.+r.y);
 k+=vec3(1.15,.99,.95)*gl(r,vec3(-.42,.52,.74),.32,.20);
 k+=vec3(.65,.81,1.12)*gl(r,vec3(-.88,.04,.43),.069,.60);
 k+=vec3(1.11,.92,.76)*gl(r,vec3(.84,.15,.53),.16,.76);
 k+=vec3(1.2,1.24,1.3)*gl(r,vec3(.18,.91,-.39),.68,.13);
 k+=vec3(.66,.56,.70)*gl(r,vec3(.08,-.72,.69),.89,.052);
 k+=vec3(.45,.56,.87)*gl(r,vec3(.81,-.27,-.52),.14,.6);
 k+=vec3(.89,.95,1.)*gl(r,vec3(-.81,.44,-.38),.14,.49);
 k+=vec3(.41,.37,.34)*gl(r,vec3(-.20,-.01,.98),.4,.66);
 return k;
}
void main(){
 vec3 n=normalize(N),v=normalize(V);
 vec2 p=P.xy;
 vec2 q=p-vec2(0.,kind>2.5?9.77:-1.17);
 if(kind<1.5)q=p;
 float a=atan(q.y,q.x), len=length(q);
 float grain=hash(floor(p*31.+P.z*10.))-.5;
 float satin=sin(p.y*38.+p.x*2.+sin(p.x*2.4));
 float phase=a*(kind<1.5?235.:149.)+1.27*sin(len*1.68+sin(a*19.))+2.1*sin(37.*a+len*.2)+1.85*sin(len*.53+13.*a)+1.35*sin(93.*a+len*.41);
 float wave=sin(phase)*.69+sin(phase*2.+len*.8)*.31;
 float micro=wave*clamp(1.6-fwidth(phase)*.25,.0,1.);
 vec3 R=reflect(-v,n);
 float F=pow(1.-max(.0,dot(n,v)),3.);
 vec3 color;
 if(kind<.5){
   // Milled sidewall and fine brushed metal on raised details.
   float rib=(1.-smoothstep(.0,.54,abs(n.z)))*smoothstep(30.,34.,max(abs(p.x),len))*(1.-smoothstep(1.94,2.33,abs(P.z)));
   float flute=sin(a*256.)*.5+.5;
   vec3 r=normalize(R+vec3(.008*satin,.018*grain+.014*satin,.0)+rib*.12*cos(a*256.)*vec3(n.z,0.,-n.x));
   vec3 L=lighting(r);
   float d=r.x-.48*r.y+.009*p.x+.007*p.y;
   float reflected=exp(-sq((d+.38)*4.))+.45*exp(-sq((d-.12)*11.));
   float inside=smoothstep(3.6,3.95,P.z);
   L+=(.078+.33*inside+.33*reflected)*smoothstep(.36,.98,n.z);
   L+=vec3(.26,.22,.18)*smoothstep(.25,.85,n.z)*(.5+.5*sin(8.*d+1.3));
   L+=.38*exp(-sq((r.x+r.y*.28-.45)*8.));
   L*=.79+.21*smoothstep(-.1,.32,n.z);
   float key=dot(n,normalize(vec3(-.47,.79,.62)));
   color=gold*(.115+.175*key+L*.79)+max(L-.92,0.)*.29;
   color*=1.+.055*grain+.021*satin-.42*rib*pow(flute,2.);
   color+=vec3(.16,.23,.28)*F;
   color=mix(color,vec3(.785)+.215*(1.-exp(-max(color-.785,0.)*3.0)),smoothstep(.76,.90,color));
 }else{
   // The engraved foil is under a continuous clear coat.
   vec3 t=normalize(R+vec3(q*.006,.0)+micro*.013*vec3(-sin(a),cos(a),0.));
   float ao=texture2D(shade,vec2(.5)+p*.01).r;
   float cool=clamp(.5+q.y*.021-q.x*.011+.16*R.x,.0,1.);
   float spark=pow(max(0.,cos(2.*a+R.x*2.9-.73)),5.);
   vec3 base=mix(lo,hi,cool);
   float lobe=dot(n,normalize(vec3(-.6,.68,.65)));
   vec3 refl=lighting(t);
   float gloss=kind<1.5?.21:.30;
   color=base*(.695+.225*lobe+.079*micro+.208*spark+.085*grain);
   if(kind<1.5) color+=vec3(.016,.016,.035)*(micro+.65*spark);
   color+=gloss*refl*(.23+.42*base)+.44*F*refl;
   float sweep=t.x-.43*t.y+.01*q.y-.22;
   color+=vec3(.83,.91,1.)*(kind<1.5?.055:.16)*exp(-sq(sweep*6.));
   color*=mix(1.,ao,seated);
 }
 gl_FragColor=vec4(color*mix(vec3(.93,.96,1.),vec3(1.06,1.02,.97),daylight),1.);
}
`,W4=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function q4(){const n=document.createElement("canvas"),e={value:1},t={value:1},i=new Il({canvas:n,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),r=new zt(24,1,1,700);r.position.z=325;const s=new Xs,a=new Zn;s.add(a);const o=B=>new re(B>>16,B>>8&255,B&255).multiplyScalar(1/255);function c(B,[j,Z,X],q=null){return new jt({uniforms:{daylight:e,seated:t,kind:{value:B},gold:{value:o(j)},hi:{value:o(Z)},lo:{value:o(X)},shade:{value:q}},vertexShader:"varying vec3 P,N,V;void main(){P=position;N=normalMatrix*normal;vec4 c=modelViewMatrix*vec4(position,1.);V=-c.xyz;gl_Position=projectionMatrix*c;}",fragmentShader:G4})}function u(B,j){const Z=document.createElement("canvas");Z.width=Z.height=1024;const X=Z.getContext("2d");X.fillStyle="white",X.fillRect(0,0,1024,1024);for(const q of B){X.beginPath(),q.forEach(({x:Q,y:I},le)=>X[le?"lineTo":"moveTo"](512+10.24*Q,512-10.24*I)),X.closePath(),X.fillStyle="#222",X.shadowColor="rgba(0,0,0,.62)";for(const Q of[1,.29])X.shadowOffsetX=j*4*Q,X.shadowOffsetY=j*10*Q,X.shadowBlur=j*11*Q,X.fill()}return new i4(Z)}function d({name:B,colors:j,outline:Z,line:X,plates:q,marks:Q,foot:I,details:le=[],holes:xe=!1}){const ee=new Zn;ee.name=B;const ge=c(0,j),Ae=c(0,[j[0]===16762732?16773083:j[0]===16756112?16772058:j[0]===16758679?16762535:14804479]),V=[],H=c(1,[0,592406,1382488],u([...q,...le,...I.slice(0,1)],2.16));function k(Y,ne,R,z,W=ge,J=1,D=[]){const F=new td().setFromPoints(Y).getCenter(new be),se=new pn(Y.map(T=>T.clone().lerp(F,1-J)));se.holes=D.map(T=>new xi(T));const N=new fr(se,{depth:R-ne-z*2,bevelThickness:z,bevelSize:z,bevelSegments:5});N.translate(0,0,ne+z),ee.add(new Tt(N,W))}const P=(Y,ne)=>{let R=0,z=1;for(let W=0;W<16;W++){const J=(R+z)/2,D=Y.clone().lerp(ne,J);let F=!1;Z.forEach((se,N)=>{const T=Z[(N+1)%Z.length];se.y>D.y!=T.y>D.y&&D.x<(T.x-se.x)*(D.y-se.y)/(T.y-se.y)+se.x&&(F=!F)}),F?z=J:R=J}return Y.clone().lerp(ne,z+.009)},ae=X.length-1;for(const[Y,ne]of[[0,1],[ae,ae-1]])X[Y]=P(X[Y].clone().lerp(X[ne],-.35),X[ne]);const ve=new Gu(X.map(Y=>new re(Y.x,Y.y,3.03))),G=new Tt(new oa(ve,72,.37,12,!1),ge);ee.add(G),xe?k(I[0],3,4.08,.09,ge,1,I.slice(1)):I.forEach(Y=>k(Y,3,4.18,.105));for(const Y of le)k(Y,3,4.42,.17,Ae);q.forEach((Y,ne)=>{const R=ne===q.length-1,z=R?6.34:4.73;k(Y,ne?4.68:2.99,z,.34);const W=c(R?3:2,j,u(R?Q:[q[1]],R?1.44:2.4));V.push(W),k(Y,z-.27,z+.24,.21,W,ne===0&&q.length===1?.957:.955)});for(const Y of Q)k(Y,6.5,7.94,.17,Ae);const te=ee.clone();return te.rotation.y=Math.PI,a.add(ee,te),{face:ee,base:H,trim:G,back:te,metal:ge,enamels:V}}const h=360;function f(B){return Array.from({length:h},(j,Z)=>{const X=2*Math.PI*Z/h,q=new be(Math.cos(X),Math.sin(X));let Q=0;if(B.forEach((I,le)=>{const xe=B[(le+1)%B.length],ee=xe.clone().sub(I),ge=q.cross(ee);if(Math.abs(ge)<1e-9)return;const Ae=I.cross(q)/ge;Ae>=-1e-6&&Ae<=1.000001&&(Q=Math.max(Q,I.cross(ee)/ge))}),Q<20)throw Error("Missing silhouette at "+Z);return q.multiplyScalar(Q)})}const m=Cs.map(d),x=Cs.map(B=>f(B.outline)),v=c(0,Cs[0].colors),g=[[0,-3],[.971,-3],[.986,-3],[.996,-2.8],[1,-2.35],[1,2.35],[.996,2.8],[.986,3],[.971,3],[0,3]],p=new Wt,S=new rn(new Float32Array(g.length*h*3),3);p.setAttribute("position",S);const _=[];for(let B=0;B<g.length-1;B++){const j=_.length;for(let Z=0;Z<h;Z++){const X=B*h+Z,q=B*h+(Z+1)%h;_.push(X,q,q+h,X,q+h,X+h)}p.addGroup(j,_.length-j,B===0?2:B===g.length-2?1:0)}p.setIndex(_);const y=new Tt(p,[v,m[0].base,m[1].base]);y.frustumCulled=!1,a.add(y);const L=Cs.map(B=>B.colors.map(o));let E=-1,A=-1,C=-1;function M(B,j,Z,X){if(!(B===E&&Z===A&&X===C)){E=B,A=Z,C=X,y.material[1]=m[B].base,y.material[2]=m[X].base,m.forEach(({face:q,trim:Q,back:I},le)=>{q.visible=le===B,I.visible=le===X,I.children[0].visible=X===B||Z>=.5,I.children[0].scale.x=1-.16*Math.sin(Z*Math.PI),Q.visible=le===(Z<.5?B:j),Q.scale.x=1-.16*Math.sin(Z*Math.PI)});for(let q=0;q<h;q++){const Q=x[B][q],I=x[j][(h+h/2-q)%h],le=(1-Z)*Q.x-Z*I.x,xe=(1-Z)*Q.y+Z*I.y;g.forEach(([ee,ge],Ae)=>S.setXYZ(Ae*h+q,le*ee,xe*ee,ge))}S.needsUpdate=!0,p.computeVertexNormals()}}function b({index:B,next:j,spin:Z,yaw:X,resolution:q}){const Q=Math.abs(Z),I=W4((Q-.33)/.34);e.value=0,M(B,j,I,Q>0?j:B);const le=L[B],xe=L[j],ee=v.uniforms.gold.value.copy(le[0]).lerp(xe[0],I);for(const ge of Q>0?[B,j]:[B]){m[ge].metal.uniforms.gold.value.copy(ee);for(const Ae of m[ge].enamels)Ae.uniforms.hi.value.copy(le[1]).lerp(xe[1],I),Ae.uniforms.lo.value.copy(le[2]).lerp(xe[2],I)}return a.rotation.set(.065,Math.PI*Z-.12*Math.cos(Math.PI*Z)**2-X,-.045,"ZXY"),a.scale.setScalar(1.43),n.width!==q&&i.setSize(q,q,!1),i.render(s,r),n}function U(){const B=new Set([p]);s.traverse(j=>{var Z;if(j.isMesh){B.add(j.geometry);for(const X of[j.material].flat())B.add(X),(Z=X.uniforms.shade)!=null&&Z.value&&B.add(X.uniforms.shade.value)}}),B.forEach(j=>j.dispose()),i.dispose()}return{render:b,dispose:U}}const Z4="/mimo_portfolio/assets/medal-0-oAZ_JQk3.png",X4="/mimo_portfolio/assets/medal-1-BnDlYfV_.png",Y4="/mimo_portfolio/assets/medal-2-bj73t6y2.png",$4="/mimo_portfolio/assets/medal-3-Cjn8XAqT.png",K4="/mimo_portfolio/assets/medal-4-B6Y3RZFa.png",$s=[[Z4,"合约带单狂人","Futures lead trader"],[X4,"直播流量风暴","Live sensation"],[Y4,"现货收益之王","Spot trading champion"],[$4,"社区人气爆棚","Community favourite"],[K4,"策略交易达人","Strategy expert"]],g0=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;function J4({index:n,choose:e,onFace:t,en:i,ready:r}){const s=w.useRef(),a=w.useRef();return w.useEffect(()=>{const o=s.current;let c,u,d,h,f=0,m=0,x=n,v=n,g=!1;const p=()=>!d&&!h&&x===v&&m===0;function S(){const M=(d==null?void 0:d.progress)||0,b=M*M*(3-2*M),U=(d==null?void 0:d.to)??x,B=b*((d==null?void 0:d.direction)||1),j=b<.5?x:U;if(o.dataset.face!==String(j)&&t(j),o.dataset.face=j,o.dataset.rest=p(),c){const Z=c.render({index:x,next:U,spin:B,yaw:m,resolution:Math.min(1024,Math.ceil(o.offsetWidth*Math.max(1.35,devicePixelRatio)))});Z.parentNode!==o&&o.append(Z)}else{o.style.setProperty("--angle",Math.PI*B-m+"rad");for(const[Z,X]of Array.from(o.children).entries())X.hidden=Z!==j}}function _(M){u=null;const b=Math.max(0,Math.min(48,M-f));if(f=M,g0()&&!h&&(x=v,d=null,m=0),!h&&(m*=Math.exp(-b/88),Math.abs(m)<.002&&(m=0),!d&&v!==x&&Math.abs(m)<.06&&(d={to:v,progress:0,direction:v>x?1:-1}),d)){const U=v===x;d.progress+=(U?-1:1)*b/640,d.progress>=1?(x=d.to,d=null):U&&d.progress<=0&&(d=null)}S(),!h&&!p()&&(u=requestAnimationFrame(_))}function y(){u==null&&(f=performance.now(),_(f))}a.current={select(M){v=M,d&&d.progress<.3&&v!==x&&(d.to=v),g0()&&(cancelAnimationFrame(u),u=null),y()},down(M){!M.isPrimary||M.button!==0||(g=!1,!d&&(h={id:M.pointerId,x:M.clientX,base:m},o.setPointerCapture(M.pointerId)))},move(M){if(M.pointerId!==(h==null?void 0:h.id))return;const b=h.x-M.clientX;Math.abs(b)>5&&(g=!0),g&&(m=h.base+b/o.clientWidth*Math.PI*2,u==null&&(u=requestAnimationFrame(_)))},up(M){M.pointerId===(h==null?void 0:h.id)&&(h=null,m=Math.atan2(Math.sin(m),Math.cos(m)),y())},canTap:()=>!g};const L=new ResizeObserver(S);L.observe(o);let E;const A=()=>{if(o.isConnected)try{c=q4(),S()}catch{c==null||c.dispose(),c=null,S()}},C=new IntersectionObserver(([M])=>{M.isIntersecting&&(C.disconnect(),window.requestIdleCallback?E=window.requestIdleCallback(A,{timeout:450}):A())},{rootMargin:"520px"});return C.observe(o),()=>{E!=null&&window.cancelIdleCallback(E),C.disconnect(),L.disconnect(),cancelAnimationFrame(u),c==null||c.dispose()}},[]),w.useEffect(()=>a.current.select(n),[n]),l.jsx("button",{ref:s,className:"cw-enamel","aria-label":i?"Drag to rotate the badge or tap for the next one":"拖动旋转徽章，点按换一枚",onPointerDown:o=>a.current.down(o),onPointerMove:o=>a.current.move(o),onPointerCancel:o=>a.current.up(o),onPointerUp:o=>a.current.up(o),onLostPointerCapture:o=>a.current.up(o),onClick:o=>{(!o.detail||a.current.canTap())&&e((n+1)%$s.length)},children:$s.map(([o,c],u)=>l.jsx("img",{alt:"",hidden:u!==1,src:r?o:void 0},c))})}const Q4=["238 134 159","99 99 255","252 163 70","250 113 160","129 113 255"];function ex({en:n,ready:e=!0}){const[t,i]=w.useState(1),[r,s]=w.useState(1);return l.jsxs("section",{className:"cw-community",children:[l.jsxs("div",{className:"cw-catalog",children:[l.jsx("h2",{children:n?"Community badges":"社区徽章"}),l.jsx("div",{className:"cw-rail",role:"group","aria-label":n?"Select badge":"选择徽章",children:$s.map(([a,o,c],u)=>l.jsx("button",{className:"cw-choice","aria-label":n?c:o,"aria-pressed":t===u,onClick:()=>i(u),children:l.jsx("img",{alt:"",draggable:"false",src:e?a:void 0})},o))})]}),l.jsxs("div",{className:"cw-plinth",children:[Q4.map((a,o)=>l.jsx("span",{className:"cw-studio","aria-hidden":"true",style:{"--tone":a,opacity:t===o?1:0}},a)),l.jsx(J4,{index:t,choose:i,onFace:s,en:n,ready:e}),l.jsx("h3",{"aria-live":"polite",children:l.jsx("span",{children:$s[r][n?2:1]},r)})]})]})}const tx="/mimo_portfolio/assets/role-0-CtFAPaca.png",nx="/mimo_portfolio/assets/role-1-B5w6n8gZ.png",ix="/mimo_portfolio/assets/role-10-DqGj2fd1.png",rx="/mimo_portfolio/assets/role-11-BhX7B60r.png",sx="/mimo_portfolio/assets/role-12-BjYtUrpr.png",ax="/mimo_portfolio/assets/role-13-BdxjeKp3.png",ox="/mimo_portfolio/assets/role-14-DJwHt_UG.png",lx="/mimo_portfolio/assets/role-15-yUcukYk5.png",cx="/mimo_portfolio/assets/role-16-CuFVLhGi.png",ux="/mimo_portfolio/assets/role-17-Cu6GoBxZ.png",dx="/mimo_portfolio/assets/role-18-DkndWXsn.png",hx="/mimo_portfolio/assets/role-19-0jHA8eC4.png",fx="/mimo_portfolio/assets/role-2-oMjsaPyx.png",px="/mimo_portfolio/assets/role-20-BVAnDX6n.png",mx="/mimo_portfolio/assets/role-21-BkFsBHCU.png",gx="/mimo_portfolio/assets/role-22-B4YyFmLk.png",xx="/mimo_portfolio/assets/role-23-C5YR_1-A.png",vx="/mimo_portfolio/assets/role-24-xdvl4TQy.png",_x="/mimo_portfolio/assets/role-25-w_y0KAUy.png",yx="/mimo_portfolio/assets/role-26-DuRolxke.png",Mx="/mimo_portfolio/assets/role-27-hqZj-qPu.png",Sx="/mimo_portfolio/assets/role-28-Pdv1H8-E.png",bx="/mimo_portfolio/assets/role-29-D-HCwOvj.png",wx="/mimo_portfolio/assets/role-3-CaZ8D7hf.png",Ex="/mimo_portfolio/assets/role-30-CO3hQXbd.png",Ax="/mimo_portfolio/assets/role-31-D8jM92Gq.png",Cx="/mimo_portfolio/assets/role-4-CGZeNVi-.png",Tx="/mimo_portfolio/assets/role-5-Drmtf3rw.png",Rx="/mimo_portfolio/assets/role-6-BrDaAhEl.png",Lx="/mimo_portfolio/assets/role-7-MC__EhX3.png",Px="/mimo_portfolio/assets/role-8-CWBVxrdN.png",Nx="/mimo_portfolio/assets/role-9-CbaVZEJi.png",pr=[["老鲨鱼","SHARK","先算赔率，再分批建仓","仓位结构稳，风险收益比清晰","过度优化，错过启动段"],["钻石手","HODL","跟随成熟共识，确认后分批加仓","抓主线、拿得住、抗噪",'容易在"共识顶"入场'],["第六感","SENSE","先找故事源头，再长线布局","嗅觉灵，能提前卡位","太信叙事，忽略止盈"],["梭哈","YOLO","看群体情绪确认方向，一上车就长拿","扛得住波动，拿得住共识","情绪共识翻车时反应慢"],["老兵","SIR","长线低频，规则化分批，主动做风险检查","回撤控制强，稳健耐打","太保守，错过结构性机会"],["余额宝","EARN","只跟成熟共识，慢慢加仓、慢慢赢","少犯错，长期复利友好",'永远在等"更确认"的点'],["躺赢","EZ","先收藏观察，再分批布局，不追高","进场舒服，情绪波动小","行情加速时容易踏空"],["咸鱼","SALTY","热度冷却后才动，先看再买","少犯错，心态稳",'利润被"安全感"吃掉'],["炼金术师","ALCH-R","先搭策略框架，再慢慢扩仓","结构化强，可复制","太追求完美，行动偏慢"],["沉思者","OG","共识+链上数据双确认才加仓","容错高，不容易踩雷","确认太久错过窗口"],["土狗教父","DEGEN","主动挖线索，敢早进，长拿等发酵","早期卡位能力强","越跌越补，回撤扩大"],["应援团","FAN","跟着共识浪潮长拿，重叙事与氛围",'拿得住"共识加成"',"共识翻面时容易慢半拍"],["链上金库","DEFI","复利优先，收益滚仓","现金流稳定，节奏稳","低估尾部风险/黑天鹅"],["鲸鱼","WHALE","跟共识做稳健配置，慢确认慢加仓","耐久、抗波动","机会来得快就错过"],["遛链侠","WALKER","轻仓多次出手，慢慢滚大","心态稳，能等到好机会",'凭感觉加码，"温柔超重"'],["链上NPC","NPC","等确认再动，稳中求进","少犯错，回撤小",'等到"永远更好"的点'],["合约战神","PERP-G","拆结构找失衡，快进快出","读盘准，反应快","手太勤，手续费/情绪磨损"],["闪电侠","FLASH","共识确认就冲一段，打完就撤","吃启动段很强","假突破骗单"],["纯种赌狗","GAMBLER","追势上车，吃波动，靠直觉抓节奏","执行快，抓趋势段","追涨杀跌"],["FOMO","FOMO","看群里热就冲，情绪驱动短打","热点跟得快","群体转向就被甩"],["套利狙击手","SNIPE","按规则短打，入退有表","稳定、可持续","极端行情规则失灵焦虑"],["尼奥","MATRIX","共识确认后按规则做波段","胜率高，回撤小","错过最肥的一段"],["波段大师","SWING","先小仓试错，再决定是否加码","心态稳，不容易爆炸","太谨慎，踏空趋势段"],["学生","NOOB","看群体情绪拐点做小波段","对情绪转折敏感","假热度误导"],["科学家","BOT","算Gas/滑点/路径后精准出手","执行精细，成本敏感","抠太细错时机"],["土狗雷达","MEME","跟链上热点，但会先确认再冲","不盲冲，少踩坑","确认太久，热度没了"],["冲冲冲","LFG","哪里有波动就去哪里，直觉驱动","适应快，能吃第一波","仓位失控"],["接盘侠","JIUCAI","跟随社群热潮上链短冲","跟热点快","热潮退得也快"],["撸毛永动机","GRIND","区间切小块，规则化收割","低回撤，高胜率","趋势行情容易被带走"],["空投捕手","WAGMI","跟随共识区间做节奏，稳稳拿小块","曲线平滑、耐久","突然加速时踏空"],["纸手","PAPER","边观察边出手，跟节奏调仓","适应强，顺势快","太随性，复盘散"],["吃瓜群众","GUA","跟同温层情绪做小波段，不恋战","能避开最上头时刻","假共识带偏节奏"]],Ix=[["Weighs the odds before buying in stages.","A clear risk budget.","May miss the first move."],["Builds a position as conviction grows.","Tunes out the noise.","May arrive at peak hype."],["Looks for the source of a story early.","Spots emerging trends.","Can get attached to a story."],["Commits when the crowd agrees.","Rides out volatility.","Slow to notice a mood shift."],["Checks risk on every planned entry.","Keeps losses in check.","Can be too cautious."],["Builds up slowly on familiar ground.","Patient and consistent.","Keeps waiting for proof."],["Watches first, then buys in stages.","Stays calm under pressure.","May miss a sudden rally."],["Waits for the hype to settle.","Rarely rushes in.","Waits too long for safety."],["Builds a system before scaling up.","Repeatable process.","Perfection slows execution."],["Checks sentiment against on-chain data.","Filters out weak ideas.","May miss a short opening."],["Digs for early clues and waits.","Finds new stories early.","May keep adding to a loss."],["Sticks to a popular narrative.","Stays with a trend.","Slow to see a reversal."],["Rolls earnings back into positions.","Steady cash flow.","Underestimates rare events."],["Builds slowly around consensus.","Handles volatility.","May miss a brief opening."],["Makes frequent, small moves.","Patient with entries.","Small bets can pile up."],["Waits for a clear signal to act.","Makes fewer errors.","Always wants a better entry."],["Trades short-lived imbalances.","Reads the market quickly.","Costs rise with frequency."],["Moves at the first clear signal.","Fast off the mark.","Prone to false breakouts."],["Follows momentum by instinct.","Acts quickly on a trend.","May buy high and sell low."],["Moves with the buzz in group chats.","Quick to spot a trend.","Caught out by mood swings."],["Plans entries and exits in advance.","Follows a clear routine.","Rules can fail in extremes."],["Waits for consensus to trade a swing.","Disciplined timing.","May miss the main move."],["Starts small before committing.","Composed under pressure.","Hesitation can cost time."],["Looks for a change in crowd sentiment.","Sensitive to mood shifts.","Can mistake noise for interest."],["Checks fees, slippage and routing.","Precise execution.","Details can slow decisions."],["Verifies on-chain buzz before moving.","Avoids impulsive trades.","Interest can fade first."],["Goes wherever prices move.","Adapts quickly.","Position sizes can get away."],["Follows community buzz on-chain.","Finds trends quickly.","Buzz fades just as quickly."],["Splits a range into small trades.","Follows a routine.","Breakouts can catch it out."],["Follows a familiar trading range.","Steady and patient.","Fast moves can get away."],["Adjusts positions as things change.","Goes with the flow.","Hard to review the process."],["Follows short swings in a small circle.","Knows when to step back.","Echo chambers can mislead."]],Fx=`#version 300 es
void main(){
 vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 gl_Position=vec4(p*2.-1.,0.,1.);
}`,Dx=`#version 300 es
precision highp float;
uniform vec2 size;
uniform vec2 tilt;
uniform float kind;
uniform float rank;
out vec4 color;
float noise(vec2 p){
 vec3 a=fract(p.xyx*vec3(.1031,.1030,.0973));
 a+=dot(a,a.yzx+33.33);
 return fract((a.x+a.y)*a.z);
}
float spot(vec2 p,vec2 center,vec2 width) {
 vec2 n=(p-center)/width;
 return exp(-dot(n,n));
}
void main(){
 vec2 st=gl_FragCoord.xy/size;
 st.y=1.-st.y;
 vec2 p=st*vec2(1.,1.48667);
 vec2 t=tilt;
 // Pearl, sea glass, lilac and blue steel stocks have a shared pearly midtone.
 vec3 hi=vec3(.99,.90,.76), cool=vec3(.39,.37,.89);
 vec3 mint=vec3(.30,.85,.84), rose=vec3(.97,.62,.75);
 if(kind>0.5){
   hi=vec3(.92,.97,.77);cool=vec3(.21,.54,.87);
   mint=vec3(.24,.84,.77);rose=vec3(.73,.72,.99);
 }
 if(kind>1.5){
   hi=vec3(.99,.83,.87);cool=vec3(.56,.32,.85);
   mint=vec3(.58,.80,.99);rose=vec3(1.,.67,.79);
 }
 if(kind>2.5){
   hi=vec3(.82,.96,.98);cool=vec3(.24,.35,.76);
   mint=vec3(.54,.60,.97);rose=vec3(.58,.91,.83);
 }
 vec2 g=st+.15*t+vec2(.084*sin(4.*st.y+t.x),.08*cos(st.x*3.6+t.y));
 vec3 base=mix(vec3(.80,.79,.92),hi,spot(g,vec2(-.07,.17),vec2(.52,.46)));
 base=mix(base,cool,spot(g,vec2(.90,.15),vec2(.60,.57)));
 base=mix(base,mint,spot(g,vec2(.9,.83),vec2(.61,.48)));
 base=mix(base,rose,spot(g,vec2(-.1,.99),vec2(.44,.34))*.88);
 float shaft=st.x*.73+st.y*.57-.63-.47*t.x+.36*t.y;
 vec3 interference=.5+.5*cos(6.283*(vec3(.98,.65,.32)+shaft*1.58+st.x*.08));
 base+=.19*(interference-.46)*exp(-shaft*shaft*4.);
 base=mix(base,vec3(.98,.99,1.),.32*exp(-shaft*shaft*32.));
 // Overlapping circular tool marks. Each grain cuts the edge of its neighbor.
 vec2 q=mat2(.993,-.118,.118,.993)*p*8.25+vec2(.47,.23);
 vec2 b=floor(q), f=fract(q), disk=f;
 // Stagger the cutting direction to avoid a repeated fish-scale pattern.
 float weight=-3.;
 for(int i=0;i<4;i++){
   vec2 delta=vec2(i%2,i/2);
   float rnd=noise(b+delta);
   vec2 uv=f-delta;
   float z=rnd*.90+delta.x*.09+delta.y*.11;
   if(length(uv)<.82+.12*rnd && z>weight){weight=z;disk=uv;}
 }
 vec2 center=q-disk;
 float s=noise(floor(center+.5));
 vec2 n=normalize(disk+vec2(.005));
 float d=length(disk);
 float ridge=d*12.8+.4*s+.14*sin(5.*d+s*6.28);
 float angle=1.8*t.x-.96*t.y+.78*q.y*.14+1.45*s;
 vec2 L=vec2(cos(angle),sin(angle));
 float spec=dot(n,L);
 float aa=1.-smoothstep(.30,.64,105.5/size.x);
 float grooved=sin(6.283185*ridge)*aa;
 float lobe=pow(abs(spec),5.);
 float shine=.785+.065*spec+.078*lobe+.04*(s-.5)+.025*cos(6.28*shaft);
 float grain=noise(gl_FragCoord.xy)-.5;
 vec3 rgb=base*shine+vec3(.04);
 rgb+=grooved*(.032+.054*lobe)+.07*grain;
 rgb+=.083*lobe*interference+.075*pow(abs(spec),28.);
 rgb+=.19*spot(st,vec2(.5+.64*t.x,.44+.57*t.y),vec2(.33,.27));
 rgb=mix(rgb,.63*rgb+vec3(.36,.365,.39),.7*smoothstep(.68,.99,st.y));
 // Grades stay distinct even when the lamp stops. Use the same engraving
 // and lamp direction, with a different metal and cut for each grade.
 vec2 radius=p-vec2(.5,.64);
 float dist=length(radius);
 float light=dot(rgb,vec3(.25,.55,.20));
 float sweep=pow(.5+.5*cos(shaft*13.),8.);
 if(rank<.5){
   // Brushed silver with a faint original pearl tint.
   rgb=mix(vec3(.43,.48,.56)+light*.60,rgb,.25)+.012*sweep;
 }else if(rank<1.5){
   // Cold, concentric reflections in anodized ice blue.
   float arc=.5+.5*cos(27.*dist+shaft*6.);
   rgb=mix(vec3(.015,.35,.78),vec3(.49,1.,1.),arc*.52+st.y*.38);
   rgb+=.64*(light-.59)+.13*sweep;
   rgb+=.11*pow(arc,8.)+.12*spot(st,vec2(.16,.06),vec2(.37,.17));
   rgb=mix(rgb,vec3(.70,.94,1.),.58*smoothstep(.68,.97,st.y));
 }else if(rank<2.5){
   // Radially cut gilt. Alternate broad facets with hairline cuts.
   float turn=atan(radius.y,radius.x);
   float facet=floor(turn*6.3662);
   float ray=.5+.5*cos(facet*.97-3.*t.x+t.y);
   float hair=pow(.5+.5*cos(turn*120.),12.);
   rgb=mix(vec3(.76,.42,.09),vec3(1.,.88,.53),.13+.63*ray+.23*st.y);
   rgb+=vec3(.17,.29,.43)*sweep+.57*(light-.58)+.13*hair*smoothstep(.18,.49,dist);
   rgb=mix(rgb,vec3(1.,.87,.60),.62*smoothstep(.63,.90,st.y));
 }else{
   // One dark, faceted violet card. Keep the type on deep ink.
   vec2 cells=mat2(1.,.65,-.72,.65)*p*5.;
   vec2 a=fract(cells);
   float shard=noise(floor(cells)+step(a.x,a.y)*.37);
   float sparkle=pow(.5+.5*cos(15.*shard+shaft*6.-2.*t.y),6.);
   float band=smoothstep(.04,.23,st.y)*(1.-smoothstep(.60,.83,st.y));
   vec3 crystal=mix(vec3(.32,.10,.86),vec3(.15,.76,1.),.5+.5*cos(shaft*9.+1.6*shard));
   rgb=vec3(.065,.04,.17)+vec3(.056,.024,.108)*shard+.038*grain;
   rgb+=band*(crystal*(.18+.44*shard+.23*sparkle)+.4*exp(-dist*dist*6.));
   rgb+=.18*sweep*crystal;
 }
 color=vec4(rgb,1.);
}`;let Ts;function Ux(){const n=document.createElement("canvas"),e=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0});if(!e)return null;const t=e.createProgram();for(const[u,d]of[[e.VERTEX_SHADER,Fx],[e.FRAGMENT_SHADER,Dx]]){const h=e.createShader(u);if(e.shaderSource(h,d),e.compileShader(h),!e.getShaderParameter(h,e.COMPILE_STATUS))return console.warn(e.getShaderInfoLog(h)),null;e.attachShader(t,h),e.deleteShader(h)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t);const i=u=>e.getUniformLocation(t,u),r=i("size"),s=i("tilt"),a=i("kind"),o=i("rank");return{canvas:n,draw:(u,d,h,f)=>{e.viewport(0,0,n.width,n.height),e.uniform2f(r,n.width,n.height),e.uniform2f(s,u,d),e.uniform1f(a,h),e.uniform1f(o,f),e.drawArrays(e.TRIANGLES,0,3)},gl:e}}const ul=new WeakMap;function mi(n,e,t,i=0){var r;(r=ul.get(n))==null||r(e,t,i)}function kx(n,e){const t=n.closest(".cw-pin-card");if(!t)return;const i=Number(n.closest(".pearl").dataset.tier),r=matchMedia("(prefers-reduced-motion: reduce)");(!Ts||Ts.gl.isContextLost())&&(Ts=Ux());const s=Ts;s&&n.append(s.canvas);let a=0,o=0,c=0,u=0,d=0,h=0,f=0,m=performance.now(),x=!r.matches;function v(){t.style.setProperty("--lx",a.toFixed(4)),t.style.setProperty("--ly",o.toFixed(4)),t.style.setProperty("--lz",c.toFixed(4)),s&&s.draw(a,o,e,i)}function g(){if(s){const y=Math.max(405,Math.min(840,Math.ceil(t.offsetWidth*Math.max(2,devicePixelRatio))));s.canvas.width=y,s.canvas.height=Math.round(y*4.46/3)}v()}function p(y){if(f=0,x){const E=Math.max(0,Math.min(1,(y-m-240)/1390));u=-.82*Math.sin(E*Math.PI*2)*Math.sin(E*Math.PI),d=.55*Math.sin(E*Math.PI*2.7)*Math.sin(E*Math.PI),x=E<1}a+=(u-a)*.22,o+=(d-o)*.22,c+=(h-c)*.22;const L=x||Math.abs(a-u)+Math.abs(o-d)+Math.abs(c-h)>.002;L||(a=u,o=d,c=h),v(),L&&(f=requestAnimationFrame(p))}const S=(y,L,E)=>{x=!1,u=r.matches?0:y,d=r.matches?0:L,h=r.matches?0:E,f||(f=requestAnimationFrame(p))};ul.set(t,S);const _=new ResizeObserver(g);return _.observe(t),g(),x&&(f=requestAnimationFrame(p)),()=>{_.disconnect(),cancelAnimationFrame(f),ul.delete(t),(s==null?void 0:s.canvas.parentNode)===n&&n.removeChild(s.canvas)}}const Ox={4:[[212,189]],6:[[248,157]],7:[[272,227],[90,184],[242,230],[108,175]],9:[[119,215]],12:[[62,113]],13:[[91,186],[88,155],[227,244]],15:[[92,202],[94,214],[97,225]],16:[[115,214]],18:[[79,167],[76,153],[101,183],[74,204],[65,247],[76,260],[103,274],[264,196],[215,265],[124,300],[146,306]],23:[[101,170]],26:[[82,224]],31:[[65,248]]};function Bx(n,e,t,i){const r=e*t,s=new Uint8Array(r),a=new Int32Array(r),o=new Uint8Array(r),c={2:10,10:11,11:3,13:11,14:11,15:7,16:11,18:5,23:11,26:5}[i]??4;for(let f=0,m=0;f<r;f++,m+=4)o[f]=Math.max(n[m],n[m+1],n[m+2]);let u=0,d=0;function h(f){!s[f]&&o[f]<=c&&(s[f]=1,a[d++]=f)}for(let f=0;f<e;f++)h(f),h(r-e+f);for(let f=0;f<r;f+=e)h(f),s[f+e-1]=1,h(f+e-2);for(const[f,m]of Ox[i]||[])h(m*e+f);for(;u<d;){const f=a[u++];f%e&&h(f-1),h(f+1),f>=e&&h(f-e),f<r-e&&h(f+e)}for(let f=0;f<r;f++){const m=f*4;if(s[f]){n[m+3]=0;continue}if(!(s[f-1]||s[f+1]||s[f-e]||s[f+e]||s[f-e-1]||s[f-e+1]||s[f+e-1]||s[f+e+1]))continue;const x=Math.max(35,o[f-1]||0,o[f+1]||0,o[f-e]||0,o[f+e]||0,o[f-e-1]||0,o[f-e+1]||0,o[f+e-1]||0,o[f+e+1]||0),v=Math.min(1,o[f]/x);if(v>0&&v<1){n[m+3]=Math.round(255*v);for(let g=m;g<m+3;g++)n[g]/=v}}}function Hx(n,e,t){const i=new Image;return i.onload=()=>{const r=n.width=i.naturalWidth,s=n.height=i.naturalHeight,a=n.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0);const o=a.getImageData(0,0,r,s);Bx(o.data,r,s,t),a.putImageData(o,0,0)},i.src=e,()=>{i.onload=null}}const zx=n=>String(n+1).padStart(3,"0"),Vx=[1,0,2,0,3,2,1,1,2,0,3,2,1,1,3,0,2,3,0,1,3,0,3,1,0,3,2,1,3,2,0,3],Ol=n=>n===1?3:[8,16,21].includes(n)?2:[0,4,12,13,17,20,24,29].includes(n)?1:0,dl=(n,e)=>(e?["Base","Rare","Collector","Unique"]:["普通","稀有","典藏","特级"])[Ol(n)];function jx({id:n}){const e=Ol(n);if(!e)return null;const t=[0,7,13,24][e];return l.jsx("span",{"aria-hidden":"true",className:"prism-flash","data-tier":e,children:Array.from({length:t},(i,r)=>{const s=(r+.225)*Math.PI*2/t;return l.jsx("i",{style:{"--endX":Math.cos(s)*(59+r%3*5+e*4)+"%","--endY":Math.sin(s)*(50+r%3*4+e*3)+"%","--gap":r*49%190+100+"ms","--scale":(.48+r%5*.19)*e*.48}},r)})})}function Gx({edition:n}){const e=w.useRef();return w.useLayoutEffect(()=>kx(e.current,n),[n]),l.jsx("span",{className:"pearl-light",ref:e,"aria-hidden":"true"})}function Wx({src:n,id:e}){const t=w.useRef();return w.useLayoutEffect(()=>Hx(t.current,n,e+1),[n,e]),l.jsx("canvas",{className:"pearl-gary",ref:t,width:"0",height:"0","aria-hidden":"true"})}function x0({grade:n}){const e=["M30 5 Q33 27 54 30 Q33 33 30 55 Q27 33 6 30 Q27 27 30 5","M24 12 Q26 31 45 35 Q26 38 24 57 Q21 38 2 35 Q21 31 24 12 M46 1 Q48 12 59 15 Q48 17 46 29 Q44 17 33 15 Q44 12 46 1","M2 22 14 8H46L58 22 30 54Z M9 23H19L26 41Z M24 23 30 44 36 23Z M41 23 34 41 51 23Z M22 18 28 12H16L11 18Z M38 18H49L44 12H32Z","M3 14 18 25 30 5 42 25 57 14 50 43H10Z M11 47H49V53H11Z M30 20 24 30 30 37 36 30Z"];return l.jsx("svg",{className:"pearl-seal",viewBox:"0 0 60 60","aria-hidden":"true",fill:"currentColor",children:l.jsx("path",{fillRule:"evenodd",d:e[n]})})}function qx({text:n,en:e}){if(e||n.length<=12)return n;const t=n.split("，");if(t.length===1)return n;const i=t.slice(0,-1).map((r,s)=>t.slice(0,s+1).join("，").length).sort((r,s)=>Math.abs(2*r+1-n.length)-Math.abs(2*s+1-n.length))[0];return Math.max(i+1,n.length-i-1)>13?n:l.jsxs(l.Fragment,{children:[n.slice(0,i+1),l.jsx("br",{}),n.slice(i+1)]})}function v0({id:n,src:e,back:t=!1,en:i,mini:r=!1}){const[s,a,...o]=pr[n],c=i?Ix[n]:o,u=Vx[n],d=Ol(n),h=l.jsxs("span",{className:"pearl-rank",children:[l.jsx(x0,{grade:d}),l.jsx("b",{children:dl(n,i)})]}),f=l.jsxs("span",{className:"pearl-brand",children:[l.jsx("img",{src:Or,alt:""}),"CoinW"]}),m=l.jsxs("span",{className:"pearl-serial",children:["Nº ",zx(n)]});return l.jsxs("span",{className:"cw-card pearl","data-back":t,"data-edition":u,"data-tier":d,"data-mini":r,"data-role":a,children:[l.jsxs("span",{className:"pearl-side pearl-front",children:[!r&&l.jsx(Gx,{edition:u}),f,m,l.jsx("span",{className:"pearl-shadow"}),l.jsx(Wx,{src:e,id:n}),l.jsxs("span",{className:"pearl-info",children:[l.jsx("strong",{style:{"--length":a.length},children:a}),l.jsxs("span",{className:"pearl-type",children:["GARY ",l.jsx("i",{})," ",i?"TRADER DNA":s]})]}),h]}),!r&&l.jsxs("span",{className:"pearl-side pearl-back",children:[l.jsx("span",{className:"gene-mark","aria-hidden":"true"}),l.jsx("span",{className:"gene-head",children:"Trader DNA"}),m,l.jsxs("span",{className:"gene-name",children:[i?a:s,!i&&s!==a&&l.jsx("span",{className:"gene-alias",children:a})]}),l.jsx("span",{className:"gene-lead",children:l.jsx(qx,{text:c[0],en:i})}),l.jsxs("span",{className:"gene-notes",children:[l.jsxs("span",{children:[l.jsx("em",{children:i?"Strength":"强项"}),l.jsx("span",{children:c[1]})]}),l.jsxs("span",{children:[l.jsx("em",{children:i?"Blind spot":"盲点"}),l.jsx("span",{children:c[2]})]})]}),f,l.jsxs("span",{className:"gene-code",children:[l.jsx(x0,{grade:d}),dl(n,i)]})]})]})}const Zx=`#version 300 es
precision highp float;
layout(location=0) in vec2 uv;
uniform vec4 motion; // tear front, transverse lift, release, tug
uniform vec4 curve;
out vec2 paper;
out vec3 bend;

void main(){
  float front=motion.x, lift=motion.y, fly=motion.z, speed=motion.w;
  float x=uv.x;
  float tooth=.008+.0293333*(1.-abs(fract(x*17.)*2.-1.));
  float edge=.169+.0018*sin(43.*x)+.00085*sin(129.*x);
  vec2 rest=vec2(x,mix(tooth,edge,uv.y));
  paper=rest;
  float a=curve.x;
  vec2 across=vec2(sqrt(1.-a*a),-a);
  float s=max(0.,dot(vec2(front,.169)-rest,across));

  // The arc is measured in pack widths. The free edge bends back with
  // a larger radius. Both arcs share a tangent at the change of curvature.
  float radius=curve.y;
  float peak=curve.z;
  float theta=min(peak,s/radius);
  float tail=max(0.,s-peak*radius);
  float second=curve.w;
  float angle=theta-tail/second;
  vec2 arc=radius*vec2(sin(theta),1.-cos(theta));
  arc+=second*vec2(sin(theta)-sin(angle),cos(angle)-cos(theta));
  vec2 p=rest+across*(s-arc.x);
  float z=arc.y;
  float raised=smoothstep(.001,.14,s);
  p.y-=.19*z+raised*.014*speed;
  p+=(p-vec2(.5,.155))*.26*z;
  float turn=.42*fly-.22*sin(5.*fly);
  float c=cos(turn),d=sin(turn);
  vec2 pivot=vec2(1.,.17);
  p=pivot+mat2(c,d,-d,c)*(p-pivot);
  p+=vec2(.31*fly,-.235*sin(fly*2.6)+.105*fly*fly);
  bend=vec3(angle,z,s);
  gl_Position=vec4((p.x+.12)-1.,1.-(p.y+.58)/.48,-.025-1.2*z,1.);
}`,Xx=`#version 300 es
precision highp float;
in vec2 paper;
in vec3 bend;
uniform vec4 motion;
uniform vec4 crop;
uniform sampler2D foil;
out vec4 outColor;
float bell(float t,float w){return exp(-t*t/(w*w));}
float hash(vec2 p){
 vec3 k=fract(p.xyx*vec3(.1031,.103,.0973));
 k+=dot(k,k.yzx+33.33);
 return fract((k.x+k.y)*k.z);
}
void main(){
  vec2 uv=vec2(paper.x,paper.y*.75);
  vec3 print=texture(foil,uv*crop.xy+crop.zw).rgb;
  float luminance=dot(print,vec3(.25,.60,.15));
  float theta=bend.x;
  float pressure=smoothstep(0.,.070,bend.z);
  float crease=sin(32.*paper.x+paper.y*7.)*.055+sin(62.*paper.x-16.*paper.y)*.031;
  float light=theta+pressure*(crease+paper.y*.75-.055);
  float ribs=(1.-smoothstep(.063,.076,uv.y));
  float grain=hash(floor(uv*vec2(1280.,1700.)))-.5;
  float rim=bell(paper.y-.168,.0021);
  vec3 color;
  if(gl_FrontFacing){
    float self=bell(paper.x-motion.x-.043,.104)*smoothstep(.05,.42,motion.x);
    color=print*(1.-.57*self-.30*pressure);
    color+=vec3(.84,.84,1.)*(.49*bell(light-.52,.21)+.32*bell(light-1.28,.2))*pressure;
    color+=vec3(.19,.20,.26)*rim;
    float dash=step(.48,fract(paper.x*38.5+.20));
    color=mix(color,vec3(.96,.93,1.),dash*bell(paper.y-.162,.0024)*.64);
  }else{
    // The unprinted inner foil reflects cool and warm studio softboxes.
    float f=light-.26*motion.z;
    float l=.45+.33*bell(f-2.48,.23)+.52*bell(f-3.26,.22)
          +.28*bell(f-1.87,.13)-.22*bell(f-2.92,.15);
    l+=.095*sin(12.*f+.5)+.12*grain;
    l+=mix(.12,.53,ribs)*(luminance-.46);
    color=vec3(l*.965,l*.983,l)+vec3(.035,.017,.10)*bell(f-2.87,.40);
    color+=vec3(.08,.046,.0)*bell(f-2.31,.17)+rim*.27;
  }
  outColor=vec4(color,1.);
}`,cn=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function Yx(n,e,t){const i=n.createShader(e);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(i));return i}function $x(n){const e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!t)return null;e.className="cw-curled-foil",e.setAttribute("aria-hidden","true");const i=t.createProgram();for(const[x,v]of[[t.VERTEX_SHADER,Zx],[t.FRAGMENT_SHADER,Xx]]){const g=Yx(t,x,v);t.attachShader(i,g),t.deleteShader(g)}if(t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))throw Error(t.getProgramInfoLog(i));t.useProgram(i),t.enable(t.DEPTH_TEST);const r=238,s=14,a=[],o=[];for(let x=0;x<=s;x++)for(let v=0;v<=r;v++){if(a.push(v/r,x/s),v===r||x===s)continue;const g=x*(r+1)+v,p=g+r+1;o.push(g,p,g+1,g+1,p,p+1)}t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array(a),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array(o),t.STATIC_DRAW),t.bindTexture(t.TEXTURE_2D,t.createTexture());function c(x){t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,x),t.generateMipmap(t.TEXTURE_2D)}c(n);const u=t.getUniformLocation(i,"motion"),d=t.getUniformLocation(i,"crop"),h=t.getUniformLocation(i,"curve");function f(x,v,g){const p=Math.round(cn(x*devicePixelRatio*1.5,540,990));e.width=p*2,e.height=Math.round(p*.96),t.viewport(0,0,e.width,e.height),t.uniform4f(d,v,g,(1-v)/2,(1-g)/2)}function m(x,v,g,p,S){t.uniform4fv(h,S),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniform4f(u,x,v,g,p),t.drawElements(t.TRIANGLES,o.length,t.UNSIGNED_SHORT,0)}return{canvas:e,gl:t,size:f,paint:m,upload:c}}function Kx([n,e,t,i],r,s){const a=Math.sqrt(1-n*n),o=Math.max(0,(r-.014)*a-.026*n),c=Math.min(t,o/e),u=c-Math.max(0,o-t*e)/i,d=o-e*Math.sin(c)-i*(Math.sin(c)-Math.sin(u)),h=e*(1-Math.cos(c))+i*(Math.cos(u)-Math.cos(c)),f=cn((o-.001)/.139),m=.014+a*d,x=.143-n*d-.19*h-f*f*(3-2*f)*.014*s;return[m+(m-.5)*.26*h,x+(x-.155)*.26*h]}let Qt;function Jx(n){var A,C;if(matchMedia("(prefers-reduced-motion:reduce)").matches)return null;const e=(A=n.closest("#portfolio"))==null?void 0:A.querySelector(".optic");let t;const i=new Float32Array(4);function r(){t=null,e==null||e.style.removeProperty("--peel-dx"),e==null||e.style.removeProperty("--peel-dy")}let s,a=!1;const o=getComputedStyle(n.querySelector(".cw-top-foil")),[c,u]=o.backgroundSize.split(" ").map(parseFloat),d=M=>{a||!M||!n.isConnected||(s=M,M.size(n.offsetWidth,100/c,100/u),n.appendChild(M.canvas))},h=(C=n.closest(".cw-collect"))==null?void 0:C.dataset.print;if(Qt&&Qt.plateId===h&&!Qt.gl.isContextLost())d(Qt);else{const M=new Image;M.src=o.backgroundImage.slice(5,-2),M.decode().then(()=>{a||(Qt&&!Qt.gl.isContextLost()?Qt.upload(M):Qt=$x(M),Qt&&(Qt.plateId=h),d(Qt))}).catch(()=>{})}let f=0,m=0,x=0,v=0,g=0,p=0,S=0,_=0,y=null;function L(M){if(S=0,a)return;const b=cn((M-_)*.001,.002,.034);_=M;const U=f;if(!g){const B=cn((x-f)*(1-Math.exp(-b*(y?27:31))),-b*3.6,b*3.6);f+=B,Math.abs(x-f)<.003&&(f=x),m+=(v-m)*(1-Math.exp(-b*18)),p+=(cn((f-U)/b/3.6)-p)*(1-Math.exp(-b*21))}if(g&&(g=cn(g+b/.46)),f>0&&s&&!s.gl.isContextLost()){if(i[0]=.195+.025*Math.cos(5*f)+m*.21+.06*p,i[1]=.01+f*(.133+.012*p+.016*m)+.052*g,i[2]=3.38-.13*p+.11*Math.sin(f*5)+.66*Math.sin(8*g)*Math.exp(-2*g),i[3]=.024+f*(.49-.085*m),s.paint(f,m,g,p,i),e&&t&&n.dataset.grip){const[B,j]=Kx(i,f,p),Z=cn(f/.105);e.style.setProperty("--peel-dx",((B-t.x)*t.width*Z).toFixed(2)+"px"),e.style.setProperty("--peel-dy",((j-t.y*4/3)*t.width*Z).toFixed(2)+"px")}n.dataset.peeling="true",s.canvas.style.opacity=String(cn((1-g)*1.9))}else delete n.dataset.peeling,f===0&&r();if(n.style.setProperty("--pull",f),n.style.setProperty("--torn",f*100+"%"),y&&f===1&&!g){g=.001;const B=y;y=null,r(),B()}(g>0&&g<1||!g&&(f!==x||Math.abs(m-v)>.002||p>.003))&&(S=requestAnimationFrame(L))}function E(M,b,U){a||g||y||(U&&M>0?t=U:r(),x=cn(M)*(s&&!s.gl.isContextLost()?.705:1),v=cn(b,-.39,1),S||(_=performance.now()-12,S=requestAnimationFrame(L)))}return{pull:E,finish(M){if(!s||s.gl.isContextLost()){cancelAnimationFrame(S),r(),M();return}E(1,v,t),x=1,y=M},destroy(){a=!0,r(),cancelAnimationFrame(S),(s==null?void 0:s.canvas.parentNode)===n&&s.canvas.remove()}}}function Bs(){return l.jsxs("span",{className:"cw-deal","aria-hidden":"true",children:[l.jsx("span",{className:"cw-sachet",children:l.jsxs("span",{className:"cw-pouch-print",children:[l.jsx("span",{className:"cw-ink-art"}),l.jsx("span",{className:"cw-package-mark",children:l.jsx("b",{children:"CoinW"})})]})}),l.jsx("span",{className:"cw-seam-edge"}),l.jsx("span",{className:"cw-fixed-seal",children:l.jsx("span",{className:"cw-top-foil"})}),l.jsx("span",{className:"cw-lift-seal",children:l.jsx("span",{className:"cw-top-foil"})}),l.jsx("span",{className:"cw-rip-tape"}),l.jsx("span",{className:"cw-rip-grip",children:l.jsx("svg",{viewBox:"0 0 24 12",children:l.jsx("path",{d:"M6 3v6m3-6v6m5-6 3 3-3 3",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.35"})})})]})}function Qx({en:n,onTear:e,stage:t,started:i}){const r=w.useRef(null),s=w.useRef(null);w.useEffect(()=>{const h=Jx(t.current);return s.current=h,()=>{h==null||h.destroy(),s.current=null}},[t]);function a(h,f,m=0,x){if(s.current){s.current.pull(f,m,x);return}const v=Math.max(0,Math.min(1,f));h.style.setProperty("--pull",v),h.style.setProperty("--torn",v*100+"%")}function o(h){if(i.current!=="sealed")return;i.current="breaking",r.current=null;const f=()=>{delete h.dataset.grip,i.current==="breaking"&&(i.current="open",h.style.setProperty("--pull","1"),h.style.setProperty("--torn","100%"),e())};s.current?s.current.finish(f):f()}function c(h){i.current!=="breaking"&&(r.current=null,delete h.dataset.grip,i.current==="sealed"&&a(h,0))}function u(h){if(i.current!=="sealed"||!h.isPrimary)return;const f=h.currentTarget,m=f.getBoundingClientRect(),x=(h.clientX-m.left)/m.width,v=(h.clientY-m.top)/m.height;if(!r.current){if(v<-.04||v>.26||x<-.08||x>.31||h.pointerType!=="mouse"&&h.type!=="pointerdown")return;r.current={x,y:v,pid:h.pointerId}}const g=r.current;if(g.pid!==h.pointerId)return;if(h.type==="pointerdown"&&h.button===0&&f.setPointerCapture(h.pointerId),v<-.34||v>.43||x<-.15){c(f);return}const p=x-g.x;f.dataset.grip="true",a(f,p/(.88-g.x),(g.y-v)*4.9,{x,y:v,width:m.width}),x>=.88&&p>.49&&o(f)}function d(h){const f=h.currentTarget;f.hasPointerCapture(h.pointerId)||(r.current&&h.clientX>=f.getBoundingClientRect().right&&u(h),c(f))}return l.jsx("button",{type:"button",className:"cw-pack cw-unpack",ref:t,"aria-label":n?"Tear the top from left to right":"从左向右撕开封口",onPointerMove:u,onPointerDown:u,onPointerEnter:h=>{h.pointerType==="mouse"&&u(h)},onPointerLeave:d,onPointerUp:h=>{r.current&&u(h),c(h.currentTarget)},onPointerCancel:h=>c(h.currentTarget),onClick:h=>{h.detail===0&&o(h.currentTarget)},children:l.jsx(Bs,{})})}const mn=Math.PI/180,{sin:Nt,cos:Pt}=Math;function ev({alpha:n,beta:e,gamma:t}){return!Number.isFinite(e)||!Number.isFinite(t)?null:{a:Number.isFinite(n)?n*mn:null,b:e*mn,g:t*mn}}function Gr(n){const e=Math.asin(Math.min(1,Math.max(-1,n)))/mn;return Math.sign(e)*Math.tanh(Math.max(0,Math.abs(e)-.85)/18)}function tv(n,e,t=0){const i=n.a===null||e.a===null?0:e.a-n.a,r=Nt(e.g),s=-Nt(e.b)*Pt(e.g),a=Pt(e.b)*Pt(e.g),o=Pt(i)*r-Nt(i)*s,c=Nt(i)*r+Pt(i)*s,u=Pt(n.g)*o-Nt(n.g)*(Pt(n.b)*a-Nt(n.b)*c),d=-Pt(n.b)*c-Nt(n.b)*a,h=id(n,e),f=u+.48*h,m=Pt(t*mn),x=Nt(t*mn);return[.9*Gr(f*m+d*x),.82*Gr(d*m-f*x)]}function id(n,e){if(n.a===null||e.a===null)return 0;const t=e.a-n.a;return Pt(n.b)*(Nt(t)*Pt(e.g)+Pt(t)*Nt(e.b)*Nt(e.g))-Nt(n.b)*Pt(e.b)*Nt(e.g)}function nv({accelerationIncludingGravity:n}){if(!n||![n.x,n.y,n.z].every(Number.isFinite))return null;const e=Math.hypot(n.x,n.y,n.z);return e<3?null:{x:n.x/e,y:n.y/e,z:n.z/e}}function iv(n,e,t){const i=(Math.abs(n.y)>Math.abs(n.z)?n.y:n.z)<0?-1:1,r=(n.x-e.x)*i,s=n.z*e.y-n.y*e.z,a=Pt(t*mn),o=Nt(t*mn);return[.9*Gr(r*a+s*o),.82*Gr(s*a-r*o)]}const _0=n=>Math.max(-1,Math.min(1,n));function rv(n,{busy:e,paint:t}){let i=null,r=null,s=null,a=!1,o=!1,c=0,u=0,d=0,h=0,f=0,m=0,x=0,v=0,g;function p(){clearTimeout(g),i=r=null,h=f=m=x=v=c=u=d=0,n.hasAttribute("data-tilt")&&(delete n.dataset.tilt,e()||t(0,0,0))}function S(){var M;if(e())return c=u=d=NaN,!1;const C=window.orientation??((M=window.screen.orientation)==null?void 0:M.angle)??0;return s!==C&&(p(),s=C),!0}function _(){const C=_0(h+x),M=_0(f+v);Math.abs(C-c)+Math.abs(M-u)+Math.abs(m-d)<.012||(c=C,u=M,d=m,n.dataset.tilt="",t(C,M,m))}function y(C){const M=ev(C);!M||!S()||(i||(i=M),[h,f]=tv(i,M,s),m=Gr(id(i,M)),_())}function L(C){if(!S())return;if(!i){const b=nv(C);b&&(r||(r=b),[h,f]=iv(r,b,s))}const M=C.acceleration;if(M&&Number.isFinite(M.x)&&Number.isFinite(M.y)){const b=Pt(s*mn),U=Nt(s*mn),B=j=>Math.sign(j)*Math.min(.48,Math.max(0,Math.abs(j)-.42)*.14);x=B(-M.x*b+M.y*U),v=B(M.y*b+M.x*U),clearTimeout(g),(x||v)&&(g=setTimeout(()=>{x=v=0,e()||_()},130))}_()}function E(){const C=a&&!document.hidden&&n.isConnected;o!==C&&(o=C,C?(window.addEventListener("deviceorientation",y),window.addEventListener("devicemotion",L)):(window.removeEventListener("deviceorientation",y),window.removeEventListener("devicemotion",L),p()))}const A=new IntersectionObserver(C=>{a=C[C.length-1].isIntersecting,E()});return A.observe(n),document.addEventListener("visibilitychange",E),window.addEventListener("orientationchange",p),()=>{A.disconnect(),document.removeEventListener("visibilitychange",E),window.removeEventListener("orientationchange",p),window.removeEventListener("deviceorientation",y),window.removeEventListener("devicemotion",L),p()}}const sv=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,y0=()=>window.isSecureContext&&(navigator.maxTouchPoints||matchMedia("(pointer:coarse)").matches)&&!!(window.DeviceOrientationEvent||window.DeviceMotionEvent);let Lr;function av(){if(!Lr){const n=[window.DeviceOrientationEvent,window.DeviceMotionEvent].find(e=>typeof(e==null?void 0:e.requestPermission)=="function");if(!n)return null;try{Lr=Promise.resolve(n.requestPermission()).then(e=>e==="granted",()=>!1)}catch{Lr=Promise.resolve(!1)}}return Lr}function ov(n,{prize:e,drag:t,filing:i,flying:r}){const[s,a]=w.useState(()=>Lr),[o,c]=w.useState(sv);return w.useEffect(()=>{const u=matchMedia("(prefers-reduced-motion: reduce)"),d=()=>c(u.matches);return u.addEventListener("change",d),()=>u.removeEventListener("change",d)},[]),w.useEffect(()=>{var m;if(n==null||o||!y0())return;const u=(m=e.current)==null?void 0:m.querySelector(".cw-pin-card");if(!u)return;let d=!1,h;function f(x){d||!x||(h=rv(u,{busy:()=>{var v;return t.current||i.current||((v=r.current)==null?void 0:v.playState)==="running"||u.hasAttribute("data-touching")},paint:(v,g,p)=>mi(u,v,g,p)}))}return s?s.then(f):f(!0),()=>{d=!0,h==null||h()}},[n,o,s,e,t,i,r]),()=>{if(o||s||!y0())return;const u=av();u&&a(u)}}const lv=Object.assign({"/src/coinw/gallery/role-0.png":tx,"/src/coinw/gallery/role-1.png":nx,"/src/coinw/gallery/role-10.png":ix,"/src/coinw/gallery/role-11.png":rx,"/src/coinw/gallery/role-12.png":sx,"/src/coinw/gallery/role-13.png":ax,"/src/coinw/gallery/role-14.png":ox,"/src/coinw/gallery/role-15.png":lx,"/src/coinw/gallery/role-16.png":cx,"/src/coinw/gallery/role-17.png":ux,"/src/coinw/gallery/role-18.png":dx,"/src/coinw/gallery/role-19.png":hx,"/src/coinw/gallery/role-2.png":fx,"/src/coinw/gallery/role-20.png":px,"/src/coinw/gallery/role-21.png":mx,"/src/coinw/gallery/role-22.png":gx,"/src/coinw/gallery/role-23.png":xx,"/src/coinw/gallery/role-24.png":vx,"/src/coinw/gallery/role-25.png":_x,"/src/coinw/gallery/role-26.png":yx,"/src/coinw/gallery/role-27.png":Mx,"/src/coinw/gallery/role-28.png":Sx,"/src/coinw/gallery/role-29.png":bx,"/src/coinw/gallery/role-3.png":wx,"/src/coinw/gallery/role-30.png":Ex,"/src/coinw/gallery/role-31.png":Ax,"/src/coinw/gallery/role-4.png":Cx,"/src/coinw/gallery/role-5.png":Tx,"/src/coinw/gallery/role-6.png":Rx,"/src/coinw/gallery/role-7.png":Lx,"/src/coinw/gallery/role-8.png":Px,"/src/coinw/gallery/role-9.png":Nx}),M0=pr.map((n,e)=>lv["/src/coinw/gallery/role-"+e+".png"]),un=(n,e=0,t=1)=>Math.max(e,Math.min(n,t)),En=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Rs=(n,e)=>pr[n][e?1:0];function cv(){const n=pr.map((e,t)=>t);for(let e=n.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n}function uv(n){if(n.pointerType==="touch"||En())return;const e=n.currentTarget,t=e.getBoundingClientRect();e.dataset.direct="true",mi(e,un((n.clientX-t.left)/t.width)*2-1,un((n.clientY-t.top)/t.height)*2-1)}function S0(n){n.currentTarget.hasAttribute("data-tilt")||mi(n.currentTarget,0,0)}const b0=(n=!1)=>Array.from({length:35},(e,t)=>(t/34*100).toFixed(3)+"% "+(n?99.4-t%2*2.2:.6+t%2*2.2)+"%").join(","),dv={"--upper":"polygon("+b0()+",100% 100%,0 100%)","--lower":"polygon(0 0,100% 0,"+b0(!0).split(",").reverse().join(",")+")"},rd=new URLSearchParams(location.search);var D0;const sd=(D0=rd.get("pack"))==null?void 0:D0.toLowerCase(),hl=["a","b","c"].includes(sd),ad=hl?"mimo.coinw.box.proof":rd.get("curl")==="1"?"mimo.coinw.box.curl":"mimo.coinw.box",od=()=>{const n=cv();return{columns:Array.from({length:5},(e,t)=>n.filter((i,r)=>r%5===t)),stored:[],current:null}};function hv(){var n,e;try{const t=JSON.parse(sessionStorage.getItem(ad));if(((n=t==null?void 0:t.columns)==null?void 0:n.length)===5&&t.columns.every(Array.isArray)){const i=[...t.columns.flat(),...t.stored];if(i.length===32&&new Set(i).size===32&&i.every(r=>Number.isInteger(r)&&pr[r]))return{...t,loose:t.loose&&((e=t.columns[t.loose.slot])==null?void 0:e[0])===t.loose.id?t.loose:null}}}catch{}return od()}function fv(n){const e=n.columns.flatMap((r,s)=>r.map((a,o)=>({id:a,pos:s+o*5}))).sort((r,s)=>r.pos-s.pos).map(r=>r.id);if(!e.length)return od();const t=e.length<=5?1:5,i=[...e.slice(t),...e.slice(0,t)];return{...n,columns:n.columns.map((r,s)=>i.filter((a,o)=>o%5===s))}}function pv({en:n,run:e,busy:t,empty:i,turning:r}){const s=w.useRef(null);function a(o){s.current=null,o.currentTarget.style.removeProperty("--rolling")}return l.jsxs("button",{className:"cw-shift","aria-disabled":t||r,onClick:e,onPointerDown:o=>{r||(s.current=o.clientX,o.currentTarget.setPointerCapture(o.pointerId))},onPointerMove:o=>{s.current!=null&&o.currentTarget.style.setProperty("--rolling",un(o.clientX-s.current,-54,54)+"px")},onPointerUp:a,onPointerCancel:a,onLostPointerCapture:a,disabled:t,"aria-label":i?n?"Repack the box":"重新装盒":n?"Next row":"换一排",children:[l.jsx("span",{className:"cw-engraved",children:i?n?"Reset":"重装":n?"Next":"换排"}),l.jsx("span",{"aria-hidden":"true",className:"cw-knurl",children:l.jsx("i",{})})]})}function mv({en:n,sample:e=null}){const[t,i]=w.useState(hv),[r,s]=w.useState(hl?sd:"a");function a(z){const W=new URL(location.href);W.searchParams.set("pack",z),history.replaceState(history.state,"",W),s(z)}const[o,c]=w.useState(null),u=!!o,{stored:d,current:h}=t,f=(o||t).columns,[m,x]=w.useState(()=>Number.isInteger(e)&&pr[e]?e:null),[v,g]=w.useState(!1),p=m==null?t.loose:null,S=p||(m!=null?{id:m,slot:-1}:null),[_,y]=w.useState(null),L=_||S,E=w.useRef(),A=w.useRef("idle"),C=w.useRef(),M=w.useRef(),b=w.useRef(),U=w.useRef(),B=w.useRef(),j=w.useRef(),Z=w.useRef(),X=w.useRef(),q=w.useRef(!!t.loose),Q=w.useRef(!1),I=w.useRef(!1);w.useEffect(()=>()=>{var z,W;clearTimeout(b.current),(z=Z.current)==null||z.cancel(),(W=M.current)==null||W.cancel()},[]),w.useEffect(()=>{try{sessionStorage.setItem(ad,JSON.stringify(t))}catch{}},[t]);const le=ov(_?null:S==null?void 0:S.id,{prize:B,drag:X,filing:I,flying:Z});function xe(z,W,J){if(q.current||L||u)return;le();const D=z.currentTarget;C.current={source:D,rect:D.querySelector(".cw-deal").getBoundingClientRect()},q.current=!0,A.current="lifting",y({id:W,slot:J})}function ee(){!_||A.current!=="open"||(g(!1),i(z=>({...z,loose:_})),b.current=setTimeout(()=>{var z,W;A.current="idle",y(null),(W=(z=B.current)==null?void 0:z.querySelector(".cw-pin-card"))==null||W.focus({preventScroll:!0})},En()?0:835))}function ge(){var ie;if(!_||A.current==="breaking"||A.current==="open"||A.current==="returning")return;A.current="returning";const z=E.current,W=C.current.source,J=W.getBoundingClientRect(),D=z.getBoundingClientRect(),F=()=>{A.current="idle",q.current=!1,y(null),requestAnimationFrame(()=>W.focus({preventScroll:!0}))},se=getComputedStyle(z).transform;if((ie=M.current)==null||ie.cancel(),En())return F();const N=z.getBoundingClientRect(),T="translate("+(J.left+J.width/2-N.left-N.width/2)+"px,"+(J.top+J.height/2-N.top-N.height/2)+"px) scale("+J.width/N.width+")";M.current=z.animate([{transform:se},{transform:T}],{duration:D.width<J.width+4?90:350,easing:"cubic-bezier(.28,.04,.18,1)",fill:"both"}),M.current.onfinish=F}w.useLayoutEffect(()=>{var _e;if(!_||!E.current)return;const z=E.current,W=B.current,J=W.getBoundingClientRect(),D=C.current.rect,F=((_e=document.querySelector(".mast"))==null?void 0:_e.offsetHeight)||0,se=(F+innerHeight)/2,N=j.current.getBoundingClientRect().bottom,T=Math.max(F+J.height/2+10,Math.min(se-J.height*.09,J.top+J.height/2+F-U.current.getBoundingClientRect().top,J.top+J.height/2+innerHeight-N-12)),ie=U.current.querySelector(".cw-lid").getBoundingClientRect().top,he=matchMedia("(max-width:775px)").matches&&N-ie<=innerHeight-F,de=he?0:un(se-T,0,J.height*.34);W.style.setProperty("--pouch-y",de+"px");const ue=z.getBoundingClientRect(),Ce=he?(ie+N)/2-se:ue.top+ue.height/2-se,Le=D.left+D.width/2-ue.left-ue.width/2,Ie=D.top+D.height/2-ue.top-ue.height/2,We="translate("+Le+"px,"+Ie+"px) scale("+D.width/ue.width+")",Ee=()=>{A.current==="lifting"&&(A.current="sealed",z.dataset.ready="true",z.focus({preventScroll:!0}))};if(Math.abs(Ce)>2&&window.scrollBy({top:Ce,behavior:En()?"instant":"smooth"}),En()){Ee();return}const K=z.animate([{transform:We},{transform:"translate("+Le*.26+"px,"+(Ie*.26-ue.height*.06)+"px) rotate("+un(Le*.008,-3.5,3.5)+"deg) scale(.96)",offset:.53},{transform:"translate(0,0) rotate(0) scale(1)"}],{duration:510,easing:"cubic-bezier(.23,.72,.19,1)"});return M.current=K,K.onfinish=Ee,()=>K.cancel()},[_]);function Ae(z,W,J){var se;const D=B.current;if((se=Z.current)==null||se.cancel(),!D||En()){J==null||J();return}const F=D.animate(z,{duration:W,easing:"cubic-bezier(.2,.78,.18,1)",fill:"forwards"});Z.current=F,F.onfinish=()=>{F.cancel(),Z.current=null,J==null||J()}}w.useLayoutEffect(()=>{p&&(j.current.scrollLeft=0)},[p]),w.useEffect(()=>{var N,T,ie;if(!S||!B.current||S===_)return;const z=j.current,W=p?U.current.querySelectorAll(".cw-stack")[p.slot]:z.querySelector('[data-id="'+m+'"]')||U.current.querySelectorAll(".cw-stack")[2],J=B.current.getBoundingClientRect(),D=((N=document.querySelector(".mast"))==null?void 0:N.offsetHeight)||0,F=()=>{if(!B.current||!z.isConnected||X.current||I.current)return;const he=U.current.getBoundingClientRect();if(he.top>=innerHeight||he.bottom<=0)return;const de=z.getBoundingClientRect().bottom,ue=B.current.offsetParent.getBoundingClientRect().top+B.current.offsetTop,Ce=de>innerHeight-10?de-innerHeight+14:Math.min(0,ue-D-12);Math.abs(Ce)>1&&window.scrollBy({top:Ce,behavior:En()?"instant":"smooth"})},se=requestAnimationFrame(()=>requestAnimationFrame(F));if(W&&!p){const he=W.getBoundingClientRect(),de=he.left+he.width/2-J.left-J.width/2,ue=he.top+he.height/2-J.top-J.height/2,Ce="translate("+de+"px,"+ue+"px) scale("+Math.min(he.width/J.width,.88)+")";Ae([{transform:Ce,opacity:.54},{transform:"translateY(-3%) scale(1.025)",opacity:1,offset:.77},{transform:"none"}],460)}return e===null&&(U.current.matches(":focus-within")||(T=document.activeElement)!=null&&T.matches(":focus-visible"))&&((ie=B.current.querySelector("button"))==null||ie.focus({preventScroll:!0})),()=>cancelAnimationFrame(se)},[p,m]);function V(){var z;p||I.current||((z=Z.current)==null||z.cancel(),x(null),g(!1))}function H(){if(!S||_||I.current)return;I.current=!0;const z=B.current,W=j.current,J=p?W.querySelector(".cw-inlet"):W.querySelector('[data-id="'+S.id+'"]'),D=getComputedStyle(z).transform;z.style.removeProperty("transform");const F=z.getBoundingClientRect(),se=(J||W).getBoundingClientRect(),N=se.left+se.width/2-F.left-F.width/2,T=se.top+se.height/2-F.top-F.height/2,ie="translate("+N+"px,"+T+"px) scale("+Math.min(.6,se.width/F.width,se.height/F.height)+")";Ae([{transform:D},{transform:ie,opacity:1}],310,()=>{if(p){const{slot:he,id:de}=p;i(ue=>{var Ce;return((Ce=ue.loose)==null?void 0:Ce.id)===de?{...ue,loose:null,current:de,stored:[de,...ue.stored],columns:ue.columns.map((Le,Ie)=>Ie===he?Le.slice(1):Le)}:ue}),q.current=!1}x(null),g(!1),I.current=!1,delete W.dataset.over,requestAnimationFrame(()=>{var he;return(he=W.querySelector('[data-id="'+S.id+'"]'))==null?void 0:he.focus({preventScroll:!0})})})}function k(z,W,J,D,F){var N;(N=Z.current)==null||N.cancel(),Q.current=F;const se=B.current.getBoundingClientRect();X.current={id:D,x:W,y:J,w:se.width,h:se.height,touch:F,cx:se.left+se.width/2,cy:se.top+se.height/2},z.dataset.direct="true",mi(z,0,0)}function P(z){z.pointerType==="touch"||_||z.button!==0||!z.isPrimary||I.current||(k(z.currentTarget,z.clientX,z.clientY,z.pointerId,!1),z.currentTarget.setPointerCapture(z.pointerId))}function ae(z){if(z.pointerType==="touch")return;const W=X.current;if(!W){I.current||uv(z);return}W.id===z.pointerId&&ve(z.currentTarget,z.clientX,z.clientY)}function ve(z,W,J){const D=X.current,F=W-D.x,se=J-D.y;if(!D.actual&&Math.hypot(F,se)<5)return;if(D.actual||(D.tilt=!D.touch&&(Math.abs(F)>.8*Math.abs(se)||se<0)),D.actual=!0,D.tilt&&se>D.h*.29&&Math.abs(F)<se&&(D.tilt=!1),D.tilt){Q.current=!0,mi(z,un(F/(D.w*.4),-1,1),un(se/(D.h*.32),-1,1));return}mi(z,0,0),Q.current=!0;const N=B.current,T=j.current,ie=T.getBoundingClientRect(),he=un(se/Math.max(65,ie.top-D.y));let de=En()?1:1-.46*he,ue=F+(D.touch?(1-de)*(D.x-D.cx):0),Ce=se+(D.touch?(1-de)*(D.y-D.cy):0);const Le=D.cy+Ce+D.h*de/2,Ie=W>=ie.left&&W<=ie.right,We=D.touch&&se>=Math.max(40,D.h*.22)&&Le>=ie.top+6;if(D.over=Ie&&se>=(D.touch?Math.max(36,D.h*.15):0)&&J<=ie.bottom+(D.touch?20:8)&&(J>=ie.top-(D.touch?12:8)||We),D.touch&&p){const Ee=T.querySelector(".cw-inlet").getBoundingClientRect(),K=un((Le-ie.top+D.h*.15)/(D.h*.31)),_e=Math.min(K,un((se/D.h-.1)/.24)),Me=_e*_e*(3-2*_e);de+=(Math.min(Ee.width/D.w,Ee.height/D.h)-de)*Me,ue+=(Ee.left+Ee.width/2-D.cx-ue)*Me,Ce+=(Ee.top+Ee.height/2-D.cy-Ce)*Me;const Se=Math.min(ie.bottom,innerHeight)-D.h*de/2-4;Ce=Math.min(Ce,Se-D.cy)}N.dataset.drag="true",T.dataset.over=D.over?"true":"false",N.style.transform="translate3d("+ue+"px,"+Ce+"px,0) scale("+de+")"}function G(z,W=!1){const J=X.current;!J||J.touch||J.id!==z.pointerId||(W||ae(z),z.currentTarget.hasPointerCapture(J.id)&&z.currentTarget.releasePointerCapture(J.id),te(z.currentTarget,W))}function te(z,W){const J=X.current;X.current=null;const D=B.current;if(delete D.dataset.drag,delete z.dataset.direct,!J.actual)return;if(J.tilt){mi(z,0,0);return}if(J.over&&!W){H();return}delete j.current.dataset.over;const F=D.style.transform;D.style.removeProperty("transform"),Ae([{transform:F},{transform:"none"}],330)}w.useLayoutEffect(()=>{if(!S||_)return;const z=U.current,W=B.current.querySelector(".cw-pin-card");let J=null;function D(de){var Ce;if(!J)return;clearTimeout(J.timer);const ue=J.held;J=null,delete W.dataset.touching,delete z.dataset.holding,(de||ue)&&(Q.current=!0),ue&&((Ce=X.current)!=null&&Ce.touch)&&te(W,de)}function F(){D(!0)}function se(de){if(de.touches.length!==1||J||I.current||X.current){F();return}const ue=de.touches[0];Q.current=!1,W.dataset.touching="";const Ce={x:ue.clientX,y:ue.clientY,id:ue.identifier,scroll:scrollY,held:!1};J=Ce,Ce.timer=setTimeout(()=>{if(J!==Ce||!W.isConnected||I.current||Math.abs(scrollY-Ce.scroll)>6){F();return}k(W,Ce.x,Ce.y,Ce.id,!0),Ce.held=!0,z.dataset.holding=""},350)}function N(de){if(!J)return;const ue=de.touches[0];if(de.touches.length!==1||ue.identifier!==J.id){F();return}if(!J.held){Math.hypot(ue.clientX-J.x,ue.clientY-J.y)>9&&F();return}if(!de.cancelable){F();return}de.preventDefault(),ve(W,ue.clientX,ue.clientY)}function T(de){if(!J)return;const ue=de.changedTouches[0];if(!ue||ue.identifier!==J.id){F();return}J.held&&(de.cancelable&&de.preventDefault(),ve(W,ue.clientX,ue.clientY)),D(!1)}function ie(de){J&&de.preventDefault()}function he(de){de.touches.length>1&&F()}return W.addEventListener("touchstart",se,{passive:!0}),W.addEventListener("touchmove",N,{passive:!1}),W.addEventListener("touchend",T,{passive:!1}),W.addEventListener("touchcancel",F),W.addEventListener("contextmenu",ie),document.addEventListener("touchstart",he,{passive:!0}),document.addEventListener("visibilitychange",F),window.addEventListener("blur",F),()=>{var de;J&&(clearTimeout(J.timer),delete z.dataset.holding,delete W.dataset.touching),(de=X.current)!=null&&de.touch&&(X.current=null),W.removeEventListener("touchstart",se),W.removeEventListener("touchmove",N),W.removeEventListener("touchend",T),W.removeEventListener("touchcancel",F),W.removeEventListener("contextmenu",ie),document.removeEventListener("touchstart",he),document.removeEventListener("visibilitychange",F),window.removeEventListener("blur",F)}},[p,m,_]);function Y(){if(u||S||q.current)return;const z=fv(t);En()?i(z):c(z)}w.useLayoutEffect(()=>{if(!o)return;let z=!1;const W=U.current.querySelector(".cw-chest").getAnimations({subtree:!0}).filter(J=>{var D;return(D=J.animationName)==null?void 0:D.startsWith("cw-feed-")});return Promise.allSettled(W.map(J=>J.finished)).then(()=>{z||(i(o),c(null))}),()=>{z=!0}},[o]);function ne(z){if(!(p||I.current||q.current||u)){if(m===z){V();return}le(),g(!1),x(z)}}const R=p?n?"Tap to flip · Drag down":"轻点翻面 · 下拖收藏":m!=null?n?"Tap to flip":"轻点翻面 · 点空白收起":"";return l.jsxs("section",{className:"cw-collect cw-tactile","data-print":r,ref:U,style:dv,"data-loose":!!p,"data-reading":!!L,"data-picking":!!_,"aria-label":n?"Trader DNA card box":"Trader DNA 卡包盒",onKeyDown:z=>{z.key==="Escape"&&L&&(z.stopPropagation(),_?ge():v?g(!1):V())},children:[l.jsxs("div",{className:"cw-lid",children:[l.jsx("h2",{children:"Trader DNA"}),hl&&l.jsx("div",{className:"cw-proofs",role:"group","aria-label":n?"Wrapper designs":"卡包外观对比",children:[["a","珠白铝箔","Pearl"],["b","黑箔问号","Mystery"],["c","夜行列车","Night Line"]].map(([z,W,J])=>{const D=z.toUpperCase()+" · "+(n?J:W);return l.jsx("button",{type:"button",title:D,"aria-label":D,"aria-pressed":z===r,disabled:!!L||u,onClick:()=>a(z),children:z.toUpperCase()},z)})})]}),l.jsxs("div",{className:"cw-chest","data-busy":u,children:[l.jsx("div",{className:"cw-rim","aria-hidden":"true"}),l.jsx("div",{className:"cw-hand",children:f.map((z,W)=>l.jsxs("div",{className:"cw-stack",style:{"--art-x":W*25+"%","--lane-delay":(4-W)*39+"ms","--inset-x":(2-W)*.74+"%"},"data-taken":(L==null?void 0:L.slot)===W,"data-feed":u?t.columns[W].length>1?"forward":"rise":void 0,children:[z.slice(1).map((J,D)=>l.jsx("span",{"aria-hidden":"true",className:"cw-reserve",style:{"--n":D+1,"--delta":2-W,"--queue-start":5.45*Math.max(-1,D+2-t.columns[W].length)+"%"},children:D===0&&(L==null?void 0:L.slot)===W&&l.jsx(Bs,{})},J)),u&&t.columns[W].length>0&&l.jsx("span",{className:"cw-pack cw-depart","aria-hidden":"true",children:l.jsx(Bs,{})}),z.length>0&&l.jsx("button",{type:"button",className:"cw-pack",disabled:u||!!L,"aria-label":n?"Choose pack "+(W+1):"选取第 "+(W+1)+" 包",onClick:J=>xe(J,z[0],W),children:l.jsx(Bs,{})},z[0])]},W))}),l.jsxs("div",{className:"cw-spine",children:[l.jsx("strong",{children:"CoinW"}),l.jsx("small",{"aria-live":"polite",children:S?Rs(S.id,n):h==null?"GARY  /  SERIES 01":"GARY   /   "+Rs(h,n)}),l.jsx("span",{className:"cw-hint",children:p?l.jsxs(l.Fragment,{children:[l.jsx("span",{className:"cw-mouse-hint",children:R}),l.jsx("span",{className:"cw-touch-hint",children:n?"Tap to flip · Hold to drag":"轻点翻面 · 长按下拖收藏"}),l.jsx("span",{className:"cw-held-hint",children:n?"Drag to the slot":"拖至卡槽收藏"})]}):R}),l.jsx(pv,{run:Y,en:n,busy:!!L,turning:u,empty:d.length===32})]}),L&&l.jsxs("div",{className:"cw-display","data-panel":L.slot,style:{"--art-x":L.slot*25+"%"},"data-opening":!!(_&&p),children:[p?l.jsx("div",{className:"cw-scrim"}):l.jsx("button",{type:"button",className:"cw-scrim","aria-label":_?n?"Put back pack":"放回卡包":n?"Close card":"收起卡片",onClick:_?ge:V}),l.jsxs("div",{className:"cw-prize",ref:B,children:[_&&l.jsx(Qx,{en:n,onTear:ee,stage:E,started:A}),S&&l.jsxs(l.Fragment,{children:[(p||m===e)&&l.jsx(jx,{id:S.id}),l.jsx("button",{className:"cw-pin-card",disabled:!!_,"aria-label":dl(S.id,n)+" · "+(n?"Flip ":"翻面 ")+Rs(S.id,n)+(p?n?", down arrow to file":"，下方向键收入卡槽":""),"aria-pressed":v,onPointerDown:P,onPointerMove:ae,onPointerLeave:S0,onPointerUp:z=>G(z),onPointerCancel:z=>G(z,!0),onLostPointerCapture:z=>G(z,!0),onKeyDown:z=>{z.key==="ArrowDown"&&(z.preventDefault(),H())},onClick:z=>{!I.current&&(!z.detail||!Q.current)&&(le(),delete z.currentTarget.dataset.direct,S0(z),g(W=>!W))},children:l.jsx("span",{className:"cw-incline",children:l.jsx(v0,{id:S.id,src:M0[S.id],en:n,back:v})})})]})]})]},L.id)]}),l.jsxs("div",{className:"cw-drawer",role:"group","aria-label":n?"Card slot":"卡槽",ref:j,"data-empty":!d.length,children:[p&&l.jsx("span",{className:"cw-inlet","aria-hidden":"true"}),d.map(z=>l.jsx("button",{"data-id":z,className:"cw-file","aria-label":(n?"Review ":"取出 ")+Rs(z,n),disabled:u||!!p||!!_,"data-selected":m===z,onClick:()=>ne(z),children:l.jsx(v0,{mini:!0,id:z,src:M0[z],en:n})},z))]})]})}const gv="/mimo_portfolio/assets/ticket-LzPP7rdj.png",xv="/mimo_portfolio/assets/c2c-beat-kukcptFu.mp4",w0="/mimo_portfolio/assets/c2c-light-ewc6hrkV.mp4",vv="/mimo_portfolio/assets/c2c-mobile-DGSoWbCO.mp4",_v="/mimo_portfolio/assets/c2c-offer-MCkDfsaj.png",yv="/mimo_portfolio/assets/c2c-offer-CCZJ5aZN.webp",Mv="/mimo_portfolio/assets/leather-Jtf-tYzg.webp",Sv="/mimo_portfolio/assets/bank-iris-CCAxT_bk.webp",bv="/mimo_portfolio/assets/bank-pearl-5prQyLNr.webp",wv="/mimo_portfolio/assets/bank-obsidian-BsOtuVsG.webp",Ks=()=>Wr!=="fast"||matchMedia("(max-width:740px)").matches,Ev={"--leather":"url("+Mv+")","--iris":"url("+Sv+")","--pearl":"url("+bv+")","--obsidian":"url("+wv+")"};function Av({en:n}){const e=w.useRef();return w.useEffect(()=>{var m;const t=e.current,i=matchMedia("(prefers-reduced-motion:reduce)"),r=Ks();let s=!1,a=!1;const o=()=>s&&!i.matches&&!document.hidden,c=Md(t,t.parentElement,o,null,r?.55:0,w0);function u(){t.preload="auto",xl(t),!t.hasAttribute("src")&&(t.muted=!0,t.src=vl(r?Wr==="slow"?w0:vv:xv))}function d(){const x=(a||s)&&!document.hidden&&!i.matches;x&&u(),o()?c.sync():(t.pause(),x||(t.preload="none",gl(t,!0)))}const h=(m=navigator.connection)!=null&&m.saveData?null:new IntersectionObserver(([x])=>{a=x.isIntersecting,d()},{rootMargin:"260px 0px"});h==null||h.observe(t);const f=new IntersectionObserver(([x])=>{s=x.isIntersecting&&x.intersectionRatio>=.3,d()},{threshold:[0,.3]});return f.observe(t),i.addEventListener("change",d),document.addEventListener("visibilitychange",d),()=>{h==null||h.disconnect(),f.disconnect(),i.removeEventListener("change",d),c.destroy(),document.removeEventListener("visibilitychange",d),t.pause(),t.src.startsWith("blob:")&&URL.revokeObjectURL(t.src),t.removeAttribute("src"),t.load()}},[]),l.jsxs("section",{className:"cw-film","aria-label":n?"C2C order walkthrough":"C2C 交易流程演示",children:[l.jsx("video",{ref:e,poster:Ks()?yv:_v,muted:!0,loop:!0,playsInline:!0,preload:"none"}),l.jsx(Sd,{en:n})]})}function Cv({en:n}){const e=w.useRef(null),[t,i]=w.useState(()=>({}));return w.useEffect(()=>{if(!t)return;const r=new IntersectionObserver(s=>{for(const a of s){if(!a.isIntersecting)continue;r.unobserve(a.target);const o=a.target.matches(".cw-questions")?"cw-follow":a.target.classList[0];i(c=>({...c,[o]:!0}))}},{rootMargin:"260px 0px"});for(const s of e.current.querySelectorAll(".cw-wallet,.cw-follow,.cw-questions,.cw-collect,.cw-community"))r.observe(s);return()=>r.disconnect()},[]),l.jsxs("div",{className:"cw-story",ref:e,lang:n?"en":"zh-CN",style:Ks()?Ev:void 0,"data-phone":Ks()?"":void 0,"data-wait-wallet":t&&!t["cw-wallet"]?"":void 0,"data-wait-pack":t&&!t["cw-collect"]?"":void 0,children:[l.jsxs("header",{className:"case-intro cw-identity",children:[l.jsx("h1",{tabIndex:-1,"aria-label":"CoinW",children:l.jsxs("span",{className:"cw-lockup",children:[l.jsx("img",{src:Or,alt:""}),"CoinW"]})}),l.jsxs("div",{className:"cw-details",children:[l.jsx("h2",{children:n?"Digital asset exchange":"数字资产交易所"}),l.jsxs("p",{children:[ml.coinw[+n]," · ",n?"Web & App":"Web 与 App"]}),l.jsx("p",{children:n?"P2P · Copy trading · Community · Campaigns":"场外交易 / 跟单 / 社区 / 活动设计"})]})]}),l.jsx(Rf,{en:n}),l.jsx(Av,{en:n}),l.jsx(bf,{en:n}),l.jsx(wf,{en:n}),l.jsx(Vf,{en:n}),l.jsx(e1,{en:n,ready:!t||!!t["cw-follow"]}),l.jsx(mv,{en:n}),l.jsx(ex,{en:n,ready:!t||!!t["cw-community"]}),l.jsx("figure",{className:"cw-ticket",children:l.jsx("img",{src:gv,alt:n?"CoinW keepsake ticket with an embossed Gary":"压有 Gary 浮雕的 CoinW 纪念票根",loading:"lazy"})})]})}const Tv=`#version 300 es
out vec2 pos;
void main(){
 vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 pos=vec2(p.x,1.-p.y);
 gl_Position=vec4(p*2.-1.,0.,1.);
}`,Rv=`#version 300 es
precision highp float;
in vec2 pos;
out vec4 result;
uniform sampler2D art;
uniform float focus;
uniform float energy;
float bell(float z){return exp(-z*z);}
`,Lv=`
// A bank of narrow cylindrical lenses. The edges pick up a silver line,
// while the wide central face transmits the original green.
void main(){
 float x=pos.x+.026*(pos.y-.5);
 float lens=fract(x*43.)*2.-1.;
 float band=energy*bell((x-focus)*7.);
 float curve=lens*inversesqrt(1.12-lens*lens);
 vec2 deflect=vec2(-curve,.024*lens*lens)*band*.015;
 vec3 c=texture(art,pos+deflect).rgb;
 if(band>.01){
   c.r=texture(art,pos+deflect*1.045).r;
   c.b=texture(art,pos+deflect*.96).b;
   float shine=.21*bell((lens+.86)*17.)+.084*bell((lens+.64)*4.)+.22*bell((lens-.96)*70.);
   c+=band*(shine*vec3(.77,.92,.88)-c*.21*lens);
 }
 result=vec4(c,1.);
}`,Pv=`
void main(){
 vec3 c=texture(art,pos).rgb;
 float l=dot(c,vec3(.23,.63,.14));
 float axis=.466+.122*pos.x;
 float dy=pos.y-axis;
 float offset=pos.x-focus;
 float heat=1.-smoothstep(.058,.108,abs(offset));
 float fall=bell(dy*2.);
 // Neutralise the original fixed green reflection on the second plate.
 float cool=smoothstep(.01,.26,c.g-c.r);
 vec3 passive=mix(c,vec3(l),cool*.96)*(.73-.21*cool);
 vec3 tint=vec3(.08,1.,.79);
 vec3 highlight=mix(c,l*tint,.82)+tint*(.027*fall+.31*l)+.6*smoothstep(.67,1.,l);
 vec3 lit=mix(passive,highlight,heat);
 lit+=energy*(tint+.4)*bell(offset*53.)*bell(dy*32.);
 lit+=energy*.19*tint*bell(offset*12.)*bell(dy*8.);
 result=vec4(lit,1.);
}`;function Nv(n,e,t){const i=n.getContext("webgl2",{alpha:!1,depth:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!i)return null;const r=i.createProgram();for(const[c,u]of[[i.VERTEX_SHADER,Tv],[i.FRAGMENT_SHADER,Rv+(t==="glass"?Lv:Pv)]]){const d=i.createShader(c);i.shaderSource(d,u),i.compileShader(d),i.attachShader(r,d),i.deleteShader(d)}if(i.linkProgram(r),!i.getProgramParameter(r,i.LINK_STATUS))return i.deleteProgram(r),null;i.useProgram(r);const s=i.createTexture();i.bindTexture(i.TEXTURE_2D,s),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e);const a=i.getUniformLocation(r,"focus"),o=i.getUniformLocation(r,"energy");return{draw(c,u){i.uniform1f(a,c),i.uniform1f(o,u),i.drawArrays(i.TRIANGLES,0,3),n.setAttribute("data-painted","")},dispose(){i.deleteTexture(s),i.deleteProgram(r)}}}const Ls=[.219,.403,.586,.777],Iv=n=>n*n*(3-2*n);function ld({src:n,scene:e,stage:t=0,alt:i}){const r=w.useRef(null),s=w.useRef(null);w.useEffect(()=>{const o=r.current,c=o.querySelector("img"),u=o.querySelector("canvas"),d=matchMedia("(prefers-reduced-motion: reduce)"),h=e==="beam";let f=null,m=0,x=!1,v=!1,g=!1,p=!1,S=h?Ls[0]:.26,_=S,y=S,L=0,E=0,A=0;function C(Q){if(m=0,!x||document.hidden||!g||p||!f&&(!h&&d.matches||(f=Nv(u,c,e),!f)))return;const I=Math.min(64,Q-A);if(A=Q,h){const le=d.matches?1:Math.min(1,(Q-L)/730);S=_+(y-_)*Iv(le),f.draw(S,.22+.78*Math.sin(le*Math.PI)),le<1&&(m=requestAnimationFrame(C))}else if(d.matches)u.removeAttribute("data-painted");else{v||(L=Q,v=!0);const le=Math.min(1,(Q-L)/1850);if(le<1)S=.28+.83*(le*le*(2-le)),E=Math.min(1,le*8);else{const xe=1-Math.exp(-I/95);y>=0&&(S+=(y-S)*xe),E+=((y<0?0:.8)-E)*xe}if(E<.007&&le>=1){u.removeAttribute("data-painted");return}f.draw(S,E),(le<1||Math.abs(S-y)>5e-4||Math.abs(E-.8)>.002)&&(m=requestAnimationFrame(C))}}function M(){!m&&!p&&(m=requestAnimationFrame(C))}s.current=Q=>{L=performance.now(),_=Q===0&&S>.75?Ls[0]:S,y=Ls[Q],M()},h||(y=-1);function b(Q){if(d.matches||Q.pointerType==="touch"||performance.now()-L<1850)return;const I=o.getBoundingClientRect();y=(Q.clientX-I.left)/I.width,E<.01&&(S=y),M()}function U(){y=-1,M()}function B(){L=performance.now(),y=-1,M()}function j(){g=c.naturalWidth>0,M()}function Z(Q){Q.preventDefault(),f=null,g=!1,u.removeAttribute("data-painted")}const X=new IntersectionObserver(([Q])=>{x=Q.isIntersecting,x&&M()},{rootMargin:h?"0px":"0px 0px -20% 0px"});X.observe(o),c.addEventListener("load",j),c.complete&&j();const q=[[d,"change",M],[u,"webglcontextlost",Z],[u,"webglcontextrestored",j],[document,"visibilitychange",M]];return h||q.push([o,"pointermove",b],[o,"pointerleave",U],[o,"click",B]),q.forEach(([Q,I,le])=>Q.addEventListener(I,le)),()=>{p=!0,X.disconnect(),cancelAnimationFrame(m),q.forEach(([Q,I,le])=>Q.removeEventListener(I,le)),c.removeEventListener("load",j),f==null||f.dispose(),s.current=null}},[e]),w.useEffect(()=>{var o;e==="beam"&&((o=s.current)==null||o.call(s,t))},[t,e]);const a=e==="glass"?"button":"div";return l.jsxs(a,{className:"bc-light bc-"+e,ref:r,style:e==="beam"?{"--center":Ls[t]*100+"%"}:void 0,type:a==="button"?"button":void 0,children:[l.jsx("img",{src:n,alt:i,draggable:"false"}),e==="beam"&&l.jsx("img",{className:"bc-fallback",src:n,alt:"",draggable:"false"}),l.jsx("canvas",{width:"1672",height:"941","aria-hidden":"true"})]})}const Fv="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%23ffca59'/%3e%3cpath%20d='M12%2048V22L19%2015%2032%2028%2045%2015%2052%2022V48L42%2042V30.5L32%2040.5%2022%2030.5V42Z'/%3e%3c/svg%3e",Dv="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%23ab94ff'/%3e%3cpath%20d='M12%2016H25L32%2023%2039%2016H52L38%2030H26ZM12%2048%2026%2034H38L52%2048H39L32%2041%2025%2048Z'/%3e%3c/svg%3e",Uv="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%2336e5b8'/%3e%3cpath%20d='M12%2017H38L29%2026H12ZM27%2033%2037%2023V43L27%2049Z'/%3e%3ccircle%20cx='47'%20cy='22.5'%20r='6'/%3e%3c/svg%3e",so=[{name:"Money",mark:Fv},{name:"ArcadeX",mark:Dv},{name:"Tandot",mark:Uv}],E0=[[17682,16904,15276],[68204,62140,58942]],kv=new Intl.NumberFormat("en-US");function Ov({index:n,period:e,votes:t,en:i}){const r=E0.map((s,a)=>kv.format(s[n]+ +(t[a]===n)));return l.jsxs("span",{className:"bv-score",children:[l.jsx("span",{className:"bv-read",children:r[e]}),Array.from(r[0],(s,a)=>s===","?l.jsx("span",{"aria-hidden":"true",children:","},a):l.jsx("span",{className:"bv-digit","aria-hidden":"true",style:{"--delay":a*22+"ms"},children:l.jsx("span",{style:{transform:"translateY("+-50*e+"%)"},children:E0.map((o,c)=>l.jsx("span",{children:a===r[c].length-1?l.jsxs("span",{className:"bv-tick","data-voted":t[c]===n,children:[l.jsx("span",{children:o[n]%10}),l.jsx("span",{children:(o[n]+1)%10})]}):r[c][a]},c))})},a)),l.jsx("small",{children:i?"votes":"票"})]})}function Bv({en:n}){const[e,t]=w.useState(0),[i,r]=w.useState(null),[s,a]=w.useState([null,null]),o=w.useRef(null),c=w.useRef(null),u=w.useRef(null),d=(g,p)=>n?p:g,h=s[e],f=d("生态热力榜","Ecosystem Ranking");w.useLayoutEffect(()=>{u.current==="reset"?c.current.focus({preventScroll:!0}):u.current!==null&&o.current.children[u.current].querySelector(i===null?".bv-trigger":".bv-cancel").focus({preventScroll:!0}),u.current=null},[i,h]);function m(g){u.current=g??i,r(g)}function x(g){u.current=g===null?h??i:"reset",a(p=>p.map((S,_)=>_===e?g:S)),r(null)}function v(g){g!==e&&(r(null),t(g))}return l.jsx("section",{className:"bc-vote","aria-label":f,children:l.jsxs("div",{className:"bv-inner",onKeyDown:g=>{i!==null&&g.key==="Escape"&&(g.stopPropagation(),g.preventDefault(),m(null))},children:[l.jsxs("div",{className:"bv-bar",children:[l.jsx("h2",{children:f}),l.jsxs("div",{className:"bv-period","data-month":e===1,children:[[d("周榜","Weekly"),d("月榜","Monthly")].map((g,p)=>l.jsx("button",{type:"button","aria-pressed":e===p,onClick:()=>v(p),children:g},p)),l.jsx("button",{type:"button",className:"bv-switch",role:"switch","aria-checked":e===1,"aria-label":d("按月查看","Show monthly ranking"),onClick:()=>v(1-e)})]})]}),l.jsx("div",{className:"bv-list",ref:o,children:so.map(({name:g,mark:p},S)=>{const _=i===S,y=h===S;return l.jsxs("div",{className:"bv-row","data-confirm":_,"data-done":y,children:[l.jsxs("span",{className:"bv-rank",children:["0",S+1]}),l.jsxs("span",{className:"bv-name",children:[l.jsx("img",{className:"bv-mark",src:p,alt:""}),g]}),l.jsx(Ov,{index:S,period:e,votes:s,en:n}),l.jsx("button",{type:"button",className:"bv-trigger",inert:_||h!==null,"aria-label":d("投票给 "+g,"Vote for "+g),onClick:()=>m(S),children:l.jsx("span",{children:d("投票","Vote")})}),l.jsxs("div",{className:"bv-confirm",inert:!_,children:[l.jsx("button",{type:"button",className:"bv-cancel",onClick:()=>m(null),children:d("取消","Cancel")}),l.jsxs("button",{type:"button",className:"bv-submit",onClick:()=>x(S),"aria-label":d("确认投票给 "+g,"Confirm vote for "+g),children:[d("确认","Confirm"),l.jsx("span",{children:d("投票"," vote")})]})]}),l.jsxs("span",{className:"bv-done","aria-hidden":!y,children:[l.jsx(O0,{"aria-hidden":"true",weight:"bold"}),d("已投票","Voted")]})]},g)})}),l.jsxs("div",{className:"bc-vote-controls",children:[l.jsx("span",{children:e?d("示例数据 · 每月一票","Demo · One vote per month"):d("示例数据 · 每周一票","Demo · One vote per week")}),l.jsx("button",{type:"button",className:"bv-reset",ref:c,inert:h===null,onClick:()=>x(null),children:d("重置演示","Reset demo")}),l.jsx("span",{className:"bv-read",role:"status",children:h!==null&&d("已投票给 "+so[h].name,"Voted for "+so[h].name)})]})]})})}const Hv=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="136.031" height="26.6667" viewBox="0 0 136.031 26.6667" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Group 1707484006">
<path id="Vector" d="M132.739 17.4509C132.739 16.6958 132.533 16.1043 132.12 15.6767C131.721 15.2495 131.172 15.0356 130.474 15.0356C129.661 15.0501 129.02 15.342 128.55 15.9121C128.08 16.4818 127.845 17.2017 127.845 18.071H127.011C127.011 16.7313 127.203 15.6271 127.588 14.7578C127.987 13.8744 128.543 13.2187 129.255 12.7915C129.982 12.3498 130.837 12.1289 131.82 12.1289C132.675 12.1289 133.416 12.3138 134.043 12.6845C134.685 13.0406 135.176 13.5465 135.518 14.2022C135.86 14.8575 136.031 15.6343 136.031 16.5319V23.7353H132.739V17.4509ZM124.553 12.2569H127.845V23.7353H124.553V12.2569Z" fill="white"/>
<path id="Vector_2" d="M118.1 12.2566H121.392V23.735H118.1V12.2566ZM119.746 7.19102C120.273 7.19102 120.7 7.36181 121.028 7.7038C121.37 8.04578 121.541 8.47336 121.541 8.98614C121.541 9.49931 121.37 9.92688 121.028 10.2689C120.7 10.6108 120.273 10.7816 119.746 10.7816C119.247 10.7816 118.827 10.6108 118.485 10.2689C118.143 9.92688 117.972 9.49931 117.972 8.98614C117.972 8.47336 118.143 8.04578 118.485 7.7038C118.827 7.36181 119.247 7.19102 119.746 7.19102Z" fill="white"/>
<path id="Vector_3" d="M109.431 18.755C108.804 18.755 108.333 18.8616 108.02 19.0756C107.706 19.2892 107.55 19.6311 107.55 20.1015C107.55 20.5574 107.706 20.9207 108.02 21.1917C108.348 21.448 108.79 21.5764 109.345 21.5764C109.83 21.5764 110.257 21.4981 110.628 21.3411C111.012 21.1703 111.326 20.9494 111.568 20.6785C111.825 20.3934 111.981 20.066 112.038 19.6953L112.53 21.5336C112.202 22.3032 111.689 22.8874 110.991 23.2863C110.293 23.6853 109.438 23.8847 108.426 23.8847C107.614 23.8847 106.909 23.7281 106.31 23.4143C105.726 23.101 105.27 22.6735 104.942 22.132C104.629 21.5906 104.472 20.9777 104.472 20.2937C104.472 19.225 104.849 18.3843 105.605 17.7714C106.36 17.1589 107.443 16.8452 108.853 16.8311H112.359V18.755H109.431ZM112.017 16.6175C112.017 15.9904 111.811 15.4987 111.397 15.1426C110.998 14.7864 110.407 14.608 109.623 14.608C109.11 14.608 108.562 14.7008 107.977 14.8862C107.393 15.057 106.802 15.3065 106.203 15.6343L105.177 13.4968C105.747 13.1973 106.303 12.9481 106.844 12.7487C107.386 12.5492 107.942 12.3994 108.511 12.2997C109.082 12.1858 109.701 12.1289 110.371 12.1289C111.924 12.1289 113.122 12.4919 113.962 13.2187C114.803 13.9454 115.23 14.95 115.245 16.2327L115.266 23.7353H112.038L112.017 16.6175Z" fill="white"/>
<path id="Vector_4" d="M99.2611 17.4505C99.2611 16.6955 99.0544 16.104 98.6409 15.6764C98.242 15.2492 97.6933 15.0352 96.9952 15.0352C96.1687 15.0498 95.5203 15.3417 95.0503 15.9118C94.58 16.4815 94.345 17.2014 94.345 18.0707H93.5326C93.5326 16.731 93.7248 15.6267 94.1096 14.7575C94.4944 13.874 95.0431 13.2183 95.7557 12.7912C96.4824 12.3494 97.3372 12.1282 98.3204 12.1282C99.1897 12.1282 99.9378 12.3135 100.565 12.6842C101.206 13.0403 101.698 13.5462 102.04 14.2019C102.382 14.8572 102.553 15.634 102.553 16.5316V23.735H99.2611V17.4505ZM91.0531 7.875H94.345V23.735H91.0531V7.875Z" fill="white"/>
<path id="Vector_5" d="M87.006 13.3471C86.507 12.7346 85.9086 12.257 85.2105 11.915C84.512 11.5589 83.8139 11.3808 83.1158 11.3808C82.4742 11.3808 81.8759 11.502 81.3203 11.7442C80.7788 11.9865 80.2943 12.3285 79.8667 12.7702C79.4533 13.1977 79.1327 13.7033 78.905 14.2875C78.6769 14.8717 78.563 15.506 78.563 16.19C78.563 16.8598 78.6769 17.4869 78.905 18.0711C79.1327 18.6553 79.4533 19.1681 79.8667 19.6098C80.2943 20.0374 80.7788 20.3794 81.3203 20.6358C81.8759 20.878 82.4742 20.9992 83.1158 20.9992C83.7998 20.9992 84.4837 20.8425 85.1677 20.5292C85.8517 20.2013 86.4642 19.7669 87.006 19.2251L88.9937 21.2987C88.4664 21.8402 87.868 22.3102 87.1982 22.7095C86.5429 23.1084 85.8517 23.4217 85.1249 23.6498C84.3981 23.8634 83.6714 23.9704 82.9446 23.9704C81.8189 23.9704 80.7788 23.7778 79.824 23.3934C78.8836 22.9941 78.0571 22.4458 77.3445 21.7473C76.6464 21.0351 76.0977 20.2086 75.6988 19.2678C75.2998 18.3275 75.1 17.3088 75.1 16.2114C75.1 15.1285 75.2998 14.124 75.6988 13.1977C76.0977 12.2715 76.6605 11.4592 77.3873 10.7607C78.114 10.0626 78.9547 9.52113 79.9095 9.13636C80.8786 8.75158 81.9328 8.55937 83.073 8.55937C83.7998 8.55937 84.5193 8.65911 85.2319 8.85856C85.9586 9.05802 86.6353 9.34307 87.2624 9.71333C87.9036 10.0698 88.4737 10.5116 88.9723 11.0389L87.006 13.3471Z" fill="white"/>
<path id="Vector_6" d="M56.0938 8.77305H68.5977V11.5517H64.0236V23.7355H60.6465V11.5517H56.0938V8.77305Z" fill="white"/>
<path id="Vector_7" d="M47.7337 8.55937C48.8739 8.55937 49.9281 8.75158 50.8971 9.13636C51.8803 9.52113 52.7354 10.0626 53.4622 10.7607C54.1889 11.4592 54.7518 12.2715 55.1507 13.1977C55.5641 14.124 55.7705 15.1354 55.7705 16.2328C55.7705 17.3157 55.5641 18.3275 55.1507 19.2678C54.7518 20.2086 54.1889 21.0351 53.4622 21.7473C52.7354 22.4458 51.8803 22.9941 50.8971 23.3934C49.9281 23.7778 48.8739 23.9704 47.7337 23.9704C46.5939 23.9704 45.532 23.7778 44.5488 23.3934C43.5798 22.9941 42.7319 22.4458 42.0052 21.7473C41.2784 21.0351 40.7087 20.2086 40.2953 19.2678C39.8963 18.3275 39.6969 17.3157 39.6969 16.2328C39.6969 15.1354 39.8963 14.124 40.2953 13.1977C40.7087 12.257 41.2784 11.445 42.0052 10.7607C42.7319 10.0626 43.5798 9.52113 44.5488 9.13636C45.532 8.75158 46.5939 8.55937 47.7337 8.55937ZM47.7765 11.4022C47.1494 11.4022 46.5511 11.5234 45.981 11.7656C45.4254 12.0079 44.9336 12.3498 44.506 12.7916C44.093 13.2333 43.7651 13.7461 43.5229 14.3303C43.2806 14.9145 43.1595 15.5488 43.1595 16.2328C43.1595 16.9168 43.2806 17.5579 43.5229 18.1563C43.7651 18.7405 44.0999 19.261 44.5274 19.7168C44.955 20.1585 45.4468 20.5078 46.0024 20.7642C46.5579 21.0064 47.1494 21.1275 47.7765 21.1275C48.4035 21.1275 48.9877 21.0064 49.5292 20.7642C50.0848 20.5078 50.5693 20.1585 50.9827 19.7168C51.3958 19.261 51.7163 18.7405 51.9445 18.1563C52.1867 17.5579 52.3078 16.9168 52.3078 16.2328C52.3078 15.5488 52.1867 14.9145 51.9445 14.3303C51.7163 13.7461 51.3958 13.2333 50.9827 12.7916C50.5693 12.3498 50.0848 12.0079 49.5292 11.7656C48.9877 11.5234 48.4035 11.4022 47.7765 11.4022Z" fill="#10A37F"/>
<path id="Vector_8" d="M31.7516 8.65664C32.8486 8.65664 33.7962 8.80604 34.5944 9.10523C35.3923 9.40442 36.0052 9.83925 36.4324 10.4094C36.8744 10.9649 37.0953 11.6275 37.0953 12.3971C37.0953 13.2094 36.8599 13.9148 36.3899 14.5131C35.9337 15.0974 35.3067 15.489 34.5088 15.6889C35.4779 15.8738 36.2402 16.3087 36.7957 16.9926C37.3517 17.6625 37.6295 18.4889 37.6295 19.4721C37.6295 20.3269 37.3945 21.0681 36.9241 21.6948C36.4683 22.3077 35.8199 22.7849 34.9792 23.1269C34.1382 23.4548 33.1409 23.6187 31.9866 23.6187H24.8687V8.65664H31.7516ZM31.5804 14.7053C32.2074 14.7053 32.7061 14.5559 33.0767 14.2568C33.4474 13.9431 33.6323 13.5155 33.6323 12.974C33.6323 12.4467 33.4474 12.0409 33.0767 11.7559C32.7061 11.4567 32.2074 11.3142 31.5804 11.3283H28.2462V14.7053H31.5804ZM31.5804 20.947C32.3786 20.947 33.0056 20.7831 33.4615 20.4553C33.9173 20.1274 34.1455 19.6643 34.1455 19.0659C34.1455 18.5103 33.9173 18.0682 33.4615 17.7408C33.0056 17.4129 32.3786 17.2563 31.5804 17.2704H28.2462V20.947H31.5804Z" fill="white"/>
<path id="Vector_9" d="M4.24479 0.00152758L16.7415 7.10675V12.2965C15.5004 12.8616 14.3087 13.5613 13.1322 14.251C12.9174 14.3774 12.6385 14.2257 12.7309 14.6495L16.7289 16.8187L16.9085 21.7375L8.38413 26.6667L0 22.0279V16.9757L12.5292 24.2506V19.5011L4.24326 14.7515V9.69933L12.5292 14.348V10.0035C12.5292 9.94464 12.8181 9.77499 12.5445 9.60419L4.24326 4.74955V0L4.24479 0.00152758Z" fill="#10A37F"/>
</g>
</svg>
`,zv="/mimo_portfolio/assets/protocol-0tphkqFC.webp",Vv=`<svg width="17" height="28" viewBox="0 0 17 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.24369 0.00142408L16.7378 7.21021V12.4756C15.4971 13.0489 14.3055 13.7589 13.1292 14.4588C12.9147 14.5869 12.6357 14.4332 12.7283 14.8629L16.7252 17.0638L16.9047 22.0546L8.38224 27.0554L0 22.3491V17.2231L12.5264 24.6041V19.7854L4.24229 14.9667V9.84076L12.5264 14.557V10.1495C12.5264 10.0897 12.8152 9.91759 12.5418 9.74402L4.24229 4.81866V0L4.24369 0.00142408Z" fill="#10A37F"/>
</svg>
`,vt=Math.PI,Hs=.83,A0=3.11/Math.sin(Hs),ao=(n,e)=>{const t=Math.max(0,1-Math.abs(n)/e);return t*t*(3-2*t)},jv=`
varying vec3 vN,vPoint,vLocal;
void main(){
 vPoint=position;
 vLocal=mat3(modelMatrix)*position;
 vN=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,Gv=`
varying vec3 vN,vPoint,vLocal;
uniform float heat,kind,segments;
float soft(float p,float w){return exp(-p*p/(w*w));}
void main(){
 vec3 n=normalize(vN);
 vec3 r=reflect(vec3(0.,0.,-1.),n);
 vec2 p=vPoint.xy;
 float radius=length(p);
 float fresnel=pow(1.-clamp(n.z,0.,1.),2.);
 vec3 white=vec3(.93,.985,1.),mint=vec3(.025,.92,.71);
 float key=soft(r.x-.48*r.y-.54,.53);
 float strip=soft(r.y+.36*r.z-.68,.21);
 float top=soft(n.y-.72,.42);
 float lower=soft(n.y+.5,.51);
 float frost=soft(n.y-.16,.67);
 float speck=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))-.5;
 vec3 c;
 float alpha=1.;
 if(kind<.5){
   float dist=min(1.402-radius,radius-.917);
   if(segments>1.){
     float sector=6.2831853/segments;
     float seam=min(p.y,sin(sector)*p.x-cos(sector)*p.y)-.075;
     float outline=1.402-radius;
     if(segments>3.){
       vec2 q=abs(p)-vec2(.96);
       outline=.442-length(max(q,vec2(0.)))-min(max(q.x,q.y),0.);
     }
     dist=min(min(outline,seam),radius-.917);
   }
   float lip=exp(-abs(dist)*9.);
   float bore=soft(radius-.917,.285);
   float bevel=smoothstep(.015,.065,abs(vPoint.z))*(1.-smoothstep(.085,.142,abs(vPoint.z)));
   float window=soft(vLocal.y-vLocal.x*.55-1.18,.8);
   float fog=soft(vLocal.y+.54*vLocal.x+.92,.57);
   float sky=soft(n.y-.42,.84);
   float light=.058+.19*key+.34*top+.24*strip+.18*fresnel+.048*lower;
   float scatter=.08+.24*sky+.21*key+.28*fresnel+.38*strip;
   c=vec3(.034,.062,.065)+white*(.42*light+lip*.36*scatter+.16*bevel*strip+.25*window+.10*fog);
   c+=mint*(.025*frost+.048*lip+.026*bore+.028*fog);
   c+=mint*heat*(.07+.45*bore)*(.45+.44*lip+.22*key+.28*fog);
   alpha=clamp(.81+.16*lip+.16*fresnel+.06*heat,0.,1.);
 }else if(kind<1.5){
   float d=length(p-vec2(-.31,.52));
   c=vec3(.002,.062,.056)+mint*(.23+.51*soft(d,.75)+.105*soft(radius-.775,.065));
   c+=white*(.05*key+.09*strip+.51*fresnel+.24*top);
 }else{
   c=white*(.83+.17*n.z);
 }
 gl_FragColor=vec4(c+speck*.022,alpha);
}`,Wv=`
varying vec2 coords;
uniform sampler2D frame;
uniform float extent,token,angle;
float gaussian(float x){return exp(-x*x);}
void main(){
 vec2 p=(coords-.5)*vec2(13.9,extent);
 float level=p.y+angle*p.x-.22;
 vec4 scene=texture2D(frame,coords);
 vec3 green=vec3(.029,.97,.74);
 float dist=p.x-token;
 vec3 c=vec3(.005,.011,.012)+vec3(.024,.036,.034)*gaussian(p.x/6.)*gaussian((p.y-.8)/2.2);
 c+=green*.046*gaussian(dist/1.4)*gaussian(level/1.25);
 float height=level+2.01;
 float ground=gaussian(height/.44);
 c+=vec3(.069,.088,.084)*ground*gaussian(p.x/5.7);
 c+=.097*green*ground*gaussian(dist/1.36);
 if(height<0.){
   vec2 mirror=coords-vec2(0.,(height*2.-.27)/extent);
   vec3 light=vec3(0.);
   float noise=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))-.5;
   for(int i=-4;i<=4;i++){
     float x=float(i)*.25;
     light+=texture2D(frame,mirror+vec2(noise*.003+x*.012,x*.096)).rgb;
   }
   c+=light*(.021*gaussian(height/.51)*smoothstep(0.,.16,-height))*(1.+noise*.4);
 }
 c=c*(1.-scene.a)+scene.rgb;
 c*=1.-smoothstep(6.52,6.94,abs(p.x));
 c*=1.-smoothstep(.435,.5,abs(coords.y-.5));
 gl_FragColor=vec4(c,1.);
}`;function C0(n,e,t,i){const r=[],s=Math.min(i,t*.48,(n-e)*.48);for(const[a,o,c]of[[n-s,-t/2+s,-1],[n-s,t/2-s,0],[e+s,t/2-s,1],[e+s,-t/2+s,2]])for(let u=0;u<=5;u++){const d=(c+u/5)*vt/2;r.push(new be(a+s*Math.cos(d),o+s*Math.sin(d)))}return r.push(r[0].clone()),new ra(r,112).rotateX(vt/2)}function Ps(n){const e=new Zn;return n.add(e),e}function qv(n){const e=[],o=2*vt/n;function c(f,m,x,v,g,p){for(let S=0;S<=p;S++){const _=v+(g-v)*S/p,y=new be(f+x*Math.cos(_),m+x*Math.sin(_));(!e.length||y.distanceToSquared(e.at(-1))>1e-12)&&e.push(y)}}function u(f,m,x){const v=x?f+m:f-m,g=Math.asin((.123+m)/v),p=o-g,S=(_,y,L)=>c(v*Math.cos(_),v*Math.sin(_),m,y,L,8);x?(S(p,o+vt/2,p+vt),c(0,0,f,p,g,64),S(g,vt+g,1.5*vt)):(S(g,-vt/2,g),c(0,0,f,g,p,64),S(p,p,o+vt/2))}n===4?(c(1.354-.105,.123+.105,.105,-vt/2,0,8),c(.96,.96,1.354-.96,0,vt/2,24),c(.123+.105,1.354-.105,.105,vt/2,vt,8)):u(1.354,.105,!1),u(.965,.082,!0);const d=.16;return new fr(new pn(e),{depth:d,bevelSegments:7,bevelThickness:.048,bevelSize:.048}).translate(0,0,-d/2)}function Zv(){const n=new jr().parse(Vv),e=new fr(jr.createShapes(n.paths[0]),{depth:.85,bevelThickness:.15,bevelSize:.12,bevelSegments:3,curveSegments:6});return e.translate(-8.452,-13.53,-.425),e.rotateX(Math.PI),e.scale(.039,.039,.039),e}function Xv(n){const e=n.getContext("webgl2",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!e)return null;const t=new Il({canvas:n,context:e,alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),i=new Xs,r=new al(-6.95,6.95,3,-3,.1,60);r.position.z=22;const s=Ps(i);s.rotation.y=Hs,s.position.y=.22;const a=new Set,o=new Set;function c(y,L,E=0,A=1){const C=new jt({vertexShader:jv,fragmentShader:Gv,uniforms:{heat:{value:0},kind:{value:E},segments:{value:A}},transparent:E===0,depthWrite:!0,side:Pn});o.add(C),a.add(L);const M=new Tt(L,C);return y.add(M),M}const u=[4,3,2,1].map((y,L)=>{const E=Ps(s);E.position.z=(L-1.5)*A0,E.rotation.z=[0,vt/2+.34,vt/7,0][L];const A=y===1?C0(1.402,.917,.256,.048):qv(y);return{parts:Array.from({length:y},(M,b)=>{const U=Ps(E);return U.rotation.z=b*2*vt/y,c(U,A,0,y)}),angle:vt/y}}),d=Ps(s);c(d,C0(.892,.744,.204,.046),1),c(d,new sa(.78,.78,.176,96).rotateX(vt/2),1),c(d,Zv(),2).position.z=.108;const h=new $n(2,2,{samples:Math.min(4,t.capabilities.maxSamples)}),f=new Xs,m=new al(-1,1,1,-1,0,1),x={frame:{value:h.texture},extent:{value:6},angle:{value:.075},token:{value:0}},v=new jt({uniforms:x,vertexShader:`varying vec2 coords;
   void main(){coords=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:Wv}),g=new dr(2,2);o.add(v),a.add(g),f.add(new Tt(g,v));let p=0,S=0;function _(y){const L=Math.round(Math.min(1740,n.clientWidth*Math.min(devicePixelRatio,2)));if(L<1||!n.clientHeight)return;const E=Math.round(L*n.clientHeight/n.clientWidth);(L!==p||E!==S)&&(p=L,S=E,t.setSize(L,E,!1),h.setSize(L,E),x.extent.value=13.9*E/L,r.top=x.extent.value/2,r.bottom=-r.top,r.updateProjectionMatrix());const A=L/E<2?.145:.085;i.rotation.x=A,d.position.z=A0*(y-1.5),x.angle.value=Math.sin(A)/Math.tan(Hs),x.token.value=Math.sin(Hs)*d.position.z,u.forEach(({parts:C,angle:M},b)=>{const U=ao(y-b,.84),B=C.length===1?0:.16*ao(y-b,.58)*(1-ao(y-b,.19));for(const j of C)j.material.uniforms.heat.value=U,j.position.set(B*Math.cos(M),B*Math.sin(M),0)}),t.setRenderTarget(h),t.setClearColor(0,0),t.render(i,r),t.setRenderTarget(null),t.render(f,m)}return{draw:_,dispose(){a.forEach(y=>y.dispose()),o.forEach(y=>y.dispose()),h.dispose(),t.dispose()}}}const Yv="/mimo_portfolio/assets/panes-BgPdV0gP.webp",zs=[["应用层","Application","智能体请求一份数据，发起付款。","An agent submits a payment for a data request."],["执行层","Execution","核对钱包余额，执行转账。","The balance is checked and the transfer is executed."],["共识层","Consensus","节点核对这笔交易，确认结果一致。","Nodes check the transaction and agree on the result."],["结算层","Settlement","交易写入区块，收款方可以查到记录。","The recipient can now look up the transaction in a block."]],Gi=n=>Math.max(0,Math.min(3,n)),$v=n=>n*n*(3-2*n);function Kv(n,e,t){const i=n.querySelector(".bc-transfer"),r=n.querySelector(".bc-choices"),s=Array.from(r.querySelectorAll("button")),a=matchMedia("(prefers-reduced-motion:reduce)"),o=new AbortController,c=(ee,ge,Ae)=>ee.addEventListener(ge,Ae,{signal:o.signal});let u,d=0,h=!1,f=!1,m=!1,x=0,v=a.matches?0:-.33,g=0,p=null,S=null,_=!1,y=null,L=!1,E=!1;function A(){return E&&!document.hidden&&!p&&!a.matches&&!r.querySelector(":focus-visible")}function C(){clearTimeout(y),y=null}function M(){y!==null||S||!A()||(y=setTimeout(()=>{y=null,!S&&A()&&b((g+1)%zs.length,!0)},L?6e3:g===3?3700:2700))}function b(ee,ge=!1){C(),L=!ge,ee!==g&&(g=ee,e(ee));const Ae=Math.abs(ee-v);if(a.matches||Ae<.001)v=ee,S=null;else{const V=ge&&v>=0?Ae>1?1.35:.9:.33+.34*Ae;S={from:v,to:ee,t:0,duration:V,automatic:ge}}x=0,U()}function U(){!d&&h&&!document.hidden&&(d=requestAnimationFrame(B))}function B(ee){if(d=0,!h||document.hidden)return;const ge=S&&!p&&(!S.automatic||A());if(ge){S.t+=x?Math.min(.08,(ee-x)/1e3):0,x=ee;const{from:Ae,to:V,t:H,duration:k}=S;v=Ae+(V-Ae)*$v(Math.min(1,H/k)),H>=k&&(S=null)}if(!u&&!m&&!f){try{u=Xv(i)}catch{u=null}u||(m=!0,t(!0))}u&&!f&&(u.draw(v),i.hasAttribute("data-painted")||i.setAttribute("data-painted","")),S&&ge?U():M()}function j(){C(),cancelAnimationFrame(d),d=x=0,a.matches&&(v=g,S=null),U()}function Z(ee){var ge;!ee.isPrimary||ee.button!==0||(C(),(ge=ee.target.closest("button"))==null||ge.setPointerCapture(ee.pointerId),p={id:ee.pointerId,x:ee.clientX,y:ee.clientY,pos:Gi(v),w:r.getBoundingClientRect().width,at:ee.timeStamp,last:ee.clientX,speed:0},_=!1,U())}function X(ee){if((p==null?void 0:p.id)===ee.pointerId){const ge=ee.clientX-p.x;if(!_&&Math.abs(ge)>5&&Math.abs(ge)>1.25*Math.abs(ee.clientY-p.y)&&(_=!0,S=null,r.setPointerCapture(ee.pointerId),r.dataset.drag="true"),!_)return;const Ae=(ee.clientX-p.last)/Math.max(1,ee.timeStamp-p.at)/p.w*4;p.speed=p.speed*.48+Ae*.52,p.last=ee.clientX,p.at=ee.timeStamp,v=Gi(p.pos+ge/p.w*4),U()}}function q(ee){if(ee.pointerId!==(p==null?void 0:p.id))return;const ge=p;if(p=null,delete r.dataset.drag,!_){x=0,U();return}if(ee.type!=="pointerup"){b(g);return}v=Gi(ge.pos+(ee.clientX-ge.x)/ge.w*4);const Ae=ee.timeStamp-ge.at>95?0:Math.max(-.33,Math.min(.33,ge.speed*110));b(Gi(Math.round(v+Ae)))}function Q(ee){if(ee.detail&&_)return;const ge=s.indexOf(ee.target.closest("button"));ge>=0&&b(ge)}function I(ee){const ge=s.indexOf(ee.target);if(ge<0)return;const Ae={ArrowRight:Gi(ge+1),ArrowLeft:Gi(ge-1),Home:0,End:3}[ee.key];Ae!==void 0&&(ee.preventDefault(),s[Ae].focus({preventScroll:!0}),b(Ae))}c(r,"pointerdown",Z),c(r,"pointermove",X),c(r,"pointerup",q),c(r,"pointercancel",q),c(r,"lostpointercapture",ee=>{(ee.target===r||!r.hasPointerCapture(ee.pointerId))&&q(ee)}),c(r,"click",Q),c(r,"keydown",I),c(r,"focusin",j),c(r,"focusout",j),c(document,"visibilitychange",j),c(a,"change",j),c(i,"webglcontextlost",ee=>{ee.preventDefault(),f=!0,t(!0)}),c(i,"webglcontextrestored",()=>{f=!1,t(!1),j()});const le=new IntersectionObserver(([ee])=>{h=ee.isIntersecting,E=h&&ee.intersectionRatio>=.42,j()},{threshold:[0,.42]});le.observe(i);const xe=new ResizeObserver(U);return xe.observe(i),a.matches||b(0,!0),()=>{C(),o.abort(),le.disconnect(),xe.disconnect(),cancelAnimationFrame(d),u==null||u.dispose()}}function Jv({en:n}){const e=w.useRef(null),[t,i]=w.useState(0),[r,s]=w.useState(!1);return w.useEffect(()=>Kv(e.current,i,s),[]),l.jsxs("section",{className:"bc-pay bc-night",ref:e,children:[l.jsxs("div",{className:"bc-pay-head",children:[l.jsx("h2",{children:n?"One payment, four layers":"一笔支付，经过四层"}),l.jsx("div",{className:"bc-caption",children:zs.map((a,o)=>l.jsx("p",{"aria-hidden":t!==o,children:a[n?3:2]},o))})]}),l.jsxs("div",{className:"bc-stack","data-fallback":r,children:[l.jsx("canvas",{className:"bc-transfer",role:"img","aria-label":n?"A BOTChain token passing through four gates. Drag horizontally to scrub.":"一枚 BOTChain 薄币穿过四道关口，可横向拖动回看。"}),r&&l.jsx(ld,{scene:"beam",src:Yv,alt:n?"Four payment layers":"支付的四个层级",stage:t}),l.jsx("div",{className:"bc-choices",role:"group","aria-label":n?"Payment layers":"支付路径",children:zs.map(([a,o],c)=>l.jsx("button",{type:"button","aria-pressed":c===t,"aria-description":zs[c][n?3:2],children:l.jsx("span",{children:n?o:a})},c))})]})]})}const Qv="/mimo_portfolio/assets/bc-agent-DN63DJhM.mp4",cd="/mimo_portfolio/assets/bc-agent-light-CuQpk68p.mp4",e_="/mimo_portfolio/assets/agent-original-Bvw7_3Ik.webp",wr=new re;function Xt(n,e,t,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),c=Math.PI/4;wr.copy(e),wr[i]=0,wr.normalize();const u=.5*a/(a+o),d=1-wr.angleTo(n)/c;return Math.sign(wr[t])===1?d*u:o/(a+o)+u+u*(1-d)}class t_ extends ur{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new re,c=new re,u=new re(e,t,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=d.length/6,x=new re,v=.5/r;for(let g=0,p=0;g<d.length;g+=3,p+=2)switch(o.fromArray(d,g),c.copy(o),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),d[g+0]=u.x*Math.sign(o.x)+c.x*s,d[g+1]=u.y*Math.sign(o.y)+c.y*s,d[g+2]=u.z*Math.sign(o.z)+c.z*s,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[p+0]=Xt(x,c,"z","y",s,i),f[p+1]=1-Xt(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),f[p+0]=1-Xt(x,c,"z","y",s,i),f[p+1]=1-Xt(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),f[p+0]=1-Xt(x,c,"x","z",s,e),f[p+1]=Xt(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),f[p+0]=1-Xt(x,c,"x","z",s,e),f[p+1]=1-Xt(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),f[p+0]=1-Xt(x,c,"x","y",s,e),f[p+1]=1-Xt(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),f[p+0]=Xt(x,c,"x","y",s,e),f[p+1]=1-Xt(x,c,"y","x",s,t);break}}}const n_=`
 varying vec3 vN,vP,vWorld;
 void main(){
   vN=normalMatrix*normal;
   vP=position;
   vWorld=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,i_=`
 varying vec3 vN,vP,vWorld;
 uniform float finish,lit,value,power;
 float box(float a,float w){return exp(-a*a/(w*w));}
 void main(){
   vec3 n=normalize(vN),eye=normalize(cameraPosition-vWorld);
   vec3 r=reflect(-eye,n);
   float f=pow(clamp(1.-abs(dot(eye,n)),0.,1.),2.15);
   float u=r.x-.53*r.y+.27*r.z+.38*vP.x+.20*vP.y;
   float v=r.y+.23*r.x+.17*r.z+.27*vP.y;
   float wide=box(u+.52,.53)+.64*box(v-.84,.33);
   float edge=.94*box(u+.9,.066)+.61*box(u-.41,.105)+.88*box(v+.49,.084);
   float top=pow(max(0.,n.y),3.);
   float frost=box(vP.y-.52*vP.x-.65,.6);
   float lower=box(vP.y+.56,.52);
   vec3 pearl=vec3(.92,.98,1.),sea=vec3(.002,.82,.62);
   vec3 tint=mix(vec3(.52,.75,.73),sea,lit);
   vec3 c;
   if(finish<.5){
     // Cores and cut faces
     float strip=box(vP.y-.61*vP.x+.38,.54);
     float key=box(vP.x+.43*vP.y+.37,.38);
     c=tint*(.13+.27*top+.19*wide+.22*frost+.15*lower+.09*lit);
     c+=sea*lit*(.32*strip+.21*key+.12*power);
     c+=pearl*(.43*edge+.59*f+.16*top+.13*wide+.07*frost)*(1.-.58*lit);
     c+=pearl*lit*(.43*f+.17*top+.12*key*strip);
   }else if(finish<1.5){
     // Pale nickel
     c=pearl*(.28+.37*wide+.43*edge+.39*f+.18*top+.16*frost+.09*lit);
     c+=sea*(.11+.15*lit)*lower;
   }else if(finish<2.5){
     // Smoked glass
     c=vec3(.021,.042,.048)+tint*(.055+.10*wide+.08*lower+.1*lit*power);
     c+=pearl*(.21*edge+.27*f+.12*wide+.05*top);
   }else if(finish<3.5){
     c=tint*(.27+.6*lit+.58*power*lit)+pearl*(.18*edge+.09*f);
   }else{
     c=vec3(.016,.02,.026)+pearl*(.065*wide+.069*edge+.085*f);
   }
   float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005838))))-.5;
   gl_FragColor=vec4((c+.016*grain)*value,1.);
 }`,qi=Math.PI,bn=n=>{const e=new Zn;return n.add(e),e};function T0(n,e,t){return new fr(n,{depth:e-2*t,bevelThickness:t,bevelSize:t,bevelSegments:6,curveSegments:22}).translate(0,0,t-e/2)}function r_(n,e){const t=n.map(([r,s])=>new be(r,s)),i=new pn;for(let r=0;r<t.length;r++){const s=t[r],a=t.at(r-1),o=t[(r+1)%t.length],c=Math.min(e,s.distanceTo(a)*.42,s.distanceTo(o)*.42),u=a.clone().sub(s).setLength(c).add(s),d=o.clone().sub(s).setLength(c).add(s);r===0?i.moveTo(u.x,u.y):i.lineTo(u.x,u.y),i.quadraticCurveTo(s.x,s.y,d.x,d.y)}return i.closePath(),i}function s_(n,e){const t=bn(n),i=bn(t),r=bn(i),s=bn(t),a={value:0},o={value:0},c={value:0},u=[],d=[0,1,2,3,4].map(_=>new jt({vertexShader:n_,fragmentShader:i_,uniforms:{finish:{value:_},lit:a,value:o,power:c}}));function h(_,y,L,E=0,A=0,C=0){const M=new Tt(y,d[L]);return M.position.set(E,A,C),_.add(M),M}function f(_,y,L,E,A,C,M,b,U){return h(_,new t_(y,L,E,3,A),C,M,b,U)}function m(_,y,L,E=0,A=.32,C=.042,M=.1){return h(_,T0(r_(y,M),A,C),L,0,0,E)}function x(_=0,y=0,L=0){const E=bn(r);return u.push({g:E,dir:new re(_,y,L)}),E}const v=bn(s),g=bn(s),p=bn(s);f(v,2.14,.145,1.52,.072,2,0,-.146,0),f(v,2.02,.07,1.42,.035,4,0,-.23,0),f(p,1.96,.084,1.34,.042,3,0,-.04,0),f(g,2.14,.14,1.52,.069,2,0,.048,0),f(g,2.03,.042,1.42,.021,4,0,.122,0),f(g,1.53,.052,.54,.025,2,0,.14,0),f(g,1.34,.03,.32,.014,4,0,.17,0),f(g,1.11,.014,.07,.007,3,0,.188,0);for(let _=-3;_<=3;_++)f(p,.114,.074,.42,.017,1,_*.213,-.015,.16);if(s.rotation.y=-.42,s.position.y=-.99,e===0){const _=[[.248,.966],[-.652,-.115],[-.097,-.115],[-.254,-.97],[.665,.133],[.091,.133]];m(x(0,0,-.46),_,1,-.158,.156,.042,.09),m(x(0,0,.46),_,0,.077,.3,.046,.1)}else if(e===1){const _=new pn;_.moveTo(0,.926),_.bezierCurveTo(.2,.79,.55,.7,.77,.65),_.lineTo(.77,.12),_.bezierCurveTo(.77,-.42,.51,-.715,0,-.957),_.bezierCurveTo(-.51,-.715,-.77,-.42,-.77,.12),_.lineTo(-.77,.65),_.bezierCurveTo(-.55,.7,-.2,.79,0,.926),h(x(0,0,-.32),T0(_,.33,.058),0),m(x(0,0,.56),[[-.49,0],[-.366,.135],[-.132,-.084],[.376,.381],[.51,.247],[-.135,-.37]],1,.255,.14,.024,.058)}else if(e===2)for(let _=0;_<3;_++){const y=.78+.51*_,L=x((_-1)*.3,_*.2,0);f(L,.421,y,.6,.086,_===2?0:1,(_-1)*.55,(y-1.5)*.5,0)}else if(e===3)for(const _ of[-1,1]){const y=x(_*.36,_*.36,0),L=bn(y);L.position.set(.323*_,.323*_,0),L.rotation.z=qi/4,L.rotation.x=_*.54;const E=new Ku,A=Array.from({length:64},(C,M)=>{const b=M*qi/32;return new re(.335*Math.cos(b)+.245*Math.tanh(12*Math.cos(b)),.35*Math.sin(b),0)});A.forEach((C,M)=>E.add(new Zu(C,A[(M+1)%64]))),h(L,new oa(E,88,.113,16,!0),_===1?0:1)}else if(e===4){const _=[[0,-.2],[.7,-.2],[.74,-.19],[.78,-.15],[.79,-.11],[.79,.11],[.78,.15],[.74,.19],[.7,.2],[0,.2]];for(let y=-1;y<=1;y++){const L=x(0,y*.34,0);h(L,new ra(_.map(E=>new be(...E)),80),y===0?1:0,0,y*.525,0)}}else if(e===5){for(const _ of[-1,1]){const y=x(_*.41,0,0);m(y,[[.53,.558],[.968,.083],[.968,-.066],[.53,-.542],[.365,-.39],[.708,0],[.365,.39]],1,0,.32,.035).rotation.y=_===1?0:qi}f(x(0,.38,0),.209,1.77,.37,.078,0,0,0,0).rotation.z=-.25}else{const _=x(0,.2,-.48);f(_,1.65,1.12,.24,.116,2,-.05,-.148,-.25),f(_,1.43,.95,.13,.065,1,-.08,.23,-.1).rotation.z=.175,f(_,1.48,.99,.122,.054,0,.035,.07,.047).rotation.z=-.065,f(x(0,0,.22),1.75,1.14,.29,.142,0,0,-.212,.234);const y=x(.17,0,.51);f(y,.66,.436,.184,.09,1,.596,-.197,.415),h(y,new sa(.078,.078,.036,32).rotateX(qi/2),4,.49,-.197,.52)}const S=new Tt(new dr(4.6,2.6),new jt({uniforms:{lit:a,value:o,power:c},transparent:!0,depthWrite:!1,blending:_o,vertexShader:`varying vec2 p;
    void main(){
      p=uv*2.-1.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 p;uniform float lit,value,power;
    void main(){
      float d=dot(p,p);
      float falloff=exp(-5.*d)+.61*exp(-7.*p.x*p.x-37.*p.y*p.y);
      vec3 light=mix(vec3(.14,.19,.2),vec3(.003,.80,.56),lit);
      gl_FragColor=vec4(light*falloff*value*(.38+.23*lit*power),1.);
    }`}));return S.rotation.x=-qi/2,S.position.y=-1.264,t.add(S),{root:t,body:i,parts:u,lit:a,value:o,power:c,lid:g,bus:p,materials:d,glow:S}}function a_(n,e){const t={antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:!0},i=n.getContext("webgl2",t);if(!i)return null;const r=new Il({...t,canvas:n,context:i}),s=new Xs,a=new zt(25,2,.1,90);a.position.z=10;const o=Array.from({length:e},(m,x)=>s_(s,x));let c=0,u=0;function d(m,x,v){m===c&&x===u||(c=m,u=x,r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),r.setSize(m,x,!1),a.aspect=m/x,a.fov=360/qi*Math.atan(v/a.aspect/20),a.updateProjectionMatrix())}function h(m,{d:x,scale:v,x:g,y:p,focus:S,brightness:_,hover:y,tilt:L,open:E}){const A=o[m],{root:C,body:M,parts:b,lit:U,value:B,power:j,lid:Z,bus:X}=A;if(C.visible=_>0,!!C.visible){C.position.set(g/v,p/v,10-10/v),C.rotation.x=.315,M.rotation.y=-.37-.15*x+L*.32-.32*E,M.rotation.x=-.15+.07*E,M.position.y=.255+.4*E+.09*y,U.value=Math.min(1,.04+.96*S+.23*y),B.value=_,j.value=1-E;for(const{g:q,dir:Q}of b)q.position.copy(Q).multiplyScalar(E);Z.position.y=.2*E,X.position.y=.065*E}}function f(){for(const{root:m,materials:x,glow:v}of o)m.traverse(g=>{var p;return(p=g.geometry)==null?void 0:p.dispose()}),x.forEach(g=>g.dispose()),v.material.dispose();s.clear(),r.dispose()}return{resize:d,place:h,render:()=>r.render(s,a),dispose:f}}const _i=[["机器支付","Machine payments","AgentPay · x402","M14 2 4 14h7l-1 8 10-12h-7Z"],["链上身份","On-chain identity","Agent Identity","M12 2Q7 5 4 5v6q0 7 8 11 8-4 8-11V5Q17 5 12 2ZM8 11l3 3 5-5"],["行情读取","Market data","MCP Service","M4 20v-7h3v7ZM10 20V8h3v12ZM16 20V3h3v17Z"],["流程复用","Reusable workflows","Skill Hub","M9 7l3-3a5 5 0 1 1 7 7l-3 3m-1 3-3 3a5 5 0 0 1-7-7l3-3m0 6 8-8"],["链上数据","On-chain data","MCP Service","M4 6a8 3 0 1 1 16 0 8 3 0 1 1-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0"],["工具调用","Tool calling","MCP Service","M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18"],["资产管理","Asset management","Agent Wallet","M20 11V8H4a2 2 0 0 1 0-4h13v4M2 6v12q0 2 2 2h16v-4M22 11h-5a2.5 2.5 0 0 0 0 5h5Z"]],yi=_i.length,ud=n=>(n%yi+yi)%yi,oo=n=>ud(n+yi/2)-yi/2,fl=n=>Math.min(1,Math.max(0,n));function Wi(n){return n=fl(n),n*n*(3-2*n)}function o_(n,e){const t=Array.from(n.querySelectorAll("button")),i=n.querySelector("canvas"),r=matchMedia("(prefers-reduced-motion:reduce)"),s=new AbortController,a=(ee,ge,Ae)=>ee.addEventListener(ge,Ae,{signal:s.signal});let o=!1,c=null,u=!1,d=0,h=!1,f=0,m=0,x=0,v=0,g=0,p=0,S=0,_=0,y=null,L=null,E=null,A=-1,C=0;const M=_i.map(()=>0),b=_i.map(()=>0),U=_i.map(()=>0);function B(){u=!0;try{c=a_(i,yi)}catch{c=null}n.dataset.gl=String(!!c)}function j(){m=n.clientWidth,x=n.clientHeight,v=Math.max(6.35,4.85*m/Math.max(1,x)),g=Math.min(.351,Math.max(.199,2.6/v)),Z()}function Z(){o&&!document.hidden&&!d&&(d=requestAnimationFrame(Q))}function X(ee){const ge=ud(Math.round(ee));ge!==_&&(_=ge,e(_))}function q(ee,ge=!1){S=Math.round(ee),X(S),ge&&t[_].focus({preventScroll:!0});const Ae=Math.abs(S-p),V=performance.now(),H=Ae<.004?0:Math.min(930,470+175*Ae);L=H?{from:p,start:V,duration:H}:null,E={start:V+H*.49,replay:!H},Z()}function Q(ee){if(d=0,!m||!x||!o||document.hidden)return;u||B(),h||(h=!0,U[_]=1,E={start:performance.now(),replay:!1});const ge=r.matches,Ae=Math.min(64,Math.max(0,ee-f)),V=ge?1:1-Math.exp(-Ae/105);if(f=ee,ge&&(y!=null&&y.moved||(p=S),L=E=null),L){const P=fl((ee-L.start)/L.duration);p=L.from+(S-L.from)*Wi(P),P>=1&&(L=null)}let H=0;if(E){const P=(ee-E.start)/1110;H=(E.replay?Wi(P/.34):1)*(1-Wi((P-.36)/.61)),P>=1&&(E=null)}c==null||c.resize(m,x,v);let k=!1;t.forEach((P,ae)=>{const ve=oo(ae-p),G=Math.abs(ve),te=1-Wi(G),Y=1/(1+.39*G+.074*G*G),ne=g*ve/(1+.222*Math.max(0,G-1)),R=v*ne,z=A===ae&&!y&&!L&&!ge,W=z?1:0,J=z?C:0;M[ae]+=(W-M[ae])*V,b[ae]+=(J-b[ae])*V,(Math.abs(M[ae]-W)>.002||Math.abs(b[ae]-J)>.002)&&(k=!0);const D=.175*G-.055+.1*M[ae],F=(1-Wi((G-3)/.47))*(1-Wi((Math.abs(ne)-.424)/.113)),se=F*Math.min(1,1.035-.157*G+.16*M[ae]),N=ae===_?H*te:0;U[ae]+=(N-U[ae])*(ge?1:1-Math.exp(-Ae/58)),Math.abs(N-U[ae])>.002&&(k=!0);const T=U[ae];P.style.left=50+100*ne+"%",P.style.top=50-100*D*m/(v*x)+"%",P.style.width=2.69*m*Y/v+"px",P.style.height=3.38*m*Y/v+"px",P.style.opacity=se,P.style.pointerEvents=F<.05?"none":"",c?c.place(ae,{d:ve,scale:Y,x:R,y:D,focus:te,brightness:se,hover:M[ae],tilt:b[ae],open:T}):(P.style.setProperty("--elevate",-T*18+"%"),P.style.setProperty("--angle",-T*38+"deg"))}),c==null||c.render(),(L||E||k)&&Z()}function I(ee){if(y){if(ee.pointerId!==y.id)return;const ge=ee.clientX-y.x;if(!y.moved){if(Math.abs(ge)<6||Math.abs(ee.clientY-y.y)>Math.abs(ge))return;y.moved=!0,n.setPointerCapture(ee.pointerId),L=E=null,A=-1,n.dataset.drag="true"}const Ae=y.from-ge/(g*m),V=ee.timeStamp-y.time;V>0&&(y.velocity=(Ae-p)/V),y.time=ee.timeStamp,p=Ae,X(p)}else if(ee.pointerType==="mouse"&&(A=t.indexOf(ee.target.closest("button")),A>=0)){const ge=t[A].getBoundingClientRect();C=2*fl((ee.clientX-ge.left)/ge.width)-1}Z()}function le(ee){if(!y||y.id!==ee.pointerId)return;const ge=y;if(y=null,ge.moved){delete n.dataset.drag;const Ae=ee.type==="pointerup"&&ee.timeStamp-ge.time<95?ge.velocity:0,H=Math.abs(ge.from-p)<.5?.45:.16;q(p+Math.max(-H,Math.min(H,Ae*86)))}Z()}a(n,"pointerdown",ee=>{!ee.isPrimary||ee.button!==0||(y={id:ee.pointerId,x:ee.clientX,y:ee.clientY,time:ee.timeStamp,from:p,moved:!1,velocity:0})}),a(n,"pointermove",I),a(n,"pointerleave",()=>{A=-1,Z()}),a(window,"pointerup",le),a(window,"pointercancel",le),a(n,"lostpointercapture",le),a(n,"click",ee=>{const ge=t.indexOf(ee.target.closest("button"));ge>=0&&q(p+oo(ge-p))}),a(n,"keydown",ee=>{!["ArrowRight","ArrowLeft","Home","End"].includes(ee.key)||y||(ee.preventDefault(),ee.key==="Home"||ee.key==="End"?q(p+oo((ee.key==="Home"?0:yi-1)-p),!0):q(S+(ee.key==="ArrowRight"?1:-1),!0))}),a(i,"webglcontextlost",ee=>{ee.preventDefault(),c==null||c.dispose(),c=null,n.dataset.gl="false",Z()}),a(i,"webglcontextrestored",()=>{u=!1,Z()});const xe=new ResizeObserver(j);return xe.observe(n),j(),a(document,"visibilitychange",Z),a(r,"change",Z),{enable(ee){o=ee,o?Z():(cancelAnimationFrame(d),d=0,A=-1,y&&(y=null,delete n.dataset.drag,S=Math.round(p),X(S)),p=S,L=E=null)},destroy(){s.abort(),xe.disconnect(),cancelAnimationFrame(d),c==null||c.dispose()}}}function l_({active:n,en:e}){const t=w.useRef(null),i=w.useRef(null),[r,s]=w.useState(0);return w.useEffect(()=>{const a=o_(t.current,s);return i.current=a,()=>a.destroy()},[]),w.useEffect(()=>{var a;(a=i.current)==null||a.enable(n)},[n]),l.jsxs("div",{className:"bc-library",children:[l.jsx("h2",{children:"Skill Hub"}),l.jsxs("div",{className:"bc-shelf",ref:t,role:"group","aria-label":e?"Choose a skill":"选择技能",inert:n?void 0:!0,children:[l.jsx("canvas",{"aria-hidden":"true"}),_i.map(([a,o,,c],u)=>l.jsx("button",{type:"button",tabIndex:r===u?0:-1,"aria-label":e?o:a,"aria-pressed":r===u,children:l.jsx("svg",{viewBox:"0 0 24 24",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.85",fill:"none","aria-hidden":"true",children:l.jsx("path",{d:c})})},o))]}),l.jsx("div",{className:"bc-skill-caption","aria-live":"polite","aria-atomic":"true",children:l.jsxs("div",{children:[l.jsx("strong",{children:_i[r][e?1:0]}),l.jsx("span",{children:_i[r][2]})]},r)})]})}const c_="/mimo_portfolio/assets/wallet-CFVuGyvd.webp",u_="/mimo_portfolio/assets/dex-D5Wezd9-.webp",d_="/mimo_portfolio/assets/bridge-CegQSIl6.webp",h_="/mimo_portfolio/assets/explorer-BOAvvkCT.webp",f_="/mimo_portfolio/assets/print-brand-BaotM0v-.webp",p_="/mimo_portfolio/assets/print-wallet-Du4OZEXN.webp",m_="/mimo_portfolio/assets/print-ecosystem-NzAeeGT0.webp",g_=Wr==="slow"?cd:Qv,x_=e_,v_=Hv.replaceAll('fill="white"','fill="currentColor"'),dd=()=>matchMedia("(prefers-reduced-motion: reduce)");function __({en:n}){return l.jsxs(l.Fragment,{children:[l.jsxs("header",{className:"case-intro bc-identity",children:[l.jsx("h1",{tabIndex:-1,"aria-label":"BOTChain",dangerouslySetInnerHTML:{__html:v_}}),l.jsxs("div",{className:"bc-lede",children:[l.jsx("h2",{children:n?"A blockchain for AI agents":"为 AI 智能体设计的公链"}),l.jsxs("p",{children:[ml.product[+n]," · ",n?"Brand & interaction design":"品牌与交互设计"]})]})]}),l.jsx("section",{className:"bc-brand bc-night",children:l.jsx(ld,{scene:"glass",src:zv,alt:n?"Replay the BOTChain mark":"重播 BOTChain 标志动效"})})]})}function y_(){const n=w.useRef(null);return w.useEffect(()=>{const e=n.current,t=dd(),i=e.closest(".bc-agent");let r=!1;const s=()=>r&&!t.matches&&!document.hidden&&i.dataset.orb!=="hidden",a=k0(e,{light:cd,active:s});function o(){if(!e.hasAttribute("src"))return;const h=e.src;e.removeAttribute("src"),e.load(),h.startsWith("blob:")&&URL.revokeObjectURL(h)}function c(){s()?(e.preload="auto",xl(e),e.hasAttribute("src")||(e.src=vl(g_)),e.play().catch(()=>{})):(e.pause(),e.preload="none",gl(e,!0)),a==null||a.sync()}const u=new IntersectionObserver(([h])=>{r=h.intersectionRatio>.08,c()},{threshold:[0,.09]}),d=new MutationObserver(c);return d.observe(i,{attributes:!0,attributeFilter:["data-orb"]}),u.observe(e),t.addEventListener("change",c),document.addEventListener("visibilitychange",c),()=>{a==null||a.destroy(),d.disconnect(),u.disconnect(),t.removeEventListener("change",c),document.removeEventListener("visibilitychange",c),e.pause(),o()}},[]),l.jsx("div",{className:"bc-orb","aria-hidden":"true",children:l.jsx("video",{ref:n,width:"1440",height:"1240",loop:!0,muted:!0,playsInline:!0,preload:"metadata",poster:x_})})}function M_({en:n}){const e=w.useRef(null),[t,i]=w.useState(!1);return w.useEffect(()=>{const r=e.current,s=r.firstElementChild,a=matchMedia("(prefers-reduced-motion:reduce), (max-height:640px), (max-width:760px)");let o=0,c=!1,u=0;function d(){o=0;let v=1;if(!a.matches){const p=r.getBoundingClientRect(),S=(u-p.top)/Math.max(1,p.height-s.offsetHeight),_=Math.min(1,Math.max(0,(S-.05)/.56));v=_*_*(3-2*_),s.style.setProperty("--reveal",v.toFixed(4))}const g=a.matches||v<.65?"visible":"hidden";r.dataset.orb!==g&&(r.dataset.orb=g),i(c&&v>.38)}function h(){o||(o=requestAnimationFrame(d))}function f(){u=parseFloat(getComputedStyle(s).top)||0,h()}const m=new IntersectionObserver(([v])=>{c=v.isIntersecting&&v.intersectionRatio>=.35,h()},{threshold:[0,.35],rootMargin:"0px 0px -72px"});m.observe(s.querySelector(".bc-hub"));const x=new ResizeObserver(f);return x.observe(r),x.observe(s),window.addEventListener("scroll",h,{passive:!0}),window.addEventListener("resize",f),a.addEventListener("change",f),f(),()=>{m.disconnect(),x.disconnect(),cancelAnimationFrame(o),window.removeEventListener("scroll",h),window.removeEventListener("resize",f),a.removeEventListener("change",f)}},[]),l.jsx("section",{ref:e,className:"bc-agent bc-night","aria-label":"Agent OS",children:l.jsxs("div",{className:"bc-agent-stage",children:[l.jsxs("div",{className:"bc-agent-intro",children:[l.jsxs("div",{className:"bc-agent-copy",children:[l.jsx("span",{children:"BOTCHAIN AGENT OS"}),l.jsx("h2",{children:n?l.jsxs(l.Fragment,{children:["Composable on-chain",l.jsx("br",{}),"skills for AI agents"]}):l.jsxs(l.Fragment,{children:["让 AI AGENT",l.jsx("br",{}),"拥有可组合的链上能力"]})}),l.jsx("p",{children:n?"Connect once to bring MCP, payments, a wallet, identity and skills to your agent.":"一次接入 BOT Chain，把 MCP、支付、钱包、身份与 Skills 模块化装进你的 Agent。"})]}),l.jsx(y_,{})]}),l.jsx("figure",{className:"bc-hub","aria-label":"Skill Hub",children:l.jsx(l_,{active:t,en:n})})]})})}const lo=[[c_,"BO Wallet","管理账户与资产","Manage accounts and assets"],[u_,"BDEX","兑换链上资产","Swap assets on-chain"],[d_,"BOT Bridge","在不同网络间转移资产","Move assets between networks"],[h_,"Explorer","查询区块与交易记录","Look up blocks and transactions"]];function S_({en:n}){const[e,t]=w.useState(0),i=w.useRef(null),r=w.useRef(null);w.useEffect(()=>{const a=i.current,o=dd();let c=!1,u,d=!1;function h(){clearInterval(u),c&&!d&&!o.matches&&!document.hidden&&(u=setInterval(()=>t(S=>(S+1)%lo.length),3400))}const f=()=>{d=!0,h()},m=S=>{S.pointerType==="mouse"&&f()},x=a.parentElement,v=x.querySelector(".bc-list");v.addEventListener("pointermove",m,{once:!0});const g=new IntersectionObserver(([S])=>{c=S.intersectionRatio>.49,h()},{threshold:[.5]});g.observe(a),o.addEventListener("change",h),document.addEventListener("visibilitychange",h);const p=["pointerdown","focusin","click"];return p.forEach(S=>x.addEventListener(S,f)),()=>{clearInterval(u),g.disconnect(),v.removeEventListener("pointermove",m),p.forEach(S=>x.removeEventListener(S,f)),o.removeEventListener("change",h),document.removeEventListener("visibilitychange",h)}},[]);function s(a){const o=r.current;if(r.current=null,!o)return;const c=a.clientX-o.x,u=a.clientY-o.y;Math.abs(c)<30||Math.abs(c)<Math.abs(u)||t(d=>(d+(c<0?1:3))%4)}return l.jsx("section",{className:"bc-family","aria-label":n?"Products":"产品家族",children:l.jsxs("div",{className:"bc-products",children:[l.jsx("div",{className:"bc-list",children:lo.map(([,a,o,c],u)=>l.jsxs("button",{type:"button","aria-pressed":u===e,onClick:()=>t(u),onPointerMove:d=>{d.pointerType==="mouse"&&e!==u&&t(u)},children:[l.jsx("span",{children:a}),l.jsx("small",{children:n?c:o})]},a))}),l.jsx("div",{className:"bc-object",ref:i,onPointerDown:a=>{r.current={x:a.clientX,y:a.clientY},a.currentTarget.setPointerCapture(a.pointerId)},onPointerUp:s,onPointerCancel:()=>r.current=null,children:lo.map(([a,o],c)=>l.jsx("img",{src:a,alt:o,loading:"lazy","aria-hidden":c!==e,draggable:"false"},o))})]})})}function b_({en:n}){const e=w.useRef(null);return w.useEffect(()=>{const t=new IntersectionObserver(([i])=>{i.intersectionRatio>.16&&(i.target.classList.add("bc-hung"),t.disconnect())},{threshold:[.17]});return t.observe(e.current),()=>t.disconnect()},[]),l.jsx("section",{ref:e,className:"bc-prints bc-night","aria-label":n?"Brand posters":"品牌海报",children:[[f_,"AI-Native Layer 1"],[p_,"BO Wallet"],[m_,"BOT Chain Ecosystem Weekly Report"]].map(([t,i])=>l.jsx("figure",{children:l.jsx("img",{src:t,loading:"lazy",alt:i})},i))})}function w_({en:n}){return l.jsxs("article",{className:"bc-story",lang:n?"en":"zh-CN",children:[l.jsx(__,{en:n}),l.jsx(M_,{en:n}),l.jsx(Jv,{en:n}),l.jsx(S_,{en:n}),l.jsx(Bv,{en:n}),l.jsx(b_,{en:n})]})}const E_=["M0 299.791V228.551C0 222.039 2.52034 215.785 7.0239 211.122C16.6515 201.152 32.4992 201.048 42.2544 210.891L107.349 276.572C109.366 278.607 109.366 281.905 107.349 283.939L90.1274 301.316C88.1112 303.351 84.8423 303.351 82.8261 301.316L39.2556 257.353C37.6294 255.713 34.8488 256.875 34.8488 259.195V299.791C34.8488 302.668 32.5374 305 29.686 305H5.16279C2.31146 305 0 302.668 0 299.791Z","M55.2786 201.893C52.0262 198.611 54.3296 193 58.9292 193H105.837C108.689 193 111 195.332 111 198.209V222.953C111 225.831 108.689 228.163 105.837 228.163H83.4525C82.0832 228.163 80.77 227.614 79.8018 226.637L55.2786 201.893Z","M321.78 282.942L341.951 304.201H296.526L272.093 275.256H219.945V304.201H186V248.274H281.44C291.935 248.274 300.134 243.531 300.134 236.009C300.134 227.505 293.083 223.253 281.44 223.253H186L208.138 194.799H278.652C303.578 194.799 335.063 202.648 335.063 233.883C335.063 250.89 324.404 264.954 306.366 268.551C310.137 271.331 314.237 275.256 321.78 282.942Z","M388.266 276.074H481.574L459.764 304.201H354.157V194.799H481.246L459.272 223.253H388.266V236.336H475.179L455.664 261.192H388.266V276.074Z","M604.343 306C600.08 306 595.98 305.019 590.732 300.113L523.498 239.933V304.201H492.669V213.441C492.669 198.887 501.524 193 511.199 193C515.299 193 519.399 193.981 524.81 198.887L592.044 259.067V194.799H623.038V285.395C623.038 299.949 614.182 306 604.343 306Z","M812.399 304.201H684.818L705.316 276.074H732.866C739.425 276.074 747.133 276.074 752.38 276.401C749.428 272.476 744.837 265.771 741.229 260.538L721.551 231.593L670.059 304.201H629.883L700.233 205.265C704.824 198.887 711.548 193 722.207 193C732.374 193 739.097 198.397 743.853 205.265L812.399 304.201Z","M921.216 276.074H1006.16L984.187 304.201H887.271V194.799H921.216V276.074Z","M1186.01 304.201H1058.43L1078.93 276.074H1106.48C1113.04 276.074 1120.74 276.074 1125.99 276.401C1123.04 272.476 1118.45 265.771 1114.84 260.538L1095.16 231.593L1043.67 304.201H1003.49L1073.84 205.265C1078.44 198.887 1085.16 193 1095.82 193C1105.99 193 1112.71 198.397 1117.47 205.265L1186.01 304.201Z","M1321.92 247.946C1331.43 250.726 1339.14 259.23 1339.14 272.313C1339.14 290.465 1329.13 304.201 1294.53 304.201H1198.11V237.644H1295.19C1300.11 237.644 1304.7 235.845 1304.7 230.285C1304.7 224.889 1299.94 223.253 1295.19 223.253H1198.11L1221.07 194.799H1293.71C1319.95 194.799 1336.84 204.938 1336.84 225.052C1336.84 237.971 1329.46 245.166 1321.92 247.946ZM1294.7 261.029H1232.22V276.074H1294.7C1302.07 276.074 1305.19 273.457 1305.19 268.388C1305.19 263.645 1302.07 261.029 1294.7 261.029Z","M1398.15 238.462H1457.84C1484.57 238.462 1499 248.437 1499 268.388C1499 290.792 1485.39 304.201 1451.94 304.201H1349.77L1371.58 276.074H1454.56C1462.6 276.074 1466.2 273.784 1466.2 268.061C1466.2 262.501 1462.6 260.211 1454.56 260.211H1394.87C1366.66 260.211 1353.71 247.619 1353.71 228.813C1353.71 208.208 1367.48 194.799 1400.77 194.799H1496.05L1474.24 223.253H1398.15C1390.28 223.253 1386.51 225.216 1386.51 230.776C1386.51 236.336 1390.28 238.462 1398.15 238.462Z"],hd={logo:E_},A_="/mimo_portfolio/assets/flip-tiles-DzPgg89F.png";function C_(n,e,t,i,r=!1){const{sin:s,abs:a,min:o,max:c,exp:u,PI:d,round:h,sqrt:f,floor:m}=Math,x=K=>o(1,c(0,K)),v=(K,_e,Me)=>K+(_e-K)*Me,g=(K,_e,Me)=>{const Se=x((Me-K)/(_e-K));return Se*Se*(3-2*Se)},p=K=>u(-K*K),S=K=>{const _e=s(K*19.452+3.71)*39281.1;return _e-m(_e)},_=r?912:1280,y=800,L=_/2,E=356,A=Math.SQRT1_2,C=n.getContext("2d",{alpha:!1}),M=n.width/_,b=n.height/y,U=i.map(K=>new Path2D(K)),B=(K,_e,Me,Se,Fe,Re,Ue=1)=>{if(Ue<.001)return;K.save(),K.translate(_e,Me),K.scale(Se,Fe);const $=K.createRadialGradient(0,0,0,0,0,1);$.addColorStop(0,Re),$.addColorStop(1,"transparent"),K.fillStyle=$,K.globalAlpha*=Ue,K.fillRect(-1,-1,2,2),K.restore()},j=(K,_e,Me,Se)=>{const Fe=K.createLinearGradient(_e[0],_e[1],Me[0],Me[1]);for(const[Re,Ue]of Se)Fe.addColorStop(Re,Ue);return Fe};function Z(K,_e,Me,Se,Fe,Re,Ue,$=0,we=500){K.save(),K.font=we+" "+Fe+"px Montserrat, sans-serif",K.textAlign=Ue,K.fillStyle=Re,"letterSpacing"in K&&(K.letterSpacing=$+"px"),K.textBaseline="middle",K.fillText(_e,Me,Se),K.restore()}const X=e(n.width,n.height);{const K=X.getContext("2d");K.scale(M,b);const _e=.42262,Me=.90631,Se=(_*_e+y*Me)*.5;K.fillStyle=j(K,[L-_e*Se,y/2-Me*Se],[L+_e*Se,y/2+Me*Se],[[0,"#10040f"],[.5,"#08020b"],[1,"#09020b"]]),K.fillRect(0,0,_,y),B(K,_*.48,y*.88,_*.55*.78,y*.55*.78,"#62122f20");const Fe=_*(r?.055:.04),Re=_*(r?.3:.2)/1500;K.save(),K.translate(Fe,.06*y),K.scale(Re,Re),K.translate(0,-192),U.forEach((Pe,Te)=>{K.fillStyle=Te<2?"#ff3986":"#fff",K.fill(Pe)}),K.restore();const Ue="RENA / USDT",$=r?22:15.872,we=.06*y+Re*58,fe=.035*$;K.font="550 "+$+"px Montserrat, sans-serif",K.letterSpacing=fe+"px";const ye=_-Fe-K.measureText(Ue).width-.95*$;Z(K,Ue,_-Fe,we,$,"white","right",fe,550),B(K,ye,we,$*1.32,$*1.32,"#ff487e",.43),K.beginPath(),K.arc(ye,we,$*.3,0,2*d),K.fillStyle="#ff3986",K.fill()}const q=6,Q=48,I=21,le=r?.26:.21,xe=_*(1-2*le),ee=.0085*_,ge=(le+.04*(1-2*le))*_,Ae=(le+.27*(1-2*le))*_,V=(r?.411:.401)*_,H=K=>K>I?v(Ae,ge,(K-I)/(Q-I)):v(Ae,V,(I-K)/(I-q));function k(K){const _e=o(K,_-K);return h(_e<Ae?v(21,48,x((Ae-_e)/(Ae-ge))):v(21,6,x((_e-Ae)/(V-Ae))))}const P=r?721:729,ae=r?14.6:12.8,ve=(K,_e,Me)=>"rgb("+h(K)+","+h(_e)+","+h(Me)+")";function G(K){const _e=h(K.b),Me=h(K.a),Se=c(K.left,K.right),Fe=_*(r?.055:.04),Re=r?22.35:13.44,Ue=r?688:711,$=r?730:743,we=r?37.4:29.18,fe=H(K.b),ye=_-H(K.a);for(let Te=0;Te<=xe/ee;Te++){const ke=Te*ee/xe,Ve=_*le+Te*ee,tt=Ve<L?K.left:K.right,Ge=(Ve-(Ve<L?fe:ye))/ee;if(a(Ge)<.61)continue;const lt=p(Ge/3.5)*tt,Rt=x((.31-o(ke,1-ke))/.12);if(Rt+lt<.002||o(Ve,_-Ve)>V+1)continue;const sn=ae*(1+lt*1.1),an=(r?1.8:1)+lt*.85;C.fillStyle="rgba(255,"+h(198-105*lt)+","+h(219-59*lt)+","+o(1,.4*Rt*(1-.37*(Se-tt))+.72*lt)+")",C.fillRect(Ve-an/2,P-sn/2,an,sn)}for(const Te of[fe,ye]){const ke=Te<L?K.left:K.right,Ve=r?4.7:3.07,tt=ae*(1+1.12*ke),Ge=o(1,.64+.36*ke+.24*a((Te<L?K.b:K.a)-21)/27);B(C,Te,P-8,46,38,"#ff1063",.45*ke),C.fillStyle="rgba(255,59,142,"+Ge+")",C.fillRect(Te-Ve*.5,P-tt/2,Ve,tt)}const Pe=[["Bid",(1-_e/1e5).toFixed(5),"left",Fe,K.left],["Spread",((_e+Me)/10).toFixed(1)+" bps","center",L,Se],["Ask",(1+Me/1e5).toFixed(5),"right",_-Fe,K.right]];for(const[Te,ke,Ve,tt,Ge]of Pe){const lt=Ve==="center",sn=tt+(lt?0:Ve==="left"?1:-1)*we*1.95;C.save(),C.globalAlpha=1-.45*(Se-Ge),B(C,sn,$,we*4.6,we*1.95,"#fe1767",Ge*(lt?.2:.15));const an=Ge?ve(209+46*Ge,189-67*Ge,202-29*Ge):"#d1bdca",kt=lt?ve(255,114+80*Ge,170+46*Ge):"#fff";Z(C,Te,tt,Ue-3*Ge,Re*(1+.09*Ge),an,Ve,Re*.01,500+h(192*Ge));const rt=lt?r?.035:.105:r?.07:.115;Z(C,ke,tt,$+1.5*Ge,we*(1+rt*Ge),kt,Ve,-we*.04,500+h(205*Ge)),C.restore()}}const te=21.3,Y=[{id:-1,path:U[0],cols:19.5,rows:18,u:0,v:203.55,w:108.87,h:101.45,x:L-221.6,y:573-18*te},{id:1,path:U[1],cols:10,rows:6,u:53.75,v:193,w:57.25,h:35.163,x:L-4,y:146}],ne=e(_,y).getContext("2d",{willReadFrequently:!0}),R=(K,_e)=>{K.translate(_e.x,_e.y),K.scale(_e.cols*te/_e.w,_e.rows*te/_e.h),K.translate(-_e.u,-_e.v)};for(const K of Y)ne.save(),R(ne,K),ne.fillStyle=K.id<0?"#ff0000":"#0000ff",ne.fill(K.path),ne.restore(),K.cells=[];{const K=X.getContext("2d");for(const _e of Y)K.save(),K.setTransform(M,0,0,b,0,0),R(K,_e),K.fillStyle="#030007",K.shadowColor="#000000de",K.shadowBlur=12*M,K.shadowOffsetY=5*b,K.fill(_e.path),K.restore()}const z=ne.getImageData(0,0,_,y).data;function W(K,_e){const Me=4*(m(K)+m(_e)*_);return K<0||_e<0||K>=_||_e>=y||z[Me+3]<50?0:z[Me]>120?-1:1}function J(K,_e){const Me=K-L,Se=_e-E,Fe=(Me-Se)*A-95.4,Re=(Me+Se)*A,Ue=W(K,_e);if(Ue){const $=x((Fe*Ue-32)/(Ue<0?291:136));return{part:Ue,n:h(v(q,Q,$))}}return a(Fe)<42&&a(Re)<141?{part:0,n:h(v(q,Q,x((Re+170)/243)))}:null}for(const K of Y){const _e=K.id<0;for(let Me=0;Me<K.rows;Me++)for(let Se=0;Se<K.cols;Se++){const Fe=_e?34.8488/K.w*K.cols:6,Re=Ve=>Ve<=6?Ve*Fe/6:Fe+(Ve-6)*(K.cols-Fe)/(K.cols-6),Ue=(Re(Se+1)-Re(Se))*te,$=K.x+Re(Se)*te,we=K.y+Me*te;if(![.055,.5,.945].some(Ve=>[.055,.5,.945].some(tt=>W($+Ue*Ve,we+te*tt)===K.id)))continue;const fe=S(Me*43+Se+87*K.id),ye=S(100+Se*331+Me),Pe=_e?Me-Se+2:Se-Me,Te=x(_e?(19-Pe)/24:(9-Pe)/9),ke=x(.48*($-L+220)/440+.58*(we-145)/430);K.cells.push({x:$,y:we,width:Ue,row:Pe,order:Te,ambient:ke,r:fe,s:ye,wobble:(fe-.5)*1.64+(ye-.5)*.58,angle:null})}}function D(K,_e){const Me=(K-I)/27;return _e?2.5-1.49*Me-1.6*Me**3-7.87*Me**7-7.35*o(0,Me):5.5-4.7*Me-2.65*Me**3}let F=null,se=[];function N(K,_e){if(!K||K.kind==="ruler"||K.kind==="quote"){F=null;return}const{x:Me,y:Se}=K,Fe=F&&(F.kind==="mark"||_e-F.stamp>=0&&_e-F.stamp<105),Re=Fe?F:K;let Ue=K.kind==="mark"||Re.kind==="mark";if(!Ue&&Fe&&c(Re.x,Me)>L-230&&o(Re.x,Me)<L+230&&c(Re.y,Se)>144&&o(Re.y,Se)<574){const $=Math.ceil(Math.hypot(Me-Re.x,Se-Re.y)/9);for(let we=1;we<$;we++)if(W(v(Re.x,Me,we/$),v(Re.y,Se,we/$))){Ue=!0;break}}if(Ue){const $=Me-Re.x,we=Se-Re.y;se.push({x:Re.x,y:Re.y,u:$,v:we,inv:1/($*$+we*we||1)})}F={x:Me,y:Se,stamp:_e,kind:K.kind}}function T(){let K=!1;for(const _e of Y)for(const Me of _e.cells){const Se=Me.x+Me.width/2,Fe=Me.y+te/2;let Re=1/0;for(const fe of se){const ye=Se-fe.x,Pe=Fe-fe.y,Te=x((ye*fe.u+Pe*fe.v)*fe.inv),ke=ye-Te*fe.u,Ve=Pe-Te*fe.v;Re=o(Re,ke*ke+Ve*Ve)}const Ue=f(Re)/te;if(Ue>=3.02)continue;const $=Ue<1.86+.24*Me.r,we=$?.383-.052*Ue+.035*Me.s:.057*(1-g(1.9,3.02,Ue));Me.wake=c(Me.wake||0,we),$&&(K=!0)}return se.length=0,K}function ie(K,_e,Me){const{x:Se,y:Fe,row:Re}=K,Ue=+(Re>(_e?2.5:5.5)),$=+(Se-L+Fe-E<1);return Me===0?Ue:Me===1?1-Ue:Me===2?$:1-$}function he(K,_e,Me){const Fe=m(Me/2.06)%4,Re=Me%2.06,Ue=x((K.x-L+221)/411),$=x((K.y-146)/407),fe=.36+(Fe===0?Ue*.64+$*.36:Fe===1?1-$:Fe===2?(1-Ue)*.46+$*.54:Ue)*.98+.073*K.r;return v(ie(K,_e,Fe),ie(K,_e,(Fe+1)%4),g(fe,fe+.242+.036*K.s,Re))}let de="intro",ue=0,Ce=0,Le="intro",Ie=!1;function We(K,_e,Me,Se){let Fe=!1;const Re=K<1.8,Ue=!Se;Re&&(Ce=0,F=null,se.length=0);const $=se.length&&T(),we=Re?"intro":(Me==null?void 0:Me.mode)||"scale";if(we!==de||we==="idle"&&$){ue=0;for(const ke of Y)for(const Ve of ke.cells)Ve.origin=Ve.angle,Ve.fromOpening=de==="intro",(we==="intro"||we==="scale")&&(Ve.wake=0);Le=de,de=we}ue+=Se;const fe=de==="idle"&&!Ue;fe&&(ue>.38&&(Ce+=Se),Fe=!0);const ye=de==="brush",Pe=Me==null?void 0:Me.tip,Te=Re?g(-.32,.16,K):1;for(const ke of Y){const Ve=ke.id<0,tt=de!=="scale"?0:Ve?_e.left:_e.right,Ge=de!=="scale"?0:Ve?_e.right:_e.left,lt=Ve?_e.b:_e.a,Rt=c(0,Ge-tt),sn=D(Re?21:lt,Ve)+(Ve?30:14)*Rt,an=Ve?2.06:1.55;C.save(),R(C,ke),C.fillStyle="rgba(1,0,3,"+.92*Te+")",C.fill(ke.path),C.clip(ke.path),C.setTransform(M,0,0,b,0,0);for(let kt=ke.cells.length-1;kt>=0;kt--){const rt=ke.cells[kt],{x:Dn,y:Un,width:on,row:mr,order:ln,ambient:Ei,r:_t,s:$r,wobble:Kr}=rt;ye||(rt.inside=!1,rt.kick=0);const Jr=mr+Kr-sn,O=+(mr+.35*Kr>sn),ce=g(-an,an,Jr),me=ce<.5?ce*(.56+.11*_t):1-(1-ce)*(.47+.15*_t);let pe=Re?O:v(O,me,tt);if(ye||fe){const Ye=ye&&Pe?Math.hypot(Dn+on*.5-Pe.x,Un+te*.5-Pe.y)/te:1/0,He=(Pe==null?void 0:Pe.part)===0?2.6:1.86+.24*_t,bt=Ye<He,Je=bt?1-.075*g(.55,He,Ye):.19*(1-g(He,He+1,Ye)),wt=Ue?0:rt.wake||0;rt.wake=c(0,wt-Se),rt.wake>0&&(Fe=!0);const kn=g(0,.195,wt),Et=c(Je,kn);if(ye){const Yt=g(.075*ln+.048*_t,.176+.09*ln+.028*$r,ue);pe=Ue?Number(bt):c(Et,(rt.origin||0)*(1-Yt)),bt&&!rt.inside&&rt.angle>.76&&!Ue&&(rt.kick=.17),rt.kick>0&&!Ue&&(rt.kick=c(0,rt.kick-Se),pe*=1-.59*s(d*rt.kick/.17)**2,Fe=!0),rt.inside=bt,ue<.3&&!Ue&&(Fe=!0)}else{const Yt=he(rt,Ve,Ce),at=.36+.36*ln+.08*_t,qt=g(at,at+.235,ue),Kn=Le==="scale"||rt.fromOpening,Ft=(rt.origin??Yt)*(Kn?1:1-g(.035,.26+.064*_t,ue));pe=rt.fromOpening?Yt:c(Et,v(Ft,Yt,qt))}}let oe=pe,Ne=1;if(Re){const Ye=K-.44*ln-.065*_t;Ne=.59+.41*g(-.04,.18,Ye);const He=g(-.01,.265,Ye),bt=.047+.055*$r,Je=(1-ln)*.46+.06*_t,wt=g(.875+Je,1.198+Je,K);oe=v(v(bt,1,He),pe,wt)}else if(rt.angle!=null&&Se>0){const Ye=pe-rt.angle,He=Se*(ye?11.9+2.1*_t:7.1+1.8*_t);a(Ye)>He&&(oe=rt.angle+Math.sign(Ye)*He,Fe=!0)}rt.angle=oe;const Oe=oe>.5,Be=s(d*oe),ze=ye&&Pe?p((Dn+on/2-Pe.x)/42)*p((Un+te/2-Pe.y)/42):0,Ze=Ve?.98-.51*Ei+.07*_t:.99-.44*Ei+.06*_t,Xe=Oe?1.02-.16*Ei+.039*_t:Ze,je=1-.34*p((Jr+1.64)/1.25)*tt,Ke=h(120*(oe+ze*(.064*(1-g(.01,.21,oe))-.028*g(.8,.99,oe)))),nt=te*(1+.03*Be),it=(nt-te)/2,yt=Be*2.62+ze*.94;if(Be>.08&&(C.globalAlpha=.59*Be*Ne,C.fillStyle="#020006",C.fillRect(Dn+.42,Un+te*.68,on-.84,te*.32+Be*5)),C.globalAlpha=x(Ne*(Xe+.09*ze+.134*Be)*je*Te),Be>.08){const Ye=Be*(_t-.58)*.32;C.save(),C.translate(Dn+te*.5,Un+te*.5-yt),C.rotate(Ye),C.drawImage(t.tiles,Ke%11*72,m(Ke/11)*72,72,72,-nt/2,-nt/2,on+2*it,nt),C.restore()}else C.drawImage(t.tiles,Ke%11*72,m(Ke/11)*72,72,72,Dn-it,Un-it-yt,on+2*it,nt)}C.globalAlpha=Te,R(C,ke),C.lineWidth=.21,C.strokeStyle=j(C,[ke.u,ke.v],[ke.u+ke.w*.45,ke.v+ke.h*.76],[[0,"#fbdeedce"],[.24,"#f6c6e674"],[.65,"#35112031"],[1,"#10000888"]]),C.stroke(ke.path),C.restore()}return Fe}function Ee(K,_e,Me,Se=0){const Fe=K<1.8,Re=6+42*g(.025,.78,K)-27*g(.875,1.58,K),Ue=g(-.05,.19,K)*(1-g(1.2,1.73,K)),$=Fe||!Me?{a:Re,b:Re,left:Ue,right:Ue}:Me,we=!Fe&&de==="idle"&&(_e==null?void 0:_e.mode)==="idle"&&Se>0&&!se.length&&ue>1.2&&Ce%2.06>1.72&&Ce%2.06+Se<2.05;if(we&&Ie)return Ce+=Se,ue+=Se,!0;Ie=we,C.setTransform(1,0,0,1,0,0),C.drawImage(X,0,0),C.setTransform(M,0,0,b,0,0);const fe=($.a+$.b)/96;return B(C,L,y*.55,440,438,"#740824",.047*fe),B(C,L+($.right-$.left)*8,y*.785,184,24,"#f60e6b",.12+.14*fe),G($),We(K,$,Fe?null:_e,Se)}return{render:Ee,hit:W,region:J,readScale:k,sweep:N,W:_,H:y}}function fd({className:n=""}){return l.jsx("svg",{viewBox:"0 192 1500 116",className:n,role:"img","aria-label":"Rena Labs",children:hd.logo.map((e,t)=>l.jsx("path",{fill:t<2?"var(--accent,currentColor)":"currentColor",d:e},t))})}function T_(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function R_(n,e,t){const i=n.querySelector("canvas"),r=n.querySelector("button"),s=[...n.querySelectorAll("[role=slider]")],a=new AbortController,o=(G,te,Y)=>G.addEventListener(te,Y,{signal:a.signal});let c=!1;const u=matchMedia("(prefers-reduced-motion:reduce)"),d=1.8,h={a:21,b:21},f={x:0,y:0,a:0,mode:"idle",tip:null},m={x:0,y:0,a:0},x=[[-1,"left","b"],[1,"right","a"]],v={...h,left:0,right:0},g={...v};let p={...h},S=u.matches?d:0,_=S<d,y=0,L=null,E,A,C,M=!1;function b(){const G=n.getBoundingClientRect(),te=Math.min(2200/Math.max(G.width,1),Math.max(1.5,Math.min(3,devicePixelRatio||1))),Y=Math.round(G.width*te),ne=Math.round(G.height*te);!Y||!ne||E&&i.width===Y&&i.height===ne||(i.width=Y,i.height=ne,E=C_(i,T_,{tiles:e},hd.logo,Y/ne<1.4),A=null,L=null,clearTimeout(C),M=!1,f.mode="idle",f.tip=null,f.a=m.a=0,n.style.cursor="",Object.assign(v,p,{left:0,right:0}),Object.assign(g,v),E.render(S,f,v),n.dataset.painted="",j())}function U(){const{b:G,a:te}=p,Y=[(1-G/1e5).toFixed(5),((te+G)/10).toFixed(1),(1+te/1e5).toFixed(5)];s.forEach((ne,R)=>{ne.setAttribute("aria-valuenow",Y[R]),ne.setAttribute("aria-valuetext",Y[R]+(R===1?" bps":" USDT"))})}function B(){const G=S===d;t(_?0:G?2:1),G&&U()}function j(){!y&&c&&!document.hidden&&(y=requestAnimationFrame(Z))}function Z(G){y=0;const te=L===null?1/60:Math.min(.09,Math.max(0,(G-L)/1e3));if(!c||document.hidden||!E)return;_&&(S=Math.min(d,S+(L===null?0:te)),S===d&&(_=!1,B())),L=G;let Y=!1;function ne(z,W,J,D,F){const se=W[J]-z[J];se!==0&&(u.matches||Math.abs(se)<F?z[J]=W[J]:(z[J]+=se*(1-Math.exp(-D*te)),Y=!0))}for(const[,z,W]of x)ne(v,g,W,M?20:16,.008);for(const z of["left","right"])ne(v,g,z,g[z]?21:13,.005);ne(f,m,"a",m.a?21:13,.006);for(const z of["x","y"])ne(f,m,z,38,.1);const R=E.render(S,f,v,u.matches?0:Math.max(1e-4,te));_||Y||R?j():L=null}function X(G,te=p,Y=null,ne=!1){clearTimeout(C),M=ne,f.mode=Y?"brush":G===null?"idle":"scale",f.tip=Y,f.mode==="scale"&&(E==null||E.sweep(null)),Object.assign(g,te,{left:G===-1||G===0?1:0,right:G===1||G===0?1:0}),Y?(f.a||(f.x=Y.x,f.y=Y.y),Object.assign(m,{x:Y.x,y:Y.y,a:1})):m.a=0,j()}function q(){n.style.cursor="",X(null)}function Q(){clearTimeout(C),S===d&&(S=0,p={...h},f.mode="idle",f.tip=null,f.a=m.a=0,Object.assign(v,p,{left:0,right:0}),Object.assign(g,v),n.style.cursor=""),_=!_,L=null,B(),j()}const I=G=>Math.max(6,Math.min(48,Math.round(G)));function le(G,te){return{b:G<=0?I(te):p.b,a:G>=0?I(te):p.a}}function xe(G,te,Y){return{b:I(Y.b+(G===1?0:G===-1?-te:te)),a:I(Y.a+(G===-1?0:te))}}function ee(G){const te=G<0?p.b:G>0?p.a:p.a===21&&p.b===21?21:0;return le(G,te===21?48:21)}function ge(G,te){p={...te},U(),X(G)}function Ae(G){const te=i.getBoundingClientRect(),Y=(G.clientX-te.left)*E.W/te.width,ne=(G.clientY-te.top)*E.H/te.height,R=Y/E.W,z={x:Y,y:ne,u:R};if(S!==d)return{...z,kind:"empty"};if(ne>=E.H*(1-Math.max(.17,44/te.height))){const J=Math.min(R,1-R),D=R<.5?-1:1;return J<(E.W===912?.24:.188)?{...z,kind:"quote",part:D}:J<(E.W===912?.42:.41)?{...z,kind:"ruler",part:D}:{...z,kind:"quote",part:0}}const W=E.region(Y,ne,p);return W?{...z,kind:"mark",...W}:{...z,kind:"empty"}}function V(G){if(G.kind==="empty"){q();return}const te=G.part;G.kind==="mark"?(n.style.cursor="pointer",X(te,le(te,G.n),G,!0)):G.kind==="ruler"?(n.style.cursor="ew-resize",X(te,le(te,E.readScale(G.x)),null,!0)):(n.style.cursor="ew-resize",X(te))}function H(G){const{part:te,kind:Y,origin:ne,initial:R}=A;let z;if(Y==="quote"){const W=G.u-ne.u;z=xe(te,Math.round(W*174),R)}else{const W=te<0?Math.min(G.x,E.W/2):Math.max(G.x,E.W/2);z=le(te,E.readScale(W))}A.value=z,X(te,z,null,!0)}o(n,"pointerdown",G=>{if(!G.isPrimary||G.button!==0||!E)return;const te=Ae(G);A={id:G.pointerId,kind:te.kind,part:te.part,origin:te,initial:{...p},moved:!1},n.setPointerCapture(G.pointerId),S===d&&(E.sweep(null),E.sweep(te,G.timeStamp),V(te)),te.kind==="ruler"&&H(te)}),o(n,"pointermove",G=>{var Y;if(!G.isPrimary||!E||S!==d)return;const te=Ae(G);if(!A||A.kind==="mark"||A.kind==="empty"){const ne=(Y=G.getCoalescedEvents)==null?void 0:Y.call(G);if((ne==null?void 0:ne.length)>1)for(const R of ne)E.sweep(Ae(R),R.timeStamp);E.sweep(te,G.timeStamp)}if(A){if(A.id!==G.pointerId)return;if(Math.hypot(te.x-A.origin.x,te.y-A.origin.y)>6&&(A.moved=!0),A.kind==="ruler"||A.kind==="quote"&&A.moved){H(te);return}if(A.kind!=="mark"){A.kind==="empty"&&A.moved&&V(te);return}if(te.kind!=="mark"){q();return}}V(te)}),o(n,"pointerup",G=>{if(!A||A.id!==G.pointerId)return;const te=A,Y=Ae(G);Math.hypot(Y.x-te.origin.x,Y.y-te.origin.y)>6&&(te.moved=!0),te.kind==="quote"||te.kind==="ruler"?((te.kind==="ruler"||te.moved)&&H(Y),ge(te.part,te.value||ee(te.part)),(G.pointerType!=="mouse"||Y.kind==="empty")&&(C=setTimeout(q,420))):te.kind==="empty"&&!te.moved?Q():(te.kind==="mark"||te.kind==="empty"&&te.moved)&&G.pointerType!=="mouse"&&(C=setTimeout(q,520)),A=null});function k(){A=null,E==null||E.sweep(null),q()}o(n,"lostpointercapture",G=>{A&&A.id===G.pointerId&&k()}),o(n,"pointercancel",k),o(n,"pointerleave",G=>{!A&&G.pointerType==="mouse"&&S===d&&k()}),o(r,"click",G=>{G.detail===0&&Q()}),s.forEach((G,te)=>{const Y=te-1;o(G,"focus",()=>{!A&&S===d&&X(Y)}),o(G,"blur",()=>{A||q()}),o(G,"keydown",ne=>{const R=ne.key,z=ne.shiftKey?5:1;let W;if(R==="ArrowLeft"||R==="ArrowDown")W=xe(Y,-z,p);else if(R==="ArrowRight"||R==="ArrowUp")W=xe(Y,z,p);else if(R==="Home"||R==="End")W=le(Y,R==="Home"==(Y===-1)?48:6);else if(R===" "||R==="Enter")W=ee(Y);else return;ne.preventDefault(),ge(Y,W)})}),o(n,"keydown",G=>{S===d&&G.key==="Escape"&&(p.a!==h.a||p.b!==h.b||A)&&(G.stopPropagation(),k(),ge(null,h))}),o(window,"blur",k);function P(){L=null,!c||document.hidden?(cancelAnimationFrame(y),y=0,k()):j()}o(document,"visibilitychange",P),o(u,"change",G=>{G.matches&&(_=!1,S=d,B()),j()});const ae=new ResizeObserver(b),ve=new IntersectionObserver(([G])=>{c=G.intersectionRatio>=.28,P()},{threshold:[0,.28]});return B(),b(),ae.observe(n),ve.observe(n),()=>{a.abort(),ae.disconnect(),ve.disconnect(),clearTimeout(C),cancelAnimationFrame(y)}}const L_=[["bid","Bid","模拟买价","0.99952","0.99994"],["spread","Spread","模拟点差","1.2","9.6"],["ask","Ask","模拟卖价","1.00006","1.00048"]];function P_({en:n}){const e=w.useRef(null),[t,i]=w.useState(0),r=w.useId(),s=w.useId();return w.useEffect(()=>{const a=e.current,o=new Image;o.src=A_;let c=!1,u;return Promise.all([o.decode(),document.fonts.load("500 24px Montserrat"),document.fonts.load("700 24px Montserrat")]).then(()=>{c||(u=R_(a,o,i))}).catch(()=>{c||(a.querySelector("button").disabled=!0)}),()=>{c=!0,u==null||u()}},[]),l.jsxs("div",{className:"rp-art",ref:e,role:"group","aria-label":n?"Rena Labs. Interactive mark and simulated quotes.":"Rena Labs 方格翻面与模拟报价",children:[l.jsx(fd,{className:"rp-fallback"}),l.jsx("canvas",{"aria-hidden":"true"}),l.jsx("button",{type:"button","aria-describedby":r,"aria-label":n?["Pause brand motion","Resume brand motion","Replay brand motion"][t]:["暂停品牌动效","继续播放品牌动效","重播品牌动效"][t]}),L_.map(([a,o,c,u,d])=>l.jsx("div",{className:"rp-"+a,role:"slider",tabIndex:0,hidden:t!==2,"aria-label":n?"Simulated "+o:o+" "+c,"aria-describedby":s,"aria-valuemin":u,"aria-valuemax":d},a)),l.jsx("span",{hidden:!0,id:r,children:n?"Tap the background to pause, resume or replay the entrance. The tiles flip automatically. Sweep over the lower left for Bid, the upper right for Ask or the gap for Spread.":"点空白区域暂停、继续或重播入场。入场后方格自动翻面，划过左下角调节买价，右上角调节卖价，中间空隙调节点差。"}),l.jsx("span",{hidden:!0,id:s,children:n?"Drag horizontally or use the arrow keys. Click or press Enter to toggle the spread. Press Escape to reset the quotes.":"左右拖动数字或使用方向键调整。点击或按回车切换宽点差与原始报价，按 Esc 复位报价。"})]})}const Mi=[5,5.45,5.3,5.7,5.1,5.9,6.1,5.64,6.1,6.3,6.2,7.2,7.8,7.5,8.7,8.9,9.6],gi=8,Zi=Mi.length-1,Bl=n=>1e3*n/Zi,Ur=n=>280-(n-5)*54,pd=Mi.map((n,e)=>[Bl(e),Ur(n)]),Pr=Mi.findIndex(n=>n>gi),N_=Bl(Pr-1+(gi-Mi[Pr-1])/(Mi[Pr]-Mi[Pr-1])),R0=[[N_,Ur(gi)],...pd.slice(Pr)].join(" "),L0=n=>"21:"+String(26+n);function I_({en:n}){const e=w.useRef(null),[t,i]=w.useState(Zi),r=Mi[t],s=r>gi,a=Number(Math.abs(r-gi).toFixed(2));return w.useEffect(()=>{const o=e.current,c=new IntersectionObserver(([u])=>{u.intersectionRatio>=.4&&(o.classList.add("rl-arrive"),c.disconnect())},{threshold:[.4]});return c.observe(o),()=>c.disconnect()},[]),l.jsxs("div",{ref:e,className:"rl-readout","data-above":s,children:[l.jsxs("div",{className:"rl-quotehead",children:[l.jsxs("div",{children:["Orion Trading ",l.jsx("span",{children:"/"})," Coinbase"]}),l.jsxs("time",{children:[L0(t)," UTC"]})]}),l.jsxs("div",{className:"rl-reading",children:[l.jsxs("strong",{children:[r,l.jsx("small",{children:" bps"})]}),l.jsx("span",{children:n?a+" bps "+(s?"above limit":"below limit"):(s?"超出上限 ":"低于上限 ")+a+" 个基点"})]}),l.jsxs("div",{className:"rl-plot",style:{"--x":Bl(t)/10+"%","--y":Ur(r)/3+"%"},children:[l.jsxs("div",{className:"rl-limit",style:{top:Ur(gi)/3+"%"},children:[n?"Limit":"上限"," 8 bps"]}),l.jsxs("svg",{viewBox:"0 0 1000 300",preserveAspectRatio:"none","aria-hidden":"true",children:[l.jsx("defs",{children:l.jsxs("linearGradient",{id:"rl-excess",x1:"0",x2:"0",y1:"0",y2:"1",children:[l.jsx("stop",{stopColor:"#ff4388",stopOpacity:".53"}),l.jsx("stop",{offset:"1",stopColor:"#ff4388",stopOpacity:".09"})]})}),l.jsx("polyline",{points:pd.join(" "),stroke:"#96959f",fill:"none"}),l.jsxs("g",{className:"rl-above",children:[l.jsx("polygon",{points:R0+" 1000,"+Ur(gi),fill:"url(#rl-excess)"}),l.jsx("polyline",{points:R0,fill:"none",stroke:"#ff508c"})]})]}),l.jsx("div",{className:"rl-rule"}),l.jsx("div",{className:"rl-dot"}),l.jsx("input",{type:"range",min:"0",max:Zi,step:"1",value:t,"aria-label":n?"Spread by minute":"逐分钟查看点差","aria-valuetext":L0(t)+" UTC, "+r+" bps",onChange:o=>i(Number(o.currentTarget.value)),onPointerMove:o=>{if(o.pointerType!=="mouse")return;const c=o.currentTarget.parentElement.getBoundingClientRect();i(Math.max(0,Math.min(Zi,Math.round((o.clientX-c.left)/c.width*Zi))))},onPointerLeave:o=>{o.pointerType==="mouse"&&i(Zi)}})]}),l.jsxs("div",{className:"rl-axis",children:[l.jsx("span",{children:"21:26"}),l.jsx("span",{children:"21:34"}),l.jsx("span",{children:"21:42"})]})]})}const F_="/mimo_portfolio/assets/overview-S43ww0vY.png",D_="/mimo_portfolio/assets/volume-CRggnfp0.png",U_="/mimo_portfolio/assets/anomalies-DzTTlBju.png",k_=[F_,D_,U_],O_=["Overview","24h volume","Anomalies"],B_=["M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","M4 20v-5m5 5V9m5 11V4m5 16V7","M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 21h4M12 1v2"],H_=["Atlas Markets","Vertex Capital","Orion Trading","Nova Liquidity"],Vs=[48.62,36.18,25.74,17.92],pl=["#ff498f","#af90ff","#739cff","#5ed7c6"],co=[3.4,4.4,4.3,5.3,4.7,4.3,4.6,4,4.6,4.3,4.9,4.1,4.4,5.1,4.6,4.5,4.1,4.8,5,4.9,5.4,5,4.4,4.9,5.8,5.1,4.8,5.1,4.3,4.7,5.6,5.1,5.5,4.5,4.1,5.1,4.9,6.1,5.8,6.5,6.1,6.8,6.1,6.2,7.4,7.6,7.1,7.3,6.5,5.9,5.4,6,5.6,6.3,5.9,6.4,6.3,5.6,6,5.9,7.2,6.9,7.5,7.1,7.3,6.9],P0=n=>n.map((e,t)=>[296*t/(n.length-1),98-(e-3)*19].join(",")).join(" ");function z_({tab:n}){if(n===1)return l.jsx("svg",{viewBox:"0 0 300 110","aria-hidden":"true",children:Array.from({length:24},(r,s)=>{const a=co[Math.round(s/23*65)]*13,o=Vs.map((u,d)=>u*(1+.22*Math.cos(s*.71+d)));let c=108;return l.jsx("g",{className:"rm-bar",style:{animationDelay:s*15+"ms"},children:o.map((u,d)=>{const h=a*u/o.reduce((f,m)=>f+m);return c-=h,l.jsx("rect",{x:s*12.5+1,y:c,width:"9",height:h-1,fill:pl[d],rx:"1"},d)})},s)})});const e=n===2,t=e?"#ff777a":pl[0],i=e?"0,95 18,86 37,89 55,83 74,94 92,79 111,75 130,84 148,75 166,71 185,73 203,55 222,43 241,48 259,26 278,23 296,10":P0(co);return l.jsxs("svg",{viewBox:"-2 0 304 110","aria-hidden":"true",children:[l.jsx("defs",{children:l.jsxs("linearGradient",{id:"rm-gradient",x2:"0",y2:"1",children:[l.jsx("stop",{stopColor:t,stopOpacity:".29"}),l.jsx("stop",{offset:"1",stopColor:t,stopOpacity:"0"})]})}),e?l.jsxs(l.Fragment,{children:[l.jsx("path",{d:"M0 39H296",stroke:"#838491",strokeDasharray:"3 3"}),l.jsx("text",{x:"0",y:"30",fontSize:"10",fill:"#aeb1bf",children:"Limit · 8 bps"})]}):l.jsx("polyline",{points:P0(co.map((r,s)=>4.9+Math.sin(s*.4)+.6*Math.cos(s*1.4))),fill:"none",strokeDasharray:"4 4",stroke:"#81869a"}),l.jsxs("g",{className:"rm-trace",children:[l.jsx("path",{d:"M"+i+"V110H0Z",fill:"url(#rm-gradient)"}),l.jsx("polyline",{points:i,stroke:t,strokeWidth:"2",fill:"none",strokeLinejoin:"round"}),l.jsx("circle",{cx:"296",cy:e?10:23.9,r:"4",fill:t})]})]})}const V_=[["Trading volume","$128.46M","↗ 12.48%","00:00","12:00","24:00"],["Hourly volume","$128.46M","4 makers","00:00","12:00","24:00"],["Spread above target","9.6 bps","Orion Trading","21:26","21:34","21:42 UTC"]];function j_({tab:n}){const[e,t,i,...r]=V_[n];return l.jsxs("div",{className:"rm-compact",children:[l.jsxs("div",{className:"rm-plot",children:[l.jsxs("div",{className:"rm-kpi",children:[l.jsx("span",{children:e}),l.jsx("strong",{children:t}),l.jsx("b",{children:i})]}),l.jsx(z_,{tab:n}),l.jsx("div",{className:"rm-axis",children:r.map(s=>l.jsx("span",{children:s},s))})]}),n===2?l.jsxs("div",{className:"rm-log",children:[l.jsxs("div",{children:[l.jsx("strong",{children:"21:42"}),l.jsxs("span",{children:["Orion Trading",l.jsx("small",{children:"Spread above target"})]}),l.jsx("em",{children:"9.6 bps"})]}),l.jsxs("div",{children:[l.jsx("strong",{children:"18:16"}),l.jsxs("span",{children:["Vertex Capital",l.jsx("small",{children:"Depth below target"})]}),l.jsx("em",{children:"$0.94M"})]}),l.jsxs("div",{children:[l.jsx("strong",{children:"14:08"}),l.jsxs("span",{children:["Orion Trading",l.jsx("small",{children:"Volume spike"})]}),l.jsx("em",{children:"+42%"})]})]}):l.jsxs("div",{className:"rm-data",children:[l.jsxs("div",{children:[l.jsx("span",{children:"Market maker"}),l.jsx("span",{children:n?"Share":"Volume"}),l.jsx("span",{children:n?"Volume":"Spread"})]}),H_.map((s,a)=>l.jsxs("div",{children:[l.jsxs("span",{children:[l.jsx("i",{style:{background:pl[a]}}),s]}),l.jsx("span",{children:n?(100*Vs[a]/128.46).toFixed(1)+"%":"$"+Vs[a]+"M"}),l.jsx("span",{className:!n&&a===2?"rm-red":"",children:n?"$"+Vs[a]+"M":[4.2,5.8,9.6,5.2][a]+" bps"})]},s))]})]})}function G_({en:n}){const e=w.useRef(null),t=w.useRef(null),[i,r]=w.useState(0),[s,a]=w.useState(!0),[o,c]=w.useState(!1),[u,d]=w.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);w.useEffect(()=>{const v=e.current,g=matchMedia("(prefers-reduced-motion: reduce)"),p=()=>d(g.matches);let S=!1;const _=()=>c(S&&!document.hidden),y=new IntersectionObserver(([L])=>{S=L.isIntersecting&&L.intersectionRatio>=.38,_()},{threshold:[0,.38]});return y.observe(v),document.addEventListener("visibilitychange",_),g.addEventListener("change",p),()=>{y.disconnect(),document.removeEventListener("visibilitychange",_),g.removeEventListener("change",p)}},[]);const h=o&&s&&!u;w.useEffect(()=>{if(!h)return;const v=setTimeout(()=>r(g=>(g+1)%3),4100);return()=>clearTimeout(v)},[h,i]);function f(v){a(!1),r((v+3)%3)}function m(v){if(!["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(v.key))return;v.preventDefault();const g=v.key==="Home"?0:v.key==="End"?2:(i+(["ArrowLeft","ArrowUp"].includes(v.key)?2:1))%3;f(g),e.current.querySelectorAll("[role=tab]")[g].focus({preventScroll:!0})}function x(v){if(!t.current)return;const[g,p]=t.current;t.current=null;const S=v.clientX-g,_=v.clientY-p;Math.abs(S)>32&&Math.abs(S)>Math.abs(_)*1.35&&f(i-Math.sign(S))}return l.jsxs("div",{className:"rm-view"+(h?" rm-auto":""),ref:e,lang:"en","data-active":i,style:{"--page":i},onPointerDown:v=>{t.current=v.isPrimary?[v.clientX,v.clientY]:null},onPointerUp:x,onPointerCancel:()=>{t.current=null},children:[l.jsxs("div",{className:"rm-brand",children:[l.jsx(fd,{}),l.jsx("span",{children:"RENA / USDT"})]}),l.jsx("div",{className:"rm-tabs",role:"tablist","aria-label":n?"Dashboard views":"看板视图",onKeyDown:m,children:O_.map((v,g)=>l.jsxs("button",{type:"button",id:"rm-tab-"+g,role:"tab","aria-selected":g===i,"aria-controls":"rm-sheet",tabIndex:i===g?0:-1,onClick:()=>f(g),children:[l.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:l.jsx("path",{d:B_[g]})}),v,h&&i===g&&l.jsx("i",{})]},v))}),l.jsx("div",{className:"rm-sheet",id:"rm-sheet",role:"tabpanel","aria-labelledby":"rm-tab-"+i,children:l.jsxs("div",{className:"rm-page",children:[l.jsx("img",{src:k_[i],alt:["Market maker performance and volume by venue","Volume by market maker and venue","Anomaly log and spread above target at 21:42"][i],draggable:"false"}),l.jsx(j_,{tab:i})]},i)}),l.jsxs("div",{className:"rm-foot",children:[l.jsxs("span",{children:["June 30 · UTC",l.jsx("span",{children:" · Sample data"})]}),!u&&l.jsx("button",{type:"button",onClick:()=>a(v=>!v),"aria-label":s?n?"Pause view switching":"暂停轮播":n?"Resume view switching":"恢复轮播",children:l.jsx("svg",{viewBox:"0 0 16 16",fill:"currentColor",children:l.jsx("path",{d:s?"M4 2h3v12H4zm5 0h3v12H9z":"M4 2l10 6L4 14Z"})})})]})]})}const W_="/mimo_portfolio/assets/rena-alert-cG15dDY8.mp4",md="/mimo_portfolio/assets/rena-alert-light-DU_7cP5o.mp4",q_="/mimo_portfolio/assets/alert-poster-Cy7w5iTT.webp",Z_=Wr==="slow"?md:W_,N0=q_,X_=[["开场","概览","原型","看板","告警","成果"],["Intro","Overview","Prototype","Dashboard","Alert","Outcome"]],Y_=[[["做市监控","Rena Labs","为做市团队设计监控看板。沿着一条点差告警，找到对应的做市商和交易场所。"],["项目概览","谁的报价偏离了目标？","交易量还在涨，买卖价差却可能已经超标。把不同做市商、不同交易所的数据加在一起看，很容易错过这一刻。","我把成交量、深度、点差和流动性放在同一屏。趋势图下方留出一条时间轴，标出当天值得回看的三个时刻。"],["监控看板","同一天，三种看法","四家做市商一天的成交额合计 1.28 亿美元。切换到成交量视图，每根柱子代表一小时，四种颜色对应四家做市商。","异常记录保留了事发时的数值。即便全天平均点差只有 6.2 个基点，也能查到 Orion 这一次超标。图中均为模拟数据。"],["告警回放","点差何时超标？","21:40，Orion 在 Coinbase 的买卖价差首次超过 8 个基点的上限。两分钟后，点差升至 9.6 个基点。"],["设计成果","从一天到十六分钟","看板把四家做市商一天的表现放在一起，告警则把视野收窄到一次报价变化前的十六分钟。","我用可操作的原型把这两种尺度连起来。移动光标时，时间、做市商和对应指标一起变化，原来的市场走势始终留在画面里。"]],[["Market maker monitoring","For Rena Labs","A dashboard for tracing changes in liquidity back to the market maker and venue behind each quote."],["Overview.","Whose quote moved?","Trading volume can climb while one market maker’s spread slips past its limit. A single figure across all venues can hide the moment it happened.","I put volume, depth, spread and liquidity in one view. A narrow strip beneath the chart marks three moments worth a closer look."],["Dashboard.","One day, three views.","Four market makers traded $128.46M in a day. The hourly bars show when each was active. Each color represents one market maker.","The log keeps the reading at the time of each alert. A daily average of 6.2 bps can hide a spread of 9.6 bps at Orion. All figures are sample data."],["Alert replay.","When did the spread cross the limit?","At 21:40 UTC, Orion’s spread on Coinbase first exceeded the 8 bps limit. Two minutes later it reached 9.6 bps."],["Outcome.","From a day to sixteen minutes.","The overview fits a day of activity across four market makers on one screen. An alert brings the sixteen minutes leading up to one quote into focus.","I linked those scales in a working prototype. Time, maker and metric change together as the pointer moves, keeping the market trend in view."]]];function Ns({lines:n,children:e,className:t}){return l.jsxs("section",{className:t,children:[l.jsxs("div",{className:"rl-text",children:[l.jsxs("h2",{children:[l.jsx("span",{children:n[0]}),n[1]]}),l.jsx("div",{children:n.slice(2).map((i,r)=>l.jsx("p",{children:i},r))})]}),e]})}function $_({root:n,en:e}){const t=w.useRef(null);return w.useEffect(()=>{const i=t.current,r=n.current,s=Array.from(r.children).filter(g=>g.tagName==="SECTION"),a=r.querySelector("video"),o=r.querySelector(".rp-art"),c=[a,o,r.querySelector(".rm-view")],u=[...i.querySelectorAll("button")],d=[...i.querySelectorAll("i")];let h=0;function f(){h=0;const g=innerHeight*.39,p=s.map(b=>b.getBoundingClientRect().top),S=r.getBoundingClientRect().bottom,_=Math.max(0,p.filter(b=>b<=g).length-1),y=Math.min(1,Math.max(0,(g-p[_])/((p[_+1]??S)-p[_]))),L=(_+y)*8,E=c.some(b=>{const U=b.getBoundingClientRect();return U.height>innerHeight*.48&&U.top<innerHeight*.29&&U.bottom>innerHeight*.73});i.classList.toggle("watching",E);const A=o.getBoundingClientRect(),M=A.bottom-Math.max(.17*A.height,44)<innerHeight&&A.bottom>innerHeight-i.offsetHeight;i.classList.toggle("shown",!M&&p[0]<innerHeight*.8&&S>innerHeight*.72),i.inert=!i.classList.contains("shown"),u.forEach((b,U)=>b.setAttribute("aria-current",U===_?"location":"false")),d.forEach((b,U)=>{const B=Math.exp(-((U-L)**2)/20);b.style.transform="scaleY("+(.12+.88*B)+")",b.style.opacity=.42+.58*B})}const m=()=>{h||(h=requestAnimationFrame(f))};function x(g){var E;const p=u.indexOf(g.target.closest("button"));if(p<0)return;const S=parseFloat(getComputedStyle(s[p]).paddingTop),_=((E=document.querySelector(".mast"))==null?void 0:E.getBoundingClientRect().height)||64,y=p===3&&innerWidth<=800?r.querySelector(".rm-view").getBoundingClientRect():null,L=y?y.top-Math.max(_+10,(innerHeight-y.height)/2):s[p].getBoundingClientRect().top-Math.max(8,_+20-S);window.scrollTo({top:scrollY+L,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}i.addEventListener("click",x),window.addEventListener("scroll",m,{passive:!0}),window.addEventListener("resize",m);const v=new ResizeObserver(m);return v.observe(r),f(),()=>{v.disconnect(),i.removeEventListener("click",x),window.removeEventListener("scroll",m),window.removeEventListener("resize",m),cancelAnimationFrame(h)}},[n]),l.jsxs("nav",{ref:t,className:"rl-rail","aria-label":e?"Case sections":"案例章节",children:[l.jsx("div",{"aria-hidden":"true",children:Array.from({length:49},(i,r)=>l.jsx("i",{},r))}),X_[+e].map((i,r)=>l.jsx("button",{type:"button",children:i},r))]})}function K_(n){w.useEffect(()=>{var f;const e=n.current,t=e.querySelector("video"),i=matchMedia("(prefers-reduced-motion: reduce)"),r=e.querySelectorAll(".rl-loop"),s=vl(Z_);let a=!1;const o=()=>t.dataset.visible==="yes"&&!i.matches&&!document.hidden,c=k0(t,{light:md,active:o});function u(){const m=!i.matches&&!document.hidden;for(const v of r)v.classList.toggle("running",m&&v.dataset.visible==="yes");const x=o()||a&&m;x&&(t.preload="auto",xl(t),t.hasAttribute("src")||(t.src=s)),o()?t.play().catch(()=>{}):(t.pause(),x||(t.preload="none",gl(t,!0))),c==null||c.sync()}const d=new IntersectionObserver(m=>{m.forEach(({target:x,intersectionRatio:v})=>x.dataset.visible=v>=.25?"yes":"no"),u()},{threshold:[0,.25,.5]});r.forEach(m=>d.observe(m));const h=(f=navigator.connection)!=null&&f.saveData?null:new IntersectionObserver(([m])=>{a=m.isIntersecting,u()},{rootMargin:"260px 0px"});return h==null||h.observe(t),i.addEventListener("change",u),document.addEventListener("visibilitychange",u),()=>{h==null||h.disconnect(),d.disconnect(),c==null||c.destroy(),document.removeEventListener("visibilitychange",u),i.removeEventListener("change",u),t.pause(),t.removeAttribute("src"),t.load(),s.startsWith("blob:")&&URL.revokeObjectURL(s)}},[n])}function J_({en:n}){const e=w.useRef(null),t=Y_[+n];return K_(e),l.jsxs("article",{ref:e,className:"rl-story",lang:n?"en":"zh-CN",children:[l.jsxs("section",{className:"rl-opening",children:[l.jsxs("div",{className:"rl-text",children:[l.jsxs("h1",{tabIndex:-1,children:[l.jsx("span",{children:t[0][0]}),t[0][1]]}),l.jsx("p",{children:t[0][2]})]}),l.jsx(P_,{en:n}),l.jsxs("dl",{children:[l.jsxs("div",{children:[l.jsx("dt",{children:n?"Role":"角色"}),l.jsx("dd",{children:n?"Product Designer":"产品设计师"})]}),l.jsxs("div",{children:[l.jsx("dt",{children:n?"Scope":"设计范围"}),l.jsx("dd",{children:n?"Data visualization, interaction design, brand motion":"数据可视化、交互原型、品牌动效"})]})]})]}),l.jsx(Ns,{lines:t[1]}),l.jsxs("section",{className:"rl-prototype","aria-label":n?"Alert timeline":"异常时间轴",children:[l.jsx("video",{className:"rl-loop rl-demo",muted:!0,playsInline:!0,loop:!0,preload:"metadata",poster:N0,"aria-label":n?"Alert timeline and linked market maker rows":"异常时间轴与做市商表格联动"}),l.jsx("img",{className:"rl-reduced",src:N0,alt:"21:42 UTC · Orion Trading"})]}),l.jsx(Ns,{lines:t[2],children:l.jsx(G_,{en:n})}),l.jsx(Ns,{lines:t[3],className:"rl-alert",children:l.jsx(I_,{en:n})}),l.jsx(Ns,{lines:t[4]}),l.jsx($_,{root:e,en:n})]})}const gd=[[[".oa-intro","开场","Intro"],[".oa-home","对话","Chat"],[".oa-voice","输入","Input"],[".oa-writing","创作","Create"],[".oa-questions","学习","Study"],[".oa-plans","会员","Plans"]],[[".cw-identity","开场","Intro"],[".cw-otc","场外交易","C2C"],[".cw-wallet","CoinCard","CoinCard"],[".cw-follow","跟单","Traders"],[".cw-collect","交易人格","Trader DNA"],[".cw-community","徽章","Badges"],[".cw-ticket","CoinW 纪念票","CoinW Ticket"]],[[".bc-identity","品牌","Brand"],[".bc-agent","Agent OS","Agent OS"],[".bc-pay","支付","Payment"],[".bc-family","产品","Products"],[".bc-vote","热力榜","Ranking"],[".bc-prints","海报","Posters"]]],I0={home:".oa-home-decision",chat:".oa-chat-decision",knowledge:".oa-knowledge-decision"},F0={buyer:".cw-buyer",merchant:".cw-merchant",questions:".cw-questions",follow:".cw-follow",cards:".cw-collect",board:".cw-otc",c2c:".cw-film",coincard:".cw-wallet"},uo=location.hash,Er=new URLSearchParams(location.search).get("at"),Q_=["brand","agent","payment","products","ranking","prints"];var U0;const ho=uo==="#project-01"&&Object.hasOwn(I0,Er)?I0[Er]:uo==="#project-02"&&Object.hasOwn(F0,Er)?F0[Er]:uo==="#project-03"?(U0=gd[2][Q_.indexOf(Er)])==null?void 0:U0[0]:null;let fo=!1;function e8({index:n,en:e}){const t=w.useRef(null),i=gd[n];return w.useLayoutEffect(()=>{const r=t.current,s=r.closest(".project"),a=document.querySelector(".mast"),o=i.map(([b])=>s.querySelector(b)),c=Array.from(r.querySelectorAll("button")),u=Array.from(r.querySelectorAll("i")),d=matchMedia("(prefers-reduced-motion:reduce)"),h=s.querySelector(".case-nav"),f=s.querySelector(".case-cover"),m=s.querySelector(".cw-collect"),x=[".cw-step-row",".cw-rest-status",".cw-rest-list",".cw-qa-stage",".cw-qa-people",".oa-kd-ask",".oa-cd-input button",".cw-spine",".cw-drawer",".cw-rail",".oa-story .oa-dial",".oa-story .oa-plan-toggle",".bc-choices button span",".bc-vote-controls"].map(b=>s.querySelector(b)).filter(Boolean),v=s.querySelector(".cw-film");let g=0,p=-1,S=-1;function _(){g=0;const b=a.offsetHeight,U=innerHeight,B=o.map(V=>V.getBoundingClientRect().top),j=h.getBoundingClientRect().top,Z=f.getBoundingClientRect().bottom<U*.8&&j>U*.68,X=(m==null?void 0:m.dataset.reading)==="true"&&m.getBoundingClientRect().bottom>b&&m.getBoundingClientRect().top<U,q=Z&&!X;if(r.classList.toggle("shown",q),r.inert=!q,!q)return;const Q=b+Math.min(96,(U-b)*.14),I=Math.max(0,B.filter(V=>V<=Q).length-1);I!==p&&(c.forEach((V,H)=>V.setAttribute("aria-current",H===I?"location":"false")),p=I);const le=v==null?void 0:v.getBoundingClientRect(),xe=le&&le.top<U*.29&&le.bottom>U*.74,ee=x.some(V=>{const H=V.getBoundingClientRect();return H.height>0&&H.top<U&&H.bottom>U-94});r.classList.toggle("watching",!!xe),r.classList.toggle("clear-rail",ee);const ge=Math.max(0,Math.min(1,(Q-B[I])/Math.max(1,(B[I+1]??j)-B[I]))),Ae=Math.min(u.length-1,(I+ge)*8);Math.abs(Ae-S)<.012||(S=Ae,u.forEach((V,H)=>{const k=Math.exp(-((H-Ae)**2)/20);V.style.transform="scaleY("+(.12+.88*k)+")",V.style.opacity=.42+.58*k}))}const y=()=>{g||(g=requestAnimationFrame(_))};function L(b,U){const B=b.matches(".cw-decision,.oa-home-decision,.oa-chat-decision,.oa-knowledge-decision");let j=b===f?0:window.scrollY+b.getBoundingClientRect().top-(B?0:a.offsetHeight);if(b===m){const Z=m.querySelector(".cw-spine").getBoundingClientRect();j=Math.max(j,scrollY+Z.bottom-innerHeight+18)}window.scrollTo({top:j,behavior:U||d.matches?"instant":"smooth"})}const E=b=>{const U=c.indexOf(b.target.closest("button"));U>=0&&L(o[U],!1)};r.addEventListener("click",E),window.addEventListener("scroll",y,{passive:!0}),window.addEventListener("resize",y);const A=new ResizeObserver(y);A.observe(s),o.forEach(b=>A.observe(b));const C=new MutationObserver(y);m&&C.observe(m,{attributes:!0,attributeFilter:["data-reading"]});let M=0;if(ho&&!fo&&s.querySelector(ho)){const b=s.querySelector(ho);M=requestAnimationFrame(()=>{b.getBoundingClientRect(),document.fonts.ready.then(()=>{!b.isConnected||fo||(fo=!0,L(b,!0))})})}return _(),()=>{A.disconnect(),C.disconnect(),r.removeEventListener("click",E),window.removeEventListener("scroll",y),window.removeEventListener("resize",y),cancelAnimationFrame(g),cancelAnimationFrame(M)}},[n,i]),l.jsxs("nav",{className:"rl-rail project-chapters",ref:t,"aria-label":e?"Case sections":"案例章节",style:{"--count":i.length},children:[l.jsx("div",{"aria-hidden":"true",children:Array.from({length:(i.length-1)*8+1},(r,s)=>l.jsx("i",{},s))}),i.map(([r,s,a])=>l.jsx("button",{type:"button",children:e?a:s},r))]})}const t8=[ff,Cv,w_,J_];function r8({index:n,en:e,children:t}){const i=t8[n];return l.jsxs(l.Fragment,{children:[l.jsx(i,{en:e}),n!==3&&l.jsx(e8,{index:n,en:e}),t]})}export{r8 as default};
