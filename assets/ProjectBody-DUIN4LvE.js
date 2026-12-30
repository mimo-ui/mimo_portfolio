import{r as M,p as xt,j as o,o as Qu,R as Qe,e as eh,a as th,b as Ll,c as ac,d as nh,f as Pl,g as ih,m as Qr,h as rh,i as sh,F as ah,k as Nl,l as Il,n as Fl,w as sd}from"./index-CU2SWF4s.js";import"./oneai-essentials-CyYOx1vC.js";import"./oneai-directory-CbBa9Zge.js";import"./cover-start-BazK-K5a.js";const oh="/mimo_portfolio/assets/ahome-N84gjx3q.webp",lh="/mimo_portfolio/assets/clock-BY1mhTSP.webp",ch="/mimo_portfolio/assets/home-BdPYSD2T.webp",dh="/mimo_portfolio/assets/library-generated-MjltExXh.webp",uh="/mimo_portfolio/assets/listening-study-CZAS3pXF.webp",hh="/mimo_portfolio/assets/room-original-3XeW84o2.webp",fh="/mimo_portfolio/assets/thinkbad-B93QAUYQ.webp",ph="/mimo_portfolio/assets/thinkend-DXu7JMJX.webp",mh="/mimo_portfolio/assets/thinkrun-xdT4eJeZ.webp",gh="/mimo_portfolio/assets/traveltype-CKetWDF0.webp",To=n=>Math.min(1,Math.max(0,n));function oc(n){const e=To(n);return e*e*(3-2*e)}function Li(n,e,t){n.style.getPropertyValue(e)!==t&&(t?n.style.setProperty(e,t):n.style.removeProperty(e))}const Ma=n=>n<5e-4?"":String(+n.toFixed(3));function xh(n,e,t){if(e<=0||e>=1)return"";const i=n.width,r=Math.ceil(n.height)+1,s=Math.min(i*.066,innerHeight*.078)*Math.sin(Math.PI*e),a=i*(t?.73-.44*e:.27+.44*e),l=s*(t?.18:.86),c=s-l,d=s*(t?.96:.06);return'path("M 0 '+l+" C "+a*.36+" "+l+" "+a*.55+" "+d+" "+a+" "+d+" S "+(a+(i-a)*.68)+" "+c+" "+(i+1)+" "+c+" V "+r+' H 0 Z")'}const vh=".oa-dial,.oa-architect>div,.oa-comparison,.oa-english,.oa-cite";function _h(n,e){const t=matchMedia("(prefers-reduced-motion: reduce)"),i=document.querySelector(".mast"),s=[...Array.from(n.children),...n.querySelectorAll(vh)],a=n.querySelector(".oa-dial");let l=!1;const c=new Set(n.querySelectorAll(".oa-commission")),d=n.querySelector(".oa-system");let u=0;function h(){if(u=0,document.hidden){c.forEach(A=>Li(A,"--press","")),e(0,t.matches,l);return}const v=(i==null?void 0:i.offsetHeight)||0,g=innerHeight,p=Math.max(1,g-v),b=v+p*.5,_=t.matches,y=s.map(A=>A.getBoundingClientRect());let R=0,E=Math.min(65,p*.14);for(let A=0;A<s.length;A++){const C=s[A],S=y[A],w=+C.dataset.chapter,B=!_&&S.top<g&&S.bottom>0;if(C===a){l=(Math.min(g,S.bottom)-Math.max(v,S.top))/Math.max(1,Math.min(S.height,p))>=(l?.54:.64);continue}if(B&&w){const X=Math.max(0,S.top-b,b-S.bottom);X<E&&(E=X,R=w)}const N=Math.max(1,Math.min(p*.49,S.height*.79)),H=B?1-oc((g-S.top)/N):0,W=B?1-oc((S.bottom-v)/Math.min(p*.4,Math.max(1,S.height*.6))):0;if(Li(C,"--enter",Ma(H)),Li(C,"--leave",Ma(W)),c.has(C)&&Li(C,"--press",B&&S.bottom>v?"running":""),w===7||C===d){const X=B?To((g-S.top)/Math.min(p*.84,S.height*1.18)):0;Li(C,"clip-path",xh(S,X,C===d))}if(w===8){const X=B?To((g-S.top)/Math.min(p*.78,S.height*1.2)):0,q=Math.sin(Math.PI*X)**2;Li(C,"--crossing",Ma(q))}}e(R,_,l)}function f(){u||(u=requestAnimationFrame(h))}function m(){cancelAnimationFrame(u),h()}const x=new ResizeObserver(f);return x.observe(n),i&&x.observe(i),h(),window.addEventListener("scroll",f,{passive:!0}),window.addEventListener("resize",f),document.addEventListener("visibilitychange",m),t.addEventListener("change",f),()=>{x.disconnect(),cancelAnimationFrame(u),window.removeEventListener("scroll",f),window.removeEventListener("resize",f),document.removeEventListener("visibilitychange",m),t.removeEventListener("change",f)}}const Nr=n=>Math.max(0,Math.min(1,n)),Or=(n,e,t)=>n+(e-n)*t;function Ro(n,e,t){const i=Nr((t-n)/(e-n));return i*i*(3-2*i)}const{sin:li,cos:ba,PI:Sa}=Math,Mr=27,lc=2.18,wa=3.2,yh=7.1,cc=8.66;function Mh(n,e,t,i,r){const s=document.createElement("canvas");s.width=n*2,s.height=e*2;const a=s.getContext("2d",{willReadFrequently:!0});if(!a)return null;a.scale(2,2),a.fillStyle=r.color,a.textBaseline="middle",a.textAlign="center",a.font=r.fontWeight+" "+r.fontSize+" "+r.fontFamily,a.letterSpacing=r.letterSpacing;const l=Math.min(1,n*.85/Math.max(...t.map(m=>a.measureText(m).width))),c=parseFloat(r.fontSize)*l;a.translate(n*.5,e*.54),a.scale(l,l);const d=parseFloat(r.lineHeight)/2;a.fillText(t[0],0,-d),a.fillText(t[1],i?0:parseFloat(r.fontSize)*.24,d);const u=a.getImageData(0,0,s.width,s.height).data,h=[],f=Math.max(1,c/20);for(let m=0;m<n/f;m++){const x=(m+.5)*f;for(let v=0;v<e/f;v++){const g=(v+.5)*f,p=Math.floor(g*2)*s.width+Math.floor(x*2);if(u[p*4+3]<80)continue;const b=li((m*179+v+712)*55.619+10.15)*41761.23;h.push({x,y:g,u:x/n,delay:(b-Math.floor(b)-.5)*.0288})}}return h.length?{type:s,dots:h,step:f}:null}function bh(n,e,t){const i=n.clientWidth,r=n.clientHeight,s=n.getContext("2d");if(!s||!i||!r)return null;const a=getComputedStyle(n),l=Mh(i,r,e,t,a);if(!l)return null;const{type:c,dots:d,step:u}=l,h=Math.min(2.25,Math.max(1.5,devicePixelRatio));n.width=Math.round(i*h),n.height=Math.round(r*h),s.setTransform(n.width/i,0,0,n.height/r,0,0);const f=a.getPropertyValue("--voice-sky").trim(),m=s.createLinearGradient(.05*i,0,.95*i,0);m.addColorStop(0,f),m.addColorStop(.31,a.color),m.addColorStop(.59,a.color),m.addColorStop(1,f);const x=Math.max(96,Math.round(i/4.7)),v=.8*Math.min(1,i*.575/r),g=Math.max(.69,i/570),p=Array.from({length:x},(b,_)=>{const y=_/(x-1),R=.053+y*.894,E=Array.from({length:Mr},(A,C)=>d[Math.floor((_*Mr+C)*d.length/(x*Mr))]);return{x:y,u:R,env:li(Sa*y)**1.25,targets:E}});return function(_,y,R,E){const A=1.34*y-.041;if(s.clearRect(0,0,i,r),A>.19){if(A<1.24){const C=s.createLinearGradient((A-.256)*i,0,(A-.166)*i,0);C.addColorStop(0,"white"),C.addColorStop(1,"transparent"),s.fillStyle=C,s.fillRect(0,0,i,r),s.globalCompositeOperation="source-in"}if(s.drawImage(c,0,0,i,r),s.globalCompositeOperation="source-over",A>=1.24)return}s.fillStyle=m;for(let C=0;C<Mr;C++){const S=C/(Mr-1),w=_*1.67-S*2.95,B=g*(.62+.6*li(S*Sa));s.beginPath();for(const{x:N,u:H,env:W,targets:X}of p){const q=X[C],J=A-q.u;if(J>=.26)continue;const I=Ro(-.013,.204,J+.22*(q.u-H)+q.delay),oe=13*N-w+.41*li(6*N+_*1.5),me=.158*li(oe)+.095*ba(21*N+_*1.4+S*4.17)+.042*li(27*N-w*1.23),ee=.555+((S-.5)*(.19+.032*ba(14*N+w))+me)*v*W,xe=H*i+i*.032*(S-.5)*W*ba(13*N-w*.7),Ae=r*(ee+E*.062*Math.exp(-((H-R)**2)/.018225)),j=B*(.73+.27*li(15*N-S*6+_*3.5))*(.49+.51*W),V=Or(j,u*.55,I)*(1-Ro(.195,.26,J)),k=Or(xe,q.x,I),P=Or(Ae,q.y,I);s.moveTo(k+V,P),s.arc(k,P,V,0,2*Sa)}s.globalAlpha=.19+.8*(1-S)**.79,s.fill()}s.globalAlpha=1}}function Sh(n,e){const t=n.parentElement;let i=!1,r=!1,s=!1,a,l,c,d=0,u=0,h=0,f=0,m=0,x=null,v=.5,g=0,p=0,b=0,_=-1/0;function y(){!d&&s&&!document.hidden&&(d=requestAnimationFrame(R))}function R(I){if(d=0,!s||document.hidden||!c&&(c=bh(n,a,l),t.toggleAttribute("data-ready",!!c),!c))return;const oe=u?Math.min(.067,(I-u)/1e3):0;u=I;const me=(x==null?void 0:x.dragging)||I-_<840;i&&!r&&(h+=oe,me||(f=(f+oe)%cc));const ee=Nr((f-lc)/wa)*(1-Ro(yh,cc,f)),xe=me?b:r?1:ee;m=r||!i?xe:Or(m,xe,1-Math.exp(-oe*19)),g=Or(g,me?p:0,1-Math.exp(-oe*12));const Ae=Math.round(10*wa*m),j="00:0"+Math.floor(Ae/10)+"."+Ae%10;e.textContent!==j&&(e.textContent=j),c(h,m,v,g),i&&!r&&y()}function E(I){b=Nr(I),_=performance.now(),f=lc+b*wa,y()}function A(I){const oe=t.getBoundingClientRect();v=Nr((I.clientX-oe.left)/oe.width),p=Nr((I.clientY-oe.top)/oe.height)*2-1,E((v-.033)/.934)}function C(I){!I.isPrimary||I.button!==0||(x={id:I.pointerId,x:I.clientX,y:I.clientY,dragging:I.pointerType==="mouse"},x.dragging&&(t.setPointerCapture(I.pointerId),A(I)))}function S(I){if(I.isPrimary){if(!x){I.pointerType==="mouse"&&I.movementX&&!r&&A(I);return}if(x.id===I.pointerId){if(!x.dragging){const oe=Math.abs(I.clientX-x.x),me=Math.abs(I.clientY-x.y);if(Math.max(oe,me)<6)return;if(me>=oe){x=null;return}x.dragging=!0,t.setPointerCapture(I.pointerId)}A(I)}}}function w(I){(x==null?void 0:x.id)===I.pointerId&&(I.type==="pointerup"&&A(I),x=null)}function B(I){I.key!=="ArrowLeft"&&I.key!=="ArrowRight"||(I.preventDefault(),E(m+(I.key==="ArrowLeft"?-.14:.14)))}function N(){x=null,_=-1/0,u=0,cancelAnimationFrame(d),d=0}function H(){c=null,y()}const W=new AbortController,X={signal:W.signal};t.addEventListener("pointerdown",C,X),t.addEventListener("pointermove",S,X);for(const I of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(I,w,X);t.addEventListener("click",I=>{I.detail||E(m>.5?0:1)},X),t.addEventListener("keydown",B,X),window.addEventListener("palettechange",H,X),document.fonts.addEventListener("loadingdone",H,X),document.addEventListener("visibilitychange",()=>{N(),y()},X);const q=new ResizeObserver(H);q.observe(n);const J=new IntersectionObserver(([I])=>{s=I.isIntersecting,s?y():(N(),h=f=m=g=0)},{rootMargin:"25% 0px"});return J.observe(t),{update(I,oe,me,ee){a!==I&&(c=null),a=I,l=oe,i=me,r=ee,u=0,y()},destroy(){N(),W.abort(),q.disconnect(),J.disconnect()}}}const wh=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M190,115.31,217.21,89.7l.26-.26a36,36,0,0,0-50.91-50.91c-.09.08-.17.17-.26.26L140.69,66,60.1,36.71A12,12,0,0,0,47.52,39.5l-24,24A12,12,0,0,0,25.34,82l59.83,39.88L75,132H56a12,12,0,0,0-8.48,3.51l-24,24a12,12,0,0,0,4,19.62l35.23,14.1,14.06,35.14.09.22a12,12,0,0,0,19.76,3.7l23.81-23.81A12,12,0,0,0,124,200V181l10.13-10.13L174,230.65a12,12,0,0,0,18.47,1.83l24-24a12,12,0,0,0,2.79-12.59Zm-4.11,89.85L146,145.33a12,12,0,0,0-8.8-5.28A11.66,11.66,0,0,0,136,140a12,12,0,0,0-8.49,3.52l-24,24A12,12,0,0,0,100,176v19l-7.62,7.62-9.24-23.1a12,12,0,0,0-6.69-6.69l-23.1-9.24L61,156H80a12,12,0,0,0,8.48-3.51l24-24A12,12,0,0,0,110.66,110L50.84,70.12l8.24-8.25,80.83,29.39a12,12,0,0,0,12.84-3.05l30.89-32.82a12,12,0,0,1,17,17l-32.82,30.89a12,12,0,0,0-3.06,12.84l29.4,80.82Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M209,81l-33,31,32,88-24,24-48-72-24,24v24L88,224,72,184,32,168l24-24H80l24-24L32,72,56,48l88,32,31-33A24,24,0,0,1,209,81Z",opacity:"0.2"}),M.createElement("path",{d:"M185.33,114.21l29.14-27.43.17-.16a32,32,0,0,0-45.26-45.26l-.16.17L141.79,70.67l-83-30.2a8,8,0,0,0-8.39,1.86l-24,24a8,8,0,0,0,1.22,12.31l63.89,42.59L76.69,136H56a8,8,0,0,0-5.65,2.34l-24,24A8,8,0,0,0,29,175.42l36.82,14.73,14.7,36.75.06.16a8,8,0,0,0,13.18,2.47l23.87-23.88A8,8,0,0,0,120,200V179.31l14.76-14.76,42.59,63.89a8,8,0,0,0,12.31,1.22l24-24a8,8,0,0,0,1.86-8.39Zm-.07,97.23-42.59-63.89A8,8,0,0,0,136.8,144a7.09,7.09,0,0,0-.79,0,8,8,0,0,0-5.66,2.34l-24,24A8,8,0,0,0,104,176v20.69L90.93,209.76,79.43,181A8,8,0,0,0,75,176.57l-28.74-11.5L59.32,152H80a8,8,0,0,0,5.66-2.34l24-24a8,8,0,0,0-1.22-12.32L44.56,70.74l13.5-13.49,83.22,30.26a8,8,0,0,0,8.56-2l30.94-32.88A16,16,0,0,1,203.4,75.22l-32.87,30.94a8,8,0,0,0-2,8.56l30.26,83.22Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M215.52,197.26a8,8,0,0,1-1.86,8.39l-24,24A8,8,0,0,1,184,232a7.09,7.09,0,0,1-.79,0,8,8,0,0,1-5.87-3.52l-44.07-66.12L112,183.59V208a8,8,0,0,1-2.34,5.65s-14,14.06-15.88,15.88A7.91,7.91,0,0,1,91,231.41a8,8,0,0,1-10.41-4.35l-.06-.15-14.7-36.76L29,175.42a8,8,0,0,1-2.69-13.08l16-16A8,8,0,0,1,48,144H72.4l21.27-21.27L27.56,78.65a8,8,0,0,1-1.22-12.32l24-24a8,8,0,0,1,8.39-1.86l85.94,31.25L176.2,40.19a28,28,0,0,1,39.6,39.6l-31.53,31.53Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M183,113.65l30.1-28.32.13-.13A30,30,0,0,0,170.8,42.77l-.13.13L142.35,73,58.05,42.35a6,6,0,0,0-6.29,1.39l-24,24A6,6,0,0,0,28.67,77l65.92,43.94L77.52,138H56a6,6,0,0,0-4.24,1.76l-24,24a6,6,0,0,0,2,9.82l37.62,15,15,37.56,0,.12a6,6,0,0,0,7.81,3.27,5.94,5.94,0,0,0,2.07-1.41l23.91-23.91A6,6,0,0,0,118,200V178.48l17.07-17.07L179,227.33a6,6,0,0,0,9.23.91l24-24a6,6,0,0,0,1.39-6.29Zm1.94,100.93L141,148.66a6,6,0,0,0-4.4-2.64l-.59,0a6,6,0,0,0-4.24,1.76l-24,24A6,6,0,0,0,106,176v21.52L90.2,213.32,77.57,181.77a6,6,0,0,0-3.34-3.35L42.68,165.8,58.49,150H80a6,6,0,0,0,4.25-1.76l24-24a6,6,0,0,0-.92-9.23L41.42,71.06,57.54,54.93,142,85.63a6,6,0,0,0,6.42-1.53l31-32.9A18,18,0,0,1,204.8,76.66l-32.9,31a6,6,0,0,0-1.53,6.42l30.7,84.41Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M185.33,114.21l29.14-27.42.17-.17a32,32,0,0,0-45.26-45.26c0,.06-.11.11-.17.17L141.79,70.67l-83-30.2a8,8,0,0,0-8.39,1.86l-24,24a8,8,0,0,0,1.22,12.31l63.89,42.59L76.69,136H56a8,8,0,0,0-5.65,2.34l-24,24A8,8,0,0,0,29,175.42l36.82,14.73,14.7,36.75.06.16a8,8,0,0,0,13.18,2.47l23.87-23.88A8,8,0,0,0,120,200V179.31l14.76-14.76,42.59,63.89a8,8,0,0,0,12.31,1.22l24-24a8,8,0,0,0,1.86-8.39Zm-.07,97.23-42.59-63.88A8,8,0,0,0,136.8,144c-.27,0-.53,0-.79,0a8,8,0,0,0-5.66,2.35l-24,24A8,8,0,0,0,104,176v20.69L90.93,209.76,79.43,181A8,8,0,0,0,75,176.57l-28.74-11.5L59.32,152H80a8,8,0,0,0,5.66-2.34l24-24a8,8,0,0,0-1.22-12.32L44.56,70.74l13.5-13.49,83.22,30.26a8,8,0,0,0,8.56-2L180.78,52.6A16,16,0,0,1,203.4,75.23l-32.87,30.93a8,8,0,0,0-2,8.56l30.26,83.22Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M180.67,113.1l31.05-29.23.09-.08a28,28,0,0,0-39.6-39.6l-.08.09L142.9,75.33,57.37,44.23a4,4,0,0,0-4.2.93l-24,24a4,4,0,0,0,.61,6.16l68,45.29L78.35,140H56a4,4,0,0,0-2.83,1.18l-24,24a4,4,0,0,0,1.34,6.54l38.42,15.36,15.34,38.37,0,.09a4,4,0,0,0,6.59,1.23l23.93-23.93A4,4,0,0,0,116,200V177.65l19.38-19.38,45.29,67.95a4,4,0,0,0,6.16.61l24-24a4,4,0,0,0,.93-4.2Zm4,104.62-45.29-67.94A4,4,0,0,0,136.4,148l-.39,0a4,4,0,0,0-2.83,1.18l-24,24A4,4,0,0,0,108,176v22.34L89.47,216.88,75.72,182.51a4,4,0,0,0-2.23-2.23L39.12,166.53,57.66,148H80a4,4,0,0,0,2.83-1.17l24-24a4,4,0,0,0-.61-6.16L38.28,71.37,57,52.62l85.61,31.13a4,4,0,0,0,4.28-1l31-32.93A20,20,0,0,1,206.2,78.09l-32.93,31a4,4,0,0,0-1,4.28L203.38,199Z"}))]]),ad=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:wh}));ad.displayName="AirplaneTiltIcon";const Eh=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M224,196h-4V40a12,12,0,0,0-12-12H152a12,12,0,0,0-12,12V76H96A12,12,0,0,0,84,88v36H48a12,12,0,0,0-12,12v60H32a12,12,0,0,0,0,24H224a12,12,0,0,0,0-24ZM164,52h32V196H164Zm-56,48h32v96H108ZM60,148H84v48H60Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,40V208H152V40Z",opacity:"0.2"}),M.createElement("path",{d:"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M224,202H214V40a6,6,0,0,0-6-6H152a6,6,0,0,0-6,6V82H96a6,6,0,0,0-6,6v42H48a6,6,0,0,0-6,6v66H32a6,6,0,0,0,0,12H224a6,6,0,0,0,0-12ZM158,46h44V202H158ZM102,94h44V202H102ZM54,142H90v60H54Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M224,204H212V40a4,4,0,0,0-4-4H152a4,4,0,0,0-4,4V84H96a4,4,0,0,0-4,4v44H48a4,4,0,0,0-4,4v68H32a4,4,0,0,0,0,8H224a4,4,0,0,0,0-8ZM156,44h48V204H156ZM100,92h48V204H100ZM52,140H92v64H52Z"}))]]),od=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:Eh}));od.displayName="ChartBarIcon";const Ah=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M180,232a12,12,0,0,1-12,12H88a12,12,0,0,1,0-24h80A12,12,0,0,1,180,232Zm40-128a91.51,91.51,0,0,1-35.17,72.35A12.26,12.26,0,0,0,180,186v2a20,20,0,0,1-20,20H96a20,20,0,0,1-20-20v-2a12,12,0,0,0-4.7-9.51A91.57,91.57,0,0,1,36,104.52C35.73,54.69,76,13.2,125.79,12A92,92,0,0,1,220,104Zm-24,0a68,68,0,0,0-69.65-68C89.56,36.88,59.8,67.55,60,104.38a67.71,67.71,0,0,0,26.1,53.19A35.87,35.87,0,0,1,100,184h56.1A36.13,36.13,0,0,1,170,157.49,67.68,67.68,0,0,0,196,104Zm-20.07-5.32a48.5,48.5,0,0,0-31.91-40,12,12,0,0,0-8,22.62,24.31,24.31,0,0,1,16.09,20,12,12,0,0,0,23.86-2.64Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,104a79.86,79.86,0,0,1-30.59,62.92A24.29,24.29,0,0,0,168,186v6a8,8,0,0,1-8,8H96a8,8,0,0,1-8-8v-6a24.11,24.11,0,0,0-9.3-19A79.87,79.87,0,0,1,48,104.45C47.76,61.09,82.72,25,126.07,24A80,80,0,0,1,208,104Z",opacity:"0.2"}),M.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-32.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M174,232a6,6,0,0,1-6,6H88a6,6,0,0,1,0-12h80A6,6,0,0,1,174,232Zm40-128a85.56,85.56,0,0,1-32.88,67.64A18.23,18.23,0,0,0,174,186v6a14,14,0,0,1-14,14H96a14,14,0,0,1-14-14v-6a18,18,0,0,0-7-14.23h0a85.59,85.59,0,0,1-33-67.24C41.74,57.91,79.39,19.12,125.93,18A86,86,0,0,1,214,104Zm-12,0a74,74,0,0,0-75.79-74C86.17,31,53.78,64.34,54,104.42a73.67,73.67,0,0,0,28.4,57.87A29.92,29.92,0,0,1,94,186v6a2,2,0,0,0,2,2h64a2,2,0,0,0,2-2v-6a30.18,30.18,0,0,1,11.7-23.78A73.59,73.59,0,0,0,202,104Zm-20.08-9A55.58,55.58,0,0,0,137,50.08a6,6,0,1,0-2,11.84C152.38,64.84,167.13,79.6,170.08,97a6,6,0,0,0,5.91,5,6.87,6.87,0,0,0,1-.08A6,6,0,0,0,181.92,95Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M172,232a4,4,0,0,1-4,4H88a4,4,0,0,1,0-8h80A4,4,0,0,1,172,232Zm40-128a83.59,83.59,0,0,1-32.11,66.06A20.2,20.2,0,0,0,172,186v6a12,12,0,0,1-12,12H96a12,12,0,0,1-12-12v-6a20,20,0,0,0-7.76-15.81A83.58,83.58,0,0,1,44,104.47C43.75,59,80.52,21.09,126,20a84,84,0,0,1,86,84Zm-8,0a76,76,0,0,0-77.83-76C85,29,51.77,63.27,52,104.43a75.62,75.62,0,0,0,29.17,59.43A28,28,0,0,1,92,186v6a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4v-6a28.14,28.14,0,0,1,10.94-22.2A75.62,75.62,0,0,0,204,104ZM136.66,52.06a4,4,0,0,0-1.32,7.88C153.53,63,169,78.45,172.06,96.67A4,4,0,0,0,176,100a3.88,3.88,0,0,0,.67-.06,4,4,0,0,0,3.27-4.61A53.51,53.51,0,0,0,136.66,52.06Z"}))]]),ld=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:Ah}));ld.displayName="LightbulbIcon";function Dl({src:n,desktop:e=!1,children:t}){const i=Qe.useId();return o.jsxs(o.Fragment,{children:[o.jsx("defs",{children:o.jsx("clipPath",{id:i,children:t})}),o.jsx("image",{href:n,width:e?1440:390,height:e?1024:844,clipPath:"url(#"+i+")"})]})}const Ch=["Who are you?","Plan a trip for me","Translate a product brief","Organize my project notes","Summarize this report","Write a business email"],Th=[["Write an email",Qu],["Plan a weekend trip",ad],["Summarize a report",od],["Review a proposal",ld]];function cd({mobile:n=!1}){const e=n?195:844,t=n?[[68,516],[68,596]]:[[356,381],[1104,329],[380,635],[1104,693]],i=[["Polish writing","Make your writing flow naturally."],["Web search","Find answers with sources."],["Ask your library","Get answers from your files."],["Summarize files","Get a summary, then ask questions."]];return o.jsxs(o.Fragment,{children:[o.jsxs("g",{textAnchor:"middle",children:[o.jsx("text",{x:e,y:n?170:185,fill:"#4b5363",children:"Welcome to One AI"}),o.jsx("text",{x:e,y:n?209:236,fontWeight:"700",fontSize:n?22:38,letterSpacing:"-.035em",children:"What would you like to ask?"}),o.jsx("text",{x:e,y:n?437:773,fontWeight:"600",fill:"#0656ff",children:"Start a new chat"}),o.jsxs("text",{x:e,y:n?461:797,fill:"#596170",fontSize:"12",children:[n?"Tap":"Click"," the sphere to start a chat"]})]}),t.map(([r,s],a)=>o.jsxs("g",{children:[o.jsx("text",{x:r,y:s,fontSize:"16",fontWeight:"650",children:i[a][0]}),o.jsx("text",{x:r,y:s+28,fill:"#4b5363",children:i[a][1]})]},a)),o.jsx("text",{x:"76",y:n?717:835,fontWeight:"600",children:"Upgrade plan"}),o.jsx("text",{x:"76",y:n?739:857,fill:"#4b5363",fontSize:"12",children:"Unlock more AI tools"})]})}function dd({web:n}){return o.jsxs("svg",{role:"img","aria-label":"One AI home screen, desktop",className:"oa-ui oa-web oa-desktop",viewBox:"0 0 1440 1024",children:[o.jsxs("g",{fill:"white",fillOpacity:".4",stroke:"white",strokeOpacity:".6",children:[o.jsx("rect",{width:"248",height:"1024"}),o.jsx("rect",{x:"292",y:"24",width:"1104",height:"72",rx:"16"}),o.jsx("rect",{x:"16",y:"296",width:"216",height:"44",rx:"22"}),o.jsx("rect",{x:"16",y:"804",width:"216",height:"72",rx:"36"}),o.jsx("rect",{x:"334",y:"846",width:"1020",height:"128",rx:"24"})]}),o.jsx("rect",{x:"16",y:"96",width:"216",height:"44",rx:"22",fill:"#0556ff"}),o.jsx("rect",{x:"1140",y:"44",width:"112",height:"32",rx:"16",fill:"#d9edff"}),o.jsxs(Dl,{src:n,desktop:!0,children:[o.jsx("rect",{width:"246",height:"84"}),o.jsx("rect",{x:"20",y:"154",width:"33",height:"78"}),o.jsx("circle",{cx:"38",cy:"318",r:"12"}),o.jsx("circle",{cx:"48",cy:"840",r:"22"}),o.jsx("rect",{x:"22",y:"900",width:"29",height:"88"}),o.jsx("rect",{x:"190",y:"966",width:"24",height:"12"}),o.jsx("circle",{cx:"1164",cy:"60",r:"10"}),o.jsx("rect",{x:"1264",y:"26",width:"128",height:"68"}),o.jsx("circle",{cx:"842",cy:"534",r:"206"}),[[338,388],[1086,336],[362,642],[1086,700]].map(([e,t])=>o.jsx("circle",{cx:e,cy:t,r:"11"},e+t))]}),o.jsx("text",{x:"124",y:"124",fill:"white",textAnchor:"middle",fontWeight:"600",children:"New chat"}),o.jsx("text",{x:"58",y:"176",children:"Chat history"}),o.jsx("text",{x:"58",y:"220",children:"Personal library"}),o.jsx("text",{x:"16",y:"284",fontWeight:"600",children:"Recent chats"}),o.jsx("text",{x:"60",y:"323",fill:"#596170",children:"Search recent chats"}),Ch.map((e,t)=>o.jsx("text",{x:"24",y:372+t*52,children:e},e)),o.jsx("text",{x:"58",y:"920",children:"Invite and earn"}),o.jsx("text",{x:"54",y:"970",children:"Signed out"}),o.jsx("text",{x:"54",y:"989",fontSize:"12",fill:"#596170",children:"Profile"}),o.jsx("text",{x:"1180",y:"66",fontWeight:"600",children:"Upgrade"}),o.jsx(cd,{}),o.jsx("text",{x:"358",y:"888",fontSize:"16",fontWeight:"650",children:"Try asking"}),Th.map(([e,t],i)=>o.jsxs("g",{transform:"translate("+(358+i*249)+" 906)",children:[o.jsx("rect",{width:"226",height:"44",rx:"22",fill:"white",opacity:".65"}),o.jsx(t,{x:"22",y:"13",size:18,color:"#0556ff"}),o.jsx("text",{x:"50",y:"28",children:e})]},e))]})}function Rh({web:n,phone:e}){return o.jsxs(o.Fragment,{children:[o.jsx(dd,{web:n}),o.jsxs("svg",{role:"img","aria-label":"One AI home screen, mobile",className:"oa-ui oa-web oa-mobile",viewBox:"0 0 390 844",children:[o.jsx("rect",{x:"16",y:"689",width:"358",height:"66",rx:"33",fill:"white",opacity:".72"}),o.jsxs(Dl,{src:e,children:[o.jsx("rect",{width:"390",height:"88"}),o.jsx("circle",{cx:"194",cy:"324",r:"93"}),o.jsx("rect",{x:"23",y:"496",width:"34",height:"120"}),o.jsx("rect",{x:"174",y:"656",width:"41",height:"14"}),o.jsx("circle",{cx:"48",cy:"722",r:"22"}),o.jsx("rect",{x:"125",y:"823",width:"140",height:"10"})]}),o.jsx(cd,{mobile:!0})]})]})}const Lh=["Check sign-up data","Calculate conversion rates","Find the largest drop","Check sign-up totals","Summarize findings"],Ph={thinkrun:{title:"Thinking…",detail:["Comparing conversion rates for each step","across both weeks."],rows:[296,336,376,468,508]},thinkbad:{title:"Analysis interrupted",detail:["Couldn’t load the data. The first two steps","have been saved."],rows:[300,344,388,464,504]},thinkend:{title:"Deep thinking",detail:["Form submissions fell from 90% to 75%,","a drop of 15 percentage points."],rows:[300,344,388,480,524]}};function Nh({stage:n}){const{title:e,detail:t,rows:i}=Ph[n],r=n==="thinkend",s=n==="thinkbad",a=s?"#ff7778":"#82adff";return o.jsxs(o.Fragment,{children:[o.jsx("text",{x:"44",y:"259",fontSize:"16",fontWeight:"650",children:e}),o.jsxs("text",{x:"334",y:"259",textAnchor:"end",fill:"#a6afbe",children:[r?5:2," / 5 complete"]}),o.jsx("path",{d:"M28 "+i[0]+"V"+i[4],stroke:"#2b3341"}),Lh.map((l,c)=>{const d=c<2||r,u=d?"#f1f3f7":c===2?a:"#a6afbe",h=d?"Done":c===2?s?"Failed":"Running":s?"Skipped":"Pending";return o.jsxs("g",{transform:"translate(28 "+i[c]+")",children:[o.jsx("circle",{r:d||c===2?9:6,fill:d?"#0656ff":c===2&&s?a:"#171b22",stroke:d?"none":c===2?a:"#414855"}),d?o.jsx("path",{d:"M-4 0l3 3 5-6",fill:"none",stroke:"white",strokeWidth:"1.4"}):c===2&&(s?o.jsx("text",{y:"5",textAnchor:"middle",fill:"white",children:"!"}):o.jsx("circle",{r:"4",fill:a})),o.jsx("text",{x:"24",y:"5",fill:u,children:l}),o.jsx("text",{x:"308",y:"5",fill:d?"#a6afbe":u,textAnchor:"end",fontSize:"12",children:h})]},l)}),t.map((l,c)=>o.jsx("text",{x:"52",y:i[2]+36+c*22,fill:"#b0b8c5",children:l},l))]})}function Ih({src:n,stage:e,label:t}){const i=e==="thinkrun";return o.jsxs("svg",{role:"img","aria-label":t,className:"oa-ui oa-hand",viewBox:"0 0 390 844",children:[o.jsx("rect",{x:"80",y:"104",width:"278",height:"72",rx:"16",fill:"#242a33"}),o.jsx("rect",{x:"16",y:"630",width:"358",height:"156",rx:"16",fill:"#23262e"}),o.jsxs(Dl,{src:n,children:[o.jsx("rect",{width:"390",height:"88"}),o.jsx("rect",{x:"12",y:"189",width:"90",height:"33"}),o.jsx("rect",{x:"14",y:"240",width:"26",height:"26"}),i&&o.jsx("circle",{cx:"195",cy:"598",r:"20"}),o.jsx("circle",{cx:"40",cy:"664",r:"11"}),o.jsx("rect",{x:"28",y:"742",width:"113",height:"40"}),o.jsx("rect",{x:"283",y:"742",width:"80",height:"40"}),o.jsx("rect",{x:"135",y:"821",width:"120",height:"10"})]}),o.jsx("text",{x:"94",y:"126",children:"Compare sign-ups over two weeks."}),o.jsx("text",{x:"94",y:"146",children:"Where did conversion drop?"}),o.jsx("text",{x:"94",y:"166",children:"Suggest two things to check."}),o.jsx(Nh,{stage:e}),e==="thinkbad"&&o.jsxs(o.Fragment,{children:[o.jsx("text",{x:"16",y:"547",fill:"#b0b8c5",children:"Analysis failed. No credits used."}),o.jsx("rect",{x:"16",y:"564",width:"80",height:"44",rx:"22",fill:"#303641"}),o.jsx("text",{x:"56",y:"591",textAnchor:"middle",children:"Retry"})]}),e==="thinkend"&&o.jsxs(o.Fragment,{children:[o.jsx("text",{x:"16",y:"578",fontSize:"16",fontWeight:"650",children:"Fewer visitors submitted the form."}),o.jsx("text",{x:"16",y:"602",children:"Both weeks had 5,000 visitors. The drop from"}),o.jsx("text",{x:"16",y:"622",children:"90% to 75% meant 750 fewer submissions."})]}),o.jsx("text",{x:"58",y:"670",children:"Standard chat"}),o.jsx("text",{x:"32",y:"712",fontSize:"16",fill:"#b0b8c5",children:i?"Generating a response…":"Ask a follow-up…"}),i&&o.jsx("text",{x:"146",y:"767",fill:"#82adff",children:"Deep thinking"}),o.jsx("text",{x:"195",y:"808",fontSize:"12",textAnchor:"middle",fill:"#a6afbe",children:"One AI can make mistakes. Check important facts."})]})}const ud="/mimo_portfolio/assets/home-v1-CQLuVbDz.png",dc="/mimo_portfolio/assets/home-v3-BX2JWEkZ.png",Fh=[[505,73,"Write"],[614,83,"Translate"],[736,69,"Photo math"],[840,72,"Q&A"],[952,76,"Edit photo"]],Dh=[["What are the key points in this file?","Read a file and ask follow-up questions"],["Make this sound more natural","Polish the wording without changing the meaning"],["Find information and check the sources","Search the web"],["Find answers in my documents","Try your personal library"]];function Uh(){return o.jsxs("svg",{viewBox:"0 0 1440 1024","aria-hidden":"true",fill:"#142344",fontSize:"14",fontWeight:"500",children:[o.jsx("image",{href:ud,width:"1440",height:"1024"}),o.jsx("rect",{x:"382",y:"397",width:"180",height:"28",fill:"white"}),o.jsx("text",{x:"385",y:"415",fill:"#6a7997",children:"Ask me anything…"}),Fh.map(([n,e,t])=>o.jsxs("g",{children:[o.jsx("rect",{x:n,y:"442",width:e,height:"30",fill:"white"}),o.jsx("text",{x:n+2,y:"463",fontSize:"12",children:t})]},t)),o.jsx("path",{d:"M397 510h145v30H397zM1290 509h85v30h-85z",fill:"white"}),o.jsx("text",{x:"400",y:"530",children:"For you"}),o.jsx("text",{x:"1369",y:"530",textAnchor:"end",children:"Refresh"}),Dh.map(([n,e],t)=>o.jsxs("g",{transform:"translate("+(t%2?937:415)+" "+(t<2?568:672)+")",children:[o.jsx("rect",{width:"430",height:"67",fill:"#f1f3f7"}),o.jsx("text",{x:"2",y:"23",fontSize:"16",fontWeight:"650",children:n}),o.jsx("text",{x:"2",y:"53",children:e})]},n))]})}function uc({en:n,current:e}){const t=e?n?"Free-form chat and task shortcuts":"自由提问与常用任务入口":n?"Persistent input and suggestions":"常驻输入框与推荐卡片",i=e?n?"Summarize files, next to the sphere":"玻璃球右侧的「附件总结」入口":n?"What are the key points in this file?":"「这份资料，有哪些重点？」推荐卡片";return o.jsxs("figure",{className:e?"oa-hd-new":"oa-hd-old",children:[o.jsxs("figcaption",{children:[o.jsx("b",{children:e?"V3":"V1"}),t]}),o.jsx("div",{className:"oa-hd-crop",role:"img","aria-label":i,children:o.jsx("div",{className:"oa-hd-art","aria-hidden":"true",children:n?e?o.jsx(dd,{web:dc}):o.jsx(Uh,{}):o.jsx("img",{src:e?dc:ud,width:"1440",height:"1024",loading:"lazy",decoding:"async",alt:""})})})]})}function kh({en:n}){return o.jsxs("section",{className:"oa-page oa-home-decision","aria-labelledby":"oa-hd-title",children:[o.jsxs("div",{className:"oa-hd-copy",children:[o.jsxs("div",{className:"oa-hd-tag",children:["OneAI",o.jsx("span",{children:"/"}),n?"Homepage redesign":"首页改版"]}),o.jsx("h2",{id:"oa-hd-title",children:n?o.jsxs(o.Fragment,{children:["Task-based",o.jsx("br",{})," navigation"]}):o.jsxs(o.Fragment,{children:["按任务组织",o.jsx("br",{}),"首页入口"]})}),o.jsx("p",{children:n?o.jsx(o.Fragment,{children:"The input box appears on demand. With “Summarize files,” users can select a document without writing a prompt."}):o.jsxs(o.Fragment,{children:["输入框按需展开。用户可通过",o.jsx("span",{className:"oa-hd-action",children:"「附件总结」"}),"直接选取文件，无需编写提示词。"]})}),o.jsx(uc,{en:n,current:!1})]}),o.jsx(uc,{en:n,current:!0})]})}const Oh=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M216.49,168.49a12,12,0,0,1-17,0L128,97,56.49,168.49a12,12,0,0,1-17-17l80-80a12,12,0,0,1,17,0l80,80A12,12,0,0,1,216.49,168.49Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,160H48l80-80Z",opacity:"0.2"}),M.createElement("path",{d:"M213.66,154.34l-80-80a8,8,0,0,0-11.32,0l-80,80A8,8,0,0,0,48,168H208a8,8,0,0,0,5.66-13.66ZM67.31,152,128,91.31,188.69,152Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M215.39,163.06A8,8,0,0,1,208,168H48a8,8,0,0,1-5.66-13.66l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,215.39,163.06Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M212.24,164.24a6,6,0,0,1-8.48,0L128,88.49,52.24,164.24a6,6,0,0,1-8.48-8.48l80-80a6,6,0,0,1,8.48,0l80,80A6,6,0,0,1,212.24,164.24Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M213.66,165.66a8,8,0,0,1-11.32,0L128,91.31,53.66,165.66a8,8,0,0,1-11.32-11.32l80-80a8,8,0,0,1,11.32,0l80,80A8,8,0,0,1,213.66,165.66Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M210.83,162.83a4,4,0,0,1-5.66,0L128,85.66,50.83,162.83a4,4,0,0,1-5.66-5.66l80-80a4,4,0,0,1,5.66,0l80,80A4,4,0,0,1,210.83,162.83Z"}))]]),hd=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:Oh}));hd.displayName="CaretUpIcon";const fd="/mimo_portfolio/assets/room-cherry-JFiKGeKO.png",Bh="/mimo_portfolio/assets/chat-v0-original-DpTcWgeM.png",Pi=[[["普通对话","怎么开始学一门新语言？","先挑一个常用场景，比如点咖啡。今天学会一句点单用语，明天试着加上杯型和口味。"],["Chat","How do I start learning a language?","Pick a familiar situation, like ordering coffee. Learn one phrase today, then add a size and a flavor tomorrow."]],[["文本创作","帮我给准备演示的同事写句感谢。","谢谢你帮我梳理演示思路。尤其是开头的例子，让我一下就知道该怎么讲了。"],["Writing","Help me thank a colleague for preparing my presentation.","Thanks for helping me plan the presentation. Your opening example made it much easier to tell the story."]],[["多语言翻译","把「明天上午十点开会」翻译成英文。","The meeting starts at 10 a.m. tomorrow."],["Translation","Translate “The meeting starts at 10 a.m. tomorrow” into Chinese.","明天上午十点开会。"]],[["拍题答疑","2x + 3 = 11，第二步为什么要除以 2？","两边先减 3，得到 2x = 8。左边是两个 x，所以两边同时除以 2，就得到 x = 4。"],["Photo math","2x + 3 = 11. Why divide by 2 in the next step?","Subtract 3 from both sides to get 2x = 8. Since the left side has two copies of x, divide both sides by 2 to get x = 4."]],[["百科问答","为什么海水看起来是蓝色的？","阳光进入海水后，红光比蓝光更容易被吸收。散射回我们眼中的光里，蓝光占比更高。"],["Q&A","Why does the ocean look blue?","Water absorbs red light more readily than blue light. More of the light scattered back to our eyes is blue."]],[["AI 修图","保留白墙和原木茶几，换上青绿色沙发和樱桃挂画。"],["Photo editing","Keep the white wall and wood table. Add a green sofa and a painting of cherries."]]];function Hh({en:n}){return o.jsxs("div",{className:"oa-cd-legacy",children:[o.jsx("img",{src:Bh,loading:"lazy",draggable:"false",alt:n?"Writing, Translation and Photo math fit on screen. The fourth tool is cut off.":"旧版输入框上方只看得全文本创作、多语言翻译和拍题答疑，第四项只露出一角。"}),n&&o.jsxs("svg",{viewBox:"0 0 331 151","aria-hidden":"true",children:[o.jsx("path",{fill:"#f0f3f8",d:"M41 19h54v26H41zM130 19h67v26h-67zM233 19h59v26h-59z"}),o.jsxs("g",{fill:"#142344",fontSize:"10.3",fontWeight:"600",children:[o.jsx("text",{x:"44",y:"35",children:"Writing"}),o.jsx("text",{x:"132",y:"35",children:"Translate"}),o.jsx("text",{x:"234",y:"35",textLength:"54",lengthAdjust:"spacingAndGlyphs",children:"Photo math"})]}),o.jsx("path",{fill:"#fff",d:"M21 62h114v22H21z"}),o.jsx("text",{x:"23",y:"78",fontSize:"12.5",fill:"#718097",children:"Ask me anything…"})]})]})}function hc({index:n}){return o.jsx("span",{"aria-hidden":"true",className:"oa-cd-icon",style:{"--row":n}})}function zh({en:n}){const[e,t]=M.useState(0),[i,r]=M.useState(!0),s=M.useRef(null),a=M.useRef(null),l=M.useId(),[c,d,u]=Pi[e][+n];function h(m){t(m),r(!1),s.current.focus({preventScroll:!0})}function f(m){var p;if(m.key==="Escape"&&i){m.preventDefault(),m.stopPropagation(),h(e);return}const x=(p=a.current)==null?void 0:p.children,v=x?Array.from(x).indexOf(m.target):-1,g={ArrowDown:v<0?e:(v+1)%Pi.length,ArrowUp:v<0?e:(v+Pi.length-1)%Pi.length,Home:0,End:Pi.length-1}[m.key];g!==void 0&&(m.preventDefault(),r(!0),requestAnimationFrame(()=>{var b;return(b=a.current)==null?void 0:b.children[g].focus({preventScroll:!0})}))}return o.jsxs("figure",{className:"oa-cd-figure",children:[o.jsxs("figcaption",{className:"oa-cd-label",children:["V3　",i?n?"Mode menu":"模式菜单":c]}),o.jsx("div",{className:"oa-cd-stage",onKeyDown:f,children:o.jsxs("div",{className:"oa-cd-demo",children:[i?o.jsx("div",{className:"oa-cd-menu",id:l,ref:a,role:"group","aria-label":n?"Conversation modes":"会话模式",children:Pi.map((m,x)=>o.jsxs("button",{type:"button","aria-pressed":e===x,onClick:()=>h(x),children:[o.jsx(hc,{index:x}),m[+n][0]]},x))}):o.jsxs("div",{className:"oa-cd-example","aria-live":"polite",children:[o.jsx("div",{children:d}),o.jsx("strong",{children:"One AI"}),u||o.jsx("img",{className:"oa-cd-room",src:fd,alt:n?"Edited room with a green sofa and cherry artwork":"修图后的青绿色沙发和樱桃挂画"})]}),o.jsxs("div",{className:"oa-cd-input",children:[o.jsxs("button",{type:"button",ref:s,"aria-expanded":i,"aria-controls":i?l:void 0,onClick:m=>{r(!i),!i&&m.detail===0&&requestAnimationFrame(()=>{var x;return(x=a.current)==null?void 0:x.children[e].focus({preventScroll:!0})})},children:[o.jsx(hc,{index:e}),c,o.jsx(hd,{"aria-hidden":"true"})]}),o.jsx("div",{className:"oa-cd-placeholder",children:n?i?"Ask me anything…":"Ask a follow-up…":i?"问我任何问题…":"继续提问…"}),o.jsx("div",{className:"oa-cd-toolbar","aria-hidden":"true","data-mode":e})]})]})})]})}function Vh({en:n}){return o.jsxs("section",{className:"oa-chat-decision","aria-label":n?"OneAI app composer":"OneAI 会话框设计",children:[o.jsxs("div",{className:"oa-cd-copy",children:[o.jsxs("div",{className:"oa-cd-kicker",children:["OneAI　 /　",n?"Mobile composer":"App 会话输入框"]}),o.jsx("h2",{children:n?o.jsxs(o.Fragment,{children:["Switching",o.jsx("br",{})," chat modes"]}):o.jsxs(o.Fragment,{children:["在输入框内",o.jsx("br",{}),"切换模式"]})}),o.jsx("p",{children:n?"The active mode stays visible. A vertical menu shows all five tools without horizontal scrolling.":o.jsxs(o.Fragment,{children:["输入框保留当前模式。展开菜单后，",o.jsx("br",{}),"五项工具同时可见，无需横向滑动。"]})}),o.jsxs("figure",{className:"oa-cd-old",children:[o.jsx("figcaption",{className:"oa-cd-label",children:n?"Before　Scrollable tabs":"旧版　横向滚动标签"}),o.jsx(Hh,{en:n})]})]}),o.jsx("div",{className:"oa-cd-new",children:o.jsx(zh,{en:n})})]})}const jh="/mimo_portfolio/assets/knowledge-original-ByqL0ZrN.png",Ea="/mimo_portfolio/assets/knowledge-v3-BKpkRIwi.png";function Gh(n){var l,c,d;const e=n.currentTarget.closest(".oa-story"),t=e==null?void 0:e.querySelector(".oa-knowledge");if(!t)return;const i=((l=document.querySelector(".mast"))==null?void 0:l.offsetHeight)||0,r=((d=(c=e.closest(".project"))==null?void 0:c.querySelector(".project-chapters"))==null?void 0:d.offsetHeight)||0,s=t.getBoundingClientRect(),a=i+Math.max(0,(window.innerHeight-i-r-s.height)/2);t.focus({preventScroll:!0}),window.scrollTo({top:window.scrollY+s.top-a,behavior:window.matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}function Wh({en:n}){const e=n?"Original library with a file named Weekend trip.txt":"旧版知识库列表中的周末旅行计划.txt",t=n?"The weekend trip plan with its original text and a button to ask about it":"周末旅行计划的原文预览，下方是针对资料提问入口";return o.jsxs("section",{className:"oa-knowledge-decision","aria-label":n?"Personal library redesign":"个人知识库改版",children:[o.jsxs("div",{children:[o.jsxs("div",{className:"oa-kd-label",children:["OneAI　 /　",n?"Personal library":"个人知识库"]}),o.jsx("h2",{children:n?o.jsxs(o.Fragment,{children:["Questions in",o.jsx("br",{})," file previews"]}):o.jsxs(o.Fragment,{children:["在原文预览中",o.jsx("br",{}),"发起提问"]})}),o.jsx("p",{children:n?"Summaries help users identify the right file. The preview links each question to that file.":o.jsxs(o.Fragment,{children:["文件摘要帮助用户区分相似资料。",o.jsx("br",{}),"提问时，系统自动引用当前文件。"]})}),o.jsxs("figure",{className:"oa-kd-original",children:[o.jsxs("figcaption",{children:[n?"Before":"旧版",o.jsx("span",{className:"oa-kd-wide",children:n?"File list":"文件列表"}),o.jsx("span",{className:"oa-kd-small",children:n?"File names":"文件名称"})]}),o.jsx("div",{className:"oa-kd-cut",children:o.jsx("img",{src:jh,alt:e,width:"780",height:"494",loading:"lazy",decoding:"async"})})]})]}),o.jsxs("figure",{className:"oa-kd-current",children:[o.jsxs("figcaption",{children:["V3",o.jsx("span",{className:"oa-kd-wide",children:n?"Source preview and questions":"原文预览与提问入口"}),o.jsx("span",{className:"oa-kd-small",children:n?"Source preview and questions":"原文预览与提问入口"})]}),o.jsxs("div",{className:"oa-kd-stack",children:[o.jsx("img",{className:"oa-kd-wide",src:Ea,alt:t,width:"794",height:"549",loading:"lazy",decoding:"async"}),o.jsxs("div",{className:"oa-kd-small",children:[o.jsx("div",{className:"oa-kd-cut",children:o.jsx("img",{src:Ea,alt:t,width:"794",height:"549",loading:"lazy",decoding:"async"})}),o.jsx("div",{className:"oa-kd-cut",children:o.jsx("img",{src:Ea,alt:"",width:"794",height:"549",loading:"lazy",decoding:"async"})})]}),o.jsx("button",{type:"button",className:"oa-kd-ask",onClick:Gh,"aria-label":n?"Ask about this file, view the example":"针对资料提问，查看会话示例"})]})]})]})}const Zh=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M216,48V88H40V48a8,8,0,0,1,8-8H208A8,8,0,0,1,216,48Z",opacity:"0.2"}),M.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,48H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,34H182V24a6,6,0,0,0-12,0V34H86V24a6,6,0,0,0-12,0V34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM48,46H74V56a6,6,0,0,0,12,0V46h84V56a6,6,0,0,0,12,0V46h26a2,2,0,0,1,2,2V82H46V48A2,2,0,0,1,48,46ZM208,210H48a2,2,0,0,1-2-2V94H210V208A2,2,0,0,1,208,210Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,36H180V24a4,4,0,0,0-8,0V36H84V24a4,4,0,0,0-8,0V36H48A12,12,0,0,0,36,48V208a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V48A12,12,0,0,0,208,36ZM48,44H76V56a4,4,0,0,0,8,0V44h88V56a4,4,0,0,0,8,0V44h28a4,4,0,0,1,4,4V84H44V48A4,4,0,0,1,48,44ZM208,212H48a4,4,0,0,1-4-4V92H212V208A4,4,0,0,1,208,212Z"}))]]),pd=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:Zh}));pd.displayName="CalendarBlankIcon";const qh=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M93.82,116.64A12,12,0,0,0,100,106.15V40.74A12,12,0,0,0,83,29.83,108.26,108.26,0,0,0,20,128c0,3.37.16,6.76.47,10.1a12,12,0,0,0,17.76,9.38ZM76,62.06v37L44.81,116.36A84.39,84.39,0,0,1,76,62.06ZM128,20a12,12,0,0,0-12,12v89.53L39.18,166.27a12,12,0,0,0-4.3,16.46A108,108,0,1,0,128,20Zm0,192a84.47,84.47,0,0,1-65.57-31.5L134,138.79a12,12,0,0,0,6-10.37V44.85A84,84,0,0,1,128,212Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M96,37.5v72l-62.4,36A96,96,0,0,1,96,37.5Z",opacity:"0.2"}),M.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM232,128A104,104,0,0,1,38.32,180.7a8,8,0,0,1,2.87-11L120,123.83V32a8,8,0,0,1,8-8,104.05,104.05,0,0,1,89.74,51.48c.11.16.21.32.31.49s.2.37.29.55A103.34,103.34,0,0,1,232,128Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M102,109.5v-72a6,6,0,0,0-8-5.66A102,102,0,0,0,27.7,146.59a6,6,0,0,0,8.9,4.11l62.4-36A6,6,0,0,0,102,109.5ZM90,106l-51.66,29.8Q38,131.91,38,128A90.1,90.1,0,0,1,90,46.42Zm38-80a6,6,0,0,0-6,6v93L42.2,171.46a6,6,0,0,0-2.15,8.22A102,102,0,1,0,128,26Zm0,192a90.48,90.48,0,0,1-74.38-39.31L131,133.61a6,6,0,0,0,3-5.19V38.2A90,90,0,0,1,128,218Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M100,109.5v-72a4,4,0,0,0-5.33-3.77,100,100,0,0,0-65,112.5A4,4,0,0,0,35.6,149L98,113A4,4,0,0,0,100,109.5Zm-8-2.31L36.67,139.11A92,92,0,0,1,92,43.34ZM128,28a4,4,0,0,0-4,4v94.12L43.2,173.18a4,4,0,0,0-1.43,5.49A100,100,0,1,0,128,28Zm0,192a92.47,92.47,0,0,1-77.22-42L130,131.88a4,4,0,0,0,2-3.46V36.09A92,92,0,0,1,128,220Z"}))]]),md=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:qh}));md.displayName="ChartPieSliceIcon";const Xh=[[1,1,0,0,0,0,1,2,3,2,1,2,4,3,1,2,2,3,8,10,8,3,2,1],[1,0,0,0,0,1,1,2,4,2,2,3,5,4,2,1,2,4,6,10,7,4,2,1],[0,1,0,1,0,1,2,5,4,1,2,3,5,3,2,1,3,5,8,12,10,5,4,2],[1,0,1,0,1,1,2,4,5,2,1,4,6,4,1,2,4,6,10,14,11,5,3,2],[1,1,0,0,0,1,2,3,2,2,3,4,5,3,2,3,4,3,7,9,8,4,2,2],[0,1,0,0,0,0,0,1,2,3,2,3,6,4,1,2,3,3,8,7,6,2,1,1],[1,0,0,0,0,1,1,2,3,3,3,5,7,4,4,3,2,4,8,9,8,4,3,1]],Ks={light:["#edf2f9","#d8e8fc","#bbdbff","#94d1fc","#64ccf5","#2dcbe6","#03c5d8","#00b1e6","#059ded","#0786f8","#096ffc","#0a5bfa","#084bf5","#083ed4","#072eb0"],dark:["#121519","#242a32","#203b69","#1253b8","#1062f8","#0f83ff","#08a2ff","#0abfff","#08d6f7","#00e5e1","#17eed8","#4bf5dd","#7bffe9","#aafff4","#e2fffd"]},os=n=>n.reduce((e,t)=>e+t,0);function Yh(n){const e=n==="Free",t=Xh.map((f,m)=>f.map((x,v)=>e?Math.floor(x/4):n==="Pro"?x*(6+(v+2*m)%5):x)),i=t.map(os),r=t[0].map((f,m)=>os(t.map(x=>x[m]))),s=os(i),a=Math.max(...t.flat()),l=t.flat().indexOf(a),c=r.slice(0,22).map((f,m)=>os(r.slice(m,m+3))),d=Math.max(...c),u=c.indexOf(d);return{cells:t.flat().map((f,m)=>{const x=Math.floor(m/24),v=m%24,g=f/a,p=f?e||g<.22?1:g>.55?4:2+(x+v)%2:0;return{day:x,hour:v,value:f,task:p,tone:Math.round(g*(Ks.light.length-1))}}),days:i,hours:r,peak:l,high:a,total:s,start:u,used:d,daily:e,toneCount:Ks.light.length}}const{sin:Aa,cos:fc,PI:$h}=Math,Kh=n=>Math.min(1,Math.max(0,n)),pc=n=>{const e=Kh(n);return e*e*(3-2*e)};function Jh(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function Qh(n,e,t,i){const r=t.clientWidth,s=t.clientHeight,a=Math.min(2,Math.max(1.5,devicePixelRatio));n.width=Math.round(n.clientWidth*a),n.height=Math.round(n.clientHeight*a),e.setTransform(a,0,0,a,0,0);const l=t.querySelectorAll("[role=gridcell]"),c=parseFloat(getComputedStyle(t).rowGap),d=(r+c)/24,u=(s+c)/7,h=Jh(5231),f=Math.max(.8,Math.min(1.55,r/486)),m=Math.min(150,Math.max(55,Math.floor(d*u*.38))),x=i.cells.map(({hour:g,day:p,tone:b},_)=>{const y=[];for(let R=0;R<m;R++){const E=(h()-.5)*(d-c),A=(h()-.5)*(u-c),C=h()*$h*2,S=h()**2;y.push({x:E,y:A,dx:S*fc(C)*r*.095,dy:S*Aa(C)*s*.24,speed:.6+h()*.8,size:f*(.54+h()*.88),phase:C})}return{node:l[_],tone:b,dots:y,x:(g+.5)*d-c*.5,y:(p+.5)*u-c*.5,dustTone:Math.round(6+b*(1-6/(i.toneCount-1))),delay:(g+2*h())/25*.54}});let v=!1;return(g,p,b,_)=>{if(!(v&&g===1)){v=g===1,e.clearRect(0,0,r,s);for(const y of x){if(v){y.node.style.removeProperty("--density");continue}const{node:R,dots:E,x:A,y:C,delay:S}=y,w=pc((g-(p?S:.54-S))/.46),B=pc((w-.72)/.28);if(R.style.setProperty("--density",B.toFixed(3)),B===1)continue;const N=1-w,H=A/r,W=C/s,X=N*(1-H*.65),q=r*X*(.125-.25*H),J=-s*(X*(.115-.2*H)+.05*N*Aa(H*10+W*3+b*1.25));e.fillStyle=_[N>.12?y.dustTone:y.tone],e.globalAlpha=(1-B)*(.84-.16*N);for(const I of E){const oe=I.phase+b*I.speed+H*8,me=A+I.x+q*I.speed+N*(I.dx+Aa(oe)*d*.57),ee=C+I.y+J*I.speed+N*(I.dy+fc(oe)*u*.4+(s*.5-C)*.34);e.fillRect(me,ee,I.size,I.size)}}}}}function ef(n,e,t,i){const r=n.getContext("2d");if(!r)return{update(){},destroy(){}};let s,a,l=0,c=0,d=0,u=0,h=!1,f=!1,m=!1,x=null,v=null,g=!1;function p(E){if(l=0,!h||document.hidden||!a)return;const A=c?Math.min(.08,(E-c)/1e3):0;c=E;const C=f&&!m&&x===null;C&&(d+=A,u=(u+A)%14);const S=C?u>4&&u<6.3?55:u>7&&u<10?t.peak:null:null;S!==v&&(v=S,i(S));const w=m||x!==null||!C&&g?1:Math.min(1,u/2.15,(14-u)/2.05);a(w,u<7,d,s),C&&(l=requestAnimationFrame(p))}function b(){cancelAnimationFrame(l),c=0,p(performance.now())}function _(){!h||!e.clientWidth||!e.clientHeight||(a=Qh(n,r,e,t),b())}const y=new ResizeObserver(_);y.observe(e);const R=new IntersectionObserver(([E])=>{h=E.isIntersecting,h?_():(cancelAnimationFrame(l),a=null,u=0,g=!1)});return R.observe(e),{update(E,A,C,S){s=S,(C!==null||x!==null)&&(u=2.3),f=E,m=A,x=C,E&&(g=!0),b()},destroy(){cancelAnimationFrame(l),R.disconnect(),y.disconnect()}}}const gd=[["周一","周二","周三","周四","周五","周六","周日"],["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]],xd=[["无消耗","普通对话","文本翻译","文本创作","对话生图"],["Idle","Chat","Translation","Writing","Images"]],tf=Array.from({length:24},(n,e)=>String(e).padStart(2,"0")),ci=n=>String(n).padStart(2,"0")+":00",di=(n,e)=>n.toLocaleString("en-US")+(e?n===1?" credit":" credits":" 点"),Lo=(n,e)=>Math.round(n*100/e)+"%";function nf(n){return window.addEventListener("palettechange",n),()=>window.removeEventListener("palettechange",n)}function rf(){return document.documentElement.dataset.theme==="dark"?Ks.dark:Ks.light}function sf({cell:n,data:e,en:t}){const{day:i,hour:r,value:s,task:a}=n,l=e.days[i],c=r>=6&&r<18?eh:th;return o.jsxs("div",{className:"oa-heat-tip","aria-hidden":"true","data-left":r>=12,style:{"--column":(r+.5)/24*100+"%","--row":(i+.5)/7*100+"%"},children:[o.jsxs("div",{className:"oa-heat-time",children:[o.jsx(c,{size:"1.2em",weight:"fill"}),gd[+t][i],o.jsx("span",{children:ci(r)})]}),o.jsxs("div",{className:"oa-heat-detail",children:[o.jsxs("div",{children:[o.jsx("strong",{children:s}),t?s===1?"credit":"credits":"点",o.jsx("span",{children:xd[+t][a]})]}),o.jsxs("dl",{children:[o.jsxs("div",{children:[o.jsxs("dt",{children:[o.jsx(pd,{weight:"fill"}),t?"Day total":"当日用量"]}),o.jsx("dd",{children:t?l:di(l,t)})]}),o.jsxs("div",{children:[o.jsxs("dt",{children:[o.jsx(md,{weight:"fill"}),t?"Day share":"当日占比"]}),o.jsx("dd",{children:Lo(s,l)})]})]})]})]})}function af({plan:n,en:e,active:t,quiet:i,children:r}){const[s,,a]=n,l=M.useMemo(()=>Yh(s),[s]),c=M.useSyncExternalStore(nf,rf),{cells:d,peak:u,total:h,used:f,start:m,daily:x}=l,v=gd[+e],g=d[u],p=M.useId(),b=M.useRef(null),_=M.useRef(null),y=M.useRef(null),[R,E]=M.useState(null),[A,C]=M.useState(null),S=R??(t&&!i?A:null),w=d[S??u],B=a.toLocaleString("en-US"),N=h.toLocaleString("en-US");M.useLayoutEffect(()=>{const X=ef(b.current,_.current,l,C);return y.current=X,X.destroy},[l]),M.useLayoutEffect(()=>y.current.update(t,i,R,c),[t,i,R,c]),M.useLayoutEffect(()=>{t||E(null)},[t]);function H(X){if(X.pointerType==="touch"&&!X.buttons&&X.type==="pointermove")return;const q=_.current.getBoundingClientRect(),J=(I,oe)=>Math.min(oe-1,Math.max(0,Math.floor(I*oe)));E(24*J((X.clientY-q.top)/q.height,7)+J((X.clientX-q.left)/q.width,24))}function W(X){const{day:q,hour:J}=w,I=q*24+J,oe={ArrowLeft:I-(J>0?1:0),ArrowRight:I+(J<23?1:0),ArrowUp:I-(q>0?24:0),ArrowDown:I+(q<6?24:0),Home:q*24,End:q*24+23}[X.key];if(X.key==="Escape"){X.stopPropagation(),E(null);return}oe!==void 0&&(X.preventDefault(),X.stopPropagation(),E(oe))}return o.jsxs("div",{className:"oa-heat-panel","data-hot":S!==null,children:[o.jsxs("div",{className:"oa-heat-head",children:[o.jsxs("div",{children:[r,o.jsxs("span",{children:[s," · ",x?e?N+" used · "+B+"/day":"共用 "+N+" 点 · 每天 "+B+" 点":e?o.jsxs(o.Fragment,{children:[N," / ",B,o.jsx("span",{className:"oa-heat-unit",children:" credits"})]}):"已用 "+N+" / "+B+" 点"]})]}),o.jsxs("div",{className:"oa-heat-peak",children:[o.jsx("span",{children:e?"Peak hour":"高峰时段"}),o.jsxs("div",{children:[v[g.day],"  ",ci(g.hour)," ",o.jsx("b",{children:di(g.value,e)})]})]})]}),o.jsxs("div",{className:"oa-heat-plot",children:[o.jsx("div",{className:"oa-heat-days","aria-hidden":"true",children:v.map((X,q)=>o.jsx("span",{"data-lit":S!==null&&w.day===q,children:X},q))}),o.jsxs("div",{className:"oa-heat-body",children:[o.jsx("div",{ref:_,className:"oa-heat-grid",role:"grid","aria-readonly":"true",tabIndex:0,"aria-label":e?"Hourly credit usage":"每小时点数用量","aria-activedescendant":S!==null?p+"-"+S:void 0,onPointerDown:H,onPointerMove:H,onPointerLeave:X=>{X.pointerType!=="touch"&&E(null)},onPointerCancel:()=>E(null),onFocus:X=>{X.target.matches(":focus-visible")&&E(u)},onBlur:()=>E(null),onKeyDown:W,children:v.map((X,q)=>o.jsx("div",{role:"row",children:d.slice(q*24,q*24+24).map(({hour:J,value:I,task:oe,tone:me})=>{const ee=q*24+J;return o.jsx("div",{id:p+"-"+ee,role:"gridcell","aria-selected":S===ee,"data-lit":w.day===q||w.hour===J,"aria-label":[X,ci(J),xd[+e][oe],di(I,e),e?"Day total":"当日用量",di(l.days[q],e)].join(" "),style:{"--heat":c[me]}},ee)})},q))}),o.jsx("canvas",{className:"oa-heat-dust",ref:b,"aria-hidden":"true"}),o.jsx(sf,{cell:w,data:l,en:e})]}),o.jsx("div",{className:"oa-heat-hours","aria-hidden":"true",children:tf.map((X,q)=>o.jsx("span",{"data-lit":S!==null&&w.hour===q,children:q%3===0?X:""},q))})]}),o.jsxs("div",{className:"oa-heat-summary",children:[o.jsx("div",{children:e?ci(m)+" to "+ci(m+3)+" accounted for "+di(f,e)+", "+Lo(f,h)+" of the weekly total.":ci(m)+" 至 "+ci(m+3)+" 共使用 "+di(f,e)+"，占七日用量的 "+Lo(f,h)+"。"}),o.jsxs("div",{className:"oa-heat-scale",children:["0",o.jsx("i",{"aria-hidden":"true",style:{backgroundImage:"linear-gradient(to right,"+c.join(",")+")"}}),di(l.high,e),o.jsx("span",{children:"UTC+8"})]})]})]})}const of=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M108,60A16,16,0,1,1,92,44,16,16,0,0,1,108,60Zm56,16a16,16,0,1,0-16-16A16,16,0,0,0,164,76ZM92,112a16,16,0,1,0,16,16A16,16,0,0,0,92,112Zm72,0a16,16,0,1,0,16,16A16,16,0,0,0,164,112ZM92,180a16,16,0,1,0,16,16A16,16,0,0,0,92,180Zm72,0a16,16,0,1,0,16,16A16,16,0,0,0,164,180Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,32V224a16,16,0,0,1-16,16H64a16,16,0,0,1-16-16V32A16,16,0,0,1,64,16H192A16,16,0,0,1,208,32Z",opacity:"0.2"}),M.createElement("path",{d:"M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M192,16H64A16,16,0,0,0,48,32V224a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V32A16,16,0,0,0,192,16ZM100,200a12,12,0,1,1,12-12A12,12,0,0,1,100,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,80Zm56,120a12,12,0,1,1,12-12A12,12,0,0,1,156,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,80Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M102,60A10,10,0,1,1,92,50,10,10,0,0,1,102,60Zm62,10a10,10,0,1,0-10-10A10,10,0,0,0,164,70ZM92,118a10,10,0,1,0,10,10A10,10,0,0,0,92,118Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,118ZM92,186a10,10,0,1,0,10,10A10,10,0,0,0,92,186Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,186Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M100,60a8,8,0,1,1-8-8A8,8,0,0,1,100,60Zm64,8a8,8,0,1,0-8-8A8,8,0,0,0,164,68ZM92,120a8,8,0,1,0,8,8A8,8,0,0,0,92,120Zm72,0a8,8,0,1,0,8,8A8,8,0,0,0,164,120ZM92,188a8,8,0,1,0,8,8A8,8,0,0,0,92,188Zm72,0a8,8,0,1,0,8,8A8,8,0,0,0,164,188Z"}))]]),vd=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:of}));vd.displayName="DotsSixVerticalIcon";const lf=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M221.66,90.34,192,120,136,64l29.66-29.66a8,8,0,0,1,11.31,0L221.66,79A8,8,0,0,1,221.66,90.34Z",opacity:"0.2"}),M.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M225.9,74.78,181.21,30.09a14,14,0,0,0-19.8,0L38.1,153.41a13.94,13.94,0,0,0-4.1,9.9V208a14,14,0,0,0,14,14H92.69a13.94,13.94,0,0,0,9.9-4.1L225.9,94.58a14,14,0,0,0,0-19.8ZM94.1,209.41a2,2,0,0,1-1.41.59H48a2,2,0,0,1-2-2V163.31a2,2,0,0,1,.59-1.41L136,72.48,183.51,120ZM217.41,86.1,192,111.51,144.49,64,169.9,38.58a2,2,0,0,1,2.83,0l44.68,44.69a2,2,0,0,1,0,2.83Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M224.49,76.2,179.8,31.51a12,12,0,0,0-17,0L133.17,61.17h0L39.52,154.83A11.9,11.9,0,0,0,36,163.31V208a12,12,0,0,0,12,12H92.69a12,12,0,0,0,8.48-3.51L224.48,93.17a12,12,0,0,0,0-17Zm-129,134.63A4,4,0,0,1,92.69,212H48a4,4,0,0,1-4-4V163.31a4,4,0,0,1,1.17-2.83L136,69.65,186.34,120ZM218.83,87.51,192,114.34,141.66,64l26.82-26.83a4,4,0,0,1,5.66,0l44.69,44.68a4,4,0,0,1,0,5.66Z"}))]]),_d=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:lf}));_d.displayName="PencilSimpleIcon";const cf=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M216.49,79.52l-56-56A12,12,0,0,0,152,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V88A12,12,0,0,0,216.49,79.52ZM160,57l23,23H160ZM60,212V44h76V92a12,12,0,0,0,12,12h48V212Zm112-80a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,132Zm0,40a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,172Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,88H152V32Z",opacity:"0.2"}),M.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,176H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm-8-56V44l44,44Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M212.24,83.76l-56-56A6,6,0,0,0,152,26H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V88A6,6,0,0,0,212.24,83.76ZM158,46.48,193.52,82H158ZM200,218H56a2,2,0,0,1-2-2V40a2,2,0,0,1,2-2h90V88a6,6,0,0,0,6,6h50V216A2,2,0,0,1,200,218Zm-34-82a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,136Zm0,32a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,168Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M210.83,85.17l-56-56A4,4,0,0,0,152,28H56A12,12,0,0,0,44,40V216a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V88A4,4,0,0,0,210.83,85.17ZM156,41.65,198.34,84H156ZM200,220H56a4,4,0,0,1-4-4V40a4,4,0,0,1,4-4h92V88a4,4,0,0,0,4,4h52V216A4,4,0,0,1,200,220Zm-36-84a4,4,0,0,1-4,4H96a4,4,0,0,1,0-8h64A4,4,0,0,1,164,136Zm0,32a4,4,0,0,1-4,4H96a4,4,0,0,1,0-8h64A4,4,0,0,1,164,168Z"}))]]),Ir=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:cf}));Ir.displayName="FileTextIcon";const df=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M250.73,210.63l-56-112a12,12,0,0,0-21.46,0l-20.52,41A84.2,84.2,0,0,1,114,126.22,107.48,107.48,0,0,0,139.33,68H160a12,12,0,0,0,0-24H108V32a12,12,0,0,0-24,0V44H32a12,12,0,0,0,0,24h83.13A83.69,83.69,0,0,1,96,110.35,84,84,0,0,1,83.6,91a12,12,0,1,0-21.81,10A107.55,107.55,0,0,0,78,126.24,83.54,83.54,0,0,1,32,140a12,12,0,0,0,0,24,107.47,107.47,0,0,0,64-21.07,108.4,108.4,0,0,0,45.39,19.44l-24.13,48.26a12,12,0,1,0,21.46,10.73L151.41,196h65.17l12.68,25.36a12,12,0,1,0,21.47-10.73ZM163.41,172,184,130.83,204.58,172Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M224,184H144l40-80ZM96,127.56h0A95.78,95.78,0,0,0,128,56H64A95.78,95.78,0,0,0,96,127.56Z",opacity:"0.2"}),M.createElement("path",{d:"M247.15,212.42l-56-112a8,8,0,0,0-14.31,0l-21.71,43.43A88,88,0,0,1,108,126.93,103.65,103.65,0,0,0,135.69,64H160a8,8,0,0,0,0-16H104V32a8,8,0,0,0-16,0V48H32a8,8,0,0,0,0,16h87.63A87.7,87.7,0,0,1,96,116.35a87.74,87.74,0,0,1-19-31,8,8,0,1,0-15.08,5.34A103.63,103.63,0,0,0,84,127a87.55,87.55,0,0,1-52,17,8,8,0,0,0,0,16,103.46,103.46,0,0,0,64-22.08,104.18,104.18,0,0,0,51.44,21.31l-26.6,53.19a8,8,0,0,0,14.31,7.16L148.94,192h70.11l13.79,27.58A8,8,0,0,0,240,224a8,8,0,0,0,7.15-11.58ZM156.94,176,184,121.89,211.05,176Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M160,129.89,175.06,160H144.94l6.36-12.7v0ZM224,48V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM207.16,188.42l-40-80a8,8,0,0,0-14.32,0L139.66,134.8a62.31,62.31,0,0,1-23.61-10A79.61,79.61,0,0,0,135.6,80H152a8,8,0,0,0,0-16H112V56a8,8,0,0,0-16,0v8H56a8,8,0,0,0,0,16h63.48a63.73,63.73,0,0,1-15.3,34.05,65.93,65.93,0,0,1-9-13.61,8,8,0,0,0-14.32,7.12,81.75,81.75,0,0,0,11.4,17.15A63.62,63.62,0,0,1,56,136a8,8,0,0,0,0,16,79.56,79.56,0,0,0,48.11-16.13,78.33,78.33,0,0,0,28.18,13.66l-19.45,38.89a8,8,0,0,0,14.32,7.16L136.94,176h46.12l9.78,19.58a8,8,0,1,0,14.32-7.16Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M245.37,213.32l-56-112a6,6,0,0,0-10.74,0l-22.3,44.6A90,90,0,0,1,105,127.19,101.73,101.73,0,0,0,133.82,62H160a6,6,0,0,0,0-12H102V32a6,6,0,0,0-12,0V50H32a6,6,0,0,0,0,12h89.79A89.71,89.71,0,0,1,96,119.23,89.81,89.81,0,0,1,75.11,86,6,6,0,1,0,63.8,90,101.66,101.66,0,0,0,87,127.2,89.56,89.56,0,0,1,32,146a6,6,0,0,0,0,12,101.55,101.55,0,0,0,64-22.63,102.11,102.11,0,0,0,54.53,22.17l-27.89,55.78a6,6,0,0,0,10.74,5.36L147.71,190h72.58l14.34,28.68A6,6,0,0,0,240,222a5.87,5.87,0,0,0,2.68-.64A6,6,0,0,0,245.37,213.32ZM153.71,178,184,117.42,214.29,178Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M247.15,212.42l-56-112a8,8,0,0,0-14.31,0l-21.71,43.43A88,88,0,0,1,108,126.93,103.65,103.65,0,0,0,135.69,64H160a8,8,0,0,0,0-16H104V32a8,8,0,0,0-16,0V48H32a8,8,0,0,0,0,16h87.63A87.76,87.76,0,0,1,96,116.35a87.74,87.74,0,0,1-19-31,8,8,0,1,0-15.08,5.34A103.63,103.63,0,0,0,84,127a87.55,87.55,0,0,1-52,17,8,8,0,0,0,0,16,103.46,103.46,0,0,0,64-22.08,104.18,104.18,0,0,0,51.44,21.31l-26.6,53.19a8,8,0,0,0,14.31,7.16L148.94,192h70.11l13.79,27.58A8,8,0,0,0,240,224a8,8,0,0,0,7.15-11.58ZM156.94,176,184,121.89,211.05,176Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M243.58,214.21l-56-112a4,4,0,0,0-7.16,0L157.55,148A92.05,92.05,0,0,1,102,127.36,99.68,99.68,0,0,0,131.91,60H160a4,4,0,0,0,0-8H100V32a4,4,0,0,0-8,0V52H32a4,4,0,0,0,0,8h91.91A91.8,91.8,0,0,1,96,122.05,92,92,0,0,1,73.23,86.67a4,4,0,1,0-7.54,2.66,99.59,99.59,0,0,0,24.3,38A91.59,91.59,0,0,1,32,148a4,4,0,0,0,0,8,99.54,99.54,0,0,0,64-23.21,100.09,100.09,0,0,0,57.66,23l-29.22,58.43a4,4,0,1,0,7.16,3.58L146.47,188h75.06l14.89,29.79A4,4,0,0,0,240,220a4.12,4.12,0,0,0,1.79-.42A4,4,0,0,0,243.58,214.21ZM150.47,180,184,112.94,217.53,180Z"}))]]),yd=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:df}));yd.displayName="TranslateIcon";const uf=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M200,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V40A20,20,0,0,0,200,20Zm-4,192H60V44H196ZM80,76A12,12,0,0,1,92,64h72a12,12,0,0,1,0,24H92A12,12,0,0,1,80,76Zm40,52a16,16,0,1,1-16-16A16,16,0,0,1,120,128Zm48,0a16,16,0,1,1-16-16A16,16,0,0,1,168,128Zm-48,48a16,16,0,1,1-16-16A16,16,0,0,1,120,176Zm48,0a16,16,0,1,1-16-16A16,16,0,0,1,168,176Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M176,64v48H80V64Z",opacity:"0.2"}),M.createElement("path",{d:"M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM88,200a12,12,0,1,1,12-12A12,12,0,0,1,88,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,88,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,128,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,128,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,168,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,168,160Zm16-56a8,8,0,0,1-8,8H80a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8h96a8,8,0,0,1,8,8Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M176,58H80a6,6,0,0,0-6,6v48a6,6,0,0,0,6,6h96a6,6,0,0,0,6-6V64A6,6,0,0,0,176,58Zm-6,48H86V70h84Zm30-80H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V40A14,14,0,0,0,200,26Zm2,190a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V40a2,2,0,0,1,2-2H200a2,2,0,0,1,2,2ZM98,148a10,10,0,1,1-10-10A10,10,0,0,1,98,148Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,138,148Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,178,148ZM98,188a10,10,0,1,1-10-10A10,10,0,0,1,98,188Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,138,188Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,178,188Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M176,60H80a4,4,0,0,0-4,4v48a4,4,0,0,0,4,4h96a4,4,0,0,0,4-4V64A4,4,0,0,0,176,60Zm-4,48H84V68h88Zm28-80H56A12,12,0,0,0,44,40V216a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V40A12,12,0,0,0,200,28Zm4,188a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V40a4,4,0,0,1,4-4H200a4,4,0,0,1,4,4ZM96,148a8,8,0,1,1-8-8A8,8,0,0,1,96,148Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,136,148Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,176,148ZM96,188a8,8,0,1,1-8-8A8,8,0,0,1,96,188Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,136,188Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,176,188Z"}))]]),Md=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:uf}));Md.displayName="CalculatorIcon";const hf=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M232,44H160a43.86,43.86,0,0,0-32,13.85A43.86,43.86,0,0,0,96,44H24A12,12,0,0,0,12,56V200a12,12,0,0,0,12,12H96a20,20,0,0,1,20,20,12,12,0,0,0,24,0,20,20,0,0,1,20-20h72a12,12,0,0,0,12-12V56A12,12,0,0,0,232,44ZM96,188H36V68H96a20,20,0,0,1,20,20V192.81A43.79,43.79,0,0,0,96,188Zm124,0H160a43.71,43.71,0,0,0-20,4.83V88a20,20,0,0,1,20-20h60Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M232,56V200H160a32,32,0,0,0-32,32,32,32,0,0,0-32-32H24V56H96a32,32,0,0,1,32,32,32,32,0,0,1,32-32Z",opacity:"0.2"}),M.createElement("path",{d:"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M232,50H160a38,38,0,0,0-32,17.55A38,38,0,0,0,96,50H24a6,6,0,0,0-6,6V200a6,6,0,0,0,6,6H96a26,26,0,0,1,26,26,6,6,0,0,0,12,0,26,26,0,0,1,26-26h72a6,6,0,0,0,6-6V56A6,6,0,0,0,232,50ZM96,194H30V62H96a26,26,0,0,1,26,26V204.31A37.86,37.86,0,0,0,96,194Zm130,0H160a37.87,37.87,0,0,0-26,10.32V88a26,26,0,0,1,26-26h66Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M232,52H160a36,36,0,0,0-32,19.54A36,36,0,0,0,96,52H24a4,4,0,0,0-4,4V200a4,4,0,0,0,4,4H96a28,28,0,0,1,28,28,4,4,0,0,0,8,0,28,28,0,0,1,28-28h72a4,4,0,0,0,4-4V56A4,4,0,0,0,232,52ZM96,196H28V60H96a28,28,0,0,1,28,28V209.4A35.93,35.93,0,0,0,96,196Zm132,0H160a35.94,35.94,0,0,0-28,13.41V88a28,28,0,0,1,28-28h68Z"}))]]),bd=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:hf}));bd.displayName="BookOpenIcon";const ff=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,28H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28Zm-4,24v63.72L186.14,97.86a20,20,0,0,0-28.28,0L52,203.72V52ZM85.66,204,172,117.66l32,32V204ZM76,96a20,20,0,1,1,20,20A20,20,0,0,1,76,96Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,40H48a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8h8.69L166.34,106.34a8,8,0,0,1,11.32,0L216,144.69V48A8,8,0,0,0,208,40ZM96,112a16,16,0,1,1,16-16A16,16,0,0,1,96,112Z",opacity:"0.2"}),M.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM208,208H76l96-96,36,36v60ZM96,120A24,24,0,1,0,72,96,24,24,0,0,0,96,120Zm0-32a8,8,0,1,1-8,8A8,8,0,0,1,96,88Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM80,96a16,16,0,1,1,16,16A16,16,0,0,1,80,96Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM46,208V48a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2v82.2l-28.1-28.1a14,14,0,0,0-19.8,0L54.2,210H48A2,2,0,0,1,46,208Zm162,2H71.17l99.41-99.41a2,2,0,0,1,2.83,0L210,147.17V208A2,2,0,0,1,208,210ZM96,118A22,22,0,1,0,74,96,22,22,0,0,0,96,118Zm0-32A10,10,0,1,1,86,96,10,10,0,0,1,96,86Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM208,208H76l96-96,36,36v60ZM96,120A24,24,0,1,0,72,96,24,24,0,0,0,96,120Zm0-32a8,8,0,1,1-8,8A8,8,0,0,1,96,88Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,36H48A12,12,0,0,0,36,48V208a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V48A12,12,0,0,0,208,36ZM44,208V48a4,4,0,0,1,4-4H208a4,4,0,0,1,4,4v87l-31.51-31.52a12,12,0,0,0-17,0L55,212H48A4,4,0,0,1,44,208Zm164,4H66.34L169.17,109.17a4,4,0,0,1,5.66,0L212,146.34V208A4,4,0,0,1,208,212ZM96,116A20,20,0,1,0,76,96,20,20,0,0,0,96,116Zm0-32A12,12,0,1,1,84,96,12,12,0,0,1,96,84Z"}))]]),Sd=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:ff}));Sd.displayName="ImageSquareIcon";const Ul="/mimo_portfolio/assets/oneai-i4bBvFH1.svg",pf="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20168%20216'%20width='336'%20height='432'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%236aafe0'/%3e%3cstop%20offset='.32'%20stop-color='%23d8e7e9'/%3e%3cstop%20offset='.65'%20stop-color='%23fff4d9'/%3e%3cstop%20offset='1'%20stop-color='%23ffdfbd'/%3e%3c/linearGradient%3e%3clinearGradient%20id='lake'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%235eb9db'/%3e%3cstop%20offset='.68'%20stop-color='%231147b4'/%3e%3cstop%20offset='1'%20stop-color='%23062d83'/%3e%3c/linearGradient%3e%3cpattern%20id='print'%20width='2.2'%20height='3.4'%20patternUnits='userSpaceOnUse'%3e%3cpath%20stroke='%23051e74'%20stroke-width='.55'%20d='M0%20.4h3'/%3e%3c/pattern%3e%3c/defs%3e%3cpath%20fill='url(%23sky)'%20d='M0%200h168v165H0z'/%3e%3ccircle%20cx='115'%20cy='62'%20r='35.5'%20fill='%23fb442d'/%3e%3cg%20fill='%23fff7e5'%3e%3cpath%20d='M-2%2060h28l-13%202h27l-4%201H-2zM168%2070h-38l9%201h-17l46%202zM169%2080h-48l18%202h-24l54%202z'/%3e%3cpath%20d='M31%2026h50l-25%201.4H18zm133-8h-26l31-2zM0%2092l32-1-6%202h15l-41%202z'/%3e%3c/g%3e%3cpath%20fill='%23698fce'%20d='M0%20122l46-19%2025%207%2034-2%2013-4%205%201%2022-7%209%202%2017-5v69H0z'/%3e%3cpath%20fill='%23083498'%20d='M-3%20110C14%20104%2035%2087%2051%2069l6%201%204-2%206%201%206-1c21%2023%2041%2040%2065%2050l34%2014v23H-3z'/%3e%3cpath%20fill='%231262d5'%20d='M57%2074L11%20123l19-10L0%20140l59-17-10%2011%2019-3%201-32%2010%2016-3-27%2023%2024%2027%2012-19-13%2020%207L68%2072z'/%3e%3cpath%20fill='%23fffbe9'%20d='M-1%20111C18%20101%2034%2087%2051%2069l6%201%204-2%206%201%206-1q22%2027%2052%2045l-20-9%207%207-23-16%202%205-12-11%205%2011-14-17%204%2015-5-7-4%2015-1-22-9%2010%203-9-15%2020%203-10-17%2014%207-10-23%2014%208-10z'/%3e%3cpath%20fill='%238dc6e7'%20d='M60%2071l-8%2014%209-9-2%205%207-7%207%208-3-9%2010%208-7-11-9%201zM2%20118l26-16-10%2011zm90-22%2021%2011-12-4z'/%3e%3cg%20fill='none'%20stroke='%238bbfed'%20stroke-width='1.1'%3e%3cpath%20d='M59%2091l-26%2034m22-23-4%209-13%2012m30-21%205%2022m8-28%208%2016-5-5%208%2014m3-14%2021%2014m-82-18L8%20123'/%3e%3c/g%3e%3cpath%20fill='%23132467'%20d='M0%20132l14-4%2016%201%2015-5%2018%204%2010-4%2019%201%206-4%2021%209%2019-4%2031-15v46H0z'/%3e%3cpath%20fill='%23337fd5'%20d='M0%20121l24%208%2011-1%2013%205%2024%203%2018-2%2011-4%2010%202%2024-5%206%202%2027-8v34H0z'/%3e%3cpath%20fill='%23071f5e'%20d='M0%20131l7%202%202-5%202%206%204-2%2014%204%202-3%202%204%207%201%202-3%202%204%2028%204%2027-1%2013-4%208%201%208-4%2010%201%203-5%202%202%208-4%202-7%202%205%207-1%202-7%204%202v32H0z'/%3e%3cpath%20d='M0%20147h168v69H0z'%20fill='url(%23lake)'/%3e%3cg%20fill='%23fff8dd'%3e%3cpath%20d='M-2%20148h169l-35%201-85%20.7zm6%204%2076-1-10%202zm143%200%2023-1v2zM0%20157l38-1-13%202zm43%200%2049-1%2013%201zm41%207%2050-1-19%202zm-73%202%2057-2-17%202zm9%2010%2044-3-7%202zm-21%205%2033-2-17%202zm56%201%2033-1-13%201zm55-6%2056-2-11%202zm-31%2011%2054-2-29%202zm-77%203%2032-1-16%202z'/%3e%3cpath%20d='M0%20154l11%201H0zm35%207%2025-2%206%202zm49%2010%208-1%2037-1-7%202zm55-6%2028-2v1zm-14%2015%2019-2%2015%201zm-88%201%2010-2h12zm-33-9%2021-2H5z'/%3e%3c/g%3e%3cpath%20d='M0%200h168v216H0z'%20fill='url(%23print)'%20opacity='.22'/%3e%3cpath%20fill='%23fffbe2'%20d='M116%20161l-18-1q13-10%2018-28zm2-15%207%2015-7-1z'/%3e%3cpath%20fill='%230c214d'%20d='M117%20129h1v34h-1zm-23%2033%2040-1-8%205h-24z'/%3e%3cpath%20fill='%23fa6139'%20d='M118%20130l10%203-10%201z'/%3e%3cpath%20stroke='%23d7ecf8'%20d='M96%20167h42m-34%205h22m-21%206h9'/%3e%3cpath%20fill='%23071e62'%20d='M10%2043q10-2%2016%204%203-8%2011-10-7%205-10%2014-5-6-17-8zm22-11q7-1%2012%203%204-5%209-6-7%204-9%209-6-5-12-6z'/%3e%3cpath%20fill='none'%20stroke='%23fff6dd'%20stroke-width='1.1'%20d='M105%20199q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200'/%3e%3c/svg%3e",mf="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20168%20216'%20width='336'%20height='432'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%2394cae7'/%3e%3cstop%20offset='.46'%20stop-color='%23fff5df'/%3e%3cstop%20offset='1'%20stop-color='%23ffd5a9'/%3e%3c/linearGradient%3e%3clinearGradient%20id='sea'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%232b93de'/%3e%3cstop%20offset='.55'%20stop-color='%231147b4'/%3e%3cstop%20offset='1'%20stop-color='%23062d83'/%3e%3c/linearGradient%3e%3cpattern%20id='lines'%20width='3'%20height='3.4'%20patternUnits='userSpaceOnUse'%3e%3cpath%20stroke='%23062669'%20stroke-width='.55'%20d='M0%20.4h3'/%3e%3c/pattern%3e%3cpath%20id='swell'%20d='M-8%20151q34-17%2091-1t98-5'/%3e%3c/defs%3e%3cpath%20fill='url(%23sky)'%20d='M0%200h168v171H0z'/%3e%3ccircle%20cx='90'%20cy='88'%20r='54'%20fill='%23fc492e'/%3e%3cpath%20d='M-4%2043h20l-7%202h24l-4%201H-4zm168-18h-64l19-2h51zm4%208h-50l19%202h35zm1%2021h-31l36-2zM0%2086h64L0%2089zm0%2013h39l-9%201h29l-59%202zm168%2018h-47l47%202z'%20fill='%23fff9e9'/%3e%3cpath%20d='M0%200h168v166H0z'%20fill='url(%23lines)'%20opacity='.19'/%3e%3cpath%20fill='%237eafdc'%20d='M0%20134c51%207%20100%2020%20168-2v58H0z'/%3e%3cpath%20fill='%23fff9e9'%20d='M0%20140c54-21%20118%2032%20168-10v56H0z'/%3e%3cpath%20fill='url(%23sea)'%20d='M0%20143q34-14%2090%203t80-12v82H0z'/%3e%3cg%20fill='none'%20stroke='%23fff5dc'%20stroke-width='1.45'%3e%3cuse%20href='%23swell'/%3e%3cuse%20href='%23swell'%20y='6'/%3e%3cuse%20href='%23swell'%20y='12'/%3e%3cuse%20href='%23swell'%20y='18'/%3e%3cuse%20href='%23swell'%20y='24'/%3e%3cuse%20href='%23swell'%20y='30'/%3e%3c/g%3e%3cpath%20fill='%2306287e'%20d='M0%20176c46-4%20118%2026%20168-20v39H0z'/%3e%3cpath%20stroke='%235bb8ef'%20d='M0%20178q119%2024%20170-16M31%20186q94%2010%20145-18'%20fill='none'/%3e%3c!--%20The%20two%20points%20of%20the%20tail,%20the%20far%20wing,%20then%20the%20white%20breast.%20--%3e%3cpath%20fill='%230a2157'%20d='M90%2093c36-3%2043%2022%2062%2059-16-7-26-18-33-25l3%207-13-11%203%207-14-12%202%206-22-12z'/%3e%3cpath%20fill='%231961c3'%20d='M94%20102q37%2013%2053%2044l-22-23%202%206z'/%3e%3cpath%20fill='%23061c58'%20d='M100%2079c10-2%2011-17%2027-15q9%201%2013%207l15%201-14%206c-8%2023-48%2034-76%2037q-25%2020-45%2043l19-38-31%207q28-11%2052-26z'/%3e%3cpath%20fill='%231958bc'%20d='M8%20127l52-26%2029-4q-45%2019-81%2030zm32%201%2035-20-23%205-15%2013z'/%3e%3cpath%20fill='%23fffaeb'%20d='M63%20113q37-11%2052-32l23-7c-11%2029-56%2037-75%2039z'/%3e%3cpath%20fill='%23fd5130'%20d='M126%2081q6-5%2015-6-1%206-9%2013z'/%3e%3cpath%20fill='%23fff2cf'%20d='M126%2068l9%202-6%203z'/%3e%3ccircle%20cx='130'%20cy='70.5'%20r='1.25'%20fill='%23141d2b'/%3e%3cpath%20fill='%23061d56'%20d='M108%2088C88%2041%2054%2025%206%2014q15%2014%2039%2024L26%2034l26%2014-17-3Q47%2055%2064%2060L48%2058l20%2011-13-1%2015%209-10-1%209%209-7-1%209%209-6-1%207%208-2%206q24-2%2038-18z'/%3e%3cpath%20fill='%23185abb'%20d='M20%2020C69%2033%2099%2067%20104%2085L93%2092%2070%2063l14%207-26-23%2017%208Q58%2036%2020%2020z'/%3e%3cpath%20fill='none'%20stroke='%2385bdec'%20stroke-width='1.45'%20d='M23%2022q55%2019%2074%2056M41%2039l29%2015M50%2052l20%209m-11%204%2017%208m-11%204%2015%207m-10%202%2011%205M123%20112l16%2021'/%3e%3cpath%20fill='%23fffae2'%20d='M62%20105l-8%206%205-1%208-6zm-9%205-9%205%203%201%2010-6z'/%3e%3cpath%20fill='none'%20stroke='%23fff6dd'%20stroke-width='1.1'%20d='M105%20199q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200'/%3e%3c/svg%3e",gf="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20208%20116'%20width='416'%20height='232'%20color='%23132f62'%3e%3cdefs%3e%3cpath%20id='tide'%20d='M109%2037c17%200%2021-11%2039-11%2019%200%2023%2011%2040%2011%207%200%2013-2%2018-5'/%3e%3cpattern%20id='dry'%20width='29'%20height='37'%20patternUnits='userSpaceOnUse'%3e%3cpath%20fill='white'%20d='M0%200h29v37H0z'/%3e%3cpath%20stroke='black'%20stroke-width='1.25'%20d='M5%201v2m4%203h2m9-3h1m3%2017h3m-9%203h1m-7%209l-2-1M7%2017h1m12-5h2m0%2022h2M1%2025h2'/%3e%3c/pattern%3e%3cmask%20id='ink'%3e%3crect%20width='100%25'%20height='100%25'%20fill='url(%23dry)'/%3e%3c/mask%3e%3c/defs%3e%3cg%20mask='url(%23ink)'%3e%3cg%20stroke='currentColor'%20fill='none'%3e%3ccircle%20cx='58'%20cy='58'%20r='54'%20stroke-width='3'%20stroke-dasharray='120%201%2049%202%208%201%2075%201%205%202%2060'/%3e%3ccircle%20cx='58'%20cy='58'%20r='49.8'%20stroke-width='1.15'/%3e%3ccircle%20cx='58'%20cy='58'%20r='30.2'%20stroke-width='1.85'%20stroke-dasharray='64%201%2091%202%206%201%2070'/%3e%3cg%20stroke-width='2.4'%20stroke-linecap='round'%3e%3cuse%20href='%23tide'/%3e%3cuse%20href='%23tide'%20x='3'%20y='10'/%3e%3cuse%20href='%23tide'%20x='3'%20y='20'/%3e%3cuse%20href='%23tide'%20x='2'%20y='30'/%3e%3cuse%20href='%23tide'%20y='40'/%3e%3c/g%3e%3cpath%20stroke-width='3.4'%20stroke-linejoin='round'%20d='M38%2045.5h40v25H38zM38%2046l20%2015%2020-15m-27%2010L38%2070m27-14%2013%2014'/%3e%3c/g%3e%3cg%20fill='currentColor'%3e%3ccircle%20cx='18'%20cy='58'%20r='3.2'/%3e%3ccircle%20cx='98'%20cy='58'%20r='3.2'/%3e%3c!--%20Radial%20lettering%20stays%20identical%20in%20the%20offline%20edition.%20--%3e%3cg%20transform='translate(58%2058)'%20fill='none'%20stroke='currentColor'%20stroke-width='2.65'%20stroke-linecap='square'%3e%3cellipse%20transform='rotate(-44)'%20cy='-40'%20rx='4.7'%20ry='5.9'/%3e%3cpath%20transform='rotate(-22)'%20d='M-4-35v-10h.4L4-35v-10'/%3e%3cpath%20d='M3-45h-7v10h7m-6-5h5'/%3e%3cpath%20transform='rotate(25)'%20d='M-4.5-35l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(42)'%20d='M0-45v10'/%3e%3cpath%20transform='rotate(58)'%20d='M-4.5%2045l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(43)'%20d='M0%2035v10'/%3e%3cpath%20transform='rotate(28)'%20d='M-4%2045V35h5a3%203%200%200%201%200%206h-5m5%200%203%204'/%3e%3cpath%20transform='rotate(-2)'%20d='M-5%2045V35l5%207%205-7v10'/%3e%3cpath%20transform='rotate(-24)'%20d='M-4.5%2045l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(-39)'%20d='M0%2035v10'/%3e%3cpath%20transform='rotate(-54)'%20d='M-3%2035v10h6'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e",xf=Object.assign({"./oneai/story/ahome.webp":oh,"./oneai/story/clock.webp":lh,"./oneai/story/home.webp":ch,"./oneai/story/library-generated.webp":dh,"./oneai/story/listening-study.webp":uh,"./oneai/story/room-original.webp":hh,"./oneai/story/thinkbad.webp":fh,"./oneai/story/thinkend.webp":ph,"./oneai/story/thinkrun.webp":mh,"./oneai/story/traveltype.webp":gh}),ua=Qe.createContext(!1),wd=[["OneAI","OneAI"],["对话首页","Starting a chat"],["意图澄清","Clarifying intent"],["深度思考","Deep thinking"],["功能选择","Choosing a tool"],["语音输入","Voice input"],["附件问答","Attachments"],["写作与翻译","Writing & translation"],["编辑与重新生成","Editing & retrying"],["对话生图","Image generation"],["AI 修图","Photo editing"],["拍题答疑与联网问答","Solving & research"],["个人知识库","Personal library"],["历史对话","Chat history"],["会员订阅","Membership"],["七日用量","7-day usage"],["佣金钱包","Commission wallet"],["OneAI","OneAI"]],tr=n=>xf["./oneai/story/"+n+".webp"];function Ei({asset:n,alt:e="",className:t=""}){const i=M.useContext(ua);return o.jsx("img",{className:t,src:tr(n),alt:Array.isArray(e)?e[+i]:e,loading:"lazy",decoding:"async",draggable:"false"})}const kl=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function ha(n){const e=Qe.useRef(null);function t(r){const s=e.current;if(!s||r.pointerId!==s.id)return;const a=r.clientX-s.x,l=r.clientY-s.y;if(!s.horizontal&&Math.abs(a)>6&&Math.abs(a)>Math.abs(l)*1.25&&(s.horizontal=!0,r.currentTarget.setPointerCapture(s.id),r.currentTarget.dataset.dragging="true"),!s.horizontal)return;s.dx=a;const c=Math.max(-1,Math.min(1,a/s.width));r.currentTarget.style.setProperty("--pull",c)}function i(r){const s=e.current;if(!s||r.pointerId!==s.id)return;const a=r.currentTarget;e.current=null,r.type==="pointerup"&&s.horizontal&&Math.abs(s.dx)>Math.min(44,s.width*.16)&&n(s.dx<0?1:-1),delete a.dataset.dragging,a.style.removeProperty("--pull")}return{onPointerDown(r){!r.isPrimary||r.button!==0||r.target.closest("button")||(e.current={x:r.clientX,y:r.clientY,id:r.pointerId,width:r.currentTarget.clientWidth,dx:0})},onPointerMove:t,onPointerUp:i,onPointerCancel:i,onLostPointerCapture(r){r.target===r.currentTarget&&i(r)},onPointerLeave(r){var s;(s=e.current)!=null&&s.horizontal||i(r)},onKeyDown(r){r.key!=="ArrowRight"&&r.key!=="ArrowLeft"||(r.preventDefault(),n(r.key==="ArrowLeft"?-1:1))}}}const Un=Qe.createContext({chapter:0,quiet:!1});function vf(n){const[e,t]=M.useState(()=>({chapter:0,quiet:kl(),dialVisible:!1}));return Qe.useLayoutEffect(()=>_h(n.current,(i,r,s)=>{t(a=>a.chapter===i&&a.quiet===r&&a.dialVisible===s?a:{chapter:i,quiet:r,dialVisible:s})}),[n]),e}function es(n,e,t=0){const{chapter:i,quiet:r}=M.useContext(Un),[s,a]=M.useState(0),[l,c]=M.useState(null),d=i===n&&l===null&&!r,u=e.length,h=e[s];return Qe.useEffect(()=>{if(!d||!h)return;const f=setTimeout(()=>a(m=>(m+1)%u),h);return()=>clearTimeout(f)},[d,h,u,s]),[l??(r?t:s),c,d,r]}function Ol({text:n,playing:e=!0,ms:t,caret:i=!0}){const[r,s]=M.useState(0),{quiet:a}=M.useContext(Un);return Qe.useEffect(()=>{if(!e&&r===0||a||r>=n.length)return;const l=setTimeout(()=>s(c=>c+1),t);return()=>clearTimeout(l)},[r,n,t,e,a]),o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"oa-sr",children:n}),o.jsx("span",{"aria-hidden":"true",className:i?"oa-typed":"",children:a?n:n.slice(0,r)})]})}function St({n,name:e,children:t,...i}){const r=M.useContext(ua);return o.jsx("section",{className:"oa-page oa-"+e,"data-chapter":n,tabIndex:-1,"aria-label":wd[n-1][+r],...i,children:t})}function Nn({n}){const e=M.useContext(ua);return o.jsx("h2",{className:"oa-title",children:wd[n-1][+e]})}function _f({en:n}){return o.jsx("section",{className:"case-intro oa-intro","data-chapter":"1",children:o.jsxs("div",{className:"oa-lede",children:[o.jsx("h1",{tabIndex:-1,"aria-label":"OneAI",children:o.jsx("img",{src:Ul,alt:"One AI",className:"oa-mark"})}),o.jsxs("div",{className:"oa-credit",children:[Ll.product[+n],o.jsx("span",{children:n?"AI product & design system":"AI 产品与设计系统"}),o.jsx("span",{children:"Web   /   H5   /   App"})]})]})})}function yf({en:n}){return o.jsx(St,{n:2,name:"home",children:o.jsx("div",{className:"oa-home-pair",children:n?o.jsx(Rh,{web:tr("home"),phone:tr("ahome")}):o.jsxs("picture",{children:[o.jsx("source",{media:"(max-width: 740px)",srcSet:tr("ahome")}),o.jsx(Ei,{className:"oa-web",asset:"home",alt:"One AI 对话首页"})]})})})}const mc=[[3,9,3],[5,20,5],[10,40,10]],Br=[15,30,60],Ca=[["复习","Review","回顾昨天的内容","Review yesterday’s work"],["练习","Practice","完成一个练习","Complete an exercise"],["总结","Recap","记录今天的难点","Note what was difficult"]],Wr=n=>(n%3+3)%3;function Mf({en:n,position:e,change:t}){const i=Qe.useRef(null),[r,s]=M.useState(null),a=Wr(e);function l(u){if(!u.isPrimary||u.button!==0)return;const h=u.currentTarget.getBoundingClientRect();i.current={x:u.clientX,id:u.pointerId,w:h.width,left:u.clientX-h.left<h.width*.29},u.currentTarget.setPointerCapture(u.pointerId),s(0)}function c(u){const h=i.current;(h==null?void 0:h.id)===u.pointerId&&s(Math.max(-1,Math.min(1,(h.x-u.clientX)/(.38*h.w))))}function d(u){const h=i.current;if((h==null?void 0:h.id)!==u.pointerId||(i.current=null,s(null),u.type!=="pointerup"))return;const f=h.x-u.clientX;Math.abs(f)>h.w*.085?t(Math.sign(f)):Math.abs(f)<7&&t(h.left?-1:1)}return o.jsx("div",{className:"oa-daily",role:"slider",tabIndex:0,"aria-label":n?"Minutes per day":"每天学习时长","aria-valuemin":15,"aria-valuemax":60,"aria-valuenow":Br[a],"aria-valuetext":Br[a]+(n?" min":" 分钟"),"data-dragging":r!==null,onPointerDown:l,onPointerMove:c,onPointerUp:d,onLostPointerCapture:d,onPointerCancel:d,onKeyDown:u=>{const h={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,Home:-a,End:2-a," ":1,Enter:1}[u.key];h!==void 0&&(u.preventDefault(),h&&t(h))},children:[-2,-1,0,1,2].map(u=>{const h=u-(r||0),f=Math.min(1,Math.abs(h));return o.jsx("span",{"aria-hidden":"true",style:{transform:"translateX("+h*38+"%) scale("+(1-.64*f)+")",opacity:Math.max(0,1-.66*Math.abs(h))},children:Br[Wr(e+u)]},e+u)})})}function bf(n,e,t){const{quiet:i,dialVisible:r}=M.useContext(Un),s=Qe.useRef(e),a=Qe.useRef(0);Qe.useLayoutEffect(()=>{const l=n.current;function c(v){a.current=v,l.style.setProperty("--oa-sweep",v.toFixed(5))}if(t||i){c(1);return}const d=r&&e!==s.current?0:a.current,u=r?1:0;if(s.current=e,c(d),d===u)return;const h=(u?1120:650)*Math.sqrt(Math.abs(u-d)),f=performance.now();let m;function x(v){const g=Math.min(1,Math.max(0,(v-f)/h)),p=1-(1-g)**2*(1+1.35*g);c(d+(u-d)*p),g<1&&(m=requestAnimationFrame(x))}return m=requestAnimationFrame(x),()=>cancelAnimationFrame(m)},[n,e,t,r,i])}function Sf({en:n}){const[e,t]=M.useState(1),[i,r]=M.useState(15),s=Wr(e),a=Br[s],l=mc[s],c=p=>p<l[0]?0:p<a-l[2]?1:2,d=c(i),u=Qe.useRef(null),[h,f]=M.useState(!1);bf(u,a+"-"+d,h);function m(p){const b=Wr(e+p),_=Br[b]/a,y=mc[b],R=y.slice(0,d).reduce((E,A)=>E+A,0);r(Math.max(R,Math.min(R+y[d]-1,Math.floor((i+.5)*_)))),t(e+p)}function x(p){const b=u.current;if(!b.hasPointerCapture(p.pointerId)&&p.type!=="pointerdown")return;const _=b.getBoundingClientRect(),y=p.clientX-_.left-_.width/2,R=p.clientY-_.top-_.height/2;Math.hypot(y,R)<_.width*.12||r(Math.floor((Math.atan2(y,-R)/(2*Math.PI)+1)%1*a))}function v(p){r(Math.floor([l[0]/2,a/2,a-l[2]/2][p]))}function g(p){const b={ArrowLeft:i-1,ArrowDown:i-1,ArrowRight:i+1,ArrowUp:i+1,Home:0,End:a-1}[p.key];b!==void 0&&(p.preventDefault(),r((b+a)%a))}return o.jsxs(St,{n:3,name:"intent",children:[o.jsxs("div",{className:"oa-schedule",children:[o.jsxs("h2",{children:[n?"Weekly study plan":"一周学习计划",o.jsx("span",{children:n?"min / day":"分钟 / 天"})]}),o.jsx(Mf,{en:n,position:e,change:m}),o.jsx("div",{className:"oa-study-key",children:Ca.map(([p,b],_)=>o.jsxs("button",{type:"button","aria-pressed":d===_,onClick:()=>v(_),onPointerEnter:y=>{y.pointerType==="mouse"&&v(_)},children:[o.jsxs("span",{className:"oa-turn",children:[String(l[_]).padStart(2,"0"),"′"]},l[_]),n?b:p]},p))})]}),o.jsxs("div",{className:"oa-dial",ref:u,role:"slider",tabIndex:0,"aria-label":n?"Explore the study plan by minute":"按分钟查看学习计划","aria-valuemin":1,"aria-valuemax":a,"aria-valuenow":i+1,"aria-valuetext":i+1+(n?" min · ":" 分钟 · ")+Ca[d][+n],onKeyDown:g,onPointerDown:p=>{!p.isPrimary||p.button!==0||(p.currentTarget.setPointerCapture(p.pointerId),f(!0),x(p))},onPointerMove:x,onLostPointerCapture:()=>f(!1),children:[o.jsxs("svg",{viewBox:"0 0 400 400","aria-hidden":"true",style:{"--tick-width":720/a+"px"},children:[o.jsx("g",{children:Array.from({length:a},(p,b)=>o.jsx("line",{x1:"200",x2:"200",y1:"26",y2:"71",transform:"rotate("+(b+.5)*360/a+" 200 200)",pathLength:"1","data-on":c(b)===d,"data-minute":b===i,style:{"--tick":b/a}},b))},a),o.jsx("circle",{className:"oa-scanner",cx:"200",cy:"10",r:"6"}),o.jsx("circle",{className:"oa-minute",cx:"200",cy:"10",r:"6",transform:"rotate("+(i+.5)*360/a+" 200 200)"})]}),o.jsxs("div",{className:"oa-clock-copy",children:[o.jsxs("span",{children:[l[d],"′"]}),Ca[d][2+ +n]]},a+"-"+d)]})]})}const ls=[["thinkrun","正在对比两周的注册数据","Comparing two weeks of sign-ups"],["thinkbad","数据读取中断，已保留前两步","Analysis stopped. The first two steps were saved."],["thinkend","表单提交率从 90% 降到了 75%","Form submissions fell from 90% to 75%."]];function wf({en:n}){const[e,t]=M.useState(0),{chapter:i,quiet:r}=M.useContext(Un),[s,a]=M.useState(!1),[l,c]=M.useState(!1),d=i===4&&!r&&!s&&!l,u=Qe.useCallback((f=1)=>t(m=>(m+f+ls.length)%ls.length),[]),h=ha(u);return Qe.useEffect(()=>{if(!d)return;const f=setTimeout(u,4600);return()=>clearTimeout(f)},[d,e,u]),o.jsxs(St,{n:4,name:"thinking",children:[o.jsxs("div",{className:"oa-analysis",children:[o.jsx(Nn,{n:4}),o.jsx("h3",{children:n?o.jsxs(o.Fragment,{children:["Why did fewer people",o.jsx("br",{}),"finish signing up?"]}):o.jsxs(o.Fragment,{children:["注册转化率",o.jsx("br",{}),"为什么下降了？"]})}),o.jsx("p",{className:"oa-turn","aria-live":d?"off":"polite",children:ls[e][n?2:1]},e)]}),o.jsx("div",{className:"oa-thinking-screen",tabIndex:0,role:"group","aria-label":n?"Analysis, arrow keys to switch":"分析过程，方向键切换",...h,onPointerEnter:f=>{f.pointerType==="mouse"&&a(!0)},onPointerLeave:f=>{h.onPointerLeave(f),a(!1)},onFocus:f=>c(f.target.matches(":focus-visible")),onBlur:()=>c(!1),children:ls.map(([f,m,x],v)=>o.jsx("div",{inert:v!==e,"aria-hidden":v!==e,children:n?o.jsx(Ih,{src:tr(f),stage:f,label:x}):o.jsx(Ei,{asset:f,alt:m,className:"oa-hand"})},f))})]})}const gc=[["文本创作","Writing","写封邮件，谢谢同事帮我准备演示。","Write a thank-you email to my colleague.",_d],["多语言翻译","Translation","把这条日语会议通知翻成中文。","Translate a meeting notice into Chinese.",yd],["拍题答疑","Photo math","2x + 3 = 11，第二步为什么要除以 2？","2x + 3 = 11. Why divide by two?",Md],["百科问答","Q&A","怎么开始学一门新语言？","How do I start learning a language?",bd],["AI 修图","Photo editing","把墙换成鼠尾草绿，家具保持原样。","Paint the wall sage green. Keep the furniture.",Sd]];function Ef({en:n}){const[e,t,i]=es(5,[3800,3800,4150,3500,3800]),[r,s]=M.useState(0),a=Qe.useRef(null);return Qe.useLayoutEffect(()=>{const l=a.current,c=()=>{const u=l.children[e];l.style.setProperty("--rail-left",u.offsetLeft+"px"),l.style.setProperty("--rail-top",u.offsetTop+3+"px"),l.style.setProperty("--rail-width",u.offsetWidth+"px"),l.style.setProperty("--rail-height",u.offsetHeight-6+"px")};c();const d=new ResizeObserver(c);return d.observe(l),d.observe(l.children[e]),()=>d.disconnect()},[e,n]),o.jsxs(St,{n:5,name:"tools",children:[o.jsx("h2",{children:n?"What would you like to ask?":"今天有什么想问的？"}),o.jsxs("div",{className:"oa-composer",children:[o.jsx("div",{className:"oa-preview","aria-live":r?"polite":"off",children:o.jsx(Ol,{text:gc[e][2+ +n],playing:i||r>0,ms:n?32:74},[e,r,n].join("-"))}),o.jsx("div",{ref:a,className:"oa-modes",role:"group","aria-label":n?"Tools":"对话工具",children:gc.map(([l,c,,,d],u)=>o.jsxs("button",{type:"button","aria-pressed":e===u,"data-chosen":e===u,onClick:()=>{t(u),s(h=>h+1)},children:[o.jsx(d,{}),n?c:l]},l))})]})]})}const Af=[["请把新产品介绍","整理成三条重点。"],["Summarize the new product","in three points."]];function Cf({en:n}){const{chapter:e,quiet:t}=M.useContext(Un),i=e===6,r=Af[+n],s=Qe.useRef(null),a=Qe.useRef(null),l=Qe.useRef(null);return Qe.useLayoutEffect(()=>{const c=Sh(s.current,a.current);return l.current=c,()=>c.destroy()},[]),Qe.useLayoutEffect(()=>{l.current.update(r,n,i,t)},[r,n,i,t]),o.jsx(St,{n:6,name:"voice",children:o.jsxs("div",{className:"oa-sound","data-playing":i&&!t,children:[o.jsxs("div",{className:"oa-take",children:[o.jsx(Nn,{n:6}),o.jsx("span",{className:"oa-time",ref:a,"aria-hidden":"true",children:"00:00.0"})]}),o.jsxs("button",{type:"button",className:"oa-voice-field","aria-label":(n?"Voice transcription. ":"语音转写。")+r.join(n?" ":""),"aria-description":n?"Drag horizontally or use the arrow keys to scrub.":"横向滑动或用左右方向键回看。",children:[o.jsx("canvas",{ref:s,"aria-hidden":"true"}),o.jsxs("span",{className:"oa-voice-copy","aria-hidden":"true",children:[r[0],o.jsx("br",{}),r[1]]})]})]})})}function Tf({pdf:n}){return n?o.jsx("svg",{className:"oa-print",viewBox:"0 0 340 112","aria-hidden":"true",children:Array.from({length:17},(e,t)=>o.jsx("path",{d:`M-4 ${108-t*3.4} C 80 ${110-t*7} 126 ${54+t*2.5} 194 ${56+t*2.25} S 278 ${80-t*3.8} 345 ${7+t*3.3}`},t))}):o.jsx("svg",{className:"oa-print",viewBox:"0 0 340 112","aria-hidden":"true",children:Array.from({length:10},(e,t)=>{const i=Array.from({length:30},(r,s)=>4.4+3.7*Math.sin(s*.28-2.3)+1.4*Math.cos(s*.55-.6)+s/9>=10-t?`M${s*11.44} ${3+t*11}h8v8h-8z`:"").join("");return o.jsxs("g",{children:[o.jsx("path",{className:"oa-gridmarks",d:Array.from({length:30},(r,s)=>`M${s*11.44+3} ${6+t*11}h2v2h-2z`).join("")}),o.jsx("path",{d:i})]},t)})})}function xc({en:n,pdf:e=!1}){const t=e?n?"Product guide":"产品说明":n?"Data summary":"数据汇总";function i(r){if(kl())return;const s=r.currentTarget.parentElement.querySelector(".oa-print");s.getAnimations({subtree:!0}).length||Array.from(s.children).forEach((a,l)=>{const c=e?{transform:"translateY(-3px)",opacity:.55}:{fill:"#0557ef",transform:"translateY(-2px)"};a.animate([{},c,{}],{duration:510,delay:e?l*19:(9-l)*34,easing:"ease-in-out"})})}return o.jsx("figure",{className:"oa-file "+(e?"oa-pdf":"oa-csv"),children:o.jsxs("div",{className:"oa-page-slot",children:[o.jsx("div",{className:"oa-file-body",children:o.jsxs("div",{className:"oa-file-face",children:[o.jsx("span",{children:t}),o.jsx("strong",{children:e?".pdf":".csv"}),o.jsx(Tf,{pdf:e})]})}),o.jsx("button",{type:"button","aria-label":t+(e?" PDF":" CSV")+(n?" · Play illustration":" · 播放图形动效"),onClick:i})]})})}function Rf({en:n}){return o.jsxs(St,{n:7,name:"files",children:[o.jsx(xc,{en:n}),o.jsx(xc,{en:n,pdf:!0})]})}const Ed=[["谢谢你帮我准备这次演示。你的建议让我把思路整理得更清楚，也让我更有信心。很感谢你付出的时间和耐心。","Thank you for helping me prepare this presentation. Your suggestions helped me organize my thoughts and feel more confident. I really appreciate your time and patience."],["谢谢你帮我准备这次演示。你的建议帮了我很多，真的很感谢。","Thanks for helping me prepare this presentation. Your advice made a real difference."]],cs=(n,e,t)=>("l"+3*n+" "+3*e+"a5 5 0 0 0 "+10*n+" "+10*e+"l"+3*n+" "+3*e).repeat(t),Lf="M0 0"+cs(1,0,12)+cs(0,1,15)+cs(-1,0,12)+cs(0,-1,15)+"Z";function Ad({compact:n=!1}){return o.jsxs("span",{className:"oa-stamp","aria-hidden":"true",children:[o.jsxs("span",{className:"oa-postprint",children:[o.jsx("svg",{viewBox:"-1 -1 194 242",fill:"#fffdf3",stroke:"#c6c3ae",strokeWidth:".95",children:o.jsx("path",{d:Lf})}),!n&&o.jsx("img",{className:"oa-fuji",src:pf,alt:"",draggable:"false"}),o.jsx("img",{className:"oa-swallow",src:mf,alt:"",draggable:"false"}),o.jsx("img",{className:"oa-imprint",src:Ul,alt:"",draggable:"false"})]}),!n&&o.jsx("img",{className:"oa-cancel",src:gf,alt:"",draggable:"false"})]})}function Pf({en:n}){const[e,,,t]=es(8,[1650,3150,2900,3400],1),i=[[[n?"Translation":"文本翻译","会議のお知らせ","明日の会議は午前10時に始まります。","ja"],[n?"Translation":"文本翻译",n?"Meeting notice":"会议通知",n?"Tomorrow’s meeting starts at 10 a.m.":"明天上午 10 点开会。",n?"en":"zh-CN"]],Ed.map(r=>[n?"Email rewrite":"邮件改写",n?"Thank you for your help":"感谢你的帮助",r[+n],n?"en":"zh-CN"])];return o.jsx(St,{n:8,name:"writing",children:o.jsxs("div",{className:"oa-stationery","data-sealed":e%2===1,"data-letter":e<2?"translate":"rewrite",children:[o.jsxs("div",{className:"oa-letterhead",children:[o.jsx("h2",{children:i[e>>1][0][0]}),o.jsx(Ad,{})]}),o.jsx("div",{className:"oa-correspondence",children:i.map((r,s)=>o.jsx("div",{className:"oa-letter-pair","aria-hidden":s!==e>>1,children:r.map(([,a,l,c],d)=>o.jsxs("div",{lang:c,className:"oa-ink-copy","aria-hidden":d!==e%2,children:[o.jsx("h3",{children:a}),o.jsx("p",{children:l})]},c+d))},s))}),t&&o.jsx("p",{lang:"ja",className:"oa-original-line",children:i[0][0][2]})]})})}const Nf=[["把需求拆成","可执行的步骤。"," 3 步，每步交付什么？","先明确目标，再记录约束，最后拆分任务。"],["Break this brief into ","actionable steps.","3 steps with deliverables.","Define the goal, note the constraints and plan the work."]],If=[["明确目标","问题说明","Define the goal","Problem statement"],["记录约束","范围清单","Note constraints","Scope checklist"],["拆分任务","页面与状态清单","Plan the work","Screens and states"]];function Ff({en:n}){const[e,,t,i]=es(9,[1230,660,1200,0],3),[r,s,a,l]=Nf[+n],c=e===3;return o.jsx(St,{n:9,name:"editing",children:o.jsxs("div",{className:"oa-webchat","data-edit":e,children:[o.jsx("div",{className:"oa-userline",children:o.jsxs("div",{className:"oa-query",children:[o.jsx("span",{"aria-hidden":"true",children:r+a}),o.jsxs("p",{children:[r,e<2?o.jsx("span",{children:s}):e===2?o.jsx(Ol,{text:a,playing:t,ms:n?33:65},+n):a]})]})}),o.jsxs("div",{className:"oa-answer",children:[o.jsx("img",{src:Ul,alt:"One AI"}),o.jsxs("div",{className:"oa-reply",children:[o.jsx("p",{"aria-hidden":c,children:l}),o.jsx("dl",{"aria-hidden":!c,children:If.map((d,u)=>o.jsxs("div",{style:{"--line":u},children:[o.jsx("dt",{children:d[n?2:0]}),o.jsx("dd",{children:d[n?3:1]})]},u))})]})]}),i&&o.jsx("span",{className:"oa-sr",children:r+s})]})})}function Df({en:n}){return o.jsx(St,{n:10,name:"creation",children:o.jsxs("figure",{className:"oa-architect",children:[o.jsxs("figcaption",{className:"oa-visual-caption",children:[o.jsx(Nn,{n:10}),o.jsx("p",{children:n?"“A library by the sea, with curved white walls and warm afternoon light.”":"“在海边建一座图书馆，白色弧形建筑，落地窗，温暖的阳光。”"})]}),o.jsx("div",{children:o.jsx(Ei,{asset:"library-generated",alt:["夕阳下的海边图书馆","A library by the sea at sunset"]})})]})})}function Uf({en:n}){const[e,t]=M.useState(50),[i,r]=M.useState(!1);return o.jsxs(St,{n:11,name:"photo",children:[o.jsxs("div",{className:"oa-visual-caption",children:[o.jsx(Nn,{n:11}),o.jsx("p",{children:n?"Keep the white wall and wood table. Add a bright green sofa and a painting of cherries.":"保留白墙和原木茶几，换上青绿色沙发和樱桃挂画。"})]}),o.jsxs("div",{className:"oa-comparison","data-touched":i,style:{"--cut":e+"%"},children:[o.jsx("img",{src:fd,loading:"lazy",decoding:"async",draggable:"false",alt:n?"Edited room with a green sofa, a pink throw and a painting of cherries":"修改后，青绿色沙发、粉色盖毯和樱桃挂画"}),o.jsx(Ei,{asset:"room-original",alt:["原图，米白墙面与风景画","Original room with a cream wall and landscape"]}),o.jsx("span",{hidden:e<21,children:n?"Original":"原图"}),o.jsx("span",{hidden:e>79,children:n?"Edited":"修改后"}),o.jsx("input",{type:"range",min:"0",max:"100",value:e,onFocus:()=>r(!0),onPointerDown:()=>r(!0),onChange:s=>{r(!0),t(+s.target.value)},"aria-label":n?"Compare the original with the edited room":"拖动比较修图前后","aria-valuetext":(n?"Original ":"原图 ")+e+"%"}),o.jsx("div",{className:"oa-handle","aria-hidden":"true",children:o.jsx(vd,{size:".91em",weight:"bold"})})]})]})}function Cd(n,e){const[t,i]=M.useState(null),r=t??e,s=d=>i((r+d+n)%n),a=Qe.useRef(!1),l=ha(s),c={...l,onPointerDown(d){a.current=!1,l.onPointerDown(d)},onPointerUp(d){a.current=!!d.currentTarget.dataset.dragging,l.onPointerUp(d)},onClick(d){(!a.current||!d.detail)&&s(1),a.current=!1},onKeyDown(d){d.key===" "||d.key==="Enter"?(d.preventDefault(),s(1)):l.onKeyDown(d)}};return{page:r,surface:c}}function kf({en:n,preview:e}){const{page:t,surface:i}=Cd(3,e),r=["2x + 3 = 11","2x = 8","x = 4"];return o.jsx("div",{className:"oa-math",children:o.jsxs("div",{className:"oa-equation",role:"button",tabIndex:0,"data-step":t,...i,"aria-label":(n?"Solution step, ":"解题过程，")+r[t],children:[o.jsxs("div",{className:"oa-formula","aria-hidden":"true",children:[t!==2&&"2",o.jsx("i",{children:"x"}),t===0&&o.jsx("span",{children:" + 3"})," = ",[11,8,4][t]]},t),o.jsx("div",{className:"oa-units","aria-hidden":"true",children:[4,4,3].map((s,a)=>o.jsx("div",{children:Array.from({length:s},(l,c)=>o.jsx("i",{style:{"--n":c}},c))},a))})]})})}const Ta=[["Hello, I’m …","你好，我是……","自我介绍","Introductions"],["A coffee, please.","请给我一杯咖啡。","点餐","Ordering"],["What time is it?","现在几点？","问时间","Asking the time"]];function Of({en:n,preview:e}){const{page:t,surface:i}=Cd(Ta.length+1,e),r=t?Ta[t-1].slice(0,2).join(" "):n?"Everyday English":"日常英语";return o.jsx("div",{className:"oa-english",children:o.jsx("div",{className:"oa-book",tabIndex:0,role:"button",...i,"aria-label":r,children:o.jsxs("div",{className:"oa-pages",style:{transform:"rotateY(calc(var(--pull,0) * 32deg))"},children:[Ta.map(([s,a,l,c],d)=>o.jsxs("div",{"aria-hidden":d+1!==t,style:{zIndex:3-d},"data-turned":t>d+1,children:[o.jsx("b",{children:n?c:l}),o.jsx("strong",{children:s}),o.jsx("span",{children:a})]},s)),o.jsx("div",{className:"oa-cover","aria-hidden":!!t,"data-turned":!!t,children:o.jsx(Ei,{asset:"listening-study",alt:["语言学习，书和耳机","Language study book and headphones"]})})]})})})}function Bf({en:n}){const[e]=es(12,[900,1200,1050,2650,2500,2650,0],2);return o.jsxs(St,{n:12,name:"questions",children:[o.jsx(kf,{en:n,preview:Math.min(2,e)}),o.jsx(Of,{en:n,preview:e<3||e>5?0:e-2})]})}const Ni=[["选择资料","Select a file"],["回答中的引用","Cited in the answer"],["原文预览","Source document"]];function Hf({page:n,en:e,turn:t}){const i=e?"Weekend trip.txt":"周末旅行计划.txt";return n===0?o.jsxs(o.Fragment,{children:[o.jsx("h3",{children:e?"Personal library":"引用个人知识库"}),o.jsxs("button",{type:"button",onClick:()=>t(1),children:[o.jsx(Ir,{}),i,o.jsx(Pl,{})]}),o.jsxs("span",{children:[o.jsx(Ir,{}),e?"OneAI user guide.txt":"One AI 使用指南.txt"]}),o.jsxs("span",{children:[o.jsx(Ir,{}),e?"Quarterly report.pdf":"季度报告.pdf"]})]}):n===1?o.jsxs(o.Fragment,{children:[o.jsx("h3",{children:e?"What should I pack?":"周末旅行需要带什么？"}),o.jsxs("ul",{children:[o.jsx("li",{children:e?"ID and phone charger":"身份证、手机充电器"}),o.jsx("li",{children:e?"Light jacket and walking shoes":"轻便衣物、舒适的鞋"}),o.jsx("li",{children:e?"Sunscreen and umbrella":"防晒霜、雨伞"})]}),o.jsxs("button",{type:"button",onClick:()=>t(1),children:[o.jsx(Ir,{}),i]})]}):o.jsxs(o.Fragment,{children:[o.jsx("h3",{children:i}),o.jsx("p",{children:e?"Leave for the coast at 9 on Saturday and return on Sunday. Walk by the water and watch the sunset. Try the local market on Sunday morning.":"周六早上 9 点出发去海边小镇，周日下午返回。周六沿海散步，傍晚看日落。周日上午逛当地市集。"}),o.jsx("p",{children:e?"Bring ID, a light jacket, sunscreen, an umbrella, a charger and comfortable shoes.":"带上身份证、轻便衣物、防晒霜、雨伞、充电器和一双舒适的鞋。"})]})}function zf({en:n}){const[e,t]=M.useState(1),i=Qe.useRef(null),{chapter:r}=M.useContext(Un),[s,a]=M.useState(!1),[l,c]=M.useState(0),d=Qe.useRef(!1);function u(m,x=!1){x||a(!0);const v=i.current.querySelector('[data-layer="0"]');if(v.contains(document.activeElement)&&i.current.focus({preventScroll:!0}),!kl()){const g=getComputedStyle(v).transform,p=g==="none"?"translateX(0)":g,b=-m;for(const _ of i.current.getAnimations({subtree:!0}))_.id==="oa-file-turn"&&_.cancel();v.animate([{transform:p,zIndex:4,opacity:1},{transform:`translate(${b*74}%,-3%) rotate(${b*12}deg)`,zIndex:4,opacity:.92,offset:.45},{transform:`translate(${b*91}%,2%) rotate(${b*16}deg)`,zIndex:4,opacity:0,offset:.68},{transform:"translate(12%,1%) rotate(5deg) scale(.92)",opacity:0,offset:.7},{transform:m>0?"translate(11%,1%) rotate(5deg) scale(.93)":"translate(5.5%,.4%) rotate(2.5deg) scale(.97)",opacity:m>0?.56:.86}],{id:"oa-file-turn",duration:590,easing:"cubic-bezier(.33,.02,.22,1)"})}t(g=>(g+m+Ni.length)%Ni.length)}const{onKeyDown:h,...f}=ha(u);return Qe.useEffect(()=>{if(r!==13||s||l===2)return;const m=setTimeout(()=>{u(l===0?1:-1,!0),c(x=>x+1)},l===0?3e3:4600);return()=>clearTimeout(m)},[r,s,l]),o.jsxs(St,{n:13,name:"knowledge",children:[o.jsxs("div",{className:"oa-doc",children:[o.jsx(Nn,{n:13}),o.jsxs("div",{className:"oa-docName",children:[n?o.jsxs(o.Fragment,{children:["Weekend",o.jsx("br",{}),"trip plan"]}):o.jsxs(o.Fragment,{children:["周末",o.jsx("br",{}),"旅行计划"]}),o.jsx("i",{children:".txt"})]})]}),o.jsx("div",{className:"oa-cite",children:o.jsx("div",{className:"oa-deck",ref:i,tabIndex:0,role:"group","aria-label":Ni[e][+n],...f,onFocus:()=>a(!0),onPointerDown:m=>{a(!0),d.current=!1,f.onPointerDown(m)},onPointerUp:m=>{d.current=!!m.currentTarget.dataset.dragging,f.onPointerUp(m)},onClick:m=>{!d.current&&!m.target.closest("button")&&u(1)},onKeyDown:m=>{m.target===m.currentTarget&&(m.key===" "||m.key==="Enter")?(m.preventDefault(),u(1)):h(m)},"aria-live":s?"polite":"off","aria-atomic":"true",children:Ni.map((m,x)=>{const v=(x-e+Ni.length)%Ni.length;return o.jsx("div",{className:"oa-sheet","data-layer":v,inert:v!==0,"data-leaf":x,children:o.jsx(Hf,{page:x,en:n,turn:u})},x)})})})]})}const Ii=[[["旅行","trip"],["周末旅行，要带些什么？","What should I pack for a weekend trip?"],["身份证、充电器、轻便衣物。去海边的话，别忘了防晒霜和雨伞。","Take ID, a charger and light clothes. For the coast, add sunscreen and an umbrella."]],[["学习","study"],["一周学习计划","A weekly study plan"],["每天复习 5 分钟，练习 20 分钟，最后用 5 分钟记下难点。","Review for five minutes, practise for twenty, then spend five noting the hard parts."]],[["感谢","thank"],["感谢你的帮助","Thank you for your help"],Ed[1]]];function Vf({en:n}){const[e,t,i]=es(14,[5050,5050,5050]),[r,s]=M.useState(!1);Qe.useLayoutEffect(()=>{i&&s(!0)},[i]);const[a,l]=M.useState(null),[c,d]=M.useState(0),u=Qe.useRef(null),h=a!==null,f=(h?a:Ii[e][0][+n]).trim().toLowerCase(),m=Ii.filter(A=>A.some(C=>C[+n].toLowerCase().includes(f))),x=h?m[Math.min(c,m.length-1)]:Ii[e],v=Ii.indexOf(x),g=()=>{h||(t(e),l(""),d(e))},p=A=>{h?m.length&&d((c+m.length+A)%m.length):(s(!0),t(Wr(e+A)))},b=ha(p);function _(A){const C=A.toLowerCase().indexOf(f);if(!f||C===-1)return A;const S=C+f.length;return o.jsxs(o.Fragment,{children:[A.slice(0,C),o.jsx("mark",{children:A.slice(C,S)}),A.slice(S)]})}function y(){u.current.blur(),l(null),t(null)}function R(A){A.nativeEvent.isComposing||(A.key==="Escape"?(A.stopPropagation(),y()):(A.key==="ArrowDown"||A.key==="ArrowUp"||A.key==="Enter")&&(A.preventDefault(),p(A.key==="ArrowUp"?-1:1)))}const E=[v,r,n].join("-");return o.jsxs(St,{n:14,name:"history",children:[o.jsx("div",{className:"oa-history-art","aria-hidden":"true",...b,children:o.jsx("div",{"data-scene":v,children:v===0?n?o.jsx("span",{className:"oa-trip",style:{backgroundImage:"url("+tr("library-generated")+")"},children:"Trip"}):o.jsx(Ei,{asset:"traveltype"}):v===1?o.jsx(Ei,{asset:"clock"}):v===2?o.jsxs("em",{children:[n?"Thanks":"谢谢",o.jsx(Ad,{compact:!0})]}):o.jsx(ac,{weight:"thin"})},E)}),o.jsxs("div",{className:"oa-search",children:[o.jsx(Nn,{n:14}),o.jsxs("div",{className:"oa-field",children:[o.jsx(ac,{}),o.jsx("input",{type:"text",inputMode:"search",ref:u,value:a??"","aria-label":n?"Search chats":"搜索历史对话",placeholder:h?n?"Search chats":"搜索历史对话":"",onFocus:g,onKeyDown:R,onChange:A=>{l(A.target.value),d(0)},onBlur:()=>{a===""&&(l(null),t(null))}}),!h&&o.jsx("span",{className:"oa-term","aria-hidden":"true",children:r?o.jsx(Ol,{text:Ii[e][0][+n],ms:n?92:178,caret:!1}):Ii[e][0][+n]},E),h&&a&&o.jsx("button",{type:"button","aria-label":n?"Clear search":"清空搜索",onPointerDown:A=>A.preventDefault(),onClick:()=>{l(""),d(0),u.current.focus({preventScroll:!0})},children:o.jsx(nh,{})})]}),o.jsx("div",{className:"oa-found","aria-live":h?"polite":"off","data-auto":!h,"data-playing":i,children:x?o.jsxs("div",{children:[o.jsx("h3",{children:_(x[1][+n])}),o.jsx("p",{children:_(x[2][+n])})]},E):o.jsx("p",{children:n?"No matching chats":"没有匹配的对话"})})]})]})}const ds=[["Free",0,20,3,"日常使用","Everyday use"],["Plus",20,700,100,"进阶创作","Creative work"],["Pro",200,7e3,1e3,"高强度使用","Heavy use"]];function vc({en:n,plan:e}){const[,t,i,r]=e;return o.jsxs(o.Fragment,{children:[o.jsxs("span",{children:[o.jsx("strong",{children:i.toLocaleString("en-US")}),t?n?"credits / 7 days":"通用点数 / 7 天":n?"basic text credits / day":"基础文字点数 / 天"]}),o.jsxs("span",{children:[o.jsx("strong",{children:r.toLocaleString("en-US")}),n?"library documents":"份知识库资料"]})]})}function Ra(n,e=50,t=50,i=0){let r="";for(let s=0;s*n<102;s++){const a=+(s*n).toFixed(2),l=a-t;if(!i||Math.abs(l)>43){r+="M-20 "+a+"H120";continue}const c=+(a+i*(l*.67-3.6)*Math.exp(-l*l/345)).toFixed(2);r+=`M-45 ${a} H${e-38} C${e-17} ${a} ${e-17} ${c} ${e} ${c} S${e+17} ${a} ${e+38} ${a} H145`}return r}function jf({symbol:n}){const e=Qe.useId(),t=Qe.useRef(null),i=Qe.useRef(null),r=n==="+"?1.11:1.46,{quiet:s}=M.useContext(Un);return Qe.useEffect(()=>{if(s)return;const a=t.current,l=i.current,c=a.closest(".oa-card-face");let d=50,u=50,h=d,f=u,m=0,x=0,v=0,g=0,p=0;function b(R){const E=p?Math.min(2,(R-p)/16.67):1;p=R;const A=1-Math.exp(-.27*E);d+=(h-d)*A,u+=(f-u)*A,v=(v+(x-m)*.135*E)*Math.exp(-.42*E),m+=v*E;const C=Math.abs(x-m)+Math.abs(v)>.002||x&&Math.hypot(h-d,f-u)>.06;C||(m=x,v=p=0),a.setAttribute("d",Ra(r,Math.round(d*10)/10,u,m));const S=(d-50)*.11*m;l.setAttribute("transform",`translate(50 50) skewX(${S}) scale(${1+.045*m} ${1+.075*m}) translate(-50 -50)`),g=C?requestAnimationFrame(b):0}function _(R){if(R.pointerType!=="mouse"||R.buttons)return;const E=a.getScreenCTM();if(!E)return;const A=new DOMPoint(R.clientX,R.clientY).matrixTransform(E.inverse());h=Math.max(0,Math.min(100,A.x)),f=Math.max(0,Math.min(100,A.y)),x=Math.min(1,Math.max(0,(78-Math.hypot(A.x-50,A.y-50))/36)),!g&&(x||m)&&(g=requestAnimationFrame(b))}function y(){x=0,!g&&m&&(g=requestAnimationFrame(b))}return c.addEventListener("pointermove",_),c.addEventListener("pointerleave",y),c.addEventListener("pointerdown",y),()=>{cancelAnimationFrame(g),c.removeEventListener("pointermove",_),c.removeEventListener("pointerleave",y),c.removeEventListener("pointerdown",y),a.setAttribute("d",Ra(r)),l.removeAttribute("transform")}},[r,s]),o.jsx("i",{"aria-hidden":"true",children:o.jsxs("svg",{viewBox:"0 0 100 100",children:[o.jsx("defs",{children:o.jsx("clipPath",{id:e,children:o.jsx("text",{ref:i,x:"50",y:"85",textAnchor:"middle",fontSize:"100",children:n})})}),o.jsx("g",{clipPath:"url(#"+e+")",children:o.jsx("path",{ref:t,transform:"rotate(-12 50 50)",d:Ra(r),fill:"none",stroke:"currentColor",strokeWidth:r*.4})})]})})}function Gf({en:n}){const{chapter:e,quiet:t}=M.useContext(Un),[i,r]=M.useState([2,0,1]),[s,a]=M.useState(!1),l=i[2];function c(u){u!==l&&r(h=>[...h.filter(f=>f!==u),u]),a(!s&&u===l)}function d(u){if(u.key==="Escape"&&s){u.preventDefault(),u.stopPropagation(),a(!1),u.currentTarget.children[l].focus({preventScroll:!0});return}const h={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[u.key];if(!h)return;u.preventDefault();const f=s?[0,1,2]:i,m=Array.from(u.currentTarget.children).indexOf(u.target),x=f[f.indexOf(m)+h];x!==void 0&&u.currentTarget.children[x].focus({preventScroll:!0})}return o.jsxs(o.Fragment,{children:[o.jsx(St,{n:15,name:"plans","data-compare":s,children:o.jsxs("div",{className:"oa-plan-stage",children:[o.jsx(Nn,{n:15}),o.jsx("div",{className:"oa-wallet",role:"group","aria-label":n?"Membership plans":"会员套餐",onKeyDown:d,children:ds.map((u,h)=>{const[f,m,,,x,v]=u,g=i.indexOf(h),p=s?n?"Select":"选择":l===h?n?"Compare plans":"对比套餐":n?"View":"查看";return o.jsxs("button",{type:"button","data-plan":f,"data-depth":2-g,"aria-pressed":h===l,"aria-expanded":h===l?s:void 0,onClick:()=>c(h),style:{"--pos":g,"--column":h},children:[o.jsxs("span",{className:"oa-sr",children:[p," "]}),o.jsxs("span",{className:"oa-card-face",children:[o.jsx("span",{children:f}),o.jsx("b",{children:m?"$"+m+(n?" / mo":" / 月"):n?"Free plan":"免费"}),o.jsx("small",{children:n?v:x}),o.jsx(jf,{symbol:["F","+","P"][h]})]}),o.jsx("span",{className:"oa-card-facts","aria-hidden":!s,children:o.jsx(vc,{en:n,plan:u})})]},f)})}),o.jsx("div",{className:"oa-sub","aria-live":"polite","aria-hidden":s,children:o.jsxs("div",{className:"oa-benefits",children:[o.jsx("h3",{children:ds[l][0]}),o.jsx(vc,{en:n,plan:ds[l]})]},l)})]})}),o.jsx(St,{n:16,name:"usage",children:o.jsx(af,{en:n,plan:ds[l],active:e===16,quiet:t,children:o.jsx(Nn,{n:16})},l)})]})}const Wf=[["直推佣金","Direct referral","+$10"],["间推佣金","Indirect referral","+$5"]];function Zf({en:n}){return o.jsxs(St,{n:17,name:"commission",children:[o.jsxs("div",{className:"oa-ledger",children:[o.jsx(Nn,{n:17}),o.jsx("p",{children:n?o.jsxs(o.Fragment,{children:["Invite friends.",o.jsx("br",{}),"Earn commission."]}):o.jsxs(o.Fragment,{children:["邀请好友",o.jsx("br",{}),"赚取佣金"]})})]}),o.jsx("div",{className:"oa-press-window",children:o.jsx("div",{className:"oa-feed",children:o.jsx("div",{className:"oa-roll",children:[0,1,2].map(e=>Wf.map(([t,i,r],s)=>o.jsxs("div",{className:"oa-slip","aria-hidden":e!==1,children:[o.jsx("b",{children:n?i:t}),o.jsx("strong",{children:r})]},2*e+s)))})})})]})}function qf(){return o.jsx(St,{n:18,name:"system",children:o.jsx("div",{className:"case-plates",children:o.jsx("div",{className:"case-crop","data-film-end":"","data-film-art":"oneai",role:"img","aria-label":"OneAI"})})})}class Xf extends Qe.Component{getSnapshotBeforeUpdate(e){if(e.en===this.props.en)return null;const t=document.querySelector(".mast").offsetHeight+8;for(const i of this.props.storyRef.current.children){const r=i.getBoundingClientRect();if(r.top>t)return r.top<innerHeight?[i,0,r.top]:null;if(r.bottom>t)return[i,(t-r.top)/r.height,t]}return null}componentDidUpdate(e,t,i){if(!i)return;const[r,s,a]=i,l=r.getBoundingClientRect();window.scrollBy({top:l.top+s*l.height-a,behavior:"instant"})}render(){return o.jsx("div",{ref:this.props.storyRef,className:"oa-story",lang:this.props.en?"en":"zh-CN",children:this.props.children})}}const Yf=[yf,kh,Sf,wf,Ef,Vh,Cf,Rf,Pf,Ff,Df,Uf,Bf,Wh,zf,Vf,Gf,Zf,qf];function $f({en:n}){const e=Qe.useRef(null),t=vf(e);return o.jsx(ua.Provider,{value:n,children:o.jsx(Un.Provider,{value:t,children:o.jsxs(Xf,{en:n,storyRef:e,children:[o.jsx(_f,{en:n}),Yf.map(i=>o.jsx(i,{en:n},i.name))]})})})}function Kf({en:n,sell:e,active:t,open:i,onToggle:r}){const s=n?e?"Sell":"Buy":e?"出售":"购买";return o.jsxs("div",{className:"cw-rest-ad",children:[o.jsxs("div",{className:"cw-rest-row",children:[o.jsxs("svg",{className:"cw-rest-token",viewBox:"0 0 24 24","aria-hidden":"true",children:[o.jsx("circle",{cx:"12",cy:"12",r:"12",fill:"#21a47e"}),o.jsx("path",{fill:"white",d:"M6 5h12v2.6h-4.5V12h-3V7.6H6zM10.5 13h3v6h-3z"}),o.jsx("ellipse",{cx:"12",cy:"11.5",rx:"8",ry:"1.4",fill:"none",stroke:"white",strokeWidth:".7"})]}),o.jsxs("span",{className:"cw-rest-order",children:[o.jsx("strong",{className:e?"cw-rest-sell":"",children:s})," USDT ",n?"with":"用"," CNY"]}),o.jsx("button",{type:"button",role:"switch","aria-label":n?s+" USDT ad":s+" USDT 广告","aria-checked":t,disabled:!i,className:"cw-rest-switch",onClick:r,children:o.jsx("span",{className:"cw-rest-track","aria-hidden":"true"})})]}),o.jsxs("div",{className:"cw-rest-price",children:["7.29 ",o.jsx("span",{children:"CNY"})]}),o.jsxs("div",{className:"cw-rest-field",children:[o.jsx("span",{children:n?"Available":"广告可用余额"}),o.jsx("span",{children:"100.23 USDT"})]}),o.jsxs("div",{className:"cw-rest-field",children:[o.jsx("span",{children:n?"Order limits":"单笔订单限额"}),o.jsx("span",{children:"500-1000 CNY"})]}),o.jsxs("div",{className:"cw-rest-methods",children:[o.jsx("span",{children:"Alipay"}),o.jsx("span",{children:"WeChat"}),o.jsx("span",{children:"Bank Transfer"})]})]})}function Jf({en:n}){const[e,t]=M.useState(!0),[i,r]=M.useState([!0,!1]),[s,a]=M.useState(0);M.useEffect(()=>{if(!s)return;const c=setTimeout(()=>{s===1&&t(!1),a(s-1)},1e3);return()=>clearTimeout(c)},[s]);const l=s?n?"Cancel auto break":"取消自动休息":n?"Demo, take a break in 10 seconds":"演示，10 秒后自动休息";return o.jsxs("div",{className:"cw-rest-demo",lang:n?"en":"zh-CN",children:[o.jsx("div",{className:"cw-rest-title",children:n?"My ads":"我的广告"}),o.jsxs("div",{className:"cw-rest-status","data-open":e,children:[o.jsxs("button",{type:"button",className:"cw-rest-master",role:"switch","aria-checked":e,"aria-label":n?"Open for orders":"营业状态",onClick:()=>{a(0),t(!e)},children:[o.jsx("span",{children:n?e?"Open":"Closed":e?"营业中":"未营业"}),o.jsx("span",{className:"cw-rest-track","aria-hidden":"true"})]}),o.jsx("button",{type:"button",className:"cw-rest-auto",disabled:!e,title:l,"aria-label":l,"aria-pressed":!!s,onClick:()=>a(s?0:10),children:s?(n?"Demo · Cancel ":"演示 · 取消 ")+s+"s":n?"Auto break":"自动休息"})]}),o.jsx("div",{className:"cw-rest-list",children:i.map((c,d)=>o.jsx(Kf,{en:n,sell:d===1,active:c,open:e,onToggle:()=>r(u=>u.map((h,f)=>d===f?!h:h))},d))})]})}const Qf="/mimo_portfolio/assets/list-old-D5xtUbZo.png",e1="/mimo_portfolio/assets/list-new-jdCGs02p.png",t1="/mimo_portfolio/assets/order-detail-old-6gvb4Px_.png",n1="/mimo_portfolio/assets/order-detail-new-7g7MDNHX.png",i1="/mimo_portfolio/assets/trade-complete-old-BZD-vs-r.png",r1="/mimo_portfolio/assets/trade-complete-new-zGZbrUIY.png",s1=[[["筛选栏下直接列出报价","第一条报价前增加 T+2 限制提示"],["Offers follow the filters.","A T+2 withdrawal notice appears before the offers."]],[["底部并列取消交易与去支付","取消订单移到右上角，底部仅保留获取付款详情"],["Cancel and Pay share the bottom row.","Cancel moves to the top. Get payment details is the main action."]],[["底部只显示申诉","底部可以查看资产或寻求帮助"],["Only Appeal is available.","The receipt now offers View assets and Help."]]],Po=[{zh:["选商家","在比价前","展示提币限制",`首条报价上方标明 T+2 提币规则，
便于买家同时评估价格和提币时间。`],en:["Seller","Withdrawal","timing","The T+2 notice appears above the first offer so buyers can consider timing alongside price."],before:[Qf,375,128,466,197,317],after:[e1,375,216,580,265,385]},{zh:["订单详情","区分查看详情","与实际付款","将「去支付」改为「获取付款详情」，明确下一步仅展示收款信息。"],en:["Order","Details before","payment","The new label, “Get payment details,” makes clear that the next step only displays payment instructions."],before:[t1,375,36,349,705,790],after:[n1,376,36,305,705,790]},{zh:["交易完成","从完成页","直接查看资产",`将「查看资产」设为完成页主操作，
方便买家核对到账情况。`],en:["Receipt","Checking","the deposit","“View assets” is the primary action on the receipt so buyers can check their balance."],before:[i1,375,87,246,705,790],after:[r1,376,87,178,705,790]}];function _c({en:n,after:e=!1,stage:t}){const[i,r,s,a,l,c]=Po[t][e?"after":"before"],d=(u,h,f)=>o.jsx("div",{className:"cw-cut "+f,style:{aspectRatio:r+"/"+(h-u)},children:o.jsx("img",{alt:"",src:i,style:{top:-100*u/(h-u)+"%"},decoding:"async"})});return o.jsxs("figure",{className:e?"cw-after":"cw-before",children:[o.jsx("figcaption",{children:n?e?"After":"Before":e?"新版":"旧版"}),o.jsx("div",{className:"cw-proof",role:"img","aria-label":s1[t][+n][+e],children:o.jsxs("div",{className:"cw-change",children:[d(s,a,"cw-upper"),t!==0&&o.jsxs("div",{className:"cw-break","aria-hidden":"true",children:[o.jsx("i",{}),o.jsx("i",{}),o.jsx("i",{})]}),d(l,c,"cw-detail")]},t)})]})}function a1({en:n}){const[e,t]=M.useState(1),i=n?"en":"zh",[,r,s,a]=Po[e][i];return o.jsxs("section",{className:"cw-decision cw-buyer","aria-labelledby":"cw-buyer-title",children:[o.jsxs("div",{className:"cw-decision-copy",children:[o.jsxs("div",{className:"cw-eyebrow",children:["C2C ",o.jsx("span",{children:"/"})," ",n?"Buyer journey":"买方交易流程"]}),o.jsx("div",{className:"cw-story-point","aria-live":"polite","aria-atomic":"true",children:o.jsxs("div",{className:"cw-change",children:[o.jsxs("h2",{id:"cw-buyer-title",children:[r,o.jsx("br",{}),s]}),o.jsx("p",{children:a.split(/(「[^」]+」|T\+2)/).map((l,c)=>c%2?o.jsx("span",{className:"cw-term",children:l},c):l)})]},e)}),o.jsx("div",{className:"cw-step-row",role:"group","aria-label":n?"Buying stages":"买方交易环节",children:Po.map((l,c)=>o.jsx("button",{type:"button","aria-pressed":c===e,onClick:()=>t(c),children:l[i][0]},c))})]}),o.jsx("div",{className:"cw-compare",children:o.jsxs("div",{className:"cw-pair","data-stage":e,children:[o.jsx(_c,{en:n,stage:e}),o.jsx(_c,{en:n,stage:e,after:!0})]})})]})}function o1({en:n}){return o.jsxs("section",{className:"cw-decision cw-merchant","aria-labelledby":"cw-merchant-title",children:[o.jsxs("div",{className:"cw-decision-copy",children:[o.jsxs("div",{className:"cw-eyebrow",children:[n?"New feature":"新增功能"," ",o.jsx("span",{children:"/"})," ",n?"Merchant breaks":"商家休息模式"]}),o.jsx("h2",{id:"cw-merchant-title",children:n?o.jsxs(o.Fragment,{children:["Pausing orders",o.jsx("br",{})," across all ads"]}):o.jsxs(o.Fragment,{children:["独立管理",o.jsx("br",{}),"商家接单状态"]})}),o.jsx("p",{children:n?"Merchants can pause all new orders with one switch. Each ad retains its settings when trading resumes.":o.jsxs(o.Fragment,{children:["商家可暂停接单，无需逐条关闭广告。",o.jsx("br",{}),"恢复营业时，各条广告保留原有设置。"]})})]}),o.jsx("div",{className:"cw-merchant-stage",children:o.jsx(Jf,{en:n})})]})}const l1=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M120.49,167.51a12,12,0,0,1,0,17l-32,32a12,12,0,0,1-17,0l-32-32a12,12,0,1,1,17-17L68,179V48a12,12,0,0,1,24,0V179l11.51-11.52A12,12,0,0,1,120.49,167.51Zm96-96-32-32a12,12,0,0,0-17,0l-32,32a12,12,0,0,0,17,17L164,77V208a12,12,0,0,0,24,0V77l11.51,11.52a12,12,0,0,0,17-17Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M176,48V208H80V48Z",opacity:"0.2"}),M.createElement("path",{d:"M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M119.39,172.94a8,8,0,0,1-1.73,8.72l-32,32a8,8,0,0,1-11.32,0l-32-32A8,8,0,0,1,48,168H72V48a8,8,0,0,1,16,0V168h24A8,8,0,0,1,119.39,172.94Zm94.27-98.6-32-32a8,8,0,0,0-11.32,0l-32,32A8,8,0,0,0,144,88h24V208a8,8,0,0,0,16,0V88h24a8,8,0,0,0,5.66-13.66Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M116.24,171.76a6,6,0,0,1,0,8.48l-32,32a6,6,0,0,1-8.48,0l-32-32a6,6,0,0,1,8.48-8.48L74,193.51V48a6,6,0,0,1,12,0V193.51l21.76-21.75A6,6,0,0,1,116.24,171.76Zm96-96-32-32a6,6,0,0,0-8.48,0l-32,32a6,6,0,0,0,8.48,8.48L170,62.49V208a6,6,0,0,0,12,0V62.49l21.76,21.75a6,6,0,0,0,8.48-8.48Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M117.66,170.34a8,8,0,0,1,0,11.32l-32,32a8,8,0,0,1-11.32,0l-32-32a8,8,0,0,1,11.32-11.32L72,188.69V48a8,8,0,0,1,16,0V188.69l18.34-18.35A8,8,0,0,1,117.66,170.34Zm96-96-32-32a8,8,0,0,0-11.32,0l-32,32a8,8,0,0,0,11.32,11.32L168,67.31V208a8,8,0,0,0,16,0V67.31l18.34,18.35a8,8,0,0,0,11.32-11.32Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M114.83,173.17a4,4,0,0,1,0,5.66l-32,32a4,4,0,0,1-5.66,0l-32-32a4,4,0,0,1,5.66-5.66L76,198.34V48a4,4,0,0,1,8,0V198.34l25.17-25.17A4,4,0,0,1,114.83,173.17Zm96-96-32-32a4,4,0,0,0-5.66,0l-32,32a4,4,0,0,0,5.66,5.66L172,57.66V208a4,4,0,0,0,8,0V57.66l25.17,25.17a4,4,0,1,0,5.66-5.66Z"}))]]),Td=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:l1}));Td.displayName="ArrowsDownUpIcon";const c1=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M216.49,104.49l-80,80a12,12,0,0,1-17,0l-80-80a12,12,0,0,1,17-17L128,159l71.51-71.52a12,12,0,0,1,17,17Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M208,96l-80,80L48,96Z",opacity:"0.2"}),M.createElement("path",{d:"M215.39,92.94A8,8,0,0,0,208,88H48a8,8,0,0,0-5.66,13.66l80,80a8,8,0,0,0,11.32,0l80-80A8,8,0,0,0,215.39,92.94ZM128,164.69,67.31,104H188.69Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,48,88H208a8,8,0,0,1,5.66,13.66Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M212.24,100.24l-80,80a6,6,0,0,1-8.48,0l-80-80a6,6,0,0,1,8.48-8.48L128,167.51l75.76-75.75a6,6,0,0,1,8.48,8.48Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M213.66,101.66l-80,80a8,8,0,0,1-11.32,0l-80-80A8,8,0,0,1,53.66,90.34L128,164.69l74.34-74.35a8,8,0,0,1,11.32,11.32Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M210.83,98.83l-80,80a4,4,0,0,1-5.66,0l-80-80a4,4,0,0,1,5.66-5.66L128,170.34l77.17-77.17a4,4,0,1,1,5.66,5.66Z"}))]]),Bl=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:c1}));Bl.displayName="CaretDownIcon";const d1=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M128,20A108,108,0,1,0,236,128,108.12,108.12,0,0,0,128,20Zm0,192a84,84,0,1,1,84-84A84.09,84.09,0,0,1,128,212Zm68-84a12,12,0,0,1-12,12H128a12,12,0,0,1-12-12V72a12,12,0,0,1,24,0v44h44A12,12,0,0,1,196,128Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M224,128a96,96,0,1,1-96-96A96,96,0,0,1,224,128Z",opacity:"0.2"}),M.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm56,112H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48a8,8,0,0,1,0,16Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M128,26A102,102,0,1,0,230,128,102.12,102.12,0,0,0,128,26Zm0,192a90,90,0,1,1,90-90A90.1,90.1,0,0,1,128,218Zm62-90a6,6,0,0,1-6,6H128a6,6,0,0,1-6-6V72a6,6,0,0,1,12,0v50h50A6,6,0,0,1,190,128Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M128,24A104,104,0,1,0,232,128,104.11,104.11,0,0,0,128,24Zm0,192a88,88,0,1,1,88-88A88.1,88.1,0,0,1,128,216Zm64-88a8,8,0,0,1-8,8H128a8,8,0,0,1-8-8V72a8,8,0,0,1,16,0v48h48A8,8,0,0,1,192,128Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M128,28A100,100,0,1,0,228,128,100.11,100.11,0,0,0,128,28Zm0,192a92,92,0,1,1,92-92A92.1,92.1,0,0,1,128,220Zm60-92a4,4,0,0,1-4,4H128a4,4,0,0,1-4-4V72a4,4,0,0,1,8,0v52h52A4,4,0,0,1,188,128Z"}))]]),Hl=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:d1}));Hl.displayName="ClockIcon";const u1=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M224.49,136.49l-72,72a12,12,0,0,1-17-17L187,140H40a12,12,0,0,1,0-24H187L135.51,64.48a12,12,0,0,1,17-17l72,72A12,12,0,0,1,224.49,136.49Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M216,128l-72,72V56Z",opacity:"0.2"}),M.createElement("path",{d:"M221.66,122.34l-72-72A8,8,0,0,0,136,56v64H40a8,8,0,0,0,0,16h96v64a8,8,0,0,0,13.66,5.66l72-72A8,8,0,0,0,221.66,122.34ZM152,180.69V75.31L204.69,128Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M221.66,133.66l-72,72A8,8,0,0,1,136,200V136H40a8,8,0,0,1,0-16h96V56a8,8,0,0,1,13.66-5.66l72,72A8,8,0,0,1,221.66,133.66Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M220.24,132.24l-72,72a6,6,0,0,1-8.48-8.48L201.51,134H40a6,6,0,0,1,0-12H201.51L139.76,60.24a6,6,0,0,1,8.48-8.48l72,72A6,6,0,0,1,220.24,132.24Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M221.66,133.66l-72,72a8,8,0,0,1-11.32-11.32L196.69,136H40a8,8,0,0,1,0-16H196.69L138.34,61.66a8,8,0,0,1,11.32-11.32l72,72A8,8,0,0,1,221.66,133.66Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M218.83,130.83l-72,72a4,4,0,0,1-5.66-5.66L206.34,132H40a4,4,0,0,1,0-8H206.34L141.17,58.83a4,4,0,0,1,5.66-5.66l72,72A4,4,0,0,1,218.83,130.83Z"}))]]),Rd=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:u1}));Rd.displayName="ArrowRightIcon";const h1=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M196,136a16,16,0,1,1-16-16A16,16,0,0,1,196,136Zm40-36v80a32,32,0,0,1-32,32H60a32,32,0,0,1-32-32V60.92A32,32,0,0,1,60,28H192a12,12,0,0,1,0,24H60a8,8,0,0,0-8,8.26v.08A8.32,8.32,0,0,0,60.48,68H204A32,32,0,0,1,236,100Zm-24,0a8,8,0,0,0-8-8H60.48A33.72,33.72,0,0,1,52,90.92V180a8,8,0,0,0,8,8H204a8,8,0,0,0,8-8Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M224,80V192a8,8,0,0,1-8,8H56a16,16,0,0,1-16-16V56A16,16,0,0,0,56,72H216A8,8,0,0,1,224,80Z",opacity:"0.2"}),M.createElement("path",{d:"M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm-36,80a12,12,0,1,1,12-12A12,12,0,0,1,180,144Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M216,66H56a10,10,0,0,1,0-20H192a6,6,0,0,0,0-12H56A22,22,0,0,0,34,56V184a22,22,0,0,0,22,22H216a14,14,0,0,0,14-14V80A14,14,0,0,0,216,66Zm2,126a2,2,0,0,1-2,2H56a10,10,0,0,1-10-10V75.59A21.84,21.84,0,0,0,56,78H216a2,2,0,0,1,2,2Zm-28-60a10,10,0,1,1-10-10A10,10,0,0,1,190,132Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M216,64H56a8,8,0,0,1,0-16H192a8,8,0,0,0,0-16H56A24,24,0,0,0,32,56V184a24,24,0,0,0,24,24H216a16,16,0,0,0,16-16V80A16,16,0,0,0,216,64Zm0,128H56a8,8,0,0,1-8-8V78.63A23.84,23.84,0,0,0,56,80H216Zm-48-60a12,12,0,1,1,12,12A12,12,0,0,1,168,132Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M216,68H56a12,12,0,0,1,0-24H192a4,4,0,0,0,0-8H56A20,20,0,0,0,36,56V184a20,20,0,0,0,20,20H216a12,12,0,0,0,12-12V80A12,12,0,0,0,216,68Zm4,124a4,4,0,0,1-4,4H56a12,12,0,0,1-12-12V72a19.86,19.86,0,0,0,12,4H216a4,4,0,0,1,4,4Zm-32-60a8,8,0,1,1-8-8A8,8,0,0,1,188,132Z"}))]]),Ld=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:h1}));Ld.displayName="WalletIcon";const f1=new Map([["bold",M.createElement(M.Fragment,null,M.createElement("path",{d:"M228,128a100,100,0,0,1-98.66,100H128a99.39,99.39,0,0,1-68.62-27.29,12,12,0,0,1,16.48-17.45,76,76,0,1,0-1.57-109c-.13.13-.25.25-.39.37L54.89,92H72a12,12,0,0,1,0,24H24a12,12,0,0,1-12-12V56a12,12,0,0,1,24,0V76.72L57.48,57.06A100,100,0,0,1,228,128Z"}))],["duotone",M.createElement(M.Fragment,null,M.createElement("path",{d:"M216,128a88,88,0,1,1-88-88A88,88,0,0,1,216,128Z",opacity:"0.2"}),M.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"}))],["fill",M.createElement(M.Fragment,null,M.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L60.63,81.29l17,17A8,8,0,0,1,72,112H24a8,8,0,0,1-8-8V56A8,8,0,0,1,29.66,50.3L49.31,70,60.25,60A96,96,0,0,1,224,128Z"}))],["light",M.createElement(M.Fragment,null,M.createElement("path",{d:"M222,128a94,94,0,0,1-92.74,94H128a93.43,93.43,0,0,1-64.5-25.65,6,6,0,1,1,8.24-8.72A82,82,0,1,0,70,70l-.19.19L39.44,98H72a6,6,0,0,1,0,12H24a6,6,0,0,1-6-6V56a6,6,0,0,1,12,0V90.34L61.63,61.4A94,94,0,0,1,222,128Z"}))],["regular",M.createElement(M.Fragment,null,M.createElement("path",{d:"M224,128a96,96,0,0,1-94.71,96H128A95.38,95.38,0,0,1,62.1,197.8a8,8,0,0,1,11-11.63A80,80,0,1,0,71.43,71.39a3.07,3.07,0,0,1-.26.25L44.59,96H72a8,8,0,0,1,0,16H24a8,8,0,0,1-8-8V56a8,8,0,0,1,16,0V85.8L60.25,60A96,96,0,0,1,224,128Z"}))],["thin",M.createElement(M.Fragment,null,M.createElement("path",{d:"M220,128a92,92,0,0,1-90.77,92H128a91.47,91.47,0,0,1-63.13-25.1,4,4,0,1,1,5.5-5.82A84,84,0,1,0,68.6,68.57l-.13.12L34.3,100H72a4,4,0,0,1,0,8H24a4,4,0,0,1-4-4V56a4,4,0,0,1,8,0V94.89l35-32A92,92,0,0,1,220,128Z"}))]]),Pd=M.forwardRef((n,e)=>M.createElement(xt,{ref:e,...n,weights:f1}));Pd.displayName="ArrowCounterClockwiseIcon";const Js=n=>n*n*(3-2*n),Hr=n=>Math.min(1,Math.max(0,n)),br=(n,e,t)=>n+(e-n)*t;function La(n,e){const t=Js(Hr(e)),i=Math.PI*t,r=Math.sin(i),s=(1-Math.cos(i))*.5,a=n?s:1-s,l=n?1:-1,c=12*Math.sin(i*2),d=br(96,219,a)-l*c,u=br(72,80,a)-(n?83:-38)*r,h=-l*Math.cos(i+.64*r),f=1+(n?.025:-.125)*r,m=br(.707,.748,a)*f,x=br(.63,.678,a)*f*(1+.097*(1-h*h)),v=br(-19,16,a)+l*r*(15-7*t);return{x:d,y:u,sx:x,sy:m,tilt:v,yaw:h,right:a,light:.33+l*.22*r}}function p1(n,e,t){const i=Js(Hr((e-.045)/.87)),r=Math.sin(Math.PI*i);return{x:(n?-1:1)*r*Math.min(22,t*.185),y:(n?i:1-i)*t,scale:1-r*(n?.04:.13),turn:(n?-1:1)*r*12}}function m1(n){const e=n.querySelector("[data-rim]"),t=n.querySelector("[data-symbol]"),i=n.querySelector("radialGradient");return r=>{const{x:s,y:a,sx:l,sy:c,tilt:d,yaw:u,right:h,light:f}=r;n.setAttribute("transform","translate("+s+" "+a+") rotate("+d+") scale("+l+" "+c+")"),e.setAttribute("transform","scale("+(u<0?-1:1)+" 1) translate("+22*(Math.abs(u)-1)+" 0)"),e.setAttribute("opacity",Math.min(1,Math.abs(u)*1.7)),t&&t.setAttribute("transform","rotate("+-12*h+")"),i.setAttribute("cx",f)}}function g1(n,e,t,i){const r=n.closest(".cw-swap"),s=matchMedia("(prefers-reduced-motion: reduce)"),a=matchMedia("(max-width:775px)"),l=new Map([...n.children].map(N=>[N.dataset.asset,m1(N)]));let c=[e,t],d=0,u=0,h=0,f=0,m=0,x=t,v,g,p,b,_=!1;function y(N){x!==N&&(x=N,i(N))}function R(){const N=[...r.querySelectorAll(".ct-asset .ct-select")];if(N.length!==2){v=null;return}p=N[1].getBoundingClientRect().top-N[0].getBoundingClientRect().top,v=N.map(H=>({token:H.querySelector(".cw-trade-token"),ticker:H.querySelector(".ct-ticker")})),g=r.querySelector(".ct-reverse svg")}function E(){const[N,H]=c;l.get(N)(La(!0,u)),l.get(H)(La(!1,u)),y(u>.29?N:H),v&&(v.forEach(({token:W,ticker:X},q)=>{const{x:J,y:I,turn:oe,scale:me}=p1(q===d,u,p);W.style.transform="translate3d("+J+"px,"+(I-q*p)+"px,0) rotate("+oe+"deg) scale("+me+")",X.style.opacity=Js(Hr((1-Math.abs(u-d)-.27)/.31))}),g.style.transform="rotate("+-180*Js(u)+"deg)")}function A(){if(cancelAnimationFrame(m),m=0,_=!1,h=0,u=d,E(),v){for(const{token:N,ticker:H}of v)N.style.transform="",H.style.opacity="";g.style.transform="",v=null}d===1&&c.reverse(),u=d=0}function C(N){if(m=0,_){const H=N-b;if(H>=780)return A();c.forEach((W,X)=>{const q=Hr((H-X*85)/695),J=(1-q)**3*Math.cos(q*5.2),I=La(X===0,0);I.y+=J*16,I.x+=J*(X?17:-17),I.tilt+=J*(X?14:-14),l.get(W)(I)})}else{const H=Math.min(52,Math.max(0,N-f));f=N;const W=d?1:-1;if(h+=Math.sign(W-h)*Math.min(Math.abs(W-h),H/38),u=Hr(u+h*H/(a.matches?690:780)),u===d)return A();E()}m=requestAnimationFrame(C)}const S=new IntersectionObserver(N=>{N.some(H=>H.isIntersecting)&&(S.disconnect(),!(s.matches||m||document.hidden)&&(_=!0,b=performance.now(),C(b)))});S.observe(n);const w=()=>{m&&A()},B=()=>{document.hidden&&w()};return s.addEventListener("change",w),document.addEventListener("visibilitychange",B),window.addEventListener("resize",w),{change(N){const H=+(N===c[1]);if(H!==d){if(S.disconnect(),_&&A(),d=H,R(),s.matches||document.hidden)return A();m||(h=d?1:-1,f=performance.now(),m=requestAnimationFrame(C)),E()}},destroy(){cancelAnimationFrame(m),S.disconnect(),s.removeEventListener("change",w),document.removeEventListener("visibilitychange",B),window.removeEventListener("resize",w),v==null||v.forEach(({token:N,ticker:H})=>{N.style.transform="",H.style.opacity=""}),g&&(g.style.transform="")}}}const Nd={CNY:["#ed4043","#730f24","#c01d30","#ff7460","#ffd1bd"],USDT:["#21a47e","#074839","#008465","#3dd4a0","#bbffe4"],BTC:["#f7931a","#803608","#d86403","#ffb936","#ffedaf"],ETH:["#6379ed","#232170","#403bc5","#899cff","#dbe6ff"]};function Id({code:n}){switch(n){case"CNY":return o.jsx("path",{d:"M4.7 5h3.6l3.7 5.36L15.7 5h3.6l-4.46 6.08h3.06v1.85h-4.37v1.58h4.37v1.85h-4.37V20h-3.06v-3.64H6.1v-1.85h4.37v-1.58H6.1v-1.85h3.06z"});case"USDT":return o.jsxs(o.Fragment,{children:[o.jsx("path",{d:"M6 5h12v2.6h-4.5V12h-3V7.6H6zM10.5 13h3v6.6h-3z"}),o.jsx("ellipse",{cx:"12",cy:"11.5",rx:"8",ry:"1.45",fill:"none",stroke:"currentColor",strokeWidth:".7"})]});case"BTC":return o.jsx("path",{transform:"rotate(14 12 12)",fillRule:"evenodd",d:"M6.4 5.8H9V3.3h1.85v2.5h1.48V3.3h1.86v2.58c2.2.27 3.74 1.25 3.74 3.42 0 1.2-.59 2.06-1.63 2.54 1.38.4 2.28 1.34 2.28 2.84 0 2.55-1.95 3.55-4.39 3.74v2.48h-1.86v-2.42h-1.48v2.42H9v-2.42H6.1l.35-2.13h1.17c.46 0 .74-.27.74-.74v-6.8c0-.55-.29-.9-.9-.9H6.4zm5.11 2.13v3.03h.95c1.23 0 2.27-.34 2.27-1.54 0-1.11-.95-1.49-2.28-1.49zm0 5v3.37h1.09c1.56 0 2.66-.43 2.66-1.71 0-1.19-1.04-1.66-2.67-1.66z"});case"ETH":return o.jsxs(o.Fragment,{children:[o.jsx("path",{d:"M12 2.6 5.98 12.2 12 15.7zM12 16.82l-6.02-3.54L12 21.4z"}),o.jsx("path",{opacity:".73",d:"m12 2.6 6.02 9.6L12 15.7zM12 16.82l6.02-3.54L12 21.4z"}),o.jsx("path",{fill:"#38399a",opacity:".34",d:"m12 9.75 6.02 2.45L12 15.7l-6.02-3.5z"})]})}}function Zr({code:n}){return o.jsxs("svg",{className:"cw-trade-token",width:"24",height:"24",viewBox:"0 0 24 24","aria-hidden":"true",children:[o.jsx("circle",{cx:"12",cy:"12",r:"12",fill:Nd[n][0]}),o.jsx("g",{color:"#fff",fill:"currentColor",children:o.jsx(Id,{code:n})})]})}const yc=Array.from({length:55},(n,e)=>{const t=(e+1)*Math.PI/56;return`M${(100*Math.sin(t)).toFixed(2)} ${(100*Math.cos(t)).toFixed(2)}h20`}).join("");function No({code:n,front:e,moving:t=!1}){const i=M.useId().replace(/:/g,""),r=f=>`url(#${i}-${f})`,[s,a,l,c,d]=Nd[n],u=[a,c,d,l,a,s,c,a,l,d,a],h=[d,"#fff",c,l,d,c,a,s,"#fff",c,l];return o.jsxs("g",{"data-asset":t?n:void 0,transform:e?"translate(219 80) rotate(16) scale(.678 .748)":"translate(96 72) rotate(-19) scale(.63 .707)",children:[o.jsxs("defs",{children:[o.jsx("linearGradient",{id:i+"-side",x1:"0",y1:"0",x2:"0",y2:"1",children:u.map((f,m)=>o.jsx("stop",{offset:m/10,stopColor:f},m))}),o.jsx("linearGradient",{id:i+"-rim",x1:"0",y1:"0",x2:".79",y2:"1",children:h.map((f,m)=>o.jsx("stop",{offset:m/10,stopColor:f},m))}),o.jsxs("radialGradient",{id:i+"-face",cx:".33",cy:".16",r:".87",children:[o.jsx("stop",{stopColor:c}),o.jsx("stop",{offset:".53",stopColor:s}),o.jsx("stop",{offset:".89",stopColor:l}),o.jsx("stop",{offset:".976",stopColor:s}),o.jsx("stop",{offset:"1",stopColor:l})]}),o.jsxs("linearGradient",{id:i+"-ivory",x1:"0",y1:"0",x2:".5",y2:"1",children:[o.jsx("stop",{stopColor:"#fff"}),o.jsx("stop",{offset:".48",stopColor:"#fff"}),o.jsx("stop",{offset:".85",stopColor:d}),o.jsx("stop",{offset:"1",stopColor:"#fff"})]}),o.jsx("g",{id:i+"-mark",transform:"scale(7.3) translate(-12 -12)",children:o.jsx(Id,{code:n})})]}),o.jsxs("g",{"data-rim":t?"":void 0,transform:e?void 0:"scale(-1 1)",children:[o.jsx("path",{d:"M0-100H22A100 100 0 0 1 22 100H0Z",fill:r("side"),stroke:a,strokeWidth:".85"}),o.jsx("path",{d:yc,stroke:a,strokeWidth:"1.5",opacity:".66"}),o.jsx("path",{d:yc,transform:"translate(0 1.25)",stroke:d,strokeWidth:".8",opacity:".65"})]}),o.jsx("circle",{r:"100",fill:r("rim"),stroke:l,strokeWidth:".9"}),o.jsx("circle",{r:"97.5",fill:"none",stroke:d,strokeWidth:"1.5"}),o.jsx("circle",{r:"91.5",fill:a,stroke:l,strokeWidth:"2"}),o.jsx("circle",{r:"89.5",fill:r("face"),stroke:r("rim"),strokeWidth:"3.5"}),o.jsx("circle",{r:"84.5",fill:"none",stroke:d,opacity:".65",strokeWidth:"3.3",strokeDasharray:"1.2 4.33"}),o.jsx("circle",{r:"80",fill:"none",stroke:d,opacity:".38"}),o.jsx("path",{d:"M-73-34A81 81 0 0 1 50-63Q3-29-73-34",fill:"#fff",opacity:".11"}),o.jsxs("g",{"data-symbol":t&&n==="BTC"?"":void 0,transform:n==="BTC"&&e?"rotate(-12)":void 0,children:[o.jsx("use",{href:"#"+i+"-mark",x:"1",y:"5",fill:a,color:a,opacity:".42"}),o.jsx("use",{href:"#"+i+"-mark",y:"2.7",fill:d,color:d}),o.jsx("use",{href:"#"+i+"-mark",fill:r("ivory"),color:"#fff"})]})]})}function x1({from:n,to:e}){return o.jsxs("svg",{className:"cw-trade-art",viewBox:"0 0 316 160",fill:"none","aria-hidden":"true",children:[o.jsx(No,{code:n}),o.jsx(No,{code:e,front:!0})]})}function v1({from:n,to:e}){const t=M.useRef(null),i=M.useRef(null),[r]=M.useState(()=>[n,e]),[s,a]=M.useState(e);M.useLayoutEffect(()=>(i.current=g1(t.current,r[0],r[1],a),()=>i.current.destroy()),[r]),M.useLayoutEffect(()=>i.current.change(n),[n]);const l=s===r[1]?r:[r[1],r[0]];return o.jsx("svg",{ref:t,className:"cw-trade-art",viewBox:"0 0 316 160",fill:"none","aria-hidden":"true",children:l.map(c=>o.jsx(No,{moving:!0,code:c,front:c===r[1]},c))})}const Rt={USDT:{precision:6,price:1,balance:"3200",initial:"800"},BTC:{precision:8,price:64e3,balance:"0.05",initial:"0.0125"},ETH:{precision:8,price:3200,balance:"1",initial:"0.25"}},_1=Object.keys(Rt),Fd="7.29",Qs=n=>n==="CNY"?2:Rt[n].precision,zr=n=>10n**BigInt(Qs(n));function ea(n,e){if(!/^\d{1,9}(\.\d*)?$/.test(n))return null;const[t,i=""]=n.split(".");return i.length>Qs(e)?null:BigInt(t+i.padEnd(Qs(e),"0"))}function ta(n,e){const t=Qs(e),i=n.toString().padStart(t+1,"0"),r=i.slice(-t).replace(/0+$/,"");return i.slice(0,-t)+(r?"."+r:"")}function Dd(n,e){const[t,i=""]=n.split("."),r=i.padEnd(e==="CNY"?2:0,"0");return t.replace(/\B(?=(\d{3})+(?!\d))/g,",")+(r?"."+r:"")}function y1(n,e,t){if(!Object.hasOwn(Rt,e)||!Object.hasOwn(Rt,t)||e===t)return{error:"pair"};const i=ea(n,e);if(i===null||i===0n)return{error:"invalid"};if(i>ea(Rt[e].balance,e))return{error:"balance"};const r=i*BigInt(Rt[e].price)*zr(t)/(BigInt(Rt[t].price)*zr(e));return r?{from:e,to:t,debit:ta(i,e),credit:ta(r,t)}:{error:"small"}}function Mc(n,e){const[t,i]=Rt[n].price>Rt[e].price?[n,e]:[e,n];return"1 "+t+" = "+Dd(String(Rt[t].price/Rt[i].price),i)+" "+i}function M1(n,e,t){const i=ea(n,e?"CNY":"USDT");if(i===null||i===0n)return{error:"invalid"};const r=ea(Fd,"CNY"),s=e?i*zr("USDT")/r:i,a=e?i:(i*r+zr("USDT")/2n)/zr("USDT");if(a<10000n||a>5000000n)return{error:"limit"};const l=ta(a,"CNY"),c=ta(s,"USDT");return t?{from:"CNY",to:"USDT",debit:l,credit:c}:{from:"USDT",to:"CNY",debit:c,credit:l}}const Ai="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20115.892%20140'%20fill='%235227ff'%3e%3cpath%20d='M45.3916%2084.7734C45.3916%2090.0899%2049.6815%2094.4002%2054.9736%2094.4004H115.892V140H54.9736C24.6126%20140%200%20115.274%200%2084.7734V45H45.3916V84.7734Z'/%3e%3cpath%20d='M115.892%2045H45.3916V0H115.892V45Z'/%3e%3c/svg%3e",zl=n=>(e,t)=>n?t:e,sr=(n,e)=>Dd(n,e)+" "+e;function Ud({en:n,swap:e=!1,from:t,to:i,children:r}){const s=zl(n),a=e?"cw-swap":"cw-quick";return o.jsxs("section",{className:"cw-trade "+a,"aria-labelledby":a+"-title",children:[o.jsxs("div",{className:"cw-trade-copy",children:[e?o.jsx(v1,{from:t,to:i},[t,i].sort().join("-")):o.jsx(x1,{from:t,to:i},t+i),o.jsxs("div",{className:"cw-trade-caption",children:[o.jsx("img",{src:Ai,alt:""}),"CoinW ",o.jsx("span",{children:"/"}),e?s("个人设计概念","Independent concept"):s("基于原稿的交互重构","Interaction redesign")]}),o.jsx("h2",{id:a+"-title",children:e?s("币币闪兑","Convert"):s("C2C 快捷买卖","C2C Express")}),o.jsx("p",{children:e?s("将汇率、预计到账数量和有效期放在同一页，方便用户在报价到期前核对兑换信息。","The quote shows the rate, expected amount and time left."):s("按金额和支付方式匹配商家。买家标记付款后，卖家需核实到账才能放币。","Match by amount and payment method. Buyers mark payments as sent. Sellers verify receipt before releasing USDT.")})]}),o.jsxs("div",{className:"cw-trade-panel",children:[o.jsxs("div",{className:"ct-panel-brand",children:[o.jsxs("span",{children:[o.jsx("img",{src:Ai,alt:""}),"CoinW"]}),o.jsx("span",{children:s("交互演示 · 不涉及真实资金","Demo only · No real funds")})]}),r]})]})}function hn({label:n,children:e}){return o.jsxs("div",{className:"ct-line",children:[o.jsx("span",{children:n}),o.jsx("strong",{children:e})]})}function kd({label:n,value:e,setValue:t,error:i,code:r}){return o.jsx("input",{type:"text",inputMode:"decimal",autoComplete:"off","aria-label":n,"aria-invalid":!!i,value:e,placeholder:"0.00",maxLength:18,className:e.length>10?"ct-long":e.length>7?"ct-mid":"",onFocus:s=>s.target.select(),onChange:s=>{const a=s.target.value.trim(),l=(/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(a)?a.replaceAll(",",""):a.replace(/[,，。]/g,".")).replace(/^\./,"0.");/^\d*\.?\d*$/.test(l)&&t(l)},"data-unit":r})}function Od({t:n,error:e}){const t={invalid:n("请输入有效金额，并检查小数位数","Check the amount and decimal places"),balance:n("超出可用余额","Amount exceeds balance"),limit:n("请输入 100 至 50,000 CNY 等值金额","Enter the equivalent of 100 to 50,000 CNY"),small:n("金额过小，请增加兑换数量","Amount is too small to convert")};return o.jsx("span",{className:"ct-error",role:"alert",children:t[e]})}function mi({children:n,onClick:e,disabled:t}){return o.jsx("button",{className:"ct-submit",type:e?"button":"submit",onClick:e,disabled:t,children:n})}function na({t:n,back:e,children:t}){return o.jsxs("h3",{className:"ct-heading",children:[e&&o.jsx("button",{type:"button",onClick:e,"aria-label":n("返回修改","Edit details"),children:o.jsx(ih,{})}),t]})}function Bd({quote:n}){return o.jsxs("div",{className:"ct-summary",children:[o.jsxs("span",{children:[o.jsx(Zr,{code:n.from}),sr(n.debit,n.from)]}),o.jsx(Rd,{"aria-hidden":"true"}),o.jsxs("span",{children:[o.jsx(Zr,{code:n.to}),sr(n.credit,n.to)]})]})}function Hd({done:n,children:e}){return o.jsxs("div",{className:"ct-state",role:"status",children:[o.jsx("div",{className:"ct-stamp"+(n?" ct-success":""),"aria-hidden":"true",children:n?o.jsx(Pl,{weight:"bold"}):o.jsx(Hl,{weight:"bold"})}),o.jsx("h3",{children:e})]})}function zd({t:n,onClick:e}){return o.jsxs(mi,{onClick:e,children:[o.jsx(Pd,{}),n("重新体验","Try again")]})}function Vd(n,e,t,i){M.useEffect(()=>{if(!e)return;const r=setTimeout(()=>i(e),t);return()=>clearTimeout(r)},[n,e,t,i])}function b1({en:n}){const e=zl(n),[t,i]=M.useState("edit"),[r,s]=M.useState(!0),[a,l]=M.useState(!0),[c,d]=M.useState("1458"),[u,h]=M.useState("bank"),[f,m]=M.useState(!1),x=M1(c,a,r),v=a?"CNY":"USDT",g=a?"USDT":"CNY",p=a===r?x.credit:x.debit,b=r?e("付款方式","Pay with"):e("收款方式","Receive via"),_={bank:e("银行卡","Bank transfer"),ali:e("支付宝","Alipay"),wx:e("微信支付","WeChat Pay")},y=r?e("买入","Buy"):e("卖出","Sell"),R="1 USDT = "+Fd+" CNY",E=t==="done",A=t==="waiting",C=t==="check";Vd(t,A?r?"done":"check":null,2400,i);function S(N){N!==a&&(d(p??""),l(N))}function w(){m(!1),i("edit")}const B=o.jsxs(hn,{label:r?e("卖家","Seller"):e("买家","Buyer"),children:[r?"Atlas":"Nova"," · ",e("模拟商家","Demo merchant")]});return o.jsx(Ud,{en:n,from:r?"CNY":"USDT",to:r?"USDT":"CNY",children:t==="edit"?o.jsxs("form",{className:"ct-sheet",onSubmit:N=>{N.preventDefault(),x.error||i("review")},children:[o.jsxs("div",{className:"ct-side",role:"group","aria-label":e("交易方向","Trade side"),children:[[!0,!1].map(N=>o.jsx("button",{type:"button","aria-pressed":r===N,onClick:()=>s(N),children:N?e("买入","Buy"):e("卖出","Sell")},String(N))),o.jsxs("span",{children:[o.jsx(Zr,{code:"USDT"}),"USDT"]})]}),o.jsxs("div",{className:"ct-entry",children:[o.jsx("div",{className:"ct-tabs",children:[!0,!1].map(N=>o.jsx("button",{type:"button","aria-pressed":a===N,onClick:()=>S(N),children:N?e("按金额","By amount"):e("按数量","By quantity")},String(N)))}),o.jsxs("div",{className:"ct-value",children:[o.jsx(kd,{label:y+" · "+v,value:c,setValue:d,code:v,error:x.error}),o.jsxs("span",{children:[o.jsx(Zr,{code:v}),v]})]}),o.jsx("div",{className:"ct-estimate","aria-live":"polite",children:x.error?o.jsx(Od,{t:e,error:x.error}):o.jsx(hn,{label:a===r?e("预计收到","You receive"):e("预计支付","You pay"),children:sr(p,g)})})]}),o.jsxs("div",{className:"ct-facts",children:[o.jsx(hn,{label:e("参考单价","Unit price"),children:R}),o.jsx(hn,{label:b,children:o.jsxs("label",{className:"ct-select",children:[o.jsx("i",{"data-method":u}),_[u],o.jsx(Bl,{}),o.jsx("select",{"aria-label":b,value:u,onChange:N=>h(N.target.value),children:Object.entries(_).map(([N,H])=>o.jsx("option",{value:N,children:H},N))})]})})]}),o.jsx(mi,{disabled:!!x.error,children:e("匹配商家","Find a merchant")})]}):o.jsxs("div",{className:"ct-sheet",children:[t==="review"?o.jsx(na,{t:e,back:w,children:r?e("确认买入订单","Review purchase"):e("确认卖出订单","Review sale")}):t==="pay"?o.jsx(na,{t:e,back:w,children:e("向卖家付款","Pay the seller")}):o.jsx(Hd,{done:E,children:E?r?e("已收到 USDT","USDT received"):e("已放币，卖出完成","USDT released"):C?e("买家已标记付款","Buyer marked as paid"):r?e("等待卖家放币","Waiting for release"):e("等待买家付款","Awaiting payment")}),o.jsx(Bd,{quote:x}),o.jsxs("div",{className:"ct-facts",children:[B,o.jsx(hn,{label:b,children:_[u]}),o.jsx(hn,{label:e("订单单价","Unit price"),children:R})]}),E?o.jsx(zd,{t:e,onClick:w}):t==="pay"?o.jsxs("div",{className:"ct-release",children:[o.jsx("p",{children:e("此处模拟法币付款，无需转账。","Simulated payment. No transfer is needed.")}),o.jsx(mi,{onClick:()=>i("waiting"),children:e("模拟付款并通知卖家","Simulate payment and notify seller")})]}):A?o.jsx("div",{className:"ct-busy",role:"status",children:r?e("已标记付款，等待卖家核实收款","Payment marked as sent. Seller verifying receipt."):e("订单已生成，正在模拟买家付款","Order placed. Simulating buyer payment.")}):C?o.jsxs("div",{className:"ct-release",children:[o.jsxs("label",{children:[o.jsx("input",{type:"checkbox",checked:f,onChange:N=>m(N.target.checked)}),o.jsxs("span",{children:[e("已核实收款账户到账 ","I verified the deposit of "),sr(x.credit,"CNY")]})]}),o.jsx(mi,{disabled:!f,onClick:()=>i("done"),children:e("确认放币","Release USDT")})]}):o.jsx(mi,{onClick:()=>i(r?"pay":"waiting"),children:r?e("确认买入","Confirm purchase"):e("确认卖出","Confirm sale")})]},t)})}function bc({code:n,onPick:e,label:t}){return o.jsxs("label",{className:"ct-select",children:[o.jsx(Zr,{code:n}),o.jsx("span",{className:"ct-ticker",children:n}),o.jsx(Bl,{weight:"bold"}),o.jsx("select",{"aria-label":t,value:n,onChange:i=>e(i.target.value),children:_1.map(i=>o.jsx("option",{value:i,children:i},i))})]})}function S1({en:n}){var E;const e=zl(n),[t,i]=M.useState("USDT"),[r,s]=M.useState("BTC"),[a,l]=M.useState(Rt.USDT.initial),[c,d]=M.useState("edit"),u=M.useRef(0),[h,f]=M.useState(0),m=y1(a,t,r),x=c==="review",v=c==="done";Vd(c,c==="processing"?"done":null,1800,d);function g(){i(r),s(t),l(m.credit??Rt[r].initial)}function p(A,C){if(A===(C?r:t))return g();C?(i(A),l(Rt[A].initial)):s(A)}function b(){m.error||(u.current=Date.now()+15e3,f(15),d("review"))}M.useEffect(()=>{if(!x||!h)return;const C=setInterval(()=>f(Math.max(0,Math.ceil((u.current-Date.now())/1e3))),200);return()=>clearInterval(C)},[x,h>0]);function _(){if(Date.now()>=u.current){f(0);return}d("processing")}const y=e("支付","From"),R=e("预计收到","You receive");return o.jsx(Ud,{en:n,swap:!0,from:t,to:r,children:c==="edit"?o.jsxs("form",{className:"ct-sheet",onSubmit:A=>{A.preventDefault(),b()},children:[o.jsx(na,{t:e,children:e("闪兑","Convert")}),o.jsxs("div",{className:"ct-pair",children:[o.jsxs("div",{className:"ct-asset",children:[o.jsxs("div",{className:"ct-label",children:[o.jsx("span",{children:y}),o.jsxs("button",{type:"button",onClick:()=>l(Rt[t].balance),children:[o.jsx(Ld,{}),sr(Rt[t].balance,t)," ",o.jsx("b",{children:e("全部","Max")})]})]}),o.jsxs("div",{className:"ct-value",children:[o.jsx(kd,{value:a,setValue:l,label:y+" · "+t,code:t,error:m.error}),o.jsx(bc,{label:e("支付币种","From asset"),code:t,onPick:A=>p(A,!0)})]})]}),o.jsx("button",{type:"button",className:"ct-reverse","aria-label":e("对调币种","Reverse pair"),onClick:g,children:o.jsx(Td,{weight:"bold"})}),o.jsxs("div",{className:"ct-asset",children:[o.jsx("span",{className:"ct-label",children:R}),o.jsxs("div",{className:"ct-value",children:[o.jsx("output",{"aria-live":"polite",className:((E=m.credit)==null?void 0:E.length)>8?"ct-mid":"",children:m.credit??"0.00"}),o.jsx(bc,{label:e("接收币种","To asset"),code:r,onPick:A=>p(A,!1)})]})]})]}),o.jsx("div",{className:"ct-facts",children:m.error?o.jsx(Od,{error:m.error,t:e}):o.jsx(hn,{label:e("参考汇率","Indicative rate"),children:Mc(t,r)})}),o.jsx(mi,{disabled:!!m.error,children:e("获取报价","Get quote")})]}):o.jsxs("div",{className:"ct-sheet",children:[x?o.jsx(na,{t:e,back:()=>d("edit"),children:e("确认兑换","Review conversion")}):o.jsx(Hd,{done:v,children:v?e("兑换完成","Conversion complete"):e("兑换处理中","Converting assets")}),o.jsx(Bd,{quote:m}),o.jsxs("div",{className:"ct-facts",children:[o.jsx(hn,{label:e("兑换汇率","Exchange rate"),children:Mc(t,r)}),o.jsx(hn,{label:v?e("实际到账","Received"):e("预计到账","You receive"),children:sr(m.credit,r)}),x&&o.jsxs("div",{className:"ct-expiry","data-expired":!h,children:[o.jsxs(hn,{label:e("报价有效期","Quote valid for"),children:[o.jsx(Hl,{}),h?h+" s":e("报价已过期","Quote expired")]}),o.jsx("div",{children:o.jsx("i",{style:{width:h/15*100+"%"}})})]})]}),x?o.jsx(mi,{onClick:h?_:b,children:h?e("确认兑换","Confirm conversion"):e("重新获取报价","Refresh quote")}):v?o.jsx(zd,{t:e,onClick:()=>d("edit")}):o.jsx("div",{className:"ct-busy",children:e("正在按确认的报价兑换","Applying your confirmed quote")})]},c)})}function w1({en:n}){return o.jsxs(o.Fragment,{children:[o.jsx(b1,{en:n}),o.jsx(S1,{en:n})]})}const Pa="/mimo_portfolio/assets/platform-DKaAZeT5.png",E1="/mimo_portfolio/assets/platform-CGeBcily.webp",Na=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,Sc=55,A1=390,Ia=[["ORDER","WAIT "],["PAID ","WAIT "],["PAID ","CHECK"],["DONE ","DONE "]],wc=[[[438,132,56,95],[499,137,61,97],[565,141,63,99],[634,147,66,99],[706,151,70,102]],[[438,243,56,98],[499,249,61,100],[565,255,63,101],[634,262,66,101],[706,269,70,104]]],C1=[["买家下单，等待付款","Order placed. Awaiting payment."],["买家标记已付款","Buyer marked the order paid."],["买家已付款，卖家核实到账","Payment marked. The seller checks their account."],["卖家核实到账，放币完成","Receipt verified. The seller released the assets."]];function T1({en:n}){const e=M.useRef(null),[t,i]=M.useState(()=>Qr!=="fast"||matchMedia("(max-width:740px)").matches?E1:Pa),[r,s]=M.useState(()=>t===Pa||new URLSearchParams(location.search).get("at")==="board"),[a,l]=M.useState(!1);M.useEffect(()=>{if(r)return;const m=new IntersectionObserver(([v])=>{v.isIntersecting&&(s(!0),m.disconnect())},{rootMargin:"220px 0px"});m.observe(e.current);const x=setTimeout(()=>s(!0),3200);return()=>{clearTimeout(x),m.disconnect()}},[r]);const[[c,d],u]=M.useState(()=>Na()?[2,2]:[0,0]),[h,f]=M.useState(!1);return M.useEffect(()=>{if(!a||Na()||h)return;let m=[];const x=new IntersectionObserver(([v])=>{!v.isIntersecting||v.intersectionRatio<.37||(x.disconnect(),u([0,0]),m=[550,1230,4650,6850].map((g,p)=>setTimeout(()=>{const b=[1,2,3,2][p];u(([,_])=>[_,b])},g)))},{threshold:[0,.38]});return x.observe(e.current),()=>{x.disconnect(),m.forEach(clearTimeout)}},[h,a]),M.useEffect(()=>{if(c===d)return;const m=()=>u(v=>v[1]===d?[d,d]:v),x=setTimeout(m,A1+Sc*(wc[0].length-1)+40);return document.addEventListener("visibilitychange",m),()=>{clearTimeout(x),document.removeEventListener("visibilitychange",m)}},[c,d]),o.jsxs("button",{className:"cw-plate cw-platform",ref:e,disabled:!a,style:{visibility:a?"visible":"hidden"},onClick:()=>{f(!0);const m=(d+1)%Ia.length;u([Na()?m:d,m])},"aria-label":C1[d][n?1:0]+(n?" Next state":"，查看下一个状态"),children:[o.jsx("img",{src:r?t:void 0,alt:"",draggable:"false",fetchPriority:r&&!a?"high":"auto",onLoad:()=>l(!0),onError:()=>i(Pa)}),wc.map((m,x)=>m.map(([v,g,p,b],_)=>{const y=Ia[c][x][_],R=Ia[d][x][_];return o.jsxs("span",{className:"cw-cell row"+x,style:{left:v/8.8+"%",top:g/4.95+"%",width:p/8.8+"%",height:b/4.95+"%","--delay":_*Sc+"ms"},children:[o.jsx("i",{className:"cw-letter",children:R}),y!==R&&o.jsxs(Qe.Fragment,{children:[o.jsx("span",{className:"cw-half upper",children:o.jsx("i",{children:y})}),o.jsx("span",{className:"cw-half lower old",children:o.jsx("i",{children:y})}),o.jsx("span",{className:"cw-half lower new",children:o.jsx("i",{children:R})})]},d)]},x+"-"+_)}))]})}function R1({en:n}){return o.jsxs("section",{className:"cw-spread cw-otc",children:[o.jsx(T1,{en:n}),o.jsxs("div",{className:"cw-type",children:[o.jsx("h2",{children:n?"Peer-to-peer trading":"场外交易"}),o.jsx("h3",{children:n?o.jsxs(o.Fragment,{children:["Paid by the buyer.",o.jsx("br",{}),"Received by the seller?"]}):o.jsxs(o.Fragment,{children:["买家已付款，",o.jsx("br",{}),"卖家收到了吗？"]})})]})]})}const pn={width:85.6,height:53.98},L1=(10.25+19.87)/2,Vl=(19.23+28.55)/2,ia=12.6,Io=11.4,Ji={left:L1-ia/2,top:Vl-Io/2,width:ia,height:Io},P1={left:Ji.left/pn.width*100+"%",top:Ji.top/pn.height*100+"%",width:Ji.width/pn.width*100+"%",height:Ji.height/pn.height*100+"%"},N1=Vl/pn.height*100+"%",I1="0 0 "+ia*10+" "+Io*10,Ec=[[[2,2],[32,2],[44,17],[44,30.5],[2,30.5]],[[2,32.7],[44,32.7],[44,55.9],[2,55.9]],[[2,58.1],[44,58.1],[44,81.3],[2,81.3]],[[2,83.5],[44,83.5],[44,97],[32,112],[2,112]]],F1=[...Ec,...Ec.map(n=>n.map(([e,t])=>[ia*10-e,t]))],ra=115.892,jd=140,Gd=.6,Fa=(Ji.height+Gd*2)/pn.height*630/45,Wd=[[{x:(Ji.left-Gd)/pn.width*1e3+(ra/2-45.3916)*Fa,y:Vl/pn.height*630+(jd/2-22.5)*Fa,scale:Fa}],[{x:500,y:315,scale:2.82}],[{x:732,y:305,scale:5.08}]],D1=Wd.map(n=>n.map(({x:e,y:t,scale:i})=>{const r=i*ra,s=i*jd,a=(e-r/2)*100/(1e3-r),l=(t-s/2)*100/(630-s);return'url("'+Ai+'") '+a+"% "+l+"% / "+r/10+"% "+s/6.3+"% no-repeat"}).join(", ")),[,[Da]]=Wd,U1={"--field-x":(Da.x-ra/2*Da.scale)/10+"%","--field-width":ra*Da.scale/10+"%"},k1=[["瓷白","Porcelain"],["钛银","Titanium"],["曜石黑","Obsidian"]],O1=["1024","0618","2017"];function Ac({lip:n=!1}){const e=n?173:305;return o.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 400 "+e,preserveAspectRatio:"none",children:[o.jsx("rect",{x:"11",y:"11",width:"378",height:e-22,rx:n?12:17,stroke:"#030307",strokeWidth:"2.85",fill:"none"}),o.jsx("rect",{x:"11",y:"10.5",width:"378",height:e-22,rx:n?12:17,stroke:"#7a777e",strokeWidth:"1.55",strokeDasharray:"5.6 4.1",strokeLinecap:"round",fill:"none"})]})}const B1=[["#898c97","#fffbef","#dad8d1","#818692","#f9fbff","#a2a5af"],["#9397a6","#f9fbff","#c5c8d1","#9093a3","#f8faff","#bcc4d0"],["#837e76","#f7f0df","#c2bdaf","#88837e","#f4eee0","#aca89f"]];function H1({i:n}){const e="bank-metal-"+n;return o.jsxs("svg",{className:"bank-chip",viewBox:I1,preserveAspectRatio:"none",style:P1,"aria-hidden":"true",children:[o.jsxs("defs",{children:[[-12,12,0].map((t,i)=>o.jsx("linearGradient",{id:e+"-"+i,gradientUnits:"userSpaceOnUse",x1:"0",y1:"5",x2:"116",y2:"99",gradientTransform:"rotate("+t+" 63 57)",children:B1[n].map((r,s)=>o.jsx("stop",{stopColor:r,offset:s/5},s))},i)),o.jsx("clipPath",{id:e+"-clip",children:o.jsx("rect",{x:"2",y:"2",width:"122",height:"110",rx:"14.5"})}),o.jsx("pattern",{id:e+"-hair",width:"2",height:"1.75",patternUnits:"userSpaceOnUse",children:o.jsx("path",{stroke:"white",strokeOpacity:".25",strokeWidth:".68",d:"M0 .45H2"})})]}),o.jsx("rect",{x:".7",y:".7",width:"124.6",height:"112.6",rx:"16",fill:"#46454e",stroke:"url(#"+e+"-2)",strokeWidth:"1.4"}),o.jsxs("g",{clipPath:"url(#"+e+"-clip)",stroke:"#fffef5",strokeOpacity:".64",strokeWidth:".52",strokeLinejoin:"round",children:[F1.map((t,i)=>o.jsx("polygon",{points:t.map(r=>r.join(",")).join(" "),fill:"url(#"+e+"-"+i%3+")"},i)),o.jsx("path",{d:"M35 2H91L80 15H46ZM46 17H80V97H46ZM46 99H80L91 112H35Z",fill:"url(#"+e+"-1)"}),o.jsx("rect",{x:"2",y:"2",width:"122",height:"110",stroke:"none",fill:"url(#"+e+"-hair)"})]})]})}function z1(n){if(n.pointerType==="touch"||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const e=n.currentTarget;if(e.getAttribute("aria-pressed")!=="true")return;const t=e.getBoundingClientRect(),i=(n.clientX-t.left)/t.width-.5,r=(n.clientY-t.top)/t.height-.5;e.style.setProperty("--ry",i*16+"deg"),e.style.setProperty("--rx",-r*17+"deg"),e.style.setProperty("--sweep",i*110+r*30+"%")}function Cc(n){for(const e of["--ry","--rx","--sweep"])n.currentTarget.style.removeProperty(e)}function V1({en:n}){const[e,t]=M.useState(!1),[i,r]=M.useState(-1),s=M.useRef(null),a=()=>{s.current.dataset.peek="done",r(-1),t(!e)};function l(c){if(!e){a();return}r(i===c?-1:c)}return M.useEffect(()=>{const c=s.current;if(e||c.dataset.peek||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const d=new IntersectionObserver(([u])=>{u.intersectionRatio<.55||(d.disconnect(),c.dataset.peek="true")},{threshold:.55});return d.observe(c),()=>d.disconnect()},[e]),o.jsx("section",{className:"cw-wallet","aria-label":"CoinCard",onKeyDown:c=>{c.key==="Escape"&&e&&(c.stopPropagation(),i<0?a():r(-1))},children:o.jsxs("div",{ref:s,className:"cw-billfold","data-open":e,"data-focus":i>=0,children:[o.jsx("div",{className:"leather",children:o.jsx(Ac,{})}),k1.map((c,d)=>o.jsxs("button",{type:"button","data-id":d,"aria-pressed":i===d,style:{"--lift":-42-13.55*d+"%","--chip-axis":N1,aspectRatio:pn.width+" / "+pn.height},className:"bank-card","aria-label":c[n?1:0]+" CoinCard",onClick:u=>{Cc(u),l(d)},onPointerMove:z1,onPointerLeave:Cc,children:[o.jsx("span",{className:"bank-metal",style:{"--foil-mask":D1[d],...d===1?U1:null},"aria-hidden":"true"}),o.jsxs("span",{className:"bank-logo",children:[d===2&&o.jsx("img",{src:Ai,alt:""}),"CoinW"]}),o.jsx("svg",{className:"bank-waves",viewBox:"0 0 24 27","aria-hidden":"true",children:[0,1,2,3].map(u=>o.jsx("path",{d:"M"+(2+u*4.95)+" "+(10.2-u*2.65)+"q"+(2.6+u*2.1)+" "+(3.3+u*2.65)+" 0 "+(6.6+u*5.3),fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeWidth:"2.05"},u))}),o.jsx(H1,{i:d}),o.jsxs("span",{className:"bank-base",children:[o.jsxs("span",{className:"bank-num",children:[o.jsx("i",{"aria-hidden":"true"}),O1[d]]}),o.jsx("span",{className:"bank-caption",children:"CoinCard"})]})]},d)),o.jsxs("button",{className:"leather leather-pocket","aria-expanded":e,type:"button","aria-label":e?n?"Close wallet":"合上卡夹":n?"Open wallet":"展开卡夹",onClick:a,children:[o.jsx(Ac,{lip:!0}),o.jsxs("span",{className:"cw-deboss",children:[o.jsx("img",{src:Ai,alt:""}),o.jsxs("span",{children:["CoinW ",o.jsx("b",{children:"Wallet"})]})]})]})]})})}const j1="/mimo_portfolio/assets/iris-DpfeEQ5g.png",G1="/mimo_portfolio/assets/miles-UNEJmqO_.png",W1="/mimo_portfolio/assets/snow-C8WGqAWf.png",Z1="/mimo_portfolio/assets/nia-BqDcOtnT.png",q1="/mimo_portfolio/assets/luca-IqYxvG0O.png",Tc="/mimo_portfolio/assets/qa-asker-PDGnH5Og.png",X1="/mimo_portfolio/assets/qa-asker-alt-Dg3fflS9.png",Y1={iris:["波动太大时我会暂停交易，等情况明朗再重新评估。","I pause when the market gets volatile and reassess when things settle."],miles:["每次复盘，我都会对照当时做决定的理由，看看哪些条件变了。","I look back at why I opened a position and check what has changed."],snow:["我会预先设定自己能承担的损失。触及上限时，我会停下来复盘。","I decide how much loss I can tolerate in advance. If I hit that limit, I stop and review."],nia:["我会提前写下自己的退出条件，复盘时再看有没有执行。","I write down my exit criteria, then check whether I followed them."],luca:["我会把盘中的波动和收盘后的变化分开记录，再检查自己的判断。","I log intraday swings and closing moves separately, then review my decisions."]};function Ua({avatar:n,question:e,person:t,answer:i,pending:r,en:s}){return o.jsxs("div",{className:"cw-qa-row",children:[o.jsxs("div",{children:[o.jsx("img",{src:n,alt:""}),o.jsx("strong",{children:e})]}),r?o.jsx("div",{className:"cw-qa-pending",children:s?"Awaiting reply · Local demo only":"等待回复 · 仅本地演示"}):o.jsxs("div",{children:[o.jsx("img",{src:t.src,alt:t.name}),o.jsx("span",{children:i})]})]})}const Rc={mine:!1,writing:!1,draft:"",posted:[]};function $1({person:n,en:e,thread:t,update:i}){const{mine:r,writing:s,draft:a,posted:l}=t,c=M.useId(),d=M.useRef(null),u=M.useRef(null);function h(m={}){i({...m,writing:!1}),requestAnimationFrame(()=>{var x;return(x=d.current)==null?void 0:x.focus({preventScroll:!0})})}function f(m){m.preventDefault(),a.trim()&&h({posted:[a.trim(),...l],draft:"",mine:!0})}return o.jsxs("div",{className:"cw-qa-sheet",children:[o.jsxs("div",{className:"cw-qa-id",children:[o.jsx("img",{src:n.src,alt:""}),o.jsx("b",{children:n.name}),o.jsx("span",{children:e?"Trader Q&A":"带单问答"})]}),s?o.jsxs("form",{className:"cw-qa-form",onSubmit:f,onKeyDown:m=>{m.key==="Escape"&&(m.stopPropagation(),m.nativeEvent.isComposing||h())},children:[o.jsx("label",{htmlFor:c,children:e?"Ask "+n.name:"向 "+n.name+" 提问"}),o.jsx("textarea",{id:c,ref:u,value:a,maxLength:100,"aria-describedby":c+"-note",placeholder:e?"What would you like to know?":"想了解交易员的哪些做法？",onChange:m=>i({draft:m.target.value})}),o.jsxs("small",{id:c+"-note",children:[e?"Local demo only. Nothing will be sent.":"仅在本页演示，不会发送给交易员。",o.jsxs("span",{children:[a.length,"/100"]})]}),o.jsxs("div",{children:[o.jsx("button",{type:"button",onClick:()=>h(),children:e?"Cancel":"取消"}),o.jsx("button",{type:"submit",disabled:!a.trim(),children:e?"Preview question":"模拟提问"})]})]}):o.jsxs(o.Fragment,{children:[o.jsxs("div",{className:"cw-qa-filter",children:[o.jsxs("button",{type:"button","aria-pressed":!r,onClick:()=>i({mine:!1}),children:[e?"All":"全部"," (",l.length+2,")"]}),o.jsxs("button",{type:"button","aria-pressed":r,onClick:()=>i({mine:!0}),children:[e?"Mine":"我的"," (",l.length+1,")"]}),o.jsxs("button",{ref:d,className:"cw-ask",type:"button",onClick:()=>{var m;rh.flushSync(()=>i({writing:!0})),(m=u.current)==null||m.focus({preventScroll:!0})},children:[o.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:o.jsx("path",{fill:"currentColor",d:"m3 15 12-12 5 5L8 20H3zM16.2 1.8a2.3 2.3 0 0 1 3.2 0l2.8 2.8a2.3 2.3 0 0 1 0 3.2l-.6.5-6-6zM1 22h22v2H1z"})}),e?"Ask":"提问"]})]}),o.jsxs("div",{className:"cw-qa-feed","aria-live":"polite",tabIndex:l.length?0:void 0,children:[l.map((m,x)=>o.jsx(Ua,{avatar:Tc,question:m,pending:!0,en:e},x)),!r&&o.jsx(Ua,{avatar:X1,person:n,question:e?"How do you handle a drawdown?":"遇到回撤，怎么做？",answer:e?n.en:n.zh}),o.jsx(Ua,{avatar:Tc,person:n,question:e?"How do you manage risk?":"风险控制措施有哪些？",answer:Y1[n.id][e?1:0]})]},r+"-"+l.length)]})]})}function K1({people:n,active:e,choose:t,en:i,ready:r}){const s=n[e],[a,l]=M.useState({});function c(d){l(u=>({...u,[s.id]:{...u[s.id]||Rc,...d}}))}return o.jsxs("section",{className:"cw-decision cw-questions","aria-labelledby":"cw-questions-title",children:[o.jsx("div",{className:"cw-qa-scene","aria-hidden":"true",children:r&&o.jsx("img",{src:s.src,alt:""},s.id)}),o.jsxs("div",{className:"cw-decision-copy",children:[o.jsxs("div",{className:"cw-eyebrow",children:[i?"New feature":"新增功能"," ",o.jsx("span",{children:"/"})," ",i?"Trader Q&A":"跟单问答"]}),o.jsx("h2",{id:"cw-questions-title",children:i?o.jsxs(o.Fragment,{children:["Evaluating risk",o.jsx("br",{})," before copying"]}):o.jsxs(o.Fragment,{children:["在跟单前",o.jsx("br",{}),"了解风控策略"]})}),o.jsx("p",{children:i?"Public replies show how traders manage drawdowns, helping users assess whether a strategy fits their risk tolerance.":"用户可直接询问交易员如何应对回撤，也可参考公开答复评估策略风险。"}),o.jsx("div",{className:"cw-qa-people",role:"group","aria-label":i?"Select a trader":"选择交易员",children:n.map((d,u)=>o.jsx("button",{type:"button","aria-pressed":e===u,"aria-label":d.name,onClick:()=>t(u),children:o.jsx("img",{alt:"",loading:e===u?"eager":"lazy",src:r?d.src:void 0})},d.id))})]}),o.jsx("div",{className:"cw-qa-stage",children:r&&o.jsx($1,{en:i,person:s,thread:a[s.id]||Rc,update:c},s.id)})]})}const ka=[{id:"iris",name:"Iris",src:j1,eye:.68,zh:"我先停一停，不加仓。",en:"I pause before adding more."},{id:"miles",name:"Miles",src:G1,eye:.67,zh:"我会再看一遍入场理由。",en:"I revisit why I entered."},{id:"snow",name:"Kai",src:W1,eye:.65,zh:"先减仓，再看走势。",en:"I trim first, then watch."},{id:"nia",name:"Nia",src:Z1,eye:.31,zh:"我按原定的止损线走。",en:"I stick to my original stop."},{id:"luca",name:"Luca",src:q1,eye:.31,zh:"我等收盘后再决定。",en:"I wait for the close."}],Zd=n=>Math.min(1,Math.max(0,n));function qd(n){return n=Zd(n),n*n*(3-2*n)}function J1(n){M.useLayoutEffect(()=>{const e=n.current,t=matchMedia("(prefers-reduced-motion: reduce)"),i=document.querySelector(".mast");let r=0,s=-1;function a(){r=0;const{top:u,height:h}=e.getBoundingClientRect(),f=(((i==null?void 0:i.offsetHeight)||0)-u)/h,m=t.matches?0:qd((f-.19)/.43),x=t.matches?1:Math.max(.37,Zd((1-f)/.733+.012)),v=m+2*(1-x);s!==v&&(s=v,e.style.setProperty("--face-height",x*100+"%"),e.style.setProperty("--fold",m.toFixed(4)),e.dataset.folding=m>=.14)}const l=()=>{r||(r=requestAnimationFrame(a))};a();const c=e.querySelector(".cw-person"),d=new ResizeObserver(u=>{for(const{target:h,contentRect:f}of u)if(h===e)l();else if(f.height){const m=Math.max(f.height,c.parentElement.clientWidth/5);e.style.setProperty("--face-scale",Math.max(1,(f.width+1)/m))}});return d.observe(e),d.observe(c),window.addEventListener("scroll",l,{passive:!0}),window.addEventListener("resize",l),t.addEventListener("change",l),()=>{cancelAnimationFrame(r),d.disconnect(),window.removeEventListener("scroll",l),window.removeEventListener("resize",l),t.removeEventListener("change",l)}},[n])}function Q1(n,e){const t=M.useRef(e),i=M.useRef(null);M.useLayoutEffect(()=>{const r=Array.from(n.current.querySelectorAll(".cw-person")),s=matchMedia("(prefers-reduced-motion:reduce)"),a=r.map((u,h)=>{const f=+(h===t.current);return{lead:f,mid:f,share:f}});let l=0,c=0;function d(u){l=0;const h=Math.min(34,Math.max(0,u-c))*.0235;c=Math.max(c,u);const f=Math.exp(-h);let m=!1;a.forEach((v,g)=>{const p=+(g===t.current),b=v.lead-p,_=v.mid-p;v.share=p+(v.share-p+h*(_+.5*h*b))*f,v.mid=p+(_+h*b)*f,v.lead=p+b*f,Math.abs(v.share-p)>25e-5&&(m=!0)}),s.matches&&(m=!1);let x=0;a.forEach((v,g)=>{m||(v.share=v.mid=v.lead=+(g===t.current));const p=r[g].style;x!==v.left&&(p.setProperty("--before",x),v.left=x),v.share!==v.drawn&&(p.setProperty("--share",v.share),p.setProperty("--answer",qd((v.share-.62)/.38)),v.drawn=v.share),x+=v.share}),m&&(l=requestAnimationFrame(d))}return d(0),i.current=()=>{l||(c=performance.now(),s.matches?d(c):l=requestAnimationFrame(d))},()=>cancelAnimationFrame(l)},[n]),M.useLayoutEffect(()=>{t.current!==e&&(t.current=e,i.current())},[e])}function Lc({who:n,en:e}){return o.jsxs(o.Fragment,{children:[o.jsx("span",{children:e?n.en:n.zh}),o.jsx("b",{children:n.name})]})}function ep({en:n,ready:e=!0}){const t=M.useRef(null),i=M.useRef(null),[r,s]=M.useState(2);J1(t),Q1(t,r);function a(u){if(u.pointerType!=="mouse"||t.current.dataset.folding==="true")return;const h=u.target.closest(".cw-person");h&&Number(h.dataset.index)!==r&&s(Number(h.dataset.index))}function l(u,h){const f={ArrowLeft:(h+4)%5,ArrowRight:(h+1)%5,Home:0,End:4}[u.key];f!=null&&(u.preventDefault(),s(f),t.current.querySelectorAll(".cw-person")[f].focus({preventScroll:!0}))}function c(u){u.pointerType==="touch"&&(i.current=[u.clientX,u.clientY])}function d(u){if(!i.current||u.pointerType!=="touch")return;const h=u.clientX-i.current[0],f=u.clientY-i.current[1];if(i.current=null,Math.abs(h)>35&&Math.abs(h)>Math.abs(f)*1.5){s((r+(h>0?4:1))%5);const m=u.currentTarget;m.dataset.drag=String(performance.now())}}return o.jsxs(o.Fragment,{children:[o.jsxs("section",{ref:t,className:"cw-follow","aria-labelledby":"cw-topic",children:[o.jsxs("header",{className:"cw-interview",children:[o.jsx("h2",{children:n?"Copy trading":"跟单交易"}),o.jsxs("h3",{id:"cw-topic",children:[n?"How do you handle a drawdown":"遇到回撤，怎么做",o.jsx("span",{children:n?"?":"？"})]})]}),o.jsx("div",{className:"cw-cast",role:"group","aria-label":n?"Trader Q&A":"交易员公开问答",onPointerDown:c,onPointerUp:d,onPointerCancel:()=>i.current=null,onPointerMove:a,onClickCapture:u=>{u.detail&&performance.now()-Number(u.currentTarget.dataset.drag||-1e3)<280&&u.stopPropagation()},children:ka.map((u,h)=>o.jsxs("button",{className:"cw-person",type:"button",style:{"--eye":u.eye,"--index":h},"data-index":h,"data-speaker":u.id,"aria-pressed":h===r,"aria-label":u.name+" · "+(n?u.en:u.zh),onKeyDown:f=>l(f,h),onClick:()=>s(h),onFocus:f=>{f.target.matches(":focus-visible")&&s(h)},children:[o.jsx("img",{src:e?u.src:void 0,alt:"",draggable:"false",decoding:"async"}),o.jsx("span",{"aria-hidden":"true",className:"cw-voice",children:o.jsx(Lc,{who:u,en:n})})]},u.id))}),o.jsx("div",{className:"cw-mobile-voice","aria-hidden":"true",children:o.jsx("span",{children:o.jsx(Lc,{who:ka[r],en:n})},r)})]}),o.jsx(K1,{en:n,people:ka,active:r,choose:s,ready:e})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jl="170",tp=0,Pc=1,np=2,Xd=1,ip=2,An=3,In=0,Ot=1,Tn=2,$n=0,nr=1,Fo=2,Nc=3,Ic=4,rp=5,fi=100,sp=101,ap=102,op=103,lp=104,cp=200,dp=201,up=202,hp=203,Do=204,Uo=205,fp=206,pp=207,mp=208,gp=209,xp=210,vp=211,_p=212,yp=213,Mp=214,ko=0,Oo=1,Bo=2,ar=3,Ho=4,zo=5,Vo=6,jo=7,Yd=0,bp=1,Sp=2,Kn=0,wp=1,Ep=2,Ap=3,Cp=4,Tp=5,Rp=6,Lp=7,$d=300,or=301,lr=302,Go=303,Wo=304,fa=306,Zo=1e3,gi=1001,qo=1002,rn=1003,Pp=1004,us=1005,mn=1006,Oa=1007,xi=1008,Fn=1009,Kd=1010,Jd=1011,qr=1012,Gl=1013,Ci=1014,Rn=1015,ts=1016,Wl=1017,Zl=1018,cr=1020,Qd=35902,eu=1021,tu=1022,nn=1023,nu=1024,iu=1025,ir=1026,dr=1027,ru=1028,ql=1029,su=1030,Xl=1031,Yl=1033,zs=33776,Vs=33777,js=33778,Gs=33779,Xo=35840,Yo=35841,$o=35842,Ko=35843,Jo=36196,Qo=37492,el=37496,tl=37808,nl=37809,il=37810,rl=37811,sl=37812,al=37813,ol=37814,ll=37815,cl=37816,dl=37817,ul=37818,hl=37819,fl=37820,pl=37821,Ws=36492,ml=36494,gl=36495,au=36283,xl=36284,vl=36285,_l=36286,Np=3200,Ip=3201,Fp=0,Dp=1,Xn="",Vt="srgb",hr="srgb-linear",pa="linear",ot="srgb",Fi=7680,Fc=519,Up=512,kp=513,Op=514,ou=515,Bp=516,Hp=517,zp=518,Vp=519,Dc=35044,Uc="300 es",Ln=2e3,sa=2001;class fr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Ct=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ba=Math.PI/180,yl=180/Math.PI;function pr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ct[n&255]+Ct[n>>8&255]+Ct[n>>16&255]+Ct[n>>24&255]+"-"+Ct[e&255]+Ct[e>>8&255]+"-"+Ct[e>>16&15|64]+Ct[e>>24&255]+"-"+Ct[t&63|128]+Ct[t>>8&255]+"-"+Ct[t>>16&255]+Ct[t>>24&255]+Ct[i&255]+Ct[i>>8&255]+Ct[i>>16&255]+Ct[i>>24&255]).toLowerCase()}function bt(n,e,t){return Math.max(e,Math.min(t,n))}function jp(n,e){return(n%e+e)%e}function Ha(n,e,t){return(1-t)*n+t*e}function Sr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function kt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Se{constructor(e=0,t=0){Se.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,t,i,r,s,a,l,c,d){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,c,d)}set(e,t,i,r,s,a,l,c,d){const u=this.elements;return u[0]=e,u[1]=r,u[2]=l,u[3]=t,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[3],c=i[6],d=i[1],u=i[4],h=i[7],f=i[2],m=i[5],x=i[8],v=r[0],g=r[3],p=r[6],b=r[1],_=r[4],y=r[7],R=r[2],E=r[5],A=r[8];return s[0]=a*v+l*b+c*R,s[3]=a*g+l*_+c*E,s[6]=a*p+l*y+c*A,s[1]=d*v+u*b+h*R,s[4]=d*g+u*_+h*E,s[7]=d*p+u*y+h*A,s[2]=f*v+m*b+x*R,s[5]=f*g+m*_+x*E,s[8]=f*p+m*y+x*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8];return t*a*u-t*l*d-i*s*u+i*l*c+r*s*d-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=u*a-l*d,f=l*c-u*s,m=d*s-a*c,x=t*h+i*f+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=h*v,e[1]=(r*d-u*i)*v,e[2]=(l*i-r*a)*v,e[3]=f*v,e[4]=(u*t-r*c)*v,e[5]=(r*s-l*t)*v,e[6]=m*v,e[7]=(i*c-d*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,l){const c=Math.cos(s),d=Math.sin(s);return this.set(i*c,i*d,-i*(c*a+d*l)+a+e,-r*d,r*c,-r*(-d*a+c*l)+l+t,0,0,1),this}scale(e,t){return this.premultiply(za.makeScale(e,t)),this}rotate(e){return this.premultiply(za.makeRotation(-e)),this}translate(e,t){return this.premultiply(za.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const za=new Ze;function lu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function aa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Gp(){const n=aa("canvas");return n.style.display="block",n}const kc={};function Fr(n){n in kc||(kc[n]=!0,console.warn(n))}function Wp(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Zp(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function qp(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const et={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(n.r=Pn(n.r),n.g=Pn(n.g),n.b=Pn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(n.r=rr(n.r),n.g=rr(n.g),n.b=rr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Xn?pa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Pn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function rr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Oc=[.64,.33,.3,.6,.15,.06],Bc=[.2126,.7152,.0722],Hc=[.3127,.329],zc=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vc=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[hr]:{primaries:Oc,whitePoint:Hc,transfer:pa,toXYZ:zc,fromXYZ:Vc,luminanceCoefficients:Bc,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:Oc,whitePoint:Hc,transfer:ot,toXYZ:zc,fromXYZ:Vc,luminanceCoefficients:Bc,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}});let Di;class Xp{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Di===void 0&&(Di=aa("canvas")),Di.width=e.width,Di.height=e.height;const i=Di.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Di}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=aa("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Pn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pn(t[i]/255)*255):t[i]=Pn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yp=0;class cu{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=pr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(Va(r[a].image)):s.push(Va(r[a]))}else s=Va(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Va(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Xp.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $p=0;class Dt extends fr{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,i=gi,r=gi,s=mn,a=xi,l=nn,c=Fn,d=Dt.DEFAULT_ANISOTROPY,u=Xn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$p++}),this.uuid=pr(),this.name="",this.source=new cu(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=d,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Se(0,0),this.repeat=new Se(1,1),this.center=new Se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Zo:e.x=e.x-Math.floor(e.x);break;case gi:e.x=e.x<0?0:1;break;case qo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Zo:e.y=e.y-Math.floor(e.y);break;case gi:e.y=e.y<0?0:1;break;case qo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null;Dt.DEFAULT_MAPPING=$d;Dt.DEFAULT_ANISOTROPY=1;class ut{constructor(e=0,t=0,i=0,r=1){ut.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,d=c[0],u=c[4],h=c[8],f=c[1],m=c[5],x=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(x+g)<.1&&Math.abs(d+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(d+1)/2,y=(m+1)/2,R=(p+1)/2,E=(u+f)/4,A=(h+v)/4,C=(x+g)/4;return _>y&&_>R?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=A/i):y>R?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=C/r):R<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(R),i=A/s,r=C/s),this.set(i,r,s,t),this}let b=Math.sqrt((g-x)*(g-x)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(h-v)/b,this.z=(f-u)/b,this.w=Math.acos((d+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Kp extends fr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:mn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Dt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let l=0;l<a;l++)this.textures[l]=s.clone(),this.textures[l].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new cu(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Jn extends Kp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class du extends Dt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jp extends Dt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=rn,this.minFilter=rn,this.wrapR=gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ns{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,l){let c=i[r+0],d=i[r+1],u=i[r+2],h=i[r+3];const f=s[a+0],m=s[a+1],x=s[a+2],v=s[a+3];if(l===0){e[t+0]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h;return}if(l===1){e[t+0]=f,e[t+1]=m,e[t+2]=x,e[t+3]=v;return}if(h!==v||c!==f||d!==m||u!==x){let g=1-l;const p=c*f+d*m+u*x+h*v,b=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const R=Math.sqrt(_),E=Math.atan2(R,p*b);g=Math.sin(g*E)/R,l=Math.sin(l*E)/R}const y=l*b;if(c=c*g+f*y,d=d*g+m*y,u=u*g+x*y,h=h*g+v*y,g===1-l){const R=1/Math.sqrt(c*c+d*d+u*u+h*h);c*=R,d*=R,u*=R,h*=R}}e[t]=c,e[t+1]=d,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const l=i[r],c=i[r+1],d=i[r+2],u=i[r+3],h=s[a],f=s[a+1],m=s[a+2],x=s[a+3];return e[t]=l*x+u*h+c*m-d*f,e[t+1]=c*x+u*f+d*h-l*m,e[t+2]=d*x+u*m+l*f-c*h,e[t+3]=u*x-l*h-c*f-d*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,l=Math.cos,c=Math.sin,d=l(i/2),u=l(r/2),h=l(s/2),f=c(i/2),m=c(r/2),x=c(s/2);switch(a){case"XYZ":this._x=f*u*h+d*m*x,this._y=d*m*h-f*u*x,this._z=d*u*x+f*m*h,this._w=d*u*h-f*m*x;break;case"YXZ":this._x=f*u*h+d*m*x,this._y=d*m*h-f*u*x,this._z=d*u*x-f*m*h,this._w=d*u*h+f*m*x;break;case"ZXY":this._x=f*u*h-d*m*x,this._y=d*m*h+f*u*x,this._z=d*u*x+f*m*h,this._w=d*u*h-f*m*x;break;case"ZYX":this._x=f*u*h-d*m*x,this._y=d*m*h+f*u*x,this._z=d*u*x-f*m*h,this._w=d*u*h+f*m*x;break;case"YZX":this._x=f*u*h+d*m*x,this._y=d*m*h+f*u*x,this._z=d*u*x-f*m*h,this._w=d*u*h-f*m*x;break;case"XZY":this._x=f*u*h-d*m*x,this._y=d*m*h-f*u*x,this._z=d*u*x+f*m*h,this._w=d*u*h+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],l=t[5],c=t[9],d=t[2],u=t[6],h=t[10],f=i+l+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(s-d)*m,this._z=(a-r)*m}else if(i>l&&i>h){const m=2*Math.sqrt(1+i-l-h);this._w=(u-c)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+d)/m}else if(l>h){const m=2*Math.sqrt(1+l-i-h);this._w=(s-d)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(c+u)/m}else{const m=2*Math.sqrt(1+h-i-l);this._w=(a-r)/m,this._x=(s+d)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(bt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,l=t._x,c=t._y,d=t._z,u=t._w;return this._x=i*u+a*l+r*d-s*c,this._y=r*u+a*c+s*l-i*d,this._z=s*u+a*d+i*c-r*l,this._w=a*u-i*l-r*c-s*d,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let l=a*e._w+i*e._x+r*e._y+s*e._z;if(l<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,l=-l):this.copy(e),l>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-l*l;if(c<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const d=Math.sqrt(c),u=Math.atan2(d,l),h=Math.sin((1-t)*u)/d,f=Math.sin(t*u)/d;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class se{constructor(e=0,t=0,i=0){se.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(jc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(jc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,l=e.z,c=e.w,d=2*(a*r-l*i),u=2*(l*t-s*r),h=2*(s*i-a*t);return this.x=t+c*d+a*h-l*u,this.y=i+c*u+l*d-s*h,this.z=r+c*h+s*u-a*d,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,l=t.y,c=t.z;return this.x=r*c-s*l,this.y=s*a-i*c,this.z=i*l-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ja.copy(this).projectOnVector(e),this.sub(ja)}reflect(e){return this.sub(ja.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(bt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ja=new se,jc=new ns;class is{constructor(e=new se(1/0,1/0,1/0),t=new se(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,l=s.count;a<l;a++)e.isMesh===!0?e.getVertexPosition(a,Kt):Kt.fromBufferAttribute(s,a),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),hs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),hs.copy(i.boundingBox)),hs.applyMatrix4(e.matrixWorld),this.union(hs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(wr),fs.subVectors(this.max,wr),Ui.subVectors(e.a,wr),ki.subVectors(e.b,wr),Oi.subVectors(e.c,wr),Vn.subVectors(ki,Ui),jn.subVectors(Oi,ki),ei.subVectors(Ui,Oi);let t=[0,-Vn.z,Vn.y,0,-jn.z,jn.y,0,-ei.z,ei.y,Vn.z,0,-Vn.x,jn.z,0,-jn.x,ei.z,0,-ei.x,-Vn.y,Vn.x,0,-jn.y,jn.x,0,-ei.y,ei.x,0];return!Ga(t,Ui,ki,Oi,fs)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,Ui,ki,Oi,fs))?!1:(ps.crossVectors(Vn,jn),t=[ps.x,ps.y,ps.z],Ga(t,Ui,ki,Oi,fs))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(_n[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_n[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_n[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_n[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_n[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_n[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_n[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_n[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_n),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const _n=[new se,new se,new se,new se,new se,new se,new se,new se],Kt=new se,hs=new is,Ui=new se,ki=new se,Oi=new se,Vn=new se,jn=new se,ei=new se,wr=new se,fs=new se,ps=new se,ti=new se;function Ga(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){ti.fromArray(n,s);const l=r.x*Math.abs(ti.x)+r.y*Math.abs(ti.y)+r.z*Math.abs(ti.z),c=e.dot(ti),d=t.dot(ti),u=i.dot(ti);if(Math.max(-Math.max(c,d,u),Math.min(c,d,u))>l)return!1}return!0}const Qp=new is,Er=new se,Wa=new se;class $l{constructor(e=new se,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Qp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Er.subVectors(e,this.center);const t=Er.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Er,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Er.copy(e.center).add(Wa)),this.expandByPoint(Er.copy(e.center).sub(Wa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const yn=new se,Za=new se,ms=new se,Gn=new se,qa=new se,gs=new se,Xa=new se;class e2{constructor(e=new se,t=new se(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=yn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yn.copy(this.origin).addScaledVector(this.direction,t),yn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Za.copy(e).add(t).multiplyScalar(.5),ms.copy(t).sub(e).normalize(),Gn.copy(this.origin).sub(Za);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ms),l=Gn.dot(this.direction),c=-Gn.dot(ms),d=Gn.lengthSq(),u=Math.abs(1-a*a);let h,f,m,x;if(u>0)if(h=a*c-l,f=a*l-c,x=s*u,h>=0)if(f>=-x)if(f<=x){const v=1/u;h*=v,f*=v,m=h*(h+a*f+2*l)+f*(a*h+f+2*c)+d}else f=s,h=Math.max(0,-(a*f+l)),m=-h*h+f*(f+2*c)+d;else f=-s,h=Math.max(0,-(a*f+l)),m=-h*h+f*(f+2*c)+d;else f<=-x?(h=Math.max(0,-(-a*s+l)),f=h>0?-s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+d):f<=x?(h=0,f=Math.min(Math.max(-s,-c),s),m=f*(f+2*c)+d):(h=Math.max(0,-(a*s+l)),f=h>0?s:Math.min(Math.max(-s,-c),s),m=-h*h+f*(f+2*c)+d);else f=a>0?-s:s,h=Math.max(0,-(a*f+l)),m=-h*h+f*(f+2*c)+d;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Za).addScaledVector(ms,f),m}intersectSphere(e,t){yn.subVectors(e.center,this.origin);const i=yn.dot(this.direction),r=yn.dot(yn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,t):this.at(l,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,l,c;const d=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return d>=0?(i=(e.min.x-f.x)*d,r=(e.max.x-f.x)*d):(i=(e.max.x-f.x)*d,r=(e.min.x-f.x)*d),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(l=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(l=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,yn)!==null}intersectTriangle(e,t,i,r,s){qa.subVectors(t,e),gs.subVectors(i,e),Xa.crossVectors(qa,gs);let a=this.direction.dot(Xa),l;if(a>0){if(r)return null;l=1}else if(a<0)l=-1,a=-a;else return null;Gn.subVectors(this.origin,e);const c=l*this.direction.dot(gs.crossVectors(Gn,gs));if(c<0)return null;const d=l*this.direction.dot(qa.cross(Gn));if(d<0||c+d>a)return null;const u=-l*Gn.dot(Xa);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,i,r,s,a,l,c,d,u,h,f,m,x,v,g){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,l,c,d,u,h,f,m,x,v,g)}set(e,t,i,r,s,a,l,c,d,u,h,f,m,x,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=l,p[13]=c,p[2]=d,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=x,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Bi.setFromMatrixColumn(e,0).length(),s=1/Bi.setFromMatrixColumn(e,1).length(),a=1/Bi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(r),d=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,m=a*h,x=l*u,v=l*h;t[0]=c*u,t[4]=-c*h,t[8]=d,t[1]=m+x*d,t[5]=f-v*d,t[9]=-l*c,t[2]=v-f*d,t[6]=x+m*d,t[10]=a*c}else if(e.order==="YXZ"){const f=c*u,m=c*h,x=d*u,v=d*h;t[0]=f+v*l,t[4]=x*l-m,t[8]=a*d,t[1]=a*h,t[5]=a*u,t[9]=-l,t[2]=m*l-x,t[6]=v+f*l,t[10]=a*c}else if(e.order==="ZXY"){const f=c*u,m=c*h,x=d*u,v=d*h;t[0]=f-v*l,t[4]=-a*h,t[8]=x+m*l,t[1]=m+x*l,t[5]=a*u,t[9]=v-f*l,t[2]=-a*d,t[6]=l,t[10]=a*c}else if(e.order==="ZYX"){const f=a*u,m=a*h,x=l*u,v=l*h;t[0]=c*u,t[4]=x*d-m,t[8]=f*d+v,t[1]=c*h,t[5]=v*d+f,t[9]=m*d-x,t[2]=-d,t[6]=l*c,t[10]=a*c}else if(e.order==="YZX"){const f=a*c,m=a*d,x=l*c,v=l*d;t[0]=c*u,t[4]=v-f*h,t[8]=x*h+m,t[1]=h,t[5]=a*u,t[9]=-l*u,t[2]=-d*u,t[6]=m*h+x,t[10]=f-v*h}else if(e.order==="XZY"){const f=a*c,m=a*d,x=l*c,v=l*d;t[0]=c*u,t[4]=-h,t[8]=d*u,t[1]=f*h+v,t[5]=a*u,t[9]=m*h-x,t[2]=x*h-m,t[6]=l*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(t2,e,n2)}lookAt(e,t,i){const r=this.elements;return Ht.subVectors(e,t),Ht.lengthSq()===0&&(Ht.z=1),Ht.normalize(),Wn.crossVectors(i,Ht),Wn.lengthSq()===0&&(Math.abs(i.z)===1?Ht.x+=1e-4:Ht.z+=1e-4,Ht.normalize(),Wn.crossVectors(i,Ht)),Wn.normalize(),xs.crossVectors(Ht,Wn),r[0]=Wn.x,r[4]=xs.x,r[8]=Ht.x,r[1]=Wn.y,r[5]=xs.y,r[9]=Ht.y,r[2]=Wn.z,r[6]=xs.z,r[10]=Ht.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],l=i[4],c=i[8],d=i[12],u=i[1],h=i[5],f=i[9],m=i[13],x=i[2],v=i[6],g=i[10],p=i[14],b=i[3],_=i[7],y=i[11],R=i[15],E=r[0],A=r[4],C=r[8],S=r[12],w=r[1],B=r[5],N=r[9],H=r[13],W=r[2],X=r[6],q=r[10],J=r[14],I=r[3],oe=r[7],me=r[11],ee=r[15];return s[0]=a*E+l*w+c*W+d*I,s[4]=a*A+l*B+c*X+d*oe,s[8]=a*C+l*N+c*q+d*me,s[12]=a*S+l*H+c*J+d*ee,s[1]=u*E+h*w+f*W+m*I,s[5]=u*A+h*B+f*X+m*oe,s[9]=u*C+h*N+f*q+m*me,s[13]=u*S+h*H+f*J+m*ee,s[2]=x*E+v*w+g*W+p*I,s[6]=x*A+v*B+g*X+p*oe,s[10]=x*C+v*N+g*q+p*me,s[14]=x*S+v*H+g*J+p*ee,s[3]=b*E+_*w+y*W+R*I,s[7]=b*A+_*B+y*X+R*oe,s[11]=b*C+_*N+y*q+R*me,s[15]=b*S+_*H+y*J+R*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],l=e[5],c=e[9],d=e[13],u=e[2],h=e[6],f=e[10],m=e[14],x=e[3],v=e[7],g=e[11],p=e[15];return x*(+s*c*h-r*d*h-s*l*f+i*d*f+r*l*m-i*c*m)+v*(+t*c*m-t*d*f+s*a*f-r*a*m+r*d*u-s*c*u)+g*(+t*d*h-t*l*m-s*a*h+i*a*m+s*l*u-i*d*u)+p*(-r*l*u-t*c*h+t*l*f+r*a*h-i*a*f+i*c*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],l=e[5],c=e[6],d=e[7],u=e[8],h=e[9],f=e[10],m=e[11],x=e[12],v=e[13],g=e[14],p=e[15],b=h*g*d-v*f*d+v*c*m-l*g*m-h*c*p+l*f*p,_=x*f*d-u*g*d-x*c*m+a*g*m+u*c*p-a*f*p,y=u*v*d-x*h*d+x*l*m-a*v*m-u*l*p+a*h*p,R=x*h*c-u*v*c-x*l*f+a*v*f+u*l*g-a*h*g,E=t*b+i*_+r*y+s*R;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=b*A,e[1]=(v*f*s-h*g*s-v*r*m+i*g*m+h*r*p-i*f*p)*A,e[2]=(l*g*s-v*c*s+v*r*d-i*g*d-l*r*p+i*c*p)*A,e[3]=(h*c*s-l*f*s-h*r*d+i*f*d+l*r*m-i*c*m)*A,e[4]=_*A,e[5]=(u*g*s-x*f*s+x*r*m-t*g*m-u*r*p+t*f*p)*A,e[6]=(x*c*s-a*g*s-x*r*d+t*g*d+a*r*p-t*c*p)*A,e[7]=(a*f*s-u*c*s+u*r*d-t*f*d-a*r*m+t*c*m)*A,e[8]=y*A,e[9]=(x*h*s-u*v*s-x*i*m+t*v*m+u*i*p-t*h*p)*A,e[10]=(a*v*s-x*l*s+x*i*d-t*v*d-a*i*p+t*l*p)*A,e[11]=(u*l*s-a*h*s-u*i*d+t*h*d+a*i*m-t*l*m)*A,e[12]=R*A,e[13]=(u*v*r-x*h*r+x*i*f-t*v*f-u*i*g+t*h*g)*A,e[14]=(x*l*r-a*v*r-x*i*c+t*v*c+a*i*g-t*l*g)*A,e[15]=(a*h*r-u*l*r+u*i*c-t*h*c-a*i*f+t*l*f)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,l=e.y,c=e.z,d=s*a,u=s*l;return this.set(d*a+i,d*l-r*c,d*c+r*l,0,d*l+r*c,u*l+i,u*c-r*a,0,d*c-r*l,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,l=t._z,c=t._w,d=s+s,u=a+a,h=l+l,f=s*d,m=s*u,x=s*h,v=a*u,g=a*h,p=l*h,b=c*d,_=c*u,y=c*h,R=i.x,E=i.y,A=i.z;return r[0]=(1-(v+p))*R,r[1]=(m+y)*R,r[2]=(x-_)*R,r[3]=0,r[4]=(m-y)*E,r[5]=(1-(f+p))*E,r[6]=(g+b)*E,r[7]=0,r[8]=(x+_)*A,r[9]=(g-b)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Bi.set(r[0],r[1],r[2]).length();const a=Bi.set(r[4],r[5],r[6]).length(),l=Bi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Jt.copy(this);const d=1/s,u=1/a,h=1/l;return Jt.elements[0]*=d,Jt.elements[1]*=d,Jt.elements[2]*=d,Jt.elements[4]*=u,Jt.elements[5]*=u,Jt.elements[6]*=u,Jt.elements[8]*=h,Jt.elements[9]*=h,Jt.elements[10]*=h,t.setFromRotationMatrix(Jt),i.x=s,i.y=a,i.z=l,this}makePerspective(e,t,i,r,s,a,l=Ln){const c=this.elements,d=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let m,x;if(l===Ln)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(l===sa)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,a,l=Ln){const c=this.elements,d=1/(t-e),u=1/(i-r),h=1/(a-s),f=(t+e)*d,m=(i+r)*u;let x,v;if(l===Ln)x=(a+s)*h,v=-2*h;else if(l===sa)x=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=2*d,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Bi=new se,Jt=new ht,t2=new se(0,0,0),n2=new se(1,1,1),Wn=new se,xs=new se,Ht=new se,Gc=new ht,Wc=new ns;class Dn{constructor(e=0,t=0,i=0,r=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],l=r[8],c=r[1],d=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(bt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,d),this._z=0);break;case"YXZ":this._x=Math.asin(-bt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,m),this._z=Math.atan2(c,d)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(bt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,d)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-bt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,d));break;case"YZX":this._z=Math.asin(bt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,d),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(l,m));break;case"XZY":this._z=Math.asin(-bt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,d),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Wc.setFromEuler(this),this.setFromQuaternion(Wc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class uu{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let i2=0;const Zc=new se,Hi=new ns,Mn=new ht,vs=new se,Ar=new se,r2=new se,s2=new ns,qc=new se(1,0,0),Xc=new se(0,1,0),Yc=new se(0,0,1),$c={type:"added"},a2={type:"removed"},zi={type:"childadded",child:null},Ya={type:"childremoved",child:null};class Gt extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:i2++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gt.DEFAULT_UP.clone();const e=new se,t=new Dn,i=new ns,r=new se(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ze}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Gt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new uu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(qc,e)}rotateY(e){return this.rotateOnAxis(Xc,e)}rotateZ(e){return this.rotateOnAxis(Yc,e)}translateOnAxis(e,t){return Zc.copy(e).applyQuaternion(this.quaternion),this.position.add(Zc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qc,e)}translateY(e){return this.translateOnAxis(Xc,e)}translateZ(e){return this.translateOnAxis(Yc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?vs.copy(e):vs.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mn.lookAt(Ar,vs,this.up):Mn.lookAt(vs,Ar,this.up),this.quaternion.setFromRotationMatrix(Mn),r&&(Mn.extractRotation(r.matrixWorld),Hi.setFromRotationMatrix(Mn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($c),zi.child=e,this.dispatchEvent(zi),zi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(a2),Ya.child=e,this.dispatchEvent(Ya),Ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($c),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,e,r2),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ar,s2,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(l=>({boxInitialized:l.boxInitialized,boxMin:l.box.min.toArray(),boxMax:l.box.max.toArray(),sphereInitialized:l.sphereInitialized,sphereRadius:l.sphere.radius,sphereCenter:l.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){const c=l.shapes;if(Array.isArray(c))for(let d=0,u=c.length;d<u;d++){const h=c[d];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const l=[];for(let c=0,d=this.material.length;c<d;c++)l.push(s(e.materials,this.material[c]));r.material=l}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){const c=this.animations[l];r.animations.push(s(e.animations,c))}}if(t){const l=a(e.geometries),c=a(e.materials),d=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),m=a(e.animations),x=a(e.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),d.length>0&&(i.textures=d),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(l){const c=[];for(const d in l){const u=l[d];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Gt.DEFAULT_UP=new se(0,1,0);Gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Qt=new se,bn=new se,$a=new se,Sn=new se,Vi=new se,ji=new se,Kc=new se,Ka=new se,Ja=new se,Qa=new se,eo=new ut,to=new ut,no=new ut;class tn{constructor(e=new se,t=new se,i=new se){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Qt.subVectors(e,t),r.cross(Qt);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Qt.subVectors(r,t),bn.subVectors(i,t),$a.subVectors(e,t);const a=Qt.dot(Qt),l=Qt.dot(bn),c=Qt.dot($a),d=bn.dot(bn),u=bn.dot($a),h=a*d-l*l;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(d*c-l*u)*f,x=(a*u-l*c)*f;return s.set(1-m-x,x,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Sn)===null?!1:Sn.x>=0&&Sn.y>=0&&Sn.x+Sn.y<=1}static getInterpolation(e,t,i,r,s,a,l,c){return this.getBarycoord(e,t,i,r,Sn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Sn.x),c.addScaledVector(a,Sn.y),c.addScaledVector(l,Sn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return eo.setScalar(0),to.setScalar(0),no.setScalar(0),eo.fromBufferAttribute(e,t),to.fromBufferAttribute(e,i),no.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(eo,s.x),a.addScaledVector(to,s.y),a.addScaledVector(no,s.z),a}static isFrontFacing(e,t,i,r){return Qt.subVectors(i,t),bn.subVectors(e,t),Qt.cross(bn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qt.subVectors(this.c,this.b),bn.subVectors(this.a,this.b),Qt.cross(bn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return tn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return tn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return tn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return tn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return tn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,l;Vi.subVectors(r,i),ji.subVectors(s,i),Ka.subVectors(e,i);const c=Vi.dot(Ka),d=ji.dot(Ka);if(c<=0&&d<=0)return t.copy(i);Ja.subVectors(e,r);const u=Vi.dot(Ja),h=ji.dot(Ja);if(u>=0&&h<=u)return t.copy(r);const f=c*h-u*d;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),t.copy(i).addScaledVector(Vi,a);Qa.subVectors(e,s);const m=Vi.dot(Qa),x=ji.dot(Qa);if(x>=0&&m<=x)return t.copy(s);const v=m*d-c*x;if(v<=0&&d>=0&&x<=0)return l=d/(d-x),t.copy(i).addScaledVector(ji,l);const g=u*x-m*h;if(g<=0&&h-u>=0&&m-x>=0)return Kc.subVectors(s,r),l=(h-u)/(h-u+(m-x)),t.copy(r).addScaledVector(Kc,l);const p=1/(g+v+f);return a=v*p,l=f*p,t.copy(i).addScaledVector(Vi,a).addScaledVector(ji,l)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Zn={h:0,s:0,l:0},_s={h:0,s:0,l:0};function io(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class st{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=jp(e,1),t=bt(t,0,1),i=bt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=io(a,s,e+1/3),this.g=io(a,s,e),this.b=io(a,s,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,t=Vt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Vt){const i=hu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pn(e.r),this.g=Pn(e.g),this.b=Pn(e.b),this}copyLinearToSRGB(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return et.fromWorkingColorSpace(Tt.copy(this),e),Math.round(bt(Tt.r*255,0,255))*65536+Math.round(bt(Tt.g*255,0,255))*256+Math.round(bt(Tt.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Tt.copy(this),t);const i=Tt.r,r=Tt.g,s=Tt.b,a=Math.max(i,r,s),l=Math.min(i,r,s);let c,d;const u=(l+a)/2;if(l===a)c=0,d=0;else{const h=a-l;switch(d=u<=.5?h/(a+l):h/(2-a-l),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=d,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Tt.copy(this),t),e.r=Tt.r,e.g=Tt.g,e.b=Tt.b,e}getStyle(e=Vt){et.fromWorkingColorSpace(Tt.copy(this),e);const t=Tt.r,i=Tt.g,r=Tt.b;return e!==Vt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Zn),this.setHSL(Zn.h+e,Zn.s+t,Zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Zn),e.getHSL(_s);const i=Ha(Zn.h,_s.h,t),r=Ha(Zn.s,_s.s,t),s=Ha(Zn.l,_s.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tt=new st;st.NAMES=hu;let o2=0;class ma extends fr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o2++}),this.uuid=pr(),this.name="",this.blending=nr,this.side=In,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Do,this.blendDst=Uo,this.blendEquation=fi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=ar,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fi,this.stencilZFail=Fi,this.stencilZPass=Fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(i.blending=this.blending),this.side!==In&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Do&&(i.blendSrc=this.blendSrc),this.blendDst!==Uo&&(i.blendDst=this.blendDst),this.blendEquation!==fi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ar&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Fc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const l in s){const c=s[l];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class fu extends ma{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=Yd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pt=new se,ys=new Se;class sn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Dc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ys.fromBufferAttribute(this,t),ys.applyMatrix3(e),this.setXY(t,ys.x,ys.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Sr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Sr(t,this.array)),t}setX(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Sr(t,this.array)),t}setY(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Sr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Sr(t,this.array)),t}setW(e,t){return this.normalized&&(t=kt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),r=kt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=kt(t,this.array),i=kt(i,this.array),r=kt(r,this.array),s=kt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Dc&&(e.usage=this.usage),e}}class pu extends sn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class mu extends sn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends sn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let l2=0;const Xt=new ht,ro=new Gt,Gi=new se,zt=new is,Cr=new is,vt=new se;class Zt extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l2++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(lu(e)?mu:pu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xt.makeRotationFromQuaternion(e),this.applyMatrix4(Xt),this}rotateX(e){return Xt.makeRotationX(e),this.applyMatrix4(Xt),this}rotateY(e){return Xt.makeRotationY(e),this.applyMatrix4(Xt),this}rotateZ(e){return Xt.makeRotationZ(e),this.applyMatrix4(Xt),this}translate(e,t,i){return Xt.makeTranslation(e,t,i),this.applyMatrix4(Xt),this}scale(e,t,i){return Xt.makeScale(e,t,i),this.applyMatrix4(Xt),this}lookAt(e){return ro.lookAt(e),ro.updateMatrix(),this.applyMatrix4(ro.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gi).negate(),this.translate(Gi.x,Gi.y,Gi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new is);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new se(-1/0,-1/0,-1/0),new se(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];zt.setFromBufferAttribute(s),this.morphTargetsRelative?(vt.addVectors(this.boundingBox.min,zt.min),this.boundingBox.expandByPoint(vt),vt.addVectors(this.boundingBox.max,zt.max),this.boundingBox.expandByPoint(vt)):(this.boundingBox.expandByPoint(zt.min),this.boundingBox.expandByPoint(zt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $l);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new se,1/0);return}if(e){const i=this.boundingSphere.center;if(zt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];Cr.setFromBufferAttribute(l),this.morphTargetsRelative?(vt.addVectors(zt.min,Cr.min),zt.expandByPoint(vt),vt.addVectors(zt.max,Cr.max),zt.expandByPoint(vt)):(zt.expandByPoint(Cr.min),zt.expandByPoint(Cr.max))}zt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)vt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(vt));if(t)for(let s=0,a=t.length;s<a;s++){const l=t[s],c=this.morphTargetsRelative;for(let d=0,u=l.count;d<u;d++)vt.fromBufferAttribute(l,d),c&&(Gi.fromBufferAttribute(e,d),vt.add(Gi)),r=Math.max(r,i.distanceToSquared(vt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new sn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),l=[],c=[];for(let C=0;C<i.count;C++)l[C]=new se,c[C]=new se;const d=new se,u=new se,h=new se,f=new Se,m=new Se,x=new Se,v=new se,g=new se;function p(C,S,w){d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,w),f.fromBufferAttribute(s,C),m.fromBufferAttribute(s,S),x.fromBufferAttribute(s,w),u.sub(d),h.sub(d),m.sub(f),x.sub(f);const B=1/(m.x*x.y-x.x*m.y);isFinite(B)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(B),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(B),l[C].add(v),l[S].add(v),l[w].add(v),c[C].add(g),c[S].add(g),c[w].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let C=0,S=b.length;C<S;++C){const w=b[C],B=w.start,N=w.count;for(let H=B,W=B+N;H<W;H+=3)p(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const _=new se,y=new se,R=new se,E=new se;function A(C){R.fromBufferAttribute(r,C),E.copy(R);const S=l[C];_.copy(S),_.sub(R.multiplyScalar(R.dot(S))).normalize(),y.crossVectors(E,S);const B=y.dot(c[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,B)}for(let C=0,S=b.length;C<S;++C){const w=b[C],B=w.start,N=w.count;for(let H=B,W=B+N;H<W;H+=3)A(e.getX(H+0)),A(e.getX(H+1)),A(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new se,s=new se,a=new se,l=new se,c=new se,d=new se,u=new se,h=new se;if(e)for(let f=0,m=e.count;f<m;f+=3){const x=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),d.fromBufferAttribute(i,g),l.add(u),c.add(u),d.add(u),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,d.x,d.y,d.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)vt.fromBufferAttribute(e,t),vt.normalize(),e.setXYZ(t,vt.x,vt.y,vt.z)}toNonIndexed(){function e(l,c){const d=l.array,u=l.itemSize,h=l.normalized,f=new d.constructor(c.length*u);let m=0,x=0;for(let v=0,g=c.length;v<g;v++){l.isInterleavedBufferAttribute?m=c[v]*l.data.stride+l.offset:m=c[v]*u;for(let p=0;p<u;p++)f[x++]=d[m++]}return new sn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Zt,i=this.index.array,r=this.attributes;for(const l in r){const c=r[l],d=e(c,i);t.setAttribute(l,d)}const s=this.morphAttributes;for(const l in s){const c=[],d=s[l];for(let u=0,h=d.length;u<h;u++){const f=d[u],m=e(f,i);c.push(m)}t.morphAttributes[l]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let l=0,c=a.length;l<c;l++){const d=a[l];t.addGroup(d.start,d.count,d.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const d in c)c[d]!==void 0&&(e[d]=c[d]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const d=i[c];e.data.attributes[c]=d.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const d=this.morphAttributes[c],u=[];for(let h=0,f=d.length;h<f;h++){const m=d[h];u.push(m.toJSON(e.data))}u.length>0&&(r[c]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const l=this.boundingSphere;return l!==null&&(e.data.boundingSphere={center:l.center.toArray(),radius:l.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const d in r){const u=r[d];this.setAttribute(d,u.clone(t))}const s=e.morphAttributes;for(const d in s){const u=[],h=s[d];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[d]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let d=0,u=a.length;d<u;d++){const h=a[d];this.addGroup(h.start,h.count,h.materialIndex)}const l=e.boundingBox;l!==null&&(this.boundingBox=l.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jc=new ht,ni=new e2,Ms=new $l,Qc=new se,bs=new se,Ss=new se,ws=new se,so=new se,Es=new se,e0=new se,As=new se;class Lt extends Gt{constructor(e=new Zt,t=new fu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const l=this.morphTargetInfluences;if(s&&l){Es.set(0,0,0);for(let c=0,d=s.length;c<d;c++){const u=l[c],h=s[c];u!==0&&(so.fromBufferAttribute(h,e),a?Es.addScaledVector(so,u):Es.addScaledVector(so.sub(t),u))}t.add(Es)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ms.copy(i.boundingSphere),Ms.applyMatrix4(s),ni.copy(e.ray).recast(e.near),!(Ms.containsPoint(ni.origin)===!1&&(ni.intersectSphere(Ms,Qc)===null||ni.origin.distanceToSquared(Qc)>(e.far-e.near)**2))&&(Jc.copy(s).invert(),ni.copy(e.ray).applyMatrix4(Jc),!(i.boundingBox!==null&&ni.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ni)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,d=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){const g=f[x],p=a[g.materialIndex],b=Math.max(g.start,m.start),_=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let y=b,R=_;y<R;y+=3){const E=l.getX(y),A=l.getX(y+1),C=l.getX(y+2);r=Cs(this,p,e,i,d,u,h,E,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let g=x,p=v;g<p;g+=3){const b=l.getX(g),_=l.getX(g+1),y=l.getX(g+2);r=Cs(this,a,e,i,d,u,h,b,_,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){const g=f[x],p=a[g.materialIndex],b=Math.max(g.start,m.start),_=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let y=b,R=_;y<R;y+=3){const E=y,A=y+1,C=y+2;r=Cs(this,p,e,i,d,u,h,E,A,C),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let g=x,p=v;g<p;g+=3){const b=g,_=g+1,y=g+2;r=Cs(this,a,e,i,d,u,h,b,_,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function c2(n,e,t,i,r,s,a,l){let c;if(e.side===Ot?c=i.intersectTriangle(a,s,r,!0,l):c=i.intersectTriangle(r,s,a,e.side===In,l),c===null)return null;As.copy(l),As.applyMatrix4(n.matrixWorld);const d=t.ray.origin.distanceTo(As);return d<t.near||d>t.far?null:{distance:d,point:As.clone(),object:n}}function Cs(n,e,t,i,r,s,a,l,c,d){n.getVertexPosition(l,bs),n.getVertexPosition(c,Ss),n.getVertexPosition(d,ws);const u=c2(n,e,t,i,bs,Ss,ws,e0);if(u){const h=new se;tn.getBarycoord(e0,bs,Ss,ws,h),r&&(u.uv=tn.getInterpolatedAttribute(r,l,c,d,h,new Se)),s&&(u.uv1=tn.getInterpolatedAttribute(s,l,c,d,h,new Se)),a&&(u.normal=tn.getInterpolatedAttribute(a,l,c,d,h,new se),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:l,b:c,c:d,normal:new se,materialIndex:0};tn.getNormal(bs,Ss,ws,f.normal),u.face=f,u.barycoord=h}return u}class mr extends Zt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],d=[],u=[],h=[];let f=0,m=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new ft(d,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2));function x(v,g,p,b,_,y,R,E,A,C,S){const w=y/A,B=R/C,N=y/2,H=R/2,W=E/2,X=A+1,q=C+1;let J=0,I=0;const oe=new se;for(let me=0;me<q;me++){const ee=me*B-H;for(let xe=0;xe<X;xe++){const Ae=xe*w-N;oe[v]=Ae*b,oe[g]=ee*_,oe[p]=W,d.push(oe.x,oe.y,oe.z),oe[v]=0,oe[g]=0,oe[p]=E>0?1:-1,u.push(oe.x,oe.y,oe.z),h.push(xe/A),h.push(1-me/C),J+=1}}for(let me=0;me<C;me++)for(let ee=0;ee<A;ee++){const xe=f+ee+X*me,Ae=f+ee+X*(me+1),j=f+(ee+1)+X*(me+1),V=f+(ee+1)+X*me;c.push(xe,Ae,V),c.push(Ae,j,V),I+=6}l.addGroup(m,I,S),m+=I,f+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ur(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Nt(n){const e={};for(let t=0;t<n.length;t++){const i=ur(n[t]);for(const r in i)e[r]=i[r]}return e}function d2(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function gu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const u2={clone:ur,merge:Nt};var h2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,f2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Wt extends ma{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=h2,this.fragmentShader=f2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=d2(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class xu extends Gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Ln}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qn=new se,t0=new Se,n0=new Se;class jt extends xu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=yl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Ba*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return yl*2*Math.atan(Math.tan(Ba*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qn.x,qn.y).multiplyScalar(-e/qn.z),qn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qn.x,qn.y).multiplyScalar(-e/qn.z)}getViewSize(e,t){return this.getViewBounds(e,t0,n0),t.subVectors(n0,t0)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Ba*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,d=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/d,r*=a.width/c,i*=a.height/d}const l=this.filmOffset;l!==0&&(s+=e*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Wi=-90,Zi=1;class p2 extends Gt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new jt(Wi,Zi,e,t);r.layers=this.layers,this.add(r);const s=new jt(Wi,Zi,e,t);s.layers=this.layers,this.add(s);const a=new jt(Wi,Zi,e,t);a.layers=this.layers,this.add(a);const l=new jt(Wi,Zi,e,t);l.layers=this.layers,this.add(l);const c=new jt(Wi,Zi,e,t);c.layers=this.layers,this.add(c);const d=new jt(Wi,Zi,e,t);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,l,c]=t;for(const d of t)this.remove(d);if(e===Ln)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const d of t)this.add(d),d.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,l,c,d,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,l),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,d),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class vu extends Dt{constructor(e,t,i,r,s,a,l,c,d,u){e=e!==void 0?e:[],t=t!==void 0?t:or,super(e,t,i,r,s,a,l,c,d,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class m2 extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new vu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:mn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new mr(5,5,5),s=new Wt({name:"CubemapFromEquirect",uniforms:ur(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ot,blending:$n});s.uniforms.tEquirect.value=t;const a=new Lt(r,s),l=t.minFilter;return t.minFilter===xi&&(t.minFilter=mn),new p2(1,10,this).update(e,a),t.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const ao=new se,g2=new se,x2=new Ze;class ui{constructor(e=new se(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ao.subVectors(i,t).cross(g2.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ao),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||x2.getNormalMatrix(e),r=this.coplanarPoint(ao).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ii=new $l,Ts=new se;class _u{constructor(e=new ui,t=new ui,i=new ui,r=new ui,s=new ui,a=new ui){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const l=this.planes;return l[0].copy(e),l[1].copy(t),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Ln){const i=this.planes,r=e.elements,s=r[0],a=r[1],l=r[2],c=r[3],d=r[4],u=r[5],h=r[6],f=r[7],m=r[8],x=r[9],v=r[10],g=r[11],p=r[12],b=r[13],_=r[14],y=r[15];if(i[0].setComponents(c-s,f-d,g-m,y-p).normalize(),i[1].setComponents(c+s,f+d,g+m,y+p).normalize(),i[2].setComponents(c+a,f+u,g+x,y+b).normalize(),i[3].setComponents(c-a,f-u,g-x,y-b).normalize(),i[4].setComponents(c-l,f-h,g-v,y-_).normalize(),t===Ln)i[5].setComponents(c+l,f+h,g+v,y+_).normalize();else if(t===sa)i[5].setComponents(l,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ii)}intersectsSprite(e){return ii.center.set(0,0,0),ii.radius=.7071067811865476,ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(ii)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Ts.x=r.normal.x>0?e.max.x:e.min.x,Ts.y=r.normal.y>0?e.max.y:e.min.y,Ts.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ts)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function yu(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function v2(n){const e=new WeakMap;function t(l,c){const d=l.array,u=l.usage,h=d.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,d,u),l.onUploadCallback();let m;if(d instanceof Float32Array)m=n.FLOAT;else if(d instanceof Uint16Array)l.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)m=n.SHORT;else if(d instanceof Uint32Array)m=n.UNSIGNED_INT;else if(d instanceof Int32Array)m=n.INT;else if(d instanceof Int8Array)m=n.BYTE;else if(d instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:f,type:m,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,d){const u=c.array,h=c.updateRanges;if(n.bindBuffer(d,l),h.length===0)n.bufferSubData(d,0,u);else{h.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<h.length;m++){const x=h[f],v=h[m];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,h[f]=v)}h.length=f+1;for(let m=0,x=h.length;m<x;m++){const v=h[m];n.bufferSubData(d,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);const c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){const u=e.get(l);(!u||u.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}const d=e.get(l);if(d===void 0)e.set(l,t(l,c));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(d.buffer,l,c),d.version=l.version}}return{get:r,remove:s,update:a}}class gr extends Zt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,l=Math.floor(i),c=Math.floor(r),d=l+1,u=c+1,h=e/l,f=t/c,m=[],x=[],v=[],g=[];for(let p=0;p<u;p++){const b=p*f-a;for(let _=0;_<d;_++){const y=_*h-s;x.push(y,-b,0),v.push(0,0,1),g.push(_/l),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<l;b++){const _=b+d*p,y=b+d*(p+1),R=b+1+d*(p+1),E=b+1+d*p;m.push(_,y,E),m.push(y,R,E)}this.setIndex(m),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.width,e.height,e.widthSegments,e.heightSegments)}}var _2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,y2=`#ifdef USE_ALPHAHASH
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
#endif`,M2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,b2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,S2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,w2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,E2=`#ifdef USE_AOMAP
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
#endif`,A2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,C2=`#ifdef USE_BATCHING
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
#endif`,T2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,R2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,L2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,P2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,N2=`#ifdef USE_IRIDESCENCE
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
#endif`,I2=`#ifdef USE_BUMPMAP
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
#endif`,F2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,D2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,U2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,k2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,O2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,B2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,H2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,z2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,V2=`#define PI 3.141592653589793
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
} // validated`,j2=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,G2=`vec3 transformedNormal = objectNormal;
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
#endif`,W2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Z2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,q2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,X2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Y2="gl_FragColor = linearToOutputTexel( gl_FragColor );",$2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,K2=`#ifdef USE_ENVMAP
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
#endif`,J2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Q2=`#ifdef USE_ENVMAP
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
#endif`,em=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tm=`#ifdef USE_ENVMAP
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
#endif`,nm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,im=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,am=`#ifdef USE_GRADIENTMAP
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
}`,om=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dm=`uniform bool receiveShadow;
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
#endif`,um=`#ifdef USE_ENVMAP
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
#endif`,hm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,fm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gm=`PhysicalMaterial material;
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
#endif`,xm=`struct PhysicalMaterial {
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
}`,vm=`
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
#endif`,_m=`#if defined( RE_IndirectDiffuse )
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
#endif`,ym=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Mm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Em=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Am=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tm=`#if defined( USE_POINTS_UV )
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
#endif`,Rm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Pm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Im=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fm=`#ifdef USE_MORPHTARGETS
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
#endif`,Dm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Um=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,zm=`#ifdef USE_NORMALMAP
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
#endif`,Vm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Wm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Zm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,qm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ym=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$m=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Km=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Qm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,e3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t3=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,n3=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,i3=`float getShadowMask() {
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
}`,r3=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s3=`#ifdef USE_SKINNING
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
#endif`,a3=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,o3=`#ifdef USE_SKINNING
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
#endif`,l3=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,c3=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,d3=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,u3=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h3=`#ifdef USE_TRANSMISSION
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
#endif`,f3=`#ifdef USE_TRANSMISSION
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
#endif`,p3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g3=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x3=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const v3=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,_3=`uniform sampler2D t2D;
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
}`,y3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M3=`#ifdef ENVMAP_TYPE_CUBE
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
}`,b3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S3=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,w3=`#include <common>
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
}`,E3=`#if DEPTH_PACKING == 3200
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
}`,A3=`#define DISTANCE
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
}`,C3=`#define DISTANCE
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
}`,T3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,R3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L3=`uniform float scale;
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
}`,P3=`uniform vec3 diffuse;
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
}`,N3=`#include <common>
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
}`,I3=`uniform vec3 diffuse;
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
}`,F3=`#define LAMBERT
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
}`,D3=`#define LAMBERT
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
}`,U3=`#define MATCAP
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
}`,k3=`#define MATCAP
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
}`,O3=`#define NORMAL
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
}`,B3=`#define NORMAL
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
}`,H3=`#define PHONG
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
}`,z3=`#define PHONG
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
}`,V3=`#define STANDARD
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
}`,j3=`#define STANDARD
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
}`,G3=`#define TOON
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
}`,W3=`#define TOON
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
}`,Z3=`uniform float size;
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
}`,q3=`uniform vec3 diffuse;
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
}`,X3=`#include <common>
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
}`,Y3=`uniform vec3 color;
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
}`,$3=`uniform float rotation;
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
}`,K3=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:_2,alphahash_pars_fragment:y2,alphamap_fragment:M2,alphamap_pars_fragment:b2,alphatest_fragment:S2,alphatest_pars_fragment:w2,aomap_fragment:E2,aomap_pars_fragment:A2,batching_pars_vertex:C2,batching_vertex:T2,begin_vertex:R2,beginnormal_vertex:L2,bsdfs:P2,iridescence_fragment:N2,bumpmap_pars_fragment:I2,clipping_planes_fragment:F2,clipping_planes_pars_fragment:D2,clipping_planes_pars_vertex:U2,clipping_planes_vertex:k2,color_fragment:O2,color_pars_fragment:B2,color_pars_vertex:H2,color_vertex:z2,common:V2,cube_uv_reflection_fragment:j2,defaultnormal_vertex:G2,displacementmap_pars_vertex:W2,displacementmap_vertex:Z2,emissivemap_fragment:q2,emissivemap_pars_fragment:X2,colorspace_fragment:Y2,colorspace_pars_fragment:$2,envmap_fragment:K2,envmap_common_pars_fragment:J2,envmap_pars_fragment:Q2,envmap_pars_vertex:em,envmap_physical_pars_fragment:um,envmap_vertex:tm,fog_vertex:nm,fog_pars_vertex:im,fog_fragment:rm,fog_pars_fragment:sm,gradientmap_pars_fragment:am,lightmap_pars_fragment:om,lights_lambert_fragment:lm,lights_lambert_pars_fragment:cm,lights_pars_begin:dm,lights_toon_fragment:hm,lights_toon_pars_fragment:fm,lights_phong_fragment:pm,lights_phong_pars_fragment:mm,lights_physical_fragment:gm,lights_physical_pars_fragment:xm,lights_fragment_begin:vm,lights_fragment_maps:_m,lights_fragment_end:ym,logdepthbuf_fragment:Mm,logdepthbuf_pars_fragment:bm,logdepthbuf_pars_vertex:Sm,logdepthbuf_vertex:wm,map_fragment:Em,map_pars_fragment:Am,map_particle_fragment:Cm,map_particle_pars_fragment:Tm,metalnessmap_fragment:Rm,metalnessmap_pars_fragment:Lm,morphinstance_vertex:Pm,morphcolor_vertex:Nm,morphnormal_vertex:Im,morphtarget_pars_vertex:Fm,morphtarget_vertex:Dm,normal_fragment_begin:Um,normal_fragment_maps:km,normal_pars_fragment:Om,normal_pars_vertex:Bm,normal_vertex:Hm,normalmap_pars_fragment:zm,clearcoat_normal_fragment_begin:Vm,clearcoat_normal_fragment_maps:jm,clearcoat_pars_fragment:Gm,iridescence_pars_fragment:Wm,opaque_fragment:Zm,packing:qm,premultiplied_alpha_fragment:Xm,project_vertex:Ym,dithering_fragment:$m,dithering_pars_fragment:Km,roughnessmap_fragment:Jm,roughnessmap_pars_fragment:Qm,shadowmap_pars_fragment:e3,shadowmap_pars_vertex:t3,shadowmap_vertex:n3,shadowmask_pars_fragment:i3,skinbase_vertex:r3,skinning_pars_vertex:s3,skinning_vertex:a3,skinnormal_vertex:o3,specularmap_fragment:l3,specularmap_pars_fragment:c3,tonemapping_fragment:d3,tonemapping_pars_fragment:u3,transmission_fragment:h3,transmission_pars_fragment:f3,uv_pars_fragment:p3,uv_pars_vertex:m3,uv_vertex:g3,worldpos_vertex:x3,background_vert:v3,background_frag:_3,backgroundCube_vert:y3,backgroundCube_frag:M3,cube_vert:b3,cube_frag:S3,depth_vert:w3,depth_frag:E3,distanceRGBA_vert:A3,distanceRGBA_frag:C3,equirect_vert:T3,equirect_frag:R3,linedashed_vert:L3,linedashed_frag:P3,meshbasic_vert:N3,meshbasic_frag:I3,meshlambert_vert:F3,meshlambert_frag:D3,meshmatcap_vert:U3,meshmatcap_frag:k3,meshnormal_vert:O3,meshnormal_frag:B3,meshphong_vert:H3,meshphong_frag:z3,meshphysical_vert:V3,meshphysical_frag:j3,meshtoon_vert:G3,meshtoon_frag:W3,points_vert:Z3,points_frag:q3,shadow_vert:X3,shadow_frag:Y3,sprite_vert:$3,sprite_frag:K3},De={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new Se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new Se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},fn={basic:{uniforms:Nt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Nt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Nt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Nt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Nt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Nt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Nt([De.points,De.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Nt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Nt([De.common,De.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Nt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Nt([De.sprite,De.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Nt([De.common,De.displacementmap,{referencePosition:{value:new se},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Nt([De.lights,De.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};fn.physical={uniforms:Nt([fn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new Se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new Se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new Se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const Rs={r:0,b:0,g:0},ri=new Dn,J3=new ht;function Q3(n,e,t,i,r,s,a){const l=new st(0);let c=s===!0?0:1,d,u,h=null,f=0,m=null;function x(b){let _=b.isScene===!0?b.background:null;return _&&_.isTexture&&(_=(b.backgroundBlurriness>0?t:e).get(_)),_}function v(b){let _=!1;const y=x(b);y===null?p(l,c):y&&y.isColor&&(p(y,1),_=!0);const R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,_){const y=x(_);y&&(y.isCubeTexture||y.mapping===fa)?(u===void 0&&(u=new Lt(new mr(1,1,1),new Wt({name:"BackgroundCubeMaterial",uniforms:ur(fn.backgroundCube.uniforms),vertexShader:fn.backgroundCube.vertexShader,fragmentShader:fn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ri.copy(_.backgroundRotation),ri.x*=-1,ri.y*=-1,ri.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ri.y*=-1,ri.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J3.makeRotationFromEuler(ri)),u.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,(h!==y||f!==y.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,m=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(d===void 0&&(d=new Lt(new gr(2,2),new Wt({name:"BackgroundMaterial",uniforms:ur(fn.background.uniforms),vertexShader:fn.background.vertexShader,fragmentShader:fn.background.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(d)),d.material.uniforms.t2D.value=y,d.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,d.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),d.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||m!==n.toneMapping)&&(d.material.needsUpdate=!0,h=y,f=y.version,m=n.toneMapping),d.layers.enableAll(),b.unshift(d,d.geometry,d.material,0,0,null))}function p(b,_){b.getRGB(Rs,gu(n)),i.buffers.color.setClear(Rs.r,Rs.g,Rs.b,_,a)}return{getClearColor:function(){return l},setClearColor:function(b,_=1){l.set(b),c=_,p(l,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(l,c)},render:v,addToRenderList:g}}function eg(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function l(w,B,N,H,W){let X=!1;const q=h(H,N,B);s!==q&&(s=q,d(s.object)),X=m(w,H,N,W),X&&x(w,H,N,W),W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(w,B,N,H),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return n.createVertexArray()}function d(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,B,N){const H=N.wireframe===!0;let W=i[w.id];W===void 0&&(W={},i[w.id]=W);let X=W[B.id];X===void 0&&(X={},W[B.id]=X);let q=X[H];return q===void 0&&(q=f(c()),X[H]=q),q}function f(w){const B=[],N=[],H=[];for(let W=0;W<t;W++)B[W]=0,N[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:N,attributeDivisors:H,object:w,attributes:{},index:null}}function m(w,B,N,H){const W=s.attributes,X=B.attributes;let q=0;const J=N.getAttributes();for(const I in J)if(J[I].location>=0){const me=W[I];let ee=X[I];if(ee===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(ee=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(ee=w.instanceColor)),me===void 0||me.attribute!==ee||ee&&me.data!==ee.data)return!0;q++}return s.attributesNum!==q||s.index!==H}function x(w,B,N,H){const W={},X=B.attributes;let q=0;const J=N.getAttributes();for(const I in J)if(J[I].location>=0){let me=X[I];me===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(me=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(me=w.instanceColor));const ee={};ee.attribute=me,me&&me.data&&(ee.data=me.data),W[I]=ee,q++}s.attributes=W,s.attributesNum=q,s.index=H}function v(){const w=s.newAttributes;for(let B=0,N=w.length;B<N;B++)w[B]=0}function g(w){p(w,0)}function p(w,B){const N=s.newAttributes,H=s.enabledAttributes,W=s.attributeDivisors;N[w]=1,H[w]===0&&(n.enableVertexAttribArray(w),H[w]=1),W[w]!==B&&(n.vertexAttribDivisor(w,B),W[w]=B)}function b(){const w=s.newAttributes,B=s.enabledAttributes;for(let N=0,H=B.length;N<H;N++)B[N]!==w[N]&&(n.disableVertexAttribArray(N),B[N]=0)}function _(w,B,N,H,W,X,q){q===!0?n.vertexAttribIPointer(w,B,N,W,X):n.vertexAttribPointer(w,B,N,H,W,X)}function y(w,B,N,H){v();const W=H.attributes,X=N.getAttributes(),q=B.defaultAttributeValues;for(const J in X){const I=X[J];if(I.location>=0){let oe=W[J];if(oe===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(oe=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(oe=w.instanceColor)),oe!==void 0){const me=oe.normalized,ee=oe.itemSize,xe=e.get(oe);if(xe===void 0)continue;const Ae=xe.buffer,j=xe.type,V=xe.bytesPerElement,k=j===n.INT||j===n.UNSIGNED_INT||oe.gpuType===Gl;if(oe.isInterleavedBufferAttribute){const P=oe.data,ie=P.stride,ve=oe.offset;if(P.isInstancedInterleavedBuffer){for(let G=0;G<I.locationSize;G++)p(I.location+G,P.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let G=0;G<I.locationSize;G++)g(I.location+G);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let G=0;G<I.locationSize;G++)_(I.location+G,ee/I.locationSize,j,me,ie*V,(ve+ee/I.locationSize*G)*V,k)}else{if(oe.isInstancedBufferAttribute){for(let P=0;P<I.locationSize;P++)p(I.location+P,oe.meshPerAttribute);w.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let P=0;P<I.locationSize;P++)g(I.location+P);n.bindBuffer(n.ARRAY_BUFFER,Ae);for(let P=0;P<I.locationSize;P++)_(I.location+P,ee/I.locationSize,j,me,ee*V,ee/I.locationSize*P*V,k)}}else if(q!==void 0){const me=q[J];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(I.location,me);break;case 3:n.vertexAttrib3fv(I.location,me);break;case 4:n.vertexAttrib4fv(I.location,me);break;default:n.vertexAttrib1fv(I.location,me)}}}}b()}function R(){C();for(const w in i){const B=i[w];for(const N in B){const H=B[N];for(const W in H)u(H[W].object),delete H[W];delete B[N]}delete i[w]}}function E(w){if(i[w.id]===void 0)return;const B=i[w.id];for(const N in B){const H=B[N];for(const W in H)u(H[W].object),delete H[W];delete B[N]}delete i[w.id]}function A(w){for(const B in i){const N=i[B];if(N[w.id]===void 0)continue;const H=N[w.id];for(const W in H)u(H[W].object),delete H[W];delete N[w.id]}}function C(){S(),a=!0,s!==r&&(s=r,d(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:C,resetDefaultState:S,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:b}}function tg(n,e,t){let i;function r(d){i=d}function s(d,u){n.drawArrays(i,d,u),t.update(u,i,1)}function a(d,u,h){h!==0&&(n.drawArraysInstanced(i,d,u,h),t.update(u,i,h))}function l(d,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,d,0,u,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x];t.update(m,i,1)}function c(d,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<d.length;x++)a(d[x],u[x],f[x]);else{m.multiDrawArraysInstancedWEBGL(i,d,0,u,0,f,0,h);let x=0;for(let v=0;v<h;v++)x+=u[v]*f[v];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l,this.renderMultiDrawInstances=c}function ng(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==nn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(A){const C=A===ts&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Fn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Rn&&!C)}function c(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=t.precision!==void 0?t.precision:"highp";const u=c(d);u!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",u,"instead."),d=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:d,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:R,maxSamples:E}}function ig(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new ui,l=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const x=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||x===null||x.length===0||s&&!g)s?u(null):d();else{const b=s?0:i,_=b*4;let y=p.clippingState||null;c.value=y,y=u(x,f,_,m);for(let R=0;R!==_;++R)y[R]=t[R];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function d(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,x){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=c.value,x!==!0||g===null){const p=m+v*4,b=f.matrixWorldInverse;l.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=m;_!==v;++_,y+=4)a.copy(h[_]).applyMatrix4(b,l),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function rg(n){let e=new WeakMap;function t(a,l){return l===Go?a.mapping=or:l===Wo&&(a.mapping=lr),a}function i(a){if(a&&a.isTexture){const l=a.mapping;if(l===Go||l===Wo)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const d=new m2(c.height);return d.fromEquirectangularTexture(n,a),e.set(a,d),a.addEventListener("dispose",r),t(d.texture,a.mapping)}else return null}}return a}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Ml extends xu{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,l=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=d*this.view.offsetX,a=s+d*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Qi=4,i0=[.125,.215,.35,.446,.526,.582],pi=20,oo=new Ml,r0=new st;let lo=null,co=0,uo=0,ho=!1;const hi=(1+Math.sqrt(5))/2,qi=1/hi,s0=[new se(-hi,qi,0),new se(hi,qi,0),new se(-qi,0,hi),new se(qi,0,hi),new se(0,hi,-qi),new se(0,hi,qi),new se(-1,1,-1),new se(1,1,-1),new se(-1,1,1),new se(1,1,1)];class a0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=c0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=l0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lo,co,uo),this._renderer.xr.enabled=ho,e.scissorTest=!1,Ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===or||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lo=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),uo=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:mn,minFilter:mn,generateMipmaps:!1,type:ts,format:nn,colorSpace:hr,depthBuffer:!1},r=o0(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=o0(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=sg(s)),this._blurMaterial=ag(s,e,t)}return r}_compileMaterial(e){const t=new Lt(this._lodPlanes[0],e);this._renderer.compile(t,oo)}_sceneToCubeUV(e,t,i,r){const l=new jt(90,1,t,i),c=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(r0),u.toneMapping=Kn,u.autoClear=!1;const m=new fu({name:"PMREM.Background",side:Ot,depthWrite:!1,depthTest:!1}),x=new Lt(new mr,m);let v=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,v=!0):(m.color.copy(r0),v=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(l.up.set(0,c[p],0),l.lookAt(d[p],0,0)):b===1?(l.up.set(0,0,c[p]),l.lookAt(0,d[p],0)):(l.up.set(0,c[p],0),l.lookAt(0,0,d[p]));const _=this._cubeSize;Ls(r,b*_,p>2?_:0,_,_),u.setRenderTarget(r),v&&u.render(x,l),u.render(e,l)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===or||e.mapping===lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=c0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=l0());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Lt(this._lodPlanes[0],s),l=s.uniforms;l.envMap.value=e;const c=this._cubeSize;Ls(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,oo)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),l=s0[(r-s-1)%s0.length];this._blur(e,s-1,s,a,l)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,l){const c=this._renderer,d=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Lt(this._lodPlanes[r],d),f=d.uniforms,m=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*pi-1),v=s/x,g=isFinite(s)?1+Math.floor(u*v):pi;g>pi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${pi}`);const p=[];let b=0;for(let A=0;A<pi;++A){const C=A/v,S=Math.exp(-C*C/2);p.push(S),A===0?b+=S:A<g&&(b+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",l&&(f.poleAxis.value=l);const{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-i;const y=this._sizeLods[r],R=3*y*(r>_-Qi?r-_+Qi:0),E=4*(this._cubeSize-y);Ls(t,R,E,3*y,2*y),c.setRenderTarget(t),c.render(h,oo)}}function sg(n){const e=[],t=[],i=[];let r=n;const s=n-Qi+1+i0.length;for(let a=0;a<s;a++){const l=Math.pow(2,r);t.push(l);let c=1/l;a>n-Qi?c=i0[a-n+Qi-1]:a===0&&(c=0),i.push(c);const d=1/(l-2),u=-d,h=1+d,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,x=6,v=3,g=2,p=1,b=new Float32Array(v*x*m),_=new Float32Array(g*x*m),y=new Float32Array(p*x*m);for(let E=0;E<m;E++){const A=E%3*2/3-1,C=E>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];b.set(S,v*x*E),_.set(f,g*x*E);const w=[E,E,E,E,E,E];y.set(w,p*x*E)}const R=new Zt;R.setAttribute("position",new sn(b,v)),R.setAttribute("uv",new sn(_,g)),R.setAttribute("faceIndex",new sn(y,p)),e.push(R),r>Qi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function o0(n,e,t){const i=new Jn(n,e,t);return i.texture.mapping=fa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ls(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function ag(n,e,t){const i=new Float32Array(pi),r=new se(0,1,0);return new Wt({name:"SphericalGaussianBlur",defines:{n:pi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function l0(){return new Wt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Kl(),fragmentShader:`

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
		`,blending:$n,depthTest:!1,depthWrite:!1})}function c0(){return new Wt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Kl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:$n,depthTest:!1,depthWrite:!1})}function Kl(){return`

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
	`}function og(n){let e=new WeakMap,t=null;function i(l){if(l&&l.isTexture){const c=l.mapping,d=c===Go||c===Wo,u=c===or||c===lr;if(d||u){let h=e.get(l);const f=h!==void 0?h.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==f)return t===null&&(t=new a0(n)),h=d?t.fromEquirectangular(l,h):t.fromCubemap(l,h),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),h.texture;if(h!==void 0)return h.texture;{const m=l.image;return d&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new a0(n)),h=d?t.fromEquirectangular(l):t.fromCubemap(l),h.texture.pmremVersion=l.pmremVersion,e.set(l,h),l.addEventListener("dispose",s),h.texture):null}}}return l}function r(l){let c=0;const d=6;for(let u=0;u<d;u++)l[u]!==void 0&&c++;return c===d}function s(l){const c=l.target;c.removeEventListener("dispose",s);const d=e.get(c);d!==void 0&&(e.delete(c),d.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function lg(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Fr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function cg(n,e,t,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);for(const x in f.morphAttributes){const v=f.morphAttributes[x];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function l(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function c(h){const f=h.attributes;for(const x in f)e.update(f[x],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const x in m){const v=m[x];for(let g=0,p=v.length;g<p;g++)e.update(v[g],n.ARRAY_BUFFER)}}function d(h){const f=[],m=h.index,x=h.attributes.position;let v=0;if(m!==null){const b=m.array;v=m.version;for(let _=0,y=b.length;_<y;_+=3){const R=b[_+0],E=b[_+1],A=b[_+2];f.push(R,E,E,A,A,R)}}else if(x!==void 0){const b=x.array;v=x.version;for(let _=0,y=b.length/3-1;_<y;_+=3){const R=_+0,E=_+1,A=_+2;f.push(R,E,E,A,A,R)}}else return;const g=new(lu(f)?mu:pu)(f,1);g.version=v;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&d(h)}else d(h);return s.get(h)}return{get:l,update:c,getWireframeAttribute:u}}function dg(n,e,t){let i;function r(f){i=f}let s,a;function l(f){s=f.type,a=f.bytesPerElement}function c(f,m){n.drawElements(i,m,s,f*a),t.update(m,i,1)}function d(f,m,x){x!==0&&(n.drawElementsInstanced(i,m,s,f*a,x),t.update(m,i,x))}function u(f,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,i,1)}function h(f,m,x,v){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)d(f[p]/a,m[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,v,0,x);let p=0;for(let b=0;b<x;b++)p+=m[b]*v[b];t.update(p,i,1)}}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=d,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function ug(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,l){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=l*(s/3);break;case n.LINES:t.lines+=l*(s/2);break;case n.LINE_STRIP:t.lines+=l*(s-1);break;case n.LINE_LOOP:t.lines+=l*s;break;case n.POINTS:t.points+=l*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function hg(n,e,t){const i=new WeakMap,r=new ut;function s(a,l,c){const d=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(l);if(f===void 0||f.count!==h){let S=function(){A.dispose(),i.delete(l),l.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();const m=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,v=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],p=l.morphAttributes.normal||[],b=l.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let y=l.attributes.position.count*_,R=1;y>e.maxTextureSize&&(R=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*R*4*h),A=new du(E,y,R,h);A.type=Rn,A.needsUpdate=!0;const C=_*4;for(let w=0;w<h;w++){const B=g[w],N=p[w],H=b[w],W=y*R*4*w;for(let X=0;X<B.count;X++){const q=X*C;m===!0&&(r.fromBufferAttribute(B,X),E[W+q+0]=r.x,E[W+q+1]=r.y,E[W+q+2]=r.z,E[W+q+3]=0),x===!0&&(r.fromBufferAttribute(N,X),E[W+q+4]=r.x,E[W+q+5]=r.y,E[W+q+6]=r.z,E[W+q+7]=0),v===!0&&(r.fromBufferAttribute(H,X),E[W+q+8]=r.x,E[W+q+9]=r.y,E[W+q+10]=r.z,E[W+q+11]=H.itemSize===4?r.w:1)}}f={count:h,texture:A,size:new Se(y,R)},i.set(l,f),l.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<d.length;v++)m+=d[v];const x=l.morphTargetsRelative?1:1-m;c.getUniforms().setValue(n,"morphTargetBaseInfluence",x),c.getUniforms().setValue(n,"morphTargetInfluences",d)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function fg(n,e,t,i){let r=new WeakMap;function s(c){const d=i.render.frame,u=c.geometry,h=e.get(c,u);if(r.get(h)!==d&&(e.update(h),r.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==d&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,d))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==d&&(f.update(),r.set(f,d))}return h}function a(){r=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:a}}class Mu extends Dt{constructor(e,t,i,r,s,a,l,c,d,u=ir){if(u!==ir&&u!==dr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ir&&(i=Ci),i===void 0&&u===dr&&(i=cr),super(null,r,s,a,l,c,u,i,d),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=l!==void 0?l:rn,this.minFilter=c!==void 0?c:rn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const bu=new Dt,d0=new Mu(1,1),Su=new du,wu=new Jp,Eu=new vu,u0=[],h0=[],f0=new Float32Array(16),p0=new Float32Array(9),m0=new Float32Array(4);function xr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=u0[r];if(s===void 0&&(s=new Float32Array(r),u0[r]=s),e!==0){i.toArray(s,0);for(let a=1,l=0;a!==e;++a)l+=t,n[a].toArray(s,l)}return s}function mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ga(n,e){let t=h0[e];t===void 0&&(t=new Int32Array(e),h0[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function pg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2fv(this.addr,e),gt(t,e)}}function gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;n.uniform3fv(this.addr,e),gt(t,e)}}function xg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4fv(this.addr,e),gt(t,e)}}function vg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;m0.set(i),n.uniformMatrix2fv(this.addr,!1,m0),gt(t,i)}}function _g(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;p0.set(i),n.uniformMatrix3fv(this.addr,!1,p0),gt(t,i)}}function yg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;f0.set(i),n.uniformMatrix4fv(this.addr,!1,f0),gt(t,i)}}function Mg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function bg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2iv(this.addr,e),gt(t,e)}}function Sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3iv(this.addr,e),gt(t,e)}}function wg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4iv(this.addr,e),gt(t,e)}}function Eg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2uiv(this.addr,e),gt(t,e)}}function Cg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3uiv(this.addr,e),gt(t,e)}}function Tg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4uiv(this.addr,e),gt(t,e)}}function Rg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(d0.compareFunction=ou,s=d0):s=bu,t.setTexture2D(e||s,r)}function Lg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||wu,r)}function Pg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Eu,r)}function Ng(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Su,r)}function Ig(n){switch(n){case 5126:return pg;case 35664:return mg;case 35665:return gg;case 35666:return xg;case 35674:return vg;case 35675:return _g;case 35676:return yg;case 5124:case 35670:return Mg;case 35667:case 35671:return bg;case 35668:case 35672:return Sg;case 35669:case 35673:return wg;case 5125:return Eg;case 36294:return Ag;case 36295:return Cg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Rg;case 35679:case 36299:case 36307:return Lg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ng}}function Fg(n,e){n.uniform1fv(this.addr,e)}function Dg(n,e){const t=xr(e,this.size,2);n.uniform2fv(this.addr,t)}function Ug(n,e){const t=xr(e,this.size,3);n.uniform3fv(this.addr,t)}function kg(n,e){const t=xr(e,this.size,4);n.uniform4fv(this.addr,t)}function Og(n,e){const t=xr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Bg(n,e){const t=xr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Hg(n,e){const t=xr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function zg(n,e){n.uniform1iv(this.addr,e)}function Vg(n,e){n.uniform2iv(this.addr,e)}function jg(n,e){n.uniform3iv(this.addr,e)}function Gg(n,e){n.uniform4iv(this.addr,e)}function Wg(n,e){n.uniform1uiv(this.addr,e)}function Zg(n,e){n.uniform2uiv(this.addr,e)}function qg(n,e){n.uniform3uiv(this.addr,e)}function Xg(n,e){n.uniform4uiv(this.addr,e)}function Yg(n,e,t){const i=this.cache,r=e.length,s=ga(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||bu,s[a])}function $g(n,e,t){const i=this.cache,r=e.length,s=ga(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||wu,s[a])}function Kg(n,e,t){const i=this.cache,r=e.length,s=ga(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Eu,s[a])}function Jg(n,e,t){const i=this.cache,r=e.length,s=ga(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Su,s[a])}function Qg(n){switch(n){case 5126:return Fg;case 35664:return Dg;case 35665:return Ug;case 35666:return kg;case 35674:return Og;case 35675:return Bg;case 35676:return Hg;case 5124:case 35670:return zg;case 35667:case 35671:return Vg;case 35668:case 35672:return jg;case 35669:case 35673:return Gg;case 5125:return Wg;case 36294:return Zg;case 36295:return qg;case 36296:return Xg;case 35678:case 36198:case 36298:case 36306:case 35682:return Yg;case 35679:case 36299:case 36307:return $g;case 35680:case 36300:case 36308:case 36293:return Kg;case 36289:case 36303:case 36311:case 36292:return Jg}}class e4{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ig(t.type)}}class t4{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Qg(t.type)}}class n4{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const l=r[s];l.setValue(e,t[l.id],i)}}}const fo=/(\w+)(\])?(\[|\.)?/g;function g0(n,e){n.seq.push(e),n.map[e.id]=e}function i4(n,e,t){const i=n.name,r=i.length;for(fo.lastIndex=0;;){const s=fo.exec(i),a=fo.lastIndex;let l=s[1];const c=s[2]==="]",d=s[3];if(c&&(l=l|0),d===void 0||d==="["&&a+2===r){g0(t,d===void 0?new e4(l,n,e):new t4(l,n,e));break}else{let h=t.map[l];h===void 0&&(h=new n4(l),g0(t,h)),t=h}}}class Zs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);i4(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const l=t[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function x0(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const r4=37297;let s4=0;function a4(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const l=a+1;i.push(`${l===e?">":" "} ${l}: ${t[a]}`)}return i.join(`
`)}const v0=new Ze;function o4(n){et._getMatrix(v0,et.workingColorSpace,n);const e=`mat3( ${v0.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case pa:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function _0(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+a4(n.getShaderSource(e),a)}else return r}function l4(n,e){const t=o4(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function c4(n,e){let t;switch(e){case wp:t="Linear";break;case Ep:t="Reinhard";break;case Ap:t="Cineon";break;case Cp:t="ACESFilmic";break;case Rp:t="AgX";break;case Lp:t="Neutral";break;case Tp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ps=new se;function d4(){et.getLuminanceCoefficients(Ps);const n=Ps.x.toFixed(4),e=Ps.y.toFixed(4),t=Ps.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function u4(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Dr).join(`
`)}function h4(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function f4(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:l}}return t}function Dr(n){return n!==""}function y0(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function M0(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const p4=/^[ \t]*#include +<([\w\d./]+)>/gm;function bl(n){return n.replace(p4,g4)}const m4=new Map;function g4(n,e){let t=$e[e];if(t===void 0){const i=m4.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return bl(t)}const x4=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function b0(n){return n.replace(x4,v4)}function v4(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function S0(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function _4(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Xd?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===ip?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===An&&(e="SHADOWMAP_TYPE_VSM"),e}function y4(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case or:case lr:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function M4(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function b4(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Yd:e="ENVMAP_BLENDING_MULTIPLY";break;case bp:e="ENVMAP_BLENDING_MIX";break;case Sp:e="ENVMAP_BLENDING_ADD";break}return e}function S4(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function w4(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,l=t.fragmentShader;const c=_4(t),d=y4(t),u=M4(t),h=b4(t),f=S4(t),m=u4(t),x=h4(s),v=r.createProgram();let g,p,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Dr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Dr).join(`
`),p.length>0&&(p+=`
`)):(g=[S0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Dr).join(`
`),p=[S0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Kn?"#define TONE_MAPPING":"",t.toneMapping!==Kn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Kn?c4("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,l4("linearToOutputTexel",t.outputColorSpace),d4(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Dr).join(`
`)),a=bl(a),a=y0(a,t),a=M0(a,t),l=bl(l),l=y0(l,t),l=M0(l,t),a=b0(a),l=b0(l),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Uc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Uc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=b+g+a,y=b+p+l,R=x0(r,r.VERTEX_SHADER,_),E=x0(r,r.FRAGMENT_SHADER,y);r.attachShader(v,R),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(B){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(v).trim(),H=r.getShaderInfoLog(R).trim(),W=r.getShaderInfoLog(E).trim();let X=!0,q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,R,E);else{const J=_0(r,R,"vertex"),I=_0(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+N+`
`+J+`
`+I)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(H===""||W==="")&&(q=!1);q&&(B.diagnostics={runnable:X,programLog:N,vertexShader:{log:H,prefix:g},fragmentShader:{log:W,prefix:p}})}r.deleteShader(R),r.deleteShader(E),C=new Zs(r,v),S=f4(r,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(v,r4)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=s4++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=R,this.fragmentShader=E,this}let E4=0;class A4{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new C4(e),t.set(e,i)),i}}class C4{constructor(e){this.id=E4++,this.code=e,this.usedTimes=0}}function T4(n,e,t,i,r,s,a){const l=new uu,c=new A4,d=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return d.add(S),S===0?"uv":`uv${S}`}function g(S,w,B,N,H){const W=N.fog,X=H.geometry,q=S.isMeshStandardMaterial?N.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),I=J&&J.mapping===fa?J.image.height:null,oe=x[S.type];S.precision!==null&&(m=r.getMaxPrecision(S.precision),m!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",m,"instead."));const me=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ee=me!==void 0?me.length:0;let xe=0;X.morphAttributes.position!==void 0&&(xe=1),X.morphAttributes.normal!==void 0&&(xe=2),X.morphAttributes.color!==void 0&&(xe=3);let Ae,j,V,k;if(oe){const Ge=fn[oe];Ae=Ge.vertexShader,j=Ge.fragmentShader}else Ae=S.vertexShader,j=S.fragmentShader,c.update(S),V=c.getVertexShaderID(S),k=c.getFragmentShaderID(S);const P=n.getRenderTarget(),ie=n.state.buffers.depth.getReversed(),ve=H.isInstancedMesh===!0,G=H.isBatchedMesh===!0,te=!!S.map,Y=!!S.matcap,ne=!!J,L=!!S.aoMap,z=!!S.lightMap,Z=!!S.bumpMap,Q=!!S.normalMap,U=!!S.displacementMap,D=!!S.emissiveMap,ae=!!S.metalnessMap,F=!!S.roughnessMap,T=S.anisotropy>0,re=S.clearcoat>0,he=S.dispersion>0,ue=S.iridescence>0,de=S.sheen>0,Ce=S.transmission>0,Le=T&&!!S.anisotropyMap,Ie=re&&!!S.clearcoatMap,We=re&&!!S.clearcoatNormalMap,Ee=re&&!!S.clearcoatRoughnessMap,K=ue&&!!S.iridescenceMap,_e=ue&&!!S.iridescenceThicknessMap,Me=de&&!!S.sheenColorMap,be=de&&!!S.sheenRoughnessMap,Fe=!!S.specularMap,Re=!!S.specularColorMap,Ue=!!S.specularIntensityMap,$=Ce&&!!S.transmissionMap,we=Ce&&!!S.thicknessMap,fe=!!S.gradientMap,ye=!!S.alphaMap,Pe=S.alphaTest>0,Te=!!S.alphaHash,ke=!!S.extensions;let Ve=Kn;S.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ve=n.toneMapping);const tt={shaderID:oe,shaderType:S.type,shaderName:S.name,vertexShader:Ae,fragmentShader:j,defines:S.defines,customVertexShaderID:V,customFragmentShaderID:k,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:m,batching:G,batchingColor:G&&H._colorsTexture!==null,instancing:ve,instancingColor:ve&&H.instanceColor!==null,instancingMorph:ve&&H.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:P===null?n.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:hr,alphaToCoverage:!!S.alphaToCoverage,map:te,matcap:Y,envMap:ne,envMapMode:ne&&J.mapping,envMapCubeUVHeight:I,aoMap:L,lightMap:z,bumpMap:Z,normalMap:Q,displacementMap:f&&U,emissiveMap:D,normalMapObjectSpace:Q&&S.normalMapType===Dp,normalMapTangentSpace:Q&&S.normalMapType===Fp,metalnessMap:ae,roughnessMap:F,anisotropy:T,anisotropyMap:Le,clearcoat:re,clearcoatMap:Ie,clearcoatNormalMap:We,clearcoatRoughnessMap:Ee,dispersion:he,iridescence:ue,iridescenceMap:K,iridescenceThicknessMap:_e,sheen:de,sheenColorMap:Me,sheenRoughnessMap:be,specularMap:Fe,specularColorMap:Re,specularIntensityMap:Ue,transmission:Ce,transmissionMap:$,thicknessMap:we,gradientMap:fe,opaque:S.transparent===!1&&S.blending===nr&&S.alphaToCoverage===!1,alphaMap:ye,alphaTest:Pe,alphaHash:Te,combine:S.combine,mapUv:te&&v(S.map.channel),aoMapUv:L&&v(S.aoMap.channel),lightMapUv:z&&v(S.lightMap.channel),bumpMapUv:Z&&v(S.bumpMap.channel),normalMapUv:Q&&v(S.normalMap.channel),displacementMapUv:U&&v(S.displacementMap.channel),emissiveMapUv:D&&v(S.emissiveMap.channel),metalnessMapUv:ae&&v(S.metalnessMap.channel),roughnessMapUv:F&&v(S.roughnessMap.channel),anisotropyMapUv:Le&&v(S.anisotropyMap.channel),clearcoatMapUv:Ie&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:We&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:be&&v(S.sheenRoughnessMap.channel),specularMapUv:Fe&&v(S.specularMap.channel),specularColorMapUv:Re&&v(S.specularColorMap.channel),specularIntensityMapUv:Ue&&v(S.specularIntensityMap.channel),transmissionMapUv:$&&v(S.transmissionMap.channel),thicknessMapUv:we&&v(S.thicknessMap.channel),alphaMapUv:ye&&v(S.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(Q||T),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!X.attributes.uv&&(te||ye),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:ie,skinning:H.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:xe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&B.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:te&&S.map.isVideoTexture===!0&&et.getTransfer(S.map.colorSpace)===ot,decodeVideoTextureEmissive:D&&S.emissiveMap.isVideoTexture===!0&&et.getTransfer(S.emissiveMap.colorSpace)===ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Tn,flipSided:S.side===Ot,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ke&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&S.extensions.multiDraw===!0||G)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tt.vertexUv1s=d.has(1),tt.vertexUv2s=d.has(2),tt.vertexUv3s=d.has(3),d.clear(),tt}function p(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const B in S.defines)w.push(B),w.push(S.defines[B]);return S.isRawShaderMaterial===!1&&(b(w,S),_(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function b(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function _(S,w){l.disableAll(),w.supportsVertexTextures&&l.enable(0),w.instancing&&l.enable(1),w.instancingColor&&l.enable(2),w.instancingMorph&&l.enable(3),w.matcap&&l.enable(4),w.envMap&&l.enable(5),w.normalMapObjectSpace&&l.enable(6),w.normalMapTangentSpace&&l.enable(7),w.clearcoat&&l.enable(8),w.iridescence&&l.enable(9),w.alphaTest&&l.enable(10),w.vertexColors&&l.enable(11),w.vertexAlphas&&l.enable(12),w.vertexUv1s&&l.enable(13),w.vertexUv2s&&l.enable(14),w.vertexUv3s&&l.enable(15),w.vertexTangents&&l.enable(16),w.anisotropy&&l.enable(17),w.alphaHash&&l.enable(18),w.batching&&l.enable(19),w.dispersion&&l.enable(20),w.batchingColor&&l.enable(21),S.push(l.mask),l.disableAll(),w.fog&&l.enable(0),w.useFog&&l.enable(1),w.flatShading&&l.enable(2),w.logarithmicDepthBuffer&&l.enable(3),w.reverseDepthBuffer&&l.enable(4),w.skinning&&l.enable(5),w.morphTargets&&l.enable(6),w.morphNormals&&l.enable(7),w.morphColors&&l.enable(8),w.premultipliedAlpha&&l.enable(9),w.shadowMapEnabled&&l.enable(10),w.doubleSided&&l.enable(11),w.flipSided&&l.enable(12),w.useDepthPacking&&l.enable(13),w.dithering&&l.enable(14),w.transmission&&l.enable(15),w.sheen&&l.enable(16),w.opaque&&l.enable(17),w.pointsUvs&&l.enable(18),w.decodeVideoTexture&&l.enable(19),w.decodeVideoTextureEmissive&&l.enable(20),w.alphaToCoverage&&l.enable(21),S.push(l.mask)}function y(S){const w=x[S.type];let B;if(w){const N=fn[w];B=u2.clone(N.uniforms)}else B=S.uniforms;return B}function R(S,w){let B;for(let N=0,H=u.length;N<H;N++){const W=u[N];if(W.cacheKey===w){B=W,++B.usedTimes;break}}return B===void 0&&(B=new w4(n,w,S,s),u.push(B)),B}function E(S){if(--S.usedTimes===0){const w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:R,releaseProgram:E,releaseShaderCache:A,programs:u,dispose:C}}function R4(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function r(a,l,c){n.get(a)[l]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function L4(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function w0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function E0(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,f,m,x,v,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:x,renderOrder:h.renderOrder,z:v,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function l(h,f,m,x,v,g){const p=a(h,f,m,x,v,g);m.transmission>0?i.push(p):m.transparent===!0?r.push(p):t.push(p)}function c(h,f,m,x,v,g){const p=a(h,f,m,x,v,g);m.transmission>0?i.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function d(h,f){t.length>1&&t.sort(h||L4),i.length>1&&i.sort(f||w0),r.length>1&&r.sort(f||w0)}function u(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:u,sort:d}}function P4(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new E0,n.set(i,[a])):r>=s.length?(a=new E0,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function N4(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new se,color:new st};break;case"SpotLight":t={position:new se,direction:new se,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new se,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new se,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new se,halfWidth:new se,halfHeight:new se};break}return n[e.id]=t,t}}}function I4(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let F4=0;function D4(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function U4(n){const e=new N4,t=I4(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)i.probe.push(new se);const r=new se,s=new ht,a=new ht;function l(d){let u=0,h=0,f=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let m=0,x=0,v=0,g=0,p=0,b=0,_=0,y=0,R=0,E=0,A=0;d.sort(D4);for(let S=0,w=d.length;S<w;S++){const B=d[S],N=B.color,H=B.intensity,W=B.distance,X=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)u+=N.r*H,h+=N.g*H,f+=N.b*H;else if(B.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(B.sh.coefficients[q],H);A++}else if(B.isDirectionalLight){const q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const J=B.shadow,I=t.get(B);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,i.directionalShadow[m]=I,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=B.shadow.matrix,b++}i.directional[m]=q,m++}else if(B.isSpotLight){const q=e.get(B);q.position.setFromMatrixPosition(B.matrixWorld),q.color.copy(N).multiplyScalar(H),q.distance=W,q.coneCos=Math.cos(B.angle),q.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),q.decay=B.decay,i.spot[v]=q;const J=B.shadow;if(B.map&&(i.spotLightMap[R]=B.map,R++,J.updateMatrices(B),B.castShadow&&E++),i.spotLightMatrix[v]=J.matrix,B.castShadow){const I=t.get(B);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,i.spotShadow[v]=I,i.spotShadowMap[v]=X,y++}v++}else if(B.isRectAreaLight){const q=e.get(B);q.color.copy(N).multiplyScalar(H),q.halfWidth.set(B.width*.5,0,0),q.halfHeight.set(0,B.height*.5,0),i.rectArea[g]=q,g++}else if(B.isPointLight){const q=e.get(B);if(q.color.copy(B.color).multiplyScalar(B.intensity),q.distance=B.distance,q.decay=B.decay,B.castShadow){const J=B.shadow,I=t.get(B);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,I.shadowCameraNear=J.camera.near,I.shadowCameraFar=J.camera.far,i.pointShadow[x]=I,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=B.shadow.matrix,_++}i.point[x]=q,x++}else if(B.isHemisphereLight){const q=e.get(B);q.skyColor.copy(B.color).multiplyScalar(H),q.groundColor.copy(B.groundColor).multiplyScalar(H),i.hemi[p]=q,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const C=i.hash;(C.directionalLength!==m||C.pointLength!==x||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==b||C.numPointShadows!==_||C.numSpotShadows!==y||C.numSpotMaps!==R||C.numLightProbes!==A)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+R-E,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,C.directionalLength=m,C.pointLength=x,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=b,C.numPointShadows=_,C.numSpotShadows=y,C.numSpotMaps=R,C.numLightProbes=A,i.version=F4++)}function c(d,u){let h=0,f=0,m=0,x=0,v=0;const g=u.matrixWorldInverse;for(let p=0,b=d.length;p<b;p++){const _=d[p];if(_.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),h++}else if(_.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),m++}else if(_.isRectAreaLight){const y=i.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:l,setupView:c,state:i}}function A0(n){const e=new U4(n),t=[],i=[];function r(u){d.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function l(){e.setup(t)}function c(u){e.setupView(t,u)}const d={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:d,setupLights:l,setupLightsView:c,pushLight:s,pushShadow:a}}function k4(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let l;return a===void 0?(l=new A0(n),e.set(r,[l])):s>=a.length?(l=new A0(n),a.push(l)):l=a[s],l}function i(){e=new WeakMap}return{get:t,dispose:i}}class O4 extends ma{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class B4 extends ma{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const H4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z4=`uniform sampler2D shadow_pass;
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
}`;function V4(n,e,t){let i=new _u;const r=new Se,s=new Se,a=new ut,l=new O4({depthPacking:Ip}),c=new B4,d={},u=t.maxTextureSize,h={[In]:Ot,[Ot]:In,[Tn]:Tn},f=new Wt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Se},radius:{value:4}},vertexShader:H4,fragmentShader:z4}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const x=new Zt;x.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Lt(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Xd;let p=this.type;this.render=function(E,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;const S=n.getRenderTarget(),w=n.getActiveCubeFace(),B=n.getActiveMipmapLevel(),N=n.state;N.setBlending($n),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const H=p!==An&&this.type===An,W=p===An&&this.type!==An;for(let X=0,q=E.length;X<q;X++){const J=E[X],I=J.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const oe=I.getFrameExtents();if(r.multiply(oe),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/oe.x),r.x=s.x*oe.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/oe.y),r.y=s.y*oe.y,I.mapSize.y=s.y)),I.map===null||H===!0||W===!0){const ee=this.type!==An?{minFilter:rn,magFilter:rn}:{};I.map!==null&&I.map.dispose(),I.map=new Jn(r.x,r.y,ee),I.map.texture.name=J.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();const me=I.getViewportCount();for(let ee=0;ee<me;ee++){const xe=I.getViewport(ee);a.set(s.x*xe.x,s.y*xe.y,s.x*xe.z,s.y*xe.w),N.viewport(a),I.updateMatrices(J,ee),i=I.getFrustum(),y(A,C,I.camera,J,this.type)}I.isPointLightShadow!==!0&&this.type===An&&b(I,C),I.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(S,w,B)};function b(E,A){const C=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,m.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Jn(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(A,null,C,f,v,null),m.uniforms.shadow_pass.value=E.mapPass.texture,m.uniforms.resolution.value=E.mapSize,m.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(A,null,C,m,v,null)}function _(E,A,C,S){let w=null;const B=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(B!==void 0)w=B;else if(w=C.isPointLight===!0?c:l,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const N=w.uuid,H=A.uuid;let W=d[N];W===void 0&&(W={},d[N]=W);let X=W[H];X===void 0&&(X=w.clone(),W[H]=X,A.addEventListener("dispose",R)),w=X}if(w.visible=A.visible,w.wireframe=A.wireframe,S===An?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:h[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const N=n.properties.get(w);N.light=C}return w}function y(E,A,C,S,w){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===An)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);const H=e.update(E),W=E.material;if(Array.isArray(W)){const X=H.groups;for(let q=0,J=X.length;q<J;q++){const I=X[q],oe=W[I.materialIndex];if(oe&&oe.visible){const me=_(E,oe,S,w);E.onBeforeShadow(n,E,A,C,H,me,I),n.renderBufferDirect(C,null,H,me,E,I),E.onAfterShadow(n,E,A,C,H,me,I)}}}else if(W.visible){const X=_(E,W,S,w);E.onBeforeShadow(n,E,A,C,H,X,null),n.renderBufferDirect(C,null,H,X,E,null),E.onAfterShadow(n,E,A,C,H,X,null)}}const N=E.children;for(let H=0,W=N.length;H<W;H++)y(N[H],A,C,S,w)}function R(E){E.target.removeEventListener("dispose",R);for(const C in d){const S=d[C],w=E.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const j4={[ko]:Oo,[Bo]:Vo,[Ho]:jo,[ar]:zo,[Oo]:ko,[Vo]:Bo,[jo]:Ho,[zo]:ar};function G4(n,e){function t(){let $=!1;const we=new ut;let fe=null;const ye=new ut(0,0,0,0);return{setMask:function(Pe){fe!==Pe&&!$&&(n.colorMask(Pe,Pe,Pe,Pe),fe=Pe)},setLocked:function(Pe){$=Pe},setClear:function(Pe,Te,ke,Ve,tt){tt===!0&&(Pe*=Ve,Te*=Ve,ke*=Ve),we.set(Pe,Te,ke,Ve),ye.equals(we)===!1&&(n.clearColor(Pe,Te,ke,Ve),ye.copy(we))},reset:function(){$=!1,fe=null,ye.set(-1,0,0,0)}}}function i(){let $=!1,we=!1,fe=null,ye=null,Pe=null;return{setReversed:function(Te){if(we!==Te){const ke=e.get("EXT_clip_control");we?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const Ve=Pe;Pe=null,this.setClear(Ve)}we=Te},getReversed:function(){return we},setTest:function(Te){Te?P(n.DEPTH_TEST):ie(n.DEPTH_TEST)},setMask:function(Te){fe!==Te&&!$&&(n.depthMask(Te),fe=Te)},setFunc:function(Te){if(we&&(Te=j4[Te]),ye!==Te){switch(Te){case ko:n.depthFunc(n.NEVER);break;case Oo:n.depthFunc(n.ALWAYS);break;case Bo:n.depthFunc(n.LESS);break;case ar:n.depthFunc(n.LEQUAL);break;case Ho:n.depthFunc(n.EQUAL);break;case zo:n.depthFunc(n.GEQUAL);break;case Vo:n.depthFunc(n.GREATER);break;case jo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=Te}},setLocked:function(Te){$=Te},setClear:function(Te){Pe!==Te&&(we&&(Te=1-Te),n.clearDepth(Te),Pe=Te)},reset:function(){$=!1,fe=null,ye=null,Pe=null,we=!1}}}function r(){let $=!1,we=null,fe=null,ye=null,Pe=null,Te=null,ke=null,Ve=null,tt=null;return{setTest:function(Ge){$||(Ge?P(n.STENCIL_TEST):ie(n.STENCIL_TEST))},setMask:function(Ge){we!==Ge&&!$&&(n.stencilMask(Ge),we=Ge)},setFunc:function(Ge,lt,Pt){(fe!==Ge||ye!==lt||Pe!==Pt)&&(n.stencilFunc(Ge,lt,Pt),fe=Ge,ye=lt,Pe=Pt)},setOp:function(Ge,lt,Pt){(Te!==Ge||ke!==lt||Ve!==Pt)&&(n.stencilOp(Ge,lt,Pt),Te=Ge,ke=lt,Ve=Pt)},setLocked:function(Ge){$=Ge},setClear:function(Ge){tt!==Ge&&(n.clearStencil(Ge),tt=Ge)},reset:function(){$=!1,we=null,fe=null,ye=null,Pe=null,Te=null,ke=null,Ve=null,tt=null}}}const s=new t,a=new i,l=new r,c=new WeakMap,d=new WeakMap;let u={},h={},f=new WeakMap,m=[],x=null,v=!1,g=null,p=null,b=null,_=null,y=null,R=null,E=null,A=new st(0,0,0),C=0,S=!1,w=null,B=null,N=null,H=null,W=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,J=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(I)[1]),q=J>=1):I.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),q=J>=2);let oe=null,me={};const ee=n.getParameter(n.SCISSOR_BOX),xe=n.getParameter(n.VIEWPORT),Ae=new ut().fromArray(ee),j=new ut().fromArray(xe);function V($,we,fe,ye){const Pe=new Uint8Array(4),Te=n.createTexture();n.bindTexture($,Te),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<fe;ke++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Pe):n.texImage2D(we+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Pe);return Te}const k={};k[n.TEXTURE_2D]=V(n.TEXTURE_2D,n.TEXTURE_2D,1),k[n.TEXTURE_CUBE_MAP]=V(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),k[n.TEXTURE_2D_ARRAY]=V(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),k[n.TEXTURE_3D]=V(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),P(n.DEPTH_TEST),a.setFunc(ar),Z(!1),Q(Pc),P(n.CULL_FACE),L($n);function P($){u[$]!==!0&&(n.enable($),u[$]=!0)}function ie($){u[$]!==!1&&(n.disable($),u[$]=!1)}function ve($,we){return h[$]!==we?(n.bindFramebuffer($,we),h[$]=we,$===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=we),$===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=we),!0):!1}function G($,we){let fe=m,ye=!1;if($){fe=f.get(we),fe===void 0&&(fe=[],f.set(we,fe));const Pe=$.textures;if(fe.length!==Pe.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Te=0,ke=Pe.length;Te<ke;Te++)fe[Te]=n.COLOR_ATTACHMENT0+Te;fe.length=Pe.length,ye=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,ye=!0);ye&&n.drawBuffers(fe)}function te($){return x!==$?(n.useProgram($),x=$,!0):!1}const Y={[fi]:n.FUNC_ADD,[sp]:n.FUNC_SUBTRACT,[ap]:n.FUNC_REVERSE_SUBTRACT};Y[op]=n.MIN,Y[lp]=n.MAX;const ne={[cp]:n.ZERO,[dp]:n.ONE,[up]:n.SRC_COLOR,[Do]:n.SRC_ALPHA,[xp]:n.SRC_ALPHA_SATURATE,[mp]:n.DST_COLOR,[fp]:n.DST_ALPHA,[hp]:n.ONE_MINUS_SRC_COLOR,[Uo]:n.ONE_MINUS_SRC_ALPHA,[gp]:n.ONE_MINUS_DST_COLOR,[pp]:n.ONE_MINUS_DST_ALPHA,[vp]:n.CONSTANT_COLOR,[_p]:n.ONE_MINUS_CONSTANT_COLOR,[yp]:n.CONSTANT_ALPHA,[Mp]:n.ONE_MINUS_CONSTANT_ALPHA};function L($,we,fe,ye,Pe,Te,ke,Ve,tt,Ge){if($===$n){v===!0&&(ie(n.BLEND),v=!1);return}if(v===!1&&(P(n.BLEND),v=!0),$!==rp){if($!==g||Ge!==S){if((p!==fi||y!==fi)&&(n.blendEquation(n.FUNC_ADD),p=fi,y=fi),Ge)switch($){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fo:n.blendFunc(n.ONE,n.ONE);break;case Nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ic:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ic:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}b=null,_=null,R=null,E=null,A.set(0,0,0),C=0,g=$,S=Ge}return}Pe=Pe||we,Te=Te||fe,ke=ke||ye,(we!==p||Pe!==y)&&(n.blendEquationSeparate(Y[we],Y[Pe]),p=we,y=Pe),(fe!==b||ye!==_||Te!==R||ke!==E)&&(n.blendFuncSeparate(ne[fe],ne[ye],ne[Te],ne[ke]),b=fe,_=ye,R=Te,E=ke),(Ve.equals(A)===!1||tt!==C)&&(n.blendColor(Ve.r,Ve.g,Ve.b,tt),A.copy(Ve),C=tt),g=$,S=!1}function z($,we){$.side===Tn?ie(n.CULL_FACE):P(n.CULL_FACE);let fe=$.side===Ot;we&&(fe=!fe),Z(fe),$.blending===nr&&$.transparent===!1?L($n):L($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),s.setMask($.colorWrite);const ye=$.stencilWrite;l.setTest(ye),ye&&(l.setMask($.stencilWriteMask),l.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),l.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),D($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?P(n.SAMPLE_ALPHA_TO_COVERAGE):ie(n.SAMPLE_ALPHA_TO_COVERAGE)}function Z($){w!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),w=$)}function Q($){$!==tp?(P(n.CULL_FACE),$!==B&&($===Pc?n.cullFace(n.BACK):$===np?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ie(n.CULL_FACE),B=$}function U($){$!==N&&(q&&n.lineWidth($),N=$)}function D($,we,fe){$?(P(n.POLYGON_OFFSET_FILL),(H!==we||W!==fe)&&(n.polygonOffset(we,fe),H=we,W=fe)):ie(n.POLYGON_OFFSET_FILL)}function ae($){$?P(n.SCISSOR_TEST):ie(n.SCISSOR_TEST)}function F($){$===void 0&&($=n.TEXTURE0+X-1),oe!==$&&(n.activeTexture($),oe=$)}function T($,we,fe){fe===void 0&&(oe===null?fe=n.TEXTURE0+X-1:fe=oe);let ye=me[fe];ye===void 0&&(ye={type:void 0,texture:void 0},me[fe]=ye),(ye.type!==$||ye.texture!==we)&&(oe!==fe&&(n.activeTexture(fe),oe=fe),n.bindTexture($,we||k[$]),ye.type=$,ye.texture=we)}function re(){const $=me[oe];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function he(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ue(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function de(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Le(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ie(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function We(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ee(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function K(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _e(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Me($){Ae.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Ae.copy($))}function be($){j.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),j.copy($))}function Fe($,we){let fe=d.get(we);fe===void 0&&(fe=new WeakMap,d.set(we,fe));let ye=fe.get($);ye===void 0&&(ye=n.getUniformBlockIndex(we,$.name),fe.set($,ye))}function Re($,we){const ye=d.get(we).get($);c.get(we)!==ye&&(n.uniformBlockBinding(we,ye,$.__bindingPointIndex),c.set(we,ye))}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},oe=null,me={},h={},f=new WeakMap,m=[],x=null,v=!1,g=null,p=null,b=null,_=null,y=null,R=null,E=null,A=new st(0,0,0),C=0,S=!1,w=null,B=null,N=null,H=null,W=null,Ae.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:P,disable:ie,bindFramebuffer:ve,drawBuffers:G,useProgram:te,setBlending:L,setMaterial:z,setFlipSided:Z,setCullFace:Q,setLineWidth:U,setPolygonOffset:D,setScissorTest:ae,activeTexture:F,bindTexture:T,unbindTexture:re,compressedTexImage2D:he,compressedTexImage3D:ue,texImage2D:K,texImage3D:_e,updateUBOMapping:Fe,uniformBlockBinding:Re,texStorage2D:We,texStorage3D:Ee,texSubImage2D:de,texSubImage3D:Ce,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ie,scissor:Me,viewport:be,reset:Ue}}function C0(n,e,t,i){const r=W4(i);switch(t){case eu:return n*e;case nu:return n*e;case iu:return n*e*2;case ru:return n*e/r.components*r.byteLength;case ql:return n*e/r.components*r.byteLength;case su:return n*e*2/r.components*r.byteLength;case Xl:return n*e*2/r.components*r.byteLength;case tu:return n*e*3/r.components*r.byteLength;case nn:return n*e*4/r.components*r.byteLength;case Yl:return n*e*4/r.components*r.byteLength;case zs:case Vs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case js:case Gs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Ko:return Math.max(n,16)*Math.max(e,8)/4;case Xo:case $o:return Math.max(n,8)*Math.max(e,8)/2;case Jo:case Qo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case sl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case al:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case cl:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case fl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ws:case ml:case gl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case au:case xl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vl:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function W4(n){switch(n){case Fn:case Kd:return{byteLength:1,components:1};case qr:case Jd:case ts:return{byteLength:2,components:1};case Wl:case Zl:return{byteLength:2,components:4};case Ci:case Gl:case Rn:return{byteLength:4,components:1};case Qd:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Z4(n,e,t,i,r,s,a){const l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Se,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,T){return m?new OffscreenCanvas(F,T):aa("canvas")}function v(F,T,re){let he=1;const ue=ae(F);if((ue.width>re||ue.height>re)&&(he=re/Math.max(ue.width,ue.height)),he<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const de=Math.floor(he*ue.width),Ce=Math.floor(he*ue.height);h===void 0&&(h=x(de,Ce));const Le=T?x(de,Ce):h;return Le.width=de,Le.height=Ce,Le.getContext("2d").drawImage(F,0,0,de,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ue.width+"x"+ue.height+") to ("+de+"x"+Ce+")."),Le}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ue.width+"x"+ue.height+")."),F;return F}function g(F){return F.generateMipmaps}function p(F){n.generateMipmap(F)}function b(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(F,T,re,he,ue=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let de=T;if(T===n.RED&&(re===n.FLOAT&&(de=n.R32F),re===n.HALF_FLOAT&&(de=n.R16F),re===n.UNSIGNED_BYTE&&(de=n.R8)),T===n.RED_INTEGER&&(re===n.UNSIGNED_BYTE&&(de=n.R8UI),re===n.UNSIGNED_SHORT&&(de=n.R16UI),re===n.UNSIGNED_INT&&(de=n.R32UI),re===n.BYTE&&(de=n.R8I),re===n.SHORT&&(de=n.R16I),re===n.INT&&(de=n.R32I)),T===n.RG&&(re===n.FLOAT&&(de=n.RG32F),re===n.HALF_FLOAT&&(de=n.RG16F),re===n.UNSIGNED_BYTE&&(de=n.RG8)),T===n.RG_INTEGER&&(re===n.UNSIGNED_BYTE&&(de=n.RG8UI),re===n.UNSIGNED_SHORT&&(de=n.RG16UI),re===n.UNSIGNED_INT&&(de=n.RG32UI),re===n.BYTE&&(de=n.RG8I),re===n.SHORT&&(de=n.RG16I),re===n.INT&&(de=n.RG32I)),T===n.RGB_INTEGER&&(re===n.UNSIGNED_BYTE&&(de=n.RGB8UI),re===n.UNSIGNED_SHORT&&(de=n.RGB16UI),re===n.UNSIGNED_INT&&(de=n.RGB32UI),re===n.BYTE&&(de=n.RGB8I),re===n.SHORT&&(de=n.RGB16I),re===n.INT&&(de=n.RGB32I)),T===n.RGBA_INTEGER&&(re===n.UNSIGNED_BYTE&&(de=n.RGBA8UI),re===n.UNSIGNED_SHORT&&(de=n.RGBA16UI),re===n.UNSIGNED_INT&&(de=n.RGBA32UI),re===n.BYTE&&(de=n.RGBA8I),re===n.SHORT&&(de=n.RGBA16I),re===n.INT&&(de=n.RGBA32I)),T===n.RGB&&re===n.UNSIGNED_INT_5_9_9_9_REV&&(de=n.RGB9_E5),T===n.RGBA){const Ce=ue?pa:et.getTransfer(he);re===n.FLOAT&&(de=n.RGBA32F),re===n.HALF_FLOAT&&(de=n.RGBA16F),re===n.UNSIGNED_BYTE&&(de=Ce===ot?n.SRGB8_ALPHA8:n.RGBA8),re===n.UNSIGNED_SHORT_4_4_4_4&&(de=n.RGBA4),re===n.UNSIGNED_SHORT_5_5_5_1&&(de=n.RGB5_A1)}return(de===n.R16F||de===n.R32F||de===n.RG16F||de===n.RG32F||de===n.RGBA16F||de===n.RGBA32F)&&e.get("EXT_color_buffer_float"),de}function y(F,T){let re;return F?T===null||T===Ci||T===cr?re=n.DEPTH24_STENCIL8:T===Rn?re=n.DEPTH32F_STENCIL8:T===qr&&(re=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ci||T===cr?re=n.DEPTH_COMPONENT24:T===Rn?re=n.DEPTH_COMPONENT32F:T===qr&&(re=n.DEPTH_COMPONENT16),re}function R(F,T){return g(F)===!0||F.isFramebufferTexture&&F.minFilter!==rn&&F.minFilter!==mn?Math.log2(Math.max(T.width,T.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?T.mipmaps.length:1}function E(F){const T=F.target;T.removeEventListener("dispose",E),C(T),T.isVideoTexture&&u.delete(T)}function A(F){const T=F.target;T.removeEventListener("dispose",A),w(T)}function C(F){const T=i.get(F);if(T.__webglInit===void 0)return;const re=F.source,he=f.get(re);if(he){const ue=he[T.__cacheKey];ue.usedTimes--,ue.usedTimes===0&&S(F),Object.keys(he).length===0&&f.delete(re)}i.remove(F)}function S(F){const T=i.get(F);n.deleteTexture(T.__webglTexture);const re=F.source,he=f.get(re);delete he[T.__cacheKey],a.memory.textures--}function w(F){const T=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(T.__webglFramebuffer[he]))for(let ue=0;ue<T.__webglFramebuffer[he].length;ue++)n.deleteFramebuffer(T.__webglFramebuffer[he][ue]);else n.deleteFramebuffer(T.__webglFramebuffer[he]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[he])}else{if(Array.isArray(T.__webglFramebuffer))for(let he=0;he<T.__webglFramebuffer.length;he++)n.deleteFramebuffer(T.__webglFramebuffer[he]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let he=0;he<T.__webglColorRenderbuffer.length;he++)T.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[he]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const re=F.textures;for(let he=0,ue=re.length;he<ue;he++){const de=i.get(re[he]);de.__webglTexture&&(n.deleteTexture(de.__webglTexture),a.memory.textures--),i.remove(re[he])}i.remove(F)}let B=0;function N(){B=0}function H(){const F=B;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),B+=1,F}function W(F){const T=[];return T.push(F.wrapS),T.push(F.wrapT),T.push(F.wrapR||0),T.push(F.magFilter),T.push(F.minFilter),T.push(F.anisotropy),T.push(F.internalFormat),T.push(F.format),T.push(F.type),T.push(F.generateMipmaps),T.push(F.premultiplyAlpha),T.push(F.flipY),T.push(F.unpackAlignment),T.push(F.colorSpace),T.join()}function X(F,T){const re=i.get(F);if(F.isVideoTexture&&U(F),F.isRenderTargetTexture===!1&&F.version>0&&re.__version!==F.version){const he=F.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(re,F,T);return}}t.bindTexture(n.TEXTURE_2D,re.__webglTexture,n.TEXTURE0+T)}function q(F,T){const re=i.get(F);if(F.version>0&&re.__version!==F.version){j(re,F,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,re.__webglTexture,n.TEXTURE0+T)}function J(F,T){const re=i.get(F);if(F.version>0&&re.__version!==F.version){j(re,F,T);return}t.bindTexture(n.TEXTURE_3D,re.__webglTexture,n.TEXTURE0+T)}function I(F,T){const re=i.get(F);if(F.version>0&&re.__version!==F.version){V(re,F,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,re.__webglTexture,n.TEXTURE0+T)}const oe={[Zo]:n.REPEAT,[gi]:n.CLAMP_TO_EDGE,[qo]:n.MIRRORED_REPEAT},me={[rn]:n.NEAREST,[Pp]:n.NEAREST_MIPMAP_NEAREST,[us]:n.NEAREST_MIPMAP_LINEAR,[mn]:n.LINEAR,[Oa]:n.LINEAR_MIPMAP_NEAREST,[xi]:n.LINEAR_MIPMAP_LINEAR},ee={[Up]:n.NEVER,[Vp]:n.ALWAYS,[kp]:n.LESS,[ou]:n.LEQUAL,[Op]:n.EQUAL,[zp]:n.GEQUAL,[Bp]:n.GREATER,[Hp]:n.NOTEQUAL};function xe(F,T){if(T.type===Rn&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===mn||T.magFilter===Oa||T.magFilter===us||T.magFilter===xi||T.minFilter===mn||T.minFilter===Oa||T.minFilter===us||T.minFilter===xi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,oe[T.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,oe[T.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,oe[T.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,me[T.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,me[T.minFilter]),T.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===rn||T.minFilter!==us&&T.minFilter!==xi||T.type===Rn&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const re=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ae(F,T){let re=!1;F.__webglInit===void 0&&(F.__webglInit=!0,T.addEventListener("dispose",E));const he=T.source;let ue=f.get(he);ue===void 0&&(ue={},f.set(he,ue));const de=W(T);if(de!==F.__cacheKey){ue[de]===void 0&&(ue[de]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,re=!0),ue[de].usedTimes++;const Ce=ue[F.__cacheKey];Ce!==void 0&&(ue[F.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(T)),F.__cacheKey=de,F.__webglTexture=ue[de].texture}return re}function j(F,T,re){let he=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(he=n.TEXTURE_3D);const ue=Ae(F,T),de=T.source;t.bindTexture(he,F.__webglTexture,n.TEXTURE0+re);const Ce=i.get(de);if(de.version!==Ce.__version||ue===!0){t.activeTexture(n.TEXTURE0+re);const Le=et.getPrimaries(et.workingColorSpace),Ie=T.colorSpace===Xn?null:et.getPrimaries(T.colorSpace),We=T.colorSpace===Xn||Le===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,We);let Ee=v(T.image,!1,r.maxTextureSize);Ee=D(T,Ee);const K=s.convert(T.format,T.colorSpace),_e=s.convert(T.type);let Me=_(T.internalFormat,K,_e,T.colorSpace,T.isVideoTexture);xe(he,T);let be;const Fe=T.mipmaps,Re=T.isVideoTexture!==!0,Ue=Ce.__version===void 0||ue===!0,$=de.dataReady,we=R(T,Ee);if(T.isDepthTexture)Me=y(T.format===dr,T.type),Ue&&(Re?t.texStorage2D(n.TEXTURE_2D,1,Me,Ee.width,Ee.height):t.texImage2D(n.TEXTURE_2D,0,Me,Ee.width,Ee.height,0,K,_e,null));else if(T.isDataTexture)if(Fe.length>0){Re&&Ue&&t.texStorage2D(n.TEXTURE_2D,we,Me,Fe[0].width,Fe[0].height);for(let fe=0,ye=Fe.length;fe<ye;fe++)be=Fe[fe],Re?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,be.width,be.height,K,_e,be.data):t.texImage2D(n.TEXTURE_2D,fe,Me,be.width,be.height,0,K,_e,be.data);T.generateMipmaps=!1}else Re?(Ue&&t.texStorage2D(n.TEXTURE_2D,we,Me,Ee.width,Ee.height),$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee.width,Ee.height,K,_e,Ee.data)):t.texImage2D(n.TEXTURE_2D,0,Me,Ee.width,Ee.height,0,K,_e,Ee.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Re&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Me,Fe[0].width,Fe[0].height,Ee.depth);for(let fe=0,ye=Fe.length;fe<ye;fe++)if(be=Fe[fe],T.format!==nn)if(K!==null)if(Re){if($)if(T.layerUpdates.size>0){const Pe=C0(be.width,be.height,T.format,T.type);for(const Te of T.layerUpdates){const ke=be.data.subarray(Te*Pe/be.data.BYTES_PER_ELEMENT,(Te+1)*Pe/be.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Te,be.width,be.height,1,K,ke)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,be.width,be.height,Ee.depth,K,be.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Me,be.width,be.height,Ee.depth,0,be.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,be.width,be.height,Ee.depth,K,_e,be.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Me,be.width,be.height,Ee.depth,0,K,_e,be.data)}else{Re&&Ue&&t.texStorage2D(n.TEXTURE_2D,we,Me,Fe[0].width,Fe[0].height);for(let fe=0,ye=Fe.length;fe<ye;fe++)be=Fe[fe],T.format!==nn?K!==null?Re?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,be.width,be.height,K,be.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Me,be.width,be.height,0,be.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,be.width,be.height,K,_e,be.data):t.texImage2D(n.TEXTURE_2D,fe,Me,be.width,be.height,0,K,_e,be.data)}else if(T.isDataArrayTexture)if(Re){if(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Me,Ee.width,Ee.height,Ee.depth),$)if(T.layerUpdates.size>0){const fe=C0(Ee.width,Ee.height,T.format,T.type);for(const ye of T.layerUpdates){const Pe=Ee.data.subarray(ye*fe/Ee.data.BYTES_PER_ELEMENT,(ye+1)*fe/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,Ee.width,Ee.height,1,K,_e,Pe)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,K,_e,Ee.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,Ee.width,Ee.height,Ee.depth,0,K,_e,Ee.data);else if(T.isData3DTexture)Re?(Ue&&t.texStorage3D(n.TEXTURE_3D,we,Me,Ee.width,Ee.height,Ee.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,K,_e,Ee.data)):t.texImage3D(n.TEXTURE_3D,0,Me,Ee.width,Ee.height,Ee.depth,0,K,_e,Ee.data);else if(T.isFramebufferTexture){if(Ue)if(Re)t.texStorage2D(n.TEXTURE_2D,we,Me,Ee.width,Ee.height);else{let fe=Ee.width,ye=Ee.height;for(let Pe=0;Pe<we;Pe++)t.texImage2D(n.TEXTURE_2D,Pe,Me,fe,ye,0,K,_e,null),fe>>=1,ye>>=1}}else if(Fe.length>0){if(Re&&Ue){const fe=ae(Fe[0]);t.texStorage2D(n.TEXTURE_2D,we,Me,fe.width,fe.height)}for(let fe=0,ye=Fe.length;fe<ye;fe++)be=Fe[fe],Re?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,K,_e,be):t.texImage2D(n.TEXTURE_2D,fe,Me,K,_e,be);T.generateMipmaps=!1}else if(Re){if(Ue){const fe=ae(Ee);t.texStorage2D(n.TEXTURE_2D,we,Me,fe.width,fe.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,K,_e,Ee)}else t.texImage2D(n.TEXTURE_2D,0,Me,K,_e,Ee);g(T)&&p(he),Ce.__version=de.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function V(F,T,re){if(T.image.length!==6)return;const he=Ae(F,T),ue=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+re);const de=i.get(ue);if(ue.version!==de.__version||he===!0){t.activeTexture(n.TEXTURE0+re);const Ce=et.getPrimaries(et.workingColorSpace),Le=T.colorSpace===Xn?null:et.getPrimaries(T.colorSpace),Ie=T.colorSpace===Xn||Ce===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const We=T.isCompressedTexture||T.image[0].isCompressedTexture,Ee=T.image[0]&&T.image[0].isDataTexture,K=[];for(let ye=0;ye<6;ye++)!We&&!Ee?K[ye]=v(T.image[ye],!0,r.maxCubemapSize):K[ye]=Ee?T.image[ye].image:T.image[ye],K[ye]=D(T,K[ye]);const _e=K[0],Me=s.convert(T.format,T.colorSpace),be=s.convert(T.type),Fe=_(T.internalFormat,Me,be,T.colorSpace),Re=T.isVideoTexture!==!0,Ue=de.__version===void 0||he===!0,$=ue.dataReady;let we=R(T,_e);xe(n.TEXTURE_CUBE_MAP,T);let fe;if(We){Re&&Ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Fe,_e.width,_e.height);for(let ye=0;ye<6;ye++){fe=K[ye].mipmaps;for(let Pe=0;Pe<fe.length;Pe++){const Te=fe[Pe];T.format!==nn?Me!==null?Re?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe,0,0,Te.width,Te.height,Me,Te.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe,Fe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Re?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe,0,0,Te.width,Te.height,Me,be,Te.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe,Fe,Te.width,Te.height,0,Me,be,Te.data)}}}else{if(fe=T.mipmaps,Re&&Ue){fe.length>0&&we++;const ye=ae(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Fe,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ee){Re?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,K[ye].width,K[ye].height,Me,be,K[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Fe,K[ye].width,K[ye].height,0,Me,be,K[ye].data);for(let Pe=0;Pe<fe.length;Pe++){const ke=fe[Pe].image[ye].image;Re?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe+1,0,0,ke.width,ke.height,Me,be,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe+1,Fe,ke.width,ke.height,0,Me,be,ke.data)}}else{Re?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Me,be,K[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Fe,Me,be,K[ye]);for(let Pe=0;Pe<fe.length;Pe++){const Te=fe[Pe];Re?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe+1,0,0,Me,be,Te.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Pe+1,Fe,Me,be,Te.image[ye])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),de.__version=ue.version,T.onUpdate&&T.onUpdate(T)}F.__version=T.version}function k(F,T,re,he,ue,de){const Ce=s.convert(re.format,re.colorSpace),Le=s.convert(re.type),Ie=_(re.internalFormat,Ce,Le,re.colorSpace),We=i.get(T),Ee=i.get(re);if(Ee.__renderTarget=T,!We.__hasExternalTextures){const K=Math.max(1,T.width>>de),_e=Math.max(1,T.height>>de);ue===n.TEXTURE_3D||ue===n.TEXTURE_2D_ARRAY?t.texImage3D(ue,de,Ie,K,_e,T.depth,0,Ce,Le,null):t.texImage2D(ue,de,Ie,K,_e,0,Ce,Le,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),Q(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ue,Ee.__webglTexture,0,Z(T)):(ue===n.TEXTURE_2D||ue>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ue<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ue,Ee.__webglTexture,de),t.bindFramebuffer(n.FRAMEBUFFER,null)}function P(F,T,re){if(n.bindRenderbuffer(n.RENDERBUFFER,F),T.depthBuffer){const he=T.depthTexture,ue=he&&he.isDepthTexture?he.type:null,de=y(T.stencilBuffer,ue),Ce=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=Z(T);Q(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,de,T.width,T.height):re?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,de,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,de,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,F)}else{const he=T.textures;for(let ue=0;ue<he.length;ue++){const de=he[ue],Ce=s.convert(de.format,de.colorSpace),Le=s.convert(de.type),Ie=_(de.internalFormat,Ce,Le,de.colorSpace),We=Z(T);re&&Q(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,We,Ie,T.width,T.height):Q(T)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,We,Ie,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(F,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=i.get(T.depthTexture);he.__renderTarget=T,(!he.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);const ue=he.__webglTexture,de=Z(T);if(T.depthTexture.format===ir)Q(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ue,0);else if(T.depthTexture.format===dr)Q(T)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0,de):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ue,0);else throw new Error("Unknown depthTexture format")}function ve(F){const T=i.get(F),re=F.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==F.depthTexture){const he=F.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),he){const ue=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,he.removeEventListener("dispose",ue)};he.addEventListener("dispose",ue),T.__depthDisposeCallback=ue}T.__boundDepthTexture=he}if(F.depthTexture&&!T.__autoAllocateDepthBuffer){if(re)throw new Error("target.depthTexture not supported in Cube render targets");ie(T.__webglFramebuffer,F)}else if(re){T.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[he]),T.__webglDepthbuffer[he]===void 0)T.__webglDepthbuffer[he]=n.createRenderbuffer(),P(T.__webglDepthbuffer[he],F,!1);else{const ue=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ue,n.RENDERBUFFER,de)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),P(T.__webglDepthbuffer,F,!1);else{const he=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ue)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function G(F,T,re){const he=i.get(F);T!==void 0&&k(he.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),re!==void 0&&ve(F)}function te(F){const T=F.texture,re=i.get(F),he=i.get(T);F.addEventListener("dispose",A);const ue=F.textures,de=F.isWebGLCubeRenderTarget===!0,Ce=ue.length>1;if(Ce||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=T.version,a.memory.textures++),de){re.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(T.mipmaps&&T.mipmaps.length>0){re.__webglFramebuffer[Le]=[];for(let Ie=0;Ie<T.mipmaps.length;Ie++)re.__webglFramebuffer[Le][Ie]=n.createFramebuffer()}else re.__webglFramebuffer[Le]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){re.__webglFramebuffer=[];for(let Le=0;Le<T.mipmaps.length;Le++)re.__webglFramebuffer[Le]=n.createFramebuffer()}else re.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let Le=0,Ie=ue.length;Le<Ie;Le++){const We=i.get(ue[Le]);We.__webglTexture===void 0&&(We.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&Q(F)===!1){re.__webglMultisampledFramebuffer=n.createFramebuffer(),re.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,re.__webglMultisampledFramebuffer);for(let Le=0;Le<ue.length;Le++){const Ie=ue[Le];re.__webglColorRenderbuffer[Le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,re.__webglColorRenderbuffer[Le]);const We=s.convert(Ie.format,Ie.colorSpace),Ee=s.convert(Ie.type),K=_(Ie.internalFormat,We,Ee,Ie.colorSpace,F.isXRRenderTarget===!0),_e=Z(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,K,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,re.__webglColorRenderbuffer[Le])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(re.__webglDepthRenderbuffer=n.createRenderbuffer(),P(re.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(de){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),xe(n.TEXTURE_CUBE_MAP,T);for(let Le=0;Le<6;Le++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)k(re.__webglFramebuffer[Le][Ie],F,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ie);else k(re.__webglFramebuffer[Le],F,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let Le=0,Ie=ue.length;Le<Ie;Le++){const We=ue[Le],Ee=i.get(We);t.bindTexture(n.TEXTURE_2D,Ee.__webglTexture),xe(n.TEXTURE_2D,We),k(re.__webglFramebuffer,F,We,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,0),g(We)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Le=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Le=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Le,he.__webglTexture),xe(Le,T),T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)k(re.__webglFramebuffer[Ie],F,T,n.COLOR_ATTACHMENT0,Le,Ie);else k(re.__webglFramebuffer,F,T,n.COLOR_ATTACHMENT0,Le,0);g(T)&&p(Le),t.unbindTexture()}F.depthBuffer&&ve(F)}function Y(F){const T=F.textures;for(let re=0,he=T.length;re<he;re++){const ue=T[re];if(g(ue)){const de=b(F),Ce=i.get(ue).__webglTexture;t.bindTexture(de,Ce),p(de),t.unbindTexture()}}}const ne=[],L=[];function z(F){if(F.samples>0){if(Q(F)===!1){const T=F.textures,re=F.width,he=F.height;let ue=n.COLOR_BUFFER_BIT;const de=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(F),Le=T.length>1;if(Le)for(let Ie=0;Ie<T.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ue|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ue|=n.STENCIL_BUFFER_BIT)),Le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ie]);const We=i.get(T[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,We,0)}n.blitFramebuffer(0,0,re,he,0,0,re,he,ue,n.NEAREST),c===!0&&(ne.length=0,L.length=0,ne.push(n.COLOR_ATTACHMENT0+Ie),F.depthBuffer&&F.resolveDepthBuffer===!1&&(ne.push(de),L.push(de),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Le)for(let Ie=0;Ie<T.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Ie]);const We=i.get(T[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,We,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&c){const T=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Z(F){return Math.min(r.maxSamples,F.samples)}function Q(F){const T=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function U(F){const T=a.render.frame;u.get(F)!==T&&(u.set(F,T),F.update())}function D(F,T){const re=F.colorSpace,he=F.format,ue=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||re!==hr&&re!==Xn&&(et.getTransfer(re)===ot?(he!==nn||ue!==Fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",re)),T}function ae(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(d.width=F.naturalWidth||F.width,d.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(d.width=F.displayWidth,d.height=F.displayHeight):(d.width=F.width,d.height=F.height),d}this.allocateTextureUnit=H,this.resetTextureUnits=N,this.setTexture2D=X,this.setTexture2DArray=q,this.setTexture3D=J,this.setTextureCube=I,this.rebindTextures=G,this.setupRenderTarget=te,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=z,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=k,this.useMultisampledRTT=Q}function q4(n,e){function t(i,r=Xn){let s;const a=et.getTransfer(r);if(i===Fn)return n.UNSIGNED_BYTE;if(i===Wl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Zl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Qd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Kd)return n.BYTE;if(i===Jd)return n.SHORT;if(i===qr)return n.UNSIGNED_SHORT;if(i===Gl)return n.INT;if(i===Ci)return n.UNSIGNED_INT;if(i===Rn)return n.FLOAT;if(i===ts)return n.HALF_FLOAT;if(i===eu)return n.ALPHA;if(i===tu)return n.RGB;if(i===nn)return n.RGBA;if(i===nu)return n.LUMINANCE;if(i===iu)return n.LUMINANCE_ALPHA;if(i===ir)return n.DEPTH_COMPONENT;if(i===dr)return n.DEPTH_STENCIL;if(i===ru)return n.RED;if(i===ql)return n.RED_INTEGER;if(i===su)return n.RG;if(i===Xl)return n.RG_INTEGER;if(i===Yl)return n.RGBA_INTEGER;if(i===zs||i===Vs||i===js||i===Gs)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===zs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===js)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===zs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Vs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===js)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Gs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xo||i===Yo||i===$o||i===Ko)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Xo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$o)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ko)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Jo||i===Qo||i===el)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Jo||i===Qo)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===el)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===tl||i===nl||i===il||i===rl||i===sl||i===al||i===ol||i===ll||i===cl||i===dl||i===ul||i===hl||i===fl||i===pl)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===tl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===nl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===il)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===sl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===al)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ol)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ll)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===cl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===dl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ul)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===hl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===fl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===pl)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ws||i===ml||i===gl)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ws)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ml)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===gl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===au||i===xl||i===vl||i===_l)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ws)return s.COMPRESSED_RED_RGTC1_EXT;if(i===xl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vl)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===_l)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===cr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class X4 extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Yn extends Gt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Y4={type:"move"};class po{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new se,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new se),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new se,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new se),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const l=this._targetRay,c=this._grip,d=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(d&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(d,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=d.joints["index-finger-tip"],h=d.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,x=.005;d.inputState.pinching&&f>m+x?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!d.inputState.pinching&&f<=m-x&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));l!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Y4)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),d!==null&&(d.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const $4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,K4=`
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

}`;class J4{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Dt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Wt({vertexShader:$4,fragmentShader:K4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Lt(new gr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Q4 extends fr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,l="local-floor",c=1,d=null,u=null,h=null,f=null,m=null,x=null;const v=new J4,g=t.getContextAttributes();let p=null,b=null;const _=[],y=[],R=new Se;let E=null;const A=new jt;A.viewport=new ut;const C=new jt;C.viewport=new ut;const S=[A,C],w=new X4;let B=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let V=_[j];return V===void 0&&(V=new po,_[j]=V),V.getTargetRaySpace()},this.getControllerGrip=function(j){let V=_[j];return V===void 0&&(V=new po,_[j]=V),V.getGripSpace()},this.getHand=function(j){let V=_[j];return V===void 0&&(V=new po,_[j]=V),V.getHandSpace()};function H(j){const V=y.indexOf(j.inputSource);if(V===-1)return;const k=_[V];k!==void 0&&(k.update(j.inputSource,j.frame,d||a),k.dispatchEvent({type:j.type,data:j.inputSource}))}function W(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",X);for(let j=0;j<_.length;j++){const V=y[j];V!==null&&(y[j]=null,_[j].disconnect(V))}B=null,N=null,v.reset(),e.setRenderTarget(p),m=null,f=null,h=null,r=null,b=null,Ae.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){l=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||a},this.setReferenceSpace=function(j){d=j},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",W),r.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(R),r.renderState.layers===void 0){const V={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,V),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),b=new Jn(m.framebufferWidth,m.framebufferHeight,{format:nn,type:Fn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let V=null,k=null,P=null;g.depth&&(P=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,V=g.stencil?dr:ir,k=g.stencil?cr:Ci);const ie={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(ie),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),b=new Jn(f.textureWidth,f.textureHeight,{format:nn,type:Fn,depthTexture:new Mu(f.textureWidth,f.textureHeight,k,void 0,void 0,void 0,void 0,void 0,void 0,V),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),d=null,a=await r.requestReferenceSpace(l),Ae.setContext(r),Ae.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(j){for(let V=0;V<j.removed.length;V++){const k=j.removed[V],P=y.indexOf(k);P>=0&&(y[P]=null,_[P].disconnect(k))}for(let V=0;V<j.added.length;V++){const k=j.added[V];let P=y.indexOf(k);if(P===-1){for(let ve=0;ve<_.length;ve++)if(ve>=y.length){y.push(k),P=ve;break}else if(y[ve]===null){y[ve]=k,P=ve;break}if(P===-1)break}const ie=_[P];ie&&ie.connect(k)}}const q=new se,J=new se;function I(j,V,k){q.setFromMatrixPosition(V.matrixWorld),J.setFromMatrixPosition(k.matrixWorld);const P=q.distanceTo(J),ie=V.projectionMatrix.elements,ve=k.projectionMatrix.elements,G=ie[14]/(ie[10]-1),te=ie[14]/(ie[10]+1),Y=(ie[9]+1)/ie[5],ne=(ie[9]-1)/ie[5],L=(ie[8]-1)/ie[0],z=(ve[8]+1)/ve[0],Z=G*L,Q=G*z,U=P/(-L+z),D=U*-L;if(V.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(D),j.translateZ(U),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),ie[10]===-1)j.projectionMatrix.copy(V.projectionMatrix),j.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{const ae=G+U,F=te+U,T=Z-D,re=Q+(P-D),he=Y*te/F*ae,ue=ne*te/F*ae;j.projectionMatrix.makePerspective(T,re,he,ue,ae,F),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function oe(j,V){V===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(V.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let V=j.near,k=j.far;v.texture!==null&&(v.depthNear>0&&(V=v.depthNear),v.depthFar>0&&(k=v.depthFar)),w.near=C.near=A.near=V,w.far=C.far=A.far=k,(B!==w.near||N!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),B=w.near,N=w.far),A.layers.mask=j.layers.mask|2,C.layers.mask=j.layers.mask|4,w.layers.mask=A.layers.mask|C.layers.mask;const P=j.parent,ie=w.cameras;oe(w,P);for(let ve=0;ve<ie.length;ve++)oe(ie[ve],P);ie.length===2?I(w,A,C):w.projectionMatrix.copy(A.projectionMatrix),me(j,w,P)};function me(j,V,k){k===null?j.matrix.copy(V.matrixWorld):(j.matrix.copy(k.matrixWorld),j.matrix.invert(),j.matrix.multiply(V.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(V.projectionMatrix),j.projectionMatrixInverse.copy(V.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=yl*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(j){c=j,f!==null&&(f.fixedFoveation=j),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=j)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let ee=null;function xe(j,V){if(u=V.getViewerPose(d||a),x=V,u!==null){const k=u.views;m!==null&&(e.setRenderTargetFramebuffer(b,m.framebuffer),e.setRenderTarget(b));let P=!1;k.length!==w.cameras.length&&(w.cameras.length=0,P=!0);for(let ve=0;ve<k.length;ve++){const G=k[ve];let te=null;if(m!==null)te=m.getViewport(G);else{const ne=h.getViewSubImage(f,G);te=ne.viewport,ve===0&&(e.setRenderTargetTextures(b,ne.colorTexture,f.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(b))}let Y=S[ve];Y===void 0&&(Y=new jt,Y.layers.enable(ve),Y.viewport=new ut,S[ve]=Y),Y.matrix.fromArray(G.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(G.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(te.x,te.y,te.width,te.height),ve===0&&(w.matrix.copy(Y.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),P===!0&&w.cameras.push(Y)}const ie=r.enabledFeatures;if(ie&&ie.includes("depth-sensing")){const ve=h.getDepthInformation(k[0]);ve&&ve.isValid&&ve.texture&&v.init(e,ve,r.renderState)}}for(let k=0;k<_.length;k++){const P=y[k],ie=_[k];P!==null&&ie!==void 0&&ie.update(P,V,d||a)}ee&&ee(j,V),V.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:V}),x=null}const Ae=new yu;Ae.setAnimationLoop(xe),this.setAnimationLoop=function(j){ee=j},this.dispose=function(){}}}const si=new Dn,ex=new ht;function tx(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,gu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,b,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),x(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&l(g,p)):p.isPointsMaterial?c(g,p,b,_):p.isSpriteMaterial?d(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Ot&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Ot&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const b=e.get(p),_=b.envMap,y=b.envMapRotation;_&&(g.envMap.value=_,si.copy(y),si.x*=-1,si.y*=-1,si.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(si.y*=-1,si.z*=-1),g.envMapRotation.value.setFromMatrix4(ex.makeRotationFromEuler(si)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function l(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function d(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ot&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const b=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function nx(n,e,t,i){let r={},s={},a=[];const l=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,_){const y=_.program;i.uniformBlockBinding(b,y)}function d(b,_){let y=r[b.id];y===void 0&&(x(b),y=u(b),r[b.id]=y,b.addEventListener("dispose",g));const R=_.program;i.updateUBOMapping(b,R);const E=e.render.frame;s[b.id]!==E&&(f(b),s[b.id]=E)}function u(b){const _=h();b.__bindingPointIndex=_;const y=n.createBuffer(),R=b.__size,E=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,R,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function h(){for(let b=0;b<l;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(b){const _=r[b.id],y=b.uniforms,R=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,A=y.length;E<A;E++){const C=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,w=C.length;S<w;S++){const B=C[S];if(m(B,E,S,R)===!0){const N=B.__offset,H=Array.isArray(B.value)?B.value:[B.value];let W=0;for(let X=0;X<H.length;X++){const q=H[X],J=v(q);typeof q=="number"||typeof q=="boolean"?(B.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,N+W,B.__data)):q.isMatrix3?(B.__data[0]=q.elements[0],B.__data[1]=q.elements[1],B.__data[2]=q.elements[2],B.__data[3]=0,B.__data[4]=q.elements[3],B.__data[5]=q.elements[4],B.__data[6]=q.elements[5],B.__data[7]=0,B.__data[8]=q.elements[6],B.__data[9]=q.elements[7],B.__data[10]=q.elements[8],B.__data[11]=0):(q.toArray(B.__data,W),W+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,B.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(b,_,y,R){const E=b.value,A=_+"_"+y;if(R[A]===void 0)return typeof E=="number"||typeof E=="boolean"?R[A]=E:R[A]=E.clone(),!0;{const C=R[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return R[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function x(b){const _=b.uniforms;let y=0;const R=16;for(let A=0,C=_.length;A<C;A++){const S=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,B=S.length;w<B;w++){const N=S[w],H=Array.isArray(N.value)?N.value:[N.value];for(let W=0,X=H.length;W<X;W++){const q=H[W],J=v(q),I=y%R,oe=I%J.boundary,me=I+oe;y+=oe,me!==0&&R-me<J.storage&&(y+=R-me),N.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=J.storage}}}const E=y%R;return E>0&&(y+=R-E),b.__size=y,b.__cache={},this}function v(b){const _={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(_.boundary=4,_.storage=4):b.isVector2?(_.boundary=8,_.storage=8):b.isVector3||b.isColor?(_.boundary=16,_.storage=12):b.isVector4?(_.boundary=16,_.storage=16):b.isMatrix3?(_.boundary=48,_.storage=48):b.isMatrix4?(_.boundary=64,_.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),_}function g(b){const _=b.target;_.removeEventListener("dispose",g);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const b in r)n.deleteBuffer(r[b]);a=[],r={},s={}}return{bind:c,update:d,dispose:p}}class Jl{constructor(e={}){const{canvas:t=Gp(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:d=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const x=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const b=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Vt,this.toneMapping=Kn,this.toneMappingExposure=1;const y=this;let R=!1,E=0,A=0,C=null,S=-1,w=null;const B=new ut,N=new ut;let H=null;const W=new st(0);let X=0,q=t.width,J=t.height,I=1,oe=null,me=null;const ee=new ut(0,0,q,J),xe=new ut(0,0,q,J);let Ae=!1;const j=new _u;let V=!1,k=!1;const P=new ht,ie=new ht,ve=new se,G=new ut,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function ne(){return C===null?I:1}let L=i;function z(O,ce){return t.getContext(O,ce)}try{const O={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:d,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${jl}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Pe,!1),t.addEventListener("webglcontextcreationerror",Te,!1),L===null){const ce="webgl2";if(L=z(ce,O),L===null)throw z(ce)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let Z,Q,U,D,ae,F,T,re,he,ue,de,Ce,Le,Ie,We,Ee,K,_e,Me,be,Fe,Re,Ue,$;function we(){Z=new lg(L),Z.init(),Re=new q4(L,Z),Q=new ng(L,Z,e,Re),U=new G4(L,Z),Q.reverseDepthBuffer&&f&&U.buffers.depth.setReversed(!0),D=new ug(L),ae=new R4,F=new Z4(L,Z,U,ae,Q,Re,D),T=new rg(y),re=new og(y),he=new v2(L),Ue=new eg(L,he),ue=new cg(L,he,D,Ue),de=new fg(L,ue,he,D),Me=new hg(L,Q,F),Ee=new ig(ae),Ce=new T4(y,T,re,Z,Q,Ue,Ee),Le=new tx(y,ae),Ie=new P4,We=new k4(Z),_e=new Q3(y,T,re,U,de,m,c),K=new V4(y,de,Q),$=new nx(L,D,Q,U),be=new tg(L,Z,D),Fe=new dg(L,Z,D),D.programs=Ce.programs,y.capabilities=Q,y.extensions=Z,y.properties=ae,y.renderLists=Ie,y.shadowMap=K,y.state=U,y.info=D}we();const fe=new Q4(y,L);this.xr=fe,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){const O=Z.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){const O=Z.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(O){O!==void 0&&(I=O,this.setSize(q,J,!1))},this.getSize=function(O){return O.set(q,J)},this.setSize=function(O,ce,ge=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=O,J=ce,t.width=Math.floor(O*I),t.height=Math.floor(ce*I),ge===!0&&(t.style.width=O+"px",t.style.height=ce+"px"),this.setViewport(0,0,O,ce)},this.getDrawingBufferSize=function(O){return O.set(q*I,J*I).floor()},this.setDrawingBufferSize=function(O,ce,ge){q=O,J=ce,I=ge,t.width=Math.floor(O*ge),t.height=Math.floor(ce*ge),this.setViewport(0,0,O,ce)},this.getCurrentViewport=function(O){return O.copy(B)},this.getViewport=function(O){return O.copy(ee)},this.setViewport=function(O,ce,ge,pe){O.isVector4?ee.set(O.x,O.y,O.z,O.w):ee.set(O,ce,ge,pe),U.viewport(B.copy(ee).multiplyScalar(I).round())},this.getScissor=function(O){return O.copy(xe)},this.setScissor=function(O,ce,ge,pe){O.isVector4?xe.set(O.x,O.y,O.z,O.w):xe.set(O,ce,ge,pe),U.scissor(N.copy(xe).multiplyScalar(I).round())},this.getScissorTest=function(){return Ae},this.setScissorTest=function(O){U.setScissorTest(Ae=O)},this.setOpaqueSort=function(O){oe=O},this.setTransparentSort=function(O){me=O},this.getClearColor=function(O){return O.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(O=!0,ce=!0,ge=!0){let pe=0;if(O){let le=!1;if(C!==null){const Ne=C.texture.format;le=Ne===Yl||Ne===Xl||Ne===ql}if(le){const Ne=C.texture.type,Oe=Ne===Fn||Ne===Ci||Ne===qr||Ne===cr||Ne===Wl||Ne===Zl,Be=_e.getClearColor(),ze=_e.getClearAlpha(),qe=Be.r,Xe=Be.g,je=Be.b;Oe?(x[0]=qe,x[1]=Xe,x[2]=je,x[3]=ze,L.clearBufferuiv(L.COLOR,0,x)):(v[0]=qe,v[1]=Xe,v[2]=je,v[3]=ze,L.clearBufferiv(L.COLOR,0,v))}else pe|=L.COLOR_BUFFER_BIT}ce&&(pe|=L.DEPTH_BUFFER_BIT),ge&&(pe|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Pe,!1),t.removeEventListener("webglcontextcreationerror",Te,!1),Ie.dispose(),We.dispose(),ae.dispose(),T.dispose(),re.dispose(),de.dispose(),Ue.dispose(),$.dispose(),Ce.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",an),fe.removeEventListener("sessionend",on),Bt.stop()};function ye(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function Pe(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;const O=D.autoReset,ce=K.enabled,ge=K.autoUpdate,pe=K.needsUpdate,le=K.type;we(),D.autoReset=O,K.enabled=ce,K.autoUpdate=ge,K.needsUpdate=pe,K.type=le}function Te(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function ke(O){const ce=O.target;ce.removeEventListener("dispose",ke),Ve(ce)}function Ve(O){tt(O),ae.remove(O)}function tt(O){const ce=ae.get(O).programs;ce!==void 0&&(ce.forEach(function(ge){Ce.releaseProgram(ge)}),O.isShaderMaterial&&Ce.releaseShaderCache(O))}this.renderBufferDirect=function(O,ce,ge,pe,le,Ne){ce===null&&(ce=te);const Oe=le.isMesh&&le.matrixWorld.determinant()<0,Be=rs(O,ce,ge,pe,le);U.setMaterial(pe,Oe);let ze=ge.index,qe=1;if(pe.wireframe===!0){if(ze=ue.getWireframeAttribute(ge),ze===void 0)return;qe=2}const Xe=ge.drawRange,je=ge.attributes.position;let Ke=Xe.start*qe,nt=(Xe.start+Xe.count)*qe;Ne!==null&&(Ke=Math.max(Ke,Ne.start*qe),nt=Math.min(nt,(Ne.start+Ne.count)*qe)),ze!==null?(Ke=Math.max(Ke,0),nt=Math.min(nt,ze.count)):je!=null&&(Ke=Math.max(Ke,0),nt=Math.min(nt,je.count));const it=nt-Ke;if(it<0||it===1/0)return;Ue.setup(le,pe,Be,ge,ze);let Mt,Ye=be;if(ze!==null&&(Mt=he.get(ze),Ye=Fe,Ye.setIndex(Mt)),le.isMesh)pe.wireframe===!0?(U.setLineWidth(pe.wireframeLinewidth*ne()),Ye.setMode(L.LINES)):Ye.setMode(L.TRIANGLES);else if(le.isLine){let He=pe.linewidth;He===void 0&&(He=1),U.setLineWidth(He*ne()),le.isLineSegments?Ye.setMode(L.LINES):le.isLineLoop?Ye.setMode(L.LINE_LOOP):Ye.setMode(L.LINE_STRIP)}else le.isPoints?Ye.setMode(L.POINTS):le.isSprite&&Ye.setMode(L.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)Ye.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(Z.get("WEBGL_multi_draw"))Ye.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{const He=le._multiDrawStarts,wt=le._multiDrawCounts,Je=le._multiDrawCount,Et=ze?he.get(ze).bytesPerElement:1,Bn=ae.get(pe).currentProgram.getUniforms();for(let At=0;At<Je;At++)Bn.setValue(L,"_gl_DrawID",At),Ye.render(He[At]/Et,wt[At])}else if(le.isInstancedMesh)Ye.renderInstances(Ke,it,le.count);else if(ge.isInstancedBufferGeometry){const He=ge._maxInstanceCount!==void 0?ge._maxInstanceCount:1/0,wt=Math.min(ge.instanceCount,He);Ye.renderInstances(Ke,it,wt)}else Ye.render(Ke,it)};function Ge(O,ce,ge){O.transparent===!0&&O.side===Tn&&O.forceSinglePass===!1?(O.side=Ot,O.needsUpdate=!0,cn(O,ce,ge),O.side=In,O.needsUpdate=!0,cn(O,ce,ge),O.side=Tn):cn(O,ce,ge)}this.compile=function(O,ce,ge=null){ge===null&&(ge=O),p=We.get(ge),p.init(ce),_.push(p),ge.traverseVisible(function(le){le.isLight&&le.layers.test(ce.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),O!==ge&&O.traverseVisible(function(le){le.isLight&&le.layers.test(ce.layers)&&(p.pushLight(le),le.castShadow&&p.pushShadow(le))}),p.setupLights();const pe=new Set;return O.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;const Ne=le.material;if(Ne)if(Array.isArray(Ne))for(let Oe=0;Oe<Ne.length;Oe++){const Be=Ne[Oe];Ge(Be,ge,le),pe.add(Be)}else Ge(Ne,ge,le),pe.add(Ne)}),_.pop(),p=null,pe},this.compileAsync=function(O,ce,ge=null){const pe=this.compile(O,ce,ge);return new Promise(le=>{function Ne(){if(pe.forEach(function(Oe){ae.get(Oe).currentProgram.isReady()&&pe.delete(Oe)}),pe.size===0){le(O);return}setTimeout(Ne,10)}Z.get("KHR_parallel_shader_compile")!==null?Ne():setTimeout(Ne,10)})};let lt=null;function Pt(O){lt&&lt(O)}function an(){Bt.stop()}function on(){Bt.start()}const Bt=new yu;Bt.setAnimationLoop(Pt),typeof self<"u"&&Bt.setContext(self),this.setAnimationLoop=function(O){lt=O,fe.setAnimationLoop(O),O===null?Bt.stop():Bt.start()},fe.addEventListener("sessionstart",an),fe.addEventListener("sessionend",on),this.render=function(O,ce){if(ce!==void 0&&ce.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ce.parent===null&&ce.matrixWorldAutoUpdate===!0&&ce.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(ce),ce=fe.getCamera()),O.isScene===!0&&O.onBeforeRender(y,O,ce,C),p=We.get(O,_.length),p.init(ce),_.push(p),ie.multiplyMatrices(ce.projectionMatrix,ce.matrixWorldInverse),j.setFromProjectionMatrix(ie),k=this.localClippingEnabled,V=Ee.init(this.clippingPlanes,k),g=Ie.get(O,b.length),g.init(),b.push(g),fe.enabled===!0&&fe.isPresenting===!0){const Ne=y.xr.getDepthSensingMesh();Ne!==null&&rt(Ne,ce,-1/0,y.sortObjects)}rt(O,ce,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(oe,me),Y=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Y&&_e.addToRenderList(g,O),this.info.render.frame++,V===!0&&Ee.beginShadows();const ge=p.state.shadowsArray;K.render(ge,O,ce),V===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const pe=g.opaque,le=g.transmissive;if(p.setupLights(),ce.isArrayCamera){const Ne=ce.cameras;if(le.length>0)for(let Oe=0,Be=Ne.length;Oe<Be;Oe++){const ze=Ne[Oe];On(pe,le,O,ze)}Y&&_e.render(O);for(let Oe=0,Be=Ne.length;Oe<Be;Oe++){const ze=Ne[Oe];kn(g,O,ze,ze.viewport)}}else le.length>0&&On(pe,le,O,ce),Y&&_e.render(O),kn(g,O,ce);C!==null&&(F.updateMultisampleRenderTarget(C),F.updateRenderTargetMipmap(C)),O.isScene===!0&&O.onAfterRender(y,O,ce),Ue.resetDefaultState(),S=-1,w=null,_.pop(),_.length>0?(p=_[_.length-1],V===!0&&Ee.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function rt(O,ce,ge,pe){if(O.visible===!1)return;if(O.layers.test(ce.layers)){if(O.isGroup)ge=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(ce);else if(O.isLight)p.pushLight(O),O.castShadow&&p.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||j.intersectsSprite(O)){pe&&G.setFromMatrixPosition(O.matrixWorld).applyMatrix4(ie);const Oe=de.update(O),Be=O.material;Be.visible&&g.push(O,Oe,Be,ge,G.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||j.intersectsObject(O))){const Oe=de.update(O),Be=O.material;if(pe&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),G.copy(O.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),G.copy(Oe.boundingSphere.center)),G.applyMatrix4(O.matrixWorld).applyMatrix4(ie)),Array.isArray(Be)){const ze=Oe.groups;for(let qe=0,Xe=ze.length;qe<Xe;qe++){const je=ze[qe],Ke=Be[je.materialIndex];Ke&&Ke.visible&&g.push(O,Oe,Ke,ge,G.z,je)}}else Be.visible&&g.push(O,Oe,Be,ge,G.z,null)}}const Ne=O.children;for(let Oe=0,Be=Ne.length;Oe<Be;Oe++)rt(Ne[Oe],ce,ge,pe)}function kn(O,ce,ge,pe){const le=O.opaque,Ne=O.transmissive,Oe=O.transparent;p.setupLightsView(ge),V===!0&&Ee.setGlobalState(y.clippingPlanes,ge),pe&&U.viewport(B.copy(pe)),le.length>0&&ln(le,ce,ge),Ne.length>0&&ln(Ne,ce,ge),Oe.length>0&&ln(Oe,ce,ge),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function On(O,ce,ge,pe){if((ge.isScene===!0?ge.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[pe.id]===void 0&&(p.state.transmissionRenderTarget[pe.id]=new Jn(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")||Z.has("EXT_color_buffer_float")?ts:Fn,minFilter:xi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const Ne=p.state.transmissionRenderTarget[pe.id],Oe=pe.viewport||B;Ne.setSize(Oe.z,Oe.w);const Be=y.getRenderTarget();y.setRenderTarget(Ne),y.getClearColor(W),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Y&&_e.render(ge);const ze=y.toneMapping;y.toneMapping=Kn;const qe=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),p.setupLightsView(pe),V===!0&&Ee.setGlobalState(y.clippingPlanes,pe),ln(O,ge,pe),F.updateMultisampleRenderTarget(Ne),F.updateRenderTargetMipmap(Ne),Z.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let je=0,Ke=ce.length;je<Ke;je++){const nt=ce[je],it=nt.object,Mt=nt.geometry,Ye=nt.material,He=nt.group;if(Ye.side===Tn&&it.layers.test(pe.layers)){const wt=Ye.side;Ye.side=Ot,Ye.needsUpdate=!0,yr(it,ge,pe,Mt,Ye,He),Ye.side=wt,Ye.needsUpdate=!0,Xe=!0}}Xe===!0&&(F.updateMultisampleRenderTarget(Ne),F.updateRenderTargetMipmap(Ne))}y.setRenderTarget(Be),y.setClearColor(W,X),qe!==void 0&&(pe.viewport=qe),y.toneMapping=ze}function ln(O,ce,ge){const pe=ce.isScene===!0?ce.overrideMaterial:null;for(let le=0,Ne=O.length;le<Ne;le++){const Oe=O[le],Be=Oe.object,ze=Oe.geometry,qe=pe===null?Oe.material:pe,Xe=Oe.group;Be.layers.test(ge.layers)&&yr(Be,ce,ge,ze,qe,Xe)}}function yr(O,ce,ge,pe,le,Ne){O.onBeforeRender(y,ce,ge,pe,le,Ne),O.modelViewMatrix.multiplyMatrices(ge.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),le.onBeforeRender(y,ce,ge,pe,O,Ne),le.transparent===!0&&le.side===Tn&&le.forceSinglePass===!1?(le.side=Ot,le.needsUpdate=!0,y.renderBufferDirect(ge,ce,pe,le,O,Ne),le.side=In,le.needsUpdate=!0,y.renderBufferDirect(ge,ce,pe,le,O,Ne),le.side=Tn):y.renderBufferDirect(ge,ce,pe,le,O,Ne),O.onAfterRender(y,ce,ge,pe,le,Ne)}function cn(O,ce,ge){ce.isScene!==!0&&(ce=te);const pe=ae.get(O),le=p.state.lights,Ne=p.state.shadowsArray,Oe=le.state.version,Be=Ce.getParameters(O,le.state,Ne,ce,ge),ze=Ce.getProgramCacheKey(Be);let qe=pe.programs;pe.environment=O.isMeshStandardMaterial?ce.environment:null,pe.fog=ce.fog,pe.envMap=(O.isMeshStandardMaterial?re:T).get(O.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&O.envMap===null?ce.environmentRotation:O.envMapRotation,qe===void 0&&(O.addEventListener("dispose",ke),qe=new Map,pe.programs=qe);let Xe=qe.get(ze);if(Xe!==void 0){if(pe.currentProgram===Xe&&pe.lightsStateVersion===Oe)return yt(O,Be),Xe}else Be.uniforms=Ce.getUniforms(O),O.onBeforeCompile(Be,y),Xe=Ce.acquireProgram(Be,ze),qe.set(ze,Xe),pe.uniforms=Be.uniforms;const je=pe.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(je.clippingPlanes=Ee.uniform),yt(O,Be),pe.needsLights=as(O),pe.lightsStateVersion=Oe,pe.needsLights&&(je.ambientLightColor.value=le.state.ambient,je.lightProbe.value=le.state.probe,je.directionalLights.value=le.state.directional,je.directionalLightShadows.value=le.state.directionalShadow,je.spotLights.value=le.state.spot,je.spotLightShadows.value=le.state.spotShadow,je.rectAreaLights.value=le.state.rectArea,je.ltc_1.value=le.state.rectAreaLTC1,je.ltc_2.value=le.state.rectAreaLTC2,je.pointLights.value=le.state.point,je.pointLightShadows.value=le.state.pointShadow,je.hemisphereLights.value=le.state.hemi,je.directionalShadowMap.value=le.state.directionalShadowMap,je.directionalShadowMatrix.value=le.state.directionalShadowMatrix,je.spotShadowMap.value=le.state.spotShadowMap,je.spotLightMatrix.value=le.state.spotLightMatrix,je.spotLightMap.value=le.state.spotLightMap,je.pointShadowMap.value=le.state.pointShadowMap,je.pointShadowMatrix.value=le.state.pointShadowMatrix),pe.currentProgram=Xe,pe.uniformsList=null,Xe}function Ri(O){if(O.uniformsList===null){const ce=O.currentProgram.getUniforms();O.uniformsList=Zs.seqWithValue(ce.seq,O.uniforms)}return O.uniformsList}function yt(O,ce){const ge=ae.get(O);ge.outputColorSpace=ce.outputColorSpace,ge.batching=ce.batching,ge.batchingColor=ce.batchingColor,ge.instancing=ce.instancing,ge.instancingColor=ce.instancingColor,ge.instancingMorph=ce.instancingMorph,ge.skinning=ce.skinning,ge.morphTargets=ce.morphTargets,ge.morphNormals=ce.morphNormals,ge.morphColors=ce.morphColors,ge.morphTargetsCount=ce.morphTargetsCount,ge.numClippingPlanes=ce.numClippingPlanes,ge.numIntersection=ce.numClipIntersection,ge.vertexAlphas=ce.vertexAlphas,ge.vertexTangents=ce.vertexTangents,ge.toneMapping=ce.toneMapping}function rs(O,ce,ge,pe,le){ce.isScene!==!0&&(ce=te),F.resetTextureUnits();const Ne=ce.fog,Oe=pe.isMeshStandardMaterial?ce.environment:null,Be=C===null?y.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:hr,ze=(pe.isMeshStandardMaterial?re:T).get(pe.envMap||Oe),qe=pe.vertexColors===!0&&!!ge.attributes.color&&ge.attributes.color.itemSize===4,Xe=!!ge.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),je=!!ge.morphAttributes.position,Ke=!!ge.morphAttributes.normal,nt=!!ge.morphAttributes.color;let it=Kn;pe.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(it=y.toneMapping);const Mt=ge.morphAttributes.position||ge.morphAttributes.normal||ge.morphAttributes.color,Ye=Mt!==void 0?Mt.length:0,He=ae.get(pe),wt=p.state.lights;if(V===!0&&(k===!0||O!==w)){const Ut=O===w&&pe.id===S;Ee.setState(pe,O,Ut)}let Je=!1;pe.version===He.__version?(He.needsLights&&He.lightsStateVersion!==wt.state.version||He.outputColorSpace!==Be||le.isBatchedMesh&&He.batching===!1||!le.isBatchedMesh&&He.batching===!0||le.isBatchedMesh&&He.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&He.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&He.instancing===!1||!le.isInstancedMesh&&He.instancing===!0||le.isSkinnedMesh&&He.skinning===!1||!le.isSkinnedMesh&&He.skinning===!0||le.isInstancedMesh&&He.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&He.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&He.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&He.instancingMorph===!1&&le.morphTexture!==null||He.envMap!==ze||pe.fog===!0&&He.fog!==Ne||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ee.numPlanes||He.numIntersection!==Ee.numIntersection)||He.vertexAlphas!==qe||He.vertexTangents!==Xe||He.morphTargets!==je||He.morphNormals!==Ke||He.morphColors!==nt||He.toneMapping!==it||He.morphTargetsCount!==Ye)&&(Je=!0):(Je=!0,He.__version=pe.version);let Et=He.currentProgram;Je===!0&&(Et=cn(pe,ce,le));let Bn=!1,At=!1,$t=!1;const at=Et.getUniforms(),qt=He.uniforms;if(U.useProgram(Et.program)&&(Bn=!0,At=!0,$t=!0),pe.id!==S&&(S=pe.id,At=!0),Bn||w!==O){U.buffers.depth.getReversed()?(P.copy(O.projectionMatrix),Zp(P),qp(P),at.setValue(L,"projectionMatrix",P)):at.setValue(L,"projectionMatrix",O.projectionMatrix),at.setValue(L,"viewMatrix",O.matrixWorldInverse);const Hn=at.map.cameraPosition;Hn!==void 0&&Hn.setValue(L,ve.setFromMatrixPosition(O.matrixWorld)),Q.logarithmicDepthBuffer&&at.setValue(L,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&at.setValue(L,"isOrthographic",O.isOrthographicCamera===!0),w!==O&&(w=O,At=!0,$t=!0)}if(le.isSkinnedMesh){at.setOptional(L,le,"bindMatrix"),at.setOptional(L,le,"bindMatrixInverse");const Ut=le.skeleton;Ut&&(Ut.boneTexture===null&&Ut.computeBoneTexture(),at.setValue(L,"boneTexture",Ut.boneTexture,F))}le.isBatchedMesh&&(at.setOptional(L,le,"batchingTexture"),at.setValue(L,"batchingTexture",le._matricesTexture,F),at.setOptional(L,le,"batchingIdTexture"),at.setValue(L,"batchingIdTexture",le._indirectTexture,F),at.setOptional(L,le,"batchingColorTexture"),le._colorsTexture!==null&&at.setValue(L,"batchingColorTexture",le._colorsTexture,F));const Qn=ge.morphAttributes;if((Qn.position!==void 0||Qn.normal!==void 0||Qn.color!==void 0)&&Me.update(le,ge,Et),(At||He.receiveShadow!==le.receiveShadow)&&(He.receiveShadow=le.receiveShadow,at.setValue(L,"receiveShadow",le.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(qt.envMap.value=ze,qt.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),pe.isMeshStandardMaterial&&pe.envMap===null&&ce.environment!==null&&(qt.envMapIntensity.value=ce.environmentIntensity),At&&(at.setValue(L,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&ss(qt,$t),Ne&&pe.fog===!0&&Le.refreshFogUniforms(qt,Ne),Le.refreshMaterialUniforms(qt,pe,I,J,p.state.transmissionRenderTarget[O.id]),Zs.upload(L,Ri(He),qt,F)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Zs.upload(L,Ri(He),qt,F),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&at.setValue(L,"center",le.center),at.setValue(L,"modelViewMatrix",le.modelViewMatrix),at.setValue(L,"normalMatrix",le.normalMatrix),at.setValue(L,"modelMatrix",le.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){const Ut=pe.uniformsGroups;for(let Hn=0,zn=Ut.length;Hn<zn;Hn++){const sc=Ut[Hn];$.update(sc,Et),$.bind(sc,Et)}}return Et}function ss(O,ce){O.ambientLightColor.needsUpdate=ce,O.lightProbe.needsUpdate=ce,O.directionalLights.needsUpdate=ce,O.directionalLightShadows.needsUpdate=ce,O.pointLights.needsUpdate=ce,O.pointLightShadows.needsUpdate=ce,O.spotLights.needsUpdate=ce,O.spotLightShadows.needsUpdate=ce,O.rectAreaLights.needsUpdate=ce,O.hemisphereLights.needsUpdate=ce}function as(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(O,ce,ge){ae.get(O.texture).__webglTexture=ce,ae.get(O.depthTexture).__webglTexture=ge;const pe=ae.get(O);pe.__hasExternalTextures=!0,pe.__autoAllocateDepthBuffer=ge===void 0,pe.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(O,ce){const ge=ae.get(O);ge.__webglFramebuffer=ce,ge.__useDefaultFramebuffer=ce===void 0},this.setRenderTarget=function(O,ce=0,ge=0){C=O,E=ce,A=ge;let pe=!0,le=null,Ne=!1,Oe=!1;if(O){const ze=ae.get(O);if(ze.__useDefaultFramebuffer!==void 0)U.bindFramebuffer(L.FRAMEBUFFER,null),pe=!1;else if(ze.__webglFramebuffer===void 0)F.setupRenderTarget(O);else if(ze.__hasExternalTextures)F.rebindTextures(O,ae.get(O.texture).__webglTexture,ae.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){const je=O.depthTexture;if(ze.__boundDepthTexture!==je){if(je!==null&&ae.has(je)&&(O.width!==je.image.width||O.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(O)}}const qe=O.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Oe=!0);const Xe=ae.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(Xe[ce])?le=Xe[ce][ge]:le=Xe[ce],Ne=!0):O.samples>0&&F.useMultisampledRTT(O)===!1?le=ae.get(O).__webglMultisampledFramebuffer:Array.isArray(Xe)?le=Xe[ge]:le=Xe,B.copy(O.viewport),N.copy(O.scissor),H=O.scissorTest}else B.copy(ee).multiplyScalar(I).floor(),N.copy(xe).multiplyScalar(I).floor(),H=Ae;if(U.bindFramebuffer(L.FRAMEBUFFER,le)&&pe&&U.drawBuffers(O,le),U.viewport(B),U.scissor(N),U.setScissorTest(H),Ne){const ze=ae.get(O.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+ce,ze.__webglTexture,ge)}else if(Oe){const ze=ae.get(O.texture),qe=ce||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,ze.__webglTexture,ge||0,qe)}S=-1},this.readRenderTargetPixels=function(O,ce,ge,pe,le,Ne,Oe){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ae.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){U.bindFramebuffer(L.FRAMEBUFFER,Be);try{const ze=O.texture,qe=ze.format,Xe=ze.type;if(!Q.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Q.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ce>=0&&ce<=O.width-pe&&ge>=0&&ge<=O.height-le&&L.readPixels(ce,ge,pe,le,Re.convert(qe),Re.convert(Xe),Ne)}finally{const ze=C!==null?ae.get(C).__webglFramebuffer:null;U.bindFramebuffer(L.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(O,ce,ge,pe,le,Ne,Oe){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ae.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){const ze=O.texture,qe=ze.format,Xe=ze.type;if(!Q.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Q.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(ce>=0&&ce<=O.width-pe&&ge>=0&&ge<=O.height-le){U.bindFramebuffer(L.FRAMEBUFFER,Be);const je=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.bufferData(L.PIXEL_PACK_BUFFER,Ne.byteLength,L.STREAM_READ),L.readPixels(ce,ge,pe,le,Re.convert(qe),Re.convert(Xe),0);const Ke=C!==null?ae.get(C).__webglFramebuffer:null;U.bindFramebuffer(L.FRAMEBUFFER,Ke);const nt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Wp(L,nt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,je),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Ne),L.deleteBuffer(je),L.deleteSync(nt),Ne}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(O,ce=null,ge=0){O.isTexture!==!0&&(Fr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),ce=arguments[0]||null,O=arguments[1]);const pe=Math.pow(2,-ge),le=Math.floor(O.image.width*pe),Ne=Math.floor(O.image.height*pe),Oe=ce!==null?ce.x:0,Be=ce!==null?ce.y:0;F.setTexture2D(O,0),L.copyTexSubImage2D(L.TEXTURE_2D,ge,0,0,Oe,Be,le,Ne),U.unbindTexture()},this.copyTextureToTexture=function(O,ce,ge=null,pe=null,le=0){O.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture function signature has changed."),pe=arguments[0]||null,O=arguments[1],ce=arguments[2],le=arguments[3]||0,ge=null);let Ne,Oe,Be,ze,qe,Xe,je,Ke,nt;const it=O.isCompressedTexture?O.mipmaps[le]:O.image;ge!==null?(Ne=ge.max.x-ge.min.x,Oe=ge.max.y-ge.min.y,Be=ge.isBox3?ge.max.z-ge.min.z:1,ze=ge.min.x,qe=ge.min.y,Xe=ge.isBox3?ge.min.z:0):(Ne=it.width,Oe=it.height,Be=it.depth||1,ze=0,qe=0,Xe=0),pe!==null?(je=pe.x,Ke=pe.y,nt=pe.z):(je=0,Ke=0,nt=0);const Mt=Re.convert(ce.format),Ye=Re.convert(ce.type);let He;ce.isData3DTexture?(F.setTexture3D(ce,0),He=L.TEXTURE_3D):ce.isDataArrayTexture||ce.isCompressedArrayTexture?(F.setTexture2DArray(ce,0),He=L.TEXTURE_2D_ARRAY):(F.setTexture2D(ce,0),He=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,ce.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ce.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,ce.unpackAlignment);const wt=L.getParameter(L.UNPACK_ROW_LENGTH),Je=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Et=L.getParameter(L.UNPACK_SKIP_PIXELS),Bn=L.getParameter(L.UNPACK_SKIP_ROWS),At=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,it.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,it.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,ze),L.pixelStorei(L.UNPACK_SKIP_ROWS,qe),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xe);const $t=O.isDataArrayTexture||O.isData3DTexture,at=ce.isDataArrayTexture||ce.isData3DTexture;if(O.isRenderTargetTexture||O.isDepthTexture){const qt=ae.get(O),Qn=ae.get(ce),Ut=ae.get(qt.__renderTarget),Hn=ae.get(Qn.__renderTarget);U.bindFramebuffer(L.READ_FRAMEBUFFER,Ut.__webglFramebuffer),U.bindFramebuffer(L.DRAW_FRAMEBUFFER,Hn.__webglFramebuffer);for(let zn=0;zn<Be;zn++)$t&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(O).__webglTexture,le,Xe+zn),O.isDepthTexture?(at&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ae.get(ce).__webglTexture,le,nt+zn),L.blitFramebuffer(ze,qe,Ne,Oe,je,Ke,Ne,Oe,L.DEPTH_BUFFER_BIT,L.NEAREST)):at?L.copyTexSubImage3D(He,le,je,Ke,nt+zn,ze,qe,Ne,Oe):L.copyTexSubImage2D(He,le,je,Ke,nt+zn,ze,qe,Ne,Oe);U.bindFramebuffer(L.READ_FRAMEBUFFER,null),U.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else at?O.isDataTexture||O.isData3DTexture?L.texSubImage3D(He,le,je,Ke,nt,Ne,Oe,Be,Mt,Ye,it.data):ce.isCompressedArrayTexture?L.compressedTexSubImage3D(He,le,je,Ke,nt,Ne,Oe,Be,Mt,it.data):L.texSubImage3D(He,le,je,Ke,nt,Ne,Oe,Be,Mt,Ye,it):O.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,le,je,Ke,Ne,Oe,Mt,Ye,it.data):O.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,le,je,Ke,it.width,it.height,Mt,it.data):L.texSubImage2D(L.TEXTURE_2D,le,je,Ke,Ne,Oe,Mt,Ye,it);L.pixelStorei(L.UNPACK_ROW_LENGTH,wt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Je),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Et),L.pixelStorei(L.UNPACK_SKIP_ROWS,Bn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,At),le===0&&ce.generateMipmaps&&L.generateMipmap(He),U.unbindTexture()},this.copyTextureToTexture3D=function(O,ce,ge=null,pe=null,le=0){return O.isTexture!==!0&&(Fr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ge=arguments[0]||null,pe=arguments[1]||null,O=arguments[2],ce=arguments[3],le=arguments[4]||0),Fr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(O,ce,ge,pe,le)},this.initRenderTarget=function(O){ae.get(O).__webglFramebuffer===void 0&&F.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?F.setTextureCube(O,0):O.isData3DTexture?F.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?F.setTexture2DArray(O,0):F.setTexture2D(O,0),U.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,U.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ln}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class oa extends Gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ix extends Dt{constructor(e,t,i,r,s,a,l,c,d){super(e,t,i,r,s,a,l,c,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let l=0,c=s-1,d;for(;l<=c;)if(r=Math.floor(l+(c-l)/2),d=i[r]-a,d<0)l=r+1;else if(d>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);const u=i[r],f=i[r+1]-u,m=(a-u)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),l=this.getPoint(s),c=t||(a.isVector2?new Se:new se);return c.copy(l).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new se,r=[],s=[],a=[],l=new se,c=new ht;for(let m=0;m<=e;m++){const x=m/e;r[m]=this.getTangentAt(x,new se)}s[0]=new se,a[0]=new se;let d=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=d&&(d=u,i.set(1,0,0)),h<=d&&(d=h,i.set(0,1,0)),f<=d&&i.set(0,0,1),l.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],l),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),l.crossVectors(r[m-1],r[m]),l.length()>Number.EPSILON){l.normalize();const x=Math.acos(bt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(c.makeRotationAxis(l,x))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(bt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(l.crossVectors(s[0],s[e]))>0&&(m=-m);for(let x=1;x<=e;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],m*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class Ql extends vn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,l=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=l,this.aRotation=c}getPoint(e,t=new Se){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const l=this.aStartAngle+e*s;let c=this.aX+this.xRadius*Math.cos(l),d=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=c-this.aX,m=d-this.aY;c=f*u-m*h+this.aX,d=f*h+m*u+this.aY}return i.set(c,d)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class rx extends Ql{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function ec(){let n=0,e=0,t=0,i=0;function r(s,a,l,c){n=s,e=l,t=-3*s+3*a-2*l-c,i=2*s-2*a+l+c}return{initCatmullRom:function(s,a,l,c,d){r(a,l,d*(l-s),d*(c-a))},initNonuniformCatmullRom:function(s,a,l,c,d,u,h){let f=(a-s)/d-(l-s)/(d+u)+(l-a)/u,m=(l-a)/u-(c-a)/(u+h)+(c-l)/h;f*=u,m*=u,r(a,l,f,m)},calc:function(s){const a=s*s,l=a*s;return n+e*s+t*a+i*l}}}const Ns=new se,mo=new ec,go=new ec,xo=new ec;class Au extends vn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new se){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let l=Math.floor(a),c=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/s)+1)*s:c===0&&l===s-1&&(l=s-2,c=1);let d,u;this.closed||l>0?d=r[(l-1)%s]:(Ns.subVectors(r[0],r[1]).add(r[0]),d=Ns);const h=r[l%s],f=r[(l+1)%s];if(this.closed||l+2<s?u=r[(l+2)%s]:(Ns.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Ns),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(d.distanceToSquared(h),m),v=Math.pow(h.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(u),m);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),mo.initNonuniformCatmullRom(d.x,h.x,f.x,u.x,x,v,g),go.initNonuniformCatmullRom(d.y,h.y,f.y,u.y,x,v,g),xo.initNonuniformCatmullRom(d.z,h.z,f.z,u.z,x,v,g)}else this.curveType==="catmullrom"&&(mo.initCatmullRom(d.x,h.x,f.x,u.x,this.tension),go.initCatmullRom(d.y,h.y,f.y,u.y,this.tension),xo.initCatmullRom(d.z,h.z,f.z,u.z,this.tension));return i.set(mo.calc(c),go.calc(c),xo.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new se().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function T0(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,l=n*n,c=n*l;return(2*t-2*i+s+a)*c+(-3*t+3*i-2*s-a)*l+s*n+t}function sx(n,e){const t=1-n;return t*t*e}function ax(n,e){return 2*(1-n)*n*e}function ox(n,e){return n*n*e}function Vr(n,e,t,i){return sx(n,e)+ax(n,t)+ox(n,i)}function lx(n,e){const t=1-n;return t*t*t*e}function cx(n,e){const t=1-n;return 3*t*t*n*e}function dx(n,e){return 3*(1-n)*n*n*e}function ux(n,e){return n*n*n*e}function jr(n,e,t,i,r){return lx(n,e)+cx(n,t)+dx(n,i)+ux(n,r)}class Cu extends vn{constructor(e=new Se,t=new Se,i=new Se,r=new Se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new Se){const i=t,r=this.v0,s=this.v1,a=this.v2,l=this.v3;return i.set(jr(e,r.x,s.x,a.x,l.x),jr(e,r.y,s.y,a.y,l.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class hx extends vn{constructor(e=new se,t=new se,i=new se,r=new se){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new se){const i=t,r=this.v0,s=this.v1,a=this.v2,l=this.v3;return i.set(jr(e,r.x,s.x,a.x,l.x),jr(e,r.y,s.y,a.y,l.y),jr(e,r.z,s.z,a.z,l.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Tu extends vn{constructor(e=new Se,t=new Se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Se){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Ru extends vn{constructor(e=new se,t=new se){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new se){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Lu extends vn{constructor(e=new Se,t=new Se,i=new Se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Se){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Vr(e,r.x,s.x,a.x),Vr(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Pu extends vn{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Vr(e,r.x,s.x,a.x),Vr(e,r.y,s.y,a.y),Vr(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Nu extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Se){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),l=s-a,c=r[a===0?a:a-1],d=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(T0(l,c.x,d.x,u.x,h.x),T0(l,c.y,d.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new Se().fromArray(r))}return this}}var la=Object.freeze({__proto__:null,ArcCurve:rx,CatmullRomCurve3:Au,CubicBezierCurve:Cu,CubicBezierCurve3:hx,EllipseCurve:Ql,LineCurve:Tu,LineCurve3:Ru,QuadraticBezierCurve:Lu,QuadraticBezierCurve3:Pu,SplineCurve:Nu});class Iu extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new la[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,l=this.curves[s],c=l.getLength(),d=c===0?0:1-a/c;return l.getPointAt(d,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],l=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(l);for(let d=0;d<c.length;d++){const u=c[d];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new la[r.type]().fromJSON(r))}return this}}class yi extends Iu{constructor(e){super(),this.type="Path",this.currentPoint=new Se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new Tu(this.currentPoint.clone(),new Se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Lu(this.currentPoint.clone(),new Se(e,t),new Se(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const l=new Cu(this.currentPoint.clone(),new Se(e,t),new Se(i,r),new Se(s,a));return this.curves.push(l),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Nu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const l=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+l,t+c,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,l,c){const d=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+d,t+u,i,r,s,a,l,c),this}absellipse(e,t,i,r,s,a,l,c){const d=new Ql(e,t,i,r,s,a,l,c);if(this.curves.length>0){const h=d.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(d);const u=d.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class xa extends Zt{constructor(e=[new Se(0,-.5),new Se(.5,0),new Se(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=bt(r,0,Math.PI*2);const s=[],a=[],l=[],c=[],d=[],u=1/t,h=new se,f=new Se,m=new se,x=new se,v=new se;let g=0,p=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,m.x=p*1,m.y=-g,m.z=p*0,v.copy(m),m.normalize(),c.push(m.x,m.y,m.z);break;case e.length-1:c.push(v.x,v.y,v.z);break;default:g=e[b+1].x-e[b].x,p=e[b+1].y-e[b].y,m.x=p*1,m.y=-g,m.z=p*0,x.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),c.push(m.x,m.y,m.z),v.copy(x)}for(let b=0;b<=t;b++){const _=i+b*u*r,y=Math.sin(_),R=Math.cos(_);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*y,h.y=e[E].y,h.z=e[E].x*R,a.push(h.x,h.y,h.z),f.x=b/t,f.y=E/(e.length-1),l.push(f.x,f.y);const A=c[3*E+0]*y,C=c[3*E+1],S=c[3*E+0]*R;d.push(A,C,S)}}for(let b=0;b<t;b++)for(let _=0;_<e.length-1;_++){const y=_+b*e.length,R=y,E=y+e.length,A=y+e.length+1,C=y+1;s.push(R,E,C),s.push(A,C,E)}this.setIndex(s),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(l,2)),this.setAttribute("normal",new ft(d,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.points,e.segments,e.phiStart,e.phiLength)}}class va extends Zt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,l=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:l,thetaLength:c};const d=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],m=[];let x=0;const v=[],g=i/2;let p=0;b(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(m,2));function b(){const y=new se,R=new se;let E=0;const A=(t-e)/i;for(let C=0;C<=s;C++){const S=[],w=C/s,B=w*(t-e)+e;for(let N=0;N<=r;N++){const H=N/r,W=H*c+l,X=Math.sin(W),q=Math.cos(W);R.x=B*X,R.y=-w*i+g,R.z=B*q,h.push(R.x,R.y,R.z),y.set(X,A,q).normalize(),f.push(y.x,y.y,y.z),m.push(H,1-w),S.push(x++)}v.push(S)}for(let C=0;C<r;C++)for(let S=0;S<s;S++){const w=v[S][C],B=v[S+1][C],N=v[S+1][C+1],H=v[S][C+1];(e>0||S!==0)&&(u.push(w,B,H),E+=3),(t>0||S!==s-1)&&(u.push(B,N,H),E+=3)}d.addGroup(p,E,0),p+=E}function _(y){const R=x,E=new Se,A=new se;let C=0;const S=y===!0?e:t,w=y===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,g*w,0),f.push(0,w,0),m.push(.5,.5),x++;const B=x;for(let N=0;N<=r;N++){const W=N/r*c+l,X=Math.cos(W),q=Math.sin(W);A.x=S*q,A.y=g*w,A.z=S*X,h.push(A.x,A.y,A.z),f.push(0,w,0),E.x=X*.5+.5,E.y=q*.5*w+.5,m.push(E.x,E.y),x++}for(let N=0;N<r;N++){const H=R+N,W=B+N;y===!0?u.push(W,W+1,H):u.push(W+1,W,H),C+=3}d.addGroup(p,C,y===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class gn extends yi{constructor(e){super(e),this.uuid=pr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new yi().fromJSON(r))}return this}}const fx={triangulate:function(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Fu(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let l,c,d,u,h,f,m;if(i&&(s=vx(n,e,s,t)),n.length>80*t){l=d=n[0],c=u=n[1];for(let x=t;x<r;x+=t)h=n[x],f=n[x+1],h<l&&(l=h),f<c&&(c=f),h>d&&(d=h),f>u&&(u=f);m=Math.max(d-l,u-c),m=m!==0?32767/m:0}return Xr(s,a,t,l,c,m,0),a}};function Fu(n,e,t,i,r){let s,a;if(r===Rx(n,e,t,i)>0)for(s=e;s<t;s+=i)a=R0(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=R0(s,n[s],n[s+1],a);return a&&_a(a,a.next)&&($r(a),a=a.next),a}function Ti(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(_a(t,t.next)||ct(t.prev,t,t.next)===0)){if($r(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Xr(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Sx(n,i,r,s);let l=n,c,d;for(;n.prev!==n.next;){if(c=n.prev,d=n.next,s?mx(n,i,r,s):px(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(d.i/t|0),$r(n),n=d.next,l=d.next;continue}if(n=d,n===l){a?a===1?(n=gx(Ti(n),e,t),Xr(n,e,t,i,r,s,2)):a===2&&xx(n,e,t,i,r,s):Xr(Ti(n),e,t,i,r,s,1);break}}}function px(n){const e=n.prev,t=n,i=n.next;if(ct(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,l=e.y,c=t.y,d=i.y,u=r<s?r<a?r:a:s<a?s:a,h=l<c?l<d?l:d:c<d?c:d,f=r>s?r>a?r:a:s>a?s:a,m=l>c?l>d?l:d:c>d?c:d;let x=i.next;for(;x!==e;){if(x.x>=u&&x.x<=f&&x.y>=h&&x.y<=m&&er(r,l,s,c,a,d,x.x,x.y)&&ct(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function mx(n,e,t,i){const r=n.prev,s=n,a=n.next;if(ct(r,s,a)>=0)return!1;const l=r.x,c=s.x,d=a.x,u=r.y,h=s.y,f=a.y,m=l<c?l<d?l:d:c<d?c:d,x=u<h?u<f?u:f:h<f?h:f,v=l>c?l>d?l:d:c>d?c:d,g=u>h?u>f?u:f:h>f?h:f,p=Sl(m,x,e,t,i),b=Sl(v,g,e,t,i);let _=n.prevZ,y=n.nextZ;for(;_&&_.z>=p&&y&&y.z<=b;){if(_.x>=m&&_.x<=v&&_.y>=x&&_.y<=g&&_!==r&&_!==a&&er(l,u,c,h,d,f,_.x,_.y)&&ct(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=m&&y.x<=v&&y.y>=x&&y.y<=g&&y!==r&&y!==a&&er(l,u,c,h,d,f,y.x,y.y)&&ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=m&&_.x<=v&&_.y>=x&&_.y<=g&&_!==r&&_!==a&&er(l,u,c,h,d,f,_.x,_.y)&&ct(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=b;){if(y.x>=m&&y.x<=v&&y.y>=x&&y.y<=g&&y!==r&&y!==a&&er(l,u,c,h,d,f,y.x,y.y)&&ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function gx(n,e,t){let i=n;do{const r=i.prev,s=i.next.next;!_a(r,s)&&Du(r,i,i.next,s)&&Yr(r,s)&&Yr(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),$r(i),$r(i.next),i=n=s),i=i.next}while(i!==n);return Ti(i)}function xx(n,e,t,i,r,s){let a=n;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Ax(a,l)){let c=Uu(a,l);a=Ti(a,a.next),c=Ti(c,c.next),Xr(a,e,t,i,r,s,0),Xr(c,e,t,i,r,s,0);return}l=l.next}a=a.next}while(a!==n)}function vx(n,e,t,i){const r=[];let s,a,l,c,d;for(s=0,a=e.length;s<a;s++)l=e[s]*i,c=s<a-1?e[s+1]*i:n.length,d=Fu(n,l,c,i,!1),d===d.next&&(d.steiner=!0),r.push(Ex(d));for(r.sort(_x),s=0;s<r.length;s++)t=yx(r[s],t);return t}function _x(n,e){return n.x-e.x}function yx(n,e){const t=Mx(n,e);if(!t)return e;const i=Uu(t,n);return Ti(i,i.next),Ti(t,t.next)}function Mx(n,e){let t=e,i=-1/0,r;const s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>i&&(i=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;const l=r,c=r.x,d=r.y;let u=1/0,h;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&er(a<d?s:i,a,c,d,a<d?i:s,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(s-t.x),Yr(t,n)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&bx(r,t)))&&(r=t,u=h)),t=t.next;while(t!==l);return r}function bx(n,e){return ct(n.prev,n,e.prev)<0&&ct(e.next,n,n.next)<0}function Sx(n,e,t,i){let r=n;do r.z===0&&(r.z=Sl(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,wx(r)}function wx(n){let e,t,i,r,s,a,l,c,d=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,l=0,e=0;e<d&&(l++,i=i.nextZ,!!i);e++);for(c=d;l>0||c>0&&i;)l!==0&&(c===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,l--):(r=i,i=i.nextZ,c--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,d*=2}while(a>1);return n}function Sl(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ex(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function er(n,e,t,i,r,s,a,l){return(r-a)*(e-l)>=(n-a)*(s-l)&&(n-a)*(i-l)>=(t-a)*(e-l)&&(t-a)*(s-l)>=(r-a)*(i-l)}function Ax(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Cx(n,e)&&(Yr(n,e)&&Yr(e,n)&&Tx(n,e)&&(ct(n.prev,n,e.prev)||ct(n,e.prev,e))||_a(n,e)&&ct(n.prev,n,n.next)>0&&ct(e.prev,e,e.next)>0)}function ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function _a(n,e){return n.x===e.x&&n.y===e.y}function Du(n,e,t,i){const r=Fs(ct(n,e,t)),s=Fs(ct(n,e,i)),a=Fs(ct(t,i,n)),l=Fs(ct(t,i,e));return!!(r!==s&&a!==l||r===0&&Is(n,t,e)||s===0&&Is(n,i,e)||a===0&&Is(t,n,i)||l===0&&Is(t,e,i))}function Is(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Fs(n){return n>0?1:n<0?-1:0}function Cx(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Du(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Yr(n,e){return ct(n.prev,n,n.next)<0?ct(n,e,n.next)>=0&&ct(n,n.prev,e)>=0:ct(n,e,n.prev)<0||ct(n,n.next,e)<0}function Tx(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Uu(n,e){const t=new wl(n.i,n.x,n.y),i=new wl(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function R0(n,e,t,i){const r=new wl(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function $r(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function wl(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Rx(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class Mi{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return Mi.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];L0(e),P0(i,e);let a=e.length;t.forEach(L0);for(let c=0;c<t.length;c++)r.push(a),a+=t[c].length,P0(i,t[c]);const l=fx.triangulate(i,r);for(let c=0;c<l.length;c+=3)s.push(l.slice(c,c+3));return s}}function L0(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function P0(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class vr extends Zt{constructor(e=new gn([new Se(.5,.5),new Se(-.5,.5),new Se(-.5,-.5),new Se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let l=0,c=e.length;l<c;l++){const d=e[l];a(d)}this.setAttribute("position",new ft(r,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function a(l){const c=[],d=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,b=t.UVGenerator!==void 0?t.UVGenerator:Lx;let _,y=!1,R,E,A,C;p&&(_=p.getSpacedPoints(u),y=!0,f=!1,R=p.computeFrenetFrames(u,!1),E=new se,A=new se,C=new se),f||(g=0,m=0,x=0,v=0);const S=l.extractPoints(d);let w=S.shape;const B=S.holes;if(!Mi.isClockWise(w)){w=w.reverse();for(let Y=0,ne=B.length;Y<ne;Y++){const L=B[Y];Mi.isClockWise(L)&&(B[Y]=L.reverse())}}const H=Mi.triangulateShape(w,B),W=w;for(let Y=0,ne=B.length;Y<ne;Y++){const L=B[Y];w=w.concat(L)}function X(Y,ne,L){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ne,L)}const q=w.length,J=H.length;function I(Y,ne,L){let z,Z,Q;const U=Y.x-ne.x,D=Y.y-ne.y,ae=L.x-Y.x,F=L.y-Y.y,T=U*U+D*D,re=U*F-D*ae;if(Math.abs(re)>Number.EPSILON){const he=Math.sqrt(T),ue=Math.sqrt(ae*ae+F*F),de=ne.x-D/he,Ce=ne.y+U/he,Le=L.x-F/ue,Ie=L.y+ae/ue,We=((Le-de)*F-(Ie-Ce)*ae)/(U*F-D*ae);z=de+U*We-Y.x,Z=Ce+D*We-Y.y;const Ee=z*z+Z*Z;if(Ee<=2)return new Se(z,Z);Q=Math.sqrt(Ee/2)}else{let he=!1;U>Number.EPSILON?ae>Number.EPSILON&&(he=!0):U<-Number.EPSILON?ae<-Number.EPSILON&&(he=!0):Math.sign(D)===Math.sign(F)&&(he=!0),he?(z=-D,Z=U,Q=Math.sqrt(T)):(z=U,Z=D,Q=Math.sqrt(T/2))}return new Se(z/Q,Z/Q)}const oe=[];for(let Y=0,ne=W.length,L=ne-1,z=Y+1;Y<ne;Y++,L++,z++)L===ne&&(L=0),z===ne&&(z=0),oe[Y]=I(W[Y],W[L],W[z]);const me=[];let ee,xe=oe.concat();for(let Y=0,ne=B.length;Y<ne;Y++){const L=B[Y];ee=[];for(let z=0,Z=L.length,Q=Z-1,U=z+1;z<Z;z++,Q++,U++)Q===Z&&(Q=0),U===Z&&(U=0),ee[z]=I(L[z],L[Q],L[U]);me.push(ee),xe=xe.concat(ee)}for(let Y=0;Y<g;Y++){const ne=Y/g,L=m*Math.cos(ne*Math.PI/2),z=x*Math.sin(ne*Math.PI/2)+v;for(let Z=0,Q=W.length;Z<Q;Z++){const U=X(W[Z],oe[Z],z);P(U.x,U.y,-L)}for(let Z=0,Q=B.length;Z<Q;Z++){const U=B[Z];ee=me[Z];for(let D=0,ae=U.length;D<ae;D++){const F=X(U[D],ee[D],z);P(F.x,F.y,-L)}}}const Ae=x+v;for(let Y=0;Y<q;Y++){const ne=f?X(w[Y],xe[Y],Ae):w[Y];y?(A.copy(R.normals[0]).multiplyScalar(ne.x),E.copy(R.binormals[0]).multiplyScalar(ne.y),C.copy(_[0]).add(A).add(E),P(C.x,C.y,C.z)):P(ne.x,ne.y,0)}for(let Y=1;Y<=u;Y++)for(let ne=0;ne<q;ne++){const L=f?X(w[ne],xe[ne],Ae):w[ne];y?(A.copy(R.normals[Y]).multiplyScalar(L.x),E.copy(R.binormals[Y]).multiplyScalar(L.y),C.copy(_[Y]).add(A).add(E),P(C.x,C.y,C.z)):P(L.x,L.y,h/u*Y)}for(let Y=g-1;Y>=0;Y--){const ne=Y/g,L=m*Math.cos(ne*Math.PI/2),z=x*Math.sin(ne*Math.PI/2)+v;for(let Z=0,Q=W.length;Z<Q;Z++){const U=X(W[Z],oe[Z],z);P(U.x,U.y,h+L)}for(let Z=0,Q=B.length;Z<Q;Z++){const U=B[Z];ee=me[Z];for(let D=0,ae=U.length;D<ae;D++){const F=X(U[D],ee[D],z);y?P(F.x,F.y+_[u-1].y,_[u-1].x+L):P(F.x,F.y,h+L)}}}j(),V();function j(){const Y=r.length/3;if(f){let ne=0,L=q*ne;for(let z=0;z<J;z++){const Z=H[z];ie(Z[2]+L,Z[1]+L,Z[0]+L)}ne=u+g*2,L=q*ne;for(let z=0;z<J;z++){const Z=H[z];ie(Z[0]+L,Z[1]+L,Z[2]+L)}}else{for(let ne=0;ne<J;ne++){const L=H[ne];ie(L[2],L[1],L[0])}for(let ne=0;ne<J;ne++){const L=H[ne];ie(L[0]+q*u,L[1]+q*u,L[2]+q*u)}}i.addGroup(Y,r.length/3-Y,0)}function V(){const Y=r.length/3;let ne=0;k(W,ne),ne+=W.length;for(let L=0,z=B.length;L<z;L++){const Z=B[L];k(Z,ne),ne+=Z.length}i.addGroup(Y,r.length/3-Y,1)}function k(Y,ne){let L=Y.length;for(;--L>=0;){const z=L;let Z=L-1;Z<0&&(Z=Y.length-1);for(let Q=0,U=u+g*2;Q<U;Q++){const D=q*Q,ae=q*(Q+1),F=ne+z+D,T=ne+Z+D,re=ne+Z+ae,he=ne+z+ae;ve(F,T,re,he)}}}function P(Y,ne,L){c.push(Y),c.push(ne),c.push(L)}function ie(Y,ne,L){G(Y),G(ne),G(L);const z=r.length/3,Z=b.generateTopUV(i,r,z-3,z-2,z-1);te(Z[0]),te(Z[1]),te(Z[2])}function ve(Y,ne,L,z){G(Y),G(ne),G(z),G(ne),G(L),G(z);const Z=r.length/3,Q=b.generateSideWallUV(i,r,Z-6,Z-3,Z-2,Z-1);te(Q[0]),te(Q[1]),te(Q[3]),te(Q[1]),te(Q[2]),te(Q[3])}function G(Y){r.push(c[Y*3+0]),r.push(c[Y*3+1]),r.push(c[Y*3+2])}function te(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Px(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const l=t[e.shapes[s]];i.push(l)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new la[r.type]().fromJSON(r)),new vr(i,e.options)}}const Lx={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],l=e[i*3],c=e[i*3+1],d=e[r*3],u=e[r*3+1];return[new Se(s,a),new Se(l,c),new Se(d,u)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],l=e[t*3+1],c=e[t*3+2],d=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],m=e[r*3+1],x=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(l-u)<Math.abs(a-d)?[new Se(a,1-c),new Se(d,1-h),new Se(f,1-x),new Se(v,1-p)]:[new Se(l,1-c),new Se(u,1-h),new Se(m,1-x),new Se(g,1-p)]}};function Px(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ya extends Zt{constructor(e=new Pu(new se(-1,-1,0),new se(-1,1,0),new se(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const l=new se,c=new se,d=new Se;let u=new se;const h=[],f=[],m=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(m,2));function v(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),b(),p()}function g(_){u=e.getPointAt(_/t,u);const y=a.normals[_],R=a.binormals[_];for(let E=0;E<=r;E++){const A=E/r*Math.PI*2,C=Math.sin(A),S=-Math.cos(A);c.x=S*y.x+C*R.x,c.y=S*y.y+C*R.y,c.z=S*y.z+C*R.z,c.normalize(),f.push(c.x,c.y,c.z),l.x=u.x+i*c.x,l.y=u.y+i*c.y,l.z=u.z+i*c.z,h.push(l.x,l.y,l.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=r;y++){const R=(r+1)*(_-1)+(y-1),E=(r+1)*_+(y-1),A=(r+1)*_+y,C=(r+1)*(_-1)+y;x.push(R,E,C),x.push(E,A,C)}}function b(){for(let _=0;_<=t;_++)for(let y=0;y<=r;y++)d.x=_/t,d.y=y/r,m.push(d.x,d.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ya(new la[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}const N0={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Nx{constructor(e,t,i){const r=this;let s=!1,a=0,l=0,c;const d=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,l),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return d.push(u,h),this},this.removeHandler=function(u){const h=d.indexOf(u);return h!==-1&&d.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=d.length;h<f;h+=2){const m=d[h],x=d[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const Ix=new Nx;class tc{constructor(e){this.manager=e!==void 0?e:Ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}tc.DEFAULT_MATERIAL_NAME="__DEFAULT";const wn={};class Fx extends Error{constructor(e,t){super(e),this.response=t}}class Dx extends tc{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=N0.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(wn[e]!==void 0){wn[e].push({onLoad:t,onProgress:i,onError:r});return}wn[e]=[],wn[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),l=this.mimeType,c=this.responseType;fetch(a).then(d=>{if(d.status===200||d.status===0){if(d.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||d.body===void 0||d.body.getReader===void 0)return d;const u=wn[e],h=d.body.getReader(),f=d.headers.get("X-File-Size")||d.headers.get("Content-Length"),m=f?parseInt(f):0,x=m!==0;let v=0;const g=new ReadableStream({start(p){b();function b(){h.read().then(({done:_,value:y})=>{if(_)p.close();else{v+=y.byteLength;const R=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:m});for(let E=0,A=u.length;E<A;E++){const C=u[E];C.onProgress&&C.onProgress(R)}p.enqueue(y),b()}},_=>{p.error(_)})}}});return new Response(g)}else throw new Fx(`fetch for "${d.url}" responded with ${d.status}: ${d.statusText}`,d)}).then(d=>{switch(c){case"arraybuffer":return d.arrayBuffer();case"blob":return d.blob();case"document":return d.text().then(u=>new DOMParser().parseFromString(u,l));case"json":return d.json();default:if(l===void 0)return d.text();{const h=/charset="?([^;"\s]*)"?/i.exec(l),f=h&&h[1]?h[1].toLowerCase():void 0,m=new TextDecoder(f);return d.arrayBuffer().then(x=>m.decode(x))}}}).then(d=>{N0.add(e,d);const u=wn[e];delete wn[e];for(let h=0,f=u.length;h<f;h++){const m=u[h];m.onLoad&&m.onLoad(d)}}).catch(d=>{const u=wn[e];if(u===void 0)throw this.manager.itemError(e),d;delete wn[e];for(let h=0,f=u.length;h<f;h++){const m=u[h];m.onError&&m.onError(d)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}const I0=new Se;class ku{constructor(e=new Se(1/0,1/0),t=new Se(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=I0.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,I0).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}class ai{constructor(){this.type="ShapePath",this.color=new st,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new yi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,s,a){return this.currentPath.bezierCurveTo(e,t,i,r,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){const b=[];for(let _=0,y=p.length;_<y;_++){const R=p[_],E=new gn;E.curves=R.curves,b.push(E)}return b}function i(p,b){const _=b.length;let y=!1;for(let R=_-1,E=0;E<_;R=E++){let A=b[R],C=b[E],S=C.x-A.x,w=C.y-A.y;if(Math.abs(w)>Number.EPSILON){if(w<0&&(A=b[E],S=-S,C=b[R],w=-w),p.y<A.y||p.y>C.y)continue;if(p.y===A.y){if(p.x===A.x)return!0}else{const B=w*(p.x-A.x)-S*(p.y-A.y);if(B===0)return!0;if(B<0)continue;y=!y}}else{if(p.y!==A.y)continue;if(C.x<=p.x&&p.x<=A.x||A.x<=p.x&&p.x<=C.x)return!0}}return y}const r=Mi.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,l,c;const d=[];if(s.length===1)return l=s[0],c=new gn,c.curves=l.curves,d.push(c),d;let u=!r(s[0].getPoints());u=e?!u:u;const h=[],f=[];let m=[],x=0,v;f[x]=void 0,m[x]=[];for(let p=0,b=s.length;p<b;p++)l=s[p],v=l.getPoints(),a=r(v),a=e?!a:a,a?(!u&&f[x]&&x++,f[x]={s:new gn,p:v},f[x].s.curves=l.curves,u&&x++,m[x]=[]):m[x].push({h:l,p:v[0]});if(!f[0])return t(s);if(f.length>1){let p=!1,b=0;for(let _=0,y=f.length;_<y;_++)h[_]=[];for(let _=0,y=f.length;_<y;_++){const R=m[_];for(let E=0;E<R.length;E++){const A=R[E];let C=!0;for(let S=0;S<f.length;S++)i(A.p,f[S].p)&&(_!==S&&b++,C?(C=!1,h[S].push(A)):p=!0);C&&h[_].push(A)}}b>0&&p===!1&&(m=h)}let g;for(let p=0,b=f.length;p<b;p++){c=f[p].s,d.push(c),g=m[p];for(let _=0,y=g.length;_<y;_++)c.holes.push(g[_].h)}return d}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jl);const Ux=Vt;class Kr extends tc{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,i,r){const s=this,a=new Dx(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(l){try{t(s.parse(l))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}parse(e){const t=this;function i(j,V){if(j.nodeType!==1)return;const k=y(j);let P=!1,ie=null;switch(j.nodeName){case"svg":V=x(j,V);break;case"style":s(j);break;case"g":V=x(j,V);break;case"path":V=x(j,V),j.hasAttribute("d")&&(ie=r(j));break;case"rect":V=x(j,V),ie=c(j);break;case"polygon":V=x(j,V),ie=d(j);break;case"polyline":V=x(j,V),ie=u(j);break;case"circle":V=x(j,V),ie=h(j);break;case"ellipse":V=x(j,V),ie=f(j);break;case"line":V=x(j,V),ie=m(j);break;case"defs":P=!0;break;case"use":V=x(j,V);const te=(j.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),Y=j.viewportElement.getElementById(te);Y?i(Y,V):console.warn("SVGLoader: 'use node' references non-existent node id: "+te);break}ie&&(V.fill!==void 0&&V.fill!=="none"&&ie.color.setStyle(V.fill,Ux),E(ie,ee),N.push(ie),ie.userData={node:j,style:V});const ve=j.childNodes;for(let G=0;G<ve.length;G++){const te=ve[G];P&&te.nodeName!=="style"&&te.nodeName!=="defs"||i(te,V)}k&&(W.pop(),W.length>0?ee.copy(W[W.length-1]):ee.identity())}function r(j){const V=new ai,k=new Se,P=new Se,ie=new Se;let ve=!0,G=!1;const te=j.getAttribute("d");if(te===""||te==="none")return null;const Y=te.match(/[a-df-z][^a-df-z]*/ig);for(let ne=0,L=Y.length;ne<L;ne++){const z=Y[ne],Z=z.charAt(0),Q=z.slice(1).trim();ve===!0&&(G=!0,ve=!1);let U;switch(Z){case"M":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=2)k.x=U[D+0],k.y=U[D+1],P.x=k.x,P.y=k.y,D===0?V.moveTo(k.x,k.y):V.lineTo(k.x,k.y),D===0&&ie.copy(k);break;case"H":U=g(Q);for(let D=0,ae=U.length;D<ae;D++)k.x=U[D],P.x=k.x,P.y=k.y,V.lineTo(k.x,k.y),D===0&&G===!0&&ie.copy(k);break;case"V":U=g(Q);for(let D=0,ae=U.length;D<ae;D++)k.y=U[D],P.x=k.x,P.y=k.y,V.lineTo(k.x,k.y),D===0&&G===!0&&ie.copy(k);break;case"L":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=2)k.x=U[D+0],k.y=U[D+1],P.x=k.x,P.y=k.y,V.lineTo(k.x,k.y),D===0&&G===!0&&ie.copy(k);break;case"C":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=6)V.bezierCurveTo(U[D+0],U[D+1],U[D+2],U[D+3],U[D+4],U[D+5]),P.x=U[D+2],P.y=U[D+3],k.x=U[D+4],k.y=U[D+5],D===0&&G===!0&&ie.copy(k);break;case"S":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=4)V.bezierCurveTo(v(k.x,P.x),v(k.y,P.y),U[D+0],U[D+1],U[D+2],U[D+3]),P.x=U[D+0],P.y=U[D+1],k.x=U[D+2],k.y=U[D+3],D===0&&G===!0&&ie.copy(k);break;case"Q":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=4)V.quadraticCurveTo(U[D+0],U[D+1],U[D+2],U[D+3]),P.x=U[D+0],P.y=U[D+1],k.x=U[D+2],k.y=U[D+3],D===0&&G===!0&&ie.copy(k);break;case"T":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=2){const F=v(k.x,P.x),T=v(k.y,P.y);V.quadraticCurveTo(F,T,U[D+0],U[D+1]),P.x=F,P.y=T,k.x=U[D+0],k.y=U[D+1],D===0&&G===!0&&ie.copy(k)}break;case"A":U=g(Q,[3,4],7);for(let D=0,ae=U.length;D<ae;D+=7){if(U[D+5]==k.x&&U[D+6]==k.y)continue;const F=k.clone();k.x=U[D+5],k.y=U[D+6],P.x=k.x,P.y=k.y,a(V,U[D],U[D+1],U[D+2],U[D+3],U[D+4],F,k),D===0&&G===!0&&ie.copy(k)}break;case"m":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=2)k.x+=U[D+0],k.y+=U[D+1],P.x=k.x,P.y=k.y,D===0?V.moveTo(k.x,k.y):V.lineTo(k.x,k.y),D===0&&ie.copy(k);break;case"h":U=g(Q);for(let D=0,ae=U.length;D<ae;D++)k.x+=U[D],P.x=k.x,P.y=k.y,V.lineTo(k.x,k.y),D===0&&G===!0&&ie.copy(k);break;case"v":U=g(Q);for(let D=0,ae=U.length;D<ae;D++)k.y+=U[D],P.x=k.x,P.y=k.y,V.lineTo(k.x,k.y),D===0&&G===!0&&ie.copy(k);break;case"l":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=2)k.x+=U[D+0],k.y+=U[D+1],P.x=k.x,P.y=k.y,V.lineTo(k.x,k.y),D===0&&G===!0&&ie.copy(k);break;case"c":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=6)V.bezierCurveTo(k.x+U[D+0],k.y+U[D+1],k.x+U[D+2],k.y+U[D+3],k.x+U[D+4],k.y+U[D+5]),P.x=k.x+U[D+2],P.y=k.y+U[D+3],k.x+=U[D+4],k.y+=U[D+5],D===0&&G===!0&&ie.copy(k);break;case"s":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=4)V.bezierCurveTo(v(k.x,P.x),v(k.y,P.y),k.x+U[D+0],k.y+U[D+1],k.x+U[D+2],k.y+U[D+3]),P.x=k.x+U[D+0],P.y=k.y+U[D+1],k.x+=U[D+2],k.y+=U[D+3],D===0&&G===!0&&ie.copy(k);break;case"q":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=4)V.quadraticCurveTo(k.x+U[D+0],k.y+U[D+1],k.x+U[D+2],k.y+U[D+3]),P.x=k.x+U[D+0],P.y=k.y+U[D+1],k.x+=U[D+2],k.y+=U[D+3],D===0&&G===!0&&ie.copy(k);break;case"t":U=g(Q);for(let D=0,ae=U.length;D<ae;D+=2){const F=v(k.x,P.x),T=v(k.y,P.y);V.quadraticCurveTo(F,T,k.x+U[D+0],k.y+U[D+1]),P.x=F,P.y=T,k.x=k.x+U[D+0],k.y=k.y+U[D+1],D===0&&G===!0&&ie.copy(k)}break;case"a":U=g(Q,[3,4],7);for(let D=0,ae=U.length;D<ae;D+=7){if(U[D+5]==0&&U[D+6]==0)continue;const F=k.clone();k.x+=U[D+5],k.y+=U[D+6],P.x=k.x,P.y=k.y,a(V,U[D],U[D+1],U[D+2],U[D+3],U[D+4],F,k),D===0&&G===!0&&ie.copy(k)}break;case"Z":case"z":V.currentPath.autoClose=!0,V.currentPath.curves.length>0&&(k.copy(ie),V.currentPath.currentPoint.copy(k),ve=!0);break;default:console.warn(z)}G=!1}return V}function s(j){if(!(!j.sheet||!j.sheet.cssRules||!j.sheet.cssRules.length))for(let V=0;V<j.sheet.cssRules.length;V++){const k=j.sheet.cssRules[V];if(k.type!==1)continue;const P=k.selectorText.split(/,/gm).filter(Boolean).map(ie=>ie.trim());for(let ie=0;ie<P.length;ie++){const ve=Object.fromEntries(Object.entries(k.style).filter(([,G])=>G!==""));H[P[ie]]=Object.assign(H[P[ie]]||{},ve)}}}function a(j,V,k,P,ie,ve,G,te){if(V==0||k==0){j.lineTo(te.x,te.y);return}P=P*Math.PI/180,V=Math.abs(V),k=Math.abs(k);const Y=(G.x-te.x)/2,ne=(G.y-te.y)/2,L=Math.cos(P)*Y+Math.sin(P)*ne,z=-Math.sin(P)*Y+Math.cos(P)*ne;let Z=V*V,Q=k*k;const U=L*L,D=z*z,ae=U/Z+D/Q;if(ae>1){const We=Math.sqrt(ae);V=We*V,k=We*k,Z=V*V,Q=k*k}const F=Z*D+Q*U,T=(Z*Q-F)/F;let re=Math.sqrt(Math.max(0,T));ie===ve&&(re=-re);const he=re*V*z/k,ue=-re*k*L/V,de=Math.cos(P)*he-Math.sin(P)*ue+(G.x+te.x)/2,Ce=Math.sin(P)*he+Math.cos(P)*ue+(G.y+te.y)/2,Le=l(1,0,(L-he)/V,(z-ue)/k),Ie=l((L-he)/V,(z-ue)/k,(-L-he)/V,(-z-ue)/k)%(Math.PI*2);j.currentPath.absellipse(de,Ce,V,k,Le,Le+Ie,ve===0,P)}function l(j,V,k,P){const ie=j*k+V*P,ve=Math.sqrt(j*j+V*V)*Math.sqrt(k*k+P*P);let G=Math.acos(Math.max(-1,Math.min(1,ie/ve)));return j*P-V*k<0&&(G=-G),G}function c(j){const V=_(j.getAttribute("x")||0),k=_(j.getAttribute("y")||0),P=_(j.getAttribute("rx")||j.getAttribute("ry")||0),ie=_(j.getAttribute("ry")||j.getAttribute("rx")||0),ve=_(j.getAttribute("width")),G=_(j.getAttribute("height")),te=1-.551915024494,Y=new ai;return Y.moveTo(V+P,k),Y.lineTo(V+ve-P,k),(P!==0||ie!==0)&&Y.bezierCurveTo(V+ve-P*te,k,V+ve,k+ie*te,V+ve,k+ie),Y.lineTo(V+ve,k+G-ie),(P!==0||ie!==0)&&Y.bezierCurveTo(V+ve,k+G-ie*te,V+ve-P*te,k+G,V+ve-P,k+G),Y.lineTo(V+P,k+G),(P!==0||ie!==0)&&Y.bezierCurveTo(V+P*te,k+G,V,k+G-ie*te,V,k+G-ie),Y.lineTo(V,k+ie),(P!==0||ie!==0)&&Y.bezierCurveTo(V,k+ie*te,V+P*te,k,V+P,k),Y}function d(j){function V(ve,G,te){const Y=_(G),ne=_(te);ie===0?P.moveTo(Y,ne):P.lineTo(Y,ne),ie++}const k=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,P=new ai;let ie=0;return j.getAttribute("points").replace(k,V),P.currentPath.autoClose=!0,P}function u(j){function V(ve,G,te){const Y=_(G),ne=_(te);ie===0?P.moveTo(Y,ne):P.lineTo(Y,ne),ie++}const k=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,P=new ai;let ie=0;return j.getAttribute("points").replace(k,V),P.currentPath.autoClose=!1,P}function h(j){const V=_(j.getAttribute("cx")||0),k=_(j.getAttribute("cy")||0),P=_(j.getAttribute("r")||0),ie=new yi;ie.absarc(V,k,P,0,Math.PI*2);const ve=new ai;return ve.subPaths.push(ie),ve}function f(j){const V=_(j.getAttribute("cx")||0),k=_(j.getAttribute("cy")||0),P=_(j.getAttribute("rx")||0),ie=_(j.getAttribute("ry")||0),ve=new yi;ve.absellipse(V,k,P,ie,0,Math.PI*2);const G=new ai;return G.subPaths.push(ve),G}function m(j){const V=_(j.getAttribute("x1")||0),k=_(j.getAttribute("y1")||0),P=_(j.getAttribute("x2")||0),ie=_(j.getAttribute("y2")||0),ve=new ai;return ve.moveTo(V,k),ve.lineTo(P,ie),ve.currentPath.autoClose=!1,ve}function x(j,V){V=Object.assign({},V);let k={};if(j.hasAttribute("class")){const G=j.getAttribute("class").split(/\s/).filter(Boolean).map(te=>te.trim());for(let te=0;te<G.length;te++)k=Object.assign(k,H["."+G[te]])}j.hasAttribute("id")&&(k=Object.assign(k,H["#"+j.getAttribute("id")]));function P(G,te,Y){Y===void 0&&(Y=function(L){return L.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),L}),j.hasAttribute(G)&&(V[te]=Y(j.getAttribute(G))),k[G]&&(V[te]=Y(k[G])),j.style&&j.style[G]!==""&&(V[te]=Y(j.style[G]))}function ie(G){return Math.max(0,Math.min(1,_(G)))}function ve(G){return Math.max(0,_(G))}return P("fill","fill"),P("fill-opacity","fillOpacity",ie),P("fill-rule","fillRule"),P("opacity","opacity",ie),P("stroke","stroke"),P("stroke-opacity","strokeOpacity",ie),P("stroke-width","strokeWidth",ve),P("stroke-linejoin","strokeLineJoin"),P("stroke-linecap","strokeLineCap"),P("stroke-miterlimit","strokeMiterLimit",ve),P("visibility","visibility"),V}function v(j,V){return j-(V-j)}function g(j,V,k){if(typeof j!="string")throw new TypeError("Invalid input: "+typeof j);const P={WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},ie=0,ve=1,G=2,te=3;let Y=ie,ne=!0,L="",z="";const Z=[];function Q(F,T,re){const he=new SyntaxError('Unexpected character "'+F+'" at index '+T+".");throw he.partial=re,he}function U(){L!==""&&(z===""?Z.push(Number(L)):Z.push(Number(L)*Math.pow(10,Number(z)))),L="",z=""}let D;const ae=j.length;for(let F=0;F<ae;F++){if(D=j[F],Array.isArray(V)&&V.includes(Z.length%k)&&P.FLAGS.test(D)){Y=ve,L=D,U();continue}if(Y===ie){if(P.WHITESPACE.test(D))continue;if(P.DIGIT.test(D)||P.SIGN.test(D)){Y=ve,L=D;continue}if(P.POINT.test(D)){Y=G,L=D;continue}P.COMMA.test(D)&&(ne&&Q(D,F,Z),ne=!0)}if(Y===ve){if(P.DIGIT.test(D)){L+=D;continue}if(P.POINT.test(D)){L+=D,Y=G;continue}if(P.EXP.test(D)){Y=te;continue}P.SIGN.test(D)&&L.length===1&&P.SIGN.test(L[0])&&Q(D,F,Z)}if(Y===G){if(P.DIGIT.test(D)){L+=D;continue}if(P.EXP.test(D)){Y=te;continue}P.POINT.test(D)&&L[L.length-1]==="."&&Q(D,F,Z)}if(Y===te){if(P.DIGIT.test(D)){z+=D;continue}if(P.SIGN.test(D)){if(z===""){z+=D;continue}z.length===1&&P.SIGN.test(z)&&Q(D,F,Z)}}P.WHITESPACE.test(D)?(U(),Y=ie,ne=!1):P.COMMA.test(D)?(U(),Y=ie,ne=!0):P.SIGN.test(D)?(U(),Y=ve,L=D):P.POINT.test(D)?(U(),Y=G,L=D):Q(D,F,Z)}return U(),Z}const p=["mm","cm","in","pt","pc","px"],b={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function _(j){let V="px";if(typeof j=="string"||j instanceof String)for(let P=0,ie=p.length;P<ie;P++){const ve=p[P];if(j.endsWith(ve)){V=ve,j=j.substring(0,j.length-ve.length);break}}let k;return V==="px"&&t.defaultUnit!=="px"?k=b.in[t.defaultUnit]/t.defaultDPI:(k=b[V][t.defaultUnit],k<0&&(k=b[V].in*t.defaultDPI)),k*parseFloat(j)}function y(j){if(!(j.hasAttribute("transform")||j.nodeName==="use"&&(j.hasAttribute("x")||j.hasAttribute("y"))))return null;const V=R(j);return W.length>0&&V.premultiply(W[W.length-1]),ee.copy(V),W.push(V),V}function R(j){const V=new Ze,k=X;if(j.nodeName==="use"&&(j.hasAttribute("x")||j.hasAttribute("y"))){const P=_(j.getAttribute("x")),ie=_(j.getAttribute("y"));V.translate(P,ie)}if(j.hasAttribute("transform")){const P=j.getAttribute("transform").split(")");for(let ie=P.length-1;ie>=0;ie--){const ve=P[ie].trim();if(ve==="")continue;const G=ve.indexOf("("),te=ve.length;if(G>0&&G<te){const Y=ve.slice(0,G),ne=g(ve.slice(G+1));switch(k.identity(),Y){case"translate":if(ne.length>=1){const L=ne[0];let z=0;ne.length>=2&&(z=ne[1]),k.translate(L,z)}break;case"rotate":if(ne.length>=1){let L=0,z=0,Z=0;L=ne[0]*Math.PI/180,ne.length>=3&&(z=ne[1],Z=ne[2]),q.makeTranslation(-z,-Z),J.makeRotation(L),I.multiplyMatrices(J,q),q.makeTranslation(z,Z),k.multiplyMatrices(q,I)}break;case"scale":if(ne.length>=1){const L=ne[0];let z=L;ne.length>=2&&(z=ne[1]),k.scale(L,z)}break;case"skewX":ne.length===1&&k.set(1,Math.tan(ne[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":ne.length===1&&k.set(1,0,0,Math.tan(ne[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":ne.length===6&&k.set(ne[0],ne[2],ne[4],ne[1],ne[3],ne[5],0,0,1);break}}V.premultiply(k)}}return V}function E(j,V){function k(G){me.set(G.x,G.y,1).applyMatrix3(V),G.set(me.x,me.y)}function P(G){const te=G.xRadius,Y=G.yRadius,ne=Math.cos(G.aRotation),L=Math.sin(G.aRotation),z=new se(te*ne,te*L,0),Z=new se(-Y*L,Y*ne,0),Q=z.applyMatrix3(V),U=Z.applyMatrix3(V),D=X.set(Q.x,U.x,0,Q.y,U.y,0,0,0,1),ae=q.copy(D).invert(),re=J.copy(ae).transpose().multiply(ae).elements,he=B(re[0],re[1],re[4]),ue=Math.sqrt(he.rt1),de=Math.sqrt(he.rt2);if(G.xRadius=1/ue,G.yRadius=1/de,G.aRotation=Math.atan2(he.sn,he.cs),!((G.aEndAngle-G.aStartAngle)%(2*Math.PI)<Number.EPSILON)){const Le=q.set(ue,0,0,0,de,0,0,0,1),Ie=J.set(he.cs,he.sn,0,-he.sn,he.cs,0,0,0,1),We=Le.multiply(Ie).multiply(D),Ee=K=>{const{x:_e,y:Me}=new se(Math.cos(K),Math.sin(K),0).applyMatrix3(We);return Math.atan2(Me,_e)};G.aStartAngle=Ee(G.aStartAngle),G.aEndAngle=Ee(G.aEndAngle),A(V)&&(G.aClockwise=!G.aClockwise)}}function ie(G){const te=S(V),Y=w(V);G.xRadius*=te,G.yRadius*=Y;const ne=te>Number.EPSILON?Math.atan2(V.elements[1],V.elements[0]):Math.atan2(-V.elements[3],V.elements[4]);G.aRotation+=ne,A(V)&&(G.aStartAngle*=-1,G.aEndAngle*=-1,G.aClockwise=!G.aClockwise)}const ve=j.subPaths;for(let G=0,te=ve.length;G<te;G++){const ne=ve[G].curves;for(let L=0;L<ne.length;L++){const z=ne[L];z.isLineCurve?(k(z.v1),k(z.v2)):z.isCubicBezierCurve?(k(z.v0),k(z.v1),k(z.v2),k(z.v3)):z.isQuadraticBezierCurve?(k(z.v0),k(z.v1),k(z.v2)):z.isEllipseCurve&&(oe.set(z.aX,z.aY),k(oe),z.aX=oe.x,z.aY=oe.y,C(V)?P(z):ie(z))}}}function A(j){const V=j.elements;return V[0]*V[4]-V[1]*V[3]<0}function C(j){const V=j.elements,k=V[0]*V[3]+V[1]*V[4];if(k===0)return!1;const P=S(j),ie=w(j);return Math.abs(k/(P*ie))>Number.EPSILON}function S(j){const V=j.elements;return Math.sqrt(V[0]*V[0]+V[1]*V[1])}function w(j){const V=j.elements;return Math.sqrt(V[3]*V[3]+V[4]*V[4])}function B(j,V,k){let P,ie,ve,G,te;const Y=j+k,ne=j-k,L=Math.sqrt(ne*ne+4*V*V);return Y>0?(P=.5*(Y+L),te=1/P,ie=j*te*k-V*te*V):Y<0?ie=.5*(Y-L):(P=.5*L,ie=-.5*L),ne>0?ve=ne+L:ve=ne-L,Math.abs(ve)>2*Math.abs(V)?(te=-2*V/ve,G=1/Math.sqrt(1+te*te),ve=te*G):Math.abs(V)===0?(ve=1,G=0):(te=-.5*ve/V,ve=1/Math.sqrt(1+te*te),G=te*ve),ne>0&&(te=ve,ve=-G,G=te),{rt1:P,rt2:ie,cs:ve,sn:G}}const N=[],H={},W=[],X=new Ze,q=new Ze,J=new Ze,I=new Ze,oe=new Se,me=new se,ee=new Ze,xe=new DOMParser().parseFromString(e,"image/svg+xml");return i(xe.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:N,xml:xe.documentElement}}static createShapes(e){const i={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},r={loc:i.ORIGIN,t:0};function s(v,g,p,b){const _=v.x,y=g.x,R=p.x,E=b.x,A=v.y,C=g.y,S=p.y,w=b.y,B=(E-R)*(A-S)-(w-S)*(_-R),N=(y-_)*(A-S)-(C-A)*(_-R),H=(w-S)*(y-_)-(E-R)*(C-A),W=B/H,X=N/H;if(H===0&&B!==0||W<=0||W>=1||X<0||X>1)return null;if(B===0&&H===0){for(let q=0;q<2;q++)if(a(q===0?p:b,v,g),r.loc==i.ORIGIN){const J=q===0?p:b;return{x:J.x,y:J.y,t:r.t}}else if(r.loc==i.BETWEEN){const J=+(_+r.t*(y-_)).toPrecision(10),I=+(A+r.t*(C-A)).toPrecision(10);return{x:J,y:I,t:r.t}}return null}else{for(let I=0;I<2;I++)if(a(I===0?p:b,v,g),r.loc==i.ORIGIN){const oe=I===0?p:b;return{x:oe.x,y:oe.y,t:r.t}}const q=+(_+W*(y-_)).toPrecision(10),J=+(A+W*(C-A)).toPrecision(10);return{x:q,y:J,t:W}}}function a(v,g,p){const b=p.x-g.x,_=p.y-g.y,y=v.x-g.x,R=v.y-g.y,E=b*R-y*_;if(v.x===g.x&&v.y===g.y){r.loc=i.ORIGIN,r.t=0;return}if(v.x===p.x&&v.y===p.y){r.loc=i.DESTINATION,r.t=1;return}if(E<-Number.EPSILON){r.loc=i.LEFT;return}if(E>Number.EPSILON){r.loc=i.RIGHT;return}if(b*y<0||_*R<0){r.loc=i.BEHIND;return}if(Math.sqrt(b*b+_*_)<Math.sqrt(y*y+R*R)){r.loc=i.BEYOND;return}let A;b!==0?A=y/b:A=R/_,r.loc=i.BETWEEN,r.t=A}function l(v,g){const p=[],b=[];for(let _=1;_<v.length;_++){const y=v[_-1],R=v[_];for(let E=1;E<g.length;E++){const A=g[E-1],C=g[E],S=s(y,R,A,C);S!==null&&p.find(w=>w.t<=S.t+Number.EPSILON&&w.t>=S.t-Number.EPSILON)===void 0&&(p.push(S),b.push(new Se(S.x,S.y)))}}return b}function c(v,g,p){const b=new Se;g.getCenter(b);const _=[];return p.forEach(y=>{y.boundingBox.containsPoint(b)&&l(v,y.points).forEach(E=>{_.push({identifier:y.identifier,isCW:y.isCW,point:E})})}),_.sort((y,R)=>y.point.x-R.point.x),_}function d(v,g,p,b,_){(_==null||_==="")&&(_="nonzero");const y=new Se;v.boundingBox.getCenter(y);const R=[new Se(p,y.y),new Se(b,y.y)],E=c(R,v.boundingBox,g);E.sort((N,H)=>N.point.x-H.point.x);const A=[],C=[];E.forEach(N=>{N.identifier===v.identifier?A.push(N):C.push(N)});const S=A[0].point.x,w=[];let B=0;for(;B<C.length&&C[B].point.x<S;)w.length>0&&w[w.length-1]===C[B].identifier?w.pop():w.push(C[B].identifier),B++;if(w.push(v.identifier),_==="evenodd"){const N=w.length%2===0,H=w[w.length-2];return{identifier:v.identifier,isHole:N,for:H}}else if(_==="nonzero"){let N=!0,H=null,W=null;for(let X=0;X<w.length;X++){const q=w[X];N?(W=g[q].isCW,N=!1,H=q):W!==g[q].isCW&&(W=g[q].isCW,N=!0)}return{identifier:v.identifier,isHole:N,for:H}}else console.warn('fill-rule: "'+_+'" is currently not implemented.')}let u=999999999,h=-999999999,f=e.subPaths.map(v=>{const g=v.getPoints();let p=-999999999,b=999999999,_=-999999999,y=999999999;for(let R=0;R<g.length;R++){const E=g[R];E.y>p&&(p=E.y),E.y<b&&(b=E.y),E.x>_&&(_=E.x),E.x<y&&(y=E.x)}return h<=_&&(h=_+1),u>=y&&(u=y-1),{curves:v.curves,points:g,isCW:Mi.isClockWise(g),identifier:-1,boundingBox:new ku(new Se(y,b),new Se(_,p))}});f=f.filter(v=>v.points.length>1);for(let v=0;v<f.length;v++)f[v].identifier=v;const m=f.map(v=>d(v,f,u,h,e.userData?e.userData.style.fillRule:void 0)),x=[];return f.forEach(v=>{if(!m[v.identifier].isHole){const p=new gn;p.curves=v.curves,m.filter(_=>_.isHole&&_.for===v.identifier).forEach(_=>{const y=f[_.identifier],R=new yi;R.curves=y.curves,p.holes.push(R)}),x.push(p)}}),x}static getStrokeStyle(e,t,i,r,s){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",i=i!==void 0?i:"miter",r=r!==void 0?r:"butt",s=s!==void 0?s:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:i,strokeLineCap:r,strokeMiterLimit:s}}static pointsToStroke(e,t,i,r){const s=[],a=[],l=[];if(Kr.pointsToStrokeWithBuffers(e,t,i,r,s,a,l)===0)return null;const c=new Zt;return c.setAttribute("position",new ft(s,3)),c.setAttribute("normal",new ft(a,3)),c.setAttribute("uv",new ft(l,2)),c}static pointsToStrokeWithBuffers(e,t,i,r,s,a,l,c){const d=new Se,u=new Se,h=new Se,f=new Se,m=new Se,x=new Se,v=new Se,g=new Se,p=new Se,b=new Se,_=new Se,y=new Se,R=new Se,E=new Se,A=new Se,C=new Se,S=new Se;i=i!==void 0?i:12,r=r!==void 0?r:.001,c=c!==void 0?c:0,e=ne(e);const w=e.length;if(w<2)return 0;const B=e[0].equals(e[w-1]);let N,H=e[0],W;const X=t.strokeWidth/2,q=1/(w-1);let J=0,I,oe,me,ee,xe=!1,Ae=0,j=c*3,V=c*2;k(e[0],e[1],d).multiplyScalar(X),g.copy(e[0]).sub(d),p.copy(e[0]).add(d),b.copy(g),_.copy(p);for(let L=1;L<w;L++){N=e[L],L===w-1?B?W=e[1]:W=void 0:W=e[L+1];const z=d;if(k(H,N,z),h.copy(z).multiplyScalar(X),y.copy(N).sub(h),R.copy(N).add(h),I=J+q,oe=!1,W!==void 0){k(N,W,u),h.copy(u).multiplyScalar(X),E.copy(N).sub(h),A.copy(N).add(h),me=!0,h.subVectors(W,H),z.dot(h)<0&&(me=!1),L===1&&(xe=me),h.subVectors(W,N),h.normalize();const Z=Math.abs(z.dot(h));if(Z>Number.EPSILON){const Q=X/Z;h.multiplyScalar(-Q),f.subVectors(N,H),m.copy(f).setLength(Q).add(h),C.copy(m).negate();const U=m.length(),D=f.length();f.divideScalar(D),x.subVectors(W,N);const ae=x.length();switch(x.divideScalar(ae),f.dot(C)<D&&x.dot(C)<ae&&(oe=!0),S.copy(m).add(N),C.add(N),ee=!1,oe?me?(A.copy(C),R.copy(C)):(E.copy(C),y.copy(C)):ve(),t.strokeLineJoin){case"bevel":G(me,oe,I);break;case"round":te(me,oe),me?ie(N,y,E,I,0):ie(N,A,R,I,1);break;case"miter":case"miter-clip":default:const F=X*t.strokeMiterLimit/U;if(F<1)if(t.strokeLineJoin!=="miter-clip"){G(me,oe,I);break}else te(me,oe),me?(x.subVectors(S,y).multiplyScalar(F).add(y),v.subVectors(S,E).multiplyScalar(F).add(E),P(y,I,0),P(x,I,0),P(N,I,.5),P(N,I,.5),P(x,I,0),P(v,I,0),P(N,I,.5),P(v,I,0),P(E,I,0)):(x.subVectors(S,R).multiplyScalar(F).add(R),v.subVectors(S,A).multiplyScalar(F).add(A),P(R,I,1),P(x,I,1),P(N,I,.5),P(N,I,.5),P(x,I,1),P(v,I,1),P(N,I,.5),P(v,I,1),P(A,I,1));else oe?(me?(P(p,J,1),P(g,J,0),P(S,I,0),P(p,J,1),P(S,I,0),P(C,I,1)):(P(p,J,1),P(g,J,0),P(S,I,1),P(g,J,0),P(C,I,0),P(S,I,1)),me?E.copy(S):A.copy(S)):me?(P(y,I,0),P(S,I,0),P(N,I,.5),P(N,I,.5),P(S,I,0),P(E,I,0)):(P(R,I,1),P(S,I,1),P(N,I,.5),P(N,I,.5),P(S,I,1),P(A,I,1)),ee=!0;break}}else ve()}else ve();!B&&L===w-1&&Y(e[0],b,_,me,!0,J),J=I,H=N,g.copy(E),p.copy(A)}if(!B)Y(N,y,R,me,!1,I);else if(oe&&s){let L=S,z=C;xe!==me&&(L=C,z=S),me?(ee||xe)&&(z.toArray(s,0),z.toArray(s,9),ee&&L.toArray(s,3)):(ee||!xe)&&(z.toArray(s,3),z.toArray(s,9),ee&&L.toArray(s,0))}return Ae;function k(L,z,Z){return Z.subVectors(z,L),Z.set(-Z.y,Z.x).normalize()}function P(L,z,Z){s&&(s[j]=L.x,s[j+1]=L.y,s[j+2]=0,a&&(a[j]=0,a[j+1]=0,a[j+2]=1),j+=3,l&&(l[V]=z,l[V+1]=Z,V+=2)),Ae+=3}function ie(L,z,Z,Q,U){d.copy(z).sub(L).normalize(),u.copy(Z).sub(L).normalize();let D=Math.PI;const ae=d.dot(u);Math.abs(ae)<1&&(D=Math.abs(Math.acos(ae))),D/=i,h.copy(z);for(let F=0,T=i-1;F<T;F++)f.copy(h).rotateAround(L,D),P(h,Q,U),P(f,Q,U),P(L,Q,.5),h.copy(f);P(f,Q,U),P(Z,Q,U),P(L,Q,.5)}function ve(){P(p,J,1),P(g,J,0),P(y,I,0),P(p,J,1),P(y,I,0),P(R,I,1)}function G(L,z,Z){z?L?(P(p,J,1),P(g,J,0),P(y,I,0),P(p,J,1),P(y,I,0),P(C,I,1),P(y,Z,0),P(E,Z,0),P(C,Z,.5)):(P(p,J,1),P(g,J,0),P(R,I,1),P(g,J,0),P(C,I,0),P(R,I,1),P(R,Z,1),P(C,Z,0),P(A,Z,1)):L?(P(y,Z,0),P(E,Z,0),P(N,Z,.5)):(P(R,Z,1),P(A,Z,0),P(N,Z,.5))}function te(L,z){z&&(L?(P(p,J,1),P(g,J,0),P(y,I,0),P(p,J,1),P(y,I,0),P(C,I,1),P(y,J,0),P(N,I,.5),P(C,I,1),P(N,I,.5),P(E,J,0),P(C,I,1)):(P(p,J,1),P(g,J,0),P(R,I,1),P(g,J,0),P(C,I,0),P(R,I,1),P(R,J,1),P(C,I,0),P(N,I,.5),P(N,I,.5),P(C,I,0),P(A,J,1)))}function Y(L,z,Z,Q,U,D){switch(t.strokeLineCap){case"round":U?ie(L,Z,z,D,.5):ie(L,z,Z,D,.5);break;case"square":if(U)d.subVectors(z,L),u.set(d.y,-d.x),h.addVectors(d,u).add(L),f.subVectors(u,d).add(L),Q?(h.toArray(s,3),f.toArray(s,0),f.toArray(s,9)):(h.toArray(s,3),l[7]===1?f.toArray(s,9):h.toArray(s,9),f.toArray(s,0));else{d.subVectors(Z,L),u.set(d.y,-d.x),h.addVectors(d,u).add(L),f.subVectors(u,d).add(L);const ae=s.length;Q?(h.toArray(s,ae-3),f.toArray(s,ae-6),f.toArray(s,ae-12)):(f.toArray(s,ae-6),h.toArray(s,ae-3),f.toArray(s,ae-12))}break}}function ne(L){let z=!1;for(let Q=1,U=L.length-1;Q<U;Q++)if(L[Q].distanceTo(L[Q+1])<r){z=!0;break}if(!z)return L;const Z=[];Z.push(L[0]);for(let Q=1,U=L.length-1;Q<U;Q++)L[Q].distanceTo(L[Q+1])>=r&&Z.push(L[Q]);return Z.push(L[L.length-1]),Z}}}const kx=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="489.038" height="489.038" viewBox="0 0 489.038 489.038" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Ox=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="326.109" height="95.1168" viewBox="0 0 326.109 95.1168" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Bx=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="64.0332" height="57.2929" viewBox="0 0 64.0332 57.2929" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Hx=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="184.432" height="150.544" viewBox="0 0 184.432 150.544" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,F0=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="537.985" height="527.789" viewBox="0 0 537.985 527.789" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,D0=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="261" height="330" viewBox="0 0 261 330" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,zx=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="122.33" height="52.5803" viewBox="0 0 122.33 52.5803" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Tr=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="621" height="621" viewBox="0 0 621 621" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,U0=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="524.4" height="524.7" viewBox="0 0 524.4 524.7" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Vx=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="66.1775" height="66" viewBox="0 0 66.1775 66" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,vo=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="335.427" height="309.353" viewBox="0 0 335.427 309.353" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,oi=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="621" height="621" viewBox="0 0 621 621" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,jx=new Kr,_o=new Map;function Ou(n,e,t=0,i=0){return _o.has(n)||_o.set(n,jx.parse(n.replace(/url\(#[^)]+\)/g,"#fff")).paths),_o.get(n)[e].subPaths.map(r=>r.getPoints(18).map(s=>new Se(s.x+t,s.y+i)))}function nc(n,e=310.5){return n.map(t=>new Se((t.x-e)/6.21,(e-t.y)/6.21))}function dt(n,e,t,i){return nc(Ou(n,e,t,i)[0])}function Rr(n,e,t,i){return Ou(n,e,t,i).map(r=>nc(r))}function k0(n){const e=new gn,t=113.8,i=20.48;return e.moveTo(-t+i,-t),e.lineTo(t-i,-t),e.quadraticCurveTo(t,-t,t,-t+i),e.lineTo(t,t-i),e.quadraticCurveTo(t,t,t-i,t),e.lineTo(-t+i,t),e.quadraticCurveTo(-t,t,-t,t-i),e.lineTo(-t,-t+i),e.quadraticCurveTo(-t,-t,-t+i,-t),nc(e.getPoints(10).map(r=>new Se(310.1+.866025*(r.x+r.y),n+.5*(r.x-r.y))))}const Ds=[{name:"合约带单狂人",colors:[16758679,16760283,15286129],outline:dt(kx,0,66,66),line:dt(Ox,0,147.45,409.18),plates:[k0(317.8),k0(249.8)],marks:Rr(Hx,0,211,173.9),foot:[0,1,2].map(n=>dt(Bx,n,278,460))},{name:"直播流量风暴",colors:[12044799,7986943,4268539],outline:dt(F0,0,41.3,54),line:dt(F0,1,41.3,54),plates:[dt(D0,0,180,124)],marks:[dt(D0,3,180,124)],foot:Rr(zx,0,248,480.8),holes:!0},{name:"现货收益之王",colors:[16762732,16771550,16755505],outline:dt(Tr,0),line:dt(Tr,1),plates:[dt(Tr,4)],marks:[6,7,8].map(n=>dt(Tr,n)),foot:Rr(Tr,3),holes:!0},{name:"社区人气爆棚",colors:[16756112,16764129,16334197],outline:dt(U0,0,49.09,55),line:dt(U0,1,49.09,55),plates:[dt(vo,0,140,140)],marks:Rr(vo,3,140,140),details:[dt(vo,2,140,140)],foot:[0,1,2,3].map(n=>dt(Vx,n,277,469))},{name:"策略交易达人",colors:[12696319,9688831,5649151],outline:dt(oi,0),line:dt(oi,1),plates:[dt(oi,4)],marks:[dt(oi,5)],details:[dt(oi,7),dt(oi,8)],foot:Rr(oi,2)}],Gx=`uniform float daylight,seated;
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
`,Wx=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function Zx(){const n=document.createElement("canvas"),e={value:1},t={value:1},i=new Jl({canvas:n,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),r=new jt(24,1,1,700);r.position.z=325;const s=new oa,a=new Yn;s.add(a);const l=N=>new se(N>>16,N>>8&255,N&255).multiplyScalar(1/255);function c(N,[H,W,X],q=null){return new Wt({uniforms:{daylight:e,seated:t,kind:{value:N},gold:{value:l(H)},hi:{value:l(W)},lo:{value:l(X)},shade:{value:q}},vertexShader:"varying vec3 P,N,V;void main(){P=position;N=normalMatrix*normal;vec4 c=modelViewMatrix*vec4(position,1.);V=-c.xyz;gl_Position=projectionMatrix*c;}",fragmentShader:Gx})}function d(N,H){const W=document.createElement("canvas");W.width=W.height=1024;const X=W.getContext("2d");X.fillStyle="white",X.fillRect(0,0,1024,1024);for(const q of N){X.beginPath(),q.forEach(({x:J,y:I},oe)=>X[oe?"lineTo":"moveTo"](512+10.24*J,512-10.24*I)),X.closePath(),X.fillStyle="#222",X.shadowColor="rgba(0,0,0,.62)";for(const J of[1,.29])X.shadowOffsetX=H*4*J,X.shadowOffsetY=H*10*J,X.shadowBlur=H*11*J,X.fill()}return new ix(W)}function u({name:N,colors:H,outline:W,line:X,plates:q,marks:J,foot:I,details:oe=[],holes:me=!1}){const ee=new Yn;ee.name=N;const xe=c(0,H),Ae=c(0,[H[0]===16762732?16773083:H[0]===16756112?16772058:H[0]===16758679?16762535:14804479]),j=[],V=c(1,[0,592406,1382488],d([...q,...oe,...I.slice(0,1)],2.16));function k(Y,ne,L,z,Z=xe,Q=1,U=[]){const D=new ku().setFromPoints(Y).getCenter(new Se),ae=new gn(Y.map(T=>T.clone().lerp(D,1-Q)));ae.holes=U.map(T=>new yi(T));const F=new vr(ae,{depth:L-ne-z*2,bevelThickness:z,bevelSize:z,bevelSegments:5});F.translate(0,0,ne+z),ee.add(new Lt(F,Z))}const P=(Y,ne)=>{let L=0,z=1;for(let Z=0;Z<16;Z++){const Q=(L+z)/2,U=Y.clone().lerp(ne,Q);let D=!1;W.forEach((ae,F)=>{const T=W[(F+1)%W.length];ae.y>U.y!=T.y>U.y&&U.x<(T.x-ae.x)*(U.y-ae.y)/(T.y-ae.y)+ae.x&&(D=!D)}),D?z=Q:L=Q}return Y.clone().lerp(ne,z+.009)},ie=X.length-1;for(const[Y,ne]of[[0,1],[ie,ie-1]])X[Y]=P(X[Y].clone().lerp(X[ne],-.35),X[ne]);const ve=new Au(X.map(Y=>new se(Y.x,Y.y,3.03))),G=new Lt(new ya(ve,72,.37,12,!1),xe);ee.add(G),me?k(I[0],3,4.08,.09,xe,1,I.slice(1)):I.forEach(Y=>k(Y,3,4.18,.105));for(const Y of oe)k(Y,3,4.42,.17,Ae);q.forEach((Y,ne)=>{const L=ne===q.length-1,z=L?6.34:4.73;k(Y,ne?4.68:2.99,z,.34);const Z=c(L?3:2,H,d(L?J:[q[1]],L?1.44:2.4));j.push(Z),k(Y,z-.27,z+.24,.21,Z,ne===0&&q.length===1?.957:.955)});for(const Y of J)k(Y,6.5,7.94,.17,Ae);const te=ee.clone();return te.rotation.y=Math.PI,a.add(ee,te),{face:ee,base:V,trim:G,back:te,metal:xe,enamels:j}}const h=360;function f(N){return Array.from({length:h},(H,W)=>{const X=2*Math.PI*W/h,q=new Se(Math.cos(X),Math.sin(X));let J=0;if(N.forEach((I,oe)=>{const me=N[(oe+1)%N.length],ee=me.clone().sub(I),xe=q.cross(ee);if(Math.abs(xe)<1e-9)return;const Ae=I.cross(q)/xe;Ae>=-1e-6&&Ae<=1.000001&&(J=Math.max(J,I.cross(ee)/xe))}),J<20)throw Error("Missing silhouette at "+W);return q.multiplyScalar(J)})}const m=Ds.map(u),x=Ds.map(N=>f(N.outline)),v=c(0,Ds[0].colors),g=[[0,-3],[.971,-3],[.986,-3],[.996,-2.8],[1,-2.35],[1,2.35],[.996,2.8],[.986,3],[.971,3],[0,3]],p=new Zt,b=new sn(new Float32Array(g.length*h*3),3);p.setAttribute("position",b);const _=[];for(let N=0;N<g.length-1;N++){const H=_.length;for(let W=0;W<h;W++){const X=N*h+W,q=N*h+(W+1)%h;_.push(X,q,q+h,X,q+h,X+h)}p.addGroup(H,_.length-H,N===0?2:N===g.length-2?1:0)}p.setIndex(_);const y=new Lt(p,[v,m[0].base,m[1].base]);y.frustumCulled=!1,a.add(y);const R=Ds.map(N=>N.colors.map(l));let E=-1,A=-1,C=-1;function S(N,H,W,X){if(!(N===E&&W===A&&X===C)){E=N,A=W,C=X,y.material[1]=m[N].base,y.material[2]=m[X].base,m.forEach(({face:q,trim:J,back:I},oe)=>{q.visible=oe===N,I.visible=oe===X,I.children[0].visible=X===N||W>=.5,I.children[0].scale.x=1-.16*Math.sin(W*Math.PI),J.visible=oe===(W<.5?N:H),J.scale.x=1-.16*Math.sin(W*Math.PI)});for(let q=0;q<h;q++){const J=x[N][q],I=x[H][(h+h/2-q)%h],oe=(1-W)*J.x-W*I.x,me=(1-W)*J.y+W*I.y;g.forEach(([ee,xe],Ae)=>b.setXYZ(Ae*h+q,oe*ee,me*ee,xe))}b.needsUpdate=!0,p.computeVertexNormals()}}function w({index:N,next:H,spin:W,yaw:X,resolution:q}){const J=Math.abs(W),I=Wx((J-.33)/.34);e.value=0,S(N,H,I,J>0?H:N);const oe=R[N],me=R[H],ee=v.uniforms.gold.value.copy(oe[0]).lerp(me[0],I);for(const xe of J>0?[N,H]:[N]){m[xe].metal.uniforms.gold.value.copy(ee);for(const Ae of m[xe].enamels)Ae.uniforms.hi.value.copy(oe[1]).lerp(me[1],I),Ae.uniforms.lo.value.copy(oe[2]).lerp(me[2],I)}return a.rotation.set(.065,Math.PI*W-.12*Math.cos(Math.PI*W)**2-X,-.045,"ZXY"),a.scale.setScalar(1.43),n.width!==q&&i.setSize(q,q,!1),i.render(s,r),n}function B(){const N=new Set([p]);s.traverse(H=>{var W;if(H.isMesh){N.add(H.geometry);for(const X of[H.material].flat())N.add(X),(W=X.uniforms.shade)!=null&&W.value&&N.add(X.uniforms.shade.value)}}),N.forEach(H=>H.dispose()),i.dispose()}return{render:w,dispose:B}}const qx="/mimo_portfolio/assets/medal-0-oAZ_JQk3.png",Xx="/mimo_portfolio/assets/medal-1-BnDlYfV_.png",Yx="/mimo_portfolio/assets/medal-2-bj73t6y2.png",$x="/mimo_portfolio/assets/medal-3-Cjn8XAqT.png",Kx="/mimo_portfolio/assets/medal-4-B6Y3RZFa.png",ca=[[qx,"合约带单狂人","Futures lead trader"],[Xx,"直播流量风暴","Live sensation"],[Yx,"现货收益之王","Spot trading champion"],[$x,"社区人气爆棚","Community favourite"],[Kx,"策略交易达人","Strategy expert"]],O0=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;function Jx({index:n,choose:e,onFace:t,en:i,ready:r}){const s=M.useRef(),a=M.useRef();return M.useEffect(()=>{const l=s.current;let c,d,u,h,f=0,m=0,x=n,v=n,g=!1;const p=()=>!u&&!h&&x===v&&m===0;function b(){const S=(u==null?void 0:u.progress)||0,w=S*S*(3-2*S),B=(u==null?void 0:u.to)??x,N=w*((u==null?void 0:u.direction)||1),H=w<.5?x:B;if(l.dataset.face!==String(H)&&t(H),l.dataset.face=H,l.dataset.rest=p(),c){const W=c.render({index:x,next:B,spin:N,yaw:m,resolution:Math.min(1024,Math.ceil(l.offsetWidth*Math.max(1.35,devicePixelRatio)))});W.parentNode!==l&&l.append(W)}else{l.style.setProperty("--angle",Math.PI*N-m+"rad");for(const[W,X]of Array.from(l.children).entries())X.hidden=W!==H}}function _(S){d=null;const w=Math.max(0,Math.min(48,S-f));if(f=S,O0()&&!h&&(x=v,u=null,m=0),!h&&(m*=Math.exp(-w/88),Math.abs(m)<.002&&(m=0),!u&&v!==x&&Math.abs(m)<.06&&(u={to:v,progress:0,direction:v>x?1:-1}),u)){const B=v===x;u.progress+=(B?-1:1)*w/640,u.progress>=1?(x=u.to,u=null):B&&u.progress<=0&&(u=null)}b(),!h&&!p()&&(d=requestAnimationFrame(_))}function y(){d==null&&(f=performance.now(),_(f))}a.current={select(S){v=S,u&&u.progress<.3&&v!==x&&(u.to=v),O0()&&(cancelAnimationFrame(d),d=null),y()},down(S){!S.isPrimary||S.button!==0||(g=!1,!u&&(h={id:S.pointerId,x:S.clientX,base:m},l.setPointerCapture(S.pointerId)))},move(S){if(S.pointerId!==(h==null?void 0:h.id))return;const w=h.x-S.clientX;Math.abs(w)>5&&(g=!0),g&&(m=h.base+w/l.clientWidth*Math.PI*2,d==null&&(d=requestAnimationFrame(_)))},up(S){S.pointerId===(h==null?void 0:h.id)&&(h=null,m=Math.atan2(Math.sin(m),Math.cos(m)),y())},canTap:()=>!g};const R=new ResizeObserver(b);R.observe(l);let E;const A=()=>{if(l.isConnected)try{c=Zx(),b()}catch{c==null||c.dispose(),c=null,b()}},C=new IntersectionObserver(([S])=>{S.isIntersecting&&(C.disconnect(),window.requestIdleCallback?E=window.requestIdleCallback(A,{timeout:450}):A())},{rootMargin:"520px"});return C.observe(l),()=>{E!=null&&window.cancelIdleCallback(E),C.disconnect(),R.disconnect(),cancelAnimationFrame(d),c==null||c.dispose()}},[]),M.useEffect(()=>a.current.select(n),[n]),o.jsx("button",{ref:s,className:"cw-enamel","aria-label":i?"Drag to rotate the badge or tap for the next one":"拖动旋转徽章，点按换一枚",onPointerDown:l=>a.current.down(l),onPointerMove:l=>a.current.move(l),onPointerCancel:l=>a.current.up(l),onPointerUp:l=>a.current.up(l),onLostPointerCapture:l=>a.current.up(l),onClick:l=>{(!l.detail||a.current.canTap())&&e((n+1)%ca.length)},children:ca.map(([l,c],d)=>o.jsx("img",{alt:"",hidden:d!==1,src:r?l:void 0},c))})}const Qx=["238 134 159","99 99 255","252 163 70","250 113 160","129 113 255"];function ev({en:n,ready:e=!0}){const[t,i]=M.useState(1),[r,s]=M.useState(1);return o.jsxs("section",{className:"cw-community",children:[o.jsxs("div",{className:"cw-catalog",children:[o.jsx("h2",{children:n?"Community badges":"社区徽章"}),o.jsx("div",{className:"cw-rail",role:"group","aria-label":n?"Select badge":"选择徽章",children:ca.map(([a,l,c],d)=>o.jsx("button",{className:"cw-choice","aria-label":n?c:l,"aria-pressed":t===d,onClick:()=>i(d),children:o.jsx("img",{alt:"",draggable:"false",src:e?a:void 0})},l))})]}),o.jsxs("div",{className:"cw-plinth",children:[Qx.map((a,l)=>o.jsx("span",{className:"cw-studio","aria-hidden":"true",style:{"--tone":a,opacity:t===l?1:0}},a)),o.jsx(Jx,{index:t,choose:i,onFace:s,en:n,ready:e}),o.jsx("h3",{"aria-live":"polite",children:o.jsx("span",{children:ca[r][n?2:1]},r)})]})]})}const tv="/mimo_portfolio/assets/role-0-CtFAPaca.png",nv="/mimo_portfolio/assets/role-1-B5w6n8gZ.png",iv="/mimo_portfolio/assets/role-10-DqGj2fd1.png",rv="/mimo_portfolio/assets/role-11-BhX7B60r.png",sv="/mimo_portfolio/assets/role-12-BjYtUrpr.png",av="/mimo_portfolio/assets/role-13-BdxjeKp3.png",ov="/mimo_portfolio/assets/role-14-DJwHt_UG.png",lv="/mimo_portfolio/assets/role-15-yUcukYk5.png",cv="/mimo_portfolio/assets/role-16-CuFVLhGi.png",dv="/mimo_portfolio/assets/role-17-Cu6GoBxZ.png",uv="/mimo_portfolio/assets/role-18-DkndWXsn.png",hv="/mimo_portfolio/assets/role-19-0jHA8eC4.png",fv="/mimo_portfolio/assets/role-2-oMjsaPyx.png",pv="/mimo_portfolio/assets/role-20-BVAnDX6n.png",mv="/mimo_portfolio/assets/role-21-BkFsBHCU.png",gv="/mimo_portfolio/assets/role-22-B4YyFmLk.png",xv="/mimo_portfolio/assets/role-23-C5YR_1-A.png",vv="/mimo_portfolio/assets/role-24-xdvl4TQy.png",_v="/mimo_portfolio/assets/role-25-w_y0KAUy.png",yv="/mimo_portfolio/assets/role-26-DuRolxke.png",Mv="/mimo_portfolio/assets/role-27-hqZj-qPu.png",bv="/mimo_portfolio/assets/role-28-Pdv1H8-E.png",Sv="/mimo_portfolio/assets/role-29-D-HCwOvj.png",wv="/mimo_portfolio/assets/role-3-CaZ8D7hf.png",Ev="/mimo_portfolio/assets/role-30-CO3hQXbd.png",Av="/mimo_portfolio/assets/role-31-D8jM92Gq.png",Cv="/mimo_portfolio/assets/role-4-CGZeNVi-.png",Tv="/mimo_portfolio/assets/role-5-Drmtf3rw.png",Rv="/mimo_portfolio/assets/role-6-BrDaAhEl.png",Lv="/mimo_portfolio/assets/role-7-MC__EhX3.png",Pv="/mimo_portfolio/assets/role-8-CWBVxrdN.png",Nv="/mimo_portfolio/assets/role-9-CbaVZEJi.png",_r=[["老鲨鱼","SHARK","先算赔率，再分批建仓","仓位结构稳，风险收益比清晰","过度优化，错过启动段"],["钻石手","HODL","跟随成熟共识，确认后分批加仓","抓主线、拿得住、抗噪",'容易在"共识顶"入场'],["第六感","SENSE","先找故事源头，再长线布局","嗅觉灵，能提前卡位","太信叙事，忽略止盈"],["梭哈","YOLO","看群体情绪确认方向，一上车就长拿","扛得住波动，拿得住共识","情绪共识翻车时反应慢"],["老兵","SIR","长线低频，规则化分批，主动做风险检查","回撤控制强，稳健耐打","太保守，错过结构性机会"],["余额宝","EARN","只跟成熟共识，慢慢加仓、慢慢赢","少犯错，长期复利友好",'永远在等"更确认"的点'],["躺赢","EZ","先收藏观察，再分批布局，不追高","进场舒服，情绪波动小","行情加速时容易踏空"],["咸鱼","SALTY","热度冷却后才动，先看再买","少犯错，心态稳",'利润被"安全感"吃掉'],["炼金术师","ALCH-R","先搭策略框架，再慢慢扩仓","结构化强，可复制","太追求完美，行动偏慢"],["沉思者","OG","共识+链上数据双确认才加仓","容错高，不容易踩雷","确认太久错过窗口"],["土狗教父","DEGEN","主动挖线索，敢早进，长拿等发酵","早期卡位能力强","越跌越补，回撤扩大"],["应援团","FAN","跟着共识浪潮长拿，重叙事与氛围",'拿得住"共识加成"',"共识翻面时容易慢半拍"],["链上金库","DEFI","复利优先，收益滚仓","现金流稳定，节奏稳","低估尾部风险/黑天鹅"],["鲸鱼","WHALE","跟共识做稳健配置，慢确认慢加仓","耐久、抗波动","机会来得快就错过"],["遛链侠","WALKER","轻仓多次出手，慢慢滚大","心态稳，能等到好机会",'凭感觉加码，"温柔超重"'],["链上NPC","NPC","等确认再动，稳中求进","少犯错，回撤小",'等到"永远更好"的点'],["合约战神","PERP-G","拆结构找失衡，快进快出","读盘准，反应快","手太勤，手续费/情绪磨损"],["闪电侠","FLASH","共识确认就冲一段，打完就撤","吃启动段很强","假突破骗单"],["纯种赌狗","GAMBLER","追势上车，吃波动，靠直觉抓节奏","执行快，抓趋势段","追涨杀跌"],["FOMO","FOMO","看群里热就冲，情绪驱动短打","热点跟得快","群体转向就被甩"],["套利狙击手","SNIPE","按规则短打，入退有表","稳定、可持续","极端行情规则失灵焦虑"],["尼奥","MATRIX","共识确认后按规则做波段","胜率高，回撤小","错过最肥的一段"],["波段大师","SWING","先小仓试错，再决定是否加码","心态稳，不容易爆炸","太谨慎，踏空趋势段"],["学生","NOOB","看群体情绪拐点做小波段","对情绪转折敏感","假热度误导"],["科学家","BOT","算Gas/滑点/路径后精准出手","执行精细，成本敏感","抠太细错时机"],["土狗雷达","MEME","跟链上热点，但会先确认再冲","不盲冲，少踩坑","确认太久，热度没了"],["冲冲冲","LFG","哪里有波动就去哪里，直觉驱动","适应快，能吃第一波","仓位失控"],["接盘侠","JIUCAI","跟随社群热潮上链短冲","跟热点快","热潮退得也快"],["撸毛永动机","GRIND","区间切小块，规则化收割","低回撤，高胜率","趋势行情容易被带走"],["空投捕手","WAGMI","跟随共识区间做节奏，稳稳拿小块","曲线平滑、耐久","突然加速时踏空"],["纸手","PAPER","边观察边出手，跟节奏调仓","适应强，顺势快","太随性，复盘散"],["吃瓜群众","GUA","跟同温层情绪做小波段，不恋战","能避开最上头时刻","假共识带偏节奏"]],Iv=[["Weighs the odds before buying in stages.","A clear risk budget.","May miss the first move."],["Builds a position as conviction grows.","Tunes out the noise.","May arrive at peak hype."],["Looks for the source of a story early.","Spots emerging trends.","Can get attached to a story."],["Commits when the crowd agrees.","Rides out volatility.","Slow to notice a mood shift."],["Checks risk on every planned entry.","Keeps losses in check.","Can be too cautious."],["Builds up slowly on familiar ground.","Patient and consistent.","Keeps waiting for proof."],["Watches first, then buys in stages.","Stays calm under pressure.","May miss a sudden rally."],["Waits for the hype to settle.","Rarely rushes in.","Waits too long for safety."],["Builds a system before scaling up.","Repeatable process.","Perfection slows execution."],["Checks sentiment against on-chain data.","Filters out weak ideas.","May miss a short opening."],["Digs for early clues and waits.","Finds new stories early.","May keep adding to a loss."],["Sticks to a popular narrative.","Stays with a trend.","Slow to see a reversal."],["Rolls earnings back into positions.","Steady cash flow.","Underestimates rare events."],["Builds slowly around consensus.","Handles volatility.","May miss a brief opening."],["Makes frequent, small moves.","Patient with entries.","Small bets can pile up."],["Waits for a clear signal to act.","Makes fewer errors.","Always wants a better entry."],["Trades short-lived imbalances.","Reads the market quickly.","Costs rise with frequency."],["Moves at the first clear signal.","Fast off the mark.","Prone to false breakouts."],["Follows momentum by instinct.","Acts quickly on a trend.","May buy high and sell low."],["Moves with the buzz in group chats.","Quick to spot a trend.","Caught out by mood swings."],["Plans entries and exits in advance.","Follows a clear routine.","Rules can fail in extremes."],["Waits for consensus to trade a swing.","Disciplined timing.","May miss the main move."],["Starts small before committing.","Composed under pressure.","Hesitation can cost time."],["Looks for a change in crowd sentiment.","Sensitive to mood shifts.","Can mistake noise for interest."],["Checks fees, slippage and routing.","Precise execution.","Details can slow decisions."],["Verifies on-chain buzz before moving.","Avoids impulsive trades.","Interest can fade first."],["Goes wherever prices move.","Adapts quickly.","Position sizes can get away."],["Follows community buzz on-chain.","Finds trends quickly.","Buzz fades just as quickly."],["Splits a range into small trades.","Follows a routine.","Breakouts can catch it out."],["Follows a familiar trading range.","Steady and patient.","Fast moves can get away."],["Adjusts positions as things change.","Goes with the flow.","Hard to review the process."],["Follows short swings in a small circle.","Knows when to step back.","Echo chambers can mislead."]],Fv=`#version 300 es
void main(){
 vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 gl_Position=vec4(p*2.-1.,0.,1.);
}`,Dv=`#version 300 es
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
}`;let Us;function Uv(){const n=document.createElement("canvas"),e=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0});if(!e)return null;const t=e.createProgram();for(const[d,u]of[[e.VERTEX_SHADER,Fv],[e.FRAGMENT_SHADER,Dv]]){const h=e.createShader(d);if(e.shaderSource(h,u),e.compileShader(h),!e.getShaderParameter(h,e.COMPILE_STATUS))return console.warn(e.getShaderInfoLog(h)),null;e.attachShader(t,h),e.deleteShader(h)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t);const i=d=>e.getUniformLocation(t,d),r=i("size"),s=i("tilt"),a=i("kind"),l=i("rank");return{canvas:n,draw:(d,u,h,f)=>{e.viewport(0,0,n.width,n.height),e.uniform2f(r,n.width,n.height),e.uniform2f(s,d,u),e.uniform1f(a,h),e.uniform1f(l,f),e.drawArrays(e.TRIANGLES,0,3)},gl:e}}const El=new WeakMap;function vi(n,e,t,i=0){var r;(r=El.get(n))==null||r(e,t,i)}function kv(n,e){const t=n.closest(".cw-pin-card");if(!t)return;const i=Number(n.closest(".pearl").dataset.tier),r=matchMedia("(prefers-reduced-motion: reduce)");(!Us||Us.gl.isContextLost())&&(Us=Uv());const s=Us;s&&n.append(s.canvas);let a=0,l=0,c=0,d=0,u=0,h=0,f=0,m=performance.now(),x=!r.matches;function v(){t.style.setProperty("--lx",a.toFixed(4)),t.style.setProperty("--ly",l.toFixed(4)),t.style.setProperty("--lz",c.toFixed(4)),s&&s.draw(a,l,e,i)}function g(){if(s){const y=Math.max(405,Math.min(840,Math.ceil(t.offsetWidth*Math.max(2,devicePixelRatio))));s.canvas.width=y,s.canvas.height=Math.round(y*4.46/3)}v()}function p(y){if(f=0,x){const E=Math.max(0,Math.min(1,(y-m-240)/1390));d=-.82*Math.sin(E*Math.PI*2)*Math.sin(E*Math.PI),u=.55*Math.sin(E*Math.PI*2.7)*Math.sin(E*Math.PI),x=E<1}a+=(d-a)*.22,l+=(u-l)*.22,c+=(h-c)*.22;const R=x||Math.abs(a-d)+Math.abs(l-u)+Math.abs(c-h)>.002;R||(a=d,l=u,c=h),v(),R&&(f=requestAnimationFrame(p))}const b=(y,R,E)=>{x=!1,d=r.matches?0:y,u=r.matches?0:R,h=r.matches?0:E,f||(f=requestAnimationFrame(p))};El.set(t,b);const _=new ResizeObserver(g);return _.observe(t),g(),x&&(f=requestAnimationFrame(p)),()=>{_.disconnect(),cancelAnimationFrame(f),El.delete(t),(s==null?void 0:s.canvas.parentNode)===n&&n.removeChild(s.canvas)}}const Ov={4:[[212,189]],6:[[248,157]],7:[[272,227],[90,184],[242,230],[108,175]],9:[[119,215]],12:[[62,113]],13:[[91,186],[88,155],[227,244]],15:[[92,202],[94,214],[97,225]],16:[[115,214]],18:[[79,167],[76,153],[101,183],[74,204],[65,247],[76,260],[103,274],[264,196],[215,265],[124,300],[146,306]],23:[[101,170]],26:[[82,224]],31:[[65,248]]};function Bv(n,e,t,i){const r=e*t,s=new Uint8Array(r),a=new Int32Array(r),l=new Uint8Array(r),c={2:10,10:11,11:3,13:11,14:11,15:7,16:11,18:5,23:11,26:5}[i]??4;for(let f=0,m=0;f<r;f++,m+=4)l[f]=Math.max(n[m],n[m+1],n[m+2]);let d=0,u=0;function h(f){!s[f]&&l[f]<=c&&(s[f]=1,a[u++]=f)}for(let f=0;f<e;f++)h(f),h(r-e+f);for(let f=0;f<r;f+=e)h(f),s[f+e-1]=1,h(f+e-2);for(const[f,m]of Ov[i]||[])h(m*e+f);for(;d<u;){const f=a[d++];f%e&&h(f-1),h(f+1),f>=e&&h(f-e),f<r-e&&h(f+e)}for(let f=0;f<r;f++){const m=f*4;if(s[f]){n[m+3]=0;continue}if(!(s[f-1]||s[f+1]||s[f-e]||s[f+e]||s[f-e-1]||s[f-e+1]||s[f+e-1]||s[f+e+1]))continue;const x=Math.max(35,l[f-1]||0,l[f+1]||0,l[f-e]||0,l[f+e]||0,l[f-e-1]||0,l[f-e+1]||0,l[f+e-1]||0,l[f+e+1]||0),v=Math.min(1,l[f]/x);if(v>0&&v<1){n[m+3]=Math.round(255*v);for(let g=m;g<m+3;g++)n[g]/=v}}}function Hv(n,e,t){const i=new Image;return i.onload=()=>{const r=n.width=i.naturalWidth,s=n.height=i.naturalHeight,a=n.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0);const l=a.getImageData(0,0,r,s);Bv(l.data,r,s,t),a.putImageData(l,0,0)},i.src=e,()=>{i.onload=null}}const zv=n=>String(n+1).padStart(3,"0"),Vv=[1,0,2,0,3,2,1,1,2,0,3,2,1,1,3,0,2,3,0,1,3,0,3,1,0,3,2,1,3,2,0,3],ic=n=>n===1?3:[8,16,21].includes(n)?2:[0,4,12,13,17,20,24,29].includes(n)?1:0,Al=(n,e)=>(e?["Base","Rare","Collector","Unique"]:["普通","稀有","典藏","特级"])[ic(n)];function jv({id:n}){const e=ic(n);if(!e)return null;const t=[0,7,13,24][e];return o.jsx("span",{"aria-hidden":"true",className:"prism-flash","data-tier":e,children:Array.from({length:t},(i,r)=>{const s=(r+.225)*Math.PI*2/t;return o.jsx("i",{style:{"--endX":Math.cos(s)*(59+r%3*5+e*4)+"%","--endY":Math.sin(s)*(50+r%3*4+e*3)+"%","--gap":r*49%190+100+"ms","--scale":(.48+r%5*.19)*e*.48}},r)})})}function Gv({edition:n}){const e=M.useRef();return M.useLayoutEffect(()=>kv(e.current,n),[n]),o.jsx("span",{className:"pearl-light",ref:e,"aria-hidden":"true"})}function Wv({src:n,id:e}){const t=M.useRef();return M.useLayoutEffect(()=>Hv(t.current,n,e+1),[n,e]),o.jsx("canvas",{className:"pearl-gary",ref:t,width:"0",height:"0","aria-hidden":"true"})}function B0({grade:n}){const e=["M30 5 Q33 27 54 30 Q33 33 30 55 Q27 33 6 30 Q27 27 30 5","M24 12 Q26 31 45 35 Q26 38 24 57 Q21 38 2 35 Q21 31 24 12 M46 1 Q48 12 59 15 Q48 17 46 29 Q44 17 33 15 Q44 12 46 1","M2 22 14 8H46L58 22 30 54Z M9 23H19L26 41Z M24 23 30 44 36 23Z M41 23 34 41 51 23Z M22 18 28 12H16L11 18Z M38 18H49L44 12H32Z","M3 14 18 25 30 5 42 25 57 14 50 43H10Z M11 47H49V53H11Z M30 20 24 30 30 37 36 30Z"];return o.jsx("svg",{className:"pearl-seal",viewBox:"0 0 60 60","aria-hidden":"true",fill:"currentColor",children:o.jsx("path",{fillRule:"evenodd",d:e[n]})})}function Zv({text:n,en:e}){if(e||n.length<=12)return n;const t=n.split("，");if(t.length===1)return n;const i=t.slice(0,-1).map((r,s)=>t.slice(0,s+1).join("，").length).sort((r,s)=>Math.abs(2*r+1-n.length)-Math.abs(2*s+1-n.length))[0];return Math.max(i+1,n.length-i-1)>13?n:o.jsxs(o.Fragment,{children:[n.slice(0,i+1),o.jsx("br",{}),n.slice(i+1)]})}function H0({id:n,src:e,back:t=!1,en:i,mini:r=!1}){const[s,a,...l]=_r[n],c=i?Iv[n]:l,d=Vv[n],u=ic(n),h=o.jsxs("span",{className:"pearl-rank",children:[o.jsx(B0,{grade:u}),o.jsx("b",{children:Al(n,i)})]}),f=o.jsxs("span",{className:"pearl-brand",children:[o.jsx("img",{src:Ai,alt:""}),"CoinW"]}),m=o.jsxs("span",{className:"pearl-serial",children:["Nº ",zv(n)]});return o.jsxs("span",{className:"cw-card pearl","data-back":t,"data-edition":d,"data-tier":u,"data-mini":r,"data-role":a,children:[o.jsxs("span",{className:"pearl-side pearl-front",children:[!r&&o.jsx(Gv,{edition:d}),f,m,o.jsx("span",{className:"pearl-shadow"}),o.jsx(Wv,{src:e,id:n}),o.jsxs("span",{className:"pearl-info",children:[o.jsx("strong",{style:{"--length":a.length},children:a}),o.jsxs("span",{className:"pearl-type",children:["GARY ",o.jsx("i",{})," ",i?"TRADER DNA":s]})]}),h]}),!r&&o.jsxs("span",{className:"pearl-side pearl-back",children:[o.jsx("span",{className:"gene-mark","aria-hidden":"true"}),o.jsx("span",{className:"gene-head",children:"Trader DNA"}),m,o.jsxs("span",{className:"gene-name",children:[i?a:s,!i&&s!==a&&o.jsx("span",{className:"gene-alias",children:a})]}),o.jsx("span",{className:"gene-lead",children:o.jsx(Zv,{text:c[0],en:i})}),o.jsxs("span",{className:"gene-notes",children:[o.jsxs("span",{children:[o.jsx("em",{children:i?"Strength":"强项"}),o.jsx("span",{children:c[1]})]}),o.jsxs("span",{children:[o.jsx("em",{children:i?"Blind spot":"盲点"}),o.jsx("span",{children:c[2]})]})]}),f,o.jsxs("span",{className:"gene-code",children:[o.jsx(B0,{grade:u}),Al(n,i)]})]})]})}const qv=`#version 300 es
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
}`,Xv=`#version 300 es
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
}`,dn=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function Yv(n,e,t){const i=n.createShader(e);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(i));return i}function $v(n){const e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!t)return null;e.className="cw-curled-foil",e.setAttribute("aria-hidden","true");const i=t.createProgram();for(const[x,v]of[[t.VERTEX_SHADER,qv],[t.FRAGMENT_SHADER,Xv]]){const g=Yv(t,x,v);t.attachShader(i,g),t.deleteShader(g)}if(t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))throw Error(t.getProgramInfoLog(i));t.useProgram(i),t.enable(t.DEPTH_TEST);const r=238,s=14,a=[],l=[];for(let x=0;x<=s;x++)for(let v=0;v<=r;v++){if(a.push(v/r,x/s),v===r||x===s)continue;const g=x*(r+1)+v,p=g+r+1;l.push(g,p,g+1,g+1,p,p+1)}t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array(a),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array(l),t.STATIC_DRAW),t.bindTexture(t.TEXTURE_2D,t.createTexture());function c(x){t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,x),t.generateMipmap(t.TEXTURE_2D)}c(n);const d=t.getUniformLocation(i,"motion"),u=t.getUniformLocation(i,"crop"),h=t.getUniformLocation(i,"curve");function f(x,v,g){const p=Math.round(dn(x*devicePixelRatio*1.5,540,990));e.width=p*2,e.height=Math.round(p*.96),t.viewport(0,0,e.width,e.height),t.uniform4f(u,v,g,(1-v)/2,(1-g)/2)}function m(x,v,g,p,b){t.uniform4fv(h,b),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniform4f(d,x,v,g,p),t.drawElements(t.TRIANGLES,l.length,t.UNSIGNED_SHORT,0)}return{canvas:e,gl:t,size:f,paint:m,upload:c}}function Kv([n,e,t,i],r,s){const a=Math.sqrt(1-n*n),l=Math.max(0,(r-.014)*a-.026*n),c=Math.min(t,l/e),d=c-Math.max(0,l-t*e)/i,u=l-e*Math.sin(c)-i*(Math.sin(c)-Math.sin(d)),h=e*(1-Math.cos(c))+i*(Math.cos(d)-Math.cos(c)),f=dn((l-.001)/.139),m=.014+a*u,x=.143-n*u-.19*h-f*f*(3-2*f)*.014*s;return[m+(m-.5)*.26*h,x+(x-.155)*.26*h]}let en;function Jv(n){var A,C;if(matchMedia("(prefers-reduced-motion:reduce)").matches)return null;const e=(A=n.closest("#portfolio"))==null?void 0:A.querySelector(".optic");let t;const i=new Float32Array(4);function r(){t=null,e==null||e.style.removeProperty("--peel-dx"),e==null||e.style.removeProperty("--peel-dy")}let s,a=!1;const l=getComputedStyle(n.querySelector(".cw-top-foil")),[c,d]=l.backgroundSize.split(" ").map(parseFloat),u=S=>{a||!S||!n.isConnected||(s=S,S.size(n.offsetWidth,100/c,100/d),n.appendChild(S.canvas))},h=(C=n.closest(".cw-collect"))==null?void 0:C.dataset.print;if(en&&en.plateId===h&&!en.gl.isContextLost())u(en);else{const S=new Image;S.src=l.backgroundImage.slice(5,-2),S.decode().then(()=>{a||(en&&!en.gl.isContextLost()?en.upload(S):en=$v(S),en&&(en.plateId=h),u(en))}).catch(()=>{})}let f=0,m=0,x=0,v=0,g=0,p=0,b=0,_=0,y=null;function R(S){if(b=0,a)return;const w=dn((S-_)*.001,.002,.034);_=S;const B=f;if(!g){const N=dn((x-f)*(1-Math.exp(-w*(y?27:31))),-w*3.6,w*3.6);f+=N,Math.abs(x-f)<.003&&(f=x),m+=(v-m)*(1-Math.exp(-w*18)),p+=(dn((f-B)/w/3.6)-p)*(1-Math.exp(-w*21))}if(g&&(g=dn(g+w/.46)),f>0&&s&&!s.gl.isContextLost()){if(i[0]=.195+.025*Math.cos(5*f)+m*.21+.06*p,i[1]=.01+f*(.133+.012*p+.016*m)+.052*g,i[2]=3.38-.13*p+.11*Math.sin(f*5)+.66*Math.sin(8*g)*Math.exp(-2*g),i[3]=.024+f*(.49-.085*m),s.paint(f,m,g,p,i),e&&t&&n.dataset.grip){const[N,H]=Kv(i,f,p),W=dn(f/.105);e.style.setProperty("--peel-dx",((N-t.x)*t.width*W).toFixed(2)+"px"),e.style.setProperty("--peel-dy",((H-t.y*4/3)*t.width*W).toFixed(2)+"px")}n.dataset.peeling="true",s.canvas.style.opacity=String(dn((1-g)*1.9))}else delete n.dataset.peeling,f===0&&r();if(n.style.setProperty("--pull",f),n.style.setProperty("--torn",f*100+"%"),y&&f===1&&!g){g=.001;const N=y;y=null,r(),N()}(g>0&&g<1||!g&&(f!==x||Math.abs(m-v)>.002||p>.003))&&(b=requestAnimationFrame(R))}function E(S,w,B){a||g||y||(B&&S>0?t=B:r(),x=dn(S)*(s&&!s.gl.isContextLost()?.705:1),v=dn(w,-.39,1),b||(_=performance.now()-12,b=requestAnimationFrame(R)))}return{pull:E,finish(S){if(!s||s.gl.isContextLost()){cancelAnimationFrame(b),r(),S();return}E(1,v,t),x=1,y=S},destroy(){a=!0,r(),cancelAnimationFrame(b),(s==null?void 0:s.canvas.parentNode)===n&&s.canvas.remove()}}}function qs(){return o.jsxs("span",{className:"cw-deal","aria-hidden":"true",children:[o.jsx("span",{className:"cw-sachet",children:o.jsxs("span",{className:"cw-pouch-print",children:[o.jsx("span",{className:"cw-ink-art"}),o.jsx("span",{className:"cw-package-mark",children:o.jsx("b",{children:"CoinW"})})]})}),o.jsx("span",{className:"cw-seam-edge"}),o.jsx("span",{className:"cw-fixed-seal",children:o.jsx("span",{className:"cw-top-foil"})}),o.jsx("span",{className:"cw-lift-seal",children:o.jsx("span",{className:"cw-top-foil"})}),o.jsx("span",{className:"cw-rip-tape"}),o.jsx("span",{className:"cw-rip-grip",children:o.jsx("svg",{viewBox:"0 0 24 12",children:o.jsx("path",{d:"M6 3v6m3-6v6m5-6 3 3-3 3",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.35"})})})]})}function Qv({en:n,onTear:e,stage:t,started:i}){const r=M.useRef(null),s=M.useRef(null);M.useEffect(()=>{const h=Jv(t.current);return s.current=h,()=>{h==null||h.destroy(),s.current=null}},[t]);function a(h,f,m=0,x){if(s.current){s.current.pull(f,m,x);return}const v=Math.max(0,Math.min(1,f));h.style.setProperty("--pull",v),h.style.setProperty("--torn",v*100+"%")}function l(h){if(i.current!=="sealed")return;i.current="breaking",r.current=null;const f=()=>{delete h.dataset.grip,i.current==="breaking"&&(i.current="open",h.style.setProperty("--pull","1"),h.style.setProperty("--torn","100%"),e())};s.current?s.current.finish(f):f()}function c(h){i.current!=="breaking"&&(r.current=null,delete h.dataset.grip,i.current==="sealed"&&a(h,0))}function d(h){if(i.current!=="sealed"||!h.isPrimary)return;const f=h.currentTarget,m=f.getBoundingClientRect(),x=(h.clientX-m.left)/m.width,v=(h.clientY-m.top)/m.height;if(!r.current){if(v<-.04||v>.26||x<-.08||x>.31||h.pointerType!=="mouse"&&h.type!=="pointerdown")return;r.current={x,y:v,pid:h.pointerId}}const g=r.current;if(g.pid!==h.pointerId)return;if(h.type==="pointerdown"&&h.button===0&&f.setPointerCapture(h.pointerId),v<-.34||v>.43||x<-.15){c(f);return}const p=x-g.x;f.dataset.grip="true",a(f,p/(.88-g.x),(g.y-v)*4.9,{x,y:v,width:m.width}),x>=.88&&p>.49&&l(f)}function u(h){const f=h.currentTarget;f.hasPointerCapture(h.pointerId)||(r.current&&h.clientX>=f.getBoundingClientRect().right&&d(h),c(f))}return o.jsx("button",{type:"button",className:"cw-pack cw-unpack",ref:t,"aria-label":n?"Tear the top from left to right":"从左向右撕开封口",onPointerMove:d,onPointerDown:d,onPointerEnter:h=>{h.pointerType==="mouse"&&d(h)},onPointerLeave:u,onPointerUp:h=>{r.current&&d(h),c(h.currentTarget)},onPointerCancel:h=>c(h.currentTarget),onClick:h=>{h.detail===0&&l(h.currentTarget)},children:o.jsx(qs,{})})}const xn=Math.PI/180,{sin:Ft,cos:It}=Math;function e8({alpha:n,beta:e,gamma:t}){return!Number.isFinite(e)||!Number.isFinite(t)?null:{a:Number.isFinite(n)?n*xn:null,b:e*xn,g:t*xn}}function Jr(n){const e=Math.asin(Math.min(1,Math.max(-1,n)))/xn;return Math.sign(e)*Math.tanh(Math.max(0,Math.abs(e)-.85)/18)}function t8(n,e,t=0){const i=n.a===null||e.a===null?0:e.a-n.a,r=Ft(e.g),s=-Ft(e.b)*It(e.g),a=It(e.b)*It(e.g),l=It(i)*r-Ft(i)*s,c=Ft(i)*r+It(i)*s,d=It(n.g)*l-Ft(n.g)*(It(n.b)*a-Ft(n.b)*c),u=-It(n.b)*c-Ft(n.b)*a,h=Bu(n,e),f=d+.48*h,m=It(t*xn),x=Ft(t*xn);return[.9*Jr(f*m+u*x),.82*Jr(u*m-f*x)]}function Bu(n,e){if(n.a===null||e.a===null)return 0;const t=e.a-n.a;return It(n.b)*(Ft(t)*It(e.g)+It(t)*Ft(e.b)*Ft(e.g))-Ft(n.b)*It(e.b)*Ft(e.g)}function n8({accelerationIncludingGravity:n}){if(!n||![n.x,n.y,n.z].every(Number.isFinite))return null;const e=Math.hypot(n.x,n.y,n.z);return e<3?null:{x:n.x/e,y:n.y/e,z:n.z/e}}function i8(n,e,t){const i=(Math.abs(n.y)>Math.abs(n.z)?n.y:n.z)<0?-1:1,r=(n.x-e.x)*i,s=n.z*e.y-n.y*e.z,a=It(t*xn),l=Ft(t*xn);return[.9*Jr(r*a+s*l),.82*Jr(s*a-r*l)]}const z0=n=>Math.max(-1,Math.min(1,n));function r8(n,{busy:e,paint:t}){let i=null,r=null,s=null,a=!1,l=!1,c=0,d=0,u=0,h=0,f=0,m=0,x=0,v=0,g;function p(){clearTimeout(g),i=r=null,h=f=m=x=v=c=d=u=0,n.hasAttribute("data-tilt")&&(delete n.dataset.tilt,e()||t(0,0,0))}function b(){var S;if(e())return c=d=u=NaN,!1;const C=window.orientation??((S=window.screen.orientation)==null?void 0:S.angle)??0;return s!==C&&(p(),s=C),!0}function _(){const C=z0(h+x),S=z0(f+v);Math.abs(C-c)+Math.abs(S-d)+Math.abs(m-u)<.012||(c=C,d=S,u=m,n.dataset.tilt="",t(C,S,m))}function y(C){const S=e8(C);!S||!b()||(i||(i=S),[h,f]=t8(i,S,s),m=Jr(Bu(i,S)),_())}function R(C){if(!b())return;if(!i){const w=n8(C);w&&(r||(r=w),[h,f]=i8(r,w,s))}const S=C.acceleration;if(S&&Number.isFinite(S.x)&&Number.isFinite(S.y)){const w=It(s*xn),B=Ft(s*xn),N=H=>Math.sign(H)*Math.min(.48,Math.max(0,Math.abs(H)-.42)*.14);x=N(-S.x*w+S.y*B),v=N(S.y*w+S.x*B),clearTimeout(g),(x||v)&&(g=setTimeout(()=>{x=v=0,e()||_()},130))}_()}function E(){const C=a&&!document.hidden&&n.isConnected;l!==C&&(l=C,C?(window.addEventListener("deviceorientation",y),window.addEventListener("devicemotion",R)):(window.removeEventListener("deviceorientation",y),window.removeEventListener("devicemotion",R),p()))}const A=new IntersectionObserver(C=>{a=C[C.length-1].isIntersecting,E()});return A.observe(n),document.addEventListener("visibilitychange",E),window.addEventListener("orientationchange",p),()=>{A.disconnect(),document.removeEventListener("visibilitychange",E),window.removeEventListener("orientationchange",p),window.removeEventListener("deviceorientation",y),window.removeEventListener("devicemotion",R),p()}}const s8=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,V0=()=>window.isSecureContext&&(navigator.maxTouchPoints||matchMedia("(pointer:coarse)").matches)&&!!(window.DeviceOrientationEvent||window.DeviceMotionEvent);let Ur;function a8(){if(!Ur){const n=[window.DeviceOrientationEvent,window.DeviceMotionEvent].find(e=>typeof(e==null?void 0:e.requestPermission)=="function");if(!n)return null;try{Ur=Promise.resolve(n.requestPermission()).then(e=>e==="granted",()=>!1)}catch{Ur=Promise.resolve(!1)}}return Ur}function o8(n,{prize:e,drag:t,filing:i,flying:r}){const[s,a]=M.useState(()=>Ur),[l,c]=M.useState(s8);return M.useEffect(()=>{const d=matchMedia("(prefers-reduced-motion: reduce)"),u=()=>c(d.matches);return d.addEventListener("change",u),()=>d.removeEventListener("change",u)},[]),M.useEffect(()=>{var m;if(n==null||l||!V0())return;const d=(m=e.current)==null?void 0:m.querySelector(".cw-pin-card");if(!d)return;let u=!1,h;function f(x){u||!x||(h=r8(d,{busy:()=>{var v;return t.current||i.current||((v=r.current)==null?void 0:v.playState)==="running"||d.hasAttribute("data-touching")},paint:(v,g,p)=>vi(d,v,g,p)}))}return s?s.then(f):f(!0),()=>{u=!0,h==null||h()}},[n,l,s,e,t,i,r]),()=>{if(l||s||!V0())return;const d=a8();d&&a(d)}}const l8=Object.assign({"/src/coinw/gallery/role-0.png":tv,"/src/coinw/gallery/role-1.png":nv,"/src/coinw/gallery/role-10.png":iv,"/src/coinw/gallery/role-11.png":rv,"/src/coinw/gallery/role-12.png":sv,"/src/coinw/gallery/role-13.png":av,"/src/coinw/gallery/role-14.png":ov,"/src/coinw/gallery/role-15.png":lv,"/src/coinw/gallery/role-16.png":cv,"/src/coinw/gallery/role-17.png":dv,"/src/coinw/gallery/role-18.png":uv,"/src/coinw/gallery/role-19.png":hv,"/src/coinw/gallery/role-2.png":fv,"/src/coinw/gallery/role-20.png":pv,"/src/coinw/gallery/role-21.png":mv,"/src/coinw/gallery/role-22.png":gv,"/src/coinw/gallery/role-23.png":xv,"/src/coinw/gallery/role-24.png":vv,"/src/coinw/gallery/role-25.png":_v,"/src/coinw/gallery/role-26.png":yv,"/src/coinw/gallery/role-27.png":Mv,"/src/coinw/gallery/role-28.png":bv,"/src/coinw/gallery/role-29.png":Sv,"/src/coinw/gallery/role-3.png":wv,"/src/coinw/gallery/role-30.png":Ev,"/src/coinw/gallery/role-31.png":Av,"/src/coinw/gallery/role-4.png":Cv,"/src/coinw/gallery/role-5.png":Tv,"/src/coinw/gallery/role-6.png":Rv,"/src/coinw/gallery/role-7.png":Lv,"/src/coinw/gallery/role-8.png":Pv,"/src/coinw/gallery/role-9.png":Nv}),j0=_r.map((n,e)=>l8["/src/coinw/gallery/role-"+e+".png"]),un=(n,e=0,t=1)=>Math.max(e,Math.min(n,t)),Cn=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,ks=(n,e)=>_r[n][e?1:0];function c8(){const n=_r.map((e,t)=>t);for(let e=n.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n}function d8(n){if(n.pointerType==="touch"||Cn())return;const e=n.currentTarget,t=e.getBoundingClientRect();e.dataset.direct="true",vi(e,un((n.clientX-t.left)/t.width)*2-1,un((n.clientY-t.top)/t.height)*2-1)}function G0(n){n.currentTarget.hasAttribute("data-tilt")||vi(n.currentTarget,0,0)}const W0=(n=!1)=>Array.from({length:35},(e,t)=>(t/34*100).toFixed(3)+"% "+(n?99.4-t%2*2.2:.6+t%2*2.2)+"%").join(","),u8={"--upper":"polygon("+W0()+",100% 100%,0 100%)","--lower":"polygon(0 0,100% 0,"+W0(!0).split(",").reverse().join(",")+")"},Hu=new URLSearchParams(location.search);var id;const zu=(id=Hu.get("pack"))==null?void 0:id.toLowerCase(),Cl=["a","b","c"].includes(zu),Vu=Cl?"mimo.coinw.box.proof":Hu.get("curl")==="1"?"mimo.coinw.box.curl":"mimo.coinw.box",ju=()=>{const n=c8();return{columns:Array.from({length:5},(e,t)=>n.filter((i,r)=>r%5===t)),stored:[],current:null}};function h8(){var n,e;try{const t=JSON.parse(sessionStorage.getItem(Vu));if(((n=t==null?void 0:t.columns)==null?void 0:n.length)===5&&t.columns.every(Array.isArray)){const i=[...t.columns.flat(),...t.stored];if(i.length===32&&new Set(i).size===32&&i.every(r=>Number.isInteger(r)&&_r[r]))return{...t,loose:t.loose&&((e=t.columns[t.loose.slot])==null?void 0:e[0])===t.loose.id?t.loose:null}}}catch{}return ju()}function f8(n){const e=n.columns.flatMap((r,s)=>r.map((a,l)=>({id:a,pos:s+l*5}))).sort((r,s)=>r.pos-s.pos).map(r=>r.id);if(!e.length)return ju();const t=e.length<=5?1:5,i=[...e.slice(t),...e.slice(0,t)];return{...n,columns:n.columns.map((r,s)=>i.filter((a,l)=>l%5===s))}}function p8({en:n,run:e,busy:t,empty:i,turning:r}){const s=M.useRef(null);function a(l){s.current=null,l.currentTarget.style.removeProperty("--rolling")}return o.jsxs("button",{className:"cw-shift","aria-disabled":t||r,onClick:e,onPointerDown:l=>{r||(s.current=l.clientX,l.currentTarget.setPointerCapture(l.pointerId))},onPointerMove:l=>{s.current!=null&&l.currentTarget.style.setProperty("--rolling",un(l.clientX-s.current,-54,54)+"px")},onPointerUp:a,onPointerCancel:a,onLostPointerCapture:a,disabled:t,"aria-label":i?n?"Repack the box":"重新装盒":n?"Next row":"换一排",children:[o.jsx("span",{className:"cw-engraved",children:i?n?"Reset":"重装":n?"Next":"换排"}),o.jsx("span",{"aria-hidden":"true",className:"cw-knurl",children:o.jsx("i",{})})]})}function m8({en:n,sample:e=null}){const[t,i]=M.useState(h8),[r,s]=M.useState(Cl?zu:"a");function a(z){const Z=new URL(location.href);Z.searchParams.set("pack",z),history.replaceState(history.state,"",Z),s(z)}const[l,c]=M.useState(null),d=!!l,{stored:u,current:h}=t,f=(l||t).columns,[m,x]=M.useState(()=>Number.isInteger(e)&&_r[e]?e:null),[v,g]=M.useState(!1),p=m==null?t.loose:null,b=p||(m!=null?{id:m,slot:-1}:null),[_,y]=M.useState(null),R=_||b,E=M.useRef(),A=M.useRef("idle"),C=M.useRef(),S=M.useRef(),w=M.useRef(),B=M.useRef(),N=M.useRef(),H=M.useRef(),W=M.useRef(),X=M.useRef(),q=M.useRef(!!t.loose),J=M.useRef(!1),I=M.useRef(!1);M.useEffect(()=>()=>{var z,Z;clearTimeout(w.current),(z=W.current)==null||z.cancel(),(Z=S.current)==null||Z.cancel()},[]),M.useEffect(()=>{try{sessionStorage.setItem(Vu,JSON.stringify(t))}catch{}},[t]);const oe=o8(_?null:b==null?void 0:b.id,{prize:N,drag:X,filing:I,flying:W});function me(z,Z,Q){if(q.current||R||d)return;oe();const U=z.currentTarget;C.current={source:U,rect:U.querySelector(".cw-deal").getBoundingClientRect()},q.current=!0,A.current="lifting",y({id:Z,slot:Q})}function ee(){!_||A.current!=="open"||(g(!1),i(z=>({...z,loose:_})),w.current=setTimeout(()=>{var z,Z;A.current="idle",y(null),(Z=(z=N.current)==null?void 0:z.querySelector(".cw-pin-card"))==null||Z.focus({preventScroll:!0})},Cn()?0:835))}function xe(){var re;if(!_||A.current==="breaking"||A.current==="open"||A.current==="returning")return;A.current="returning";const z=E.current,Z=C.current.source,Q=Z.getBoundingClientRect(),U=z.getBoundingClientRect(),D=()=>{A.current="idle",q.current=!1,y(null),requestAnimationFrame(()=>Z.focus({preventScroll:!0}))},ae=getComputedStyle(z).transform;if((re=S.current)==null||re.cancel(),Cn())return D();const F=z.getBoundingClientRect(),T="translate("+(Q.left+Q.width/2-F.left-F.width/2)+"px,"+(Q.top+Q.height/2-F.top-F.height/2)+"px) scale("+Q.width/F.width+")";S.current=z.animate([{transform:ae},{transform:T}],{duration:U.width<Q.width+4?90:350,easing:"cubic-bezier(.28,.04,.18,1)",fill:"both"}),S.current.onfinish=D}M.useLayoutEffect(()=>{var _e;if(!_||!E.current)return;const z=E.current,Z=N.current,Q=Z.getBoundingClientRect(),U=C.current.rect,D=((_e=document.querySelector(".mast"))==null?void 0:_e.offsetHeight)||0,ae=(D+innerHeight)/2,F=H.current.getBoundingClientRect().bottom,T=Math.max(D+Q.height/2+10,Math.min(ae-Q.height*.09,Q.top+Q.height/2+D-B.current.getBoundingClientRect().top,Q.top+Q.height/2+innerHeight-F-12)),re=B.current.querySelector(".cw-lid").getBoundingClientRect().top,he=matchMedia("(max-width:775px)").matches&&F-re<=innerHeight-D,ue=he?0:un(ae-T,0,Q.height*.34);Z.style.setProperty("--pouch-y",ue+"px");const de=z.getBoundingClientRect(),Ce=he?(re+F)/2-ae:de.top+de.height/2-ae,Le=U.left+U.width/2-de.left-de.width/2,Ie=U.top+U.height/2-de.top-de.height/2,We="translate("+Le+"px,"+Ie+"px) scale("+U.width/de.width+")",Ee=()=>{A.current==="lifting"&&(A.current="sealed",z.dataset.ready="true",z.focus({preventScroll:!0}))};if(Math.abs(Ce)>2&&window.scrollBy({top:Ce,behavior:Cn()?"instant":"smooth"}),Cn()){Ee();return}const K=z.animate([{transform:We},{transform:"translate("+Le*.26+"px,"+(Ie*.26-de.height*.06)+"px) rotate("+un(Le*.008,-3.5,3.5)+"deg) scale(.96)",offset:.53},{transform:"translate(0,0) rotate(0) scale(1)"}],{duration:510,easing:"cubic-bezier(.23,.72,.19,1)"});return S.current=K,K.onfinish=Ee,()=>K.cancel()},[_]);function Ae(z,Z,Q){var ae;const U=N.current;if((ae=W.current)==null||ae.cancel(),!U||Cn()){Q==null||Q();return}const D=U.animate(z,{duration:Z,easing:"cubic-bezier(.2,.78,.18,1)",fill:"forwards"});W.current=D,D.onfinish=()=>{D.cancel(),W.current=null,Q==null||Q()}}M.useLayoutEffect(()=>{p&&(H.current.scrollLeft=0)},[p]),M.useEffect(()=>{var F,T,re;if(!b||!N.current||b===_)return;const z=H.current,Z=p?B.current.querySelectorAll(".cw-stack")[p.slot]:z.querySelector('[data-id="'+m+'"]')||B.current.querySelectorAll(".cw-stack")[2],Q=N.current.getBoundingClientRect(),U=((F=document.querySelector(".mast"))==null?void 0:F.offsetHeight)||0,D=()=>{if(!N.current||!z.isConnected||X.current||I.current)return;const he=B.current.getBoundingClientRect();if(he.top>=innerHeight||he.bottom<=0)return;const ue=z.getBoundingClientRect().bottom,de=N.current.offsetParent.getBoundingClientRect().top+N.current.offsetTop,Ce=ue>innerHeight-10?ue-innerHeight+14:Math.min(0,de-U-12);Math.abs(Ce)>1&&window.scrollBy({top:Ce,behavior:Cn()?"instant":"smooth"})},ae=requestAnimationFrame(()=>requestAnimationFrame(D));if(Z&&!p){const he=Z.getBoundingClientRect(),ue=he.left+he.width/2-Q.left-Q.width/2,de=he.top+he.height/2-Q.top-Q.height/2,Ce="translate("+ue+"px,"+de+"px) scale("+Math.min(he.width/Q.width,.88)+")";Ae([{transform:Ce,opacity:.54},{transform:"translateY(-3%) scale(1.025)",opacity:1,offset:.77},{transform:"none"}],460)}return e===null&&(B.current.matches(":focus-within")||(T=document.activeElement)!=null&&T.matches(":focus-visible"))&&((re=N.current.querySelector("button"))==null||re.focus({preventScroll:!0})),()=>cancelAnimationFrame(ae)},[p,m]);function j(){var z;p||I.current||((z=W.current)==null||z.cancel(),x(null),g(!1))}function V(){if(!b||_||I.current)return;I.current=!0;const z=N.current,Z=H.current,Q=p?Z.querySelector(".cw-inlet"):Z.querySelector('[data-id="'+b.id+'"]'),U=getComputedStyle(z).transform;z.style.removeProperty("transform");const D=z.getBoundingClientRect(),ae=(Q||Z).getBoundingClientRect(),F=ae.left+ae.width/2-D.left-D.width/2,T=ae.top+ae.height/2-D.top-D.height/2,re="translate("+F+"px,"+T+"px) scale("+Math.min(.6,ae.width/D.width,ae.height/D.height)+")";Ae([{transform:U},{transform:re,opacity:1}],310,()=>{if(p){const{slot:he,id:ue}=p;i(de=>{var Ce;return((Ce=de.loose)==null?void 0:Ce.id)===ue?{...de,loose:null,current:ue,stored:[ue,...de.stored],columns:de.columns.map((Le,Ie)=>Ie===he?Le.slice(1):Le)}:de}),q.current=!1}x(null),g(!1),I.current=!1,delete Z.dataset.over,requestAnimationFrame(()=>{var he;return(he=Z.querySelector('[data-id="'+b.id+'"]'))==null?void 0:he.focus({preventScroll:!0})})})}function k(z,Z,Q,U,D){var F;(F=W.current)==null||F.cancel(),J.current=D;const ae=N.current.getBoundingClientRect();X.current={id:U,x:Z,y:Q,w:ae.width,h:ae.height,touch:D,cx:ae.left+ae.width/2,cy:ae.top+ae.height/2},z.dataset.direct="true",vi(z,0,0)}function P(z){z.pointerType==="touch"||_||z.button!==0||!z.isPrimary||I.current||(k(z.currentTarget,z.clientX,z.clientY,z.pointerId,!1),z.currentTarget.setPointerCapture(z.pointerId))}function ie(z){if(z.pointerType==="touch")return;const Z=X.current;if(!Z){I.current||d8(z);return}Z.id===z.pointerId&&ve(z.currentTarget,z.clientX,z.clientY)}function ve(z,Z,Q){const U=X.current,D=Z-U.x,ae=Q-U.y;if(!U.actual&&Math.hypot(D,ae)<5)return;if(U.actual||(U.tilt=!U.touch&&(Math.abs(D)>.8*Math.abs(ae)||ae<0)),U.actual=!0,U.tilt&&ae>U.h*.29&&Math.abs(D)<ae&&(U.tilt=!1),U.tilt){J.current=!0,vi(z,un(D/(U.w*.4),-1,1),un(ae/(U.h*.32),-1,1));return}vi(z,0,0),J.current=!0;const F=N.current,T=H.current,re=T.getBoundingClientRect(),he=un(ae/Math.max(65,re.top-U.y));let ue=Cn()?1:1-.46*he,de=D+(U.touch?(1-ue)*(U.x-U.cx):0),Ce=ae+(U.touch?(1-ue)*(U.y-U.cy):0);const Le=U.cy+Ce+U.h*ue/2,Ie=Z>=re.left&&Z<=re.right,We=U.touch&&ae>=Math.max(40,U.h*.22)&&Le>=re.top+6;if(U.over=Ie&&ae>=(U.touch?Math.max(36,U.h*.15):0)&&Q<=re.bottom+(U.touch?20:8)&&(Q>=re.top-(U.touch?12:8)||We),U.touch&&p){const Ee=T.querySelector(".cw-inlet").getBoundingClientRect(),K=un((Le-re.top+U.h*.15)/(U.h*.31)),_e=Math.min(K,un((ae/U.h-.1)/.24)),Me=_e*_e*(3-2*_e);ue+=(Math.min(Ee.width/U.w,Ee.height/U.h)-ue)*Me,de+=(Ee.left+Ee.width/2-U.cx-de)*Me,Ce+=(Ee.top+Ee.height/2-U.cy-Ce)*Me;const be=Math.min(re.bottom,innerHeight)-U.h*ue/2-4;Ce=Math.min(Ce,be-U.cy)}F.dataset.drag="true",T.dataset.over=U.over?"true":"false",F.style.transform="translate3d("+de+"px,"+Ce+"px,0) scale("+ue+")"}function G(z,Z=!1){const Q=X.current;!Q||Q.touch||Q.id!==z.pointerId||(Z||ie(z),z.currentTarget.hasPointerCapture(Q.id)&&z.currentTarget.releasePointerCapture(Q.id),te(z.currentTarget,Z))}function te(z,Z){const Q=X.current;X.current=null;const U=N.current;if(delete U.dataset.drag,delete z.dataset.direct,!Q.actual)return;if(Q.tilt){vi(z,0,0);return}if(Q.over&&!Z){V();return}delete H.current.dataset.over;const D=U.style.transform;U.style.removeProperty("transform"),Ae([{transform:D},{transform:"none"}],330)}M.useLayoutEffect(()=>{if(!b||_)return;const z=B.current,Z=N.current.querySelector(".cw-pin-card");let Q=null;function U(ue){var Ce;if(!Q)return;clearTimeout(Q.timer);const de=Q.held;Q=null,delete Z.dataset.touching,delete z.dataset.holding,(ue||de)&&(J.current=!0),de&&((Ce=X.current)!=null&&Ce.touch)&&te(Z,ue)}function D(){U(!0)}function ae(ue){if(ue.touches.length!==1||Q||I.current||X.current){D();return}const de=ue.touches[0];J.current=!1,Z.dataset.touching="";const Ce={x:de.clientX,y:de.clientY,id:de.identifier,scroll:scrollY,held:!1};Q=Ce,Ce.timer=setTimeout(()=>{if(Q!==Ce||!Z.isConnected||I.current||Math.abs(scrollY-Ce.scroll)>6){D();return}k(Z,Ce.x,Ce.y,Ce.id,!0),Ce.held=!0,z.dataset.holding=""},350)}function F(ue){if(!Q)return;const de=ue.touches[0];if(ue.touches.length!==1||de.identifier!==Q.id){D();return}if(!Q.held){Math.hypot(de.clientX-Q.x,de.clientY-Q.y)>9&&D();return}if(!ue.cancelable){D();return}ue.preventDefault(),ve(Z,de.clientX,de.clientY)}function T(ue){if(!Q)return;const de=ue.changedTouches[0];if(!de||de.identifier!==Q.id){D();return}Q.held&&(ue.cancelable&&ue.preventDefault(),ve(Z,de.clientX,de.clientY)),U(!1)}function re(ue){Q&&ue.preventDefault()}function he(ue){ue.touches.length>1&&D()}return Z.addEventListener("touchstart",ae,{passive:!0}),Z.addEventListener("touchmove",F,{passive:!1}),Z.addEventListener("touchend",T,{passive:!1}),Z.addEventListener("touchcancel",D),Z.addEventListener("contextmenu",re),document.addEventListener("touchstart",he,{passive:!0}),document.addEventListener("visibilitychange",D),window.addEventListener("blur",D),()=>{var ue;Q&&(clearTimeout(Q.timer),delete z.dataset.holding,delete Z.dataset.touching),(ue=X.current)!=null&&ue.touch&&(X.current=null),Z.removeEventListener("touchstart",ae),Z.removeEventListener("touchmove",F),Z.removeEventListener("touchend",T),Z.removeEventListener("touchcancel",D),Z.removeEventListener("contextmenu",re),document.removeEventListener("touchstart",he),document.removeEventListener("visibilitychange",D),window.removeEventListener("blur",D)}},[p,m,_]);function Y(){if(d||b||q.current)return;const z=f8(t);Cn()?i(z):c(z)}M.useLayoutEffect(()=>{if(!l)return;let z=!1;const Z=B.current.querySelector(".cw-chest").getAnimations({subtree:!0}).filter(Q=>{var U;return(U=Q.animationName)==null?void 0:U.startsWith("cw-feed-")});return Promise.allSettled(Z.map(Q=>Q.finished)).then(()=>{z||(i(l),c(null))}),()=>{z=!0}},[l]);function ne(z){if(!(p||I.current||q.current||d)){if(m===z){j();return}oe(),g(!1),x(z)}}const L=p?n?"Tap to flip · Drag down":"轻点翻面 · 下拖收藏":m!=null?n?"Tap to flip":"轻点翻面 · 点空白收起":"";return o.jsxs("section",{className:"cw-collect cw-tactile","data-print":r,ref:B,style:u8,"data-loose":!!p,"data-reading":!!R,"data-picking":!!_,"aria-label":n?"Trader DNA card box":"Trader DNA 卡包盒",onKeyDown:z=>{z.key==="Escape"&&R&&(z.stopPropagation(),_?xe():v?g(!1):j())},children:[o.jsxs("div",{className:"cw-lid",children:[o.jsx("h2",{children:"Trader DNA"}),Cl&&o.jsx("div",{className:"cw-proofs",role:"group","aria-label":n?"Wrapper designs":"卡包外观对比",children:[["a","珠白铝箔","Pearl"],["b","黑箔问号","Mystery"],["c","夜行列车","Night Line"]].map(([z,Z,Q])=>{const U=z.toUpperCase()+" · "+(n?Q:Z);return o.jsx("button",{type:"button",title:U,"aria-label":U,"aria-pressed":z===r,disabled:!!R||d,onClick:()=>a(z),children:z.toUpperCase()},z)})})]}),o.jsxs("div",{className:"cw-chest","data-busy":d,children:[o.jsx("div",{className:"cw-rim","aria-hidden":"true"}),o.jsx("div",{className:"cw-hand",children:f.map((z,Z)=>o.jsxs("div",{className:"cw-stack",style:{"--art-x":Z*25+"%","--lane-delay":(4-Z)*39+"ms","--inset-x":(2-Z)*.74+"%"},"data-taken":(R==null?void 0:R.slot)===Z,"data-feed":d?t.columns[Z].length>1?"forward":"rise":void 0,children:[z.slice(1).map((Q,U)=>o.jsx("span",{"aria-hidden":"true",className:"cw-reserve",style:{"--n":U+1,"--delta":2-Z,"--queue-start":5.45*Math.max(-1,U+2-t.columns[Z].length)+"%"},children:U===0&&(R==null?void 0:R.slot)===Z&&o.jsx(qs,{})},Q)),d&&t.columns[Z].length>0&&o.jsx("span",{className:"cw-pack cw-depart","aria-hidden":"true",children:o.jsx(qs,{})}),z.length>0&&o.jsx("button",{type:"button",className:"cw-pack",disabled:d||!!R,"aria-label":n?"Choose pack "+(Z+1):"选取第 "+(Z+1)+" 包",onClick:Q=>me(Q,z[0],Z),children:o.jsx(qs,{})},z[0])]},Z))}),o.jsxs("div",{className:"cw-spine",children:[o.jsx("strong",{children:"CoinW"}),o.jsx("small",{"aria-live":"polite",children:b?ks(b.id,n):h==null?"GARY  /  SERIES 01":"GARY   /   "+ks(h,n)}),o.jsx("span",{className:"cw-hint",children:p?o.jsxs(o.Fragment,{children:[o.jsx("span",{className:"cw-mouse-hint",children:L}),o.jsx("span",{className:"cw-touch-hint",children:n?"Tap to flip · Hold to drag":"轻点翻面 · 长按下拖收藏"}),o.jsx("span",{className:"cw-held-hint",children:n?"Drag to the slot":"拖至卡槽收藏"})]}):L}),o.jsx(p8,{run:Y,en:n,busy:!!R,turning:d,empty:u.length===32})]}),R&&o.jsxs("div",{className:"cw-display","data-panel":R.slot,style:{"--art-x":R.slot*25+"%"},"data-opening":!!(_&&p),children:[p?o.jsx("div",{className:"cw-scrim"}):o.jsx("button",{type:"button",className:"cw-scrim","aria-label":_?n?"Put back pack":"放回卡包":n?"Close card":"收起卡片",onClick:_?xe:j}),o.jsxs("div",{className:"cw-prize",ref:N,children:[_&&o.jsx(Qv,{en:n,onTear:ee,stage:E,started:A}),b&&o.jsxs(o.Fragment,{children:[(p||m===e)&&o.jsx(jv,{id:b.id}),o.jsx("button",{className:"cw-pin-card",disabled:!!_,"aria-label":Al(b.id,n)+" · "+(n?"Flip ":"翻面 ")+ks(b.id,n)+(p?n?", down arrow to file":"，下方向键收入卡槽":""),"aria-pressed":v,onPointerDown:P,onPointerMove:ie,onPointerLeave:G0,onPointerUp:z=>G(z),onPointerCancel:z=>G(z,!0),onLostPointerCapture:z=>G(z,!0),onKeyDown:z=>{z.key==="ArrowDown"&&(z.preventDefault(),V())},onClick:z=>{!I.current&&(!z.detail||!J.current)&&(oe(),delete z.currentTarget.dataset.direct,G0(z),g(Z=>!Z))},children:o.jsx("span",{className:"cw-incline",children:o.jsx(H0,{id:b.id,src:j0[b.id],en:n,back:v})})})]})]})]},R.id)]}),o.jsxs("div",{className:"cw-drawer",role:"group","aria-label":n?"Card slot":"卡槽",ref:H,"data-empty":!u.length,children:[p&&o.jsx("span",{className:"cw-inlet","aria-hidden":"true"}),u.map(z=>o.jsx("button",{"data-id":z,className:"cw-file","aria-label":(n?"Review ":"取出 ")+ks(z,n),disabled:d||!!p||!!_,"data-selected":m===z,onClick:()=>ne(z),children:o.jsx(H0,{mini:!0,id:z,src:j0[z],en:n})},z))]})]})}const g8="/mimo_portfolio/assets/ticket-LzPP7rdj.png",x8="/mimo_portfolio/assets/c2c-beat-kukcptFu.mp4",Z0="/mimo_portfolio/assets/c2c-light-ewc6hrkV.mp4",v8="/mimo_portfolio/assets/c2c-mobile-DGSoWbCO.mp4",_8="/mimo_portfolio/assets/c2c-offer-MCkDfsaj.png",y8="/mimo_portfolio/assets/c2c-offer-CCZJ5aZN.webp",M8="/mimo_portfolio/assets/leather-Jtf-tYzg.webp",b8="/mimo_portfolio/assets/bank-iris-CCAxT_bk.webp",S8="/mimo_portfolio/assets/bank-pearl-5prQyLNr.webp",w8="/mimo_portfolio/assets/bank-obsidian-BsOtuVsG.webp",da=()=>Qr!=="fast"||matchMedia("(max-width:740px)").matches,E8={"--leather":"url("+M8+")","--iris":"url("+b8+")","--pearl":"url("+S8+")","--obsidian":"url("+w8+")"};function A8({en:n}){const e=M.useRef();return M.useEffect(()=>{var m;const t=e.current,i=matchMedia("(prefers-reduced-motion:reduce)"),r=da();let s=!1,a=!1;const l=()=>s&&!i.matches&&!document.hidden,c=sh(t,t.parentElement,l,null,r?.55:0,Z0);function d(){t.preload="auto",Il(t),!t.hasAttribute("src")&&(t.muted=!0,t.src=Fl(r?Qr==="slow"?Z0:v8:x8))}function u(){const x=(a||s)&&!document.hidden&&!i.matches;x&&d(),l()?c.sync():(t.pause(),x||(t.preload="none",Nl(t,!0)))}const h=(m=navigator.connection)!=null&&m.saveData?null:new IntersectionObserver(([x])=>{a=x.isIntersecting,u()},{rootMargin:"260px 0px"});h==null||h.observe(t);const f=new IntersectionObserver(([x])=>{s=x.isIntersecting&&x.intersectionRatio>=.3,u()},{threshold:[0,.3]});return f.observe(t),i.addEventListener("change",u),document.addEventListener("visibilitychange",u),()=>{h==null||h.disconnect(),f.disconnect(),i.removeEventListener("change",u),c.destroy(),document.removeEventListener("visibilitychange",u),t.pause(),t.src.startsWith("blob:")&&URL.revokeObjectURL(t.src),t.removeAttribute("src"),t.load()}},[]),o.jsxs("section",{className:"cw-film","aria-label":n?"C2C order walkthrough":"C2C 交易流程演示",children:[o.jsx("video",{ref:e,poster:da()?y8:_8,muted:!0,loop:!0,playsInline:!0,preload:"none"}),o.jsx(ah,{en:n})]})}function C8({en:n}){const e=M.useRef(null),[t,i]=M.useState(()=>({}));return M.useEffect(()=>{if(!t)return;const r=new IntersectionObserver(s=>{for(const a of s){if(!a.isIntersecting)continue;r.unobserve(a.target);const l=a.target.matches(".cw-questions")?"cw-follow":a.target.classList[0];i(c=>({...c,[l]:!0}))}},{rootMargin:"260px 0px"});for(const s of e.current.querySelectorAll(".cw-wallet,.cw-follow,.cw-questions,.cw-collect,.cw-community"))r.observe(s);return()=>r.disconnect()},[]),o.jsxs("div",{className:"cw-story",ref:e,lang:n?"en":"zh-CN",style:da()?E8:void 0,"data-phone":da()?"":void 0,"data-wait-wallet":t&&!t["cw-wallet"]?"":void 0,"data-wait-pack":t&&!t["cw-collect"]?"":void 0,children:[o.jsxs("header",{className:"case-intro cw-identity",children:[o.jsx("h1",{tabIndex:-1,"aria-label":"CoinW",children:o.jsxs("span",{className:"cw-lockup",children:[o.jsx("img",{src:Ai,alt:""}),"CoinW"]})}),o.jsxs("div",{className:"cw-details",children:[o.jsx("h2",{children:n?"Digital asset exchange":"数字资产交易所"}),o.jsxs("p",{children:[Ll.coinw[+n]," · ",n?"Web & App":"Web 与 App"]}),o.jsx("p",{children:n?"P2P · Copy trading · Community · Campaigns":"场外交易 / 跟单 / 社区 / 活动设计"})]})]}),o.jsx(R1,{en:n}),o.jsx(A8,{en:n}),o.jsx(a1,{en:n}),o.jsx(o1,{en:n}),o.jsx(w1,{en:n}),o.jsx(V1,{en:n}),o.jsx(ep,{en:n,ready:!t||!!t["cw-follow"]}),o.jsx(m8,{en:n}),o.jsx(ev,{en:n,ready:!t||!!t["cw-community"]}),o.jsx("figure",{className:"cw-ticket",children:o.jsx("img",{src:g8,alt:n?"CoinW keepsake ticket with an embossed Gary":"压有 Gary 浮雕的 CoinW 纪念票根",loading:"lazy"})})]})}const T8=`#version 300 es
out vec2 pos;
void main(){
 vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 pos=vec2(p.x,1.-p.y);
 gl_Position=vec4(p*2.-1.,0.,1.);
}`,R8=`#version 300 es
precision highp float;
in vec2 pos;
out vec4 result;
uniform sampler2D art;
uniform float focus;
uniform float energy;
float bell(float z){return exp(-z*z);}
`,L8=`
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
}`,P8=`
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
}`;function N8(n,e,t){const i=n.getContext("webgl2",{alpha:!1,depth:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!i)return null;const r=i.createProgram();for(const[c,d]of[[i.VERTEX_SHADER,T8],[i.FRAGMENT_SHADER,R8+(t==="glass"?L8:P8)]]){const u=i.createShader(c);i.shaderSource(u,d),i.compileShader(u),i.attachShader(r,u),i.deleteShader(u)}if(i.linkProgram(r),!i.getProgramParameter(r,i.LINK_STATUS))return i.deleteProgram(r),null;i.useProgram(r);const s=i.createTexture();i.bindTexture(i.TEXTURE_2D,s),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e);const a=i.getUniformLocation(r,"focus"),l=i.getUniformLocation(r,"energy");return{draw(c,d){i.uniform1f(a,c),i.uniform1f(l,d),i.drawArrays(i.TRIANGLES,0,3),n.setAttribute("data-painted","")},dispose(){i.deleteTexture(s),i.deleteProgram(r)}}}const Os=[.219,.403,.586,.777],I8=n=>n*n*(3-2*n);function Gu({src:n,scene:e,stage:t=0,alt:i}){const r=M.useRef(null),s=M.useRef(null);M.useEffect(()=>{const l=r.current,c=l.querySelector("img"),d=l.querySelector("canvas"),u=matchMedia("(prefers-reduced-motion: reduce)"),h=e==="beam";let f=null,m=0,x=!1,v=!1,g=!1,p=!1,b=h?Os[0]:.26,_=b,y=b,R=0,E=0,A=0;function C(J){if(m=0,!x||document.hidden||!g||p||!f&&(!h&&u.matches||(f=N8(d,c,e),!f)))return;const I=Math.min(64,J-A);if(A=J,h){const oe=u.matches?1:Math.min(1,(J-R)/730);b=_+(y-_)*I8(oe),f.draw(b,.22+.78*Math.sin(oe*Math.PI)),oe<1&&(m=requestAnimationFrame(C))}else if(u.matches)d.removeAttribute("data-painted");else{v||(R=J,v=!0);const oe=Math.min(1,(J-R)/1850);if(oe<1)b=.28+.83*(oe*oe*(2-oe)),E=Math.min(1,oe*8);else{const me=1-Math.exp(-I/95);y>=0&&(b+=(y-b)*me),E+=((y<0?0:.8)-E)*me}if(E<.007&&oe>=1){d.removeAttribute("data-painted");return}f.draw(b,E),(oe<1||Math.abs(b-y)>5e-4||Math.abs(E-.8)>.002)&&(m=requestAnimationFrame(C))}}function S(){!m&&!p&&(m=requestAnimationFrame(C))}s.current=J=>{R=performance.now(),_=J===0&&b>.75?Os[0]:b,y=Os[J],S()},h||(y=-1);function w(J){if(u.matches||J.pointerType==="touch"||performance.now()-R<1850)return;const I=l.getBoundingClientRect();y=(J.clientX-I.left)/I.width,E<.01&&(b=y),S()}function B(){y=-1,S()}function N(){R=performance.now(),y=-1,S()}function H(){g=c.naturalWidth>0,S()}function W(J){J.preventDefault(),f=null,g=!1,d.removeAttribute("data-painted")}const X=new IntersectionObserver(([J])=>{x=J.isIntersecting,x&&S()},{rootMargin:h?"0px":"0px 0px -20% 0px"});X.observe(l),c.addEventListener("load",H),c.complete&&H();const q=[[u,"change",S],[d,"webglcontextlost",W],[d,"webglcontextrestored",H],[document,"visibilitychange",S]];return h||q.push([l,"pointermove",w],[l,"pointerleave",B],[l,"click",N]),q.forEach(([J,I,oe])=>J.addEventListener(I,oe)),()=>{p=!0,X.disconnect(),cancelAnimationFrame(m),q.forEach(([J,I,oe])=>J.removeEventListener(I,oe)),c.removeEventListener("load",H),f==null||f.dispose(),s.current=null}},[e]),M.useEffect(()=>{var l;e==="beam"&&((l=s.current)==null||l.call(s,t))},[t,e]);const a=e==="glass"?"button":"div";return o.jsxs(a,{className:"bc-light bc-"+e,ref:r,style:e==="beam"?{"--center":Os[t]*100+"%"}:void 0,type:a==="button"?"button":void 0,children:[o.jsx("img",{src:n,alt:i,draggable:"false"}),e==="beam"&&o.jsx("img",{className:"bc-fallback",src:n,alt:"",draggable:"false"}),o.jsx("canvas",{width:"1672",height:"941","aria-hidden":"true"})]})}const F8="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%23ffca59'/%3e%3cpath%20d='M12%2048V22L19%2015%2032%2028%2045%2015%2052%2022V48L42%2042V30.5L32%2040.5%2022%2030.5V42Z'/%3e%3c/svg%3e",D8="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%23ab94ff'/%3e%3cpath%20d='M12%2016H25L32%2023%2039%2016H52L38%2030H26ZM12%2048%2026%2034H38L52%2048H39L32%2041%2025%2048Z'/%3e%3c/svg%3e",U8="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%2336e5b8'/%3e%3cpath%20d='M12%2017H38L29%2026H12ZM27%2033%2037%2023V43L27%2049Z'/%3e%3ccircle%20cx='47'%20cy='22.5'%20r='6'/%3e%3c/svg%3e",yo=[{name:"Money",mark:F8},{name:"ArcadeX",mark:D8},{name:"Tandot",mark:U8}],q0=[[17682,16904,15276],[68204,62140,58942]],k8=new Intl.NumberFormat("en-US");function O8({index:n,period:e,votes:t,en:i}){const r=q0.map((s,a)=>k8.format(s[n]+ +(t[a]===n)));return o.jsxs("span",{className:"bv-score",children:[o.jsx("span",{className:"bv-read",children:r[e]}),Array.from(r[0],(s,a)=>s===","?o.jsx("span",{"aria-hidden":"true",children:","},a):o.jsx("span",{className:"bv-digit","aria-hidden":"true",style:{"--delay":a*22+"ms"},children:o.jsx("span",{style:{transform:"translateY("+-50*e+"%)"},children:q0.map((l,c)=>o.jsx("span",{children:a===r[c].length-1?o.jsxs("span",{className:"bv-tick","data-voted":t[c]===n,children:[o.jsx("span",{children:l[n]%10}),o.jsx("span",{children:(l[n]+1)%10})]}):r[c][a]},c))})},a)),o.jsx("small",{children:i?"votes":"票"})]})}function B8({en:n}){const[e,t]=M.useState(0),[i,r]=M.useState(null),[s,a]=M.useState([null,null]),l=M.useRef(null),c=M.useRef(null),d=M.useRef(null),u=(g,p)=>n?p:g,h=s[e],f=u("生态热力榜","Ecosystem Ranking");M.useLayoutEffect(()=>{d.current==="reset"?c.current.focus({preventScroll:!0}):d.current!==null&&l.current.children[d.current].querySelector(i===null?".bv-trigger":".bv-cancel").focus({preventScroll:!0}),d.current=null},[i,h]);function m(g){d.current=g??i,r(g)}function x(g){d.current=g===null?h??i:"reset",a(p=>p.map((b,_)=>_===e?g:b)),r(null)}function v(g){g!==e&&(r(null),t(g))}return o.jsx("section",{className:"bc-vote","aria-label":f,children:o.jsxs("div",{className:"bv-inner",onKeyDown:g=>{i!==null&&g.key==="Escape"&&(g.stopPropagation(),g.preventDefault(),m(null))},children:[o.jsxs("div",{className:"bv-bar",children:[o.jsx("h2",{children:f}),o.jsxs("div",{className:"bv-period","data-month":e===1,children:[[u("周榜","Weekly"),u("月榜","Monthly")].map((g,p)=>o.jsx("button",{type:"button","aria-pressed":e===p,onClick:()=>v(p),children:g},p)),o.jsx("button",{type:"button",className:"bv-switch",role:"switch","aria-checked":e===1,"aria-label":u("按月查看","Show monthly ranking"),onClick:()=>v(1-e)})]})]}),o.jsx("div",{className:"bv-list",ref:l,children:yo.map(({name:g,mark:p},b)=>{const _=i===b,y=h===b;return o.jsxs("div",{className:"bv-row","data-confirm":_,"data-done":y,children:[o.jsxs("span",{className:"bv-rank",children:["0",b+1]}),o.jsxs("span",{className:"bv-name",children:[o.jsx("img",{className:"bv-mark",src:p,alt:""}),g]}),o.jsx(O8,{index:b,period:e,votes:s,en:n}),o.jsx("button",{type:"button",className:"bv-trigger",inert:_||h!==null,"aria-label":u("投票给 "+g,"Vote for "+g),onClick:()=>m(b),children:o.jsx("span",{children:u("投票","Vote")})}),o.jsxs("div",{className:"bv-confirm",inert:!_,children:[o.jsx("button",{type:"button",className:"bv-cancel",onClick:()=>m(null),children:u("取消","Cancel")}),o.jsxs("button",{type:"button",className:"bv-submit",onClick:()=>x(b),"aria-label":u("确认投票给 "+g,"Confirm vote for "+g),children:[u("确认","Confirm"),o.jsx("span",{children:u("投票"," vote")})]})]}),o.jsxs("span",{className:"bv-done","aria-hidden":!y,children:[o.jsx(Pl,{"aria-hidden":"true",weight:"bold"}),u("已投票","Voted")]})]},g)})}),o.jsxs("div",{className:"bc-vote-controls",children:[o.jsx("span",{children:e?u("示例数据 · 每月一票","Demo · One vote per month"):u("示例数据 · 每周一票","Demo · One vote per week")}),o.jsx("button",{type:"button",className:"bv-reset",ref:c,inert:h===null,onClick:()=>x(null),children:u("重置演示","Reset demo")}),o.jsx("span",{className:"bv-read",role:"status",children:h!==null&&u("已投票给 "+yo[h].name,"Voted for "+yo[h].name)})]})]})})}const H8=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="136.031" height="26.6667" viewBox="0 0 136.031 26.6667" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,z8="/mimo_portfolio/assets/protocol-0tphkqFC.webp",V8=`<svg width="17" height="28" viewBox="0 0 17 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.24369 0.00142408L16.7378 7.21021V12.4756C15.4971 13.0489 14.3055 13.7589 13.1292 14.4588C12.9147 14.5869 12.6357 14.4332 12.7283 14.8629L16.7252 17.0638L16.9047 22.0546L8.38224 27.0554L0 22.3491V17.2231L12.5264 24.6041V19.7854L4.24229 14.9667V9.84076L12.5264 14.557V10.1495C12.5264 10.0897 12.8152 9.91759 12.5418 9.74402L4.24229 4.81866V0L4.24369 0.00142408Z" fill="#10A37F"/>
</svg>
`,_t=Math.PI,Xs=.83,X0=3.11/Math.sin(Xs),Mo=(n,e)=>{const t=Math.max(0,1-Math.abs(n)/e);return t*t*(3-2*t)},j8=`
varying vec3 vN,vPoint,vLocal;
void main(){
 vPoint=position;
 vLocal=mat3(modelMatrix)*position;
 vN=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,G8=`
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
}`,W8=`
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
}`;function Y0(n,e,t,i){const r=[],s=Math.min(i,t*.48,(n-e)*.48);for(const[a,l,c]of[[n-s,-t/2+s,-1],[n-s,t/2-s,0],[e+s,t/2-s,1],[e+s,-t/2+s,2]])for(let d=0;d<=5;d++){const u=(c+d/5)*_t/2;r.push(new Se(a+s*Math.cos(u),l+s*Math.sin(u)))}return r.push(r[0].clone()),new xa(r,112).rotateX(_t/2)}function Bs(n){const e=new Yn;return n.add(e),e}function Z8(n){const e=[],l=2*_t/n;function c(f,m,x,v,g,p){for(let b=0;b<=p;b++){const _=v+(g-v)*b/p,y=new Se(f+x*Math.cos(_),m+x*Math.sin(_));(!e.length||y.distanceToSquared(e.at(-1))>1e-12)&&e.push(y)}}function d(f,m,x){const v=x?f+m:f-m,g=Math.asin((.123+m)/v),p=l-g,b=(_,y,R)=>c(v*Math.cos(_),v*Math.sin(_),m,y,R,8);x?(b(p,l+_t/2,p+_t),c(0,0,f,p,g,64),b(g,_t+g,1.5*_t)):(b(g,-_t/2,g),c(0,0,f,g,p,64),b(p,p,l+_t/2))}n===4?(c(1.354-.105,.123+.105,.105,-_t/2,0,8),c(.96,.96,1.354-.96,0,_t/2,24),c(.123+.105,1.354-.105,.105,_t/2,_t,8)):d(1.354,.105,!1),d(.965,.082,!0);const u=.16;return new vr(new gn(e),{depth:u,bevelSegments:7,bevelThickness:.048,bevelSize:.048}).translate(0,0,-u/2)}function q8(){const n=new Kr().parse(V8),e=new vr(Kr.createShapes(n.paths[0]),{depth:.85,bevelThickness:.15,bevelSize:.12,bevelSegments:3,curveSegments:6});return e.translate(-8.452,-13.53,-.425),e.rotateX(Math.PI),e.scale(.039,.039,.039),e}function X8(n){const e=n.getContext("webgl2",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!e)return null;const t=new Jl({canvas:n,context:e,alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),i=new oa,r=new Ml(-6.95,6.95,3,-3,.1,60);r.position.z=22;const s=Bs(i);s.rotation.y=Xs,s.position.y=.22;const a=new Set,l=new Set;function c(y,R,E=0,A=1){const C=new Wt({vertexShader:j8,fragmentShader:G8,uniforms:{heat:{value:0},kind:{value:E},segments:{value:A}},transparent:E===0,depthWrite:!0,side:In});l.add(C),a.add(R);const S=new Lt(R,C);return y.add(S),S}const d=[4,3,2,1].map((y,R)=>{const E=Bs(s);E.position.z=(R-1.5)*X0,E.rotation.z=[0,_t/2+.34,_t/7,0][R];const A=y===1?Y0(1.402,.917,.256,.048):Z8(y);return{parts:Array.from({length:y},(S,w)=>{const B=Bs(E);return B.rotation.z=w*2*_t/y,c(B,A,0,y)}),angle:_t/y}}),u=Bs(s);c(u,Y0(.892,.744,.204,.046),1),c(u,new va(.78,.78,.176,96).rotateX(_t/2),1),c(u,q8(),2).position.z=.108;const h=new Jn(2,2,{samples:Math.min(4,t.capabilities.maxSamples)}),f=new oa,m=new Ml(-1,1,1,-1,0,1),x={frame:{value:h.texture},extent:{value:6},angle:{value:.075},token:{value:0}},v=new Wt({uniforms:x,vertexShader:`varying vec2 coords;
   void main(){coords=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:W8}),g=new gr(2,2);l.add(v),a.add(g),f.add(new Lt(g,v));let p=0,b=0;function _(y){const R=Math.round(Math.min(1740,n.clientWidth*Math.min(devicePixelRatio,2)));if(R<1||!n.clientHeight)return;const E=Math.round(R*n.clientHeight/n.clientWidth);(R!==p||E!==b)&&(p=R,b=E,t.setSize(R,E,!1),h.setSize(R,E),x.extent.value=13.9*E/R,r.top=x.extent.value/2,r.bottom=-r.top,r.updateProjectionMatrix());const A=R/E<2?.145:.085;i.rotation.x=A,u.position.z=X0*(y-1.5),x.angle.value=Math.sin(A)/Math.tan(Xs),x.token.value=Math.sin(Xs)*u.position.z,d.forEach(({parts:C,angle:S},w)=>{const B=Mo(y-w,.84),N=C.length===1?0:.16*Mo(y-w,.58)*(1-Mo(y-w,.19));for(const H of C)H.material.uniforms.heat.value=B,H.position.set(N*Math.cos(S),N*Math.sin(S),0)}),t.setRenderTarget(h),t.setClearColor(0,0),t.render(i,r),t.setRenderTarget(null),t.render(f,m)}return{draw:_,dispose(){a.forEach(y=>y.dispose()),l.forEach(y=>y.dispose()),h.dispose(),t.dispose()}}}const Y8="/mimo_portfolio/assets/panes-BgPdV0gP.webp",Ys=[["应用层","Application","智能体请求一份数据，发起付款。","An agent submits a payment for a data request."],["执行层","Execution","核对钱包余额，执行转账。","The balance is checked and the transfer is executed."],["共识层","Consensus","节点核对这笔交易，确认结果一致。","Nodes check the transaction and agree on the result."],["结算层","Settlement","交易写入区块，收款方可以查到记录。","The recipient can now look up the transaction in a block."]],Xi=n=>Math.max(0,Math.min(3,n)),$8=n=>n*n*(3-2*n);function K8(n,e,t){const i=n.querySelector(".bc-transfer"),r=n.querySelector(".bc-choices"),s=Array.from(r.querySelectorAll("button")),a=matchMedia("(prefers-reduced-motion:reduce)"),l=new AbortController,c=(ee,xe,Ae)=>ee.addEventListener(xe,Ae,{signal:l.signal});let d,u=0,h=!1,f=!1,m=!1,x=0,v=a.matches?0:-.33,g=0,p=null,b=null,_=!1,y=null,R=!1,E=!1;function A(){return E&&!document.hidden&&!p&&!a.matches&&!r.querySelector(":focus-visible")}function C(){clearTimeout(y),y=null}function S(){y!==null||b||!A()||(y=setTimeout(()=>{y=null,!b&&A()&&w((g+1)%Ys.length,!0)},R?6e3:g===3?3700:2700))}function w(ee,xe=!1){C(),R=!xe,ee!==g&&(g=ee,e(ee));const Ae=Math.abs(ee-v);if(a.matches||Ae<.001)v=ee,b=null;else{const j=xe&&v>=0?Ae>1?1.35:.9:.33+.34*Ae;b={from:v,to:ee,t:0,duration:j,automatic:xe}}x=0,B()}function B(){!u&&h&&!document.hidden&&(u=requestAnimationFrame(N))}function N(ee){if(u=0,!h||document.hidden)return;const xe=b&&!p&&(!b.automatic||A());if(xe){b.t+=x?Math.min(.08,(ee-x)/1e3):0,x=ee;const{from:Ae,to:j,t:V,duration:k}=b;v=Ae+(j-Ae)*$8(Math.min(1,V/k)),V>=k&&(b=null)}if(!d&&!m&&!f){try{d=X8(i)}catch{d=null}d||(m=!0,t(!0))}d&&!f&&(d.draw(v),i.hasAttribute("data-painted")||i.setAttribute("data-painted","")),b&&xe?B():S()}function H(){C(),cancelAnimationFrame(u),u=x=0,a.matches&&(v=g,b=null),B()}function W(ee){var xe;!ee.isPrimary||ee.button!==0||(C(),(xe=ee.target.closest("button"))==null||xe.setPointerCapture(ee.pointerId),p={id:ee.pointerId,x:ee.clientX,y:ee.clientY,pos:Xi(v),w:r.getBoundingClientRect().width,at:ee.timeStamp,last:ee.clientX,speed:0},_=!1,B())}function X(ee){if((p==null?void 0:p.id)===ee.pointerId){const xe=ee.clientX-p.x;if(!_&&Math.abs(xe)>5&&Math.abs(xe)>1.25*Math.abs(ee.clientY-p.y)&&(_=!0,b=null,r.setPointerCapture(ee.pointerId),r.dataset.drag="true"),!_)return;const Ae=(ee.clientX-p.last)/Math.max(1,ee.timeStamp-p.at)/p.w*4;p.speed=p.speed*.48+Ae*.52,p.last=ee.clientX,p.at=ee.timeStamp,v=Xi(p.pos+xe/p.w*4),B()}}function q(ee){if(ee.pointerId!==(p==null?void 0:p.id))return;const xe=p;if(p=null,delete r.dataset.drag,!_){x=0,B();return}if(ee.type!=="pointerup"){w(g);return}v=Xi(xe.pos+(ee.clientX-xe.x)/xe.w*4);const Ae=ee.timeStamp-xe.at>95?0:Math.max(-.33,Math.min(.33,xe.speed*110));w(Xi(Math.round(v+Ae)))}function J(ee){if(ee.detail&&_)return;const xe=s.indexOf(ee.target.closest("button"));xe>=0&&w(xe)}function I(ee){const xe=s.indexOf(ee.target);if(xe<0)return;const Ae={ArrowRight:Xi(xe+1),ArrowLeft:Xi(xe-1),Home:0,End:3}[ee.key];Ae!==void 0&&(ee.preventDefault(),s[Ae].focus({preventScroll:!0}),w(Ae))}c(r,"pointerdown",W),c(r,"pointermove",X),c(r,"pointerup",q),c(r,"pointercancel",q),c(r,"lostpointercapture",ee=>{(ee.target===r||!r.hasPointerCapture(ee.pointerId))&&q(ee)}),c(r,"click",J),c(r,"keydown",I),c(r,"focusin",H),c(r,"focusout",H),c(document,"visibilitychange",H),c(a,"change",H),c(i,"webglcontextlost",ee=>{ee.preventDefault(),f=!0,t(!0)}),c(i,"webglcontextrestored",()=>{f=!1,t(!1),H()});const oe=new IntersectionObserver(([ee])=>{h=ee.isIntersecting,E=h&&ee.intersectionRatio>=.42,H()},{threshold:[0,.42]});oe.observe(i);const me=new ResizeObserver(B);return me.observe(i),a.matches||w(0,!0),()=>{C(),l.abort(),oe.disconnect(),me.disconnect(),cancelAnimationFrame(u),d==null||d.dispose()}}function J8({en:n}){const e=M.useRef(null),[t,i]=M.useState(0),[r,s]=M.useState(!1);return M.useEffect(()=>K8(e.current,i,s),[]),o.jsxs("section",{className:"bc-pay bc-night",ref:e,children:[o.jsxs("div",{className:"bc-pay-head",children:[o.jsx("h2",{children:n?"One payment, four layers":"一笔支付，经过四层"}),o.jsx("div",{className:"bc-caption",children:Ys.map((a,l)=>o.jsx("p",{"aria-hidden":t!==l,children:a[n?3:2]},l))})]}),o.jsxs("div",{className:"bc-stack","data-fallback":r,children:[o.jsx("canvas",{className:"bc-transfer",role:"img","aria-label":n?"A BOTChain token passing through four gates. Drag horizontally to scrub.":"一枚 BOTChain 薄币穿过四道关口，可横向拖动回看。"}),r&&o.jsx(Gu,{scene:"beam",src:Y8,alt:n?"Four payment layers":"支付的四个层级",stage:t}),o.jsx("div",{className:"bc-choices",role:"group","aria-label":n?"Payment layers":"支付路径",children:Ys.map(([a,l],c)=>o.jsx("button",{type:"button","aria-pressed":c===t,"aria-description":Ys[c][n?3:2],children:o.jsx("span",{children:n?l:a})},c))})]})]})}const Q8="/mimo_portfolio/assets/bc-agent-DN63DJhM.mp4",Wu="/mimo_portfolio/assets/bc-agent-light-CuQpk68p.mp4",e6="/mimo_portfolio/assets/agent-original-Bvw7_3Ik.webp",Lr=new se;function Yt(n,e,t,i,r,s){const a=2*Math.PI*r/4,l=Math.max(s-2*r,0),c=Math.PI/4;Lr.copy(e),Lr[i]=0,Lr.normalize();const d=.5*a/(a+l),u=1-Lr.angleTo(n)/c;return Math.sign(Lr[t])===1?u*d:l/(a+l)+d+d*(1-u)}class t6 extends mr{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const l=new se,c=new se,d=new se(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new se,v=.5/r;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(l.fromArray(u,g),c.copy(l),c.x-=Math.sign(c.x)*v,c.y-=Math.sign(c.y)*v,c.z-=Math.sign(c.z)*v,c.normalize(),u[g+0]=d.x*Math.sign(l.x)+c.x*s,u[g+1]=d.y*Math.sign(l.y)+c.y*s,u[g+2]=d.z*Math.sign(l.z)+c.z*s,h[g+0]=c.x,h[g+1]=c.y,h[g+2]=c.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[p+0]=Yt(x,c,"z","y",s,i),f[p+1]=1-Yt(x,c,"y","z",s,t);break;case 1:x.set(-1,0,0),f[p+0]=1-Yt(x,c,"z","y",s,i),f[p+1]=1-Yt(x,c,"y","z",s,t);break;case 2:x.set(0,1,0),f[p+0]=1-Yt(x,c,"x","z",s,e),f[p+1]=Yt(x,c,"z","x",s,i);break;case 3:x.set(0,-1,0),f[p+0]=1-Yt(x,c,"x","z",s,e),f[p+1]=1-Yt(x,c,"z","x",s,i);break;case 4:x.set(0,0,1),f[p+0]=1-Yt(x,c,"x","y",s,e),f[p+1]=1-Yt(x,c,"y","x",s,t);break;case 5:x.set(0,0,-1),f[p+0]=Yt(x,c,"x","y",s,e),f[p+1]=1-Yt(x,c,"y","x",s,t);break}}}const n6=`
 varying vec3 vN,vP,vWorld;
 void main(){
   vN=normalMatrix*normal;
   vP=position;
   vWorld=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,i6=`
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
 }`,$i=Math.PI,En=n=>{const e=new Yn;return n.add(e),e};function $0(n,e,t){return new vr(n,{depth:e-2*t,bevelThickness:t,bevelSize:t,bevelSegments:6,curveSegments:22}).translate(0,0,t-e/2)}function r6(n,e){const t=n.map(([r,s])=>new Se(r,s)),i=new gn;for(let r=0;r<t.length;r++){const s=t[r],a=t.at(r-1),l=t[(r+1)%t.length],c=Math.min(e,s.distanceTo(a)*.42,s.distanceTo(l)*.42),d=a.clone().sub(s).setLength(c).add(s),u=l.clone().sub(s).setLength(c).add(s);r===0?i.moveTo(d.x,d.y):i.lineTo(d.x,d.y),i.quadraticCurveTo(s.x,s.y,u.x,u.y)}return i.closePath(),i}function s6(n,e){const t=En(n),i=En(t),r=En(i),s=En(t),a={value:0},l={value:0},c={value:0},d=[],u=[0,1,2,3,4].map(_=>new Wt({vertexShader:n6,fragmentShader:i6,uniforms:{finish:{value:_},lit:a,value:l,power:c}}));function h(_,y,R,E=0,A=0,C=0){const S=new Lt(y,u[R]);return S.position.set(E,A,C),_.add(S),S}function f(_,y,R,E,A,C,S,w,B){return h(_,new t6(y,R,E,3,A),C,S,w,B)}function m(_,y,R,E=0,A=.32,C=.042,S=.1){return h(_,$0(r6(y,S),A,C),R,0,0,E)}function x(_=0,y=0,R=0){const E=En(r);return d.push({g:E,dir:new se(_,y,R)}),E}const v=En(s),g=En(s),p=En(s);f(v,2.14,.145,1.52,.072,2,0,-.146,0),f(v,2.02,.07,1.42,.035,4,0,-.23,0),f(p,1.96,.084,1.34,.042,3,0,-.04,0),f(g,2.14,.14,1.52,.069,2,0,.048,0),f(g,2.03,.042,1.42,.021,4,0,.122,0),f(g,1.53,.052,.54,.025,2,0,.14,0),f(g,1.34,.03,.32,.014,4,0,.17,0),f(g,1.11,.014,.07,.007,3,0,.188,0);for(let _=-3;_<=3;_++)f(p,.114,.074,.42,.017,1,_*.213,-.015,.16);if(s.rotation.y=-.42,s.position.y=-.99,e===0){const _=[[.248,.966],[-.652,-.115],[-.097,-.115],[-.254,-.97],[.665,.133],[.091,.133]];m(x(0,0,-.46),_,1,-.158,.156,.042,.09),m(x(0,0,.46),_,0,.077,.3,.046,.1)}else if(e===1){const _=new gn;_.moveTo(0,.926),_.bezierCurveTo(.2,.79,.55,.7,.77,.65),_.lineTo(.77,.12),_.bezierCurveTo(.77,-.42,.51,-.715,0,-.957),_.bezierCurveTo(-.51,-.715,-.77,-.42,-.77,.12),_.lineTo(-.77,.65),_.bezierCurveTo(-.55,.7,-.2,.79,0,.926),h(x(0,0,-.32),$0(_,.33,.058),0),m(x(0,0,.56),[[-.49,0],[-.366,.135],[-.132,-.084],[.376,.381],[.51,.247],[-.135,-.37]],1,.255,.14,.024,.058)}else if(e===2)for(let _=0;_<3;_++){const y=.78+.51*_,R=x((_-1)*.3,_*.2,0);f(R,.421,y,.6,.086,_===2?0:1,(_-1)*.55,(y-1.5)*.5,0)}else if(e===3)for(const _ of[-1,1]){const y=x(_*.36,_*.36,0),R=En(y);R.position.set(.323*_,.323*_,0),R.rotation.z=$i/4,R.rotation.x=_*.54;const E=new Iu,A=Array.from({length:64},(C,S)=>{const w=S*$i/32;return new se(.335*Math.cos(w)+.245*Math.tanh(12*Math.cos(w)),.35*Math.sin(w),0)});A.forEach((C,S)=>E.add(new Ru(C,A[(S+1)%64]))),h(R,new ya(E,88,.113,16,!0),_===1?0:1)}else if(e===4){const _=[[0,-.2],[.7,-.2],[.74,-.19],[.78,-.15],[.79,-.11],[.79,.11],[.78,.15],[.74,.19],[.7,.2],[0,.2]];for(let y=-1;y<=1;y++){const R=x(0,y*.34,0);h(R,new xa(_.map(E=>new Se(...E)),80),y===0?1:0,0,y*.525,0)}}else if(e===5){for(const _ of[-1,1]){const y=x(_*.41,0,0);m(y,[[.53,.558],[.968,.083],[.968,-.066],[.53,-.542],[.365,-.39],[.708,0],[.365,.39]],1,0,.32,.035).rotation.y=_===1?0:$i}f(x(0,.38,0),.209,1.77,.37,.078,0,0,0,0).rotation.z=-.25}else{const _=x(0,.2,-.48);f(_,1.65,1.12,.24,.116,2,-.05,-.148,-.25),f(_,1.43,.95,.13,.065,1,-.08,.23,-.1).rotation.z=.175,f(_,1.48,.99,.122,.054,0,.035,.07,.047).rotation.z=-.065,f(x(0,0,.22),1.75,1.14,.29,.142,0,0,-.212,.234);const y=x(.17,0,.51);f(y,.66,.436,.184,.09,1,.596,-.197,.415),h(y,new va(.078,.078,.036,32).rotateX($i/2),4,.49,-.197,.52)}const b=new Lt(new gr(4.6,2.6),new Wt({uniforms:{lit:a,value:l,power:c},transparent:!0,depthWrite:!1,blending:Fo,vertexShader:`varying vec2 p;
    void main(){
      p=uv*2.-1.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 p;uniform float lit,value,power;
    void main(){
      float d=dot(p,p);
      float falloff=exp(-5.*d)+.61*exp(-7.*p.x*p.x-37.*p.y*p.y);
      vec3 light=mix(vec3(.14,.19,.2),vec3(.003,.80,.56),lit);
      gl_FragColor=vec4(light*falloff*value*(.38+.23*lit*power),1.);
    }`}));return b.rotation.x=-$i/2,b.position.y=-1.264,t.add(b),{root:t,body:i,parts:d,lit:a,value:l,power:c,lid:g,bus:p,materials:u,glow:b}}function a6(n,e){const t={antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:!0},i=n.getContext("webgl2",t);if(!i)return null;const r=new Jl({...t,canvas:n,context:i}),s=new oa,a=new jt(25,2,.1,90);a.position.z=10;const l=Array.from({length:e},(m,x)=>s6(s,x));let c=0,d=0;function u(m,x,v){m===c&&x===d||(c=m,d=x,r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),r.setSize(m,x,!1),a.aspect=m/x,a.fov=360/$i*Math.atan(v/a.aspect/20),a.updateProjectionMatrix())}function h(m,{d:x,scale:v,x:g,y:p,focus:b,brightness:_,hover:y,tilt:R,open:E}){const A=l[m],{root:C,body:S,parts:w,lit:B,value:N,power:H,lid:W,bus:X}=A;if(C.visible=_>0,!!C.visible){C.position.set(g/v,p/v,10-10/v),C.rotation.x=.315,S.rotation.y=-.37-.15*x+R*.32-.32*E,S.rotation.x=-.15+.07*E,S.position.y=.255+.4*E+.09*y,B.value=Math.min(1,.04+.96*b+.23*y),N.value=_,H.value=1-E;for(const{g:q,dir:J}of w)q.position.copy(J).multiplyScalar(E);W.position.y=.2*E,X.position.y=.065*E}}function f(){for(const{root:m,materials:x,glow:v}of l)m.traverse(g=>{var p;return(p=g.geometry)==null?void 0:p.dispose()}),x.forEach(g=>g.dispose()),v.material.dispose();s.clear(),r.dispose()}return{resize:u,place:h,render:()=>r.render(s,a),dispose:f}}const bi=[["机器支付","Machine payments","AgentPay · x402","M14 2 4 14h7l-1 8 10-12h-7Z"],["链上身份","On-chain identity","Agent Identity","M12 2Q7 5 4 5v6q0 7 8 11 8-4 8-11V5Q17 5 12 2ZM8 11l3 3 5-5"],["行情读取","Market data","MCP Service","M4 20v-7h3v7ZM10 20V8h3v12ZM16 20V3h3v17Z"],["流程复用","Reusable workflows","Skill Hub","M9 7l3-3a5 5 0 1 1 7 7l-3 3m-1 3-3 3a5 5 0 0 1-7-7l3-3m0 6 8-8"],["链上数据","On-chain data","MCP Service","M4 6a8 3 0 1 1 16 0 8 3 0 1 1-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0"],["工具调用","Tool calling","MCP Service","M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18"],["资产管理","Asset management","Agent Wallet","M20 11V8H4a2 2 0 0 1 0-4h13v4M2 6v12q0 2 2 2h16v-4M22 11h-5a2.5 2.5 0 0 0 0 5h5Z"]],Si=bi.length,Zu=n=>(n%Si+Si)%Si,bo=n=>Zu(n+Si/2)-Si/2,Tl=n=>Math.min(1,Math.max(0,n));function Yi(n){return n=Tl(n),n*n*(3-2*n)}function o6(n,e){const t=Array.from(n.querySelectorAll("button")),i=n.querySelector("canvas"),r=matchMedia("(prefers-reduced-motion:reduce)"),s=new AbortController,a=(ee,xe,Ae)=>ee.addEventListener(xe,Ae,{signal:s.signal});let l=!1,c=null,d=!1,u=0,h=!1,f=0,m=0,x=0,v=0,g=0,p=0,b=0,_=0,y=null,R=null,E=null,A=-1,C=0;const S=bi.map(()=>0),w=bi.map(()=>0),B=bi.map(()=>0);function N(){d=!0;try{c=a6(i,Si)}catch{c=null}n.dataset.gl=String(!!c)}function H(){m=n.clientWidth,x=n.clientHeight,v=Math.max(6.35,4.85*m/Math.max(1,x)),g=Math.min(.351,Math.max(.199,2.6/v)),W()}function W(){l&&!document.hidden&&!u&&(u=requestAnimationFrame(J))}function X(ee){const xe=Zu(Math.round(ee));xe!==_&&(_=xe,e(_))}function q(ee,xe=!1){b=Math.round(ee),X(b),xe&&t[_].focus({preventScroll:!0});const Ae=Math.abs(b-p),j=performance.now(),V=Ae<.004?0:Math.min(930,470+175*Ae);R=V?{from:p,start:j,duration:V}:null,E={start:j+V*.49,replay:!V},W()}function J(ee){if(u=0,!m||!x||!l||document.hidden)return;d||N(),h||(h=!0,B[_]=1,E={start:performance.now(),replay:!1});const xe=r.matches,Ae=Math.min(64,Math.max(0,ee-f)),j=xe?1:1-Math.exp(-Ae/105);if(f=ee,xe&&(y!=null&&y.moved||(p=b),R=E=null),R){const P=Tl((ee-R.start)/R.duration);p=R.from+(b-R.from)*Yi(P),P>=1&&(R=null)}let V=0;if(E){const P=(ee-E.start)/1110;V=(E.replay?Yi(P/.34):1)*(1-Yi((P-.36)/.61)),P>=1&&(E=null)}c==null||c.resize(m,x,v);let k=!1;t.forEach((P,ie)=>{const ve=bo(ie-p),G=Math.abs(ve),te=1-Yi(G),Y=1/(1+.39*G+.074*G*G),ne=g*ve/(1+.222*Math.max(0,G-1)),L=v*ne,z=A===ie&&!y&&!R&&!xe,Z=z?1:0,Q=z?C:0;S[ie]+=(Z-S[ie])*j,w[ie]+=(Q-w[ie])*j,(Math.abs(S[ie]-Z)>.002||Math.abs(w[ie]-Q)>.002)&&(k=!0);const U=.175*G-.055+.1*S[ie],D=(1-Yi((G-3)/.47))*(1-Yi((Math.abs(ne)-.424)/.113)),ae=D*Math.min(1,1.035-.157*G+.16*S[ie]),F=ie===_?V*te:0;B[ie]+=(F-B[ie])*(xe?1:1-Math.exp(-Ae/58)),Math.abs(F-B[ie])>.002&&(k=!0);const T=B[ie];P.style.left=50+100*ne+"%",P.style.top=50-100*U*m/(v*x)+"%",P.style.width=2.69*m*Y/v+"px",P.style.height=3.38*m*Y/v+"px",P.style.opacity=ae,P.style.pointerEvents=D<.05?"none":"",c?c.place(ie,{d:ve,scale:Y,x:L,y:U,focus:te,brightness:ae,hover:S[ie],tilt:w[ie],open:T}):(P.style.setProperty("--elevate",-T*18+"%"),P.style.setProperty("--angle",-T*38+"deg"))}),c==null||c.render(),(R||E||k)&&W()}function I(ee){if(y){if(ee.pointerId!==y.id)return;const xe=ee.clientX-y.x;if(!y.moved){if(Math.abs(xe)<6||Math.abs(ee.clientY-y.y)>Math.abs(xe))return;y.moved=!0,n.setPointerCapture(ee.pointerId),R=E=null,A=-1,n.dataset.drag="true"}const Ae=y.from-xe/(g*m),j=ee.timeStamp-y.time;j>0&&(y.velocity=(Ae-p)/j),y.time=ee.timeStamp,p=Ae,X(p)}else if(ee.pointerType==="mouse"&&(A=t.indexOf(ee.target.closest("button")),A>=0)){const xe=t[A].getBoundingClientRect();C=2*Tl((ee.clientX-xe.left)/xe.width)-1}W()}function oe(ee){if(!y||y.id!==ee.pointerId)return;const xe=y;if(y=null,xe.moved){delete n.dataset.drag;const Ae=ee.type==="pointerup"&&ee.timeStamp-xe.time<95?xe.velocity:0,V=Math.abs(xe.from-p)<.5?.45:.16;q(p+Math.max(-V,Math.min(V,Ae*86)))}W()}a(n,"pointerdown",ee=>{!ee.isPrimary||ee.button!==0||(y={id:ee.pointerId,x:ee.clientX,y:ee.clientY,time:ee.timeStamp,from:p,moved:!1,velocity:0})}),a(n,"pointermove",I),a(n,"pointerleave",()=>{A=-1,W()}),a(window,"pointerup",oe),a(window,"pointercancel",oe),a(n,"lostpointercapture",oe),a(n,"click",ee=>{const xe=t.indexOf(ee.target.closest("button"));xe>=0&&q(p+bo(xe-p))}),a(n,"keydown",ee=>{!["ArrowRight","ArrowLeft","Home","End"].includes(ee.key)||y||(ee.preventDefault(),ee.key==="Home"||ee.key==="End"?q(p+bo((ee.key==="Home"?0:Si-1)-p),!0):q(b+(ee.key==="ArrowRight"?1:-1),!0))}),a(i,"webglcontextlost",ee=>{ee.preventDefault(),c==null||c.dispose(),c=null,n.dataset.gl="false",W()}),a(i,"webglcontextrestored",()=>{d=!1,W()});const me=new ResizeObserver(H);return me.observe(n),H(),a(document,"visibilitychange",W),a(r,"change",W),{enable(ee){l=ee,l?W():(cancelAnimationFrame(u),u=0,A=-1,y&&(y=null,delete n.dataset.drag,b=Math.round(p),X(b)),p=b,R=E=null)},destroy(){s.abort(),me.disconnect(),cancelAnimationFrame(u),c==null||c.dispose()}}}function l6({active:n,en:e}){const t=M.useRef(null),i=M.useRef(null),[r,s]=M.useState(0);return M.useEffect(()=>{const a=o6(t.current,s);return i.current=a,()=>a.destroy()},[]),M.useEffect(()=>{var a;(a=i.current)==null||a.enable(n)},[n]),o.jsxs("div",{className:"bc-library",children:[o.jsx("h2",{children:"Skill Hub"}),o.jsxs("div",{className:"bc-shelf",ref:t,role:"group","aria-label":e?"Choose a skill":"选择技能",inert:n?void 0:!0,children:[o.jsx("canvas",{"aria-hidden":"true"}),bi.map(([a,l,,c],d)=>o.jsx("button",{type:"button",tabIndex:r===d?0:-1,"aria-label":e?l:a,"aria-pressed":r===d,children:o.jsx("svg",{viewBox:"0 0 24 24",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.85",fill:"none","aria-hidden":"true",children:o.jsx("path",{d:c})})},l))]}),o.jsx("div",{className:"bc-skill-caption","aria-live":"polite","aria-atomic":"true",children:o.jsxs("div",{children:[o.jsx("strong",{children:bi[r][e?1:0]}),o.jsx("span",{children:bi[r][2]})]},r)})]})}const c6="/mimo_portfolio/assets/wallet-CFVuGyvd.webp",d6="/mimo_portfolio/assets/dex-D5Wezd9-.webp",u6="/mimo_portfolio/assets/bridge-CegQSIl6.webp",h6="/mimo_portfolio/assets/explorer-BOAvvkCT.webp",f6="/mimo_portfolio/assets/print-brand-BaotM0v-.webp",p6="/mimo_portfolio/assets/print-wallet-Du4OZEXN.webp",m6="/mimo_portfolio/assets/print-ecosystem-NzAeeGT0.webp",g6=Qr==="slow"?Wu:Q8,x6=e6,v6=H8.replaceAll('fill="white"','fill="currentColor"'),qu=()=>matchMedia("(prefers-reduced-motion: reduce)");function _6({en:n}){return o.jsxs(o.Fragment,{children:[o.jsxs("header",{className:"case-intro bc-identity",children:[o.jsx("h1",{tabIndex:-1,"aria-label":"BOTChain",dangerouslySetInnerHTML:{__html:v6}}),o.jsxs("div",{className:"bc-lede",children:[o.jsx("h2",{children:n?"A blockchain for AI agents":"为 AI 智能体设计的公链"}),o.jsxs("p",{children:[Ll.product[+n]," · ",n?"Brand & interaction design":"品牌与交互设计"]})]})]}),o.jsx("section",{className:"bc-brand bc-night",children:o.jsx(Gu,{scene:"glass",src:z8,alt:n?"Replay the BOTChain mark":"重播 BOTChain 标志动效"})})]})}function y6(){const n=M.useRef(null);return M.useEffect(()=>{const e=n.current,t=qu(),i=e.closest(".bc-agent");let r=!1;const s=()=>r&&!t.matches&&!document.hidden&&i.dataset.orb!=="hidden",a=sd(e,{light:Wu,active:s});function l(){if(!e.hasAttribute("src"))return;const h=e.src;e.removeAttribute("src"),e.load(),h.startsWith("blob:")&&URL.revokeObjectURL(h)}function c(){s()?(e.preload="auto",Il(e),e.hasAttribute("src")||(e.src=Fl(g6)),e.play().catch(()=>{})):(e.pause(),e.preload="none",Nl(e,!0)),a==null||a.sync()}const d=new IntersectionObserver(([h])=>{r=h.intersectionRatio>.08,c()},{threshold:[0,.09]}),u=new MutationObserver(c);return u.observe(i,{attributes:!0,attributeFilter:["data-orb"]}),d.observe(e),t.addEventListener("change",c),document.addEventListener("visibilitychange",c),()=>{a==null||a.destroy(),u.disconnect(),d.disconnect(),t.removeEventListener("change",c),document.removeEventListener("visibilitychange",c),e.pause(),l()}},[]),o.jsx("div",{className:"bc-orb","aria-hidden":"true",children:o.jsx("video",{ref:n,width:"1440",height:"1240",loop:!0,muted:!0,playsInline:!0,preload:"metadata",poster:x6})})}function M6({en:n}){const e=M.useRef(null),[t,i]=M.useState(!1);return M.useEffect(()=>{const r=e.current,s=r.firstElementChild,a=matchMedia("(prefers-reduced-motion:reduce), (max-height:640px), (max-width:760px)");let l=0,c=!1,d=0;function u(){l=0;let v=1;if(!a.matches){const p=r.getBoundingClientRect(),b=(d-p.top)/Math.max(1,p.height-s.offsetHeight),_=Math.min(1,Math.max(0,(b-.05)/.56));v=_*_*(3-2*_),s.style.setProperty("--reveal",v.toFixed(4))}const g=a.matches||v<.65?"visible":"hidden";r.dataset.orb!==g&&(r.dataset.orb=g),i(c&&v>.38)}function h(){l||(l=requestAnimationFrame(u))}function f(){d=parseFloat(getComputedStyle(s).top)||0,h()}const m=new IntersectionObserver(([v])=>{c=v.isIntersecting&&v.intersectionRatio>=.35,h()},{threshold:[0,.35],rootMargin:"0px 0px -72px"});m.observe(s.querySelector(".bc-hub"));const x=new ResizeObserver(f);return x.observe(r),x.observe(s),window.addEventListener("scroll",h,{passive:!0}),window.addEventListener("resize",f),a.addEventListener("change",f),f(),()=>{m.disconnect(),x.disconnect(),cancelAnimationFrame(l),window.removeEventListener("scroll",h),window.removeEventListener("resize",f),a.removeEventListener("change",f)}},[]),o.jsx("section",{ref:e,className:"bc-agent bc-night","aria-label":"Agent OS",children:o.jsxs("div",{className:"bc-agent-stage",children:[o.jsxs("div",{className:"bc-agent-intro",children:[o.jsxs("div",{className:"bc-agent-copy",children:[o.jsx("span",{children:"BOTCHAIN AGENT OS"}),o.jsx("h2",{children:n?o.jsxs(o.Fragment,{children:["Composable on-chain",o.jsx("br",{}),"skills for AI agents"]}):o.jsxs(o.Fragment,{children:["让 AI AGENT",o.jsx("br",{}),"拥有可组合的链上能力"]})}),o.jsx("p",{children:n?"Connect once to bring MCP, payments, a wallet, identity and skills to your agent.":"一次接入 BOT Chain，把 MCP、支付、钱包、身份与 Skills 模块化装进你的 Agent。"})]}),o.jsx(y6,{})]}),o.jsx("figure",{className:"bc-hub","aria-label":"Skill Hub",children:o.jsx(l6,{active:t,en:n})})]})})}const So=[[c6,"BO Wallet","管理账户与资产","Manage accounts and assets"],[d6,"BDEX","兑换链上资产","Swap assets on-chain"],[u6,"BOT Bridge","在不同网络间转移资产","Move assets between networks"],[h6,"Explorer","查询区块与交易记录","Look up blocks and transactions"]];function b6({en:n}){const[e,t]=M.useState(0),i=M.useRef(null),r=M.useRef(null);M.useEffect(()=>{const a=i.current,l=qu();let c=!1,d,u=!1;function h(){clearInterval(d),c&&!u&&!l.matches&&!document.hidden&&(d=setInterval(()=>t(b=>(b+1)%So.length),3400))}const f=()=>{u=!0,h()},m=b=>{b.pointerType==="mouse"&&f()},x=a.parentElement,v=x.querySelector(".bc-list");v.addEventListener("pointermove",m,{once:!0});const g=new IntersectionObserver(([b])=>{c=b.intersectionRatio>.49,h()},{threshold:[.5]});g.observe(a),l.addEventListener("change",h),document.addEventListener("visibilitychange",h);const p=["pointerdown","focusin","click"];return p.forEach(b=>x.addEventListener(b,f)),()=>{clearInterval(d),g.disconnect(),v.removeEventListener("pointermove",m),p.forEach(b=>x.removeEventListener(b,f)),l.removeEventListener("change",h),document.removeEventListener("visibilitychange",h)}},[]);function s(a){const l=r.current;if(r.current=null,!l)return;const c=a.clientX-l.x,d=a.clientY-l.y;Math.abs(c)<30||Math.abs(c)<Math.abs(d)||t(u=>(u+(c<0?1:3))%4)}return o.jsx("section",{className:"bc-family","aria-label":n?"Products":"产品家族",children:o.jsxs("div",{className:"bc-products",children:[o.jsx("div",{className:"bc-list",children:So.map(([,a,l,c],d)=>o.jsxs("button",{type:"button","aria-pressed":d===e,onClick:()=>t(d),onPointerMove:u=>{u.pointerType==="mouse"&&e!==d&&t(d)},children:[o.jsx("span",{children:a}),o.jsx("small",{children:n?c:l})]},a))}),o.jsx("div",{className:"bc-object",ref:i,onPointerDown:a=>{r.current={x:a.clientX,y:a.clientY},a.currentTarget.setPointerCapture(a.pointerId)},onPointerUp:s,onPointerCancel:()=>r.current=null,children:So.map(([a,l],c)=>o.jsx("img",{src:a,alt:l,loading:"lazy","aria-hidden":c!==e,draggable:"false"},l))})]})})}function S6({en:n}){const e=M.useRef(null);return M.useEffect(()=>{const t=new IntersectionObserver(([i])=>{i.intersectionRatio>.16&&(i.target.classList.add("bc-hung"),t.disconnect())},{threshold:[.17]});return t.observe(e.current),()=>t.disconnect()},[]),o.jsx("section",{ref:e,className:"bc-prints bc-night","aria-label":n?"Brand posters":"品牌海报",children:[[f6,"AI-Native Layer 1"],[p6,"BO Wallet"],[m6,"BOT Chain Ecosystem Weekly Report"]].map(([t,i])=>o.jsx("figure",{children:o.jsx("img",{src:t,loading:"lazy",alt:i})},i))})}function w6({en:n}){return o.jsxs("article",{className:"bc-story",lang:n?"en":"zh-CN",children:[o.jsx(_6,{en:n}),o.jsx(M6,{en:n}),o.jsx(J8,{en:n}),o.jsx(b6,{en:n}),o.jsx(B8,{en:n}),o.jsx(S6,{en:n})]})}const E6=["M0 299.791V228.551C0 222.039 2.52034 215.785 7.0239 211.122C16.6515 201.152 32.4992 201.048 42.2544 210.891L107.349 276.572C109.366 278.607 109.366 281.905 107.349 283.939L90.1274 301.316C88.1112 303.351 84.8423 303.351 82.8261 301.316L39.2556 257.353C37.6294 255.713 34.8488 256.875 34.8488 259.195V299.791C34.8488 302.668 32.5374 305 29.686 305H5.16279C2.31146 305 0 302.668 0 299.791Z","M55.2786 201.893C52.0262 198.611 54.3296 193 58.9292 193H105.837C108.689 193 111 195.332 111 198.209V222.953C111 225.831 108.689 228.163 105.837 228.163H83.4525C82.0832 228.163 80.77 227.614 79.8018 226.637L55.2786 201.893Z","M321.78 282.942L341.951 304.201H296.526L272.093 275.256H219.945V304.201H186V248.274H281.44C291.935 248.274 300.134 243.531 300.134 236.009C300.134 227.505 293.083 223.253 281.44 223.253H186L208.138 194.799H278.652C303.578 194.799 335.063 202.648 335.063 233.883C335.063 250.89 324.404 264.954 306.366 268.551C310.137 271.331 314.237 275.256 321.78 282.942Z","M388.266 276.074H481.574L459.764 304.201H354.157V194.799H481.246L459.272 223.253H388.266V236.336H475.179L455.664 261.192H388.266V276.074Z","M604.343 306C600.08 306 595.98 305.019 590.732 300.113L523.498 239.933V304.201H492.669V213.441C492.669 198.887 501.524 193 511.199 193C515.299 193 519.399 193.981 524.81 198.887L592.044 259.067V194.799H623.038V285.395C623.038 299.949 614.182 306 604.343 306Z","M812.399 304.201H684.818L705.316 276.074H732.866C739.425 276.074 747.133 276.074 752.38 276.401C749.428 272.476 744.837 265.771 741.229 260.538L721.551 231.593L670.059 304.201H629.883L700.233 205.265C704.824 198.887 711.548 193 722.207 193C732.374 193 739.097 198.397 743.853 205.265L812.399 304.201Z","M921.216 276.074H1006.16L984.187 304.201H887.271V194.799H921.216V276.074Z","M1186.01 304.201H1058.43L1078.93 276.074H1106.48C1113.04 276.074 1120.74 276.074 1125.99 276.401C1123.04 272.476 1118.45 265.771 1114.84 260.538L1095.16 231.593L1043.67 304.201H1003.49L1073.84 205.265C1078.44 198.887 1085.16 193 1095.82 193C1105.99 193 1112.71 198.397 1117.47 205.265L1186.01 304.201Z","M1321.92 247.946C1331.43 250.726 1339.14 259.23 1339.14 272.313C1339.14 290.465 1329.13 304.201 1294.53 304.201H1198.11V237.644H1295.19C1300.11 237.644 1304.7 235.845 1304.7 230.285C1304.7 224.889 1299.94 223.253 1295.19 223.253H1198.11L1221.07 194.799H1293.71C1319.95 194.799 1336.84 204.938 1336.84 225.052C1336.84 237.971 1329.46 245.166 1321.92 247.946ZM1294.7 261.029H1232.22V276.074H1294.7C1302.07 276.074 1305.19 273.457 1305.19 268.388C1305.19 263.645 1302.07 261.029 1294.7 261.029Z","M1398.15 238.462H1457.84C1484.57 238.462 1499 248.437 1499 268.388C1499 290.792 1485.39 304.201 1451.94 304.201H1349.77L1371.58 276.074H1454.56C1462.6 276.074 1466.2 273.784 1466.2 268.061C1466.2 262.501 1462.6 260.211 1454.56 260.211H1394.87C1366.66 260.211 1353.71 247.619 1353.71 228.813C1353.71 208.208 1367.48 194.799 1400.77 194.799H1496.05L1474.24 223.253H1398.15C1390.28 223.253 1386.51 225.216 1386.51 230.776C1386.51 236.336 1390.28 238.462 1398.15 238.462Z"],Xu={logo:E6},A6="/mimo_portfolio/assets/flip-tiles-DzPgg89F.png";function C6(n,e,t,i,r=!1){const{sin:s,abs:a,min:l,max:c,exp:d,PI:u,round:h,sqrt:f,floor:m}=Math,x=K=>l(1,c(0,K)),v=(K,_e,Me)=>K+(_e-K)*Me,g=(K,_e,Me)=>{const be=x((Me-K)/(_e-K));return be*be*(3-2*be)},p=K=>d(-K*K),b=K=>{const _e=s(K*19.452+3.71)*39281.1;return _e-m(_e)},_=r?912:1280,y=800,R=_/2,E=356,A=Math.SQRT1_2,C=n.getContext("2d",{alpha:!1}),S=n.width/_,w=n.height/y,B=i.map(K=>new Path2D(K)),N=(K,_e,Me,be,Fe,Re,Ue=1)=>{if(Ue<.001)return;K.save(),K.translate(_e,Me),K.scale(be,Fe);const $=K.createRadialGradient(0,0,0,0,0,1);$.addColorStop(0,Re),$.addColorStop(1,"transparent"),K.fillStyle=$,K.globalAlpha*=Ue,K.fillRect(-1,-1,2,2),K.restore()},H=(K,_e,Me,be)=>{const Fe=K.createLinearGradient(_e[0],_e[1],Me[0],Me[1]);for(const[Re,Ue]of be)Fe.addColorStop(Re,Ue);return Fe};function W(K,_e,Me,be,Fe,Re,Ue,$=0,we=500){K.save(),K.font=we+" "+Fe+"px Montserrat, sans-serif",K.textAlign=Ue,K.fillStyle=Re,"letterSpacing"in K&&(K.letterSpacing=$+"px"),K.textBaseline="middle",K.fillText(_e,Me,be),K.restore()}const X=e(n.width,n.height);{const K=X.getContext("2d");K.scale(S,w);const _e=.42262,Me=.90631,be=(_*_e+y*Me)*.5;K.fillStyle=H(K,[R-_e*be,y/2-Me*be],[R+_e*be,y/2+Me*be],[[0,"#10040f"],[.5,"#08020b"],[1,"#09020b"]]),K.fillRect(0,0,_,y),N(K,_*.48,y*.88,_*.55*.78,y*.55*.78,"#62122f20");const Fe=_*(r?.055:.04),Re=_*(r?.3:.2)/1500;K.save(),K.translate(Fe,.06*y),K.scale(Re,Re),K.translate(0,-192),B.forEach((Pe,Te)=>{K.fillStyle=Te<2?"#ff3986":"#fff",K.fill(Pe)}),K.restore();const Ue="RENA / USDT",$=r?22:15.872,we=.06*y+Re*58,fe=.035*$;K.font="550 "+$+"px Montserrat, sans-serif",K.letterSpacing=fe+"px";const ye=_-Fe-K.measureText(Ue).width-.95*$;W(K,Ue,_-Fe,we,$,"white","right",fe,550),N(K,ye,we,$*1.32,$*1.32,"#ff487e",.43),K.beginPath(),K.arc(ye,we,$*.3,0,2*u),K.fillStyle="#ff3986",K.fill()}const q=6,J=48,I=21,oe=r?.26:.21,me=_*(1-2*oe),ee=.0085*_,xe=(oe+.04*(1-2*oe))*_,Ae=(oe+.27*(1-2*oe))*_,j=(r?.411:.401)*_,V=K=>K>I?v(Ae,xe,(K-I)/(J-I)):v(Ae,j,(I-K)/(I-q));function k(K){const _e=l(K,_-K);return h(_e<Ae?v(21,48,x((Ae-_e)/(Ae-xe))):v(21,6,x((_e-Ae)/(j-Ae))))}const P=r?721:729,ie=r?14.6:12.8,ve=(K,_e,Me)=>"rgb("+h(K)+","+h(_e)+","+h(Me)+")";function G(K){const _e=h(K.b),Me=h(K.a),be=c(K.left,K.right),Fe=_*(r?.055:.04),Re=r?22.35:13.44,Ue=r?688:711,$=r?730:743,we=r?37.4:29.18,fe=V(K.b),ye=_-V(K.a);for(let Te=0;Te<=me/ee;Te++){const ke=Te*ee/me,Ve=_*oe+Te*ee,tt=Ve<R?K.left:K.right,Ge=(Ve-(Ve<R?fe:ye))/ee;if(a(Ge)<.61)continue;const lt=p(Ge/3.5)*tt,Pt=x((.31-l(ke,1-ke))/.12);if(Pt+lt<.002||l(Ve,_-Ve)>j+1)continue;const an=ie*(1+lt*1.1),on=(r?1.8:1)+lt*.85;C.fillStyle="rgba(255,"+h(198-105*lt)+","+h(219-59*lt)+","+l(1,.4*Pt*(1-.37*(be-tt))+.72*lt)+")",C.fillRect(Ve-on/2,P-an/2,on,an)}for(const Te of[fe,ye]){const ke=Te<R?K.left:K.right,Ve=r?4.7:3.07,tt=ie*(1+1.12*ke),Ge=l(1,.64+.36*ke+.24*a((Te<R?K.b:K.a)-21)/27);N(C,Te,P-8,46,38,"#ff1063",.45*ke),C.fillStyle="rgba(255,59,142,"+Ge+")",C.fillRect(Te-Ve*.5,P-tt/2,Ve,tt)}const Pe=[["Bid",(1-_e/1e5).toFixed(5),"left",Fe,K.left],["Spread",((_e+Me)/10).toFixed(1)+" bps","center",R,be],["Ask",(1+Me/1e5).toFixed(5),"right",_-Fe,K.right]];for(const[Te,ke,Ve,tt,Ge]of Pe){const lt=Ve==="center",an=tt+(lt?0:Ve==="left"?1:-1)*we*1.95;C.save(),C.globalAlpha=1-.45*(be-Ge),N(C,an,$,we*4.6,we*1.95,"#fe1767",Ge*(lt?.2:.15));const on=Ge?ve(209+46*Ge,189-67*Ge,202-29*Ge):"#d1bdca",Bt=lt?ve(255,114+80*Ge,170+46*Ge):"#fff";W(C,Te,tt,Ue-3*Ge,Re*(1+.09*Ge),on,Ve,Re*.01,500+h(192*Ge));const rt=lt?r?.035:.105:r?.07:.115;W(C,ke,tt,$+1.5*Ge,we*(1+rt*Ge),Bt,Ve,-we*.04,500+h(205*Ge)),C.restore()}}const te=21.3,Y=[{id:-1,path:B[0],cols:19.5,rows:18,u:0,v:203.55,w:108.87,h:101.45,x:R-221.6,y:573-18*te},{id:1,path:B[1],cols:10,rows:6,u:53.75,v:193,w:57.25,h:35.163,x:R-4,y:146}],ne=e(_,y).getContext("2d",{willReadFrequently:!0}),L=(K,_e)=>{K.translate(_e.x,_e.y),K.scale(_e.cols*te/_e.w,_e.rows*te/_e.h),K.translate(-_e.u,-_e.v)};for(const K of Y)ne.save(),L(ne,K),ne.fillStyle=K.id<0?"#ff0000":"#0000ff",ne.fill(K.path),ne.restore(),K.cells=[];{const K=X.getContext("2d");for(const _e of Y)K.save(),K.setTransform(S,0,0,w,0,0),L(K,_e),K.fillStyle="#030007",K.shadowColor="#000000de",K.shadowBlur=12*S,K.shadowOffsetY=5*w,K.fill(_e.path),K.restore()}const z=ne.getImageData(0,0,_,y).data;function Z(K,_e){const Me=4*(m(K)+m(_e)*_);return K<0||_e<0||K>=_||_e>=y||z[Me+3]<50?0:z[Me]>120?-1:1}function Q(K,_e){const Me=K-R,be=_e-E,Fe=(Me-be)*A-95.4,Re=(Me+be)*A,Ue=Z(K,_e);if(Ue){const $=x((Fe*Ue-32)/(Ue<0?291:136));return{part:Ue,n:h(v(q,J,$))}}return a(Fe)<42&&a(Re)<141?{part:0,n:h(v(q,J,x((Re+170)/243)))}:null}for(const K of Y){const _e=K.id<0;for(let Me=0;Me<K.rows;Me++)for(let be=0;be<K.cols;be++){const Fe=_e?34.8488/K.w*K.cols:6,Re=Ve=>Ve<=6?Ve*Fe/6:Fe+(Ve-6)*(K.cols-Fe)/(K.cols-6),Ue=(Re(be+1)-Re(be))*te,$=K.x+Re(be)*te,we=K.y+Me*te;if(![.055,.5,.945].some(Ve=>[.055,.5,.945].some(tt=>Z($+Ue*Ve,we+te*tt)===K.id)))continue;const fe=b(Me*43+be+87*K.id),ye=b(100+be*331+Me),Pe=_e?Me-be+2:be-Me,Te=x(_e?(19-Pe)/24:(9-Pe)/9),ke=x(.48*($-R+220)/440+.58*(we-145)/430);K.cells.push({x:$,y:we,width:Ue,row:Pe,order:Te,ambient:ke,r:fe,s:ye,wobble:(fe-.5)*1.64+(ye-.5)*.58,angle:null})}}function U(K,_e){const Me=(K-I)/27;return _e?2.5-1.49*Me-1.6*Me**3-7.87*Me**7-7.35*l(0,Me):5.5-4.7*Me-2.65*Me**3}let D=null,ae=[];function F(K,_e){if(!K||K.kind==="ruler"||K.kind==="quote"){D=null;return}const{x:Me,y:be}=K,Fe=D&&(D.kind==="mark"||_e-D.stamp>=0&&_e-D.stamp<105),Re=Fe?D:K;let Ue=K.kind==="mark"||Re.kind==="mark";if(!Ue&&Fe&&c(Re.x,Me)>R-230&&l(Re.x,Me)<R+230&&c(Re.y,be)>144&&l(Re.y,be)<574){const $=Math.ceil(Math.hypot(Me-Re.x,be-Re.y)/9);for(let we=1;we<$;we++)if(Z(v(Re.x,Me,we/$),v(Re.y,be,we/$))){Ue=!0;break}}if(Ue){const $=Me-Re.x,we=be-Re.y;ae.push({x:Re.x,y:Re.y,u:$,v:we,inv:1/($*$+we*we||1)})}D={x:Me,y:be,stamp:_e,kind:K.kind}}function T(){let K=!1;for(const _e of Y)for(const Me of _e.cells){const be=Me.x+Me.width/2,Fe=Me.y+te/2;let Re=1/0;for(const fe of ae){const ye=be-fe.x,Pe=Fe-fe.y,Te=x((ye*fe.u+Pe*fe.v)*fe.inv),ke=ye-Te*fe.u,Ve=Pe-Te*fe.v;Re=l(Re,ke*ke+Ve*Ve)}const Ue=f(Re)/te;if(Ue>=3.02)continue;const $=Ue<1.86+.24*Me.r,we=$?.383-.052*Ue+.035*Me.s:.057*(1-g(1.9,3.02,Ue));Me.wake=c(Me.wake||0,we),$&&(K=!0)}return ae.length=0,K}function re(K,_e,Me){const{x:be,y:Fe,row:Re}=K,Ue=+(Re>(_e?2.5:5.5)),$=+(be-R+Fe-E<1);return Me===0?Ue:Me===1?1-Ue:Me===2?$:1-$}function he(K,_e,Me){const Fe=m(Me/2.06)%4,Re=Me%2.06,Ue=x((K.x-R+221)/411),$=x((K.y-146)/407),fe=.36+(Fe===0?Ue*.64+$*.36:Fe===1?1-$:Fe===2?(1-Ue)*.46+$*.54:Ue)*.98+.073*K.r;return v(re(K,_e,Fe),re(K,_e,(Fe+1)%4),g(fe,fe+.242+.036*K.s,Re))}let ue="intro",de=0,Ce=0,Le="intro",Ie=!1;function We(K,_e,Me,be){let Fe=!1;const Re=K<1.8,Ue=!be;Re&&(Ce=0,D=null,ae.length=0);const $=ae.length&&T(),we=Re?"intro":(Me==null?void 0:Me.mode)||"scale";if(we!==ue||we==="idle"&&$){de=0;for(const ke of Y)for(const Ve of ke.cells)Ve.origin=Ve.angle,Ve.fromOpening=ue==="intro",(we==="intro"||we==="scale")&&(Ve.wake=0);Le=ue,ue=we}de+=be;const fe=ue==="idle"&&!Ue;fe&&(de>.38&&(Ce+=be),Fe=!0);const ye=ue==="brush",Pe=Me==null?void 0:Me.tip,Te=Re?g(-.32,.16,K):1;for(const ke of Y){const Ve=ke.id<0,tt=ue!=="scale"?0:Ve?_e.left:_e.right,Ge=ue!=="scale"?0:Ve?_e.right:_e.left,lt=Ve?_e.b:_e.a,Pt=c(0,Ge-tt),an=U(Re?21:lt,Ve)+(Ve?30:14)*Pt,on=Ve?2.06:1.55;C.save(),L(C,ke),C.fillStyle="rgba(1,0,3,"+.92*Te+")",C.fill(ke.path),C.clip(ke.path),C.setTransform(S,0,0,w,0,0);for(let Bt=ke.cells.length-1;Bt>=0;Bt--){const rt=ke.cells[Bt],{x:kn,y:On,width:ln,row:yr,order:cn,ambient:Ri,r:yt,s:rs,wobble:ss}=rt;ye||(rt.inside=!1,rt.kick=0);const as=yr+ss-an,O=+(yr+.35*ss>an),ce=g(-on,on,as),ge=ce<.5?ce*(.56+.11*yt):1-(1-ce)*(.47+.15*yt);let pe=Re?O:v(O,ge,tt);if(ye||fe){const Ye=ye&&Pe?Math.hypot(kn+ln*.5-Pe.x,On+te*.5-Pe.y)/te:1/0,He=(Pe==null?void 0:Pe.part)===0?2.6:1.86+.24*yt,wt=Ye<He,Je=wt?1-.075*g(.55,He,Ye):.19*(1-g(He,He+1,Ye)),Et=Ue?0:rt.wake||0;rt.wake=c(0,Et-be),rt.wake>0&&(Fe=!0);const Bn=g(0,.195,Et),At=c(Je,Bn);if(ye){const $t=g(.075*cn+.048*yt,.176+.09*cn+.028*rs,de);pe=Ue?Number(wt):c(At,(rt.origin||0)*(1-$t)),wt&&!rt.inside&&rt.angle>.76&&!Ue&&(rt.kick=.17),rt.kick>0&&!Ue&&(rt.kick=c(0,rt.kick-be),pe*=1-.59*s(u*rt.kick/.17)**2,Fe=!0),rt.inside=wt,de<.3&&!Ue&&(Fe=!0)}else{const $t=he(rt,Ve,Ce),at=.36+.36*cn+.08*yt,qt=g(at,at+.235,de),Qn=Le==="scale"||rt.fromOpening,Ut=(rt.origin??$t)*(Qn?1:1-g(.035,.26+.064*yt,de));pe=rt.fromOpening?$t:c(At,v(Ut,$t,qt))}}let le=pe,Ne=1;if(Re){const Ye=K-.44*cn-.065*yt;Ne=.59+.41*g(-.04,.18,Ye);const He=g(-.01,.265,Ye),wt=.047+.055*rs,Je=(1-cn)*.46+.06*yt,Et=g(.875+Je,1.198+Je,K);le=v(v(wt,1,He),pe,Et)}else if(rt.angle!=null&&be>0){const Ye=pe-rt.angle,He=be*(ye?11.9+2.1*yt:7.1+1.8*yt);a(Ye)>He&&(le=rt.angle+Math.sign(Ye)*He,Fe=!0)}rt.angle=le;const Oe=le>.5,Be=s(u*le),ze=ye&&Pe?p((kn+ln/2-Pe.x)/42)*p((On+te/2-Pe.y)/42):0,qe=Ve?.98-.51*Ri+.07*yt:.99-.44*Ri+.06*yt,Xe=Oe?1.02-.16*Ri+.039*yt:qe,je=1-.34*p((as+1.64)/1.25)*tt,Ke=h(120*(le+ze*(.064*(1-g(.01,.21,le))-.028*g(.8,.99,le)))),nt=te*(1+.03*Be),it=(nt-te)/2,Mt=Be*2.62+ze*.94;if(Be>.08&&(C.globalAlpha=.59*Be*Ne,C.fillStyle="#020006",C.fillRect(kn+.42,On+te*.68,ln-.84,te*.32+Be*5)),C.globalAlpha=x(Ne*(Xe+.09*ze+.134*Be)*je*Te),Be>.08){const Ye=Be*(yt-.58)*.32;C.save(),C.translate(kn+te*.5,On+te*.5-Mt),C.rotate(Ye),C.drawImage(t.tiles,Ke%11*72,m(Ke/11)*72,72,72,-nt/2,-nt/2,ln+2*it,nt),C.restore()}else C.drawImage(t.tiles,Ke%11*72,m(Ke/11)*72,72,72,kn-it,On-it-Mt,ln+2*it,nt)}C.globalAlpha=Te,L(C,ke),C.lineWidth=.21,C.strokeStyle=H(C,[ke.u,ke.v],[ke.u+ke.w*.45,ke.v+ke.h*.76],[[0,"#fbdeedce"],[.24,"#f6c6e674"],[.65,"#35112031"],[1,"#10000888"]]),C.stroke(ke.path),C.restore()}return Fe}function Ee(K,_e,Me,be=0){const Fe=K<1.8,Re=6+42*g(.025,.78,K)-27*g(.875,1.58,K),Ue=g(-.05,.19,K)*(1-g(1.2,1.73,K)),$=Fe||!Me?{a:Re,b:Re,left:Ue,right:Ue}:Me,we=!Fe&&ue==="idle"&&(_e==null?void 0:_e.mode)==="idle"&&be>0&&!ae.length&&de>1.2&&Ce%2.06>1.72&&Ce%2.06+be<2.05;if(we&&Ie)return Ce+=be,de+=be,!0;Ie=we,C.setTransform(1,0,0,1,0,0),C.drawImage(X,0,0),C.setTransform(S,0,0,w,0,0);const fe=($.a+$.b)/96;return N(C,R,y*.55,440,438,"#740824",.047*fe),N(C,R+($.right-$.left)*8,y*.785,184,24,"#f60e6b",.12+.14*fe),G($),We(K,$,Fe?null:_e,be)}return{render:Ee,hit:Z,region:Q,readScale:k,sweep:F,W:_,H:y}}function Yu({className:n=""}){return o.jsx("svg",{viewBox:"0 192 1500 116",className:n,role:"img","aria-label":"Rena Labs",children:Xu.logo.map((e,t)=>o.jsx("path",{fill:t<2?"var(--accent,currentColor)":"currentColor",d:e},t))})}function T6(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function R6(n,e,t){const i=n.querySelector("canvas"),r=n.querySelector("button"),s=[...n.querySelectorAll("[role=slider]")],a=new AbortController,l=(G,te,Y)=>G.addEventListener(te,Y,{signal:a.signal});let c=!1;const d=matchMedia("(prefers-reduced-motion:reduce)"),u=1.8,h={a:21,b:21},f={x:0,y:0,a:0,mode:"idle",tip:null},m={x:0,y:0,a:0},x=[[-1,"left","b"],[1,"right","a"]],v={...h,left:0,right:0},g={...v};let p={...h},b=d.matches?u:0,_=b<u,y=0,R=null,E,A,C,S=!1;function w(){const G=n.getBoundingClientRect(),te=Math.min(2200/Math.max(G.width,1),Math.max(1.5,Math.min(3,devicePixelRatio||1))),Y=Math.round(G.width*te),ne=Math.round(G.height*te);!Y||!ne||E&&i.width===Y&&i.height===ne||(i.width=Y,i.height=ne,E=C6(i,T6,{tiles:e},Xu.logo,Y/ne<1.4),A=null,R=null,clearTimeout(C),S=!1,f.mode="idle",f.tip=null,f.a=m.a=0,n.style.cursor="",Object.assign(v,p,{left:0,right:0}),Object.assign(g,v),E.render(b,f,v),n.dataset.painted="",H())}function B(){const{b:G,a:te}=p,Y=[(1-G/1e5).toFixed(5),((te+G)/10).toFixed(1),(1+te/1e5).toFixed(5)];s.forEach((ne,L)=>{ne.setAttribute("aria-valuenow",Y[L]),ne.setAttribute("aria-valuetext",Y[L]+(L===1?" bps":" USDT"))})}function N(){const G=b===u;t(_?0:G?2:1),G&&B()}function H(){!y&&c&&!document.hidden&&(y=requestAnimationFrame(W))}function W(G){y=0;const te=R===null?1/60:Math.min(.09,Math.max(0,(G-R)/1e3));if(!c||document.hidden||!E)return;_&&(b=Math.min(u,b+(R===null?0:te)),b===u&&(_=!1,N())),R=G;let Y=!1;function ne(z,Z,Q,U,D){const ae=Z[Q]-z[Q];ae!==0&&(d.matches||Math.abs(ae)<D?z[Q]=Z[Q]:(z[Q]+=ae*(1-Math.exp(-U*te)),Y=!0))}for(const[,z,Z]of x)ne(v,g,Z,S?20:16,.008);for(const z of["left","right"])ne(v,g,z,g[z]?21:13,.005);ne(f,m,"a",m.a?21:13,.006);for(const z of["x","y"])ne(f,m,z,38,.1);const L=E.render(b,f,v,d.matches?0:Math.max(1e-4,te));_||Y||L?H():R=null}function X(G,te=p,Y=null,ne=!1){clearTimeout(C),S=ne,f.mode=Y?"brush":G===null?"idle":"scale",f.tip=Y,f.mode==="scale"&&(E==null||E.sweep(null)),Object.assign(g,te,{left:G===-1||G===0?1:0,right:G===1||G===0?1:0}),Y?(f.a||(f.x=Y.x,f.y=Y.y),Object.assign(m,{x:Y.x,y:Y.y,a:1})):m.a=0,H()}function q(){n.style.cursor="",X(null)}function J(){clearTimeout(C),b===u&&(b=0,p={...h},f.mode="idle",f.tip=null,f.a=m.a=0,Object.assign(v,p,{left:0,right:0}),Object.assign(g,v),n.style.cursor=""),_=!_,R=null,N(),H()}const I=G=>Math.max(6,Math.min(48,Math.round(G)));function oe(G,te){return{b:G<=0?I(te):p.b,a:G>=0?I(te):p.a}}function me(G,te,Y){return{b:I(Y.b+(G===1?0:G===-1?-te:te)),a:I(Y.a+(G===-1?0:te))}}function ee(G){const te=G<0?p.b:G>0?p.a:p.a===21&&p.b===21?21:0;return oe(G,te===21?48:21)}function xe(G,te){p={...te},B(),X(G)}function Ae(G){const te=i.getBoundingClientRect(),Y=(G.clientX-te.left)*E.W/te.width,ne=(G.clientY-te.top)*E.H/te.height,L=Y/E.W,z={x:Y,y:ne,u:L};if(b!==u)return{...z,kind:"empty"};if(ne>=E.H*(1-Math.max(.17,44/te.height))){const Q=Math.min(L,1-L),U=L<.5?-1:1;return Q<(E.W===912?.24:.188)?{...z,kind:"quote",part:U}:Q<(E.W===912?.42:.41)?{...z,kind:"ruler",part:U}:{...z,kind:"quote",part:0}}const Z=E.region(Y,ne,p);return Z?{...z,kind:"mark",...Z}:{...z,kind:"empty"}}function j(G){if(G.kind==="empty"){q();return}const te=G.part;G.kind==="mark"?(n.style.cursor="pointer",X(te,oe(te,G.n),G,!0)):G.kind==="ruler"?(n.style.cursor="ew-resize",X(te,oe(te,E.readScale(G.x)),null,!0)):(n.style.cursor="ew-resize",X(te))}function V(G){const{part:te,kind:Y,origin:ne,initial:L}=A;let z;if(Y==="quote"){const Z=G.u-ne.u;z=me(te,Math.round(Z*174),L)}else{const Z=te<0?Math.min(G.x,E.W/2):Math.max(G.x,E.W/2);z=oe(te,E.readScale(Z))}A.value=z,X(te,z,null,!0)}l(n,"pointerdown",G=>{if(!G.isPrimary||G.button!==0||!E)return;const te=Ae(G);A={id:G.pointerId,kind:te.kind,part:te.part,origin:te,initial:{...p},moved:!1},n.setPointerCapture(G.pointerId),b===u&&(E.sweep(null),E.sweep(te,G.timeStamp),j(te)),te.kind==="ruler"&&V(te)}),l(n,"pointermove",G=>{var Y;if(!G.isPrimary||!E||b!==u)return;const te=Ae(G);if(!A||A.kind==="mark"||A.kind==="empty"){const ne=(Y=G.getCoalescedEvents)==null?void 0:Y.call(G);if((ne==null?void 0:ne.length)>1)for(const L of ne)E.sweep(Ae(L),L.timeStamp);E.sweep(te,G.timeStamp)}if(A){if(A.id!==G.pointerId)return;if(Math.hypot(te.x-A.origin.x,te.y-A.origin.y)>6&&(A.moved=!0),A.kind==="ruler"||A.kind==="quote"&&A.moved){V(te);return}if(A.kind!=="mark"){A.kind==="empty"&&A.moved&&j(te);return}if(te.kind!=="mark"){q();return}}j(te)}),l(n,"pointerup",G=>{if(!A||A.id!==G.pointerId)return;const te=A,Y=Ae(G);Math.hypot(Y.x-te.origin.x,Y.y-te.origin.y)>6&&(te.moved=!0),te.kind==="quote"||te.kind==="ruler"?((te.kind==="ruler"||te.moved)&&V(Y),xe(te.part,te.value||ee(te.part)),(G.pointerType!=="mouse"||Y.kind==="empty")&&(C=setTimeout(q,420))):te.kind==="empty"&&!te.moved?J():(te.kind==="mark"||te.kind==="empty"&&te.moved)&&G.pointerType!=="mouse"&&(C=setTimeout(q,520)),A=null});function k(){A=null,E==null||E.sweep(null),q()}l(n,"lostpointercapture",G=>{A&&A.id===G.pointerId&&k()}),l(n,"pointercancel",k),l(n,"pointerleave",G=>{!A&&G.pointerType==="mouse"&&b===u&&k()}),l(r,"click",G=>{G.detail===0&&J()}),s.forEach((G,te)=>{const Y=te-1;l(G,"focus",()=>{!A&&b===u&&X(Y)}),l(G,"blur",()=>{A||q()}),l(G,"keydown",ne=>{const L=ne.key,z=ne.shiftKey?5:1;let Z;if(L==="ArrowLeft"||L==="ArrowDown")Z=me(Y,-z,p);else if(L==="ArrowRight"||L==="ArrowUp")Z=me(Y,z,p);else if(L==="Home"||L==="End")Z=oe(Y,L==="Home"==(Y===-1)?48:6);else if(L===" "||L==="Enter")Z=ee(Y);else return;ne.preventDefault(),xe(Y,Z)})}),l(n,"keydown",G=>{b===u&&G.key==="Escape"&&(p.a!==h.a||p.b!==h.b||A)&&(G.stopPropagation(),k(),xe(null,h))}),l(window,"blur",k);function P(){R=null,!c||document.hidden?(cancelAnimationFrame(y),y=0,k()):H()}l(document,"visibilitychange",P),l(d,"change",G=>{G.matches&&(_=!1,b=u,N()),H()});const ie=new ResizeObserver(w),ve=new IntersectionObserver(([G])=>{c=G.intersectionRatio>=.28,P()},{threshold:[0,.28]});return N(),w(),ie.observe(n),ve.observe(n),()=>{a.abort(),ie.disconnect(),ve.disconnect(),clearTimeout(C),cancelAnimationFrame(y)}}const L6=[["bid","Bid","模拟买价","0.99952","0.99994"],["spread","Spread","模拟点差","1.2","9.6"],["ask","Ask","模拟卖价","1.00006","1.00048"]];function P6({en:n}){const e=M.useRef(null),[t,i]=M.useState(0),r=M.useId(),s=M.useId();return M.useEffect(()=>{const a=e.current,l=new Image;l.src=A6;let c=!1,d;return Promise.all([l.decode(),document.fonts.load("500 24px Montserrat"),document.fonts.load("700 24px Montserrat")]).then(()=>{c||(d=R6(a,l,i))}).catch(()=>{c||(a.querySelector("button").disabled=!0)}),()=>{c=!0,d==null||d()}},[]),o.jsxs("div",{className:"rp-art",ref:e,role:"group","aria-label":n?"Rena Labs. Interactive mark and simulated quotes.":"Rena Labs 方格翻面与模拟报价",children:[o.jsx(Yu,{className:"rp-fallback"}),o.jsx("canvas",{"aria-hidden":"true"}),o.jsx("button",{type:"button","aria-describedby":r,"aria-label":n?["Pause brand motion","Resume brand motion","Replay brand motion"][t]:["暂停品牌动效","继续播放品牌动效","重播品牌动效"][t]}),L6.map(([a,l,c,d,u])=>o.jsx("div",{className:"rp-"+a,role:"slider",tabIndex:0,hidden:t!==2,"aria-label":n?"Simulated "+l:l+" "+c,"aria-describedby":s,"aria-valuemin":d,"aria-valuemax":u},a)),o.jsx("span",{hidden:!0,id:r,children:n?"Tap the background to pause, resume or replay the entrance. The tiles flip automatically. Sweep over the lower left for Bid, the upper right for Ask or the gap for Spread.":"点空白区域暂停、继续或重播入场。入场后方格自动翻面，划过左下角调节买价，右上角调节卖价，中间空隙调节点差。"}),o.jsx("span",{hidden:!0,id:s,children:n?"Drag horizontally or use the arrow keys. Click or press Enter to toggle the spread. Press Escape to reset the quotes.":"左右拖动数字或使用方向键调整。点击或按回车切换宽点差与原始报价，按 Esc 复位报价。"})]})}const wi=[5,5.45,5.3,5.7,5.1,5.9,6.1,5.64,6.1,6.3,6.2,7.2,7.8,7.5,8.7,8.9,9.6],_i=8,Ki=wi.length-1,rc=n=>1e3*n/Ki,Gr=n=>280-(n-5)*54,$u=wi.map((n,e)=>[rc(e),Gr(n)]),kr=wi.findIndex(n=>n>_i),N6=rc(kr-1+(_i-wi[kr-1])/(wi[kr]-wi[kr-1])),K0=[[N6,Gr(_i)],...$u.slice(kr)].join(" "),J0=n=>"21:"+String(26+n);function I6({en:n}){const e=M.useRef(null),[t,i]=M.useState(Ki),r=wi[t],s=r>_i,a=Number(Math.abs(r-_i).toFixed(2));return M.useEffect(()=>{const l=e.current,c=new IntersectionObserver(([d])=>{d.intersectionRatio>=.4&&(l.classList.add("rl-arrive"),c.disconnect())},{threshold:[.4]});return c.observe(l),()=>c.disconnect()},[]),o.jsxs("div",{ref:e,className:"rl-readout","data-above":s,children:[o.jsxs("div",{className:"rl-quotehead",children:[o.jsxs("div",{children:["Orion Trading ",o.jsx("span",{children:"/"})," Coinbase"]}),o.jsxs("time",{children:[J0(t)," UTC"]})]}),o.jsxs("div",{className:"rl-reading",children:[o.jsxs("strong",{children:[r,o.jsx("small",{children:" bps"})]}),o.jsx("span",{children:n?a+" bps "+(s?"above limit":"below limit"):(s?"超出上限 ":"低于上限 ")+a+" 个基点"})]}),o.jsxs("div",{className:"rl-plot",style:{"--x":rc(t)/10+"%","--y":Gr(r)/3+"%"},children:[o.jsxs("div",{className:"rl-limit",style:{top:Gr(_i)/3+"%"},children:[n?"Limit":"上限"," 8 bps"]}),o.jsxs("svg",{viewBox:"0 0 1000 300",preserveAspectRatio:"none","aria-hidden":"true",children:[o.jsx("defs",{children:o.jsxs("linearGradient",{id:"rl-excess",x1:"0",x2:"0",y1:"0",y2:"1",children:[o.jsx("stop",{stopColor:"#ff4388",stopOpacity:".53"}),o.jsx("stop",{offset:"1",stopColor:"#ff4388",stopOpacity:".09"})]})}),o.jsx("polyline",{points:$u.join(" "),stroke:"#96959f",fill:"none"}),o.jsxs("g",{className:"rl-above",children:[o.jsx("polygon",{points:K0+" 1000,"+Gr(_i),fill:"url(#rl-excess)"}),o.jsx("polyline",{points:K0,fill:"none",stroke:"#ff508c"})]})]}),o.jsx("div",{className:"rl-rule"}),o.jsx("div",{className:"rl-dot"}),o.jsx("input",{type:"range",min:"0",max:Ki,step:"1",value:t,"aria-label":n?"Spread by minute":"逐分钟查看点差","aria-valuetext":J0(t)+" UTC, "+r+" bps",onChange:l=>i(Number(l.currentTarget.value)),onPointerMove:l=>{if(l.pointerType!=="mouse")return;const c=l.currentTarget.parentElement.getBoundingClientRect();i(Math.max(0,Math.min(Ki,Math.round((l.clientX-c.left)/c.width*Ki))))},onPointerLeave:l=>{l.pointerType==="mouse"&&i(Ki)}})]}),o.jsxs("div",{className:"rl-axis",children:[o.jsx("span",{children:"21:26"}),o.jsx("span",{children:"21:34"}),o.jsx("span",{children:"21:42"})]})]})}const F6="/mimo_portfolio/assets/overview-S43ww0vY.png",D6="/mimo_portfolio/assets/volume-CRggnfp0.png",U6="/mimo_portfolio/assets/anomalies-DzTTlBju.png",k6=[F6,D6,U6],O6=["Overview","24h volume","Anomalies"],B6=["M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","M4 20v-5m5 5V9m5 11V4m5 16V7","M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 21h4M12 1v2"],H6=["Atlas Markets","Vertex Capital","Orion Trading","Nova Liquidity"],$s=[48.62,36.18,25.74,17.92],Rl=["#ff498f","#af90ff","#739cff","#5ed7c6"],wo=[3.4,4.4,4.3,5.3,4.7,4.3,4.6,4,4.6,4.3,4.9,4.1,4.4,5.1,4.6,4.5,4.1,4.8,5,4.9,5.4,5,4.4,4.9,5.8,5.1,4.8,5.1,4.3,4.7,5.6,5.1,5.5,4.5,4.1,5.1,4.9,6.1,5.8,6.5,6.1,6.8,6.1,6.2,7.4,7.6,7.1,7.3,6.5,5.9,5.4,6,5.6,6.3,5.9,6.4,6.3,5.6,6,5.9,7.2,6.9,7.5,7.1,7.3,6.9],Q0=n=>n.map((e,t)=>[296*t/(n.length-1),98-(e-3)*19].join(",")).join(" ");function z6({tab:n}){if(n===1)return o.jsx("svg",{viewBox:"0 0 300 110","aria-hidden":"true",children:Array.from({length:24},(r,s)=>{const a=wo[Math.round(s/23*65)]*13,l=$s.map((d,u)=>d*(1+.22*Math.cos(s*.71+u)));let c=108;return o.jsx("g",{className:"rm-bar",style:{animationDelay:s*15+"ms"},children:l.map((d,u)=>{const h=a*d/l.reduce((f,m)=>f+m);return c-=h,o.jsx("rect",{x:s*12.5+1,y:c,width:"9",height:h-1,fill:Rl[u],rx:"1"},u)})},s)})});const e=n===2,t=e?"#ff777a":Rl[0],i=e?"0,95 18,86 37,89 55,83 74,94 92,79 111,75 130,84 148,75 166,71 185,73 203,55 222,43 241,48 259,26 278,23 296,10":Q0(wo);return o.jsxs("svg",{viewBox:"-2 0 304 110","aria-hidden":"true",children:[o.jsx("defs",{children:o.jsxs("linearGradient",{id:"rm-gradient",x2:"0",y2:"1",children:[o.jsx("stop",{stopColor:t,stopOpacity:".29"}),o.jsx("stop",{offset:"1",stopColor:t,stopOpacity:"0"})]})}),e?o.jsxs(o.Fragment,{children:[o.jsx("path",{d:"M0 39H296",stroke:"#838491",strokeDasharray:"3 3"}),o.jsx("text",{x:"0",y:"30",fontSize:"10",fill:"#aeb1bf",children:"Limit · 8 bps"})]}):o.jsx("polyline",{points:Q0(wo.map((r,s)=>4.9+Math.sin(s*.4)+.6*Math.cos(s*1.4))),fill:"none",strokeDasharray:"4 4",stroke:"#81869a"}),o.jsxs("g",{className:"rm-trace",children:[o.jsx("path",{d:"M"+i+"V110H0Z",fill:"url(#rm-gradient)"}),o.jsx("polyline",{points:i,stroke:t,strokeWidth:"2",fill:"none",strokeLinejoin:"round"}),o.jsx("circle",{cx:"296",cy:e?10:23.9,r:"4",fill:t})]})]})}const V6=[["Trading volume","$128.46M","↗ 12.48%","00:00","12:00","24:00"],["Hourly volume","$128.46M","4 makers","00:00","12:00","24:00"],["Spread above target","9.6 bps","Orion Trading","21:26","21:34","21:42 UTC"]];function j6({tab:n}){const[e,t,i,...r]=V6[n];return o.jsxs("div",{className:"rm-compact",children:[o.jsxs("div",{className:"rm-plot",children:[o.jsxs("div",{className:"rm-kpi",children:[o.jsx("span",{children:e}),o.jsx("strong",{children:t}),o.jsx("b",{children:i})]}),o.jsx(z6,{tab:n}),o.jsx("div",{className:"rm-axis",children:r.map(s=>o.jsx("span",{children:s},s))})]}),n===2?o.jsxs("div",{className:"rm-log",children:[o.jsxs("div",{children:[o.jsx("strong",{children:"21:42"}),o.jsxs("span",{children:["Orion Trading",o.jsx("small",{children:"Spread above target"})]}),o.jsx("em",{children:"9.6 bps"})]}),o.jsxs("div",{children:[o.jsx("strong",{children:"18:16"}),o.jsxs("span",{children:["Vertex Capital",o.jsx("small",{children:"Depth below target"})]}),o.jsx("em",{children:"$0.94M"})]}),o.jsxs("div",{children:[o.jsx("strong",{children:"14:08"}),o.jsxs("span",{children:["Orion Trading",o.jsx("small",{children:"Volume spike"})]}),o.jsx("em",{children:"+42%"})]})]}):o.jsxs("div",{className:"rm-data",children:[o.jsxs("div",{children:[o.jsx("span",{children:"Market maker"}),o.jsx("span",{children:n?"Share":"Volume"}),o.jsx("span",{children:n?"Volume":"Spread"})]}),H6.map((s,a)=>o.jsxs("div",{children:[o.jsxs("span",{children:[o.jsx("i",{style:{background:Rl[a]}}),s]}),o.jsx("span",{children:n?(100*$s[a]/128.46).toFixed(1)+"%":"$"+$s[a]+"M"}),o.jsx("span",{className:!n&&a===2?"rm-red":"",children:n?"$"+$s[a]+"M":[4.2,5.8,9.6,5.2][a]+" bps"})]},s))]})]})}function G6({en:n}){const e=M.useRef(null),t=M.useRef(null),[i,r]=M.useState(0),[s,a]=M.useState(!0),[l,c]=M.useState(!1),[d,u]=M.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);M.useEffect(()=>{const v=e.current,g=matchMedia("(prefers-reduced-motion: reduce)"),p=()=>u(g.matches);let b=!1;const _=()=>c(b&&!document.hidden),y=new IntersectionObserver(([R])=>{b=R.isIntersecting&&R.intersectionRatio>=.38,_()},{threshold:[0,.38]});return y.observe(v),document.addEventListener("visibilitychange",_),g.addEventListener("change",p),()=>{y.disconnect(),document.removeEventListener("visibilitychange",_),g.removeEventListener("change",p)}},[]);const h=l&&s&&!d;M.useEffect(()=>{if(!h)return;const v=setTimeout(()=>r(g=>(g+1)%3),4100);return()=>clearTimeout(v)},[h,i]);function f(v){a(!1),r((v+3)%3)}function m(v){if(!["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(v.key))return;v.preventDefault();const g=v.key==="Home"?0:v.key==="End"?2:(i+(["ArrowLeft","ArrowUp"].includes(v.key)?2:1))%3;f(g),e.current.querySelectorAll("[role=tab]")[g].focus({preventScroll:!0})}function x(v){if(!t.current)return;const[g,p]=t.current;t.current=null;const b=v.clientX-g,_=v.clientY-p;Math.abs(b)>32&&Math.abs(b)>Math.abs(_)*1.35&&f(i-Math.sign(b))}return o.jsxs("div",{className:"rm-view"+(h?" rm-auto":""),ref:e,lang:"en","data-active":i,style:{"--page":i},onPointerDown:v=>{t.current=v.isPrimary?[v.clientX,v.clientY]:null},onPointerUp:x,onPointerCancel:()=>{t.current=null},children:[o.jsxs("div",{className:"rm-brand",children:[o.jsx(Yu,{}),o.jsx("span",{children:"RENA / USDT"})]}),o.jsx("div",{className:"rm-tabs",role:"tablist","aria-label":n?"Dashboard views":"看板视图",onKeyDown:m,children:O6.map((v,g)=>o.jsxs("button",{type:"button",id:"rm-tab-"+g,role:"tab","aria-selected":g===i,"aria-controls":"rm-sheet",tabIndex:i===g?0:-1,onClick:()=>f(g),children:[o.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:o.jsx("path",{d:B6[g]})}),v,h&&i===g&&o.jsx("i",{})]},v))}),o.jsx("div",{className:"rm-sheet",id:"rm-sheet",role:"tabpanel","aria-labelledby":"rm-tab-"+i,children:o.jsxs("div",{className:"rm-page",children:[o.jsx("img",{src:k6[i],alt:["Market maker performance and volume by venue","Volume by market maker and venue","Anomaly log and spread above target at 21:42"][i],draggable:"false"}),o.jsx(j6,{tab:i})]},i)}),o.jsxs("div",{className:"rm-foot",children:[o.jsxs("span",{children:["June 30 · UTC",o.jsx("span",{children:" · Sample data"})]}),!d&&o.jsx("button",{type:"button",onClick:()=>a(v=>!v),"aria-label":s?n?"Pause view switching":"暂停轮播":n?"Resume view switching":"恢复轮播",children:o.jsx("svg",{viewBox:"0 0 16 16",fill:"currentColor",children:o.jsx("path",{d:s?"M4 2h3v12H4zm5 0h3v12H9z":"M4 2l10 6L4 14Z"})})})]})]})}const W6="/mimo_portfolio/assets/rena-alert-cG15dDY8.mp4",Ku="/mimo_portfolio/assets/rena-alert-light-DU_7cP5o.mp4",Z6="/mimo_portfolio/assets/alert-poster-Cy7w5iTT.webp",q6=Qr==="slow"?Ku:W6,ed=Z6,X6=[["开场","概览","原型","看板","告警","成果"],["Intro","Overview","Prototype","Dashboard","Alert","Outcome"]],Y6=[[["做市监控","Rena Labs","为做市团队设计监控看板。沿着一条点差告警，找到对应的做市商和交易场所。"],["项目概览","谁的报价偏离了目标？","交易量还在涨，买卖价差却可能已经超标。把不同做市商、不同交易所的数据加在一起看，很容易错过这一刻。","我把成交量、深度、点差和流动性放在同一屏。趋势图下方留出一条时间轴，标出当天值得回看的三个时刻。"],["监控看板","同一天，三种看法","四家做市商一天的成交额合计 1.28 亿美元。切换到成交量视图，每根柱子代表一小时，四种颜色对应四家做市商。","异常记录保留了事发时的数值。即便全天平均点差只有 6.2 个基点，也能查到 Orion 这一次超标。图中均为模拟数据。"],["告警回放","点差何时超标？","21:40，Orion 在 Coinbase 的买卖价差首次超过 8 个基点的上限。两分钟后，点差升至 9.6 个基点。"],["设计成果","从一天到十六分钟","看板把四家做市商一天的表现放在一起，告警则把视野收窄到一次报价变化前的十六分钟。","我用可操作的原型把这两种尺度连起来。移动光标时，时间、做市商和对应指标一起变化，原来的市场走势始终留在画面里。"]],[["Market maker monitoring","For Rena Labs","A dashboard for tracing changes in liquidity back to the market maker and venue behind each quote."],["Overview.","Whose quote moved?","Trading volume can climb while one market maker’s spread slips past its limit. A single figure across all venues can hide the moment it happened.","I put volume, depth, spread and liquidity in one view. A narrow strip beneath the chart marks three moments worth a closer look."],["Dashboard.","One day, three views.","Four market makers traded $128.46M in a day. The hourly bars show when each was active. Each color represents one market maker.","The log keeps the reading at the time of each alert. A daily average of 6.2 bps can hide a spread of 9.6 bps at Orion. All figures are sample data."],["Alert replay.","When did the spread cross the limit?","At 21:40 UTC, Orion’s spread on Coinbase first exceeded the 8 bps limit. Two minutes later it reached 9.6 bps."],["Outcome.","From a day to sixteen minutes.","The overview fits a day of activity across four market makers on one screen. An alert brings the sixteen minutes leading up to one quote into focus.","I linked those scales in a working prototype. Time, maker and metric change together as the pointer moves, keeping the market trend in view."]]];function Hs({lines:n,children:e,className:t}){return o.jsxs("section",{className:t,children:[o.jsxs("div",{className:"rl-text",children:[o.jsxs("h2",{children:[o.jsx("span",{children:n[0]}),n[1]]}),o.jsx("div",{children:n.slice(2).map((i,r)=>o.jsx("p",{children:i},r))})]}),e]})}function $6({root:n,en:e}){const t=M.useRef(null);return M.useEffect(()=>{const i=t.current,r=n.current,s=Array.from(r.children).filter(g=>g.tagName==="SECTION"),a=r.querySelector("video"),l=r.querySelector(".rp-art"),c=[a,l,r.querySelector(".rm-view")],d=[...i.querySelectorAll("button")],u=[...i.querySelectorAll("i")];let h=0;function f(){h=0;const g=innerHeight*.39,p=s.map(w=>w.getBoundingClientRect().top),b=r.getBoundingClientRect().bottom,_=Math.max(0,p.filter(w=>w<=g).length-1),y=Math.min(1,Math.max(0,(g-p[_])/((p[_+1]??b)-p[_]))),R=(_+y)*8,E=c.some(w=>{const B=w.getBoundingClientRect();return B.height>innerHeight*.48&&B.top<innerHeight*.29&&B.bottom>innerHeight*.73});i.classList.toggle("watching",E);const A=l.getBoundingClientRect(),S=A.bottom-Math.max(.17*A.height,44)<innerHeight&&A.bottom>innerHeight-i.offsetHeight;i.classList.toggle("shown",!S&&p[0]<innerHeight*.8&&b>innerHeight*.72),i.inert=!i.classList.contains("shown"),d.forEach((w,B)=>w.setAttribute("aria-current",B===_?"location":"false")),u.forEach((w,B)=>{const N=Math.exp(-((B-R)**2)/20);w.style.transform="scaleY("+(.12+.88*N)+")",w.style.opacity=.42+.58*N})}const m=()=>{h||(h=requestAnimationFrame(f))};function x(g){var E;const p=d.indexOf(g.target.closest("button"));if(p<0)return;const b=parseFloat(getComputedStyle(s[p]).paddingTop),_=((E=document.querySelector(".mast"))==null?void 0:E.getBoundingClientRect().height)||64,y=p===3&&innerWidth<=800?r.querySelector(".rm-view").getBoundingClientRect():null,R=y?y.top-Math.max(_+10,(innerHeight-y.height)/2):s[p].getBoundingClientRect().top-Math.max(8,_+20-b);window.scrollTo({top:scrollY+R,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}i.addEventListener("click",x),window.addEventListener("scroll",m,{passive:!0}),window.addEventListener("resize",m);const v=new ResizeObserver(m);return v.observe(r),f(),()=>{v.disconnect(),i.removeEventListener("click",x),window.removeEventListener("scroll",m),window.removeEventListener("resize",m),cancelAnimationFrame(h)}},[n]),o.jsxs("nav",{ref:t,className:"rl-rail","aria-label":e?"Case sections":"案例章节",children:[o.jsx("div",{"aria-hidden":"true",children:Array.from({length:49},(i,r)=>o.jsx("i",{},r))}),X6[+e].map((i,r)=>o.jsx("button",{type:"button",children:i},r))]})}function K6(n){M.useEffect(()=>{var f;const e=n.current,t=e.querySelector("video"),i=matchMedia("(prefers-reduced-motion: reduce)"),r=e.querySelectorAll(".rl-loop"),s=Fl(q6);let a=!1;const l=()=>t.dataset.visible==="yes"&&!i.matches&&!document.hidden,c=sd(t,{light:Ku,active:l});function d(){const m=!i.matches&&!document.hidden;for(const v of r)v.classList.toggle("running",m&&v.dataset.visible==="yes");const x=l()||a&&m;x&&(t.preload="auto",Il(t),t.hasAttribute("src")||(t.src=s)),l()?t.play().catch(()=>{}):(t.pause(),x||(t.preload="none",Nl(t,!0))),c==null||c.sync()}const u=new IntersectionObserver(m=>{m.forEach(({target:x,intersectionRatio:v})=>x.dataset.visible=v>=.25?"yes":"no"),d()},{threshold:[0,.25,.5]});r.forEach(m=>u.observe(m));const h=(f=navigator.connection)!=null&&f.saveData?null:new IntersectionObserver(([m])=>{a=m.isIntersecting,d()},{rootMargin:"260px 0px"});return h==null||h.observe(t),i.addEventListener("change",d),document.addEventListener("visibilitychange",d),()=>{h==null||h.disconnect(),u.disconnect(),c==null||c.destroy(),document.removeEventListener("visibilitychange",d),i.removeEventListener("change",d),t.pause(),t.removeAttribute("src"),t.load(),s.startsWith("blob:")&&URL.revokeObjectURL(s)}},[n])}function J6({en:n}){const e=M.useRef(null),t=Y6[+n];return K6(e),o.jsxs("article",{ref:e,className:"rl-story",lang:n?"en":"zh-CN",children:[o.jsxs("section",{className:"rl-opening",children:[o.jsxs("div",{className:"rl-text",children:[o.jsxs("h1",{tabIndex:-1,children:[o.jsx("span",{children:t[0][0]}),t[0][1]]}),o.jsx("p",{children:t[0][2]})]}),o.jsx(P6,{en:n}),o.jsxs("dl",{children:[o.jsxs("div",{children:[o.jsx("dt",{children:n?"Role":"角色"}),o.jsx("dd",{children:n?"Product Designer":"产品设计师"})]}),o.jsxs("div",{children:[o.jsx("dt",{children:n?"Scope":"设计范围"}),o.jsx("dd",{children:n?"Data visualization, interaction design, brand motion":"数据可视化、交互原型、品牌动效"})]})]})]}),o.jsx(Hs,{lines:t[1]}),o.jsxs("section",{className:"rl-prototype","aria-label":n?"Alert timeline":"异常时间轴",children:[o.jsx("video",{className:"rl-loop rl-demo",muted:!0,playsInline:!0,loop:!0,preload:"metadata",poster:ed,"aria-label":n?"Alert timeline and linked market maker rows":"异常时间轴与做市商表格联动"}),o.jsx("img",{className:"rl-reduced",src:ed,alt:"21:42 UTC · Orion Trading"})]}),o.jsx(Hs,{lines:t[2],children:o.jsx(G6,{en:n})}),o.jsx(Hs,{lines:t[3],className:"rl-alert",children:o.jsx(I6,{en:n})}),o.jsx(Hs,{lines:t[4]}),o.jsx($6,{root:e,en:n})]})}const Ju=[[[".oa-intro","开场","Intro"],[".oa-home","对话","Chat"],[".oa-voice","输入","Input"],[".oa-writing","创作","Create"],[".oa-questions","学习","Study"],[".oa-plans","会员","Plans"]],[[".cw-identity","开场","Intro"],[".cw-otc","场外交易","C2C"],[".cw-quick","快捷买卖","Express"],[".cw-swap","币币闪兑","Convert"],[".cw-wallet","CoinCard","CoinCard"],[".cw-follow","跟单","Traders"],[".cw-collect","交易人格","Trader DNA"],[".cw-community","徽章","Badges"],[".cw-ticket","CoinW 纪念票","CoinW Ticket"]],[[".bc-identity","品牌","Brand"],[".bc-agent","Agent OS","Agent OS"],[".bc-pay","支付","Payment"],[".bc-family","产品","Products"],[".bc-vote","热力榜","Ranking"],[".bc-prints","海报","Posters"]]],td={home:".oa-home-decision",chat:".oa-chat-decision",knowledge:".oa-knowledge-decision"},nd={buyer:".cw-buyer",merchant:".cw-merchant",quick:".cw-quick",swap:".cw-swap",convert:".cw-swap",questions:".cw-questions",follow:".cw-follow",cards:".cw-collect",board:".cw-otc",c2c:".cw-film",coincard:".cw-wallet"},Eo=location.hash,Pr=new URLSearchParams(location.search).get("at"),Q6=["brand","agent","payment","products","ranking","prints"];var rd;const Ao=Eo==="#project-01"&&Object.hasOwn(td,Pr)?td[Pr]:Eo==="#project-02"&&Object.hasOwn(nd,Pr)?nd[Pr]:Eo==="#project-03"?(rd=Ju[2][Q6.indexOf(Pr)])==null?void 0:rd[0]:null;let Co=!1;function e_({index:n,en:e}){const t=M.useRef(null),i=Ju[n];return M.useLayoutEffect(()=>{const r=t.current,s=r.closest(".project"),a=document.querySelector(".mast"),l=i.map(([N])=>s.querySelector(N)),c=Array.from(r.querySelectorAll("button")),d=Array.from(r.querySelectorAll("i")),u=matchMedia("(prefers-reduced-motion:reduce)"),h=s.querySelector(".case-nav"),f=s.querySelector(".case-cover"),m=s.querySelector(".cw-collect"),x=[".cw-step-row",".cw-rest-status",".cw-rest-list",".cw-qa-stage",".cw-qa-people",".oa-kd-ask",".oa-cd-input button",".cw-spine",".cw-drawer",".cw-rail",".oa-story .oa-dial",".oa-story .oa-plan-toggle",".bc-choices button span",".bc-vote-controls"].map(N=>s.querySelector(N)).filter(Boolean),v=s.querySelector(".cw-film"),g=s.querySelectorAll(".cw-trade-panel");let p=0,b=-1,_=-1,y=0;function R(){p=0;const N=a.offsetHeight,H=innerHeight,W=l.map(P=>P.getBoundingClientRect().top),X=h.getBoundingClientRect().top,q=f.getBoundingClientRect().bottom<H*.8&&X>H*.68,J=(m==null?void 0:m.dataset.reading)==="true"&&m.getBoundingClientRect().bottom>N&&m.getBoundingClientRect().top<H,I=q&&!J;if(r.classList.toggle("shown",I),r.inert=!I,!I)return;const oe=N+Math.min(96,(H-N)*.14),me=Math.max(0,W.filter(P=>P<=oe).length-1);if(me!==b||r.clientWidth!==y){if(c.forEach((P,ie)=>P.setAttribute("aria-current",ie===me?"location":"false")),y=r.clientWidth,n===1&&r.scrollWidth>y){const P=c[me];r.scrollTo({left:P.offsetLeft+(P.offsetWidth-y)/2,behavior:b<0||u.matches?"instant":"smooth"})}b=me}const ee=v==null?void 0:v.getBoundingClientRect(),xe=ee&&ee.top<H*.29&&ee.bottom>H*.74,Ae=x.some(P=>{const ie=P.getBoundingClientRect();return ie.height>0&&ie.top<H&&ie.bottom>H-94});r.classList.toggle("watching",!!xe);const j=Array.from(g).some(P=>{const ie=P.getBoundingClientRect();return ie.top<H&&ie.bottom>H-r.offsetHeight+12});r.classList.toggle("clear-rail",Ae||j);const V=Math.max(0,Math.min(1,(oe-W[me])/Math.max(1,(W[me+1]??X)-W[me]))),k=Math.min(d.length-1,(me+V)*8);Math.abs(k-_)<.012||(_=k,d.forEach((P,ie)=>{const ve=Math.exp(-((ie-k)**2)/20);P.style.transform="scaleY("+(.12+.88*ve)+")",P.style.opacity=.42+.58*ve}))}const E=()=>{p||(p=requestAnimationFrame(R))};function A(N,H){const W=N.matches(".cw-decision,.cw-trade,.oa-home-decision,.oa-chat-decision,.oa-knowledge-decision");let X=N===f?0:window.scrollY+N.getBoundingClientRect().top-(W?0:a.offsetHeight);if(N===m){const q=m.querySelector(".cw-spine").getBoundingClientRect();X=Math.max(X,scrollY+q.bottom-innerHeight+18)}window.scrollTo({top:X,behavior:H||u.matches?"instant":"smooth"})}const C=N=>{const H=c.indexOf(N.target.closest("button"));H>=0&&A(l[H],!1)};r.addEventListener("click",C),window.addEventListener("scroll",E,{passive:!0}),window.addEventListener("resize",E);const S=new ResizeObserver(E);S.observe(s),l.forEach(N=>S.observe(N));const w=new MutationObserver(E);m&&w.observe(m,{attributes:!0,attributeFilter:["data-reading"]});let B=0;if(Ao&&!Co&&s.querySelector(Ao)){const N=s.querySelector(Ao);B=requestAnimationFrame(()=>{N.getBoundingClientRect(),document.fonts.ready.then(()=>{!N.isConnected||Co||(Co=!0,A(N,!0))})})}return R(),()=>{S.disconnect(),w.disconnect(),r.removeEventListener("click",C),window.removeEventListener("scroll",E),window.removeEventListener("resize",E),cancelAnimationFrame(p),cancelAnimationFrame(B)}},[n,i]),o.jsxs("nav",{className:"rl-rail project-chapters",ref:t,"aria-label":e?"Case sections":"案例章节",style:{"--count":i.length},children:[o.jsx("div",{"aria-hidden":"true",children:Array.from({length:(i.length-1)*8+1},(r,s)=>o.jsx("i",{},s))}),i.map(([r,s,a])=>o.jsx("button",{type:"button",children:e?a:s},r))]})}const t_=[$f,C8,w6,J6];function a_({index:n,en:e,children:t}){const i=t_[n];return o.jsxs(o.Fragment,{children:[o.jsx(i,{en:e}),n!==3&&o.jsx(e_,{index:n,en:e}),t]})}export{a_ as default};
