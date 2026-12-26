const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ProjectBody-DpfPYnOB.js","assets/ProjectBody-DQuEaUiI.css"])))=>i.map(i=>d[i]);
(function(){const c=document.createElement("link").relList;if(c&&c.supports&&c.supports("modulepreload"))return;for(const m of document.querySelectorAll('link[rel="modulepreload"]'))l(m);new MutationObserver(m=>{for(const g of m)if(g.type==="childList")for(const v of g.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&l(v)}).observe(document,{childList:!0,subtree:!0});function u(m){const g={};return m.integrity&&(g.integrity=m.integrity),m.referrerPolicy&&(g.referrerPolicy=m.referrerPolicy),m.crossOrigin==="use-credentials"?g.credentials="include":m.crossOrigin==="anonymous"?g.credentials="omit":g.credentials="same-origin",g}function l(m){if(m.ep)return;m.ep=!0;const g=u(m);fetch(m.href,g)}})();function ph(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var rc={exports:{}},wo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var yp;function hh(){if(yp)return wo;yp=1;var s=Symbol.for("react.transitional.element"),c=Symbol.for("react.fragment");function u(l,m,g){var v=null;if(g!==void 0&&(v=""+g),m.key!==void 0&&(v=""+m.key),"key"in m){g={};for(var S in m)S!=="key"&&(g[S]=m[S])}else g=m;return m=g.ref,{$$typeof:s,type:l,key:v,ref:m!==void 0?m:null,props:g}}return wo.Fragment=c,wo.jsx=u,wo.jsxs=u,wo}var wp;function mh(){return wp||(wp=1,rc.exports=hh()),rc.exports}var H=mh(),cc={exports:{}},Kt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ap;function gh(){if(Ap)return Kt;Ap=1;var s=Symbol.for("react.transitional.element"),c=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),g=Symbol.for("react.consumer"),v=Symbol.for("react.context"),S=Symbol.for("react.forward_ref"),x=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),h=Symbol.for("react.lazy"),p=Symbol.for("react.activity"),z=Symbol.iterator;function j(E){return E===null||typeof E!="object"?null:(E=z&&E[z]||E["@@iterator"],typeof E=="function"?E:null)}var k={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},A=Object.assign,b={};function M(E,Z,dt){this.props=E,this.context=Z,this.refs=b,this.updater=dt||k}M.prototype.isReactComponent={},M.prototype.setState=function(E,Z){if(typeof E!="object"&&typeof E!="function"&&E!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,E,Z,"setState")},M.prototype.forceUpdate=function(E){this.updater.enqueueForceUpdate(this,E,"forceUpdate")};function B(){}B.prototype=M.prototype;function q(E,Z,dt){this.props=E,this.context=Z,this.refs=b,this.updater=dt||k}var O=q.prototype=new B;O.constructor=q,A(O,M.prototype),O.isPureReactComponent=!0;var et=Array.isArray;function F(){}var J={H:null,A:null,T:null,S:null},pt=Object.prototype.hasOwnProperty;function yt(E,Z,dt){var at=dt.ref;return{$$typeof:s,type:E,key:Z,ref:at!==void 0?at:null,props:dt}}function St(E,Z){return yt(E.type,Z,E.props)}function kt(E){return typeof E=="object"&&E!==null&&E.$$typeof===s}function bt(E){var Z={"=":"=0",":":"=2"};return"$"+E.replace(/[=:]/g,function(dt){return Z[dt]})}var Dt=/\/+/g;function xt(E,Z){return typeof E=="object"&&E!==null&&E.key!=null?bt(""+E.key):Z.toString(36)}function zt(E){switch(E.status){case"fulfilled":return E.value;case"rejected":throw E.reason;default:switch(typeof E.status=="string"?E.then(F,F):(E.status="pending",E.then(function(Z){E.status==="pending"&&(E.status="fulfilled",E.value=Z)},function(Z){E.status==="pending"&&(E.status="rejected",E.reason=Z)})),E.status){case"fulfilled":return E.value;case"rejected":throw E.reason}}throw E}function L(E,Z,dt,at,it){var rt=typeof E;(rt==="undefined"||rt==="boolean")&&(E=null);var ft=!1;if(E===null)ft=!0;else switch(rt){case"bigint":case"string":case"number":ft=!0;break;case"object":switch(E.$$typeof){case s:case c:ft=!0;break;case h:return ft=E._init,L(ft(E._payload),Z,dt,at,it)}}if(ft)return it=it(E),ft=at===""?"."+xt(E,0):at,et(it)?(dt="",ft!=null&&(dt=ft.replace(Dt,"$&/")+"/"),L(it,Z,dt,"",function(lt){return lt})):it!=null&&(kt(it)&&(it=St(it,dt+(it.key==null||E&&E.key===it.key?"":(""+it.key).replace(Dt,"$&/")+"/")+ft)),Z.push(it)),1;ft=0;var Lt=at===""?".":at+":";if(et(E))for(var Bt=0;Bt<E.length;Bt++)at=E[Bt],rt=Lt+xt(at,Bt),ft+=L(at,Z,dt,rt,it);else if(Bt=j(E),typeof Bt=="function")for(E=Bt.call(E),Bt=0;!(at=E.next()).done;)at=at.value,rt=Lt+xt(at,Bt++),ft+=L(at,Z,dt,rt,it);else if(rt==="object"){if(typeof E.then=="function")return L(zt(E),Z,dt,at,it);throw Z=String(E),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(E).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return ft}function _(E,Z,dt){if(E==null)return E;var at=[],it=0;return L(E,at,"","",function(rt){return Z.call(dt,rt,it++)}),at}function vt(E){if(E._status===-1){var Z=E._result;Z=Z(),Z.then(function(dt){(E._status===0||E._status===-1)&&(E._status=1,E._result=dt)},function(dt){(E._status===0||E._status===-1)&&(E._status=2,E._result=dt)}),E._status===-1&&(E._status=0,E._result=Z)}if(E._status===1)return E._result.default;throw E._result}var Rt=typeof reportError=="function"?reportError:function(E){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof E=="object"&&E!==null&&typeof E.message=="string"?String(E.message):String(E),error:E});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",E);return}console.error(E)},Et={map:_,forEach:function(E,Z,dt){_(E,function(){Z.apply(this,arguments)},dt)},count:function(E){var Z=0;return _(E,function(){Z++}),Z},toArray:function(E){return _(E,function(Z){return Z})||[]},only:function(E){if(!kt(E))throw Error("React.Children.only expected to receive a single React element child.");return E}};return Kt.Activity=p,Kt.Children=Et,Kt.Component=M,Kt.Fragment=u,Kt.Profiler=m,Kt.PureComponent=q,Kt.StrictMode=l,Kt.Suspense=x,Kt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=J,Kt.__COMPILER_RUNTIME={__proto__:null,c:function(E){return J.H.useMemoCache(E)}},Kt.cache=function(E){return function(){return E.apply(null,arguments)}},Kt.cacheSignal=function(){return null},Kt.cloneElement=function(E,Z,dt){if(E==null)throw Error("The argument must be a React element, but you passed "+E+".");var at=A({},E.props),it=E.key;if(Z!=null)for(rt in Z.key!==void 0&&(it=""+Z.key),Z)!pt.call(Z,rt)||rt==="key"||rt==="__self"||rt==="__source"||rt==="ref"&&Z.ref===void 0||(at[rt]=Z[rt]);var rt=arguments.length-2;if(rt===1)at.children=dt;else if(1<rt){for(var ft=Array(rt),Lt=0;Lt<rt;Lt++)ft[Lt]=arguments[Lt+2];at.children=ft}return yt(E.type,it,at)},Kt.createContext=function(E){return E={$$typeof:v,_currentValue:E,_currentValue2:E,_threadCount:0,Provider:null,Consumer:null},E.Provider=E,E.Consumer={$$typeof:g,_context:E},E},Kt.createElement=function(E,Z,dt){var at,it={},rt=null;if(Z!=null)for(at in Z.key!==void 0&&(rt=""+Z.key),Z)pt.call(Z,at)&&at!=="key"&&at!=="__self"&&at!=="__source"&&(it[at]=Z[at]);var ft=arguments.length-2;if(ft===1)it.children=dt;else if(1<ft){for(var Lt=Array(ft),Bt=0;Bt<ft;Bt++)Lt[Bt]=arguments[Bt+2];it.children=Lt}if(E&&E.defaultProps)for(at in ft=E.defaultProps,ft)it[at]===void 0&&(it[at]=ft[at]);return yt(E,rt,it)},Kt.createRef=function(){return{current:null}},Kt.forwardRef=function(E){return{$$typeof:S,render:E}},Kt.isValidElement=kt,Kt.lazy=function(E){return{$$typeof:h,_payload:{_status:-1,_result:E},_init:vt}},Kt.memo=function(E,Z){return{$$typeof:d,type:E,compare:Z===void 0?null:Z}},Kt.startTransition=function(E){var Z=J.T,dt={};J.T=dt;try{var at=E(),it=J.S;it!==null&&it(dt,at),typeof at=="object"&&at!==null&&typeof at.then=="function"&&at.then(F,Rt)}catch(rt){Rt(rt)}finally{Z!==null&&dt.types!==null&&(Z.types=dt.types),J.T=Z}},Kt.unstable_useCacheRefresh=function(){return J.H.useCacheRefresh()},Kt.use=function(E){return J.H.use(E)},Kt.useActionState=function(E,Z,dt){return J.H.useActionState(E,Z,dt)},Kt.useCallback=function(E,Z){return J.H.useCallback(E,Z)},Kt.useContext=function(E){return J.H.useContext(E)},Kt.useDebugValue=function(){},Kt.useDeferredValue=function(E,Z){return J.H.useDeferredValue(E,Z)},Kt.useEffect=function(E,Z){return J.H.useEffect(E,Z)},Kt.useEffectEvent=function(E){return J.H.useEffectEvent(E)},Kt.useId=function(){return J.H.useId()},Kt.useImperativeHandle=function(E,Z,dt){return J.H.useImperativeHandle(E,Z,dt)},Kt.useInsertionEffect=function(E,Z){return J.H.useInsertionEffect(E,Z)},Kt.useLayoutEffect=function(E,Z){return J.H.useLayoutEffect(E,Z)},Kt.useMemo=function(E,Z){return J.H.useMemo(E,Z)},Kt.useOptimistic=function(E,Z){return J.H.useOptimistic(E,Z)},Kt.useReducer=function(E,Z,dt){return J.H.useReducer(E,Z,dt)},Kt.useRef=function(E){return J.H.useRef(E)},Kt.useState=function(E){return J.H.useState(E)},Kt.useSyncExternalStore=function(E,Z,dt){return J.H.useSyncExternalStore(E,Z,dt)},Kt.useTransition=function(){return J.H.useTransition()},Kt.version="19.2.0",Kt}var Mp;function Mc(){return Mp||(Mp=1,cc.exports=gh()),cc.exports}var T=Mc();const bh=ph(T);var uc={exports:{}},Ao={},dc={exports:{}},fc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Sp;function xh(){return Sp||(Sp=1,(function(s){function c(L,_){var vt=L.length;L.push(_);t:for(;0<vt;){var Rt=vt-1>>>1,Et=L[Rt];if(0<m(Et,_))L[Rt]=_,L[vt]=Et,vt=Rt;else break t}}function u(L){return L.length===0?null:L[0]}function l(L){if(L.length===0)return null;var _=L[0],vt=L.pop();if(vt!==_){L[0]=vt;t:for(var Rt=0,Et=L.length,E=Et>>>1;Rt<E;){var Z=2*(Rt+1)-1,dt=L[Z],at=Z+1,it=L[at];if(0>m(dt,vt))at<Et&&0>m(it,dt)?(L[Rt]=it,L[at]=vt,Rt=at):(L[Rt]=dt,L[Z]=vt,Rt=Z);else if(at<Et&&0>m(it,vt))L[Rt]=it,L[at]=vt,Rt=at;else break t}}return _}function m(L,_){var vt=L.sortIndex-_.sortIndex;return vt!==0?vt:L.id-_.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var g=performance;s.unstable_now=function(){return g.now()}}else{var v=Date,S=v.now();s.unstable_now=function(){return v.now()-S}}var x=[],d=[],h=1,p=null,z=3,j=!1,k=!1,A=!1,b=!1,M=typeof setTimeout=="function"?setTimeout:null,B=typeof clearTimeout=="function"?clearTimeout:null,q=typeof setImmediate<"u"?setImmediate:null;function O(L){for(var _=u(d);_!==null;){if(_.callback===null)l(d);else if(_.startTime<=L)l(d),_.sortIndex=_.expirationTime,c(x,_);else break;_=u(d)}}function et(L){if(A=!1,O(L),!k)if(u(x)!==null)k=!0,F||(F=!0,bt());else{var _=u(d);_!==null&&zt(et,_.startTime-L)}}var F=!1,J=-1,pt=5,yt=-1;function St(){return b?!0:!(s.unstable_now()-yt<pt)}function kt(){if(b=!1,F){var L=s.unstable_now();yt=L;var _=!0;try{t:{k=!1,A&&(A=!1,B(J),J=-1),j=!0;var vt=z;try{e:{for(O(L),p=u(x);p!==null&&!(p.expirationTime>L&&St());){var Rt=p.callback;if(typeof Rt=="function"){p.callback=null,z=p.priorityLevel;var Et=Rt(p.expirationTime<=L);if(L=s.unstable_now(),typeof Et=="function"){p.callback=Et,O(L),_=!0;break e}p===u(x)&&l(x),O(L)}else l(x);p=u(x)}if(p!==null)_=!0;else{var E=u(d);E!==null&&zt(et,E.startTime-L),_=!1}}break t}finally{p=null,z=vt,j=!1}_=void 0}}finally{_?bt():F=!1}}}var bt;if(typeof q=="function")bt=function(){q(kt)};else if(typeof MessageChannel<"u"){var Dt=new MessageChannel,xt=Dt.port2;Dt.port1.onmessage=kt,bt=function(){xt.postMessage(null)}}else bt=function(){M(kt,0)};function zt(L,_){J=M(function(){L(s.unstable_now())},_)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(L){L.callback=null},s.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):pt=0<L?Math.floor(1e3/L):5},s.unstable_getCurrentPriorityLevel=function(){return z},s.unstable_next=function(L){switch(z){case 1:case 2:case 3:var _=3;break;default:_=z}var vt=z;z=_;try{return L()}finally{z=vt}},s.unstable_requestPaint=function(){b=!0},s.unstable_runWithPriority=function(L,_){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var vt=z;z=L;try{return _()}finally{z=vt}},s.unstable_scheduleCallback=function(L,_,vt){var Rt=s.unstable_now();switch(typeof vt=="object"&&vt!==null?(vt=vt.delay,vt=typeof vt=="number"&&0<vt?Rt+vt:Rt):vt=Rt,L){case 1:var Et=-1;break;case 2:Et=250;break;case 5:Et=1073741823;break;case 4:Et=1e4;break;default:Et=5e3}return Et=vt+Et,L={id:h++,callback:_,priorityLevel:L,startTime:vt,expirationTime:Et,sortIndex:-1},vt>Rt?(L.sortIndex=vt,c(d,L),u(x)===null&&L===u(d)&&(A?(B(J),J=-1):A=!0,zt(et,vt-Rt))):(L.sortIndex=Et,c(x,L),k||j||(k=!0,F||(F=!0,bt()))),L},s.unstable_shouldYield=St,s.unstable_wrapCallback=function(L){var _=z;return function(){var vt=z;z=_;try{return L.apply(this,arguments)}finally{z=vt}}}})(fc)),fc}var kp;function vh(){return kp||(kp=1,dc.exports=xh()),dc.exports}var pc={exports:{}},He={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ep;function yh(){if(Ep)return He;Ep=1;var s=Mc();function c(x){var d="https://react.dev/errors/"+x;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var h=2;h<arguments.length;h++)d+="&args[]="+encodeURIComponent(arguments[h])}return"Minified React error #"+x+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(){}var l={d:{f:u,r:function(){throw Error(c(522))},D:u,C:u,L:u,m:u,X:u,S:u,M:u},p:0,findDOMNode:null},m=Symbol.for("react.portal");function g(x,d,h){var p=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:m,key:p==null?null:""+p,children:x,containerInfo:d,implementation:h}}var v=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function S(x,d){if(x==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return He.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=l,He.createPortal=function(x,d){var h=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(c(299));return g(x,d,null,h)},He.flushSync=function(x){var d=v.T,h=l.p;try{if(v.T=null,l.p=2,x)return x()}finally{v.T=d,l.p=h,l.d.f()}},He.preconnect=function(x,d){typeof x=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,l.d.C(x,d))},He.prefetchDNS=function(x){typeof x=="string"&&l.d.D(x)},He.preinit=function(x,d){if(typeof x=="string"&&d&&typeof d.as=="string"){var h=d.as,p=S(h,d.crossOrigin),z=typeof d.integrity=="string"?d.integrity:void 0,j=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;h==="style"?l.d.S(x,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:p,integrity:z,fetchPriority:j}):h==="script"&&l.d.X(x,{crossOrigin:p,integrity:z,fetchPriority:j,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},He.preinitModule=function(x,d){if(typeof x=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var h=S(d.as,d.crossOrigin);l.d.M(x,{crossOrigin:h,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0})}}else d==null&&l.d.M(x)},He.preload=function(x,d){if(typeof x=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var h=d.as,p=S(h,d.crossOrigin);l.d.L(x,h,{crossOrigin:p,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},He.preloadModule=function(x,d){if(typeof x=="string")if(d){var h=S(d.as,d.crossOrigin);l.d.m(x,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:h,integrity:typeof d.integrity=="string"?d.integrity:void 0})}else l.d.m(x)},He.requestFormReset=function(x){l.d.r(x)},He.unstable_batchedUpdates=function(x,d){return x(d)},He.useFormState=function(x,d,h){return v.H.useFormState(x,d,h)},He.useFormStatus=function(){return v.H.useHostTransitionStatus()},He.version="19.2.0",He}var Up;function Xp(){if(Up)return pc.exports;Up=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(c){console.error(c)}}return s(),pc.exports=yh(),pc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tp;function wh(){if(Tp)return Ao;Tp=1;var s=vh(),c=Mc(),u=Xp();function l(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function m(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function g(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function v(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function S(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function x(t){if(g(t)!==t)throw Error(l(188))}function d(t){var e=t.alternate;if(!e){if(e=g(t),e===null)throw Error(l(188));return e!==t?null:t}for(var n=t,a=e;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return x(i),t;if(o===a)return x(i),e;o=o.sibling}throw Error(l(188))}if(n.return!==a.return)n=i,a=o;else{for(var r=!1,f=i.child;f;){if(f===n){r=!0,n=i,a=o;break}if(f===a){r=!0,a=i,n=o;break}f=f.sibling}if(!r){for(f=o.child;f;){if(f===n){r=!0,n=o,a=i;break}if(f===a){r=!0,a=o,n=i;break}f=f.sibling}if(!r)throw Error(l(189))}}if(n.alternate!==a)throw Error(l(190))}if(n.tag!==3)throw Error(l(188));return n.stateNode.current===n?t:e}function h(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=h(t),e!==null)return e;t=t.sibling}return null}var p=Object.assign,z=Symbol.for("react.element"),j=Symbol.for("react.transitional.element"),k=Symbol.for("react.portal"),A=Symbol.for("react.fragment"),b=Symbol.for("react.strict_mode"),M=Symbol.for("react.profiler"),B=Symbol.for("react.consumer"),q=Symbol.for("react.context"),O=Symbol.for("react.forward_ref"),et=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),J=Symbol.for("react.memo"),pt=Symbol.for("react.lazy"),yt=Symbol.for("react.activity"),St=Symbol.for("react.memo_cache_sentinel"),kt=Symbol.iterator;function bt(t){return t===null||typeof t!="object"?null:(t=kt&&t[kt]||t["@@iterator"],typeof t=="function"?t:null)}var Dt=Symbol.for("react.client.reference");function xt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Dt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case A:return"Fragment";case M:return"Profiler";case b:return"StrictMode";case et:return"Suspense";case F:return"SuspenseList";case yt:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case k:return"Portal";case q:return t.displayName||"Context";case B:return(t._context.displayName||"Context")+".Consumer";case O:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case J:return e=t.displayName||null,e!==null?e:xt(t.type)||"Memo";case pt:e=t._payload,t=t._init;try{return xt(t(e))}catch{}}return null}var zt=Array.isArray,L=c.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,vt={pending:!1,data:null,method:null,action:null},Rt=[],Et=-1;function E(t){return{current:t}}function Z(t){0>Et||(t.current=Rt[Et],Rt[Et]=null,Et--)}function dt(t,e){Et++,Rt[Et]=t.current,t.current=e}var at=E(null),it=E(null),rt=E(null),ft=E(null);function Lt(t,e){switch(dt(rt,e),dt(it,t),dt(at,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Ff(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Ff(e),t=Gf(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Z(at),dt(at,t)}function Bt(){Z(at),Z(it),Z(rt)}function lt(t){t.memoizedState!==null&&dt(ft,t);var e=at.current,n=Gf(e,t.type);e!==n&&(dt(it,t),dt(at,n))}function ct(t){it.current===t&&(Z(at),Z(it)),ft.current===t&&(Z(ft),bo._currentValue=vt)}var ht,Mt;function Jt(t){if(ht===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);ht=e&&e[1]||"",Mt=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+ht+t+Mt}var Vt=!1;function Gt(t,e){if(!t||Vt)return"";Vt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var ut=function(){throw Error()};if(Object.defineProperty(ut.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ut,[])}catch(I){var X=I}Reflect.construct(t,[],ut)}else{try{ut.call()}catch(I){X=I}t.call(ut.prototype)}}else{try{throw Error()}catch(I){X=I}(ut=t())&&typeof ut.catch=="function"&&ut.catch(function(){})}}catch(I){if(I&&X&&typeof I.stack=="string")return[I.stack,X.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),r=o[0],f=o[1];if(r&&f){var C=r.split(`
`),G=f.split(`
`);for(i=a=0;a<C.length&&!C[a].includes("DetermineComponentFrameRoot");)a++;for(;i<G.length&&!G[i].includes("DetermineComponentFrameRoot");)i++;if(a===C.length||i===G.length)for(a=C.length-1,i=G.length-1;1<=a&&0<=i&&C[a]!==G[i];)i--;for(;1<=a&&0<=i;a--,i--)if(C[a]!==G[i]){if(a!==1||i!==1)do if(a--,i--,0>i||C[a]!==G[i]){var tt=`
`+C[a].replace(" at new "," at ");return t.displayName&&tt.includes("<anonymous>")&&(tt=tt.replace("<anonymous>",t.displayName)),tt}while(1<=a&&0<=i);break}}}finally{Vt=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?Jt(n):""}function Zt(t,e){switch(t.tag){case 26:case 27:case 5:return Jt(t.type);case 16:return Jt("Lazy");case 13:return t.child!==e&&e!==null?Jt("Suspense Fallback"):Jt("Suspense");case 19:return Jt("SuspenseList");case 0:case 15:return Gt(t.type,!1);case 11:return Gt(t.type.render,!1);case 1:return Gt(t.type,!0);case 31:return Jt("Activity");default:return""}}function qt(t){try{var e="",n=null;do e+=Zt(t,n),n=t,t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Ot=Object.prototype.hasOwnProperty,st=s.unstable_scheduleCallback,mt=s.unstable_cancelCallback,y=s.unstable_shouldYield,$=s.unstable_requestPaint,w=s.unstable_now,N=s.unstable_getCurrentPriorityLevel,V=s.unstable_ImmediatePriority,K=s.unstable_UserBlockingPriority,nt=s.unstable_NormalPriority,U=s.unstable_LowPriority,P=s.unstable_IdlePriority,Q=s.log,W=s.unstable_setDisableYieldValue,wt=null,At=null;function Ut(t){if(typeof Q=="function"&&W(t),At&&typeof At.setStrictMode=="function")try{At.setStrictMode(wt,t)}catch{}}var gt=Math.clz32?Math.clz32:Yt,Ct=Math.log,jt=Math.LN2;function Yt(t){return t>>>=0,t===0?32:31-(Ct(t)/jt|0)|0}var Tt=256,Qt=262144,ae=4194304;function le(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function he(t,e,n){var a=t.pendingLanes;if(a===0)return 0;var i=0,o=t.suspendedLanes,r=t.pingedLanes;t=t.warmLanes;var f=a&134217727;return f!==0?(a=f&~o,a!==0?i=le(a):(r&=f,r!==0?i=le(r):n||(n=f&~t,n!==0&&(i=le(n))))):(f=a&~o,f!==0?i=le(f):r!==0?i=le(r):n||(n=a&~t,n!==0&&(i=le(n)))),i===0?0:e!==0&&e!==i&&(e&o)===0&&(o=i&-i,n=e&-e,o>=n||o===32&&(n&4194048)!==0)?e:i}function ee(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function Ne(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ke(){var t=ae;return ae<<=1,(ae&62914560)===0&&(ae=4194304),t}function nn(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function vn(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Wl(t,e,n,a,i,o){var r=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var f=t.entanglements,C=t.expirationTimes,G=t.hiddenUpdates;for(n=r&~n;0<n;){var tt=31-gt(n),ut=1<<tt;f[tt]=0,C[tt]=-1;var X=G[tt];if(X!==null)for(G[tt]=null,tt=0;tt<X.length;tt++){var I=X[tt];I!==null&&(I.lane&=-536870913)}n&=~ut}a!==0&&Ci(t,a,0),o!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=o&~(r&~e))}function Ci(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-gt(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|n&261930}function Va(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var a=31-gt(n),i=1<<a;i&e|t[a]&e&&(t[a]|=e),n&=~i}}function Ec(t,e){var n=e&-e;return n=(n&42)!==0?1:Pl(n),(n&(t.suspendedLanes|e))!==0?0:n}function Pl(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function $l(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Uc(){var t=_.p;return t!==0?t:(t=window.event,t===void 0?32:pp(t.type))}function Tc(t,e){var n=_.p;try{return _.p=t,e()}finally{_.p=n}}var In=Math.random().toString(36).slice(2),Ce="__reactFiber$"+In,Ze="__reactProps$"+In,Ya="__reactContainer$"+In,_l="__reactEvents$"+In,n0="__reactListeners$"+In,a0="__reactHandles$"+In,zc="__reactResources$"+In,Bi="__reactMarker$"+In;function ts(t){delete t[Ce],delete t[Ze],delete t[_l],delete t[n0],delete t[a0]}function Fa(t){var e=t[Ce];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ya]||n[Ce]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Pf(t);t!==null;){if(n=t[Ce])return n;t=Pf(t)}return e}t=n,n=t.parentNode}return null}function Ga(t){if(t=t[Ce]||t[Ya]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function ji(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(l(33))}function Xa(t){var e=t[zc];return e||(e=t[zc]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Te(t){t[Bi]=!0}var Cc=new Set,Bc={};function va(t,e){Qa(t,e),Qa(t+"Capture",e)}function Qa(t,e){for(Bc[t]=e,t=0;t<e.length;t++)Cc.add(e[t])}var i0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),jc={},Dc={};function o0(t){return Ot.call(Dc,t)?!0:Ot.call(jc,t)?!1:i0.test(t)?Dc[t]=!0:(jc[t]=!0,!1)}function Uo(t,e,n){if(o0(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function To(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Tn(t,e,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+a)}}function an(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Lc(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function l0(t,e,n){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,o=a.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(r){n=""+r,o.call(this,r)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(r){n=""+r},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function es(t){if(!t._valueTracker){var e=Lc(t)?"checked":"value";t._valueTracker=l0(t,e,""+t[e])}}function Hc(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),a="";return t&&(a=Lc(t)?t.checked?"true":"false":t.value),t=a,t!==n?(e.setValue(t),!0):!1}function zo(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var s0=/[\n"\\]/g;function on(t){return t.replace(s0,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function ns(t,e,n,a,i,o,r,f){t.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?t.type=r:t.removeAttribute("type"),e!=null?r==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+an(e)):t.value!==""+an(e)&&(t.value=""+an(e)):r!=="submit"&&r!=="reset"||t.removeAttribute("value"),e!=null?as(t,r,an(e)):n!=null?as(t,r,an(n)):a!=null&&t.removeAttribute("value"),i==null&&o!=null&&(t.defaultChecked=!!o),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"?t.name=""+an(f):t.removeAttribute("name")}function Rc(t,e,n,a,i,o,r,f){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(t.type=o),e!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||e!=null)){es(t);return}n=n!=null?""+an(n):"",e=e!=null?""+an(e):n,f||e===t.value||(t.value=e),t.defaultValue=e}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=f?t.checked:!!a,t.defaultChecked=!!a,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(t.name=r),es(t)}function as(t,e,n){e==="number"&&zo(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Ka(t,e,n,a){if(t=t.options,e){e={};for(var i=0;i<n.length;i++)e["$"+n[i]]=!0;for(n=0;n<t.length;n++)i=e.hasOwnProperty("$"+t[n].value),t[n].selected!==i&&(t[n].selected=i),i&&a&&(t[n].defaultSelected=!0)}else{for(n=""+an(n),e=null,i=0;i<t.length;i++){if(t[i].value===n){t[i].selected=!0,a&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function Nc(t,e,n){if(e!=null&&(e=""+an(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+an(n):""}function qc(t,e,n,a){if(e==null){if(a!=null){if(n!=null)throw Error(l(92));if(zt(a)){if(1<a.length)throw Error(l(93));a=a[0]}n=a}n==null&&(n=""),e=n}n=an(e),t.defaultValue=n,a=t.textContent,a===n&&a!==""&&a!==null&&(t.value=a),es(t)}function Ja(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var r0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Oc(t,e,n){var a=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,n):typeof n!="number"||n===0||r0.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Zc(t,e,n){if(e!=null&&typeof e!="object")throw Error(l(62));if(t=t.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="");for(var i in e)a=e[i],e.hasOwnProperty(i)&&n[i]!==a&&Oc(t,i,a)}else for(var o in e)e.hasOwnProperty(o)&&Oc(t,o,e[o])}function is(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var c0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),u0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Co(t){return u0.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zn(){}var os=null;function ls(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Ia=null,Wa=null;function Vc(t){var e=Ga(t);if(e&&(t=e.stateNode)){var n=t[Ze]||null;t:switch(t=e.stateNode,e.type){case"input":if(ns(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+on(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var a=n[e];if(a!==t&&a.form===t.form){var i=a[Ze]||null;if(!i)throw Error(l(90));ns(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<n.length;e++)a=n[e],a.form===t.form&&Hc(a)}break t;case"textarea":Nc(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Ka(t,!!n.multiple,e,!1)}}}var ss=!1;function Yc(t,e,n){if(ss)return t(e,n);ss=!0;try{var a=t(e);return a}finally{if(ss=!1,(Ia!==null||Wa!==null)&&(bl(),Ia&&(e=Ia,t=Wa,Wa=Ia=null,Vc(e),t)))for(e=0;e<t.length;e++)Vc(t[e])}}function Di(t,e){var n=t.stateNode;if(n===null)return null;var a=n[Ze]||null;if(a===null)return null;n=a[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(l(231,e,typeof n));return n}var Cn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),rs=!1;if(Cn)try{var Li={};Object.defineProperty(Li,"passive",{get:function(){rs=!0}}),window.addEventListener("test",Li,Li),window.removeEventListener("test",Li,Li)}catch{rs=!1}var Wn=null,cs=null,Bo=null;function Fc(){if(Bo)return Bo;var t,e=cs,n=e.length,a,i="value"in Wn?Wn.value:Wn.textContent,o=i.length;for(t=0;t<n&&e[t]===i[t];t++);var r=n-t;for(a=1;a<=r&&e[n-a]===i[o-a];a++);return Bo=i.slice(t,1<a?1-a:void 0)}function jo(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Do(){return!0}function Gc(){return!1}function Ve(t){function e(n,a,i,o,r){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=o,this.target=r,this.currentTarget=null;for(var f in t)t.hasOwnProperty(f)&&(n=t[f],this[f]=n?n(o):o[f]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Do:Gc,this.isPropagationStopped=Gc,this}return p(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Do)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Do)},persist:function(){},isPersistent:Do}),e}var ya={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Lo=Ve(ya),Hi=p({},ya,{view:0,detail:0}),d0=Ve(Hi),us,ds,Ri,Ho=p({},Hi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ps,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ri&&(Ri&&t.type==="mousemove"?(us=t.screenX-Ri.screenX,ds=t.screenY-Ri.screenY):ds=us=0,Ri=t),us)},movementY:function(t){return"movementY"in t?t.movementY:ds}}),Xc=Ve(Ho),f0=p({},Ho,{dataTransfer:0}),p0=Ve(f0),h0=p({},Hi,{relatedTarget:0}),fs=Ve(h0),m0=p({},ya,{animationName:0,elapsedTime:0,pseudoElement:0}),g0=Ve(m0),b0=p({},ya,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),x0=Ve(b0),v0=p({},ya,{data:0}),Qc=Ve(v0),y0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},w0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},A0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function M0(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=A0[t])?!!e[t]:!1}function ps(){return M0}var S0=p({},Hi,{key:function(t){if(t.key){var e=y0[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=jo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?w0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ps,charCode:function(t){return t.type==="keypress"?jo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?jo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),k0=Ve(S0),E0=p({},Ho,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Kc=Ve(E0),U0=p({},Hi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ps}),T0=Ve(U0),z0=p({},ya,{propertyName:0,elapsedTime:0,pseudoElement:0}),C0=Ve(z0),B0=p({},Ho,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),j0=Ve(B0),D0=p({},ya,{newState:0,oldState:0}),L0=Ve(D0),H0=[9,13,27,32],hs=Cn&&"CompositionEvent"in window,Ni=null;Cn&&"documentMode"in document&&(Ni=document.documentMode);var R0=Cn&&"TextEvent"in window&&!Ni,Jc=Cn&&(!hs||Ni&&8<Ni&&11>=Ni),Ic=" ",Wc=!1;function Pc(t,e){switch(t){case"keyup":return H0.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $c(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Pa=!1;function N0(t,e){switch(t){case"compositionend":return $c(e);case"keypress":return e.which!==32?null:(Wc=!0,Ic);case"textInput":return t=e.data,t===Ic&&Wc?null:t;default:return null}}function q0(t,e){if(Pa)return t==="compositionend"||!hs&&Pc(t,e)?(t=Fc(),Bo=cs=Wn=null,Pa=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Jc&&e.locale!=="ko"?null:e.data;default:return null}}var O0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _c(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!O0[t.type]:e==="textarea"}function tu(t,e,n,a){Ia?Wa?Wa.push(a):Wa=[a]:Ia=a,e=Sl(e,"onChange"),0<e.length&&(n=new Lo("onChange","change",null,n,a),t.push({event:n,listeners:e}))}var qi=null,Oi=null;function Z0(t){Nf(t,0)}function Ro(t){var e=ji(t);if(Hc(e))return t}function eu(t,e){if(t==="change")return e}var nu=!1;if(Cn){var ms;if(Cn){var gs="oninput"in document;if(!gs){var au=document.createElement("div");au.setAttribute("oninput","return;"),gs=typeof au.oninput=="function"}ms=gs}else ms=!1;nu=ms&&(!document.documentMode||9<document.documentMode)}function iu(){qi&&(qi.detachEvent("onpropertychange",ou),Oi=qi=null)}function ou(t){if(t.propertyName==="value"&&Ro(Oi)){var e=[];tu(e,Oi,t,ls(t)),Yc(Z0,e)}}function V0(t,e,n){t==="focusin"?(iu(),qi=e,Oi=n,qi.attachEvent("onpropertychange",ou)):t==="focusout"&&iu()}function Y0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Ro(Oi)}function F0(t,e){if(t==="click")return Ro(e)}function G0(t,e){if(t==="input"||t==="change")return Ro(e)}function X0(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Je=typeof Object.is=="function"?Object.is:X0;function Zi(t,e){if(Je(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),a=Object.keys(e);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!Ot.call(e,i)||!Je(t[i],e[i]))return!1}return!0}function lu(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function su(t,e){var n=lu(t);t=0;for(var a;n;){if(n.nodeType===3){if(a=t+n.textContent.length,t<=e&&a>=e)return{node:n,offset:e-t};t=a}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=lu(n)}}function ru(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?ru(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function cu(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=zo(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=zo(t.document)}return e}function bs(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var Q0=Cn&&"documentMode"in document&&11>=document.documentMode,$a=null,xs=null,Vi=null,vs=!1;function uu(t,e,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;vs||$a==null||$a!==zo(a)||(a=$a,"selectionStart"in a&&bs(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Vi&&Zi(Vi,a)||(Vi=a,a=Sl(xs,"onSelect"),0<a.length&&(e=new Lo("onSelect","select",null,e,n),t.push({event:e,listeners:a}),e.target=$a)))}function wa(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var _a={animationend:wa("Animation","AnimationEnd"),animationiteration:wa("Animation","AnimationIteration"),animationstart:wa("Animation","AnimationStart"),transitionrun:wa("Transition","TransitionRun"),transitionstart:wa("Transition","TransitionStart"),transitioncancel:wa("Transition","TransitionCancel"),transitionend:wa("Transition","TransitionEnd")},ys={},du={};Cn&&(du=document.createElement("div").style,"AnimationEvent"in window||(delete _a.animationend.animation,delete _a.animationiteration.animation,delete _a.animationstart.animation),"TransitionEvent"in window||delete _a.transitionend.transition);function Aa(t){if(ys[t])return ys[t];if(!_a[t])return t;var e=_a[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in du)return ys[t]=e[n];return t}var fu=Aa("animationend"),pu=Aa("animationiteration"),hu=Aa("animationstart"),K0=Aa("transitionrun"),J0=Aa("transitionstart"),I0=Aa("transitioncancel"),mu=Aa("transitionend"),gu=new Map,ws="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ws.push("scrollEnd");function gn(t,e){gu.set(t,e),va(e,[t])}var No=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ln=[],ti=0,As=0;function qo(){for(var t=ti,e=As=ti=0;e<t;){var n=ln[e];ln[e++]=null;var a=ln[e];ln[e++]=null;var i=ln[e];ln[e++]=null;var o=ln[e];if(ln[e++]=null,a!==null&&i!==null){var r=a.pending;r===null?i.next=i:(i.next=r.next,r.next=i),a.pending=i}o!==0&&bu(n,i,o)}}function Oo(t,e,n,a){ln[ti++]=t,ln[ti++]=e,ln[ti++]=n,ln[ti++]=a,As|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function Ms(t,e,n,a){return Oo(t,e,n,a),Zo(t)}function Ma(t,e){return Oo(t,null,null,e),Zo(t)}function bu(t,e,n){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n);for(var i=!1,o=t.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(t=o.stateNode,t===null||t._visibility&1||(i=!0)),t=o,o=o.return;return t.tag===3?(o=t.stateNode,i&&e!==null&&(i=31-gt(n),t=o.hiddenUpdates,a=t[i],a===null?t[i]=[e]:a.push(e),e.lane=n|536870912),o):null}function Zo(t){if(50<co)throw co=0,jr=null,Error(l(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ei={};function W0(t,e,n,a){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ie(t,e,n,a){return new W0(t,e,n,a)}function Ss(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Bn(t,e){var n=t.alternate;return n===null?(n=Ie(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function xu(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Vo(t,e,n,a,i,o){var r=0;if(a=t,typeof t=="function")Ss(t)&&(r=1);else if(typeof t=="string")r=eh(t,n,at.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case yt:return t=Ie(31,n,e,i),t.elementType=yt,t.lanes=o,t;case A:return Sa(n.children,i,o,e);case b:r=8,i|=24;break;case M:return t=Ie(12,n,e,i|2),t.elementType=M,t.lanes=o,t;case et:return t=Ie(13,n,e,i),t.elementType=et,t.lanes=o,t;case F:return t=Ie(19,n,e,i),t.elementType=F,t.lanes=o,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case q:r=10;break t;case B:r=9;break t;case O:r=11;break t;case J:r=14;break t;case pt:r=16,a=null;break t}r=29,n=Error(l(130,t===null?"null":typeof t,"")),a=null}return e=Ie(r,n,e,i),e.elementType=t,e.type=a,e.lanes=o,e}function Sa(t,e,n,a){return t=Ie(7,t,a,e),t.lanes=n,t}function ks(t,e,n){return t=Ie(6,t,null,e),t.lanes=n,t}function vu(t){var e=Ie(18,null,null,0);return e.stateNode=t,e}function Es(t,e,n){return e=Ie(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var yu=new WeakMap;function sn(t,e){if(typeof t=="object"&&t!==null){var n=yu.get(t);return n!==void 0?n:(e={value:t,source:e,stack:qt(e)},yu.set(t,e),e)}return{value:t,source:e,stack:qt(e)}}var ni=[],ai=0,Yo=null,Yi=0,rn=[],cn=0,Pn=null,yn=1,wn="";function jn(t,e){ni[ai++]=Yi,ni[ai++]=Yo,Yo=t,Yi=e}function wu(t,e,n){rn[cn++]=yn,rn[cn++]=wn,rn[cn++]=Pn,Pn=t;var a=yn;t=wn;var i=32-gt(a)-1;a&=~(1<<i),n+=1;var o=32-gt(e)+i;if(30<o){var r=i-i%5;o=(a&(1<<r)-1).toString(32),a>>=r,i-=r,yn=1<<32-gt(e)+i|n<<i|a,wn=o+t}else yn=1<<o|n<<i|a,wn=t}function Us(t){t.return!==null&&(jn(t,1),wu(t,1,0))}function Ts(t){for(;t===Yo;)Yo=ni[--ai],ni[ai]=null,Yi=ni[--ai],ni[ai]=null;for(;t===Pn;)Pn=rn[--cn],rn[cn]=null,wn=rn[--cn],rn[cn]=null,yn=rn[--cn],rn[cn]=null}function Au(t,e){rn[cn++]=yn,rn[cn++]=wn,rn[cn++]=Pn,yn=e.id,wn=e.overflow,Pn=t}var Be=null,me=null,ne=!1,$n=null,un=!1,zs=Error(l(519));function _n(t){var e=Error(l(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fi(sn(e,t)),zs}function Mu(t){var e=t.stateNode,n=t.type,a=t.memoizedProps;switch(e[Ce]=t,e[Ze]=a,n){case"dialog":$t("cancel",e),$t("close",e);break;case"iframe":case"object":case"embed":$t("load",e);break;case"video":case"audio":for(n=0;n<fo.length;n++)$t(fo[n],e);break;case"source":$t("error",e);break;case"img":case"image":case"link":$t("error",e),$t("load",e);break;case"details":$t("toggle",e);break;case"input":$t("invalid",e),Rc(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":$t("invalid",e);break;case"textarea":$t("invalid",e),qc(e,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||a.suppressHydrationWarning===!0||Vf(e.textContent,n)?(a.popover!=null&&($t("beforetoggle",e),$t("toggle",e)),a.onScroll!=null&&$t("scroll",e),a.onScrollEnd!=null&&$t("scrollend",e),a.onClick!=null&&(e.onclick=zn),e=!0):e=!1,e||_n(t,!0)}function Su(t){for(Be=t.return;Be;)switch(Be.tag){case 5:case 31:case 13:un=!1;return;case 27:case 3:un=!0;return;default:Be=Be.return}}function ii(t){if(t!==Be)return!1;if(!ne)return Su(t),ne=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Kr(t.type,t.memoizedProps)),n=!n),n&&me&&_n(t),Su(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(l(317));me=Wf(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(l(317));me=Wf(t)}else e===27?(e=me,pa(t.type)?(t=$r,$r=null,me=t):me=e):me=Be?fn(t.stateNode.nextSibling):null;return!0}function ka(){me=Be=null,ne=!1}function Cs(){var t=$n;return t!==null&&(Xe===null?Xe=t:Xe.push.apply(Xe,t),$n=null),t}function Fi(t){$n===null?$n=[t]:$n.push(t)}var Bs=E(null),Ea=null,Dn=null;function ta(t,e,n){dt(Bs,e._currentValue),e._currentValue=n}function Ln(t){t._currentValue=Bs.current,Z(Bs)}function js(t,e,n){for(;t!==null;){var a=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===n)break;t=t.return}}function Ds(t,e,n,a){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var o=i.dependencies;if(o!==null){var r=i.child;o=o.firstContext;t:for(;o!==null;){var f=o;o=i;for(var C=0;C<e.length;C++)if(f.context===e[C]){o.lanes|=n,f=o.alternate,f!==null&&(f.lanes|=n),js(o.return,n,t),a||(r=null);break t}o=f.next}}else if(i.tag===18){if(r=i.return,r===null)throw Error(l(341));r.lanes|=n,o=r.alternate,o!==null&&(o.lanes|=n),js(r,n,t),r=null}else r=i.child;if(r!==null)r.return=i;else for(r=i;r!==null;){if(r===t){r=null;break}if(i=r.sibling,i!==null){i.return=r.return,r=i;break}r=r.return}i=r}}function oi(t,e,n,a){t=null;for(var i=e,o=!1;i!==null;){if(!o){if((i.flags&524288)!==0)o=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var r=i.alternate;if(r===null)throw Error(l(387));if(r=r.memoizedProps,r!==null){var f=i.type;Je(i.pendingProps.value,r.value)||(t!==null?t.push(f):t=[f])}}else if(i===ft.current){if(r=i.alternate,r===null)throw Error(l(387));r.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(bo):t=[bo])}i=i.return}t!==null&&Ds(e,t,n,a),e.flags|=262144}function Fo(t){for(t=t.firstContext;t!==null;){if(!Je(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function Ua(t){Ea=t,Dn=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function je(t){return ku(Ea,t)}function Go(t,e){return Ea===null&&Ua(t),ku(t,e)}function ku(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Dn===null){if(t===null)throw Error(l(308));Dn=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Dn=Dn.next=e;return n}var P0=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,a){t.push(a)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},$0=s.unstable_scheduleCallback,_0=s.unstable_NormalPriority,Ae={$$typeof:q,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ls(){return{controller:new P0,data:new Map,refCount:0}}function Gi(t){t.refCount--,t.refCount===0&&$0(_0,function(){t.controller.abort()})}var Xi=null,Hs=0,li=0,si=null;function t1(t,e){if(Xi===null){var n=Xi=[];Hs=0,li=qr(),si={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Hs++,e.then(Eu,Eu),e}function Eu(){if(--Hs===0&&Xi!==null){si!==null&&(si.status="fulfilled");var t=Xi;Xi=null,li=0,si=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function e1(t,e){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return t.then(function(){a.status="fulfilled",a.value=e;for(var i=0;i<n.length;i++)(0,n[i])(e)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Uu=L.S;L.S=function(t,e){df=w(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&t1(t,e),Uu!==null&&Uu(t,e)};var Ta=E(null);function Rs(){var t=Ta.current;return t!==null?t:pe.pooledCache}function Xo(t,e){e===null?dt(Ta,Ta.current):dt(Ta,e.pool)}function Tu(){var t=Rs();return t===null?null:{parent:Ae._currentValue,pool:t}}var ri=Error(l(460)),Ns=Error(l(474)),Qo=Error(l(542)),Ko={then:function(){}};function zu(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Cu(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(zn,zn),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,ju(t),t;default:if(typeof e.status=="string")e.then(zn,zn);else{if(t=pe,t!==null&&100<t.shellSuspendCounter)throw Error(l(482));t=e,t.status="pending",t.then(function(a){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=a}},function(a){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,ju(t),t}throw Ca=e,ri}}function za(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(Ca=n,ri):n}}var Ca=null;function Bu(){if(Ca===null)throw Error(l(459));var t=Ca;return Ca=null,t}function ju(t){if(t===ri||t===Qo)throw Error(l(483))}var ci=null,Qi=0;function Jo(t){var e=Qi;return Qi+=1,ci===null&&(ci=[]),Cu(ci,t,e)}function Ki(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Io(t,e){throw e.$$typeof===z?Error(l(525)):(t=Object.prototype.toString.call(e),Error(l(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Du(t){function e(R,D){if(t){var Y=R.deletions;Y===null?(R.deletions=[D],R.flags|=16):Y.push(D)}}function n(R,D){if(!t)return null;for(;D!==null;)e(R,D),D=D.sibling;return null}function a(R){for(var D=new Map;R!==null;)R.key!==null?D.set(R.key,R):D.set(R.index,R),R=R.sibling;return D}function i(R,D){return R=Bn(R,D),R.index=0,R.sibling=null,R}function o(R,D,Y){return R.index=Y,t?(Y=R.alternate,Y!==null?(Y=Y.index,Y<D?(R.flags|=67108866,D):Y):(R.flags|=67108866,D)):(R.flags|=1048576,D)}function r(R){return t&&R.alternate===null&&(R.flags|=67108866),R}function f(R,D,Y,ot){return D===null||D.tag!==6?(D=ks(Y,R.mode,ot),D.return=R,D):(D=i(D,Y),D.return=R,D)}function C(R,D,Y,ot){var Ft=Y.type;return Ft===A?tt(R,D,Y.props.children,ot,Y.key):D!==null&&(D.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===pt&&za(Ft)===D.type)?(D=i(D,Y.props),Ki(D,Y),D.return=R,D):(D=Vo(Y.type,Y.key,Y.props,null,R.mode,ot),Ki(D,Y),D.return=R,D)}function G(R,D,Y,ot){return D===null||D.tag!==4||D.stateNode.containerInfo!==Y.containerInfo||D.stateNode.implementation!==Y.implementation?(D=Es(Y,R.mode,ot),D.return=R,D):(D=i(D,Y.children||[]),D.return=R,D)}function tt(R,D,Y,ot,Ft){return D===null||D.tag!==7?(D=Sa(Y,R.mode,ot,Ft),D.return=R,D):(D=i(D,Y),D.return=R,D)}function ut(R,D,Y){if(typeof D=="string"&&D!==""||typeof D=="number"||typeof D=="bigint")return D=ks(""+D,R.mode,Y),D.return=R,D;if(typeof D=="object"&&D!==null){switch(D.$$typeof){case j:return Y=Vo(D.type,D.key,D.props,null,R.mode,Y),Ki(Y,D),Y.return=R,Y;case k:return D=Es(D,R.mode,Y),D.return=R,D;case pt:return D=za(D),ut(R,D,Y)}if(zt(D)||bt(D))return D=Sa(D,R.mode,Y,null),D.return=R,D;if(typeof D.then=="function")return ut(R,Jo(D),Y);if(D.$$typeof===q)return ut(R,Go(R,D),Y);Io(R,D)}return null}function X(R,D,Y,ot){var Ft=D!==null?D.key:null;if(typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint")return Ft!==null?null:f(R,D,""+Y,ot);if(typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case j:return Y.key===Ft?C(R,D,Y,ot):null;case k:return Y.key===Ft?G(R,D,Y,ot):null;case pt:return Y=za(Y),X(R,D,Y,ot)}if(zt(Y)||bt(Y))return Ft!==null?null:tt(R,D,Y,ot,null);if(typeof Y.then=="function")return X(R,D,Jo(Y),ot);if(Y.$$typeof===q)return X(R,D,Go(R,Y),ot);Io(R,Y)}return null}function I(R,D,Y,ot,Ft){if(typeof ot=="string"&&ot!==""||typeof ot=="number"||typeof ot=="bigint")return R=R.get(Y)||null,f(D,R,""+ot,Ft);if(typeof ot=="object"&&ot!==null){switch(ot.$$typeof){case j:return R=R.get(ot.key===null?Y:ot.key)||null,C(D,R,ot,Ft);case k:return R=R.get(ot.key===null?Y:ot.key)||null,G(D,R,ot,Ft);case pt:return ot=za(ot),I(R,D,Y,ot,Ft)}if(zt(ot)||bt(ot))return R=R.get(Y)||null,tt(D,R,ot,Ft,null);if(typeof ot.then=="function")return I(R,D,Y,Jo(ot),Ft);if(ot.$$typeof===q)return I(R,D,Y,Go(D,ot),Ft);Io(D,ot)}return null}function Ht(R,D,Y,ot){for(var Ft=null,ie=null,Nt=D,Wt=D=0,te=null;Nt!==null&&Wt<Y.length;Wt++){Nt.index>Wt?(te=Nt,Nt=null):te=Nt.sibling;var oe=X(R,Nt,Y[Wt],ot);if(oe===null){Nt===null&&(Nt=te);break}t&&Nt&&oe.alternate===null&&e(R,Nt),D=o(oe,D,Wt),ie===null?Ft=oe:ie.sibling=oe,ie=oe,Nt=te}if(Wt===Y.length)return n(R,Nt),ne&&jn(R,Wt),Ft;if(Nt===null){for(;Wt<Y.length;Wt++)Nt=ut(R,Y[Wt],ot),Nt!==null&&(D=o(Nt,D,Wt),ie===null?Ft=Nt:ie.sibling=Nt,ie=Nt);return ne&&jn(R,Wt),Ft}for(Nt=a(Nt);Wt<Y.length;Wt++)te=I(Nt,R,Wt,Y[Wt],ot),te!==null&&(t&&te.alternate!==null&&Nt.delete(te.key===null?Wt:te.key),D=o(te,D,Wt),ie===null?Ft=te:ie.sibling=te,ie=te);return t&&Nt.forEach(function(xa){return e(R,xa)}),ne&&jn(R,Wt),Ft}function Xt(R,D,Y,ot){if(Y==null)throw Error(l(151));for(var Ft=null,ie=null,Nt=D,Wt=D=0,te=null,oe=Y.next();Nt!==null&&!oe.done;Wt++,oe=Y.next()){Nt.index>Wt?(te=Nt,Nt=null):te=Nt.sibling;var xa=X(R,Nt,oe.value,ot);if(xa===null){Nt===null&&(Nt=te);break}t&&Nt&&xa.alternate===null&&e(R,Nt),D=o(xa,D,Wt),ie===null?Ft=xa:ie.sibling=xa,ie=xa,Nt=te}if(oe.done)return n(R,Nt),ne&&jn(R,Wt),Ft;if(Nt===null){for(;!oe.done;Wt++,oe=Y.next())oe=ut(R,oe.value,ot),oe!==null&&(D=o(oe,D,Wt),ie===null?Ft=oe:ie.sibling=oe,ie=oe);return ne&&jn(R,Wt),Ft}for(Nt=a(Nt);!oe.done;Wt++,oe=Y.next())oe=I(Nt,R,Wt,oe.value,ot),oe!==null&&(t&&oe.alternate!==null&&Nt.delete(oe.key===null?Wt:oe.key),D=o(oe,D,Wt),ie===null?Ft=oe:ie.sibling=oe,ie=oe);return t&&Nt.forEach(function(fh){return e(R,fh)}),ne&&jn(R,Wt),Ft}function fe(R,D,Y,ot){if(typeof Y=="object"&&Y!==null&&Y.type===A&&Y.key===null&&(Y=Y.props.children),typeof Y=="object"&&Y!==null){switch(Y.$$typeof){case j:t:{for(var Ft=Y.key;D!==null;){if(D.key===Ft){if(Ft=Y.type,Ft===A){if(D.tag===7){n(R,D.sibling),ot=i(D,Y.props.children),ot.return=R,R=ot;break t}}else if(D.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===pt&&za(Ft)===D.type){n(R,D.sibling),ot=i(D,Y.props),Ki(ot,Y),ot.return=R,R=ot;break t}n(R,D);break}else e(R,D);D=D.sibling}Y.type===A?(ot=Sa(Y.props.children,R.mode,ot,Y.key),ot.return=R,R=ot):(ot=Vo(Y.type,Y.key,Y.props,null,R.mode,ot),Ki(ot,Y),ot.return=R,R=ot)}return r(R);case k:t:{for(Ft=Y.key;D!==null;){if(D.key===Ft)if(D.tag===4&&D.stateNode.containerInfo===Y.containerInfo&&D.stateNode.implementation===Y.implementation){n(R,D.sibling),ot=i(D,Y.children||[]),ot.return=R,R=ot;break t}else{n(R,D);break}else e(R,D);D=D.sibling}ot=Es(Y,R.mode,ot),ot.return=R,R=ot}return r(R);case pt:return Y=za(Y),fe(R,D,Y,ot)}if(zt(Y))return Ht(R,D,Y,ot);if(bt(Y)){if(Ft=bt(Y),typeof Ft!="function")throw Error(l(150));return Y=Ft.call(Y),Xt(R,D,Y,ot)}if(typeof Y.then=="function")return fe(R,D,Jo(Y),ot);if(Y.$$typeof===q)return fe(R,D,Go(R,Y),ot);Io(R,Y)}return typeof Y=="string"&&Y!==""||typeof Y=="number"||typeof Y=="bigint"?(Y=""+Y,D!==null&&D.tag===6?(n(R,D.sibling),ot=i(D,Y),ot.return=R,R=ot):(n(R,D),ot=ks(Y,R.mode,ot),ot.return=R,R=ot),r(R)):n(R,D)}return function(R,D,Y,ot){try{Qi=0;var Ft=fe(R,D,Y,ot);return ci=null,Ft}catch(Nt){if(Nt===ri||Nt===Qo)throw Nt;var ie=Ie(29,Nt,null,R.mode);return ie.lanes=ot,ie.return=R,ie}finally{}}}var Ba=Du(!0),Lu=Du(!1),ea=!1;function qs(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Os(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function na(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function aa(t,e,n){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(se&2)!==0){var i=a.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),a.pending=e,e=Zo(t),bu(t,null,n),e}return Oo(t,a,e,n),Zo(t)}function Ji(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,Va(t,n)}}function Zs(t,e){var n=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var r={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?i=o=r:o=o.next=r,n=n.next}while(n!==null);o===null?i=o=e:o=o.next=e}else i=o=e;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Vs=!1;function Ii(){if(Vs){var t=si;if(t!==null)throw t}}function Wi(t,e,n,a){Vs=!1;var i=t.updateQueue;ea=!1;var o=i.firstBaseUpdate,r=i.lastBaseUpdate,f=i.shared.pending;if(f!==null){i.shared.pending=null;var C=f,G=C.next;C.next=null,r===null?o=G:r.next=G,r=C;var tt=t.alternate;tt!==null&&(tt=tt.updateQueue,f=tt.lastBaseUpdate,f!==r&&(f===null?tt.firstBaseUpdate=G:f.next=G,tt.lastBaseUpdate=C))}if(o!==null){var ut=i.baseState;r=0,tt=G=C=null,f=o;do{var X=f.lane&-536870913,I=X!==f.lane;if(I?(_t&X)===X:(a&X)===X){X!==0&&X===li&&(Vs=!0),tt!==null&&(tt=tt.next={lane:0,tag:f.tag,payload:f.payload,callback:null,next:null});t:{var Ht=t,Xt=f;X=e;var fe=n;switch(Xt.tag){case 1:if(Ht=Xt.payload,typeof Ht=="function"){ut=Ht.call(fe,ut,X);break t}ut=Ht;break t;case 3:Ht.flags=Ht.flags&-65537|128;case 0:if(Ht=Xt.payload,X=typeof Ht=="function"?Ht.call(fe,ut,X):Ht,X==null)break t;ut=p({},ut,X);break t;case 2:ea=!0}}X=f.callback,X!==null&&(t.flags|=64,I&&(t.flags|=8192),I=i.callbacks,I===null?i.callbacks=[X]:I.push(X))}else I={lane:X,tag:f.tag,payload:f.payload,callback:f.callback,next:null},tt===null?(G=tt=I,C=ut):tt=tt.next=I,r|=X;if(f=f.next,f===null){if(f=i.shared.pending,f===null)break;I=f,f=I.next,I.next=null,i.lastBaseUpdate=I,i.shared.pending=null}}while(!0);tt===null&&(C=ut),i.baseState=C,i.firstBaseUpdate=G,i.lastBaseUpdate=tt,o===null&&(i.shared.lanes=0),ra|=r,t.lanes=r,t.memoizedState=ut}}function Hu(t,e){if(typeof t!="function")throw Error(l(191,t));t.call(e)}function Ru(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)Hu(n[t],e)}var ui=E(null),Wo=E(0);function Nu(t,e){t=Fn,dt(Wo,t),dt(ui,e),Fn=t|e.baseLanes}function Ys(){dt(Wo,Fn),dt(ui,ui.current)}function Fs(){Fn=Wo.current,Z(ui),Z(Wo)}var We=E(null),dn=null;function ia(t){var e=t.alternate;dt(ye,ye.current&1),dt(We,t),dn===null&&(e===null||ui.current!==null||e.memoizedState!==null)&&(dn=t)}function Gs(t){dt(ye,ye.current),dt(We,t),dn===null&&(dn=t)}function qu(t){t.tag===22?(dt(ye,ye.current),dt(We,t),dn===null&&(dn=t)):oa()}function oa(){dt(ye,ye.current),dt(We,We.current)}function Pe(t){Z(We),dn===t&&(dn=null),Z(ye)}var ye=E(0);function Po(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||Wr(n)||Pr(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Hn=0,It=null,ue=null,Me=null,$o=!1,di=!1,ja=!1,_o=0,Pi=0,fi=null,n1=0;function xe(){throw Error(l(321))}function Xs(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Je(t[n],e[n]))return!1;return!0}function Qs(t,e,n,a,i,o){return Hn=o,It=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,L.H=t===null||t.memoizedState===null?wd:sr,ja=!1,o=n(a,i),ja=!1,di&&(o=Zu(e,n,a,i)),Ou(t),o}function Ou(t){L.H=to;var e=ue!==null&&ue.next!==null;if(Hn=0,Me=ue=It=null,$o=!1,Pi=0,fi=null,e)throw Error(l(300));t===null||Se||(t=t.dependencies,t!==null&&Fo(t)&&(Se=!0))}function Zu(t,e,n,a){It=t;var i=0;do{if(di&&(fi=null),Pi=0,di=!1,25<=i)throw Error(l(301));if(i+=1,Me=ue=null,t.updateQueue!=null){var o=t.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}L.H=Ad,o=e(n,a)}while(di);return o}function a1(){var t=L.H,e=t.useState()[0];return e=typeof e.then=="function"?$i(e):e,t=t.useState()[0],(ue!==null?ue.memoizedState:null)!==t&&(It.flags|=1024),e}function Ks(){var t=_o!==0;return _o=0,t}function Js(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function Is(t){if($o){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}$o=!1}Hn=0,Me=ue=It=null,di=!1,Pi=_o=0,fi=null}function qe(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Me===null?It.memoizedState=Me=t:Me=Me.next=t,Me}function we(){if(ue===null){var t=It.alternate;t=t!==null?t.memoizedState:null}else t=ue.next;var e=Me===null?It.memoizedState:Me.next;if(e!==null)Me=e,ue=t;else{if(t===null)throw It.alternate===null?Error(l(467)):Error(l(310));ue=t,t={memoizedState:ue.memoizedState,baseState:ue.baseState,baseQueue:ue.baseQueue,queue:ue.queue,next:null},Me===null?It.memoizedState=Me=t:Me=Me.next=t}return Me}function tl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function $i(t){var e=Pi;return Pi+=1,fi===null&&(fi=[]),t=Cu(fi,t,e),e=It,(Me===null?e.memoizedState:Me.next)===null&&(e=e.alternate,L.H=e===null||e.memoizedState===null?wd:sr),t}function el(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return $i(t);if(t.$$typeof===q)return je(t)}throw Error(l(438,String(t)))}function Ws(t){var e=null,n=It.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var a=It.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=tl(),It.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),a=0;a<t;a++)n[a]=St;return e.index++,n}function Rn(t,e){return typeof e=="function"?e(t):e}function nl(t){var e=we();return Ps(e,ue,t)}function Ps(t,e,n){var a=t.queue;if(a===null)throw Error(l(311));a.lastRenderedReducer=n;var i=t.baseQueue,o=a.pending;if(o!==null){if(i!==null){var r=i.next;i.next=o.next,o.next=r}e.baseQueue=i=o,a.pending=null}if(o=t.baseState,i===null)t.memoizedState=o;else{e=i.next;var f=r=null,C=null,G=e,tt=!1;do{var ut=G.lane&-536870913;if(ut!==G.lane?(_t&ut)===ut:(Hn&ut)===ut){var X=G.revertLane;if(X===0)C!==null&&(C=C.next={lane:0,revertLane:0,gesture:null,action:G.action,hasEagerState:G.hasEagerState,eagerState:G.eagerState,next:null}),ut===li&&(tt=!0);else if((Hn&X)===X){G=G.next,X===li&&(tt=!0);continue}else ut={lane:0,revertLane:G.revertLane,gesture:null,action:G.action,hasEagerState:G.hasEagerState,eagerState:G.eagerState,next:null},C===null?(f=C=ut,r=o):C=C.next=ut,It.lanes|=X,ra|=X;ut=G.action,ja&&n(o,ut),o=G.hasEagerState?G.eagerState:n(o,ut)}else X={lane:ut,revertLane:G.revertLane,gesture:G.gesture,action:G.action,hasEagerState:G.hasEagerState,eagerState:G.eagerState,next:null},C===null?(f=C=X,r=o):C=C.next=X,It.lanes|=ut,ra|=ut;G=G.next}while(G!==null&&G!==e);if(C===null?r=o:C.next=f,!Je(o,t.memoizedState)&&(Se=!0,tt&&(n=si,n!==null)))throw n;t.memoizedState=o,t.baseState=r,t.baseQueue=C,a.lastRenderedState=o}return i===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function $s(t){var e=we(),n=e.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=t;var a=n.dispatch,i=n.pending,o=e.memoizedState;if(i!==null){n.pending=null;var r=i=i.next;do o=t(o,r.action),r=r.next;while(r!==i);Je(o,e.memoizedState)||(Se=!0),e.memoizedState=o,e.baseQueue===null&&(e.baseState=o),n.lastRenderedState=o}return[o,a]}function Vu(t,e,n){var a=It,i=we(),o=ne;if(o){if(n===void 0)throw Error(l(407));n=n()}else n=e();var r=!Je((ue||i).memoizedState,n);if(r&&(i.memoizedState=n,Se=!0),i=i.queue,er(Gu.bind(null,a,i,t),[t]),i.getSnapshot!==e||r||Me!==null&&Me.memoizedState.tag&1){if(a.flags|=2048,pi(9,{destroy:void 0},Fu.bind(null,a,i,n,e),null),pe===null)throw Error(l(349));o||(Hn&127)!==0||Yu(a,e,n)}return n}function Yu(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=It.updateQueue,e===null?(e=tl(),It.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Fu(t,e,n,a){e.value=n,e.getSnapshot=a,Xu(e)&&Qu(t)}function Gu(t,e,n){return n(function(){Xu(e)&&Qu(t)})}function Xu(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Je(t,n)}catch{return!0}}function Qu(t){var e=Ma(t,2);e!==null&&Qe(e,t,2)}function _s(t){var e=qe();if(typeof t=="function"){var n=t;if(t=n(),ja){Ut(!0);try{n()}finally{Ut(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rn,lastRenderedState:t},e}function Ku(t,e,n,a){return t.baseState=n,Ps(t,ue,typeof a=="function"?a:Rn)}function i1(t,e,n,a,i){if(ol(t))throw Error(l(485));if(t=e.action,t!==null){var o={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){o.listeners.push(r)}};L.T!==null?n(!0):o.isTransition=!1,a(o),n=e.pending,n===null?(o.next=e.pending=o,Ju(e,o)):(o.next=n.next,e.pending=n.next=o)}}function Ju(t,e){var n=e.action,a=e.payload,i=t.state;if(e.isTransition){var o=L.T,r={};L.T=r;try{var f=n(i,a),C=L.S;C!==null&&C(r,f),Iu(t,e,f)}catch(G){tr(t,e,G)}finally{o!==null&&r.types!==null&&(o.types=r.types),L.T=o}}else try{o=n(i,a),Iu(t,e,o)}catch(G){tr(t,e,G)}}function Iu(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){Wu(t,e,a)},function(a){return tr(t,e,a)}):Wu(t,e,n)}function Wu(t,e,n){e.status="fulfilled",e.value=n,Pu(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Ju(t,n)))}function tr(t,e,n){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=n,Pu(e),e=e.next;while(e!==a)}t.action=null}function Pu(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function $u(t,e){return e}function _u(t,e){if(ne){var n=pe.formState;if(n!==null){t:{var a=It;if(ne){if(me){e:{for(var i=me,o=un;i.nodeType!==8;){if(!o){i=null;break e}if(i=fn(i.nextSibling),i===null){i=null;break e}}o=i.data,i=o==="F!"||o==="F"?i:null}if(i){me=fn(i.nextSibling),a=i.data==="F!";break t}}_n(a)}a=!1}a&&(e=n[0])}}return n=qe(),n.memoizedState=n.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$u,lastRenderedState:e},n.queue=a,n=xd.bind(null,It,a),a.dispatch=n,a=_s(!1),o=lr.bind(null,It,!1,a.queue),a=qe(),i={state:e,dispatch:null,action:t,pending:null},a.queue=i,n=i1.bind(null,It,i,o,n),i.dispatch=n,a.memoizedState=t,[e,n,!1]}function td(t){var e=we();return ed(e,ue,t)}function ed(t,e,n){if(e=Ps(t,e,$u)[0],t=nl(Rn)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=$i(e)}catch(r){throw r===ri?Qo:r}else a=e;e=we();var i=e.queue,o=i.dispatch;return n!==e.memoizedState&&(It.flags|=2048,pi(9,{destroy:void 0},o1.bind(null,i,n),null)),[a,o,t]}function o1(t,e){t.action=e}function nd(t){var e=we(),n=ue;if(n!==null)return ed(e,n,t);we(),e=e.memoizedState,n=we();var a=n.queue.dispatch;return n.memoizedState=t,[e,a,!1]}function pi(t,e,n,a){return t={tag:t,create:n,deps:a,inst:e,next:null},e=It.updateQueue,e===null&&(e=tl(),It.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(a=n.next,n.next=t,t.next=a,e.lastEffect=t),t}function ad(){return we().memoizedState}function al(t,e,n,a){var i=qe();It.flags|=t,i.memoizedState=pi(1|e,{destroy:void 0},n,a===void 0?null:a)}function il(t,e,n,a){var i=we();a=a===void 0?null:a;var o=i.memoizedState.inst;ue!==null&&a!==null&&Xs(a,ue.memoizedState.deps)?i.memoizedState=pi(e,o,n,a):(It.flags|=t,i.memoizedState=pi(1|e,o,n,a))}function id(t,e){al(8390656,8,t,e)}function er(t,e){il(2048,8,t,e)}function l1(t){It.flags|=4;var e=It.updateQueue;if(e===null)e=tl(),It.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function od(t){var e=we().memoizedState;return l1({ref:e,nextImpl:t}),function(){if((se&2)!==0)throw Error(l(440));return e.impl.apply(void 0,arguments)}}function ld(t,e){return il(4,2,t,e)}function sd(t,e){return il(4,4,t,e)}function rd(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function cd(t,e,n){n=n!=null?n.concat([t]):null,il(4,4,rd.bind(null,e,t),n)}function nr(){}function ud(t,e){var n=we();e=e===void 0?null:e;var a=n.memoizedState;return e!==null&&Xs(e,a[1])?a[0]:(n.memoizedState=[t,e],t)}function dd(t,e){var n=we();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&Xs(e,a[1]))return a[0];if(a=t(),ja){Ut(!0);try{t()}finally{Ut(!1)}}return n.memoizedState=[a,e],a}function ar(t,e,n){return n===void 0||(Hn&1073741824)!==0&&(_t&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=pf(),It.lanes|=t,ra|=t,n)}function fd(t,e,n,a){return Je(n,e)?n:ui.current!==null?(t=ar(t,n,a),Je(t,e)||(Se=!0),t):(Hn&42)===0||(Hn&1073741824)!==0&&(_t&261930)===0?(Se=!0,t.memoizedState=n):(t=pf(),It.lanes|=t,ra|=t,e)}function pd(t,e,n,a,i){var o=_.p;_.p=o!==0&&8>o?o:8;var r=L.T,f={};L.T=f,lr(t,!1,e,n);try{var C=i(),G=L.S;if(G!==null&&G(f,C),C!==null&&typeof C=="object"&&typeof C.then=="function"){var tt=e1(C,a);_i(t,e,tt,tn(t))}else _i(t,e,a,tn(t))}catch(ut){_i(t,e,{then:function(){},status:"rejected",reason:ut},tn())}finally{_.p=o,r!==null&&f.types!==null&&(r.types=f.types),L.T=r}}function s1(){}function ir(t,e,n,a){if(t.tag!==5)throw Error(l(476));var i=hd(t).queue;pd(t,i,e,vt,n===null?s1:function(){return md(t),n(a)})}function hd(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:vt,baseState:vt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rn,lastRenderedState:vt},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Rn,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function md(t){var e=hd(t);e.next===null&&(e=t.alternate.memoizedState),_i(t,e.next.queue,{},tn())}function or(){return je(bo)}function gd(){return we().memoizedState}function bd(){return we().memoizedState}function r1(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=tn();t=na(n);var a=aa(e,t,n);a!==null&&(Qe(a,e,n),Ji(a,e,n)),e={cache:Ls()},t.payload=e;return}e=e.return}}function c1(t,e,n){var a=tn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},ol(t)?vd(e,n):(n=Ms(t,e,n,a),n!==null&&(Qe(n,t,a),yd(n,e,a)))}function xd(t,e,n){var a=tn();_i(t,e,n,a)}function _i(t,e,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(ol(t))vd(e,i);else{var o=t.alternate;if(t.lanes===0&&(o===null||o.lanes===0)&&(o=e.lastRenderedReducer,o!==null))try{var r=e.lastRenderedState,f=o(r,n);if(i.hasEagerState=!0,i.eagerState=f,Je(f,r))return Oo(t,e,i,0),pe===null&&qo(),!1}catch{}finally{}if(n=Ms(t,e,i,a),n!==null)return Qe(n,t,a),yd(n,e,a),!0}return!1}function lr(t,e,n,a){if(a={lane:2,revertLane:qr(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},ol(t)){if(e)throw Error(l(479))}else e=Ms(t,n,a,2),e!==null&&Qe(e,t,2)}function ol(t){var e=t.alternate;return t===It||e!==null&&e===It}function vd(t,e){di=$o=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function yd(t,e,n){if((n&4194048)!==0){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,Va(t,n)}}var to={readContext:je,use:el,useCallback:xe,useContext:xe,useEffect:xe,useImperativeHandle:xe,useLayoutEffect:xe,useInsertionEffect:xe,useMemo:xe,useReducer:xe,useRef:xe,useState:xe,useDebugValue:xe,useDeferredValue:xe,useTransition:xe,useSyncExternalStore:xe,useId:xe,useHostTransitionStatus:xe,useFormState:xe,useActionState:xe,useOptimistic:xe,useMemoCache:xe,useCacheRefresh:xe};to.useEffectEvent=xe;var wd={readContext:je,use:el,useCallback:function(t,e){return qe().memoizedState=[t,e===void 0?null:e],t},useContext:je,useEffect:id,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,al(4194308,4,rd.bind(null,e,t),n)},useLayoutEffect:function(t,e){return al(4194308,4,t,e)},useInsertionEffect:function(t,e){al(4,2,t,e)},useMemo:function(t,e){var n=qe();e=e===void 0?null:e;var a=t();if(ja){Ut(!0);try{t()}finally{Ut(!1)}}return n.memoizedState=[a,e],a},useReducer:function(t,e,n){var a=qe();if(n!==void 0){var i=n(e);if(ja){Ut(!0);try{n(e)}finally{Ut(!1)}}}else i=e;return a.memoizedState=a.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},a.queue=t,t=t.dispatch=c1.bind(null,It,t),[a.memoizedState,t]},useRef:function(t){var e=qe();return t={current:t},e.memoizedState=t},useState:function(t){t=_s(t);var e=t.queue,n=xd.bind(null,It,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:nr,useDeferredValue:function(t,e){var n=qe();return ar(n,t,e)},useTransition:function(){var t=_s(!1);return t=pd.bind(null,It,t.queue,!0,!1),qe().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var a=It,i=qe();if(ne){if(n===void 0)throw Error(l(407));n=n()}else{if(n=e(),pe===null)throw Error(l(349));(_t&127)!==0||Yu(a,e,n)}i.memoizedState=n;var o={value:n,getSnapshot:e};return i.queue=o,id(Gu.bind(null,a,o,t),[t]),a.flags|=2048,pi(9,{destroy:void 0},Fu.bind(null,a,o,n,e),null),n},useId:function(){var t=qe(),e=pe.identifierPrefix;if(ne){var n=wn,a=yn;n=(a&~(1<<32-gt(a)-1)).toString(32)+n,e="_"+e+"R_"+n,n=_o++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=n1++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:or,useFormState:_u,useActionState:_u,useOptimistic:function(t){var e=qe();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=lr.bind(null,It,!0,n),n.dispatch=e,[t,e]},useMemoCache:Ws,useCacheRefresh:function(){return qe().memoizedState=r1.bind(null,It)},useEffectEvent:function(t){var e=qe(),n={impl:t};return e.memoizedState=n,function(){if((se&2)!==0)throw Error(l(440));return n.impl.apply(void 0,arguments)}}},sr={readContext:je,use:el,useCallback:ud,useContext:je,useEffect:er,useImperativeHandle:cd,useInsertionEffect:ld,useLayoutEffect:sd,useMemo:dd,useReducer:nl,useRef:ad,useState:function(){return nl(Rn)},useDebugValue:nr,useDeferredValue:function(t,e){var n=we();return fd(n,ue.memoizedState,t,e)},useTransition:function(){var t=nl(Rn)[0],e=we().memoizedState;return[typeof t=="boolean"?t:$i(t),e]},useSyncExternalStore:Vu,useId:gd,useHostTransitionStatus:or,useFormState:td,useActionState:td,useOptimistic:function(t,e){var n=we();return Ku(n,ue,t,e)},useMemoCache:Ws,useCacheRefresh:bd};sr.useEffectEvent=od;var Ad={readContext:je,use:el,useCallback:ud,useContext:je,useEffect:er,useImperativeHandle:cd,useInsertionEffect:ld,useLayoutEffect:sd,useMemo:dd,useReducer:$s,useRef:ad,useState:function(){return $s(Rn)},useDebugValue:nr,useDeferredValue:function(t,e){var n=we();return ue===null?ar(n,t,e):fd(n,ue.memoizedState,t,e)},useTransition:function(){var t=$s(Rn)[0],e=we().memoizedState;return[typeof t=="boolean"?t:$i(t),e]},useSyncExternalStore:Vu,useId:gd,useHostTransitionStatus:or,useFormState:nd,useActionState:nd,useOptimistic:function(t,e){var n=we();return ue!==null?Ku(n,ue,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:Ws,useCacheRefresh:bd};Ad.useEffectEvent=od;function rr(t,e,n,a){e=t.memoizedState,n=n(a,e),n=n==null?e:p({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var cr={enqueueSetState:function(t,e,n){t=t._reactInternals;var a=tn(),i=na(a);i.payload=e,n!=null&&(i.callback=n),e=aa(t,i,a),e!==null&&(Qe(e,t,a),Ji(e,t,a))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var a=tn(),i=na(a);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=aa(t,i,a),e!==null&&(Qe(e,t,a),Ji(e,t,a))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=tn(),a=na(n);a.tag=2,e!=null&&(a.callback=e),e=aa(t,a,n),e!==null&&(Qe(e,t,n),Ji(e,t,n))}};function Md(t,e,n,a,i,o,r){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,o,r):e.prototype&&e.prototype.isPureReactComponent?!Zi(n,a)||!Zi(i,o):!0}function Sd(t,e,n,a){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,a),e.state!==t&&cr.enqueueReplaceState(e,e.state,null)}function Da(t,e){var n=e;if("ref"in e){n={};for(var a in e)a!=="ref"&&(n[a]=e[a])}if(t=t.defaultProps){n===e&&(n=p({},n));for(var i in t)n[i]===void 0&&(n[i]=t[i])}return n}function kd(t){No(t)}function Ed(t){console.error(t)}function Ud(t){No(t)}function ll(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function Td(t,e,n){try{var a=t.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function ur(t,e,n){return n=na(n),n.tag=3,n.payload={element:null},n.callback=function(){ll(t,e)},n}function zd(t){return t=na(t),t.tag=3,t}function Cd(t,e,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var o=a.value;t.payload=function(){return i(o)},t.callback=function(){Td(e,n,a)}}var r=n.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(t.callback=function(){Td(e,n,a),typeof i!="function"&&(ca===null?ca=new Set([this]):ca.add(this));var f=a.stack;this.componentDidCatch(a.value,{componentStack:f!==null?f:""})})}function u1(t,e,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=n.alternate,e!==null&&oi(e,n,i,!0),n=We.current,n!==null){switch(n.tag){case 31:case 13:return dn===null?xl():n.alternate===null&&ve===0&&(ve=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===Ko?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([a]):e.add(a),Hr(t,a,i)),!1;case 22:return n.flags|=65536,a===Ko?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([a]):n.add(a)),Hr(t,a,i)),!1}throw Error(l(435,n.tag))}return Hr(t,a,i),xl(),!1}if(ne)return e=We.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,a!==zs&&(t=Error(l(422),{cause:a}),Fi(sn(t,n)))):(a!==zs&&(e=Error(l(423),{cause:a}),Fi(sn(e,n))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,a=sn(a,n),i=ur(t.stateNode,a,i),Zs(t,i),ve!==4&&(ve=2)),!1;var o=Error(l(520),{cause:a});if(o=sn(o,n),ro===null?ro=[o]:ro.push(o),ve!==4&&(ve=2),e===null)return!0;a=sn(a,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=i&-i,n.lanes|=t,t=ur(n.stateNode,a,t),Zs(n,t),!1;case 1:if(e=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(ca===null||!ca.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=zd(i),Cd(i,t,n,a),Zs(n,i),!1}n=n.return}while(n!==null);return!1}var dr=Error(l(461)),Se=!1;function De(t,e,n,a){e.child=t===null?Lu(e,null,n,a):Ba(e,t.child,n,a)}function Bd(t,e,n,a,i){n=n.render;var o=e.ref;if("ref"in a){var r={};for(var f in a)f!=="ref"&&(r[f]=a[f])}else r=a;return Ua(e),a=Qs(t,e,n,r,o,i),f=Ks(),t!==null&&!Se?(Js(t,e,i),Nn(t,e,i)):(ne&&f&&Us(e),e.flags|=1,De(t,e,a,i),e.child)}function jd(t,e,n,a,i){if(t===null){var o=n.type;return typeof o=="function"&&!Ss(o)&&o.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=o,Dd(t,e,o,a,i)):(t=Vo(n.type,null,a,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(o=t.child,!vr(t,i)){var r=o.memoizedProps;if(n=n.compare,n=n!==null?n:Zi,n(r,a)&&t.ref===e.ref)return Nn(t,e,i)}return e.flags|=1,t=Bn(o,a),t.ref=e.ref,t.return=e,e.child=t}function Dd(t,e,n,a,i){if(t!==null){var o=t.memoizedProps;if(Zi(o,a)&&t.ref===e.ref)if(Se=!1,e.pendingProps=a=o,vr(t,i))(t.flags&131072)!==0&&(Se=!0);else return e.lanes=t.lanes,Nn(t,e,i)}return fr(t,e,n,a,i)}function Ld(t,e,n,a){var i=a.children,o=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,t!==null){for(a=e.child=t.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~o}else a=0,e.child=null;return Hd(t,e,o,n,a)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Xo(e,o!==null?o.cachePool:null),o!==null?Nu(e,o):Ys(),qu(e);else return a=e.lanes=536870912,Hd(t,e,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(Xo(e,o.cachePool),Nu(e,o),oa(),e.memoizedState=null):(t!==null&&Xo(e,null),Ys(),oa());return De(t,e,i,n),e.child}function eo(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Hd(t,e,n,a,i){var o=Rs();return o=o===null?null:{parent:Ae._currentValue,pool:o},e.memoizedState={baseLanes:n,cachePool:o},t!==null&&Xo(e,null),Ys(),qu(e),t!==null&&oi(t,e,a,!0),e.childLanes=i,null}function sl(t,e){return e=cl({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Rd(t,e,n){return Ba(e,t.child,null,n),t=sl(e,e.pendingProps),t.flags|=2,Pe(e),e.memoizedState=null,t}function d1(t,e,n){var a=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ne){if(a.mode==="hidden")return t=sl(e,a),e.lanes=536870912,eo(null,t);if(Gs(e),(t=me)?(t=If(t,un),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Pn!==null?{id:yn,overflow:wn}:null,retryLane:536870912,hydrationErrors:null},n=vu(t),n.return=e,e.child=n,Be=e,me=null)):t=null,t===null)throw _n(e);return e.lanes=536870912,null}return sl(e,a)}var o=t.memoizedState;if(o!==null){var r=o.dehydrated;if(Gs(e),i)if(e.flags&256)e.flags&=-257,e=Rd(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(l(558));else if(Se||oi(t,e,n,!1),i=(n&t.childLanes)!==0,Se||i){if(a=pe,a!==null&&(r=Ec(a,n),r!==0&&r!==o.retryLane))throw o.retryLane=r,Ma(t,r),Qe(a,t,r),dr;xl(),e=Rd(t,e,n)}else t=o.treeContext,me=fn(r.nextSibling),Be=e,ne=!0,$n=null,un=!1,t!==null&&Au(e,t),e=sl(e,a),e.flags|=4096;return e}return t=Bn(t.child,{mode:a.mode,children:a.children}),t.ref=e.ref,e.child=t,t.return=e,t}function rl(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(l(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function fr(t,e,n,a,i){return Ua(e),n=Qs(t,e,n,a,void 0,i),a=Ks(),t!==null&&!Se?(Js(t,e,i),Nn(t,e,i)):(ne&&a&&Us(e),e.flags|=1,De(t,e,n,i),e.child)}function Nd(t,e,n,a,i,o){return Ua(e),e.updateQueue=null,n=Zu(e,a,n,i),Ou(t),a=Ks(),t!==null&&!Se?(Js(t,e,o),Nn(t,e,o)):(ne&&a&&Us(e),e.flags|=1,De(t,e,n,o),e.child)}function qd(t,e,n,a,i){if(Ua(e),e.stateNode===null){var o=ei,r=n.contextType;typeof r=="object"&&r!==null&&(o=je(r)),o=new n(a,o),e.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=cr,e.stateNode=o,o._reactInternals=e,o=e.stateNode,o.props=a,o.state=e.memoizedState,o.refs={},qs(e),r=n.contextType,o.context=typeof r=="object"&&r!==null?je(r):ei,o.state=e.memoizedState,r=n.getDerivedStateFromProps,typeof r=="function"&&(rr(e,n,r,a),o.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(r=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),r!==o.state&&cr.enqueueReplaceState(o,o.state,null),Wi(e,a,o,i),Ii(),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(t===null){o=e.stateNode;var f=e.memoizedProps,C=Da(n,f);o.props=C;var G=o.context,tt=n.contextType;r=ei,typeof tt=="object"&&tt!==null&&(r=je(tt));var ut=n.getDerivedStateFromProps;tt=typeof ut=="function"||typeof o.getSnapshotBeforeUpdate=="function",f=e.pendingProps!==f,tt||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(f||G!==r)&&Sd(e,o,a,r),ea=!1;var X=e.memoizedState;o.state=X,Wi(e,a,o,i),Ii(),G=e.memoizedState,f||X!==G||ea?(typeof ut=="function"&&(rr(e,n,ut,a),G=e.memoizedState),(C=ea||Md(e,n,C,a,X,G,r))?(tt||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=G),o.props=a,o.state=G,o.context=r,a=C):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{o=e.stateNode,Os(t,e),r=e.memoizedProps,tt=Da(n,r),o.props=tt,ut=e.pendingProps,X=o.context,G=n.contextType,C=ei,typeof G=="object"&&G!==null&&(C=je(G)),f=n.getDerivedStateFromProps,(G=typeof f=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(r!==ut||X!==C)&&Sd(e,o,a,C),ea=!1,X=e.memoizedState,o.state=X,Wi(e,a,o,i),Ii();var I=e.memoizedState;r!==ut||X!==I||ea||t!==null&&t.dependencies!==null&&Fo(t.dependencies)?(typeof f=="function"&&(rr(e,n,f,a),I=e.memoizedState),(tt=ea||Md(e,n,tt,a,X,I,C)||t!==null&&t.dependencies!==null&&Fo(t.dependencies))?(G||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,I,C),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,I,C)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||r===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=I),o.props=a,o.state=I,o.context=C,a=tt):(typeof o.componentDidUpdate!="function"||r===t.memoizedProps&&X===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||r===t.memoizedProps&&X===t.memoizedState||(e.flags|=1024),a=!1)}return o=a,rl(t,e),a=(e.flags&128)!==0,o||a?(o=e.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),e.flags|=1,t!==null&&a?(e.child=Ba(e,t.child,null,i),e.child=Ba(e,null,n,i)):De(t,e,n,i),e.memoizedState=o.state,t=e.child):t=Nn(t,e,i),t}function Od(t,e,n,a){return ka(),e.flags|=256,De(t,e,n,a),e.child}var pr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function hr(t){return{baseLanes:t,cachePool:Tu()}}function mr(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=_e),t}function Zd(t,e,n){var a=e.pendingProps,i=!1,o=(e.flags&128)!==0,r;if((r=o)||(r=t!==null&&t.memoizedState===null?!1:(ye.current&2)!==0),r&&(i=!0,e.flags&=-129),r=(e.flags&32)!==0,e.flags&=-33,t===null){if(ne){if(i?ia(e):oa(),(t=me)?(t=If(t,un),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:Pn!==null?{id:yn,overflow:wn}:null,retryLane:536870912,hydrationErrors:null},n=vu(t),n.return=e,e.child=n,Be=e,me=null)):t=null,t===null)throw _n(e);return Pr(t)?e.lanes=32:e.lanes=536870912,null}var f=a.children;return a=a.fallback,i?(oa(),i=e.mode,f=cl({mode:"hidden",children:f},i),a=Sa(a,i,n,null),f.return=e,a.return=e,f.sibling=a,e.child=f,a=e.child,a.memoizedState=hr(n),a.childLanes=mr(t,r,n),e.memoizedState=pr,eo(null,a)):(ia(e),gr(e,f))}var C=t.memoizedState;if(C!==null&&(f=C.dehydrated,f!==null)){if(o)e.flags&256?(ia(e),e.flags&=-257,e=br(t,e,n)):e.memoizedState!==null?(oa(),e.child=t.child,e.flags|=128,e=null):(oa(),f=a.fallback,i=e.mode,a=cl({mode:"visible",children:a.children},i),f=Sa(f,i,n,null),f.flags|=2,a.return=e,f.return=e,a.sibling=f,e.child=a,Ba(e,t.child,null,n),a=e.child,a.memoizedState=hr(n),a.childLanes=mr(t,r,n),e.memoizedState=pr,e=eo(null,a));else if(ia(e),Pr(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var G=r.dgst;r=G,a=Error(l(419)),a.stack="",a.digest=r,Fi({value:a,source:null,stack:null}),e=br(t,e,n)}else if(Se||oi(t,e,n,!1),r=(n&t.childLanes)!==0,Se||r){if(r=pe,r!==null&&(a=Ec(r,n),a!==0&&a!==C.retryLane))throw C.retryLane=a,Ma(t,a),Qe(r,t,a),dr;Wr(f)||xl(),e=br(t,e,n)}else Wr(f)?(e.flags|=192,e.child=t.child,e=null):(t=C.treeContext,me=fn(f.nextSibling),Be=e,ne=!0,$n=null,un=!1,t!==null&&Au(e,t),e=gr(e,a.children),e.flags|=4096);return e}return i?(oa(),f=a.fallback,i=e.mode,C=t.child,G=C.sibling,a=Bn(C,{mode:"hidden",children:a.children}),a.subtreeFlags=C.subtreeFlags&65011712,G!==null?f=Bn(G,f):(f=Sa(f,i,n,null),f.flags|=2),f.return=e,a.return=e,a.sibling=f,e.child=a,eo(null,a),a=e.child,f=t.child.memoizedState,f===null?f=hr(n):(i=f.cachePool,i!==null?(C=Ae._currentValue,i=i.parent!==C?{parent:C,pool:C}:i):i=Tu(),f={baseLanes:f.baseLanes|n,cachePool:i}),a.memoizedState=f,a.childLanes=mr(t,r,n),e.memoizedState=pr,eo(t.child,a)):(ia(e),n=t.child,t=n.sibling,n=Bn(n,{mode:"visible",children:a.children}),n.return=e,n.sibling=null,t!==null&&(r=e.deletions,r===null?(e.deletions=[t],e.flags|=16):r.push(t)),e.child=n,e.memoizedState=null,n)}function gr(t,e){return e=cl({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function cl(t,e){return t=Ie(22,t,null,e),t.lanes=0,t}function br(t,e,n){return Ba(e,t.child,null,n),t=gr(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Vd(t,e,n){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e),js(t.return,e,n)}function xr(t,e,n,a,i,o){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:o}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=a,r.tail=n,r.tailMode=i,r.treeForkCount=o)}function Yd(t,e,n){var a=e.pendingProps,i=a.revealOrder,o=a.tail;a=a.children;var r=ye.current,f=(r&2)!==0;if(f?(r=r&1|2,e.flags|=128):r&=1,dt(ye,r),De(t,e,a,n),a=ne?Yi:0,!f&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Vd(t,n,e);else if(t.tag===19)Vd(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"forwards":for(n=e.child,i=null;n!==null;)t=n.alternate,t!==null&&Po(t)===null&&(i=n),n=n.sibling;n=i,n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null),xr(e,!1,i,n,o,a);break;case"backwards":case"unstable_legacy-backwards":for(n=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&Po(t)===null){e.child=i;break}t=i.sibling,i.sibling=n,n=i,i=t}xr(e,!0,n,null,o,a);break;case"together":xr(e,!1,null,null,void 0,a);break;default:e.memoizedState=null}return e.child}function Nn(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ra|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(oi(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(l(153));if(e.child!==null){for(t=e.child,n=Bn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Bn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function vr(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Fo(t)))}function f1(t,e,n){switch(e.tag){case 3:Lt(e,e.stateNode.containerInfo),ta(e,Ae,t.memoizedState.cache),ka();break;case 27:case 5:lt(e);break;case 4:Lt(e,e.stateNode.containerInfo);break;case 10:ta(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Gs(e),null;break;case 13:var a=e.memoizedState;if(a!==null)return a.dehydrated!==null?(ia(e),e.flags|=128,null):(n&e.child.childLanes)!==0?Zd(t,e,n):(ia(e),t=Nn(t,e,n),t!==null?t.sibling:null);ia(e);break;case 19:var i=(t.flags&128)!==0;if(a=(n&e.childLanes)!==0,a||(oi(t,e,n,!1),a=(n&e.childLanes)!==0),i){if(a)return Yd(t,e,n);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),dt(ye,ye.current),a)break;return null;case 22:return e.lanes=0,Ld(t,e,n,e.pendingProps);case 24:ta(e,Ae,t.memoizedState.cache)}return Nn(t,e,n)}function Fd(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)Se=!0;else{if(!vr(t,n)&&(e.flags&128)===0)return Se=!1,f1(t,e,n);Se=(t.flags&131072)!==0}else Se=!1,ne&&(e.flags&1048576)!==0&&wu(e,Yi,e.index);switch(e.lanes=0,e.tag){case 16:t:{var a=e.pendingProps;if(t=za(e.elementType),e.type=t,typeof t=="function")Ss(t)?(a=Da(t,a),e.tag=1,e=qd(null,e,t,a,n)):(e.tag=0,e=fr(null,e,t,a,n));else{if(t!=null){var i=t.$$typeof;if(i===O){e.tag=11,e=Bd(null,e,t,a,n);break t}else if(i===J){e.tag=14,e=jd(null,e,t,a,n);break t}}throw e=xt(t)||t,Error(l(306,e,""))}}return e;case 0:return fr(t,e,e.type,e.pendingProps,n);case 1:return a=e.type,i=Da(a,e.pendingProps),qd(t,e,a,i,n);case 3:t:{if(Lt(e,e.stateNode.containerInfo),t===null)throw Error(l(387));a=e.pendingProps;var o=e.memoizedState;i=o.element,Os(t,e),Wi(e,a,null,n);var r=e.memoizedState;if(a=r.cache,ta(e,Ae,a),a!==o.cache&&Ds(e,[Ae],n,!0),Ii(),a=r.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:r.cache},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){e=Od(t,e,a,n);break t}else if(a!==i){i=sn(Error(l(424)),e),Fi(i),e=Od(t,e,a,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(me=fn(t.firstChild),Be=e,ne=!0,$n=null,un=!0,n=Lu(e,null,a,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(ka(),a===i){e=Nn(t,e,n);break t}De(t,e,a,n)}e=e.child}return e;case 26:return rl(t,e),t===null?(n=ep(e.type,null,e.pendingProps,null))?e.memoizedState=n:ne||(n=e.type,t=e.pendingProps,a=kl(rt.current).createElement(n),a[Ce]=e,a[Ze]=t,Le(a,n,t),Te(a),e.stateNode=a):e.memoizedState=ep(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return lt(e),t===null&&ne&&(a=e.stateNode=$f(e.type,e.pendingProps,rt.current),Be=e,un=!0,i=me,pa(e.type)?($r=i,me=fn(a.firstChild)):me=i),De(t,e,e.pendingProps.children,n),rl(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ne&&((i=a=me)&&(a=Y1(a,e.type,e.pendingProps,un),a!==null?(e.stateNode=a,Be=e,me=fn(a.firstChild),un=!1,i=!0):i=!1),i||_n(e)),lt(e),i=e.type,o=e.pendingProps,r=t!==null?t.memoizedProps:null,a=o.children,Kr(i,o)?a=null:r!==null&&Kr(i,r)&&(e.flags|=32),e.memoizedState!==null&&(i=Qs(t,e,a1,null,null,n),bo._currentValue=i),rl(t,e),De(t,e,a,n),e.child;case 6:return t===null&&ne&&((t=n=me)&&(n=F1(n,e.pendingProps,un),n!==null?(e.stateNode=n,Be=e,me=null,t=!0):t=!1),t||_n(e)),null;case 13:return Zd(t,e,n);case 4:return Lt(e,e.stateNode.containerInfo),a=e.pendingProps,t===null?e.child=Ba(e,null,a,n):De(t,e,a,n),e.child;case 11:return Bd(t,e,e.type,e.pendingProps,n);case 7:return De(t,e,e.pendingProps,n),e.child;case 8:return De(t,e,e.pendingProps.children,n),e.child;case 12:return De(t,e,e.pendingProps.children,n),e.child;case 10:return a=e.pendingProps,ta(e,e.type,a.value),De(t,e,a.children,n),e.child;case 9:return i=e.type._context,a=e.pendingProps.children,Ua(e),i=je(i),a=a(i),e.flags|=1,De(t,e,a,n),e.child;case 14:return jd(t,e,e.type,e.pendingProps,n);case 15:return Dd(t,e,e.type,e.pendingProps,n);case 19:return Yd(t,e,n);case 31:return d1(t,e,n);case 22:return Ld(t,e,n,e.pendingProps);case 24:return Ua(e),a=je(Ae),t===null?(i=Rs(),i===null&&(i=pe,o=Ls(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),e.memoizedState={parent:a,cache:i},qs(e),ta(e,Ae,i)):((t.lanes&n)!==0&&(Os(t,e),Wi(e,null,null,n),Ii()),i=t.memoizedState,o=e.memoizedState,i.parent!==a?(i={parent:a,cache:a},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),ta(e,Ae,a)):(a=o.cache,ta(e,Ae,a),a!==i.cache&&Ds(e,[Ae],n,!0))),De(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(l(156,e.tag))}function qn(t){t.flags|=4}function yr(t,e,n,a,i){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(bf())t.flags|=8192;else throw Ca=Ko,Ns}else t.flags&=-16777217}function Gd(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!lp(e))if(bf())t.flags|=8192;else throw Ca=Ko,Ns}function ul(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Ke():536870912,t.lanes|=e,bi|=e)}function no(t,e){if(!ne)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function ge(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,a=0;if(e)for(var i=t.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&65011712,a|=i.flags&65011712,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=a,t.childLanes=n,e}function p1(t,e,n){var a=e.pendingProps;switch(Ts(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ge(e),null;case 1:return ge(e),null;case 3:return n=e.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ln(Ae),Bt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(ii(e)?qn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Cs())),ge(e),null;case 26:var i=e.type,o=e.memoizedState;return t===null?(qn(e),o!==null?(ge(e),Gd(e,o)):(ge(e),yr(e,i,null,a,n))):o?o!==t.memoizedState?(qn(e),ge(e),Gd(e,o)):(ge(e),e.flags&=-16777217):(t=t.memoizedProps,t!==a&&qn(e),ge(e),yr(e,i,t,a,n)),null;case 27:if(ct(e),n=rt.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&qn(e);else{if(!a){if(e.stateNode===null)throw Error(l(166));return ge(e),null}t=at.current,ii(e)?Mu(e):(t=$f(i,a,n),e.stateNode=t,qn(e))}return ge(e),null;case 5:if(ct(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&qn(e);else{if(!a){if(e.stateNode===null)throw Error(l(166));return ge(e),null}if(o=at.current,ii(e))Mu(e);else{var r=kl(rt.current);switch(o){case 1:o=r.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:o=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":o=r.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":o=r.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":o=r.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?r.createElement("select",{is:a.is}):r.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?r.createElement(i,{is:a.is}):r.createElement(i)}}o[Ce]=e,o[Ze]=a;t:for(r=e.child;r!==null;){if(r.tag===5||r.tag===6)o.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===e)break t;for(;r.sibling===null;){if(r.return===null||r.return===e)break t;r=r.return}r.sibling.return=r.return,r=r.sibling}e.stateNode=o;t:switch(Le(o,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&qn(e)}}return ge(e),yr(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==a&&qn(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(l(166));if(t=rt.current,ii(e)){if(t=e.stateNode,n=e.memoizedProps,a=null,i=Be,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}t[Ce]=e,t=!!(t.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Vf(t.nodeValue,n)),t||_n(e,!0)}else t=kl(t).createTextNode(a),t[Ce]=e,e.stateNode=t}return ge(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(a=ii(e),n!==null){if(t===null){if(!a)throw Error(l(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(l(557));t[Ce]=e}else ka(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ge(e),t=!1}else n=Cs(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Pe(e),e):(Pe(e),null);if((e.flags&128)!==0)throw Error(l(558))}return ge(e),null;case 13:if(a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=ii(e),a!==null&&a.dehydrated!==null){if(t===null){if(!i)throw Error(l(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(l(317));i[Ce]=e}else ka(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ge(e),i=!1}else i=Cs(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(Pe(e),e):(Pe(e),null)}return Pe(e),(e.flags&128)!==0?(e.lanes=n,e):(n=a!==null,t=t!==null&&t.memoizedState!==null,n&&(a=e.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==i&&(a.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),ul(e,e.updateQueue),ge(e),null);case 4:return Bt(),t===null&&Yr(e.stateNode.containerInfo),ge(e),null;case 10:return Ln(e.type),ge(e),null;case 19:if(Z(ye),a=e.memoizedState,a===null)return ge(e),null;if(i=(e.flags&128)!==0,o=a.rendering,o===null)if(i)no(a,!1);else{if(ve!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(o=Po(t),o!==null){for(e.flags|=128,no(a,!1),t=o.updateQueue,e.updateQueue=t,ul(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)xu(n,t),n=n.sibling;return dt(ye,ye.current&1|2),ne&&jn(e,a.treeForkCount),e.child}t=t.sibling}a.tail!==null&&w()>ml&&(e.flags|=128,i=!0,no(a,!1),e.lanes=4194304)}else{if(!i)if(t=Po(o),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,ul(e,t),no(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!ne)return ge(e),null}else 2*w()-a.renderingStartTime>ml&&n!==536870912&&(e.flags|=128,i=!0,no(a,!1),e.lanes=4194304);a.isBackwards?(o.sibling=e.child,e.child=o):(t=a.last,t!==null?t.sibling=o:e.child=o,a.last=o)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=w(),t.sibling=null,n=ye.current,dt(ye,i?n&1|2:n&1),ne&&jn(e,a.treeForkCount),t):(ge(e),null);case 22:case 23:return Pe(e),Fs(),a=e.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(n&536870912)!==0&&(e.flags&128)===0&&(ge(e),e.subtreeFlags&6&&(e.flags|=8192)):ge(e),n=e.updateQueue,n!==null&&ul(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(e.flags|=2048),t!==null&&Z(Ta),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Ln(Ae),ge(e),null;case 25:return null;case 30:return null}throw Error(l(156,e.tag))}function h1(t,e){switch(Ts(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ln(Ae),Bt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return ct(e),null;case 31:if(e.memoizedState!==null){if(Pe(e),e.alternate===null)throw Error(l(340));ka()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Pe(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(l(340));ka()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Z(ye),null;case 4:return Bt(),null;case 10:return Ln(e.type),null;case 22:case 23:return Pe(e),Fs(),t!==null&&Z(Ta),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ln(Ae),null;case 25:return null;default:return null}}function Xd(t,e){switch(Ts(e),e.tag){case 3:Ln(Ae),Bt();break;case 26:case 27:case 5:ct(e);break;case 4:Bt();break;case 31:e.memoizedState!==null&&Pe(e);break;case 13:Pe(e);break;case 19:Z(ye);break;case 10:Ln(e.type);break;case 22:case 23:Pe(e),Fs(),t!==null&&Z(Ta);break;case 24:Ln(Ae)}}function ao(t,e){try{var n=e.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&t)===t){a=void 0;var o=n.create,r=n.inst;a=o(),r.destroy=a}n=n.next}while(n!==i)}}catch(f){ce(e,e.return,f)}}function la(t,e,n){try{var a=e.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var o=i.next;a=o;do{if((a.tag&t)===t){var r=a.inst,f=r.destroy;if(f!==void 0){r.destroy=void 0,i=e;var C=n,G=f;try{G()}catch(tt){ce(i,C,tt)}}}a=a.next}while(a!==o)}}catch(tt){ce(e,e.return,tt)}}function Qd(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{Ru(e,n)}catch(a){ce(t,t.return,a)}}}function Kd(t,e,n){n.props=Da(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(a){ce(t,e,a)}}function io(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:a=t.stateNode;break;default:a=t.stateNode}typeof n=="function"?t.refCleanup=n(a):n.current=a}}catch(i){ce(t,e,i)}}function An(t,e){var n=t.ref,a=t.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){ce(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){ce(t,e,i)}else n.current=null}function Jd(t){var e=t.type,n=t.memoizedProps,a=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break t;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){ce(t,t.return,i)}}function wr(t,e,n){try{var a=t.stateNode;R1(a,t.type,n,e),a[Ze]=e}catch(i){ce(t,t.return,i)}}function Id(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&pa(t.type)||t.tag===4}function Ar(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||Id(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&pa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Mr(t,e,n){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=zn));else if(a!==4&&(a===27&&pa(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(Mr(t,e,n),t=t.sibling;t!==null;)Mr(t,e,n),t=t.sibling}function dl(t,e,n){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(a!==4&&(a===27&&pa(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(dl(t,e,n),t=t.sibling;t!==null;)dl(t,e,n),t=t.sibling}function Wd(t){var e=t.stateNode,n=t.memoizedProps;try{for(var a=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Le(e,a,n),e[Ce]=t,e[Ze]=n}catch(o){ce(t,t.return,o)}}var On=!1,ke=!1,Sr=!1,Pd=typeof WeakSet=="function"?WeakSet:Set,ze=null;function m1(t,e){if(t=t.containerInfo,Xr=jl,t=cu(t),bs(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var i=a.anchorOffset,o=a.focusNode;a=a.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break t}var r=0,f=-1,C=-1,G=0,tt=0,ut=t,X=null;e:for(;;){for(var I;ut!==n||i!==0&&ut.nodeType!==3||(f=r+i),ut!==o||a!==0&&ut.nodeType!==3||(C=r+a),ut.nodeType===3&&(r+=ut.nodeValue.length),(I=ut.firstChild)!==null;)X=ut,ut=I;for(;;){if(ut===t)break e;if(X===n&&++G===i&&(f=r),X===o&&++tt===a&&(C=r),(I=ut.nextSibling)!==null)break;ut=X,X=ut.parentNode}ut=I}n=f===-1||C===-1?null:{start:f,end:C}}else n=null}n=n||{start:0,end:0}}else n=null;for(Qr={focusedElem:t,selectionRange:n},jl=!1,ze=e;ze!==null;)if(e=ze,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ze=t;else for(;ze!==null;){switch(e=ze,o=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)i=t[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&o!==null){t=void 0,n=e,i=o.memoizedProps,o=o.memoizedState,a=n.stateNode;try{var Ht=Da(n.type,i);t=a.getSnapshotBeforeUpdate(Ht,o),a.__reactInternalSnapshotBeforeUpdate=t}catch(Xt){ce(n,n.return,Xt)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)Ir(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":Ir(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(l(163))}if(t=e.sibling,t!==null){t.return=e.return,ze=t;break}ze=e.return}}function $d(t,e,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Vn(t,n),a&4&&ao(5,n);break;case 1:if(Vn(t,n),a&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(r){ce(n,n.return,r)}else{var i=Da(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(r){ce(n,n.return,r)}}a&64&&Qd(n),a&512&&io(n,n.return);break;case 3:if(Vn(t,n),a&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{Ru(t,e)}catch(r){ce(n,n.return,r)}}break;case 27:e===null&&a&4&&Wd(n);case 26:case 5:Vn(t,n),e===null&&a&4&&Jd(n),a&512&&io(n,n.return);break;case 12:Vn(t,n);break;case 31:Vn(t,n),a&4&&ef(t,n);break;case 13:Vn(t,n),a&4&&nf(t,n),a&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=S1.bind(null,n),G1(t,n))));break;case 22:if(a=n.memoizedState!==null||On,!a){e=e!==null&&e.memoizedState!==null||ke,i=On;var o=ke;On=a,(ke=e)&&!o?Yn(t,n,(n.subtreeFlags&8772)!==0):Vn(t,n),On=i,ke=o}break;case 30:break;default:Vn(t,n)}}function _d(t){var e=t.alternate;e!==null&&(t.alternate=null,_d(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&ts(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var be=null,Ye=!1;function Zn(t,e,n){for(n=n.child;n!==null;)tf(t,e,n),n=n.sibling}function tf(t,e,n){if(At&&typeof At.onCommitFiberUnmount=="function")try{At.onCommitFiberUnmount(wt,n)}catch{}switch(n.tag){case 26:ke||An(n,e),Zn(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:ke||An(n,e);var a=be,i=Ye;pa(n.type)&&(be=n.stateNode,Ye=!1),Zn(t,e,n),ho(n.stateNode),be=a,Ye=i;break;case 5:ke||An(n,e);case 6:if(a=be,i=Ye,be=null,Zn(t,e,n),be=a,Ye=i,be!==null)if(Ye)try{(be.nodeType===9?be.body:be.nodeName==="HTML"?be.ownerDocument.body:be).removeChild(n.stateNode)}catch(o){ce(n,e,o)}else try{be.removeChild(n.stateNode)}catch(o){ce(n,e,o)}break;case 18:be!==null&&(Ye?(t=be,Kf(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),ki(t)):Kf(be,n.stateNode));break;case 4:a=be,i=Ye,be=n.stateNode.containerInfo,Ye=!0,Zn(t,e,n),be=a,Ye=i;break;case 0:case 11:case 14:case 15:la(2,n,e),ke||la(4,n,e),Zn(t,e,n);break;case 1:ke||(An(n,e),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Kd(n,e,a)),Zn(t,e,n);break;case 21:Zn(t,e,n);break;case 22:ke=(a=ke)||n.memoizedState!==null,Zn(t,e,n),ke=a;break;default:Zn(t,e,n)}}function ef(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{ki(t)}catch(n){ce(e,e.return,n)}}}function nf(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{ki(t)}catch(n){ce(e,e.return,n)}}function g1(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new Pd),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new Pd),e;default:throw Error(l(435,t.tag))}}function fl(t,e){var n=g1(t);e.forEach(function(a){if(!n.has(a)){n.add(a);var i=k1.bind(null,t,a);a.then(i,i)}})}function Fe(t,e){var n=e.deletions;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a],o=t,r=e,f=r;t:for(;f!==null;){switch(f.tag){case 27:if(pa(f.type)){be=f.stateNode,Ye=!1;break t}break;case 5:be=f.stateNode,Ye=!1;break t;case 3:case 4:be=f.stateNode.containerInfo,Ye=!0;break t}f=f.return}if(be===null)throw Error(l(160));tf(o,r,i),be=null,Ye=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)af(e,t),e=e.sibling}var bn=null;function af(t,e){var n=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Fe(e,t),Ge(t),a&4&&(la(3,t,t.return),ao(3,t),la(5,t,t.return));break;case 1:Fe(e,t),Ge(t),a&512&&(ke||n===null||An(n,n.return)),a&64&&On&&(t=t.updateQueue,t!==null&&(a=t.callbacks,a!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var i=bn;if(Fe(e,t),Ge(t),a&512&&(ke||n===null||An(n,n.return)),a&4){var o=n!==null?n.memoizedState:null;if(a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null){t:{a=t.type,n=t.memoizedProps,i=i.ownerDocument||i;e:switch(a){case"title":o=i.getElementsByTagName("title")[0],(!o||o[Bi]||o[Ce]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=i.createElement(a),i.head.insertBefore(o,i.querySelector("head > title"))),Le(o,a,n),o[Ce]=t,Te(o),a=o;break t;case"link":var r=ip("link","href",i).get(a+(n.href||""));if(r){for(var f=0;f<r.length;f++)if(o=r[f],o.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&o.getAttribute("rel")===(n.rel==null?null:n.rel)&&o.getAttribute("title")===(n.title==null?null:n.title)&&o.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){r.splice(f,1);break e}}o=i.createElement(a),Le(o,a,n),i.head.appendChild(o);break;case"meta":if(r=ip("meta","content",i).get(a+(n.content||""))){for(f=0;f<r.length;f++)if(o=r[f],o.getAttribute("content")===(n.content==null?null:""+n.content)&&o.getAttribute("name")===(n.name==null?null:n.name)&&o.getAttribute("property")===(n.property==null?null:n.property)&&o.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute("charset")===(n.charSet==null?null:n.charSet)){r.splice(f,1);break e}}o=i.createElement(a),Le(o,a,n),i.head.appendChild(o);break;default:throw Error(l(468,a))}o[Ce]=t,Te(o),a=o}t.stateNode=a}else op(i,t.type,t.stateNode);else t.stateNode=ap(i,a,t.memoizedProps);else o!==a?(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,a===null?op(i,t.type,t.stateNode):ap(i,a,t.memoizedProps)):a===null&&t.stateNode!==null&&wr(t,t.memoizedProps,n.memoizedProps)}break;case 27:Fe(e,t),Ge(t),a&512&&(ke||n===null||An(n,n.return)),n!==null&&a&4&&wr(t,t.memoizedProps,n.memoizedProps);break;case 5:if(Fe(e,t),Ge(t),a&512&&(ke||n===null||An(n,n.return)),t.flags&32){i=t.stateNode;try{Ja(i,"")}catch(Ht){ce(t,t.return,Ht)}}a&4&&t.stateNode!=null&&(i=t.memoizedProps,wr(t,i,n!==null?n.memoizedProps:i)),a&1024&&(Sr=!0);break;case 6:if(Fe(e,t),Ge(t),a&4){if(t.stateNode===null)throw Error(l(162));a=t.memoizedProps,n=t.stateNode;try{n.nodeValue=a}catch(Ht){ce(t,t.return,Ht)}}break;case 3:if(Tl=null,i=bn,bn=El(e.containerInfo),Fe(e,t),bn=i,Ge(t),a&4&&n!==null&&n.memoizedState.isDehydrated)try{ki(e.containerInfo)}catch(Ht){ce(t,t.return,Ht)}Sr&&(Sr=!1,of(t));break;case 4:a=bn,bn=El(t.stateNode.containerInfo),Fe(e,t),Ge(t),bn=a;break;case 12:Fe(e,t),Ge(t);break;case 31:Fe(e,t),Ge(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,fl(t,a)));break;case 13:Fe(e,t),Ge(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(hl=w()),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,fl(t,a)));break;case 22:i=t.memoizedState!==null;var C=n!==null&&n.memoizedState!==null,G=On,tt=ke;if(On=G||i,ke=tt||C,Fe(e,t),ke=tt,On=G,Ge(t),a&8192)t:for(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,i&&(n===null||C||On||ke||La(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){C=n=e;try{if(o=C.stateNode,i)r=o.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none";else{f=C.stateNode;var ut=C.memoizedProps.style,X=ut!=null&&ut.hasOwnProperty("display")?ut.display:null;f.style.display=X==null||typeof X=="boolean"?"":(""+X).trim()}}catch(Ht){ce(C,C.return,Ht)}}}else if(e.tag===6){if(n===null){C=e;try{C.stateNode.nodeValue=i?"":C.memoizedProps}catch(Ht){ce(C,C.return,Ht)}}}else if(e.tag===18){if(n===null){C=e;try{var I=C.stateNode;i?Jf(I,!0):Jf(C.stateNode,!1)}catch(Ht){ce(C,C.return,Ht)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}a&4&&(a=t.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,fl(t,n))));break;case 19:Fe(e,t),Ge(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,fl(t,a)));break;case 30:break;case 21:break;default:Fe(e,t),Ge(t)}}function Ge(t){var e=t.flags;if(e&2){try{for(var n,a=t.return;a!==null;){if(Id(a)){n=a;break}a=a.return}if(n==null)throw Error(l(160));switch(n.tag){case 27:var i=n.stateNode,o=Ar(t);dl(t,o,i);break;case 5:var r=n.stateNode;n.flags&32&&(Ja(r,""),n.flags&=-33);var f=Ar(t);dl(t,f,r);break;case 3:case 4:var C=n.stateNode.containerInfo,G=Ar(t);Mr(t,G,C);break;default:throw Error(l(161))}}catch(tt){ce(t,t.return,tt)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function of(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;of(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Vn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)$d(t,e.alternate,e),e=e.sibling}function La(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:la(4,e,e.return),La(e);break;case 1:An(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&Kd(e,e.return,n),La(e);break;case 27:ho(e.stateNode);case 26:case 5:An(e,e.return),La(e);break;case 22:e.memoizedState===null&&La(e);break;case 30:La(e);break;default:La(e)}t=t.sibling}}function Yn(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var a=e.alternate,i=t,o=e,r=o.flags;switch(o.tag){case 0:case 11:case 15:Yn(i,o,n),ao(4,o);break;case 1:if(Yn(i,o,n),a=o,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(G){ce(a,a.return,G)}if(a=o,i=a.updateQueue,i!==null){var f=a.stateNode;try{var C=i.shared.hiddenCallbacks;if(C!==null)for(i.shared.hiddenCallbacks=null,i=0;i<C.length;i++)Hu(C[i],f)}catch(G){ce(a,a.return,G)}}n&&r&64&&Qd(o),io(o,o.return);break;case 27:Wd(o);case 26:case 5:Yn(i,o,n),n&&a===null&&r&4&&Jd(o),io(o,o.return);break;case 12:Yn(i,o,n);break;case 31:Yn(i,o,n),n&&r&4&&ef(i,o);break;case 13:Yn(i,o,n),n&&r&4&&nf(i,o);break;case 22:o.memoizedState===null&&Yn(i,o,n),io(o,o.return);break;case 30:break;default:Yn(i,o,n)}e=e.sibling}}function kr(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Gi(n))}function Er(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Gi(t))}function xn(t,e,n,a){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)lf(t,e,n,a),e=e.sibling}function lf(t,e,n,a){var i=e.flags;switch(e.tag){case 0:case 11:case 15:xn(t,e,n,a),i&2048&&ao(9,e);break;case 1:xn(t,e,n,a);break;case 3:xn(t,e,n,a),i&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Gi(t)));break;case 12:if(i&2048){xn(t,e,n,a),t=e.stateNode;try{var o=e.memoizedProps,r=o.id,f=o.onPostCommit;typeof f=="function"&&f(r,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(C){ce(e,e.return,C)}}else xn(t,e,n,a);break;case 31:xn(t,e,n,a);break;case 13:xn(t,e,n,a);break;case 23:break;case 22:o=e.stateNode,r=e.alternate,e.memoizedState!==null?o._visibility&2?xn(t,e,n,a):oo(t,e):o._visibility&2?xn(t,e,n,a):(o._visibility|=2,hi(t,e,n,a,(e.subtreeFlags&10256)!==0||!1)),i&2048&&kr(r,e);break;case 24:xn(t,e,n,a),i&2048&&Er(e.alternate,e);break;default:xn(t,e,n,a)}}function hi(t,e,n,a,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var o=t,r=e,f=n,C=a,G=r.flags;switch(r.tag){case 0:case 11:case 15:hi(o,r,f,C,i),ao(8,r);break;case 23:break;case 22:var tt=r.stateNode;r.memoizedState!==null?tt._visibility&2?hi(o,r,f,C,i):oo(o,r):(tt._visibility|=2,hi(o,r,f,C,i)),i&&G&2048&&kr(r.alternate,r);break;case 24:hi(o,r,f,C,i),i&&G&2048&&Er(r.alternate,r);break;default:hi(o,r,f,C,i)}e=e.sibling}}function oo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,a=e,i=a.flags;switch(a.tag){case 22:oo(n,a),i&2048&&kr(a.alternate,a);break;case 24:oo(n,a),i&2048&&Er(a.alternate,a);break;default:oo(n,a)}e=e.sibling}}var lo=8192;function mi(t,e,n){if(t.subtreeFlags&lo)for(t=t.child;t!==null;)sf(t,e,n),t=t.sibling}function sf(t,e,n){switch(t.tag){case 26:mi(t,e,n),t.flags&lo&&t.memoizedState!==null&&nh(n,bn,t.memoizedState,t.memoizedProps);break;case 5:mi(t,e,n);break;case 3:case 4:var a=bn;bn=El(t.stateNode.containerInfo),mi(t,e,n),bn=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=lo,lo=16777216,mi(t,e,n),lo=a):mi(t,e,n));break;default:mi(t,e,n)}}function rf(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function so(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];ze=a,uf(a,t)}rf(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)cf(t),t=t.sibling}function cf(t){switch(t.tag){case 0:case 11:case 15:so(t),t.flags&2048&&la(9,t,t.return);break;case 3:so(t);break;case 12:so(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,pl(t)):so(t);break;default:so(t)}}function pl(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];ze=a,uf(a,t)}rf(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:la(8,e,e.return),pl(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,pl(e));break;default:pl(e)}t=t.sibling}}function uf(t,e){for(;ze!==null;){var n=ze;switch(n.tag){case 0:case 11:case 15:la(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Gi(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,ze=a;else t:for(n=t;ze!==null;){a=ze;var i=a.sibling,o=a.return;if(_d(a),a===n){ze=null;break t}if(i!==null){i.return=o,ze=i;break t}ze=o}}}var b1={getCacheForType:function(t){var e=je(Ae),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return je(Ae).controller.signal}},x1=typeof WeakMap=="function"?WeakMap:Map,se=0,pe=null,Pt=null,_t=0,re=0,$e=null,sa=!1,gi=!1,Ur=!1,Fn=0,ve=0,ra=0,Ha=0,Tr=0,_e=0,bi=0,ro=null,Xe=null,zr=!1,hl=0,df=0,ml=1/0,gl=null,ca=null,Ee=0,ua=null,xi=null,Gn=0,Cr=0,Br=null,ff=null,co=0,jr=null;function tn(){return(se&2)!==0&&_t!==0?_t&-_t:L.T!==null?qr():Uc()}function pf(){if(_e===0)if((_t&536870912)===0||ne){var t=Qt;Qt<<=1,(Qt&3932160)===0&&(Qt=262144),_e=t}else _e=536870912;return t=We.current,t!==null&&(t.flags|=32),_e}function Qe(t,e,n){(t===pe&&(re===2||re===9)||t.cancelPendingCommit!==null)&&(vi(t,0),da(t,_t,_e,!1)),vn(t,n),((se&2)===0||t!==pe)&&(t===pe&&((se&2)===0&&(Ha|=n),ve===4&&da(t,_t,_e,!1)),Mn(t))}function hf(t,e,n){if((se&6)!==0)throw Error(l(327));var a=!n&&(e&127)===0&&(e&t.expiredLanes)===0||ee(t,e),i=a?w1(t,e):Lr(t,e,!0),o=a;do{if(i===0){gi&&!a&&da(t,e,0,!1);break}else{if(n=t.current.alternate,o&&!v1(n)){i=Lr(t,e,!1),o=!1;continue}if(i===2){if(o=e,t.errorRecoveryDisabledLanes&o)var r=0;else r=t.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){e=r;t:{var f=t;i=ro;var C=f.current.memoizedState.isDehydrated;if(C&&(vi(f,r).flags|=256),r=Lr(f,r,!1),r!==2){if(Ur&&!C){f.errorRecoveryDisabledLanes|=o,Ha|=o,i=4;break t}o=Xe,Xe=i,o!==null&&(Xe===null?Xe=o:Xe.push.apply(Xe,o))}i=r}if(o=!1,i!==2)continue}}if(i===1){vi(t,0),da(t,e,0,!0);break}t:{switch(a=t,o=i,o){case 0:case 1:throw Error(l(345));case 4:if((e&4194048)!==e)break;case 6:da(a,e,_e,!sa);break t;case 2:Xe=null;break;case 3:case 5:break;default:throw Error(l(329))}if((e&62914560)===e&&(i=hl+300-w(),10<i)){if(da(a,e,_e,!sa),he(a,0,!0)!==0)break t;Gn=e,a.timeoutHandle=Xf(mf.bind(null,a,n,Xe,gl,zr,e,_e,Ha,bi,sa,o,"Throttled",-0,0),i);break t}mf(a,n,Xe,gl,zr,e,_e,Ha,bi,sa,o,null,-0,0)}}break}while(!0);Mn(t)}function mf(t,e,n,a,i,o,r,f,C,G,tt,ut,X,I){if(t.timeoutHandle=-1,ut=e.subtreeFlags,ut&8192||(ut&16785408)===16785408){ut={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zn},sf(e,o,ut);var Ht=(o&62914560)===o?hl-w():(o&4194048)===o?df-w():0;if(Ht=ah(ut,Ht),Ht!==null){Gn=o,t.cancelPendingCommit=Ht(Mf.bind(null,t,e,o,n,a,i,r,f,C,tt,ut,null,X,I)),da(t,o,r,!G);return}}Mf(t,e,o,n,a,i,r,f,C)}function v1(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],o=i.getSnapshot;i=i.value;try{if(!Je(o(),i))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function da(t,e,n,a){e&=~Tr,e&=~Ha,t.suspendedLanes|=e,t.pingedLanes&=~e,a&&(t.warmLanes|=e),a=t.expirationTimes;for(var i=e;0<i;){var o=31-gt(i),r=1<<o;a[o]=-1,i&=~r}n!==0&&Ci(t,n,e)}function bl(){return(se&6)===0?(uo(0),!1):!0}function Dr(){if(Pt!==null){if(re===0)var t=Pt.return;else t=Pt,Dn=Ea=null,Is(t),ci=null,Qi=0,t=Pt;for(;t!==null;)Xd(t.alternate,t),t=t.return;Pt=null}}function vi(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,O1(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Gn=0,Dr(),pe=t,Pt=n=Bn(t.current,null),_t=e,re=0,$e=null,sa=!1,gi=ee(t,e),Ur=!1,bi=_e=Tr=Ha=ra=ve=0,Xe=ro=null,zr=!1,(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var i=31-gt(a),o=1<<i;e|=t[i],a&=~o}return Fn=e,qo(),n}function gf(t,e){It=null,L.H=to,e===ri||e===Qo?(e=Bu(),re=3):e===Ns?(e=Bu(),re=4):re=e===dr?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,$e=e,Pt===null&&(ve=1,ll(t,sn(e,t.current)))}function bf(){var t=We.current;return t===null?!0:(_t&4194048)===_t?dn===null:(_t&62914560)===_t||(_t&536870912)!==0?t===dn:!1}function xf(){var t=L.H;return L.H=to,t===null?to:t}function vf(){var t=L.A;return L.A=b1,t}function xl(){ve=4,sa||(_t&4194048)!==_t&&We.current!==null||(gi=!0),(ra&134217727)===0&&(Ha&134217727)===0||pe===null||da(pe,_t,_e,!1)}function Lr(t,e,n){var a=se;se|=2;var i=xf(),o=vf();(pe!==t||_t!==e)&&(gl=null,vi(t,e)),e=!1;var r=ve;t:do try{if(re!==0&&Pt!==null){var f=Pt,C=$e;switch(re){case 8:Dr(),r=6;break t;case 3:case 2:case 9:case 6:We.current===null&&(e=!0);var G=re;if(re=0,$e=null,yi(t,f,C,G),n&&gi){r=0;break t}break;default:G=re,re=0,$e=null,yi(t,f,C,G)}}y1(),r=ve;break}catch(tt){gf(t,tt)}while(!0);return e&&t.shellSuspendCounter++,Dn=Ea=null,se=a,L.H=i,L.A=o,Pt===null&&(pe=null,_t=0,qo()),r}function y1(){for(;Pt!==null;)yf(Pt)}function w1(t,e){var n=se;se|=2;var a=xf(),i=vf();pe!==t||_t!==e?(gl=null,ml=w()+500,vi(t,e)):gi=ee(t,e);t:do try{if(re!==0&&Pt!==null){e=Pt;var o=$e;e:switch(re){case 1:re=0,$e=null,yi(t,e,o,1);break;case 2:case 9:if(zu(o)){re=0,$e=null,wf(e);break}e=function(){re!==2&&re!==9||pe!==t||(re=7),Mn(t)},o.then(e,e);break t;case 3:re=7;break t;case 4:re=5;break t;case 7:zu(o)?(re=0,$e=null,wf(e)):(re=0,$e=null,yi(t,e,o,7));break;case 5:var r=null;switch(Pt.tag){case 26:r=Pt.memoizedState;case 5:case 27:var f=Pt;if(r?lp(r):f.stateNode.complete){re=0,$e=null;var C=f.sibling;if(C!==null)Pt=C;else{var G=f.return;G!==null?(Pt=G,vl(G)):Pt=null}break e}}re=0,$e=null,yi(t,e,o,5);break;case 6:re=0,$e=null,yi(t,e,o,6);break;case 8:Dr(),ve=6;break t;default:throw Error(l(462))}}A1();break}catch(tt){gf(t,tt)}while(!0);return Dn=Ea=null,L.H=a,L.A=i,se=n,Pt!==null?0:(pe=null,_t=0,qo(),ve)}function A1(){for(;Pt!==null&&!y();)yf(Pt)}function yf(t){var e=Fd(t.alternate,t,Fn);t.memoizedProps=t.pendingProps,e===null?vl(t):Pt=e}function wf(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Nd(n,e,e.pendingProps,e.type,void 0,_t);break;case 11:e=Nd(n,e,e.pendingProps,e.type.render,e.ref,_t);break;case 5:Is(e);default:Xd(n,e),e=Pt=xu(e,Fn),e=Fd(n,e,Fn)}t.memoizedProps=t.pendingProps,e===null?vl(t):Pt=e}function yi(t,e,n,a){Dn=Ea=null,Is(e),ci=null,Qi=0;var i=e.return;try{if(u1(t,i,e,n,_t)){ve=1,ll(t,sn(n,t.current)),Pt=null;return}}catch(o){if(i!==null)throw Pt=i,o;ve=1,ll(t,sn(n,t.current)),Pt=null;return}e.flags&32768?(ne||a===1?t=!0:gi||(_t&536870912)!==0?t=!1:(sa=t=!0,(a===2||a===9||a===3||a===6)&&(a=We.current,a!==null&&a.tag===13&&(a.flags|=16384))),Af(e,t)):vl(e)}function vl(t){var e=t;do{if((e.flags&32768)!==0){Af(e,sa);return}t=e.return;var n=p1(e.alternate,e,Fn);if(n!==null){Pt=n;return}if(e=e.sibling,e!==null){Pt=e;return}Pt=e=t}while(e!==null);ve===0&&(ve=5)}function Af(t,e){do{var n=h1(t.alternate,t);if(n!==null){n.flags&=32767,Pt=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){Pt=t;return}Pt=t=n}while(t!==null);ve=6,Pt=null}function Mf(t,e,n,a,i,o,r,f,C){t.cancelPendingCommit=null;do yl();while(Ee!==0);if((se&6)!==0)throw Error(l(327));if(e!==null){if(e===t.current)throw Error(l(177));if(o=e.lanes|e.childLanes,o|=As,Wl(t,n,o,r,f,C),t===pe&&(Pt=pe=null,_t=0),xi=e,ua=t,Gn=n,Cr=o,Br=i,ff=a,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,E1(nt,function(){return Tf(),null})):(t.callbackNode=null,t.callbackPriority=0),a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=L.T,L.T=null,i=_.p,_.p=2,r=se,se|=4;try{m1(t,e,n)}finally{se=r,_.p=i,L.T=a}}Ee=1,Sf(),kf(),Ef()}}function Sf(){if(Ee===1){Ee=0;var t=ua,e=xi,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=L.T,L.T=null;var a=_.p;_.p=2;var i=se;se|=4;try{af(e,t);var o=Qr,r=cu(t.containerInfo),f=o.focusedElem,C=o.selectionRange;if(r!==f&&f&&f.ownerDocument&&ru(f.ownerDocument.documentElement,f)){if(C!==null&&bs(f)){var G=C.start,tt=C.end;if(tt===void 0&&(tt=G),"selectionStart"in f)f.selectionStart=G,f.selectionEnd=Math.min(tt,f.value.length);else{var ut=f.ownerDocument||document,X=ut&&ut.defaultView||window;if(X.getSelection){var I=X.getSelection(),Ht=f.textContent.length,Xt=Math.min(C.start,Ht),fe=C.end===void 0?Xt:Math.min(C.end,Ht);!I.extend&&Xt>fe&&(r=fe,fe=Xt,Xt=r);var R=su(f,Xt),D=su(f,fe);if(R&&D&&(I.rangeCount!==1||I.anchorNode!==R.node||I.anchorOffset!==R.offset||I.focusNode!==D.node||I.focusOffset!==D.offset)){var Y=ut.createRange();Y.setStart(R.node,R.offset),I.removeAllRanges(),Xt>fe?(I.addRange(Y),I.extend(D.node,D.offset)):(Y.setEnd(D.node,D.offset),I.addRange(Y))}}}}for(ut=[],I=f;I=I.parentNode;)I.nodeType===1&&ut.push({element:I,left:I.scrollLeft,top:I.scrollTop});for(typeof f.focus=="function"&&f.focus(),f=0;f<ut.length;f++){var ot=ut[f];ot.element.scrollLeft=ot.left,ot.element.scrollTop=ot.top}}jl=!!Xr,Qr=Xr=null}finally{se=i,_.p=a,L.T=n}}t.current=e,Ee=2}}function kf(){if(Ee===2){Ee=0;var t=ua,e=xi,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=L.T,L.T=null;var a=_.p;_.p=2;var i=se;se|=4;try{$d(t,e.alternate,e)}finally{se=i,_.p=a,L.T=n}}Ee=3}}function Ef(){if(Ee===4||Ee===3){Ee=0,$();var t=ua,e=xi,n=Gn,a=ff;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Ee=5:(Ee=0,xi=ua=null,Uf(t,t.pendingLanes));var i=t.pendingLanes;if(i===0&&(ca=null),$l(n),e=e.stateNode,At&&typeof At.onCommitFiberRoot=="function")try{At.onCommitFiberRoot(wt,e,void 0,(e.current.flags&128)===128)}catch{}if(a!==null){e=L.T,i=_.p,_.p=2,L.T=null;try{for(var o=t.onRecoverableError,r=0;r<a.length;r++){var f=a[r];o(f.value,{componentStack:f.stack})}}finally{L.T=e,_.p=i}}(Gn&3)!==0&&yl(),Mn(t),i=t.pendingLanes,(n&261930)!==0&&(i&42)!==0?t===jr?co++:(co=0,jr=t):co=0,uo(0)}}function Uf(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Gi(e)))}function yl(){return Sf(),kf(),Ef(),Tf()}function Tf(){if(Ee!==5)return!1;var t=ua,e=Cr;Cr=0;var n=$l(Gn),a=L.T,i=_.p;try{_.p=32>n?32:n,L.T=null,n=Br,Br=null;var o=ua,r=Gn;if(Ee=0,xi=ua=null,Gn=0,(se&6)!==0)throw Error(l(331));var f=se;if(se|=4,cf(o.current),lf(o,o.current,r,n),se=f,uo(0,!1),At&&typeof At.onPostCommitFiberRoot=="function")try{At.onPostCommitFiberRoot(wt,o)}catch{}return!0}finally{_.p=i,L.T=a,Uf(t,e)}}function zf(t,e,n){e=sn(n,e),e=ur(t.stateNode,e,2),t=aa(t,e,2),t!==null&&(vn(t,2),Mn(t))}function ce(t,e,n){if(t.tag===3)zf(t,t,n);else for(;e!==null;){if(e.tag===3){zf(e,t,n);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ca===null||!ca.has(a))){t=sn(n,t),n=zd(2),a=aa(e,n,2),a!==null&&(Cd(n,a,e,t),vn(a,2),Mn(a));break}}e=e.return}}function Hr(t,e,n){var a=t.pingCache;if(a===null){a=t.pingCache=new x1;var i=new Set;a.set(e,i)}else i=a.get(e),i===void 0&&(i=new Set,a.set(e,i));i.has(n)||(Ur=!0,i.add(n),t=M1.bind(null,t,e,n),e.then(t,t))}function M1(t,e,n){var a=t.pingCache;a!==null&&a.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,pe===t&&(_t&n)===n&&(ve===4||ve===3&&(_t&62914560)===_t&&300>w()-hl?(se&2)===0&&vi(t,0):Tr|=n,bi===_t&&(bi=0)),Mn(t)}function Cf(t,e){e===0&&(e=Ke()),t=Ma(t,e),t!==null&&(vn(t,e),Mn(t))}function S1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Cf(t,n)}function k1(t,e){var n=0;switch(t.tag){case 31:case 13:var a=t.stateNode,i=t.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(l(314))}a!==null&&a.delete(e),Cf(t,n)}function E1(t,e){return st(t,e)}var wl=null,wi=null,Rr=!1,Al=!1,Nr=!1,fa=0;function Mn(t){t!==wi&&t.next===null&&(wi===null?wl=wi=t:wi=wi.next=t),Al=!0,Rr||(Rr=!0,T1())}function uo(t,e){if(!Nr&&Al){Nr=!0;do for(var n=!1,a=wl;a!==null;){if(t!==0){var i=a.pendingLanes;if(i===0)var o=0;else{var r=a.suspendedLanes,f=a.pingedLanes;o=(1<<31-gt(42|t)+1)-1,o&=i&~(r&~f),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,Lf(a,o))}else o=_t,o=he(a,a===pe?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||ee(a,o)||(n=!0,Lf(a,o));a=a.next}while(n);Nr=!1}}function U1(){Bf()}function Bf(){Al=Rr=!1;var t=0;fa!==0&&q1()&&(t=fa);for(var e=w(),n=null,a=wl;a!==null;){var i=a.next,o=jf(a,e);o===0?(a.next=null,n===null?wl=i:n.next=i,i===null&&(wi=n)):(n=a,(t!==0||(o&3)!==0)&&(Al=!0)),a=i}Ee!==0&&Ee!==5||uo(t),fa!==0&&(fa=0)}function jf(t,e){for(var n=t.suspendedLanes,a=t.pingedLanes,i=t.expirationTimes,o=t.pendingLanes&-62914561;0<o;){var r=31-gt(o),f=1<<r,C=i[r];C===-1?((f&n)===0||(f&a)!==0)&&(i[r]=Ne(f,e)):C<=e&&(t.expiredLanes|=f),o&=~f}if(e=pe,n=_t,n=he(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,n===0||t===e&&(re===2||re===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&mt(a),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||ee(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(a!==null&&mt(a),$l(n)){case 2:case 8:n=K;break;case 32:n=nt;break;case 268435456:n=P;break;default:n=nt}return a=Df.bind(null,t),n=st(n,a),t.callbackPriority=e,t.callbackNode=n,e}return a!==null&&a!==null&&mt(a),t.callbackPriority=2,t.callbackNode=null,2}function Df(t,e){if(Ee!==0&&Ee!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(yl()&&t.callbackNode!==n)return null;var a=_t;return a=he(t,t===pe?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(hf(t,a,e),jf(t,w()),t.callbackNode!=null&&t.callbackNode===n?Df.bind(null,t):null)}function Lf(t,e){if(yl())return null;hf(t,e,!0)}function T1(){Z1(function(){(se&6)!==0?st(V,U1):Bf()})}function qr(){if(fa===0){var t=li;t===0&&(t=Tt,Tt<<=1,(Tt&261888)===0&&(Tt=256)),fa=t}return fa}function Hf(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Co(""+t)}function Rf(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function z1(t,e,n,a,i){if(e==="submit"&&n&&n.stateNode===i){var o=Hf((i[Ze]||null).action),r=a.submitter;r&&(e=(e=r[Ze]||null)?Hf(e.formAction):r.getAttribute("formAction"),e!==null&&(o=e,r=null));var f=new Lo("action","action",null,a,i);t.push({event:f,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(fa!==0){var C=r?Rf(i,r):new FormData(i);ir(n,{pending:!0,data:C,method:i.method,action:o},null,C)}}else typeof o=="function"&&(f.preventDefault(),C=r?Rf(i,r):new FormData(i),ir(n,{pending:!0,data:C,method:i.method,action:o},o,C))},currentTarget:i}]})}}for(var Or=0;Or<ws.length;Or++){var Zr=ws[Or],C1=Zr.toLowerCase(),B1=Zr[0].toUpperCase()+Zr.slice(1);gn(C1,"on"+B1)}gn(fu,"onAnimationEnd"),gn(pu,"onAnimationIteration"),gn(hu,"onAnimationStart"),gn("dblclick","onDoubleClick"),gn("focusin","onFocus"),gn("focusout","onBlur"),gn(K0,"onTransitionRun"),gn(J0,"onTransitionStart"),gn(I0,"onTransitionCancel"),gn(mu,"onTransitionEnd"),Qa("onMouseEnter",["mouseout","mouseover"]),Qa("onMouseLeave",["mouseout","mouseover"]),Qa("onPointerEnter",["pointerout","pointerover"]),Qa("onPointerLeave",["pointerout","pointerover"]),va("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),va("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),va("onBeforeInput",["compositionend","keypress","textInput","paste"]),va("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),va("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),va("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var fo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),j1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fo));function Nf(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var a=t[n],i=a.event;a=a.listeners;t:{var o=void 0;if(e)for(var r=a.length-1;0<=r;r--){var f=a[r],C=f.instance,G=f.currentTarget;if(f=f.listener,C!==o&&i.isPropagationStopped())break t;o=f,i.currentTarget=G;try{o(i)}catch(tt){No(tt)}i.currentTarget=null,o=C}else for(r=0;r<a.length;r++){if(f=a[r],C=f.instance,G=f.currentTarget,f=f.listener,C!==o&&i.isPropagationStopped())break t;o=f,i.currentTarget=G;try{o(i)}catch(tt){No(tt)}i.currentTarget=null,o=C}}}}function $t(t,e){var n=e[_l];n===void 0&&(n=e[_l]=new Set);var a=t+"__bubble";n.has(a)||(qf(e,t,2,!1),n.add(a))}function Vr(t,e,n){var a=0;e&&(a|=4),qf(n,t,a,e)}var Ml="_reactListening"+Math.random().toString(36).slice(2);function Yr(t){if(!t[Ml]){t[Ml]=!0,Cc.forEach(function(n){n!=="selectionchange"&&(j1.has(n)||Vr(n,!1,t),Vr(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ml]||(e[Ml]=!0,Vr("selectionchange",!1,e))}}function qf(t,e,n,a){switch(pp(e)){case 2:var i=lh;break;case 8:i=sh;break;default:i=ac}n=i.bind(null,e,n,t),i=void 0,!rs||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),a?i!==void 0?t.addEventListener(e,n,{capture:!0,passive:i}):t.addEventListener(e,n,!0):i!==void 0?t.addEventListener(e,n,{passive:i}):t.addEventListener(e,n,!1)}function Fr(t,e,n,a,i){var o=a;if((e&1)===0&&(e&2)===0&&a!==null)t:for(;;){if(a===null)return;var r=a.tag;if(r===3||r===4){var f=a.stateNode.containerInfo;if(f===i)break;if(r===4)for(r=a.return;r!==null;){var C=r.tag;if((C===3||C===4)&&r.stateNode.containerInfo===i)return;r=r.return}for(;f!==null;){if(r=Fa(f),r===null)return;if(C=r.tag,C===5||C===6||C===26||C===27){a=o=r;continue t}f=f.parentNode}}a=a.return}Yc(function(){var G=o,tt=ls(n),ut=[];t:{var X=gu.get(t);if(X!==void 0){var I=Lo,Ht=t;switch(t){case"keypress":if(jo(n)===0)break t;case"keydown":case"keyup":I=k0;break;case"focusin":Ht="focus",I=fs;break;case"focusout":Ht="blur",I=fs;break;case"beforeblur":case"afterblur":I=fs;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":I=Xc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":I=p0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":I=T0;break;case fu:case pu:case hu:I=g0;break;case mu:I=C0;break;case"scroll":case"scrollend":I=d0;break;case"wheel":I=j0;break;case"copy":case"cut":case"paste":I=x0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":I=Kc;break;case"toggle":case"beforetoggle":I=L0}var Xt=(e&4)!==0,fe=!Xt&&(t==="scroll"||t==="scrollend"),R=Xt?X!==null?X+"Capture":null:X;Xt=[];for(var D=G,Y;D!==null;){var ot=D;if(Y=ot.stateNode,ot=ot.tag,ot!==5&&ot!==26&&ot!==27||Y===null||R===null||(ot=Di(D,R),ot!=null&&Xt.push(po(D,ot,Y))),fe)break;D=D.return}0<Xt.length&&(X=new I(X,Ht,null,n,tt),ut.push({event:X,listeners:Xt}))}}if((e&7)===0){t:{if(X=t==="mouseover"||t==="pointerover",I=t==="mouseout"||t==="pointerout",X&&n!==os&&(Ht=n.relatedTarget||n.fromElement)&&(Fa(Ht)||Ht[Ya]))break t;if((I||X)&&(X=tt.window===tt?tt:(X=tt.ownerDocument)?X.defaultView||X.parentWindow:window,I?(Ht=n.relatedTarget||n.toElement,I=G,Ht=Ht?Fa(Ht):null,Ht!==null&&(fe=g(Ht),Xt=Ht.tag,Ht!==fe||Xt!==5&&Xt!==27&&Xt!==6)&&(Ht=null)):(I=null,Ht=G),I!==Ht)){if(Xt=Xc,ot="onMouseLeave",R="onMouseEnter",D="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=Kc,ot="onPointerLeave",R="onPointerEnter",D="pointer"),fe=I==null?X:ji(I),Y=Ht==null?X:ji(Ht),X=new Xt(ot,D+"leave",I,n,tt),X.target=fe,X.relatedTarget=Y,ot=null,Fa(tt)===G&&(Xt=new Xt(R,D+"enter",Ht,n,tt),Xt.target=Y,Xt.relatedTarget=fe,ot=Xt),fe=ot,I&&Ht)e:{for(Xt=D1,R=I,D=Ht,Y=0,ot=R;ot;ot=Xt(ot))Y++;ot=0;for(var Ft=D;Ft;Ft=Xt(Ft))ot++;for(;0<Y-ot;)R=Xt(R),Y--;for(;0<ot-Y;)D=Xt(D),ot--;for(;Y--;){if(R===D||D!==null&&R===D.alternate){Xt=R;break e}R=Xt(R),D=Xt(D)}Xt=null}else Xt=null;I!==null&&Of(ut,X,I,Xt,!1),Ht!==null&&fe!==null&&Of(ut,fe,Ht,Xt,!0)}}t:{if(X=G?ji(G):window,I=X.nodeName&&X.nodeName.toLowerCase(),I==="select"||I==="input"&&X.type==="file")var ie=eu;else if(_c(X))if(nu)ie=G0;else{ie=Y0;var Nt=V0}else I=X.nodeName,!I||I.toLowerCase()!=="input"||X.type!=="checkbox"&&X.type!=="radio"?G&&is(G.elementType)&&(ie=eu):ie=F0;if(ie&&(ie=ie(t,G))){tu(ut,ie,n,tt);break t}Nt&&Nt(t,X,G),t==="focusout"&&G&&X.type==="number"&&G.memoizedProps.value!=null&&as(X,"number",X.value)}switch(Nt=G?ji(G):window,t){case"focusin":(_c(Nt)||Nt.contentEditable==="true")&&($a=Nt,xs=G,Vi=null);break;case"focusout":Vi=xs=$a=null;break;case"mousedown":vs=!0;break;case"contextmenu":case"mouseup":case"dragend":vs=!1,uu(ut,n,tt);break;case"selectionchange":if(Q0)break;case"keydown":case"keyup":uu(ut,n,tt)}var Wt;if(hs)t:{switch(t){case"compositionstart":var te="onCompositionStart";break t;case"compositionend":te="onCompositionEnd";break t;case"compositionupdate":te="onCompositionUpdate";break t}te=void 0}else Pa?Pc(t,n)&&(te="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(te="onCompositionStart");te&&(Jc&&n.locale!=="ko"&&(Pa||te!=="onCompositionStart"?te==="onCompositionEnd"&&Pa&&(Wt=Fc()):(Wn=tt,cs="value"in Wn?Wn.value:Wn.textContent,Pa=!0)),Nt=Sl(G,te),0<Nt.length&&(te=new Qc(te,t,null,n,tt),ut.push({event:te,listeners:Nt}),Wt?te.data=Wt:(Wt=$c(n),Wt!==null&&(te.data=Wt)))),(Wt=R0?N0(t,n):q0(t,n))&&(te=Sl(G,"onBeforeInput"),0<te.length&&(Nt=new Qc("onBeforeInput","beforeinput",null,n,tt),ut.push({event:Nt,listeners:te}),Nt.data=Wt)),z1(ut,t,G,n,tt)}Nf(ut,e)})}function po(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Sl(t,e){for(var n=e+"Capture",a=[];t!==null;){var i=t,o=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||o===null||(i=Di(t,n),i!=null&&a.unshift(po(t,i,o)),i=Di(t,e),i!=null&&a.push(po(t,i,o))),t.tag===3)return a;t=t.return}return[]}function D1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Of(t,e,n,a,i){for(var o=e._reactName,r=[];n!==null&&n!==a;){var f=n,C=f.alternate,G=f.stateNode;if(f=f.tag,C!==null&&C===a)break;f!==5&&f!==26&&f!==27||G===null||(C=G,i?(G=Di(n,o),G!=null&&r.unshift(po(n,G,C))):i||(G=Di(n,o),G!=null&&r.push(po(n,G,C)))),n=n.return}r.length!==0&&t.push({event:e,listeners:r})}var L1=/\r\n?/g,H1=/\u0000|\uFFFD/g;function Zf(t){return(typeof t=="string"?t:""+t).replace(L1,`
`).replace(H1,"")}function Vf(t,e){return e=Zf(e),Zf(t)===e}function de(t,e,n,a,i,o){switch(n){case"children":typeof a=="string"?e==="body"||e==="textarea"&&a===""||Ja(t,a):(typeof a=="number"||typeof a=="bigint")&&e!=="body"&&Ja(t,""+a);break;case"className":To(t,"class",a);break;case"tabIndex":To(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":To(t,n,a);break;case"style":Zc(t,a,o);break;case"data":if(e!=="object"){To(t,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=Co(""+a),t.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(e!=="input"&&de(t,e,"name",i.name,i,null),de(t,e,"formEncType",i.formEncType,i,null),de(t,e,"formMethod",i.formMethod,i,null),de(t,e,"formTarget",i.formTarget,i,null)):(de(t,e,"encType",i.encType,i,null),de(t,e,"method",i.method,i,null),de(t,e,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=Co(""+a),t.setAttribute(n,a);break;case"onClick":a!=null&&(t.onclick=zn);break;case"onScroll":a!=null&&$t("scroll",t);break;case"onScrollEnd":a!=null&&$t("scrollend",t);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(l(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(l(60));t.innerHTML=n}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}n=Co(""+a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,""+a):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":a===!0?t.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(n,a):t.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(n):t.setAttribute(n,a);break;case"popover":$t("beforetoggle",t),$t("toggle",t),Uo(t,"popover",a);break;case"xlinkActuate":Tn(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Tn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Tn(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Tn(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Tn(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Tn(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Tn(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Tn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Tn(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":Uo(t,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=c0.get(n)||n,Uo(t,n,a))}}function Gr(t,e,n,a,i,o){switch(n){case"style":Zc(t,a,o);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(l(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(l(60));t.innerHTML=n}}break;case"children":typeof a=="string"?Ja(t,a):(typeof a=="number"||typeof a=="bigint")&&Ja(t,""+a);break;case"onScroll":a!=null&&$t("scroll",t);break;case"onScrollEnd":a!=null&&$t("scrollend",t);break;case"onClick":a!=null&&(t.onclick=zn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Bc.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),e=n.slice(2,i?n.length-7:void 0),o=t[Ze]||null,o=o!=null?o[n]:null,typeof o=="function"&&t.removeEventListener(e,o,i),typeof a=="function")){typeof o!="function"&&o!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,a,i);break t}n in t?t[n]=a:a===!0?t.setAttribute(n,""):Uo(t,n,a)}}}function Le(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$t("error",t),$t("load",t);var a=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var r=n[o];if(r!=null)switch(o){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(l(137,e));default:de(t,e,o,r,n,null)}}i&&de(t,e,"srcSet",n.srcSet,n,null),a&&de(t,e,"src",n.src,n,null);return;case"input":$t("invalid",t);var f=o=r=i=null,C=null,G=null;for(a in n)if(n.hasOwnProperty(a)){var tt=n[a];if(tt!=null)switch(a){case"name":i=tt;break;case"type":r=tt;break;case"checked":C=tt;break;case"defaultChecked":G=tt;break;case"value":o=tt;break;case"defaultValue":f=tt;break;case"children":case"dangerouslySetInnerHTML":if(tt!=null)throw Error(l(137,e));break;default:de(t,e,a,tt,n,null)}}Rc(t,o,f,C,G,r,i,!1);return;case"select":$t("invalid",t),a=r=o=null;for(i in n)if(n.hasOwnProperty(i)&&(f=n[i],f!=null))switch(i){case"value":o=f;break;case"defaultValue":r=f;break;case"multiple":a=f;default:de(t,e,i,f,n,null)}e=o,n=r,t.multiple=!!a,e!=null?Ka(t,!!a,e,!1):n!=null&&Ka(t,!!a,n,!0);return;case"textarea":$t("invalid",t),o=i=a=null;for(r in n)if(n.hasOwnProperty(r)&&(f=n[r],f!=null))switch(r){case"value":a=f;break;case"defaultValue":i=f;break;case"children":o=f;break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(l(91));break;default:de(t,e,r,f,n,null)}qc(t,a,i,o);return;case"option":for(C in n)if(n.hasOwnProperty(C)&&(a=n[C],a!=null))switch(C){case"selected":t.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:de(t,e,C,a,n,null)}return;case"dialog":$t("beforetoggle",t),$t("toggle",t),$t("cancel",t),$t("close",t);break;case"iframe":case"object":$t("load",t);break;case"video":case"audio":for(a=0;a<fo.length;a++)$t(fo[a],t);break;case"image":$t("error",t),$t("load",t);break;case"details":$t("toggle",t);break;case"embed":case"source":case"link":$t("error",t),$t("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(G in n)if(n.hasOwnProperty(G)&&(a=n[G],a!=null))switch(G){case"children":case"dangerouslySetInnerHTML":throw Error(l(137,e));default:de(t,e,G,a,n,null)}return;default:if(is(e)){for(tt in n)n.hasOwnProperty(tt)&&(a=n[tt],a!==void 0&&Gr(t,e,tt,a,n,void 0));return}}for(f in n)n.hasOwnProperty(f)&&(a=n[f],a!=null&&de(t,e,f,a,n,null))}function R1(t,e,n,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,o=null,r=null,f=null,C=null,G=null,tt=null;for(I in n){var ut=n[I];if(n.hasOwnProperty(I)&&ut!=null)switch(I){case"checked":break;case"value":break;case"defaultValue":C=ut;default:a.hasOwnProperty(I)||de(t,e,I,null,a,ut)}}for(var X in a){var I=a[X];if(ut=n[X],a.hasOwnProperty(X)&&(I!=null||ut!=null))switch(X){case"type":o=I;break;case"name":i=I;break;case"checked":G=I;break;case"defaultChecked":tt=I;break;case"value":r=I;break;case"defaultValue":f=I;break;case"children":case"dangerouslySetInnerHTML":if(I!=null)throw Error(l(137,e));break;default:I!==ut&&de(t,e,X,I,a,ut)}}ns(t,r,f,C,G,tt,o,i);return;case"select":I=r=f=X=null;for(o in n)if(C=n[o],n.hasOwnProperty(o)&&C!=null)switch(o){case"value":break;case"multiple":I=C;default:a.hasOwnProperty(o)||de(t,e,o,null,a,C)}for(i in a)if(o=a[i],C=n[i],a.hasOwnProperty(i)&&(o!=null||C!=null))switch(i){case"value":X=o;break;case"defaultValue":f=o;break;case"multiple":r=o;default:o!==C&&de(t,e,i,o,a,C)}e=f,n=r,a=I,X!=null?Ka(t,!!n,X,!1):!!a!=!!n&&(e!=null?Ka(t,!!n,e,!0):Ka(t,!!n,n?[]:"",!1));return;case"textarea":I=X=null;for(f in n)if(i=n[f],n.hasOwnProperty(f)&&i!=null&&!a.hasOwnProperty(f))switch(f){case"value":break;case"children":break;default:de(t,e,f,null,a,i)}for(r in a)if(i=a[r],o=n[r],a.hasOwnProperty(r)&&(i!=null||o!=null))switch(r){case"value":X=i;break;case"defaultValue":I=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(l(91));break;default:i!==o&&de(t,e,r,i,a,o)}Nc(t,X,I);return;case"option":for(var Ht in n)if(X=n[Ht],n.hasOwnProperty(Ht)&&X!=null&&!a.hasOwnProperty(Ht))switch(Ht){case"selected":t.selected=!1;break;default:de(t,e,Ht,null,a,X)}for(C in a)if(X=a[C],I=n[C],a.hasOwnProperty(C)&&X!==I&&(X!=null||I!=null))switch(C){case"selected":t.selected=X&&typeof X!="function"&&typeof X!="symbol";break;default:de(t,e,C,X,a,I)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in n)X=n[Xt],n.hasOwnProperty(Xt)&&X!=null&&!a.hasOwnProperty(Xt)&&de(t,e,Xt,null,a,X);for(G in a)if(X=a[G],I=n[G],a.hasOwnProperty(G)&&X!==I&&(X!=null||I!=null))switch(G){case"children":case"dangerouslySetInnerHTML":if(X!=null)throw Error(l(137,e));break;default:de(t,e,G,X,a,I)}return;default:if(is(e)){for(var fe in n)X=n[fe],n.hasOwnProperty(fe)&&X!==void 0&&!a.hasOwnProperty(fe)&&Gr(t,e,fe,void 0,a,X);for(tt in a)X=a[tt],I=n[tt],!a.hasOwnProperty(tt)||X===I||X===void 0&&I===void 0||Gr(t,e,tt,X,a,I);return}}for(var R in n)X=n[R],n.hasOwnProperty(R)&&X!=null&&!a.hasOwnProperty(R)&&de(t,e,R,null,a,X);for(ut in a)X=a[ut],I=n[ut],!a.hasOwnProperty(ut)||X===I||X==null&&I==null||de(t,e,ut,X,a,I)}function Yf(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function N1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],o=i.transferSize,r=i.initiatorType,f=i.duration;if(o&&f&&Yf(r)){for(r=0,f=i.responseEnd,a+=1;a<n.length;a++){var C=n[a],G=C.startTime;if(G>f)break;var tt=C.transferSize,ut=C.initiatorType;tt&&Yf(ut)&&(C=C.responseEnd,r+=tt*(C<f?1:(f-G)/(C-G)))}if(--a,e+=8*(o+r)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Xr=null,Qr=null;function kl(t){return t.nodeType===9?t:t.ownerDocument}function Ff(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Gf(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Kr(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Jr=null;function q1(){var t=window.event;return t&&t.type==="popstate"?t===Jr?!1:(Jr=t,!0):(Jr=null,!1)}var Xf=typeof setTimeout=="function"?setTimeout:void 0,O1=typeof clearTimeout=="function"?clearTimeout:void 0,Qf=typeof Promise=="function"?Promise:void 0,Z1=typeof queueMicrotask=="function"?queueMicrotask:typeof Qf<"u"?function(t){return Qf.resolve(null).then(t).catch(V1)}:Xf;function V1(t){setTimeout(function(){throw t})}function pa(t){return t==="head"}function Kf(t,e){var n=e,a=0;do{var i=n.nextSibling;if(t.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){t.removeChild(i),ki(e);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")ho(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,ho(n);for(var o=n.firstChild;o;){var r=o.nextSibling,f=o.nodeName;o[Bi]||f==="SCRIPT"||f==="STYLE"||f==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=r}}else n==="body"&&ho(t.ownerDocument.body);n=i}while(n);ki(e)}function Jf(t,e){var n=t;t=0;do{var a=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=a}while(n)}function Ir(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":Ir(n),ts(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function Y1(t,e,n,a){for(;t.nodeType===1;){var i=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[Bi])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(o=t.getAttribute("rel"),o==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(o!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(o=t.getAttribute("src"),(o!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&o&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var o=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===o)return t}else return t;if(t=fn(t.nextSibling),t===null)break}return null}function F1(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=fn(t.nextSibling),t===null))return null;return t}function If(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=fn(t.nextSibling),t===null))return null;return t}function Wr(t){return t.data==="$?"||t.data==="$~"}function Pr(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function G1(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var a=function(){e(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function fn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var $r=null;function Wf(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return fn(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function Pf(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function $f(t,e,n){switch(e=kl(n),t){case"html":if(t=e.documentElement,!t)throw Error(l(452));return t;case"head":if(t=e.head,!t)throw Error(l(453));return t;case"body":if(t=e.body,!t)throw Error(l(454));return t;default:throw Error(l(451))}}function ho(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);ts(t)}var pn=new Map,_f=new Set;function El(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Xn=_.d;_.d={f:X1,r:Q1,D:K1,C:J1,L:I1,m:W1,X:$1,S:P1,M:_1};function X1(){var t=Xn.f(),e=bl();return t||e}function Q1(t){var e=Ga(t);e!==null&&e.tag===5&&e.type==="form"?md(e):Xn.r(t)}var Ai=typeof document>"u"?null:document;function tp(t,e,n){var a=Ai;if(a&&typeof e=="string"&&e){var i=on(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),_f.has(i)||(_f.add(i),t={rel:t,crossOrigin:n,href:e},a.querySelector(i)===null&&(e=a.createElement("link"),Le(e,"link",t),Te(e),a.head.appendChild(e)))}}function K1(t){Xn.D(t),tp("dns-prefetch",t,null)}function J1(t,e){Xn.C(t,e),tp("preconnect",t,e)}function I1(t,e,n){Xn.L(t,e,n);var a=Ai;if(a&&t&&e){var i='link[rel="preload"][as="'+on(e)+'"]';e==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+on(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+on(n.imageSizes)+'"]')):i+='[href="'+on(t)+'"]';var o=i;switch(e){case"style":o=Mi(t);break;case"script":o=Si(t)}pn.has(o)||(t=p({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),pn.set(o,t),a.querySelector(i)!==null||e==="style"&&a.querySelector(mo(o))||e==="script"&&a.querySelector(go(o))||(e=a.createElement("link"),Le(e,"link",t),Te(e),a.head.appendChild(e)))}}function W1(t,e){Xn.m(t,e);var n=Ai;if(n&&t){var a=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+on(a)+'"][href="'+on(t)+'"]',o=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Si(t)}if(!pn.has(o)&&(t=p({rel:"modulepreload",href:t},e),pn.set(o,t),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(go(o)))return}a=n.createElement("link"),Le(a,"link",t),Te(a),n.head.appendChild(a)}}}function P1(t,e,n){Xn.S(t,e,n);var a=Ai;if(a&&t){var i=Xa(a).hoistableStyles,o=Mi(t);e=e||"default";var r=i.get(o);if(!r){var f={loading:0,preload:null};if(r=a.querySelector(mo(o)))f.loading=5;else{t=p({rel:"stylesheet",href:t,"data-precedence":e},n),(n=pn.get(o))&&_r(t,n);var C=r=a.createElement("link");Te(C),Le(C,"link",t),C._p=new Promise(function(G,tt){C.onload=G,C.onerror=tt}),C.addEventListener("load",function(){f.loading|=1}),C.addEventListener("error",function(){f.loading|=2}),f.loading|=4,Ul(r,e,a)}r={type:"stylesheet",instance:r,count:1,state:f},i.set(o,r)}}}function $1(t,e){Xn.X(t,e);var n=Ai;if(n&&t){var a=Xa(n).hoistableScripts,i=Si(t),o=a.get(i);o||(o=n.querySelector(go(i)),o||(t=p({src:t,async:!0},e),(e=pn.get(i))&&tc(t,e),o=n.createElement("script"),Te(o),Le(o,"link",t),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(i,o))}}function _1(t,e){Xn.M(t,e);var n=Ai;if(n&&t){var a=Xa(n).hoistableScripts,i=Si(t),o=a.get(i);o||(o=n.querySelector(go(i)),o||(t=p({src:t,async:!0,type:"module"},e),(e=pn.get(i))&&tc(t,e),o=n.createElement("script"),Te(o),Le(o,"link",t),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(i,o))}}function ep(t,e,n,a){var i=(i=rt.current)?El(i):null;if(!i)throw Error(l(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=Mi(n.href),n=Xa(i).hoistableStyles,a=n.get(e),a||(a={type:"style",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=Mi(n.href);var o=Xa(i).hoistableStyles,r=o.get(t);if(r||(i=i.ownerDocument||i,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(t,r),(o=i.querySelector(mo(t)))&&!o._p&&(r.instance=o,r.state.loading=5),pn.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},pn.set(t,n),o||th(i,t,n,r.state))),e&&a===null)throw Error(l(528,""));return r}if(e&&a!==null)throw Error(l(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Si(n),n=Xa(i).hoistableScripts,a=n.get(e),a||(a={type:"script",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(l(444,t))}}function Mi(t){return'href="'+on(t)+'"'}function mo(t){return'link[rel="stylesheet"]['+t+"]"}function np(t){return p({},t,{"data-precedence":t.precedence,precedence:null})}function th(t,e,n,a){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?a.loading=1:(e=t.createElement("link"),a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2}),Le(e,"link",n),Te(e),t.head.appendChild(e))}function Si(t){return'[src="'+on(t)+'"]'}function go(t){return"script[async]"+t}function ap(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-href~="'+on(n.href)+'"]');if(a)return e.instance=a,Te(a),a;var i=p({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),Te(a),Le(a,"style",i),Ul(a,n.precedence,t),e.instance=a;case"stylesheet":i=Mi(n.href);var o=t.querySelector(mo(i));if(o)return e.state.loading|=4,e.instance=o,Te(o),o;a=np(n),(i=pn.get(i))&&_r(a,i),o=(t.ownerDocument||t).createElement("link"),Te(o);var r=o;return r._p=new Promise(function(f,C){r.onload=f,r.onerror=C}),Le(o,"link",a),e.state.loading|=4,Ul(o,n.precedence,t),e.instance=o;case"script":return o=Si(n.src),(i=t.querySelector(go(o)))?(e.instance=i,Te(i),i):(a=n,(i=pn.get(o))&&(a=p({},n),tc(a,i)),t=t.ownerDocument||t,i=t.createElement("script"),Te(i),Le(i,"link",a),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(l(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,Ul(a,n.precedence,t));return e.instance}function Ul(t,e,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,o=i,r=0;r<a.length;r++){var f=a[r];if(f.dataset.precedence===e)o=f;else if(o!==i)break}o?o.parentNode.insertBefore(t,o.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function _r(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function tc(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Tl=null;function ip(t,e,n){if(Tl===null){var a=new Map,i=Tl=new Map;i.set(n,a)}else i=Tl,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(t))return a;for(a.set(t,null),n=n.getElementsByTagName(t),i=0;i<n.length;i++){var o=n[i];if(!(o[Bi]||o[Ce]||t==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var r=o.getAttribute(e)||"";r=t+r;var f=a.get(r);f?f.push(o):a.set(r,[o])}}return a}function op(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function eh(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function lp(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function nh(t,e,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=Mi(a.href),o=e.querySelector(mo(i));if(o){e=o._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=zl.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=o,Te(o);return}o=e.ownerDocument||e,a=np(a),(i=pn.get(i))&&_r(a,i),o=o.createElement("link"),Te(o);var r=o;r._p=new Promise(function(f,C){r.onload=f,r.onerror=C}),Le(o,"link",a),n.instance=o}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=zl.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var ec=0;function ah(t,e){return t.stylesheets&&t.count===0&&Bl(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var a=setTimeout(function(){if(t.stylesheets&&Bl(t,t.stylesheets),t.unsuspend){var o=t.unsuspend;t.unsuspend=null,o()}},6e4+e);0<t.imgBytes&&ec===0&&(ec=62500*N1());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Bl(t,t.stylesheets),t.unsuspend)){var o=t.unsuspend;t.unsuspend=null,o()}},(t.imgBytes>ec?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function zl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Bl(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var Cl=null;function Bl(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Cl=new Map,e.forEach(ih,t),Cl=null,zl.call(t))}function ih(t,e){if(!(e.state.loading&4)){var n=Cl.get(t);if(n)var a=n.get(null);else{n=new Map,Cl.set(t,n);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<i.length;o++){var r=i[o];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(n.set(r.dataset.precedence,r),a=r)}a&&n.set(null,a)}i=e.instance,r=i.getAttribute("data-precedence"),o=n.get(r)||a,o===a&&n.set(null,i),n.set(r,i),this.count++,a=zl.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),o?o.parentNode.insertBefore(i,o.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var bo={$$typeof:q,Provider:null,Consumer:null,_currentValue:vt,_currentValue2:vt,_threadCount:0};function oh(t,e,n,a,i,o,r,f,C){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=nn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=nn(0),this.hiddenUpdates=nn(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=o,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=C,this.incompleteTransitions=new Map}function sp(t,e,n,a,i,o,r,f,C,G,tt,ut){return t=new oh(t,e,n,r,C,G,tt,ut,f),e=1,o===!0&&(e|=24),o=Ie(3,null,null,e),t.current=o,o.stateNode=t,e=Ls(),e.refCount++,t.pooledCache=e,e.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:e},qs(o),t}function rp(t){return t?(t=ei,t):ei}function cp(t,e,n,a,i,o){i=rp(i),a.context===null?a.context=i:a.pendingContext=i,a=na(e),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=aa(t,a,e),n!==null&&(Qe(n,t,e),Ji(n,t,e))}function up(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function nc(t,e){up(t,e),(t=t.alternate)&&up(t,e)}function dp(t){if(t.tag===13||t.tag===31){var e=Ma(t,67108864);e!==null&&Qe(e,t,67108864),nc(t,67108864)}}function fp(t){if(t.tag===13||t.tag===31){var e=tn();e=Pl(e);var n=Ma(t,e);n!==null&&Qe(n,t,e),nc(t,e)}}var jl=!0;function lh(t,e,n,a){var i=L.T;L.T=null;var o=_.p;try{_.p=2,ac(t,e,n,a)}finally{_.p=o,L.T=i}}function sh(t,e,n,a){var i=L.T;L.T=null;var o=_.p;try{_.p=8,ac(t,e,n,a)}finally{_.p=o,L.T=i}}function ac(t,e,n,a){if(jl){var i=ic(a);if(i===null)Fr(t,e,a,Dl,n),hp(t,a);else if(ch(i,t,e,n,a))a.stopPropagation();else if(hp(t,a),e&4&&-1<rh.indexOf(t)){for(;i!==null;){var o=Ga(i);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var r=le(o.pendingLanes);if(r!==0){var f=o;for(f.pendingLanes|=2,f.entangledLanes|=2;r;){var C=1<<31-gt(r);f.entanglements[1]|=C,r&=~C}Mn(o),(se&6)===0&&(ml=w()+500,uo(0))}}break;case 31:case 13:f=Ma(o,2),f!==null&&Qe(f,o,2),bl(),nc(o,2)}if(o=ic(a),o===null&&Fr(t,e,a,Dl,n),o===i)break;i=o}i!==null&&a.stopPropagation()}else Fr(t,e,a,null,n)}}function ic(t){return t=ls(t),oc(t)}var Dl=null;function oc(t){if(Dl=null,t=Fa(t),t!==null){var e=g(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=v(e),t!==null)return t;t=null}else if(n===31){if(t=S(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Dl=t,null}function pp(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(N()){case V:return 2;case K:return 8;case nt:case U:return 32;case P:return 268435456;default:return 32}default:return 32}}var lc=!1,ha=null,ma=null,ga=null,xo=new Map,vo=new Map,ba=[],rh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function hp(t,e){switch(t){case"focusin":case"focusout":ha=null;break;case"dragenter":case"dragleave":ma=null;break;case"mouseover":case"mouseout":ga=null;break;case"pointerover":case"pointerout":xo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":vo.delete(e.pointerId)}}function yo(t,e,n,a,i,o){return t===null||t.nativeEvent!==o?(t={blockedOn:e,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[i]},e!==null&&(e=Ga(e),e!==null&&dp(e)),t):(t.eventSystemFlags|=a,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function ch(t,e,n,a,i){switch(e){case"focusin":return ha=yo(ha,t,e,n,a,i),!0;case"dragenter":return ma=yo(ma,t,e,n,a,i),!0;case"mouseover":return ga=yo(ga,t,e,n,a,i),!0;case"pointerover":var o=i.pointerId;return xo.set(o,yo(xo.get(o)||null,t,e,n,a,i)),!0;case"gotpointercapture":return o=i.pointerId,vo.set(o,yo(vo.get(o)||null,t,e,n,a,i)),!0}return!1}function mp(t){var e=Fa(t.target);if(e!==null){var n=g(e);if(n!==null){if(e=n.tag,e===13){if(e=v(n),e!==null){t.blockedOn=e,Tc(t.priority,function(){fp(n)});return}}else if(e===31){if(e=S(n),e!==null){t.blockedOn=e,Tc(t.priority,function(){fp(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Ll(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=ic(t.nativeEvent);if(n===null){n=t.nativeEvent;var a=new n.constructor(n.type,n);os=a,n.target.dispatchEvent(a),os=null}else return e=Ga(n),e!==null&&dp(e),t.blockedOn=n,!1;e.shift()}return!0}function gp(t,e,n){Ll(t)&&n.delete(e)}function uh(){lc=!1,ha!==null&&Ll(ha)&&(ha=null),ma!==null&&Ll(ma)&&(ma=null),ga!==null&&Ll(ga)&&(ga=null),xo.forEach(gp),vo.forEach(gp)}function Hl(t,e){t.blockedOn===e&&(t.blockedOn=null,lc||(lc=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,uh)))}var Rl=null;function bp(t){Rl!==t&&(Rl=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Rl===t&&(Rl=null);for(var e=0;e<t.length;e+=3){var n=t[e],a=t[e+1],i=t[e+2];if(typeof a!="function"){if(oc(a||n)===null)continue;break}var o=Ga(n);o!==null&&(t.splice(e,3),e-=3,ir(o,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function ki(t){function e(C){return Hl(C,t)}ha!==null&&Hl(ha,t),ma!==null&&Hl(ma,t),ga!==null&&Hl(ga,t),xo.forEach(e),vo.forEach(e);for(var n=0;n<ba.length;n++){var a=ba[n];a.blockedOn===t&&(a.blockedOn=null)}for(;0<ba.length&&(n=ba[0],n.blockedOn===null);)mp(n),n.blockedOn===null&&ba.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],o=n[a+1],r=i[Ze]||null;if(typeof o=="function")r||bp(n);else if(r){var f=null;if(o&&o.hasAttribute("formAction")){if(i=o,r=o[Ze]||null)f=r.formAction;else if(oc(i)!==null)continue}else f=r.action;typeof f=="function"?n[a+1]=f:(n.splice(a,3),a-=3),bp(n)}}}function xp(){function t(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(r){return i=r})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function sc(t){this._internalRoot=t}Nl.prototype.render=sc.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(l(409));var n=e.current,a=tn();cp(n,a,t,e,null,null)},Nl.prototype.unmount=sc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;cp(t.current,2,null,t,null,null),bl(),e[Ya]=null}};function Nl(t){this._internalRoot=t}Nl.prototype.unstable_scheduleHydration=function(t){if(t){var e=Uc();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ba.length&&e!==0&&e<ba[n].priority;n++);ba.splice(n,0,t),n===0&&mp(t)}};var vp=c.version;if(vp!=="19.2.0")throw Error(l(527,vp,"19.2.0"));_.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(l(188)):(t=Object.keys(t).join(","),Error(l(268,t)));return t=d(e),t=t!==null?h(t):null,t=t===null?null:t.stateNode,t};var dh={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:L,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ql=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ql.isDisabled&&ql.supportsFiber)try{wt=ql.inject(dh),At=ql}catch{}}return Ao.createRoot=function(t,e){if(!m(t))throw Error(l(299));var n=!1,a="",i=kd,o=Ed,r=Ud;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(o=e.onCaughtError),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=sp(t,1,!1,null,null,n,a,null,i,o,r,xp),t[Ya]=e.current,Yr(t),new sc(e)},Ao.hydrateRoot=function(t,e,n){if(!m(t))throw Error(l(299));var a=!1,i="",o=kd,r=Ed,f=Ud,C=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(r=n.onCaughtError),n.onRecoverableError!==void 0&&(f=n.onRecoverableError),n.formState!==void 0&&(C=n.formState)),e=sp(t,1,!0,e,n??null,a,i,C,o,r,f,xp),e.context=rp(null),n=e.current,a=tn(),a=Pl(a),i=na(a),i.callback=null,aa(n,i,a),n=a,e.current.lanes=n,vn(e,n),Mn(e),t[Ya]=e.current,Yr(t),new Nl(e)},Ao.version="19.2.0",Ao}var zp;function Ah(){if(zp)return uc.exports;zp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(c){console.error(c)}}return s(),uc.exports=wh(),uc.exports}var Mh=Ah(),Sc=Xp();const Sh=T.createContext({color:"currentColor",size:"1em",weight:"regular",mirrored:!1}),zi=T.forwardRef((s,c)=>{const{alt:u,color:l,size:m,weight:g,mirrored:v,children:S,weights:x,...d}=s,{color:h="currentColor",size:p,weight:z="regular",mirrored:j=!1,...k}=T.useContext(Sh);return T.createElement("svg",{ref:c,xmlns:"http://www.w3.org/2000/svg",width:m??p,height:m??p,fill:l??h,viewBox:"0 0 256 256",transform:v||j?"scale(-1, 1)":void 0,...k,...d},!!u&&T.createElement("title",null,u),S,x.get(g??z))});zi.displayName="IconBase";const kh=new Map([["bold",T.createElement(T.Fragment,null,T.createElement("path",{d:"M116,36V20a12,12,0,0,1,24,0V36a12,12,0,0,1-24,0Zm80,92a68,68,0,1,1-68-68A68.07,68.07,0,0,1,196,128Zm-24,0a44,44,0,1,0-44,44A44.05,44.05,0,0,0,172,128ZM51.51,68.49a12,12,0,1,0,17-17l-12-12a12,12,0,0,0-17,17Zm0,119-12,12a12,12,0,0,0,17,17l12-12a12,12,0,1,0-17-17ZM196,72a12,12,0,0,0,8.49-3.51l12-12a12,12,0,0,0-17-17l-12,12A12,12,0,0,0,196,72Zm8.49,115.51a12,12,0,0,0-17,17l12,12a12,12,0,0,0,17-17ZM48,128a12,12,0,0,0-12-12H20a12,12,0,0,0,0,24H36A12,12,0,0,0,48,128Zm80,80a12,12,0,0,0-12,12v16a12,12,0,0,0,24,0V220A12,12,0,0,0,128,208Zm108-92H220a12,12,0,0,0,0,24h16a12,12,0,0,0,0-24Z"}))],["duotone",T.createElement(T.Fragment,null,T.createElement("path",{d:"M184,128a56,56,0,1,1-56-56A56,56,0,0,1,184,128Z",opacity:"0.2"}),T.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["fill",T.createElement(T.Fragment,null,T.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["light",T.createElement(T.Fragment,null,T.createElement("path",{d:"M122,40V16a6,6,0,0,1,12,0V40a6,6,0,0,1-12,0Zm68,88a62,62,0,1,1-62-62A62.07,62.07,0,0,1,190,128Zm-12,0a50,50,0,1,0-50,50A50.06,50.06,0,0,0,178,128ZM59.76,68.24a6,6,0,1,0,8.48-8.48l-16-16a6,6,0,0,0-8.48,8.48Zm0,119.52-16,16a6,6,0,1,0,8.48,8.48l16-16a6,6,0,1,0-8.48-8.48ZM192,70a6,6,0,0,0,4.24-1.76l16-16a6,6,0,0,0-8.48-8.48l-16,16A6,6,0,0,0,192,70Zm4.24,117.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48-8.48ZM46,128a6,6,0,0,0-6-6H16a6,6,0,0,0,0,12H40A6,6,0,0,0,46,128Zm82,82a6,6,0,0,0-6,6v24a6,6,0,0,0,12,0V216A6,6,0,0,0,128,210Zm112-88H216a6,6,0,0,0,0,12h24a6,6,0,0,0,0-12Z"}))],["regular",T.createElement(T.Fragment,null,T.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["thin",T.createElement(T.Fragment,null,T.createElement("path",{d:"M124,40V16a4,4,0,0,1,8,0V40a4,4,0,0,1-8,0Zm64,88a60,60,0,1,1-60-60A60.07,60.07,0,0,1,188,128Zm-8,0a52,52,0,1,0-52,52A52.06,52.06,0,0,0,180,128ZM61.17,66.83a4,4,0,0,0,5.66-5.66l-16-16a4,4,0,0,0-5.66,5.66Zm0,122.34-16,16a4,4,0,0,0,5.66,5.66l16-16a4,4,0,0,0-5.66-5.66ZM192,68a4,4,0,0,0,2.83-1.17l16-16a4,4,0,1,0-5.66-5.66l-16,16A4,4,0,0,0,192,68Zm2.83,121.17a4,4,0,0,0-5.66,5.66l16,16a4,4,0,0,0,5.66-5.66ZM40,124H16a4,4,0,0,0,0,8H40a4,4,0,0,0,0-8Zm88,88a4,4,0,0,0-4,4v24a4,4,0,0,0,8,0V216A4,4,0,0,0,128,212Zm112-88H216a4,4,0,0,0,0,8h24a4,4,0,0,0,0-8Z"}))]]),Qp=T.forwardRef((s,c)=>T.createElement(zi,{ref:c,...s,weights:kh}));Qp.displayName="SunIcon";const Eh=new Map([["bold",T.createElement(T.Fragment,null,T.createElement("path",{d:"M236.37,139.4a12,12,0,0,0-12-3A84.07,84.07,0,0,1,119.6,31.59a12,12,0,0,0-15-15A108.86,108.86,0,0,0,49.69,55.07,108,108,0,0,0,136,228a107.09,107.09,0,0,0,64.93-21.69,108.86,108.86,0,0,0,38.44-54.94A12,12,0,0,0,236.37,139.4Zm-49.88,47.74A84,84,0,0,1,68.86,69.51,84.93,84.93,0,0,1,92.27,48.29Q92,52.13,92,56A108.12,108.12,0,0,0,200,164q3.87,0,7.71-.27A84.79,84.79,0,0,1,186.49,187.14Z"}))],["duotone",T.createElement(T.Fragment,null,T.createElement("path",{d:"M227.89,147.89A96,96,0,1,1,108.11,28.11,96.09,96.09,0,0,0,227.89,147.89Z",opacity:"0.2"}),T.createElement("path",{d:"M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"}))],["fill",T.createElement(T.Fragment,null,T.createElement("path",{d:"M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"}))],["light",T.createElement(T.Fragment,null,T.createElement("path",{d:"M232.13,143.64a6,6,0,0,0-6-1.49A90.07,90.07,0,0,1,113.86,29.85a6,6,0,0,0-7.49-7.48A102.88,102.88,0,0,0,54.48,58.68,102,102,0,0,0,197.32,201.52a102.88,102.88,0,0,0,36.31-51.89A6,6,0,0,0,232.13,143.64Zm-42,48.29a90,90,0,0,1-126-126A90.9,90.9,0,0,1,99.65,37.66,102.06,102.06,0,0,0,218.34,156.35,90.9,90.9,0,0,1,190.1,191.93Z"}))],["regular",T.createElement(T.Fragment,null,T.createElement("path",{d:"M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"}))],["thin",T.createElement(T.Fragment,null,T.createElement("path",{d:"M230.72,145.06a4,4,0,0,0-4-1A92.08,92.08,0,0,1,111.94,29.27a4,4,0,0,0-5-5A100.78,100.78,0,0,0,56.08,59.88a100,100,0,0,0,140,140,100.78,100.78,0,0,0,35.59-50.87A4,4,0,0,0,230.72,145.06ZM191.3,193.53A92,92,0,0,1,62.47,64.7a93,93,0,0,1,39.88-30.35,100.09,100.09,0,0,0,119.3,119.3A93,93,0,0,1,191.3,193.53Z"}))]]),Kp=T.forwardRef((s,c)=>T.createElement(zi,{ref:c,...s,weights:Eh}));Kp.displayName="MoonIcon";const Uh=new Map([["bold",T.createElement(T.Fragment,null,T.createElement("path",{d:"M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM193.15,68,128,127.72,62.85,68ZM44,188V83.28l75.89,69.57a12,12,0,0,0,16.22,0L212,83.28V188Z"}))],["duotone",T.createElement(T.Fragment,null,T.createElement("path",{d:"M224,56l-96,88L32,56Z",opacity:"0.2"}),T.createElement("path",{d:"M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"}))],["fill",T.createElement(T.Fragment,null,T.createElement("path",{d:"M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-8,144H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"}))],["light",T.createElement(T.Fragment,null,T.createElement("path",{d:"M224,50H32a6,6,0,0,0-6,6V192a14,14,0,0,0,14,14H216a14,14,0,0,0,14-14V56A6,6,0,0,0,224,50ZM208.58,62,128,135.86,47.42,62ZM216,194H40a2,2,0,0,1-2-2V69.64l86,78.78a6,6,0,0,0,8.1,0L218,69.64V192A2,2,0,0,1,216,194Z"}))],["regular",T.createElement(T.Fragment,null,T.createElement("path",{d:"M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"}))],["thin",T.createElement(T.Fragment,null,T.createElement("path",{d:"M224,52H32a4,4,0,0,0-4,4V192a12,12,0,0,0,12,12H216a12,12,0,0,0,12-12V56A4,4,0,0,0,224,52Zm-10.28,8L128,138.57,42.28,60ZM216,196H40a4,4,0,0,1-4-4V65.09L125.3,147a4,4,0,0,0,5.4,0L220,65.09V192A4,4,0,0,1,216,196Z"}))]]),Jp=T.forwardRef((s,c)=>T.createElement(zi,{ref:c,...s,weights:Uh}));Jp.displayName="EnvelopeSimpleIcon";const Th=new Map([["bold",T.createElement(T.Fragment,null,T.createElement("path",{d:"M152,144a16,16,0,1,1-16-16A16,16,0,0,1,152,144Zm32-16a16,16,0,1,0,16,16A16,16,0,0,0,184,128Zm59.18,82.35a20,20,0,0,1-24.83,24.83l-23.26-6.84A84,84,0,0,1,83.72,187.11a83.2,83.2,0,0,1-22.82-6.77l-23.25,6.84A20.24,20.24,0,0,1,32,188a20,20,0,0,1-19.19-25.64l6.84-23.26A84,84,0,0,1,172.33,68.91a84,84,0,0,1,64,118.18ZM76.46,160.75A83.94,83.94,0,0,1,145,69.37,60,60,0,0,0,43.08,132.3a12,12,0,0,1,.93,9.06l-6.09,20.72L58.64,156a12,12,0,0,1,9.06.93A60.08,60.08,0,0,0,76.46,160.75ZM220,152a60,60,0,1,0-31.7,52.92,12,12,0,0,1,9.06-.93l20.72,6.09L212,189.36a12,12,0,0,1,.93-9.06A60.09,60.09,0,0,0,220,152Z"}))],["duotone",T.createElement(T.Fragment,null,T.createElement("path",{d:"M163.94,80.11h0C162.63,80,161.32,80,160,80a72,72,0,0,0-67.93,95.88h0a71.53,71.53,0,0,1-30-8.39l-27.76,8.16a8,8,0,0,1-9.93-9.93L32.5,138A72,72,0,1,1,163.94,80.11Z",opacity:"0.2"}),T.createElement("path",{d:"M144,140a12,12,0,1,1-12-12A12,12,0,0,1,144,140Zm44-12a12,12,0,1,0,12,12A12,12,0,0,0,188,128Zm51.34,83.47a16,16,0,0,1-19.87,19.87l-24.71-7.27A80,80,0,0,1,86.43,183.42a79,79,0,0,1-25.19-7.35l-24.71,7.27a16,16,0,0,1-19.87-19.87l7.27-24.71A80,80,0,1,1,169.58,72.59a80,80,0,0,1,62.49,114.17ZM81.3,166.3a79.94,79.94,0,0,1,70.38-93.87A64,64,0,0,0,39.55,134.19a8,8,0,0,1,.63,6L32,168l27.76-8.17a8,8,0,0,1,6,.63A63.45,63.45,0,0,0,81.3,166.3Zm135.15,15.89a64,64,0,1,0-26.26,26.26,8,8,0,0,1,6-.63L224,216l-8.17-27.76A8,8,0,0,1,216.45,182.19Z"}))],["fill",T.createElement(T.Fragment,null,T.createElement("path",{d:"M232.07,186.76A80,80,0,0,0,169.58,72.59,80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a79,79,0,0,0,25.19,7.35,80,80,0,0,0,108.33,40.65l24.71,7.27a16,16,0,0,0,19.87-19.87ZM132,152a12,12,0,1,1,12-12A12,12,0,0,1,132,152Zm-52,0a80.32,80.32,0,0,0,1.3,14.3,63.45,63.45,0,0,1-15.49-5.85,8,8,0,0,0-6-.63L32,168l8.17-27.76a8,8,0,0,0-.63-6A64,64,0,0,1,151.68,72.43,80.12,80.12,0,0,0,80,152Zm108,0a12,12,0,1,1,12-12A12,12,0,0,1,188,152Z"}))],["light",T.createElement(T.Fragment,null,T.createElement("path",{d:"M142,140a10,10,0,1,1-10-10A10,10,0,0,1,142,140Zm46-10a10,10,0,1,0,10,10A10,10,0,0,0,188,130Zm49.42,82A14,14,0,0,1,220,229.42l-25.46-7.49A78,78,0,0,1,87.84,181.58a77,77,0,0,1-26.42-7.65L36,181.42A14,14,0,0,1,18.58,164l7.49-25.46A78,78,0,1,1,168.19,74.43a78,78,0,0,1,61.74,112.15ZM83.86,168.87a77.92,77.92,0,0,1,71-94.68,66,66,0,1,0-117.1,60.94,6.05,6.05,0,0,1,.47,4.53l-8.17,27.76a2,2,0,0,0,2.48,2.49l27.77-8.17a6.06,6.06,0,0,1,4.53.47A65.2,65.2,0,0,0,83.86,168.87Zm134.35,14.26a66,66,0,1,0-27.08,27.08,6.06,6.06,0,0,1,4.53-.47l27.77,8.17a2,2,0,0,0,2.48-2.48l-8.17-27.77A6.05,6.05,0,0,1,218.21,183.13Z"}))],["regular",T.createElement(T.Fragment,null,T.createElement("path",{d:"M144,140a12,12,0,1,1-12-12A12,12,0,0,1,144,140Zm44-12a12,12,0,1,0,12,12A12,12,0,0,0,188,128Zm51.34,83.47a16,16,0,0,1-19.87,19.87l-24.71-7.27A80,80,0,0,1,86.43,183.42a79,79,0,0,1-25.19-7.35l-24.71,7.27a16,16,0,0,1-19.87-19.87l7.27-24.71A80,80,0,1,1,169.58,72.59a80,80,0,0,1,62.49,114.17ZM81.3,166.3a79.94,79.94,0,0,1,70.38-93.87A64,64,0,0,0,39.55,134.19a8,8,0,0,1,.63,6L32,168l27.76-8.17a8,8,0,0,1,6,.63A63.45,63.45,0,0,0,81.3,166.3Zm135.15,15.89a64,64,0,1,0-26.26,26.26,8,8,0,0,1,6-.63L224,216l-8.17-27.76A8,8,0,0,1,216.45,182.19Z"}))],["thin",T.createElement(T.Fragment,null,T.createElement("path",{d:"M140,140a8,8,0,1,1-8-8A8,8,0,0,1,140,140Zm48-8a8,8,0,1,0,8,8A8,8,0,0,0,188,132Zm47.5,80.6a12,12,0,0,1-14.9,14.9l-26.21-7.71A76,76,0,0,1,89.24,179.68a75,75,0,0,1-27.63-7.89L35.4,179.5a12,12,0,0,1-14.9-14.9l7.71-26.21A76,76,0,1,1,166.79,76.32a76,76,0,0,1,61,110.07Zm-149-41.28A76,76,0,0,1,158,76.05a68,68,0,1,0-122,60,4.07,4.07,0,0,1,.31,3l-8.17,27.76a4,4,0,0,0,5,5l27.76-8.17a4.07,4.07,0,0,1,3,.31A66.93,66.93,0,0,0,86.5,171.32Zm141.33,43.54-8.17-27.76a4.07,4.07,0,0,1,.31-3A68,68,0,1,0,192.08,212a4.07,4.07,0,0,1,1.89-.47,4,4,0,0,1,1.13.16l27.76,8.17a4,4,0,0,0,5-5Z"}))]]),Ip=T.forwardRef((s,c)=>T.createElement(zi,{ref:c,...s,weights:Th}));Ip.displayName="WechatLogoIcon";const zh=new Map([["bold",T.createElement(T.Fragment,null,T.createElement("path",{d:"M231.49,23.16a13,13,0,0,0-13.23-2.26L15.6,100.21a18.22,18.22,0,0,0,3.12,34.86L68,144.74V200a20,20,0,0,0,34.4,13.88l22.67-23.51L162.35,223a20,20,0,0,0,32.7-10.54L235.67,35.91A13,13,0,0,0,231.49,23.16ZM139.41,77.52,77.22,122.09l-34.43-6.75ZM92,190.06V161.35l15,13.15Zm81.16,10.52L99.28,135.81,205.59,59.63Z"}))],["duotone",T.createElement(T.Fragment,null,T.createElement("path",{d:"M223.41,32.09,80,134.87,21,123.3A6.23,6.23,0,0,1,20,111.38L222.63,32.07A1,1,0,0,1,223.41,32.09ZM80,200a8,8,0,0,0,13.76,5.56l30.61-31.76L80,134.87Z",opacity:"0.2"}),T.createElement("path",{d:"M228.88,26.19a9,9,0,0,0-9.16-1.57L17.06,103.93a14.22,14.22,0,0,0,2.43,27.21L72,141.45V200a15.92,15.92,0,0,0,10,14.83,15.91,15.91,0,0,0,17.51-3.73l25.32-26.26L165,220a15.88,15.88,0,0,0,10.51,4,16.3,16.3,0,0,0,5-.79,15.85,15.85,0,0,0,10.67-11.63L231.77,35A9,9,0,0,0,228.88,26.19ZM78.15,126.35l-49.61-9.73,139.2-54.48ZM88,200V152.52l24.79,21.74Zm87.53,8L92.85,135.5l119-85.29Z"}))],["fill",T.createElement(T.Fragment,null,T.createElement("path",{d:"M228.88,26.19a9,9,0,0,0-9.16-1.57L17.06,103.93a14.22,14.22,0,0,0,2.43,27.21L72,141.45V200a15.92,15.92,0,0,0,10,14.83,15.91,15.91,0,0,0,17.51-3.73l25.32-26.26L165,220a15.88,15.88,0,0,0,10.51,4,16.3,16.3,0,0,0,5-.79,15.85,15.85,0,0,0,10.67-11.63L231.77,35A9,9,0,0,0,228.88,26.19ZM175.53,208,92.85,135.5l119-85.29Z"}))],["light",T.createElement(T.Fragment,null,T.createElement("path",{d:"M227.57,27.7a7,7,0,0,0-7.13-1.22L17.78,105.79a12.23,12.23,0,0,0,2.1,23.39L74,139.81V200a14,14,0,0,0,24.08,9.71l26.64-27.63,41.58,36.45a13.9,13.9,0,0,0,9.2,3.49,14.33,14.33,0,0,0,4.36-.69,13.86,13.86,0,0,0,9.34-10.17L229.82,34.57A7,7,0,0,0,227.57,27.7ZM22.05,117.37h0a.46.46,0,0,1,0-.32.51.51,0,0,1,.15-.08L181.91,54.45l-103.3,74L22.2,117.41Zm67.39,84A2,2,0,0,1,86,200V148.11l29.69,26Zm88.07,7.08a1.93,1.93,0,0,1-1.34,1.44,2,2,0,0,1-2-.4L89.64,135.34,215,45.5Z"}))],["regular",T.createElement(T.Fragment,null,T.createElement("path",{d:"M228.88,26.19a9,9,0,0,0-9.16-1.57L17.06,103.93a14.22,14.22,0,0,0,2.43,27.21L72,141.45V200a15.92,15.92,0,0,0,10,14.83,15.91,15.91,0,0,0,17.51-3.73l25.32-26.26L165,220a15.88,15.88,0,0,0,10.51,4,16.3,16.3,0,0,0,5-.79,15.85,15.85,0,0,0,10.67-11.63L231.77,35A9,9,0,0,0,228.88,26.19Zm-61.14,36L78.15,126.35l-49.6-9.73ZM88,200V152.52l24.79,21.74Zm87.53,8L92.85,135.5l119-85.29Z"}))],["thin",T.createElement(T.Fragment,null,T.createElement("path",{d:"M226.27,29.22a5,5,0,0,0-5.1-.87L18.51,107.66a10.22,10.22,0,0,0,1.75,19.56L76,138.16V200a12,12,0,0,0,7.51,11.13A12.1,12.1,0,0,0,88,212a12,12,0,0,0,8.62-3.68l28-29,43,37.71a12,12,0,0,0,7.89,3,12.47,12.47,0,0,0,3.74-.59,11.87,11.87,0,0,0,8-8.72L227.87,34.12A5,5,0,0,0,226.27,29.22ZM20,117.38a2.13,2.13,0,0,1,1.42-2.27L196.07,46.76l-117,83.85L21.81,119.37A2.12,2.12,0,0,1,20,117.38Zm70.87,85.38A4,4,0,0,1,84,200V143.7L118.58,174Zm88.58,6.14a4,4,0,0,1-6.57,2.09L86.43,135.18,218.13,40.8Z"}))]]),Wp=T.forwardRef((s,c)=>T.createElement(zi,{ref:c,...s,weights:zh}));Wp.displayName="TelegramLogoIcon";function Ch(s){const c=s.querySelector("div"),u=[...c.children],l=[...s.querySelectorAll("button")];let m="";return function(v){const S=s.getBoundingClientRect().bottom-innerHeight,x=c.getBoundingClientRect(),d=(x.width-1)/(u.length-1),h=l.map(A=>{const b=A.getBoundingClientRect();return v(b.left+b.width/2,b.top+b.height/2-S)}),p=u.map((A,b)=>v(x.left+.5+b*d,x.bottom-S-4)),z=h.join("")+p.join("");if(m===z)return;m=z;const j=h[0],k=h.some(A=>A!==j);if(s.dataset.surface=k?"split":p.every(A=>A===j)?j:"mixed",k){const A=h.map(b=>`var(--chapter-${b}),var(--chapter-${b})`);s.style.setProperty("--chapter-split","linear-gradient(90deg,"+A.join(",")+")")}l.forEach((A,b)=>A.toggleAttribute("data-night",h[b]==="dark")),u.forEach((A,b)=>A.toggleAttribute("data-night",p[b]==="dark"))}}function Bh(s,c){const u=document.querySelector("main.project"),l=s.querySelector(".brand"),m=s.querySelector("nav"),g=u.querySelector(".rl-rail"),v=Ch(g),S=[];function x(M,B){for(const q of u.querySelectorAll(M))S.push({el:q,tone:B})}x(".cw-interview","light"),x(".cw-ticket",(M,B,q)=>{const O=(q-B.top)/B.height;return O>=.25&&O<.75?"light":"dark"}),x(".cw-otc,.cw-film,.cw-wallet,.cw-follow,.cw-collect,.cw-community","dark"),x(".bc-night,.bc-vote","dark"),x(".rp-art,.rl-demo,.rl-reduced,.rm-view,.rl-readout","dark"),x(".case-cover",M=>M.dataset.filmSlot==="oneai"?"light":"dark"),x(".oa-pdf .oa-page-slot",M=>M.parentElement.dataset.state==="removed"?"light":"dark");const d=u.querySelector(".oa-book .oa-cover");x(".oa-book",()=>d.dataset.turned==="true"?"light":"dark");const h=u.querySelector(".oa-deck"),p=Array.from(u.querySelectorAll(".oa-wallet [data-plan]"),M=>({card:M,face:M.querySelector(".oa-card-face"),tone:M.dataset.plan==="Free"?"light":"dark"}));function z(){p.sort((M,B)=>M.card.dataset.depth-B.card.dataset.depth)}z(),x(".oa-home,.oa-files,.oa-writing,.oa-comparison,.oa-equation,.oa-plans,.oa-system","light"),x(".oa-thinking,.oa-voice,.oa-architect>div,.oa-knowledge,.oa-commission","dark");function j(){const M=s.offsetHeight*.5,B=l.getBoundingClientRect(),q=m.getBoundingClientRect(),O=document.documentElement.dataset.theme==="dark"?"dark":"light",et=[];function F(St,kt,bt=!1){const Dt=St.getBoundingClientRect();Dt.width&&Dt.bottom>0&&Dt.top<innerHeight&&et.push({el:St,r:Dt,tone:kt,railOnly:bt})}h&&F(h,"light",!0);for(const{face:St,tone:kt}of p)F(St,kt);for(const{el:St,tone:kt}of S)F(St,kt);function J(St,kt,bt){for(const{el:Dt,r:xt,tone:zt,railOnly:L}of et)if(!(kt<xt.top||kt>=xt.bottom||bt&&L)){if(bt){if(Math.min(bt.right,xt.right)-Math.max(bt.left,xt.left)<bt.width*.25)continue}else if(St<xt.left||St>=xt.right)continue;return typeof zt=="function"?zt(Dt,xt,kt):zt}return O}const pt=J(B.x,M,B),yt=J(q.x,M,q);v(J),s.classList.toggle("brand-night",pt==="dark"),s.classList.toggle("night",yt==="dark"),s.classList.toggle("day",yt==="light")}const k=new MutationObserver(()=>{z(),c()});for(const M of u.querySelectorAll(".oa-cover,.oa-pdf,.oa-plans,.oa-wallet [data-plan]"))k.observe(M,{attributes:!0,attributeFilter:["data-turned","data-state","data-compare","data-depth"]});const A=u.querySelector(".oa-wallet");A==null||A.addEventListener("transitionend",c);const b=new ResizeObserver(c);b.observe(g);for(const M of g.querySelectorAll("button"))b.observe(M);return window.addEventListener("palettechange",j),{update:j,dispose(){k.disconnect(),b.disconnect(),A==null||A.removeEventListener("transitionend",c),window.removeEventListener("palettechange",j)}}}const Pp=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,qa=(s,c=0,u=1)=>Math.max(c,Math.min(s,u));function jh(s){const c=s.querySelector(".glint"),u=matchMedia("(prefers-reduced-motion: reduce)");let l=0,m=0,g=.38,v=0,S=.38,x=0,d=.38,h=0;function p(b){l=0;const M=m?Math.min(64,b-m):16;m=b;const B=u.matches?1:1-Math.exp(-M/112);d+=B*(S-d),h+=B*(x-h),c.style.transform="translate3d("+Math.round(innerWidth*d)+"px,0,0) translateX(-50%)",c.style.opacity=String(.68+h*.32),Math.abs(S-d)*innerWidth>.35||Math.abs(x-h)>.003?l=requestAnimationFrame(p):m=0}function z(){const b=.38+.15*Math.sin(scrollY/Math.max(420,innerHeight*.78)),M=.25+.72*v;S=u.matches?.38:b+(g-b)*M,x=u.matches?0:v,l||(l=requestAnimationFrame(p))}function j(b){if(u.matches||b.pointerType==="touch")return;g=qa(b.clientX/innerWidth),v=1/(1+(Math.max(0,b.clientY-s.offsetHeight*.58)/135)**2),z()}function k(){g=.38,v=0,z()}const A=[["pointermove",j],["scroll",z],["resize",z],["blur",k]];for(const[b,M]of A)window.addEventListener(b,M,{passive:!0});return document.documentElement.addEventListener("pointerleave",k),u.addEventListener("change",k),z(),()=>{cancelAnimationFrame(l);for(const[b,M]of A)window.removeEventListener(b,M);document.documentElement.removeEventListener("pointerleave",k),u.removeEventListener("change",k)}}function Dh(s){const c=s.querySelector(".imprint"),u=matchMedia("(prefers-reduced-motion: reduce)");let l=0,m=0,g=0,v=0,S=0;function x(){c.style.setProperty("--arrival",m.toFixed(5))}function d(z){const j=qa((z-S)/1e3,0,.064);S=z;const k=l<m?8.4:5.4,A=m-l,b=g+k*A,M=Math.exp(-k*j);m=qa(l+(A+b*j)*M),g=(g-k*b*j)*M,Math.abs(l-m)<65e-5&&Math.abs(g)<.005?(m=l,g=0,v=0):v=requestAnimationFrame(d),x()}function h(z){if(u.matches||z.top>=innerHeight){const k=u.matches?1:0;if(!v&&k===m)return;cancelAnimationFrame(v),v=0,g=0,l=m=k,x();return}const j=Math.max(1,c.clientHeight*1.14);l=qa(1-Math.max(0,z.bottom-innerHeight-1)/j),!v&&m!==l&&(S=performance.now(),v=requestAnimationFrame(d))}const p=()=>h(s.getBoundingClientRect());return u.addEventListener("change",p),{update:h,dispose(){cancelAnimationFrame(v),u.removeEventListener("change",p)}}}let hc;function Lh(){if(hc)return hc;const s=128,c=document.createElement("canvas");c.width=c.height=s;const u=c.getContext("2d");if(!u)return"";const l=u.createImageData(s,s);for(let m=0;m<s*s;m++){const g=(m%s+.5)*64/s,v=(Math.floor(m/s)+.5)*64/s,S=Math.min((57*(v-8)-15*(g-8))/59,(57*(g-8)-15*(v-8))/59,(88-g-v)/Math.SQRT2),x=16+107*qa(1-S/17)**2.6;l.data.set([128-(g-32)*x/32,128-(v-32)*x/32,128,255],m*4)}return u.putImageData(l,0,0),hc=c.toDataURL()}function Hh(){const s=T.useRef();return T.useLayoutEffect(()=>{const c=s.current,u=c.closest("#portfolio"),l=matchMedia("(any-hover:hover) and (any-pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)");let m=0,g=0,v=!1,S=0;function x(){u.removeAttribute("data-optic"),c.removeAttribute("data-down")}function d(){v=!1,cancelAnimationFrame(S),S=0,x()}function h(B){if(!B||!u.contains(B)||B.closest("input,select,textarea,[contenteditable],.statement,.bio,.detail-value,.transport,.editor")){x();return}const q=B.closest(".panel,.workbox,.neighbour .mini-cover")?"art":B.closest("button,a")?"link":B.closest(".screen")?"film":"rest";c.dataset.kind!==q&&(c.dataset.kind=q),u.hasAttribute("data-optic")||u.setAttribute("data-optic","")}function p(B){if(B.pointerType!=="mouse"||!l.matches||!B.isPrimary){v&&d();return}const q=!v;v=!0,m=B.clientX,g=B.clientY,(q||B.type!=="pointermove")&&h(B.target),c.style.setProperty("--mx",m+"px"),c.style.setProperty("--my",g+"px"),c.style.setProperty("--gloss",Math.round(68*(m/innerWidth-.5)-42*(g/innerHeight-.5))+"deg"),B.type==="pointerdown"&&B.button===0&&c.setAttribute("data-down",""),(B.type==="pointerup"||!B.buttons)&&c.removeAttribute("data-down")}function z(){S=0,v&&h(document.elementFromPoint(m,g))}function j(){v&&!S&&(S=requestAnimationFrame(z))}const b=[["pointerover",p],["pointermove",p],["pointerdown",p],["pointerup",p],["pointerout",B=>{B.relatedTarget||d()}],["pointercancel",d],["blur",d],["dragstart",d],["keydown",B=>{(B.key==="Tab"||B.key==="Escape")&&d()}],["scroll",j],["resize",d],["pageshow",d]];function M(){d(),l.matches&&c.querySelector("feImage").setAttribute("href",Lh())}M();for(const[B,q]of b)window.addEventListener(B,q,{passive:!0});return document.addEventListener("visibilitychange",d),l.addEventListener("change",M),()=>{for(const[B,q]of b)window.removeEventListener(B,q);document.removeEventListener("visibilitychange",d),l.removeEventListener("change",M),d()}},[]),H.jsxs("span",{ref:s,className:"optic","aria-hidden":"true",children:[H.jsx("svg",{className:"optic-defs",width:"0",height:"0",focusable:"false",children:H.jsxs("defs",{children:[H.jsx("path",{id:"optic-triangle",d:"M10.55 17.69Q8 8 17.69 10.55L55.31 20.45Q65 23 57.86 30.14L30.14 57.86Q23 65 20.45 55.31Z"}),H.jsx("clipPath",{id:"optic-clip",children:H.jsx("use",{href:"#optic-triangle"})}),H.jsxs("linearGradient",{id:"optic-rim",x1:"0",y1:"0",x2:".61",y2:"1",children:[H.jsx("stop",{stopColor:"#fff"}),H.jsx("stop",{offset:".19",stopColor:"#f8faff"}),H.jsx("stop",{offset:".34",stopColor:"#cfdbf2",stopOpacity:".47"}),H.jsx("stop",{offset:".53",stopColor:"#636575",stopOpacity:".34"}),H.jsx("stop",{offset:".73",stopColor:"#fff",stopOpacity:".93"}),H.jsx("stop",{offset:"1",stopColor:"#abb7cf",stopOpacity:".58"})]}),H.jsxs("filter",{id:"optic-refraction",x:"0",y:"0",width:"100%",height:"100%",colorInterpolationFilters:"sRGB",children:[H.jsx("feImage",{x:"0",y:"0",width:"100%",height:"100%",preserveAspectRatio:"none",result:"curvature"}),H.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"curvature",xChannelSelector:"R",yChannelSelector:"G",scale:"17"})]})]})}),H.jsx("i",{className:"optic-glass",children:H.jsxs("svg",{width:"64",height:"64",fill:"none",focusable:"false",children:[H.jsx("use",{href:"#optic-triangle",stroke:"#121521",strokeOpacity:".27",strokeWidth:"2.25"}),H.jsx("use",{href:"#optic-triangle",stroke:"url(#optic-rim)",strokeWidth:"1.65"}),H.jsx("path",{d:"M14 18Q11.7 12 18.7 14L34 18M55 29L43 41M22.3 49L24 55",stroke:"white",strokeLinecap:"round",strokeOpacity:".54",strokeWidth:"1.1"})]})}),H.jsx("svg",{className:"optic-point",width:"64",height:"64",focusable:"false",children:H.jsx("use",{href:"#optic-triangle",fill:"#fff"})})]})}function Rh(s){T.useLayoutEffect(()=>{const c=document.querySelector(".mast"),u=s>=0?document.querySelector("main.project"):null;let l;u?c.classList.remove("at-start"):c.classList.remove("brand-night","day");const m=jh(c),[g,v,S,x,d]=["work","study","creative","about","contact"].map(M=>document.getElementById(M)),h=Dh(d),p=[...document.querySelectorAll(".mast nav [data-dest]")];let z=0,j;function k(){z=0;const M=d.getBoundingClientRect(),B=M.top;if(h.update(M),u){!l&&u.querySelector(".rl-rail")&&(l=Bh(c,A)),l==null||l.update();return}const q=window.innerHeight,O=v.getBoundingClientRect(),et=c.offsetHeight,F=q+scrollY>=document.documentElement.scrollHeight-3;c.classList.toggle("night",O.top<=et*.5&&O.bottom>et*.5),c.classList.toggle("at-start",scrollY<12&&!document.documentElement.dataset.edit);const J=Math.max(et,q-x.offsetHeight-Math.min(d.offsetHeight*.27,58));x.style.scrollMarginTop!==J+"px"&&(x.style.scrollMarginTop=J+"px");const pt=F||B<=q-Math.min(d.offsetHeight*.78,q*.56)?"contact":x.getBoundingClientRect().top<=Math.max(J+3,et+(q-et)*.34)?"about":S.getBoundingClientRect().top<q*.48?"creative":g.getBoundingClientRect().top<q*.43?"work":"";j!==pt&&(p.forEach(St=>St.dataset.dest===pt?St.setAttribute("aria-current","location"):St.removeAttribute("aria-current")),j=pt);const yt=Pp()?1:qa((q-O.top)/(q*.88));v.style.setProperty("--inset",(1-yt)*4.4+"vw"),v.style.setProperty("--lift",(1-yt)*80+"px"),v.style.setProperty("--zoom",.91+.09*yt)}function A(){z||(z=requestAnimationFrame(k))}k();for(const M of["scroll","resize","hashchange"])window.addEventListener(M,A,{passive:!0});const b=new ResizeObserver(A);return b.observe(document.body),u&&(b.observe(u),b.observe(c)),()=>{l==null||l.dispose(),h.dispose(),m(),b.disconnect(),cancelAnimationFrame(z);for(const M of["scroll","resize","hashchange"])window.removeEventListener(M,A)}},[s])}function Xl({videoRef:s,small:c=!1,className:u="",onPaint:l,localized:m=!1,nativePlayback:g=!1,...v}){const S=T.useRef(),x=T.useRef(),d=s||S;return T.useLayoutEffect(()=>{if(!m||!v.src)return;const h=d.current;if(h.getAttribute("src")===v.src)return;const p=h.currentTime;h.src=v.src,p>0&&(h.currentTime=p)},[d,m,v.src]),T.useLayoutEffect(()=>{const h=d.current,p=x.current,z=p.getContext("2d",{alpha:!1});if(!z)return;const j=typeof h.requestVideoFrameCallback=="function",k=g&&j;let A=null,b=-1;function M(St=!1){if(h.readyState<2||!h.videoWidth||!h.videoHeight||h.seeking||!St&&b===h.currentTime)return;const kt=Math.min(1,(c?320:1920)/Math.max(h.videoWidth,h.videoHeight)),bt=Math.max(1,Math.round(h.videoWidth*kt)),Dt=Math.max(1,Math.round(h.videoHeight*kt));(p.width!==bt||p.height!==Dt)&&(p.width=bt,p.height=Dt);try{z.drawImage(h,0,0,bt,Dt),l==null||l(p,h.currentTime),b=h.currentTime,p.hasAttribute("data-painted")||p.setAttribute("data-painted","")}catch{}}function B(){A!==null||h.paused||document.hidden||(A=j?h.requestVideoFrameCallback(q):requestAnimationFrame(q))}function q(){if(A=null,k){!h.paused&&!h.seeking&&h.readyState>=2&&(h.style.opacity="1",p.style.visibility="hidden");return}M(),B()}function O(){A!==null&&(j?h.cancelVideoFrameCallback(A):cancelAnimationFrame(A),A=null)}function et(){O(),k&&(M(!0),p.style.removeProperty("visibility"),h.style.removeProperty("opacity"))}function F(){if(document.hidden||h.paused){et(),!k&&!document.hidden&&M(!0);return}M(!0),B()}function J(){O(),b=-1,m||p.removeAttribute("data-painted")}const pt=["loadeddata","playing","pause","seeked","canplay"];for(const St of pt)h.addEventListener(St,F);k||h.addEventListener("timeupdate",yt);function yt(){(b<0||Math.abs(h.currentTime-b)>.16)&&M()}return h.addEventListener("emptied",J),document.addEventListener("visibilitychange",F),p.addEventListener("contextrestored",F),F(),()=>{et();for(const St of pt)h.removeEventListener(St,F);h.removeEventListener("timeupdate",yt),h.removeEventListener("emptied",J),document.removeEventListener("visibilitychange",F),p.removeEventListener("contextrestored",F)}},[d,c,v.src,l,m,g]),H.jsxs("span",{className:"film-frame "+u,"data-live":v["data-live"],children:[H.jsx("video",{ref:d,...v,src:m?void 0:v.src}),H.jsx("canvas",{ref:x,"aria-hidden":"true"})]})}function Oa({en:s,zh:c,english:u}){return H.jsxs("span",{className:"turn",children:[H.jsx("span",{lang:"zh-CN","aria-hidden":s,children:c}),H.jsx("span",{lang:"en","aria-hidden":!s,children:u})]})}const xc=s=>{const c=s.getBoundingClientRect();return c.height>0&&c.bottom>0&&c.top<innerHeight&&getComputedStyle(s).visibility==="visible"},Cp=s=>{const c=s.getBoundingClientRect();return c.left+c.width/2},Nh=["|!1:/","2F?5=E+XZ73","0X9#AK8%&M?R","%#@X8&3?M7+09"];function qh(s,c,u,l){const m=s.getBoundingClientRect(),g=c.getBoundingClientRect(),{width:v,height:S}=g;if(!v||!S||!m.width||!m.height)return;const x=getComputedStyle(c),d=parseFloat(x.fontSize),h=Math.max(1,Math.round(c.offsetHeight/(parseFloat(x.lineHeight)||d*1.3))),p=document.createElement("i");p.className="scramble",p.setAttribute("aria-hidden","true"),p.style.fontSize=x.fontSize,p.style.fontWeight=x.fontWeight;const z=[],j=document.createRange(),k=document.createTreeWalker(c,NodeFilter.SHOW_TEXT),A=b=>(b*100).toFixed(3)+"%";for(;k.nextNode();){const b=k.currentNode;let M=0;for(const B of b.data){const q=M;if(M+=B.length,!B.trim())continue;j.setStart(b,q),j.setEnd(b,M);const O=j.getBoundingClientRect();if(!O.width||!O.height)continue;const et=Math.min(h-1,Math.max(0,Math.floor((O.top+O.height/2-g.top)*h/S))),F=document.createElement("i");F.style.left=A((O.left-m.left)/m.width),F.style.width=A(O.width/m.width),F.style.top=A((g.top-m.top+et*S/h)/m.height),F.style.height=A(S/h/m.height);const J=O.width/d,pt=J<.39?0:J<.6?1:J<.88?2:3;J<.6&&(F.style.fontSize=J<.39?".76em":".83em"),p.appendChild(F);const yt=A((O.right-g.left)/v),St=A(et/h),kt=A((et+1)/h),bt="polygon(-2% -2%,102% -2%,102% "+St+","+yt+" "+St+","+yt+" "+kt+",-2% "+kt+")";z.push({cell:F,pool:Nh[pt],crop:bt})}}if(z.length)return{slot:s,face:c,box:p,glyphs:z,wait:u,duration:l,count:0,frame:-1}}function Oh(s,c){const u=[...document.querySelectorAll(".mast nav .turn")].reverse(),l=[],m=(p,z,j,k=p.querySelector('span[aria-hidden="false"]'))=>{if(!k||!xc(p))return;const A=qh(p,k,z,j);A&&l.push(A)};u.forEach((p,z)=>m(p,115+z*42,z===0?240:390));const g=document.querySelector(".hello");m(g,160,370,g.querySelector('[lang="'+s+'"]')),m(document.querySelector(".statement"),190,790);let v=0;for(const p of document.querySelectorAll("main .turn,footer .turn"))xc(p)&&m(p,160+Math.min(v++,6)*24,430);for(const p of l)p.face.style.clipPath="inset(50%)",p.slot.appendChild(p.box);const S=performance.now();let x=0;function d(p){p.face.style.removeProperty("clip-path"),p.box.remove()}function h(p){let z=!1;const j=Math.max(0,p-S)*(c?2.1:1);for(const k of l){const{glyphs:A,wait:b,duration:M,face:B}=k;if(k.count===A.length)continue;if(!B.isConnected||j>=b+M){d(k),k.count=A.length;continue}z=!0;const q=qa((j-b)/M),O=Math.floor(q*A.length);if(O>k.count){for(let F=k.count;F<O;F++)A[F].cell.remove();k.count=O,B.style.clipPath=A[O-1].crop}const et=c?0:Math.floor(j/74);if(k.frame!==et){k.frame=et;for(let F=k.count;F<A.length;F++){const{cell:J,pool:pt}=A[F],yt=Math.floor(Math.random()*pt.length);J.textContent=pt[yt]===J.textContent?pt[(yt+1)%pt.length]:pt[yt]}}}z&&(x=requestAnimationFrame(h))}return h(S),()=>{cancelAnimationFrame(x),l.forEach(d)}}function Zh(){const[s,c]=T.useState(!1),u=T.useRef([]),l=T.useRef(null);function m(){var v;(v=l.current)==null||v.call(l),l.current=null;for(const S of u.current)S.cancel();u.current=[]}T.useLayoutEffect(()=>{const v=matchMedia("(prefers-reduced-motion: reduce)");return v.addEventListener("change",m),window.addEventListener("resize",m),()=>{m(),v.removeEventListener("change",m),window.removeEventListener("resize",m)}},[]);function g(){const v=document.documentElement,S=s?"zh-CN":"en";m(),v.lang=S,document.getElementById("portfolio").dataset.chosenLanguage=S,Sc.flushSync(()=>c(!s));const x=Pp();if(l.current=Oh(S,x),x||!Element.prototype.animate)return;function d(b,M,B,q,O){u.current.push(b.animate(M,{duration:B,delay:q,easing:O,fill:"backwards"}))}const h=document.querySelector(".mast"),p=Cp(h.querySelector(".language")),z=p-Cp(h.querySelector("nav a")),j=h.querySelector(".glass-flash"),k=b=>"translate3d("+b+"px,0,0) translateX(-50%)";d(j,[{transform:k(p+18),opacity:0},{transform:k(p),offset:.19,opacity:1},{transform:k(p-z),offset:.65,opacity:.79},{transform:k(p-z*1.42),opacity:0}],720,0,"linear");for(const b of document.querySelectorAll(".opening h1>span,.archive h2,.about h2")){if(!xc(b)||!CSS.supports("background-clip","text"))continue;const M=getComputedStyle(b).color,B={color:"transparent",backgroundImage:"linear-gradient(109deg,"+M+" 37%,var(--ray-a) 45%,var(--ray-b) 49%,var(--ray-c) 52%,"+M+" 60%)",backgroundSize:"280% 100%",backgroundClip:"text"};d(b,(s?["100%","0%"]:["0%","100%"]).map(O=>({...B,backgroundPosition:O+" 50%"})),730,b.matches("h1 span+span")?167:118,"cubic-bezier(.36,.1,.25,.98)")}const A=u.current;Promise.allSettled(A.map(b=>b.finished)).then(()=>{u.current===A&&(u.current=[])})}return[s,g,m]}const Vh=`<!doctype html>
<html lang="zh-CN"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#101113">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data: blob:; connect-src 'none'; form-action 'none'; base-uri 'none'">
<title>走查验收 · Nova 永续合约交互演示</title>
<style>/*MONTSERRAT*/
@font-face{font-family:'HarmonyOS Sans SC';font-style:normal;font-weight:400;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+2026,U+3000-3002,U+4E00,U+4E0A-4E0B,U+4E0D-4E0E,U+4E24,U+4E2A,U+4E2D,U+4E3A,U+4E4B,U+4E70,U+4E86,U+4E8F,U+4E92,U+4EA4,U+4EA7,U+4EC5,U+4ECE,U+4ED3,U+4EE5,U+4EF6-4EF7,U+4F18,U+4F1A,U+4F30,U+4F4D-4F4E,U+4F53,U+4F59,U+4F5C,U+4F7F,U+4F8B,U+4FA7,U+4FDD,U+4FEE,U+500D,U+5012,U+503C,U+504F,U+505C,U+5148,U+5165,U+5168,U+5173,U+5177,U+518D,U+5199,U+51C6,U+51FA,U+5206-5207,U+521D,U+5230,U+524D,U+52A8,U+52FE,U+533A,U+5355-5356,U+5360,U+5386,U+539F,U+53CC,U+53D1,U+53D6,U+53E3,U+53EA,U+53EF,U+53F2-53F3,U+53F7,U+5408,U+540C,U+540E,U+5411,U+544A,U+548C,U+54C1,U+56DE,U+56FE,U+5706,U+5728,U+5730,U+573A,U+5747,U+5782,U+578B,U+586B,U+5883,U+5904,U+590D,U+591A,U+5927,U+59CB,U+59D4,U+5B57,U+5B9A,U+5B9E,U+5BF9,U+5BFC,U+5C06,U+5C11,U+5C40,U+5DE5-5DE6,U+5DEE,U+5DF2,U+5E02-5E03,U+5E73,U+5E76,U+5EA6,U+5F00,U+5F02,U+5F0F,U+5F3A,U+5F53,U+5F55,U+5F84-5F85,U+6001,U+6062,U+60C5,U+6210,U+6216,U+6237,U+6240,U+6253,U+6258,U+62A5,U+62D6,U+62DF,U+62E9,U+6301,U+6307,U+6309,U+635F,U+6362,U+636E,U+63A5,U+64A4,U+64CD,U+6536,U+653E,U+6548,U+6570,U+6574,U+6587,U+6599,U+65B0,U+65B9,U+65E0,U+65F6,U+660E,U+6613,U+663E,U+6682,U+66F4,U+6700,U+6709,U+672A,U+672C,U+6743,U+6746,U+6750,U+6760,U+677F,U+679C,U+67E5,U+6807,U+680F,U+6837-6838,U+683C,U+6846,U+6863,U+68C0,U+6A21,U+6B21,U+6B62-6B63,U+6B65,U+6BD4,U+6C38,U+6CBF,U+6D41,U+6D4B,U+6D88,U+6E05,U+6ED1,U+6F14,U+7167,U+72B6,U+72EC,U+7387,U+73AF-73B0,U+751F,U+7528,U+754C,U+7559,U+767E,U+7684,U+76C8,U+76CA,U+76D8,U+76EE,U+76F4,U+770B,U+771F,U+77E5,U+786E,U+793A,U+7A0B,U+7A3F,U+7A7A,U+7AEF,U+7B14,U+7B2C,U+7C7B,U+7D2F,U+7EA2,U+7EA6,U+7EBF,U+7EC4,U+7EC6,U+7ED3,U+7EDF,U+7EED,U+7EFF,U+7F16,U+7F6E,U+8054,U+81EA,U+81F3,U+8272,U+85CF,U+884C,U+8868,U+89D2,U+8BA1-8BA2,U+8BA4,U+8BB0,U+8BBE,U+8BC1,U+8BD5,U+8BE5-8BE6,U+8BF4,U+8BF7,U+8BFB,U+8C03,U+8D1F,U+8D26,U+8D39,U+8D44,U+8D70,U+8DB3,U+8DDD,U+8DEF,U+8F6E,U+8F7D,U+8F93,U+8FC7,U+8FD1,U+8FD4,U+8FD8,U+8FDE,U+9000-9001,U+9009,U+9010,U+901A,U+9053,U+914D,U+91CD,U+91CF,U+91D1,U+94AE,U+955C,U+95ED-95EE,U+95F4,U+9650,U+9690,U+9762,U+9875,U+9879,U+9884,U+9898,U+989C-989D,U+9A8C,U+9AA4,U+9AD8,U+9ED8,U+FF0C;}
@font-face{font-family:'HarmonyOS Sans SC';font-style:normal;font-weight:500;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+2026,U+3000-3002,U+4E00,U+4E0A-4E0B,U+4E0D-4E0E,U+4E24,U+4E2A,U+4E2D,U+4E3A,U+4E4B,U+4E70,U+4E86,U+4E8F,U+4E92,U+4EA4,U+4EA7,U+4EC5,U+4ECE,U+4ED3,U+4EE5,U+4EF6-4EF7,U+4F18,U+4F1A,U+4F30,U+4F4D-4F4E,U+4F53,U+4F59,U+4F5C,U+4F7F,U+4F8B,U+4FA7,U+4FDD,U+4FEE,U+500D,U+5012,U+503C,U+504F,U+505C,U+5148,U+5165,U+5168,U+5173,U+5177,U+518D,U+5199,U+51C6,U+51FA,U+5206-5207,U+521D,U+5230,U+524D,U+52A8,U+52FE,U+533A,U+5355-5356,U+5360,U+5386,U+539F,U+53CC,U+53D1,U+53D6,U+53E3,U+53EA,U+53EF,U+53F2-53F3,U+53F7,U+5408,U+540C,U+540E,U+5411,U+544A,U+548C,U+54C1,U+56DE,U+56FE,U+5706,U+5728,U+5730,U+573A,U+5747,U+5782,U+578B,U+586B,U+5883,U+5904,U+590D,U+591A,U+5927,U+59CB,U+59D4,U+5B57,U+5B9A,U+5B9E,U+5BF9,U+5BFC,U+5C06,U+5C11,U+5C40,U+5DE5-5DE6,U+5DEE,U+5DF2,U+5E02-5E03,U+5E73,U+5E76,U+5EA6,U+5F00,U+5F02,U+5F0F,U+5F3A,U+5F53,U+5F55,U+5F84-5F85,U+6001,U+6062,U+60C5,U+6210,U+6216,U+6237,U+6240,U+6253,U+6258,U+62A5,U+62D6,U+62DF,U+62E9,U+6301,U+6307,U+6309,U+635F,U+6362,U+636E,U+63A5,U+64A4,U+64CD,U+6536,U+653E,U+6548,U+6570,U+6574,U+6587,U+6599,U+65B0,U+65B9,U+65E0,U+65F6,U+660E,U+6613,U+663E,U+6682,U+66F4,U+6700,U+6709,U+672A,U+672C,U+6743,U+6746,U+6750,U+6760,U+677F,U+679C,U+67E5,U+6807,U+680F,U+6837-6838,U+683C,U+6846,U+6863,U+68C0,U+6A21,U+6B21,U+6B62-6B63,U+6B65,U+6BD4,U+6C38,U+6CBF,U+6D41,U+6D4B,U+6D88,U+6E05,U+6ED1,U+6F14,U+7167,U+72B6,U+72EC,U+7387,U+73AF-73B0,U+751F,U+7528,U+754C,U+7559,U+767E,U+7684,U+76C8,U+76CA,U+76D8,U+76EE,U+76F4,U+770B,U+771F,U+77E5,U+786E,U+793A,U+7A0B,U+7A3F,U+7A7A,U+7AEF,U+7B14,U+7B2C,U+7C7B,U+7D2F,U+7EA2,U+7EA6,U+7EBF,U+7EC4,U+7EC6,U+7ED3,U+7EDF,U+7EED,U+7EFF,U+7F16,U+7F6E,U+8054,U+81EA,U+81F3,U+8272,U+85CF,U+884C,U+8868,U+89D2,U+8BA1-8BA2,U+8BA4,U+8BB0,U+8BBE,U+8BC1,U+8BD5,U+8BE5-8BE6,U+8BF4,U+8BF7,U+8BFB,U+8C03,U+8D1F,U+8D26,U+8D39,U+8D44,U+8D70,U+8DB3,U+8DDD,U+8DEF,U+8F6E,U+8F7D,U+8F93,U+8FC7,U+8FD1,U+8FD4,U+8FD8,U+8FDE,U+9000-9001,U+9009,U+9010,U+901A,U+9053,U+914D,U+91CD,U+91CF,U+91D1,U+94AE,U+955C,U+95ED-95EE,U+95F4,U+9650,U+9690,U+9762,U+9875,U+9879,U+9884,U+9898,U+989C-989D,U+9A8C,U+9AA4,U+9AD8,U+9ED8,U+FF0C;}
@font-face{font-family:'HarmonyOS Sans SC';font-style:normal;font-weight:700;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+2026,U+3000-3002,U+4E00,U+4E0A-4E0B,U+4E0D-4E0E,U+4E24,U+4E2A,U+4E2D,U+4E3A,U+4E4B,U+4E70,U+4E86,U+4E8F,U+4E92,U+4EA4,U+4EA7,U+4EC5,U+4ECE,U+4ED3,U+4EE5,U+4EF6-4EF7,U+4F18,U+4F1A,U+4F30,U+4F4D-4F4E,U+4F53,U+4F59,U+4F5C,U+4F7F,U+4F8B,U+4FA7,U+4FDD,U+4FEE,U+500D,U+5012,U+503C,U+504F,U+505C,U+5148,U+5165,U+5168,U+5173,U+5177,U+518D,U+5199,U+51C6,U+51FA,U+5206-5207,U+521D,U+5230,U+524D,U+52A8,U+52FE,U+533A,U+5355-5356,U+5360,U+5386,U+539F,U+53CC,U+53D1,U+53D6,U+53E3,U+53EA,U+53EF,U+53F2-53F3,U+53F7,U+5408,U+540C,U+540E,U+5411,U+544A,U+548C,U+54C1,U+56DE,U+56FE,U+5706,U+5728,U+5730,U+573A,U+5747,U+5782,U+578B,U+586B,U+5883,U+5904,U+590D,U+591A,U+5927,U+59CB,U+59D4,U+5B57,U+5B9A,U+5B9E,U+5BF9,U+5BFC,U+5C06,U+5C11,U+5C40,U+5DE5-5DE6,U+5DEE,U+5DF2,U+5E02-5E03,U+5E73,U+5E76,U+5EA6,U+5F00,U+5F02,U+5F0F,U+5F3A,U+5F53,U+5F55,U+5F84-5F85,U+6001,U+6062,U+60C5,U+6210,U+6216,U+6237,U+6240,U+6253,U+6258,U+62A5,U+62D6,U+62DF,U+62E9,U+6301,U+6307,U+6309,U+635F,U+6362,U+636E,U+63A5,U+64A4,U+64CD,U+6536,U+653E,U+6548,U+6570,U+6574,U+6587,U+6599,U+65B0,U+65B9,U+65E0,U+65F6,U+660E,U+6613,U+663E,U+6682,U+66F4,U+6700,U+6709,U+672A,U+672C,U+6743,U+6746,U+6750,U+6760,U+677F,U+679C,U+67E5,U+6807,U+680F,U+6837-6838,U+683C,U+6846,U+6863,U+68C0,U+6A21,U+6B21,U+6B62-6B63,U+6B65,U+6BD4,U+6C38,U+6CBF,U+6D41,U+6D4B,U+6D88,U+6E05,U+6ED1,U+6F14,U+7167,U+72B6,U+72EC,U+7387,U+73AF-73B0,U+751F,U+7528,U+754C,U+7559,U+767E,U+7684,U+76C8,U+76CA,U+76D8,U+76EE,U+76F4,U+770B,U+771F,U+77E5,U+786E,U+793A,U+7A0B,U+7A3F,U+7A7A,U+7AEF,U+7B14,U+7B2C,U+7C7B,U+7D2F,U+7EA2,U+7EA6,U+7EBF,U+7EC4,U+7EC6,U+7ED3,U+7EDF,U+7EED,U+7EFF,U+7F16,U+7F6E,U+8054,U+81EA,U+81F3,U+8272,U+85CF,U+884C,U+8868,U+89D2,U+8BA1-8BA2,U+8BA4,U+8BB0,U+8BBE,U+8BC1,U+8BD5,U+8BE5-8BE6,U+8BF4,U+8BF7,U+8BFB,U+8C03,U+8D1F,U+8D26,U+8D39,U+8D44,U+8D70,U+8DB3,U+8DDD,U+8DEF,U+8F6E,U+8F7D,U+8F93,U+8FC7,U+8FD1,U+8FD4,U+8FD8,U+8FDE,U+9000-9001,U+9009,U+9010,U+901A,U+9053,U+914D,U+91CD,U+91CF,U+91D1,U+94AE,U+955C,U+95ED-95EE,U+95F4,U+9650,U+9690,U+9762,U+9875,U+9879,U+9884,U+9898,U+989C-989D,U+9A8C,U+9AA4,U+9AD8,U+9ED8,U+FF0C;}

/* A self-contained Mac review walkthrough. All components share the two embedded typefaces. */
*{box-sizing:border-box}
:root{font-family:'Montserrat','HarmonyOS Sans SC';font-synthesis:none;color-scheme:dark;--up:#21c99b;--dn:#f45c74;--mut:#90959f;--edge:#272b30;--fg:#f0f2f5;--unit:clamp(16px,2.55vw,46px);--paper:#101316;--ease:cubic-bezier(.2,.76,.25,1)}
body{margin:0;color:var(--fg);background:#08090b;letter-spacing:-.012em;-webkit-font-smoothing:antialiased;min-height:100svh;overflow-x:hidden}
button,input,select,textarea{border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0;outline:none}
button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;transition:background .18s,color .18s,box-shadow .18s,opacity .18s}
button:disabled{cursor:default;opacity:.4}
button:focus-visible,input:focus-visible,textarea:focus-visible,[role=slider]:focus-visible{outline:2px solid #7cacf7;outline-offset:2px}
button:not(:disabled):active{opacity:.68}
svg{vertical-align:middle;flex-shrink:0}
b,strong{font-weight:700}em,i{font-style:normal}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.sky{position:fixed;inset:0;background:radial-gradient(ellipse at 54% 28%,#272d3375,transparent 72%);pointer-events:none;z-index:-1}
header.bar,main{width:min(100%,1920px);margin:auto;padding:0 var(--unit)}
header.bar,.identity,.tools,.workspace,.project,.platform,.switch,.bar nav,.bar nav button,.rightTools,.brandword,.issue-nav,.p-tabs,.ticker,.symbol,.graphbar,.periods,.chartSwitch,.two,.sideSwitch,.kinds,.available,.field,.subopt,.est,.d-head,.choices,.d-actions,.options,.posname,.stage-title,.hstack{display:flex;align-items:center}
header.bar{height:72px;justify-content:space-between;position:relative;z-index:9}
.identity{font-size:19px;font-weight:700;gap:10px;letter-spacing:-.04em}
#brand{display:grid;place-items:center}
.identity i{width:1px;height:17px;background:#44484e;margin:0 3px}
.identity small{color:#9ca0a7;font-weight:400;font-size:13px;letter-spacing:0}
.bar nav{position:absolute;left:50%;transform:translateX(-50%);gap:clamp(10px,1.36vw,28px)}
.bar nav button{font-size:14px;font-weight:500;color:#858891;gap:8px;position:relative}
.bar nav button:disabled{opacity:.72}
.bar nav button:hover:not(:disabled),.bar nav button.now{color:#fff}
.bar nav button i{width:6px;height:6px;border-radius:50%;background:transparent;display:none}
.bar nav button.now i{display:block;background:#fff;box-shadow:0 0 9px #fff8}
.bar nav span{width:25px;height:1px;background:#383c42}
.tools{gap:8px;font-size:13px}
.tools button{height:36px;border-radius:24px;padding:0 15px;background:#ffffff0b;border:1px solid #ffffff1f}
.tools button:last-child{width:36px;padding:0}
.tools button:hover,.quiet:hover,.lens-btn:hover{background:#ffffff1b}
#autoProgress{height:2px;background:#d9e6ff;position:fixed;top:0;left:0;right:0;z-index:100;transform-origin:left;transform:scaleX(0)}
.workspace{position:relative;justify-content:space-between;min-height:70px;padding-bottom:10px;gap:12px}
.project{gap:11px;font-weight:500;font-size:15px}
.brandword{letter-spacing:-.055em;font-weight:750;font-size:19px;gap:5px}
.project small,.platform{font-size:12px;font-weight:400;color:#9297a0;gap:6px}
.project small{border:1px solid #32353a;padding:3px 7px;border-radius:6px}
.platform{margin-left:2px}
.rightTools{gap:14px}
.switch{position:absolute;left:50%;transform:translateX(-50%);border:1px solid #ffffff15;background:#181a1e;border-radius:13px;padding:4px;gap:3px;font-size:13px}
.switch button{padding:0 15px;height:34px;border-radius:9px;color:#a7adb5;gap:6px;font-weight:500}
.switch button.on{background:linear-gradient(#3a3e43,#303337);color:white;box-shadow:inset 0 1px 1px #ffffff23,0 2px 5px #0004}
.switch button:hover{color:white}
.primary,.quiet,.lens-btn{height:40px;padding:0 19px;border-radius:11px;font-weight:500;font-size:14px;gap:10px}
.primary{background:#f4f6f8;color:#111416;box-shadow:inset 0 1px #fff,0 2px 8px #0003}
.primary:hover{background:#fff;box-shadow:0 0 23px #fff2}
.quiet,.lens-btn{color:#caced5;border:1px solid #ffffff24;background:#ffffff08}
.lens-btn{width:40px;padding:0}
.lens-btn.on{color:#1a1d1f;background:white}
.marketplace{position:relative;isolation:isolate;height:max(690px,calc(100svh - 166px));max-height:1010px;border-radius:17px;box-shadow:0 0 0 1px #ffffff1b,0 24px 64px -15px #0009;overflow:hidden;background:#050709;--cut:55%}
.terminal{width:100%;height:100%;position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr) clamp(242px,20%,360px) clamp(270px,22.4%,390px);grid-template-rows:74px minmax(0,1fr) clamp(148px,18vh,195px);gap:4px;background:#050709;font-size:13px;letter-spacing:-.015em;font-variant-numeric:tabular-nums}
.terminal button:hover{color:white}
.terminal.dev.clip{clip-path:inset(0 0 0 var(--cut))}
.block{background:var(--paper);min-width:0;min-height:0}
.ticker{grid-column:1/-1;gap:clamp(13px,1.6vw,32px);padding:0 clamp(14px,1.4vw,28px);white-space:nowrap;overflow:hidden}
.symbol{gap:9px}.symbol button{color:#868d96;margin-right:3px}.symbol .saved svg{fill:#ffc355;color:#ffc355}
.symbol strong{font-size:19px;letter-spacing:-.035em}
.symbol small,.posname small{padding:3px 5px;font-size:11px;color:#ced2d9;background:#292d32;border-radius:4px}
.last{display:flex;flex-direction:column;align-items:flex-start;gap:1px;color:var(--up)}
.last b{font-size:23px;line-height:1.14;letter-spacing:-.04em}.dev .last b{font-weight:500}
.last span{font-size:12px;font-weight:500}
.series{display:flex;justify-content:space-between;gap:15px;flex:1;overflow:hidden}
.series>div{display:grid;gap:6px}.series b,.series small{font-size:12px;font-weight:500;white-space:nowrap}
.series small{color:var(--mut);font-size:11px;font-weight:400}.series em{color:#f5c267}
.mobile-tabs{display:none}
.graph{display:flex;flex-direction:column}.graphbar{height:43px;border-bottom:1px solid #ffffff0c;color:var(--mut);gap:18px;padding:0 17px;flex:none}
.graphbar button{min-height:28px;font-weight:500;font-size:12px}.graphbar .on{color:white}
.graphbar .periods .on{background:#2a2e34}.periods{gap:3px}.periods button{padding:0 9px;border-radius:6px}
.chartSwitch{gap:11px;position:relative}
.chartSwitch:after{content:'';width:1px;height:15px;background:#363a40;margin-left:4px}
.graphbar>button:nth-last-child(2){margin-left:auto}
.chart{flex:1;min-height:0;min-width:0;position:relative;overflow:hidden}
.wide .graph{position:absolute;inset:0;z-index:2}
.trade,.assets{padding:clamp(13px,1.15vw,21px);font-size:13px}
.trade{display:flex;flex-direction:column;justify-content:space-between;gap:10px;overflow:auto;scrollbar-width:thin}
.trade>*{flex-shrink:0}
.two{gap:7px;height:33px}
.sideSwitch{flex:1;gap:14px;margin-right:auto;font-weight:500;font-size:15px}
.sideSwitch button,.kinds button{color:var(--mut)}
.sideSwitch .on,.kinds .on,.p-tabs .on{color:white}
.sideSwitch .on{font-weight:700}
.pill{border-radius:7px;padding:0 10px;gap:6px;background:#25292e;height:30px;font-size:12px;font-weight:500}
.pill.lev{min-width:58px}
.pill:hover,.exit:hover{background:#383e46}
.kinds,.p-tabs{gap:21px;height:35px;border-bottom:1px solid var(--edge);font-weight:500}
.kinds button,.p-tabs button{height:100%;position:relative}
.kinds button:last-child{margin-left:auto}
.kinds .on:after,.p-tabs .on:after{content:'';position:absolute;height:2px;border-radius:1px;bottom:-1px;inset-inline:0;background:#f4f4f6}
.available,.est,.assets>div{justify-content:space-between;color:#989fa8;font-size:12px}
.available b,.est b,.assets b{font-size:12px;color:#e1e4e9;font-weight:500}
.fields{display:grid;gap:10px}
.dev .fields{gap:18px}
.field{gap:7px;padding:0 11px;height:clamp(37px,4.6vh,47px);border-radius:8px;background:#202429;border:1px solid transparent;min-width:0}
.field:focus-within{border-color:#a6b1bc}
.field span,.market{font-size:12px;color:#a0a6af;white-space:nowrap}
.field input{min-width:0;outline:0;flex:1;text-align:right;font-size:14px;font-weight:500;width:50%}
.field input::placeholder{color:#707780}
.field b{font-weight:500;min-width:40px;text-align:right;font-size:12px}
.extras{display:flex;gap:8px}.extras .field{padding:0 6px}.extras .field b{display:none}
.size-slider{position:relative;padding-top:2px}
input[type=range]{display:block;width:100%;height:14px;cursor:pointer;accent-color:#f3f4f6;margin:0}
.size-slider input{appearance:none;background:linear-gradient(to right,#e6e9ec var(--f,0%),#363b43 var(--f,0%)) left center / 100% 3px no-repeat}
.size-slider input::-webkit-slider-thumb{appearance:none;border:3px solid white;width:13px;height:13px;border-radius:50%;background:#202428;box-shadow:0 2px 5px #0004}
.size-slider div{display:flex;justify-content:space-between}
.size-slider button{font-size:10.5px;color:var(--mut);padding:5px 0 0}
.subopt{justify-content:space-between;font-size:12px}
.subopt i,.scope i{display:grid;place-items:center;width:15px;height:15px;border:1.5px solid #676e77;border-radius:4px}
.checked i{background:#f1f3f6;color:#111519;border-color:transparent}
.valid{color:#b5bbc5;border-bottom:1px dashed #727880}
.buy-sell{display:flex;gap:10px}
.buy-sell button{flex:1;height:clamp(39px,4.7vh,47px);font-size:14px;font-weight:700;color:#091b18;border-radius:8px}
.buy-sell button:hover{color:#080b0f;filter:brightness(1.08)}
.dev .buy-sell button{border-radius:24px}
.buy{background:var(--up)}.sell{background:var(--dn);color:#270911!important}
.positions{grid-column:1/3;overflow:hidden;display:flex;flex-direction:column}
.p-tabs{height:44px;flex:none;padding:0 18px;color:var(--mut);gap:25px;overflow:auto}
.p-tabs .restore{margin-left:auto;font-size:11px;color:#9096a0;gap:5px}
.table-scroll{overflow:auto;flex:1;scrollbar-width:thin}
table{width:100%;text-align:left;border-collapse:collapse;white-space:nowrap;font-size:12px;font-weight:500}
th,td{padding:0 7px;height:39px}
th{color:var(--mut);font-weight:400;font-size:11px;height:33px}
td{border-top:1px solid #ffffff09}
td:first-child,th:first-child{padding-left:18px}
td:last-child,th:last-child{padding-right:18px;text-align:right}
.posname{gap:6px;font-weight:600}
.posname i{border-radius:4px;font-weight:500;font-size:11px;padding:3px 5px;background:#21c99b19}.posname i.negative{background:#f45c7419}
.posname small{font-size:10px;color:#a8adb7;background:#22262b}
.exit{padding:5px 11px;background:#25292e;border-radius:5px;font-size:11px}
td b{font-weight:500}
.positive{color:var(--up)!important}.negative{color:var(--dn)!important}
.none{color:var(--mut);text-align:center;margin:28px auto}
.assets strong{font-size:14px}.assets button{color:var(--mut);margin-left:8px;vertical-align:middle}
.assets>div{display:flex;align-items:center;margin-top:clamp(9px,1.3vh,18px)}
dialog.pop{background:#1b1f23;padding:24px;box-shadow:0 25px 95px #000b;width:min(380px,90vw);color:white;border-radius:21px;border:1px solid #ffffff25}
.pop::backdrop{background:#0102059c;backdrop-filter:blur(6px)}
.d-head{justify-content:space-between;font-size:19px;font-weight:700;margin-bottom:18px}
.pop p{color:#ced3db;line-height:1.7;font-size:14px}.pop small{color:#a8aeb7;line-height:1.7}
.d-actions{justify-content:flex-end;margin-top:26px;gap:10px}
.large-num{font-weight:600;font-size:34px;display:block;text-align:center;margin:20px auto}
.choices,.options{justify-content:space-between;gap:5px;margin:16px 0}
.choices button,.options button{font-size:13px;padding:9px 0;background:#ffffff0b;border-radius:8px;flex:1}
.options button.on,.choices button:hover{box-shadow:inset 0 0 0 1px #fffd}
.fill{width:100%}
.split-line{position:absolute;inset:0 auto 0 var(--cut);transform:translateX(-50%);width:30px;cursor:ew-resize;touch-action:none;display:grid;place-items:center;z-index:6}
.split-line:before{content:'';width:1.5px;background:white;position:absolute;top:0;bottom:0;box-shadow:0 0 12px #000}
.split-line b{box-shadow:0 2px 10px #0005;background:#f6f8fa;border-radius:50%;display:grid;place-items:center;width:36px;height:36px;color:#111;position:absolute}
.loupe{position:absolute;pointer-events:none;z-index:7;overflow:hidden;width:206px;height:206px;border-radius:50%;border:2px solid #eeeeefcb;box-shadow:0 6px 32px #0009,0 0 0 5px #fff2;transform:translate(-50%,-50%)}
.enlarged{position:absolute;top:50%;left:50%;transform-origin:left top;background:#0b0d11}
.probe{position:fixed;width:1366px;height:740px;visibility:hidden;pointer-events:none;left:0;top:0;z-index:-3}
[data-stage="1"] .sky{background:radial-gradient(ellipse 60% 65% at 48% 40%,#333843,#15181d 70%,#08090b)}
.setup-wrap,.report-wrap{display:grid;min-height:calc(100svh - 84px);place-items:center;padding:18px 0 38px}
.mac,.reader{width:min(100%,1000px);border:1px solid #ffffff24;box-shadow:0 36px 75px -18px #000a,0 4px 12px #0002;border-radius:24px;overflow:hidden}
.mac{display:grid;grid-template-columns:212px auto;min-height:clamp(530px,74vh,710px);background:#1e1e20;font-size:14px}
.mac aside{display:flex;flex-direction:column;background:linear-gradient(128deg,#303034,#242426 60%);border-right:1px solid #ffffff17;padding:16px;gap:4px}
.lights,.mac aside strong,.folder,.setup-head,.source,.scope-list,.mac h4,.mac-actions,.platforms,.local{display:flex;align-items:center}
.lights{gap:8px}.lights i{height:12px;width:12px;background:linear-gradient(#ff7068,#ff574e);border-radius:50%;box-shadow:inset 0 1px 1px #fff7}
.lights i:nth-child(2){background:#ffbf2a}.lights i:nth-child(3){background:#28c93e}
.mac aside strong{gap:11px;font-size:19px;margin:25px 10px 16px}
.folder,.mac aside button{border-radius:23px;padding:0 14px;gap:11px;justify-content:flex-start;height:40px;font-weight:500}
.folder{margin:0 0 23px;height:36px;background:linear-gradient(#ffffff23,#ffffff1b);box-shadow:0 2px 6px #0002,inset 0 1px #ffffff2b}
.mac aside small{font-size:12px;margin:6px 12px;color:#a2a3a5}
.mac aside button.chosen,.mac aside button:hover{background:#ffffff20;box-shadow:inset 0 0 0 1px #ffffff13}
.mac .joint{border-top:1px solid #ffffff20;padding-top:14px;margin:16px 4px}
.mac .joint button{width:100%;justify-content:space-between;background:none;box-shadow:none;padding:0 6px}
.joint i{display:flex;align-items:center;border-radius:24px;background:#545558;width:36px;height:21px;padding:2px}
.joint i:before{content:'';width:17px;height:17px;background:white;border-radius:50%}
.joint .chosen i{justify-content:flex-end;background:#eee}.joint .chosen i:before{background:#222}
.spacer{flex:1}
.mac article{padding:26px 30px 19px;display:flex;flex-direction:column;min-width:0}
.setup-head,h4,.platforms,.mac-actions,.r-head,.summary,.r-nav,.value,.r-foot{justify-content:space-between}
h2,h3,h4,p{margin:0}
.setup-head{border-bottom:1px solid #ffffff1a;padding-bottom:20px}
.setup-head h2{font-size:22px;letter-spacing:-.045em}
.local{font-size:12px;gap:8px;padding:8px 13px;border-radius:19px;background:#ffffff10;border:1px solid #ffffff13;color:#ddd}
.local i,.signal{height:7px;width:7px;border-radius:50%;background:var(--up)}
.mac h4{font-size:15px;justify-content:flex-start;gap:12px;margin:24px 0 16px}
.mac h4 small,.platforms small{color:#aaaeb4;font-weight:400;font-size:12px}
.mac h4 button{margin-left:auto;color:#d0d2d5;font-weight:400;font-size:12px}
.platforms{background:#ffffff09;border:1px solid #ffffff17;border-radius:13px;padding:17px 18px;gap:19px}
.platforms span{display:flex;align-items:center;gap:10px;font-weight:600}
.platforms svg:last-child{margin-left:auto}
.scope-list{justify-content:space-between;gap:12px;flex-wrap:wrap}
.scope{gap:7px;font-size:13px;line-height:25px}
.divide{border-top:1px solid #ffffff1a;margin-top:23px}
.source{margin-bottom:10px;gap:13px}
.source>span{width:95px;font-size:13px;flex-shrink:0}
.source button{border-radius:11px;flex:1;height:43px;justify-content:flex-start;min-width:0;background:#2b2b2e;border:1px solid #ffffff0f;padding:0 13px;font-size:13px;gap:8px}
.source button:hover{border-color:#ffffff42}
.source b{color:#afb0b6;font-size:12px;font-weight:400;margin-left:9px;overflow:hidden;text-overflow:ellipsis}
.source button svg:last-child{margin-left:auto;color:#96999e}
.mac-actions{margin:22px -7px 0;padding:6px 6px 6px 19px;border-radius:40px;background:linear-gradient(#ffffff21,#ffffff14);box-shadow:inset 0 1px 1px #ffffff35,0 2px 8px #0004}
.mac-actions span{font-size:12px;color:#c7c9ce}.mac-actions .primary{border-radius:40px}
.stage-title{gap:9px;font-size:17px;font-weight:700}.stage-title small{font-size:12px;color:#aaa;min-width:32px}
.signal{width:8px;height:8px;background:var(--dn);box-shadow:0 0 13px #f45c7466}
.signal.ok{background:var(--up);box-shadow:0 0 13px #21c99b55}
.issue-nav{gap:5px;overflow:auto;scrollbar-width:none}
.issue-nav button{color:#aaaeb5;font-size:13px;padding:9px 14px;border-radius:10px}
.issue-nav button:hover{color:#fff}.issue-nav button.on{background:#ffffff16;color:white;box-shadow:inset 0 0 0 1px #ffffff1f}
.review{--tint:#ff5c72}
.beam{position:absolute;inset:0 0 auto;height:var(--p,0%);background:linear-gradient(transparent 0%,#b9dcff06 75%,#c1dfff41);border-bottom:1px solid #cbf4ff;box-shadow:0 3px 25px -4px #a0deff6e;transition:height .42s linear;pointer-events:none}
.fixed{--tint:var(--up)}
.bbox,.tip{position:absolute;z-index:3;animation:appear .32s var(--ease)}
@keyframes appear{from{opacity:.2;transform:translateY(6px)}to{opacity:1;transform:none}}
.bbox{border:2px solid var(--tint);border-radius:10px;box-shadow:0 0 0 2500px #00000040,0 0 22px #0004;pointer-events:none}
.tip{width:240px;padding:16px;background:linear-gradient(145deg,#292d33fa,#1a1e24fa);border:1px solid #ffffff30;box-shadow:0 14px 35px #0006;border-radius:16px}
.tip small{font-size:11px;letter-spacing:.01em;color:var(--tint);font-weight:600}
.tip strong{display:block;font-size:16px;margin-top:6px}
.tip p{display:flex;align-items:center;font-size:11px;gap:5px;color:#aeb5bc;margin:13px 0 17px}
.tip p b,.tip p em{font-weight:600;color:#fff}
.tip p em{color:var(--tint)}.tip p span{flex:1}
.tip>div{display:flex;justify-content:space-between;border-top:1px solid #ffffff1c;padding-top:11px}
.tip button{font-size:12px;font-weight:500}.next-mark{color:#b5bdc5}
.reader{background:#f4f6fa;color:#151c30;width:min(100%,1130px);font-size:14px;--blue:#235ffc;--rline:#e2e7ee;--dim:#62718a}
.r-head,.rtabs,.summary,.stats,.r-nav,.r-foot,.value,.evidence strong,.fix strong,.value b{display:flex;align-items:center}
.r-head{background:white;padding:0 26px;gap:30px;border-bottom:1px solid var(--rline)}
.r-head>strong{font-size:19px;letter-spacing:-.035em}
.rtabs{gap:26px;margin-right:auto}
.rtabs button{height:62px;color:var(--dim);border-bottom:2px solid transparent;font-weight:500}
.rtabs .sel{color:var(--blue);border-bottom-color:var(--blue)}
.export,.r-nav button,.r-foot .blue{border-radius:9px;border:1px solid #dbe3ef;padding:8px 14px;background:white;font-size:13px}
.r-nav button:hover,.export:hover,.r-foot .blue:hover{border-color:#92affd}
.summary{padding:24px 28px}
.summary h2{font-size:23px;display:flex;align-items:center;margin-bottom:8px;gap:11px;letter-spacing:-.035em}
.summary small,.reader p,.reader h4 small{font-size:13px;font-weight:400;color:var(--dim)}
.badge{color:#cd3449;background:#ffe5e8;border-radius:6px;font-size:12px;padding:4px 7px;font-weight:500;letter-spacing:0}
.badge.passed{color:#008760;background:#def6ef}
.stats{text-align:right;gap:35px;font-size:12px;color:var(--dim)}
.stats b{display:block;font-size:23px;color:#151c30;margin-bottom:2px}
.stats div:nth-child(2) b{color:#d6374a}.stats div:nth-child(3) b{color:#078f63}
.r-body{display:grid;grid-template-columns:27% minmax(0,1fr);padding:0 22px;gap:17px}
.r-body>*{background:white;border-radius:16px;padding:21px;border:1px solid var(--rline);min-width:0}
.r-body aside{padding:18px 12px 12px}
.reader h4{font-size:16px;margin:1px 10px 12px}
.reader h4 small{margin-left:8px}
.issue-list{display:flex;flex-direction:column;gap:3px}
.issue-list button{flex-direction:column;align-items:flex-start;text-align:left;padding:11px 13px;gap:6px;border-radius:11px}
.issue-list span,.r-nav span{font-size:11px;color:var(--dim);font-weight:500}
.issue-list strong{font-weight:500}
.issue-list .sel,.issue-list button:hover{background:#eef3ff;color:var(--blue)}
.issue-list .sel{box-shadow:inset 0 0 0 1px #cbdcff}
.r-nav{gap:7px;min-height:26px;color:var(--dim)}
.r-nav span{font-size:13px}
.r-nav b{font-size:12px;margin-left:auto;margin-right:8px;font-weight:500}
.r-nav button{padding:5px;border-radius:7px}
.reader h3{font-size:21px;margin:5px 0 6px;letter-spacing:-.03em}
.reader p{line-height:1.7}
.evidence{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:16px 0}
.evidence section{border-radius:13px;border:1px solid var(--rline);min-width:0;overflow:hidden}
.evidence strong,.value{font-size:13px;gap:7px;font-weight:500;padding:11px 14px}
.value{font-size:12px;color:var(--dim)}.value b{font-weight:600;color:#141a24;gap:7px}
.value i{height:11px;width:11px;border-radius:3px}
.proof{display:grid;place-items:center;height:clamp(136px,17vh,182px);color:#eff4fb;background:var(--paper);padding:0 10px}
.proof>div{border-radius:10px;border:1.5px solid #18bc8c;padding:9px 11px;max-width:100%}
.proof.fail>div{border-color:#ff5267}
.proof .quote{display:grid;color:var(--up);gap:3px}.quote b{font-size:24px}
.pnl{font-size:15px;font-weight:500}
.leverage{display:flex;align-items:center;gap:23px;font-weight:500}.leverage b{font-weight:500;background:#24282d;border-radius:6px;padding:6px 10px}
.limit-tabs{font-size:12px;color:#a0a4aa;margin-top:12px}.limit-tabs strong{display:inline;color:white;padding:0 0 4px;border-bottom:2px solid white}
.exbtn{display:flex;gap:9px}.exbtn b{padding:11px 20px;color:#111;background:var(--up);font-size:12px;border-radius:var(--r)}.exbtn b+b{background:var(--dn)}
.exfield{display:grid}.exfield div{display:flex;align-items:center;justify-content:space-between;font-size:12px;gap:22px;padding:10px 12px;border-radius:7px;background:#22272c;color:#aeb2bf}
.exfield b{color:#eee;font-weight:500}
.fix{border-radius:11px;background:#eff4ff;padding:14px 17px;font-size:13px;line-height:1.5;color:#354563}
.fix strong{color:#2256cf;padding:0;margin-bottom:6px}
.r-foot{font-size:13px;padding:18px 25px;gap:13px;color:var(--dim)}
.r-foot button:first-child{margin-right:auto}.r-foot span{font-size:12px}
.r-foot .blue{font-weight:500;padding:11px 16px;color:var(--blue)}
.r-foot .solid{background:var(--blue);color:white;border-color:var(--blue)}
.r-foot .solid:hover{background:#114fdc}
.history{background:white;margin:0 24px;padding:19px;border-radius:16px;overflow:auto}
.history table{margin-top:24px}.history th{color:var(--dim);font-size:13px}.history td{border-top:1px solid var(--rline);height:48px;font-size:13px}
@media(min-width:811px) and (max-height:840px){
 header.bar{height:59px}.workspace{min-height:58px;padding-bottom:8px}
 .marketplace{height:max(612px,calc(100svh - 135px))}
 .terminal{grid-template-rows:62px minmax(0,1fr) 144px}
 .trade{gap:6px;padding:12px 14px}.assets{padding:13px 14px}
 .trade .two{height:30px}.kinds{height:29px}
 .field{height:36px}.footnote{display:none}.trade .buy-sell button{height:38px}
 .p-tabs{height:39px}th{height:29px}td{height:36px}
 .report-wrap,.setup-wrap{min-height:calc(100svh - 64px);padding:8px 0 12px}
 .r-head{height:54px}.rtabs button{height:54px}.summary{padding:16px 24px}.r-foot{padding:11px 24px}
 .r-body article{padding:15px 19px}.evidence{margin:12px 0}.issue-list button{padding:10px 12px}
}
@media(min-width:811px) and (max-width:1220px){
 :root{--unit:18px}.terminal{grid-template-columns:minmax(0,1fr) 23% 26%}
 .graphbar{gap:10px;padding:0 10px}.periods button{padding:0 5px}
 .series>div:last-child{display:none}.brandword{font-size:17px}.switch button{padding:0 11px}
 .p-tabs{gap:17px}th,td{padding:0 4px;font-size:11px}
 .trade,.assets{padding-left:12px;padding-right:12px}.pill{padding:0 6px}.sideSwitch{gap:8px;font-size:14px}
 .ticker{gap:16px}.mac{grid-template-columns:190px minmax(0,1fr)}
}
@media(min-width:811px) and (max-width:1060px){
 .series>div:nth-last-child(-n+2),.project small,.identity small,.identity i,.graphbar button span,.footnote{display:none}
 .bar nav{gap:11px}.bar nav span{width:14px}.terminal{grid-template-columns:minmax(0,1fr) 221px 245px}
 .periods button{padding:0 3px;font-size:11px}.chartSwitch{gap:6px}.chartSwitch:after{display:none}
 .r-body{grid-template-columns:220px minmax(0,1fr);gap:10px;padding:0 10px}.r-body article{padding:14px}
 .exbtn b{padding:11px 10px}.pill{font-size:11px}.exfield div{gap:8px}
 .issue-nav button{padding:9px 8px}
}
@media(max-width:810px){
 :root{--unit:13px}
 header.bar{height:94px;align-items:flex-start;padding-top:14px}
 .bar nav{top:61px;width:calc(100% - 38px);gap:7px;justify-content:space-between}
 .bar nav button{font-size:12px;gap:4px}.bar nav span{width:clamp(7px,4.4vw,28px)}.bar nav button i{width:4px;height:4px}
 .identity{font-size:17px;gap:7px;height:32px}.identity small{font-size:12px}.identity i{height:12px}
 .tools{font-size:12px;gap:6px}.tools button{height:32px;padding:0 11px}.tools button:last-child{width:32px}
 .workspace{flex-wrap:wrap;gap:11px;padding:7px 0 12px}.project{font-size:13px;gap:6px}
 .project small{font-size:10px;padding:2px 4px}.brandword{font-size:15px;gap:3px}.brandword svg{width:18px}
 .switch{order:3;position:static;transform:none;justify-content:space-between;width:100%;padding:3px;border-radius:11px}
 .switch button{height:31px;padding:0 6px;flex:1;font-size:12px;gap:4px}
 .rightTools{gap:8px}.primary,.quiet,.lens-btn{height:35px;border-radius:10px;font-size:12px;padding:0 11px;gap:5px}
 .lens-btn{width:33px;height:33px;padding:0}.lens-btn svg{width:16px}
 .marketplace{height:max(560px,calc(100svh - 212px));border-radius:14px;max-height:800px}
 .terminal{grid-template-columns:100%;grid-template-rows:auto 38px minmax(0,1fr);gap:0}
 .ticker{padding:13px;gap:10px 14px;flex-wrap:wrap}
 .symbol{gap:5px}.symbol svg{width:22px}.symbol button svg{width:15px}.symbol strong{font-size:16px}
 .last{margin-left:auto}.last b{font-size:18px}.last span{font-size:10px}
 .series{flex-basis:100%;gap:8px;overflow:auto;scrollbar-width:none}.series small{font-size:10px}.series b{font-size:10px}
 .mobile-tabs{display:flex;justify-content:space-around;align-items:stretch;background:#101316;color:var(--mut);border-block:1px solid var(--edge)}
 .mobile-tabs button{font-size:13px;padding:0 8px}.mobile-tabs button.on{border-bottom:2px solid white;color:white;font-weight:700}
 .terminal .graph,.terminal .trade,.terminal .book,.terminal .positions,.terminal .assets{display:none}
 .terminal[data-screen="0"] .graph,.terminal[data-screen="1"] .book,.terminal[data-screen="2"] .trade,.terminal[data-screen="3"] .positions{display:flex;grid-column:1/2}
 .graphbar{padding:0 10px;gap:10px;height:38px}.graphbar .periods{flex:1;justify-content:space-between;gap:0}.periods button{font-size:11px;padding:0 4px}.graphbar>button span,.chartSwitch:after{display:none}
 .chartSwitch{gap:7px}.chartSwitch svg{width:16px}.wide .graph{inset:0}.trade{gap:8px;padding:14px 17px}
 .p-tabs{gap:14px;padding:0 12px;overflow:auto;scrollbar-width:none;font-size:12px}.p-tabs .restore{font-size:0;gap:0}
 .positions table,.positions tbody{display:block}.positions thead{display:none}
 .positions tr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:14px;border-bottom:1px solid var(--edge)}
 .positions td{font-size:12px;padding:0;height:auto;border:0;white-space:normal}.positions td:first-child{grid-column:1/3}.positions td:last-child{text-align:left}
 .positions td:before{content:attr(data-label);display:block;color:var(--mut);font-size:10px;margin-bottom:4px}
 .positions td:first-child:before{display:none}
 .issue-nav{order:3;width:100%;gap:0;justify-content:flex-start}.issue-nav button{font-size:12px;flex:1;padding:8px 7px}
 .stage-title{font-size:14px}.tip{width:222px}.review{height:max(575px,calc(100svh - 214px))}
 .mac{display:block;border-radius:18px;min-height:0}.mac aside{display:none}.mac article{padding:18px 16px 14px}
 .mac .setup-head h2{font-size:18px}.setup-head{padding-bottom:14px}.local{font-size:11px}
 .mac h4{font-size:14px;margin:19px 0 12px}.scope{font-size:12px}.scope-list{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}.scope{justify-content:flex-start}
 .platforms{padding:13px 12px}.platforms small{font-size:11px}
 .source>span{display:none}.source button{font-size:12px}.source b{font-size:11px;margin-left:0}
 .mac-actions{margin:14px 0 0;align-items:center;padding:6px 6px 6px 13px;gap:6px}.mac-actions span{font-size:10px}
 .setup-wrap,.report-wrap{padding:10px 0 24px;min-height:0}
 .reader{border-radius:16px}.r-head{padding:0 12px;gap:13px}.r-head>strong{font-size:15px}
 .rtabs{gap:11px}.rtabs button{font-size:11px;height:46px}.export{font-size:0;gap:0;padding:7px}
 .summary{padding:15px 13px}.summary h2{font-size:15px;gap:4px;margin-bottom:5px}.badge{font-size:10px;padding:3px 5px}.summary small{font-size:10px}
 .stats{gap:8px;font-size:10px}.stats b{font-size:14px}.stats>div:first-child{display:none}
 .r-body{display:flex;flex-direction:column;gap:9px;padding:0 8px}
 .r-body aside{padding:0;border:0;background:none}.r-body h4{display:none}
 .issue-list{flex-direction:row;overflow:auto;gap:6px;scrollbar-width:none}.issue-list button{padding:9px;gap:3px;background:white;font-size:12px}
 .issue-list .sel{background:#e5edff}
 .issue-list span{font-size:10px}.r-body article{padding:13px}.reader h3{font-size:17px}.reader p{font-size:11px}
 .evidence{gap:6px;margin:12px 0}.evidence strong,.value{font-size:11px;padding:8px;gap:4px}
 .proof{height:108px;overflow:hidden;padding:0}.proof>div{padding:5px}
 .proof .quote b{font-size:15px}.pnl{font-size:10px}.exbtn{gap:4px}.exbtn b{font-size:9px;padding:8px 5px;white-space:nowrap}
 .exfield div{font-size:9px;padding:5px;gap:7px}.exfield b{font-size:9px}.value{font-size:9px}.value b{gap:3px}
 .leverage{gap:8px;font-size:11px}.leverage b{padding:4px 6px}.limit-tabs{font-size:10px}
 .fix{padding:10px;font-size:11px}.fix strong{margin-bottom:4px}
 .r-foot{padding:11px;gap:8px;font-size:11px}.r-foot span{display:none}.r-foot .blue{font-size:11px;padding:9px 10px}.history{margin:0 8px;padding:12px}
}
@media(max-width:370px){
 .project small,.lens-btn,.identity small,.identity i,.symbol button,.r-head strong{display:none}.graphbar{gap:6px}.stats>div:nth-child(3){display:none}
 .bar nav span{width:6px}.r-foot button:first-child{font-size:0;gap:0}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
.compare-caption{position:absolute;left:50%;top:9px;transform:translateX(-50%);z-index:7;display:flex;gap:14px;border-radius:12px;padding:10px 16px;background:#30343bec;border:1px solid #ffffff27;box-shadow:0 3px 14px #0004;font-size:12px;pointer-events:none;white-space:nowrap;animation:caption 2.3s both}
.compare-caption b{font-weight:500}.compare-caption b+b{border-left:1px solid #ffffff44;padding-left:14px}
@keyframes caption{0%{opacity:0}14%,66%{opacity:1}100%{opacity:0}}
.show-change{outline:1px solid white;animation:flash 1.4s both}
@keyframes flash{0%,45%{outline-color:#fff;box-shadow:0 0 0 5px #fff2}100%{outline-color:transparent;box-shadow:none}}
.demo-pointer{position:fixed;z-index:30;left:-3px;top:-3px;pointer-events:none;filter:drop-shadow(0 1px 3px #0006);transition:transform .5s cubic-bezier(.21,.8,.24,1),opacity .18s;transform:translate(53vw,29vh);opacity:0}
.demo-pointer svg{transform-origin:3px 3px}
.demo-pointer i{position:absolute;left:-14px;top:-14px;width:34px;height:34px;border-radius:50%;box-shadow:0 0 0 1px #0004;border:2px solid #fff7;animation:clickring .4s ease-out both}
@keyframes clickring{from{transform:scale(.25)}to{opacity:0;transform:scale(1.3)}}
@media(prefers-reduced-motion:reduce){.compare-caption{display:none}}
@media(min-width:811px) and (max-width:945px){
 .series>div:nth-last-child(3),.positions th:nth-child(5),.positions td:nth-child(5):not(:last-child),.positions th:nth-child(6):not(:last-child),.positions td:nth-child(6):not(:last-child){display:none}
 .positions tr:has(>:nth-child(8))>:nth-child(5){display:none}
 .positions tr:not(:has(>:nth-child(8)))>:nth-child(5){display:table-cell}
}
@media(min-width:811px) and (max-height:748px){
 .marketplace{height:max(575px,calc(100svh - 130px))}
 .terminal{grid-template-rows:58px minmax(0,1fr) 136px}
 .p-tabs{height:36px}td{height:34px}
 .trade{gap:5px;padding-block:10px}.kinds{height:27px}
}
@media(max-width:810px){.tip{max-width:calc(100% - 20px)}.demo-pointer{display:none}}
.ob-board {
  --ob-up:#21c99b;--ob-down:#f45c74;--ob-dim:#8a919b;--ob-br:#272b30;
  --ob-pad:13px; --ob-mid:36px; --ob-rail:33px; --ob-controls:36px;
  position:relative; display:flex;flex-direction:column;width:100%;height:100%;min-width:0;min-height:0;
  color:#f0f2f5;letter-spacing:0;line-height:1;font-size:12px;font-weight:500;
  font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;isolation:isolate;
}
.ob-board.ob-narrow {--ob-pad:10px;font-size:11px;}
.ob-board.ob-short {--ob-rail:29px; --ob-mid:32px; --ob-controls:32px}
.ob-board button {font:inherit;letter-spacing:inherit;border:0;background:none;color:inherit;cursor:pointer;margin:0;padding:0;border-radius:0;line-height:1;touch-action:manipulation;outline-offset:-2px}
.ob-board button:focus-visible {outline:1px solid #b9bec6}
.ob-board svg {flex:none;display:block}
.ob-tabs {flex:0 0 42px;height:42px;border-bottom:1px solid var(--ob-br);display:flex;gap:19px;padding:0 var(--ob-pad);align-items:stretch}
.ob-tabs .ob-tab {font-weight:700;font-size:14px;position:relative;color:var(--ob-dim)}
.ob-tab[aria-selected=true],.ob-tab:hover {color:#f0f2f5}
.ob-tab[aria-selected=true]::after {position:absolute;content:"";bottom:-1px;left:0;right:0;height:2px;background:currentColor;}
.ob-filters {display:flex;align-items:center;gap:4px;padding:1px var(--ob-pad) 0;flex:0 0 var(--ob-controls)}
.ob-filters .ob-filter {display:grid;place-items:center;height:23px;width:23px;border-radius:4px;opacity:.55}
.ob-filters .ob-filter:first-child {margin-left:-3px}
.ob-filters .ob-filter[aria-pressed=true],.ob-filters .ob-filter:hover {opacity:1;background:#272c32}
.ob-selector {position:relative;z-index:3;margin-left:auto}
.ob-selector .ob-tick {display:flex;gap:9px;font-weight:500;font-size:11px;align-items:center;background:#1c2025;padding:0 7px 0 8px;min-width:57px;justify-content:space-between;border-radius:4px;height:21px}
.ob-tick svg {color:var(--ob-dim)}
.ob-tick[aria-expanded=true] svg {transform:rotate(180deg)}
.ob-options {position:absolute;top:calc(100% + 4px);right:0;min-width:84px;padding:4px;border:1px solid #343b42;border-radius:6px;background:#1a1f25;box-shadow:0 6px 18px #0006}
.ob-options .ob-option {display:flex;justify-content:space-between;align-items:center;padding:0 8px;font-size:12px;width:100%;height:27px;border-radius:4px}
.ob-option[aria-checked=true],.ob-option:hover {background:#2d343c}
.ob-section {display:flex;min-height:0;flex:1;flex-direction:column}
.ob-section[hidden],.ob-filters[hidden],.ob-board [hidden] {display:none}
.ob-board .ob-columns {display:grid;align-items:center;grid-template-columns:1.16fr 1fr 1fr;column-gap:2px;text-align:right;padding:0 var(--ob-pad);width:100%}
.ob-board .ob-columns span:first-child {text-align:left}
.ob-header {flex:0 0 25px;color:var(--ob-dim);font-size:11px;font-weight:500;letter-spacing:-.18px;padding-bottom:2px!important}
.ob-header.ob-history-head {flex-basis:32px;padding-bottom:0!important}
.ob-narrow .ob-header {font-size:10.5px;letter-spacing:-.25px}
.ob-stack {display:flex;flex:1 1 0;flex-direction:column;min-height:0}
.ob-stack .ob-entry {position:relative;flex:1 1 0;min-height:0;cursor:pointer;letter-spacing:-.12px}
.ob-entry::before {content:'';position:absolute;inset:0 0 0 auto;width:100%;transform-origin:right center;transform:scaleX(var(--ob-depth,0));background:var(--ob-ink);opacity:.145;pointer-events:none;transition:transform .47s cubic-bezier(.23,.65,.29,1)}
.ob-entry:hover,.ob-center:hover {background-color:#ffffff0a}
.ob-entry:hover:before {opacity:.23}
.ob-entry span {position:relative;z-index:1}
.ob-sell {--ob-ink:var(--ob-down)}.ob-buy {--ob-ink:var(--ob-up)}
.ob-entry span:first-child {color:var(--ob-ink)}
.ob-board .ob-center {display:flex;align-items:center;gap:9px;flex:0 0 var(--ob-mid);padding:0 var(--ob-pad);font-size:inherit}
.ob-board .ob-quote {display:flex;align-items:center;gap:3px;color:var(--ob-up);font-size:19px;font-weight:600;letter-spacing:-.4px}
.ob-narrow .ob-quote {font-size:17px}
.ob-mark {font-size:11px;color:#a9b0b9;display:inline-block;border-bottom:1px dashed #818993;line-height:1.25}
.ob-ratio {display:flex;align-items:center;gap:7px;padding:0 var(--ob-pad);flex:0 0 var(--ob-rail);font-size:11px;font-weight:500}
.ob-ratio span:first-child {color:var(--ob-up)}
.ob-ratio span:last-child {color:var(--ob-down)}
.ob-meter {height:5px;position:relative;flex:1;overflow:hidden;border-radius:1px;background:var(--ob-down)}
.ob-meter::before {content:'';position:absolute;top:0;bottom:0;left:-2px;background:var(--ob-up);width:var(--ob-share);transform:skew(-26deg);box-shadow:2px 0 0 #101316;transition:width .45s}
.ob-trades {padding-bottom:6px}
.ob-trades .ob-entry span:last-child {color:#a5adb7}
.ob-static *,.ob-static *::before {transition:none!important;animation:none!important}
@media (prefers-reduced-motion:reduce){.ob-board *,.ob-board *::before {transition:none!important;animation:none!important}}
*,:after,:before{transition:none!important;animation:none!important;caret-color:transparent!important}
html,body{width:1440px;height:810px;overflow:hidden;min-height:0;position:relative;background:#090a0b;cursor:none}
.bar,.sky,main,#autoProgress{display:none!important}
#film{position:absolute;inset:0;overflow:hidden;background:radial-gradient(ellipse 68% 91% at 58% 16%,#272b32 0%,#15181e 39%,#0a0b0d 80%);letter-spacing:-.02em;isolation:isolate}
#film:before{position:absolute;inset:0;content:"";background:linear-gradient(101deg,#0002,#0000 35%,#efefef04 61%,#0000 78%)}
#film .placed{position:absolute;top:0;left:0;transform-origin:0 0}
#film .mounted{position:absolute;inset:0;transform-origin:50% 50%}
#film .terminal{grid-template-rows:75px 505px 160px;gap:4px;font-size:13px}
#film .p-tabs{height:43px}
#film td{height:38px}#film th{height:32px}
#film .kinds{height:35px}#film .field{height:43px}
#film .buy-sell button{height:44px}#film .trade{padding:16px}
#film .footnote{display:flex}
#film .trade .two{height:32px}
#film .stageBoard{width:1360px;height:748px;position:absolute;left:0;top:0}
.device{position:absolute;inset:0;overflow:hidden;background:#050607;border-radius:24px;box-shadow:0 0 0 1px #56606c73,0 0 0 5px #090a0d,0 0 0 6px #fff2,0 24px 38px -16px #0008}
.device:after,.mac:after{content:"";inset:0;position:absolute;pointer-events:none;border-radius:inherit;box-shadow:inset 0 1.5px 1px #ffffff13}
.labelTop{position:absolute;left:0;right:0;top:-93px;font-size:36px;font-weight:500;letter-spacing:-.02em;display:flex;align-items:center;gap:15px;justify-content:center}
.labelTop svg{width:42px;height:42px}
#film .mac{width:1000px;height:610px;min-height:610px;position:absolute;top:0;left:0;box-shadow:inset 0 1px 1px #fff2,0 0 0 1px #08090c,0 34px 70px -14px #000b}
#film .mac h4{margin:22px 0 14px}
#film .mac .source{position:relative}
#film .mac .source>button{height:47px;overflow:hidden}
#film .mac .scope{font-size:14px}
#film .mac .local{font-weight:500;color:#d4d8dd}
#film .mac .folder{margin-bottom:19px}
#film .mac aside .joint{padding-top:10px}
#film .mac .mac-actions{margin-bottom:4px}
#film .joint button{background:transparent;box-shadow:none}
#film .joint button i{display:flex;justify-content:flex-start;position:relative}
#film .joint button i:before{display:none}
#film .joint button u{height:17px;width:17px;background:white;border-radius:50%;position:absolute;top:2px;left:2px;box-shadow:0 2px 4px #0005}
#film .mac .lights{margin-left:2px}
#film .mac .lights i{width:12px;height:12px}
#film .mac .source i{display:grid;place-items:center;border-radius:50%;background:#c4c8ce15;color:#bcd3cc;width:20px;height:20px;margin-left:auto}
#film .mac .source i svg{margin:0;color:#89e2ba}
#film .source b{color:#c8cace;font-size:13px}
#film .titleApp{letter-spacing:-.03em}
.screenGlow{position:absolute;inset:-50px;background:radial-gradient(ellipse at 50% 47%,#d6e2f922,#889ab60a 50%,transparent 74%)}
.scanSlice{position:absolute;inset:0;background:linear-gradient(90deg,transparent 15%,#c3dcff04 56%,#d6efff38);border-right:2px solid #d7f5ff;box-shadow:12px 0 31px -14px #ebffff69}
.stageBoard .beamline{position:absolute;top:0;left:0;bottom:0;width:3px;background:#d3f3ff;box-shadow:0 0 14px #91d9ff,0 0 50px #39aeff}
.highlight{position:absolute;border-radius:9px;border:1.7px solid #ff5267;box-shadow:0 0 0 1px #62031538;background:rgba(255,88,104,.04)}
.highlight .pin{position:absolute;top:-14px;right:-14px;width:28px;height:27px;display:grid;place-items:center;background:#ef4359;color:#fff;box-shadow:0 2px 9px #0c0c0e66;border-radius:7px;font-weight:650;font-size:13px}
.highlight[data-name=lever] .pin{left:-13px;right:auto}
#film .cinema-card{width:455px;border-radius:25px;box-shadow:0 20px 45px #0009,0 1px #ffffff13 inset;background:linear-gradient(132deg,#2b2e33fd,#171a1efd 98%);border:1px solid #ffffff2e;position:absolute;top:0;left:0;padding:28px 30px 30px}
.cinema-card .rubric{font-size:16px;font-weight:600;color:#ff697e;display:flex;align-items:center;gap:9px;letter-spacing:.01em}
.cinema-card .rubric:before{content:'';width:8px;height:8px;background:#ff5d74;border-radius:8px}
.cinema-card h3{margin-top:9px;font-size:31px;line-height:1.3;letter-spacing:-.03em}
.cinema-card .values{border-top:1px solid #ffffff1f;margin-top:21px;padding-top:20px;display:grid;grid-template-columns:1fr 1fr;gap:18px}
.cinema-card .values span{display:flex;gap:7px;font-size:15px;color:#c9ccd2;align-items:center;margin-bottom:6px}
.cinema-card .values b{font-size:38px;font-weight:620;display:flex;align-items:center;gap:10px;letter-spacing:-.04em}
.cinema-card .values>div:nth-child(2) b{color:#ff6b7c}
#card4 .values b{font-size:26px;color:#fff}
.cinema-card .values i{width:19px;height:19px;border-radius:5px}
#film #pointer{position:absolute;top:-3px;left:-3px;transform-origin:3px 3px;filter:drop-shadow(0 2px 4px #000b)}
#film #ripple{width:52px;height:52px;position:absolute;top:0;left:0;border:2px solid #fff8;box-shadow:0 0 3px #0003;border-radius:50%}
#film .reader{width:1130px;position:absolute;top:0;left:0;border:1px solid #fff5;box-shadow:0 34px 80px #0007,0 0 1px #fff8;background:#f4f6fa}
#film .r-head{height:61px}
#film .rtabs button{height:61px}
#film .r-body article{padding:19px 21px}
#film .summary{padding:21px 25px}
#film .r-foot{padding:15px 25px}
#film .proof{height:137px}
#film .issue-list button{padding:12px 13px}
#film .r-foot button:first-child{opacity:0}
#film .r-foot button.blue{opacity:1}
#film .history{overflow:hidden;margin-inline:23px}
#film .history table{margin-top:13px}
#film .history td{height:44px}
#film .history .accepted{color:#05835e;display:inline-flex;align-items:center;gap:6px;font-weight:600}
#film .history .accepted svg{color:#05835e}
#film .history th:last-child{text-align:right}
#film .issue-list button.sel{color:var(--blue)}
#film .pnl{font-size:20px}
#film .proof>div{padding:12px 14px}
#film .history td:nth-child(4){color:#d34559}
#film .reader p{font-size:14px}
#film #stateStrip{position:absolute;left:0;top:0;display:flex;align-items:center;gap:12px;font-size:18px;font-weight:500;background:#24292dfc;box-shadow:0 10px 36px #0008;border:1px solid #ffffff35;white-space:nowrap;border-radius:40px;min-height:56px;padding:0 23px}
#film #stateStrip b{font-size:16px;font-weight:600}
#film #stateStrip svg{color:#bcd2fe}
#film #outro{color:white;display:flex;align-items:center;gap:19px;font-size:66px;letter-spacing:-.05em;font-weight:700;white-space:nowrap}
#outro path{stroke-linecap:round;stroke-linejoin:round}
#film #credit{display:flex;color:#b1b6bf;align-items:center;gap:9px;font-size:19px;font-weight:500;white-space:nowrap;letter-spacing:-.018em}
#film #credit b{color:#fff;font-weight:750}
#film .focuspad{position:absolute;top:0;left:0;box-shadow:0 0 0 4100px #0405079e;border:2px solid #ff566b;background:#ff516707;border-radius:16px}
#film .focuspad .clue{position:absolute;background:#ff5367;color:#fff;border-radius:9px;font-weight:650;padding:6px 12px;top:-19px;right:18px;font-size:17px}
#film .v-rule{height:1px;background:linear-gradient(90deg,#fff0,#ff5c72 22%,#ff5c72);transform-origin:left}
#fixedrow{color:#07875d}
/* Optical treatment and shared transitions */
#film{background:radial-gradient(ellipse at 48% 10%,#25292e,#101316 57%,#08090c)}
#film .labelTop{font-size:38px;top:-97px;gap:17px}
#film .device{box-shadow:0 0 0 1px #000,0 0 0 4px #171a1c,0 0 0 6px #69717a66,0 30px 45px -22px #000a}
#film .device:after{box-shadow:inset 0 1px #fff2,inset 0 3px 6px #0003}
#film .device:before{content:"";position:absolute;z-index:2;inset:0;pointer-events:none;background:linear-gradient(116deg,transparent 26%,#cee2f90c 49%,#e0efff03 60%,transparent 68%) 0% 0/250% 100%;background-position-x:var(--shine,100%);opacity:var(--light,1)}
#film .mac{box-shadow:inset 0 1px 1px #ffffff35,0 0 0 1px #070a0d,0 38px 85px -8px #000b;background:linear-gradient(133deg,#242527,#1d1e20 45%,#1c1e20)}
#film .mac h4{font-size:16px}
#film .mac .mac-actions{position:relative;overflow:hidden}
#film .mac .mac-actions:before{content:'';position:absolute;inset:0;transform:translateX(var(--bar-shift,-100%));background:linear-gradient(95deg,transparent 15%,#fff2,transparent 80%);pointer-events:none}
#film .mac .source>button{position:relative}
#film .mac .source>button:before{position:absolute;content:"";inset:0;background:linear-gradient(90deg,transparent,#adcbef18,transparent);transform:translateX(var(--bar-shift,-100%))}
#jointRing{border-radius:80px;border:2px solid #e5f0ff80;pointer-events:none}
#film .lev-clip{position:relative;display:block;overflow:hidden;width:25px;line-height:22px;height:22px}
#film .lev-clip span{position:absolute;inset:0}
#film .val10{color:#ff7382;font-weight:650}
#film .kinds{position:relative}
#film .kinds .on:after{display:none}
#film .kinds:before{content:'';position:absolute;bottom:-1px;left:0;width:26px;height:2px;background:#fff;transform:translateX(var(--under,0px))}
#film .focuspad{border-radius:15px}
#film .focuspad .clue{font-weight:650;font-size:16px;padding:5px 10px;top:-19px}
#film .highlight{border:2px solid #ff596c;background:#ff526712}
#film .highlight .pin{right:-11px;top:-15px;font-size:14px;width:29px;height:27px}
#film .highlight .pulse{position:absolute;inset:-3px;border:1px solid #ff536b;border-radius:11px}
#film .beamline{width:2px;box-shadow:0 0 6px #fff,0 0 20px #c2ecff,0 0 50px #b6ebff}
#film .scanSlice{background:linear-gradient(90deg,transparent,#cbf1ff0c 60%,#c3edff28);border-right:0;width:180px;inset:0 auto 0 0}
#film #stateStrip{color:#f8f9fb;font-size:17px;letter-spacing:.01em;border-radius:22px;box-shadow:0 12px 23px #0006;background:linear-gradient(135deg,#2c3238,#1c2024);gap:10px;min-height:48px;padding:0 12px 0 16px}
#film #counter{background:#f65067;color:white;padding:4px 8px;border-radius:9px;min-width:28px;text-align:center}
#film .cinema-card{background:linear-gradient(135deg,#30353afc,#191d21fb);border:1px solid #ffffff3b}
#film .cinema-card .values{gap:18px}
#film .cinema-card .values .slot{color:inherit;display:flex;gap:10px;font-size:inherit;align-items:center;margin:0;letter-spacing:-.028em;flex:none}
#film .cinema-card .values b{overflow:hidden;min-height:36px}
#film #card5 .values b{font-size:45px}
#film #card4 .values b{font-size:28px}
#film .reader{background:#f3f5f9;border-radius:23px}
#film .proof>div{font-size:20px}
#film .fix strong{gap:7px}
#film .fixedReport{height:672px;}
#film .history{padding:20px 25px;margin:0 22px;border:1px solid #e4e8ee}
#film .history h3{margin:0 0 4px}
#film .history th{height:48px;font-size:14px}
#film .history td{height:55px;font-size:15px}
#film .history td:last-child{font-size:15px}
#film .history td:nth-child(4){color:#d93651}
#film .history .accepted svg{width:19px;height:19px;stroke-width:3px}
#film #heroDatum{white-space:nowrap;display:flex;align-items:center;justify-content:center;color:#f45c74;background:#101316;border:1.7px solid #ff5367;border-radius:10px;padding:0;letter-spacing:-.02em;line-height:1.2}
#film #heroDatum b{font-weight:500;font-variant-numeric:tabular-nums}
#film #success{color:#10c191;position:absolute;line-height:0}
#film #outro svg path:last-child{opacity:0}
#film #outro{font-size:68px}
#film #credit{font-size:19px}
#film #lift{background:#fff;width:100%;height:100%}
#film #change{display:none}

#film #lift{background:radial-gradient(ellipse 80% 104% at 48% 21%,#24282e 0%,#101316 54%,#08090b 90%)}
#film .mac .mac-actions .primary{padding-inline:23px}
#film .badge{letter-spacing:0}
#film .cinema-card .values b{font-variant-numeric:tabular-nums}

#film .focuspad{box-shadow:none}
#film #dim{width:1440px;height:810px;pointer-events:none;overflow:hidden}
#film #dim svg{width:100%;height:100%;display:block}
#film #question{font-size:56px;font-weight:700;letter-spacing:-.046em;line-height:1.34;white-space:nowrap;overflow:hidden;text-align:center;color:#f5f6f7}
#film #question span{display:inline-block}
</style></head>
<body data-stage="0">
<div class="sky"></div>
<header class="bar">
 <div class="identity"><span id="brand"></span>走查验收<i></i><small>交互演示</small></div>
 <nav id="trail" aria-label="演示步骤"></nav>
 <div class="tools"><button data-act="auto"></button><button data-act="reset" title="重新开始" aria-label="重新开始"></button></div>
</header>
<main></main>
<div id="speech" class="sr" aria-live="polite"></div>
<div id="autoProgress"></div>
<script>
'use strict';
;(() => {
  'use strict'
  // Deterministic, entirely local BTC perpetual demo. Intraday views share
  // the same quarter-hour bars. Longer periods aggregate the last 24h.
  const periods = {'1m':1, '5m':5, '15m':15, '1h':60, '4h':240, '1d':1440}
  const colors = { up:'#21c99b', down:'#f45c74', tick:'#8a919b', h:'#c5cbd2',
    grid:'#202428', bg:'#101316', yellow:'#efbf59', blue:'#41bce4', coral:'#ff8979' }
  const lines = [[7,colors.yellow], [25,colors.blue], [99,colors.coral]]
  const last = 97428.60, high = 98256, low = 94105.50
  const fmt = new Intl.NumberFormat('en-US', { minimumFractionDigits:2, maximumFractionDigits:2 })
  const int = new Intl.NumberFormat('en-US', { maximumFractionDigits:0 })
  const clamp = (x,a,b)=>Math.max(a,Math.min(b,x))
  const round = x=>Math.round(x*100)/100
  const half = x=>Math.floor(x)+.5
  const pad = n=>String(n).padStart(2,'0')
  const day = d=>pad(d.getUTCMonth()+1)+'/'+pad(d.getUTCDate())
  const clock = d=>pad(d.getUTCHours())+':'+pad(d.getUTCMinutes())
  const volume = n=>(n>=1000?(n/1000).toFixed(2)+'K':n.toFixed(2))
  function random(seed) {
    return () => ((seed = Math.imul(seed,1664525)+1013904223 >>> 0) / 4294967296)
  }
  function between(anchors,x) {
    let j=1
    while(j<anchors.length-1 && anchors[j][0]<x) j++
    const [a,v] = anchors[j-1], [b,w] = anchors[j]
    return v+(w-v)*(x-a)/(b-a)
  }
  const keyframes = [
    [-250,90900], [-175,91900], [-136,93400], [-105,94700], [-75,93970], [-65,95150],
    [-41,95450], [-27,94850], [-15,96020], [-9,95310], [-3,95920],
    [0,95957],[4,94719.62],[8,95728],[10,95630],[13,94790],[16,95070],[19,94330],[23,95080],
    [25,94950],[27,95200],[30,96170],[32,96340],[36,95690],[39,95910],[40,95700],[45,95900],
    [48,96630],[50,96760],[54,96100],[58,96300],[61,95600],[65,95980],[67,95910],
    [70,96450],[72,96420],[75,97200],[77,97020],[80,97930],[82,97790],[84,97210],
    [87,97580],[91,96830],[94,96940],[96,97280],[98,97190],[99,97221],[100,last]
  ]
  function quarters(price) {
    const rng = random(985)
    const series = []
    let open = keyframes[0][1]
    for(let i=-250; i<=100; i++){
      let close = round(between(keyframes,i)+(rng()-.5)*360+(rng()-.5)*144)
      if(i===4) close=94719.62
      if(i===19) close=94312.02
      if(i===80) close=97984.32
      if(i===99) close=97221.04
      if(i===100) close=price
      let upper = round(Math.max(open,close)+12+Math.pow(rng(),1.65)*216)
      let lower = round(Math.min(open,close)-11-Math.pow(rng(),1.65)*216)
      if(i===19) lower=low
      if(i===80) upper=high
      if(i===100){ upper=round(Math.max(open,close)+58.33); lower=round(Math.min(open,close)-39.12) }
      let vol=round(41+Math.pow(rng(),3)*282+Math.abs(close-open)*.72)
      if([19,30,48,61,74,80,91].includes(i))vol=round(vol+220+rng()*359)
      series.push({open,close,upper,lower,vol})
      open=close
    }
    // Match the summary strip: 24h move +2.86%, 82,763.14 BTC, 7.98B USDT.
    const tail=series.slice(-96)
    for(const b of series)b.vol*=clamp(1+(b.close-96000)*.0002,.5,1.6)
    const scale=82763.14/tail.reduce((total,b)=>total+b.vol,0)
    for(const b of series)b.vol=round(b.vol*scale)
    tail[95].vol=round(82763.14-tail.slice(0,95).reduce((n,b)=>n+b.vol,0))
    return series
  }
  function bars(step,price){
    const raw=quarters(price)
    if(step===15)return raw
    const rng=random(1101+step)
    if(step<15){
      // Break down each candle while preserving its open, high, low and close.
      const out=[], count=15/step
      for(const b of raw.slice(-Math.ceil(320/count))){
        const first=Math.floor(rng()*count*.4), second=count-1-Math.floor(rng()*count*.4)
        const hi=b.close>b.open?second:first, lo=b.close>b.open?first:second
        const range=b.upper-b.lower, weights=Array.from({length:count},()=>rng()+.18)
        const sum=weights.reduce((a,x)=>a+x,0)
        const track=[[0,b.open],[first+.5,first===hi?b.upper:b.lower],[second+.5,second===hi?b.upper:b.lower],[count,b.close]]
        let open=b.open
        for(let i=0;i<count;i++){
          const target=between(track,i+1)
          const close=i===count-1?b.close:round(clamp(target+(rng()-.5)*range/Math.sqrt(count),b.lower,b.upper))
          const upper=i===hi?b.upper:round(Math.min(b.upper,Math.max(open,close)+rng()*range*.11))
          const lower=i===lo?b.lower:round(Math.max(b.lower,Math.min(open,close)-rng()*range*.11))
          out.push({open,close,upper,lower,vol:b.vol*weights[i]/sum})
          open=close
        }
      }
      return out
    }
    const count=step/15, tail=[]
    for(let i=raw.length-96; i<raw.length; i+=count){
      const chunk=raw.slice(i,i+count)
      tail.push({open:chunk[0].open, close:chunk[count-1].close, upper:Math.max(...chunk.map(b=>b.upper)),
        lower:Math.min(...chunk.map(b=>b.lower)),vol:chunk.reduce((n,b)=>n+b.vol,0)})
    }
    const data=[], scale=Math.sqrt(step/60)
    const start=tail[0].open
    let close=start
    for(let i=1;i<=320;i++){
      const offset=between([[0,0],[7,-810],[16,1170],[20,930],[26,1330],[32,380],[37,840],
        [46,-910],[50,-410],[57,-1700],[70,-630],[80,-2100],[94,-1210],[110,-3100],[121,-2500],
        [142,-4800],[200,-3400],[320,-5100]],i)
      const open = round(start+scale*(offset+(rng()-.5)*510))
      data.push({open,close,upper:round(Math.max(open,close)+rng()*scale*280),
        lower:round(Math.min(open,close)-rng()*scale*280),vol:count*(98+rng()**2*380)})
      close=open
    }
    return data.reverse().concat(tail)
  }
  const svgText=(x,y,t,color=colors.tick,anchor='start',size=10.5,weight=500)=>
    '<text x="'+round(x)+'" y="'+round(y)+'" text-anchor="'+anchor+'" fill="'+color+'" font-size="'+size+'" font-weight="'+weight+'">'+t+'</text>'
  const path=(d,c,w=1,extra='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" '+extra+'/>'
  const rect=(x,y,w,h,c,r=0)=>'<rect x="'+round(x)+'" y="'+round(y)+'" width="'+round(w)+'" height="'+round(h)+'" rx="'+r+'" fill="'+c+'"/>'
  const nice=(v,values)=>values.find(n=>n>=v)||values[values.length-1]
  const avg=(a,i,n,key='close')=>{
    let s=0
    for(let j=i-n+1;j<=i;j++)s+=a[j][key]
    return s/n
  }
  let sequence=0
  window.drawChart = function drawChart(host, period='15m', ma=true, opts={}){
    const w=host.clientWidth||710, h=host.clientHeight||388
    const step=periods[period]||15, price=Number(String(opts.price??last).replaceAll(',',''))||last
    const data=bars(step,price)
    const compact=w<510, tiny=w<372, short=h<310
    const axis=compact?60:73, width=w-axis, left=compact?7:11
    const font=compact?(tiny?9:9.75):w>=940?11.5:11
    const tick=compact?9.25:w>=940?11:10.5
    const start=ma?(short?40:46):28, bottom=h-(compact?22:25)
    const split=bottom-clamp(Math.round(h*.199),54,118), topVol=split+(short?16:20), height=split-start
    const endTime=Math.floor((opts.time || Date.UTC(2026,11,26,16,0))/(step*60000))*step*60000
    const gradId='btc-fill-'+(++sequence)
    function render(count){
      const visible=data.slice(-count)
      const base=data.length-count
      const dx=(width- (compact?12:23))/count, x=i=>half((i+.5)*dx)
      const time=i=>new Date(endTime-(count-i-1)*step*60000)
      const maRows=lines.map(([n])=>visible.map((b,i)=>avg(data,base+i,n)))
      const vRows=[5,10].map(n=>visible.map((b,i)=>avg(data,base+i,n,'vol')))
      const highs=visible.map(b=>opts.line?b.close:b.upper), lows=visible.map(b=>opts.line?b.close:b.lower)
      const hi=Math.max(...highs),lo=Math.min(...lows)
      const yMax=ma?Math.max(hi,...maRows.flat()):hi
      const yMin=ma?Math.min(lo,...maRows.flat()):lo
      const padY=short?17:23, ratio=(height-padY*2)/(yMax-yMin||1)
      const y=n=>round(start+padY+(yMax-n)*ratio)
      const maxVol=Math.max(...visible.map(b=>b.vol))*1.06
      const vy=n=>round(bottom-(bottom-topVol)*n/maxVol)
      const markY=y(price)
      const pstep=nice((short?29:35)/ratio,[5,10,15,20,25,30,40,50,75,100,125,150,200,250,300,400,500,600,800,1000,1250,1500,2000,2500,3000,4000,5000,7500,10000])
      const tstep=nice((compact?62:81)/dx*step,[1,2,3,5,10,15,20,30,45,60,90,120,180,240,360,480,720,1440,2880,4320,5760,7200,10080,14400,20160,30240,43200,86400])
      const quote=n=>tiny&&n>=100000?int.format(n):fmt.format(n)
      const sign=b=>b.close>=b.open?colors.up:colors.down
      let grid='',axes='',wicks='',bodies='',vols='',plot='',flags=''
      for(let n=Math.ceil((yMin-padY/ratio)/pstep)*pstep; n<=yMax+(padY-5)/ratio;n+=pstep){
        const pos=half(y(n))
        if(pos>split-6) continue
        grid+='M0 '+pos+'H'+width
        if(Math.abs(pos-markY)>17)axes+=svgText(w-6,pos+3.3,compact?int.format(n):quote(n),colors.tick,'end',tick)
      }
      for(let i=0;i<count;i++){
        const t=time(i), pos=x(i)
        if((t.getTime()/60000)%tstep!==0 || pos<19 || pos>width-18) continue
        grid+='M'+pos+' 0V'+bottom
        const label=(step>=240 || !t.getUTCHours()&&!t.getUTCMinutes())?day(t):clock(t)
        axes+=svgText(pos,bottom+(compact?15:17),label,colors.tick,'middle',tick)
      }
      grid+='M0 '+half(split)+'H'+width+'M0 '+half(bottom)+'H'+width+'M'+half(width)+' 0V'+bottom
      const bw=clamp(Math.round(dx*.72),1,16)
      visible.forEach((b,i)=>{
        const c=sign(b), middle=x(i), bx=Math.round(middle-bw/2)
        const open=y(b.open),close=y(b.close)
        if(!opts.line){
          wicks+=path('M'+middle+' '+y(b.upper)+'V'+y(b.lower),c)
          bodies+=rect(bx,Math.min(open,close),bw,Math.max(1.05,Math.abs(close-open)),c)
        }
        vols+=rect(bx,vy(b.vol),bw,bottom-vy(b.vol),c)
      })
      const poly=(values,mapper)=>values.map((n,i)=>(i?'L':'M')+x(i)+' '+mapper(n)).join('')
      if(opts.line){
        const points=poly(visible.map(b=>b.close),y)
        plot+='<defs><linearGradient id="'+gradId+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+colors.up+'" stop-opacity=".24"/><stop offset="1" stop-color="'+colors.up+'" stop-opacity="0"/></linearGradient></defs>'
        plot+='<path d="'+points+'V'+split+'H'+x(0)+'Z" fill="url(#'+gradId+')"/>'+path(points,colors.up,1.7,'stroke-linejoin="round"')
        plot+='<circle cx="'+x(count-1)+'" cy="'+markY+'" r="3" fill="'+colors.up+'"/>'
      }else{
        plot+='<g shape-rendering="crispEdges">'+wicks+bodies+'</g>'
      }
      if(ma)maRows.forEach((row,j)=>{
        plot+=path(poly(row,y),lines[j][1],compact?1:1.28,'stroke-linejoin="round" stroke-linecap="round"')
      })
      vols='<g opacity=".61" shape-rendering="crispEdges">'+vols+'</g>'
      vRows.forEach((row,j)=>{vols+=path(poly(row,vy),lines[j][1],1,'opacity=".87"')})
      const vTick=nice(maxVol*.55,[5,10,20,30,40,50,75,100,150,200,250,300,400,500,600,750,1000,1250,1500,2000,3000,4000,5000,7500,10000,15000,20000,30000,40000,50000])
      axes+=svgText(w-6,vy(vTick)+3,vTick>=1000?volume(vTick):int.format(vTick),colors.tick,'end',tick)
      const flag=(n,i,above)=>{
        const px=x(i), py=y(n), dir=px>width*.54?-1:1
        const level=round(py+(above?-6:7))
        return path('M'+px+' '+py+'v'+(above?-6:7)+'h'+dir*11,'#a4abb5',.8)+
          svgText(px+dir*14,level+3.3,quote(n),colors.h,dir>0?'start':'end',tick,500)
      }
      flags='<g style="paint-order:stroke;stroke:#101316;stroke-width:2.75px;stroke-linejoin:round">'+flag(hi,highs.indexOf(hi),true)+flag(lo,lows.indexOf(lo),false)+'</g>'
      const badge=(n,py,bg,fg)=>rect(width,py-9,axis,18,bg,1.8)+svgText(width+axis/2,py+3.45,n,fg,'middle',tick,600)
      const current=path('M0 '+half(markY)+'H'+width,colors.up,.95,'stroke-dasharray="4 3" opacity=".74"')+
        badge(quote(price),markY,colors.up,'#06291f')
      function labels(i){
        const b=visible[i], change=(b.close/b.open-1)*100, ink=sign(b)
        let top='', xpos=left
        const prefix=w>=650?day(time(i))+' '+clock(time(i)):w>=515?clock(time(i)):''
        if(prefix){
          top+=svgText(xpos,16,prefix,colors.tick,'start',font)
          xpos+=w>=650?font*7.5:font*3.85
        }
        const spacing=tiny?(w-left-3)/4:compact?Math.min((w-left-2)/4,95):font*8.05
        ;[['开',b.open],['高',b.upper],['低',b.lower],['收',b.close]].forEach(([k,v])=>{
          top+=svgText(xpos,16,k,colors.tick,'start',font)+svgText(xpos+font+3,16,quote(v),ink,'start',font)
          xpos+=spacing
        })
        if(xpos+font*5.5<w) top+=svgText(xpos,16,(change>=0?'+':'')+change.toFixed(2)+'%',ink,'start',font,550)
        if(ma)lines.forEach(([n,c],j)=>{
          const label='MA'+n+' '+(tiny?int.format(maRows[j][i]):quote(maRows[j][i]))
          top+=svgText(left+j*(compact?Math.min((w-left)/3,128):font*10.6),short?31:34,label,c,'start',font)
        })
        const gap=compact?Math.min((w-left)/3,114):font*9.55
        top+=svgText(left,split+14,'成交量 '+volume(b.vol),ink,'start',font)
        vRows.forEach((row,j)=>{top+=svgText(left+(j+1)*gap,split+14,'MA'+(j?10:5)+' '+volume(row[i]),lines[j][1],'start',font)})
        return top
      }
      host.innerHTML='<svg role="img" xmlns="http://www.w3.org/2000/svg" aria-label="BTCUSDT '+period+' 模拟行情，当前价 '+quote(price)+'" '+
        'width="100%" height="100%" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" '+
        'style="display:block;width:100%;height:100%;max-width:none;cursor:crosshair;user-select:none;touch-action:pan-y;font-family:Montserrat,\\'HarmonyOS Sans SC\\';font-variant-numeric:tabular-nums">'+
        path(grid,colors.grid)+axes+plot+vols+flags+current+'<g data-prices>'+labels(count-1)+'</g><g data-crosshair pointer-events="none"></g></svg>'
      const chart=host.firstElementChild, readout=chart.querySelector('[data-prices]'), cursor=chart.querySelector('[data-crosshair]')
      let selected=count-1
      function select(i){
        if(i!==selected){readout.innerHTML=labels(i);selected=i}
      }
      function reset(){cursor.replaceChildren();select(count-1)}
      function inspect(event){
        const r=chart.getBoundingClientRect()
        const px=(event.clientX-r.left)*w/r.width,py=(event.clientY-r.top)*h/r.height
        if(px<0||px>width||py<start-3||py>bottom)return reset()
        const i=clamp(Math.floor(px/dx),0,count-1)
        select(i)
        const xx=x(i),yy=half(py), bw=83, bx=clamp(xx-bw/2,0,width-bw)
        const date=time(i), stamp=day(date)+' '+clock(date)
        let cross=path('M'+xx+' '+(start-3)+'V'+bottom,'#a4acb5',.95,'stroke-dasharray="4 4"')
        if(py<split || py>topVol){
          const label=py<split?quote(yMax-(py-start-padY)/ratio):volume((bottom-py)*maxVol/(bottom-topVol))
          cross+=path('M0 '+yy+'H'+width,'#a4acb5',.95,'stroke-dasharray="4 4"')+badge(label,yy,'#39434f','#f8f9fc')
        }
        cross+=rect(bx,bottom+2,bw,18,'#39434f',2)+svgText(bx+bw/2,bottom+14.8,stamp,'#f8f9fc','middle',10)
        cursor.innerHTML=cross
      }
      chart.addEventListener('pointermove',inspect)
      chart.addEventListener('pointerdown',inspect)
      chart.addEventListener('pointerleave',reset)
      chart.addEventListener('pointercancel',reset)
      if(opts.zoom){
        chart.addEventListener('wheel',e=>{
          if(e.ctrlKey||e.metaKey||!e.deltaY)return
          e.preventDefault()
          const next=clamp(count+Math.sign(e.deltaY)*8,32,Math.min(176,Math.floor(width/2.4)))
          if(next!==count)render(next)
        },{passive:false})
        chart.addEventListener('dblclick',()=>render(initial))
      }
    }
    const initial=tiny?86:compact?92:w>=1000?118:100
    render(initial)
  }
})()

;(() => {
  const handles=new WeakMap();
  const formatPrice=new Intl.NumberFormat('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  const price=n=>formatPrice.format(n);
  const amount=milli=>(milli/1000).toFixed(3);
  const svg=(path,width=16,height=width)=>'<svg aria-hidden="true" width="'+width+'" height="'+height+'" viewBox="0 0 16 16" fill="none">'+path+'</svg>';
  const pen=(d,w=1.5)=>'<path d="'+d+'" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const check=svg(pen('M2.5 8l3.5 3.5L13.5 4'),13);
  const formats=['双向盘口','仅买盘','仅卖盘'];
  const increments=[.01,.1,1,10,50];
  const filterIcon=i=>svg('<path fill="#bdc4cd" d="M8 1h7v2H8zM8 5h7v2H8zM8 9h7v2H8zM8 13h7v2H8z"/>'+
    (i===0?'<path fill="#f45c74" d="M1 1h5v6H1z"/><path fill="#21c99b" d="M1 9h5v6H1z"/>':'<path fill="'+(i===1?'#21c99b':'#f45c74')+'" d="M1 1h5v14H1z"/>'),16);
  const columns=(history=false)=>'<div class="ob-header ob-columns'+(history?' ob-history-head':'')+'"><span>价格 (USDT)</span><span>数量 (BTC)</span><span>'+(history?'时间':'累计 (BTC)')+'</span></div>';
  const newEntry=()=> {
    const node=document.createElement('button');
    node.type='button';node.className='ob-entry ob-columns';
    node.innerHTML='<span></span><span></span><span></span>';
    return node;
  };
  const text=(node,value)=>{if(node.textContent!==value)node.textContent=value};
  function drawBook(host,opts={}){
    handles.get(host)?.();
    const last=Number(opts.price??97428.60),mark=Number(opts.mark??97426.20);
    let tick=.1,side=0,tradeView=false,rows=0,tradeRows=0,latestTime=14*3600+32*60+17,timer,observer;
    let seed=9326544;
    function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
    const sizeScale=()=>Math.max(.55,Math.pow(tick/.1,.21));
    const asks=[158,456,32,93,726,65,291,331,126,54,483,113,920,70,239,331,96,142,609,165,30,106,816,90];
    const bids=[241,168,560,49,147,368,612,431,25,349,92,630,253,74,104,445,418,50,978,278,826,127,55,136];
    const root=document.createElement('div');
    root.className='ob-board'+(opts.static?' ob-static':'');
    root.innerHTML='<div role="tablist" aria-label="交易数据" class="ob-tabs"><button type="button" role="tab" aria-selected="true" class="ob-tab">盘口</button><button type="button" role="tab" aria-selected="false" class="ob-tab">最新成交</button></div>'+
      '<div class="ob-filters">'+formats.map((label,i)=>'<button type="button" aria-label="'+label+'" aria-pressed="'+(i===0)+'" title="'+label+'" class="ob-filter">'+filterIcon(i)+'</button>').join('')+
      '<div class="ob-selector"><button type="button" class="ob-tick" aria-label="价格档位" aria-haspopup="menu" aria-expanded="false"><span>0.1</span>'+svg('<path fill="currentColor" d="M1 5h14L8 12Z"/>',11)+'</button><div class="ob-options" role="menu" hidden></div></div></div>'+
      '<div class="ob-section ob-live">'+columns()+'<div class="ob-stack ob-sell"></div>'+
      '<button type="button" class="ob-center" data-quote="'+last+'"><span class="ob-quote">'+price(last)+svg(pen('M8 14V2M3 7l5-5 5 5',1.85),16)+'</span><span class="ob-mark" title="标记价格">'+price(mark)+'</span></button>'+
      '<div class="ob-stack ob-buy"></div><div class="ob-ratio" title="买卖盘数量占比"><span></span><div class="ob-meter"></div><span></span></div></div>'+
      '<div class="ob-section ob-trades" hidden>'+columns(true)+'<div class="ob-stack"></div></div>';
    host.replaceChildren(root);
    const one=q=>root.querySelector(q);
    const tabs=[...root.querySelectorAll('.ob-tab')],filters=[...root.querySelectorAll('.ob-filter')];
    const tickBtn=one('.ob-tick'),menu=one('.ob-options'),sell=one('.ob-sell'),buy=one('.ob-buy'),trades=one('.ob-trades .ob-stack'),ratio=one('.ob-ratio');
    const tradesData=[];
    function transaction(now,isLast=false) {
      const delta=isLast?0:Math.round((rand()-.5)*95)/10;
      const isBuy=isLast||rand()>.47;
      const time=[Math.floor(now/3600)%24,Math.floor(now/60)%60,now%60].map(v=>String(v).padStart(2,'0')).join(':');
      return {rate:Math.round((last+delta)*100)/100,vol:Math.round(1+rand()**3*652),isBuy,time};
    }
    for(let i=0;i<50;i++)tradesData.push(transaction(latestTime-Math.floor(i*1.45),i===0));
    function fit(target,count){
      while(target.children.length>count)target.lastChild.remove();
      while(target.children.length<count)target.appendChild(newEntry());
      target.hidden=count===0;
    }
    function levels(list,isAsk,qty) {
      let total=0;const items=[];
      const step=Math.round(tick*100), base=Math.round(last*100);
      const start=isAsk?(Math.floor(base/step)+1)*step:Math.floor(base/step)*step;
      for(let i=0;i<qty;i++) {
        const rate=(start+(isAsk?1:-1)*step*i)/100;
        const vol=Math.max(1,Math.round((list[i%list.length])*sizeScale()));
        items.push({rate,vol,total:total+=vol});
      }
      return {total,items};
    }
    function fill(sideNode,items,peak){
      fit(sideNode,items.length);
      items.forEach(({rate,vol,total},i)=>{
        const entry=sideNode.children[i],fields=entry.children;
        if(entry.dataset.quote!==String(rate)){
          entry.dataset.quote=rate;
          text(fields[0],price(rate));
          entry.title='填入价格 '+price(rate);
        }
        text(fields[1],amount(vol));text(fields[2],amount(total));
        entry.style.setProperty('--ob-depth',(total/peak*.94).toFixed(4));
      });
    }
    function update(){
      if(tradeView){
        fit(trades,tradeRows);
        for(let i=0;i<tradeRows;i++){
          const {rate,vol,isBuy,time}=tradesData[i],entry=trades.children[i],fields=entry.children;
          entry.dataset.quote=rate;entry.title='填入价格 '+price(rate);
          entry.style.setProperty('--ob-ink',isBuy?'var(--ob-up)':'var(--ob-down)');
          text(fields[0],price(rate));text(fields[1],amount(vol));text(fields[2],time);
        }
        return;
      }
      const ask=levels(asks,true,rows),bid=levels(bids,false,rows);
      const peak=Math.max(side===1?0:ask.total,side===2?0:bid.total,1);
      fill(sell,side===1?[]:ask.items.reverse(),peak);
      fill(buy,side===2?[]:bid.items,peak);
      const share=Math.round(1000*bid.total/(bid.total+ask.total))/10;
      text(ratio.firstChild,'买 '+share.toFixed(1)+'%');
      text(ratio.lastChild,(100-share).toFixed(1)+'% 卖');
      ratio.children[1].style.setProperty('--ob-share',share+'%');
    }
    function fitBook(){
      const width=root.clientWidth,height=root.clientHeight,short=height<410;
      root.classList.toggle('ob-narrow',width<269);
      root.classList.toggle('ob-short',short);
      const have=height-42-25-(short?32+32+29:36+36+33);
      const slot=short?17.9:18.9;
      rows=Math.max(3,Math.min(36,Math.round(have/(slot*(side===0?2:1)))));
      tradeRows=Math.max(5,Math.min(48,Math.round((height-42-32-6)/slot)));
      update();
    }
    function switchTab(idx){
      tradeView=!!idx;
      tabs.forEach((button,i)=>button.setAttribute('aria-selected',String(i===idx)));
      one('.ob-live').hidden=one('.ob-filters').hidden=tradeView;
      one('.ob-trades').hidden=!tradeView;
      fitBook();
    }
    function hide(){
      tickBtn.setAttribute('aria-expanded','false');menu.hidden=true;
      document.removeEventListener('pointerdown',outside,true);
      document.removeEventListener('keydown',escape,true);
    }
    function outside(e){if(!one('.ob-selector').contains(e.target))hide()}
    function escape(e){if(e.key==='Escape'){e.stopPropagation();hide();tickBtn.focus({preventScroll:true})}}
    function show(){
      menu.innerHTML=increments.map(n=>'<button type="button" role="menuitemradio" aria-checked="'+(n===tick)+'" class="ob-option">'+n+(n===tick?check:'')+'</button>').join('');
      tickBtn.setAttribute('aria-expanded','true');menu.hidden=false;
      document.addEventListener('pointerdown',outside,true);
      document.addEventListener('keydown',escape,true);
    }
    root.addEventListener('click',e=>{
      const button=e.target.closest('button');if(!button)return;
      if(tabs.includes(button)){hide();switchTab(tabs.indexOf(button))}
      else if(filters.includes(button)){
        side=filters.indexOf(button);filters.forEach(f=>f.setAttribute('aria-pressed',String(f===button)));hide();fitBook();
      }else if(button===tickBtn){if(menu.hidden)show();else hide()}
      else if(button.classList.contains('ob-option')){
        tick=Number(button.textContent);text(tickBtn.firstChild,String(tick));hide();tickBtn.focus({preventScroll:true});update();
      }else if(button.dataset.quote){hide();opts.onPrice?.(Number(button.dataset.quote))}
    });
    root.addEventListener('keydown',e=>{
      if(tabs.includes(e.target)&&['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();const idx=1-tabs.indexOf(e.target);switchTab(idx);tabs[idx].focus({preventScroll:true});
      }
    });
    root.addEventListener('focusout',e=>{if(!menu.hidden&&e.relatedTarget&&!one('.ob-selector').contains(e.relatedTarget))hide()});
    function destroy(){
      hide();observer?.disconnect();clearInterval(timer);
      if(handles.get(host)===destroy)handles.delete(host);
    }
    handles.set(host,destroy);
    fitBook();
    observer=new ResizeObserver(()=>{if(!root.isConnected){destroy();return}fitBook()});
    observer.observe(root);
    if(!opts.static&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      timer=setInterval(()=>{
        if(!root.isConnected){destroy();return}
        if(!root.offsetWidth||document.hidden)return;
        for(const list of [bids,asks]){
          const n=Math.min(rows,list.length);
          for(let i=0;i<Math.max(1,Math.round(n/5));i++){
            const idx=Math.floor(rand()*n);list[idx]=Math.max(4,Math.round(list[idx]*.51+rand()**2*433));
          }
        }
        latestTime+=1+Math.round(rand());
        tradesData.unshift(transaction(latestTime,true));tradesData.pop();
        update();
      },1500);
    }
    return destroy;
  }
  window.drawBook=drawBook;
})();

const $=(s,n=document)=>n.querySelector(s), $$=(s,n=document)=>[...n.querySelectorAll(s)];
const glyphs={
 scan:'M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M8 12l3 3 5.5-6.5',
 frame:'M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M2 12h20',
 reset:'M3 10a9 9 0 1 1 1.7 8M3 4v6h6',
 arrow:'M3.5 12h16M13 5.5l6.5 6.5-6.5 6.5',
 back:'M20 12H4m6.5-6.5L4 12l6.5 6.5',
 up:'M6 18 18 6M7 6h11v11',down:'M18 6 6 18m11 0H6V7',
 right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',
 zoom:'M16.8 16.8 22 22M6 10.5h9m-4.5-4.5v9 M19 10.5a8.5 8.5 0 1 0-17 0 8.5 8.5 0 0 0 17 0',
 close:'M6 6l12 12M18 6 6 18',check:'M4 12.5 9.5 18 20 6',plus:'M12 4v16M4 12h16',
 eye:'M2 12Q12 -3 22 12 12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 hide:'M3 3l18 18M9 5.8c5-1.2 9 .8 13 6.2a21 21 0 0 1-4 4.4M5.5 7.6A23 23 0 0 0 2 12q7.2 10 14.3 5.7M10 10a3 3 0 0 0 4 4',
 card:'M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20M6 15h3',
 home:'M3.5 10 12 3l8.5 7v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2ZM10 16h4',
 graph:'M4 20v-7m5.4 7V4m5.2 16V8m5.4 12v-9',
 user:'M16.4 8a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 0 1 8.8 0M4 21c0-8.8 16-8.8 16 0',
 bell:'M4.5 17q-1 0-.5-1l1.5-3V9a6.5 6.5 0 0 1 13 0v4l1.5 3q.5 1-.5 1ZM10 20a2.6 2.6 0 0 0 4 0',
 more:'M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h6v6h-6Z',
 deposit:'M3 8h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 1.6-2l12-2.5Q18 2 18 4v4M21 12h-5a2.5 2.5 0 0 0 0 5h5',
 currency:'M12 2v20m5-16H10c-5 0-5 6 0 6h4c5 0 5 6 0 6H6',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c-6 4-6 16 0 20 6-4 6-16 0-20',
 phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18.5h2',
 folder:'M3 19V5a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1ZM3 9h18',
 design:'M4 9V4h5l11 11-5 5ZM4 4l12 12M15 8l4-4a1.4 1.4 0 0 1 2 2l-4 4M7 13l-4 4v4h4l4-4',
 flow:'M4 3h6v6H4ZM14 15h6v6h-6ZM14 6h3v5M7 13v5h3',
 code:'M7 6 1 12l6 6M17 6l6 6-6 6m-3-14-4 16',
 time:'M3 10a9 9 0 1 1 1.7 8M3 4v6h6m3-4v6l4 2',
 report:'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 8h8m-8 4h8m-8 4h4',
 copy:'M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1',
 export:'M12 15V2m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5',
 tap:'M9 11V5a2 2 0 0 1 4 0v6-1a2 2 0 0 1 4 0v1a2 2 0 0 1 4 .5v5c0 7-10 7-13 3L3 13a2 2 0 0 1 3-2l3 3Zm-4-6A6 6 0 0 1 16 2',
 wave:'M7 9q2 3 0 6m3-9q4 6 0 12m3-14q6 8 0 16m3-18q8 10 0 20'
};
function ico(name,n=20,w=1.8){
 const fill={play:'<path d="M6 4.3q0-2 1.7-1l13 7.7q1.7 1 0 2l-13 7.7q-1.7 1-1.7-1Z"/>',stop:'<rect x="5" y="4" width="5" height="16" rx="1.6"/><rect x="14" y="4" width="5" height="16" rx="1.6"/>',
 figma:'<path fill="#F24E1E" d="M12 1H8.3a3.667 3.667 0 0 0 0 7.333H12Z"/><path fill="#ff7262" d="M12 1h3.7a3.667 3.667 0 1 1 0 7.333H12Z"/><path fill="#a259ff" d="M12 8.333H8.3a3.667 3.667 0 0 0 0 7.334H12Z"/><circle fill="#1ABCFE" cx="15.67" cy="12" r="3.67"/><path fill="#0acf83" d="M12 15.667H8.3A3.667 3.667 0 1 0 12 19.333Z"/>',
 nova:'<path d="M1 20V8l5-5v12ZM7 3h5l10 17h-5ZM23 3v12l-5 5V8Z"/>',
 spotify:'<circle cx="12" cy="12" r="12" fill="#24d467"/><path fill="none" stroke="#0c1710" stroke-width="1.7" stroke-linecap="round" d="M4.4 8.4Q12 6 19.4 10M5.6 12Q12.4 10 18 13.5M6.3 15.6Q11.9 14 16.5 16.7"/>',
 person:'<circle cx="12" cy="8" r="4.5"/><path d="M4 21C4 12 20 12 20 21Z"/>',
 };
 return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(fill[name]?'currentColor':'none')+'">'+(fill[name]||'<path d="'+glyphs[name]+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'"/>')+'</svg>'
}
Object.assign(glyphs,{
  candles:'M6 3v3m0 11v4M3.5 6h5v11h-5ZM17 3v6m0 8v4m-2.5-12h5v8h-5Z',
  line:'M3 18l6-8 4.5 4L21 5',
  max:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  split:'M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m4-16h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5M12 2v20',
  screen:'M4 4h16a2 2 0 0 1 2 2v10H2V6a2 2 0 0 1 2-2ZM8 20h8m-4-4v4',
  chevron:'m6 9 6 6 6-6',switch:'M4 8h15l-4-4M20 16H5l4 4',
  settings:'M3 6h5m4 0h9M8 4h4v4H8ZM3 17h9m4 0h5m-9-2h4v4h-4Z',
  info:'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M12 11v6m0-10v.5',
  drag:'m8 7-5 5 5 5m8-10 5 5-5 5',pointer:'M4 3l16 9-8 1-4 7Z',
  star:'m12 2 3.1 6.6 7.1.9-5.2 5 1.4 7L12 18l-6.4 3.5 1.4-7-5.2-5 7.1-.9Z',
  plusCircle:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M8 12h8m-4-4v8',
  dot:'M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0'
});
const btn=(a,t,c='',more='')=>\`<button type="button" data-act="\${a}" class="\${c}" \${more}>\${t}</button>\`;
const named=(a,icon,name,c='')=>btn(a,icon,c,'title="'+name+'" aria-label="'+name+'"');
const price=97428.60,mobile=matchMedia('(max-width:810px)'),quiet=matchMedia('(prefers-reduced-motion: reduce)');
const fmt=(x,d=2)=>Number(x).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const blank=()=>({period:'15m',ma:true,line:false,wide:false,market:false,lev:10,devLev:10,cross:true,leaving:false,unit:'BTC',px:'97428.6',amount:'',tp:false,tpval:'',slval:'',tab:0,star:false,screen:0,orders:[],history:[],pos:[{size:.25,cost:95682.1,lev:10,cross:true},{size:-.08,cost:97950.5,lev:5,cross:false}]});
let model=blank();
const words=['图表','盘口','下单','持仓'];
const periods=['1m','5m','15m','1h','4h','1d'];
const btc=\`<svg width="31" height="31" viewBox="0 0 32 32" aria-hidden="true"><circle fill="#ff9c22" cx="16" cy="16" r="16"/><g transform="rotate(14 16 16)" fill="none" stroke="#fff"><path stroke-width="2.8" d="M9 9.5h9a3.35 3.35 0 0 1 0 6.7h-6 7a3.45 3.45 0 0 1 0 6.9H9M12.5 9v14"/><path stroke-width="1.8" d="M14 6v3.5M18 6v3.5M14 23v3.1m4-3.1v3.1"/></g></svg>\`;
function ticker(){
 const stats=[['标记价格','97,426.20'],['指数价格','97,419.36'],['资金费率 / 倒计时','<em>0.0100%</em> / <span class="clock">04:00:00</span>'],['24h 最高','98,256.00'],['24h 最低','94,105.50'],['24h 成交量 (BTC)','82,763.14'],['24h 成交额 (USDT)','7.98B']];
 return \`<div class="ticker block">
 <div class="symbol">\${named('favorite',ico('star',19),model.star?'取消收藏':'收藏合约',model.star?'saved':'')}\${btc}<strong>BTCUSDT</strong><small>永续</small></div>
 <div class="last"><b data-check="weight">97,428.60</b><span>+2.86%</span></div>
 <div class="series">\${stats.map(([n,v])=>\`<div><small>\${n}</small><b>\${v}</b></div>\`).join('')}</div>
 </div>\`;
}
function graph(){
 return \`<div class="block graph"><div class="graphbar">
   <div class="chartSwitch">\${named('candle',ico('candles',19),'K 线',model.line?'':'on')}\${named('line',ico('line',19),'分时线',model.line?'on':'')}</div>
   <div class="periods">\${periods.map((t,i)=>btn('period'+i,t,t===model.period?'on':'')).join('')}</div>
   \${btn('ma',ico('settings',16)+'<span>MA</span>',model.ma?'on':'')}
   \${named('wide',ico(model.wide?'close':'max',17),model.wide?'退出大图':'放大图表')}
 </div><div class="chart"></div></div>\`
}
function field(key,label,val,suffix,extra=''){
 return \`<label class="field \${key}"><span>\${label}</span><input inputmode="decimal" type="text" autocomplete="off" data-key="\${key}" aria-label="\${label}" value="\${val}" maxlength="13" placeholder="0.00" \${extra}><b>\${suffix}</b></label>\`;
}
function trade(bug){
 let s=model,l=bug?s.devLev:s.lev;
 return \`<div class="block trade">
 <div class="two"><div class="sideSwitch">\${btn('opening','开仓',s.leaving?'':'on')}\${btn('closing','平仓',s.leaving?'on':'')}</div>
 \${btn('margin',(s.cross?'全仓':'逐仓')+ico('chevron',13),'pill')}\${btn('lever',l+'x'+ico('chevron',13),'pill lev','data-check="lever"')}</div>
 <div class="kinds">\${btn('limit','限价',s.market?'':'on')}\${btn('market','市价',s.market?'on':'')}\${named('guide',ico('info',16),'订单类型说明')}</div>
 <div class="available"><span>\${s.leaving?'可平仓':'可用余额'}</span><b>\${s.leaving?fmt(maxQty(l),3)+' BTC':'12,680.50 USDT'}</b></div>
 <div class="fields" data-check="spacing">\${s.market?'<div class="field market">以当前市场最优价成交</div>':field('px','价格',s.px,'USDT')}
 \${field('amount','数量',s.amount,btn('unit',s.unit+ico('chevron',13)))}</div>
 <div class="size-slider"><input type="range" min="0" max="100" value="0" step="1" aria-label="仓位比例"><div>\${[0,25,50,75,100].map(n=>btn('pct'+n,n+'%')).join('')}</div></div>
 <div class="est"><span>预估保证金</span><b class="calculated">0.00 USDT</b></div>
 <div class="subopt">\${btn('tp','<i>'+(s.tp?ico('check',12,3):'')+'</i>止盈止损',s.tp?'checked':'')}\${s.market?'':btn('valid',s.valid||'GTC','valid','title="有效方式"')}</div>
 \${s.tp?'<div class="extras">'+field('tpval','止盈',s.tpval,'')+field('slval','止损',s.slval,'')+'</div>':''}
 <div class="buy-sell" data-check="radius">\${btn('long',s.leaving?'买入平空':'买入开多','buy')}\${btn('short',s.leaving?'卖出平多':'卖出开空','sell')}</div>
 <div class="est footnote"><span>预估价值</span><b class="volume">0.00 USDT</b></div>
 </div>\`;
}
function positionPanel(bug){
 let s=model,p=s.pos;
 const columns=['合约','持仓量 (BTC)','开仓均价','标记价格','预估强平价','保证金 (USDT)','未实现盈亏 (USDT)','操作'];
 let table='';
 if(!s.tab&&p.length){
 table='<table><thead><tr>'+columns.map(n=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+p.map((r,i)=>{
 let long=r.size>0,gain=Number(((97426.20-r.cost)*r.size).toFixed(6)),fund=r.cost*Math.abs(r.size)/r.lev;
 return \`<tr><td><div class="posname"><i class="\${long?'positive':'negative'}">\${long?'多':'空'}</i>BTCUSDT <small>\${r.cross?'全仓':'逐仓'} \${r.lev}x</small></div></td><td class="\${long?'positive':'negative'}">\${long?'+':''}\${fmt(r.size,3)}</td>
 <td>\${fmt(r.cost)}</td><td>97,426.20</td><td>\${fmt(r.cost*(1+(long?-1:1)*.95/r.lev))}</td><td>\${fmt(fund)}</td>
 <td><b \${i?'':'data-check="color"'} class="\${(gain>=0)!==(bug&&i===0)?'positive':'negative'}">\${gain>=0?'+':''}\${fmt(gain)} (\${gain>=0?'+':''}\${fmt(gain/fund*100)}%)</b></td>
 <td>\${btn('exit'+i,'平仓','exit')}</td></tr>\`
 }).join('')+'</tbody></table>'
 }else if(s.tab){
 const data=s.tab===1?s.orders:s.history;
 if(data.length)table='<table><thead><tr><th>合约</th><th>方向</th><th>委托类型</th><th>价格 (USDT)</th><th>数量 (BTC)</th><th>状态</th></tr></thead><tbody>'+data.map((o,i)=>\`<tr><td>BTCUSDT 永续</td><td>\${o.way}</td><td>\${o.kind}</td><td>\${fmt(o.px)}</td><td>\${fmt(o.vol,3)}</td><td>\${s.tab===1?btn('cancel'+i,'撤单','exit'):o.status}</td></tr>\`).join('')+'</tbody></table>'
 }
 let keys=s.tab?["合约","方向","委托类型","价格","数量","状态"]:columns;let count=0;table=table.replace(/<td( ?[^>]*)>/g,(_,attr)=>'<td data-label="'+keys[count++%keys.length]+'"'+attr+'>');return \`<div class="block positions"><div class="p-tabs">\${['当前持仓 ('+p.length+')','当前委托 ('+s.orders.length+')','历史委托'].map((t,i)=>btn('pt'+i,t,i===s.tab?'on':'')).join('')}\${btn('snapback',ico('reset',14)+'恢复示例','restore')}</div><div class="table-scroll">\${table||'<p class="none">暂无'+['持仓','委托','历史委托'][s.tab]+'</p>'}</div></div>\`
}
function assets(){
 let gain=Number(model.pos.reduce((n,r)=>n+(97426.2-r.cost)*r.size,0).toFixed(6));
 return \`<div class="block assets"><strong>合约资产</strong>\${named('hideAssets',ico(model.hidden?'hide':'eye',16),'显示或隐藏资产')}
 \${[['账户权益',fmt(12680.5+gain)+' USDT'],['可用余额','12,680.50 USDT'],['未实现盈亏',(gain>=0?'+':'')+fmt(gain)+' USDT']].map(([a,b],i)=>\`<div><span>\${a}</span><b class="\${i===2?(gain>=0?'positive':'negative'):''}">\${model.hidden?'••••••':b}</b></div>\`).join('')}</div>\`
}
function terminal(bug){
 return \`<section class="terminal \${bug?'dev':'spec'} \${model.wide?'wide':''}" data-screen="\${model.screen}">
 \${ticker()}<div class="mobile-tabs">\${words.map((t,i)=>btn('screen'+i,t,i===model.screen?'on':'')).join('')}</div>
 \${graph()}<div class="block book"></div>\${trade(bug)}\${positionPanel(bug)}\${assets()}</section>\`
}
const sidePx=()=>model.market?price:Number(model.px);
function vol(){return Number(model.amount)/(model.unit==='BTC'?1:(sidePx()||1))}
function maxQty(l){return model.leaving?Math.max(0,...[true,false].map(b=>model.pos.filter(p=>(p.size>0)===b).reduce((a,p)=>a+Math.abs(p.size),0))):12680.5*l/(sidePx()||price)}
function updateValues(){
 for(let node of $$('.terminal .trade')){
 const l=node.closest('.dev')?model.devLev:model.lev;
 const v=sidePx()*vol()||0;
 $('.calculated',node).textContent=fmt(v/l)+' USDT';
 $('.volume',node).textContent=fmt(v)+' USDT';
 const r=$('[type=range]',node);r.value=Math.min(100,vol()/maxQty(l)*100||0);r.style.setProperty('--f',r.value+'%');
 }
}
function changeType(m,real){return {...m,market:!m.market,lev:real?10:m.lev}}
function mountWidgets(scope=document,staticView=false){
 $$('.chart',scope).forEach(host=>{if(host.clientWidth>0&&window.drawChart)drawChart(host,model.period,model.ma,{price,line:model.line})});
 $$('.book',scope).forEach(host=>{if(host.clientWidth>0&&window.drawBook)drawBook(host,{price,mark:97426.2,static:staticView,onPrice:p=>{
 if(stage!==0||!host.isConnected)return;
 stopTour();model.px=String(+p.toFixed(2));model.market=false;model.screen=2;refreshTrading();
 }})});updateValues()
}
function refreshTrading(all=false){
 if(stage!==0)return;
 if(all||mobile.matches||zoom){paintTerminals();return}
 for(const t of $$('.marketplace .terminal')){
 let bug=t.classList.contains('dev');
 $('.trade',t).outerHTML=trade(bug);$('.assets',t).outerHTML=assets();$('.positions',t).outerHTML=positionPanel(bug);
 }
 updateValues();
}
function choosePct(p){
 const l=mode==='spec'?model.lev:model.devLev;
 model.amount=p?String(Math.floor(maxQty(l)*(model.unit==='BTC'?1:sidePx())*p/100*(model.unit==='BTC'?1000:100))/(model.unit==='BTC'?1000:100)):'';
 $$('[data-key="amount"]').forEach(n=>n.value=model.amount);updateValues();
}
function showDialog(title,body,apply,action='确定'){
 const d=document.createElement('dialog');d.className="pop";
 d.innerHTML='<div class="d-head">'+title+named('dismiss',ico('close'),'关闭')+'</div>'+body+(apply?'<div class="d-actions">'+btn('dismiss','取消','quiet')+btn('confirm',action,'primary')+'</div>':'');
 document.body.append(d);d.showModal();
 d.addEventListener('close',()=>d.remove());
 d.onclick=e=>{let a=e.target.closest('button')?.dataset.act;if(a==='confirm'){d.close();apply(d)}else if(e.target===d||a==='dismiss')d.close()};
 return d;
}
const showMsg=(t,m)=>showDialog(t,'<p>'+m+'</p>'+btn('dismiss','知道了','primary fill'));
function enterOrder(long){
 const s=model,l=mode==='spec'?s.lev:s.devLev;
 const size=vol(),px=sidePx();
 if(!size||!px||size>maxQty(l)+1e-7)return showMsg('检查委托数量','请先填写有效的价格和数量，或用百分比滑杆选择模拟仓位。');
 const way=s.leaving?(long?'买入平空':'卖出平多'):(long?'买入开多':'卖出开空');
 const kind=s.market?'市价':'限价';
 let targets=s.pos.filter(r=>(r.size<0)===long);
 if(s.leaving&&size>targets.reduce((v,r)=>v+Math.abs(r.size),0)+.000001)return showMsg('可平数量不足','该方向的持仓不足。可以在当前持仓中单独选择一笔模拟平仓。');
 const item={vol:size,px,kind,way};
 showDialog('模拟确认委托','<p>BTCUSDT 永续　'+way+'　'+l+'x</p><p>'+kind+'　'+fmt(px)+' USDT　 /　'+fmt(size,4)+' BTC</p>'+(s.tp?'<p>止盈 '+(s.tpval||'未设置')+'　 止损 '+(s.slval||'未设置')+'</p>':'')+'<small>仅在本页演示，余额和行情为样例，不会发送真实订单。</small>',()=>{
 if(!s.market){s.orders.unshift(item);s.tab=1}
 else{if(!s.leaving)s.pos.unshift({size:size*(long?1:-1),cost:price,lev:l,cross:s.cross});else{let rest=size;for(const r of targets){let off=Math.min(Math.abs(r.size),rest);r.size-=Math.sign(r.size)*off;rest-=off}s.pos=s.pos.filter(r=>Math.abs(r.size)>1e-8)}
 s.history.unshift({...item,status:'模拟成交'});s.tab=0}
 s.amount='';s.screen=3;refreshTrading()
 },'确认模拟')
}
function tradeAction(a){
 let s=model;
 if(/^period/.test(a)){s.period=periods[+a.slice(6)];refreshTrading(true);return}
 if(/^pct/.test(a)){choosePct(+a.slice(3));return}
 if(/^pt\\d/.test(a))s.tab=+a[2];
 else if(/^screen/.test(a))s.screen=+a[6];
 else if(/^cancel/.test(a))s.history.unshift({...s.orders.splice(+a.slice(6),1)[0],status:'已撤单'});
 else if(/^exit/.test(a)){let i=+a.slice(4),p=s.pos[i];showDialog('模拟平仓','<p>BTCUSDT 永续　'+fmt(Math.abs(p.size),3)+' BTC</p><small>以示例市价平仓，不会发送真实订单。</small>',()=>{s.pos.splice(i,1);s.history.unshift({kind:'市价',px:price,vol:Math.abs(p.size),way:p.size>0?'卖出平多':'买入平空',status:'模拟成交'});refreshTrading()},'确认平仓');return}
 else switch(a){
 case 'ma':s.ma=!s.ma;break;
 case 'line':case 'candle':s.line=a==='line';break;
 case 'wide':s.wide=!s.wide;break;
 case 'favorite':s.star=!s.star;break;
 case 'opening':case 'closing':s.leaving=a==='closing';s.amount='';break;
 case 'limit':case 'market':if((a==='market')!==s.market){s.devLev=changeType({...s,lev:s.devLev},true).lev;s.market=!s.market}break;
 case 'hideAssets':s.hidden=!s.hidden;break;
 case 'tp':s.tp=!s.tp;break;
 case 'unit':s.unit=s.unit==='BTC'?'USDT':'BTC';s.amount='';break;
 case 'valid':s.valid=({GTC:'IOC',IOC:'FOK',FOK:'GTC'})[s.valid||'GTC'];break;
 case 'snapback':model=blank();break;
 case 'long':case 'short':enterOrder(a==='long');return;
 case 'guide':showMsg('订单类型','限价委托会留在当前委托中。市价委托按示例价格模拟成交并更新持仓。所有数据只在本页有效。');return;
 case 'lever':{
 let v=mode==='spec'?s.lev:s.devLev;
 const d=showDialog('调整杠杆',\`<p>BTCUSDT 永续</p><strong class="large-num">\${v}x</strong><input aria-label="杠杆倍数" type="range" min="1" max="50" value="\${v}"><div class="choices">\${[1,5,10,20,30,50].map(n=>btn('opt'+n,n+'x')).join('')}</div>\`,d=>{s.lev=s.devLev=+d.querySelector('input').value;refreshTrading()});
 let r=$('input',d);r.oninput=()=>$('.large-num',d).textContent=r.value+'x';$$('.choices button',d).forEach(b=>b.onclick=()=>{r.value=parseInt(b.textContent);r.oninput()});return}
 case 'margin':{
 const d=showDialog('保证金模式','<div class="options">'+['全仓','逐仓'].map((t,i)=>btn('op',t,(i===0)===s.cross?'on':'')).join('')+'</div><small>仅切换演示面板的保证金模式。</small>',d=>{s.cross=$('.options .on',d).textContent==='全仓';refreshTrading()});
 $$('.options button',d).forEach(b=>b.onclick=()=>{$('.options .on',d).classList.remove('on');b.classList.add('on')});return}
 default:return
 }
 refreshTrading(['ma','line','candle','wide','favorite','snapback'].includes(a));
}
document.addEventListener('input',e=>{
 let el=e.target;if(stage!==0||!el.closest('.terminal'))return;stopTour();
 if(el.type==='range'){choosePct(+el.value);return}
 let k=el.dataset.key;if(!k)return;
 let t=el.value.replace(/[^0-9.]/g,'').replace(/(\\..*)\\./g,'$1');
 model[k]=t;$$('[data-key="'+k+'"]').forEach(n=>{if(n.value!==t)n.value=t});updateValues();
});

const main=$('main'),captions=['界面对照','验收配置','差异定位','验收报告'];
const cases=[
 ['weight','最新价字重偏细','行情栏','报价文字使用 700 字重。','打开合约页，读取 BTCUSDT 最新价的字体字重。',0],
 ['spacing','委托输入框间距偏大','下单区','价格与数量输入框之间保留 10 px。','在开仓区选择限价，测量两个输入框的垂直间距。',2],
 ['radius','开仓按钮圆角过大','下单区','买入和卖出按钮统一使用 8 px 圆角。','选择开仓，检查买入开多、卖出开空两个按钮。',2],
 ['color','正收益显示为亏损色','持仓区','正收益使用绿色，负收益使用红色。','查看第一个多仓的未实现盈亏，核对正收益颜色。',3],
 ['lever','切换市价后杠杆重置','操作流程','切换订单类型时保留已确认的杠杆倍数。','将杠杆调到 20x 并确认，再从限价切换至市价。',2]
].map(([key,title,part,fix,path,screen],i)=>({key,title,part,fix,path,screen,index:i,id:'UI-0'+(i+1)}));
const scopes=['行情与文字','布局与间距','组件样式','盈亏颜色','下单流程'];
let stage=0,mode='spec',cut=57,zoom=false,tour=0,playing=false,tourTick=0,scanning=false,done=false,verifying=false,selected=0,items=[],flags=cases.map(()=>true),reportTab='issues',before=false,scanStep=0,fxTimer=0,piece=0;
const current=()=>items[selected];
const toolbtn=(a,t,icon='arrow')=>btn(a,t+ico(icon,17,2),'primary');
const specTag=()=>ico('figma',17)+'设计稿',devTag=()=>ico('globe',16)+'实测页面';
const names=['spec','dev','split'];
function header(){
 document.body.dataset.stage=stage;
 $('#trail').innerHTML=captions.map((label,i)=>btn('nav'+i,(i<stage?ico('check',13):'<i></i>')+label,i===stage?'now':'',i===stage?'aria-current="step"':(i>Math.max(1,items.length?3:stage)||scanning||verifying?'disabled':''))).join('<span></span>');
 $('#brand').innerHTML=ico('scan',25,2.2);
 $('[data-act=reset]').innerHTML=ico('reset',17);
 const b=$('[data-act=auto]');b.innerHTML=ico(playing?'stop':'play',13)+(playing?'停止演示':'自动演示');
 b.setAttribute('aria-pressed',String(playing))
}
function paintTerminals(){
 let m=$('.marketplace');if(!m)return;
 m.style.setProperty('--cut',cut+'%');
 m.innerHTML=mode==='split'?terminal(false)+terminal(true).replace('terminal dev','terminal dev clip')+\`<div class="split-line" role="slider" tabindex="0" aria-label="左右拖动对比设计稿与实测页面" aria-valuenow="\${cut}" aria-valuemin="3" aria-valuemax="97"><b>\${ico('drag',21,2)}</b></div>\`:terminal(mode==='dev');
 mountWidgets(m,mode==='split');
 if(zoom)addLens(m);
 if(mode==='split'){
  const heads=document.createElement('div');heads.className='compare-caption';
  heads.innerHTML='<b>左侧 · 设计稿</b><b>右侧 · 实测页面</b>';
  m.append(heads)
 }
}
function compare(){
 main.innerHTML=\`<div class="workspace"><div class="project"><span class="brandword">\${ico('nova',24)}Nova</span>合约交易<small>模拟环境</small></div>
 <div class="switch">\${[specTag(),devTag(),ico('split',16)+'拖动对比'].map((t,i)=>btn('mode'+i,t,mode===names[i]?'on':'','aria-pressed="'+(mode===names[i])+'"')).join('')}</div>
 <div class="rightTools">\${named('zoom',ico('zoom',18),zoom?'关闭放大镜':'打开放大镜','lens-btn '+(zoom?'on':''))}\${toolbtn('setup','打开验收工具')}</div></div>
 <div class="marketplace"></div>\`;
 paintTerminals()
}
function addLens(m){
 const lens=document.createElement('div');lens.className='loupe';
 const enlarged=document.createElement('div');enlarged.className='enlarged';
 enlarged.style.width=m.clientWidth+'px';enlarged.style.height=m.clientHeight+'px';enlarged.inert=true;
 enlarged.innerHTML=m.innerHTML;
 lens.append(enlarged);lens.setAttribute('aria-hidden',true);m.append(lens);
 m.onpointermove=e=>{
 if(!zoom||e.target.closest('.split-line')){lens.hidden=true;return}
 const r=m.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 lens.hidden=false;lens.style.left=x+'px';lens.style.top=y+'px';enlarged.style.transform='scale(1.95) translate('+(-x)+'px,'+(-y)+'px)'
 };
 m.onpointerleave=()=>{lens.hidden=true};lens.hidden=true;
}
function moveCut(x){
 cut=Math.min(97,Math.max(3,x));$('.marketplace')?.style.setProperty('--cut',cut+'%');$('.split-line')?.setAttribute('aria-valuenow',Math.round(cut))
}
document.addEventListener('pointerdown',e=>{
 const line=e.target.closest('.split-line');
 if(!e.target.closest('[data-act=auto]')&&playing)stopTour();
 if(!line)return;
 const r=line.parentNode.getBoundingClientRect();
 line.setPointerCapture(e.pointerId);
 line.onpointermove=ev=>moveCut((ev.clientX-r.left)/r.width*100);
 line.onlostpointercapture=()=>{line.onpointermove=null};
});
function scopeBtn(i){
 return btn('scope'+i,'<i>'+(flags[i]?ico('check',13,3):'')+'</i>'+scopes[i],'scope '+(flags[i]?'checked':''),'aria-pressed="'+flags[i]+'"')
}
function configure(){
 const total=flags.filter(Boolean).length;
 let joint=flags[4]&&flags.slice(0,4).some(Boolean);
 main.innerHTML=\`<div class="setup-wrap"><div class="mac">
 <aside><div class="lights"><i></i><i></i><i></i></div>
 <strong>\${ico('scan',24)}走查验收</strong><div class="folder">\${ico('folder',18)}Nova 交易所</div>
 <small>验收类型</small>
 \${btn('design',ico('design',19)+'设计验收',flags.slice(0,4).some(Boolean)?'chosen':'')}
 \${btn('product',ico('flow',19)+'产品验收',flags[4]?'chosen':'')}
 <div class="joint">\${btn('joint','联合验收<i></i>',joint?'chosen':'','role="switch" aria-checked="'+!!joint+'"')}</div>
 <div class="spacer"></div>
 \${btn('nav0',ico('back',18)+'返回合约页')}</aside>
 <article>
 <div class="setup-head"><h2>\${joint?'联合验收':flags[4]?'产品验收':'设计验收'}</h2><span class="local"><i></i>本地模拟</span></div>
 <h4>验收端 <small>已选 1 项</small></h4>
 <div class="platforms"><span>\${ico('screen',19)} Web</span><small>BTCUSDT 永续合约</small>\${ico('check',16,2.6)}</div>
 <h4>检查项 <small>已选 \${total} 项</small>\${btn('all',total===5?'取消全选':'全选')}</h4>
 <div class="scope-list">\${flags.map((_,i)=>scopeBtn(i)).join('')}</div>
 <div class="divide"></div>
 <h4>验收材料 <small>已载入 2 / 2</small></h4>
 <div class="source"><span>Figma 设计稿</span>\${btn('source0',specTag()+'<b>Nova / 合约交易 / 默认状态</b>'+ico('up',16))}</div>
 <div class="source"><span>测试页面</span>\${btn('source1',devTag()+'<b>Nova / BTCUSDT / 永续</b>'+ico('up',16))}</div>
 <div class="spacer"></div>
 <div class="mac-actions"><span>\${total?'仅对照本地示例，不连接交易所或 Codex':'请至少选择一个检查项'}</span>
 \${btn('scan','开始验收'+ico('arrow',18),'primary',total?'':'disabled')}</div>
 </article>
 </div></div>\`;
}
function measure(term,k){
 const el=$('[data-check='+k+']',term);
 const style=getComputedStyle(k==='radius'?el.firstElementChild:el);
 if(k==='weight')return style.fontWeight;
 if(k==='spacing')return style.rowGap.replace('px',' px');
 if(k==='radius')return style.borderTopLeftRadius.replace('px',' px');
 if(k==='color')return '#'+style.color.match(/\\d+/g).map(n=>Number(n).toString(16).padStart(2,'0')).join('').toUpperCase();
 return el.textContent;
}
function audit(fixed=false){
 const baseline=model;
 model=blank();
 const test=document.createElement('div');test.className='probe';test.inert=true;
 test.innerHTML=terminal(false)+terminal(!fixed);
 document.body.append(test);
 const [l,r]=$$('.terminal',test);
 const list=cases.filter(c=>flags[c.index]).map(c=>{
 if(c.key==='lever'){
 const trial={...model,lev:20};
 for(const t of [l,r]){$('.lev',t).textContent=changeType(trial,t.classList.contains('dev')).lev+'x'}
 }
 const expected=measure(l,c.key),actual=measure(r,c.key);
 return {...c,expected,actual,sample:$('[data-check='+c.key+']',l).textContent,pass:expected===actual}
 });
 test.remove();model=baseline;return list;
}
function startScan(){
 if(!flags.some(Boolean))return;window.scrollTo(0,0);
 done=false;selected=0;items=audit();stage=2;scanning=true;scanStep=0;reportTab='issues';before=false;
 render();
 const delay=quiet.matches?130:440;
 function tick(){
 if(!scanning||stage!==2)return;
 if(scanStep===items.length){
 scanning=false;selected=0;header();locate();return;
 }
 let x=items[scanStep++];$('.scanlabel').textContent='正在检查'+scopes[x.index];$('.progressnum').textContent=scanStep+' / '+items.length;
 $('.beam').style.setProperty('--p',100*scanStep/items.length+'%');
 fxTimer=setTimeout(tick,delay)
 }
 fxTimer=setTimeout(tick,160);
}
function locate(){
 const entry=current();model=blank();model.screen=entry.screen;
 if(entry.key==='lever'){model.lev=20;model.devLev=10;model.market=true}
 let after=done&&!before;
 main.innerHTML=\`<div class="workspace results"><div class="stage-title">\${scanning?'<b class="scanlabel">正在对比界面</b><small class="progressnum"></small>':'<i class="signal '+(after?'ok':'')+'"></i>'+(after?'复验通过':'发现 '+items.length+' 处差异')}</div>
 \${scanning?'':\`<div class="issue-nav">\${items.map((it,i)=>btn('item'+i,['最新价','输入框','开仓按钮','盈亏','杠杆'][it.index],i===selected?'on':'')).join('')}</div>\`}
 <div class="rightTools">\${scanning?btn('nav1','取消验收','quiet'):toolbtn('report','查看报告')}</div></div>
 <div class="marketplace review">\${terminal(!after)}\${scanning?'<div class="beam"></div>':''}</div>\`;
 const m=$('.marketplace');$('.terminal',m).inert=true;mountWidgets(m,true);
 if(!scanning)mark();
}
function mark(){
 const entry=current(), m=$('.marketplace');if(!m||!entry)return;
 $$('.bbox,.tip',m).forEach(el=>el.remove());
 const target=$('[data-check='+entry.key+']',m);
 if(!target||!target.offsetWidth)return;
 if(entry.key==='color'){
 const box=$('.table-scroll',m);box.scrollLeft=Math.max(0,target.offsetLeft-box.offsetLeft-box.clientWidth+target.offsetWidth+40);
 }
 const a=target.getBoundingClientRect(),p=m.getBoundingClientRect(),left=a.left-p.left,top=a.top-p.top;
 const ok=done&&!before;
 const rect=document.createElement('div');rect.className='bbox'+(ok?' fixed':'');rect.style.cssText='left:'+(left-5)+'px;top:'+(top-5)+'px;width:'+(a.width+10)+'px;height:'+(a.height+10)+'px';
 m.append(rect);
 const tip=document.createElement('div');tip.className='tip'+(ok?' fixed':'');
 const v=ok?entry.expected:entry.actual;
 tip.innerHTML=\`<small>\${entry.id}   /   \${entry.part}</small><strong>\${ok?'已修复 · '+scopes[entry.index]:entry.title}</strong><p>设计稿 <b>\${entry.expected}</b><span></span> 实测 <em>\${v}</em></p><div>\${btn('jump',selected===items.length-1?'第一处':'下一处','next-mark')}\${btn('report','查看详情'+ico('right',13))}</div>\`;
 m.append(tip);
 const w=tip.offsetWidth,h=tip.offsetHeight;
 const vertical=entry.key==='weight'||entry.key==='color'||mobile.matches;
 let x=vertical?left+(a.width-w)/2:left-w-25;
 let y=vertical?(top>h+30?top-h-20:top+a.height+22):top+(a.height-h)/2;
 tip.style.left=Math.min(p.width-w-12,Math.max(12,x))+'px';tip.style.top=Math.min(p.height-h-12,Math.max(10,y))+'px';
}
const simpleVal=v=>v.startsWith('#')?'<i style="background:'+v+'"></i>'+v:v;
function specimen(c,actual){
 const val=actual?c.actual:c.expected;
 if(c.key==='color')return '<b class="pnl" style="color:'+val+'">'+c.sample+'</b>';
 if(c.key==='weight')return '<div class="quote"><b style="font-weight:'+val+'">97,428.60</b><small>+2.86%</small></div>';
 if(c.key==='lever')return '<div class="leverage">全仓 <b>'+val+ico('chevron',14)+'</b></div><div class="limit-tabs">限价　<strong>市价</strong></div>';
 if(c.key==='radius')return '<div class="exbtn" style="--r:'+parseFloat(val)+'px"><b>买入开多</b><b>卖出开空</b></div>';
 return '<div class="exfield" style="gap:'+parseFloat(val)+'px"><div>价格 <b>97428.6　USDT</b></div><div>数量 <b>0.00　BTC</b></div></div>';
}
function report(){
 let it=current(),ok=done&&!before;
 main.innerHTML=\`<div class="report-wrap"><div class="reader">
 <div class="r-head"><strong>走查验收报告</strong><div class="rtabs">\${btn('issues','问题清单','issues'===reportTab?'sel':'')}\${btn('history','复验历史','history'===reportTab?'sel':'')}</div>\${btn('export',ico('export',15)+'导出报告','export')}</div>
 <div class="summary"><div><h2>Nova · 永续合约 <span class="badge \${ok?'passed':''}">\${ok?'复验通过':'待修复'}</span></h2><small>Web　/　BTCUSDT　/　\${done&&!before?'模拟复验':'初次验收'}　·　演示数据</small></div>
 <div class="stats">\${[['检查项',items.length],['待修复',ok?0:items.length],['已通过',ok?items.length:0]].map(([a,b])=>'<div><b>'+b+'</b>'+a+'</div>').join('')}</div></div>
 \${reportTab==='issues'?\`<div class="r-body"><aside><h4>\${ok?'已通过':'待修复'} <small>\${items.length} 个问题</small></h4>
 <div class="issue-list">\${items.map((c,i)=>btn('item'+i,'<span>'+c.id+'　'+c.part+'</span><strong>'+c.title+'</strong>',selected===i?'sel':'')).join('')}</div></aside>
 <article><div class="r-nav"><span>\${it.id}</span><b>\${selected+1} / \${items.length}</b>\${named('prev',ico('left',16),'上一项')}\${named('jump',ico('right',16),'下一项')}</div>
 <h3>\${it.title}</h3>
 <p>复现路径　\${it.path}</p>
 <div class="evidence">\${[0,1].map(i=>\`<section><strong>\${i?devTag():specTag()}</strong><div class="proof \${i?(ok?'pass':'fail'):''}"><div>\${specimen(it,i&&!ok)}</div></div><div class="value">\${i?'实测值':'设计值'} <b>\${simpleVal(i&&!ok?it.actual:it.expected)}</b></div></section>\`).join('')}</div>
 <div class="fix"><strong>\${ico('scan',17)}修复标准</strong>\${it.fix}</div>
 </article></div>\`:
 \`<div class="history"><h3>复验历史</h3><p>修复前后沿用同一问题编号，仅复验本轮勾选的项目。</p>
 <table><thead><tr><th>编号</th><th>问题</th><th>设计值</th><th>初验</th><th>复验</th></tr></thead><tbody>\${items.map(c=>\`<tr><td>\${c.id}</td><td>\${c.title}</td><td>\${c.expected}</td><td>\${c.actual}</td><td>\${done?c.retested+'　通过':'待复验'}</td></tr>\`).join('')}</tbody></table></div>\`}
 <div class="r-foot">\${btn('nav2',ico('back',17)+'返回差异定位')}<span>\${done?'已保留初验记录':'模拟修复只对本次演示生效'}</span>
 \${done?btn('diff',before?'查看复验结果':'对照初验','blue')+btn('reset','再走查一次','blue solid'):btn('recheck',verifying?'正在复验…':'模拟修复并复验'+ico('arrow',16),'blue solid',verifying?'disabled':'')}</div>
 </div></div>\`
}

const film=document.createElement('div');film.id='film';document.body.append(film)
const put=(id,html='',cls='',root=film)=>{
 const e=document.createElement('div');e.id=id;e.className='placed '+cls;e.innerHTML=html;root.append(e);return e
}
const smooth=t=>t*t*t*(10+t*(-15+t*6));
const range=(time,start,end)=>Math.min(1,Math.max(0,(time-start)/(end-start)));
const fly=t=>1-Math.pow(1-t,4);
const interp=(a,b,p)=>a+(b-a)*p
let time=0
const progress=(a,b,f=smooth)=>f(range(time,a,b))
const active=(a,b,c=80,d=81)=>progress(a,b)*(1-progress(c,d))
const alpha=(el,v)=>{
 if(v<.00001){el.style.opacity='0';el.style.visibility='hidden';return}
 el.style.visibility='visible';el.style.opacity=Math.min(1,v)
}
const pose=(node,x,y,z=1,o=1,angle=0)=>{
 alpha(node,o);if(o<.00001)return;
 node.style.transform='translate('+x+'px,'+y+'px) '+(angle?'rotate('+angle+'deg) ':'')+'scale('+z+') translate(-50%,-50%)'
}
const absolute=(node,x,y,z=1,o=1)=>{
 alpha(node,o); if(o>.00001)node.style.transform='translate('+x+'px,'+y+'px) scale('+z+')'
}
const place=(el,p,o=1)=>{let [x,y,s]=p;pose(el,x,y,s,o)}
const rect=(n,r)=>{const a=n.getBoundingClientRect(),b=r.getBoundingClientRect();return {x:a.x-b.x,y:a.y-b.y,w:a.width,h:a.height,cx:a.x-b.x+a.width/2,cy:a.y-b.y+a.height/2}}
const on=(p,a)=>[p[0]+a.cx*p[2],p[1]+a.cy*p[2]]
const midway=(a,b,k)=>a.map((v,i)=>interp(v,b[i],k))
const track=(pairs)=>{
 let v=pairs[0][1];
 for(let i=1;i<pairs.length;i++){
  const [t,b,e]=pairs[i],ta=pairs[i-1][0];if(time<=t)return midway(v,b,progress(ta,t,e||smooth));v=b;
 }
 return v;
}
const eased=(s,a,b)=>s.style.transform='translateY('+a+'px) scale('+b+')';
const click=(t,span=.26)=>Math.sin(Math.PI*range(time,t-.07,t+span-.07))**2;
const inner=(name,el,root=film)=>{const n=put(name);n.replaceChildren(el);return n};
const glow=put('glow','','screenGlow');
items=audit();
let ui={};
function buildScenes(){
 model=blank();model.lev=model.devLev=20;
 for(const kind of ['spec','dev']){
  const real=kind==='dev';
  const n=put(kind,'<div class="device">'+terminal(real)+'</div><div class="labelTop">'+(real?ico('globe',40)+'Web 实测页面':ico('figma',40)+'Figma 设计稿')+'</div>','stageBoard');
  mountWidgets(n,true);ui[kind]=n;
  $('.restore',n).style.visibility='hidden';
 }
 ui.title=put('question','设计还原度验收')
 ui.title.innerHTML=[...ui.title.textContent].map(c=>'<span>'+c+'</span>').join('')
 configure();
 const mac=$('.mac');film.insertBefore(mac,ui.spec);mac.classList.add('placed');ui.mac=mac;
 $('.joint i',mac).innerHTML='<u></u>';
 $('.mac-actions span',mac).textContent='Nova 交易所　 /　 BTCUSDT 永续合约';
 $('.mac-actions .primary',mac).innerHTML='开始验收'+ico('arrow',18);
 $('.local',mac).innerHTML='<i></i> 演示项目';
 $('[data-act=nav0]',mac).innerHTML=ico('time',17)+'最近验收';
 $('.setup-head h2',mac).classList.add('titleApp');
 $$('aside>button',mac)[1].insertAdjacentHTML('afterend','<button style="color:#bbb">'+ico('code',19)+'开发自检</button><button style="color:#bbb">'+ico('report',18)+'测试验收</button>');
 ui.sources=$$('.source button',mac);ui.sources.forEach((n,i)=>{n.innerHTML='<span style="display:flex;align-items:center;gap:8px">'+(i?ico('globe',17):ico('figma',18))+'<b style="margin:0">Nova　/　'+(i?'BTCUSDT 永续 · Web':'合约交易 · 设计稿')+'</b></span><i>'+ico('check',12,2.8)+'</i>'});
 ui.switchEl=$('.joint i',mac);ui.action=$('.mac-actions .primary',mac);
 ui.screen=put('live','<div class="device">'+terminal(true)+'</div>','stageBoard');
 mountWidgets(ui.screen,true);$('.restore',ui.screen).style.visibility='hidden'
 ui.panel=$('.trade',ui.screen);
 const lev=$('.lev',ui.panel);
 lev.innerHTML='<span class="lev-clip"><span class="val20">20x</span><span class="val10">10x</span></span>'+ico('chevron',13);
 ui.levVal=$('.lev-clip',lev);
 const f=$('.px',ui.panel);f.style.position='relative';f.insertAdjacentHTML('beforeend','<div class="to-market" style="position:absolute;inset:0;background:#202429;color:#b5bac0;display:flex;align-items:center;padding-left:12px;border-radius:inherit;font-size:13px">以当前市场最优价成交</div>')
 ui.layer=put('light-slice','<div class="scanSlice"></div><div class="beamline"></div>','mounted',ui.screen);
 ui.status=put('stateStrip',ico('frame',23)+'正在验收');
 ui.marks=items.map((it,i)=>{let p=put('issue'+i,'<div class="pin">0'+(i+1)+'</div>','highlight',ui.screen);p.dataset.name=it.key;return p});
 ui.dim=put('dim','<svg width="1440" height="810" viewBox="0 0 1440 810"><path fill="#040507" fill-rule="evenodd"/></svg>');
 ui.shade=$('path',ui.dim);ui.fillHole=ui.shade.cloneNode(false);ui.shade.after(ui.fillHole);
 ui.focus=put('focus','<div class="clue">UI-05</div>','focuspad');
 ui.cards=[4,3].map(i=>{
  const it=items[i];
  return put('card'+(i+1),'<div class="rubric">'+it.id+'　/　'+it.part+'</div><h3>'+it.title+'</h3><div class="values"><div><span>'+specTag()+'</span><b>'+simpleVal(it.expected)+'</b></div><div><span>'+devTag()+'</span><b>'+simpleVal(it.actual)+'</b></div></div>','cinema-card')
 });
 selected=3;done=false;reportTab='issues';report();ui.reader=$('.reader');film.append(ui.reader);ui.reader.classList.add('placed');
 $('.summary small',ui.reader).textContent='Web　/　BTCUSDT　/　初次验收';
 $('.r-foot span',ui.reader).textContent='仅复验本轮未通过项';
 const re=$('[data-act=recheck]',ui.reader);re.innerHTML='修复后复验'+ico('arrow',16);
 $('.proof.fail>div',ui.reader).classList.add('real-pnl');
 items.forEach(it=>it.retested=it.expected);done=true;reportTab='history';report();
 ui.fixed=$('.reader');film.append(ui.fixed);ui.fixed.classList.add('placed','fixedReport');
 $('.summary small',ui.fixed).textContent='Web　/　BTCUSDT　/　复验结果';
 $('.r-foot',ui.fixed).innerHTML='<span style="display:flex;align-items:center;gap:6px">'+ico('time',15)+'保留初验记录</span><button class="blue" style="margin-left:auto">对照初验</button>';
 $$('.history td:last-child',ui.fixed).forEach((n,i)=>{n.innerHTML='<span class="accepted">'+items[i].expected+'　'+ico('check',15,2.6)+'通过</span>'});
 $('.history p',ui.fixed).textContent='沿用原问题编号，逐项对比修复前后的结果。';
 ui.lock=put('outro','<svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="white" stroke-width="5.2"><path pathLength="1" d="M22 6H13Q6 6 6 13V22 M42 6H51Q58 6 58 13V22 M58 42V51Q58 58 51 58H42 M22 58H13Q6 58 6 51V42"/><path pathLength="1" d="M20 32l9 9 16-19"/></svg><span>走查验收</span>');
 ui.cred=put('credit','Designed by <b>MIMO</b>　·　Built with AI');
 ui.heroDatum=put('heroDatum','<b>'+items[3].sample+'</b>');
 ui.success=put('success','<svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="5.2"><path pathLength="1" d="M20 32l9 9 16-19"/></svg>');
 ui.lift=put('lift');film.insertBefore(ui.lift,ui.lock);
 ui.change=put('change','<b>5</b>');
 ui.heights=[];
 ui.marks.forEach((e,i)=>{e.insertAdjacentHTML('afterbegin','<div class="pulse"></div>')});
 ui.jointRing=put('jointRing');
 ui.status.innerHTML='<span class="laser">'+ico('frame',23,1.7)+'</span><span id="evalText">正在对比界面</span><b id="counter">0</b>';
 $('.history tr:last-child .accepted svg',ui.fixed).style.opacity=0;
 $('.real-pnl',ui.reader).style.visibility='hidden';
 ui.cards.forEach((n,i)=>{
 const value=$$('.values b',n)[1];value.innerHTML='<span class="slot">'+value.innerHTML+'</span>';
 });
 ui.ripple=put('ripple');ui.pointer=put('pointer','<svg width="31" height="36" viewBox="0 0 28 32"><path d="M3 3 24 18 14.5 19 9 28Z" stroke="#0e1013" stroke-width="1.4" stroke-linejoin="round" fill="#fff"/></svg>');
}
function setupCoords(){
 let m=ui.mac,u=ui.screen,r=ui.reader;
 ui.macSlots=ui.sources.map(n=>rect(n,m));
 ui.switchRect=rect(ui.switchEl,m);
 ui.startRect=rect(ui.action,m);
 ui.targets=items.map(it=>rect($('[data-check='+it.key+']',u),u));
 ui.marketRect=rect($('[data-act=market]',u),u);
 ui.levRect=rect($('.lev',u),u);
 ui.recheckRect=rect($('[data-act=recheck]',r),r);
 ui.proofRect=rect($('.proof.fail',r),r);
 ui.badgeTarget=rect($('.real-pnl',ui.reader),ui.reader);
 ui.focalText=rect($('.real-pnl b',ui.reader),ui.reader);
 ui.focalInitial=rect($('.real-pnl',ui.reader),ui.reader);
 ui.checkEnd=rect($$('.history .accepted svg',ui.fixed).at(-1),ui.fixed);
 ui.lockIcon=rect($('svg',ui.lock),ui.lock);
 ui.lockWidth=ui.lock.offsetWidth;
 ui.rows=$$('.ob-entry',u).map((el,i)=>[el,parseFloat(el.style.getPropertyValue('--ob-depth'))||.12]);
 ui.macSize=[m.offsetWidth,m.offsetHeight];
 ui.repSize=[r.offsetWidth,r.offsetHeight];
 ui.fixedSize=[ui.fixed.offsetWidth,ui.fixed.offsetHeight];
}
const anchor=(p,size)=>[p[0]-size[0]*p[2]/2,p[1]-size[1]*p[2]/2,p[2]]
const bend=x=>x<.36?x*x*(1.5-.5*x/.36)/(.36*.36)*.36:1-(1-x)**2/.64
// Both branches meet at (.38,.38) at velocity 2. All shots share this timing.
const swift=x=>x<.38?x*x/.38:1-(1-x)**2/.62
const roll=t=>t*t*(3-2*t)
const snap=t=>1-Math.cos(1.84*Math.PI*t)*Math.pow(1-t,3.1)
const rise=t=>Math.pow(t,2.65)
const move=(a,b,t)=>interp(a,b,t)
const met=(t,d=.16)=>Math.sin(range(time,t,t+d)*Math.PI)
const phase=(s,k)=>{const n=range(time,s,s+k);return Math.sin(n*Math.PI)**2}
function pointer(xy,opacity,taps,mag=1.16){
 if(opacity<.00001)return
 let p=0;
 for(const t of taps){const v=range(time,t,t+.31);p+=met(t-.073,.18);if(v>0&&v<1)pose(ui.ripple,...xy,.21+fly(v)*.81,(1-v)**2*opacity)}
 absolute(ui.pointer,...xy,mag*(1-.21*p),opacity)
}
function setupPos(){
 return anchor(track([[0,[720,555,.7]],[1.99,[720,555,.7]],[2.82,[720,404,1.126],swift],[3.3,[720,405,1.153]],
 [3.74,[720,405,1.153]],[4.45,[649,369,1.263],swift],[4.68,[649,369,1.263]],[5.29,[720,405,.95]]]),ui.macSize)
}
function writeLabel(node,text){if(node.textContent!==String(text))node.textContent=text}
function opening(){
 let t=time,m=ui.mac,mp=setupPos()
 absolute(m,...mp,active(1.995,2.43,5.04,5.27))
 // One centred heading, rising with the two boards.
 const leaveTitle=progress(1.94,2.22)
 pose(ui.title,720,152,1,active(.56,.72,2.09,2.27))
 $$('span',ui.title).forEach((span,i)=>{
   const start=.58+.032*i,k=progress(start,start+.38,fly)
   span.style.transform='translateY('+((1-k)*105-leaveTitle*107)+'%)'
 })
 for(let i=0;i<2;i++){
  const n=[ui.spec,ui.dev][i],sl=ui.macSlots[i]
  const a=progress(.045,.91,swift), leave=progress(1.91+.23*i,2.83+.22*i,swift);
  let target=on(mp,sl),from=i?[720,405,1.057]:[720,405,1.04]
  let p=midway(from,[i?1070:370,473,.477],a)
  p[1]-=10*progress(.85,1.96)
  p=midway(p,[target[0]-284*mp[2],target[1],.016],leave)
  p[1]-=45*Math.sin(leave*Math.PI)
  const fade=1-progress(2.683+.22*i,2.862+.22*i)
  const sweep=Math.sin(Math.PI*leave)
  pose(n,...p,fade)
  if(fade>0){
   const rot=(i?-1:1)*(5.1*Math.sin(Math.PI*a)+11*sweep)
   $('.device',n).style.transform='perspective(1650px) rotateY('+rot+'deg) rotateX('+(-4*sweep)+'deg)'
   n.style.setProperty('--shine',100-progress(.13+.08*i,1.6+.08*i)*100+'%')
  }
  let label=active(.65,.93,1.92,2.18)
  alpha($('.labelTop',n),label);
  let filled=progress(2.685+.223*i,2.99+.223*i,fly)
  let row=ui.sources[i],content=row.firstElementChild
  content.style.clipPath='inset(0 '+((1-filled)*100)+'% 0 0)'
  content.style.transform='translateX('+(-16*(1-filled))+'px)'
  row.style.setProperty('--bar-shift',(200*progress(2.72+.22*i,3.32+.22*i)-100)+'%')
  row.style.borderColor='rgba(202,228,255,'+(.08+.54*Math.sin(filled*Math.PI))+')'
  const check=progress(2.75+i*.225,3.05+i*.225,snap)
  alpha(row.lastElementChild,check);row.lastElementChild.style.transform='scale('+check+')'
 }
 writeLabel($$('h4 small',m)[2],'已载入 '+(t>3?2:t>2.762?1:0)+' / 2')
 let join=progress(3.493,3.75,swift)
 writeLabel($('.titleApp',m),join>.42?'联合验收':'设计验收')
 $('.titleApp',m).style.opacity=1-.42*Math.sin(join*Math.PI)
 $('.scope-list',m).lastElementChild.style.opacity=.48+.52*join
 $('.scope-list',m).lastElementChild.classList.toggle('checked',join>.22)
 $('.scope-list',m).lastElementChild.querySelector('svg').style.opacity=join
 $('aside [data-act=product]',m).classList.toggle('chosen',join>.22)
 writeLabel($$('h4 small',m)[1],join>.3?'已选 5 项':'已选 4 项')
 ui.switchEl.style.backgroundColor='rgb('+[78+166*join,79+165*join,82+164*join].join(',')+')'
 $('u',ui.switchEl).style.transform='translateX('+(15*join)+'px)'
 $('u',ui.switchEl).style.backgroundColor=join>.25?'#252628':'white'
 $('.mac-actions',m).style.setProperty('--bar-shift',(-100+200*progress(3.62,4.55))+'%')
 ui.action.style.transform='scale('+(1-.076*met(4.43,.18))+')'
 ui.action.style.boxShadow='0 0 0 '+(7*met(4.48,.22))+'px #ffffff39'
 let s=on(mp,ui.switchRect),e=on(mp,ui.startRect)
 let mouse=track([[0,[756,614]],[2.875,[756,614]],[3.41,s,swift],[3.7,s],[4.357,e,swift],[4.7,e]])
 mouse[1]+=Math.sin(progress(3.70,4.357)*Math.PI)*78
 pointer(mouse,active(2.94,3.17,4.57,4.68),[3.5,4.5],1.27)
 const wake=progress(3.5,3.88)
 ui.jointRing.style.width='50px';ui.jointRing.style.height='31px'
 pose(ui.jointRing,...s,1+.95*fly(wake),Math.sin(Math.PI*wake)*(1-wake))
}
function scannerPos(t){
 const seg=[[5.05,0],[5.44,242],[6.015,789],[6.30,1071],[6.50,1189],[6.745,1282],[6.99,1360]]
 for(let j=1;j<seg.length;j++){
  let a=seg[j-1],b=seg[j];if(t<=b[0])return interp(a[1],b[1],range(t,a[0],b[0]))
 }
 return 1360
}
function coreView(){
 let l=ui.levRect,c=ui.targets[3];
 const to=(r,x,y,z)=>[x-r.cx*z,y-r.cy*z,z]
 const full=[40,31,1],leverage=to(l,1210,290,2.365),pnl=to(c,1027,547,2.576)
 if(time<7.42)return track([[0,[40,31,1]],[4.73,[40,31,1]],[5.23,[40,31,1]],[7.42,[26,23.3,1.021]]])
 if(time<10.918)return track([[7.42,[26,23.3,1.021]],[8.19,leverage,swift],[10.918,leverage]])
 if(time<=11.85){
  const v=progress(10.918,11.85)
  let at=midway([l.cx,l.cy],[c.cx,c.cy],v)
  let where=midway([1210,290],[1027,547],v)
  let scale=interp(2.365,2.576,v)-.54*Math.sin(v*Math.PI)
  return [where[0]-scale*at[0],where[1]-scale*at[1],scale]
 }
 return pnl
}
function review(){
 let t=time,n=ui.screen,l=ui.levRect,c=ui.targets[3],v=coreView(),expand=progress(4.524,5.206,swift)
 absolute(n,...v,active(4.53,4.631,14.53,14.67))
 const origin=on(anchor([649,369,1.263],ui.macSize),ui.startRect)
 const crop=[origin[1]-v[1]-29,1360-origin[0]+v[0]-101,748-origin[1]+v[1]-29,origin[0]-v[0]-101]
 const skirt=progress(5.04,5.275)
 n.style.clipPath=skirt<1?'inset('+crop.map(x=>(x*(1-expand)-72*skirt)+'px').join(' ')+' round '+(150*Math.sin(Math.PI*expand)+29)+'px)':'none'
 n.style.setProperty('--shine',100-progress(4.6,6.25)*100+'%')
 n.style.setProperty('--light',1-progress(6.3,7.15))
 const tags=[5.44,6.015,6.30,6.50,6.745],hits=[0,3,1,2,4]
 let scan=scannerPos(t)
 $('.scanSlice',n).style.transform='translateX('+(scan-180)+'px)'
 $('.beamline',n).style.transform='translateX('+scan+'px)'
 alpha(ui.layer,active(5.03,5.19,6.865,7.03))
 const count=tags.filter(p=>t>=p).length
 const pop=tags.reduce((a,q)=>a+met(q,.154),0)
 writeLabel($('#counter'),count);$('#counter').style.transform='scale('+(1+pop*.28)+')'
 writeLabel($('#evalText'),count?'发现差异':'正在验收')
 let meter=active(5.08,5.395,7.36,7.64)
 pose(ui.status,645,701+(1-meter)*25,1.025,meter)
 for(let i=0;i<5;i++){
  const r=ui.targets[i],tag=ui.marks[i],s=tags[hits.indexOf(i)];
  let a=active(s-.015,s+.08,i===4?7.72:7.35,i===4?7.914:7.674)
  alpha(tag,a)
  tag.style.left=(r.x-5)+'px';tag.style.top=(r.y-5)+'px';tag.style.width=r.w+10+'px';tag.style.height=r.h+10+'px'
  tag.style.transformOrigin='50% 50%';tag.style.transform='scale('+(1+.08*(1-progress(s,s+.21,fly)))+')'
  let wave=progress(s,s+.45,fly),h=$('.pulse',tag)
  h.style.opacity=.85*(1-wave);h.style.inset=(-15*wave)+'px'
  $('.pin',tag).style.transform='scale('+(.47+.53*progress(s+.016,s+.23,snap))+')'
 }
 const x=progress(8.956,9.164,swift),changed=progress(9.055,9.29,swift)
 $('.to-market',n).style.opacity=x
 $('[data-act=limit]',n).classList.toggle('on',x<.5)
 $('[data-act=market]',n).classList.toggle('on',x>=.5)
 $('.kinds',n).style.setProperty('--under',(47*x)+'px')
 $('.val20',n).style.transform='translateY('+(-25*changed)+'px)'
 $('.val10',n).style.transform='translateY('+(25-25*changed)+'px)'
 $('.lev',n).style.transform='scale('+(1+.085*met(9.08,.27))+')'
 const g1=active(7.76,8.07,10.91,11.16),g2=active(11.6,11.867,13.68,14.18)
 const z=t<11.42?l:c,pt=on(v,z),mark=ui.focus
 mark.style.width=z.w*v[2]+24+'px';mark.style.height=z.h*v[2]+24+'px'
 writeLabel($('.clue',mark),z===l?'UI-05':'UI-04')
 // One continuous matte follows the camera, independently of the two callouts.
 const emphasis=progress(9.0,9.29)
 const attention='rgb('+midway([220,234,253],[255,82,107],emphasis).join(',')+')'
 const ink='rgb('+midway([34,34,34],[255,255,255],emphasis).join(',')+')'
 mark.style.borderColor=attention;$('.clue',mark).style.backgroundColor=attention;$('.clue',mark).style.color=ink
 mark.style.backgroundColor='rgba(255,81,103,'+(.028*emphasis)+')'
 const focusAlpha=Math.max(g1,g2)
 const density=progress(7.76,8.07)*(.13+.42*emphasis-.095*active(10.91,11.36,11.38,11.94))*(1-progress(13.72,14.29))
 alpha(ui.dim,density)
 const width=z.w*v[2]+24,height=z.h*v[2]+24
 const x0=pt[0]-width/2,x1=x0+width,y0=pt[1]-height/2,y1=y0+height,rad=15
 const hole=\`M\${x0+rad} \${y0}H\${x1-rad}Q\${x1} \${y0} \${x1} \${y0+rad}V\${y1-rad}Q\${x1} \${y1} \${x1-rad} \${y1}H\${x0+rad}Q\${x0} \${y1} \${x0} \${y1-rad}V\${y0+rad}Q\${x0} \${y0} \${x0+rad} \${y0}Z\`
 ui.shade.setAttribute('d','M0 0H1440V810H0Z '+hole)
 const fillHole=ui.fillHole
 fillHole.setAttribute('d',hole)
 fillHole.setAttribute('fill-opacity',1-focusAlpha)
 pose(mark,...pt,1,focusAlpha)
 const specs=[[9.17,9.51,10.805,11.087,345,358],[11.664,12.041,13.54,13.876,454,331]]
 ui.cards.forEach((card,i)=>{
  let [start,end,a,b,cx,cy]=specs[i],k=progress(start,end,fly),out=progress(a,b)
  pose(card,cx-(1-k)*84+out*22,cy+14*(1-k)-out*55,1.175-(1-k)*.09-.08*out,active(start,start+.18,a,b))
  $('.rubric',card).style.transform='translateX('+(-10+10*k)+'px)'
  const value=$('.slot',card),delay=progress(start+.13,end+.109,fly)
  value.style.transform='translateY('+(106-106*delay)+'%)'
  $$('.values>div',card).forEach((box,j)=>{const step=progress(start+.043+.07*j,end+.018*j,fly);box.style.transform='translateY('+(1-step)*13+'px)';box.style.opacity=step})
 })
 const tap=on(v,ui.marketRect)
 const mouse=track([[0,[1156,626]],[8.17,[1156,626]],[8.849,tap,swift],[9.15,tap],[9.6,[1020,576]]])
 pointer(mouse,active(8.105,8.425,9.14,9.55),[9.0],1.375)
 ui.rows.forEach(([r,dep],i)=>r.style.setProperty('--ob-depth',Math.min(1,Math.max(.02,(.92+.084*Math.sin(.5*i+t*5)+.064*Math.cos(i-t*9))*dep))))
 const sec=14400-Math.floor(t);writeLabel($('.clock',n),[Math.floor(sec/3600),Math.floor((sec%3600)/60),sec%60].map(v=>String(v).padStart(2,'0')).join(':'))
}
function reportView(){
 return anchor(track([[0,[434,316,1.876]],[15.965,[434,316,1.876]],[16.76,[720,405,1.069],swift],[19.88,[720,405,1.069]]]),ui.repSize)
}
function result(){
 let t=time,r=ui.reader,f=ui.fixed,view=reportView()
 const sl=ui.badgeTarget,focus=on(view,sl),p=progress(13.709,14.604,swift),q=progress(13.74,14.507,swift)
 const travel=midway([1027,547],focus,q)
 const targetW=sl.w*view[2],targetH=sl.h*view[2]
 const w=interp(ui.targets[3].w*2.576+24,targetW,q),h=interp(ui.targets[3].h*2.576+24,targetH,q)
 view[0]+=travel[0]-focus[0];view[1]+=travel[1]-focus[1];
 const a=ui.heroDatum
 a.style.width=w+'px';a.style.height=h+'px';a.style.fontSize=interp(30.91,20*view[2],q)+'px'
 a.style.borderRadius=interp(15,10*view[2],q)+'px';a.style.borderWidth=interp(2,1.5*view[2],q)+'px'
 const moveIn=progress(17.56,18.01,swift)
 pose(a,...travel,1,active(13.632,13.772,17.973,18.03))
 a.style.clipPath='inset(0 '+Math.max(0,100*(travel[0]+w*.5-(view[0]+ui.repSize[0]*view[2]*(1-moveIn)))/w)+'% 0 0)'
 let o=active(13.76,13.96,17.98,18.06)
 absolute(r,...view,o)
 if(p<1){
  let startX=(travel[0]-view[0])/view[2],startY=(travel[1]-view[1])/view[2]
  let insetT=Math.max(0,startY-h/(2*view[2]))*(1-p),insetB=Math.max(0,ui.repSize[1]-startY-h/(2*view[2]))*(1-p)
  let insetL=Math.max(0,startX-w/(2*view[2]))*(1-p),insetR=Math.max(0,ui.repSize[0]-startX-w/(2*view[2]))*(1-p)
  r.style.clipPath='inset('+[insetT,insetR,insetB,insetL].map(v=>v+'px').join(' ')+' round '+(8+25*Math.sin(p*Math.PI))+'px)'
 }else r.style.clipPath='none'
 const compare=progress(14.17,14.62,fly)
 const proof=$('.proof:not(.fail)>div',r);proof.style.opacity=compare
 proof.style.transform='translateX('+(1-compare)*24+'px) scale('+(.93+.07*compare)+')'
 const fix=$('.fix',r);fix.style.transform='translateY('+(1-compare)*13+'px)';fix.style.opacity=compare
 $$('.issue-list button',r).forEach((b,i)=>{
  const e=progress(16.17+i*.043,16.61+i*.043,fly);b.style.transform='translateX('+(-14+14*e)+'px)';b.style.opacity=e
 })
 const b=$('[data-act=recheck]',r);b.style.transform='scale('+(1-.064*met(17.427,.17))+')'
 if(b.retesting!==(time>=17.56)){
  b.retesting=time>=17.56
  b.innerHTML=b.retesting?'正在复验…':'修复后复验'+ico('arrow',16)
 }
 const xy=on(view,ui.recheckRect)
 const mouse=track([[0,[949,503]],[16.44,[949,503]],[17.34,xy,swift],[17.9,xy]])
 pointer(mouse,active(16.514,16.84,17.55,17.765),[17.5],1.22)
 const rClose=progress(20.008,20.78,swift);
 const fp=anchor(track([[0,[720,405,1.069]],[19.92,[720,405,1.069]],[20.815,[720,405,1.069]]]),ui.fixedSize)
 absolute(f,...fp,active(17.55,17.615,20.69,20.975))
 // Keep one continuous shadow during the wipe.
 const cardShadow=progress(17.67,17.97)
 r.style.boxShadow='0 34px 80px rgba(0,0,0,'+(.467*(1-cardShadow))+'),0 0 1px rgba(255,255,255,'+(.533*(1-cardShadow))+')'
 f.style.boxShadow='0 34px 80px rgba(0,0,0,'+(.467*cardShadow)+'),0 0 1px rgba(255,255,255,'+(.533*cardShadow)+')'
 const edge=progress(17.94,18.13)
 f.style.clipPath=edge<1?'inset(-160px -160px -160px '+(100-100*moveIn-15*edge)+'%)':'none'
 let count=0
 const land=[18.204,18.401,18.602,18.805,19.205]
 $$('.history tbody tr',f).forEach((row,i)=>{
 const start=land[i],e=progress(start-.044,start+.185,fly),cell=$('td:last-child',row)
 if(t>=start)count++
 let fresh=progress(17.69+.038*i,18.12+.038*i,fly)
 row.style.transform='translateY('+(14-14*fresh)+'px)';row.style.opacity=fresh;
 cell.style.opacity=e;cell.style.transform='translateX('+(21-21*e)+'px)'
 row.style.backgroundColor='rgba(28,195,146,'+(.12*met(start-.035,.42))+')'
 })
 const stats=$$('.stats b',f)
 writeLabel(stats[1],5-count);writeLabel(stats[2],count)
 stats[2].style.transform='scale('+(1+land.reduce((u,v)=>u+.15*met(v,.18),0))+')'
 const badge=$('.badge',f);writeLabel(badge,count===5?'复验通过':'正在复验');badge.classList.toggle('passed',count===5)
 badge.style.transform='scale('+(1+.105*met(19.203,.29))+')'
 const off=ui.lockWidth/2-ui.lockIcon.cx;
 const finalIcon=[720-off,372],g=on(fp,ui.checkEnd)
 const lockPos=midway([720,400],finalIcon,progress(20.84,21.385,swift))
 const knot=progress(20.11,20.845,swift)
 const fixPoint=midway(g,lockPos,knot)
 fixPoint[1]-=48*Math.sin(knot*Math.PI)
 const scale=.49+.51*knot+1.6*Math.sin(Math.PI*knot)+.14*met(20.84,.28)
 alpha(ui.lift,progress(20.0,20.12));ui.lift.style.clipPath='circle('+(1410*rClose)+'px at '+g[0]+'px '+g[1]+'px)'

 pose(ui.success,...fixPoint,scale,progress(19.168,19.33,fly))
 ui.success.style.color='rgb('+[interp(5,255,knot),interp(131,255,knot),interp(94,255,knot)].join(',')+')'
 let end=progress(20.70,21.12)
 pose(ui.lock,lockPos[0]+off,lockPos[1],1,end)
 const stroke=$('path',ui.lock);stroke.setAttribute('stroke-dasharray','1');stroke.setAttribute('stroke-dashoffset',String(1-progress(20.813,21.272,fly)))
 const copy=$('span',ui.lock),pull=progress(20.97,21.398,fly)
 copy.style.clipPath='inset(0 '+(100-100*pull)+'% 0 0)'
 copy.style.transform='translateX('+(-40+40*pull)+'px)'
 let small=progress(21.13,21.58,fly)
 pose(ui.cred,720,453+11*(1-small),1,small)
}
window.frameAt=t=>{
 time=t;alpha(ui.ripple,0);alpha(ui.pointer,0)
 alpha(glow,.34+.54*active(1.97,2.76,4.73,5.37)+.34*active(19.94,20.86,21.33,22.5))
 if(time<19.99)alpha(ui.lift,0)
 if(time<5.299)opening();
 else for(const el of [ui.spec,ui.dev,ui.mac,ui.title,ui.jointRing])alpha(el,0)
 if(time>=4.531&&time<14.7)review();
 else for(const el of [ui.screen,ui.dim,ui.focus,ui.status,...ui.cards])alpha(el,0);
 if(time>=13.60)result();
 else for(const el of [ui.reader,ui.fixed,ui.lock,ui.cred,ui.success,ui.heroDatum])alpha(el,0);
 return true
}
window.ready=(async()=>{
 buildScenes();
 await Promise.all([document.fonts.load('400 15px "HarmonyOS Sans SC"','设计'),document.fonts.load('500 15px "HarmonyOS Sans SC"','设计'),document.fonts.load('700 15px "HarmonyOS Sans SC"','验收'),document.fonts.load('500 15px "Montserrat"','Nova'),document.fonts.ready]);
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 setupCoords();window.frameAt(0);
 return JSON.stringify({source:ui.macSlots,app:ui.macSize,ts:ui.targets,report:ui.repSize,final:ui.fixedSize,last:ui.checkEnd,badge:ui.badgeTarget})
})()

<\/script></body></html>
`,Yh=`<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#101113">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; font-src data:; img-src data: blob:; connect-src 'none'; form-action 'none'; base-uri 'none'">
<title>Design QA · Nova Perpetuals</title>
<style>/*MONTSERRAT*/
@font-face{font-family:'HarmonyOS Sans SC';font-style:normal;font-weight:400;font-display:swap;src:url(data:font/woff2;base64,d09GMgABAAAAAALUABAAAAAABlQAAAJ+AAHmZgAAAAAAAAAAAAAAAAAAAAAAAAAAGyAcagZgADQRCAqBXIFKATYCJAMICwgABCAFhGIHIAwIFyQYCBsnBcgEHkjv600mC3j2YC6gfCH/H4je1VVW0QKsF9UhP907rQ2yeQseh/THfrXpd401aC0sS7xAwkHb4kQ7cvcM8kUMc/chgFjyKUQsWVbRQDQ6ksGyYNpsI6hCG04MGKtNEgEghfc0pGEEVpO+1rlyNblrV66ehBpIUb+g3E8jJk+FENlC2a266BfHicBp7aDWInrLQzfRxSQxRkaLNCnLw3Y+KqlqLRUL1DA1TNZZPs7Ls/QvaxX92v2oImZwBLaK05EtOB19g1EdPR9Www5M+Tuf3m06a1nEpiCJL1JQlviq1uDTxaxExlv/uw8+FDsexR16wPb7CSmaiPrRDrStvS8hS8vKFroie3sqRq8c0hcS97JOMLRy6imviZ+uc39uz+1OmjMQLeXvqszHeTHv9bNfDvT+IGw9lxu17xiirosekJJn/3/DI/I3YUy58WqmLBBT4LC4XxuXDLkq6sGhUA84YMlELl5tIOWD1DWiSEm39TpHBHFkKyOlwQ8n6U8Z384U6hAM4rpDI5GXDsksvm/r7Y4IMkVhIZJBYgpHNJmi6WcxlIhAibEyGDI3VNeresNcpeoX1zndawLGyibnylXekKkmjpupqLoV3V+ymBBhNrASL248rEYxiQlMYiJj40uTUZSwBoN1OPEq4hJNXCuKdgxquDyOMXq5gtU4RAKXFxIgIATqpoRVOdFJyk5WslagQHIJBr0cJITJBqqpR1GPgWBVDIvhVTdrCNAVoVjRNDlehRdwGsVExjGzZsFU+m51N5TkYMORYRmEOsbargIrhl3ewimYT3cU1kQmYd28Law9t9GPIJIR/f/jP3TTxCe3frdp3CHrxGNMAA==) format('woff2');unicode-range:U+2026;}
@font-face{font-family:'HarmonyOS Sans SC';font-style:normal;font-weight:500;font-display:swap;src:url(data:font/woff2;base64,d09GMgABAAAAAAMEABAAAAAABuAAAAKuAAHmZgAAAAAAAAAAAAAAAAAAAAAAAAAAGyAcagZgADQRCAqBXIFKATYCJAMICwgABCAFhXAHIAwIFyQYCBu1BcgEHj6d+k+nAPAFeSpxmGU7kRXErYTDUn57NwCeugLB1hddv9+q4FU8MztDiY9KokVm0ceCp88DTyrJLJI6hELSBCftUr94Id9SuwvGghcfz15DAL7Ek4hYv7GqCW90RJNt429yZFGDNhk47JweJRBAkv+ahnQ6h6cJnzUnp4mdnZwuQfVEJi6Y4E8jfxYD8mxAS6eLv0k8qLK2V2sTopWBk+ihRORJaJ4Gmm42862ymvZygcpQGbLBHuSEPM7fee3ir3Ypq/DpnYG1inBkgwhHX2FWR8+mVcaO0Tt68WTVVdvGNyFJxzx5eVmsZgkxXahKpL/5e2vvFbHlqt++y2y+FJCwgewQ28V2/PGPHtcaF98SF9cSH99SQthTef64hWl3fJwVezCuNZb1dMdWL1zlI/He/etm91kjaPk/byk/llWer/R5ql18tedXAZb9SG7VvlHkhZevR0keX3xDTcmPWLjlVmwWTBJjCEucrMxL0rDCC6dELdEHKwZzB9tEyANpaXgSkoBONFHggR+FdU+iWXpxEf0q85tpoEFQxGPQCBQaSMpE8KHeDB5EijbwpEiMgjeR4ij4UCZOQTAp4v+/DsFfSyxzTo6MjS7UNqpG5+iUalxXbfYNzIyURRV3rcWcnBoYG1XFBUvqFYbMUBk/ZB1jjLPAJANY9DONooQiSigmP7pXiqKMGZzMYTIg8/UqnxV4L0Wqv1RAnlarYpo+wUvV1jDMMJ9oGJOmMtykayaTzPIIkspwMvdHGGOUBWppRNGIk9BUxNcxVA1rDDDDSG9uMTTcZ6c9haJlZjHFAPw8imIKWFKxZmStoTRcDYQiCNGhjT1wxztDTSgycN5gjK32ucT7v8BJ2MWUYD49J+wd59APIIIRfxf9v1fHxCV3fopFqk82iLuYAA==) format('woff2');unicode-range:U+2026;}
@font-face{font-family:'HarmonyOS Sans SC';font-style:normal;font-weight:700;font-display:swap;src:url(data:font/woff2;base64,d09GMgABAAAAAAL4ABAAAAAABrwAAAKhAAHmZgAAAAAAAAAAAAAAAAAAAAAAAAAAGyAcagZgADQRCAqBXIFKATYCJAMICwgABCAFhUwHIAwIFyQYCBuRBcgEnv/X+36f3Azgu5L5BN9I7L7YsaUrqJQrsJxcv9+q4FVDY3aGEl8mJpPF2+chJsm0kbo1lQQn7VK/ePmW2l0wFrz4ePYaAngTSzyycPHKjXhiIsocB12TfCirMRr985LLCvAHoOK/ZqCSk/PKCK1ILykjuqKkbDy6p4axC2P4aaTLagJ0b9BYxab8Na7hRoWMHmOrYF0RKMhuxstIBsPd0JhKmvjW0tXblonWg/Vgtd7J4Zw6wd95teOpKEbjpVID1kpDUQ00FHOFHhMz69aDd6zxZt6+XHXEcfBOUNE2d5691LZ6CTZTiCiUr/n71J7n0vzCp/cZTU/9EtJflNtzh3eX3Elu/+Pv35bYtlhWkG3LcEJeO8LvTdYv2/5l2cXEYeu3pZCrOq7ykXzJiGmouOsKmPnPU6lvZeE3s71eaYfed3/3ZaNzRe1RMPTAS9sjqE4MfKSa1Dc2slHtwabDRBmDbpSTlT5FIlaaC8d4zZEGCwTyAFtH0APJGZgEJWASThi44cOItDvhTL44i3mVviZW0iBYPAQDT76DYiH/wWSkTAc3wiUD3BkpdeBJuJwCL5bKjcnAsTlB/3tpckl+YUH1mg16Q3JBqd6wYH5hXlqJRXPXNqeXlGYXFuhxo6fVclwsF8f1QxZQSBHVlJBNJlmUoRnPWMYzjlHRvQlollJOMpWkk62YF6rmCsGcSqHuz4xmpJZaSRlpgopKzSOPPN6xfkwszZjT6VQ6JVTwGhCzlGTmfj6FFFDNGjag2UAywdJovQuYTyF5pNEOLVDN5hloKdnQ1dOMYzTT+o+EF7q4rmnXajUADVq4GKxBYGQoUs1g3PuOoXvec+GMYzzm00vitF/C7EcCkb8Dvl+nsJ616sCD76TK1Ho5z3oAAA==) format('woff2');unicode-range:U+2026;}

/* A self-contained Mac review walkthrough. All components share the two embedded typefaces. */
*{box-sizing:border-box}
:root{font-family:'Montserrat','HarmonyOS Sans SC';font-synthesis:none;color-scheme:dark;--up:#21c99b;--dn:#f45c74;--mut:#90959f;--edge:#272b30;--fg:#f0f2f5;--unit:clamp(16px,2.55vw,46px);--paper:#101316;--ease:cubic-bezier(.2,.76,.25,1)}
body{margin:0;color:var(--fg);background:#08090b;letter-spacing:-.012em;-webkit-font-smoothing:antialiased;min-height:100svh;overflow-x:hidden}
button,input,select,textarea{border:0;background:none;color:inherit;font:inherit;letter-spacing:inherit;padding:0;outline:none}
button{cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;white-space:nowrap;transition:background .18s,color .18s,box-shadow .18s,opacity .18s}
button:disabled{cursor:default;opacity:.4}
button:focus-visible,input:focus-visible,textarea:focus-visible,[role=slider]:focus-visible{outline:2px solid #7cacf7;outline-offset:2px}
button:not(:disabled):active{opacity:.68}
svg{vertical-align:middle;flex-shrink:0}
b,strong{font-weight:700}em,i{font-style:normal}
.sr{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%)}
.sky{position:fixed;inset:0;background:radial-gradient(ellipse at 54% 28%,#272d3375,transparent 72%);pointer-events:none;z-index:-1}
header.bar,main{width:min(100%,1920px);margin:auto;padding:0 var(--unit)}
header.bar,.identity,.tools,.workspace,.project,.platform,.switch,.bar nav,.bar nav button,.rightTools,.brandword,.issue-nav,.p-tabs,.ticker,.symbol,.graphbar,.periods,.chartSwitch,.two,.sideSwitch,.kinds,.available,.field,.subopt,.est,.d-head,.choices,.d-actions,.options,.posname,.stage-title,.hstack{display:flex;align-items:center}
header.bar{height:72px;justify-content:space-between;position:relative;z-index:9}
.identity{font-size:19px;font-weight:700;gap:10px;letter-spacing:-.04em}
#brand{display:grid;place-items:center}
.identity i{width:1px;height:17px;background:#44484e;margin:0 3px}
.identity small{color:#9ca0a7;font-weight:400;font-size:13px;letter-spacing:0}
.bar nav{position:absolute;left:50%;transform:translateX(-50%);gap:clamp(10px,1.36vw,28px)}
.bar nav button{font-size:14px;font-weight:500;color:#858891;gap:8px;position:relative}
.bar nav button:disabled{opacity:.72}
.bar nav button:hover:not(:disabled),.bar nav button.now{color:#fff}
.bar nav button i{width:6px;height:6px;border-radius:50%;background:transparent;display:none}
.bar nav button.now i{display:block;background:#fff;box-shadow:0 0 9px #fff8}
.bar nav span{width:25px;height:1px;background:#383c42}
.tools{gap:8px;font-size:13px}
.tools button{height:36px;border-radius:24px;padding:0 15px;background:#ffffff0b;border:1px solid #ffffff1f}
.tools button:last-child{width:36px;padding:0}
.tools button:hover,.quiet:hover,.lens-btn:hover{background:#ffffff1b}
#autoProgress{height:2px;background:#d9e6ff;position:fixed;top:0;left:0;right:0;z-index:100;transform-origin:left;transform:scaleX(0)}
.workspace{position:relative;justify-content:space-between;min-height:70px;padding-bottom:10px;gap:12px}
.project{gap:11px;font-weight:500;font-size:15px}
.brandword{letter-spacing:-.055em;font-weight:750;font-size:19px;gap:5px}
.project small,.platform{font-size:12px;font-weight:400;color:#9297a0;gap:6px}
.project small{border:1px solid #32353a;padding:3px 7px;border-radius:6px}
.platform{margin-left:2px}
.rightTools{gap:14px}
.switch{position:absolute;left:50%;transform:translateX(-50%);border:1px solid #ffffff15;background:#181a1e;border-radius:13px;padding:4px;gap:3px;font-size:13px}
.switch button{padding:0 15px;height:34px;border-radius:9px;color:#a7adb5;gap:6px;font-weight:500}
.switch button.on{background:linear-gradient(#3a3e43,#303337);color:white;box-shadow:inset 0 1px 1px #ffffff23,0 2px 5px #0004}
.switch button:hover{color:white}
.primary,.quiet,.lens-btn{height:40px;padding:0 19px;border-radius:11px;font-weight:500;font-size:14px;gap:10px}
.primary{background:#f4f6f8;color:#111416;box-shadow:inset 0 1px #fff,0 2px 8px #0003}
.primary:hover{background:#fff;box-shadow:0 0 23px #fff2}
.quiet,.lens-btn{color:#caced5;border:1px solid #ffffff24;background:#ffffff08}
.lens-btn{width:40px;padding:0}
.lens-btn.on{color:#1a1d1f;background:white}
.marketplace{position:relative;isolation:isolate;height:max(690px,calc(100svh - 166px));max-height:1010px;border-radius:17px;box-shadow:0 0 0 1px #ffffff1b,0 24px 64px -15px #0009;overflow:hidden;background:#050709;--cut:55%}
.terminal{width:100%;height:100%;position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr) clamp(242px,20%,360px) clamp(270px,22.4%,390px);grid-template-rows:74px minmax(0,1fr) clamp(148px,18vh,195px);gap:4px;background:#050709;font-size:13px;letter-spacing:-.015em;font-variant-numeric:tabular-nums}
.terminal button:hover{color:white}
.terminal.dev.clip{clip-path:inset(0 0 0 var(--cut))}
.block{background:var(--paper);min-width:0;min-height:0}
.ticker{grid-column:1/-1;gap:clamp(13px,1.6vw,32px);padding:0 clamp(14px,1.4vw,28px);white-space:nowrap;overflow:hidden}
.symbol{gap:9px}.symbol button{color:#868d96;margin-right:3px}.symbol .saved svg{fill:#ffc355;color:#ffc355}
.symbol strong{font-size:19px;letter-spacing:-.035em}
.symbol small,.posname small{padding:3px 5px;font-size:11px;color:#ced2d9;background:#292d32;border-radius:4px}
.last{display:flex;flex-direction:column;align-items:flex-start;gap:1px;color:var(--up)}
.last b{font-size:23px;line-height:1.14;letter-spacing:-.04em}.dev .last b{font-weight:500}
.last span{font-size:12px;font-weight:500}
.series{display:flex;justify-content:space-between;gap:15px;flex:1;overflow:hidden}
.series>div{display:grid;gap:6px}.series b,.series small{font-size:12px;font-weight:500;white-space:nowrap}
.series small{color:var(--mut);font-size:11px;font-weight:400}.series em{color:#f5c267}
.mobile-tabs{display:none}
.graph{display:flex;flex-direction:column}.graphbar{height:43px;border-bottom:1px solid #ffffff0c;color:var(--mut);gap:18px;padding:0 17px;flex:none}
.graphbar button{min-height:28px;font-weight:500;font-size:12px}.graphbar .on{color:white}
.graphbar .periods .on{background:#2a2e34}.periods{gap:3px}.periods button{padding:0 9px;border-radius:6px}
.chartSwitch{gap:11px;position:relative}
.chartSwitch:after{content:'';width:1px;height:15px;background:#363a40;margin-left:4px}
.graphbar>button:nth-last-child(2){margin-left:auto}
.chart{flex:1;min-height:0;min-width:0;position:relative;overflow:hidden}
.wide .graph{position:absolute;inset:0;z-index:2}
.trade,.assets{padding:clamp(13px,1.15vw,21px);font-size:13px}
.trade{display:flex;flex-direction:column;justify-content:space-between;gap:10px;overflow:auto;scrollbar-width:thin}
.trade>*{flex-shrink:0}
.two{gap:7px;height:33px}
.sideSwitch{flex:1;gap:14px;margin-right:auto;font-weight:500;font-size:15px}
.sideSwitch button,.kinds button{color:var(--mut)}
.sideSwitch .on,.kinds .on,.p-tabs .on{color:white}
.sideSwitch .on{font-weight:700}
.pill{border-radius:7px;padding:0 10px;gap:6px;background:#25292e;height:30px;font-size:12px;font-weight:500}
.pill.lev{min-width:58px}
.pill:hover,.exit:hover{background:#383e46}
.kinds,.p-tabs{gap:21px;height:35px;border-bottom:1px solid var(--edge);font-weight:500}
.kinds button,.p-tabs button{height:100%;position:relative}
.kinds button:last-child{margin-left:auto}
.kinds .on:after,.p-tabs .on:after{content:'';position:absolute;height:2px;border-radius:1px;bottom:-1px;inset-inline:0;background:#f4f4f6}
.available,.est,.assets>div{justify-content:space-between;color:#989fa8;font-size:12px}
.available b,.est b,.assets b{font-size:12px;color:#e1e4e9;font-weight:500}
.fields{display:grid;gap:10px}
.dev .fields{gap:18px}
.field{gap:7px;padding:0 11px;height:clamp(37px,4.6vh,47px);border-radius:8px;background:#202429;border:1px solid transparent;min-width:0}
.field:focus-within{border-color:#a6b1bc}
.field span,.market{font-size:12px;color:#a0a6af;white-space:nowrap}
.field input{min-width:0;outline:0;flex:1;text-align:right;font-size:14px;font-weight:500;width:50%}
.field input::placeholder{color:#707780}
.field b{font-weight:500;min-width:40px;text-align:right;font-size:12px}
.extras{display:flex;gap:8px}.extras .field{padding:0 6px}.extras .field b{display:none}
.size-slider{position:relative;padding-top:2px}
input[type=range]{display:block;width:100%;height:14px;cursor:pointer;accent-color:#f3f4f6;margin:0}
.size-slider input{appearance:none;background:linear-gradient(to right,#e6e9ec var(--f,0%),#363b43 var(--f,0%)) left center / 100% 3px no-repeat}
.size-slider input::-webkit-slider-thumb{appearance:none;border:3px solid white;width:13px;height:13px;border-radius:50%;background:#202428;box-shadow:0 2px 5px #0004}
.size-slider div{display:flex;justify-content:space-between}
.size-slider button{font-size:10.5px;color:var(--mut);padding:5px 0 0}
.subopt{justify-content:space-between;font-size:12px}
.subopt i,.scope i{display:grid;place-items:center;width:15px;height:15px;border:1.5px solid #676e77;border-radius:4px}
.checked i{background:#f1f3f6;color:#111519;border-color:transparent}
.valid{color:#b5bbc5;border-bottom:1px dashed #727880}
.buy-sell{display:flex;gap:10px}
.buy-sell button{flex:1;height:clamp(39px,4.7vh,47px);font-size:14px;font-weight:700;color:#091b18;border-radius:8px}
.buy-sell button:hover{color:#080b0f;filter:brightness(1.08)}
.dev .buy-sell button{border-radius:24px}
.buy{background:var(--up)}.sell{background:var(--dn);color:#270911!important}
.positions{grid-column:1/3;overflow:hidden;display:flex;flex-direction:column}
.p-tabs{height:44px;flex:none;padding:0 18px;color:var(--mut);gap:25px;overflow:auto}
.p-tabs .restore{margin-left:auto;font-size:11px;color:#9096a0;gap:5px}
.table-scroll{overflow:auto;flex:1;scrollbar-width:thin}
table{width:100%;text-align:left;border-collapse:collapse;white-space:nowrap;font-size:12px;font-weight:500}
th,td{padding:0 7px;height:39px}
th{color:var(--mut);font-weight:400;font-size:11px;height:33px}
td{border-top:1px solid #ffffff09}
td:first-child,th:first-child{padding-left:18px}
td:last-child,th:last-child{padding-right:18px;text-align:right}
.posname{gap:6px;font-weight:600}
.posname i{border-radius:4px;font-weight:500;font-size:11px;padding:3px 5px;background:#21c99b19}.posname i.negative{background:#f45c7419}
.posname small{font-size:10px;color:#a8adb7;background:#22262b}
.exit{padding:5px 11px;background:#25292e;border-radius:5px;font-size:11px}
td b{font-weight:500}
.positive{color:var(--up)!important}.negative{color:var(--dn)!important}
.none{color:var(--mut);text-align:center;margin:28px auto}
.assets strong{font-size:14px}.assets button{color:var(--mut);margin-left:8px;vertical-align:middle}
.assets>div{display:flex;align-items:center;margin-top:clamp(9px,1.3vh,18px)}
dialog.pop{background:#1b1f23;padding:24px;box-shadow:0 25px 95px #000b;width:min(380px,90vw);color:white;border-radius:21px;border:1px solid #ffffff25}
.pop::backdrop{background:#0102059c;backdrop-filter:blur(6px)}
.d-head{justify-content:space-between;font-size:19px;font-weight:700;margin-bottom:18px}
.pop p{color:#ced3db;line-height:1.7;font-size:14px}.pop small{color:#a8aeb7;line-height:1.7}
.d-actions{justify-content:flex-end;margin-top:26px;gap:10px}
.large-num{font-weight:600;font-size:34px;display:block;text-align:center;margin:20px auto}
.choices,.options{justify-content:space-between;gap:5px;margin:16px 0}
.choices button,.options button{font-size:13px;padding:9px 0;background:#ffffff0b;border-radius:8px;flex:1}
.options button.on,.choices button:hover{box-shadow:inset 0 0 0 1px #fffd}
.fill{width:100%}
.split-line{position:absolute;inset:0 auto 0 var(--cut);transform:translateX(-50%);width:30px;cursor:ew-resize;touch-action:none;display:grid;place-items:center;z-index:6}
.split-line:before{content:'';width:1.5px;background:white;position:absolute;top:0;bottom:0;box-shadow:0 0 12px #000}
.split-line b{box-shadow:0 2px 10px #0005;background:#f6f8fa;border-radius:50%;display:grid;place-items:center;width:36px;height:36px;color:#111;position:absolute}
.loupe{position:absolute;pointer-events:none;z-index:7;overflow:hidden;width:206px;height:206px;border-radius:50%;border:2px solid #eeeeefcb;box-shadow:0 6px 32px #0009,0 0 0 5px #fff2;transform:translate(-50%,-50%)}
.enlarged{position:absolute;top:50%;left:50%;transform-origin:left top;background:#0b0d11}
.probe{position:fixed;width:1366px;height:740px;visibility:hidden;pointer-events:none;left:0;top:0;z-index:-3}
[data-stage="1"] .sky{background:radial-gradient(ellipse 60% 65% at 48% 40%,#333843,#15181d 70%,#08090b)}
.setup-wrap,.report-wrap{display:grid;min-height:calc(100svh - 84px);place-items:center;padding:18px 0 38px}
.mac,.reader{width:min(100%,1000px);border:1px solid #ffffff24;box-shadow:0 36px 75px -18px #000a,0 4px 12px #0002;border-radius:24px;overflow:hidden}
.mac{display:grid;grid-template-columns:212px auto;min-height:clamp(530px,74vh,710px);background:#1e1e20;font-size:14px}
.mac aside{display:flex;flex-direction:column;background:linear-gradient(128deg,#303034,#242426 60%);border-right:1px solid #ffffff17;padding:16px;gap:4px}
.lights,.mac aside strong,.folder,.setup-head,.source,.scope-list,.mac h4,.mac-actions,.platforms,.local{display:flex;align-items:center}
.lights{gap:8px}.lights i{height:12px;width:12px;background:linear-gradient(#ff7068,#ff574e);border-radius:50%;box-shadow:inset 0 1px 1px #fff7}
.lights i:nth-child(2){background:#ffbf2a}.lights i:nth-child(3){background:#28c93e}
.mac aside strong{gap:11px;font-size:19px;margin:25px 10px 16px}
.folder,.mac aside button{border-radius:23px;padding:0 14px;gap:11px;justify-content:flex-start;height:40px;font-weight:500}
.folder{margin:0 0 23px;height:36px;background:linear-gradient(#ffffff23,#ffffff1b);box-shadow:0 2px 6px #0002,inset 0 1px #ffffff2b}
.mac aside small{font-size:12px;margin:6px 12px;color:#a2a3a5}
.mac aside button.chosen,.mac aside button:hover{background:#ffffff20;box-shadow:inset 0 0 0 1px #ffffff13}
.mac .joint{border-top:1px solid #ffffff20;padding-top:14px;margin:16px 4px}
.mac .joint button{width:100%;justify-content:space-between;background:none;box-shadow:none;padding:0 6px}
.joint i{display:flex;align-items:center;border-radius:24px;background:#545558;width:36px;height:21px;padding:2px}
.joint i:before{content:'';width:17px;height:17px;background:white;border-radius:50%}
.joint .chosen i{justify-content:flex-end;background:#eee}.joint .chosen i:before{background:#222}
.spacer{flex:1}
.mac article{padding:26px 30px 19px;display:flex;flex-direction:column;min-width:0}
.setup-head,h4,.platforms,.mac-actions,.r-head,.summary,.r-nav,.value,.r-foot{justify-content:space-between}
h2,h3,h4,p{margin:0}
.setup-head{border-bottom:1px solid #ffffff1a;padding-bottom:20px}
.setup-head h2{font-size:22px;letter-spacing:-.045em}
.local{font-size:12px;gap:8px;padding:8px 13px;border-radius:19px;background:#ffffff10;border:1px solid #ffffff13;color:#ddd}
.local i,.signal{height:7px;width:7px;border-radius:50%;background:var(--up)}
.mac h4{font-size:15px;justify-content:flex-start;gap:12px;margin:24px 0 16px}
.mac h4 small,.platforms small{color:#aaaeb4;font-weight:400;font-size:12px}
.mac h4 button{margin-left:auto;color:#d0d2d5;font-weight:400;font-size:12px}
.platforms{background:#ffffff09;border:1px solid #ffffff17;border-radius:13px;padding:17px 18px;gap:19px}
.platforms span{display:flex;align-items:center;gap:10px;font-weight:600}
.platforms svg:last-child{margin-left:auto}
.scope-list{justify-content:space-between;gap:12px;flex-wrap:wrap}
.scope{gap:7px;font-size:13px;line-height:25px}
.divide{border-top:1px solid #ffffff1a;margin-top:23px}
.source{margin-bottom:10px;gap:13px}
.source>span{width:95px;font-size:13px;flex-shrink:0}
.source button{border-radius:11px;flex:1;height:43px;justify-content:flex-start;min-width:0;background:#2b2b2e;border:1px solid #ffffff0f;padding:0 13px;font-size:13px;gap:8px}
.source button:hover{border-color:#ffffff42}
.source b{color:#afb0b6;font-size:12px;font-weight:400;margin-left:9px;overflow:hidden;text-overflow:ellipsis}
.source button svg:last-child{margin-left:auto;color:#96999e}
.mac-actions{margin:22px -7px 0;padding:6px 6px 6px 19px;border-radius:40px;background:linear-gradient(#ffffff21,#ffffff14);box-shadow:inset 0 1px 1px #ffffff35,0 2px 8px #0004}
.mac-actions span{font-size:12px;color:#c7c9ce}.mac-actions .primary{border-radius:40px}
.stage-title{gap:9px;font-size:17px;font-weight:700}.stage-title small{font-size:12px;color:#aaa;min-width:32px}
.signal{width:8px;height:8px;background:var(--dn);box-shadow:0 0 13px #f45c7466}
.signal.ok{background:var(--up);box-shadow:0 0 13px #21c99b55}
.issue-nav{gap:5px;overflow:auto;scrollbar-width:none}
.issue-nav button{color:#aaaeb5;font-size:13px;padding:9px 14px;border-radius:10px}
.issue-nav button:hover{color:#fff}.issue-nav button.on{background:#ffffff16;color:white;box-shadow:inset 0 0 0 1px #ffffff1f}
.review{--tint:#ff5c72}
.beam{position:absolute;inset:0 0 auto;height:var(--p,0%);background:linear-gradient(transparent 0%,#b9dcff06 75%,#c1dfff41);border-bottom:1px solid #cbf4ff;box-shadow:0 3px 25px -4px #a0deff6e;transition:height .42s linear;pointer-events:none}
.fixed{--tint:var(--up)}
.bbox,.tip{position:absolute;z-index:3;animation:appear .32s var(--ease)}
@keyframes appear{from{opacity:.2;transform:translateY(6px)}to{opacity:1;transform:none}}
.bbox{border:2px solid var(--tint);border-radius:10px;box-shadow:0 0 0 2500px #00000040,0 0 22px #0004;pointer-events:none}
.tip{width:240px;padding:16px;background:linear-gradient(145deg,#292d33fa,#1a1e24fa);border:1px solid #ffffff30;box-shadow:0 14px 35px #0006;border-radius:16px}
.tip small{font-size:11px;letter-spacing:.01em;color:var(--tint);font-weight:600}
.tip strong{display:block;font-size:16px;margin-top:6px}
.tip p{display:flex;align-items:center;font-size:11px;gap:5px;color:#aeb5bc;margin:13px 0 17px}
.tip p b,.tip p em{font-weight:600;color:#fff}
.tip p em{color:var(--tint)}.tip p span{flex:1}
.tip>div{display:flex;justify-content:space-between;border-top:1px solid #ffffff1c;padding-top:11px}
.tip button{font-size:12px;font-weight:500}.next-mark{color:#b5bdc5}
.reader{background:#f4f6fa;color:#151c30;width:min(100%,1130px);font-size:14px;--blue:#235ffc;--rline:#e2e7ee;--dim:#62718a}
.r-head,.rtabs,.summary,.stats,.r-nav,.r-foot,.value,.evidence strong,.fix strong,.value b{display:flex;align-items:center}
.r-head{background:white;padding:0 26px;gap:30px;border-bottom:1px solid var(--rline)}
.r-head>strong{font-size:19px;letter-spacing:-.035em}
.rtabs{gap:26px;margin-right:auto}
.rtabs button{height:62px;color:var(--dim);border-bottom:2px solid transparent;font-weight:500}
.rtabs .sel{color:var(--blue);border-bottom-color:var(--blue)}
.export,.r-nav button,.r-foot .blue{border-radius:9px;border:1px solid #dbe3ef;padding:8px 14px;background:white;font-size:13px}
.r-nav button:hover,.export:hover,.r-foot .blue:hover{border-color:#92affd}
.summary{padding:24px 28px}
.summary h2{font-size:23px;display:flex;align-items:center;margin-bottom:8px;gap:11px;letter-spacing:-.035em}
.summary small,.reader p,.reader h4 small{font-size:13px;font-weight:400;color:var(--dim)}
.badge{color:#cd3449;background:#ffe5e8;border-radius:6px;font-size:12px;padding:4px 7px;font-weight:500;letter-spacing:0}
.badge.passed{color:#008760;background:#def6ef}
.stats{text-align:right;gap:35px;font-size:12px;color:var(--dim)}
.stats b{display:block;font-size:23px;color:#151c30;margin-bottom:2px}
.stats div:nth-child(2) b{color:#d6374a}.stats div:nth-child(3) b{color:#078f63}
.r-body{display:grid;grid-template-columns:27% minmax(0,1fr);padding:0 22px;gap:17px}
.r-body>*{background:white;border-radius:16px;padding:21px;border:1px solid var(--rline);min-width:0}
.r-body aside{padding:18px 12px 12px}
.reader h4{font-size:16px;margin:1px 10px 12px}
.reader h4 small{margin-left:8px}
.issue-list{display:flex;flex-direction:column;gap:3px}
.issue-list button{flex-direction:column;align-items:flex-start;text-align:left;padding:11px 13px;gap:6px;border-radius:11px}
.issue-list span,.r-nav span{font-size:11px;color:var(--dim);font-weight:500}
.issue-list strong{font-weight:500}
.issue-list .sel,.issue-list button:hover{background:#eef3ff;color:var(--blue)}
.issue-list .sel{box-shadow:inset 0 0 0 1px #cbdcff}
.r-nav{gap:7px;min-height:26px;color:var(--dim)}
.r-nav span{font-size:13px}
.r-nav b{font-size:12px;margin-left:auto;margin-right:8px;font-weight:500}
.r-nav button{padding:5px;border-radius:7px}
.reader h3{font-size:21px;margin:5px 0 6px;letter-spacing:-.03em}
.reader p{line-height:1.7}
.evidence{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:16px 0}
.evidence section{border-radius:13px;border:1px solid var(--rline);min-width:0;overflow:hidden}
.evidence strong,.value{font-size:13px;gap:7px;font-weight:500;padding:11px 14px}
.value{font-size:12px;color:var(--dim)}.value b{font-weight:600;color:#141a24;gap:7px}
.value i{height:11px;width:11px;border-radius:3px}
.proof{display:grid;place-items:center;height:clamp(136px,17vh,182px);color:#eff4fb;background:var(--paper);padding:0 10px}
.proof>div{border-radius:10px;border:1.5px solid #18bc8c;padding:9px 11px;max-width:100%}
.proof.fail>div{border-color:#ff5267}
.proof .quote{display:grid;color:var(--up);gap:3px}.quote b{font-size:24px}
.pnl{font-size:15px;font-weight:500}
.leverage{display:flex;align-items:center;gap:23px;font-weight:500}.leverage b{font-weight:500;background:#24282d;border-radius:6px;padding:6px 10px}
.limit-tabs{font-size:12px;color:#a0a4aa;margin-top:12px}.limit-tabs strong{display:inline;color:white;padding:0 0 4px;border-bottom:2px solid white}
.exbtn{display:flex;gap:9px}.exbtn b{padding:11px 20px;color:#111;background:var(--up);font-size:12px;border-radius:var(--r)}.exbtn b+b{background:var(--dn)}
.exfield{display:grid}.exfield div{display:flex;align-items:center;justify-content:space-between;font-size:12px;gap:22px;padding:10px 12px;border-radius:7px;background:#22272c;color:#aeb2bf}
.exfield b{color:#eee;font-weight:500}
.fix{border-radius:11px;background:#eff4ff;padding:14px 17px;font-size:13px;line-height:1.5;color:#354563}
.fix strong{color:#2256cf;padding:0;margin-bottom:6px}
.r-foot{font-size:13px;padding:18px 25px;gap:13px;color:var(--dim)}
.r-foot button:first-child{margin-right:auto}.r-foot span{font-size:12px}
.r-foot .blue{font-weight:500;padding:11px 16px;color:var(--blue)}
.r-foot .solid{background:var(--blue);color:white;border-color:var(--blue)}
.r-foot .solid:hover{background:#114fdc}
.history{background:white;margin:0 24px;padding:19px;border-radius:16px;overflow:auto}
.history table{margin-top:24px}.history th{color:var(--dim);font-size:13px}.history td{border-top:1px solid var(--rline);height:48px;font-size:13px}
@media(min-width:811px) and (max-height:840px){
 header.bar{height:59px}.workspace{min-height:58px;padding-bottom:8px}
 .marketplace{height:max(612px,calc(100svh - 135px))}
 .terminal{grid-template-rows:62px minmax(0,1fr) 144px}
 .trade{gap:6px;padding:12px 14px}.assets{padding:13px 14px}
 .trade .two{height:30px}.kinds{height:29px}
 .field{height:36px}.footnote{display:none}.trade .buy-sell button{height:38px}
 .p-tabs{height:39px}th{height:29px}td{height:36px}
 .report-wrap,.setup-wrap{min-height:calc(100svh - 64px);padding:8px 0 12px}
 .r-head{height:54px}.rtabs button{height:54px}.summary{padding:16px 24px}.r-foot{padding:11px 24px}
 .r-body article{padding:15px 19px}.evidence{margin:12px 0}.issue-list button{padding:10px 12px}
}
@media(min-width:811px) and (max-width:1220px){
 :root{--unit:18px}.terminal{grid-template-columns:minmax(0,1fr) 23% 26%}
 .graphbar{gap:10px;padding:0 10px}.periods button{padding:0 5px}
 .series>div:last-child{display:none}.brandword{font-size:17px}.switch button{padding:0 11px}
 .p-tabs{gap:17px}th,td{padding:0 4px;font-size:11px}
 .trade,.assets{padding-left:12px;padding-right:12px}.pill{padding:0 6px}.sideSwitch{gap:8px;font-size:14px}
 .ticker{gap:16px}.mac{grid-template-columns:190px minmax(0,1fr)}
}
@media(min-width:811px) and (max-width:1060px){
 .series>div:nth-last-child(-n+2),.project small,.identity small,.identity i,.graphbar button span,.footnote{display:none}
 .bar nav{gap:11px}.bar nav span{width:14px}.terminal{grid-template-columns:minmax(0,1fr) 221px 245px}
 .periods button{padding:0 3px;font-size:11px}.chartSwitch{gap:6px}.chartSwitch:after{display:none}
 .r-body{grid-template-columns:220px minmax(0,1fr);gap:10px;padding:0 10px}.r-body article{padding:14px}
 .exbtn b{padding:11px 10px}.pill{font-size:11px}.exfield div{gap:8px}
 .issue-nav button{padding:9px 8px}
}
@media(max-width:810px){
 :root{--unit:13px}
 header.bar{height:94px;align-items:flex-start;padding-top:14px}
 .bar nav{top:61px;width:calc(100% - 38px);gap:7px;justify-content:space-between}
 .bar nav button{font-size:12px;gap:4px}.bar nav span{width:clamp(7px,4.4vw,28px)}.bar nav button i{width:4px;height:4px}
 .identity{font-size:17px;gap:7px;height:32px}.identity small{font-size:12px}.identity i{height:12px}
 .tools{font-size:12px;gap:6px}.tools button{height:32px;padding:0 11px}.tools button:last-child{width:32px}
 .workspace{flex-wrap:wrap;gap:11px;padding:7px 0 12px}.project{font-size:13px;gap:6px}
 .project small{font-size:10px;padding:2px 4px}.brandword{font-size:15px;gap:3px}.brandword svg{width:18px}
 .switch{order:3;position:static;transform:none;justify-content:space-between;width:100%;padding:3px;border-radius:11px}
 .switch button{height:31px;padding:0 6px;flex:1;font-size:12px;gap:4px}
 .rightTools{gap:8px}.primary,.quiet,.lens-btn{height:35px;border-radius:10px;font-size:12px;padding:0 11px;gap:5px}
 .lens-btn{width:33px;height:33px;padding:0}.lens-btn svg{width:16px}
 .marketplace{height:max(560px,calc(100svh - 212px));border-radius:14px;max-height:800px}
 .terminal{grid-template-columns:100%;grid-template-rows:auto 38px minmax(0,1fr);gap:0}
 .ticker{padding:13px;gap:10px 14px;flex-wrap:wrap}
 .symbol{gap:5px}.symbol svg{width:22px}.symbol button svg{width:15px}.symbol strong{font-size:16px}
 .last{margin-left:auto}.last b{font-size:18px}.last span{font-size:10px}
 .series{flex-basis:100%;gap:8px;overflow:auto;scrollbar-width:none}.series small{font-size:10px}.series b{font-size:10px}
 .mobile-tabs{display:flex;justify-content:space-around;align-items:stretch;background:#101316;color:var(--mut);border-block:1px solid var(--edge)}
 .mobile-tabs button{font-size:13px;padding:0 8px}.mobile-tabs button.on{border-bottom:2px solid white;color:white;font-weight:700}
 .terminal .graph,.terminal .trade,.terminal .book,.terminal .positions,.terminal .assets{display:none}
 .terminal[data-screen="0"] .graph,.terminal[data-screen="1"] .book,.terminal[data-screen="2"] .trade,.terminal[data-screen="3"] .positions{display:flex;grid-column:1/2}
 .graphbar{padding:0 10px;gap:10px;height:38px}.graphbar .periods{flex:1;justify-content:space-between;gap:0}.periods button{font-size:11px;padding:0 4px}.graphbar>button span,.chartSwitch:after{display:none}
 .chartSwitch{gap:7px}.chartSwitch svg{width:16px}.wide .graph{inset:0}.trade{gap:8px;padding:14px 17px}
 .p-tabs{gap:14px;padding:0 12px;overflow:auto;scrollbar-width:none;font-size:12px}.p-tabs .restore{font-size:0;gap:0}
 .positions table,.positions tbody{display:block}.positions thead{display:none}
 .positions tr{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:14px;border-bottom:1px solid var(--edge)}
 .positions td{font-size:12px;padding:0;height:auto;border:0;white-space:normal}.positions td:first-child{grid-column:1/3}.positions td:last-child{text-align:left}
 .positions td:before{content:attr(data-label);display:block;color:var(--mut);font-size:10px;margin-bottom:4px}
 .positions td:first-child:before{display:none}
 .issue-nav{order:3;width:100%;gap:0;justify-content:flex-start}.issue-nav button{font-size:12px;flex:1;padding:8px 7px}
 .stage-title{font-size:14px}.tip{width:222px}.review{height:max(575px,calc(100svh - 214px))}
 .mac{display:block;border-radius:18px;min-height:0}.mac aside{display:none}.mac article{padding:18px 16px 14px}
 .mac .setup-head h2{font-size:18px}.setup-head{padding-bottom:14px}.local{font-size:11px}
 .mac h4{font-size:14px;margin:19px 0 12px}.scope{font-size:12px}.scope-list{display:grid;grid-template-columns:repeat(2,1fr);gap:9px}.scope{justify-content:flex-start}
 .platforms{padding:13px 12px}.platforms small{font-size:11px}
 .source>span{display:none}.source button{font-size:12px}.source b{font-size:11px;margin-left:0}
 .mac-actions{margin:14px 0 0;align-items:center;padding:6px 6px 6px 13px;gap:6px}.mac-actions span{font-size:10px}
 .setup-wrap,.report-wrap{padding:10px 0 24px;min-height:0}
 .reader{border-radius:16px}.r-head{padding:0 12px;gap:13px}.r-head>strong{font-size:15px}
 .rtabs{gap:11px}.rtabs button{font-size:11px;height:46px}.export{font-size:0;gap:0;padding:7px}
 .summary{padding:15px 13px}.summary h2{font-size:15px;gap:4px;margin-bottom:5px}.badge{font-size:10px;padding:3px 5px}.summary small{font-size:10px}
 .stats{gap:8px;font-size:10px}.stats b{font-size:14px}.stats>div:first-child{display:none}
 .r-body{display:flex;flex-direction:column;gap:9px;padding:0 8px}
 .r-body aside{padding:0;border:0;background:none}.r-body h4{display:none}
 .issue-list{flex-direction:row;overflow:auto;gap:6px;scrollbar-width:none}.issue-list button{padding:9px;gap:3px;background:white;font-size:12px}
 .issue-list .sel{background:#e5edff}
 .issue-list span{font-size:10px}.r-body article{padding:13px}.reader h3{font-size:17px}.reader p{font-size:11px}
 .evidence{gap:6px;margin:12px 0}.evidence strong,.value{font-size:11px;padding:8px;gap:4px}
 .proof{height:108px;overflow:hidden;padding:0}.proof>div{padding:5px}
 .proof .quote b{font-size:15px}.pnl{font-size:10px}.exbtn{gap:4px}.exbtn b{font-size:9px;padding:8px 5px;white-space:nowrap}
 .exfield div{font-size:9px;padding:5px;gap:7px}.exfield b{font-size:9px}.value{font-size:9px}.value b{gap:3px}
 .leverage{gap:8px;font-size:11px}.leverage b{padding:4px 6px}.limit-tabs{font-size:10px}
 .fix{padding:10px;font-size:11px}.fix strong{margin-bottom:4px}
 .r-foot{padding:11px;gap:8px;font-size:11px}.r-foot span{display:none}.r-foot .blue{font-size:11px;padding:9px 10px}.history{margin:0 8px;padding:12px}
}
@media(max-width:370px){
 .project small,.lens-btn,.identity small,.identity i,.symbol button,.r-head strong{display:none}.graphbar{gap:6px}.stats>div:nth-child(3){display:none}
 .bar nav span{width:6px}.r-foot button:first-child{font-size:0;gap:0}
}
@media(prefers-reduced-motion:reduce){*,*:before,*:after{animation:none!important;transition:none!important}}
.compare-caption{position:absolute;left:50%;top:9px;transform:translateX(-50%);z-index:7;display:flex;gap:14px;border-radius:12px;padding:10px 16px;background:#30343bec;border:1px solid #ffffff27;box-shadow:0 3px 14px #0004;font-size:12px;pointer-events:none;white-space:nowrap;animation:caption 2.3s both}
.compare-caption b{font-weight:500}.compare-caption b+b{border-left:1px solid #ffffff44;padding-left:14px}
@keyframes caption{0%{opacity:0}14%,66%{opacity:1}100%{opacity:0}}
.show-change{outline:1px solid white;animation:flash 1.4s both}
@keyframes flash{0%,45%{outline-color:#fff;box-shadow:0 0 0 5px #fff2}100%{outline-color:transparent;box-shadow:none}}
.demo-pointer{position:fixed;z-index:30;left:-3px;top:-3px;pointer-events:none;filter:drop-shadow(0 1px 3px #0006);transition:transform .5s cubic-bezier(.21,.8,.24,1),opacity .18s;transform:translate(53vw,29vh);opacity:0}
.demo-pointer svg{transform-origin:3px 3px}
.demo-pointer i{position:absolute;left:-14px;top:-14px;width:34px;height:34px;border-radius:50%;box-shadow:0 0 0 1px #0004;border:2px solid #fff7;animation:clickring .4s ease-out both}
@keyframes clickring{from{transform:scale(.25)}to{opacity:0;transform:scale(1.3)}}
@media(prefers-reduced-motion:reduce){.compare-caption{display:none}}
@media(min-width:811px) and (max-width:945px){
 .series>div:nth-last-child(3),.positions th:nth-child(5),.positions td:nth-child(5):not(:last-child),.positions th:nth-child(6):not(:last-child),.positions td:nth-child(6):not(:last-child){display:none}
 .positions tr:has(>:nth-child(8))>:nth-child(5){display:none}
 .positions tr:not(:has(>:nth-child(8)))>:nth-child(5){display:table-cell}
}
@media(min-width:811px) and (max-height:748px){
 .marketplace{height:max(575px,calc(100svh - 130px))}
 .terminal{grid-template-rows:58px minmax(0,1fr) 136px}
 .p-tabs{height:36px}td{height:34px}
 .trade{gap:5px;padding-block:10px}.kinds{height:27px}
}
@media(max-width:810px){.tip{max-width:calc(100% - 20px)}.demo-pointer{display:none}}
.ob-board {
  --ob-up:#21c99b;--ob-down:#f45c74;--ob-dim:#8a919b;--ob-br:#272b30;
  --ob-pad:13px; --ob-mid:36px; --ob-rail:33px; --ob-controls:36px;
  position:relative; display:flex;flex-direction:column;width:100%;height:100%;min-width:0;min-height:0;
  color:#f0f2f5;letter-spacing:0;line-height:1;font-size:12px;font-weight:500;
  font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;isolation:isolate;
}
.ob-board.ob-narrow {--ob-pad:10px;font-size:11px;}
.ob-board.ob-short {--ob-rail:29px; --ob-mid:32px; --ob-controls:32px}
.ob-board button {font:inherit;letter-spacing:inherit;border:0;background:none;color:inherit;cursor:pointer;margin:0;padding:0;border-radius:0;line-height:1;touch-action:manipulation;outline-offset:-2px}
.ob-board button:focus-visible {outline:1px solid #b9bec6}
.ob-board svg {flex:none;display:block}
.ob-tabs {flex:0 0 42px;height:42px;border-bottom:1px solid var(--ob-br);display:flex;gap:19px;padding:0 var(--ob-pad);align-items:stretch}
.ob-tabs .ob-tab {font-weight:700;font-size:14px;position:relative;color:var(--ob-dim)}
.ob-tab[aria-selected=true],.ob-tab:hover {color:#f0f2f5}
.ob-tab[aria-selected=true]::after {position:absolute;content:"";bottom:-1px;left:0;right:0;height:2px;background:currentColor;}
.ob-filters {display:flex;align-items:center;gap:4px;padding:1px var(--ob-pad) 0;flex:0 0 var(--ob-controls)}
.ob-filters .ob-filter {display:grid;place-items:center;height:23px;width:23px;border-radius:4px;opacity:.55}
.ob-filters .ob-filter:first-child {margin-left:-3px}
.ob-filters .ob-filter[aria-pressed=true],.ob-filters .ob-filter:hover {opacity:1;background:#272c32}
.ob-selector {position:relative;z-index:3;margin-left:auto}
.ob-selector .ob-tick {display:flex;gap:9px;font-weight:500;font-size:11px;align-items:center;background:#1c2025;padding:0 7px 0 8px;min-width:57px;justify-content:space-between;border-radius:4px;height:21px}
.ob-tick svg {color:var(--ob-dim)}
.ob-tick[aria-expanded=true] svg {transform:rotate(180deg)}
.ob-options {position:absolute;top:calc(100% + 4px);right:0;min-width:84px;padding:4px;border:1px solid #343b42;border-radius:6px;background:#1a1f25;box-shadow:0 6px 18px #0006}
.ob-options .ob-option {display:flex;justify-content:space-between;align-items:center;padding:0 8px;font-size:12px;width:100%;height:27px;border-radius:4px}
.ob-option[aria-checked=true],.ob-option:hover {background:#2d343c}
.ob-section {display:flex;min-height:0;flex:1;flex-direction:column}
.ob-section[hidden],.ob-filters[hidden],.ob-board [hidden] {display:none}
.ob-board .ob-columns {display:grid;align-items:center;grid-template-columns:1.16fr 1fr 1fr;column-gap:2px;text-align:right;padding:0 var(--ob-pad);width:100%}
.ob-board .ob-columns span:first-child {text-align:left}
.ob-header {flex:0 0 25px;color:var(--ob-dim);font-size:11px;font-weight:500;letter-spacing:-.18px;padding-bottom:2px!important}
.ob-header.ob-history-head {flex-basis:32px;padding-bottom:0!important}
.ob-narrow .ob-header {font-size:10.5px;letter-spacing:-.25px}
.ob-stack {display:flex;flex:1 1 0;flex-direction:column;min-height:0}
.ob-stack .ob-entry {position:relative;flex:1 1 0;min-height:0;cursor:pointer;letter-spacing:-.12px}
.ob-entry::before {content:'';position:absolute;inset:0 0 0 auto;width:100%;transform-origin:right center;transform:scaleX(var(--ob-depth,0));background:var(--ob-ink);opacity:.145;pointer-events:none;transition:transform .47s cubic-bezier(.23,.65,.29,1)}
.ob-entry:hover,.ob-center:hover {background-color:#ffffff0a}
.ob-entry:hover:before {opacity:.23}
.ob-entry span {position:relative;z-index:1}
.ob-sell {--ob-ink:var(--ob-down)}.ob-buy {--ob-ink:var(--ob-up)}
.ob-entry span:first-child {color:var(--ob-ink)}
.ob-board .ob-center {display:flex;align-items:center;gap:9px;flex:0 0 var(--ob-mid);padding:0 var(--ob-pad);font-size:inherit}
.ob-board .ob-quote {display:flex;align-items:center;gap:3px;color:var(--ob-up);font-size:19px;font-weight:600;letter-spacing:-.4px}
.ob-narrow .ob-quote {font-size:17px}
.ob-mark {font-size:11px;color:#a9b0b9;display:inline-block;border-bottom:1px dashed #818993;line-height:1.25}
.ob-ratio {display:flex;align-items:center;gap:7px;padding:0 var(--ob-pad);flex:0 0 var(--ob-rail);font-size:11px;font-weight:500}
.ob-ratio span:first-child {color:var(--ob-up)}
.ob-ratio span:last-child {color:var(--ob-down)}
.ob-meter {height:5px;position:relative;flex:1;overflow:hidden;border-radius:1px;background:var(--ob-down)}
.ob-meter::before {content:'';position:absolute;top:0;bottom:0;left:-2px;background:var(--ob-up);width:var(--ob-share);transform:skew(-26deg);box-shadow:2px 0 0 #101316;transition:width .45s}
.ob-trades {padding-bottom:6px}
.ob-trades .ob-entry span:last-child {color:#a5adb7}
.ob-static *,.ob-static *::before {transition:none!important;animation:none!important}
@media (prefers-reduced-motion:reduce){.ob-board *,.ob-board *::before {transition:none!important;animation:none!important}}
*,:after,:before{transition:none!important;animation:none!important;caret-color:transparent!important}
html,body{width:1440px;height:810px;overflow:hidden;min-height:0;position:relative;background:#090a0b;cursor:none}
.bar,.sky,main,#autoProgress{display:none!important}
#film{position:absolute;inset:0;overflow:hidden;background:radial-gradient(ellipse 68% 91% at 58% 16%,#272b32 0%,#15181e 39%,#0a0b0d 80%);letter-spacing:-.02em;isolation:isolate}
#film:before{position:absolute;inset:0;content:"";background:linear-gradient(101deg,#0002,#0000 35%,#efefef04 61%,#0000 78%)}
#film .placed{position:absolute;top:0;left:0;transform-origin:0 0}
#film .mounted{position:absolute;inset:0;transform-origin:50% 50%}
#film .terminal{grid-template-rows:75px 505px 160px;gap:4px;font-size:13px}
#film .p-tabs{height:43px}
#film td{height:38px}#film th{height:32px}
#film .kinds{height:35px}#film .field{height:43px}
#film .buy-sell button{height:44px}#film .trade{padding:16px}
#film .footnote{display:flex}
#film .trade .two{height:32px}
#film .stageBoard{width:1360px;height:748px;position:absolute;left:0;top:0}
.device{position:absolute;inset:0;overflow:hidden;background:#050607;border-radius:24px;box-shadow:0 0 0 1px #56606c73,0 0 0 5px #090a0d,0 0 0 6px #fff2,0 24px 38px -16px #0008}
.device:after,.mac:after{content:"";inset:0;position:absolute;pointer-events:none;border-radius:inherit;box-shadow:inset 0 1.5px 1px #ffffff13}
.labelTop{position:absolute;left:0;right:0;top:-93px;font-size:36px;font-weight:500;letter-spacing:-.02em;display:flex;align-items:center;gap:15px;justify-content:center}
.labelTop svg{width:42px;height:42px}
#film .mac{width:1000px;height:610px;min-height:610px;position:absolute;top:0;left:0;box-shadow:inset 0 1px 1px #fff2,0 0 0 1px #08090c,0 34px 70px -14px #000b}
#film .mac h4{margin:22px 0 14px}
#film .mac .source{position:relative}
#film .mac .source>button{height:47px;overflow:hidden}
#film .mac .scope{font-size:14px}
#film .mac .local{font-weight:500;color:#d4d8dd}
#film .mac .folder{margin-bottom:19px}
#film .mac aside .joint{padding-top:10px}
#film .mac .mac-actions{margin-bottom:4px}
#film .joint button{background:transparent;box-shadow:none}
#film .joint button i{display:flex;justify-content:flex-start;position:relative}
#film .joint button i:before{display:none}
#film .joint button u{height:17px;width:17px;background:white;border-radius:50%;position:absolute;top:2px;left:2px;box-shadow:0 2px 4px #0005}
#film .mac .lights{margin-left:2px}
#film .mac .lights i{width:12px;height:12px}
#film .mac .source i{display:grid;place-items:center;border-radius:50%;background:#c4c8ce15;color:#bcd3cc;width:20px;height:20px;margin-left:auto}
#film .mac .source i svg{margin:0;color:#89e2ba}
#film .source b{color:#c8cace;font-size:13px}
#film .titleApp{letter-spacing:-.03em}
.screenGlow{position:absolute;inset:-50px;background:radial-gradient(ellipse at 50% 47%,#d6e2f922,#889ab60a 50%,transparent 74%)}
.scanSlice{position:absolute;inset:0;background:linear-gradient(90deg,transparent 15%,#c3dcff04 56%,#d6efff38);border-right:2px solid #d7f5ff;box-shadow:12px 0 31px -14px #ebffff69}
.stageBoard .beamline{position:absolute;top:0;left:0;bottom:0;width:3px;background:#d3f3ff;box-shadow:0 0 14px #91d9ff,0 0 50px #39aeff}
.highlight{position:absolute;border-radius:9px;border:1.7px solid #ff5267;box-shadow:0 0 0 1px #62031538;background:rgba(255,88,104,.04)}
.highlight .pin{position:absolute;top:-14px;right:-14px;width:28px;height:27px;display:grid;place-items:center;background:#ef4359;color:#fff;box-shadow:0 2px 9px #0c0c0e66;border-radius:7px;font-weight:650;font-size:13px}
.highlight[data-name=lever] .pin{left:-13px;right:auto}
#film .cinema-card{width:455px;border-radius:25px;box-shadow:0 20px 45px #0009,0 1px #ffffff13 inset;background:linear-gradient(132deg,#2b2e33fd,#171a1efd 98%);border:1px solid #ffffff2e;position:absolute;top:0;left:0;padding:28px 30px 30px}
.cinema-card .rubric{font-size:16px;font-weight:600;color:#ff697e;display:flex;align-items:center;gap:9px;letter-spacing:.01em}
.cinema-card .rubric:before{content:'';width:8px;height:8px;background:#ff5d74;border-radius:8px}
.cinema-card h3{margin-top:9px;font-size:31px;line-height:1.3;letter-spacing:-.03em}
.cinema-card .values{border-top:1px solid #ffffff1f;margin-top:21px;padding-top:20px;display:grid;grid-template-columns:1fr 1fr;gap:18px}
.cinema-card .values span{display:flex;gap:7px;font-size:15px;color:#c9ccd2;align-items:center;margin-bottom:6px}
.cinema-card .values b{font-size:38px;font-weight:620;display:flex;align-items:center;gap:10px;letter-spacing:-.04em}
.cinema-card .values>div:nth-child(2) b{color:#ff6b7c}
#card4 .values b{font-size:26px;color:#fff}
.cinema-card .values i{width:19px;height:19px;border-radius:5px}
#film #pointer{position:absolute;top:-3px;left:-3px;transform-origin:3px 3px;filter:drop-shadow(0 2px 4px #000b)}
#film #ripple{width:52px;height:52px;position:absolute;top:0;left:0;border:2px solid #fff8;box-shadow:0 0 3px #0003;border-radius:50%}
#film .reader{width:1130px;position:absolute;top:0;left:0;border:1px solid #fff5;box-shadow:0 34px 80px #0007,0 0 1px #fff8;background:#f4f6fa}
#film .r-head{height:61px}
#film .rtabs button{height:61px}
#film .r-body article{padding:19px 21px}
#film .summary{padding:21px 25px}
#film .r-foot{padding:15px 25px}
#film .proof{height:137px}
#film .issue-list button{padding:12px 13px}
#film .r-foot button:first-child{opacity:0}
#film .r-foot button.blue{opacity:1}
#film .history{overflow:hidden;margin-inline:23px}
#film .history table{margin-top:13px}
#film .history td{height:44px}
#film .history .accepted{color:#05835e;display:inline-flex;align-items:center;gap:6px;font-weight:600}
#film .history .accepted svg{color:#05835e}
#film .history th:last-child{text-align:right}
#film .issue-list button.sel{color:var(--blue)}
#film .pnl{font-size:20px}
#film .proof>div{padding:12px 14px}
#film .history td:nth-child(4){color:#d34559}
#film .reader p{font-size:14px}
#film #stateStrip{position:absolute;left:0;top:0;display:flex;align-items:center;gap:12px;font-size:18px;font-weight:500;background:#24292dfc;box-shadow:0 10px 36px #0008;border:1px solid #ffffff35;white-space:nowrap;border-radius:40px;min-height:56px;padding:0 23px}
#film #stateStrip b{font-size:16px;font-weight:600}
#film #stateStrip svg{color:#bcd2fe}
#film #outro{color:white;display:flex;align-items:center;gap:19px;font-size:66px;letter-spacing:-.05em;font-weight:700;white-space:nowrap}
#outro path{stroke-linecap:round;stroke-linejoin:round}
#film #credit{display:flex;color:#b1b6bf;align-items:center;gap:9px;font-size:19px;font-weight:500;white-space:nowrap;letter-spacing:-.018em}
#film #credit b{color:#fff;font-weight:750}
#film .focuspad{position:absolute;top:0;left:0;box-shadow:0 0 0 4100px #0405079e;border:2px solid #ff566b;background:#ff516707;border-radius:16px}
#film .focuspad .clue{position:absolute;background:#ff5367;color:#fff;border-radius:9px;font-weight:650;padding:6px 12px;top:-19px;right:18px;font-size:17px}
#film .v-rule{height:1px;background:linear-gradient(90deg,#fff0,#ff5c72 22%,#ff5c72);transform-origin:left}
#fixedrow{color:#07875d}
/* Optical treatment and shared transitions */
#film{background:radial-gradient(ellipse at 48% 10%,#25292e,#101316 57%,#08090c)}
#film .labelTop{font-size:38px;top:-97px;gap:17px}
#film .device{box-shadow:0 0 0 1px #000,0 0 0 4px #171a1c,0 0 0 6px #69717a66,0 30px 45px -22px #000a}
#film .device:after{box-shadow:inset 0 1px #fff2,inset 0 3px 6px #0003}
#film .device:before{content:"";position:absolute;z-index:2;inset:0;pointer-events:none;background:linear-gradient(116deg,transparent 26%,#cee2f90c 49%,#e0efff03 60%,transparent 68%) 0% 0/250% 100%;background-position-x:var(--shine,100%);opacity:var(--light,1)}
#film .mac{box-shadow:inset 0 1px 1px #ffffff35,0 0 0 1px #070a0d,0 38px 85px -8px #000b;background:linear-gradient(133deg,#242527,#1d1e20 45%,#1c1e20)}
#film .mac h4{font-size:16px}
#film .mac .mac-actions{position:relative;overflow:hidden}
#film .mac .mac-actions:before{content:'';position:absolute;inset:0;transform:translateX(var(--bar-shift,-100%));background:linear-gradient(95deg,transparent 15%,#fff2,transparent 80%);pointer-events:none}
#film .mac .source>button{position:relative}
#film .mac .source>button:before{position:absolute;content:"";inset:0;background:linear-gradient(90deg,transparent,#adcbef18,transparent);transform:translateX(var(--bar-shift,-100%))}
#jointRing{border-radius:80px;border:2px solid #e5f0ff80;pointer-events:none}
#film .lev-clip{position:relative;display:block;overflow:hidden;width:25px;line-height:22px;height:22px}
#film .lev-clip span{position:absolute;inset:0}
#film .val10{color:#ff7382;font-weight:650}
#film .kinds{position:relative}
#film .kinds .on:after{display:none}
#film .kinds:before{content:'';position:absolute;bottom:-1px;left:0;width:26px;height:2px;background:#fff;transform:translateX(var(--under,0px))}
#film .focuspad{border-radius:15px}
#film .focuspad .clue{font-weight:650;font-size:16px;padding:5px 10px;top:-19px}
#film .highlight{border:2px solid #ff596c;background:#ff526712}
#film .highlight .pin{right:-11px;top:-15px;font-size:14px;width:29px;height:27px}
#film .highlight .pulse{position:absolute;inset:-3px;border:1px solid #ff536b;border-radius:11px}
#film .beamline{width:2px;box-shadow:0 0 6px #fff,0 0 20px #c2ecff,0 0 50px #b6ebff}
#film .scanSlice{background:linear-gradient(90deg,transparent,#cbf1ff0c 60%,#c3edff28);border-right:0;width:180px;inset:0 auto 0 0}
#film #stateStrip{color:#f8f9fb;font-size:17px;letter-spacing:.01em;border-radius:22px;box-shadow:0 12px 23px #0006;background:linear-gradient(135deg,#2c3238,#1c2024);gap:10px;min-height:48px;padding:0 12px 0 16px}
#film #counter{background:#f65067;color:white;padding:4px 8px;border-radius:9px;min-width:28px;text-align:center}
#film .cinema-card{background:linear-gradient(135deg,#30353afc,#191d21fb);border:1px solid #ffffff3b}
#film .cinema-card .values{gap:18px}
#film .cinema-card .values .slot{color:inherit;display:flex;gap:10px;font-size:inherit;align-items:center;margin:0;letter-spacing:-.028em;flex:none}
#film .cinema-card .values b{overflow:hidden;min-height:36px}
#film #card5 .values b{font-size:45px}
#film #card4 .values b{font-size:28px}
#film .reader{background:#f3f5f9;border-radius:23px}
#film .proof>div{font-size:20px}
#film .fix strong{gap:7px}
#film .fixedReport{height:672px;}
#film .history{padding:20px 25px;margin:0 22px;border:1px solid #e4e8ee}
#film .history h3{margin:0 0 4px}
#film .history th{height:48px;font-size:14px}
#film .history td{height:55px;font-size:15px}
#film .history td:last-child{font-size:15px}
#film .history td:nth-child(4){color:#d93651}
#film .history .accepted svg{width:19px;height:19px;stroke-width:3px}
#film #heroDatum{white-space:nowrap;display:flex;align-items:center;justify-content:center;color:#f45c74;background:#101316;border:1.7px solid #ff5367;border-radius:10px;padding:0;letter-spacing:-.02em;line-height:1.2}
#film #heroDatum b{font-weight:500;font-variant-numeric:tabular-nums}
#film #success{color:#10c191;position:absolute;line-height:0}
#film #outro svg path:last-child{opacity:0}
#film #outro{font-size:68px}
#film #credit{font-size:19px}
#film #lift{background:#fff;width:100%;height:100%}
#film #change{display:none}

#film #lift{background:radial-gradient(ellipse 80% 104% at 48% 21%,#24282e 0%,#101316 54%,#08090b 90%)}
#film .mac .mac-actions .primary{padding-inline:23px}
#film .badge{letter-spacing:0}
#film .cinema-card .values b{font-variant-numeric:tabular-nums}

#film .focuspad{box-shadow:none}
#film #dim{width:1440px;height:810px;pointer-events:none;overflow:hidden}
#film #dim svg{width:100%;height:100%;display:block}
#film #question{font-size:56px;font-weight:700;letter-spacing:-.046em;line-height:1.34;white-space:nowrap;overflow:hidden;text-align:center;color:#f5f6f7}
#film #question span{display:inline-block}

#film #question{font-size:52px;letter-spacing:-.045em;word-spacing:.045em}
#film .source>span{white-space:nowrap}
#film .mac .scope{font-size:13px}
#film .issue-list strong{font-size:13px}
#film .cinema-card h3{font-size:30px}
#film #stateStrip{font-size:16px}
#film .mac aside button{font-size:13px;white-space:nowrap}
#film .mac aside .joint button{font-size:13px;letter-spacing:-.026em}
#film .reader:not(.fixedReport){height:672px;display:flex;flex-direction:column}
#film .reader .r-head,#film .rtabs button{flex-shrink:0}
#film .r-body{flex:auto}
#film .reader .r-foot{margin-top:auto}
/* Limit and Market use the original 47px camera cue. */
#film .terminal .kinds{gap:13px}
#film .terminal .kinds [data-act="limit"]{flex:0 0 34px}
#film .terminal .kinds [data-act="market"]{flex:0 0 46px}
#film .terminal .kinds::before{width:calc(34px + var(--under,0px) * 12 / 47)}
#film .terminal .sideSwitch{font-size:14px;gap:12px}
#film .terminal .pill{padding-inline:8px}
</style></head>
<body data-stage="0">
<div class="sky"></div>
<header class="bar">
 <div class="identity"><span id="brand"></span>Design QA<i></i><small>Demo</small></div>
 <nav id="trail" aria-label="Steps"></nav>
 <div class="tools"><button data-act="auto"></button><button data-act="reset" title="Restart" aria-label="Restart"></button></div>
</header>
<main></main>
<div id="speech" class="sr" aria-live="polite"></div>
<div id="autoProgress"></div>
<script>
'use strict';
;(() => {
  'use strict'
  // Deterministic, entirely local BTC perpetual demo. Intraday views share
  // the same quarter-hour bars. Longer periods aggregate the last 24h.
  const periods = {'1m':1, '5m':5, '15m':15, '1h':60, '4h':240, '1d':1440}
  const colors = { up:'#21c99b', down:'#f45c74', tick:'#8a919b', h:'#c5cbd2',
    grid:'#202428', bg:'#101316', yellow:'#efbf59', blue:'#41bce4', coral:'#ff8979' }
  const lines = [[7,colors.yellow], [25,colors.blue], [99,colors.coral]]
  const last = 97428.60, high = 98256, low = 94105.50
  const fmt = new Intl.NumberFormat('en-US', { minimumFractionDigits:2, maximumFractionDigits:2 })
  const int = new Intl.NumberFormat('en-US', { maximumFractionDigits:0 })
  const clamp = (x,a,b)=>Math.max(a,Math.min(b,x))
  const round = x=>Math.round(x*100)/100
  const half = x=>Math.floor(x)+.5
  const pad = n=>String(n).padStart(2,'0')
  const day = d=>pad(d.getUTCMonth()+1)+'/'+pad(d.getUTCDate())
  const clock = d=>pad(d.getUTCHours())+':'+pad(d.getUTCMinutes())
  const volume = n=>(n>=1000?(n/1000).toFixed(2)+'K':n.toFixed(2))
  function random(seed) {
    return () => ((seed = Math.imul(seed,1664525)+1013904223 >>> 0) / 4294967296)
  }
  function between(anchors,x) {
    let j=1
    while(j<anchors.length-1 && anchors[j][0]<x) j++
    const [a,v] = anchors[j-1], [b,w] = anchors[j]
    return v+(w-v)*(x-a)/(b-a)
  }
  const keyframes = [
    [-250,90900], [-175,91900], [-136,93400], [-105,94700], [-75,93970], [-65,95150],
    [-41,95450], [-27,94850], [-15,96020], [-9,95310], [-3,95920],
    [0,95957],[4,94719.62],[8,95728],[10,95630],[13,94790],[16,95070],[19,94330],[23,95080],
    [25,94950],[27,95200],[30,96170],[32,96340],[36,95690],[39,95910],[40,95700],[45,95900],
    [48,96630],[50,96760],[54,96100],[58,96300],[61,95600],[65,95980],[67,95910],
    [70,96450],[72,96420],[75,97200],[77,97020],[80,97930],[82,97790],[84,97210],
    [87,97580],[91,96830],[94,96940],[96,97280],[98,97190],[99,97221],[100,last]
  ]
  function quarters(price) {
    const rng = random(985)
    const series = []
    let open = keyframes[0][1]
    for(let i=-250; i<=100; i++){
      let close = round(between(keyframes,i)+(rng()-.5)*360+(rng()-.5)*144)
      if(i===4) close=94719.62
      if(i===19) close=94312.02
      if(i===80) close=97984.32
      if(i===99) close=97221.04
      if(i===100) close=price
      let upper = round(Math.max(open,close)+12+Math.pow(rng(),1.65)*216)
      let lower = round(Math.min(open,close)-11-Math.pow(rng(),1.65)*216)
      if(i===19) lower=low
      if(i===80) upper=high
      if(i===100){ upper=round(Math.max(open,close)+58.33); lower=round(Math.min(open,close)-39.12) }
      let vol=round(41+Math.pow(rng(),3)*282+Math.abs(close-open)*.72)
      if([19,30,48,61,74,80,91].includes(i))vol=round(vol+220+rng()*359)
      series.push({open,close,upper,lower,vol})
      open=close
    }
    // Match the summary strip: 24h move +2.86%, 82,763.14 BTC, 7.98B USDT.
    const tail=series.slice(-96)
    for(const b of series)b.vol*=clamp(1+(b.close-96000)*.0002,.5,1.6)
    const scale=82763.14/tail.reduce((total,b)=>total+b.vol,0)
    for(const b of series)b.vol=round(b.vol*scale)
    tail[95].vol=round(82763.14-tail.slice(0,95).reduce((n,b)=>n+b.vol,0))
    return series
  }
  function bars(step,price){
    const raw=quarters(price)
    if(step===15)return raw
    const rng=random(1101+step)
    if(step<15){
      // Break down each candle while preserving its open, high, low and close.
      const out=[], count=15/step
      for(const b of raw.slice(-Math.ceil(320/count))){
        const first=Math.floor(rng()*count*.4), second=count-1-Math.floor(rng()*count*.4)
        const hi=b.close>b.open?second:first, lo=b.close>b.open?first:second
        const range=b.upper-b.lower, weights=Array.from({length:count},()=>rng()+.18)
        const sum=weights.reduce((a,x)=>a+x,0)
        const track=[[0,b.open],[first+.5,first===hi?b.upper:b.lower],[second+.5,second===hi?b.upper:b.lower],[count,b.close]]
        let open=b.open
        for(let i=0;i<count;i++){
          const target=between(track,i+1)
          const close=i===count-1?b.close:round(clamp(target+(rng()-.5)*range/Math.sqrt(count),b.lower,b.upper))
          const upper=i===hi?b.upper:round(Math.min(b.upper,Math.max(open,close)+rng()*range*.11))
          const lower=i===lo?b.lower:round(Math.max(b.lower,Math.min(open,close)-rng()*range*.11))
          out.push({open,close,upper,lower,vol:b.vol*weights[i]/sum})
          open=close
        }
      }
      return out
    }
    const count=step/15, tail=[]
    for(let i=raw.length-96; i<raw.length; i+=count){
      const chunk=raw.slice(i,i+count)
      tail.push({open:chunk[0].open, close:chunk[count-1].close, upper:Math.max(...chunk.map(b=>b.upper)),
        lower:Math.min(...chunk.map(b=>b.lower)),vol:chunk.reduce((n,b)=>n+b.vol,0)})
    }
    const data=[], scale=Math.sqrt(step/60)
    const start=tail[0].open
    let close=start
    for(let i=1;i<=320;i++){
      const offset=between([[0,0],[7,-810],[16,1170],[20,930],[26,1330],[32,380],[37,840],
        [46,-910],[50,-410],[57,-1700],[70,-630],[80,-2100],[94,-1210],[110,-3100],[121,-2500],
        [142,-4800],[200,-3400],[320,-5100]],i)
      const open = round(start+scale*(offset+(rng()-.5)*510))
      data.push({open,close,upper:round(Math.max(open,close)+rng()*scale*280),
        lower:round(Math.min(open,close)-rng()*scale*280),vol:count*(98+rng()**2*380)})
      close=open
    }
    return data.reverse().concat(tail)
  }
  const svgText=(x,y,t,color=colors.tick,anchor='start',size=10.5,weight=500)=>
    '<text x="'+round(x)+'" y="'+round(y)+'" text-anchor="'+anchor+'" fill="'+color+'" font-size="'+size+'" font-weight="'+weight+'">'+t+'</text>'
  const path=(d,c,w=1,extra='')=>'<path d="'+d+'" stroke="'+c+'" stroke-width="'+w+'" fill="none" '+extra+'/>'
  const rect=(x,y,w,h,c,r=0)=>'<rect x="'+round(x)+'" y="'+round(y)+'" width="'+round(w)+'" height="'+round(h)+'" rx="'+r+'" fill="'+c+'"/>'
  const nice=(v,values)=>values.find(n=>n>=v)||values[values.length-1]
  const avg=(a,i,n,key='close')=>{
    let s=0
    for(let j=i-n+1;j<=i;j++)s+=a[j][key]
    return s/n
  }
  let sequence=0
  window.drawChart = function drawChart(host, period='15m', ma=true, opts={}){
    const w=host.clientWidth||710, h=host.clientHeight||388
    const step=periods[period]||15, price=Number(String(opts.price??last).replaceAll(',',''))||last
    const data=bars(step,price)
    const compact=w<510, tiny=w<372, short=h<310
    const axis=compact?60:73, width=w-axis, left=compact?7:11
    const font=compact?(tiny?9:9.75):w>=940?11.5:11
    const tick=compact?9.25:w>=940?11:10.5
    const start=ma?(short?40:46):28, bottom=h-(compact?22:25)
    const split=bottom-clamp(Math.round(h*.199),54,118), topVol=split+(short?16:20), height=split-start
    const endTime=Math.floor((opts.time || Date.UTC(2026,11,26,16,0))/(step*60000))*step*60000
    const gradId='btc-fill-'+(++sequence)
    function render(count){
      const visible=data.slice(-count)
      const base=data.length-count
      const dx=(width- (compact?12:23))/count, x=i=>half((i+.5)*dx)
      const time=i=>new Date(endTime-(count-i-1)*step*60000)
      const maRows=lines.map(([n])=>visible.map((b,i)=>avg(data,base+i,n)))
      const vRows=[5,10].map(n=>visible.map((b,i)=>avg(data,base+i,n,'vol')))
      const highs=visible.map(b=>opts.line?b.close:b.upper), lows=visible.map(b=>opts.line?b.close:b.lower)
      const hi=Math.max(...highs),lo=Math.min(...lows)
      const yMax=ma?Math.max(hi,...maRows.flat()):hi
      const yMin=ma?Math.min(lo,...maRows.flat()):lo
      const padY=short?17:23, ratio=(height-padY*2)/(yMax-yMin||1)
      const y=n=>round(start+padY+(yMax-n)*ratio)
      const maxVol=Math.max(...visible.map(b=>b.vol))*1.06
      const vy=n=>round(bottom-(bottom-topVol)*n/maxVol)
      const markY=y(price)
      const pstep=nice((short?29:35)/ratio,[5,10,15,20,25,30,40,50,75,100,125,150,200,250,300,400,500,600,800,1000,1250,1500,2000,2500,3000,4000,5000,7500,10000])
      const tstep=nice((compact?62:81)/dx*step,[1,2,3,5,10,15,20,30,45,60,90,120,180,240,360,480,720,1440,2880,4320,5760,7200,10080,14400,20160,30240,43200,86400])
      const quote=n=>tiny&&n>=100000?int.format(n):fmt.format(n)
      const sign=b=>b.close>=b.open?colors.up:colors.down
      let grid='',axes='',wicks='',bodies='',vols='',plot='',flags=''
      for(let n=Math.ceil((yMin-padY/ratio)/pstep)*pstep; n<=yMax+(padY-5)/ratio;n+=pstep){
        const pos=half(y(n))
        if(pos>split-6) continue
        grid+='M0 '+pos+'H'+width
        if(Math.abs(pos-markY)>17)axes+=svgText(w-6,pos+3.3,compact?int.format(n):quote(n),colors.tick,'end',tick)
      }
      for(let i=0;i<count;i++){
        const t=time(i), pos=x(i)
        if((t.getTime()/60000)%tstep!==0 || pos<19 || pos>width-18) continue
        grid+='M'+pos+' 0V'+bottom
        const label=(step>=240 || !t.getUTCHours()&&!t.getUTCMinutes())?day(t):clock(t)
        axes+=svgText(pos,bottom+(compact?15:17),label,colors.tick,'middle',tick)
      }
      grid+='M0 '+half(split)+'H'+width+'M0 '+half(bottom)+'H'+width+'M'+half(width)+' 0V'+bottom
      const bw=clamp(Math.round(dx*.72),1,16)
      visible.forEach((b,i)=>{
        const c=sign(b), middle=x(i), bx=Math.round(middle-bw/2)
        const open=y(b.open),close=y(b.close)
        if(!opts.line){
          wicks+=path('M'+middle+' '+y(b.upper)+'V'+y(b.lower),c)
          bodies+=rect(bx,Math.min(open,close),bw,Math.max(1.05,Math.abs(close-open)),c)
        }
        vols+=rect(bx,vy(b.vol),bw,bottom-vy(b.vol),c)
      })
      const poly=(values,mapper)=>values.map((n,i)=>(i?'L':'M')+x(i)+' '+mapper(n)).join('')
      if(opts.line){
        const points=poly(visible.map(b=>b.close),y)
        plot+='<defs><linearGradient id="'+gradId+'" x1="0" y1="0" x2="0" y2="1"><stop stop-color="'+colors.up+'" stop-opacity=".24"/><stop offset="1" stop-color="'+colors.up+'" stop-opacity="0"/></linearGradient></defs>'
        plot+='<path d="'+points+'V'+split+'H'+x(0)+'Z" fill="url(#'+gradId+')"/>'+path(points,colors.up,1.7,'stroke-linejoin="round"')
        plot+='<circle cx="'+x(count-1)+'" cy="'+markY+'" r="3" fill="'+colors.up+'"/>'
      }else{
        plot+='<g shape-rendering="crispEdges">'+wicks+bodies+'</g>'
      }
      if(ma)maRows.forEach((row,j)=>{
        plot+=path(poly(row,y),lines[j][1],compact?1:1.28,'stroke-linejoin="round" stroke-linecap="round"')
      })
      vols='<g opacity=".61" shape-rendering="crispEdges">'+vols+'</g>'
      vRows.forEach((row,j)=>{vols+=path(poly(row,vy),lines[j][1],1,'opacity=".87"')})
      const vTick=nice(maxVol*.55,[5,10,20,30,40,50,75,100,150,200,250,300,400,500,600,750,1000,1250,1500,2000,3000,4000,5000,7500,10000,15000,20000,30000,40000,50000])
      axes+=svgText(w-6,vy(vTick)+3,vTick>=1000?volume(vTick):int.format(vTick),colors.tick,'end',tick)
      const flag=(n,i,above)=>{
        const px=x(i), py=y(n), dir=px>width*.54?-1:1
        const level=round(py+(above?-6:7))
        return path('M'+px+' '+py+'v'+(above?-6:7)+'h'+dir*11,'#a4abb5',.8)+
          svgText(px+dir*14,level+3.3,quote(n),colors.h,dir>0?'start':'end',tick,500)
      }
      flags='<g style="paint-order:stroke;stroke:#101316;stroke-width:2.75px;stroke-linejoin:round">'+flag(hi,highs.indexOf(hi),true)+flag(lo,lows.indexOf(lo),false)+'</g>'
      const badge=(n,py,bg,fg)=>rect(width,py-9,axis,18,bg,1.8)+svgText(width+axis/2,py+3.45,n,fg,'middle',tick,600)
      const current=path('M0 '+half(markY)+'H'+width,colors.up,.95,'stroke-dasharray="4 3" opacity=".74"')+
        badge(quote(price),markY,colors.up,'#06291f')
      function labels(i){
        const b=visible[i], change=(b.close/b.open-1)*100, ink=sign(b)
        let top='', xpos=left
        const prefix=w>=650?day(time(i))+' '+clock(time(i)):w>=515?clock(time(i)):''
        if(prefix){
          top+=svgText(xpos,16,prefix,colors.tick,'start',font)
          xpos+=w>=650?font*7.5:font*3.85
        }
        const spacing=tiny?(w-left-3)/4:compact?Math.min((w-left-2)/4,95):font*8.05
        ;[['O',b.open],['H',b.upper],['L',b.lower],['C',b.close]].forEach(([k,v])=>{
          top+=svgText(xpos,16,k,colors.tick,'start',font)+svgText(xpos+font+3,16,quote(v),ink,'start',font)
          xpos+=spacing
        })
        if(xpos+font*5.5<w) top+=svgText(xpos,16,(change>=0?'+':'')+change.toFixed(2)+'%',ink,'start',font,550)
        if(ma)lines.forEach(([n,c],j)=>{
          const label='MA'+n+' '+(tiny?int.format(maRows[j][i]):quote(maRows[j][i]))
          top+=svgText(left+j*(compact?Math.min((w-left)/3,128):font*10.6),short?31:34,label,c,'start',font)
        })
        const gap=compact?Math.min((w-left)/3,114):font*9.55
        top+=svgText(left,split+14,'Vol '+volume(b.vol),ink,'start',font)
        vRows.forEach((row,j)=>{top+=svgText(left+(j+1)*gap,split+14,'MA'+(j?10:5)+' '+volume(row[i]),lines[j][1],'start',font)})
        return top
      }
      host.innerHTML='<svg role="img" xmlns="http://www.w3.org/2000/svg" aria-label="BTCUSDT '+period+' simulated chart, last price '+quote(price)+'" '+
        'width="100%" height="100%" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none" '+
        'style="display:block;width:100%;height:100%;max-width:none;cursor:crosshair;user-select:none;touch-action:pan-y;font-family:Montserrat,\\'HarmonyOS Sans SC\\';font-variant-numeric:tabular-nums">'+
        path(grid,colors.grid)+axes+plot+vols+flags+current+'<g data-prices>'+labels(count-1)+'</g><g data-crosshair pointer-events="none"></g></svg>'
      const chart=host.firstElementChild, readout=chart.querySelector('[data-prices]'), cursor=chart.querySelector('[data-crosshair]')
      let selected=count-1
      function select(i){
        if(i!==selected){readout.innerHTML=labels(i);selected=i}
      }
      function reset(){cursor.replaceChildren();select(count-1)}
      function inspect(event){
        const r=chart.getBoundingClientRect()
        const px=(event.clientX-r.left)*w/r.width,py=(event.clientY-r.top)*h/r.height
        if(px<0||px>width||py<start-3||py>bottom)return reset()
        const i=clamp(Math.floor(px/dx),0,count-1)
        select(i)
        const xx=x(i),yy=half(py), bw=83, bx=clamp(xx-bw/2,0,width-bw)
        const date=time(i), stamp=day(date)+' '+clock(date)
        let cross=path('M'+xx+' '+(start-3)+'V'+bottom,'#a4acb5',.95,'stroke-dasharray="4 4"')
        if(py<split || py>topVol){
          const label=py<split?quote(yMax-(py-start-padY)/ratio):volume((bottom-py)*maxVol/(bottom-topVol))
          cross+=path('M0 '+yy+'H'+width,'#a4acb5',.95,'stroke-dasharray="4 4"')+badge(label,yy,'#39434f','#f8f9fc')
        }
        cross+=rect(bx,bottom+2,bw,18,'#39434f',2)+svgText(bx+bw/2,bottom+14.8,stamp,'#f8f9fc','middle',10)
        cursor.innerHTML=cross
      }
      chart.addEventListener('pointermove',inspect)
      chart.addEventListener('pointerdown',inspect)
      chart.addEventListener('pointerleave',reset)
      chart.addEventListener('pointercancel',reset)
      if(opts.zoom){
        chart.addEventListener('wheel',e=>{
          if(e.ctrlKey||e.metaKey||!e.deltaY)return
          e.preventDefault()
          const next=clamp(count+Math.sign(e.deltaY)*8,32,Math.min(176,Math.floor(width/2.4)))
          if(next!==count)render(next)
        },{passive:false})
        chart.addEventListener('dblclick',()=>render(initial))
      }
    }
    const initial=tiny?86:compact?92:w>=1000?118:100
    render(initial)
  }
})()

;(() => {
  const handles=new WeakMap();
  const formatPrice=new Intl.NumberFormat('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
  const price=n=>formatPrice.format(n);
  const amount=milli=>(milli/1000).toFixed(3);
  const svg=(path,width=16,height=width)=>'<svg aria-hidden="true" width="'+width+'" height="'+height+'" viewBox="0 0 16 16" fill="none">'+path+'</svg>';
  const pen=(d,w=1.5)=>'<path d="'+d+'" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const check=svg(pen('M2.5 8l3.5 3.5L13.5 4'),13);
  const formats=['Bids and asks','Bids only','Asks only'];
  const increments=[.01,.1,1,10,50];
  const filterIcon=i=>svg('<path fill="#bdc4cd" d="M8 1h7v2H8zM8 5h7v2H8zM8 9h7v2H8zM8 13h7v2H8z"/>'+
    (i===0?'<path fill="#f45c74" d="M1 1h5v6H1z"/><path fill="#21c99b" d="M1 9h5v6H1z"/>':'<path fill="'+(i===1?'#21c99b':'#f45c74')+'" d="M1 1h5v14H1z"/>'),16);
  const columns=(history=false)=>'<div class="ob-header ob-columns'+(history?' ob-history-head':'')+'"><span>Price (USDT)</span><span>Size (BTC)</span><span>'+(history?'Time':'Total (BTC)')+'</span></div>';
  const newEntry=()=> {
    const node=document.createElement('button');
    node.type='button';node.className='ob-entry ob-columns';
    node.innerHTML='<span></span><span></span><span></span>';
    return node;
  };
  const text=(node,value)=>{if(node.textContent!==value)node.textContent=value};
  function drawBook(host,opts={}){
    handles.get(host)?.();
    const last=Number(opts.price??97428.60),mark=Number(opts.mark??97426.20);
    let tick=.1,side=0,tradeView=false,rows=0,tradeRows=0,latestTime=14*3600+32*60+17,timer,observer;
    let seed=9326544;
    function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
    const sizeScale=()=>Math.max(.55,Math.pow(tick/.1,.21));
    const asks=[158,456,32,93,726,65,291,331,126,54,483,113,920,70,239,331,96,142,609,165,30,106,816,90];
    const bids=[241,168,560,49,147,368,612,431,25,349,92,630,253,74,104,445,418,50,978,278,826,127,55,136];
    const root=document.createElement('div');
    root.className='ob-board'+(opts.static?' ob-static':'');
    root.innerHTML='<div role="tablist" aria-label="Market data" class="ob-tabs"><button type="button" role="tab" aria-selected="true" class="ob-tab">Order Book</button><button type="button" role="tab" aria-selected="false" class="ob-tab">Trades</button></div>'+
      '<div class="ob-filters">'+formats.map((label,i)=>'<button type="button" aria-label="'+label+'" aria-pressed="'+(i===0)+'" title="'+label+'" class="ob-filter">'+filterIcon(i)+'</button>').join('')+
      '<div class="ob-selector"><button type="button" class="ob-tick" aria-label="Price increment" aria-haspopup="menu" aria-expanded="false"><span>0.1</span>'+svg('<path fill="currentColor" d="M1 5h14L8 12Z"/>',11)+'</button><div class="ob-options" role="menu" hidden></div></div></div>'+
      '<div class="ob-section ob-live">'+columns()+'<div class="ob-stack ob-sell"></div>'+
      '<button type="button" class="ob-center" data-quote="'+last+'"><span class="ob-quote">'+price(last)+svg(pen('M8 14V2M3 7l5-5 5 5',1.85),16)+'</span><span class="ob-mark" title="Mark Price">'+price(mark)+'</span></button>'+
      '<div class="ob-stack ob-buy"></div><div class="ob-ratio" title="Bid/ask ratio"><span></span><div class="ob-meter"></div><span></span></div></div>'+
      '<div class="ob-section ob-trades" hidden>'+columns(true)+'<div class="ob-stack"></div></div>';
    host.replaceChildren(root);
    const one=q=>root.querySelector(q);
    const tabs=[...root.querySelectorAll('.ob-tab')],filters=[...root.querySelectorAll('.ob-filter')];
    const tickBtn=one('.ob-tick'),menu=one('.ob-options'),sell=one('.ob-sell'),buy=one('.ob-buy'),trades=one('.ob-trades .ob-stack'),ratio=one('.ob-ratio');
    const tradesData=[];
    function transaction(now,isLast=false) {
      const delta=isLast?0:Math.round((rand()-.5)*95)/10;
      const isBuy=isLast||rand()>.47;
      const time=[Math.floor(now/3600)%24,Math.floor(now/60)%60,now%60].map(v=>String(v).padStart(2,'0')).join(':');
      return {rate:Math.round((last+delta)*100)/100,vol:Math.round(1+rand()**3*652),isBuy,time};
    }
    for(let i=0;i<50;i++)tradesData.push(transaction(latestTime-Math.floor(i*1.45),i===0));
    function fit(target,count){
      while(target.children.length>count)target.lastChild.remove();
      while(target.children.length<count)target.appendChild(newEntry());
      target.hidden=count===0;
    }
    function levels(list,isAsk,qty) {
      let total=0;const items=[];
      const step=Math.round(tick*100), base=Math.round(last*100);
      const start=isAsk?(Math.floor(base/step)+1)*step:Math.floor(base/step)*step;
      for(let i=0;i<qty;i++) {
        const rate=(start+(isAsk?1:-1)*step*i)/100;
        const vol=Math.max(1,Math.round((list[i%list.length])*sizeScale()));
        items.push({rate,vol,total:total+=vol});
      }
      return {total,items};
    }
    function fill(sideNode,items,peak){
      fit(sideNode,items.length);
      items.forEach(({rate,vol,total},i)=>{
        const entry=sideNode.children[i],fields=entry.children;
        if(entry.dataset.quote!==String(rate)){
          entry.dataset.quote=rate;
          text(fields[0],price(rate));
          entry.title='Use price '+price(rate);
        }
        text(fields[1],amount(vol));text(fields[2],amount(total));
        entry.style.setProperty('--ob-depth',(total/peak*.94).toFixed(4));
      });
    }
    function update(){
      if(tradeView){
        fit(trades,tradeRows);
        for(let i=0;i<tradeRows;i++){
          const {rate,vol,isBuy,time}=tradesData[i],entry=trades.children[i],fields=entry.children;
          entry.dataset.quote=rate;entry.title='Use price '+price(rate);
          entry.style.setProperty('--ob-ink',isBuy?'var(--ob-up)':'var(--ob-down)');
          text(fields[0],price(rate));text(fields[1],amount(vol));text(fields[2],time);
        }
        return;
      }
      const ask=levels(asks,true,rows),bid=levels(bids,false,rows);
      const peak=Math.max(side===1?0:ask.total,side===2?0:bid.total,1);
      fill(sell,side===1?[]:ask.items.reverse(),peak);
      fill(buy,side===2?[]:bid.items,peak);
      const share=Math.round(1000*bid.total/(bid.total+ask.total))/10;
      text(ratio.firstChild,'Bid '+share.toFixed(1)+'%');
      text(ratio.lastChild,(100-share).toFixed(1)+'% Ask');
      ratio.children[1].style.setProperty('--ob-share',share+'%');
    }
    function fitBook(){
      const width=root.clientWidth,height=root.clientHeight,short=height<410;
      root.classList.toggle('ob-narrow',width<269);
      root.classList.toggle('ob-short',short);
      const have=height-42-25-(short?32+32+29:36+36+33);
      const slot=short?17.9:18.9;
      rows=Math.max(3,Math.min(36,Math.round(have/(slot*(side===0?2:1)))));
      tradeRows=Math.max(5,Math.min(48,Math.round((height-42-32-6)/slot)));
      update();
    }
    function switchTab(idx){
      tradeView=!!idx;
      tabs.forEach((button,i)=>button.setAttribute('aria-selected',String(i===idx)));
      one('.ob-live').hidden=one('.ob-filters').hidden=tradeView;
      one('.ob-trades').hidden=!tradeView;
      fitBook();
    }
    function hide(){
      tickBtn.setAttribute('aria-expanded','false');menu.hidden=true;
      document.removeEventListener('pointerdown',outside,true);
      document.removeEventListener('keydown',escape,true);
    }
    function outside(e){if(!one('.ob-selector').contains(e.target))hide()}
    function escape(e){if(e.key==='Escape'){e.stopPropagation();hide();tickBtn.focus({preventScroll:true})}}
    function show(){
      menu.innerHTML=increments.map(n=>'<button type="button" role="menuitemradio" aria-checked="'+(n===tick)+'" class="ob-option">'+n+(n===tick?check:'')+'</button>').join('');
      tickBtn.setAttribute('aria-expanded','true');menu.hidden=false;
      document.addEventListener('pointerdown',outside,true);
      document.addEventListener('keydown',escape,true);
    }
    root.addEventListener('click',e=>{
      const button=e.target.closest('button');if(!button)return;
      if(tabs.includes(button)){hide();switchTab(tabs.indexOf(button))}
      else if(filters.includes(button)){
        side=filters.indexOf(button);filters.forEach(f=>f.setAttribute('aria-pressed',String(f===button)));hide();fitBook();
      }else if(button===tickBtn){if(menu.hidden)show();else hide()}
      else if(button.classList.contains('ob-option')){
        tick=Number(button.textContent);text(tickBtn.firstChild,String(tick));hide();tickBtn.focus({preventScroll:true});update();
      }else if(button.dataset.quote){hide();opts.onPrice?.(Number(button.dataset.quote))}
    });
    root.addEventListener('keydown',e=>{
      if(tabs.includes(e.target)&&['ArrowLeft','ArrowRight'].includes(e.key)){
        e.preventDefault();const idx=1-tabs.indexOf(e.target);switchTab(idx);tabs[idx].focus({preventScroll:true});
      }
    });
    root.addEventListener('focusout',e=>{if(!menu.hidden&&e.relatedTarget&&!one('.ob-selector').contains(e.relatedTarget))hide()});
    function destroy(){
      hide();observer?.disconnect();clearInterval(timer);
      if(handles.get(host)===destroy)handles.delete(host);
    }
    handles.set(host,destroy);
    fitBook();
    observer=new ResizeObserver(()=>{if(!root.isConnected){destroy();return}fitBook()});
    observer.observe(root);
    if(!opts.static&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
      timer=setInterval(()=>{
        if(!root.isConnected){destroy();return}
        if(!root.offsetWidth||document.hidden)return;
        for(const list of [bids,asks]){
          const n=Math.min(rows,list.length);
          for(let i=0;i<Math.max(1,Math.round(n/5));i++){
            const idx=Math.floor(rand()*n);list[idx]=Math.max(4,Math.round(list[idx]*.51+rand()**2*433));
          }
        }
        latestTime+=1+Math.round(rand());
        tradesData.unshift(transaction(latestTime,true));tradesData.pop();
        update();
      },1500);
    }
    return destroy;
  }
  window.drawBook=drawBook;
})();

const $=(s,n=document)=>n.querySelector(s), $$=(s,n=document)=>[...n.querySelectorAll(s)];
const glyphs={
 scan:'M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M8 12l3 3 5.5-6.5',
 frame:'M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3M2 12h20',
 reset:'M3 10a9 9 0 1 1 1.7 8M3 4v6h6',
 arrow:'M3.5 12h16M13 5.5l6.5 6.5-6.5 6.5',
 back:'M20 12H4m6.5-6.5L4 12l6.5 6.5',
 up:'M6 18 18 6M7 6h11v11',down:'M18 6 6 18m11 0H6V7',
 right:'m9 6 6 6-6 6',left:'m15 6-6 6 6 6',
 zoom:'M16.8 16.8 22 22M6 10.5h9m-4.5-4.5v9 M19 10.5a8.5 8.5 0 1 0-17 0 8.5 8.5 0 0 0 17 0',
 close:'M6 6l12 12M18 6 6 18',check:'M4 12.5 9.5 18 20 6',plus:'M12 4v16M4 12h16',
 eye:'M2 12Q12 -3 22 12 12 27 2 12M15 12a3 3 0 1 1-6 0 3 3 0 1 1 6 0',
 hide:'M3 3l18 18M9 5.8c5-1.2 9 .8 13 6.2a21 21 0 0 1-4 4.4M5.5 7.6A23 23 0 0 0 2 12q7.2 10 14.3 5.7M10 10a3 3 0 0 0 4 4',
 card:'M2 7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2ZM2 10h20M6 15h3',
 home:'M3.5 10 12 3l8.5 7v9a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2ZM10 16h4',
 graph:'M4 20v-7m5.4 7V4m5.2 16V8m5.4 12v-9',
 user:'M16.4 8a4.4 4.4 0 1 1-8.8 0 4.4 4.4 0 0 1 8.8 0M4 21c0-8.8 16-8.8 16 0',
 bell:'M4.5 17q-1 0-.5-1l1.5-3V9a6.5 6.5 0 0 1 13 0v4l1.5 3q.5 1-.5 1ZM10 20a2.6 2.6 0 0 0 4 0',
 more:'M4 4h6v6H4ZM14 4h6v6h-6ZM4 14h6v6H4ZM14 14h6v6h-6Z',
 deposit:'M3 8h18v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 1.6-2l12-2.5Q18 2 18 4v4M21 12h-5a2.5 2.5 0 0 0 0 5h5',
 currency:'M12 2v20m5-16H10c-5 0-5 6 0 6h4c5 0 5 6 0 6H6',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0M2 12h20M12 2c-6 4-6 16 0 20 6-4 6-16 0-20',
 phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2ZM11 18.5h2',
 folder:'M3 19V5a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1ZM3 9h18',
 design:'M4 9V4h5l11 11-5 5ZM4 4l12 12M15 8l4-4a1.4 1.4 0 0 1 2 2l-4 4M7 13l-4 4v4h4l4-4',
 flow:'M4 3h6v6H4ZM14 15h6v6h-6ZM14 6h3v5M7 13v5h3',
 code:'M7 6 1 12l6 6M17 6l6 6-6 6m-3-14-4 16',
 time:'M3 10a9 9 0 1 1 1.7 8M3 4v6h6m3-4v6l4 2',
 report:'M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 8h8m-8 4h8m-8 4h4',
 copy:'M10 8h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2v-9a2 2 0 0 1 2-2ZM4 16a2 2 0 0 1-1-2V5a2 2 0 0 1 2-2h9a2 2 0 0 1 2 1',
 export:'M12 15V2m-5 5 5-5 5 5M4 14v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5',
 tap:'M9 11V5a2 2 0 0 1 4 0v6-1a2 2 0 0 1 4 0v1a2 2 0 0 1 4 .5v5c0 7-10 7-13 3L3 13a2 2 0 0 1 3-2l3 3Zm-4-6A6 6 0 0 1 16 2',
 wave:'M7 9q2 3 0 6m3-9q4 6 0 12m3-14q6 8 0 16m3-18q8 10 0 20'
};
function ico(name,n=20,w=1.8){
 const fill={play:'<path d="M6 4.3q0-2 1.7-1l13 7.7q1.7 1 0 2l-13 7.7q-1.7 1-1.7-1Z"/>',stop:'<rect x="5" y="4" width="5" height="16" rx="1.6"/><rect x="14" y="4" width="5" height="16" rx="1.6"/>',
 figma:'<path fill="#F24E1E" d="M12 1H8.3a3.667 3.667 0 0 0 0 7.333H12Z"/><path fill="#ff7262" d="M12 1h3.7a3.667 3.667 0 1 1 0 7.333H12Z"/><path fill="#a259ff" d="M12 8.333H8.3a3.667 3.667 0 0 0 0 7.334H12Z"/><circle fill="#1ABCFE" cx="15.67" cy="12" r="3.67"/><path fill="#0acf83" d="M12 15.667H8.3A3.667 3.667 0 1 0 12 19.333Z"/>',
 nova:'<path d="M1 20V8l5-5v12ZM7 3h5l10 17h-5ZM23 3v12l-5 5V8Z"/>',
 spotify:'<circle cx="12" cy="12" r="12" fill="#24d467"/><path fill="none" stroke="#0c1710" stroke-width="1.7" stroke-linecap="round" d="M4.4 8.4Q12 6 19.4 10M5.6 12Q12.4 10 18 13.5M6.3 15.6Q11.9 14 16.5 16.7"/>',
 person:'<circle cx="12" cy="8" r="4.5"/><path d="M4 21C4 12 20 12 20 21Z"/>',
 };
 return '<svg aria-hidden="true" width="'+n+'" height="'+n+'" viewBox="0 0 24 24" fill="'+(fill[name]?'currentColor':'none')+'">'+(fill[name]||'<path d="'+glyphs[name]+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="'+w+'"/>')+'</svg>'
}
Object.assign(glyphs,{
  candles:'M6 3v3m0 11v4M3.5 6h5v11h-5ZM17 3v6m0 8v4m-2.5-12h5v8h-5Z',
  line:'M3 18l6-8 4.5 4L21 5',
  max:'M4 10V4h6m4 0h6v6m0 4v6h-6m-4 0H4v-6',
  split:'M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m4-16h5a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-5M12 2v20',
  screen:'M4 4h16a2 2 0 0 1 2 2v10H2V6a2 2 0 0 1 2-2ZM8 20h8m-4-4v4',
  chevron:'m6 9 6 6 6-6',switch:'M4 8h15l-4-4M20 16H5l4 4',
  settings:'M3 6h5m4 0h9M8 4h4v4H8ZM3 17h9m4 0h5m-9-2h4v4h-4Z',
  info:'M22 12a10 10 0 1 0-20 0 10 10 0 0 0 20 0M12 11v6m0-10v.5',
  drag:'m8 7-5 5 5 5m8-10 5 5-5 5',pointer:'M4 3l16 9-8 1-4 7Z',
  star:'m12 2 3.1 6.6 7.1.9-5.2 5 1.4 7L12 18l-6.4 3.5 1.4-7-5.2-5 7.1-.9Z',
  plusCircle:'M2 12a10 10 0 1 0 20 0 10 10 0 1 0-20 0M8 12h8m-4-4v8',
  dot:'M8 12a4 4 0 1 0 8 0 4 4 0 0 0-8 0'
});
const btn=(a,t,c='',more='')=>\`<button type="button" data-act="\${a}" class="\${c}" \${more}>\${t}</button>\`;
const named=(a,icon,name,c='')=>btn(a,icon,c,'title="'+name+'" aria-label="'+name+'"');
const price=97428.60,mobile=matchMedia('(max-width:810px)'),quiet=matchMedia('(prefers-reduced-motion: reduce)');
const fmt=(x,d=2)=>Number(x).toLocaleString('en-US',{minimumFractionDigits:d,maximumFractionDigits:d});
const blank=()=>({period:'15m',ma:true,line:false,wide:false,market:false,lev:10,devLev:10,cross:true,leaving:false,unit:'BTC',px:'97428.6',amount:'',tp:false,tpval:'',slval:'',tab:0,star:false,screen:0,orders:[],history:[],pos:[{size:.25,cost:95682.1,lev:10,cross:true},{size:-.08,cost:97950.5,lev:5,cross:false}]});
let model=blank();
const words=['Chart','Order Book','Trade','Positions'];
const periods=['1m','5m','15m','1h','4h','1d'];
const btc=\`<svg width="31" height="31" viewBox="0 0 32 32" aria-hidden="true"><circle fill="#ff9c22" cx="16" cy="16" r="16"/><g transform="rotate(14 16 16)" fill="none" stroke="#fff"><path stroke-width="2.8" d="M9 9.5h9a3.35 3.35 0 0 1 0 6.7h-6 7a3.45 3.45 0 0 1 0 6.9H9M12.5 9v14"/><path stroke-width="1.8" d="M14 6v3.5M18 6v3.5M14 23v3.1m4-3.1v3.1"/></g></svg>\`;
function ticker(){
 const stats=[['Mark Price','97,426.20'],['Index Price','97,419.36'],['Funding / Countdown','<em>0.0100%</em> / <span class="clock">04:00:00</span>'],['24h High','98,256.00'],['24h Low','94,105.50'],['24h Volume (BTC)','82,763.14'],['24h Turnover (USDT)','7.98B']];
 return \`<div class="ticker block">
 <div class="symbol">\${named('favorite',ico('star',19),model.star?'Remove from favorites':'Add to favorites',model.star?'saved':'')}\${btc}<strong>BTCUSDT</strong><small>Perp</small></div>
 <div class="last"><b data-check="weight">97,428.60</b><span>+2.86%</span></div>
 <div class="series">\${stats.map(([n,v])=>\`<div><small>\${n}</small><b>\${v}</b></div>\`).join('')}</div>
 </div>\`;
}
function graph(){
 return \`<div class="block graph"><div class="graphbar">
   <div class="chartSwitch">\${named('candle',ico('candles',19),'Candles',model.line?'':'on')}\${named('line',ico('line',19),'Line chart',model.line?'on':'')}</div>
   <div class="periods">\${periods.map((t,i)=>btn('period'+i,t,t===model.period?'on':'')).join('')}</div>
   \${btn('ma',ico('settings',16)+'<span>MA</span>',model.ma?'on':'')}
   \${named('wide',ico(model.wide?'close':'max',17),model.wide?'Exit full screen':'Expand chart')}
 </div><div class="chart"></div></div>\`
}
function field(key,label,val,suffix,extra=''){
 return \`<label class="field \${key}"><span>\${label}</span><input inputmode="decimal" type="text" autocomplete="off" data-key="\${key}" aria-label="\${label}" value="\${val}" maxlength="13" placeholder="0.00" \${extra}><b>\${suffix}</b></label>\`;
}
function trade(bug){
 let s=model,l=bug?s.devLev:s.lev;
 return \`<div class="block trade">
 <div class="two"><div class="sideSwitch">\${btn('opening','Open',s.leaving?'':'on')}\${btn('closing','Close',s.leaving?'on':'')}</div>
 \${btn('margin',(s.cross?'Cross':'Isolated')+ico('chevron',13),'pill')}\${btn('lever',l+'x'+ico('chevron',13),'pill lev','data-check="lever"')}</div>
 <div class="kinds">\${btn('limit','Limit',s.market?'':'on')}\${btn('market','Market',s.market?'on':'')}\${named('guide',ico('info',16),'Order type details')}</div>
 <div class="available"><span>\${s.leaving?'Available to close':'Available'}</span><b>\${s.leaving?fmt(maxQty(l),3)+' BTC':'12,680.50 USDT'}</b></div>
 <div class="fields" data-check="spacing">\${s.market?'<div class="field market">Best available price</div>':field('px','Price',s.px,'USDT')}
 \${field('amount','Size',s.amount,btn('unit',s.unit+ico('chevron',13)))}</div>
 <div class="size-slider"><input type="range" min="0" max="100" value="0" step="1" aria-label="Order size percentage"><div>\${[0,25,50,75,100].map(n=>btn('pct'+n,n+'%')).join('')}</div></div>
 <div class="est"><span>Est. Margin</span><b class="calculated">0.00 USDT</b></div>
 <div class="subopt">\${btn('tp','<i>'+(s.tp?ico('check',12,3):'')+'</i>TP/SL',s.tp?'checked':'')}\${s.market?'':btn('valid',s.valid||'GTC','valid','title="Time in force"')}</div>
 \${s.tp?'<div class="extras">'+field('tpval','TP',s.tpval,'')+field('slval','SL',s.slval,'')+'</div>':''}
 <div class="buy-sell" data-check="radius">\${btn('long',s.leaving?'Close Short':'Buy / Long','buy')}\${btn('short',s.leaving?'Close Long':'Sell / Short','sell')}</div>
 <div class="est footnote"><span>Est. Value</span><b class="volume">0.00 USDT</b></div>
 </div>\`;
}
function positionPanel(bug){
 let s=model,p=s.pos;
 const columns=['Contract','Size (BTC)','Entry Price','Mark Price','Est. Liq. Price','Margin (USDT)','Unrealized PnL (USDT)','Action'];
 let table='';
 if(!s.tab&&p.length){
 table='<table><thead><tr>'+columns.map(n=>'<th>'+n+'</th>').join('')+'</tr></thead><tbody>'+p.map((r,i)=>{
 let long=r.size>0,gain=Number(((97426.20-r.cost)*r.size).toFixed(6)),fund=r.cost*Math.abs(r.size)/r.lev;
 return \`<tr><td><div class="posname"><i class="\${long?'positive':'negative'}">\${long?'L':'S'}</i>BTCUSDT <small>\${r.cross?'Cross':'Isolated'} \${r.lev}x</small></div></td><td class="\${long?'positive':'negative'}">\${long?'+':''}\${fmt(r.size,3)}</td>
 <td>\${fmt(r.cost)}</td><td>97,426.20</td><td>\${fmt(r.cost*(1+(long?-1:1)*.95/r.lev))}</td><td>\${fmt(fund)}</td>
 <td><b \${i?'':'data-check="color"'} class="\${(gain>=0)!==(bug&&i===0)?'positive':'negative'}">\${gain>=0?'+':''}\${fmt(gain)} (\${gain>=0?'+':''}\${fmt(gain/fund*100)}%)</b></td>
 <td>\${btn('exit'+i,'Close','exit')}</td></tr>\`
 }).join('')+'</tbody></table>'
 }else if(s.tab){
 const data=s.tab===1?s.orders:s.history;
 if(data.length)table='<table><thead><tr><th>Contract</th><th>Side</th><th>Type</th><th>Price (USDT)</th><th>Size (BTC)</th><th>Status</th></tr></thead><tbody>'+data.map((o,i)=>\`<tr><td>BTCUSDT Perp</td><td>\${o.way}</td><td>\${o.kind}</td><td>\${fmt(o.px)}</td><td>\${fmt(o.vol,3)}</td><td>\${s.tab===1?btn('cancel'+i,'Cancel','exit'):o.status}</td></tr>\`).join('')+'</tbody></table>'
 }
 let keys=s.tab?["Contract","Side","Type","Price","Size","Status"]:columns;let count=0;table=table.replace(/<td( ?[^>]*)>/g,(_,attr)=>'<td data-label="'+keys[count++%keys.length]+'"'+attr+'>');return \`<div class="block positions"><div class="p-tabs">\${['Positions ('+p.length+')','Open Orders ('+s.orders.length+')','Order History'].map((t,i)=>btn('pt'+i,t,i===s.tab?'on':'')).join('')}\${btn('snapback',ico('reset',14)+'Reset demo','restore')}</div><div class="table-scroll">\${table||'<p class="none">No '+['open positions','open orders','order history'][s.tab]+'</p>'}</div></div>\`
}
function assets(){
 let gain=Number(model.pos.reduce((n,r)=>n+(97426.2-r.cost)*r.size,0).toFixed(6));
 return \`<div class="block assets"><strong>Futures Assets</strong>\${named('hideAssets',ico(model.hidden?'hide':'eye',16),'Show or hide balances')}
 \${[['Equity',fmt(12680.5+gain)+' USDT'],['Available','12,680.50 USDT'],['Unrealized PnL',(gain>=0?'+':'')+fmt(gain)+' USDT']].map(([a,b],i)=>\`<div><span>\${a}</span><b class="\${i===2?(gain>=0?'positive':'negative'):''}">\${model.hidden?'••••••':b}</b></div>\`).join('')}</div>\`
}
function terminal(bug){
 return \`<section class="terminal \${bug?'dev':'spec'} \${model.wide?'wide':''}" data-screen="\${model.screen}">
 \${ticker()}<div class="mobile-tabs">\${words.map((t,i)=>btn('screen'+i,t,i===model.screen?'on':'')).join('')}</div>
 \${graph()}<div class="block book"></div>\${trade(bug)}\${positionPanel(bug)}\${assets()}</section>\`
}
const sidePx=()=>model.market?price:Number(model.px);
function vol(){return Number(model.amount)/(model.unit==='BTC'?1:(sidePx()||1))}
function maxQty(l){return model.leaving?Math.max(0,...[true,false].map(b=>model.pos.filter(p=>(p.size>0)===b).reduce((a,p)=>a+Math.abs(p.size),0))):12680.5*l/(sidePx()||price)}
function updateValues(){
 for(let node of $$('.terminal .trade')){
 const l=node.closest('.dev')?model.devLev:model.lev;
 const v=sidePx()*vol()||0;
 $('.calculated',node).textContent=fmt(v/l)+' USDT';
 $('.volume',node).textContent=fmt(v)+' USDT';
 const r=$('[type=range]',node);r.value=Math.min(100,vol()/maxQty(l)*100||0);r.style.setProperty('--f',r.value+'%');
 }
}
function changeType(m,real){return {...m,market:!m.market,lev:real?10:m.lev}}
function mountWidgets(scope=document,staticView=false){
 $$('.chart',scope).forEach(host=>{if(host.clientWidth>0&&window.drawChart)drawChart(host,model.period,model.ma,{price,line:model.line})});
 $$('.book',scope).forEach(host=>{if(host.clientWidth>0&&window.drawBook)drawBook(host,{price,mark:97426.2,static:staticView,onPrice:p=>{
 if(stage!==0||!host.isConnected)return;
 stopTour();model.px=String(+p.toFixed(2));model.market=false;model.screen=2;refreshTrading();
 }})});updateValues()
}
function refreshTrading(all=false){
 if(stage!==0)return;
 if(all||mobile.matches||zoom){paintTerminals();return}
 for(const t of $$('.marketplace .terminal')){
 let bug=t.classList.contains('dev');
 $('.trade',t).outerHTML=trade(bug);$('.assets',t).outerHTML=assets();$('.positions',t).outerHTML=positionPanel(bug);
 }
 updateValues();
}
function choosePct(p){
 const l=mode==='spec'?model.lev:model.devLev;
 model.amount=p?String(Math.floor(maxQty(l)*(model.unit==='BTC'?1:sidePx())*p/100*(model.unit==='BTC'?1000:100))/(model.unit==='BTC'?1000:100)):'';
 $$('[data-key="amount"]').forEach(n=>n.value=model.amount);updateValues();
}
function showDialog(title,body,apply,action='Confirm'){
 const d=document.createElement('dialog');d.className="pop";
 d.innerHTML='<div class="d-head">'+title+named('dismiss',ico('close'),'Close')+'</div>'+body+(apply?'<div class="d-actions">'+btn('dismiss','Cancel','quiet')+btn('confirm',action,'primary')+'</div>':'');
 document.body.append(d);d.showModal();
 d.addEventListener('close',()=>d.remove());
 d.onclick=e=>{let a=e.target.closest('button')?.dataset.act;if(a==='confirm'){d.close();apply(d)}else if(e.target===d||a==='dismiss')d.close()};
 return d;
}
const showMsg=(t,m)=>showDialog(t,'<p>'+m+'</p>'+btn('dismiss','Got it','primary fill'));
function enterOrder(long){
 const s=model,l=mode==='spec'?s.lev:s.devLev;
 const size=vol(),px=sidePx();
 if(!size||!px||size>maxQty(l)+1e-7)return showMsg('Check order size','Enter a valid price and size or use the slider to set your demo order size.');
 const way=s.leaving?(long?'Close Short':'Close Long'):(long?'Buy / Long':'Sell / Short');
 const kind=s.market?'Market':'Limit';
 let targets=s.pos.filter(r=>(r.size<0)===long);
 if(s.leaving&&size>targets.reduce((v,r)=>v+Math.abs(r.size),0)+.000001)return showMsg('Position too small','Reduce the size or close a single position from the Positions tab.');
 const item={vol:size,px,kind,way};
 showDialog('Confirm demo order','<p>BTCUSDT Perp '+way+' '+l+'x</p><p>'+kind+' '+fmt(px)+' USDT / '+fmt(size,4)+' BTC</p>'+(s.tp?'<p>TP '+(s.tpval||'Not set')+'  SL '+(s.slval||'Not set')+'</p>':'')+'<small>Demo only. Prices and balances are simulated. No live orders will be sent.</small>',()=>{
 if(!s.market){s.orders.unshift(item);s.tab=1}
 else{if(!s.leaving)s.pos.unshift({size:size*(long?1:-1),cost:price,lev:l,cross:s.cross});else{let rest=size;for(const r of targets){let off=Math.min(Math.abs(r.size),rest);r.size-=Math.sign(r.size)*off;rest-=off}s.pos=s.pos.filter(r=>Math.abs(r.size)>1e-8)}
 s.history.unshift({...item,status:'Filled (demo)'});s.tab=0}
 s.amount='';s.screen=3;refreshTrading()
 },'Place demo order')
}
function tradeAction(a){
 let s=model;
 if(/^period/.test(a)){s.period=periods[+a.slice(6)];refreshTrading(true);return}
 if(/^pct/.test(a)){choosePct(+a.slice(3));return}
 if(/^pt\\d/.test(a))s.tab=+a[2];
 else if(/^screen/.test(a))s.screen=+a[6];
 else if(/^cancel/.test(a))s.history.unshift({...s.orders.splice(+a.slice(6),1)[0],status:'Canceled'});
 else if(/^exit/.test(a)){let i=+a.slice(4),p=s.pos[i];showDialog('Close demo position','<p>BTCUSDT Perp '+fmt(Math.abs(p.size),3)+' BTC</p><small>This closes the position at the simulated market price. No live order will be sent.</small>',()=>{s.pos.splice(i,1);s.history.unshift({kind:'Market',px:price,vol:Math.abs(p.size),way:p.size>0?'Close Long':'Close Short',status:'Filled (demo)'});refreshTrading()},'Close position');return}
 else switch(a){
 case 'ma':s.ma=!s.ma;break;
 case 'line':case 'candle':s.line=a==='line';break;
 case 'wide':s.wide=!s.wide;break;
 case 'favorite':s.star=!s.star;break;
 case 'opening':case 'closing':s.leaving=a==='closing';s.amount='';break;
 case 'limit':case 'market':if((a==='market')!==s.market){s.devLev=changeType({...s,lev:s.devLev},true).lev;s.market=!s.market}break;
 case 'hideAssets':s.hidden=!s.hidden;break;
 case 'tp':s.tp=!s.tp;break;
 case 'unit':s.unit=s.unit==='BTC'?'USDT':'BTC';s.amount='';break;
 case 'valid':s.valid=({GTC:'IOC',IOC:'FOK',FOK:'GTC'})[s.valid||'GTC'];break;
 case 'snapback':model=blank();break;
 case 'long':case 'short':enterOrder(a==='long');return;
 case 'guide':showMsg('Order types','Limit orders stay in Open Orders. Market orders fill at the demo price and update your positions. All data stays on this page.');return;
 case 'lever':{
 let v=mode==='spec'?s.lev:s.devLev;
 const d=showDialog('Adjust leverage',\`<p>BTCUSDT Perp</p><strong class="large-num">\${v}x</strong><input aria-label="Leverage" type="range" min="1" max="50" value="\${v}"><div class="choices">\${[1,5,10,20,30,50].map(n=>btn('opt'+n,n+'x')).join('')}</div>\`,d=>{s.lev=s.devLev=+d.querySelector('input').value;refreshTrading()});
 let r=$('input',d);r.oninput=()=>$('.large-num',d).textContent=r.value+'x';$$('.choices button',d).forEach(b=>b.onclick=()=>{r.value=parseInt(b.textContent);r.oninput()});return}
 case 'margin':{
 const d=showDialog('Margin mode','<div class="options">'+['Cross','Isolated'].map((t,i)=>btn('op',t,(i===0)===s.cross?'on':'')).join('')+'</div><small>This change applies to the demo only.</small>',d=>{s.cross=$('.options .on',d).textContent==='Cross';refreshTrading()});
 $$('.options button',d).forEach(b=>b.onclick=()=>{$('.options .on',d).classList.remove('on');b.classList.add('on')});return}
 default:return
 }
 refreshTrading(['ma','line','candle','wide','favorite','snapback'].includes(a));
}
document.addEventListener('input',e=>{
 let el=e.target;if(stage!==0||!el.closest('.terminal'))return;stopTour();
 if(el.type==='range'){choosePct(+el.value);return}
 let k=el.dataset.key;if(!k)return;
 let t=el.value.replace(/[^0-9.]/g,'').replace(/(\\..*)\\./g,'$1');
 model[k]=t;$$('[data-key="'+k+'"]').forEach(n=>{if(n.value!==t)n.value=t});updateValues();
});

const main=$('main'),captions=['Compare','Setup','Issues','QA report'];
const cases=[
 ['weight','Last price too light','Ticker','Set the last price to font weight 700.','Check the font weight of the last BTCUSDT price.',0],
 ['spacing','Excess field spacing','Order entry','Leave 10 px between the price and quantity fields.','Select Limit and measure the gap between the input fields.',2],
 ['radius','Button radius too large','Order entry','Use an 8 px corner radius on both order buttons.','Select Open and check the corners of both order buttons.',2],
 ['color','Profit shown in red','Positions','Show profits in green and losses in red.','Check the unrealized P&L color for the first long position.',3],
 ['lever','Leverage resets','Order flow','Keep the selected leverage when the order type changes.','Set leverage to 20x, then switch from Limit to Market.',2]
].map(([key,title,part,fix,path,screen],i)=>({key,title,part,fix,path,screen,index:i,id:'UI-0'+(i+1)}));
const scopes=['Typography','Spacing','Components','P&L colors','Order flow'];
let stage=0,mode='spec',cut=57,zoom=false,tour=0,playing=false,tourTick=0,scanning=false,done=false,verifying=false,selected=0,items=[],flags=cases.map(()=>true),reportTab='issues',before=false,scanStep=0,fxTimer=0,piece=0;
const current=()=>items[selected];
const toolbtn=(a,t,icon='arrow')=>btn(a,t+ico(icon,17,2),'primary');
const specTag=()=>ico('figma',17)+'Design',devTag=()=>ico('globe',16)+'Live build';
const names=['spec','dev','split'];
function header(){
 document.body.dataset.stage=stage;
 $('#trail').innerHTML=captions.map((label,i)=>btn('nav'+i,(i<stage?ico('check',13):'<i></i>')+label,i===stage?'now':'',i===stage?'aria-current="step"':(i>Math.max(1,items.length?3:stage)||scanning||verifying?'disabled':''))).join('<span></span>');
 $('#brand').innerHTML=ico('scan',25,2.2);
 $('[data-act=reset]').innerHTML=ico('reset',17);
 const b=$('[data-act=auto]');b.innerHTML=ico(playing?'stop':'play',13)+(playing?'Stop demo':'Play demo');
 b.setAttribute('aria-pressed',String(playing))
}
function paintTerminals(){
 let m=$('.marketplace');if(!m)return;
 m.style.setProperty('--cut',cut+'%');
 m.innerHTML=mode==='split'?terminal(false)+terminal(true).replace('terminal dev','terminal dev clip')+\`<div class="split-line" role="slider" tabindex="0" aria-label="Drag to compare the design with the live build" aria-valuenow="\${cut}" aria-valuemin="3" aria-valuemax="97"><b>\${ico('drag',21,2)}</b></div>\`:terminal(mode==='dev');
 mountWidgets(m,mode==='split');
 if(zoom)addLens(m);
 if(mode==='split'){
  const heads=document.createElement('div');heads.className='compare-caption';
  heads.innerHTML='<b>Left · Design</b><b>Right · Live build</b>';
  m.append(heads)
 }
}
function compare(){
 main.innerHTML=\`<div class="workspace"><div class="project"><span class="brandword">\${ico('nova',24)}Nova</span>Futures<small>Demo</small></div>
 <div class="switch">\${[specTag(),devTag(),ico('split',16)+'Compare'].map((t,i)=>btn('mode'+i,t,mode===names[i]?'on':'','aria-pressed="'+(mode===names[i])+'"')).join('')}</div>
 <div class="rightTools">\${named('zoom',ico('zoom',18),zoom?'Hide magnifier':'Show magnifier','lens-btn '+(zoom?'on':''))}\${toolbtn('setup','Open Design QA')}</div></div>
 <div class="marketplace"></div>\`;
 paintTerminals()
}
function addLens(m){
 const lens=document.createElement('div');lens.className='loupe';
 const enlarged=document.createElement('div');enlarged.className='enlarged';
 enlarged.style.width=m.clientWidth+'px';enlarged.style.height=m.clientHeight+'px';enlarged.inert=true;
 enlarged.innerHTML=m.innerHTML;
 lens.append(enlarged);lens.setAttribute('aria-hidden',true);m.append(lens);
 m.onpointermove=e=>{
 if(!zoom||e.target.closest('.split-line')){lens.hidden=true;return}
 const r=m.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
 lens.hidden=false;lens.style.left=x+'px';lens.style.top=y+'px';enlarged.style.transform='scale(1.95) translate('+(-x)+'px,'+(-y)+'px)'
 };
 m.onpointerleave=()=>{lens.hidden=true};lens.hidden=true;
}
function moveCut(x){
 cut=Math.min(97,Math.max(3,x));$('.marketplace')?.style.setProperty('--cut',cut+'%');$('.split-line')?.setAttribute('aria-valuenow',Math.round(cut))
}
document.addEventListener('pointerdown',e=>{
 const line=e.target.closest('.split-line');
 if(!e.target.closest('[data-act=auto]')&&playing)stopTour();
 if(!line)return;
 const r=line.parentNode.getBoundingClientRect();
 line.setPointerCapture(e.pointerId);
 line.onpointermove=ev=>moveCut((ev.clientX-r.left)/r.width*100);
 line.onlostpointercapture=()=>{line.onpointermove=null};
});
function scopeBtn(i){
 return btn('scope'+i,'<i>'+(flags[i]?ico('check',13,3):'')+'</i>'+scopes[i],'scope '+(flags[i]?'checked':''),'aria-pressed="'+flags[i]+'"')
}
function configure(){
 const total=flags.filter(Boolean).length;
 let joint=flags[4]&&flags.slice(0,4).some(Boolean);
 main.innerHTML=\`<div class="setup-wrap"><div class="mac">
 <aside><div class="lights"><i></i><i></i><i></i></div>
 <strong>\${ico('scan',24)}Design QA</strong><div class="folder">\${ico('folder',18)}Nova Exchange</div>
 <small>Review type</small>
 \${btn('design',ico('design',19)+'Design review',flags.slice(0,4).some(Boolean)?'chosen':'')}
 \${btn('product',ico('flow',19)+'Product review',flags[4]?'chosen':'')}
 <div class="joint">\${btn('joint','Combined review<i></i>',joint?'chosen':'','role="switch" aria-checked="'+!!joint+'"')}</div>
 <div class="spacer"></div>
 \${btn('nav0',ico('back',18)+'Back to futures')}</aside>
 <article>
 <div class="setup-head"><h2>\${joint?'Combined review':flags[4]?'Product review':'Design review'}</h2><span class="local"><i></i>Local demo</span></div>
 <h4>Platform <small>1 selected</small></h4>
 <div class="platforms"><span>\${ico('screen',19)} Web</span><small>BTCUSDT Perpetual</small>\${ico('check',16,2.6)}</div>
 <h4>Checks <small>\${total} selected</small>\${btn('all',total===5?'Clear all':'Select all')}</h4>
 <div class="scope-list">\${flags.map((_,i)=>scopeBtn(i)).join('')}</div>
 <div class="divide"></div>
 <h4>Sources <small>2 of 2 loaded</small></h4>
 <div class="source"><span>Figma file</span>\${btn('source0',specTag()+'<b>Nova / Futures / Default</b>'+ico('up',16))}</div>
 <div class="source"><span>Live build</span>\${btn('source1',devTag()+'<b>Nova / BTCUSDT / Perpetual</b>'+ico('up',16))}</div>
 <div class="spacer"></div>
 <div class="mac-actions"><span>\${total?'Local demo only. No external connections.':'Select at least one check'}</span>
 \${btn('scan','Start review'+ico('arrow',18),'primary',total?'':'disabled')}</div>
 </article>
 </div></div>\`;
}
function measure(term,k){
 const el=$('[data-check='+k+']',term);
 const style=getComputedStyle(k==='radius'?el.firstElementChild:el);
 if(k==='weight')return style.fontWeight;
 if(k==='spacing')return style.rowGap.replace('px',' px');
 if(k==='radius')return style.borderTopLeftRadius.replace('px',' px');
 if(k==='color')return '#'+style.color.match(/\\d+/g).map(n=>Number(n).toString(16).padStart(2,'0')).join('').toUpperCase();
 return el.textContent;
}
function audit(fixed=false){
 const baseline=model;
 model=blank();
 const test=document.createElement('div');test.className='probe';test.inert=true;
 test.innerHTML=terminal(false)+terminal(!fixed);
 document.body.append(test);
 const [l,r]=$$('.terminal',test);
 const list=cases.filter(c=>flags[c.index]).map(c=>{
 if(c.key==='lever'){
 const trial={...model,lev:20};
 for(const t of [l,r]){$('.lev',t).textContent=changeType(trial,t.classList.contains('dev')).lev+'x'}
 }
 const expected=measure(l,c.key),actual=measure(r,c.key);
 return {...c,expected,actual,sample:$('[data-check='+c.key+']',l).textContent,pass:expected===actual}
 });
 test.remove();model=baseline;return list;
}
function startScan(){
 if(!flags.some(Boolean))return;window.scrollTo(0,0);
 done=false;selected=0;items=audit();stage=2;scanning=true;scanStep=0;reportTab='issues';before=false;
 render();
 const delay=quiet.matches?130:440;
 function tick(){
 if(!scanning||stage!==2)return;
 if(scanStep===items.length){
 scanning=false;selected=0;header();locate();return;
 }
 let x=items[scanStep++];$('.scanlabel').textContent='Checking '+scopes[x.index];$('.progressnum').textContent=scanStep+' / '+items.length;
 $('.beam').style.setProperty('--p',100*scanStep/items.length+'%');
 fxTimer=setTimeout(tick,delay)
 }
 fxTimer=setTimeout(tick,160);
}
function locate(){
 const entry=current();model=blank();model.screen=entry.screen;
 if(entry.key==='lever'){model.lev=20;model.devLev=10;model.market=true}
 let after=done&&!before;
 main.innerHTML=\`<div class="workspace results"><div class="stage-title">\${scanning?'<b class="scanlabel">Comparing screens</b><small class="progressnum"></small>':'<i class="signal '+(after?'ok':'')+'"></i>'+(after?'Passed':items.length+' issues found')}</div>
 \${scanning?'':\`<div class="issue-nav">\${items.map((it,i)=>btn('item'+i,['Last price','Inputs','Order buttons','P&L','Leverage'][it.index],i===selected?'on':'')).join('')}</div>\`}
 <div class="rightTools">\${scanning?btn('nav1','Cancel','quiet'):toolbtn('report','View report')}</div></div>
 <div class="marketplace review">\${terminal(!after)}\${scanning?'<div class="beam"></div>':''}</div>\`;
 const m=$('.marketplace');$('.terminal',m).inert=true;mountWidgets(m,true);
 if(!scanning)mark();
}
function mark(){
 const entry=current(), m=$('.marketplace');if(!m||!entry)return;
 $$('.bbox,.tip',m).forEach(el=>el.remove());
 const target=$('[data-check='+entry.key+']',m);
 if(!target||!target.offsetWidth)return;
 if(entry.key==='color'){
 const box=$('.table-scroll',m);box.scrollLeft=Math.max(0,target.offsetLeft-box.offsetLeft-box.clientWidth+target.offsetWidth+40);
 }
 const a=target.getBoundingClientRect(),p=m.getBoundingClientRect(),left=a.left-p.left,top=a.top-p.top;
 const ok=done&&!before;
 const rect=document.createElement('div');rect.className='bbox'+(ok?' fixed':'');rect.style.cssText='left:'+(left-5)+'px;top:'+(top-5)+'px;width:'+(a.width+10)+'px;height:'+(a.height+10)+'px';
 m.append(rect);
 const tip=document.createElement('div');tip.className='tip'+(ok?' fixed':'');
 const v=ok?entry.expected:entry.actual;
 tip.innerHTML=\`<small>\${entry.id}   /   \${entry.part}</small><strong>\${ok?'Fixed · '+scopes[entry.index]:entry.title}</strong><p>Design <b>\${entry.expected}</b><span></span> Actual <em>\${v}</em></p><div>\${btn('jump',selected===items.length-1?'First':'Next','next-mark')}\${btn('report','Details'+ico('right',13))}</div>\`;
 m.append(tip);
 const w=tip.offsetWidth,h=tip.offsetHeight;
 const vertical=entry.key==='weight'||entry.key==='color'||mobile.matches;
 let x=vertical?left+(a.width-w)/2:left-w-25;
 let y=vertical?(top>h+30?top-h-20:top+a.height+22):top+(a.height-h)/2;
 tip.style.left=Math.min(p.width-w-12,Math.max(12,x))+'px';tip.style.top=Math.min(p.height-h-12,Math.max(10,y))+'px';
}
const simpleVal=v=>v.startsWith('#')?'<i style="background:'+v+'"></i>'+v:v;
function specimen(c,actual){
 const val=actual?c.actual:c.expected;
 if(c.key==='color')return '<b class="pnl" style="color:'+val+'">'+c.sample+'</b>';
 if(c.key==='weight')return '<div class="quote"><b style="font-weight:'+val+'">97,428.60</b><small>+2.86%</small></div>';
 if(c.key==='lever')return '<div class="leverage">Cross <b>'+val+ico('chevron',14)+'</b></div><div class="limit-tabs">Limit <strong>Market</strong></div>';
 if(c.key==='radius')return '<div class="exbtn" style="--r:'+parseFloat(val)+'px"><b>Open long</b><b>Open short</b></div>';
 return '<div class="exfield" style="gap:'+parseFloat(val)+'px"><div>Price <b>97428.6 USDT</b></div><div>Quantity <b>0.00 BTC</b></div></div>';
}
function report(){
 let it=current(),ok=done&&!before;
 main.innerHTML=\`<div class="report-wrap"><div class="reader">
 <div class="r-head"><strong>QA report</strong><div class="rtabs">\${btn('issues','Issues','issues'===reportTab?'sel':'')}\${btn('history','Retest history','history'===reportTab?'sel':'')}</div>\${btn('export',ico('export',15)+'Export report','export')}</div>
 <div class="summary"><div><h2>Nova · Perpetuals <span class="badge \${ok?'passed':''}">\${ok?'Passed':'Open'}</span></h2><small>Web / BTCUSDT / \${done&&!before?'Retest':'Initial review'} · Sample data</small></div>
 <div class="stats">\${[['Checks',items.length],['Open',ok?0:items.length],['Passed',ok?items.length:0]].map(([a,b])=>'<div><b>'+b+'</b>'+a+'</div>').join('')}</div></div>
 \${reportTab==='issues'?\`<div class="r-body"><aside><h4>\${ok?'Passed':'Open'} <small>\${items.length} issues</small></h4>
 <div class="issue-list">\${items.map((c,i)=>btn('item'+i,'<span>'+c.id+' '+c.part+'</span><strong>'+c.title+'</strong>',selected===i?'sel':'')).join('')}</div></aside>
 <article><div class="r-nav"><span>\${it.id}</span><b>\${selected+1} / \${items.length}</b>\${named('prev',ico('left',16),'Previous')}\${named('jump',ico('right',16),'Next')}</div>
 <h3>\${it.title}</h3>
 <p>\${it.path}</p>
 <div class="evidence">\${[0,1].map(i=>\`<section><strong>\${i?devTag():specTag()}</strong><div class="proof \${i?(ok?'pass':'fail'):''}"><div>\${specimen(it,i&&!ok)}</div></div><div class="value">\${i?'Actual':'Expected'} <b>\${simpleVal(i&&!ok?it.actual:it.expected)}</b></div></section>\`).join('')}</div>
 <div class="fix"><strong>\${ico('scan',17)}Expected behavior</strong>\${it.fix}</div>
 </article></div>\`:
 \`<div class="history"><h3>Retest history</h3><p>Only selected issues are retested. Each issue keeps its original ID.</p>
 <table><thead><tr><th>ID</th><th>Issue</th><th>Expected</th><th>Initial review</th><th>Retest</th></tr></thead><tbody>\${items.map(c=>\`<tr><td>\${c.id}</td><td>\${c.title}</td><td>\${c.expected}</td><td>\${c.actual}</td><td>\${done?c.retested+' Passed':'Pending'}</td></tr>\`).join('')}</tbody></table></div>\`}
 <div class="r-foot">\${btn('nav2',ico('back',17)+'Back to issues')}<span>\${done?'Initial review saved':'Fixes apply only to this demo.'}</span>
 \${done?btn('diff',before?'View retest':'Compare with original','blue')+btn('reset','Run again','blue solid'):btn('recheck',verifying?'Retesting…':'Simulate fix and retest'+ico('arrow',16),'blue solid',verifying?'disabled':'')}</div>
 </div></div>\`
}

const film=document.createElement('div');film.id='film';document.body.append(film)
const put=(id,html='',cls='',root=film)=>{
 const e=document.createElement('div');e.id=id;e.className='placed '+cls;e.innerHTML=html;root.append(e);return e
}
const smooth=t=>t*t*t*(10+t*(-15+t*6));
const range=(time,start,end)=>Math.min(1,Math.max(0,(time-start)/(end-start)));
const fly=t=>1-Math.pow(1-t,4);
const interp=(a,b,p)=>a+(b-a)*p
let time=0
const progress=(a,b,f=smooth)=>f(range(time,a,b))
const active=(a,b,c=80,d=81)=>progress(a,b)*(1-progress(c,d))
const alpha=(el,v)=>{
 if(v<.00001){el.style.opacity='0';el.style.visibility='hidden';return}
 el.style.visibility='visible';el.style.opacity=Math.min(1,v)
}
const pose=(node,x,y,z=1,o=1,angle=0)=>{
 alpha(node,o);if(o<.00001)return;
 node.style.transform='translate('+x+'px,'+y+'px) '+(angle?'rotate('+angle+'deg) ':'')+'scale('+z+') translate(-50%,-50%)'
}
const absolute=(node,x,y,z=1,o=1)=>{
 alpha(node,o); if(o>.00001)node.style.transform='translate('+x+'px,'+y+'px) scale('+z+')'
}
const place=(el,p,o=1)=>{let [x,y,s]=p;pose(el,x,y,s,o)}
const rect=(n,r)=>{const a=n.getBoundingClientRect(),b=r.getBoundingClientRect();return {x:a.x-b.x,y:a.y-b.y,w:a.width,h:a.height,cx:a.x-b.x+a.width/2,cy:a.y-b.y+a.height/2}}
const on=(p,a)=>[p[0]+a.cx*p[2],p[1]+a.cy*p[2]]
const midway=(a,b,k)=>a.map((v,i)=>interp(v,b[i],k))
const track=(pairs)=>{
 let v=pairs[0][1];
 for(let i=1;i<pairs.length;i++){
  const [t,b,e]=pairs[i],ta=pairs[i-1][0];if(time<=t)return midway(v,b,progress(ta,t,e||smooth));v=b;
 }
 return v;
}
const eased=(s,a,b)=>s.style.transform='translateY('+a+'px) scale('+b+')';
const click=(t,span=.26)=>Math.sin(Math.PI*range(time,t-.07,t+span-.07))**2;
const inner=(name,el,root=film)=>{const n=put(name);n.replaceChildren(el);return n};
const glow=put('glow','','screenGlow');
items=audit();
let ui={};
function buildScenes(){
 model=blank();model.lev=model.devLev=20;
 for(const kind of ['spec','dev']){
  const real=kind==='dev';
  const n=put(kind,'<div class="device">'+terminal(real)+'</div><div class="labelTop">'+(real?ico('globe',40)+'Live website':ico('figma',40)+'Figma design')+'</div>','stageBoard');
  mountWidgets(n,true);ui[kind]=n;
  $('.restore',n).style.visibility='hidden';
 }
 ui.title=put('question','Design Fidelity Review')
 ui.title.innerHTML=ui.title.textContent.split(' ').map(c=>'<span>'+c+'</span>').join(' ')
 configure();
 const mac=$('.mac');film.insertBefore(mac,ui.spec);mac.classList.add('placed');ui.mac=mac;
 $('.joint i',mac).innerHTML='<u></u>';
 $('.mac-actions span',mac).textContent='Nova Exchange  /  BTCUSDT Perpetual';
 $('.mac-actions .primary',mac).innerHTML='Start review'+ico('arrow',18);
 $('.local',mac).innerHTML='<i></i> Demo project';
 $('[data-act=nav0]',mac).innerHTML=ico('time',17)+'Recent reviews';
 $('.setup-head h2',mac).classList.add('titleApp');
 $$('aside>button',mac)[1].insertAdjacentHTML('afterend','<button style="color:#bbb">'+ico('code',19)+'Dev checks</button><button style="color:#bbb">'+ico('report',18)+'QA checks</button>');
 ui.sources=$$('.source button',mac);ui.sources.forEach((n,i)=>{n.innerHTML='<span style="display:flex;align-items:center;gap:8px">'+(i?ico('globe',17):ico('figma',18))+'<b style="margin:0">Nova / '+(i?'BTCUSDT Perpetual · Web':'Perpetuals · Design')+'</b></span><i>'+ico('check',12,2.8)+'</i>'});
 ui.switchEl=$('.joint i',mac);ui.action=$('.mac-actions .primary',mac);
 ui.screen=put('live','<div class="device">'+terminal(true)+'</div>','stageBoard');
 mountWidgets(ui.screen,true);$('.restore',ui.screen).style.visibility='hidden'
 ui.panel=$('.trade',ui.screen);
 const lev=$('.lev',ui.panel);
 lev.innerHTML='<span class="lev-clip"><span class="val20">20x</span><span class="val10">10x</span></span>'+ico('chevron',13);
 ui.levVal=$('.lev-clip',lev);
 const f=$('.px',ui.panel);f.style.position='relative';f.insertAdjacentHTML('beforeend','<div class="to-market" style="position:absolute;inset:0;background:#202429;color:#b5bac0;display:flex;align-items:center;padding-left:12px;border-radius:inherit;font-size:13px">Best available price</div>')
 ui.layer=put('light-slice','<div class="scanSlice"></div><div class="beamline"></div>','mounted',ui.screen);
 ui.status=put('stateStrip',ico('frame',23)+'Checking');
 ui.marks=items.map((it,i)=>{let p=put('issue'+i,'<div class="pin">0'+(i+1)+'</div>','highlight',ui.screen);p.dataset.name=it.key;return p});
 ui.dim=put('dim','<svg width="1440" height="810" viewBox="0 0 1440 810"><path fill="#040507" fill-rule="evenodd"/></svg>');
 ui.shade=$('path',ui.dim);ui.fillHole=ui.shade.cloneNode(false);ui.shade.after(ui.fillHole);
 ui.focus=put('focus','<div class="clue">UI-05</div>','focuspad');
 ui.cards=[4,3].map(i=>{
  const it=items[i];
  return put('card'+(i+1),'<div class="rubric">'+it.id+' / '+it.part+'</div><h3>'+it.title+'</h3><div class="values"><div><span>'+specTag()+'</span><b>'+simpleVal(it.expected)+'</b></div><div><span>'+devTag()+'</span><b>'+simpleVal(it.actual)+'</b></div></div>','cinema-card')
 });
 selected=3;done=false;reportTab='issues';report();ui.reader=$('.reader');film.append(ui.reader);ui.reader.classList.add('placed');
 $('.summary small',ui.reader).textContent='Web / BTCUSDT / Initial review';
 $('.r-foot span',ui.reader).textContent='Only failed checks will run again';
 const re=$('[data-act=recheck]',ui.reader);re.innerHTML='Verify fixes'+ico('arrow',16);
 $('.proof.fail>div',ui.reader).classList.add('real-pnl');
 items.forEach(it=>it.retested=it.expected);done=true;reportTab='history';report();
 ui.fixed=$('.reader');film.append(ui.fixed);ui.fixed.classList.add('placed','fixedReport');
 $('.summary small',ui.fixed).textContent='Web / BTCUSDT / Retest results';
 $('.r-foot',ui.fixed).innerHTML='<span style="display:flex;align-items:center;gap:6px">'+ico('time',15)+'Initial results saved</span><button class="blue" style="margin-left:auto">Compare results</button>';
 $$('.history td:last-child',ui.fixed).forEach((n,i)=>{n.innerHTML='<span class="accepted">'+items[i].expected+' '+ico('check',15,2.6)+'Pass</span>'});
 $('.history p',ui.fixed).textContent='Compare each fix with its original issue.';
 ui.lock=put('outro','<svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="white" stroke-width="5.2"><path pathLength="1" d="M22 6H13Q6 6 6 13V22 M42 6H51Q58 6 58 13V22 M58 42V51Q58 58 51 58H42 M22 58H13Q6 58 6 51V42"/><path pathLength="1" d="M20 32l9 9 16-19"/></svg><span>Design QA</span>');
 ui.cred=put('credit','Designed by <b>MIMO</b> · Built with AI');
 ui.heroDatum=put('heroDatum','<b>'+items[3].sample+'</b>');
 ui.success=put('success','<svg viewBox="0 0 64 64" width="76" height="76" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="5.2"><path pathLength="1" d="M20 32l9 9 16-19"/></svg>');
 ui.lift=put('lift');film.insertBefore(ui.lift,ui.lock);
 ui.change=put('change','<b>5</b>');
 ui.heights=[];
 ui.marks.forEach((e,i)=>{e.insertAdjacentHTML('afterbegin','<div class="pulse"></div>')});
 ui.jointRing=put('jointRing');
 ui.status.innerHTML='<span class="laser">'+ico('frame',23,1.7)+'</span><span id="evalText">Comparing screens</span><b id="counter">0</b>';
 $('.history tr:last-child .accepted svg',ui.fixed).style.opacity=0;
 $('.real-pnl',ui.reader).style.visibility='hidden';
 ui.cards.forEach((n,i)=>{
 const value=$$('.values b',n)[1];value.innerHTML='<span class="slot">'+value.innerHTML+'</span>';
 });
 ui.ripple=put('ripple');ui.pointer=put('pointer','<svg width="31" height="36" viewBox="0 0 28 32"><path d="M3 3 24 18 14.5 19 9 28Z" stroke="#0e1013" stroke-width="1.4" stroke-linejoin="round" fill="#fff"/></svg>');
}
function setupCoords(){
 let m=ui.mac,u=ui.screen,r=ui.reader;
 ui.macSlots=ui.sources.map(n=>rect(n,m));
 ui.switchRect=rect(ui.switchEl,m);
 ui.startRect=rect(ui.action,m);
 ui.targets=items.map(it=>rect($('[data-check='+it.key+']',u),u));
 ui.marketRect=rect($('[data-act=market]',u),u);
 ui.levRect=rect($('.lev',u),u);
 ui.recheckRect=rect($('[data-act=recheck]',r),r);
 ui.proofRect=rect($('.proof.fail',r),r);
 ui.badgeTarget=rect($('.real-pnl',ui.reader),ui.reader);
 ui.focalText=rect($('.real-pnl b',ui.reader),ui.reader);
 ui.focalInitial=rect($('.real-pnl',ui.reader),ui.reader);
 ui.checkEnd=rect($$('.history .accepted svg',ui.fixed).at(-1),ui.fixed);
 ui.lockIcon=rect($('svg',ui.lock),ui.lock);
 ui.lockWidth=ui.lock.offsetWidth;
 ui.rows=$$('.ob-entry',u).map((el,i)=>[el,parseFloat(el.style.getPropertyValue('--ob-depth'))||.12]);
 ui.macSize=[m.offsetWidth,m.offsetHeight];
 ui.repSize=[r.offsetWidth,r.offsetHeight];
 ui.fixedSize=[ui.fixed.offsetWidth,ui.fixed.offsetHeight];
}
const anchor=(p,size)=>[p[0]-size[0]*p[2]/2,p[1]-size[1]*p[2]/2,p[2]]
const bend=x=>x<.36?x*x*(1.5-.5*x/.36)/(.36*.36)*.36:1-(1-x)**2/.64
// Both branches meet at (.38,.38) at velocity 2. All shots share this timing.
const swift=x=>x<.38?x*x/.38:1-(1-x)**2/.62
const roll=t=>t*t*(3-2*t)
const snap=t=>1-Math.cos(1.84*Math.PI*t)*Math.pow(1-t,3.1)
const rise=t=>Math.pow(t,2.65)
const move=(a,b,t)=>interp(a,b,t)
const met=(t,d=.16)=>Math.sin(range(time,t,t+d)*Math.PI)
const phase=(s,k)=>{const n=range(time,s,s+k);return Math.sin(n*Math.PI)**2}
function pointer(xy,opacity,taps,mag=1.16){
 if(opacity<.00001)return
 let p=0;
 for(const t of taps){const v=range(time,t,t+.31);p+=met(t-.073,.18);if(v>0&&v<1)pose(ui.ripple,...xy,.21+fly(v)*.81,(1-v)**2*opacity)}
 absolute(ui.pointer,...xy,mag*(1-.21*p),opacity)
}
function setupPos(){
 return anchor(track([[0,[720,555,.7]],[1.99,[720,555,.7]],[2.82,[720,404,1.126],swift],[3.3,[720,405,1.153]],
 [3.74,[720,405,1.153]],[4.45,[649,369,1.263],swift],[4.68,[649,369,1.263]],[5.29,[720,405,.95]]]),ui.macSize)
}
function writeLabel(node,text){if(node.textContent!==String(text))node.textContent=text}
function opening(){
 let t=time,m=ui.mac,mp=setupPos()
 absolute(m,...mp,active(1.995,2.43,5.04,5.27))
 // One centred heading, rising with the two boards.
 const leaveTitle=progress(1.94,2.22)
 pose(ui.title,720,152,1,active(.56,.72,2.09,2.27))
 $$('span',ui.title).forEach((span,i)=>{
   const start=.58+.096*i,k=progress(start,start+.38,fly)
   span.style.transform='translateY('+((1-k)*105-leaveTitle*107)+'%)'
 })
 for(let i=0;i<2;i++){
  const n=[ui.spec,ui.dev][i],sl=ui.macSlots[i]
  const a=progress(.045,.91,swift), leave=progress(1.91+.23*i,2.83+.22*i,swift);
  let target=on(mp,sl),from=i?[720,405,1.057]:[720,405,1.04]
  let p=midway(from,[i?1070:370,473,.477],a)
  p[1]-=10*progress(.85,1.96)
  p=midway(p,[target[0]-284*mp[2],target[1],.016],leave)
  p[1]-=45*Math.sin(leave*Math.PI)
  const fade=1-progress(2.683+.22*i,2.862+.22*i)
  const sweep=Math.sin(Math.PI*leave)
  pose(n,...p,fade)
  if(fade>0){
   const rot=(i?-1:1)*(5.1*Math.sin(Math.PI*a)+11*sweep)
   $('.device',n).style.transform='perspective(1650px) rotateY('+rot+'deg) rotateX('+(-4*sweep)+'deg)'
   n.style.setProperty('--shine',100-progress(.13+.08*i,1.6+.08*i)*100+'%')
  }
  let label=active(.65,.93,1.92,2.18)
  alpha($('.labelTop',n),label);
  let filled=progress(2.685+.223*i,2.99+.223*i,fly)
  let row=ui.sources[i],content=row.firstElementChild
  content.style.clipPath='inset(0 '+((1-filled)*100)+'% 0 0)'
  content.style.transform='translateX('+(-16*(1-filled))+'px)'
  row.style.setProperty('--bar-shift',(200*progress(2.72+.22*i,3.32+.22*i)-100)+'%')
  row.style.borderColor='rgba(202,228,255,'+(.08+.54*Math.sin(filled*Math.PI))+')'
  const check=progress(2.75+i*.225,3.05+i*.225,snap)
  alpha(row.lastElementChild,check);row.lastElementChild.style.transform='scale('+check+')'
 }
 writeLabel($$('h4 small',m)[2],'Loaded '+(t>3?2:t>2.762?1:0)+' / 2')
 let join=progress(3.493,3.75,swift)
 writeLabel($('.titleApp',m),join>.42?'Combined review':'Design review')
 $('.titleApp',m).style.opacity=1-.42*Math.sin(join*Math.PI)
 $('.scope-list',m).lastElementChild.style.opacity=.48+.52*join
 $('.scope-list',m).lastElementChild.classList.toggle('checked',join>.22)
 $('.scope-list',m).lastElementChild.querySelector('svg').style.opacity=join
 $('aside [data-act=product]',m).classList.toggle('chosen',join>.22)
 writeLabel($$('h4 small',m)[1],join>.3?'5 selected':'4 selected')
 ui.switchEl.style.backgroundColor='rgb('+[78+166*join,79+165*join,82+164*join].join(',')+')'
 $('u',ui.switchEl).style.transform='translateX('+(15*join)+'px)'
 $('u',ui.switchEl).style.backgroundColor=join>.25?'#252628':'white'
 $('.mac-actions',m).style.setProperty('--bar-shift',(-100+200*progress(3.62,4.55))+'%')
 ui.action.style.transform='scale('+(1-.076*met(4.43,.18))+')'
 ui.action.style.boxShadow='0 0 0 '+(7*met(4.48,.22))+'px #ffffff39'
 let s=on(mp,ui.switchRect),e=on(mp,ui.startRect)
 let mouse=track([[0,[756,614]],[2.875,[756,614]],[3.41,s,swift],[3.7,s],[4.357,e,swift],[4.7,e]])
 mouse[1]+=Math.sin(progress(3.70,4.357)*Math.PI)*78
 pointer(mouse,active(2.94,3.17,4.57,4.68),[3.5,4.5],1.27)
 const wake=progress(3.5,3.88)
 ui.jointRing.style.width='50px';ui.jointRing.style.height='31px'
 pose(ui.jointRing,...s,1+.95*fly(wake),Math.sin(Math.PI*wake)*(1-wake))
}
function scannerPos(t){
 const seg=[[5.05,0],[5.44,242],[6.015,789],[6.30,1071],[6.50,1189],[6.745,1282],[6.99,1360]]
 for(let j=1;j<seg.length;j++){
  let a=seg[j-1],b=seg[j];if(t<=b[0])return interp(a[1],b[1],range(t,a[0],b[0]))
 }
 return 1360
}
function coreView(){
 let l=ui.levRect,c=ui.targets[3];
 const to=(r,x,y,z)=>[x-r.cx*z,y-r.cy*z,z]
 const full=[40,31,1],leverage=to(l,1210,290,2.365),pnl=to(c,1027,547,2.576)
 if(time<7.42)return track([[0,[40,31,1]],[4.73,[40,31,1]],[5.23,[40,31,1]],[7.42,[26,23.3,1.021]]])
 if(time<10.918)return track([[7.42,[26,23.3,1.021]],[8.19,leverage,swift],[10.918,leverage]])
 if(time<=11.85){
  const v=progress(10.918,11.85)
  let at=midway([l.cx,l.cy],[c.cx,c.cy],v)
  let where=midway([1210,290],[1027,547],v)
  let scale=interp(2.365,2.576,v)-.54*Math.sin(v*Math.PI)
  return [where[0]-scale*at[0],where[1]-scale*at[1],scale]
 }
 return pnl
}
function review(){
 let t=time,n=ui.screen,l=ui.levRect,c=ui.targets[3],v=coreView(),expand=progress(4.524,5.206,swift)
 absolute(n,...v,active(4.53,4.631,14.53,14.67))
 const origin=on(anchor([649,369,1.263],ui.macSize),ui.startRect)
 const crop=[origin[1]-v[1]-29,1360-origin[0]+v[0]-101,748-origin[1]+v[1]-29,origin[0]-v[0]-101]
 const skirt=progress(5.04,5.275)
 n.style.clipPath=skirt<1?'inset('+crop.map(x=>(x*(1-expand)-72*skirt)+'px').join(' ')+' round '+(150*Math.sin(Math.PI*expand)+29)+'px)':'none'
 n.style.setProperty('--shine',100-progress(4.6,6.25)*100+'%')
 n.style.setProperty('--light',1-progress(6.3,7.15))
 const tags=[5.44,6.015,6.30,6.50,6.745],hits=[0,3,1,2,4]
 let scan=scannerPos(t)
 $('.scanSlice',n).style.transform='translateX('+(scan-180)+'px)'
 $('.beamline',n).style.transform='translateX('+scan+'px)'
 alpha(ui.layer,active(5.03,5.19,6.865,7.03))
 const count=tags.filter(p=>t>=p).length
 const pop=tags.reduce((a,q)=>a+met(q,.154),0)
 writeLabel($('#counter'),count);$('#counter').style.transform='scale('+(1+pop*.28)+')'
 writeLabel($('#evalText'),count?'Issues found':'Checking')
 let meter=active(5.08,5.395,7.36,7.64)
 pose(ui.status,645,701+(1-meter)*25,1.025,meter)
 for(let i=0;i<5;i++){
  const r=ui.targets[i],tag=ui.marks[i],s=tags[hits.indexOf(i)];
  let a=active(s-.015,s+.08,i===4?7.72:7.35,i===4?7.914:7.674)
  alpha(tag,a)
  tag.style.left=(r.x-5)+'px';tag.style.top=(r.y-5)+'px';tag.style.width=r.w+10+'px';tag.style.height=r.h+10+'px'
  tag.style.transformOrigin='50% 50%';tag.style.transform='scale('+(1+.08*(1-progress(s,s+.21,fly)))+')'
  let wave=progress(s,s+.45,fly),h=$('.pulse',tag)
  h.style.opacity=.85*(1-wave);h.style.inset=(-15*wave)+'px'
  $('.pin',tag).style.transform='scale('+(.47+.53*progress(s+.016,s+.23,snap))+')'
 }
 const x=progress(8.956,9.164,swift),changed=progress(9.055,9.29,swift)
 $('.to-market',n).style.opacity=x
 $('[data-act=limit]',n).classList.toggle('on',x<.5)
 $('[data-act=market]',n).classList.toggle('on',x>=.5)
 $('.kinds',n).style.setProperty('--under',(47*x)+'px')
 $('.val20',n).style.transform='translateY('+(-25*changed)+'px)'
 $('.val10',n).style.transform='translateY('+(25-25*changed)+'px)'
 $('.lev',n).style.transform='scale('+(1+.085*met(9.08,.27))+')'
 const g1=active(7.76,8.07,10.91,11.16),g2=active(11.6,11.867,13.68,14.18)
 const z=t<11.42?l:c,pt=on(v,z),mark=ui.focus
 mark.style.width=z.w*v[2]+24+'px';mark.style.height=z.h*v[2]+24+'px'
 writeLabel($('.clue',mark),z===l?'UI-05':'UI-04')
 // One continuous matte follows the camera, independently of the two callouts.
 const emphasis=progress(9.0,9.29)
 const attention='rgb('+midway([220,234,253],[255,82,107],emphasis).join(',')+')'
 const ink='rgb('+midway([34,34,34],[255,255,255],emphasis).join(',')+')'
 mark.style.borderColor=attention;$('.clue',mark).style.backgroundColor=attention;$('.clue',mark).style.color=ink
 mark.style.backgroundColor='rgba(255,81,103,'+(.028*emphasis)+')'
 const focusAlpha=Math.max(g1,g2)
 const density=progress(7.76,8.07)*(.13+.42*emphasis-.095*active(10.91,11.36,11.38,11.94))*(1-progress(13.72,14.29))
 alpha(ui.dim,density)
 const width=z.w*v[2]+24,height=z.h*v[2]+24
 const x0=pt[0]-width/2,x1=x0+width,y0=pt[1]-height/2,y1=y0+height,rad=15
 const hole=\`M\${x0+rad} \${y0}H\${x1-rad}Q\${x1} \${y0} \${x1} \${y0+rad}V\${y1-rad}Q\${x1} \${y1} \${x1-rad} \${y1}H\${x0+rad}Q\${x0} \${y1} \${x0} \${y1-rad}V\${y0+rad}Q\${x0} \${y0} \${x0+rad} \${y0}Z\`
 ui.shade.setAttribute('d','M0 0H1440V810H0Z '+hole)
 const fillHole=ui.fillHole
 fillHole.setAttribute('d',hole)
 fillHole.setAttribute('fill-opacity',1-focusAlpha)
 pose(mark,...pt,1,focusAlpha)
 const specs=[[9.17,9.51,10.805,11.087,345,358],[11.664,12.041,13.54,13.876,454,331]]
 ui.cards.forEach((card,i)=>{
  let [start,end,a,b,cx,cy]=specs[i],k=progress(start,end,fly),out=progress(a,b)
  pose(card,cx-(1-k)*84+out*22,cy+14*(1-k)-out*55,1.175-(1-k)*.09-.08*out,active(start,start+.18,a,b))
  $('.rubric',card).style.transform='translateX('+(-10+10*k)+'px)'
  const value=$('.slot',card),delay=progress(start+.13,end+.109,fly)
  value.style.transform='translateY('+(106-106*delay)+'%)'
  $$('.values>div',card).forEach((box,j)=>{const step=progress(start+.043+.07*j,end+.018*j,fly);box.style.transform='translateY('+(1-step)*13+'px)';box.style.opacity=step})
 })
 const tap=on(v,ui.marketRect)
 const mouse=track([[0,[1156,626]],[8.17,[1156,626]],[8.849,tap,swift],[9.15,tap],[9.6,[1020,576]]])
 pointer(mouse,active(8.105,8.425,9.14,9.55),[9.0],1.375)
 ui.rows.forEach(([r,dep],i)=>r.style.setProperty('--ob-depth',Math.min(1,Math.max(.02,(.92+.084*Math.sin(.5*i+t*5)+.064*Math.cos(i-t*9))*dep))))
 const sec=14400-Math.floor(t);writeLabel($('.clock',n),[Math.floor(sec/3600),Math.floor((sec%3600)/60),sec%60].map(v=>String(v).padStart(2,'0')).join(':'))
}
function reportView(){
 return anchor(track([[0,[434,316,1.876]],[15.965,[434,316,1.876]],[16.76,[720,405,1.069],swift],[19.88,[720,405,1.069]]]),ui.repSize)
}
function result(){
 let t=time,r=ui.reader,f=ui.fixed,view=reportView()
 const sl=ui.badgeTarget,focus=on(view,sl),p=progress(13.709,14.604,swift),q=progress(13.74,14.507,swift)
 const travel=midway([1027,547],focus,q)
 const targetW=sl.w*view[2],targetH=sl.h*view[2]
 const w=interp(ui.targets[3].w*2.576+24,targetW,q),h=interp(ui.targets[3].h*2.576+24,targetH,q)
 view[0]+=travel[0]-focus[0];view[1]+=travel[1]-focus[1];
 const a=ui.heroDatum
 a.style.width=w+'px';a.style.height=h+'px';a.style.fontSize=interp(30.91,20*view[2],q)+'px'
 a.style.borderRadius=interp(15,10*view[2],q)+'px';a.style.borderWidth=interp(2,1.5*view[2],q)+'px'
 const moveIn=progress(17.56,18.01,swift)
 pose(a,...travel,1,active(13.632,13.772,17.973,18.03))
 a.style.clipPath='inset(0 '+Math.max(0,100*(travel[0]+w*.5-(view[0]+ui.repSize[0]*view[2]*(1-moveIn)))/w)+'% 0 0)'
 let o=active(13.76,13.96,17.98,18.06)
 absolute(r,...view,o)
 if(p<1){
  let startX=(travel[0]-view[0])/view[2],startY=(travel[1]-view[1])/view[2]
  let insetT=Math.max(0,startY-h/(2*view[2]))*(1-p),insetB=Math.max(0,ui.repSize[1]-startY-h/(2*view[2]))*(1-p)
  let insetL=Math.max(0,startX-w/(2*view[2]))*(1-p),insetR=Math.max(0,ui.repSize[0]-startX-w/(2*view[2]))*(1-p)
  r.style.clipPath='inset('+[insetT,insetR,insetB,insetL].map(v=>v+'px').join(' ')+' round '+(8+25*Math.sin(p*Math.PI))+'px)'
 }else r.style.clipPath='none'
 const compare=progress(14.17,14.62,fly)
 const proof=$('.proof:not(.fail)>div',r);proof.style.opacity=compare
 proof.style.transform='translateX('+(1-compare)*24+'px) scale('+(.93+.07*compare)+')'
 const fix=$('.fix',r);fix.style.transform='translateY('+(1-compare)*13+'px)';fix.style.opacity=compare
 $$('.issue-list button',r).forEach((b,i)=>{
  const e=progress(16.17+i*.043,16.61+i*.043,fly);b.style.transform='translateX('+(-14+14*e)+'px)';b.style.opacity=e
 })
 const b=$('[data-act=recheck]',r);b.style.transform='scale('+(1-.064*met(17.427,.17))+')'
 if(b.retesting!==(time>=17.56)){
  b.retesting=time>=17.56
  b.innerHTML=b.retesting?'Retesting...':'Verify fixes'+ico('arrow',16)
 }
 const xy=on(view,ui.recheckRect)
 const mouse=track([[0,[949,503]],[16.44,[949,503]],[17.34,xy,swift],[17.9,xy]])
 pointer(mouse,active(16.514,16.84,17.55,17.765),[17.5],1.22)
 const rClose=progress(20.008,20.78,swift);
 const fp=anchor(track([[0,[720,405,1.069]],[19.92,[720,405,1.069]],[20.815,[720,405,1.069]]]),ui.fixedSize)
 absolute(f,...fp,active(17.55,17.615,20.69,20.975))
 // Keep one continuous shadow during the wipe.
 const cardShadow=progress(17.67,17.97)
 r.style.boxShadow='0 34px 80px rgba(0,0,0,'+(.467*(1-cardShadow))+'),0 0 1px rgba(255,255,255,'+(.533*(1-cardShadow))+')'
 f.style.boxShadow='0 34px 80px rgba(0,0,0,'+(.467*cardShadow)+'),0 0 1px rgba(255,255,255,'+(.533*cardShadow)+')'
 const edge=progress(17.94,18.13)
 f.style.clipPath=edge<1?'inset(-160px -160px -160px '+(100-100*moveIn-15*edge)+'%)':'none'
 let count=0
 const land=[18.204,18.401,18.602,18.805,19.205]
 $$('.history tbody tr',f).forEach((row,i)=>{
 const start=land[i],e=progress(start-.044,start+.185,fly),cell=$('td:last-child',row)
 if(t>=start)count++
 let fresh=progress(17.69+.038*i,18.12+.038*i,fly)
 row.style.transform='translateY('+(14-14*fresh)+'px)';row.style.opacity=fresh;
 cell.style.opacity=e;cell.style.transform='translateX('+(21-21*e)+'px)'
 row.style.backgroundColor='rgba(28,195,146,'+(.12*met(start-.035,.42))+')'
 })
 const stats=$$('.stats b',f)
 writeLabel(stats[1],5-count);writeLabel(stats[2],count)
 stats[2].style.transform='scale('+(1+land.reduce((u,v)=>u+.15*met(v,.18),0))+')'
 const badge=$('.badge',f);writeLabel(badge,count===5?'Passed':'Retesting');badge.classList.toggle('passed',count===5)
 badge.style.transform='scale('+(1+.105*met(19.203,.29))+')'
 const off=ui.lockWidth/2-ui.lockIcon.cx;
 const finalIcon=[720-off,372],g=on(fp,ui.checkEnd)
 const lockPos=midway([720,400],finalIcon,progress(20.84,21.385,swift))
 const knot=progress(20.11,20.845,swift)
 const fixPoint=midway(g,lockPos,knot)
 fixPoint[1]-=48*Math.sin(knot*Math.PI)
 const scale=.49+.51*knot+1.6*Math.sin(Math.PI*knot)+.14*met(20.84,.28)
 alpha(ui.lift,progress(20.0,20.12));ui.lift.style.clipPath='circle('+(1410*rClose)+'px at '+g[0]+'px '+g[1]+'px)'

 pose(ui.success,...fixPoint,scale,progress(19.168,19.33,fly))
 ui.success.style.color='rgb('+[interp(5,255,knot),interp(131,255,knot),interp(94,255,knot)].join(',')+')'
 let end=progress(20.70,21.12)
 pose(ui.lock,lockPos[0]+off,lockPos[1],1,end)
 const stroke=$('path',ui.lock);stroke.setAttribute('stroke-dasharray','1');stroke.setAttribute('stroke-dashoffset',String(1-progress(20.813,21.272,fly)))
 const copy=$('span',ui.lock),pull=progress(20.97,21.398,fly)
 copy.style.clipPath='inset(0 '+(100-100*pull)+'% 0 0)'
 copy.style.transform='translateX('+(-40+40*pull)+'px)'
 let small=progress(21.13,21.58,fly)
 pose(ui.cred,720,453+11*(1-small),1,small)
}
window.frameAt=t=>{
 time=t;alpha(ui.ripple,0);alpha(ui.pointer,0)
 alpha(glow,.34+.54*active(1.97,2.76,4.73,5.37)+.34*active(19.94,20.86,21.33,22.5))
 if(time<19.99)alpha(ui.lift,0)
 if(time<5.299)opening();
 else for(const el of [ui.spec,ui.dev,ui.mac,ui.title,ui.jointRing])alpha(el,0)
 if(time>=4.531&&time<14.7)review();
 else for(const el of [ui.screen,ui.dim,ui.focus,ui.status,...ui.cards])alpha(el,0);
 if(time>=13.60)result();
 else for(const el of [ui.reader,ui.fixed,ui.lock,ui.cred,ui.success,ui.heroDatum])alpha(el,0);
 return true
}
window.ready=(async()=>{
 buildScenes();
 await Promise.all([document.fonts.load('500 15px "Montserrat"','Nova'),document.fonts.load('700 56px "Montserrat"','Design Fidelity Review'),document.fonts.ready]);
 await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)));
 setupCoords();window.frameAt(0);
 return JSON.stringify({source:ui.macSlots,app:ui.macSize,ts:ui.targets,report:ui.repSize,final:ui.fixedSize,last:ui.checkEnd,badge:ui.badgeTarget})
})()

<\/script></body></html>
`,Fh=`/*!
Copyright 2024 The Montserrat.Git Project Authors (https://github.com/JulietaUla/Montserrat.git)

This Font Software is licensed under the SIL Open Font License, Version 1.1.
This license is copied below, and is also available with a FAQ at:
https://openfontlicense.org


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded, 
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.HarmonyOS Sans SC (Regular, Medium, Bold)
Copyright 2021-2023 Huawei Device Co., Ltd. All Rights Reserved.

*/
@font-face{font-family:'Montserrat';font-style:normal;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0020-007E,U+00A0-00AC,U+00AE-00FF,U+2007-200B,U+2010,U+2012-2015,U+2018-201A,U+201C-201E,U+2020-2022,U+2030,U+2032-2033,U+2039-203A,U+2044,U+2052;}`,Gh=[Vh,Yh].map(s=>s.replace("/*MONTSERRAT*/",()=>Fh+`
#spec,#dev{transform-style:preserve-3d}`)),Xh=22.5;function Qh({en:s,selected:c,playing:u,replay:l,label:m,thumb:g,onReady:v,onError:S}){const x=T.useRef(null),d=T.useRef(0),[h,p]=T.useState([!1,!1]),z=Number(s),j=h[z];async function k(A,b){try{const M=b.contentWindow;if(await M.ready,!b.isConnected)return;M.frameAt(0),p(B=>B.map((q,O)=>O===A||q)),v()}catch{b.isConnected&&S()}}return T.useLayoutEffect(()=>{const A=x.current,b=new ResizeObserver(([M])=>{const{width:B,height:q}=M.contentRect;A.style.setProperty("--scene-scale",Math.min(B/1440,q/810))});return b.observe(A),()=>b.disconnect()},[]),T.useLayoutEffect(()=>{c&&(d.current=0)},[c,l]),T.useLayoutEffect(()=>{if(!j)return;const A=x.current.children[z].contentWindow,b=g.current;let M,B=performance.now()-d.current*1e3,q=-1/0;function O(et){var J;const F=u?Math.max(0,et-B)/1e3%Xh:d.current;d.current=F,A.frameAt(F),c&&b&&et-q>=200&&(q=et,b.readyState>=2&&!b.seeking&&Math.abs(b.currentTime-F)>.12&&(b.currentTime=F),u&&b.paused&&((J=b.play())==null||J.catch(()=>{})),u||b.pause()),u&&(M=requestAnimationFrame(O))}return O(performance.now()),()=>cancelAnimationFrame(M)},[j,z,u,c,l,g]),H.jsx("div",{className:"film-frame original review-scene",ref:x,"data-live":c,"data-ready":!!j,role:"img","aria-label":m,"aria-hidden":!c,inert:!0,children:Gh.map((A,b)=>H.jsx("iframe",{srcDoc:A,tabIndex:-1,title:b?"Design Fidelity Review":"设计还原度验收","aria-hidden":"true",onLoad:M=>k(b,M.currentTarget),style:{position:"absolute",top:"50%",left:"50%",width:1440,height:810,maxWidth:"none",border:0,transform:"translate(-50%,-50%) scale(var(--scene-scale,0))",visibility:j&&z===b?"visible":"hidden"}},b))})}const Kh="data:image/webp;base64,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",Jh="data:image/webp;base64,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",Ih="/mimo_portfolio/assets/oneai-v19-DAxB6aoK.mp4",Wh="/mimo_portfolio/assets/oneai-opening-Us8vVQ8R.png",Ph="/mimo_portfolio/assets/oneai-poster-CH2OBOr_.png",$h="/mimo_portfolio/assets/coinw-a-DuAcaOUV.mp4",Bp="/mimo_portfolio/assets/coinw-poster-D26wv54k.png",_h="/mimo_portfolio/assets/botchain-DSEHsOLI.mp4",jp="/mimo_portfolio/assets/botchain-poster-C1iZ0iO1.png",tm="/mimo_portfolio/assets/rena-logo-fNPEMnjz.mp4",Dp="/mimo_portfolio/assets/rena-poster-CfYclplY.png",em="/mimo_portfolio/assets/oneai-spine-4j_OHdL3.png",nm="/mimo_portfolio/assets/coinw-spine-tG3tg5Cv.png",am="/mimo_portfolio/assets/botchain-spine-CRdrlDDE.png",im="/mimo_portfolio/assets/rena-spine-BDlBwLln.png";function Lp(s){let c;if(Uint8Array.fromBase64)c=Uint8Array.fromBase64(s);else{const u=atob(s);c=new Uint8Array(u.length);for(let l=0;l<u.length;l++)c[l]=u.charCodeAt(l)}return c}function ko(s){if(s.startsWith("clip:")){const u=document.querySelectorAll(`script[data-clip="${s.slice(5)}"]`);return URL.createObjectURL(new Blob(Array.from(u,l=>Lp(l.textContent)),{type:"video/mp4"}))}if(!s.startsWith("data:"))return s;const c=s.slice(5,s.indexOf(";"));return URL.createObjectURL(new Blob([Lp(s.slice(s.indexOf(",")+1))],{type:c}))}const Re={0:{name:"OneAI",id:"oneai",spine:em,film:Ih,opening:Wh,poster:Ph},1:{name:"CoinW",id:"coinw",spine:nm,film:$h,opening:Bp,poster:Bp,sound:!0,onPaint:rm},2:{name:"BOTChain",id:"botchain",spine:am,film:_h,opening:jp,poster:jp,sound:!0},3:{name:"Rena Labs",id:"rena",spine:im,film:tm,opening:Dp,poster:Dp,onPaint:sm}};for(const s of Object.values(Re)){s.spine=ko(s.spine),s.film=ko(s.film);const c=ko(s.poster);s.opening=s.opening===s.poster?c:ko(s.opening),s.poster=c}const om=s=>'url("'+Re[s].poster+'")';function Ql(s,c){var m;if(s===c.parentNode)return;const u=c.querySelector("video"),l=u&&!u.paused;s.moveBefore&&s.isConnected&&c.isConnected?s.moveBefore(c,null):s.appendChild(c),l&&u.paused&&((m=u.play())==null||m.catch(()=>{}))}function lm(s,c){const u=s.querySelector(":scope > .project-film");if(u)return Ql(c,u),()=>{u.parentNode===c&&s.isConnected&&Ql(s,u)}}function sm(s,c){const u=s.closest(".rena-live");if(!u)return;const l=c>=2.61&&c<5.39?"pink":c>=1.94&&c<2.61||c>=7.27&&c<8.57?"split":"black";u.dataset.matte!==l&&(u.dataset.matte=l)}const mc=[[0,50],[83,50],[88,31],[96,20],[104,81],[120,81],[131,96],[154,96],[172,80],[186,59],[193,50],[330,50],[345,43],[358,50],[366,67],[378,81],[383,81],[390,47],[418,47],[435,50],[485,50],[502,50],[526,76],[585,76]];function rm(s,c){const u=s.closest(".surface");if(!u)return;const l=Math.round(c*24);u.classList.toggle("coin-ending",l>=515);const m=mc.findIndex(([h])=>h>=l);if(m<1){u.style.removeProperty("--coin-x");return}const[g,v]=mc[m-1],[S,x]=mc[m],d=(v+(x-v)*(l-g)/(S-g)).toFixed(1)+"%";u.style.getPropertyValue("--coin-x")!==d&&u.style.setProperty("--coin-x",d)}function cm({project:s,index:c,preview:u}){const{id:l,film:m,opening:g,onPaint:v}=Re[c],S=T.useRef(),[x]=T.useState(()=>{const d=document.createElement("span");return d.className="project-film "+l+"-live",d.setAttribute("aria-hidden","true"),d});return T.useLayoutEffect(()=>{const d=S.current;if(d.muted=!0,s>=0&&s!==c){d.pause();return}const h=document.querySelector(s===c?".project .case-cover":'#work [data-film-slot="'+l+'"]'),p=s===0&&c===0?h.closest(".project").querySelector("[data-film-end]"):null;if(Ql(h,x),s<0&&!u){d.pause();return}d.paused&&d.currentTime>0&&(d.currentTime=0);function z(){s<0&&!d.paused&&!d.seeking&&d.readyState>=2&&(h.dataset.playing="")}d.addEventListener("playing",z),d.addEventListener("seeked",z);const j=()=>x.classList.toggle("show-wordmark",d.currentTime>=7.42);l==="botchain"&&(j(),d.addEventListener("timeupdate",j),d.addEventListener("seeked",j));const k=matchMedia("(prefers-reduced-motion:reduce)");let A=!1;function b(){var F;const et=document.getElementById("mimo-opening");if(et&&!et.style.pointerEvents||!A||document.hidden||k.matches){delete h.dataset.playing,d.pause();return}d.paused&&((F=d.play())==null||F.catch(()=>{}))}let M=!1,B=!1,q=!1;const O=new IntersectionObserver(et=>{for(const F of et){const J=F.isIntersecting&&F.intersectionRatio>=.02;F.target===h?M=J:B=J}A=M||B,p&&A&&(B&&!q&&(d.readyState>0&&!k.matches&&(d.currentTime=0),q=!0),(B||x.parentNode===p)&&Ql(B?p:h,x)),b()},{threshold:[0,.02]});return O.observe(h),p&&O.observe(p),window.addEventListener("mimo-reveal",b),document.addEventListener("visibilitychange",b),k.addEventListener("change",b),()=>{d.muted=!0,delete h.dataset.playing,d.removeEventListener("playing",z),d.removeEventListener("seeked",z),d.removeEventListener("timeupdate",j),d.removeEventListener("seeked",j),O.takeRecords(),O.disconnect(),window.removeEventListener("mimo-reveal",b),document.removeEventListener("visibilitychange",b),k.removeEventListener("change",b)}},[s,x,c,l,u]),T.useLayoutEffect(()=>()=>x.remove(),[x]),Sc.createPortal(H.jsx(Xl,{videoRef:S,onPaint:v,src:m,poster:u||s===c?g:void 0,muted:!0,playsInline:!0,loop:!0,disablePictureInPicture:!0,preload:"none","aria-hidden":"true"}),x)}function um({en:s}){const[c,u]=T.useState(!1),l=c?s?"Mute":"静音":s?"Play from start with sound":"从头播放并开启声音";function m(g){var S;const v=g.currentTarget.parentElement.querySelector("video");if(v){if(!v.muted){v.muted=!0,u(!1);return}v.currentTime=0,v.muted=!1,u(!0),(S=v.play())==null||S.catch(()=>{v.muted=!0,u(!1)})}}return H.jsx("button",{type:"button",className:"film-sound",onClick:m,title:l,"aria-label":l,children:H.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[H.jsx("path",{d:"M3 9h4l5-4v14l-5-4H3Z"}),c?H.jsx("path",{d:"M15.8 8.6a5.2 5.2 0 0 1 0 6.8M18.6 5.7a9 9 0 0 1 0 12.6"}):H.jsx("path",{d:"m16.4 9.6 4.8 4.8m0-4.8-4.8 4.8"})]})})}const dm="/mimo_portfolio/assets/second-life-BKhwjoYG.mp4",fm="/mimo_portfolio/assets/nova-review-Cc6M3Mab.mp4",pm="/mimo_portfolio/assets/nova-review-en-Y_OKvAeT.mp4",hm="/mimo_portfolio/assets/reel-3-xiZQbG3v.mp4",mm="/mimo_portfolio/assets/second-life-preview-BRRLhoXJ.mp4",gm="/mimo_portfolio/assets/nova-review-preview--HhhWkxA.mp4",bm="/mimo_portfolio/assets/nova-review-en-preview-BM4gTNnE.mp4",xm="/mimo_portfolio/assets/reel-small-3-Ccyq1Prn.mp4",Ue=[null,{id:"second-life",src:dm,preview:mm,startBuffer:.48,slowBuffer:1.8,zh:"废稿器官捐献中心",en:"Second Life"},{id:"nova-review",src:fm,srcEn:pm,preview:gm,previewEn:bm,startBuffer:1.9,slowBuffer:4.2,peaks:[[8.2,.74],[12,.87],[17,.97]],zh:"走查验收",en:"Design Fidelity Review"},{src:hm,preview:xm}];function vm(){var c;const s=JSON.parse(((c=document.querySelector("#film-data"))==null?void 0:c.textContent)||"null");return Ue.map((u,l)=>{var m;return(m=s==null?void 0:s[l])!=null&&m.src?s[l]:null})}function ym(s,c,u=!1){return(s==null?void 0:s.src)||u&&Ue[c].previewEn||Ue[c].preview}function wm(s,c){const u=()=>{var d;return(d=s.play())==null?void 0:d.catch(()=>{})};if(!s.paused)return;if(s.currentTime>.02){u();return}const l=["progress","canplay","loadeddata","suspend","playing"];let m,g;function v(){clearTimeout(g);for(const d of l)s.removeEventListener(d,x)}function S(){v(),s.paused&&u()}function x(){if(!s.paused){v();return}if(s.readyState<2)return;const d=performance.now();m===void 0&&(m=d,clearTimeout(g),g=setTimeout(S,5e3));const h=d-m>1750?c.slowBuffer:c.startBuffer,p=s.buffered;(s.networkState===s.NETWORK_IDLE||p.length&&p.end(0)>=h)&&S()}g=setTimeout(S,2400);for(const d of l)s.addEventListener(d,x);return x(),v}function Am(s,c){let u,l,m=!1,g,v,S=!s.paused&&!s.seeking&&s.readyState>=3;function x(){const b=s.buffered;for(let M=0;M<b.length;M++)if(b.start(M)<=s.currentTime+.05&&b.end(M)>=s.currentTime)return b.end(M);return s.currentTime}function d(){clearTimeout(u),clearTimeout(l),m=!1}function h(){var b;d(),s.paused&&((b=s.play())==null||b.catch(()=>{}))}function p(){if(!m||s.readyState<3)return;const b=x(),M=s.duration;if(s.networkState===s.NETWORK_IDLE||b>=M-.05){h();return}const B=(performance.now()-v)/1e3;if(B<.6)return;const q=.85*(b-g)/B;let O=Math.max(g+2,M-q*(M-s.currentTime));for(const[et,F]of c.peaks||[])et>s.currentTime&&(O=Math.max(O,F*M-q*(et-s.currentTime)));b>=O&&h()}function z(){!S||s.paused||s.seeking||s.currentTime<.02||m||(clearTimeout(u),u=setTimeout(()=>{var B;if(!S||s.readyState>=3||s.seeking||s.paused)return;g=x();const b=(B=c.peaks)==null?void 0:B.find(([q])=>q>s.currentTime),M=Math.max(b?b[1]*s.duration:0,s.currentTime+2);g>=Math.min(s.duration-.05,M)||(v=performance.now(),m=!0,s.pause(),l=setTimeout(h,4e3))},160))}function j(){d(),S=!0}function k(){S=!1,m?h():d()}const A={waiting:z,progress:p,canplay:p,suspend:p,playing:j,seeking:k};for(const[b,M]of Object.entries(A))s.addEventListener(b,M);return()=>{d();for(const[b,M]of Object.entries(A))s.removeEventListener(b,M)}}const Mm="/mimo_portfolio/assets/car-CNcUSINT.webp",Sm="/mimo_portfolio/assets/sail-D1lnrqPj.webp",km="/mimo_portfolio/assets/poppy-CfV74gab.webp",Em="/mimo_portfolio/assets/summer-8aTSY2bO.webp",Hp=matchMedia("(prefers-reduced-motion: reduce)"),Kl=(s,c=0,u=1)=>Math.max(c,Math.min(s,u)),Um=s=>Kl(s)**2*(3-2*Kl(s));let gc;function Tm(){if(!gc){const s=[Mm,Sm,km,Em].map(c=>{const u=new Image;return u.src=c,u});gc=Promise.all([document.fonts.load("600 20px Montserrat","123 ETH"),...[400,500,700].map(c=>document.fonts.load(c+' 16px "HarmonyOS Sans SC"',"交易")),...s.map(c=>c.decode())]).then(()=>s)}return gc}function zm(s,c,u,l,m){const g=document.createElement("canvas");g.tabIndex=0,g.setAttribute("role","button"),s.append(g);const v=new AbortController,{signal:S}=v,x=g.getContext("2d");let d=0,h=0,p,z=1,j=!1;const k={host:s,canvas:g,c:x,images:u,queue:b,cap:Kl,smooth:Um,run:q,local:B,rm:Hp,signal:S,en:l};function A(F){d=0;const J=h?Kl((F-h)*.001,.001,.05):1/60;h=F,x.setTransform(1,0,0,1,0,0),x.clearRect(0,0,g.width,g.height),x.setTransform(z,0,0,z,(g.width-640*z)/2,(g.height-330*z)/2),x.save();const pt=p(F,J,z);x.restore(),g.hasAttribute("data-painted")||g.setAttribute("data-painted",""),m(g,z),pt?b():h=0}function b(){!d&&p&&j&&!S.aborted&&(d=requestAnimationFrame(A))}function M(){const F=g.clientWidth,J=g.clientHeight;if(!F||!J)return;const pt=Math.min(Math.max(devicePixelRatio||1,1.6),2.75,2150/F),yt=Math.round(F*pt),St=Math.round(J*pt);(g.width!==yt||g.height!==St)&&(g.width=yt,g.height=St),k.compact=F<450;const kt=s.id==="trade"?510:s.id==="album"?580:640;z=Math.min(yt/kt,St/330),b()}function B(F){const J=g.getBoundingClientRect();return{x:320+((F.clientX-J.x)/J.width-.5)*g.width/z,y:165+((F.clientY-J.y)/J.height-.5)*g.height/z}}function q(F){p=F,M(),z&&g.clientWidth&&A(performance.now())}const O=new ResizeObserver(M),et=new IntersectionObserver(([F])=>{j=F.isIntersecting,j?M():(cancelAnimationFrame(d),h=d=0)},{rootMargin:"150px"});return O.observe(g),et.observe(g),window.addEventListener("resize",M,{signal:S}),Hp.addEventListener("change",b,{signal:S}),g.oncontextmenu=F=>F.preventDefault(),c(k),{translate(F){var J;F!==k.en&&(k.en=F,(J=k.translate)==null||J.call(k),b())},dispose(){var F;v.abort(),(F=s.stopDemo)==null||F.call(s),cancelAnimationFrame(d),et.disconnect(),O.disconnect();for(const J of["stopDemo","demo","rewind"])delete s[J];g.remove()}}}let Ol;function Cm(){if(Ol)return Ol;const s=document.createElement("canvas");s.width=s.height=156;const c=s.getContext("2d"),u=c.createImageData(156,156);let l=42;for(let m=0;m<u.data.length;m+=4)l=Math.imul(1664525,l)+1013904223>>>0,u.data[m]=u.data[m+1]=u.data[m+2]=l>>>24,u.data[m+3]=102;return c.putImageData(u,0,0),Ol="url("+s.toDataURL()+")",Ol}function Bm(s){const{c,host:u,canvas:l,local:m,run:g,queue:v,rm:S}=s,x=Math.PI,d=(w,N=0,V=1)=>Math.min(V,Math.max(N,w)),h=w=>d(w)**2*(3-2*d(w)),p=(w,N,V)=>w+(N-w)*V,z=[9,12,25,36,30,17,7,21,35,28,50,58,49,35,43,58,80,72,56,63,46,35,21,34,25,14,27,42,64,60,72,95,83,69,74,60,76,93,108,87,72,53],j=w=>{let N=Math.imul(w^w>>>16,2146121005);return N=Math.imul(N^N>>>15,2221713035),((N^N>>>16)>>>0)/4294967296},k=w=>{const N=w+17;return 3058.41+3.87*(z[N]??48+23*Math.sin(w*.41)+16*Math.sin(w*.162)+j(w-733)*36-18)+j(w+202)*3},A=new Map;function b(w){if(A.has(w))return A.get(w);const N=k(w),V=k(w+1),K=[],nt=1009*w+305,U=j(nt)*x*2,P=j(nt+3)*7+7;let Q=N,W=1/0,wt=-1/0;for(let Ut=0;Ut<24;Ut++){const gt=nt+5*Ut,Ct=(Ut+1)/24,jt=(j(gt)*18-9+P*Math.sin(9*Ct+U)+6*Math.cos(21*Ct+U*2))*Math.sin(x*Ct),Yt=Ut===23?V:p(N,V,Ct)+jt,Tt=Math.min(Q,Yt)-j(gt+1)*10-3-(Ut%23===0?7:0),Qt=Math.max(Q,Yt)+j(gt+2)*10+3+(Ut%23===0?7:0);K.push({o:Q,z:Yt,l:Tt,h:Qt}),W=Math.min(W,Tt),wt=Math.max(wt,Qt),Q=Yt}const At={o:N,z:V,l:W,h:wt,bars:K};return A.size>128&&A.delete(A.keys().next().value),A.set(w,At),At}const M=(w,N)=>N?b(Math.floor(w/24)).bars[(w%24+24)%24]:b(w),B=w=>String(w).padStart(2,"0");function q(w,N,V=!1){const K=new Date(Date.UTC(2026,11,14)+w*(N?36e5:864e5)),nt=B(K.getUTCMonth()+1),U=B(K.getUTCDate()),P=B(K.getUTCHours())+":00";return V?nt+"/"+U+(N?"  "+P:"  "+K.getUTCFullYear()):N?P:nt+"/"+U}const O=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),et=w=>"$"+O.format(w),F=32,J=608,pt=(J-F)/24,yt=105,St=268,kt=(w,N)=>F+(w-N+.5)*pt,bt=(w,N)=>Math.floor(d((w-F)/pt,0,23.99999)+N),Dt="#f4f5f1",xt="#a6d9d2";function zt(w,N,V,K,nt,U){c.fillStyle=U,c.beginPath(),c.roundRect(w,N,V,K,nt),c.fill()}function L(w,N,V,K,nt,U=550,P="left"){s.compact&&K<16&&(K+=3),c.textBaseline="middle",c.textAlign=P,c.font=U+" "+K+"px Montserrat",c.fillStyle=nt,c.fillText(w,N,V)}function _(w,N,V,K,nt,U=1){c.strokeStyle=nt,c.lineWidth=U,c.beginPath(),c.moveTo(w,N),c.lineTo(V,K),c.stroke()}function vt(){c.save(),c.translate(42,34);const w=[[0,-13],[-8,0],[0,-4],[8,0],[0,5],[0,13],[-8,2.4],[8,2.4],[0,7.3]];for(const[N,...V]of[["#f7f8f6",1,0,2],["#959594",2,0,3],["#c7c8c6",1,2,4],["#656966",2,3,4],["#eeefed",6,8,5],["#939794",7,8,5]])c.beginPath(),V.forEach(K=>c.lineTo(...w[K])),c.closePath(),c.fillStyle=N,c.fill();c.restore()}const Rt=768,Et=Array.from({length:Rt},(w,N)=>[j(N*9+11),j(N*9+12),j(N*9+13),j(N*9+14),j(N*9+16),j(N*9+18)]);function E(w,N){const V=Math.floor(w),K=[];let nt=0,U=0;for(let Q=V-1;Q<=V+25;Q++)K.push({i:Q,x:kt(Q,w),...M(Q,N)});for(let Q=0;Q<=1;Q++){const W=K.slice(Q+1,Q+25),wt=Q?h(w-V):1-h(w-V);nt+=Math.min(...W.map(At=>At.l))*wt,U+=Math.max(...W.map(At=>At.h))*wt}const P=Q=>St-(St-yt)*(Q-nt)/(U-nt);for(const Q of K){Q.up=Q.z>Q.o,Q.y=P(Q.z);const W=(Q.y+P(Q.o))/2,wt=Math.max(4.5,Math.abs(Q.y-P(Q.o)));Q.t=W-wt/2,Q.b=W+wt/2,Q.hi=Math.min(Q.t-2,P(Q.h)),Q.lo=Math.max(Q.b+2,P(Q.l)),Q.dots=Math.min(Rt,Math.round(34+wt*7.6))}return K}function Z(){c.save(),c.setLineDash([2,5]);for(let w=103;w<=274;w+=56)_(F,w,J,w,"#eaf1ef1b",.85);c.restore()}function dt(w,N,V){if(!(V<=0)){c.save();for(let K=Math.floor(w);K<w+24;K++){const nt=K%4===0,U=kt(K,w);c.globalAlpha=V*d(Math.min(U-F,J-U)/12),_(U,281,U,nt?286:284,nt?"#9fa2a0":"#565959",1),nt&&L(q(K,N),U,302,13,"#abafad",510,"center")}c.restore()}}function at(w,N,V){if(N<=0)return;const K=w.x,nt=w.t,U=w.b-nt;c.save(),c.globalAlpha=N;const P=V?xt:w.up?"#f2f3f0":"#8e9392";_(K,w.hi,K,w.lo,P,1.05);const Q=c.createLinearGradient(K,nt,K,nt+U);Q.addColorStop(0,w.up?"#afb5b567":"#55585855"),Q.addColorStop(1,w.up?"#63686858":"#7b818147"),c.fillStyle=Q,c.fillRect(K-7.15,nt,14.3,U),w.up||(c.strokeStyle=V?xt:"#969b9966",c.lineWidth=.86,c.strokeRect(K-7.15,nt,14.3,U)),_(K-7.2,w.y,K+7.2,w.y,P,1.7),c.restore()}function it(w,N,V,K=null,nt=1){if(N<=0)return;const U=w.b-w.t,P=Math.abs(Math.imul(w.i,127))%Rt,Q=w.up||V;c.fillStyle=V?"#c1f7ee":Q?"#fffffc":"#d5dddd";const W=K&&nt<1,wt=W?w.x-K.x:0;for(let At=0;At<w.dots;At++){const[Ut,gt,Ct,jt,Yt,Tt]=Et[(P+At)%Rt],Qt=w.up?1-gt:gt;let ae=w.x+(Ut-.5)*14.4,le=w.t+U*gt,he=N*(Q?.57:.28)*(.31+.86*Ct)*(.79+.94*Qt**3),ee=.64+1.03*jt;if(W){const Ne=d((nt-.072*Tt-.105*Math.abs(wt)/576-.093*Yt)/.73),Ke=h(Ne),nn=Math.sin(x*Ne),vn=K.x+(Ct-.5)*14,Wl=p(K.t,K.b,jt);ae=p(vn,ae,Ke)+nn*((Ut-.5)*102+(Yt-.5)*34);const Ci=nn*((gt-.5)*138-12+wt*.033)+Math.sin(2*x*Ne)*18*(.5-Tt),Va=p(Wl,le,Ke);le=Va+Ci*(Ci<0?d((Va-91)/82):d((276-Va)/82)),he*=h((nt-.01)/.27)*(.83+nn*.51+.17*Ke),ee+=.34*nn}c.globalAlpha=d(he),c.fillRect(ae-ee*.5,le-ee*.5,ee,ee)}c.globalAlpha=1}let rt=0,ft=-12,Lt=-12,Bt=0,lt=null,ct=null,ht=null,Mt=0,Jt=0,Vt=0,Gt=-12,Zt=1;const qt=()=>s.en?"Drag to browse ETH prices. Tap a day to see 24 hours. Arrow keys inspect prices, Enter changes the period.":"横拖浏览行情，点按日线展开为二十四小时，再点合起。左右键查价，回车切换周期";s.translate=()=>{delete u.dataset.period},l.tabIndex=0,l.setAttribute("role","button"),l.setAttribute("aria-label",qt()),l.style.cursor="grab",l.oncontextmenu=w=>w.preventDefault();function Ot(w,N){if(ht){if(w===ht.to)return;ht.to=w;return}w!==rt&&(w?(Zt=N??lt??Math.round(ft+12),Gt=ft):(Zt=Math.floor((ft+11.5)/24),(Zt<Math.floor(Gt)||Zt>Gt+23)&&(Gt=Zt-12)),ht={to:w,q:rt,base:Gt,hours:w?Zt*24:ft,daily:Zt},lt=null,Mt=0,Bt=0,v())}function st(w,N){if(Jt){const Tt=w-Jt;Vt||(Lt=-8,Vt++),Tt>830&&Vt===1&&(Ot(1,5),Vt++),Tt>2100&&Vt===2&&(lt=134,Mt=w+970,Vt++),Tt>3300&&Vt===3&&(Ot(0),Vt++),Tt>4650&&(Jt=0)}if(ht){const Tt=ht;Tt.q=S.matches?Tt.to:d(Tt.q+(Tt.to?1:-1)*N/(Tt.to?1.04:.89)),Tt.q===Tt.to&&(rt=Tt.to,ft=Lt=rt?Tt.hours:Tt.base,Bt=0,ht=null)}else if(!ct){const Tt=Math.ceil(N/.006),Qt=N/Tt;for(let ae=0;ae<Tt;ae++)Bt+=((Lt-ft)*194-Bt*25)*Qt,ft+=Bt*Qt;(S.matches||Math.abs(ft-Lt)+Math.abs(Bt)*.04<.001)&&(ft=Lt,Bt=0)}Mt&&w>Mt&&(Mt=0,lt=null);const V=ht?ht.q:rt,K=V>.51,nt=ht?K?ht.hours:ht.base:ft,U=E(nt,K),P=!ht&&lt!==null?U.find(Tt=>Tt.i===lt):null,Q=(P==null?void 0:P.i)??(ht&&!K?ht.daily:Math.round(nt+23)),W=M(Q,K),wt=(W.z/W.o-1)*100,At=(wt>0?"+":"")+wt.toFixed(2)+"%",Ut=et(W.z),gt=ht?"morph":ct?"drag":rt?"hour":"day";u.dataset.state!==gt&&(u.dataset.state=gt),(u.dataset.index!==String(Q)||u.dataset.period!==(K?"1H":"1D"))&&(u.dataset.index=String(Q),u.dataset.period=K?"1H":"1D",u.dataset.price=W.z.toFixed(2),l.setAttribute("aria-label",qt()+" "+q(Q,K,!0)+" "+Ut)),vt();const Ct=s.compact?20:17;L("ETH",61,35,Ct,Dt,670),L("/ USD",s.compact?109:103,35,Ct,"#a9adab",510),K&&L(q(Math.floor((nt+11.5)/24),0,!0),s.compact?186:166,35,14,"#a9adab",510),L(Ut,32,71,s.compact?36:33,Dt,590);const jt=32+c.measureText(Ut).width;L(At,jt+14,73,15,wt>=0?xt:"#b4b7b6",570),zt(476,31,132,44,22,"#ffffff0e"),c.strokeStyle="#ffffff14",c.lineWidth=1,c.stroke();const Yt=h((V-.16)/.67);if(zt(480+62*Yt,35,62,36,18,"#e9ebe8"),L("1D",511,54,15,Yt<.5?"#151616":"#bbbdbb",640,"center"),L("1H",573,54,15,Yt>.5?"#151616":"#bbbdbb",640,"center"),Z(),c.save(),c.beginPath(),c.rect(F-3,90,J-F+6,187),c.clip(),ht){const Tt=ht,Qt=E(Tt.base,!1),ae=E(Tt.hours,!0),le=Qt.find(ee=>ee.i===Tt.daily)??Qt[13],he=h(V/.62);for(const ee of Qt){const Ne=ee.i===Tt.daily,Ke=Ne?1-h(V/.39):1-h(V/.66),nn=Ne?ee.x:ee.x+he*(ee.x<le.x?-1:1)*(136+.5*Math.abs(ee.x-le.x));if(nn<20||nn>620)continue;const vn={...ee,x:nn};at(vn,Ke,!1),it(vn,Ke,!1)}for(const ee of ae.slice(1,25))at(ee,h((V-.64)/.36),!1),it(ee,1,!1,le,V)}else{for(const Tt of U){if(Tt.x<23||Tt.x>617)continue;const Qt=Tt===P,ae=P&&!Qt?.64:1;at(Tt,ae,Qt),it(Tt,ae,Qt)}P&&(c.setLineDash([2,4]),_(P.x,94,P.x,277,"#eefdfda0"),c.setLineDash([]),c.fillStyle=xt,c.beginPath(),c.arc(P.x,P.y,4,0,x*2),c.fill())}if(c.restore(),ht?(dt(ht.base,0,1-h(V/.3)),dt(ht.hours,1,h((V-.69)/.31))):dt(ft,rt,1),P){const Tt=q(Q,rt,!0),Qt=d(P.x,91,549);zt(Qt-59,284,118,32,16,"#e6eeeb"),L(Tt,Qt,301,14,"#121414",610,"center")}return!!(ht||Jt||Mt||!ct&&ft!==Lt)}u.stopDemo=()=>{Jt=Vt=0};function mt(){u.stopDemo(),rt=0,ft=Lt=Gt=-12,Bt=0,Mt=0;const w=ct==null?void 0:ct.id;ct=ht=lt=null,w!=null&&l.hasPointerCapture(w)&&l.releasePointerCapture(w),l.style.cursor="grab",v()}u.rewind=mt,u.demo=()=>{mt(),Jt=performance.now(),v()};const y=w=>w.y>=23&&w.y<=85&&w.x>=465;l.onpointerdown=w=>{if(!w.isPrimary||ct||w.button)return;w.preventDefault(),u.stopDemo();const N=m(w);ct={id:w.pointerId,x:N.x,y:N.y,pill:y(N),last:N.x,time:performance.now(),base:ft,v:0,moved:!1},l.setPointerCapture(w.pointerId),l.style.cursor="grabbing",Bt=0,!ct.pill&&!ht&&(lt=bt(N.x,ft),Mt=0),v()},l.onpointermove=w=>{const N=m(w);if(!ct){if(w.pointerType!=="mouse"||ht||Jt)return;l.style.cursor=y(N)?"pointer":"grab",lt=N.y>92&&N.y<303&&N.x>F&&N.x<J?bt(N.x,ft):null,Mt=0,v();return}if(ct.id!==w.pointerId||ct.pill||ht)return;const V=ct,K=N.x-V.x,nt=N.y-V.y;if(!(!V.moved&&Math.hypot(K,nt)<6)){if(V.moved||(V.vertical=Math.abs(nt)>Math.abs(K)*1.05),V.moved=!0,V.dy=nt,!V.vertical){const U=performance.now();V.v=p(V.v,(N.x-V.last)/Math.max(9,U-V.time),.54),V.time=U,V.last=N.x,ft=Lt=V.base-K/pt}lt=bt(N.x,ft),v()}};function $(w,N=!1){if(!ct||w.pointerId!==ct.id)return;const V=ct;if(ct=null,l.hasPointerCapture(V.id)&&l.releasePointerCapture(V.id),l.style.cursor="grab",N){Lt=Math.round(ft),lt=null,v();return}if(V.pill)Ot(V.x<542?0:1);else if(!V.moved&&performance.now()-V.time>365&&!ht)Mt=performance.now()+1400;else if(!V.moved||V.vertical)(!V.vertical||Math.abs(V.dy)>23)&&Ot(V.vertical?V.dy<0?1:0:ht?1-ht.to:1-rt,bt(V.x,V.base)),ht||(Mt=performance.now()+1100);else{const K=!S.matches&&performance.now()-V.time<102?d(V.v*66/pt,-9,9):0;Lt=Math.round(ft-K),lt=null}v()}l.onpointerup=w=>$(w),l.onpointercancel=l.onlostpointercapture=w=>$(w,!0),l.onpointerleave=()=>{!ct&&!Mt&&(lt=null,v())},l.onkeydown=w=>{if(!(w.ctrlKey||w.metaKey||w.altKey||ct)&&["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Enter"," ","Escape","Home"].includes(w.key)){if(w.preventDefault(),u.stopDemo(),w.key==="Home"){mt();return}if(w.key==="Escape"){lt=null,v();return}if(["ArrowLeft","ArrowRight"].includes(w.key)){if(ht)return;lt=(lt??Math.round(ft+12))+(w.key==="ArrowRight"?1:-1),lt<Lt&&(Lt=lt),lt>=Lt+24&&(Lt=lt-23),Mt=performance.now()+2100,v();return}w.repeat||Ot(w.key==="ArrowUp"?1:w.key==="ArrowDown"?0:ht?1-ht.to:1-rt)}},g(st)}function jm(s){const{canvas:c,host:u,c:l,queue:m,run:g,rm:v,local:S,images:x,cap:d,smooth:h}=s,p=Math.PI,z=Math.sin,j=Math.cos,k=152,A=184,b=k/4,M=A/4,B=st=>h(d(st)),q=(st,mt,y)=>st+(mt-st)*y,O=(st,mt)=>{const y=document.createElement("canvas");return y.width=st,y.height=mt,y},et=O(b,M),F=et.getContext("2d",{willReadFrequently:!0});let J=1329;function pt(){return J=Math.imul(J,1664525)+1013904223>>>0,J/4294967296}function yt(st){const mt=O(k*3,A*3),y=mt.getContext("2d");y.scale(3,3),y.beginPath(),y.roundRect(0,0,k,A,6),y.clip();const $=y.createLinearGradient(0,0,k,A);$.addColorStop(0,"#fffefa"),$.addColorStop(.72,"#f6f5f2"),$.addColorStop(1,"#dfdfdb"),y.fillStyle=$,y.fillRect(0,0,k,A),y.save(),y.beginPath(),y.roundRect(6,6,140,156,2),y.clip(),y.drawImage(st,6,-2,140,175),y.restore(),y.beginPath(),y.roundRect(.5,.5,k-1,A-1,5.5),y.strokeStyle="#ffffffbe",y.lineWidth=.85,y.stroke(),F.clearRect(0,0,b,M),F.imageSmoothingQuality="high",F.drawImage(mt,0,0,b,M);const w=F.getImageData(0,0,b,M).data,N=[];for(let V=0;V<b;V++){const K=(pt()-.5)*.053+.027*z(V*.31)+.012*j(V*.7),nt=[];for(let U=0;U<M;U++){const P=4*(V+U*b),Q=w[P],W=w[P+2],wt=w[P+1],At=.05+K*.7+.442*(U+pt()*.89)/M;nt.push({delay:At,x:4*V+2-k/2,y:4*U+2-A/2,color:"rgb("+Q+","+wt+","+W+")",r:Q,a:wt,b:W,span:.317+.094*pt(),phase:pt()*2*p,scatter:pt()*42-21,landing:(pt()-.5)*38,brightness:.57+.43*pt(),size:1.05+1.55*pt()})}N.push(nt)}return{card:mt,grid:N}}let St=null,kt=0,bt=0,Dt=0,xt=0,zt=0,L=null,_=!1,vt=0,Rt=0,Et=0,E=0;const Z=[0,1,3,2],dt=[[153,207,-18,.89],[262,186,-6,1.02],[379,193,4,1.07],[486,203,17,.91]];function at(st){const mt=((st+Dt)%4+4)%4,y=Math.floor(mt),$=mt-y,w=dt[y],N=dt[(y+1)%4];let[V,K,nt,U]=w.map((wt,At)=>q(wt,N[At],$));const P=y===3?z(p*$):0,Q=2-Math.abs(mt-1.62)-4*P;K-=P*13+z(p*$)*8,U-=.21*P;const W=Math.max(0,Q)*.5*vt;return{x:V+Rt*Q*4,y:K-8*W,a:(nt+d(zt*1.52,-6,6)+Rt*2.2)*p/180,k:U+.026*W,z:Q,id:Z[st],delay:[.037,.069,0,.102][st]}}function it(st,mt,y,$,w){l.save(),l.translate(st,mt),l.scale(y,$);const N=l.createRadialGradient(0,0,0,0,0,1);N.addColorStop(0,w),N.addColorStop(1,"transparent"),l.fillStyle=N,l.fillRect(-1,-1,2,2),l.restore()}let rt=0,ft=0,Lt=0,Bt=0;function lt(st,mt){const{grid:y,card:$}=St[st.id],w=kt-st.delay,N=j(st.a)*st.k,V=z(st.a)*st.k,K=[];if(l.save(),l.translate(st.x,st.y),l.rotate(st.a),l.scale(st.k,st.k),l.translate(-k/2,-A/2),w<.01)l.shadowColor="#000a",l.shadowBlur=21*mt,l.shadowOffsetY=10*mt,l.shadowOffsetX=2*mt;else{l.beginPath(),l.moveTo(0,A);for(let nt=0;nt<b;nt++){const U=y[nt];let P=0;for(;P<M&&w>=U[P].delay;){const Q=U[P++];w<Q.delay+Q.span&&K.push(Q)}l.lineTo(4*nt,P*4),l.lineTo(4*nt+4,P*4)}l.lineTo(k,A),l.closePath(),l.clip()}if(l.drawImage($,0,0,k,A),l.shadowColor="transparent",vt>.01){l.beginPath(),l.roundRect(0,0,k,A,6),l.clip();const nt=k*.57+Rt*k*.73,U=l.createLinearGradient(nt-71,0,nt+53,33);U.addColorStop(0,"transparent"),U.addColorStop(.53,"rgba(255,255,248,"+vt*.104+")"),U.addColorStop(1,"transparent"),l.fillStyle=U,l.fillRect(0,0,k,A)}if(l.restore(),!!K.length){l.save();for(const nt of K){const U=(w-nt.delay)/nt.span,P=B(U/.22),Q=d((U-.12)/.88),W=Q*Q*(1.47-.47*Q),wt=z(p*W),At=.72+.28*z(nt.phase+U*14),Ut=st.x+nt.x*N-nt.y*V,gt=st.y+nt.x*V+nt.y*N,Ct=q(Ut,320+nt.landing,W)+(1-W)*P*nt.scatter*.6+wt*(12*z(nt.phase+U*6)+25*z(6*W+st.id*.31)),jt=q(gt,53,W)-(1-W)*P*(12+z(nt.phase)*10)+wt*7*j(nt.phase+U*5),Yt=q(4.06*st.k,nt.size,P)*(1-.55*W);if(Q>.79){const Tt=B((Q-.79)/.21);rt+=Tt,ft+=nt.r*Tt,Lt+=nt.a*Tt,Bt+=nt.b*Tt}if(l.fillStyle=nt.color,l.globalAlpha=q(1,nt.brightness,P),W>.16){const Tt=(5+At*14)*B((W-.16)/.72),Qt=(320+nt.landing-Ct)/(58+jt-53),ae=1/Math.sqrt(Qt*Qt+1);l.globalAlpha=nt.brightness*At*.56;const le=ct,he=ae*le.a,ee=Qt*he;l.setTransform(he,ee,-ee,he,Ct*le.a+le.e,jt*le.d+le.f),l.fillRect(-Yt*.44,0,Yt*.88,Tt),l.setTransform(ct)}l.globalAlpha=q(1,nt.brightness*At,P),l.fillRect(Ct-Yt/2,jt-Yt/2,Yt,Yt),At>.92&&W>.06&&(l.globalAlpha=.16,l.fillRect(Ct-Yt*1.43,jt-Yt*1.43,Yt*2.86,Yt*2.86),l.fillStyle="#fffefa",l.globalAlpha=.84,l.fillRect(Ct-.61,jt-.61,1.22,1.22))}l.restore()}}let ct,ht=0,Mt=0;function Jt(st,mt,y){if(l.save(),l.translate(st,mt),l.lineWidth=1.9,l.beginPath(),l.moveTo(-7,6),l.bezierCurveTo(-15,6,-15,-5,-8,-5),l.bezierCurveTo(-6,-14,7,-13,8,-4),l.bezierCurveTo(15,-3,14,6,7,6),l.stroke(),y>.92){const $=B((y-.92)/.08);l.beginPath(),l.moveTo(-4,3),l.lineTo(-4+3*$,3+3*$),l.lineTo(-4+9*$,3-4*$),l.stroke()}else l.translate(0,y>0?z(y*27)*1.4:0),l.beginPath(),l.moveTo(0,10),l.lineTo(0,-2),l.moveTo(-4,2),l.lineTo(0,-2),l.lineTo(4,2),l.stroke();l.restore()}function Vt(st){const mt=B(kt/.14),y=B((kt-.9)/.1),$=d(rt/320),w=z(y*p),N=mt-y,V=66+24*N+(s.en?29:17)*y+4*w,K=22+1.8*$+2*y,nt=35+y*120,U=$*(11+z(kt*60)*1.5),P=rt?ft/rt:216,Q=rt?Lt/rt:232,W=rt?Bt/rt:227,wt=gt=>"rgba("+[P,Math.max(Math.min(P,W)-1,Q),W].map(Ct=>Math.round(Ct*.84+40)).join(",")+","+gt+")";if(l.save(),l.translate(320,nt),$>.01&&(l.save(),l.globalCompositeOperation="lighter",it(0,K+5,213,119,wt($*.26)),it(0,K+5,87,46,wt($*.51)),it(0,K+4,30,50,"rgba(255,255,247,"+$*.6+")"),l.restore()),y>0){l.save(),l.globalAlpha=y,it(0,0,198,120,"#d9f2ea10");for(let gt=0;gt<4;gt++){const Ct=(gt-1.5)/1.5;l.save(),l.translate(Ct*47,-y*49+Math.abs(Ct)*9),l.rotate(Ct*.25),l.shadowColor="#0009",l.shadowBlur=st*11,l.drawImage(St[Z[gt]].card,-31,-35,62,75),l.restore()}l.restore()}l.beginPath(),l.moveTo(-V+K,-K),l.arc(V-K,0,K,-p/2,p/2),l.lineTo(42,K),l.bezierCurveTo(16,K,19,K+U,0,K+U),l.bezierCurveTo(-19,K+U,-16,K,-42,K),l.lineTo(-V+K,K),l.arc(-V+K,0,K,p/2,1.5*p),l.closePath(),l.shadowColor="#000b",l.shadowBlur=11*st,l.shadowOffsetY=5*st,l.fillStyle="#040505",l.fill(),l.shadowColor="transparent";const At=l.createLinearGradient(0,-K,0,K+U);At.addColorStop(0,"#747775"),At.addColorStop(.52,"#292b2b"),At.addColorStop(1,wt(.39+.6*$)),l.lineWidth=1.26,l.strokeStyle=At,l.stroke(),l.strokeStyle="#f7faf7",l.fillStyle="#f1f3f1",l.lineCap="round",l.lineJoin="round";const Ut=-28-11*mt-(s.en?19:0)*y;if(Jt(Ut,0,kt),l.font="600 16px Montserrat",l.textBaseline="middle",l.textAlign="center",y>.56)l.font='500 16px Montserrat, "HarmonyOS Sans SC"',l.fillText(s.en?"Backed up":"已备份",18,0);else{const gt=16+6*mt;l.fillText(N>.1?Math.round(100*B((kt-.18)/.74))+"%":"4",N>.1?gt:s.en?11:5,1),N<=.1&&!s.en&&(l.font='500 14px "HarmonyOS Sans SC"',l.fillText("张",21,1));const Ct=41+20*N;l.strokeStyle="#555956",l.lineWidth=1.8,l.beginPath(),l.arc(Ct,0,6.5,0,2*p),l.stroke(),l.strokeStyle="#edf6f2",l.beginPath(),l.arc(Ct,0,6.5,-p/2,2*p*B((kt-.18)/.74)-p/2),l.stroke(),N<.1&&(l.fillStyle="#c1cbc7",l.beginPath(),l.arc(Ct,0,2.1,0,2*p),l.fill())}l.restore()}function Gt(st){u.dataset.state!==st&&(u.dataset.state=st,c.setAttribute("aria-label",s.en?st==="idle"?"Swipe to browse. Tap to back up photos":st==="saved"?"Backed up. Tap to restore photos":"Tap to reverse":st==="idle"?"左右拨动照片，点按备份":st==="saved"?"备份成功，点按取回照片":"点按反向播放"),c.setAttribute("aria-pressed",String(bt===1)))}function Zt(st,mt,y){if(!St){if(!x.every(N=>N.naturalWidth))return!1;St=x.map(yt)}if(E){const N=st-E;N>2550?(bt=0,E=0):N>533&&(bt=1)}const $=v.matches?1:1-Math.exp(-mt*12);if(vt+=(+_-vt)*$,Rt+=(Et-Rt)*$,!L){const N=Math.ceil(mt/.006);for(let V=0;V<N;V++)zt+=((xt-Dt)*187-23*zt)*mt/N,Dt+=zt*mt/N;(v.matches||Math.abs(xt-Dt)+Math.abs(zt)<.003||Mt&&st>Mt)&&(Dt=xt,zt=Mt=0)}if(!L&&Math.abs(Dt-xt)<.035&&kt!==bt){const N=(ht?Math.min(120,Math.max(0,st-ht)):mt*1e3)/(bt?1780:1560);kt=v.matches?bt:d(bt?kt+N:kt-N)}ht=kt===bt||L?0:st,ct=l.getTransform(),rt=ft=Lt=Bt=0;const w=dt.map((N,V)=>at(V)).sort((N,V)=>N.z-V.z);if(kt<.99)for(const N of w)lt(N,y);return Vt(y),u.dataset.front=String(w[3].id),Gt(kt!==bt?bt?"uploading":"returning":kt?"saved":Dt!==xt?"swiping":"idle"),!!E||kt!==bt||!L&&Dt!==xt||Math.abs(Et-Rt)+Math.abs(+_-vt)>.005}function qt(){bt=1-bt,m()}c.tabIndex=0,c.setAttribute("role","button"),c.style.cursor="pointer",c.onpointerdown=st=>{if(st.button||L||!st.isPrimary)return;Mt=E=0;const mt=S(st);L={id:st.pointerId,x:mt.x,y:mt.y,from:Dt,move:0,slide:kt===0&&bt===0&&mt.y>75},c.setPointerCapture(st.pointerId)},c.onpointermove=st=>{const mt=S(st);!v.matches&&st.pointerType==="mouse"&&(_=mt.y>74&&Math.abs(mt.x-320)<242&&kt===0,Et=_?d((mt.x-320)/228,-1,1):0),L&&L.id===st.pointerId&&L.slide&&(L.move=mt.x-L.x,Dt=L.from+d(L.move/156,-1.52,1.52),zt=0),m()};function Ot(st,mt=!1){if(!L||st.pointerId!==L.id)return;const y=L;L=null,c.hasPointerCapture(st.pointerId)&&c.releasePointerCapture(st.pointerId),Mt=performance.now()+790,mt?xt=Math.round(y.from):Math.abs(y.move)>=7?xt=Math.round(y.from)+(Math.abs(y.move)>26?Math.sign(y.move):0):(xt=Math.round(y.from),qt()),m()}c.onpointerup=st=>Ot(st),c.onpointercancel=c.onlostpointercapture=st=>Ot(st,!0),c.addEventListener("touchend",st=>{L&&!st.touches.length&&Ot({pointerId:L.id})},{passive:!0}),c.addEventListener("touchcancel",()=>{L&&Ot({pointerId:L.id},!0)},{passive:!0}),window.addEventListener("blur",()=>{L&&Ot({pointerId:L.id},!0)},{signal:s.signal}),c.onpointerleave=()=>{_=!1,Et=0,m()},c.onclick=st=>{!st.detail&&!L&&qt()},c.onkeydown=st=>{L||((st.key==="Enter"||st.key===" ")&&(st.preventDefault(),st.repeat||qt()),kt===0&&(st.key==="ArrowLeft"||st.key==="ArrowRight")&&(st.preventDefault(),Mt=0,xt+=st.key==="ArrowRight"?1:-1,m()))},u.rewind=()=>{const st=L==null?void 0:L.id;L=null,st!=null&&c.hasPointerCapture(st)&&c.releasePointerCapture(st),Dt=xt=zt=kt=bt=E=Et=Rt=vt=ht=Mt=0,_=!1,Gt("idle"),m()},u.stopDemo=()=>{E=0},u.demo=()=>{u.rewind(),xt=-1,E=performance.now(),m()},s.translate=()=>{const st=u.dataset.state;delete u.dataset.state,Gt(st)},Gt("idle"),g(Zt)}function Dm(s){const{host:c,canvas:u,c:l,local:m,queue:g,run:v,rm:S,cap:x,smooth:d}=s,h=Math.PI,p=2*h,z=Math.sin,j=Math.cos,k=(U,P,Q)=>U+(P-U)*Q,A=352,b=148,M=320,B=101,q=282,O=366,et=3,F=[{discount:50,foil:["#bcc2c2","#fafbf7","#cad5d3","#f8efdb","#e5eae7","#a3abaa","#e8edeb"],ink:"#161918",metal:"#55615e"},{discount:30,foil:["#928472","#fff1d4","#bea98a","#f1e8cd","#fcf7ea","#a79475","#fff7dd"],ink:"#261f18",metal:"#695237"},{discount:70,foil:["#425451","#97b8b2","#c3dad6","#8daca7","#d3dfd5","#80948d","#bfd8d1"],ink:"#101917",metal:"#2c4b48"}],J=U=>(U%3+3)%3,pt=134,yt=(U,P)=>{const Q=document.createElement("canvas");return Q.width=U,Q.height=P,Q},St=(U,P,Q,W,wt,At)=>{const Ut=U.createLinearGradient(P,Q,W,wt);return At.forEach((gt,Ct)=>Ut.addColorStop(Ct/(At.length-1),gt)),Ut},kt=(U,P,Q=500)=>{U.font=Q+" "+P+"px Montserrat",U.textBaseline="middle"};function bt(U,P,Q,W,wt){U.beginPath(),U.arc(P,Q,W,0,p),U.fillStyle=wt,U.fill()}function Dt(U,P,Q,W,wt,At,Ut="left",gt=0){kt(U,wt,At),U.textAlign=Ut,gt&&(U.letterSpacing=gt+"px"),U.fillText(P,Q,W),gt&&(U.letterSpacing="0px")}function xt(U){U.beginPath(),U.moveTo(14,0),U.lineTo(q-8,0),U.arc(q,0,8,h,0,!0),U.lineTo(A-14,0),U.arcTo(A,0,A,14,14),U.lineTo(A,b/2-8),U.arc(A,b/2,8,-h/2,-3*h/2,!0),U.lineTo(A,b-14),U.arcTo(A,b,A-14,b,14),U.lineTo(q+8,b),U.arc(q,b,8,0,h,!0),U.lineTo(14,b),U.arcTo(0,b,0,b-14,14),U.lineTo(0,b/2+8),U.arc(0,b/2,8,h/2,-h/2,!0),U.lineTo(0,14),U.arcTo(0,0,14,0,14),U.closePath()}function zt(U,{ink:P,metal:Q}){const W=new Path2D;W.addPath(new Path2D("M0 154V10Q0 0 10 0H73Q81 0 86 5L156 77Q160 81 164 77L234 5Q239 0 247 0H310Q320 0 320 10V154H249V81L180 150Q176 154 170 154H150Q144 154 140 150L71 81V154Z"),new DOMMatrix().skewX(-10).translate(-44,-29).scale(88/320,58/154)),U.save(),U.translate(215,74);const wt=new Path2D,At=St(U,-41,-31,38,24,[P,Q,P,P,Q,P]);for(let Ut=-15;Ut<=15;Ut++)for(let gt=-17;gt<=17;gt++){const Ct=gt*3.08,jt=Ut*3.08,Tt=2.26-1.75*d(x((Ct-.56*jt+7)/72));wt.moveTo(Ct+Tt,jt),wt.arc(Ct,jt,Tt,0,p);const Qt=x(1-Math.abs(jt)/48)*x(1-Math.abs(Ct)/55);Qt>.05&&bt(U,Ct,jt,.22+Qt*.75,Q+"a8")}U.clip(W),U.clip(wt),U.fillStyle=At,U.fillRect(-56,-32,112,64),U.fillStyle=St(U,-32,-14,42,18,["#ffffff00","#ffffff00","#bce6d733","#fef3cf7a","#abdee358","#ffffff00","#ffffff00"]),U.fillRect(-56,-32,112,64),U.restore()}function L(U,P){const Q=yt(A*et,b*et),W=Q.getContext("2d",{willReadFrequently:!0});let wt=14;const At=()=>(wt=Math.imul(wt,1664525)+1013904223>>>0)/4294967296;W.scale(et,et),xt(W),W.save(),W.clip(),W.fillStyle=St(W,4,154,A,-25,U.foil),W.fillRect(0,0,A,b),W.fillStyle=St(W,0,0,22,148,["#fff7","#fff0","#0001","#fff2"]),W.fillRect(0,0,A,b),W.fillStyle="#fffb",W.fillRect(1,0,A-2,1);for(let jt=0;jt<b;jt+=.67)W.fillStyle=At()<.48?"#00000009":"#ffffff30",W.fillRect(0,jt,A,.28);for(let jt=0;jt<13e3;jt++)W.fillStyle=jt%2?"#ffffff41":"#00000011",W.fillRect(A*At(),b*At(),.43,.46);zt(W,U),W.fillStyle=U.ink,Dt(W,"MIMO",23,25,16,900,"left",-1.15),Dt(W,"®",72,20,7.4,650),Dt(W,String(U.discount),20,77,66,670,"left",-4.2),Dt(W,"%",109,64,32,610,"left",-1),Dt(W,"OFF",109,93,16,690,"left",.55),Dt(W,"C O U P O N    /    0"+(P+1),24,126,10.3,600),W.strokeStyle=U.metal+"94",W.lineWidth=1,W.setLineDash([3,3]),W.beginPath(),W.moveTo(q,12),W.lineTo(q,b-12),W.stroke(),W.setLineDash([]);let Ut=20;for(;Ut<127;){const jt=[.8,1,1.4,2,3][Math.floor(At()*5)];W.fillRect(307,Ut,26,jt),Ut+=jt+(.78+At()*1.66)}W.save(),W.translate(300,74),W.rotate(-h/2),Dt(W,"MO  017  "+U.discount+"  28",0,0,8.3,560,"center",1.4),W.restore(),xt(W),W.strokeStyle="#53615d53",W.lineWidth=2.3,W.stroke(),W.translate(0,.35),xt(W),W.lineWidth=1.15,W.strokeStyle="#ffffffcd",W.stroke(),W.restore(),U.print=Q;const gt=W.getImageData(0,0,Q.width,Q.height).data,Ct=[];for(let jt=0;jt<b;jt+=2.85)for(let Yt=0;Yt<A;Yt+=2.85){const Tt=Yt+At()*2.83,Qt=jt+At()*2.83,ae=(Math.floor(Qt*et)*Q.width+Math.floor(Tt*et))*4;if(Tt>=A||Qt>=b||gt[ae+3]<135)continue;const le=At()*62;Ct.push({x:Tt,y:Qt,start:vt(Tt,Qt)+At()*.022-.007,duration:.39+At()*.085,r:At(),phase:At()*p,skew:At()-.5,shine:At(),color:"rgb("+[gt[ae],gt[ae+1],gt[ae+2]].map(he=>Math.min(255,Math.floor(he+le))).join(",")+")"})}U.grains=Ct}const _=U=>.012*z(U*.234)+.019*z(U*.105)+.006*j(U*.734)+.008*z(U*4.33);function vt(U,P){return .046+U/A*.426+_(P)}let Rt=!1;function Et(){Rt||(F.forEach(L),Rt=!0)}let E=0,Z=0,dt=0,at=0,it=0,rt=null,ft=0,Lt=0,Bt=0,lt=0,ct=0,ht=-1;const Mt=yt(96,96),Jt=Mt.getContext("2d"),Vt=Jt.createRadialGradient(48,48,0,48,48,48);Vt.addColorStop(0,"#f5fffae6"),Vt.addColorStop(.24,"#d8f6ee55"),Vt.addColorStop(1,"#c6ebe000"),Jt.fillStyle=Vt,Jt.fillRect(0,0,96,96);function Gt(U,P,Q,W){l.save(),l.globalAlpha*=W,l.drawImage(Mt,U-Q,P-Q,2*Q,2*Q),l.restore()}function Zt(U,P,Q,W,wt,At,Ut){if(!(wt>.53||At<=0)){if(l.save(),l.translate(P,Q),l.scale(W,W),l.translate(-A/2,-b/2),l.globalAlpha=At,wt>0){l.beginPath();for(let gt=0;gt<=b;gt+=1)l.lineTo(A*(wt-.046-_(gt))/.426,gt);l.lineTo(A,b),l.lineTo(A,0),l.closePath(),l.clip()}if(l.drawImage(U.print,0,0,A,b),Ut&&Lt>.003){xt(l),l.clip();const gt=A*(.5+lt*.78);l.fillStyle=St(l,gt-90,0,gt+60,68,["#e1f9f600","#cefcf941","#fff9","#fff7cf2e","#fefddc00"]),l.globalCompositeOperation="screen",l.globalAlpha*=Lt*.68,l.fillRect(0,0,A,b)}l.restore()}}function qt(U,P){if(!P||P>=1)return;l.save(),l.globalCompositeOperation="lighter";const Q=M-A*.5,W=B-b*.5;let wt=0;for(const Ut of U.grains){const gt=(P-Ut.start)/Ut.duration;if(gt<=0||gt>=1)continue;const Ct=gt*gt,jt=1-gt,Yt=z(gt*h),Tt=.28+.72*Ut.r,Qt=Q+Ut.x,ae=W+Ut.y,le=z(Ut.phase+gt*4.4)*Yt,he=jt*jt*jt*Qt+3*gt*jt*jt*(Qt+Ut.skew*58-64)+3*Ct*jt*513+Ct*gt*429+le*19*Tt,ee=jt*jt*jt*ae+3*gt*jt*jt*(ae+70+Ut.skew*79)+3*Ct*jt*208+Ct*gt*270+j(Ut.phase+3.1*gt)*Yt*16*Tt,Ne=(.52+Ut.shine*1.4)*(.65+jt*.42);if(l.globalAlpha=x((.31+Ut.r*.69)*(1-.38*gt)*jt*10)*(.43+.57*Ut.shine),l.fillStyle=Ut.color,l.fillRect(he-Ne*.5,ee-Ne*.5,Ne,Ne),Ut.shine>.973){const Ke=z(h*x(gt*1.15))*Ut.shine;Gt(he,ee,7.4,Ke*.78),Ut.r>.68&&(l.fillStyle="#fffcef",l.fillRect(he-.4,ee-3,.82,6),l.fillRect(he-3,ee-.4,6,.82))}gt>.89&&(wt+=.0025)}l.restore();const At=x(wt);Gt(429,270,62,At*.53),Gt(429,270,15,At)}function Ot(U,P){const Q=d(x((P-.475)/.43)),W=d(x((P-.49)/.16)),wt="$134.00",At=pt*(1-U.discount*.01),Ut=("$"+At.toFixed(2)).padStart(7," ");l.save();const gt=284-27*W;if(l.fillStyle="#b6bab9",Dt(l,"Total",gt-15,271,17.5,500,"right"),l.fillStyle="#f8f9f7",Q===0||Q===1)Dt(l,Q===0?wt:Ut.trim(),gt,270,33,590,"left",-1);else{let jt=function(Yt,Tt){return l.measureText(Yt.slice(0,Tt).trim()).width};l.beginPath(),l.rect(gt-3,252,164,37),l.clip();const Ct=Yt=>d(x(Q*1.42-.42*Yt/6));kt(l,33,590),l.letterSpacing="-1px",l.textAlign="left";for(let Yt=0;Yt<7;Yt++){const Tt=Ct(Yt),Qt=gt+k(jt(wt,Yt),jt(Ut,Yt),Q);wt[Yt]===Ut[Yt]||Yt===4?l.fillText(wt[Yt],Qt,270):(l.fillText(wt[Yt],Qt,270+36*Tt),l.fillText(Ut[Yt],Qt,270-36*(1-Tt)))}}if(l.restore(),W>0){l.save(),l.translate(429,270);const Ct=W+.15*z(h*W);l.scale(Ct,Ct),l.globalAlpha=W,l.drawImage(U.print,-34,-14,68,28),l.restore()}}function st(U,P){const Q=d(x((P-.64)/.27));Q&&(l.save(),l.globalAlpha=Q,l.translate(M,B+9*(1-Q)),l.scale(.94+.06*Q,.94+.06*Q),l.translate(-A/2,-b/2),xt(l),l.fillStyle=St(l,27,16,A,b,["#303532","#1b1f1e","#222625"]),l.fill(),l.strokeStyle="#d7e5dd36",l.lineWidth=1,l.stroke(),l.beginPath(),l.moveTo(q,14),l.lineTo(q,b-14),l.setLineDash([3,4]),l.stroke(),l.setLineDash([]),l.fillStyle="#b2ccc5",Dt(l,U.discount+"% applied",29,41,17,560),l.fillStyle="#f6faf8",Dt(l,"-$"+(pt*U.discount*.01).toFixed(2),25,91,43,595,"left",-1.9),bt(l,317,74,17,"#ffffff13"),l.strokeStyle="#eff2ee",l.lineWidth=1.65,l.lineCap="round",l.beginPath(),l.moveTo(312,69),l.lineTo(322,79),l.moveTo(322,69),l.lineTo(312,79),l.stroke(),l.restore())}function mt(){const U=J(Math.round(Z)),P=at===1;u.setAttribute("aria-label",s.en?P?"Applied. Press to remove":"Apply "+F[U].discount+"% off. Swipe or use arrow keys to change coupons":P?"已抵扣，点击移除优惠券":"点按使用 "+F[U].discount+"% 优惠券，左右拖动或按方向键换券"),u.setAttribute("aria-pressed",String(P)),c.dataset.state=at===it?P?"applied":"idle":it?"applying":"undo",c.dataset.discount=String(F[U].discount),c.dataset.total=(pt*(1-(P?F[U].discount*.01:0))).toFixed(2)}function y(U,P){if(Et(),ct){const Ct=U-ct;Ct>=315&&ht===0&&(Z=1,ht=1),Ct>=1040&&ht===1&&($(),ht=2),Ct>=3510&&ht===2&&($(),ht=3),Ct>=4820&&(ct=0,ht=-1)}const Q=at;at!==it&&(S.matches?at=it:it?at=Math.min(1,at+P/1.82):at=Math.max(0,at-P/1.03)),Q!==at&&at===it&&mt();const W=Math.max(1,Math.ceil(P/.008));for(let Ct=0;Ct<W;Ct++){const jt=P/W;dt+=((Z-E)*163-21*dt)*jt,E+=dt*jt,Lt+=(ft-Lt)*jt*15,lt+=(Bt-lt)*jt*14}S.matches&&(dt=Lt=lt=0,E=Z),Math.abs(dt)+Math.abs(E-Z)<4e-4&&(E=Z,dt=0);const wt=at,At=Math.round(E),Ut=F[J(At)],gt=1-d(x(wt/.325));for(const Ct of[At-1,At+1,At]){const jt=Ct-E,Yt=Math.abs(jt),Tt=Ct===At,Qt=d(x(Yt)),ae=(1-.54*Qt)*(Tt?1:gt),le=1-.16*Qt,he=M+jt*O,ee=B+2*Qt;Zt(F[J(Ct)],he,ee,le,Tt?wt:0,ae,Tt)}l.save(),l.globalCompositeOperation="destination-in",l.fillStyle=St(l,0,0,640,0,["#0000","#0008","#000","#000","#000","#000","#000","#000","#000","#0008","#0000"]),l.fillRect(-20,-20,680,360),l.restore();for(let Ct=0;Ct<3;Ct++){const jt=1-x(Math.abs(((Ct-E+1.5)%3+3)%3-1.5));l.save(),l.globalAlpha=(.23+.54*jt)*gt,l.fillStyle="#fff";const Yt=4+6*jt;l.beginPath(),l.roundRect(M+(Ct-1)*14-Yt/2,199,Yt,4,2),l.fill(),l.restore()}return st(Ut,wt),Ot(Ut,wt),qt(Ut,wt),!!ct||it!==at||E!==Z||!S.matches&&Math.abs(Lt-ft)+Math.abs(lt-Bt)>.005}function $(){rt||Math.abs(Z-E)>.18||(E=Z=Math.round(Z),dt=0,it=1-it,ft=0,mt(),g())}function w(U){it||at||rt||(Z=Math.round(Z)+U,ft=0,mt(),g())}function N(){ct=0,ht=-1}function V(){const U=rt==null?void 0:rt.id;rt=null,U!=null&&u.hasPointerCapture(U)&&u.releasePointerCapture(U)}function K(){V(),N(),Z=E=dt=it=at=ft=Lt=Bt=lt=0,mt(),g()}u.setAttribute("role","button"),u.tabIndex=0,u.style.cursor="pointer",u.onpointerdown=U=>{if(rt||!U.isPrimary||U.button!==0)return;N();const{x:P,y:Q}=m(U);rt={x:P,y:Q,id:U.pointerId,start:E,drag:!1,t:performance.now(),last:P,v:0},u.setPointerCapture(rt.id)},u.onpointermove=U=>{const{x:P,y:Q}=m(U);if(!at&&!it)if(rt&&rt.id===U.pointerId){const W=P-rt.x;if(rt.drag||Math.abs(W)>7){rt.drag=!0;const wt=performance.now();rt.v=k(rt.v,(P-rt.last)/Math.max(9,wt-rt.t),.55),rt.last=P,rt.t=wt,E=Z=rt.start-W/O,dt=0,ft=0,u.style.cursor="grabbing",g()}}else U.pointerType==="mouse"&&(ft=Math.abs(P-M)<=175&&Math.abs(Q-B)<73?1:0,Bt=x((P-M)/165,-1,1),g())},u.onpointerleave=()=>{ft=0,Bt=0,g()};function nt(U,P=!1){if(!rt||rt.id!==U.pointerId)return;const Q=rt;if(V(),u.style.cursor="pointer",Q.drag){const W=P||performance.now()-Q.t>112?0:x(Q.v*.32,-.69,.69);Z=Math.round(P?Q.start:E-W),!P&&Z===Math.round(Q.start)&&Math.abs(Q.x-Q.last)>48&&(Z+=Q.last>Q.x?-1:1),mt(),g()}else if(!P)if(at||it)$();else if(Q.y>184&&Q.y<219&&Math.abs(Q.x-M)<27){const W=x(Math.round((Q.x-M)/14)+1,0,2);w(J(W-Math.round(Z)+1)-1)}else Q.y<188&&Math.abs(Q.x-M)>181?w(Math.sign(Q.x-M)):$()}u.onpointerup=U=>nt(U),u.onpointercancel=u.onlostpointercapture=U=>nt(U,!0),u.onkeydown=U=>{U.altKey||U.ctrlKey||U.metaKey||rt||["Enter"," ","ArrowLeft","ArrowRight","Escape"].includes(U.key)&&(N(),U.preventDefault(),U.key==="ArrowLeft"?w(-1):U.key==="ArrowRight"?w(1):U.key==="Escape"?it&&$():U.repeat||$())},u.onclick=U=>{!U.detail&&!rt&&$()},c.rewind=K,c.stopDemo=N,c.demo=()=>{K(),ct=performance.now(),ht=0,g()},s.translate=mt,v(y),K()}function Lm(s){const{canvas:c,c:u,host:l,local:m,run:g,rm:v,queue:S,cap:x,smooth:d}=s,h=414,p=286,z=(640-h)/2,j=18,k=26,A=Math.PI,b=(y,$,w)=>y+($-y)*w,M=(y,$,w,N,V)=>{y.fillStyle=V,y.beginPath(),y.arc($,w,N,0,A*2),y.fill()};function B(y,$,w,N,V,K,nt,U){y.beginPath(),y.roundRect($,w,N,V,K),nt&&(y.fillStyle=nt,y.fill()),U&&(y.lineWidth=1,y.strokeStyle=U,y.stroke())}function q(y,$,w,N=1.7){y.beginPath(),y.moveTo(...$[0]),$.slice(1).forEach(V=>y.lineTo(...V)),y.strokeStyle=w,y.lineWidth=N,y.lineCap=y.lineJoin="round",y.stroke()}function O(y,$,w,N,V,K,nt,U=0,P="left"){y.font=K+" "+V+'px Montserrat, "HarmonyOS Sans SC"',y.textAlign=P,y.textBaseline="middle",y.fillStyle=nt,y.letterSpacing=U+"px",y.fillText($,w,N),y.letterSpacing="0px"}function et(y,$,w,N,V,K){const nt=y.createLinearGradient($,w,N,V);return K.forEach((U,P)=>nt.addColorStop(P/(K.length-1),U)),nt}function F(y,$,w,N,V){const K=y.createRadialGradient($,w,0,$,w,N);K.addColorStop(0,V),K.addColorStop(1,"#bdffef00"),y.fillStyle=K,y.fillRect($-N,w-N,N*2,N*2)}function J(y){y.save(),y.translate(47,44),M(y,0,0,20,et(y,-14,-17,17,14,["#fff","#b3b7b5","#efeeea"]));for(const[$,w]of[[[[0,-14],[-9,1],[0,6]],"#454848"],[[[0,-14],[9,1],[0,6]],"#141615"],[[[-9,3],[0,14],[0,8]],"#505552"],[[[9,3],[0,14],[0,8]],"#141615"]]){y.beginPath();for(const N of $)y.lineTo(...N);y.closePath(),y.fillStyle=w,y.fill()}y.translate(32,0),M(y,0,0,22,"#161817"),M(y,0,0,20,et(y,-13,-12,14,18,["#929a96","#d9e0d9","#505854"])),M(y,0,0,19,"#303634"),O(y,"$",0,1,22,600,"#f5f7f4",0,"center");for(const $ of[0,A])y.beginPath(),y.arc(0,0,13.4,$-1.09,$+1.09),y.strokeStyle="#fafcfa",y.lineWidth=1.6,y.stroke();y.restore()}function pt(y){M(y,48,44,21.2,"#ccedde"),q(y,[[39,44],[45,50],[57,37]],"#0c201c",3.5),O(y,s.en?"Swap complete":"兑换成功",82,45,19,500,"#ebfff6")}function yt(y,$){y.save(),F(y,363,58,185,$?"#7dceb63e":"#bedbd03d"),F(y,389,184,141,"#e9eecc1c"),y.beginPath(),y.rect(0,0,h,p),y.clip();const w=Math.sin,N=Math.cos;for(let V=-1;V<107;V++){const K=V*2.82;for(let nt=0;nt<149;nt++){const U=(nt+.5*(V%2))*2.82,P=U-341,Q=K-92,W=Math.atan2(Q,P),wt=Math.hypot(P,Q),At=w(W*2+wt*.013+1.6)*18+w(W*3-wt*.015)*10,Ut=wt-75-At,gt=Math.exp(-(Ut*Ut)/320),Ct=Math.exp(-((Ut-22)**2)/1400),jt=w(U*.026+K*.017+w(K*.044+.51)*1.7+W),Yt=x(.11+.78*gt+.39*Ct+.22*jt),Tt=d((U-201)/62)*d((K-62)/30)*d((187-K)/26),Qt=d((U-180)/154)*d((p-K-22)/78)*(1-.94*Tt*d((343-U)/41)),ae=Yt*Qt;if(ae<.034)continue;const le=d(.52+.51*N(W*3-wt*.021)),he=Math.floor(ae*190+58);let ee=he+24*le-($?31:19)*(1-le),Ne=he+10,Ke=he+7-26*le;M(y,U,K,.19+ae*1.09,"rgb("+[ee|0,Ne|0,Ke|0]+")")}}y.restore()}function St(y,$){const w=$?"USDC":"ETH",N=$?"+1,600.00":"0.50",V=27,K=139;y.save(),y.textAlign="left",y.textBaseline="alphabetic",y.fillStyle="#f7fbf9",y.font="570 "+($?47:57)+"px Montserrat",y.letterSpacing=$?"-1.35px":"-1.65px";const nt=y.measureText(N),U=V+nt.actualBoundingBoxLeft;y.fillText(N,U,K),y.font="550 19px Montserrat",y.letterSpacing="-.35px",y.fillStyle="#e3e9e6";const P=12+y.measureText(w).actualBoundingBoxLeft;y.fillText(w,U+nt.actualBoundingBoxRight+P,K),y.restore()}function kt(y,$){const w=s.en?$?"Paid":"Receive":$?"已支付":"预计收到";O(y,w,27,173,16,400,"#bdc5c1");const N=27+y.measureText(w).width+13;O(y,$?"0.50 ETH":"1,600.00 USDC",N,174,16,560,"#eef1ef",-.14)}function bt(y){const $=document.createElement("canvas");$.width=h*3,$.height=p*3;const w=$.getContext("2d");if(w.scale(3,3),w.fillStyle=et(w,0,0,280,200,["#282c2a","#1d201f","#111312"]),w.fillRect(0,0,h,p),yt(w,y),y?pt(w):(J(w),O(w,"ETH / USDC",112,45,17,590,"#f6f8f7",-.15)),St(w,y),kt(w,y),!y)B(w,25,211,h-50,50,25,et(w,25,211,310,261,["#fff","#eeefec","#e3e7e5"]),"#ffffffa0"),O(w,s.en?"Confirm swap":"确认兑换",h/2,237,17.6,600,"#141616",.3,"center");else{q(w,[[27,202],[h-27,202]],"#ffffff24",1);let N=27,V=1;for(w.fillStyle="#dde3e0";N<176;){const K=1+V*587%13%4;w.fillRect(N,230,K,26),N+=K+(V*57%7>2?2:3),V++}O(w,"TX  0762",h-27,244,15,505,"#cbd2ce",.66,"right")}return $}let Dt,xt;function zt(){Dt=bt(!1),xt=bt(!0),S()}const L=[];let _=318;const vt=()=>(_=Math.imul(_,1664525)+1013904223>>>0,_/4294967296);for(let y=0;y<95;y++)for(let $=0;$<137;$++){const w=($+.5)*3.04,N=(y+.5)*3.04,V=vt(),K=vt();L.push({x:w,y:N,grain:V,tint:K,edge:0})}const Rt=["#edf2ed","#f4e9ce","#ecf0eb","#bce0d8","#ffffff","#90b8b5","#d5dfdd"];let Et=0,E=0,Z=0,dt=0,at=0,it=null,rt=0,ft=0,Lt=0,Bt=0,lt=0,ct=0,ht=207,Mt=240,Jt=0;function Vt(y,$){ht=x(y,18,h-18),Mt=x($,20,p-15),Jt=Math.hypot(Math.max(h-ht,ht),Math.max(p-Mt,Mt));for(const w of L){const N=w.x-ht,V=w.y-Mt,K=Math.hypot(N,V);w.edge=K+8*Math.sin(w.x*.045+w.y*.021)+3*Math.cos(w.x*.068-w.y*.057)+(w.grain-.5)*6}}function Gt(y,$){const w=-100+(Jt+200)*$,N=Math.max(0,w-95),V=w+87;if(y.drawImage(Dt,0,0,h,p),w<=-74)return;y.save(),y.beginPath(),y.arc(ht,Mt,Math.max(V,0),0,A*2),y.clip();const K=y.createRadialGradient(ht,Mt,N,ht,Mt,V);if(K.addColorStop(0,"#101512"),K.addColorStop(.18,"#101412f4"),K.addColorStop(.57,"#151d19fa"),K.addColorStop(1,"#18201d00"),y.fillStyle=K,y.fillRect(0,0,h,p),y.restore(),w>63){y.save(),y.beginPath(),y.arc(ht,Mt,w-63,0,A*2),y.clip(),y.drawImage(xt,0,0,h,p);const U=y.createRadialGradient(ht,Mt,Math.max(0,w-97),ht,Mt,w-62);U.addColorStop(0,"#10151200"),U.addColorStop(1,"#101512"),y.fillStyle=U,y.fillRect(0,0,h,p),y.restore()}y.save();const nt=y.createRadialGradient(ht,Mt,Math.max(0,w-69),ht,Mt,w+75);nt.addColorStop(0,"#bad7cf00"),nt.addColorStop(.35,"#b5e1d52b"),nt.addColorStop(.54,"#fffbda55"),nt.addColorStop(.7,"#ebf4ff29"),nt.addColorStop(1,"#bad7cf00"),y.fillStyle=nt,y.globalAlpha=d((w+74)/70),y.fillRect(0,0,h,p);for(const U of L){const P=U.edge-w;if(Math.abs(P)>95)continue;const Q=1-Math.abs(P)/95,W=x(Q*1.53-.125+Math.sin(P*.17+U.x*.014)*.12);if(W<.01)continue;const wt=W*(.6+U.grain*2.32);y.globalAlpha=x(W*(.52+U.grain*.93));const At=Math.floor(U.tint*7+Math.sin(P*.052)*1.4);y.fillStyle=Rt[(At+7)%7],y.fillRect(U.x-wt/2,U.y-wt/2,wt,wt)}y.restore()}function Zt(){const y=Et===E&&!(it!=null&&it.moved)?Et?"success":"idle":E?"processing":"returning";l.dataset.state!==y&&(l.dataset.state=y,c.setAttribute("aria-pressed",String(y==="success")),c.setAttribute("aria-label",s.en?y==="idle"?"Simulate swapping 0.50 ETH for 1,600 USDC":y==="success"?"Swap complete. Press to go back":"Press to reverse":y==="idle"?"点按模拟兑换 0.50 ETH 为 1,600 USDC":y==="success"?"模拟兑换成功，点按返回":"再点可反向切换"))}function qt(y,$=performance.now()){Z=Et,E=y,dt=$,at=(y?1590:1310)*Math.abs(y-Et),Zt(),S()}function Ot(y){Et===E&&Vt(y?y.x-z:207,y?y.y-j:239),qt(E?0:1)}function st(y,$,w){if(!Dt)return!1;if(rt){const U=y-rt;!ft&&U>130&&(ft=1,Ot()),ft===1&&U>3120&&(ft=2,Ot()),U>4630&&(rt=0)}if(at&&!(it!=null&&it.moved)){const U=v.matches?1:x((y-dt)/at);Et=b(Z,E,U),U===1&&(Et=E,at=0)}Zt();const N=v.matches?1:1-Math.exp(-$*14);Lt+=N*(lt-Lt),Bt+=N*(ct-Bt),u.translate(320,j+p/2),u.transform(1,.014*Lt,-.019*Bt,1,0,0);const V=1+Math.sin(Et*A)*.027-(it&&!it.moved?.012:0);u.scale(V,V),u.translate(-h/2,-p/2),u.save(),u.shadowColor="#000a",u.shadowBlur=19*w,u.shadowOffsetY=w*12,B(u,0,0,h,p,k,"#111312"),u.restore(),u.save(),u.beginPath(),u.roundRect(0,0,h,p,k),u.clip(),Et===0||Et===1?u.drawImage(Et?xt:Dt,0,0,h,p):Gt(u,.24*Et+.76*d(Et));const K=210+Lt*192,nt=et(u,K-240,100,K+160,224,["#fff0","#fff0","#ebfefa0b","#fff0","#fff0"]);return u.fillStyle=nt,u.fillRect(0,0,h,p),u.restore(),B(u,.5,.5,h-1,p-1,k,null,et(u,0,0,h,p,["#ffffff43","#ffffff13","#ffffff30","#ffffff19"])),!!rt||!!at||Math.abs(Lt-lt)+Math.abs(Bt-ct)>.002}l.stopDemo=()=>{rt=ft=0},l.rewind=()=>{const y=it==null?void 0:it.id;it=null,y!=null&&c.hasPointerCapture(y)&&c.releasePointerCapture(y),rt=ft=at=Et=E=lt=ct=Lt=Bt=0,Zt(),S()},l.demo=()=>{l.rewind(),rt=performance.now(),S()},c.onpointerdown=y=>{if(!y.isPrimary||y.button||it)return;l.stopDemo(),it={...m(y),id:y.pointerId,moved:!1,base:Et,dir:E?-1:1},c.setPointerCapture(y.pointerId),S()},c.onpointermove=y=>{const $=m(y);if(v.matches||(lt=x(($.x-320)/205,-1,1),ct=x(($.y-165)/145,-1,1),S()),!it||it.id!==y.pointerId)return;const w=$.x-it.x;!it.moved&&Math.abs(w)<7||(it.moved||(Et===E&&Vt(it.x-z,it.y-j),it.moved=!0,it.base=Et,at=0),Et=x(it.base+it.dir*Math.abs(w)/230),S())};function mt(y,$){if(!it||it.id!==y.pointerId)return;const w=it;it=null,c.hasPointerCapture(w.id)&&c.releasePointerCapture(w.id),y.pointerType!=="mouse"&&(lt=ct=0),w.moved?qt($?E:Et>.5?1:0):$||Ot(w),S()}c.onpointerup=y=>mt(y,!1),c.onpointercancel=c.onlostpointercapture=y=>mt(y,!0),c.onpointerleave=()=>{lt=ct=0,S()},c.onclick=y=>{!y.detail&&!it&&(l.stopDemo(),Ot())},c.onkeydown=y=>{(y.key==="Enter"||y.key===" ")&&(y.preventDefault(),y.repeat||(l.stopDemo(),Ot())),y.key==="Escape"&&(l.stopDemo(),Et?qt(0):l.rewind())},s.translate=()=>{zt(),delete l.dataset.state,Zt()},Vt(ht,Mt),zt(),Zt(),g(st)}const Rp=[["chart",Bm,"粒子 K 线","Particle chart"],["album",jm,"照片备份","Photo backup"],["coupon",Dm,"星尘优惠券","Stardust coupon"],["trade",Lm,"交易回执","Swap receipt"]];function Hm(s,c){const u=s.getContext("2d"),l=c%2*160,m=Math.floor(c/2)*90;return(g,v)=>{const S=Math.min(g.width,640*v),x=Math.min(g.height,330*v),d=Math.min(154/S,84/x);u.fillStyle="#1c1e1e",u.fillRect(l,m,160,90),u.drawImage(g,(g.width-S)/2,(g.height-x)/2,S,x,l+80-S*d/2,m+45-x*d/2,S*d,x*d),s.hasAttribute("data-painted")||s.setAttribute("data-painted","")}}function Rm({en:s,thumb:c,active:u,deferred:l}){const m=T.useRef(null),g=T.useRef([]),v=T.useRef(s);return T.useLayoutEffect(()=>{if(v.current=s,u)for(const S of g.current)S.translate(s)},[s,u]),T.useEffect(()=>()=>{g.current.forEach(S=>S.dispose()),g.current=[]},[]),T.useEffect(()=>{if(l||!u||g.current.length)return;const S=m.current,x=[...S.querySelectorAll(".study-mount")];let d=!1;const h=new IntersectionObserver(([p])=>{p.isIntersecting&&(h.disconnect(),Tm().then(z=>{d||(S.style.setProperty("--grain",Cm()),g.current=x.map((j,k)=>zm(j,Rp[k][1],z,v.current,Hm(c.current,k))))}))},{rootMargin:"900px 0px"});return h.observe(S),()=>{d=!0,h.disconnect()}},[l,u]),H.jsx("div",{ref:m,className:"study-grid",role:"group",inert:!u,"aria-label":s?"Motion studies, simulated data":"动态作品，模拟数据","data-live":u,children:Rp.map(([S,,x,d])=>H.jsx("div",{className:"study-board",role:"group","aria-label":s?d:x,children:H.jsx("div",{id:S,className:"study-mount"})},S))})}const Nm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Mo=Ue.some(s=>s==null?void 0:s.src.startsWith("clip:")),Ei=Ue.findIndex(s=>(s==null?void 0:s.id)==="nova-review"),Np=(s,c,u)=>Math.max(c,Math.min(s,u));function qm({en:s,reels:c}){var Bt;const u=T.useRef(),l=T.useRef(),m=T.useRef(0),g=T.useRef(),v=T.useRef(0),[S,x]=T.useState(0),[d,h]=T.useState(null),[p,z]=T.useState(!1),[j,k]=T.useState(Nm),[A,b]=T.useState(!1),M=d??S,[B,q]=T.useState([]),[O,et]=T.useState(0),[F]=T.useState(()=>["","#top","#work","#study"].includes(location.hash)),J=F&&!Mo&&!j&&!((Bt=navigator.connection)!=null&&Bt.saveData),[pt,yt]=T.useState(!1),[St,kt]=T.useState(!1),bt=!Mo&&!c[Ei]&&!St,[Dt,xt]=T.useState(0),zt=T.useRef(null),[L,_]=T.useState(()=>!Mo&&Ue.some((lt,ct)=>(lt==null?void 0:lt.id)&&!c[ct]&&location.hash==="#"+lt.id));T.useEffect(()=>{if(!L)return;const lt=setTimeout(()=>_(!1),2e3);return()=>clearTimeout(lt)},[L]);const vt=T.useRef(new Map),Rt=T.useRef(0),Et=lt=>{var ct;return((ct=Ue[lt])==null?void 0:ct.id)&&!c[lt]};function E(lt){return lt===0?s?"Interactive studies":"四格动效":Et(lt)?s?Ue[lt].en:Ue[lt].zh:s?"Video "+lt:"视频 "+lt}T.useEffect(()=>{function lt(){function ht(Mt){return vt.current.has(Mt)||vt.current.set(Mt,ko(Mt)),vt.current.get(Mt)}q(Ue.map((Mt,Jt)=>{if(!(Mt!=null&&Mt.id)||c[Jt])return null;const Vt=ht(Mt.src);return{zh:Vt,en:Mt.srcEn?ht(Mt.srcEn):Vt}}))}if(J){const ht=requestAnimationFrame(lt);return()=>cancelAnimationFrame(ht)}const ct=new IntersectionObserver(([ht])=>{ht.isIntersecting&&(ct.disconnect(),lt())},{rootMargin:"300px 0px"});return ct.observe(u.current),()=>ct.disconnect()},[c,J]);const Z=B.length&&!L&&(!J||pt||p);function dt(lt){return Mo||c[lt]||p&&M===lt||J&&Ue[lt].id&&(lt===Ei||pt||p)?"auto":p&&lt===O?"metadata":"none"}T.useEffect(()=>()=>{for(const lt of vt.current.values())lt!=null&&lt.startsWith("blob:")&&URL.revokeObjectURL(lt);vt.current.clear()},[]);function at(){clearTimeout(m.current),m.current=0}function it(){at(),h(null)}T.useLayoutEffect(()=>{const lt=u.current,ct=l.current,ht=matchMedia("(prefers-reduced-motion:reduce)"),Mt=ct.querySelector(".study-grid"),Jt=ct.querySelector(".screen"),Vt=document.getElementById("work");let Gt=0,Zt=!1;const qt=()=>z(Zt&&!document.hidden),Ot=()=>{k(ht.matches),b(!1)},st=new IntersectionObserver(([w])=>{Zt=w.isIntersecting&&w.intersectionRatio>.02,qt()},{threshold:[0,.025,.1]});st.observe(ct);function mt(){Gt=0;const w=lt.getBoundingClientRect(),N=ct.offsetHeight;if(!N||!w.height)return;Vt.getBoundingClientRect().top<=innerHeight*.5&&yt(!0);const V=Math.max(0,Mt.offsetHeight-Jt.clientHeight);V!==v.current&&(v.current=V,lt.style.setProperty("--extra",V+"px")),Mt.style.setProperty("--pan",-Np(-w.top,0,V)+"px");const K=Np((-w.top-V)/N,0,Ue.length-1),nt=Math.round(K);x(nt),et(K>nt+.18?nt+1:K<nt-.18?nt-1:0)}function y(){it(),Gt||(Gt=requestAnimationFrame(mt))}const $=new ResizeObserver(y);return $.observe(Mt),$.observe(Jt),mt(),window.addEventListener("scroll",y,{passive:!0}),window.addEventListener("resize",y),document.addEventListener("visibilitychange",qt),ht.addEventListener("change",Ot),()=>{$.disconnect(),st.disconnect(),cancelAnimationFrame(Gt),at(),window.removeEventListener("scroll",y),window.removeEventListener("resize",y),document.removeEventListener("visibilitychange",qt),ht.removeEventListener("change",Ot)}},[]),T.useEffect(()=>{const lt=l.current,ct=lt.querySelectorAll(".chapters video"),ht=lt.querySelectorAll(".screen > .film-frame");function Mt(Vt,Gt){var Zt;if(!Gt){Vt.pause();return}Vt.muted=!0,Vt.paused&&((Zt=Vt.play())==null||Zt.catch(()=>{}))}let Jt;return ct.forEach((Vt,Gt)=>{(Gt+1!==M||!Et(Gt+1))&&Mt(Vt,p&&!j&&!L)}),ht.forEach((Vt,Gt)=>{const Zt=Gt+1,qt=Vt.querySelector("video");if(!qt)return;const Ot=p&&Zt===M&&(!j||A);if(Et(Zt)){let st=function(V){if((V==null?void 0:V.type)==="waiting"||qt.readyState<3||qt.seeking||mt.readyState<1){mt.pause();return}Math.abs(mt.currentTime-qt.currentTime)>.12&&(mt.currentTime=qt.currentTime),Mt(mt,Ot&&!qt.paused)};if(Zt!==M){qt.pause();return}Rt.current!==Zt&&qt.currentTime&&(qt.currentTime=0);const mt=ct[Gt],y=["playing","pause","waiting","seeking","seeked","timeupdate","canplay"];for(const V of y)qt.addEventListener(V,st);mt.addEventListener("loadedmetadata",st);const $=Ot&&B[Zt]&&!Mo,w=$&&wm(qt,Ue[Zt]),N=$&&Am(qt,Ue[Zt]);$||Mt(qt,Ot&&!!B[Zt]),Jt=()=>{w&&w(),N&&N();for(const V of y)qt.removeEventListener(V,st);mt.removeEventListener("loadedmetadata",st)},st();return}Ot&&qt.paused&&qt.readyState>0&&ct[Gt].readyState>1&&Math.abs(qt.currentTime-ct[Gt].currentTime)>.18&&(qt.currentTime=ct[Gt].currentTime),Mt(qt,Ot)}),Rt.current=M,Jt},[p,M,c,j,A,B,s,L,bt]);function rt(lt,ct){lt.pointerType!=="mouse"||lt.buttons||j||m.current||d===ct||(m.current=setTimeout(()=>{m.current=0,h(ct)},125))}function ft(lt){var Jt;it(),b(!0),x(lt);const ct=u.current.getBoundingClientRect(),ht=lt?v.current+lt*l.current.offsetHeight:0;if(window.scrollTo({top:scrollY+ct.top+ht,behavior:"instant"}),lt===0)return;if(bt&&lt===Ei){xt(Vt=>Vt+1);return}const Mt=l.current.querySelectorAll(".screen > .film-frame")[lt-1].querySelector("video");Et(lt)&&(Mt.currentTime=0),Mt.muted=!0,(Jt=Mt.play())==null||Jt.catch(()=>{})}function Lt(lt,ct){const ht=Ue.length,Mt={ArrowLeft:(ct+ht-1)%ht,ArrowRight:(ct+1)%ht,Home:0,End:ht-1}[lt.key];Mt!=null&&(lt.preventDefault(),ft(Mt),lt.currentTarget.parentElement.children[Mt].focus({preventScroll:!0}))}return H.jsxs("section",{ref:u,id:"study",className:"study","aria-label":s?"Motion work":"动态作品",style:{"--film-count":Ue.length},children:[Ue.map((lt,ct)=>Et(ct)&&H.jsx("span",{className:"study-anchor",id:lt.id,style:{"--chapter-top":ct*100+"svh"},"aria-hidden":"true"},lt.id)),H.jsxs("div",{ref:l,className:"room wrap",children:[H.jsx("div",{className:"chapters",role:"group","aria-label":s?"Select motion work":"切换动态作品",onPointerLeave:it,style:{"--current":M},children:Ue.map((lt,ct)=>H.jsx("button",{type:"button","aria-label":E(ct),"aria-pressed":ct===M,"aria-controls":"study-view",onPointerMove:ht=>rt(ht,ct),onPointerLeave:at,onPointerCancel:it,onKeyDown:ht=>Lt(ht,ct),onClick:()=>ft(ct),children:ct===0?H.jsx("canvas",{className:"film-frame grid-preview",ref:g,width:"320",height:"180","aria-hidden":"true",style:{backgroundImage:"url("+(s?Jh:Kh)+")",backgroundSize:"cover"}}):H.jsx(Xl,{small:!0,videoRef:ct===Ei?zt:void 0,className:Et(ct)?"original":"",muted:!0,playsInline:!0,loop:!0,disablePictureInPicture:!0,preload:Z||J&&ct===Ei?"auto":"none","aria-hidden":"true",localized:!!lt.srcEn&&!c[ct],src:ym(c[ct],ct,s)})},ct))}),H.jsxs("div",{className:"screen",id:"study-view","data-peek":d===0&&S!==0||void 0,children:[H.jsx(Rm,{en:s,thumb:g,active:M===0,deferred:L}),Ue.map((lt,ct)=>{var ht,Mt;return lt?bt&&ct===Ei?H.jsx(Qh,{selected:M===ct,playing:p&&M===ct&&(!j||A),en:s,replay:Dt,label:E(ct),thumb:zt,onReady:()=>_(!1),onError:()=>kt(!0)},ct):H.jsx(Xl,{muted:!0,playsInline:!0,loop:!0,disablePictureInPicture:!0,nativePlayback:!!Et(ct),className:c[ct]||lt.id?"original":"placeholder","data-live":M===ct,localized:!!lt.srcEn&&!c[ct],onLoadedData:L?()=>_(!1):void 0,preload:dt(ct),src:((ht=c[ct])==null?void 0:ht.src)||(lt.id?(Mt=B[ct])==null?void 0:Mt[s?"en":"zh"]:lt.src),"aria-hidden":M!==ct,"aria-label":E(ct)},ct):null})]})]})]})}const Om="modulepreload",Zm=function(s){return"/mimo_portfolio/"+s},qp={},Vm=function(c,u,l){let m=Promise.resolve();if(u&&u.length>0){let v=function(d){return Promise.all(d.map(h=>Promise.resolve(h).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const S=document.querySelector("meta[property=csp-nonce]"),x=(S==null?void 0:S.nonce)||(S==null?void 0:S.getAttribute("nonce"));m=v(u.map(d=>{if(d=Zm(d),d in qp)return;qp[d]=!0;const h=d.endsWith(".css"),p=h?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${p}`))return;const z=document.createElement("link");if(z.rel=h?"stylesheet":Om,h||(z.as="script"),z.crossOrigin="",z.href=d,x&&z.setAttribute("nonce",x),document.head.appendChild(z),h)return new Promise((j,k)=>{z.addEventListener("load",j),z.addEventListener("error",()=>k(new Error(`Unable to preload CSS for ${d}`)))})}))}function g(v){const S=new Event("vite:preloadError",{cancelable:!0});if(S.payload=v,window.dispatchEvent(S),!S.defaultPrevented)throw v}return m.then(v=>{for(const S of v||[])S.status==="rejected"&&g(S.reason);return c().catch(g)})};let Zl,vc;function $p(){return Zl||(Zl=Vm(()=>import("./ProjectBody-DpfPYnOB.js"),__vite__mapDeps([0,1])).then(s=>{vc=s.default}).catch(s=>{throw Zl=null,s})),Zl}(!location.hash||location.hash==="#work"||location.hash==="#top")&&requestAnimationFrame(()=>requestAnimationFrame(()=>{var s;(s=navigator.connection)!=null&&s.saveData||$p().catch(()=>{})}));function Ym(s){const[c,u]=T.useState(!!vc),[l,m]=T.useState(!1);return T.useEffect(()=>{if(c||l)return;let g=!0;return $p().then(()=>{g&&u(!0)},()=>{g&&m(!0)}),()=>{g=!1}},[c,l]),T.useLayoutEffect(()=>{var g;c&&document.activeElement===document.body&&((g=document.querySelector(".project h1"))==null||g.focus({preventScroll:!0}))},[c]),c?H.jsx(vc,{...s}):H.jsx("div",{"aria-busy":!l,style:{minHeight:"60svh"},children:l&&H.jsx("button",{type:"button",onClick:()=>location.reload(),children:s.en?"Reload":"重新加载"})})}const Fm=new URLSearchParams(location.search),Yl={b:"b",c:"c"}[Fm.get("layout")||document.documentElement.dataset.layout]||"a",kc=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Un=s=>Math.max(0,Math.min(1,s)),Za=Object.keys(Re).map(om),Sn=Yl==="a";function Gm({film:s}){return H.jsx("span",{className:"work-cover "+s.id+"-spine",style:{"--spine":'url("'+s.spine+'")'},children:H.jsx("span",{children:s.name})})}function Xm({en:s,busy:c,onEnter:u,initialPanel:l=0,project:m=-1}){const[g,v]=T.useState(Sn?-1:l),S=A=>{clearTimeout(p.current),p.current=0,v(A)},x=T.useRef(),d=T.useRef(),h=T.useRef(0),p=T.useRef(0),z=T.useRef(-1);T.useEffect(()=>()=>clearTimeout(p.current),[]),T.useLayoutEffect(()=>{Sn&&m>=0&&S(-1)},[m]),T.useLayoutEffect(()=>{if(Yl!=="c")return;const A=()=>{h.current=0;const M=x.current.getBoundingClientRect(),B=d.current.offsetHeight,q=M.height-B;if(q<1||c.current||M.top>0||M.bottom<B-1)return;const O=Math.min(Za.length-1,Math.floor(Za.length*Un(-M.top/q)));z.current!==O&&(v(O),z.current=O)},b=()=>{h.current||(h.current=requestAnimationFrame(A))};return window.addEventListener("scroll",b,{passive:!0}),window.addEventListener("resize",b),()=>{window.removeEventListener("resize",b),window.removeEventListener("scroll",b),cancelAnimationFrame(h.current)}},[]);const j=(A,b)=>{if(!(b.pointerType!=="mouse"||c.current||en||m>=0)){if(!Sn&&!kc()){const M=b.currentTarget,B=M.getBoundingClientRect();M.style.setProperty("--aim-x",Un((b.clientX-B.left)/B.width)*56+22+"%"),M.style.setProperty("--aim-y",Un((b.clientY-B.top)/B.height)*46+27+"%")}A!==g&&!p.current&&(p.current=setTimeout(()=>{p.current=0,!c.current&&!en&&v(A)},58))}},k=A=>{clearTimeout(p.current),p.current=0,Sn&&A.pointerType==="mouse"&&v(-1),A.currentTarget.style.removeProperty("--aim-x"),A.currentTarget.style.removeProperty("--aim-y")};return H.jsx("section",{id:"work",ref:x,className:"wrap selections layout-"+Yl,"aria-label":s?"Selected work":"作品",children:H.jsx("div",{ref:d,className:"plates",children:Za.map((A,b)=>{var M;return H.jsxs("button",{className:"panel",type:"button","aria-pressed":g===b,"aria-label":(s?"Work ":"作品 ")+"0"+(b+1)+(Re[b]?" "+Re[b].name:""),style:{"--texture":!Sn||g===b||m===b?A:void 0,"--n":b},onPointerMove:B=>j(b,B),onPointerLeave:k,onFocus:B=>{B.target.matches(":focus-visible")&&!B.target.hasAttribute("data-restoring")&&S(b)},onBlur:()=>{Sn&&g===b&&S(-1)},onClick:B=>{Sn||S(b),c.current||u(b,B.currentTarget)},children:[H.jsxs("span",{className:"surface","data-film-slot":(M=Re[b])==null?void 0:M.id,"aria-hidden":"true",children:[Sn&&H.jsx(Gm,{film:Re[b]}),H.jsx(cm,{project:m,index:b,preview:!Sn||m<0&&g===b})]}),Yl!=="a"&&H.jsxs("span",{className:"identifier",children:[H.jsx("span",{className:"folio-digit",children:"0"+(b+1)}),H.jsx("span",{className:"anon","aria-hidden":"true",children:"——"})]})]},b)})})})}const Fl=s=>String(s+1).padStart(2,"0");function Op({index:s,forward:c,en:u,onChoose:l}){var S;const m=(s+(c?1:Za.length-1))%Za.length,g=c?"下一个项目":"上一个项目",v=c?"Next project":"Previous project";return H.jsxs("button",{type:"button",className:"neighbour "+(c?"following":"preceding"),onClick:x=>l(m,x.currentTarget.querySelector(".mini-cover")),"aria-label":(u?v:g)+" "+Fl(m)+(Re[m]?" "+Re[m].name:""),children:[H.jsx("span",{className:"mini-cover","aria-hidden":"true",children:H.jsx("span",{className:"mini-art","data-film-art":(S=Re[m])==null?void 0:S.id,style:{backgroundImage:Za[m]}})}),H.jsxs("span",{className:"next-info",children:[H.jsx(Oa,{en:u,zh:g,english:v}),H.jsx("span",{className:"project-by-name",children:Re[m].name})]})]})}function Qm({index:s,en:c,onExit:u,onChoose:l}){var m,g;return H.jsxs("main",{className:"project wrap case-"+Fl(s),"data-project":Fl(s),style:{"--art":Za[s]},"aria-label":(c?"Project ":"项目 ")+Fl(s)+(Re[s]?" "+Re[s].name:""),children:[H.jsx("div",{className:"case-cover","data-film-slot":(m=Re[s])==null?void 0:m.id,children:((g=Re[s])==null?void 0:g.sound)&&H.jsx(um,{en:c})}),H.jsx(Ym,{index:s,en:c,children:H.jsxs("div",{className:"case-nav",role:"navigation","aria-label":c?"Projects":"项目切换",children:[H.jsx(Op,{index:s,forward:!1,en:c,onChoose:l}),H.jsx("button",{className:"return-work",type:"button",onClick:u,children:H.jsx(Oa,{en:c,zh:"返回作品",english:"Back to work"})}),H.jsx(Op,{index:s,forward:!0,en:c,onChoose:l})]})})]})}const Jn=s=>document.querySelector(s);let en=null;function _p(s){if(!s)return null;const c=s.getBoundingClientRect();if(!c.width||!c.height)return null;const u=s.matches(".surface"),l=s.querySelector(".mini-art"),m=(l||s).matches("[data-film-art],[data-film-slot]")?16/9:1200/1e3,g=l==null?void 0:l.getBoundingClientRect(),v=getComputedStyle(l||s,u?"::before":null);if(v.backgroundImage==="none")return null;const S=u&&v.transform!=="none"?new DOMMatrixReadOnly(v.transform).a:1,x=(g==null?void 0:g.width)??(u?parseFloat(v.width):c.width)*S,d=(g==null?void 0:g.height)??(u?parseFloat(v.height):c.height)*S,h=v.backgroundSize==="cover"?Math.max(x,d*m):x*parseFloat(v.backgroundSize)/100,p=h/m;return{matte:u&&s.dataset.filmSlot==="rena",rect:c,width:h,height:p,artRatio:m,texture:v.backgroundImage,alpha:Number(v.opacity),revealX:l?Math.max(0,x-c.width):0,revealY:l?Math.max(0,d-c.height):0,x:c.x+(c.width-x)/2+(x-h)*parseFloat(v.backgroundPositionX)/100,y:c.y+(c.height-d)/2+(d-p)*parseFloat(v.backgroundPositionY)/100}}function Eo(s){const c=s.getBoundingClientRect();return Math.max(0,Math.min(c.bottom,innerHeight)-Math.max(c.top,Jn(".mast").offsetHeight))*c.width}function Km(){return[Jn(".case-cover"),Jn(".case-crop")].filter(Boolean).sort((c,u)=>Eo(u)-Eo(c))[0]}function Na(s,c){const u=document.createElement("div");return u.className=s,c==null||c.appendChild(u),u}function Jm(){return Array.from(document.querySelectorAll("#work .panel"),s=>{const c=getComputedStyle(s.querySelector(".surface"),"::before");return[getComputedStyle(s).flexGrow,c.transform,c.backgroundPositionX,c.backgroundPositionY]})}function Im(s,c){const u=s.querySelectorAll(".panel");!c||u.length!==c.length||(s.classList.add("pinned"),u.forEach((l,m)=>{const[g,v,S,x]=c[m];l.style.setProperty("--pin-grow",g),l.style.setProperty("--pin-zoom",v),l.style.setProperty("--pin-x",S),l.style.setProperty("--pin-y",x)}))}function Wm(s,c,u){const l=s.rect,m=c.rect,g=u?Math.max(0,Math.min(l.left-u.left,l.left-s.x)*.83):0,v=u?Math.max(0,Math.min(u.right-l.right,s.x+s.width-l.right)*.83):0;function S(x){const d=p=>l[p]+(m[p]-l[p])*x,h=(1-x)*(1-Math.pow(1-Math.min(1,x*2),2));return new DOMRect(d("x")-g*h,d("y"),d("width")+(g+v)*h,d("height"))}return S}function Pm(s){return 1-(1-s)**3*(1+s)*(1+2*s)}const hn=s=>{const c=Un(s);return c*c*(3-2*c)};function $m(s,c){const{artRatio:u}=c,l=s.rect,m=c.rect,g=l.left+l.width/2>m.left+m.width/2,v=g?"right":"left",S=Un((m.height*u-s.width)/Math.max(1,c.width-s.width));return(x,d)=>{const h=1-(1-d)**8,p=s.revealX*h,z=x*(.24+.76*x*(2-x)),j=Un(x/.6),k=1-(1-z)*(1-j)**2*(1+1.67*j),A=l.width+(m.width-l.width)*z+p*(1-z),b=l.height+(m.height-l.height)*k+s.revealY*h*(1-k),M=l.bottom+(m.bottom-l.bottom)*k,B=l[v]+(m[v]-l[v])*z,q=new DOMRect(g?B-A:B,M-b,A,b),O=z+S*(k-z),et=Math.max(A,b*u,s.width+(c.width-s.width)*O);return{rect:q,sweep:z,rise:k,right:g,size:et,inset:p}}}function _m(s,c,u){const l=s.querySelector(".case-plates,.cw-ticket");if(!l)return()=>0;const m=l.getBoundingClientRect(),g=Array.from(l.children,k=>({el:k,r:k.getBoundingClientRect()})).sort((k,A)=>k.r.left-A.r.left),v=g.length===2&&Math.abs(g[0].r.top-g[1].r.top)<1,S=v?g:[{el:l,r:m}],x=v?g[1].r.left-g[0].r.right:0,d=x||Math.min(12,u.width*.024),h=Math.max(0,u.height/m.height-1),p=v?c.left+c.width/2>u.left+u.width/2?g[1]:g[0]:null,z=p==null?void 0:p.el,j=p?p.r.width/(m.width-x):0;for(const{el:k}of S)k.style.willChange="transform,clip-path,opacity";return(k,A)=>{const{rect:b,right:M}=A,B=hn((k-.04)/.51),q=c.top-m.bottom-d,O=(c.top-b.top+(u.bottom-m.bottom)*B)/Math.max(1,q),et=Math.max(1-(1-Un(k/.145))**2,hn(O)),F=Math.max(0,u.width-b.width+c.width*(1-et)),J=F-Math.min(d*et,F*.13),pt=Un((J/u.width-.08)/.92),yt=j*pt*(2-pt),St=Math.min(x,J*yt*.32),kt=(J-St)*yt,bt=m.top+(u.top-m.top)*B,Dt=m.height+(u.height-m.height)*B,xt=1+h*B,zt=Math.max(0,(m.height-Dt/xt)*.5);let L=M?u.left:u.right-J;for(const{el:_,r:vt}of S){const Rt=_===z?kt:J-St-kt,Et=L+Rt*.5-vt.left-vt.width*.5,E=bt+Dt*.5-vt.top-vt.height*.5,Z=Math.max(0,(vt.width-Rt/xt)*.5);_.style.opacity=String(hn((Rt/d-.28)/(_===z?1.75:2.7))),_.style.transform="translate3d("+Et+"px,"+E+"px,0) scale("+xt+")",_.style.clipPath="inset("+zt+"px "+Z+"px)",L+=Rt+St}return bt-m.top}}function t2(s,c,u,l,m,g,v){const S=c.querySelector(".folio-code");if(!S||!u.classList.contains("folio-code"))return u.classList.contains("folio-code")&&g(u,[{opacity:0},{opacity:1}],{...v,delay:v.duration*.58,duration:v.duration*.4}),()=>{};const x=S.querySelector("span").getBoundingClientRect(),d=u.getBoundingClientRect(),h=x.height/d.height,p=Na("case-intro turn-folio",s),z=u.cloneNode(!0);z.removeAttribute("tabindex"),p.append(z),S.style.opacity="0",g(u,[{opacity:0},{opacity:0}],v);const j=x.left,k=x.top+x.height*.5-l.bottom,A=d.top+d.height*.5-m.bottom,b=z.querySelector("i"),M=b.getBoundingClientRect().height,B=Math.min(A,x.height*.5+Math.max(6,m.width*.008));return(q,{rect:O,sweep:et,rise:F,right:J,inset:pt})=>{const yt=h+(1-h)*et,St=hn((q-.1)/.49),kt=j-l.left+(J?0:pt),bt=O.left+kt*(1-et)*(1-St)+(d.left-m.left)*et,Dt=1-(1-Un(q/.125))**2,xt=O.bottom+(k+(B-k)*Dt)*(1-F)+A*F,zt=1-.68*et*(1-et);b.style.transform="scale("+zt+","+Math.max(1,1/(M*yt))+")",p.style.transform="translate3d("+bt+"px,"+(xt-d.height*.5)+"px,0) scale("+yt+")"}}function e2(s,c,u,l,m,g,v){const S=c.firstChild,x=S.querySelector(".case-nav"),d=u.left+u.width/2>l.left+l.width/2,h=x.querySelector(d?".following":".preceding"),p=h.querySelector(".turn"),z=S.querySelectorAll(".case-cover,.case-intro,.oa-story > .oa-page:not(.oa-system),.cw-story > section,.bc-story > section,.rl-story > section"),j=S.querySelector(".endcap"),k=_m(S,u,l),A=t2(s,h,m,u,l,g,v),b=Math.max(0,innerHeight-l.bottom);return(M,B)=>{const q=k(M,B),O=hn(M/.19),et=hn(M/.24);for(const F of z)F.style.opacity=String(1-et),F.style.transform="translateY("+(Math.min(0,q)-18*et)+"px)";p.style.opacity=String(1-hn(M/.1)),p.style.transform="translateX("+(d?-1:1)*(B.rect.width-u.width)+"px)",x.style.opacity=String(1-O),x.style.borderColor="color-mix(in srgb,var(--hair) "+100*(1-hn(M/.08))+"%,transparent)",x.style.transform="translateY("+18*O+"px)",j&&(j.style.opacity=String(1-et),j.style.transform="translateY("+24*et+"px)"),c.style.clipPath="inset(0 0 "+b*hn((M-.25)/.29)+"px)",c.style.opacity=String(1-hn((M-.94)/.06)),A(M,B)}}function n2(s,c){const u=s.closest(".plates"),l=u.getBoundingClientRect(),m=getComputedStyle(u).flexDirection==="column",g=[...u.children].filter(h=>!h.contains(s)).map(h=>{const p=h.getBoundingClientRect(),z=p.left<c.left,j=p.left+p.width*.5,k=z?"left":"right";return{el:h,center:j,edge:k,before:p.top<c.top,span:Math.abs(l[k]-c[k])}}),v=Jn("#top"),S=Jn("#study");u.classList.add("arriving");function x(h,p){if(m){const M=h.top-c.top,B=h.bottom-c.bottom;for(const{el:q,before:O}of g)q.style.transform="translateY("+(O?M:B)+"px)";v.style.transform="translateY("+M+"px)",S.style.transform="translateY("+B+"px)";return}const z=h.y+h.height*.5-c.y-c.height*.5,j=Math.max(0,(c.height-h.height)*.5),k=Math.max(1,h.height/c.height);for(const{el:M,center:B,edge:q,span:O}of g){const et=Math.abs(l[q]-h[q]),F=Math.min(1,et/O),J=h[q]+(B-c[q])*F-B;M.style.transform="translate3d("+J+"px,"+z+"px,0) scale("+k+")",M.style.clipPath="inset("+j+"px "+(1-F/k)*50+"%)"}const A=Math.min(0,h.top-c.top),b=Math.max(0,h.bottom-c.bottom);v.style.transform="translateY("+A+"px)",S.style.transform="translateY("+b+"px)",v.style.opacity=S.style.opacity=String(Un((p-.18)/.78))}function d(){u.classList.remove("arriving");for(const{el:h}of g)h.style.removeProperty("transform"),h.style.removeProperty("clip-path");for(const h of[v,S])h.style.removeProperty("transform"),h.style.removeProperty("opacity")}return{draw:x,clear:d}}function t0(s){var u;const c=s.cloneNode(!1);if(s.nodeName==="CANVAS")s.parentElement.dataset.live!=="false"&&(s.hasAttribute("data-painted")||s.closest(".cw-story")&&Eo(s)>0)&&((u=c.getContext("2d"))==null||u.drawImage(s,0,0));else for(const l of s.childNodes)l.nodeName!=="VIDEO"&&c.append(t0(l));return c}function a2(s,c,u){var g;const l=Na("turn-paper"),m=Na("turn-previous",l);for(const v of document.querySelectorAll(s?"#top,#work,#study":".project,#contact")){const S=v.getBoundingClientRect();if(S.bottom<=0||S.top>=innerHeight)continue;const x=v.id==="study"||v.querySelector(".project-film,.cw-story,.bc-story,.rl-story")?t0(v):v.cloneNode(!0);if(x.removeAttribute("id"),x.querySelectorAll("[id]").forEach(d=>d.removeAttribute("id")),Object.assign(x.style,{position:"absolute",left:S.left+"px",top:S.top+"px",margin:"0",width:S.width+"px",height:S.height+"px"}),v.contains(c)){const d=c.matches(".surface")?".surface":c.matches(".mini-cover")?".mini-cover":"."+c.classList[0],h=Array.from(v.querySelectorAll(d)).indexOf(c),p=x.querySelectorAll(d)[h];p.style.visibility="hidden",d===".mini-cover"&&(p.style.width=c.getBoundingClientRect().width+"px")}if(v.id==="work"&&Im(x,u),v.id==="top"){const d=v.querySelector("canvas"),h=x.querySelector("canvas");d!=null&&d.width&&d.height&&((g=h.getContext("2d"))==null||g.drawImage(d,0,0));const p=v.querySelectorAll(".hello span");x.querySelectorAll(".hello span").forEach((z,j)=>{z.style.animation="none",z.style.opacity=getComputedStyle(p[j]).opacity})}m.append(x)}return l}function So(s,c){const u=c==="out",l=en&&(u||s===en.target)?en.current():null;if(en==null||en.finish(),kc()||!Element.prototype.animate||!Sn||document.documentElement.dataset.sweep)return null;const m=u?Km():s,g=l||_p(m);if(!g||!m||!u&&!l&&!Eo(m))return null;if(u&&!l&&!Eo(m)&&Jn(".oa-story,.cw-story,.bc-story")){const j=Jn(".oa-story,.cw-story,.bc-story").getBoundingClientRect(),k=Jn(".mast").offsetHeight,A=new DOMRect(j.left,k,j.width,innerHeight-k),b=Math.max(j.width,A.height*g.artRatio),M=b/g.artRatio;Object.assign(g,{rect:A,width:b,height:M,alpha:0,x:j.left+(j.width-b)/2,y:k+(A.height-M)/2})}const v=c==="in"?Jm():null,S=u&&!l&&m.matches(".case-crop")?m.parentElement.getBoundingClientRect():null,x=a2(c==="in",m,v),d=m.querySelector(".work-cover"),h=d?Number(getComputedStyle(d).opacity):0,p=c==="switch"?m.querySelector(".mini-art"):null,z=!!(S&&m.querySelector(":scope > .oneai-live"));return{mode:c,from:g,background:x,spread:S,miniature:p,liveEnd:z,cover:d,opacity:h}}function Zp(s,c){var Zt,qt,Ot,st;if(!s||!c||kc())return;const{mode:u,from:l,background:m}=s,g=u==="out",v=u==="switch",S=_p(c);if(!S)return;const x=Na("cover-transition");x.inert=!0,x.setAttribute("aria-hidden","true"),x.appendChild(m);const d=Na("turn-aperture",x);(l.matte||S.matte)&&d.classList.add("rena-aperture");const h=s.miniature,p=h&&!h.isConnected?d.appendChild(h):Na("turn-print",d);p.className="turn-print";const z=l.texture!==S.texture,{artRatio:j}=S,k=Math.max(l.width,S.width);Object.assign(p.style,{width:k+"px",height:k/j+"px",backgroundImage:S.texture});const A=z?Na("turn-original",p):null;A&&(A.style.backgroundImage=l.texture);const b=g?c.querySelector(".work-cover"):s.opacity>0?s.cover:null,M=b&&d.appendChild(b.cloneNode(!0)),B=document.documentElement.clientWidth,q=innerHeight,O=v?$m(l,S):null,et=v?null:Wm(l,S,s.spread),F=mt=>"inset("+[mt.top,B-mt.right,q-mt.bottom,mt.left].map(y=>y+"px").join(" ")+")",J=Math.hypot(l.rect.x-S.rect.x,l.rect.y-S.rect.y),pt=Math.max(Math.abs(l.rect.left-S.rect.left),Math.abs(l.rect.right-S.rect.right))/B,yt=Math.abs(l.rect.top-S.rect.top)/q,St=640+Math.min(162,110*Math.hypot(pt,yt))+(s.spread?34:0),bt=(v?1210:g?St:690+Math.min(115,J*.12))*(((Zt=l.reverse)==null?void 0:Zt.time)??1),xt={duration:bt,easing:v?"cubic-bezier(.405,.055,.21,1)":g?"cubic-bezier(.415,.035,.2,1)":"cubic-bezier(.32,.015,.13,1)",fill:"both"},zt=scrollY,L=[];function _(mt,y,$){const w=mt.animate(y,$);return L.push(w),w}const vt=matchMedia("(prefers-reduced-motion:reduce)"),Rt=v?x:d;function Et(){Rt.style.translate="0 "+(zt-scrollY)+"px"}let E,Z,dt=0,at=0;function it(){if((en==null?void 0:en.finish)===it){en=null,window.removeEventListener("resize",it),window.removeEventListener("scroll",Et),vt.removeEventListener("change",it),c.classList.remove("turn-slot"),cancelAnimationFrame(dt),E==null||E.clear(),ft==null||ft(),x.remove();for(const mt of L)mt.cancel()}}const rt=Jn("#portfolio");rt.appendChild(x);const ft=lm(c,p);ft&&(v||s.spread&&(!s.liveEnd||z))&&_(p.querySelector(".project-film"),[{opacity:0},{opacity:1}],{...xt,delay:bt*.17,duration:bt*.62}),c.classList.add("turn-slot");const Lt=c.closest(".project"),Bt=v?e2(x,m,l.rect,S.rect,Lt.querySelector("h1"),_,xt):null;function lt(){const mt=p.getBoundingClientRect(),y=(Z==null?void 0:Z.rect)??et(at);y.y+=zt-scrollY;const $=Number(getComputedStyle(m).opacity),w=Number(getComputedStyle(m.firstChild).opacity),N=1-$*w,V={paper:N,content:N?(1-$)/N:0,time:Math.max(.42,Math.sqrt(at)),spine:M?Number(M.style.opacity):0};return{...S,reverse:V,rect:y,x:mt.x,y:mt.y,width:mt.width,height:mt.height,alpha:Number(getComputedStyle(p).opacity)}}en={finish:it,current:lt,target:c},window.addEventListener("resize",it),window.addEventListener("scroll",Et,{passive:!0}),vt.addEventListener("change",it),g&&!l.reverse&&(E=n2(c,S.rect));const ct=_(d,[],v?{...xt,easing:"linear"}:xt);function ht(){var nt;const mt=ct.effect.getComputedTiming().progress??0;at=v?Pm(mt):mt,Z=O==null?void 0:O(at,mt);const y=(Z==null?void 0:Z.rect)??et(at),$=U=>l[U]+(S[U]-l[U])*at,w=(Z==null?void 0:Z.size)??$("width"),N=v?y.x+(y.width-w)*.5:$("x"),V=v?y.y+(y.height-w/j)*.5:$("y");if(d.style.clipPath=F(y),M){M.style.width=y.width+"px",M.style.height=y.height+"px",M.style.transform="translate3d("+y.x+"px,"+y.y+"px,0)";const U=((nt=l.reverse)==null?void 0:nt.spine)??0;M.style.opacity=g?U+(1-U)*hn((at-.72)/.28):s.opacity*(1-hn(at/.45))}const K=l.artRatio===j?w/k:$("height")*j/k;p.style.transform="translate3d("+N+"px,"+V+"px,0) scale("+w/k+","+K+")",Bt==null||Bt(at,Z),(l.alpha!==1||S.alpha!==1)&&(p.style.opacity=String($("alpha"))),E==null||E.draw(y,at),at<1&&(dt=requestAnimationFrame(ht))}if(ht(),ct.onfinish=it,v){for(const[mt,y,$]of[[".oa-lede,.cw-details,.bc-lede",.53,14],[".cw-otc,.bc-brand",.58,22]]){const w=Lt.querySelector(mt);w&&_(w,[{transform:"translateY("+$+"px)",opacity:0},{transform:"none",opacity:1}],{...xt,delay:bt*y,duration:bt*(.99-y)})}return}A&&_(A,[{opacity:1},{opacity:0}],{...xt,delay:bt*.08,duration:bt*.54});const Mt={easing:"cubic-bezier(.34,0,.22,1)",fill:"both"},Jt=g&&!l.reverse;_(m.firstChild,[{opacity:((qt=l.reverse)==null?void 0:qt.content)??1},{opacity:0}],{...Mt,duration:bt*(Jt?.32:.37)});const Vt=((Ot=l.reverse)==null?void 0:Ot.content)===0?0:Jt?.16:.275;_(m,[{opacity:((st=l.reverse)==null?void 0:st.paper)??1},{opacity:0}],{...Mt,delay:bt*Vt,duration:bt*(Jt?.41:.61)});const Gt=!g&&(Lt==null?void 0:Lt.querySelector(".case-intro,.rl-opening"));Gt&&_(Gt,[{transform:"translateY(14px)"},{transform:"none"}],{...xt,delay:bt*.3,duration:bt*.68});for(const mt of rt.querySelectorAll(g?".mast [data-dest]":".mast .case-back"))_(mt,[{opacity:0},{opacity:1}],{...Mt,delay:g?bt*.12:0,duration:bt*.52})}const i2="/mimo_portfolio/assets/sample-CJghgwSi.mp4",o2="/mimo_portfolio/assets/field-BIBLPiWj.mp4",l2=s=>String(s).padStart(2,"0"),Vp=[[1,.8],[2,1.58],[3,1.61],[1,.84],[2,1.12],[3,1],[1,1.74],[2,1.66],[1,.9]],s2=[0,1,2,3,4,5,6,8,7].map(s=>({id:"s"+s,type:Vp[s][0],sample:s+1,title:"",ratio:Vp[s][1]})),yc=!1;function r2(){var s;return JSON.parse(((s=document.querySelector("#collection"))==null?void 0:s.textContent)||"null")??s2}function c2(){var u;const s=JSON.parse(((u=document.getElementById("contact-data"))==null?void 0:u.textContent)||"{}"),c=l=>typeof(s==null?void 0:s[l])=="string"?s[l]:"";return{email:c("email"),wechat:c("wechat"),telegram:c("telegram")}}const Ti=(s,c=0,u=1)=>Math.min(u,Math.max(c,s));function u2(s,c){const u=c<670,l=Math.round(Ti(c*(u?.022:.0115),u?7:10,20)),m=s.map(h=>Ti(+h.ratio||1,.46,2.65)),g=s.length,v=Array.from({length:g+1},()=>[null,null]);v[g]=[{cost:0},{cost:0}];for(let h=g-1;h>=0;h--){let p=0;for(let z=1;z<=Math.min(g-h,u?2:4);z++){p+=m[h+z-1];const j=(c-(z-1)*l)/p,k=Ti(j,c*(u?.351:.19),c*(u?1.15:.52));for(let A=0;A<2;A++){const b=c*(u?A?.69:.485:A?.278:.413),M=h+z===g,B=u?0:z===1?.14:z===4?.023:0,q=(M?.62:1)*Math.log(j/b)**2+B+v[h+z][1-A].cost;(!v[h][A]||q<v[h][A].cost)&&(v[h][A]={cost:q,size:z,height:k,total:p})}}}const S=[];let x=0;for(let h=0;h<g;){const{size:p,height:z,total:j}=v[h][S.length%2],k=Array.from({length:p},(A,b)=>h+b);S.push({ids:k,y:x,h:z,weights:k.map(A=>m[A]/j)}),h+=p,x+=z+l}const d={rows:S,width:c,height:Math.max(0,x-l),gap:l,phone:u};return d.rest=e0(d),d}function e0({rows:s,width:c,gap:u,phone:l},m=null,g=[]){const v=[],S=s.map(({ids:d,y:h,h:p},z)=>{const j=m===null?0:Ti((m-h-p*.5)/p,-1,1),k=m===null?0:(1-j*j)**2,A=d.reduce((b,M)=>b+(g[M]||0),0);return{pull:(l?.04:.078)*k+(l?.085:.17)*A,shift:Math.sin(j*Math.PI*.5)*(z%2?-1:1)*(l?.064:.092)}});let x=0;return s.forEach(({ids:d,weights:h,y:p,h:z},j)=>{const k=s[j+1],A=S[j],b=p+z+(k?Math.min(z,k.h)*(A.pull-S[j+1].pull):0),M=b-x,B=c-(d.length-1)*u,q=h.map((F,J)=>{const pt=g[d[J]]||0,yt=d.length===1?0:1-2*J/(d.length-1),St=F*(1+yt*A.shift),kt=Math.min(1-(d.length-1)*.105,F*Math.max(1.135,M/z)),bt=kt*(1-F)/Math.max(.001,F*(1-kt));return d.length===1?1:St+(F*bt-St)*pt}),O=q.reduce((F,J)=>F+J,0);let et=0;d.forEach((F,J)=>{const pt=B*q[J]/O;v[F]={x:et,y:x,w:pt,h:M,cue:x+M*(.5+(d.length===1?0:(J/(d.length-1)-.5)*.4))},et+=pt+u}),x=b+u}),v}function d2({work:s,play:c}){const u=T.useRef(),l=s.type===2,m=g=>{if(!l||!u.current)return;const v=g.currentTarget,S=u.current,x=Math.min(1,1400/Math.max(v.naturalWidth,v.naturalHeight));S.width=v.naturalWidth*x,S.height=v.naturalHeight*x,S.getContext("2d").drawImage(v,0,0,S.width,S.height)};return H.jsxs(H.Fragment,{children:[H.jsx("img",{alt:"",onLoad:m,loading:"lazy",src:s.src,draggable:!1}),l&&H.jsx("canvas",{ref:u,hidden:c})]})}function f2({work:s,order:c,active:u,interact:l,en:m,nearby:g}){const v=T.useRef(),S=T.useRef(),x=s.video||s.type===3,d=s.type!==1,[h,p]=T.useState(!1),[z,j]=T.useState(!1),k=u&&!h;T.useEffect(()=>{if(u||(p(!1),j(!1)),!x)return;const M=v.current;u?k?(M.muted=!z,M.play().catch(()=>{})):M.pause():(M.muted=!0,M.pause(),M.readyState>=1&&M.currentTime>.015&&(M.currentTime=0),S.current&&(S.current.value="0"))},[k,u,x,z]);const A=M=>{if(!u){l.select(c);return}d&&(!s.src||x)&&p(!h)},b=s.title||(m?"Archive item ":"创作 ")+l2(c+1);return H.jsx("article",{className:"workbox sample"+s.sample+(u?" viewing":"")+(k?" playing":""),"data-order":c,onPointerEnter:M=>l.hover(c,M),onPointerMove:M=>l.hover(c,M),onPointerLeave:M=>l.leave(c,M),onBlur:M=>{M.currentTarget.contains(M.relatedTarget)||l.clear(c)},children:H.jsxs("div",{className:"mount",children:[H.jsx("button",{className:"visual","aria-label":b,"aria-expanded":u,onFocus:M=>{M.currentTarget.matches(":focus-visible")&&l.select(c)},onClick:A,onKeyDown:M=>{M.key==="Escape"&&l.clear(c)},children:H.jsx("span",{className:"artwork",children:x?H.jsx(Xl,{videoRef:v,src:s.src||(s.sample===6?o2:i2),onTimeUpdate:M=>{S.current&&(S.current.value=String(M.target.currentTime/(M.target.duration||1)*100))},muted:!z,loop:!0,playsInline:!0,preload:g?"metadata":"none","aria-hidden":"true"}):s.src?H.jsx(d2,{work:s,play:k}):s.type===2?H.jsx("span",{className:"kinetic","aria-hidden":"true",children:Array.from({length:s.sample===8?27:17},(M,B)=>H.jsx("i",{style:{"--i":B}},B))},u?"on":"off"):null})}),s.type===3&&s.src&&H.jsxs("div",{className:"transport","aria-hidden":!u,children:[H.jsx("input",{"aria-label":m?"Playback position":"播放进度",ref:S,tabIndex:u?0:-1,type:"range",min:"0",max:"100",step:".1",defaultValue:"0",onChange:M=>{const B=v.current;B&&Number.isFinite(B.duration)&&(B.currentTime=B.duration*(+M.target.value/100))}}),s.src&&H.jsx("button",{tabIndex:u?0:-1,onClick:()=>j(!z),children:H.jsx(Oa,{en:m,zh:z?"静音":"声音",english:z?"Mute":"Sound"})})]})]})})}function p2({works:s,en:c,touring:u}){const l=T.useRef(),m=T.useRef(0),g=T.useRef(-1),v=T.useRef(!1),[S,x]=T.useState(!1);T.useEffect(()=>{const O=new IntersectionObserver(([et])=>{et.isIntersecting&&(x(!0),O.disconnect())},{rootMargin:"360px 0px"});return O.observe(l.current),()=>O.disconnect()},[]);const[d,h]=T.useState(-1),[p,z]=T.useState(()=>Math.min(innerWidth*(innerWidth<=740?.896:.912),1760)),j=T.useMemo(()=>u2(s,p),[s,p]),k=T.useRef(null),A=T.useRef(-1),b=O=>{clearTimeout(m.current),g.current=O,h(O)},M=O=>{(g.current===O||d===O)&&b(-1)};T.useLayoutEffect(()=>{const O=l.current,et=()=>{const J=O.getBoundingClientRect().width;J>0&&z(J)},F=new ResizeObserver(et);return F.observe(O),et(),()=>F.disconnect()},[]),T.useEffect(()=>{const O=et=>b(et.detail);return window.addEventListener("portfolio-preview",O),()=>{window.removeEventListener("portfolio-preview",O),clearTimeout(m.current)}},[]),T.useLayoutEffect(()=>{b(-1)},[s]),T.useLayoutEffect(()=>{var O;A.current=d,(O=k.current)==null||O.call(k)},[d]),T.useLayoutEffect(()=>{const O=l.current,et=matchMedia("(hover:none), (pointer:coarse)"),F=matchMedia("(prefers-reduced-motion: reduce)"),J=()=>et.matches||j.phone,pt=Array.from(O.querySelectorAll(".workbox")),yt=pt.map((rt,ft)=>s[ft].src?rt.querySelector(".artwork"):null),St=location.pathname==="/capture",kt=pt.map(()=>0);let bt=0,Dt=0,xt=0,zt=null,L=-1,_=-1,vt=!0;const Rt=()=>{u.current||b(-1)},Et=()=>{bt||(bt=requestAnimationFrame(E))};function E(rt){bt=0;const ft=O.getBoundingClientRect(),Lt=innerHeight,Bt=F.matches||St,lt=ft.width>0&&ft.bottom>=0&&ft.top<=Lt;if(!lt&&g.current!==-1&&Rt(),!lt&&zt!==null&&kt.every(Vt=>Vt===0))return;const ct=Ti(Lt*.55-ft.top,0,j.height),ht=xt?Ti(rt-xt,1,64):16;zt=!lt||zt===null||Bt?ct:zt+(ct-zt)*(1-Math.exp(-ht/74)),Math.abs(ct-zt)<.2&&(zt=ct);let Mt=zt!==ct;if(vt&&lt&&J()&&!Bt&&!u.current){let Vt=-1,Gt=1/0;j.rest.forEach((Zt,qt)=>{const Ot=Math.abs(Lt*.55-ft.top-Zt.cue),st=Ot-(qt===g.current?8:0)-(s[qt].type!==1?Zt.h*.16:0);Ot<Math.max(Zt.h*.62,Lt*.09)&&st<Gt&&(Gt=st,Vt=qt)}),Vt!==g.current&&b(Vt)}vt=!1,kt.forEach((Vt,Gt)=>{const Zt=lt&&!Bt&&Gt===A.current?1:0,qt=Vt+(Zt-Vt)*(1-Math.exp(-ht/(Zt?115:145)));kt[Gt]=Math.abs(qt-Zt)<.001||!lt||Bt?Zt:qt,kt[Gt]!==Zt&&(Mt=!0)}),(Bt?j.rest:e0(j,zt,kt)).forEach(({x:Vt,y:Gt,w:Zt,h:qt},Ot)=>{const st=pt[Ot].style;if(st.transform="translate3d("+Vt.toFixed(2)+"px,"+Gt.toFixed(2)+"px,0)",st.width=Zt.toFixed(2)+"px",st.height=qt.toFixed(2)+"px",yt[Ot]){const mt=+s[Ot].ratio||1,y=Zt/mt,$=qt,w=Bt?Ot===A.current?1:0:kt[Ot],N=Math.max(y,$)-Math.abs(y-$)*w;yt[Ot].style.width=(N*mt).toFixed(2)+"px",yt[Ot].style.height=N.toFixed(2)+"px"}}),xt=Mt?rt:0,Mt&&Et()}const Z=rt=>{rt.pointerType==="mouse"&&(L=rt.clientX,_=rt.clientY)};function dt(){vt=!0,Et(),!(u.current||J())&&(!v.current&&g.current!==-1&&Rt(),v.current=!0,clearTimeout(Dt),Dt=setTimeout(()=>{var ft;if(v.current=!1,u.current||_<0)return;const rt=(ft=document.elementFromPoint(L,_))==null?void 0:ft.closest(".workbox");rt&&O.contains(rt)&&b(Number(rt.dataset.order))},135))}const at=()=>{vt=!0,zt=null,Et()},it=()=>{Rt(),at()};return k.current=Et,E(performance.now()),window.addEventListener("resize",at),F.addEventListener("change",it),window.addEventListener("scroll",dt,{passive:!0}),window.addEventListener("pointermove",Z,{passive:!0}),window.addEventListener("blur",Rt),()=>{k.current=null,cancelAnimationFrame(bt),clearTimeout(Dt),v.current=!1,window.removeEventListener("resize",at),F.removeEventListener("change",it),window.removeEventListener("scroll",dt),window.removeEventListener("pointermove",Z),window.removeEventListener("blur",Rt)}},[j]);function B(O,et){g.current!==O&&(clearTimeout(m.current),g.current=O,m.current=setTimeout(()=>{h(O),m.current=0},et))}const q={select:b,clear:M,hover:(O,et)=>{et.pointerType==="mouse"&&!u.current&&!v.current&&B(O,68)},leave:(O,et)=>{et.pointerType==="mouse"&&g.current===O&&!u.current&&B(-1,65)}};return H.jsxs("section",{className:"archive wrap",id:"creative","aria-labelledby":"archive-title",children:[H.jsx("h2",{id:"archive-title",lang:"en",children:"Creative archive"}),H.jsx("div",{ref:l,className:"wall",style:{height:j.height},children:s.map((O,et)=>H.jsx(f2,{work:O,order:et,en:c,nearby:S,active:d===et,interact:q},O.id))})]})}const{sin:kn,cos:Ra,abs:Jl,min:En,max:mn,round:Kn}=Math,Gl=s=>mn(0,En(s,1)),Qn=s=>(s=Gl(s),s*s*(3-2*s)),Oe=s=>{const c=1+s*s;return 1/(c*c)};function h2(){let u=new Float32Array(5452),l=new Float32Array(5452),m=0;function g(x,d,h,p){const z=x*93,j=d*57,k=Math.hypot(h,p);if(k<2e-4)return;const A=En(.8,k*13)/k;for(let b=mn(1,Kn(j)-7);b<=En(56,Kn(j)+7);b++)for(let M=mn(1,Kn(z)-7);M<=En(92,Kn(z)+7);M++){const B=M-z,q=b-j;u[M+94*b]+=A*(B*h+q*p)*Math.exp(-(B*B+q*q)*.103)}m=1}function v(){if(m<.005)return;for(let d=1;d<57;d++)for(let h=1;h<93;h++){const p=h+d*94,z=u[p+1]+u[p-1]+u[p+94]+u[p-94]-4*u[p];l[p]=u[p]+(u[p]-l[p])*.87+z*.33}m*=.94;const x=u;u=l,l=x}function S(x,d){if(m<.005)return 0;const h=x*93,p=d*57,z=h|0,j=p|0,k=z+j*94,A=h-z,b=p-j,M=u[k]+A*(u[k+1]-u[k]),B=u[k+94]+A*(u[k+94+1]-u[k+94]),q=M+(B-M)*b;return q/(1+Jl(q))*En(1,m*12)}return{push:g,step:v,sample:S}}function m2(s){const c=s.parentElement,u=s.getContext("2d");if(!u)return;const l=matchMedia("(prefers-reduced-motion:reduce)"),m=h2();let g=0,v=0,S=0,x=!0,d=0,h=0,p,z=0,j=.57,k=.43,A=.57,b=.43,M=null,B=!1;function q(xt){const zt=p.data,L=l.matches,_=document.documentElement.dataset.theme==="dark",vt=(B?.78:.61)+(A-.57)*.104+.024*kn(xt*.42)+.016*Ra(xt*.34),Rt=(B?.215:.395)+(b-.43)*.19+.043*kn(.43*xt)-z*.12,Et=kn(xt*.53),E=Ra(xt*.39),Z=kn(xt*.4+1.1);for(let dt=0,at=0;dt<h;dt++){const it=(dt+.5)/h,rt=1-Qn((it-.53)/.415),ft=it-Rt,Lt=Oe((ft+.006)/.178),Bt=ft*ft,lt=.018*kn(ft*7+.58*xt),ct=vt+ft*(.27+.165*E)+Bt*.31*Z+lt,ht=.009+.005*Et+.61*Bt,Mt=.023+.009*kn(xt*.49+ft*7.8)+.14*Jl(ft)+.4*Bt,Jt=ft*(.055+.034*Z),Vt=Oe((ft+.015)/.245)*rt;for(let Gt=0;Gt<d;Gt++){const Zt=(Gt+.5)/d,qt=L?0:m.sample(Zt,it),Ot=(Zt-ct)*(B?.64:1)+.032*qt,st=ft+Ot*(.22+.16*Z)+Ot*Ot*.4*Et+.04*qt,mt=Oe(st/.409)*Oe(Ot/.475),y=Oe(st/(.196+.29*Jl(Ot)))*Oe(Ot/.239),$=Oe(Ot/ht),w=Oe((Ot+.01)/(.055+Bt*.48)),N=Oe((Ot+.065+ft*.29+lt)/(.047+Bt*.7)),V=(Ot-Jt)/Mt,K=Oe((V+.84)/1.12),nt=Oe((V+1.88)/1.31),U=Oe((V-1.12)/1.26),P=Oe((V-.33)/.85),Q=B?.67*(1-.68*Qn((it-.205)/.14)):(.38+.62*Qn((Zt-.43)/.127))*(1-.68*Qn((Zt-.635)/.12)*Qn((it-.37)/.15)),W=Vt*Q;let wt,At,Ut;if(_){const gt=12+rt*(4*mt+7*y+5*N*Lt)+W*(21*w+79*$+11*P+7*qt);wt=gt+W*(8*K+18*nt+32*U),At=gt+mt+W*(25*K+12*nt+20*U+5*P),Ut=gt+1+mt*2.9+W*(37*K+25*nt+24*U+4*P)}else{const gt=248+rt*(4+4*Oe((Zt-.19)/.29)-6*mt-9*y-5*N*Lt)+W*(26*$+6*P+4*qt-10*w);wt=gt+W*(-19*K-6*nt+15*U),At=gt+W*(-2*K-12*nt-4*U+4*P),Ut=gt-2+1.7*mt+W*(16*K+15*nt+2*U)}zt[at++]=wt,zt[at++]=At,zt[at++]=Ut,zt[at++]=255}}u.putImageData(p,0,0)}function O(){x&&!document.hidden&&!g&&(g=requestAnimationFrame(et))}function et(xt){if(g=0,!x||document.hidden||!p)return;if(document.documentElement.dataset.sweep||!l.matches&&xt-v<30){O();return}const zt=v?En((xt-v)/1e3,.08):.016;S+=zt,v=xt;const L=1-Math.exp(-zt*3.45);A+=(j-A)*L,b+=(k-b)*L,m.step(),q(l.matches?0:S),l.matches||O()}function F(){z=l.matches?0:Gl(-c.getBoundingClientRect().top/c.offsetHeight)}function J(){B=s.clientWidth<=740;const xt=En(.52,540/mn(1,s.clientWidth)),zt=mn(1,Kn(s.clientWidth*xt)),L=mn(1,Kn(s.clientHeight*xt));d===zt&&h===L||(d=zt,h=L,s.width=d,s.height=h,p=u.createImageData(d,h),F(),q(l.matches?0:S),l.matches||O())}function pt(xt){if(l.matches||xt.pointerType==="touch")return;const zt=s.getBoundingClientRect(),L=Gl((xt.clientX-zt.left)/zt.width),_=Gl((xt.clientY-zt.top)/zt.height);M&&m.push(L,_,L-M[0],_-M[1]),M=[L,_],j=L,k=_}function yt(){M=null,j=.57,k=.43}function St(){v=0,l.matches&&(yt(),A=j,b=k,z=0),O()}function kt(){p&&q(l.matches?0:S)}const bt=new IntersectionObserver(([xt])=>{x=xt.isIntersecting,x?St():yt()}),Dt=new ResizeObserver(J);return bt.observe(s),Dt.observe(s),c.addEventListener("pointermove",pt,{passive:!0}),c.addEventListener("pointerleave",yt),window.addEventListener("palettechange",kt),window.addEventListener("blur",yt),window.addEventListener("scroll",F,{passive:!0}),document.addEventListener("visibilitychange",St),l.addEventListener("change",St),J(),()=>{cancelAnimationFrame(g),Dt.disconnect(),bt.disconnect(),c.removeEventListener("pointermove",pt),c.removeEventListener("pointerleave",yt),window.removeEventListener("palettechange",kt),window.removeEventListener("blur",yt),window.removeEventListener("scroll",F),document.removeEventListener("visibilitychange",St),l.removeEventListener("change",St)}}let Vl;function wc(){if(Vl)return Vl;const s=768,c=document.createElement("canvas");c.width=s,c.height=s;const u=c.getContext("2d"),l=u.createImageData(s,s),m=u.createImageData(s,s);for(let v=0,S=0;v<s;v++){const x=(v+.5)*2/s-1;for(let d=0;d<s;d++,S+=4){const h=(d+.5)*2/s-1,p=Math.sqrt(h*h+x*x);if(l.data[S]=l.data[S+1]=128,l.data[S+3]=255,p>=1||p<=.23)continue;const z=h/p,j=x/p,k=Math.atan2(x,h),A=.62*kn(3*k-.65)+.32*Ra(5*k+.3)+.14*kn(8*k),b=(.868-p+.012*A)/.194,M=Qn((1-p)/.12)*Qn((p-.23)/.31)*Math.exp(-.89*mn(b,0)),B=2*Math.PI*(b+.145*b*b)+.24*A,O=kn(B)*M*(.87+.13*Ra(2*k+.8));l.data[S]=128+125*z*O,l.data[S+1]=128+125*j*O;const et=kn(B+.28)*(.57+.43*Ra(3*k+.58)),F=Oe((Ra(B-.2)-.91)/.37),J=(.09*et+.107*F-.082*Ra(B+1.1))*M;m.data[S]=m.data[S+1]=m.data[S+2]=J>0?255:0,m.data[S+3]=255*Jl(J)}}u.putImageData(l,0,0);const g=c.toDataURL();return u.putImageData(m,0,0),Vl={src:g,canvas:c},Vl}function g2(){if(!document.startViewTransition||matchMedia("(prefers-reduced-motion:reduce)").matches)return;if(window.requestIdleCallback){const c=requestIdleCallback(()=>wc(),{timeout:1250});return()=>cancelIdleCallback(c)}const s=setTimeout(wc,200);return()=>clearTimeout(s)}function b2(s,c){const u=innerWidth,l=innerHeight,m=Math.hypot(mn(s,u-s),mn(c,l-c)),g=m*1.72,v=document.documentElement,S=wc(),x=Kn(En(1440,mn(1080,1120+m*.13)));v.style.setProperty("--water-time",x+"ms"),v.style.setProperty("--water-point",s+"px "+c+"px"),v.style.setProperty("--water-end",g+"px");const d="http://www.w3.org/2000/svg";function h(F,J,pt){const yt=document.createElementNS(d,J);for(const[St,kt]of Object.entries(pt))yt.setAttribute(St,kt);return F.append(yt),yt}const p=h(document.body,"svg",{width:0,height:0,"aria-hidden":"true"});p.style.cssText="position:fixed;inset:0;pointer-events:none";const z=h(p,"filter",{id:"water-lens",filterUnits:"userSpaceOnUse",primitiveUnits:"userSpaceOnUse",x:0,y:0,width:u,height:l,"color-interpolation-filters":"sRGB"});h(z,"feFlood",{"flood-color":"#808080",result:"flat"});const j=h(z,"feImage",{href:S.src,x:s,y:c,width:1,height:1,preserveAspectRatio:"none",result:"slopes"});h(z,"feComposite",{in:"slopes",in2:"flat",operator:"over",result:"normal"});const k=h(z,"feDisplacementMap",{in:"SourceGraphic",in2:"normal",scale:0,xChannelSelector:"R",yChannelSelector:"G"}),A=document.createElement("canvas");A.className="water-reflection",A.setAttribute("aria-hidden","true");const b=En(devicePixelRatio||1,1300/mn(u,l),1.2);A.width=Kn(u*b),A.height=Kn(l*b);const M=A.getContext("2d");M.scale(b,b),document.body.append(A);let B=0,q=!1;function O(){if(q)return;const F=document.getAnimations().find(pt=>pt.animationName==="waterPass");if(!F)return;function J(){if(q)return;const pt=F.effect.getComputedTiming().progress;if(pt===null)return;const yt=mn(1,g*pt*(1.34-.34*pt)),St=Qn(yt/155)*(1-Qn((pt-.39)/.58));j.setAttribute("x",s-yt),j.setAttribute("y",c-yt),j.setAttribute("width",yt*2),j.setAttribute("height",yt*2),k.setAttribute("scale",En(27,m*.021,yt*.032)*St),M.clearRect(0,0,u,l),M.globalAlpha=St,M.drawImage(S.canvas,s-yt,c-yt,2*yt,2*yt),pt<1&&(B=requestAnimationFrame(J))}J()}function et(){q=!0,cancelAnimationFrame(B),A.remove(),p.remove();for(const F of["--water-time","--water-point","--water-end"])v.style.removeProperty(F)}return{play:O,stop:et}}function x2({en:s}){const c=T.useRef(null);return T.useLayoutEffect(()=>m2(c.current),[]),H.jsxs("section",{id:"top",className:"cover",children:[H.jsx("canvas",{ref:c,className:"light","aria-hidden":"true"}),H.jsxs("div",{className:"wrap opening",children:[H.jsxs("div",{className:"intro-type",children:[H.jsxs("div",{className:"hello",children:[H.jsx("span",{lang:"en","aria-hidden":!s,children:"Hi, I’m Mimo."}),H.jsx("span",{lang:"zh-CN","aria-hidden":s,children:"你好，我是 Mimo。"})]}),H.jsxs("h1",{lang:"en",children:[H.jsx("span",{children:"Product Designer"})," ",H.jsxs("span",{children:["& AI Explorer",H.jsx("i",{className:"period",style:{fontStyle:"normal"},children:"."})]})]})]}),H.jsxs("p",{className:"statement",children:[H.jsxs("span",{lang:"zh-CN","aria-hidden":s,children:["用设计理解问题，",H.jsx("br",{}),"用 AI 拓展我能做到的事。"]}),H.jsxs("span",{lang:"en","aria-hidden":!s,children:["Design helps me understand problems.",H.jsx("br",{}),"AI expands what I can build."]})]})]})]})}const v2=[{lang:"zh-CN",paragraphs:[H.jsxs(H.Fragment,{children:["过去几年，我在品牌、金融科技和 ",H.jsx("span",{className:"phrase",children:"AI 产品"}),"之间探索，做过复杂的",H.jsx("span",{className:"phrase",children:"交易系统"}),"，也设计过",H.jsx("span",{className:"phrase",children:"人与 AI 对话"}),"的方式。"]}),H.jsx(H.Fragment,{children:"我喜欢把设计往前多做一步。从一张静态画面，到可以操作的原型，再到真正能够使用的产品。"}),H.jsxs(H.Fragment,{children:["现在，我也在重新设计自己的",H.jsx("span",{className:"phrase",children:"工作方式"}),"。",H.jsx("span",{className:"phrase",children:"把重复的工作"}),"交给工具，",H.jsx("span",{className:"phrase",children:"把更多时间"}),"留给",H.jsx("span",{className:"phrase",children:"判断、审美和创造"}),"。"]}),H.jsxs(H.Fragment,{children:["还有一些东西，",H.jsx("span",{className:"phrase",children:"单纯是因为"}),H.jsx("span",{className:"phrase",children:"我想看看它能不能被做出来。"})]})]},{lang:"en",paragraphs:["Over the past few years, I’ve worked across branding, fintech and AI. I’ve designed complex trading systems and shaped how people talk to AI.","I like to take a design one step further, from a static screen to an interactive prototype, then to a product people can use.","These days, I’m redesigning how I work, too. I let tools handle repetitive tasks so I have more time to make decisions, refine the details and create.","And some things I make just to see if I can."]}],Ac=()=>document.documentElement.dataset.film==="1"||new URLSearchParams(location.search).has("play"),Il=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function y2(s){document.getElementById(s).scrollIntoView({behavior:Il()?"instant":"smooth",block:"start"})}function w2(s){T.useEffect(()=>{if(!Ac()||Il()||yc)return;let c=!0,u=0,l=!1;const m=[],g=(k,A)=>m.push(setTimeout(A,k)),v=k=>window.dispatchEvent(new CustomEvent("portfolio-preview",{detail:k})),S=["pointerdown","wheel","keydown","touchstart"];function x(){if(c){c=!1,m.forEach(clearTimeout),cancelAnimationFrame(u),s.current=!1,l&&v(-1);for(const k of S)window.removeEventListener(k,x,!0)}}function d(k,A){cancelAnimationFrame(u);const b=scrollY,M=Math.max(0,Math.min(k,document.documentElement.scrollHeight-innerHeight)),B=performance.now();function q(O){const et=Math.min(1,Math.max(0,(O-B)/A));window.scrollTo(0,b+(M-b)*et*et*(3-2*et)),et<1&&c&&(u=requestAnimationFrame(q))}u=requestAnimationFrame(q)}const h=k=>document.getElementById(k),p=k=>k.getBoundingClientRect().top+scrollY,z=k=>document.querySelectorAll(".workbox")[k];function j(k){const A=z(k);A&&d(p(A)-(innerHeight-A.offsetHeight)*.53-28,900)}for(const k of S)window.addEventListener(k,x,{capture:!0,passive:!0});return document.fonts.ready.then(()=>{if(!c)return;l=!0,s.current=!0,window.scrollTo(0,0),g(2600,()=>d(p(h("work"))-parseFloat(getComputedStyle(h("work")).scrollMarginTop),990));const k=A=>{var b;return(b=h("work").querySelectorAll(".panel")[A])==null?void 0:b.click()};g(3450,()=>k(1)),g(4180,()=>k(2)),g(4960,()=>k(3)),g(5850,()=>k(0)),g(6560,()=>d(p(h("study")),1190)),g(7760,()=>h("study").querySelectorAll(".study-mount").forEach(A=>{var b;return(b=A.demo)==null?void 0:b.call(A)}));for(let A=1;A<4;A++)g(7740+A*1140,()=>{const b=h("study"),M=b.querySelector(".room").offsetHeight;d(p(b)+b.offsetHeight-(4-A)*M,850)});g(12600,()=>d(p(h("creative")),1580)),g(14800,()=>v(1)),g(16750,()=>v(-1)),g(17500,()=>j(2)),g(18500,()=>v(2)),g(21e3,()=>v(-1)),g(21650,()=>j(4)),g(22700,()=>v(4)),g(24400,()=>v(-1)),g(25e3,()=>j(7)),g(26e3,()=>v(7)),g(28e3,()=>v(-1)),g(28800,()=>d(p(h("about"))-document.querySelector(".mast").offsetHeight,1350)),g(31300,()=>d(p(h("contact"))-document.querySelector(".mast").offsetHeight,1120)),g(34e3,x)}),x},[])}const Ui=document.documentElement,Yp="mimo.portfolio.theme";function A2({en:s,onBeforeChange:c}){const[u,l]=T.useState(()=>Ui.dataset.theme==="dark"),m=T.useRef(),g=T.useRef(),v=T.useRef(),S=T.useRef(),x=T.useRef(!1),d=T.useRef(u),h=T.useRef(0);T.useEffect(g2,[]);const p=()=>{delete Ui.dataset.sweep,delete Ui.dataset.fade};function z(B){Ui.dataset.theme=B?"dark":"light",l(B),window.dispatchEvent(new Event("palettechange"))}T.useEffect(()=>{const B=q=>{var O;q.key===Yp&&(h.current++,(O=S.current)==null||O.skipTransition(),d.current=q.newValue==="dark",z(d.current))};return window.addEventListener("storage",B),()=>window.removeEventListener("storage",B)},[]);async function j(B){if(B===d.current)return;c();const q=++h.current;d.current=B;try{localStorage.setItem(Yp,B?"dark":"light")}catch{}const O=S.current;if(O&&(O.skipTransition(),await O.finished.catch(()=>{}),q!==h.current))return;const et=g.current.getBoundingClientRect(),F=et.left+et.width/2,J=et.top+et.height/2;if(Il()||!document.startViewTransition){Il()||(Ui.dataset.fade="yes"),z(B);return}let pt,yt;const St=()=>pt==null?void 0:pt.skipTransition();try{yt=b2(F,J),Ui.dataset.sweep=B?"night":"day",pt=document.startViewTransition(()=>{Sc.flushSync(()=>z(d.current))}),S.current=pt,window.addEventListener("scroll",St,{once:!0,passive:!0}),window.addEventListener("resize",St,{once:!0}),pt.ready.then(yt.play,()=>{}),await pt.finished}catch{z(d.current)}finally{window.removeEventListener("scroll",St),window.removeEventListener("resize",St),yt==null||yt.stop(),(!pt||S.current===pt)&&(S.current=null,p())}}function k(B){if(!B.isPrimary||B.button!==0)return;x.current=!1;const q=g.current.parentElement.getBoundingClientRect();v.current={x:B.clientX,range:q.width-q.height,sliding:!1},m.current.setPointerCapture(B.pointerId)}function A(B){const q=v.current;if(!q||!B.isPrimary||!q.sliding&&Math.abs(B.clientX-q.x)<4)return;q.sliding=!0;const O=Math.min(q.range,Math.max(0,(u?q.range:0)+B.clientX-q.x));q.value=O>q.range/2,g.current.style.transform="translateX("+O+"px)",g.current.style.transition="none"}function b(B){const q=v.current;!q||!B.isPrimary||(v.current=null,q.sliding&&(x.current=!0,g.current.style.removeProperty("transition"),g.current.style.removeProperty("transform"),B.type==="pointerup"&&j(q.value)))}function M(B){if(x.current&&B.detail){x.current=!1;return}j(!d.current)}return H.jsxs("button",{ref:m,type:"button",role:"switch",className:"palette","aria-label":s?"Dark mode":"深色模式","aria-checked":u,onClick:M,onPointerDown:k,onPointerMove:A,onPointerUp:b,onPointerCancel:b,onLostPointerCapture:b,children:[H.jsx(Qp,{className:"daylight","aria-hidden":"true"}),H.jsx("span",{className:"toggle-line","aria-hidden":"true",children:H.jsx("span",{ref:g,className:"toggle-slide",children:H.jsx("span",{className:"toggle-bead"})})}),H.jsx(Kp,{className:"moonlight","aria-hidden":"true"})]})}function bc({kind:s,zh:c,english:u,value:l,en:m}){const[g,v]=T.useState(""),S=T.useRef(null);T.useEffect(()=>{if(!g)return;const z=setTimeout(()=>v(""),1800);return()=>clearTimeout(z)},[g]);async function x(){try{await navigator.clipboard.writeText(l),v("copied")}catch{if(!S.current)return;const z=document.createRange();z.selectNodeContents(S.current);const j=window.getSelection();j.removeAllRanges(),j.addRange(z),v("selected")}}const d=m?u:c,h=s==="email"?Jp:s==="wechat"?Ip:Wp,p=H.jsxs(H.Fragment,{children:[H.jsx(h,{weight:"regular","aria-hidden":"true"}),H.jsxs("span",{className:"address","aria-live":"polite",children:[H.jsx("span",{ref:S,dir:"auto",className:"detail-value",children:l||"——"}),g==="copied"&&H.jsx("span",{className:"copied",children:m?"Copied":"已复制"})]})]});return s==="telegram"?H.jsx("a",{className:"method",href:"https://t.me/"+l.slice(1),"aria-label":"Telegram "+l,rel:"noreferrer",children:p}):H.jsx("button",{type:"button",disabled:!l,className:"method",onClick:x,"data-status":g,"aria-label":(m?"Copy ":"复制")+d+" "+l,children:p})}function M2(s){const c=s.trim().match(/^(?:@|(?:https?:\/\/)?t\.me\/)?([a-z0-9_]{1,32})\/?$/i);return(c==null?void 0:c[1])||""}function S2({en:s,details:c,inProject:u}){const[l,m]=T.useState(()=>location.hash==="#contact");T.useEffect(()=>{const d=()=>m(location.hash==="#contact");return window.addEventListener("hashchange",d),()=>window.removeEventListener("hashchange",d)},[]);const g=c.email.trim(),v=c.wechat.trim(),S=M2(c.telegram),x=!g&&!v&&!S;return H.jsxs("footer",{className:"endcap",id:"contact","aria-label":s?"Contact":"联系","data-details":!u&&l?"open":void 0,children:[H.jsx("svg",{className:"imprint",viewBox:"0 0 320 154",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:H.jsx("path",{d:"M0 154V10Q0 0 10 0H73Q81 0 86 5L156 77Q160 81 164 77L234 5Q239 0 247 0H310Q320 0 320 10V154H249V81L180 150Q176 154 170 154H150Q144 154 140 150L71 81V154Z"})}),H.jsxs("div",{className:"wrap endline",children:[H.jsxs("a",{href:u?"#work":"#top",className:"credit","aria-label":u?s?"Back to work":"返回作品":s?"Back to top":"回到顶部",children:[H.jsxs("span",{children:["© ",new Date().getFullYear()," Portfolio"]}),H.jsx("span",{className:"return-label",children:H.jsx(Oa,{en:s,zh:u?"返回作品":"回到顶部",english:u?"Back to work":"Back to top"})})]}),H.jsxs("div",{className:"channels",children:[(g||x)&&H.jsx(bc,{en:s,kind:"email",zh:"邮箱",english:"Email",value:g}),(v||x)&&H.jsx(bc,{en:s,kind:"wechat",zh:"微信",english:"WeChat",value:v}),S&&H.jsx(bc,{en:s,kind:"telegram",value:"@"+S})]})]})]})}function k2(){return H.jsxs("div",{className:"nav-glass","aria-hidden":"true",children:[H.jsx("div",{className:"frost"}),H.jsx("div",{className:"glint"}),H.jsx("div",{className:"glass-flash"})]})}const Fp=()=>{const s=/^#project-0([1-4])$/.exec(location.hash);return s?Number(s[1])-1:-1},Gp=s=>"#project-0"+(s+1);function E2(s){var z,j;const[c,u]=T.useState(Fp),l=T.useRef(c<0?null:((z=history.state)==null?void 0:z.portfolioOrigin)??null),m=T.useRef(null),g=T.useRef(!1),v=T.useRef(!1),S=T.useRef(c),x=T.useRef(history.scrollRestoration);function d(k,A){if(c>=0)return;s();const b=document.getElementById("work").getBoundingClientRect();l.current={index:k,y:scrollY,x:scrollX,width:innerWidth,offset:b.top/b.height},x.current=history.scrollRestoration,history.scrollRestoration="manual",m.current=So(A.querySelector(".surface"),"in"),history.pushState({portfolioOrigin:l.current},"",Gp(k)),u(k)}function h(k,A){s(),m.current=So(A,"switch"),history.replaceState({portfolioOrigin:l.current},"",Gp(k)),u(k)}function p(){var k;c<0||v.current||(s(),v.current=!0,l.current&&((k=history.state)!=null&&k.portfolioOrigin)?history.back():(m.current=So(null,"out"),history.replaceState(null,"","#work"),g.current=!0,u(-1)))}return T.useEffect(()=>{const k=()=>{var M,B;const b=Fp();if(b!==S.current){if(s(),b>=0){history.scrollRestoration="manual",l.current=((M=history.state)==null?void 0:M.portfolioOrigin)??null;const q=document.querySelectorAll("#work .panel .surface")[((B=l.current)==null?void 0:B.index)??b];m.current=S.current<0?So(q,"in"):null}else S.current>=0&&(g.current=!0,m.current=So(null,"out"));u(b)}},A=b=>{b.key==="Escape"&&c>=0&&p()};return window.addEventListener("popstate",k),window.addEventListener("hashchange",k),window.addEventListener("keydown",A),()=>{window.removeEventListener("popstate",k),window.removeEventListener("hashchange",k),window.removeEventListener("keydown",A)}},[c]),T.useLayoutEffect(()=>{var pt;const k=S.current;S.current=c,v.current=!1;const A=m.current;if(m.current=null,c>=0){history.scrollRestoration="manual",window.scrollTo({left:0,top:0,behavior:"instant"}),(pt=document.querySelector(".project h1"))==null||pt.focus({preventScroll:!0}),Zp(A,document.querySelector(".case-cover"));return}if(!g.current)return;g.current=!1;const b=l.current,M=document.getElementById("work"),B=M.querySelectorAll(".panel")[(b==null?void 0:b.index)??k],q=B&&getComputedStyle(B.parentElement).flexDirection==="column",O=(!b&&q?B:M).getBoundingClientRect(),et=b?b.width===innerWidth?b.y:scrollY+O.top-O.height*b.offset:scrollY+O.top-parseFloat(getComputedStyle(M).scrollMarginTop);B&&(B.dataset.restoring="",B.focus({preventScroll:!0}),delete B.dataset.restoring);const F=()=>window.scrollTo({left:(b==null?void 0:b.x)??0,top:et,behavior:"instant"});F(),Zp(A,B==null?void 0:B.querySelector(".surface"));const J=requestAnimationFrame(()=>{F(),history.scrollRestoration=x.current});return()=>cancelAnimationFrame(J)},[c]),{index:c,enter:d,exit:p,choose:h,initialPanel:((j=l.current)==null?void 0:j.index)??Math.max(0,c)}}function U2(){const[s,c,u]=Zh(),l=E2(u),m=l.index>=0,[g,v]=T.useState(r2),[S,x]=T.useState(vm),[d,h]=T.useState(c2),p=T.useRef(!1);Rh(l.index),T.useLayoutEffect(()=>{if(Ac())return;const j=location.hash.slice(1)||document.documentElement.dataset.jump||"";if(!j)return;const k=document.getElementById(j);if(!k)return;const A=requestAnimationFrame(()=>k.scrollIntoView({behavior:"instant",block:"start"}));return()=>cancelAnimationFrame(A)},[]),w2(p);function z(j){const k=j.target.closest('a[href^="#"]');if(!k||j.defaultPrevented||j.ctrlKey||j.metaKey||j.altKey||j.shiftKey)return;const A=k.hash.slice(1);if(j.preventDefault(),m){l.exit();return}location.hash!==k.hash&&history.pushState(null,"",k.hash),y2(A),window.dispatchEvent(new Event("hashchange"))}return H.jsxs("div",{id:"portfolio",onClick:z,className:s?"en":"cn",children:[H.jsxs("header",{className:m?"mast in-project":"mast",children:[H.jsx(k2,{}),H.jsxs("div",{className:"wrap rail",children:[H.jsx("a",{href:m?"#work":"#top",className:"brand",children:"Portfolio"}),H.jsxs("nav",{"aria-label":s?"Main":"导航",children:[m&&H.jsx("a",{className:"case-back",href:"#work",children:H.jsx(Oa,{en:s,zh:"返回作品",english:"Back to work"})}),["work","creative","about","contact"].map((j,k)=>H.jsx("a",{href:"#"+j,"data-dest":j,children:H.jsx(Oa,{en:s,zh:["作品","创作","关于","联系"][k],english:["Work","Archive","About","Contact"][k]})},j)),yc,H.jsx("button",{className:"language",type:"button",lang:s?"zh-CN":"en","aria-label":s?"中文":"EN",onClick:c,children:H.jsx(Oa,{en:!s,zh:"中文",english:"EN"})}),H.jsx(A2,{en:s,onBeforeChange:u})]})]})]}),H.jsxs("div",{className:"home-flow",hidden:m,children:[yc,H.jsxs("main",{children:[H.jsx(x2,{en:s}),H.jsx(Xm,{project:l.index,en:s,busy:p,onEnter:l.enter,initialPanel:l.initialPanel}),H.jsx(qm,{en:s,reels:S}),H.jsx(p2,{works:g,en:s,touring:p}),H.jsxs("section",{className:"wrap about",id:"about","aria-labelledby":"about-heading",children:[H.jsx("h2",{id:"about-heading",lang:"en",children:"About me"}),H.jsx("div",{className:"portrait","aria-hidden":"true"}),H.jsx("div",{className:"bio",children:v2.map(({lang:j,paragraphs:k})=>{const A=s!==(j==="en");return H.jsx("div",{lang:j,"aria-hidden":A,children:k.map((b,M)=>H.jsx("p",{className:"turn",children:H.jsx("span",{"aria-hidden":A,children:b})},M))},j)})})]})]})]}),m&&H.jsx(Qm,{index:l.index,en:s,onChoose:l.choose,onExit:l.exit},l.index),H.jsx(S2,{en:s,details:d,inProject:m}),!Ac()&&H.jsx(Hh,{})]})}Mh.createRoot(document.getElementById("root")).render(H.jsx(bh.StrictMode,{children:H.jsx(U2,{})}));export{bh as R,Kp as a,Qp as e,H as j,ko as l,Jp as o,zi as p,T as r};
