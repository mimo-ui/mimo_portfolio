import{r as b,p as Nt,j as d,e as Du,a as Uu,o as ku,R as Qe,l as Qo}from"./index-CyMounNb.js";const Ou="/mimo_portfolio/assets/ahome-N84gjx3q.webp",Bu="/mimo_portfolio/assets/clock-BY1mhTSP.webp",Hu="/mimo_portfolio/assets/home-BdPYSD2T.webp",zu="/mimo_portfolio/assets/library-generated-MjltExXh.webp",Vu="/mimo_portfolio/assets/listening-study-CZAS3pXF.webp",Gu="/mimo_portfolio/assets/room-original-3XeW84o2.webp",ju="/mimo_portfolio/assets/thinkbad-B93QAUYQ.webp",Wu="/mimo_portfolio/assets/thinkend-DXu7JMJX.webp",Zu="/mimo_portfolio/assets/thinkrun-xdT4eJeZ.webp",qu="/mimo_portfolio/assets/traveltype-CKetWDF0.webp",$a=n=>Math.min(1,Math.max(0,n));function bl(n){const e=$a(n);return e*e*(3-2*e)}function Yn(n,e,t){n.style.getPropertyValue(e)!==t&&(t?n.style.setProperty(e,t):n.style.removeProperty(e))}const Wr=n=>n<5e-4?"":String(+n.toFixed(3));function Xu(n,e,t){if(e<=0||e>=1)return"";const i=n.width,r=Math.ceil(n.height)+1,s=Math.min(i*.066,innerHeight*.078)*Math.sin(Math.PI*e),a=i*(t?.73-.44*e:.27+.44*e),o=s*(t?.18:.86),l=s-o,c=s*(t?.96:.06);return'path("M 0 '+o+" C "+a*.36+" "+o+" "+a*.55+" "+c+" "+a+" "+c+" S "+(a+(i-a)*.68)+" "+l+" "+(i+1)+" "+l+" V "+r+' H 0 Z")'}const Yu=".oa-dial,.oa-file,.oa-architect>div,.oa-comparison,.oa-english,.oa-cite";function $u(n,e){const t=matchMedia("(prefers-reduced-motion: reduce)"),i=document.querySelector(".mast"),s=[...Array.from(n.children),...n.querySelectorAll(Yu)],a=n.querySelector(".oa-dial");let o=!1;const l=new Set(n.querySelectorAll(".oa-files,.oa-commission")),c=n.querySelector(".oa-system");let u=0;function h(){if(u=0,document.hidden){l.forEach(C=>Yn(C,"--press","")),e(0,t.matches,o);return}const v=(i==null?void 0:i.offsetHeight)||0,m=innerHeight,f=Math.max(1,m-v),M=v+f*.5,_=t.matches,y=s.map(C=>C.getBoundingClientRect());let L=0,E=Math.min(65,f*.14);for(let C=0;C<s.length;C++){const T=s[C],S=y[C],w=+T.dataset.chapter,k=!_&&S.top<m&&S.bottom>0;if(T===a){o=(Math.min(m,S.bottom)-Math.max(v,S.top))/Math.max(1,Math.min(S.height,f))>=(o?.54:.64);continue}if(k&&w){const Y=Math.max(0,S.top-M,M-S.bottom);Y<E&&(E=Y,L=w)}const B=Math.max(1,Math.min(f*.49,S.height*.79)),j=k?1-bl((m-S.top)/B):0,X=k?1-bl((S.bottom-v)/Math.min(f*.4,Math.max(1,S.height*.6))):0;if(Yn(T,"--enter",Wr(j)),Yn(T,"--leave",Wr(X)),l.has(T)&&Yn(T,"--press",k&&S.bottom>v?"running":""),w===7||T===c){const Y=k?$a((m-S.top)/Math.min(f*.84,S.height*1.18)):0;Yn(T,"clip-path",Xu(S,Y,T===c))}if(w===8){const Y=k?$a((m-S.top)/Math.min(f*.78,S.height*1.2)):0,q=Math.sin(Math.PI*Y)**2;Yn(T,"--crossing",Wr(q)),Yn(T.previousElementSibling,"--crossing",Wr(q))}}e(L,_,o)}function p(){u||(u=requestAnimationFrame(h))}function g(){cancelAnimationFrame(u),h()}const x=new ResizeObserver(p);return x.observe(n),i&&x.observe(i),h(),window.addEventListener("scroll",p,{passive:!0}),window.addEventListener("resize",p),document.addEventListener("visibilitychange",g),t.addEventListener("change",p),()=>{x.disconnect(),cancelAnimationFrame(u),window.removeEventListener("scroll",p),window.removeEventListener("resize",p),document.removeEventListener("visibilitychange",g),t.removeEventListener("change",p)}}const Mr=n=>Math.max(0,Math.min(1,n)),Ar=(n,e,t)=>n+(e-n)*t;function Ka(n,e,t){const i=Mr((t-n)/(e-n));return i*i*(3-2*i)}const{sin:ri,cos:ea,PI:ta}=Math,dr=27,wl=2.18,na=3.2,Ku=7.1,El=8.66;function Ju(n,e,t,i,r){const s=document.createElement("canvas");s.width=n*2,s.height=e*2;const a=s.getContext("2d",{willReadFrequently:!0});if(!a)return null;a.scale(2,2),a.fillStyle=r.color,a.textBaseline="middle",a.textAlign="center",a.font=r.fontWeight+" "+r.fontSize+" "+r.fontFamily,a.letterSpacing=r.letterSpacing;const o=Math.min(1,n*.85/Math.max(...t.map(g=>a.measureText(g).width))),l=parseFloat(r.fontSize)*o;a.translate(n*.5,e*.54),a.scale(o,o);const c=parseFloat(r.lineHeight)/2;a.fillText(t[0],0,-c),a.fillText(t[1],i?0:parseFloat(r.fontSize)*.24,c);const u=a.getImageData(0,0,s.width,s.height).data,h=[],p=Math.max(1,l/20);for(let g=0;g<n/p;g++){const x=(g+.5)*p;for(let v=0;v<e/p;v++){const m=(v+.5)*p,f=Math.floor(m*2)*s.width+Math.floor(x*2);if(u[f*4+3]<80)continue;const M=ri((g*179+v+712)*55.619+10.15)*41761.23;h.push({x,y:m,u:x/n,delay:(M-Math.floor(M)-.5)*.0288})}}return h.length?{type:s,dots:h,step:p}:null}function Qu(n,e,t){const i=n.clientWidth,r=n.clientHeight,s=n.getContext("2d");if(!s||!i||!r)return null;const a=getComputedStyle(n),o=Ju(i,r,e,t,a);if(!o)return null;const{type:l,dots:c,step:u}=o,h=Math.min(2.25,Math.max(1.5,devicePixelRatio));n.width=Math.round(i*h),n.height=Math.round(r*h),s.setTransform(n.width/i,0,0,n.height/r,0,0);const p=a.getPropertyValue("--voice-sky").trim(),g=s.createLinearGradient(.05*i,0,.95*i,0);g.addColorStop(0,p),g.addColorStop(.31,a.color),g.addColorStop(.59,a.color),g.addColorStop(1,p);const x=Math.max(96,Math.round(i/4.7)),v=.8*Math.min(1,i*.575/r),m=Math.max(.69,i/570),f=Array.from({length:x},(M,_)=>{const y=_/(x-1),L=.053+y*.894,E=Array.from({length:dr},(C,T)=>c[Math.floor((_*dr+T)*c.length/(x*dr))]);return{x:y,u:L,env:ri(ta*y)**1.25,targets:E}});return function(_,y,L,E){const C=1.34*y-.041;if(s.clearRect(0,0,i,r),C>.19){if(C<1.24){const T=s.createLinearGradient((C-.256)*i,0,(C-.166)*i,0);T.addColorStop(0,"white"),T.addColorStop(1,"transparent"),s.fillStyle=T,s.fillRect(0,0,i,r),s.globalCompositeOperation="source-in"}if(s.drawImage(l,0,0,i,r),s.globalCompositeOperation="source-over",C>=1.24)return}s.fillStyle=g;for(let T=0;T<dr;T++){const S=T/(dr-1),w=_*1.67-S*2.95,k=m*(.62+.6*ri(S*ta));s.beginPath();for(const{x:B,u:j,env:X,targets:Y}of f){const q=Y[T],J=C-q.u;if(J>=.26)continue;const I=Ka(-.013,.204,J+.22*(q.u-j)+q.delay),se=13*B-w+.41*ri(6*B+_*1.5),me=.158*ri(se)+.095*ea(21*B+_*1.4+S*4.17)+.042*ri(27*B-w*1.23),Q=.555+((S-.5)*(.19+.032*ea(14*B+w))+me)*v*X,pe=j*i+i*.032*(S-.5)*X*ea(13*B-w*.7),Ee=r*(Q+E*.062*Math.exp(-((j-L)**2)/.018225)),V=k*(.73+.27*ri(15*B-S*6+_*3.5))*(.49+.51*X),z=Ar(V,u*.55,I)*(1-Ka(.195,.26,J)),D=Ar(pe,q.x,I),P=Ar(Ee,q.y,I);s.moveTo(D+z,P),s.arc(D,P,z,0,2*ta)}s.globalAlpha=.19+.8*(1-S)**.79,s.fill()}s.globalAlpha=1}}function ed(n,e){const t=n.parentElement;let i=!1,r=!1,s=!1,a,o,l,c=0,u=0,h=0,p=0,g=0,x=null,v=.5,m=0,f=0,M=0,_=-1/0;function y(){!c&&s&&!document.hidden&&(c=requestAnimationFrame(L))}function L(I){if(c=0,!s||document.hidden||!l&&(l=Qu(n,a,o),t.toggleAttribute("data-ready",!!l),!l))return;const se=u?Math.min(.067,(I-u)/1e3):0;u=I;const me=(x==null?void 0:x.dragging)||I-_<840;i&&!r&&(h+=se,me||(p=(p+se)%El));const Q=Mr((p-wl)/na)*(1-Ka(Ku,El,p)),pe=me?M:r?1:Q;g=r||!i?pe:Ar(g,pe,1-Math.exp(-se*19)),m=Ar(m,me?f:0,1-Math.exp(-se*12));const Ee=Math.round(10*na*g),V="00:0"+Math.floor(Ee/10)+"."+Ee%10;e.textContent!==V&&(e.textContent=V),l(h,g,v,m),i&&!r&&y()}function E(I){M=Mr(I),_=performance.now(),p=wl+M*na,y()}function C(I){const se=t.getBoundingClientRect();v=Mr((I.clientX-se.left)/se.width),f=Mr((I.clientY-se.top)/se.height)*2-1,E((v-.033)/.934)}function T(I){!I.isPrimary||I.button!==0||(x={id:I.pointerId,x:I.clientX,y:I.clientY,dragging:I.pointerType==="mouse"},x.dragging&&(t.setPointerCapture(I.pointerId),C(I)))}function S(I){if(I.isPrimary){if(!x){I.pointerType==="mouse"&&I.movementX&&!r&&C(I);return}if(x.id===I.pointerId){if(!x.dragging){const se=Math.abs(I.clientX-x.x),me=Math.abs(I.clientY-x.y);if(Math.max(se,me)<6)return;if(me>=se){x=null;return}x.dragging=!0,t.setPointerCapture(I.pointerId)}C(I)}}}function w(I){(x==null?void 0:x.id)===I.pointerId&&(I.type==="pointerup"&&C(I),x=null)}function k(I){I.key!=="ArrowLeft"&&I.key!=="ArrowRight"||(I.preventDefault(),E(g+(I.key==="ArrowLeft"?-.14:.14)))}function B(){x=null,_=-1/0,u=0,cancelAnimationFrame(c),c=0}function j(){l=null,y()}const X=new AbortController,Y={signal:X.signal};t.addEventListener("pointerdown",T,Y),t.addEventListener("pointermove",S,Y);for(const I of["pointerup","pointercancel","lostpointercapture"])t.addEventListener(I,w,Y);t.addEventListener("click",I=>{I.detail||E(g>.5?0:1)},Y),t.addEventListener("keydown",k,Y),window.addEventListener("palettechange",j,Y),document.fonts.addEventListener("loadingdone",j,Y),document.addEventListener("visibilitychange",()=>{B(),y()},Y);const q=new ResizeObserver(j);q.observe(n);const J=new IntersectionObserver(([I])=>{s=I.isIntersecting,s?y():(B(),h=p=g=m=0)},{rootMargin:"25% 0px"});return J.observe(t),{update(I,se,me,Q){a!==I&&(l=null),a=I,o=se,i=me,r=Q,u=0,y()},destroy(){B(),X.abort(),q.disconnect(),J.disconnect()}}}const td=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,28H188V24a12,12,0,0,0-24,0v4H92V24a12,12,0,0,0-24,0v4H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28ZM68,52a12,12,0,0,0,24,0h72a12,12,0,0,0,24,0h16V76H52V52ZM52,204V100H204V204Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M216,48V88H40V48a8,8,0,0,1,8-8H208A8,8,0,0,1,216,48Z",opacity:"0.2"}),b.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32Zm0,48H48V48H72v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,34H182V24a6,6,0,0,0-12,0V34H86V24a6,6,0,0,0-12,0V34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM48,46H74V56a6,6,0,0,0,12,0V46h84V56a6,6,0,0,0,12,0V46h26a2,2,0,0,1,2,2V82H46V48A2,2,0,0,1,48,46ZM208,210H48a2,2,0,0,1-2-2V94H210V208A2,2,0,0,1,208,210Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,32H184V24a8,8,0,0,0-16,0v8H88V24a8,8,0,0,0-16,0v8H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM72,48v8a8,8,0,0,0,16,0V48h80v8a8,8,0,0,0,16,0V48h24V80H48V48ZM208,208H48V96H208V208Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,36H180V24a4,4,0,0,0-8,0V36H84V24a4,4,0,0,0-8,0V36H48A12,12,0,0,0,36,48V208a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V48A12,12,0,0,0,208,36ZM48,44H76V56a4,4,0,0,0,8,0V44h88V56a4,4,0,0,0,8,0V44h28a4,4,0,0,1,4,4V84H44V48A4,4,0,0,1,48,44ZM208,212H48a4,4,0,0,1-4-4V92H212V208A4,4,0,0,1,208,212Z"}))]]),u0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:td}));u0.displayName="CalendarBlankIcon";const nd=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M93.82,116.64A12,12,0,0,0,100,106.15V40.74A12,12,0,0,0,83,29.83,108.26,108.26,0,0,0,20,128c0,3.37.16,6.76.47,10.1a12,12,0,0,0,17.76,9.38ZM76,62.06v37L44.81,116.36A84.39,84.39,0,0,1,76,62.06ZM128,20a12,12,0,0,0-12,12v89.53L39.18,166.27a12,12,0,0,0-4.3,16.46A108,108,0,1,0,128,20Zm0,192a84.47,84.47,0,0,1-65.57-31.5L134,138.79a12,12,0,0,0,6-10.37V44.85A84,84,0,0,1,128,212Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M96,37.5v72l-62.4,36A96,96,0,0,1,96,37.5Z",opacity:"0.2"}),b.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM232,128A104,104,0,0,1,38.32,180.7a8,8,0,0,1,2.87-11L120,123.83V32a8,8,0,0,1,8-8,104.05,104.05,0,0,1,89.74,51.48c.11.16.21.32.31.49s.2.37.29.55A103.34,103.34,0,0,1,232,128Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M102,109.5v-72a6,6,0,0,0-8-5.66A102,102,0,0,0,27.7,146.59a6,6,0,0,0,8.9,4.11l62.4-36A6,6,0,0,0,102,109.5ZM90,106l-51.66,29.8Q38,131.91,38,128A90.1,90.1,0,0,1,90,46.42Zm38-80a6,6,0,0,0-6,6v93L42.2,171.46a6,6,0,0,0-2.15,8.22A102,102,0,1,0,128,26Zm0,192a90.48,90.48,0,0,1-74.38-39.31L131,133.61a6,6,0,0,0,3-5.19V38.2A90,90,0,0,1,128,218Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M100,116.43a8,8,0,0,0,4-6.93v-72A8,8,0,0,0,93.34,30,104.06,104.06,0,0,0,25.73,147a8,8,0,0,0,4.52,5.81,7.86,7.86,0,0,0,3.35.74,8,8,0,0,0,4-1.07ZM88,49.62v55.26L40.12,132.51C40,131,40,129.48,40,128A88.12,88.12,0,0,1,88,49.62ZM128,24a8,8,0,0,0-8,8v91.82L41.19,169.73a8,8,0,0,0-2.87,11A104,104,0,1,0,128,24Zm0,192a88.47,88.47,0,0,1-71.49-36.68l75.52-44a8,8,0,0,0,4-6.92V40.36A88,88,0,0,1,128,216Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M100,109.5v-72a4,4,0,0,0-5.33-3.77,100,100,0,0,0-65,112.5A4,4,0,0,0,35.6,149L98,113A4,4,0,0,0,100,109.5Zm-8-2.31L36.67,139.11A92,92,0,0,1,92,43.34ZM128,28a4,4,0,0,0-4,4v94.12L43.2,173.18a4,4,0,0,0-1.43,5.49A100,100,0,1,0,128,28Zm0,192a92.47,92.47,0,0,1-77.22-42L130,131.88a4,4,0,0,0,2-3.46V36.09A92,92,0,0,1,128,220Z"}))]]),d0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:nd}));d0.displayName="ChartPieSliceIcon";const id=[[1,1,0,0,0,0,1,2,3,2,1,2,4,3,1,2,2,3,8,10,8,3,2,1],[1,0,0,0,0,1,1,2,4,2,2,3,5,4,2,1,2,4,6,10,7,4,2,1],[0,1,0,1,0,1,2,5,4,1,2,3,5,3,2,1,3,5,8,12,10,5,4,2],[1,0,1,0,1,1,2,4,5,2,1,4,6,4,1,2,4,6,10,14,11,5,3,2],[1,1,0,0,0,1,2,3,2,2,3,4,5,3,2,3,4,3,7,9,8,4,2,2],[0,1,0,0,0,0,0,1,2,3,2,3,6,4,1,2,3,3,8,7,6,2,1,1],[1,0,0,0,0,1,1,2,3,3,3,5,7,4,4,3,2,4,8,9,8,4,3,1]],Us={light:["#edf2f9","#d8e8fc","#bbdbff","#94d1fc","#64ccf5","#2dcbe6","#03c5d8","#00b1e6","#059ded","#0786f8","#096ffc","#0a5bfa","#084bf5","#083ed4","#072eb0"],dark:["#121519","#242a32","#203b69","#1253b8","#1062f8","#0f83ff","#08a2ff","#0abfff","#08d6f7","#00e5e1","#17eed8","#4bf5dd","#7bffe9","#aafff4","#e2fffd"]},Zr=n=>n.reduce((e,t)=>e+t,0);function rd(n){const e=n==="Free",t=id.map((p,g)=>p.map((x,v)=>e?Math.floor(x/4):n==="Pro"?x*(6+(v+2*g)%5):x)),i=t.map(Zr),r=t[0].map((p,g)=>Zr(t.map(x=>x[g]))),s=Zr(i),a=Math.max(...t.flat()),o=t.flat().indexOf(a),l=r.slice(0,22).map((p,g)=>Zr(r.slice(g,g+3))),c=Math.max(...l),u=l.indexOf(c);return{cells:t.flat().map((p,g)=>{const x=Math.floor(g/24),v=g%24,m=p/a,f=p?e||m<.22?1:m>.55?4:2+(x+v)%2:0;return{day:x,hour:v,value:p,task:f,tone:Math.round(m*(Us.light.length-1))}}),days:i,hours:r,peak:o,high:a,total:s,start:u,used:c,daily:e,toneCount:Us.light.length}}const{sin:ia,cos:Al,PI:sd}=Math,ad=n=>Math.min(1,Math.max(0,n)),Cl=n=>{const e=ad(n);return e*e*(3-2*e)};function od(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0)/4294967296}function ld(n,e,t,i){const r=t.clientWidth,s=t.clientHeight,a=Math.min(2,Math.max(1.5,devicePixelRatio));n.width=Math.round(n.clientWidth*a),n.height=Math.round(n.clientHeight*a),e.setTransform(a,0,0,a,0,0);const o=t.querySelectorAll("[role=gridcell]"),l=parseFloat(getComputedStyle(t).rowGap),c=(r+l)/24,u=(s+l)/7,h=od(5231),p=Math.max(.8,Math.min(1.55,r/486)),g=Math.min(150,Math.max(55,Math.floor(c*u*.38))),x=i.cells.map(({hour:m,day:f,tone:M},_)=>{const y=[];for(let L=0;L<g;L++){const E=(h()-.5)*(c-l),C=(h()-.5)*(u-l),T=h()*sd*2,S=h()**2;y.push({x:E,y:C,dx:S*Al(T)*r*.095,dy:S*ia(T)*s*.24,speed:.6+h()*.8,size:p*(.54+h()*.88),phase:T})}return{node:o[_],tone:M,dots:y,x:(m+.5)*c-l*.5,y:(f+.5)*u-l*.5,dustTone:Math.round(6+M*(1-6/(i.toneCount-1))),delay:(m+2*h())/25*.54}});let v=!1;return(m,f,M,_)=>{if(!(v&&m===1)){v=m===1,e.clearRect(0,0,r,s);for(const y of x){if(v){y.node.style.removeProperty("--density");continue}const{node:L,dots:E,x:C,y:T,delay:S}=y,w=Cl((m-(f?S:.54-S))/.46),k=Cl((w-.72)/.28);if(L.style.setProperty("--density",k.toFixed(3)),k===1)continue;const B=1-w,j=C/r,X=T/s,Y=B*(1-j*.65),q=r*Y*(.125-.25*j),J=-s*(Y*(.115-.2*j)+.05*B*ia(j*10+X*3+M*1.25));e.fillStyle=_[B>.12?y.dustTone:y.tone],e.globalAlpha=(1-k)*(.84-.16*B);for(const I of E){const se=I.phase+M*I.speed+j*8,me=C+I.x+q*I.speed+B*(I.dx+ia(se)*c*.57),Q=T+I.y+J*I.speed+B*(I.dy+Al(se)*u*.4+(s*.5-T)*.34);e.fillRect(me,Q,I.size,I.size)}}}}}function cd(n,e,t,i){const r=n.getContext("2d");if(!r)return{update(){},destroy(){}};let s,a,o=0,l=0,c=0,u=0,h=!1,p=!1,g=!1,x=null,v=null,m=!1;function f(E){if(o=0,!h||document.hidden||!a)return;const C=l?Math.min(.08,(E-l)/1e3):0;l=E;const T=p&&!g&&x===null;T&&(c+=C,u=(u+C)%14);const S=T?u>4&&u<6.3?55:u>7&&u<10?t.peak:null:null;S!==v&&(v=S,i(S));const w=g||x!==null||!T&&m?1:Math.min(1,u/2.15,(14-u)/2.05);a(w,u<7,c,s),T&&(o=requestAnimationFrame(f))}function M(){cancelAnimationFrame(o),l=0,f(performance.now())}function _(){!h||!e.clientWidth||!e.clientHeight||(a=ld(n,r,e,t),M())}const y=new ResizeObserver(_);y.observe(e);const L=new IntersectionObserver(([E])=>{h=E.isIntersecting,h?_():(cancelAnimationFrame(o),a=null,u=0,m=!1)});return L.observe(e),{update(E,C,T,S){s=S,(T!==null||x!==null)&&(u=2.3),p=E,g=C,x=T,E&&(m=!0),M()},destroy(){cancelAnimationFrame(o),L.disconnect(),y.disconnect()}}}const h0=[["周一","周二","周三","周四","周五","周六","周日"],["Mon","Tue","Wed","Thu","Fri","Sat","Sun"]],f0=[["无消耗","普通对话","文本翻译","文本创作","对话生图"],["Idle","Chat","Translation","Writing","Images"]],ud=Array.from({length:24},(n,e)=>String(e).padStart(2,"0")),si=n=>String(n).padStart(2,"0")+":00",ai=(n,e)=>n.toLocaleString("en-US")+(e?n===1?" credit":" credits":" 点"),Ja=(n,e)=>Math.round(n*100/e)+"%";function dd(n){return window.addEventListener("palettechange",n),()=>window.removeEventListener("palettechange",n)}function hd(){return document.documentElement.dataset.theme==="dark"?Us.dark:Us.light}function fd({cell:n,data:e,en:t}){const{day:i,hour:r,value:s,task:a}=n,o=e.days[i],l=r>=6&&r<18?Du:Uu;return d.jsxs("div",{className:"oa-heat-tip","aria-hidden":"true","data-left":r>=12,style:{"--column":(r+.5)/24*100+"%","--row":(i+.5)/7*100+"%"},children:[d.jsxs("div",{className:"oa-heat-time",children:[d.jsx(l,{size:"1.2em",weight:"fill"}),h0[+t][i],d.jsx("span",{children:si(r)})]}),d.jsxs("div",{className:"oa-heat-detail",children:[d.jsxs("div",{children:[d.jsx("strong",{children:s}),t?s===1?"credit":"credits":"点",d.jsx("span",{children:f0[+t][a]})]}),d.jsxs("dl",{children:[d.jsxs("div",{children:[d.jsxs("dt",{children:[d.jsx(u0,{weight:"fill"}),t?"Day total":"当日用量"]}),d.jsx("dd",{children:t?o:ai(o,t)})]}),d.jsxs("div",{children:[d.jsxs("dt",{children:[d.jsx(d0,{weight:"fill"}),t?"Day share":"当日占比"]}),d.jsx("dd",{children:Ja(s,o)})]})]})]})]})}function pd({plan:n,en:e,active:t,quiet:i,children:r}){const[s,,a]=n,o=b.useMemo(()=>rd(s),[s]),l=b.useSyncExternalStore(dd,hd),{cells:c,peak:u,total:h,used:p,start:g,daily:x}=o,v=h0[+e],m=c[u],f=b.useId(),M=b.useRef(null),_=b.useRef(null),y=b.useRef(null),[L,E]=b.useState(null),[C,T]=b.useState(null),S=L??(t&&!i?C:null),w=c[S??u],k=a.toLocaleString("en-US"),B=h.toLocaleString("en-US");b.useLayoutEffect(()=>{const Y=cd(M.current,_.current,o,T);return y.current=Y,Y.destroy},[o]),b.useLayoutEffect(()=>y.current.update(t,i,L,l),[t,i,L,l]),b.useLayoutEffect(()=>{t||E(null)},[t]);function j(Y){if(Y.pointerType==="touch"&&!Y.buttons&&Y.type==="pointermove")return;const q=_.current.getBoundingClientRect(),J=(I,se)=>Math.min(se-1,Math.max(0,Math.floor(I*se)));E(24*J((Y.clientY-q.top)/q.height,7)+J((Y.clientX-q.left)/q.width,24))}function X(Y){const{day:q,hour:J}=w,I=q*24+J,se={ArrowLeft:I-(J>0?1:0),ArrowRight:I+(J<23?1:0),ArrowUp:I-(q>0?24:0),ArrowDown:I+(q<6?24:0),Home:q*24,End:q*24+23}[Y.key];if(Y.key==="Escape"){Y.stopPropagation(),E(null);return}se!==void 0&&(Y.preventDefault(),Y.stopPropagation(),E(se))}return d.jsxs("div",{className:"oa-heat-panel","data-hot":S!==null,children:[d.jsxs("div",{className:"oa-heat-head",children:[d.jsxs("div",{children:[r,d.jsxs("span",{children:[s," · ",x?e?B+" used · "+k+"/day":"共用 "+B+" 点 · 每天 "+k+" 点":e?d.jsxs(d.Fragment,{children:[B," / ",k,d.jsx("span",{className:"oa-heat-unit",children:" credits"})]}):"已用 "+B+" / "+k+" 点"]})]}),d.jsxs("div",{className:"oa-heat-peak",children:[d.jsx("span",{children:e?"Peak hour":"高峰时段"}),d.jsxs("div",{children:[v[m.day],"  ",si(m.hour)," ",d.jsx("b",{children:ai(m.value,e)})]})]})]}),d.jsxs("div",{className:"oa-heat-plot",children:[d.jsx("div",{className:"oa-heat-days","aria-hidden":"true",children:v.map((Y,q)=>d.jsx("span",{"data-lit":S!==null&&w.day===q,children:Y},q))}),d.jsxs("div",{className:"oa-heat-body",children:[d.jsx("div",{ref:_,className:"oa-heat-grid",role:"grid","aria-readonly":"true",tabIndex:0,"aria-label":e?"Hourly credit usage":"每小时点数用量","aria-activedescendant":S!==null?f+"-"+S:void 0,onPointerDown:j,onPointerMove:j,onPointerLeave:Y=>{Y.pointerType!=="touch"&&E(null)},onPointerCancel:()=>E(null),onFocus:Y=>{Y.target.matches(":focus-visible")&&E(u)},onBlur:()=>E(null),onKeyDown:X,children:v.map((Y,q)=>d.jsx("div",{role:"row",children:c.slice(q*24,q*24+24).map(({hour:J,value:I,task:se,tone:me})=>{const Q=q*24+J;return d.jsx("div",{id:f+"-"+Q,role:"gridcell","aria-selected":S===Q,"data-lit":w.day===q||w.hour===J,"aria-label":[Y,si(J),f0[+e][se],ai(I,e),e?"Day total":"当日用量",ai(o.days[q],e)].join(" "),style:{"--heat":l[me]}},Q)})},q))}),d.jsx("canvas",{className:"oa-heat-dust",ref:M,"aria-hidden":"true"}),d.jsx(fd,{cell:w,data:o,en:e})]}),d.jsx("div",{className:"oa-heat-hours","aria-hidden":"true",children:ud.map((Y,q)=>d.jsx("span",{"data-lit":S!==null&&w.hour===q,children:q%3===0?Y:""},q))})]}),d.jsxs("div",{className:"oa-heat-summary",children:[d.jsx("div",{children:e?si(g)+" to "+si(g+3)+" accounted for "+ai(p,e)+", "+Ja(p,h)+" of the weekly total.":si(g)+" 至 "+si(g+3)+" 共使用 "+ai(p,e)+"，占七日用量的 "+Ja(p,h)+"。"}),d.jsxs("div",{className:"oa-heat-scale",children:["0",d.jsx("i",{"aria-hidden":"true",style:{backgroundImage:"linear-gradient(to right,"+l.join(",")+")"}}),ai(o.high,e),d.jsx("span",{children:"UTC+8"})]})]})]})}const md=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M190,115.31,217.21,89.7l.26-.26a36,36,0,0,0-50.91-50.91c-.09.08-.17.17-.26.26L140.69,66,60.1,36.71A12,12,0,0,0,47.52,39.5l-24,24A12,12,0,0,0,25.34,82l59.83,39.88L75,132H56a12,12,0,0,0-8.48,3.51l-24,24a12,12,0,0,0,4,19.62l35.23,14.1,14.06,35.14.09.22a12,12,0,0,0,19.76,3.7l23.81-23.81A12,12,0,0,0,124,200V181l10.13-10.13L174,230.65a12,12,0,0,0,18.47,1.83l24-24a12,12,0,0,0,2.79-12.59Zm-4.11,89.85L146,145.33a12,12,0,0,0-8.8-5.28A11.66,11.66,0,0,0,136,140a12,12,0,0,0-8.49,3.52l-24,24A12,12,0,0,0,100,176v19l-7.62,7.62-9.24-23.1a12,12,0,0,0-6.69-6.69l-23.1-9.24L61,156H80a12,12,0,0,0,8.48-3.51l24-24A12,12,0,0,0,110.66,110L50.84,70.12l8.24-8.25,80.83,29.39a12,12,0,0,0,12.84-3.05l30.89-32.82a12,12,0,0,1,17,17l-32.82,30.89a12,12,0,0,0-3.06,12.84l29.4,80.82Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M209,81l-33,31,32,88-24,24-48-72-24,24v24L88,224,72,184,32,168l24-24H80l24-24L32,72,56,48l88,32,31-33A24,24,0,0,1,209,81Z",opacity:"0.2"}),b.createElement("path",{d:"M185.33,114.21l29.14-27.43.17-.16a32,32,0,0,0-45.26-45.26l-.16.17L141.79,70.67l-83-30.2a8,8,0,0,0-8.39,1.86l-24,24a8,8,0,0,0,1.22,12.31l63.89,42.59L76.69,136H56a8,8,0,0,0-5.65,2.34l-24,24A8,8,0,0,0,29,175.42l36.82,14.73,14.7,36.75.06.16a8,8,0,0,0,13.18,2.47l23.87-23.88A8,8,0,0,0,120,200V179.31l14.76-14.76,42.59,63.89a8,8,0,0,0,12.31,1.22l24-24a8,8,0,0,0,1.86-8.39Zm-.07,97.23-42.59-63.89A8,8,0,0,0,136.8,144a7.09,7.09,0,0,0-.79,0,8,8,0,0,0-5.66,2.34l-24,24A8,8,0,0,0,104,176v20.69L90.93,209.76,79.43,181A8,8,0,0,0,75,176.57l-28.74-11.5L59.32,152H80a8,8,0,0,0,5.66-2.34l24-24a8,8,0,0,0-1.22-12.32L44.56,70.74l13.5-13.49,83.22,30.26a8,8,0,0,0,8.56-2l30.94-32.88A16,16,0,0,1,203.4,75.22l-32.87,30.94a8,8,0,0,0-2,8.56l30.26,83.22Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M215.52,197.26a8,8,0,0,1-1.86,8.39l-24,24A8,8,0,0,1,184,232a7.09,7.09,0,0,1-.79,0,8,8,0,0,1-5.87-3.52l-44.07-66.12L112,183.59V208a8,8,0,0,1-2.34,5.65s-14,14.06-15.88,15.88A7.91,7.91,0,0,1,91,231.41a8,8,0,0,1-10.41-4.35l-.06-.15-14.7-36.76L29,175.42a8,8,0,0,1-2.69-13.08l16-16A8,8,0,0,1,48,144H72.4l21.27-21.27L27.56,78.65a8,8,0,0,1-1.22-12.32l24-24a8,8,0,0,1,8.39-1.86l85.94,31.25L176.2,40.19a28,28,0,0,1,39.6,39.6l-31.53,31.53Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M183,113.65l30.1-28.32.13-.13A30,30,0,0,0,170.8,42.77l-.13.13L142.35,73,58.05,42.35a6,6,0,0,0-6.29,1.39l-24,24A6,6,0,0,0,28.67,77l65.92,43.94L77.52,138H56a6,6,0,0,0-4.24,1.76l-24,24a6,6,0,0,0,2,9.82l37.62,15,15,37.56,0,.12a6,6,0,0,0,7.81,3.27,5.94,5.94,0,0,0,2.07-1.41l23.91-23.91A6,6,0,0,0,118,200V178.48l17.07-17.07L179,227.33a6,6,0,0,0,9.23.91l24-24a6,6,0,0,0,1.39-6.29Zm1.94,100.93L141,148.66a6,6,0,0,0-4.4-2.64l-.59,0a6,6,0,0,0-4.24,1.76l-24,24A6,6,0,0,0,106,176v21.52L90.2,213.32,77.57,181.77a6,6,0,0,0-3.34-3.35L42.68,165.8,58.49,150H80a6,6,0,0,0,4.25-1.76l24-24a6,6,0,0,0-.92-9.23L41.42,71.06,57.54,54.93,142,85.63a6,6,0,0,0,6.42-1.53l31-32.9A18,18,0,0,1,204.8,76.66l-32.9,31a6,6,0,0,0-1.53,6.42l30.7,84.41Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M185.33,114.21l29.14-27.42.17-.17a32,32,0,0,0-45.26-45.26c0,.06-.11.11-.17.17L141.79,70.67l-83-30.2a8,8,0,0,0-8.39,1.86l-24,24a8,8,0,0,0,1.22,12.31l63.89,42.59L76.69,136H56a8,8,0,0,0-5.65,2.34l-24,24A8,8,0,0,0,29,175.42l36.82,14.73,14.7,36.75.06.16a8,8,0,0,0,13.18,2.47l23.87-23.88A8,8,0,0,0,120,200V179.31l14.76-14.76,42.59,63.89a8,8,0,0,0,12.31,1.22l24-24a8,8,0,0,0,1.86-8.39Zm-.07,97.23-42.59-63.88A8,8,0,0,0,136.8,144c-.27,0-.53,0-.79,0a8,8,0,0,0-5.66,2.35l-24,24A8,8,0,0,0,104,176v20.69L90.93,209.76,79.43,181A8,8,0,0,0,75,176.57l-28.74-11.5L59.32,152H80a8,8,0,0,0,5.66-2.34l24-24a8,8,0,0,0-1.22-12.32L44.56,70.74l13.5-13.49,83.22,30.26a8,8,0,0,0,8.56-2L180.78,52.6A16,16,0,0,1,203.4,75.23l-32.87,30.93a8,8,0,0,0-2,8.56l30.26,83.22Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M180.67,113.1l31.05-29.23.09-.08a28,28,0,0,0-39.6-39.6l-.08.09L142.9,75.33,57.37,44.23a4,4,0,0,0-4.2.93l-24,24a4,4,0,0,0,.61,6.16l68,45.29L78.35,140H56a4,4,0,0,0-2.83,1.18l-24,24a4,4,0,0,0,1.34,6.54l38.42,15.36,15.34,38.37,0,.09a4,4,0,0,0,6.59,1.23l23.93-23.93A4,4,0,0,0,116,200V177.65l19.38-19.38,45.29,67.95a4,4,0,0,0,6.16.61l24-24a4,4,0,0,0,.93-4.2Zm4,104.62-45.29-67.94A4,4,0,0,0,136.4,148l-.39,0a4,4,0,0,0-2.83,1.18l-24,24A4,4,0,0,0,108,176v22.34L89.47,216.88,75.72,182.51a4,4,0,0,0-2.23-2.23L39.12,166.53,57.66,148H80a4,4,0,0,0,2.83-1.17l24-24a4,4,0,0,0-.61-6.16L38.28,71.37,57,52.62l85.61,31.13a4,4,0,0,0,4.28-1l31-32.93A20,20,0,0,1,206.2,78.09l-32.93,31a4,4,0,0,0-1,4.28L203.38,199Z"}))]]),p0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:md}));p0.displayName="AirplaneTiltIcon";const gd=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M224,196h-4V40a12,12,0,0,0-12-12H152a12,12,0,0,0-12,12V76H96A12,12,0,0,0,84,88v36H48a12,12,0,0,0-12,12v60H32a12,12,0,0,0,0,24H224a12,12,0,0,0,0-24ZM164,52h32V196H164Zm-56,48h32v96H108ZM60,148H84v48H60Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,40V208H152V40Z",opacity:"0.2"}),b.createElement("path",{d:"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M232,208a8,8,0,0,1-8,8H32a8,8,0,0,1,0-16h8V136a8,8,0,0,1,8-8H72a8,8,0,0,1,8,8v64H96V88a8,8,0,0,1,8-8h32a8,8,0,0,1,8,8V200h16V40a8,8,0,0,1,8-8h40a8,8,0,0,1,8,8V200h8A8,8,0,0,1,232,208Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M224,202H214V40a6,6,0,0,0-6-6H152a6,6,0,0,0-6,6V82H96a6,6,0,0,0-6,6v42H48a6,6,0,0,0-6,6v66H32a6,6,0,0,0,0,12H224a6,6,0,0,0,0-12ZM158,46h44V202H158ZM102,94h44V202H102ZM54,142H90v60H54Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M224,200h-8V40a8,8,0,0,0-8-8H152a8,8,0,0,0-8,8V80H96a8,8,0,0,0-8,8v40H48a8,8,0,0,0-8,8v64H32a8,8,0,0,0,0,16H224a8,8,0,0,0,0-16ZM160,48h40V200H160ZM104,96h40V200H104ZM56,144H88v56H56Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M224,204H212V40a4,4,0,0,0-4-4H152a4,4,0,0,0-4,4V84H96a4,4,0,0,0-4,4v44H48a4,4,0,0,0-4,4v68H32a4,4,0,0,0,0,8H224a4,4,0,0,0,0-8ZM156,44h48V204H156ZM100,92h48V204H100ZM52,140H92v64H52Z"}))]]),m0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:gd}));m0.displayName="ChartBarIcon";const xd=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M180,232a12,12,0,0,1-12,12H88a12,12,0,0,1,0-24h80A12,12,0,0,1,180,232Zm40-128a91.51,91.51,0,0,1-35.17,72.35A12.26,12.26,0,0,0,180,186v2a20,20,0,0,1-20,20H96a20,20,0,0,1-20-20v-2a12,12,0,0,0-4.7-9.51A91.57,91.57,0,0,1,36,104.52C35.73,54.69,76,13.2,125.79,12A92,92,0,0,1,220,104Zm-24,0a68,68,0,0,0-69.65-68C89.56,36.88,59.8,67.55,60,104.38a67.71,67.71,0,0,0,26.1,53.19A35.87,35.87,0,0,1,100,184h56.1A36.13,36.13,0,0,1,170,157.49,67.68,67.68,0,0,0,196,104Zm-20.07-5.32a48.5,48.5,0,0,0-31.91-40,12,12,0,0,0-8,22.62,24.31,24.31,0,0,1,16.09,20,12,12,0,0,0,23.86-2.64Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,104a79.86,79.86,0,0,1-30.59,62.92A24.29,24.29,0,0,0,168,186v6a8,8,0,0,1-8,8H96a8,8,0,0,1-8-8v-6a24.11,24.11,0,0,0-9.3-19A79.87,79.87,0,0,1,48,104.45C47.76,61.09,82.72,25,126.07,24A80,80,0,0,1,208,104Z",opacity:"0.2"}),b.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-32.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M174,232a6,6,0,0,1-6,6H88a6,6,0,0,1,0-12h80A6,6,0,0,1,174,232Zm40-128a85.56,85.56,0,0,1-32.88,67.64A18.23,18.23,0,0,0,174,186v6a14,14,0,0,1-14,14H96a14,14,0,0,1-14-14v-6a18,18,0,0,0-7-14.23h0a85.59,85.59,0,0,1-33-67.24C41.74,57.91,79.39,19.12,125.93,18A86,86,0,0,1,214,104Zm-12,0a74,74,0,0,0-75.79-74C86.17,31,53.78,64.34,54,104.42a73.67,73.67,0,0,0,28.4,57.87A29.92,29.92,0,0,1,94,186v6a2,2,0,0,0,2,2h64a2,2,0,0,0,2-2v-6a30.18,30.18,0,0,1,11.7-23.78A73.59,73.59,0,0,0,202,104Zm-20.08-9A55.58,55.58,0,0,0,137,50.08a6,6,0,1,0-2,11.84C152.38,64.84,167.13,79.6,170.08,97a6,6,0,0,0,5.91,5,6.87,6.87,0,0,0,1-.08A6,6,0,0,0,181.92,95Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M176,232a8,8,0,0,1-8,8H88a8,8,0,0,1,0-16h80A8,8,0,0,1,176,232Zm40-128a87.55,87.55,0,0,1-33.64,69.21A16.24,16.24,0,0,0,176,186v6a16,16,0,0,1-16,16H96a16,16,0,0,1-16-16v-6a16,16,0,0,0-6.23-12.66A87.59,87.59,0,0,1,40,104.49C39.74,56.83,78.26,17.14,125.88,16A88,88,0,0,1,216,104Zm-16,0a72,72,0,0,0-73.74-72c-39,.92-70.47,33.39-70.26,72.39a71.65,71.65,0,0,0,27.64,56.3A32,32,0,0,1,96,186v6h64v-6a32.15,32.15,0,0,1,12.47-25.35A71.65,71.65,0,0,0,200,104Zm-16.11-9.34a57.6,57.6,0,0,0-46.56-46.55,8,8,0,0,0-2.66,15.78c16.57,2.79,30.63,16.85,33.44,33.45A8,8,0,0,0,176,104a9,9,0,0,0,1.35-.11A8,8,0,0,0,183.89,94.66Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M172,232a4,4,0,0,1-4,4H88a4,4,0,0,1,0-8h80A4,4,0,0,1,172,232Zm40-128a83.59,83.59,0,0,1-32.11,66.06A20.2,20.2,0,0,0,172,186v6a12,12,0,0,1-12,12H96a12,12,0,0,1-12-12v-6a20,20,0,0,0-7.76-15.81A83.58,83.58,0,0,1,44,104.47C43.75,59,80.52,21.09,126,20a84,84,0,0,1,86,84Zm-8,0a76,76,0,0,0-77.83-76C85,29,51.77,63.27,52,104.43a75.62,75.62,0,0,0,29.17,59.43A28,28,0,0,1,92,186v6a4,4,0,0,0,4,4h64a4,4,0,0,0,4-4v-6a28.14,28.14,0,0,1,10.94-22.2A75.62,75.62,0,0,0,204,104ZM136.66,52.06a4,4,0,0,0-1.32,7.88C153.53,63,169,78.45,172.06,96.67A4,4,0,0,0,176,100a3.88,3.88,0,0,0,.67-.06,4,4,0,0,0,3.27-4.61A53.51,53.51,0,0,0,136.66,52.06Z"}))]]),g0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:xd}));g0.displayName="LightbulbIcon";function Qa({src:n,desktop:e=!1,children:t}){const i=Qe.useId();return d.jsxs(d.Fragment,{children:[d.jsx("defs",{children:d.jsx("clipPath",{id:i,children:t})}),d.jsx("image",{href:n,width:e?1440:390,height:e?1024:844,clipPath:"url(#"+i+")"})]})}const vd=["Who are you?","Plan a trip for me","Translate a product brief","Organize my project notes","Summarize this report","Write a business email"],_d=[["Write an email",ku],["Plan a weekend trip",p0],["Summarize a report",m0],["Review a proposal",g0]];function Tl({mobile:n=!1}){const e=n?195:844,t=n?[[68,516],[68,596]]:[[356,381],[1104,329],[380,635],[1104,693]],i=[["Polish writing","Make your writing flow naturally."],["Web search","Find answers with sources."],["Ask your library","Get answers from your files."],["Summarize files","Get a summary, then ask questions."]];return d.jsxs(d.Fragment,{children:[d.jsxs("g",{textAnchor:"middle",children:[d.jsx("text",{x:e,y:n?170:185,fill:"#4b5363",children:"Welcome to One AI"}),d.jsx("text",{x:e,y:n?209:236,fontWeight:"700",fontSize:n?22:38,letterSpacing:"-.035em",children:"What would you like to ask?"}),d.jsx("text",{x:e,y:n?437:773,fontWeight:"600",fill:"#0656ff",children:"Start a new chat"}),d.jsxs("text",{x:e,y:n?461:797,fill:"#596170",fontSize:"12",children:[n?"Tap":"Click"," the sphere to start a chat"]})]}),t.map(([r,s],a)=>d.jsxs("g",{children:[d.jsx("text",{x:r,y:s,fontSize:"16",fontWeight:"650",children:i[a][0]}),d.jsx("text",{x:r,y:s+28,fill:"#4b5363",children:i[a][1]})]},a)),d.jsx("text",{x:"76",y:n?717:835,fontWeight:"600",children:"Upgrade plan"}),d.jsx("text",{x:"76",y:n?739:857,fill:"#4b5363",fontSize:"12",children:"Unlock more AI tools"})]})}function yd({web:n,phone:e}){return d.jsxs(d.Fragment,{children:[d.jsxs("svg",{role:"img","aria-label":"One AI home screen, desktop",className:"oa-ui oa-web oa-desktop",viewBox:"0 0 1440 1024",children:[d.jsxs("g",{fill:"white",fillOpacity:".4",stroke:"white",strokeOpacity:".6",children:[d.jsx("rect",{width:"248",height:"1024"}),d.jsx("rect",{x:"292",y:"24",width:"1104",height:"72",rx:"16"}),d.jsx("rect",{x:"16",y:"296",width:"216",height:"44",rx:"22"}),d.jsx("rect",{x:"16",y:"804",width:"216",height:"72",rx:"36"}),d.jsx("rect",{x:"334",y:"846",width:"1020",height:"128",rx:"24"})]}),d.jsx("rect",{x:"16",y:"96",width:"216",height:"44",rx:"22",fill:"#0556ff"}),d.jsx("rect",{x:"1140",y:"44",width:"112",height:"32",rx:"16",fill:"#d9edff"}),d.jsxs(Qa,{src:n,desktop:!0,children:[d.jsx("rect",{width:"246",height:"84"}),d.jsx("rect",{x:"20",y:"154",width:"33",height:"78"}),d.jsx("circle",{cx:"38",cy:"318",r:"12"}),d.jsx("circle",{cx:"48",cy:"840",r:"22"}),d.jsx("rect",{x:"22",y:"900",width:"29",height:"88"}),d.jsx("rect",{x:"190",y:"966",width:"24",height:"12"}),d.jsx("circle",{cx:"1164",cy:"60",r:"10"}),d.jsx("rect",{x:"1264",y:"26",width:"128",height:"68"}),d.jsx("circle",{cx:"842",cy:"534",r:"206"}),[[338,388],[1086,336],[362,642],[1086,700]].map(([t,i])=>d.jsx("circle",{cx:t,cy:i,r:"11"},t+i))]}),d.jsx("text",{x:"124",y:"124",fill:"white",textAnchor:"middle",fontWeight:"600",children:"New chat"}),d.jsx("text",{x:"58",y:"176",children:"Chat history"}),d.jsx("text",{x:"58",y:"220",children:"Personal library"}),d.jsx("text",{x:"16",y:"284",fontWeight:"600",children:"Recent chats"}),d.jsx("text",{x:"60",y:"323",fill:"#596170",children:"Search recent chats"}),vd.map((t,i)=>d.jsx("text",{x:"24",y:372+i*52,children:t},t)),d.jsx("text",{x:"58",y:"920",children:"Invite and earn"}),d.jsx("text",{x:"54",y:"970",children:"Signed out"}),d.jsx("text",{x:"54",y:"989",fontSize:"12",fill:"#596170",children:"Profile"}),d.jsx("text",{x:"1180",y:"66",fontWeight:"600",children:"Upgrade"}),d.jsx(Tl,{}),d.jsx("text",{x:"358",y:"888",fontSize:"16",fontWeight:"650",children:"Try asking"}),_d.map(([t,i],r)=>d.jsxs("g",{transform:"translate("+(358+r*249)+" 906)",children:[d.jsx("rect",{width:"226",height:"44",rx:"22",fill:"white",opacity:".65"}),d.jsx(i,{x:"22",y:"13",size:18,color:"#0556ff"}),d.jsx("text",{x:"50",y:"28",children:t})]},t))]}),d.jsxs("svg",{role:"img","aria-label":"One AI home screen, mobile",className:"oa-ui oa-web oa-mobile",viewBox:"0 0 390 844",children:[d.jsx("rect",{x:"16",y:"689",width:"358",height:"66",rx:"33",fill:"white",opacity:".72"}),d.jsxs(Qa,{src:e,children:[d.jsx("rect",{width:"390",height:"88"}),d.jsx("circle",{cx:"194",cy:"324",r:"93"}),d.jsx("rect",{x:"23",y:"496",width:"34",height:"120"}),d.jsx("rect",{x:"174",y:"656",width:"41",height:"14"}),d.jsx("circle",{cx:"48",cy:"722",r:"22"}),d.jsx("rect",{x:"125",y:"823",width:"140",height:"10"})]}),d.jsx(Tl,{mobile:!0})]})]})}const Md=["Check sign-up data","Calculate conversion rates","Find the largest drop","Check sign-up totals","Summarize findings"],Sd={thinkrun:{title:"Thinking…",detail:["Comparing conversion rates for each step","across both weeks."],rows:[296,336,376,468,508]},thinkbad:{title:"Analysis interrupted",detail:["Couldn’t load the data. The first two steps","have been saved."],rows:[300,344,388,464,504]},thinkend:{title:"Deep thinking",detail:["Form submissions fell from 90% to 75%,","a drop of 15 percentage points."],rows:[300,344,388,480,524]}};function bd({stage:n}){const{title:e,detail:t,rows:i}=Sd[n],r=n==="thinkend",s=n==="thinkbad",a=s?"#ff7778":"#82adff";return d.jsxs(d.Fragment,{children:[d.jsx("text",{x:"44",y:"259",fontSize:"16",fontWeight:"650",children:e}),d.jsxs("text",{x:"334",y:"259",textAnchor:"end",fill:"#a6afbe",children:[r?5:2," / 5 complete"]}),d.jsx("path",{d:"M28 "+i[0]+"V"+i[4],stroke:"#2b3341"}),Md.map((o,l)=>{const c=l<2||r,u=c?"#f1f3f7":l===2?a:"#a6afbe",h=c?"Done":l===2?s?"Failed":"Running":s?"Skipped":"Pending";return d.jsxs("g",{transform:"translate(28 "+i[l]+")",children:[d.jsx("circle",{r:c||l===2?9:6,fill:c?"#0656ff":l===2&&s?a:"#171b22",stroke:c?"none":l===2?a:"#414855"}),c?d.jsx("path",{d:"M-4 0l3 3 5-6",fill:"none",stroke:"white",strokeWidth:"1.4"}):l===2&&(s?d.jsx("text",{y:"5",textAnchor:"middle",fill:"white",children:"!"}):d.jsx("circle",{r:"4",fill:a})),d.jsx("text",{x:"24",y:"5",fill:u,children:o}),d.jsx("text",{x:"308",y:"5",fill:c?"#a6afbe":u,textAnchor:"end",fontSize:"12",children:h})]},o)}),t.map((o,l)=>d.jsx("text",{x:"52",y:i[2]+36+l*22,fill:"#b0b8c5",children:o},o))]})}function wd({src:n,stage:e,label:t}){const i=e==="thinkrun";return d.jsxs("svg",{role:"img","aria-label":t,className:"oa-ui oa-hand",viewBox:"0 0 390 844",children:[d.jsx("rect",{x:"80",y:"104",width:"278",height:"72",rx:"16",fill:"#242a33"}),d.jsx("rect",{x:"16",y:"630",width:"358",height:"156",rx:"16",fill:"#23262e"}),d.jsxs(Qa,{src:n,children:[d.jsx("rect",{width:"390",height:"88"}),d.jsx("rect",{x:"12",y:"189",width:"90",height:"33"}),d.jsx("rect",{x:"14",y:"240",width:"26",height:"26"}),i&&d.jsx("circle",{cx:"195",cy:"598",r:"20"}),d.jsx("circle",{cx:"40",cy:"664",r:"11"}),d.jsx("rect",{x:"28",y:"742",width:"113",height:"40"}),d.jsx("rect",{x:"283",y:"742",width:"80",height:"40"}),d.jsx("rect",{x:"135",y:"821",width:"120",height:"10"})]}),d.jsx("text",{x:"94",y:"126",children:"Compare sign-ups over two weeks."}),d.jsx("text",{x:"94",y:"146",children:"Where did conversion drop?"}),d.jsx("text",{x:"94",y:"166",children:"Suggest two things to check."}),d.jsx(bd,{stage:e}),e==="thinkbad"&&d.jsxs(d.Fragment,{children:[d.jsx("text",{x:"16",y:"547",fill:"#b0b8c5",children:"Analysis failed. No credits used."}),d.jsx("rect",{x:"16",y:"564",width:"80",height:"44",rx:"22",fill:"#303641"}),d.jsx("text",{x:"56",y:"591",textAnchor:"middle",children:"Retry"})]}),e==="thinkend"&&d.jsxs(d.Fragment,{children:[d.jsx("text",{x:"16",y:"578",fontSize:"16",fontWeight:"650",children:"Fewer visitors submitted the form."}),d.jsx("text",{x:"16",y:"602",children:"Both weeks had 5,000 visitors. The drop from"}),d.jsx("text",{x:"16",y:"622",children:"90% to 75% meant 750 fewer submissions."})]}),d.jsx("text",{x:"58",y:"670",children:"Standard chat"}),d.jsx("text",{x:"32",y:"712",fontSize:"16",fill:"#b0b8c5",children:i?"Generating a response…":"Ask a follow-up…"}),i&&d.jsx("text",{x:"146",y:"767",fill:"#82adff",children:"Deep thinking"}),d.jsx("text",{x:"195",y:"808",fontSize:"12",textAnchor:"middle",fill:"#a6afbe",children:"One AI can make mistakes. Check important facts."})]})}const Ed=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208.49,191.51a12,12,0,0,1-17,17L128,145,64.49,208.49a12,12,0,0,1-17-17L111,128,47.51,64.49a12,12,0,0,1,17-17L128,111l63.51-63.52a12,12,0,0,1,17,17L145,128Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M216,56V200a16,16,0,0,1-16,16H56a16,16,0,0,1-16-16V56A16,16,0,0,1,56,40H200A16,16,0,0,1,216,56Z",opacity:"0.2"}),b.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM181.66,170.34a8,8,0,0,1-11.32,11.32L128,139.31,85.66,181.66a8,8,0,0,1-11.32-11.32L116.69,128,74.34,85.66A8,8,0,0,1,85.66,74.34L128,116.69l42.34-42.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M204.24,195.76a6,6,0,1,1-8.48,8.48L128,136.49,60.24,204.24a6,6,0,0,1-8.48-8.48L119.51,128,51.76,60.24a6,6,0,0,1,8.48-8.48L128,119.51l67.76-67.75a6,6,0,0,1,8.48,8.48L136.49,128Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M202.83,197.17a4,4,0,0,1-5.66,5.66L128,133.66,58.83,202.83a4,4,0,0,1-5.66-5.66L122.34,128,53.17,58.83a4,4,0,0,1,5.66-5.66L128,122.34l69.17-69.17a4,4,0,1,1,5.66,5.66L133.66,128Z"}))]]),x0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:Ed}));x0.displayName="XIcon";const Ad=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M108,60A16,16,0,1,1,92,44,16,16,0,0,1,108,60Zm56,16a16,16,0,1,0-16-16A16,16,0,0,0,164,76ZM92,112a16,16,0,1,0,16,16A16,16,0,0,0,92,112Zm72,0a16,16,0,1,0,16,16A16,16,0,0,0,164,112ZM92,180a16,16,0,1,0,16,16A16,16,0,0,0,92,180Zm72,0a16,16,0,1,0,16,16A16,16,0,0,0,164,180Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,32V224a16,16,0,0,1-16,16H64a16,16,0,0,1-16-16V32A16,16,0,0,1,64,16H192A16,16,0,0,1,208,32Z",opacity:"0.2"}),b.createElement("path",{d:"M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M192,16H64A16,16,0,0,0,48,32V224a16,16,0,0,0,16,16H192a16,16,0,0,0,16-16V32A16,16,0,0,0,192,16ZM100,200a12,12,0,1,1,12-12A12,12,0,0,1,100,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,100,80Zm56,120a12,12,0,1,1,12-12A12,12,0,0,1,156,200Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,140Zm0-60a12,12,0,1,1,12-12A12,12,0,0,1,156,80Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M102,60A10,10,0,1,1,92,50,10,10,0,0,1,102,60Zm62,10a10,10,0,1,0-10-10A10,10,0,0,0,164,70ZM92,118a10,10,0,1,0,10,10A10,10,0,0,0,92,118Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,118ZM92,186a10,10,0,1,0,10,10A10,10,0,0,0,92,186Zm72,0a10,10,0,1,0,10,10A10,10,0,0,0,164,186Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M104,60A12,12,0,1,1,92,48,12,12,0,0,1,104,60Zm60,12a12,12,0,1,0-12-12A12,12,0,0,0,164,72ZM92,116a12,12,0,1,0,12,12A12,12,0,0,0,92,116Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,116ZM92,184a12,12,0,1,0,12,12A12,12,0,0,0,92,184Zm72,0a12,12,0,1,0,12,12A12,12,0,0,0,164,184Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M100,60a8,8,0,1,1-8-8A8,8,0,0,1,100,60Zm64,8a8,8,0,1,0-8-8A8,8,0,0,0,164,68ZM92,120a8,8,0,1,0,8,8A8,8,0,0,0,92,120Zm72,0a8,8,0,1,0,8,8A8,8,0,0,0,164,120ZM92,188a8,8,0,1,0,8,8A8,8,0,0,0,92,188Zm72,0a8,8,0,1,0,8,8A8,8,0,0,0,164,188Z"}))]]),v0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:Ad}));v0.displayName="DotsSixVerticalIcon";const Cd=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M230.14,70.54,185.46,25.85a20,20,0,0,0-28.29,0L33.86,149.17A19.85,19.85,0,0,0,28,163.31V208a20,20,0,0,0,20,20H92.69a19.86,19.86,0,0,0,14.14-5.86L230.14,98.82a20,20,0,0,0,0-28.28ZM91,204H52V165l84-84,39,39ZM192,103,153,64l18.34-18.34,39,39Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M221.66,90.34,192,120,136,64l29.66-29.66a8,8,0,0,1,11.31,0L221.66,79A8,8,0,0,1,221.66,90.34Z",opacity:"0.2"}),b.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M225.9,74.78,181.21,30.09a14,14,0,0,0-19.8,0L38.1,153.41a13.94,13.94,0,0,0-4.1,9.9V208a14,14,0,0,0,14,14H92.69a13.94,13.94,0,0,0,9.9-4.1L225.9,94.58a14,14,0,0,0,0-19.8ZM94.1,209.41a2,2,0,0,1-1.41.59H48a2,2,0,0,1-2-2V163.31a2,2,0,0,1,.59-1.41L136,72.48,183.51,120ZM217.41,86.1,192,111.51,144.49,64,169.9,38.58a2,2,0,0,1,2.83,0l44.68,44.69a2,2,0,0,1,0,2.83Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M227.31,73.37,182.63,28.68a16,16,0,0,0-22.63,0L36.69,152A15.86,15.86,0,0,0,32,163.31V208a16,16,0,0,0,16,16H92.69A15.86,15.86,0,0,0,104,219.31L227.31,96a16,16,0,0,0,0-22.63ZM92.69,208H48V163.31l88-88L180.69,120ZM192,108.68,147.31,64l24-24L216,84.68Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M224.49,76.2,179.8,31.51a12,12,0,0,0-17,0L133.17,61.17h0L39.52,154.83A11.9,11.9,0,0,0,36,163.31V208a12,12,0,0,0,12,12H92.69a12,12,0,0,0,8.48-3.51L224.48,93.17a12,12,0,0,0,0-17Zm-129,134.63A4,4,0,0,1,92.69,212H48a4,4,0,0,1-4-4V163.31a4,4,0,0,1,1.17-2.83L136,69.65,186.34,120ZM218.83,87.51,192,114.34,141.66,64l26.82-26.83a4,4,0,0,1,5.66,0l44.69,44.68a4,4,0,0,1,0,5.66Z"}))]]),_0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:Cd}));_0.displayName="PencilSimpleIcon";const Td=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M232.49,80.49l-128,128a12,12,0,0,1-17,0l-56-56a12,12,0,1,1,17-17L96,183,215.51,63.51a12,12,0,0,1,17,17Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M232,56V200a16,16,0,0,1-16,16H40a16,16,0,0,1-16-16V56A16,16,0,0,1,40,40H216A16,16,0,0,1,232,56Z",opacity:"0.2"}),b.createElement("path",{d:"M205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M216,40H40A16,16,0,0,0,24,56V200a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A16,16,0,0,0,216,40ZM205.66,85.66l-96,96a8,8,0,0,1-11.32,0l-40-40a8,8,0,0,1,11.32-11.32L104,164.69l90.34-90.35a8,8,0,0,1,11.32,11.32Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M228.24,76.24l-128,128a6,6,0,0,1-8.48,0l-56-56a6,6,0,0,1,8.48-8.48L96,191.51,219.76,67.76a6,6,0,0,1,8.48,8.48Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M229.66,77.66l-128,128a8,8,0,0,1-11.32,0l-56-56a8,8,0,0,1,11.32-11.32L96,188.69,218.34,66.34a8,8,0,0,1,11.32,11.32Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M226.83,74.83l-128,128a4,4,0,0,1-5.66,0l-56-56a4,4,0,0,1,5.66-5.66L96,194.34,221.17,69.17a4,4,0,1,1,5.66,5.66Z"}))]]),el=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:Td}));el.displayName="CheckIcon";const Rd=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M216.49,79.52l-56-56A12,12,0,0,0,152,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V88A12,12,0,0,0,216.49,79.52ZM160,57l23,23H160ZM60,212V44h76V92a12,12,0,0,0,12,12h48V212Zm112-80a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,132Zm0,40a12,12,0,0,1-12,12H96a12,12,0,0,1,0-24h64A12,12,0,0,1,172,172Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,88H152V32Z",opacity:"0.2"}),b.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,176H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm0-32H96a8,8,0,0,1,0-16h64a8,8,0,0,1,0,16Zm-8-56V44l44,44Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M212.24,83.76l-56-56A6,6,0,0,0,152,26H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V88A6,6,0,0,0,212.24,83.76ZM158,46.48,193.52,82H158ZM200,218H56a2,2,0,0,1-2-2V40a2,2,0,0,1,2-2h90V88a6,6,0,0,0,6,6h50V216A2,2,0,0,1,200,218Zm-34-82a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,136Zm0,32a6,6,0,0,1-6,6H96a6,6,0,0,1,0-12h64A6,6,0,0,1,166,168Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M213.66,82.34l-56-56A8,8,0,0,0,152,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V88A8,8,0,0,0,213.66,82.34ZM160,51.31,188.69,80H160ZM200,216H56V40h88V88a8,8,0,0,0,8,8h48V216Zm-32-80a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,136Zm0,32a8,8,0,0,1-8,8H96a8,8,0,0,1,0-16h64A8,8,0,0,1,168,168Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M210.83,85.17l-56-56A4,4,0,0,0,152,28H56A12,12,0,0,0,44,40V216a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V88A4,4,0,0,0,210.83,85.17ZM156,41.65,198.34,84H156ZM200,220H56a4,4,0,0,1-4-4V40a4,4,0,0,1,4-4h92V88a4,4,0,0,0,4,4h52V216A4,4,0,0,1,200,220Zm-36-84a4,4,0,0,1-4,4H96a4,4,0,0,1,0-8h64A4,4,0,0,1,164,136Zm0,32a4,4,0,0,1-4,4H96a4,4,0,0,1,0-8h64A4,4,0,0,1,164,168Z"}))]]),Sr=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:Rd}));Sr.displayName="FileTextIcon";const Ld=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M232.49,215.51,185,168a92.12,92.12,0,1,0-17,17l47.53,47.54a12,12,0,0,0,17-17ZM44,112a68,68,0,1,1,68,68A68.07,68.07,0,0,1,44,112Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M192,112a80,80,0,1,1-80-80A80,80,0,0,1,192,112Z",opacity:"0.2"}),b.createElement("path",{d:"M229.66,218.34,179.6,168.28a88.21,88.21,0,1,0-11.32,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M168,112a56,56,0,1,1-56-56A56,56,0,0,1,168,112Zm61.66,117.66a8,8,0,0,1-11.32,0l-50.06-50.07a88,88,0,1,1,11.32-11.31l50.06,50.06A8,8,0,0,1,229.66,229.66ZM112,184a72,72,0,1,0-72-72A72.08,72.08,0,0,0,112,184Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M228.24,219.76l-51.38-51.38a86.15,86.15,0,1,0-8.48,8.48l51.38,51.38a6,6,0,0,0,8.48-8.48ZM38,112a74,74,0,1,1,74,74A74.09,74.09,0,0,1,38,112Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M229.66,218.34l-50.07-50.06a88.11,88.11,0,1,0-11.31,11.31l50.06,50.07a8,8,0,0,0,11.32-11.32ZM40,112a72,72,0,1,1,72,72A72.08,72.08,0,0,1,40,112Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M226.83,221.17l-52.7-52.7a84.1,84.1,0,1,0-5.66,5.66l52.7,52.7a4,4,0,0,0,5.66-5.66ZM36,112a76,76,0,1,1,76,76A76.08,76.08,0,0,1,36,112Z"}))]]),eo=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:Ld}));eo.displayName="MagnifyingGlassIcon";const Pd=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M250.73,210.63l-56-112a12,12,0,0,0-21.46,0l-20.52,41A84.2,84.2,0,0,1,114,126.22,107.48,107.48,0,0,0,139.33,68H160a12,12,0,0,0,0-24H108V32a12,12,0,0,0-24,0V44H32a12,12,0,0,0,0,24h83.13A83.69,83.69,0,0,1,96,110.35,84,84,0,0,1,83.6,91a12,12,0,1,0-21.81,10A107.55,107.55,0,0,0,78,126.24,83.54,83.54,0,0,1,32,140a12,12,0,0,0,0,24,107.47,107.47,0,0,0,64-21.07,108.4,108.4,0,0,0,45.39,19.44l-24.13,48.26a12,12,0,1,0,21.46,10.73L151.41,196h65.17l12.68,25.36a12,12,0,1,0,21.47-10.73ZM163.41,172,184,130.83,204.58,172Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M224,184H144l40-80ZM96,127.56h0A95.78,95.78,0,0,0,128,56H64A95.78,95.78,0,0,0,96,127.56Z",opacity:"0.2"}),b.createElement("path",{d:"M247.15,212.42l-56-112a8,8,0,0,0-14.31,0l-21.71,43.43A88,88,0,0,1,108,126.93,103.65,103.65,0,0,0,135.69,64H160a8,8,0,0,0,0-16H104V32a8,8,0,0,0-16,0V48H32a8,8,0,0,0,0,16h87.63A87.7,87.7,0,0,1,96,116.35a87.74,87.74,0,0,1-19-31,8,8,0,1,0-15.08,5.34A103.63,103.63,0,0,0,84,127a87.55,87.55,0,0,1-52,17,8,8,0,0,0,0,16,103.46,103.46,0,0,0,64-22.08,104.18,104.18,0,0,0,51.44,21.31l-26.6,53.19a8,8,0,0,0,14.31,7.16L148.94,192h70.11l13.79,27.58A8,8,0,0,0,240,224a8,8,0,0,0,7.15-11.58ZM156.94,176,184,121.89,211.05,176Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M160,129.89,175.06,160H144.94l6.36-12.7v0ZM224,48V208a16,16,0,0,1-16,16H48a16,16,0,0,1-16-16V48A16,16,0,0,1,48,32H208A16,16,0,0,1,224,48ZM207.16,188.42l-40-80a8,8,0,0,0-14.32,0L139.66,134.8a62.31,62.31,0,0,1-23.61-10A79.61,79.61,0,0,0,135.6,80H152a8,8,0,0,0,0-16H112V56a8,8,0,0,0-16,0v8H56a8,8,0,0,0,0,16h63.48a63.73,63.73,0,0,1-15.3,34.05,65.93,65.93,0,0,1-9-13.61,8,8,0,0,0-14.32,7.12,81.75,81.75,0,0,0,11.4,17.15A63.62,63.62,0,0,1,56,136a8,8,0,0,0,0,16,79.56,79.56,0,0,0,48.11-16.13,78.33,78.33,0,0,0,28.18,13.66l-19.45,38.89a8,8,0,0,0,14.32,7.16L136.94,176h46.12l9.78,19.58a8,8,0,1,0,14.32-7.16Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M245.37,213.32l-56-112a6,6,0,0,0-10.74,0l-22.3,44.6A90,90,0,0,1,105,127.19,101.73,101.73,0,0,0,133.82,62H160a6,6,0,0,0,0-12H102V32a6,6,0,0,0-12,0V50H32a6,6,0,0,0,0,12h89.79A89.71,89.71,0,0,1,96,119.23,89.81,89.81,0,0,1,75.11,86,6,6,0,1,0,63.8,90,101.66,101.66,0,0,0,87,127.2,89.56,89.56,0,0,1,32,146a6,6,0,0,0,0,12,101.55,101.55,0,0,0,64-22.63,102.11,102.11,0,0,0,54.53,22.17l-27.89,55.78a6,6,0,0,0,10.74,5.36L147.71,190h72.58l14.34,28.68A6,6,0,0,0,240,222a5.87,5.87,0,0,0,2.68-.64A6,6,0,0,0,245.37,213.32ZM153.71,178,184,117.42,214.29,178Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M247.15,212.42l-56-112a8,8,0,0,0-14.31,0l-21.71,43.43A88,88,0,0,1,108,126.93,103.65,103.65,0,0,0,135.69,64H160a8,8,0,0,0,0-16H104V32a8,8,0,0,0-16,0V48H32a8,8,0,0,0,0,16h87.63A87.76,87.76,0,0,1,96,116.35a87.74,87.74,0,0,1-19-31,8,8,0,1,0-15.08,5.34A103.63,103.63,0,0,0,84,127a87.55,87.55,0,0,1-52,17,8,8,0,0,0,0,16,103.46,103.46,0,0,0,64-22.08,104.18,104.18,0,0,0,51.44,21.31l-26.6,53.19a8,8,0,0,0,14.31,7.16L148.94,192h70.11l13.79,27.58A8,8,0,0,0,240,224a8,8,0,0,0,7.15-11.58ZM156.94,176,184,121.89,211.05,176Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M243.58,214.21l-56-112a4,4,0,0,0-7.16,0L157.55,148A92.05,92.05,0,0,1,102,127.36,99.68,99.68,0,0,0,131.91,60H160a4,4,0,0,0,0-8H100V32a4,4,0,0,0-8,0V52H32a4,4,0,0,0,0,8h91.91A91.8,91.8,0,0,1,96,122.05,92,92,0,0,1,73.23,86.67a4,4,0,1,0-7.54,2.66,99.59,99.59,0,0,0,24.3,38A91.59,91.59,0,0,1,32,148a4,4,0,0,0,0,8,99.54,99.54,0,0,0,64-23.21,100.09,100.09,0,0,0,57.66,23l-29.22,58.43a4,4,0,1,0,7.16,3.58L146.47,188h75.06l14.89,29.79A4,4,0,0,0,240,220a4.12,4.12,0,0,0,1.79-.42A4,4,0,0,0,243.58,214.21ZM150.47,180,184,112.94,217.53,180Z"}))]]),y0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:Pd}));y0.displayName="TranslateIcon";const Nd=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M200,20H56A20,20,0,0,0,36,40V216a20,20,0,0,0,20,20H200a20,20,0,0,0,20-20V40A20,20,0,0,0,200,20Zm-4,192H60V44H196ZM80,76A12,12,0,0,1,92,64h72a12,12,0,0,1,0,24H92A12,12,0,0,1,80,76Zm40,52a16,16,0,1,1-16-16A16,16,0,0,1,120,128Zm48,0a16,16,0,1,1-16-16A16,16,0,0,1,168,128Zm-48,48a16,16,0,1,1-16-16A16,16,0,0,1,120,176Zm48,0a16,16,0,1,1-16-16A16,16,0,0,1,168,176Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M176,64v48H80V64Z",opacity:"0.2"}),b.createElement("path",{d:"M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24ZM88,200a12,12,0,1,1,12-12A12,12,0,0,1,88,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,88,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,128,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,128,160Zm40,40a12,12,0,1,1,12-12A12,12,0,0,1,168,200Zm0-40a12,12,0,1,1,12-12A12,12,0,0,1,168,160Zm16-56a8,8,0,0,1-8,8H80a8,8,0,0,1-8-8V64a8,8,0,0,1,8-8h96a8,8,0,0,1,8,8Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M176,58H80a6,6,0,0,0-6,6v48a6,6,0,0,0,6,6h96a6,6,0,0,0,6-6V64A6,6,0,0,0,176,58Zm-6,48H86V70h84Zm30-80H56A14,14,0,0,0,42,40V216a14,14,0,0,0,14,14H200a14,14,0,0,0,14-14V40A14,14,0,0,0,200,26Zm2,190a2,2,0,0,1-2,2H56a2,2,0,0,1-2-2V40a2,2,0,0,1,2-2H200a2,2,0,0,1,2,2ZM98,148a10,10,0,1,1-10-10A10,10,0,0,1,98,148Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,138,148Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,178,148ZM98,188a10,10,0,1,1-10-10A10,10,0,0,1,98,188Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,138,188Zm40,0a10,10,0,1,1-10-10A10,10,0,0,1,178,188Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M80,120h96a8,8,0,0,0,8-8V64a8,8,0,0,0-8-8H80a8,8,0,0,0-8,8v48A8,8,0,0,0,80,120Zm8-48h80v32H88ZM200,24H56A16,16,0,0,0,40,40V216a16,16,0,0,0,16,16H200a16,16,0,0,0,16-16V40A16,16,0,0,0,200,24Zm0,192H56V40H200ZM100,148a12,12,0,1,1-12-12A12,12,0,0,1,100,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,148Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,148Zm-80,40a12,12,0,1,1-12-12A12,12,0,0,1,100,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,140,188Zm40,0a12,12,0,1,1-12-12A12,12,0,0,1,180,188Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M176,60H80a4,4,0,0,0-4,4v48a4,4,0,0,0,4,4h96a4,4,0,0,0,4-4V64A4,4,0,0,0,176,60Zm-4,48H84V68h88Zm28-80H56A12,12,0,0,0,44,40V216a12,12,0,0,0,12,12H200a12,12,0,0,0,12-12V40A12,12,0,0,0,200,28Zm4,188a4,4,0,0,1-4,4H56a4,4,0,0,1-4-4V40a4,4,0,0,1,4-4H200a4,4,0,0,1,4,4ZM96,148a8,8,0,1,1-8-8A8,8,0,0,1,96,148Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,136,148Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,176,148ZM96,188a8,8,0,1,1-8-8A8,8,0,0,1,96,188Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,136,188Zm40,0a8,8,0,1,1-8-8A8,8,0,0,1,176,188Z"}))]]),M0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:Nd}));M0.displayName="CalculatorIcon";const Id=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M232,44H160a43.86,43.86,0,0,0-32,13.85A43.86,43.86,0,0,0,96,44H24A12,12,0,0,0,12,56V200a12,12,0,0,0,12,12H96a20,20,0,0,1,20,20,12,12,0,0,0,24,0,20,20,0,0,1,20-20h72a12,12,0,0,0,12-12V56A12,12,0,0,0,232,44ZM96,188H36V68H96a20,20,0,0,1,20,20V192.81A43.79,43.79,0,0,0,96,188Zm124,0H160a43.71,43.71,0,0,0-20,4.83V88a20,20,0,0,1,20-20h60Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M232,56V200H160a32,32,0,0,0-32,32,32,32,0,0,0-32-32H24V56H96a32,32,0,0,1,32,32,32,32,0,0,1,32-32Z",opacity:"0.2"}),b.createElement("path",{d:"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M240,56V200a8,8,0,0,1-8,8H160a24,24,0,0,0-24,23.94,7.9,7.9,0,0,1-5.12,7.55A8,8,0,0,1,120,232a24,24,0,0,0-24-24H24a8,8,0,0,1-8-8V56a8,8,0,0,1,8-8H88a32,32,0,0,1,32,32v87.73a8.17,8.17,0,0,0,7.47,8.25,8,8,0,0,0,8.53-8V80a32,32,0,0,1,32-32h64A8,8,0,0,1,240,56Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M232,50H160a38,38,0,0,0-32,17.55A38,38,0,0,0,96,50H24a6,6,0,0,0-6,6V200a6,6,0,0,0,6,6H96a26,26,0,0,1,26,26,6,6,0,0,0,12,0,26,26,0,0,1,26-26h72a6,6,0,0,0,6-6V56A6,6,0,0,0,232,50ZM96,194H30V62H96a26,26,0,0,1,26,26V204.31A37.86,37.86,0,0,0,96,194Zm130,0H160a37.87,37.87,0,0,0-26,10.32V88a26,26,0,0,1,26-26h66Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M232,48H160a40,40,0,0,0-32,16A40,40,0,0,0,96,48H24a8,8,0,0,0-8,8V200a8,8,0,0,0,8,8H96a24,24,0,0,1,24,24,8,8,0,0,0,16,0,24,24,0,0,1,24-24h72a8,8,0,0,0,8-8V56A8,8,0,0,0,232,48ZM96,192H32V64H96a24,24,0,0,1,24,24V200A39.81,39.81,0,0,0,96,192Zm128,0H160a39.81,39.81,0,0,0-24,8V88a24,24,0,0,1,24-24h64Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M232,52H160a36,36,0,0,0-32,19.54A36,36,0,0,0,96,52H24a4,4,0,0,0-4,4V200a4,4,0,0,0,4,4H96a28,28,0,0,1,28,28,4,4,0,0,0,8,0,28,28,0,0,1,28-28h72a4,4,0,0,0,4-4V56A4,4,0,0,0,232,52ZM96,196H28V60H96a28,28,0,0,1,28,28V209.4A35.93,35.93,0,0,0,96,196Zm132,0H160a35.94,35.94,0,0,0-28,13.41V88a28,28,0,0,1,28-28h68Z"}))]]),S0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:Id}));S0.displayName="BookOpenIcon";const Fd=new Map([["bold",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,28H48A20,20,0,0,0,28,48V208a20,20,0,0,0,20,20H208a20,20,0,0,0,20-20V48A20,20,0,0,0,208,28Zm-4,24v63.72L186.14,97.86a20,20,0,0,0-28.28,0L52,203.72V52ZM85.66,204,172,117.66l32,32V204ZM76,96a20,20,0,1,1,20,20A20,20,0,0,1,76,96Z"}))],["duotone",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,40H48a8,8,0,0,0-8,8V208a8,8,0,0,0,8,8h8.69L166.34,106.34a8,8,0,0,1,11.32,0L216,144.69V48A8,8,0,0,0,208,40ZM96,112a16,16,0,1,1,16-16A16,16,0,0,1,96,112Z",opacity:"0.2"}),b.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM208,208H76l96-96,36,36v60ZM96,120A24,24,0,1,0,72,96,24,24,0,0,0,96,120Zm0-32a8,8,0,1,1-8,8A8,8,0,0,1,96,88Z"}))],["fill",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM80,96a16,16,0,1,1,16,16A16,16,0,0,1,80,96Z"}))],["light",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,34H48A14,14,0,0,0,34,48V208a14,14,0,0,0,14,14H208a14,14,0,0,0,14-14V48A14,14,0,0,0,208,34ZM46,208V48a2,2,0,0,1,2-2H208a2,2,0,0,1,2,2v82.2l-28.1-28.1a14,14,0,0,0-19.8,0L54.2,210H48A2,2,0,0,1,46,208Zm162,2H71.17l99.41-99.41a2,2,0,0,1,2.83,0L210,147.17V208A2,2,0,0,1,208,210ZM96,118A22,22,0,1,0,74,96,22,22,0,0,0,96,118Zm0-32A10,10,0,1,1,86,96,10,10,0,0,1,96,86Z"}))],["regular",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,32H48A16,16,0,0,0,32,48V208a16,16,0,0,0,16,16H208a16,16,0,0,0,16-16V48A16,16,0,0,0,208,32ZM48,48H208v77.38l-24.69-24.7a16,16,0,0,0-22.62,0L53.37,208H48ZM208,208H76l96-96,36,36v60ZM96,120A24,24,0,1,0,72,96,24,24,0,0,0,96,120Zm0-32a8,8,0,1,1-8,8A8,8,0,0,1,96,88Z"}))],["thin",b.createElement(b.Fragment,null,b.createElement("path",{d:"M208,36H48A12,12,0,0,0,36,48V208a12,12,0,0,0,12,12H208a12,12,0,0,0,12-12V48A12,12,0,0,0,208,36ZM44,208V48a4,4,0,0,1,4-4H208a4,4,0,0,1,4,4v87l-31.51-31.52a12,12,0,0,0-17,0L55,212H48A4,4,0,0,1,44,208Zm164,4H66.34L169.17,109.17a4,4,0,0,1,5.66,0L212,146.34V208A4,4,0,0,1,208,212ZM96,116A20,20,0,1,0,76,96,20,20,0,0,0,96,116Zm0-32A12,12,0,1,1,84,96,12,12,0,0,1,96,84Z"}))]]),b0=b.forwardRef((n,e)=>b.createElement(Nt,{ref:e,...n,weights:Fd}));b0.displayName="ImageSquareIcon";const tl="/mimo_portfolio/assets/oneai-i4bBvFH1.svg",Dd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20168%20216'%20width='336'%20height='432'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%236aafe0'/%3e%3cstop%20offset='.32'%20stop-color='%23d8e7e9'/%3e%3cstop%20offset='.65'%20stop-color='%23fff4d9'/%3e%3cstop%20offset='1'%20stop-color='%23ffdfbd'/%3e%3c/linearGradient%3e%3clinearGradient%20id='lake'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%235eb9db'/%3e%3cstop%20offset='.68'%20stop-color='%231147b4'/%3e%3cstop%20offset='1'%20stop-color='%23062d83'/%3e%3c/linearGradient%3e%3cpattern%20id='print'%20width='2.2'%20height='3.4'%20patternUnits='userSpaceOnUse'%3e%3cpath%20stroke='%23051e74'%20stroke-width='.55'%20d='M0%20.4h3'/%3e%3c/pattern%3e%3c/defs%3e%3cpath%20fill='url(%23sky)'%20d='M0%200h168v165H0z'/%3e%3ccircle%20cx='115'%20cy='62'%20r='35.5'%20fill='%23fb442d'/%3e%3cg%20fill='%23fff7e5'%3e%3cpath%20d='M-2%2060h28l-13%202h27l-4%201H-2zM168%2070h-38l9%201h-17l46%202zM169%2080h-48l18%202h-24l54%202z'/%3e%3cpath%20d='M31%2026h50l-25%201.4H18zm133-8h-26l31-2zM0%2092l32-1-6%202h15l-41%202z'/%3e%3c/g%3e%3cpath%20fill='%23698fce'%20d='M0%20122l46-19%2025%207%2034-2%2013-4%205%201%2022-7%209%202%2017-5v69H0z'/%3e%3cpath%20fill='%23083498'%20d='M-3%20110C14%20104%2035%2087%2051%2069l6%201%204-2%206%201%206-1c21%2023%2041%2040%2065%2050l34%2014v23H-3z'/%3e%3cpath%20fill='%231262d5'%20d='M57%2074L11%20123l19-10L0%20140l59-17-10%2011%2019-3%201-32%2010%2016-3-27%2023%2024%2027%2012-19-13%2020%207L68%2072z'/%3e%3cpath%20fill='%23fffbe9'%20d='M-1%20111C18%20101%2034%2087%2051%2069l6%201%204-2%206%201%206-1q22%2027%2052%2045l-20-9%207%207-23-16%202%205-12-11%205%2011-14-17%204%2015-5-7-4%2015-1-22-9%2010%203-9-15%2020%203-10-17%2014%207-10-23%2014%208-10z'/%3e%3cpath%20fill='%238dc6e7'%20d='M60%2071l-8%2014%209-9-2%205%207-7%207%208-3-9%2010%208-7-11-9%201zM2%20118l26-16-10%2011zm90-22%2021%2011-12-4z'/%3e%3cg%20fill='none'%20stroke='%238bbfed'%20stroke-width='1.1'%3e%3cpath%20d='M59%2091l-26%2034m22-23-4%209-13%2012m30-21%205%2022m8-28%208%2016-5-5%208%2014m3-14%2021%2014m-82-18L8%20123'/%3e%3c/g%3e%3cpath%20fill='%23132467'%20d='M0%20132l14-4%2016%201%2015-5%2018%204%2010-4%2019%201%206-4%2021%209%2019-4%2031-15v46H0z'/%3e%3cpath%20fill='%23337fd5'%20d='M0%20121l24%208%2011-1%2013%205%2024%203%2018-2%2011-4%2010%202%2024-5%206%202%2027-8v34H0z'/%3e%3cpath%20fill='%23071f5e'%20d='M0%20131l7%202%202-5%202%206%204-2%2014%204%202-3%202%204%207%201%202-3%202%204%2028%204%2027-1%2013-4%208%201%208-4%2010%201%203-5%202%202%208-4%202-7%202%205%207-1%202-7%204%202v32H0z'/%3e%3cpath%20d='M0%20147h168v69H0z'%20fill='url(%23lake)'/%3e%3cg%20fill='%23fff8dd'%3e%3cpath%20d='M-2%20148h169l-35%201-85%20.7zm6%204%2076-1-10%202zm143%200%2023-1v2zM0%20157l38-1-13%202zm43%200%2049-1%2013%201zm41%207%2050-1-19%202zm-73%202%2057-2-17%202zm9%2010%2044-3-7%202zm-21%205%2033-2-17%202zm56%201%2033-1-13%201zm55-6%2056-2-11%202zm-31%2011%2054-2-29%202zm-77%203%2032-1-16%202z'/%3e%3cpath%20d='M0%20154l11%201H0zm35%207%2025-2%206%202zm49%2010%208-1%2037-1-7%202zm55-6%2028-2v1zm-14%2015%2019-2%2015%201zm-88%201%2010-2h12zm-33-9%2021-2H5z'/%3e%3c/g%3e%3cpath%20d='M0%200h168v216H0z'%20fill='url(%23print)'%20opacity='.22'/%3e%3cpath%20fill='%23fffbe2'%20d='M116%20161l-18-1q13-10%2018-28zm2-15%207%2015-7-1z'/%3e%3cpath%20fill='%230c214d'%20d='M117%20129h1v34h-1zm-23%2033%2040-1-8%205h-24z'/%3e%3cpath%20fill='%23fa6139'%20d='M118%20130l10%203-10%201z'/%3e%3cpath%20stroke='%23d7ecf8'%20d='M96%20167h42m-34%205h22m-21%206h9'/%3e%3cpath%20fill='%23071e62'%20d='M10%2043q10-2%2016%204%203-8%2011-10-7%205-10%2014-5-6-17-8zm22-11q7-1%2012%203%204-5%209-6-7%204-9%209-6-5-12-6z'/%3e%3cpath%20fill='none'%20stroke='%23fff6dd'%20stroke-width='1.1'%20d='M105%20199q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200'/%3e%3c/svg%3e",Ud="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20168%20216'%20width='336'%20height='432'%3e%3cdefs%3e%3clinearGradient%20id='sky'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%2394cae7'/%3e%3cstop%20offset='.46'%20stop-color='%23fff5df'/%3e%3cstop%20offset='1'%20stop-color='%23ffd5a9'/%3e%3c/linearGradient%3e%3clinearGradient%20id='sea'%20x2='0'%20y2='1'%3e%3cstop%20stop-color='%232b93de'/%3e%3cstop%20offset='.55'%20stop-color='%231147b4'/%3e%3cstop%20offset='1'%20stop-color='%23062d83'/%3e%3c/linearGradient%3e%3cpattern%20id='lines'%20width='3'%20height='3.4'%20patternUnits='userSpaceOnUse'%3e%3cpath%20stroke='%23062669'%20stroke-width='.55'%20d='M0%20.4h3'/%3e%3c/pattern%3e%3cpath%20id='swell'%20d='M-8%20151q34-17%2091-1t98-5'/%3e%3c/defs%3e%3cpath%20fill='url(%23sky)'%20d='M0%200h168v171H0z'/%3e%3ccircle%20cx='90'%20cy='88'%20r='54'%20fill='%23fc492e'/%3e%3cpath%20d='M-4%2043h20l-7%202h24l-4%201H-4zm168-18h-64l19-2h51zm4%208h-50l19%202h35zm1%2021h-31l36-2zM0%2086h64L0%2089zm0%2013h39l-9%201h29l-59%202zm168%2018h-47l47%202z'%20fill='%23fff9e9'/%3e%3cpath%20d='M0%200h168v166H0z'%20fill='url(%23lines)'%20opacity='.19'/%3e%3cpath%20fill='%237eafdc'%20d='M0%20134c51%207%20100%2020%20168-2v58H0z'/%3e%3cpath%20fill='%23fff9e9'%20d='M0%20140c54-21%20118%2032%20168-10v56H0z'/%3e%3cpath%20fill='url(%23sea)'%20d='M0%20143q34-14%2090%203t80-12v82H0z'/%3e%3cg%20fill='none'%20stroke='%23fff5dc'%20stroke-width='1.45'%3e%3cuse%20href='%23swell'/%3e%3cuse%20href='%23swell'%20y='6'/%3e%3cuse%20href='%23swell'%20y='12'/%3e%3cuse%20href='%23swell'%20y='18'/%3e%3cuse%20href='%23swell'%20y='24'/%3e%3cuse%20href='%23swell'%20y='30'/%3e%3c/g%3e%3cpath%20fill='%2306287e'%20d='M0%20176c46-4%20118%2026%20168-20v39H0z'/%3e%3cpath%20stroke='%235bb8ef'%20d='M0%20178q119%2024%20170-16M31%20186q94%2010%20145-18'%20fill='none'/%3e%3c!--%20The%20two%20points%20of%20the%20tail,%20the%20far%20wing,%20then%20the%20white%20breast.%20--%3e%3cpath%20fill='%230a2157'%20d='M90%2093c36-3%2043%2022%2062%2059-16-7-26-18-33-25l3%207-13-11%203%207-14-12%202%206-22-12z'/%3e%3cpath%20fill='%231961c3'%20d='M94%20102q37%2013%2053%2044l-22-23%202%206z'/%3e%3cpath%20fill='%23061c58'%20d='M100%2079c10-2%2011-17%2027-15q9%201%2013%207l15%201-14%206c-8%2023-48%2034-76%2037q-25%2020-45%2043l19-38-31%207q28-11%2052-26z'/%3e%3cpath%20fill='%231958bc'%20d='M8%20127l52-26%2029-4q-45%2019-81%2030zm32%201%2035-20-23%205-15%2013z'/%3e%3cpath%20fill='%23fffaeb'%20d='M63%20113q37-11%2052-32l23-7c-11%2029-56%2037-75%2039z'/%3e%3cpath%20fill='%23fd5130'%20d='M126%2081q6-5%2015-6-1%206-9%2013z'/%3e%3cpath%20fill='%23fff2cf'%20d='M126%2068l9%202-6%203z'/%3e%3ccircle%20cx='130'%20cy='70.5'%20r='1.25'%20fill='%23141d2b'/%3e%3cpath%20fill='%23061d56'%20d='M108%2088C88%2041%2054%2025%206%2014q15%2014%2039%2024L26%2034l26%2014-17-3Q47%2055%2064%2060L48%2058l20%2011-13-1%2015%209-10-1%209%209-7-1%209%209-6-1%207%208-2%206q24-2%2038-18z'/%3e%3cpath%20fill='%23185abb'%20d='M20%2020C69%2033%2099%2067%20104%2085L93%2092%2070%2063l14%207-26-23%2017%208Q58%2036%2020%2020z'/%3e%3cpath%20fill='none'%20stroke='%2385bdec'%20stroke-width='1.45'%20d='M23%2022q55%2019%2074%2056M41%2039l29%2015M50%2052l20%209m-11%204%2017%208m-11%204%2015%207m-10%202%2011%205M123%20112l16%2021'/%3e%3cpath%20fill='%23fffae2'%20d='M62%20105l-8%206%205-1%208-6zm-9%205-9%205%203%201%2010-6z'/%3e%3cpath%20fill='none'%20stroke='%23fff6dd'%20stroke-width='1.1'%20d='M105%20199q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200m-51%204q8-5%2024%200t27%200'/%3e%3c/svg%3e",kd="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20208%20116'%20width='416'%20height='232'%20color='%23132f62'%3e%3cdefs%3e%3cpath%20id='tide'%20d='M109%2037c17%200%2021-11%2039-11%2019%200%2023%2011%2040%2011%207%200%2013-2%2018-5'/%3e%3cpattern%20id='dry'%20width='29'%20height='37'%20patternUnits='userSpaceOnUse'%3e%3cpath%20fill='white'%20d='M0%200h29v37H0z'/%3e%3cpath%20stroke='black'%20stroke-width='1.25'%20d='M5%201v2m4%203h2m9-3h1m3%2017h3m-9%203h1m-7%209l-2-1M7%2017h1m12-5h2m0%2022h2M1%2025h2'/%3e%3c/pattern%3e%3cmask%20id='ink'%3e%3crect%20width='100%25'%20height='100%25'%20fill='url(%23dry)'/%3e%3c/mask%3e%3c/defs%3e%3cg%20mask='url(%23ink)'%3e%3cg%20stroke='currentColor'%20fill='none'%3e%3ccircle%20cx='58'%20cy='58'%20r='54'%20stroke-width='3'%20stroke-dasharray='120%201%2049%202%208%201%2075%201%205%202%2060'/%3e%3ccircle%20cx='58'%20cy='58'%20r='49.8'%20stroke-width='1.15'/%3e%3ccircle%20cx='58'%20cy='58'%20r='30.2'%20stroke-width='1.85'%20stroke-dasharray='64%201%2091%202%206%201%2070'/%3e%3cg%20stroke-width='2.4'%20stroke-linecap='round'%3e%3cuse%20href='%23tide'/%3e%3cuse%20href='%23tide'%20x='3'%20y='10'/%3e%3cuse%20href='%23tide'%20x='3'%20y='20'/%3e%3cuse%20href='%23tide'%20x='2'%20y='30'/%3e%3cuse%20href='%23tide'%20y='40'/%3e%3c/g%3e%3cpath%20stroke-width='3.4'%20stroke-linejoin='round'%20d='M38%2045.5h40v25H38zM38%2046l20%2015%2020-15m-27%2010L38%2070m27-14%2013%2014'/%3e%3c/g%3e%3cg%20fill='currentColor'%3e%3ccircle%20cx='18'%20cy='58'%20r='3.2'/%3e%3ccircle%20cx='98'%20cy='58'%20r='3.2'/%3e%3c!--%20Radial%20lettering%20stays%20identical%20in%20the%20offline%20edition.%20--%3e%3cg%20transform='translate(58%2058)'%20fill='none'%20stroke='currentColor'%20stroke-width='2.65'%20stroke-linecap='square'%3e%3cellipse%20transform='rotate(-44)'%20cy='-40'%20rx='4.7'%20ry='5.9'/%3e%3cpath%20transform='rotate(-22)'%20d='M-4-35v-10h.4L4-35v-10'/%3e%3cpath%20d='M3-45h-7v10h7m-6-5h5'/%3e%3cpath%20transform='rotate(25)'%20d='M-4.5-35l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(42)'%20d='M0-45v10'/%3e%3cpath%20transform='rotate(58)'%20d='M-4.5%2045l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(43)'%20d='M0%2035v10'/%3e%3cpath%20transform='rotate(28)'%20d='M-4%2045V35h5a3%203%200%200%201%200%206h-5m5%200%203%204'/%3e%3cpath%20transform='rotate(-2)'%20d='M-5%2045V35l5%207%205-7v10'/%3e%3cpath%20transform='rotate(-24)'%20d='M-4.5%2045l4-10h1l4%2010m-7-3h5'/%3e%3cpath%20transform='rotate(-39)'%20d='M0%2035v10'/%3e%3cpath%20transform='rotate(-54)'%20d='M-3%2035v10h6'/%3e%3c/g%3e%3c/g%3e%3c/g%3e%3c/svg%3e",Od="/mimo_portfolio/assets/room-cherry-JFiKGeKO.png",Bd=Object.assign({"./oneai/story/ahome.webp":Ou,"./oneai/story/clock.webp":Bu,"./oneai/story/home.webp":Hu,"./oneai/story/library-generated.webp":zu,"./oneai/story/listening-study.webp":Vu,"./oneai/story/room-original.webp":Gu,"./oneai/story/thinkbad.webp":ju,"./oneai/story/thinkend.webp":Wu,"./oneai/story/thinkrun.webp":Zu,"./oneai/story/traveltype.webp":qu}),js=Qe.createContext(!1),w0=[["OneAI","OneAI"],["对话首页","Starting a chat"],["意图澄清","Clarifying intent"],["深度思考","Deep thinking"],["功能选择","Choosing a tool"],["语音输入","Voice input"],["附件问答","Attachments"],["写作与翻译","Writing & translation"],["编辑与重新生成","Editing & retrying"],["对话生图","Image generation"],["AI 修图","Photo editing"],["拍题答疑与联网问答","Solving & research"],["个人知识库","Personal library"],["历史对话","Chat history"],["会员订阅","Membership"],["七日用量","7-day usage"],["佣金钱包","Commission wallet"],["OneAI","OneAI"]],Zi=n=>Bd["./oneai/story/"+n+".webp"];function _i({asset:n,alt:e="",className:t=""}){const i=b.useContext(js);return d.jsx("img",{className:t,src:Zi(n),alt:Array.isArray(e)?e[+i]:e,loading:"lazy",decoding:"async",draggable:"false"})}const nl=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function Ws(n){const e=Qe.useRef(null);function t(r){const s=e.current;if(!s||r.pointerId!==s.id)return;const a=r.clientX-s.x,o=r.clientY-s.y;if(!s.horizontal&&Math.abs(a)>6&&Math.abs(a)>Math.abs(o)*1.25&&(s.horizontal=!0,r.currentTarget.setPointerCapture(s.id),r.currentTarget.dataset.dragging="true"),!s.horizontal)return;s.dx=a;const l=Math.max(-1,Math.min(1,a/s.width));r.currentTarget.style.setProperty("--pull",l)}function i(r){const s=e.current;if(!s||r.pointerId!==s.id)return;const a=r.currentTarget;e.current=null,r.type==="pointerup"&&s.horizontal&&Math.abs(s.dx)>Math.min(44,s.width*.16)&&n(s.dx<0?1:-1),delete a.dataset.dragging,a.style.removeProperty("--pull")}return{onPointerDown(r){!r.isPrimary||r.button!==0||r.target.closest("button")||(e.current={x:r.clientX,y:r.clientY,id:r.pointerId,width:r.currentTarget.clientWidth,dx:0})},onPointerMove:t,onPointerUp:i,onPointerCancel:i,onLostPointerCapture(r){r.target===r.currentTarget&&i(r)},onPointerLeave(r){var s;(s=e.current)!=null&&s.horizontal||i(r)},onKeyDown(r){r.key!=="ArrowRight"&&r.key!=="ArrowLeft"||(r.preventDefault(),n(r.key==="ArrowLeft"?-1:1))}}}const Pn=Qe.createContext({chapter:0,quiet:!1});function Hd(n){const[e,t]=b.useState(()=>({chapter:0,quiet:nl(),dialVisible:!1}));return Qe.useLayoutEffect(()=>$u(n.current,(i,r,s)=>{t(a=>a.chapter===i&&a.quiet===r&&a.dialVisible===s?a:{chapter:i,quiet:r,dialVisible:s})}),[n]),e}function Or(n,e,t=0){const{chapter:i,quiet:r}=b.useContext(Pn),[s,a]=b.useState(0),[o,l]=b.useState(null),c=i===n&&o===null&&!r,u=e.length,h=e[s];return Qe.useEffect(()=>{if(!c||!h)return;const p=setTimeout(()=>a(g=>(g+1)%u),h);return()=>clearTimeout(p)},[c,h,u,s]),[o??(r?t:s),l,c,r]}function il({text:n,playing:e=!0,ms:t,caret:i=!0}){const[r,s]=b.useState(0),{quiet:a}=b.useContext(Pn);return Qe.useEffect(()=>{if(!e&&r===0||a||r>=n.length)return;const o=setTimeout(()=>s(l=>l+1),t);return()=>clearTimeout(o)},[r,n,t,e,a]),d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"oa-sr",children:n}),d.jsx("span",{"aria-hidden":"true",className:i?"oa-typed":"",children:a?n:n.slice(0,r)})]})}function St({n,name:e,children:t,...i}){const r=b.useContext(js);return d.jsx("section",{className:"oa-page oa-"+e,"data-chapter":n,tabIndex:-1,"aria-label":w0[n-1][+r],...i,children:t})}function Cn({n}){const e=b.useContext(js);return d.jsx("h2",{className:"oa-title",children:w0[n-1][+e]})}function zd({en:n}){return d.jsx("section",{className:"case-intro oa-intro","data-chapter":"1",children:d.jsxs("div",{className:"oa-lede",children:[d.jsx("h1",{tabIndex:-1,"aria-label":"OneAI",children:d.jsx("img",{src:tl,alt:"One AI",className:"oa-mark"})}),d.jsxs("div",{className:"oa-credit",children:[n?"Product & interaction design":"产品与交互设计",d.jsx("span",{children:"Web   /   H5   /   App"})]})]})})}function Vd({en:n}){return d.jsx(St,{n:2,name:"home",children:d.jsx("div",{className:"oa-home-pair",children:n?d.jsx(yd,{web:Zi("home"),phone:Zi("ahome")}):d.jsxs("picture",{children:[d.jsx("source",{media:"(max-width: 740px)",srcSet:Zi("ahome")}),d.jsx(_i,{className:"oa-web",asset:"home",alt:"One AI 对话首页"})]})})})}const Rl=[[3,9,3],[5,20,5],[10,40,10]],Cr=[15,30,60],ra=[["复习","Review","回顾昨天的内容","Review yesterday’s work"],["练习","Practice","完成一个练习","Complete an exercise"],["总结","Recap","记录今天的难点","Note what was difficult"]],Pr=n=>(n%3+3)%3;function Gd({en:n,position:e,change:t}){const i=Qe.useRef(null),[r,s]=b.useState(null),a=Pr(e);function o(u){if(!u.isPrimary||u.button!==0)return;const h=u.currentTarget.getBoundingClientRect();i.current={x:u.clientX,id:u.pointerId,w:h.width,left:u.clientX-h.left<h.width*.29},u.currentTarget.setPointerCapture(u.pointerId),s(0)}function l(u){const h=i.current;(h==null?void 0:h.id)===u.pointerId&&s(Math.max(-1,Math.min(1,(h.x-u.clientX)/(.38*h.w))))}function c(u){const h=i.current;if((h==null?void 0:h.id)!==u.pointerId||(i.current=null,s(null),u.type!=="pointerup"))return;const p=h.x-u.clientX;Math.abs(p)>h.w*.085?t(Math.sign(p)):Math.abs(p)<7&&t(h.left?-1:1)}return d.jsx("div",{className:"oa-daily",role:"slider",tabIndex:0,"aria-label":n?"Minutes per day":"每天学习时长","aria-valuemin":15,"aria-valuemax":60,"aria-valuenow":Cr[a],"aria-valuetext":Cr[a]+(n?" min":" 分钟"),"data-dragging":r!==null,onPointerDown:o,onPointerMove:l,onPointerUp:c,onLostPointerCapture:c,onPointerCancel:c,onKeyDown:u=>{const h={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1,Home:-a,End:2-a," ":1,Enter:1}[u.key];h!==void 0&&(u.preventDefault(),h&&t(h))},children:[-2,-1,0,1,2].map(u=>{const h=u-(r||0),p=Math.min(1,Math.abs(h));return d.jsx("span",{"aria-hidden":"true",style:{transform:"translateX("+h*38+"%) scale("+(1-.64*p)+")",opacity:Math.max(0,1-.66*Math.abs(h))},children:Cr[Pr(e+u)]},e+u)})})}function jd(n,e,t){const{quiet:i,dialVisible:r}=b.useContext(Pn),s=Qe.useRef(e),a=Qe.useRef(0);Qe.useLayoutEffect(()=>{const o=n.current;function l(v){a.current=v,o.style.setProperty("--oa-sweep",v.toFixed(5))}if(t||i){l(1);return}const c=r&&e!==s.current?0:a.current,u=r?1:0;if(s.current=e,l(c),c===u)return;const h=(u?1120:650)*Math.sqrt(Math.abs(u-c)),p=performance.now();let g;function x(v){const m=Math.min(1,Math.max(0,(v-p)/h)),f=1-(1-m)**2*(1+1.35*m);l(c+(u-c)*f),m<1&&(g=requestAnimationFrame(x))}return g=requestAnimationFrame(x),()=>cancelAnimationFrame(g)},[n,e,t,r,i])}function Wd({en:n}){const[e,t]=b.useState(1),[i,r]=b.useState(15),s=Pr(e),a=Cr[s],o=Rl[s],l=f=>f<o[0]?0:f<a-o[2]?1:2,c=l(i),u=Qe.useRef(null),[h,p]=b.useState(!1);jd(u,a+"-"+c,h);function g(f){const M=Pr(e+f),_=Cr[M]/a,y=Rl[M],L=y.slice(0,c).reduce((E,C)=>E+C,0);r(Math.max(L,Math.min(L+y[c]-1,Math.floor((i+.5)*_)))),t(e+f)}function x(f){const M=u.current;if(!M.hasPointerCapture(f.pointerId)&&f.type!=="pointerdown")return;const _=M.getBoundingClientRect(),y=f.clientX-_.left-_.width/2,L=f.clientY-_.top-_.height/2;Math.hypot(y,L)<_.width*.12||r(Math.floor((Math.atan2(y,-L)/(2*Math.PI)+1)%1*a))}function v(f){r(Math.floor([o[0]/2,a/2,a-o[2]/2][f]))}function m(f){const M={ArrowLeft:i-1,ArrowDown:i-1,ArrowRight:i+1,ArrowUp:i+1,Home:0,End:a-1}[f.key];M!==void 0&&(f.preventDefault(),r((M+a)%a))}return d.jsxs(St,{n:3,name:"intent",children:[d.jsxs("div",{className:"oa-schedule",children:[d.jsxs("h2",{children:[n?"Weekly study plan":"一周学习计划",d.jsx("span",{children:n?"min / day":"分钟 / 天"})]}),d.jsx(Gd,{en:n,position:e,change:g}),d.jsx("div",{className:"oa-study-key",children:ra.map(([f,M],_)=>d.jsxs("button",{type:"button","aria-pressed":c===_,onClick:()=>v(_),onPointerEnter:y=>{y.pointerType==="mouse"&&v(_)},children:[d.jsxs("span",{className:"oa-turn",children:[String(o[_]).padStart(2,"0"),"′"]},o[_]),n?M:f]},f))})]}),d.jsxs("div",{className:"oa-dial",ref:u,role:"slider",tabIndex:0,"aria-label":n?"Explore the study plan by minute":"按分钟查看学习计划","aria-valuemin":1,"aria-valuemax":a,"aria-valuenow":i+1,"aria-valuetext":i+1+(n?" min · ":" 分钟 · ")+ra[c][+n],onKeyDown:m,onPointerDown:f=>{!f.isPrimary||f.button!==0||(f.currentTarget.setPointerCapture(f.pointerId),p(!0),x(f))},onPointerMove:x,onLostPointerCapture:()=>p(!1),children:[d.jsxs("svg",{viewBox:"0 0 400 400","aria-hidden":"true",style:{"--tick-width":720/a+"px"},children:[d.jsx("g",{children:Array.from({length:a},(f,M)=>d.jsx("line",{x1:"200",x2:"200",y1:"26",y2:"71",transform:"rotate("+(M+.5)*360/a+" 200 200)",pathLength:"1","data-on":l(M)===c,"data-minute":M===i,style:{"--tick":M/a}},M))},a),d.jsx("circle",{className:"oa-scanner",cx:"200",cy:"10",r:"6"}),d.jsx("circle",{className:"oa-minute",cx:"200",cy:"10",r:"6",transform:"rotate("+(i+.5)*360/a+" 200 200)"})]}),d.jsxs("div",{className:"oa-clock-copy",children:[d.jsxs("span",{children:[o[c],"′"]}),ra[c][2+ +n]]},a+"-"+c)]})]})}const qr=[["thinkrun","正在对比两周的注册数据","Comparing two weeks of sign-ups"],["thinkbad","数据读取中断，已保留前两步","Analysis stopped. The first two steps were saved."],["thinkend","表单提交率从 90% 降到了 75%","Form submissions fell from 90% to 75%."]];function Zd({en:n}){const[e,t]=b.useState(0),{chapter:i,quiet:r}=b.useContext(Pn),[s,a]=b.useState(!1),[o,l]=b.useState(!1),c=i===4&&!r&&!s&&!o,u=Qe.useCallback((p=1)=>t(g=>(g+p+qr.length)%qr.length),[]),h=Ws(u);return Qe.useEffect(()=>{if(!c)return;const p=setTimeout(u,4600);return()=>clearTimeout(p)},[c,e,u]),d.jsxs(St,{n:4,name:"thinking",children:[d.jsxs("div",{className:"oa-analysis",children:[d.jsx(Cn,{n:4}),d.jsx("h3",{children:n?d.jsxs(d.Fragment,{children:["Why did fewer people",d.jsx("br",{}),"finish signing up?"]}):d.jsxs(d.Fragment,{children:["注册转化率",d.jsx("br",{}),"为什么下降了？"]})}),d.jsx("p",{className:"oa-turn","aria-live":c?"off":"polite",children:qr[e][n?2:1]},e)]}),d.jsx("div",{className:"oa-thinking-screen",tabIndex:0,role:"group","aria-label":n?"Analysis, arrow keys to switch":"分析过程，方向键切换",...h,onPointerEnter:p=>{p.pointerType==="mouse"&&a(!0)},onPointerLeave:p=>{h.onPointerLeave(p),a(!1)},onFocus:p=>l(p.target.matches(":focus-visible")),onBlur:()=>l(!1),children:qr.map(([p,g,x],v)=>d.jsx("div",{inert:v!==e,"aria-hidden":v!==e,children:n?d.jsx(wd,{src:Zi(p),stage:p,label:x}):d.jsx(_i,{asset:p,alt:g,className:"oa-hand"})},p))})]})}const Ll=[["文本创作","Writing","写封邮件，谢谢同事帮我准备演示。","Write a thank-you email to my colleague.",_0],["多语言翻译","Translation","把这条日语会议通知翻成中文。","Translate a meeting notice into Chinese.",y0],["拍题答疑","Photo math","2x + 3 = 11，第二步为什么要除以 2？","2x + 3 = 11. Why divide by two?",M0],["百科问答","Q&A","怎么开始学一门新语言？","How do I start learning a language?",S0],["AI 修图","Photo editing","把墙换成鼠尾草绿，家具保持原样。","Paint the wall sage green. Keep the furniture.",b0]];function qd({en:n}){const[e,t,i]=Or(5,[3800,3800,4150,3500,3800]),[r,s]=b.useState(0),a=Qe.useRef(null);return Qe.useLayoutEffect(()=>{const o=a.current,l=()=>{const u=o.children[e];o.style.setProperty("--rail-left",u.offsetLeft+"px"),o.style.setProperty("--rail-top",u.offsetTop+3+"px"),o.style.setProperty("--rail-width",u.offsetWidth+"px"),o.style.setProperty("--rail-height",u.offsetHeight-6+"px")};l();const c=new ResizeObserver(l);return c.observe(o),c.observe(o.children[e]),()=>c.disconnect()},[e,n]),d.jsxs(St,{n:5,name:"tools",children:[d.jsx("h2",{children:n?"What would you like to ask?":"今天有什么想问的？"}),d.jsxs("div",{className:"oa-composer",children:[d.jsx("div",{className:"oa-preview","aria-live":r?"polite":"off",children:d.jsx(il,{text:Ll[e][2+ +n],playing:i||r>0,ms:n?32:74},[e,r,n].join("-"))}),d.jsx("div",{ref:a,className:"oa-modes",role:"group","aria-label":n?"Tools":"对话工具",children:Ll.map(([o,l,,,c],u)=>d.jsxs("button",{type:"button","aria-pressed":e===u,"data-chosen":e===u,onClick:()=>{t(u),s(h=>h+1)},children:[d.jsx(c,{}),n?l:o]},o))})]})]})}const Xd=[["请把新产品介绍","整理成三条重点。"],["Summarize the new product","in three points."]];function Yd({en:n}){const{chapter:e,quiet:t}=b.useContext(Pn),i=e===6,r=Xd[+n],s=Qe.useRef(null),a=Qe.useRef(null),o=Qe.useRef(null);return Qe.useLayoutEffect(()=>{const l=ed(s.current,a.current);return o.current=l,()=>l.destroy()},[]),Qe.useLayoutEffect(()=>{o.current.update(r,n,i,t)},[r,n,i,t]),d.jsx(St,{n:6,name:"voice",children:d.jsxs("div",{className:"oa-sound","data-playing":i&&!t,children:[d.jsxs("div",{className:"oa-take",children:[d.jsx(Cn,{n:6}),d.jsx("span",{className:"oa-time",ref:a,"aria-hidden":"true",children:"00:00.0"})]}),d.jsxs("button",{type:"button",className:"oa-voice-field","aria-label":(n?"Voice transcription. ":"语音转写。")+r.join(n?" ":""),"aria-description":n?"Drag horizontally or use the arrow keys to scrub.":"横向滑动或用左右方向键回看。",children:[d.jsx("canvas",{ref:s,"aria-hidden":"true"}),d.jsxs("span",{className:"oa-voice-copy","aria-hidden":"true",children:[r[0],d.jsx("br",{}),r[1]]})]})]})})}function $d({pdf:n}){return n?d.jsx("svg",{className:"oa-print",viewBox:"0 0 340 112","aria-hidden":"true",children:Array.from({length:17},(e,t)=>d.jsx("path",{pathLength:"1",style:{"--strand":t},d:`M-4 ${108-t*3.4} C 80 ${110-t*7} 126 ${54+t*2.5} 194 ${56+t*2.25} S 278 ${80-t*3.8} 345 ${7+t*3.3}`},t))}):d.jsx("svg",{className:"oa-print",viewBox:"0 0 340 112","aria-hidden":"true",children:Array.from({length:10},(e,t)=>{const i=Array.from({length:30},(r,s)=>4.4+3.7*Math.sin(s*.28-2.3)+1.4*Math.cos(s*.55-.6)+s/9>=10-t?`M${s*11.44} ${3+t*11}h8v8h-8z`:"").join("");return d.jsxs("g",{style:{"--row":9-t},children:[d.jsx("path",{className:"oa-gridmarks",d:Array.from({length:30},(r,s)=>`M${s*11.44+3} ${6+t*11}h2v2h-2z`).join("")}),d.jsx("path",{d:i})]},t)})})}function Pl({en:n,pdf:e=!1}){const[t,i]=b.useState("failed"),r=t==="removed",s=t==="uploading",a={failed:e?["解析失败","Unreadable"]:["上传失败","Upload failed"],uploading:["上传中","Uploading"],uploaded:["已上传","Uploaded"],removed:["已移除","Removed"]}[t][+n],o=e?r?["撤销移除","Undo removal"]:["移除附件","Remove file"]:["重新上传","Retry upload"];Qe.useEffect(()=>{if(!r&&!s)return;const c=setTimeout(()=>i(r?"failed":"uploaded"),r?1900:nl()?180:1300);return()=>clearTimeout(c)},[s,r]);function l(){s||i(e?r?"failed":"removed":"uploading")}return d.jsxs("figure",{className:"oa-file "+(e?"oa-pdf":"oa-csv"),"data-state":t,children:[d.jsxs("div",{className:"oa-page-slot",children:[d.jsx("div",{className:"oa-file-body",children:d.jsxs("div",{className:"oa-file-face",children:[d.jsx("span",{children:e?n?"Product guide":"产品说明":n?"Data summary":"数据汇总"}),d.jsx("strong",{children:e?".pdf":".csv"}),d.jsx($d,{pdf:e})]})}),d.jsx("button",{type:"button","aria-label":(e?"PDF":"CSV")+" · "+o[+n],"aria-disabled":s,"aria-busy":s,onClick:l})]}),d.jsx("span",{className:"oa-sr",role:"status",children:a})]})}function Kd({en:n}){return d.jsxs(St,{n:7,name:"files",children:[d.jsx(Pl,{en:n}),d.jsx(Pl,{en:n,pdf:!0})]})}const E0=[["谢谢你帮我准备这次演示。你的建议让我把思路整理得更清楚，也让我更有信心。很感谢你付出的时间和耐心。","Thank you for helping me prepare this presentation. Your suggestions helped me organize my thoughts and feel more confident. I really appreciate your time and patience."],["谢谢你帮我准备这次演示。你的建议帮了我很多，真的很感谢。","Thanks for helping me prepare this presentation. Your advice made a real difference."]],Xr=(n,e,t)=>("l"+3*n+" "+3*e+"a5 5 0 0 0 "+10*n+" "+10*e+"l"+3*n+" "+3*e).repeat(t),Jd="M0 0"+Xr(1,0,12)+Xr(0,1,15)+Xr(-1,0,12)+Xr(0,-1,15)+"Z";function A0({compact:n=!1}){return d.jsxs("span",{className:"oa-stamp","aria-hidden":"true",children:[d.jsxs("span",{className:"oa-postprint",children:[d.jsx("svg",{viewBox:"-1 -1 194 242",fill:"#fffdf3",stroke:"#c6c3ae",strokeWidth:".95",children:d.jsx("path",{d:Jd})}),!n&&d.jsx("img",{className:"oa-fuji",src:Dd,alt:"",draggable:"false"}),d.jsx("img",{className:"oa-swallow",src:Ud,alt:"",draggable:"false"}),d.jsx("img",{className:"oa-imprint",src:tl,alt:"",draggable:"false"})]}),!n&&d.jsx("img",{className:"oa-cancel",src:kd,alt:"",draggable:"false"})]})}function Qd({en:n}){const[e,,,t]=Or(8,[1650,3150,2900,3400],1),i=[[[n?"Translation":"文本翻译","会議のお知らせ","明日の会議は午前10時に始まります。","ja"],[n?"Translation":"文本翻译",n?"Meeting notice":"会议通知",n?"Tomorrow’s meeting starts at 10 a.m.":"明天上午 10 点开会。",n?"en":"zh-CN"]],E0.map(r=>[n?"Email rewrite":"邮件改写",n?"Thank you for your help":"感谢你的帮助",r[+n],n?"en":"zh-CN"])];return d.jsx(St,{n:8,name:"writing",children:d.jsxs("div",{className:"oa-stationery","data-sealed":e%2===1,"data-letter":e<2?"translate":"rewrite",children:[d.jsxs("div",{className:"oa-letterhead",children:[d.jsx("h2",{children:i[e>>1][0][0]}),d.jsx(A0,{})]}),d.jsx("div",{className:"oa-correspondence",children:i.map((r,s)=>d.jsx("div",{className:"oa-letter-pair","aria-hidden":s!==e>>1,children:r.map(([,a,o,l],c)=>d.jsxs("div",{lang:l,className:"oa-ink-copy","aria-hidden":c!==e%2,children:[d.jsx("h3",{children:a}),d.jsx("p",{children:o})]},l+c))},s))}),t&&d.jsx("p",{lang:"ja",className:"oa-original-line",children:i[0][0][2]})]})})}const eh=[["把需求拆成","可执行的步骤。"," 3 步，每步交付什么？","先明确目标，再记录约束，最后拆分任务。"],["Break this brief into ","actionable steps.","3 steps with deliverables.","Define the goal, note the constraints and plan the work."]],th=[["明确目标","问题说明","Define the goal","Problem statement"],["记录约束","范围清单","Note constraints","Scope checklist"],["拆分任务","页面与状态清单","Plan the work","Screens and states"]];function nh({en:n}){const[e,,t,i]=Or(9,[1230,660,1200,0],3),[r,s,a,o]=eh[+n],l=e===3;return d.jsx(St,{n:9,name:"editing",children:d.jsxs("div",{className:"oa-webchat","data-edit":e,children:[d.jsx("div",{className:"oa-userline",children:d.jsxs("div",{className:"oa-query",children:[d.jsx("span",{"aria-hidden":"true",children:r+a}),d.jsxs("p",{children:[r,e<2?d.jsx("span",{children:s}):e===2?d.jsx(il,{text:a,playing:t,ms:n?33:65},+n):a]})]})}),d.jsxs("div",{className:"oa-answer",children:[d.jsx("img",{src:tl,alt:"One AI"}),d.jsxs("div",{className:"oa-reply",children:[d.jsx("p",{"aria-hidden":l,children:o}),d.jsx("dl",{"aria-hidden":!l,children:th.map((c,u)=>d.jsxs("div",{style:{"--line":u},children:[d.jsx("dt",{children:c[n?2:0]}),d.jsx("dd",{children:c[n?3:1]})]},u))})]})]}),i&&d.jsx("span",{className:"oa-sr",children:r+s})]})})}function ih({en:n}){return d.jsx(St,{n:10,name:"creation",children:d.jsxs("figure",{className:"oa-architect",children:[d.jsxs("figcaption",{className:"oa-visual-caption",children:[d.jsx(Cn,{n:10}),d.jsx("p",{children:n?"“A library by the sea, with curved white walls and warm afternoon light.”":"“在海边建一座图书馆，白色弧形建筑，落地窗，温暖的阳光。”"})]}),d.jsx("div",{children:d.jsx(_i,{asset:"library-generated",alt:["夕阳下的海边图书馆","A library by the sea at sunset"]})})]})})}function rh({en:n}){const[e,t]=b.useState(50),[i,r]=b.useState(!1);return d.jsxs(St,{n:11,name:"photo",children:[d.jsxs("div",{className:"oa-visual-caption",children:[d.jsx(Cn,{n:11}),d.jsx("p",{children:n?"Keep the white wall and wood table. Add a bright green sofa and a painting of cherries.":"保留白墙和原木茶几，换上青绿色沙发和樱桃挂画。"})]}),d.jsxs("div",{className:"oa-comparison","data-touched":i,style:{"--cut":e+"%"},children:[d.jsx("img",{src:Od,loading:"lazy",decoding:"async",draggable:"false",alt:n?"Edited room with a green sofa, a pink throw and a painting of cherries":"修改后，青绿色沙发、粉色盖毯和樱桃挂画"}),d.jsx(_i,{asset:"room-original",alt:["原图，米白墙面与风景画","Original room with a cream wall and landscape"]}),d.jsx("span",{hidden:e<21,children:n?"Original":"原图"}),d.jsx("span",{hidden:e>79,children:n?"Edited":"修改后"}),d.jsx("input",{type:"range",min:"0",max:"100",value:e,onFocus:()=>r(!0),onPointerDown:()=>r(!0),onChange:s=>{r(!0),t(+s.target.value)},"aria-label":n?"Compare the original with the edited room":"拖动比较修图前后","aria-valuetext":(n?"Original ":"原图 ")+e+"%"}),d.jsx("div",{className:"oa-handle","aria-hidden":"true",children:d.jsx(v0,{size:".91em",weight:"bold"})})]})]})}function C0(n,e){const[t,i]=b.useState(null),r=t??e,s=c=>i((r+c+n)%n),a=Qe.useRef(!1),o=Ws(s),l={...o,onPointerDown(c){a.current=!1,o.onPointerDown(c)},onPointerUp(c){a.current=!!c.currentTarget.dataset.dragging,o.onPointerUp(c)},onClick(c){(!a.current||!c.detail)&&s(1),a.current=!1},onKeyDown(c){c.key===" "||c.key==="Enter"?(c.preventDefault(),s(1)):o.onKeyDown(c)}};return{page:r,surface:l}}function sh({en:n,preview:e}){const{page:t,surface:i}=C0(3,e),r=["2x + 3 = 11","2x = 8","x = 4"];return d.jsx("div",{className:"oa-math",children:d.jsxs("div",{className:"oa-equation",role:"button",tabIndex:0,"data-step":t,...i,"aria-label":(n?"Solution step, ":"解题过程，")+r[t],children:[d.jsxs("div",{className:"oa-formula","aria-hidden":"true",children:[t!==2&&"2",d.jsx("i",{children:"x"}),t===0&&d.jsx("span",{children:" + 3"})," = ",[11,8,4][t]]},t),d.jsx("div",{className:"oa-units","aria-hidden":"true",children:[4,4,3].map((s,a)=>d.jsx("div",{children:Array.from({length:s},(o,l)=>d.jsx("i",{style:{"--n":l}},l))},a))})]})})}const sa=[["Hello, I’m …","你好，我是……","自我介绍","Introductions"],["A coffee, please.","请给我一杯咖啡。","点餐","Ordering"],["What time is it?","现在几点？","问时间","Asking the time"]];function ah({en:n,preview:e}){const{page:t,surface:i}=C0(sa.length+1,e),r=t?sa[t-1].slice(0,2).join(" "):n?"Everyday English":"日常英语";return d.jsx("div",{className:"oa-english",children:d.jsx("div",{className:"oa-book",tabIndex:0,role:"button",...i,"aria-label":r,children:d.jsxs("div",{className:"oa-pages",style:{transform:"rotateY(calc(var(--pull,0) * 32deg))"},children:[sa.map(([s,a,o,l],c)=>d.jsxs("div",{"aria-hidden":c+1!==t,style:{zIndex:3-c},"data-turned":t>c+1,children:[d.jsx("b",{children:n?l:o}),d.jsx("strong",{children:s}),d.jsx("span",{children:a})]},s)),d.jsx("div",{className:"oa-cover","aria-hidden":!!t,"data-turned":!!t,children:d.jsx(_i,{asset:"listening-study",alt:["语言学习，书和耳机","Language study book and headphones"]})})]})})})}function oh({en:n}){const[e]=Or(12,[900,1200,1050,2650,2500,2650,0],2);return d.jsxs(St,{n:12,name:"questions",children:[d.jsx(sh,{en:n,preview:Math.min(2,e)}),d.jsx(ah,{en:n,preview:e<3||e>5?0:e-2})]})}const bi=[["选择资料","Select a file"],["回答中的引用","Cited in the answer"],["原文预览","Source document"]];function lh({page:n,en:e,turn:t}){const i=e?"Weekend trip.txt":"周末旅行计划.txt";return n===0?d.jsxs(d.Fragment,{children:[d.jsx("h3",{children:e?"Personal library":"引用个人知识库"}),d.jsxs("button",{type:"button",onClick:()=>t(1),children:[d.jsx(Sr,{}),i,d.jsx(el,{})]}),d.jsxs("span",{children:[d.jsx(Sr,{}),e?"OneAI user guide.txt":"One AI 使用指南.txt"]}),d.jsxs("span",{children:[d.jsx(Sr,{}),e?"Quarterly report.pdf":"季度报告.pdf"]})]}):n===1?d.jsxs(d.Fragment,{children:[d.jsx("h3",{children:e?"What should I pack?":"周末旅行需要带什么？"}),d.jsxs("ul",{children:[d.jsx("li",{children:e?"ID and phone charger":"身份证、手机充电器"}),d.jsx("li",{children:e?"Light jacket and walking shoes":"轻便衣物、舒适的鞋"}),d.jsx("li",{children:e?"Sunscreen and umbrella":"防晒霜、雨伞"})]}),d.jsxs("button",{type:"button",onClick:()=>t(1),children:[d.jsx(Sr,{}),i]})]}):d.jsxs(d.Fragment,{children:[d.jsx("h3",{children:i}),d.jsx("p",{children:e?"Leave for the coast at 9 on Saturday and return on Sunday. Walk by the water and watch the sunset. Try the local market on Sunday morning.":"周六早上 9 点出发去海边小镇，周日下午返回。周六沿海散步，傍晚看日落。周日上午逛当地市集。"}),d.jsx("p",{children:e?"Bring ID, a light jacket, sunscreen, an umbrella, a charger and comfortable shoes.":"带上身份证、轻便衣物、防晒霜、雨伞、充电器和一双舒适的鞋。"})]})}function ch({en:n}){const[e,t]=b.useState(1),i=Qe.useRef(null),{chapter:r}=b.useContext(Pn),[s,a]=b.useState(!1),[o,l]=b.useState(0),c=Qe.useRef(!1);function u(g,x=!1){x||a(!0);const v=i.current.querySelector('[data-layer="0"]');if(v.contains(document.activeElement)&&i.current.focus({preventScroll:!0}),!nl()){const m=getComputedStyle(v).transform,f=m==="none"?"translateX(0)":m,M=-g;for(const _ of i.current.getAnimations({subtree:!0}))_.id==="oa-file-turn"&&_.cancel();v.animate([{transform:f,zIndex:4,opacity:1},{transform:`translate(${M*74}%,-3%) rotate(${M*12}deg)`,zIndex:4,opacity:.92,offset:.45},{transform:`translate(${M*91}%,2%) rotate(${M*16}deg)`,zIndex:4,opacity:0,offset:.68},{transform:"translate(12%,1%) rotate(5deg) scale(.92)",opacity:0,offset:.7},{transform:g>0?"translate(11%,1%) rotate(5deg) scale(.93)":"translate(5.5%,.4%) rotate(2.5deg) scale(.97)",opacity:g>0?.56:.86}],{id:"oa-file-turn",duration:590,easing:"cubic-bezier(.33,.02,.22,1)"})}t(m=>(m+g+bi.length)%bi.length)}const{onKeyDown:h,...p}=Ws(u);return Qe.useEffect(()=>{if(r!==13||s||o===2)return;const g=setTimeout(()=>{u(o===0?1:-1,!0),l(x=>x+1)},o===0?3e3:4600);return()=>clearTimeout(g)},[r,s,o]),d.jsxs(St,{n:13,name:"knowledge",children:[d.jsxs("div",{className:"oa-doc",children:[d.jsx(Cn,{n:13}),d.jsxs("div",{className:"oa-docName",children:[n?d.jsxs(d.Fragment,{children:["Weekend",d.jsx("br",{}),"trip plan"]}):d.jsxs(d.Fragment,{children:["周末",d.jsx("br",{}),"旅行计划"]}),d.jsx("i",{children:".txt"})]})]}),d.jsx("div",{className:"oa-cite",children:d.jsx("div",{className:"oa-deck",ref:i,tabIndex:0,role:"group","aria-label":bi[e][+n],...p,onFocus:()=>a(!0),onPointerDown:g=>{a(!0),c.current=!1,p.onPointerDown(g)},onPointerUp:g=>{c.current=!!g.currentTarget.dataset.dragging,p.onPointerUp(g)},onClick:g=>{!c.current&&!g.target.closest("button")&&u(1)},onKeyDown:g=>{g.target===g.currentTarget&&(g.key===" "||g.key==="Enter")?(g.preventDefault(),u(1)):h(g)},"aria-live":s?"polite":"off","aria-atomic":"true",children:bi.map((g,x)=>{const v=(x-e+bi.length)%bi.length;return d.jsx("div",{className:"oa-sheet","data-layer":v,inert:v!==0,"data-leaf":x,children:d.jsx(lh,{page:x,en:n,turn:u})},x)})})})]})}const wi=[[["旅行","trip"],["周末旅行，要带些什么？","What should I pack for a weekend trip?"],["身份证、充电器、轻便衣物。去海边的话，别忘了防晒霜和雨伞。","Take ID, a charger and light clothes. For the coast, add sunscreen and an umbrella."]],[["学习","study"],["一周学习计划","A weekly study plan"],["每天复习 5 分钟，练习 20 分钟，最后用 5 分钟记下难点。","Review for five minutes, practise for twenty, then spend five noting the hard parts."]],[["感谢","thank"],["感谢你的帮助","Thank you for your help"],E0[1]]];function uh({en:n}){const[e,t,i]=Or(14,[5050,5050,5050]),[r,s]=b.useState(!1);Qe.useLayoutEffect(()=>{i&&s(!0)},[i]);const[a,o]=b.useState(null),[l,c]=b.useState(0),u=Qe.useRef(null),h=a!==null,p=(h?a:wi[e][0][+n]).trim().toLowerCase(),g=wi.filter(C=>C.some(T=>T[+n].toLowerCase().includes(p))),x=h?g[Math.min(l,g.length-1)]:wi[e],v=wi.indexOf(x),m=()=>{h||(t(e),o(""),c(e))},f=C=>{h?g.length&&c((l+g.length+C)%g.length):(s(!0),t(Pr(e+C)))},M=Ws(f);function _(C){const T=C.toLowerCase().indexOf(p);if(!p||T===-1)return C;const S=T+p.length;return d.jsxs(d.Fragment,{children:[C.slice(0,T),d.jsx("mark",{children:C.slice(T,S)}),C.slice(S)]})}function y(){u.current.blur(),o(null),t(null)}function L(C){C.nativeEvent.isComposing||(C.key==="Escape"?(C.stopPropagation(),y()):(C.key==="ArrowDown"||C.key==="ArrowUp"||C.key==="Enter")&&(C.preventDefault(),f(C.key==="ArrowUp"?-1:1)))}const E=[v,r,n].join("-");return d.jsxs(St,{n:14,name:"history",children:[d.jsx("div",{className:"oa-history-art","aria-hidden":"true",...M,children:d.jsx("div",{"data-scene":v,children:v===0?n?d.jsx("span",{className:"oa-trip",style:{backgroundImage:"url("+Zi("library-generated")+")"},children:"Trip"}):d.jsx(_i,{asset:"traveltype"}):v===1?d.jsx(_i,{asset:"clock"}):v===2?d.jsxs("em",{children:[n?"Thanks":"谢谢",d.jsx(A0,{compact:!0})]}):d.jsx(eo,{weight:"thin"})},E)}),d.jsxs("div",{className:"oa-search",children:[d.jsx(Cn,{n:14}),d.jsxs("div",{className:"oa-field",children:[d.jsx(eo,{}),d.jsx("input",{type:"text",inputMode:"search",ref:u,value:a??"","aria-label":n?"Search chats":"搜索历史对话",placeholder:h?n?"Search chats":"搜索历史对话":"",onFocus:m,onKeyDown:L,onChange:C=>{o(C.target.value),c(0)},onBlur:()=>{a===""&&(o(null),t(null))}}),!h&&d.jsx("span",{className:"oa-term","aria-hidden":"true",children:r?d.jsx(il,{text:wi[e][0][+n],ms:n?92:178,caret:!1}):wi[e][0][+n]},E),h&&a&&d.jsx("button",{type:"button","aria-label":n?"Clear search":"清空搜索",onPointerDown:C=>C.preventDefault(),onClick:()=>{o(""),c(0),u.current.focus({preventScroll:!0})},children:d.jsx(x0,{})})]}),d.jsx("div",{className:"oa-found","aria-live":h?"polite":"off","data-auto":!h,"data-playing":i,children:x?d.jsxs("div",{children:[d.jsx("h3",{children:_(x[1][+n])}),d.jsx("p",{children:_(x[2][+n])})]},E):d.jsx("p",{children:n?"No matching chats":"没有匹配的对话"})})]})]})}const Yr=[["Free",0,20,3,"日常使用","Everyday use"],["Plus",20,700,100,"进阶创作","Creative work"],["Pro",200,7e3,1e3,"高强度使用","Heavy use"]];function Nl({en:n,plan:e}){const[,t,i,r]=e;return d.jsxs(d.Fragment,{children:[d.jsxs("span",{children:[d.jsx("strong",{children:i.toLocaleString("en-US")}),t?n?"credits / 7 days":"通用点数 / 7 天":n?"basic text credits / day":"基础文字点数 / 天"]}),d.jsxs("span",{children:[d.jsx("strong",{children:r.toLocaleString("en-US")}),n?"library documents":"份知识库资料"]})]})}function aa(n,e=50,t=50,i=0){let r="";for(let s=0;s*n<102;s++){const a=+(s*n).toFixed(2),o=a-t;if(!i||Math.abs(o)>43){r+="M-20 "+a+"H120";continue}const l=+(a+i*(o*.67-3.6)*Math.exp(-o*o/345)).toFixed(2);r+=`M-45 ${a} H${e-38} C${e-17} ${a} ${e-17} ${l} ${e} ${l} S${e+17} ${a} ${e+38} ${a} H145`}return r}function dh({symbol:n}){const e=Qe.useId(),t=Qe.useRef(null),i=Qe.useRef(null),r=n==="+"?1.11:1.46,{quiet:s}=b.useContext(Pn);return Qe.useEffect(()=>{if(s)return;const a=t.current,o=i.current,l=a.closest(".oa-card-face");let c=50,u=50,h=c,p=u,g=0,x=0,v=0,m=0,f=0;function M(L){const E=f?Math.min(2,(L-f)/16.67):1;f=L;const C=1-Math.exp(-.27*E);c+=(h-c)*C,u+=(p-u)*C,v=(v+(x-g)*.135*E)*Math.exp(-.42*E),g+=v*E;const T=Math.abs(x-g)+Math.abs(v)>.002||x&&Math.hypot(h-c,p-u)>.06;T||(g=x,v=f=0),a.setAttribute("d",aa(r,Math.round(c*10)/10,u,g));const S=(c-50)*.11*g;o.setAttribute("transform",`translate(50 50) skewX(${S}) scale(${1+.045*g} ${1+.075*g}) translate(-50 -50)`),m=T?requestAnimationFrame(M):0}function _(L){if(L.pointerType!=="mouse"||L.buttons)return;const E=a.getScreenCTM();if(!E)return;const C=new DOMPoint(L.clientX,L.clientY).matrixTransform(E.inverse());h=Math.max(0,Math.min(100,C.x)),p=Math.max(0,Math.min(100,C.y)),x=Math.min(1,Math.max(0,(78-Math.hypot(C.x-50,C.y-50))/36)),!m&&(x||g)&&(m=requestAnimationFrame(M))}function y(){x=0,!m&&g&&(m=requestAnimationFrame(M))}return l.addEventListener("pointermove",_),l.addEventListener("pointerleave",y),l.addEventListener("pointerdown",y),()=>{cancelAnimationFrame(m),l.removeEventListener("pointermove",_),l.removeEventListener("pointerleave",y),l.removeEventListener("pointerdown",y),a.setAttribute("d",aa(r)),o.removeAttribute("transform")}},[r,s]),d.jsx("i",{"aria-hidden":"true",children:d.jsxs("svg",{viewBox:"0 0 100 100",children:[d.jsx("defs",{children:d.jsx("clipPath",{id:e,children:d.jsx("text",{ref:i,x:"50",y:"85",textAnchor:"middle",fontSize:"100",children:n})})}),d.jsx("g",{clipPath:"url(#"+e+")",children:d.jsx("path",{ref:t,transform:"rotate(-12 50 50)",d:aa(r),fill:"none",stroke:"currentColor",strokeWidth:r*.4})})]})})}function hh({en:n}){const{chapter:e,quiet:t}=b.useContext(Pn),[i,r]=b.useState([2,0,1]),[s,a]=b.useState(!1),o=i[2];function l(u){u!==o&&r(h=>[...h.filter(p=>p!==u),u]),a(!s&&u===o)}function c(u){if(u.key==="Escape"&&s){u.preventDefault(),u.stopPropagation(),a(!1),u.currentTarget.children[o].focus({preventScroll:!0});return}const h={ArrowLeft:-1,ArrowRight:1,ArrowUp:-1,ArrowDown:1}[u.key];if(!h)return;u.preventDefault();const p=s?[0,1,2]:i,g=Array.from(u.currentTarget.children).indexOf(u.target),x=p[p.indexOf(g)+h];x!==void 0&&u.currentTarget.children[x].focus({preventScroll:!0})}return d.jsxs(d.Fragment,{children:[d.jsx(St,{n:15,name:"plans","data-compare":s,children:d.jsxs("div",{className:"oa-plan-stage",children:[d.jsx(Cn,{n:15}),d.jsx("div",{className:"oa-wallet",role:"group","aria-label":n?"Membership plans":"会员套餐",onKeyDown:c,children:Yr.map((u,h)=>{const[p,g,,,x,v]=u,m=i.indexOf(h),f=s?n?"Select":"选择":o===h?n?"Compare plans":"对比套餐":n?"View":"查看";return d.jsxs("button",{type:"button","data-plan":p,"data-depth":2-m,"aria-pressed":h===o,"aria-expanded":h===o?s:void 0,onClick:()=>l(h),style:{"--pos":m,"--column":h},children:[d.jsxs("span",{className:"oa-sr",children:[f," "]}),d.jsxs("span",{className:"oa-card-face",children:[d.jsx("span",{children:p}),d.jsx("b",{children:g?"$"+g+(n?" / mo":" / 月"):n?"Free plan":"免费"}),d.jsx("small",{children:n?v:x}),d.jsx(dh,{symbol:["F","+","P"][h]})]}),d.jsx("span",{className:"oa-card-facts","aria-hidden":!s,children:d.jsx(Nl,{en:n,plan:u})})]},p)})}),d.jsx("div",{className:"oa-sub","aria-live":"polite","aria-hidden":s,children:d.jsxs("div",{className:"oa-benefits",children:[d.jsx("h3",{children:Yr[o][0]}),d.jsx(Nl,{en:n,plan:Yr[o]})]},o)})]})}),d.jsx(St,{n:16,name:"usage",children:d.jsx(pd,{en:n,plan:Yr[o],active:e===16,quiet:t,children:d.jsx(Cn,{n:16})},o)})]})}const fh=[["直推佣金","Direct referral","+$10"],["间推佣金","Indirect referral","+$5"]];function ph({en:n}){return d.jsxs(St,{n:17,name:"commission",children:[d.jsxs("div",{className:"oa-ledger",children:[d.jsx(Cn,{n:17}),d.jsx("p",{children:n?d.jsxs(d.Fragment,{children:["Invite friends.",d.jsx("br",{}),"Earn commission."]}):d.jsxs(d.Fragment,{children:["邀请好友",d.jsx("br",{}),"赚取佣金"]})})]}),d.jsx("div",{className:"oa-press-window",children:d.jsx("div",{className:"oa-feed",children:d.jsx("div",{className:"oa-roll",children:[0,1,2].map(e=>fh.map(([t,i,r],s)=>d.jsxs("div",{className:"oa-slip","aria-hidden":e!==1,children:[d.jsx("b",{children:n?i:t}),d.jsx("strong",{children:r})]},2*e+s)))})})})]})}function mh(){return d.jsx(St,{n:18,name:"system",children:d.jsx("div",{className:"case-plates",children:d.jsx("div",{className:"case-crop","data-film-end":"","data-film-art":"oneai",role:"img","aria-label":"OneAI"})})})}class gh extends Qe.Component{getSnapshotBeforeUpdate(e){if(e.en===this.props.en)return null;const t=document.querySelector(".mast").offsetHeight+8;for(const i of this.props.storyRef.current.children){const r=i.getBoundingClientRect();if(r.top>t)return r.top<innerHeight?[i,0,r.top]:null;if(r.bottom>t)return[i,(t-r.top)/r.height,t]}return null}componentDidUpdate(e,t,i){if(!i)return;const[r,s,a]=i,o=r.getBoundingClientRect();window.scrollBy({top:o.top+s*o.height-a,behavior:"instant"})}render(){return d.jsx("div",{ref:this.props.storyRef,className:"oa-story",lang:this.props.en?"en":"zh-CN",children:this.props.children})}}const xh=[Vd,Wd,Zd,qd,Yd,Kd,Qd,nh,ih,rh,oh,ch,uh,hh,ph,mh];function vh({en:n}){const e=Qe.useRef(null),t=Hd(e);return d.jsx(js.Provider,{value:n,children:d.jsx(Pn.Provider,{value:t,children:d.jsxs(gh,{en:n,storyRef:e,children:[d.jsx(zd,{en:n}),xh.map(i=>d.jsx(i,{en:n},i.name))]})})})}const _h="/mimo_portfolio/assets/platform-DKaAZeT5.png",yh=()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches,Il=[["ORDER","WAIT "],["PAID ","WAIT "],["PAID ","CHECK"],["DONE ","DONE "]],Mh=[[[438,132,56,95],[499,137,61,97],[565,141,63,99],[634,147,66,99],[706,151,70,102]],[[438,243,56,98],[499,249,61,100],[565,255,63,101],[634,262,66,101],[706,269,70,104]]],Sh=[["买家下单，等待付款","Order placed. Awaiting payment."],["买家标记已付款","Buyer marked the order paid."],["买家已付款，卖家核实到账","Payment marked. The seller checks their account."],["卖家核实到账，放币完成","Receipt verified. The seller released the assets."]];function bh({en:n}){const e=b.useRef(null),[t,i]=b.useState([2,2]),[r,s]=b.useState(0),a=c=>i(([,u])=>[c===0?0:u,c]);b.useEffect(()=>{if(yh()||r)return;let c=[];const u=new IntersectionObserver(([h])=>{!h.isIntersecting||h.intersectionRatio<.37||(u.disconnect(),a(0),c=[550,1230,4650,6850].map((p,g)=>setTimeout(()=>a([1,2,3,2][g]),p)))},{threshold:[0,.38]});return u.observe(e.current),()=>{u.disconnect(),c.forEach(clearTimeout)}},[r]);const[o,l]=t;return d.jsxs("button",{className:"cw-plate cw-platform",ref:e,onClick:()=>{s(c=>c+1),l===3?i([3,0]):a(l+1)},"aria-label":Sh[l][n?1:0]+(n?". Next state":"，查看下一个状态"),children:[d.jsx("img",{src:_h,alt:"",draggable:"false"}),Mh.map((c,u)=>c.map(([h,p,g,x],v)=>{const m=Il[o][u][v],f=Il[l][u][v];return d.jsx("span",{className:"cw-cell row"+u,style:{left:h/8.8+"%",top:p/4.95+"%",width:g/8.8+"%",height:x/4.95+"%","--delay":v*55+"ms"},children:d.jsxs("span",{className:m!==f?"cw-flipping":"",children:[d.jsx("span",{className:"cw-half upper",children:d.jsx("i",{children:f})}),d.jsx("span",{className:"cw-half lower",children:d.jsx("i",{children:m})}),d.jsx("span",{className:"cw-half upper cw-fold",children:d.jsx("i",{children:m})}),d.jsx("span",{className:"cw-half lower cw-fold",children:d.jsx("i",{children:f})})]},l)},u+"-"+v)}))]})}function wh({en:n}){return d.jsxs("section",{className:"cw-spread cw-otc",children:[d.jsx(bh,{en:n}),d.jsxs("div",{className:"cw-type",children:[d.jsx("h2",{children:n?"Peer-to-peer trading":"场外交易"}),d.jsx("h3",{children:n?d.jsxs(d.Fragment,{children:["Paid by the buyer.",d.jsx("br",{}),"Received by the seller?"]}):d.jsxs(d.Fragment,{children:["买家已付款，",d.jsx("br",{}),"卖家收到了吗？"]})})]})]})}const Nr="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%20115.892%20140'%20fill='%235227ff'%3e%3cpath%20d='M45.3916%2084.7734C45.3916%2090.0899%2049.6815%2094.4002%2054.9736%2094.4004H115.892V140H54.9736C24.6126%20140%200%20115.274%200%2084.7734V45H45.3916V84.7734Z'/%3e%3cpath%20d='M115.892%2045H45.3916V0H115.892V45Z'/%3e%3c/svg%3e",un={width:85.6,height:53.98},Eh=(10.25+19.87)/2,rl=(19.23+28.55)/2,ks=12.6,to=11.4,Gi={left:Eh-ks/2,top:rl-to/2,width:ks,height:to},Ah={left:Gi.left/un.width*100+"%",top:Gi.top/un.height*100+"%",width:Gi.width/un.width*100+"%",height:Gi.height/un.height*100+"%"},Ch=rl/un.height*100+"%",Th="0 0 "+ks*10+" "+to*10,Fl=[[[2,2],[32,2],[44,17],[44,30.5],[2,30.5]],[[2,32.7],[44,32.7],[44,55.9],[2,55.9]],[[2,58.1],[44,58.1],[44,81.3],[2,81.3]],[[2,83.5],[44,83.5],[44,97],[32,112],[2,112]]],Rh=[...Fl,...Fl.map(n=>n.map(([e,t])=>[ks*10-e,t]))],Os=115.892,T0=140,R0=.6,oa=(Gi.height+R0*2)/un.height*630/45,L0=[[{x:(Gi.left-R0)/un.width*1e3+(Os/2-45.3916)*oa,y:rl/un.height*630+(T0/2-22.5)*oa,scale:oa}],[{x:500,y:315,scale:2.82}],[{x:732,y:305,scale:5.08}]],Lh=L0.map(n=>n.map(({x:e,y:t,scale:i})=>{const r=i*Os,s=i*T0,a=(e-r/2)*100/(1e3-r),o=(t-s/2)*100/(630-s);return'url("'+Nr+'") '+a+"% "+o+"% / "+r/10+"% "+s/6.3+"% no-repeat"}).join(", ")),[,[la]]=L0,Ph={"--field-x":(la.x-Os/2*la.scale)/10+"%","--field-width":Os*la.scale/10+"%"},Nh=[["瓷白","Porcelain"],["钛银","Titanium"],["曜石黑","Obsidian"]],Ih=["1024","0618","2017"];function Dl({lip:n=!1}){const e=n?173:305;return d.jsxs("svg",{"aria-hidden":"true",viewBox:"0 0 400 "+e,preserveAspectRatio:"none",children:[d.jsx("rect",{x:"11",y:"11",width:"378",height:e-22,rx:n?12:17,stroke:"#030307",strokeWidth:"2.85",fill:"none"}),d.jsx("rect",{x:"11",y:"10.5",width:"378",height:e-22,rx:n?12:17,stroke:"#7a777e",strokeWidth:"1.55",strokeDasharray:"5.6 4.1",strokeLinecap:"round",fill:"none"})]})}const Fh=[["#898c97","#fffbef","#dad8d1","#818692","#f9fbff","#a2a5af"],["#9397a6","#f9fbff","#c5c8d1","#9093a3","#f8faff","#bcc4d0"],["#837e76","#f7f0df","#c2bdaf","#88837e","#f4eee0","#aca89f"]];function Dh({i:n}){const e="bank-metal-"+n;return d.jsxs("svg",{className:"bank-chip",viewBox:Th,preserveAspectRatio:"none",style:Ah,"aria-hidden":"true",children:[d.jsxs("defs",{children:[[-12,12,0].map((t,i)=>d.jsx("linearGradient",{id:e+"-"+i,gradientUnits:"userSpaceOnUse",x1:"0",y1:"5",x2:"116",y2:"99",gradientTransform:"rotate("+t+" 63 57)",children:Fh[n].map((r,s)=>d.jsx("stop",{stopColor:r,offset:s/5},s))},i)),d.jsx("clipPath",{id:e+"-clip",children:d.jsx("rect",{x:"2",y:"2",width:"122",height:"110",rx:"14.5"})}),d.jsx("pattern",{id:e+"-hair",width:"2",height:"1.75",patternUnits:"userSpaceOnUse",children:d.jsx("path",{stroke:"white",strokeOpacity:".25",strokeWidth:".68",d:"M0 .45H2"})})]}),d.jsx("rect",{x:".7",y:".7",width:"124.6",height:"112.6",rx:"16",fill:"#46454e",stroke:"url(#"+e+"-2)",strokeWidth:"1.4"}),d.jsxs("g",{clipPath:"url(#"+e+"-clip)",stroke:"#fffef5",strokeOpacity:".64",strokeWidth:".52",strokeLinejoin:"round",children:[Rh.map((t,i)=>d.jsx("polygon",{points:t.map(r=>r.join(",")).join(" "),fill:"url(#"+e+"-"+i%3+")"},i)),d.jsx("path",{d:"M35 2H91L80 15H46ZM46 17H80V97H46ZM46 99H80L91 112H35Z",fill:"url(#"+e+"-1)"}),d.jsx("rect",{x:"2",y:"2",width:"122",height:"110",stroke:"none",fill:"url(#"+e+"-hair)"})]})]})}function Uh(n){if(n.pointerType==="touch"||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const e=n.currentTarget;if(e.getAttribute("aria-pressed")!=="true")return;const t=e.getBoundingClientRect(),i=(n.clientX-t.left)/t.width-.5,r=(n.clientY-t.top)/t.height-.5;e.style.setProperty("--ry",i*16+"deg"),e.style.setProperty("--rx",-r*17+"deg"),e.style.setProperty("--sweep",i*110+r*30+"%")}function Ul(n){for(const e of["--ry","--rx","--sweep"])n.currentTarget.style.removeProperty(e)}function kh({en:n}){const[e,t]=b.useState(!1),[i,r]=b.useState(-1),s=b.useRef(null),a=()=>{s.current.dataset.peek="done",r(-1),t(!e)};function o(l){if(!e){a();return}r(i===l?-1:l)}return b.useEffect(()=>{const l=s.current;if(e||l.dataset.peek||matchMedia("(prefers-reduced-motion:reduce)").matches)return;const c=new IntersectionObserver(([u])=>{u.intersectionRatio<.55||(c.disconnect(),l.dataset.peek="true")},{threshold:.55});return c.observe(l),()=>c.disconnect()},[e]),d.jsx("section",{className:"cw-wallet","aria-label":"CoinCard",onKeyDown:l=>{l.key==="Escape"&&e&&(l.stopPropagation(),i<0?a():r(-1))},children:d.jsxs("div",{ref:s,className:"cw-billfold","data-open":e,"data-focus":i>=0,children:[d.jsx("div",{className:"leather",children:d.jsx(Dl,{})}),Nh.map((l,c)=>d.jsxs("button",{type:"button","data-id":c,"aria-pressed":i===c,style:{"--lift":-42-13.55*c+"%","--chip-axis":Ch,aspectRatio:un.width+" / "+un.height},className:"bank-card","aria-label":l[n?1:0]+" CoinCard",onClick:u=>{Ul(u),o(c)},onPointerMove:Uh,onPointerLeave:Ul,children:[d.jsx("span",{className:"bank-metal",style:{"--foil-mask":Lh[c],...c===1?Ph:null},"aria-hidden":"true"}),d.jsxs("span",{className:"bank-logo",children:[c===2&&d.jsx("img",{src:Nr,alt:""}),"CoinW"]}),d.jsx("svg",{className:"bank-waves",viewBox:"0 0 24 27","aria-hidden":"true",children:[0,1,2,3].map(u=>d.jsx("path",{d:"M"+(2+u*4.95)+" "+(10.2-u*2.65)+"q"+(2.6+u*2.1)+" "+(3.3+u*2.65)+" 0 "+(6.6+u*5.3),fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeWidth:"2.05"},u))}),d.jsx(Dh,{i:c}),d.jsxs("span",{className:"bank-base",children:[d.jsxs("span",{className:"bank-num",children:[d.jsx("i",{"aria-hidden":"true"}),Ih[c]]}),d.jsx("span",{className:"bank-caption",children:"CoinCard"})]})]},c)),d.jsxs("button",{className:"leather leather-pocket","aria-expanded":e,type:"button","aria-label":e?n?"Close wallet":"合上卡夹":n?"Open wallet":"展开卡夹",onClick:a,children:[d.jsx(Dl,{lip:!0}),d.jsxs("span",{className:"cw-deboss",children:[d.jsx("img",{src:Nr,alt:""}),d.jsxs("span",{children:["CoinW ",d.jsx("b",{children:"Wallet"})]})]})]})]})})}const Oh="/mimo_portfolio/assets/iris-DpfeEQ5g.png",Bh="/mimo_portfolio/assets/miles-UNEJmqO_.png",Hh="/mimo_portfolio/assets/snow-C8WGqAWf.png",zh="/mimo_portfolio/assets/nia-BqDcOtnT.png",Vh="/mimo_portfolio/assets/luca-IqYxvG0O.png",kl=[{id:"iris",name:"Iris",src:Oh,eye:.68,zh:"我先停一停，不加仓。",en:"I pause before adding more."},{id:"miles",name:"Miles",src:Bh,eye:.67,zh:"我会再看一遍入场理由。",en:"I revisit why I entered."},{id:"snow",name:"Kai",src:Hh,eye:.65,zh:"先减仓，再看走势。",en:"I trim first, then watch."},{id:"nia",name:"Nia",src:zh,eye:.31,zh:"我按原定的止损线走。",en:"I stick to my original stop."},{id:"luca",name:"Luca",src:Vh,eye:.31,zh:"我等收盘后再决定。",en:"I wait for the close."}],P0=n=>Math.min(1,Math.max(0,n));function N0(n){return n=P0(n),n*n*(3-2*n)}function Gh(n){b.useLayoutEffect(()=>{const e=n.current,t=matchMedia("(prefers-reduced-motion: reduce)"),i=document.querySelector(".mast");let r=0,s=-1;function a(){r=0;const{top:u,height:h}=e.getBoundingClientRect(),p=(((i==null?void 0:i.offsetHeight)||0)-u)/h,g=t.matches?0:N0((p-.19)/.43),x=t.matches?1:Math.max(.37,P0((1-p)/.733+.012)),v=g+2*(1-x);s!==v&&(s=v,e.style.setProperty("--face-height",x*100+"%"),e.style.setProperty("--fold",g.toFixed(4)),e.dataset.folding=g>=.14)}const o=()=>{r||(r=requestAnimationFrame(a))};a();const l=e.querySelector(".cw-person"),c=new ResizeObserver(u=>{for(const{target:h,contentRect:p}of u)if(h===e)o();else if(p.height){const g=Math.max(p.height,l.parentElement.clientWidth/5);e.style.setProperty("--face-scale",Math.max(1,(p.width+1)/g))}});return c.observe(e),c.observe(l),window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("resize",o),t.addEventListener("change",o),()=>{cancelAnimationFrame(r),c.disconnect(),window.removeEventListener("scroll",o),window.removeEventListener("resize",o),t.removeEventListener("change",o)}},[n])}function jh(n,e){const t=b.useRef(e),i=b.useRef(null);b.useLayoutEffect(()=>{const r=Array.from(n.current.querySelectorAll(".cw-person")),s=matchMedia("(prefers-reduced-motion:reduce)"),a=r.map((u,h)=>{const p=+(h===t.current);return{lead:p,mid:p,share:p}});let o=0,l=0;function c(u){o=0;const h=Math.min(34,Math.max(0,u-l))*.0235;l=Math.max(l,u);const p=Math.exp(-h);let g=!1;a.forEach((v,m)=>{const f=+(m===t.current),M=v.lead-f,_=v.mid-f;v.share=f+(v.share-f+h*(_+.5*h*M))*p,v.mid=f+(_+h*M)*p,v.lead=f+M*p,Math.abs(v.share-f)>25e-5&&(g=!0)}),s.matches&&(g=!1);let x=0;a.forEach((v,m)=>{g||(v.share=v.mid=v.lead=+(m===t.current));const f=r[m].style;x!==v.left&&(f.setProperty("--before",x),v.left=x),v.share!==v.drawn&&(f.setProperty("--share",v.share),f.setProperty("--answer",N0((v.share-.62)/.38)),v.drawn=v.share),x+=v.share}),g&&(o=requestAnimationFrame(c))}return c(0),i.current=()=>{o||(l=performance.now(),s.matches?c(l):o=requestAnimationFrame(c))},()=>cancelAnimationFrame(o)},[n]),b.useLayoutEffect(()=>{t.current!==e&&(t.current=e,i.current())},[e])}function Ol({who:n,en:e}){return d.jsxs(d.Fragment,{children:[d.jsx("span",{children:e?n.en:n.zh}),d.jsx("b",{children:n.name})]})}function Wh({en:n}){const e=b.useRef(null),t=b.useRef(null),[i,r]=b.useState(2);Gh(e),jh(e,i);function s(c){if(c.pointerType!=="mouse"||e.current.dataset.folding==="true")return;const u=c.target.closest(".cw-person");u&&Number(u.dataset.index)!==i&&r(Number(u.dataset.index))}function a(c,u){const h={ArrowLeft:(u+4)%5,ArrowRight:(u+1)%5,Home:0,End:4}[c.key];h!=null&&(c.preventDefault(),r(h),e.current.querySelectorAll(".cw-person")[h].focus({preventScroll:!0}))}function o(c){c.pointerType==="touch"&&(t.current=[c.clientX,c.clientY])}function l(c){if(!t.current||c.pointerType!=="touch")return;const u=c.clientX-t.current[0],h=c.clientY-t.current[1];if(t.current=null,Math.abs(u)>35&&Math.abs(u)>Math.abs(h)*1.5){r((i+(u>0?4:1))%5);const p=c.currentTarget;p.dataset.drag=String(performance.now())}}return d.jsxs("section",{ref:e,className:"cw-follow","aria-labelledby":"cw-topic",children:[d.jsxs("header",{className:"cw-interview",children:[d.jsx("h2",{children:n?"Copy trading":"跟单交易"}),d.jsxs("h3",{id:"cw-topic",children:[n?"How do you handle a drawdown":"遇到回撤，怎么做",d.jsx("span",{children:n?"?":"？"})]})]}),d.jsx("div",{className:"cw-cast",role:"group","aria-label":n?"Trader Q&A":"交易员公开问答",onPointerDown:o,onPointerUp:l,onPointerCancel:()=>t.current=null,onPointerMove:s,onClickCapture:c=>{c.detail&&performance.now()-Number(c.currentTarget.dataset.drag||-1e3)<280&&c.stopPropagation()},children:kl.map((c,u)=>d.jsxs("button",{className:"cw-person",type:"button",style:{"--eye":c.eye,"--index":u},"data-index":u,"data-speaker":c.id,"aria-pressed":u===i,"aria-label":c.name+" · "+(n?c.en:c.zh),onKeyDown:h=>a(h,u),onClick:()=>r(u),onFocus:h=>{h.target.matches(":focus-visible")&&r(u)},children:[d.jsx("img",{src:c.src,alt:"",draggable:"false",decoding:"async"}),d.jsx("span",{"aria-hidden":"true",className:"cw-voice",children:d.jsx(Ol,{who:c,en:n})})]},c.id))}),d.jsx("div",{className:"cw-mobile-voice","aria-hidden":"true",children:d.jsx("span",{children:d.jsx(Ol,{who:kl[i],en:n})},i)})]})}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const sl="170",Zh=0,Bl=1,qh=2,I0=1,Xh=2,Mn=3,Tn=0,Dt=1,bn=2,Wn=0,qi=1,no=2,Hl=3,zl=4,Yh=5,ci=100,$h=101,Kh=102,Jh=103,Qh=104,ef=200,tf=201,nf=202,rf=203,io=204,ro=205,sf=206,af=207,of=208,lf=209,cf=210,uf=211,df=212,hf=213,ff=214,so=0,ao=1,oo=2,$i=3,lo=4,co=5,uo=6,ho=7,F0=0,pf=1,mf=2,Zn=0,gf=1,xf=2,vf=3,_f=4,yf=5,Mf=6,Sf=7,D0=300,Ki=301,Ji=302,fo=303,po=304,Zs=306,mo=1e3,di=1001,go=1002,en=1003,bf=1004,$r=1005,dn=1006,ca=1007,hi=1008,Rn=1009,U0=1010,k0=1011,Ir=1012,al=1013,yi=1014,wn=1015,Br=1016,ol=1017,ll=1018,Qi=1020,O0=35902,B0=1021,H0=1022,Qt=1023,z0=1024,V0=1025,Xi=1026,er=1027,G0=1028,cl=1029,j0=1030,ul=1031,dl=1033,As=33776,Cs=33777,Ts=33778,Rs=33779,xo=35840,vo=35841,_o=35842,yo=35843,Mo=36196,So=37492,bo=37496,wo=37808,Eo=37809,Ao=37810,Co=37811,To=37812,Ro=37813,Lo=37814,Po=37815,No=37816,Io=37817,Fo=37818,Do=37819,Uo=37820,ko=37821,Ls=36492,Oo=36494,Bo=36495,W0=36283,Ho=36284,zo=36285,Vo=36286,wf=3200,Ef=3201,Af=0,Cf=1,Gn="",Bt="srgb",nr="srgb-linear",qs="linear",ot="srgb",Ei=7680,Vl=519,Tf=512,Rf=513,Lf=514,Z0=515,Pf=516,Nf=517,If=518,Ff=519,Gl=35044,jl="300 es",En=2e3,Bs=2001;class ir{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ua=Math.PI/180,Go=180/Math.PI;function rr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]).toLowerCase()}function Mt(n,e,t){return Math.max(e,Math.min(t,n))}function Df(n,e){return(n%e+e)%e}function da(n,e,t){return(1-t)*n+t*e}function hr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ft(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class be{constructor(e=0,t=0){be.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class We{constructor(e,t,i,r,s,a,o,l,c){We.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],h=i[7],p=i[2],g=i[5],x=i[8],v=r[0],m=r[3],f=r[6],M=r[1],_=r[4],y=r[7],L=r[2],E=r[5],C=r[8];return s[0]=a*v+o*M+l*L,s[3]=a*m+o*_+l*E,s[6]=a*f+o*y+l*C,s[1]=c*v+u*M+h*L,s[4]=c*m+u*_+h*E,s[7]=c*f+u*y+h*C,s[2]=p*v+g*M+x*L,s[5]=p*m+g*_+x*E,s[8]=p*f+g*y+x*C,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=u*a-o*c,p=o*l-u*s,g=c*s-a*l,x=t*h+i*p+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/x;return e[0]=h*v,e[1]=(r*c-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=p*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=g*v,e[7]=(i*l-c*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ha.makeScale(e,t)),this}rotate(e){return this.premultiply(ha.makeRotation(-e)),this}translate(e,t){return this.premultiply(ha.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const ha=new We;function q0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Hs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Uf(){const n=Hs("canvas");return n.style.display="block",n}const Wl={};function br(n){n in Wl||(Wl[n]=!0,console.warn(n))}function kf(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Of(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Bf(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const et={enabled:!0,workingColorSpace:nr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ot&&(n.r=An(n.r),n.g=An(n.g),n.b=An(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ot&&(n.r=Yi(n.r),n.g=Yi(n.g),n.b=Yi(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Gn?qs:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function An(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Zl=[.64,.33,.3,.6,.15,.06],ql=[.2126,.7152,.0722],Xl=[.3127,.329],Yl=new We().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),$l=new We().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);et.define({[nr]:{primaries:Zl,whitePoint:Xl,transfer:qs,toXYZ:Yl,fromXYZ:$l,luminanceCoefficients:ql,workingColorSpaceConfig:{unpackColorSpace:Bt},outputColorSpaceConfig:{drawingBufferColorSpace:Bt}},[Bt]:{primaries:Zl,whitePoint:Xl,transfer:ot,toXYZ:Yl,fromXYZ:$l,luminanceCoefficients:ql,outputColorSpaceConfig:{drawingBufferColorSpace:Bt}}});let Ai;class Hf{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ai===void 0&&(Ai=Hs("canvas")),Ai.width=e.width,Ai.height=e.height;const i=Ai.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Ai}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Hs("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=An(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(An(t[i]/255)*255):t[i]=An(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zf=0;class X0{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zf++}),this.uuid=rr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(fa(r[a].image)):s.push(fa(r[a]))}else s=fa(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function fa(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Hf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Vf=0;class Pt extends ir{constructor(e=Pt.DEFAULT_IMAGE,t=Pt.DEFAULT_MAPPING,i=di,r=di,s=dn,a=hi,o=Qt,l=Rn,c=Pt.DEFAULT_ANISOTROPY,u=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=rr(),this.name="",this.source=new X0(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new be(0,0),this.repeat=new be(1,1),this.center=new be(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new We,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==D0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mo:e.x=e.x-Math.floor(e.x);break;case di:e.x=e.x<0?0:1;break;case go:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mo:e.y=e.y-Math.floor(e.y);break;case di:e.y=e.y<0?0:1;break;case go:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Pt.DEFAULT_IMAGE=null;Pt.DEFAULT_MAPPING=D0;Pt.DEFAULT_ANISOTROPY=1;class dt{constructor(e=0,t=0,i=0,r=1){dt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],h=l[8],p=l[1],g=l[5],x=l[9],v=l[2],m=l[6],f=l[10];if(Math.abs(u-p)<.01&&Math.abs(h-v)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(h+v)<.1&&Math.abs(x+m)<.1&&Math.abs(c+g+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const _=(c+1)/2,y=(g+1)/2,L=(f+1)/2,E=(u+p)/4,C=(h+v)/4,T=(x+m)/4;return _>y&&_>L?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=E/i,s=C/i):y>L?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=E/r,s=T/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=C/s,r=T/s),this.set(i,r,s,t),this}let M=Math.sqrt((m-x)*(m-x)+(h-v)*(h-v)+(p-u)*(p-u));return Math.abs(M)<.001&&(M=1),this.x=(m-x)/M,this.y=(h-v)/M,this.z=(p-u)/M,this.w=Math.acos((c+g+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Gf extends ir{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new dt(0,0,e,t),this.scissorTest=!1,this.viewport=new dt(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Pt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new X0(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qn extends Gf{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Y0 extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class jf extends Pt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=en,this.minFilter=en,this.wrapR=di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Hr{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3];const p=s[a+0],g=s[a+1],x=s[a+2],v=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=g,e[t+2]=x,e[t+3]=v;return}if(h!==v||l!==p||c!==g||u!==x){let m=1-o;const f=l*p+c*g+u*x+h*v,M=f>=0?1:-1,_=1-f*f;if(_>Number.EPSILON){const L=Math.sqrt(_),E=Math.atan2(L,f*M);m=Math.sin(m*E)/L,o=Math.sin(o*E)/L}const y=o*M;if(l=l*m+p*y,c=c*m+g*y,u=u*m+x*y,h=h*m+v*y,m===1-o){const L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[a],p=s[a+1],g=s[a+2],x=s[a+3];return e[t]=o*x+u*h+l*g-c*p,e[t+1]=l*x+u*p+c*h-o*g,e[t+2]=c*x+u*g+o*p-l*h,e[t+3]=u*x-o*h-l*p-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),h=o(s/2),p=l(i/2),g=l(r/2),x=l(s/2);switch(a){case"XYZ":this._x=p*u*h+c*g*x,this._y=c*g*h-p*u*x,this._z=c*u*x+p*g*h,this._w=c*u*h-p*g*x;break;case"YXZ":this._x=p*u*h+c*g*x,this._y=c*g*h-p*u*x,this._z=c*u*x-p*g*h,this._w=c*u*h+p*g*x;break;case"ZXY":this._x=p*u*h-c*g*x,this._y=c*g*h+p*u*x,this._z=c*u*x+p*g*h,this._w=c*u*h-p*g*x;break;case"ZYX":this._x=p*u*h-c*g*x,this._y=c*g*h+p*u*x,this._z=c*u*x-p*g*h,this._w=c*u*h+p*g*x;break;case"YZX":this._x=p*u*h+c*g*x,this._y=c*g*h+p*u*x,this._z=c*u*x-p*g*h,this._w=c*u*h-p*g*x;break;case"XZY":this._x=p*u*h-c*g*x,this._y=c*g*h-p*u*x,this._z=c*u*x+p*g*h,this._w=c*u*h+p*g*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],h=t[10],p=i+o+h;if(p>0){const g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(u-l)*g,this._y=(s-c)*g,this._z=(a-r)*g}else if(i>o&&i>h){const g=2*Math.sqrt(1+i-o-h);this._w=(u-l)/g,this._x=.25*g,this._y=(r+a)/g,this._z=(s+c)/g}else if(o>h){const g=2*Math.sqrt(1+o-i-h);this._w=(s-c)/g,this._x=(r+a)/g,this._y=.25*g,this._z=(l+u)/g}else{const g=2*Math.sqrt(1+h-i-o);this._w=(a-r)/g,this._x=(s+c)/g,this._y=(l+u)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Mt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const g=1-t;return this._w=g*a+t*this._w,this._x=g*i+t*this._x,this._y=g*r+t*this._y,this._z=g*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),h=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=a*h+this._w*p,this._x=i*h+this._x*p,this._y=r*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,t=0,i=0){ne.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Kl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+l*c+a*h-o*u,this.y=i+l*u+o*c-s*h,this.z=r+l*h+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return pa.copy(this).projectOnVector(e),this.sub(pa)}reflect(e){return this.sub(pa.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Mt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const pa=new ne,Kl=new Hr;class zr{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Xt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Xt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Xt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xt):Xt.fromBufferAttribute(s,a),Xt.applyMatrix4(e.matrixWorld),this.expandByPoint(Xt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Kr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kr.copy(i.boundingBox)),Kr.applyMatrix4(e.matrixWorld),this.union(Kr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xt),Xt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),Jr.subVectors(this.max,fr),Ci.subVectors(e.a,fr),Ti.subVectors(e.b,fr),Ri.subVectors(e.c,fr),kn.subVectors(Ti,Ci),On.subVectors(Ri,Ti),$n.subVectors(Ci,Ri);let t=[0,-kn.z,kn.y,0,-On.z,On.y,0,-$n.z,$n.y,kn.z,0,-kn.x,On.z,0,-On.x,$n.z,0,-$n.x,-kn.y,kn.x,0,-On.y,On.x,0,-$n.y,$n.x,0];return!ma(t,Ci,Ti,Ri,Jr)||(t=[1,0,0,0,1,0,0,0,1],!ma(t,Ci,Ti,Ri,Jr))?!1:(Qr.crossVectors(kn,On),t=[Qr.x,Qr.y,Qr.z],ma(t,Ci,Ti,Ri,Jr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const pn=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Xt=new ne,Kr=new zr,Ci=new ne,Ti=new ne,Ri=new ne,kn=new ne,On=new ne,$n=new ne,fr=new ne,Jr=new ne,Qr=new ne,Kn=new ne;function ma(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Kn.fromArray(n,s);const o=r.x*Math.abs(Kn.x)+r.y*Math.abs(Kn.y)+r.z*Math.abs(Kn.z),l=e.dot(Kn),c=t.dot(Kn),u=i.dot(Kn);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Wf=new zr,pr=new ne,ga=new ne;class hl{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Wf.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);const t=pr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(pr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ga.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(ga)),this.expandByPoint(pr.copy(e.center).sub(ga))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const mn=new ne,xa=new ne,es=new ne,Bn=new ne,va=new ne,ts=new ne,_a=new ne;class Zf{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,mn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=mn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(mn.copy(this.origin).addScaledVector(this.direction,t),mn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){xa.copy(e).add(t).multiplyScalar(.5),es.copy(t).sub(e).normalize(),Bn.copy(this.origin).sub(xa);const s=e.distanceTo(t)*.5,a=-this.direction.dot(es),o=Bn.dot(this.direction),l=-Bn.dot(es),c=Bn.lengthSq(),u=Math.abs(1-a*a);let h,p,g,x;if(u>0)if(h=a*l-o,p=a*o-l,x=s*u,h>=0)if(p>=-x)if(p<=x){const v=1/u;h*=v,p*=v,g=h*(h+a*p+2*o)+p*(a*h+p+2*l)+c}else p=s,h=Math.max(0,-(a*p+o)),g=-h*h+p*(p+2*l)+c;else p=-s,h=Math.max(0,-(a*p+o)),g=-h*h+p*(p+2*l)+c;else p<=-x?(h=Math.max(0,-(-a*s+o)),p=h>0?-s:Math.min(Math.max(-s,-l),s),g=-h*h+p*(p+2*l)+c):p<=x?(h=0,p=Math.min(Math.max(-s,-l),s),g=p*(p+2*l)+c):(h=Math.max(0,-(a*s+o)),p=h>0?s:Math.min(Math.max(-s,-l),s),g=-h*h+p*(p+2*l)+c);else p=a>0?-s:s,h=Math.max(0,-(a*p+o)),g=-h*h+p*(p+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(xa).addScaledVector(es,p),g}intersectSphere(e,t){mn.subVectors(e.center,this.origin);const i=mn.dot(this.direction),r=mn.dot(mn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,p=this.origin;return c>=0?(i=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(i=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,a=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,a=(e.min.y-p.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-p.z)*h,l=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,l=(e.min.z-p.z)*h),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,mn)!==null}intersectTriangle(e,t,i,r,s){va.subVectors(t,e),ts.subVectors(i,e),_a.crossVectors(va,ts);let a=this.direction.dot(_a),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Bn.subVectors(this.origin,e);const l=o*this.direction.dot(ts.crossVectors(Bn,ts));if(l<0)return null;const c=o*this.direction.dot(va.cross(Bn));if(c<0||l+c>a)return null;const u=-o*Bn.dot(_a);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ht{constructor(e,t,i,r,s,a,o,l,c,u,h,p,g,x,v,m){ht.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,h,p,g,x,v,m)}set(e,t,i,r,s,a,o,l,c,u,h,p,g,x,v,m){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=r,f[1]=s,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=u,f[10]=h,f[14]=p,f[3]=g,f[7]=x,f[11]=v,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ht().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Li.setFromMatrixColumn(e,0).length(),s=1/Li.setFromMatrixColumn(e,1).length(),a=1/Li.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=a*u,g=a*h,x=o*u,v=o*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=g+x*c,t[5]=p-v*c,t[9]=-o*l,t[2]=v-p*c,t[6]=x+g*c,t[10]=a*l}else if(e.order==="YXZ"){const p=l*u,g=l*h,x=c*u,v=c*h;t[0]=p+v*o,t[4]=x*o-g,t[8]=a*c,t[1]=a*h,t[5]=a*u,t[9]=-o,t[2]=g*o-x,t[6]=v+p*o,t[10]=a*l}else if(e.order==="ZXY"){const p=l*u,g=l*h,x=c*u,v=c*h;t[0]=p-v*o,t[4]=-a*h,t[8]=x+g*o,t[1]=g+x*o,t[5]=a*u,t[9]=v-p*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const p=a*u,g=a*h,x=o*u,v=o*h;t[0]=l*u,t[4]=x*c-g,t[8]=p*c+v,t[1]=l*h,t[5]=v*c+p,t[9]=g*c-x,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const p=a*l,g=a*c,x=o*l,v=o*c;t[0]=l*u,t[4]=v-p*h,t[8]=x*h+g,t[1]=h,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=g*h+x,t[10]=p-v*h}else if(e.order==="XZY"){const p=a*l,g=a*c,x=o*l,v=o*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=p*h+v,t[5]=a*u,t[9]=g*h-x,t[2]=x*h-g,t[6]=o*u,t[10]=v*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qf,e,Xf)}lookAt(e,t,i){const r=this.elements;return kt.subVectors(e,t),kt.lengthSq()===0&&(kt.z=1),kt.normalize(),Hn.crossVectors(i,kt),Hn.lengthSq()===0&&(Math.abs(i.z)===1?kt.x+=1e-4:kt.z+=1e-4,kt.normalize(),Hn.crossVectors(i,kt)),Hn.normalize(),ns.crossVectors(kt,Hn),r[0]=Hn.x,r[4]=ns.x,r[8]=kt.x,r[1]=Hn.y,r[5]=ns.y,r[9]=kt.y,r[2]=Hn.z,r[6]=ns.z,r[10]=kt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],h=i[5],p=i[9],g=i[13],x=i[2],v=i[6],m=i[10],f=i[14],M=i[3],_=i[7],y=i[11],L=i[15],E=r[0],C=r[4],T=r[8],S=r[12],w=r[1],k=r[5],B=r[9],j=r[13],X=r[2],Y=r[6],q=r[10],J=r[14],I=r[3],se=r[7],me=r[11],Q=r[15];return s[0]=a*E+o*w+l*X+c*I,s[4]=a*C+o*k+l*Y+c*se,s[8]=a*T+o*B+l*q+c*me,s[12]=a*S+o*j+l*J+c*Q,s[1]=u*E+h*w+p*X+g*I,s[5]=u*C+h*k+p*Y+g*se,s[9]=u*T+h*B+p*q+g*me,s[13]=u*S+h*j+p*J+g*Q,s[2]=x*E+v*w+m*X+f*I,s[6]=x*C+v*k+m*Y+f*se,s[10]=x*T+v*B+m*q+f*me,s[14]=x*S+v*j+m*J+f*Q,s[3]=M*E+_*w+y*X+L*I,s[7]=M*C+_*k+y*Y+L*se,s[11]=M*T+_*B+y*q+L*me,s[15]=M*S+_*j+y*J+L*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],h=e[6],p=e[10],g=e[14],x=e[3],v=e[7],m=e[11],f=e[15];return x*(+s*l*h-r*c*h-s*o*p+i*c*p+r*o*g-i*l*g)+v*(+t*l*g-t*c*p+s*a*p-r*a*g+r*c*u-s*l*u)+m*(+t*c*h-t*o*g-s*a*h+i*a*g+s*o*u-i*c*u)+f*(-r*o*u-t*l*h+t*o*p+r*a*h-i*a*p+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],h=e[9],p=e[10],g=e[11],x=e[12],v=e[13],m=e[14],f=e[15],M=h*m*c-v*p*c+v*l*g-o*m*g-h*l*f+o*p*f,_=x*p*c-u*m*c-x*l*g+a*m*g+u*l*f-a*p*f,y=u*v*c-x*h*c+x*o*g-a*v*g-u*o*f+a*h*f,L=x*h*l-u*v*l-x*o*p+a*v*p+u*o*m-a*h*m,E=t*M+i*_+r*y+s*L;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/E;return e[0]=M*C,e[1]=(v*p*s-h*m*s-v*r*g+i*m*g+h*r*f-i*p*f)*C,e[2]=(o*m*s-v*l*s+v*r*c-i*m*c-o*r*f+i*l*f)*C,e[3]=(h*l*s-o*p*s-h*r*c+i*p*c+o*r*g-i*l*g)*C,e[4]=_*C,e[5]=(u*m*s-x*p*s+x*r*g-t*m*g-u*r*f+t*p*f)*C,e[6]=(x*l*s-a*m*s-x*r*c+t*m*c+a*r*f-t*l*f)*C,e[7]=(a*p*s-u*l*s+u*r*c-t*p*c-a*r*g+t*l*g)*C,e[8]=y*C,e[9]=(x*h*s-u*v*s-x*i*g+t*v*g+u*i*f-t*h*f)*C,e[10]=(a*v*s-x*o*s+x*i*c-t*v*c-a*i*f+t*o*f)*C,e[11]=(u*o*s-a*h*s-u*i*c+t*h*c+a*i*g-t*o*g)*C,e[12]=L*C,e[13]=(u*v*r-x*h*r+x*i*p-t*v*p-u*i*m+t*h*m)*C,e[14]=(x*o*r-a*v*r-x*i*l+t*v*l+a*i*m-t*o*m)*C,e[15]=(a*h*r-u*o*r+u*i*l-t*h*l-a*i*p+t*o*p)*C,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,h=o+o,p=s*c,g=s*u,x=s*h,v=a*u,m=a*h,f=o*h,M=l*c,_=l*u,y=l*h,L=i.x,E=i.y,C=i.z;return r[0]=(1-(v+f))*L,r[1]=(g+y)*L,r[2]=(x-_)*L,r[3]=0,r[4]=(g-y)*E,r[5]=(1-(p+f))*E,r[6]=(m+M)*E,r[7]=0,r[8]=(x+_)*C,r[9]=(m-M)*C,r[10]=(1-(p+v))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Li.set(r[0],r[1],r[2]).length();const a=Li.set(r[4],r[5],r[6]).length(),o=Li.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Yt.copy(this);const c=1/s,u=1/a,h=1/o;return Yt.elements[0]*=c,Yt.elements[1]*=c,Yt.elements[2]*=c,Yt.elements[4]*=u,Yt.elements[5]*=u,Yt.elements[6]*=u,Yt.elements[8]*=h,Yt.elements[9]*=h,Yt.elements[10]*=h,t.setFromRotationMatrix(Yt),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=En){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r);let g,x;if(o===En)g=-(a+s)/(a-s),x=-2*a*s/(a-s);else if(o===Bs)g=-a/(a-s),x=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=En){const l=this.elements,c=1/(t-e),u=1/(i-r),h=1/(a-s),p=(t+e)*c,g=(i+r)*u;let x,v;if(o===En)x=(a+s)*h,v=-2*h;else if(o===Bs)x=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-g,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Li=new ne,Yt=new ht,qf=new ne(0,0,0),Xf=new ne(1,1,1),Hn=new ne,ns=new ne,kt=new ne,Jl=new ht,Ql=new Hr;class Ln{constructor(e=0,t=0,i=0,r=Ln.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],h=r[2],p=r[6],g=r[10];switch(t){case"XYZ":this._y=Math.asin(Mt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,g),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Mt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Mt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Mt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Mt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Mt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,g),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Jl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ql.setFromEuler(this),this.setFromQuaternion(Ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ln.DEFAULT_ORDER="XYZ";class $0{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Yf=0;const ec=new ne,Pi=new Hr,gn=new ht,is=new ne,mr=new ne,$f=new ne,Kf=new Hr,tc=new ne(1,0,0),nc=new ne(0,1,0),ic=new ne(0,0,1),rc={type:"added"},Jf={type:"removed"},Ni={type:"childadded",child:null},ya={type:"childremoved",child:null};class zt extends ir{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=zt.DEFAULT_UP.clone();const e=new ne,t=new Ln,i=new Hr,r=new ne(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ht},normalMatrix:{value:new We}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $0,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.multiply(Pi),this}rotateOnWorldAxis(e,t){return Pi.setFromAxisAngle(e,t),this.quaternion.premultiply(Pi),this}rotateX(e){return this.rotateOnAxis(tc,e)}rotateY(e){return this.rotateOnAxis(nc,e)}rotateZ(e){return this.rotateOnAxis(ic,e)}translateOnAxis(e,t){return ec.copy(e).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(tc,e)}translateY(e){return this.translateOnAxis(nc,e)}translateZ(e){return this.translateOnAxis(ic,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?is.copy(e):is.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),mr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(mr,is,this.up):gn.lookAt(is,mr,this.up),this.quaternion.setFromRotationMatrix(gn),r&&(gn.extractRotation(r.matrixWorld),Pi.setFromRotationMatrix(gn),this.quaternion.premultiply(Pi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(rc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jf),ya.child=e,this.dispatchEvent(ya),ya.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),gn.multiply(e.parent.matrixWorld)),e.applyMatrix4(gn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(rc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,e,$f),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mr,Kf,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),h=a(e.shapes),p=a(e.skeletons),g=a(e.animations),x=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),g.length>0&&(i.animations=g),x.length>0&&(i.nodes=x)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}zt.DEFAULT_UP=new ne(0,1,0);zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const $t=new ne,xn=new ne,Ma=new ne,vn=new ne,Ii=new ne,Fi=new ne,sc=new ne,Sa=new ne,ba=new ne,wa=new ne,Ea=new dt,Aa=new dt,Ca=new dt;class Jt{constructor(e=new ne,t=new ne,i=new ne){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),$t.subVectors(e,t),r.cross($t);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){$t.subVectors(r,t),xn.subVectors(i,t),Ma.subVectors(e,t);const a=$t.dot($t),o=$t.dot(xn),l=$t.dot(Ma),c=xn.dot(xn),u=xn.dot(Ma),h=a*c-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,g=(c*l-o*u)*p,x=(a*u-o*l)*p;return s.set(1-g-x,x,g)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,vn)===null?!1:vn.x>=0&&vn.y>=0&&vn.x+vn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,vn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,vn.x),l.addScaledVector(a,vn.y),l.addScaledVector(o,vn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Ea.setScalar(0),Aa.setScalar(0),Ca.setScalar(0),Ea.fromBufferAttribute(e,t),Aa.fromBufferAttribute(e,i),Ca.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ea,s.x),a.addScaledVector(Aa,s.y),a.addScaledVector(Ca,s.z),a}static isFrontFacing(e,t,i,r){return $t.subVectors(i,t),xn.subVectors(e,t),$t.cross(xn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return $t.subVectors(this.c,this.b),xn.subVectors(this.a,this.b),$t.cross(xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Jt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Jt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Jt.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Jt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Jt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ii.subVectors(r,i),Fi.subVectors(s,i),Sa.subVectors(e,i);const l=Ii.dot(Sa),c=Fi.dot(Sa);if(l<=0&&c<=0)return t.copy(i);ba.subVectors(e,r);const u=Ii.dot(ba),h=Fi.dot(ba);if(u>=0&&h<=u)return t.copy(r);const p=l*h-u*c;if(p<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(Ii,a);wa.subVectors(e,s);const g=Ii.dot(wa),x=Fi.dot(wa);if(x>=0&&g<=x)return t.copy(s);const v=g*c-l*x;if(v<=0&&c>=0&&x<=0)return o=c/(c-x),t.copy(i).addScaledVector(Fi,o);const m=u*x-g*h;if(m<=0&&h-u>=0&&g-x>=0)return sc.subVectors(s,r),o=(h-u)/(h-u+(g-x)),t.copy(r).addScaledVector(sc,o);const f=1/(m+v+p);return a=v*f,o=p*f,t.copy(i).addScaledVector(Ii,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const K0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zn={h:0,s:0,l:0},rs={h:0,s:0,l:0};function Ta(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class st{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Bt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,et.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=et.workingColorSpace){return this.r=e,this.g=t,this.b=i,et.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=et.workingColorSpace){if(e=Df(e,1),t=Mt(t,0,1),i=Mt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Ta(a,s,e+1/3),this.g=Ta(a,s,e),this.b=Ta(a,s,e-1/3)}return et.toWorkingColorSpace(this,r),this}setStyle(e,t=Bt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Bt){const i=K0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=An(e.r),this.g=An(e.g),this.b=An(e.b),this}copyLinearToSRGB(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Bt){return et.fromWorkingColorSpace(Ct.copy(this),e),Math.round(Mt(Ct.r*255,0,255))*65536+Math.round(Mt(Ct.g*255,0,255))*256+Math.round(Mt(Ct.b*255,0,255))}getHexString(e=Bt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.fromWorkingColorSpace(Ct.copy(this),t);const i=Ct.r,r=Ct.g,s=Ct.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const h=a-o;switch(c=u<=.5?h/(a+o):h/(2-a-o),a){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=et.workingColorSpace){return et.fromWorkingColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=Bt){et.fromWorkingColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,r=Ct.b;return e!==Bt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(zn),this.setHSL(zn.h+e,zn.s+t,zn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(zn),e.getHSL(rs);const i=da(zn.h,rs.h,t),r=da(zn.s,rs.s,t),s=da(zn.l,rs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new st;st.NAMES=K0;let Qf=0;class Xs extends ir{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=rr(),this.name="",this.blending=qi,this.side=Tn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=io,this.blendDst=ro,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new st(0,0,0),this.blendAlpha=0,this.depthFunc=$i,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ei,this.stencilZFail=Ei,this.stencilZPass=Ei,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==qi&&(i.blending=this.blending),this.side!==Tn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==io&&(i.blendSrc=this.blendSrc),this.blendDst!==ro&&(i.blendDst=this.blendDst),this.blendEquation!==ci&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==$i&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ei&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ei&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ei&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class J0 extends Xs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new st(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=F0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const pt=new ne,ss=new be;class tn{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Gl,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ss.fromBufferAttribute(this,t),ss.applyMatrix3(e),this.setXY(t,ss.x,ss.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=hr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ft(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ft(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ft(t,this.array),i=Ft(i,this.array),r=Ft(r,this.array),s=Ft(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Gl&&(e.usage=this.usage),e}}class Q0 extends tn{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class eu extends tn{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ft extends tn{constructor(e,t,i){super(new Float32Array(e),t,i)}}let e1=0;const Wt=new ht,Ra=new zt,Di=new ne,Ot=new zr,gr=new zr,xt=new ne;class Gt extends ir{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(q0(e)?eu:Q0)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new We().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,i){return Wt.makeTranslation(e,t,i),this.applyMatrix4(Wt),this}scale(e,t,i){return Wt.makeScale(e,t,i),this.applyMatrix4(Wt),this}lookAt(e){return Ra.lookAt(e),Ra.updateMatrix(),this.applyMatrix4(Ra.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Di).negate(),this.translate(Di.x,Di.y,Di.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ft(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Ot.setFromBufferAttribute(s),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];gr.setFromBufferAttribute(o),this.morphTargetsRelative?(xt.addVectors(Ot.min,gr.min),Ot.expandByPoint(xt),xt.addVectors(Ot.max,gr.max),Ot.expandByPoint(xt)):(Ot.expandByPoint(gr.min),Ot.expandByPoint(gr.max))}Ot.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(xt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)xt.fromBufferAttribute(o,c),l&&(Di.fromBufferAttribute(e,c),xt.add(Di)),r=Math.max(r,i.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new ne,l[T]=new ne;const c=new ne,u=new ne,h=new ne,p=new be,g=new be,x=new be,v=new ne,m=new ne;function f(T,S,w){c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,S),h.fromBufferAttribute(i,w),p.fromBufferAttribute(s,T),g.fromBufferAttribute(s,S),x.fromBufferAttribute(s,w),u.sub(c),h.sub(c),g.sub(p),x.sub(p);const k=1/(g.x*x.y-x.x*g.y);isFinite(k)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(k),m.copy(h).multiplyScalar(g.x).addScaledVector(u,-x.x).multiplyScalar(k),o[T].add(v),o[S].add(v),o[w].add(v),l[T].add(m),l[S].add(m),l[w].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let T=0,S=M.length;T<S;++T){const w=M[T],k=w.start,B=w.count;for(let j=k,X=k+B;j<X;j+=3)f(e.getX(j+0),e.getX(j+1),e.getX(j+2))}const _=new ne,y=new ne,L=new ne,E=new ne;function C(T){L.fromBufferAttribute(r,T),E.copy(L);const S=o[T];_.copy(S),_.sub(L.multiplyScalar(L.dot(S))).normalize(),y.crossVectors(E,S);const k=y.dot(l[T])<0?-1:1;a.setXYZW(T,_.x,_.y,_.z,k)}for(let T=0,S=M.length;T<S;++T){const w=M[T],k=w.start,B=w.count;for(let j=k,X=k+B;j<X;j+=3)C(e.getX(j+0)),C(e.getX(j+1)),C(e.getX(j+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,g=i.count;p<g;p++)i.setXYZ(p,0,0,0);const r=new ne,s=new ne,a=new ne,o=new ne,l=new ne,c=new ne,u=new ne,h=new ne;if(e)for(let p=0,g=e.count;p<g;p+=3){const x=e.getX(p+0),v=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(u),l.add(u),c.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,g=t.count;p<g;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),u.subVectors(a,s),h.subVectors(r,s),u.cross(h),i.setXYZ(p+0,u.x,u.y,u.z),i.setXYZ(p+1,u.x,u.y,u.z),i.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,h=o.normalized,p=new c.constructor(l.length*u);let g=0,x=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?g=l[v]*o.data.stride+o.offset:g=l[v]*u;for(let f=0;f<u;f++)p[x++]=c[g++]}return new tn(p,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,h=c.length;u<h;u++){const p=c[u],g=e(p,i);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,p=c.length;h<p;h++){const g=c[h];u.push(g.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let p=0,g=h.length;p<g;p++)u.push(h[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ac=new ht,Jn=new Zf,as=new hl,oc=new ne,os=new ne,ls=new ne,cs=new ne,La=new ne,us=new ne,lc=new ne,ds=new ne;class Tt extends zt{constructor(e=new Gt,t=new J0){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){us.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],h=s[l];u!==0&&(La.fromBufferAttribute(h,e),a?us.addScaledVector(La,u):us.addScaledVector(La.sub(t),u))}t.add(us)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),as.copy(i.boundingSphere),as.applyMatrix4(s),Jn.copy(e.ray).recast(e.near),!(as.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(as,oc)===null||Jn.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(ac.copy(s).invert(),Jn.copy(e.ray).applyMatrix4(ac),!(i.boundingBox!==null&&Jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,p=s.groups,g=s.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=p.length;x<v;x++){const m=p[x],f=a[m.materialIndex],M=Math.max(m.start,g.start),_=Math.min(o.count,Math.min(m.start+m.count,g.start+g.count));for(let y=M,L=_;y<L;y+=3){const E=o.getX(y),C=o.getX(y+1),T=o.getX(y+2);r=hs(this,f,e,i,c,u,h,E,C,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),v=Math.min(o.count,g.start+g.count);for(let m=x,f=v;m<f;m+=3){const M=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);r=hs(this,a,e,i,c,u,h,M,_,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=p.length;x<v;x++){const m=p[x],f=a[m.materialIndex],M=Math.max(m.start,g.start),_=Math.min(l.count,Math.min(m.start+m.count,g.start+g.count));for(let y=M,L=_;y<L;y+=3){const E=y,C=y+1,T=y+2;r=hs(this,f,e,i,c,u,h,E,C,T),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const x=Math.max(0,g.start),v=Math.min(l.count,g.start+g.count);for(let m=x,f=v;m<f;m+=3){const M=m,_=m+1,y=m+2;r=hs(this,a,e,i,c,u,h,M,_,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function t1(n,e,t,i,r,s,a,o){let l;if(e.side===Dt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===Tn,o),l===null)return null;ds.copy(o),ds.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(ds);return c<t.near||c>t.far?null:{distance:c,point:ds.clone(),object:n}}function hs(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,os),n.getVertexPosition(l,ls),n.getVertexPosition(c,cs);const u=t1(n,e,t,i,os,ls,cs,lc);if(u){const h=new ne;Jt.getBarycoord(lc,os,ls,cs,h),r&&(u.uv=Jt.getInterpolatedAttribute(r,o,l,c,h,new be)),s&&(u.uv1=Jt.getInterpolatedAttribute(s,o,l,c,h,new be)),a&&(u.normal=Jt.getInterpolatedAttribute(a,o,l,c,h,new ne),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const p={a:o,b:l,c,normal:new ne,materialIndex:0};Jt.getNormal(os,ls,cs,p.normal),u.face=p,u.barycoord=h}return u}class sr extends Gt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],h=[];let p=0,g=0;x("z","y","x",-1,-1,i,t,e,a,s,0),x("z","y","x",1,-1,i,t,-e,a,s,1),x("x","z","y",1,1,e,i,t,r,a,2),x("x","z","y",1,-1,e,i,-t,r,a,3),x("x","y","z",1,-1,e,t,i,r,s,4),x("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ft(c,3)),this.setAttribute("normal",new ft(u,3)),this.setAttribute("uv",new ft(h,2));function x(v,m,f,M,_,y,L,E,C,T,S){const w=y/C,k=L/T,B=y/2,j=L/2,X=E/2,Y=C+1,q=T+1;let J=0,I=0;const se=new ne;for(let me=0;me<q;me++){const Q=me*k-j;for(let pe=0;pe<Y;pe++){const Ee=pe*w-B;se[v]=Ee*M,se[m]=Q*_,se[f]=X,c.push(se.x,se.y,se.z),se[v]=0,se[m]=0,se[f]=E>0?1:-1,u.push(se.x,se.y,se.z),h.push(pe/C),h.push(1-me/T),J+=1}}for(let me=0;me<T;me++)for(let Q=0;Q<C;Q++){const pe=p+Q+Y*me,Ee=p+Q+Y*(me+1),V=p+(Q+1)+Y*(me+1),z=p+(Q+1)+Y*me;l.push(pe,Ee,z),l.push(Ee,V,z),I+=6}o.addGroup(g,I,S),g+=I,p+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sr(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function tr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Lt(n){const e={};for(let t=0;t<n.length;t++){const i=tr(n[t]);for(const r in i)e[r]=i[r]}return e}function n1(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function tu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}const i1={clone:tr,merge:Lt};var r1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,s1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Vt extends Xs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=r1,this.fragmentShader=s1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=tr(e.uniforms),this.uniformsGroups=n1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class nu extends zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=En}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Vn=new ne,cc=new be,uc=new be;class Ht extends nu{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Go*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ua*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Vn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z),Vn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vn.x,Vn.y).multiplyScalar(-e/Vn.z)}getViewSize(e,t){return this.getViewBounds(e,cc,uc),t.subVectors(uc,cc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ua*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const Ui=-90,ki=1;class a1 extends zt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ht(Ui,ki,e,t);r.layers=this.layers,this.add(r);const s=new Ht(Ui,ki,e,t);s.layers=this.layers,this.add(s);const a=new Ht(Ui,ki,e,t);a.layers=this.layers,this.add(a);const o=new Ht(Ui,ki,e,t);o.layers=this.layers,this.add(o);const l=new Ht(Ui,ki,e,t);l.layers=this.layers,this.add(l);const c=new Ht(Ui,ki,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===En)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,p,g),e.xr.enabled=x,i.texture.needsPMREMUpdate=!0}}class iu extends Pt{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Ki,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class o1 extends qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new iu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:dn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new sr(5,5,5),s=new Vt({name:"CubemapFromEquirect",uniforms:tr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Dt,blending:Wn});s.uniforms.tEquirect.value=t;const a=new Tt(r,s),o=t.minFilter;return t.minFilter===hi&&(t.minFilter=dn),new a1(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const Pa=new ne,l1=new ne,c1=new We;class oi{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=Pa.subVectors(i,t).cross(l1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(Pa),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||c1.getNormalMatrix(e),r=this.coplanarPoint(Pa).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qn=new hl,fs=new ne;class ru{constructor(e=new oi,t=new oi,i=new oi,r=new oi,s=new oi,a=new oi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=En){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],h=r[6],p=r[7],g=r[8],x=r[9],v=r[10],m=r[11],f=r[12],M=r[13],_=r[14],y=r[15];if(i[0].setComponents(l-s,p-c,m-g,y-f).normalize(),i[1].setComponents(l+s,p+c,m+g,y+f).normalize(),i[2].setComponents(l+a,p+u,m+x,y+M).normalize(),i[3].setComponents(l-a,p-u,m-x,y-M).normalize(),i[4].setComponents(l-o,p-h,m-v,y-_).normalize(),t===En)i[5].setComponents(l+o,p+h,m+v,y+_).normalize();else if(t===Bs)i[5].setComponents(o,h,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(fs.x=r.normal.x>0?e.max.x:e.min.x,fs.y=r.normal.y>0?e.max.y:e.min.y,fs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function su(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function u1(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,h=c.byteLength,p=n.createBuffer();n.bindBuffer(l,p),n.bufferData(l,c,u),o.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?g=n.HALF_FLOAT:g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){const u=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,u);else{h.sort((g,x)=>g.start-x.start);let p=0;for(let g=1;g<h.length;g++){const x=h[p],v=h[g];v.start<=x.start+x.count+1?x.count=Math.max(x.count,v.start+v.count-x.start):(++p,h[p]=v)}h.length=p+1;for(let g=0,x=h.length;g<x;g++){const v=h[g];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class ar extends Gt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,h=e/o,p=t/l,g=[],x=[],v=[],m=[];for(let f=0;f<u;f++){const M=f*p-a;for(let _=0;_<c;_++){const y=_*h-s;x.push(y,-M,0),v.push(0,0,1),m.push(_/o),m.push(1-f/l)}}for(let f=0;f<l;f++)for(let M=0;M<o;M++){const _=M+c*f,y=M+c*(f+1),L=M+1+c*(f+1),E=M+1+c*f;g.push(_,y,E),g.push(y,L,E)}this.setIndex(g),this.setAttribute("position",new ft(x,3)),this.setAttribute("normal",new ft(v,3)),this.setAttribute("uv",new ft(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ar(e.width,e.height,e.widthSegments,e.heightSegments)}}var d1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h1=`#ifdef USE_ALPHAHASH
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
#endif`,f1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,x1=`#ifdef USE_AOMAP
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
#endif`,v1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_1=`#ifdef USE_BATCHING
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
#endif`,y1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,M1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,S1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,b1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,w1=`#ifdef USE_IRIDESCENCE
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
#endif`,E1=`#ifdef USE_BUMPMAP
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,N1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F1=`#define PI 3.141592653589793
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
} // validated`,D1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,U1=`vec3 transformedNormal = objectNormal;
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
#endif`,k1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,O1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,z1="gl_FragColor = linearToOutputTexel( gl_FragColor );",V1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,G1=`#ifdef USE_ENVMAP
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
#endif`,j1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,W1=`#ifdef USE_ENVMAP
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
#endif`,Z1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Y1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J1=`#ifdef USE_GRADIENTMAP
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
}`,Q1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ep=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,np=`uniform bool receiveShadow;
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
#endif`,ip=`#ifdef USE_ENVMAP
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
#endif`,rp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ap=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lp=`PhysicalMaterial material;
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
#endif`,cp=`struct PhysicalMaterial {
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
}`,up=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,hp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,fp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,pp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,yp=`#if defined( USE_POINTS_UV )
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
#endif`,Mp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ep=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ap=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ip=`#ifdef USE_NORMALMAP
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
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Op=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Vp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Gp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Zp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yp=`float getShadowMask() {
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
}`,$p=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kp=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,e2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r2=`#ifdef USE_TRANSMISSION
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
#endif`,s2=`#ifdef USE_TRANSMISSION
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
#endif`,a2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d2=`uniform sampler2D t2D;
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
}`,h2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g2=`#include <common>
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
}`,x2=`#if DEPTH_PACKING == 3200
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
}`,v2=`#define DISTANCE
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
}`,_2=`#define DISTANCE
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
}`,y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,M2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S2=`uniform float scale;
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
}`,b2=`uniform vec3 diffuse;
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
}`,w2=`#include <common>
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
}`,E2=`uniform vec3 diffuse;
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
}`,A2=`#define LAMBERT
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
}`,C2=`#define LAMBERT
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
}`,T2=`#define MATCAP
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
}`,R2=`#define MATCAP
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
}`,L2=`#define NORMAL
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
}`,P2=`#define NORMAL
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
}`,N2=`#define PHONG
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
}`,I2=`#define PHONG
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
}`,F2=`#define STANDARD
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
}`,D2=`#define STANDARD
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
}`,U2=`#define TOON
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
}`,k2=`#define TOON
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
}`,O2=`uniform float size;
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
}`,B2=`uniform vec3 diffuse;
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
}`,H2=`#include <common>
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
}`,z2=`uniform vec3 color;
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
}`,V2=`uniform float rotation;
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
}`,G2=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:d1,alphahash_pars_fragment:h1,alphamap_fragment:f1,alphamap_pars_fragment:p1,alphatest_fragment:m1,alphatest_pars_fragment:g1,aomap_fragment:x1,aomap_pars_fragment:v1,batching_pars_vertex:_1,batching_vertex:y1,begin_vertex:M1,beginnormal_vertex:S1,bsdfs:b1,iridescence_fragment:w1,bumpmap_pars_fragment:E1,clipping_planes_fragment:A1,clipping_planes_pars_fragment:C1,clipping_planes_pars_vertex:T1,clipping_planes_vertex:R1,color_fragment:L1,color_pars_fragment:P1,color_pars_vertex:N1,color_vertex:I1,common:F1,cube_uv_reflection_fragment:D1,defaultnormal_vertex:U1,displacementmap_pars_vertex:k1,displacementmap_vertex:O1,emissivemap_fragment:B1,emissivemap_pars_fragment:H1,colorspace_fragment:z1,colorspace_pars_fragment:V1,envmap_fragment:G1,envmap_common_pars_fragment:j1,envmap_pars_fragment:W1,envmap_pars_vertex:Z1,envmap_physical_pars_fragment:ip,envmap_vertex:q1,fog_vertex:X1,fog_pars_vertex:Y1,fog_fragment:$1,fog_pars_fragment:K1,gradientmap_pars_fragment:J1,lightmap_pars_fragment:Q1,lights_lambert_fragment:ep,lights_lambert_pars_fragment:tp,lights_pars_begin:np,lights_toon_fragment:rp,lights_toon_pars_fragment:sp,lights_phong_fragment:ap,lights_phong_pars_fragment:op,lights_physical_fragment:lp,lights_physical_pars_fragment:cp,lights_fragment_begin:up,lights_fragment_maps:dp,lights_fragment_end:hp,logdepthbuf_fragment:fp,logdepthbuf_pars_fragment:pp,logdepthbuf_pars_vertex:mp,logdepthbuf_vertex:gp,map_fragment:xp,map_pars_fragment:vp,map_particle_fragment:_p,map_particle_pars_fragment:yp,metalnessmap_fragment:Mp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:bp,morphcolor_vertex:wp,morphnormal_vertex:Ep,morphtarget_pars_vertex:Ap,morphtarget_vertex:Cp,normal_fragment_begin:Tp,normal_fragment_maps:Rp,normal_pars_fragment:Lp,normal_pars_vertex:Pp,normal_vertex:Np,normalmap_pars_fragment:Ip,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:Up,iridescence_pars_fragment:kp,opaque_fragment:Op,packing:Bp,premultiplied_alpha_fragment:Hp,project_vertex:zp,dithering_fragment:Vp,dithering_pars_fragment:Gp,roughnessmap_fragment:jp,roughnessmap_pars_fragment:Wp,shadowmap_pars_fragment:Zp,shadowmap_pars_vertex:qp,shadowmap_vertex:Xp,shadowmask_pars_fragment:Yp,skinbase_vertex:$p,skinning_pars_vertex:Kp,skinning_vertex:Jp,skinnormal_vertex:Qp,specularmap_fragment:e2,specularmap_pars_fragment:t2,tonemapping_fragment:n2,tonemapping_pars_fragment:i2,transmission_fragment:r2,transmission_pars_fragment:s2,uv_pars_fragment:a2,uv_pars_vertex:o2,uv_vertex:l2,worldpos_vertex:c2,background_vert:u2,background_frag:d2,backgroundCube_vert:h2,backgroundCube_frag:f2,cube_vert:p2,cube_frag:m2,depth_vert:g2,depth_frag:x2,distanceRGBA_vert:v2,distanceRGBA_frag:_2,equirect_vert:y2,equirect_frag:M2,linedashed_vert:S2,linedashed_frag:b2,meshbasic_vert:w2,meshbasic_frag:E2,meshlambert_vert:A2,meshlambert_frag:C2,meshmatcap_vert:T2,meshmatcap_frag:R2,meshnormal_vert:L2,meshnormal_frag:P2,meshphong_vert:N2,meshphong_frag:I2,meshphysical_vert:F2,meshphysical_frag:D2,meshtoon_vert:U2,meshtoon_frag:k2,points_vert:O2,points_frag:B2,shadow_vert:H2,shadow_frag:z2,sprite_vert:V2,sprite_frag:G2},De={common:{diffuse:{value:new st(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new We}},envmap:{envMap:{value:null},envMapRotation:{value:new We},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new We}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new We}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new We},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new We},normalScale:{value:new be(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new We},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new We}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new We}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new We}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new st(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new st(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0},uvTransform:{value:new We}},sprite:{diffuse:{value:new st(16777215)},opacity:{value:1},center:{value:new be(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new We},alphaMap:{value:null},alphaMapTransform:{value:new We},alphaTest:{value:0}}},cn={basic:{uniforms:Lt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Lt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Lt([De.common,De.specularmap,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.fog,De.lights,{emissive:{value:new st(0)},specular:{value:new st(1118481)},shininess:{value:30}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Lt([De.common,De.envmap,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.roughnessmap,De.metalnessmap,De.fog,De.lights,{emissive:{value:new st(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Lt([De.common,De.aomap,De.lightmap,De.emissivemap,De.bumpmap,De.normalmap,De.displacementmap,De.gradientmap,De.fog,De.lights,{emissive:{value:new st(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Lt([De.common,De.bumpmap,De.normalmap,De.displacementmap,De.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Lt([De.points,De.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Lt([De.common,De.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Lt([De.common,De.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Lt([De.common,De.bumpmap,De.normalmap,De.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Lt([De.sprite,De.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new We},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new We}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distanceRGBA:{uniforms:Lt([De.common,De.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distanceRGBA_vert,fragmentShader:$e.distanceRGBA_frag},shadow:{uniforms:Lt([De.lights,De.fog,{color:{value:new st(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};cn.physical={uniforms:Lt([cn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new We},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new We},clearcoatNormalScale:{value:new be(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new We},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new We},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new We},sheen:{value:0},sheenColor:{value:new st(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new We},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new We},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new We},transmissionSamplerSize:{value:new be},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new We},attenuationDistance:{value:0},attenuationColor:{value:new st(0)},specularColor:{value:new st(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new We},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new We},anisotropyVector:{value:new be},anisotropyMap:{value:null},anisotropyMapTransform:{value:new We}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const ps={r:0,b:0,g:0},ei=new Ln,j2=new ht;function W2(n,e,t,i,r,s,a){const o=new st(0);let l=s===!0?0:1,c,u,h=null,p=0,g=null;function x(M){let _=M.isScene===!0?M.background:null;return _&&_.isTexture&&(_=(M.backgroundBlurriness>0?t:e).get(_)),_}function v(M){let _=!1;const y=x(M);y===null?f(o,l):y&&y.isColor&&(f(y,1),_=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,_){const y=x(_);y&&(y.isCubeTexture||y.mapping===Zs)?(u===void 0&&(u=new Tt(new sr(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:tr(cn.backgroundCube.uniforms),vertexShader:cn.backgroundCube.vertexShader,fragmentShader:cn.backgroundCube.fragmentShader,side:Dt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,E,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ei.copy(_.backgroundRotation),ei.x*=-1,ei.y*=-1,ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(j2.makeRotationFromEuler(ei)),u.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,(h!==y||p!==y.version||g!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,p=y.version,g=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Tt(new ar(2,2),new Vt({name:"BackgroundMaterial",uniforms:tr(cn.background.uniforms),vertexShader:cn.background.vertexShader,fragmentShader:cn.background.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=et.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||p!==y.version||g!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,p=y.version,g=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,_){M.getRGB(ps,tu(n)),i.buffers.color.setClear(ps.r,ps.g,ps.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(M,_=1){o.set(M),l=_,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,f(o,l)},render:v,addToRenderList:m}}function Z2(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(w,k,B,j,X){let Y=!1;const q=h(j,B,k);s!==q&&(s=q,c(s.object)),Y=g(w,j,B,X),Y&&x(w,j,B,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,y(w,k,B,j),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return n.createVertexArray()}function c(w){return n.bindVertexArray(w)}function u(w){return n.deleteVertexArray(w)}function h(w,k,B){const j=B.wireframe===!0;let X=i[w.id];X===void 0&&(X={},i[w.id]=X);let Y=X[k.id];Y===void 0&&(Y={},X[k.id]=Y);let q=Y[j];return q===void 0&&(q=p(l()),Y[j]=q),q}function p(w){const k=[],B=[],j=[];for(let X=0;X<t;X++)k[X]=0,B[X]=0,j[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:B,attributeDivisors:j,object:w,attributes:{},index:null}}function g(w,k,B,j){const X=s.attributes,Y=k.attributes;let q=0;const J=B.getAttributes();for(const I in J)if(J[I].location>=0){const me=X[I];let Q=Y[I];if(Q===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(Q=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(Q=w.instanceColor)),me===void 0||me.attribute!==Q||Q&&me.data!==Q.data)return!0;q++}return s.attributesNum!==q||s.index!==j}function x(w,k,B,j){const X={},Y=k.attributes;let q=0;const J=B.getAttributes();for(const I in J)if(J[I].location>=0){let me=Y[I];me===void 0&&(I==="instanceMatrix"&&w.instanceMatrix&&(me=w.instanceMatrix),I==="instanceColor"&&w.instanceColor&&(me=w.instanceColor));const Q={};Q.attribute=me,me&&me.data&&(Q.data=me.data),X[I]=Q,q++}s.attributes=X,s.attributesNum=q,s.index=j}function v(){const w=s.newAttributes;for(let k=0,B=w.length;k<B;k++)w[k]=0}function m(w){f(w,0)}function f(w,k){const B=s.newAttributes,j=s.enabledAttributes,X=s.attributeDivisors;B[w]=1,j[w]===0&&(n.enableVertexAttribArray(w),j[w]=1),X[w]!==k&&(n.vertexAttribDivisor(w,k),X[w]=k)}function M(){const w=s.newAttributes,k=s.enabledAttributes;for(let B=0,j=k.length;B<j;B++)k[B]!==w[B]&&(n.disableVertexAttribArray(B),k[B]=0)}function _(w,k,B,j,X,Y,q){q===!0?n.vertexAttribIPointer(w,k,B,X,Y):n.vertexAttribPointer(w,k,B,j,X,Y)}function y(w,k,B,j){v();const X=j.attributes,Y=B.getAttributes(),q=k.defaultAttributeValues;for(const J in Y){const I=Y[J];if(I.location>=0){let se=X[J];if(se===void 0&&(J==="instanceMatrix"&&w.instanceMatrix&&(se=w.instanceMatrix),J==="instanceColor"&&w.instanceColor&&(se=w.instanceColor)),se!==void 0){const me=se.normalized,Q=se.itemSize,pe=e.get(se);if(pe===void 0)continue;const Ee=pe.buffer,V=pe.type,z=pe.bytesPerElement,D=V===n.INT||V===n.UNSIGNED_INT||se.gpuType===al;if(se.isInterleavedBufferAttribute){const P=se.data,re=P.stride,xe=se.offset;if(P.isInstancedInterleavedBuffer){for(let G=0;G<I.locationSize;G++)f(I.location+G,P.meshPerAttribute);w.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=P.meshPerAttribute*P.count)}else for(let G=0;G<I.locationSize;G++)m(I.location+G);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let G=0;G<I.locationSize;G++)_(I.location+G,Q/I.locationSize,V,me,re*z,(xe+Q/I.locationSize*G)*z,D)}else{if(se.isInstancedBufferAttribute){for(let P=0;P<I.locationSize;P++)f(I.location+P,se.meshPerAttribute);w.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let P=0;P<I.locationSize;P++)m(I.location+P);n.bindBuffer(n.ARRAY_BUFFER,Ee);for(let P=0;P<I.locationSize;P++)_(I.location+P,Q/I.locationSize,V,me,Q*z,Q/I.locationSize*P*z,D)}}else if(q!==void 0){const me=q[J];if(me!==void 0)switch(me.length){case 2:n.vertexAttrib2fv(I.location,me);break;case 3:n.vertexAttrib3fv(I.location,me);break;case 4:n.vertexAttrib4fv(I.location,me);break;default:n.vertexAttrib1fv(I.location,me)}}}}M()}function L(){T();for(const w in i){const k=i[w];for(const B in k){const j=k[B];for(const X in j)u(j[X].object),delete j[X];delete k[B]}delete i[w]}}function E(w){if(i[w.id]===void 0)return;const k=i[w.id];for(const B in k){const j=k[B];for(const X in j)u(j[X].object),delete j[X];delete k[B]}delete i[w.id]}function C(w){for(const k in i){const B=i[k];if(B[w.id]===void 0)continue;const j=B[w.id];for(const X in j)u(j[X].object),delete j[X];delete B[w.id]}}function T(){S(),a=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:T,resetDefaultState:S,dispose:L,releaseStatesOfGeometry:E,releaseStatesOfProgram:C,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function q2(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function o(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x];t.update(g,i,1)}function l(c,u,h,p){if(h===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let x=0;x<c.length;x++)a(c[x],u[x],p[x]);else{g.multiDrawArraysInstancedWEBGL(i,c,0,u,0,p,0,h);let x=0;for(let v=0;v<h;v++)x+=u[v]*p[v];t.update(x,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function X2(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const C=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(C){return!(C!==Qt&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(C){const T=C===Br&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Rn&&i.convert(C)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==wn&&!T)}function l(C){if(C==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,p=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),g=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=x>0,E=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:p,maxTextures:g,maxVertexTextures:x,maxTextureSize:v,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:M,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:L,maxSamples:E}}function Y2(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new oi,o=new We,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const g=h.length!==0||p||i!==0||r;return r=p,i=h.length,g},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=u(h,p,0)},this.setState=function(h,p,g){const x=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,f=n.get(h);if(!r||x===null||x.length===0||s&&!m)s?u(null):c();else{const M=s?0:i,_=M*4;let y=f.clippingState||null;l.value=y,y=u(x,p,_,g);for(let L=0;L!==_;++L)y[L]=t[L];f.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,p,g,x){const v=h!==null?h.length:0;let m=null;if(v!==0){if(m=l.value,x!==!0||m===null){const f=g+v*4,M=p.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<f)&&(m=new Float32Array(f));for(let _=0,y=g;_!==v;++_,y+=4)a.copy(h[_]).applyMatrix4(M,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function $2(n){let e=new WeakMap;function t(a,o){return o===fo?a.mapping=Ki:o===po&&(a.mapping=Ji),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===fo||o===po)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new o1(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class jo extends nu{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const ji=4,dc=[.125,.215,.35,.446,.526,.582],ui=20,Na=new jo,hc=new st;let Ia=null,Fa=0,Da=0,Ua=!1;const li=(1+Math.sqrt(5))/2,Oi=1/li,fc=[new ne(-li,Oi,0),new ne(li,Oi,0),new ne(-Oi,0,li),new ne(Oi,0,li),new ne(0,li,-Oi),new ne(0,li,Oi),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class pc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){Ia=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Ia,Fa,Da),this._renderer.xr.enabled=Ua,e.scissorTest=!1,ms(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ki||e.mapping===Ji?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Ia=this._renderer.getRenderTarget(),Fa=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:dn,minFilter:dn,generateMipmaps:!1,type:Br,format:Qt,colorSpace:nr,depthBuffer:!1},r=mc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=K2(s)),this._blurMaterial=J2(s,e,t)}return r}_compileMaterial(e){const t=new Tt(this._lodPlanes[0],e);this._renderer.compile(t,Na)}_sceneToCubeUV(e,t,i,r){const o=new Ht(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,p=u.toneMapping;u.getClearColor(hc),u.toneMapping=Zn,u.autoClear=!1;const g=new J0({name:"PMREM.Background",side:Dt,depthWrite:!1,depthTest:!1}),x=new Tt(new sr,g);let v=!1;const m=e.background;m?m.isColor&&(g.color.copy(m),e.background=null,v=!0):(g.color.copy(hc),v=!0);for(let f=0;f<6;f++){const M=f%3;M===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):M===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));const _=this._cubeSize;ms(r,M*_,f>2?_:0,_,_),u.setRenderTarget(r),v&&u.render(x,o),u.render(e,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=p,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Ki||e.mapping===Ji;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Tt(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;ms(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Na)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=fc[(r-s-1)%fc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new Tt(this._lodPlanes[r],c),p=c.uniforms,g=this._sizeLods[i]-1,x=isFinite(s)?Math.PI/(2*g):2*Math.PI/(2*ui-1),v=s/x,m=isFinite(s)?1+Math.floor(u*v):ui;m>ui&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);const f=[];let M=0;for(let C=0;C<ui;++C){const T=C/v,S=Math.exp(-T*T/2);f.push(S),C===0?M+=S:C<m&&(M+=2*S)}for(let C=0;C<f.length;C++)f[C]=f[C]/M;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=f,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:_}=this;p.dTheta.value=x,p.mipInt.value=_-i;const y=this._sizeLods[r],L=3*y*(r>_-ji?r-_+ji:0),E=4*(this._cubeSize-y);ms(t,L,E,3*y,2*y),l.setRenderTarget(t),l.render(h,Na)}}function K2(n){const e=[],t=[],i=[];let r=n;const s=n-ji+1+dc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-ji?l=dc[a-n+ji-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,h=1+c,p=[u,u,h,u,h,h,u,u,h,h,u,h],g=6,x=6,v=3,m=2,f=1,M=new Float32Array(v*x*g),_=new Float32Array(m*x*g),y=new Float32Array(f*x*g);for(let E=0;E<g;E++){const C=E%3*2/3-1,T=E>2?0:-1,S=[C,T,0,C+2/3,T,0,C+2/3,T+1,0,C,T,0,C+2/3,T+1,0,C,T+1,0];M.set(S,v*x*E),_.set(p,m*x*E);const w=[E,E,E,E,E,E];y.set(w,f*x*E)}const L=new Gt;L.setAttribute("position",new tn(M,v)),L.setAttribute("uv",new tn(_,m)),L.setAttribute("faceIndex",new tn(y,f)),e.push(L),r>ji&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function mc(n,e,t){const i=new qn(n,e,t);return i.texture.mapping=Zs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ms(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function J2(n,e,t){const i=new Float32Array(ui),r=new ne(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:fl(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function gc(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:fl(),fragmentShader:`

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
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function xc(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Wn,depthTest:!1,depthWrite:!1})}function fl(){return`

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
	`}function Q2(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===fo||l===po,u=l===Ki||l===Ji;if(c||u){let h=e.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new pc(n)),h=c?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const g=o.image;return c&&g&&g.height>0||u&&g&&r(g)?(t===null&&(t=new pc(n)),h=c?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function em(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&br("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function tm(n,e,t,i){const r={},s=new WeakMap;function a(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const x in p.attributes)e.remove(p.attributes[x]);for(const x in p.morphAttributes){const v=p.morphAttributes[x];for(let m=0,f=v.length;m<f;m++)e.remove(v[m])}p.removeEventListener("dispose",a),delete r[p.id];const g=s.get(p);g&&(e.remove(g),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function l(h){const p=h.attributes;for(const x in p)e.update(p[x],n.ARRAY_BUFFER);const g=h.morphAttributes;for(const x in g){const v=g[x];for(let m=0,f=v.length;m<f;m++)e.update(v[m],n.ARRAY_BUFFER)}}function c(h){const p=[],g=h.index,x=h.attributes.position;let v=0;if(g!==null){const M=g.array;v=g.version;for(let _=0,y=M.length;_<y;_+=3){const L=M[_+0],E=M[_+1],C=M[_+2];p.push(L,E,E,C,C,L)}}else if(x!==void 0){const M=x.array;v=x.version;for(let _=0,y=M.length/3-1;_<y;_+=3){const L=_+0,E=_+1,C=_+2;p.push(L,E,E,C,C,L)}}else return;const m=new(q0(p)?eu:Q0)(p,1);m.version=v;const f=s.get(h);f&&e.remove(f),s.set(h,m)}function u(h){const p=s.get(h);if(p){const g=h.index;g!==null&&p.version<g.version&&c(h)}else c(h);return s.get(h)}return{get:o,update:l,getWireframeAttribute:u}}function nm(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function l(p,g){n.drawElements(i,g,s,p*a),t.update(g,i,1)}function c(p,g,x){x!==0&&(n.drawElementsInstanced(i,g,s,p*a,x),t.update(g,i,x))}function u(p,g,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,g,0,s,p,0,x);let m=0;for(let f=0;f<x;f++)m+=g[f];t.update(m,i,1)}function h(p,g,x,v){if(x===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<p.length;f++)c(p[f]/a,g[f],v[f]);else{m.multiDrawElementsInstancedWEBGL(i,g,0,s,p,0,v,0,x);let f=0;for(let M=0;M<x;M++)f+=g[M]*v[M];t.update(f,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function im(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function rm(n,e,t){const i=new WeakMap,r=new dt;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=u!==void 0?u.length:0;let p=i.get(o);if(p===void 0||p.count!==h){let S=function(){C.dispose(),i.delete(o),o.removeEventListener("dispose",S)};p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,x=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),x===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,L=1;y>e.maxTextureSize&&(L=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const E=new Float32Array(y*L*4*h),C=new Y0(E,y,L,h);C.type=wn,C.needsUpdate=!0;const T=_*4;for(let w=0;w<h;w++){const k=m[w],B=f[w],j=M[w],X=y*L*4*w;for(let Y=0;Y<k.count;Y++){const q=Y*T;g===!0&&(r.fromBufferAttribute(k,Y),E[X+q+0]=r.x,E[X+q+1]=r.y,E[X+q+2]=r.z,E[X+q+3]=0),x===!0&&(r.fromBufferAttribute(B,Y),E[X+q+4]=r.x,E[X+q+5]=r.y,E[X+q+6]=r.z,E[X+q+7]=0),v===!0&&(r.fromBufferAttribute(j,Y),E[X+q+8]=r.x,E[X+q+9]=r.y,E[X+q+10]=r.z,E[X+q+11]=j.itemSize===4?r.w:1)}}p={count:h,texture:C,size:new be(y,L)},i.set(o,p),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const x=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",x),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function sm(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return h}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class au extends Pt{constructor(e,t,i,r,s,a,o,l,c,u=Xi){if(u!==Xi&&u!==er)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Xi&&(i=yi),i===void 0&&u===er&&(i=Qi),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:en,this.minFilter=l!==void 0?l:en,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ou=new Pt,vc=new au(1,1),lu=new Y0,cu=new jf,uu=new iu,_c=[],yc=[],Mc=new Float32Array(16),Sc=new Float32Array(9),bc=new Float32Array(4);function or(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=_c[r];if(s===void 0&&(s=new Float32Array(r),_c[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function gt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ys(n,e){let t=yc[e];t===void 0&&(t=new Int32Array(e),yc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function am(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function om(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2fv(this.addr,e),gt(t,e)}}function lm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;n.uniform3fv(this.addr,e),gt(t,e)}}function cm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4fv(this.addr,e),gt(t,e)}}function um(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;bc.set(i),n.uniformMatrix2fv(this.addr,!1,bc),gt(t,i)}}function dm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Sc.set(i),n.uniformMatrix3fv(this.addr,!1,Sc),gt(t,i)}}function hm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Mc.set(i),n.uniformMatrix4fv(this.addr,!1,Mc),gt(t,i)}}function fm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function pm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2iv(this.addr,e),gt(t,e)}}function mm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3iv(this.addr,e),gt(t,e)}}function gm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4iv(this.addr,e),gt(t,e)}}function xm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function vm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;n.uniform2uiv(this.addr,e),gt(t,e)}}function _m(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;n.uniform3uiv(this.addr,e),gt(t,e)}}function ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;n.uniform4uiv(this.addr,e),gt(t,e)}}function Mm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(vc.compareFunction=Z0,s=vc):s=ou,t.setTexture2D(e||s,r)}function Sm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||cu,r)}function bm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||uu,r)}function wm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||lu,r)}function Em(n){switch(n){case 5126:return am;case 35664:return om;case 35665:return lm;case 35666:return cm;case 35674:return um;case 35675:return dm;case 35676:return hm;case 5124:case 35670:return fm;case 35667:case 35671:return pm;case 35668:case 35672:return mm;case 35669:case 35673:return gm;case 5125:return xm;case 36294:return vm;case 36295:return _m;case 36296:return ym;case 35678:case 36198:case 36298:case 36306:case 35682:return Mm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return bm;case 36289:case 36303:case 36311:case 36292:return wm}}function Am(n,e){n.uniform1fv(this.addr,e)}function Cm(n,e){const t=or(e,this.size,2);n.uniform2fv(this.addr,t)}function Tm(n,e){const t=or(e,this.size,3);n.uniform3fv(this.addr,t)}function Rm(n,e){const t=or(e,this.size,4);n.uniform4fv(this.addr,t)}function Lm(n,e){const t=or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Pm(n,e){const t=or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Nm(n,e){const t=or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Im(n,e){n.uniform1iv(this.addr,e)}function Fm(n,e){n.uniform2iv(this.addr,e)}function Dm(n,e){n.uniform3iv(this.addr,e)}function Um(n,e){n.uniform4iv(this.addr,e)}function km(n,e){n.uniform1uiv(this.addr,e)}function Om(n,e){n.uniform2uiv(this.addr,e)}function Bm(n,e){n.uniform3uiv(this.addr,e)}function Hm(n,e){n.uniform4uiv(this.addr,e)}function zm(n,e,t){const i=this.cache,r=e.length,s=Ys(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ou,s[a])}function Vm(n,e,t){const i=this.cache,r=e.length,s=Ys(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||cu,s[a])}function Gm(n,e,t){const i=this.cache,r=e.length,s=Ys(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||uu,s[a])}function jm(n,e,t){const i=this.cache,r=e.length,s=Ys(t,r);mt(i,s)||(n.uniform1iv(this.addr,s),gt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||lu,s[a])}function Wm(n){switch(n){case 5126:return Am;case 35664:return Cm;case 35665:return Tm;case 35666:return Rm;case 35674:return Lm;case 35675:return Pm;case 35676:return Nm;case 5124:case 35670:return Im;case 35667:case 35671:return Fm;case 35668:case 35672:return Dm;case 35669:case 35673:return Um;case 5125:return km;case 36294:return Om;case 36295:return Bm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Vm;case 35680:case 36300:case 36308:case 36293:return Gm;case 36289:case 36303:case 36311:case 36292:return jm}}class Zm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Em(t.type)}}class qm{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Wm(t.type)}}class Xm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const ka=/(\w+)(\])?(\[|\.)?/g;function wc(n,e){n.seq.push(e),n.map[e.id]=e}function Ym(n,e,t){const i=n.name,r=i.length;for(ka.lastIndex=0;;){const s=ka.exec(i),a=ka.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){wc(t,c===void 0?new Zm(o,n,e):new qm(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new Xm(o),wc(t,h)),t=h}}}class Ps{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);Ym(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Ec(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const $m=37297;let Km=0;function Jm(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Ac=new We;function Qm(n){et._getMatrix(Ac,et.workingColorSpace,n);const e=`mat3( ${Ac.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(n)){case qs:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Cc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Jm(n.getShaderSource(e),a)}else return r}function e3(n,e){const t=Qm(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t3(n,e){let t;switch(e){case gf:t="Linear";break;case xf:t="Reinhard";break;case vf:t="Cineon";break;case _f:t="ACESFilmic";break;case Mf:t="AgX";break;case Sf:t="Neutral";break;case yf:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const gs=new ne;function n3(){et.getLuminanceCoefficients(gs);const n=gs.x.toFixed(4),e=gs.y.toFixed(4),t=gs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i3(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function r3(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function s3(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function wr(n){return n!==""}function Tc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const a3=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wo(n){return n.replace(a3,l3)}const o3=new Map;function l3(n,e){let t=$e[e];if(t===void 0){const i=o3.get(e);if(i!==void 0)t=$e[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Wo(t)}const c3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lc(n){return n.replace(c3,u3)}function u3(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pc(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function d3(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===I0?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Xh?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Mn&&(e="SHADOWMAP_TYPE_VSM"),e}function h3(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Ki:case Ji:e="ENVMAP_TYPE_CUBE";break;case Zs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function f3(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ji:e="ENVMAP_MODE_REFRACTION";break}return e}function p3(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case F0:e="ENVMAP_BLENDING_MULTIPLY";break;case pf:e="ENVMAP_BLENDING_MIX";break;case mf:e="ENVMAP_BLENDING_ADD";break}return e}function m3(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function g3(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=d3(t),c=h3(t),u=f3(t),h=p3(t),p=m3(t),g=i3(t),x=r3(s),v=r.createProgram();let m,f,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(wr).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(wr).join(`
`),f.length>0&&(f+=`
`)):(m=[Pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),f=[Pc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Zn?"#define TONE_MAPPING":"",t.toneMapping!==Zn?$e.tonemapping_pars_fragment:"",t.toneMapping!==Zn?t3("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,e3("linearToOutputTexel",t.outputColorSpace),n3(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),a=Wo(a),a=Tc(a,t),a=Rc(a,t),o=Wo(o),o=Tc(o,t),o=Rc(o,t),a=Lc(a),o=Lc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[g,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const _=M+m+a,y=M+f+o,L=Ec(r,r.VERTEX_SHADER,_),E=Ec(r,r.FRAGMENT_SHADER,y);r.attachShader(v,L),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function C(k){if(n.debug.checkShaderErrors){const B=r.getProgramInfoLog(v).trim(),j=r.getShaderInfoLog(L).trim(),X=r.getShaderInfoLog(E).trim();let Y=!0,q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,L,E);else{const J=Cc(r,L,"vertex"),I=Cc(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+k.name+`
Material Type: `+k.type+`

Program Info Log: `+B+`
`+J+`
`+I)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(j===""||X==="")&&(q=!1);q&&(k.diagnostics={runnable:Y,programLog:B,vertexShader:{log:j,prefix:m},fragmentShader:{log:X,prefix:f}})}r.deleteShader(L),r.deleteShader(E),T=new Ps(r,v),S=s3(r,v)}let T;this.getUniforms=function(){return T===void 0&&C(this),T};let S;this.getAttributes=function(){return S===void 0&&C(this),S};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=r.getProgramParameter(v,$m)),w},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Km++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=L,this.fragmentShader=E,this}let x3=0;class v3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new _3(e),t.set(e,i)),i}}class _3{constructor(e){this.id=x3++,this.code=e,this.usedTimes=0}}function y3(n,e,t,i,r,s,a){const o=new $0,l=new v3,c=new Set,u=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures;let g=r.precision;const x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,w,k,B,j){const X=B.fog,Y=j.geometry,q=S.isMeshStandardMaterial?B.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||q),I=J&&J.mapping===Zs?J.image.height:null,se=x[S.type];S.precision!==null&&(g=r.getMaxPrecision(S.precision),g!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",g,"instead."));const me=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Q=me!==void 0?me.length:0;let pe=0;Y.morphAttributes.position!==void 0&&(pe=1),Y.morphAttributes.normal!==void 0&&(pe=2),Y.morphAttributes.color!==void 0&&(pe=3);let Ee,V,z,D;if(se){const je=cn[se];Ee=je.vertexShader,V=je.fragmentShader}else Ee=S.vertexShader,V=S.fragmentShader,l.update(S),z=l.getVertexShaderID(S),D=l.getFragmentShaderID(S);const P=n.getRenderTarget(),re=n.state.buffers.depth.getReversed(),xe=j.isInstancedMesh===!0,G=j.isBatchedMesh===!0,O=!!S.map,N=!!S.matcap,Z=!!J,A=!!S.aoMap,ee=!!S.lightMap,te=!!S.bumpMap,ce=!!S.normalMap,W=!!S.displacementMap,H=!!S.emissiveMap,le=!!S.metalnessMap,F=!!S.roughnessMap,R=S.anisotropy>0,ae=S.clearcoat>0,he=S.dispersion>0,ve=S.iridescence>0,ge=S.sheen>0,Fe=S.transmission>0,Le=R&&!!S.anisotropyMap,Ie=ae&&!!S.clearcoatMap,qe=ae&&!!S.clearcoatNormalMap,Ae=ae&&!!S.clearcoatRoughnessMap,K=ve&&!!S.iridescenceMap,_e=ve&&!!S.iridescenceThicknessMap,Se=ge&&!!S.sheenColorMap,Me=ge&&!!S.sheenRoughnessMap,Ne=!!S.specularMap,Te=!!S.specularColorMap,Ue=!!S.specularIntensityMap,$=Fe&&!!S.transmissionMap,we=Fe&&!!S.thicknessMap,ue=!!S.gradientMap,ye=!!S.alphaMap,Re=S.alphaTest>0,Ce=!!S.alphaHash,ke=!!S.extensions;let Ve=Zn;S.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ve=n.toneMapping);const tt={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:Ee,fragmentShader:V,defines:S.defines,customVertexShaderID:z,customFragmentShaderID:D,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:g,batching:G,batchingColor:G&&j._colorsTexture!==null,instancing:xe,instancingColor:xe&&j.instanceColor!==null,instancingMorph:xe&&j.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:P===null?n.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:nr,alphaToCoverage:!!S.alphaToCoverage,map:O,matcap:N,envMap:Z,envMapMode:Z&&J.mapping,envMapCubeUVHeight:I,aoMap:A,lightMap:ee,bumpMap:te,normalMap:ce,displacementMap:p&&W,emissiveMap:H,normalMapObjectSpace:ce&&S.normalMapType===Cf,normalMapTangentSpace:ce&&S.normalMapType===Af,metalnessMap:le,roughnessMap:F,anisotropy:R,anisotropyMap:Le,clearcoat:ae,clearcoatMap:Ie,clearcoatNormalMap:qe,clearcoatRoughnessMap:Ae,dispersion:he,iridescence:ve,iridescenceMap:K,iridescenceThicknessMap:_e,sheen:ge,sheenColorMap:Se,sheenRoughnessMap:Me,specularMap:Ne,specularColorMap:Te,specularIntensityMap:Ue,transmission:Fe,transmissionMap:$,thicknessMap:we,gradientMap:ue,opaque:S.transparent===!1&&S.blending===qi&&S.alphaToCoverage===!1,alphaMap:ye,alphaTest:Re,alphaHash:Ce,combine:S.combine,mapUv:O&&v(S.map.channel),aoMapUv:A&&v(S.aoMap.channel),lightMapUv:ee&&v(S.lightMap.channel),bumpMapUv:te&&v(S.bumpMap.channel),normalMapUv:ce&&v(S.normalMap.channel),displacementMapUv:W&&v(S.displacementMap.channel),emissiveMapUv:H&&v(S.emissiveMap.channel),metalnessMapUv:le&&v(S.metalnessMap.channel),roughnessMapUv:F&&v(S.roughnessMap.channel),anisotropyMapUv:Le&&v(S.anisotropyMap.channel),clearcoatMapUv:Ie&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:qe&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ae&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Me&&v(S.sheenRoughnessMap.channel),specularMapUv:Ne&&v(S.specularMap.channel),specularColorMapUv:Te&&v(S.specularColorMap.channel),specularIntensityMapUv:Ue&&v(S.specularIntensityMap.channel),transmissionMapUv:$&&v(S.transmissionMap.channel),thicknessMapUv:we&&v(S.thicknessMap.channel),alphaMapUv:ye&&v(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(ce||R),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:j.isPoints===!0&&!!Y.attributes.uv&&(O||ye),fog:!!X,useFog:S.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:re,skinning:j.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:pe,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:n.shadowMap.enabled&&k.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ve,decodeVideoTexture:O&&S.map.isVideoTexture===!0&&et.getTransfer(S.map.colorSpace)===ot,decodeVideoTextureEmissive:H&&S.emissiveMap.isVideoTexture===!0&&et.getTransfer(S.emissiveMap.colorSpace)===ot,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===bn,flipSided:S.side===Dt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ke&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&S.extensions.multiDraw===!0||G)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tt.vertexUv1s=c.has(1),tt.vertexUv2s=c.has(2),tt.vertexUv3s=c.has(3),c.clear(),tt}function f(S){const w=[];if(S.shaderID?w.push(S.shaderID):(w.push(S.customVertexShaderID),w.push(S.customFragmentShaderID)),S.defines!==void 0)for(const k in S.defines)w.push(k),w.push(S.defines[k]);return S.isRawShaderMaterial===!1&&(M(w,S),_(w,S),w.push(n.outputColorSpace)),w.push(S.customProgramCacheKey),w.join()}function M(S,w){S.push(w.precision),S.push(w.outputColorSpace),S.push(w.envMapMode),S.push(w.envMapCubeUVHeight),S.push(w.mapUv),S.push(w.alphaMapUv),S.push(w.lightMapUv),S.push(w.aoMapUv),S.push(w.bumpMapUv),S.push(w.normalMapUv),S.push(w.displacementMapUv),S.push(w.emissiveMapUv),S.push(w.metalnessMapUv),S.push(w.roughnessMapUv),S.push(w.anisotropyMapUv),S.push(w.clearcoatMapUv),S.push(w.clearcoatNormalMapUv),S.push(w.clearcoatRoughnessMapUv),S.push(w.iridescenceMapUv),S.push(w.iridescenceThicknessMapUv),S.push(w.sheenColorMapUv),S.push(w.sheenRoughnessMapUv),S.push(w.specularMapUv),S.push(w.specularColorMapUv),S.push(w.specularIntensityMapUv),S.push(w.transmissionMapUv),S.push(w.thicknessMapUv),S.push(w.combine),S.push(w.fogExp2),S.push(w.sizeAttenuation),S.push(w.morphTargetsCount),S.push(w.morphAttributeCount),S.push(w.numDirLights),S.push(w.numPointLights),S.push(w.numSpotLights),S.push(w.numSpotLightMaps),S.push(w.numHemiLights),S.push(w.numRectAreaLights),S.push(w.numDirLightShadows),S.push(w.numPointLightShadows),S.push(w.numSpotLightShadows),S.push(w.numSpotLightShadowsWithMaps),S.push(w.numLightProbes),S.push(w.shadowMapType),S.push(w.toneMapping),S.push(w.numClippingPlanes),S.push(w.numClipIntersection),S.push(w.depthPacking)}function _(S,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),S.push(o.mask)}function y(S){const w=x[S.type];let k;if(w){const B=cn[w];k=i1.clone(B.uniforms)}else k=S.uniforms;return k}function L(S,w){let k;for(let B=0,j=u.length;B<j;B++){const X=u[B];if(X.cacheKey===w){k=X,++k.usedTimes;break}}return k===void 0&&(k=new g3(n,w,S,s),u.push(k)),k}function E(S){if(--S.usedTimes===0){const w=u.indexOf(S);u[w]=u[u.length-1],u.pop(),S.destroy()}}function C(S){l.remove(S)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:y,acquireProgram:L,releaseProgram:E,releaseShaderCache:C,programs:u,dispose:T}}function M3(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function S3(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Nc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ic(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,p,g,x,v,m){let f=n[e];return f===void 0?(f={id:h.id,object:h,geometry:p,material:g,groupOrder:x,renderOrder:h.renderOrder,z:v,group:m},n[e]=f):(f.id=h.id,f.object=h,f.geometry=p,f.material=g,f.groupOrder=x,f.renderOrder=h.renderOrder,f.z=v,f.group=m),e++,f}function o(h,p,g,x,v,m){const f=a(h,p,g,x,v,m);g.transmission>0?i.push(f):g.transparent===!0?r.push(f):t.push(f)}function l(h,p,g,x,v,m){const f=a(h,p,g,x,v,m);g.transmission>0?i.unshift(f):g.transparent===!0?r.unshift(f):t.unshift(f)}function c(h,p){t.length>1&&t.sort(h||S3),i.length>1&&i.sort(p||Nc),r.length>1&&r.sort(p||Nc)}function u(){for(let h=e,p=n.length;h<p;h++){const g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function b3(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Ic,n.set(i,[a])):r>=s.length?(a=new Ic,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function w3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new st};break;case"SpotLight":t={position:new ne,direction:new ne,color:new st,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new st,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new st,groundColor:new st};break;case"RectAreaLight":t={color:new st,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return n[e.id]=t,t}}}function E3(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new be,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let A3=0;function C3(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function T3(n){const e=new w3,t=E3(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new ne);const r=new ne,s=new ht,a=new ht;function o(c){let u=0,h=0,p=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let g=0,x=0,v=0,m=0,f=0,M=0,_=0,y=0,L=0,E=0,C=0;c.sort(C3);for(let S=0,w=c.length;S<w;S++){const k=c[S],B=k.color,j=k.intensity,X=k.distance,Y=k.shadow&&k.shadow.map?k.shadow.map.texture:null;if(k.isAmbientLight)u+=B.r*j,h+=B.g*j,p+=B.b*j;else if(k.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(k.sh.coefficients[q],j);C++}else if(k.isDirectionalLight){const q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){const J=k.shadow,I=t.get(k);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,i.directionalShadow[g]=I,i.directionalShadowMap[g]=Y,i.directionalShadowMatrix[g]=k.shadow.matrix,M++}i.directional[g]=q,g++}else if(k.isSpotLight){const q=e.get(k);q.position.setFromMatrixPosition(k.matrixWorld),q.color.copy(B).multiplyScalar(j),q.distance=X,q.coneCos=Math.cos(k.angle),q.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),q.decay=k.decay,i.spot[v]=q;const J=k.shadow;if(k.map&&(i.spotLightMap[L]=k.map,L++,J.updateMatrices(k),k.castShadow&&E++),i.spotLightMatrix[v]=J.matrix,k.castShadow){const I=t.get(k);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,i.spotShadow[v]=I,i.spotShadowMap[v]=Y,y++}v++}else if(k.isRectAreaLight){const q=e.get(k);q.color.copy(B).multiplyScalar(j),q.halfWidth.set(k.width*.5,0,0),q.halfHeight.set(0,k.height*.5,0),i.rectArea[m]=q,m++}else if(k.isPointLight){const q=e.get(k);if(q.color.copy(k.color).multiplyScalar(k.intensity),q.distance=k.distance,q.decay=k.decay,k.castShadow){const J=k.shadow,I=t.get(k);I.shadowIntensity=J.intensity,I.shadowBias=J.bias,I.shadowNormalBias=J.normalBias,I.shadowRadius=J.radius,I.shadowMapSize=J.mapSize,I.shadowCameraNear=J.camera.near,I.shadowCameraFar=J.camera.far,i.pointShadow[x]=I,i.pointShadowMap[x]=Y,i.pointShadowMatrix[x]=k.shadow.matrix,_++}i.point[x]=q,x++}else if(k.isHemisphereLight){const q=e.get(k);q.skyColor.copy(k.color).multiplyScalar(j),q.groundColor.copy(k.groundColor).multiplyScalar(j),i.hemi[f]=q,f++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=De.LTC_FLOAT_1,i.rectAreaLTC2=De.LTC_FLOAT_2):(i.rectAreaLTC1=De.LTC_HALF_1,i.rectAreaLTC2=De.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=p;const T=i.hash;(T.directionalLength!==g||T.pointLength!==x||T.spotLength!==v||T.rectAreaLength!==m||T.hemiLength!==f||T.numDirectionalShadows!==M||T.numPointShadows!==_||T.numSpotShadows!==y||T.numSpotMaps!==L||T.numLightProbes!==C)&&(i.directional.length=g,i.spot.length=v,i.rectArea.length=m,i.point.length=x,i.hemi.length=f,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+L-E,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=C,T.directionalLength=g,T.pointLength=x,T.spotLength=v,T.rectAreaLength=m,T.hemiLength=f,T.numDirectionalShadows=M,T.numPointShadows=_,T.numSpotShadows=y,T.numSpotMaps=L,T.numLightProbes=C,i.version=A3++)}function l(c,u){let h=0,p=0,g=0,x=0,v=0;const m=u.matrixWorldInverse;for(let f=0,M=c.length;f<M;f++){const _=c[f];if(_.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(_.isSpotLight){const y=i.spot[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),g++}else if(_.isRectAreaLight){const y=i.rectArea[x];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(_.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){const y=i.point[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),p++}else if(_.isHemisphereLight){const y=i.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function Fc(n){const e=new T3(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function R3(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Fc(n),e.set(r,[o])):s>=a.length?(o=new Fc(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class L3 extends Xs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class P3 extends Xs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const N3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,I3=`uniform sampler2D shadow_pass;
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
}`;function F3(n,e,t){let i=new ru;const r=new be,s=new be,a=new dt,o=new L3({depthPacking:Ef}),l=new P3,c={},u=t.maxTextureSize,h={[Tn]:Dt,[Dt]:Tn,[bn]:bn},p=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new be},radius:{value:4}},vertexShader:N3,fragmentShader:I3}),g=p.clone();g.defines.HORIZONTAL_PASS=1;const x=new Gt;x.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Tt(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=I0;let f=this.type;this.render=function(E,C,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const S=n.getRenderTarget(),w=n.getActiveCubeFace(),k=n.getActiveMipmapLevel(),B=n.state;B.setBlending(Wn),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const j=f!==Mn&&this.type===Mn,X=f===Mn&&this.type!==Mn;for(let Y=0,q=E.length;Y<q;Y++){const J=E[Y],I=J.shadow;if(I===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;r.copy(I.mapSize);const se=I.getFrameExtents();if(r.multiply(se),s.copy(I.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/se.x),r.x=s.x*se.x,I.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/se.y),r.y=s.y*se.y,I.mapSize.y=s.y)),I.map===null||j===!0||X===!0){const Q=this.type!==Mn?{minFilter:en,magFilter:en}:{};I.map!==null&&I.map.dispose(),I.map=new qn(r.x,r.y,Q),I.map.texture.name=J.name+".shadowMap",I.camera.updateProjectionMatrix()}n.setRenderTarget(I.map),n.clear();const me=I.getViewportCount();for(let Q=0;Q<me;Q++){const pe=I.getViewport(Q);a.set(s.x*pe.x,s.y*pe.y,s.x*pe.z,s.y*pe.w),B.viewport(a),I.updateMatrices(J,Q),i=I.getFrustum(),y(C,T,I.camera,J,this.type)}I.isPointLightShadow!==!0&&this.type===Mn&&M(I,T),I.needsUpdate=!1}f=this.type,m.needsUpdate=!1,n.setRenderTarget(S,w,k)};function M(E,C){const T=e.update(v);p.defines.VSM_SAMPLES!==E.blurSamples&&(p.defines.VSM_SAMPLES=E.blurSamples,g.defines.VSM_SAMPLES=E.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new qn(r.x,r.y)),p.uniforms.shadow_pass.value=E.map.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(C,null,T,p,v,null),g.uniforms.shadow_pass.value=E.mapPass.texture,g.uniforms.resolution.value=E.mapSize,g.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(C,null,T,g,v,null)}function _(E,C,T,S){let w=null;const k=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(k!==void 0)w=k;else if(w=T.isPointLight===!0?l:o,n.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const B=w.uuid,j=C.uuid;let X=c[B];X===void 0&&(X={},c[B]=X);let Y=X[j];Y===void 0&&(Y=w.clone(),X[j]=Y,C.addEventListener("dispose",L)),w=Y}if(w.visible=C.visible,w.wireframe=C.wireframe,S===Mn?w.side=C.shadowSide!==null?C.shadowSide:C.side:w.side=C.shadowSide!==null?C.shadowSide:h[C.side],w.alphaMap=C.alphaMap,w.alphaTest=C.alphaTest,w.map=C.map,w.clipShadows=C.clipShadows,w.clippingPlanes=C.clippingPlanes,w.clipIntersection=C.clipIntersection,w.displacementMap=C.displacementMap,w.displacementScale=C.displacementScale,w.displacementBias=C.displacementBias,w.wireframeLinewidth=C.wireframeLinewidth,w.linewidth=C.linewidth,T.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const B=n.properties.get(w);B.light=T}return w}function y(E,C,T,S,w){if(E.visible===!1)return;if(E.layers.test(C.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Mn)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);const j=e.update(E),X=E.material;if(Array.isArray(X)){const Y=j.groups;for(let q=0,J=Y.length;q<J;q++){const I=Y[q],se=X[I.materialIndex];if(se&&se.visible){const me=_(E,se,S,w);E.onBeforeShadow(n,E,C,T,j,me,I),n.renderBufferDirect(T,null,j,me,E,I),E.onAfterShadow(n,E,C,T,j,me,I)}}}else if(X.visible){const Y=_(E,X,S,w);E.onBeforeShadow(n,E,C,T,j,Y,null),n.renderBufferDirect(T,null,j,Y,E,null),E.onAfterShadow(n,E,C,T,j,Y,null)}}const B=E.children;for(let j=0,X=B.length;j<X;j++)y(B[j],C,T,S,w)}function L(E){E.target.removeEventListener("dispose",L);for(const T in c){const S=c[T],w=E.target.uuid;w in S&&(S[w].dispose(),delete S[w])}}}const D3={[so]:ao,[oo]:uo,[lo]:ho,[$i]:co,[ao]:so,[uo]:oo,[ho]:lo,[co]:$i};function U3(n,e){function t(){let $=!1;const we=new dt;let ue=null;const ye=new dt(0,0,0,0);return{setMask:function(Re){ue!==Re&&!$&&(n.colorMask(Re,Re,Re,Re),ue=Re)},setLocked:function(Re){$=Re},setClear:function(Re,Ce,ke,Ve,tt){tt===!0&&(Re*=Ve,Ce*=Ve,ke*=Ve),we.set(Re,Ce,ke,Ve),ye.equals(we)===!1&&(n.clearColor(Re,Ce,ke,Ve),ye.copy(we))},reset:function(){$=!1,ue=null,ye.set(-1,0,0,0)}}}function i(){let $=!1,we=!1,ue=null,ye=null,Re=null;return{setReversed:function(Ce){if(we!==Ce){const ke=e.get("EXT_clip_control");we?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT);const Ve=Re;Re=null,this.setClear(Ve)}we=Ce},getReversed:function(){return we},setTest:function(Ce){Ce?P(n.DEPTH_TEST):re(n.DEPTH_TEST)},setMask:function(Ce){ue!==Ce&&!$&&(n.depthMask(Ce),ue=Ce)},setFunc:function(Ce){if(we&&(Ce=D3[Ce]),ye!==Ce){switch(Ce){case so:n.depthFunc(n.NEVER);break;case ao:n.depthFunc(n.ALWAYS);break;case oo:n.depthFunc(n.LESS);break;case $i:n.depthFunc(n.LEQUAL);break;case lo:n.depthFunc(n.EQUAL);break;case co:n.depthFunc(n.GEQUAL);break;case uo:n.depthFunc(n.GREATER);break;case ho:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ye=Ce}},setLocked:function(Ce){$=Ce},setClear:function(Ce){Re!==Ce&&(we&&(Ce=1-Ce),n.clearDepth(Ce),Re=Ce)},reset:function(){$=!1,ue=null,ye=null,Re=null,we=!1}}}function r(){let $=!1,we=null,ue=null,ye=null,Re=null,Ce=null,ke=null,Ve=null,tt=null;return{setTest:function(je){$||(je?P(n.STENCIL_TEST):re(n.STENCIL_TEST))},setMask:function(je){we!==je&&!$&&(n.stencilMask(je),we=je)},setFunc:function(je,lt,Rt){(ue!==je||ye!==lt||Re!==Rt)&&(n.stencilFunc(je,lt,Rt),ue=je,ye=lt,Re=Rt)},setOp:function(je,lt,Rt){(Ce!==je||ke!==lt||Ve!==Rt)&&(n.stencilOp(je,lt,Rt),Ce=je,ke=lt,Ve=Rt)},setLocked:function(je){$=je},setClear:function(je){tt!==je&&(n.clearStencil(je),tt=je)},reset:function(){$=!1,we=null,ue=null,ye=null,Re=null,Ce=null,ke=null,Ve=null,tt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},h={},p=new WeakMap,g=[],x=null,v=!1,m=null,f=null,M=null,_=null,y=null,L=null,E=null,C=new st(0,0,0),T=0,S=!1,w=null,k=null,B=null,j=null,X=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,J=0;const I=n.getParameter(n.VERSION);I.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(I)[1]),q=J>=1):I.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),q=J>=2);let se=null,me={};const Q=n.getParameter(n.SCISSOR_BOX),pe=n.getParameter(n.VIEWPORT),Ee=new dt().fromArray(Q),V=new dt().fromArray(pe);function z($,we,ue,ye){const Re=new Uint8Array(4),Ce=n.createTexture();n.bindTexture($,Ce),n.texParameteri($,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri($,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ke=0;ke<ue;ke++)$===n.TEXTURE_3D||$===n.TEXTURE_2D_ARRAY?n.texImage3D(we,0,n.RGBA,1,1,ye,0,n.RGBA,n.UNSIGNED_BYTE,Re):n.texImage2D(we+ke,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Re);return Ce}const D={};D[n.TEXTURE_2D]=z(n.TEXTURE_2D,n.TEXTURE_2D,1),D[n.TEXTURE_CUBE_MAP]=z(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),D[n.TEXTURE_2D_ARRAY]=z(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),D[n.TEXTURE_3D]=z(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),P(n.DEPTH_TEST),a.setFunc($i),te(!1),ce(Bl),P(n.CULL_FACE),A(Wn);function P($){u[$]!==!0&&(n.enable($),u[$]=!0)}function re($){u[$]!==!1&&(n.disable($),u[$]=!1)}function xe($,we){return h[$]!==we?(n.bindFramebuffer($,we),h[$]=we,$===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=we),$===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=we),!0):!1}function G($,we){let ue=g,ye=!1;if($){ue=p.get(we),ue===void 0&&(ue=[],p.set(we,ue));const Re=$.textures;if(ue.length!==Re.length||ue[0]!==n.COLOR_ATTACHMENT0){for(let Ce=0,ke=Re.length;Ce<ke;Ce++)ue[Ce]=n.COLOR_ATTACHMENT0+Ce;ue.length=Re.length,ye=!0}}else ue[0]!==n.BACK&&(ue[0]=n.BACK,ye=!0);ye&&n.drawBuffers(ue)}function O($){return x!==$?(n.useProgram($),x=$,!0):!1}const N={[ci]:n.FUNC_ADD,[$h]:n.FUNC_SUBTRACT,[Kh]:n.FUNC_REVERSE_SUBTRACT};N[Jh]=n.MIN,N[Qh]=n.MAX;const Z={[ef]:n.ZERO,[tf]:n.ONE,[nf]:n.SRC_COLOR,[io]:n.SRC_ALPHA,[cf]:n.SRC_ALPHA_SATURATE,[of]:n.DST_COLOR,[sf]:n.DST_ALPHA,[rf]:n.ONE_MINUS_SRC_COLOR,[ro]:n.ONE_MINUS_SRC_ALPHA,[lf]:n.ONE_MINUS_DST_COLOR,[af]:n.ONE_MINUS_DST_ALPHA,[uf]:n.CONSTANT_COLOR,[df]:n.ONE_MINUS_CONSTANT_COLOR,[hf]:n.CONSTANT_ALPHA,[ff]:n.ONE_MINUS_CONSTANT_ALPHA};function A($,we,ue,ye,Re,Ce,ke,Ve,tt,je){if($===Wn){v===!0&&(re(n.BLEND),v=!1);return}if(v===!1&&(P(n.BLEND),v=!0),$!==Yh){if($!==m||je!==S){if((f!==ci||y!==ci)&&(n.blendEquation(n.FUNC_ADD),f=ci,y=ci),je)switch($){case qi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case no:n.blendFunc(n.ONE,n.ONE);break;case Hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}else switch($){case qi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case no:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case zl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",$);break}M=null,_=null,L=null,E=null,C.set(0,0,0),T=0,m=$,S=je}return}Re=Re||we,Ce=Ce||ue,ke=ke||ye,(we!==f||Re!==y)&&(n.blendEquationSeparate(N[we],N[Re]),f=we,y=Re),(ue!==M||ye!==_||Ce!==L||ke!==E)&&(n.blendFuncSeparate(Z[ue],Z[ye],Z[Ce],Z[ke]),M=ue,_=ye,L=Ce,E=ke),(Ve.equals(C)===!1||tt!==T)&&(n.blendColor(Ve.r,Ve.g,Ve.b,tt),C.copy(Ve),T=tt),m=$,S=!1}function ee($,we){$.side===bn?re(n.CULL_FACE):P(n.CULL_FACE);let ue=$.side===Dt;we&&(ue=!ue),te(ue),$.blending===qi&&$.transparent===!1?A(Wn):A($.blending,$.blendEquation,$.blendSrc,$.blendDst,$.blendEquationAlpha,$.blendSrcAlpha,$.blendDstAlpha,$.blendColor,$.blendAlpha,$.premultipliedAlpha),a.setFunc($.depthFunc),a.setTest($.depthTest),a.setMask($.depthWrite),s.setMask($.colorWrite);const ye=$.stencilWrite;o.setTest(ye),ye&&(o.setMask($.stencilWriteMask),o.setFunc($.stencilFunc,$.stencilRef,$.stencilFuncMask),o.setOp($.stencilFail,$.stencilZFail,$.stencilZPass)),H($.polygonOffset,$.polygonOffsetFactor,$.polygonOffsetUnits),$.alphaToCoverage===!0?P(n.SAMPLE_ALPHA_TO_COVERAGE):re(n.SAMPLE_ALPHA_TO_COVERAGE)}function te($){w!==$&&($?n.frontFace(n.CW):n.frontFace(n.CCW),w=$)}function ce($){$!==Zh?(P(n.CULL_FACE),$!==k&&($===Bl?n.cullFace(n.BACK):$===qh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):re(n.CULL_FACE),k=$}function W($){$!==B&&(q&&n.lineWidth($),B=$)}function H($,we,ue){$?(P(n.POLYGON_OFFSET_FILL),(j!==we||X!==ue)&&(n.polygonOffset(we,ue),j=we,X=ue)):re(n.POLYGON_OFFSET_FILL)}function le($){$?P(n.SCISSOR_TEST):re(n.SCISSOR_TEST)}function F($){$===void 0&&($=n.TEXTURE0+Y-1),se!==$&&(n.activeTexture($),se=$)}function R($,we,ue){ue===void 0&&(se===null?ue=n.TEXTURE0+Y-1:ue=se);let ye=me[ue];ye===void 0&&(ye={type:void 0,texture:void 0},me[ue]=ye),(ye.type!==$||ye.texture!==we)&&(se!==ue&&(n.activeTexture(ue),se=ue),n.bindTexture($,we||D[$]),ye.type=$,ye.texture=we)}function ae(){const $=me[se];$!==void 0&&$.type!==void 0&&(n.bindTexture($.type,null),$.type=void 0,$.texture=void 0)}function he(){try{n.compressedTexImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ve(){try{n.compressedTexImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function ge(){try{n.texSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Fe(){try{n.texSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Le(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ie(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function qe(){try{n.texStorage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Ae(){try{n.texStorage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function K(){try{n.texImage2D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function _e(){try{n.texImage3D.apply(n,arguments)}catch($){console.error("THREE.WebGLState:",$)}}function Se($){Ee.equals($)===!1&&(n.scissor($.x,$.y,$.z,$.w),Ee.copy($))}function Me($){V.equals($)===!1&&(n.viewport($.x,$.y,$.z,$.w),V.copy($))}function Ne($,we){let ue=c.get(we);ue===void 0&&(ue=new WeakMap,c.set(we,ue));let ye=ue.get($);ye===void 0&&(ye=n.getUniformBlockIndex(we,$.name),ue.set($,ye))}function Te($,we){const ye=c.get(we).get($);l.get(we)!==ye&&(n.uniformBlockBinding(we,ye,$.__bindingPointIndex),l.set(we,ye))}function Ue(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},se=null,me={},h={},p=new WeakMap,g=[],x=null,v=!1,m=null,f=null,M=null,_=null,y=null,L=null,E=null,C=new st(0,0,0),T=0,S=!1,w=null,k=null,B=null,j=null,X=null,Ee.set(0,0,n.canvas.width,n.canvas.height),V.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:P,disable:re,bindFramebuffer:xe,drawBuffers:G,useProgram:O,setBlending:A,setMaterial:ee,setFlipSided:te,setCullFace:ce,setLineWidth:W,setPolygonOffset:H,setScissorTest:le,activeTexture:F,bindTexture:R,unbindTexture:ae,compressedTexImage2D:he,compressedTexImage3D:ve,texImage2D:K,texImage3D:_e,updateUBOMapping:Ne,uniformBlockBinding:Te,texStorage2D:qe,texStorage3D:Ae,texSubImage2D:ge,texSubImage3D:Fe,compressedTexSubImage2D:Le,compressedTexSubImage3D:Ie,scissor:Se,viewport:Me,reset:Ue}}function Dc(n,e,t,i){const r=k3(i);switch(t){case B0:return n*e;case z0:return n*e;case V0:return n*e*2;case G0:return n*e/r.components*r.byteLength;case cl:return n*e/r.components*r.byteLength;case j0:return n*e*2/r.components*r.byteLength;case ul:return n*e*2/r.components*r.byteLength;case H0:return n*e*3/r.components*r.byteLength;case Qt:return n*e*4/r.components*r.byteLength;case dl:return n*e*4/r.components*r.byteLength;case As:case Cs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ts:case Rs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case vo:case yo:return Math.max(n,16)*Math.max(e,8)/4;case xo:case _o:return Math.max(n,8)*Math.max(e,8)/2;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case bo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case wo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Eo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ao:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Co:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ro:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Lo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Po:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case No:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Io:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Fo:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Do:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Uo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ko:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Ls:case Oo:case Bo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case W0:case Ho:return Math.ceil(n/4)*Math.ceil(e/4)*8;case zo:case Vo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function k3(n){switch(n){case Rn:case U0:return{byteLength:1,components:1};case Ir:case k0:case Br:return{byteLength:2,components:1};case ol:case ll:return{byteLength:2,components:4};case yi:case al:case wn:return{byteLength:4,components:1};case O0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function O3(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new be,u=new WeakMap;let h;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(F,R){return g?new OffscreenCanvas(F,R):Hs("canvas")}function v(F,R,ae){let he=1;const ve=le(F);if((ve.width>ae||ve.height>ae)&&(he=ae/Math.max(ve.width,ve.height)),he<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const ge=Math.floor(he*ve.width),Fe=Math.floor(he*ve.height);h===void 0&&(h=x(ge,Fe));const Le=R?x(ge,Fe):h;return Le.width=ge,Le.height=Fe,Le.getContext("2d").drawImage(F,0,0,ge,Fe),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ge+"x"+Fe+")."),Le}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),F;return F}function m(F){return F.generateMipmaps}function f(F){n.generateMipmap(F)}function M(F){return F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?n.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(F,R,ae,he,ve=!1){if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let ge=R;if(R===n.RED&&(ae===n.FLOAT&&(ge=n.R32F),ae===n.HALF_FLOAT&&(ge=n.R16F),ae===n.UNSIGNED_BYTE&&(ge=n.R8)),R===n.RED_INTEGER&&(ae===n.UNSIGNED_BYTE&&(ge=n.R8UI),ae===n.UNSIGNED_SHORT&&(ge=n.R16UI),ae===n.UNSIGNED_INT&&(ge=n.R32UI),ae===n.BYTE&&(ge=n.R8I),ae===n.SHORT&&(ge=n.R16I),ae===n.INT&&(ge=n.R32I)),R===n.RG&&(ae===n.FLOAT&&(ge=n.RG32F),ae===n.HALF_FLOAT&&(ge=n.RG16F),ae===n.UNSIGNED_BYTE&&(ge=n.RG8)),R===n.RG_INTEGER&&(ae===n.UNSIGNED_BYTE&&(ge=n.RG8UI),ae===n.UNSIGNED_SHORT&&(ge=n.RG16UI),ae===n.UNSIGNED_INT&&(ge=n.RG32UI),ae===n.BYTE&&(ge=n.RG8I),ae===n.SHORT&&(ge=n.RG16I),ae===n.INT&&(ge=n.RG32I)),R===n.RGB_INTEGER&&(ae===n.UNSIGNED_BYTE&&(ge=n.RGB8UI),ae===n.UNSIGNED_SHORT&&(ge=n.RGB16UI),ae===n.UNSIGNED_INT&&(ge=n.RGB32UI),ae===n.BYTE&&(ge=n.RGB8I),ae===n.SHORT&&(ge=n.RGB16I),ae===n.INT&&(ge=n.RGB32I)),R===n.RGBA_INTEGER&&(ae===n.UNSIGNED_BYTE&&(ge=n.RGBA8UI),ae===n.UNSIGNED_SHORT&&(ge=n.RGBA16UI),ae===n.UNSIGNED_INT&&(ge=n.RGBA32UI),ae===n.BYTE&&(ge=n.RGBA8I),ae===n.SHORT&&(ge=n.RGBA16I),ae===n.INT&&(ge=n.RGBA32I)),R===n.RGB&&ae===n.UNSIGNED_INT_5_9_9_9_REV&&(ge=n.RGB9_E5),R===n.RGBA){const Fe=ve?qs:et.getTransfer(he);ae===n.FLOAT&&(ge=n.RGBA32F),ae===n.HALF_FLOAT&&(ge=n.RGBA16F),ae===n.UNSIGNED_BYTE&&(ge=Fe===ot?n.SRGB8_ALPHA8:n.RGBA8),ae===n.UNSIGNED_SHORT_4_4_4_4&&(ge=n.RGBA4),ae===n.UNSIGNED_SHORT_5_5_5_1&&(ge=n.RGB5_A1)}return(ge===n.R16F||ge===n.R32F||ge===n.RG16F||ge===n.RG32F||ge===n.RGBA16F||ge===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function y(F,R){let ae;return F?R===null||R===yi||R===Qi?ae=n.DEPTH24_STENCIL8:R===wn?ae=n.DEPTH32F_STENCIL8:R===Ir&&(ae=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===yi||R===Qi?ae=n.DEPTH_COMPONENT24:R===wn?ae=n.DEPTH_COMPONENT32F:R===Ir&&(ae=n.DEPTH_COMPONENT16),ae}function L(F,R){return m(F)===!0||F.isFramebufferTexture&&F.minFilter!==en&&F.minFilter!==dn?Math.log2(Math.max(R.width,R.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?R.mipmaps.length:1}function E(F){const R=F.target;R.removeEventListener("dispose",E),T(R),R.isVideoTexture&&u.delete(R)}function C(F){const R=F.target;R.removeEventListener("dispose",C),w(R)}function T(F){const R=i.get(F);if(R.__webglInit===void 0)return;const ae=F.source,he=p.get(ae);if(he){const ve=he[R.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&S(F),Object.keys(he).length===0&&p.delete(ae)}i.remove(F)}function S(F){const R=i.get(F);n.deleteTexture(R.__webglTexture);const ae=F.source,he=p.get(ae);delete he[R.__cacheKey],a.memory.textures--}function w(F){const R=i.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),i.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let he=0;he<6;he++){if(Array.isArray(R.__webglFramebuffer[he]))for(let ve=0;ve<R.__webglFramebuffer[he].length;ve++)n.deleteFramebuffer(R.__webglFramebuffer[he][ve]);else n.deleteFramebuffer(R.__webglFramebuffer[he]);R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer[he])}else{if(Array.isArray(R.__webglFramebuffer))for(let he=0;he<R.__webglFramebuffer.length;he++)n.deleteFramebuffer(R.__webglFramebuffer[he]);else n.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&n.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&n.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let he=0;he<R.__webglColorRenderbuffer.length;he++)R.__webglColorRenderbuffer[he]&&n.deleteRenderbuffer(R.__webglColorRenderbuffer[he]);R.__webglDepthRenderbuffer&&n.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const ae=F.textures;for(let he=0,ve=ae.length;he<ve;he++){const ge=i.get(ae[he]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(ae[he])}i.remove(F)}let k=0;function B(){k=0}function j(){const F=k;return F>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+r.maxTextures),k+=1,F}function X(F){const R=[];return R.push(F.wrapS),R.push(F.wrapT),R.push(F.wrapR||0),R.push(F.magFilter),R.push(F.minFilter),R.push(F.anisotropy),R.push(F.internalFormat),R.push(F.format),R.push(F.type),R.push(F.generateMipmaps),R.push(F.premultiplyAlpha),R.push(F.flipY),R.push(F.unpackAlignment),R.push(F.colorSpace),R.join()}function Y(F,R){const ae=i.get(F);if(F.isVideoTexture&&W(F),F.isRenderTargetTexture===!1&&F.version>0&&ae.__version!==F.version){const he=F.image;if(he===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(he.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(ae,F,R);return}}t.bindTexture(n.TEXTURE_2D,ae.__webglTexture,n.TEXTURE0+R)}function q(F,R){const ae=i.get(F);if(F.version>0&&ae.__version!==F.version){V(ae,F,R);return}t.bindTexture(n.TEXTURE_2D_ARRAY,ae.__webglTexture,n.TEXTURE0+R)}function J(F,R){const ae=i.get(F);if(F.version>0&&ae.__version!==F.version){V(ae,F,R);return}t.bindTexture(n.TEXTURE_3D,ae.__webglTexture,n.TEXTURE0+R)}function I(F,R){const ae=i.get(F);if(F.version>0&&ae.__version!==F.version){z(ae,F,R);return}t.bindTexture(n.TEXTURE_CUBE_MAP,ae.__webglTexture,n.TEXTURE0+R)}const se={[mo]:n.REPEAT,[di]:n.CLAMP_TO_EDGE,[go]:n.MIRRORED_REPEAT},me={[en]:n.NEAREST,[bf]:n.NEAREST_MIPMAP_NEAREST,[$r]:n.NEAREST_MIPMAP_LINEAR,[dn]:n.LINEAR,[ca]:n.LINEAR_MIPMAP_NEAREST,[hi]:n.LINEAR_MIPMAP_LINEAR},Q={[Tf]:n.NEVER,[Ff]:n.ALWAYS,[Rf]:n.LESS,[Z0]:n.LEQUAL,[Lf]:n.EQUAL,[If]:n.GEQUAL,[Pf]:n.GREATER,[Nf]:n.NOTEQUAL};function pe(F,R){if(R.type===wn&&e.has("OES_texture_float_linear")===!1&&(R.magFilter===dn||R.magFilter===ca||R.magFilter===$r||R.magFilter===hi||R.minFilter===dn||R.minFilter===ca||R.minFilter===$r||R.minFilter===hi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(F,n.TEXTURE_WRAP_S,se[R.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,se[R.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,se[R.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,me[R.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,me[R.minFilter]),R.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,Q[R.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===en||R.minFilter!==$r&&R.minFilter!==hi||R.type===wn&&e.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||i.get(R).__currentAnisotropy){const ae=e.get("EXT_texture_filter_anisotropic");n.texParameterf(F,ae.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,r.getMaxAnisotropy())),i.get(R).__currentAnisotropy=R.anisotropy}}}function Ee(F,R){let ae=!1;F.__webglInit===void 0&&(F.__webglInit=!0,R.addEventListener("dispose",E));const he=R.source;let ve=p.get(he);ve===void 0&&(ve={},p.set(he,ve));const ge=X(R);if(ge!==F.__cacheKey){ve[ge]===void 0&&(ve[ge]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,ae=!0),ve[ge].usedTimes++;const Fe=ve[F.__cacheKey];Fe!==void 0&&(ve[F.__cacheKey].usedTimes--,Fe.usedTimes===0&&S(R)),F.__cacheKey=ge,F.__webglTexture=ve[ge].texture}return ae}function V(F,R,ae){let he=n.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(he=n.TEXTURE_2D_ARRAY),R.isData3DTexture&&(he=n.TEXTURE_3D);const ve=Ee(F,R),ge=R.source;t.bindTexture(he,F.__webglTexture,n.TEXTURE0+ae);const Fe=i.get(ge);if(ge.version!==Fe.__version||ve===!0){t.activeTexture(n.TEXTURE0+ae);const Le=et.getPrimaries(et.workingColorSpace),Ie=R.colorSpace===Gn?null:et.getPrimaries(R.colorSpace),qe=R.colorSpace===Gn||Le===Ie?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let Ae=v(R.image,!1,r.maxTextureSize);Ae=H(R,Ae);const K=s.convert(R.format,R.colorSpace),_e=s.convert(R.type);let Se=_(R.internalFormat,K,_e,R.colorSpace,R.isVideoTexture);pe(he,R);let Me;const Ne=R.mipmaps,Te=R.isVideoTexture!==!0,Ue=Fe.__version===void 0||ve===!0,$=ge.dataReady,we=L(R,Ae);if(R.isDepthTexture)Se=y(R.format===er,R.type),Ue&&(Te?t.texStorage2D(n.TEXTURE_2D,1,Se,Ae.width,Ae.height):t.texImage2D(n.TEXTURE_2D,0,Se,Ae.width,Ae.height,0,K,_e,null));else if(R.isDataTexture)if(Ne.length>0){Te&&Ue&&t.texStorage2D(n.TEXTURE_2D,we,Se,Ne[0].width,Ne[0].height);for(let ue=0,ye=Ne.length;ue<ye;ue++)Me=Ne[ue],Te?$&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,K,_e,Me.data):t.texImage2D(n.TEXTURE_2D,ue,Se,Me.width,Me.height,0,K,_e,Me.data);R.generateMipmaps=!1}else Te?(Ue&&t.texStorage2D(n.TEXTURE_2D,we,Se,Ae.width,Ae.height),$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ae.width,Ae.height,K,_e,Ae.data)):t.texImage2D(n.TEXTURE_2D,0,Se,Ae.width,Ae.height,0,K,_e,Ae.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Te&&Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Se,Ne[0].width,Ne[0].height,Ae.depth);for(let ue=0,ye=Ne.length;ue<ye;ue++)if(Me=Ne[ue],R.format!==Qt)if(K!==null)if(Te){if($)if(R.layerUpdates.size>0){const Re=Dc(Me.width,Me.height,R.format,R.type);for(const Ce of R.layerUpdates){const ke=Me.data.subarray(Ce*Re/Me.data.BYTES_PER_ELEMENT,(Ce+1)*Re/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,Ce,Me.width,Me.height,1,K,ke)}R.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,Ae.depth,K,Me.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ue,Se,Me.width,Me.height,Ae.depth,0,Me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Te?$&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ue,0,0,0,Me.width,Me.height,Ae.depth,K,_e,Me.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ue,Se,Me.width,Me.height,Ae.depth,0,K,_e,Me.data)}else{Te&&Ue&&t.texStorage2D(n.TEXTURE_2D,we,Se,Ne[0].width,Ne[0].height);for(let ue=0,ye=Ne.length;ue<ye;ue++)Me=Ne[ue],R.format!==Qt?K!==null?Te?$&&t.compressedTexSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,K,Me.data):t.compressedTexImage2D(n.TEXTURE_2D,ue,Se,Me.width,Me.height,0,Me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Te?$&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,Me.width,Me.height,K,_e,Me.data):t.texImage2D(n.TEXTURE_2D,ue,Se,Me.width,Me.height,0,K,_e,Me.data)}else if(R.isDataArrayTexture)if(Te){if(Ue&&t.texStorage3D(n.TEXTURE_2D_ARRAY,we,Se,Ae.width,Ae.height,Ae.depth),$)if(R.layerUpdates.size>0){const ue=Dc(Ae.width,Ae.height,R.format,R.type);for(const ye of R.layerUpdates){const Re=Ae.data.subarray(ye*ue/Ae.data.BYTES_PER_ELEMENT,(ye+1)*ue/Ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ye,Ae.width,Ae.height,1,K,_e,Re)}R.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Ae.width,Ae.height,Ae.depth,K,_e,Ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Se,Ae.width,Ae.height,Ae.depth,0,K,_e,Ae.data);else if(R.isData3DTexture)Te?(Ue&&t.texStorage3D(n.TEXTURE_3D,we,Se,Ae.width,Ae.height,Ae.depth),$&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Ae.width,Ae.height,Ae.depth,K,_e,Ae.data)):t.texImage3D(n.TEXTURE_3D,0,Se,Ae.width,Ae.height,Ae.depth,0,K,_e,Ae.data);else if(R.isFramebufferTexture){if(Ue)if(Te)t.texStorage2D(n.TEXTURE_2D,we,Se,Ae.width,Ae.height);else{let ue=Ae.width,ye=Ae.height;for(let Re=0;Re<we;Re++)t.texImage2D(n.TEXTURE_2D,Re,Se,ue,ye,0,K,_e,null),ue>>=1,ye>>=1}}else if(Ne.length>0){if(Te&&Ue){const ue=le(Ne[0]);t.texStorage2D(n.TEXTURE_2D,we,Se,ue.width,ue.height)}for(let ue=0,ye=Ne.length;ue<ye;ue++)Me=Ne[ue],Te?$&&t.texSubImage2D(n.TEXTURE_2D,ue,0,0,K,_e,Me):t.texImage2D(n.TEXTURE_2D,ue,Se,K,_e,Me);R.generateMipmaps=!1}else if(Te){if(Ue){const ue=le(Ae);t.texStorage2D(n.TEXTURE_2D,we,Se,ue.width,ue.height)}$&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,K,_e,Ae)}else t.texImage2D(n.TEXTURE_2D,0,Se,K,_e,Ae);m(R)&&f(he),Fe.__version=ge.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function z(F,R,ae){if(R.image.length!==6)return;const he=Ee(F,R),ve=R.source;t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+ae);const ge=i.get(ve);if(ve.version!==ge.__version||he===!0){t.activeTexture(n.TEXTURE0+ae);const Fe=et.getPrimaries(et.workingColorSpace),Le=R.colorSpace===Gn?null:et.getPrimaries(R.colorSpace),Ie=R.colorSpace===Gn||Fe===Le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,R.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,R.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const qe=R.isCompressedTexture||R.image[0].isCompressedTexture,Ae=R.image[0]&&R.image[0].isDataTexture,K=[];for(let ye=0;ye<6;ye++)!qe&&!Ae?K[ye]=v(R.image[ye],!0,r.maxCubemapSize):K[ye]=Ae?R.image[ye].image:R.image[ye],K[ye]=H(R,K[ye]);const _e=K[0],Se=s.convert(R.format,R.colorSpace),Me=s.convert(R.type),Ne=_(R.internalFormat,Se,Me,R.colorSpace),Te=R.isVideoTexture!==!0,Ue=ge.__version===void 0||he===!0,$=ve.dataReady;let we=L(R,_e);pe(n.TEXTURE_CUBE_MAP,R);let ue;if(qe){Te&&Ue&&t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Ne,_e.width,_e.height);for(let ye=0;ye<6;ye++){ue=K[ye].mipmaps;for(let Re=0;Re<ue.length;Re++){const Ce=ue[Re];R.format!==Qt?Se!==null?Te?$&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re,0,0,Ce.width,Ce.height,Se,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re,Ne,Ce.width,Ce.height,0,Ce.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re,0,0,Ce.width,Ce.height,Se,Me,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re,Ne,Ce.width,Ce.height,0,Se,Me,Ce.data)}}}else{if(ue=R.mipmaps,Te&&Ue){ue.length>0&&we++;const ye=le(K[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,we,Ne,ye.width,ye.height)}for(let ye=0;ye<6;ye++)if(Ae){Te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,K[ye].width,K[ye].height,Se,Me,K[ye].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ne,K[ye].width,K[ye].height,0,Se,Me,K[ye].data);for(let Re=0;Re<ue.length;Re++){const ke=ue[Re].image[ye].image;Te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re+1,0,0,ke.width,ke.height,Se,Me,ke.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re+1,Ne,ke.width,ke.height,0,Se,Me,ke.data)}}else{Te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,0,0,Se,Me,K[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0,Ne,Se,Me,K[ye]);for(let Re=0;Re<ue.length;Re++){const Ce=ue[Re];Te?$&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re+1,0,0,Se,Me,Ce.image[ye]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Re+1,Ne,Se,Me,Ce.image[ye])}}}m(R)&&f(n.TEXTURE_CUBE_MAP),ge.__version=ve.version,R.onUpdate&&R.onUpdate(R)}F.__version=R.version}function D(F,R,ae,he,ve,ge){const Fe=s.convert(ae.format,ae.colorSpace),Le=s.convert(ae.type),Ie=_(ae.internalFormat,Fe,Le,ae.colorSpace),qe=i.get(R),Ae=i.get(ae);if(Ae.__renderTarget=R,!qe.__hasExternalTextures){const K=Math.max(1,R.width>>ge),_e=Math.max(1,R.height>>ge);ve===n.TEXTURE_3D||ve===n.TEXTURE_2D_ARRAY?t.texImage3D(ve,ge,Ie,K,_e,R.depth,0,Fe,Le,null):t.texImage2D(ve,ge,Ie,K,_e,0,Fe,Le,null)}t.bindFramebuffer(n.FRAMEBUFFER,F),ce(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,ve,Ae.__webglTexture,0,te(R)):(ve===n.TEXTURE_2D||ve>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,he,ve,Ae.__webglTexture,ge),t.bindFramebuffer(n.FRAMEBUFFER,null)}function P(F,R,ae){if(n.bindRenderbuffer(n.RENDERBUFFER,F),R.depthBuffer){const he=R.depthTexture,ve=he&&he.isDepthTexture?he.type:null,ge=y(R.stencilBuffer,ve),Fe=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Le=te(R);ce(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Le,ge,R.width,R.height):ae?n.renderbufferStorageMultisample(n.RENDERBUFFER,Le,ge,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,ge,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Fe,n.RENDERBUFFER,F)}else{const he=R.textures;for(let ve=0;ve<he.length;ve++){const ge=he[ve],Fe=s.convert(ge.format,ge.colorSpace),Le=s.convert(ge.type),Ie=_(ge.internalFormat,Fe,Le,ge.colorSpace),qe=te(R);ae&&ce(R)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,Ie,R.width,R.height):ce(R)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe,Ie,R.width,R.height):n.renderbufferStorage(n.RENDERBUFFER,Ie,R.width,R.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function re(F,R){if(R&&R.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,F),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const he=i.get(R.depthTexture);he.__renderTarget=R,(!he.__webglTexture||R.depthTexture.image.width!==R.width||R.depthTexture.image.height!==R.height)&&(R.depthTexture.image.width=R.width,R.depthTexture.image.height=R.height,R.depthTexture.needsUpdate=!0),Y(R.depthTexture,0);const ve=he.__webglTexture,ge=te(R);if(R.depthTexture.format===Xi)ce(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ve,0);else if(R.depthTexture.format===er)ce(R)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0,ge):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function xe(F){const R=i.get(F),ae=F.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==F.depthTexture){const he=F.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),he){const ve=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,he.removeEventListener("dispose",ve)};he.addEventListener("dispose",ve),R.__depthDisposeCallback=ve}R.__boundDepthTexture=he}if(F.depthTexture&&!R.__autoAllocateDepthBuffer){if(ae)throw new Error("target.depthTexture not supported in Cube render targets");re(R.__webglFramebuffer,F)}else if(ae){R.__webglDepthbuffer=[];for(let he=0;he<6;he++)if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer[he]),R.__webglDepthbuffer[he]===void 0)R.__webglDepthbuffer[he]=n.createRenderbuffer(),P(R.__webglDepthbuffer[he],F,!1);else{const ve=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=R.__webglDepthbuffer[he];n.bindRenderbuffer(n.RENDERBUFFER,ge),n.framebufferRenderbuffer(n.FRAMEBUFFER,ve,n.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=n.createRenderbuffer(),P(R.__webglDepthbuffer,F,!1);else{const he=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ve=R.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ve),n.framebufferRenderbuffer(n.FRAMEBUFFER,he,n.RENDERBUFFER,ve)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function G(F,R,ae){const he=i.get(F);R!==void 0&&D(he.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),ae!==void 0&&xe(F)}function O(F){const R=F.texture,ae=i.get(F),he=i.get(R);F.addEventListener("dispose",C);const ve=F.textures,ge=F.isWebGLCubeRenderTarget===!0,Fe=ve.length>1;if(Fe||(he.__webglTexture===void 0&&(he.__webglTexture=n.createTexture()),he.__version=R.version,a.memory.textures++),ge){ae.__webglFramebuffer=[];for(let Le=0;Le<6;Le++)if(R.mipmaps&&R.mipmaps.length>0){ae.__webglFramebuffer[Le]=[];for(let Ie=0;Ie<R.mipmaps.length;Ie++)ae.__webglFramebuffer[Le][Ie]=n.createFramebuffer()}else ae.__webglFramebuffer[Le]=n.createFramebuffer()}else{if(R.mipmaps&&R.mipmaps.length>0){ae.__webglFramebuffer=[];for(let Le=0;Le<R.mipmaps.length;Le++)ae.__webglFramebuffer[Le]=n.createFramebuffer()}else ae.__webglFramebuffer=n.createFramebuffer();if(Fe)for(let Le=0,Ie=ve.length;Le<Ie;Le++){const qe=i.get(ve[Le]);qe.__webglTexture===void 0&&(qe.__webglTexture=n.createTexture(),a.memory.textures++)}if(F.samples>0&&ce(F)===!1){ae.__webglMultisampledFramebuffer=n.createFramebuffer(),ae.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,ae.__webglMultisampledFramebuffer);for(let Le=0;Le<ve.length;Le++){const Ie=ve[Le];ae.__webglColorRenderbuffer[Le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,ae.__webglColorRenderbuffer[Le]);const qe=s.convert(Ie.format,Ie.colorSpace),Ae=s.convert(Ie.type),K=_(Ie.internalFormat,qe,Ae,Ie.colorSpace,F.isXRRenderTarget===!0),_e=te(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,_e,K,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Le,n.RENDERBUFFER,ae.__webglColorRenderbuffer[Le])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(ae.__webglDepthRenderbuffer=n.createRenderbuffer(),P(ae.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ge){t.bindTexture(n.TEXTURE_CUBE_MAP,he.__webglTexture),pe(n.TEXTURE_CUBE_MAP,R);for(let Le=0;Le<6;Le++)if(R.mipmaps&&R.mipmaps.length>0)for(let Ie=0;Ie<R.mipmaps.length;Ie++)D(ae.__webglFramebuffer[Le][Ie],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,Ie);else D(ae.__webglFramebuffer[Le],F,R,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+Le,0);m(R)&&f(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Fe){for(let Le=0,Ie=ve.length;Le<Ie;Le++){const qe=ve[Le],Ae=i.get(qe);t.bindTexture(n.TEXTURE_2D,Ae.__webglTexture),pe(n.TEXTURE_2D,qe),D(ae.__webglFramebuffer,F,qe,n.COLOR_ATTACHMENT0+Le,n.TEXTURE_2D,0),m(qe)&&f(n.TEXTURE_2D)}t.unbindTexture()}else{let Le=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Le=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Le,he.__webglTexture),pe(Le,R),R.mipmaps&&R.mipmaps.length>0)for(let Ie=0;Ie<R.mipmaps.length;Ie++)D(ae.__webglFramebuffer[Ie],F,R,n.COLOR_ATTACHMENT0,Le,Ie);else D(ae.__webglFramebuffer,F,R,n.COLOR_ATTACHMENT0,Le,0);m(R)&&f(Le),t.unbindTexture()}F.depthBuffer&&xe(F)}function N(F){const R=F.textures;for(let ae=0,he=R.length;ae<he;ae++){const ve=R[ae];if(m(ve)){const ge=M(F),Fe=i.get(ve).__webglTexture;t.bindTexture(ge,Fe),f(ge),t.unbindTexture()}}}const Z=[],A=[];function ee(F){if(F.samples>0){if(ce(F)===!1){const R=F.textures,ae=F.width,he=F.height;let ve=n.COLOR_BUFFER_BIT;const ge=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Fe=i.get(F),Le=R.length>1;if(Le)for(let Ie=0;Ie<R.length;Ie++)t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let Ie=0;Ie<R.length;Ie++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(ve|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(ve|=n.STENCIL_BUFFER_BIT)),Le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ie]);const qe=i.get(R[Ie]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qe,0)}n.blitFramebuffer(0,0,ae,he,0,0,ae,he,ve,n.NEAREST),l===!0&&(Z.length=0,A.length=0,Z.push(n.COLOR_ATTACHMENT0+Ie),F.depthBuffer&&F.resolveDepthBuffer===!1&&(Z.push(ge),A.push(ge),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Z))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),Le)for(let Ie=0;Ie<R.length;Ie++){t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.RENDERBUFFER,Fe.__webglColorRenderbuffer[Ie]);const qe=i.get(R[Ie]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ie,n.TEXTURE_2D,qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Fe.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&l){const R=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[R])}}}function te(F){return Math.min(r.maxSamples,F.samples)}function ce(F){const R=i.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function W(F){const R=a.render.frame;u.get(F)!==R&&(u.set(F,R),F.update())}function H(F,R){const ae=F.colorSpace,he=F.format,ve=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ae!==nr&&ae!==Gn&&(et.getTransfer(ae)===ot?(he!==Qt||ve!==Rn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ae)),R}function le(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=j,this.resetTextureUnits=B,this.setTexture2D=Y,this.setTexture2DArray=q,this.setTexture3D=J,this.setTextureCube=I,this.rebindTextures=G,this.setupRenderTarget=O,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=D,this.useMultisampledRTT=ce}function B3(n,e){function t(i,r=Gn){let s;const a=et.getTransfer(r);if(i===Rn)return n.UNSIGNED_BYTE;if(i===ol)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ll)return n.UNSIGNED_SHORT_5_5_5_1;if(i===O0)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===U0)return n.BYTE;if(i===k0)return n.SHORT;if(i===Ir)return n.UNSIGNED_SHORT;if(i===al)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===wn)return n.FLOAT;if(i===Br)return n.HALF_FLOAT;if(i===B0)return n.ALPHA;if(i===H0)return n.RGB;if(i===Qt)return n.RGBA;if(i===z0)return n.LUMINANCE;if(i===V0)return n.LUMINANCE_ALPHA;if(i===Xi)return n.DEPTH_COMPONENT;if(i===er)return n.DEPTH_STENCIL;if(i===G0)return n.RED;if(i===cl)return n.RED_INTEGER;if(i===j0)return n.RG;if(i===ul)return n.RG_INTEGER;if(i===dl)return n.RGBA_INTEGER;if(i===As||i===Cs||i===Ts||i===Rs)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===As)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ts)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===As)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ts)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===xo||i===vo||i===_o||i===yo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===xo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===vo)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_o)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Mo||i===So||i===bo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Mo||i===So)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===bo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===wo||i===Eo||i===Ao||i===Co||i===To||i===Ro||i===Lo||i===Po||i===No||i===Io||i===Fo||i===Do||i===Uo||i===ko)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===wo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Eo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ao)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Co)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===To)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ro)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Lo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Po)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===No)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Io)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Fo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Do)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Uo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ko)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ls||i===Oo||i===Bo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Ls)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oo)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===W0||i===Ho||i===zo||i===Vo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ls)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Ho)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===zo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class H3 extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class jn extends zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const z3={type:"move"};class Oa{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new jn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new jn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new jn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),f=this._getHandJoint(c,v);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],p=u.position.distanceTo(h.position),g=.02,x=.005;c.inputState.pinching&&p>g+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=g-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(z3)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new jn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const V3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,G3=`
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

}`;class j3{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Pt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Vt({vertexShader:V3,fragmentShader:G3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Tt(new ar(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class W3 extends ir{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,h=null,p=null,g=null,x=null;const v=new j3,m=t.getContextAttributes();let f=null,M=null;const _=[],y=[],L=new be;let E=null;const C=new Ht;C.viewport=new dt;const T=new Ht;T.viewport=new dt;const S=[C,T],w=new H3;let k=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let z=_[V];return z===void 0&&(z=new Oa,_[V]=z),z.getTargetRaySpace()},this.getControllerGrip=function(V){let z=_[V];return z===void 0&&(z=new Oa,_[V]=z),z.getGripSpace()},this.getHand=function(V){let z=_[V];return z===void 0&&(z=new Oa,_[V]=z),z.getHandSpace()};function j(V){const z=y.indexOf(V.inputSource);if(z===-1)return;const D=_[z];D!==void 0&&(D.update(V.inputSource,V.frame,c||a),D.dispatchEvent({type:V.type,data:V.inputSource}))}function X(){r.removeEventListener("select",j),r.removeEventListener("selectstart",j),r.removeEventListener("selectend",j),r.removeEventListener("squeeze",j),r.removeEventListener("squeezestart",j),r.removeEventListener("squeezeend",j),r.removeEventListener("end",X),r.removeEventListener("inputsourceschange",Y);for(let V=0;V<_.length;V++){const z=y[V];z!==null&&(y[V]=null,_[V].disconnect(z))}k=null,B=null,v.reset(),e.setRenderTarget(f),g=null,p=null,h=null,r=null,M=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(E),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(V){c=V},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return h},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(f=e.getRenderTarget(),r.addEventListener("select",j),r.addEventListener("selectstart",j),r.addEventListener("selectend",j),r.addEventListener("squeeze",j),r.addEventListener("squeezestart",j),r.addEventListener("squeezeend",j),r.addEventListener("end",X),r.addEventListener("inputsourceschange",Y),m.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){const z={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,t,z),r.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),M=new qn(g.framebufferWidth,g.framebufferHeight,{format:Qt,type:Rn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let z=null,D=null,P=null;m.depth&&(P=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,z=m.stencil?er:Xi,D=m.stencil?Qi:yi);const re={colorFormat:t.RGBA8,depthFormat:P,scaleFactor:s};h=new XRWebGLBinding(r,t),p=h.createProjectionLayer(re),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new qn(p.textureWidth,p.textureHeight,{format:Qt,type:Rn,depthTexture:new au(p.textureWidth,p.textureHeight,D,void 0,void 0,void 0,void 0,void 0,void 0,z),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(V){for(let z=0;z<V.removed.length;z++){const D=V.removed[z],P=y.indexOf(D);P>=0&&(y[P]=null,_[P].disconnect(D))}for(let z=0;z<V.added.length;z++){const D=V.added[z];let P=y.indexOf(D);if(P===-1){for(let xe=0;xe<_.length;xe++)if(xe>=y.length){y.push(D),P=xe;break}else if(y[xe]===null){y[xe]=D,P=xe;break}if(P===-1)break}const re=_[P];re&&re.connect(D)}}const q=new ne,J=new ne;function I(V,z,D){q.setFromMatrixPosition(z.matrixWorld),J.setFromMatrixPosition(D.matrixWorld);const P=q.distanceTo(J),re=z.projectionMatrix.elements,xe=D.projectionMatrix.elements,G=re[14]/(re[10]-1),O=re[14]/(re[10]+1),N=(re[9]+1)/re[5],Z=(re[9]-1)/re[5],A=(re[8]-1)/re[0],ee=(xe[8]+1)/xe[0],te=G*A,ce=G*ee,W=P/(-A+ee),H=W*-A;if(z.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(H),V.translateZ(W),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),re[10]===-1)V.projectionMatrix.copy(z.projectionMatrix),V.projectionMatrixInverse.copy(z.projectionMatrixInverse);else{const le=G+W,F=O+W,R=te-H,ae=ce+(P-H),he=N*O/F*le,ve=Z*O/F*le;V.projectionMatrix.makePerspective(R,ae,he,ve,le,F),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function se(V,z){z===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(z.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let z=V.near,D=V.far;v.texture!==null&&(v.depthNear>0&&(z=v.depthNear),v.depthFar>0&&(D=v.depthFar)),w.near=T.near=C.near=z,w.far=T.far=C.far=D,(k!==w.near||B!==w.far)&&(r.updateRenderState({depthNear:w.near,depthFar:w.far}),k=w.near,B=w.far),C.layers.mask=V.layers.mask|2,T.layers.mask=V.layers.mask|4,w.layers.mask=C.layers.mask|T.layers.mask;const P=V.parent,re=w.cameras;se(w,P);for(let xe=0;xe<re.length;xe++)se(re[xe],P);re.length===2?I(w,C,T):w.projectionMatrix.copy(C.projectionMatrix),me(V,w,P)};function me(V,z,D){D===null?V.matrix.copy(z.matrixWorld):(V.matrix.copy(D.matrixWorld),V.matrix.invert(),V.matrix.multiply(z.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(z.projectionMatrix),V.projectionMatrixInverse.copy(z.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Go*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(p===null&&g===null))return l},this.setFoveation=function(V){l=V,p!==null&&(p.fixedFoveation=V),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=V)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let Q=null;function pe(V,z){if(u=z.getViewerPose(c||a),x=z,u!==null){const D=u.views;g!==null&&(e.setRenderTargetFramebuffer(M,g.framebuffer),e.setRenderTarget(M));let P=!1;D.length!==w.cameras.length&&(w.cameras.length=0,P=!0);for(let xe=0;xe<D.length;xe++){const G=D[xe];let O=null;if(g!==null)O=g.getViewport(G);else{const Z=h.getViewSubImage(p,G);O=Z.viewport,xe===0&&(e.setRenderTargetTextures(M,Z.colorTexture,p.ignoreDepthValues?void 0:Z.depthStencilTexture),e.setRenderTarget(M))}let N=S[xe];N===void 0&&(N=new Ht,N.layers.enable(xe),N.viewport=new dt,S[xe]=N),N.matrix.fromArray(G.transform.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale),N.projectionMatrix.fromArray(G.projectionMatrix),N.projectionMatrixInverse.copy(N.projectionMatrix).invert(),N.viewport.set(O.x,O.y,O.width,O.height),xe===0&&(w.matrix.copy(N.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),P===!0&&w.cameras.push(N)}const re=r.enabledFeatures;if(re&&re.includes("depth-sensing")){const xe=h.getDepthInformation(D[0]);xe&&xe.isValid&&xe.texture&&v.init(e,xe,r.renderState)}}for(let D=0;D<_.length;D++){const P=y[D],re=_[D];P!==null&&re!==void 0&&re.update(P,z,c||a)}Q&&Q(V,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),x=null}const Ee=new su;Ee.setAnimationLoop(pe),this.setAnimationLoop=function(V){Q=V},this.dispose=function(){}}}const ti=new Ln,Z3=new ht;function q3(n,e){function t(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function i(m,f){f.color.getRGB(m.fogColor.value,tu(n)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function r(m,f,M,_,y){f.isMeshBasicMaterial||f.isMeshLambertMaterial?s(m,f):f.isMeshToonMaterial?(s(m,f),h(m,f)):f.isMeshPhongMaterial?(s(m,f),u(m,f)):f.isMeshStandardMaterial?(s(m,f),p(m,f),f.isMeshPhysicalMaterial&&g(m,f,y)):f.isMeshMatcapMaterial?(s(m,f),x(m,f)):f.isMeshDepthMaterial?s(m,f):f.isMeshDistanceMaterial?(s(m,f),v(m,f)):f.isMeshNormalMaterial?s(m,f):f.isLineBasicMaterial?(a(m,f),f.isLineDashedMaterial&&o(m,f)):f.isPointsMaterial?l(m,f,M,_):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function s(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,t(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Dt&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,t(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Dt&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,t(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,t(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);const M=e.get(f),_=M.envMap,y=M.envMapRotation;_&&(m.envMap.value=_,ti.copy(y),ti.x*=-1,ti.y*=-1,ti.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ti.y*=-1,ti.z*=-1),m.envMapRotation.value.setFromMatrix4(Z3.makeRotationFromEuler(ti)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,m.aoMapTransform))}function a(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform))}function o(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function l(m,f,M,_){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*M,m.scale.value=_*.5,f.map&&(m.map.value=f.map,t(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,t(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,t(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function u(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function h(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function p(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function g(m,f,M){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Dt&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,f){f.matcap&&(m.matcap.value=f.matcap)}function v(m,f){const M=e.get(f).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function X3(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,_){const y=_.program;i.uniformBlockBinding(M,y)}function c(M,_){let y=r[M.id];y===void 0&&(x(M),y=u(M),r[M.id]=y,M.addEventListener("dispose",m));const L=_.program;i.updateUBOMapping(M,L);const E=e.render.frame;s[M.id]!==E&&(p(M),s[M.id]=E)}function u(M){const _=h();M.__bindingPointIndex=_;const y=n.createBuffer(),L=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,L,E),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,y),y}function h(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(M){const _=r[M.id],y=M.uniforms,L=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let E=0,C=y.length;E<C;E++){const T=Array.isArray(y[E])?y[E]:[y[E]];for(let S=0,w=T.length;S<w;S++){const k=T[S];if(g(k,E,S,L)===!0){const B=k.__offset,j=Array.isArray(k.value)?k.value:[k.value];let X=0;for(let Y=0;Y<j.length;Y++){const q=j[Y],J=v(q);typeof q=="number"||typeof q=="boolean"?(k.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,B+X,k.__data)):q.isMatrix3?(k.__data[0]=q.elements[0],k.__data[1]=q.elements[1],k.__data[2]=q.elements[2],k.__data[3]=0,k.__data[4]=q.elements[3],k.__data[5]=q.elements[4],k.__data[6]=q.elements[5],k.__data[7]=0,k.__data[8]=q.elements[6],k.__data[9]=q.elements[7],k.__data[10]=q.elements[8],k.__data[11]=0):(q.toArray(k.__data,X),X+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,B,k.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function g(M,_,y,L){const E=M.value,C=_+"_"+y;if(L[C]===void 0)return typeof E=="number"||typeof E=="boolean"?L[C]=E:L[C]=E.clone(),!0;{const T=L[C];if(typeof E=="number"||typeof E=="boolean"){if(T!==E)return L[C]=E,!0}else if(T.equals(E)===!1)return T.copy(E),!0}return!1}function x(M){const _=M.uniforms;let y=0;const L=16;for(let C=0,T=_.length;C<T;C++){const S=Array.isArray(_[C])?_[C]:[_[C]];for(let w=0,k=S.length;w<k;w++){const B=S[w],j=Array.isArray(B.value)?B.value:[B.value];for(let X=0,Y=j.length;X<Y;X++){const q=j[X],J=v(q),I=y%L,se=I%J.boundary,me=I+se;y+=se,me!==0&&L-me<J.storage&&(y+=L-me),B.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=y,y+=J.storage}}}const E=y%L;return E>0&&(y+=L-E),M.__size=y,M.__cache={},this}function v(M){const _={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(_.boundary=4,_.storage=4):M.isVector2?(_.boundary=8,_.storage=8):M.isVector3||M.isColor?(_.boundary=16,_.storage=12):M.isVector4?(_.boundary=16,_.storage=16):M.isMatrix3?(_.boundary=48,_.storage=48):M.isMatrix4?(_.boundary=64,_.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),_}function m(M){const _=M.target;_.removeEventListener("dispose",m);const y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function f(){for(const M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:f}}class pl{constructor(e={}){const{canvas:t=Uf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const x=new Uint32Array(4),v=new Int32Array(4);let m=null,f=null;const M=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Bt,this.toneMapping=Zn,this.toneMappingExposure=1;const y=this;let L=!1,E=0,C=0,T=null,S=-1,w=null;const k=new dt,B=new dt;let j=null;const X=new st(0);let Y=0,q=t.width,J=t.height,I=1,se=null,me=null;const Q=new dt(0,0,q,J),pe=new dt(0,0,q,J);let Ee=!1;const V=new ru;let z=!1,D=!1;const P=new ht,re=new ht,xe=new ne,G=new dt,O={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let N=!1;function Z(){return T===null?I:1}let A=i;function ee(U,oe){return t.getContext(U,oe)}try{const U={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${sl}`),t.addEventListener("webglcontextlost",ye,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Ce,!1),A===null){const oe="webgl2";if(A=ee(oe,U),A===null)throw ee(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(U){throw console.error("THREE.WebGLRenderer: "+U.message),U}let te,ce,W,H,le,F,R,ae,he,ve,ge,Fe,Le,Ie,qe,Ae,K,_e,Se,Me,Ne,Te,Ue,$;function we(){te=new em(A),te.init(),Te=new B3(A,te),ce=new X2(A,te,e,Te),W=new U3(A,te),ce.reverseDepthBuffer&&p&&W.buffers.depth.setReversed(!0),H=new im(A),le=new M3,F=new O3(A,te,W,le,ce,Te,H),R=new $2(y),ae=new Q2(y),he=new u1(A),Ue=new Z2(A,he),ve=new tm(A,he,H,Ue),ge=new sm(A,ve,he,H),Se=new rm(A,ce,F),Ae=new Y2(le),Fe=new y3(y,R,ae,te,ce,Ue,Ae),Le=new q3(y,le),Ie=new b3,qe=new R3(te),_e=new W2(y,R,ae,W,ge,g,l),K=new F3(y,ge,ce),$=new X3(A,H,ce,W),Me=new q2(A,te,H),Ne=new nm(A,te,H),H.programs=Fe.programs,y.capabilities=ce,y.extensions=te,y.properties=le,y.renderLists=Ie,y.shadowMap=K,y.state=W,y.info=H}we();const ue=new W3(y,A);this.xr=ue,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const U=te.get("WEBGL_lose_context");U&&U.loseContext()},this.forceContextRestore=function(){const U=te.get("WEBGL_lose_context");U&&U.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(U){U!==void 0&&(I=U,this.setSize(q,J,!1))},this.getSize=function(U){return U.set(q,J)},this.setSize=function(U,oe,fe=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=U,J=oe,t.width=Math.floor(U*I),t.height=Math.floor(oe*I),fe===!0&&(t.style.width=U+"px",t.style.height=oe+"px"),this.setViewport(0,0,U,oe)},this.getDrawingBufferSize=function(U){return U.set(q*I,J*I).floor()},this.setDrawingBufferSize=function(U,oe,fe){q=U,J=oe,I=fe,t.width=Math.floor(U*fe),t.height=Math.floor(oe*fe),this.setViewport(0,0,U,oe)},this.getCurrentViewport=function(U){return U.copy(k)},this.getViewport=function(U){return U.copy(Q)},this.setViewport=function(U,oe,fe,de){U.isVector4?Q.set(U.x,U.y,U.z,U.w):Q.set(U,oe,fe,de),W.viewport(k.copy(Q).multiplyScalar(I).round())},this.getScissor=function(U){return U.copy(pe)},this.setScissor=function(U,oe,fe,de){U.isVector4?pe.set(U.x,U.y,U.z,U.w):pe.set(U,oe,fe,de),W.scissor(B.copy(pe).multiplyScalar(I).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(U){W.setScissorTest(Ee=U)},this.setOpaqueSort=function(U){se=U},this.setTransparentSort=function(U){me=U},this.getClearColor=function(U){return U.copy(_e.getClearColor())},this.setClearColor=function(){_e.setClearColor.apply(_e,arguments)},this.getClearAlpha=function(){return _e.getClearAlpha()},this.setClearAlpha=function(){_e.setClearAlpha.apply(_e,arguments)},this.clear=function(U=!0,oe=!0,fe=!0){let de=0;if(U){let ie=!1;if(T!==null){const Pe=T.texture.format;ie=Pe===dl||Pe===ul||Pe===cl}if(ie){const Pe=T.texture.type,Oe=Pe===Rn||Pe===yi||Pe===Ir||Pe===Qi||Pe===ol||Pe===ll,Be=_e.getClearColor(),ze=_e.getClearAlpha(),Ze=Be.r,Xe=Be.g,Ge=Be.b;Oe?(x[0]=Ze,x[1]=Xe,x[2]=Ge,x[3]=ze,A.clearBufferuiv(A.COLOR,0,x)):(v[0]=Ze,v[1]=Xe,v[2]=Ge,v[3]=ze,A.clearBufferiv(A.COLOR,0,v))}else de|=A.COLOR_BUFFER_BIT}oe&&(de|=A.DEPTH_BUFFER_BIT),fe&&(de|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(de)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ye,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ce,!1),Ie.dispose(),qe.dispose(),le.dispose(),R.dispose(),ae.dispose(),ge.dispose(),Ue.dispose(),$.dispose(),Fe.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",nn),ue.removeEventListener("sessionend",rn),Ut.stop()};function ye(U){U.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const U=H.autoReset,oe=K.enabled,fe=K.autoUpdate,de=K.needsUpdate,ie=K.type;we(),H.autoReset=U,K.enabled=oe,K.autoUpdate=fe,K.needsUpdate=de,K.type=ie}function Ce(U){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",U.statusMessage)}function ke(U){const oe=U.target;oe.removeEventListener("dispose",ke),Ve(oe)}function Ve(U){tt(U),le.remove(U)}function tt(U){const oe=le.get(U).programs;oe!==void 0&&(oe.forEach(function(fe){Fe.releaseProgram(fe)}),U.isShaderMaterial&&Fe.releaseShaderCache(U))}this.renderBufferDirect=function(U,oe,fe,de,ie,Pe){oe===null&&(oe=O);const Oe=ie.isMesh&&ie.matrixWorld.determinant()<0,Be=Vr(U,oe,fe,de,ie);W.setMaterial(de,Oe);let ze=fe.index,Ze=1;if(de.wireframe===!0){if(ze=ve.getWireframeAttribute(fe),ze===void 0)return;Ze=2}const Xe=fe.drawRange,Ge=fe.attributes.position;let Ke=Xe.start*Ze,nt=(Xe.start+Xe.count)*Ze;Pe!==null&&(Ke=Math.max(Ke,Pe.start*Ze),nt=Math.min(nt,(Pe.start+Pe.count)*Ze)),ze!==null?(Ke=Math.max(Ke,0),nt=Math.min(nt,ze.count)):Ge!=null&&(Ke=Math.max(Ke,0),nt=Math.min(nt,Ge.count));const it=nt-Ke;if(it<0||it===1/0)return;Ue.setup(ie,de,Be,fe,ze);let yt,Ye=Me;if(ze!==null&&(yt=he.get(ze),Ye=Ne,Ye.setIndex(yt)),ie.isMesh)de.wireframe===!0?(W.setLineWidth(de.wireframeLinewidth*Z()),Ye.setMode(A.LINES)):Ye.setMode(A.TRIANGLES);else if(ie.isLine){let He=de.linewidth;He===void 0&&(He=1),W.setLineWidth(He*Z()),ie.isLineSegments?Ye.setMode(A.LINES):ie.isLineLoop?Ye.setMode(A.LINE_LOOP):Ye.setMode(A.LINE_STRIP)}else ie.isPoints?Ye.setMode(A.POINTS):ie.isSprite&&Ye.setMode(A.TRIANGLES);if(ie.isBatchedMesh)if(ie._multiDrawInstances!==null)Ye.renderMultiDrawInstances(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount,ie._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))Ye.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const He=ie._multiDrawStarts,bt=ie._multiDrawCounts,Je=ie._multiDrawCount,wt=ze?he.get(ze).bytesPerElement:1,Fn=le.get(de).currentProgram.getUniforms();for(let Et=0;Et<Je;Et++)Fn.setValue(A,"_gl_DrawID",Et),Ye.render(He[Et]/wt,bt[Et])}else if(ie.isInstancedMesh)Ye.renderInstances(Ke,it,ie.count);else if(fe.isInstancedBufferGeometry){const He=fe._maxInstanceCount!==void 0?fe._maxInstanceCount:1/0,bt=Math.min(fe.instanceCount,He);Ye.renderInstances(Ke,it,bt)}else Ye.render(Ke,it)};function je(U,oe,fe){U.transparent===!0&&U.side===bn&&U.forceSinglePass===!1?(U.side=Dt,U.needsUpdate=!0,an(U,oe,fe),U.side=Tn,U.needsUpdate=!0,an(U,oe,fe),U.side=bn):an(U,oe,fe)}this.compile=function(U,oe,fe=null){fe===null&&(fe=U),f=qe.get(fe),f.init(oe),_.push(f),fe.traverseVisible(function(ie){ie.isLight&&ie.layers.test(oe.layers)&&(f.pushLight(ie),ie.castShadow&&f.pushShadow(ie))}),U!==fe&&U.traverseVisible(function(ie){ie.isLight&&ie.layers.test(oe.layers)&&(f.pushLight(ie),ie.castShadow&&f.pushShadow(ie))}),f.setupLights();const de=new Set;return U.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Pe=ie.material;if(Pe)if(Array.isArray(Pe))for(let Oe=0;Oe<Pe.length;Oe++){const Be=Pe[Oe];je(Be,fe,ie),de.add(Be)}else je(Pe,fe,ie),de.add(Pe)}),_.pop(),f=null,de},this.compileAsync=function(U,oe,fe=null){const de=this.compile(U,oe,fe);return new Promise(ie=>{function Pe(){if(de.forEach(function(Oe){le.get(Oe).currentProgram.isReady()&&de.delete(Oe)}),de.size===0){ie(U);return}setTimeout(Pe,10)}te.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let lt=null;function Rt(U){lt&&lt(U)}function nn(){Ut.stop()}function rn(){Ut.start()}const Ut=new su;Ut.setAnimationLoop(Rt),typeof self<"u"&&Ut.setContext(self),this.setAnimationLoop=function(U){lt=U,ue.setAnimationLoop(U),U===null?Ut.stop():Ut.start()},ue.addEventListener("sessionstart",nn),ue.addEventListener("sessionend",rn),this.render=function(U,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(oe),oe=ue.getCamera()),U.isScene===!0&&U.onBeforeRender(y,U,oe,T),f=qe.get(U,_.length),f.init(oe),_.push(f),re.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),V.setFromProjectionMatrix(re),D=this.localClippingEnabled,z=Ae.init(this.clippingPlanes,D),m=Ie.get(U,M.length),m.init(),M.push(m),ue.enabled===!0&&ue.isPresenting===!0){const Pe=y.xr.getDepthSensingMesh();Pe!==null&&rt(Pe,oe,-1/0,y.sortObjects)}rt(U,oe,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(se,me),N=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,N&&_e.addToRenderList(m,U),this.info.render.frame++,z===!0&&Ae.beginShadows();const fe=f.state.shadowsArray;K.render(fe,U,oe),z===!0&&Ae.endShadows(),this.info.autoReset===!0&&this.info.reset();const de=m.opaque,ie=m.transmissive;if(f.setupLights(),oe.isArrayCamera){const Pe=oe.cameras;if(ie.length>0)for(let Oe=0,Be=Pe.length;Oe<Be;Oe++){const ze=Pe[Oe];In(de,ie,U,ze)}N&&_e.render(U);for(let Oe=0,Be=Pe.length;Oe<Be;Oe++){const ze=Pe[Oe];Nn(m,U,ze,ze.viewport)}}else ie.length>0&&In(de,ie,U,oe),N&&_e.render(U),Nn(m,U,oe);T!==null&&(F.updateMultisampleRenderTarget(T),F.updateRenderTargetMipmap(T)),U.isScene===!0&&U.onAfterRender(y,U,oe),Ue.resetDefaultState(),S=-1,w=null,_.pop(),_.length>0?(f=_[_.length-1],z===!0&&Ae.setGlobalState(y.clippingPlanes,f.state.camera)):f=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function rt(U,oe,fe,de){if(U.visible===!1)return;if(U.layers.test(oe.layers)){if(U.isGroup)fe=U.renderOrder;else if(U.isLOD)U.autoUpdate===!0&&U.update(oe);else if(U.isLight)f.pushLight(U),U.castShadow&&f.pushShadow(U);else if(U.isSprite){if(!U.frustumCulled||V.intersectsSprite(U)){de&&G.setFromMatrixPosition(U.matrixWorld).applyMatrix4(re);const Oe=ge.update(U),Be=U.material;Be.visible&&m.push(U,Oe,Be,fe,G.z,null)}}else if((U.isMesh||U.isLine||U.isPoints)&&(!U.frustumCulled||V.intersectsObject(U))){const Oe=ge.update(U),Be=U.material;if(de&&(U.boundingSphere!==void 0?(U.boundingSphere===null&&U.computeBoundingSphere(),G.copy(U.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),G.copy(Oe.boundingSphere.center)),G.applyMatrix4(U.matrixWorld).applyMatrix4(re)),Array.isArray(Be)){const ze=Oe.groups;for(let Ze=0,Xe=ze.length;Ze<Xe;Ze++){const Ge=ze[Ze],Ke=Be[Ge.materialIndex];Ke&&Ke.visible&&m.push(U,Oe,Ke,fe,G.z,Ge)}}else Be.visible&&m.push(U,Oe,Be,fe,G.z,null)}}const Pe=U.children;for(let Oe=0,Be=Pe.length;Oe<Be;Oe++)rt(Pe[Oe],oe,fe,de)}function Nn(U,oe,fe,de){const ie=U.opaque,Pe=U.transmissive,Oe=U.transparent;f.setupLightsView(fe),z===!0&&Ae.setGlobalState(y.clippingPlanes,fe),de&&W.viewport(k.copy(de)),ie.length>0&&sn(ie,oe,fe),Pe.length>0&&sn(Pe,oe,fe),Oe.length>0&&sn(Oe,oe,fe),W.buffers.depth.setTest(!0),W.buffers.depth.setMask(!0),W.buffers.color.setMask(!0),W.setPolygonOffset(!1)}function In(U,oe,fe,de){if((fe.isScene===!0?fe.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[de.id]===void 0&&(f.state.transmissionRenderTarget[de.id]=new qn(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Br:Rn,minFilter:hi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:et.workingColorSpace}));const Pe=f.state.transmissionRenderTarget[de.id],Oe=de.viewport||k;Pe.setSize(Oe.z,Oe.w);const Be=y.getRenderTarget();y.setRenderTarget(Pe),y.getClearColor(X),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),N&&_e.render(fe);const ze=y.toneMapping;y.toneMapping=Zn;const Ze=de.viewport;if(de.viewport!==void 0&&(de.viewport=void 0),f.setupLightsView(de),z===!0&&Ae.setGlobalState(y.clippingPlanes,de),sn(U,fe,de),F.updateMultisampleRenderTarget(Pe),F.updateRenderTargetMipmap(Pe),te.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ge=0,Ke=oe.length;Ge<Ke;Ge++){const nt=oe[Ge],it=nt.object,yt=nt.geometry,Ye=nt.material,He=nt.group;if(Ye.side===bn&&it.layers.test(de.layers)){const bt=Ye.side;Ye.side=Dt,Ye.needsUpdate=!0,ur(it,fe,de,yt,Ye,He),Ye.side=bt,Ye.needsUpdate=!0,Xe=!0}}Xe===!0&&(F.updateMultisampleRenderTarget(Pe),F.updateRenderTargetMipmap(Pe))}y.setRenderTarget(Be),y.setClearColor(X,Y),Ze!==void 0&&(de.viewport=Ze),y.toneMapping=ze}function sn(U,oe,fe){const de=oe.isScene===!0?oe.overrideMaterial:null;for(let ie=0,Pe=U.length;ie<Pe;ie++){const Oe=U[ie],Be=Oe.object,ze=Oe.geometry,Ze=de===null?Oe.material:de,Xe=Oe.group;Be.layers.test(fe.layers)&&ur(Be,oe,fe,ze,Ze,Xe)}}function ur(U,oe,fe,de,ie,Pe){U.onBeforeRender(y,oe,fe,de,ie,Pe),U.modelViewMatrix.multiplyMatrices(fe.matrixWorldInverse,U.matrixWorld),U.normalMatrix.getNormalMatrix(U.modelViewMatrix),ie.onBeforeRender(y,oe,fe,de,U,Pe),ie.transparent===!0&&ie.side===bn&&ie.forceSinglePass===!1?(ie.side=Dt,ie.needsUpdate=!0,y.renderBufferDirect(fe,oe,de,ie,U,Pe),ie.side=Tn,ie.needsUpdate=!0,y.renderBufferDirect(fe,oe,de,ie,U,Pe),ie.side=bn):y.renderBufferDirect(fe,oe,de,ie,U,Pe),U.onAfterRender(y,oe,fe,de,ie,Pe)}function an(U,oe,fe){oe.isScene!==!0&&(oe=O);const de=le.get(U),ie=f.state.lights,Pe=f.state.shadowsArray,Oe=ie.state.version,Be=Fe.getParameters(U,ie.state,Pe,oe,fe),ze=Fe.getProgramCacheKey(Be);let Ze=de.programs;de.environment=U.isMeshStandardMaterial?oe.environment:null,de.fog=oe.fog,de.envMap=(U.isMeshStandardMaterial?ae:R).get(U.envMap||de.environment),de.envMapRotation=de.environment!==null&&U.envMap===null?oe.environmentRotation:U.envMapRotation,Ze===void 0&&(U.addEventListener("dispose",ke),Ze=new Map,de.programs=Ze);let Xe=Ze.get(ze);if(Xe!==void 0){if(de.currentProgram===Xe&&de.lightsStateVersion===Oe)return _t(U,Be),Xe}else Be.uniforms=Fe.getUniforms(U),U.onBeforeCompile(Be,y),Xe=Fe.acquireProgram(Be,ze),Ze.set(ze,Xe),de.uniforms=Be.uniforms;const Ge=de.uniforms;return(!U.isShaderMaterial&&!U.isRawShaderMaterial||U.clipping===!0)&&(Ge.clippingPlanes=Ae.uniform),_t(U,Be),de.needsLights=jr(U),de.lightsStateVersion=Oe,de.needsLights&&(Ge.ambientLightColor.value=ie.state.ambient,Ge.lightProbe.value=ie.state.probe,Ge.directionalLights.value=ie.state.directional,Ge.directionalLightShadows.value=ie.state.directionalShadow,Ge.spotLights.value=ie.state.spot,Ge.spotLightShadows.value=ie.state.spotShadow,Ge.rectAreaLights.value=ie.state.rectArea,Ge.ltc_1.value=ie.state.rectAreaLTC1,Ge.ltc_2.value=ie.state.rectAreaLTC2,Ge.pointLights.value=ie.state.point,Ge.pointLightShadows.value=ie.state.pointShadow,Ge.hemisphereLights.value=ie.state.hemi,Ge.directionalShadowMap.value=ie.state.directionalShadowMap,Ge.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ge.spotShadowMap.value=ie.state.spotShadowMap,Ge.spotLightMatrix.value=ie.state.spotLightMatrix,Ge.spotLightMap.value=ie.state.spotLightMap,Ge.pointShadowMap.value=ie.state.pointShadowMap,Ge.pointShadowMatrix.value=ie.state.pointShadowMatrix),de.currentProgram=Xe,de.uniformsList=null,Xe}function Si(U){if(U.uniformsList===null){const oe=U.currentProgram.getUniforms();U.uniformsList=Ps.seqWithValue(oe.seq,U.uniforms)}return U.uniformsList}function _t(U,oe){const fe=le.get(U);fe.outputColorSpace=oe.outputColorSpace,fe.batching=oe.batching,fe.batchingColor=oe.batchingColor,fe.instancing=oe.instancing,fe.instancingColor=oe.instancingColor,fe.instancingMorph=oe.instancingMorph,fe.skinning=oe.skinning,fe.morphTargets=oe.morphTargets,fe.morphNormals=oe.morphNormals,fe.morphColors=oe.morphColors,fe.morphTargetsCount=oe.morphTargetsCount,fe.numClippingPlanes=oe.numClippingPlanes,fe.numIntersection=oe.numClipIntersection,fe.vertexAlphas=oe.vertexAlphas,fe.vertexTangents=oe.vertexTangents,fe.toneMapping=oe.toneMapping}function Vr(U,oe,fe,de,ie){oe.isScene!==!0&&(oe=O),F.resetTextureUnits();const Pe=oe.fog,Oe=de.isMeshStandardMaterial?oe.environment:null,Be=T===null?y.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:nr,ze=(de.isMeshStandardMaterial?ae:R).get(de.envMap||Oe),Ze=de.vertexColors===!0&&!!fe.attributes.color&&fe.attributes.color.itemSize===4,Xe=!!fe.attributes.tangent&&(!!de.normalMap||de.anisotropy>0),Ge=!!fe.morphAttributes.position,Ke=!!fe.morphAttributes.normal,nt=!!fe.morphAttributes.color;let it=Zn;de.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(it=y.toneMapping);const yt=fe.morphAttributes.position||fe.morphAttributes.normal||fe.morphAttributes.color,Ye=yt!==void 0?yt.length:0,He=le.get(de),bt=f.state.lights;if(z===!0&&(D===!0||U!==w)){const It=U===w&&de.id===S;Ae.setState(de,U,It)}let Je=!1;de.version===He.__version?(He.needsLights&&He.lightsStateVersion!==bt.state.version||He.outputColorSpace!==Be||ie.isBatchedMesh&&He.batching===!1||!ie.isBatchedMesh&&He.batching===!0||ie.isBatchedMesh&&He.batchingColor===!0&&ie.colorTexture===null||ie.isBatchedMesh&&He.batchingColor===!1&&ie.colorTexture!==null||ie.isInstancedMesh&&He.instancing===!1||!ie.isInstancedMesh&&He.instancing===!0||ie.isSkinnedMesh&&He.skinning===!1||!ie.isSkinnedMesh&&He.skinning===!0||ie.isInstancedMesh&&He.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&He.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&He.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&He.instancingMorph===!1&&ie.morphTexture!==null||He.envMap!==ze||de.fog===!0&&He.fog!==Pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==Ae.numPlanes||He.numIntersection!==Ae.numIntersection)||He.vertexAlphas!==Ze||He.vertexTangents!==Xe||He.morphTargets!==Ge||He.morphNormals!==Ke||He.morphColors!==nt||He.toneMapping!==it||He.morphTargetsCount!==Ye)&&(Je=!0):(Je=!0,He.__version=de.version);let wt=He.currentProgram;Je===!0&&(wt=an(de,oe,ie));let Fn=!1,Et=!1,qt=!1;const at=wt.getUniforms(),jt=He.uniforms;if(W.useProgram(wt.program)&&(Fn=!0,Et=!0,qt=!0),de.id!==S&&(S=de.id,Et=!0),Fn||w!==U){W.buffers.depth.getReversed()?(P.copy(U.projectionMatrix),Of(P),Bf(P),at.setValue(A,"projectionMatrix",P)):at.setValue(A,"projectionMatrix",U.projectionMatrix),at.setValue(A,"viewMatrix",U.matrixWorldInverse);const Dn=at.map.cameraPosition;Dn!==void 0&&Dn.setValue(A,xe.setFromMatrixPosition(U.matrixWorld)),ce.logarithmicDepthBuffer&&at.setValue(A,"logDepthBufFC",2/(Math.log(U.far+1)/Math.LN2)),(de.isMeshPhongMaterial||de.isMeshToonMaterial||de.isMeshLambertMaterial||de.isMeshBasicMaterial||de.isMeshStandardMaterial||de.isShaderMaterial)&&at.setValue(A,"isOrthographic",U.isOrthographicCamera===!0),w!==U&&(w=U,Et=!0,qt=!0)}if(ie.isSkinnedMesh){at.setOptional(A,ie,"bindMatrix"),at.setOptional(A,ie,"bindMatrixInverse");const It=ie.skeleton;It&&(It.boneTexture===null&&It.computeBoneTexture(),at.setValue(A,"boneTexture",It.boneTexture,F))}ie.isBatchedMesh&&(at.setOptional(A,ie,"batchingTexture"),at.setValue(A,"batchingTexture",ie._matricesTexture,F),at.setOptional(A,ie,"batchingIdTexture"),at.setValue(A,"batchingIdTexture",ie._indirectTexture,F),at.setOptional(A,ie,"batchingColorTexture"),ie._colorsTexture!==null&&at.setValue(A,"batchingColorTexture",ie._colorsTexture,F));const Xn=fe.morphAttributes;if((Xn.position!==void 0||Xn.normal!==void 0||Xn.color!==void 0)&&Se.update(ie,fe,wt),(Et||He.receiveShadow!==ie.receiveShadow)&&(He.receiveShadow=ie.receiveShadow,at.setValue(A,"receiveShadow",ie.receiveShadow)),de.isMeshGouraudMaterial&&de.envMap!==null&&(jt.envMap.value=ze,jt.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),de.isMeshStandardMaterial&&de.envMap===null&&oe.environment!==null&&(jt.envMapIntensity.value=oe.environmentIntensity),Et&&(at.setValue(A,"toneMappingExposure",y.toneMappingExposure),He.needsLights&&Gr(jt,qt),Pe&&de.fog===!0&&Le.refreshFogUniforms(jt,Pe),Le.refreshMaterialUniforms(jt,de,I,J,f.state.transmissionRenderTarget[U.id]),Ps.upload(A,Si(He),jt,F)),de.isShaderMaterial&&de.uniformsNeedUpdate===!0&&(Ps.upload(A,Si(He),jt,F),de.uniformsNeedUpdate=!1),de.isSpriteMaterial&&at.setValue(A,"center",ie.center),at.setValue(A,"modelViewMatrix",ie.modelViewMatrix),at.setValue(A,"normalMatrix",ie.normalMatrix),at.setValue(A,"modelMatrix",ie.matrixWorld),de.isShaderMaterial||de.isRawShaderMaterial){const It=de.uniformsGroups;for(let Dn=0,Un=It.length;Dn<Un;Dn++){const Sl=It[Dn];$.update(Sl,wt),$.bind(Sl,wt)}}return wt}function Gr(U,oe){U.ambientLightColor.needsUpdate=oe,U.lightProbe.needsUpdate=oe,U.directionalLights.needsUpdate=oe,U.directionalLightShadows.needsUpdate=oe,U.pointLights.needsUpdate=oe,U.pointLightShadows.needsUpdate=oe,U.spotLights.needsUpdate=oe,U.spotLightShadows.needsUpdate=oe,U.rectAreaLights.needsUpdate=oe,U.hemisphereLights.needsUpdate=oe}function jr(U){return U.isMeshLambertMaterial||U.isMeshToonMaterial||U.isMeshPhongMaterial||U.isMeshStandardMaterial||U.isShadowMaterial||U.isShaderMaterial&&U.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(U,oe,fe){le.get(U.texture).__webglTexture=oe,le.get(U.depthTexture).__webglTexture=fe;const de=le.get(U);de.__hasExternalTextures=!0,de.__autoAllocateDepthBuffer=fe===void 0,de.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),de.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(U,oe){const fe=le.get(U);fe.__webglFramebuffer=oe,fe.__useDefaultFramebuffer=oe===void 0},this.setRenderTarget=function(U,oe=0,fe=0){T=U,E=oe,C=fe;let de=!0,ie=null,Pe=!1,Oe=!1;if(U){const ze=le.get(U);if(ze.__useDefaultFramebuffer!==void 0)W.bindFramebuffer(A.FRAMEBUFFER,null),de=!1;else if(ze.__webglFramebuffer===void 0)F.setupRenderTarget(U);else if(ze.__hasExternalTextures)F.rebindTextures(U,le.get(U.texture).__webglTexture,le.get(U.depthTexture).__webglTexture);else if(U.depthBuffer){const Ge=U.depthTexture;if(ze.__boundDepthTexture!==Ge){if(Ge!==null&&le.has(Ge)&&(U.width!==Ge.image.width||U.height!==Ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");F.setupDepthRenderbuffer(U)}}const Ze=U.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Oe=!0);const Xe=le.get(U).__webglFramebuffer;U.isWebGLCubeRenderTarget?(Array.isArray(Xe[oe])?ie=Xe[oe][fe]:ie=Xe[oe],Pe=!0):U.samples>0&&F.useMultisampledRTT(U)===!1?ie=le.get(U).__webglMultisampledFramebuffer:Array.isArray(Xe)?ie=Xe[fe]:ie=Xe,k.copy(U.viewport),B.copy(U.scissor),j=U.scissorTest}else k.copy(Q).multiplyScalar(I).floor(),B.copy(pe).multiplyScalar(I).floor(),j=Ee;if(W.bindFramebuffer(A.FRAMEBUFFER,ie)&&de&&W.drawBuffers(U,ie),W.viewport(k),W.scissor(B),W.setScissorTest(j),Pe){const ze=le.get(U.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze.__webglTexture,fe)}else if(Oe){const ze=le.get(U.texture),Ze=oe||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,ze.__webglTexture,fe||0,Ze)}S=-1},this.readRenderTargetPixels=function(U,oe,fe,de,ie,Pe,Oe){if(!(U&&U.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){W.bindFramebuffer(A.FRAMEBUFFER,Be);try{const ze=U.texture,Ze=ze.format,Xe=ze.type;if(!ce.textureFormatReadable(Ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ce.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=U.width-de&&fe>=0&&fe<=U.height-ie&&A.readPixels(oe,fe,de,ie,Te.convert(Ze),Te.convert(Xe),Pe)}finally{const ze=T!==null?le.get(T).__webglFramebuffer:null;W.bindFramebuffer(A.FRAMEBUFFER,ze)}}},this.readRenderTargetPixelsAsync=async function(U,oe,fe,de,ie,Pe,Oe){if(!(U&&U.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=le.get(U).__webglFramebuffer;if(U.isWebGLCubeRenderTarget&&Oe!==void 0&&(Be=Be[Oe]),Be){const ze=U.texture,Ze=ze.format,Xe=ze.type;if(!ce.textureFormatReadable(Ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ce.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(oe>=0&&oe<=U.width-de&&fe>=0&&fe<=U.height-ie){W.bindFramebuffer(A.FRAMEBUFFER,Be);const Ge=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,Ge),A.bufferData(A.PIXEL_PACK_BUFFER,Pe.byteLength,A.STREAM_READ),A.readPixels(oe,fe,de,ie,Te.convert(Ze),Te.convert(Xe),0);const Ke=T!==null?le.get(T).__webglFramebuffer:null;W.bindFramebuffer(A.FRAMEBUFFER,Ke);const nt=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await kf(A,nt,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,Ge),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Pe),A.deleteBuffer(Ge),A.deleteSync(nt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(U,oe=null,fe=0){U.isTexture!==!0&&(br("WebGLRenderer: copyFramebufferToTexture function signature has changed."),oe=arguments[0]||null,U=arguments[1]);const de=Math.pow(2,-fe),ie=Math.floor(U.image.width*de),Pe=Math.floor(U.image.height*de),Oe=oe!==null?oe.x:0,Be=oe!==null?oe.y:0;F.setTexture2D(U,0),A.copyTexSubImage2D(A.TEXTURE_2D,fe,0,0,Oe,Be,ie,Pe),W.unbindTexture()},this.copyTextureToTexture=function(U,oe,fe=null,de=null,ie=0){U.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture function signature has changed."),de=arguments[0]||null,U=arguments[1],oe=arguments[2],ie=arguments[3]||0,fe=null);let Pe,Oe,Be,ze,Ze,Xe,Ge,Ke,nt;const it=U.isCompressedTexture?U.mipmaps[ie]:U.image;fe!==null?(Pe=fe.max.x-fe.min.x,Oe=fe.max.y-fe.min.y,Be=fe.isBox3?fe.max.z-fe.min.z:1,ze=fe.min.x,Ze=fe.min.y,Xe=fe.isBox3?fe.min.z:0):(Pe=it.width,Oe=it.height,Be=it.depth||1,ze=0,Ze=0,Xe=0),de!==null?(Ge=de.x,Ke=de.y,nt=de.z):(Ge=0,Ke=0,nt=0);const yt=Te.convert(oe.format),Ye=Te.convert(oe.type);let He;oe.isData3DTexture?(F.setTexture3D(oe,0),He=A.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(F.setTexture2DArray(oe,0),He=A.TEXTURE_2D_ARRAY):(F.setTexture2D(oe,0),He=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,oe.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,oe.unpackAlignment);const bt=A.getParameter(A.UNPACK_ROW_LENGTH),Je=A.getParameter(A.UNPACK_IMAGE_HEIGHT),wt=A.getParameter(A.UNPACK_SKIP_PIXELS),Fn=A.getParameter(A.UNPACK_SKIP_ROWS),Et=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,it.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,it.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,ze),A.pixelStorei(A.UNPACK_SKIP_ROWS,Ze),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Xe);const qt=U.isDataArrayTexture||U.isData3DTexture,at=oe.isDataArrayTexture||oe.isData3DTexture;if(U.isRenderTargetTexture||U.isDepthTexture){const jt=le.get(U),Xn=le.get(oe),It=le.get(jt.__renderTarget),Dn=le.get(Xn.__renderTarget);W.bindFramebuffer(A.READ_FRAMEBUFFER,It.__webglFramebuffer),W.bindFramebuffer(A.DRAW_FRAMEBUFFER,Dn.__webglFramebuffer);for(let Un=0;Un<Be;Un++)qt&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,le.get(U).__webglTexture,ie,Xe+Un),U.isDepthTexture?(at&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,le.get(oe).__webglTexture,ie,nt+Un),A.blitFramebuffer(ze,Ze,Pe,Oe,Ge,Ke,Pe,Oe,A.DEPTH_BUFFER_BIT,A.NEAREST)):at?A.copyTexSubImage3D(He,ie,Ge,Ke,nt+Un,ze,Ze,Pe,Oe):A.copyTexSubImage2D(He,ie,Ge,Ke,nt+Un,ze,Ze,Pe,Oe);W.bindFramebuffer(A.READ_FRAMEBUFFER,null),W.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else at?U.isDataTexture||U.isData3DTexture?A.texSubImage3D(He,ie,Ge,Ke,nt,Pe,Oe,Be,yt,Ye,it.data):oe.isCompressedArrayTexture?A.compressedTexSubImage3D(He,ie,Ge,Ke,nt,Pe,Oe,Be,yt,it.data):A.texSubImage3D(He,ie,Ge,Ke,nt,Pe,Oe,Be,yt,Ye,it):U.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,ie,Ge,Ke,Pe,Oe,yt,Ye,it.data):U.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,ie,Ge,Ke,it.width,it.height,yt,it.data):A.texSubImage2D(A.TEXTURE_2D,ie,Ge,Ke,Pe,Oe,yt,Ye,it);A.pixelStorei(A.UNPACK_ROW_LENGTH,bt),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,Je),A.pixelStorei(A.UNPACK_SKIP_PIXELS,wt),A.pixelStorei(A.UNPACK_SKIP_ROWS,Fn),A.pixelStorei(A.UNPACK_SKIP_IMAGES,Et),ie===0&&oe.generateMipmaps&&A.generateMipmap(He),W.unbindTexture()},this.copyTextureToTexture3D=function(U,oe,fe=null,de=null,ie=0){return U.isTexture!==!0&&(br("WebGLRenderer: copyTextureToTexture3D function signature has changed."),fe=arguments[0]||null,de=arguments[1]||null,U=arguments[2],oe=arguments[3],ie=arguments[4]||0),br('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(U,oe,fe,de,ie)},this.initRenderTarget=function(U){le.get(U).__webglFramebuffer===void 0&&F.setupRenderTarget(U)},this.initTexture=function(U){U.isCubeTexture?F.setTextureCube(U,0):U.isData3DTexture?F.setTexture3D(U,0):U.isDataArrayTexture||U.isCompressedArrayTexture?F.setTexture2DArray(U,0):F.setTexture2D(U,0),W.unbindTexture()},this.resetState=function(){E=0,C=0,T=null,W.reset(),Ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}}class zs extends zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Y3 extends Pt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,r=this.getPoint(0),s=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),s+=i.distanceTo(r),t.push(s),r=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){const i=this.getLengths();let r=0;const s=i.length;let a;t?a=t:a=e*i[s-1];let o=0,l=s-1,c;for(;o<=l;)if(r=Math.floor(o+(l-o)/2),c=i[r]-a,c<0)o=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,i[r]===a)return r/(s-1);const u=i[r],p=i[r+1]-u,g=(a-u)/p;return(r+g)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);const a=this.getPoint(r),o=this.getPoint(s),l=t||(a.isVector2?new be:new ne);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){const i=new ne,r=[],s=[],a=[],o=new ne,l=new ht;for(let g=0;g<=e;g++){const x=g/e;r[g]=this.getTangentAt(x,new ne)}s[0]=new ne,a[0]=new ne;let c=Number.MAX_VALUE;const u=Math.abs(r[0].x),h=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),p<=c&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let g=1;g<=e;g++){if(s[g]=s[g-1].clone(),a[g]=a[g-1].clone(),o.crossVectors(r[g-1],r[g]),o.length()>Number.EPSILON){o.normalize();const x=Math.acos(Mt(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(l.makeRotationAxis(o,x))}a[g].crossVectors(r[g],s[g])}if(t===!0){let g=Math.acos(Mt(s[0].dot(s[e]),-1,1));g/=e,r[0].dot(o.crossVectors(s[0],s[e]))>0&&(g=-g);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],g*x)),a[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class ml extends fn{constructor(e=0,t=0,i=1,r=1,s=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new be){const i=t,r=Math.PI*2;let s=this.aEndAngle-this.aStartAngle;const a=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(a?s=0:s=r),this.aClockwise===!0&&!a&&(s===r?s=-r:s=s-r);const o=this.aStartAngle+e*s;let l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),p=l-this.aX,g=c-this.aY;l=p*u-g*h+this.aX,c=p*h+g*u+this.aY}return i.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class $3 extends ml{constructor(e,t,i,r,s,a){super(e,t,i,i,r,s,a),this.isArcCurve=!0,this.type="ArcCurve"}}function gl(){let n=0,e=0,t=0,i=0;function r(s,a,o,l){n=s,e=o,t=-3*s+3*a-2*o-l,i=2*s-2*a+o+l}return{initCatmullRom:function(s,a,o,l,c){r(a,o,c*(o-s),c*(l-a))},initNonuniformCatmullRom:function(s,a,o,l,c,u,h){let p=(a-s)/c-(o-s)/(c+u)+(o-a)/u,g=(o-a)/u-(l-a)/(u+h)+(l-o)/h;p*=u,g*=u,r(a,o,p,g)},calc:function(s){const a=s*s,o=a*s;return n+e*s+t*a+i*o}}}const xs=new ne,Ba=new gl,Ha=new gl,za=new gl;class du extends fn{constructor(e=[],t=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=r}getPoint(e,t=new ne){const i=t,r=this.points,s=r.length,a=(s-(this.closed?0:1))*e;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:l===0&&o===s-1&&(o=s-2,l=1);let c,u;this.closed||o>0?c=r[(o-1)%s]:(xs.subVectors(r[0],r[1]).add(r[0]),c=xs);const h=r[o%s],p=r[(o+1)%s];if(this.closed||o+2<s?u=r[(o+2)%s]:(xs.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=xs),this.curveType==="centripetal"||this.curveType==="chordal"){const g=this.curveType==="chordal"?.5:.25;let x=Math.pow(c.distanceToSquared(h),g),v=Math.pow(h.distanceToSquared(p),g),m=Math.pow(p.distanceToSquared(u),g);v<1e-4&&(v=1),x<1e-4&&(x=v),m<1e-4&&(m=v),Ba.initNonuniformCatmullRom(c.x,h.x,p.x,u.x,x,v,m),Ha.initNonuniformCatmullRom(c.y,h.y,p.y,u.y,x,v,m),za.initNonuniformCatmullRom(c.z,h.z,p.z,u.z,x,v,m)}else this.curveType==="catmullrom"&&(Ba.initCatmullRom(c.x,h.x,p.x,u.x,this.tension),Ha.initCatmullRom(c.y,h.y,p.y,u.y,this.tension),za.initCatmullRom(c.z,h.z,p.z,u.z,this.tension));return i.set(Ba.calc(l),Ha.calc(l),za.calc(l)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new ne().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function Uc(n,e,t,i,r){const s=(i-e)*.5,a=(r-t)*.5,o=n*n,l=n*o;return(2*t-2*i+s+a)*l+(-3*t+3*i-2*s-a)*o+s*n+t}function K3(n,e){const t=1-n;return t*t*e}function J3(n,e){return 2*(1-n)*n*e}function Q3(n,e){return n*n*e}function Tr(n,e,t,i){return K3(n,e)+J3(n,t)+Q3(n,i)}function eg(n,e){const t=1-n;return t*t*t*e}function tg(n,e){const t=1-n;return 3*t*t*n*e}function ng(n,e){return 3*(1-n)*n*n*e}function ig(n,e){return n*n*n*e}function Rr(n,e,t,i,r){return eg(n,e)+tg(n,t)+ng(n,i)+ig(n,r)}class hu extends fn{constructor(e=new be,t=new be,i=new be,r=new be){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new be){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Rr(e,r.x,s.x,a.x,o.x),Rr(e,r.y,s.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class rg extends fn{constructor(e=new ne,t=new ne,i=new ne,r=new ne){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=r}getPoint(e,t=new ne){const i=t,r=this.v0,s=this.v1,a=this.v2,o=this.v3;return i.set(Rr(e,r.x,s.x,a.x,o.x),Rr(e,r.y,s.y,a.y,o.y),Rr(e,r.z,s.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class fu extends fn{constructor(e=new be,t=new be){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new be){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new be){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class pu extends fn{constructor(e=new ne,t=new ne){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new ne){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class mu extends fn{constructor(e=new be,t=new be,i=new be){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new be){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Tr(e,r.x,s.x,a.x),Tr(e,r.y,s.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class gu extends fn{constructor(e=new ne,t=new ne,i=new ne){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new ne){const i=t,r=this.v0,s=this.v1,a=this.v2;return i.set(Tr(e,r.x,s.x,a.x),Tr(e,r.y,s.y,a.y),Tr(e,r.z,s.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class xu extends fn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new be){const i=t,r=this.points,s=(r.length-1)*e,a=Math.floor(s),o=s-a,l=r[a===0?a:a-1],c=r[a],u=r[a>r.length-2?r.length-1:a+1],h=r[a>r.length-3?r.length-1:a+2];return i.set(Uc(o,l.x,c.x,u.x,h.x),Uc(o,l.y,c.y,u.y,h.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const r=e.points[t];this.points.push(new be().fromArray(r))}return this}}var Vs=Object.freeze({__proto__:null,ArcCurve:$3,CatmullRomCurve3:du,CubicBezierCurve:hu,CubicBezierCurve3:rg,EllipseCurve:ml,LineCurve:fu,LineCurve3:pu,QuadraticBezierCurve:mu,QuadraticBezierCurve3:gu,SplineCurve:xu});class vu extends fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Vs[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),r=this.getCurveLengths();let s=0;for(;s<r.length;){if(r[s]>=i){const a=r[s]-i,o=this.curves[s],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}s++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,r=this.curves.length;i<r;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let r=0,s=this.curves;r<s.length;r++){const a=s[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){const u=l[c];i&&i.equals(u)||(t.push(u),i=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const r=e.curves[t];this.curves.push(new Vs[r.type]().fromJSON(r))}return this}}class pi extends vu{constructor(e){super(),this.type="Path",this.currentPoint=new be,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new fu(this.currentPoint.clone(),new be(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,r){const s=new mu(this.currentPoint.clone(),new be(e,t),new be(i,r));return this.curves.push(s),this.currentPoint.set(i,r),this}bezierCurveTo(e,t,i,r,s,a){const o=new hu(this.currentPoint.clone(),new be(e,t),new be(i,r),new be(s,a));return this.curves.push(o),this.currentPoint.set(s,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new xu(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,r,s,a){const o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,i,r,s,a),this}absarc(e,t,i,r,s,a){return this.absellipse(e,t,i,i,r,s,a),this}ellipse(e,t,i,r,s,a,o,l){const c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,i,r,s,a,o,l),this}absellipse(e,t,i,r,s,a,o,l){const c=new ml(e,t,i,r,s,a,o,l);if(this.curves.length>0){const h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);const u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class $s extends Gt{constructor(e=[new be(0,-.5),new be(.5,0),new be(0,.5)],t=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:i,phiLength:r},t=Math.floor(t),r=Mt(r,0,Math.PI*2);const s=[],a=[],o=[],l=[],c=[],u=1/t,h=new ne,p=new be,g=new ne,x=new ne,v=new ne;let m=0,f=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:m=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,g.x=f*1,g.y=-m,g.z=f*0,v.copy(g),g.normalize(),l.push(g.x,g.y,g.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[M+1].x-e[M].x,f=e[M+1].y-e[M].y,g.x=f*1,g.y=-m,g.z=f*0,x.copy(g),g.x+=v.x,g.y+=v.y,g.z+=v.z,g.normalize(),l.push(g.x,g.y,g.z),v.copy(x)}for(let M=0;M<=t;M++){const _=i+M*u*r,y=Math.sin(_),L=Math.cos(_);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*y,h.y=e[E].y,h.z=e[E].x*L,a.push(h.x,h.y,h.z),p.x=M/t,p.y=E/(e.length-1),o.push(p.x,p.y);const C=l[3*E+0]*y,T=l[3*E+1],S=l[3*E+0]*L;c.push(C,T,S)}}for(let M=0;M<t;M++)for(let _=0;_<e.length-1;_++){const y=_+M*e.length,L=y,E=y+e.length,C=y+e.length+1,T=y+1;s.push(L,E,T),s.push(C,T,E)}this.setIndex(s),this.setAttribute("position",new ft(a,3)),this.setAttribute("uv",new ft(o,2)),this.setAttribute("normal",new ft(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $s(e.points,e.segments,e.phiStart,e.phiLength)}}class Ks extends Gt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],h=[],p=[],g=[];let x=0;const v=[],m=i/2;let f=0;M(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(p,3)),this.setAttribute("uv",new ft(g,2));function M(){const y=new ne,L=new ne;let E=0;const C=(t-e)/i;for(let T=0;T<=s;T++){const S=[],w=T/s,k=w*(t-e)+e;for(let B=0;B<=r;B++){const j=B/r,X=j*l+o,Y=Math.sin(X),q=Math.cos(X);L.x=k*Y,L.y=-w*i+m,L.z=k*q,h.push(L.x,L.y,L.z),y.set(Y,C,q).normalize(),p.push(y.x,y.y,y.z),g.push(j,1-w),S.push(x++)}v.push(S)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){const w=v[S][T],k=v[S+1][T],B=v[S+1][T+1],j=v[S][T+1];(e>0||S!==0)&&(u.push(w,k,j),E+=3),(t>0||S!==s-1)&&(u.push(k,B,j),E+=3)}c.addGroup(f,E,0),f+=E}function _(y){const L=x,E=new be,C=new ne;let T=0;const S=y===!0?e:t,w=y===!0?1:-1;for(let B=1;B<=r;B++)h.push(0,m*w,0),p.push(0,w,0),g.push(.5,.5),x++;const k=x;for(let B=0;B<=r;B++){const X=B/r*l+o,Y=Math.cos(X),q=Math.sin(X);C.x=S*q,C.y=m*w,C.z=S*Y,h.push(C.x,C.y,C.z),p.push(0,w,0),E.x=Y*.5+.5,E.y=q*.5*w+.5,g.push(E.x,E.y),x++}for(let B=0;B<r;B++){const j=L+B,X=k+B;y===!0?u.push(X,X+1,j):u.push(X+1,X,j),T+=3}c.addGroup(f,T,y===!0?1:2),f+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ks(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class hn extends pi{constructor(e){super(e),this.uuid=rr(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,r=this.holes.length;i<r;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const r=e.holes[t];this.holes.push(new pi().fromJSON(r))}return this}}const sg={triangulate:function(n,e,t=2){const i=e&&e.length,r=i?e[0]*t:n.length;let s=_u(n,0,r,t,!0);const a=[];if(!s||s.next===s.prev)return a;let o,l,c,u,h,p,g;if(i&&(s=ug(n,e,s,t)),n.length>80*t){o=c=n[0],l=u=n[1];for(let x=t;x<r;x+=t)h=n[x],p=n[x+1],h<o&&(o=h),p<l&&(l=p),h>c&&(c=h),p>u&&(u=p);g=Math.max(c-o,u-l),g=g!==0?32767/g:0}return Fr(s,a,t,o,l,g,0),a}};function _u(n,e,t,i,r){let s,a;if(r===Mg(n,e,t,i)>0)for(s=e;s<t;s+=i)a=kc(s,n[s],n[s+1],a);else for(s=t-i;s>=e;s-=i)a=kc(s,n[s],n[s+1],a);return a&&Js(a,a.next)&&(Ur(a),a=a.next),a}function Mi(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Js(t,t.next)||ct(t.prev,t,t.next)===0)){if(Ur(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Fr(n,e,t,i,r,s,a){if(!n)return;!a&&s&&mg(n,i,r,s);let o=n,l,c;for(;n.prev!==n.next;){if(l=n.prev,c=n.next,s?og(n,i,r,s):ag(n)){e.push(l.i/t|0),e.push(n.i/t|0),e.push(c.i/t|0),Ur(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=lg(Mi(n),e,t),Fr(n,e,t,i,r,s,2)):a===2&&cg(n,e,t,i,r,s):Fr(Mi(n),e,t,i,r,s,1);break}}}function ag(n){const e=n.prev,t=n,i=n.next;if(ct(e,t,i)>=0)return!1;const r=e.x,s=t.x,a=i.x,o=e.y,l=t.y,c=i.y,u=r<s?r<a?r:a:s<a?s:a,h=o<l?o<c?o:c:l<c?l:c,p=r>s?r>a?r:a:s>a?s:a,g=o>l?o>c?o:c:l>c?l:c;let x=i.next;for(;x!==e;){if(x.x>=u&&x.x<=p&&x.y>=h&&x.y<=g&&Wi(r,o,s,l,a,c,x.x,x.y)&&ct(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function og(n,e,t,i){const r=n.prev,s=n,a=n.next;if(ct(r,s,a)>=0)return!1;const o=r.x,l=s.x,c=a.x,u=r.y,h=s.y,p=a.y,g=o<l?o<c?o:c:l<c?l:c,x=u<h?u<p?u:p:h<p?h:p,v=o>l?o>c?o:c:l>c?l:c,m=u>h?u>p?u:p:h>p?h:p,f=Zo(g,x,e,t,i),M=Zo(v,m,e,t,i);let _=n.prevZ,y=n.nextZ;for(;_&&_.z>=f&&y&&y.z<=M;){if(_.x>=g&&_.x<=v&&_.y>=x&&_.y<=m&&_!==r&&_!==a&&Wi(o,u,l,h,c,p,_.x,_.y)&&ct(_.prev,_,_.next)>=0||(_=_.prevZ,y.x>=g&&y.x<=v&&y.y>=x&&y.y<=m&&y!==r&&y!==a&&Wi(o,u,l,h,c,p,y.x,y.y)&&ct(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;_&&_.z>=f;){if(_.x>=g&&_.x<=v&&_.y>=x&&_.y<=m&&_!==r&&_!==a&&Wi(o,u,l,h,c,p,_.x,_.y)&&ct(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;y&&y.z<=M;){if(y.x>=g&&y.x<=v&&y.y>=x&&y.y<=m&&y!==r&&y!==a&&Wi(o,u,l,h,c,p,y.x,y.y)&&ct(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function lg(n,e,t){let i=n;do{const r=i.prev,s=i.next.next;!Js(r,s)&&yu(r,i,i.next,s)&&Dr(r,s)&&Dr(s,r)&&(e.push(r.i/t|0),e.push(i.i/t|0),e.push(s.i/t|0),Ur(i),Ur(i.next),i=n=s),i=i.next}while(i!==n);return Mi(i)}function cg(n,e,t,i,r,s){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&vg(a,o)){let l=Mu(a,o);a=Mi(a,a.next),l=Mi(l,l.next),Fr(a,e,t,i,r,s,0),Fr(l,e,t,i,r,s,0);return}o=o.next}a=a.next}while(a!==n)}function ug(n,e,t,i){const r=[];let s,a,o,l,c;for(s=0,a=e.length;s<a;s++)o=e[s]*i,l=s<a-1?e[s+1]*i:n.length,c=_u(n,o,l,i,!1),c===c.next&&(c.steiner=!0),r.push(xg(c));for(r.sort(dg),s=0;s<r.length;s++)t=hg(r[s],t);return t}function dg(n,e){return n.x-e.x}function hg(n,e){const t=fg(n,e);if(!t)return e;const i=Mu(t,n);return Mi(i,i.next),Mi(t,t.next)}function fg(n,e){let t=e,i=-1/0,r;const s=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){const p=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(p<=s&&p>i&&(i=p,r=t.x<t.next.x?t:t.next,p===s))return r}t=t.next}while(t!==e);if(!r)return null;const o=r,l=r.x,c=r.y;let u=1/0,h;t=r;do s>=t.x&&t.x>=l&&s!==t.x&&Wi(a<c?s:i,a,l,c,a<c?i:s,a,t.x,t.y)&&(h=Math.abs(a-t.y)/(s-t.x),Dr(t,n)&&(h<u||h===u&&(t.x>r.x||t.x===r.x&&pg(r,t)))&&(r=t,u=h)),t=t.next;while(t!==o);return r}function pg(n,e){return ct(n.prev,n,e.prev)<0&&ct(e.next,n,n.next)<0}function mg(n,e,t,i){let r=n;do r.z===0&&(r.z=Zo(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,gg(r)}function gg(n){let e,t,i,r,s,a,o,l,c=1;do{for(t=n,n=null,s=null,a=0;t;){for(a++,i=t,o=0,e=0;e<c&&(o++,i=i.nextZ,!!i);e++);for(l=c;o>0||l>0&&i;)o!==0&&(l===0||!i||t.z<=i.z)?(r=t,t=t.nextZ,o--):(r=i,i=i.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;t=i}s.nextZ=null,c*=2}while(a>1);return n}function Zo(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function xg(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Wi(n,e,t,i,r,s,a,o){return(r-a)*(e-o)>=(n-a)*(s-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(s-o)>=(r-a)*(i-o)}function vg(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!_g(n,e)&&(Dr(n,e)&&Dr(e,n)&&yg(n,e)&&(ct(n.prev,n,e.prev)||ct(n,e.prev,e))||Js(n,e)&&ct(n.prev,n,n.next)>0&&ct(e.prev,e,e.next)>0)}function ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Js(n,e){return n.x===e.x&&n.y===e.y}function yu(n,e,t,i){const r=_s(ct(n,e,t)),s=_s(ct(n,e,i)),a=_s(ct(t,i,n)),o=_s(ct(t,i,e));return!!(r!==s&&a!==o||r===0&&vs(n,t,e)||s===0&&vs(n,i,e)||a===0&&vs(t,n,i)||o===0&&vs(t,e,i))}function vs(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function _s(n){return n>0?1:n<0?-1:0}function _g(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&yu(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Dr(n,e){return ct(n.prev,n,n.next)<0?ct(n,e,n.next)>=0&&ct(n,n.prev,e)>=0:ct(n,e,n.prev)<0||ct(n,n.next,e)<0}function yg(n,e){let t=n,i=!1;const r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Mu(n,e){const t=new qo(n.i,n.x,n.y),i=new qo(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function kc(n,e,t,i){const r=new qo(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function Ur(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function qo(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Mg(n,e,t,i){let r=0;for(let s=e,a=t-i;s<t;s+=i)r+=(n[a]-n[s])*(n[s+1]+n[a+1]),a=s;return r}class mi{static area(e){const t=e.length;let i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return mi.area(e)<0}static triangulateShape(e,t){const i=[],r=[],s=[];Oc(e),Bc(i,e);let a=e.length;t.forEach(Oc);for(let l=0;l<t.length;l++)r.push(a),a+=t[l].length,Bc(i,t[l]);const o=sg.triangulate(i,r);for(let l=0;l<o.length;l+=3)s.push(o.slice(l,l+3));return s}}function Oc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Bc(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class lr extends Gt{constructor(e=new hn([new be(.5,.5),new be(-.5,.5),new be(-.5,-.5),new be(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,r=[],s=[];for(let o=0,l=e.length;o<l;o++){const c=e[o];a(c)}this.setAttribute("position",new ft(r,3)),this.setAttribute("uv",new ft(s,2)),this.computeVertexNormals();function a(o){const l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1;let p=t.bevelEnabled!==void 0?t.bevelEnabled:!0,g=t.bevelThickness!==void 0?t.bevelThickness:.2,x=t.bevelSize!==void 0?t.bevelSize:g-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const f=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:Sg;let _,y=!1,L,E,C,T;f&&(_=f.getSpacedPoints(u),y=!0,p=!1,L=f.computeFrenetFrames(u,!1),E=new ne,C=new ne,T=new ne),p||(m=0,g=0,x=0,v=0);const S=o.extractPoints(c);let w=S.shape;const k=S.holes;if(!mi.isClockWise(w)){w=w.reverse();for(let N=0,Z=k.length;N<Z;N++){const A=k[N];mi.isClockWise(A)&&(k[N]=A.reverse())}}const j=mi.triangulateShape(w,k),X=w;for(let N=0,Z=k.length;N<Z;N++){const A=k[N];w=w.concat(A)}function Y(N,Z,A){return Z||console.error("THREE.ExtrudeGeometry: vec does not exist"),N.clone().addScaledVector(Z,A)}const q=w.length,J=j.length;function I(N,Z,A){let ee,te,ce;const W=N.x-Z.x,H=N.y-Z.y,le=A.x-N.x,F=A.y-N.y,R=W*W+H*H,ae=W*F-H*le;if(Math.abs(ae)>Number.EPSILON){const he=Math.sqrt(R),ve=Math.sqrt(le*le+F*F),ge=Z.x-H/he,Fe=Z.y+W/he,Le=A.x-F/ve,Ie=A.y+le/ve,qe=((Le-ge)*F-(Ie-Fe)*le)/(W*F-H*le);ee=ge+W*qe-N.x,te=Fe+H*qe-N.y;const Ae=ee*ee+te*te;if(Ae<=2)return new be(ee,te);ce=Math.sqrt(Ae/2)}else{let he=!1;W>Number.EPSILON?le>Number.EPSILON&&(he=!0):W<-Number.EPSILON?le<-Number.EPSILON&&(he=!0):Math.sign(H)===Math.sign(F)&&(he=!0),he?(ee=-H,te=W,ce=Math.sqrt(R)):(ee=W,te=H,ce=Math.sqrt(R/2))}return new be(ee/ce,te/ce)}const se=[];for(let N=0,Z=X.length,A=Z-1,ee=N+1;N<Z;N++,A++,ee++)A===Z&&(A=0),ee===Z&&(ee=0),se[N]=I(X[N],X[A],X[ee]);const me=[];let Q,pe=se.concat();for(let N=0,Z=k.length;N<Z;N++){const A=k[N];Q=[];for(let ee=0,te=A.length,ce=te-1,W=ee+1;ee<te;ee++,ce++,W++)ce===te&&(ce=0),W===te&&(W=0),Q[ee]=I(A[ee],A[ce],A[W]);me.push(Q),pe=pe.concat(Q)}for(let N=0;N<m;N++){const Z=N/m,A=g*Math.cos(Z*Math.PI/2),ee=x*Math.sin(Z*Math.PI/2)+v;for(let te=0,ce=X.length;te<ce;te++){const W=Y(X[te],se[te],ee);P(W.x,W.y,-A)}for(let te=0,ce=k.length;te<ce;te++){const W=k[te];Q=me[te];for(let H=0,le=W.length;H<le;H++){const F=Y(W[H],Q[H],ee);P(F.x,F.y,-A)}}}const Ee=x+v;for(let N=0;N<q;N++){const Z=p?Y(w[N],pe[N],Ee):w[N];y?(C.copy(L.normals[0]).multiplyScalar(Z.x),E.copy(L.binormals[0]).multiplyScalar(Z.y),T.copy(_[0]).add(C).add(E),P(T.x,T.y,T.z)):P(Z.x,Z.y,0)}for(let N=1;N<=u;N++)for(let Z=0;Z<q;Z++){const A=p?Y(w[Z],pe[Z],Ee):w[Z];y?(C.copy(L.normals[N]).multiplyScalar(A.x),E.copy(L.binormals[N]).multiplyScalar(A.y),T.copy(_[N]).add(C).add(E),P(T.x,T.y,T.z)):P(A.x,A.y,h/u*N)}for(let N=m-1;N>=0;N--){const Z=N/m,A=g*Math.cos(Z*Math.PI/2),ee=x*Math.sin(Z*Math.PI/2)+v;for(let te=0,ce=X.length;te<ce;te++){const W=Y(X[te],se[te],ee);P(W.x,W.y,h+A)}for(let te=0,ce=k.length;te<ce;te++){const W=k[te];Q=me[te];for(let H=0,le=W.length;H<le;H++){const F=Y(W[H],Q[H],ee);y?P(F.x,F.y+_[u-1].y,_[u-1].x+A):P(F.x,F.y,h+A)}}}V(),z();function V(){const N=r.length/3;if(p){let Z=0,A=q*Z;for(let ee=0;ee<J;ee++){const te=j[ee];re(te[2]+A,te[1]+A,te[0]+A)}Z=u+m*2,A=q*Z;for(let ee=0;ee<J;ee++){const te=j[ee];re(te[0]+A,te[1]+A,te[2]+A)}}else{for(let Z=0;Z<J;Z++){const A=j[Z];re(A[2],A[1],A[0])}for(let Z=0;Z<J;Z++){const A=j[Z];re(A[0]+q*u,A[1]+q*u,A[2]+q*u)}}i.addGroup(N,r.length/3-N,0)}function z(){const N=r.length/3;let Z=0;D(X,Z),Z+=X.length;for(let A=0,ee=k.length;A<ee;A++){const te=k[A];D(te,Z),Z+=te.length}i.addGroup(N,r.length/3-N,1)}function D(N,Z){let A=N.length;for(;--A>=0;){const ee=A;let te=A-1;te<0&&(te=N.length-1);for(let ce=0,W=u+m*2;ce<W;ce++){const H=q*ce,le=q*(ce+1),F=Z+ee+H,R=Z+te+H,ae=Z+te+le,he=Z+ee+le;xe(F,R,ae,he)}}}function P(N,Z,A){l.push(N),l.push(Z),l.push(A)}function re(N,Z,A){G(N),G(Z),G(A);const ee=r.length/3,te=M.generateTopUV(i,r,ee-3,ee-2,ee-1);O(te[0]),O(te[1]),O(te[2])}function xe(N,Z,A,ee){G(N),G(Z),G(ee),G(Z),G(A),G(ee);const te=r.length/3,ce=M.generateSideWallUV(i,r,te-6,te-3,te-2,te-1);O(ce[0]),O(ce[1]),O(ce[3]),O(ce[1]),O(ce[2]),O(ce[3])}function G(N){r.push(l[N*3+0]),r.push(l[N*3+1]),r.push(l[N*3+2])}function O(N){s.push(N.x),s.push(N.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return bg(t,i,e)}static fromJSON(e,t){const i=[];for(let s=0,a=e.shapes.length;s<a;s++){const o=t[e.shapes[s]];i.push(o)}const r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Vs[r.type]().fromJSON(r)),new lr(i,e.options)}}const Sg={generateTopUV:function(n,e,t,i,r){const s=e[t*3],a=e[t*3+1],o=e[i*3],l=e[i*3+1],c=e[r*3],u=e[r*3+1];return[new be(s,a),new be(o,l),new be(c,u)]},generateSideWallUV:function(n,e,t,i,r,s){const a=e[t*3],o=e[t*3+1],l=e[t*3+2],c=e[i*3],u=e[i*3+1],h=e[i*3+2],p=e[r*3],g=e[r*3+1],x=e[r*3+2],v=e[s*3],m=e[s*3+1],f=e[s*3+2];return Math.abs(o-u)<Math.abs(a-c)?[new be(a,1-l),new be(c,1-h),new be(p,1-x),new be(v,1-f)]:[new be(o,1-l),new be(u,1-h),new be(g,1-x),new be(m,1-f)]}};function bg(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,r=n.length;i<r;i++){const s=n[i];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class Qs extends Gt{constructor(e=new gu(new ne(-1,-1,0),new ne(-1,1,0),new ne(1,1,0)),t=64,i=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:i,radialSegments:r,closed:s};const a=e.computeFrenetFrames(t,s);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;const o=new ne,l=new ne,c=new be;let u=new ne;const h=[],p=[],g=[],x=[];v(),this.setIndex(x),this.setAttribute("position",new ft(h,3)),this.setAttribute("normal",new ft(p,3)),this.setAttribute("uv",new ft(g,2));function v(){for(let _=0;_<t;_++)m(_);m(s===!1?t:0),M(),f()}function m(_){u=e.getPointAt(_/t,u);const y=a.normals[_],L=a.binormals[_];for(let E=0;E<=r;E++){const C=E/r*Math.PI*2,T=Math.sin(C),S=-Math.cos(C);l.x=S*y.x+T*L.x,l.y=S*y.y+T*L.y,l.z=S*y.z+T*L.z,l.normalize(),p.push(l.x,l.y,l.z),o.x=u.x+i*l.x,o.y=u.y+i*l.y,o.z=u.z+i*l.z,h.push(o.x,o.y,o.z)}}function f(){for(let _=1;_<=t;_++)for(let y=1;y<=r;y++){const L=(r+1)*(_-1)+(y-1),E=(r+1)*_+(y-1),C=(r+1)*_+y,T=(r+1)*(_-1)+y;x.push(L,E,T),x.push(E,C,T)}}function M(){for(let _=0;_<=t;_++)for(let y=0;y<=r;y++)c.x=_/t,c.y=y/r,g.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new Qs(new Vs[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}}const Hc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class wg{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){const h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,p=c.length;h<p;h+=2){const g=c[h],x=c[h+1];if(g.global&&(g.lastIndex=0),g.test(u))return x}return null}}}const Eg=new wg;class xl{constructor(e){this.manager=e!==void 0?e:Eg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}xl.DEFAULT_MATERIAL_NAME="__DEFAULT";const _n={};class Ag extends Error{constructor(e,t){super(e),this.response=t}}class Cg extends xl{constructor(e){super(e)}load(e,t,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=Hc.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(_n[e]!==void 0){_n[e].push({onLoad:t,onProgress:i,onError:r});return}_n[e]=[],_n[e].push({onLoad:t,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const u=_n[e],h=c.body.getReader(),p=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),g=p?parseInt(p):0,x=g!==0;let v=0;const m=new ReadableStream({start(f){M();function M(){h.read().then(({done:_,value:y})=>{if(_)f.close();else{v+=y.byteLength;const L=new ProgressEvent("progress",{lengthComputable:x,loaded:v,total:g});for(let E=0,C=u.length;E<C;E++){const T=u[E];T.onProgress&&T.onProgress(L)}f.enqueue(y),M()}},_=>{f.error(_)})}}});return new Response(m)}else throw new Ag(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,o));case"json":return c.json();default:if(o===void 0)return c.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),p=h&&h[1]?h[1].toLowerCase():void 0,g=new TextDecoder(p);return c.arrayBuffer().then(x=>g.decode(x))}}}).then(c=>{Hc.add(e,c);const u=_n[e];delete _n[e];for(let h=0,p=u.length;h<p;h++){const g=u[h];g.onLoad&&g.onLoad(c)}}).catch(c=>{const u=_n[e];if(u===void 0)throw this.manager.itemError(e),c;delete _n[e];for(let h=0,p=u.length;h<p;h++){const g=u[h];g.onError&&g.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}}const zc=new be;class Su{constructor(e=new be(1/0,1/0),t=new be(-1/0,-1/0)){this.isBox2=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=zc.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(e){return this.isEmpty()?e.set(0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,zc).distanceTo(e)}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}class ni{constructor(){this.type="ShapePath",this.color=new st,this.subPaths=[],this.currentPath=null}moveTo(e,t){return this.currentPath=new pi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(e,t),this}lineTo(e,t){return this.currentPath.lineTo(e,t),this}quadraticCurveTo(e,t,i,r){return this.currentPath.quadraticCurveTo(e,t,i,r),this}bezierCurveTo(e,t,i,r,s,a){return this.currentPath.bezierCurveTo(e,t,i,r,s,a),this}splineThru(e){return this.currentPath.splineThru(e),this}toShapes(e){function t(f){const M=[];for(let _=0,y=f.length;_<y;_++){const L=f[_],E=new hn;E.curves=L.curves,M.push(E)}return M}function i(f,M){const _=M.length;let y=!1;for(let L=_-1,E=0;E<_;L=E++){let C=M[L],T=M[E],S=T.x-C.x,w=T.y-C.y;if(Math.abs(w)>Number.EPSILON){if(w<0&&(C=M[E],S=-S,T=M[L],w=-w),f.y<C.y||f.y>T.y)continue;if(f.y===C.y){if(f.x===C.x)return!0}else{const k=w*(f.x-C.x)-S*(f.y-C.y);if(k===0)return!0;if(k<0)continue;y=!y}}else{if(f.y!==C.y)continue;if(T.x<=f.x&&f.x<=C.x||C.x<=f.x&&f.x<=T.x)return!0}}return y}const r=mi.isClockWise,s=this.subPaths;if(s.length===0)return[];let a,o,l;const c=[];if(s.length===1)return o=s[0],l=new hn,l.curves=o.curves,c.push(l),c;let u=!r(s[0].getPoints());u=e?!u:u;const h=[],p=[];let g=[],x=0,v;p[x]=void 0,g[x]=[];for(let f=0,M=s.length;f<M;f++)o=s[f],v=o.getPoints(),a=r(v),a=e?!a:a,a?(!u&&p[x]&&x++,p[x]={s:new hn,p:v},p[x].s.curves=o.curves,u&&x++,g[x]=[]):g[x].push({h:o,p:v[0]});if(!p[0])return t(s);if(p.length>1){let f=!1,M=0;for(let _=0,y=p.length;_<y;_++)h[_]=[];for(let _=0,y=p.length;_<y;_++){const L=g[_];for(let E=0;E<L.length;E++){const C=L[E];let T=!0;for(let S=0;S<p.length;S++)i(C.p,p[S].p)&&(_!==S&&M++,T?(T=!1,h[S].push(C)):f=!0);T&&h[_].push(C)}}M>0&&f===!1&&(g=h)}let m;for(let f=0,M=p.length;f<M;f++){l=p[f].s,c.push(l),m=g[f];for(let _=0,y=m.length;_<y;_++)l.holes.push(m[_].h)}return c}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:sl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=sl);const Tg=Bt;class kr extends xl{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit="px"}load(e,t,i,r){const s=this,a=new Cg(s.manager);a.setPath(s.path),a.setRequestHeader(s.requestHeader),a.setWithCredentials(s.withCredentials),a.load(e,function(o){try{t(s.parse(o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}parse(e){const t=this;function i(V,z){if(V.nodeType!==1)return;const D=y(V);let P=!1,re=null;switch(V.nodeName){case"svg":z=x(V,z);break;case"style":s(V);break;case"g":z=x(V,z);break;case"path":z=x(V,z),V.hasAttribute("d")&&(re=r(V));break;case"rect":z=x(V,z),re=l(V);break;case"polygon":z=x(V,z),re=c(V);break;case"polyline":z=x(V,z),re=u(V);break;case"circle":z=x(V,z),re=h(V);break;case"ellipse":z=x(V,z),re=p(V);break;case"line":z=x(V,z),re=g(V);break;case"defs":P=!0;break;case"use":z=x(V,z);const O=(V.getAttributeNS("http://www.w3.org/1999/xlink","href")||"").substring(1),N=V.viewportElement.getElementById(O);N?i(N,z):console.warn("SVGLoader: 'use node' references non-existent node id: "+O);break}re&&(z.fill!==void 0&&z.fill!=="none"&&re.color.setStyle(z.fill,Tg),E(re,Q),B.push(re),re.userData={node:V,style:z});const xe=V.childNodes;for(let G=0;G<xe.length;G++){const O=xe[G];P&&O.nodeName!=="style"&&O.nodeName!=="defs"||i(O,z)}D&&(X.pop(),X.length>0?Q.copy(X[X.length-1]):Q.identity())}function r(V){const z=new ni,D=new be,P=new be,re=new be;let xe=!0,G=!1;const O=V.getAttribute("d");if(O===""||O==="none")return null;const N=O.match(/[a-df-z][^a-df-z]*/ig);for(let Z=0,A=N.length;Z<A;Z++){const ee=N[Z],te=ee.charAt(0),ce=ee.slice(1).trim();xe===!0&&(G=!0,xe=!1);let W;switch(te){case"M":W=m(ce);for(let H=0,le=W.length;H<le;H+=2)D.x=W[H+0],D.y=W[H+1],P.x=D.x,P.y=D.y,H===0?z.moveTo(D.x,D.y):z.lineTo(D.x,D.y),H===0&&re.copy(D);break;case"H":W=m(ce);for(let H=0,le=W.length;H<le;H++)D.x=W[H],P.x=D.x,P.y=D.y,z.lineTo(D.x,D.y),H===0&&G===!0&&re.copy(D);break;case"V":W=m(ce);for(let H=0,le=W.length;H<le;H++)D.y=W[H],P.x=D.x,P.y=D.y,z.lineTo(D.x,D.y),H===0&&G===!0&&re.copy(D);break;case"L":W=m(ce);for(let H=0,le=W.length;H<le;H+=2)D.x=W[H+0],D.y=W[H+1],P.x=D.x,P.y=D.y,z.lineTo(D.x,D.y),H===0&&G===!0&&re.copy(D);break;case"C":W=m(ce);for(let H=0,le=W.length;H<le;H+=6)z.bezierCurveTo(W[H+0],W[H+1],W[H+2],W[H+3],W[H+4],W[H+5]),P.x=W[H+2],P.y=W[H+3],D.x=W[H+4],D.y=W[H+5],H===0&&G===!0&&re.copy(D);break;case"S":W=m(ce);for(let H=0,le=W.length;H<le;H+=4)z.bezierCurveTo(v(D.x,P.x),v(D.y,P.y),W[H+0],W[H+1],W[H+2],W[H+3]),P.x=W[H+0],P.y=W[H+1],D.x=W[H+2],D.y=W[H+3],H===0&&G===!0&&re.copy(D);break;case"Q":W=m(ce);for(let H=0,le=W.length;H<le;H+=4)z.quadraticCurveTo(W[H+0],W[H+1],W[H+2],W[H+3]),P.x=W[H+0],P.y=W[H+1],D.x=W[H+2],D.y=W[H+3],H===0&&G===!0&&re.copy(D);break;case"T":W=m(ce);for(let H=0,le=W.length;H<le;H+=2){const F=v(D.x,P.x),R=v(D.y,P.y);z.quadraticCurveTo(F,R,W[H+0],W[H+1]),P.x=F,P.y=R,D.x=W[H+0],D.y=W[H+1],H===0&&G===!0&&re.copy(D)}break;case"A":W=m(ce,[3,4],7);for(let H=0,le=W.length;H<le;H+=7){if(W[H+5]==D.x&&W[H+6]==D.y)continue;const F=D.clone();D.x=W[H+5],D.y=W[H+6],P.x=D.x,P.y=D.y,a(z,W[H],W[H+1],W[H+2],W[H+3],W[H+4],F,D),H===0&&G===!0&&re.copy(D)}break;case"m":W=m(ce);for(let H=0,le=W.length;H<le;H+=2)D.x+=W[H+0],D.y+=W[H+1],P.x=D.x,P.y=D.y,H===0?z.moveTo(D.x,D.y):z.lineTo(D.x,D.y),H===0&&re.copy(D);break;case"h":W=m(ce);for(let H=0,le=W.length;H<le;H++)D.x+=W[H],P.x=D.x,P.y=D.y,z.lineTo(D.x,D.y),H===0&&G===!0&&re.copy(D);break;case"v":W=m(ce);for(let H=0,le=W.length;H<le;H++)D.y+=W[H],P.x=D.x,P.y=D.y,z.lineTo(D.x,D.y),H===0&&G===!0&&re.copy(D);break;case"l":W=m(ce);for(let H=0,le=W.length;H<le;H+=2)D.x+=W[H+0],D.y+=W[H+1],P.x=D.x,P.y=D.y,z.lineTo(D.x,D.y),H===0&&G===!0&&re.copy(D);break;case"c":W=m(ce);for(let H=0,le=W.length;H<le;H+=6)z.bezierCurveTo(D.x+W[H+0],D.y+W[H+1],D.x+W[H+2],D.y+W[H+3],D.x+W[H+4],D.y+W[H+5]),P.x=D.x+W[H+2],P.y=D.y+W[H+3],D.x+=W[H+4],D.y+=W[H+5],H===0&&G===!0&&re.copy(D);break;case"s":W=m(ce);for(let H=0,le=W.length;H<le;H+=4)z.bezierCurveTo(v(D.x,P.x),v(D.y,P.y),D.x+W[H+0],D.y+W[H+1],D.x+W[H+2],D.y+W[H+3]),P.x=D.x+W[H+0],P.y=D.y+W[H+1],D.x+=W[H+2],D.y+=W[H+3],H===0&&G===!0&&re.copy(D);break;case"q":W=m(ce);for(let H=0,le=W.length;H<le;H+=4)z.quadraticCurveTo(D.x+W[H+0],D.y+W[H+1],D.x+W[H+2],D.y+W[H+3]),P.x=D.x+W[H+0],P.y=D.y+W[H+1],D.x+=W[H+2],D.y+=W[H+3],H===0&&G===!0&&re.copy(D);break;case"t":W=m(ce);for(let H=0,le=W.length;H<le;H+=2){const F=v(D.x,P.x),R=v(D.y,P.y);z.quadraticCurveTo(F,R,D.x+W[H+0],D.y+W[H+1]),P.x=F,P.y=R,D.x=D.x+W[H+0],D.y=D.y+W[H+1],H===0&&G===!0&&re.copy(D)}break;case"a":W=m(ce,[3,4],7);for(let H=0,le=W.length;H<le;H+=7){if(W[H+5]==0&&W[H+6]==0)continue;const F=D.clone();D.x+=W[H+5],D.y+=W[H+6],P.x=D.x,P.y=D.y,a(z,W[H],W[H+1],W[H+2],W[H+3],W[H+4],F,D),H===0&&G===!0&&re.copy(D)}break;case"Z":case"z":z.currentPath.autoClose=!0,z.currentPath.curves.length>0&&(D.copy(re),z.currentPath.currentPoint.copy(D),xe=!0);break;default:console.warn(ee)}G=!1}return z}function s(V){if(!(!V.sheet||!V.sheet.cssRules||!V.sheet.cssRules.length))for(let z=0;z<V.sheet.cssRules.length;z++){const D=V.sheet.cssRules[z];if(D.type!==1)continue;const P=D.selectorText.split(/,/gm).filter(Boolean).map(re=>re.trim());for(let re=0;re<P.length;re++){const xe=Object.fromEntries(Object.entries(D.style).filter(([,G])=>G!==""));j[P[re]]=Object.assign(j[P[re]]||{},xe)}}}function a(V,z,D,P,re,xe,G,O){if(z==0||D==0){V.lineTo(O.x,O.y);return}P=P*Math.PI/180,z=Math.abs(z),D=Math.abs(D);const N=(G.x-O.x)/2,Z=(G.y-O.y)/2,A=Math.cos(P)*N+Math.sin(P)*Z,ee=-Math.sin(P)*N+Math.cos(P)*Z;let te=z*z,ce=D*D;const W=A*A,H=ee*ee,le=W/te+H/ce;if(le>1){const qe=Math.sqrt(le);z=qe*z,D=qe*D,te=z*z,ce=D*D}const F=te*H+ce*W,R=(te*ce-F)/F;let ae=Math.sqrt(Math.max(0,R));re===xe&&(ae=-ae);const he=ae*z*ee/D,ve=-ae*D*A/z,ge=Math.cos(P)*he-Math.sin(P)*ve+(G.x+O.x)/2,Fe=Math.sin(P)*he+Math.cos(P)*ve+(G.y+O.y)/2,Le=o(1,0,(A-he)/z,(ee-ve)/D),Ie=o((A-he)/z,(ee-ve)/D,(-A-he)/z,(-ee-ve)/D)%(Math.PI*2);V.currentPath.absellipse(ge,Fe,z,D,Le,Le+Ie,xe===0,P)}function o(V,z,D,P){const re=V*D+z*P,xe=Math.sqrt(V*V+z*z)*Math.sqrt(D*D+P*P);let G=Math.acos(Math.max(-1,Math.min(1,re/xe)));return V*P-z*D<0&&(G=-G),G}function l(V){const z=_(V.getAttribute("x")||0),D=_(V.getAttribute("y")||0),P=_(V.getAttribute("rx")||V.getAttribute("ry")||0),re=_(V.getAttribute("ry")||V.getAttribute("rx")||0),xe=_(V.getAttribute("width")),G=_(V.getAttribute("height")),O=1-.551915024494,N=new ni;return N.moveTo(z+P,D),N.lineTo(z+xe-P,D),(P!==0||re!==0)&&N.bezierCurveTo(z+xe-P*O,D,z+xe,D+re*O,z+xe,D+re),N.lineTo(z+xe,D+G-re),(P!==0||re!==0)&&N.bezierCurveTo(z+xe,D+G-re*O,z+xe-P*O,D+G,z+xe-P,D+G),N.lineTo(z+P,D+G),(P!==0||re!==0)&&N.bezierCurveTo(z+P*O,D+G,z,D+G-re*O,z,D+G-re),N.lineTo(z,D+re),(P!==0||re!==0)&&N.bezierCurveTo(z,D+re*O,z+P*O,D,z+P,D),N}function c(V){function z(xe,G,O){const N=_(G),Z=_(O);re===0?P.moveTo(N,Z):P.lineTo(N,Z),re++}const D=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,P=new ni;let re=0;return V.getAttribute("points").replace(D,z),P.currentPath.autoClose=!0,P}function u(V){function z(xe,G,O){const N=_(G),Z=_(O);re===0?P.moveTo(N,Z):P.lineTo(N,Z),re++}const D=/([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g,P=new ni;let re=0;return V.getAttribute("points").replace(D,z),P.currentPath.autoClose=!1,P}function h(V){const z=_(V.getAttribute("cx")||0),D=_(V.getAttribute("cy")||0),P=_(V.getAttribute("r")||0),re=new pi;re.absarc(z,D,P,0,Math.PI*2);const xe=new ni;return xe.subPaths.push(re),xe}function p(V){const z=_(V.getAttribute("cx")||0),D=_(V.getAttribute("cy")||0),P=_(V.getAttribute("rx")||0),re=_(V.getAttribute("ry")||0),xe=new pi;xe.absellipse(z,D,P,re,0,Math.PI*2);const G=new ni;return G.subPaths.push(xe),G}function g(V){const z=_(V.getAttribute("x1")||0),D=_(V.getAttribute("y1")||0),P=_(V.getAttribute("x2")||0),re=_(V.getAttribute("y2")||0),xe=new ni;return xe.moveTo(z,D),xe.lineTo(P,re),xe.currentPath.autoClose=!1,xe}function x(V,z){z=Object.assign({},z);let D={};if(V.hasAttribute("class")){const G=V.getAttribute("class").split(/\s/).filter(Boolean).map(O=>O.trim());for(let O=0;O<G.length;O++)D=Object.assign(D,j["."+G[O]])}V.hasAttribute("id")&&(D=Object.assign(D,j["#"+V.getAttribute("id")]));function P(G,O,N){N===void 0&&(N=function(A){return A.startsWith("url")&&console.warn("SVGLoader: url access in attributes is not implemented."),A}),V.hasAttribute(G)&&(z[O]=N(V.getAttribute(G))),D[G]&&(z[O]=N(D[G])),V.style&&V.style[G]!==""&&(z[O]=N(V.style[G]))}function re(G){return Math.max(0,Math.min(1,_(G)))}function xe(G){return Math.max(0,_(G))}return P("fill","fill"),P("fill-opacity","fillOpacity",re),P("fill-rule","fillRule"),P("opacity","opacity",re),P("stroke","stroke"),P("stroke-opacity","strokeOpacity",re),P("stroke-width","strokeWidth",xe),P("stroke-linejoin","strokeLineJoin"),P("stroke-linecap","strokeLineCap"),P("stroke-miterlimit","strokeMiterLimit",xe),P("visibility","visibility"),z}function v(V,z){return V-(z-V)}function m(V,z,D){if(typeof V!="string")throw new TypeError("Invalid input: "+typeof V);const P={WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},re=0,xe=1,G=2,O=3;let N=re,Z=!0,A="",ee="";const te=[];function ce(F,R,ae){const he=new SyntaxError('Unexpected character "'+F+'" at index '+R+".");throw he.partial=ae,he}function W(){A!==""&&(ee===""?te.push(Number(A)):te.push(Number(A)*Math.pow(10,Number(ee)))),A="",ee=""}let H;const le=V.length;for(let F=0;F<le;F++){if(H=V[F],Array.isArray(z)&&z.includes(te.length%D)&&P.FLAGS.test(H)){N=xe,A=H,W();continue}if(N===re){if(P.WHITESPACE.test(H))continue;if(P.DIGIT.test(H)||P.SIGN.test(H)){N=xe,A=H;continue}if(P.POINT.test(H)){N=G,A=H;continue}P.COMMA.test(H)&&(Z&&ce(H,F,te),Z=!0)}if(N===xe){if(P.DIGIT.test(H)){A+=H;continue}if(P.POINT.test(H)){A+=H,N=G;continue}if(P.EXP.test(H)){N=O;continue}P.SIGN.test(H)&&A.length===1&&P.SIGN.test(A[0])&&ce(H,F,te)}if(N===G){if(P.DIGIT.test(H)){A+=H;continue}if(P.EXP.test(H)){N=O;continue}P.POINT.test(H)&&A[A.length-1]==="."&&ce(H,F,te)}if(N===O){if(P.DIGIT.test(H)){ee+=H;continue}if(P.SIGN.test(H)){if(ee===""){ee+=H;continue}ee.length===1&&P.SIGN.test(ee)&&ce(H,F,te)}}P.WHITESPACE.test(H)?(W(),N=re,Z=!1):P.COMMA.test(H)?(W(),N=re,Z=!0):P.SIGN.test(H)?(W(),N=xe,A=H):P.POINT.test(H)?(W(),N=G,A=H):ce(H,F,te)}return W(),te}const f=["mm","cm","in","pt","pc","px"],M={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:72/6,pc:1,px:-1},px:{px:1}};function _(V){let z="px";if(typeof V=="string"||V instanceof String)for(let P=0,re=f.length;P<re;P++){const xe=f[P];if(V.endsWith(xe)){z=xe,V=V.substring(0,V.length-xe.length);break}}let D;return z==="px"&&t.defaultUnit!=="px"?D=M.in[t.defaultUnit]/t.defaultDPI:(D=M[z][t.defaultUnit],D<0&&(D=M[z].in*t.defaultDPI)),D*parseFloat(V)}function y(V){if(!(V.hasAttribute("transform")||V.nodeName==="use"&&(V.hasAttribute("x")||V.hasAttribute("y"))))return null;const z=L(V);return X.length>0&&z.premultiply(X[X.length-1]),Q.copy(z),X.push(z),z}function L(V){const z=new We,D=Y;if(V.nodeName==="use"&&(V.hasAttribute("x")||V.hasAttribute("y"))){const P=_(V.getAttribute("x")),re=_(V.getAttribute("y"));z.translate(P,re)}if(V.hasAttribute("transform")){const P=V.getAttribute("transform").split(")");for(let re=P.length-1;re>=0;re--){const xe=P[re].trim();if(xe==="")continue;const G=xe.indexOf("("),O=xe.length;if(G>0&&G<O){const N=xe.slice(0,G),Z=m(xe.slice(G+1));switch(D.identity(),N){case"translate":if(Z.length>=1){const A=Z[0];let ee=0;Z.length>=2&&(ee=Z[1]),D.translate(A,ee)}break;case"rotate":if(Z.length>=1){let A=0,ee=0,te=0;A=Z[0]*Math.PI/180,Z.length>=3&&(ee=Z[1],te=Z[2]),q.makeTranslation(-ee,-te),J.makeRotation(A),I.multiplyMatrices(J,q),q.makeTranslation(ee,te),D.multiplyMatrices(q,I)}break;case"scale":if(Z.length>=1){const A=Z[0];let ee=A;Z.length>=2&&(ee=Z[1]),D.scale(A,ee)}break;case"skewX":Z.length===1&&D.set(1,Math.tan(Z[0]*Math.PI/180),0,0,1,0,0,0,1);break;case"skewY":Z.length===1&&D.set(1,0,0,Math.tan(Z[0]*Math.PI/180),1,0,0,0,1);break;case"matrix":Z.length===6&&D.set(Z[0],Z[2],Z[4],Z[1],Z[3],Z[5],0,0,1);break}}z.premultiply(D)}}return z}function E(V,z){function D(G){me.set(G.x,G.y,1).applyMatrix3(z),G.set(me.x,me.y)}function P(G){const O=G.xRadius,N=G.yRadius,Z=Math.cos(G.aRotation),A=Math.sin(G.aRotation),ee=new ne(O*Z,O*A,0),te=new ne(-N*A,N*Z,0),ce=ee.applyMatrix3(z),W=te.applyMatrix3(z),H=Y.set(ce.x,W.x,0,ce.y,W.y,0,0,0,1),le=q.copy(H).invert(),ae=J.copy(le).transpose().multiply(le).elements,he=k(ae[0],ae[1],ae[4]),ve=Math.sqrt(he.rt1),ge=Math.sqrt(he.rt2);if(G.xRadius=1/ve,G.yRadius=1/ge,G.aRotation=Math.atan2(he.sn,he.cs),!((G.aEndAngle-G.aStartAngle)%(2*Math.PI)<Number.EPSILON)){const Le=q.set(ve,0,0,0,ge,0,0,0,1),Ie=J.set(he.cs,he.sn,0,-he.sn,he.cs,0,0,0,1),qe=Le.multiply(Ie).multiply(H),Ae=K=>{const{x:_e,y:Se}=new ne(Math.cos(K),Math.sin(K),0).applyMatrix3(qe);return Math.atan2(Se,_e)};G.aStartAngle=Ae(G.aStartAngle),G.aEndAngle=Ae(G.aEndAngle),C(z)&&(G.aClockwise=!G.aClockwise)}}function re(G){const O=S(z),N=w(z);G.xRadius*=O,G.yRadius*=N;const Z=O>Number.EPSILON?Math.atan2(z.elements[1],z.elements[0]):Math.atan2(-z.elements[3],z.elements[4]);G.aRotation+=Z,C(z)&&(G.aStartAngle*=-1,G.aEndAngle*=-1,G.aClockwise=!G.aClockwise)}const xe=V.subPaths;for(let G=0,O=xe.length;G<O;G++){const Z=xe[G].curves;for(let A=0;A<Z.length;A++){const ee=Z[A];ee.isLineCurve?(D(ee.v1),D(ee.v2)):ee.isCubicBezierCurve?(D(ee.v0),D(ee.v1),D(ee.v2),D(ee.v3)):ee.isQuadraticBezierCurve?(D(ee.v0),D(ee.v1),D(ee.v2)):ee.isEllipseCurve&&(se.set(ee.aX,ee.aY),D(se),ee.aX=se.x,ee.aY=se.y,T(z)?P(ee):re(ee))}}}function C(V){const z=V.elements;return z[0]*z[4]-z[1]*z[3]<0}function T(V){const z=V.elements,D=z[0]*z[3]+z[1]*z[4];if(D===0)return!1;const P=S(V),re=w(V);return Math.abs(D/(P*re))>Number.EPSILON}function S(V){const z=V.elements;return Math.sqrt(z[0]*z[0]+z[1]*z[1])}function w(V){const z=V.elements;return Math.sqrt(z[3]*z[3]+z[4]*z[4])}function k(V,z,D){let P,re,xe,G,O;const N=V+D,Z=V-D,A=Math.sqrt(Z*Z+4*z*z);return N>0?(P=.5*(N+A),O=1/P,re=V*O*D-z*O*z):N<0?re=.5*(N-A):(P=.5*A,re=-.5*A),Z>0?xe=Z+A:xe=Z-A,Math.abs(xe)>2*Math.abs(z)?(O=-2*z/xe,G=1/Math.sqrt(1+O*O),xe=O*G):Math.abs(z)===0?(xe=1,G=0):(O=-.5*xe/z,xe=1/Math.sqrt(1+O*O),G=O*xe),Z>0&&(O=xe,xe=-G,G=O),{rt1:P,rt2:re,cs:xe,sn:G}}const B=[],j={},X=[],Y=new We,q=new We,J=new We,I=new We,se=new be,me=new ne,Q=new We,pe=new DOMParser().parseFromString(e,"image/svg+xml");return i(pe.documentElement,{fill:"#000",fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:"miter",strokeLineCap:"butt",strokeMiterLimit:4}),{paths:B,xml:pe.documentElement}}static createShapes(e){const i={ORIGIN:0,DESTINATION:1,BETWEEN:2,LEFT:3,RIGHT:4,BEHIND:5,BEYOND:6},r={loc:i.ORIGIN,t:0};function s(v,m,f,M){const _=v.x,y=m.x,L=f.x,E=M.x,C=v.y,T=m.y,S=f.y,w=M.y,k=(E-L)*(C-S)-(w-S)*(_-L),B=(y-_)*(C-S)-(T-C)*(_-L),j=(w-S)*(y-_)-(E-L)*(T-C),X=k/j,Y=B/j;if(j===0&&k!==0||X<=0||X>=1||Y<0||Y>1)return null;if(k===0&&j===0){for(let q=0;q<2;q++)if(a(q===0?f:M,v,m),r.loc==i.ORIGIN){const J=q===0?f:M;return{x:J.x,y:J.y,t:r.t}}else if(r.loc==i.BETWEEN){const J=+(_+r.t*(y-_)).toPrecision(10),I=+(C+r.t*(T-C)).toPrecision(10);return{x:J,y:I,t:r.t}}return null}else{for(let I=0;I<2;I++)if(a(I===0?f:M,v,m),r.loc==i.ORIGIN){const se=I===0?f:M;return{x:se.x,y:se.y,t:r.t}}const q=+(_+X*(y-_)).toPrecision(10),J=+(C+X*(T-C)).toPrecision(10);return{x:q,y:J,t:X}}}function a(v,m,f){const M=f.x-m.x,_=f.y-m.y,y=v.x-m.x,L=v.y-m.y,E=M*L-y*_;if(v.x===m.x&&v.y===m.y){r.loc=i.ORIGIN,r.t=0;return}if(v.x===f.x&&v.y===f.y){r.loc=i.DESTINATION,r.t=1;return}if(E<-Number.EPSILON){r.loc=i.LEFT;return}if(E>Number.EPSILON){r.loc=i.RIGHT;return}if(M*y<0||_*L<0){r.loc=i.BEHIND;return}if(Math.sqrt(M*M+_*_)<Math.sqrt(y*y+L*L)){r.loc=i.BEYOND;return}let C;M!==0?C=y/M:C=L/_,r.loc=i.BETWEEN,r.t=C}function o(v,m){const f=[],M=[];for(let _=1;_<v.length;_++){const y=v[_-1],L=v[_];for(let E=1;E<m.length;E++){const C=m[E-1],T=m[E],S=s(y,L,C,T);S!==null&&f.find(w=>w.t<=S.t+Number.EPSILON&&w.t>=S.t-Number.EPSILON)===void 0&&(f.push(S),M.push(new be(S.x,S.y)))}}return M}function l(v,m,f){const M=new be;m.getCenter(M);const _=[];return f.forEach(y=>{y.boundingBox.containsPoint(M)&&o(v,y.points).forEach(E=>{_.push({identifier:y.identifier,isCW:y.isCW,point:E})})}),_.sort((y,L)=>y.point.x-L.point.x),_}function c(v,m,f,M,_){(_==null||_==="")&&(_="nonzero");const y=new be;v.boundingBox.getCenter(y);const L=[new be(f,y.y),new be(M,y.y)],E=l(L,v.boundingBox,m);E.sort((B,j)=>B.point.x-j.point.x);const C=[],T=[];E.forEach(B=>{B.identifier===v.identifier?C.push(B):T.push(B)});const S=C[0].point.x,w=[];let k=0;for(;k<T.length&&T[k].point.x<S;)w.length>0&&w[w.length-1]===T[k].identifier?w.pop():w.push(T[k].identifier),k++;if(w.push(v.identifier),_==="evenodd"){const B=w.length%2===0,j=w[w.length-2];return{identifier:v.identifier,isHole:B,for:j}}else if(_==="nonzero"){let B=!0,j=null,X=null;for(let Y=0;Y<w.length;Y++){const q=w[Y];B?(X=m[q].isCW,B=!1,j=q):X!==m[q].isCW&&(X=m[q].isCW,B=!0)}return{identifier:v.identifier,isHole:B,for:j}}else console.warn('fill-rule: "'+_+'" is currently not implemented.')}let u=999999999,h=-999999999,p=e.subPaths.map(v=>{const m=v.getPoints();let f=-999999999,M=999999999,_=-999999999,y=999999999;for(let L=0;L<m.length;L++){const E=m[L];E.y>f&&(f=E.y),E.y<M&&(M=E.y),E.x>_&&(_=E.x),E.x<y&&(y=E.x)}return h<=_&&(h=_+1),u>=y&&(u=y-1),{curves:v.curves,points:m,isCW:mi.isClockWise(m),identifier:-1,boundingBox:new Su(new be(y,M),new be(_,f))}});p=p.filter(v=>v.points.length>1);for(let v=0;v<p.length;v++)p[v].identifier=v;const g=p.map(v=>c(v,p,u,h,e.userData?e.userData.style.fillRule:void 0)),x=[];return p.forEach(v=>{if(!g[v.identifier].isHole){const f=new hn;f.curves=v.curves,g.filter(_=>_.isHole&&_.for===v.identifier).forEach(_=>{const y=p[_.identifier],L=new pi;L.curves=y.curves,f.holes.push(L)}),x.push(f)}}),x}static getStrokeStyle(e,t,i,r,s){return e=e!==void 0?e:1,t=t!==void 0?t:"#000",i=i!==void 0?i:"miter",r=r!==void 0?r:"butt",s=s!==void 0?s:4,{strokeColor:t,strokeWidth:e,strokeLineJoin:i,strokeLineCap:r,strokeMiterLimit:s}}static pointsToStroke(e,t,i,r){const s=[],a=[],o=[];if(kr.pointsToStrokeWithBuffers(e,t,i,r,s,a,o)===0)return null;const l=new Gt;return l.setAttribute("position",new ft(s,3)),l.setAttribute("normal",new ft(a,3)),l.setAttribute("uv",new ft(o,2)),l}static pointsToStrokeWithBuffers(e,t,i,r,s,a,o,l){const c=new be,u=new be,h=new be,p=new be,g=new be,x=new be,v=new be,m=new be,f=new be,M=new be,_=new be,y=new be,L=new be,E=new be,C=new be,T=new be,S=new be;i=i!==void 0?i:12,r=r!==void 0?r:.001,l=l!==void 0?l:0,e=Z(e);const w=e.length;if(w<2)return 0;const k=e[0].equals(e[w-1]);let B,j=e[0],X;const Y=t.strokeWidth/2,q=1/(w-1);let J=0,I,se,me,Q,pe=!1,Ee=0,V=l*3,z=l*2;D(e[0],e[1],c).multiplyScalar(Y),m.copy(e[0]).sub(c),f.copy(e[0]).add(c),M.copy(m),_.copy(f);for(let A=1;A<w;A++){B=e[A],A===w-1?k?X=e[1]:X=void 0:X=e[A+1];const ee=c;if(D(j,B,ee),h.copy(ee).multiplyScalar(Y),y.copy(B).sub(h),L.copy(B).add(h),I=J+q,se=!1,X!==void 0){D(B,X,u),h.copy(u).multiplyScalar(Y),E.copy(B).sub(h),C.copy(B).add(h),me=!0,h.subVectors(X,j),ee.dot(h)<0&&(me=!1),A===1&&(pe=me),h.subVectors(X,B),h.normalize();const te=Math.abs(ee.dot(h));if(te>Number.EPSILON){const ce=Y/te;h.multiplyScalar(-ce),p.subVectors(B,j),g.copy(p).setLength(ce).add(h),T.copy(g).negate();const W=g.length(),H=p.length();p.divideScalar(H),x.subVectors(X,B);const le=x.length();switch(x.divideScalar(le),p.dot(T)<H&&x.dot(T)<le&&(se=!0),S.copy(g).add(B),T.add(B),Q=!1,se?me?(C.copy(T),L.copy(T)):(E.copy(T),y.copy(T)):xe(),t.strokeLineJoin){case"bevel":G(me,se,I);break;case"round":O(me,se),me?re(B,y,E,I,0):re(B,C,L,I,1);break;case"miter":case"miter-clip":default:const F=Y*t.strokeMiterLimit/W;if(F<1)if(t.strokeLineJoin!=="miter-clip"){G(me,se,I);break}else O(me,se),me?(x.subVectors(S,y).multiplyScalar(F).add(y),v.subVectors(S,E).multiplyScalar(F).add(E),P(y,I,0),P(x,I,0),P(B,I,.5),P(B,I,.5),P(x,I,0),P(v,I,0),P(B,I,.5),P(v,I,0),P(E,I,0)):(x.subVectors(S,L).multiplyScalar(F).add(L),v.subVectors(S,C).multiplyScalar(F).add(C),P(L,I,1),P(x,I,1),P(B,I,.5),P(B,I,.5),P(x,I,1),P(v,I,1),P(B,I,.5),P(v,I,1),P(C,I,1));else se?(me?(P(f,J,1),P(m,J,0),P(S,I,0),P(f,J,1),P(S,I,0),P(T,I,1)):(P(f,J,1),P(m,J,0),P(S,I,1),P(m,J,0),P(T,I,0),P(S,I,1)),me?E.copy(S):C.copy(S)):me?(P(y,I,0),P(S,I,0),P(B,I,.5),P(B,I,.5),P(S,I,0),P(E,I,0)):(P(L,I,1),P(S,I,1),P(B,I,.5),P(B,I,.5),P(S,I,1),P(C,I,1)),Q=!0;break}}else xe()}else xe();!k&&A===w-1&&N(e[0],M,_,me,!0,J),J=I,j=B,m.copy(E),f.copy(C)}if(!k)N(B,y,L,me,!1,I);else if(se&&s){let A=S,ee=T;pe!==me&&(A=T,ee=S),me?(Q||pe)&&(ee.toArray(s,0),ee.toArray(s,9),Q&&A.toArray(s,3)):(Q||!pe)&&(ee.toArray(s,3),ee.toArray(s,9),Q&&A.toArray(s,0))}return Ee;function D(A,ee,te){return te.subVectors(ee,A),te.set(-te.y,te.x).normalize()}function P(A,ee,te){s&&(s[V]=A.x,s[V+1]=A.y,s[V+2]=0,a&&(a[V]=0,a[V+1]=0,a[V+2]=1),V+=3,o&&(o[z]=ee,o[z+1]=te,z+=2)),Ee+=3}function re(A,ee,te,ce,W){c.copy(ee).sub(A).normalize(),u.copy(te).sub(A).normalize();let H=Math.PI;const le=c.dot(u);Math.abs(le)<1&&(H=Math.abs(Math.acos(le))),H/=i,h.copy(ee);for(let F=0,R=i-1;F<R;F++)p.copy(h).rotateAround(A,H),P(h,ce,W),P(p,ce,W),P(A,ce,.5),h.copy(p);P(p,ce,W),P(te,ce,W),P(A,ce,.5)}function xe(){P(f,J,1),P(m,J,0),P(y,I,0),P(f,J,1),P(y,I,0),P(L,I,1)}function G(A,ee,te){ee?A?(P(f,J,1),P(m,J,0),P(y,I,0),P(f,J,1),P(y,I,0),P(T,I,1),P(y,te,0),P(E,te,0),P(T,te,.5)):(P(f,J,1),P(m,J,0),P(L,I,1),P(m,J,0),P(T,I,0),P(L,I,1),P(L,te,1),P(T,te,0),P(C,te,1)):A?(P(y,te,0),P(E,te,0),P(B,te,.5)):(P(L,te,1),P(C,te,0),P(B,te,.5))}function O(A,ee){ee&&(A?(P(f,J,1),P(m,J,0),P(y,I,0),P(f,J,1),P(y,I,0),P(T,I,1),P(y,J,0),P(B,I,.5),P(T,I,1),P(B,I,.5),P(E,J,0),P(T,I,1)):(P(f,J,1),P(m,J,0),P(L,I,1),P(m,J,0),P(T,I,0),P(L,I,1),P(L,J,1),P(T,I,0),P(B,I,.5),P(B,I,.5),P(T,I,0),P(C,J,1)))}function N(A,ee,te,ce,W,H){switch(t.strokeLineCap){case"round":W?re(A,te,ee,H,.5):re(A,ee,te,H,.5);break;case"square":if(W)c.subVectors(ee,A),u.set(c.y,-c.x),h.addVectors(c,u).add(A),p.subVectors(u,c).add(A),ce?(h.toArray(s,3),p.toArray(s,0),p.toArray(s,9)):(h.toArray(s,3),o[7]===1?p.toArray(s,9):h.toArray(s,9),p.toArray(s,0));else{c.subVectors(te,A),u.set(c.y,-c.x),h.addVectors(c,u).add(A),p.subVectors(u,c).add(A);const le=s.length;ce?(h.toArray(s,le-3),p.toArray(s,le-6),p.toArray(s,le-12)):(p.toArray(s,le-6),h.toArray(s,le-3),p.toArray(s,le-12))}break}}function Z(A){let ee=!1;for(let ce=1,W=A.length-1;ce<W;ce++)if(A[ce].distanceTo(A[ce+1])<r){ee=!0;break}if(!ee)return A;const te=[];te.push(A[0]);for(let ce=1,W=A.length-1;ce<W;ce++)A[ce].distanceTo(A[ce+1])>=r&&te.push(A[ce]);return te.push(A[A.length-1]),te}}}const Rg=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="489.038" height="489.038" viewBox="0 0 489.038 489.038" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Lg=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="326.109" height="95.1168" viewBox="0 0 326.109 95.1168" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Pg=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="64.0332" height="57.2929" viewBox="0 0 64.0332 57.2929" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Ng=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="184.432" height="150.544" viewBox="0 0 184.432 150.544" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Vc=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="537.985" height="527.789" viewBox="0 0 537.985 527.789" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Gc=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="261" height="330" viewBox="0 0 261 330" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Ig=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="122.33" height="52.5803" viewBox="0 0 122.33 52.5803" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,xr=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="621" height="621" viewBox="0 0 621 621" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,jc=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="524.4" height="524.7" viewBox="0 0 524.4 524.7" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Fg=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="66.1775" height="66" viewBox="0 0 66.1775 66" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Va=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="335.427" height="309.353" viewBox="0 0 335.427 309.353" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,ii=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="621" height="621" viewBox="0 0 621 621" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,Dg=new kr,Ga=new Map;function bu(n,e,t=0,i=0){return Ga.has(n)||Ga.set(n,Dg.parse(n.replace(/url\(#[^)]+\)/g,"#fff")).paths),Ga.get(n)[e].subPaths.map(r=>r.getPoints(18).map(s=>new be(s.x+t,s.y+i)))}function vl(n,e=310.5){return n.map(t=>new be((t.x-e)/6.21,(e-t.y)/6.21))}function ut(n,e,t,i){return vl(bu(n,e,t,i)[0])}function vr(n,e,t,i){return bu(n,e,t,i).map(r=>vl(r))}function Wc(n){const e=new hn,t=113.8,i=20.48;return e.moveTo(-t+i,-t),e.lineTo(t-i,-t),e.quadraticCurveTo(t,-t,t,-t+i),e.lineTo(t,t-i),e.quadraticCurveTo(t,t,t-i,t),e.lineTo(-t+i,t),e.quadraticCurveTo(-t,t,-t,t-i),e.lineTo(-t,-t+i),e.quadraticCurveTo(-t,-t,-t+i,-t),vl(e.getPoints(10).map(r=>new be(310.1+.866025*(r.x+r.y),n+.5*(r.x-r.y))))}const ys=[{name:"合约带单狂人",colors:[16758679,16760283,15286129],outline:ut(Rg,0,66,66),line:ut(Lg,0,147.45,409.18),plates:[Wc(317.8),Wc(249.8)],marks:vr(Ng,0,211,173.9),foot:[0,1,2].map(n=>ut(Pg,n,278,460))},{name:"直播流量风暴",colors:[12044799,7986943,4268539],outline:ut(Vc,0,41.3,54),line:ut(Vc,1,41.3,54),plates:[ut(Gc,0,180,124)],marks:[ut(Gc,3,180,124)],foot:vr(Ig,0,248,480.8),holes:!0},{name:"现货收益之王",colors:[16762732,16771550,16755505],outline:ut(xr,0),line:ut(xr,1),plates:[ut(xr,4)],marks:[6,7,8].map(n=>ut(xr,n)),foot:vr(xr,3),holes:!0},{name:"社区人气爆棚",colors:[16756112,16764129,16334197],outline:ut(jc,0,49.09,55),line:ut(jc,1,49.09,55),plates:[ut(Va,0,140,140)],marks:vr(Va,3,140,140),details:[ut(Va,2,140,140)],foot:[0,1,2,3].map(n=>ut(Fg,n,277,469))},{name:"策略交易达人",colors:[12696319,9688831,5649151],outline:ut(ii,0),line:ut(ii,1),plates:[ut(ii,4)],marks:[ut(ii,5)],details:[ut(ii,7),ut(ii,8)],foot:vr(ii,2)}],Ug=`uniform float daylight,seated;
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
`,kg=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n));function Og(){const n=document.createElement("canvas"),e={value:1},t={value:1},i=new pl({canvas:n,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),r=new Ht(24,1,1,700);r.position.z=325;const s=new zs,a=new jn;s.add(a);const o=B=>new ne(B>>16,B>>8&255,B&255).multiplyScalar(1/255);function l(B,[j,X,Y],q=null){return new Vt({uniforms:{daylight:e,seated:t,kind:{value:B},gold:{value:o(j)},hi:{value:o(X)},lo:{value:o(Y)},shade:{value:q}},vertexShader:"varying vec3 P,N,V;void main(){P=position;N=normalMatrix*normal;vec4 c=modelViewMatrix*vec4(position,1.);V=-c.xyz;gl_Position=projectionMatrix*c;}",fragmentShader:Ug})}function c(B,j){const X=document.createElement("canvas");X.width=X.height=1024;const Y=X.getContext("2d");Y.fillStyle="white",Y.fillRect(0,0,1024,1024);for(const q of B){Y.beginPath(),q.forEach(({x:J,y:I},se)=>Y[se?"lineTo":"moveTo"](512+10.24*J,512-10.24*I)),Y.closePath(),Y.fillStyle="#222",Y.shadowColor="rgba(0,0,0,.62)";for(const J of[1,.29])Y.shadowOffsetX=j*4*J,Y.shadowOffsetY=j*10*J,Y.shadowBlur=j*11*J,Y.fill()}return new Y3(X)}function u({name:B,colors:j,outline:X,line:Y,plates:q,marks:J,foot:I,details:se=[],holes:me=!1}){const Q=new jn;Q.name=B;const pe=l(0,j),Ee=l(0,[j[0]===16762732?16773083:j[0]===16756112?16772058:j[0]===16758679?16762535:14804479]),V=[],z=l(1,[0,592406,1382488],c([...q,...se,...I.slice(0,1)],2.16));function D(N,Z,A,ee,te=pe,ce=1,W=[]){const H=new Su().setFromPoints(N).getCenter(new be),le=new hn(N.map(R=>R.clone().lerp(H,1-ce)));le.holes=W.map(R=>new pi(R));const F=new lr(le,{depth:A-Z-ee*2,bevelThickness:ee,bevelSize:ee,bevelSegments:5});F.translate(0,0,Z+ee),Q.add(new Tt(F,te))}const P=(N,Z)=>{let A=0,ee=1;for(let te=0;te<16;te++){const ce=(A+ee)/2,W=N.clone().lerp(Z,ce);let H=!1;X.forEach((le,F)=>{const R=X[(F+1)%X.length];le.y>W.y!=R.y>W.y&&W.x<(R.x-le.x)*(W.y-le.y)/(R.y-le.y)+le.x&&(H=!H)}),H?ee=ce:A=ce}return N.clone().lerp(Z,ee+.009)},re=Y.length-1;for(const[N,Z]of[[0,1],[re,re-1]])Y[N]=P(Y[N].clone().lerp(Y[Z],-.35),Y[Z]);const xe=new du(Y.map(N=>new ne(N.x,N.y,3.03))),G=new Tt(new Qs(xe,72,.37,12,!1),pe);Q.add(G),me?D(I[0],3,4.08,.09,pe,1,I.slice(1)):I.forEach(N=>D(N,3,4.18,.105));for(const N of se)D(N,3,4.42,.17,Ee);q.forEach((N,Z)=>{const A=Z===q.length-1,ee=A?6.34:4.73;D(N,Z?4.68:2.99,ee,.34);const te=l(A?3:2,j,c(A?J:[q[1]],A?1.44:2.4));V.push(te),D(N,ee-.27,ee+.24,.21,te,Z===0&&q.length===1?.957:.955)});for(const N of J)D(N,6.5,7.94,.17,Ee);const O=Q.clone();return O.rotation.y=Math.PI,a.add(Q,O),{face:Q,base:z,trim:G,back:O,metal:pe,enamels:V}}const h=360;function p(B){return Array.from({length:h},(j,X)=>{const Y=2*Math.PI*X/h,q=new be(Math.cos(Y),Math.sin(Y));let J=0;if(B.forEach((I,se)=>{const me=B[(se+1)%B.length],Q=me.clone().sub(I),pe=q.cross(Q);if(Math.abs(pe)<1e-9)return;const Ee=I.cross(q)/pe;Ee>=-1e-6&&Ee<=1.000001&&(J=Math.max(J,I.cross(Q)/pe))}),J<20)throw Error("Missing silhouette at "+X);return q.multiplyScalar(J)})}const g=ys.map(u),x=ys.map(B=>p(B.outline)),v=l(0,ys[0].colors),m=[[0,-3],[.971,-3],[.986,-3],[.996,-2.8],[1,-2.35],[1,2.35],[.996,2.8],[.986,3],[.971,3],[0,3]],f=new Gt,M=new tn(new Float32Array(m.length*h*3),3);f.setAttribute("position",M);const _=[];for(let B=0;B<m.length-1;B++){const j=_.length;for(let X=0;X<h;X++){const Y=B*h+X,q=B*h+(X+1)%h;_.push(Y,q,q+h,Y,q+h,Y+h)}f.addGroup(j,_.length-j,B===0?2:B===m.length-2?1:0)}f.setIndex(_);const y=new Tt(f,[v,g[0].base,g[1].base]);y.frustumCulled=!1,a.add(y);const L=ys.map(B=>B.colors.map(o));let E=-1,C=-1,T=-1;function S(B,j,X,Y){if(!(B===E&&X===C&&Y===T)){E=B,C=X,T=Y,y.material[1]=g[B].base,y.material[2]=g[Y].base,g.forEach(({face:q,trim:J,back:I},se)=>{q.visible=se===B,I.visible=se===Y,I.children[0].visible=Y===B||X>=.5,I.children[0].scale.x=1-.16*Math.sin(X*Math.PI),J.visible=se===(X<.5?B:j),J.scale.x=1-.16*Math.sin(X*Math.PI)});for(let q=0;q<h;q++){const J=x[B][q],I=x[j][(h+h/2-q)%h],se=(1-X)*J.x-X*I.x,me=(1-X)*J.y+X*I.y;m.forEach(([Q,pe],Ee)=>M.setXYZ(Ee*h+q,se*Q,me*Q,pe))}M.needsUpdate=!0,f.computeVertexNormals()}}function w({index:B,next:j,spin:X,yaw:Y,resolution:q}){const J=Math.abs(X),I=kg((J-.33)/.34);e.value=0,S(B,j,I,J>0?j:B);const se=L[B],me=L[j],Q=v.uniforms.gold.value.copy(se[0]).lerp(me[0],I);for(const pe of J>0?[B,j]:[B]){g[pe].metal.uniforms.gold.value.copy(Q);for(const Ee of g[pe].enamels)Ee.uniforms.hi.value.copy(se[1]).lerp(me[1],I),Ee.uniforms.lo.value.copy(se[2]).lerp(me[2],I)}return a.rotation.set(.065,Math.PI*X-.12*Math.cos(Math.PI*X)**2-Y,-.045,"ZXY"),a.scale.setScalar(1.43),n.width!==q&&i.setSize(q,q,!1),i.render(s,r),n}function k(){const B=new Set([f]);s.traverse(j=>{var X;if(j.isMesh){B.add(j.geometry);for(const Y of[j.material].flat())B.add(Y),(X=Y.uniforms.shade)!=null&&X.value&&B.add(Y.uniforms.shade.value)}}),B.forEach(j=>j.dispose()),i.dispose()}return{render:w,dispose:k}}const Bg="/mimo_portfolio/assets/medal-0-oAZ_JQk3.png",Hg="/mimo_portfolio/assets/medal-1-BnDlYfV_.png",zg="/mimo_portfolio/assets/medal-2-bj73t6y2.png",Vg="/mimo_portfolio/assets/medal-3-Cjn8XAqT.png",Gg="/mimo_portfolio/assets/medal-4-B6Y3RZFa.png",Gs=[[Bg,"合约带单狂人","Futures lead trader"],[Hg,"直播流量风暴","Live sensation"],[zg,"现货收益之王","Spot trading champion"],[Vg,"社区人气爆棚","Community favourite"],[Gg,"策略交易达人","Strategy expert"]],Zc=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;function jg({index:n,choose:e,onFace:t,en:i}){const r=b.useRef(),s=b.useRef();return b.useEffect(()=>{const a=r.current;let o,l,c,u,h=0,p=0,g=n,x=n,v=!1;const m=()=>!c&&!u&&g===x&&p===0;function f(){const T=(c==null?void 0:c.progress)||0,S=T*T*(3-2*T),w=(c==null?void 0:c.to)??g,k=S*((c==null?void 0:c.direction)||1),B=S<.5?g:w;if(a.dataset.face!==String(B)&&t(B),a.dataset.face=B,a.dataset.rest=m(),o){const j=o.render({index:g,next:w,spin:k,yaw:p,resolution:Math.min(1024,Math.ceil(a.offsetWidth*Math.max(1.35,devicePixelRatio)))});j.parentNode!==a&&a.append(j)}else{a.style.setProperty("--angle",Math.PI*k-p+"rad");for(const[j,X]of Array.from(a.children).entries())X.hidden=j!==B}}function M(T){l=null;const S=Math.max(0,Math.min(48,T-h));if(h=T,Zc()&&!u&&(g=x,c=null,p=0),!u&&(p*=Math.exp(-S/88),Math.abs(p)<.002&&(p=0),!c&&x!==g&&Math.abs(p)<.06&&(c={to:x,progress:0,direction:x>g?1:-1}),c)){const w=x===g;c.progress+=(w?-1:1)*S/640,c.progress>=1?(g=c.to,c=null):w&&c.progress<=0&&(c=null)}f(),!u&&!m()&&(l=requestAnimationFrame(M))}function _(){l==null&&(h=performance.now(),M(h))}s.current={select(T){x=T,c&&c.progress<.3&&x!==g&&(c.to=x),Zc()&&(cancelAnimationFrame(l),l=null),_()},down(T){!T.isPrimary||T.button!==0||(v=!1,!c&&(u={id:T.pointerId,x:T.clientX,base:p},a.setPointerCapture(T.pointerId)))},move(T){if(T.pointerId!==(u==null?void 0:u.id))return;const S=u.x-T.clientX;Math.abs(S)>5&&(v=!0),v&&(p=u.base+S/a.clientWidth*Math.PI*2,l==null&&(l=requestAnimationFrame(M)))},up(T){T.pointerId===(u==null?void 0:u.id)&&(u=null,p=Math.atan2(Math.sin(p),Math.cos(p)),_())},canTap:()=>!v};const y=new ResizeObserver(f);y.observe(a);let L;const E=()=>{if(a.isConnected)try{o=Og(),f()}catch{o==null||o.dispose(),o=null,f()}},C=new IntersectionObserver(([T])=>{T.isIntersecting&&(C.disconnect(),window.requestIdleCallback?L=window.requestIdleCallback(E,{timeout:450}):E())},{rootMargin:"520px"});return C.observe(a),()=>{L!=null&&window.cancelIdleCallback(L),C.disconnect(),y.disconnect(),cancelAnimationFrame(l),o==null||o.dispose()}},[]),b.useEffect(()=>s.current.select(n),[n]),d.jsx("button",{ref:r,className:"cw-enamel","aria-label":i?"Drag to rotate the badge or tap for the next one":"拖动旋转徽章，点按换一枚",onPointerDown:a=>s.current.down(a),onPointerMove:a=>s.current.move(a),onPointerCancel:a=>s.current.up(a),onPointerUp:a=>s.current.up(a),onLostPointerCapture:a=>s.current.up(a),onClick:a=>{(!a.detail||s.current.canTap())&&e((n+1)%Gs.length)},children:Gs.map(([a,o],l)=>d.jsx("img",{alt:"",hidden:l!==1,src:a},o))})}const Wg=["238 134 159","99 99 255","252 163 70","250 113 160","129 113 255"];function Zg({en:n}){const[e,t]=b.useState(1),[i,r]=b.useState(1);return d.jsxs("section",{className:"cw-community",children:[d.jsxs("div",{className:"cw-catalog",children:[d.jsx("h2",{children:n?"Community badges":"社区徽章"}),d.jsx("div",{className:"cw-rail",role:"group","aria-label":n?"Select badge":"选择徽章",children:Gs.map(([s,a,o],l)=>d.jsx("button",{className:"cw-choice","aria-label":n?o:a,"aria-pressed":e===l,onClick:()=>t(l),children:d.jsx("img",{alt:"",draggable:"false",src:s})},a))})]}),d.jsxs("div",{className:"cw-plinth",children:[Wg.map((s,a)=>d.jsx("span",{className:"cw-studio","aria-hidden":"true",style:{"--tone":s,opacity:e===a?1:0}},s)),d.jsx(jg,{index:e,choose:t,onFace:r,en:n}),d.jsx("h3",{"aria-live":"polite",children:d.jsx("span",{children:Gs[i][n?2:1]},i)})]})]})}const qg="/mimo_portfolio/assets/role-0-CtFAPaca.png",Xg="/mimo_portfolio/assets/role-1-B5w6n8gZ.png",Yg="/mimo_portfolio/assets/role-10-DqGj2fd1.png",$g="/mimo_portfolio/assets/role-11-BhX7B60r.png",Kg="/mimo_portfolio/assets/role-12-BjYtUrpr.png",Jg="/mimo_portfolio/assets/role-13-BdxjeKp3.png",Qg="/mimo_portfolio/assets/role-14-DJwHt_UG.png",e4="/mimo_portfolio/assets/role-15-yUcukYk5.png",t4="/mimo_portfolio/assets/role-16-CuFVLhGi.png",n4="/mimo_portfolio/assets/role-17-Cu6GoBxZ.png",i4="/mimo_portfolio/assets/role-18-DkndWXsn.png",r4="/mimo_portfolio/assets/role-19-0jHA8eC4.png",s4="/mimo_portfolio/assets/role-2-oMjsaPyx.png",a4="/mimo_portfolio/assets/role-20-BVAnDX6n.png",o4="/mimo_portfolio/assets/role-21-BkFsBHCU.png",l4="/mimo_portfolio/assets/role-22-B4YyFmLk.png",c4="/mimo_portfolio/assets/role-23-C5YR_1-A.png",u4="/mimo_portfolio/assets/role-24-xdvl4TQy.png",d4="/mimo_portfolio/assets/role-25-w_y0KAUy.png",h4="/mimo_portfolio/assets/role-26-DuRolxke.png",f4="/mimo_portfolio/assets/role-27-hqZj-qPu.png",p4="/mimo_portfolio/assets/role-28-Pdv1H8-E.png",m4="/mimo_portfolio/assets/role-29-D-HCwOvj.png",g4="/mimo_portfolio/assets/role-3-CaZ8D7hf.png",x4="/mimo_portfolio/assets/role-30-CO3hQXbd.png",v4="/mimo_portfolio/assets/role-31-D8jM92Gq.png",_4="/mimo_portfolio/assets/role-4-CGZeNVi-.png",y4="/mimo_portfolio/assets/role-5-Drmtf3rw.png",M4="/mimo_portfolio/assets/role-6-BrDaAhEl.png",S4="/mimo_portfolio/assets/role-7-MC__EhX3.png",b4="/mimo_portfolio/assets/role-8-CWBVxrdN.png",w4="/mimo_portfolio/assets/role-9-CbaVZEJi.png",cr=[["老鲨鱼","SHARK","先算赔率，再分批建仓","仓位结构稳，风险收益比清晰","过度优化，错过启动段"],["钻石手","HODL","跟随成熟共识，确认后分批加仓","抓主线、拿得住、抗噪",'容易在"共识顶"入场'],["第六感","SENSE","先找故事源头，再长线布局","嗅觉灵，能提前卡位","太信叙事，忽略止盈"],["梭哈","YOLO","看群体情绪确认方向，一上车就长拿","扛得住波动，拿得住共识","情绪共识翻车时反应慢"],["老兵","SIR","长线低频，规则化分批，主动做风险检查","回撤控制强，稳健耐打","太保守，错过结构性机会"],["余额宝","EARN","只跟成熟共识，慢慢加仓、慢慢赢","少犯错，长期复利友好",'永远在等"更确认"的点'],["躺赢","EZ","先收藏观察，再分批布局，不追高","进场舒服，情绪波动小","行情加速时容易踏空"],["咸鱼","SALTY","热度冷却后才动，先看再买","少犯错，心态稳",'利润被"安全感"吃掉'],["炼金术师","ALCH-R","先搭策略框架，再慢慢扩仓","结构化强，可复制","太追求完美，行动偏慢"],["沉思者","OG","共识+链上数据双确认才加仓","容错高，不容易踩雷","确认太久错过窗口"],["土狗教父","DEGEN","主动挖线索，敢早进，长拿等发酵","早期卡位能力强","越跌越补，回撤扩大"],["应援团","FAN","跟着共识浪潮长拿，重叙事与氛围",'拿得住"共识加成"',"共识翻面时容易慢半拍"],["链上金库","DEFI","复利优先，收益滚仓","现金流稳定，节奏稳","低估尾部风险/黑天鹅"],["鲸鱼","WHALE","跟共识做稳健配置，慢确认慢加仓","耐久、抗波动","机会来得快就错过"],["遛链侠","WALKER","轻仓多次出手，慢慢滚大","心态稳，能等到好机会",'凭感觉加码，"温柔超重"'],["链上NPC","NPC","等确认再动，稳中求进","少犯错，回撤小",'等到"永远更好"的点'],["合约战神","PERP-G","拆结构找失衡，快进快出","读盘准，反应快","手太勤，手续费/情绪磨损"],["闪电侠","FLASH","共识确认就冲一段，打完就撤","吃启动段很强","假突破骗单"],["纯种赌狗","DEGEN","追势上车，吃波动，靠直觉抓节奏","执行快，抓趋势段","追涨杀跌"],["FOMO","FOMO","看群里热就冲，情绪驱动短打","热点跟得快","群体转向就被甩"],["套利狙击手","SNIPE","按规则短打，入退有表","稳定、可持续","极端行情规则失灵焦虑"],["尼奥","MATRIX","共识确认后按规则做波段","胜率高，回撤小","错过最肥的一段"],["波段大师","SWING","先小仓试错，再决定是否加码","心态稳，不容易爆炸","太谨慎，踏空趋势段"],["学生","NOOB","看群体情绪拐点做小波段","对情绪转折敏感","假热度误导"],["科学家","BOT","算Gas/滑点/路径后精准出手","执行精细，成本敏感","抠太细错时机"],["土狗雷达","MEME","跟链上热点，但会先确认再冲","不盲冲，少踩坑","确认太久，热度没了"],["冲冲冲","LFG","哪里有波动就去哪里，直觉驱动","适应快，能吃第一波","仓位失控"],["接盘侠","JIUCAI","跟随社群热潮上链短冲","跟热点快","热潮退得也快"],["撸毛永动机","GRIND","区间切小块，规则化收割","低回撤，高胜率","趋势行情容易被带走"],["空投捕手","WAGMI","跟随共识区间做节奏，稳稳拿小块","曲线平滑、耐久","突然加速时踏空"],["纸手","PAPER","边观察边出手，跟节奏调仓","适应强，顺势快","太随性，复盘散"],["吃瓜群众","GUA","跟同温层情绪做小波段，不恋战","能避开最上头时刻","假共识带偏节奏"]],E4=[["Weighs the odds before buying in stages.","A clear risk budget.","May miss the first move."],["Builds a position as conviction grows.","Tunes out the noise.","May arrive at peak hype."],["Looks for the source of a story early.","Spots emerging trends.","Can get attached to a story."],["Commits when the crowd agrees.","Rides out volatility.","Slow to notice a mood shift."],["Checks risk on every planned entry.","Keeps losses in check.","Can be too cautious."],["Builds up slowly on familiar ground.","Patient and consistent.","Keeps waiting for proof."],["Watches first, then buys in stages.","Stays calm under pressure.","May miss a sudden rally."],["Waits for the hype to settle.","Rarely rushes in.","Waits too long for safety."],["Builds a system before scaling up.","Repeatable process.","Perfection slows execution."],["Checks sentiment against on-chain data.","Filters out weak ideas.","May miss a short opening."],["Digs for early clues and waits.","Finds new stories early.","May keep adding to a loss."],["Sticks to a popular narrative.","Stays with a trend.","Slow to see a reversal."],["Rolls earnings back into positions.","Steady cash flow.","Underestimates rare events."],["Builds slowly around consensus.","Handles volatility.","May miss a brief opening."],["Makes frequent, small moves.","Patient with entries.","Small bets can pile up."],["Waits for a clear signal to act.","Makes fewer errors.","Always wants a better entry."],["Trades short-lived imbalances.","Reads the market quickly.","Costs rise with frequency."],["Moves at the first clear signal.","Fast off the mark.","Prone to false breakouts."],["Follows momentum by instinct.","Acts quickly on a trend.","May buy high and sell low."],["Moves with the buzz in group chats.","Quick to spot a trend.","Caught out by mood swings."],["Plans entries and exits in advance.","Follows a clear routine.","Rules can fail in extremes."],["Waits for consensus to trade a swing.","Disciplined timing.","May miss the main move."],["Starts small before committing.","Composed under pressure.","Hesitation can cost time."],["Looks for a change in crowd sentiment.","Sensitive to mood shifts.","Can mistake noise for interest."],["Checks fees, slippage and routing.","Precise execution.","Details can slow decisions."],["Verifies on-chain buzz before moving.","Avoids impulsive trades.","Interest can fade first."],["Goes wherever prices move.","Adapts quickly.","Position sizes can get away."],["Follows community buzz on-chain.","Finds trends quickly.","Buzz fades just as quickly."],["Splits a range into small trades.","Follows a routine.","Breakouts can catch it out."],["Follows a familiar trading range.","Steady and patient.","Fast moves can get away."],["Adjusts positions as things change.","Goes with the flow.","Hard to review the process."],["Follows short swings in a small circle.","Knows when to step back.","Echo chambers can mislead."]],A4=`#version 300 es
void main(){
 vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 gl_Position=vec4(p*2.-1.,0.,1.);
}`,C4=`#version 300 es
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
 if(rank<.5)rgb=mix(rgb,vec3(.9,.92,.985),.32);
 if(rank>1.5){
   float glint=pow(.5+.5*cos(shaft*14.+st.x*4.),8.);
   rgb=mix(rgb,vec3(1.,.91,.72),.25+glint*.34);
 }
 if(rank>2.5){
   vec2 cells=mat2(1.,.65,-.72,.65)*p*6.;
   vec2 a=fract(cells);
   float shard=noise(floor(cells)+step(a.x,a.y)*.37);
   float sparkle=pow(.5+.5*cos(15.*shard+shaft*6.-2.*t.y),6.);
   vec3 opal=mix(vec3(.54,.67,1.),vec3(.88,.99,1.),.5+.44*sin(shaft*9.));
   rgb=mix(rgb,opal,.54)+.095*(shard-.5)+sparkle*.19;
 }
 color=vec4(rgb,1.);
}`;let Ms;function T4(){const n=document.createElement("canvas"),e=n.getContext("webgl2",{alpha:!1,antialias:!1,depth:!1,preserveDrawingBuffer:!0});if(!e)return null;const t=e.createProgram();for(const[c,u]of[[e.VERTEX_SHADER,A4],[e.FRAGMENT_SHADER,C4]]){const h=e.createShader(c);if(e.shaderSource(h,u),e.compileShader(h),!e.getShaderParameter(h,e.COMPILE_STATUS))return console.warn(e.getShaderInfoLog(h)),null;e.attachShader(t,h),e.deleteShader(h)}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))return null;e.useProgram(t);const i=c=>e.getUniformLocation(t,c),r=i("size"),s=i("tilt"),a=i("kind"),o=i("rank");return{canvas:n,draw:(c,u,h,p)=>{e.viewport(0,0,n.width,n.height),e.uniform2f(r,n.width,n.height),e.uniform2f(s,c,u),e.uniform1f(a,h),e.uniform1f(o,p),e.drawArrays(e.TRIANGLES,0,3)},gl:e}}const Xo=new WeakMap;function _l(n,e,t){var i;(i=Xo.get(n))==null||i(e,t)}function R4(n,e){const t=n.closest(".cw-pin-card");if(!t)return;const i=Number(n.closest(".pearl").dataset.tier),r=matchMedia("(prefers-reduced-motion: reduce)");(!Ms||Ms.gl.isContextLost())&&(Ms=T4());const s=Ms;s&&n.append(s.canvas);let a=0,o=0,l=0,c=0,u=0,h=performance.now(),p=!r.matches;function g(){t.style.setProperty("--lx",a.toFixed(4)),t.style.setProperty("--ly",o.toFixed(4)),s&&s.draw(a,o,e,i)}function x(){if(s){const M=Math.max(405,Math.min(840,Math.ceil(t.offsetWidth*Math.max(2,devicePixelRatio))));s.canvas.width=M,s.canvas.height=Math.round(M*4.46/3)}g()}function v(M){if(u=0,p){const y=Math.max(0,Math.min(1,(M-h-240)/1390));l=-.82*Math.sin(y*Math.PI*2)*Math.sin(y*Math.PI),c=.55*Math.sin(y*Math.PI*2.7)*Math.sin(y*Math.PI),p=y<1}a+=(l-a)*.22,o+=(c-o)*.22;const _=p||Math.abs(a-l)+Math.abs(o-c)>.002;_||(a=l,o=c),g(),_&&(u=requestAnimationFrame(v))}const m=(M,_)=>{p=!1,l=r.matches?0:M,c=r.matches?0:_,u||(u=requestAnimationFrame(v))};Xo.set(t,m);const f=new ResizeObserver(x);return f.observe(t),x(),p&&(u=requestAnimationFrame(v)),()=>{f.disconnect(),cancelAnimationFrame(u),Xo.delete(t),(s==null?void 0:s.canvas.parentNode)===n&&n.removeChild(s.canvas)}}const L4=n=>String(n+1).padStart(3,"0"),P4=[1,0,2,0,3,2,1,1,2,0,3,2,1,1,3,0,2,3,0,1,3,0,3,1,0,3,2,1,3,2,0,3],yl=n=>n===1?3:[8,16,21].includes(n)?2:[0,4,12,13,17,20,24,29].includes(n)?1:0,Yo=(n,e)=>(e?["Base","Rare","Collector","Unique"]:["普通","稀有","典藏","特级"])[yl(n)];function N4({id:n}){const e=yl(n);if(!e)return null;const t=[0,7,13,24][e];return d.jsx("span",{"aria-hidden":"true",className:"prism-flash","data-tier":e,children:Array.from({length:t},(i,r)=>{const s=(r+.225)*Math.PI*2/t;return d.jsx("i",{style:{"--endX":Math.cos(s)*(59+r%3*5+e*4)+"%","--endY":Math.sin(s)*(50+r%3*4+e*3)+"%","--gap":r*49%190+100+"ms","--scale":(.48+r%5*.19)*e*.48}},r)})})}function I4({edition:n}){const e=b.useRef();return b.useLayoutEffect(()=>R4(e.current,n),[n]),d.jsx("span",{className:"pearl-light",ref:e,"aria-hidden":"true"})}function qc(){return d.jsx("svg",{className:"pearl-seal",viewBox:"0 0 60 60","aria-hidden":"true",fill:"currentColor",children:d.jsx("path",{d:"M26 8Q30 30 50 34Q30 38 26 60Q22 38 2 34Q22 30 26 8M46 0Q48 11 58 13Q48 15 46 26Q44 15 34 13Q44 11 46 0"})})}function F4({text:n,en:e}){if(e||n.length<=12)return n;const t=n.split("，");if(t.length===1)return n;const i=t.slice(0,-1).map((r,s)=>t.slice(0,s+1).join("，").length).sort((r,s)=>Math.abs(2*r+1-n.length)-Math.abs(2*s+1-n.length))[0];return Math.max(i+1,n.length-i-1)>13?n:d.jsxs(d.Fragment,{children:[n.slice(0,i+1),d.jsx("br",{}),n.slice(i+1)]})}function Xc({id:n,src:e,back:t=!1,en:i,mini:r=!1}){const[s,a,...o]=cr[n],l=i?E4[n]:o,c=P4[n],u=yl(n),h=d.jsxs("span",{className:"pearl-rank",children:[d.jsx(qc,{}),d.jsx("b",{children:Yo(n,i)})]}),p=d.jsxs("span",{className:"pearl-brand",children:[d.jsx("img",{src:Nr,alt:""}),"CoinW"]}),g=d.jsxs("span",{className:"pearl-serial",children:["Nº ",L4(n)]});return d.jsxs("span",{className:"cw-card pearl","data-back":t,"data-edition":c,"data-tier":u,"data-mini":r,"data-role":a,children:[d.jsxs("span",{className:"pearl-side pearl-front",children:[!r&&d.jsx(I4,{edition:c}),p,g,d.jsx("span",{className:"pearl-shadow"}),d.jsx("img",{className:"pearl-gary",src:e,alt:"",draggable:"false"}),d.jsxs("span",{className:"pearl-info",children:[d.jsx("strong",{style:{"--length":a.length},children:a}),d.jsxs("span",{className:"pearl-type",children:["GARY ",d.jsx("i",{})," ",i?"TRADER DNA":s]})]}),h]}),!r&&d.jsxs("span",{className:"pearl-side pearl-back",children:[d.jsx("span",{className:"gene-mark","aria-hidden":"true"}),d.jsx("span",{className:"gene-head",children:"Trader DNA"}),g,d.jsxs("span",{className:"gene-name",children:[i?a:s,!i&&s!==a&&d.jsx("span",{className:"gene-alias",children:a})]}),d.jsx("span",{className:"gene-lead",children:d.jsx(F4,{text:l[0],en:i})}),d.jsxs("span",{className:"gene-notes",children:[d.jsxs("span",{children:[d.jsx("em",{children:i?"Strength":"强项"}),d.jsx("span",{children:l[1]})]}),d.jsxs("span",{children:[d.jsx("em",{children:i?"Blind spot":"盲点"}),d.jsx("span",{children:l[2]})]})]}),p,d.jsxs("span",{className:"gene-code",children:[d.jsx(qc,{}),Yo(n,i)]})]})]})}const D4=`#version 300 es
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
}`,U4=`#version 300 es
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
}`,on=(n,e=0,t=1)=>Math.max(e,Math.min(t,n));function k4(n,e,t){const i=n.createShader(e);if(n.shaderSource(i,t),n.compileShader(i),!n.getShaderParameter(i,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(i));return i}function O4(n){const e=document.createElement("canvas"),t=e.getContext("webgl2",{alpha:!0,antialias:!0,depth:!0,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!t)return null;e.className="cw-curled-foil",e.setAttribute("aria-hidden","true");const i=t.createProgram();for(const[x,v]of[[t.VERTEX_SHADER,D4],[t.FRAGMENT_SHADER,U4]]){const m=k4(t,x,v);t.attachShader(i,m),t.deleteShader(m)}if(t.linkProgram(i),!t.getProgramParameter(i,t.LINK_STATUS))throw Error(t.getProgramInfoLog(i));t.useProgram(i),t.enable(t.DEPTH_TEST);const r=238,s=14,a=[],o=[];for(let x=0;x<=s;x++)for(let v=0;v<=r;v++){if(a.push(v/r,x/s),v===r||x===s)continue;const m=x*(r+1)+v,f=m+r+1;o.push(m,f,m+1,m+1,f,f+1)}t.bindBuffer(t.ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ARRAY_BUFFER,new Float32Array(a),t.STATIC_DRAW),t.enableVertexAttribArray(0),t.vertexAttribPointer(0,2,t.FLOAT,!1,0,0),t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,t.createBuffer()),t.bufferData(t.ELEMENT_ARRAY_BUFFER,new Uint16Array(o),t.STATIC_DRAW),t.bindTexture(t.TEXTURE_2D,t.createTexture());function l(x){t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,x),t.generateMipmap(t.TEXTURE_2D)}l(n);const c=t.getUniformLocation(i,"motion"),u=t.getUniformLocation(i,"crop"),h=t.getUniformLocation(i,"curve");function p(x,v,m){const f=Math.round(on(x*devicePixelRatio*1.5,540,990));e.width=f*2,e.height=Math.round(f*.96),t.viewport(0,0,e.width,e.height),t.uniform4f(u,v,m,(1-v)/2,(1-m)/2)}function g(x,v,m,f,M){t.uniform4fv(h,M),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniform4f(c,x,v,m,f),t.drawElements(t.TRIANGLES,o.length,t.UNSIGNED_SHORT,0)}return{canvas:e,gl:t,size:p,paint:g,upload:l}}function B4([n,e,t,i],r,s){const a=Math.sqrt(1-n*n),o=Math.max(0,(r-.014)*a-.026*n),l=Math.min(t,o/e),c=l-Math.max(0,o-t*e)/i,u=o-e*Math.sin(l)-i*(Math.sin(l)-Math.sin(c)),h=e*(1-Math.cos(l))+i*(Math.cos(c)-Math.cos(l)),p=on((o-.001)/.139),g=.014+a*u,x=.143-n*u-.19*h-p*p*(3-2*p)*.014*s;return[g+(g-.5)*.26*h,x+(x-.155)*.26*h]}let Kt;function H4(n){var C,T;if(matchMedia("(prefers-reduced-motion:reduce)").matches)return null;const e=(C=n.closest("#portfolio"))==null?void 0:C.querySelector(".optic");let t;const i=new Float32Array(4);function r(){t=null,e==null||e.style.removeProperty("--peel-dx"),e==null||e.style.removeProperty("--peel-dy")}let s,a=!1;const o=getComputedStyle(n.querySelector(".cw-top-foil")),[l,c]=o.backgroundSize.split(" ").map(parseFloat),u=S=>{a||!S||!n.isConnected||(s=S,S.size(n.offsetWidth,100/l,100/c),n.appendChild(S.canvas))},h=(T=n.closest(".cw-collect"))==null?void 0:T.dataset.print;if(Kt&&Kt.plateId===h&&!Kt.gl.isContextLost())u(Kt);else{const S=new Image;S.src=o.backgroundImage.slice(5,-2),S.decode().then(()=>{a||(Kt&&!Kt.gl.isContextLost()?Kt.upload(S):Kt=O4(S),Kt&&(Kt.plateId=h),u(Kt))}).catch(()=>{})}let p=0,g=0,x=0,v=0,m=0,f=0,M=0,_=0,y=null;function L(S){if(M=0,a)return;const w=on((S-_)*.001,.002,.034);_=S;const k=p;if(!m){const B=on((x-p)*(1-Math.exp(-w*(y?27:31))),-w*3.6,w*3.6);p+=B,Math.abs(x-p)<.003&&(p=x),g+=(v-g)*(1-Math.exp(-w*18)),f+=(on((p-k)/w/3.6)-f)*(1-Math.exp(-w*21))}if(m&&(m=on(m+w/.46)),p>0&&s&&!s.gl.isContextLost()){if(i[0]=.195+.025*Math.cos(5*p)+g*.21+.06*f,i[1]=.01+p*(.133+.012*f+.016*g)+.052*m,i[2]=3.38-.13*f+.11*Math.sin(p*5)+.66*Math.sin(8*m)*Math.exp(-2*m),i[3]=.024+p*(.49-.085*g),s.paint(p,g,m,f,i),e&&t&&n.dataset.grip){const[B,j]=B4(i,p,f),X=on(p/.105);e.style.setProperty("--peel-dx",((B-t.x)*t.width*X).toFixed(2)+"px"),e.style.setProperty("--peel-dy",((j-t.y*4/3)*t.width*X).toFixed(2)+"px")}n.dataset.peeling="true",s.canvas.style.opacity=String(on((1-m)*1.9))}else delete n.dataset.peeling,p===0&&r();if(n.style.setProperty("--pull",p),n.style.setProperty("--torn",p*100+"%"),y&&p===1&&!m){m=.001;const B=y;y=null,r(),B()}(m>0&&m<1||!m&&(p!==x||Math.abs(g-v)>.002||f>.003))&&(M=requestAnimationFrame(L))}function E(S,w,k){a||m||y||(k&&S>0?t=k:r(),x=on(S)*(s&&!s.gl.isContextLost()?.705:1),v=on(w,-.39,1),M||(_=performance.now()-12,M=requestAnimationFrame(L)))}return{pull:E,finish(S){if(!s||s.gl.isContextLost()){cancelAnimationFrame(M),r(),S();return}E(1,v,t),x=1,y=S},destroy(){a=!0,r(),cancelAnimationFrame(M),(s==null?void 0:s.canvas.parentNode)===n&&s.canvas.remove()}}}function Ns(){return d.jsxs("span",{className:"cw-deal","aria-hidden":"true",children:[d.jsx("span",{className:"cw-sachet",children:d.jsxs("span",{className:"cw-pouch-print",children:[d.jsx("span",{className:"cw-ink-art"}),d.jsx("span",{className:"cw-package-mark",children:d.jsx("b",{children:"CoinW"})})]})}),d.jsx("span",{className:"cw-seam-edge"}),d.jsx("span",{className:"cw-fixed-seal",children:d.jsx("span",{className:"cw-top-foil"})}),d.jsx("span",{className:"cw-lift-seal",children:d.jsx("span",{className:"cw-top-foil"})}),d.jsx("span",{className:"cw-rip-tape"}),d.jsx("span",{className:"cw-rip-grip",children:d.jsx("svg",{viewBox:"0 0 24 12",children:d.jsx("path",{d:"M6 3v6m3-6v6m5-6 3 3-3 3",fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.35"})})})]})}function z4({en:n,onTear:e,stage:t,started:i}){const r=b.useRef(null),s=b.useRef(null);b.useEffect(()=>{const h=H4(t.current);return s.current=h,()=>{h==null||h.destroy(),s.current=null}},[t]);function a(h,p,g=0,x){if(s.current){s.current.pull(p,g,x);return}const v=Math.max(0,Math.min(1,p));h.style.setProperty("--pull",v),h.style.setProperty("--torn",v*100+"%")}function o(h){if(i.current!=="sealed")return;i.current="breaking",r.current=null;const p=()=>{delete h.dataset.grip,i.current==="breaking"&&(i.current="open",h.style.setProperty("--pull","1"),h.style.setProperty("--torn","100%"),e())};s.current?s.current.finish(p):p()}function l(h){i.current!=="breaking"&&(r.current=null,delete h.dataset.grip,i.current==="sealed"&&a(h,0))}function c(h){if(i.current!=="sealed"||!h.isPrimary)return;const p=h.currentTarget,g=p.getBoundingClientRect(),x=(h.clientX-g.left)/g.width,v=(h.clientY-g.top)/g.height;if(!r.current){if(v<-.04||v>.26||x<-.08||x>.31||h.pointerType!=="mouse"&&h.type!=="pointerdown")return;r.current={x,y:v,pid:h.pointerId}}const m=r.current;if(m.pid!==h.pointerId)return;if(h.type==="pointerdown"&&h.button===0&&p.setPointerCapture(h.pointerId),v<-.34||v>.43||x<-.15){l(p);return}const f=x-m.x;p.dataset.grip="true",a(p,f/(.88-m.x),(m.y-v)*4.9,{x,y:v,width:g.width}),x>=.88&&f>.49&&o(p)}function u(h){const p=h.currentTarget;p.hasPointerCapture(h.pointerId)||(r.current&&h.clientX>=p.getBoundingClientRect().right&&c(h),l(p))}return d.jsx("button",{type:"button",className:"cw-pack cw-unpack",ref:t,"aria-label":n?"Tear the top from left to right":"从左向右撕开封口",onPointerMove:c,onPointerDown:c,onPointerEnter:h=>{h.pointerType==="mouse"&&c(h)},onPointerLeave:u,onPointerUp:h=>{r.current&&c(h),l(h.currentTarget)},onPointerCancel:h=>l(h.currentTarget),onClick:h=>{h.detail===0&&o(h.currentTarget)},children:d.jsx(Ns,{})})}const V4=Object.assign({"/src/coinw/gallery/role-0.png":qg,"/src/coinw/gallery/role-1.png":Xg,"/src/coinw/gallery/role-10.png":Yg,"/src/coinw/gallery/role-11.png":$g,"/src/coinw/gallery/role-12.png":Kg,"/src/coinw/gallery/role-13.png":Jg,"/src/coinw/gallery/role-14.png":Qg,"/src/coinw/gallery/role-15.png":e4,"/src/coinw/gallery/role-16.png":t4,"/src/coinw/gallery/role-17.png":n4,"/src/coinw/gallery/role-18.png":i4,"/src/coinw/gallery/role-19.png":r4,"/src/coinw/gallery/role-2.png":s4,"/src/coinw/gallery/role-20.png":a4,"/src/coinw/gallery/role-21.png":o4,"/src/coinw/gallery/role-22.png":l4,"/src/coinw/gallery/role-23.png":c4,"/src/coinw/gallery/role-24.png":u4,"/src/coinw/gallery/role-25.png":d4,"/src/coinw/gallery/role-26.png":h4,"/src/coinw/gallery/role-27.png":f4,"/src/coinw/gallery/role-28.png":p4,"/src/coinw/gallery/role-29.png":m4,"/src/coinw/gallery/role-3.png":g4,"/src/coinw/gallery/role-30.png":x4,"/src/coinw/gallery/role-31.png":v4,"/src/coinw/gallery/role-4.png":_4,"/src/coinw/gallery/role-5.png":y4,"/src/coinw/gallery/role-6.png":M4,"/src/coinw/gallery/role-7.png":S4,"/src/coinw/gallery/role-8.png":b4,"/src/coinw/gallery/role-9.png":w4}),Yc=cr.map((n,e)=>V4["/src/coinw/gallery/role-"+e+".png"]),ln=(n,e=0,t=1)=>Math.max(e,Math.min(n,t)),Sn=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Ss=(n,e)=>cr[n][e?1:0];function G4(){const n=cr.map((e,t)=>t);for(let e=n.length-1;e>0;e--){const t=Math.floor(Math.random()*(e+1));[n[e],n[t]]=[n[t],n[e]]}return n}function j4(n){if(n.pointerType==="touch"||Sn())return;const e=n.currentTarget,t=e.getBoundingClientRect();e.dataset.direct="true",_l(e,ln((n.clientX-t.left)/t.width)*2-1,ln((n.clientY-t.top)/t.height)*2-1)}function _r(n){_l(n.currentTarget,0,0)}const $c=(n=!1)=>Array.from({length:35},(e,t)=>(t/34*100).toFixed(3)+"% "+(n?99.4-t%2*2.2:.6+t%2*2.2)+"%").join(","),W4={"--upper":"polygon("+$c()+",100% 100%,0 100%)","--lower":"polygon(0 0,100% 0,"+$c(!0).split(",").reverse().join(",")+")"},wu=new URLSearchParams(location.search);var l0;const Eu=(l0=wu.get("pack"))==null?void 0:l0.toLowerCase(),$o=["a","b","c"].includes(Eu),Au=$o?"mimo.coinw.box.proof":wu.get("curl")==="1"?"mimo.coinw.box.curl":"mimo.coinw.box",Cu=()=>{const n=G4();return{columns:Array.from({length:5},(e,t)=>n.filter((i,r)=>r%5===t)),stored:[],current:null}};function Z4(){var n,e;try{const t=JSON.parse(sessionStorage.getItem(Au));if(((n=t==null?void 0:t.columns)==null?void 0:n.length)===5&&t.columns.every(Array.isArray)){const i=[...t.columns.flat(),...t.stored];if(i.length===32&&new Set(i).size===32&&i.every(r=>Number.isInteger(r)&&cr[r]))return{...t,loose:t.loose&&((e=t.columns[t.loose.slot])==null?void 0:e[0])===t.loose.id?t.loose:null}}}catch{}return Cu()}function q4(n){const e=n.columns.flatMap((r,s)=>r.map((a,o)=>({id:a,pos:s+o*5}))).sort((r,s)=>r.pos-s.pos).map(r=>r.id);if(!e.length)return Cu();const t=e.length<=5?1:5,i=[...e.slice(t),...e.slice(0,t)];return{...n,columns:n.columns.map((r,s)=>i.filter((a,o)=>o%5===s))}}function X4({en:n,run:e,busy:t,empty:i,turning:r}){const s=b.useRef(null);function a(o){s.current=null,o.currentTarget.style.removeProperty("--rolling")}return d.jsxs("button",{className:"cw-shift","aria-disabled":t||r,onClick:e,onPointerDown:o=>{r||(s.current=o.clientX,o.currentTarget.setPointerCapture(o.pointerId))},onPointerMove:o=>{s.current!=null&&o.currentTarget.style.setProperty("--rolling",ln(o.clientX-s.current,-54,54)+"px")},onPointerUp:a,onPointerCancel:a,onLostPointerCapture:a,disabled:t,"aria-label":i?n?"Repack the box":"重新装盒":n?"Next row":"换一排",children:[d.jsx("span",{className:"cw-engraved",children:i?n?"Reset":"重装":n?"Next":"换排"}),d.jsx("span",{"aria-hidden":"true",className:"cw-knurl",children:d.jsx("i",{})})]})}function Y4({en:n,sample:e=null}){const[t,i]=b.useState(Z4),[r,s]=b.useState($o?Eu:"a");function a(O){const N=new URL(location.href);N.searchParams.set("pack",O),history.replaceState(history.state,"",N),s(O)}const[o,l]=b.useState(null),c=!!o,{stored:u,current:h}=t,p=(o||t).columns,[g,x]=b.useState(()=>Number.isInteger(e)&&cr[e]?e:null),[v,m]=b.useState(!1),f=g==null?t.loose:null,M=f||(g!=null?{id:g,slot:-1}:null),[_,y]=b.useState(null),L=_||M,E=b.useRef(),C=b.useRef("idle"),T=b.useRef(),S=b.useRef(),w=b.useRef(),k=b.useRef(),B=b.useRef(),j=b.useRef(),X=b.useRef(),Y=b.useRef(),q=b.useRef(!!t.loose),J=b.useRef(!1),I=b.useRef(!1);b.useEffect(()=>()=>{var O,N;clearTimeout(w.current),(O=X.current)==null||O.cancel(),(N=S.current)==null||N.cancel()},[]),b.useEffect(()=>{try{sessionStorage.setItem(Au,JSON.stringify(t))}catch{}},[t]);function se(O,N,Z){if(q.current||L||c)return;const A=O.currentTarget;T.current={source:A,rect:A.querySelector(".cw-deal").getBoundingClientRect()},q.current=!0,C.current="lifting",y({id:N,slot:Z})}function me(){!_||C.current!=="open"||(m(!1),i(O=>({...O,loose:_})),w.current=setTimeout(()=>{var O,N;C.current="idle",y(null),(N=(O=B.current)==null?void 0:O.querySelector(".cw-pin-card"))==null||N.focus({preventScroll:!0})},Sn()?0:835))}function Q(){var H;if(!_||C.current==="breaking"||C.current==="open"||C.current==="returning")return;C.current="returning";const O=E.current,N=T.current.source,Z=N.getBoundingClientRect(),A=O.getBoundingClientRect(),ee=()=>{C.current="idle",q.current=!1,y(null),requestAnimationFrame(()=>N.focus({preventScroll:!0}))},te=getComputedStyle(O).transform;if((H=S.current)==null||H.cancel(),Sn())return ee();const ce=O.getBoundingClientRect(),W="translate("+(Z.left+Z.width/2-ce.left-ce.width/2)+"px,"+(Z.top+Z.height/2-ce.top-ce.height/2)+"px) scale("+Z.width/ce.width+")";S.current=O.animate([{transform:te},{transform:W}],{duration:A.width<Z.width+4?90:350,easing:"cubic-bezier(.28,.04,.18,1)",fill:"both"}),S.current.onfinish=ee}b.useLayoutEffect(()=>{var Ie;if(!_||!E.current)return;const O=E.current,N=B.current,Z=N.getBoundingClientRect(),A=T.current.rect,ee=((Ie=document.querySelector(".mast"))==null?void 0:Ie.offsetHeight)||0,te=(ee+innerHeight)/2,ce=j.current.getBoundingClientRect().bottom,W=Math.max(ee+Z.height/2+10,Math.min(te-Z.height*.09,Z.top+Z.height/2+ee-k.current.getBoundingClientRect().top,Z.top+Z.height/2+innerHeight-ce-12)),H=k.current.querySelector(".cw-lid").getBoundingClientRect().top,le=matchMedia("(max-width:775px)").matches&&ce-H<=innerHeight-ee,F=le?0:ln(te-W,0,Z.height*.34);N.style.setProperty("--pouch-y",F+"px");const R=O.getBoundingClientRect(),ae=le?(H+ce)/2-te:R.top+R.height/2-te,he=A.left+A.width/2-R.left-R.width/2,ve=A.top+A.height/2-R.top-R.height/2,ge="translate("+he+"px,"+ve+"px) scale("+A.width/R.width+")",Fe=()=>{C.current==="lifting"&&(C.current="sealed",O.dataset.ready="true",O.focus({preventScroll:!0}))};if(Math.abs(ae)>2&&window.scrollBy({top:ae,behavior:Sn()?"instant":"smooth"}),Sn()){Fe();return}const Le=O.animate([{transform:ge},{transform:"translate("+he*.26+"px,"+(ve*.26-R.height*.06)+"px) rotate("+ln(he*.008,-3.5,3.5)+"deg) scale(.96)",offset:.53},{transform:"translate(0,0) rotate(0) scale(1)"}],{duration:510,easing:"cubic-bezier(.23,.72,.19,1)"});return S.current=Le,Le.onfinish=Fe,()=>Le.cancel()},[_]);function pe(O,N,Z){var te;const A=B.current;if((te=X.current)==null||te.cancel(),!A||Sn()){Z==null||Z();return}const ee=A.animate(O,{duration:N,easing:"cubic-bezier(.2,.78,.18,1)",fill:"forwards"});X.current=ee,ee.onfinish=()=>{ee.cancel(),X.current=null,Z==null||Z()}}b.useEffect(()=>{var ce,W,H;if(!M||!B.current||M===_)return;const O=j.current;f&&(O.scrollLeft=0);const N=f?k.current.querySelectorAll(".cw-stack")[f.slot]:O.querySelector('[data-id="'+g+'"]')||k.current.querySelectorAll(".cw-stack")[2],Z=B.current.getBoundingClientRect(),A=((ce=document.querySelector(".mast"))==null?void 0:ce.offsetHeight)||0,ee=()=>{if(!B.current||!O.isConnected||Y.current||I.current)return;const le=k.current.getBoundingClientRect();if(le.top>=innerHeight||le.bottom<=0)return;const F=O.getBoundingClientRect().bottom,R=B.current.offsetParent.getBoundingClientRect().top+B.current.offsetTop,ae=F>innerHeight-10?F-innerHeight+14:Math.min(0,R-A-12);Math.abs(ae)>1&&window.scrollBy({top:ae,behavior:Sn()?"instant":"smooth"})},te=requestAnimationFrame(()=>requestAnimationFrame(ee));if(N&&!f){const le=N.getBoundingClientRect(),F=le.left+le.width/2-Z.left-Z.width/2,R=le.top+le.height/2-Z.top-Z.height/2,ae="translate("+F+"px,"+R+"px) scale("+Math.min(le.width/Z.width,.88)+")";pe([{transform:ae,opacity:.54},{transform:"translateY(-3%) scale(1.025)",opacity:1,offset:.77},{transform:"none"}],460)}return e===null&&(k.current.matches(":focus-within")||(W=document.activeElement)!=null&&W.matches(":focus-visible"))&&((H=B.current.querySelector("button"))==null||H.focus({preventScroll:!0})),()=>cancelAnimationFrame(te)},[f,g]);function Ee(){var O;f||I.current||((O=X.current)==null||O.cancel(),x(null),m(!1))}function V(){if(!M||_||I.current)return;I.current=!0;const O=B.current,N=j.current,Z=f?N.querySelector(".cw-inlet"):N.querySelector('[data-id="'+M.id+'"]'),A=getComputedStyle(O).transform;O.style.removeProperty("transform");const ee=O.getBoundingClientRect(),te=(Z||N).getBoundingClientRect(),ce=te.left+te.width/2-ee.left-ee.width/2,W=te.top+te.height/2-ee.top-ee.height/2,H="translate("+ce+"px,"+W+"px) scale("+Math.min(.6,te.width/ee.width,te.height/ee.height)+")";pe([{transform:A},{transform:H,opacity:1}],310,()=>{if(f){const{slot:le,id:F}=f;i(R=>{var ae;return((ae=R.loose)==null?void 0:ae.id)===F?{...R,loose:null,current:F,stored:[F,...R.stored],columns:R.columns.map((he,ve)=>ve===le?he.slice(1):he)}:R}),q.current=!1}x(null),m(!1),I.current=!1,delete N.dataset.over,requestAnimationFrame(()=>{var le;return(le=N.querySelector('[data-id="'+M.id+'"]'))==null?void 0:le.focus({preventScroll:!0})})})}function z(O){var Z;if(_||O.button!==0||!O.isPrimary||I.current)return;(Z=X.current)==null||Z.cancel(),J.current=!1;const N=B.current.getBoundingClientRect();Y.current={id:O.pointerId,x:O.clientX,y:O.clientY,w:N.width,h:N.height,touch:O.pointerType!=="mouse",cx:N.left+N.width/2,cy:N.top+N.height/2},O.currentTarget.dataset.direct="true",_r(O),O.currentTarget.setPointerCapture(O.pointerId)}function D(O){const N=Y.current;if(!N){I.current||j4(O);return}if(N.id!==O.pointerId)return;const Z=O.clientX-N.x,A=O.clientY-N.y;if(!N.actual&&Math.hypot(Z,A)<(N.touch?8:5))return;if(N.actual||(N.tilt=Math.abs(Z)>.8*Math.abs(A)||A<0),N.actual=!0,N.tilt&&A>N.h*(N.touch?.12:.29)&&Math.abs(Z)<A&&(N.tilt=!1),N.tilt){J.current=!0,_l(O.currentTarget,ln(Z/(N.w*.4),-1,1),ln(A/(N.h*.32),-1,1));return}_r(O),J.current=!0;const ee=B.current,te=j.current,ce=te.getBoundingClientRect(),W=ln(A/Math.max(65,ce.top-N.y));let H=Sn()?1:1-.46*W,le=Z+(N.touch?(1-H)*(N.x-N.cx):0),F=A+(N.touch?(1-H)*(N.y-N.cy):0);const R=N.cy+F+N.h*H/2,ae=O.clientX>=ce.left&&O.clientX<=ce.right,he=N.touch&&A>=Math.max(40,N.h*.22)&&R>=ce.top+6;if(N.over=ae&&O.clientY<=ce.bottom+(N.touch?20:8)&&(O.clientY>=ce.top-(N.touch?12:8)||he),N.touch&&f){const ve=te.querySelector(".cw-inlet").getBoundingClientRect(),ge=ln((R-ce.top+N.h*.15)/(N.h*.31)),Fe=Math.min(ge,ln((A/N.h-.1)/.24)),Le=Fe*Fe*(3-2*Fe);H+=(Math.min(ve.width/N.w,ve.height/N.h)-H)*Le,le+=(ve.left+ve.width/2-N.cx-le)*Le,F+=(ve.top+ve.height/2-N.cy-F)*Le;const Ie=Math.min(ce.bottom,innerHeight)-N.h*H/2-4;F=Math.min(F,Ie-N.cy)}ee.dataset.drag="true",te.dataset.over=N.over?"true":"false",ee.style.transform="translate3d("+le+"px,"+F+"px,0) scale("+H+")"}function P(O,N=!1){const Z=Y.current;if(!Z||Z.id!==O.pointerId)return;N||D(O),Y.current=null,O.currentTarget.hasPointerCapture(Z.id)&&O.currentTarget.releasePointerCapture(Z.id);const A=B.current;if(delete A.dataset.drag,!Z.actual)return;if(Z.tilt){_r(O);return}if(Z.over&&!N){V();return}delete j.current.dataset.over;const ee=A.style.transform;A.style.removeProperty("transform"),pe([{transform:ee},{transform:"none"}],330)}function re(){if(c||M||q.current)return;const O=q4(t);Sn()?i(O):l(O)}b.useLayoutEffect(()=>{if(!o)return;let O=!1;const N=k.current.querySelector(".cw-chest").getAnimations({subtree:!0}).filter(Z=>{var A;return(A=Z.animationName)==null?void 0:A.startsWith("cw-feed-")});return Promise.allSettled(N.map(Z=>Z.finished)).then(()=>{O||(i(o),l(null))}),()=>{O=!0}},[o]);function xe(O){if(!(f||I.current||q.current||c)){if(g===O){Ee();return}m(!1),x(O)}}const G=f?n?"Tap to flip · Drag down":"轻点翻面 · 下拖收藏":g!=null?n?"Tap to flip":"轻点翻面 · 点空白收起":"";return d.jsxs("section",{className:"cw-collect cw-tactile","data-print":r,ref:k,style:W4,"data-loose":!!f,"data-reading":!!L,"data-picking":!!_,"aria-label":n?"Trader DNA card box":"Trader DNA 卡包盒",onKeyDown:O=>{O.key==="Escape"&&L&&(O.stopPropagation(),_?Q():v?m(!1):Ee())},children:[d.jsx("svg",{"aria-hidden":"true",width:"0",height:"0",style:{position:"absolute"},children:d.jsx("defs",{children:d.jsx("filter",{id:"cw-ink",colorInterpolationFilters:"sRGB",children:d.jsx("feColorMatrix",{type:"matrix",values:"1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  7.5 8 8 1 -1.65"})})})}),d.jsxs("div",{className:"cw-lid",children:[d.jsx("h2",{children:"Trader DNA"}),$o&&d.jsx("div",{className:"cw-proofs",role:"group","aria-label":n?"Wrapper designs":"卡包外观对比",children:[["a","珠白铝箔","Pearl"],["b","黑箔问号","Mystery"],["c","夜行列车","Night Line"]].map(([O,N,Z])=>{const A=O.toUpperCase()+" · "+(n?Z:N);return d.jsx("button",{type:"button",title:A,"aria-label":A,"aria-pressed":O===r,disabled:!!L||c,onClick:()=>a(O),children:O.toUpperCase()},O)})})]}),d.jsxs("div",{className:"cw-chest","data-busy":c,children:[d.jsx("div",{className:"cw-rim","aria-hidden":"true"}),d.jsx("div",{className:"cw-hand",children:p.map((O,N)=>d.jsxs("div",{className:"cw-stack",style:{"--art-x":N*25+"%","--lane-delay":(4-N)*39+"ms","--inset-x":(2-N)*.74+"%"},"data-taken":(L==null?void 0:L.slot)===N,"data-feed":c?t.columns[N].length>1?"forward":"rise":void 0,children:[O.slice(1).map((Z,A)=>d.jsx("span",{"aria-hidden":"true",className:"cw-reserve",style:{"--n":A+1,"--delta":2-N,"--queue-start":5.45*Math.max(-1,A+2-t.columns[N].length)+"%"},children:A===0&&(L==null?void 0:L.slot)===N&&d.jsx(Ns,{})},Z)),c&&t.columns[N].length>0&&d.jsx("span",{className:"cw-pack cw-depart","aria-hidden":"true",children:d.jsx(Ns,{})}),O.length>0&&d.jsx("button",{type:"button",className:"cw-pack",disabled:c||!!L,"aria-label":n?"Choose pack "+(N+1):"选取第 "+(N+1)+" 包",onClick:Z=>se(Z,O[0],N),children:d.jsx(Ns,{})},O[0])]},N))}),d.jsxs("div",{className:"cw-spine",children:[d.jsx("strong",{children:"CoinW"}),d.jsx("small",{"aria-live":"polite",children:M?Ss(M.id,n):h==null?"GARY  /  SERIES 01":"GARY   /   "+Ss(h,n)}),d.jsx("span",{className:"cw-hint",children:G}),d.jsx(X4,{run:re,en:n,busy:!!L,turning:c,empty:u.length===32})]}),L&&d.jsxs("div",{className:"cw-display","data-panel":L.slot,style:{"--art-x":L.slot*25+"%"},"data-opening":!!(_&&f),children:[f?d.jsx("div",{className:"cw-scrim"}):d.jsx("button",{type:"button",className:"cw-scrim","aria-label":_?n?"Put back pack":"放回卡包":n?"Close card":"收起卡片",onClick:_?Q:Ee}),d.jsxs("div",{className:"cw-prize",ref:B,children:[_&&d.jsx(z4,{en:n,onTear:me,stage:E,started:C}),M&&d.jsxs(d.Fragment,{children:[(f||g===e)&&d.jsx(N4,{id:M.id}),d.jsx("button",{className:"cw-pin-card",disabled:!!_,"aria-label":Yo(M.id,n)+" · "+(n?"Flip ":"翻面 ")+Ss(M.id,n)+(f?n?", down arrow to file":"，下方向键收入卡槽":""),"aria-pressed":v,onPointerDown:z,onPointerMove:D,onPointerLeave:_r,onPointerUp:O=>P(O),onPointerCancel:O=>P(O,!0),onLostPointerCapture:O=>P(O,!0),onKeyDown:O=>{O.key==="ArrowDown"&&(O.preventDefault(),V())},onClick:O=>{!I.current&&(!O.detail||!J.current)&&(delete O.currentTarget.dataset.direct,_r(O),m(N=>!N))},children:d.jsx(Xc,{id:M.id,src:Yc[M.id],en:n,back:v})})]})]})]},L.id)]}),d.jsxs("div",{className:"cw-drawer",role:"group","aria-label":n?"Card slot":"卡槽",ref:j,"data-empty":!u.length,children:[f&&d.jsx("span",{className:"cw-inlet","aria-hidden":"true"}),u.map(O=>d.jsx("button",{"data-id":O,className:"cw-file","aria-label":(n?"Review ":"取出 ")+Ss(O,n),disabled:c||!!f||!!_,"data-selected":g===O,onClick:()=>xe(O),children:d.jsx(Xc,{mini:!0,id:O,src:Yc[O],en:n})},O))]})]})}const $4="/mimo_portfolio/assets/ticket-LzPP7rdj.png",K4="/mimo_portfolio/assets/c2c-beat-kukcptFu.mp4",J4="/mimo_portfolio/assets/c2c-offer-MCkDfsaj.png";function Q4({en:n}){const e=b.useRef();return b.useEffect(()=>{const t=e.current,i=matchMedia("(prefers-reduced-motion:reduce)");let r=!1;function s(){t.hasAttribute("src")||(t.src=Qo(K4))}function a(){var c;if(!r||document.hidden){t.pause();return}i.matches||(s(),(c=t.play())==null||c.catch(()=>{}))}const o=new IntersectionObserver(([c])=>{r=c.isIntersecting&&c.intersectionRatio>=.3,a()},{threshold:[0,.31]});o.observe(t);const l=()=>{i.matches?t.pause():a()};return i.addEventListener("change",l),document.addEventListener("visibilitychange",a),()=>{o.disconnect(),i.removeEventListener("change",l),document.removeEventListener("visibilitychange",a),t.pause(),t.src.startsWith("blob:")&&URL.revokeObjectURL(t.src),t.removeAttribute("src"),t.load()}},[]),d.jsx("section",{className:"cw-film","aria-label":n?"C2C order walkthrough":"C2C 交易流程演示",children:d.jsx("video",{ref:e,poster:J4,muted:!0,loop:!0,playsInline:!0,preload:"none"})})}function ex({en:n}){return d.jsxs("div",{className:"cw-story",lang:n?"en":"zh-CN",children:[d.jsxs("header",{className:"case-intro cw-identity",children:[d.jsx("h1",{tabIndex:-1,"aria-label":"CoinW",children:d.jsxs("span",{className:"cw-lockup",children:[d.jsx("img",{src:Nr,alt:""}),"CoinW"]})}),d.jsxs("div",{className:"cw-details",children:[d.jsx("h2",{children:n?"Digital asset exchange":"数字资产交易所"}),d.jsx("p",{children:n?"Product design · Web & App":"产品设计师 · Web 与 App"}),d.jsx("p",{children:n?"P2P · Copy trading · Community · Campaigns":"场外交易 / 跟单 / 社区 / 活动设计"})]})]}),d.jsx(wh,{en:n}),d.jsx(Q4,{en:n}),d.jsx(kh,{en:n}),d.jsx(Wh,{en:n}),d.jsx(Y4,{en:n}),d.jsx(Zg,{en:n}),d.jsx("figure",{className:"cw-ticket",children:d.jsx("img",{src:$4,alt:n?"CoinW keepsake ticket with an embossed Gary":"压有 Gary 浮雕的 CoinW 纪念票根",loading:"lazy"})})]})}const tx=`#version 300 es
out vec2 pos;
void main(){
 vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));
 pos=vec2(p.x,1.-p.y);
 gl_Position=vec4(p*2.-1.,0.,1.);
}`,nx=`#version 300 es
precision highp float;
in vec2 pos;
out vec4 result;
uniform sampler2D art;
uniform float focus;
uniform float energy;
float bell(float z){return exp(-z*z);}
`,ix=`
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
}`,rx=`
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
}`;function sx(n,e,t){const i=n.getContext("webgl2",{alpha:!1,depth:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!i)return null;const r=i.createProgram();for(const[l,c]of[[i.VERTEX_SHADER,tx],[i.FRAGMENT_SHADER,nx+(t==="glass"?ix:rx)]]){const u=i.createShader(l);i.shaderSource(u,c),i.compileShader(u),i.attachShader(r,u),i.deleteShader(u)}if(i.linkProgram(r),!i.getProgramParameter(r,i.LINK_STATUS))return i.deleteProgram(r),null;i.useProgram(r);const s=i.createTexture();i.bindTexture(i.TEXTURE_2D,s),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),i.texImage2D(i.TEXTURE_2D,0,i.RGBA,i.RGBA,i.UNSIGNED_BYTE,e);const a=i.getUniformLocation(r,"focus"),o=i.getUniformLocation(r,"energy");return{draw(l,c){i.uniform1f(a,l),i.uniform1f(o,c),i.drawArrays(i.TRIANGLES,0,3),n.setAttribute("data-painted","")},dispose(){i.deleteTexture(s),i.deleteProgram(r)}}}const bs=[.219,.403,.586,.777],ax=n=>n*n*(3-2*n);function Tu({src:n,scene:e,stage:t=0,alt:i}){const r=b.useRef(null),s=b.useRef(null);b.useEffect(()=>{const o=r.current,l=o.querySelector("img"),c=o.querySelector("canvas"),u=matchMedia("(prefers-reduced-motion: reduce)"),h=e==="beam";let p=null,g=0,x=!1,v=!1,m=!1,f=!1,M=h?bs[0]:.26,_=M,y=M,L=0,E=0,C=0;function T(J){if(g=0,!x||document.hidden||!m||f||!p&&(!h&&u.matches||(p=sx(c,l,e),!p)))return;const I=Math.min(64,J-C);if(C=J,h){const se=u.matches?1:Math.min(1,(J-L)/730);M=_+(y-_)*ax(se),p.draw(M,.22+.78*Math.sin(se*Math.PI)),se<1&&(g=requestAnimationFrame(T))}else if(u.matches)c.removeAttribute("data-painted");else{v||(L=J,v=!0);const se=Math.min(1,(J-L)/1850);if(se<1)M=.28+.83*(se*se*(2-se)),E=Math.min(1,se*8);else{const me=1-Math.exp(-I/95);y>=0&&(M+=(y-M)*me),E+=((y<0?0:.8)-E)*me}if(E<.007&&se>=1){c.removeAttribute("data-painted");return}p.draw(M,E),(se<1||Math.abs(M-y)>5e-4||Math.abs(E-.8)>.002)&&(g=requestAnimationFrame(T))}}function S(){!g&&!f&&(g=requestAnimationFrame(T))}s.current=J=>{L=performance.now(),_=J===0&&M>.75?bs[0]:M,y=bs[J],S()},h||(y=-1);function w(J){if(u.matches||J.pointerType==="touch"||performance.now()-L<1850)return;const I=o.getBoundingClientRect();y=(J.clientX-I.left)/I.width,E<.01&&(M=y),S()}function k(){y=-1,S()}function B(){L=performance.now(),y=-1,S()}function j(){m=l.naturalWidth>0,S()}function X(J){J.preventDefault(),p=null,m=!1,c.removeAttribute("data-painted")}const Y=new IntersectionObserver(([J])=>{x=J.isIntersecting,x&&S()},{rootMargin:h?"0px":"0px 0px -20% 0px"});Y.observe(o),l.addEventListener("load",j),l.complete&&j();const q=[[u,"change",S],[c,"webglcontextlost",X],[c,"webglcontextrestored",j],[document,"visibilitychange",S]];return h||q.push([o,"pointermove",w],[o,"pointerleave",k],[o,"click",B]),q.forEach(([J,I,se])=>J.addEventListener(I,se)),()=>{f=!0,Y.disconnect(),cancelAnimationFrame(g),q.forEach(([J,I,se])=>J.removeEventListener(I,se)),l.removeEventListener("load",j),p==null||p.dispose(),s.current=null}},[e]),b.useEffect(()=>{var o;e==="beam"&&((o=s.current)==null||o.call(s,t))},[t,e]);const a=e==="glass"?"button":"div";return d.jsxs(a,{className:"bc-light bc-"+e,ref:r,style:e==="beam"?{"--center":bs[t]*100+"%"}:void 0,type:a==="button"?"button":void 0,children:[d.jsx("img",{src:n,alt:i,draggable:"false"}),e==="beam"&&d.jsx("img",{className:"bc-fallback",src:n,alt:"",draggable:"false"}),d.jsx("canvas",{width:"1672",height:"941","aria-hidden":"true"})]})}const ox="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%23ffca59'/%3e%3cpath%20d='M12%2048V22L19%2015%2032%2028%2045%2015%2052%2022V48L42%2042V30.5L32%2040.5%2022%2030.5V42Z'/%3e%3c/svg%3e",lx="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%23ab94ff'/%3e%3cpath%20d='M12%2016H25L32%2023%2039%2016H52L38%2030H26ZM12%2048%2026%2034H38L52%2048H39L32%2041%2025%2048Z'/%3e%3c/svg%3e",cx="data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20viewBox='0%200%2064%2064'%20fill='%230a1012'%3e%3ccircle%20cx='32'%20cy='32'%20r='32'%20fill='%2336e5b8'/%3e%3cpath%20d='M12%2017H38L29%2026H12ZM27%2033%2037%2023V43L27%2049Z'/%3e%3ccircle%20cx='47'%20cy='22.5'%20r='6'/%3e%3c/svg%3e",ja=[{name:"Money",mark:ox},{name:"ArcadeX",mark:lx},{name:"Tandot",mark:cx}],Kc=[[17682,16904,15276],[68204,62140,58942]],ux=new Intl.NumberFormat("en-US");function dx({index:n,period:e,votes:t,en:i}){const r=Kc.map((s,a)=>ux.format(s[n]+ +(t[a]===n)));return d.jsxs("span",{className:"bv-score",children:[d.jsx("span",{className:"bv-read",children:r[e]}),Array.from(r[0],(s,a)=>s===","?d.jsx("span",{"aria-hidden":"true",children:","},a):d.jsx("span",{className:"bv-digit","aria-hidden":"true",style:{"--delay":a*22+"ms"},children:d.jsx("span",{style:{transform:"translateY("+-50*e+"%)"},children:Kc.map((o,l)=>d.jsx("span",{children:a===r[l].length-1?d.jsxs("span",{className:"bv-tick","data-voted":t[l]===n,children:[d.jsx("span",{children:o[n]%10}),d.jsx("span",{children:(o[n]+1)%10})]}):r[l][a]},l))})},a)),d.jsx("small",{children:i?"votes":"票"})]})}function hx({en:n}){const[e,t]=b.useState(0),[i,r]=b.useState(null),[s,a]=b.useState([null,null]),o=b.useRef(null),l=b.useRef(null),c=b.useRef(null),u=(m,f)=>n?f:m,h=s[e],p=u("生态热力榜","Ecosystem Ranking");b.useLayoutEffect(()=>{c.current==="reset"?l.current.focus({preventScroll:!0}):c.current!==null&&o.current.children[c.current].querySelector(i===null?".bv-trigger":".bv-cancel").focus({preventScroll:!0}),c.current=null},[i,h]);function g(m){c.current=m??i,r(m)}function x(m){c.current=m===null?h??i:"reset",a(f=>f.map((M,_)=>_===e?m:M)),r(null)}function v(m){m!==e&&(r(null),t(m))}return d.jsx("section",{className:"bc-vote","aria-label":p,children:d.jsxs("div",{className:"bv-inner",onKeyDown:m=>{i!==null&&m.key==="Escape"&&(m.stopPropagation(),m.preventDefault(),g(null))},children:[d.jsxs("div",{className:"bv-bar",children:[d.jsx("h2",{children:p}),d.jsxs("div",{className:"bv-period","data-month":e===1,children:[[u("周榜","Weekly"),u("月榜","Monthly")].map((m,f)=>d.jsx("button",{type:"button","aria-pressed":e===f,onClick:()=>v(f),children:m},f)),d.jsx("button",{type:"button",className:"bv-switch",role:"switch","aria-checked":e===1,"aria-label":u("按月查看","Show monthly ranking"),onClick:()=>v(1-e)})]})]}),d.jsx("div",{className:"bv-list",ref:o,children:ja.map(({name:m,mark:f},M)=>{const _=i===M,y=h===M;return d.jsxs("div",{className:"bv-row","data-confirm":_,"data-done":y,children:[d.jsxs("span",{className:"bv-rank",children:["0",M+1]}),d.jsxs("span",{className:"bv-name",children:[d.jsx("img",{className:"bv-mark",src:f,alt:""}),m]}),d.jsx(dx,{index:M,period:e,votes:s,en:n}),d.jsx("button",{type:"button",className:"bv-trigger",inert:_||h!==null,"aria-label":u("投票给 "+m,"Vote for "+m),onClick:()=>g(M),children:d.jsx("span",{children:u("投票","Vote")})}),d.jsxs("div",{className:"bv-confirm",inert:!_,children:[d.jsx("button",{type:"button",className:"bv-cancel",onClick:()=>g(null),children:u("取消","Cancel")}),d.jsxs("button",{type:"button",className:"bv-submit",onClick:()=>x(M),"aria-label":u("确认投票给 "+m,"Confirm vote for "+m),children:[u("确认","Confirm"),d.jsx("span",{children:u("投票"," vote")})]})]}),d.jsxs("span",{className:"bv-done","aria-hidden":!y,children:[d.jsx(el,{"aria-hidden":"true",weight:"bold"}),u("已投票","Voted")]})]},m)})}),d.jsxs("div",{className:"bc-vote-controls",children:[d.jsx("span",{children:e?u("示例数据 · 每月一票","Demo · One vote per month"):u("示例数据 · 每周一票","Demo · One vote per week")}),d.jsx("button",{type:"button",className:"bv-reset",ref:l,inert:h===null,onClick:()=>x(null),children:u("重置演示","Reset demo")}),d.jsx("span",{className:"bv-read",role:"status",children:h!==null&&u("已投票给 "+ja[h].name,"Voted for "+ja[h].name)})]})]})})}const fx=`<svg preserveAspectRatio="none" overflow="visible" style="display: block;" width="136.031" height="26.6667" viewBox="0 0 136.031 26.6667" fill="none" xmlns="http://www.w3.org/2000/svg">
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
`,px="/mimo_portfolio/assets/protocol-0tphkqFC.webp",mx=`<svg width="17" height="28" viewBox="0 0 17 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.24369 0.00142408L16.7378 7.21021V12.4756C15.4971 13.0489 14.3055 13.7589 13.1292 14.4588C12.9147 14.5869 12.6357 14.4332 12.7283 14.8629L16.7252 17.0638L16.9047 22.0546L8.38224 27.0554L0 22.3491V17.2231L12.5264 24.6041V19.7854L4.24229 14.9667V9.84076L12.5264 14.557V10.1495C12.5264 10.0897 12.8152 9.91759 12.5418 9.74402L4.24229 4.81866V0L4.24369 0.00142408Z" fill="#10A37F"/>
</svg>
`,vt=Math.PI,Is=.83,Jc=3.11/Math.sin(Is),Wa=(n,e)=>{const t=Math.max(0,1-Math.abs(n)/e);return t*t*(3-2*t)},gx=`
varying vec3 vN,vPoint,vLocal;
void main(){
 vPoint=position;
 vLocal=mat3(modelMatrix)*position;
 vN=normalMatrix*normal;
 gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
}`,xx=`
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
}`,vx=`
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
}`;function Qc(n,e,t,i){const r=[],s=Math.min(i,t*.48,(n-e)*.48);for(const[a,o,l]of[[n-s,-t/2+s,-1],[n-s,t/2-s,0],[e+s,t/2-s,1],[e+s,-t/2+s,2]])for(let c=0;c<=5;c++){const u=(l+c/5)*vt/2;r.push(new be(a+s*Math.cos(u),o+s*Math.sin(u)))}return r.push(r[0].clone()),new $s(r,112).rotateX(vt/2)}function ws(n){const e=new jn;return n.add(e),e}function _x(n){const e=[],o=2*vt/n;function l(p,g,x,v,m,f){for(let M=0;M<=f;M++){const _=v+(m-v)*M/f,y=new be(p+x*Math.cos(_),g+x*Math.sin(_));(!e.length||y.distanceToSquared(e.at(-1))>1e-12)&&e.push(y)}}function c(p,g,x){const v=x?p+g:p-g,m=Math.asin((.123+g)/v),f=o-m,M=(_,y,L)=>l(v*Math.cos(_),v*Math.sin(_),g,y,L,8);x?(M(f,o+vt/2,f+vt),l(0,0,p,f,m,64),M(m,vt+m,1.5*vt)):(M(m,-vt/2,m),l(0,0,p,m,f,64),M(f,f,o+vt/2))}n===4?(l(1.354-.105,.123+.105,.105,-vt/2,0,8),l(.96,.96,1.354-.96,0,vt/2,24),l(.123+.105,1.354-.105,.105,vt/2,vt,8)):c(1.354,.105,!1),c(.965,.082,!0);const u=.16;return new lr(new hn(e),{depth:u,bevelSegments:7,bevelThickness:.048,bevelSize:.048}).translate(0,0,-u/2)}function yx(){const n=new kr().parse(mx),e=new lr(kr.createShapes(n.paths[0]),{depth:.85,bevelThickness:.15,bevelSize:.12,bevelSegments:3,curveSegments:6});return e.translate(-8.452,-13.53,-.425),e.rotateX(Math.PI),e.scale(.039,.039,.039),e}function Mx(n){const e=n.getContext("webgl2",{alpha:!1,antialias:!1,preserveDrawingBuffer:!0,powerPreference:"low-power"});if(!e)return null;const t=new pl({canvas:n,context:e,alpha:!1,antialias:!1,preserveDrawingBuffer:!0}),i=new zs,r=new jo(-6.95,6.95,3,-3,.1,60);r.position.z=22;const s=ws(i);s.rotation.y=Is,s.position.y=.22;const a=new Set,o=new Set;function l(y,L,E=0,C=1){const T=new Vt({vertexShader:gx,fragmentShader:xx,uniforms:{heat:{value:0},kind:{value:E},segments:{value:C}},transparent:E===0,depthWrite:!0,side:Tn});o.add(T),a.add(L);const S=new Tt(L,T);return y.add(S),S}const c=[4,3,2,1].map((y,L)=>{const E=ws(s);E.position.z=(L-1.5)*Jc,E.rotation.z=[0,vt/2+.34,vt/7,0][L];const C=y===1?Qc(1.402,.917,.256,.048):_x(y);return{parts:Array.from({length:y},(S,w)=>{const k=ws(E);return k.rotation.z=w*2*vt/y,l(k,C,0,y)}),angle:vt/y}}),u=ws(s);l(u,Qc(.892,.744,.204,.046),1),l(u,new Ks(.78,.78,.176,96).rotateX(vt/2),1),l(u,yx(),2).position.z=.108;const h=new qn(2,2,{samples:Math.min(4,t.capabilities.maxSamples)}),p=new zs,g=new jo(-1,1,1,-1,0,1),x={frame:{value:h.texture},extent:{value:6},angle:{value:.075},token:{value:0}},v=new Vt({uniforms:x,vertexShader:`varying vec2 coords;
   void main(){coords=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:vx}),m=new ar(2,2);o.add(v),a.add(m),p.add(new Tt(m,v));let f=0,M=0;function _(y){const L=Math.round(Math.min(1740,n.clientWidth*Math.min(devicePixelRatio,2)));if(L<1||!n.clientHeight)return;const E=Math.round(L*n.clientHeight/n.clientWidth);(L!==f||E!==M)&&(f=L,M=E,t.setSize(L,E,!1),h.setSize(L,E),x.extent.value=13.9*E/L,r.top=x.extent.value/2,r.bottom=-r.top,r.updateProjectionMatrix());const C=L/E<2?.145:.085;i.rotation.x=C,u.position.z=Jc*(y-1.5),x.angle.value=Math.sin(C)/Math.tan(Is),x.token.value=Math.sin(Is)*u.position.z,c.forEach(({parts:T,angle:S},w)=>{const k=Wa(y-w,.84),B=T.length===1?0:.16*Wa(y-w,.58)*(1-Wa(y-w,.19));for(const j of T)j.material.uniforms.heat.value=k,j.position.set(B*Math.cos(S),B*Math.sin(S),0)}),t.setRenderTarget(h),t.setClearColor(0,0),t.render(i,r),t.setRenderTarget(null),t.render(p,g)}return{draw:_,dispose(){a.forEach(y=>y.dispose()),o.forEach(y=>y.dispose()),h.dispose(),t.dispose()}}}const Sx="/mimo_portfolio/assets/panes-BgPdV0gP.webp",Fs=[["应用层","Application","智能体请求一份数据，发起付款。","An agent submits a payment for a data request."],["执行层","Execution","核对钱包余额，执行转账。","The balance is checked and the transfer is executed."],["共识层","Consensus","节点核对这笔交易，确认结果一致。","Nodes check the transaction and agree on the result."],["结算层","Settlement","交易写入区块，收款方可以查到记录。","The recipient can now look up the transaction in a block."]],Bi=n=>Math.max(0,Math.min(3,n)),bx=n=>n*n*(3-2*n);function wx(n,e,t){const i=n.querySelector(".bc-transfer"),r=n.querySelector(".bc-choices"),s=Array.from(r.querySelectorAll("button")),a=matchMedia("(prefers-reduced-motion:reduce)"),o=new AbortController,l=(Q,pe,Ee)=>Q.addEventListener(pe,Ee,{signal:o.signal});let c,u=0,h=!1,p=!1,g=!1,x=0,v=a.matches?0:-.33,m=0,f=null,M=null,_=!1,y=null,L=!1,E=!1;function C(){return E&&!document.hidden&&!f&&!a.matches&&!r.querySelector(":focus-visible")}function T(){clearTimeout(y),y=null}function S(){y!==null||M||!C()||(y=setTimeout(()=>{y=null,!M&&C()&&w((m+1)%Fs.length,!0)},L?6e3:m===3?3700:2700))}function w(Q,pe=!1){T(),L=!pe,Q!==m&&(m=Q,e(Q));const Ee=Math.abs(Q-v);if(a.matches||Ee<.001)v=Q,M=null;else{const V=pe&&v>=0?Ee>1?1.35:.9:.33+.34*Ee;M={from:v,to:Q,t:0,duration:V,automatic:pe}}x=0,k()}function k(){!u&&h&&!document.hidden&&(u=requestAnimationFrame(B))}function B(Q){if(u=0,!h||document.hidden)return;const pe=M&&!f&&(!M.automatic||C());if(pe){M.t+=x?Math.min(.08,(Q-x)/1e3):0,x=Q;const{from:Ee,to:V,t:z,duration:D}=M;v=Ee+(V-Ee)*bx(Math.min(1,z/D)),z>=D&&(M=null)}if(!c&&!g&&!p){try{c=Mx(i)}catch{c=null}c||(g=!0,t(!0))}c&&!p&&(c.draw(v),i.hasAttribute("data-painted")||i.setAttribute("data-painted","")),M&&pe?k():S()}function j(){T(),cancelAnimationFrame(u),u=x=0,a.matches&&(v=m,M=null),k()}function X(Q){var pe;!Q.isPrimary||Q.button!==0||(T(),(pe=Q.target.closest("button"))==null||pe.setPointerCapture(Q.pointerId),f={id:Q.pointerId,x:Q.clientX,y:Q.clientY,pos:Bi(v),w:r.getBoundingClientRect().width,at:Q.timeStamp,last:Q.clientX,speed:0},_=!1,k())}function Y(Q){if((f==null?void 0:f.id)===Q.pointerId){const pe=Q.clientX-f.x;if(!_&&Math.abs(pe)>5&&Math.abs(pe)>1.25*Math.abs(Q.clientY-f.y)&&(_=!0,M=null,r.setPointerCapture(Q.pointerId),r.dataset.drag="true"),!_)return;const Ee=(Q.clientX-f.last)/Math.max(1,Q.timeStamp-f.at)/f.w*4;f.speed=f.speed*.48+Ee*.52,f.last=Q.clientX,f.at=Q.timeStamp,v=Bi(f.pos+pe/f.w*4),k()}}function q(Q){if(Q.pointerId!==(f==null?void 0:f.id))return;const pe=f;if(f=null,delete r.dataset.drag,!_){x=0,k();return}if(Q.type!=="pointerup"){w(m);return}v=Bi(pe.pos+(Q.clientX-pe.x)/pe.w*4);const Ee=Q.timeStamp-pe.at>95?0:Math.max(-.33,Math.min(.33,pe.speed*110));w(Bi(Math.round(v+Ee)))}function J(Q){if(Q.detail&&_)return;const pe=s.indexOf(Q.target.closest("button"));pe>=0&&w(pe)}function I(Q){const pe=s.indexOf(Q.target);if(pe<0)return;const Ee={ArrowRight:Bi(pe+1),ArrowLeft:Bi(pe-1),Home:0,End:3}[Q.key];Ee!==void 0&&(Q.preventDefault(),s[Ee].focus({preventScroll:!0}),w(Ee))}l(r,"pointerdown",X),l(r,"pointermove",Y),l(r,"pointerup",q),l(r,"pointercancel",q),l(r,"lostpointercapture",Q=>{(Q.target===r||!r.hasPointerCapture(Q.pointerId))&&q(Q)}),l(r,"click",J),l(r,"keydown",I),l(r,"focusin",j),l(r,"focusout",j),l(document,"visibilitychange",j),l(a,"change",j),l(i,"webglcontextlost",Q=>{Q.preventDefault(),p=!0,t(!0)}),l(i,"webglcontextrestored",()=>{p=!1,t(!1),j()});const se=new IntersectionObserver(([Q])=>{h=Q.isIntersecting,E=h&&Q.intersectionRatio>=.42,j()},{threshold:[0,.42]});se.observe(i);const me=new ResizeObserver(k);return me.observe(i),a.matches||w(0,!0),()=>{T(),o.abort(),se.disconnect(),me.disconnect(),cancelAnimationFrame(u),c==null||c.dispose()}}function Ex({en:n}){const e=b.useRef(null),[t,i]=b.useState(0),[r,s]=b.useState(!1);return b.useEffect(()=>wx(e.current,i,s),[]),d.jsxs("section",{className:"bc-pay bc-night",ref:e,children:[d.jsxs("div",{className:"bc-pay-head",children:[d.jsx("h2",{children:n?"One payment, four layers":"一笔支付，经过四层"}),d.jsx("div",{className:"bc-caption",children:Fs.map((a,o)=>d.jsx("p",{"aria-hidden":t!==o,children:a[n?3:2]},o))})]}),d.jsxs("div",{className:"bc-stack","data-fallback":r,children:[d.jsx("canvas",{className:"bc-transfer",role:"img","aria-label":n?"A BOTChain token passing through four gates. Drag horizontally to scrub.":"一枚 BOTChain 薄币穿过四道关口，可横向拖动回看。"}),r&&d.jsx(Tu,{scene:"beam",src:Sx,alt:n?"Four payment layers":"支付的四个层级",stage:t}),d.jsx("div",{className:"bc-choices",role:"group","aria-label":n?"Payment layers":"支付路径",children:Fs.map(([a,o],l)=>d.jsx("button",{type:"button","aria-pressed":l===t,"aria-description":Fs[l][n?3:2],children:d.jsx("span",{children:n?o:a})},l))})]})]})}const Ax="/mimo_portfolio/assets/bc-agent-DN63DJhM.mp4",Cx="/mimo_portfolio/assets/agent-original-EGPKzPEN.png",yr=new ne;function Zt(n,e,t,i,r,s){const a=2*Math.PI*r/4,o=Math.max(s-2*r,0),l=Math.PI/4;yr.copy(e),yr[i]=0,yr.normalize();const c=.5*a/(a+o),u=1-yr.angleTo(n)/l;return Math.sign(yr[t])===1?u*c:o/(a+o)+c+c*(1-u)}class Tx extends sr{constructor(e=1,t=1,i=1,r=2,s=.1){if(r=r*2+1,s=Math.min(e/2,t/2,i/2,s),super(1,1,1,r,r,r),r===1)return;const a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;const o=new ne,l=new ne,c=new ne(e,t,i).divideScalar(2).subScalar(s),u=this.attributes.position.array,h=this.attributes.normal.array,p=this.attributes.uv.array,g=u.length/6,x=new ne,v=.5/r;for(let m=0,f=0;m<u.length;m+=3,f+=2)switch(o.fromArray(u,m),l.copy(o),l.x-=Math.sign(l.x)*v,l.y-=Math.sign(l.y)*v,l.z-=Math.sign(l.z)*v,l.normalize(),u[m+0]=c.x*Math.sign(o.x)+l.x*s,u[m+1]=c.y*Math.sign(o.y)+l.y*s,u[m+2]=c.z*Math.sign(o.z)+l.z*s,h[m+0]=l.x,h[m+1]=l.y,h[m+2]=l.z,Math.floor(m/g)){case 0:x.set(1,0,0),p[f+0]=Zt(x,l,"z","y",s,i),p[f+1]=1-Zt(x,l,"y","z",s,t);break;case 1:x.set(-1,0,0),p[f+0]=1-Zt(x,l,"z","y",s,i),p[f+1]=1-Zt(x,l,"y","z",s,t);break;case 2:x.set(0,1,0),p[f+0]=1-Zt(x,l,"x","z",s,e),p[f+1]=Zt(x,l,"z","x",s,i);break;case 3:x.set(0,-1,0),p[f+0]=1-Zt(x,l,"x","z",s,e),p[f+1]=1-Zt(x,l,"z","x",s,i);break;case 4:x.set(0,0,1),p[f+0]=1-Zt(x,l,"x","y",s,e),p[f+1]=1-Zt(x,l,"y","x",s,t);break;case 5:x.set(0,0,-1),p[f+0]=Zt(x,l,"x","y",s,e),p[f+1]=1-Zt(x,l,"y","x",s,t);break}}}const Rx=`
 varying vec3 vN,vP,vWorld;
 void main(){
   vN=normalMatrix*normal;
   vP=position;
   vWorld=(modelMatrix*vec4(position,1.)).xyz;
   gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
 }`,Lx=`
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
 }`,zi=Math.PI,yn=n=>{const e=new jn;return n.add(e),e};function e0(n,e,t){return new lr(n,{depth:e-2*t,bevelThickness:t,bevelSize:t,bevelSegments:6,curveSegments:22}).translate(0,0,t-e/2)}function Px(n,e){const t=n.map(([r,s])=>new be(r,s)),i=new hn;for(let r=0;r<t.length;r++){const s=t[r],a=t.at(r-1),o=t[(r+1)%t.length],l=Math.min(e,s.distanceTo(a)*.42,s.distanceTo(o)*.42),c=a.clone().sub(s).setLength(l).add(s),u=o.clone().sub(s).setLength(l).add(s);r===0?i.moveTo(c.x,c.y):i.lineTo(c.x,c.y),i.quadraticCurveTo(s.x,s.y,u.x,u.y)}return i.closePath(),i}function Nx(n,e){const t=yn(n),i=yn(t),r=yn(i),s=yn(t),a={value:0},o={value:0},l={value:0},c=[],u=[0,1,2,3,4].map(_=>new Vt({vertexShader:Rx,fragmentShader:Lx,uniforms:{finish:{value:_},lit:a,value:o,power:l}}));function h(_,y,L,E=0,C=0,T=0){const S=new Tt(y,u[L]);return S.position.set(E,C,T),_.add(S),S}function p(_,y,L,E,C,T,S,w,k){return h(_,new Tx(y,L,E,3,C),T,S,w,k)}function g(_,y,L,E=0,C=.32,T=.042,S=.1){return h(_,e0(Px(y,S),C,T),L,0,0,E)}function x(_=0,y=0,L=0){const E=yn(r);return c.push({g:E,dir:new ne(_,y,L)}),E}const v=yn(s),m=yn(s),f=yn(s);p(v,2.14,.145,1.52,.072,2,0,-.146,0),p(v,2.02,.07,1.42,.035,4,0,-.23,0),p(f,1.96,.084,1.34,.042,3,0,-.04,0),p(m,2.14,.14,1.52,.069,2,0,.048,0),p(m,2.03,.042,1.42,.021,4,0,.122,0),p(m,1.53,.052,.54,.025,2,0,.14,0),p(m,1.34,.03,.32,.014,4,0,.17,0),p(m,1.11,.014,.07,.007,3,0,.188,0);for(let _=-3;_<=3;_++)p(f,.114,.074,.42,.017,1,_*.213,-.015,.16);if(s.rotation.y=-.42,s.position.y=-.99,e===0){const _=[[.248,.966],[-.652,-.115],[-.097,-.115],[-.254,-.97],[.665,.133],[.091,.133]];g(x(0,0,-.46),_,1,-.158,.156,.042,.09),g(x(0,0,.46),_,0,.077,.3,.046,.1)}else if(e===1){const _=new hn;_.moveTo(0,.926),_.bezierCurveTo(.2,.79,.55,.7,.77,.65),_.lineTo(.77,.12),_.bezierCurveTo(.77,-.42,.51,-.715,0,-.957),_.bezierCurveTo(-.51,-.715,-.77,-.42,-.77,.12),_.lineTo(-.77,.65),_.bezierCurveTo(-.55,.7,-.2,.79,0,.926),h(x(0,0,-.32),e0(_,.33,.058),0),g(x(0,0,.56),[[-.49,0],[-.366,.135],[-.132,-.084],[.376,.381],[.51,.247],[-.135,-.37]],1,.255,.14,.024,.058)}else if(e===2)for(let _=0;_<3;_++){const y=.78+.51*_,L=x((_-1)*.3,_*.2,0);p(L,.421,y,.6,.086,_===2?0:1,(_-1)*.55,(y-1.5)*.5,0)}else if(e===3)for(const _ of[-1,1]){const y=x(_*.36,_*.36,0),L=yn(y);L.position.set(.323*_,.323*_,0),L.rotation.z=zi/4,L.rotation.x=_*.54;const E=new vu,C=Array.from({length:64},(T,S)=>{const w=S*zi/32;return new ne(.335*Math.cos(w)+.245*Math.tanh(12*Math.cos(w)),.35*Math.sin(w),0)});C.forEach((T,S)=>E.add(new pu(T,C[(S+1)%64]))),h(L,new Qs(E,88,.113,16,!0),_===1?0:1)}else if(e===4){const _=[[0,-.2],[.7,-.2],[.74,-.19],[.78,-.15],[.79,-.11],[.79,.11],[.78,.15],[.74,.19],[.7,.2],[0,.2]];for(let y=-1;y<=1;y++){const L=x(0,y*.34,0);h(L,new $s(_.map(E=>new be(...E)),80),y===0?1:0,0,y*.525,0)}}else if(e===5){for(const _ of[-1,1]){const y=x(_*.41,0,0);g(y,[[.53,.558],[.968,.083],[.968,-.066],[.53,-.542],[.365,-.39],[.708,0],[.365,.39]],1,0,.32,.035).rotation.y=_===1?0:zi}p(x(0,.38,0),.209,1.77,.37,.078,0,0,0,0).rotation.z=-.25}else{const _=x(0,.2,-.48);p(_,1.65,1.12,.24,.116,2,-.05,-.148,-.25),p(_,1.43,.95,.13,.065,1,-.08,.23,-.1).rotation.z=.175,p(_,1.48,.99,.122,.054,0,.035,.07,.047).rotation.z=-.065,p(x(0,0,.22),1.75,1.14,.29,.142,0,0,-.212,.234);const y=x(.17,0,.51);p(y,.66,.436,.184,.09,1,.596,-.197,.415),h(y,new Ks(.078,.078,.036,32).rotateX(zi/2),4,.49,-.197,.52)}const M=new Tt(new ar(4.6,2.6),new Vt({uniforms:{lit:a,value:o,power:l},transparent:!0,depthWrite:!1,blending:no,vertexShader:`varying vec2 p;
    void main(){
      p=uv*2.-1.;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,fragmentShader:`varying vec2 p;uniform float lit,value,power;
    void main(){
      float d=dot(p,p);
      float falloff=exp(-5.*d)+.61*exp(-7.*p.x*p.x-37.*p.y*p.y);
      vec3 light=mix(vec3(.14,.19,.2),vec3(.003,.80,.56),lit);
      gl_FragColor=vec4(light*falloff*value*(.38+.23*lit*power),1.);
    }`}));return M.rotation.x=-zi/2,M.position.y=-1.264,t.add(M),{root:t,body:i,parts:c,lit:a,value:o,power:l,lid:m,bus:f,materials:u,glow:M}}function Ix(n,e){const t={antialias:!0,alpha:!0,powerPreference:"low-power",preserveDrawingBuffer:!0},i=n.getContext("webgl2",t);if(!i)return null;const r=new pl({...t,canvas:n,context:i}),s=new zs,a=new Ht(25,2,.1,90);a.position.z=10;const o=Array.from({length:e},(g,x)=>Nx(s,x));let l=0,c=0;function u(g,x,v){g===l&&x===c||(l=g,c=x,r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),r.setSize(g,x,!1),a.aspect=g/x,a.fov=360/zi*Math.atan(v/a.aspect/20),a.updateProjectionMatrix())}function h(g,{d:x,scale:v,x:m,y:f,focus:M,brightness:_,hover:y,tilt:L,open:E}){const C=o[g],{root:T,body:S,parts:w,lit:k,value:B,power:j,lid:X,bus:Y}=C;if(T.visible=_>0,!!T.visible){T.position.set(m/v,f/v,10-10/v),T.rotation.x=.315,S.rotation.y=-.37-.15*x+L*.32-.32*E,S.rotation.x=-.15+.07*E,S.position.y=.255+.4*E+.09*y,k.value=Math.min(1,.04+.96*M+.23*y),B.value=_,j.value=1-E;for(const{g:q,dir:J}of w)q.position.copy(J).multiplyScalar(E);X.position.y=.2*E,Y.position.y=.065*E}}function p(){for(const{root:g,materials:x,glow:v}of o)g.traverse(m=>{var f;return(f=m.geometry)==null?void 0:f.dispose()}),x.forEach(m=>m.dispose()),v.material.dispose();s.clear(),r.dispose()}return{resize:u,place:h,render:()=>r.render(s,a),dispose:p}}const gi=[["机器支付","Machine payments","AgentPay · x402","M14 2 4 14h7l-1 8 10-12h-7Z"],["链上身份","On-chain identity","Agent Identity","M12 2Q7 5 4 5v6q0 7 8 11 8-4 8-11V5Q17 5 12 2ZM8 11l3 3 5-5"],["行情读取","Market data","MCP Service","M4 20v-7h3v7ZM10 20V8h3v12ZM16 20V3h3v17Z"],["流程复用","Reusable workflows","Skill Hub","M9 7l3-3a5 5 0 1 1 7 7l-3 3m-1 3-3 3a5 5 0 0 1-7-7l3-3m0 6 8-8"],["链上数据","On-chain data","MCP Service","M4 6a8 3 0 1 1 16 0 8 3 0 1 1-16 0v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0"],["工具调用","Tool calling","MCP Service","M7 7l-5 5 5 5M17 7l5 5-5 5M14 3l-4 18"],["资产管理","Asset management","Agent Wallet","M20 11V8H4a2 2 0 0 1 0-4h13v4M2 6v12q0 2 2 2h16v-4M22 11h-5a2.5 2.5 0 0 0 0 5h5Z"]],xi=gi.length,Ru=n=>(n%xi+xi)%xi,Za=n=>Ru(n+xi/2)-xi/2,Ko=n=>Math.min(1,Math.max(0,n));function Hi(n){return n=Ko(n),n*n*(3-2*n)}function Fx(n,e){const t=Array.from(n.querySelectorAll("button")),i=n.querySelector("canvas"),r=matchMedia("(prefers-reduced-motion:reduce)"),s=new AbortController,a=(Q,pe,Ee)=>Q.addEventListener(pe,Ee,{signal:s.signal});let o=!1,l=null,c=!1,u=0,h=!1,p=0,g=0,x=0,v=0,m=0,f=0,M=0,_=0,y=null,L=null,E=null,C=-1,T=0;const S=gi.map(()=>0),w=gi.map(()=>0),k=gi.map(()=>0);function B(){c=!0;try{l=Ix(i,xi)}catch{l=null}n.dataset.gl=String(!!l)}function j(){g=n.clientWidth,x=n.clientHeight,v=Math.max(6.35,4.85*g/Math.max(1,x)),m=Math.min(.351,Math.max(.199,2.6/v)),X()}function X(){o&&!document.hidden&&!u&&(u=requestAnimationFrame(J))}function Y(Q){const pe=Ru(Math.round(Q));pe!==_&&(_=pe,e(_))}function q(Q,pe=!1){M=Math.round(Q),Y(M),pe&&t[_].focus({preventScroll:!0});const Ee=Math.abs(M-f),V=performance.now(),z=Ee<.004?0:Math.min(930,470+175*Ee);L=z?{from:f,start:V,duration:z}:null,E={start:V+z*.49,replay:!z},X()}function J(Q){if(u=0,!g||!x||!o||document.hidden)return;c||B(),h||(h=!0,k[_]=1,E={start:performance.now(),replay:!1});const pe=r.matches,Ee=Math.min(64,Math.max(0,Q-p)),V=pe?1:1-Math.exp(-Ee/105);if(p=Q,pe&&(y!=null&&y.moved||(f=M),L=E=null),L){const P=Ko((Q-L.start)/L.duration);f=L.from+(M-L.from)*Hi(P),P>=1&&(L=null)}let z=0;if(E){const P=(Q-E.start)/1110;z=(E.replay?Hi(P/.34):1)*(1-Hi((P-.36)/.61)),P>=1&&(E=null)}l==null||l.resize(g,x,v);let D=!1;t.forEach((P,re)=>{const xe=Za(re-f),G=Math.abs(xe),O=1-Hi(G),N=1/(1+.39*G+.074*G*G),Z=m*xe/(1+.222*Math.max(0,G-1)),A=v*Z,ee=C===re&&!y&&!L&&!pe,te=ee?1:0,ce=ee?T:0;S[re]+=(te-S[re])*V,w[re]+=(ce-w[re])*V,(Math.abs(S[re]-te)>.002||Math.abs(w[re]-ce)>.002)&&(D=!0);const W=.175*G-.055+.1*S[re],H=(1-Hi((G-3)/.47))*(1-Hi((Math.abs(Z)-.424)/.113)),le=H*Math.min(1,1.035-.157*G+.16*S[re]),F=re===_?z*O:0;k[re]+=(F-k[re])*(pe?1:1-Math.exp(-Ee/58)),Math.abs(F-k[re])>.002&&(D=!0);const R=k[re];P.style.left=50+100*Z+"%",P.style.top=50-100*W*g/(v*x)+"%",P.style.width=2.69*g*N/v+"px",P.style.height=3.38*g*N/v+"px",P.style.opacity=le,P.style.pointerEvents=H<.05?"none":"",l?l.place(re,{d:xe,scale:N,x:A,y:W,focus:O,brightness:le,hover:S[re],tilt:w[re],open:R}):(P.style.setProperty("--elevate",-R*18+"%"),P.style.setProperty("--angle",-R*38+"deg"))}),l==null||l.render(),(L||E||D)&&X()}function I(Q){if(y){if(Q.pointerId!==y.id)return;const pe=Q.clientX-y.x;if(!y.moved){if(Math.abs(pe)<6||Math.abs(Q.clientY-y.y)>Math.abs(pe))return;y.moved=!0,n.setPointerCapture(Q.pointerId),L=E=null,C=-1,n.dataset.drag="true"}const Ee=y.from-pe/(m*g),V=Q.timeStamp-y.time;V>0&&(y.velocity=(Ee-f)/V),y.time=Q.timeStamp,f=Ee,Y(f)}else if(Q.pointerType==="mouse"&&(C=t.indexOf(Q.target.closest("button")),C>=0)){const pe=t[C].getBoundingClientRect();T=2*Ko((Q.clientX-pe.left)/pe.width)-1}X()}function se(Q){if(!y||y.id!==Q.pointerId)return;const pe=y;if(y=null,pe.moved){delete n.dataset.drag;const Ee=Q.type==="pointerup"&&Q.timeStamp-pe.time<95?pe.velocity:0,z=Math.abs(pe.from-f)<.5?.45:.16;q(f+Math.max(-z,Math.min(z,Ee*86)))}X()}a(n,"pointerdown",Q=>{!Q.isPrimary||Q.button!==0||(y={id:Q.pointerId,x:Q.clientX,y:Q.clientY,time:Q.timeStamp,from:f,moved:!1,velocity:0})}),a(n,"pointermove",I),a(n,"pointerleave",()=>{C=-1,X()}),a(window,"pointerup",se),a(window,"pointercancel",se),a(n,"lostpointercapture",se),a(n,"click",Q=>{const pe=t.indexOf(Q.target.closest("button"));pe>=0&&q(f+Za(pe-f))}),a(n,"keydown",Q=>{!["ArrowRight","ArrowLeft","Home","End"].includes(Q.key)||y||(Q.preventDefault(),Q.key==="Home"||Q.key==="End"?q(f+Za((Q.key==="Home"?0:xi-1)-f),!0):q(M+(Q.key==="ArrowRight"?1:-1),!0))}),a(i,"webglcontextlost",Q=>{Q.preventDefault(),l==null||l.dispose(),l=null,n.dataset.gl="false",X()}),a(i,"webglcontextrestored",()=>{c=!1,X()});const me=new ResizeObserver(j);return me.observe(n),j(),a(document,"visibilitychange",X),a(r,"change",X),{enable(Q){o=Q,o?X():(cancelAnimationFrame(u),u=0,C=-1,y&&(y=null,delete n.dataset.drag,M=Math.round(f),Y(M)),f=M,L=E=null)},destroy(){s.abort(),me.disconnect(),cancelAnimationFrame(u),l==null||l.dispose()}}}function Dx({active:n,en:e}){const t=b.useRef(null),i=b.useRef(null),[r,s]=b.useState(0);return b.useEffect(()=>{const a=Fx(t.current,s);return i.current=a,()=>a.destroy()},[]),b.useEffect(()=>{var a;(a=i.current)==null||a.enable(n)},[n]),d.jsxs("div",{className:"bc-library",children:[d.jsx("h2",{children:"Skill Hub"}),d.jsxs("div",{className:"bc-shelf",ref:t,role:"group","aria-label":e?"Choose a skill":"选择技能",inert:n?void 0:!0,children:[d.jsx("canvas",{"aria-hidden":"true"}),gi.map(([a,o,,l],c)=>d.jsx("button",{type:"button",tabIndex:r===c?0:-1,"aria-label":e?o:a,"aria-pressed":r===c,children:d.jsx("svg",{viewBox:"0 0 24 24",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"1.85",fill:"none","aria-hidden":"true",children:d.jsx("path",{d:l})})},o))]}),d.jsx("div",{className:"bc-skill-caption","aria-live":"polite","aria-atomic":"true",children:d.jsxs("div",{children:[d.jsx("strong",{children:gi[r][e?1:0]}),d.jsx("span",{children:gi[r][2]})]},r)})]})}const Ux="/mimo_portfolio/assets/wallet-CFVuGyvd.webp",kx="/mimo_portfolio/assets/dex-D5Wezd9-.webp",Ox="/mimo_portfolio/assets/bridge-CegQSIl6.webp",Bx="/mimo_portfolio/assets/explorer-BOAvvkCT.webp",Hx="/mimo_portfolio/assets/print-brand-BaotM0v-.webp",zx="/mimo_portfolio/assets/print-wallet-Du4OZEXN.webp",Vx="/mimo_portfolio/assets/print-ecosystem-NzAeeGT0.webp",Gx=fx.replaceAll('fill="white"','fill="currentColor"'),Lu=()=>matchMedia("(prefers-reduced-motion: reduce)");function jx({en:n}){return d.jsxs(d.Fragment,{children:[d.jsxs("header",{className:"case-intro bc-identity",children:[d.jsx("h1",{tabIndex:-1,"aria-label":"BOTChain",dangerouslySetInnerHTML:{__html:Gx}}),d.jsxs("div",{className:"bc-lede",children:[d.jsx("h2",{children:n?"A blockchain for AI agents":"为 AI 智能体设计的公链"}),d.jsx("p",{children:n?"Brand identity, web and interaction design":"品牌视觉、官网与交互设计"})]})]}),d.jsx("section",{className:"bc-brand bc-night",children:d.jsx(Tu,{scene:"glass",src:px,alt:n?"Replay the BOTChain mark":"重播 BOTChain 标志动效"})})]})}function Wx(){const n=b.useRef(null);return b.useEffect(()=>{const e=n.current,t=Lu(),i=e.closest(".bc-agent");let r=!1;function s(){if(!e.hasAttribute("src"))return;const c=e.src;e.removeAttribute("src"),e.load(),c.startsWith("blob:")&&URL.revokeObjectURL(c)}function a(){if(t.matches){s();return}r&&!document.hidden&&i.dataset.orb!=="hidden"?(e.hasAttribute("src")||(e.src=Qo(Ax)),e.play().catch(()=>{})):e.pause()}const o=new IntersectionObserver(([c])=>{r=c.intersectionRatio>.08,a()},{threshold:[0,.09]}),l=new MutationObserver(a);return l.observe(i,{attributes:!0,attributeFilter:["data-orb"]}),o.observe(e),t.addEventListener("change",a),document.addEventListener("visibilitychange",a),()=>{l.disconnect(),o.disconnect(),t.removeEventListener("change",a),document.removeEventListener("visibilitychange",a),e.pause(),s()}},[]),d.jsx("div",{className:"bc-orb","aria-hidden":"true",children:d.jsx("video",{ref:n,width:"1440",height:"1240",loop:!0,muted:!0,playsInline:!0,preload:"metadata",poster:Cx})})}function Zx({en:n}){const e=b.useRef(null),[t,i]=b.useState(!1);return b.useEffect(()=>{const r=e.current,s=r.firstElementChild,a=matchMedia("(prefers-reduced-motion:reduce), (max-height:640px), (max-width:760px)");let o=0,l=!1,c=0;function u(){o=0;let v=1;if(!a.matches){const f=r.getBoundingClientRect(),M=(c-f.top)/Math.max(1,f.height-s.offsetHeight),_=Math.min(1,Math.max(0,(M-.05)/.56));v=_*_*(3-2*_),s.style.setProperty("--reveal",v.toFixed(4))}const m=a.matches||v<.65?"visible":"hidden";r.dataset.orb!==m&&(r.dataset.orb=m),i(l&&v>.38)}function h(){o||(o=requestAnimationFrame(u))}function p(){c=parseFloat(getComputedStyle(s).top)||0,h()}const g=new IntersectionObserver(([v])=>{l=v.isIntersecting&&v.intersectionRatio>=.35,h()},{threshold:[0,.35],rootMargin:"0px 0px -72px"});g.observe(s.querySelector(".bc-hub"));const x=new ResizeObserver(p);return x.observe(r),x.observe(s),window.addEventListener("scroll",h,{passive:!0}),window.addEventListener("resize",p),a.addEventListener("change",p),p(),()=>{g.disconnect(),x.disconnect(),cancelAnimationFrame(o),window.removeEventListener("scroll",h),window.removeEventListener("resize",p),a.removeEventListener("change",p)}},[]),d.jsx("section",{ref:e,className:"bc-agent bc-night","aria-label":"Agent OS",children:d.jsxs("div",{className:"bc-agent-stage",children:[d.jsxs("div",{className:"bc-agent-intro",children:[d.jsxs("div",{className:"bc-agent-copy",children:[d.jsx("span",{children:"BOTCHAIN AGENT OS"}),d.jsx("h2",{children:n?d.jsxs(d.Fragment,{children:["Composable on-chain",d.jsx("br",{}),"skills for AI agents"]}):d.jsxs(d.Fragment,{children:["让 AI AGENT",d.jsx("br",{}),"拥有可组合的链上能力"]})}),d.jsx("p",{children:n?"Connect once to bring MCP, payments, a wallet, identity and skills to your agent.":"一次接入 BOT Chain，把 MCP、支付、钱包、身份与 Skills 模块化装进你的 Agent。"})]}),d.jsx(Wx,{})]}),d.jsx("figure",{className:"bc-hub","aria-label":"Skill Hub",children:d.jsx(Dx,{active:t,en:n})})]})})}const qa=[[Ux,"BO Wallet","管理账户与资产","Manage accounts and assets"],[kx,"BDEX","兑换链上资产","Swap assets on-chain"],[Ox,"BOT Bridge","在不同网络间转移资产","Move assets between networks"],[Bx,"Explorer","查询区块与交易记录","Look up blocks and transactions"]];function qx({en:n}){const[e,t]=b.useState(0),i=b.useRef(null),r=b.useRef(null);b.useEffect(()=>{const a=i.current,o=Lu();let l=!1,c,u=!1;function h(){clearInterval(c),l&&!u&&!o.matches&&!document.hidden&&(c=setInterval(()=>t(M=>(M+1)%qa.length),3400))}const p=()=>{u=!0,h()},g=M=>{M.pointerType==="mouse"&&p()},x=a.parentElement,v=x.querySelector(".bc-list");v.addEventListener("pointermove",g,{once:!0});const m=new IntersectionObserver(([M])=>{l=M.intersectionRatio>.49,h()},{threshold:[.5]});m.observe(a),o.addEventListener("change",h),document.addEventListener("visibilitychange",h);const f=["pointerdown","focusin","click"];return f.forEach(M=>x.addEventListener(M,p)),()=>{clearInterval(c),m.disconnect(),v.removeEventListener("pointermove",g),f.forEach(M=>x.removeEventListener(M,p)),o.removeEventListener("change",h),document.removeEventListener("visibilitychange",h)}},[]);function s(a){const o=r.current;if(r.current=null,!o)return;const l=a.clientX-o.x,c=a.clientY-o.y;Math.abs(l)<30||Math.abs(l)<Math.abs(c)||t(u=>(u+(l<0?1:3))%4)}return d.jsx("section",{className:"bc-family","aria-label":n?"Products":"产品家族",children:d.jsxs("div",{className:"bc-products",children:[d.jsx("div",{className:"bc-list",children:qa.map(([,a,o,l],c)=>d.jsxs("button",{type:"button","aria-pressed":c===e,onClick:()=>t(c),onPointerMove:u=>{u.pointerType==="mouse"&&e!==c&&t(c)},children:[d.jsx("span",{children:a}),d.jsx("small",{children:n?l:o})]},a))}),d.jsx("div",{className:"bc-object",ref:i,onPointerDown:a=>{r.current={x:a.clientX,y:a.clientY},a.currentTarget.setPointerCapture(a.pointerId)},onPointerUp:s,onPointerCancel:()=>r.current=null,children:qa.map(([a,o],l)=>d.jsx("img",{src:a,alt:o,loading:"lazy","aria-hidden":l!==e,draggable:"false"},o))})]})})}function Xx({en:n}){const e=b.useRef(null);return b.useEffect(()=>{const t=new IntersectionObserver(([i])=>{i.intersectionRatio>.16&&(i.target.classList.add("bc-hung"),t.disconnect())},{threshold:[.17]});return t.observe(e.current),()=>t.disconnect()},[]),d.jsx("section",{ref:e,className:"bc-prints bc-night","aria-label":n?"Brand posters":"品牌海报",children:[[Hx,"AI-Native Layer 1"],[zx,"BO Wallet"],[Vx,"BOT Chain Ecosystem Weekly Report"]].map(([t,i])=>d.jsx("figure",{children:d.jsx("img",{src:t,loading:"lazy",alt:i})},i))})}function Yx({en:n}){return d.jsxs("article",{className:"bc-story",lang:n?"en":"zh-CN",children:[d.jsx(jx,{en:n}),d.jsx(Zx,{en:n}),d.jsx(Ex,{en:n}),d.jsx(qx,{en:n}),d.jsx(hx,{en:n}),d.jsx(Xx,{en:n})]})}const $x=["M0 299.791V228.551C0 222.039 2.52034 215.785 7.0239 211.122C16.6515 201.152 32.4992 201.048 42.2544 210.891L107.349 276.572C109.366 278.607 109.366 281.905 107.349 283.939L90.1274 301.316C88.1112 303.351 84.8423 303.351 82.8261 301.316L39.2556 257.353C37.6294 255.713 34.8488 256.875 34.8488 259.195V299.791C34.8488 302.668 32.5374 305 29.686 305H5.16279C2.31146 305 0 302.668 0 299.791Z","M55.2786 201.893C52.0262 198.611 54.3296 193 58.9292 193H105.837C108.689 193 111 195.332 111 198.209V222.953C111 225.831 108.689 228.163 105.837 228.163H83.4525C82.0832 228.163 80.77 227.614 79.8018 226.637L55.2786 201.893Z","M321.78 282.942L341.951 304.201H296.526L272.093 275.256H219.945V304.201H186V248.274H281.44C291.935 248.274 300.134 243.531 300.134 236.009C300.134 227.505 293.083 223.253 281.44 223.253H186L208.138 194.799H278.652C303.578 194.799 335.063 202.648 335.063 233.883C335.063 250.89 324.404 264.954 306.366 268.551C310.137 271.331 314.237 275.256 321.78 282.942Z","M388.266 276.074H481.574L459.764 304.201H354.157V194.799H481.246L459.272 223.253H388.266V236.336H475.179L455.664 261.192H388.266V276.074Z","M604.343 306C600.08 306 595.98 305.019 590.732 300.113L523.498 239.933V304.201H492.669V213.441C492.669 198.887 501.524 193 511.199 193C515.299 193 519.399 193.981 524.81 198.887L592.044 259.067V194.799H623.038V285.395C623.038 299.949 614.182 306 604.343 306Z","M812.399 304.201H684.818L705.316 276.074H732.866C739.425 276.074 747.133 276.074 752.38 276.401C749.428 272.476 744.837 265.771 741.229 260.538L721.551 231.593L670.059 304.201H629.883L700.233 205.265C704.824 198.887 711.548 193 722.207 193C732.374 193 739.097 198.397 743.853 205.265L812.399 304.201Z","M921.216 276.074H1006.16L984.187 304.201H887.271V194.799H921.216V276.074Z","M1186.01 304.201H1058.43L1078.93 276.074H1106.48C1113.04 276.074 1120.74 276.074 1125.99 276.401C1123.04 272.476 1118.45 265.771 1114.84 260.538L1095.16 231.593L1043.67 304.201H1003.49L1073.84 205.265C1078.44 198.887 1085.16 193 1095.82 193C1105.99 193 1112.71 198.397 1117.47 205.265L1186.01 304.201Z","M1321.92 247.946C1331.43 250.726 1339.14 259.23 1339.14 272.313C1339.14 290.465 1329.13 304.201 1294.53 304.201H1198.11V237.644H1295.19C1300.11 237.644 1304.7 235.845 1304.7 230.285C1304.7 224.889 1299.94 223.253 1295.19 223.253H1198.11L1221.07 194.799H1293.71C1319.95 194.799 1336.84 204.938 1336.84 225.052C1336.84 237.971 1329.46 245.166 1321.92 247.946ZM1294.7 261.029H1232.22V276.074H1294.7C1302.07 276.074 1305.19 273.457 1305.19 268.388C1305.19 263.645 1302.07 261.029 1294.7 261.029Z","M1398.15 238.462H1457.84C1484.57 238.462 1499 248.437 1499 268.388C1499 290.792 1485.39 304.201 1451.94 304.201H1349.77L1371.58 276.074H1454.56C1462.6 276.074 1466.2 273.784 1466.2 268.061C1466.2 262.501 1462.6 260.211 1454.56 260.211H1394.87C1366.66 260.211 1353.71 247.619 1353.71 228.813C1353.71 208.208 1367.48 194.799 1400.77 194.799H1496.05L1474.24 223.253H1398.15C1390.28 223.253 1386.51 225.216 1386.51 230.776C1386.51 236.336 1390.28 238.462 1398.15 238.462Z"],Pu={logo:$x},Kx="/mimo_portfolio/assets/flip-tiles-DzPgg89F.png";function Jx(n,e,t,i,r=!1){const{sin:s,abs:a,min:o,max:l,exp:c,PI:u,round:h,sqrt:p,floor:g}=Math,x=K=>o(1,l(0,K)),v=(K,_e,Se)=>K+(_e-K)*Se,m=(K,_e,Se)=>{const Me=x((Se-K)/(_e-K));return Me*Me*(3-2*Me)},f=K=>c(-K*K),M=K=>{const _e=s(K*19.452+3.71)*39281.1;return _e-g(_e)},_=r?912:1280,y=800,L=_/2,E=356,C=Math.SQRT1_2,T=n.getContext("2d",{alpha:!1}),S=n.width/_,w=n.height/y,k=i.map(K=>new Path2D(K)),B=(K,_e,Se,Me,Ne,Te,Ue=1)=>{if(Ue<.001)return;K.save(),K.translate(_e,Se),K.scale(Me,Ne);const $=K.createRadialGradient(0,0,0,0,0,1);$.addColorStop(0,Te),$.addColorStop(1,"transparent"),K.fillStyle=$,K.globalAlpha*=Ue,K.fillRect(-1,-1,2,2),K.restore()},j=(K,_e,Se,Me)=>{const Ne=K.createLinearGradient(_e[0],_e[1],Se[0],Se[1]);for(const[Te,Ue]of Me)Ne.addColorStop(Te,Ue);return Ne};function X(K,_e,Se,Me,Ne,Te,Ue,$=0,we=500){K.save(),K.font=we+" "+Ne+"px Montserrat, sans-serif",K.textAlign=Ue,K.fillStyle=Te,"letterSpacing"in K&&(K.letterSpacing=$+"px"),K.textBaseline="middle",K.fillText(_e,Se,Me),K.restore()}const Y=e(n.width,n.height);{const K=Y.getContext("2d");K.scale(S,w);const _e=.42262,Se=.90631,Me=(_*_e+y*Se)*.5;K.fillStyle=j(K,[L-_e*Me,y/2-Se*Me],[L+_e*Me,y/2+Se*Me],[[0,"#10040f"],[.5,"#08020b"],[1,"#09020b"]]),K.fillRect(0,0,_,y),B(K,_*.48,y*.88,_*.55*.78,y*.55*.78,"#62122f20");const Ne=_*(r?.055:.04),Te=_*(r?.3:.2)/1500;K.save(),K.translate(Ne,.06*y),K.scale(Te,Te),K.translate(0,-192),k.forEach((Re,Ce)=>{K.fillStyle=Ce<2?"#ff3986":"#fff",K.fill(Re)}),K.restore();const Ue="RENA / USDT",$=r?22:15.872,we=.06*y+Te*58,ue=.035*$;K.font="550 "+$+"px Montserrat, sans-serif",K.letterSpacing=ue+"px";const ye=_-Ne-K.measureText(Ue).width-.95*$;X(K,Ue,_-Ne,we,$,"white","right",ue,550),B(K,ye,we,$*1.32,$*1.32,"#ff487e",.43),K.beginPath(),K.arc(ye,we,$*.3,0,2*u),K.fillStyle="#ff3986",K.fill()}const q=6,J=48,I=21,se=r?.26:.21,me=_*(1-2*se),Q=.0085*_,pe=(se+.04*(1-2*se))*_,Ee=(se+.27*(1-2*se))*_,V=(r?.411:.401)*_,z=K=>K>I?v(Ee,pe,(K-I)/(J-I)):v(Ee,V,(I-K)/(I-q));function D(K){const _e=o(K,_-K);return h(_e<Ee?v(21,48,x((Ee-_e)/(Ee-pe))):v(21,6,x((_e-Ee)/(V-Ee))))}const P=r?721:729,re=r?14.6:12.8,xe=(K,_e,Se)=>"rgb("+h(K)+","+h(_e)+","+h(Se)+")";function G(K){const _e=h(K.b),Se=h(K.a),Me=l(K.left,K.right),Ne=_*(r?.055:.04),Te=r?22.35:13.44,Ue=r?688:711,$=r?730:743,we=r?37.4:29.18,ue=z(K.b),ye=_-z(K.a);for(let Ce=0;Ce<=me/Q;Ce++){const ke=Ce*Q/me,Ve=_*se+Ce*Q,tt=Ve<L?K.left:K.right,je=(Ve-(Ve<L?ue:ye))/Q;if(a(je)<.61)continue;const lt=f(je/3.5)*tt,Rt=x((.31-o(ke,1-ke))/.12);if(Rt+lt<.002||o(Ve,_-Ve)>V+1)continue;const nn=re*(1+lt*1.1),rn=(r?1.8:1)+lt*.85;T.fillStyle="rgba(255,"+h(198-105*lt)+","+h(219-59*lt)+","+o(1,.4*Rt*(1-.37*(Me-tt))+.72*lt)+")",T.fillRect(Ve-rn/2,P-nn/2,rn,nn)}for(const Ce of[ue,ye]){const ke=Ce<L?K.left:K.right,Ve=r?4.7:3.07,tt=re*(1+1.12*ke),je=o(1,.64+.36*ke+.24*a((Ce<L?K.b:K.a)-21)/27);B(T,Ce,P-8,46,38,"#ff1063",.45*ke),T.fillStyle="rgba(255,59,142,"+je+")",T.fillRect(Ce-Ve*.5,P-tt/2,Ve,tt)}const Re=[["Bid",(1-_e/1e5).toFixed(5),"left",Ne,K.left],["Spread",((_e+Se)/10).toFixed(1)+" bps","center",L,Me],["Ask",(1+Se/1e5).toFixed(5),"right",_-Ne,K.right]];for(const[Ce,ke,Ve,tt,je]of Re){const lt=Ve==="center",nn=tt+(lt?0:Ve==="left"?1:-1)*we*1.95;T.save(),T.globalAlpha=1-.45*(Me-je),B(T,nn,$,we*4.6,we*1.95,"#fe1767",je*(lt?.2:.15));const rn=je?xe(209+46*je,189-67*je,202-29*je):"#d1bdca",Ut=lt?xe(255,114+80*je,170+46*je):"#fff";X(T,Ce,tt,Ue-3*je,Te*(1+.09*je),rn,Ve,Te*.01,500+h(192*je));const rt=lt?r?.035:.105:r?.07:.115;X(T,ke,tt,$+1.5*je,we*(1+rt*je),Ut,Ve,-we*.04,500+h(205*je)),T.restore()}}const O=21.3,N=[{id:-1,path:k[0],cols:19.5,rows:18,u:0,v:203.55,w:108.87,h:101.45,x:L-221.6,y:573-18*O},{id:1,path:k[1],cols:10,rows:6,u:53.75,v:193,w:57.25,h:35.163,x:L-4,y:146}],Z=e(_,y).getContext("2d",{willReadFrequently:!0}),A=(K,_e)=>{K.translate(_e.x,_e.y),K.scale(_e.cols*O/_e.w,_e.rows*O/_e.h),K.translate(-_e.u,-_e.v)};for(const K of N)Z.save(),A(Z,K),Z.fillStyle=K.id<0?"#ff0000":"#0000ff",Z.fill(K.path),Z.restore(),K.cells=[];{const K=Y.getContext("2d");for(const _e of N)K.save(),K.setTransform(S,0,0,w,0,0),A(K,_e),K.fillStyle="#030007",K.shadowColor="#000000de",K.shadowBlur=12*S,K.shadowOffsetY=5*w,K.fill(_e.path),K.restore()}const ee=Z.getImageData(0,0,_,y).data;function te(K,_e){const Se=4*(g(K)+g(_e)*_);return K<0||_e<0||K>=_||_e>=y||ee[Se+3]<50?0:ee[Se]>120?-1:1}function ce(K,_e){const Se=K-L,Me=_e-E,Ne=(Se-Me)*C-95.4,Te=(Se+Me)*C,Ue=te(K,_e);if(Ue){const $=x((Ne*Ue-32)/(Ue<0?291:136));return{part:Ue,n:h(v(q,J,$))}}return a(Ne)<42&&a(Te)<141?{part:0,n:h(v(q,J,x((Te+170)/243)))}:null}for(const K of N){const _e=K.id<0;for(let Se=0;Se<K.rows;Se++)for(let Me=0;Me<K.cols;Me++){const Ne=_e?34.8488/K.w*K.cols:6,Te=Ve=>Ve<=6?Ve*Ne/6:Ne+(Ve-6)*(K.cols-Ne)/(K.cols-6),Ue=(Te(Me+1)-Te(Me))*O,$=K.x+Te(Me)*O,we=K.y+Se*O;if(![.055,.5,.945].some(Ve=>[.055,.5,.945].some(tt=>te($+Ue*Ve,we+O*tt)===K.id)))continue;const ue=M(Se*43+Me+87*K.id),ye=M(100+Me*331+Se),Re=_e?Se-Me+2:Me-Se,Ce=x(_e?(19-Re)/24:(9-Re)/9),ke=x(.48*($-L+220)/440+.58*(we-145)/430);K.cells.push({x:$,y:we,width:Ue,row:Re,order:Ce,ambient:ke,r:ue,s:ye,wobble:(ue-.5)*1.64+(ye-.5)*.58,angle:null})}}function W(K,_e){const Se=(K-I)/27;return _e?2.5-1.49*Se-1.6*Se**3-7.87*Se**7-7.35*o(0,Se):5.5-4.7*Se-2.65*Se**3}let H=null,le=[];function F(K,_e){if(!K||K.kind==="ruler"||K.kind==="quote"){H=null;return}const{x:Se,y:Me}=K,Ne=H&&(H.kind==="mark"||_e-H.stamp>=0&&_e-H.stamp<105),Te=Ne?H:K;let Ue=K.kind==="mark"||Te.kind==="mark";if(!Ue&&Ne&&l(Te.x,Se)>L-230&&o(Te.x,Se)<L+230&&l(Te.y,Me)>144&&o(Te.y,Me)<574){const $=Math.ceil(Math.hypot(Se-Te.x,Me-Te.y)/9);for(let we=1;we<$;we++)if(te(v(Te.x,Se,we/$),v(Te.y,Me,we/$))){Ue=!0;break}}if(Ue){const $=Se-Te.x,we=Me-Te.y;le.push({x:Te.x,y:Te.y,u:$,v:we,inv:1/($*$+we*we||1)})}H={x:Se,y:Me,stamp:_e,kind:K.kind}}function R(){let K=!1;for(const _e of N)for(const Se of _e.cells){const Me=Se.x+Se.width/2,Ne=Se.y+O/2;let Te=1/0;for(const ue of le){const ye=Me-ue.x,Re=Ne-ue.y,Ce=x((ye*ue.u+Re*ue.v)*ue.inv),ke=ye-Ce*ue.u,Ve=Re-Ce*ue.v;Te=o(Te,ke*ke+Ve*Ve)}const Ue=p(Te)/O;if(Ue>=3.02)continue;const $=Ue<1.86+.24*Se.r,we=$?.383-.052*Ue+.035*Se.s:.057*(1-m(1.9,3.02,Ue));Se.wake=l(Se.wake||0,we),$&&(K=!0)}return le.length=0,K}function ae(K,_e,Se){const{x:Me,y:Ne,row:Te}=K,Ue=+(Te>(_e?2.5:5.5)),$=+(Me-L+Ne-E<1);return Se===0?Ue:Se===1?1-Ue:Se===2?$:1-$}function he(K,_e,Se){const Ne=g(Se/2.06)%4,Te=Se%2.06,Ue=x((K.x-L+221)/411),$=x((K.y-146)/407),ue=.36+(Ne===0?Ue*.64+$*.36:Ne===1?1-$:Ne===2?(1-Ue)*.46+$*.54:Ue)*.98+.073*K.r;return v(ae(K,_e,Ne),ae(K,_e,(Ne+1)%4),m(ue,ue+.242+.036*K.s,Te))}let ve="intro",ge=0,Fe=0,Le="intro",Ie=!1;function qe(K,_e,Se,Me){let Ne=!1;const Te=K<1.8,Ue=!Me;Te&&(Fe=0,H=null,le.length=0);const $=le.length&&R(),we=Te?"intro":(Se==null?void 0:Se.mode)||"scale";if(we!==ve||we==="idle"&&$){ge=0;for(const ke of N)for(const Ve of ke.cells)Ve.origin=Ve.angle,Ve.fromOpening=ve==="intro",(we==="intro"||we==="scale")&&(Ve.wake=0);Le=ve,ve=we}ge+=Me;const ue=ve==="idle"&&!Ue;ue&&(ge>.38&&(Fe+=Me),Ne=!0);const ye=ve==="brush",Re=Se==null?void 0:Se.tip,Ce=Te?m(-.32,.16,K):1;for(const ke of N){const Ve=ke.id<0,tt=ve!=="scale"?0:Ve?_e.left:_e.right,je=ve!=="scale"?0:Ve?_e.right:_e.left,lt=Ve?_e.b:_e.a,Rt=l(0,je-tt),nn=W(Te?21:lt,Ve)+(Ve?30:14)*Rt,rn=Ve?2.06:1.55;T.save(),A(T,ke),T.fillStyle="rgba(1,0,3,"+.92*Ce+")",T.fill(ke.path),T.clip(ke.path),T.setTransform(S,0,0,w,0,0);for(let Ut=ke.cells.length-1;Ut>=0;Ut--){const rt=ke.cells[Ut],{x:Nn,y:In,width:sn,row:ur,order:an,ambient:Si,r:_t,s:Vr,wobble:Gr}=rt;ye||(rt.inside=!1,rt.kick=0);const jr=ur+Gr-nn,U=+(ur+.35*Gr>nn),oe=m(-rn,rn,jr),fe=oe<.5?oe*(.56+.11*_t):1-(1-oe)*(.47+.15*_t);let de=Te?U:v(U,fe,tt);if(ye||ue){const Ye=ye&&Re?Math.hypot(Nn+sn*.5-Re.x,In+O*.5-Re.y)/O:1/0,He=(Re==null?void 0:Re.part)===0?2.6:1.86+.24*_t,bt=Ye<He,Je=bt?1-.075*m(.55,He,Ye):.19*(1-m(He,He+1,Ye)),wt=Ue?0:rt.wake||0;rt.wake=l(0,wt-Me),rt.wake>0&&(Ne=!0);const Fn=m(0,.195,wt),Et=l(Je,Fn);if(ye){const qt=m(.075*an+.048*_t,.176+.09*an+.028*Vr,ge);de=Ue?Number(bt):l(Et,(rt.origin||0)*(1-qt)),bt&&!rt.inside&&rt.angle>.76&&!Ue&&(rt.kick=.17),rt.kick>0&&!Ue&&(rt.kick=l(0,rt.kick-Me),de*=1-.59*s(u*rt.kick/.17)**2,Ne=!0),rt.inside=bt,ge<.3&&!Ue&&(Ne=!0)}else{const qt=he(rt,Ve,Fe),at=.36+.36*an+.08*_t,jt=m(at,at+.235,ge),Xn=Le==="scale"||rt.fromOpening,It=(rt.origin??qt)*(Xn?1:1-m(.035,.26+.064*_t,ge));de=rt.fromOpening?qt:l(Et,v(It,qt,jt))}}let ie=de,Pe=1;if(Te){const Ye=K-.44*an-.065*_t;Pe=.59+.41*m(-.04,.18,Ye);const He=m(-.01,.265,Ye),bt=.047+.055*Vr,Je=(1-an)*.46+.06*_t,wt=m(.875+Je,1.198+Je,K);ie=v(v(bt,1,He),de,wt)}else if(rt.angle!=null&&Me>0){const Ye=de-rt.angle,He=Me*(ye?11.9+2.1*_t:7.1+1.8*_t);a(Ye)>He&&(ie=rt.angle+Math.sign(Ye)*He,Ne=!0)}rt.angle=ie;const Oe=ie>.5,Be=s(u*ie),ze=ye&&Re?f((Nn+sn/2-Re.x)/42)*f((In+O/2-Re.y)/42):0,Ze=Ve?.98-.51*Si+.07*_t:.99-.44*Si+.06*_t,Xe=Oe?1.02-.16*Si+.039*_t:Ze,Ge=1-.34*f((jr+1.64)/1.25)*tt,Ke=h(120*(ie+ze*(.064*(1-m(.01,.21,ie))-.028*m(.8,.99,ie)))),nt=O*(1+.03*Be),it=(nt-O)/2,yt=Be*2.62+ze*.94;if(Be>.08&&(T.globalAlpha=.59*Be*Pe,T.fillStyle="#020006",T.fillRect(Nn+.42,In+O*.68,sn-.84,O*.32+Be*5)),T.globalAlpha=x(Pe*(Xe+.09*ze+.134*Be)*Ge*Ce),Be>.08){const Ye=Be*(_t-.58)*.32;T.save(),T.translate(Nn+O*.5,In+O*.5-yt),T.rotate(Ye),T.drawImage(t.tiles,Ke%11*72,g(Ke/11)*72,72,72,-nt/2,-nt/2,sn+2*it,nt),T.restore()}else T.drawImage(t.tiles,Ke%11*72,g(Ke/11)*72,72,72,Nn-it,In-it-yt,sn+2*it,nt)}T.globalAlpha=Ce,A(T,ke),T.lineWidth=.21,T.strokeStyle=j(T,[ke.u,ke.v],[ke.u+ke.w*.45,ke.v+ke.h*.76],[[0,"#fbdeedce"],[.24,"#f6c6e674"],[.65,"#35112031"],[1,"#10000888"]]),T.stroke(ke.path),T.restore()}return Ne}function Ae(K,_e,Se,Me=0){const Ne=K<1.8,Te=6+42*m(.025,.78,K)-27*m(.875,1.58,K),Ue=m(-.05,.19,K)*(1-m(1.2,1.73,K)),$=Ne||!Se?{a:Te,b:Te,left:Ue,right:Ue}:Se,we=!Ne&&ve==="idle"&&(_e==null?void 0:_e.mode)==="idle"&&Me>0&&!le.length&&ge>1.2&&Fe%2.06>1.72&&Fe%2.06+Me<2.05;if(we&&Ie)return Fe+=Me,ge+=Me,!0;Ie=we,T.setTransform(1,0,0,1,0,0),T.drawImage(Y,0,0),T.setTransform(S,0,0,w,0,0);const ue=($.a+$.b)/96;return B(T,L,y*.55,440,438,"#740824",.047*ue),B(T,L+($.right-$.left)*8,y*.785,184,24,"#f60e6b",.12+.14*ue),G($),qe(K,$,Ne?null:_e,Me)}return{render:Ae,hit:te,region:ce,readScale:D,sweep:F,W:_,H:y}}function Nu({className:n=""}){return d.jsx("svg",{viewBox:"0 192 1500 116",className:n,role:"img","aria-label":"Rena Labs",children:Pu.logo.map((e,t)=>d.jsx("path",{fill:t<2?"var(--accent,currentColor)":"currentColor",d:e},t))})}function Qx(n,e){const t=document.createElement("canvas");return t.width=n,t.height=e,t}function ev(n,e,t){const i=n.querySelector("canvas"),r=n.querySelector("button"),s=[...n.querySelectorAll("[role=slider]")],a=new AbortController,o=(G,O,N)=>G.addEventListener(O,N,{signal:a.signal});let l=!1;const c=matchMedia("(prefers-reduced-motion:reduce)"),u=1.8,h={a:21,b:21},p={x:0,y:0,a:0,mode:"idle",tip:null},g={x:0,y:0,a:0},x=[[-1,"left","b"],[1,"right","a"]],v={...h,left:0,right:0},m={...v};let f={...h},M=c.matches?u:0,_=M<u,y=0,L=null,E,C,T,S=!1;function w(){const G=n.getBoundingClientRect(),O=Math.min(2200/Math.max(G.width,1),Math.max(1.5,Math.min(3,devicePixelRatio||1))),N=Math.round(G.width*O),Z=Math.round(G.height*O);!N||!Z||E&&i.width===N&&i.height===Z||(i.width=N,i.height=Z,E=Jx(i,Qx,{tiles:e},Pu.logo,N/Z<1.4),C=null,L=null,clearTimeout(T),S=!1,p.mode="idle",p.tip=null,p.a=g.a=0,n.style.cursor="",Object.assign(v,f,{left:0,right:0}),Object.assign(m,v),E.render(M,p,v),n.dataset.painted="",j())}function k(){const{b:G,a:O}=f,N=[(1-G/1e5).toFixed(5),((O+G)/10).toFixed(1),(1+O/1e5).toFixed(5)];s.forEach((Z,A)=>{Z.setAttribute("aria-valuenow",N[A]),Z.setAttribute("aria-valuetext",N[A]+(A===1?" bps":" USDT"))})}function B(){const G=M===u;t(_?0:G?2:1),G&&k()}function j(){!y&&l&&!document.hidden&&(y=requestAnimationFrame(X))}function X(G){y=0;const O=L===null?1/60:Math.min(.09,Math.max(0,(G-L)/1e3));if(!l||document.hidden||!E)return;_&&(M=Math.min(u,M+(L===null?0:O)),M===u&&(_=!1,B())),L=G;let N=!1;function Z(ee,te,ce,W,H){const le=te[ce]-ee[ce];le!==0&&(c.matches||Math.abs(le)<H?ee[ce]=te[ce]:(ee[ce]+=le*(1-Math.exp(-W*O)),N=!0))}for(const[,ee,te]of x)Z(v,m,te,S?20:16,.008);for(const ee of["left","right"])Z(v,m,ee,m[ee]?21:13,.005);Z(p,g,"a",g.a?21:13,.006);for(const ee of["x","y"])Z(p,g,ee,38,.1);const A=E.render(M,p,v,c.matches?0:Math.max(1e-4,O));_||N||A?j():L=null}function Y(G,O=f,N=null,Z=!1){clearTimeout(T),S=Z,p.mode=N?"brush":G===null?"idle":"scale",p.tip=N,p.mode==="scale"&&(E==null||E.sweep(null)),Object.assign(m,O,{left:G===-1||G===0?1:0,right:G===1||G===0?1:0}),N?(p.a||(p.x=N.x,p.y=N.y),Object.assign(g,{x:N.x,y:N.y,a:1})):g.a=0,j()}function q(){n.style.cursor="",Y(null)}function J(){clearTimeout(T),M===u&&(M=0,f={...h},p.mode="idle",p.tip=null,p.a=g.a=0,Object.assign(v,f,{left:0,right:0}),Object.assign(m,v),n.style.cursor=""),_=!_,L=null,B(),j()}const I=G=>Math.max(6,Math.min(48,Math.round(G)));function se(G,O){return{b:G<=0?I(O):f.b,a:G>=0?I(O):f.a}}function me(G,O,N){return{b:I(N.b+(G===1?0:G===-1?-O:O)),a:I(N.a+(G===-1?0:O))}}function Q(G){const O=G<0?f.b:G>0?f.a:f.a===21&&f.b===21?21:0;return se(G,O===21?48:21)}function pe(G,O){f={...O},k(),Y(G)}function Ee(G){const O=i.getBoundingClientRect(),N=(G.clientX-O.left)*E.W/O.width,Z=(G.clientY-O.top)*E.H/O.height,A=N/E.W,ee={x:N,y:Z,u:A};if(M!==u)return{...ee,kind:"empty"};if(Z>=E.H*(1-Math.max(.17,44/O.height))){const ce=Math.min(A,1-A),W=A<.5?-1:1;return ce<(E.W===912?.24:.188)?{...ee,kind:"quote",part:W}:ce<(E.W===912?.42:.41)?{...ee,kind:"ruler",part:W}:{...ee,kind:"quote",part:0}}const te=E.region(N,Z,f);return te?{...ee,kind:"mark",...te}:{...ee,kind:"empty"}}function V(G){if(G.kind==="empty"){q();return}const O=G.part;G.kind==="mark"?(n.style.cursor="pointer",Y(O,se(O,G.n),G,!0)):G.kind==="ruler"?(n.style.cursor="ew-resize",Y(O,se(O,E.readScale(G.x)),null,!0)):(n.style.cursor="ew-resize",Y(O))}function z(G){const{part:O,kind:N,origin:Z,initial:A}=C;let ee;if(N==="quote"){const te=G.u-Z.u;ee=me(O,Math.round(te*174),A)}else{const te=O<0?Math.min(G.x,E.W/2):Math.max(G.x,E.W/2);ee=se(O,E.readScale(te))}C.value=ee,Y(O,ee,null,!0)}o(n,"pointerdown",G=>{if(!G.isPrimary||G.button!==0||!E)return;const O=Ee(G);C={id:G.pointerId,kind:O.kind,part:O.part,origin:O,initial:{...f},moved:!1},n.setPointerCapture(G.pointerId),M===u&&(E.sweep(null),E.sweep(O,G.timeStamp),V(O)),O.kind==="ruler"&&z(O)}),o(n,"pointermove",G=>{var N;if(!G.isPrimary||!E||M!==u)return;const O=Ee(G);if(!C||C.kind==="mark"||C.kind==="empty"){const Z=(N=G.getCoalescedEvents)==null?void 0:N.call(G);if((Z==null?void 0:Z.length)>1)for(const A of Z)E.sweep(Ee(A),A.timeStamp);E.sweep(O,G.timeStamp)}if(C){if(C.id!==G.pointerId)return;if(Math.hypot(O.x-C.origin.x,O.y-C.origin.y)>6&&(C.moved=!0),C.kind==="ruler"||C.kind==="quote"&&C.moved){z(O);return}if(C.kind!=="mark"){C.kind==="empty"&&C.moved&&V(O);return}if(O.kind!=="mark"){q();return}}V(O)}),o(n,"pointerup",G=>{if(!C||C.id!==G.pointerId)return;const O=C,N=Ee(G);Math.hypot(N.x-O.origin.x,N.y-O.origin.y)>6&&(O.moved=!0),O.kind==="quote"||O.kind==="ruler"?((O.kind==="ruler"||O.moved)&&z(N),pe(O.part,O.value||Q(O.part)),(G.pointerType!=="mouse"||N.kind==="empty")&&(T=setTimeout(q,420))):O.kind==="empty"&&!O.moved?J():(O.kind==="mark"||O.kind==="empty"&&O.moved)&&G.pointerType!=="mouse"&&(T=setTimeout(q,520)),C=null});function D(){C=null,E==null||E.sweep(null),q()}o(n,"lostpointercapture",G=>{C&&C.id===G.pointerId&&D()}),o(n,"pointercancel",D),o(n,"pointerleave",G=>{!C&&G.pointerType==="mouse"&&M===u&&D()}),o(r,"click",G=>{G.detail===0&&J()}),s.forEach((G,O)=>{const N=O-1;o(G,"focus",()=>{!C&&M===u&&Y(N)}),o(G,"blur",()=>{C||q()}),o(G,"keydown",Z=>{const A=Z.key,ee=Z.shiftKey?5:1;let te;if(A==="ArrowLeft"||A==="ArrowDown")te=me(N,-ee,f);else if(A==="ArrowRight"||A==="ArrowUp")te=me(N,ee,f);else if(A==="Home"||A==="End")te=se(N,A==="Home"==(N===-1)?48:6);else if(A===" "||A==="Enter")te=Q(N);else return;Z.preventDefault(),pe(N,te)})}),o(n,"keydown",G=>{M===u&&G.key==="Escape"&&(f.a!==h.a||f.b!==h.b||C)&&(G.stopPropagation(),D(),pe(null,h))}),o(window,"blur",D);function P(){L=null,!l||document.hidden?(cancelAnimationFrame(y),y=0,D()):j()}o(document,"visibilitychange",P),o(c,"change",G=>{G.matches&&(_=!1,M=u,B()),j()});const re=new ResizeObserver(w),xe=new IntersectionObserver(([G])=>{l=G.intersectionRatio>=.28,P()},{threshold:[0,.28]});return B(),w(),re.observe(n),xe.observe(n),()=>{a.abort(),re.disconnect(),xe.disconnect(),clearTimeout(T),cancelAnimationFrame(y)}}const tv=[["bid","Bid","模拟买价","0.99952","0.99994"],["spread","Spread","模拟点差","1.2","9.6"],["ask","Ask","模拟卖价","1.00006","1.00048"]];function nv({en:n}){const e=b.useRef(null),[t,i]=b.useState(0),r=b.useId(),s=b.useId();return b.useEffect(()=>{const a=e.current,o=new Image;o.src=Kx;let l=!1,c;return Promise.all([o.decode(),document.fonts.load("500 24px Montserrat"),document.fonts.load("700 24px Montserrat")]).then(()=>{l||(c=ev(a,o,i))}).catch(()=>{l||(a.querySelector("button").disabled=!0)}),()=>{l=!0,c==null||c()}},[]),d.jsxs("div",{className:"rp-art",ref:e,role:"group","aria-label":n?"Rena Labs. Interactive mark and simulated quotes.":"Rena Labs 方格翻面与模拟报价",children:[d.jsx(Nu,{className:"rp-fallback"}),d.jsx("canvas",{"aria-hidden":"true"}),d.jsx("button",{type:"button","aria-describedby":r,"aria-label":n?["Pause brand motion","Resume brand motion","Replay brand motion"][t]:["暂停品牌动效","继续播放品牌动效","重播品牌动效"][t]}),tv.map(([a,o,l,c,u])=>d.jsx("div",{className:"rp-"+a,role:"slider",tabIndex:0,hidden:t!==2,"aria-label":n?"Simulated "+o:o+" "+l,"aria-describedby":s,"aria-valuemin":c,"aria-valuemax":u},a)),d.jsx("span",{hidden:!0,id:r,children:n?"Tap the background to pause, resume or replay the entrance. The tiles flip automatically. Sweep over the lower left for Bid, the upper right for Ask or the gap for Spread.":"点空白区域暂停、继续或重播入场。入场后方格自动翻面，划过左下角调节买价，右上角调节卖价，中间空隙调节点差。"}),d.jsx("span",{hidden:!0,id:s,children:n?"Drag horizontally or use the arrow keys. Click or press Enter to toggle the spread. Press Escape to reset the quotes.":"左右拖动数字或使用方向键调整。点击或按回车切换宽点差与原始报价，按 Esc 复位报价。"})]})}const vi=[5,5.45,5.3,5.7,5.1,5.9,6.1,5.64,6.1,6.3,6.2,7.2,7.8,7.5,8.7,8.9,9.6],fi=8,Vi=vi.length-1,Ml=n=>1e3*n/Vi,Lr=n=>280-(n-5)*54,Iu=vi.map((n,e)=>[Ml(e),Lr(n)]),Er=vi.findIndex(n=>n>fi),iv=Ml(Er-1+(fi-vi[Er-1])/(vi[Er]-vi[Er-1])),t0=[[iv,Lr(fi)],...Iu.slice(Er)].join(" "),n0=n=>"21:"+String(26+n);function rv({en:n}){const e=b.useRef(null),[t,i]=b.useState(Vi),r=vi[t],s=r>fi,a=Number(Math.abs(r-fi).toFixed(2));return b.useEffect(()=>{const o=e.current,l=new IntersectionObserver(([c])=>{c.intersectionRatio>=.4&&(o.classList.add("rl-arrive"),l.disconnect())},{threshold:[.4]});return l.observe(o),()=>l.disconnect()},[]),d.jsxs("div",{ref:e,className:"rl-readout","data-above":s,children:[d.jsxs("div",{className:"rl-quotehead",children:[d.jsxs("div",{children:["Orion Trading ",d.jsx("span",{children:"/"})," Coinbase"]}),d.jsxs("time",{children:[n0(t)," UTC"]})]}),d.jsxs("div",{className:"rl-reading",children:[d.jsxs("strong",{children:[r,d.jsx("small",{children:" bps"})]}),d.jsx("span",{children:n?a+" bps "+(s?"above limit":"below limit"):(s?"超出上限 ":"低于上限 ")+a+" 个基点"})]}),d.jsxs("div",{className:"rl-plot",style:{"--x":Ml(t)/10+"%","--y":Lr(r)/3+"%"},children:[d.jsxs("div",{className:"rl-limit",style:{top:Lr(fi)/3+"%"},children:[n?"Limit":"上限"," 8 bps"]}),d.jsxs("svg",{viewBox:"0 0 1000 300",preserveAspectRatio:"none","aria-hidden":"true",children:[d.jsx("defs",{children:d.jsxs("linearGradient",{id:"rl-excess",x1:"0",x2:"0",y1:"0",y2:"1",children:[d.jsx("stop",{stopColor:"#ff4388",stopOpacity:".53"}),d.jsx("stop",{offset:"1",stopColor:"#ff4388",stopOpacity:".09"})]})}),d.jsx("polyline",{points:Iu.join(" "),stroke:"#96959f",fill:"none"}),d.jsxs("g",{className:"rl-above",children:[d.jsx("polygon",{points:t0+" 1000,"+Lr(fi),fill:"url(#rl-excess)"}),d.jsx("polyline",{points:t0,fill:"none",stroke:"#ff508c"})]})]}),d.jsx("div",{className:"rl-rule"}),d.jsx("div",{className:"rl-dot"}),d.jsx("input",{type:"range",min:"0",max:Vi,step:"1",value:t,"aria-label":n?"Spread by minute":"逐分钟查看点差","aria-valuetext":n0(t)+" UTC, "+r+" bps",onChange:o=>i(Number(o.currentTarget.value)),onPointerMove:o=>{if(o.pointerType!=="mouse")return;const l=o.currentTarget.parentElement.getBoundingClientRect();i(Math.max(0,Math.min(Vi,Math.round((o.clientX-l.left)/l.width*Vi))))},onPointerLeave:o=>{o.pointerType==="mouse"&&i(Vi)}})]}),d.jsxs("div",{className:"rl-axis",children:[d.jsx("span",{children:"21:26"}),d.jsx("span",{children:"21:34"}),d.jsx("span",{children:"21:42"})]})]})}const sv="/mimo_portfolio/assets/overview-S43ww0vY.png",av="/mimo_portfolio/assets/volume-CRggnfp0.png",ov="/mimo_portfolio/assets/anomalies-DzTTlBju.png",lv=[sv,av,ov],cv=["Overview","24h volume","Anomalies"],uv=["M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z","M4 20v-5m5 5V9m5 11V4m5 16V7","M4 17h16l-2-4V9a6 6 0 0 0-12 0v4zM10 21h4M12 1v2"],dv=["Atlas Markets","Vertex Capital","Orion Trading","Nova Liquidity"],Ds=[48.62,36.18,25.74,17.92],Jo=["#ff498f","#af90ff","#739cff","#5ed7c6"],Xa=[3.4,4.4,4.3,5.3,4.7,4.3,4.6,4,4.6,4.3,4.9,4.1,4.4,5.1,4.6,4.5,4.1,4.8,5,4.9,5.4,5,4.4,4.9,5.8,5.1,4.8,5.1,4.3,4.7,5.6,5.1,5.5,4.5,4.1,5.1,4.9,6.1,5.8,6.5,6.1,6.8,6.1,6.2,7.4,7.6,7.1,7.3,6.5,5.9,5.4,6,5.6,6.3,5.9,6.4,6.3,5.6,6,5.9,7.2,6.9,7.5,7.1,7.3,6.9],i0=n=>n.map((e,t)=>[296*t/(n.length-1),98-(e-3)*19].join(",")).join(" ");function hv({tab:n}){if(n===1)return d.jsx("svg",{viewBox:"0 0 300 110","aria-hidden":"true",children:Array.from({length:24},(r,s)=>{const a=Xa[Math.round(s/23*65)]*13,o=Ds.map((c,u)=>c*(1+.22*Math.cos(s*.71+u)));let l=108;return d.jsx("g",{className:"rm-bar",style:{animationDelay:s*15+"ms"},children:o.map((c,u)=>{const h=a*c/o.reduce((p,g)=>p+g);return l-=h,d.jsx("rect",{x:s*12.5+1,y:l,width:"9",height:h-1,fill:Jo[u],rx:"1"},u)})},s)})});const e=n===2,t=e?"#ff777a":Jo[0],i=e?"0,95 18,86 37,89 55,83 74,94 92,79 111,75 130,84 148,75 166,71 185,73 203,55 222,43 241,48 259,26 278,23 296,10":i0(Xa);return d.jsxs("svg",{viewBox:"-2 0 304 110","aria-hidden":"true",children:[d.jsx("defs",{children:d.jsxs("linearGradient",{id:"rm-gradient",x2:"0",y2:"1",children:[d.jsx("stop",{stopColor:t,stopOpacity:".29"}),d.jsx("stop",{offset:"1",stopColor:t,stopOpacity:"0"})]})}),e?d.jsxs(d.Fragment,{children:[d.jsx("path",{d:"M0 39H296",stroke:"#838491",strokeDasharray:"3 3"}),d.jsx("text",{x:"0",y:"30",fontSize:"10",fill:"#aeb1bf",children:"Limit · 8 bps"})]}):d.jsx("polyline",{points:i0(Xa.map((r,s)=>4.9+Math.sin(s*.4)+.6*Math.cos(s*1.4))),fill:"none",strokeDasharray:"4 4",stroke:"#81869a"}),d.jsxs("g",{className:"rm-trace",children:[d.jsx("path",{d:"M"+i+"V110H0Z",fill:"url(#rm-gradient)"}),d.jsx("polyline",{points:i,stroke:t,strokeWidth:"2",fill:"none",strokeLinejoin:"round"}),d.jsx("circle",{cx:"296",cy:e?10:23.9,r:"4",fill:t})]})]})}const fv=[["Trading volume","$128.46M","↗ 12.48%","00:00","12:00","24:00"],["Hourly volume","$128.46M","4 makers","00:00","12:00","24:00"],["Spread above target","9.6 bps","Orion Trading","21:26","21:34","21:42 UTC"]];function pv({tab:n}){const[e,t,i,...r]=fv[n];return d.jsxs("div",{className:"rm-compact",children:[d.jsxs("div",{className:"rm-plot",children:[d.jsxs("div",{className:"rm-kpi",children:[d.jsx("span",{children:e}),d.jsx("strong",{children:t}),d.jsx("b",{children:i})]}),d.jsx(hv,{tab:n}),d.jsx("div",{className:"rm-axis",children:r.map(s=>d.jsx("span",{children:s},s))})]}),n===2?d.jsxs("div",{className:"rm-log",children:[d.jsxs("div",{children:[d.jsx("strong",{children:"21:42"}),d.jsxs("span",{children:["Orion Trading",d.jsx("small",{children:"Spread above target"})]}),d.jsx("em",{children:"9.6 bps"})]}),d.jsxs("div",{children:[d.jsx("strong",{children:"18:16"}),d.jsxs("span",{children:["Vertex Capital",d.jsx("small",{children:"Depth below target"})]}),d.jsx("em",{children:"$0.94M"})]}),d.jsxs("div",{children:[d.jsx("strong",{children:"14:08"}),d.jsxs("span",{children:["Orion Trading",d.jsx("small",{children:"Volume spike"})]}),d.jsx("em",{children:"+42%"})]})]}):d.jsxs("div",{className:"rm-data",children:[d.jsxs("div",{children:[d.jsx("span",{children:"Market maker"}),d.jsx("span",{children:n?"Share":"Volume"}),d.jsx("span",{children:n?"Volume":"Spread"})]}),dv.map((s,a)=>d.jsxs("div",{children:[d.jsxs("span",{children:[d.jsx("i",{style:{background:Jo[a]}}),s]}),d.jsx("span",{children:n?(100*Ds[a]/128.46).toFixed(1)+"%":"$"+Ds[a]+"M"}),d.jsx("span",{className:!n&&a===2?"rm-red":"",children:n?"$"+Ds[a]+"M":[4.2,5.8,9.6,5.2][a]+" bps"})]},s))]})]})}function mv({en:n}){const e=b.useRef(null),t=b.useRef(null),[i,r]=b.useState(0),[s,a]=b.useState(!0),[o,l]=b.useState(!1),[c,u]=b.useState(()=>matchMedia("(prefers-reduced-motion: reduce)").matches);b.useEffect(()=>{const v=e.current,m=matchMedia("(prefers-reduced-motion: reduce)"),f=()=>u(m.matches);let M=!1;const _=()=>l(M&&!document.hidden),y=new IntersectionObserver(([L])=>{M=L.isIntersecting&&L.intersectionRatio>=.38,_()},{threshold:[0,.38]});return y.observe(v),document.addEventListener("visibilitychange",_),m.addEventListener("change",f),()=>{y.disconnect(),document.removeEventListener("visibilitychange",_),m.removeEventListener("change",f)}},[]);const h=o&&s&&!c;b.useEffect(()=>{if(!h)return;const v=setTimeout(()=>r(m=>(m+1)%3),4100);return()=>clearTimeout(v)},[h,i]);function p(v){a(!1),r((v+3)%3)}function g(v){if(!["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Home","End"].includes(v.key))return;v.preventDefault();const m=v.key==="Home"?0:v.key==="End"?2:(i+(["ArrowLeft","ArrowUp"].includes(v.key)?2:1))%3;p(m),e.current.querySelectorAll("[role=tab]")[m].focus({preventScroll:!0})}function x(v){if(!t.current)return;const[m,f]=t.current;t.current=null;const M=v.clientX-m,_=v.clientY-f;Math.abs(M)>32&&Math.abs(M)>Math.abs(_)*1.35&&p(i-Math.sign(M))}return d.jsxs("div",{className:"rm-view"+(h?" rm-auto":""),ref:e,lang:"en","data-active":i,style:{"--page":i},onPointerDown:v=>{t.current=v.isPrimary?[v.clientX,v.clientY]:null},onPointerUp:x,onPointerCancel:()=>{t.current=null},children:[d.jsxs("div",{className:"rm-brand",children:[d.jsx(Nu,{}),d.jsx("span",{children:"RENA / USDT"})]}),d.jsx("div",{className:"rm-tabs",role:"tablist","aria-label":n?"Dashboard views":"看板视图",onKeyDown:g,children:cv.map((v,m)=>d.jsxs("button",{type:"button",id:"rm-tab-"+m,role:"tab","aria-selected":m===i,"aria-controls":"rm-sheet",tabIndex:i===m?0:-1,onClick:()=>p(m),children:[d.jsx("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.8",strokeLinecap:"round",strokeLinejoin:"round",children:d.jsx("path",{d:uv[m]})}),v,h&&i===m&&d.jsx("i",{})]},v))}),d.jsx("div",{className:"rm-sheet",id:"rm-sheet",role:"tabpanel","aria-labelledby":"rm-tab-"+i,children:d.jsxs("div",{className:"rm-page",children:[d.jsx("img",{src:lv[i],alt:["Market maker performance and volume by venue","Volume by market maker and venue","Anomaly log and spread above target at 21:42"][i],draggable:"false"}),d.jsx(pv,{tab:i})]},i)}),d.jsxs("div",{className:"rm-foot",children:[d.jsxs("span",{children:["June 30 · UTC",d.jsx("span",{children:" · Sample data"})]}),!c&&d.jsx("button",{type:"button",onClick:()=>a(v=>!v),"aria-label":s?n?"Pause view switching":"暂停轮播":n?"Resume view switching":"恢复轮播",children:d.jsx("svg",{viewBox:"0 0 16 16",fill:"currentColor",children:d.jsx("path",{d:s?"M4 2h3v12H4zm5 0h3v12H9z":"M4 2l10 6L4 14Z"})})})]})]})}const gv="/mimo_portfolio/assets/rena-alert-cG15dDY8.mp4",r0="/mimo_portfolio/assets/alert-poster-BXFnkzIy.png",xv=[["开场","概览","原型","看板","告警","成果"],["Intro","Overview","Prototype","Dashboard","Alert","Outcome"]],vv=[[["做市监控","Rena Labs","为做市团队设计监控看板。沿着一条点差告警，找到对应的做市商和交易场所。"],["项目概览","谁的报价偏离了目标？","交易量还在涨，买卖价差却可能已经超标。把不同做市商、不同交易所的数据加在一起看，很容易错过这一刻。","我把成交量、深度、点差和流动性放在同一屏。趋势图下方留出一条时间轴，标出当天值得回看的三个时刻。"],["监控看板","同一天，三种看法","四家做市商一天的成交额合计 1.28 亿美元。切换到成交量视图，每根柱子代表一小时，四种颜色对应四家做市商。","异常记录保留了事发时的数值。即便全天平均点差只有 6.2 个基点，也能查到 Orion 这一次超标。图中均为模拟数据。"],["告警回放","点差何时超标？","21:40，Orion 在 Coinbase 的买卖价差首次超过 8 个基点的上限。两分钟后，点差升至 9.6 个基点。"],["设计成果","从一天到十六分钟","看板把四家做市商一天的表现放在一起，告警则把视野收窄到一次报价变化前的十六分钟。","我用可操作的原型把这两种尺度连起来。移动光标时，时间、做市商和对应指标一起变化，原来的市场走势始终留在画面里。"]],[["Market maker monitoring","For Rena Labs","A dashboard for tracing changes in liquidity back to the market maker and venue behind each quote."],["Overview.","Whose quote moved?","Trading volume can climb while one market maker’s spread slips past its limit. A single figure across all venues can hide the moment it happened.","I put volume, depth, spread and liquidity in one view. A narrow strip beneath the chart marks three moments worth a closer look."],["Dashboard.","One day, three views.","Four market makers traded $128.46M in a day. The hourly bars show when each was active. Each color represents one market maker.","The log keeps the reading at the time of each alert. A daily average of 6.2 bps can hide a spread of 9.6 bps at Orion. All figures are sample data."],["Alert replay.","When did the spread cross the limit?","At 21:40 UTC, Orion’s spread on Coinbase first exceeded the 8 bps limit. Two minutes later it reached 9.6 bps."],["Outcome.","From a day to sixteen minutes.","The overview fits a day of activity across four market makers on one screen. An alert brings the sixteen minutes leading up to one quote into focus.","I linked those scales in a working prototype. Time, maker and metric change together as the pointer moves, keeping the market trend in view."]]];function Es({lines:n,children:e,className:t}){return d.jsxs("section",{className:t,children:[d.jsxs("div",{className:"rl-text",children:[d.jsxs("h2",{children:[d.jsx("span",{children:n[0]}),n[1]]}),d.jsx("div",{children:n.slice(2).map((i,r)=>d.jsx("p",{children:i},r))})]}),e]})}function _v({root:n,en:e}){const t=b.useRef(null);return b.useEffect(()=>{const i=t.current,r=n.current,s=Array.from(r.children).filter(m=>m.tagName==="SECTION"),a=r.querySelector("video"),o=r.querySelector(".rp-art"),l=[a,o,r.querySelector(".rm-view")],c=[...i.querySelectorAll("button")],u=[...i.querySelectorAll("i")];let h=0;function p(){h=0;const m=innerHeight*.39,f=s.map(w=>w.getBoundingClientRect().top),M=r.getBoundingClientRect().bottom,_=Math.max(0,f.filter(w=>w<=m).length-1),y=Math.min(1,Math.max(0,(m-f[_])/((f[_+1]??M)-f[_]))),L=(_+y)*8,E=l.some(w=>{const k=w.getBoundingClientRect();return k.height>innerHeight*.48&&k.top<innerHeight*.29&&k.bottom>innerHeight*.73});i.classList.toggle("watching",E);const C=o.getBoundingClientRect(),S=C.bottom-Math.max(.17*C.height,44)<innerHeight&&C.bottom>innerHeight-i.offsetHeight;i.classList.toggle("shown",!S&&f[0]<innerHeight*.8&&M>innerHeight*.72),i.inert=!i.classList.contains("shown"),c.forEach((w,k)=>w.setAttribute("aria-current",k===_?"location":"false")),u.forEach((w,k)=>{const B=Math.exp(-((k-L)**2)/20);w.style.transform="scaleY("+(.12+.88*B)+")",w.style.opacity=.42+.58*B})}const g=()=>{h||(h=requestAnimationFrame(p))};function x(m){var E;const f=c.indexOf(m.target.closest("button"));if(f<0)return;const M=parseFloat(getComputedStyle(s[f]).paddingTop),_=((E=document.querySelector(".mast"))==null?void 0:E.getBoundingClientRect().height)||64,y=f===3&&innerWidth<=800?r.querySelector(".rm-view").getBoundingClientRect():null,L=y?y.top-Math.max(_+10,(innerHeight-y.height)/2):s[f].getBoundingClientRect().top-Math.max(8,_+20-M);window.scrollTo({top:scrollY+L,behavior:matchMedia("(prefers-reduced-motion: reduce)").matches?"instant":"smooth"})}i.addEventListener("click",x),window.addEventListener("scroll",g,{passive:!0}),window.addEventListener("resize",g);const v=new ResizeObserver(g);return v.observe(r),p(),()=>{v.disconnect(),i.removeEventListener("click",x),window.removeEventListener("scroll",g),window.removeEventListener("resize",g),cancelAnimationFrame(h)}},[n]),d.jsxs("nav",{ref:t,className:"rl-rail","aria-label":e?"Case sections":"案例章节",children:[d.jsx("div",{"aria-hidden":"true",children:Array.from({length:49},(i,r)=>d.jsx("i",{},r))}),xv[+e].map((i,r)=>d.jsx("button",{type:"button",children:i},r))]})}function yv(n){b.useEffect(()=>{const e=n.current,t=e.querySelector("video"),i=matchMedia("(prefers-reduced-motion: reduce)"),r=e.querySelectorAll(".rl-loop"),s=Qo(gv);t.src=s;function a(){for(const l of r){const c=!i.matches&&!document.hidden&&l.dataset.visible==="yes";l.classList.toggle("running",c),l===t&&(c?t.play().catch(()=>{}):t.pause())}}const o=new IntersectionObserver(l=>{l.forEach(({target:c,intersectionRatio:u})=>c.dataset.visible=u>=.25?"yes":"no"),a()},{threshold:[0,.25,.5]});return r.forEach(l=>o.observe(l)),i.addEventListener("change",a),document.addEventListener("visibilitychange",a),()=>{o.disconnect(),document.removeEventListener("visibilitychange",a),i.removeEventListener("change",a),t.pause(),t.removeAttribute("src"),s.startsWith("blob:")&&URL.revokeObjectURL(s)}},[n])}function Mv({en:n}){const e=b.useRef(null),t=vv[+n];return yv(e),d.jsxs("article",{ref:e,className:"rl-story",lang:n?"en":"zh-CN",children:[d.jsxs("section",{className:"rl-opening",children:[d.jsxs("div",{className:"rl-text",children:[d.jsxs("h1",{tabIndex:-1,children:[d.jsx("span",{children:t[0][0]}),t[0][1]]}),d.jsx("p",{children:t[0][2]})]}),d.jsx(nv,{en:n}),d.jsxs("dl",{children:[d.jsxs("div",{children:[d.jsx("dt",{children:n?"Role":"角色"}),d.jsx("dd",{children:n?"Product Designer":"产品设计师"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:n?"Scope":"设计范围"}),d.jsx("dd",{children:n?"Data visualization, interaction design, brand motion":"数据可视化、交互原型、品牌动效"})]})]})]}),d.jsx(Es,{lines:t[1]}),d.jsxs("section",{className:"rl-prototype","aria-label":n?"Alert timeline":"异常时间轴",children:[d.jsx("video",{className:"rl-loop rl-demo",muted:!0,playsInline:!0,loop:!0,preload:"metadata",poster:r0,"aria-label":n?"Alert timeline and linked market maker rows":"异常时间轴与做市商表格联动"}),d.jsx("img",{className:"rl-reduced",src:r0,alt:"21:42 UTC · Orion Trading"})]}),d.jsx(Es,{lines:t[2],children:d.jsx(mv,{en:n})}),d.jsx(Es,{lines:t[3],className:"rl-alert",children:d.jsx(rv,{en:n})}),d.jsx(Es,{lines:t[4]}),d.jsx(_v,{root:e,en:n})]})}const Fu=[[[".oa-intro","开场","Intro"],[".oa-home","对话","Chat"],[".oa-voice","输入","Input"],[".oa-writing","创作","Create"],[".oa-questions","学习","Study"],[".oa-plans","会员","Plans"]],[[".cw-identity","开场","Intro"],[".cw-otc","场外交易","C2C"],[".cw-wallet","CoinCard","CoinCard"],[".cw-follow","跟单","Traders"],[".cw-collect","交易人格","Trader DNA"],[".cw-community","徽章","Badges"],[".cw-ticket","CoinW 纪念票","CoinW Ticket"]],[[".bc-identity","品牌","Brand"],[".bc-agent","Agent OS","Agent OS"],[".bc-pay","支付","Payment"],[".bc-family","产品","Products"],[".bc-vote","热力榜","Ranking"],[".bc-prints","海报","Posters"]]],Sv={follow:".cw-follow",cards:".cw-collect",c2c:".cw-film",coincard:".cw-wallet"},s0=location.hash,a0=new URLSearchParams(location.search).get("at"),bv=["brand","agent","payment","products","ranking","prints"];var c0;const Ya=s0==="#project-02"?Sv[a0]:s0==="#project-03"?(c0=Fu[2][bv.indexOf(a0)])==null?void 0:c0[0]:null;let o0=!1;function wv({index:n,en:e}){const t=b.useRef(null),i=Fu[n];return b.useLayoutEffect(()=>{const r=t.current,s=r.closest(".project"),a=document.querySelector(".mast"),o=i.map(([w])=>s.querySelector(w)),l=Array.from(r.querySelectorAll("button")),c=Array.from(r.querySelectorAll("i")),u=matchMedia("(prefers-reduced-motion:reduce)"),h=s.querySelector(".case-nav"),p=s.querySelector(".case-cover"),g=s.querySelector(".cw-collect"),x=[".cw-spine",".cw-drawer",".cw-rail",".oa-story .oa-dial",".oa-story .oa-plan-toggle",".bc-choices button span",".bc-vote-controls"].map(w=>s.querySelector(w)).filter(Boolean),v=s.querySelector(".cw-film");let m=0,f=-1,M=-1;function _(){m=0;const w=a.offsetHeight,k=innerHeight,B=o.map(V=>V.getBoundingClientRect().top),j=h.getBoundingClientRect().top,X=p.getBoundingClientRect().bottom<k*.8&&j>k*.68,Y=(g==null?void 0:g.dataset.reading)==="true"&&g.getBoundingClientRect().bottom>w&&g.getBoundingClientRect().top<k,q=X&&!Y;if(r.classList.toggle("shown",q),r.inert=!q,!q)return;const J=w+Math.min(96,(k-w)*.14),I=Math.max(0,B.filter(V=>V<=J).length-1);I!==f&&(l.forEach((V,z)=>V.setAttribute("aria-current",z===I?"location":"false")),f=I);const se=v==null?void 0:v.getBoundingClientRect(),me=se&&se.top<k*.29&&se.bottom>k*.74,Q=x.some(V=>{const z=V.getBoundingClientRect();return z.height>0&&z.top<k&&z.bottom>k-94});r.classList.toggle("watching",!!me),r.classList.toggle("clear-rail",Q);const pe=Math.max(0,Math.min(1,(J-B[I])/Math.max(1,(B[I+1]??j)-B[I]))),Ee=Math.min(c.length-1,(I+pe)*8);Math.abs(Ee-M)<.012||(M=Ee,c.forEach((V,z)=>{const D=Math.exp(-((z-Ee)**2)/20);V.style.transform="scaleY("+(.12+.88*D)+")",V.style.opacity=.42+.58*D}))}const y=()=>{m||(m=requestAnimationFrame(_))};function L(w,k){let B=w===p?0:window.scrollY+w.getBoundingClientRect().top-a.offsetHeight;if(w===g){const j=g.querySelector(".cw-spine").getBoundingClientRect();B=Math.max(B,scrollY+j.bottom-innerHeight+18)}window.scrollTo({top:B,behavior:k||u.matches?"instant":"smooth"})}const E=w=>{const k=l.indexOf(w.target.closest("button"));k>=0&&L(o[k],!1)};r.addEventListener("click",E),window.addEventListener("scroll",y,{passive:!0}),window.addEventListener("resize",y);const C=new ResizeObserver(y);C.observe(s),o.forEach(w=>C.observe(w));const T=new MutationObserver(y);g&&T.observe(g,{attributes:!0,attributeFilter:["data-reading"]});let S=0;return Ya&&!o0&&s.querySelector(Ya)&&(S=requestAnimationFrame(()=>{o0=!0,L(s.querySelector(Ya),!0)})),_(),()=>{C.disconnect(),T.disconnect(),r.removeEventListener("click",E),window.removeEventListener("scroll",y),window.removeEventListener("resize",y),cancelAnimationFrame(m),cancelAnimationFrame(S)}},[n,i]),d.jsxs("nav",{className:"rl-rail project-chapters",ref:t,"aria-label":e?"Case sections":"案例章节",style:{"--count":i.length},children:[d.jsx("div",{"aria-hidden":"true",children:Array.from({length:(i.length-1)*8+1},(r,s)=>d.jsx("i",{},s))}),i.map(([r,s,a])=>d.jsx("button",{type:"button",children:e?a:s},r))]})}const Ev=[vh,ex,Yx,Mv];function Cv({index:n,en:e,children:t}){const i=Ev[n];return d.jsxs(d.Fragment,{children:[d.jsx(i,{en:e}),n!==3&&d.jsx(wv,{index:n,en:e}),t]})}export{Cv as default};
