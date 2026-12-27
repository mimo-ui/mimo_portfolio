import{r as w,p as Nt,j as d,e as Wu,a as Zu,o as qu,R as Qe,i as Xu,F as Yu,l as ol}from"./index-C2oG40Jh.js";const $u="/mimo_portfolio/assets/ahome-N84gjx3q.webp",Ku="/mimo_portfolio/assets/clock-BY1mhTSP.webp",Ju="/mimo_portfolio/assets/home-BdPYSD2T.webp",Qu="/mimo_portfolio/assets/library-generated-MjltExXh.webp",ed="/mimo_portfolio/assets/listening-study-CZAS3pXF.webp",td="/mimo_portfolio/assets/room-original-3XeW84o2.webp",nd="/mimo_portfolio/assets/thinkbad-B93QAUYQ.webp",id="/mimo_portfolio/assets/thinkend-DXu7JMJX.webp",rd="/mimo_portfolio/assets/thinkrun-xdT4eJeZ.webp",sd="/mimo_portfolio/assets/traveltype-CKetWDF0.webp",no=n=>Math.min(1,Math.max(0,n));function Ll(n){const e=no(n);return e*e*(3-2*e)}function Ei(n,e,t){n.style.getPropertyValue(e)!==t&&(t?n.style.setProperty(e,t):n.style.removeProperty(e))}const na=n=>n<5e-4?"":String(+n.toFixed(3));function ad(n,e,t){if(e<=0||e>=1)return"";const i=n.width,r=Math.ceil(n.height)+1,s=Math.min(i*.066,innerHeight*.078)*Math.sin(Math.PI*e),a=i*(t?.73-.44*e:.27+.44*e),o=s*(t?.18:.86),l=s-o,c=s*(t?.96:.06);return'path("M 0 '+o+" C "+a*.36+" "+o+" "+a*.55+" "+c+" "+a+" "+c+" S "+(a+(i-a)*.68)+" "+l+" "+(i+1)+" "+l+" V "+r+' H 0 Z")'}const od=".oa-dial,.oa-architect>div,.oa-comparison,.oa-english,.oa-cite";function ld(n,e){const t=matchMedia("(prefers-reduced-motion: reduce)"),i=document.querySelector(".mast"),s=[...Array.from(n.children),...n.querySelectorAll(od)],a=n.querySelector(".oa-dial");let o=!1;const l=new Set(n.querySelectorAll(".oa-commission")),c=n.querySelector(".oa-system");let u=0;function h(){if(u=0,document.hidden){l.forEach(C=>Ei(C,"--press","")),e(0,t.matches,o);return}const v=(i==null?void 0:i.offsetHeight)||0,g=innerHeight,p=Math.max(1,g-v),M=v+p*.5,_=t.matches,y=s.map(C=>C.getBoundingClientRect());let L=0,A=Math.min(65,p*.14);for(let C=0;C<s.length;C++){const R=s[C],b=y[C],E=+R.dataset.chapter,k=!_&&b.top<g&&b.bottom>0;if(R===a){o=(Math.min(g,b.bottom)-Math.max(v,b.top))/Math.max(1,Math.min(b.height,p))>=(o?.54:.64);continue}if(k&&E){const X=Math.max(0,b.top-M,M-b.bottom);X<A&&(A=X,L=E)}const O=Math.max(1,Math.min(p*.49,b.height*.79)),G=k?1-Ll((g-b.top)/O):0,q=k?1-Ll((b.bottom-v)/Math.min(p*.4,Math.max(1,b.height*.6))):0;if(Ei(R,"--enter",na(G)),Ei(R,"--leave",na(q)),l.has(R)&&Ei(R,"--press",k&&b.bottom>v?"running":""),E===7||R===c){const X=k?no((g-b.top)/Math.min(p*.84,b.height*1.18)):0;Ei(R,"clip-path",ad(b,X,R===c))}if(E===8){const X=k?no((g-b.top)/Math.min(p*.78,b.height*1.2)):0,Z=Math.sin(Math.PI*X)**2;Ei(R,"--crossing",na(Z))}}e(L,_,o)}function f(){u||(u=requestAnimationFrame(h))}function m(){cancelAnimationFrame(u),h()}const x=new ResizeObserver(f);return x.observe(n),i&&x.observe(i),h(),window.addEventListener("scroll",f,{passive:!0}),window.addEventListener("resize",f),document.addEventListener("visibilitychange",m),t.addEventListener("change",f),()=>{x.disconnect(),cancelAnimationFrame(u),window.removeEventListener("scroll",f),window.removeEventListener("resize",f),document.removeEventListener("visibilitychange",m),t.removeEventListener("change",f)}}const wr=n=>Math.max(0,Math.min(1,n)),Rr=(n,e,t)=>n+(e-n)*t;function io(n,e,t){const i=wr((t-n)/(e-n));return i*i*(3-2*i)}const{sin:si,cos:ia,PI:ra}=Math,mr=27,Pl=2.18,sa=3.2,cd=7.1,Nl=8.66;function ud(n,e,t,i,r){const s=document.createElement("canvas");s.width=n*2,s.height=e*2;const a=s.getContext("2d",{willReadFrequently:!0});if(!a)return null;a.scale(2,2),a.fillStyle=r.color,a.textBaseline="middle",a.textAlign="center",a.font=r.fontWeight+" "+r.fontSize+" "+r.fontFamily,a.letterSpacing=r.letterSpacing;const o=Math.min(1,n*.85/Math.max(...t.map(m=>a.measureText(m).width))),l=parseFloat(r.fontSize)*o;a.translate(n*.5,e*.54),a.scale(o,o);const c=parseFloat(r.lineHeight)/2;a.fillText(t[0],0,-c),a.fillText(t[1],i?0:parseFloat(r.fontSize)*.24,c);const u=a.getImageData(0,0,s.width,s.height).data,h=[],f=Math.max(1,l/20);for(let m=0;m<n/f;m++){const x=(m+.5)*f;for(let v=0;v<e/f;v++){const g=(v+.5)*f,p=Math.floor(g*2)*s.width+Math.floor(x*2);if(u[p*4+3]<80)continue;const M=si((m*179+v+712)*55.619+10.15)*41761.23;h.push({x,y:g,u:x/n,delay:(M-Math.floor(M)-.5)*.0288})}}return h.length?{type:s,dots:h,step:f}:null}function dd(n,e,t){const i=n.clientWidth,r=n.clientHeight,s=n.getContext("2d");if(!s||!i||!r)return null;const a=getComputedStyle(n),o=ud(i,r,e,t,a);if(!o)return null;const{type:l,dots:c,step:u}=o,h=Math.min(2.25,Math.max(1.5,devicePixelRatio));n.width=Math.round(i*h),n.height=Math.round(r*h),s.setTransform(n.width/i,0,0,n.height/r,0,0);const f=a.getPropertyValue("--voice-sky").trim(),m=s.createLinearGradient(.05*i,0,.95*i,0);m.addColorStop(0,f),m.addColorStop(.31,a.color),m.addColorStop(.59,a.color),m.addColorStop(1,f);const x=Math.max(96,Math.round(i/4.7)),v=.8*Math.min(1,i*.575/r),g=Math.max(.69,i/570),p=Array.from({length:x},(M,_)=>{const y=_/(x-1),L=.053+y*.894,A=Array.from({length:mr},(C,R)=>c[Math.floor((_*mr+R)*c.length/(x*mr))]);return{x:y,u:L,env:si(ra*y)**1.25,targets:A}});return function(_,y,L,A){const C=1.34*y-.041;if(s.clearRect(0,0,i,r),C>.19){if(C<1.24){const R=s.createLinearGradient((C-.256)*i,0,(C-.166)*i,0);R.addColorStop(0,"white"),R.addColorStop(1,"transparent"),s.fillStyle=R,s.fillRect(0,0,i,r),s.globalCompositeOperation="source-in"}if(s.drawImage(l,0,0,i,r),s.globalCompositeOperation="source-over",C>=1.24)return}s.fillStyle=m;for(let R=0;R<mr;R++){const b=R/(mr-1),E=_*1.67-b*2.95,k=g*(.62+.6*si(b*ra));s.beginPath();for(const{x:O,u:G,env:q,targets:X}of p){const Z=X[R],Q=C-Z.u;if(Q>=.26)continue;const N=io(-.013,.204,Q+.22*(Z.u-G)+Z.delay),oe=13*O-E+.41*si(6*O+_*1.5),xe=.158*si(oe)+.095*ia(21*O+_*1.4+b*4.17)+.042*si(27*O-E*1.23),ee=.555+((b-.5)*(.19+.032*ia(14*O+E))+xe)*v*q,ge=G*i+i*.032*(b-.5)*q*ia(13*O-E*.7),Ee=r*(ee+A*.062*Math.exp(-((G-L)**2)/.018225)),z=k*(.73+.27*si(15*O-b*6+_*3.5))*(.49+.51*q),B=Rr(z,u*.55,N)*(1-io(.195,.26,Q)),D=Rr(ge,Z.x,N),P=Rr(Ee,Z.y,N);s.moveTo(D+B,P),s.arc(D,P,B,0,2*ra)}s.globalAlpha=.19+.8*(1-b)**.79,s.fill()}s.globalAlpha=1}}function hd(n,e){const t=n.parentElement;let i=!1,r=!1,s=!1,a,o,l,c=0,u=0,h=0,f=0,m=0,x=null,v=.5,g=0,p=0,M=0,_=-1/0;function y(){!c&&s&&!document.hidden&&(c=requestAnimationFrame(L))}function L(N){if(c=0,!s||document.hidden||!l&&(l=dd(n,a,o),t.toggleAttribute("data-ready",!!l),!l))return;const oe=u?Math.min(.067,(N-u)/1e3):0;u=N;const xe=(x==null?void 0:x.dragging)||N-_<840;i&&!r&&(h+=oe,xe||(f=(f+oe)%Nl));const ee=wr((f-Pl)/sa)*(1-io(cd,Nl,f)),ge=xe?M:r?1:ee;m=r||!i?ge:Rr(m,ge,1-Math.exp(-oe*19)),g=Rr(g,xe?p:0,1-Math.exp(-oe*12));const Ee=Math.round(10*sa*m),z="00:0"+Math.floor(Ee/10)+"."+Ee%10;e.textContent!==z&&(e.textContent=z),l(h,m,v,g),i&&!r&&y()}function A(N){M=wr(N),_=performance.now(),f=Pl+M*sa,y()}function C(N){const oe=t.getBoundingClientRect();v=wr((N.clientX-oe.left)/oe.width),p=wr((N.clientY-oe.top)/oe.height)*2-1,A((v-.033)/.934)}function R(N){!N.isPrimary||N.button!==0||(x={id:N.pointerId,x:N.clientX,y:N.clientY,dragging:N.pointerType==="mouse"},x.dragging&&(t.setPointerCapture(N.pointerId),C(N)))}function b(N){if(N.isPrimary){if(!x){N.pointerType==="mouse"&&N.movementX&&!r&&C(N);return}if(x.id===N.pointerId){if(!x.dragging){const oe=Math.abs(N.clientX-x.x),xe=Math.abs(N.clientY-x.y);if(Math.max(oe,xe)<6)return;if(xe>=oe){x=null;return}x.dragging=!0,t.setPointerCapture(N.pointerId)}C(N)}}}function E(N){(x==null?void 0:x.id)===N.pointerId&&(N.type==="pointerup"&&C(N),x=null)}function k(N){N.key!=="ArrowLeft"&&N.key!=="ArrowRight"||(N.preventDefault(),A(m+(N.key==="ArrowLeft"?-.14:.14)))}function O(){x=null,_=-1/0,u=0,cancelAnimationFrame(c),c=0}function G(){l=null,y()}const q=new AbortController,X={signal:q.signal};t.addEventListener("pointerdown",R,X),t.addEventListener("pointermove",b,X);for(const N of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(N,E,X);t.addEventListener("click",N=>{N.detail||A(m>.5?0:1)},X),t.addEventListener("keydown",k,X),window.addEventListener("palettechange",G,X),document.fonts.addEventListener("loadingdone",G,X),document.addEventListener("visibilitychange",()=>{O(),y()},X);const Z=new ResizeObserver(G);Z.observe(n);const Q=new IntersectionObserver(([N])=>{s=N.isIntersecting,s?y():(O(),h=f=m=g=0)},{rootMargin:"25% 0px"});return Q.observe(t),{update(N,oe,xe,ee){a!==N&&(l=null),a=N,o=oe,i=xe,r=ee,u=0,y()},destroy(){O(),q.abort(),Z.disconnect(),Q.disconnect()}}}const fd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M216,48V88H40V48a8,8,0,0,1,8-8H208A8,8,0,0,1,216,48Z",opacity:"0.2"}),w.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,48H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,34H182V24a6,6,0,0,0-12,0V34H86V24a6,6,0,0,0-12,0V34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM48,46H74V56a6,6,0,0,0,12,0V46h84V56a6,6,0,0,0,12,0V46h26a2,2,0,0,1,2,2V82H46V48A2,2,0,0,1,48,46ZM208,210H48a2,2,0,0,1-2-2V94H210V208A2,2,0,0,1,208,210Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,36H180V24a4,4,0,0,0-8,0V36H84V24a4,4,0,0,0-8,0V36H48A12,12,0,0,0,36,48V208a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V48A12,12,0,0,0,208,36ZM48,44H76V56a4,4,0,0,0,8,0V44h88V56a4,4,0,0,0,8,0V44h28a4,4,0,0,1,4,4V84H44V48A4,4,0,0,1,48,44ZM208,212H48a4,4,0,0,1-4-4V92H212V208A4,4,0,0,1,208,212Z"}))]]),y0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:fd}));y0.displayName="CalendarBlankIcon";const pd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M93.82,116.64A12,12,0,0,0,100,106.15V40.74A12,12,0,0,0,83,29.83,108.26,108.26,0,0,0,20,128c0,3.37.16,6.76.47,10.1a12,12,0,0,0,17.76,9.38ZM76,62.06v37L44.81,116.36A84.39,84.39,0,0,1,76,62.06ZM128,20a12,12,0,0,0-12,12v89.53L39.18,166.27a12,12,0,0,0-4.3,16.46A108,108,0,1,0,128,20Zm0,192a84.47,84.47,0,0,1-65.57-31.5L134,138.79a12,12,0,0,0,6-10.37V44.85A84,84,0,0,1,128,212Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M96,37.5v72l-62.4,36A96,96,0,0,1,96,37.5Z",opacity:"0.2"}),w.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM232,128A104,104,0,0,1,38.32,180.7a8,8,0,0,1,2.87-11L120,123.83V32a8,8,0,0,1,8-8,104.05,104.05,0,0,1,89.74,51.48c.11.16.21.32.31.49s.2.37.29.55A103.34,103.34,0,0,1,232,128Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M102,109.5v-72a6,6,0,0,0-8-5.66A102,102,0,0,0,27.7,146.59a6,6,0,0,0,8.9,4.11l62.4-36A6,6,0,0,0,102,109.5ZM90,106l-51.66,29.8Q38,131.91,38,128A90.1,90.1,0,0,1,90,46.42Zm38-80a6,6,0,0,0-6,6v93L42.2,171.46a6,6,0,0,0-2.15,8.22A102,102,0,1,0,128,26Zm0,192a90.48,90.48,0,0,1-74.38-39.31L131,133.61a6,6,0,0,0,3-5.19V38.2A90,90,0,0,1,128,218Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M100,109.5v-72a4,4,0,0,0-5.33-3.77,100,100,0,0,0-65,112.5A4,4,0,0,0,35.6,149L98,113A4,4,0,0,0,100,109.5Zm-8-2.31L36.67,139.11A92,92,0,0,1,92,43.34ZM128,28a4,4,0,0,0-4,4v94.12L43.2,173.18a4,4,0,0,0-1.43,5.49A100,100,0,1,0,128,28Zm0,192a92.47,92.47,0,0,1-77.22-42L130,131.88a4,4,0,0,0,2-3.46V36.09A92,92,0,0,1,128,220Z"}))]]),M0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:pd}));M0.displayName="ChartPieSliceIcon";const md=[[1,1,0,0,0,0,1,2,3,2,1,2,4,3,1,2,2,3,8,10,8,3,2,1],[1,0,0,0,0,1,1,2,4,2,2,3,5,4,2,1,2,4,6,10,7,4,2,1],[0,1,0,1,0,1,2,5,4,1,2,3,5,3,2,1,3,5,8,12,10,5,4,2],[1,0,1,0,1,1,2,4,5,2,1,4,6,4,1,2,4,6,10,14,11,5,3,2],[1,1,0,0,0,1,2,3,2,2,3,4,5,3,2,3,4,3,7,9,8,4,2,2],[0,1,0,0,0,0,0,1,2,3,2,3,6,4,1,2,3,3,8,7,6,2,1,1],[1,0,0,0,0,1,1,2,3,3,3,5,7,4,4,3,2,4,8,9,8,4,3,1]],Os={light:["#edf2f9","#d8e8fc","#bbdbff","#94d1fc","#64ccf5","#2dcbe6","#03c5d8","#00b1e6","#059ded","#0786f8","#096ffc","#0a5bfa","#084bf5","#083ed4","#072eb0"],dark:["#121519","#242a32","#203b69","#1253b8","#1062f8","#0f83ff","#08a2ff","#0abfff","#08d6f7","#00e5e1","#17eed8","#4bf5dd","#7bffe9","#aafff4","#e2fffd"]},Xr=n=>n.reduce((e,t)=>e+t,0);function gd(n){const e=n==="Free",t=md.map((f,m)=>f.map((x,v)=>e?Math.floor(x/4):n==="Pro"?x*(6+(v+2*m)%5):x)),i=t.map(Xr),r=t[0].map((f,m)=>Xr(t.map(x=>x[m]))),s=Xr(i),a=Math.max(...t.flat()),o=t.flat().indexOf(a),l=r.slice(0,22).map((f,m)=>Xr(r.slice(m,m+3))),c=Math.max(...l),u=l.indexOf(c);return{cells:t.flat().map((f,m)=>{const x=Math.floor(m/24),v=m%24,g=f/a,p=f?e||g<.22?1:g>.55?4:2+(x+v)%2:0;return{day:x,hour:v,value:f,task:p,tone:Math.round(g*(Os.light.length-1))}}),days:i,hours:r,peak:o,high:a,total:s,start:u,used:c,daily:e,toneCount:Os.light.length}}const{sin:aa,cos:Il,PI:xd}=Math,vd=n=>Math.min(1,Math.max(0,n)),Fl=n=>{const e=vd(n);return e*e*(3-2*e)};function _d(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function yd(n,e,t,i){const r=t.clientWidth,s=t.clientHeight,a=Math.min(2,Math.max(1.5,devicePixelRatio));n.width=Math.round(n.clientWidth*a),n.height=Math.round(n.clientHeight*a),e.setTransform(a,0,0,a,0,0);const o=t.querySelectorAll("[role=gridcell]"),l=parseFloat(getComputedStyle(t).rowGap),c=(r+l)/24,u=(s+l)/7,h=_d(5231),f=Math.max(.8,Math.min(1.55,r/486)),m=Math.min(150,Math.max(55,Math.floor(c*u*.38))),x=i.cells.map(({hour:g,day:p,tone:M},_)=>{const y=[];for(let L=0;L<m;L++){const A=(h()-.5)*(c-l),C=(h()-.5)*(u-l),R=h()*xd*2,b=h()**2;y.push({x:A,y:C,dx:b*Il(R)*r*.095,dy:b*aa(R)*s*.24,speed:.6+h()*.8,size:f*(.54+h()*.88),phase:R})}return{node:o[_],tone:M,dots:y,x:(g+.5)*c-l*.5,y:(p+.5)*u-l*.5,dustTone:Math.round(6+M*(1-6/(i.toneCount-1))),delay:(g+2*h())/25*.54}});let v=!1;return(g,p,M,_)=>{if(!(v&&g===1)){v=g===1,e.clearRect(0,0,r,s);for(const y of x){if(v){y.node.style.removeProperty("--density");continue}const{node:L,dots:A,x:C,y:R,delay:b}=y,E=Fl((g-(p?b:.54-b))/.46),k=Fl((E-.72)/.28);if(L.style.setProperty("--density",k.toFixed(3)),k===1)continue;const O=1-E,G=C/r,q=R/s,X=O*(1-G*.65),Z=r*X*(.125-.25*G),Q=-s*(X*(.115-.2*G)+.05*O*aa(G*10+q*3+M*1.25));e.fillStyle=_[O>.12?y.dustTone:y.tone],e.globalAlpha=(1-k)*(.84-.16*O);for(const N of A){const oe=N.phase+M*N.speed+G*8,xe=C+N.x+Z*N.speed+O*(N.dx+aa(oe)*c*.57),ee=R+N.y+Q*N.speed+O*(N.dy+Il(oe)*u*.4+(s*.5-R)*.34);e.fillRect(xe,ee,N.size,N.size)}}}}}function Md(n,e,t,i){const r=n.getContext("2d");if(!r)return{update(){},destroy(){}};let s,a,o=0,l=0,c=0,u=0,h=!1,f=!1,m=!1,x=null,v=null,g=!1;function p(A){if(o=0,!h||document.hidden||!a)return;const C=l?Math.min(.08,(A-l)/1e3):0;l=A;const R=f&&!m&&x===null;R&&(c+=C,u=(u+C)%14);const b=R?u>4&&u<6.3?55:u>7&&u<10?t.peak:null:null;b!==v&&(v=b,i(b));const E=m||x!==null||!R&&g?1:Math.min(1,u/2.15,(14-u)/2.05);a(E,u<7,c,s),R&&(o=requestAnimationFrame(p))}function M(){cancelAnimationFrame(o),l=0,p(performance.now())}function _(){!h||!e.clientWidth||!e.clientHeight||(a=yd(n,r,e,t),M())}const y=new ResizeObserver(_);y.observe(e);const L=new IntersectionObserver(([A])=>{h=A.isIntersecting,h?_():(cancelAnimationFrame(o),a=null,u=0,g=!1)});return L.observe(e),{update(A,C,R,b){s=b,(R!==null||x!==null)&&(u=2.3),f=A,m=C,x=R,A&&(g=!0),M()},destroy(){cancelAnimationFrame(o),L.disconnect(),y.disconnect()}}}const S0=[["周一","周二","周三","周四","周五","周六","周日"],["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]],b0=[["无消耗","普通对话","文本翻译","文本创作","对话生图"],["Idle","Chat","Translation","Writing","Images"]],Sd=Array.from({length:24},(n,e)=>String(e).padStart(2,"0")),ai=n=>String(n).padStart(2,"0")+":00",oi=(n,e)=>n.toLocaleString("en-US")+(e?n===1?" credit":" credits":" 点"),ro=(n,e)=>Math.round(n*100/e)+"%";function bd(n){return window.addEventListener("palettechange",n),()=>window.removeEventListener("palettechange",n)}function wd(){return document.documentElement.dataset.theme==="dark"?Os.dark:Os.light}function Ed({cell:n,data:e,en:t}){const{day:i,hour:r,value:s,task:a}=n,o=e.days[i],l=r>=6&&r<18?Wu:Zu;return d.jsxs("div",{className:"oa-heat-tip","aria-hidden":"true","data-left":r>=12,style:{"--column":(r+.5)/24*100+"%","--row":(i+.5)/7*100+"%"},children:[d.jsxs("div",{className:"oa-heat-time",children:[d.jsx(l,{size:"1.2em",weight:"fill"}),S0[+t][i],d.jsx("span",{children:ai(r)})]}),d.jsxs("div",{className:"oa-heat-detail",children:[d.jsxs("div",{children:[d.jsx("strong",{children:s}),t?s===1?"credit":"credits":"点",d.jsx("span",{children:b0[+t][a]})]}),d.jsxs("dl",{children:[d.jsxs("div",{children:[d.jsxs("dt",{children:[d.jsx(y0,{weight:"fill"}),t?"Day total":"当日用量"]}),d.jsx("dd",{children:t?o:oi(o,t)})]}),d.jsxs("div",{children:[d.jsxs("dt",{children:[d.jsx(M0,{weight:"fill"}),t?"Day share":"当日占比"]}),d.jsx("dd",{children:ro(s,o)})]})]})]})]})}function Ad({plan:n,en:e,active:t,quiet:i,children:r}){const[s,,a]=n,o=w.useMemo(()=>gd(s),[s]),l=w.useSyncExternalStore(bd,wd),{cells:c,peak:u,total:h,used:f,start:m,daily:x}=o,v=S0[+e],g=c[u],p=w.useId(),M=w.useRef(null),_=w.useRef(null),y=w.useRef(null),[L,A]=w.useState(null),[C,R]=w.useState(null),b=L??(t&&!i?C:null),E=c[b??u],k=a.toLocaleString("en-US"),O=h.toLocaleString("en-US");w.useLayoutEffect(()=>{const X=Md(M.current,_.current,o,R);return y.current=X,X.destroy},[o]),w.useLayoutEffect(()=>y.current.update(t,i,L,l),[t,i,L,l]),w.useLayoutEffect(()=>{t||A(null)},[t]);function G(X){if(X.pointerType==="touch"&&!X.buttons&&X.type==="pointermove")return;const Z=_.current.getBoundingClientRect(),Q=(N,oe)=>Math.min(oe-1,Math.max(0,Math.floor(N*oe)));A(24*Q((X.clientY-Z.top)/Z.height,7)+Q((X.clientX-Z.left)/Z.width,24))}function q(X){const{day:Z,hour:Q}=E,N=Z*24+Q,oe={ArrowLeft:N-(Q>0?1:0),ArrowRight:N+(Q<23?1:0),ArrowUp:N-(Z>0?24:0),ArrowDown:N+(Z<6?24:0),Home:Z*24,End:Z*24+23}[X.key];if(X.key==="Escape"){X.stopPropagation(),A(null);return}oe!==void 0&&(X.preventDefault(),X.stopPropagation(),A(oe))}return d.jsxs("div",{className:"oa-heat-panel","data-hot":b!==null,children:[d.jsxs("div",{className:"oa-heat-head",children:[d.jsxs("div",{children:[r,d.jsxs("span",{children:[s," · ",x?e?O+" used · "+k+"/day":"共用 "+O+" 点 · 每天 "+k+" 点":e?d.jsxs(d.Fragment,{children:[O," / ",k,d.jsx("span",{className:"oa-heat-unit",children:" credits"})]}):"已用 "+O+" / "+k+" 点"]})]}),d.jsxs("div",{className:"oa-heat-peak",children:[d.jsx("span",{children:e?"Peak hour":"高峰时段"}),d.jsxs("div",{children:[v[g.day],"  ",ai(g.hour)," ",d.jsx("b",{children:oi(g.value,e)})]})]})]}),d.jsxs("div",{className:"oa-heat-plot",children:[d.jsx("div",{className:"oa-heat-days","aria-hidden":"true",children:v.map((X,Z)=>d.jsx("span",{"data-lit":b!==null&&E.day===Z,children:X},Z))}),d.jsxs("div",{className:"oa-heat-body",children:[d.jsx("div",{ref:_,className:"oa-heat-grid",role:"grid","aria-readonly":"true",tabIndex:0,"aria-label":e?"Hourly credit usage":"每小时点数用量","aria-activedescendant":b!==null?p+"-"+b:void 0,onPointerDown:G,onPointerMove:G,onPointerLeave:X=>{X.pointerType!=="touch"&&A(null)},onPointerCancel:()=>A(null),onFocus:X=>{X.target.matches(":focus-visible")&&A(u)},onBlur:()=>A(null),onKeyDown:q,children:v.map((X,Z)=>d.jsx("div",{role:"row",children:c.slice(Z*24,Z*24+24).map(({hour:Q,value:N,task:oe,tone:xe})=>{const ee=Z*24+Q;return d.jsx("div",{id:p+"-"+ee,role:"gridcell","aria-selected":b===ee,"data-lit":E.day===Z||E.hour===Q,"aria-label":[X,ai(Q),b0[+e][oe],oi(N,e),e?"Day total":"当日用量",oi(o.days[Z],e)].join(" "),style:{"--heat":l[xe]}},ee)})},Z))}),d.jsx("canvas",{className:"oa-heat-dust",ref:M,"aria-hidden":"true"}),d.jsx(Ed,{cell:E,data:o,en:e})]}),d.jsx("div",{className:"oa-heat-hours","aria-hidden":"true",children:Sd.map((X,Z)=>d.jsx("span",{"data-lit":b!==null&&E.hour===Z,children:Z%3===0?X:""},Z))})]}),d.jsxs("div",{className:"oa-heat-summary",children:[d.jsx("div",{children:e?ai(m)+" to "+ai(m+3)+" accounted for "+oi(f,e)+", "+ro(f,h)+" of the weekly total.":ai(m)+" 至 "+ai(m+3)+" 共使用 "+oi(f,e)+"，占七日用量的 "+ro(f,h)+"。"}),d.jsxs("div",{className:"oa-heat-scale",children:["0",d.jsx("i",{"aria-hidden":"true",style:{backgroundImage:"linear-gradient(to right,"+l.join(",")+")"}}),oi(o.high,e),d.jsx("span",{children:"UTC+8"})]})]})]})}const Cd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M190,115.31,217.21,89.7l.26-.26a36,36,0,0,0-50.91-50.91c-.09.08-.17.17-.26.26L140.69,66,60.1,36.71A12,12,0,0,0,47.52,39.5l-24,24A12,12,0,0,0,25.34,82l59.83,39.88L75,132H56a12,12,0,0,0-8.48,3.51l-24,24a12,12,0,0,0,4,19.62l35.23,14.1,14.06,35.14.09.22a12,12,0,0,0,19.76,3.7l23.81-23.81A12,12,0,0,0,124,200V181l10.13-10.13L174,230.65a12,12,0,0,0,18.47,1.83l24-24a12,12,0,0,0,2.79-12.59Zm-4.11,89.85L146,145.33a12,12,0,0,0-8.8-5.28A11.66,11.66,0,0,0,136,140a12,12,0,0,0-8.49,3.52l-24,24A12,12,0,0,0,100,176v19l-7.62,7.62-9.24-23.1a12,12,0,0,0-6.69-6.69l-23.1-9.24L61,156H80a12,12,0,0,0,8.48-3.51l24-24A12,12,0,0,0,110.66,110L50.84,70.12l8.24-8.25,80.83,29.39a12,12,0,0,0,12.84-3.05l30.89-32.82a12,12,0,0,1,17,17l-32.82,30.89a12,12,0,0,0-3.06,12.84l29.4,80.82Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M209,81l-33,31,32,88-24,24-48-72-24,24v24L88,224,72,184,32,168l24-24H80l24-24L32,72,56,48l88,32,31-33A24,24,0,0,1,209,81Z",opacity:"0.2"}),w.createElement("path",{d:"M185.33,114.21l29.14-27.43.17-.16a32,32,0,0,0-45.26-45.26l-.16.17L141.79,70.67l-83-30.2a8,8,0,0,0-8.39,1.86l-24,24a8,8,0,0,0,1.22,12.31l63.89,42.59L76.69,136H56a8,8,0,0,0-5.65,2.34l-24,24A8,8,0,0,0,29,175.42l36.82,14.73,14.7,36.75.06.16a8,8,0,0,0,13.18,2.47l23.87-23.88A8,8,0,0,0,120,200V179.31l14.76-14.76,42.59,63.89a8,8,0,0,0,12.31,1.22l24-24a8,8,0,0,0,1.86-8.39Zm-.07,97.23-42.59-63.89A8,8,0,0,0,136.8,144a7.09,7.09,0,0,0-.79,0,8,8,0,0,0-5.66,2.34l-24,24A8,8,0,0,0,104,176v20.69L90.93,209.76,79.43,181A8,8,0,0,0,75,176.57l-28.74-11.5L59.32,152H80a8,8,0,0,0,5.66-2.34l24-24a8,8,0,0,0-1.22-12.32L44.56,70.74l13.5-13.49,83.22,30.26a8,8,0,0,0,8.56-2l30.94-32.88A16,16,0,0,1,203.4,75.22l-32.87,30.94a8,8,0,0,0-2,8.56l30.26,83.22Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M215.52,197.26a8,8,0,0,1-1.86,8.39l-24,24A8,8,0,0,1,184,232a7.09,7.09,0,0,1-.79,0,8,8,0,0,1-5.87-3.52l-44.07-66.12L112,183.59V208a8,8,0,0,1-2.34,5.65s-14,14.06-15.88,15.88A7.91,7.91,0,0,1,91,231.41a8,8,0,0,1-10.41-4.35l-.06-.15-14.7-36.76L29,175.42a8,8,0,0,1-2.69-13.08l16-16A8,8,0,0,1,48,144H72.4l21.27-21.27L27.56,78.65a8,8,0,0,1-1.22-12.32l24-24a8,8,0,0,1,8.39-1.86l85.94,31.25L176.2,40.19a28,28,0,0,1,39.6,39.6l-31.53,31.53Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M183,113.65l30.1-28.32.13-.13A30,30,0,0,0,170.8,42.77l-.13.13L142.35,73,58.05,42.35a6,6,0,0,0-6.29,1.39l-24,24A6,6,0,0,0,28.67,77l65.92,43.94L77.52,138H56a6,6,0,0,0-4.24,1.76l-24,24a6,6,0,0,0,2,9.82l37.62,15,15,37.56,0,.12a6,6,0,0,0,7.81,3.27,5.94,5.94,0,0,0,2.07-1.41l23.91-23.91A6,6,0,0,0,118,200V178.48l17.07-17.07L179,227.33a6,6,0,0,0,9.23.91l24-24a6,6,0,0,0,1.39-6.29Zm1.94,100.93L141,148.66a6,6,0,0,0-4.4-2.64l-.59,0a6,6,0,0,0-4.24,1.76l-24,24A6,6,0,0,0,106,176v21.52L90.2,213.32,77.57,181.77a6,6,0,0,0-3.34-3.35L42.68,165.8,58.49,150H80a6,6,0,0,0,4.25-1.76l24-24a6,6,0,0,0-.92-9.23L41.42,71.06,57.54,54.93,142,85.63a6,6,0,0,0,6.42-1.53l31-32.9A18,18,0,0,1,204.8,76.66l-32.9,31a6,6,0,0,0-1.53,6.42l30.7,84.41Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M185.33,114.21l29.14-27.42.17-.17a32,32,0,0,0-45.26-45.26c0,.06-.11.11-.17.17L141.79,70.67l-83-30.2a8,8,0,0,0-8.39,1.86l-24,24a8,8,0,0,0,1.22,12.31l63.89,42.59L76.69,136H56a8,8,0,0,0-5.65,2.34l-24,24A8,8,0,0,0,29,175.42l36.82,14.73,14.7,36.75.06.16a8,8,0,0,0,13.18,2.47l23.87-23.88A8,8,0,0,0,120,200V179.31l14.76-14.76,42.59,63.89a8,8,0,0,0,12.31,1.22l24-24a8,8,0,0,0,1.86-8.39Zm-.07,97.23-42.59-63.88A8,8,0,0,0,136.8,144c-.27,0-.53,0-.79,0a8,8,0,0,0-5.66,2.35l-24,24A8,8,0,0,0,104,176v20.69L90.93,209.76,79.43,181A8,8,0,0,0,75,176.57l-28.74-11.5L59.32,152H80a8,8,0,0,0,5.66-2.34l24-24a8,8,0,0,0-1.22-12.32L44.56,70.74l13.5-13.49,83.22,30.26a8,8,0,0,0,8.56-2L180.78,52.6A16,16,0,0,1,203.4,75.23l-32.87,30.93a8,8,0,0,0-2,8.56l30.26,83.22Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M180.67,113.1l31.05-29.23.09-.08a28,28,0,0,0-39.6-39.6l-.08.09L142.9,75.33,57.37,44.23a4,4,0,0,0-4.2.93l-24,24a4,4,0,0,0,.61,6.16l68,45.29L78.35,140H56a4,4,0,0,0-2.83,1.18l-24,24a4,4,0,0,0,1.34,6.54l38.42,15.36,15.34,38.37,0,.09a4,4,0,0,0,6.59,1.23l23.93-23.93A4,4,0,0,0,116,200V177.65l19.38-19.38,45.29,67.95a4,4,0,0,0,6.16.61l24-24a4,4,0,0,0,.93-4.2Zm4,104.62-45.29-67.94A4,4,0,0,0,136.4,148l-.39,0a4,4,0,0,0-2.83,1.18l-24,24A4,4,0,0,0,108,176v22.34L89.47,216.88,75.72,182.51a4,4,0,0,0-2.23-2.23L39.12,166.53,57.66,148H80a4,4,0,0,0,2.83-1.17l24-24a4,4,0,0,0-.61-6.16L38.28,71.37,57,52.62l85.61,31.13a4,4,0,0,0,4.28-1l31-32.93A20,20,0,0,1,206.2,78.09l-32.93,31a4,4,0,0,0-1,4.28L203.38,199Z"}))]]),w0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:Cd}));w0.displayName="AirplaneTiltIcon";const Td=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224,196h-4V40a12,12,0,0,0-12-12H152a12,12,0,0,0-12,12V76H96A12,12,0,0,0,84,88v36H48a12,12,0,0,0-12,12v60H32a12,12,0,0,0,0,24H224a12,12,0,0,0,0-24ZM164,52h32V196H164Zm-56,48h32v96H108ZM60,148H84v48H60Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,40V208H152V40Z",opacity:"0.2"}),w.createElement("path",{d:"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224,202H214V40a6,6,0,0,0-6-6H152a6,6,0,0,0-6,6V82H96a6,6,0,0,0-6,6v42H48a6,6,0,0,0-6,6v66H32a6,6,0,0,0,0,12H224a6,6,0,0,0,0-12ZM158,46h44V202H158ZM102,94h44V202H102ZM54,142H90v60H54Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224,204H212V40a4,4,0,0,0-4-4H152a4,4,0,0,0-4,4V84H96a4,4,0,0,0-4,4v44H48a4,4,0,0,0-4,4v68H32a4,4,0,0,0,0,8H224a4,4,0,0,0,0-8ZM156,44h48V204H156ZM100,92h48V204H100ZM52,140H92v64H52Z"}))]]),E0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:Td}));E0.displayName="ChartBarIcon";const Rd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M180,232a12,12,0,0,1-12,12H88a12,12,0,0,1,0-24h80A12,12,0,0,1,180,232Zm40-128a91.51,91.51,0,0,1-35.17,72.35A12.26,12.26,0,0,0,180,186v2a20,20,0,0,1-20,20H96a20,20,0,0,1-20-20v-2a12,12,0,0,0-4.7-9.51A91.57,91.57,0,0,1,36,104.52C35.73,54.69,76,13.2,125.79,12A92,92,0,0,1,220,104Zm-24,0a68,68,0,0,0-69.65-68C89.56,36.88,59.8,67.55,60,104.38a67.71,67.71,0,0,0,26.1,53.19A35.87,35.87,0,0,1,100,184h56.1A36.13,36.13,0,0,1,170,157.49,67.68,67.68,0,0,0,196,104Zm-20.07-5.32a48.5,48.5,0,0,0-31.91-40,12,12,0,0,0-8,22.62,24.31,24.31,0,0,1,16.09,20,12,12,0,0,0,23.86-2.64Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,104a79.86,79.86,0,0,1-30.59,62.92A24.29,24.29,0,0,0,168,186v6a8,8,0,0,1-8,8H96a8,8,0,0,1-8-8v-6a24.11,24.11,0,0,0-9.3-19A79.87,79.87,0,0,1,48,104.45C47.76,61.09,82.72,25,126.07,24A80,80,0,0,1,208,104Z",opacity:"0.2"}),w.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-32.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M174,232a6,6,0,0,1-6,6H88a6,6,0,0,1,0-12h80A6,6,0,0,1,174,232Zm40-128a85.56,85.56,0,0,1-32.88,67.64A18.23,18.23,0,0,0,174,186v6a14,14,0,0,1-14,14H96a14,14,0,0,1-14-14v-6a18,18,0,0,0-7-14.23h0a85.59,85.59,0,0,1-33-67.24C41.74,57.91,79.39,19.12,125.93,18A86,86,0,0,1,214,104Zm-12,0a74,74,0,0,0-75.79-74C86.17,31,53.78,64.34,54,104.42a73.67,73.67,0,0,0,28.4,57.87A29.92,29.92,0,0,1,94,186v6a2,2,0,0,0,2,2h64a2,2,0,0,0,2-2v-6a30.18,30.18,0,0,1,11.7-23.78A73.59,73.59,0,0,0,202,104Zm-20.08-9A55.58,55.58,0,0,0,137,50.08a6,6,0,1,0-2,11.84C152.38,64.84,167.13,79.6,170.08,97a6,6,0,0,0,5.91,5,6.87,6.87,0,0,0,1-.08A6,6,0,0,0,181.92,95Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M172,232a4,4,0,0,1-4,4H88a4,4,0,0,1,0-8h80A4,4,0,0,1,172,232Zm40-128a83.59,83.59,0,0,1-32.11,66.06A20.2,20.2,0,0,0,172,186v6a12,12,0,0,1-12,12H96a12,12,0,0,1-12-12v-6a20,20,0,0,0-7.76-15.81A83.58,83.58,0,0,1,44,104.47C43.75,59,80.52,21.09,126,20a84,84,0,0,1,86,84Zm-8,0a76,76,0,0,0-77.83-76C85,29,51.77,63.27,52,104.43a75.62,75.62,0,0,0,29.17,59.43A28,28,0,0,1,92,186v6a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4v-6a28.14,28.14,0,0,1,10.94-22.2A75.62,75.62,0,0,0,204,104ZM136.66,52.06a4,4,0,0,0-1.32,7.88C153.53,63,169,78.45,172.06,96.67A4,4,0,0,0,176,100a3.88,3.88,0,0,0,.67-.06,4,4,0,0,0,3.27-4.61A53.51,53.51,0,0,0,136.66,52.06Z"}))]]),A0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:Rd}));A0.displayName="LightbulbIcon";function so({src:n,desktop:e=!1,children:t}){const i=Qe.useId();return d.jsxs(d.Fragment,{children:[d.jsx("defs",{children:d.jsx("clipPath",{id:i,children:t})}),d.jsx("image",{href:n,width:e?1440:390,height:e?1024:844,clipPath:"url(#"+i+")"})]})}const Ld=["Who are you?","Plan a trip for me","Translate a product brief","Organize my project notes","Summarize this report","Write a business email"],Pd=[["Write an email",qu],["Plan a weekend trip",w0],["Summarize a report",E0],["Review a proposal",A0]];function Dl({mobile:n=!1}){const e=n?195:844,t=n?[[68,516],[68,596]]:[[356,381],[1104,329],[380,635],[1104,693]],i=[["Polish writing","Make your writing flow naturally."],["Web search","Find answers with sources."],["Ask your library","Get answers from your files."],["Summarize files","Get a summary, then ask questions."]];return d.jsxs(d.Fragment,{children:[d.jsxs("g",{textAnchor:"middle",children:[d.jsx("text",{x:e,y:n?170:185,fill:"#4b5363",children:"Welcome to One AI"}),d.jsx("text",{x:e,y:n?209:236,fontWeight:"700",fontSize:n?22:38,letterSpacing:"-.035em",children:"What would you like to ask?"}),d.jsx("text",{x:e,y:n?437:773,fontWeight:"600",fill:"#0656ff",children:"Start a new chat"}),d.jsxs("text",{x:e,y:n?461:797,fill:"#596170",fontSize:"12",children:[n?"Tap":"Click"," the sphere to start a chat"]})]}),t.map(([r,s],a)=>d.jsxs("g",{children:[d.jsx("text",{x:r,y:s,fontSize:"16",fontWeight:"650",children:i[a][0]}),d.jsx("text",{x:r,y:s+28,fill:"#4b5363",children:i[a][1]})]},a)),d.jsx("text",{x:"76",y:n?717:835,fontWeight:"600",children:"Upgrade plan"}),d.jsx("text",{x:"76",y:n?739:857,fill:"#4b5363",fontSize:"12",children:"Unlock more AI tools"})]})}function Nd({web:n,phone:e}){return d.jsxs(d.Fragment,{children:[d.jsxs("svg",{role:"img","aria-label":"One AI home screen, desktop",className:"oa-ui oa-web oa-desktop",viewBox:"0 0 1440 1024",children:[d.jsxs("g",{fill:"white",fillOpacity:".4",stroke:"white",strokeOpacity:".6",children:[d.jsx("rect",{width:"248",height:"1024"}),d.jsx("rect",{x:"292",y:"24",width:"1104",height:"72",rx:"16"}),d.jsx("rect",{x:"16",y:"296",width:"216",height:"44",rx:"22"}),d.jsx("rect",{x:"16",y:"804",width:"216",height:"72",rx:"36"}),d.jsx("rect",{x:"334",y:"846",width:"1020",height:"128",rx:"24"})]}),d.jsx("rect",{x:"16",y:"96",width:"216",height:"44",rx:"22",fill:"#0556ff"}),d.jsx("rect",{x:"1140",y:"44",width:"112",height:"32",rx:"16",fill:"#d9edff"}),d.jsxs(so,{src:n,desktop:!0,children:[d.jsx("rect",{width:"246",height:"84"}),d.jsx("rect",{x:"20",y:"154",width:"33",height:"78"}),d.jsx("circle",{cx:"38",cy:"318",r:"12"}),d.jsx("circle",{cx:"48",cy:"840",r:"22"}),d.jsx("rect",{x:"22",y:"900",width:"29",height:"88"}),d.jsx("rect",{x:"190",y:"966",width:"24",height:"12"}),d.jsx("circle",{cx:"1164",cy:"60",r:"10"}),d.jsx("rect",{x:"1264",y:"26",width:"128",height:"68"}),d.jsx("circle",{cx:"842",cy:"534",r:"206"}),[[338,388],[1086,336],[362,642],[1086,700]].map(([t,i])=>d.jsx("circle",{cx:t,cy:i,r:"11"},t+i))]}),d.jsx("text",{x:"124",y:"124",fill:"white",textAnchor:"middle",fontWeight:"600",children:"New chat"}),d.jsx("text",{x:"58",y:"176",children:"Chat history"}),d.jsx("text",{x:"58",y:"220",children:"Personal library"}),d.jsx("text",{x:"16",y:"284",fontWeight:"600",children:"Recent chats"}),d.jsx("text",{x:"60",y:"323",fill:"#596170",children:"Search recent chats"}),Ld.map((t,i)=>d.jsx("text",{x:"24",y:372+i*52,children:t},t)),d.jsx("text",{x:"58",y:"920",children:"Invite and earn"}),d.jsx("text",{x:"54",y:"970",children:"Signed out"}),d.jsx("text",{x:"54",y:"989",fontSize:"12",fill:"#596170",children:"Profile"}),d.jsx("text",{x:"1180",y:"66",fontWeight:"600",children:"Upgrade"}),d.jsx(Dl,{}),d.jsx("text",{x:"358",y:"888",fontSize:"16",fontWeight:"650",children:"Try asking"}),Pd.map(([t,i],r)=>d.jsxs("g",{transform:"translate("+(358+r*249)+" 906)",children:[d.jsx("rect",{width:"226",height:"44",rx:"22",fill:"white",opacity:".65"}),d.jsx(i,{x:"22",y:"13",size:18,color:"#0556ff"}),d.jsx("text",{x:"50",y:"28",children:t})]},t))]}),d.jsxs("svg",{role:"img","aria-label":"One AI home screen, mobile",className:"oa-ui oa-web oa-mobile",viewBox:"0 0 390 844",children:[d.jsx("rect",{x:"16",y:"689",width:"358",height:"66",rx:"33",fill:"white",opacity:".72"}),d.jsxs(so,{src:e,children:[d.jsx("rect",{width:"390",height:"88"}),d.jsx("circle",{cx:"194",cy:"324",r:"93"}),d.jsx("rect",{x:"23",y:"496",width:"34",height:"120"}),d.jsx("rect",{x:"174",y:"656",width:"41",height:"14"}),d.jsx("circle",{cx:"48",cy:"722",r:"22"}),d.jsx("rect",{x:"125",y:"823",width:"140",height:"10"})]}),d.jsx(Dl,{mobile:!0})]})]})}const Id=["Check sign-up data","Calculate conversion rates","Find the largest drop","Check sign-up totals","Summarize findings"],Fd={thinkrun:{title:"Thinking…",detail:["Comparing conversion rates for each step","across both weeks."],rows:[296,336,376,468,508]},thinkbad:{title:"Analysis interrupted",detail:["Couldn’t load the data. The first two steps","have been saved."],rows:[300,344,388,464,504]},thinkend:{title:"Deep thinking",detail:["Form submissions fell from 90% to 75%,","a drop of 15 percentage points."],rows:[300,344,388,480,524]}};function Dd({stage:n}){const{title:e,detail:t,rows:i}=Fd[n],r=n==="thinkend",s=n==="thinkbad",a=s?"#ff7778":"#82adff";return d.jsxs(d.Fragment,{children:[d.jsx("text",{x:"44",y:"259",fontSize:"16",fontWeight:"650",children:e}),d.jsxs("text",{x:"334",y:"259",textAnchor:"end",fill:"#a6afbe",children:[r?5:2," / 5 complete"]}),d.jsx("path",{d:"M28 "+i[0]+"V"+i[4],stroke:"#2b3341"}),Id.map((o,l)=>{const c=l<2||r,u=c?"#f1f3f7":l===2?a:"#a6afbe",h=c?"Done":l===2?s?"Failed":"Running":s?"Skipped":"Pending";return d.jsxs("g",{transform:"translate(28 "+i[l]+")",children:[d.jsx("circle",{r:c||l===2?9:6,fill:c?"#0656ff":l===2&&s?a:"#171b22",stroke:c?"none":l===2?a:"#414855"}),c?d.jsx("path",{d:"M-4 0l3 3 5-6",fill:"none",stroke:"white",strokeWidth:"1.4"}):l===2&&(s?d.jsx("text",{y:"5",textAnchor:"middle",fill:"white",children:"!"}):d.jsx("circle",{r:"4",fill:a})),d.jsx("text",{x:"24",y:"5",fill:u,children:o}),d.jsx("text",{x:"308",y:"5",fill:c?"#a6afbe":u,textAnchor:"end",fontSize:"12",children:h})]},o)}),t.map((o,l)=>d.jsx("text",{x:"52",y:i[2]+36+l*22,fill:"#b0b8c5",children:o},o))]})}function Ud({src:n,stage:e,label:t}){const i=e==="thinkrun";return d.jsxs("svg",{role:"img","aria-label":t,className:"oa-ui oa-hand",viewBox:"0 0 390 844",children:[d.jsx("rect",{x:"80",y:"104",width:"278",height:"72",rx:"16",fill:"#242a33"}),d.jsx("rect",{x:"16",y:"630",width:"358",height:"156",rx:"16",fill:"#23262e"}),d.jsxs(so,{src:n,children:[d.jsx("rect",{width:"390",height:"88"}),d.jsx("rect",{x:"12",y:"189",width:"90",height:"33"}),d.jsx("rect",{x:"14",y:"240",width:"26",height:"26"}),i&&d.jsx("circle",{cx:"195",cy:"598",r:"20"}),d.jsx("circle",{cx:"40",cy:"664",r:"11"}),d.jsx("rect",{x:"28",y:"742",width:"113",height:"40"}),d.jsx("rect",{x:"283",y:"742",width:"80",height:"40"}),d.jsx("rect",{x:"135",y:"821",width:"120",height:"10"})]}),d.jsx("text",{x:"94",y:"126",children:"Compare sign-ups over two weeks."}),d.jsx("text",{x:"94",y:"146",children:"Where did conversion drop?"}),d.jsx("text",{x:"94",y:"166",children:"Suggest two things to check."}),d.jsx(Dd,{stage:e}),e==="thinkbad"&&d.jsxs(d.Fragment,{children:[d.jsx("text",{x:"16",y:"547",fill:"#b0b8c5",children:"Analysis failed. No credits used."}),d.jsx("rect",{x:"16",y:"564",width:"80",height:"44",rx:"22",fill:"#303641"}),d.jsx("text",{x:"56",y:"591",textAnchor:"middle",children:"Retry"})]}),e==="thinkend"&&d.jsxs(d.Fragment,{children:[d.jsx("text",{x:"16",y:"578",fontSize:"16",fontWeight:"650",children:"Fewer visitors submitted the form."}),d.jsx("text",{x:"16",y:"602",children:"Both weeks had 5,000 visitors. The drop from"}),d.jsx("text",{x:"16",y:"622",children:"90% to 75% meant 750 fewer submissions."})]}),d.jsx("text",{x:"58",y:"670",children:"Standard chat"}),d.jsx("text",{x:"32",y:"712",fontSize:"16",fill:"#b0b8c5",children:i?"Generating a response…":"Ask a follow-up…"}),i&&d.jsx("text",{x:"146",y:"767",fill:"#82adff",children:"Deep thinking"}),d.jsx("text",{x:"195",y:"808",fontSize:"12",textAnchor:"middle",fill:"#a6afbe",children:"One AI can make mistakes. Check important facts."})]})}const kd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",opacity:"0.2"}),w.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M202.83,197.17a4,4,0,0,1-5.66,5.66L128,133.66,58.83,202.83a4,4,0,0,1-5.66-5.66L122.34,128,53.17,58.83a4,4,0,0,1,5.66-5.66L128,122.34l69.17-69.17a4,4,0,1,1,5.66,5.66L133.66,128Z"}))]]),C0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:kd}));C0.displayName="XIcon";const Od=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M108,60A16,16,0,1,1,92,44,16,16,0,0,1,108,60Zm56,16a16,16,0,1,0-16-16A16,16,0,0,0,164,76ZM92,112a16,16,0,1,0,16,16A16,16,0,0,0,92,112Zm72,0a16,16,0,1,0,16,16A16,16,0,0,0,164,112ZM92,180a16,16,0,1,0,16,16A16,16,0,0,0,92,180Zm72,0a16,16,0,1,0,16,16A16,16,0,0,0,164,180Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,32V224a16,16,0,0,1-16,16H64a16,16,0,0,1-16-16V32A16,16,0,0,1,64,16H192A16,16,0,0,1,208,32Z",opacity:"0.2"}),w.createElement("path",{d:"M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M192,16H64A16,16,0,0,0,48,32V224a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V32A16,16,0,0,0,192,16ZM100,200a12,12,0,1,1,12-12A12,12,0,0,1,100,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,80Zm56,120a12,12,0,1,1,12-12A12,12,0,0,1,156,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,80Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M102,60A10,10,0,1,1,92,50,10,10,0,0,1,102,60Zm62,10a10,10,0,1,0-10-10A10,10,0,0,0,164,70ZM92,118a10,10,0,1,0,10,10A10,10,0,0,0,92,118Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,118ZM92,186a10,10,0,1,0,10,10A10,10,0,0,0,92,186Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,186Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M100,60a8,8,0,1,1-8-8A8,8,0,0,1,100,60Zm64,8a8,8,0,1,0-8-8A8,8,0,0,0,164,68ZM92,120a8,8,0,1,0,8,8A8,8,0,0,0,92,120Zm72,0a8,8,0,1,0,8,8A8,8,0,0,0,164,120ZM92,188a8,8,0,1,0,8,8A8,8,0,0,0,92,188Zm72,0a8,8,0,1,0,8,8A8,8,0,0,0,164,188Z"}))]]),T0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:Od}));T0.displayName="DotsSixVerticalIcon";const Bd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M221.66,90.34,192,120,136,64l29.66-29.66a8,8,0,0,1,11.31,0L221.66,79A8,8,0,0,1,221.66,90.34Z",opacity:"0.2"}),w.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M225.9,74.78,181.21,30.09a14,14,0,0,0-19.8,0L38.1,153.41a13.94,13.94,0,0,0-4.1,9.9V208a14,14,0,0,0,14,14H92.69a13.94,13.94,0,0,0,9.9-4.1L225.9,94.58a14,14,0,0,0,0-19.8ZM94.1,209.41a2,2,0,0,1-1.41.59H48a2,2,0,0,1-2-2V163.31a2,2,0,0,1,.59-1.41L136,72.48,183.51,120ZM217.41,86.1,192,111.51,144.49,64,169.9,38.58a2,2,0,0,1,2.83,0l44.68,44.69a2,2,0,0,1,0,2.83Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224.49,76.2,179.8,31.51a12,12,0,0,0-17,0L133.17,61.17h0L39.52,154.83A11.9,11.9,0,0,0,36,163.31V208a12,12,0,0,0,12,12H92.69a12,12,0,0,0,8.48-3.51L224.48,93.17a12,12,0,0,0,0-17Zm-129,134.63A4,4,0,0,1,92.69,212H48a4,4,0,0,1-4-4V163.31a4,4,0,0,1,1.17-2.83L136,69.65,186.34,120ZM218.83,87.51,192,114.34,141.66,64l26.82-26.83a4,4,0,0,1,5.66,0l44.69,44.68a4,4,0,0,1,0,5.66Z"}))]]),R0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:Bd}));R0.displayName="PencilSimpleIcon";const Hd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Z",opacity:"0.2"}),w.createElement("path",{d:"M205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M228.24,76.24l-128,128a6,6,0,0,1-8.48,0l-56-56a6,6,0,0,1,8.48-8.48L96,191.51,219.76,67.76a6,6,0,0,1,8.48,8.48Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M226.83,74.83l-128,128a4,4,0,0,1-5.66,0l-56-56a4,4,0,0,1,5.66-5.66L96,194.34,221.17,69.17a4,4,0,1,1,5.66,5.66Z"}))]]),ll=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:Hd}));ll.displayName="CheckIcon";const zd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M216.49,79.52l-56-56A12,12,0,0,0,152,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V88A12,12,0,0,0,216.49,79.52ZM160,57l23,23H160ZM60,212V44h76V92a12,12,0,0,0,12,12h48V212Zm112-80a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,132Zm0,40a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,172Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,88H152V32Z",opacity:"0.2"}),w.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,176H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm-8-56V44l44,44Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M212.24,83.76l-56-56A6,6,0,0,0,152,26H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V88A6,6,0,0,0,212.24,83.76ZM158,46.48,193.52,82H158ZM200,218H56a2,2,0,0,1-2-2V40a2,2,0,0,1,2-2h90V88a6,6,0,0,0,6,6h50V216A2,2,0,0,1,200,218Zm-34-82a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,136Zm0,32a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,168Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M210.83,85.17l-56-56A4,4,0,0,0,152,28H56A12,12,0,0,0,44,40V216a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V88A4,4,0,0,0,210.83,85.17ZM156,41.65,198.34,84H156ZM200,220H56a4,4,0,0,1-4-4V40a4,4,0,0,1,4-4h92V88a4,4,0,0,0,4,4h52V216A4,4,0,0,1,200,220Zm-36-84a4,4,0,0,1-4,4H96a4,4,0,0,1,0-8h64A4,4,0,0,1,164,136Zm0,32a4,4,0,0,1-4,4H96a4,4,0,0,1,0-8h64A4,4,0,0,1,164,168Z"}))]]),Er=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:zd}));Er.displayName="FileTextIcon";const Vd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z",opacity:"0.2"}),w.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M228.24,219.76l-51.38-51.38a86.15,86.15,0,1,0-8.48,8.48l51.38,51.38a6,6,0,0,0,8.48-8.48ZM38,112a74,74,0,1,1,74,74A74.09,74.09,0,0,1,38,112Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M226.83,221.17l-52.7-52.7a84.1,84.1,0,1,0-5.66,5.66l52.7,52.7a4,4,0,0,0,5.66-5.66ZM36,112a76,76,0,1,1,76,76A76.08,76.08,0,0,1,36,112Z"}))]]),ao=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:Vd}));ao.displayName="MagnifyingGlassIcon";const Gd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M250.73,210.63l-56-112a12,12,0,0,0-21.46,0l-20.52,41A84.2,84.2,0,0,1,114,126.22,107.48,107.48,0,0,0,139.33,68H160a12,12,0,0,0,0-24H108V32a12,12,0,0,0-24,0V44H32a12,12,0,0,0,0,24h83.13A83.69,83.69,0,0,1,96,110.35,84,84,0,0,1,83.6,91a12,12,0,1,0-21.81,10A107.55,107.55,0,0,0,78,126.24,83.54,83.54,0,0,1,32,140a12,12,0,0,0,0,24,107.47,107.47,0,0,0,64-21.07,108.4,108.4,0,0,0,45.39,19.44l-24.13,48.26a12,12,0,1,0,21.46,10.73L151.41,196h65.17l12.68,25.36a12,12,0,1,0,21.47-10.73ZM163.41,172,184,130.83,204.58,172Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M224,184H144l40-80ZM96,127.56h0A95.78,95.78,0,0,0,128,56H64A95.78,95.78,0,0,0,96,127.56Z",opacity:"0.2"}),w.createElement("path",{d:"M247.15,212.42l-56-112a8,8,0,0,0-14.31,0l-21.71,43.43A88,88,0,0,1,108,126.93,103.65,103.65,0,0,0,135.69,64H160a8,8,0,0,0,0-16H104V32a8,8,0,0,0-16,0V48H32a8,8,0,0,0,0,16h87.63A87.7,87.7,0,0,1,96,116.35a87.74,87.74,0,0,1-19-31,8,8,0,1,0-15.08,5.34A103.63,103.63,0,0,0,84,127a87.55,87.55,0,0,1-52,17,8,8,0,0,0,0,16,103.46,103.46,0,0,0,64-22.08,104.18,104.18,0,0,0,51.44,21.31l-26.6,53.19a8,8,0,0,0,14.31,7.16L148.94,192h70.11l13.79,27.58A8,8,0,0,0,240,224a8,8,0,0,0,7.15-11.58ZM156.94,176,184,121.89,211.05,176Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M160,129.89,175.06,160H144.94l6.36-12.7v0ZM224,48V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM207.16,188.42l-40-80a8,8,0,0,0-14.32,0L139.66,134.8a62.31,62.31,0,0,1-23.61-10A79.61,79.61,0,0,0,135.6,80H152a8,8,0,0,0,0-16H112V56a8,8,0,0,0-16,0v8H56a8,8,0,0,0,0,16h63.48a63.73,63.73,0,0,1-15.3,34.05,65.93,65.93,0,0,1-9-13.61,8,8,0,0,0-14.32,7.12,81.75,81.75,0,0,0,11.4,17.15A63.62,63.62,0,0,1,56,136a8,8,0,0,0,0,16,79.56,79.56,0,0,0,48.11-16.13,78.33,78.33,0,0,0,28.18,13.66l-19.45,38.89a8,8,0,0,0,14.32,7.16L136.94,176h46.12l9.78,19.58a8,8,0,1,0,14.32-7.16Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M245.37,213.32l-56-112a6,6,0,0,0-10.74,0l-22.3,44.6A90,90,0,0,1,105,127.19,101.73,101.73,0,0,0,133.82,62H160a6,6,0,0,0,0-12H102V32a6,6,0,0,0-12,0V50H32a6,6,0,0,0,0,12h89.79A89.71,89.71,0,0,1,96,119.23,89.81,89.81,0,0,1,75.11,86,6,6,0,1,0,63.8,90,101.66,101.66,0,0,0,87,127.2,89.56,89.56,0,0,1,32,146a6,6,0,0,0,0,12,101.55,101.55,0,0,0,64-22.63,102.11,102.11,0,0,0,54.53,22.17l-27.89,55.78a6,6,0,0,0,10.74,5.36L147.71,190h72.58l14.34,28.68A6,6,0,0,0,240,222a5.87,5.87,0,0,0,2.68-.64A6,6,0,0,0,245.37,213.32ZM153.71,178,184,117.42,214.29,178Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M247.15,212.42l-56-112a8,8,0,0,0-14.31,0l-21.71,43.43A88,88,0,0,1,108,126.93,103.65,103.65,0,0,0,135.69,64H160a8,8,0,0,0,0-16H104V32a8,8,0,0,0-16,0V48H32a8,8,0,0,0,0,16h87.63A87.76,87.76,0,0,1,96,116.35a87.74,87.74,0,0,1-19-31,8,8,0,1,0-15.08,5.34A103.63,103.63,0,0,0,84,127a87.55,87.55,0,0,1-52,17,8,8,0,0,0,0,16,103.46,103.46,0,0,0,64-22.08,104.18,104.18,0,0,0,51.44,21.31l-26.6,53.19a8,8,0,0,0,14.31,7.16L148.94,192h70.11l13.79,27.58A8,8,0,0,0,240,224a8,8,0,0,0,7.15-11.58ZM156.94,176,184,121.89,211.05,176Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M243.58,214.21l-56-112a4,4,0,0,0-7.16,0L157.55,148A92.05,92.05,0,0,1,102,127.36,99.68,99.68,0,0,0,131.91,60H160a4,4,0,0,0,0-8H100V32a4,4,0,0,0-8,0V52H32a4,4,0,0,0,0,8h91.91A91.8,91.8,0,0,1,96,122.05,92,92,0,0,1,73.23,86.67a4,4,0,1,0-7.54,2.66,99.59,99.59,0,0,0,24.3,38A91.59,91.59,0,0,1,32,148a4,4,0,0,0,0,8,99.54,99.54,0,0,0,64-23.21,100.09,100.09,0,0,0,57.66,23l-29.22,58.43a4,4,0,1,0,7.16,3.58L146.47,188h75.06l14.89,29.79A4,4,0,0,0,240,220a4.12,4.12,0,0,0,1.79-.42A4,4,0,0,0,243.58,214.21ZM150.47,180,184,112.94,217.53,180Z"}))]]),L0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:Gd}));L0.displayName="TranslateIcon";const jd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M200,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V40A20,20,0,0,0,200,20Zm-4,192H60V44H196ZM80,76A12,12,0,0,1,92,64h72a12,12,0,0,1,0,24H92A12,12,0,0,1,80,76Zm40,52a16,16,0,1,1-16-16A16,16,0,0,1,120,128Zm48,0a16,16,0,1,1-16-16A16,16,0,0,1,168,128Zm-48,48a16,16,0,1,1-16-16A16,16,0,0,1,120,176Zm48,0a16,16,0,1,1-16-16A16,16,0,0,1,168,176Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M176,64v48H80V64Z",opacity:"0.2"}),w.createElement("path",{d:"M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM88,200a12,12,0,1,1,12-12A12,12,0,0,1,88,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,88,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,128,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,128,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,168,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,168,160Zm16-56a8,8,0,0,1-8,8H80a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8h96a8,8,0,0,1,8,8Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M176,58H80a6,6,0,0,0-6,6v48a6,6,0,0,0,6,6h96a6,6,0,0,0,6-6V64A6,6,0,0,0,176,58Zm-6,48H86V70h84Zm30-80H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V40A14,14,0,0,0,200,26Zm2,190a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V40a2,2,0,0,1,2-2H200a2,2,0,0,1,2,2ZM98,148a10,10,0,1,1-10-10A10,10,0,0,1,98,148Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,138,148Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,178,148ZM98,188a10,10,0,1,1-10-10A10,10,0,0,1,98,188Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,138,188Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,178,188Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M176,60H80a4,4,0,0,0-4,4v48a4,4,0,0,0,4,4h96a4,4,0,0,0,4-4V64A4,4,0,0,0,176,60Zm-4,48H84V68h88Zm28-80H56A12,12,0,0,0,44,40V216a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V40A12,12,0,0,0,200,28Zm4,188a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V40a4,4,0,0,1,4-4H200a4,4,0,0,1,4,4ZM96,148a8,8,0,1,1-8-8A8,8,0,0,1,96,148Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,136,148Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,176,148ZM96,188a8,8,0,1,1-8-8A8,8,0,0,1,96,188Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,136,188Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,176,188Z"}))]]),P0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:jd}));P0.displayName="CalculatorIcon";const Wd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,44H160a43.86,43.86,0,0,0-32,13.85A43.86,43.86,0,0,0,96,44H24A12,12,0,0,0,12,56V200a12,12,0,0,0,12,12H96a20,20,0,0,1,20,20,12,12,0,0,0,24,0,20,20,0,0,1,20-20h72a12,12,0,0,0,12-12V56A12,12,0,0,0,232,44ZM96,188H36V68H96a20,20,0,0,1,20,20V192.81A43.79,43.79,0,0,0,96,188Zm124,0H160a43.71,43.71,0,0,0-20,4.83V88a20,20,0,0,1,20-20h60Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,56V200H160a32,32,0,0,0-32,32,32,32,0,0,0-32-32H24V56H96a32,32,0,0,1,32,32,32,32,0,0,1,32-32Z",opacity:"0.2"}),w.createElement("path",{d:"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,50H160a38,38,0,0,0-32,17.55A38,38,0,0,0,96,50H24a6,6,0,0,0-6,6V200a6,6,0,0,0,6,6H96a26,26,0,0,1,26,26,6,6,0,0,0,12,0,26,26,0,0,1,26-26h72a6,6,0,0,0,6-6V56A6,6,0,0,0,232,50ZM96,194H30V62H96a26,26,0,0,1,26,26V204.31A37.86,37.86,0,0,0,96,194Zm130,0H160a37.87,37.87,0,0,0-26,10.32V88a26,26,0,0,1,26-26h66Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M232,52H160a36,36,0,0,0-32,19.54A36,36,0,0,0,96,52H24a4,4,0,0,0-4,4V200a4,4,0,0,0,4,4H96a28,28,0,0,1,28,28,4,4,0,0,0,8,0,28,28,0,0,1,28-28h72a4,4,0,0,0,4-4V56A4,4,0,0,0,232,52ZM96,196H28V60H96a28,28,0,0,1,28,28V209.4A35.93,35.93,0,0,0,96,196Zm132,0H160a35.94,35.94,0,0,0-28,13.41V88a28,28,0,0,1,28-28h68Z"}))]]),N0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:Wd}));N0.displayName="BookOpenIcon";const Zd=new Map([["bold",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,28H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28Zm-4,24v63.72L186.14,97.86a20,20,0,0,0-28.28,0L52,203.72V52ZM85.66,204,172,117.66l32,32V204ZM76,96a20,20,0,1,1,20,20A20,20,0,0,1,76,96Z"}))],["duotone",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,40H48a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8h8.69L166.34,106.34a8,8,0,0,1,11.32,0L216,144.69V48A8,8,0,0,0,208,40ZM96,112a16,16,0,1,1,16-16A16,16,0,0,1,96,112Z",opacity:"0.2"}),w.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM208,208H76l96-96,36,36v60ZM96,120A24,24,0,1,0,72,96,24,24,0,0,0,96,120Zm0-32a8,8,0,1,1-8,8A8,8,0,0,1,96,88Z"}))],["fill",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM80,96a16,16,0,1,1,16,16A16,16,0,0,1,80,96Z"}))],["light",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM46,208V48a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2v82.2l-28.1-28.1a14,14,0,0,0-19.8,0L54.2,210H48A2,2,0,0,1,46,208Zm162,2H71.17l99.41-99.41a2,2,0,0,1,2.83,0L210,147.17V208A2,2,0,0,1,208,210ZM96,118A22,22,0,1,0,74,96,22,22,0,0,0,96,118Zm0-32A10,10,0,1,1,86,96,10,10,0,0,1,96,86Z"}))],["regular",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM208,208H76l96-96,36,36v60ZM96,120A24,24,0,1,0,72,96,24,24,0,0,0,96,120Zm0-32a8,8,0,1,1-8,8A8,8,0,0,1,96,88Z"}))],["thin",w.createElement(w.Fragment,null,w.createElement("path",{d:"M208,36H48A12,12,0,0,0,36,48V208a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V48A12,12,0,0,0,208,36ZM44,208V48a4,4,0,0,1,4-4H208a4,4,0,0,1,4,4v87l-31.51-31.52a12,12,0,0,0-17,0L55,212H48A4,4,0,0,1,44,208Zm164,4H66.34L169.17,109.17a4,4,0,0,1,5.66,0L212,146.34V208A4,4,0,0,1,208,212ZM96,116A20,20,0,1,0,76,96,20,20,0,0,0,96,116Zm0-32A12,12,0,1,1,84,96,12,12,0,0,1,96,84Z"}))]]),I0=w.forwardRef((n,e)=>w.createElement(Nt,{ref:e,...n,weights:Zd}));I0.displayName="ImageSquareIcon";const cl="/mimo_portfolio/assets/oneai-i4bBvFH1.svg",qd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20168%20216'%20width='336'%20height='432'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%236aafe0'/%3e%3cstop%20offset='.32'%20stop-color='%23d8e7e9'/%3e%3cstop%20offset='.65'%20stop-color='%23fff4d9'/%3e%3cstop%20offset='1'%20stop-color='%23ffdfbd'/%3e%3c/linearGradient%3e%3clinearGradient%20id='lake'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%235eb9db'/%3e%3cstop%20offset='.68'%20stop-color='%231147b4'/%3e%3cstop%20offset='1'%20stop-color='%23062d83'/%3e%3c/linearGradient%3e%3cpattern%20id='print'%20width='2.2'%20height='3.4'%20patternUnits='userSpaceOnUse'%3e%3cpath%20stroke='%23051e74'%20stroke-width='.55'%20d='M0%20.4h3'/%3e%3c/pattern%3e%3c/defs%3e%3cpath%20fill='url(%23sky)'%20d='M0%200h168v165H0z'/%3e%3ccircle%20cx='115'%20cy='62'%20r='35.5'%20fill='%23fb442d'/%3e%3cg%20fill='%23fff7e5'%3e%3cpath%20d='M-2%2060h28l-13%202h27l-4%201H-2zM168%2070h-38l9%201h-17l46%202zM169%2080h-48l18%202h-24l54%202z'/%3e%3cpath%20d='M31%2026h50l-25%201.4H18zm133-8h-26l31-2zM0%2092l32-1-6%202h15l-41%202z'/%3e%3c/g%3e%3cpath%20fill='%23698fce'%20d='M0%20122l46-19%2025%207%2034-2%2013-4%205%201%2022-7%209%202%2017-5v69H0z'/%3e%3cpath%20fill='%23083498'%20d='M-3%20110C14%20104%2035%2087%2051%2069l6%201%204-2%206%201%206-1c21%2023%2041%2040%2065%2050l34%2014v23H-3z'/%3e%3cpath%20fill='%231262d5'%20d='M57%2074L11%20123l19-10L0%20140l59-17-10%2011%2019-3%201-32%2010%2016-3-27%2023%2024%2027%2012-19-13%2020%207L68%2072z'/%3e%3cpath%20fill='%23fffbe9'%20d='M-1%20111C18%20101%2034%2087%2051%2069l6%201%204-2%206%201%206-1q22%2027%2052%2045l-20-9%207%207-23-16%202%205-12-11%205%2011-14-17%204%2015-5-7-4%2015-1-22-9%2010%203-9-15%2020%203-10-17%2014%207-10-23%2014%208-10z'/%3e%3cpath%20fill='%238dc6e7'%20d='M60%2071l-8%2014%209-9-2%205%207-7%207%208-3-9%2010%208-7-11-9%201zM2%20118l26-16-10%2011zm90-22%2021%2011-12-4z'/%3e%3cg%20fill='none'%20stroke='%238bbfed'%20stroke-width='1.1'%3e%3cpath%20d='M59%2091l-26%2034m22-23-4%209-13%2012m30-21%205%2022m8-28%208%2016-5-5%208%2014m3-14%2021%2014m-82-18L8%20123'/%3e%3c/g%3e%3cpath%20fill='%23132467'%20d='M0%20132l14-4%2016%201%2015-5%2018%204%2010-4%2019%201%206-4%2021%209%2019-4%2031-15v46H0z'/%3e%3cpath%20fill='%23337fd5'%20d='M0%20121l24%208%2011-1%2013%205%2024%203%2018-2%2011-4%2010%202%2024-5%206%202%2027-8v34H0z'/%3e%3cpath%20fill='%23071f5e'%20d='M0%20131l7%202%202-5%202%206%204-2%2014%204%202-3%202%204%207%201%202-3%202%204%2028%204%2027-1%2013-4%208%201%208-4%2010%201%203-5%202%202%208-4%202-7%202%205%207-1%202-7%204%202v32H0z'/%3e%3cpath%20d='M0%20147h168v69H0z'%20fill='url(%23lake)'/%3e%3cg%20fill='%23fff8dd'%3e%3cpath%20d='M-2%20148h169l-35%201-85%20.7zm6%204%2076-1-10%202zm143%200%2023-1v2zM0%20157l38-1-13%202zm43%200%2049-1%2013%201zm41%207%2050-1-19%202zm-73%202%2057-2-17%202zm9%2010%2044-3-7%202zm-21%205%2033-2-17%202zm56%201%2033-1-13%201zm55-6%2056-2-11%202zm-31%2011%2054-2-29%202zm-77%203%2032-1-16%202z'/%3e%3cpath%20d='M0%20154l11%201H0zm35%207%2025-2%206%202zm49%2010%208-1%2037-1-7%202zm55-6%2028-2v1zm-14%2015%2019-2%2015%201zm-88%201%2010-2h12zm-33-9%2021-2H5z'/%3e%3c/g%3e%3cpath%20d='M0%200h168v216H0z'%20fill='url(%23print)'%20opacity='.22'/%3e%3cpath%20fill='%23fffbe2'%20d='M116%20161l-18-1q13-10%2018-28zm2-15%207%2015-7-1z'/%3e%3cpath%20fill='%230c214d'%20d='M117%20129h1v34h-1zm-23%2033%2040-1-8%205h-24z'/%3e%3cpath%20fill='%23fa6139'%20d='M118%20130l10%203-10%201z'/%3e%3cpath%20stroke='%23d7ecf8'%20d='M96%20167h42m-34%205h22m-21%206h9'/%3e%3cpath%20fill='%23071e62'%20d='M10%2043q10-2%2016%204%203-8%2011-10-7%205-10%2014-5-6-17-8zm22-11q7-1%2012%203%204-5%209-6-7%204-9%209-6-5-12-6z'/%3e%3cpath%20fill='none'%20stroke='%23fff6dd'%20stroke-width='1.1'%20d='M105%20199q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200'/%3e%3c/svg%3e",Xd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20168%20216'%20width='336'%20height='432'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%2394cae7'/%3e%3cstop%20offset='.46'%20stop-color='%23fff5df'/%3e%3cstop%20offset='1'%20stop-color='%23ffd5a9'/%3e%3c/linearGradient%3e%3clinearGradient%20id='sea'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%232b93de'/%3e%3cstop%20offset='.55'%20stop-color='%231147b4'/%3e%3cstop%20offset='1'%20stop-color='%23062d83'/%3e%3c/linearGradient%3e%3cpattern%20id='lines'%20width='3'%20height='3.4'%20patternUnits='userSpaceOnUse'%3e%3cpath%20stroke='%23062669'%20stroke-width='.55'%20d='M0%20.4h3'/%3e%3c/pattern%3e%3cpath%20id='swell'%20d='M-8%20151q34-17%2091-1t98-5'/%3e%3c/defs%3e%3cpath%20fill='url(%23sky)'%20d='M0%200h168v171H0z'/%3e%3ccircle%20cx='90'%20cy='88'%20r='54'%20fill='%23fc492e'/%3e%3cpath%20d='M-4%2043h20l-7%202h24l-4%201H-4zm168-18h-64l19-2h51zm4%208h-50l19%202h35zm1%2021h-31l36-2zM0%2086h64L0%2089zm0%2013h39l-9%201h29l-59%202zm168%2018h-47l47%202z'%20fill='%23fff9e9'/%3e%3cpath%20d='M0%200h168v166H0z'%20fill='url(%23lines)'%20opacity='.19'/%3e%3cpath%20fill='%237eafdc'%20d='M0%20134c51%207%20100%2020%20168-2v58H0z'/%3e%3cpath%20fill='%23fff9e9'%20d='M0%20140c54-21%20118%2032%20168-10v56H0z'/%3e%3cpath%20fill='url(%23sea)'%20d='M0%20143q34-14%2090%203t80-12v82H0z'/%3e%3cg%20fill='none'%20stroke='%23fff5dc'%20stroke-width='1.45'%3e%3cuse%20href='%23swell'/%3e%3cuse%20href='%23swell'%20y='6'/%3e%3cuse%20href='%23swell'%20y='12'/%3e%3cuse%20href='%23swell'%20y='18'/%3e%3cuse%20href='%23swell'%20y='24'/%3e%3cuse%20href='%23swell'%20y='30'/%3e%3c/g%3e%3cpath%20fill='%2306287e'%20d='M0%20176c46-4%20118%2026%20168-20v39H0z'/%3e%3cpath%20stroke='%235bb8ef'%20d='M0%20178q119%2024%20170-16M31%20186q94%2010%20145-18'%20fill='none'/%3e%3c!--%20The%20two%20points%20of%20the%20tail,%20the%20far%20wing,%20then%20the%20white%20breast.%20--%3e%3cpath%20fill='%230a2157'%20d='M90%2093c36-3%2043%2022%2062%2059-16-7-26-18-33-25l3%207-13-11%203%207-14-12%202%206-22-12z'/%3e%3cpath%20fill='%231961c3'%20d='M94%20102q37%2013%2053%2044l-22-23%202%206z'/%3e%3cpath%20fill='%23061c58'%20d='M100%2079c10-2%2011-17%2027-15q9%201%2013%207l15%201-14%206c-8%2023-48%2034-76%2037q-25%2020-45%2043l19-38-31%207q28-11%2052-26z'/%3e%3cpath%20fill='%231958bc'%20d='M8%20127l52-26%2029-4q-45%2019-81%2030zm32%201%2035-20-23%205-15%2013z'/%3e%3cpath%20fill='%23fffaeb'%20d='M63%20113q37-11%2052-32l23-7c-11%2029-56%2037-75%2039z'/%3e%3cpath%20fill='%23fd5130'%20d='M126%2081q6-5%2015-6-1%206-9%2013z'/%3e%3cpath%20fill='%23fff2cf'%20d='M126%2068l9%202-6%203z'/%3e%3ccircle%20cx='130'%20cy='70.5'%20r='1.25'%20fill='%23141d2b'/%3e%3cpath%20fill='%23061d56'%20d='M108%2088C88%2041%2054%2025%206%2014q15%2014%2039%2024L26%2034l26%2014-17-3Q47%2055%2064%2060L48%2058l20%2011-13-1%2015%209-10-1%209%209-7-1%209%209-6-1%207%208-2%206q24-2%2038-18z'/%3e%3cpath%20fill='%23185abb'%20d='M20%2020C69%2033%2099%2067%20104%2085L93%2092%2070%2063l14%207-26-23%2017%208Q58%2036%2020%2020z'/%3e%3cpath%20fill='none'%20stroke='%2385bdec'%20stroke-width='1.45'%20d='M23%2022q55%2019%2074%2056M41%2039l29%2015M50%2052l20%209m-11%204%2017%208m-11%204%2015%207m-10%202%2011%205M123%20112l16%2021'/%3e%3cpath%20fill='%23fffae2'%20d='M62%20105l-8%206%205-1%208-6zm-9%205-9%205%203%201%2010-6z'/%3e%3cpath%20fill='none'%20stroke='%23fff6dd'%20stroke-width='1.1'%20d='M105%20199q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200'/%3e%3c/svg%3e",Yd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20208%20116'%20width='416'%20height='232'%20color='%23132f62'%3e%3cdefs%3e%3cpath%20id='tide'%20d='M109%2037c17%200%2021-11%2039-11%2019%200%2023%2011%2040%2011%207%200%2013-2%2018-5'/%3e%3cpattern%20id='dry'%20width='29'%20height='37'%20patternUnits='userSpaceOnUse'%3e%3cpath%20fill='white'%20d='M0%200h29v37H0z'/%3e%3cpath%20stroke='black'%20stroke-width='1.25'%20d='M5%201v2m4%203h2m9-3h1m3%2017h3m-9%203h1m-7%209l-2-1M7%2017h1m12-5h2m0%2022h2M1%2025h2'/%3e%3c/pattern%3e%3cmask%20id='ink'%3e%3crect%20width='100%25'%20height='100%25'%20fill='url(%23dry)'/%3e%3c/mask%3e%3c/defs%3e%3cg%20mask='url(%23ink)'%3e%3cg%20stroke='currentColor'%20fill='none'%3e%3ccircle%20cx='58'%20cy='58'%20r='54'%20stroke-width='3'%20stroke-dasharray='120%201%2049%202%208%201%2075%201%205%202%2060'/%3e%3ccircle%20cx='58'%20cy='58'%20r='49.8'%20stroke-width='1.15'/%3e%3ccircle%20cx='58'%20cy='58'%20r='30.2'%20stroke-width='1.85'%20stroke-dasharray='64%201%2091%202%206%201%2070'/%3e%3cg%20stroke-width='2.4'%20stroke-linecap='round'%3e%3cuse%20href='%23tide'/%3e%3cuse%20href='%23tide'%20x='3'%20y='10'/%3e%3cuse%20href='%23tide'%20x='3'%20y='20'/%3e%3cuse%20href='%23tide'%20x='2'%20y='30'/%3e%3cuse%20href='%23tide'%20y='40'/%3e%3c/g%3e%3cpath%20stroke-width='3.4'%20stroke-linejoin='round'%20d='M38%2045.5h40v25H38zM38%2046l20%2015%2020-15m-27%2010L38%2070m27-14%2013%2014'/%3e%3c/g%3e%3cg%20fill='currentColor'%3e%3ccircle%20cx='18'%20cy='58'%20r='3.2'/%3e%3ccircle%20cx='98'%20cy='58'%20r='3.2'/%3e%3c!--%20Radial%20lettering%20stays%20identical%20in%20the%20offline%20edition.%20--%3e%3cg%20transform='translate(58%2058)'%20fill='none'%20stroke='currentColor'%20stroke-width='2.65'%20stroke-linecap='square'%3e%3cellipse%20transform='rotate(-44)'%20cy='-40'%20rx='4.7'%20ry='5.9'/%3e%3cpath%20transform='rotate(-22)'%20d='M-4-35v-10h.4L4-35v-10'/%3e%3cpath%20d='M3-45h-7v10h7m-6-5h5'/%3e%3cpath%20transform='rotate(25)'%20d='M-4.5-35l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(42)'%20d='M0-45v10'/%3e%3cpath%20transform='rotate(58)'%20d='M-4.5%2045l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(43)'%20d='M0%2035v10'/%3e%3cpath%20transform='rotate(28)'%20d='M-4%2045V35h5a3%203%200%200%201%200%206h-5m5%200%203%204'/%3e%3cpath%20transform='rotate(-2)'%20d='M-5%2045V35l5%207%205-7v10'/%3e%3cpath%20transform='rotate(-24)'%20d='M-4.5%2045l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(-39)'%20d='M0%2035v10'/%3e%3cpath%20transform='rotate(-54)'%20d='M-3%2035v10h6'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e",$d="/mimo_portfolio/assets/room-cherry-JFiKGeKO.png",Kd=Object.assign({"./oneai/story/ahome.webp":$u,"./oneai/story/clock.webp":Ku,"./oneai/story/home.webp":Ju,"./oneai/story/library-generated.webp":Qu,"./oneai/story/listening-study.webp":ed,"./oneai/story/room-original.webp":td,"./oneai/story/thinkbad.webp":nd,"./oneai/story/thinkend.webp":id,"./oneai/story/thinkrun.webp":rd,"./oneai/story/traveltype.webp":sd}),Zs=Qe.createContext(!1),F0=[["OneAI","OneAI"],["对话首页","Starting a chat"],["意图澄清","Clarifying intent"],["深度思考","Deep thinking"],["功能选择","Choosing a tool"],["语音输入","Voice input"],["附件问答","Attachments"],["写作与翻译","Writing & translation"],["编辑与重新生成","Editing & retrying"],["对话生图","Image generation"],["AI 修图","Photo editing"],["拍题答疑与联网问答","Solving & research"],["个人知识库","Personal library"],["历史对话","Chat history"],["会员订阅","Membership"],["七日用量","7-day usage"],["佣金钱包","Commission wallet"],["OneAI","OneAI"]],Yi=n=>Kd["./oneai/story/"+n+".webp"];function Mi({asset:n,alt:e="",className:t=""}){const i=w.useContext(Zs);return d.jsx("img",{className:t,src:Yi(n),alt:Array.isArray(e)?e[+i]:e,loading:"lazy",decoding:"async",draggable:"false"})}const ul=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function qs(n){const e=Qe.useRef(null);function t(r){const s=e.current;if(!s||r.pointerId!==s.id)return;const a=r.clientX-s.x,o=r.clientY-s.y;if(!s.horizontal&&Math.abs(a)>6&&Math.abs(a)>Math.abs(o)*1.25&&(s.horizontal=!0,r.currentTarget.setPointerCapture(s.id),r.currentTarget.dataset.dragging="true"),!s.horizontal)return;s.dx=a;const l=Math.max(-1,Math.min(1,a/s.width));r.currentTarget.style.setProperty("--pull",l)}function i(r){const s=e.current;if(!s||r.pointerId!==s.id)return;const a=r.currentTarget;e.current=null,r.type==="pointerup"&&s.horizontal&&Math.abs(s.dx)>Math.min(44,s.width*.16)&&n(s.dx<0?1:-1),delete a.dataset.dragging,a.style.removeProperty("--pull")}return{onPointerDown(r){!r.isPrimary||r.button!==0||r.target.closest("button")||(e.current={x:r.clientX,y:r.clientY,id:r.pointerId,width:r.currentTarget.clientWidth,dx:0})},onPointerMove:t,onPointerUp:i,onPointerCancel:i,onLostPointerCapture(r){r.target===r.currentTarget&&i(r)},onPointerLeave(r){var s;(s=e.current)!=null&&s.horizontal||i(r)},onKeyDown(r){r.key!=="ArrowRight"&&r.key!=="ArrowLeft"||(r.preventDefault(),n(r.key==="ArrowLeft"?-1:1))}}}const In=Qe.createContext({chapter:0,quiet:!1});function Jd(n){const[e,t]=w.useState(()=>({chapter:0,quiet:ul(),dialVisible:!1}));return Qe.useLayoutEffect(()=>ld(n.current,(i,r,s)=>{t(a=>a.chapter===i&&a.quiet===r&&a.dialVisible===s?a:{chapter:i,quiet:r,dialVisible:s})}),[n]),e}function zr(n,e,t=0){const{chapter:i,quiet:r}=w.useContext(In),[s,a]=w.useState(0),[o,l]=w.useState(null),c=i===n&&o===null&&!r,u=e.length,h=e[s];return Qe.useEffect(()=>{if(!c||!h)return;const f=setTimeout(()=>a(m=>(m+1)%u),h);return()=>clearTimeout(f)},[c,h,u,s]),[o??(r?t:s),l,c,r]}function dl({text:n,playing:e=!0,ms:t,caret:i=!0}){const[r,s]=w.useState(0),{quiet:a}=w.useContext(In);return Qe.useEffect(()=>{if(!e&&r===0||a||r>=n.length)return;const o=setTimeout(()=>s(l=>l+1),t);return()=>clearTimeout(o)},[r,n,t,e,a]),d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"oa-sr",children:n}),d.jsx("span",{"aria-hidden":"true",className:i?"oa-typed":"",children:a?n:n.slice(0,r)})]})}function St({n,name:e,children:t,...i}){const r=w.useContext(Zs);return d.jsx("section",{className:"oa-page oa-"+e,"data-chapter":n,tabIndex:-1,"aria-label":F0[n-1][+r],...i,children:t})}function Rn({n}){const e=w.useContext(Zs);return d.jsx("h2",{className:"oa-title",children:F0[n-1][+e]})}function Qd({en:n}){return d.jsx("section",{className:"case-intro oa-intro","data-chapter":"1",children:d.jsxs("div",{className:"oa-lede",children:[d.jsx("h1",{tabIndex:-1,"aria-label":"OneAI",children:d.jsx("img",{src:cl,alt:"One AI",className:"oa-mark"})}),d.jsxs("div",{className:"oa-credit",children:[n?"Product & interaction design":"产品与交互设计",d.jsx("span",{children:"Web   /   H5   /   App"})]})]})})}function eh({en:n}){return d.jsx(St,{n:2,name:"home",children:d.jsx("div",{className:"oa-home-pair",children:n?d.jsx(Nd,{web:Yi("home"),phone:Yi("ahome")}):d.jsxs("picture",{children:[d.jsx("source",{media:"(max-width: 740px)",srcSet:Yi("ahome")}),d.jsx(Mi,{className:"oa-web",asset:"home",alt:"One AI 对话首页"})]})})})}const Ul=[[3,9,3],[5,20,5],[10,40,10]],Lr=[15,30,60],oa=[["复习","Review","回顾昨天的内容","Review yesterday’s work"],["练习","Practice","完成一个练习","Complete an exercise"],["总结","Recap","记录今天的难点","Note what was difficult"]],Fr=n=>(n%3+3)%3;function th({en:n,position:e,change:t}){const i=Qe.useRef(null),[r,s]=w.useState(null),a=Fr(e);function o(u){if(!u.isPrimary||u.button!==0)return;const h=u.currentTarget.getBoundingClientRect();i.current={x:u.clientX,id:u.pointerId,w:h.width,left:u.clientX-h.left<h.width*.29},u.currentTarget.setPointerCapture(u.pointerId),s(0)}function l(u){const h=i.current;(h==null?void 0:h.id)===u.pointerId&&s(Math.max(-1,Math.min(1,(h.x-u.clientX)/(.38*h.w))))}function c(u){const h=i.current;if((h==null?void 0:h.id)!==u.pointerId||(i.current=null,s(null),u.type!=="pointerup"))return;const f=h.x-u.clientX;Math.abs(f)>h.w*.085?t(Math.sign(f)):Math.abs(f)<7&&t(h.left?-1:1)}return d.jsx("div",{className:"oa-daily",role:"slider",tabIndex:0,"aria-label":n?"Minutes per day":"每天学习时长","aria-valuemin":15,"aria-valuemax":60,"aria-valuenow":Lr[a],"aria-valuetext":Lr[a]+(n?" min":" 分钟"),"data-dragging":r!==null,onPointerDown:o,onPointerMove:l,onPointerUp:c,onLostPointerCapture:c,onPointerCancel:c,onKeyDown:u=>{const h={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,Home:-a,End:2-a," ":1,Enter:1}[u.key];h!==void 0&&(u.preventDefault(),h&&t(h))},children:[-2,-1,0,1,2].map(u=>{const h=u-(r||0),f=Math.min(1,Math.abs(h));return d.jsx("span",{"aria-hidden":"true",style:{transform:"translateX("+h*38+"%) scale("+(1-.64*f)+")",opacity:Math.max(0,1-.66*Math.abs(h))},children:Lr[Fr(e+u)]},e+u)})})}function nh(n,e,t){const{quiet:i,dialVisible:r}=w.useContext(In),s=Qe.useRef(e),a=Qe.useRef(0);Qe.useLayoutEffect(()=>{const o=n.current;function l(v){a.current=v,o.style.setProperty("--oa-sweep",v.toFixed(5))}if(t||i){l(1);return}const c=r&&e!==s.current?0:a.current,u=r?1:0;if(s.current=e,l(c),c===u)return;const h=(u?1120:650)*Math.sqrt(Math.abs(u-c)),f=performance.now();let m;function x(v){const g=Math.min(1,Math.max(0,(v-f)/h)),p=1-(1-g)**2*(1+1.35*g);l(c+(u-c)*p),g<1&&(m=requestAnimationFrame(x))}return m=requestAnimationFrame(x),()=>cancelAnimationFrame(m)},[n,e,t,r,i])}function ih({en:n}){const[e,t]=w.useState(1),[i,r]=w.useState(15),s=Fr(e),a=Lr[s],o=Ul[s],l=p=>p<o[0]?0:p<a-o[2]?1:2,c=l(i),u=Qe.useRef(null),[h,f]=w.useState(!1);nh(u,a+"-"+c,h);function m(p){const M=Fr(e+p),_=Lr[M]/a,y=Ul[M],L=y.slice(0,c).reduce((A,C)=>A+C,0);r(Math.max(L,Math.min(L+y[c]-1,Math.floor((i+.5)*_)))),t(e+p)}function x(p){const M=u.current;if(!M.hasPointerCapture(p.pointerId)&&p.type!=="pointerdown")return;const _=M.getBoundingClientRect(),y=p.clientX-_.left-_.width/2,L=p.clientY-_.top-_.height/2;Math.hypot(y,L)<_.width*.12||r(Math.floor((Math.atan2(y,-L)/(2*Math.PI)+1)%1*a))}function v(p){r(Math.floor([o[0]/2,a/2,a-o[2]/2][p]))}function g(p){const M={ArrowLeft:i-1,ArrowDown:i-1,ArrowRight:i+1,ArrowUp:i+1,Home:0,End:a-1}[p.key];M!==void 0&&(p.preventDefault(),r((M+a)%a))}return d.jsxs(St,{n:3,name:"intent",children:[d.jsxs("div",{className:"oa-schedule",children:[d.jsxs("h2",{children:[n?"Weekly study plan":"一周学习计划",d.jsx("span",{children:n?"min / day":"分钟 / 天"})]}),d.jsx(th,{en:n,position:e,change:m}),d.jsx("div",{className:"oa-study-key",children:oa.map(([p,M],_)=>d.jsxs("button",{type:"button","aria-pressed":c===_,onClick:()=>v(_),onPointerEnter:y=>{y.pointerType==="mouse"&&v(_)},children:[d.jsxs("span",{className:"oa-turn",children:[String(o[_]).padStart(2,"0"),"′"]},o[_]),n?M:p]},p))})]}),d.jsxs("div",{className:"oa-dial",ref:u,role:"slider",tabIndex:0,"aria-label":n?"Explore the study plan by minute":"按分钟查看学习计划","aria-valuemin":1,"aria-valuemax":a,"aria-valuenow":i+1,"aria-valuetext":i+1+(n?" min · ":" 分钟 · ")+oa[c][+n],onKeyDown:g,onPointerDown:p=>{!p.isPrimary||p.button!==0||(p.currentTarget.setPointerCapture(p.pointerId),f(!0),x(p))},onPointerMove:x,onLostPointerCapture:()=>f(!1),children:[d.jsxs("svg",{viewBox:"0 0 400 400","aria-hidden":"true",style:{"--tick-width":720/a+"px"},children:[d.jsx("g",{children:Array.from({length:a},(p,M)=>d.jsx("line",{x1:"200",x2:"200",y1:"26",y2:"71",transform:"rotate("+(M+.5)*360/a+" 200 200)",pathLength:"1","data-on":l(M)===c,"data-minute":M===i,style:{"--tick":M/a}},M))},a),d.jsx("circle",{className:"oa-scanner",cx:"200",cy:"10",r:"6"}),d.jsx("circle",{className:"oa-minute",cx:"200",cy:"10",r:"6",transform:"rotate("+(i+.5)*360/a+" 200 200)"})]}),d.jsxs("div",{className:"oa-clock-copy",children:[d.jsxs("span",{children:[o[c],"′"]}),oa[c][2+ +n]]},a+"-"+c)]})]})}const Yr=[["thinkrun","正在对比两周的注册数据","Comparing two weeks of sign-ups"],["thinkbad","数据读取中断，已保留前两步","Analysis stopped. The first two steps were saved."],["thinkend","表单提交率从 90% 降到了 75%","Form submissions fell from 90% to 75%."]];function rh({en:n}){const[e,t]=w.useState(0),{chapter:i,quiet:r}=w.useContext(In),[s,a]=w.useState(!1),[o,l]=w.useState(!1),c=i===4&&!r&&!s&&!o,u=Qe.useCallback((f=1)=>t(m=>(m+f+Yr.length)%Yr.length),[]),h=qs(u);return Qe.useEffect(()=>{if(!c)return;const f=setTimeout(u,4600);return()=>clearTimeout(f)},[c,e,u]),d.jsxs(St,{n:4,name:"thinking",children:[d.jsxs("div",{className:"oa-analysis",children:[d.jsx(Rn,{n:4}),d.jsx("h3",{children:n?d.jsxs(d.Fragment,{children:["Why did fewer people",d.jsx("br",{}),"finish signing up?"]}):d.jsxs(d.Fragment,{children:["注册转化率",d.jsx("br",{}),"为什么下降了？"]})}),d.jsx("p",{className:"oa-turn","aria-live":c?"off":"polite",children:Yr[e][n?2:1]},e)]}),d.jsx("div",{className:"oa-thinking-screen",tabIndex:0,role:"group","aria-label":n?"Analysis, arrow keys to switch":"分析过程，方向键切换",...h,onPointerEnter:f=>{f.pointerType==="mouse"&&a(!0)},onPointerLeave:f=>{h.onPointerLeave(f),a(!1)},onFocus:f=>l(f.target.matches(":focus-visible")),onBlur:()=>l(!1),children:Yr.map(([f,m,x],v)=>d.jsx("div",{inert:v!==e,"aria-hidden":v!==e,children:n?d.jsx(Ud,{src:Yi(f),stage:f,label:x}):d.jsx(Mi,{asset:f,alt:m,className:"oa-hand"})},f))})]})}const kl=[["文本创作","Writing","写封邮件，谢谢同事帮我准备演示。","Write a thank-you email to my colleague.",R0],["多语言翻译","Translation","把这条日语会议通知翻成中文。","Translate a meeting notice into Chinese.",L0],["拍题答疑","Photo math","2x + 3 = 11，第二步为什么要除以 2？","2x + 3 = 11. Why divide by two?",P0],["百科问答","Q&A","怎么开始学一门新语言？","How do I start learning a language?",N0],["AI 修图","Photo editing","把墙换成鼠尾草绿，家具保持原样。","Paint the wall sage green. Keep the furniture.",I0]];function sh({en:n}){const[e,t,i]=zr(5,[3800,3800,4150,3500,3800]),[r,s]=w.useState(0),a=Qe.useRef(null);return Qe.useLayoutEffect(()=>{const o=a.current,l=()=>{const u=o.children[e];o.style.setProperty("--rail-left",u.offsetLeft+"px"),o.style.setProperty("--rail-top",u.offsetTop+3+"px"),o.style.setProperty("--rail-width",u.offsetWidth+"px"),o.style.setProperty("--rail-height",u.offsetHeight-6+"px")};l();const c=new ResizeObserver(l);return c.observe(o),c.observe(o.children[e]),()=>c.disconnect()},[e,n]),d.jsxs(St,{n:5,name:"tools",children:[d.jsx("h2",{children:n?"What would you like to ask?":"今天有什么想问的？"}),d.jsxs("div",{className:"oa-composer",children:[d.jsx("div",{className:"oa-preview","aria-live":r?"polite":"off",children:d.jsx(dl,{text:kl[e][2+ +n],playing:i||r>0,ms:n?32:74},[e,r,n].join("-"))}),d.jsx("div",{ref:a,className:"oa-modes",role:"group","aria-label":n?"Tools":"对话工具",children:kl.map(([o,l,,,c],u)=>d.jsxs("button",{type:"button","aria-pressed":e===u,"data-chosen":e===u,onClick:()=>{t(u),s(h=>h+1)},children:[d.jsx(c,{}),n?l:o]},o))})]})]})}const ah=[["请把新产品介绍","整理成三条重点。"],["Summarize the new product","in three points."]];function oh({en:n}){const{chapter:e,quiet:t}=w.useContext(In),i=e===6,r=ah[+n],s=Qe.useRef(null),a=Qe.useRef(null),o=Qe.useRef(null);return Qe.useLayoutEffect(()=>{const l=hd(s.current,a.current);return o.current=l,()=>l.destroy()},[]),Qe.useLayoutEffect(()=>{o.current.update(r,n,i,t)},[r,n,i,t]),d.jsx(St,{n:6,name:"voice",children:d.jsxs("div",{className:"oa-sound","data-playing":i&&!t,children:[d.jsxs("div",{className:"oa-take",children:[d.jsx(Rn,{n:6}),d.jsx("span",{className:"oa-time",ref:a,"aria-hidden":"true",children:"00:00.0"})]}),d.jsxs("button",{type:"button",className:"oa-voice-field","aria-label":(n?"Voice transcription. ":"语音转写。")+r.join(n?" ":""),"aria-description":n?"Drag horizontally or use the arrow keys to scrub.":"横向滑动或用左右方向键回看。",children:[d.jsx("canvas",{ref:s,"aria-hidden":"true"}),d.jsxs("span",{className:"oa-voice-copy","aria-hidden":"true",children:[r[0],d.jsx("br",{}),r[1]]})]})]})})}function lh({pdf:n}){return n?d.jsx("svg",{className:"oa-print",viewBox:"0 0 340 112","aria-hidden":"true",children:Array.from({length:17},(e,t)=>d.jsx("path",{d:`M-4 ${108-t*3.4} C 80 ${110-t*7} 126 ${54+t*2.5} 194 ${56+t*2.25} S 278 ${80-t*3.8} 345 ${7+t*3.3}`},t))}):d.jsx("svg",{className:"oa-print",viewBox:"0 0 340 112","aria-hidden":"true",children:Array.from({length:10},(e,t)=>{const i=Array.from({length:30},(r,s)=>4.4+3.7*Math.sin(s*.28-2.3)+1.4*Math.cos(s*.55-.6)+s/9>=10-t?`M${s*11.44} ${3+t*11}h8v8h-8z`:"").join("");return d.jsxs("g",{children:[d.jsx("path",{className:"oa-gridmarks",d:Array.from({length:30},(r,s)=>`M${s*11.44+3} ${6+t*11}h2v2h-2z`).join("")}),d.jsx("path",{d:i})]},t)})})}function Ol({en:n,pdf:e=!1}){const t=e?n?"Product guide":"产品说明":n?"Data summary":"数据汇总";function i(r){if(ul())return;const s=r.currentTarget.parentElement.querySelector(".oa-print");s.getAnimations({subtree:!0}).length||Array.from(s.children).forEach((a,o)=>{const l=e?{transform:"translateY(-3px)",opacity:.55}:{fill:"#0557ef",transform:"translateY(-2px)"};a.animate([{},l,{}],{duration:510,delay:e?o*19:(9-o)*34,easing:"ease-in-out"})})}return d.jsx("figure",{className:"oa-file "+(e?"oa-pdf":"oa-csv"),children:d.jsxs("div",{className:"oa-page-slot",children:[d.jsx("div",{className:"oa-file-body",children:d.jsxs("div",{className:"oa-file-face",children:[d.jsx("span",{children:t}),d.jsx("strong",{children:e?".pdf":".csv"}),d.jsx(lh,{pdf:e})]})}),d.jsx("button",{type:"button","aria-label":t+(e?" PDF":" CSV")+(n?" · Play illustration":" · 播放图形动效"),onClick:i})]})})}function ch({en:n}){return d.jsxs(St,{n:7,name:"files",children:[d.jsx(Ol,{en:n}),d.jsx(Ol,{en:n,pdf:!0})]})}const D0=[["谢谢你帮我准备这次演示。你的建议让我把思路整理得更清楚，也让我更有信心。很感谢你付出的时间和耐心。","Thank you for helping me prepare this presentation. Your suggestions helped me organize my thoughts and feel more confident. I really appreciate your time and patience."],["谢谢你帮我准备这次演示。你的建议帮了我很多，真的很感谢。","Thanks for helping me prepare this presentation. Your advice made a real difference."]],$r=(n,e,t)=>("l"+3*n+" "+3*e+"a5 5 0 0 0 "+10*n+" "+10*e+"l"+3*n+" "+3*e).repeat(t),uh="M0 0"+$r(1,0,12)+$r(0,1,15)+$r(-1,0,12)+$r(0,-1,15)+"Z";function U0({compact:n=!1}){return d.jsxs("span",{className:"oa-stamp","aria-hidden":"true",children:[d.jsxs("span",{className:"oa-postprint",children:[d.jsx("svg",{viewBox:"-1 -1 194 242",fill:"#fffdf3",stroke:"#c6c3ae",strokeWidth:".95",children:d.jsx("path",{d:uh})}),!n&&d.jsx("img",{className:"oa-fuji",src:qd,alt:"",draggable:"false"}),d.jsx("img",{className:"oa-swallow",src:Xd,alt:"",draggable:"false"}),d.jsx("img",{className:"oa-imprint",src:cl,alt:"",draggable:"false"})]}),!n&&d.jsx("img",{className:"oa-cancel",src:Yd,alt:"",draggable:"false"})]})}function dh({en:n}){const[e,,,t]=zr(8,[1650,3150,2900,3400],1),i=[[[n?"Translation":"文本翻译","会議のお知らせ","明日の会議は午前10時に始まります。","ja"],[n?"Translation":"文本翻译",n?"Meeting notice":"会议通知",n?"Tomorrow’s meeting starts at 10 a.m.":"明天上午 10 点开会。",n?"en":"zh-CN"]],D0.map(r=>[n?"Email rewrite":"邮件改写",n?"Thank you for your help":"感谢你的帮助",r[+n],n?"en":"zh-CN"])];return d.jsx(St,{n:8,name:"writing",children:d.jsxs("div",{className:"oa-stationery","data-sealed":e%2===1,"data-letter":e<2?"translate":"rewrite",children:[d.jsxs("div",{className:"oa-letterhead",children:[d.jsx("h2",{children:i[e>>1][0][0]}),d.jsx(U0,{})]}),d.jsx("div",{className:"oa-correspondence",children:i.map((r,s)=>d.jsx("div",{className:"oa-letter-pair","aria-hidden":s!==e>>1,children:r.map(([,a,o,l],c)=>d.jsxs("div",{lang:l,className:"oa-ink-copy","aria-hidden":c!==e%2,children:[d.jsx("h3",{children:a}),d.jsx("p",{children:o})]},l+c))},s))}),t&&d.jsx("p",{lang:"ja",className:"oa-original-line",children:i[0][0][2]})]})})}const hh=[["把需求拆成","可执行的步骤。"," 3 步，每步交付什么？","先明确目标，再记录约束，最后拆分任务。"],["Break this brief into ","actionable steps.","3 steps with deliverables.","Define the goal, note the constraints and plan the work."]],fh=[["明确目标","问题说明","Define the goal","Problem statement"],["记录约束","范围清单","Note constraints","Scope checklist"],["拆分任务","页面与状态清单","Plan the work","Screens and states"]];function ph({en:n}){const[e,,t,i]=zr(9,[1230,660,1200,0],3),[r,s,a,o]=hh[+n],l=e===3;return d.jsx(St,{n:9,name:"editing",children:d.jsxs("div",{className:"oa-webchat","data-edit":e,children:[d.jsx("div",{className:"oa-userline",children:d.jsxs("div",{className:"oa-query",children:[d.jsx("span",{"aria-hidden":"true",children:r+a}),d.jsxs("p",{children:[r,e<2?d.jsx("span",{children:s}):e===2?d.jsx(dl,{text:a,playing:t,ms:n?33:65},+n):a]})]})}),d.jsxs("div",{className:"oa-answer",children:[d.jsx("img",{src:cl,alt:"One AI"}),d.jsxs("div",{className:"oa-reply",children:[d.jsx("p",{"aria-hidden":l,children:o}),d.jsx("dl",{"aria-hidden":!l,children:fh.map((c,u)=>d.jsxs("div",{style:{"--line":u},children:[d.jsx("dt",{children:c[n?2:0]}),d.jsx("dd",{children:c[n?3:1]})]},u))})]})]}),i&&d.jsx("span",{className:"oa-sr",children:r+s})]})})}function mh({en:n}){return d.jsx(St,{n:10,name:"creation",children:d.jsxs("figure",{className:"oa-architect",children:[d.jsxs("figcaption",{className:"oa-visual-caption",children:[d.jsx(Rn,{n:10}),d.jsx("p",{children:n?"“A library by the sea, with curved white walls and warm afternoon light.”":"“在海边建一座图书馆，白色弧形建筑，落地窗，温暖的阳光。”"})]}),d.jsx("div",{children:d.jsx(Mi,{asset:"library-generated",alt:["夕阳下的海边图书馆","A library by the sea at sunset"]})})]})})}function gh({en:n}){const[e,t]=w.useState(50),[i,r]=w.useState(!1);return d.jsxs(St,{n:11,name:"photo",children:[d.jsxs("div",{className:"oa-visual-caption",children:[d.jsx(Rn,{n:11}),d.jsx("p",{children:n?"Keep the white wall and wood table. Add a bright green sofa and a painting of cherries.":"保留白墙和原木茶几，换上青绿色沙发和樱桃挂画。"})]}),d.jsxs("div",{className:"oa-comparison","data-touched":i,style:{"--cut":e+"%"},children:[d.jsx("img",{src:$d,loading:"lazy",decoding:"async",draggable:"false",alt:n?"Edited room with a green sofa, a pink throw and a painting of cherries":"修改后，青绿色沙发、粉色盖毯和樱桃挂画"}),d.jsx(Mi,{asset:"room-original",alt:["原图，米白墙面与风景画","Original room with a cream wall and landscape"]}),d.jsx("span",{hidden:e<21,children:n?"Original":"原图"}),d.jsx("span",{hidden:e>79,children:n?"Edited":"修改后"}),d.jsx("input",{type:"range",min:"0",max:"100",value:e,onFocus:()=>r(!0),onPointerDown:()=>r(!0),onChange:s=>{r(!0),t(+s.target.value)},"aria-label":n?"Compare the original with the edited room":"拖动比较修图前后","aria-valuetext":(n?"Original ":"原图 ")+e+"%"}),d.jsx("div",{className:"oa-handle","aria-hidden":"true",children:d.jsx(T0,{size:".91em",weight:"bold"})})]})]})}function k0(n,e){const[t,i]=w.useState(null),r=t??e,s=c=>i((r+c+n)%n),a=Qe.useRef(!1),o=qs(s),l={...o,onPointerDown(c){a.current=!1,o.onPointerDown(c)},onPointerUp(c){a.current=!!c.currentTarget.dataset.dragging,o.onPointerUp(c)},onClick(c){(!a.current||!c.detail)&&s(1),a.current=!1},onKeyDown(c){c.key===" "||c.key==="Enter"?(c.preventDefault(),s(1)):o.onKeyDown(c)}};return{page:r,surface:l}}function xh({en:n,preview:e}){const{page:t,surface:i}=k0(3,e),r=["2x + 3 = 11","2x = 8","x = 4"];return d.jsx("div",{className:"oa-math",children:d.jsxs("div",{className:"oa-equation",role:"button",tabIndex:0,"data-step":t,...i,"aria-label":(n?"Solution step, ":"解题过程，")+r[t],children:[d.jsxs("div",{className:"oa-formula","aria-hidden":"true",children:[t!==2&&"2",d.jsx("i",{children:"x"}),t===0&&d.jsx("span",{children:" + 3"})," = ",[11,8,4][t]]},t),d.jsx("div",{className:"oa-units","aria-hidden":"true",children:[4,4,3].map((s,a)=>d.jsx("div",{children:Array.from({length:s},(o,l)=>d.jsx("i",{style:{"--n":l}},l))},a))})]})})}const la=[["Hello, I’m …","你好，我是……","自我介绍","Introductions"],["A coffee, please.","请给我一杯咖啡。","点餐","Ordering"],["What time is it?","现在几点？","问时间","Asking the time"]];function vh({en:n,preview:e}){const{page:t,surface:i}=k0(la.length+1,e),r=t?la[t-1].slice(0,2).join(" "):n?"Everyday English":"日常英语";return d.jsx("div",{className:"oa-english",children:d.jsx("div",{className:"oa-book",tabIndex:0,role:"button",...i,"aria-label":r,children:d.jsxs("div",{className:"oa-pages",style:{transform:"rotateY(calc(var(--pull,0) * 32deg))"},children:[la.map(([s,a,o,l],c)=>d.jsxs("div",{"aria-hidden":c+1!==t,style:{zIndex:3-c},"data-turned":t>c+1,children:[d.jsx("b",{children:n?l:o}),d.jsx("strong",{children:s}),d.jsx("span",{children:a})]},s)),d.jsx("div",{className:"oa-cover","aria-hidden":!!t,"data-turned":!!t,children:d.jsx(Mi,{asset:"listening-study",alt:["语言学习，书和耳机","Language study book and headphones"]})})]})})})}function _h({en:n}){const[e]=zr(12,[900,1200,1050,2650,2500,2650,0],2);return d.jsxs(St,{n:12,name:"questions",children:[d.jsx(xh,{en:n,preview:Math.min(2,e)}),d.jsx(vh,{en:n,preview:e<3||e>5?0:e-2})]})}const Ai=[["选择资料","Select a file"],["回答中的引用","Cited in the answer"],["原文预览","Source document"]];function yh({page:n,en:e,turn:t}){const i=e?"Weekend trip.txt":"周末旅行计划.txt";return n===0?d.jsxs(d.Fragment,{children:[d.jsx("h3",{children:e?"Personal library":"引用个人知识库"}),d.jsxs("button",{type:"button",onClick:()=>t(1),children:[d.jsx(Er,{}),i,d.jsx(ll,{})]}),d.jsxs("span",{children:[d.jsx(Er,{}),e?"OneAI user guide.txt":"One AI 使用指南.txt"]}),d.jsxs("span",{children:[d.jsx(Er,{}),e?"Quarterly report.pdf":"季度报告.pdf"]})]}):n===1?d.jsxs(d.Fragment,{children:[d.jsx("h3",{children:e?"What should I pack?":"周末旅行需要带什么？"}),d.jsxs("ul",{children:[d.jsx("li",{children:e?"ID and phone charger":"身份证、手机充电器"}),d.jsx("li",{children:e?"Light jacket and walking shoes":"轻便衣物、舒适的鞋"}),d.jsx("li",{children:e?"Sunscreen and umbrella":"防晒霜、雨伞"})]}),d.jsxs("button",{type:"button",onClick:()=>t(1),children:[d.jsx(Er,{}),i]})]}):d.jsxs(d.Fragment,{children:[d.jsx("h3",{children:i}),d.jsx("p",{children:e?"Leave for the coast at 9 on Saturday and return on Sunday. Walk by the water and watch the sunset. Try the local market on Sunday morning.":"周六早上 9 点出发去海边小镇，周日下午返回。周六沿海散步，傍晚看日落。周日上午逛当地市集。"}),d.jsx("p",{children:e?"Bring ID, a light jacket, sunscreen, an umbrella, a charger and comfortable shoes.":"带上身份证、轻便衣物、防晒霜、雨伞、充电器和一双舒适的鞋。"})]})}function Mh({en:n}){const[e,t]=w.useState(1),i=Qe.useRef(null),{chapter:r}=w.useContext(In),[s,a]=w.useState(!1),[o,l]=w.useState(0),c=Qe.useRef(!1);function u(m,x=!1){x||a(!0);const v=i.current.querySelector('[data-layer="0"]');if(v.contains(document.activeElement)&&i.current.focus({preventScroll:!0}),!ul()){const g=getComputedStyle(v).transform,p=g==="none"?"translateX(0)":g,M=-m;for(const _ of i.current.getAnimations({subtree:!0}))_.id==="oa-file-turn"&&_.cancel();v.animate([{transform:p,zIndex:4,opacity:1},{transform:`translate(${M*74}%,-3%) rotate(${M*12}deg)`,zIndex:4,opacity:.92,offset:.45},{transform:`translate(${M*91}%,2%) rotate(${M*16}deg)`,zIndex:4,opacity:0,offset:.68},{transform:"translate(12%,1%) rotate(5deg) scale(.92)",opacity:0,offset:.7},{transform:m>0?"translate(11%,1%) rotate(5deg) scale(.93)":"translate(5.5%,.4%) rotate(2.5deg) scale(.97)",opacity:m>0?.56:.86}],{id:"oa-file-turn",duration:590,easing:"cubic-bezier(.33,.02,.22,1)"})}t(g=>(g+m+Ai.length)%Ai.length)}const{onKeyDown:h,...f}=qs(u);return Qe.useEffect(()=>{if(r!==13||s||o===2)return;const m=setTimeout(()=>{u(o===0?1:-1,!0),l(x=>x+1)},o===0?3e3:4600);return()=>clearTimeout(m)},[r,s,o]),d.jsxs(St,{n:13,name:"knowledge",children:[d.jsxs("div",{className:"oa-doc",children:[d.jsx(Rn,{n:13}),d.jsxs("div",{className:"oa-docName",children:[n?d.jsxs(d.Fragment,{children:["Weekend",d.jsx("br",{}),"trip plan"]}):d.jsxs(d.Fragment,{children:["周末",d.jsx("br",{}),"旅行计划"]}),d.jsx("i",{children:".txt"})]})]}),d.jsx("div",{className:"oa-cite",children:d.jsx("div",{className:"oa-deck",ref:i,tabIndex:0,role:"group","aria-label":Ai[e][+n],...f,onFocus:()=>a(!0),onPointerDown:m=>{a(!0),c.current=!1,f.onPointerDown(m)},onPointerUp:m=>{c.current=!!m.currentTarget.dataset.dragging,f.onPointerUp(m)},onClick:m=>{!c.current&&!m.target.closest("button")&&u(1)},onKeyDown:m=>{m.target===m.currentTarget&&(m.key===" "||m.key==="Enter")?(m.preventDefault(),u(1)):h(m)},"aria-live":s?"polite":"off","aria-atomic":"true",children:Ai.map((m,x)=>{const v=(x-e+Ai.length)%Ai.length;return d.jsx("div",{className:"oa-sheet","data-layer":v,inert:v!==0,"data-leaf":x,children:d.jsx(yh,{page:x,en:n,turn:u})},x)})})})]})}const Ci=[[["旅行","trip"],["周末旅行，要带些什么？","What should I pack for a weekend trip?"],["身份证、充电器、轻便衣物。去海边的话，别忘了防晒霜和雨伞。","Take ID, a charger and light clothes. For the coast, add sunscreen and an umbrella."]],[["学习","study"],["一周学习计划","A weekly study plan"],["每天复习 5 分钟，练习 20 分钟，最后用 5 分钟记下难点。","Review for five minutes, practise for twenty, then spend five noting the hard parts."]],[["感谢","thank"],["感谢你的帮助","Thank you for your help"],D0[1]]];function Sh({en:n}){const[e,t,i]=zr(14,[5050,5050,5050]),[r,s]=w.useState(!1);Qe.useLayoutEffect(()=>{i&&s(!0)},[i]);const[a,o]=w.useState(null),[l,c]=w.useState(0),u=Qe.useRef(null),h=a!==null,f=(h?a:Ci[e][0][+n]).trim().toLowerCase(),m=Ci.filter(C=>C.some(R=>R[+n].toLowerCase().includes(f))),x=h?m[Math.min(l,m.length-1)]:Ci[e],v=Ci.indexOf(x),g=()=>{h||(t(e),o(""),c(e))},p=C=>{h?m.length&&c((l+m.length+C)%m.length):(s(!0),t(Fr(e+C)))},M=qs(p);function _(C){const R=C.toLowerCase().indexOf(f);if(!f||R===-1)return C;const b=R+f.length;return d.jsxs(d.Fragment,{children:[C.slice(0,R),d.jsx("mark",{children:C.slice(R,b)}),C.slice(b)]})}function y(){u.current.blur(),o(null),t(null)}function L(C){C.nativeEvent.isComposing||(C.key==="Escape"?(C.stopPropagation(),y()):(C.key==="ArrowDown"||C.key==="ArrowUp"||C.key==="Enter")&&(C.preventDefault(),p(C.key==="ArrowUp"?-1:1)))}const A=[v,r,n].join("-");return d.jsxs(St,{n:14,name:"history",children:[d.jsx("div",{className:"oa-history-art","aria-hidden":"true",...M,children:d.jsx("div",{"data-scene":v,children:v===0?n?d.jsx("span",{className:"oa-trip",style:{backgroundImage:"url("+Yi("library-generated")+")"},children:"Trip"}):d.jsx(Mi,{asset:"traveltype"}):v===1?d.jsx(Mi,{asset:"clock"}):v===2?d.jsxs("em",{children:[n?"Thanks":"谢谢",d.jsx(U0,{compact:!0})]}):d.jsx(ao,{weight:"thin"})},A)}),d.jsxs("div",{className:"oa-search",children:[d.jsx(Rn,{n:14}),d.jsxs("div",{className:"oa-field",children:[d.jsx(ao,{}),d.jsx("input",{type:"text",inputMode:"search",ref:u,value:a??"","aria-label":n?"Search chats":"搜索历史对话",placeholder:h?n?"Search chats":"搜索历史对话":"",onFocus:g,onKeyDown:L,onChange:C=>{o(C.target.value),c(0)},onBlur:()=>{a===""&&(o(null),t(null))}}),!h&&d.jsx("span",{className:"oa-term","aria-hidden":"true",children:r?d.jsx(dl,{text:Ci[e][0][+n],ms:n?92:178,caret:!1}):Ci[e][0][+n]},A),h&&a&&d.jsx("button",{type:"button","aria-label":n?"Clear search":"清空搜索",onPointerDown:C=>C.preventDefault(),onClick:()=>{o(""),c(0),u.current.focus({preventScroll:!0})},children:d.jsx(C0,{})})]}),d.jsx("div",{className:"oa-found","aria-live":h?"polite":"off","data-auto":!h,"data-playing":i,children:x?d.jsxs("div",{children:[d.jsx("h3",{children:_(x[1][+n])}),d.jsx("p",{children:_(x[2][+n])})]},A):d.jsx("p",{children:n?"No matching chats":"没有匹配的对话"})})]})]})}const Kr=[["Free",0,20,3,"日常使用","Everyday use"],["Plus",20,700,100,"进阶创作","Creative work"],["Pro",200,7e3,1e3,"高强度使用","Heavy use"]];function Bl({en:n,plan:e}){const[,t,i,r]=e;return d.jsxs(d.Fragment,{children:[d.jsxs("span",{children:[d.jsx("strong",{children:i.toLocaleString("en-US")}),t?n?"credits / 7 days":"通用点数 / 7 天":n?"basic text credits / day":"基础文字点数 / 天"]}),d.jsxs("span",{children:[d.jsx("strong",{children:r.toLocaleString("en-US")}),n?"library documents":"份知识库资料"]})]})}function ca(n,e=50,t=50,i=0){let r="";for(let s=0;s*n<102;s++){const a=+(s*n).toFixed(2),o=a-t;if(!i||Math.abs(o)>43){r+="M-20 "+a+"H120";continue}const l=+(a+i*(o*.67-3.6)*Math.exp(-o*o/345)).toFixed(2);r+=`M-45 ${a} H${e-38} C${e-17} ${a} ${e-17} ${l} ${e} ${l} S${e+17} ${a} ${e+38} ${a} H145`}return r}function bh({symbol:n}){const e=Qe.useId(),t=Qe.useRef(null),i=Qe.useRef(null),r=n==="+"?1.11:1.46,{quiet:s}=w.useContext(In);return Qe.useEffect(()=>{if(s)return;const a=t.current,o=i.current,l=a.closest(".oa-card-face");let c=50,u=50,h=c,f=u,m=0,x=0,v=0,g=0,p=0;function M(L){const A=p?Math.min(2,(L-p)/16.67):1;p=L;const C=1-Math.exp(-.27*A);c+=(h-c)*C,u+=(f-u)*C,v=(v+(x-m)*.135*A)*Math.exp(-.42*A),m+=v*A;const R=Math.abs(x-m)+Math.abs(v)>.002||x&&Math.hypot(h-c,f-u)>.06;R||(m=x,v=p=0),a.setAttribute("d",ca(r,Math.round(c*10)/10,u,m));const b=(c-50)*.11*m;o.setAttribute("transform",`translate(50 50) skewX(${b}) scale(${1+.045*m} ${1+.075*m}) translate(-50 -50)`),g=R?requestAnimationFrame(M):0}function _(L){if(L.pointerType!=="mouse"||L.buttons)return;const A=a.getScreenCTM();if(!A)return;const C=new DOMPoint(L.clientX,L.clientY).matrixTransform(A.inverse());h=Math.max(0,Math.min(100,C.x)),f=Math.max(0,Math.min(100,C.y)),x=Math.min(1,Math.max(0,(78-Math.hypot(C.x-50,C.y-50))/36)),!g&&(x||m)&&(g=requestAnimationFrame(M))}function y(){x=0,!g&&m&&(g=requestAnimationFrame(M))}return l.addEventListener("pointermove",_),l.addEventListener("pointerleave",y),l.addEventListener("pointerdown",y),()=>{cancelAnimationFrame(g),l.removeEventListener("pointermove",_),l.removeEventListener("pointerleave",y),l.removeEventListener("pointerdown",y),a.setAttribute("d",ca(r)),o.removeAttribute("transform")}},[r,s]),d.jsx("i",{"aria-hidden":"true",children:d.jsxs("svg",{viewBox:"0 0 100 100",children:[d.jsx("defs",{children:d.jsx("clipPath",{id:e,children:d.jsx("text",{ref:i,x:"50",y:"85",textAnchor:"middle",fontSize:"100",children:n})})}),d.jsx("g",{clipPath:"url(#"+e+")",children:d.jsx("path",{ref:t,transform:"rotate(-12 50 50)",d:ca(r),fill:"none",stroke:"currentColor",strokeWidth:r*.4})})]})})}function wh({en:n}){const{chapter:e,quiet:t}=w.useContext(In),[i,r]=w.useState([2,0,1]),[s,a]=w.useState(!1),o=i[2];function l(u){u!==o&&r(h=>[...h.filter(f=>f!==u),u]),a(!s&&u===o)}function c(u){if(u.key==="Escape"&&s){u.preventDefault(),u.stopPropagation(),a(!1),u.currentTarget.children[o].focus({preventScroll:!0});return}const h={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[u.key];if(!h)return;u.preventDefault();const f=s?[0,1,2]:i,m=Array.from(u.currentTarget.children).indexOf(u.target),x=f[f.indexOf(m)+h];x!==void 0&&u.currentTarget.children[x].focus({preventScroll:!0})}return d.jsxs(d.Fragment,{children:[d.jsx(St,{n:15,name:"plans","data-compare":s,children:d.jsxs("div",{className:"oa-plan-stage",children:[d.jsx(Rn,{n:15}),d.jsx("div",{className:"oa-wallet",role:"group","aria-label":n?"Membership plans":"会员套餐",onKeyDown:c,children:Kr.map((u,h)=>{const[f,m,,,x,v]=u,g=i.indexOf(h),p=s?n?"Select":"选择":o===h?n?"Compare plans":"对比套餐":n?"View":"查看";return d.jsxs("button",{type:"button","data-plan":f,"data-depth":2-g,"aria-pressed":h===o,"aria-expanded":h===o?s:void 0,onClick:()=>l(h),style:{"--pos":g,"--column":h},children:[d.jsxs("span",{className:"oa-sr",children:[p," "]}),d.jsxs("span",{className:"oa-card-face",children:[d.jsx("span",{children:f}),d.jsx("b",{children:m?"$"+m+(n?" / mo":" / 月"):n?"Free plan":"免费"}),d.jsx("small",{children:n?v:x}),d.jsx(bh,{symbol:["F","+","P"][h]})]}),d.jsx("span",{className:"oa-card-facts","aria-hidden":!s,children:d.jsx(Bl,{en:n,plan:u})})]},f)})}),d.jsx("div",{className:"oa-sub","aria-live":"polite","aria-hidden":s,children:d.jsxs("div",{className:"oa-benefits",children:[d.jsx("h3",{children:Kr[o][0]}),d.jsx(Bl,{en:n,plan:Kr[o]})]},o)})]})}),d.jsx(St,{n:16,name:"usage",children:d.jsx(Ad,{en:n,plan:Kr[o],active:e===16,quiet:t,children:d.jsx(Rn,{n:16})},o)})]})}const Eh=[["直推佣金","Direct referral","+$10"],["间推佣金","Indirect referral","+$5"]];function Ah({en:n}){return d.jsxs(St,{n:17,name:"commission",children:[d.jsxs("div",{className:"oa-ledger",children:[d.jsx(Rn,{n:17}),d.jsx("p",{children:n?d.jsxs(d.Fragment,{children:["Invite friends.",d.jsx("br",{}),"Earn commission."]}):d.jsxs(d.Fragment,{children:["邀请好友",d.jsx("br",{}),"赚取佣金"]})})]}),d.jsx("div",{className:"oa-press-window",children:d.jsx("div",{className:"oa-feed",children:d.jsx("div",{className:"oa-roll",children:[0,1,2].map(e=>Eh.map(([t,i,r],s)=>d.jsxs("div",{className:"oa-slip","aria-hidden":e!==1,children:[d.jsx("b",{children:n?i:t}),d.jsx("strong",{children:r})]},2*e+s)))})})})]})}function Ch(){return d.jsx(St,{n:18,name:"system",children:d.jsx("div",{className:"case-plates",children:d.jsx("div",{className:"case-crop","data-film-end":"","data-film-art":"oneai",role:"img","aria-label":"OneAI"})})})}class Th extends Qe.Component{getSnapshotBeforeUpdate(e){if(e.en===this.props.en)return null;const t=document.querySelector(".mast").offsetHeight+8;for(const i of this.props.storyRef.current.children){const r=i.getBoundingClientRect();if(r.top>t)return r.top<innerHeight?[i,0,r.top]:null;if(r.bottom>t)return[i,(t-r.top)/r.height,t]}return null}componentDidUpdate(e,t,i){if(!i)return;const[r,s,a]=i,o=r.getBoundingClientRect();window.scrollBy({top:o.top+s*o.height-a,behavior:"instant"})}render(){return d.jsx("div",{ref:this.props.storyRef,className:"oa-story",lang:this.props.en?"en":"zh-CN",children:this.props.children})}}const Rh=[eh,ih,rh,sh,oh,ch,dh,ph,mh,gh,_h,Mh,Sh,wh,Ah,Ch];function Lh({en:n}){const e=Qe.useRef(null),t=Jd(e);return d.jsx(Zs.Provider,{value:n,children:d.jsx(In.Provider,{value:t,children:d.jsxs(Th,{en:n,storyRef:e,children:[d.jsx(Qd,{en:n}),Rh.map(i=>d.jsx(i,{en:n},i.name))]})})})}const ua="/mimo_portfolio/assets/platform-DKaAZeT5.png",Ph="/mimo_portfolio/assets/platform-CGeBcily.webp",da=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,Hl=55,Nh=390,ha=[["ORDER","WAIT "],["PAID ","WAIT "],["PAID ","CHECK"],["DONE ","DONE "]],zl=[[[438,132,56,95],[499,137,61,97],[565,141,63,99],[634,147,66,99],[706,151,70,102]],[[438,243,56,98],[499,249,61,100],[565,255,63,101],[634,262,66,101],[706,269,70,104]]],Ih=[["买家下单，等待付款","Order placed. Awaiting payment."],["买家标记已付款","Buyer marked the order paid."],["买家已付款，卖家核实到账","Payment marked. The seller checks their account."],["卖家核实到账，放币完成","Receipt verified. The seller released the assets."]];function Fh({en:n}){const e=w.useRef(null),[t,i]=w.useState(()=>matchMedia("(max-width:740px)").matches?Ph:ua),[r,s]=w.useState(()=>t===ua||new URLSearchParams(location.search).get("at")==="board"),[a,o]=w.useState(!1);w.useEffect(()=>{if(r)return;const m=new IntersectionObserver(([v])=>{v.isIntersecting&&(s(!0),m.disconnect())},{rootMargin:"220px 0px"});m.observe(e.current);const x=setTimeout(()=>s(!0),3200);return()=>{clearTimeout(x),m.disconnect()}},[r]);const[[l,c],u]=w.useState(()=>da()?[2,2]:[0,0]),[h,f]=w.useState(!1);return w.useEffect(()=>{if(!a||da()||h)return;let m=[];const x=new IntersectionObserver(([v])=>{!v.isIntersecting||v.intersectionRatio<.37||(x.disconnect(),u([0,0]),m=[550,1230,4650,6850].map((g,p)=>setTimeout(()=>{const M=[1,2,3,2][p];u(([,_])=>[_,M])},g)))},{threshold:[0,.38]});return x.observe(e.current),()=>{x.disconnect(),m.forEach(clearTimeout)}},[h,a]),w.useEffect(()=>{if(l===c)return;const m=()=>u(v=>v[1]===c?[c,c]:v),x=setTimeout(m,Nh+Hl*(zl[0].length-1)+40);return document.addEventListener("visibilitychange",m),()=>{clearTimeout(x),document.removeEventListener("visibilitychange",m)}},[l,c]),d.jsxs("button",{className:"cw-plate cw-platform",ref:e,disabled:!a,style:{visibility:a?"visible":"hidden"},onClick:()=>{f(!0);const m=(c+1)%ha.length;u([da()?m:c,m])},"aria-label":Ih[c][n?1:0]+(n?" Next state":"，查看下一个状态"),children:[d.jsx("img",{src:r?t:void 0,alt:"",draggable:"false",fetchPriority:r&&!a?"high":"auto",onLoad:()=>o(!0),onError:()=>i(ua)}),zl.map((m,x)=>m.map(([v,g,p,M],_)=>{const y=ha[l][x][_],L=ha[c][x][_];return d.jsxs("span",{className:"cw-cell row"+x,style:{left:v/8.8+"%",top:g/4.95+"%",width:p/8.8+"%",height:M/4.95+"%","--delay":_*Hl+"ms"},children:[d.jsx("i",{className:"cw-letter",children:L}),y!==L&&d.jsxs(Qe.Fragment,{children:[d.jsx("span",{className:"cw-half upper",children:d.jsx("i",{children:y})}),d.jsx("span",{className:"cw-half lower old",children:d.jsx("i",{children:y})}),d.jsx("span",{className:"cw-half lower new",children:d.jsx("i",{children:L})})]},c)]},x+"-"+_)}))]})}function Dh({en:n}){return d.jsxs("section",{className:"cw-spread cw-otc",children:[d.jsx(Fh,{en:n}),d.jsxs("div",{className:"cw-type",children:[d.jsx("h2",{children:n?"Peer-to-peer trading":"场外交易"}),d.jsx("h3",{children:n?d.jsxs(d.Fragment,{children:["Paid by the buyer.",d.jsx("br",{}),"Received by the seller?"]}):d.jsxs(d.Fragment,{children:["买家已付款，",d.jsx("br",{}),"卖家收到了吗？"]})})]})]})}const Dr="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20115.892%20140'%20fill='%235227ff'%3e%3cpath%20d='M45.3916%2084.7734C45.3916%2090.0899%2049.6815%2094.4002%2054.9736%2094.4004H115.892V140H54.9736C24.6126%20140%200%20115.274%200%2084.7734V45H45.3916V84.7734Z'/%3e%3cpath%20d='M115.892%2045H45.3916V0H115.892V45Z'/%3e%3c/svg%3e",hn={width:85.6,height:53.98},Uh=(10.25+19.87)/2,hl=(19.23+28.55)/2,Bs=12.6,oo=11.4,Zi={left:Uh-Bs/2,top:hl-oo/2,width:Bs,height:oo},kh={left:Zi.left/hn.width*100+"%",top:Zi.top/hn.height*100+"%",width:Zi.width/hn.width*100+"%",height:Zi.height/hn.height*100+"%"},Oh=hl/hn.height*100+"%",Bh="0 0 "+Bs*10+" "+oo*10,Vl=[[[2,2],[32,2],[44,17],[44,30.5],[2,30.5]],[[2,32.7],[44,32.7],[44,55.9],[2,55.9]],[[2,58.1],[44,58.1],[44,81.3],[2,81.3]],[[2,83.5],[44,83.5],[44,97],[32,112],[2,112]]],Hh=[...Vl,...Vl.map(n=>n.map(([e,t])=>[Bs*10-e,t]))],Hs=115.892,O0=140,B0=.6,fa=(Zi.height+B0*2)/hn.height*630/45,H0=[[{x:(Zi.left-B0)/hn.width*1e3+(Hs/2-45.3916)*fa,y:hl/hn.height*630+(O0/2-22.5)*fa,scale:fa}],[{x:500,y:315,scale:2.82}],[{x:732,y:305,scale:5.08}]],zh=H0.map(n=>n.map(({x:e,y:t,scale:i})=>{const r=i*Hs,s=i*O0,a=(e-r/2)*100/(1e3-r),o=(t-s/2)*100/(630-s);return'url("'+Dr+'") '+a+"% "+o+"% / "+r/10+"% "+s/6.3+"% no-repeat"}).join(", ")),[,[pa]]=H0,Vh={"--field-x":(pa.x-Hs/2*pa.scale)/10+"%","--field-width":Hs*pa.scale/10+"%"},Gh=[["瓷白","Porcelain"],["钛银","Titanium"],["曜石黑","Obsidian"]],jh=["1024","0618","2017"];function Gl({lip:n=!1}){const e=n?173:305;return d.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 400 "+e,preserveAspectRatio:"none",children:[d.jsx("rect",{x:"11",y:"11",width:"378",height:e-22,rx:n?12:17,stroke:"#030307",strokeWidth:"2.85",fill:"none"}),d.jsx("rect",{x:"11",y:"10.5",width:"378",height:e-22,rx:n?12:17,stroke:"#7a777e",strokeWidth:"1.55",strokeDasharray:"5.6 4.1",strokeLinecap:"round",fill:"none"})]})}const Wh=[["#898c97","#fffbef","#dad8d1","#818692","#f9fbff","#a2a5af"],["#9397a6","#f9fbff","#c5c8d1","#9093a3","#f8faff","#bcc4d0"],["#837e76","#f7f0df","#c2bdaf","#88837e","#f4eee0","#aca89f"]];function Zh({i:n}){const e="bank-metal-"+n;return d.jsxs("svg",{className:"bank-chip",viewBox:Bh,preserveAspectRatio:"none",style:kh,"aria-hidden":"true",children:[d.jsxs("defs",{children:[[-12,12,0].map((t,i)=>d.jsx("linearGradient",{id:e+"-"+i,gradientUnits:"userSpaceOnUse",x1:"0",y1:"5",x2:"116",y2:"99",gradientTransform:"rotate("+t+" 63 57)",children:Wh[n].map((r,s)=>d.jsx("stop",{stopColor:r,offset:s/5},s))},i)),d.jsx("clipPath",{id:e+"-clip",children:d.jsx("rect",{x:"2",y:"2",width:"122",height:"110",rx:"14.5"})}),d.jsx("pattern",{id:e+"-hair",width:"2",height:"1.75",patternUnits:"userSpaceOnUse",children:d.jsx("path",{stroke:"white",strokeOpacity:".25",strokeWidth:".68",d:"M0 .45H2"})})]}),d.jsx("rect",{x:".7",y:".7",width:"124.6",height:"112.6",rx:"16",fill:"#46454e",stroke:"url(#"+e+"-2)",strokeWidth:"1.4"}),d.jsxs("g",{clipPath:"url(#"+e+"-clip)",stroke:"#fffef5",strokeOpacity:".64",strokeWidth:".52",strokeLinejoin:"round",children:[Hh.map((t,i)=>d.jsx("polygon",{points:t.map(r=>r.join(",")).join(" "),fill:"url(#"+e+"-"+i%3+")"},i)),d.jsx("path",{d:"M35 2H91L80 15H46ZM46 17H80V97H46ZM46 99H80L91 112H35Z",fill:"url(#"+e+"-1)"}),d.jsx("rect",{x:"2",y:"2",width:"122",height:"110",stroke:"none",fill:"url(#"+e+"-hair)"})]})]})}function qh(n){if(n.pointerType==="touch"||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const e=n.currentTarget;if(e.getAttribute("aria-pressed")!=="true")return;const t=e.getBoundingClientRect(),i=(n.clientX-t.left)/t.width-.5,r=(n.clientY-t.top)/t.height-.5;e.style.setProperty("--ry",i*16+"deg"),e.style.setProperty("--rx",-r*17+"deg"),e.style.setProperty("--sweep",i*110+r*30+"%")}function jl(n){for(const e of["--ry","--rx","--sweep"])n.currentTarget.style.removeProperty(e)}function Xh({en:n}){const[e,t]=w.useState(!1),[i,r]=w.useState(-1),s=w.useRef(null),a=()=>{s.current.dataset.peek="done",r(-1),t(!e)};function o(l){if(!e){a();return}r(i===l?-1:l)}return w.useEffect(()=>{const l=s.current;if(e||l.dataset.peek||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const c=new IntersectionObserver(([u])=>{u.intersectionRatio<.55||(c.disconnect(),l.dataset.peek="true")},{threshold:.55});return c.observe(l),()=>c.disconnect()},[e]),d.jsx("section",{className:"cw-wallet","aria-label":"CoinCard",onKeyDown:l=>{l.key==="Escape"&&e&&(l.stopPropagation(),i<0?a():r(-1))},children:d.jsxs("div",{ref:s,className:"cw-billfold","data-open":e,"data-focus":i>=0,children:[d.jsx("div",{className:"leather",children:d.jsx(Gl,{})}),Gh.map((l,c)=>d.jsxs("button",{type:"button","data-id":c,"aria-pressed":i===c,style:{"--lift":-42-13.55*c+"%","--chip-axis":Oh,aspectRatio:hn.width+" / "+hn.height},className:"bank-card","aria-label":l[n?1:0]+" CoinCard",onClick:u=>{jl(u),o(c)},onPointerMove:qh,onPointerLeave:jl,children:[d.jsx("span",{className:"bank-metal",style:{"--foil-mask":zh[c],...c===1?Vh:null},"aria-hidden":"true"}),d.jsxs("span",{className:"bank-logo",children:[c===2&&d.jsx("img",{src:Dr,alt:""}),"CoinW"]}),d.jsx("svg",{className:"bank-waves",viewBox:"0 0 24 27","aria-hidden":"true",children:[0,1,2,3].map(u=>d.jsx("path",{d:"M"+(2+u*4.95)+" "+(10.2-u*2.65)+"q"+(2.6+u*2.1)+" "+(3.3+u*2.65)+" 0 "+(6.6+u*5.3),fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeWidth:"2.05"},u))}),d.jsx(Zh,{i:c}),d.jsxs("span",{className:"bank-base",children:[d.jsxs("span",{className:"bank-num",children:[d.jsx("i",{"aria-hidden":"true"}),jh[c]]}),d.jsx("span",{className:"bank-caption",children:"CoinCard"})]})]},c)),d.jsxs("button",{className:"leather leather-pocket","aria-expanded":e,type:"button","aria-label":e?n?"Close wallet":"合上卡夹":n?"Open wallet":"展开卡夹",onClick:a,children:[d.jsx(Gl,{lip:!0}),d.jsxs("span",{className:"cw-deboss",children:[d.jsx("img",{src:Dr,alt:""}),d.jsxs("span",{children:["CoinW ",d.jsx("b",{children:"Wallet"})]})]})]})]})})}const Yh="/mimo_portfolio/assets/iris-DpfeEQ5g.png",$h="/mimo_portfolio/assets/miles-UNEJmqO_.png",Kh="/mimo_portfolio/assets/snow-C8WGqAWf.png",Jh="/mimo_portfolio/assets/nia-BqDcOtnT.png",Qh="/mimo_portfolio/assets/luca-IqYxvG0O.png",Wl=[{id:"iris",name:"Iris",src:Yh,eye:.68,zh:"我先停一停，不加仓。",en:"I pause before adding more."},{id:"miles",name:"Miles",src:$h,eye:.67,zh:"我会再看一遍入场理由。",en:"I revisit why I entered."},{id:"snow",name:"Kai",src:Kh,eye:.65,zh:"先减仓，再看走势。",en:"I trim first, then watch."},{id:"nia",name:"Nia",src:Jh,eye:.31,zh:"我按原定的止损线走。",en:"I stick to my original stop."},{id:"luca",name:"Luca",src:Qh,eye:.31,zh:"我等收盘后再决定。",en:"I wait for the close."}],z0=n=>Math.min(1,Math.max(0,n));function V0(n){return n=z0(n),n*n*(3-2*n)}function ef(n){w.useLayoutEffect(()=>{const e=n.current,t=matchMedia("(prefers-reduced-motion: reduce)"),i=document.querySelector(".mast");let r=0,s=-1;function a(){r=0;const{top:u,height:h}=e.getBoundingClientRect(),f=(((i==null?void 0:i.offsetHeight)||0)-u)/h,m=t.matches?0:V0((f-.19)/.43),x=t.matches?1:Math.max(.37,z0((1-f)/.733+.012)),v=m+2*(1-x);s!==v&&(s=v,e.style.setProperty("--face-height",x*100+"%"),e.style.setProperty("--fold",m.toFixed(4)),e.dataset.folding=m>=.14)}const o=()=>{r||(r=requestAnimationFrame(a))};a();const l=e.querySelector(".cw-person"),c=new ResizeObserver(u=>{for(const{target:h,contentRect:f}of u)if(h===e)o();else if(f.height){const m=Math.max(f.height,l.parentElement.clientWidth/5);e.style.setProperty("--face-scale",Math.max(1,(f.width+1)/m))}});return c.observe(e),c.observe(l),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),t.addEventListener("change",o),()=>{cancelAnimationFrame(r),c.disconnect(),window.removeEventListener("scroll",o),window.removeEventListener("resize",o),t.removeEventListener("change",o)}},[n])}function tf(n,e){const t=w.useRef(e),i=w.useRef(null);w.useLayoutEffect(()=>{const r=Array.from(n.current.querySelectorAll(".cw-person")),s=matchMedia("(prefers-reduced-motion:reduce)"),a=r.map((u,h)=>{const f=+(h===t.current);return{lead:f,mid:f,share:f}});let o=0,l=0;function c(u){o=0;const h=Math.min(34,Math.max(0,u-l))*.0235;l=Math.max(l,u);const f=Math.exp(-h);let m=!1;a.forEach((v,g)=>{const p=+(g===t.current),M=v.lead-p,_=v.mid-p;v.share=p+(v.share-p+h*(_+.5*h*M))*f,v.mid=p+(_+h*M)*f,v.lead=p+M*f,Math.abs(v.share-p)>25e-5&&(m=!0)}),s.matches&&(m=!1);let x=0;a.forEach((v,g)=>{m||(v.share=v.mid=v.lead=+(g===t.current));const p=r[g].style;x!==v.left&&(p.setProperty("--before",x),v.left=x),v.share!==v.drawn&&(p.setProperty("--share",v.share),p.setProperty("--answer",V0((v.share-.62)/.38)),v.drawn=v.share),x+=v.share}),m&&(o=requestAnimationFrame(c))}return c(0),i.current=()=>{o||(l=performance.now(),s.matches?c(l):o=requestAnimationFrame(c))},()=>cancelAnimationFrame(o)},[n]),w.useLayoutEffect(()=>{t.current!==e&&(t.current=e,i.current())},[e])}function Zl({who:n,en:e}){return d.jsxs(d.Fragment,{children:[d.jsx("span",{children:e?n.en:n.zh}),d.jsx("b",{children:n.name})]})}function nf({en:n,ready:e=!0}){const t=w.useRef(null),i=w.useRef(null),[r,s]=w.useState(2);ef(t),tf(t,r);function a(u){if(u.pointerType!=="mouse"||t.current.dataset.folding==="true")return;const h=u.target.closest(".cw-person");h&&Number(h.dataset.index)!==r&&s(Number(h.dataset.index))}function o(u,h){const f={ArrowLeft:(h+4)%5,ArrowRight:(h+1)%5,Home:0,End:4}[u.key];f!=null&&(u.preventDefault(),s(f),t.current.querySelectorAll(".cw-person")[f].focus({preventScroll:!0}))}function l(u){u.pointerType==="touch"&&(i.current=[u.clientX,u.clientY])}function c(u){if(!i.current||u.pointerType!=="touch")return;const h=u.clientX-i.current[0],f=u.clientY-i.current[1];if(i.current=null,Math.abs(h)>35&&Math.abs(h)>Math.abs(f)*1.5){s((r+(h>0?4:1))%5);const m=u.currentTarget;m.dataset.drag=String(performance.now())}}return d.jsxs("section",{ref:t,className:"cw-follow","aria-labelledby":"cw-topic",children:[d.jsxs("header",{className:"cw-interview",children:[d.jsx("h2",{children:n?"Copy trading":"跟单交易"}),d.jsxs("h3",{id:"cw-topic",children:[n?"How do you handle a drawdown":"遇到回撤，怎么做",d.jsx("span",{children:n?"?":"？"})]})]}),d.jsx("div",{className:"cw-cast",role:"group","aria-label":n?"Trader Q&A":"交易员公开问答",onPointerDown:l,onPointerUp:c,onPointerCancel:()=>i.current=null,onPointerMove:a,onClickCapture:u=>{u.detail&&performance.now()-Number(u.currentTarget.dataset.drag||-1e3)<280&&u.stopPropagation()},children:Wl.map((u,h)=>d.jsxs("button",{className:"cw-person",type:"button",style:{"--eye":u.eye,"--index":h},"data-index":h,"data-speaker":u.id,"aria-pressed":h===r,"aria-label":u.name+" · "+(n?u.en:u.zh),onKeyDown:f=>o(f,h),onClick:()=>s(h),onFocus:f=>{f.target.matches(":focus-visible")&&s(h)},children:[d.jsx("img",{src:e?u.src:void 0,alt:"",draggable:"false",decoding:"async"}),d.jsx("span",{"aria-hidden":"true",className:"cw-voice",children:d.jsx(Zl,{who:u,en:n})})]},u.id))}),d.jsx("div",{className:"cw-mobile-voice","aria-hidden":"true",children:d.jsx("span",{children:d.jsx(Zl,{who:Wl[r],en:n})},r)})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const fl="170",rf=0,ql=1,sf=2,G0=1,af=2,bn=3,Ln=0,Dt=1,En=2,qn=0,$i=1,lo=2,Xl=3,Yl=4,of=5,ui=100,lf=101,cf=102,uf=103,df=104,hf=200,ff=201,pf=202,mf=203,co=204,uo=205,gf=206,xf=207,vf=208,_f=209,yf=210,Mf=211,Sf=212,bf=213,wf=214,ho=0,fo=1,po=2,er=3,mo=4,go=5,xo=6,vo=7,j0=0,Ef=1,Af=2,Xn=0,Cf=1,Tf=2,Rf=3,Lf=4,Pf=5,Nf=6,If=7,W0=300,tr=301,nr=302,_o=303,yo=304,Xs=306,Mo=1e3,hi=1001,So=1002,tn=1003,Ff=1004,Jr=1005,fn=1006,ma=1007,fi=1008,Pn=1009,Z0=1010,q0=1011,Ur=1012,pl=1013,Si=1014,An=1015,Vr=1016,ml=1017,gl=1018,ir=1020,X0=35902,Y0=1021,$0=1022,en=1023,K0=1024,J0=1025,Ki=1026,rr=1027,Q0=1028,xl=1029,eu=1030,vl=1031,_l=1033,Ts=33776,Rs=33777,Ls=33778,Ps=33779,bo=35840,wo=35841,Eo=35842,Ao=35843,Co=36196,To=37492,Ro=37496,Lo=37808,Po=37809,No=37810,Io=37811,Fo=37812,Do=37813,Uo=37814,ko=37815,Oo=37816,Bo=37817,Ho=37818,zo=37819,Vo=37820,Go=37821,Ns=36492,jo=36494,Wo=36495,tu=36283,Zo=36284,qo=36285,Xo=36286,Df=3200,Uf=3201,kf=0,Of=1,Wn="",Bt="srgb",ar="srgb-linear",Ys="linear",ot="srgb",Ti=7680,$l=519,Bf=512,Hf=513,zf=514,nu=515,Vf=516,Gf=517,jf=518,Wf=519,Kl=35044,Jl="300 es",Cn=2e3,zs=2001;class or{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ga=Math.PI/180,Yo=180/Math.PI;function lr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function Zf(n,e){return(n%e+e)%e}function xa(n,e,t){return(1-t)*n+t*e}function gr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ze{constructor(e,t,i,r,s,a,o,l,c){Ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],m=i[5],x=i[8],v=r[0],g=r[3],p=r[6],M=r[1],_=r[4],y=r[7],L=r[2],A=r[5],C=r[8];return s[0]=a*v+o*M+l*L,s[3]=a*g+o*_+l*A,s[6]=a*p+o*y+l*C,s[1]=c*v+u*M+h*L,s[4]=c*g+u*_+h*A,s[7]=c*p+u*y+h*C,s[2]=f*v+m*M+x*L,s[5]=f*g+m*_+x*A,s[8]=f*p+m*y+x*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,f=o*l-u*s,m=c*s-a*l,x=t*h+i*f+r*m;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=f*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=m*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(va.makeScale(e,t)),this}rotate(e){return this.premultiply(va.makeRotation(-e)),this}translate(e,t){return this.premultiply(va.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const va=new Ze;function iu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Vs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function qf(){const n=Vs("canvas");return n.style.display="block",n}const Ql={};function Ar(n){n in Ql||(Ql[n]=!0,console.warn(n))}function Xf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Yf(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function $f(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const et={enabled:!0,workingColorSpace:ar,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(n.r=Tn(n.r),n.g=Tn(n.g),n.b=Tn(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(n.r=Ji(n.r),n.g=Ji(n.g),n.b=Ji(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Wn?Ys:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Tn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ji(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const ec=[.64,.33,.3,.6,.15,.06],tc=[.2126,.7152,.0722],nc=[.3127,.329],ic=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[ar]:{primaries:ec,whitePoint:nc,transfer:Ys,toXYZ:ic,fromXYZ:rc,luminanceCoefficients:tc,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:ec,whitePoint:nc,transfer:ot,toXYZ:ic,fromXYZ:rc,luminanceCoefficients:tc,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});let Ri;class Kf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ri===void 0&&(Ri=Vs("canvas")),Ri.width=e.width,Ri.height=e.height;const i=Ri.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ri}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Tn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Tn(t[i]/255)*255):t[i]=Tn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Jf=0;class ru{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=lr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(_a(r[a].image)):s.push(_a(r[a]))}else s=_a(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function _a(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Kf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Qf=0;class Pt extends or{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,i=hi,r=hi,s=fn,a=fi,o=en,l=Pn,c=Pt.DEFAULT_ANISOTROPY,u=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=lr(),this.name="",this.source=new ru(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==W0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mo:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case So:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mo:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case So:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=W0;Pt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,r=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],m=l[5],x=l[9],v=l[2],g=l[6],p=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(x+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,y=(m+1)/2,L=(p+1)/2,A=(u+f)/4,C=(h+v)/4,R=(x+g)/4;return _>y&&_>L?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=A/i,s=C/i):y>L?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=A/r,s=R/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=C/s,r=R/s),this.set(i,r,s,t),this}let M=Math.sqrt((g-x)*(g-x)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(M)<.001&&(M=1),this.x=(g-x)/M,this.y=(h-v)/M,this.z=(f-u)/M,this.w=Math.acos((c+m+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class e1 extends or{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Pt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ru(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yn extends e1{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class su extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class t1 extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Gr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const f=s[a+0],m=s[a+1],x=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=f,e[t+1]=m,e[t+2]=x,e[t+3]=v;return}if(h!==v||l!==f||c!==m||u!==x){let g=1-o;const p=l*f+c*m+u*x+h*v,M=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){const L=Math.sqrt(_),A=Math.atan2(L,p*M);g=Math.sin(g*A)/L,o=Math.sin(o*A)/L}const y=o*M;if(l=l*g+f*y,c=c*g+m*y,u=u*g+x*y,h=h*g+v*y,g===1-o){const L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],f=s[a+1],m=s[a+2],x=s[a+3];return e[t]=o*x+u*h+l*m-c*f,e[t+1]=l*x+u*f+c*h-o*m,e[t+2]=c*x+u*m+o*f-l*h,e[t+3]=u*x-o*h-l*f-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),f=l(i/2),m=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=f*u*h+c*m*x,this._y=c*m*h-f*u*x,this._z=c*u*x+f*m*h,this._w=c*u*h-f*m*x;break;case"YXZ":this._x=f*u*h+c*m*x,this._y=c*m*h-f*u*x,this._z=c*u*x-f*m*h,this._w=c*u*h+f*m*x;break;case"ZXY":this._x=f*u*h-c*m*x,this._y=c*m*h+f*u*x,this._z=c*u*x+f*m*h,this._w=c*u*h-f*m*x;break;case"ZYX":this._x=f*u*h-c*m*x,this._y=c*m*h+f*u*x,this._z=c*u*x-f*m*h,this._w=c*u*h+f*m*x;break;case"YZX":this._x=f*u*h+c*m*x,this._y=c*m*h+f*u*x,this._z=c*u*x-f*m*h,this._w=c*u*h-f*m*x;break;case"XZY":this._x=f*u*h-c*m*x,this._y=c*m*h-f*u*x,this._z=c*u*x+f*m*h,this._w=c*u*h+f*m*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+o+h;if(f>0){const m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(a-r)*m}else if(i>o&&i>h){const m=2*Math.sqrt(1+i-o-h);this._w=(u-l)/m,this._x=.25*m,this._y=(r+a)/m,this._z=(s+c)/m}else if(o>h){const m=2*Math.sqrt(1+o-i-h);this._w=(s-c)/m,this._x=(r+a)/m,this._y=.25*m,this._z=(l+u)/m}else{const m=2*Math.sqrt(1+h-i-o);this._w=(a-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const m=1-t;return this._w=m*a+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=a*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class re{constructor(e=0,t=0,i=0){re.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(sc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(sc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return ya.copy(this).projectOnVector(e),this.sub(ya)}reflect(e){return this.sub(ya.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const ya=new re,sc=new Gr;class jr{constructor(e=new re(1/0,1/0,1/0),t=new re(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Xt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xt):Xt.fromBufferAttribute(s,a),Xt.applyMatrix4(e.matrixWorld),this.expandByPoint(Xt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Qr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qr.copy(i.boundingBox)),Qr.applyMatrix4(e.matrixWorld),this.union(Qr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xt),Xt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xr),es.subVectors(this.max,xr),Li.subVectors(e.a,xr),Pi.subVectors(e.b,xr),Ni.subVectors(e.c,xr),Bn.subVectors(Pi,Li),Hn.subVectors(Ni,Pi),Kn.subVectors(Li,Ni);let t=[0,-Bn.z,Bn.y,0,-Hn.z,Hn.y,0,-Kn.z,Kn.y,Bn.z,0,-Bn.x,Hn.z,0,-Hn.x,Kn.z,0,-Kn.x,-Bn.y,Bn.x,0,-Hn.y,Hn.x,0,-Kn.y,Kn.x,0];return!Ma(t,Li,Pi,Ni,es)||(t=[1,0,0,0,1,0,0,0,1],!Ma(t,Li,Pi,Ni,es))?!1:(ts.crossVectors(Bn,Hn),t=[ts.x,ts.y,ts.z],Ma(t,Li,Pi,Ni,es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(gn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),gn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),gn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),gn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),gn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),gn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),gn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),gn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(gn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const gn=[new re,new re,new re,new re,new re,new re,new re,new re],Xt=new re,Qr=new jr,Li=new re,Pi=new re,Ni=new re,Bn=new re,Hn=new re,Kn=new re,xr=new re,es=new re,ts=new re,Jn=new re;function Ma(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Jn.fromArray(n,s);const o=r.x*Math.abs(Jn.x)+r.y*Math.abs(Jn.y)+r.z*Math.abs(Jn.z),l=e.dot(Jn),c=t.dot(Jn),u=i.dot(Jn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const n1=new jr,vr=new re,Sa=new re;class yl{constructor(e=new re,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):n1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;vr.subVectors(e,this.center);const t=vr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(vr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Sa.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(vr.copy(e.center).add(Sa)),this.expandByPoint(vr.copy(e.center).sub(Sa))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const xn=new re,ba=new re,ns=new re,zn=new re,wa=new re,is=new re,Ea=new re;class i1{constructor(e=new re,t=new re(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=xn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xn.copy(this.origin).addScaledVector(this.direction,t),xn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){ba.copy(e).add(t).multiplyScalar(.5),ns.copy(t).sub(e).normalize(),zn.copy(this.origin).sub(ba);const s=e.distanceTo(t)*.5,a=-this.direction.dot(ns),o=zn.dot(this.direction),l=-zn.dot(ns),c=zn.lengthSq(),u=Math.abs(1-a*a);let h,f,m,x;if(u>0)if(h=a*l-o,f=a*o-l,x=s*u,h>=0)if(f>=-x)if(f<=x){const v=1/u;h*=v,f*=v,m=h*(h+a*f+2*o)+f*(a*h+f+2*l)+c}else f=s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;else f<=-x?(h=Math.max(0,-(-a*s+o)),f=h>0?-s:Math.min(Math.max(-s,-l),s),m=-h*h+f*(f+2*l)+c):f<=x?(h=0,f=Math.min(Math.max(-s,-l),s),m=f*(f+2*l)+c):(h=Math.max(0,-(a*s+o)),f=h>0?s:Math.min(Math.max(-s,-l),s),m=-h*h+f*(f+2*l)+c);else f=a>0?-s:s,h=Math.max(0,-(a*f+o)),m=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(ba).addScaledVector(ns,f),m}intersectSphere(e,t){xn.subVectors(e.center,this.origin);const i=xn.dot(this.direction),r=xn.dot(xn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,a=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,a=(e.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(o=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,xn)!==null}intersectTriangle(e,t,i,r,s){wa.subVectors(t,e),is.subVectors(i,e),Ea.crossVectors(wa,is);let a=this.direction.dot(Ea),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zn.subVectors(this.origin,e);const l=o*this.direction.dot(is.crossVectors(zn,is));if(l<0)return null;const c=o*this.direction.dot(wa.cross(zn));if(c<0||l+c>a)return null;const u=-o*zn.dot(Ea);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,i,r,s,a,o,l,c,u,h,f,m,x,v,g){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,f,m,x,v,g)}set(e,t,i,r,s,a,o,l,c,u,h,f,m,x,v,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=f,p[3]=m,p[7]=x,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ii.setFromMatrixColumn(e,0).length(),s=1/Ii.setFromMatrixColumn(e,1).length(),a=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const f=a*u,m=a*h,x=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=m+x*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=x+m*c,t[10]=a*l}else if(e.order==="YXZ"){const f=l*u,m=l*h,x=c*u,v=c*h;t[0]=f+v*o,t[4]=x*o-m,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=m*o-x,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){const f=l*u,m=l*h,x=c*u,v=c*h;t[0]=f-v*o,t[4]=-a*h,t[8]=x+m*o,t[1]=m+x*o,t[5]=a*u,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const f=a*u,m=a*h,x=o*u,v=o*h;t[0]=l*u,t[4]=x*c-m,t[8]=f*c+v,t[1]=l*h,t[5]=v*c+f,t[9]=m*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const f=a*l,m=a*c,x=o*l,v=o*c;t[0]=l*u,t[4]=v-f*h,t[8]=x*h+m,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*h+x,t[10]=f-v*h}else if(e.order==="XZY"){const f=a*l,m=a*c,x=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+v,t[5]=a*u,t[9]=m*h-x,t[2]=x*h-m,t[6]=o*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(r1,e,s1)}lookAt(e,t,i){const r=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Vn.crossVectors(i,kt),Vn.lengthSq()===0&&(Math.abs(i.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Vn.crossVectors(i,kt)),Vn.normalize(),rs.crossVectors(kt,Vn),r[0]=Vn.x,r[4]=rs.x,r[8]=kt.x,r[1]=Vn.y,r[5]=rs.y,r[9]=kt.y,r[2]=Vn.z,r[6]=rs.z,r[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],m=i[13],x=i[2],v=i[6],g=i[10],p=i[14],M=i[3],_=i[7],y=i[11],L=i[15],A=r[0],C=r[4],R=r[8],b=r[12],E=r[1],k=r[5],O=r[9],G=r[13],q=r[2],X=r[6],Z=r[10],Q=r[14],N=r[3],oe=r[7],xe=r[11],ee=r[15];return s[0]=a*A+o*E+l*q+c*N,s[4]=a*C+o*k+l*X+c*oe,s[8]=a*R+o*O+l*Z+c*xe,s[12]=a*b+o*G+l*Q+c*ee,s[1]=u*A+h*E+f*q+m*N,s[5]=u*C+h*k+f*X+m*oe,s[9]=u*R+h*O+f*Z+m*xe,s[13]=u*b+h*G+f*Q+m*ee,s[2]=x*A+v*E+g*q+p*N,s[6]=x*C+v*k+g*X+p*oe,s[10]=x*R+v*O+g*Z+p*xe,s[14]=x*b+v*G+g*Q+p*ee,s[3]=M*A+_*E+y*q+L*N,s[7]=M*C+_*k+y*X+L*oe,s[11]=M*R+_*O+y*Z+L*xe,s[15]=M*b+_*G+y*Q+L*ee,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],m=e[14],x=e[3],v=e[7],g=e[11],p=e[15];return x*(+s*l*h-r*c*h-s*o*f+i*c*f+r*o*m-i*l*m)+v*(+t*l*m-t*c*f+s*a*f-r*a*m+r*c*u-s*l*u)+g*(+t*c*h-t*o*m-s*a*h+i*a*m+s*o*u-i*c*u)+p*(-r*o*u-t*l*h+t*o*f+r*a*h-i*a*f+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],m=e[11],x=e[12],v=e[13],g=e[14],p=e[15],M=h*g*c-v*f*c+v*l*m-o*g*m-h*l*p+o*f*p,_=x*f*c-u*g*c-x*l*m+a*g*m+u*l*p-a*f*p,y=u*v*c-x*h*c+x*o*m-a*v*m-u*o*p+a*h*p,L=x*h*l-u*v*l-x*o*f+a*v*f+u*o*g-a*h*g,A=t*M+i*_+r*y+s*L;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/A;return e[0]=M*C,e[1]=(v*f*s-h*g*s-v*r*m+i*g*m+h*r*p-i*f*p)*C,e[2]=(o*g*s-v*l*s+v*r*c-i*g*c-o*r*p+i*l*p)*C,e[3]=(h*l*s-o*f*s-h*r*c+i*f*c+o*r*m-i*l*m)*C,e[4]=_*C,e[5]=(u*g*s-x*f*s+x*r*m-t*g*m-u*r*p+t*f*p)*C,e[6]=(x*l*s-a*g*s-x*r*c+t*g*c+a*r*p-t*l*p)*C,e[7]=(a*f*s-u*l*s+u*r*c-t*f*c-a*r*m+t*l*m)*C,e[8]=y*C,e[9]=(x*h*s-u*v*s-x*i*m+t*v*m+u*i*p-t*h*p)*C,e[10]=(a*v*s-x*o*s+x*i*c-t*v*c-a*i*p+t*o*p)*C,e[11]=(u*o*s-a*h*s-u*i*c+t*h*c+a*i*m-t*o*m)*C,e[12]=L*C,e[13]=(u*v*r-x*h*r+x*i*f-t*v*f-u*i*g+t*h*g)*C,e[14]=(x*o*r-a*v*r-x*i*l+t*v*l+a*i*g-t*o*g)*C,e[15]=(a*h*r-u*o*r+u*i*l-t*h*l-a*i*f+t*o*f)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,f=s*c,m=s*u,x=s*h,v=a*u,g=a*h,p=o*h,M=l*c,_=l*u,y=l*h,L=i.x,A=i.y,C=i.z;return r[0]=(1-(v+p))*L,r[1]=(m+y)*L,r[2]=(x-_)*L,r[3]=0,r[4]=(m-y)*A,r[5]=(1-(f+p))*A,r[6]=(g+M)*A,r[7]=0,r[8]=(x+_)*C,r[9]=(g-M)*C,r[10]=(1-(f+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ii.set(r[0],r[1],r[2]).length();const a=Ii.set(r[4],r[5],r[6]).length(),o=Ii.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Yt.copy(this);const c=1/s,u=1/a,h=1/o;return Yt.elements[0]*=c,Yt.elements[1]*=c,Yt.elements[2]*=c,Yt.elements[4]*=u,Yt.elements[5]*=u,Yt.elements[6]*=u,Yt.elements[8]*=h,Yt.elements[9]*=h,Yt.elements[10]*=h,t.setFromRotationMatrix(Yt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Cn){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),f=(i+r)/(i-r);let m,x;if(o===Cn)m=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===zs)m=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Cn){const l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(a-s),f=(t+e)*c,m=(i+r)*u;let x,v;if(o===Cn)x=(a+s)*h,v=-2*h;else if(o===zs)x=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-m,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ii=new re,Yt=new ht,r1=new re(0,0,0),s1=new re(1,1,1),Vn=new re,rs=new re,kt=new re,ac=new ht,oc=new Gr;class Nn{constructor(e=0,t=0,i=0,r=Nn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return ac.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ac,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return oc.setFromEuler(this),this.setFromQuaternion(oc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Nn.DEFAULT_ORDER="XYZ";class au{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let a1=0;const lc=new re,Fi=new Gr,vn=new ht,ss=new re,_r=new re,o1=new re,l1=new Gr,cc=new re(1,0,0),uc=new re(0,1,0),dc=new re(0,0,1),hc={type:"added"},c1={type:"removed"},Di={type:"childadded",child:null},Aa={type:"childremoved",child:null};class zt extends or{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=lr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new re,t=new Nn,i=new Gr,r=new re(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new Ze}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new au,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.multiply(Fi),this}rotateOnWorldAxis(e,t){return Fi.setFromAxisAngle(e,t),this.quaternion.premultiply(Fi),this}rotateX(e){return this.rotateOnAxis(cc,e)}rotateY(e){return this.rotateOnAxis(uc,e)}rotateZ(e){return this.rotateOnAxis(dc,e)}translateOnAxis(e,t){return lc.copy(e).applyQuaternion(this.quaternion),this.position.add(lc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(cc,e)}translateY(e){return this.translateOnAxis(uc,e)}translateZ(e){return this.translateOnAxis(dc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ss.copy(e):ss.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),_r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vn.lookAt(_r,ss,this.up):vn.lookAt(ss,_r,this.up),this.quaternion.setFromRotationMatrix(vn),r&&(vn.extractRotation(r.matrixWorld),Fi.setFromRotationMatrix(vn),this.quaternion.premultiply(Fi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hc),Di.child=e,this.dispatchEvent(Di),Di.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(c1),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vn.multiply(e.parent.matrixWorld)),e.applyMatrix4(vn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hc),Di.child=e,this.dispatchEvent(Di),Di.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,e,o1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_r,l1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),f=a(e.skeletons),m=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}zt.DEFAULT_UP=new re(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $t=new re,_n=new re,Ca=new re,yn=new re,Ui=new re,ki=new re,fc=new re,Ta=new re,Ra=new re,La=new re,Pa=new dt,Na=new dt,Ia=new dt;class Qt{constructor(e=new re,t=new re,i=new re){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),$t.subVectors(e,t),r.cross($t);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){$t.subVectors(r,t),_n.subVectors(i,t),Ca.subVectors(e,t);const a=$t.dot($t),o=$t.dot(_n),l=$t.dot(Ca),c=_n.dot(_n),u=_n.dot(Ca),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const f=1/h,m=(c*l-o*u)*f,x=(a*u-o*l)*f;return s.set(1-m-x,x,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,yn)===null?!1:yn.x>=0&&yn.y>=0&&yn.x+yn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,yn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,yn.x),l.addScaledVector(a,yn.y),l.addScaledVector(o,yn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Pa.setScalar(0),Na.setScalar(0),Ia.setScalar(0),Pa.fromBufferAttribute(e,t),Na.fromBufferAttribute(e,i),Ia.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Pa,s.x),a.addScaledVector(Na,s.y),a.addScaledVector(Ia,s.z),a}static isFrontFacing(e,t,i,r){return $t.subVectors(i,t),_n.subVectors(e,t),$t.cross(_n).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $t.subVectors(this.c,this.b),_n.subVectors(this.a,this.b),$t.cross(_n).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Qt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Qt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Qt.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Qt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Qt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ui.subVectors(r,i),ki.subVectors(s,i),Ta.subVectors(e,i);const l=Ui.dot(Ta),c=ki.dot(Ta);if(l<=0&&c<=0)return t.copy(i);Ra.subVectors(e,r);const u=Ui.dot(Ra),h=ki.dot(Ra);if(u>=0&&h<=u)return t.copy(r);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Ui,a);La.subVectors(e,s);const m=Ui.dot(La),x=ki.dot(La);if(x>=0&&m<=x)return t.copy(s);const v=m*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(ki,o);const g=u*x-m*h;if(g<=0&&h-u>=0&&m-x>=0)return fc.subVectors(s,r),o=(h-u)/(h-u+(m-x)),t.copy(r).addScaledVector(fc,o);const p=1/(g+v+f);return a=v*p,o=f*p,t.copy(i).addScaledVector(Ui,a).addScaledVector(ki,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const ou={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gn={h:0,s:0,l:0},as={h:0,s:0,l:0};function Fa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class st{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=Zf(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Fa(a,s,e+1/3),this.g=Fa(a,s,e),this.b=Fa(a,s,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,t=Bt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const i=ou[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Tn(e.r),this.g=Tn(e.g),this.b=Tn(e.b),this}copyLinearToSRGB(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return et.fromWorkingColorSpace(Ct.copy(this),e),Math.round(Mt(Ct.r*255,0,255))*65536+Math.round(Mt(Ct.g*255,0,255))*256+Math.round(Mt(Ct.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Ct.copy(this),t);const i=Ct.r,r=Ct.g,s=Ct.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Bt){et.fromWorkingColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,r=Ct.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Gn),this.setHSL(Gn.h+e,Gn.s+t,Gn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Gn),e.getHSL(as);const i=xa(Gn.h,as.h,t),r=xa(Gn.s,as.s,t),s=xa(Gn.l,as.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new st;st.NAMES=ou;let u1=0;class $s extends or{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:u1++}),this.uuid=lr(),this.name="",this.blending=$i,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=co,this.blendDst=uo,this.blendEquation=ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=er,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$l,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ti,this.stencilZFail=Ti,this.stencilZPass=Ti,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==$i&&(i.blending=this.blending),this.side!==Ln&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==co&&(i.blendSrc=this.blendSrc),this.blendDst!==uo&&(i.blendDst=this.blendDst),this.blendEquation!==ui&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==er&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$l&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ti&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ti&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ti&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class lu extends $s{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Nn,this.combine=j0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pt=new re,os=new be;class nn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Kl,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)os.fromBufferAttribute(this,t),os.applyMatrix3(e),this.setXY(t,os.x,os.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=gr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=gr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=gr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=gr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=gr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Kl&&(e.usage=this.usage),e}}class cu extends nn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class uu extends nn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends nn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let d1=0;const Wt=new ht,Da=new zt,Oi=new re,Ot=new jr,yr=new jr,xt=new re;class Gt extends or{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=lr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(iu(e)?uu:cu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,i){return Wt.makeTranslation(e,t,i),this.applyMatrix4(Wt),this}scale(e,t,i){return Wt.makeScale(e,t,i),this.applyMatrix4(Wt),this}lookAt(e){return Da.lookAt(e),Da.updateMatrix(),this.applyMatrix4(Da.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new jr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new re(-1/0,-1/0,-1/0),new re(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Ot.setFromBufferAttribute(s),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new re,1/0);return}if(e){const i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];yr.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Ot.min,yr.min),Ot.expandByPoint(xt),xt.addVectors(Ot.max,yr.max),Ot.expandByPoint(xt)):(Ot.expandByPoint(yr.min),Ot.expandByPoint(yr.max))}Ot.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(xt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xt.fromBufferAttribute(o,c),l&&(Oi.fromBufferAttribute(e,c),xt.add(Oi)),r=Math.max(r,i.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<i.count;R++)o[R]=new re,l[R]=new re;const c=new re,u=new re,h=new re,f=new be,m=new be,x=new be,v=new re,g=new re;function p(R,b,E){c.fromBufferAttribute(i,R),u.fromBufferAttribute(i,b),h.fromBufferAttribute(i,E),f.fromBufferAttribute(s,R),m.fromBufferAttribute(s,b),x.fromBufferAttribute(s,E),u.sub(c),h.sub(c),m.sub(f),x.sub(f);const k=1/(m.x*x.y-x.x*m.y);isFinite(k)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(h,-m.y).multiplyScalar(k),g.copy(h).multiplyScalar(m.x).addScaledVector(u,-x.x).multiplyScalar(k),o[R].add(v),o[b].add(v),o[E].add(v),l[R].add(g),l[b].add(g),l[E].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let R=0,b=M.length;R<b;++R){const E=M[R],k=E.start,O=E.count;for(let G=k,q=k+O;G<q;G+=3)p(e.getX(G+0),e.getX(G+1),e.getX(G+2))}const _=new re,y=new re,L=new re,A=new re;function C(R){L.fromBufferAttribute(r,R),A.copy(L);const b=o[R];_.copy(b),_.sub(L.multiplyScalar(L.dot(b))).normalize(),y.crossVectors(A,b);const k=y.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,k)}for(let R=0,b=M.length;R<b;++R){const E=M[R],k=E.start,O=E.count;for(let G=k,q=k+O;G<q;G+=3)C(e.getX(G+0)),C(e.getX(G+1)),C(e.getX(G+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new nn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);const r=new re,s=new re,a=new re,o=new re,l=new re,c=new re,u=new re,h=new re;if(e)for(let f=0,m=e.count;f<m;f+=3){const x=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=t.count;f<m;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,f=new c.constructor(l.length*u);let m=0,x=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?m=l[v]*o.data.stride+o.offset:m=l[v]*u;for(let p=0;p<u;p++)f[x++]=c[m++]}return new nn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const f=c[u],m=e(f,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const m=c[h];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let f=0,m=h.length;f<m;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const pc=new ht,Qn=new i1,ls=new yl,mc=new re,cs=new re,us=new re,ds=new re,Ua=new re,hs=new re,gc=new re,fs=new re;class Tt extends zt{constructor(e=new Gt,t=new lu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){hs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(Ua.fromBufferAttribute(h,e),a?hs.addScaledVector(Ua,u):hs.addScaledVector(Ua.sub(t),u))}t.add(hs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ls.copy(i.boundingSphere),ls.applyMatrix4(s),Qn.copy(e.ray).recast(e.near),!(ls.containsPoint(Qn.origin)===!1&&(Qn.intersectSphere(ls,mc)===null||Qn.origin.distanceToSquared(mc)>(e.far-e.near)**2))&&(pc.copy(s).invert(),Qn.copy(e.ray).applyMatrix4(pc),!(i.boundingBox!==null&&Qn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Qn)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,m=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){const g=f[x],p=a[g.materialIndex],M=Math.max(g.start,m.start),_=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let y=M,L=_;y<L;y+=3){const A=o.getX(y),C=o.getX(y+1),R=o.getX(y+2);r=ps(this,p,e,i,c,u,h,A,C,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let g=x,p=v;g<p;g+=3){const M=o.getX(g),_=o.getX(g+1),y=o.getX(g+2);r=ps(this,a,e,i,c,u,h,M,_,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=f.length;x<v;x++){const g=f[x],p=a[g.materialIndex],M=Math.max(g.start,m.start),_=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let y=M,L=_;y<L;y+=3){const A=y,C=y+1,R=y+2;r=ps(this,p,e,i,c,u,h,A,C,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const x=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let g=x,p=v;g<p;g+=3){const M=g,_=g+1,y=g+2;r=ps(this,a,e,i,c,u,h,M,_,y),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function h1(n,e,t,i,r,s,a,o){let l;if(e.side===Dt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Ln,o),l===null)return null;fs.copy(o),fs.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(fs);return c<t.near||c>t.far?null:{distance:c,point:fs.clone(),object:n}}function ps(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,cs),n.getVertexPosition(l,us),n.getVertexPosition(c,ds);const u=h1(n,e,t,i,cs,us,ds,gc);if(u){const h=new re;Qt.getBarycoord(gc,cs,us,ds,h),r&&(u.uv=Qt.getInterpolatedAttribute(r,o,l,c,h,new be)),s&&(u.uv1=Qt.getInterpolatedAttribute(s,o,l,c,h,new be)),a&&(u.normal=Qt.getInterpolatedAttribute(a,o,l,c,h,new re),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new re,materialIndex:0};Qt.getNormal(cs,us,ds,f.normal),u.face=f,u.barycoord=h}return u}class cr extends Gt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let f=0,m=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2));function x(v,g,p,M,_,y,L,A,C,R,b){const E=y/C,k=L/R,O=y/2,G=L/2,q=A/2,X=C+1,Z=R+1;let Q=0,N=0;const oe=new re;for(let xe=0;xe<Z;xe++){const ee=xe*k-G;for(let ge=0;ge<X;ge++){const Ee=ge*E-O;oe[v]=Ee*M,oe[g]=ee*_,oe[p]=q,c.push(oe.x,oe.y,oe.z),oe[v]=0,oe[g]=0,oe[p]=A>0?1:-1,u.push(oe.x,oe.y,oe.z),h.push(ge/C),h.push(1-xe/R),Q+=1}}for(let xe=0;xe<R;xe++)for(let ee=0;ee<C;ee++){const ge=f+ee+X*xe,Ee=f+ee+X*(xe+1),z=f+(ee+1)+X*(xe+1),B=f+(ee+1)+X*xe;l.push(ge,Ee,B),l.push(Ee,z,B),N+=6}o.addGroup(m,N,b),m+=N,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new cr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function sr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Lt(n){const e={};for(let t=0;t<n.length;t++){const i=sr(n[t]);for(const r in i)e[r]=i[r]}return e}function f1(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function du(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const p1={clone:sr,merge:Lt};var m1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,g1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vt extends $s{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=m1,this.fragmentShader=g1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=sr(e.uniforms),this.uniformsGroups=f1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class hu extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=Cn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new re,xc=new be,vc=new be;class Ht extends hu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Yo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ga*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yo*2*Math.atan(Math.tan(ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,xc,vc),t.subVectors(vc,xc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ga*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Bi=-90,Hi=1;class x1 extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ht(Bi,Hi,e,t);r.layers=this.layers,this.add(r);const s=new Ht(Bi,Hi,e,t);s.layers=this.layers,this.add(s);const a=new Ht(Bi,Hi,e,t);a.layers=this.layers,this.add(a);const o=new Ht(Bi,Hi,e,t);o.layers=this.layers,this.add(o);const l=new Ht(Bi,Hi,e,t);l.layers=this.layers,this.add(l);const c=new Ht(Bi,Hi,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,m),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class fu extends Pt{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:tr,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class v1 extends Yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new fu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:fn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new cr(5,5,5),s=new Vt({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:qn});s.uniforms.tEquirect.value=t;const a=new Tt(r,s),o=t.minFilter;return t.minFilter===fi&&(t.minFilter=fn),new x1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const ka=new re,_1=new re,y1=new Ze;class li{constructor(e=new re(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ka.subVectors(i,t).cross(_1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ka),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||y1.getNormalMatrix(e),r=this.coplanarPoint(ka).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const ei=new yl,ms=new re;class pu{constructor(e=new li,t=new li,i=new li,r=new li,s=new li,a=new li){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Cn){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],f=r[7],m=r[8],x=r[9],v=r[10],g=r[11],p=r[12],M=r[13],_=r[14],y=r[15];if(i[0].setComponents(l-s,f-c,g-m,y-p).normalize(),i[1].setComponents(l+s,f+c,g+m,y+p).normalize(),i[2].setComponents(l+a,f+u,g+x,y+M).normalize(),i[3].setComponents(l-a,f-u,g-x,y-M).normalize(),i[4].setComponents(l-o,f-h,g-v,y-_).normalize(),t===Cn)i[5].setComponents(l+o,f+h,g+v,y+_).normalize();else if(t===zs)i[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ei.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ei.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ei)}intersectsSprite(e){return ei.center.set(0,0,0),ei.radius=.7071067811865476,ei.applyMatrix4(e.matrixWorld),this.intersectsSphere(ei)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(ms.x=r.normal.x>0?e.max.x:e.min.x,ms.y=r.normal.y>0?e.max.y:e.min.y,ms.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ms)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function mu(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function M1(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),o.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((m,x)=>m.start-x.start);let f=0;for(let m=1;m<h.length;m++){const x=h[f],v=h[m];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++f,h[f]=v)}h.length=f+1;for(let m=0,x=h.length;m<x;m++){const v=h[m];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class ur extends Gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,f=t/l,m=[],x=[],v=[],g=[];for(let p=0;p<u;p++){const M=p*f-a;for(let _=0;_<c;_++){const y=_*h-s;x.push(y,-M,0),v.push(0,0,1),g.push(_/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const _=M+c*p,y=M+c*(p+1),L=M+1+c*(p+1),A=M+1+c*p;m.push(_,y,A),m.push(y,L,A)}this.setIndex(m),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ur(e.width,e.height,e.widthSegments,e.heightSegments)}}var S1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b1=`#ifdef USE_ALPHAHASH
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
#endif`,w1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,E1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,A1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,C1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,T1=`#ifdef USE_AOMAP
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
#endif`,R1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,L1=`#ifdef USE_BATCHING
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
#endif`,P1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,N1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,I1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,F1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,D1=`#ifdef USE_IRIDESCENCE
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
#endif`,U1=`#ifdef USE_BUMPMAP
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
#endif`,k1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,B1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,H1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,z1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,V1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,G1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,W1=`#define PI 3.141592653589793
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
} // validated`,Z1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,q1=`vec3 transformedNormal = objectNormal;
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
#endif`,X1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,K1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J1="gl_FragColor = linearToOutputTexel( gl_FragColor );",Q1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ep=`#ifdef USE_ENVMAP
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
#endif`,tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,np=`#ifdef USE_ENVMAP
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
#endif`,ip=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ap=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,op=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,lp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,cp=`#ifdef USE_GRADIENTMAP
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
}`,up=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,fp=`uniform bool receiveShadow;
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
#endif`,pp=`#ifdef USE_ENVMAP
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
#endif`,mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_p=`PhysicalMaterial material;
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
#endif`,yp=`struct PhysicalMaterial {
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
}`,Mp=`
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
#endif`,Sp=`#if defined( RE_IndirectDiffuse )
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
#endif`,bp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,wp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ep=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ap=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Lp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Pp=`#if defined( USE_POINTS_UV )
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
#endif`,Np=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ip=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Dp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Up=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,kp=`#ifdef USE_MORPHTARGETS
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
#endif`,Op=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jp=`#ifdef USE_NORMALMAP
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
#endif`,Wp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Yp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,$p=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,e2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,n2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,i2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,r2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,a2=`float getShadowMask() {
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
}`,o2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,l2=`#ifdef USE_SKINNING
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
#endif`,c2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,u2=`#ifdef USE_SKINNING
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
#endif`,d2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,h2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,p2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,m2=`#ifdef USE_TRANSMISSION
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
#endif`,g2=`#ifdef USE_TRANSMISSION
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
#endif`,x2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,y2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const M2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S2=`uniform sampler2D t2D;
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
}`,b2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,w2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,E2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,A2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,C2=`#include <common>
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
}`,T2=`#if DEPTH_PACKING == 3200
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
}`,R2=`#define DISTANCE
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
}`,L2=`#define DISTANCE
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
}`,P2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,I2=`uniform float scale;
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
}`,F2=`uniform vec3 diffuse;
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
}`,D2=`#include <common>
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
}`,U2=`uniform vec3 diffuse;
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
}`,k2=`#define LAMBERT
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
}`,O2=`#define LAMBERT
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
}`,B2=`#define MATCAP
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
}`,H2=`#define MATCAP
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
}`,z2=`#define NORMAL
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
}`,V2=`#define NORMAL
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
}`,G2=`#define PHONG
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
}`,j2=`#define PHONG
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
}`,W2=`#define STANDARD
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
}`,Z2=`#define STANDARD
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
}`,q2=`#define TOON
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
}`,X2=`#define TOON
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
}`,Y2=`uniform float size;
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
}`,$2=`uniform vec3 diffuse;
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
}`,K2=`#include <common>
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
}`,J2=`uniform vec3 color;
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
}`,Q2=`uniform float rotation;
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
}`,em=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:S1,alphahash_pars_fragment:b1,alphamap_fragment:w1,alphamap_pars_fragment:E1,alphatest_fragment:A1,alphatest_pars_fragment:C1,aomap_fragment:T1,aomap_pars_fragment:R1,batching_pars_vertex:L1,batching_vertex:P1,begin_vertex:N1,beginnormal_vertex:I1,bsdfs:F1,iridescence_fragment:D1,bumpmap_pars_fragment:U1,clipping_planes_fragment:k1,clipping_planes_pars_fragment:O1,clipping_planes_pars_vertex:B1,clipping_planes_vertex:H1,color_fragment:z1,color_pars_fragment:V1,color_pars_vertex:G1,color_vertex:j1,common:W1,cube_uv_reflection_fragment:Z1,defaultnormal_vertex:q1,displacementmap_pars_vertex:X1,displacementmap_vertex:Y1,emissivemap_fragment:$1,emissivemap_pars_fragment:K1,colorspace_fragment:J1,colorspace_pars_fragment:Q1,envmap_fragment:ep,envmap_common_pars_fragment:tp,envmap_pars_fragment:np,envmap_pars_vertex:ip,envmap_physical_pars_fragment:pp,envmap_vertex:rp,fog_vertex:sp,fog_pars_vertex:ap,fog_fragment:op,fog_pars_fragment:lp,gradientmap_pars_fragment:cp,lightmap_pars_fragment:up,lights_lambert_fragment:dp,lights_lambert_pars_fragment:hp,lights_pars_begin:fp,lights_toon_fragment:mp,lights_toon_pars_fragment:gp,lights_phong_fragment:xp,lights_phong_pars_fragment:vp,lights_physical_fragment:_p,lights_physical_pars_fragment:yp,lights_fragment_begin:Mp,lights_fragment_maps:Sp,lights_fragment_end:bp,logdepthbuf_fragment:wp,logdepthbuf_pars_fragment:Ep,logdepthbuf_pars_vertex:Ap,logdepthbuf_vertex:Cp,map_fragment:Tp,map_pars_fragment:Rp,map_particle_fragment:Lp,map_particle_pars_fragment:Pp,metalnessmap_fragment:Np,metalnessmap_pars_fragment:Ip,morphinstance_vertex:Fp,morphcolor_vertex:Dp,morphnormal_vertex:Up,morphtarget_pars_vertex:kp,morphtarget_vertex:Op,normal_fragment_begin:Bp,normal_fragment_maps:Hp,normal_pars_fragment:zp,normal_pars_vertex:Vp,normal_vertex:Gp,normalmap_pars_fragment:jp,clearcoat_normal_fragment_begin:Wp,clearcoat_normal_fragment_maps:Zp,clearcoat_pars_fragment:qp,iridescence_pars_fragment:Xp,opaque_fragment:Yp,packing:$p,premultiplied_alpha_fragment:Kp,project_vertex:Jp,dithering_fragment:Qp,dithering_pars_fragment:e2,roughnessmap_fragment:t2,roughnessmap_pars_fragment:n2,shadowmap_pars_fragment:i2,shadowmap_pars_vertex:r2,shadowmap_vertex:s2,shadowmask_pars_fragment:a2,skinbase_vertex:o2,skinning_pars_vertex:l2,skinning_vertex:c2,skinnormal_vertex:u2,specularmap_fragment:d2,specularmap_pars_fragment:h2,tonemapping_fragment:f2,tonemapping_pars_fragment:p2,transmission_fragment:m2,transmission_pars_fragment:g2,uv_pars_fragment:x2,uv_pars_vertex:v2,uv_vertex:_2,worldpos_vertex:y2,background_vert:M2,background_frag:S2,backgroundCube_vert:b2,backgroundCube_frag:w2,cube_vert:E2,cube_frag:A2,depth_vert:C2,depth_frag:T2,distanceRGBA_vert:R2,distanceRGBA_frag:L2,equirect_vert:P2,equirect_frag:N2,linedashed_vert:I2,linedashed_frag:F2,meshbasic_vert:D2,meshbasic_frag:U2,meshlambert_vert:k2,meshlambert_frag:O2,meshmatcap_vert:B2,meshmatcap_frag:H2,meshnormal_vert:z2,meshnormal_frag:V2,meshphong_vert:G2,meshphong_frag:j2,meshphysical_vert:W2,meshphysical_frag:Z2,meshtoon_vert:q2,meshtoon_frag:X2,points_vert:Y2,points_frag:$2,shadow_vert:K2,shadow_frag:J2,sprite_vert:Q2,sprite_frag:em},De={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},dn={basic:{uniforms:Lt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Lt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Lt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Lt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Lt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Lt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Lt([De.points,De.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Lt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Lt([De.common,De.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Lt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Lt([De.sprite,De.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Lt([De.common,De.displacementmap,{referencePosition:{value:new re},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Lt([De.lights,De.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};dn.physical={uniforms:Lt([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const gs={r:0,b:0,g:0},ti=new Nn,tm=new ht;function nm(n,e,t,i,r,s,a){const o=new st(0);let l=s===!0?0:1,c,u,h=null,f=0,m=null;function x(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1;const y=x(M);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,_){const y=x(_);y&&(y.isCubeTexture||y.mapping===Xs)?(u===void 0&&(u=new Tt(new cr(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:sr(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,A,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ti.copy(_.backgroundRotation),ti.x*=-1,ti.y*=-1,ti.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(ti)),u.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,(h!==y||f!==y.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,m=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Tt(new ur(2,2),new Vt({name:"BackgroundMaterial",uniforms:sr(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,m=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,_){M.getRGB(gs,du(n)),i.buffers.color.setClear(gs.r,gs.g,gs.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:g}}function im(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null);let s=r,a=!1;function o(E,k,O,G,q){let X=!1;const Z=h(G,O,k);s!==Z&&(s=Z,c(s.object)),X=m(E,G,O,q),X&&x(E,G,O,q),q!==null&&e.update(q,n.ELEMENT_ARRAY_BUFFER),(X||a)&&(a=!1,y(E,k,O,G),q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(q).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function h(E,k,O){const G=O.wireframe===!0;let q=i[E.id];q===void 0&&(q={},i[E.id]=q);let X=q[k.id];X===void 0&&(X={},q[k.id]=X);let Z=X[G];return Z===void 0&&(Z=f(l()),X[G]=Z),Z}function f(E){const k=[],O=[],G=[];for(let q=0;q<t;q++)k[q]=0,O[q]=0,G[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:O,attributeDivisors:G,object:E,attributes:{},index:null}}function m(E,k,O,G){const q=s.attributes,X=k.attributes;let Z=0;const Q=O.getAttributes();for(const N in Q)if(Q[N].location>=0){const xe=q[N];let ee=X[N];if(ee===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(ee=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(ee=E.instanceColor)),xe===void 0||xe.attribute!==ee||ee&&xe.data!==ee.data)return!0;Z++}return s.attributesNum!==Z||s.index!==G}function x(E,k,O,G){const q={},X=k.attributes;let Z=0;const Q=O.getAttributes();for(const N in Q)if(Q[N].location>=0){let xe=X[N];xe===void 0&&(N==="instanceMatrix"&&E.instanceMatrix&&(xe=E.instanceMatrix),N==="instanceColor"&&E.instanceColor&&(xe=E.instanceColor));const ee={};ee.attribute=xe,xe&&xe.data&&(ee.data=xe.data),q[N]=ee,Z++}s.attributes=q,s.attributesNum=Z,s.index=G}function v(){const E=s.newAttributes;for(let k=0,O=E.length;k<O;k++)E[k]=0}function g(E){p(E,0)}function p(E,k){const O=s.newAttributes,G=s.enabledAttributes,q=s.attributeDivisors;O[E]=1,G[E]===0&&(n.enableVertexAttribArray(E),G[E]=1),q[E]!==k&&(n.vertexAttribDivisor(E,k),q[E]=k)}function M(){const E=s.newAttributes,k=s.enabledAttributes;for(let O=0,G=k.length;O<G;O++)k[O]!==E[O]&&(n.disableVertexAttribArray(O),k[O]=0)}function _(E,k,O,G,q,X,Z){Z===!0?n.vertexAttribIPointer(E,k,O,q,X):n.vertexAttribPointer(E,k,O,G,q,X)}function y(E,k,O,G){v();const q=G.attributes,X=O.getAttributes(),Z=k.defaultAttributeValues;for(const Q in X){const N=X[Q];if(N.location>=0){let oe=q[Q];if(oe===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(oe=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(oe=E.instanceColor)),oe!==void 0){const xe=oe.normalized,ee=oe.itemSize,ge=e.get(oe);if(ge===void 0)continue;const Ee=ge.buffer,z=ge.type,B=ge.bytesPerElement,D=z===n.INT||z===n.UNSIGNED_INT||oe.gpuType===pl;if(oe.isInterleavedBufferAttribute){const P=oe.data,se=P.stride,ve=oe.offset;if(P.isInstancedInterleavedBuffer){for(let V=0;V<N.locationSize;V++)p(N.location+V,P.meshPerAttribute);E.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let V=0;V<N.locationSize;V++)g(N.location+V);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let V=0;V<N.locationSize;V++)_(N.location+V,ee/N.locationSize,z,xe,se*B,(ve+ee/N.locationSize*V)*B,D)}else{if(oe.isInstancedBufferAttribute){for(let P=0;P<N.locationSize;P++)p(N.location+P,oe.meshPerAttribute);E.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let P=0;P<N.locationSize;P++)g(N.location+P);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let P=0;P<N.locationSize;P++)_(N.location+P,ee/N.locationSize,z,xe,ee*B,ee/N.locationSize*P*B,D)}}else if(Z!==void 0){const xe=Z[Q];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv(N.location,xe);break;case 3:n.vertexAttrib3fv(N.location,xe);break;case 4:n.vertexAttrib4fv(N.location,xe);break;default:n.vertexAttrib1fv(N.location,xe)}}}}M()}function L(){R();for(const E in i){const k=i[E];for(const O in k){const G=k[O];for(const q in G)u(G[q].object),delete G[q];delete k[O]}delete i[E]}}function A(E){if(i[E.id]===void 0)return;const k=i[E.id];for(const O in k){const G=k[O];for(const q in G)u(G[q].object),delete G[q];delete k[O]}delete i[E.id]}function C(E){for(const k in i){const O=i[k];if(O[E.id]===void 0)continue;const G=O[E.id];for(const q in G)u(G[q].object),delete G[q];delete O[E.id]}}function R(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:A,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:g,disableUnusedAttributes:M}}function rm(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let m=0;for(let x=0;x<h;x++)m+=u[x];t.update(m,i,1)}function l(c,u,h,f){if(h===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let x=0;x<c.length;x++)a(c[x],u[x],f[x]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let x=0;for(let v=0;v<h;v++)x+=u[v]*f[v];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function sm(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==en&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const R=C===Vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Pn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==An&&!R)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:m,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:L,maxSamples:A}}function am(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new li,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const m=h.length!==0||f||i!==0||r;return r=f,i=h.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,m){const x=h.clippingPlanes,v=h.clipIntersection,g=h.clipShadows,p=n.get(h);if(!r||x===null||x.length===0||s&&!g)s?u(null):c();else{const M=s?0:i,_=M*4;let y=p.clippingState||null;l.value=y,y=u(x,f,_,m);for(let L=0;L!==_;++L)y[L]=t[L];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,m,x){const v=h!==null?h.length:0;let g=null;if(v!==0){if(g=l.value,x!==!0||g===null){const p=m+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let _=0,y=m;_!==v;++_,y+=4)a.copy(h[_]).applyMatrix4(M,o),a.normal.toArray(g,y),g[y+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function om(n){let e=new WeakMap;function t(a,o){return o===_o?a.mapping=tr:o===yo&&(a.mapping=nr),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===_o||o===yo)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new v1(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class $o extends hu{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const qi=4,_c=[.125,.215,.35,.446,.526,.582],di=20,Oa=new $o,yc=new st;let Ba=null,Ha=0,za=0,Va=!1;const ci=(1+Math.sqrt(5))/2,zi=1/ci,Mc=[new re(-ci,zi,0),new re(ci,zi,0),new re(-zi,0,ci),new re(zi,0,ci),new re(0,ci,-zi),new re(0,ci,zi),new re(-1,1,-1),new re(1,1,-1),new re(-1,1,1),new re(1,1,1)];class Sc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ba=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ba,Ha,za),this._renderer.xr.enabled=Va,e.scissorTest=!1,xs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===tr||e.mapping===nr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ba=this._renderer.getRenderTarget(),Ha=this._renderer.getActiveCubeFace(),za=this._renderer.getActiveMipmapLevel(),Va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:fn,minFilter:fn,generateMipmaps:!1,type:Vr,format:en,colorSpace:ar,depthBuffer:!1},r=bc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lm(s)),this._blurMaterial=cm(s,e,t)}return r}_compileMaterial(e){const t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,Oa)}_sceneToCubeUV(e,t,i,r){const o=new Ht(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(yc),u.toneMapping=Xn,u.autoClear=!1;const m=new lu({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),x=new Tt(new cr,m);let v=!1;const g=e.background;g?g.isColor&&(m.color.copy(g),e.background=null,v=!0):(m.color.copy(yc),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const _=this._cubeSize;xs(r,M*_,p>2?_:0,_,_),u.setRenderTarget(r),v&&u.render(x,o),u.render(e,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===tr||e.mapping===nr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;xs(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Oa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Mc[(r-s-1)%Mc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Tt(this._lodPlanes[r],c),f=c.uniforms,m=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*di-1),v=s/x,g=isFinite(s)?1+Math.floor(u*v):di;g>di&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${di}`);const p=[];let M=0;for(let C=0;C<di;++C){const R=C/v,b=Math.exp(-R*R/2);p.push(b),C===0?M+=b:C<g&&(M+=2*b)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:_}=this;f.dTheta.value=x,f.mipInt.value=_-i;const y=this._sizeLods[r],L=3*y*(r>_-qi?r-_+qi:0),A=4*(this._cubeSize-y);xs(t,L,A,3*y,2*y),l.setRenderTarget(t),l.render(h,Oa)}}function lm(n){const e=[],t=[],i=[];let r=n;const s=n-qi+1+_c.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-qi?l=_c[a-n+qi-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],m=6,x=6,v=3,g=2,p=1,M=new Float32Array(v*x*m),_=new Float32Array(g*x*m),y=new Float32Array(p*x*m);for(let A=0;A<m;A++){const C=A%3*2/3-1,R=A>2?0:-1,b=[C,R,0,C+2/3,R,0,C+2/3,R+1,0,C,R,0,C+2/3,R+1,0,C,R+1,0];M.set(b,v*x*A),_.set(f,g*x*A);const E=[A,A,A,A,A,A];y.set(E,p*x*A)}const L=new Gt;L.setAttribute("position",new nn(M,v)),L.setAttribute("uv",new nn(_,g)),L.setAttribute("faceIndex",new nn(y,p)),e.push(L),r>qi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function bc(n,e,t){const i=new Yn(n,e,t);return i.texture.mapping=Xs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xs(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function cm(n,e,t){const i=new Float32Array(di),r=new re(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:di,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function wc(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ml(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ec(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ml(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function Ml(){return`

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
	`}function um(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===_o||l===yo,u=l===tr||l===nr;if(c||u){let h=e.get(o);const f=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Sc(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const m=o.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new Sc(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function dm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Ar("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function hm(n,e,t,i){const r={},s=new WeakMap;function a(h){const f=h.target;f.index!==null&&e.remove(f.index);for(const x in f.attributes)e.remove(f.attributes[x]);for(const x in f.morphAttributes){const v=f.morphAttributes[x];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",a),delete r[f.id];const m=s.get(f);m&&(e.remove(m),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(h,f){return r[f.id]===!0||(f.addEventListener("dispose",a),r[f.id]=!0,t.memory.geometries++),f}function l(h){const f=h.attributes;for(const x in f)e.update(f[x],n.ARRAY_BUFFER);const m=h.morphAttributes;for(const x in m){const v=m[x];for(let g=0,p=v.length;g<p;g++)e.update(v[g],n.ARRAY_BUFFER)}}function c(h){const f=[],m=h.index,x=h.attributes.position;let v=0;if(m!==null){const M=m.array;v=m.version;for(let _=0,y=M.length;_<y;_+=3){const L=M[_+0],A=M[_+1],C=M[_+2];f.push(L,A,A,C,C,L)}}else if(x!==void 0){const M=x.array;v=x.version;for(let _=0,y=M.length/3-1;_<y;_+=3){const L=_+0,A=_+1,C=_+2;f.push(L,A,A,C,C,L)}}else return;const g=new(iu(f)?uu:cu)(f,1);g.version=v;const p=s.get(h);p&&e.remove(p),s.set(h,g)}function u(h){const f=s.get(h);if(f){const m=h.index;m!==null&&f.version<m.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function fm(n,e,t){let i;function r(f){i=f}let s,a;function o(f){s=f.type,a=f.bytesPerElement}function l(f,m){n.drawElements(i,m,s,f*a),t.update(m,i,1)}function c(f,m,x){x!==0&&(n.drawElementsInstanced(i,m,s,f*a,x),t.update(m,i,x))}function u(f,m,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,f,0,x);let g=0;for(let p=0;p<x;p++)g+=m[p];t.update(g,i,1)}function h(f,m,x,v){if(x===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)c(f[p]/a,m[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,m,0,s,f,0,v,0,x);let p=0;for(let M=0;M<x;M++)p+=m[M]*v[M];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function pm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function mm(n,e,t){const i=new WeakMap,r=new dt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let f=i.get(o);if(f===void 0||f.count!==h){let b=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();const m=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const A=new Float32Array(y*L*4*h),C=new su(A,y,L,h);C.type=An,C.needsUpdate=!0;const R=_*4;for(let E=0;E<h;E++){const k=g[E],O=p[E],G=M[E],q=y*L*4*E;for(let X=0;X<k.count;X++){const Z=X*R;m===!0&&(r.fromBufferAttribute(k,X),A[q+Z+0]=r.x,A[q+Z+1]=r.y,A[q+Z+2]=r.z,A[q+Z+3]=0),x===!0&&(r.fromBufferAttribute(O,X),A[q+Z+4]=r.x,A[q+Z+5]=r.y,A[q+Z+6]=r.z,A[q+Z+7]=0),v===!0&&(r.fromBufferAttribute(G,X),A[q+Z+8]=r.x,A[q+Z+9]=r.y,A[q+Z+10]=r.z,A[q+Z+11]=G.itemSize===4?r.w:1)}}f={count:h,texture:C,size:new be(y,L)},i.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];const x=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function gm(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class gu extends Pt{constructor(e,t,i,r,s,a,o,l,c,u=Ki){if(u!==Ki&&u!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ki&&(i=Si),i===void 0&&u===rr&&(i=ir),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const xu=new Pt,Ac=new gu(1,1),vu=new su,_u=new t1,yu=new fu,Cc=[],Tc=[],Rc=new Float32Array(16),Lc=new Float32Array(9),Pc=new Float32Array(4);function dr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Cc[r];if(s===void 0&&(s=new Float32Array(r),Cc[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ks(n,e){let t=Tc[e];t===void 0&&(t=new Int32Array(e),Tc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function xm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function vm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2fv(this.addr,e),gt(t,e)}}function _m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;n.uniform3fv(this.addr,e),gt(t,e)}}function ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4fv(this.addr,e),gt(t,e)}}function Mm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Pc.set(i),n.uniformMatrix2fv(this.addr,!1,Pc),gt(t,i)}}function Sm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Lc.set(i),n.uniformMatrix3fv(this.addr,!1,Lc),gt(t,i)}}function bm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Rc.set(i),n.uniformMatrix4fv(this.addr,!1,Rc),gt(t,i)}}function wm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Em(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2iv(this.addr,e),gt(t,e)}}function Am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3iv(this.addr,e),gt(t,e)}}function Cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4iv(this.addr,e),gt(t,e)}}function Tm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Rm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2uiv(this.addr,e),gt(t,e)}}function Lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3uiv(this.addr,e),gt(t,e)}}function Pm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4uiv(this.addr,e),gt(t,e)}}function Nm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Ac.compareFunction=nu,s=Ac):s=xu,t.setTexture2D(e||s,r)}function Im(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||_u,r)}function Fm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||yu,r)}function Dm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||vu,r)}function Um(n){switch(n){case 5126:return xm;case 35664:return vm;case 35665:return _m;case 35666:return ym;case 35674:return Mm;case 35675:return Sm;case 35676:return bm;case 5124:case 35670:return wm;case 35667:case 35671:return Em;case 35668:case 35672:return Am;case 35669:case 35673:return Cm;case 5125:return Tm;case 36294:return Rm;case 36295:return Lm;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Nm;case 35679:case 36299:case 36307:return Im;case 35680:case 36300:case 36308:case 36293:return Fm;case 36289:case 36303:case 36311:case 36292:return Dm}}function km(n,e){n.uniform1fv(this.addr,e)}function Om(n,e){const t=dr(e,this.size,2);n.uniform2fv(this.addr,t)}function Bm(n,e){const t=dr(e,this.size,3);n.uniform3fv(this.addr,t)}function Hm(n,e){const t=dr(e,this.size,4);n.uniform4fv(this.addr,t)}function zm(n,e){const t=dr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vm(n,e){const t=dr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Gm(n,e){const t=dr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function jm(n,e){n.uniform1iv(this.addr,e)}function Wm(n,e){n.uniform2iv(this.addr,e)}function Zm(n,e){n.uniform3iv(this.addr,e)}function qm(n,e){n.uniform4iv(this.addr,e)}function Xm(n,e){n.uniform1uiv(this.addr,e)}function Ym(n,e){n.uniform2uiv(this.addr,e)}function $m(n,e){n.uniform3uiv(this.addr,e)}function Km(n,e){n.uniform4uiv(this.addr,e)}function Jm(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||xu,s[a])}function Qm(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||_u,s[a])}function e3(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||yu,s[a])}function t3(n,e,t){const i=this.cache,r=e.length,s=Ks(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||vu,s[a])}function n3(n){switch(n){case 5126:return km;case 35664:return Om;case 35665:return Bm;case 35666:return Hm;case 35674:return zm;case 35675:return Vm;case 35676:return Gm;case 5124:case 35670:return jm;case 35667:case 35671:return Wm;case 35668:case 35672:return Zm;case 35669:case 35673:return qm;case 5125:return Xm;case 36294:return Ym;case 36295:return $m;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return Qm;case 35680:case 36300:case 36308:case 36293:return e3;case 36289:case 36303:case 36311:case 36292:return t3}}class i3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Um(t.type)}}class r3{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=n3(t.type)}}class s3{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const Ga=/(\w+)(\])?(\[|\.)?/g;function Nc(n,e){n.seq.push(e),n.map[e.id]=e}function a3(n,e,t){const i=n.name,r=i.length;for(Ga.lastIndex=0;;){const s=Ga.exec(i),a=Ga.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){Nc(t,c===void 0?new i3(o,n,e):new r3(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new s3(o),Nc(t,h)),t=h}}}class Is{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);a3(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Ic(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const o3=37297;let l3=0;function c3(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Fc=new Ze;function u3(n){et._getMatrix(Fc,et.workingColorSpace,n);const e=`mat3( ${Fc.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case Ys:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Dc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+c3(n.getShaderSource(e),a)}else return r}function d3(n,e){const t=u3(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function h3(n,e){let t;switch(e){case Cf:t="Linear";break;case Tf:t="Reinhard";break;case Rf:t="Cineon";break;case Lf:t="ACESFilmic";break;case Nf:t="AgX";break;case If:t="Neutral";break;case Pf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vs=new re;function f3(){et.getLuminanceCoefficients(vs);const n=vs.x.toFixed(4),e=vs.y.toFixed(4),t=vs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function p3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Cr).join(`
`)}function m3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function g3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Cr(n){return n!==""}function Uc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const x3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ko(n){return n.replace(x3,_3)}const v3=new Map;function _3(n,e){let t=$e[e];if(t===void 0){const i=v3.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Ko(t)}const y3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Oc(n){return n.replace(y3,M3)}function M3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Bc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function S3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===G0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===af?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===bn&&(e="SHADOWMAP_TYPE_VSM"),e}function b3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case tr:case nr:e="ENVMAP_TYPE_CUBE";break;case Xs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function w3(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case nr:e="ENVMAP_MODE_REFRACTION";break}return e}function E3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case j0:e="ENVMAP_BLENDING_MULTIPLY";break;case Ef:e="ENVMAP_BLENDING_MIX";break;case Af:e="ENVMAP_BLENDING_ADD";break}return e}function A3(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function C3(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=S3(t),c=b3(t),u=w3(t),h=E3(t),f=A3(t),m=p3(t),x=m3(s),v=r.createProgram();let g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Cr).join(`
`),p.length>0&&(p+=`
`)):(g=[Bc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Cr).join(`
`),p=[Bc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Xn?h3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,d3("linearToOutputTexel",t.outputColorSpace),f3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Cr).join(`
`)),a=Ko(a),a=Uc(a,t),a=kc(a,t),o=Ko(o),o=Uc(o,t),o=kc(o,t),a=Oc(a),o=Oc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const _=M+g+a,y=M+p+o,L=Ic(r,r.VERTEX_SHADER,_),A=Ic(r,r.FRAGMENT_SHADER,y);r.attachShader(v,L),r.attachShader(v,A),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(k){if(n.debug.checkShaderErrors){const O=r.getProgramInfoLog(v).trim(),G=r.getShaderInfoLog(L).trim(),q=r.getShaderInfoLog(A).trim();let X=!0,Z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(X=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,L,A);else{const Q=Dc(r,L,"vertex"),N=Dc(r,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+O+`
`+Q+`
`+N)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(G===""||q==="")&&(Z=!1);Z&&(k.diagnostics={runnable:X,programLog:O,vertexShader:{log:G,prefix:g},fragmentShader:{log:q,prefix:p}})}r.deleteShader(L),r.deleteShader(A),R=new Is(r,v),b=g3(r,v)}let R;this.getUniforms=function(){return R===void 0&&C(this),R};let b;this.getAttributes=function(){return b===void 0&&C(this),b};let E=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(v,o3)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=l3++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=A,this}let T3=0;class R3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new L3(e),t.set(e,i)),i}}class L3{constructor(e){this.id=T3++,this.code=e,this.usedTimes=0}}function P3(n,e,t,i,r,s,a){const o=new au,l=new R3,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures;let m=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,E,k,O,G){const q=O.fog,X=G.geometry,Z=b.isMeshStandardMaterial?O.environment:null,Q=(b.isMeshStandardMaterial?t:e).get(b.envMap||Z),N=Q&&Q.mapping===Xs?Q.image.height:null,oe=x[b.type];b.precision!==null&&(m=r.getMaxPrecision(b.precision),m!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",m,"instead."));const xe=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ee=xe!==void 0?xe.length:0;let ge=0;X.morphAttributes.position!==void 0&&(ge=1),X.morphAttributes.normal!==void 0&&(ge=2),X.morphAttributes.color!==void 0&&(ge=3);let Ee,z,B,D;if(oe){const We=dn[oe];Ee=We.vertexShader,z=We.fragmentShader}else Ee=b.vertexShader,z=b.fragmentShader,l.update(b),B=l.getVertexShaderID(b),D=l.getFragmentShaderID(b);const P=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ve=G.isInstancedMesh===!0,V=G.isBatchedMesh===!0,te=!!b.map,Y=!!b.matcap,ne=!!Q,S=!!b.aoMap,j=!!b.lightMap,W=!!b.bumpMap,J=!!b.normalMap,H=!!b.displacementMap,F=!!b.emissiveMap,ue=!!b.metalnessMap,I=!!b.roughnessMap,T=b.anisotropy>0,ie=b.clearcoat>0,ce=b.dispersion>0,de=b.iridescence>0,he=b.sheen>0,Ne=b.transmission>0,Pe=T&&!!b.anisotropyMap,Fe=ie&&!!b.clearcoatMap,je=ie&&!!b.clearcoatNormalMap,Ae=ie&&!!b.clearcoatRoughnessMap,K=de&&!!b.iridescenceMap,_e=de&&!!b.iridescenceThicknessMap,Me=he&&!!b.sheenColorMap,Se=he&&!!b.sheenRoughnessMap,Ie=!!b.specularMap,Te=!!b.specularColorMap,Ue=!!b.specularIntensityMap,$=Ne&&!!b.transmissionMap,we=Ne&&!!b.thicknessMap,fe=!!b.gradientMap,ye=!!b.alphaMap,Re=b.alphaTest>0,Ce=!!b.alphaHash,ke=!!b.extensions;let Ve=Xn;b.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ve=n.toneMapping);const tt={shaderID:oe,shaderType:b.type,shaderName:b.name,vertexShader:Ee,fragmentShader:z,defines:b.defines,customVertexShaderID:B,customFragmentShaderID:D,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:m,batching:V,batchingColor:V&&G._colorsTexture!==null,instancing:ve,instancingColor:ve&&G.instanceColor!==null,instancingMorph:ve&&G.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:P===null?n.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ar,alphaToCoverage:!!b.alphaToCoverage,map:te,matcap:Y,envMap:ne,envMapMode:ne&&Q.mapping,envMapCubeUVHeight:N,aoMap:S,lightMap:j,bumpMap:W,normalMap:J,displacementMap:f&&H,emissiveMap:F,normalMapObjectSpace:J&&b.normalMapType===Of,normalMapTangentSpace:J&&b.normalMapType===kf,metalnessMap:ue,roughnessMap:I,anisotropy:T,anisotropyMap:Pe,clearcoat:ie,clearcoatMap:Fe,clearcoatNormalMap:je,clearcoatRoughnessMap:Ae,dispersion:ce,iridescence:de,iridescenceMap:K,iridescenceThicknessMap:_e,sheen:he,sheenColorMap:Me,sheenRoughnessMap:Se,specularMap:Ie,specularColorMap:Te,specularIntensityMap:Ue,transmission:Ne,transmissionMap:$,thicknessMap:we,gradientMap:fe,opaque:b.transparent===!1&&b.blending===$i&&b.alphaToCoverage===!1,alphaMap:ye,alphaTest:Re,alphaHash:Ce,combine:b.combine,mapUv:te&&v(b.map.channel),aoMapUv:S&&v(b.aoMap.channel),lightMapUv:j&&v(b.lightMap.channel),bumpMapUv:W&&v(b.bumpMap.channel),normalMapUv:J&&v(b.normalMap.channel),displacementMapUv:H&&v(b.displacementMap.channel),emissiveMapUv:F&&v(b.emissiveMap.channel),metalnessMapUv:ue&&v(b.metalnessMap.channel),roughnessMapUv:I&&v(b.roughnessMap.channel),anisotropyMapUv:Pe&&v(b.anisotropyMap.channel),clearcoatMapUv:Fe&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:je&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Se&&v(b.sheenRoughnessMap.channel),specularMapUv:Ie&&v(b.specularMap.channel),specularColorMapUv:Te&&v(b.specularColorMap.channel),specularIntensityMapUv:Ue&&v(b.specularIntensityMap.channel),transmissionMapUv:$&&v(b.transmissionMap.channel),thicknessMapUv:we&&v(b.thicknessMap.channel),alphaMapUv:ye&&v(b.alphaMap.channel),vertexTangents:!!X.attributes.tangent&&(J||T),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,pointsUvs:G.isPoints===!0&&!!X.attributes.uv&&(te||ye),fog:!!q,useFog:b.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:se,skinning:G.isSkinnedMesh===!0,morphTargets:X.morphAttributes.position!==void 0,morphNormals:X.morphAttributes.normal!==void 0,morphColors:X.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:ge,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:te&&b.map.isVideoTexture===!0&&et.getTransfer(b.map.colorSpace)===ot,decodeVideoTextureEmissive:F&&b.emissiveMap.isVideoTexture===!0&&et.getTransfer(b.emissiveMap.colorSpace)===ot,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===En,flipSided:b.side===Dt,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:ke&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&b.extensions.multiDraw===!0||V)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function p(b){const E=[];if(b.shaderID?E.push(b.shaderID):(E.push(b.customVertexShaderID),E.push(b.customFragmentShaderID)),b.defines!==void 0)for(const k in b.defines)E.push(k),E.push(b.defines[k]);return b.isRawShaderMaterial===!1&&(M(E,b),_(E,b),E.push(n.outputColorSpace)),E.push(b.customProgramCacheKey),E.join()}function M(b,E){b.push(E.precision),b.push(E.outputColorSpace),b.push(E.envMapMode),b.push(E.envMapCubeUVHeight),b.push(E.mapUv),b.push(E.alphaMapUv),b.push(E.lightMapUv),b.push(E.aoMapUv),b.push(E.bumpMapUv),b.push(E.normalMapUv),b.push(E.displacementMapUv),b.push(E.emissiveMapUv),b.push(E.metalnessMapUv),b.push(E.roughnessMapUv),b.push(E.anisotropyMapUv),b.push(E.clearcoatMapUv),b.push(E.clearcoatNormalMapUv),b.push(E.clearcoatRoughnessMapUv),b.push(E.iridescenceMapUv),b.push(E.iridescenceThicknessMapUv),b.push(E.sheenColorMapUv),b.push(E.sheenRoughnessMapUv),b.push(E.specularMapUv),b.push(E.specularColorMapUv),b.push(E.specularIntensityMapUv),b.push(E.transmissionMapUv),b.push(E.thicknessMapUv),b.push(E.combine),b.push(E.fogExp2),b.push(E.sizeAttenuation),b.push(E.morphTargetsCount),b.push(E.morphAttributeCount),b.push(E.numDirLights),b.push(E.numPointLights),b.push(E.numSpotLights),b.push(E.numSpotLightMaps),b.push(E.numHemiLights),b.push(E.numRectAreaLights),b.push(E.numDirLightShadows),b.push(E.numPointLightShadows),b.push(E.numSpotLightShadows),b.push(E.numSpotLightShadowsWithMaps),b.push(E.numLightProbes),b.push(E.shadowMapType),b.push(E.toneMapping),b.push(E.numClippingPlanes),b.push(E.numClipIntersection),b.push(E.depthPacking)}function _(b,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){const E=x[b.type];let k;if(E){const O=dn[E];k=p1.clone(O.uniforms)}else k=b.uniforms;return k}function L(b,E){let k;for(let O=0,G=u.length;O<G;O++){const q=u[O];if(q.cacheKey===E){k=q,++k.usedTimes;break}}return k===void 0&&(k=new C3(n,E,b,s),u.push(k)),k}function A(b){if(--b.usedTimes===0){const E=u.indexOf(b);u[E]=u[u.length-1],u.pop(),b.destroy()}}function C(b){l.remove(b)}function R(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:L,releaseProgram:A,releaseShaderCache:C,programs:u,dispose:R}}function N3(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function I3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Hc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function zc(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,f,m,x,v,g){let p=n[e];return p===void 0?(p={id:h.id,object:h,geometry:f,material:m,groupOrder:x,renderOrder:h.renderOrder,z:v,group:g},n[e]=p):(p.id=h.id,p.object=h,p.geometry=f,p.material=m,p.groupOrder=x,p.renderOrder=h.renderOrder,p.z=v,p.group=g),e++,p}function o(h,f,m,x,v,g){const p=a(h,f,m,x,v,g);m.transmission>0?i.push(p):m.transparent===!0?r.push(p):t.push(p)}function l(h,f,m,x,v,g){const p=a(h,f,m,x,v,g);m.transmission>0?i.unshift(p):m.transparent===!0?r.unshift(p):t.unshift(p)}function c(h,f){t.length>1&&t.sort(h||I3),i.length>1&&i.sort(f||Hc),r.length>1&&r.sort(f||Hc)}function u(){for(let h=e,f=n.length;h<f;h++){const m=n[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function F3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new zc,n.set(i,[a])):r>=s.length?(a=new zc,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function D3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new re,color:new st};break;case"SpotLight":t={position:new re,direction:new re,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new re,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new re,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new re,halfWidth:new re,halfHeight:new re};break}return n[e.id]=t,t}}}function U3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let k3=0;function O3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function B3(n){const e=new D3,t=U3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new re);const r=new re,s=new ht,a=new ht;function o(c){let u=0,h=0,f=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let m=0,x=0,v=0,g=0,p=0,M=0,_=0,y=0,L=0,A=0,C=0;c.sort(O3);for(let b=0,E=c.length;b<E;b++){const k=c[b],O=k.color,G=k.intensity,q=k.distance,X=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=O.r*G,h+=O.g*G,f+=O.b*G;else if(k.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(k.sh.coefficients[Z],G);C++}else if(k.isDirectionalLight){const Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const Q=k.shadow,N=t.get(k);N.shadowIntensity=Q.intensity,N.shadowBias=Q.bias,N.shadowNormalBias=Q.normalBias,N.shadowRadius=Q.radius,N.shadowMapSize=Q.mapSize,i.directionalShadow[m]=N,i.directionalShadowMap[m]=X,i.directionalShadowMatrix[m]=k.shadow.matrix,M++}i.directional[m]=Z,m++}else if(k.isSpotLight){const Z=e.get(k);Z.position.setFromMatrixPosition(k.matrixWorld),Z.color.copy(O).multiplyScalar(G),Z.distance=q,Z.coneCos=Math.cos(k.angle),Z.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),Z.decay=k.decay,i.spot[v]=Z;const Q=k.shadow;if(k.map&&(i.spotLightMap[L]=k.map,L++,Q.updateMatrices(k),k.castShadow&&A++),i.spotLightMatrix[v]=Q.matrix,k.castShadow){const N=t.get(k);N.shadowIntensity=Q.intensity,N.shadowBias=Q.bias,N.shadowNormalBias=Q.normalBias,N.shadowRadius=Q.radius,N.shadowMapSize=Q.mapSize,i.spotShadow[v]=N,i.spotShadowMap[v]=X,y++}v++}else if(k.isRectAreaLight){const Z=e.get(k);Z.color.copy(O).multiplyScalar(G),Z.halfWidth.set(k.width*.5,0,0),Z.halfHeight.set(0,k.height*.5,0),i.rectArea[g]=Z,g++}else if(k.isPointLight){const Z=e.get(k);if(Z.color.copy(k.color).multiplyScalar(k.intensity),Z.distance=k.distance,Z.decay=k.decay,k.castShadow){const Q=k.shadow,N=t.get(k);N.shadowIntensity=Q.intensity,N.shadowBias=Q.bias,N.shadowNormalBias=Q.normalBias,N.shadowRadius=Q.radius,N.shadowMapSize=Q.mapSize,N.shadowCameraNear=Q.camera.near,N.shadowCameraFar=Q.camera.far,i.pointShadow[x]=N,i.pointShadowMap[x]=X,i.pointShadowMatrix[x]=k.shadow.matrix,_++}i.point[x]=Z,x++}else if(k.isHemisphereLight){const Z=e.get(k);Z.skyColor.copy(k.color).multiplyScalar(G),Z.groundColor.copy(k.groundColor).multiplyScalar(G),i.hemi[p]=Z,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;const R=i.hash;(R.directionalLength!==m||R.pointLength!==x||R.spotLength!==v||R.rectAreaLength!==g||R.hemiLength!==p||R.numDirectionalShadows!==M||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==L||R.numLightProbes!==C)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=g,i.point.length=x,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+L-A,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,R.directionalLength=m,R.pointLength=x,R.spotLength=v,R.rectAreaLength=g,R.hemiLength=p,R.numDirectionalShadows=M,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=L,R.numLightProbes=C,i.version=k3++)}function l(c,u){let h=0,f=0,m=0,x=0,v=0;const g=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const _=c[p];if(_.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),h++}else if(_.isSpotLight){const y=i.spot[m];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(g),m++}else if(_.isRectAreaLight){const y=i.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),a.identity(),s.copy(_.matrixWorld),s.premultiply(g),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){const y=i.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(g),f++}else if(_.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(g),v++}}}return{setup:o,setupView:l,state:i}}function Vc(n){const e=new B3(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function H3(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Vc(n),e.set(r,[o])):s>=a.length?(o=new Vc(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class z3 extends $s{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Df,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class V3 extends $s{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const G3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,j3=`uniform sampler2D shadow_pass;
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
}`;function W3(n,e,t){let i=new pu;const r=new be,s=new be,a=new dt,o=new z3({depthPacking:Uf}),l=new V3,c={},u=t.maxTextureSize,h={[Ln]:Dt,[Dt]:Ln,[En]:En},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:G3,fragmentShader:j3}),m=f.clone();m.defines.HORIZONTAL_PASS=1;const x=new Gt;x.setAttribute("position",new nn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Tt(x,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=G0;let p=this.type;this.render=function(A,C,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||A.length===0)return;const b=n.getRenderTarget(),E=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),O=n.state;O.setBlending(qn),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const G=p!==bn&&this.type===bn,q=p===bn&&this.type!==bn;for(let X=0,Z=A.length;X<Z;X++){const Q=A[X],N=Q.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;r.copy(N.mapSize);const oe=N.getFrameExtents();if(r.multiply(oe),s.copy(N.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/oe.x),r.x=s.x*oe.x,N.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/oe.y),r.y=s.y*oe.y,N.mapSize.y=s.y)),N.map===null||G===!0||q===!0){const ee=this.type!==bn?{minFilter:tn,magFilter:tn}:{};N.map!==null&&N.map.dispose(),N.map=new Yn(r.x,r.y,ee),N.map.texture.name=Q.name+".shadowMap",N.camera.updateProjectionMatrix()}n.setRenderTarget(N.map),n.clear();const xe=N.getViewportCount();for(let ee=0;ee<xe;ee++){const ge=N.getViewport(ee);a.set(s.x*ge.x,s.y*ge.y,s.x*ge.z,s.y*ge.w),O.viewport(a),N.updateMatrices(Q,ee),i=N.getFrustum(),y(C,R,N.camera,Q,this.type)}N.isPointLightShadow!==!0&&this.type===bn&&M(N,R),N.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,E,k)};function M(A,C){const R=e.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,m.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Yn(r.x,r.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(C,null,R,f,v,null),m.uniforms.shadow_pass.value=A.mapPass.texture,m.uniforms.resolution.value=A.mapSize,m.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(C,null,R,m,v,null)}function _(A,C,R,b){let E=null;const k=R.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(k!==void 0)E=k;else if(E=R.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const O=E.uuid,G=C.uuid;let q=c[O];q===void 0&&(q={},c[O]=q);let X=q[G];X===void 0&&(X=E.clone(),q[G]=X,C.addEventListener("dispose",L)),E=X}if(E.visible=C.visible,E.wireframe=C.wireframe,b===bn?E.side=C.shadowSide!==null?C.shadowSide:C.side:E.side=C.shadowSide!==null?C.shadowSide:h[C.side],E.alphaMap=C.alphaMap,E.alphaTest=C.alphaTest,E.map=C.map,E.clipShadows=C.clipShadows,E.clippingPlanes=C.clippingPlanes,E.clipIntersection=C.clipIntersection,E.displacementMap=C.displacementMap,E.displacementScale=C.displacementScale,E.displacementBias=C.displacementBias,E.wireframeLinewidth=C.wireframeLinewidth,E.linewidth=C.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const O=n.properties.get(E);O.light=R}return E}function y(A,C,R,b,E){if(A.visible===!1)return;if(A.layers.test(C.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===bn)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,A.matrixWorld);const G=e.update(A),q=A.material;if(Array.isArray(q)){const X=G.groups;for(let Z=0,Q=X.length;Z<Q;Z++){const N=X[Z],oe=q[N.materialIndex];if(oe&&oe.visible){const xe=_(A,oe,b,E);A.onBeforeShadow(n,A,C,R,G,xe,N),n.renderBufferDirect(R,null,G,xe,A,N),A.onAfterShadow(n,A,C,R,G,xe,N)}}}else if(q.visible){const X=_(A,q,b,E);A.onBeforeShadow(n,A,C,R,G,X,null),n.renderBufferDirect(R,null,G,X,A,null),A.onAfterShadow(n,A,C,R,G,X,null)}}const O=A.children;for(let G=0,q=O.length;G<q;G++)y(O[G],C,R,b,E)}function L(A){A.target.removeEventListener("dispose",L);for(const R in c){const b=c[R],E=A.target.uuid;E in b&&(b[E].dispose(),delete b[E])}}}const Z3={[ho]:fo,[po]:xo,[mo]:vo,[er]:go,[fo]:ho,[xo]:po,[vo]:mo,[go]:er};function q3(n,e){function t(){let $=!1;const we=new dt;let fe=null;const ye=new dt(0,0,0,0);return{setMask:function(Re){fe!==Re&&!$&&(n.colorMask(Re,Re,Re,Re),fe=Re)},setLocked:function(Re){$=Re},setClear:function(Re,Ce,ke,Ve,tt){tt===!0&&(Re*=Ve,Ce*=Ve,ke*=Ve),we.set(Re,Ce,ke,Ve),ye.equals(we)===!1&&(n.clearColor(Re,Ce,ke,Ve),ye.copy(we))},reset:function(){$=!1,fe=null,ye.set(-1,0,0,0)}}}function i(){let $=!1,we=!1,fe=null,ye=null,Re=null;return{setReversed:function(Ce){if(we!==Ce){const ke=e.get("EXT_clip_control");we?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const Ve=Re;Re=null,this.setClear(Ve)}we=Ce},getReversed:function(){return we},setTest:function(Ce){Ce?P(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(Ce){fe!==Ce&&!$&&(n.depthMask(Ce),fe=Ce)},setFunc:function(Ce){if(we&&(Ce=Z3[Ce]),ye!==Ce){switch(Ce){case ho:n.depthFunc(n.NEVER);break;case fo:n.depthFunc(n.ALWAYS);break;case po:n.depthFunc(n.LESS);break;case er:n.depthFunc(n.LEQUAL);break;case mo:n.depthFunc(n.EQUAL);break;case go:n.depthFunc(n.GEQUAL);break;case xo:n.depthFunc(n.GREATER);break;case vo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=Ce}},setLocked:function(Ce){$=Ce},setClear:function(Ce){Re!==Ce&&(we&&(Ce=1-Ce),n.clearDepth(Ce),Re=Ce)},reset:function(){$=!1,fe=null,ye=null,Re=null,we=!1}}}function r(){let $=!1,we=null,fe=null,ye=null,Re=null,Ce=null,ke=null,Ve=null,tt=null;return{setTest:function(We){$||(We?P(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(We){we!==We&&!$&&(n.stencilMask(We),we=We)},setFunc:function(We,lt,Rt){(fe!==We||ye!==lt||Re!==Rt)&&(n.stencilFunc(We,lt,Rt),fe=We,ye=lt,Re=Rt)},setOp:function(We,lt,Rt){(Ce!==We||ke!==lt||Ve!==Rt)&&(n.stencilOp(We,lt,Rt),Ce=We,ke=lt,Ve=Rt)},setLocked:function(We){$=We},setClear:function(We){tt!==We&&(n.clearStencil(We),tt=We)},reset:function(){$=!1,we=null,fe=null,ye=null,Re=null,Ce=null,ke=null,Ve=null,tt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},f=new WeakMap,m=[],x=null,v=!1,g=null,p=null,M=null,_=null,y=null,L=null,A=null,C=new st(0,0,0),R=0,b=!1,E=null,k=null,O=null,G=null,q=null;const X=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Z=!1,Q=0;const N=n.getParameter(n.VERSION);N.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(N)[1]),Z=Q>=1):N.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),Z=Q>=2);let oe=null,xe={};const ee=n.getParameter(n.SCISSOR_BOX),ge=n.getParameter(n.VIEWPORT),Ee=new dt().fromArray(ee),z=new dt().fromArray(ge);function B($,we,fe,ye){const Re=new Uint8Array(4),Ce=n.createTexture();n.bindTexture($,Ce),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<fe;ke++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(we+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return Ce}const D={};D[n.TEXTURE_2D]=B(n.TEXTURE_2D,n.TEXTURE_2D,1),D[n.TEXTURE_CUBE_MAP]=B(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[n.TEXTURE_2D_ARRAY]=B(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),D[n.TEXTURE_3D]=B(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),P(n.DEPTH_TEST),a.setFunc(er),W(!1),J(ql),P(n.CULL_FACE),S(qn);function P($){u[$]!==!0&&(n.enable($),u[$]=!0)}function se($){u[$]!==!1&&(n.disable($),u[$]=!1)}function ve($,we){return h[$]!==we?(n.bindFramebuffer($,we),h[$]=we,$===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=we),$===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=we),!0):!1}function V($,we){let fe=m,ye=!1;if($){fe=f.get(we),fe===void 0&&(fe=[],f.set(we,fe));const Re=$.textures;if(fe.length!==Re.length||fe[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,ke=Re.length;Ce<ke;Ce++)fe[Ce]=n.COLOR_ATTACHMENT0+Ce;fe.length=Re.length,ye=!0}}else fe[0]!==n.BACK&&(fe[0]=n.BACK,ye=!0);ye&&n.drawBuffers(fe)}function te($){return x!==$?(n.useProgram($),x=$,!0):!1}const Y={[ui]:n.FUNC_ADD,[lf]:n.FUNC_SUBTRACT,[cf]:n.FUNC_REVERSE_SUBTRACT};Y[uf]=n.MIN,Y[df]=n.MAX;const ne={[hf]:n.ZERO,[ff]:n.ONE,[pf]:n.SRC_COLOR,[co]:n.SRC_ALPHA,[yf]:n.SRC_ALPHA_SATURATE,[vf]:n.DST_COLOR,[gf]:n.DST_ALPHA,[mf]:n.ONE_MINUS_SRC_COLOR,[uo]:n.ONE_MINUS_SRC_ALPHA,[_f]:n.ONE_MINUS_DST_COLOR,[xf]:n.ONE_MINUS_DST_ALPHA,[Mf]:n.CONSTANT_COLOR,[Sf]:n.ONE_MINUS_CONSTANT_COLOR,[bf]:n.CONSTANT_ALPHA,[wf]:n.ONE_MINUS_CONSTANT_ALPHA};function S($,we,fe,ye,Re,Ce,ke,Ve,tt,We){if($===qn){v===!0&&(se(n.BLEND),v=!1);return}if(v===!1&&(P(n.BLEND),v=!0),$!==of){if($!==g||We!==b){if((p!==ui||y!==ui)&&(n.blendEquation(n.FUNC_ADD),p=ui,y=ui),We)switch($){case $i:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lo:n.blendFunc(n.ONE,n.ONE);break;case Xl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case $i:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case lo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Xl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}M=null,_=null,L=null,A=null,C.set(0,0,0),R=0,g=$,b=We}return}Re=Re||we,Ce=Ce||fe,ke=ke||ye,(we!==p||Re!==y)&&(n.blendEquationSeparate(Y[we],Y[Re]),p=we,y=Re),(fe!==M||ye!==_||Ce!==L||ke!==A)&&(n.blendFuncSeparate(ne[fe],ne[ye],ne[Ce],ne[ke]),M=fe,_=ye,L=Ce,A=ke),(Ve.equals(C)===!1||tt!==R)&&(n.blendColor(Ve.r,Ve.g,Ve.b,tt),C.copy(Ve),R=tt),g=$,b=!1}function j($,we){$.side===En?se(n.CULL_FACE):P(n.CULL_FACE);let fe=$.side===Dt;we&&(fe=!fe),W(fe),$.blending===$i&&$.transparent===!1?S(qn):S($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),s.setMask($.colorWrite);const ye=$.stencilWrite;o.setTest(ye),ye&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),F($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?P(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function W($){E!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),E=$)}function J($){$!==rf?(P(n.CULL_FACE),$!==k&&($===ql?n.cullFace(n.BACK):$===sf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),k=$}function H($){$!==O&&(Z&&n.lineWidth($),O=$)}function F($,we,fe){$?(P(n.POLYGON_OFFSET_FILL),(G!==we||q!==fe)&&(n.polygonOffset(we,fe),G=we,q=fe)):se(n.POLYGON_OFFSET_FILL)}function ue($){$?P(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function I($){$===void 0&&($=n.TEXTURE0+X-1),oe!==$&&(n.activeTexture($),oe=$)}function T($,we,fe){fe===void 0&&(oe===null?fe=n.TEXTURE0+X-1:fe=oe);let ye=xe[fe];ye===void 0&&(ye={type:void 0,texture:void 0},xe[fe]=ye),(ye.type!==$||ye.texture!==we)&&(oe!==fe&&(n.activeTexture(fe),oe=fe),n.bindTexture($,we||D[$]),ye.type=$,ye.texture=we)}function ie(){const $=xe[oe];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function ce(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function de(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function he(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ne(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Fe(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function je(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ae(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function K(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _e(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Me($){Ee.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Ee.copy($))}function Se($){z.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),z.copy($))}function Ie($,we){let fe=c.get(we);fe===void 0&&(fe=new WeakMap,c.set(we,fe));let ye=fe.get($);ye===void 0&&(ye=n.getUniformBlockIndex(we,$.name),fe.set($,ye))}function Te($,we){const ye=c.get(we).get($);l.get(we)!==ye&&(n.uniformBlockBinding(we,ye,$.__bindingPointIndex),l.set(we,ye))}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},oe=null,xe={},h={},f=new WeakMap,m=[],x=null,v=!1,g=null,p=null,M=null,_=null,y=null,L=null,A=null,C=new st(0,0,0),R=0,b=!1,E=null,k=null,O=null,G=null,q=null,Ee.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:P,disable:se,bindFramebuffer:ve,drawBuffers:V,useProgram:te,setBlending:S,setMaterial:j,setFlipSided:W,setCullFace:J,setLineWidth:H,setPolygonOffset:F,setScissorTest:ue,activeTexture:I,bindTexture:T,unbindTexture:ie,compressedTexImage2D:ce,compressedTexImage3D:de,texImage2D:K,texImage3D:_e,updateUBOMapping:Ie,uniformBlockBinding:Te,texStorage2D:je,texStorage3D:Ae,texSubImage2D:he,texSubImage3D:Ne,compressedTexSubImage2D:Pe,compressedTexSubImage3D:Fe,scissor:Me,viewport:Se,reset:Ue}}function Gc(n,e,t,i){const r=X3(i);switch(t){case Y0:return n*e;case K0:return n*e;case J0:return n*e*2;case Q0:return n*e/r.components*r.byteLength;case xl:return n*e/r.components*r.byteLength;case eu:return n*e*2/r.components*r.byteLength;case vl:return n*e*2/r.components*r.byteLength;case $0:return n*e*3/r.components*r.byteLength;case en:return n*e*4/r.components*r.byteLength;case _l:return n*e*4/r.components*r.byteLength;case Ts:case Rs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ls:case Ps:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:case Ao:return Math.max(n,16)*Math.max(e,8)/4;case bo:case Eo:return Math.max(n,8)*Math.max(e,8)/2;case Co:case To:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ro:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Lo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Po:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case No:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Io:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Do:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Uo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ko:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Oo:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case zo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Vo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Go:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ns:case jo:case Wo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case tu:case Zo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case qo:case Xo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X3(n){switch(n){case Pn:case Z0:return{byteLength:1,components:1};case Ur:case q0:case Vr:return{byteLength:2,components:1};case ml:case gl:return{byteLength:2,components:4};case Si:case pl:case An:return{byteLength:4,components:1};case X0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Y3(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap;let h;const f=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(I,T){return m?new OffscreenCanvas(I,T):Vs("canvas")}function v(I,T,ie){let ce=1;const de=ue(I);if((de.width>ie||de.height>ie)&&(ce=ie/Math.max(de.width,de.height)),ce<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const he=Math.floor(ce*de.width),Ne=Math.floor(ce*de.height);h===void 0&&(h=x(he,Ne));const Pe=T?x(he,Ne):h;return Pe.width=he,Pe.height=Ne,Pe.getContext("2d").drawImage(I,0,0,he,Ne),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+de.width+"x"+de.height+") to ("+he+"x"+Ne+")."),Pe}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+de.width+"x"+de.height+")."),I;return I}function g(I){return I.generateMipmaps}function p(I){n.generateMipmap(I)}function M(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(I,T,ie,ce,de=!1){if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let he=T;if(T===n.RED&&(ie===n.FLOAT&&(he=n.R32F),ie===n.HALF_FLOAT&&(he=n.R16F),ie===n.UNSIGNED_BYTE&&(he=n.R8)),T===n.RED_INTEGER&&(ie===n.UNSIGNED_BYTE&&(he=n.R8UI),ie===n.UNSIGNED_SHORT&&(he=n.R16UI),ie===n.UNSIGNED_INT&&(he=n.R32UI),ie===n.BYTE&&(he=n.R8I),ie===n.SHORT&&(he=n.R16I),ie===n.INT&&(he=n.R32I)),T===n.RG&&(ie===n.FLOAT&&(he=n.RG32F),ie===n.HALF_FLOAT&&(he=n.RG16F),ie===n.UNSIGNED_BYTE&&(he=n.RG8)),T===n.RG_INTEGER&&(ie===n.UNSIGNED_BYTE&&(he=n.RG8UI),ie===n.UNSIGNED_SHORT&&(he=n.RG16UI),ie===n.UNSIGNED_INT&&(he=n.RG32UI),ie===n.BYTE&&(he=n.RG8I),ie===n.SHORT&&(he=n.RG16I),ie===n.INT&&(he=n.RG32I)),T===n.RGB_INTEGER&&(ie===n.UNSIGNED_BYTE&&(he=n.RGB8UI),ie===n.UNSIGNED_SHORT&&(he=n.RGB16UI),ie===n.UNSIGNED_INT&&(he=n.RGB32UI),ie===n.BYTE&&(he=n.RGB8I),ie===n.SHORT&&(he=n.RGB16I),ie===n.INT&&(he=n.RGB32I)),T===n.RGBA_INTEGER&&(ie===n.UNSIGNED_BYTE&&(he=n.RGBA8UI),ie===n.UNSIGNED_SHORT&&(he=n.RGBA16UI),ie===n.UNSIGNED_INT&&(he=n.RGBA32UI),ie===n.BYTE&&(he=n.RGBA8I),ie===n.SHORT&&(he=n.RGBA16I),ie===n.INT&&(he=n.RGBA32I)),T===n.RGB&&ie===n.UNSIGNED_INT_5_9_9_9_REV&&(he=n.RGB9_E5),T===n.RGBA){const Ne=de?Ys:et.getTransfer(ce);ie===n.FLOAT&&(he=n.RGBA32F),ie===n.HALF_FLOAT&&(he=n.RGBA16F),ie===n.UNSIGNED_BYTE&&(he=Ne===ot?n.SRGB8_ALPHA8:n.RGBA8),ie===n.UNSIGNED_SHORT_4_4_4_4&&(he=n.RGBA4),ie===n.UNSIGNED_SHORT_5_5_5_1&&(he=n.RGB5_A1)}return(he===n.R16F||he===n.R32F||he===n.RG16F||he===n.RG32F||he===n.RGBA16F||he===n.RGBA32F)&&e.get("EXT_color_buffer_float"),he}function y(I,T){let ie;return I?T===null||T===Si||T===ir?ie=n.DEPTH24_STENCIL8:T===An?ie=n.DEPTH32F_STENCIL8:T===Ur&&(ie=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Si||T===ir?ie=n.DEPTH_COMPONENT24:T===An?ie=n.DEPTH_COMPONENT32F:T===Ur&&(ie=n.DEPTH_COMPONENT16),ie}function L(I,T){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==tn&&I.minFilter!==fn?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function A(I){const T=I.target;T.removeEventListener("dispose",A),R(T),T.isVideoTexture&&u.delete(T)}function C(I){const T=I.target;T.removeEventListener("dispose",C),E(T)}function R(I){const T=i.get(I);if(T.__webglInit===void 0)return;const ie=I.source,ce=f.get(ie);if(ce){const de=ce[T.__cacheKey];de.usedTimes--,de.usedTimes===0&&b(I),Object.keys(ce).length===0&&f.delete(ie)}i.remove(I)}function b(I){const T=i.get(I);n.deleteTexture(T.__webglTexture);const ie=I.source,ce=f.get(ie);delete ce[T.__cacheKey],a.memory.textures--}function E(I){const T=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(T.__webglFramebuffer[ce]))for(let de=0;de<T.__webglFramebuffer[ce].length;de++)n.deleteFramebuffer(T.__webglFramebuffer[ce][de]);else n.deleteFramebuffer(T.__webglFramebuffer[ce]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[ce])}else{if(Array.isArray(T.__webglFramebuffer))for(let ce=0;ce<T.__webglFramebuffer.length;ce++)n.deleteFramebuffer(T.__webglFramebuffer[ce]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ce=0;ce<T.__webglColorRenderbuffer.length;ce++)T.__webglColorRenderbuffer[ce]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[ce]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const ie=I.textures;for(let ce=0,de=ie.length;ce<de;ce++){const he=i.get(ie[ce]);he.__webglTexture&&(n.deleteTexture(he.__webglTexture),a.memory.textures--),i.remove(ie[ce])}i.remove(I)}let k=0;function O(){k=0}function G(){const I=k;return I>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+r.maxTextures),k+=1,I}function q(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function X(I,T){const ie=i.get(I);if(I.isVideoTexture&&H(I),I.isRenderTargetTexture===!1&&I.version>0&&ie.__version!==I.version){const ce=I.image;if(ce===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{z(ie,I,T);return}}t.bindTexture(n.TEXTURE_2D,ie.__webglTexture,n.TEXTURE0+T)}function Z(I,T){const ie=i.get(I);if(I.version>0&&ie.__version!==I.version){z(ie,I,T);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ie.__webglTexture,n.TEXTURE0+T)}function Q(I,T){const ie=i.get(I);if(I.version>0&&ie.__version!==I.version){z(ie,I,T);return}t.bindTexture(n.TEXTURE_3D,ie.__webglTexture,n.TEXTURE0+T)}function N(I,T){const ie=i.get(I);if(I.version>0&&ie.__version!==I.version){B(ie,I,T);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture,n.TEXTURE0+T)}const oe={[Mo]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[So]:n.MIRRORED_REPEAT},xe={[tn]:n.NEAREST,[Ff]:n.NEAREST_MIPMAP_NEAREST,[Jr]:n.NEAREST_MIPMAP_LINEAR,[fn]:n.LINEAR,[ma]:n.LINEAR_MIPMAP_NEAREST,[fi]:n.LINEAR_MIPMAP_LINEAR},ee={[Bf]:n.NEVER,[Wf]:n.ALWAYS,[Hf]:n.LESS,[nu]:n.LEQUAL,[zf]:n.EQUAL,[jf]:n.GEQUAL,[Vf]:n.GREATER,[Gf]:n.NOTEQUAL};function ge(I,T){if(T.type===An&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===fn||T.magFilter===ma||T.magFilter===Jr||T.magFilter===fi||T.minFilter===fn||T.minFilter===ma||T.minFilter===Jr||T.minFilter===fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,oe[T.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,oe[T.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,oe[T.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,xe[T.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,xe[T.minFilter]),T.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,ee[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==Jr&&T.minFilter!==fi||T.type===An&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){const ie=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,r.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(I,T){let ie=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",A));const ce=T.source;let de=f.get(ce);de===void 0&&(de={},f.set(ce,de));const he=q(T);if(he!==I.__cacheKey){de[he]===void 0&&(de[he]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ie=!0),de[he].usedTimes++;const Ne=de[I.__cacheKey];Ne!==void 0&&(de[I.__cacheKey].usedTimes--,Ne.usedTimes===0&&b(T)),I.__cacheKey=he,I.__webglTexture=de[he].texture}return ie}function z(I,T,ie){let ce=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ce=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ce=n.TEXTURE_3D);const de=Ee(I,T),he=T.source;t.bindTexture(ce,I.__webglTexture,n.TEXTURE0+ie);const Ne=i.get(he);if(he.version!==Ne.__version||de===!0){t.activeTexture(n.TEXTURE0+ie);const Pe=et.getPrimaries(et.workingColorSpace),Fe=T.colorSpace===Wn?null:et.getPrimaries(T.colorSpace),je=T.colorSpace===Wn||Pe===Fe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,je);let Ae=v(T.image,!1,r.maxTextureSize);Ae=F(T,Ae);const K=s.convert(T.format,T.colorSpace),_e=s.convert(T.type);let Me=_(T.internalFormat,K,_e,T.colorSpace,T.isVideoTexture);ge(ce,T);let Se;const Ie=T.mipmaps,Te=T.isVideoTexture!==!0,Ue=Ne.__version===void 0||de===!0,$=he.dataReady,we=L(T,Ae);if(T.isDepthTexture)Me=y(T.format===rr,T.type),Ue&&(Te?t.texStorage2D(n.TEXTURE_2D,1,Me,Ae.width,Ae.height):t.texImage2D(n.TEXTURE_2D,0,Me,Ae.width,Ae.height,0,K,_e,null));else if(T.isDataTexture)if(Ie.length>0){Te&&Ue&&t.texStorage2D(n.TEXTURE_2D,we,Me,Ie[0].width,Ie[0].height);for(let fe=0,ye=Ie.length;fe<ye;fe++)Se=Ie[fe],Te?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,K,_e,Se.data):t.texImage2D(n.TEXTURE_2D,fe,Me,Se.width,Se.height,0,K,_e,Se.data);T.generateMipmaps=!1}else Te?(Ue&&t.texStorage2D(n.TEXTURE_2D,we,Me,Ae.width,Ae.height),$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae.width,Ae.height,K,_e,Ae.data)):t.texImage2D(n.TEXTURE_2D,0,Me,Ae.width,Ae.height,0,K,_e,Ae.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){Te&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Me,Ie[0].width,Ie[0].height,Ae.depth);for(let fe=0,ye=Ie.length;fe<ye;fe++)if(Se=Ie[fe],T.format!==en)if(K!==null)if(Te){if($)if(T.layerUpdates.size>0){const Re=Gc(Se.width,Se.height,T.format,T.type);for(const Ce of T.layerUpdates){const ke=Se.data.subarray(Ce*Re/Se.data.BYTES_PER_ELEMENT,(Ce+1)*Re/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,Ce,Se.width,Se.height,1,K,ke)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,Ae.depth,K,Se.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,fe,Me,Se.width,Se.height,Ae.depth,0,Se.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,fe,0,0,0,Se.width,Se.height,Ae.depth,K,_e,Se.data):t.texImage3D(n.TEXTURE_2D_ARRAY,fe,Me,Se.width,Se.height,Ae.depth,0,K,_e,Se.data)}else{Te&&Ue&&t.texStorage2D(n.TEXTURE_2D,we,Me,Ie[0].width,Ie[0].height);for(let fe=0,ye=Ie.length;fe<ye;fe++)Se=Ie[fe],T.format!==en?K!==null?Te?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,K,Se.data):t.compressedTexImage2D(n.TEXTURE_2D,fe,Me,Se.width,Se.height,0,Se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,Se.width,Se.height,K,_e,Se.data):t.texImage2D(n.TEXTURE_2D,fe,Me,Se.width,Se.height,0,K,_e,Se.data)}else if(T.isDataArrayTexture)if(Te){if(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Me,Ae.width,Ae.height,Ae.depth),$)if(T.layerUpdates.size>0){const fe=Gc(Ae.width,Ae.height,T.format,T.type);for(const ye of T.layerUpdates){const Re=Ae.data.subarray(ye*fe/Ae.data.BYTES_PER_ELEMENT,(ye+1)*fe/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,Ae.width,Ae.height,1,K,_e,Re)}T.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,K,_e,Ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Me,Ae.width,Ae.height,Ae.depth,0,K,_e,Ae.data);else if(T.isData3DTexture)Te?(Ue&&t.texStorage3D(n.TEXTURE_3D,we,Me,Ae.width,Ae.height,Ae.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,K,_e,Ae.data)):t.texImage3D(n.TEXTURE_3D,0,Me,Ae.width,Ae.height,Ae.depth,0,K,_e,Ae.data);else if(T.isFramebufferTexture){if(Ue)if(Te)t.texStorage2D(n.TEXTURE_2D,we,Me,Ae.width,Ae.height);else{let fe=Ae.width,ye=Ae.height;for(let Re=0;Re<we;Re++)t.texImage2D(n.TEXTURE_2D,Re,Me,fe,ye,0,K,_e,null),fe>>=1,ye>>=1}}else if(Ie.length>0){if(Te&&Ue){const fe=ue(Ie[0]);t.texStorage2D(n.TEXTURE_2D,we,Me,fe.width,fe.height)}for(let fe=0,ye=Ie.length;fe<ye;fe++)Se=Ie[fe],Te?$&&t.texSubImage2D(n.TEXTURE_2D,fe,0,0,K,_e,Se):t.texImage2D(n.TEXTURE_2D,fe,Me,K,_e,Se);T.generateMipmaps=!1}else if(Te){if(Ue){const fe=ue(Ae);t.texStorage2D(n.TEXTURE_2D,we,Me,fe.width,fe.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,K,_e,Ae)}else t.texImage2D(n.TEXTURE_2D,0,Me,K,_e,Ae);g(T)&&p(ce),Ne.__version=he.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function B(I,T,ie){if(T.image.length!==6)return;const ce=Ee(I,T),de=T.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+ie);const he=i.get(de);if(de.version!==he.__version||ce===!0){t.activeTexture(n.TEXTURE0+ie);const Ne=et.getPrimaries(et.workingColorSpace),Pe=T.colorSpace===Wn?null:et.getPrimaries(T.colorSpace),Fe=T.colorSpace===Wn||Ne===Pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Fe);const je=T.isCompressedTexture||T.image[0].isCompressedTexture,Ae=T.image[0]&&T.image[0].isDataTexture,K=[];for(let ye=0;ye<6;ye++)!je&&!Ae?K[ye]=v(T.image[ye],!0,r.maxCubemapSize):K[ye]=Ae?T.image[ye].image:T.image[ye],K[ye]=F(T,K[ye]);const _e=K[0],Me=s.convert(T.format,T.colorSpace),Se=s.convert(T.type),Ie=_(T.internalFormat,Me,Se,T.colorSpace),Te=T.isVideoTexture!==!0,Ue=he.__version===void 0||ce===!0,$=de.dataReady;let we=L(T,_e);ge(n.TEXTURE_CUBE_MAP,T);let fe;if(je){Te&&Ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Ie,_e.width,_e.height);for(let ye=0;ye<6;ye++){fe=K[ye].mipmaps;for(let Re=0;Re<fe.length;Re++){const Ce=fe[Re];T.format!==en?Me!==null?Te?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re,0,0,Ce.width,Ce.height,Me,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re,Ie,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re,0,0,Ce.width,Ce.height,Me,Se,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re,Ie,Ce.width,Ce.height,0,Me,Se,Ce.data)}}}else{if(fe=T.mipmaps,Te&&Ue){fe.length>0&&we++;const ye=ue(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Ie,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ae){Te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,K[ye].width,K[ye].height,Me,Se,K[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ie,K[ye].width,K[ye].height,0,Me,Se,K[ye].data);for(let Re=0;Re<fe.length;Re++){const ke=fe[Re].image[ye].image;Te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re+1,0,0,ke.width,ke.height,Me,Se,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re+1,Ie,ke.width,ke.height,0,Me,Se,ke.data)}}else{Te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Me,Se,K[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ie,Me,Se,K[ye]);for(let Re=0;Re<fe.length;Re++){const Ce=fe[Re];Te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re+1,0,0,Me,Se,Ce.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re+1,Ie,Me,Se,Ce.image[ye])}}}g(T)&&p(n.TEXTURE_CUBE_MAP),he.__version=de.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function D(I,T,ie,ce,de,he){const Ne=s.convert(ie.format,ie.colorSpace),Pe=s.convert(ie.type),Fe=_(ie.internalFormat,Ne,Pe,ie.colorSpace),je=i.get(T),Ae=i.get(ie);if(Ae.__renderTarget=T,!je.__hasExternalTextures){const K=Math.max(1,T.width>>he),_e=Math.max(1,T.height>>he);de===n.TEXTURE_3D||de===n.TEXTURE_2D_ARRAY?t.texImage3D(de,he,Fe,K,_e,T.depth,0,Ne,Pe,null):t.texImage2D(de,he,Fe,K,_e,0,Ne,Pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),J(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,de,Ae.__webglTexture,0,W(T)):(de===n.TEXTURE_2D||de>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&de<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ce,de,Ae.__webglTexture,he),t.bindFramebuffer(n.FRAMEBUFFER,null)}function P(I,T,ie){if(n.bindRenderbuffer(n.RENDERBUFFER,I),T.depthBuffer){const ce=T.depthTexture,de=ce&&ce.isDepthTexture?ce.type:null,he=y(T.stencilBuffer,de),Ne=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pe=W(T);J(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Pe,he,T.width,T.height):ie?n.renderbufferStorageMultisample(n.RENDERBUFFER,Pe,he,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,he,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ne,n.RENDERBUFFER,I)}else{const ce=T.textures;for(let de=0;de<ce.length;de++){const he=ce[de],Ne=s.convert(he.format,he.colorSpace),Pe=s.convert(he.type),Fe=_(he.internalFormat,Ne,Pe,he.colorSpace),je=W(T);ie&&J(T)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,je,Fe,T.width,T.height):J(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,je,Fe,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,Fe,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function se(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ce=i.get(T.depthTexture);ce.__renderTarget=T,(!ce.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),X(T.depthTexture,0);const de=ce.__webglTexture,he=W(T);if(T.depthTexture.format===Ki)J(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,de,0);else if(T.depthTexture.format===rr)J(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0,he):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,de,0);else throw new Error("Unknown depthTexture format")}function ve(I){const T=i.get(I),ie=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const ce=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ce){const de=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ce.removeEventListener("dispose",de)};ce.addEventListener("dispose",de),T.__depthDisposeCallback=de}T.__boundDepthTexture=ce}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");se(T.__webglFramebuffer,I)}else if(ie){T.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ce]),T.__webglDepthbuffer[ce]===void 0)T.__webglDepthbuffer[ce]=n.createRenderbuffer(),P(T.__webglDepthbuffer[ce],I,!1);else{const de=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,he=T.__webglDepthbuffer[ce];n.bindRenderbuffer(n.RENDERBUFFER,he),n.framebufferRenderbuffer(n.FRAMEBUFFER,de,n.RENDERBUFFER,he)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),P(T.__webglDepthbuffer,I,!1);else{const ce=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,de=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,de),n.framebufferRenderbuffer(n.FRAMEBUFFER,ce,n.RENDERBUFFER,de)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function V(I,T,ie){const ce=i.get(I);T!==void 0&&D(ce.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ie!==void 0&&ve(I)}function te(I){const T=I.texture,ie=i.get(I),ce=i.get(T);I.addEventListener("dispose",C);const de=I.textures,he=I.isWebGLCubeRenderTarget===!0,Ne=de.length>1;if(Ne||(ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture()),ce.__version=T.version,a.memory.textures++),he){ie.__webglFramebuffer=[];for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer[Pe]=[];for(let Fe=0;Fe<T.mipmaps.length;Fe++)ie.__webglFramebuffer[Pe][Fe]=n.createFramebuffer()}else ie.__webglFramebuffer[Pe]=n.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Pe=0;Pe<T.mipmaps.length;Pe++)ie.__webglFramebuffer[Pe]=n.createFramebuffer()}else ie.__webglFramebuffer=n.createFramebuffer();if(Ne)for(let Pe=0,Fe=de.length;Pe<Fe;Pe++){const je=i.get(de[Pe]);je.__webglTexture===void 0&&(je.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&J(I)===!1){ie.__webglMultisampledFramebuffer=n.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Pe=0;Pe<de.length;Pe++){const Fe=de[Pe];ie.__webglColorRenderbuffer[Pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ie.__webglColorRenderbuffer[Pe]);const je=s.convert(Fe.format,Fe.colorSpace),Ae=s.convert(Fe.type),K=_(Fe.internalFormat,je,Ae,Fe.colorSpace,I.isXRRenderTarget===!0),_e=W(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,K,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Pe,n.RENDERBUFFER,ie.__webglColorRenderbuffer[Pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(ie.__webglDepthRenderbuffer=n.createRenderbuffer(),P(ie.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(he){t.bindTexture(n.TEXTURE_CUBE_MAP,ce.__webglTexture),ge(n.TEXTURE_CUBE_MAP,T);for(let Pe=0;Pe<6;Pe++)if(T.mipmaps&&T.mipmaps.length>0)for(let Fe=0;Fe<T.mipmaps.length;Fe++)D(ie.__webglFramebuffer[Pe][Fe],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,Fe);else D(ie.__webglFramebuffer[Pe],I,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0);g(T)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ne){for(let Pe=0,Fe=de.length;Pe<Fe;Pe++){const je=de[Pe],Ae=i.get(je);t.bindTexture(n.TEXTURE_2D,Ae.__webglTexture),ge(n.TEXTURE_2D,je),D(ie.__webglFramebuffer,I,je,n.COLOR_ATTACHMENT0+Pe,n.TEXTURE_2D,0),g(je)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let Pe=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(Pe=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Pe,ce.__webglTexture),ge(Pe,T),T.mipmaps&&T.mipmaps.length>0)for(let Fe=0;Fe<T.mipmaps.length;Fe++)D(ie.__webglFramebuffer[Fe],I,T,n.COLOR_ATTACHMENT0,Pe,Fe);else D(ie.__webglFramebuffer,I,T,n.COLOR_ATTACHMENT0,Pe,0);g(T)&&p(Pe),t.unbindTexture()}I.depthBuffer&&ve(I)}function Y(I){const T=I.textures;for(let ie=0,ce=T.length;ie<ce;ie++){const de=T[ie];if(g(de)){const he=M(I),Ne=i.get(de).__webglTexture;t.bindTexture(he,Ne),p(he),t.unbindTexture()}}}const ne=[],S=[];function j(I){if(I.samples>0){if(J(I)===!1){const T=I.textures,ie=I.width,ce=I.height;let de=n.COLOR_BUFFER_BIT;const he=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ne=i.get(I),Pe=T.length>1;if(Pe)for(let Fe=0;Fe<T.length;Fe++)t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglFramebuffer);for(let Fe=0;Fe<T.length;Fe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(de|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(de|=n.STENCIL_BUFFER_BIT)),Pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Fe]);const je=i.get(T[Fe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,je,0)}n.blitFramebuffer(0,0,ie,ce,0,0,ie,ce,de,n.NEAREST),l===!0&&(ne.length=0,S.length=0,ne.push(n.COLOR_ATTACHMENT0+Fe),I.depthBuffer&&I.resolveDepthBuffer===!1&&(ne.push(he),S.push(he),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,S)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Pe)for(let Fe=0;Fe<T.length;Fe++){t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.RENDERBUFFER,Ne.__webglColorRenderbuffer[Fe]);const je=i.get(T[Fe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ne.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Fe,n.TEXTURE_2D,je,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ne.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&l){const T=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function W(I){return Math.min(r.maxSamples,I.samples)}function J(I){const T=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function H(I){const T=a.render.frame;u.get(I)!==T&&(u.set(I,T),I.update())}function F(I,T){const ie=I.colorSpace,ce=I.format,de=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||ie!==ar&&ie!==Wn&&(et.getTransfer(ie)===ot?(ce!==en||de!==Pn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),T}function ue(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(c.width=I.naturalWidth||I.width,c.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(c.width=I.displayWidth,c.height=I.displayHeight):(c.width=I.width,c.height=I.height),c}this.allocateTextureUnit=G,this.resetTextureUnits=O,this.setTexture2D=X,this.setTexture2DArray=Z,this.setTexture3D=Q,this.setTextureCube=N,this.rebindTextures=V,this.setupRenderTarget=te,this.updateRenderTargetMipmap=Y,this.updateMultisampleRenderTarget=j,this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=D,this.useMultisampledRTT=J}function $3(n,e){function t(i,r=Wn){let s;const a=et.getTransfer(r);if(i===Pn)return n.UNSIGNED_BYTE;if(i===ml)return n.UNSIGNED_SHORT_4_4_4_4;if(i===gl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===X0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Z0)return n.BYTE;if(i===q0)return n.SHORT;if(i===Ur)return n.UNSIGNED_SHORT;if(i===pl)return n.INT;if(i===Si)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===Vr)return n.HALF_FLOAT;if(i===Y0)return n.ALPHA;if(i===$0)return n.RGB;if(i===en)return n.RGBA;if(i===K0)return n.LUMINANCE;if(i===J0)return n.LUMINANCE_ALPHA;if(i===Ki)return n.DEPTH_COMPONENT;if(i===rr)return n.DEPTH_STENCIL;if(i===Q0)return n.RED;if(i===xl)return n.RED_INTEGER;if(i===eu)return n.RG;if(i===vl)return n.RG_INTEGER;if(i===_l)return n.RGBA_INTEGER;if(i===Ts||i===Rs||i===Ls||i===Ps)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Ts)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ls)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Ts)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Rs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ls)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ps)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===bo||i===wo||i===Eo||i===Ao)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===bo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===wo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Eo)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ao)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Co||i===To||i===Ro)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Co||i===To)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ro)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Lo||i===Po||i===No||i===Io||i===Fo||i===Do||i===Uo||i===ko||i===Oo||i===Bo||i===Ho||i===zo||i===Vo||i===Go)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Lo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Po)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===No)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Io)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Do)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Uo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ko)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Oo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Bo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ho)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Vo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Go)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ns||i===jo||i===Wo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ns)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===jo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Wo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===tu||i===Zo||i===qo||i===Xo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ns)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Zo)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===qo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class K3 extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Zn extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const J3={type:"move"};class ja{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new re,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new re),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new re,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new re),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),m=.02,x=.005;c.inputState.pinching&&f>m+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=m-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(J3)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Zn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Q3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,eg=`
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

}`;class tg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Pt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Vt({vertexShader:Q3,fragmentShader:eg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new ur(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ng extends or{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,f=null,m=null,x=null;const v=new tg,g=t.getContextAttributes();let p=null,M=null;const _=[],y=[],L=new be;let A=null;const C=new Ht;C.viewport=new dt;const R=new Ht;R.viewport=new dt;const b=[C,R],E=new K3;let k=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(z){let B=_[z];return B===void 0&&(B=new ja,_[z]=B),B.getTargetRaySpace()},this.getControllerGrip=function(z){let B=_[z];return B===void 0&&(B=new ja,_[z]=B),B.getGripSpace()},this.getHand=function(z){let B=_[z];return B===void 0&&(B=new ja,_[z]=B),B.getHandSpace()};function G(z){const B=y.indexOf(z.inputSource);if(B===-1)return;const D=_[B];D!==void 0&&(D.update(z.inputSource,z.frame,c||a),D.dispatchEvent({type:z.type,data:z.inputSource}))}function q(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",q),r.removeEventListener("inputsourceschange",X);for(let z=0;z<_.length;z++){const B=y[z];B!==null&&(y[z]=null,_[z].disconnect(B))}k=null,O=null,v.reset(),e.setRenderTarget(p),m=null,f=null,h=null,r=null,M=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(z){s=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(z){o=z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(z){c=z},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(z){if(r=z,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",q),r.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){const B={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,B),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),M=new Yn(m.framebufferWidth,m.framebufferHeight,{format:en,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let B=null,D=null,P=null;g.depth&&(P=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,B=g.stencil?rr:Ki,D=g.stencil?ir:Si);const se={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:s};h=new XRWebGLBinding(r,t),f=h.createProjectionLayer(se),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new Yn(f.textureWidth,f.textureHeight,{format:en,type:Pn,depthTexture:new gu(f.textureWidth,f.textureHeight,D,void 0,void 0,void 0,void 0,void 0,void 0,B),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function X(z){for(let B=0;B<z.removed.length;B++){const D=z.removed[B],P=y.indexOf(D);P>=0&&(y[P]=null,_[P].disconnect(D))}for(let B=0;B<z.added.length;B++){const D=z.added[B];let P=y.indexOf(D);if(P===-1){for(let ve=0;ve<_.length;ve++)if(ve>=y.length){y.push(D),P=ve;break}else if(y[ve]===null){y[ve]=D,P=ve;break}if(P===-1)break}const se=_[P];se&&se.connect(D)}}const Z=new re,Q=new re;function N(z,B,D){Z.setFromMatrixPosition(B.matrixWorld),Q.setFromMatrixPosition(D.matrixWorld);const P=Z.distanceTo(Q),se=B.projectionMatrix.elements,ve=D.projectionMatrix.elements,V=se[14]/(se[10]-1),te=se[14]/(se[10]+1),Y=(se[9]+1)/se[5],ne=(se[9]-1)/se[5],S=(se[8]-1)/se[0],j=(ve[8]+1)/ve[0],W=V*S,J=V*j,H=P/(-S+j),F=H*-S;if(B.matrixWorld.decompose(z.position,z.quaternion,z.scale),z.translateX(F),z.translateZ(H),z.matrixWorld.compose(z.position,z.quaternion,z.scale),z.matrixWorldInverse.copy(z.matrixWorld).invert(),se[10]===-1)z.projectionMatrix.copy(B.projectionMatrix),z.projectionMatrixInverse.copy(B.projectionMatrixInverse);else{const ue=V+H,I=te+H,T=W-F,ie=J+(P-F),ce=Y*te/I*ue,de=ne*te/I*ue;z.projectionMatrix.makePerspective(T,ie,ce,de,ue,I),z.projectionMatrixInverse.copy(z.projectionMatrix).invert()}}function oe(z,B){B===null?z.matrixWorld.copy(z.matrix):z.matrixWorld.multiplyMatrices(B.matrixWorld,z.matrix),z.matrixWorldInverse.copy(z.matrixWorld).invert()}this.updateCamera=function(z){if(r===null)return;let B=z.near,D=z.far;v.texture!==null&&(v.depthNear>0&&(B=v.depthNear),v.depthFar>0&&(D=v.depthFar)),E.near=R.near=C.near=B,E.far=R.far=C.far=D,(k!==E.near||O!==E.far)&&(r.updateRenderState({depthNear:E.near,depthFar:E.far}),k=E.near,O=E.far),C.layers.mask=z.layers.mask|2,R.layers.mask=z.layers.mask|4,E.layers.mask=C.layers.mask|R.layers.mask;const P=z.parent,se=E.cameras;oe(E,P);for(let ve=0;ve<se.length;ve++)oe(se[ve],P);se.length===2?N(E,C,R):E.projectionMatrix.copy(C.projectionMatrix),xe(z,E,P)};function xe(z,B,D){D===null?z.matrix.copy(B.matrixWorld):(z.matrix.copy(D.matrixWorld),z.matrix.invert(),z.matrix.multiply(B.matrixWorld)),z.matrix.decompose(z.position,z.quaternion,z.scale),z.updateMatrixWorld(!0),z.projectionMatrix.copy(B.projectionMatrix),z.projectionMatrixInverse.copy(B.projectionMatrixInverse),z.isPerspectiveCamera&&(z.fov=Yo*2*Math.atan(1/z.projectionMatrix.elements[5]),z.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&m===null))return l},this.setFoveation=function(z){l=z,f!==null&&(f.fixedFoveation=z),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=z)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)};let ee=null;function ge(z,B){if(u=B.getViewerPose(c||a),x=B,u!==null){const D=u.views;m!==null&&(e.setRenderTargetFramebuffer(M,m.framebuffer),e.setRenderTarget(M));let P=!1;D.length!==E.cameras.length&&(E.cameras.length=0,P=!0);for(let ve=0;ve<D.length;ve++){const V=D[ve];let te=null;if(m!==null)te=m.getViewport(V);else{const ne=h.getViewSubImage(f,V);te=ne.viewport,ve===0&&(e.setRenderTargetTextures(M,ne.colorTexture,f.ignoreDepthValues?void 0:ne.depthStencilTexture),e.setRenderTarget(M))}let Y=b[ve];Y===void 0&&(Y=new Ht,Y.layers.enable(ve),Y.viewport=new dt,b[ve]=Y),Y.matrix.fromArray(V.transform.matrix),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.projectionMatrix.fromArray(V.projectionMatrix),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert(),Y.viewport.set(te.x,te.y,te.width,te.height),ve===0&&(E.matrix.copy(Y.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),P===!0&&E.cameras.push(Y)}const se=r.enabledFeatures;if(se&&se.includes("depth-sensing")){const ve=h.getDepthInformation(D[0]);ve&&ve.isValid&&ve.texture&&v.init(e,ve,r.renderState)}}for(let D=0;D<_.length;D++){const P=y[D],se=_[D];P!==null&&se!==void 0&&se.update(P,B,c||a)}ee&&ee(z,B),B.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:B}),x=null}const Ee=new mu;Ee.setAnimationLoop(ge),this.setAnimationLoop=function(z){ee=z},this.dispose=function(){}}}const ni=new Nn,ig=new ht;function rg(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,du(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,M,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),h(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,y)):p.isMeshMatcapMaterial?(s(g,p),x(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,_):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Dt&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Dt&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=e.get(p),_=M.envMap,y=M.envMapRotation;_&&(g.envMap.value=_,ni.copy(y),ni.x*=-1,ni.y*=-1,ni.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ni.y*=-1,ni.z*=-1),g.envMapRotation.value.setFromMatrix4(ig.makeRotationFromEuler(ni)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,_){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=_*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function h(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Dt&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){const M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function sg(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const y=_.program;i.uniformBlockBinding(M,y)}function c(M,_){let y=r[M.id];y===void 0&&(x(M),y=u(M),r[M.id]=y,M.addEventListener("dispose",g));const L=_.program;i.updateUBOMapping(M,L);const A=e.render.frame;s[M.id]!==A&&(f(M),s[M.id]=A)}function u(M){const _=h();M.__bindingPointIndex=_;const y=n.createBuffer(),L=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,L,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const _=r[M.id],y=M.uniforms,L=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let A=0,C=y.length;A<C;A++){const R=Array.isArray(y[A])?y[A]:[y[A]];for(let b=0,E=R.length;b<E;b++){const k=R[b];if(m(k,A,b,L)===!0){const O=k.__offset,G=Array.isArray(k.value)?k.value:[k.value];let q=0;for(let X=0;X<G.length;X++){const Z=G[X],Q=v(Z);typeof Z=="number"||typeof Z=="boolean"?(k.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,O+q,k.__data)):Z.isMatrix3?(k.__data[0]=Z.elements[0],k.__data[1]=Z.elements[1],k.__data[2]=Z.elements[2],k.__data[3]=0,k.__data[4]=Z.elements[3],k.__data[5]=Z.elements[4],k.__data[6]=Z.elements[5],k.__data[7]=0,k.__data[8]=Z.elements[6],k.__data[9]=Z.elements[7],k.__data[10]=Z.elements[8],k.__data[11]=0):(Z.toArray(k.__data,q),q+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,O,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,_,y,L){const A=M.value,C=_+"_"+y;if(L[C]===void 0)return typeof A=="number"||typeof A=="boolean"?L[C]=A:L[C]=A.clone(),!0;{const R=L[C];if(typeof A=="number"||typeof A=="boolean"){if(R!==A)return L[C]=A,!0}else if(R.equals(A)===!1)return R.copy(A),!0}return!1}function x(M){const _=M.uniforms;let y=0;const L=16;for(let C=0,R=_.length;C<R;C++){const b=Array.isArray(_[C])?_[C]:[_[C]];for(let E=0,k=b.length;E<k;E++){const O=b[E],G=Array.isArray(O.value)?O.value:[O.value];for(let q=0,X=G.length;q<X;q++){const Z=G[q],Q=v(Z),N=y%L,oe=N%Q.boundary,xe=N+oe;y+=oe,xe!==0&&L-xe<Q.storage&&(y+=L-xe),O.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=y,y+=Q.storage}}}const A=y%L;return A>0&&(y+=L-A),M.__size=y,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function g(M){const _=M.target;_.removeEventListener("dispose",g);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function p(){for(const M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class Sl{constructor(e={}){const{canvas:t=qf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=a;const x=new Uint32Array(4),v=new Int32Array(4);let g=null,p=null;const M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=Xn,this.toneMappingExposure=1;const y=this;let L=!1,A=0,C=0,R=null,b=-1,E=null;const k=new dt,O=new dt;let G=null;const q=new st(0);let X=0,Z=t.width,Q=t.height,N=1,oe=null,xe=null;const ee=new dt(0,0,Z,Q),ge=new dt(0,0,Z,Q);let Ee=!1;const z=new pu;let B=!1,D=!1;const P=new ht,se=new ht,ve=new re,V=new dt,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Y=!1;function ne(){return R===null?N:1}let S=i;function j(U,le){return t.getContext(U,le)}try{const U={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${fl}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),S===null){const le="webgl2";if(S=j(le,U),S===null)throw j(le)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let W,J,H,F,ue,I,T,ie,ce,de,he,Ne,Pe,Fe,je,Ae,K,_e,Me,Se,Ie,Te,Ue,$;function we(){W=new dm(S),W.init(),Te=new $3(S,W),J=new sm(S,W,e,Te),H=new q3(S,W),J.reverseDepthBuffer&&f&&H.buffers.depth.setReversed(!0),F=new pm(S),ue=new N3,I=new Y3(S,W,H,ue,J,Te,F),T=new om(y),ie=new um(y),ce=new M1(S),Ue=new im(S,ce),de=new hm(S,ce,F,Ue),he=new gm(S,de,ce,F),Me=new mm(S,J,I),Ae=new am(ue),Ne=new P3(y,T,ie,W,J,Ue,Ae),Pe=new rg(y,ue),Fe=new F3,je=new H3(W),_e=new nm(y,T,ie,H,he,m,l),K=new W3(y,he,J),$=new sg(S,F,J,H),Se=new rm(S,W,F),Ie=new fm(S,W,F),F.programs=Ne.programs,y.capabilities=J,y.extensions=W,y.properties=ue,y.renderLists=Fe,y.shadowMap=K,y.state=H,y.info=F}we();const fe=new ng(y,S);this.xr=fe,this.getContext=function(){return S},this.getContextAttributes=function(){return S.getContextAttributes()},this.forceContextLoss=function(){const U=W.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=W.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(U){U!==void 0&&(N=U,this.setSize(Z,Q,!1))},this.getSize=function(U){return U.set(Z,Q)},this.setSize=function(U,le,me=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Z=U,Q=le,t.width=Math.floor(U*N),t.height=Math.floor(le*N),me===!0&&(t.style.width=U+"px",t.style.height=le+"px"),this.setViewport(0,0,U,le)},this.getDrawingBufferSize=function(U){return U.set(Z*N,Q*N).floor()},this.setDrawingBufferSize=function(U,le,me){Z=U,Q=le,N=me,t.width=Math.floor(U*me),t.height=Math.floor(le*me),this.setViewport(0,0,U,le)},this.getCurrentViewport=function(U){return U.copy(k)},this.getViewport=function(U){return U.copy(ee)},this.setViewport=function(U,le,me,pe){U.isVector4?ee.set(U.x,U.y,U.z,U.w):ee.set(U,le,me,pe),H.viewport(k.copy(ee).multiplyScalar(N).round())},this.getScissor=function(U){return U.copy(ge)},this.setScissor=function(U,le,me,pe){U.isVector4?ge.set(U.x,U.y,U.z,U.w):ge.set(U,le,me,pe),H.scissor(O.copy(ge).multiplyScalar(N).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(U){H.setScissorTest(Ee=U)},this.setOpaqueSort=function(U){oe=U},this.setTransparentSort=function(U){xe=U},this.getClearColor=function(U){return U.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(U=!0,le=!0,me=!0){let pe=0;if(U){let ae=!1;if(R!==null){const Le=R.texture.format;ae=Le===_l||Le===vl||Le===xl}if(ae){const Le=R.texture.type,Oe=Le===Pn||Le===Si||Le===Ur||Le===ir||Le===ml||Le===gl,Be=_e.getClearColor(),ze=_e.getClearAlpha(),qe=Be.r,Xe=Be.g,Ge=Be.b;Oe?(x[0]=qe,x[1]=Xe,x[2]=Ge,x[3]=ze,S.clearBufferuiv(S.COLOR,0,x)):(v[0]=qe,v[1]=Xe,v[2]=Ge,v[3]=ze,S.clearBufferiv(S.COLOR,0,v))}else pe|=S.COLOR_BUFFER_BIT}le&&(pe|=S.DEPTH_BUFFER_BIT),me&&(pe|=S.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),S.clear(pe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Fe.dispose(),je.dispose(),ue.dispose(),T.dispose(),ie.dispose(),he.dispose(),Ue.dispose(),$.dispose(),Ne.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",rn),fe.removeEventListener("sessionend",sn),Ut.stop()};function ye(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const U=F.autoReset,le=K.enabled,me=K.autoUpdate,pe=K.needsUpdate,ae=K.type;we(),F.autoReset=U,K.enabled=le,K.autoUpdate=me,K.needsUpdate=pe,K.type=ae}function Ce(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ke(U){const le=U.target;le.removeEventListener("dispose",ke),Ve(le)}function Ve(U){tt(U),ue.remove(U)}function tt(U){const le=ue.get(U).programs;le!==void 0&&(le.forEach(function(me){Ne.releaseProgram(me)}),U.isShaderMaterial&&Ne.releaseShaderCache(U))}this.renderBufferDirect=function(U,le,me,pe,ae,Le){le===null&&(le=te);const Oe=ae.isMesh&&ae.matrixWorld.determinant()<0,Be=Wr(U,le,me,pe,ae);H.setMaterial(pe,Oe);let ze=me.index,qe=1;if(pe.wireframe===!0){if(ze=de.getWireframeAttribute(me),ze===void 0)return;qe=2}const Xe=me.drawRange,Ge=me.attributes.position;let Ke=Xe.start*qe,nt=(Xe.start+Xe.count)*qe;Le!==null&&(Ke=Math.max(Ke,Le.start*qe),nt=Math.min(nt,(Le.start+Le.count)*qe)),ze!==null?(Ke=Math.max(Ke,0),nt=Math.min(nt,ze.count)):Ge!=null&&(Ke=Math.max(Ke,0),nt=Math.min(nt,Ge.count));const it=nt-Ke;if(it<0||it===1/0)return;Ue.setup(ae,pe,Be,me,ze);let yt,Ye=Se;if(ze!==null&&(yt=ce.get(ze),Ye=Ie,Ye.setIndex(yt)),ae.isMesh)pe.wireframe===!0?(H.setLineWidth(pe.wireframeLinewidth*ne()),Ye.setMode(S.LINES)):Ye.setMode(S.TRIANGLES);else if(ae.isLine){let He=pe.linewidth;He===void 0&&(He=1),H.setLineWidth(He*ne()),ae.isLineSegments?Ye.setMode(S.LINES):ae.isLineLoop?Ye.setMode(S.LINE_LOOP):Ye.setMode(S.LINE_STRIP)}else ae.isPoints?Ye.setMode(S.POINTS):ae.isSprite&&Ye.setMode(S.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)Ye.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(W.get("WEBGL_multi_draw"))Ye.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{const He=ae._multiDrawStarts,bt=ae._multiDrawCounts,Je=ae._multiDrawCount,wt=ze?ce.get(ze).bytesPerElement:1,Un=ue.get(pe).currentProgram.getUniforms();for(let Et=0;Et<Je;Et++)Un.setValue(S,"_gl_DrawID",Et),Ye.render(He[Et]/wt,bt[Et])}else if(ae.isInstancedMesh)Ye.renderInstances(Ke,it,ae.count);else if(me.isInstancedBufferGeometry){const He=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,bt=Math.min(me.instanceCount,He);Ye.renderInstances(Ke,it,bt)}else Ye.render(Ke,it)};function We(U,le,me){U.transparent===!0&&U.side===En&&U.forceSinglePass===!1?(U.side=Dt,U.needsUpdate=!0,on(U,le,me),U.side=Ln,U.needsUpdate=!0,on(U,le,me),U.side=En):on(U,le,me)}this.compile=function(U,le,me=null){me===null&&(me=U),p=je.get(me),p.init(le),_.push(p),me.traverseVisible(function(ae){ae.isLight&&ae.layers.test(le.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),U!==me&&U.traverseVisible(function(ae){ae.isLight&&ae.layers.test(le.layers)&&(p.pushLight(ae),ae.castShadow&&p.pushShadow(ae))}),p.setupLights();const pe=new Set;return U.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;const Le=ae.material;if(Le)if(Array.isArray(Le))for(let Oe=0;Oe<Le.length;Oe++){const Be=Le[Oe];We(Be,me,ae),pe.add(Be)}else We(Le,me,ae),pe.add(Le)}),_.pop(),p=null,pe},this.compileAsync=function(U,le,me=null){const pe=this.compile(U,le,me);return new Promise(ae=>{function Le(){if(pe.forEach(function(Oe){ue.get(Oe).currentProgram.isReady()&&pe.delete(Oe)}),pe.size===0){ae(U);return}setTimeout(Le,10)}W.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let lt=null;function Rt(U){lt&&lt(U)}function rn(){Ut.stop()}function sn(){Ut.start()}const Ut=new mu;Ut.setAnimationLoop(Rt),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(U){lt=U,fe.setAnimationLoop(U),U===null?Ut.stop():Ut.start()},fe.addEventListener("sessionstart",rn),fe.addEventListener("sessionend",sn),this.render=function(U,le){if(le!==void 0&&le.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),le.parent===null&&le.matrixWorldAutoUpdate===!0&&le.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(le),le=fe.getCamera()),U.isScene===!0&&U.onBeforeRender(y,U,le,R),p=je.get(U,_.length),p.init(le),_.push(p),se.multiplyMatrices(le.projectionMatrix,le.matrixWorldInverse),z.setFromProjectionMatrix(se),D=this.localClippingEnabled,B=Ae.init(this.clippingPlanes,D),g=Fe.get(U,M.length),g.init(),M.push(g),fe.enabled===!0&&fe.isPresenting===!0){const Le=y.xr.getDepthSensingMesh();Le!==null&&rt(Le,le,-1/0,y.sortObjects)}rt(U,le,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(oe,xe),Y=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Y&&_e.addToRenderList(g,U),this.info.render.frame++,B===!0&&Ae.beginShadows();const me=p.state.shadowsArray;K.render(me,U,le),B===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const pe=g.opaque,ae=g.transmissive;if(p.setupLights(),le.isArrayCamera){const Le=le.cameras;if(ae.length>0)for(let Oe=0,Be=Le.length;Oe<Be;Oe++){const ze=Le[Oe];Dn(pe,ae,U,ze)}Y&&_e.render(U);for(let Oe=0,Be=Le.length;Oe<Be;Oe++){const ze=Le[Oe];Fn(g,U,ze,ze.viewport)}}else ae.length>0&&Dn(pe,ae,U,le),Y&&_e.render(U),Fn(g,U,le);R!==null&&(I.updateMultisampleRenderTarget(R),I.updateRenderTargetMipmap(R)),U.isScene===!0&&U.onAfterRender(y,U,le),Ue.resetDefaultState(),b=-1,E=null,_.pop(),_.length>0?(p=_[_.length-1],B===!0&&Ae.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function rt(U,le,me,pe){if(U.visible===!1)return;if(U.layers.test(le.layers)){if(U.isGroup)me=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(le);else if(U.isLight)p.pushLight(U),U.castShadow&&p.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||z.intersectsSprite(U)){pe&&V.setFromMatrixPosition(U.matrixWorld).applyMatrix4(se);const Oe=he.update(U),Be=U.material;Be.visible&&g.push(U,Oe,Be,me,V.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||z.intersectsObject(U))){const Oe=he.update(U),Be=U.material;if(pe&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),V.copy(U.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),V.copy(Oe.boundingSphere.center)),V.applyMatrix4(U.matrixWorld).applyMatrix4(se)),Array.isArray(Be)){const ze=Oe.groups;for(let qe=0,Xe=ze.length;qe<Xe;qe++){const Ge=ze[qe],Ke=Be[Ge.materialIndex];Ke&&Ke.visible&&g.push(U,Oe,Ke,me,V.z,Ge)}}else Be.visible&&g.push(U,Oe,Be,me,V.z,null)}}const Le=U.children;for(let Oe=0,Be=Le.length;Oe<Be;Oe++)rt(Le[Oe],le,me,pe)}function Fn(U,le,me,pe){const ae=U.opaque,Le=U.transmissive,Oe=U.transparent;p.setupLightsView(me),B===!0&&Ae.setGlobalState(y.clippingPlanes,me),pe&&H.viewport(k.copy(pe)),ae.length>0&&an(ae,le,me),Le.length>0&&an(Le,le,me),Oe.length>0&&an(Oe,le,me),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function Dn(U,le,me,pe){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[pe.id]===void 0&&(p.state.transmissionRenderTarget[pe.id]=new Yn(1,1,{generateMipmaps:!0,type:W.has("EXT_color_buffer_half_float")||W.has("EXT_color_buffer_float")?Vr:Pn,minFilter:fi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const Le=p.state.transmissionRenderTarget[pe.id],Oe=pe.viewport||k;Le.setSize(Oe.z,Oe.w);const Be=y.getRenderTarget();y.setRenderTarget(Le),y.getClearColor(q),X=y.getClearAlpha(),X<1&&y.setClearColor(16777215,.5),y.clear(),Y&&_e.render(me);const ze=y.toneMapping;y.toneMapping=Xn;const qe=pe.viewport;if(pe.viewport!==void 0&&(pe.viewport=void 0),p.setupLightsView(pe),B===!0&&Ae.setGlobalState(y.clippingPlanes,pe),an(U,me,pe),I.updateMultisampleRenderTarget(Le),I.updateRenderTargetMipmap(Le),W.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ge=0,Ke=le.length;Ge<Ke;Ge++){const nt=le[Ge],it=nt.object,yt=nt.geometry,Ye=nt.material,He=nt.group;if(Ye.side===En&&it.layers.test(pe.layers)){const bt=Ye.side;Ye.side=Dt,Ye.needsUpdate=!0,pr(it,me,pe,yt,Ye,He),Ye.side=bt,Ye.needsUpdate=!0,Xe=!0}}Xe===!0&&(I.updateMultisampleRenderTarget(Le),I.updateRenderTargetMipmap(Le))}y.setRenderTarget(Be),y.setClearColor(q,X),qe!==void 0&&(pe.viewport=qe),y.toneMapping=ze}function an(U,le,me){const pe=le.isScene===!0?le.overrideMaterial:null;for(let ae=0,Le=U.length;ae<Le;ae++){const Oe=U[ae],Be=Oe.object,ze=Oe.geometry,qe=pe===null?Oe.material:pe,Xe=Oe.group;Be.layers.test(me.layers)&&pr(Be,le,me,ze,qe,Xe)}}function pr(U,le,me,pe,ae,Le){U.onBeforeRender(y,le,me,pe,ae,Le),U.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ae.onBeforeRender(y,le,me,pe,U,Le),ae.transparent===!0&&ae.side===En&&ae.forceSinglePass===!1?(ae.side=Dt,ae.needsUpdate=!0,y.renderBufferDirect(me,le,pe,ae,U,Le),ae.side=Ln,ae.needsUpdate=!0,y.renderBufferDirect(me,le,pe,ae,U,Le),ae.side=En):y.renderBufferDirect(me,le,pe,ae,U,Le),U.onAfterRender(y,le,me,pe,ae,Le)}function on(U,le,me){le.isScene!==!0&&(le=te);const pe=ue.get(U),ae=p.state.lights,Le=p.state.shadowsArray,Oe=ae.state.version,Be=Ne.getParameters(U,ae.state,Le,le,me),ze=Ne.getProgramCacheKey(Be);let qe=pe.programs;pe.environment=U.isMeshStandardMaterial?le.environment:null,pe.fog=le.fog,pe.envMap=(U.isMeshStandardMaterial?ie:T).get(U.envMap||pe.environment),pe.envMapRotation=pe.environment!==null&&U.envMap===null?le.environmentRotation:U.envMapRotation,qe===void 0&&(U.addEventListener("dispose",ke),qe=new Map,pe.programs=qe);let Xe=qe.get(ze);if(Xe!==void 0){if(pe.currentProgram===Xe&&pe.lightsStateVersion===Oe)return _t(U,Be),Xe}else Be.uniforms=Ne.getUniforms(U),U.onBeforeCompile(Be,y),Xe=Ne.acquireProgram(Be,ze),qe.set(ze,Xe),pe.uniforms=Be.uniforms;const Ge=pe.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ge.clippingPlanes=Ae.uniform),_t(U,Be),pe.needsLights=qr(U),pe.lightsStateVersion=Oe,pe.needsLights&&(Ge.ambientLightColor.value=ae.state.ambient,Ge.lightProbe.value=ae.state.probe,Ge.directionalLights.value=ae.state.directional,Ge.directionalLightShadows.value=ae.state.directionalShadow,Ge.spotLights.value=ae.state.spot,Ge.spotLightShadows.value=ae.state.spotShadow,Ge.rectAreaLights.value=ae.state.rectArea,Ge.ltc_1.value=ae.state.rectAreaLTC1,Ge.ltc_2.value=ae.state.rectAreaLTC2,Ge.pointLights.value=ae.state.point,Ge.pointLightShadows.value=ae.state.pointShadow,Ge.hemisphereLights.value=ae.state.hemi,Ge.directionalShadowMap.value=ae.state.directionalShadowMap,Ge.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,Ge.spotShadowMap.value=ae.state.spotShadowMap,Ge.spotLightMatrix.value=ae.state.spotLightMatrix,Ge.spotLightMap.value=ae.state.spotLightMap,Ge.pointShadowMap.value=ae.state.pointShadowMap,Ge.pointShadowMatrix.value=ae.state.pointShadowMatrix),pe.currentProgram=Xe,pe.uniformsList=null,Xe}function wi(U){if(U.uniformsList===null){const le=U.currentProgram.getUniforms();U.uniformsList=Is.seqWithValue(le.seq,U.uniforms)}return U.uniformsList}function _t(U,le){const me=ue.get(U);me.outputColorSpace=le.outputColorSpace,me.batching=le.batching,me.batchingColor=le.batchingColor,me.instancing=le.instancing,me.instancingColor=le.instancingColor,me.instancingMorph=le.instancingMorph,me.skinning=le.skinning,me.morphTargets=le.morphTargets,me.morphNormals=le.morphNormals,me.morphColors=le.morphColors,me.morphTargetsCount=le.morphTargetsCount,me.numClippingPlanes=le.numClippingPlanes,me.numIntersection=le.numClipIntersection,me.vertexAlphas=le.vertexAlphas,me.vertexTangents=le.vertexTangents,me.toneMapping=le.toneMapping}function Wr(U,le,me,pe,ae){le.isScene!==!0&&(le=te),I.resetTextureUnits();const Le=le.fog,Oe=pe.isMeshStandardMaterial?le.environment:null,Be=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:ar,ze=(pe.isMeshStandardMaterial?ie:T).get(pe.envMap||Oe),qe=pe.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,Xe=!!me.attributes.tangent&&(!!pe.normalMap||pe.anisotropy>0),Ge=!!me.morphAttributes.position,Ke=!!me.morphAttributes.normal,nt=!!me.morphAttributes.color;let it=Xn;pe.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(it=y.toneMapping);const yt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Ye=yt!==void 0?yt.length:0,He=ue.get(pe),bt=p.state.lights;if(B===!0&&(D===!0||U!==E)){const It=U===E&&pe.id===b;Ae.setState(pe,U,It)}let Je=!1;pe.version===He.__version?(He.needsLights&&He.lightsStateVersion!==bt.state.version||He.outputColorSpace!==Be||ae.isBatchedMesh&&He.batching===!1||!ae.isBatchedMesh&&He.batching===!0||ae.isBatchedMesh&&He.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&He.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&He.instancing===!1||!ae.isInstancedMesh&&He.instancing===!0||ae.isSkinnedMesh&&He.skinning===!1||!ae.isSkinnedMesh&&He.skinning===!0||ae.isInstancedMesh&&He.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&He.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&He.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&He.instancingMorph===!1&&ae.morphTexture!==null||He.envMap!==ze||pe.fog===!0&&He.fog!==Le||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ae.numPlanes||He.numIntersection!==Ae.numIntersection)||He.vertexAlphas!==qe||He.vertexTangents!==Xe||He.morphTargets!==Ge||He.morphNormals!==Ke||He.morphColors!==nt||He.toneMapping!==it||He.morphTargetsCount!==Ye)&&(Je=!0):(Je=!0,He.__version=pe.version);let wt=He.currentProgram;Je===!0&&(wt=on(pe,le,ae));let Un=!1,Et=!1,qt=!1;const at=wt.getUniforms(),jt=He.uniforms;if(H.useProgram(wt.program)&&(Un=!0,Et=!0,qt=!0),pe.id!==b&&(b=pe.id,Et=!0),Un||E!==U){H.buffers.depth.getReversed()?(P.copy(U.projectionMatrix),Yf(P),$f(P),at.setValue(S,"projectionMatrix",P)):at.setValue(S,"projectionMatrix",U.projectionMatrix),at.setValue(S,"viewMatrix",U.matrixWorldInverse);const kn=at.map.cameraPosition;kn!==void 0&&kn.setValue(S,ve.setFromMatrixPosition(U.matrixWorld)),J.logarithmicDepthBuffer&&at.setValue(S,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(pe.isMeshPhongMaterial||pe.isMeshToonMaterial||pe.isMeshLambertMaterial||pe.isMeshBasicMaterial||pe.isMeshStandardMaterial||pe.isShaderMaterial)&&at.setValue(S,"isOrthographic",U.isOrthographicCamera===!0),E!==U&&(E=U,Et=!0,qt=!0)}if(ae.isSkinnedMesh){at.setOptional(S,ae,"bindMatrix"),at.setOptional(S,ae,"bindMatrixInverse");const It=ae.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),at.setValue(S,"boneTexture",It.boneTexture,I))}ae.isBatchedMesh&&(at.setOptional(S,ae,"batchingTexture"),at.setValue(S,"batchingTexture",ae._matricesTexture,I),at.setOptional(S,ae,"batchingIdTexture"),at.setValue(S,"batchingIdTexture",ae._indirectTexture,I),at.setOptional(S,ae,"batchingColorTexture"),ae._colorsTexture!==null&&at.setValue(S,"batchingColorTexture",ae._colorsTexture,I));const $n=me.morphAttributes;if(($n.position!==void 0||$n.normal!==void 0||$n.color!==void 0)&&Me.update(ae,me,wt),(Et||He.receiveShadow!==ae.receiveShadow)&&(He.receiveShadow=ae.receiveShadow,at.setValue(S,"receiveShadow",ae.receiveShadow)),pe.isMeshGouraudMaterial&&pe.envMap!==null&&(jt.envMap.value=ze,jt.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),pe.isMeshStandardMaterial&&pe.envMap===null&&le.environment!==null&&(jt.envMapIntensity.value=le.environmentIntensity),Et&&(at.setValue(S,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&Zr(jt,qt),Le&&pe.fog===!0&&Pe.refreshFogUniforms(jt,Le),Pe.refreshMaterialUniforms(jt,pe,N,Q,p.state.transmissionRenderTarget[U.id]),Is.upload(S,wi(He),jt,I)),pe.isShaderMaterial&&pe.uniformsNeedUpdate===!0&&(Is.upload(S,wi(He),jt,I),pe.uniformsNeedUpdate=!1),pe.isSpriteMaterial&&at.setValue(S,"center",ae.center),at.setValue(S,"modelViewMatrix",ae.modelViewMatrix),at.setValue(S,"normalMatrix",ae.normalMatrix),at.setValue(S,"modelMatrix",ae.matrixWorld),pe.isShaderMaterial||pe.isRawShaderMaterial){const It=pe.uniformsGroups;for(let kn=0,On=It.length;kn<On;kn++){const Rl=It[kn];$.update(Rl,wt),$.bind(Rl,wt)}}return wt}function Zr(U,le){U.ambientLightColor.needsUpdate=le,U.lightProbe.needsUpdate=le,U.directionalLights.needsUpdate=le,U.directionalLightShadows.needsUpdate=le,U.pointLights.needsUpdate=le,U.pointLightShadows.needsUpdate=le,U.spotLights.needsUpdate=le,U.spotLightShadows.needsUpdate=le,U.rectAreaLights.needsUpdate=le,U.hemisphereLights.needsUpdate=le}function qr(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(U,le,me){ue.get(U.texture).__webglTexture=le,ue.get(U.depthTexture).__webglTexture=me;const pe=ue.get(U);pe.__hasExternalTextures=!0,pe.__autoAllocateDepthBuffer=me===void 0,pe.__autoAllocateDepthBuffer||W.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),pe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,le){const me=ue.get(U);me.__webglFramebuffer=le,me.__useDefaultFramebuffer=le===void 0},this.setRenderTarget=function(U,le=0,me=0){R=U,A=le,C=me;let pe=!0,ae=null,Le=!1,Oe=!1;if(U){const ze=ue.get(U);if(ze.__useDefaultFramebuffer!==void 0)H.bindFramebuffer(S.FRAMEBUFFER,null),pe=!1;else if(ze.__webglFramebuffer===void 0)I.setupRenderTarget(U);else if(ze.__hasExternalTextures)I.rebindTextures(U,ue.get(U.texture).__webglTexture,ue.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const Ge=U.depthTexture;if(ze.__boundDepthTexture!==Ge){if(Ge!==null&&ue.has(Ge)&&(U.width!==Ge.image.width||U.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(U)}}const qe=U.texture;(qe.isData3DTexture||qe.isDataArrayTexture||qe.isCompressedArrayTexture)&&(Oe=!0);const Xe=ue.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Xe[le])?ae=Xe[le][me]:ae=Xe[le],Le=!0):U.samples>0&&I.useMultisampledRTT(U)===!1?ae=ue.get(U).__webglMultisampledFramebuffer:Array.isArray(Xe)?ae=Xe[me]:ae=Xe,k.copy(U.viewport),O.copy(U.scissor),G=U.scissorTest}else k.copy(ee).multiplyScalar(N).floor(),O.copy(ge).multiplyScalar(N).floor(),G=Ee;if(H.bindFramebuffer(S.FRAMEBUFFER,ae)&&pe&&H.drawBuffers(U,ae),H.viewport(k),H.scissor(O),H.setScissorTest(G),Le){const ze=ue.get(U.texture);S.framebufferTexture2D(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,S.TEXTURE_CUBE_MAP_POSITIVE_X+le,ze.__webglTexture,me)}else if(Oe){const ze=ue.get(U.texture),qe=le||0;S.framebufferTextureLayer(S.FRAMEBUFFER,S.COLOR_ATTACHMENT0,ze.__webglTexture,me||0,qe)}b=-1},this.readRenderTargetPixels=function(U,le,me,pe,ae,Le,Oe){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=ue.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){H.bindFramebuffer(S.FRAMEBUFFER,Be);try{const ze=U.texture,qe=ze.format,Xe=ze.type;if(!J.textureFormatReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!J.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}le>=0&&le<=U.width-pe&&me>=0&&me<=U.height-ae&&S.readPixels(le,me,pe,ae,Te.convert(qe),Te.convert(Xe),Le)}finally{const ze=R!==null?ue.get(R).__webglFramebuffer:null;H.bindFramebuffer(S.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(U,le,me,pe,ae,Le,Oe){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=ue.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){const ze=U.texture,qe=ze.format,Xe=ze.type;if(!J.textureFormatReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!J.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(le>=0&&le<=U.width-pe&&me>=0&&me<=U.height-ae){H.bindFramebuffer(S.FRAMEBUFFER,Be);const Ge=S.createBuffer();S.bindBuffer(S.PIXEL_PACK_BUFFER,Ge),S.bufferData(S.PIXEL_PACK_BUFFER,Le.byteLength,S.STREAM_READ),S.readPixels(le,me,pe,ae,Te.convert(qe),Te.convert(Xe),0);const Ke=R!==null?ue.get(R).__webglFramebuffer:null;H.bindFramebuffer(S.FRAMEBUFFER,Ke);const nt=S.fenceSync(S.SYNC_GPU_COMMANDS_COMPLETE,0);return S.flush(),await Xf(S,nt,4),S.bindBuffer(S.PIXEL_PACK_BUFFER,Ge),S.getBufferSubData(S.PIXEL_PACK_BUFFER,0,Le),S.deleteBuffer(Ge),S.deleteSync(nt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,le=null,me=0){U.isTexture!==!0&&(Ar("WebGLRenderer: copyFramebufferToTexture function signature has changed."),le=arguments[0]||null,U=arguments[1]);const pe=Math.pow(2,-me),ae=Math.floor(U.image.width*pe),Le=Math.floor(U.image.height*pe),Oe=le!==null?le.x:0,Be=le!==null?le.y:0;I.setTexture2D(U,0),S.copyTexSubImage2D(S.TEXTURE_2D,me,0,0,Oe,Be,ae,Le),H.unbindTexture()},this.copyTextureToTexture=function(U,le,me=null,pe=null,ae=0){U.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture function signature has changed."),pe=arguments[0]||null,U=arguments[1],le=arguments[2],ae=arguments[3]||0,me=null);let Le,Oe,Be,ze,qe,Xe,Ge,Ke,nt;const it=U.isCompressedTexture?U.mipmaps[ae]:U.image;me!==null?(Le=me.max.x-me.min.x,Oe=me.max.y-me.min.y,Be=me.isBox3?me.max.z-me.min.z:1,ze=me.min.x,qe=me.min.y,Xe=me.isBox3?me.min.z:0):(Le=it.width,Oe=it.height,Be=it.depth||1,ze=0,qe=0,Xe=0),pe!==null?(Ge=pe.x,Ke=pe.y,nt=pe.z):(Ge=0,Ke=0,nt=0);const yt=Te.convert(le.format),Ye=Te.convert(le.type);let He;le.isData3DTexture?(I.setTexture3D(le,0),He=S.TEXTURE_3D):le.isDataArrayTexture||le.isCompressedArrayTexture?(I.setTexture2DArray(le,0),He=S.TEXTURE_2D_ARRAY):(I.setTexture2D(le,0),He=S.TEXTURE_2D),S.pixelStorei(S.UNPACK_FLIP_Y_WEBGL,le.flipY),S.pixelStorei(S.UNPACK_PREMULTIPLY_ALPHA_WEBGL,le.premultiplyAlpha),S.pixelStorei(S.UNPACK_ALIGNMENT,le.unpackAlignment);const bt=S.getParameter(S.UNPACK_ROW_LENGTH),Je=S.getParameter(S.UNPACK_IMAGE_HEIGHT),wt=S.getParameter(S.UNPACK_SKIP_PIXELS),Un=S.getParameter(S.UNPACK_SKIP_ROWS),Et=S.getParameter(S.UNPACK_SKIP_IMAGES);S.pixelStorei(S.UNPACK_ROW_LENGTH,it.width),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,it.height),S.pixelStorei(S.UNPACK_SKIP_PIXELS,ze),S.pixelStorei(S.UNPACK_SKIP_ROWS,qe),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Xe);const qt=U.isDataArrayTexture||U.isData3DTexture,at=le.isDataArrayTexture||le.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){const jt=ue.get(U),$n=ue.get(le),It=ue.get(jt.__renderTarget),kn=ue.get($n.__renderTarget);H.bindFramebuffer(S.READ_FRAMEBUFFER,It.__webglFramebuffer),H.bindFramebuffer(S.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let On=0;On<Be;On++)qt&&S.framebufferTextureLayer(S.READ_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ue.get(U).__webglTexture,ae,Xe+On),U.isDepthTexture?(at&&S.framebufferTextureLayer(S.DRAW_FRAMEBUFFER,S.COLOR_ATTACHMENT0,ue.get(le).__webglTexture,ae,nt+On),S.blitFramebuffer(ze,qe,Le,Oe,Ge,Ke,Le,Oe,S.DEPTH_BUFFER_BIT,S.NEAREST)):at?S.copyTexSubImage3D(He,ae,Ge,Ke,nt+On,ze,qe,Le,Oe):S.copyTexSubImage2D(He,ae,Ge,Ke,nt+On,ze,qe,Le,Oe);H.bindFramebuffer(S.READ_FRAMEBUFFER,null),H.bindFramebuffer(S.DRAW_FRAMEBUFFER,null)}else at?U.isDataTexture||U.isData3DTexture?S.texSubImage3D(He,ae,Ge,Ke,nt,Le,Oe,Be,yt,Ye,it.data):le.isCompressedArrayTexture?S.compressedTexSubImage3D(He,ae,Ge,Ke,nt,Le,Oe,Be,yt,it.data):S.texSubImage3D(He,ae,Ge,Ke,nt,Le,Oe,Be,yt,Ye,it):U.isDataTexture?S.texSubImage2D(S.TEXTURE_2D,ae,Ge,Ke,Le,Oe,yt,Ye,it.data):U.isCompressedTexture?S.compressedTexSubImage2D(S.TEXTURE_2D,ae,Ge,Ke,it.width,it.height,yt,it.data):S.texSubImage2D(S.TEXTURE_2D,ae,Ge,Ke,Le,Oe,yt,Ye,it);S.pixelStorei(S.UNPACK_ROW_LENGTH,bt),S.pixelStorei(S.UNPACK_IMAGE_HEIGHT,Je),S.pixelStorei(S.UNPACK_SKIP_PIXELS,wt),S.pixelStorei(S.UNPACK_SKIP_ROWS,Un),S.pixelStorei(S.UNPACK_SKIP_IMAGES,Et),ae===0&&le.generateMipmaps&&S.generateMipmap(He),H.unbindTexture()},this.copyTextureToTexture3D=function(U,le,me=null,pe=null,ae=0){return U.isTexture!==!0&&(Ar("WebGLRenderer: copyTextureToTexture3D function signature has changed."),me=arguments[0]||null,pe=arguments[1]||null,U=arguments[2],le=arguments[3],ae=arguments[4]||0),Ar('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,le,me,pe,ae)},this.initRenderTarget=function(U){ue.get(U).__webglFramebuffer===void 0&&I.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?I.setTextureCube(U,0):U.isData3DTexture?I.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?I.setTexture2DArray(U,0):I.setTexture2D(U,0),H.unbindTexture()},this.resetState=function(){A=0,C=0,R=null,H.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class Gs extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Nn,this.environmentIntensity=1,this.environmentRotation=new Nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class ag extends Pt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class mn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],f=i[r+1]-u,m=(a-u)/f;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new be:new re);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new re,r=[],s=[],a=[],o=new re,l=new ht;for(let m=0;m<=e;m++){const x=m/e;r[m]=this.getTangentAt(x,new re)}s[0]=new re,a[0]=new re;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),f=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(r[m-1],r[m]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(Mt(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(o,x))}a[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(Mt(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(m=-m);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],m*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class bl extends mn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),f=l-this.aX,m=c-this.aY;l=f*u-m*h+this.aX,c=f*h+m*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class og extends bl{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function wl(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let f=(a-s)/c-(o-s)/(c+u)+(o-a)/u,m=(o-a)/u-(l-a)/(u+h)+(l-o)/h;f*=u,m*=u,r(a,o,f,m)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const _s=new re,Wa=new wl,Za=new wl,qa=new wl;class Mu extends mn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new re){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(_s.subVectors(r[0],r[1]).add(r[0]),c=_s);const h=r[o%s],f=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(_s.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=_s),this.curveType==="centripetal"||this.curveType==="chordal"){const m=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(h),m),v=Math.pow(h.distanceToSquared(f),m),g=Math.pow(f.distanceToSquared(u),m);v<1e-4&&(v=1),x<1e-4&&(x=v),g<1e-4&&(g=v),Wa.initNonuniformCatmullRom(c.x,h.x,f.x,u.x,x,v,g),Za.initNonuniformCatmullRom(c.y,h.y,f.y,u.y,x,v,g),qa.initNonuniformCatmullRom(c.z,h.z,f.z,u.z,x,v,g)}else this.curveType==="catmullrom"&&(Wa.initCatmullRom(c.x,h.x,f.x,u.x,this.tension),Za.initCatmullRom(c.y,h.y,f.y,u.y,this.tension),qa.initCatmullRom(c.z,h.z,f.z,u.z,this.tension));return i.set(Wa.calc(l),Za.calc(l),qa.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new re().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function jc(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function lg(n,e){const t=1-n;return t*t*e}function cg(n,e){return 2*(1-n)*n*e}function ug(n,e){return n*n*e}function Pr(n,e,t,i){return lg(n,e)+cg(n,t)+ug(n,i)}function dg(n,e){const t=1-n;return t*t*t*e}function hg(n,e){const t=1-n;return 3*t*t*n*e}function fg(n,e){return 3*(1-n)*n*n*e}function pg(n,e){return n*n*n*e}function Nr(n,e,t,i,r){return dg(n,e)+hg(n,t)+fg(n,i)+pg(n,r)}class Su extends mn{constructor(e=new be,t=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new be){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Nr(e,r.x,s.x,a.x,o.x),Nr(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class mg extends mn{constructor(e=new re,t=new re,i=new re,r=new re){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new re){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Nr(e,r.x,s.x,a.x,o.x),Nr(e,r.y,s.y,a.y,o.y),Nr(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class bu extends mn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class wu extends mn{constructor(e=new re,t=new re){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new re){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Eu extends mn{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Pr(e,r.x,s.x,a.x),Pr(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Au extends mn{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Pr(e,r.x,s.x,a.x),Pr(e,r.y,s.y,a.y),Pr(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Cu extends mn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(jc(o,l.x,c.x,u.x,h.x),jc(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new be().fromArray(r))}return this}}var js=Object.freeze({__proto__:null,ArcCurve:og,CatmullRomCurve3:Mu,CubicBezierCurve:Su,CubicBezierCurve3:mg,EllipseCurve:bl,LineCurve:bu,LineCurve3:wu,QuadraticBezierCurve:Eu,QuadraticBezierCurve3:Au,SplineCurve:Cu});class Tu extends mn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new js[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new js[r.type]().fromJSON(r))}return this}}class gi extends Tu{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new bu(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new Eu(this.currentPoint.clone(),new be(e,t),new be(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new Su(this.currentPoint.clone(),new be(e,t),new be(i,r),new be(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new Cu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const c=new bl(e,t,i,r,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class Js extends Gt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Mt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,h=new re,f=new be,m=new re,x=new re,v=new re;let g=0,p=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,m.x=p*1,m.y=-g,m.z=p*0,v.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:g=e[M+1].x-e[M].x,p=e[M+1].y-e[M].y,m.x=p*1,m.y=-g,m.z=p*0,x.copy(m),m.x+=v.x,m.y+=v.y,m.z+=v.z,m.normalize(),l.push(m.x,m.y,m.z),v.copy(x)}for(let M=0;M<=t;M++){const _=i+M*u*r,y=Math.sin(_),L=Math.cos(_);for(let A=0;A<=e.length-1;A++){h.x=e[A].x*y,h.y=e[A].y,h.z=e[A].x*L,a.push(h.x,h.y,h.z),f.x=M/t,f.y=A/(e.length-1),o.push(f.x,f.y);const C=l[3*A+0]*y,R=l[3*A+1],b=l[3*A+0]*L;c.push(C,R,b)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){const y=_+M*e.length,L=y,A=y+e.length,C=y+e.length+1,R=y+1;s.push(L,A,R),s.push(C,R,A)}this.setIndex(s),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Js(e.points,e.segments,e.phiStart,e.phiLength)}}class Qs extends Gt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],f=[],m=[];let x=0;const v=[],g=i/2;let p=0;M(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(m,2));function M(){const y=new re,L=new re;let A=0;const C=(t-e)/i;for(let R=0;R<=s;R++){const b=[],E=R/s,k=E*(t-e)+e;for(let O=0;O<=r;O++){const G=O/r,q=G*l+o,X=Math.sin(q),Z=Math.cos(q);L.x=k*X,L.y=-E*i+g,L.z=k*Z,h.push(L.x,L.y,L.z),y.set(X,C,Z).normalize(),f.push(y.x,y.y,y.z),m.push(G,1-E),b.push(x++)}v.push(b)}for(let R=0;R<r;R++)for(let b=0;b<s;b++){const E=v[b][R],k=v[b+1][R],O=v[b+1][R+1],G=v[b][R+1];(e>0||b!==0)&&(u.push(E,k,G),A+=3),(t>0||b!==s-1)&&(u.push(k,O,G),A+=3)}c.addGroup(p,A,0),p+=A}function _(y){const L=x,A=new be,C=new re;let R=0;const b=y===!0?e:t,E=y===!0?1:-1;for(let O=1;O<=r;O++)h.push(0,g*E,0),f.push(0,E,0),m.push(.5,.5),x++;const k=x;for(let O=0;O<=r;O++){const q=O/r*l+o,X=Math.cos(q),Z=Math.sin(q);C.x=b*Z,C.y=g*E,C.z=b*X,h.push(C.x,C.y,C.z),f.push(0,E,0),A.x=X*.5+.5,A.y=Z*.5*E+.5,m.push(A.x,A.y),x++}for(let O=0;O<r;O++){const G=L+O,q=k+O;y===!0?u.push(q,q+1,G):u.push(q+1,q,G),R+=3}c.addGroup(p,R,y===!0?1:2),p+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class pn extends gi{constructor(e){super(e),this.uuid=lr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new gi().fromJSON(r))}return this}}const gg={triangulate:function(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=Ru(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,u,h,f,m;if(i&&(s=Mg(n,e,s,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let x=t;x<r;x+=t)h=n[x],f=n[x+1],h<o&&(o=h),f<l&&(l=f),h>c&&(c=h),f>u&&(u=f);m=Math.max(c-o,u-l),m=m!==0?32767/m:0}return kr(s,a,t,o,l,m,0),a}};function Ru(n,e,t,i,r){let s,a;if(r===Ng(n,e,t,i)>0)for(s=e;s<t;s+=i)a=Wc(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=Wc(s,n[s],n[s+1],a);return a&&ea(a,a.next)&&(Br(a),a=a.next),a}function bi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ea(t,t.next)||ct(t.prev,t,t.next)===0)){if(Br(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function kr(n,e,t,i,r,s,a){if(!n)return;!a&&s&&Ag(n,i,r,s);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?vg(n,i,r,s):xg(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Br(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=_g(bi(n),e,t),kr(n,e,t,i,r,s,2)):a===2&&yg(n,e,t,i,r,s):kr(bi(n),e,t,i,r,s,1);break}}}function xg(n){const e=n.prev,t=n,i=n.next;if(ct(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=r<s?r<a?r:a:s<a?s:a,h=o<l?o<c?o:c:l<c?l:c,f=r>s?r>a?r:a:s>a?s:a,m=o>l?o>c?o:c:l>c?l:c;let x=i.next;for(;x!==e;){if(x.x>=u&&x.x<=f&&x.y>=h&&x.y<=m&&Xi(r,o,s,l,a,c,x.x,x.y)&&ct(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function vg(n,e,t,i){const r=n.prev,s=n,a=n.next;if(ct(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,f=a.y,m=o<l?o<c?o:c:l<c?l:c,x=u<h?u<f?u:f:h<f?h:f,v=o>l?o>c?o:c:l>c?l:c,g=u>h?u>f?u:f:h>f?h:f,p=Jo(m,x,e,t,i),M=Jo(v,g,e,t,i);let _=n.prevZ,y=n.nextZ;for(;_&&_.z>=p&&y&&y.z<=M;){if(_.x>=m&&_.x<=v&&_.y>=x&&_.y<=g&&_!==r&&_!==a&&Xi(o,u,l,h,c,f,_.x,_.y)&&ct(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=m&&y.x<=v&&y.y>=x&&y.y<=g&&y!==r&&y!==a&&Xi(o,u,l,h,c,f,y.x,y.y)&&ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=p;){if(_.x>=m&&_.x<=v&&_.y>=x&&_.y<=g&&_!==r&&_!==a&&Xi(o,u,l,h,c,f,_.x,_.y)&&ct(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=m&&y.x<=v&&y.y>=x&&y.y<=g&&y!==r&&y!==a&&Xi(o,u,l,h,c,f,y.x,y.y)&&ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function _g(n,e,t){let i=n;do{const r=i.prev,s=i.next.next;!ea(r,s)&&Lu(r,i,i.next,s)&&Or(r,s)&&Or(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Br(i),Br(i.next),i=n=s),i=i.next}while(i!==n);return bi(i)}function yg(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Rg(a,o)){let l=Pu(a,o);a=bi(a,a.next),l=bi(l,l.next),kr(a,e,t,i,r,s,0),kr(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function Mg(n,e,t,i){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=Ru(n,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(Tg(c));for(r.sort(Sg),s=0;s<r.length;s++)t=bg(r[s],t);return t}function Sg(n,e){return n.x-e.x}function bg(n,e){const t=wg(n,e);if(!t)return e;const i=Pu(t,n);return bi(i,i.next),bi(t,t.next)}function wg(n,e){let t=e,i=-1/0,r;const s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>i&&(i=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let u=1/0,h;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Xi(a<c?s:i,a,l,c,a<c?i:s,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(s-t.x),Or(t,n)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&Eg(r,t)))&&(r=t,u=h)),t=t.next;while(t!==o);return r}function Eg(n,e){return ct(n.prev,n,e.prev)<0&&ct(e.next,n,n.next)<0}function Ag(n,e,t,i){let r=n;do r.z===0&&(r.z=Jo(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Cg(r)}function Cg(n){let e,t,i,r,s,a,o,l,c=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,c*=2}while(a>1);return n}function Jo(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Tg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Xi(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function Rg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Lg(n,e)&&(Or(n,e)&&Or(e,n)&&Pg(n,e)&&(ct(n.prev,n,e.prev)||ct(n,e.prev,e))||ea(n,e)&&ct(n.prev,n,n.next)>0&&ct(e.prev,e,e.next)>0)}function ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ea(n,e){return n.x===e.x&&n.y===e.y}function Lu(n,e,t,i){const r=Ms(ct(n,e,t)),s=Ms(ct(n,e,i)),a=Ms(ct(t,i,n)),o=Ms(ct(t,i,e));return!!(r!==s&&a!==o||r===0&&ys(n,t,e)||s===0&&ys(n,i,e)||a===0&&ys(t,n,i)||o===0&&ys(t,e,i))}function ys(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Ms(n){return n>0?1:n<0?-1:0}function Lg(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Lu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Or(n,e){return ct(n.prev,n,n.next)<0?ct(n,e,n.next)>=0&&ct(n,n.prev,e)>=0:ct(n,e,n.prev)<0||ct(n,n.next,e)<0}function Pg(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Pu(n,e){const t=new Qo(n.i,n.x,n.y),i=new Qo(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Wc(n,e,t,i){const r=new Qo(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Br(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Qo(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ng(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class xi{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return xi.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Zc(e),qc(i,e);let a=e.length;t.forEach(Zc);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,qc(i,t[l]);const o=gg.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Zc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function qc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class hr extends Gt{constructor(e=new pn([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ft(r,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,m=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:m-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3;const p=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Ig;let _,y=!1,L,A,C,R;p&&(_=p.getSpacedPoints(u),y=!0,f=!1,L=p.computeFrenetFrames(u,!1),A=new re,C=new re,R=new re),f||(g=0,m=0,x=0,v=0);const b=o.extractPoints(c);let E=b.shape;const k=b.holes;if(!xi.isClockWise(E)){E=E.reverse();for(let Y=0,ne=k.length;Y<ne;Y++){const S=k[Y];xi.isClockWise(S)&&(k[Y]=S.reverse())}}const G=xi.triangulateShape(E,k),q=E;for(let Y=0,ne=k.length;Y<ne;Y++){const S=k[Y];E=E.concat(S)}function X(Y,ne,S){return ne||console.error("THREE.ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ne,S)}const Z=E.length,Q=G.length;function N(Y,ne,S){let j,W,J;const H=Y.x-ne.x,F=Y.y-ne.y,ue=S.x-Y.x,I=S.y-Y.y,T=H*H+F*F,ie=H*I-F*ue;if(Math.abs(ie)>Number.EPSILON){const ce=Math.sqrt(T),de=Math.sqrt(ue*ue+I*I),he=ne.x-F/ce,Ne=ne.y+H/ce,Pe=S.x-I/de,Fe=S.y+ue/de,je=((Pe-he)*I-(Fe-Ne)*ue)/(H*I-F*ue);j=he+H*je-Y.x,W=Ne+F*je-Y.y;const Ae=j*j+W*W;if(Ae<=2)return new be(j,W);J=Math.sqrt(Ae/2)}else{let ce=!1;H>Number.EPSILON?ue>Number.EPSILON&&(ce=!0):H<-Number.EPSILON?ue<-Number.EPSILON&&(ce=!0):Math.sign(F)===Math.sign(I)&&(ce=!0),ce?(j=-F,W=H,J=Math.sqrt(T)):(j=H,W=F,J=Math.sqrt(T/2))}return new be(j/J,W/J)}const oe=[];for(let Y=0,ne=q.length,S=ne-1,j=Y+1;Y<ne;Y++,S++,j++)S===ne&&(S=0),j===ne&&(j=0),oe[Y]=N(q[Y],q[S],q[j]);const xe=[];let ee,ge=oe.concat();for(let Y=0,ne=k.length;Y<ne;Y++){const S=k[Y];ee=[];for(let j=0,W=S.length,J=W-1,H=j+1;j<W;j++,J++,H++)J===W&&(J=0),H===W&&(H=0),ee[j]=N(S[j],S[J],S[H]);xe.push(ee),ge=ge.concat(ee)}for(let Y=0;Y<g;Y++){const ne=Y/g,S=m*Math.cos(ne*Math.PI/2),j=x*Math.sin(ne*Math.PI/2)+v;for(let W=0,J=q.length;W<J;W++){const H=X(q[W],oe[W],j);P(H.x,H.y,-S)}for(let W=0,J=k.length;W<J;W++){const H=k[W];ee=xe[W];for(let F=0,ue=H.length;F<ue;F++){const I=X(H[F],ee[F],j);P(I.x,I.y,-S)}}}const Ee=x+v;for(let Y=0;Y<Z;Y++){const ne=f?X(E[Y],ge[Y],Ee):E[Y];y?(C.copy(L.normals[0]).multiplyScalar(ne.x),A.copy(L.binormals[0]).multiplyScalar(ne.y),R.copy(_[0]).add(C).add(A),P(R.x,R.y,R.z)):P(ne.x,ne.y,0)}for(let Y=1;Y<=u;Y++)for(let ne=0;ne<Z;ne++){const S=f?X(E[ne],ge[ne],Ee):E[ne];y?(C.copy(L.normals[Y]).multiplyScalar(S.x),A.copy(L.binormals[Y]).multiplyScalar(S.y),R.copy(_[Y]).add(C).add(A),P(R.x,R.y,R.z)):P(S.x,S.y,h/u*Y)}for(let Y=g-1;Y>=0;Y--){const ne=Y/g,S=m*Math.cos(ne*Math.PI/2),j=x*Math.sin(ne*Math.PI/2)+v;for(let W=0,J=q.length;W<J;W++){const H=X(q[W],oe[W],j);P(H.x,H.y,h+S)}for(let W=0,J=k.length;W<J;W++){const H=k[W];ee=xe[W];for(let F=0,ue=H.length;F<ue;F++){const I=X(H[F],ee[F],j);y?P(I.x,I.y+_[u-1].y,_[u-1].x+S):P(I.x,I.y,h+S)}}}z(),B();function z(){const Y=r.length/3;if(f){let ne=0,S=Z*ne;for(let j=0;j<Q;j++){const W=G[j];se(W[2]+S,W[1]+S,W[0]+S)}ne=u+g*2,S=Z*ne;for(let j=0;j<Q;j++){const W=G[j];se(W[0]+S,W[1]+S,W[2]+S)}}else{for(let ne=0;ne<Q;ne++){const S=G[ne];se(S[2],S[1],S[0])}for(let ne=0;ne<Q;ne++){const S=G[ne];se(S[0]+Z*u,S[1]+Z*u,S[2]+Z*u)}}i.addGroup(Y,r.length/3-Y,0)}function B(){const Y=r.length/3;let ne=0;D(q,ne),ne+=q.length;for(let S=0,j=k.length;S<j;S++){const W=k[S];D(W,ne),ne+=W.length}i.addGroup(Y,r.length/3-Y,1)}function D(Y,ne){let S=Y.length;for(;--S>=0;){const j=S;let W=S-1;W<0&&(W=Y.length-1);for(let J=0,H=u+g*2;J<H;J++){const F=Z*J,ue=Z*(J+1),I=ne+j+F,T=ne+W+F,ie=ne+W+ue,ce=ne+j+ue;ve(I,T,ie,ce)}}}function P(Y,ne,S){l.push(Y),l.push(ne),l.push(S)}function se(Y,ne,S){V(Y),V(ne),V(S);const j=r.length/3,W=M.generateTopUV(i,r,j-3,j-2,j-1);te(W[0]),te(W[1]),te(W[2])}function ve(Y,ne,S,j){V(Y),V(ne),V(j),V(ne),V(S),V(j);const W=r.length/3,J=M.generateSideWallUV(i,r,W-6,W-3,W-2,W-1);te(J[0]),te(J[1]),te(J[3]),te(J[1]),te(J[2]),te(J[3])}function V(Y){r.push(l[Y*3+0]),r.push(l[Y*3+1]),r.push(l[Y*3+2])}function te(Y){s.push(Y.x),s.push(Y.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Fg(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new js[r.type]().fromJSON(r)),new hr(i,e.options)}}const Ig={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new be(s,a),new be(o,l),new be(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],f=e[r*3],m=e[r*3+1],x=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-h),new be(f,1-x),new be(v,1-p)]:[new be(o,1-l),new be(u,1-h),new be(m,1-x),new be(g,1-p)]}};function Fg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ta extends Gt{constructor(e=new Au(new re(-1,-1,0),new re(-1,1,0),new re(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new re,l=new re,c=new be;let u=new re;const h=[],f=[],m=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(f,3)),this.setAttribute("uv",new ft(m,2));function v(){for(let _=0;_<t;_++)g(_);g(s===!1?t:0),M(),p()}function g(_){u=e.getPointAt(_/t,u);const y=a.normals[_],L=a.binormals[_];for(let A=0;A<=r;A++){const C=A/r*Math.PI*2,R=Math.sin(C),b=-Math.cos(C);l.x=b*y.x+R*L.x,l.y=b*y.y+R*L.y,l.z=b*y.z+R*L.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function p(){for(let _=1;_<=t;_++)for(let y=1;y<=r;y++){const L=(r+1)*(_-1)+(y-1),A=(r+1)*_+(y-1),C=(r+1)*_+y,R=(r+1)*(_-1)+y;x.push(L,A,R),x.push(A,C,R)}}function M(){for(let _=0;_<=t;_++)for(let y=0;y<=r;y++)c.x=_/t,c.y=y/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new ta(new js[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}const Xc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Dg{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){const m=c[h],x=c[h+1];if(m.global&&(m.lastIndex=0),m.test(u))return x}return null}}}const Ug=new Dg;class El{constructor(e){this.manager=e!==void 0?e:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}El.DEFAULT_MATERIAL_NAME="__DEFAULT";const Mn={};class kg extends Error{constructor(e,t){super(e),this.response=t}}class Og extends El{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Xc.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Mn[e]!==void 0){Mn[e].push({onLoad:t,onProgress:i,onError:r});return}Mn[e]=[],Mn[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=Mn[e],h=c.body.getReader(),f=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),m=f?parseInt(f):0,x=m!==0;let v=0;const g=new ReadableStream({start(p){M();function M(){h.read().then(({done:_,value:y})=>{if(_)p.close();else{v+=y.byteLength;const L=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:m});for(let A=0,C=u.length;A<C;A++){const R=u[A];R.onProgress&&R.onProgress(L)}p.enqueue(y),M()}},_=>{p.error(_)})}}});return new Response(g)}else throw new kg(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),f=h&&h[1]?h[1].toLowerCase():void 0,m=new TextDecoder(f);return c.arrayBuffer().then(x=>m.decode(x))}}}).then(c=>{Xc.add(e,c);const u=Mn[e];delete Mn[e];for(let h=0,f=u.length;h<f;h++){const m=u[h];m.onLoad&&m.onLoad(c)}}).catch(c=>{const u=Mn[e];if(u===void 0)throw this.manager.itemError(e),c;delete Mn[e];for(let h=0,f=u.length;h<f;h++){const m=u[h];m.onError&&m.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}const Yc=new be;class Nu{constructor(e=new be(1/0,1/0),t=new be(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Yc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Yc).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}class ii{constructor(){this.type="ShapePath",this.color=new st,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new gi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,s,a){return this.currentPath.bezierCurveTo(e,t,i,r,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(p){const M=[];for(let _=0,y=p.length;_<y;_++){const L=p[_],A=new pn;A.curves=L.curves,M.push(A)}return M}function i(p,M){const _=M.length;let y=!1;for(let L=_-1,A=0;A<_;L=A++){let C=M[L],R=M[A],b=R.x-C.x,E=R.y-C.y;if(Math.abs(E)>Number.EPSILON){if(E<0&&(C=M[A],b=-b,R=M[L],E=-E),p.y<C.y||p.y>R.y)continue;if(p.y===C.y){if(p.x===C.x)return!0}else{const k=E*(p.x-C.x)-b*(p.y-C.y);if(k===0)return!0;if(k<0)continue;y=!y}}else{if(p.y!==C.y)continue;if(R.x<=p.x&&p.x<=C.x||C.x<=p.x&&p.x<=R.x)return!0}}return y}const r=xi.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,o,l;const c=[];if(s.length===1)return o=s[0],l=new pn,l.curves=o.curves,c.push(l),c;let u=!r(s[0].getPoints());u=e?!u:u;const h=[],f=[];let m=[],x=0,v;f[x]=void 0,m[x]=[];for(let p=0,M=s.length;p<M;p++)o=s[p],v=o.getPoints(),a=r(v),a=e?!a:a,a?(!u&&f[x]&&x++,f[x]={s:new pn,p:v},f[x].s.curves=o.curves,u&&x++,m[x]=[]):m[x].push({h:o,p:v[0]});if(!f[0])return t(s);if(f.length>1){let p=!1,M=0;for(let _=0,y=f.length;_<y;_++)h[_]=[];for(let _=0,y=f.length;_<y;_++){const L=m[_];for(let A=0;A<L.length;A++){const C=L[A];let R=!0;for(let b=0;b<f.length;b++)i(C.p,f[b].p)&&(_!==b&&M++,R?(R=!1,h[b].push(C)):p=!0);R&&h[_].push(C)}}M>0&&p===!1&&(m=h)}let g;for(let p=0,M=f.length;p<M;p++){l=f[p].s,c.push(l),g=m[p];for(let _=0,y=g.length;_<y;_++)l.holes.push(g[_].h)}return c}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:fl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=fl);const Bg=Bt;class Hr extends El{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,i,r){const s=this,a=new Og(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e){const t=this;function i(z,B){if(z.nodeType!==1)return;const D=y(z);let P=!1,se=null;switch(z.nodeName){case"svg":B=x(z,B);break;case"style":s(z);break;case"g":B=x(z,B);break;case"path":B=x(z,B),z.hasAttribute("d")&&(se=r(z));break;case"rect":B=x(z,B),se=l(z);break;case"polygon":B=x(z,B),se=c(z);break;case"polyline":B=x(z,B),se=u(z);break;case"circle":B=x(z,B),se=h(z);break;case"ellipse":B=x(z,B),se=f(z);break;case"line":B=x(z,B),se=m(z);break;case"defs":P=!0;break;case"use":B=x(z,B);const te=(z.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),Y=z.viewportElement.getElementById(te);Y?i(Y,B):console.warn("SVGLoader: 'use node' references non-existent node id: "+te);break}se&&(B.fill!==void 0&&B.fill!=="none"&&se.color.setStyle(B.fill,Bg),A(se,ee),O.push(se),se.userData={node:z,style:B});const ve=z.childNodes;for(let V=0;V<ve.length;V++){const te=ve[V];P&&te.nodeName!=="style"&&te.nodeName!=="defs"||i(te,B)}D&&(q.pop(),q.length>0?ee.copy(q[q.length-1]):ee.identity())}function r(z){const B=new ii,D=new be,P=new be,se=new be;let ve=!0,V=!1;const te=z.getAttribute("d");if(te===""||te==="none")return null;const Y=te.match(/[a-df-z][^a-df-z]*/ig);for(let ne=0,S=Y.length;ne<S;ne++){const j=Y[ne],W=j.charAt(0),J=j.slice(1).trim();ve===!0&&(V=!0,ve=!1);let H;switch(W){case"M":H=g(J);for(let F=0,ue=H.length;F<ue;F+=2)D.x=H[F+0],D.y=H[F+1],P.x=D.x,P.y=D.y,F===0?B.moveTo(D.x,D.y):B.lineTo(D.x,D.y),F===0&&se.copy(D);break;case"H":H=g(J);for(let F=0,ue=H.length;F<ue;F++)D.x=H[F],P.x=D.x,P.y=D.y,B.lineTo(D.x,D.y),F===0&&V===!0&&se.copy(D);break;case"V":H=g(J);for(let F=0,ue=H.length;F<ue;F++)D.y=H[F],P.x=D.x,P.y=D.y,B.lineTo(D.x,D.y),F===0&&V===!0&&se.copy(D);break;case"L":H=g(J);for(let F=0,ue=H.length;F<ue;F+=2)D.x=H[F+0],D.y=H[F+1],P.x=D.x,P.y=D.y,B.lineTo(D.x,D.y),F===0&&V===!0&&se.copy(D);break;case"C":H=g(J);for(let F=0,ue=H.length;F<ue;F+=6)B.bezierCurveTo(H[F+0],H[F+1],H[F+2],H[F+3],H[F+4],H[F+5]),P.x=H[F+2],P.y=H[F+3],D.x=H[F+4],D.y=H[F+5],F===0&&V===!0&&se.copy(D);break;case"S":H=g(J);for(let F=0,ue=H.length;F<ue;F+=4)B.bezierCurveTo(v(D.x,P.x),v(D.y,P.y),H[F+0],H[F+1],H[F+2],H[F+3]),P.x=H[F+0],P.y=H[F+1],D.x=H[F+2],D.y=H[F+3],F===0&&V===!0&&se.copy(D);break;case"Q":H=g(J);for(let F=0,ue=H.length;F<ue;F+=4)B.quadraticCurveTo(H[F+0],H[F+1],H[F+2],H[F+3]),P.x=H[F+0],P.y=H[F+1],D.x=H[F+2],D.y=H[F+3],F===0&&V===!0&&se.copy(D);break;case"T":H=g(J);for(let F=0,ue=H.length;F<ue;F+=2){const I=v(D.x,P.x),T=v(D.y,P.y);B.quadraticCurveTo(I,T,H[F+0],H[F+1]),P.x=I,P.y=T,D.x=H[F+0],D.y=H[F+1],F===0&&V===!0&&se.copy(D)}break;case"A":H=g(J,[3,4],7);for(let F=0,ue=H.length;F<ue;F+=7){if(H[F+5]==D.x&&H[F+6]==D.y)continue;const I=D.clone();D.x=H[F+5],D.y=H[F+6],P.x=D.x,P.y=D.y,a(B,H[F],H[F+1],H[F+2],H[F+3],H[F+4],I,D),F===0&&V===!0&&se.copy(D)}break;case"m":H=g(J);for(let F=0,ue=H.length;F<ue;F+=2)D.x+=H[F+0],D.y+=H[F+1],P.x=D.x,P.y=D.y,F===0?B.moveTo(D.x,D.y):B.lineTo(D.x,D.y),F===0&&se.copy(D);break;case"h":H=g(J);for(let F=0,ue=H.length;F<ue;F++)D.x+=H[F],P.x=D.x,P.y=D.y,B.lineTo(D.x,D.y),F===0&&V===!0&&se.copy(D);break;case"v":H=g(J);for(let F=0,ue=H.length;F<ue;F++)D.y+=H[F],P.x=D.x,P.y=D.y,B.lineTo(D.x,D.y),F===0&&V===!0&&se.copy(D);break;case"l":H=g(J);for(let F=0,ue=H.length;F<ue;F+=2)D.x+=H[F+0],D.y+=H[F+1],P.x=D.x,P.y=D.y,B.lineTo(D.x,D.y),F===0&&V===!0&&se.copy(D);break;case"c":H=g(J);for(let F=0,ue=H.length;F<ue;F+=6)B.bezierCurveTo(D.x+H[F+0],D.y+H[F+1],D.x+H[F+2],D.y+H[F+3],D.x+H[F+4],D.y+H[F+5]),P.x=D.x+H[F+2],P.y=D.y+H[F+3],D.x+=H[F+4],D.y+=H[F+5],F===0&&V===!0&&se.copy(D);break;case"s":H=g(J);for(let F=0,ue=H.length;F<ue;F+=4)B.bezierCurveTo(v(D.x,P.x),v(D.y,P.y),D.x+H[F+0],D.y+H[F+1],D.x+H[F+2],D.y+H[F+3]),P.x=D.x+H[F+0],P.y=D.y+H[F+1],D.x+=H[F+2],D.y+=H[F+3],F===0&&V===!0&&se.copy(D);break;case"q":H=g(J);for(let F=0,ue=H.length;F<ue;F+=4)B.quadraticCurveTo(D.x+H[F+0],D.y+H[F+1],D.x+H[F+2],D.y+H[F+3]),P.x=D.x+H[F+0],P.y=D.y+H[F+1],D.x+=H[F+2],D.y+=H[F+3],F===0&&V===!0&&se.copy(D);break;case"t":H=g(J);for(let F=0,ue=H.length;F<ue;F+=2){const I=v(D.x,P.x),T=v(D.y,P.y);B.quadraticCurveTo(I,T,D.x+H[F+0],D.y+H[F+1]),P.x=I,P.y=T,D.x=D.x+H[F+0],D.y=D.y+H[F+1],F===0&&V===!0&&se.copy(D)}break;case"a":H=g(J,[3,4],7);for(let F=0,ue=H.length;F<ue;F+=7){if(H[F+5]==0&&H[F+6]==0)continue;const I=D.clone();D.x+=H[F+5],D.y+=H[F+6],P.x=D.x,P.y=D.y,a(B,H[F],H[F+1],H[F+2],H[F+3],H[F+4],I,D),F===0&&V===!0&&se.copy(D)}break;case"Z":case"z":B.currentPath.autoClose=!0,B.currentPath.curves.length>0&&(D.copy(se),B.currentPath.currentPoint.copy(D),ve=!0);break;default:console.warn(j)}V=!1}return B}function s(z){if(!(!z.sheet||!z.sheet.cssRules||!z.sheet.cssRules.length))for(let B=0;B<z.sheet.cssRules.length;B++){const D=z.sheet.cssRules[B];if(D.type!==1)continue;const P=D.selectorText.split(/,/gm).filter(Boolean).map(se=>se.trim());for(let se=0;se<P.length;se++){const ve=Object.fromEntries(Object.entries(D.style).filter(([,V])=>V!==""));G[P[se]]=Object.assign(G[P[se]]||{},ve)}}}function a(z,B,D,P,se,ve,V,te){if(B==0||D==0){z.lineTo(te.x,te.y);return}P=P*Math.PI/180,B=Math.abs(B),D=Math.abs(D);const Y=(V.x-te.x)/2,ne=(V.y-te.y)/2,S=Math.cos(P)*Y+Math.sin(P)*ne,j=-Math.sin(P)*Y+Math.cos(P)*ne;let W=B*B,J=D*D;const H=S*S,F=j*j,ue=H/W+F/J;if(ue>1){const je=Math.sqrt(ue);B=je*B,D=je*D,W=B*B,J=D*D}const I=W*F+J*H,T=(W*J-I)/I;let ie=Math.sqrt(Math.max(0,T));se===ve&&(ie=-ie);const ce=ie*B*j/D,de=-ie*D*S/B,he=Math.cos(P)*ce-Math.sin(P)*de+(V.x+te.x)/2,Ne=Math.sin(P)*ce+Math.cos(P)*de+(V.y+te.y)/2,Pe=o(1,0,(S-ce)/B,(j-de)/D),Fe=o((S-ce)/B,(j-de)/D,(-S-ce)/B,(-j-de)/D)%(Math.PI*2);z.currentPath.absellipse(he,Ne,B,D,Pe,Pe+Fe,ve===0,P)}function o(z,B,D,P){const se=z*D+B*P,ve=Math.sqrt(z*z+B*B)*Math.sqrt(D*D+P*P);let V=Math.acos(Math.max(-1,Math.min(1,se/ve)));return z*P-B*D<0&&(V=-V),V}function l(z){const B=_(z.getAttribute("x")||0),D=_(z.getAttribute("y")||0),P=_(z.getAttribute("rx")||z.getAttribute("ry")||0),se=_(z.getAttribute("ry")||z.getAttribute("rx")||0),ve=_(z.getAttribute("width")),V=_(z.getAttribute("height")),te=1-.551915024494,Y=new ii;return Y.moveTo(B+P,D),Y.lineTo(B+ve-P,D),(P!==0||se!==0)&&Y.bezierCurveTo(B+ve-P*te,D,B+ve,D+se*te,B+ve,D+se),Y.lineTo(B+ve,D+V-se),(P!==0||se!==0)&&Y.bezierCurveTo(B+ve,D+V-se*te,B+ve-P*te,D+V,B+ve-P,D+V),Y.lineTo(B+P,D+V),(P!==0||se!==0)&&Y.bezierCurveTo(B+P*te,D+V,B,D+V-se*te,B,D+V-se),Y.lineTo(B,D+se),(P!==0||se!==0)&&Y.bezierCurveTo(B,D+se*te,B+P*te,D,B+P,D),Y}function c(z){function B(ve,V,te){const Y=_(V),ne=_(te);se===0?P.moveTo(Y,ne):P.lineTo(Y,ne),se++}const D=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,P=new ii;let se=0;return z.getAttribute("points").replace(D,B),P.currentPath.autoClose=!0,P}function u(z){function B(ve,V,te){const Y=_(V),ne=_(te);se===0?P.moveTo(Y,ne):P.lineTo(Y,ne),se++}const D=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,P=new ii;let se=0;return z.getAttribute("points").replace(D,B),P.currentPath.autoClose=!1,P}function h(z){const B=_(z.getAttribute("cx")||0),D=_(z.getAttribute("cy")||0),P=_(z.getAttribute("r")||0),se=new gi;se.absarc(B,D,P,0,Math.PI*2);const ve=new ii;return ve.subPaths.push(se),ve}function f(z){const B=_(z.getAttribute("cx")||0),D=_(z.getAttribute("cy")||0),P=_(z.getAttribute("rx")||0),se=_(z.getAttribute("ry")||0),ve=new gi;ve.absellipse(B,D,P,se,0,Math.PI*2);const V=new ii;return V.subPaths.push(ve),V}function m(z){const B=_(z.getAttribute("x1")||0),D=_(z.getAttribute("y1")||0),P=_(z.getAttribute("x2")||0),se=_(z.getAttribute("y2")||0),ve=new ii;return ve.moveTo(B,D),ve.lineTo(P,se),ve.currentPath.autoClose=!1,ve}function x(z,B){B=Object.assign({},B);let D={};if(z.hasAttribute("class")){const V=z.getAttribute("class").split(/\s/).filter(Boolean).map(te=>te.trim());for(let te=0;te<V.length;te++)D=Object.assign(D,G["."+V[te]])}z.hasAttribute("id")&&(D=Object.assign(D,G["#"+z.getAttribute("id")]));function P(V,te,Y){Y===void 0&&(Y=function(S){return S.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),S}),z.hasAttribute(V)&&(B[te]=Y(z.getAttribute(V))),D[V]&&(B[te]=Y(D[V])),z.style&&z.style[V]!==""&&(B[te]=Y(z.style[V]))}function se(V){return Math.max(0,Math.min(1,_(V)))}function ve(V){return Math.max(0,_(V))}return P("fill","fill"),P("fill-opacity","fillOpacity",se),P("fill-rule","fillRule"),P("opacity","opacity",se),P("stroke","stroke"),P("stroke-opacity","strokeOpacity",se),P("stroke-width","strokeWidth",ve),P("stroke-linejoin","strokeLineJoin"),P("stroke-linecap","strokeLineCap"),P("stroke-miterlimit","strokeMiterLimit",ve),P("visibility","visibility"),B}function v(z,B){return z-(B-z)}function g(z,B,D){if(typeof z!="string")throw new TypeError("Invalid input: "+typeof z);const P={WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},se=0,ve=1,V=2,te=3;let Y=se,ne=!0,S="",j="";const W=[];function J(I,T,ie){const ce=new SyntaxError('Unexpected character "'+I+'" at index '+T+".");throw ce.partial=ie,ce}function H(){S!==""&&(j===""?W.push(Number(S)):W.push(Number(S)*Math.pow(10,Number(j)))),S="",j=""}let F;const ue=z.length;for(let I=0;I<ue;I++){if(F=z[I],Array.isArray(B)&&B.includes(W.length%D)&&P.FLAGS.test(F)){Y=ve,S=F,H();continue}if(Y===se){if(P.WHITESPACE.test(F))continue;if(P.DIGIT.test(F)||P.SIGN.test(F)){Y=ve,S=F;continue}if(P.POINT.test(F)){Y=V,S=F;continue}P.COMMA.test(F)&&(ne&&J(F,I,W),ne=!0)}if(Y===ve){if(P.DIGIT.test(F)){S+=F;continue}if(P.POINT.test(F)){S+=F,Y=V;continue}if(P.EXP.test(F)){Y=te;continue}P.SIGN.test(F)&&S.length===1&&P.SIGN.test(S[0])&&J(F,I,W)}if(Y===V){if(P.DIGIT.test(F)){S+=F;continue}if(P.EXP.test(F)){Y=te;continue}P.POINT.test(F)&&S[S.length-1]==="."&&J(F,I,W)}if(Y===te){if(P.DIGIT.test(F)){j+=F;continue}if(P.SIGN.test(F)){if(j===""){j+=F;continue}j.length===1&&P.SIGN.test(j)&&J(F,I,W)}}P.WHITESPACE.test(F)?(H(),Y=se,ne=!1):P.COMMA.test(F)?(H(),Y=se,ne=!0):P.SIGN.test(F)?(H(),Y=ve,S=F):P.POINT.test(F)?(H(),Y=V,S=F):J(F,I,W)}return H(),W}const p=["mm","cm","in","pt","pc","px"],M={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function _(z){let B="px";if(typeof z=="string"||z instanceof String)for(let P=0,se=p.length;P<se;P++){const ve=p[P];if(z.endsWith(ve)){B=ve,z=z.substring(0,z.length-ve.length);break}}let D;return B==="px"&&t.defaultUnit!=="px"?D=M.in[t.defaultUnit]/t.defaultDPI:(D=M[B][t.defaultUnit],D<0&&(D=M[B].in*t.defaultDPI)),D*parseFloat(z)}function y(z){if(!(z.hasAttribute("transform")||z.nodeName==="use"&&(z.hasAttribute("x")||z.hasAttribute("y"))))return null;const B=L(z);return q.length>0&&B.premultiply(q[q.length-1]),ee.copy(B),q.push(B),B}function L(z){const B=new Ze,D=X;if(z.nodeName==="use"&&(z.hasAttribute("x")||z.hasAttribute("y"))){const P=_(z.getAttribute("x")),se=_(z.getAttribute("y"));B.translate(P,se)}if(z.hasAttribute("transform")){const P=z.getAttribute("transform").split(")");for(let se=P.length-1;se>=0;se--){const ve=P[se].trim();if(ve==="")continue;const V=ve.indexOf("("),te=ve.length;if(V>0&&V<te){const Y=ve.slice(0,V),ne=g(ve.slice(V+1));switch(D.identity(),Y){case"translate":if(ne.length>=1){const S=ne[0];let j=0;ne.length>=2&&(j=ne[1]),D.translate(S,j)}break;case"rotate":if(ne.length>=1){let S=0,j=0,W=0;S=ne[0]*Math.PI/180,ne.length>=3&&(j=ne[1],W=ne[2]),Z.makeTranslation(-j,-W),Q.makeRotation(S),N.multiplyMatrices(Q,Z),Z.makeTranslation(j,W),D.multiplyMatrices(Z,N)}break;case"scale":if(ne.length>=1){const S=ne[0];let j=S;ne.length>=2&&(j=ne[1]),D.scale(S,j)}break;case"skewX":ne.length===1&&D.set(1,Math.tan(ne[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":ne.length===1&&D.set(1,0,0,Math.tan(ne[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":ne.length===6&&D.set(ne[0],ne[2],ne[4],ne[1],ne[3],ne[5],0,0,1);break}}B.premultiply(D)}}return B}function A(z,B){function D(V){xe.set(V.x,V.y,1).applyMatrix3(B),V.set(xe.x,xe.y)}function P(V){const te=V.xRadius,Y=V.yRadius,ne=Math.cos(V.aRotation),S=Math.sin(V.aRotation),j=new re(te*ne,te*S,0),W=new re(-Y*S,Y*ne,0),J=j.applyMatrix3(B),H=W.applyMatrix3(B),F=X.set(J.x,H.x,0,J.y,H.y,0,0,0,1),ue=Z.copy(F).invert(),ie=Q.copy(ue).transpose().multiply(ue).elements,ce=k(ie[0],ie[1],ie[4]),de=Math.sqrt(ce.rt1),he=Math.sqrt(ce.rt2);if(V.xRadius=1/de,V.yRadius=1/he,V.aRotation=Math.atan2(ce.sn,ce.cs),!((V.aEndAngle-V.aStartAngle)%(2*Math.PI)<Number.EPSILON)){const Pe=Z.set(de,0,0,0,he,0,0,0,1),Fe=Q.set(ce.cs,ce.sn,0,-ce.sn,ce.cs,0,0,0,1),je=Pe.multiply(Fe).multiply(F),Ae=K=>{const{x:_e,y:Me}=new re(Math.cos(K),Math.sin(K),0).applyMatrix3(je);return Math.atan2(Me,_e)};V.aStartAngle=Ae(V.aStartAngle),V.aEndAngle=Ae(V.aEndAngle),C(B)&&(V.aClockwise=!V.aClockwise)}}function se(V){const te=b(B),Y=E(B);V.xRadius*=te,V.yRadius*=Y;const ne=te>Number.EPSILON?Math.atan2(B.elements[1],B.elements[0]):Math.atan2(-B.elements[3],B.elements[4]);V.aRotation+=ne,C(B)&&(V.aStartAngle*=-1,V.aEndAngle*=-1,V.aClockwise=!V.aClockwise)}const ve=z.subPaths;for(let V=0,te=ve.length;V<te;V++){const ne=ve[V].curves;for(let S=0;S<ne.length;S++){const j=ne[S];j.isLineCurve?(D(j.v1),D(j.v2)):j.isCubicBezierCurve?(D(j.v0),D(j.v1),D(j.v2),D(j.v3)):j.isQuadraticBezierCurve?(D(j.v0),D(j.v1),D(j.v2)):j.isEllipseCurve&&(oe.set(j.aX,j.aY),D(oe),j.aX=oe.x,j.aY=oe.y,R(B)?P(j):se(j))}}}function C(z){const B=z.elements;return B[0]*B[4]-B[1]*B[3]<0}function R(z){const B=z.elements,D=B[0]*B[3]+B[1]*B[4];if(D===0)return!1;const P=b(z),se=E(z);return Math.abs(D/(P*se))>Number.EPSILON}function b(z){const B=z.elements;return Math.sqrt(B[0]*B[0]+B[1]*B[1])}function E(z){const B=z.elements;return Math.sqrt(B[3]*B[3]+B[4]*B[4])}function k(z,B,D){let P,se,ve,V,te;const Y=z+D,ne=z-D,S=Math.sqrt(ne*ne+4*B*B);return Y>0?(P=.5*(Y+S),te=1/P,se=z*te*D-B*te*B):Y<0?se=.5*(Y-S):(P=.5*S,se=-.5*S),ne>0?ve=ne+S:ve=ne-S,Math.abs(ve)>2*Math.abs(B)?(te=-2*B/ve,V=1/Math.sqrt(1+te*te),ve=te*V):Math.abs(B)===0?(ve=1,V=0):(te=-.5*ve/B,ve=1/Math.sqrt(1+te*te),V=te*ve),ne>0&&(te=ve,ve=-V,V=te),{rt1:P,rt2:se,cs:ve,sn:V}}const O=[],G={},q=[],X=new Ze,Z=new Ze,Q=new Ze,N=new Ze,oe=new be,xe=new re,ee=new Ze,ge=new DOMParser().parseFromString(e,"image/svg+xml");return i(ge.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:O,xml:ge.documentElement}}static createShapes(e){const i={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},r={loc:i.ORIGIN,t:0};function s(v,g,p,M){const _=v.x,y=g.x,L=p.x,A=M.x,C=v.y,R=g.y,b=p.y,E=M.y,k=(A-L)*(C-b)-(E-b)*(_-L),O=(y-_)*(C-b)-(R-C)*(_-L),G=(E-b)*(y-_)-(A-L)*(R-C),q=k/G,X=O/G;if(G===0&&k!==0||q<=0||q>=1||X<0||X>1)return null;if(k===0&&G===0){for(let Z=0;Z<2;Z++)if(a(Z===0?p:M,v,g),r.loc==i.ORIGIN){const Q=Z===0?p:M;return{x:Q.x,y:Q.y,t:r.t}}else if(r.loc==i.BETWEEN){const Q=+(_+r.t*(y-_)).toPrecision(10),N=+(C+r.t*(R-C)).toPrecision(10);return{x:Q,y:N,t:r.t}}return null}else{for(let N=0;N<2;N++)if(a(N===0?p:M,v,g),r.loc==i.ORIGIN){const oe=N===0?p:M;return{x:oe.x,y:oe.y,t:r.t}}const Z=+(_+q*(y-_)).toPrecision(10),Q=+(C+q*(R-C)).toPrecision(10);return{x:Z,y:Q,t:q}}}function a(v,g,p){const M=p.x-g.x,_=p.y-g.y,y=v.x-g.x,L=v.y-g.y,A=M*L-y*_;if(v.x===g.x&&v.y===g.y){r.loc=i.ORIGIN,r.t=0;return}if(v.x===p.x&&v.y===p.y){r.loc=i.DESTINATION,r.t=1;return}if(A<-Number.EPSILON){r.loc=i.LEFT;return}if(A>Number.EPSILON){r.loc=i.RIGHT;return}if(M*y<0||_*L<0){r.loc=i.BEHIND;return}if(Math.sqrt(M*M+_*_)<Math.sqrt(y*y+L*L)){r.loc=i.BEYOND;return}let C;M!==0?C=y/M:C=L/_,r.loc=i.BETWEEN,r.t=C}function o(v,g){const p=[],M=[];for(let _=1;_<v.length;_++){const y=v[_-1],L=v[_];for(let A=1;A<g.length;A++){const C=g[A-1],R=g[A],b=s(y,L,C,R);b!==null&&p.find(E=>E.t<=b.t+Number.EPSILON&&E.t>=b.t-Number.EPSILON)===void 0&&(p.push(b),M.push(new be(b.x,b.y)))}}return M}function l(v,g,p){const M=new be;g.getCenter(M);const _=[];return p.forEach(y=>{y.boundingBox.containsPoint(M)&&o(v,y.points).forEach(A=>{_.push({identifier:y.identifier,isCW:y.isCW,point:A})})}),_.sort((y,L)=>y.point.x-L.point.x),_}function c(v,g,p,M,_){(_==null||_==="")&&(_="nonzero");const y=new be;v.boundingBox.getCenter(y);const L=[new be(p,y.y),new be(M,y.y)],A=l(L,v.boundingBox,g);A.sort((O,G)=>O.point.x-G.point.x);const C=[],R=[];A.forEach(O=>{O.identifier===v.identifier?C.push(O):R.push(O)});const b=C[0].point.x,E=[];let k=0;for(;k<R.length&&R[k].point.x<b;)E.length>0&&E[E.length-1]===R[k].identifier?E.pop():E.push(R[k].identifier),k++;if(E.push(v.identifier),_==="evenodd"){const O=E.length%2===0,G=E[E.length-2];return{identifier:v.identifier,isHole:O,for:G}}else if(_==="nonzero"){let O=!0,G=null,q=null;for(let X=0;X<E.length;X++){const Z=E[X];O?(q=g[Z].isCW,O=!1,G=Z):q!==g[Z].isCW&&(q=g[Z].isCW,O=!0)}return{identifier:v.identifier,isHole:O,for:G}}else console.warn('fill-rule: "'+_+'" is currently not implemented.')}let u=999999999,h=-999999999,f=e.subPaths.map(v=>{const g=v.getPoints();let p=-999999999,M=999999999,_=-999999999,y=999999999;for(let L=0;L<g.length;L++){const A=g[L];A.y>p&&(p=A.y),A.y<M&&(M=A.y),A.x>_&&(_=A.x),A.x<y&&(y=A.x)}return h<=_&&(h=_+1),u>=y&&(u=y-1),{curves:v.curves,points:g,isCW:xi.isClockWise(g),identifier:-1,boundingBox:new Nu(new be(y,M),new be(_,p))}});f=f.filter(v=>v.points.length>1);for(let v=0;v<f.length;v++)f[v].identifier=v;const m=f.map(v=>c(v,f,u,h,e.userData?e.userData.style.fillRule:void 0)),x=[];return f.forEach(v=>{if(!m[v.identifier].isHole){const p=new pn;p.curves=v.curves,m.filter(_=>_.isHole&&_.for===v.identifier).forEach(_=>{const y=f[_.identifier],L=new gi;L.curves=y.curves,p.holes.push(L)}),x.push(p)}}),x}static getStrokeStyle(e,t,i,r,s){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",i=i!==void 0?i:"miter",r=r!==void 0?r:"butt",s=s!==void 0?s:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:i,strokeLineCap:r,strokeMiterLimit:s}}static pointsToStroke(e,t,i,r){const s=[],a=[],o=[];if(Hr.pointsToStrokeWithBuffers(e,t,i,r,s,a,o)===0)return null;const l=new Gt;return l.setAttribute("position",new ft(s,3)),l.setAttribute("normal",new ft(a,3)),l.setAttribute("uv",new ft(o,2)),l}static pointsToStrokeWithBuffers(e,t,i,r,s,a,o,l){const c=new be,u=new be,h=new be,f=new be,m=new be,x=new be,v=new be,g=new be,p=new be,M=new be,_=new be,y=new be,L=new be,A=new be,C=new be,R=new be,b=new be;i=i!==void 0?i:12,r=r!==void 0?r:.001,l=l!==void 0?l:0,e=ne(e);const E=e.length;if(E<2)return 0;const k=e[0].equals(e[E-1]);let O,G=e[0],q;const X=t.strokeWidth/2,Z=1/(E-1);let Q=0,N,oe,xe,ee,ge=!1,Ee=0,z=l*3,B=l*2;D(e[0],e[1],c).multiplyScalar(X),g.copy(e[0]).sub(c),p.copy(e[0]).add(c),M.copy(g),_.copy(p);for(let S=1;S<E;S++){O=e[S],S===E-1?k?q=e[1]:q=void 0:q=e[S+1];const j=c;if(D(G,O,j),h.copy(j).multiplyScalar(X),y.copy(O).sub(h),L.copy(O).add(h),N=Q+Z,oe=!1,q!==void 0){D(O,q,u),h.copy(u).multiplyScalar(X),A.copy(O).sub(h),C.copy(O).add(h),xe=!0,h.subVectors(q,G),j.dot(h)<0&&(xe=!1),S===1&&(ge=xe),h.subVectors(q,O),h.normalize();const W=Math.abs(j.dot(h));if(W>Number.EPSILON){const J=X/W;h.multiplyScalar(-J),f.subVectors(O,G),m.copy(f).setLength(J).add(h),R.copy(m).negate();const H=m.length(),F=f.length();f.divideScalar(F),x.subVectors(q,O);const ue=x.length();switch(x.divideScalar(ue),f.dot(R)<F&&x.dot(R)<ue&&(oe=!0),b.copy(m).add(O),R.add(O),ee=!1,oe?xe?(C.copy(R),L.copy(R)):(A.copy(R),y.copy(R)):ve(),t.strokeLineJoin){case"bevel":V(xe,oe,N);break;case"round":te(xe,oe),xe?se(O,y,A,N,0):se(O,C,L,N,1);break;case"miter":case"miter-clip":default:const I=X*t.strokeMiterLimit/H;if(I<1)if(t.strokeLineJoin!=="miter-clip"){V(xe,oe,N);break}else te(xe,oe),xe?(x.subVectors(b,y).multiplyScalar(I).add(y),v.subVectors(b,A).multiplyScalar(I).add(A),P(y,N,0),P(x,N,0),P(O,N,.5),P(O,N,.5),P(x,N,0),P(v,N,0),P(O,N,.5),P(v,N,0),P(A,N,0)):(x.subVectors(b,L).multiplyScalar(I).add(L),v.subVectors(b,C).multiplyScalar(I).add(C),P(L,N,1),P(x,N,1),P(O,N,.5),P(O,N,.5),P(x,N,1),P(v,N,1),P(O,N,.5),P(v,N,1),P(C,N,1));else oe?(xe?(P(p,Q,1),P(g,Q,0),P(b,N,0),P(p,Q,1),P(b,N,0),P(R,N,1)):(P(p,Q,1),P(g,Q,0),P(b,N,1),P(g,Q,0),P(R,N,0),P(b,N,1)),xe?A.copy(b):C.copy(b)):xe?(P(y,N,0),P(b,N,0),P(O,N,.5),P(O,N,.5),P(b,N,0),P(A,N,0)):(P(L,N,1),P(b,N,1),P(O,N,.5),P(O,N,.5),P(b,N,1),P(C,N,1)),ee=!0;break}}else ve()}else ve();!k&&S===E-1&&Y(e[0],M,_,xe,!0,Q),Q=N,G=O,g.copy(A),p.copy(C)}if(!k)Y(O,y,L,xe,!1,N);else if(oe&&s){let S=b,j=R;ge!==xe&&(S=R,j=b),xe?(ee||ge)&&(j.toArray(s,0),j.toArray(s,9),ee&&S.toArray(s,3)):(ee||!ge)&&(j.toArray(s,3),j.toArray(s,9),ee&&S.toArray(s,0))}return Ee;function D(S,j,W){return W.subVectors(j,S),W.set(-W.y,W.x).normalize()}function P(S,j,W){s&&(s[z]=S.x,s[z+1]=S.y,s[z+2]=0,a&&(a[z]=0,a[z+1]=0,a[z+2]=1),z+=3,o&&(o[B]=j,o[B+1]=W,B+=2)),Ee+=3}function se(S,j,W,J,H){c.copy(j).sub(S).normalize(),u.copy(W).sub(S).normalize();let F=Math.PI;const ue=c.dot(u);Math.abs(ue)<1&&(F=Math.abs(Math.acos(ue))),F/=i,h.copy(j);for(let I=0,T=i-1;I<T;I++)f.copy(h).rotateAround(S,F),P(h,J,H),P(f,J,H),P(S,J,.5),h.copy(f);P(f,J,H),P(W,J,H),P(S,J,.5)}function ve(){P(p,Q,1),P(g,Q,0),P(y,N,0),P(p,Q,1),P(y,N,0),P(L,N,1)}function V(S,j,W){j?S?(P(p,Q,1),P(g,Q,0),P(y,N,0),P(p,Q,1),P(y,N,0),P(R,N,1),P(y,W,0),P(A,W,0),P(R,W,.5)):(P(p,Q,1),P(g,Q,0),P(L,N,1),P(g,Q,0),P(R,N,0),P(L,N,1),P(L,W,1),P(R,W,0),P(C,W,1)):S?(P(y,W,0),P(A,W,0),P(O,W,.5)):(P(L,W,1),P(C,W,0),P(O,W,.5))}function te(S,j){j&&(S?(P(p,Q,1),P(g,Q,0),P(y,N,0),P(p,Q,1),P(y,N,0),P(R,N,1),P(y,Q,0),P(O,N,.5),P(R,N,1),P(O,N,.5),P(A,Q,0),P(R,N,1)):(P(p,Q,1),P(g,Q,0),P(L,N,1),P(g,Q,0),P(R,N,0),P(L,N,1),P(L,Q,1),P(R,N,0),P(O,N,.5),P(O,N,.5),P(R,N,0),P(C,Q,1)))}function Y(S,j,W,J,H,F){switch(t.strokeLineCap){case"round":H?se(S,W,j,F,.5):se(S,j,W,F,.5);break;case"square":if(H)c.subVectors(j,S),u.set(c.y,-c.x),h.addVectors(c,u).add(S),f.subVectors(u,c).add(S),J?(h.toArray(s,3),f.toArray(s,0),f.toArray(s,9)):(h.toArray(s,3),o[7]===1?f.toArray(s,9):h.toArray(s,9),f.toArray(s,0));else{c.subVectors(W,S),u.set(c.y,-c.x),h.addVectors(c,u).add(S),f.subVectors(u,c).add(S);const ue=s.length;J?(h.toArray(s,ue-3),f.toArray(s,ue-6),f.toArray(s,ue-12)):(f.toArray(s,ue-6),h.toArray(s,ue-3),f.toArray(s,ue-12))}break}}function ne(S){let j=!1;for(let J=1,H=S.length-1;J<H;J++)if(S[J].distanceTo(S[J+1])<r){j=!0;break}if(!j)return S;const W=[];W.push(S[0]);for(let J=1,H=S.length-1;J<H;J++)S[J].distanceTo(S[J+1])>=r&&W.push(S[J]);return W.push(S[S.length-1]),W}}}const Hg=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="489.038" height="489.038" viewBox="0 0 489.038 489.038" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,zg=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="326.109" height="95.1168" viewBox="0 0 326.109 95.1168" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Vg=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="64.0332" height="57.2929" viewBox="0 0 64.0332 57.2929" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Gg=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="184.432" height="150.544" viewBox="0 0 184.432 150.544" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,$c=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="537.985" height="527.789" viewBox="0 0 537.985 527.789" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Kc=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="261" height="330" viewBox="0 0 261 330" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,jg=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="122.33" height="52.5803" viewBox="0 0 122.33 52.5803" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Mr=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="621" height="621" viewBox="0 0 621 621" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Jc=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="524.4" height="524.7" viewBox="0 0 524.4 524.7" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Wg=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="66.1775" height="66" viewBox="0 0 66.1775 66" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Xa=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="335.427" height="309.353" viewBox="0 0 335.427 309.353" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,ri=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="621" height="621" viewBox="0 0 621 621" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Zg=new Hr,Ya=new Map;function Iu(n,e,t=0,i=0){return Ya.has(n)||Ya.set(n,Zg.parse(n.replace(/url\(#[^)]+\)/g,"#fff")).paths),Ya.get(n)[e].subPaths.map(r=>r.getPoints(18).map(s=>new be(s.x+t,s.y+i)))}function Al(n,e=310.5){return n.map(t=>new be((t.x-e)/6.21,(e-t.y)/6.21))}function ut(n,e,t,i){return Al(Iu(n,e,t,i)[0])}function Sr(n,e,t,i){return Iu(n,e,t,i).map(r=>Al(r))}function Qc(n){const e=new pn,t=113.8,i=20.48;return e.moveTo(-t+i,-t),e.lineTo(t-i,-t),e.quadraticCurveTo(t,-t,t,-t+i),e.lineTo(t,t-i),e.quadraticCurveTo(t,t,t-i,t),e.lineTo(-t+i,t),e.quadraticCurveTo(-t,t,-t,t-i),e.lineTo(-t,-t+i),e.quadraticCurveTo(-t,-t,-t+i,-t),Al(e.getPoints(10).map(r=>new be(310.1+.866025*(r.x+r.y),n+.5*(r.x-r.y))))}const Ss=[{name:"合约带单狂人",colors:[16758679,16760283,15286129],outline:ut(Hg,0,66,66),line:ut(zg,0,147.45,409.18),plates:[Qc(317.8),Qc(249.8)],marks:Sr(Gg,0,211,173.9),foot:[0,1,2].map(n=>ut(Vg,n,278,460))},{name:"直播流量风暴",colors:[12044799,7986943,4268539],outline:ut($c,0,41.3,54),line:ut($c,1,41.3,54),plates:[ut(Kc,0,180,124)],marks:[ut(Kc,3,180,124)],foot:Sr(jg,0,248,480.8),holes:!0},{name:"现货收益之王",colors:[16762732,16771550,16755505],outline:ut(Mr,0),line:ut(Mr,1),plates:[ut(Mr,4)],marks:[6,7,8].map(n=>ut(Mr,n)),foot:Sr(Mr,3),holes:!0},{name:"社区人气爆棚",colors:[16756112,16764129,16334197],outline:ut(Jc,0,49.09,55),line:ut(Jc,1,49.09,55),plates:[ut(Xa,0,140,140)],marks:Sr(Xa,3,140,140),details:[ut(Xa,2,140,140)],foot:[0,1,2,3].map(n=>ut(Wg,n,277,469))},{name:"策略交易达人",colors:[12696319,9688831,5649151],outline:ut(ri,0),line:ut(ri,1),plates:[ut(ri,4)],marks:[ut(ri,5)],details:[ut(ri,7),ut(ri,8)],foot:Sr(ri,2)}],qg=`uniform float daylight,seated;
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
`,Xg=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function Yg(){const n=document.createElement("canvas"),e={value:1},t={value:1},i=new Sl({canvas:n,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),r=new Ht(24,1,1,700);r.position.z=325;const s=new Gs,a=new Zn;s.add(a);const o=O=>new re(O>>16,O>>8&255,O&255).multiplyScalar(1/255);function l(O,[G,q,X],Z=null){return new Vt({uniforms:{daylight:e,seated:t,kind:{value:O},gold:{value:o(G)},hi:{value:o(q)},lo:{value:o(X)},shade:{value:Z}},vertexShader:"varying vec3 P,N,V;void main(){P=position;N=normalMatrix*normal;vec4 c=modelViewMatrix*vec4(position,1.);V=-c.xyz;gl_Position=projectionMatrix*c;}",fragmentShader:qg})}function c(O,G){const q=document.createElement("canvas");q.width=q.height=1024;const X=q.getContext("2d");X.fillStyle="white",X.fillRect(0,0,1024,1024);for(const Z of O){X.beginPath(),Z.forEach(({x:Q,y:N},oe)=>X[oe?"lineTo":"moveTo"](512+10.24*Q,512-10.24*N)),X.closePath(),X.fillStyle="#222",X.shadowColor="rgba(0,0,0,.62)";for(const Q of[1,.29])X.shadowOffsetX=G*4*Q,X.shadowOffsetY=G*10*Q,X.shadowBlur=G*11*Q,X.fill()}return new ag(q)}function u({name:O,colors:G,outline:q,line:X,plates:Z,marks:Q,foot:N,details:oe=[],holes:xe=!1}){const ee=new Zn;ee.name=O;const ge=l(0,G),Ee=l(0,[G[0]===16762732?16773083:G[0]===16756112?16772058:G[0]===16758679?16762535:14804479]),z=[],B=l(1,[0,592406,1382488],c([...Z,...oe,...N.slice(0,1)],2.16));function D(Y,ne,S,j,W=ge,J=1,H=[]){const F=new Nu().setFromPoints(Y).getCenter(new be),ue=new pn(Y.map(T=>T.clone().lerp(F,1-J)));ue.holes=H.map(T=>new gi(T));const I=new hr(ue,{depth:S-ne-j*2,bevelThickness:j,bevelSize:j,bevelSegments:5});I.translate(0,0,ne+j),ee.add(new Tt(I,W))}const P=(Y,ne)=>{let S=0,j=1;for(let W=0;W<16;W++){const J=(S+j)/2,H=Y.clone().lerp(ne,J);let F=!1;q.forEach((ue,I)=>{const T=q[(I+1)%q.length];ue.y>H.y!=T.y>H.y&&H.x<(T.x-ue.x)*(H.y-ue.y)/(T.y-ue.y)+ue.x&&(F=!F)}),F?j=J:S=J}return Y.clone().lerp(ne,j+.009)},se=X.length-1;for(const[Y,ne]of[[0,1],[se,se-1]])X[Y]=P(X[Y].clone().lerp(X[ne],-.35),X[ne]);const ve=new Mu(X.map(Y=>new re(Y.x,Y.y,3.03))),V=new Tt(new ta(ve,72,.37,12,!1),ge);ee.add(V),xe?D(N[0],3,4.08,.09,ge,1,N.slice(1)):N.forEach(Y=>D(Y,3,4.18,.105));for(const Y of oe)D(Y,3,4.42,.17,Ee);Z.forEach((Y,ne)=>{const S=ne===Z.length-1,j=S?6.34:4.73;D(Y,ne?4.68:2.99,j,.34);const W=l(S?3:2,G,c(S?Q:[Z[1]],S?1.44:2.4));z.push(W),D(Y,j-.27,j+.24,.21,W,ne===0&&Z.length===1?.957:.955)});for(const Y of Q)D(Y,6.5,7.94,.17,Ee);const te=ee.clone();return te.rotation.y=Math.PI,a.add(ee,te),{face:ee,base:B,trim:V,back:te,metal:ge,enamels:z}}const h=360;function f(O){return Array.from({length:h},(G,q)=>{const X=2*Math.PI*q/h,Z=new be(Math.cos(X),Math.sin(X));let Q=0;if(O.forEach((N,oe)=>{const xe=O[(oe+1)%O.length],ee=xe.clone().sub(N),ge=Z.cross(ee);if(Math.abs(ge)<1e-9)return;const Ee=N.cross(Z)/ge;Ee>=-1e-6&&Ee<=1.000001&&(Q=Math.max(Q,N.cross(ee)/ge))}),Q<20)throw Error("Missing silhouette at "+q);return Z.multiplyScalar(Q)})}const m=Ss.map(u),x=Ss.map(O=>f(O.outline)),v=l(0,Ss[0].colors),g=[[0,-3],[.971,-3],[.986,-3],[.996,-2.8],[1,-2.35],[1,2.35],[.996,2.8],[.986,3],[.971,3],[0,3]],p=new Gt,M=new nn(new Float32Array(g.length*h*3),3);p.setAttribute("position",M);const _=[];for(let O=0;O<g.length-1;O++){const G=_.length;for(let q=0;q<h;q++){const X=O*h+q,Z=O*h+(q+1)%h;_.push(X,Z,Z+h,X,Z+h,X+h)}p.addGroup(G,_.length-G,O===0?2:O===g.length-2?1:0)}p.setIndex(_);const y=new Tt(p,[v,m[0].base,m[1].base]);y.frustumCulled=!1,a.add(y);const L=Ss.map(O=>O.colors.map(o));let A=-1,C=-1,R=-1;function b(O,G,q,X){if(!(O===A&&q===C&&X===R)){A=O,C=q,R=X,y.material[1]=m[O].base,y.material[2]=m[X].base,m.forEach(({face:Z,trim:Q,back:N},oe)=>{Z.visible=oe===O,N.visible=oe===X,N.children[0].visible=X===O||q>=.5,N.children[0].scale.x=1-.16*Math.sin(q*Math.PI),Q.visible=oe===(q<.5?O:G),Q.scale.x=1-.16*Math.sin(q*Math.PI)});for(let Z=0;Z<h;Z++){const Q=x[O][Z],N=x[G][(h+h/2-Z)%h],oe=(1-q)*Q.x-q*N.x,xe=(1-q)*Q.y+q*N.y;g.forEach(([ee,ge],Ee)=>M.setXYZ(Ee*h+Z,oe*ee,xe*ee,ge))}M.needsUpdate=!0,p.computeVertexNormals()}}function E({index:O,next:G,spin:q,yaw:X,resolution:Z}){const Q=Math.abs(q),N=Xg((Q-.33)/.34);e.value=0,b(O,G,N,Q>0?G:O);const oe=L[O],xe=L[G],ee=v.uniforms.gold.value.copy(oe[0]).lerp(xe[0],N);for(const ge of Q>0?[O,G]:[O]){m[ge].metal.uniforms.gold.value.copy(ee);for(const Ee of m[ge].enamels)Ee.uniforms.hi.value.copy(oe[1]).lerp(xe[1],N),Ee.uniforms.lo.value.copy(oe[2]).lerp(xe[2],N)}return a.rotation.set(.065,Math.PI*q-.12*Math.cos(Math.PI*q)**2-X,-.045,"ZXY"),a.scale.setScalar(1.43),n.width!==Z&&i.setSize(Z,Z,!1),i.render(s,r),n}function k(){const O=new Set([p]);s.traverse(G=>{var q;if(G.isMesh){O.add(G.geometry);for(const X of[G.material].flat())O.add(X),(q=X.uniforms.shade)!=null&&q.value&&O.add(X.uniforms.shade.value)}}),O.forEach(G=>G.dispose()),i.dispose()}return{render:E,dispose:k}}const $g="/mimo_portfolio/assets/medal-0-oAZ_JQk3.png",Kg="/mimo_portfolio/assets/medal-1-BnDlYfV_.png",Jg="/mimo_portfolio/assets/medal-2-bj73t6y2.png",Qg="/mimo_portfolio/assets/medal-3-Cjn8XAqT.png",e4="/mimo_portfolio/assets/medal-4-B6Y3RZFa.png",Ws=[[$g,"合约带单狂人","Futures lead trader"],[Kg,"直播流量风暴","Live sensation"],[Jg,"现货收益之王","Spot trading champion"],[Qg,"社区人气爆棚","Community favourite"],[e4,"策略交易达人","Strategy expert"]],e0=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;function t4({index:n,choose:e,onFace:t,en:i,ready:r}){const s=w.useRef(),a=w.useRef();return w.useEffect(()=>{const o=s.current;let l,c,u,h,f=0,m=0,x=n,v=n,g=!1;const p=()=>!u&&!h&&x===v&&m===0;function M(){const b=(u==null?void 0:u.progress)||0,E=b*b*(3-2*b),k=(u==null?void 0:u.to)??x,O=E*((u==null?void 0:u.direction)||1),G=E<.5?x:k;if(o.dataset.face!==String(G)&&t(G),o.dataset.face=G,o.dataset.rest=p(),l){const q=l.render({index:x,next:k,spin:O,yaw:m,resolution:Math.min(1024,Math.ceil(o.offsetWidth*Math.max(1.35,devicePixelRatio)))});q.parentNode!==o&&o.append(q)}else{o.style.setProperty("--angle",Math.PI*O-m+"rad");for(const[q,X]of Array.from(o.children).entries())X.hidden=q!==G}}function _(b){c=null;const E=Math.max(0,Math.min(48,b-f));if(f=b,e0()&&!h&&(x=v,u=null,m=0),!h&&(m*=Math.exp(-E/88),Math.abs(m)<.002&&(m=0),!u&&v!==x&&Math.abs(m)<.06&&(u={to:v,progress:0,direction:v>x?1:-1}),u)){const k=v===x;u.progress+=(k?-1:1)*E/640,u.progress>=1?(x=u.to,u=null):k&&u.progress<=0&&(u=null)}M(),!h&&!p()&&(c=requestAnimationFrame(_))}function y(){c==null&&(f=performance.now(),_(f))}a.current={select(b){v=b,u&&u.progress<.3&&v!==x&&(u.to=v),e0()&&(cancelAnimationFrame(c),c=null),y()},down(b){!b.isPrimary||b.button!==0||(g=!1,!u&&(h={id:b.pointerId,x:b.clientX,base:m},o.setPointerCapture(b.pointerId)))},move(b){if(b.pointerId!==(h==null?void 0:h.id))return;const E=h.x-b.clientX;Math.abs(E)>5&&(g=!0),g&&(m=h.base+E/o.clientWidth*Math.PI*2,c==null&&(c=requestAnimationFrame(_)))},up(b){b.pointerId===(h==null?void 0:h.id)&&(h=null,m=Math.atan2(Math.sin(m),Math.cos(m)),y())},canTap:()=>!g};const L=new ResizeObserver(M);L.observe(o);let A;const C=()=>{if(o.isConnected)try{l=Yg(),M()}catch{l==null||l.dispose(),l=null,M()}},R=new IntersectionObserver(([b])=>{b.isIntersecting&&(R.disconnect(),window.requestIdleCallback?A=window.requestIdleCallback(C,{timeout:450}):C())},{rootMargin:"520px"});return R.observe(o),()=>{A!=null&&window.cancelIdleCallback(A),R.disconnect(),L.disconnect(),cancelAnimationFrame(c),l==null||l.dispose()}},[]),w.useEffect(()=>a.current.select(n),[n]),d.jsx("button",{ref:s,className:"cw-enamel","aria-label":i?"Drag to rotate the badge or tap for the next one":"拖动旋转徽章，点按换一枚",onPointerDown:o=>a.current.down(o),onPointerMove:o=>a.current.move(o),onPointerCancel:o=>a.current.up(o),onPointerUp:o=>a.current.up(o),onLostPointerCapture:o=>a.current.up(o),onClick:o=>{(!o.detail||a.current.canTap())&&e((n+1)%Ws.length)},children:Ws.map(([o,l],c)=>d.jsx("img",{alt:"",hidden:c!==1,src:r?o:void 0},l))})}const n4=["238 134 159","99 99 255","252 163 70","250 113 160","129 113 255"];function i4({en:n,ready:e=!0}){const[t,i]=w.useState(1),[r,s]=w.useState(1);return d.jsxs("section",{className:"cw-community",children:[d.jsxs("div",{className:"cw-catalog",children:[d.jsx("h2",{children:n?"Community badges":"社区徽章"}),d.jsx("div",{className:"cw-rail",role:"group","aria-label":n?"Select badge":"选择徽章",children:Ws.map(([a,o,l],c)=>d.jsx("button",{className:"cw-choice","aria-label":n?l:o,"aria-pressed":t===c,onClick:()=>i(c),children:d.jsx("img",{alt:"",draggable:"false",src:e?a:void 0})},o))})]}),d.jsxs("div",{className:"cw-plinth",children:[n4.map((a,o)=>d.jsx("span",{className:"cw-studio","aria-hidden":"true",style:{"--tone":a,opacity:t===o?1:0}},a)),d.jsx(t4,{index:t,choose:i,onFace:s,en:n,ready:e}),d.jsx("h3",{"aria-live":"polite",children:d.jsx("span",{children:Ws[r][n?2:1]},r)})]})]})}const r4="/mimo_portfolio/assets/role-0-CtFAPaca.png",s4="/mimo_portfolio/assets/role-1-B5w6n8gZ.png",a4="/mimo_portfolio/assets/role-10-DqGj2fd1.png",o4="/mimo_portfolio/assets/role-11-BhX7B60r.png",l4="/mimo_portfolio/assets/role-12-BjYtUrpr.png",c4="/mimo_portfolio/assets/role-13-BdxjeKp3.png",u4="/mimo_portfolio/assets/role-14-DJwHt_UG.png",d4="/mimo_portfolio/assets/role-15-yUcukYk5.png",h4="/mimo_portfolio/assets/role-16-CuFVLhGi.png",f4="/mimo_portfolio/assets/role-17-Cu6GoBxZ.png",p4="/mimo_portfolio/assets/role-18-DkndWXsn.png",m4="/mimo_portfolio/assets/role-19-0jHA8eC4.png",g4="/mimo_portfolio/assets/role-2-oMjsaPyx.png",x4="/mimo_portfolio/assets/role-20-BVAnDX6n.png",v4="/mimo_portfolio/assets/role-21-BkFsBHCU.png",_4="/mimo_portfolio/assets/role-22-B4YyFmLk.png",y4="/mimo_portfolio/assets/role-23-C5YR_1-A.png",M4="/mimo_portfolio/assets/role-24-xdvl4TQy.png",S4="/mimo_portfolio/assets/role-25-w_y0KAUy.png",b4="/mimo_portfolio/assets/role-26-DuRolxke.png",w4="/mimo_portfolio/assets/role-27-hqZj-qPu.png",E4="/mimo_portfolio/assets/role-28-Pdv1H8-E.png",A4="/mimo_portfolio/assets/role-29-D-HCwOvj.png",C4="/mimo_portfolio/assets/role-3-CaZ8D7hf.png",T4="/mimo_portfolio/assets/role-30-CO3hQXbd.png",R4="/mimo_portfolio/assets/role-31-D8jM92Gq.png",L4="/mimo_portfolio/assets/role-4-CGZeNVi-.png",P4="/mimo_portfolio/assets/role-5-Drmtf3rw.png",N4="/mimo_portfolio/assets/role-6-BrDaAhEl.png",I4="/mimo_portfolio/assets/role-7-MC__EhX3.png",F4="/mimo_portfolio/assets/role-8-CWBVxrdN.png",D4="/mimo_portfolio/assets/role-9-CbaVZEJi.png",fr=[["老鲨鱼","SHARK","先算赔率，再分批建仓","仓位结构稳，风险收益比清晰","过度优化，错过启动段"],["钻石手","HODL","跟随成熟共识，确认后分批加仓","抓主线、拿得住、抗噪",'容易在"共识顶"入场'],["第六感","SENSE","先找故事源头，再长线布局","嗅觉灵，能提前卡位","太信叙事，忽略止盈"],["梭哈","YOLO","看群体情绪确认方向，一上车就长拿","扛得住波动，拿得住共识","情绪共识翻车时反应慢"],["老兵","SIR","长线低频，规则化分批，主动做风险检查","回撤控制强，稳健耐打","太保守，错过结构性机会"],["余额宝","EARN","只跟成熟共识，慢慢加仓、慢慢赢","少犯错，长期复利友好",'永远在等"更确认"的点'],["躺赢","EZ","先收藏观察，再分批布局，不追高","进场舒服，情绪波动小","行情加速时容易踏空"],["咸鱼","SALTY","热度冷却后才动，先看再买","少犯错，心态稳",'利润被"安全感"吃掉'],["炼金术师","ALCH-R","先搭策略框架，再慢慢扩仓","结构化强，可复制","太追求完美，行动偏慢"],["沉思者","OG","共识+链上数据双确认才加仓","容错高，不容易踩雷","确认太久错过窗口"],["土狗教父","DEGEN","主动挖线索，敢早进，长拿等发酵","早期卡位能力强","越跌越补，回撤扩大"],["应援团","FAN","跟着共识浪潮长拿，重叙事与氛围",'拿得住"共识加成"',"共识翻面时容易慢半拍"],["链上金库","DEFI","复利优先，收益滚仓","现金流稳定，节奏稳","低估尾部风险/黑天鹅"],["鲸鱼","WHALE","跟共识做稳健配置，慢确认慢加仓","耐久、抗波动","机会来得快就错过"],["遛链侠","WALKER","轻仓多次出手，慢慢滚大","心态稳，能等到好机会",'凭感觉加码，"温柔超重"'],["链上NPC","NPC","等确认再动，稳中求进","少犯错，回撤小",'等到"永远更好"的点'],["合约战神","PERP-G","拆结构找失衡，快进快出","读盘准，反应快","手太勤，手续费/情绪磨损"],["闪电侠","FLASH","共识确认就冲一段，打完就撤","吃启动段很强","假突破骗单"],["纯种赌狗","GAMBLER","追势上车，吃波动，靠直觉抓节奏","执行快，抓趋势段","追涨杀跌"],["FOMO","FOMO","看群里热就冲，情绪驱动短打","热点跟得快","群体转向就被甩"],["套利狙击手","SNIPE","按规则短打，入退有表","稳定、可持续","极端行情规则失灵焦虑"],["尼奥","MATRIX","共识确认后按规则做波段","胜率高，回撤小","错过最肥的一段"],["波段大师","SWING","先小仓试错，再决定是否加码","心态稳，不容易爆炸","太谨慎，踏空趋势段"],["学生","NOOB","看群体情绪拐点做小波段","对情绪转折敏感","假热度误导"],["科学家","BOT","算Gas/滑点/路径后精准出手","执行精细，成本敏感","抠太细错时机"],["土狗雷达","MEME","跟链上热点，但会先确认再冲","不盲冲，少踩坑","确认太久，热度没了"],["冲冲冲","LFG","哪里有波动就去哪里，直觉驱动","适应快，能吃第一波","仓位失控"],["接盘侠","JIUCAI","跟随社群热潮上链短冲","跟热点快","热潮退得也快"],["撸毛永动机","GRIND","区间切小块，规则化收割","低回撤，高胜率","趋势行情容易被带走"],["空投捕手","WAGMI","跟随共识区间做节奏，稳稳拿小块","曲线平滑、耐久","突然加速时踏空"],["纸手","PAPER","边观察边出手，跟节奏调仓","适应强，顺势快","太随性，复盘散"],["吃瓜群众","GUA","跟同温层情绪做小波段，不恋战","能避开最上头时刻","假共识带偏节奏"]],U4=[["Weighs the odds before buying in stages.","A clear risk budget.","May miss the first move."],["Builds a position as conviction grows.","Tunes out the noise.","May arrive at peak hype."],["Looks for the source of a story early.","Spots emerging trends.","Can get attached to a story."],["Commits when the crowd agrees.","Rides out volatility.","Slow to notice a mood shift."],["Checks risk on every planned entry.","Keeps losses in check.","Can be too cautious."],["Builds up slowly on familiar ground.","Patient and consistent.","Keeps waiting for proof."],["Watches first, then buys in stages.","Stays calm under pressure.","May miss a sudden rally."],["Waits for the hype to settle.","Rarely rushes in.","Waits too long for safety."],["Builds a system before scaling up.","Repeatable process.","Perfection slows execution."],["Checks sentiment against on-chain data.","Filters out weak ideas.","May miss a short opening."],["Digs for early clues and waits.","Finds new stories early.","May keep adding to a loss."],["Sticks to a popular narrative.","Stays with a trend.","Slow to see a reversal."],["Rolls earnings back into positions.","Steady cash flow.","Underestimates rare events."],["Builds slowly around consensus.","Handles volatility.","May miss a brief opening."],["Makes frequent, small moves.","Patient with entries.","Small bets can pile up."],["Waits for a clear signal to act.","Makes fewer errors.","Always wants a better entry."],["Trades short-lived imbalances.","Reads the market quickly.","Costs rise with frequency."],["Moves at the first clear signal.","Fast off the mark.","Prone to false breakouts."],["Follows momentum by instinct.","Acts quickly on a trend.","May buy high and sell low."],["Moves with the buzz in group chats.","Quick to spot a trend.","Caught out by mood swings."],["Plans entries and exits in advance.","Follows a clear routine.","Rules can fail in extremes."],["Waits for consensus to trade a swing.","Disciplined timing.","May miss the main move."],["Starts small before committing.","Composed under pressure.","Hesitation can cost time."],["Looks for a change in crowd sentiment.","Sensitive to mood shifts.","Can mistake noise for interest."],["Checks fees, slippage and routing.","Precise execution.","Details can slow decisions."],["Verifies on-chain buzz before moving.","Avoids impulsive trades.","Interest can fade first."],["Goes wherever prices move.","Adapts quickly.","Position sizes can get away."],["Follows community buzz on-chain.","Finds trends quickly.","Buzz fades just as quickly."],["Splits a range into small trades.","Follows a routine.","Breakouts can catch it out."],["Follows a familiar trading range.","Steady and patient.","Fast moves can get away."],["Adjusts positions as things change.","Goes with the flow.","Hard to review the process."],["Follows short swings in a small circle.","Knows when to step back.","Echo chambers can mislead."]],k4=`#version 300 es
void main(){
 vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 gl_Position=vec4(p*2.-1.,0.,1.);
}`,O4=`#version 300 es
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
}`;let bs;function B4(){const n=document.createElement("canvas"),e=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0});if(!e)return null;const t=e.createProgram();for(const[c,u]of[[e.VERTEX_SHADER,k4],[e.FRAGMENT_SHADER,O4]]){const h=e.createShader(c);if(e.shaderSource(h,u),e.compileShader(h),!e.getShaderParameter(h,e.COMPILE_STATUS))return console.warn(e.getShaderInfoLog(h)),null;e.attachShader(t,h),e.deleteShader(h)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t);const i=c=>e.getUniformLocation(t,c),r=i("size"),s=i("tilt"),a=i("kind"),o=i("rank");return{canvas:n,draw:(c,u,h,f)=>{e.viewport(0,0,n.width,n.height),e.uniform2f(r,n.width,n.height),e.uniform2f(s,c,u),e.uniform1f(a,h),e.uniform1f(o,f),e.drawArrays(e.TRIANGLES,0,3)},gl:e}}const el=new WeakMap;function pi(n,e,t){var i;(i=el.get(n))==null||i(e,t)}function H4(n,e){const t=n.closest(".cw-pin-card");if(!t)return;const i=Number(n.closest(".pearl").dataset.tier),r=matchMedia("(prefers-reduced-motion: reduce)");(!bs||bs.gl.isContextLost())&&(bs=B4());const s=bs;s&&n.append(s.canvas);let a=0,o=0,l=0,c=0,u=0,h=performance.now(),f=!r.matches;function m(){t.style.setProperty("--lx",a.toFixed(4)),t.style.setProperty("--ly",o.toFixed(4)),s&&s.draw(a,o,e,i)}function x(){if(s){const M=Math.max(405,Math.min(840,Math.ceil(t.offsetWidth*Math.max(2,devicePixelRatio))));s.canvas.width=M,s.canvas.height=Math.round(M*4.46/3)}m()}function v(M){if(u=0,f){const y=Math.max(0,Math.min(1,(M-h-240)/1390));l=-.82*Math.sin(y*Math.PI*2)*Math.sin(y*Math.PI),c=.55*Math.sin(y*Math.PI*2.7)*Math.sin(y*Math.PI),f=y<1}a+=(l-a)*.22,o+=(c-o)*.22;const _=f||Math.abs(a-l)+Math.abs(o-c)>.002;_||(a=l,o=c),m(),_&&(u=requestAnimationFrame(v))}const g=(M,_)=>{f=!1,l=r.matches?0:M,c=r.matches?0:_,u||(u=requestAnimationFrame(v))};el.set(t,g);const p=new ResizeObserver(x);return p.observe(t),x(),f&&(u=requestAnimationFrame(v)),()=>{p.disconnect(),cancelAnimationFrame(u),el.delete(t),(s==null?void 0:s.canvas.parentNode)===n&&n.removeChild(s.canvas)}}const z4={4:[[212,189]],6:[[248,157]],7:[[272,227],[90,184],[242,230],[108,175]],9:[[119,215]],12:[[62,113]],13:[[91,186],[88,155],[227,244]],15:[[92,202],[94,214],[97,225]],16:[[115,214]],18:[[79,167],[76,153],[101,183],[74,204],[65,247],[76,260],[103,274],[264,196],[215,265],[124,300],[146,306]],23:[[101,170]],26:[[82,224]],31:[[65,248]]};function V4(n,e,t,i){const r=e*t,s=new Uint8Array(r),a=new Int32Array(r),o=new Uint8Array(r),l={2:10,10:11,11:3,13:11,14:11,15:7,16:11,18:5,23:11,26:5}[i]??4;for(let f=0,m=0;f<r;f++,m+=4)o[f]=Math.max(n[m],n[m+1],n[m+2]);let c=0,u=0;function h(f){!s[f]&&o[f]<=l&&(s[f]=1,a[u++]=f)}for(let f=0;f<e;f++)h(f),h(r-e+f);for(let f=0;f<r;f+=e)h(f),s[f+e-1]=1,h(f+e-2);for(const[f,m]of z4[i]||[])h(m*e+f);for(;c<u;){const f=a[c++];f%e&&h(f-1),h(f+1),f>=e&&h(f-e),f<r-e&&h(f+e)}for(let f=0;f<r;f++){const m=f*4;if(s[f]){n[m+3]=0;continue}if(!(s[f-1]||s[f+1]||s[f-e]||s[f+e]||s[f-e-1]||s[f-e+1]||s[f+e-1]||s[f+e+1]))continue;const x=Math.max(35,o[f-1]||0,o[f+1]||0,o[f-e]||0,o[f+e]||0,o[f-e-1]||0,o[f-e+1]||0,o[f+e-1]||0,o[f+e+1]||0),v=Math.min(1,o[f]/x);if(v>0&&v<1){n[m+3]=Math.round(255*v);for(let g=m;g<m+3;g++)n[g]/=v}}}function G4(n,e,t){const i=new Image;return i.onload=()=>{const r=n.width=i.naturalWidth,s=n.height=i.naturalHeight,a=n.getContext("2d",{willReadFrequently:!0});a.drawImage(i,0,0);const o=a.getImageData(0,0,r,s);V4(o.data,r,s,t),a.putImageData(o,0,0)},i.src=e,()=>{i.onload=null}}const j4=n=>String(n+1).padStart(3,"0"),W4=[1,0,2,0,3,2,1,1,2,0,3,2,1,1,3,0,2,3,0,1,3,0,3,1,0,3,2,1,3,2,0,3],Cl=n=>n===1?3:[8,16,21].includes(n)?2:[0,4,12,13,17,20,24,29].includes(n)?1:0,tl=(n,e)=>(e?["Base","Rare","Collector","Unique"]:["普通","稀有","典藏","特级"])[Cl(n)];function Z4({id:n}){const e=Cl(n);if(!e)return null;const t=[0,7,13,24][e];return d.jsx("span",{"aria-hidden":"true",className:"prism-flash","data-tier":e,children:Array.from({length:t},(i,r)=>{const s=(r+.225)*Math.PI*2/t;return d.jsx("i",{style:{"--endX":Math.cos(s)*(59+r%3*5+e*4)+"%","--endY":Math.sin(s)*(50+r%3*4+e*3)+"%","--gap":r*49%190+100+"ms","--scale":(.48+r%5*.19)*e*.48}},r)})})}function q4({edition:n}){const e=w.useRef();return w.useLayoutEffect(()=>H4(e.current,n),[n]),d.jsx("span",{className:"pearl-light",ref:e,"aria-hidden":"true"})}function X4({src:n,id:e}){const t=w.useRef();return w.useLayoutEffect(()=>G4(t.current,n,e+1),[n,e]),d.jsx("canvas",{className:"pearl-gary",ref:t,width:"0",height:"0","aria-hidden":"true"})}function t0({grade:n}){const e=["M30 5 Q33 27 54 30 Q33 33 30 55 Q27 33 6 30 Q27 27 30 5","M24 12 Q26 31 45 35 Q26 38 24 57 Q21 38 2 35 Q21 31 24 12 M46 1 Q48 12 59 15 Q48 17 46 29 Q44 17 33 15 Q44 12 46 1","M2 22 14 8H46L58 22 30 54Z M9 23H19L26 41Z M24 23 30 44 36 23Z M41 23 34 41 51 23Z M22 18 28 12H16L11 18Z M38 18H49L44 12H32Z","M3 14 18 25 30 5 42 25 57 14 50 43H10Z M11 47H49V53H11Z M30 20 24 30 30 37 36 30Z"];return d.jsx("svg",{className:"pearl-seal",viewBox:"0 0 60 60","aria-hidden":"true",fill:"currentColor",children:d.jsx("path",{fillRule:"evenodd",d:e[n]})})}function Y4({text:n,en:e}){if(e||n.length<=12)return n;const t=n.split("，");if(t.length===1)return n;const i=t.slice(0,-1).map((r,s)=>t.slice(0,s+1).join("，").length).sort((r,s)=>Math.abs(2*r+1-n.length)-Math.abs(2*s+1-n.length))[0];return Math.max(i+1,n.length-i-1)>13?n:d.jsxs(d.Fragment,{children:[n.slice(0,i+1),d.jsx("br",{}),n.slice(i+1)]})}function n0({id:n,src:e,back:t=!1,en:i,mini:r=!1}){const[s,a,...o]=fr[n],l=i?U4[n]:o,c=W4[n],u=Cl(n),h=d.jsxs("span",{className:"pearl-rank",children:[d.jsx(t0,{grade:u}),d.jsx("b",{children:tl(n,i)})]}),f=d.jsxs("span",{className:"pearl-brand",children:[d.jsx("img",{src:Dr,alt:""}),"CoinW"]}),m=d.jsxs("span",{className:"pearl-serial",children:["Nº ",j4(n)]});return d.jsxs("span",{className:"cw-card pearl","data-back":t,"data-edition":c,"data-tier":u,"data-mini":r,"data-role":a,children:[d.jsxs("span",{className:"pearl-side pearl-front",children:[!r&&d.jsx(q4,{edition:c}),f,m,d.jsx("span",{className:"pearl-shadow"}),d.jsx(X4,{src:e,id:n}),d.jsxs("span",{className:"pearl-info",children:[d.jsx("strong",{style:{"--length":a.length},children:a}),d.jsxs("span",{className:"pearl-type",children:["GARY ",d.jsx("i",{})," ",i?"TRADER DNA":s]})]}),h]}),!r&&d.jsxs("span",{className:"pearl-side pearl-back",children:[d.jsx("span",{className:"gene-mark","aria-hidden":"true"}),d.jsx("span",{className:"gene-head",children:"Trader DNA"}),m,d.jsxs("span",{className:"gene-name",children:[i?a:s,!i&&s!==a&&d.jsx("span",{className:"gene-alias",children:a})]}),d.jsx("span",{className:"gene-lead",children:d.jsx(Y4,{text:l[0],en:i})}),d.jsxs("span",{className:"gene-notes",children:[d.jsxs("span",{children:[d.jsx("em",{children:i?"Strength":"强项"}),d.jsx("span",{children:l[1]})]}),d.jsxs("span",{children:[d.jsx("em",{children:i?"Blind spot":"盲点"}),d.jsx("span",{children:l[2]})]})]}),f,d.jsxs("span",{className:"gene-code",children:[d.jsx(t0,{grade:u}),tl(n,i)]})]})]})}const $4=`#version 300 es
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
}`,K4=`#version 300 es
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
}`,cn=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function J4(n,e,t){const i=n.createShader(e);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(i));return i}function Q4(n){const e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!t)return null;e.className="cw-curled-foil",e.setAttribute("aria-hidden","true");const i=t.createProgram();for(const[x,v]of[[t.VERTEX_SHADER,$4],[t.FRAGMENT_SHADER,K4]]){const g=J4(t,x,v);t.attachShader(i,g),t.deleteShader(g)}if(t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))throw Error(t.getProgramInfoLog(i));t.useProgram(i),t.enable(t.DEPTH_TEST);const r=238,s=14,a=[],o=[];for(let x=0;x<=s;x++)for(let v=0;v<=r;v++){if(a.push(v/r,x/s),v===r||x===s)continue;const g=x*(r+1)+v,p=g+r+1;o.push(g,p,g+1,g+1,p,p+1)}t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array(a),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array(o),t.STATIC_DRAW),t.bindTexture(t.TEXTURE_2D,t.createTexture());function l(x){t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,x),t.generateMipmap(t.TEXTURE_2D)}l(n);const c=t.getUniformLocation(i,"motion"),u=t.getUniformLocation(i,"crop"),h=t.getUniformLocation(i,"curve");function f(x,v,g){const p=Math.round(cn(x*devicePixelRatio*1.5,540,990));e.width=p*2,e.height=Math.round(p*.96),t.viewport(0,0,e.width,e.height),t.uniform4f(u,v,g,(1-v)/2,(1-g)/2)}function m(x,v,g,p,M){t.uniform4fv(h,M),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniform4f(c,x,v,g,p),t.drawElements(t.TRIANGLES,o.length,t.UNSIGNED_SHORT,0)}return{canvas:e,gl:t,size:f,paint:m,upload:l}}function ex([n,e,t,i],r,s){const a=Math.sqrt(1-n*n),o=Math.max(0,(r-.014)*a-.026*n),l=Math.min(t,o/e),c=l-Math.max(0,o-t*e)/i,u=o-e*Math.sin(l)-i*(Math.sin(l)-Math.sin(c)),h=e*(1-Math.cos(l))+i*(Math.cos(c)-Math.cos(l)),f=cn((o-.001)/.139),m=.014+a*u,x=.143-n*u-.19*h-f*f*(3-2*f)*.014*s;return[m+(m-.5)*.26*h,x+(x-.155)*.26*h]}let Kt;function tx(n){var C,R;if(matchMedia("(prefers-reduced-motion:reduce)").matches)return null;const e=(C=n.closest("#portfolio"))==null?void 0:C.querySelector(".optic");let t;const i=new Float32Array(4);function r(){t=null,e==null||e.style.removeProperty("--peel-dx"),e==null||e.style.removeProperty("--peel-dy")}let s,a=!1;const o=getComputedStyle(n.querySelector(".cw-top-foil")),[l,c]=o.backgroundSize.split(" ").map(parseFloat),u=b=>{a||!b||!n.isConnected||(s=b,b.size(n.offsetWidth,100/l,100/c),n.appendChild(b.canvas))},h=(R=n.closest(".cw-collect"))==null?void 0:R.dataset.print;if(Kt&&Kt.plateId===h&&!Kt.gl.isContextLost())u(Kt);else{const b=new Image;b.src=o.backgroundImage.slice(5,-2),b.decode().then(()=>{a||(Kt&&!Kt.gl.isContextLost()?Kt.upload(b):Kt=Q4(b),Kt&&(Kt.plateId=h),u(Kt))}).catch(()=>{})}let f=0,m=0,x=0,v=0,g=0,p=0,M=0,_=0,y=null;function L(b){if(M=0,a)return;const E=cn((b-_)*.001,.002,.034);_=b;const k=f;if(!g){const O=cn((x-f)*(1-Math.exp(-E*(y?27:31))),-E*3.6,E*3.6);f+=O,Math.abs(x-f)<.003&&(f=x),m+=(v-m)*(1-Math.exp(-E*18)),p+=(cn((f-k)/E/3.6)-p)*(1-Math.exp(-E*21))}if(g&&(g=cn(g+E/.46)),f>0&&s&&!s.gl.isContextLost()){if(i[0]=.195+.025*Math.cos(5*f)+m*.21+.06*p,i[1]=.01+f*(.133+.012*p+.016*m)+.052*g,i[2]=3.38-.13*p+.11*Math.sin(f*5)+.66*Math.sin(8*g)*Math.exp(-2*g),i[3]=.024+f*(.49-.085*m),s.paint(f,m,g,p,i),e&&t&&n.dataset.grip){const[O,G]=ex(i,f,p),q=cn(f/.105);e.style.setProperty("--peel-dx",((O-t.x)*t.width*q).toFixed(2)+"px"),e.style.setProperty("--peel-dy",((G-t.y*4/3)*t.width*q).toFixed(2)+"px")}n.dataset.peeling="true",s.canvas.style.opacity=String(cn((1-g)*1.9))}else delete n.dataset.peeling,f===0&&r();if(n.style.setProperty("--pull",f),n.style.setProperty("--torn",f*100+"%"),y&&f===1&&!g){g=.001;const O=y;y=null,r(),O()}(g>0&&g<1||!g&&(f!==x||Math.abs(m-v)>.002||p>.003))&&(M=requestAnimationFrame(L))}function A(b,E,k){a||g||y||(k&&b>0?t=k:r(),x=cn(b)*(s&&!s.gl.isContextLost()?.705:1),v=cn(E,-.39,1),M||(_=performance.now()-12,M=requestAnimationFrame(L)))}return{pull:A,finish(b){if(!s||s.gl.isContextLost()){cancelAnimationFrame(M),r(),b();return}A(1,v,t),x=1,y=b},destroy(){a=!0,r(),cancelAnimationFrame(M),(s==null?void 0:s.canvas.parentNode)===n&&s.canvas.remove()}}}function Fs(){return d.jsxs("span",{className:"cw-deal","aria-hidden":"true",children:[d.jsx("span",{className:"cw-sachet",children:d.jsxs("span",{className:"cw-pouch-print",children:[d.jsx("span",{className:"cw-ink-art"}),d.jsx("span",{className:"cw-package-mark",children:d.jsx("b",{children:"CoinW"})})]})}),d.jsx("span",{className:"cw-seam-edge"}),d.jsx("span",{className:"cw-fixed-seal",children:d.jsx("span",{className:"cw-top-foil"})}),d.jsx("span",{className:"cw-lift-seal",children:d.jsx("span",{className:"cw-top-foil"})}),d.jsx("span",{className:"cw-rip-tape"}),d.jsx("span",{className:"cw-rip-grip",children:d.jsx("svg",{viewBox:"0 0 24 12",children:d.jsx("path",{d:"M6 3v6m3-6v6m5-6 3 3-3 3",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.35"})})})]})}function nx({en:n,onTear:e,stage:t,started:i}){const r=w.useRef(null),s=w.useRef(null);w.useEffect(()=>{const h=tx(t.current);return s.current=h,()=>{h==null||h.destroy(),s.current=null}},[t]);function a(h,f,m=0,x){if(s.current){s.current.pull(f,m,x);return}const v=Math.max(0,Math.min(1,f));h.style.setProperty("--pull",v),h.style.setProperty("--torn",v*100+"%")}function o(h){if(i.current!=="sealed")return;i.current="breaking",r.current=null;const f=()=>{delete h.dataset.grip,i.current==="breaking"&&(i.current="open",h.style.setProperty("--pull","1"),h.style.setProperty("--torn","100%"),e())};s.current?s.current.finish(f):f()}function l(h){i.current!=="breaking"&&(r.current=null,delete h.dataset.grip,i.current==="sealed"&&a(h,0))}function c(h){if(i.current!=="sealed"||!h.isPrimary)return;const f=h.currentTarget,m=f.getBoundingClientRect(),x=(h.clientX-m.left)/m.width,v=(h.clientY-m.top)/m.height;if(!r.current){if(v<-.04||v>.26||x<-.08||x>.31||h.pointerType!=="mouse"&&h.type!=="pointerdown")return;r.current={x,y:v,pid:h.pointerId}}const g=r.current;if(g.pid!==h.pointerId)return;if(h.type==="pointerdown"&&h.button===0&&f.setPointerCapture(h.pointerId),v<-.34||v>.43||x<-.15){l(f);return}const p=x-g.x;f.dataset.grip="true",a(f,p/(.88-g.x),(g.y-v)*4.9,{x,y:v,width:m.width}),x>=.88&&p>.49&&o(f)}function u(h){const f=h.currentTarget;f.hasPointerCapture(h.pointerId)||(r.current&&h.clientX>=f.getBoundingClientRect().right&&c(h),l(f))}return d.jsx("button",{type:"button",className:"cw-pack cw-unpack",ref:t,"aria-label":n?"Tear the top from left to right":"从左向右撕开封口",onPointerMove:c,onPointerDown:c,onPointerEnter:h=>{h.pointerType==="mouse"&&c(h)},onPointerLeave:u,onPointerUp:h=>{r.current&&c(h),l(h.currentTarget)},onPointerCancel:h=>l(h.currentTarget),onClick:h=>{h.detail===0&&o(h.currentTarget)},children:d.jsx(Fs,{})})}const Qi=Math.PI/180,{sin:ln,cos:Jt}=Math;function ix({alpha:n,beta:e,gamma:t}){return!Number.isFinite(e)||!Number.isFinite(t)?null:{a:Number.isFinite(n)?n*Qi:null,b:e*Qi,g:t*Qi}}function i0(n){const e=Math.asin(Math.min(1,Math.max(-1,n)))/Qi;return Math.sign(e)*Math.tanh(Math.max(0,Math.abs(e)-.85)/18)}function rx(n,e,t=0){const i=n.a===null||e.a===null?0:e.a-n.a,r=ln(e.g),s=-ln(e.b)*Jt(e.g),a=Jt(e.b)*Jt(e.g),o=Jt(i)*r-ln(i)*s,l=ln(i)*r+Jt(i)*s,c=Jt(n.g)*o-ln(n.g)*(Jt(n.b)*a-ln(n.b)*l),u=-Jt(n.b)*l-ln(n.b)*a,h=ln(e.g)*Jt(e.b)-ln(n.g)*Jt(n.b),f=.8*c+.2*h,m=Jt(t*Qi),x=ln(t*Qi);return[.9*i0(f*m+u*x),.82*i0(u*m-f*x)]}function sx(n,{busy:e,paint:t,ready:i}){let r=null,s=null,a=0,o=0,l=!1,c=!1,u=!1;function h(){r=null,n.hasAttribute("data-tilt")&&(delete n.dataset.tilt,e()||t(0,0)),a=o=0}function f(v){var y;if(e()){a=o=NaN;return}const g=ix(v);if(!g)return;const p=window.orientation??((y=window.screen.orientation)==null?void 0:y.angle)??0;s!==p&&(h(),s=p),r||(r=g),u||(u=!0,i());const[M,_]=rx(r,g,p);Math.abs(M-a)+Math.abs(_-o)<.013||(a=M,o=_,n.dataset.tilt="",t(M,_))}function m(){const v=l&&!document.hidden&&n.isConnected;c!==v&&(c=v,v?window.addEventListener("deviceorientation",f):(window.removeEventListener("deviceorientation",f),h()))}const x=new IntersectionObserver(v=>{l=v[v.length-1].isIntersecting,m()});return x.observe(n),document.addEventListener("visibilitychange",m),window.addEventListener("orientationchange",h),()=>{x.disconnect(),document.removeEventListener("visibilitychange",m),window.removeEventListener("orientationchange",h),window.removeEventListener("deviceorientation",f),h()}}let nl;function ax(){return!window.isSecureContext||!window.DeviceOrientationEvent||!(navigator.maxTouchPoints||matchMedia("(pointer:coarse)").matches)?"unavailable":nl??(typeof DeviceOrientationEvent.requestPermission=="function"?"ask":"enabled")}function ox({en:n,id:e,prize:t,drag:i,filing:r,flying:s,children:a}){const[o,l]=w.useState(ax),[c,u]=w.useState(!1),[h,f]=w.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);w.useEffect(()=>{const v=matchMedia("(prefers-reduced-motion: reduce)"),g=()=>f(v.matches);return v.addEventListener("change",g),()=>v.removeEventListener("change",g)},[]),w.useEffect(()=>{var g;if(h||e==null||o!=="enabled")return;const v=(g=t.current)==null?void 0:g.querySelector(".cw-pin-card");if(v)return sx(v,{busy:()=>{var p;return i.current||r.current||((p=s.current)==null?void 0:p.playState)==="running"||v.hasAttribute("data-touching")},paint:(p,M)=>pi(v,p,M),ready:()=>u(!0)})},[e,o,h,t,i,r,s]);const m=o==="enabled";if(h||e==null||o==="unavailable"||m&&!c&&!nl)return a;async function x(){let v=m?"off":"enabled";if(o==="ask"){l("pending");try{await DeviceOrientationEvent.requestPermission()!=="granted"&&(v="unavailable")}catch{v="unavailable"}}nl=v,l(v)}return d.jsx("button",{type:"button",className:"cw-tilt "+(m?"cw-tilt-active":"cw-tilt-enable"),"aria-label":n?"Phone tilt":"手机体感","aria-pressed":m,disabled:o==="pending",onClick:x,children:d.jsxs("span",{children:[d.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.6",strokeLinecap:"round",children:[d.jsxs("g",{transform:"rotate(20 12 12)",children:[d.jsx("rect",{x:"7",y:"3",width:"10",height:"18",rx:"2.3"}),d.jsx("path",{d:"M11 18.3h2"})]}),d.jsx("path",{d:"M3 7q-1.7 3-1 6m19 4q1.7-3 1-6"})]}),m?n?"Tilt on":"体感已开":n?"Enable tilt":"开启体感"]})})}const lx=Object.assign({"/src/coinw/gallery/role-0.png":r4,"/src/coinw/gallery/role-1.png":s4,"/src/coinw/gallery/role-10.png":a4,"/src/coinw/gallery/role-11.png":o4,"/src/coinw/gallery/role-12.png":l4,"/src/coinw/gallery/role-13.png":c4,"/src/coinw/gallery/role-14.png":u4,"/src/coinw/gallery/role-15.png":d4,"/src/coinw/gallery/role-16.png":h4,"/src/coinw/gallery/role-17.png":f4,"/src/coinw/gallery/role-18.png":p4,"/src/coinw/gallery/role-19.png":m4,"/src/coinw/gallery/role-2.png":g4,"/src/coinw/gallery/role-20.png":x4,"/src/coinw/gallery/role-21.png":v4,"/src/coinw/gallery/role-22.png":_4,"/src/coinw/gallery/role-23.png":y4,"/src/coinw/gallery/role-24.png":M4,"/src/coinw/gallery/role-25.png":S4,"/src/coinw/gallery/role-26.png":b4,"/src/coinw/gallery/role-27.png":w4,"/src/coinw/gallery/role-28.png":E4,"/src/coinw/gallery/role-29.png":A4,"/src/coinw/gallery/role-3.png":C4,"/src/coinw/gallery/role-30.png":T4,"/src/coinw/gallery/role-31.png":R4,"/src/coinw/gallery/role-4.png":L4,"/src/coinw/gallery/role-5.png":P4,"/src/coinw/gallery/role-6.png":N4,"/src/coinw/gallery/role-7.png":I4,"/src/coinw/gallery/role-8.png":F4,"/src/coinw/gallery/role-9.png":D4}),r0=fr.map((n,e)=>lx["/src/coinw/gallery/role-"+e+".png"]),un=(n,e=0,t=1)=>Math.max(e,Math.min(n,t)),wn=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,ws=(n,e)=>fr[n][e?1:0];function cx(){const n=fr.map((e,t)=>t);for(let e=n.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n}function ux(n){if(n.pointerType==="touch"||wn())return;const e=n.currentTarget,t=e.getBoundingClientRect();e.dataset.direct="true",pi(e,un((n.clientX-t.left)/t.width)*2-1,un((n.clientY-t.top)/t.height)*2-1)}function s0(n){n.currentTarget.hasAttribute("data-tilt")||pi(n.currentTarget,0,0)}const a0=(n=!1)=>Array.from({length:35},(e,t)=>(t/34*100).toFixed(3)+"% "+(n?99.4-t%2*2.2:.6+t%2*2.2)+"%").join(","),dx={"--upper":"polygon("+a0()+",100% 100%,0 100%)","--lower":"polygon(0 0,100% 0,"+a0(!0).split(",").reverse().join(",")+")"},Fu=new URLSearchParams(location.search);var v0;const Du=(v0=Fu.get("pack"))==null?void 0:v0.toLowerCase(),il=["a","b","c"].includes(Du),Uu=il?"mimo.coinw.box.proof":Fu.get("curl")==="1"?"mimo.coinw.box.curl":"mimo.coinw.box",ku=()=>{const n=cx();return{columns:Array.from({length:5},(e,t)=>n.filter((i,r)=>r%5===t)),stored:[],current:null}};function hx(){var n,e;try{const t=JSON.parse(sessionStorage.getItem(Uu));if(((n=t==null?void 0:t.columns)==null?void 0:n.length)===5&&t.columns.every(Array.isArray)){const i=[...t.columns.flat(),...t.stored];if(i.length===32&&new Set(i).size===32&&i.every(r=>Number.isInteger(r)&&fr[r]))return{...t,loose:t.loose&&((e=t.columns[t.loose.slot])==null?void 0:e[0])===t.loose.id?t.loose:null}}}catch{}return ku()}function fx(n){const e=n.columns.flatMap((r,s)=>r.map((a,o)=>({id:a,pos:s+o*5}))).sort((r,s)=>r.pos-s.pos).map(r=>r.id);if(!e.length)return ku();const t=e.length<=5?1:5,i=[...e.slice(t),...e.slice(0,t)];return{...n,columns:n.columns.map((r,s)=>i.filter((a,o)=>o%5===s))}}function px({en:n,run:e,busy:t,empty:i,turning:r}){const s=w.useRef(null);function a(o){s.current=null,o.currentTarget.style.removeProperty("--rolling")}return d.jsxs("button",{className:"cw-shift","aria-disabled":t||r,onClick:e,onPointerDown:o=>{r||(s.current=o.clientX,o.currentTarget.setPointerCapture(o.pointerId))},onPointerMove:o=>{s.current!=null&&o.currentTarget.style.setProperty("--rolling",un(o.clientX-s.current,-54,54)+"px")},onPointerUp:a,onPointerCancel:a,onLostPointerCapture:a,disabled:t,"aria-label":i?n?"Repack the box":"重新装盒":n?"Next row":"换一排",children:[d.jsx("span",{className:"cw-engraved",children:i?n?"Reset":"重装":n?"Next":"换排"}),d.jsx("span",{"aria-hidden":"true",className:"cw-knurl",children:d.jsx("i",{})})]})}function mx({en:n,sample:e=null}){const[t,i]=w.useState(hx),[r,s]=w.useState(il?Du:"a");function a(S){const j=new URL(location.href);j.searchParams.set("pack",S),history.replaceState(history.state,"",j),s(S)}const[o,l]=w.useState(null),c=!!o,{stored:u,current:h}=t,f=(o||t).columns,[m,x]=w.useState(()=>Number.isInteger(e)&&fr[e]?e:null),[v,g]=w.useState(!1),p=m==null?t.loose:null,M=p||(m!=null?{id:m,slot:-1}:null),[_,y]=w.useState(null),L=_||M,A=w.useRef(),C=w.useRef("idle"),R=w.useRef(),b=w.useRef(),E=w.useRef(),k=w.useRef(),O=w.useRef(),G=w.useRef(),q=w.useRef(),X=w.useRef(),Z=w.useRef(!!t.loose),Q=w.useRef(!1),N=w.useRef(!1);w.useEffect(()=>()=>{var S,j;clearTimeout(E.current),(S=q.current)==null||S.cancel(),(j=b.current)==null||j.cancel()},[]),w.useEffect(()=>{try{sessionStorage.setItem(Uu,JSON.stringify(t))}catch{}},[t]);function oe(S,j,W){if(Z.current||L||c)return;const J=S.currentTarget;R.current={source:J,rect:J.querySelector(".cw-deal").getBoundingClientRect()},Z.current=!0,C.current="lifting",y({id:j,slot:W})}function xe(){!_||C.current!=="open"||(g(!1),i(S=>({...S,loose:_})),E.current=setTimeout(()=>{var S,j;C.current="idle",y(null),(j=(S=O.current)==null?void 0:S.querySelector(".cw-pin-card"))==null||j.focus({preventScroll:!0})},wn()?0:835))}function ee(){var T;if(!_||C.current==="breaking"||C.current==="open"||C.current==="returning")return;C.current="returning";const S=A.current,j=R.current.source,W=j.getBoundingClientRect(),J=S.getBoundingClientRect(),H=()=>{C.current="idle",Z.current=!1,y(null),requestAnimationFrame(()=>j.focus({preventScroll:!0}))},F=getComputedStyle(S).transform;if((T=b.current)==null||T.cancel(),wn())return H();const ue=S.getBoundingClientRect(),I="translate("+(W.left+W.width/2-ue.left-ue.width/2)+"px,"+(W.top+W.height/2-ue.top-ue.height/2)+"px) scale("+W.width/ue.width+")";b.current=S.animate([{transform:F},{transform:I}],{duration:J.width<W.width+4?90:350,easing:"cubic-bezier(.28,.04,.18,1)",fill:"both"}),b.current.onfinish=H}w.useLayoutEffect(()=>{var K;if(!_||!A.current)return;const S=A.current,j=O.current,W=j.getBoundingClientRect(),J=R.current.rect,H=((K=document.querySelector(".mast"))==null?void 0:K.offsetHeight)||0,F=(H+innerHeight)/2,ue=G.current.getBoundingClientRect().bottom,I=Math.max(H+W.height/2+10,Math.min(F-W.height*.09,W.top+W.height/2+H-k.current.getBoundingClientRect().top,W.top+W.height/2+innerHeight-ue-12)),T=k.current.querySelector(".cw-lid").getBoundingClientRect().top,ie=matchMedia("(max-width:775px)").matches&&ue-T<=innerHeight-H,ce=ie?0:un(F-I,0,W.height*.34);j.style.setProperty("--pouch-y",ce+"px");const de=S.getBoundingClientRect(),he=ie?(T+ue)/2-F:de.top+de.height/2-F,Ne=J.left+J.width/2-de.left-de.width/2,Pe=J.top+J.height/2-de.top-de.height/2,Fe="translate("+Ne+"px,"+Pe+"px) scale("+J.width/de.width+")",je=()=>{C.current==="lifting"&&(C.current="sealed",S.dataset.ready="true",S.focus({preventScroll:!0}))};if(Math.abs(he)>2&&window.scrollBy({top:he,behavior:wn()?"instant":"smooth"}),wn()){je();return}const Ae=S.animate([{transform:Fe},{transform:"translate("+Ne*.26+"px,"+(Pe*.26-de.height*.06)+"px) rotate("+un(Ne*.008,-3.5,3.5)+"deg) scale(.96)",offset:.53},{transform:"translate(0,0) rotate(0) scale(1)"}],{duration:510,easing:"cubic-bezier(.23,.72,.19,1)"});return b.current=Ae,Ae.onfinish=je,()=>Ae.cancel()},[_]);function ge(S,j,W){var F;const J=O.current;if((F=q.current)==null||F.cancel(),!J||wn()){W==null||W();return}const H=J.animate(S,{duration:j,easing:"cubic-bezier(.2,.78,.18,1)",fill:"forwards"});q.current=H,H.onfinish=()=>{H.cancel(),q.current=null,W==null||W()}}w.useLayoutEffect(()=>{p&&(G.current.scrollLeft=0)},[p]),w.useEffect(()=>{var ue,I,T;if(!M||!O.current||M===_)return;const S=G.current,j=p?k.current.querySelectorAll(".cw-stack")[p.slot]:S.querySelector('[data-id="'+m+'"]')||k.current.querySelectorAll(".cw-stack")[2],W=O.current.getBoundingClientRect(),J=((ue=document.querySelector(".mast"))==null?void 0:ue.offsetHeight)||0,H=()=>{if(!O.current||!S.isConnected||X.current||N.current)return;const ie=k.current.getBoundingClientRect();if(ie.top>=innerHeight||ie.bottom<=0)return;const ce=S.getBoundingClientRect().bottom,de=O.current.offsetParent.getBoundingClientRect().top+O.current.offsetTop,he=ce>innerHeight-10?ce-innerHeight+14:Math.min(0,de-J-12);Math.abs(he)>1&&window.scrollBy({top:he,behavior:wn()?"instant":"smooth"})},F=requestAnimationFrame(()=>requestAnimationFrame(H));if(j&&!p){const ie=j.getBoundingClientRect(),ce=ie.left+ie.width/2-W.left-W.width/2,de=ie.top+ie.height/2-W.top-W.height/2,he="translate("+ce+"px,"+de+"px) scale("+Math.min(ie.width/W.width,.88)+")";ge([{transform:he,opacity:.54},{transform:"translateY(-3%) scale(1.025)",opacity:1,offset:.77},{transform:"none"}],460)}return e===null&&(k.current.matches(":focus-within")||(I=document.activeElement)!=null&&I.matches(":focus-visible"))&&((T=O.current.querySelector("button"))==null||T.focus({preventScroll:!0})),()=>cancelAnimationFrame(F)},[p,m]);function Ee(){var S;p||N.current||((S=q.current)==null||S.cancel(),x(null),g(!1))}function z(){if(!M||_||N.current)return;N.current=!0;const S=O.current,j=G.current,W=p?j.querySelector(".cw-inlet"):j.querySelector('[data-id="'+M.id+'"]'),J=getComputedStyle(S).transform;S.style.removeProperty("transform");const H=S.getBoundingClientRect(),F=(W||j).getBoundingClientRect(),ue=F.left+F.width/2-H.left-H.width/2,I=F.top+F.height/2-H.top-H.height/2,T="translate("+ue+"px,"+I+"px) scale("+Math.min(.6,F.width/H.width,F.height/H.height)+")";ge([{transform:J},{transform:T,opacity:1}],310,()=>{if(p){const{slot:ie,id:ce}=p;i(de=>{var he;return((he=de.loose)==null?void 0:he.id)===ce?{...de,loose:null,current:ce,stored:[ce,...de.stored],columns:de.columns.map((Ne,Pe)=>Pe===ie?Ne.slice(1):Ne)}:de}),Z.current=!1}x(null),g(!1),N.current=!1,delete j.dataset.over,requestAnimationFrame(()=>{var ie;return(ie=j.querySelector('[data-id="'+M.id+'"]'))==null?void 0:ie.focus({preventScroll:!0})})})}function B(S,j,W,J,H){var ue;(ue=q.current)==null||ue.cancel(),Q.current=H;const F=O.current.getBoundingClientRect();X.current={id:J,x:j,y:W,w:F.width,h:F.height,touch:H,cx:F.left+F.width/2,cy:F.top+F.height/2},S.dataset.direct="true",pi(S,0,0)}function D(S){S.pointerType==="touch"||_||S.button!==0||!S.isPrimary||N.current||(B(S.currentTarget,S.clientX,S.clientY,S.pointerId,!1),S.currentTarget.setPointerCapture(S.pointerId))}function P(S){if(S.pointerType==="touch")return;const j=X.current;if(!j){N.current||ux(S);return}j.id===S.pointerId&&se(S.currentTarget,S.clientX,S.clientY)}function se(S,j,W){const J=X.current,H=j-J.x,F=W-J.y;if(!J.actual&&Math.hypot(H,F)<5)return;if(J.actual||(J.tilt=!J.touch&&(Math.abs(H)>.8*Math.abs(F)||F<0)),J.actual=!0,J.tilt&&F>J.h*.29&&Math.abs(H)<F&&(J.tilt=!1),J.tilt){Q.current=!0,pi(S,un(H/(J.w*.4),-1,1),un(F/(J.h*.32),-1,1));return}pi(S,0,0),Q.current=!0;const ue=O.current,I=G.current,T=I.getBoundingClientRect(),ie=un(F/Math.max(65,T.top-J.y));let ce=wn()?1:1-.46*ie,de=H+(J.touch?(1-ce)*(J.x-J.cx):0),he=F+(J.touch?(1-ce)*(J.y-J.cy):0);const Ne=J.cy+he+J.h*ce/2,Pe=j>=T.left&&j<=T.right,Fe=J.touch&&F>=Math.max(40,J.h*.22)&&Ne>=T.top+6;if(J.over=Pe&&F>=(J.touch?Math.max(36,J.h*.15):0)&&W<=T.bottom+(J.touch?20:8)&&(W>=T.top-(J.touch?12:8)||Fe),J.touch&&p){const je=I.querySelector(".cw-inlet").getBoundingClientRect(),Ae=un((Ne-T.top+J.h*.15)/(J.h*.31)),K=Math.min(Ae,un((F/J.h-.1)/.24)),_e=K*K*(3-2*K);ce+=(Math.min(je.width/J.w,je.height/J.h)-ce)*_e,de+=(je.left+je.width/2-J.cx-de)*_e,he+=(je.top+je.height/2-J.cy-he)*_e;const Me=Math.min(T.bottom,innerHeight)-J.h*ce/2-4;he=Math.min(he,Me-J.cy)}ue.dataset.drag="true",I.dataset.over=J.over?"true":"false",ue.style.transform="translate3d("+de+"px,"+he+"px,0) scale("+ce+")"}function ve(S,j=!1){const W=X.current;!W||W.touch||W.id!==S.pointerId||(j||P(S),S.currentTarget.hasPointerCapture(W.id)&&S.currentTarget.releasePointerCapture(W.id),V(S.currentTarget,j))}function V(S,j){const W=X.current;X.current=null;const J=O.current;if(delete J.dataset.drag,delete S.dataset.direct,!W.actual)return;if(W.tilt){pi(S,0,0);return}if(W.over&&!j){z();return}delete G.current.dataset.over;const H=J.style.transform;J.style.removeProperty("transform"),ge([{transform:H},{transform:"none"}],330)}w.useLayoutEffect(()=>{if(!M||_)return;const S=k.current,j=O.current.querySelector(".cw-pin-card");let W=null;function J(ce){var he;if(!W)return;clearTimeout(W.timer);const de=W.held;W=null,delete j.dataset.touching,delete S.dataset.holding,(ce||de)&&(Q.current=!0),de&&((he=X.current)!=null&&he.touch)&&V(j,ce)}function H(){J(!0)}function F(ce){if(ce.touches.length!==1||W||N.current||X.current){H();return}const de=ce.touches[0];Q.current=!1,j.dataset.touching="";const he={x:de.clientX,y:de.clientY,id:de.identifier,scroll:scrollY,held:!1};W=he,he.timer=setTimeout(()=>{if(W!==he||!j.isConnected||N.current||Math.abs(scrollY-he.scroll)>6){H();return}B(j,he.x,he.y,he.id,!0),he.held=!0,S.dataset.holding=""},350)}function ue(ce){if(!W)return;const de=ce.touches[0];if(ce.touches.length!==1||de.identifier!==W.id){H();return}if(!W.held){Math.hypot(de.clientX-W.x,de.clientY-W.y)>9&&H();return}if(!ce.cancelable){H();return}ce.preventDefault(),se(j,de.clientX,de.clientY)}function I(ce){if(!W)return;const de=ce.changedTouches[0];if(!de||de.identifier!==W.id){H();return}W.held&&(ce.cancelable&&ce.preventDefault(),se(j,de.clientX,de.clientY)),J(!1)}function T(ce){W&&ce.preventDefault()}function ie(ce){ce.touches.length>1&&H()}return j.addEventListener("touchstart",F,{passive:!0}),j.addEventListener("touchmove",ue,{passive:!1}),j.addEventListener("touchend",I,{passive:!1}),j.addEventListener("touchcancel",H),j.addEventListener("contextmenu",T),document.addEventListener("touchstart",ie,{passive:!0}),document.addEventListener("visibilitychange",H),window.addEventListener("blur",H),()=>{var ce;W&&(clearTimeout(W.timer),delete S.dataset.holding,delete j.dataset.touching),(ce=X.current)!=null&&ce.touch&&(X.current=null),j.removeEventListener("touchstart",F),j.removeEventListener("touchmove",ue),j.removeEventListener("touchend",I),j.removeEventListener("touchcancel",H),j.removeEventListener("contextmenu",T),document.removeEventListener("touchstart",ie),document.removeEventListener("visibilitychange",H),window.removeEventListener("blur",H)}},[p,m,_]);function te(){if(c||M||Z.current)return;const S=fx(t);wn()?i(S):l(S)}w.useLayoutEffect(()=>{if(!o)return;let S=!1;const j=k.current.querySelector(".cw-chest").getAnimations({subtree:!0}).filter(W=>{var J;return(J=W.animationName)==null?void 0:J.startsWith("cw-feed-")});return Promise.allSettled(j.map(W=>W.finished)).then(()=>{S||(i(o),l(null))}),()=>{S=!0}},[o]);function Y(S){if(!(p||N.current||Z.current||c)){if(m===S){Ee();return}g(!1),x(S)}}const ne=p?n?"Tap to flip · Drag down":"轻点翻面 · 下拖收藏":m!=null?n?"Tap to flip":"轻点翻面 · 点空白收起":"";return d.jsxs("section",{className:"cw-collect cw-tactile","data-print":r,ref:k,style:dx,"data-loose":!!p,"data-reading":!!L,"data-picking":!!_,"aria-label":n?"Trader DNA card box":"Trader DNA 卡包盒",onKeyDown:S=>{S.key==="Escape"&&L&&(S.stopPropagation(),_?ee():v?g(!1):Ee())},children:[d.jsxs("div",{className:"cw-lid",children:[d.jsx("h2",{children:"Trader DNA"}),il&&d.jsx("div",{className:"cw-proofs",role:"group","aria-label":n?"Wrapper designs":"卡包外观对比",children:[["a","珠白铝箔","Pearl"],["b","黑箔问号","Mystery"],["c","夜行列车","Night Line"]].map(([S,j,W])=>{const J=S.toUpperCase()+" · "+(n?W:j);return d.jsx("button",{type:"button",title:J,"aria-label":J,"aria-pressed":S===r,disabled:!!L||c,onClick:()=>a(S),children:S.toUpperCase()},S)})})]}),d.jsxs("div",{className:"cw-chest","data-busy":c,children:[d.jsx("div",{className:"cw-rim","aria-hidden":"true"}),d.jsx("div",{className:"cw-hand",children:f.map((S,j)=>d.jsxs("div",{className:"cw-stack",style:{"--art-x":j*25+"%","--lane-delay":(4-j)*39+"ms","--inset-x":(2-j)*.74+"%"},"data-taken":(L==null?void 0:L.slot)===j,"data-feed":c?t.columns[j].length>1?"forward":"rise":void 0,children:[S.slice(1).map((W,J)=>d.jsx("span",{"aria-hidden":"true",className:"cw-reserve",style:{"--n":J+1,"--delta":2-j,"--queue-start":5.45*Math.max(-1,J+2-t.columns[j].length)+"%"},children:J===0&&(L==null?void 0:L.slot)===j&&d.jsx(Fs,{})},W)),c&&t.columns[j].length>0&&d.jsx("span",{className:"cw-pack cw-depart","aria-hidden":"true",children:d.jsx(Fs,{})}),S.length>0&&d.jsx("button",{type:"button",className:"cw-pack",disabled:c||!!L,"aria-label":n?"Choose pack "+(j+1):"选取第 "+(j+1)+" 包",onClick:W=>oe(W,S[0],j),children:d.jsx(Fs,{})},S[0])]},j))}),d.jsxs("div",{className:"cw-spine",children:[d.jsx("strong",{children:"CoinW"}),d.jsx("small",{"aria-live":"polite",children:M?ws(M.id,n):h==null?"GARY  /  SERIES 01":"GARY   /   "+ws(h,n)}),d.jsx("span",{className:"cw-hint",children:p?d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"cw-mouse-hint",children:ne}),d.jsx("span",{className:"cw-touch-hint",children:n?"Tap to flip · Hold to drag":"轻点翻面 · 长按下拖收藏"}),d.jsx("span",{className:"cw-held-hint",children:n?"Drag to the slot":"拖至卡槽收藏"})]}):ne}),d.jsx(ox,{en:n,id:_?null:M==null?void 0:M.id,prize:O,drag:X,filing:N,flying:q,children:d.jsx(px,{run:te,en:n,busy:!!L,turning:c,empty:u.length===32})})]}),L&&d.jsxs("div",{className:"cw-display","data-panel":L.slot,style:{"--art-x":L.slot*25+"%"},"data-opening":!!(_&&p),children:[p?d.jsx("div",{className:"cw-scrim"}):d.jsx("button",{type:"button",className:"cw-scrim","aria-label":_?n?"Put back pack":"放回卡包":n?"Close card":"收起卡片",onClick:_?ee:Ee}),d.jsxs("div",{className:"cw-prize",ref:O,children:[_&&d.jsx(nx,{en:n,onTear:xe,stage:A,started:C}),M&&d.jsxs(d.Fragment,{children:[(p||m===e)&&d.jsx(Z4,{id:M.id}),d.jsx("button",{className:"cw-pin-card",disabled:!!_,"aria-label":tl(M.id,n)+" · "+(n?"Flip ":"翻面 ")+ws(M.id,n)+(p?n?", down arrow to file":"，下方向键收入卡槽":""),"aria-pressed":v,onPointerDown:D,onPointerMove:P,onPointerLeave:s0,onPointerUp:S=>ve(S),onPointerCancel:S=>ve(S,!0),onLostPointerCapture:S=>ve(S,!0),onKeyDown:S=>{S.key==="ArrowDown"&&(S.preventDefault(),z())},onClick:S=>{!N.current&&(!S.detail||!Q.current)&&(delete S.currentTarget.dataset.direct,s0(S),g(j=>!j))},children:d.jsx("span",{className:"cw-incline",children:d.jsx(n0,{id:M.id,src:r0[M.id],en:n,back:v})})})]})]})]},L.id)]}),d.jsxs("div",{className:"cw-drawer",role:"group","aria-label":n?"Card slot":"卡槽",ref:G,"data-empty":!u.length,children:[p&&d.jsx("span",{className:"cw-inlet","aria-hidden":"true"}),u.map(S=>d.jsx("button",{"data-id":S,className:"cw-file","aria-label":(n?"Review ":"取出 ")+ws(S,n),disabled:c||!!p||!!_,"data-selected":m===S,onClick:()=>Y(S),children:d.jsx(n0,{mini:!0,id:S,src:r0[S],en:n})},S))]})]})}const gx="/mimo_portfolio/assets/ticket-LzPP7rdj.png",xx="/mimo_portfolio/assets/c2c-beat-kukcptFu.mp4",vx="/mimo_portfolio/assets/c2c-mobile-DGSoWbCO.mp4",_x="/mimo_portfolio/assets/c2c-offer-MCkDfsaj.png",yx="/mimo_portfolio/assets/c2c-offer-CCZJ5aZN.webp",Mx="/mimo_portfolio/assets/leather-Jtf-tYzg.webp",Sx="/mimo_portfolio/assets/bank-iris-CCAxT_bk.webp",bx="/mimo_portfolio/assets/bank-pearl-5prQyLNr.webp",wx="/mimo_portfolio/assets/bank-obsidian-BsOtuVsG.webp",rl=()=>matchMedia("(max-width:740px)").matches,Ex={"--leather":"url("+Mx+")","--iris":"url("+Sx+")","--pearl":"url("+bx+")","--obsidian":"url("+wx+")"};function Ax({en:n}){const e=w.useRef();return w.useEffect(()=>{const t=e.current,i=matchMedia("(prefers-reduced-motion:reduce)"),r=rl();let s=!1,a=!1;const o=Xu(t,t.parentElement,()=>s&&!i.matches,null,r?1.8:0);function l(){t.hasAttribute("src")||(t.muted=!0,t.preload="auto",t.src=ol(r?vx:xx))}function c(){if(document.hidden||i.matches){t.pause();return}(a||s)&&l(),s?o.sync():t.pause()}const u=r?new IntersectionObserver(([f])=>{a=f.isIntersecting,c()},{rootMargin:"140px 0px"}):null;u==null||u.observe(t);const h=new IntersectionObserver(([f])=>{s=f.isIntersecting&&f.intersectionRatio>=.3,c()},{threshold:[0,.3]});return h.observe(t),i.addEventListener("change",c),document.addEventListener("visibilitychange",c),()=>{u==null||u.disconnect(),h.disconnect(),i.removeEventListener("change",c),o.destroy(),document.removeEventListener("visibilitychange",c),t.pause(),t.src.startsWith("blob:")&&URL.revokeObjectURL(t.src),t.removeAttribute("src"),t.load()}},[]),d.jsxs("section",{className:"cw-film","aria-label":n?"C2C order walkthrough":"C2C 交易流程演示",children:[d.jsx("video",{ref:e,poster:rl()?yx:_x,muted:!0,loop:!0,playsInline:!0,preload:"none"}),d.jsx(Yu,{en:n})]})}function Cx({en:n}){const e=w.useRef(null),[t,i]=w.useState(()=>rl()?{}:null);return w.useEffect(()=>{if(!t)return;const r=new IntersectionObserver(s=>{for(const a of s){if(!a.isIntersecting)continue;r.unobserve(a.target);const o=a.target.classList[0];i(l=>({...l,[o]:!0}))}},{rootMargin:"260px 0px"});for(const s of e.current.querySelectorAll(".cw-wallet,.cw-follow,.cw-collect,.cw-community"))r.observe(s);return()=>r.disconnect()},[]),d.jsxs("div",{className:"cw-story",ref:e,lang:n?"en":"zh-CN",style:t?Ex:void 0,"data-phone":t?"":void 0,"data-wait-wallet":t&&!t["cw-wallet"]?"":void 0,"data-wait-pack":t&&!t["cw-collect"]?"":void 0,children:[d.jsxs("header",{className:"case-intro cw-identity",children:[d.jsx("h1",{tabIndex:-1,"aria-label":"CoinW",children:d.jsxs("span",{className:"cw-lockup",children:[d.jsx("img",{src:Dr,alt:""}),"CoinW"]})}),d.jsxs("div",{className:"cw-details",children:[d.jsx("h2",{children:n?"Digital asset exchange":"数字资产交易所"}),d.jsx("p",{children:n?"Product design · Web & App":"产品设计师 · Web 与 App"}),d.jsx("p",{children:n?"P2P · Copy trading · Community · Campaigns":"场外交易 / 跟单 / 社区 / 活动设计"})]})]}),d.jsx(Dh,{en:n}),d.jsx(Ax,{en:n}),d.jsx(Xh,{en:n}),d.jsx(nf,{en:n,ready:!t||!!t["cw-follow"]}),d.jsx(mx,{en:n}),d.jsx(i4,{en:n,ready:!t||!!t["cw-community"]}),d.jsx("figure",{className:"cw-ticket",children:d.jsx("img",{src:gx,alt:n?"CoinW keepsake ticket with an embossed Gary":"压有 Gary 浮雕的 CoinW 纪念票根",loading:"lazy"})})]})}const Tx=`#version 300 es
out vec2 pos;
void main(){
 vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 pos=vec2(p.x,1.-p.y);
 gl_Position=vec4(p*2.-1.,0.,1.);
}`,Rx=`#version 300 es
precision highp float;
in vec2 pos;
out vec4 result;
uniform sampler2D art;
uniform float focus;
uniform float energy;
float bell(float z){return exp(-z*z);}
`,Lx=`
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
}`,Px=`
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
}`;function Nx(n,e,t){const i=n.getContext("webgl2",{alpha:!1,depth:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!i)return null;const r=i.createProgram();for(const[l,c]of[[i.VERTEX_SHADER,Tx],[i.FRAGMENT_SHADER,Rx+(t==="glass"?Lx:Px)]]){const u=i.createShader(l);i.shaderSource(u,c),i.compileShader(u),i.attachShader(r,u),i.deleteShader(u)}if(i.linkProgram(r),!i.getProgramParameter(r,i.LINK_STATUS))return i.deleteProgram(r),null;i.useProgram(r);const s=i.createTexture();i.bindTexture(i.TEXTURE_2D,s),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e);const a=i.getUniformLocation(r,"focus"),o=i.getUniformLocation(r,"energy");return{draw(l,c){i.uniform1f(a,l),i.uniform1f(o,c),i.drawArrays(i.TRIANGLES,0,3),n.setAttribute("data-painted","")},dispose(){i.deleteTexture(s),i.deleteProgram(r)}}}const Es=[.219,.403,.586,.777],Ix=n=>n*n*(3-2*n);function Ou({src:n,scene:e,stage:t=0,alt:i}){const r=w.useRef(null),s=w.useRef(null);w.useEffect(()=>{const o=r.current,l=o.querySelector("img"),c=o.querySelector("canvas"),u=matchMedia("(prefers-reduced-motion: reduce)"),h=e==="beam";let f=null,m=0,x=!1,v=!1,g=!1,p=!1,M=h?Es[0]:.26,_=M,y=M,L=0,A=0,C=0;function R(Q){if(m=0,!x||document.hidden||!g||p||!f&&(!h&&u.matches||(f=Nx(c,l,e),!f)))return;const N=Math.min(64,Q-C);if(C=Q,h){const oe=u.matches?1:Math.min(1,(Q-L)/730);M=_+(y-_)*Ix(oe),f.draw(M,.22+.78*Math.sin(oe*Math.PI)),oe<1&&(m=requestAnimationFrame(R))}else if(u.matches)c.removeAttribute("data-painted");else{v||(L=Q,v=!0);const oe=Math.min(1,(Q-L)/1850);if(oe<1)M=.28+.83*(oe*oe*(2-oe)),A=Math.min(1,oe*8);else{const xe=1-Math.exp(-N/95);y>=0&&(M+=(y-M)*xe),A+=((y<0?0:.8)-A)*xe}if(A<.007&&oe>=1){c.removeAttribute("data-painted");return}f.draw(M,A),(oe<1||Math.abs(M-y)>5e-4||Math.abs(A-.8)>.002)&&(m=requestAnimationFrame(R))}}function b(){!m&&!p&&(m=requestAnimationFrame(R))}s.current=Q=>{L=performance.now(),_=Q===0&&M>.75?Es[0]:M,y=Es[Q],b()},h||(y=-1);function E(Q){if(u.matches||Q.pointerType==="touch"||performance.now()-L<1850)return;const N=o.getBoundingClientRect();y=(Q.clientX-N.left)/N.width,A<.01&&(M=y),b()}function k(){y=-1,b()}function O(){L=performance.now(),y=-1,b()}function G(){g=l.naturalWidth>0,b()}function q(Q){Q.preventDefault(),f=null,g=!1,c.removeAttribute("data-painted")}const X=new IntersectionObserver(([Q])=>{x=Q.isIntersecting,x&&b()},{rootMargin:h?"0px":"0px 0px -20% 0px"});X.observe(o),l.addEventListener("load",G),l.complete&&G();const Z=[[u,"change",b],[c,"webglcontextlost",q],[c,"webglcontextrestored",G],[document,"visibilitychange",b]];return h||Z.push([o,"pointermove",E],[o,"pointerleave",k],[o,"click",O]),Z.forEach(([Q,N,oe])=>Q.addEventListener(N,oe)),()=>{p=!0,X.disconnect(),cancelAnimationFrame(m),Z.forEach(([Q,N,oe])=>Q.removeEventListener(N,oe)),l.removeEventListener("load",G),f==null||f.dispose(),s.current=null}},[e]),w.useEffect(()=>{var o;e==="beam"&&((o=s.current)==null||o.call(s,t))},[t,e]);const a=e==="glass"?"button":"div";return d.jsxs(a,{className:"bc-light bc-"+e,ref:r,style:e==="beam"?{"--center":Es[t]*100+"%"}:void 0,type:a==="button"?"button":void 0,children:[d.jsx("img",{src:n,alt:i,draggable:"false"}),e==="beam"&&d.jsx("img",{className:"bc-fallback",src:n,alt:"",draggable:"false"}),d.jsx("canvas",{width:"1672",height:"941","aria-hidden":"true"})]})}const Fx="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%23ffca59'/%3e%3cpath%20d='M12%2048V22L19%2015%2032%2028%2045%2015%2052%2022V48L42%2042V30.5L32%2040.5%2022%2030.5V42Z'/%3e%3c/svg%3e",Dx="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%23ab94ff'/%3e%3cpath%20d='M12%2016H25L32%2023%2039%2016H52L38%2030H26ZM12%2048%2026%2034H38L52%2048H39L32%2041%2025%2048Z'/%3e%3c/svg%3e",Ux="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%2336e5b8'/%3e%3cpath%20d='M12%2017H38L29%2026H12ZM27%2033%2037%2023V43L27%2049Z'/%3e%3ccircle%20cx='47'%20cy='22.5'%20r='6'/%3e%3c/svg%3e",$a=[{name:"Money",mark:Fx},{name:"ArcadeX",mark:Dx},{name:"Tandot",mark:Ux}],o0=[[17682,16904,15276],[68204,62140,58942]],kx=new Intl.NumberFormat("en-US");function Ox({index:n,period:e,votes:t,en:i}){const r=o0.map((s,a)=>kx.format(s[n]+ +(t[a]===n)));return d.jsxs("span",{className:"bv-score",children:[d.jsx("span",{className:"bv-read",children:r[e]}),Array.from(r[0],(s,a)=>s===","?d.jsx("span",{"aria-hidden":"true",children:","},a):d.jsx("span",{className:"bv-digit","aria-hidden":"true",style:{"--delay":a*22+"ms"},children:d.jsx("span",{style:{transform:"translateY("+-50*e+"%)"},children:o0.map((o,l)=>d.jsx("span",{children:a===r[l].length-1?d.jsxs("span",{className:"bv-tick","data-voted":t[l]===n,children:[d.jsx("span",{children:o[n]%10}),d.jsx("span",{children:(o[n]+1)%10})]}):r[l][a]},l))})},a)),d.jsx("small",{children:i?"votes":"票"})]})}function Bx({en:n}){const[e,t]=w.useState(0),[i,r]=w.useState(null),[s,a]=w.useState([null,null]),o=w.useRef(null),l=w.useRef(null),c=w.useRef(null),u=(g,p)=>n?p:g,h=s[e],f=u("生态热力榜","Ecosystem Ranking");w.useLayoutEffect(()=>{c.current==="reset"?l.current.focus({preventScroll:!0}):c.current!==null&&o.current.children[c.current].querySelector(i===null?".bv-trigger":".bv-cancel").focus({preventScroll:!0}),c.current=null},[i,h]);function m(g){c.current=g??i,r(g)}function x(g){c.current=g===null?h??i:"reset",a(p=>p.map((M,_)=>_===e?g:M)),r(null)}function v(g){g!==e&&(r(null),t(g))}return d.jsx("section",{className:"bc-vote","aria-label":f,children:d.jsxs("div",{className:"bv-inner",onKeyDown:g=>{i!==null&&g.key==="Escape"&&(g.stopPropagation(),g.preventDefault(),m(null))},children:[d.jsxs("div",{className:"bv-bar",children:[d.jsx("h2",{children:f}),d.jsxs("div",{className:"bv-period","data-month":e===1,children:[[u("周榜","Weekly"),u("月榜","Monthly")].map((g,p)=>d.jsx("button",{type:"button","aria-pressed":e===p,onClick:()=>v(p),children:g},p)),d.jsx("button",{type:"button",className:"bv-switch",role:"switch","aria-checked":e===1,"aria-label":u("按月查看","Show monthly ranking"),onClick:()=>v(1-e)})]})]}),d.jsx("div",{className:"bv-list",ref:o,children:$a.map(({name:g,mark:p},M)=>{const _=i===M,y=h===M;return d.jsxs("div",{className:"bv-row","data-confirm":_,"data-done":y,children:[d.jsxs("span",{className:"bv-rank",children:["0",M+1]}),d.jsxs("span",{className:"bv-name",children:[d.jsx("img",{className:"bv-mark",src:p,alt:""}),g]}),d.jsx(Ox,{index:M,period:e,votes:s,en:n}),d.jsx("button",{type:"button",className:"bv-trigger",inert:_||h!==null,"aria-label":u("投票给 "+g,"Vote for "+g),onClick:()=>m(M),children:d.jsx("span",{children:u("投票","Vote")})}),d.jsxs("div",{className:"bv-confirm",inert:!_,children:[d.jsx("button",{type:"button",className:"bv-cancel",onClick:()=>m(null),children:u("取消","Cancel")}),d.jsxs("button",{type:"button",className:"bv-submit",onClick:()=>x(M),"aria-label":u("确认投票给 "+g,"Confirm vote for "+g),children:[u("确认","Confirm"),d.jsx("span",{children:u("投票"," vote")})]})]}),d.jsxs("span",{className:"bv-done","aria-hidden":!y,children:[d.jsx(ll,{"aria-hidden":"true",weight:"bold"}),u("已投票","Voted")]})]},g)})}),d.jsxs("div",{className:"bc-vote-controls",children:[d.jsx("span",{children:e?u("示例数据 · 每月一票","Demo · One vote per month"):u("示例数据 · 每周一票","Demo · One vote per week")}),d.jsx("button",{type:"button",className:"bv-reset",ref:l,inert:h===null,onClick:()=>x(null),children:u("重置演示","Reset demo")}),d.jsx("span",{className:"bv-read",role:"status",children:h!==null&&u("已投票给 "+$a[h].name,"Voted for "+$a[h].name)})]})]})})}const Hx=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="136.031" height="26.6667" viewBox="0 0 136.031 26.6667" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,zx="/mimo_portfolio/assets/protocol-0tphkqFC.webp",Vx=`<svg width="17" height="28" viewBox="0 0 17 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.24369 0.00142408L16.7378 7.21021V12.4756C15.4971 13.0489 14.3055 13.7589 13.1292 14.4588C12.9147 14.5869 12.6357 14.4332 12.7283 14.8629L16.7252 17.0638L16.9047 22.0546L8.38224 27.0554L0 22.3491V17.2231L12.5264 24.6041V19.7854L4.24229 14.9667V9.84076L12.5264 14.557V10.1495C12.5264 10.0897 12.8152 9.91759 12.5418 9.74402L4.24229 4.81866V0L4.24369 0.00142408Z" fill="#10A37F"/>
</svg>
`,vt=Math.PI,Ds=.83,l0=3.11/Math.sin(Ds),Ka=(n,e)=>{const t=Math.max(0,1-Math.abs(n)/e);return t*t*(3-2*t)},Gx=`
varying vec3 vN,vPoint,vLocal;
void main(){
 vPoint=position;
 vLocal=mat3(modelMatrix)*position;
 vN=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,jx=`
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
}`,Wx=`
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
}`;function c0(n,e,t,i){const r=[],s=Math.min(i,t*.48,(n-e)*.48);for(const[a,o,l]of[[n-s,-t/2+s,-1],[n-s,t/2-s,0],[e+s,t/2-s,1],[e+s,-t/2+s,2]])for(let c=0;c<=5;c++){const u=(l+c/5)*vt/2;r.push(new be(a+s*Math.cos(u),o+s*Math.sin(u)))}return r.push(r[0].clone()),new Js(r,112).rotateX(vt/2)}function As(n){const e=new Zn;return n.add(e),e}function Zx(n){const e=[],o=2*vt/n;function l(f,m,x,v,g,p){for(let M=0;M<=p;M++){const _=v+(g-v)*M/p,y=new be(f+x*Math.cos(_),m+x*Math.sin(_));(!e.length||y.distanceToSquared(e.at(-1))>1e-12)&&e.push(y)}}function c(f,m,x){const v=x?f+m:f-m,g=Math.asin((.123+m)/v),p=o-g,M=(_,y,L)=>l(v*Math.cos(_),v*Math.sin(_),m,y,L,8);x?(M(p,o+vt/2,p+vt),l(0,0,f,p,g,64),M(g,vt+g,1.5*vt)):(M(g,-vt/2,g),l(0,0,f,g,p,64),M(p,p,o+vt/2))}n===4?(l(1.354-.105,.123+.105,.105,-vt/2,0,8),l(.96,.96,1.354-.96,0,vt/2,24),l(.123+.105,1.354-.105,.105,vt/2,vt,8)):c(1.354,.105,!1),c(.965,.082,!0);const u=.16;return new hr(new pn(e),{depth:u,bevelSegments:7,bevelThickness:.048,bevelSize:.048}).translate(0,0,-u/2)}function qx(){const n=new Hr().parse(Vx),e=new hr(Hr.createShapes(n.paths[0]),{depth:.85,bevelThickness:.15,bevelSize:.12,bevelSegments:3,curveSegments:6});return e.translate(-8.452,-13.53,-.425),e.rotateX(Math.PI),e.scale(.039,.039,.039),e}function Xx(n){const e=n.getContext("webgl2",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!e)return null;const t=new Sl({canvas:n,context:e,alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),i=new Gs,r=new $o(-6.95,6.95,3,-3,.1,60);r.position.z=22;const s=As(i);s.rotation.y=Ds,s.position.y=.22;const a=new Set,o=new Set;function l(y,L,A=0,C=1){const R=new Vt({vertexShader:Gx,fragmentShader:jx,uniforms:{heat:{value:0},kind:{value:A},segments:{value:C}},transparent:A===0,depthWrite:!0,side:Ln});o.add(R),a.add(L);const b=new Tt(L,R);return y.add(b),b}const c=[4,3,2,1].map((y,L)=>{const A=As(s);A.position.z=(L-1.5)*l0,A.rotation.z=[0,vt/2+.34,vt/7,0][L];const C=y===1?c0(1.402,.917,.256,.048):Zx(y);return{parts:Array.from({length:y},(b,E)=>{const k=As(A);return k.rotation.z=E*2*vt/y,l(k,C,0,y)}),angle:vt/y}}),u=As(s);l(u,c0(.892,.744,.204,.046),1),l(u,new Qs(.78,.78,.176,96).rotateX(vt/2),1),l(u,qx(),2).position.z=.108;const h=new Yn(2,2,{samples:Math.min(4,t.capabilities.maxSamples)}),f=new Gs,m=new $o(-1,1,1,-1,0,1),x={frame:{value:h.texture},extent:{value:6},angle:{value:.075},token:{value:0}},v=new Vt({uniforms:x,vertexShader:`varying vec2 coords;
   void main(){coords=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:Wx}),g=new ur(2,2);o.add(v),a.add(g),f.add(new Tt(g,v));let p=0,M=0;function _(y){const L=Math.round(Math.min(1740,n.clientWidth*Math.min(devicePixelRatio,2)));if(L<1||!n.clientHeight)return;const A=Math.round(L*n.clientHeight/n.clientWidth);(L!==p||A!==M)&&(p=L,M=A,t.setSize(L,A,!1),h.setSize(L,A),x.extent.value=13.9*A/L,r.top=x.extent.value/2,r.bottom=-r.top,r.updateProjectionMatrix());const C=L/A<2?.145:.085;i.rotation.x=C,u.position.z=l0*(y-1.5),x.angle.value=Math.sin(C)/Math.tan(Ds),x.token.value=Math.sin(Ds)*u.position.z,c.forEach(({parts:R,angle:b},E)=>{const k=Ka(y-E,.84),O=R.length===1?0:.16*Ka(y-E,.58)*(1-Ka(y-E,.19));for(const G of R)G.material.uniforms.heat.value=k,G.position.set(O*Math.cos(b),O*Math.sin(b),0)}),t.setRenderTarget(h),t.setClearColor(0,0),t.render(i,r),t.setRenderTarget(null),t.render(f,m)}return{draw:_,dispose(){a.forEach(y=>y.dispose()),o.forEach(y=>y.dispose()),h.dispose(),t.dispose()}}}const Yx="/mimo_portfolio/assets/panes-BgPdV0gP.webp",Us=[["应用层","Application","智能体请求一份数据，发起付款。","An agent submits a payment for a data request."],["执行层","Execution","核对钱包余额，执行转账。","The balance is checked and the transfer is executed."],["共识层","Consensus","节点核对这笔交易，确认结果一致。","Nodes check the transaction and agree on the result."],["结算层","Settlement","交易写入区块，收款方可以查到记录。","The recipient can now look up the transaction in a block."]],Vi=n=>Math.max(0,Math.min(3,n)),$x=n=>n*n*(3-2*n);function Kx(n,e,t){const i=n.querySelector(".bc-transfer"),r=n.querySelector(".bc-choices"),s=Array.from(r.querySelectorAll("button")),a=matchMedia("(prefers-reduced-motion:reduce)"),o=new AbortController,l=(ee,ge,Ee)=>ee.addEventListener(ge,Ee,{signal:o.signal});let c,u=0,h=!1,f=!1,m=!1,x=0,v=a.matches?0:-.33,g=0,p=null,M=null,_=!1,y=null,L=!1,A=!1;function C(){return A&&!document.hidden&&!p&&!a.matches&&!r.querySelector(":focus-visible")}function R(){clearTimeout(y),y=null}function b(){y!==null||M||!C()||(y=setTimeout(()=>{y=null,!M&&C()&&E((g+1)%Us.length,!0)},L?6e3:g===3?3700:2700))}function E(ee,ge=!1){R(),L=!ge,ee!==g&&(g=ee,e(ee));const Ee=Math.abs(ee-v);if(a.matches||Ee<.001)v=ee,M=null;else{const z=ge&&v>=0?Ee>1?1.35:.9:.33+.34*Ee;M={from:v,to:ee,t:0,duration:z,automatic:ge}}x=0,k()}function k(){!u&&h&&!document.hidden&&(u=requestAnimationFrame(O))}function O(ee){if(u=0,!h||document.hidden)return;const ge=M&&!p&&(!M.automatic||C());if(ge){M.t+=x?Math.min(.08,(ee-x)/1e3):0,x=ee;const{from:Ee,to:z,t:B,duration:D}=M;v=Ee+(z-Ee)*$x(Math.min(1,B/D)),B>=D&&(M=null)}if(!c&&!m&&!f){try{c=Xx(i)}catch{c=null}c||(m=!0,t(!0))}c&&!f&&(c.draw(v),i.hasAttribute("data-painted")||i.setAttribute("data-painted","")),M&&ge?k():b()}function G(){R(),cancelAnimationFrame(u),u=x=0,a.matches&&(v=g,M=null),k()}function q(ee){var ge;!ee.isPrimary||ee.button!==0||(R(),(ge=ee.target.closest("button"))==null||ge.setPointerCapture(ee.pointerId),p={id:ee.pointerId,x:ee.clientX,y:ee.clientY,pos:Vi(v),w:r.getBoundingClientRect().width,at:ee.timeStamp,last:ee.clientX,speed:0},_=!1,k())}function X(ee){if((p==null?void 0:p.id)===ee.pointerId){const ge=ee.clientX-p.x;if(!_&&Math.abs(ge)>5&&Math.abs(ge)>1.25*Math.abs(ee.clientY-p.y)&&(_=!0,M=null,r.setPointerCapture(ee.pointerId),r.dataset.drag="true"),!_)return;const Ee=(ee.clientX-p.last)/Math.max(1,ee.timeStamp-p.at)/p.w*4;p.speed=p.speed*.48+Ee*.52,p.last=ee.clientX,p.at=ee.timeStamp,v=Vi(p.pos+ge/p.w*4),k()}}function Z(ee){if(ee.pointerId!==(p==null?void 0:p.id))return;const ge=p;if(p=null,delete r.dataset.drag,!_){x=0,k();return}if(ee.type!=="pointerup"){E(g);return}v=Vi(ge.pos+(ee.clientX-ge.x)/ge.w*4);const Ee=ee.timeStamp-ge.at>95?0:Math.max(-.33,Math.min(.33,ge.speed*110));E(Vi(Math.round(v+Ee)))}function Q(ee){if(ee.detail&&_)return;const ge=s.indexOf(ee.target.closest("button"));ge>=0&&E(ge)}function N(ee){const ge=s.indexOf(ee.target);if(ge<0)return;const Ee={ArrowRight:Vi(ge+1),ArrowLeft:Vi(ge-1),Home:0,End:3}[ee.key];Ee!==void 0&&(ee.preventDefault(),s[Ee].focus({preventScroll:!0}),E(Ee))}l(r,"pointerdown",q),l(r,"pointermove",X),l(r,"pointerup",Z),l(r,"pointercancel",Z),l(r,"lostpointercapture",ee=>{(ee.target===r||!r.hasPointerCapture(ee.pointerId))&&Z(ee)}),l(r,"click",Q),l(r,"keydown",N),l(r,"focusin",G),l(r,"focusout",G),l(document,"visibilitychange",G),l(a,"change",G),l(i,"webglcontextlost",ee=>{ee.preventDefault(),f=!0,t(!0)}),l(i,"webglcontextrestored",()=>{f=!1,t(!1),G()});const oe=new IntersectionObserver(([ee])=>{h=ee.isIntersecting,A=h&&ee.intersectionRatio>=.42,G()},{threshold:[0,.42]});oe.observe(i);const xe=new ResizeObserver(k);return xe.observe(i),a.matches||E(0,!0),()=>{R(),o.abort(),oe.disconnect(),xe.disconnect(),cancelAnimationFrame(u),c==null||c.dispose()}}function Jx({en:n}){const e=w.useRef(null),[t,i]=w.useState(0),[r,s]=w.useState(!1);return w.useEffect(()=>Kx(e.current,i,s),[]),d.jsxs("section",{className:"bc-pay bc-night",ref:e,children:[d.jsxs("div",{className:"bc-pay-head",children:[d.jsx("h2",{children:n?"One payment, four layers":"一笔支付，经过四层"}),d.jsx("div",{className:"bc-caption",children:Us.map((a,o)=>d.jsx("p",{"aria-hidden":t!==o,children:a[n?3:2]},o))})]}),d.jsxs("div",{className:"bc-stack","data-fallback":r,children:[d.jsx("canvas",{className:"bc-transfer",role:"img","aria-label":n?"A BOTChain token passing through four gates. Drag horizontally to scrub.":"一枚 BOTChain 薄币穿过四道关口，可横向拖动回看。"}),r&&d.jsx(Ou,{scene:"beam",src:Yx,alt:n?"Four payment layers":"支付的四个层级",stage:t}),d.jsx("div",{className:"bc-choices",role:"group","aria-label":n?"Payment layers":"支付路径",children:Us.map(([a,o],l)=>d.jsx("button",{type:"button","aria-pressed":l===t,"aria-description":Us[l][n?3:2],children:d.jsx("span",{children:n?o:a})},l))})]})]})}const Qx="/mimo_portfolio/assets/bc-agent-DN63DJhM.mp4",ev="/mimo_portfolio/assets/agent-original-EGPKzPEN.png",br=new re;function Zt(n,e,t,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;br.copy(e),br[i]=0,br.normalize();const c=.5*a/(a+o),u=1-br.angleTo(n)/l;return Math.sign(br[t])===1?u*c:o/(a+o)+c+c*(1-u)}class tv extends cr{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new re,l=new re,c=new re(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,f=this.attributes.uv.array,m=u.length/6,x=new re,v=.5/r;for(let g=0,p=0;g<u.length;g+=3,p+=2)switch(o.fromArray(u,g),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),u[g+0]=c.x*Math.sign(o.x)+l.x*s,u[g+1]=c.y*Math.sign(o.y)+l.y*s,u[g+2]=c.z*Math.sign(o.z)+l.z*s,h[g+0]=l.x,h[g+1]=l.y,h[g+2]=l.z,Math.floor(g/m)){case 0:x.set(1,0,0),f[p+0]=Zt(x,l,"z","y",s,i),f[p+1]=1-Zt(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),f[p+0]=1-Zt(x,l,"z","y",s,i),f[p+1]=1-Zt(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),f[p+0]=1-Zt(x,l,"x","z",s,e),f[p+1]=Zt(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),f[p+0]=1-Zt(x,l,"x","z",s,e),f[p+1]=1-Zt(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),f[p+0]=1-Zt(x,l,"x","y",s,e),f[p+1]=1-Zt(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),f[p+0]=Zt(x,l,"x","y",s,e),f[p+1]=1-Zt(x,l,"y","x",s,t);break}}}const nv=`
 varying vec3 vN,vP,vWorld;
 void main(){
   vN=normalMatrix*normal;
   vP=position;
   vWorld=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,iv=`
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
 }`,ji=Math.PI,Sn=n=>{const e=new Zn;return n.add(e),e};function u0(n,e,t){return new hr(n,{depth:e-2*t,bevelThickness:t,bevelSize:t,bevelSegments:6,curveSegments:22}).translate(0,0,t-e/2)}function rv(n,e){const t=n.map(([r,s])=>new be(r,s)),i=new pn;for(let r=0;r<t.length;r++){const s=t[r],a=t.at(r-1),o=t[(r+1)%t.length],l=Math.min(e,s.distanceTo(a)*.42,s.distanceTo(o)*.42),c=a.clone().sub(s).setLength(l).add(s),u=o.clone().sub(s).setLength(l).add(s);r===0?i.moveTo(c.x,c.y):i.lineTo(c.x,c.y),i.quadraticCurveTo(s.x,s.y,u.x,u.y)}return i.closePath(),i}function sv(n,e){const t=Sn(n),i=Sn(t),r=Sn(i),s=Sn(t),a={value:0},o={value:0},l={value:0},c=[],u=[0,1,2,3,4].map(_=>new Vt({vertexShader:nv,fragmentShader:iv,uniforms:{finish:{value:_},lit:a,value:o,power:l}}));function h(_,y,L,A=0,C=0,R=0){const b=new Tt(y,u[L]);return b.position.set(A,C,R),_.add(b),b}function f(_,y,L,A,C,R,b,E,k){return h(_,new tv(y,L,A,3,C),R,b,E,k)}function m(_,y,L,A=0,C=.32,R=.042,b=.1){return h(_,u0(rv(y,b),C,R),L,0,0,A)}function x(_=0,y=0,L=0){const A=Sn(r);return c.push({g:A,dir:new re(_,y,L)}),A}const v=Sn(s),g=Sn(s),p=Sn(s);f(v,2.14,.145,1.52,.072,2,0,-.146,0),f(v,2.02,.07,1.42,.035,4,0,-.23,0),f(p,1.96,.084,1.34,.042,3,0,-.04,0),f(g,2.14,.14,1.52,.069,2,0,.048,0),f(g,2.03,.042,1.42,.021,4,0,.122,0),f(g,1.53,.052,.54,.025,2,0,.14,0),f(g,1.34,.03,.32,.014,4,0,.17,0),f(g,1.11,.014,.07,.007,3,0,.188,0);for(let _=-3;_<=3;_++)f(p,.114,.074,.42,.017,1,_*.213,-.015,.16);if(s.rotation.y=-.42,s.position.y=-.99,e===0){const _=[[.248,.966],[-.652,-.115],[-.097,-.115],[-.254,-.97],[.665,.133],[.091,.133]];m(x(0,0,-.46),_,1,-.158,.156,.042,.09),m(x(0,0,.46),_,0,.077,.3,.046,.1)}else if(e===1){const _=new pn;_.moveTo(0,.926),_.bezierCurveTo(.2,.79,.55,.7,.77,.65),_.lineTo(.77,.12),_.bezierCurveTo(.77,-.42,.51,-.715,0,-.957),_.bezierCurveTo(-.51,-.715,-.77,-.42,-.77,.12),_.lineTo(-.77,.65),_.bezierCurveTo(-.55,.7,-.2,.79,0,.926),h(x(0,0,-.32),u0(_,.33,.058),0),m(x(0,0,.56),[[-.49,0],[-.366,.135],[-.132,-.084],[.376,.381],[.51,.247],[-.135,-.37]],1,.255,.14,.024,.058)}else if(e===2)for(let _=0;_<3;_++){const y=.78+.51*_,L=x((_-1)*.3,_*.2,0);f(L,.421,y,.6,.086,_===2?0:1,(_-1)*.55,(y-1.5)*.5,0)}else if(e===3)for(const _ of[-1,1]){const y=x(_*.36,_*.36,0),L=Sn(y);L.position.set(.323*_,.323*_,0),L.rotation.z=ji/4,L.rotation.x=_*.54;const A=new Tu,C=Array.from({length:64},(R,b)=>{const E=b*ji/32;return new re(.335*Math.cos(E)+.245*Math.tanh(12*Math.cos(E)),.35*Math.sin(E),0)});C.forEach((R,b)=>A.add(new wu(R,C[(b+1)%64]))),h(L,new ta(A,88,.113,16,!0),_===1?0:1)}else if(e===4){const _=[[0,-.2],[.7,-.2],[.74,-.19],[.78,-.15],[.79,-.11],[.79,.11],[.78,.15],[.74,.19],[.7,.2],[0,.2]];for(let y=-1;y<=1;y++){const L=x(0,y*.34,0);h(L,new Js(_.map(A=>new be(...A)),80),y===0?1:0,0,y*.525,0)}}else if(e===5){for(const _ of[-1,1]){const y=x(_*.41,0,0);m(y,[[.53,.558],[.968,.083],[.968,-.066],[.53,-.542],[.365,-.39],[.708,0],[.365,.39]],1,0,.32,.035).rotation.y=_===1?0:ji}f(x(0,.38,0),.209,1.77,.37,.078,0,0,0,0).rotation.z=-.25}else{const _=x(0,.2,-.48);f(_,1.65,1.12,.24,.116,2,-.05,-.148,-.25),f(_,1.43,.95,.13,.065,1,-.08,.23,-.1).rotation.z=.175,f(_,1.48,.99,.122,.054,0,.035,.07,.047).rotation.z=-.065,f(x(0,0,.22),1.75,1.14,.29,.142,0,0,-.212,.234);const y=x(.17,0,.51);f(y,.66,.436,.184,.09,1,.596,-.197,.415),h(y,new Qs(.078,.078,.036,32).rotateX(ji/2),4,.49,-.197,.52)}const M=new Tt(new ur(4.6,2.6),new Vt({uniforms:{lit:a,value:o,power:l},transparent:!0,depthWrite:!1,blending:lo,vertexShader:`varying vec2 p;
    void main(){
      p=uv*2.-1.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 p;uniform float lit,value,power;
    void main(){
      float d=dot(p,p);
      float falloff=exp(-5.*d)+.61*exp(-7.*p.x*p.x-37.*p.y*p.y);
      vec3 light=mix(vec3(.14,.19,.2),vec3(.003,.80,.56),lit);
      gl_FragColor=vec4(light*falloff*value*(.38+.23*lit*power),1.);
    }`}));return M.rotation.x=-ji/2,M.position.y=-1.264,t.add(M),{root:t,body:i,parts:c,lit:a,value:o,power:l,lid:g,bus:p,materials:u,glow:M}}function av(n,e){const t={antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:!0},i=n.getContext("webgl2",t);if(!i)return null;const r=new Sl({...t,canvas:n,context:i}),s=new Gs,a=new Ht(25,2,.1,90);a.position.z=10;const o=Array.from({length:e},(m,x)=>sv(s,x));let l=0,c=0;function u(m,x,v){m===l&&x===c||(l=m,c=x,r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),r.setSize(m,x,!1),a.aspect=m/x,a.fov=360/ji*Math.atan(v/a.aspect/20),a.updateProjectionMatrix())}function h(m,{d:x,scale:v,x:g,y:p,focus:M,brightness:_,hover:y,tilt:L,open:A}){const C=o[m],{root:R,body:b,parts:E,lit:k,value:O,power:G,lid:q,bus:X}=C;if(R.visible=_>0,!!R.visible){R.position.set(g/v,p/v,10-10/v),R.rotation.x=.315,b.rotation.y=-.37-.15*x+L*.32-.32*A,b.rotation.x=-.15+.07*A,b.position.y=.255+.4*A+.09*y,k.value=Math.min(1,.04+.96*M+.23*y),O.value=_,G.value=1-A;for(const{g:Z,dir:Q}of E)Z.position.copy(Q).multiplyScalar(A);q.position.y=.2*A,X.position.y=.065*A}}function f(){for(const{root:m,materials:x,glow:v}of o)m.traverse(g=>{var p;return(p=g.geometry)==null?void 0:p.dispose()}),x.forEach(g=>g.dispose()),v.material.dispose();s.clear(),r.dispose()}return{resize:u,place:h,render:()=>r.render(s,a),dispose:f}}const vi=[["机器支付","Machine payments","AgentPay · x402","M14 2 4 14h7l-1 8 10-12h-7Z"],["链上身份","On-chain identity","Agent Identity","M12 2Q7 5 4 5v6q0 7 8 11 8-4 8-11V5Q17 5 12 2ZM8 11l3 3 5-5"],["行情读取","Market data","MCP Service","M4 20v-7h3v7ZM10 20V8h3v12ZM16 20V3h3v17Z"],["流程复用","Reusable workflows","Skill Hub","M9 7l3-3a5 5 0 1 1 7 7l-3 3m-1 3-3 3a5 5 0 0 1-7-7l3-3m0 6 8-8"],["链上数据","On-chain data","MCP Service","M4 6a8 3 0 1 1 16 0 8 3 0 1 1-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0"],["工具调用","Tool calling","MCP Service","M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18"],["资产管理","Asset management","Agent Wallet","M20 11V8H4a2 2 0 0 1 0-4h13v4M2 6v12q0 2 2 2h16v-4M22 11h-5a2.5 2.5 0 0 0 0 5h5Z"]],_i=vi.length,Bu=n=>(n%_i+_i)%_i,Ja=n=>Bu(n+_i/2)-_i/2,sl=n=>Math.min(1,Math.max(0,n));function Gi(n){return n=sl(n),n*n*(3-2*n)}function ov(n,e){const t=Array.from(n.querySelectorAll("button")),i=n.querySelector("canvas"),r=matchMedia("(prefers-reduced-motion:reduce)"),s=new AbortController,a=(ee,ge,Ee)=>ee.addEventListener(ge,Ee,{signal:s.signal});let o=!1,l=null,c=!1,u=0,h=!1,f=0,m=0,x=0,v=0,g=0,p=0,M=0,_=0,y=null,L=null,A=null,C=-1,R=0;const b=vi.map(()=>0),E=vi.map(()=>0),k=vi.map(()=>0);function O(){c=!0;try{l=av(i,_i)}catch{l=null}n.dataset.gl=String(!!l)}function G(){m=n.clientWidth,x=n.clientHeight,v=Math.max(6.35,4.85*m/Math.max(1,x)),g=Math.min(.351,Math.max(.199,2.6/v)),q()}function q(){o&&!document.hidden&&!u&&(u=requestAnimationFrame(Q))}function X(ee){const ge=Bu(Math.round(ee));ge!==_&&(_=ge,e(_))}function Z(ee,ge=!1){M=Math.round(ee),X(M),ge&&t[_].focus({preventScroll:!0});const Ee=Math.abs(M-p),z=performance.now(),B=Ee<.004?0:Math.min(930,470+175*Ee);L=B?{from:p,start:z,duration:B}:null,A={start:z+B*.49,replay:!B},q()}function Q(ee){if(u=0,!m||!x||!o||document.hidden)return;c||O(),h||(h=!0,k[_]=1,A={start:performance.now(),replay:!1});const ge=r.matches,Ee=Math.min(64,Math.max(0,ee-f)),z=ge?1:1-Math.exp(-Ee/105);if(f=ee,ge&&(y!=null&&y.moved||(p=M),L=A=null),L){const P=sl((ee-L.start)/L.duration);p=L.from+(M-L.from)*Gi(P),P>=1&&(L=null)}let B=0;if(A){const P=(ee-A.start)/1110;B=(A.replay?Gi(P/.34):1)*(1-Gi((P-.36)/.61)),P>=1&&(A=null)}l==null||l.resize(m,x,v);let D=!1;t.forEach((P,se)=>{const ve=Ja(se-p),V=Math.abs(ve),te=1-Gi(V),Y=1/(1+.39*V+.074*V*V),ne=g*ve/(1+.222*Math.max(0,V-1)),S=v*ne,j=C===se&&!y&&!L&&!ge,W=j?1:0,J=j?R:0;b[se]+=(W-b[se])*z,E[se]+=(J-E[se])*z,(Math.abs(b[se]-W)>.002||Math.abs(E[se]-J)>.002)&&(D=!0);const H=.175*V-.055+.1*b[se],F=(1-Gi((V-3)/.47))*(1-Gi((Math.abs(ne)-.424)/.113)),ue=F*Math.min(1,1.035-.157*V+.16*b[se]),I=se===_?B*te:0;k[se]+=(I-k[se])*(ge?1:1-Math.exp(-Ee/58)),Math.abs(I-k[se])>.002&&(D=!0);const T=k[se];P.style.left=50+100*ne+"%",P.style.top=50-100*H*m/(v*x)+"%",P.style.width=2.69*m*Y/v+"px",P.style.height=3.38*m*Y/v+"px",P.style.opacity=ue,P.style.pointerEvents=F<.05?"none":"",l?l.place(se,{d:ve,scale:Y,x:S,y:H,focus:te,brightness:ue,hover:b[se],tilt:E[se],open:T}):(P.style.setProperty("--elevate",-T*18+"%"),P.style.setProperty("--angle",-T*38+"deg"))}),l==null||l.render(),(L||A||D)&&q()}function N(ee){if(y){if(ee.pointerId!==y.id)return;const ge=ee.clientX-y.x;if(!y.moved){if(Math.abs(ge)<6||Math.abs(ee.clientY-y.y)>Math.abs(ge))return;y.moved=!0,n.setPointerCapture(ee.pointerId),L=A=null,C=-1,n.dataset.drag="true"}const Ee=y.from-ge/(g*m),z=ee.timeStamp-y.time;z>0&&(y.velocity=(Ee-p)/z),y.time=ee.timeStamp,p=Ee,X(p)}else if(ee.pointerType==="mouse"&&(C=t.indexOf(ee.target.closest("button")),C>=0)){const ge=t[C].getBoundingClientRect();R=2*sl((ee.clientX-ge.left)/ge.width)-1}q()}function oe(ee){if(!y||y.id!==ee.pointerId)return;const ge=y;if(y=null,ge.moved){delete n.dataset.drag;const Ee=ee.type==="pointerup"&&ee.timeStamp-ge.time<95?ge.velocity:0,B=Math.abs(ge.from-p)<.5?.45:.16;Z(p+Math.max(-B,Math.min(B,Ee*86)))}q()}a(n,"pointerdown",ee=>{!ee.isPrimary||ee.button!==0||(y={id:ee.pointerId,x:ee.clientX,y:ee.clientY,time:ee.timeStamp,from:p,moved:!1,velocity:0})}),a(n,"pointermove",N),a(n,"pointerleave",()=>{C=-1,q()}),a(window,"pointerup",oe),a(window,"pointercancel",oe),a(n,"lostpointercapture",oe),a(n,"click",ee=>{const ge=t.indexOf(ee.target.closest("button"));ge>=0&&Z(p+Ja(ge-p))}),a(n,"keydown",ee=>{!["ArrowRight","ArrowLeft","Home","End"].includes(ee.key)||y||(ee.preventDefault(),ee.key==="Home"||ee.key==="End"?Z(p+Ja((ee.key==="Home"?0:_i-1)-p),!0):Z(M+(ee.key==="ArrowRight"?1:-1),!0))}),a(i,"webglcontextlost",ee=>{ee.preventDefault(),l==null||l.dispose(),l=null,n.dataset.gl="false",q()}),a(i,"webglcontextrestored",()=>{c=!1,q()});const xe=new ResizeObserver(G);return xe.observe(n),G(),a(document,"visibilitychange",q),a(r,"change",q),{enable(ee){o=ee,o?q():(cancelAnimationFrame(u),u=0,C=-1,y&&(y=null,delete n.dataset.drag,M=Math.round(p),X(M)),p=M,L=A=null)},destroy(){s.abort(),xe.disconnect(),cancelAnimationFrame(u),l==null||l.dispose()}}}function lv({active:n,en:e}){const t=w.useRef(null),i=w.useRef(null),[r,s]=w.useState(0);return w.useEffect(()=>{const a=ov(t.current,s);return i.current=a,()=>a.destroy()},[]),w.useEffect(()=>{var a;(a=i.current)==null||a.enable(n)},[n]),d.jsxs("div",{className:"bc-library",children:[d.jsx("h2",{children:"Skill Hub"}),d.jsxs("div",{className:"bc-shelf",ref:t,role:"group","aria-label":e?"Choose a skill":"选择技能",inert:n?void 0:!0,children:[d.jsx("canvas",{"aria-hidden":"true"}),vi.map(([a,o,,l],c)=>d.jsx("button",{type:"button",tabIndex:r===c?0:-1,"aria-label":e?o:a,"aria-pressed":r===c,children:d.jsx("svg",{viewBox:"0 0 24 24",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.85",fill:"none","aria-hidden":"true",children:d.jsx("path",{d:l})})},o))]}),d.jsx("div",{className:"bc-skill-caption","aria-live":"polite","aria-atomic":"true",children:d.jsxs("div",{children:[d.jsx("strong",{children:vi[r][e?1:0]}),d.jsx("span",{children:vi[r][2]})]},r)})]})}const cv="/mimo_portfolio/assets/wallet-CFVuGyvd.webp",uv="/mimo_portfolio/assets/dex-D5Wezd9-.webp",dv="/mimo_portfolio/assets/bridge-CegQSIl6.webp",hv="/mimo_portfolio/assets/explorer-BOAvvkCT.webp",fv="/mimo_portfolio/assets/print-brand-BaotM0v-.webp",pv="/mimo_portfolio/assets/print-wallet-Du4OZEXN.webp",mv="/mimo_portfolio/assets/print-ecosystem-NzAeeGT0.webp",gv=Hx.replaceAll('fill="white"','fill="currentColor"'),Hu=()=>matchMedia("(prefers-reduced-motion: reduce)");function xv({en:n}){return d.jsxs(d.Fragment,{children:[d.jsxs("header",{className:"case-intro bc-identity",children:[d.jsx("h1",{tabIndex:-1,"aria-label":"BOTChain",dangerouslySetInnerHTML:{__html:gv}}),d.jsxs("div",{className:"bc-lede",children:[d.jsx("h2",{children:n?"A blockchain for AI agents":"为 AI 智能体设计的公链"}),d.jsx("p",{children:n?"Brand identity, web and interaction design":"品牌视觉、官网与交互设计"})]})]}),d.jsx("section",{className:"bc-brand bc-night",children:d.jsx(Ou,{scene:"glass",src:zx,alt:n?"Replay the BOTChain mark":"重播 BOTChain 标志动效"})})]})}function vv(){const n=w.useRef(null);return w.useEffect(()=>{const e=n.current,t=Hu(),i=e.closest(".bc-agent");let r=!1;function s(){if(!e.hasAttribute("src"))return;const c=e.src;e.removeAttribute("src"),e.load(),c.startsWith("blob:")&&URL.revokeObjectURL(c)}function a(){if(t.matches){s();return}r&&!document.hidden&&i.dataset.orb!=="hidden"?(e.hasAttribute("src")||(e.src=ol(Qx)),e.play().catch(()=>{})):e.pause()}const o=new IntersectionObserver(([c])=>{r=c.intersectionRatio>.08,a()},{threshold:[0,.09]}),l=new MutationObserver(a);return l.observe(i,{attributes:!0,attributeFilter:["data-orb"]}),o.observe(e),t.addEventListener("change",a),document.addEventListener("visibilitychange",a),()=>{l.disconnect(),o.disconnect(),t.removeEventListener("change",a),document.removeEventListener("visibilitychange",a),e.pause(),s()}},[]),d.jsx("div",{className:"bc-orb","aria-hidden":"true",children:d.jsx("video",{ref:n,width:"1440",height:"1240",loop:!0,muted:!0,playsInline:!0,preload:"metadata",poster:ev})})}function _v({en:n}){const e=w.useRef(null),[t,i]=w.useState(!1);return w.useEffect(()=>{const r=e.current,s=r.firstElementChild,a=matchMedia("(prefers-reduced-motion:reduce), (max-height:640px), (max-width:760px)");let o=0,l=!1,c=0;function u(){o=0;let v=1;if(!a.matches){const p=r.getBoundingClientRect(),M=(c-p.top)/Math.max(1,p.height-s.offsetHeight),_=Math.min(1,Math.max(0,(M-.05)/.56));v=_*_*(3-2*_),s.style.setProperty("--reveal",v.toFixed(4))}const g=a.matches||v<.65?"visible":"hidden";r.dataset.orb!==g&&(r.dataset.orb=g),i(l&&v>.38)}function h(){o||(o=requestAnimationFrame(u))}function f(){c=parseFloat(getComputedStyle(s).top)||0,h()}const m=new IntersectionObserver(([v])=>{l=v.isIntersecting&&v.intersectionRatio>=.35,h()},{threshold:[0,.35],rootMargin:"0px 0px -72px"});m.observe(s.querySelector(".bc-hub"));const x=new ResizeObserver(f);return x.observe(r),x.observe(s),window.addEventListener("scroll",h,{passive:!0}),window.addEventListener("resize",f),a.addEventListener("change",f),f(),()=>{m.disconnect(),x.disconnect(),cancelAnimationFrame(o),window.removeEventListener("scroll",h),window.removeEventListener("resize",f),a.removeEventListener("change",f)}},[]),d.jsx("section",{ref:e,className:"bc-agent bc-night","aria-label":"Agent OS",children:d.jsxs("div",{className:"bc-agent-stage",children:[d.jsxs("div",{className:"bc-agent-intro",children:[d.jsxs("div",{className:"bc-agent-copy",children:[d.jsx("span",{children:"BOTCHAIN AGENT OS"}),d.jsx("h2",{children:n?d.jsxs(d.Fragment,{children:["Composable on-chain",d.jsx("br",{}),"skills for AI agents"]}):d.jsxs(d.Fragment,{children:["让 AI AGENT",d.jsx("br",{}),"拥有可组合的链上能力"]})}),d.jsx("p",{children:n?"Connect once to bring MCP, payments, a wallet, identity and skills to your agent.":"一次接入 BOT Chain，把 MCP、支付、钱包、身份与 Skills 模块化装进你的 Agent。"})]}),d.jsx(vv,{})]}),d.jsx("figure",{className:"bc-hub","aria-label":"Skill Hub",children:d.jsx(lv,{active:t,en:n})})]})})}const Qa=[[cv,"BO Wallet","管理账户与资产","Manage accounts and assets"],[uv,"BDEX","兑换链上资产","Swap assets on-chain"],[dv,"BOT Bridge","在不同网络间转移资产","Move assets between networks"],[hv,"Explorer","查询区块与交易记录","Look up blocks and transactions"]];function yv({en:n}){const[e,t]=w.useState(0),i=w.useRef(null),r=w.useRef(null);w.useEffect(()=>{const a=i.current,o=Hu();let l=!1,c,u=!1;function h(){clearInterval(c),l&&!u&&!o.matches&&!document.hidden&&(c=setInterval(()=>t(M=>(M+1)%Qa.length),3400))}const f=()=>{u=!0,h()},m=M=>{M.pointerType==="mouse"&&f()},x=a.parentElement,v=x.querySelector(".bc-list");v.addEventListener("pointermove",m,{once:!0});const g=new IntersectionObserver(([M])=>{l=M.intersectionRatio>.49,h()},{threshold:[.5]});g.observe(a),o.addEventListener("change",h),document.addEventListener("visibilitychange",h);const p=["pointerdown","focusin","click"];return p.forEach(M=>x.addEventListener(M,f)),()=>{clearInterval(c),g.disconnect(),v.removeEventListener("pointermove",m),p.forEach(M=>x.removeEventListener(M,f)),o.removeEventListener("change",h),document.removeEventListener("visibilitychange",h)}},[]);function s(a){const o=r.current;if(r.current=null,!o)return;const l=a.clientX-o.x,c=a.clientY-o.y;Math.abs(l)<30||Math.abs(l)<Math.abs(c)||t(u=>(u+(l<0?1:3))%4)}return d.jsx("section",{className:"bc-family","aria-label":n?"Products":"产品家族",children:d.jsxs("div",{className:"bc-products",children:[d.jsx("div",{className:"bc-list",children:Qa.map(([,a,o,l],c)=>d.jsxs("button",{type:"button","aria-pressed":c===e,onClick:()=>t(c),onPointerMove:u=>{u.pointerType==="mouse"&&e!==c&&t(c)},children:[d.jsx("span",{children:a}),d.jsx("small",{children:n?l:o})]},a))}),d.jsx("div",{className:"bc-object",ref:i,onPointerDown:a=>{r.current={x:a.clientX,y:a.clientY},a.currentTarget.setPointerCapture(a.pointerId)},onPointerUp:s,onPointerCancel:()=>r.current=null,children:Qa.map(([a,o],l)=>d.jsx("img",{src:a,alt:o,loading:"lazy","aria-hidden":l!==e,draggable:"false"},o))})]})})}function Mv({en:n}){const e=w.useRef(null);return w.useEffect(()=>{const t=new IntersectionObserver(([i])=>{i.intersectionRatio>.16&&(i.target.classList.add("bc-hung"),t.disconnect())},{threshold:[.17]});return t.observe(e.current),()=>t.disconnect()},[]),d.jsx("section",{ref:e,className:"bc-prints bc-night","aria-label":n?"Brand posters":"品牌海报",children:[[fv,"AI-Native Layer 1"],[pv,"BO Wallet"],[mv,"BOT Chain Ecosystem Weekly Report"]].map(([t,i])=>d.jsx("figure",{children:d.jsx("img",{src:t,loading:"lazy",alt:i})},i))})}function Sv({en:n}){return d.jsxs("article",{className:"bc-story",lang:n?"en":"zh-CN",children:[d.jsx(xv,{en:n}),d.jsx(_v,{en:n}),d.jsx(Jx,{en:n}),d.jsx(yv,{en:n}),d.jsx(Bx,{en:n}),d.jsx(Mv,{en:n})]})}const bv=["M0 299.791V228.551C0 222.039 2.52034 215.785 7.0239 211.122C16.6515 201.152 32.4992 201.048 42.2544 210.891L107.349 276.572C109.366 278.607 109.366 281.905 107.349 283.939L90.1274 301.316C88.1112 303.351 84.8423 303.351 82.8261 301.316L39.2556 257.353C37.6294 255.713 34.8488 256.875 34.8488 259.195V299.791C34.8488 302.668 32.5374 305 29.686 305H5.16279C2.31146 305 0 302.668 0 299.791Z","M55.2786 201.893C52.0262 198.611 54.3296 193 58.9292 193H105.837C108.689 193 111 195.332 111 198.209V222.953C111 225.831 108.689 228.163 105.837 228.163H83.4525C82.0832 228.163 80.77 227.614 79.8018 226.637L55.2786 201.893Z","M321.78 282.942L341.951 304.201H296.526L272.093 275.256H219.945V304.201H186V248.274H281.44C291.935 248.274 300.134 243.531 300.134 236.009C300.134 227.505 293.083 223.253 281.44 223.253H186L208.138 194.799H278.652C303.578 194.799 335.063 202.648 335.063 233.883C335.063 250.89 324.404 264.954 306.366 268.551C310.137 271.331 314.237 275.256 321.78 282.942Z","M388.266 276.074H481.574L459.764 304.201H354.157V194.799H481.246L459.272 223.253H388.266V236.336H475.179L455.664 261.192H388.266V276.074Z","M604.343 306C600.08 306 595.98 305.019 590.732 300.113L523.498 239.933V304.201H492.669V213.441C492.669 198.887 501.524 193 511.199 193C515.299 193 519.399 193.981 524.81 198.887L592.044 259.067V194.799H623.038V285.395C623.038 299.949 614.182 306 604.343 306Z","M812.399 304.201H684.818L705.316 276.074H732.866C739.425 276.074 747.133 276.074 752.38 276.401C749.428 272.476 744.837 265.771 741.229 260.538L721.551 231.593L670.059 304.201H629.883L700.233 205.265C704.824 198.887 711.548 193 722.207 193C732.374 193 739.097 198.397 743.853 205.265L812.399 304.201Z","M921.216 276.074H1006.16L984.187 304.201H887.271V194.799H921.216V276.074Z","M1186.01 304.201H1058.43L1078.93 276.074H1106.48C1113.04 276.074 1120.74 276.074 1125.99 276.401C1123.04 272.476 1118.45 265.771 1114.84 260.538L1095.16 231.593L1043.67 304.201H1003.49L1073.84 205.265C1078.44 198.887 1085.16 193 1095.82 193C1105.99 193 1112.71 198.397 1117.47 205.265L1186.01 304.201Z","M1321.92 247.946C1331.43 250.726 1339.14 259.23 1339.14 272.313C1339.14 290.465 1329.13 304.201 1294.53 304.201H1198.11V237.644H1295.19C1300.11 237.644 1304.7 235.845 1304.7 230.285C1304.7 224.889 1299.94 223.253 1295.19 223.253H1198.11L1221.07 194.799H1293.71C1319.95 194.799 1336.84 204.938 1336.84 225.052C1336.84 237.971 1329.46 245.166 1321.92 247.946ZM1294.7 261.029H1232.22V276.074H1294.7C1302.07 276.074 1305.19 273.457 1305.19 268.388C1305.19 263.645 1302.07 261.029 1294.7 261.029Z","M1398.15 238.462H1457.84C1484.57 238.462 1499 248.437 1499 268.388C1499 290.792 1485.39 304.201 1451.94 304.201H1349.77L1371.58 276.074H1454.56C1462.6 276.074 1466.2 273.784 1466.2 268.061C1466.2 262.501 1462.6 260.211 1454.56 260.211H1394.87C1366.66 260.211 1353.71 247.619 1353.71 228.813C1353.71 208.208 1367.48 194.799 1400.77 194.799H1496.05L1474.24 223.253H1398.15C1390.28 223.253 1386.51 225.216 1386.51 230.776C1386.51 236.336 1390.28 238.462 1398.15 238.462Z"],zu={logo:bv},wv="/mimo_portfolio/assets/flip-tiles-DzPgg89F.png";function Ev(n,e,t,i,r=!1){const{sin:s,abs:a,min:o,max:l,exp:c,PI:u,round:h,sqrt:f,floor:m}=Math,x=K=>o(1,l(0,K)),v=(K,_e,Me)=>K+(_e-K)*Me,g=(K,_e,Me)=>{const Se=x((Me-K)/(_e-K));return Se*Se*(3-2*Se)},p=K=>c(-K*K),M=K=>{const _e=s(K*19.452+3.71)*39281.1;return _e-m(_e)},_=r?912:1280,y=800,L=_/2,A=356,C=Math.SQRT1_2,R=n.getContext("2d",{alpha:!1}),b=n.width/_,E=n.height/y,k=i.map(K=>new Path2D(K)),O=(K,_e,Me,Se,Ie,Te,Ue=1)=>{if(Ue<.001)return;K.save(),K.translate(_e,Me),K.scale(Se,Ie);const $=K.createRadialGradient(0,0,0,0,0,1);$.addColorStop(0,Te),$.addColorStop(1,"transparent"),K.fillStyle=$,K.globalAlpha*=Ue,K.fillRect(-1,-1,2,2),K.restore()},G=(K,_e,Me,Se)=>{const Ie=K.createLinearGradient(_e[0],_e[1],Me[0],Me[1]);for(const[Te,Ue]of Se)Ie.addColorStop(Te,Ue);return Ie};function q(K,_e,Me,Se,Ie,Te,Ue,$=0,we=500){K.save(),K.font=we+" "+Ie+"px Montserrat, sans-serif",K.textAlign=Ue,K.fillStyle=Te,"letterSpacing"in K&&(K.letterSpacing=$+"px"),K.textBaseline="middle",K.fillText(_e,Me,Se),K.restore()}const X=e(n.width,n.height);{const K=X.getContext("2d");K.scale(b,E);const _e=.42262,Me=.90631,Se=(_*_e+y*Me)*.5;K.fillStyle=G(K,[L-_e*Se,y/2-Me*Se],[L+_e*Se,y/2+Me*Se],[[0,"#10040f"],[.5,"#08020b"],[1,"#09020b"]]),K.fillRect(0,0,_,y),O(K,_*.48,y*.88,_*.55*.78,y*.55*.78,"#62122f20");const Ie=_*(r?.055:.04),Te=_*(r?.3:.2)/1500;K.save(),K.translate(Ie,.06*y),K.scale(Te,Te),K.translate(0,-192),k.forEach((Re,Ce)=>{K.fillStyle=Ce<2?"#ff3986":"#fff",K.fill(Re)}),K.restore();const Ue="RENA / USDT",$=r?22:15.872,we=.06*y+Te*58,fe=.035*$;K.font="550 "+$+"px Montserrat, sans-serif",K.letterSpacing=fe+"px";const ye=_-Ie-K.measureText(Ue).width-.95*$;q(K,Ue,_-Ie,we,$,"white","right",fe,550),O(K,ye,we,$*1.32,$*1.32,"#ff487e",.43),K.beginPath(),K.arc(ye,we,$*.3,0,2*u),K.fillStyle="#ff3986",K.fill()}const Z=6,Q=48,N=21,oe=r?.26:.21,xe=_*(1-2*oe),ee=.0085*_,ge=(oe+.04*(1-2*oe))*_,Ee=(oe+.27*(1-2*oe))*_,z=(r?.411:.401)*_,B=K=>K>N?v(Ee,ge,(K-N)/(Q-N)):v(Ee,z,(N-K)/(N-Z));function D(K){const _e=o(K,_-K);return h(_e<Ee?v(21,48,x((Ee-_e)/(Ee-ge))):v(21,6,x((_e-Ee)/(z-Ee))))}const P=r?721:729,se=r?14.6:12.8,ve=(K,_e,Me)=>"rgb("+h(K)+","+h(_e)+","+h(Me)+")";function V(K){const _e=h(K.b),Me=h(K.a),Se=l(K.left,K.right),Ie=_*(r?.055:.04),Te=r?22.35:13.44,Ue=r?688:711,$=r?730:743,we=r?37.4:29.18,fe=B(K.b),ye=_-B(K.a);for(let Ce=0;Ce<=xe/ee;Ce++){const ke=Ce*ee/xe,Ve=_*oe+Ce*ee,tt=Ve<L?K.left:K.right,We=(Ve-(Ve<L?fe:ye))/ee;if(a(We)<.61)continue;const lt=p(We/3.5)*tt,Rt=x((.31-o(ke,1-ke))/.12);if(Rt+lt<.002||o(Ve,_-Ve)>z+1)continue;const rn=se*(1+lt*1.1),sn=(r?1.8:1)+lt*.85;R.fillStyle="rgba(255,"+h(198-105*lt)+","+h(219-59*lt)+","+o(1,.4*Rt*(1-.37*(Se-tt))+.72*lt)+")",R.fillRect(Ve-sn/2,P-rn/2,sn,rn)}for(const Ce of[fe,ye]){const ke=Ce<L?K.left:K.right,Ve=r?4.7:3.07,tt=se*(1+1.12*ke),We=o(1,.64+.36*ke+.24*a((Ce<L?K.b:K.a)-21)/27);O(R,Ce,P-8,46,38,"#ff1063",.45*ke),R.fillStyle="rgba(255,59,142,"+We+")",R.fillRect(Ce-Ve*.5,P-tt/2,Ve,tt)}const Re=[["Bid",(1-_e/1e5).toFixed(5),"left",Ie,K.left],["Spread",((_e+Me)/10).toFixed(1)+" bps","center",L,Se],["Ask",(1+Me/1e5).toFixed(5),"right",_-Ie,K.right]];for(const[Ce,ke,Ve,tt,We]of Re){const lt=Ve==="center",rn=tt+(lt?0:Ve==="left"?1:-1)*we*1.95;R.save(),R.globalAlpha=1-.45*(Se-We),O(R,rn,$,we*4.6,we*1.95,"#fe1767",We*(lt?.2:.15));const sn=We?ve(209+46*We,189-67*We,202-29*We):"#d1bdca",Ut=lt?ve(255,114+80*We,170+46*We):"#fff";q(R,Ce,tt,Ue-3*We,Te*(1+.09*We),sn,Ve,Te*.01,500+h(192*We));const rt=lt?r?.035:.105:r?.07:.115;q(R,ke,tt,$+1.5*We,we*(1+rt*We),Ut,Ve,-we*.04,500+h(205*We)),R.restore()}}const te=21.3,Y=[{id:-1,path:k[0],cols:19.5,rows:18,u:0,v:203.55,w:108.87,h:101.45,x:L-221.6,y:573-18*te},{id:1,path:k[1],cols:10,rows:6,u:53.75,v:193,w:57.25,h:35.163,x:L-4,y:146}],ne=e(_,y).getContext("2d",{willReadFrequently:!0}),S=(K,_e)=>{K.translate(_e.x,_e.y),K.scale(_e.cols*te/_e.w,_e.rows*te/_e.h),K.translate(-_e.u,-_e.v)};for(const K of Y)ne.save(),S(ne,K),ne.fillStyle=K.id<0?"#ff0000":"#0000ff",ne.fill(K.path),ne.restore(),K.cells=[];{const K=X.getContext("2d");for(const _e of Y)K.save(),K.setTransform(b,0,0,E,0,0),S(K,_e),K.fillStyle="#030007",K.shadowColor="#000000de",K.shadowBlur=12*b,K.shadowOffsetY=5*E,K.fill(_e.path),K.restore()}const j=ne.getImageData(0,0,_,y).data;function W(K,_e){const Me=4*(m(K)+m(_e)*_);return K<0||_e<0||K>=_||_e>=y||j[Me+3]<50?0:j[Me]>120?-1:1}function J(K,_e){const Me=K-L,Se=_e-A,Ie=(Me-Se)*C-95.4,Te=(Me+Se)*C,Ue=W(K,_e);if(Ue){const $=x((Ie*Ue-32)/(Ue<0?291:136));return{part:Ue,n:h(v(Z,Q,$))}}return a(Ie)<42&&a(Te)<141?{part:0,n:h(v(Z,Q,x((Te+170)/243)))}:null}for(const K of Y){const _e=K.id<0;for(let Me=0;Me<K.rows;Me++)for(let Se=0;Se<K.cols;Se++){const Ie=_e?34.8488/K.w*K.cols:6,Te=Ve=>Ve<=6?Ve*Ie/6:Ie+(Ve-6)*(K.cols-Ie)/(K.cols-6),Ue=(Te(Se+1)-Te(Se))*te,$=K.x+Te(Se)*te,we=K.y+Me*te;if(![.055,.5,.945].some(Ve=>[.055,.5,.945].some(tt=>W($+Ue*Ve,we+te*tt)===K.id)))continue;const fe=M(Me*43+Se+87*K.id),ye=M(100+Se*331+Me),Re=_e?Me-Se+2:Se-Me,Ce=x(_e?(19-Re)/24:(9-Re)/9),ke=x(.48*($-L+220)/440+.58*(we-145)/430);K.cells.push({x:$,y:we,width:Ue,row:Re,order:Ce,ambient:ke,r:fe,s:ye,wobble:(fe-.5)*1.64+(ye-.5)*.58,angle:null})}}function H(K,_e){const Me=(K-N)/27;return _e?2.5-1.49*Me-1.6*Me**3-7.87*Me**7-7.35*o(0,Me):5.5-4.7*Me-2.65*Me**3}let F=null,ue=[];function I(K,_e){if(!K||K.kind==="ruler"||K.kind==="quote"){F=null;return}const{x:Me,y:Se}=K,Ie=F&&(F.kind==="mark"||_e-F.stamp>=0&&_e-F.stamp<105),Te=Ie?F:K;let Ue=K.kind==="mark"||Te.kind==="mark";if(!Ue&&Ie&&l(Te.x,Me)>L-230&&o(Te.x,Me)<L+230&&l(Te.y,Se)>144&&o(Te.y,Se)<574){const $=Math.ceil(Math.hypot(Me-Te.x,Se-Te.y)/9);for(let we=1;we<$;we++)if(W(v(Te.x,Me,we/$),v(Te.y,Se,we/$))){Ue=!0;break}}if(Ue){const $=Me-Te.x,we=Se-Te.y;ue.push({x:Te.x,y:Te.y,u:$,v:we,inv:1/($*$+we*we||1)})}F={x:Me,y:Se,stamp:_e,kind:K.kind}}function T(){let K=!1;for(const _e of Y)for(const Me of _e.cells){const Se=Me.x+Me.width/2,Ie=Me.y+te/2;let Te=1/0;for(const fe of ue){const ye=Se-fe.x,Re=Ie-fe.y,Ce=x((ye*fe.u+Re*fe.v)*fe.inv),ke=ye-Ce*fe.u,Ve=Re-Ce*fe.v;Te=o(Te,ke*ke+Ve*Ve)}const Ue=f(Te)/te;if(Ue>=3.02)continue;const $=Ue<1.86+.24*Me.r,we=$?.383-.052*Ue+.035*Me.s:.057*(1-g(1.9,3.02,Ue));Me.wake=l(Me.wake||0,we),$&&(K=!0)}return ue.length=0,K}function ie(K,_e,Me){const{x:Se,y:Ie,row:Te}=K,Ue=+(Te>(_e?2.5:5.5)),$=+(Se-L+Ie-A<1);return Me===0?Ue:Me===1?1-Ue:Me===2?$:1-$}function ce(K,_e,Me){const Ie=m(Me/2.06)%4,Te=Me%2.06,Ue=x((K.x-L+221)/411),$=x((K.y-146)/407),fe=.36+(Ie===0?Ue*.64+$*.36:Ie===1?1-$:Ie===2?(1-Ue)*.46+$*.54:Ue)*.98+.073*K.r;return v(ie(K,_e,Ie),ie(K,_e,(Ie+1)%4),g(fe,fe+.242+.036*K.s,Te))}let de="intro",he=0,Ne=0,Pe="intro",Fe=!1;function je(K,_e,Me,Se){let Ie=!1;const Te=K<1.8,Ue=!Se;Te&&(Ne=0,F=null,ue.length=0);const $=ue.length&&T(),we=Te?"intro":(Me==null?void 0:Me.mode)||"scale";if(we!==de||we==="idle"&&$){he=0;for(const ke of Y)for(const Ve of ke.cells)Ve.origin=Ve.angle,Ve.fromOpening=de==="intro",(we==="intro"||we==="scale")&&(Ve.wake=0);Pe=de,de=we}he+=Se;const fe=de==="idle"&&!Ue;fe&&(he>.38&&(Ne+=Se),Ie=!0);const ye=de==="brush",Re=Me==null?void 0:Me.tip,Ce=Te?g(-.32,.16,K):1;for(const ke of Y){const Ve=ke.id<0,tt=de!=="scale"?0:Ve?_e.left:_e.right,We=de!=="scale"?0:Ve?_e.right:_e.left,lt=Ve?_e.b:_e.a,Rt=l(0,We-tt),rn=H(Te?21:lt,Ve)+(Ve?30:14)*Rt,sn=Ve?2.06:1.55;R.save(),S(R,ke),R.fillStyle="rgba(1,0,3,"+.92*Ce+")",R.fill(ke.path),R.clip(ke.path),R.setTransform(b,0,0,E,0,0);for(let Ut=ke.cells.length-1;Ut>=0;Ut--){const rt=ke.cells[Ut],{x:Fn,y:Dn,width:an,row:pr,order:on,ambient:wi,r:_t,s:Wr,wobble:Zr}=rt;ye||(rt.inside=!1,rt.kick=0);const qr=pr+Zr-rn,U=+(pr+.35*Zr>rn),le=g(-sn,sn,qr),me=le<.5?le*(.56+.11*_t):1-(1-le)*(.47+.15*_t);let pe=Te?U:v(U,me,tt);if(ye||fe){const Ye=ye&&Re?Math.hypot(Fn+an*.5-Re.x,Dn+te*.5-Re.y)/te:1/0,He=(Re==null?void 0:Re.part)===0?2.6:1.86+.24*_t,bt=Ye<He,Je=bt?1-.075*g(.55,He,Ye):.19*(1-g(He,He+1,Ye)),wt=Ue?0:rt.wake||0;rt.wake=l(0,wt-Se),rt.wake>0&&(Ie=!0);const Un=g(0,.195,wt),Et=l(Je,Un);if(ye){const qt=g(.075*on+.048*_t,.176+.09*on+.028*Wr,he);pe=Ue?Number(bt):l(Et,(rt.origin||0)*(1-qt)),bt&&!rt.inside&&rt.angle>.76&&!Ue&&(rt.kick=.17),rt.kick>0&&!Ue&&(rt.kick=l(0,rt.kick-Se),pe*=1-.59*s(u*rt.kick/.17)**2,Ie=!0),rt.inside=bt,he<.3&&!Ue&&(Ie=!0)}else{const qt=ce(rt,Ve,Ne),at=.36+.36*on+.08*_t,jt=g(at,at+.235,he),$n=Pe==="scale"||rt.fromOpening,It=(rt.origin??qt)*($n?1:1-g(.035,.26+.064*_t,he));pe=rt.fromOpening?qt:l(Et,v(It,qt,jt))}}let ae=pe,Le=1;if(Te){const Ye=K-.44*on-.065*_t;Le=.59+.41*g(-.04,.18,Ye);const He=g(-.01,.265,Ye),bt=.047+.055*Wr,Je=(1-on)*.46+.06*_t,wt=g(.875+Je,1.198+Je,K);ae=v(v(bt,1,He),pe,wt)}else if(rt.angle!=null&&Se>0){const Ye=pe-rt.angle,He=Se*(ye?11.9+2.1*_t:7.1+1.8*_t);a(Ye)>He&&(ae=rt.angle+Math.sign(Ye)*He,Ie=!0)}rt.angle=ae;const Oe=ae>.5,Be=s(u*ae),ze=ye&&Re?p((Fn+an/2-Re.x)/42)*p((Dn+te/2-Re.y)/42):0,qe=Ve?.98-.51*wi+.07*_t:.99-.44*wi+.06*_t,Xe=Oe?1.02-.16*wi+.039*_t:qe,Ge=1-.34*p((qr+1.64)/1.25)*tt,Ke=h(120*(ae+ze*(.064*(1-g(.01,.21,ae))-.028*g(.8,.99,ae)))),nt=te*(1+.03*Be),it=(nt-te)/2,yt=Be*2.62+ze*.94;if(Be>.08&&(R.globalAlpha=.59*Be*Le,R.fillStyle="#020006",R.fillRect(Fn+.42,Dn+te*.68,an-.84,te*.32+Be*5)),R.globalAlpha=x(Le*(Xe+.09*ze+.134*Be)*Ge*Ce),Be>.08){const Ye=Be*(_t-.58)*.32;R.save(),R.translate(Fn+te*.5,Dn+te*.5-yt),R.rotate(Ye),R.drawImage(t.tiles,Ke%11*72,m(Ke/11)*72,72,72,-nt/2,-nt/2,an+2*it,nt),R.restore()}else R.drawImage(t.tiles,Ke%11*72,m(Ke/11)*72,72,72,Fn-it,Dn-it-yt,an+2*it,nt)}R.globalAlpha=Ce,S(R,ke),R.lineWidth=.21,R.strokeStyle=G(R,[ke.u,ke.v],[ke.u+ke.w*.45,ke.v+ke.h*.76],[[0,"#fbdeedce"],[.24,"#f6c6e674"],[.65,"#35112031"],[1,"#10000888"]]),R.stroke(ke.path),R.restore()}return Ie}function Ae(K,_e,Me,Se=0){const Ie=K<1.8,Te=6+42*g(.025,.78,K)-27*g(.875,1.58,K),Ue=g(-.05,.19,K)*(1-g(1.2,1.73,K)),$=Ie||!Me?{a:Te,b:Te,left:Ue,right:Ue}:Me,we=!Ie&&de==="idle"&&(_e==null?void 0:_e.mode)==="idle"&&Se>0&&!ue.length&&he>1.2&&Ne%2.06>1.72&&Ne%2.06+Se<2.05;if(we&&Fe)return Ne+=Se,he+=Se,!0;Fe=we,R.setTransform(1,0,0,1,0,0),R.drawImage(X,0,0),R.setTransform(b,0,0,E,0,0);const fe=($.a+$.b)/96;return O(R,L,y*.55,440,438,"#740824",.047*fe),O(R,L+($.right-$.left)*8,y*.785,184,24,"#f60e6b",.12+.14*fe),V($),je(K,$,Ie?null:_e,Se)}return{render:Ae,hit:W,region:J,readScale:D,sweep:I,W:_,H:y}}function Vu({className:n=""}){return d.jsx("svg",{viewBox:"0 192 1500 116",className:n,role:"img","aria-label":"Rena Labs",children:zu.logo.map((e,t)=>d.jsx("path",{fill:t<2?"var(--accent,currentColor)":"currentColor",d:e},t))})}function Av(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function Cv(n,e,t){const i=n.querySelector("canvas"),r=n.querySelector("button"),s=[...n.querySelectorAll("[role=slider]")],a=new AbortController,o=(V,te,Y)=>V.addEventListener(te,Y,{signal:a.signal});let l=!1;const c=matchMedia("(prefers-reduced-motion:reduce)"),u=1.8,h={a:21,b:21},f={x:0,y:0,a:0,mode:"idle",tip:null},m={x:0,y:0,a:0},x=[[-1,"left","b"],[1,"right","a"]],v={...h,left:0,right:0},g={...v};let p={...h},M=c.matches?u:0,_=M<u,y=0,L=null,A,C,R,b=!1;function E(){const V=n.getBoundingClientRect(),te=Math.min(2200/Math.max(V.width,1),Math.max(1.5,Math.min(3,devicePixelRatio||1))),Y=Math.round(V.width*te),ne=Math.round(V.height*te);!Y||!ne||A&&i.width===Y&&i.height===ne||(i.width=Y,i.height=ne,A=Ev(i,Av,{tiles:e},zu.logo,Y/ne<1.4),C=null,L=null,clearTimeout(R),b=!1,f.mode="idle",f.tip=null,f.a=m.a=0,n.style.cursor="",Object.assign(v,p,{left:0,right:0}),Object.assign(g,v),A.render(M,f,v),n.dataset.painted="",G())}function k(){const{b:V,a:te}=p,Y=[(1-V/1e5).toFixed(5),((te+V)/10).toFixed(1),(1+te/1e5).toFixed(5)];s.forEach((ne,S)=>{ne.setAttribute("aria-valuenow",Y[S]),ne.setAttribute("aria-valuetext",Y[S]+(S===1?" bps":" USDT"))})}function O(){const V=M===u;t(_?0:V?2:1),V&&k()}function G(){!y&&l&&!document.hidden&&(y=requestAnimationFrame(q))}function q(V){y=0;const te=L===null?1/60:Math.min(.09,Math.max(0,(V-L)/1e3));if(!l||document.hidden||!A)return;_&&(M=Math.min(u,M+(L===null?0:te)),M===u&&(_=!1,O())),L=V;let Y=!1;function ne(j,W,J,H,F){const ue=W[J]-j[J];ue!==0&&(c.matches||Math.abs(ue)<F?j[J]=W[J]:(j[J]+=ue*(1-Math.exp(-H*te)),Y=!0))}for(const[,j,W]of x)ne(v,g,W,b?20:16,.008);for(const j of["left","right"])ne(v,g,j,g[j]?21:13,.005);ne(f,m,"a",m.a?21:13,.006);for(const j of["x","y"])ne(f,m,j,38,.1);const S=A.render(M,f,v,c.matches?0:Math.max(1e-4,te));_||Y||S?G():L=null}function X(V,te=p,Y=null,ne=!1){clearTimeout(R),b=ne,f.mode=Y?"brush":V===null?"idle":"scale",f.tip=Y,f.mode==="scale"&&(A==null||A.sweep(null)),Object.assign(g,te,{left:V===-1||V===0?1:0,right:V===1||V===0?1:0}),Y?(f.a||(f.x=Y.x,f.y=Y.y),Object.assign(m,{x:Y.x,y:Y.y,a:1})):m.a=0,G()}function Z(){n.style.cursor="",X(null)}function Q(){clearTimeout(R),M===u&&(M=0,p={...h},f.mode="idle",f.tip=null,f.a=m.a=0,Object.assign(v,p,{left:0,right:0}),Object.assign(g,v),n.style.cursor=""),_=!_,L=null,O(),G()}const N=V=>Math.max(6,Math.min(48,Math.round(V)));function oe(V,te){return{b:V<=0?N(te):p.b,a:V>=0?N(te):p.a}}function xe(V,te,Y){return{b:N(Y.b+(V===1?0:V===-1?-te:te)),a:N(Y.a+(V===-1?0:te))}}function ee(V){const te=V<0?p.b:V>0?p.a:p.a===21&&p.b===21?21:0;return oe(V,te===21?48:21)}function ge(V,te){p={...te},k(),X(V)}function Ee(V){const te=i.getBoundingClientRect(),Y=(V.clientX-te.left)*A.W/te.width,ne=(V.clientY-te.top)*A.H/te.height,S=Y/A.W,j={x:Y,y:ne,u:S};if(M!==u)return{...j,kind:"empty"};if(ne>=A.H*(1-Math.max(.17,44/te.height))){const J=Math.min(S,1-S),H=S<.5?-1:1;return J<(A.W===912?.24:.188)?{...j,kind:"quote",part:H}:J<(A.W===912?.42:.41)?{...j,kind:"ruler",part:H}:{...j,kind:"quote",part:0}}const W=A.region(Y,ne,p);return W?{...j,kind:"mark",...W}:{...j,kind:"empty"}}function z(V){if(V.kind==="empty"){Z();return}const te=V.part;V.kind==="mark"?(n.style.cursor="pointer",X(te,oe(te,V.n),V,!0)):V.kind==="ruler"?(n.style.cursor="ew-resize",X(te,oe(te,A.readScale(V.x)),null,!0)):(n.style.cursor="ew-resize",X(te))}function B(V){const{part:te,kind:Y,origin:ne,initial:S}=C;let j;if(Y==="quote"){const W=V.u-ne.u;j=xe(te,Math.round(W*174),S)}else{const W=te<0?Math.min(V.x,A.W/2):Math.max(V.x,A.W/2);j=oe(te,A.readScale(W))}C.value=j,X(te,j,null,!0)}o(n,"pointerdown",V=>{if(!V.isPrimary||V.button!==0||!A)return;const te=Ee(V);C={id:V.pointerId,kind:te.kind,part:te.part,origin:te,initial:{...p},moved:!1},n.setPointerCapture(V.pointerId),M===u&&(A.sweep(null),A.sweep(te,V.timeStamp),z(te)),te.kind==="ruler"&&B(te)}),o(n,"pointermove",V=>{var Y;if(!V.isPrimary||!A||M!==u)return;const te=Ee(V);if(!C||C.kind==="mark"||C.kind==="empty"){const ne=(Y=V.getCoalescedEvents)==null?void 0:Y.call(V);if((ne==null?void 0:ne.length)>1)for(const S of ne)A.sweep(Ee(S),S.timeStamp);A.sweep(te,V.timeStamp)}if(C){if(C.id!==V.pointerId)return;if(Math.hypot(te.x-C.origin.x,te.y-C.origin.y)>6&&(C.moved=!0),C.kind==="ruler"||C.kind==="quote"&&C.moved){B(te);return}if(C.kind!=="mark"){C.kind==="empty"&&C.moved&&z(te);return}if(te.kind!=="mark"){Z();return}}z(te)}),o(n,"pointerup",V=>{if(!C||C.id!==V.pointerId)return;const te=C,Y=Ee(V);Math.hypot(Y.x-te.origin.x,Y.y-te.origin.y)>6&&(te.moved=!0),te.kind==="quote"||te.kind==="ruler"?((te.kind==="ruler"||te.moved)&&B(Y),ge(te.part,te.value||ee(te.part)),(V.pointerType!=="mouse"||Y.kind==="empty")&&(R=setTimeout(Z,420))):te.kind==="empty"&&!te.moved?Q():(te.kind==="mark"||te.kind==="empty"&&te.moved)&&V.pointerType!=="mouse"&&(R=setTimeout(Z,520)),C=null});function D(){C=null,A==null||A.sweep(null),Z()}o(n,"lostpointercapture",V=>{C&&C.id===V.pointerId&&D()}),o(n,"pointercancel",D),o(n,"pointerleave",V=>{!C&&V.pointerType==="mouse"&&M===u&&D()}),o(r,"click",V=>{V.detail===0&&Q()}),s.forEach((V,te)=>{const Y=te-1;o(V,"focus",()=>{!C&&M===u&&X(Y)}),o(V,"blur",()=>{C||Z()}),o(V,"keydown",ne=>{const S=ne.key,j=ne.shiftKey?5:1;let W;if(S==="ArrowLeft"||S==="ArrowDown")W=xe(Y,-j,p);else if(S==="ArrowRight"||S==="ArrowUp")W=xe(Y,j,p);else if(S==="Home"||S==="End")W=oe(Y,S==="Home"==(Y===-1)?48:6);else if(S===" "||S==="Enter")W=ee(Y);else return;ne.preventDefault(),ge(Y,W)})}),o(n,"keydown",V=>{M===u&&V.key==="Escape"&&(p.a!==h.a||p.b!==h.b||C)&&(V.stopPropagation(),D(),ge(null,h))}),o(window,"blur",D);function P(){L=null,!l||document.hidden?(cancelAnimationFrame(y),y=0,D()):G()}o(document,"visibilitychange",P),o(c,"change",V=>{V.matches&&(_=!1,M=u,O()),G()});const se=new ResizeObserver(E),ve=new IntersectionObserver(([V])=>{l=V.intersectionRatio>=.28,P()},{threshold:[0,.28]});return O(),E(),se.observe(n),ve.observe(n),()=>{a.abort(),se.disconnect(),ve.disconnect(),clearTimeout(R),cancelAnimationFrame(y)}}const Tv=[["bid","Bid","模拟买价","0.99952","0.99994"],["spread","Spread","模拟点差","1.2","9.6"],["ask","Ask","模拟卖价","1.00006","1.00048"]];function Rv({en:n}){const e=w.useRef(null),[t,i]=w.useState(0),r=w.useId(),s=w.useId();return w.useEffect(()=>{const a=e.current,o=new Image;o.src=wv;let l=!1,c;return Promise.all([o.decode(),document.fonts.load("500 24px Montserrat"),document.fonts.load("700 24px Montserrat")]).then(()=>{l||(c=Cv(a,o,i))}).catch(()=>{l||(a.querySelector("button").disabled=!0)}),()=>{l=!0,c==null||c()}},[]),d.jsxs("div",{className:"rp-art",ref:e,role:"group","aria-label":n?"Rena Labs. Interactive mark and simulated quotes.":"Rena Labs 方格翻面与模拟报价",children:[d.jsx(Vu,{className:"rp-fallback"}),d.jsx("canvas",{"aria-hidden":"true"}),d.jsx("button",{type:"button","aria-describedby":r,"aria-label":n?["Pause brand motion","Resume brand motion","Replay brand motion"][t]:["暂停品牌动效","继续播放品牌动效","重播品牌动效"][t]}),Tv.map(([a,o,l,c,u])=>d.jsx("div",{className:"rp-"+a,role:"slider",tabIndex:0,hidden:t!==2,"aria-label":n?"Simulated "+o:o+" "+l,"aria-describedby":s,"aria-valuemin":c,"aria-valuemax":u},a)),d.jsx("span",{hidden:!0,id:r,children:n?"Tap the background to pause, resume or replay the entrance. The tiles flip automatically. Sweep over the lower left for Bid, the upper right for Ask or the gap for Spread.":"点空白区域暂停、继续或重播入场。入场后方格自动翻面，划过左下角调节买价，右上角调节卖价，中间空隙调节点差。"}),d.jsx("span",{hidden:!0,id:s,children:n?"Drag horizontally or use the arrow keys. Click or press Enter to toggle the spread. Press Escape to reset the quotes.":"左右拖动数字或使用方向键调整。点击或按回车切换宽点差与原始报价，按 Esc 复位报价。"})]})}const yi=[5,5.45,5.3,5.7,5.1,5.9,6.1,5.64,6.1,6.3,6.2,7.2,7.8,7.5,8.7,8.9,9.6],mi=8,Wi=yi.length-1,Tl=n=>1e3*n/Wi,Ir=n=>280-(n-5)*54,Gu=yi.map((n,e)=>[Tl(e),Ir(n)]),Tr=yi.findIndex(n=>n>mi),Lv=Tl(Tr-1+(mi-yi[Tr-1])/(yi[Tr]-yi[Tr-1])),d0=[[Lv,Ir(mi)],...Gu.slice(Tr)].join(" "),h0=n=>"21:"+String(26+n);function Pv({en:n}){const e=w.useRef(null),[t,i]=w.useState(Wi),r=yi[t],s=r>mi,a=Number(Math.abs(r-mi).toFixed(2));return w.useEffect(()=>{const o=e.current,l=new IntersectionObserver(([c])=>{c.intersectionRatio>=.4&&(o.classList.add("rl-arrive"),l.disconnect())},{threshold:[.4]});return l.observe(o),()=>l.disconnect()},[]),d.jsxs("div",{ref:e,className:"rl-readout","data-above":s,children:[d.jsxs("div",{className:"rl-quotehead",children:[d.jsxs("div",{children:["Orion Trading ",d.jsx("span",{children:"/"})," Coinbase"]}),d.jsxs("time",{children:[h0(t)," UTC"]})]}),d.jsxs("div",{className:"rl-reading",children:[d.jsxs("strong",{children:[r,d.jsx("small",{children:" bps"})]}),d.jsx("span",{children:n?a+" bps "+(s?"above limit":"below limit"):(s?"超出上限 ":"低于上限 ")+a+" 个基点"})]}),d.jsxs("div",{className:"rl-plot",style:{"--x":Tl(t)/10+"%","--y":Ir(r)/3+"%"},children:[d.jsxs("div",{className:"rl-limit",style:{top:Ir(mi)/3+"%"},children:[n?"Limit":"上限"," 8 bps"]}),d.jsxs("svg",{viewBox:"0 0 1000 300",preserveAspectRatio:"none","aria-hidden":"true",children:[d.jsx("defs",{children:d.jsxs("linearGradient",{id:"rl-excess",x1:"0",x2:"0",y1:"0",y2:"1",children:[d.jsx("stop",{stopColor:"#ff4388",stopOpacity:".53"}),d.jsx("stop",{offset:"1",stopColor:"#ff4388",stopOpacity:".09"})]})}),d.jsx("polyline",{points:Gu.join(" "),stroke:"#96959f",fill:"none"}),d.jsxs("g",{className:"rl-above",children:[d.jsx("polygon",{points:d0+" 1000,"+Ir(mi),fill:"url(#rl-excess)"}),d.jsx("polyline",{points:d0,fill:"none",stroke:"#ff508c"})]})]}),d.jsx("div",{className:"rl-rule"}),d.jsx("div",{className:"rl-dot"}),d.jsx("input",{type:"range",min:"0",max:Wi,step:"1",value:t,"aria-label":n?"Spread by minute":"逐分钟查看点差","aria-valuetext":h0(t)+" UTC, "+r+" bps",onChange:o=>i(Number(o.currentTarget.value)),onPointerMove:o=>{if(o.pointerType!=="mouse")return;const l=o.currentTarget.parentElement.getBoundingClientRect();i(Math.max(0,Math.min(Wi,Math.round((o.clientX-l.left)/l.width*Wi))))},onPointerLeave:o=>{o.pointerType==="mouse"&&i(Wi)}})]}),d.jsxs("div",{className:"rl-axis",children:[d.jsx("span",{children:"21:26"}),d.jsx("span",{children:"21:34"}),d.jsx("span",{children:"21:42"})]})]})}const Nv="/mimo_portfolio/assets/overview-S43ww0vY.png",Iv="/mimo_portfolio/assets/volume-CRggnfp0.png",Fv="/mimo_portfolio/assets/anomalies-DzTTlBju.png",Dv=[Nv,Iv,Fv],Uv=["Overview","24h volume","Anomalies"],kv=["M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","M4 20v-5m5 5V9m5 11V4m5 16V7","M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 21h4M12 1v2"],Ov=["Atlas Markets","Vertex Capital","Orion Trading","Nova Liquidity"],ks=[48.62,36.18,25.74,17.92],al=["#ff498f","#af90ff","#739cff","#5ed7c6"],eo=[3.4,4.4,4.3,5.3,4.7,4.3,4.6,4,4.6,4.3,4.9,4.1,4.4,5.1,4.6,4.5,4.1,4.8,5,4.9,5.4,5,4.4,4.9,5.8,5.1,4.8,5.1,4.3,4.7,5.6,5.1,5.5,4.5,4.1,5.1,4.9,6.1,5.8,6.5,6.1,6.8,6.1,6.2,7.4,7.6,7.1,7.3,6.5,5.9,5.4,6,5.6,6.3,5.9,6.4,6.3,5.6,6,5.9,7.2,6.9,7.5,7.1,7.3,6.9],f0=n=>n.map((e,t)=>[296*t/(n.length-1),98-(e-3)*19].join(",")).join(" ");function Bv({tab:n}){if(n===1)return d.jsx("svg",{viewBox:"0 0 300 110","aria-hidden":"true",children:Array.from({length:24},(r,s)=>{const a=eo[Math.round(s/23*65)]*13,o=ks.map((c,u)=>c*(1+.22*Math.cos(s*.71+u)));let l=108;return d.jsx("g",{className:"rm-bar",style:{animationDelay:s*15+"ms"},children:o.map((c,u)=>{const h=a*c/o.reduce((f,m)=>f+m);return l-=h,d.jsx("rect",{x:s*12.5+1,y:l,width:"9",height:h-1,fill:al[u],rx:"1"},u)})},s)})});const e=n===2,t=e?"#ff777a":al[0],i=e?"0,95 18,86 37,89 55,83 74,94 92,79 111,75 130,84 148,75 166,71 185,73 203,55 222,43 241,48 259,26 278,23 296,10":f0(eo);return d.jsxs("svg",{viewBox:"-2 0 304 110","aria-hidden":"true",children:[d.jsx("defs",{children:d.jsxs("linearGradient",{id:"rm-gradient",x2:"0",y2:"1",children:[d.jsx("stop",{stopColor:t,stopOpacity:".29"}),d.jsx("stop",{offset:"1",stopColor:t,stopOpacity:"0"})]})}),e?d.jsxs(d.Fragment,{children:[d.jsx("path",{d:"M0 39H296",stroke:"#838491",strokeDasharray:"3 3"}),d.jsx("text",{x:"0",y:"30",fontSize:"10",fill:"#aeb1bf",children:"Limit · 8 bps"})]}):d.jsx("polyline",{points:f0(eo.map((r,s)=>4.9+Math.sin(s*.4)+.6*Math.cos(s*1.4))),fill:"none",strokeDasharray:"4 4",stroke:"#81869a"}),d.jsxs("g",{className:"rm-trace",children:[d.jsx("path",{d:"M"+i+"V110H0Z",fill:"url(#rm-gradient)"}),d.jsx("polyline",{points:i,stroke:t,strokeWidth:"2",fill:"none",strokeLinejoin:"round"}),d.jsx("circle",{cx:"296",cy:e?10:23.9,r:"4",fill:t})]})]})}const Hv=[["Trading volume","$128.46M","↗ 12.48%","00:00","12:00","24:00"],["Hourly volume","$128.46M","4 makers","00:00","12:00","24:00"],["Spread above target","9.6 bps","Orion Trading","21:26","21:34","21:42 UTC"]];function zv({tab:n}){const[e,t,i,...r]=Hv[n];return d.jsxs("div",{className:"rm-compact",children:[d.jsxs("div",{className:"rm-plot",children:[d.jsxs("div",{className:"rm-kpi",children:[d.jsx("span",{children:e}),d.jsx("strong",{children:t}),d.jsx("b",{children:i})]}),d.jsx(Bv,{tab:n}),d.jsx("div",{className:"rm-axis",children:r.map(s=>d.jsx("span",{children:s},s))})]}),n===2?d.jsxs("div",{className:"rm-log",children:[d.jsxs("div",{children:[d.jsx("strong",{children:"21:42"}),d.jsxs("span",{children:["Orion Trading",d.jsx("small",{children:"Spread above target"})]}),d.jsx("em",{children:"9.6 bps"})]}),d.jsxs("div",{children:[d.jsx("strong",{children:"18:16"}),d.jsxs("span",{children:["Vertex Capital",d.jsx("small",{children:"Depth below target"})]}),d.jsx("em",{children:"$0.94M"})]}),d.jsxs("div",{children:[d.jsx("strong",{children:"14:08"}),d.jsxs("span",{children:["Orion Trading",d.jsx("small",{children:"Volume spike"})]}),d.jsx("em",{children:"+42%"})]})]}):d.jsxs("div",{className:"rm-data",children:[d.jsxs("div",{children:[d.jsx("span",{children:"Market maker"}),d.jsx("span",{children:n?"Share":"Volume"}),d.jsx("span",{children:n?"Volume":"Spread"})]}),Ov.map((s,a)=>d.jsxs("div",{children:[d.jsxs("span",{children:[d.jsx("i",{style:{background:al[a]}}),s]}),d.jsx("span",{children:n?(100*ks[a]/128.46).toFixed(1)+"%":"$"+ks[a]+"M"}),d.jsx("span",{className:!n&&a===2?"rm-red":"",children:n?"$"+ks[a]+"M":[4.2,5.8,9.6,5.2][a]+" bps"})]},s))]})]})}function Vv({en:n}){const e=w.useRef(null),t=w.useRef(null),[i,r]=w.useState(0),[s,a]=w.useState(!0),[o,l]=w.useState(!1),[c,u]=w.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);w.useEffect(()=>{const v=e.current,g=matchMedia("(prefers-reduced-motion: reduce)"),p=()=>u(g.matches);let M=!1;const _=()=>l(M&&!document.hidden),y=new IntersectionObserver(([L])=>{M=L.isIntersecting&&L.intersectionRatio>=.38,_()},{threshold:[0,.38]});return y.observe(v),document.addEventListener("visibilitychange",_),g.addEventListener("change",p),()=>{y.disconnect(),document.removeEventListener("visibilitychange",_),g.removeEventListener("change",p)}},[]);const h=o&&s&&!c;w.useEffect(()=>{if(!h)return;const v=setTimeout(()=>r(g=>(g+1)%3),4100);return()=>clearTimeout(v)},[h,i]);function f(v){a(!1),r((v+3)%3)}function m(v){if(!["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(v.key))return;v.preventDefault();const g=v.key==="Home"?0:v.key==="End"?2:(i+(["ArrowLeft","ArrowUp"].includes(v.key)?2:1))%3;f(g),e.current.querySelectorAll("[role=tab]")[g].focus({preventScroll:!0})}function x(v){if(!t.current)return;const[g,p]=t.current;t.current=null;const M=v.clientX-g,_=v.clientY-p;Math.abs(M)>32&&Math.abs(M)>Math.abs(_)*1.35&&f(i-Math.sign(M))}return d.jsxs("div",{className:"rm-view"+(h?" rm-auto":""),ref:e,lang:"en","data-active":i,style:{"--page":i},onPointerDown:v=>{t.current=v.isPrimary?[v.clientX,v.clientY]:null},onPointerUp:x,onPointerCancel:()=>{t.current=null},children:[d.jsxs("div",{className:"rm-brand",children:[d.jsx(Vu,{}),d.jsx("span",{children:"RENA / USDT"})]}),d.jsx("div",{className:"rm-tabs",role:"tablist","aria-label":n?"Dashboard views":"看板视图",onKeyDown:m,children:Uv.map((v,g)=>d.jsxs("button",{type:"button",id:"rm-tab-"+g,role:"tab","aria-selected":g===i,"aria-controls":"rm-sheet",tabIndex:i===g?0:-1,onClick:()=>f(g),children:[d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:d.jsx("path",{d:kv[g]})}),v,h&&i===g&&d.jsx("i",{})]},v))}),d.jsx("div",{className:"rm-sheet",id:"rm-sheet",role:"tabpanel","aria-labelledby":"rm-tab-"+i,children:d.jsxs("div",{className:"rm-page",children:[d.jsx("img",{src:Dv[i],alt:["Market maker performance and volume by venue","Volume by market maker and venue","Anomaly log and spread above target at 21:42"][i],draggable:"false"}),d.jsx(zv,{tab:i})]},i)}),d.jsxs("div",{className:"rm-foot",children:[d.jsxs("span",{children:["June 30 · UTC",d.jsx("span",{children:" · Sample data"})]}),!c&&d.jsx("button",{type:"button",onClick:()=>a(v=>!v),"aria-label":s?n?"Pause view switching":"暂停轮播":n?"Resume view switching":"恢复轮播",children:d.jsx("svg",{viewBox:"0 0 16 16",fill:"currentColor",children:d.jsx("path",{d:s?"M4 2h3v12H4zm5 0h3v12H9z":"M4 2l10 6L4 14Z"})})})]})]})}const Gv="/mimo_portfolio/assets/rena-alert-cG15dDY8.mp4",p0="/mimo_portfolio/assets/alert-poster-BXFnkzIy.png",jv=[["开场","概览","原型","看板","告警","成果"],["Intro","Overview","Prototype","Dashboard","Alert","Outcome"]],Wv=[[["做市监控","Rena Labs","为做市团队设计监控看板。沿着一条点差告警，找到对应的做市商和交易场所。"],["项目概览","谁的报价偏离了目标？","交易量还在涨，买卖价差却可能已经超标。把不同做市商、不同交易所的数据加在一起看，很容易错过这一刻。","我把成交量、深度、点差和流动性放在同一屏。趋势图下方留出一条时间轴，标出当天值得回看的三个时刻。"],["监控看板","同一天，三种看法","四家做市商一天的成交额合计 1.28 亿美元。切换到成交量视图，每根柱子代表一小时，四种颜色对应四家做市商。","异常记录保留了事发时的数值。即便全天平均点差只有 6.2 个基点，也能查到 Orion 这一次超标。图中均为模拟数据。"],["告警回放","点差何时超标？","21:40，Orion 在 Coinbase 的买卖价差首次超过 8 个基点的上限。两分钟后，点差升至 9.6 个基点。"],["设计成果","从一天到十六分钟","看板把四家做市商一天的表现放在一起，告警则把视野收窄到一次报价变化前的十六分钟。","我用可操作的原型把这两种尺度连起来。移动光标时，时间、做市商和对应指标一起变化，原来的市场走势始终留在画面里。"]],[["Market maker monitoring","For Rena Labs","A dashboard for tracing changes in liquidity back to the market maker and venue behind each quote."],["Overview.","Whose quote moved?","Trading volume can climb while one market maker’s spread slips past its limit. A single figure across all venues can hide the moment it happened.","I put volume, depth, spread and liquidity in one view. A narrow strip beneath the chart marks three moments worth a closer look."],["Dashboard.","One day, three views.","Four market makers traded $128.46M in a day. The hourly bars show when each was active. Each color represents one market maker.","The log keeps the reading at the time of each alert. A daily average of 6.2 bps can hide a spread of 9.6 bps at Orion. All figures are sample data."],["Alert replay.","When did the spread cross the limit?","At 21:40 UTC, Orion’s spread on Coinbase first exceeded the 8 bps limit. Two minutes later it reached 9.6 bps."],["Outcome.","From a day to sixteen minutes.","The overview fits a day of activity across four market makers on one screen. An alert brings the sixteen minutes leading up to one quote into focus.","I linked those scales in a working prototype. Time, maker and metric change together as the pointer moves, keeping the market trend in view."]]];function Cs({lines:n,children:e,className:t}){return d.jsxs("section",{className:t,children:[d.jsxs("div",{className:"rl-text",children:[d.jsxs("h2",{children:[d.jsx("span",{children:n[0]}),n[1]]}),d.jsx("div",{children:n.slice(2).map((i,r)=>d.jsx("p",{children:i},r))})]}),e]})}function Zv({root:n,en:e}){const t=w.useRef(null);return w.useEffect(()=>{const i=t.current,r=n.current,s=Array.from(r.children).filter(g=>g.tagName==="SECTION"),a=r.querySelector("video"),o=r.querySelector(".rp-art"),l=[a,o,r.querySelector(".rm-view")],c=[...i.querySelectorAll("button")],u=[...i.querySelectorAll("i")];let h=0;function f(){h=0;const g=innerHeight*.39,p=s.map(E=>E.getBoundingClientRect().top),M=r.getBoundingClientRect().bottom,_=Math.max(0,p.filter(E=>E<=g).length-1),y=Math.min(1,Math.max(0,(g-p[_])/((p[_+1]??M)-p[_]))),L=(_+y)*8,A=l.some(E=>{const k=E.getBoundingClientRect();return k.height>innerHeight*.48&&k.top<innerHeight*.29&&k.bottom>innerHeight*.73});i.classList.toggle("watching",A);const C=o.getBoundingClientRect(),b=C.bottom-Math.max(.17*C.height,44)<innerHeight&&C.bottom>innerHeight-i.offsetHeight;i.classList.toggle("shown",!b&&p[0]<innerHeight*.8&&M>innerHeight*.72),i.inert=!i.classList.contains("shown"),c.forEach((E,k)=>E.setAttribute("aria-current",k===_?"location":"false")),u.forEach((E,k)=>{const O=Math.exp(-((k-L)**2)/20);E.style.transform="scaleY("+(.12+.88*O)+")",E.style.opacity=.42+.58*O})}const m=()=>{h||(h=requestAnimationFrame(f))};function x(g){var A;const p=c.indexOf(g.target.closest("button"));if(p<0)return;const M=parseFloat(getComputedStyle(s[p]).paddingTop),_=((A=document.querySelector(".mast"))==null?void 0:A.getBoundingClientRect().height)||64,y=p===3&&innerWidth<=800?r.querySelector(".rm-view").getBoundingClientRect():null,L=y?y.top-Math.max(_+10,(innerHeight-y.height)/2):s[p].getBoundingClientRect().top-Math.max(8,_+20-M);window.scrollTo({top:scrollY+L,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}i.addEventListener("click",x),window.addEventListener("scroll",m,{passive:!0}),window.addEventListener("resize",m);const v=new ResizeObserver(m);return v.observe(r),f(),()=>{v.disconnect(),i.removeEventListener("click",x),window.removeEventListener("scroll",m),window.removeEventListener("resize",m),cancelAnimationFrame(h)}},[n]),d.jsxs("nav",{ref:t,className:"rl-rail","aria-label":e?"Case sections":"案例章节",children:[d.jsx("div",{"aria-hidden":"true",children:Array.from({length:49},(i,r)=>d.jsx("i",{},r))}),jv[+e].map((i,r)=>d.jsx("button",{type:"button",children:i},r))]})}function qv(n){w.useEffect(()=>{const e=n.current,t=e.querySelector("video"),i=matchMedia("(prefers-reduced-motion: reduce)"),r=e.querySelectorAll(".rl-loop"),s=ol(Gv);t.src=s;function a(){for(const l of r){const c=!i.matches&&!document.hidden&&l.dataset.visible==="yes";l.classList.toggle("running",c),l===t&&(c?t.play().catch(()=>{}):t.pause())}}const o=new IntersectionObserver(l=>{l.forEach(({target:c,intersectionRatio:u})=>c.dataset.visible=u>=.25?"yes":"no"),a()},{threshold:[0,.25,.5]});return r.forEach(l=>o.observe(l)),i.addEventListener("change",a),document.addEventListener("visibilitychange",a),()=>{o.disconnect(),document.removeEventListener("visibilitychange",a),i.removeEventListener("change",a),t.pause(),t.removeAttribute("src"),s.startsWith("blob:")&&URL.revokeObjectURL(s)}},[n])}function Xv({en:n}){const e=w.useRef(null),t=Wv[+n];return qv(e),d.jsxs("article",{ref:e,className:"rl-story",lang:n?"en":"zh-CN",children:[d.jsxs("section",{className:"rl-opening",children:[d.jsxs("div",{className:"rl-text",children:[d.jsxs("h1",{tabIndex:-1,children:[d.jsx("span",{children:t[0][0]}),t[0][1]]}),d.jsx("p",{children:t[0][2]})]}),d.jsx(Rv,{en:n}),d.jsxs("dl",{children:[d.jsxs("div",{children:[d.jsx("dt",{children:n?"Role":"角色"}),d.jsx("dd",{children:n?"Product Designer":"产品设计师"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:n?"Scope":"设计范围"}),d.jsx("dd",{children:n?"Data visualization, interaction design, brand motion":"数据可视化、交互原型、品牌动效"})]})]})]}),d.jsx(Cs,{lines:t[1]}),d.jsxs("section",{className:"rl-prototype","aria-label":n?"Alert timeline":"异常时间轴",children:[d.jsx("video",{className:"rl-loop rl-demo",muted:!0,playsInline:!0,loop:!0,preload:"metadata",poster:p0,"aria-label":n?"Alert timeline and linked market maker rows":"异常时间轴与做市商表格联动"}),d.jsx("img",{className:"rl-reduced",src:p0,alt:"21:42 UTC · Orion Trading"})]}),d.jsx(Cs,{lines:t[2],children:d.jsx(Vv,{en:n})}),d.jsx(Cs,{lines:t[3],className:"rl-alert",children:d.jsx(Pv,{en:n})}),d.jsx(Cs,{lines:t[4]}),d.jsx(Zv,{root:e,en:n})]})}const ju=[[[".oa-intro","开场","Intro"],[".oa-home","对话","Chat"],[".oa-voice","输入","Input"],[".oa-writing","创作","Create"],[".oa-questions","学习","Study"],[".oa-plans","会员","Plans"]],[[".cw-identity","开场","Intro"],[".cw-otc","场外交易","C2C"],[".cw-wallet","CoinCard","CoinCard"],[".cw-follow","跟单","Traders"],[".cw-collect","交易人格","Trader DNA"],[".cw-community","徽章","Badges"],[".cw-ticket","CoinW 纪念票","CoinW Ticket"]],[[".bc-identity","品牌","Brand"],[".bc-agent","Agent OS","Agent OS"],[".bc-pay","支付","Payment"],[".bc-family","产品","Products"],[".bc-vote","热力榜","Ranking"],[".bc-prints","海报","Posters"]]],Yv={follow:".cw-follow",cards:".cw-collect",board:".cw-otc",c2c:".cw-film",coincard:".cw-wallet"},m0=location.hash,g0=new URLSearchParams(location.search).get("at"),$v=["brand","agent","payment","products","ranking","prints"];var _0;const to=m0==="#project-02"?Yv[g0]:m0==="#project-03"?(_0=ju[2][$v.indexOf(g0)])==null?void 0:_0[0]:null;let x0=!1;function Kv({index:n,en:e}){const t=w.useRef(null),i=ju[n];return w.useLayoutEffect(()=>{const r=t.current,s=r.closest(".project"),a=document.querySelector(".mast"),o=i.map(([E])=>s.querySelector(E)),l=Array.from(r.querySelectorAll("button")),c=Array.from(r.querySelectorAll("i")),u=matchMedia("(prefers-reduced-motion:reduce)"),h=s.querySelector(".case-nav"),f=s.querySelector(".case-cover"),m=s.querySelector(".cw-collect"),x=[".cw-spine",".cw-drawer",".cw-rail",".oa-story .oa-dial",".oa-story .oa-plan-toggle",".bc-choices button span",".bc-vote-controls"].map(E=>s.querySelector(E)).filter(Boolean),v=s.querySelector(".cw-film");let g=0,p=-1,M=-1;function _(){g=0;const E=a.offsetHeight,k=innerHeight,O=o.map(z=>z.getBoundingClientRect().top),G=h.getBoundingClientRect().top,q=f.getBoundingClientRect().bottom<k*.8&&G>k*.68,X=(m==null?void 0:m.dataset.reading)==="true"&&m.getBoundingClientRect().bottom>E&&m.getBoundingClientRect().top<k,Z=q&&!X;if(r.classList.toggle("shown",Z),r.inert=!Z,!Z)return;const Q=E+Math.min(96,(k-E)*.14),N=Math.max(0,O.filter(z=>z<=Q).length-1);N!==p&&(l.forEach((z,B)=>z.setAttribute("aria-current",B===N?"location":"false")),p=N);const oe=v==null?void 0:v.getBoundingClientRect(),xe=oe&&oe.top<k*.29&&oe.bottom>k*.74,ee=x.some(z=>{const B=z.getBoundingClientRect();return B.height>0&&B.top<k&&B.bottom>k-94});r.classList.toggle("watching",!!xe),r.classList.toggle("clear-rail",ee);const ge=Math.max(0,Math.min(1,(Q-O[N])/Math.max(1,(O[N+1]??G)-O[N]))),Ee=Math.min(c.length-1,(N+ge)*8);Math.abs(Ee-M)<.012||(M=Ee,c.forEach((z,B)=>{const D=Math.exp(-((B-Ee)**2)/20);z.style.transform="scaleY("+(.12+.88*D)+")",z.style.opacity=.42+.58*D}))}const y=()=>{g||(g=requestAnimationFrame(_))};function L(E,k){let O=E===f?0:window.scrollY+E.getBoundingClientRect().top-a.offsetHeight;if(E===m){const G=m.querySelector(".cw-spine").getBoundingClientRect();O=Math.max(O,scrollY+G.bottom-innerHeight+18)}window.scrollTo({top:O,behavior:k||u.matches?"instant":"smooth"})}const A=E=>{const k=l.indexOf(E.target.closest("button"));k>=0&&L(o[k],!1)};r.addEventListener("click",A),window.addEventListener("scroll",y,{passive:!0}),window.addEventListener("resize",y);const C=new ResizeObserver(y);C.observe(s),o.forEach(E=>C.observe(E));const R=new MutationObserver(y);m&&R.observe(m,{attributes:!0,attributeFilter:["data-reading"]});let b=0;return to&&!x0&&s.querySelector(to)&&(b=requestAnimationFrame(()=>{x0=!0,L(s.querySelector(to),!0)})),_(),()=>{C.disconnect(),R.disconnect(),r.removeEventListener("click",A),window.removeEventListener("scroll",y),window.removeEventListener("resize",y),cancelAnimationFrame(g),cancelAnimationFrame(b)}},[n,i]),d.jsxs("nav",{className:"rl-rail project-chapters",ref:t,"aria-label":e?"Case sections":"案例章节",style:{"--count":i.length},children:[d.jsx("div",{"aria-hidden":"true",children:Array.from({length:(i.length-1)*8+1},(r,s)=>d.jsx("i",{},s))}),i.map(([r,s,a])=>d.jsx("button",{type:"button",children:e?a:s},r))]})}const Jv=[Lh,Cx,Sv,Xv];function e_({index:n,en:e,children:t}){const i=Jv[n];return d.jsxs(d.Fragment,{children:[d.jsx(i,{en:e}),n!==3&&d.jsx(Kv,{index:n,en:e}),t]})}export{e_ as default};
