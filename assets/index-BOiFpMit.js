const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/ProjectBody-B3WAZagI.js","assets/ProjectBody-CCTq0SWv.css"])))=>i.map(i=>d[i]);
(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const h of document.querySelectorAll('link[rel="modulepreload"]'))l(h);new MutationObserver(h=>{for(const m of h)if(m.type==="childList")for(const v of m.addedNodes)v.tagName==="LINK"&&v.rel==="modulepreload"&&l(v)}).observe(document,{childList:!0,subtree:!0});function u(h){const m={};return h.integrity&&(m.integrity=h.integrity),h.referrerPolicy&&(m.referrerPolicy=h.referrerPolicy),h.crossOrigin==="use-credentials"?m.credentials="include":h.crossOrigin==="anonymous"?m.credentials="omit":m.credentials="same-origin",m}function l(h){if(h.ep)return;h.ep=!0;const m=u(h);fetch(h.href,m)}})();function vh(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var dc={exports:{}},Mo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Mp;function yh(){if(Mp)return Mo;Mp=1;var s=Symbol.for("react.transitional.element"),r=Symbol.for("react.fragment");function u(l,h,m){var v=null;if(m!==void 0&&(v=""+m),h.key!==void 0&&(v=""+h.key),"key"in h){m={};for(var x in h)x!=="key"&&(m[x]=h[x])}else m=h;return h=m.ref,{$$typeof:s,type:l,key:v,ref:h!==void 0?h:null,props:m}}return Mo.Fragment=r,Mo.jsx=u,Mo.jsxs=u,Mo}var Sp;function wh(){return Sp||(Sp=1,dc.exports=yh()),dc.exports}var R=wh(),fc={exports:{}},Jt={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kp;function Ah(){if(kp)return Jt;kp=1;var s=Symbol.for("react.transitional.element"),r=Symbol.for("react.portal"),u=Symbol.for("react.fragment"),l=Symbol.for("react.strict_mode"),h=Symbol.for("react.profiler"),m=Symbol.for("react.consumer"),v=Symbol.for("react.context"),x=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),b=Symbol.for("react.lazy"),f=Symbol.for("react.activity"),E=Symbol.iterator;function C(k){return k===null||typeof k!="object"?null:(k=E&&k[E]||k["@@iterator"],typeof k=="function"?k:null)}var U={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,y={};function S(k,Z,ft){this.props=k,this.context=Z,this.refs=y,this.updater=ft||U}S.prototype.isReactComponent={},S.prototype.setState=function(k,Z){if(typeof k!="object"&&typeof k!="function"&&k!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,k,Z,"setState")},S.prototype.forceUpdate=function(k){this.updater.enqueueForceUpdate(this,k,"forceUpdate")};function j(){}j.prototype=S.prototype;function H(k,Z,ft){this.props=k,this.context=Z,this.refs=y,this.updater=ft||U}var D=H.prototype=new j;D.constructor=H,M(D,S.prototype),D.isPureReactComponent=!0;var W=Array.isArray;function V(){}var F={H:null,A:null,T:null,S:null},ot=Object.prototype.hasOwnProperty;function pt(k,Z,ft){var it=ft.ref;return{$$typeof:s,type:k,key:Z,ref:it!==void 0?it:null,props:ft}}function yt(k,Z){return pt(k.type,Z,k.props)}function wt(k){return typeof k=="object"&&k!==null&&k.$$typeof===s}function gt(k){var Z={"=":"=0",":":"=2"};return"$"+k.replace(/[=:]/g,function(ft){return Z[ft]})}var Et=/\/+/g;function mt(k,Z){return typeof k=="object"&&k!==null&&k.key!=null?gt(""+k.key):Z.toString(36)}function St(k){switch(k.status){case"fulfilled":return k.value;case"rejected":throw k.reason;default:switch(typeof k.status=="string"?k.then(V,V):(k.status="pending",k.then(function(Z){k.status==="pending"&&(k.status="fulfilled",k.value=Z)},function(Z){k.status==="pending"&&(k.status="rejected",k.reason=Z)})),k.status){case"fulfilled":return k.value;case"rejected":throw k.reason}}throw k}function q(k,Z,ft,it,lt){var st=typeof k;(st==="undefined"||st==="boolean")&&(k=null);var ht=!1;if(k===null)ht=!0;else switch(st){case"bigint":case"string":case"number":ht=!0;break;case"object":switch(k.$$typeof){case s:case r:ht=!0;break;case b:return ht=k._init,q(ht(k._payload),Z,ft,it,lt)}}if(ht)return lt=lt(k),ht=it===""?"."+mt(k,0):it,W(lt)?(ft="",ht!=null&&(ft=ht.replace(Et,"$&/")+"/"),q(lt,Z,ft,"",function(Zt){return Zt})):lt!=null&&(wt(lt)&&(lt=yt(lt,ft+(lt.key==null||k&&k.key===lt.key?"":(""+lt.key).replace(Et,"$&/")+"/")+ht)),Z.push(lt)),1;ht=0;var jt=it===""?".":it+":";if(W(k))for(var Lt=0;Lt<k.length;Lt++)it=k[Lt],st=jt+mt(it,Lt),ht+=q(it,Z,ft,st,lt);else if(Lt=C(k),typeof Lt=="function")for(k=Lt.call(k),Lt=0;!(it=k.next()).done;)it=it.value,st=jt+mt(it,Lt++),ht+=q(it,Z,ft,st,lt);else if(st==="object"){if(typeof k.then=="function")return q(St(k),Z,ft,it,lt);throw Z=String(k),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(k).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return ht}function _(k,Z,ft){if(k==null)return k;var it=[],lt=0;return q(k,it,"","",function(st){return Z.call(ft,st,lt++)}),it}function xt(k){if(k._status===-1){var Z=k._result;Z=Z(),Z.then(function(ft){(k._status===0||k._status===-1)&&(k._status=1,k._result=ft)},function(ft){(k._status===0||k._status===-1)&&(k._status=2,k._result=ft)}),k._status===-1&&(k._status=0,k._result=Z)}if(k._status===1)return k._result.default;throw k._result}var Bt=typeof reportError=="function"?reportError:function(k){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof k=="object"&&k!==null&&typeof k.message=="string"?String(k.message):String(k),error:k});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",k);return}console.error(k)},kt={map:_,forEach:function(k,Z,ft){_(k,function(){Z.apply(this,arguments)},ft)},count:function(k){var Z=0;return _(k,function(){Z++}),Z},toArray:function(k){return _(k,function(Z){return Z})||[]},only:function(k){if(!wt(k))throw Error("React.Children.only expected to receive a single React element child.");return k}};return Jt.Activity=f,Jt.Children=kt,Jt.Component=S,Jt.Fragment=u,Jt.Profiler=h,Jt.PureComponent=H,Jt.StrictMode=l,Jt.Suspense=g,Jt.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=F,Jt.__COMPILER_RUNTIME={__proto__:null,c:function(k){return F.H.useMemoCache(k)}},Jt.cache=function(k){return function(){return k.apply(null,arguments)}},Jt.cacheSignal=function(){return null},Jt.cloneElement=function(k,Z,ft){if(k==null)throw Error("The argument must be a React element, but you passed "+k+".");var it=M({},k.props),lt=k.key;if(Z!=null)for(st in Z.key!==void 0&&(lt=""+Z.key),Z)!ot.call(Z,st)||st==="key"||st==="__self"||st==="__source"||st==="ref"&&Z.ref===void 0||(it[st]=Z[st]);var st=arguments.length-2;if(st===1)it.children=ft;else if(1<st){for(var ht=Array(st),jt=0;jt<st;jt++)ht[jt]=arguments[jt+2];it.children=ht}return pt(k.type,lt,it)},Jt.createContext=function(k){return k={$$typeof:v,_currentValue:k,_currentValue2:k,_threadCount:0,Provider:null,Consumer:null},k.Provider=k,k.Consumer={$$typeof:m,_context:k},k},Jt.createElement=function(k,Z,ft){var it,lt={},st=null;if(Z!=null)for(it in Z.key!==void 0&&(st=""+Z.key),Z)ot.call(Z,it)&&it!=="key"&&it!=="__self"&&it!=="__source"&&(lt[it]=Z[it]);var ht=arguments.length-2;if(ht===1)lt.children=ft;else if(1<ht){for(var jt=Array(ht),Lt=0;Lt<ht;Lt++)jt[Lt]=arguments[Lt+2];lt.children=jt}if(k&&k.defaultProps)for(it in ht=k.defaultProps,ht)lt[it]===void 0&&(lt[it]=ht[it]);return pt(k,st,lt)},Jt.createRef=function(){return{current:null}},Jt.forwardRef=function(k){return{$$typeof:x,render:k}},Jt.isValidElement=wt,Jt.lazy=function(k){return{$$typeof:b,_payload:{_status:-1,_result:k},_init:xt}},Jt.memo=function(k,Z){return{$$typeof:d,type:k,compare:Z===void 0?null:Z}},Jt.startTransition=function(k){var Z=F.T,ft={};F.T=ft;try{var it=k(),lt=F.S;lt!==null&&lt(ft,it),typeof it=="object"&&it!==null&&typeof it.then=="function"&&it.then(V,Bt)}catch(st){Bt(st)}finally{Z!==null&&ft.types!==null&&(Z.types=ft.types),F.T=Z}},Jt.unstable_useCacheRefresh=function(){return F.H.useCacheRefresh()},Jt.use=function(k){return F.H.use(k)},Jt.useActionState=function(k,Z,ft){return F.H.useActionState(k,Z,ft)},Jt.useCallback=function(k,Z){return F.H.useCallback(k,Z)},Jt.useContext=function(k){return F.H.useContext(k)},Jt.useDebugValue=function(){},Jt.useDeferredValue=function(k,Z){return F.H.useDeferredValue(k,Z)},Jt.useEffect=function(k,Z){return F.H.useEffect(k,Z)},Jt.useEffectEvent=function(k){return F.H.useEffectEvent(k)},Jt.useId=function(){return F.H.useId()},Jt.useImperativeHandle=function(k,Z,ft){return F.H.useImperativeHandle(k,Z,ft)},Jt.useInsertionEffect=function(k,Z){return F.H.useInsertionEffect(k,Z)},Jt.useLayoutEffect=function(k,Z){return F.H.useLayoutEffect(k,Z)},Jt.useMemo=function(k,Z){return F.H.useMemo(k,Z)},Jt.useOptimistic=function(k,Z){return F.H.useOptimistic(k,Z)},Jt.useReducer=function(k,Z,ft){return F.H.useReducer(k,Z,ft)},Jt.useRef=function(k){return F.H.useRef(k)},Jt.useState=function(k){return F.H.useState(k)},Jt.useSyncExternalStore=function(k,Z,ft){return F.H.useSyncExternalStore(k,Z,ft)},Jt.useTransition=function(){return F.H.useTransition()},Jt.version="19.2.0",Jt}var Ep;function Uc(){return Ep||(Ep=1,fc.exports=Ah()),fc.exports}var z=Uc();const Mh=vh(z);var pc={exports:{}},So={},hc={exports:{}},mc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Up;function Sh(){return Up||(Up=1,(function(s){function r(q,_){var xt=q.length;q.push(_);t:for(;0<xt;){var Bt=xt-1>>>1,kt=q[Bt];if(0<h(kt,_))q[Bt]=_,q[xt]=kt,xt=Bt;else break t}}function u(q){return q.length===0?null:q[0]}function l(q){if(q.length===0)return null;var _=q[0],xt=q.pop();if(xt!==_){q[0]=xt;t:for(var Bt=0,kt=q.length,k=kt>>>1;Bt<k;){var Z=2*(Bt+1)-1,ft=q[Z],it=Z+1,lt=q[it];if(0>h(ft,xt))it<kt&&0>h(lt,ft)?(q[Bt]=lt,q[it]=xt,Bt=it):(q[Bt]=ft,q[Z]=xt,Bt=Z);else if(it<kt&&0>h(lt,xt))q[Bt]=lt,q[it]=xt,Bt=it;else break t}}return _}function h(q,_){var xt=q.sortIndex-_.sortIndex;return xt!==0?xt:q.id-_.id}if(s.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var m=performance;s.unstable_now=function(){return m.now()}}else{var v=Date,x=v.now();s.unstable_now=function(){return v.now()-x}}var g=[],d=[],b=1,f=null,E=3,C=!1,U=!1,M=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,j=typeof clearTimeout=="function"?clearTimeout:null,H=typeof setImmediate<"u"?setImmediate:null;function D(q){for(var _=u(d);_!==null;){if(_.callback===null)l(d);else if(_.startTime<=q)l(d),_.sortIndex=_.expirationTime,r(g,_);else break;_=u(d)}}function W(q){if(M=!1,D(q),!U)if(u(g)!==null)U=!0,V||(V=!0,gt());else{var _=u(d);_!==null&&St(W,_.startTime-q)}}var V=!1,F=-1,ot=5,pt=-1;function yt(){return y?!0:!(s.unstable_now()-pt<ot)}function wt(){if(y=!1,V){var q=s.unstable_now();pt=q;var _=!0;try{t:{U=!1,M&&(M=!1,j(F),F=-1),C=!0;var xt=E;try{e:{for(D(q),f=u(g);f!==null&&!(f.expirationTime>q&&yt());){var Bt=f.callback;if(typeof Bt=="function"){f.callback=null,E=f.priorityLevel;var kt=Bt(f.expirationTime<=q);if(q=s.unstable_now(),typeof kt=="function"){f.callback=kt,D(q),_=!0;break e}f===u(g)&&l(g),D(q)}else l(g);f=u(g)}if(f!==null)_=!0;else{var k=u(d);k!==null&&St(W,k.startTime-q),_=!1}}break t}finally{f=null,E=xt,C=!1}_=void 0}}finally{_?gt():V=!1}}}var gt;if(typeof H=="function")gt=function(){H(wt)};else if(typeof MessageChannel<"u"){var Et=new MessageChannel,mt=Et.port2;Et.port1.onmessage=wt,gt=function(){mt.postMessage(null)}}else gt=function(){S(wt,0)};function St(q,_){F=S(function(){q(s.unstable_now())},_)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(q){q.callback=null},s.unstable_forceFrameRate=function(q){0>q||125<q?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):ot=0<q?Math.floor(1e3/q):5},s.unstable_getCurrentPriorityLevel=function(){return E},s.unstable_next=function(q){switch(E){case 1:case 2:case 3:var _=3;break;default:_=E}var xt=E;E=_;try{return q()}finally{E=xt}},s.unstable_requestPaint=function(){y=!0},s.unstable_runWithPriority=function(q,_){switch(q){case 1:case 2:case 3:case 4:case 5:break;default:q=3}var xt=E;E=q;try{return _()}finally{E=xt}},s.unstable_scheduleCallback=function(q,_,xt){var Bt=s.unstable_now();switch(typeof xt=="object"&&xt!==null?(xt=xt.delay,xt=typeof xt=="number"&&0<xt?Bt+xt:Bt):xt=Bt,q){case 1:var kt=-1;break;case 2:kt=250;break;case 5:kt=1073741823;break;case 4:kt=1e4;break;default:kt=5e3}return kt=xt+kt,q={id:b++,callback:_,priorityLevel:q,startTime:xt,expirationTime:kt,sortIndex:-1},xt>Bt?(q.sortIndex=xt,r(d,q),u(g)===null&&q===u(d)&&(M?(j(F),F=-1):M=!0,St(W,xt-Bt))):(q.sortIndex=kt,r(g,q),U||C||(U=!0,V||(V=!0,gt()))),q},s.unstable_shouldYield=yt,s.unstable_wrapCallback=function(q){var _=E;return function(){var xt=E;E=_;try{return q.apply(this,arguments)}finally{E=xt}}}})(mc)),mc}var Tp;function kh(){return Tp||(Tp=1,hc.exports=Sh()),hc.exports}var gc={exports:{}},Re={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var zp;function Eh(){if(zp)return Re;zp=1;var s=Uc();function r(g){var d="https://react.dev/errors/"+g;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var b=2;b<arguments.length;b++)d+="&args[]="+encodeURIComponent(arguments[b])}return"Minified React error #"+g+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(){}var l={d:{f:u,r:function(){throw Error(r(522))},D:u,C:u,L:u,m:u,X:u,S:u,M:u},p:0,findDOMNode:null},h=Symbol.for("react.portal");function m(g,d,b){var f=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:h,key:f==null?null:""+f,children:g,containerInfo:d,implementation:b}}var v=s.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function x(g,d){if(g==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return Re.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=l,Re.createPortal=function(g,d){var b=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(r(299));return m(g,d,null,b)},Re.flushSync=function(g){var d=v.T,b=l.p;try{if(v.T=null,l.p=2,g)return g()}finally{v.T=d,l.p=b,l.d.f()}},Re.preconnect=function(g,d){typeof g=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,l.d.C(g,d))},Re.prefetchDNS=function(g){typeof g=="string"&&l.d.D(g)},Re.preinit=function(g,d){if(typeof g=="string"&&d&&typeof d.as=="string"){var b=d.as,f=x(b,d.crossOrigin),E=typeof d.integrity=="string"?d.integrity:void 0,C=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;b==="style"?l.d.S(g,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:f,integrity:E,fetchPriority:C}):b==="script"&&l.d.X(g,{crossOrigin:f,integrity:E,fetchPriority:C,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},Re.preinitModule=function(g,d){if(typeof g=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var b=x(d.as,d.crossOrigin);l.d.M(g,{crossOrigin:b,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0})}}else d==null&&l.d.M(g)},Re.preload=function(g,d){if(typeof g=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var b=d.as,f=x(b,d.crossOrigin);l.d.L(g,b,{crossOrigin:f,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},Re.preloadModule=function(g,d){if(typeof g=="string")if(d){var b=x(d.as,d.crossOrigin);l.d.m(g,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:b,integrity:typeof d.integrity=="string"?d.integrity:void 0})}else l.d.m(g)},Re.requestFormReset=function(g){l.d.r(g)},Re.unstable_batchedUpdates=function(g,d){return g(d)},Re.useFormState=function(g,d,b){return v.H.useFormState(g,d,b)},Re.useFormStatus=function(){return v.H.useHostTransitionStatus()},Re.version="19.2.0",Re}var Cp;function Jp(){if(Cp)return gc.exports;Cp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(r){console.error(r)}}return s(),gc.exports=Eh(),gc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Bp;function Uh(){if(Bp)return So;Bp=1;var s=kh(),r=Uc(),u=Jp();function l(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function h(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function m(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,(e.flags&4098)!==0&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function v(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function x(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function g(t){if(m(t)!==t)throw Error(l(188))}function d(t){var e=t.alternate;if(!e){if(e=m(t),e===null)throw Error(l(188));return e!==t?null:t}for(var n=t,a=e;;){var i=n.return;if(i===null)break;var o=i.alternate;if(o===null){if(a=i.return,a!==null){n=a;continue}break}if(i.child===o.child){for(o=i.child;o;){if(o===n)return g(i),t;if(o===a)return g(i),e;o=o.sibling}throw Error(l(188))}if(n.return!==a.return)n=i,a=o;else{for(var c=!1,p=i.child;p;){if(p===n){c=!0,n=i,a=o;break}if(p===a){c=!0,a=i,n=o;break}p=p.sibling}if(!c){for(p=o.child;p;){if(p===n){c=!0,n=o,a=i;break}if(p===a){c=!0,a=o,n=i;break}p=p.sibling}if(!c)throw Error(l(189))}}if(n.alternate!==a)throw Error(l(190))}if(n.tag!==3)throw Error(l(188));return n.stateNode.current===n?t:e}function b(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=b(t),e!==null)return e;t=t.sibling}return null}var f=Object.assign,E=Symbol.for("react.element"),C=Symbol.for("react.transitional.element"),U=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),y=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),j=Symbol.for("react.consumer"),H=Symbol.for("react.context"),D=Symbol.for("react.forward_ref"),W=Symbol.for("react.suspense"),V=Symbol.for("react.suspense_list"),F=Symbol.for("react.memo"),ot=Symbol.for("react.lazy"),pt=Symbol.for("react.activity"),yt=Symbol.for("react.memo_cache_sentinel"),wt=Symbol.iterator;function gt(t){return t===null||typeof t!="object"?null:(t=wt&&t[wt]||t["@@iterator"],typeof t=="function"?t:null)}var Et=Symbol.for("react.client.reference");function mt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Et?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case M:return"Fragment";case S:return"Profiler";case y:return"StrictMode";case W:return"Suspense";case V:return"SuspenseList";case pt:return"Activity"}if(typeof t=="object")switch(t.$$typeof){case U:return"Portal";case H:return t.displayName||"Context";case j:return(t._context.displayName||"Context")+".Consumer";case D:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case F:return e=t.displayName||null,e!==null?e:mt(t.type)||"Memo";case ot:e=t._payload,t=t._init;try{return mt(t(e))}catch{}}return null}var St=Array.isArray,q=r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_=u.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,xt={pending:!1,data:null,method:null,action:null},Bt=[],kt=-1;function k(t){return{current:t}}function Z(t){0>kt||(t.current=Bt[kt],Bt[kt]=null,kt--)}function ft(t,e){kt++,Bt[kt]=t.current,t.current=e}var it=k(null),lt=k(null),st=k(null),ht=k(null);function jt(t,e){switch(ft(st,e),ft(lt,t),ft(it,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?Qf(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=Qf(e),t=Kf(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Z(it),ft(it,t)}function Lt(){Z(it),Z(lt),Z(st)}function Zt(t){t.memoizedState!==null&&ft(ht,t);var e=it.current,n=Kf(e,t.type);e!==n&&(ft(lt,t),ft(it,n))}function Vt(t){lt.current===t&&(Z(it),Z(lt)),ht.current===t&&(Z(ht),vo._currentValue=xt)}var Ut,ut;function bt(t){if(Ut===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Ut=e&&e[1]||"",ut=-1<n.stack.indexOf(`
    at`)?" (<anonymous>)":-1<n.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ut+t+ut}var Rt=!1;function Ct(t,e){if(!t||Rt)return"";Rt=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var a={DetermineComponentFrameRoot:function(){try{if(e){var ct=function(){throw Error()};if(Object.defineProperty(ct.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ct,[])}catch(P){var J=P}Reflect.construct(t,[],ct)}else{try{ct.call()}catch(P){J=P}t.call(ct.prototype)}}else{try{throw Error()}catch(P){J=P}(ct=t())&&typeof ct.catch=="function"&&ct.catch(function(){})}}catch(P){if(P&&J&&typeof P.stack=="string")return[P.stack,J.stack]}return[null,null]}};a.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var i=Object.getOwnPropertyDescriptor(a.DetermineComponentFrameRoot,"name");i&&i.configurable&&Object.defineProperty(a.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=a.DetermineComponentFrameRoot(),c=o[0],p=o[1];if(c&&p){var B=c.split(`
`),X=p.split(`
`);for(i=a=0;a<B.length&&!B[a].includes("DetermineComponentFrameRoot");)a++;for(;i<X.length&&!X[i].includes("DetermineComponentFrameRoot");)i++;if(a===B.length||i===X.length)for(a=B.length-1,i=X.length-1;1<=a&&0<=i&&B[a]!==X[i];)i--;for(;1<=a&&0<=i;a--,i--)if(B[a]!==X[i]){if(a!==1||i!==1)do if(a--,i--,0>i||B[a]!==X[i]){var nt=`
`+B[a].replace(" at new "," at ");return t.displayName&&nt.includes("<anonymous>")&&(nt=nt.replace("<anonymous>",t.displayName)),nt}while(1<=a&&0<=i);break}}}finally{Rt=!1,Error.prepareStackTrace=n}return(n=t?t.displayName||t.name:"")?bt(n):""}function Gt(t,e){switch(t.tag){case 26:case 27:case 5:return bt(t.type);case 16:return bt("Lazy");case 13:return t.child!==e&&e!==null?bt("Suspense Fallback"):bt("Suspense");case 19:return bt("SuspenseList");case 0:case 15:return Ct(t.type,!1);case 11:return Ct(t.type.render,!1);case 1:return Ct(t.type,!0);case 31:return bt("Activity");default:return""}}function Qt(t){try{var e="",n=null;do e+=Gt(t,n),n=t,t=t.return;while(t);return e}catch(a){return`
Error generating stack: `+a.message+`
`+a.stack}}var Nt=Object.prototype.hasOwnProperty,et=s.unstable_scheduleCallback,dt=s.unstable_cancelCallback,w=s.unstable_shouldYield,tt=s.unstable_requestPaint,A=s.unstable_now,N=s.unstable_getCurrentPriorityLevel,Q=s.unstable_ImmediatePriority,K=s.unstable_UserBlockingPriority,at=s.unstable_NormalPriority,T=s.unstable_LowPriority,I=s.unstable_IdlePriority,Y=s.log,$=s.unstable_setDisableYieldValue,At=null,Mt=null;function Tt(t){if(typeof Y=="function"&&$(t),Mt&&typeof Mt.setStrictMode=="function")try{Mt.setStrictMode(At,t)}catch{}}var vt=Math.clz32?Math.clz32:Yt,Dt=Math.log,Ht=Math.LN2;function Yt(t){return t>>>=0,t===0?32:31-(Dt(t)/Ht|0)|0}var zt=256,Kt=262144,ae=4194304;function le(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&261888;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function he(t,e,n){var a=t.pendingLanes;if(a===0)return 0;var i=0,o=t.suspendedLanes,c=t.pingedLanes;t=t.warmLanes;var p=a&134217727;return p!==0?(a=p&~o,a!==0?i=le(a):(c&=p,c!==0?i=le(c):n||(n=p&~t,n!==0&&(i=le(n))))):(p=a&~o,p!==0?i=le(p):c!==0?i=le(c):n||(n=a&~t,n!==0&&(i=le(n)))),i===0?0:e!==0&&e!==i&&(e&o)===0&&(o=i&-i,n=e&-e,o>=n||o===32&&(n&4194048)!==0)?e:i}function ee(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function qe(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ke(){var t=ae;return ae<<=1,(ae&62914560)===0&&(ae=4194304),t}function nn(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function yn(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function _l(t,e,n,a,i,o){var c=t.pendingLanes;t.pendingLanes=n,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=n,t.entangledLanes&=n,t.errorRecoveryDisabledLanes&=n,t.shellSuspendCounter=0;var p=t.entanglements,B=t.expirationTimes,X=t.hiddenUpdates;for(n=c&~n;0<n;){var nt=31-vt(n),ct=1<<nt;p[nt]=0,B[nt]=-1;var J=X[nt];if(J!==null)for(X[nt]=null,nt=0;nt<J.length;nt++){var P=J[nt];P!==null&&(P.lane&=-536870913)}n&=~ct}a!==0&&ji(t,a,0),o!==0&&i===0&&t.tag!==0&&(t.suspendedLanes|=o&~(c&~e))}function ji(t,e,n){t.pendingLanes|=e,t.suspendedLanes&=~e;var a=31-vt(e);t.entangledLanes|=e,t.entanglements[a]=t.entanglements[a]|1073741824|n&261930}function Fa(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var a=31-vt(n),i=1<<a;i&e|t[a]&e&&(t[a]|=e),n&=~i}}function zc(t,e){var n=e&-e;return n=(n&42)!==0?1:ts(n),(n&(t.suspendedLanes|e))!==0?0:n}function ts(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function es(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function Cc(){var t=_.p;return t!==0?t:(t=window.event,t===void 0?32:gp(t.type))}function Bc(t,e){var n=_.p;try{return _.p=t,e()}finally{_.p=n}}var Wn=Math.random().toString(36).slice(2),Ce="__reactFiber$"+Wn,Ze="__reactProps$"+Wn,Ga="__reactContainer$"+Wn,ns="__reactEvents$"+Wn,r0="__reactListeners$"+Wn,c0="__reactHandles$"+Wn,jc="__reactResources$"+Wn,Di="__reactMarker$"+Wn;function as(t){delete t[Ce],delete t[Ze],delete t[ns],delete t[r0],delete t[c0]}function Xa(t){var e=t[Ce];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Ga]||n[Ce]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=tp(t);t!==null;){if(n=t[Ce])return n;t=tp(t)}return e}t=n,n=t.parentNode}return null}function Qa(t){if(t=t[Ce]||t[Ga]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Li(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(l(33))}function Ka(t){var e=t[jc];return e||(e=t[jc]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function Te(t){t[Di]=!0}var Dc=new Set,Lc={};function wa(t,e){Ja(t,e),Ja(t+"Capture",e)}function Ja(t,e){for(Lc[t]=e,t=0;t<e.length;t++)Dc.add(e[t])}var u0=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Rc={},Hc={};function d0(t){return Nt.call(Hc,t)?!0:Nt.call(Rc,t)?!1:u0.test(t)?Hc[t]=!0:(Rc[t]=!0,!1)}function zo(t,e,n){if(d0(e))if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var a=e.toLowerCase().slice(0,5);if(a!=="data-"&&a!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,""+n)}}function Co(t,e,n){if(n===null)t.removeAttribute(e);else{switch(typeof n){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,""+n)}}function Tn(t,e,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttributeNS(e,n,""+a)}}function an(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function qc(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function f0(t,e,n){var a=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var i=a.get,o=a.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(c){n=""+c,o.call(this,c)}}),Object.defineProperty(t,e,{enumerable:a.enumerable}),{getValue:function(){return n},setValue:function(c){n=""+c},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function is(t){if(!t._valueTracker){var e=qc(t)?"checked":"value";t._valueTracker=f0(t,e,""+t[e])}}function Nc(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),a="";return t&&(a=qc(t)?t.checked?"true":"false":t.value),t=a,t!==n?(e.setValue(t),!0):!1}function Bo(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}var p0=/[\n"\\]/g;function on(t){return t.replace(p0,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function os(t,e,n,a,i,o,c,p){t.name="",c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?t.type=c:t.removeAttribute("type"),e!=null?c==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+an(e)):t.value!==""+an(e)&&(t.value=""+an(e)):c!=="submit"&&c!=="reset"||t.removeAttribute("value"),e!=null?ls(t,c,an(e)):n!=null?ls(t,c,an(n)):a!=null&&t.removeAttribute("value"),i==null&&o!=null&&(t.defaultChecked=!!o),i!=null&&(t.checked=i&&typeof i!="function"&&typeof i!="symbol"),p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.name=""+an(p):t.removeAttribute("name")}function Oc(t,e,n,a,i,o,c,p){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(t.type=o),e!=null||n!=null){if(!(o!=="submit"&&o!=="reset"||e!=null)){is(t);return}n=n!=null?""+an(n):"",e=e!=null?""+an(e):n,p||e===t.value||(t.value=e),t.defaultValue=e}a=a??i,a=typeof a!="function"&&typeof a!="symbol"&&!!a,t.checked=p?t.checked:!!a,t.defaultChecked=!!a,c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.name=c),is(t)}function ls(t,e,n){e==="number"&&Bo(t.ownerDocument)===t||t.defaultValue===""+n||(t.defaultValue=""+n)}function Ia(t,e,n,a){if(t=t.options,e){e={};for(var i=0;i<n.length;i++)e["$"+n[i]]=!0;for(n=0;n<t.length;n++)i=e.hasOwnProperty("$"+t[n].value),t[n].selected!==i&&(t[n].selected=i),i&&a&&(t[n].defaultSelected=!0)}else{for(n=""+an(n),e=null,i=0;i<t.length;i++){if(t[i].value===n){t[i].selected=!0,a&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function Zc(t,e,n){if(e!=null&&(e=""+an(e),e!==t.value&&(t.value=e),n==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=n!=null?""+an(n):""}function Vc(t,e,n,a){if(e==null){if(a!=null){if(n!=null)throw Error(l(92));if(St(a)){if(1<a.length)throw Error(l(93));a=a[0]}n=a}n==null&&(n=""),e=n}n=an(e),t.defaultValue=n,a=t.textContent,a===n&&a!==""&&a!==null&&(t.value=a),is(t)}function Wa(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var h0=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Yc(t,e,n){var a=e.indexOf("--")===0;n==null||typeof n=="boolean"||n===""?a?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":a?t.setProperty(e,n):typeof n!="number"||n===0||h0.has(e)?e==="float"?t.cssFloat=n:t[e]=(""+n).trim():t[e]=n+"px"}function Fc(t,e,n){if(e!=null&&typeof e!="object")throw Error(l(62));if(t=t.style,n!=null){for(var a in n)!n.hasOwnProperty(a)||e!=null&&e.hasOwnProperty(a)||(a.indexOf("--")===0?t.setProperty(a,""):a==="float"?t.cssFloat="":t[a]="");for(var i in e)a=e[i],e.hasOwnProperty(i)&&n[i]!==a&&Yc(t,i,a)}else for(var o in e)e.hasOwnProperty(o)&&Yc(t,o,e[o])}function ss(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var m0=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),g0=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function jo(t){return g0.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function zn(){}var rs=null;function cs(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Pa=null,$a=null;function Gc(t){var e=Qa(t);if(e&&(t=e.stateNode)){var n=t[Ze]||null;t:switch(t=e.stateNode,e.type){case"input":if(os(t,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll('input[name="'+on(""+e)+'"][type="radio"]'),e=0;e<n.length;e++){var a=n[e];if(a!==t&&a.form===t.form){var i=a[Ze]||null;if(!i)throw Error(l(90));os(a,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name)}}for(e=0;e<n.length;e++)a=n[e],a.form===t.form&&Nc(a)}break t;case"textarea":Zc(t,n.value,n.defaultValue);break t;case"select":e=n.value,e!=null&&Ia(t,!!n.multiple,e,!1)}}}var us=!1;function Xc(t,e,n){if(us)return t(e,n);us=!0;try{var a=t(e);return a}finally{if(us=!1,(Pa!==null||$a!==null)&&(vl(),Pa&&(e=Pa,t=$a,$a=Pa=null,Gc(e),t)))for(e=0;e<t.length;e++)Gc(t[e])}}function Ri(t,e){var n=t.stateNode;if(n===null)return null;var a=n[Ze]||null;if(a===null)return null;n=a[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(a=!a.disabled)||(t=t.type,a=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!a;break t;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(l(231,e,typeof n));return n}var Cn=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ds=!1;if(Cn)try{var Hi={};Object.defineProperty(Hi,"passive",{get:function(){ds=!0}}),window.addEventListener("test",Hi,Hi),window.removeEventListener("test",Hi,Hi)}catch{ds=!1}var Pn=null,fs=null,Do=null;function Qc(){if(Do)return Do;var t,e=fs,n=e.length,a,i="value"in Pn?Pn.value:Pn.textContent,o=i.length;for(t=0;t<n&&e[t]===i[t];t++);var c=n-t;for(a=1;a<=c&&e[n-a]===i[o-a];a++);return Do=i.slice(t,1<a?1-a:void 0)}function Lo(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Ro(){return!0}function Kc(){return!1}function Ve(t){function e(n,a,i,o,c){this._reactName=n,this._targetInst=i,this.type=a,this.nativeEvent=o,this.target=c,this.currentTarget=null;for(var p in t)t.hasOwnProperty(p)&&(n=t[p],this[p]=n?n(o):o[p]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Ro:Kc,this.isPropagationStopped=Kc,this}return f(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Ro)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Ro)},persist:function(){},isPersistent:Ro}),e}var Aa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ho=Ve(Aa),qi=f({},Aa,{view:0,detail:0}),b0=Ve(qi),ps,hs,Ni,qo=f({},qi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:gs,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ni&&(Ni&&t.type==="mousemove"?(ps=t.screenX-Ni.screenX,hs=t.screenY-Ni.screenY):hs=ps=0,Ni=t),ps)},movementY:function(t){return"movementY"in t?t.movementY:hs}}),Jc=Ve(qo),x0=f({},qo,{dataTransfer:0}),v0=Ve(x0),y0=f({},qi,{relatedTarget:0}),ms=Ve(y0),w0=f({},Aa,{animationName:0,elapsedTime:0,pseudoElement:0}),A0=Ve(w0),M0=f({},Aa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),S0=Ve(M0),k0=f({},Aa,{data:0}),Ic=Ve(k0),E0={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},U0={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},T0={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function z0(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=T0[t])?!!e[t]:!1}function gs(){return z0}var C0=f({},qi,{key:function(t){if(t.key){var e=E0[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Lo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?U0[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:gs,charCode:function(t){return t.type==="keypress"?Lo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Lo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),B0=Ve(C0),j0=f({},qo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Wc=Ve(j0),D0=f({},qi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:gs}),L0=Ve(D0),R0=f({},Aa,{propertyName:0,elapsedTime:0,pseudoElement:0}),H0=Ve(R0),q0=f({},qo,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),N0=Ve(q0),O0=f({},Aa,{newState:0,oldState:0}),Z0=Ve(O0),V0=[9,13,27,32],bs=Cn&&"CompositionEvent"in window,Oi=null;Cn&&"documentMode"in document&&(Oi=document.documentMode);var Y0=Cn&&"TextEvent"in window&&!Oi,Pc=Cn&&(!bs||Oi&&8<Oi&&11>=Oi),$c=" ",_c=!1;function tu(t,e){switch(t){case"keyup":return V0.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function eu(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var _a=!1;function F0(t,e){switch(t){case"compositionend":return eu(e);case"keypress":return e.which!==32?null:(_c=!0,$c);case"textInput":return t=e.data,t===$c&&_c?null:t;default:return null}}function G0(t,e){if(_a)return t==="compositionend"||!bs&&tu(t,e)?(t=Qc(),Do=fs=Pn=null,_a=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Pc&&e.locale!=="ko"?null:e.data;default:return null}}var X0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function nu(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!X0[t.type]:e==="textarea"}function au(t,e,n,a){Pa?$a?$a.push(a):$a=[a]:Pa=a,e=El(e,"onChange"),0<e.length&&(n=new Ho("onChange","change",null,n,a),t.push({event:n,listeners:e}))}var Zi=null,Vi=null;function Q0(t){Zf(t,0)}function No(t){var e=Li(t);if(Nc(e))return t}function iu(t,e){if(t==="change")return e}var ou=!1;if(Cn){var xs;if(Cn){var vs="oninput"in document;if(!vs){var lu=document.createElement("div");lu.setAttribute("oninput","return;"),vs=typeof lu.oninput=="function"}xs=vs}else xs=!1;ou=xs&&(!document.documentMode||9<document.documentMode)}function su(){Zi&&(Zi.detachEvent("onpropertychange",ru),Vi=Zi=null)}function ru(t){if(t.propertyName==="value"&&No(Vi)){var e=[];au(e,Vi,t,cs(t)),Xc(Q0,e)}}function K0(t,e,n){t==="focusin"?(su(),Zi=e,Vi=n,Zi.attachEvent("onpropertychange",ru)):t==="focusout"&&su()}function J0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return No(Vi)}function I0(t,e){if(t==="click")return No(e)}function W0(t,e){if(t==="input"||t==="change")return No(e)}function P0(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Je=typeof Object.is=="function"?Object.is:P0;function Yi(t,e){if(Je(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),a=Object.keys(e);if(n.length!==a.length)return!1;for(a=0;a<n.length;a++){var i=n[a];if(!Nt.call(e,i)||!Je(t[i],e[i]))return!1}return!0}function cu(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function uu(t,e){var n=cu(t);t=0;for(var a;n;){if(n.nodeType===3){if(a=t+n.textContent.length,t<=e&&a>=e)return{node:n,offset:e-t};t=a}t:{for(;n;){if(n.nextSibling){n=n.nextSibling;break t}n=n.parentNode}n=void 0}n=cu(n)}}function du(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?du(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function fu(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Bo(t.document);e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Bo(t.document)}return e}function ys(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var $0=Cn&&"documentMode"in document&&11>=document.documentMode,ti=null,ws=null,Fi=null,As=!1;function pu(t,e,n){var a=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;As||ti==null||ti!==Bo(a)||(a=ti,"selectionStart"in a&&ys(a)?a={start:a.selectionStart,end:a.selectionEnd}:(a=(a.ownerDocument&&a.ownerDocument.defaultView||window).getSelection(),a={anchorNode:a.anchorNode,anchorOffset:a.anchorOffset,focusNode:a.focusNode,focusOffset:a.focusOffset}),Fi&&Yi(Fi,a)||(Fi=a,a=El(ws,"onSelect"),0<a.length&&(e=new Ho("onSelect","select",null,e,n),t.push({event:e,listeners:a}),e.target=ti)))}function Ma(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ei={animationend:Ma("Animation","AnimationEnd"),animationiteration:Ma("Animation","AnimationIteration"),animationstart:Ma("Animation","AnimationStart"),transitionrun:Ma("Transition","TransitionRun"),transitionstart:Ma("Transition","TransitionStart"),transitioncancel:Ma("Transition","TransitionCancel"),transitionend:Ma("Transition","TransitionEnd")},Ms={},hu={};Cn&&(hu=document.createElement("div").style,"AnimationEvent"in window||(delete ei.animationend.animation,delete ei.animationiteration.animation,delete ei.animationstart.animation),"TransitionEvent"in window||delete ei.transitionend.transition);function Sa(t){if(Ms[t])return Ms[t];if(!ei[t])return t;var e=ei[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in hu)return Ms[t]=e[n];return t}var mu=Sa("animationend"),gu=Sa("animationiteration"),bu=Sa("animationstart"),_0=Sa("transitionrun"),t1=Sa("transitionstart"),e1=Sa("transitioncancel"),xu=Sa("transitionend"),vu=new Map,Ss="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Ss.push("scrollEnd");function bn(t,e){vu.set(t,e),wa(e,[t])}var Oo=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},ln=[],ni=0,ks=0;function Zo(){for(var t=ni,e=ks=ni=0;e<t;){var n=ln[e];ln[e++]=null;var a=ln[e];ln[e++]=null;var i=ln[e];ln[e++]=null;var o=ln[e];if(ln[e++]=null,a!==null&&i!==null){var c=a.pending;c===null?i.next=i:(i.next=c.next,c.next=i),a.pending=i}o!==0&&yu(n,i,o)}}function Vo(t,e,n,a){ln[ni++]=t,ln[ni++]=e,ln[ni++]=n,ln[ni++]=a,ks|=a,t.lanes|=a,t=t.alternate,t!==null&&(t.lanes|=a)}function Es(t,e,n,a){return Vo(t,e,n,a),Yo(t)}function ka(t,e){return Vo(t,null,null,e),Yo(t)}function yu(t,e,n){t.lanes|=n;var a=t.alternate;a!==null&&(a.lanes|=n);for(var i=!1,o=t.return;o!==null;)o.childLanes|=n,a=o.alternate,a!==null&&(a.childLanes|=n),o.tag===22&&(t=o.stateNode,t===null||t._visibility&1||(i=!0)),t=o,o=o.return;return t.tag===3?(o=t.stateNode,i&&e!==null&&(i=31-vt(n),t=o.hiddenUpdates,a=t[i],a===null?t[i]=[e]:a.push(e),e.lane=n|536870912),o):null}function Yo(t){if(50<fo)throw fo=0,Rr=null,Error(l(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var ai={};function n1(t,e,n,a){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=a,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ie(t,e,n,a){return new n1(t,e,n,a)}function Us(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Bn(t,e){var n=t.alternate;return n===null?(n=Ie(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&65011712,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n.refCleanup=t.refCleanup,n}function wu(t,e){t.flags&=65011714;var n=t.alternate;return n===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=n.childLanes,t.lanes=n.lanes,t.child=n.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=n.memoizedProps,t.memoizedState=n.memoizedState,t.updateQueue=n.updateQueue,t.type=n.type,e=n.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function Fo(t,e,n,a,i,o){var c=0;if(a=t,typeof t=="function")Us(t)&&(c=1);else if(typeof t=="string")c=sh(t,n,it.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(t){case pt:return t=Ie(31,n,e,i),t.elementType=pt,t.lanes=o,t;case M:return Ea(n.children,i,o,e);case y:c=8,i|=24;break;case S:return t=Ie(12,n,e,i|2),t.elementType=S,t.lanes=o,t;case W:return t=Ie(13,n,e,i),t.elementType=W,t.lanes=o,t;case V:return t=Ie(19,n,e,i),t.elementType=V,t.lanes=o,t;default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case H:c=10;break t;case j:c=9;break t;case D:c=11;break t;case F:c=14;break t;case ot:c=16,a=null;break t}c=29,n=Error(l(130,t===null?"null":typeof t,"")),a=null}return e=Ie(c,n,e,i),e.elementType=t,e.type=a,e.lanes=o,e}function Ea(t,e,n,a){return t=Ie(7,t,a,e),t.lanes=n,t}function Ts(t,e,n){return t=Ie(6,t,null,e),t.lanes=n,t}function Au(t){var e=Ie(18,null,null,0);return e.stateNode=t,e}function zs(t,e,n){return e=Ie(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var Mu=new WeakMap;function sn(t,e){if(typeof t=="object"&&t!==null){var n=Mu.get(t);return n!==void 0?n:(e={value:t,source:e,stack:Qt(e)},Mu.set(t,e),e)}return{value:t,source:e,stack:Qt(e)}}var ii=[],oi=0,Go=null,Gi=0,rn=[],cn=0,$n=null,wn=1,An="";function jn(t,e){ii[oi++]=Gi,ii[oi++]=Go,Go=t,Gi=e}function Su(t,e,n){rn[cn++]=wn,rn[cn++]=An,rn[cn++]=$n,$n=t;var a=wn;t=An;var i=32-vt(a)-1;a&=~(1<<i),n+=1;var o=32-vt(e)+i;if(30<o){var c=i-i%5;o=(a&(1<<c)-1).toString(32),a>>=c,i-=c,wn=1<<32-vt(e)+i|n<<i|a,An=o+t}else wn=1<<o|n<<i|a,An=t}function Cs(t){t.return!==null&&(jn(t,1),Su(t,1,0))}function Bs(t){for(;t===Go;)Go=ii[--oi],ii[oi]=null,Gi=ii[--oi],ii[oi]=null;for(;t===$n;)$n=rn[--cn],rn[cn]=null,An=rn[--cn],rn[cn]=null,wn=rn[--cn],rn[cn]=null}function ku(t,e){rn[cn++]=wn,rn[cn++]=An,rn[cn++]=$n,wn=e.id,An=e.overflow,$n=t}var Be=null,me=null,ne=!1,_n=null,un=!1,js=Error(l(519));function ta(t){var e=Error(l(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xi(sn(e,t)),js}function Eu(t){var e=t.stateNode,n=t.type,a=t.memoizedProps;switch(e[Ce]=t,e[Ze]=a,n){case"dialog":$t("cancel",e),$t("close",e);break;case"iframe":case"object":case"embed":$t("load",e);break;case"video":case"audio":for(n=0;n<ho.length;n++)$t(ho[n],e);break;case"source":$t("error",e);break;case"img":case"image":case"link":$t("error",e),$t("load",e);break;case"details":$t("toggle",e);break;case"input":$t("invalid",e),Oc(e,a.value,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name,!0);break;case"select":$t("invalid",e);break;case"textarea":$t("invalid",e),Vc(e,a.value,a.defaultValue,a.children)}n=a.children,typeof n!="string"&&typeof n!="number"&&typeof n!="bigint"||e.textContent===""+n||a.suppressHydrationWarning===!0||Gf(e.textContent,n)?(a.popover!=null&&($t("beforetoggle",e),$t("toggle",e)),a.onScroll!=null&&$t("scroll",e),a.onScrollEnd!=null&&$t("scrollend",e),a.onClick!=null&&(e.onclick=zn),e=!0):e=!1,e||ta(t,!0)}function Uu(t){for(Be=t.return;Be;)switch(Be.tag){case 5:case 31:case 13:un=!1;return;case 27:case 3:un=!0;return;default:Be=Be.return}}function li(t){if(t!==Be)return!1;if(!ne)return Uu(t),ne=!0,!1;var e=t.tag,n;if((n=e!==3&&e!==27)&&((n=e===5)&&(n=t.type,n=!(n!=="form"&&n!=="button")||Wr(t.type,t.memoizedProps)),n=!n),n&&me&&ta(t),Uu(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(l(317));me=_f(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(l(317));me=_f(t)}else e===27?(e=me,ha(t.type)?(t=ec,ec=null,me=t):me=e):me=Be?fn(t.stateNode.nextSibling):null;return!0}function Ua(){me=Be=null,ne=!1}function Ds(){var t=_n;return t!==null&&(Xe===null?Xe=t:Xe.push.apply(Xe,t),_n=null),t}function Xi(t){_n===null?_n=[t]:_n.push(t)}var Ls=k(null),Ta=null,Dn=null;function ea(t,e,n){ft(Ls,e._currentValue),e._currentValue=n}function Ln(t){t._currentValue=Ls.current,Z(Ls)}function Rs(t,e,n){for(;t!==null;){var a=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,a!==null&&(a.childLanes|=e)):a!==null&&(a.childLanes&e)!==e&&(a.childLanes|=e),t===n)break;t=t.return}}function Hs(t,e,n,a){var i=t.child;for(i!==null&&(i.return=t);i!==null;){var o=i.dependencies;if(o!==null){var c=i.child;o=o.firstContext;t:for(;o!==null;){var p=o;o=i;for(var B=0;B<e.length;B++)if(p.context===e[B]){o.lanes|=n,p=o.alternate,p!==null&&(p.lanes|=n),Rs(o.return,n,t),a||(c=null);break t}o=p.next}}else if(i.tag===18){if(c=i.return,c===null)throw Error(l(341));c.lanes|=n,o=c.alternate,o!==null&&(o.lanes|=n),Rs(c,n,t),c=null}else c=i.child;if(c!==null)c.return=i;else for(c=i;c!==null;){if(c===t){c=null;break}if(i=c.sibling,i!==null){i.return=c.return,c=i;break}c=c.return}i=c}}function si(t,e,n,a){t=null;for(var i=e,o=!1;i!==null;){if(!o){if((i.flags&524288)!==0)o=!0;else if((i.flags&262144)!==0)break}if(i.tag===10){var c=i.alternate;if(c===null)throw Error(l(387));if(c=c.memoizedProps,c!==null){var p=i.type;Je(i.pendingProps.value,c.value)||(t!==null?t.push(p):t=[p])}}else if(i===ht.current){if(c=i.alternate,c===null)throw Error(l(387));c.memoizedState.memoizedState!==i.memoizedState.memoizedState&&(t!==null?t.push(vo):t=[vo])}i=i.return}t!==null&&Hs(e,t,n,a),e.flags|=262144}function Xo(t){for(t=t.firstContext;t!==null;){if(!Je(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function za(t){Ta=t,Dn=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function je(t){return Tu(Ta,t)}function Qo(t,e){return Ta===null&&za(t),Tu(t,e)}function Tu(t,e){var n=e._currentValue;if(e={context:e,memoizedValue:n,next:null},Dn===null){if(t===null)throw Error(l(308));Dn=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else Dn=Dn.next=e;return n}var a1=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(n,a){t.push(a)}};this.abort=function(){e.aborted=!0,t.forEach(function(n){return n()})}},i1=s.unstable_scheduleCallback,o1=s.unstable_NormalPriority,Me={$$typeof:H,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function qs(){return{controller:new a1,data:new Map,refCount:0}}function Qi(t){t.refCount--,t.refCount===0&&i1(o1,function(){t.controller.abort()})}var Ki=null,Ns=0,ri=0,ci=null;function l1(t,e){if(Ki===null){var n=Ki=[];Ns=0,ri=Vr(),ci={status:"pending",value:void 0,then:function(a){n.push(a)}}}return Ns++,e.then(zu,zu),e}function zu(){if(--Ns===0&&Ki!==null){ci!==null&&(ci.status="fulfilled");var t=Ki;Ki=null,ri=0,ci=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function s1(t,e){var n=[],a={status:"pending",value:null,reason:null,then:function(i){n.push(i)}};return t.then(function(){a.status="fulfilled",a.value=e;for(var i=0;i<n.length;i++)(0,n[i])(e)},function(i){for(a.status="rejected",a.reason=i,i=0;i<n.length;i++)(0,n[i])(void 0)}),a}var Cu=q.S;q.S=function(t,e){hf=A(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&l1(t,e),Cu!==null&&Cu(t,e)};var Ca=k(null);function Os(){var t=Ca.current;return t!==null?t:pe.pooledCache}function Ko(t,e){e===null?ft(Ca,Ca.current):ft(Ca,e.pool)}function Bu(){var t=Os();return t===null?null:{parent:Me._currentValue,pool:t}}var ui=Error(l(460)),Zs=Error(l(474)),Jo=Error(l(542)),Io={then:function(){}};function ju(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Du(t,e,n){switch(n=t[n],n===void 0?t.push(e):n!==e&&(e.then(zn,zn),e=n),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Ru(t),t;default:if(typeof e.status=="string")e.then(zn,zn);else{if(t=pe,t!==null&&100<t.shellSuspendCounter)throw Error(l(482));t=e,t.status="pending",t.then(function(a){if(e.status==="pending"){var i=e;i.status="fulfilled",i.value=a}},function(a){if(e.status==="pending"){var i=e;i.status="rejected",i.reason=a}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Ru(t),t}throw ja=e,ui}}function Ba(t){try{var e=t._init;return e(t._payload)}catch(n){throw n!==null&&typeof n=="object"&&typeof n.then=="function"?(ja=n,ui):n}}var ja=null;function Lu(){if(ja===null)throw Error(l(459));var t=ja;return ja=null,t}function Ru(t){if(t===ui||t===Jo)throw Error(l(483))}var di=null,Ji=0;function Wo(t){var e=Ji;return Ji+=1,di===null&&(di=[]),Du(di,t,e)}function Ii(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Po(t,e){throw e.$$typeof===E?Error(l(525)):(t=Object.prototype.toString.call(e),Error(l(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Hu(t){function e(O,L){if(t){var G=O.deletions;G===null?(O.deletions=[L],O.flags|=16):G.push(L)}}function n(O,L){if(!t)return null;for(;L!==null;)e(O,L),L=L.sibling;return null}function a(O){for(var L=new Map;O!==null;)O.key!==null?L.set(O.key,O):L.set(O.index,O),O=O.sibling;return L}function i(O,L){return O=Bn(O,L),O.index=0,O.sibling=null,O}function o(O,L,G){return O.index=G,t?(G=O.alternate,G!==null?(G=G.index,G<L?(O.flags|=67108866,L):G):(O.flags|=67108866,L)):(O.flags|=1048576,L)}function c(O){return t&&O.alternate===null&&(O.flags|=67108866),O}function p(O,L,G,rt){return L===null||L.tag!==6?(L=Ts(G,O.mode,rt),L.return=O,L):(L=i(L,G),L.return=O,L)}function B(O,L,G,rt){var Ft=G.type;return Ft===M?nt(O,L,G.props.children,rt,G.key):L!==null&&(L.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===ot&&Ba(Ft)===L.type)?(L=i(L,G.props),Ii(L,G),L.return=O,L):(L=Fo(G.type,G.key,G.props,null,O.mode,rt),Ii(L,G),L.return=O,L)}function X(O,L,G,rt){return L===null||L.tag!==4||L.stateNode.containerInfo!==G.containerInfo||L.stateNode.implementation!==G.implementation?(L=zs(G,O.mode,rt),L.return=O,L):(L=i(L,G.children||[]),L.return=O,L)}function nt(O,L,G,rt,Ft){return L===null||L.tag!==7?(L=Ea(G,O.mode,rt,Ft),L.return=O,L):(L=i(L,G),L.return=O,L)}function ct(O,L,G){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return L=Ts(""+L,O.mode,G),L.return=O,L;if(typeof L=="object"&&L!==null){switch(L.$$typeof){case C:return G=Fo(L.type,L.key,L.props,null,O.mode,G),Ii(G,L),G.return=O,G;case U:return L=zs(L,O.mode,G),L.return=O,L;case ot:return L=Ba(L),ct(O,L,G)}if(St(L)||gt(L))return L=Ea(L,O.mode,G,null),L.return=O,L;if(typeof L.then=="function")return ct(O,Wo(L),G);if(L.$$typeof===H)return ct(O,Qo(O,L),G);Po(O,L)}return null}function J(O,L,G,rt){var Ft=L!==null?L.key:null;if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return Ft!==null?null:p(O,L,""+G,rt);if(typeof G=="object"&&G!==null){switch(G.$$typeof){case C:return G.key===Ft?B(O,L,G,rt):null;case U:return G.key===Ft?X(O,L,G,rt):null;case ot:return G=Ba(G),J(O,L,G,rt)}if(St(G)||gt(G))return Ft!==null?null:nt(O,L,G,rt,null);if(typeof G.then=="function")return J(O,L,Wo(G),rt);if(G.$$typeof===H)return J(O,L,Qo(O,G),rt);Po(O,G)}return null}function P(O,L,G,rt,Ft){if(typeof rt=="string"&&rt!==""||typeof rt=="number"||typeof rt=="bigint")return O=O.get(G)||null,p(L,O,""+rt,Ft);if(typeof rt=="object"&&rt!==null){switch(rt.$$typeof){case C:return O=O.get(rt.key===null?G:rt.key)||null,B(L,O,rt,Ft);case U:return O=O.get(rt.key===null?G:rt.key)||null,X(L,O,rt,Ft);case ot:return rt=Ba(rt),P(O,L,G,rt,Ft)}if(St(rt)||gt(rt))return O=O.get(G)||null,nt(L,O,rt,Ft,null);if(typeof rt.then=="function")return P(O,L,G,Wo(rt),Ft);if(rt.$$typeof===H)return P(O,L,G,Qo(L,rt),Ft);Po(L,rt)}return null}function qt(O,L,G,rt){for(var Ft=null,ie=null,Ot=L,Wt=L=0,te=null;Ot!==null&&Wt<G.length;Wt++){Ot.index>Wt?(te=Ot,Ot=null):te=Ot.sibling;var oe=J(O,Ot,G[Wt],rt);if(oe===null){Ot===null&&(Ot=te);break}t&&Ot&&oe.alternate===null&&e(O,Ot),L=o(oe,L,Wt),ie===null?Ft=oe:ie.sibling=oe,ie=oe,Ot=te}if(Wt===G.length)return n(O,Ot),ne&&jn(O,Wt),Ft;if(Ot===null){for(;Wt<G.length;Wt++)Ot=ct(O,G[Wt],rt),Ot!==null&&(L=o(Ot,L,Wt),ie===null?Ft=Ot:ie.sibling=Ot,ie=Ot);return ne&&jn(O,Wt),Ft}for(Ot=a(Ot);Wt<G.length;Wt++)te=P(Ot,O,Wt,G[Wt],rt),te!==null&&(t&&te.alternate!==null&&Ot.delete(te.key===null?Wt:te.key),L=o(te,L,Wt),ie===null?Ft=te:ie.sibling=te,ie=te);return t&&Ot.forEach(function(va){return e(O,va)}),ne&&jn(O,Wt),Ft}function Xt(O,L,G,rt){if(G==null)throw Error(l(151));for(var Ft=null,ie=null,Ot=L,Wt=L=0,te=null,oe=G.next();Ot!==null&&!oe.done;Wt++,oe=G.next()){Ot.index>Wt?(te=Ot,Ot=null):te=Ot.sibling;var va=J(O,Ot,oe.value,rt);if(va===null){Ot===null&&(Ot=te);break}t&&Ot&&va.alternate===null&&e(O,Ot),L=o(va,L,Wt),ie===null?Ft=va:ie.sibling=va,ie=va,Ot=te}if(oe.done)return n(O,Ot),ne&&jn(O,Wt),Ft;if(Ot===null){for(;!oe.done;Wt++,oe=G.next())oe=ct(O,oe.value,rt),oe!==null&&(L=o(oe,L,Wt),ie===null?Ft=oe:ie.sibling=oe,ie=oe);return ne&&jn(O,Wt),Ft}for(Ot=a(Ot);!oe.done;Wt++,oe=G.next())oe=P(Ot,O,Wt,oe.value,rt),oe!==null&&(t&&oe.alternate!==null&&Ot.delete(oe.key===null?Wt:oe.key),L=o(oe,L,Wt),ie===null?Ft=oe:ie.sibling=oe,ie=oe);return t&&Ot.forEach(function(xh){return e(O,xh)}),ne&&jn(O,Wt),Ft}function fe(O,L,G,rt){if(typeof G=="object"&&G!==null&&G.type===M&&G.key===null&&(G=G.props.children),typeof G=="object"&&G!==null){switch(G.$$typeof){case C:t:{for(var Ft=G.key;L!==null;){if(L.key===Ft){if(Ft=G.type,Ft===M){if(L.tag===7){n(O,L.sibling),rt=i(L,G.props.children),rt.return=O,O=rt;break t}}else if(L.elementType===Ft||typeof Ft=="object"&&Ft!==null&&Ft.$$typeof===ot&&Ba(Ft)===L.type){n(O,L.sibling),rt=i(L,G.props),Ii(rt,G),rt.return=O,O=rt;break t}n(O,L);break}else e(O,L);L=L.sibling}G.type===M?(rt=Ea(G.props.children,O.mode,rt,G.key),rt.return=O,O=rt):(rt=Fo(G.type,G.key,G.props,null,O.mode,rt),Ii(rt,G),rt.return=O,O=rt)}return c(O);case U:t:{for(Ft=G.key;L!==null;){if(L.key===Ft)if(L.tag===4&&L.stateNode.containerInfo===G.containerInfo&&L.stateNode.implementation===G.implementation){n(O,L.sibling),rt=i(L,G.children||[]),rt.return=O,O=rt;break t}else{n(O,L);break}else e(O,L);L=L.sibling}rt=zs(G,O.mode,rt),rt.return=O,O=rt}return c(O);case ot:return G=Ba(G),fe(O,L,G,rt)}if(St(G))return qt(O,L,G,rt);if(gt(G)){if(Ft=gt(G),typeof Ft!="function")throw Error(l(150));return G=Ft.call(G),Xt(O,L,G,rt)}if(typeof G.then=="function")return fe(O,L,Wo(G),rt);if(G.$$typeof===H)return fe(O,L,Qo(O,G),rt);Po(O,G)}return typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint"?(G=""+G,L!==null&&L.tag===6?(n(O,L.sibling),rt=i(L,G),rt.return=O,O=rt):(n(O,L),rt=Ts(G,O.mode,rt),rt.return=O,O=rt),c(O)):n(O,L)}return function(O,L,G,rt){try{Ji=0;var Ft=fe(O,L,G,rt);return di=null,Ft}catch(Ot){if(Ot===ui||Ot===Jo)throw Ot;var ie=Ie(29,Ot,null,O.mode);return ie.lanes=rt,ie.return=O,ie}finally{}}}var Da=Hu(!0),qu=Hu(!1),na=!1;function Vs(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ys(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function aa(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function ia(t,e,n){var a=t.updateQueue;if(a===null)return null;if(a=a.shared,(se&2)!==0){var i=a.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),a.pending=e,e=Yo(t),yu(t,null,n),e}return Vo(t,a,e,n),Yo(t)}function Wi(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194048)!==0)){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,Fa(t,n)}}function Fs(t,e){var n=t.updateQueue,a=t.alternate;if(a!==null&&(a=a.updateQueue,n===a)){var i=null,o=null;if(n=n.firstBaseUpdate,n!==null){do{var c={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};o===null?i=o=c:o=o.next=c,n=n.next}while(n!==null);o===null?i=o=e:o=o.next=e}else i=o=e;n={baseState:a.baseState,firstBaseUpdate:i,lastBaseUpdate:o,shared:a.shared,callbacks:a.callbacks},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}var Gs=!1;function Pi(){if(Gs){var t=ci;if(t!==null)throw t}}function $i(t,e,n,a){Gs=!1;var i=t.updateQueue;na=!1;var o=i.firstBaseUpdate,c=i.lastBaseUpdate,p=i.shared.pending;if(p!==null){i.shared.pending=null;var B=p,X=B.next;B.next=null,c===null?o=X:c.next=X,c=B;var nt=t.alternate;nt!==null&&(nt=nt.updateQueue,p=nt.lastBaseUpdate,p!==c&&(p===null?nt.firstBaseUpdate=X:p.next=X,nt.lastBaseUpdate=B))}if(o!==null){var ct=i.baseState;c=0,nt=X=B=null,p=o;do{var J=p.lane&-536870913,P=J!==p.lane;if(P?(_t&J)===J:(a&J)===J){J!==0&&J===ri&&(Gs=!0),nt!==null&&(nt=nt.next={lane:0,tag:p.tag,payload:p.payload,callback:null,next:null});t:{var qt=t,Xt=p;J=e;var fe=n;switch(Xt.tag){case 1:if(qt=Xt.payload,typeof qt=="function"){ct=qt.call(fe,ct,J);break t}ct=qt;break t;case 3:qt.flags=qt.flags&-65537|128;case 0:if(qt=Xt.payload,J=typeof qt=="function"?qt.call(fe,ct,J):qt,J==null)break t;ct=f({},ct,J);break t;case 2:na=!0}}J=p.callback,J!==null&&(t.flags|=64,P&&(t.flags|=8192),P=i.callbacks,P===null?i.callbacks=[J]:P.push(J))}else P={lane:J,tag:p.tag,payload:p.payload,callback:p.callback,next:null},nt===null?(X=nt=P,B=ct):nt=nt.next=P,c|=J;if(p=p.next,p===null){if(p=i.shared.pending,p===null)break;P=p,p=P.next,P.next=null,i.lastBaseUpdate=P,i.shared.pending=null}}while(!0);nt===null&&(B=ct),i.baseState=B,i.firstBaseUpdate=X,i.lastBaseUpdate=nt,o===null&&(i.shared.lanes=0),ca|=c,t.lanes=c,t.memoizedState=ct}}function Nu(t,e){if(typeof t!="function")throw Error(l(191,t));t.call(e)}function Ou(t,e){var n=t.callbacks;if(n!==null)for(t.callbacks=null,t=0;t<n.length;t++)Nu(n[t],e)}var fi=k(null),$o=k(0);function Zu(t,e){t=Fn,ft($o,t),ft(fi,e),Fn=t|e.baseLanes}function Xs(){ft($o,Fn),ft(fi,fi.current)}function Qs(){Fn=$o.current,Z(fi),Z($o)}var We=k(null),dn=null;function oa(t){var e=t.alternate;ft(ye,ye.current&1),ft(We,t),dn===null&&(e===null||fi.current!==null||e.memoizedState!==null)&&(dn=t)}function Ks(t){ft(ye,ye.current),ft(We,t),dn===null&&(dn=t)}function Vu(t){t.tag===22?(ft(ye,ye.current),ft(We,t),dn===null&&(dn=t)):la()}function la(){ft(ye,ye.current),ft(We,We.current)}function Pe(t){Z(We),dn===t&&(dn=null),Z(ye)}var ye=k(0);function _o(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||_r(n)||tc(n)))return e}else if(e.tag===19&&(e.memoizedProps.revealOrder==="forwards"||e.memoizedProps.revealOrder==="backwards"||e.memoizedProps.revealOrder==="unstable_legacy-backwards"||e.memoizedProps.revealOrder==="together")){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Rn=0,It=null,ue=null,Se=null,tl=!1,pi=!1,La=!1,el=0,_i=0,hi=null,r1=0;function xe(){throw Error(l(321))}function Js(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Je(t[n],e[n]))return!1;return!0}function Is(t,e,n,a,i,o){return Rn=o,It=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,q.H=t===null||t.memoizedState===null?Sd:ur,La=!1,o=n(a,i),La=!1,pi&&(o=Fu(e,n,a,i)),Yu(t),o}function Yu(t){q.H=no;var e=ue!==null&&ue.next!==null;if(Rn=0,Se=ue=It=null,tl=!1,_i=0,hi=null,e)throw Error(l(300));t===null||ke||(t=t.dependencies,t!==null&&Xo(t)&&(ke=!0))}function Fu(t,e,n,a){It=t;var i=0;do{if(pi&&(hi=null),_i=0,pi=!1,25<=i)throw Error(l(301));if(i+=1,Se=ue=null,t.updateQueue!=null){var o=t.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}q.H=kd,o=e(n,a)}while(pi);return o}function c1(){var t=q.H,e=t.useState()[0];return e=typeof e.then=="function"?to(e):e,t=t.useState()[0],(ue!==null?ue.memoizedState:null)!==t&&(It.flags|=1024),e}function Ws(){var t=el!==0;return el=0,t}function Ps(t,e,n){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~n}function $s(t){if(tl){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}tl=!1}Rn=0,Se=ue=It=null,pi=!1,_i=el=0,hi=null}function Ne(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Se===null?It.memoizedState=Se=t:Se=Se.next=t,Se}function we(){if(ue===null){var t=It.alternate;t=t!==null?t.memoizedState:null}else t=ue.next;var e=Se===null?It.memoizedState:Se.next;if(e!==null)Se=e,ue=t;else{if(t===null)throw It.alternate===null?Error(l(467)):Error(l(310));ue=t,t={memoizedState:ue.memoizedState,baseState:ue.baseState,baseQueue:ue.baseQueue,queue:ue.queue,next:null},Se===null?It.memoizedState=Se=t:Se=Se.next=t}return Se}function nl(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function to(t){var e=_i;return _i+=1,hi===null&&(hi=[]),t=Du(hi,t,e),e=It,(Se===null?e.memoizedState:Se.next)===null&&(e=e.alternate,q.H=e===null||e.memoizedState===null?Sd:ur),t}function al(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return to(t);if(t.$$typeof===H)return je(t)}throw Error(l(438,String(t)))}function _s(t){var e=null,n=It.updateQueue;if(n!==null&&(e=n.memoCache),e==null){var a=It.alternate;a!==null&&(a=a.updateQueue,a!==null&&(a=a.memoCache,a!=null&&(e={data:a.data.map(function(i){return i.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),n===null&&(n=nl(),It.updateQueue=n),n.memoCache=e,n=e.data[e.index],n===void 0)for(n=e.data[e.index]=Array(t),a=0;a<t;a++)n[a]=yt;return e.index++,n}function Hn(t,e){return typeof e=="function"?e(t):e}function il(t){var e=we();return tr(e,ue,t)}function tr(t,e,n){var a=t.queue;if(a===null)throw Error(l(311));a.lastRenderedReducer=n;var i=t.baseQueue,o=a.pending;if(o!==null){if(i!==null){var c=i.next;i.next=o.next,o.next=c}e.baseQueue=i=o,a.pending=null}if(o=t.baseState,i===null)t.memoizedState=o;else{e=i.next;var p=c=null,B=null,X=e,nt=!1;do{var ct=X.lane&-536870913;if(ct!==X.lane?(_t&ct)===ct:(Rn&ct)===ct){var J=X.revertLane;if(J===0)B!==null&&(B=B.next={lane:0,revertLane:0,gesture:null,action:X.action,hasEagerState:X.hasEagerState,eagerState:X.eagerState,next:null}),ct===ri&&(nt=!0);else if((Rn&J)===J){X=X.next,J===ri&&(nt=!0);continue}else ct={lane:0,revertLane:X.revertLane,gesture:null,action:X.action,hasEagerState:X.hasEagerState,eagerState:X.eagerState,next:null},B===null?(p=B=ct,c=o):B=B.next=ct,It.lanes|=J,ca|=J;ct=X.action,La&&n(o,ct),o=X.hasEagerState?X.eagerState:n(o,ct)}else J={lane:ct,revertLane:X.revertLane,gesture:X.gesture,action:X.action,hasEagerState:X.hasEagerState,eagerState:X.eagerState,next:null},B===null?(p=B=J,c=o):B=B.next=J,It.lanes|=ct,ca|=ct;X=X.next}while(X!==null&&X!==e);if(B===null?c=o:B.next=p,!Je(o,t.memoizedState)&&(ke=!0,nt&&(n=ci,n!==null)))throw n;t.memoizedState=o,t.baseState=c,t.baseQueue=B,a.lastRenderedState=o}return i===null&&(a.lanes=0),[t.memoizedState,a.dispatch]}function er(t){var e=we(),n=e.queue;if(n===null)throw Error(l(311));n.lastRenderedReducer=t;var a=n.dispatch,i=n.pending,o=e.memoizedState;if(i!==null){n.pending=null;var c=i=i.next;do o=t(o,c.action),c=c.next;while(c!==i);Je(o,e.memoizedState)||(ke=!0),e.memoizedState=o,e.baseQueue===null&&(e.baseState=o),n.lastRenderedState=o}return[o,a]}function Gu(t,e,n){var a=It,i=we(),o=ne;if(o){if(n===void 0)throw Error(l(407));n=n()}else n=e();var c=!Je((ue||i).memoizedState,n);if(c&&(i.memoizedState=n,ke=!0),i=i.queue,ir(Ku.bind(null,a,i,t),[t]),i.getSnapshot!==e||c||Se!==null&&Se.memoizedState.tag&1){if(a.flags|=2048,mi(9,{destroy:void 0},Qu.bind(null,a,i,n,e),null),pe===null)throw Error(l(349));o||(Rn&127)!==0||Xu(a,e,n)}return n}function Xu(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=It.updateQueue,e===null?(e=nl(),It.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Qu(t,e,n,a){e.value=n,e.getSnapshot=a,Ju(e)&&Iu(t)}function Ku(t,e,n){return n(function(){Ju(e)&&Iu(t)})}function Ju(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Je(t,n)}catch{return!0}}function Iu(t){var e=ka(t,2);e!==null&&Qe(e,t,2)}function nr(t){var e=Ne();if(typeof t=="function"){var n=t;if(t=n(),La){Tt(!0);try{n()}finally{Tt(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hn,lastRenderedState:t},e}function Wu(t,e,n,a){return t.baseState=n,tr(t,ue,typeof a=="function"?a:Hn)}function u1(t,e,n,a,i){if(sl(t))throw Error(l(485));if(t=e.action,t!==null){var o={payload:i,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(c){o.listeners.push(c)}};q.T!==null?n(!0):o.isTransition=!1,a(o),n=e.pending,n===null?(o.next=e.pending=o,Pu(e,o)):(o.next=n.next,e.pending=n.next=o)}}function Pu(t,e){var n=e.action,a=e.payload,i=t.state;if(e.isTransition){var o=q.T,c={};q.T=c;try{var p=n(i,a),B=q.S;B!==null&&B(c,p),$u(t,e,p)}catch(X){ar(t,e,X)}finally{o!==null&&c.types!==null&&(o.types=c.types),q.T=o}}else try{o=n(i,a),$u(t,e,o)}catch(X){ar(t,e,X)}}function $u(t,e,n){n!==null&&typeof n=="object"&&typeof n.then=="function"?n.then(function(a){_u(t,e,a)},function(a){return ar(t,e,a)}):_u(t,e,n)}function _u(t,e,n){e.status="fulfilled",e.value=n,td(e),t.state=n,e=t.pending,e!==null&&(n=e.next,n===e?t.pending=null:(n=n.next,e.next=n,Pu(t,n)))}function ar(t,e,n){var a=t.pending;if(t.pending=null,a!==null){a=a.next;do e.status="rejected",e.reason=n,td(e),e=e.next;while(e!==a)}t.action=null}function td(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function ed(t,e){return e}function nd(t,e){if(ne){var n=pe.formState;if(n!==null){t:{var a=It;if(ne){if(me){e:{for(var i=me,o=un;i.nodeType!==8;){if(!o){i=null;break e}if(i=fn(i.nextSibling),i===null){i=null;break e}}o=i.data,i=o==="F!"||o==="F"?i:null}if(i){me=fn(i.nextSibling),a=i.data==="F!";break t}}ta(a)}a=!1}a&&(e=n[0])}}return n=Ne(),n.memoizedState=n.baseState=e,a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ed,lastRenderedState:e},n.queue=a,n=wd.bind(null,It,a),a.dispatch=n,a=nr(!1),o=cr.bind(null,It,!1,a.queue),a=Ne(),i={state:e,dispatch:null,action:t,pending:null},a.queue=i,n=u1.bind(null,It,i,o,n),i.dispatch=n,a.memoizedState=t,[e,n,!1]}function ad(t){var e=we();return id(e,ue,t)}function id(t,e,n){if(e=tr(t,e,ed)[0],t=il(Hn)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var a=to(e)}catch(c){throw c===ui?Jo:c}else a=e;e=we();var i=e.queue,o=i.dispatch;return n!==e.memoizedState&&(It.flags|=2048,mi(9,{destroy:void 0},d1.bind(null,i,n),null)),[a,o,t]}function d1(t,e){t.action=e}function od(t){var e=we(),n=ue;if(n!==null)return id(e,n,t);we(),e=e.memoizedState,n=we();var a=n.queue.dispatch;return n.memoizedState=t,[e,a,!1]}function mi(t,e,n,a){return t={tag:t,create:n,deps:a,inst:e,next:null},e=It.updateQueue,e===null&&(e=nl(),It.updateQueue=e),n=e.lastEffect,n===null?e.lastEffect=t.next=t:(a=n.next,n.next=t,t.next=a,e.lastEffect=t),t}function ld(){return we().memoizedState}function ol(t,e,n,a){var i=Ne();It.flags|=t,i.memoizedState=mi(1|e,{destroy:void 0},n,a===void 0?null:a)}function ll(t,e,n,a){var i=we();a=a===void 0?null:a;var o=i.memoizedState.inst;ue!==null&&a!==null&&Js(a,ue.memoizedState.deps)?i.memoizedState=mi(e,o,n,a):(It.flags|=t,i.memoizedState=mi(1|e,o,n,a))}function sd(t,e){ol(8390656,8,t,e)}function ir(t,e){ll(2048,8,t,e)}function f1(t){It.flags|=4;var e=It.updateQueue;if(e===null)e=nl(),It.updateQueue=e,e.events=[t];else{var n=e.events;n===null?e.events=[t]:n.push(t)}}function rd(t){var e=we().memoizedState;return f1({ref:e,nextImpl:t}),function(){if((se&2)!==0)throw Error(l(440));return e.impl.apply(void 0,arguments)}}function cd(t,e){return ll(4,2,t,e)}function ud(t,e){return ll(4,4,t,e)}function dd(t,e){if(typeof e=="function"){t=t();var n=e(t);return function(){typeof n=="function"?n():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function fd(t,e,n){n=n!=null?n.concat([t]):null,ll(4,4,dd.bind(null,e,t),n)}function or(){}function pd(t,e){var n=we();e=e===void 0?null:e;var a=n.memoizedState;return e!==null&&Js(e,a[1])?a[0]:(n.memoizedState=[t,e],t)}function hd(t,e){var n=we();e=e===void 0?null:e;var a=n.memoizedState;if(e!==null&&Js(e,a[1]))return a[0];if(a=t(),La){Tt(!0);try{t()}finally{Tt(!1)}}return n.memoizedState=[a,e],a}function lr(t,e,n){return n===void 0||(Rn&1073741824)!==0&&(_t&261930)===0?t.memoizedState=e:(t.memoizedState=n,t=gf(),It.lanes|=t,ca|=t,n)}function md(t,e,n,a){return Je(n,e)?n:fi.current!==null?(t=lr(t,n,a),Je(t,e)||(ke=!0),t):(Rn&42)===0||(Rn&1073741824)!==0&&(_t&261930)===0?(ke=!0,t.memoizedState=n):(t=gf(),It.lanes|=t,ca|=t,e)}function gd(t,e,n,a,i){var o=_.p;_.p=o!==0&&8>o?o:8;var c=q.T,p={};q.T=p,cr(t,!1,e,n);try{var B=i(),X=q.S;if(X!==null&&X(p,B),B!==null&&typeof B=="object"&&typeof B.then=="function"){var nt=s1(B,a);eo(t,e,nt,tn(t))}else eo(t,e,a,tn(t))}catch(ct){eo(t,e,{then:function(){},status:"rejected",reason:ct},tn())}finally{_.p=o,c!==null&&p.types!==null&&(c.types=p.types),q.T=c}}function p1(){}function sr(t,e,n,a){if(t.tag!==5)throw Error(l(476));var i=bd(t).queue;gd(t,i,e,xt,n===null?p1:function(){return xd(t),n(a)})}function bd(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:xt,baseState:xt,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hn,lastRenderedState:xt},next:null};var n={};return e.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Hn,lastRenderedState:n},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function xd(t){var e=bd(t);e.next===null&&(e=t.alternate.memoizedState),eo(t,e.next.queue,{},tn())}function rr(){return je(vo)}function vd(){return we().memoizedState}function yd(){return we().memoizedState}function h1(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var n=tn();t=aa(n);var a=ia(e,t,n);a!==null&&(Qe(a,e,n),Wi(a,e,n)),e={cache:qs()},t.payload=e;return}e=e.return}}function m1(t,e,n){var a=tn();n={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},sl(t)?Ad(e,n):(n=Es(t,e,n,a),n!==null&&(Qe(n,t,a),Md(n,e,a)))}function wd(t,e,n){var a=tn();eo(t,e,n,a)}function eo(t,e,n,a){var i={lane:a,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(sl(t))Ad(e,i);else{var o=t.alternate;if(t.lanes===0&&(o===null||o.lanes===0)&&(o=e.lastRenderedReducer,o!==null))try{var c=e.lastRenderedState,p=o(c,n);if(i.hasEagerState=!0,i.eagerState=p,Je(p,c))return Vo(t,e,i,0),pe===null&&Zo(),!1}catch{}finally{}if(n=Es(t,e,i,a),n!==null)return Qe(n,t,a),Md(n,e,a),!0}return!1}function cr(t,e,n,a){if(a={lane:2,revertLane:Vr(),gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},sl(t)){if(e)throw Error(l(479))}else e=Es(t,n,a,2),e!==null&&Qe(e,t,2)}function sl(t){var e=t.alternate;return t===It||e!==null&&e===It}function Ad(t,e){pi=tl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Md(t,e,n){if((n&4194048)!==0){var a=e.lanes;a&=t.pendingLanes,n|=a,e.lanes=n,Fa(t,n)}}var no={readContext:je,use:al,useCallback:xe,useContext:xe,useEffect:xe,useImperativeHandle:xe,useLayoutEffect:xe,useInsertionEffect:xe,useMemo:xe,useReducer:xe,useRef:xe,useState:xe,useDebugValue:xe,useDeferredValue:xe,useTransition:xe,useSyncExternalStore:xe,useId:xe,useHostTransitionStatus:xe,useFormState:xe,useActionState:xe,useOptimistic:xe,useMemoCache:xe,useCacheRefresh:xe};no.useEffectEvent=xe;var Sd={readContext:je,use:al,useCallback:function(t,e){return Ne().memoizedState=[t,e===void 0?null:e],t},useContext:je,useEffect:sd,useImperativeHandle:function(t,e,n){n=n!=null?n.concat([t]):null,ol(4194308,4,dd.bind(null,e,t),n)},useLayoutEffect:function(t,e){return ol(4194308,4,t,e)},useInsertionEffect:function(t,e){ol(4,2,t,e)},useMemo:function(t,e){var n=Ne();e=e===void 0?null:e;var a=t();if(La){Tt(!0);try{t()}finally{Tt(!1)}}return n.memoizedState=[a,e],a},useReducer:function(t,e,n){var a=Ne();if(n!==void 0){var i=n(e);if(La){Tt(!0);try{n(e)}finally{Tt(!1)}}}else i=e;return a.memoizedState=a.baseState=i,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:i},a.queue=t,t=t.dispatch=m1.bind(null,It,t),[a.memoizedState,t]},useRef:function(t){var e=Ne();return t={current:t},e.memoizedState=t},useState:function(t){t=nr(t);var e=t.queue,n=wd.bind(null,It,e);return e.dispatch=n,[t.memoizedState,n]},useDebugValue:or,useDeferredValue:function(t,e){var n=Ne();return lr(n,t,e)},useTransition:function(){var t=nr(!1);return t=gd.bind(null,It,t.queue,!0,!1),Ne().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,n){var a=It,i=Ne();if(ne){if(n===void 0)throw Error(l(407));n=n()}else{if(n=e(),pe===null)throw Error(l(349));(_t&127)!==0||Xu(a,e,n)}i.memoizedState=n;var o={value:n,getSnapshot:e};return i.queue=o,sd(Ku.bind(null,a,o,t),[t]),a.flags|=2048,mi(9,{destroy:void 0},Qu.bind(null,a,o,n,e),null),n},useId:function(){var t=Ne(),e=pe.identifierPrefix;if(ne){var n=An,a=wn;n=(a&~(1<<32-vt(a)-1)).toString(32)+n,e="_"+e+"R_"+n,n=el++,0<n&&(e+="H"+n.toString(32)),e+="_"}else n=r1++,e="_"+e+"r_"+n.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:rr,useFormState:nd,useActionState:nd,useOptimistic:function(t){var e=Ne();e.memoizedState=e.baseState=t;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=n,e=cr.bind(null,It,!0,n),n.dispatch=e,[t,e]},useMemoCache:_s,useCacheRefresh:function(){return Ne().memoizedState=h1.bind(null,It)},useEffectEvent:function(t){var e=Ne(),n={impl:t};return e.memoizedState=n,function(){if((se&2)!==0)throw Error(l(440));return n.impl.apply(void 0,arguments)}}},ur={readContext:je,use:al,useCallback:pd,useContext:je,useEffect:ir,useImperativeHandle:fd,useInsertionEffect:cd,useLayoutEffect:ud,useMemo:hd,useReducer:il,useRef:ld,useState:function(){return il(Hn)},useDebugValue:or,useDeferredValue:function(t,e){var n=we();return md(n,ue.memoizedState,t,e)},useTransition:function(){var t=il(Hn)[0],e=we().memoizedState;return[typeof t=="boolean"?t:to(t),e]},useSyncExternalStore:Gu,useId:vd,useHostTransitionStatus:rr,useFormState:ad,useActionState:ad,useOptimistic:function(t,e){var n=we();return Wu(n,ue,t,e)},useMemoCache:_s,useCacheRefresh:yd};ur.useEffectEvent=rd;var kd={readContext:je,use:al,useCallback:pd,useContext:je,useEffect:ir,useImperativeHandle:fd,useInsertionEffect:cd,useLayoutEffect:ud,useMemo:hd,useReducer:er,useRef:ld,useState:function(){return er(Hn)},useDebugValue:or,useDeferredValue:function(t,e){var n=we();return ue===null?lr(n,t,e):md(n,ue.memoizedState,t,e)},useTransition:function(){var t=er(Hn)[0],e=we().memoizedState;return[typeof t=="boolean"?t:to(t),e]},useSyncExternalStore:Gu,useId:vd,useHostTransitionStatus:rr,useFormState:od,useActionState:od,useOptimistic:function(t,e){var n=we();return ue!==null?Wu(n,ue,t,e):(n.baseState=t,[t,n.queue.dispatch])},useMemoCache:_s,useCacheRefresh:yd};kd.useEffectEvent=rd;function dr(t,e,n,a){e=t.memoizedState,n=n(a,e),n=n==null?e:f({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var fr={enqueueSetState:function(t,e,n){t=t._reactInternals;var a=tn(),i=aa(a);i.payload=e,n!=null&&(i.callback=n),e=ia(t,i,a),e!==null&&(Qe(e,t,a),Wi(e,t,a))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var a=tn(),i=aa(a);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=ia(t,i,a),e!==null&&(Qe(e,t,a),Wi(e,t,a))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=tn(),a=aa(n);a.tag=2,e!=null&&(a.callback=e),e=ia(t,a,n),e!==null&&(Qe(e,t,n),Wi(e,t,n))}};function Ed(t,e,n,a,i,o,c){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(a,o,c):e.prototype&&e.prototype.isPureReactComponent?!Yi(n,a)||!Yi(i,o):!0}function Ud(t,e,n,a){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,a),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,a),e.state!==t&&fr.enqueueReplaceState(e,e.state,null)}function Ra(t,e){var n=e;if("ref"in e){n={};for(var a in e)a!=="ref"&&(n[a]=e[a])}if(t=t.defaultProps){n===e&&(n=f({},n));for(var i in t)n[i]===void 0&&(n[i]=t[i])}return n}function Td(t){Oo(t)}function zd(t){console.error(t)}function Cd(t){Oo(t)}function rl(t,e){try{var n=t.onUncaughtError;n(e.value,{componentStack:e.stack})}catch(a){setTimeout(function(){throw a})}}function Bd(t,e,n){try{var a=t.onCaughtError;a(n.value,{componentStack:n.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(i){setTimeout(function(){throw i})}}function pr(t,e,n){return n=aa(n),n.tag=3,n.payload={element:null},n.callback=function(){rl(t,e)},n}function jd(t){return t=aa(t),t.tag=3,t}function Dd(t,e,n,a){var i=n.type.getDerivedStateFromError;if(typeof i=="function"){var o=a.value;t.payload=function(){return i(o)},t.callback=function(){Bd(e,n,a)}}var c=n.stateNode;c!==null&&typeof c.componentDidCatch=="function"&&(t.callback=function(){Bd(e,n,a),typeof i!="function"&&(ua===null?ua=new Set([this]):ua.add(this));var p=a.stack;this.componentDidCatch(a.value,{componentStack:p!==null?p:""})})}function g1(t,e,n,a,i){if(n.flags|=32768,a!==null&&typeof a=="object"&&typeof a.then=="function"){if(e=n.alternate,e!==null&&si(e,n,i,!0),n=We.current,n!==null){switch(n.tag){case 31:case 13:return dn===null?yl():n.alternate===null&&ve===0&&(ve=3),n.flags&=-257,n.flags|=65536,n.lanes=i,a===Io?n.flags|=16384:(e=n.updateQueue,e===null?n.updateQueue=new Set([a]):e.add(a),Nr(t,a,i)),!1;case 22:return n.flags|=65536,a===Io?n.flags|=16384:(e=n.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([a])},n.updateQueue=e):(n=e.retryQueue,n===null?e.retryQueue=new Set([a]):n.add(a)),Nr(t,a,i)),!1}throw Error(l(435,n.tag))}return Nr(t,a,i),yl(),!1}if(ne)return e=We.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=i,a!==js&&(t=Error(l(422),{cause:a}),Xi(sn(t,n)))):(a!==js&&(e=Error(l(423),{cause:a}),Xi(sn(e,n))),t=t.current.alternate,t.flags|=65536,i&=-i,t.lanes|=i,a=sn(a,n),i=pr(t.stateNode,a,i),Fs(t,i),ve!==4&&(ve=2)),!1;var o=Error(l(520),{cause:a});if(o=sn(o,n),uo===null?uo=[o]:uo.push(o),ve!==4&&(ve=2),e===null)return!0;a=sn(a,n),n=e;do{switch(n.tag){case 3:return n.flags|=65536,t=i&-i,n.lanes|=t,t=pr(n.stateNode,a,t),Fs(n,t),!1;case 1:if(e=n.type,o=n.stateNode,(n.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(ua===null||!ua.has(o))))return n.flags|=65536,i&=-i,n.lanes|=i,i=jd(i),Dd(i,t,n,a),Fs(n,i),!1}n=n.return}while(n!==null);return!1}var hr=Error(l(461)),ke=!1;function De(t,e,n,a){e.child=t===null?qu(e,null,n,a):Da(e,t.child,n,a)}function Ld(t,e,n,a,i){n=n.render;var o=e.ref;if("ref"in a){var c={};for(var p in a)p!=="ref"&&(c[p]=a[p])}else c=a;return za(e),a=Is(t,e,n,c,o,i),p=Ws(),t!==null&&!ke?(Ps(t,e,i),qn(t,e,i)):(ne&&p&&Cs(e),e.flags|=1,De(t,e,a,i),e.child)}function Rd(t,e,n,a,i){if(t===null){var o=n.type;return typeof o=="function"&&!Us(o)&&o.defaultProps===void 0&&n.compare===null?(e.tag=15,e.type=o,Hd(t,e,o,a,i)):(t=Fo(n.type,null,a,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(o=t.child,!Ar(t,i)){var c=o.memoizedProps;if(n=n.compare,n=n!==null?n:Yi,n(c,a)&&t.ref===e.ref)return qn(t,e,i)}return e.flags|=1,t=Bn(o,a),t.ref=e.ref,t.return=e,e.child=t}function Hd(t,e,n,a,i){if(t!==null){var o=t.memoizedProps;if(Yi(o,a)&&t.ref===e.ref)if(ke=!1,e.pendingProps=a=o,Ar(t,i))(t.flags&131072)!==0&&(ke=!0);else return e.lanes=t.lanes,qn(t,e,i)}return mr(t,e,n,a,i)}function qd(t,e,n,a){var i=a.children,o=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.mode==="hidden"){if((e.flags&128)!==0){if(o=o!==null?o.baseLanes|n:n,t!==null){for(a=e.child=t.child,i=0;a!==null;)i=i|a.lanes|a.childLanes,a=a.sibling;a=i&~o}else a=0,e.child=null;return Nd(t,e,o,n,a)}if((n&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Ko(e,o!==null?o.cachePool:null),o!==null?Zu(e,o):Xs(),Vu(e);else return a=e.lanes=536870912,Nd(t,e,o!==null?o.baseLanes|n:n,n,a)}else o!==null?(Ko(e,o.cachePool),Zu(e,o),la(),e.memoizedState=null):(t!==null&&Ko(e,null),Xs(),la());return De(t,e,i,n),e.child}function ao(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function Nd(t,e,n,a,i){var o=Os();return o=o===null?null:{parent:Me._currentValue,pool:o},e.memoizedState={baseLanes:n,cachePool:o},t!==null&&Ko(e,null),Xs(),Vu(e),t!==null&&si(t,e,a,!0),e.childLanes=i,null}function cl(t,e){return e=dl({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function Od(t,e,n){return Da(e,t.child,null,n),t=cl(e,e.pendingProps),t.flags|=2,Pe(e),e.memoizedState=null,t}function b1(t,e,n){var a=e.pendingProps,i=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(ne){if(a.mode==="hidden")return t=cl(e,a),e.lanes=536870912,ao(null,t);if(Ks(e),(t=me)?(t=$f(t,un),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:$n!==null?{id:wn,overflow:An}:null,retryLane:536870912,hydrationErrors:null},n=Au(t),n.return=e,e.child=n,Be=e,me=null)):t=null,t===null)throw ta(e);return e.lanes=536870912,null}return cl(e,a)}var o=t.memoizedState;if(o!==null){var c=o.dehydrated;if(Ks(e),i)if(e.flags&256)e.flags&=-257,e=Od(t,e,n);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(l(558));else if(ke||si(t,e,n,!1),i=(n&t.childLanes)!==0,ke||i){if(a=pe,a!==null&&(c=zc(a,n),c!==0&&c!==o.retryLane))throw o.retryLane=c,ka(t,c),Qe(a,t,c),hr;yl(),e=Od(t,e,n)}else t=o.treeContext,me=fn(c.nextSibling),Be=e,ne=!0,_n=null,un=!1,t!==null&&ku(e,t),e=cl(e,a),e.flags|=4096;return e}return t=Bn(t.child,{mode:a.mode,children:a.children}),t.ref=e.ref,e.child=t,t.return=e,t}function ul(t,e){var n=e.ref;if(n===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof n!="function"&&typeof n!="object")throw Error(l(284));(t===null||t.ref!==n)&&(e.flags|=4194816)}}function mr(t,e,n,a,i){return za(e),n=Is(t,e,n,a,void 0,i),a=Ws(),t!==null&&!ke?(Ps(t,e,i),qn(t,e,i)):(ne&&a&&Cs(e),e.flags|=1,De(t,e,n,i),e.child)}function Zd(t,e,n,a,i,o){return za(e),e.updateQueue=null,n=Fu(e,a,n,i),Yu(t),a=Ws(),t!==null&&!ke?(Ps(t,e,o),qn(t,e,o)):(ne&&a&&Cs(e),e.flags|=1,De(t,e,n,o),e.child)}function Vd(t,e,n,a,i){if(za(e),e.stateNode===null){var o=ai,c=n.contextType;typeof c=="object"&&c!==null&&(o=je(c)),o=new n(a,o),e.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=fr,e.stateNode=o,o._reactInternals=e,o=e.stateNode,o.props=a,o.state=e.memoizedState,o.refs={},Vs(e),c=n.contextType,o.context=typeof c=="object"&&c!==null?je(c):ai,o.state=e.memoizedState,c=n.getDerivedStateFromProps,typeof c=="function"&&(dr(e,n,c,a),o.state=e.memoizedState),typeof n.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(c=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),c!==o.state&&fr.enqueueReplaceState(o,o.state,null),$i(e,a,o,i),Pi(),o.state=e.memoizedState),typeof o.componentDidMount=="function"&&(e.flags|=4194308),a=!0}else if(t===null){o=e.stateNode;var p=e.memoizedProps,B=Ra(n,p);o.props=B;var X=o.context,nt=n.contextType;c=ai,typeof nt=="object"&&nt!==null&&(c=je(nt));var ct=n.getDerivedStateFromProps;nt=typeof ct=="function"||typeof o.getSnapshotBeforeUpdate=="function",p=e.pendingProps!==p,nt||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(p||X!==c)&&Ud(e,o,a,c),na=!1;var J=e.memoizedState;o.state=J,$i(e,a,o,i),Pi(),X=e.memoizedState,p||J!==X||na?(typeof ct=="function"&&(dr(e,n,ct,a),X=e.memoizedState),(B=na||Ed(e,n,B,a,J,X,c))?(nt||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=a,e.memoizedState=X),o.props=a,o.state=X,o.context=c,a=B):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),a=!1)}else{o=e.stateNode,Ys(t,e),c=e.memoizedProps,nt=Ra(n,c),o.props=nt,ct=e.pendingProps,J=o.context,X=n.contextType,B=ai,typeof X=="object"&&X!==null&&(B=je(X)),p=n.getDerivedStateFromProps,(X=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(c!==ct||J!==B)&&Ud(e,o,a,B),na=!1,J=e.memoizedState,o.state=J,$i(e,a,o,i),Pi();var P=e.memoizedState;c!==ct||J!==P||na||t!==null&&t.dependencies!==null&&Xo(t.dependencies)?(typeof p=="function"&&(dr(e,n,p,a),P=e.memoizedState),(nt=na||Ed(e,n,nt,a,J,P,B)||t!==null&&t.dependencies!==null&&Xo(t.dependencies))?(X||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(a,P,B),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(a,P,B)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||c===t.memoizedProps&&J===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&J===t.memoizedState||(e.flags|=1024),e.memoizedProps=a,e.memoizedState=P),o.props=a,o.state=P,o.context=B,a=nt):(typeof o.componentDidUpdate!="function"||c===t.memoizedProps&&J===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||c===t.memoizedProps&&J===t.memoizedState||(e.flags|=1024),a=!1)}return o=a,ul(t,e),a=(e.flags&128)!==0,o||a?(o=e.stateNode,n=a&&typeof n.getDerivedStateFromError!="function"?null:o.render(),e.flags|=1,t!==null&&a?(e.child=Da(e,t.child,null,i),e.child=Da(e,null,n,i)):De(t,e,n,i),e.memoizedState=o.state,t=e.child):t=qn(t,e,i),t}function Yd(t,e,n,a){return Ua(),e.flags|=256,De(t,e,n,a),e.child}var gr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function br(t){return{baseLanes:t,cachePool:Bu()}}function xr(t,e,n){return t=t!==null?t.childLanes&~n:0,e&&(t|=_e),t}function Fd(t,e,n){var a=e.pendingProps,i=!1,o=(e.flags&128)!==0,c;if((c=o)||(c=t!==null&&t.memoizedState===null?!1:(ye.current&2)!==0),c&&(i=!0,e.flags&=-129),c=(e.flags&32)!==0,e.flags&=-33,t===null){if(ne){if(i?oa(e):la(),(t=me)?(t=$f(t,un),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:$n!==null?{id:wn,overflow:An}:null,retryLane:536870912,hydrationErrors:null},n=Au(t),n.return=e,e.child=n,Be=e,me=null)):t=null,t===null)throw ta(e);return tc(t)?e.lanes=32:e.lanes=536870912,null}var p=a.children;return a=a.fallback,i?(la(),i=e.mode,p=dl({mode:"hidden",children:p},i),a=Ea(a,i,n,null),p.return=e,a.return=e,p.sibling=a,e.child=p,a=e.child,a.memoizedState=br(n),a.childLanes=xr(t,c,n),e.memoizedState=gr,ao(null,a)):(oa(e),vr(e,p))}var B=t.memoizedState;if(B!==null&&(p=B.dehydrated,p!==null)){if(o)e.flags&256?(oa(e),e.flags&=-257,e=yr(t,e,n)):e.memoizedState!==null?(la(),e.child=t.child,e.flags|=128,e=null):(la(),p=a.fallback,i=e.mode,a=dl({mode:"visible",children:a.children},i),p=Ea(p,i,n,null),p.flags|=2,a.return=e,p.return=e,a.sibling=p,e.child=a,Da(e,t.child,null,n),a=e.child,a.memoizedState=br(n),a.childLanes=xr(t,c,n),e.memoizedState=gr,e=ao(null,a));else if(oa(e),tc(p)){if(c=p.nextSibling&&p.nextSibling.dataset,c)var X=c.dgst;c=X,a=Error(l(419)),a.stack="",a.digest=c,Xi({value:a,source:null,stack:null}),e=yr(t,e,n)}else if(ke||si(t,e,n,!1),c=(n&t.childLanes)!==0,ke||c){if(c=pe,c!==null&&(a=zc(c,n),a!==0&&a!==B.retryLane))throw B.retryLane=a,ka(t,a),Qe(c,t,a),hr;_r(p)||yl(),e=yr(t,e,n)}else _r(p)?(e.flags|=192,e.child=t.child,e=null):(t=B.treeContext,me=fn(p.nextSibling),Be=e,ne=!0,_n=null,un=!1,t!==null&&ku(e,t),e=vr(e,a.children),e.flags|=4096);return e}return i?(la(),p=a.fallback,i=e.mode,B=t.child,X=B.sibling,a=Bn(B,{mode:"hidden",children:a.children}),a.subtreeFlags=B.subtreeFlags&65011712,X!==null?p=Bn(X,p):(p=Ea(p,i,n,null),p.flags|=2),p.return=e,a.return=e,a.sibling=p,e.child=a,ao(null,a),a=e.child,p=t.child.memoizedState,p===null?p=br(n):(i=p.cachePool,i!==null?(B=Me._currentValue,i=i.parent!==B?{parent:B,pool:B}:i):i=Bu(),p={baseLanes:p.baseLanes|n,cachePool:i}),a.memoizedState=p,a.childLanes=xr(t,c,n),e.memoizedState=gr,ao(t.child,a)):(oa(e),n=t.child,t=n.sibling,n=Bn(n,{mode:"visible",children:a.children}),n.return=e,n.sibling=null,t!==null&&(c=e.deletions,c===null?(e.deletions=[t],e.flags|=16):c.push(t)),e.child=n,e.memoizedState=null,n)}function vr(t,e){return e=dl({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function dl(t,e){return t=Ie(22,t,null,e),t.lanes=0,t}function yr(t,e,n){return Da(e,t.child,null,n),t=vr(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Gd(t,e,n){t.lanes|=e;var a=t.alternate;a!==null&&(a.lanes|=e),Rs(t.return,e,n)}function wr(t,e,n,a,i,o){var c=t.memoizedState;c===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:a,tail:n,tailMode:i,treeForkCount:o}:(c.isBackwards=e,c.rendering=null,c.renderingStartTime=0,c.last=a,c.tail=n,c.tailMode=i,c.treeForkCount=o)}function Xd(t,e,n){var a=e.pendingProps,i=a.revealOrder,o=a.tail;a=a.children;var c=ye.current,p=(c&2)!==0;if(p?(c=c&1|2,e.flags|=128):c&=1,ft(ye,c),De(t,e,a,n),a=ne?Gi:0,!p&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Gd(t,n,e);else if(t.tag===19)Gd(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(i){case"forwards":for(n=e.child,i=null;n!==null;)t=n.alternate,t!==null&&_o(t)===null&&(i=n),n=n.sibling;n=i,n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null),wr(e,!1,i,n,o,a);break;case"backwards":case"unstable_legacy-backwards":for(n=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&_o(t)===null){e.child=i;break}t=i.sibling,i.sibling=n,n=i,i=t}wr(e,!0,n,null,o,a);break;case"together":wr(e,!1,null,null,void 0,a);break;default:e.memoizedState=null}return e.child}function qn(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),ca|=e.lanes,(n&e.childLanes)===0)if(t!==null){if(si(t,e,n,!1),(n&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(l(153));if(e.child!==null){for(t=e.child,n=Bn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Bn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function Ar(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Xo(t)))}function x1(t,e,n){switch(e.tag){case 3:jt(e,e.stateNode.containerInfo),ea(e,Me,t.memoizedState.cache),Ua();break;case 27:case 5:Zt(e);break;case 4:jt(e,e.stateNode.containerInfo);break;case 10:ea(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,Ks(e),null;break;case 13:var a=e.memoizedState;if(a!==null)return a.dehydrated!==null?(oa(e),e.flags|=128,null):(n&e.child.childLanes)!==0?Fd(t,e,n):(oa(e),t=qn(t,e,n),t!==null?t.sibling:null);oa(e);break;case 19:var i=(t.flags&128)!==0;if(a=(n&e.childLanes)!==0,a||(si(t,e,n,!1),a=(n&e.childLanes)!==0),i){if(a)return Xd(t,e,n);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),ft(ye,ye.current),a)break;return null;case 22:return e.lanes=0,qd(t,e,n,e.pendingProps);case 24:ea(e,Me,t.memoizedState.cache)}return qn(t,e,n)}function Qd(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps)ke=!0;else{if(!Ar(t,n)&&(e.flags&128)===0)return ke=!1,x1(t,e,n);ke=(t.flags&131072)!==0}else ke=!1,ne&&(e.flags&1048576)!==0&&Su(e,Gi,e.index);switch(e.lanes=0,e.tag){case 16:t:{var a=e.pendingProps;if(t=Ba(e.elementType),e.type=t,typeof t=="function")Us(t)?(a=Ra(t,a),e.tag=1,e=Vd(null,e,t,a,n)):(e.tag=0,e=mr(null,e,t,a,n));else{if(t!=null){var i=t.$$typeof;if(i===D){e.tag=11,e=Ld(null,e,t,a,n);break t}else if(i===F){e.tag=14,e=Rd(null,e,t,a,n);break t}}throw e=mt(t)||t,Error(l(306,e,""))}}return e;case 0:return mr(t,e,e.type,e.pendingProps,n);case 1:return a=e.type,i=Ra(a,e.pendingProps),Vd(t,e,a,i,n);case 3:t:{if(jt(e,e.stateNode.containerInfo),t===null)throw Error(l(387));a=e.pendingProps;var o=e.memoizedState;i=o.element,Ys(t,e),$i(e,a,null,n);var c=e.memoizedState;if(a=c.cache,ea(e,Me,a),a!==o.cache&&Hs(e,[Me],n,!0),Pi(),a=c.element,o.isDehydrated)if(o={element:a,isDehydrated:!1,cache:c.cache},e.updateQueue.baseState=o,e.memoizedState=o,e.flags&256){e=Yd(t,e,a,n);break t}else if(a!==i){i=sn(Error(l(424)),e),Xi(i),e=Yd(t,e,a,n);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(me=fn(t.firstChild),Be=e,ne=!0,_n=null,un=!0,n=qu(e,null,a,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(Ua(),a===i){e=qn(t,e,n);break t}De(t,e,a,n)}e=e.child}return e;case 26:return ul(t,e),t===null?(n=ip(e.type,null,e.pendingProps,null))?e.memoizedState=n:ne||(n=e.type,t=e.pendingProps,a=Ul(st.current).createElement(n),a[Ce]=e,a[Ze]=t,Le(a,n,t),Te(a),e.stateNode=a):e.memoizedState=ip(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return Zt(e),t===null&&ne&&(a=e.stateNode=ep(e.type,e.pendingProps,st.current),Be=e,un=!0,i=me,ha(e.type)?(ec=i,me=fn(a.firstChild)):me=i),De(t,e,e.pendingProps.children,n),ul(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&ne&&((i=a=me)&&(a=J1(a,e.type,e.pendingProps,un),a!==null?(e.stateNode=a,Be=e,me=fn(a.firstChild),un=!1,i=!0):i=!1),i||ta(e)),Zt(e),i=e.type,o=e.pendingProps,c=t!==null?t.memoizedProps:null,a=o.children,Wr(i,o)?a=null:c!==null&&Wr(i,c)&&(e.flags|=32),e.memoizedState!==null&&(i=Is(t,e,c1,null,null,n),vo._currentValue=i),ul(t,e),De(t,e,a,n),e.child;case 6:return t===null&&ne&&((t=n=me)&&(n=I1(n,e.pendingProps,un),n!==null?(e.stateNode=n,Be=e,me=null,t=!0):t=!1),t||ta(e)),null;case 13:return Fd(t,e,n);case 4:return jt(e,e.stateNode.containerInfo),a=e.pendingProps,t===null?e.child=Da(e,null,a,n):De(t,e,a,n),e.child;case 11:return Ld(t,e,e.type,e.pendingProps,n);case 7:return De(t,e,e.pendingProps,n),e.child;case 8:return De(t,e,e.pendingProps.children,n),e.child;case 12:return De(t,e,e.pendingProps.children,n),e.child;case 10:return a=e.pendingProps,ea(e,e.type,a.value),De(t,e,a.children,n),e.child;case 9:return i=e.type._context,a=e.pendingProps.children,za(e),i=je(i),a=a(i),e.flags|=1,De(t,e,a,n),e.child;case 14:return Rd(t,e,e.type,e.pendingProps,n);case 15:return Hd(t,e,e.type,e.pendingProps,n);case 19:return Xd(t,e,n);case 31:return b1(t,e,n);case 22:return qd(t,e,n,e.pendingProps);case 24:return za(e),a=je(Me),t===null?(i=Os(),i===null&&(i=pe,o=qs(),i.pooledCache=o,o.refCount++,o!==null&&(i.pooledCacheLanes|=n),i=o),e.memoizedState={parent:a,cache:i},Vs(e),ea(e,Me,i)):((t.lanes&n)!==0&&(Ys(t,e),$i(e,null,null,n),Pi()),i=t.memoizedState,o=e.memoizedState,i.parent!==a?(i={parent:a,cache:a},e.memoizedState=i,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=i),ea(e,Me,a)):(a=o.cache,ea(e,Me,a),a!==i.cache&&Hs(e,[Me],n,!0))),De(t,e,e.pendingProps.children,n),e.child;case 29:throw e.pendingProps}throw Error(l(156,e.tag))}function Nn(t){t.flags|=4}function Mr(t,e,n,a,i){if((e=(t.mode&32)!==0)&&(e=!1),e){if(t.flags|=16777216,(i&335544128)===i)if(t.stateNode.complete)t.flags|=8192;else if(yf())t.flags|=8192;else throw ja=Io,Zs}else t.flags&=-16777217}function Kd(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!cp(e))if(yf())t.flags|=8192;else throw ja=Io,Zs}function fl(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?Ke():536870912,t.lanes|=e,vi|=e)}function io(t,e){if(!ne)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:a.sibling=null}}function ge(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,a=0;if(e)for(var i=t.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags&65011712,a|=i.flags&65011712,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)n|=i.lanes|i.childLanes,a|=i.subtreeFlags,a|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=a,t.childLanes=n,e}function v1(t,e,n){var a=e.pendingProps;switch(Bs(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ge(e),null;case 1:return ge(e),null;case 3:return n=e.stateNode,a=null,t!==null&&(a=t.memoizedState.cache),e.memoizedState.cache!==a&&(e.flags|=2048),Ln(Me),Lt(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(t===null||t.child===null)&&(li(e)?Nn(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,Ds())),ge(e),null;case 26:var i=e.type,o=e.memoizedState;return t===null?(Nn(e),o!==null?(ge(e),Kd(e,o)):(ge(e),Mr(e,i,null,a,n))):o?o!==t.memoizedState?(Nn(e),ge(e),Kd(e,o)):(ge(e),e.flags&=-16777217):(t=t.memoizedProps,t!==a&&Nn(e),ge(e),Mr(e,i,t,a,n)),null;case 27:if(Vt(e),n=st.current,i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&Nn(e);else{if(!a){if(e.stateNode===null)throw Error(l(166));return ge(e),null}t=it.current,li(e)?Eu(e):(t=ep(i,a,n),e.stateNode=t,Nn(e))}return ge(e),null;case 5:if(Vt(e),i=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==a&&Nn(e);else{if(!a){if(e.stateNode===null)throw Error(l(166));return ge(e),null}if(o=it.current,li(e))Eu(e);else{var c=Ul(st.current);switch(o){case 1:o=c.createElementNS("http://www.w3.org/2000/svg",i);break;case 2:o=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;default:switch(i){case"svg":o=c.createElementNS("http://www.w3.org/2000/svg",i);break;case"math":o=c.createElementNS("http://www.w3.org/1998/Math/MathML",i);break;case"script":o=c.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof a.is=="string"?c.createElement("select",{is:a.is}):c.createElement("select"),a.multiple?o.multiple=!0:a.size&&(o.size=a.size);break;default:o=typeof a.is=="string"?c.createElement(i,{is:a.is}):c.createElement(i)}}o[Ce]=e,o[Ze]=a;t:for(c=e.child;c!==null;){if(c.tag===5||c.tag===6)o.appendChild(c.stateNode);else if(c.tag!==4&&c.tag!==27&&c.child!==null){c.child.return=c,c=c.child;continue}if(c===e)break t;for(;c.sibling===null;){if(c.return===null||c.return===e)break t;c=c.return}c.sibling.return=c.return,c=c.sibling}e.stateNode=o;t:switch(Le(o,i,a),i){case"button":case"input":case"select":case"textarea":a=!!a.autoFocus;break t;case"img":a=!0;break t;default:a=!1}a&&Nn(e)}}return ge(e),Mr(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,n),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==a&&Nn(e);else{if(typeof a!="string"&&e.stateNode===null)throw Error(l(166));if(t=st.current,li(e)){if(t=e.stateNode,n=e.memoizedProps,a=null,i=Be,i!==null)switch(i.tag){case 27:case 5:a=i.memoizedProps}t[Ce]=e,t=!!(t.nodeValue===n||a!==null&&a.suppressHydrationWarning===!0||Gf(t.nodeValue,n)),t||ta(e,!0)}else t=Ul(t).createTextNode(a),t[Ce]=e,e.stateNode=t}return ge(e),null;case 31:if(n=e.memoizedState,t===null||t.memoizedState!==null){if(a=li(e),n!==null){if(t===null){if(!a)throw Error(l(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(l(557));t[Ce]=e}else Ua(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ge(e),t=!1}else n=Ds(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=n),t=!0;if(!t)return e.flags&256?(Pe(e),e):(Pe(e),null);if((e.flags&128)!==0)throw Error(l(558))}return ge(e),null;case 13:if(a=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(i=li(e),a!==null&&a.dehydrated!==null){if(t===null){if(!i)throw Error(l(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(l(317));i[Ce]=e}else Ua(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;ge(e),i=!1}else i=Ds(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),i=!0;if(!i)return e.flags&256?(Pe(e),e):(Pe(e),null)}return Pe(e),(e.flags&128)!==0?(e.lanes=n,e):(n=a!==null,t=t!==null&&t.memoizedState!==null,n&&(a=e.child,i=null,a.alternate!==null&&a.alternate.memoizedState!==null&&a.alternate.memoizedState.cachePool!==null&&(i=a.alternate.memoizedState.cachePool.pool),o=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(o=a.memoizedState.cachePool.pool),o!==i&&(a.flags|=2048)),n!==t&&n&&(e.child.flags|=8192),fl(e,e.updateQueue),ge(e),null);case 4:return Lt(),t===null&&Xr(e.stateNode.containerInfo),ge(e),null;case 10:return Ln(e.type),ge(e),null;case 19:if(Z(ye),a=e.memoizedState,a===null)return ge(e),null;if(i=(e.flags&128)!==0,o=a.rendering,o===null)if(i)io(a,!1);else{if(ve!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(o=_o(t),o!==null){for(e.flags|=128,io(a,!1),t=o.updateQueue,e.updateQueue=t,fl(e,t),e.subtreeFlags=0,t=n,n=e.child;n!==null;)wu(n,t),n=n.sibling;return ft(ye,ye.current&1|2),ne&&jn(e,a.treeForkCount),e.child}t=t.sibling}a.tail!==null&&A()>bl&&(e.flags|=128,i=!0,io(a,!1),e.lanes=4194304)}else{if(!i)if(t=_o(o),t!==null){if(e.flags|=128,i=!0,t=t.updateQueue,e.updateQueue=t,fl(e,t),io(a,!0),a.tail===null&&a.tailMode==="hidden"&&!o.alternate&&!ne)return ge(e),null}else 2*A()-a.renderingStartTime>bl&&n!==536870912&&(e.flags|=128,i=!0,io(a,!1),e.lanes=4194304);a.isBackwards?(o.sibling=e.child,e.child=o):(t=a.last,t!==null?t.sibling=o:e.child=o,a.last=o)}return a.tail!==null?(t=a.tail,a.rendering=t,a.tail=t.sibling,a.renderingStartTime=A(),t.sibling=null,n=ye.current,ft(ye,i?n&1|2:n&1),ne&&jn(e,a.treeForkCount),t):(ge(e),null);case 22:case 23:return Pe(e),Qs(),a=e.memoizedState!==null,t!==null?t.memoizedState!==null!==a&&(e.flags|=8192):a&&(e.flags|=8192),a?(n&536870912)!==0&&(e.flags&128)===0&&(ge(e),e.subtreeFlags&6&&(e.flags|=8192)):ge(e),n=e.updateQueue,n!==null&&fl(e,n.retryQueue),n=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),a=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),a!==n&&(e.flags|=2048),t!==null&&Z(Ca),null;case 24:return n=null,t!==null&&(n=t.memoizedState.cache),e.memoizedState.cache!==n&&(e.flags|=2048),Ln(Me),ge(e),null;case 25:return null;case 30:return null}throw Error(l(156,e.tag))}function y1(t,e){switch(Bs(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ln(Me),Lt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return Vt(e),null;case 31:if(e.memoizedState!==null){if(Pe(e),e.alternate===null)throw Error(l(340));Ua()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Pe(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(l(340));Ua()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Z(ye),null;case 4:return Lt(),null;case 10:return Ln(e.type),null;case 22:case 23:return Pe(e),Qs(),t!==null&&Z(Ca),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return Ln(Me),null;case 25:return null;default:return null}}function Jd(t,e){switch(Bs(e),e.tag){case 3:Ln(Me),Lt();break;case 26:case 27:case 5:Vt(e);break;case 4:Lt();break;case 31:e.memoizedState!==null&&Pe(e);break;case 13:Pe(e);break;case 19:Z(ye);break;case 10:Ln(e.type);break;case 22:case 23:Pe(e),Qs(),t!==null&&Z(Ca);break;case 24:Ln(Me)}}function oo(t,e){try{var n=e.updateQueue,a=n!==null?n.lastEffect:null;if(a!==null){var i=a.next;n=i;do{if((n.tag&t)===t){a=void 0;var o=n.create,c=n.inst;a=o(),c.destroy=a}n=n.next}while(n!==i)}}catch(p){ce(e,e.return,p)}}function sa(t,e,n){try{var a=e.updateQueue,i=a!==null?a.lastEffect:null;if(i!==null){var o=i.next;a=o;do{if((a.tag&t)===t){var c=a.inst,p=c.destroy;if(p!==void 0){c.destroy=void 0,i=e;var B=n,X=p;try{X()}catch(nt){ce(i,B,nt)}}}a=a.next}while(a!==o)}}catch(nt){ce(e,e.return,nt)}}function Id(t){var e=t.updateQueue;if(e!==null){var n=t.stateNode;try{Ou(e,n)}catch(a){ce(t,t.return,a)}}}function Wd(t,e,n){n.props=Ra(t.type,t.memoizedProps),n.state=t.memoizedState;try{n.componentWillUnmount()}catch(a){ce(t,e,a)}}function lo(t,e){try{var n=t.ref;if(n!==null){switch(t.tag){case 26:case 27:case 5:var a=t.stateNode;break;case 30:a=t.stateNode;break;default:a=t.stateNode}typeof n=="function"?t.refCleanup=n(a):n.current=a}}catch(i){ce(t,e,i)}}function Mn(t,e){var n=t.ref,a=t.refCleanup;if(n!==null)if(typeof a=="function")try{a()}catch(i){ce(t,e,i)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof n=="function")try{n(null)}catch(i){ce(t,e,i)}else n.current=null}function Pd(t){var e=t.type,n=t.memoizedProps,a=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":n.autoFocus&&a.focus();break t;case"img":n.src?a.src=n.src:n.srcSet&&(a.srcset=n.srcSet)}}catch(i){ce(t,t.return,i)}}function Sr(t,e,n){try{var a=t.stateNode;Y1(a,t.type,n,e),a[Ze]=e}catch(i){ce(t,t.return,i)}}function $d(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&ha(t.type)||t.tag===4}function kr(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||$d(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&ha(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Er(t,e,n){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n).insertBefore(t,e):(e=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.appendChild(t),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=zn));else if(a!==4&&(a===27&&ha(t.type)&&(n=t.stateNode,e=null),t=t.child,t!==null))for(Er(t,e,n),t=t.sibling;t!==null;)Er(t,e,n),t=t.sibling}function pl(t,e,n){var a=t.tag;if(a===5||a===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(a!==4&&(a===27&&ha(t.type)&&(n=t.stateNode),t=t.child,t!==null))for(pl(t,e,n),t=t.sibling;t!==null;)pl(t,e,n),t=t.sibling}function _d(t){var e=t.stateNode,n=t.memoizedProps;try{for(var a=t.type,i=e.attributes;i.length;)e.removeAttributeNode(i[0]);Le(e,a,n),e[Ce]=t,e[Ze]=n}catch(o){ce(t,t.return,o)}}var On=!1,Ee=!1,Ur=!1,tf=typeof WeakSet=="function"?WeakSet:Set,ze=null;function w1(t,e){if(t=t.containerInfo,Jr=Ll,t=fu(t),ys(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else t:{n=(n=t.ownerDocument)&&n.defaultView||window;var a=n.getSelection&&n.getSelection();if(a&&a.rangeCount!==0){n=a.anchorNode;var i=a.anchorOffset,o=a.focusNode;a=a.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break t}var c=0,p=-1,B=-1,X=0,nt=0,ct=t,J=null;e:for(;;){for(var P;ct!==n||i!==0&&ct.nodeType!==3||(p=c+i),ct!==o||a!==0&&ct.nodeType!==3||(B=c+a),ct.nodeType===3&&(c+=ct.nodeValue.length),(P=ct.firstChild)!==null;)J=ct,ct=P;for(;;){if(ct===t)break e;if(J===n&&++X===i&&(p=c),J===o&&++nt===a&&(B=c),(P=ct.nextSibling)!==null)break;ct=J,J=ct.parentNode}ct=P}n=p===-1||B===-1?null:{start:p,end:B}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ir={focusedElem:t,selectionRange:n},Ll=!1,ze=e;ze!==null;)if(e=ze,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,ze=t;else for(;ze!==null;){switch(e=ze,o=e.alternate,t=e.flags,e.tag){case 0:if((t&4)!==0&&(t=e.updateQueue,t=t!==null?t.events:null,t!==null))for(n=0;n<t.length;n++)i=t[n],i.ref.impl=i.nextImpl;break;case 11:case 15:break;case 1:if((t&1024)!==0&&o!==null){t=void 0,n=e,i=o.memoizedProps,o=o.memoizedState,a=n.stateNode;try{var qt=Ra(n.type,i);t=a.getSnapshotBeforeUpdate(qt,o),a.__reactInternalSnapshotBeforeUpdate=t}catch(Xt){ce(n,n.return,Xt)}}break;case 3:if((t&1024)!==0){if(t=e.stateNode.containerInfo,n=t.nodeType,n===9)$r(t);else if(n===1)switch(t.nodeName){case"HEAD":case"HTML":case"BODY":$r(t);break;default:t.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((t&1024)!==0)throw Error(l(163))}if(t=e.sibling,t!==null){t.return=e.return,ze=t;break}ze=e.return}}function ef(t,e,n){var a=n.flags;switch(n.tag){case 0:case 11:case 15:Vn(t,n),a&4&&oo(5,n);break;case 1:if(Vn(t,n),a&4)if(t=n.stateNode,e===null)try{t.componentDidMount()}catch(c){ce(n,n.return,c)}else{var i=Ra(n.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(i,e,t.__reactInternalSnapshotBeforeUpdate)}catch(c){ce(n,n.return,c)}}a&64&&Id(n),a&512&&lo(n,n.return);break;case 3:if(Vn(t,n),a&64&&(t=n.updateQueue,t!==null)){if(e=null,n.child!==null)switch(n.child.tag){case 27:case 5:e=n.child.stateNode;break;case 1:e=n.child.stateNode}try{Ou(t,e)}catch(c){ce(n,n.return,c)}}break;case 27:e===null&&a&4&&_d(n);case 26:case 5:Vn(t,n),e===null&&a&4&&Pd(n),a&512&&lo(n,n.return);break;case 12:Vn(t,n);break;case 31:Vn(t,n),a&4&&of(t,n);break;case 13:Vn(t,n),a&4&&lf(t,n),a&64&&(t=n.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(n=C1.bind(null,n),W1(t,n))));break;case 22:if(a=n.memoizedState!==null||On,!a){e=e!==null&&e.memoizedState!==null||Ee,i=On;var o=Ee;On=a,(Ee=e)&&!o?Yn(t,n,(n.subtreeFlags&8772)!==0):Vn(t,n),On=i,Ee=o}break;case 30:break;default:Vn(t,n)}}function nf(t){var e=t.alternate;e!==null&&(t.alternate=null,nf(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&as(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var be=null,Ye=!1;function Zn(t,e,n){for(n=n.child;n!==null;)af(t,e,n),n=n.sibling}function af(t,e,n){if(Mt&&typeof Mt.onCommitFiberUnmount=="function")try{Mt.onCommitFiberUnmount(At,n)}catch{}switch(n.tag){case 26:Ee||Mn(n,e),Zn(t,e,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:Ee||Mn(n,e);var a=be,i=Ye;ha(n.type)&&(be=n.stateNode,Ye=!1),Zn(t,e,n),go(n.stateNode),be=a,Ye=i;break;case 5:Ee||Mn(n,e);case 6:if(a=be,i=Ye,be=null,Zn(t,e,n),be=a,Ye=i,be!==null)if(Ye)try{(be.nodeType===9?be.body:be.nodeName==="HTML"?be.ownerDocument.body:be).removeChild(n.stateNode)}catch(o){ce(n,e,o)}else try{be.removeChild(n.stateNode)}catch(o){ce(n,e,o)}break;case 18:be!==null&&(Ye?(t=be,Wf(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,n.stateNode),Ui(t)):Wf(be,n.stateNode));break;case 4:a=be,i=Ye,be=n.stateNode.containerInfo,Ye=!0,Zn(t,e,n),be=a,Ye=i;break;case 0:case 11:case 14:case 15:sa(2,n,e),Ee||sa(4,n,e),Zn(t,e,n);break;case 1:Ee||(Mn(n,e),a=n.stateNode,typeof a.componentWillUnmount=="function"&&Wd(n,e,a)),Zn(t,e,n);break;case 21:Zn(t,e,n);break;case 22:Ee=(a=Ee)||n.memoizedState!==null,Zn(t,e,n),Ee=a;break;default:Zn(t,e,n)}}function of(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ui(t)}catch(n){ce(e,e.return,n)}}}function lf(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ui(t)}catch(n){ce(e,e.return,n)}}function A1(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new tf),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new tf),e;default:throw Error(l(435,t.tag))}}function hl(t,e){var n=A1(t);e.forEach(function(a){if(!n.has(a)){n.add(a);var i=B1.bind(null,t,a);a.then(i,i)}})}function Fe(t,e){var n=e.deletions;if(n!==null)for(var a=0;a<n.length;a++){var i=n[a],o=t,c=e,p=c;t:for(;p!==null;){switch(p.tag){case 27:if(ha(p.type)){be=p.stateNode,Ye=!1;break t}break;case 5:be=p.stateNode,Ye=!1;break t;case 3:case 4:be=p.stateNode.containerInfo,Ye=!0;break t}p=p.return}if(be===null)throw Error(l(160));af(o,c,i),be=null,Ye=!1,o=i.alternate,o!==null&&(o.return=null),i.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)sf(e,t),e=e.sibling}var xn=null;function sf(t,e){var n=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:Fe(e,t),Ge(t),a&4&&(sa(3,t,t.return),oo(3,t),sa(5,t,t.return));break;case 1:Fe(e,t),Ge(t),a&512&&(Ee||n===null||Mn(n,n.return)),a&64&&On&&(t=t.updateQueue,t!==null&&(a=t.callbacks,a!==null&&(n=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=n===null?a:n.concat(a))));break;case 26:var i=xn;if(Fe(e,t),Ge(t),a&512&&(Ee||n===null||Mn(n,n.return)),a&4){var o=n!==null?n.memoizedState:null;if(a=t.memoizedState,n===null)if(a===null)if(t.stateNode===null){t:{a=t.type,n=t.memoizedProps,i=i.ownerDocument||i;e:switch(a){case"title":o=i.getElementsByTagName("title")[0],(!o||o[Di]||o[Ce]||o.namespaceURI==="http://www.w3.org/2000/svg"||o.hasAttribute("itemprop"))&&(o=i.createElement(a),i.head.insertBefore(o,i.querySelector("head > title"))),Le(o,a,n),o[Ce]=t,Te(o),a=o;break t;case"link":var c=sp("link","href",i).get(a+(n.href||""));if(c){for(var p=0;p<c.length;p++)if(o=c[p],o.getAttribute("href")===(n.href==null||n.href===""?null:n.href)&&o.getAttribute("rel")===(n.rel==null?null:n.rel)&&o.getAttribute("title")===(n.title==null?null:n.title)&&o.getAttribute("crossorigin")===(n.crossOrigin==null?null:n.crossOrigin)){c.splice(p,1);break e}}o=i.createElement(a),Le(o,a,n),i.head.appendChild(o);break;case"meta":if(c=sp("meta","content",i).get(a+(n.content||""))){for(p=0;p<c.length;p++)if(o=c[p],o.getAttribute("content")===(n.content==null?null:""+n.content)&&o.getAttribute("name")===(n.name==null?null:n.name)&&o.getAttribute("property")===(n.property==null?null:n.property)&&o.getAttribute("http-equiv")===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute("charset")===(n.charSet==null?null:n.charSet)){c.splice(p,1);break e}}o=i.createElement(a),Le(o,a,n),i.head.appendChild(o);break;default:throw Error(l(468,a))}o[Ce]=t,Te(o),a=o}t.stateNode=a}else rp(i,t.type,t.stateNode);else t.stateNode=lp(i,a,t.memoizedProps);else o!==a?(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,a===null?rp(i,t.type,t.stateNode):lp(i,a,t.memoizedProps)):a===null&&t.stateNode!==null&&Sr(t,t.memoizedProps,n.memoizedProps)}break;case 27:Fe(e,t),Ge(t),a&512&&(Ee||n===null||Mn(n,n.return)),n!==null&&a&4&&Sr(t,t.memoizedProps,n.memoizedProps);break;case 5:if(Fe(e,t),Ge(t),a&512&&(Ee||n===null||Mn(n,n.return)),t.flags&32){i=t.stateNode;try{Wa(i,"")}catch(qt){ce(t,t.return,qt)}}a&4&&t.stateNode!=null&&(i=t.memoizedProps,Sr(t,i,n!==null?n.memoizedProps:i)),a&1024&&(Ur=!0);break;case 6:if(Fe(e,t),Ge(t),a&4){if(t.stateNode===null)throw Error(l(162));a=t.memoizedProps,n=t.stateNode;try{n.nodeValue=a}catch(qt){ce(t,t.return,qt)}}break;case 3:if(Cl=null,i=xn,xn=Tl(e.containerInfo),Fe(e,t),xn=i,Ge(t),a&4&&n!==null&&n.memoizedState.isDehydrated)try{Ui(e.containerInfo)}catch(qt){ce(t,t.return,qt)}Ur&&(Ur=!1,rf(t));break;case 4:a=xn,xn=Tl(t.stateNode.containerInfo),Fe(e,t),Ge(t),xn=a;break;case 12:Fe(e,t),Ge(t);break;case 31:Fe(e,t),Ge(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,hl(t,a)));break;case 13:Fe(e,t),Ge(t),t.child.flags&8192&&t.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&(gl=A()),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,hl(t,a)));break;case 22:i=t.memoizedState!==null;var B=n!==null&&n.memoizedState!==null,X=On,nt=Ee;if(On=X||i,Ee=nt||B,Fe(e,t),Ee=nt,On=X,Ge(t),a&8192)t:for(e=t.stateNode,e._visibility=i?e._visibility&-2:e._visibility|1,i&&(n===null||B||On||Ee||Ha(t)),n=null,e=t;;){if(e.tag===5||e.tag===26){if(n===null){B=n=e;try{if(o=B.stateNode,i)c=o.style,typeof c.setProperty=="function"?c.setProperty("display","none","important"):c.display="none";else{p=B.stateNode;var ct=B.memoizedProps.style,J=ct!=null&&ct.hasOwnProperty("display")?ct.display:null;p.style.display=J==null||typeof J=="boolean"?"":(""+J).trim()}}catch(qt){ce(B,B.return,qt)}}}else if(e.tag===6){if(n===null){B=e;try{B.stateNode.nodeValue=i?"":B.memoizedProps}catch(qt){ce(B,B.return,qt)}}}else if(e.tag===18){if(n===null){B=e;try{var P=B.stateNode;i?Pf(P,!0):Pf(B.stateNode,!1)}catch(qt){ce(B,B.return,qt)}}}else if((e.tag!==22&&e.tag!==23||e.memoizedState===null||e===t)&&e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break t;for(;e.sibling===null;){if(e.return===null||e.return===t)break t;n===e&&(n=null),e=e.return}n===e&&(n=null),e.sibling.return=e.return,e=e.sibling}a&4&&(a=t.updateQueue,a!==null&&(n=a.retryQueue,n!==null&&(a.retryQueue=null,hl(t,n))));break;case 19:Fe(e,t),Ge(t),a&4&&(a=t.updateQueue,a!==null&&(t.updateQueue=null,hl(t,a)));break;case 30:break;case 21:break;default:Fe(e,t),Ge(t)}}function Ge(t){var e=t.flags;if(e&2){try{for(var n,a=t.return;a!==null;){if($d(a)){n=a;break}a=a.return}if(n==null)throw Error(l(160));switch(n.tag){case 27:var i=n.stateNode,o=kr(t);pl(t,o,i);break;case 5:var c=n.stateNode;n.flags&32&&(Wa(c,""),n.flags&=-33);var p=kr(t);pl(t,p,c);break;case 3:case 4:var B=n.stateNode.containerInfo,X=kr(t);Er(t,X,B);break;default:throw Error(l(161))}}catch(nt){ce(t,t.return,nt)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function rf(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;rf(e),e.tag===5&&e.flags&1024&&e.stateNode.reset(),t=t.sibling}}function Vn(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)ef(t,e.alternate,e),e=e.sibling}function Ha(t){for(t=t.child;t!==null;){var e=t;switch(e.tag){case 0:case 11:case 14:case 15:sa(4,e,e.return),Ha(e);break;case 1:Mn(e,e.return);var n=e.stateNode;typeof n.componentWillUnmount=="function"&&Wd(e,e.return,n),Ha(e);break;case 27:go(e.stateNode);case 26:case 5:Mn(e,e.return),Ha(e);break;case 22:e.memoizedState===null&&Ha(e);break;case 30:Ha(e);break;default:Ha(e)}t=t.sibling}}function Yn(t,e,n){for(n=n&&(e.subtreeFlags&8772)!==0,e=e.child;e!==null;){var a=e.alternate,i=t,o=e,c=o.flags;switch(o.tag){case 0:case 11:case 15:Yn(i,o,n),oo(4,o);break;case 1:if(Yn(i,o,n),a=o,i=a.stateNode,typeof i.componentDidMount=="function")try{i.componentDidMount()}catch(X){ce(a,a.return,X)}if(a=o,i=a.updateQueue,i!==null){var p=a.stateNode;try{var B=i.shared.hiddenCallbacks;if(B!==null)for(i.shared.hiddenCallbacks=null,i=0;i<B.length;i++)Nu(B[i],p)}catch(X){ce(a,a.return,X)}}n&&c&64&&Id(o),lo(o,o.return);break;case 27:_d(o);case 26:case 5:Yn(i,o,n),n&&a===null&&c&4&&Pd(o),lo(o,o.return);break;case 12:Yn(i,o,n);break;case 31:Yn(i,o,n),n&&c&4&&of(i,o);break;case 13:Yn(i,o,n),n&&c&4&&lf(i,o);break;case 22:o.memoizedState===null&&Yn(i,o,n),lo(o,o.return);break;case 30:break;default:Yn(i,o,n)}e=e.sibling}}function Tr(t,e){var n=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==n&&(t!=null&&t.refCount++,n!=null&&Qi(n))}function zr(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Qi(t))}function vn(t,e,n,a){if(e.subtreeFlags&10256)for(e=e.child;e!==null;)cf(t,e,n,a),e=e.sibling}function cf(t,e,n,a){var i=e.flags;switch(e.tag){case 0:case 11:case 15:vn(t,e,n,a),i&2048&&oo(9,e);break;case 1:vn(t,e,n,a);break;case 3:vn(t,e,n,a),i&2048&&(t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Qi(t)));break;case 12:if(i&2048){vn(t,e,n,a),t=e.stateNode;try{var o=e.memoizedProps,c=o.id,p=o.onPostCommit;typeof p=="function"&&p(c,e.alternate===null?"mount":"update",t.passiveEffectDuration,-0)}catch(B){ce(e,e.return,B)}}else vn(t,e,n,a);break;case 31:vn(t,e,n,a);break;case 13:vn(t,e,n,a);break;case 23:break;case 22:o=e.stateNode,c=e.alternate,e.memoizedState!==null?o._visibility&2?vn(t,e,n,a):so(t,e):o._visibility&2?vn(t,e,n,a):(o._visibility|=2,gi(t,e,n,a,(e.subtreeFlags&10256)!==0||!1)),i&2048&&Tr(c,e);break;case 24:vn(t,e,n,a),i&2048&&zr(e.alternate,e);break;default:vn(t,e,n,a)}}function gi(t,e,n,a,i){for(i=i&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var o=t,c=e,p=n,B=a,X=c.flags;switch(c.tag){case 0:case 11:case 15:gi(o,c,p,B,i),oo(8,c);break;case 23:break;case 22:var nt=c.stateNode;c.memoizedState!==null?nt._visibility&2?gi(o,c,p,B,i):so(o,c):(nt._visibility|=2,gi(o,c,p,B,i)),i&&X&2048&&Tr(c.alternate,c);break;case 24:gi(o,c,p,B,i),i&&X&2048&&zr(c.alternate,c);break;default:gi(o,c,p,B,i)}e=e.sibling}}function so(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var n=t,a=e,i=a.flags;switch(a.tag){case 22:so(n,a),i&2048&&Tr(a.alternate,a);break;case 24:so(n,a),i&2048&&zr(a.alternate,a);break;default:so(n,a)}e=e.sibling}}var ro=8192;function bi(t,e,n){if(t.subtreeFlags&ro)for(t=t.child;t!==null;)uf(t,e,n),t=t.sibling}function uf(t,e,n){switch(t.tag){case 26:bi(t,e,n),t.flags&ro&&t.memoizedState!==null&&rh(n,xn,t.memoizedState,t.memoizedProps);break;case 5:bi(t,e,n);break;case 3:case 4:var a=xn;xn=Tl(t.stateNode.containerInfo),bi(t,e,n),xn=a;break;case 22:t.memoizedState===null&&(a=t.alternate,a!==null&&a.memoizedState!==null?(a=ro,ro=16777216,bi(t,e,n),ro=a):bi(t,e,n));break;default:bi(t,e,n)}}function df(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function co(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];ze=a,pf(a,t)}df(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)ff(t),t=t.sibling}function ff(t){switch(t.tag){case 0:case 11:case 15:co(t),t.flags&2048&&sa(9,t,t.return);break;case 3:co(t);break;case 12:co(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,ml(t)):co(t);break;default:co(t)}}function ml(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var n=0;n<e.length;n++){var a=e[n];ze=a,pf(a,t)}df(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:sa(8,e,e.return),ml(e);break;case 22:n=e.stateNode,n._visibility&2&&(n._visibility&=-3,ml(e));break;default:ml(e)}t=t.sibling}}function pf(t,e){for(;ze!==null;){var n=ze;switch(n.tag){case 0:case 11:case 15:sa(8,n,e);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var a=n.memoizedState.cachePool.pool;a!=null&&a.refCount++}break;case 24:Qi(n.memoizedState.cache)}if(a=n.child,a!==null)a.return=n,ze=a;else t:for(n=t;ze!==null;){a=ze;var i=a.sibling,o=a.return;if(nf(a),a===n){ze=null;break t}if(i!==null){i.return=o,ze=i;break t}ze=o}}}var M1={getCacheForType:function(t){var e=je(Me),n=e.data.get(t);return n===void 0&&(n=t(),e.data.set(t,n)),n},cacheSignal:function(){return je(Me).controller.signal}},S1=typeof WeakMap=="function"?WeakMap:Map,se=0,pe=null,Pt=null,_t=0,re=0,$e=null,ra=!1,xi=!1,Cr=!1,Fn=0,ve=0,ca=0,qa=0,Br=0,_e=0,vi=0,uo=null,Xe=null,jr=!1,gl=0,hf=0,bl=1/0,xl=null,ua=null,Ue=0,da=null,yi=null,Gn=0,Dr=0,Lr=null,mf=null,fo=0,Rr=null;function tn(){return(se&2)!==0&&_t!==0?_t&-_t:q.T!==null?Vr():Cc()}function gf(){if(_e===0)if((_t&536870912)===0||ne){var t=Kt;Kt<<=1,(Kt&3932160)===0&&(Kt=262144),_e=t}else _e=536870912;return t=We.current,t!==null&&(t.flags|=32),_e}function Qe(t,e,n){(t===pe&&(re===2||re===9)||t.cancelPendingCommit!==null)&&(wi(t,0),fa(t,_t,_e,!1)),yn(t,n),((se&2)===0||t!==pe)&&(t===pe&&((se&2)===0&&(qa|=n),ve===4&&fa(t,_t,_e,!1)),Sn(t))}function bf(t,e,n){if((se&6)!==0)throw Error(l(327));var a=!n&&(e&127)===0&&(e&t.expiredLanes)===0||ee(t,e),i=a?U1(t,e):qr(t,e,!0),o=a;do{if(i===0){xi&&!a&&fa(t,e,0,!1);break}else{if(n=t.current.alternate,o&&!k1(n)){i=qr(t,e,!1),o=!1;continue}if(i===2){if(o=e,t.errorRecoveryDisabledLanes&o)var c=0;else c=t.pendingLanes&-536870913,c=c!==0?c:c&536870912?536870912:0;if(c!==0){e=c;t:{var p=t;i=uo;var B=p.current.memoizedState.isDehydrated;if(B&&(wi(p,c).flags|=256),c=qr(p,c,!1),c!==2){if(Cr&&!B){p.errorRecoveryDisabledLanes|=o,qa|=o,i=4;break t}o=Xe,Xe=i,o!==null&&(Xe===null?Xe=o:Xe.push.apply(Xe,o))}i=c}if(o=!1,i!==2)continue}}if(i===1){wi(t,0),fa(t,e,0,!0);break}t:{switch(a=t,o=i,o){case 0:case 1:throw Error(l(345));case 4:if((e&4194048)!==e)break;case 6:fa(a,e,_e,!ra);break t;case 2:Xe=null;break;case 3:case 5:break;default:throw Error(l(329))}if((e&62914560)===e&&(i=gl+300-A(),10<i)){if(fa(a,e,_e,!ra),he(a,0,!0)!==0)break t;Gn=e,a.timeoutHandle=Jf(xf.bind(null,a,n,Xe,xl,jr,e,_e,qa,vi,ra,o,"Throttled",-0,0),i);break t}xf(a,n,Xe,xl,jr,e,_e,qa,vi,ra,o,null,-0,0)}}break}while(!0);Sn(t)}function xf(t,e,n,a,i,o,c,p,B,X,nt,ct,J,P){if(t.timeoutHandle=-1,ct=e.subtreeFlags,ct&8192||(ct&16785408)===16785408){ct={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:zn},uf(e,o,ct);var qt=(o&62914560)===o?gl-A():(o&4194048)===o?hf-A():0;if(qt=ch(ct,qt),qt!==null){Gn=o,t.cancelPendingCommit=qt(Ef.bind(null,t,e,o,n,a,i,c,p,B,nt,ct,null,J,P)),fa(t,o,c,!X);return}}Ef(t,e,o,n,a,i,c,p,B)}function k1(t){for(var e=t;;){var n=e.tag;if((n===0||n===11||n===15)&&e.flags&16384&&(n=e.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var a=0;a<n.length;a++){var i=n[a],o=i.getSnapshot;i=i.value;try{if(!Je(o(),i))return!1}catch{return!1}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function fa(t,e,n,a){e&=~Br,e&=~qa,t.suspendedLanes|=e,t.pingedLanes&=~e,a&&(t.warmLanes|=e),a=t.expirationTimes;for(var i=e;0<i;){var o=31-vt(i),c=1<<o;a[o]=-1,i&=~c}n!==0&&ji(t,n,e)}function vl(){return(se&6)===0?(po(0),!1):!0}function Hr(){if(Pt!==null){if(re===0)var t=Pt.return;else t=Pt,Dn=Ta=null,$s(t),di=null,Ji=0,t=Pt;for(;t!==null;)Jd(t.alternate,t),t=t.return;Pt=null}}function wi(t,e){var n=t.timeoutHandle;n!==-1&&(t.timeoutHandle=-1,X1(n)),n=t.cancelPendingCommit,n!==null&&(t.cancelPendingCommit=null,n()),Gn=0,Hr(),pe=t,Pt=n=Bn(t.current,null),_t=e,re=0,$e=null,ra=!1,xi=ee(t,e),Cr=!1,vi=_e=Br=qa=ca=ve=0,Xe=uo=null,jr=!1,(e&8)!==0&&(e|=e&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=e;0<a;){var i=31-vt(a),o=1<<i;e|=t[i],a&=~o}return Fn=e,Zo(),n}function vf(t,e){It=null,q.H=no,e===ui||e===Jo?(e=Lu(),re=3):e===Zs?(e=Lu(),re=4):re=e===hr?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,$e=e,Pt===null&&(ve=1,rl(t,sn(e,t.current)))}function yf(){var t=We.current;return t===null?!0:(_t&4194048)===_t?dn===null:(_t&62914560)===_t||(_t&536870912)!==0?t===dn:!1}function wf(){var t=q.H;return q.H=no,t===null?no:t}function Af(){var t=q.A;return q.A=M1,t}function yl(){ve=4,ra||(_t&4194048)!==_t&&We.current!==null||(xi=!0),(ca&134217727)===0&&(qa&134217727)===0||pe===null||fa(pe,_t,_e,!1)}function qr(t,e,n){var a=se;se|=2;var i=wf(),o=Af();(pe!==t||_t!==e)&&(xl=null,wi(t,e)),e=!1;var c=ve;t:do try{if(re!==0&&Pt!==null){var p=Pt,B=$e;switch(re){case 8:Hr(),c=6;break t;case 3:case 2:case 9:case 6:We.current===null&&(e=!0);var X=re;if(re=0,$e=null,Ai(t,p,B,X),n&&xi){c=0;break t}break;default:X=re,re=0,$e=null,Ai(t,p,B,X)}}E1(),c=ve;break}catch(nt){vf(t,nt)}while(!0);return e&&t.shellSuspendCounter++,Dn=Ta=null,se=a,q.H=i,q.A=o,Pt===null&&(pe=null,_t=0,Zo()),c}function E1(){for(;Pt!==null;)Mf(Pt)}function U1(t,e){var n=se;se|=2;var a=wf(),i=Af();pe!==t||_t!==e?(xl=null,bl=A()+500,wi(t,e)):xi=ee(t,e);t:do try{if(re!==0&&Pt!==null){e=Pt;var o=$e;e:switch(re){case 1:re=0,$e=null,Ai(t,e,o,1);break;case 2:case 9:if(ju(o)){re=0,$e=null,Sf(e);break}e=function(){re!==2&&re!==9||pe!==t||(re=7),Sn(t)},o.then(e,e);break t;case 3:re=7;break t;case 4:re=5;break t;case 7:ju(o)?(re=0,$e=null,Sf(e)):(re=0,$e=null,Ai(t,e,o,7));break;case 5:var c=null;switch(Pt.tag){case 26:c=Pt.memoizedState;case 5:case 27:var p=Pt;if(c?cp(c):p.stateNode.complete){re=0,$e=null;var B=p.sibling;if(B!==null)Pt=B;else{var X=p.return;X!==null?(Pt=X,wl(X)):Pt=null}break e}}re=0,$e=null,Ai(t,e,o,5);break;case 6:re=0,$e=null,Ai(t,e,o,6);break;case 8:Hr(),ve=6;break t;default:throw Error(l(462))}}T1();break}catch(nt){vf(t,nt)}while(!0);return Dn=Ta=null,q.H=a,q.A=i,se=n,Pt!==null?0:(pe=null,_t=0,Zo(),ve)}function T1(){for(;Pt!==null&&!w();)Mf(Pt)}function Mf(t){var e=Qd(t.alternate,t,Fn);t.memoizedProps=t.pendingProps,e===null?wl(t):Pt=e}function Sf(t){var e=t,n=e.alternate;switch(e.tag){case 15:case 0:e=Zd(n,e,e.pendingProps,e.type,void 0,_t);break;case 11:e=Zd(n,e,e.pendingProps,e.type.render,e.ref,_t);break;case 5:$s(e);default:Jd(n,e),e=Pt=wu(e,Fn),e=Qd(n,e,Fn)}t.memoizedProps=t.pendingProps,e===null?wl(t):Pt=e}function Ai(t,e,n,a){Dn=Ta=null,$s(e),di=null,Ji=0;var i=e.return;try{if(g1(t,i,e,n,_t)){ve=1,rl(t,sn(n,t.current)),Pt=null;return}}catch(o){if(i!==null)throw Pt=i,o;ve=1,rl(t,sn(n,t.current)),Pt=null;return}e.flags&32768?(ne||a===1?t=!0:xi||(_t&536870912)!==0?t=!1:(ra=t=!0,(a===2||a===9||a===3||a===6)&&(a=We.current,a!==null&&a.tag===13&&(a.flags|=16384))),kf(e,t)):wl(e)}function wl(t){var e=t;do{if((e.flags&32768)!==0){kf(e,ra);return}t=e.return;var n=v1(e.alternate,e,Fn);if(n!==null){Pt=n;return}if(e=e.sibling,e!==null){Pt=e;return}Pt=e=t}while(e!==null);ve===0&&(ve=5)}function kf(t,e){do{var n=y1(t.alternate,t);if(n!==null){n.flags&=32767,Pt=n;return}if(n=t.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!e&&(t=t.sibling,t!==null)){Pt=t;return}Pt=t=n}while(t!==null);ve=6,Pt=null}function Ef(t,e,n,a,i,o,c,p,B){t.cancelPendingCommit=null;do Al();while(Ue!==0);if((se&6)!==0)throw Error(l(327));if(e!==null){if(e===t.current)throw Error(l(177));if(o=e.lanes|e.childLanes,o|=ks,_l(t,n,o,c,p,B),t===pe&&(Pt=pe=null,_t=0),yi=e,da=t,Gn=n,Dr=o,Lr=i,mf=a,(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?(t.callbackNode=null,t.callbackPriority=0,j1(at,function(){return Bf(),null})):(t.callbackNode=null,t.callbackPriority=0),a=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||a){a=q.T,q.T=null,i=_.p,_.p=2,c=se,se|=4;try{w1(t,e,n)}finally{se=c,_.p=i,q.T=a}}Ue=1,Uf(),Tf(),zf()}}function Uf(){if(Ue===1){Ue=0;var t=da,e=yi,n=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||n){n=q.T,q.T=null;var a=_.p;_.p=2;var i=se;se|=4;try{sf(e,t);var o=Ir,c=fu(t.containerInfo),p=o.focusedElem,B=o.selectionRange;if(c!==p&&p&&p.ownerDocument&&du(p.ownerDocument.documentElement,p)){if(B!==null&&ys(p)){var X=B.start,nt=B.end;if(nt===void 0&&(nt=X),"selectionStart"in p)p.selectionStart=X,p.selectionEnd=Math.min(nt,p.value.length);else{var ct=p.ownerDocument||document,J=ct&&ct.defaultView||window;if(J.getSelection){var P=J.getSelection(),qt=p.textContent.length,Xt=Math.min(B.start,qt),fe=B.end===void 0?Xt:Math.min(B.end,qt);!P.extend&&Xt>fe&&(c=fe,fe=Xt,Xt=c);var O=uu(p,Xt),L=uu(p,fe);if(O&&L&&(P.rangeCount!==1||P.anchorNode!==O.node||P.anchorOffset!==O.offset||P.focusNode!==L.node||P.focusOffset!==L.offset)){var G=ct.createRange();G.setStart(O.node,O.offset),P.removeAllRanges(),Xt>fe?(P.addRange(G),P.extend(L.node,L.offset)):(G.setEnd(L.node,L.offset),P.addRange(G))}}}}for(ct=[],P=p;P=P.parentNode;)P.nodeType===1&&ct.push({element:P,left:P.scrollLeft,top:P.scrollTop});for(typeof p.focus=="function"&&p.focus(),p=0;p<ct.length;p++){var rt=ct[p];rt.element.scrollLeft=rt.left,rt.element.scrollTop=rt.top}}Ll=!!Jr,Ir=Jr=null}finally{se=i,_.p=a,q.T=n}}t.current=e,Ue=2}}function Tf(){if(Ue===2){Ue=0;var t=da,e=yi,n=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||n){n=q.T,q.T=null;var a=_.p;_.p=2;var i=se;se|=4;try{ef(t,e.alternate,e)}finally{se=i,_.p=a,q.T=n}}Ue=3}}function zf(){if(Ue===4||Ue===3){Ue=0,tt();var t=da,e=yi,n=Gn,a=mf;(e.subtreeFlags&10256)!==0||(e.flags&10256)!==0?Ue=5:(Ue=0,yi=da=null,Cf(t,t.pendingLanes));var i=t.pendingLanes;if(i===0&&(ua=null),es(n),e=e.stateNode,Mt&&typeof Mt.onCommitFiberRoot=="function")try{Mt.onCommitFiberRoot(At,e,void 0,(e.current.flags&128)===128)}catch{}if(a!==null){e=q.T,i=_.p,_.p=2,q.T=null;try{for(var o=t.onRecoverableError,c=0;c<a.length;c++){var p=a[c];o(p.value,{componentStack:p.stack})}}finally{q.T=e,_.p=i}}(Gn&3)!==0&&Al(),Sn(t),i=t.pendingLanes,(n&261930)!==0&&(i&42)!==0?t===Rr?fo++:(fo=0,Rr=t):fo=0,po(0)}}function Cf(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Qi(e)))}function Al(){return Uf(),Tf(),zf(),Bf()}function Bf(){if(Ue!==5)return!1;var t=da,e=Dr;Dr=0;var n=es(Gn),a=q.T,i=_.p;try{_.p=32>n?32:n,q.T=null,n=Lr,Lr=null;var o=da,c=Gn;if(Ue=0,yi=da=null,Gn=0,(se&6)!==0)throw Error(l(331));var p=se;if(se|=4,ff(o.current),cf(o,o.current,c,n),se=p,po(0,!1),Mt&&typeof Mt.onPostCommitFiberRoot=="function")try{Mt.onPostCommitFiberRoot(At,o)}catch{}return!0}finally{_.p=i,q.T=a,Cf(t,e)}}function jf(t,e,n){e=sn(n,e),e=pr(t.stateNode,e,2),t=ia(t,e,2),t!==null&&(yn(t,2),Sn(t))}function ce(t,e,n){if(t.tag===3)jf(t,t,n);else for(;e!==null;){if(e.tag===3){jf(e,t,n);break}else if(e.tag===1){var a=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof a.componentDidCatch=="function"&&(ua===null||!ua.has(a))){t=sn(n,t),n=jd(2),a=ia(e,n,2),a!==null&&(Dd(n,a,e,t),yn(a,2),Sn(a));break}}e=e.return}}function Nr(t,e,n){var a=t.pingCache;if(a===null){a=t.pingCache=new S1;var i=new Set;a.set(e,i)}else i=a.get(e),i===void 0&&(i=new Set,a.set(e,i));i.has(n)||(Cr=!0,i.add(n),t=z1.bind(null,t,e,n),e.then(t,t))}function z1(t,e,n){var a=t.pingCache;a!==null&&a.delete(e),t.pingedLanes|=t.suspendedLanes&n,t.warmLanes&=~n,pe===t&&(_t&n)===n&&(ve===4||ve===3&&(_t&62914560)===_t&&300>A()-gl?(se&2)===0&&wi(t,0):Br|=n,vi===_t&&(vi=0)),Sn(t)}function Df(t,e){e===0&&(e=Ke()),t=ka(t,e),t!==null&&(yn(t,e),Sn(t))}function C1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Df(t,n)}function B1(t,e){var n=0;switch(t.tag){case 31:case 13:var a=t.stateNode,i=t.memoizedState;i!==null&&(n=i.retryLane);break;case 19:a=t.stateNode;break;case 22:a=t.stateNode._retryCache;break;default:throw Error(l(314))}a!==null&&a.delete(e),Df(t,n)}function j1(t,e){return et(t,e)}var Ml=null,Mi=null,Or=!1,Sl=!1,Zr=!1,pa=0;function Sn(t){t!==Mi&&t.next===null&&(Mi===null?Ml=Mi=t:Mi=Mi.next=t),Sl=!0,Or||(Or=!0,L1())}function po(t,e){if(!Zr&&Sl){Zr=!0;do for(var n=!1,a=Ml;a!==null;){if(t!==0){var i=a.pendingLanes;if(i===0)var o=0;else{var c=a.suspendedLanes,p=a.pingedLanes;o=(1<<31-vt(42|t)+1)-1,o&=i&~(c&~p),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(n=!0,qf(a,o))}else o=_t,o=he(a,a===pe?o:0,a.cancelPendingCommit!==null||a.timeoutHandle!==-1),(o&3)===0||ee(a,o)||(n=!0,qf(a,o));a=a.next}while(n);Zr=!1}}function D1(){Lf()}function Lf(){Sl=Or=!1;var t=0;pa!==0&&G1()&&(t=pa);for(var e=A(),n=null,a=Ml;a!==null;){var i=a.next,o=Rf(a,e);o===0?(a.next=null,n===null?Ml=i:n.next=i,i===null&&(Mi=n)):(n=a,(t!==0||(o&3)!==0)&&(Sl=!0)),a=i}Ue!==0&&Ue!==5||po(t),pa!==0&&(pa=0)}function Rf(t,e){for(var n=t.suspendedLanes,a=t.pingedLanes,i=t.expirationTimes,o=t.pendingLanes&-62914561;0<o;){var c=31-vt(o),p=1<<c,B=i[c];B===-1?((p&n)===0||(p&a)!==0)&&(i[c]=qe(p,e)):B<=e&&(t.expiredLanes|=p),o&=~p}if(e=pe,n=_t,n=he(t,t===e?n:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a=t.callbackNode,n===0||t===e&&(re===2||re===9)||t.cancelPendingCommit!==null)return a!==null&&a!==null&&dt(a),t.callbackNode=null,t.callbackPriority=0;if((n&3)===0||ee(t,n)){if(e=n&-n,e===t.callbackPriority)return e;switch(a!==null&&dt(a),es(n)){case 2:case 8:n=K;break;case 32:n=at;break;case 268435456:n=I;break;default:n=at}return a=Hf.bind(null,t),n=et(n,a),t.callbackPriority=e,t.callbackNode=n,e}return a!==null&&a!==null&&dt(a),t.callbackPriority=2,t.callbackNode=null,2}function Hf(t,e){if(Ue!==0&&Ue!==5)return t.callbackNode=null,t.callbackPriority=0,null;var n=t.callbackNode;if(Al()&&t.callbackNode!==n)return null;var a=_t;return a=he(t,t===pe?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),a===0?null:(bf(t,a,e),Rf(t,A()),t.callbackNode!=null&&t.callbackNode===n?Hf.bind(null,t):null)}function qf(t,e){if(Al())return null;bf(t,e,!0)}function L1(){Q1(function(){(se&6)!==0?et(Q,D1):Lf()})}function Vr(){if(pa===0){var t=ri;t===0&&(t=zt,zt<<=1,(zt&261888)===0&&(zt=256)),pa=t}return pa}function Nf(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:jo(""+t)}function Of(t,e){var n=e.ownerDocument.createElement("input");return n.name=e.name,n.value=e.value,t.id&&n.setAttribute("form",t.id),e.parentNode.insertBefore(n,e),t=new FormData(t),n.parentNode.removeChild(n),t}function R1(t,e,n,a,i){if(e==="submit"&&n&&n.stateNode===i){var o=Nf((i[Ze]||null).action),c=a.submitter;c&&(e=(e=c[Ze]||null)?Nf(e.formAction):c.getAttribute("formAction"),e!==null&&(o=e,c=null));var p=new Ho("action","action",null,a,i);t.push({event:p,listeners:[{instance:null,listener:function(){if(a.defaultPrevented){if(pa!==0){var B=c?Of(i,c):new FormData(i);sr(n,{pending:!0,data:B,method:i.method,action:o},null,B)}}else typeof o=="function"&&(p.preventDefault(),B=c?Of(i,c):new FormData(i),sr(n,{pending:!0,data:B,method:i.method,action:o},o,B))},currentTarget:i}]})}}for(var Yr=0;Yr<Ss.length;Yr++){var Fr=Ss[Yr],H1=Fr.toLowerCase(),q1=Fr[0].toUpperCase()+Fr.slice(1);bn(H1,"on"+q1)}bn(mu,"onAnimationEnd"),bn(gu,"onAnimationIteration"),bn(bu,"onAnimationStart"),bn("dblclick","onDoubleClick"),bn("focusin","onFocus"),bn("focusout","onBlur"),bn(_0,"onTransitionRun"),bn(t1,"onTransitionStart"),bn(e1,"onTransitionCancel"),bn(xu,"onTransitionEnd"),Ja("onMouseEnter",["mouseout","mouseover"]),Ja("onMouseLeave",["mouseout","mouseover"]),Ja("onPointerEnter",["pointerout","pointerover"]),Ja("onPointerLeave",["pointerout","pointerover"]),wa("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),wa("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),wa("onBeforeInput",["compositionend","keypress","textInput","paste"]),wa("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),wa("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),wa("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ho="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),N1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ho));function Zf(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var a=t[n],i=a.event;a=a.listeners;t:{var o=void 0;if(e)for(var c=a.length-1;0<=c;c--){var p=a[c],B=p.instance,X=p.currentTarget;if(p=p.listener,B!==o&&i.isPropagationStopped())break t;o=p,i.currentTarget=X;try{o(i)}catch(nt){Oo(nt)}i.currentTarget=null,o=B}else for(c=0;c<a.length;c++){if(p=a[c],B=p.instance,X=p.currentTarget,p=p.listener,B!==o&&i.isPropagationStopped())break t;o=p,i.currentTarget=X;try{o(i)}catch(nt){Oo(nt)}i.currentTarget=null,o=B}}}}function $t(t,e){var n=e[ns];n===void 0&&(n=e[ns]=new Set);var a=t+"__bubble";n.has(a)||(Vf(e,t,2,!1),n.add(a))}function Gr(t,e,n){var a=0;e&&(a|=4),Vf(n,t,a,e)}var kl="_reactListening"+Math.random().toString(36).slice(2);function Xr(t){if(!t[kl]){t[kl]=!0,Dc.forEach(function(n){n!=="selectionchange"&&(N1.has(n)||Gr(n,!1,t),Gr(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[kl]||(e[kl]=!0,Gr("selectionchange",!1,e))}}function Vf(t,e,n,a){switch(gp(e)){case 2:var i=fh;break;case 8:i=ph;break;default:i=lc}n=i.bind(null,e,n,t),i=void 0,!ds||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),a?i!==void 0?t.addEventListener(e,n,{capture:!0,passive:i}):t.addEventListener(e,n,!0):i!==void 0?t.addEventListener(e,n,{passive:i}):t.addEventListener(e,n,!1)}function Qr(t,e,n,a,i){var o=a;if((e&1)===0&&(e&2)===0&&a!==null)t:for(;;){if(a===null)return;var c=a.tag;if(c===3||c===4){var p=a.stateNode.containerInfo;if(p===i)break;if(c===4)for(c=a.return;c!==null;){var B=c.tag;if((B===3||B===4)&&c.stateNode.containerInfo===i)return;c=c.return}for(;p!==null;){if(c=Xa(p),c===null)return;if(B=c.tag,B===5||B===6||B===26||B===27){a=o=c;continue t}p=p.parentNode}}a=a.return}Xc(function(){var X=o,nt=cs(n),ct=[];t:{var J=vu.get(t);if(J!==void 0){var P=Ho,qt=t;switch(t){case"keypress":if(Lo(n)===0)break t;case"keydown":case"keyup":P=B0;break;case"focusin":qt="focus",P=ms;break;case"focusout":qt="blur",P=ms;break;case"beforeblur":case"afterblur":P=ms;break;case"click":if(n.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":P=Jc;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":P=v0;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":P=L0;break;case mu:case gu:case bu:P=A0;break;case xu:P=H0;break;case"scroll":case"scrollend":P=b0;break;case"wheel":P=N0;break;case"copy":case"cut":case"paste":P=S0;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":P=Wc;break;case"toggle":case"beforetoggle":P=Z0}var Xt=(e&4)!==0,fe=!Xt&&(t==="scroll"||t==="scrollend"),O=Xt?J!==null?J+"Capture":null:J;Xt=[];for(var L=X,G;L!==null;){var rt=L;if(G=rt.stateNode,rt=rt.tag,rt!==5&&rt!==26&&rt!==27||G===null||O===null||(rt=Ri(L,O),rt!=null&&Xt.push(mo(L,rt,G))),fe)break;L=L.return}0<Xt.length&&(J=new P(J,qt,null,n,nt),ct.push({event:J,listeners:Xt}))}}if((e&7)===0){t:{if(J=t==="mouseover"||t==="pointerover",P=t==="mouseout"||t==="pointerout",J&&n!==rs&&(qt=n.relatedTarget||n.fromElement)&&(Xa(qt)||qt[Ga]))break t;if((P||J)&&(J=nt.window===nt?nt:(J=nt.ownerDocument)?J.defaultView||J.parentWindow:window,P?(qt=n.relatedTarget||n.toElement,P=X,qt=qt?Xa(qt):null,qt!==null&&(fe=m(qt),Xt=qt.tag,qt!==fe||Xt!==5&&Xt!==27&&Xt!==6)&&(qt=null)):(P=null,qt=X),P!==qt)){if(Xt=Jc,rt="onMouseLeave",O="onMouseEnter",L="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=Wc,rt="onPointerLeave",O="onPointerEnter",L="pointer"),fe=P==null?J:Li(P),G=qt==null?J:Li(qt),J=new Xt(rt,L+"leave",P,n,nt),J.target=fe,J.relatedTarget=G,rt=null,Xa(nt)===X&&(Xt=new Xt(O,L+"enter",qt,n,nt),Xt.target=G,Xt.relatedTarget=fe,rt=Xt),fe=rt,P&&qt)e:{for(Xt=O1,O=P,L=qt,G=0,rt=O;rt;rt=Xt(rt))G++;rt=0;for(var Ft=L;Ft;Ft=Xt(Ft))rt++;for(;0<G-rt;)O=Xt(O),G--;for(;0<rt-G;)L=Xt(L),rt--;for(;G--;){if(O===L||L!==null&&O===L.alternate){Xt=O;break e}O=Xt(O),L=Xt(L)}Xt=null}else Xt=null;P!==null&&Yf(ct,J,P,Xt,!1),qt!==null&&fe!==null&&Yf(ct,fe,qt,Xt,!0)}}t:{if(J=X?Li(X):window,P=J.nodeName&&J.nodeName.toLowerCase(),P==="select"||P==="input"&&J.type==="file")var ie=iu;else if(nu(J))if(ou)ie=W0;else{ie=J0;var Ot=K0}else P=J.nodeName,!P||P.toLowerCase()!=="input"||J.type!=="checkbox"&&J.type!=="radio"?X&&ss(X.elementType)&&(ie=iu):ie=I0;if(ie&&(ie=ie(t,X))){au(ct,ie,n,nt);break t}Ot&&Ot(t,J,X),t==="focusout"&&X&&J.type==="number"&&X.memoizedProps.value!=null&&ls(J,"number",J.value)}switch(Ot=X?Li(X):window,t){case"focusin":(nu(Ot)||Ot.contentEditable==="true")&&(ti=Ot,ws=X,Fi=null);break;case"focusout":Fi=ws=ti=null;break;case"mousedown":As=!0;break;case"contextmenu":case"mouseup":case"dragend":As=!1,pu(ct,n,nt);break;case"selectionchange":if($0)break;case"keydown":case"keyup":pu(ct,n,nt)}var Wt;if(bs)t:{switch(t){case"compositionstart":var te="onCompositionStart";break t;case"compositionend":te="onCompositionEnd";break t;case"compositionupdate":te="onCompositionUpdate";break t}te=void 0}else _a?tu(t,n)&&(te="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(te="onCompositionStart");te&&(Pc&&n.locale!=="ko"&&(_a||te!=="onCompositionStart"?te==="onCompositionEnd"&&_a&&(Wt=Qc()):(Pn=nt,fs="value"in Pn?Pn.value:Pn.textContent,_a=!0)),Ot=El(X,te),0<Ot.length&&(te=new Ic(te,t,null,n,nt),ct.push({event:te,listeners:Ot}),Wt?te.data=Wt:(Wt=eu(n),Wt!==null&&(te.data=Wt)))),(Wt=Y0?F0(t,n):G0(t,n))&&(te=El(X,"onBeforeInput"),0<te.length&&(Ot=new Ic("onBeforeInput","beforeinput",null,n,nt),ct.push({event:Ot,listeners:te}),Ot.data=Wt)),R1(ct,t,X,n,nt)}Zf(ct,e)})}function mo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function El(t,e){for(var n=e+"Capture",a=[];t!==null;){var i=t,o=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||o===null||(i=Ri(t,n),i!=null&&a.unshift(mo(t,i,o)),i=Ri(t,e),i!=null&&a.push(mo(t,i,o))),t.tag===3)return a;t=t.return}return[]}function O1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Yf(t,e,n,a,i){for(var o=e._reactName,c=[];n!==null&&n!==a;){var p=n,B=p.alternate,X=p.stateNode;if(p=p.tag,B!==null&&B===a)break;p!==5&&p!==26&&p!==27||X===null||(B=X,i?(X=Ri(n,o),X!=null&&c.unshift(mo(n,X,B))):i||(X=Ri(n,o),X!=null&&c.push(mo(n,X,B)))),n=n.return}c.length!==0&&t.push({event:e,listeners:c})}var Z1=/\r\n?/g,V1=/\u0000|\uFFFD/g;function Ff(t){return(typeof t=="string"?t:""+t).replace(Z1,`
`).replace(V1,"")}function Gf(t,e){return e=Ff(e),Ff(t)===e}function de(t,e,n,a,i,o){switch(n){case"children":typeof a=="string"?e==="body"||e==="textarea"&&a===""||Wa(t,a):(typeof a=="number"||typeof a=="bigint")&&e!=="body"&&Wa(t,""+a);break;case"className":Co(t,"class",a);break;case"tabIndex":Co(t,"tabindex",a);break;case"dir":case"role":case"viewBox":case"width":case"height":Co(t,n,a);break;case"style":Fc(t,a,o);break;case"data":if(e!=="object"){Co(t,"data",a);break}case"src":case"href":if(a===""&&(e!=="a"||n!=="href")){t.removeAttribute(n);break}if(a==null||typeof a=="function"||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=jo(""+a),t.setAttribute(n,a);break;case"action":case"formAction":if(typeof a=="function"){t.setAttribute(n,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(n==="formAction"?(e!=="input"&&de(t,e,"name",i.name,i,null),de(t,e,"formEncType",i.formEncType,i,null),de(t,e,"formMethod",i.formMethod,i,null),de(t,e,"formTarget",i.formTarget,i,null)):(de(t,e,"encType",i.encType,i,null),de(t,e,"method",i.method,i,null),de(t,e,"target",i.target,i,null)));if(a==null||typeof a=="symbol"||typeof a=="boolean"){t.removeAttribute(n);break}a=jo(""+a),t.setAttribute(n,a);break;case"onClick":a!=null&&(t.onclick=zn);break;case"onScroll":a!=null&&$t("scroll",t);break;case"onScrollEnd":a!=null&&$t("scrollend",t);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(l(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(l(60));t.innerHTML=n}}break;case"multiple":t.multiple=a&&typeof a!="function"&&typeof a!="symbol";break;case"muted":t.muted=a&&typeof a!="function"&&typeof a!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(a==null||typeof a=="function"||typeof a=="boolean"||typeof a=="symbol"){t.removeAttribute("xlink:href");break}n=jo(""+a),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",n);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,""+a):t.removeAttribute(n);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":a&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,""):t.removeAttribute(n);break;case"capture":case"download":a===!0?t.setAttribute(n,""):a!==!1&&a!=null&&typeof a!="function"&&typeof a!="symbol"?t.setAttribute(n,a):t.removeAttribute(n);break;case"cols":case"rows":case"size":case"span":a!=null&&typeof a!="function"&&typeof a!="symbol"&&!isNaN(a)&&1<=a?t.setAttribute(n,a):t.removeAttribute(n);break;case"rowSpan":case"start":a==null||typeof a=="function"||typeof a=="symbol"||isNaN(a)?t.removeAttribute(n):t.setAttribute(n,a);break;case"popover":$t("beforetoggle",t),$t("toggle",t),zo(t,"popover",a);break;case"xlinkActuate":Tn(t,"http://www.w3.org/1999/xlink","xlink:actuate",a);break;case"xlinkArcrole":Tn(t,"http://www.w3.org/1999/xlink","xlink:arcrole",a);break;case"xlinkRole":Tn(t,"http://www.w3.org/1999/xlink","xlink:role",a);break;case"xlinkShow":Tn(t,"http://www.w3.org/1999/xlink","xlink:show",a);break;case"xlinkTitle":Tn(t,"http://www.w3.org/1999/xlink","xlink:title",a);break;case"xlinkType":Tn(t,"http://www.w3.org/1999/xlink","xlink:type",a);break;case"xmlBase":Tn(t,"http://www.w3.org/XML/1998/namespace","xml:base",a);break;case"xmlLang":Tn(t,"http://www.w3.org/XML/1998/namespace","xml:lang",a);break;case"xmlSpace":Tn(t,"http://www.w3.org/XML/1998/namespace","xml:space",a);break;case"is":zo(t,"is",a);break;case"innerText":case"textContent":break;default:(!(2<n.length)||n[0]!=="o"&&n[0]!=="O"||n[1]!=="n"&&n[1]!=="N")&&(n=m0.get(n)||n,zo(t,n,a))}}function Kr(t,e,n,a,i,o){switch(n){case"style":Fc(t,a,o);break;case"dangerouslySetInnerHTML":if(a!=null){if(typeof a!="object"||!("__html"in a))throw Error(l(61));if(n=a.__html,n!=null){if(i.children!=null)throw Error(l(60));t.innerHTML=n}}break;case"children":typeof a=="string"?Wa(t,a):(typeof a=="number"||typeof a=="bigint")&&Wa(t,""+a);break;case"onScroll":a!=null&&$t("scroll",t);break;case"onScrollEnd":a!=null&&$t("scrollend",t);break;case"onClick":a!=null&&(t.onclick=zn);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Lc.hasOwnProperty(n))t:{if(n[0]==="o"&&n[1]==="n"&&(i=n.endsWith("Capture"),e=n.slice(2,i?n.length-7:void 0),o=t[Ze]||null,o=o!=null?o[n]:null,typeof o=="function"&&t.removeEventListener(e,o,i),typeof a=="function")){typeof o!="function"&&o!==null&&(n in t?t[n]=null:t.hasAttribute(n)&&t.removeAttribute(n)),t.addEventListener(e,a,i);break t}n in t?t[n]=a:a===!0?t.setAttribute(n,""):zo(t,n,a)}}}function Le(t,e,n){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":$t("error",t),$t("load",t);var a=!1,i=!1,o;for(o in n)if(n.hasOwnProperty(o)){var c=n[o];if(c!=null)switch(o){case"src":a=!0;break;case"srcSet":i=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(l(137,e));default:de(t,e,o,c,n,null)}}i&&de(t,e,"srcSet",n.srcSet,n,null),a&&de(t,e,"src",n.src,n,null);return;case"input":$t("invalid",t);var p=o=c=i=null,B=null,X=null;for(a in n)if(n.hasOwnProperty(a)){var nt=n[a];if(nt!=null)switch(a){case"name":i=nt;break;case"type":c=nt;break;case"checked":B=nt;break;case"defaultChecked":X=nt;break;case"value":o=nt;break;case"defaultValue":p=nt;break;case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(l(137,e));break;default:de(t,e,a,nt,n,null)}}Oc(t,o,p,B,X,c,i,!1);return;case"select":$t("invalid",t),a=c=o=null;for(i in n)if(n.hasOwnProperty(i)&&(p=n[i],p!=null))switch(i){case"value":o=p;break;case"defaultValue":c=p;break;case"multiple":a=p;default:de(t,e,i,p,n,null)}e=o,n=c,t.multiple=!!a,e!=null?Ia(t,!!a,e,!1):n!=null&&Ia(t,!!a,n,!0);return;case"textarea":$t("invalid",t),o=i=a=null;for(c in n)if(n.hasOwnProperty(c)&&(p=n[c],p!=null))switch(c){case"value":a=p;break;case"defaultValue":i=p;break;case"children":o=p;break;case"dangerouslySetInnerHTML":if(p!=null)throw Error(l(91));break;default:de(t,e,c,p,n,null)}Vc(t,a,i,o);return;case"option":for(B in n)if(n.hasOwnProperty(B)&&(a=n[B],a!=null))switch(B){case"selected":t.selected=a&&typeof a!="function"&&typeof a!="symbol";break;default:de(t,e,B,a,n,null)}return;case"dialog":$t("beforetoggle",t),$t("toggle",t),$t("cancel",t),$t("close",t);break;case"iframe":case"object":$t("load",t);break;case"video":case"audio":for(a=0;a<ho.length;a++)$t(ho[a],t);break;case"image":$t("error",t),$t("load",t);break;case"details":$t("toggle",t);break;case"embed":case"source":case"link":$t("error",t),$t("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(X in n)if(n.hasOwnProperty(X)&&(a=n[X],a!=null))switch(X){case"children":case"dangerouslySetInnerHTML":throw Error(l(137,e));default:de(t,e,X,a,n,null)}return;default:if(ss(e)){for(nt in n)n.hasOwnProperty(nt)&&(a=n[nt],a!==void 0&&Kr(t,e,nt,a,n,void 0));return}}for(p in n)n.hasOwnProperty(p)&&(a=n[p],a!=null&&de(t,e,p,a,n,null))}function Y1(t,e,n,a){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var i=null,o=null,c=null,p=null,B=null,X=null,nt=null;for(P in n){var ct=n[P];if(n.hasOwnProperty(P)&&ct!=null)switch(P){case"checked":break;case"value":break;case"defaultValue":B=ct;default:a.hasOwnProperty(P)||de(t,e,P,null,a,ct)}}for(var J in a){var P=a[J];if(ct=n[J],a.hasOwnProperty(J)&&(P!=null||ct!=null))switch(J){case"type":o=P;break;case"name":i=P;break;case"checked":X=P;break;case"defaultChecked":nt=P;break;case"value":c=P;break;case"defaultValue":p=P;break;case"children":case"dangerouslySetInnerHTML":if(P!=null)throw Error(l(137,e));break;default:P!==ct&&de(t,e,J,P,a,ct)}}os(t,c,p,B,X,nt,o,i);return;case"select":P=c=p=J=null;for(o in n)if(B=n[o],n.hasOwnProperty(o)&&B!=null)switch(o){case"value":break;case"multiple":P=B;default:a.hasOwnProperty(o)||de(t,e,o,null,a,B)}for(i in a)if(o=a[i],B=n[i],a.hasOwnProperty(i)&&(o!=null||B!=null))switch(i){case"value":J=o;break;case"defaultValue":p=o;break;case"multiple":c=o;default:o!==B&&de(t,e,i,o,a,B)}e=p,n=c,a=P,J!=null?Ia(t,!!n,J,!1):!!a!=!!n&&(e!=null?Ia(t,!!n,e,!0):Ia(t,!!n,n?[]:"",!1));return;case"textarea":P=J=null;for(p in n)if(i=n[p],n.hasOwnProperty(p)&&i!=null&&!a.hasOwnProperty(p))switch(p){case"value":break;case"children":break;default:de(t,e,p,null,a,i)}for(c in a)if(i=a[c],o=n[c],a.hasOwnProperty(c)&&(i!=null||o!=null))switch(c){case"value":J=i;break;case"defaultValue":P=i;break;case"children":break;case"dangerouslySetInnerHTML":if(i!=null)throw Error(l(91));break;default:i!==o&&de(t,e,c,i,a,o)}Zc(t,J,P);return;case"option":for(var qt in n)if(J=n[qt],n.hasOwnProperty(qt)&&J!=null&&!a.hasOwnProperty(qt))switch(qt){case"selected":t.selected=!1;break;default:de(t,e,qt,null,a,J)}for(B in a)if(J=a[B],P=n[B],a.hasOwnProperty(B)&&J!==P&&(J!=null||P!=null))switch(B){case"selected":t.selected=J&&typeof J!="function"&&typeof J!="symbol";break;default:de(t,e,B,J,a,P)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in n)J=n[Xt],n.hasOwnProperty(Xt)&&J!=null&&!a.hasOwnProperty(Xt)&&de(t,e,Xt,null,a,J);for(X in a)if(J=a[X],P=n[X],a.hasOwnProperty(X)&&J!==P&&(J!=null||P!=null))switch(X){case"children":case"dangerouslySetInnerHTML":if(J!=null)throw Error(l(137,e));break;default:de(t,e,X,J,a,P)}return;default:if(ss(e)){for(var fe in n)J=n[fe],n.hasOwnProperty(fe)&&J!==void 0&&!a.hasOwnProperty(fe)&&Kr(t,e,fe,void 0,a,J);for(nt in a)J=a[nt],P=n[nt],!a.hasOwnProperty(nt)||J===P||J===void 0&&P===void 0||Kr(t,e,nt,J,a,P);return}}for(var O in n)J=n[O],n.hasOwnProperty(O)&&J!=null&&!a.hasOwnProperty(O)&&de(t,e,O,null,a,J);for(ct in a)J=a[ct],P=n[ct],!a.hasOwnProperty(ct)||J===P||J==null&&P==null||de(t,e,ct,J,a,P)}function Xf(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function F1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,n=performance.getEntriesByType("resource"),a=0;a<n.length;a++){var i=n[a],o=i.transferSize,c=i.initiatorType,p=i.duration;if(o&&p&&Xf(c)){for(c=0,p=i.responseEnd,a+=1;a<n.length;a++){var B=n[a],X=B.startTime;if(X>p)break;var nt=B.transferSize,ct=B.initiatorType;nt&&Xf(ct)&&(B=B.responseEnd,c+=nt*(B<p?1:(p-X)/(B-X)))}if(--a,e+=8*(o+c)/(i.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Jr=null,Ir=null;function Ul(t){return t.nodeType===9?t:t.ownerDocument}function Qf(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Kf(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function Wr(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Pr=null;function G1(){var t=window.event;return t&&t.type==="popstate"?t===Pr?!1:(Pr=t,!0):(Pr=null,!1)}var Jf=typeof setTimeout=="function"?setTimeout:void 0,X1=typeof clearTimeout=="function"?clearTimeout:void 0,If=typeof Promise=="function"?Promise:void 0,Q1=typeof queueMicrotask=="function"?queueMicrotask:typeof If<"u"?function(t){return If.resolve(null).then(t).catch(K1)}:Jf;function K1(t){setTimeout(function(){throw t})}function ha(t){return t==="head"}function Wf(t,e){var n=e,a=0;do{var i=n.nextSibling;if(t.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"||n==="/&"){if(a===0){t.removeChild(i),Ui(e);return}a--}else if(n==="$"||n==="$?"||n==="$~"||n==="$!"||n==="&")a++;else if(n==="html")go(t.ownerDocument.documentElement);else if(n==="head"){n=t.ownerDocument.head,go(n);for(var o=n.firstChild;o;){var c=o.nextSibling,p=o.nodeName;o[Di]||p==="SCRIPT"||p==="STYLE"||p==="LINK"&&o.rel.toLowerCase()==="stylesheet"||n.removeChild(o),o=c}}else n==="body"&&go(t.ownerDocument.body);n=i}while(n);Ui(e)}function Pf(t,e){var n=t;t=0;do{var a=n.nextSibling;if(n.nodeType===1?e?(n._stashedDisplay=n.style.display,n.style.display="none"):(n.style.display=n._stashedDisplay||"",n.getAttribute("style")===""&&n.removeAttribute("style")):n.nodeType===3&&(e?(n._stashedText=n.nodeValue,n.nodeValue=""):n.nodeValue=n._stashedText||""),a&&a.nodeType===8)if(n=a.data,n==="/$"){if(t===0)break;t--}else n!=="$"&&n!=="$?"&&n!=="$~"&&n!=="$!"||t++;n=a}while(n)}function $r(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var n=e;switch(e=e.nextSibling,n.nodeName){case"HTML":case"HEAD":case"BODY":$r(n),as(n);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(n.rel.toLowerCase()==="stylesheet")continue}t.removeChild(n)}}function J1(t,e,n,a){for(;t.nodeType===1;){var i=n;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!a&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(a){if(!t[Di])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(o=t.getAttribute("rel"),o==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(o!==i.rel||t.getAttribute("href")!==(i.href==null||i.href===""?null:i.href)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin)||t.getAttribute("title")!==(i.title==null?null:i.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(o=t.getAttribute("src"),(o!==(i.src==null?null:i.src)||t.getAttribute("type")!==(i.type==null?null:i.type)||t.getAttribute("crossorigin")!==(i.crossOrigin==null?null:i.crossOrigin))&&o&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var o=i.name==null?null:""+i.name;if(i.type==="hidden"&&t.getAttribute("name")===o)return t}else return t;if(t=fn(t.nextSibling),t===null)break}return null}function I1(t,e,n){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=fn(t.nextSibling),t===null))return null;return t}function $f(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=fn(t.nextSibling),t===null))return null;return t}function _r(t){return t.data==="$?"||t.data==="$~"}function tc(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function W1(t,e){var n=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||n.readyState!=="loading")e();else{var a=function(){e(),n.removeEventListener("DOMContentLoaded",a)};n.addEventListener("DOMContentLoaded",a),t._reactRetry=a}}function fn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var ec=null;function _f(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"||n==="/&"){if(e===0)return fn(t.nextSibling);e--}else n!=="$"&&n!=="$!"&&n!=="$?"&&n!=="$~"&&n!=="&"||e++}t=t.nextSibling}return null}function tp(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"){if(e===0)return t;e--}else n!=="/$"&&n!=="/&"||e++}t=t.previousSibling}return null}function ep(t,e,n){switch(e=Ul(n),t){case"html":if(t=e.documentElement,!t)throw Error(l(452));return t;case"head":if(t=e.head,!t)throw Error(l(453));return t;case"body":if(t=e.body,!t)throw Error(l(454));return t;default:throw Error(l(451))}}function go(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);as(t)}var pn=new Map,np=new Set;function Tl(t){return typeof t.getRootNode=="function"?t.getRootNode():t.nodeType===9?t:t.ownerDocument}var Xn=_.d;_.d={f:P1,r:$1,D:_1,C:th,L:eh,m:nh,X:ih,S:ah,M:oh};function P1(){var t=Xn.f(),e=vl();return t||e}function $1(t){var e=Qa(t);e!==null&&e.tag===5&&e.type==="form"?xd(e):Xn.r(t)}var Si=typeof document>"u"?null:document;function ap(t,e,n){var a=Si;if(a&&typeof e=="string"&&e){var i=on(e);i='link[rel="'+t+'"][href="'+i+'"]',typeof n=="string"&&(i+='[crossorigin="'+n+'"]'),np.has(i)||(np.add(i),t={rel:t,crossOrigin:n,href:e},a.querySelector(i)===null&&(e=a.createElement("link"),Le(e,"link",t),Te(e),a.head.appendChild(e)))}}function _1(t){Xn.D(t),ap("dns-prefetch",t,null)}function th(t,e){Xn.C(t,e),ap("preconnect",t,e)}function eh(t,e,n){Xn.L(t,e,n);var a=Si;if(a&&t&&e){var i='link[rel="preload"][as="'+on(e)+'"]';e==="image"&&n&&n.imageSrcSet?(i+='[imagesrcset="'+on(n.imageSrcSet)+'"]',typeof n.imageSizes=="string"&&(i+='[imagesizes="'+on(n.imageSizes)+'"]')):i+='[href="'+on(t)+'"]';var o=i;switch(e){case"style":o=ki(t);break;case"script":o=Ei(t)}pn.has(o)||(t=f({rel:"preload",href:e==="image"&&n&&n.imageSrcSet?void 0:t,as:e},n),pn.set(o,t),a.querySelector(i)!==null||e==="style"&&a.querySelector(bo(o))||e==="script"&&a.querySelector(xo(o))||(e=a.createElement("link"),Le(e,"link",t),Te(e),a.head.appendChild(e)))}}function nh(t,e){Xn.m(t,e);var n=Si;if(n&&t){var a=e&&typeof e.as=="string"?e.as:"script",i='link[rel="modulepreload"][as="'+on(a)+'"][href="'+on(t)+'"]',o=i;switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Ei(t)}if(!pn.has(o)&&(t=f({rel:"modulepreload",href:t},e),pn.set(o,t),n.querySelector(i)===null)){switch(a){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(n.querySelector(xo(o)))return}a=n.createElement("link"),Le(a,"link",t),Te(a),n.head.appendChild(a)}}}function ah(t,e,n){Xn.S(t,e,n);var a=Si;if(a&&t){var i=Ka(a).hoistableStyles,o=ki(t);e=e||"default";var c=i.get(o);if(!c){var p={loading:0,preload:null};if(c=a.querySelector(bo(o)))p.loading=5;else{t=f({rel:"stylesheet",href:t,"data-precedence":e},n),(n=pn.get(o))&&nc(t,n);var B=c=a.createElement("link");Te(B),Le(B,"link",t),B._p=new Promise(function(X,nt){B.onload=X,B.onerror=nt}),B.addEventListener("load",function(){p.loading|=1}),B.addEventListener("error",function(){p.loading|=2}),p.loading|=4,zl(c,e,a)}c={type:"stylesheet",instance:c,count:1,state:p},i.set(o,c)}}}function ih(t,e){Xn.X(t,e);var n=Si;if(n&&t){var a=Ka(n).hoistableScripts,i=Ei(t),o=a.get(i);o||(o=n.querySelector(xo(i)),o||(t=f({src:t,async:!0},e),(e=pn.get(i))&&ac(t,e),o=n.createElement("script"),Te(o),Le(o,"link",t),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(i,o))}}function oh(t,e){Xn.M(t,e);var n=Si;if(n&&t){var a=Ka(n).hoistableScripts,i=Ei(t),o=a.get(i);o||(o=n.querySelector(xo(i)),o||(t=f({src:t,async:!0,type:"module"},e),(e=pn.get(i))&&ac(t,e),o=n.createElement("script"),Te(o),Le(o,"link",t),n.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},a.set(i,o))}}function ip(t,e,n,a){var i=(i=st.current)?Tl(i):null;if(!i)throw Error(l(446));switch(t){case"meta":case"title":return null;case"style":return typeof n.precedence=="string"&&typeof n.href=="string"?(e=ki(n.href),n=Ka(i).hoistableStyles,a=n.get(e),a||(a={type:"style",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};case"link":if(n.rel==="stylesheet"&&typeof n.href=="string"&&typeof n.precedence=="string"){t=ki(n.href);var o=Ka(i).hoistableStyles,c=o.get(t);if(c||(i=i.ownerDocument||i,c={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(t,c),(o=i.querySelector(bo(t)))&&!o._p&&(c.instance=o,c.state.loading=5),pn.has(t)||(n={rel:"preload",as:"style",href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},pn.set(t,n),o||lh(i,t,n,c.state))),e&&a===null)throw Error(l(528,""));return c}if(e&&a!==null)throw Error(l(529,""));return null;case"script":return e=n.async,n=n.src,typeof n=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(e=Ei(n),n=Ka(i).hoistableScripts,a=n.get(e),a||(a={type:"script",instance:null,count:0,state:null},n.set(e,a)),a):{type:"void",instance:null,count:0,state:null};default:throw Error(l(444,t))}}function ki(t){return'href="'+on(t)+'"'}function bo(t){return'link[rel="stylesheet"]['+t+"]"}function op(t){return f({},t,{"data-precedence":t.precedence,precedence:null})}function lh(t,e,n,a){t.querySelector('link[rel="preload"][as="style"]['+e+"]")?a.loading=1:(e=t.createElement("link"),a.preload=e,e.addEventListener("load",function(){return a.loading|=1}),e.addEventListener("error",function(){return a.loading|=2}),Le(e,"link",n),Te(e),t.head.appendChild(e))}function Ei(t){return'[src="'+on(t)+'"]'}function xo(t){return"script[async]"+t}function lp(t,e,n){if(e.count++,e.instance===null)switch(e.type){case"style":var a=t.querySelector('style[data-href~="'+on(n.href)+'"]');if(a)return e.instance=a,Te(a),a;var i=f({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return a=(t.ownerDocument||t).createElement("style"),Te(a),Le(a,"style",i),zl(a,n.precedence,t),e.instance=a;case"stylesheet":i=ki(n.href);var o=t.querySelector(bo(i));if(o)return e.state.loading|=4,e.instance=o,Te(o),o;a=op(n),(i=pn.get(i))&&nc(a,i),o=(t.ownerDocument||t).createElement("link"),Te(o);var c=o;return c._p=new Promise(function(p,B){c.onload=p,c.onerror=B}),Le(o,"link",a),e.state.loading|=4,zl(o,n.precedence,t),e.instance=o;case"script":return o=Ei(n.src),(i=t.querySelector(xo(o)))?(e.instance=i,Te(i),i):(a=n,(i=pn.get(o))&&(a=f({},n),ac(a,i)),t=t.ownerDocument||t,i=t.createElement("script"),Te(i),Le(i,"link",a),t.head.appendChild(i),e.instance=i);case"void":return null;default:throw Error(l(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(a=e.instance,e.state.loading|=4,zl(a,n.precedence,t));return e.instance}function zl(t,e,n){for(var a=n.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),i=a.length?a[a.length-1]:null,o=i,c=0;c<a.length;c++){var p=a[c];if(p.dataset.precedence===e)o=p;else if(o!==i)break}o?o.parentNode.insertBefore(t,o.nextSibling):(e=n.nodeType===9?n.head:n,e.insertBefore(t,e.firstChild))}function nc(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function ac(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Cl=null;function sp(t,e,n){if(Cl===null){var a=new Map,i=Cl=new Map;i.set(n,a)}else i=Cl,a=i.get(n),a||(a=new Map,i.set(n,a));if(a.has(t))return a;for(a.set(t,null),n=n.getElementsByTagName(t),i=0;i<n.length;i++){var o=n[i];if(!(o[Di]||o[Ce]||t==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var c=o.getAttribute(e)||"";c=t+c;var p=a.get(c);p?p.push(o):a.set(c,[o])}}return a}function rp(t,e,n){t=t.ownerDocument||t,t.head.insertBefore(n,e==="title"?t.querySelector("head > title"):null)}function sh(t,e,n){if(n===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function cp(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function rh(t,e,n,a){if(n.type==="stylesheet"&&(typeof a.media!="string"||matchMedia(a.media).matches!==!1)&&(n.state.loading&4)===0){if(n.instance===null){var i=ki(a.href),o=e.querySelector(bo(i));if(o){e=o._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=Bl.bind(t),e.then(t,t)),n.state.loading|=4,n.instance=o,Te(o);return}o=e.ownerDocument||e,a=op(a),(i=pn.get(i))&&nc(a,i),o=o.createElement("link"),Te(o);var c=o;c._p=new Promise(function(p,B){c.onload=p,c.onerror=B}),Le(o,"link",a),n.instance=o}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(n,e),(e=n.state.preload)&&(n.state.loading&3)===0&&(t.count++,n=Bl.bind(t),e.addEventListener("load",n),e.addEventListener("error",n))}}var ic=0;function ch(t,e){return t.stylesheets&&t.count===0&&Dl(t,t.stylesheets),0<t.count||0<t.imgCount?function(n){var a=setTimeout(function(){if(t.stylesheets&&Dl(t,t.stylesheets),t.unsuspend){var o=t.unsuspend;t.unsuspend=null,o()}},6e4+e);0<t.imgBytes&&ic===0&&(ic=62500*F1());var i=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&Dl(t,t.stylesheets),t.unsuspend)){var o=t.unsuspend;t.unsuspend=null,o()}},(t.imgBytes>ic?50:800)+e);return t.unsuspend=n,function(){t.unsuspend=null,clearTimeout(a),clearTimeout(i)}}:null}function Bl(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Dl(this,this.stylesheets);else if(this.unsuspend){var t=this.unsuspend;this.unsuspend=null,t()}}}var jl=null;function Dl(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,jl=new Map,e.forEach(uh,t),jl=null,Bl.call(t))}function uh(t,e){if(!(e.state.loading&4)){var n=jl.get(t);if(n)var a=n.get(null);else{n=new Map,jl.set(t,n);for(var i=t.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<i.length;o++){var c=i[o];(c.nodeName==="LINK"||c.getAttribute("media")!=="not all")&&(n.set(c.dataset.precedence,c),a=c)}a&&n.set(null,a)}i=e.instance,c=i.getAttribute("data-precedence"),o=n.get(c)||a,o===a&&n.set(null,i),n.set(c,i),this.count++,a=Bl.bind(this),i.addEventListener("load",a),i.addEventListener("error",a),o?o.parentNode.insertBefore(i,o.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(i,t.firstChild)),e.state.loading|=4}}var vo={$$typeof:H,Provider:null,Consumer:null,_currentValue:xt,_currentValue2:xt,_threadCount:0};function dh(t,e,n,a,i,o,c,p,B){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=nn(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=nn(0),this.hiddenUpdates=nn(null),this.identifierPrefix=a,this.onUncaughtError=i,this.onCaughtError=o,this.onRecoverableError=c,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=B,this.incompleteTransitions=new Map}function up(t,e,n,a,i,o,c,p,B,X,nt,ct){return t=new dh(t,e,n,c,B,X,nt,ct,p),e=1,o===!0&&(e|=24),o=Ie(3,null,null,e),t.current=o,o.stateNode=t,e=qs(),e.refCount++,t.pooledCache=e,e.refCount++,o.memoizedState={element:a,isDehydrated:n,cache:e},Vs(o),t}function dp(t){return t?(t=ai,t):ai}function fp(t,e,n,a,i,o){i=dp(i),a.context===null?a.context=i:a.pendingContext=i,a=aa(e),a.payload={element:n},o=o===void 0?null:o,o!==null&&(a.callback=o),n=ia(t,a,e),n!==null&&(Qe(n,t,e),Wi(n,t,e))}function pp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function oc(t,e){pp(t,e),(t=t.alternate)&&pp(t,e)}function hp(t){if(t.tag===13||t.tag===31){var e=ka(t,67108864);e!==null&&Qe(e,t,67108864),oc(t,67108864)}}function mp(t){if(t.tag===13||t.tag===31){var e=tn();e=ts(e);var n=ka(t,e);n!==null&&Qe(n,t,e),oc(t,e)}}var Ll=!0;function fh(t,e,n,a){var i=q.T;q.T=null;var o=_.p;try{_.p=2,lc(t,e,n,a)}finally{_.p=o,q.T=i}}function ph(t,e,n,a){var i=q.T;q.T=null;var o=_.p;try{_.p=8,lc(t,e,n,a)}finally{_.p=o,q.T=i}}function lc(t,e,n,a){if(Ll){var i=sc(a);if(i===null)Qr(t,e,a,Rl,n),bp(t,a);else if(mh(i,t,e,n,a))a.stopPropagation();else if(bp(t,a),e&4&&-1<hh.indexOf(t)){for(;i!==null;){var o=Qa(i);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var c=le(o.pendingLanes);if(c!==0){var p=o;for(p.pendingLanes|=2,p.entangledLanes|=2;c;){var B=1<<31-vt(c);p.entanglements[1]|=B,c&=~B}Sn(o),(se&6)===0&&(bl=A()+500,po(0))}}break;case 31:case 13:p=ka(o,2),p!==null&&Qe(p,o,2),vl(),oc(o,2)}if(o=sc(a),o===null&&Qr(t,e,a,Rl,n),o===i)break;i=o}i!==null&&a.stopPropagation()}else Qr(t,e,a,null,n)}}function sc(t){return t=cs(t),rc(t)}var Rl=null;function rc(t){if(Rl=null,t=Xa(t),t!==null){var e=m(t);if(e===null)t=null;else{var n=e.tag;if(n===13){if(t=v(e),t!==null)return t;t=null}else if(n===31){if(t=x(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Rl=t,null}function gp(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(N()){case Q:return 2;case K:return 8;case at:case T:return 32;case I:return 268435456;default:return 32}default:return 32}}var cc=!1,ma=null,ga=null,ba=null,yo=new Map,wo=new Map,xa=[],hh="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function bp(t,e){switch(t){case"focusin":case"focusout":ma=null;break;case"dragenter":case"dragleave":ga=null;break;case"mouseover":case"mouseout":ba=null;break;case"pointerover":case"pointerout":yo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":wo.delete(e.pointerId)}}function Ao(t,e,n,a,i,o){return t===null||t.nativeEvent!==o?(t={blockedOn:e,domEventName:n,eventSystemFlags:a,nativeEvent:o,targetContainers:[i]},e!==null&&(e=Qa(e),e!==null&&hp(e)),t):(t.eventSystemFlags|=a,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function mh(t,e,n,a,i){switch(e){case"focusin":return ma=Ao(ma,t,e,n,a,i),!0;case"dragenter":return ga=Ao(ga,t,e,n,a,i),!0;case"mouseover":return ba=Ao(ba,t,e,n,a,i),!0;case"pointerover":var o=i.pointerId;return yo.set(o,Ao(yo.get(o)||null,t,e,n,a,i)),!0;case"gotpointercapture":return o=i.pointerId,wo.set(o,Ao(wo.get(o)||null,t,e,n,a,i)),!0}return!1}function xp(t){var e=Xa(t.target);if(e!==null){var n=m(e);if(n!==null){if(e=n.tag,e===13){if(e=v(n),e!==null){t.blockedOn=e,Bc(t.priority,function(){mp(n)});return}}else if(e===31){if(e=x(n),e!==null){t.blockedOn=e,Bc(t.priority,function(){mp(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Hl(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=sc(t.nativeEvent);if(n===null){n=t.nativeEvent;var a=new n.constructor(n.type,n);rs=a,n.target.dispatchEvent(a),rs=null}else return e=Qa(n),e!==null&&hp(e),t.blockedOn=n,!1;e.shift()}return!0}function vp(t,e,n){Hl(t)&&n.delete(e)}function gh(){cc=!1,ma!==null&&Hl(ma)&&(ma=null),ga!==null&&Hl(ga)&&(ga=null),ba!==null&&Hl(ba)&&(ba=null),yo.forEach(vp),wo.forEach(vp)}function ql(t,e){t.blockedOn===e&&(t.blockedOn=null,cc||(cc=!0,s.unstable_scheduleCallback(s.unstable_NormalPriority,gh)))}var Nl=null;function yp(t){Nl!==t&&(Nl=t,s.unstable_scheduleCallback(s.unstable_NormalPriority,function(){Nl===t&&(Nl=null);for(var e=0;e<t.length;e+=3){var n=t[e],a=t[e+1],i=t[e+2];if(typeof a!="function"){if(rc(a||n)===null)continue;break}var o=Qa(n);o!==null&&(t.splice(e,3),e-=3,sr(o,{pending:!0,data:i,method:n.method,action:a},a,i))}}))}function Ui(t){function e(B){return ql(B,t)}ma!==null&&ql(ma,t),ga!==null&&ql(ga,t),ba!==null&&ql(ba,t),yo.forEach(e),wo.forEach(e);for(var n=0;n<xa.length;n++){var a=xa[n];a.blockedOn===t&&(a.blockedOn=null)}for(;0<xa.length&&(n=xa[0],n.blockedOn===null);)xp(n),n.blockedOn===null&&xa.shift();if(n=(t.ownerDocument||t).$$reactFormReplay,n!=null)for(a=0;a<n.length;a+=3){var i=n[a],o=n[a+1],c=i[Ze]||null;if(typeof o=="function")c||yp(n);else if(c){var p=null;if(o&&o.hasAttribute("formAction")){if(i=o,c=o[Ze]||null)p=c.formAction;else if(rc(i)!==null)continue}else p=c.action;typeof p=="function"?n[a+1]=p:(n.splice(a,3),a-=3),yp(n)}}}function wp(){function t(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(c){return i=c})},focusReset:"manual",scroll:"manual"})}function e(){i!==null&&(i(),i=null),a||setTimeout(n,20)}function n(){if(!a&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var a=!1,i=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(n,100),function(){a=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),i!==null&&(i(),i=null)}}}function uc(t){this._internalRoot=t}Ol.prototype.render=uc.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(l(409));var n=e.current,a=tn();fp(n,a,t,e,null,null)},Ol.prototype.unmount=uc.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;fp(t.current,2,null,t,null,null),vl(),e[Ga]=null}};function Ol(t){this._internalRoot=t}Ol.prototype.unstable_scheduleHydration=function(t){if(t){var e=Cc();t={blockedOn:null,target:t,priority:e};for(var n=0;n<xa.length&&e!==0&&e<xa[n].priority;n++);xa.splice(n,0,t),n===0&&xp(t)}};var Ap=r.version;if(Ap!=="19.2.0")throw Error(l(527,Ap,"19.2.0"));_.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(l(188)):(t=Object.keys(t).join(","),Error(l(268,t)));return t=d(e),t=t!==null?b(t):null,t=t===null?null:t.stateNode,t};var bh={bundleType:0,version:"19.2.0",rendererPackageName:"react-dom",currentDispatcherRef:q,reconcilerVersion:"19.2.0"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Zl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Zl.isDisabled&&Zl.supportsFiber)try{At=Zl.inject(bh),Mt=Zl}catch{}}return So.createRoot=function(t,e){if(!h(t))throw Error(l(299));var n=!1,a="",i=Td,o=zd,c=Cd;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(i=e.onUncaughtError),e.onCaughtError!==void 0&&(o=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError)),e=up(t,1,!1,null,null,n,a,null,i,o,c,wp),t[Ga]=e.current,Xr(t),new uc(e)},So.hydrateRoot=function(t,e,n){if(!h(t))throw Error(l(299));var a=!1,i="",o=Td,c=zd,p=Cd,B=null;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onUncaughtError!==void 0&&(o=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(p=n.onRecoverableError),n.formState!==void 0&&(B=n.formState)),e=up(t,1,!0,e,n??null,a,i,B,o,c,p,wp),e.context=dp(null),n=e.current,a=tn(),a=ts(a),i=aa(a),i.callback=null,ia(n,i,a),n=a,e.current.lanes=n,yn(e,n),Sn(e),t[Ga]=e.current,Xr(t),new Ol(e)},So.version="19.2.0",So}var jp;function Th(){if(jp)return pc.exports;jp=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(r){console.error(r)}}return s(),pc.exports=Uh(),pc.exports}var zh=Th(),Tc=Jp();const Ch=z.createContext({color:"currentColor",size:"1em",weight:"regular",mirrored:!1}),Bi=z.forwardRef((s,r)=>{const{alt:u,color:l,size:h,weight:m,mirrored:v,children:x,weights:g,...d}=s,{color:b="currentColor",size:f,weight:E="regular",mirrored:C=!1,...U}=z.useContext(Ch);return z.createElement("svg",{ref:r,xmlns:"http://www.w3.org/2000/svg",width:h??f,height:h??f,fill:l??b,viewBox:"0 0 256 256",transform:v||C?"scale(-1, 1)":void 0,...U,...d},!!u&&z.createElement("title",null,u),x,g.get(m??E))});Bi.displayName="IconBase";const Bh=new Map([["bold",z.createElement(z.Fragment,null,z.createElement("path",{d:"M116,36V20a12,12,0,0,1,24,0V36a12,12,0,0,1-24,0Zm80,92a68,68,0,1,1-68-68A68.07,68.07,0,0,1,196,128Zm-24,0a44,44,0,1,0-44,44A44.05,44.05,0,0,0,172,128ZM51.51,68.49a12,12,0,1,0,17-17l-12-12a12,12,0,0,0-17,17Zm0,119-12,12a12,12,0,0,0,17,17l12-12a12,12,0,1,0-17-17ZM196,72a12,12,0,0,0,8.49-3.51l12-12a12,12,0,0,0-17-17l-12,12A12,12,0,0,0,196,72Zm8.49,115.51a12,12,0,0,0-17,17l12,12a12,12,0,0,0,17-17ZM48,128a12,12,0,0,0-12-12H20a12,12,0,0,0,0,24H36A12,12,0,0,0,48,128Zm80,80a12,12,0,0,0-12,12v16a12,12,0,0,0,24,0V220A12,12,0,0,0,128,208Zm108-92H220a12,12,0,0,0,0,24h16a12,12,0,0,0,0-24Z"}))],["duotone",z.createElement(z.Fragment,null,z.createElement("path",{d:"M184,128a56,56,0,1,1-56-56A56,56,0,0,1,184,128Z",opacity:"0.2"}),z.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["fill",z.createElement(z.Fragment,null,z.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm8,24a64,64,0,1,0,64,64A64.07,64.07,0,0,0,128,64ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["light",z.createElement(z.Fragment,null,z.createElement("path",{d:"M122,40V16a6,6,0,0,1,12,0V40a6,6,0,0,1-12,0Zm68,88a62,62,0,1,1-62-62A62.07,62.07,0,0,1,190,128Zm-12,0a50,50,0,1,0-50,50A50.06,50.06,0,0,0,178,128ZM59.76,68.24a6,6,0,1,0,8.48-8.48l-16-16a6,6,0,0,0-8.48,8.48Zm0,119.52-16,16a6,6,0,1,0,8.48,8.48l16-16a6,6,0,1,0-8.48-8.48ZM192,70a6,6,0,0,0,4.24-1.76l16-16a6,6,0,0,0-8.48-8.48l-16,16A6,6,0,0,0,192,70Zm4.24,117.76a6,6,0,0,0-8.48,8.48l16,16a6,6,0,0,0,8.48-8.48ZM46,128a6,6,0,0,0-6-6H16a6,6,0,0,0,0,12H40A6,6,0,0,0,46,128Zm82,82a6,6,0,0,0-6,6v24a6,6,0,0,0,12,0V216A6,6,0,0,0,128,210Zm112-88H216a6,6,0,0,0,0,12h24a6,6,0,0,0,0-12Z"}))],["regular",z.createElement(z.Fragment,null,z.createElement("path",{d:"M120,40V16a8,8,0,0,1,16,0V40a8,8,0,0,1-16,0Zm72,88a64,64,0,1,1-64-64A64.07,64.07,0,0,1,192,128Zm-16,0a48,48,0,1,0-48,48A48.05,48.05,0,0,0,176,128ZM58.34,69.66A8,8,0,0,0,69.66,58.34l-16-16A8,8,0,0,0,42.34,53.66Zm0,116.68-16,16a8,8,0,0,0,11.32,11.32l16-16a8,8,0,0,0-11.32-11.32ZM192,72a8,8,0,0,0,5.66-2.34l16-16a8,8,0,0,0-11.32-11.32l-16,16A8,8,0,0,0,192,72Zm5.66,114.34a8,8,0,0,0-11.32,11.32l16,16a8,8,0,0,0,11.32-11.32ZM48,128a8,8,0,0,0-8-8H16a8,8,0,0,0,0,16H40A8,8,0,0,0,48,128Zm80,80a8,8,0,0,0-8,8v24a8,8,0,0,0,16,0V216A8,8,0,0,0,128,208Zm112-88H216a8,8,0,0,0,0,16h24a8,8,0,0,0,0-16Z"}))],["thin",z.createElement(z.Fragment,null,z.createElement("path",{d:"M124,40V16a4,4,0,0,1,8,0V40a4,4,0,0,1-8,0Zm64,88a60,60,0,1,1-60-60A60.07,60.07,0,0,1,188,128Zm-8,0a52,52,0,1,0-52,52A52.06,52.06,0,0,0,180,128ZM61.17,66.83a4,4,0,0,0,5.66-5.66l-16-16a4,4,0,0,0-5.66,5.66Zm0,122.34-16,16a4,4,0,0,0,5.66,5.66l16-16a4,4,0,0,0-5.66-5.66ZM192,68a4,4,0,0,0,2.83-1.17l16-16a4,4,0,1,0-5.66-5.66l-16,16A4,4,0,0,0,192,68Zm2.83,121.17a4,4,0,0,0-5.66,5.66l16,16a4,4,0,0,0,5.66-5.66ZM40,124H16a4,4,0,0,0,0,8H40a4,4,0,0,0,0-8Zm88,88a4,4,0,0,0-4,4v24a4,4,0,0,0,8,0V216A4,4,0,0,0,128,212Zm112-88H216a4,4,0,0,0,0,8h24a4,4,0,0,0,0-8Z"}))]]),Ip=z.forwardRef((s,r)=>z.createElement(Bi,{ref:r,...s,weights:Bh}));Ip.displayName="SunIcon";const jh=new Map([["bold",z.createElement(z.Fragment,null,z.createElement("path",{d:"M236.37,139.4a12,12,0,0,0-12-3A84.07,84.07,0,0,1,119.6,31.59a12,12,0,0,0-15-15A108.86,108.86,0,0,0,49.69,55.07,108,108,0,0,0,136,228a107.09,107.09,0,0,0,64.93-21.69,108.86,108.86,0,0,0,38.44-54.94A12,12,0,0,0,236.37,139.4Zm-49.88,47.74A84,84,0,0,1,68.86,69.51,84.93,84.93,0,0,1,92.27,48.29Q92,52.13,92,56A108.12,108.12,0,0,0,200,164q3.87,0,7.71-.27A84.79,84.79,0,0,1,186.49,187.14Z"}))],["duotone",z.createElement(z.Fragment,null,z.createElement("path",{d:"M227.89,147.89A96,96,0,1,1,108.11,28.11,96.09,96.09,0,0,0,227.89,147.89Z",opacity:"0.2"}),z.createElement("path",{d:"M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"}))],["fill",z.createElement(z.Fragment,null,z.createElement("path",{d:"M235.54,150.21a104.84,104.84,0,0,1-37,52.91A104,104,0,0,1,32,120,103.09,103.09,0,0,1,52.88,57.48a104.84,104.84,0,0,1,52.91-37,8,8,0,0,1,10,10,88.08,88.08,0,0,0,109.8,109.8,8,8,0,0,1,10,10Z"}))],["light",z.createElement(z.Fragment,null,z.createElement("path",{d:"M232.13,143.64a6,6,0,0,0-6-1.49A90.07,90.07,0,0,1,113.86,29.85a6,6,0,0,0-7.49-7.48A102.88,102.88,0,0,0,54.48,58.68,102,102,0,0,0,197.32,201.52a102.88,102.88,0,0,0,36.31-51.89A6,6,0,0,0,232.13,143.64Zm-42,48.29a90,90,0,0,1-126-126A90.9,90.9,0,0,1,99.65,37.66,102.06,102.06,0,0,0,218.34,156.35,90.9,90.9,0,0,1,190.1,191.93Z"}))],["regular",z.createElement(z.Fragment,null,z.createElement("path",{d:"M233.54,142.23a8,8,0,0,0-8-2,88.08,88.08,0,0,1-109.8-109.8,8,8,0,0,0-10-10,104.84,104.84,0,0,0-52.91,37A104,104,0,0,0,136,224a103.09,103.09,0,0,0,62.52-20.88,104.84,104.84,0,0,0,37-52.91A8,8,0,0,0,233.54,142.23ZM188.9,190.34A88,88,0,0,1,65.66,67.11a89,89,0,0,1,31.4-26A106,106,0,0,0,96,56,104.11,104.11,0,0,0,200,160a106,106,0,0,0,14.92-1.06A89,89,0,0,1,188.9,190.34Z"}))],["thin",z.createElement(z.Fragment,null,z.createElement("path",{d:"M230.72,145.06a4,4,0,0,0-4-1A92.08,92.08,0,0,1,111.94,29.27a4,4,0,0,0-5-5A100.78,100.78,0,0,0,56.08,59.88a100,100,0,0,0,140,140,100.78,100.78,0,0,0,35.59-50.87A4,4,0,0,0,230.72,145.06ZM191.3,193.53A92,92,0,0,1,62.47,64.7a93,93,0,0,1,39.88-30.35,100.09,100.09,0,0,0,119.3,119.3A93,93,0,0,1,191.3,193.53Z"}))]]),Wp=z.forwardRef((s,r)=>z.createElement(Bi,{ref:r,...s,weights:jh}));Wp.displayName="MoonIcon";const Dh=new Map([["bold",z.createElement(z.Fragment,null,z.createElement("path",{d:"M224,44H32A12,12,0,0,0,20,56V192a20,20,0,0,0,20,20H216a20,20,0,0,0,20-20V56A12,12,0,0,0,224,44ZM193.15,68,128,127.72,62.85,68ZM44,188V83.28l75.89,69.57a12,12,0,0,0,16.22,0L212,83.28V188Z"}))],["duotone",z.createElement(z.Fragment,null,z.createElement("path",{d:"M224,56l-96,88L32,56Z",opacity:"0.2"}),z.createElement("path",{d:"M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"}))],["fill",z.createElement(z.Fragment,null,z.createElement("path",{d:"M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48Zm-8,144H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"}))],["light",z.createElement(z.Fragment,null,z.createElement("path",{d:"M224,50H32a6,6,0,0,0-6,6V192a14,14,0,0,0,14,14H216a14,14,0,0,0,14-14V56A6,6,0,0,0,224,50ZM208.58,62,128,135.86,47.42,62ZM216,194H40a2,2,0,0,1-2-2V69.64l86,78.78a6,6,0,0,0,8.1,0L218,69.64V192A2,2,0,0,1,216,194Z"}))],["regular",z.createElement(z.Fragment,null,z.createElement("path",{d:"M224,48H32a8,8,0,0,0-8,8V192a16,16,0,0,0,16,16H216a16,16,0,0,0,16-16V56A8,8,0,0,0,224,48ZM203.43,64,128,133.15,52.57,64ZM216,192H40V74.19l82.59,75.71a8,8,0,0,0,10.82,0L216,74.19V192Z"}))],["thin",z.createElement(z.Fragment,null,z.createElement("path",{d:"M224,52H32a4,4,0,0,0-4,4V192a12,12,0,0,0,12,12H216a12,12,0,0,0,12-12V56A4,4,0,0,0,224,52Zm-10.28,8L128,138.57,42.28,60ZM216,196H40a4,4,0,0,1-4-4V65.09L125.3,147a4,4,0,0,0,5.4,0L220,65.09V192A4,4,0,0,1,216,196Z"}))]]),Pp=z.forwardRef((s,r)=>z.createElement(Bi,{ref:r,...s,weights:Dh}));Pp.displayName="EnvelopeSimpleIcon";const Lh=new Map([["bold",z.createElement(z.Fragment,null,z.createElement("path",{d:"M152,144a16,16,0,1,1-16-16A16,16,0,0,1,152,144Zm32-16a16,16,0,1,0,16,16A16,16,0,0,0,184,128Zm59.18,82.35a20,20,0,0,1-24.83,24.83l-23.26-6.84A84,84,0,0,1,83.72,187.11a83.2,83.2,0,0,1-22.82-6.77l-23.25,6.84A20.24,20.24,0,0,1,32,188a20,20,0,0,1-19.19-25.64l6.84-23.26A84,84,0,0,1,172.33,68.91a84,84,0,0,1,64,118.18ZM76.46,160.75A83.94,83.94,0,0,1,145,69.37,60,60,0,0,0,43.08,132.3a12,12,0,0,1,.93,9.06l-6.09,20.72L58.64,156a12,12,0,0,1,9.06.93A60.08,60.08,0,0,0,76.46,160.75ZM220,152a60,60,0,1,0-31.7,52.92,12,12,0,0,1,9.06-.93l20.72,6.09L212,189.36a12,12,0,0,1,.93-9.06A60.09,60.09,0,0,0,220,152Z"}))],["duotone",z.createElement(z.Fragment,null,z.createElement("path",{d:"M163.94,80.11h0C162.63,80,161.32,80,160,80a72,72,0,0,0-67.93,95.88h0a71.53,71.53,0,0,1-30-8.39l-27.76,8.16a8,8,0,0,1-9.93-9.93L32.5,138A72,72,0,1,1,163.94,80.11Z",opacity:"0.2"}),z.createElement("path",{d:"M144,140a12,12,0,1,1-12-12A12,12,0,0,1,144,140Zm44-12a12,12,0,1,0,12,12A12,12,0,0,0,188,128Zm51.34,83.47a16,16,0,0,1-19.87,19.87l-24.71-7.27A80,80,0,0,1,86.43,183.42a79,79,0,0,1-25.19-7.35l-24.71,7.27a16,16,0,0,1-19.87-19.87l7.27-24.71A80,80,0,1,1,169.58,72.59a80,80,0,0,1,62.49,114.17ZM81.3,166.3a79.94,79.94,0,0,1,70.38-93.87A64,64,0,0,0,39.55,134.19a8,8,0,0,1,.63,6L32,168l27.76-8.17a8,8,0,0,1,6,.63A63.45,63.45,0,0,0,81.3,166.3Zm135.15,15.89a64,64,0,1,0-26.26,26.26,8,8,0,0,1,6-.63L224,216l-8.17-27.76A8,8,0,0,1,216.45,182.19Z"}))],["fill",z.createElement(z.Fragment,null,z.createElement("path",{d:"M232.07,186.76A80,80,0,0,0,169.58,72.59,80,80,0,1,0,23.93,138.76l-7.27,24.71a16,16,0,0,0,19.87,19.87l24.71-7.27a79,79,0,0,0,25.19,7.35,80,80,0,0,0,108.33,40.65l24.71,7.27a16,16,0,0,0,19.87-19.87ZM132,152a12,12,0,1,1,12-12A12,12,0,0,1,132,152Zm-52,0a80.32,80.32,0,0,0,1.3,14.3,63.45,63.45,0,0,1-15.49-5.85,8,8,0,0,0-6-.63L32,168l8.17-27.76a8,8,0,0,0-.63-6A64,64,0,0,1,151.68,72.43,80.12,80.12,0,0,0,80,152Zm108,0a12,12,0,1,1,12-12A12,12,0,0,1,188,152Z"}))],["light",z.createElement(z.Fragment,null,z.createElement("path",{d:"M142,140a10,10,0,1,1-10-10A10,10,0,0,1,142,140Zm46-10a10,10,0,1,0,10,10A10,10,0,0,0,188,130Zm49.42,82A14,14,0,0,1,220,229.42l-25.46-7.49A78,78,0,0,1,87.84,181.58a77,77,0,0,1-26.42-7.65L36,181.42A14,14,0,0,1,18.58,164l7.49-25.46A78,78,0,1,1,168.19,74.43a78,78,0,0,1,61.74,112.15ZM83.86,168.87a77.92,77.92,0,0,1,71-94.68,66,66,0,1,0-117.1,60.94,6.05,6.05,0,0,1,.47,4.53l-8.17,27.76a2,2,0,0,0,2.48,2.49l27.77-8.17a6.06,6.06,0,0,1,4.53.47A65.2,65.2,0,0,0,83.86,168.87Zm134.35,14.26a66,66,0,1,0-27.08,27.08,6.06,6.06,0,0,1,4.53-.47l27.77,8.17a2,2,0,0,0,2.48-2.48l-8.17-27.77A6.05,6.05,0,0,1,218.21,183.13Z"}))],["regular",z.createElement(z.Fragment,null,z.createElement("path",{d:"M144,140a12,12,0,1,1-12-12A12,12,0,0,1,144,140Zm44-12a12,12,0,1,0,12,12A12,12,0,0,0,188,128Zm51.34,83.47a16,16,0,0,1-19.87,19.87l-24.71-7.27A80,80,0,0,1,86.43,183.42a79,79,0,0,1-25.19-7.35l-24.71,7.27a16,16,0,0,1-19.87-19.87l7.27-24.71A80,80,0,1,1,169.58,72.59a80,80,0,0,1,62.49,114.17ZM81.3,166.3a79.94,79.94,0,0,1,70.38-93.87A64,64,0,0,0,39.55,134.19a8,8,0,0,1,.63,6L32,168l27.76-8.17a8,8,0,0,1,6,.63A63.45,63.45,0,0,0,81.3,166.3Zm135.15,15.89a64,64,0,1,0-26.26,26.26,8,8,0,0,1,6-.63L224,216l-8.17-27.76A8,8,0,0,1,216.45,182.19Z"}))],["thin",z.createElement(z.Fragment,null,z.createElement("path",{d:"M140,140a8,8,0,1,1-8-8A8,8,0,0,1,140,140Zm48-8a8,8,0,1,0,8,8A8,8,0,0,0,188,132Zm47.5,80.6a12,12,0,0,1-14.9,14.9l-26.21-7.71A76,76,0,0,1,89.24,179.68a75,75,0,0,1-27.63-7.89L35.4,179.5a12,12,0,0,1-14.9-14.9l7.71-26.21A76,76,0,1,1,166.79,76.32a76,76,0,0,1,61,110.07Zm-149-41.28A76,76,0,0,1,158,76.05a68,68,0,1,0-122,60,4.07,4.07,0,0,1,.31,3l-8.17,27.76a4,4,0,0,0,5,5l27.76-8.17a4.07,4.07,0,0,1,3,.31A66.93,66.93,0,0,0,86.5,171.32Zm141.33,43.54-8.17-27.76a4.07,4.07,0,0,1,.31-3A68,68,0,1,0,192.08,212a4.07,4.07,0,0,1,1.89-.47,4,4,0,0,1,1.13.16l27.76,8.17a4,4,0,0,0,5-5Z"}))]]),$p=z.forwardRef((s,r)=>z.createElement(Bi,{ref:r,...s,weights:Lh}));$p.displayName="WechatLogoIcon";const Rh=new Map([["bold",z.createElement(z.Fragment,null,z.createElement("path",{d:"M231.49,23.16a13,13,0,0,0-13.23-2.26L15.6,100.21a18.22,18.22,0,0,0,3.12,34.86L68,144.74V200a20,20,0,0,0,34.4,13.88l22.67-23.51L162.35,223a20,20,0,0,0,32.7-10.54L235.67,35.91A13,13,0,0,0,231.49,23.16ZM139.41,77.52,77.22,122.09l-34.43-6.75ZM92,190.06V161.35l15,13.15Zm81.16,10.52L99.28,135.81,205.59,59.63Z"}))],["duotone",z.createElement(z.Fragment,null,z.createElement("path",{d:"M223.41,32.09,80,134.87,21,123.3A6.23,6.23,0,0,1,20,111.38L222.63,32.07A1,1,0,0,1,223.41,32.09ZM80,200a8,8,0,0,0,13.76,5.56l30.61-31.76L80,134.87Z",opacity:"0.2"}),z.createElement("path",{d:"M228.88,26.19a9,9,0,0,0-9.16-1.57L17.06,103.93a14.22,14.22,0,0,0,2.43,27.21L72,141.45V200a15.92,15.92,0,0,0,10,14.83,15.91,15.91,0,0,0,17.51-3.73l25.32-26.26L165,220a15.88,15.88,0,0,0,10.51,4,16.3,16.3,0,0,0,5-.79,15.85,15.85,0,0,0,10.67-11.63L231.77,35A9,9,0,0,0,228.88,26.19ZM78.15,126.35l-49.61-9.73,139.2-54.48ZM88,200V152.52l24.79,21.74Zm87.53,8L92.85,135.5l119-85.29Z"}))],["fill",z.createElement(z.Fragment,null,z.createElement("path",{d:"M228.88,26.19a9,9,0,0,0-9.16-1.57L17.06,103.93a14.22,14.22,0,0,0,2.43,27.21L72,141.45V200a15.92,15.92,0,0,0,10,14.83,15.91,15.91,0,0,0,17.51-3.73l25.32-26.26L165,220a15.88,15.88,0,0,0,10.51,4,16.3,16.3,0,0,0,5-.79,15.85,15.85,0,0,0,10.67-11.63L231.77,35A9,9,0,0,0,228.88,26.19ZM175.53,208,92.85,135.5l119-85.29Z"}))],["light",z.createElement(z.Fragment,null,z.createElement("path",{d:"M227.57,27.7a7,7,0,0,0-7.13-1.22L17.78,105.79a12.23,12.23,0,0,0,2.1,23.39L74,139.81V200a14,14,0,0,0,24.08,9.71l26.64-27.63,41.58,36.45a13.9,13.9,0,0,0,9.2,3.49,14.33,14.33,0,0,0,4.36-.69,13.86,13.86,0,0,0,9.34-10.17L229.82,34.57A7,7,0,0,0,227.57,27.7ZM22.05,117.37h0a.46.46,0,0,1,0-.32.51.51,0,0,1,.15-.08L181.91,54.45l-103.3,74L22.2,117.41Zm67.39,84A2,2,0,0,1,86,200V148.11l29.69,26Zm88.07,7.08a1.93,1.93,0,0,1-1.34,1.44,2,2,0,0,1-2-.4L89.64,135.34,215,45.5Z"}))],["regular",z.createElement(z.Fragment,null,z.createElement("path",{d:"M228.88,26.19a9,9,0,0,0-9.16-1.57L17.06,103.93a14.22,14.22,0,0,0,2.43,27.21L72,141.45V200a15.92,15.92,0,0,0,10,14.83,15.91,15.91,0,0,0,17.51-3.73l25.32-26.26L165,220a15.88,15.88,0,0,0,10.51,4,16.3,16.3,0,0,0,5-.79,15.85,15.85,0,0,0,10.67-11.63L231.77,35A9,9,0,0,0,228.88,26.19Zm-61.14,36L78.15,126.35l-49.6-9.73ZM88,200V152.52l24.79,21.74Zm87.53,8L92.85,135.5l119-85.29Z"}))],["thin",z.createElement(z.Fragment,null,z.createElement("path",{d:"M226.27,29.22a5,5,0,0,0-5.1-.87L18.51,107.66a10.22,10.22,0,0,0,1.75,19.56L76,138.16V200a12,12,0,0,0,7.51,11.13A12.1,12.1,0,0,0,88,212a12,12,0,0,0,8.62-3.68l28-29,43,37.71a12,12,0,0,0,7.89,3,12.47,12.47,0,0,0,3.74-.59,11.87,11.87,0,0,0,8-8.72L227.87,34.12A5,5,0,0,0,226.27,29.22ZM20,117.38a2.13,2.13,0,0,1,1.42-2.27L196.07,46.76l-117,83.85L21.81,119.37A2.12,2.12,0,0,1,20,117.38Zm70.87,85.38A4,4,0,0,1,84,200V143.7L118.58,174Zm88.58,6.14a4,4,0,0,1-6.57,2.09L86.43,135.18,218.13,40.8Z"}))]]),_p=z.forwardRef((s,r)=>z.createElement(Bi,{ref:r,...s,weights:Rh}));_p.displayName="TelegramLogoIcon";function Hh(s){const r=s.querySelector("div"),u=[...r.children],l=[...s.querySelectorAll("button")];let h="";return function(v){const x=s.getBoundingClientRect().bottom-innerHeight,g=r.getBoundingClientRect(),d=(g.width-1)/(u.length-1),b=l.map(M=>{const y=M.getBoundingClientRect();return v(y.left+y.width/2,y.top+y.height/2-x)}),f=u.map((M,y)=>v(g.left+.5+y*d,g.bottom-x-4)),E=b.join("")+f.join("");if(h===E)return;h=E;const C=b[0],U=b.some(M=>M!==C);if(s.dataset.surface=U?"split":f.every(M=>M===C)?C:"mixed",U){const M=b.map(y=>`var(--chapter-${y}),var(--chapter-${y})`);s.style.setProperty("--chapter-split","linear-gradient(90deg,"+M.join(",")+")")}l.forEach((M,y)=>M.toggleAttribute("data-night",b[y]==="dark")),u.forEach((M,y)=>M.toggleAttribute("data-night",f[y]==="dark"))}}function qh(s,r){const u=document.querySelector("main.project"),l=s.querySelector(".brand"),h=s.querySelector("nav"),m=u.querySelector(".rl-rail"),v=Hh(m),x=[];function g(S,j){for(const H of u.querySelectorAll(S))x.push({el:H,tone:j})}g(".cw-interview","light"),g(".cw-ticket",(S,j,H)=>{const D=(H-j.top)/j.height;return D>=.25&&D<.75?"light":"dark"}),g(".cw-otc,.cw-film,.cw-wallet,.cw-follow,.cw-collect,.cw-community","dark"),g(".bc-night,.bc-vote","dark"),g(".rp-art,.rl-demo,.rl-reduced,.rm-view,.rl-readout","dark"),g(".case-cover",S=>S.dataset.filmSlot==="oneai"?"light":"dark"),g(".oa-pdf .oa-page-slot",S=>S.parentElement.dataset.state==="removed"?"light":"dark");const d=u.querySelector(".oa-book .oa-cover");g(".oa-book",()=>d.dataset.turned==="true"?"light":"dark");const b=u.querySelector(".oa-deck"),f=Array.from(u.querySelectorAll(".oa-wallet [data-plan]"),S=>({card:S,face:S.querySelector(".oa-card-face"),tone:S.dataset.plan==="Free"?"light":"dark"}));function E(){f.sort((S,j)=>S.card.dataset.depth-j.card.dataset.depth)}E(),g(".oa-home,.oa-files,.oa-writing,.oa-comparison,.oa-equation,.oa-plans,.oa-system","light"),g(".oa-thinking,.oa-voice,.oa-architect>div,.oa-knowledge,.oa-commission","dark");function C(){const S=s.offsetHeight*.5,j=l.getBoundingClientRect(),H=h.getBoundingClientRect(),D=document.documentElement.dataset.theme==="dark"?"dark":"light",W=[];function V(yt,wt,gt=!1){const Et=yt.getBoundingClientRect();Et.width&&Et.bottom>0&&Et.top<innerHeight&&W.push({el:yt,r:Et,tone:wt,railOnly:gt})}b&&V(b,"light",!0);for(const{face:yt,tone:wt}of f)V(yt,wt);for(const{el:yt,tone:wt}of x)V(yt,wt);function F(yt,wt,gt){for(const{el:Et,r:mt,tone:St,railOnly:q}of W)if(!(wt<mt.top||wt>=mt.bottom||gt&&q)){if(gt){if(Math.min(gt.right,mt.right)-Math.max(gt.left,mt.left)<gt.width*.25)continue}else if(yt<mt.left||yt>=mt.right)continue;return typeof St=="function"?St(Et,mt,wt):St}return D}const ot=F(j.x,S,j),pt=F(H.x,S,H);v(F),s.classList.toggle("brand-night",ot==="dark"),s.classList.toggle("night",pt==="dark"),s.classList.toggle("day",pt==="light")}const U=new MutationObserver(()=>{E(),r()});for(const S of u.querySelectorAll(".oa-cover,.oa-pdf,.oa-plans,.oa-wallet [data-plan]"))U.observe(S,{attributes:!0,attributeFilter:["data-turned","data-state","data-compare","data-depth"]});const M=u.querySelector(".oa-wallet");M==null||M.addEventListener("transitionend",r);const y=new ResizeObserver(r);y.observe(m);for(const S of m.querySelectorAll("button"))y.observe(S);return window.addEventListener("palettechange",C),{update:C,dispose(){U.disconnect(),y.disconnect(),M==null||M.removeEventListener("transitionend",r),window.removeEventListener("palettechange",C)}}}const t0=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Va=(s,r=0,u=1)=>Math.max(r,Math.min(s,u));function Nh(s){const r=s.querySelector(".glint"),u=matchMedia("(prefers-reduced-motion: reduce)");let l=0,h=0,m=.38,v=0,x=.38,g=0,d=.38,b=0;function f(y){l=0;const S=h?Math.min(64,y-h):16;h=y;const j=u.matches?1:1-Math.exp(-S/112);d+=j*(x-d),b+=j*(g-b),r.style.transform="translate3d("+Math.round(innerWidth*d)+"px,0,0) translateX(-50%)",r.style.opacity=String(.68+b*.32),Math.abs(x-d)*innerWidth>.35||Math.abs(g-b)>.003?l=requestAnimationFrame(f):h=0}function E(){const y=.38+.15*Math.sin(scrollY/Math.max(420,innerHeight*.78)),S=.25+.72*v;x=u.matches?.38:y+(m-y)*S,g=u.matches?0:v,l||(l=requestAnimationFrame(f))}function C(y){if(u.matches||y.pointerType==="touch")return;m=Va(y.clientX/innerWidth),v=1/(1+(Math.max(0,y.clientY-s.offsetHeight*.58)/135)**2),E()}function U(){m=.38,v=0,E()}const M=[["pointermove",C],["scroll",E],["resize",E],["blur",U]];for(const[y,S]of M)window.addEventListener(y,S,{passive:!0});return document.documentElement.addEventListener("pointerleave",U),u.addEventListener("change",U),E(),()=>{cancelAnimationFrame(l);for(const[y,S]of M)window.removeEventListener(y,S);document.documentElement.removeEventListener("pointerleave",U),u.removeEventListener("change",U)}}function Oh(s){const r=s.querySelector(".imprint"),u=matchMedia("(prefers-reduced-motion: reduce)");let l=0,h=0,m=0,v=0,x=0;function g(){r.style.setProperty("--arrival",h.toFixed(5))}function d(E){const C=Va((E-x)/1e3,0,.064);x=E;const U=l<h?8.4:5.4,M=h-l,y=m+U*M,S=Math.exp(-U*C);h=Va(l+(M+y*C)*S),m=(m-U*y*C)*S,Math.abs(l-h)<65e-5&&Math.abs(m)<.005?(h=l,m=0,v=0):v=requestAnimationFrame(d),g()}function b(E){if(u.matches||E.top>=innerHeight){const U=u.matches?1:0;if(!v&&U===h)return;cancelAnimationFrame(v),v=0,m=0,l=h=U,g();return}const C=Math.max(1,r.clientHeight*1.14);l=Va(1-Math.max(0,E.bottom-innerHeight-1)/C),!v&&h!==l&&(x=performance.now(),v=requestAnimationFrame(d))}const f=()=>b(s.getBoundingClientRect());return u.addEventListener("change",f),{update:b,dispose(){cancelAnimationFrame(v),u.removeEventListener("change",f)}}}let bc;function Zh(){if(bc)return bc;const s=128,r=document.createElement("canvas");r.width=r.height=s;const u=r.getContext("2d");if(!u)return"";const l=u.createImageData(s,s);for(let h=0;h<s*s;h++){const m=(h%s+.5)*64/s,v=(Math.floor(h/s)+.5)*64/s,x=Math.min((57*(v-8)-15*(m-8))/59,(57*(m-8)-15*(v-8))/59,(88-m-v)/Math.SQRT2),g=16+107*Va(1-x/17)**2.6;l.data.set([128-(m-32)*g/32,128-(v-32)*g/32,128,255],h*4)}return u.putImageData(l,0,0),bc=r.toDataURL()}function Vh(){const s=z.useRef();return z.useLayoutEffect(()=>{const r=s.current,u=r.closest("#portfolio"),l=matchMedia("(any-hover:hover) and (any-pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)");let h=0,m=0,v=!1,x=0;function g(){u.removeAttribute("data-optic"),r.removeAttribute("data-down")}function d(){v=!1,cancelAnimationFrame(x),x=0,g()}function b(j){if(!j||!u.contains(j)||j.closest("input,select,textarea,[contenteditable],.statement,.bio,.detail-value,.transport,.editor")){g();return}const H=j.closest(".panel,.workbox,.neighbour .mini-cover")?"art":j.closest("button,a")?"link":j.closest(".screen")?"film":"rest";r.dataset.kind!==H&&(r.dataset.kind=H),u.hasAttribute("data-optic")||u.setAttribute("data-optic","")}function f(j){if(j.pointerType!=="mouse"||!l.matches||!j.isPrimary){v&&d();return}const H=!v;v=!0,h=j.clientX,m=j.clientY,(H||j.type!=="pointermove")&&b(j.target),r.style.setProperty("--mx",h+"px"),r.style.setProperty("--my",m+"px"),r.style.setProperty("--gloss",Math.round(68*(h/innerWidth-.5)-42*(m/innerHeight-.5))+"deg"),j.type==="pointerdown"&&j.button===0&&r.setAttribute("data-down",""),(j.type==="pointerup"||!j.buttons)&&r.removeAttribute("data-down")}function E(){x=0,v&&b(document.elementFromPoint(h,m))}function C(){v&&!x&&(x=requestAnimationFrame(E))}const y=[["pointerover",f],["pointermove",f],["pointerdown",f],["pointerup",f],["pointerout",j=>{j.relatedTarget||d()}],["pointercancel",d],["blur",d],["dragstart",d],["keydown",j=>{(j.key==="Tab"||j.key==="Escape")&&d()}],["scroll",C],["resize",d],["pageshow",d]];function S(){d(),l.matches&&r.querySelector("feImage").setAttribute("href",Zh())}S();for(const[j,H]of y)window.addEventListener(j,H,{passive:!0});return document.addEventListener("visibilitychange",d),l.addEventListener("change",S),()=>{for(const[j,H]of y)window.removeEventListener(j,H);document.removeEventListener("visibilitychange",d),l.removeEventListener("change",S),d()}},[]),R.jsxs("span",{ref:s,className:"optic","aria-hidden":"true",children:[R.jsx("svg",{className:"optic-defs",width:"0",height:"0",focusable:"false",children:R.jsxs("defs",{children:[R.jsx("path",{id:"optic-triangle",d:"M10.55 17.69Q8 8 17.69 10.55L55.31 20.45Q65 23 57.86 30.14L30.14 57.86Q23 65 20.45 55.31Z"}),R.jsx("clipPath",{id:"optic-clip",children:R.jsx("use",{href:"#optic-triangle"})}),R.jsxs("linearGradient",{id:"optic-rim",x1:"0",y1:"0",x2:".61",y2:"1",children:[R.jsx("stop",{stopColor:"#fff"}),R.jsx("stop",{offset:".19",stopColor:"#f8faff"}),R.jsx("stop",{offset:".34",stopColor:"#cfdbf2",stopOpacity:".47"}),R.jsx("stop",{offset:".53",stopColor:"#636575",stopOpacity:".34"}),R.jsx("stop",{offset:".73",stopColor:"#fff",stopOpacity:".93"}),R.jsx("stop",{offset:"1",stopColor:"#abb7cf",stopOpacity:".58"})]}),R.jsxs("filter",{id:"optic-refraction",x:"0",y:"0",width:"100%",height:"100%",colorInterpolationFilters:"sRGB",children:[R.jsx("feImage",{x:"0",y:"0",width:"100%",height:"100%",preserveAspectRatio:"none",result:"curvature"}),R.jsx("feDisplacementMap",{in:"SourceGraphic",in2:"curvature",xChannelSelector:"R",yChannelSelector:"G",scale:"17"})]})]})}),R.jsx("i",{className:"optic-glass",children:R.jsxs("svg",{width:"64",height:"64",fill:"none",focusable:"false",children:[R.jsx("use",{href:"#optic-triangle",stroke:"#121521",strokeOpacity:".27",strokeWidth:"2.25"}),R.jsx("use",{href:"#optic-triangle",stroke:"url(#optic-rim)",strokeWidth:"1.65"}),R.jsx("path",{d:"M14 18Q11.7 12 18.7 14L34 18M55 29L43 41M22.3 49L24 55",stroke:"white",strokeLinecap:"round",strokeOpacity:".54",strokeWidth:"1.1"})]})}),R.jsx("svg",{className:"optic-point",width:"64",height:"64",focusable:"false",children:R.jsx("use",{href:"#optic-triangle",fill:"#fff"})})]})}function Yh(s){z.useLayoutEffect(()=>{const r=document.querySelector(".mast"),u=s>=0?document.querySelector("main.project"):null;let l;u?r.classList.remove("at-start"):r.classList.remove("brand-night","day");const h=Nh(r),[m,v,x,g,d]=["work","study","creative","about","contact"].map(S=>document.getElementById(S)),b=Oh(d),f=[...document.querySelectorAll(".mast nav [data-dest]")];let E=0,C;function U(){E=0;const S=d.getBoundingClientRect(),j=S.top;if(b.update(S),u){!l&&u.querySelector(".rl-rail")&&(l=qh(r,M)),l==null||l.update();return}const H=window.innerHeight,D=v.getBoundingClientRect(),W=r.offsetHeight,V=H+scrollY>=document.documentElement.scrollHeight-3;r.classList.toggle("night",D.top<=W*.5&&D.bottom>W*.5),r.classList.toggle("at-start",scrollY<12&&!document.documentElement.dataset.edit);const F=Math.max(W,H-g.offsetHeight-Math.min(d.offsetHeight*.27,58));g.style.scrollMarginTop!==F+"px"&&(g.style.scrollMarginTop=F+"px");const ot=V||j<=H-Math.min(d.offsetHeight*.78,H*.56)?"contact":g.getBoundingClientRect().top<=Math.max(F+3,W+(H-W)*.34)?"about":x.getBoundingClientRect().top<H*.48?"creative":m.getBoundingClientRect().top<H*.43?"work":"";C!==ot&&(f.forEach(yt=>yt.dataset.dest===ot?yt.setAttribute("aria-current","location"):yt.removeAttribute("aria-current")),C=ot);const pt=t0()?1:Va((H-D.top)/(H*.88));v.style.setProperty("--inset",(1-pt)*4.4+"vw"),v.style.setProperty("--lift",(1-pt)*80+"px"),v.style.setProperty("--zoom",.91+.09*pt)}function M(){E||(E=requestAnimationFrame(U))}U();for(const S of["scroll","resize","hashchange"])window.addEventListener(S,M,{passive:!0});const y=new ResizeObserver(M);return y.observe(document.body),u&&(y.observe(u),y.observe(r)),()=>{l==null||l.dispose(),b.dispose(),h(),y.disconnect(),cancelAnimationFrame(E);for(const S of["scroll","resize","hashchange"])window.removeEventListener(S,M)}},[s])}function Jl({videoRef:s,small:r=!1,className:u="",onPaint:l,localized:h=!1,nativePlayback:m=!1,mirrorRef:v,...x}){const g=z.useRef(),d=z.useRef(),b=s||g;return z.useLayoutEffect(()=>{if(!h||!x.src)return;const f=b.current;if(f.getAttribute("src")===x.src)return;const E=f.currentTime;f.src=x.src,E>0&&(f.currentTime=E)},[b,h,x.src]),z.useLayoutEffect(()=>{const f=b.current,E=d.current,C=E.getContext("2d",{alpha:!1});if(!C)return;const U=typeof f.requestVideoFrameCallback=="function",M=m;let y=null,S=-1;function j(wt=!1){if(f.readyState<2||!f.videoWidth||!f.videoHeight||f.seeking||!wt&&S===f.currentTime)return;const gt=Math.min(1,(r?320:1920)/Math.max(f.videoWidth,f.videoHeight)),Et=Math.max(1,Math.round(f.videoWidth*gt)),mt=Math.max(1,Math.round(f.videoHeight*gt));(E.width!==Et||E.height!==mt)&&(E.width=Et,E.height=mt);try{C.drawImage(f,0,0,Et,mt),l==null||l(E,f.currentTime),S=f.currentTime,E.hasAttribute("data-painted")||E.setAttribute("data-painted","")}catch{}}function H(){M||y!==null||f.paused||document.hidden||(y=U?f.requestVideoFrameCallback(D):requestAnimationFrame(D))}function D(){y=null,j(),H()}function W(){y!==null&&(U?f.cancelVideoFrameCallback(y):cancelAnimationFrame(y),y=null)}function V(){W(),M&&(j(!0),E.style.removeProperty("visibility"),f.style.removeProperty("opacity"))}function F(){if(document.hidden||f.paused){V(),!M&&!document.hidden&&j(!0);return}if(M){!f.seeking&&f.readyState>=2&&(f.style.opacity="1",E.style.visibility="hidden");return}j(!0),H()}function ot(){W(),S=-1,h||E.removeAttribute("data-painted")}const pt=["loadeddata","playing","pause","seeked","canplay"];for(const wt of pt)f.addEventListener(wt,F);f.addEventListener("timeupdate",yt);function yt(){if(M){!f.paused&&E.style.visibility!=="hidden"&&F();return}(S<0||Math.abs(f.currentTime-S)>.16)&&j()}return f.addEventListener("emptied",ot),document.addEventListener("visibilitychange",F),E.addEventListener("contextrestored",F),F(),()=>{V();for(const wt of pt)f.removeEventListener(wt,F);f.removeEventListener("timeupdate",yt),f.removeEventListener("emptied",ot),document.removeEventListener("visibilitychange",F),E.removeEventListener("contextrestored",F)}},[b,r,x.src,l,h,m]),R.jsxs("span",{className:"film-frame "+u,"data-live":x["data-live"],children:[R.jsx("video",{ref:b,...x,src:h?void 0:x.src}),R.jsx("canvas",{ref:d,"aria-hidden":"true"}),v&&R.jsx("canvas",{width:"320",height:"168",ref:v,className:"mirror","aria-hidden":"true"})]})}function Ya({en:s,zh:r,english:u}){return R.jsxs("span",{className:"turn",children:[R.jsx("span",{lang:"zh-CN","aria-hidden":s,children:r}),R.jsx("span",{lang:"en","aria-hidden":!s,children:u})]})}const wc=s=>{const r=s.getBoundingClientRect();return r.height>0&&r.bottom>0&&r.top<innerHeight&&getComputedStyle(s).visibility==="visible"},Dp=s=>{const r=s.getBoundingClientRect();return r.left+r.width/2},Fh=["|!1:/","2F?5=E+XZ73","0X9#AK8%&M?R","%#@X8&3?M7+09"];function Gh(s,r,u,l){const h=s.getBoundingClientRect(),m=r.getBoundingClientRect(),{width:v,height:x}=m;if(!v||!x||!h.width||!h.height)return;const g=getComputedStyle(r),d=parseFloat(g.fontSize),b=Math.max(1,Math.round(r.offsetHeight/(parseFloat(g.lineHeight)||d*1.3))),f=document.createElement("i");f.className="scramble",f.setAttribute("aria-hidden","true"),f.style.fontSize=g.fontSize,f.style.fontWeight=g.fontWeight;const E=[],C=document.createRange(),U=document.createTreeWalker(r,NodeFilter.SHOW_TEXT),M=y=>(y*100).toFixed(3)+"%";for(;U.nextNode();){const y=U.currentNode;let S=0;for(const j of y.data){const H=S;if(S+=j.length,!j.trim())continue;C.setStart(y,H),C.setEnd(y,S);const D=C.getBoundingClientRect();if(!D.width||!D.height)continue;const W=Math.min(b-1,Math.max(0,Math.floor((D.top+D.height/2-m.top)*b/x))),V=document.createElement("i");V.style.left=M((D.left-h.left)/h.width),V.style.width=M(D.width/h.width),V.style.top=M((m.top-h.top+W*x/b)/h.height),V.style.height=M(x/b/h.height);const F=D.width/d,ot=F<.39?0:F<.6?1:F<.88?2:3;F<.6&&(V.style.fontSize=F<.39?".76em":".83em"),f.appendChild(V);const pt=M((D.right-m.left)/v),yt=M(W/b),wt=M((W+1)/b),gt="polygon(-2% -2%,102% -2%,102% "+yt+","+pt+" "+yt+","+pt+" "+wt+",-2% "+wt+")";E.push({cell:V,pool:Fh[ot],crop:gt})}}if(E.length)return{slot:s,face:r,box:f,glyphs:E,wait:u,duration:l,count:0,frame:-1}}function Xh(s,r){const u=[...document.querySelectorAll(".mast nav .turn")].reverse(),l=[],h=(f,E,C,U=f.querySelector('span[aria-hidden="false"]'))=>{if(!U||!wc(f))return;const M=Gh(f,U,E,C);M&&l.push(M)};u.forEach((f,E)=>h(f,115+E*42,E===0?240:390));const m=document.querySelector(".hello");h(m,160,370,m.querySelector('[lang="'+s+'"]')),h(document.querySelector(".statement"),190,790);let v=0;for(const f of document.querySelectorAll("main .turn,footer .turn"))wc(f)&&h(f,160+Math.min(v++,6)*24,430);for(const f of l)f.face.style.clipPath="inset(50%)",f.slot.appendChild(f.box);const x=performance.now();let g=0;function d(f){f.face.style.removeProperty("clip-path"),f.box.remove()}function b(f){let E=!1;const C=Math.max(0,f-x)*(r?2.1:1);for(const U of l){const{glyphs:M,wait:y,duration:S,face:j}=U;if(U.count===M.length)continue;if(!j.isConnected||C>=y+S){d(U),U.count=M.length;continue}E=!0;const H=Va((C-y)/S),D=Math.floor(H*M.length);if(D>U.count){for(let V=U.count;V<D;V++)M[V].cell.remove();U.count=D,j.style.clipPath=M[D-1].crop}const W=r?0:Math.floor(C/74);if(U.frame!==W){U.frame=W;for(let V=U.count;V<M.length;V++){const{cell:F,pool:ot}=M[V],pt=Math.floor(Math.random()*ot.length);F.textContent=ot[pt]===F.textContent?ot[(pt+1)%ot.length]:ot[pt]}}}E&&(g=requestAnimationFrame(b))}return b(x),()=>{cancelAnimationFrame(g),l.forEach(d)}}function Qh(){const[s,r]=z.useState(!1),u=z.useRef([]),l=z.useRef(null);function h(){var v;(v=l.current)==null||v.call(l),l.current=null;for(const x of u.current)x.cancel();u.current=[]}z.useLayoutEffect(()=>{const v=matchMedia("(prefers-reduced-motion: reduce)");return v.addEventListener("change",h),window.addEventListener("resize",h),()=>{h(),v.removeEventListener("change",h),window.removeEventListener("resize",h)}},[]);function m(){const v=document.documentElement,x=s?"zh-CN":"en";h(),v.lang=x,document.getElementById("portfolio").dataset.chosenLanguage=x,Tc.flushSync(()=>r(!s));const g=t0();if(l.current=Xh(x,g),g||!Element.prototype.animate)return;function d(y,S,j,H,D){u.current.push(y.animate(S,{duration:j,delay:H,easing:D,fill:"backwards"}))}const b=document.querySelector(".mast"),f=Dp(b.querySelector(".language")),E=f-Dp(b.querySelector("nav a")),C=b.querySelector(".glass-flash"),U=y=>"translate3d("+y+"px,0,0) translateX(-50%)";d(C,[{transform:U(f+18),opacity:0},{transform:U(f),offset:.19,opacity:1},{transform:U(f-E),offset:.65,opacity:.79},{transform:U(f-E*1.42),opacity:0}],720,0,"linear");for(const y of document.querySelectorAll(".opening h1>span,.archive h2,.about h2")){if(!wc(y)||!CSS.supports("background-clip","text"))continue;const S=getComputedStyle(y).color,j={color:"transparent",backgroundImage:"linear-gradient(109deg,"+S+" 37%,var(--ray-a) 45%,var(--ray-b) 49%,var(--ray-c) 52%,"+S+" 60%)",backgroundSize:"280% 100%",backgroundClip:"text"};d(y,(s?["100%","0%"]:["0%","100%"]).map(D=>({...j,backgroundPosition:D+" 50%"})),730,y.matches("h1 span+span")?167:118,"cubic-bezier(.36,.1,.25,.98)")}const M=u.current;Promise.allSettled(M.map(y=>y.finished)).then(()=>{u.current===M&&(u.current=[])})}return[s,m,h]}const Kh=`<!doctype html>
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
`,Jh=`<!doctype html>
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
`,Ih=`/*!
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
@font-face{font-family:'Montserrat';font-style:normal;font-weight:100 900;font-display:swap;src:url(data:font/woff2;base64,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) format('woff2');unicode-range:U+0020-007E,U+00A0-00AC,U+00AE-00FF,U+2007-200B,U+2010,U+2012-2015,U+2018-201A,U+201C-201E,U+2020-2022,U+2030,U+2032-2033,U+2039-203A,U+2044,U+2052;}`,Wh=[Kh,Jh].map(s=>s.replace("/*MONTSERRAT*/",()=>Ih+`
#spec,#dev{transform-style:preserve-3d}`)),Ph=22.5;function $h({en:s,selected:r,playing:u,replay:l,label:h,thumb:m,onReady:v,onError:x}){const g=z.useRef(null),d=z.useRef(0),[b,f]=z.useState([!1,!1]),E=Number(s),C=b[E];async function U(M,y){try{const S=y.contentWindow;if(await S.ready,!y.isConnected)return;S.frameAt(0),f(j=>j.map((H,D)=>D===M||H)),v()}catch{y.isConnected&&x()}}return z.useLayoutEffect(()=>{const M=g.current,y=new ResizeObserver(([S])=>{const{width:j,height:H}=S.contentRect;M.style.setProperty("--scene-scale",Math.min(j/1440,H/810))});return y.observe(M),()=>y.disconnect()},[]),z.useLayoutEffect(()=>{r&&(d.current=0)},[r,l]),z.useLayoutEffect(()=>{if(!C)return;const M=g.current.children[E].contentWindow,y=m.current;let S,j=performance.now()-d.current*1e3,H=-1/0;function D(W){var F;const V=u?Math.max(0,W-j)/1e3%Ph:d.current;d.current=V,M.frameAt(V),r&&y&&W-H>=200&&(H=W,y.readyState>=2&&!y.seeking&&Math.abs(y.currentTime-V)>.12&&(y.currentTime=V),u&&y.paused&&((F=y.play())==null||F.catch(()=>{})),u||y.pause()),u&&(S=requestAnimationFrame(D))}return D(performance.now()),()=>cancelAnimationFrame(S)},[C,E,u,r,l,m]),R.jsx("div",{className:"film-frame original review-scene",ref:g,"data-live":r,"data-ready":!!C,role:"img","aria-label":h,"aria-hidden":!r,inert:!0,children:Wh.map((M,y)=>R.jsx("iframe",{srcDoc:M,tabIndex:-1,title:y?"Design Fidelity Review":"设计还原度验收","aria-hidden":"true",onLoad:S=>U(y,S.currentTarget),style:{position:"absolute",top:"50%",left:"50%",width:1440,height:810,maxWidth:"none",border:0,transform:"translate(-50%,-50%) scale(var(--scene-scale,0))",visibility:C&&E===y?"visible":"hidden"}},y))})}const _h="data:image/webp;base64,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",tm="data:image/webp;base64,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";function em(s,r){const u=r.getContext("2d",{alpha:!1});let l=0,h=-1;function m(){if(!(s.readyState<2||s.seeking||!s.videoWidth||h===s.currentTime))try{u.drawImage(s,0,0,r.width,r.height),h=s.currentTime,r.hasAttribute("data-painted")||r.setAttribute("data-painted","")}catch{}}function v(){l=0,m(),!s.paused&&!document.hidden&&(l=requestAnimationFrame(v))}function x(){l||v()}const g=["loadeddata","playing","pause","seeked","timeupdate"];for(const d of g)s.addEventListener(d,x);return document.addEventListener("visibilitychange",x),x(),()=>{cancelAnimationFrame(l);for(const d of g)s.removeEventListener(d,x);document.removeEventListener("visibilitychange",x),r.removeAttribute("data-painted")}}function e0(s,r,u=()=>{var l;return(l=s.play())==null?void 0:l.catch(()=>{})}){if(!s.paused)return;if(s.currentTime>.02){u();return}const l=["progress","canplay","loadeddata","suspend","playing"];let h,m;function v(){clearTimeout(m);for(const d of l)s.removeEventListener(d,g)}function x(){v(),s.paused&&u()}function g(){if(!s.paused){v();return}if(s.readyState<2)return;const d=performance.now();h===void 0&&(h=d,clearTimeout(m),m=setTimeout(x,5e3));const b=d-h>1750?r.slowBuffer:r.startBuffer,f=s.buffered;(s.networkState===s.NETWORK_IDLE||f.length&&f.end(0)>=b)&&x()}m=setTimeout(x,2400);for(const d of l)s.addEventListener(d,g);return g(),v}function nm(s,r){let u,l,h=!1,m,v,x=!s.paused&&!s.seeking&&s.readyState>=3;function g(){const y=s.buffered;for(let S=0;S<y.length;S++)if(y.start(S)<=s.currentTime+.05&&y.end(S)>=s.currentTime)return y.end(S);return s.currentTime}function d(){clearTimeout(u),clearTimeout(l),h=!1}function b(){var y;d(),s.paused&&((y=s.play())==null||y.catch(()=>{}))}function f(){if(!h||s.readyState<3)return;const y=g(),S=s.duration;if(s.networkState===s.NETWORK_IDLE||y>=S-.05){b();return}const j=(performance.now()-v)/1e3;if(j<.6)return;const H=.85*(y-m)/j;let D=Math.max(m+2,S-H*(S-s.currentTime));for(const[W,V]of r.peaks||[])W>s.currentTime&&(D=Math.max(D,V*S-H*(W-s.currentTime)));y>=D&&b()}function E(){!x||s.paused||s.seeking||s.currentTime<.02||h||(clearTimeout(u),u=setTimeout(()=>{var j;if(!x||s.readyState>=3||s.seeking||s.paused)return;m=g();const y=(j=r.peaks)==null?void 0:j.find(([H])=>H>s.currentTime),S=Math.max(y?y[1]*s.duration:0,s.currentTime+2);m>=Math.min(s.duration-.05,S)||(v=performance.now(),h=!0,s.pause(),l=setTimeout(b,4e3))},160))}function C(){d(),x=!0}function U(){x=!1,h?b():d()}const M={waiting:E,progress:f,canplay:f,suspend:f,playing:C,seeking:U};for(const[y,S]of Object.entries(M))s.addEventListener(y,S);return()=>{d();for(const[y,S]of Object.entries(M))s.removeEventListener(y,S)}}const am="/mimo_portfolio/assets/oneai-v19-DAxB6aoK.mp4",im="/mimo_portfolio/assets/oneai-opening-Us8vVQ8R.png",om="/mimo_portfolio/assets/oneai-poster-CH2OBOr_.png",lm="/mimo_portfolio/assets/coinw-a-DuAcaOUV.mp4",Lp="/mimo_portfolio/assets/coinw-poster-D26wv54k.png",n0="/mimo_portfolio/assets/coinw-poster-Cr3chQpx.webp",sm="/mimo_portfolio/assets/botchain-DSEHsOLI.mp4",Rp="/mimo_portfolio/assets/botchain-poster-C1iZ0iO1.png",rm="/mimo_portfolio/assets/rena-logo-fNPEMnjz.mp4",Hp="/mimo_portfolio/assets/rena-poster-CfYclplY.png",cm="/mimo_portfolio/assets/oneai-spine-4j_OHdL3.png",um="/mimo_portfolio/assets/coinw-spine-tG3tg5Cv.png",dm="/mimo_portfolio/assets/botchain-spine-CRdrlDDE.png",fm="/mimo_portfolio/assets/rena-spine-BDlBwLln.png",pm="/mimo_portfolio/assets/oneai-preview-B4EZ2TAD.mp4",hm="/mimo_portfolio/assets/coinw-preview-CUOcpOrP.mp4",mm="/mimo_portfolio/assets/botchain-preview-CJGtscnX.mp4",gm="/mimo_portfolio/assets/rena-preview-CrsHNiwQ.mp4",Ac=[pm,hm,mm,gm];function qp(s){let r;if(Uint8Array.fromBase64)r=Uint8Array.fromBase64(s);else{const u=atob(s);r=new Uint8Array(u.length);for(let l=0;l<u.length;l++)r[l]=u.charCodeAt(l)}return r}function Eo(s){if(s.startsWith("clip:")){const u=document.querySelectorAll(`script[data-clip="${s.slice(5)}"]`);return URL.createObjectURL(new Blob(Array.from(u,l=>qp(l.textContent)),{type:"video/mp4"}))}if(!s.startsWith("data:"))return s;const r=s.slice(5,s.indexOf(";"));return URL.createObjectURL(new Blob([qp(s.slice(s.indexOf(",")+1))],{type:r}))}const He={0:{name:"OneAI",id:"oneai",spine:cm,film:am,opening:im,poster:om},1:{name:"CoinW",id:"coinw",spine:um,film:lm,opening:Lp,poster:Lp,sound:!0,onPaint:Am},2:{name:"BOTChain",id:"botchain",spine:dm,film:sm,opening:Rp,poster:Rp,sound:!0},3:{name:"Rena Labs",id:"rena",spine:fm,film:rm,opening:Hp,poster:Hp,onPaint:wm}};for(const s of Object.values(He)){s.spine=Eo(s.spine),s.film=Eo(s.film);const r=Eo(s.poster);s.opening=s.opening===s.poster?r:Eo(s.opening),s.poster=r}const a0=Ac&&matchMedia("(max-width:740px)").matches,bm=s=>'url("'+(a0&&Number(s)===1?n0:He[s].poster)+'")';function Il(s,r){var h;if(s===r.parentNode)return;const u=r.querySelector("video"),l=u&&!u.paused;s.moveBefore&&s.isConnected&&r.isConnected?s.moveBefore(r,null):s.appendChild(r),l&&u.paused&&((h=u.play())==null||h.catch(()=>{}))}function xm(s,r){const u=s.querySelector(":scope > .project-film");if(u)return Il(r,u),()=>{var l;u.parentNode===r&&s.isConnected&&(Il(s,u),(l=u.querySelector("video"))==null||l.dispatchEvent(new Event("mimo-placed")))}}function vm(s,r,u,l,h=0){let m=!0,v=0,x;const g=()=>m&&u()&&!document.hidden;function d(){!g()||s.paused||s.seeking||s.readyState<2||(x=void 0,r.hasAttribute("data-blocked")&&delete r.dataset.blocked,l==null||l())}function b(){g()&&s.paused&&(r.dataset.blocked="")}function f(){var j;x=void 0,g()&&s.paused&&((j=s.play())==null||j.catch(H=>{H.name!=="AbortError"&&b()}))}function E(){if(g()){if(!s.paused){d();return}if(h&&s.currentTime===0&&!s.error){if(x)return;x=e0(s,{startBuffer:h,slowBuffer:h},f)}else f()}}function C(){clearTimeout(v),g()&&(v=setTimeout(E,100))}function U(){x==null||x(),s.error&&s.load(),f()}const M=r.querySelector(".film-retry");M==null||M.addEventListener("click",U);const y={playing:d,seeked:d,timeupdate:d,pause:C,"mimo-placed":E,error:b};for(const[j,H]of Object.entries(y))s.addEventListener(j,H);window.addEventListener("pageshow",E);function S(){m=!1,x==null||x(),clearTimeout(v),delete r.dataset.blocked,M==null||M.removeEventListener("click",U);for(const[j,H]of Object.entries(y))s.removeEventListener(j,H);window.removeEventListener("pageshow",E)}return{sync:E,destroy:S}}function ym({en:s}){return R.jsx("button",{className:"film-retry",type:"button","aria-label":s?"Play video":"播放视频",children:R.jsx("svg",{width:"22",height:"22",viewBox:"0 0 22 22",fill:"currentColor","aria-hidden":"true",children:R.jsx("path",{d:"M6 3.5V18.5L19 11Z"})})})}function wm(s,r){const u=s.closest(".rena-live");if(!u)return;const l=r>=2.61&&r<5.39?"pink":r>=1.94&&r<2.61||r>=7.27&&r<8.57?"split":"black";u.dataset.matte!==l&&(u.dataset.matte=l)}const xc=[[0,50],[83,50],[88,31],[96,20],[104,81],[120,81],[131,96],[154,96],[172,80],[186,59],[193,50],[330,50],[345,43],[358,50],[366,67],[378,81],[383,81],[390,47],[418,47],[435,50],[485,50],[502,50],[526,76],[585,76]];function Am(s,r){const u=s.closest(".surface");if(!u)return;const l=Math.round(r*24);u.classList.toggle("coin-ending",l>=515);const h=xc.findIndex(([b])=>b>=l);if(h<1){u.style.removeProperty("--coin-x");return}const[m,v]=xc[h-1],[x,g]=xc[h],d=(v+(g-v)*(l-m)/(x-m)).toFixed(1)+"%";u.style.getPropertyValue("--coin-x")!==d&&u.style.setProperty("--coin-x",d)}function Mm({project:s,index:r,preview:u,stacked:l}){const{id:h,film:m,opening:v,onPaint:x}=He[r],g=l&&!!Ac,d=g?Ac[r]:m,b=z.useRef(),f=z.useRef(-1),[E]=z.useState(()=>{const C=document.createElement("span");return C.className="project-film "+h+"-live",C.setAttribute("aria-hidden","true"),C});return z.useLayoutEffect(()=>{const C=b.current,U=f.current===r&&s<0;f.current=s,C.muted=!0;function M(){if(C.pause(),!g)return;const Et=setTimeout(()=>{!C.paused||C.preload!=="none"||C.networkState!==C.NETWORK_LOADING||(!C.buffered.length||C.buffered.end(0)<C.duration-.05)&&C.load()},230);return()=>clearTimeout(Et)}if(s>=0&&s!==r)return M();const y=document.querySelector(s===r?".project .case-cover":'#work [data-film-slot="'+h+'"]'),S=s===0&&r===0?y.closest(".project").querySelector("[data-film-end]"):null;if(Il(y,E),s<0&&!u)return M();s<0&&!U&&C.paused&&C.currentTime>0&&(C.currentTime=0);function j(){s<0&&!y.hasAttribute("data-playing")&&(y.dataset.playing="")}const H=()=>E.classList.toggle("show-wordmark",C.currentTime>=7.42);h==="botchain"&&(H(),C.addEventListener("timeupdate",H),C.addEventListener("seeked",H));const D=matchMedia("(prefers-reduced-motion:reduce)");let W=!1,V=!1;const F=vm(C,y,()=>V,j,g&&h==="coinw"?1.35:0);function ot(){const Et=document.getElementById("mimo-opening");if(V=W&&(!Et||!!Et.style.pointerEvents)&&!D.matches,!V||document.hidden){delete y.dataset.playing,C.pause();return}F.sync()}let pt=!1,yt=!1,wt=!1;const gt=new IntersectionObserver(Et=>{for(const mt of Et){const St=mt.isIntersecting&&mt.intersectionRatio>=.02;mt.target===y?pt=St:yt=St}W=pt||yt,S&&W&&(yt&&!wt&&(C.readyState>0&&!D.matches&&(C.currentTime=0),wt=!0),(yt||E.parentNode===S)&&Il(yt?S:y,E)),ot()},{threshold:[0,.02]});return gt.observe(y),S&&gt.observe(S),window.addEventListener("mimo-reveal",ot),document.addEventListener("visibilitychange",ot),D.addEventListener("change",ot),()=>{C.muted=!0,delete y.dataset.playing,F.destroy(),C.removeEventListener("timeupdate",H),C.removeEventListener("seeked",H),gt.takeRecords(),gt.disconnect(),window.removeEventListener("mimo-reveal",ot),document.removeEventListener("visibilitychange",ot),D.removeEventListener("change",ot)}},[s,E,r,h,u,g]),z.useLayoutEffect(()=>()=>E.remove(),[E]),Tc.createPortal(R.jsx(Jl,{videoRef:b,onPaint:x,nativePlayback:l,src:d,poster:s===r||u&&!l?a0&&r===1?n0:v:void 0,muted:!0,playsInline:!0,loop:!0,disablePictureInPicture:!0,preload:g&&(s===r||s<0&&u)?"auto":"none","aria-hidden":"true"}),E)}function Sm({en:s}){const[r,u]=z.useState(!1),l=r?s?"Mute":"静音":s?"Play from start with sound":"从头播放并开启声音";function h(m){var x;const v=m.currentTarget.parentElement.querySelector("video");if(v){if(!v.muted){v.muted=!0,u(!1);return}v.currentTime=0,v.muted=!1,u(!0),(x=v.play())==null||x.catch(()=>{v.muted=!0,u(!1)})}}return R.jsx("button",{type:"button",className:"film-sound",onClick:h,title:l,"aria-label":l,children:R.jsxs("svg",{width:"20",height:"20",viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:"1.7",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[R.jsx("path",{d:"M3 9h4l5-4v14l-5-4H3Z"}),r?R.jsx("path",{d:"M15.8 8.6a5.2 5.2 0 0 1 0 6.8M18.6 5.7a9 9 0 0 1 0 12.6"}):R.jsx("path",{d:"m16.4 9.6 4.8 4.8m0-4.8-4.8 4.8"})]})})}const km="/mimo_portfolio/assets/second-life-BKhwjoYG.mp4",Em="/mimo_portfolio/assets/second-life-mobile-CSGFbLRI.mp4",Um="/mimo_portfolio/assets/nova-review-Cc6M3Mab.mp4",Tm="/mimo_portfolio/assets/nova-review-en-Y_OKvAeT.mp4",zm="/mimo_portfolio/assets/reel-3-xiZQbG3v.mp4",Cm="/mimo_portfolio/assets/second-life-preview-BRRLhoXJ.mp4",Bm="/mimo_portfolio/assets/nova-review-preview--HhhWkxA.mp4",jm="/mimo_portfolio/assets/nova-review-en-preview-BM4gTNnE.mp4",Dm="/mimo_portfolio/assets/reel-small-3-Ccyq1Prn.mp4",Ae=[null,{id:"second-life",src:km,phone:Em,preview:Cm,startBuffer:.48,slowBuffer:1.8,zh:"废稿器官捐献中心",en:"Second Life"},{id:"nova-review",src:Um,srcEn:Tm,preview:Bm,previewEn:jm,startBuffer:1.9,slowBuffer:4.2,peaks:[[8.2,.74],[12,.87],[17,.97]],zh:"走查验收",en:"Design Fidelity Review"},{src:zm,preview:Dm}];function Lm(){var r;const s=JSON.parse(((r=document.querySelector("#film-data"))==null?void 0:r.textContent)||"null");return Ae.map((u,l)=>{var h;return(h=s==null?void 0:s[l])!=null&&h.src?s[l]:null})}function Rm(s,r,u=!1){return(s==null?void 0:s.src)||u&&Ae[r].previewEn||Ae[r].preview}const Hm="/mimo_portfolio/assets/car-CNcUSINT.webp",qm="/mimo_portfolio/assets/sail-D1lnrqPj.webp",Nm="/mimo_portfolio/assets/poppy-CfV74gab.webp",Om="/mimo_portfolio/assets/summer-8aTSY2bO.webp",Np=matchMedia("(prefers-reduced-motion: reduce)"),Wl=(s,r=0,u=1)=>Math.max(r,Math.min(s,u)),Zm=s=>Wl(s)**2*(3-2*Wl(s));let vc;function Vm(){if(!vc){const s=[Hm,qm,Nm,Om].map(r=>{const u=new Image;return u.src=r,u});vc=Promise.all([document.fonts.load("600 20px Montserrat","123 ETH"),...[400,500,700].map(r=>document.fonts.load(r+' 16px "HarmonyOS Sans SC"',"交易")),...s.map(r=>r.decode())]).then(()=>s)}return vc}function Ym(s,r,u,l,h){const m=document.createElement("canvas");m.tabIndex=0,m.setAttribute("role","button"),s.append(m);const v=new AbortController,{signal:x}=v,g=m.getContext("2d");let d=0,b=0,f,E=1,C=!1;const U={host:s,canvas:m,c:g,images:u,queue:y,cap:Wl,smooth:Zm,run:H,local:j,rm:Np,signal:x,en:l};function M(V){d=0;const F=b?Wl((V-b)*.001,.001,.05):1/60;b=V,g.setTransform(1,0,0,1,0,0),g.clearRect(0,0,m.width,m.height),g.setTransform(E,0,0,E,(m.width-640*E)/2,(m.height-330*E)/2),g.save();const ot=f(V,F,E);g.restore(),m.hasAttribute("data-painted")||m.setAttribute("data-painted",""),h(m,E),ot?y():b=0}function y(){!d&&f&&C&&!x.aborted&&(d=requestAnimationFrame(M))}function S(){const V=m.clientWidth,F=m.clientHeight;if(!V||!F)return;const ot=Math.min(Math.max(devicePixelRatio||1,1.6),2.75,2150/V),pt=Math.round(V*ot),yt=Math.round(F*ot);(m.width!==pt||m.height!==yt)&&(m.width=pt,m.height=yt),U.compact=V<450;const wt=s.id==="trade"?510:s.id==="album"?580:640;E=Math.min(pt/wt,yt/330),y()}function j(V){const F=m.getBoundingClientRect();return{x:320+((V.clientX-F.x)/F.width-.5)*m.width/E,y:165+((V.clientY-F.y)/F.height-.5)*m.height/E}}function H(V){f=V,S(),E&&m.clientWidth&&M(performance.now())}const D=new ResizeObserver(S),W=new IntersectionObserver(([V])=>{C=V.isIntersecting,C?S():(cancelAnimationFrame(d),b=d=0)},{rootMargin:"150px"});return D.observe(m),W.observe(m),window.addEventListener("resize",S,{signal:x}),Np.addEventListener("change",y,{signal:x}),m.oncontextmenu=V=>V.preventDefault(),r(U),{translate(V){var F;V!==U.en&&(U.en=V,(F=U.translate)==null||F.call(U),y())},dispose(){var V;v.abort(),(V=s.stopDemo)==null||V.call(s),cancelAnimationFrame(d),W.disconnect(),D.disconnect();for(const F of["stopDemo","demo","rewind"])delete s[F];m.remove()}}}let Vl;function Fm(){if(Vl)return Vl;const s=document.createElement("canvas");s.width=s.height=156;const r=s.getContext("2d"),u=r.createImageData(156,156);let l=42;for(let h=0;h<u.data.length;h+=4)l=Math.imul(1664525,l)+1013904223>>>0,u.data[h]=u.data[h+1]=u.data[h+2]=l>>>24,u.data[h+3]=102;return r.putImageData(u,0,0),Vl="url("+s.toDataURL()+")",Vl}function Gm(s){const{c:r,host:u,canvas:l,local:h,run:m,queue:v,rm:x}=s,g=Math.PI,d=(A,N=0,Q=1)=>Math.min(Q,Math.max(N,A)),b=A=>d(A)**2*(3-2*d(A)),f=(A,N,Q)=>A+(N-A)*Q,E=[9,12,25,36,30,17,7,21,35,28,50,58,49,35,43,58,80,72,56,63,46,35,21,34,25,14,27,42,64,60,72,95,83,69,74,60,76,93,108,87,72,53],C=A=>{let N=Math.imul(A^A>>>16,2146121005);return N=Math.imul(N^N>>>15,2221713035),((N^N>>>16)>>>0)/4294967296},U=A=>{const N=A+17;return 3058.41+3.87*(E[N]??48+23*Math.sin(A*.41)+16*Math.sin(A*.162)+C(A-733)*36-18)+C(A+202)*3},M=new Map;function y(A){if(M.has(A))return M.get(A);const N=U(A),Q=U(A+1),K=[],at=1009*A+305,T=C(at)*g*2,I=C(at+3)*7+7;let Y=N,$=1/0,At=-1/0;for(let Tt=0;Tt<24;Tt++){const vt=at+5*Tt,Dt=(Tt+1)/24,Ht=(C(vt)*18-9+I*Math.sin(9*Dt+T)+6*Math.cos(21*Dt+T*2))*Math.sin(g*Dt),Yt=Tt===23?Q:f(N,Q,Dt)+Ht,zt=Math.min(Y,Yt)-C(vt+1)*10-3-(Tt%23===0?7:0),Kt=Math.max(Y,Yt)+C(vt+2)*10+3+(Tt%23===0?7:0);K.push({o:Y,z:Yt,l:zt,h:Kt}),$=Math.min($,zt),At=Math.max(At,Kt),Y=Yt}const Mt={o:N,z:Q,l:$,h:At,bars:K};return M.size>128&&M.delete(M.keys().next().value),M.set(A,Mt),Mt}const S=(A,N)=>N?y(Math.floor(A/24)).bars[(A%24+24)%24]:y(A),j=A=>String(A).padStart(2,"0");function H(A,N,Q=!1){const K=new Date(Date.UTC(2026,11,14)+A*(N?36e5:864e5)),at=j(K.getUTCMonth()+1),T=j(K.getUTCDate()),I=j(K.getUTCHours())+":00";return Q?at+"/"+T+(N?"  "+I:"  "+K.getUTCFullYear()):N?I:at+"/"+T}const D=new Intl.NumberFormat("en-US",{minimumFractionDigits:2,maximumFractionDigits:2}),W=A=>"$"+D.format(A),V=32,F=608,ot=(F-V)/24,pt=105,yt=268,wt=(A,N)=>V+(A-N+.5)*ot,gt=(A,N)=>Math.floor(d((A-V)/ot,0,23.99999)+N),Et="#f4f5f1",mt="#a6d9d2";function St(A,N,Q,K,at,T){r.fillStyle=T,r.beginPath(),r.roundRect(A,N,Q,K,at),r.fill()}function q(A,N,Q,K,at,T=550,I="left"){s.compact&&K<16&&(K+=3),r.textBaseline="middle",r.textAlign=I,r.font=T+" "+K+"px Montserrat",r.fillStyle=at,r.fillText(A,N,Q)}function _(A,N,Q,K,at,T=1){r.strokeStyle=at,r.lineWidth=T,r.beginPath(),r.moveTo(A,N),r.lineTo(Q,K),r.stroke()}function xt(){r.save(),r.translate(42,34);const A=[[0,-13],[-8,0],[0,-4],[8,0],[0,5],[0,13],[-8,2.4],[8,2.4],[0,7.3]];for(const[N,...Q]of[["#f7f8f6",1,0,2],["#959594",2,0,3],["#c7c8c6",1,2,4],["#656966",2,3,4],["#eeefed",6,8,5],["#939794",7,8,5]])r.beginPath(),Q.forEach(K=>r.lineTo(...A[K])),r.closePath(),r.fillStyle=N,r.fill();r.restore()}const Bt=768,kt=Array.from({length:Bt},(A,N)=>[C(N*9+11),C(N*9+12),C(N*9+13),C(N*9+14),C(N*9+16),C(N*9+18)]);function k(A,N){const Q=Math.floor(A),K=[];let at=0,T=0;for(let Y=Q-1;Y<=Q+25;Y++)K.push({i:Y,x:wt(Y,A),...S(Y,N)});for(let Y=0;Y<=1;Y++){const $=K.slice(Y+1,Y+25),At=Y?b(A-Q):1-b(A-Q);at+=Math.min(...$.map(Mt=>Mt.l))*At,T+=Math.max(...$.map(Mt=>Mt.h))*At}const I=Y=>yt-(yt-pt)*(Y-at)/(T-at);for(const Y of K){Y.up=Y.z>Y.o,Y.y=I(Y.z);const $=(Y.y+I(Y.o))/2,At=Math.max(4.5,Math.abs(Y.y-I(Y.o)));Y.t=$-At/2,Y.b=$+At/2,Y.hi=Math.min(Y.t-2,I(Y.h)),Y.lo=Math.max(Y.b+2,I(Y.l)),Y.dots=Math.min(Bt,Math.round(34+At*7.6))}return K}function Z(){r.save(),r.setLineDash([2,5]);for(let A=103;A<=274;A+=56)_(V,A,F,A,"#eaf1ef1b",.85);r.restore()}function ft(A,N,Q){if(!(Q<=0)){r.save();for(let K=Math.floor(A);K<A+24;K++){const at=K%4===0,T=wt(K,A);r.globalAlpha=Q*d(Math.min(T-V,F-T)/12),_(T,281,T,at?286:284,at?"#9fa2a0":"#565959",1),at&&q(H(K,N),T,302,13,"#abafad",510,"center")}r.restore()}}function it(A,N,Q){if(N<=0)return;const K=A.x,at=A.t,T=A.b-at;r.save(),r.globalAlpha=N;const I=Q?mt:A.up?"#f2f3f0":"#8e9392";_(K,A.hi,K,A.lo,I,1.05);const Y=r.createLinearGradient(K,at,K,at+T);Y.addColorStop(0,A.up?"#afb5b567":"#55585855"),Y.addColorStop(1,A.up?"#63686858":"#7b818147"),r.fillStyle=Y,r.fillRect(K-7.15,at,14.3,T),A.up||(r.strokeStyle=Q?mt:"#969b9966",r.lineWidth=.86,r.strokeRect(K-7.15,at,14.3,T)),_(K-7.2,A.y,K+7.2,A.y,I,1.7),r.restore()}function lt(A,N,Q,K=null,at=1){if(N<=0)return;const T=A.b-A.t,I=Math.abs(Math.imul(A.i,127))%Bt,Y=A.up||Q;r.fillStyle=Q?"#c1f7ee":Y?"#fffffc":"#d5dddd";const $=K&&at<1,At=$?A.x-K.x:0;for(let Mt=0;Mt<A.dots;Mt++){const[Tt,vt,Dt,Ht,Yt,zt]=kt[(I+Mt)%Bt],Kt=A.up?1-vt:vt;let ae=A.x+(Tt-.5)*14.4,le=A.t+T*vt,he=N*(Y?.57:.28)*(.31+.86*Dt)*(.79+.94*Kt**3),ee=.64+1.03*Ht;if($){const qe=d((at-.072*zt-.105*Math.abs(At)/576-.093*Yt)/.73),Ke=b(qe),nn=Math.sin(g*qe),yn=K.x+(Dt-.5)*14,_l=f(K.t,K.b,Ht);ae=f(yn,ae,Ke)+nn*((Tt-.5)*102+(Yt-.5)*34);const ji=nn*((vt-.5)*138-12+At*.033)+Math.sin(2*g*qe)*18*(.5-zt),Fa=f(_l,le,Ke);le=Fa+ji*(ji<0?d((Fa-91)/82):d((276-Fa)/82)),he*=b((at-.01)/.27)*(.83+nn*.51+.17*Ke),ee+=.34*nn}r.globalAlpha=d(he),r.fillRect(ae-ee*.5,le-ee*.5,ee,ee)}r.globalAlpha=1}let st=0,ht=-12,jt=-12,Lt=0,Zt=null,Vt=null,Ut=null,ut=0,bt=0,Rt=0,Ct=-12,Gt=1;const Qt=()=>s.en?"Drag to browse ETH prices. Tap a day to see 24 hours. Arrow keys inspect prices, Enter changes the period.":"横拖浏览行情，点按日线展开为二十四小时，再点合起。左右键查价，回车切换周期";s.translate=()=>{delete u.dataset.period},l.tabIndex=0,l.setAttribute("role","button"),l.setAttribute("aria-label",Qt()),l.style.cursor="grab",l.oncontextmenu=A=>A.preventDefault();function Nt(A,N){if(Ut){if(A===Ut.to)return;Ut.to=A;return}A!==st&&(A?(Gt=N??Zt??Math.round(ht+12),Ct=ht):(Gt=Math.floor((ht+11.5)/24),(Gt<Math.floor(Ct)||Gt>Ct+23)&&(Ct=Gt-12)),Ut={to:A,q:st,base:Ct,hours:A?Gt*24:ht,daily:Gt},Zt=null,ut=0,Lt=0,v())}function et(A,N){if(bt){const zt=A-bt;Rt||(jt=-8,Rt++),zt>830&&Rt===1&&(Nt(1,5),Rt++),zt>2100&&Rt===2&&(Zt=134,ut=A+970,Rt++),zt>3300&&Rt===3&&(Nt(0),Rt++),zt>4650&&(bt=0)}if(Ut){const zt=Ut;zt.q=x.matches?zt.to:d(zt.q+(zt.to?1:-1)*N/(zt.to?1.04:.89)),zt.q===zt.to&&(st=zt.to,ht=jt=st?zt.hours:zt.base,Lt=0,Ut=null)}else if(!Vt){const zt=Math.ceil(N/.006),Kt=N/zt;for(let ae=0;ae<zt;ae++)Lt+=((jt-ht)*194-Lt*25)*Kt,ht+=Lt*Kt;(x.matches||Math.abs(ht-jt)+Math.abs(Lt)*.04<.001)&&(ht=jt,Lt=0)}ut&&A>ut&&(ut=0,Zt=null);const Q=Ut?Ut.q:st,K=Q>.51,at=Ut?K?Ut.hours:Ut.base:ht,T=k(at,K),I=!Ut&&Zt!==null?T.find(zt=>zt.i===Zt):null,Y=(I==null?void 0:I.i)??(Ut&&!K?Ut.daily:Math.round(at+23)),$=S(Y,K),At=($.z/$.o-1)*100,Mt=(At>0?"+":"")+At.toFixed(2)+"%",Tt=W($.z),vt=Ut?"morph":Vt?"drag":st?"hour":"day";u.dataset.state!==vt&&(u.dataset.state=vt),(u.dataset.index!==String(Y)||u.dataset.period!==(K?"1H":"1D"))&&(u.dataset.index=String(Y),u.dataset.period=K?"1H":"1D",u.dataset.price=$.z.toFixed(2),l.setAttribute("aria-label",Qt()+" "+H(Y,K,!0)+" "+Tt)),xt();const Dt=s.compact?20:17;q("ETH",61,35,Dt,Et,670),q("/ USD",s.compact?109:103,35,Dt,"#a9adab",510),K&&q(H(Math.floor((at+11.5)/24),0,!0),s.compact?186:166,35,14,"#a9adab",510),q(Tt,32,71,s.compact?36:33,Et,590);const Ht=32+r.measureText(Tt).width;q(Mt,Ht+14,73,15,At>=0?mt:"#b4b7b6",570),St(476,31,132,44,22,"#ffffff0e"),r.strokeStyle="#ffffff14",r.lineWidth=1,r.stroke();const Yt=b((Q-.16)/.67);if(St(480+62*Yt,35,62,36,18,"#e9ebe8"),q("1D",511,54,15,Yt<.5?"#151616":"#bbbdbb",640,"center"),q("1H",573,54,15,Yt>.5?"#151616":"#bbbdbb",640,"center"),Z(),r.save(),r.beginPath(),r.rect(V-3,90,F-V+6,187),r.clip(),Ut){const zt=Ut,Kt=k(zt.base,!1),ae=k(zt.hours,!0),le=Kt.find(ee=>ee.i===zt.daily)??Kt[13],he=b(Q/.62);for(const ee of Kt){const qe=ee.i===zt.daily,Ke=qe?1-b(Q/.39):1-b(Q/.66),nn=qe?ee.x:ee.x+he*(ee.x<le.x?-1:1)*(136+.5*Math.abs(ee.x-le.x));if(nn<20||nn>620)continue;const yn={...ee,x:nn};it(yn,Ke,!1),lt(yn,Ke,!1)}for(const ee of ae.slice(1,25))it(ee,b((Q-.64)/.36),!1),lt(ee,1,!1,le,Q)}else{for(const zt of T){if(zt.x<23||zt.x>617)continue;const Kt=zt===I,ae=I&&!Kt?.64:1;it(zt,ae,Kt),lt(zt,ae,Kt)}I&&(r.setLineDash([2,4]),_(I.x,94,I.x,277,"#eefdfda0"),r.setLineDash([]),r.fillStyle=mt,r.beginPath(),r.arc(I.x,I.y,4,0,g*2),r.fill())}if(r.restore(),Ut?(ft(Ut.base,0,1-b(Q/.3)),ft(Ut.hours,1,b((Q-.69)/.31))):ft(ht,st,1),I){const zt=H(Y,st,!0),Kt=d(I.x,91,549);St(Kt-59,284,118,32,16,"#e6eeeb"),q(zt,Kt,301,14,"#121414",610,"center")}return!!(Ut||bt||ut||!Vt&&ht!==jt)}u.stopDemo=()=>{bt=Rt=0};function dt(){u.stopDemo(),st=0,ht=jt=Ct=-12,Lt=0,ut=0;const A=Vt==null?void 0:Vt.id;Vt=Ut=Zt=null,A!=null&&l.hasPointerCapture(A)&&l.releasePointerCapture(A),l.style.cursor="grab",v()}u.rewind=dt,u.demo=()=>{dt(),bt=performance.now(),v()};const w=A=>A.y>=23&&A.y<=85&&A.x>=465;l.onpointerdown=A=>{if(!A.isPrimary||Vt||A.button)return;A.preventDefault(),u.stopDemo();const N=h(A);Vt={id:A.pointerId,x:N.x,y:N.y,pill:w(N),last:N.x,time:performance.now(),base:ht,v:0,moved:!1},l.setPointerCapture(A.pointerId),l.style.cursor="grabbing",Lt=0,!Vt.pill&&!Ut&&(Zt=gt(N.x,ht),ut=0),v()},l.onpointermove=A=>{const N=h(A);if(!Vt){if(A.pointerType!=="mouse"||Ut||bt)return;l.style.cursor=w(N)?"pointer":"grab",Zt=N.y>92&&N.y<303&&N.x>V&&N.x<F?gt(N.x,ht):null,ut=0,v();return}if(Vt.id!==A.pointerId||Vt.pill||Ut)return;const Q=Vt,K=N.x-Q.x,at=N.y-Q.y;if(!(!Q.moved&&Math.hypot(K,at)<6)){if(Q.moved||(Q.vertical=Math.abs(at)>Math.abs(K)*1.05),Q.moved=!0,Q.dy=at,!Q.vertical){const T=performance.now();Q.v=f(Q.v,(N.x-Q.last)/Math.max(9,T-Q.time),.54),Q.time=T,Q.last=N.x,ht=jt=Q.base-K/ot}Zt=gt(N.x,ht),v()}};function tt(A,N=!1){if(!Vt||A.pointerId!==Vt.id)return;const Q=Vt;if(Vt=null,l.hasPointerCapture(Q.id)&&l.releasePointerCapture(Q.id),l.style.cursor="grab",N){jt=Math.round(ht),Zt=null,v();return}if(Q.pill)Nt(Q.x<542?0:1);else if(!Q.moved&&performance.now()-Q.time>365&&!Ut)ut=performance.now()+1400;else if(!Q.moved||Q.vertical)(!Q.vertical||Math.abs(Q.dy)>23)&&Nt(Q.vertical?Q.dy<0?1:0:Ut?1-Ut.to:1-st,gt(Q.x,Q.base)),Ut||(ut=performance.now()+1100);else{const K=!x.matches&&performance.now()-Q.time<102?d(Q.v*66/ot,-9,9):0;jt=Math.round(ht-K),Zt=null}v()}l.onpointerup=A=>tt(A),l.onpointercancel=l.onlostpointercapture=A=>tt(A,!0),l.onpointerleave=()=>{!Vt&&!ut&&(Zt=null,v())},l.onkeydown=A=>{if(!(A.ctrlKey||A.metaKey||A.altKey||Vt)&&["ArrowLeft","ArrowRight","ArrowDown","ArrowUp","Enter"," ","Escape","Home"].includes(A.key)){if(A.preventDefault(),u.stopDemo(),A.key==="Home"){dt();return}if(A.key==="Escape"){Zt=null,v();return}if(["ArrowLeft","ArrowRight"].includes(A.key)){if(Ut)return;Zt=(Zt??Math.round(ht+12))+(A.key==="ArrowRight"?1:-1),Zt<jt&&(jt=Zt),Zt>=jt+24&&(jt=Zt-23),ut=performance.now()+2100,v();return}A.repeat||Nt(A.key==="ArrowUp"?1:A.key==="ArrowDown"?0:Ut?1-Ut.to:1-st)}},m(et)}function Xm(s){const{canvas:r,host:u,c:l,queue:h,run:m,rm:v,local:x,images:g,cap:d,smooth:b}=s,f=Math.PI,E=Math.sin,C=Math.cos,U=152,M=184,y=U/4,S=M/4,j=et=>b(d(et)),H=(et,dt,w)=>et+(dt-et)*w,D=(et,dt)=>{const w=document.createElement("canvas");return w.width=et,w.height=dt,w},W=D(y,S),V=W.getContext("2d",{willReadFrequently:!0});let F=1329;function ot(){return F=Math.imul(F,1664525)+1013904223>>>0,F/4294967296}function pt(et){const dt=D(U*3,M*3),w=dt.getContext("2d");w.scale(3,3),w.beginPath(),w.roundRect(0,0,U,M,6),w.clip();const tt=w.createLinearGradient(0,0,U,M);tt.addColorStop(0,"#fffefa"),tt.addColorStop(.72,"#f6f5f2"),tt.addColorStop(1,"#dfdfdb"),w.fillStyle=tt,w.fillRect(0,0,U,M),w.save(),w.beginPath(),w.roundRect(6,6,140,156,2),w.clip(),w.drawImage(et,6,-2,140,175),w.restore(),w.beginPath(),w.roundRect(.5,.5,U-1,M-1,5.5),w.strokeStyle="#ffffffbe",w.lineWidth=.85,w.stroke(),V.clearRect(0,0,y,S),V.imageSmoothingQuality="high",V.drawImage(dt,0,0,y,S);const A=V.getImageData(0,0,y,S).data,N=[];for(let Q=0;Q<y;Q++){const K=(ot()-.5)*.053+.027*E(Q*.31)+.012*C(Q*.7),at=[];for(let T=0;T<S;T++){const I=4*(Q+T*y),Y=A[I],$=A[I+2],At=A[I+1],Mt=.05+K*.7+.442*(T+ot()*.89)/S;at.push({delay:Mt,x:4*Q+2-U/2,y:4*T+2-M/2,color:"rgb("+Y+","+At+","+$+")",r:Y,a:At,b:$,span:.317+.094*ot(),phase:ot()*2*f,scatter:ot()*42-21,landing:(ot()-.5)*38,brightness:.57+.43*ot(),size:1.05+1.55*ot()})}N.push(at)}return{card:dt,grid:N}}let yt=null,wt=0,gt=0,Et=0,mt=0,St=0,q=null,_=!1,xt=0,Bt=0,kt=0,k=0;const Z=[0,1,3,2],ft=[[153,207,-18,.89],[262,186,-6,1.02],[379,193,4,1.07],[486,203,17,.91]];function it(et){const dt=((et+Et)%4+4)%4,w=Math.floor(dt),tt=dt-w,A=ft[w],N=ft[(w+1)%4];let[Q,K,at,T]=A.map((At,Mt)=>H(At,N[Mt],tt));const I=w===3?E(f*tt):0,Y=2-Math.abs(dt-1.62)-4*I;K-=I*13+E(f*tt)*8,T-=.21*I;const $=Math.max(0,Y)*.5*xt;return{x:Q+Bt*Y*4,y:K-8*$,a:(at+d(St*1.52,-6,6)+Bt*2.2)*f/180,k:T+.026*$,z:Y,id:Z[et],delay:[.037,.069,0,.102][et]}}function lt(et,dt,w,tt,A){l.save(),l.translate(et,dt),l.scale(w,tt);const N=l.createRadialGradient(0,0,0,0,0,1);N.addColorStop(0,A),N.addColorStop(1,"transparent"),l.fillStyle=N,l.fillRect(-1,-1,2,2),l.restore()}let st=0,ht=0,jt=0,Lt=0;function Zt(et,dt){const{grid:w,card:tt}=yt[et.id],A=wt-et.delay,N=C(et.a)*et.k,Q=E(et.a)*et.k,K=[];if(l.save(),l.translate(et.x,et.y),l.rotate(et.a),l.scale(et.k,et.k),l.translate(-U/2,-M/2),A<.01)l.shadowColor="#000a",l.shadowBlur=21*dt,l.shadowOffsetY=10*dt,l.shadowOffsetX=2*dt;else{l.beginPath(),l.moveTo(0,M);for(let at=0;at<y;at++){const T=w[at];let I=0;for(;I<S&&A>=T[I].delay;){const Y=T[I++];A<Y.delay+Y.span&&K.push(Y)}l.lineTo(4*at,I*4),l.lineTo(4*at+4,I*4)}l.lineTo(U,M),l.closePath(),l.clip()}if(l.drawImage(tt,0,0,U,M),l.shadowColor="transparent",xt>.01){l.beginPath(),l.roundRect(0,0,U,M,6),l.clip();const at=U*.57+Bt*U*.73,T=l.createLinearGradient(at-71,0,at+53,33);T.addColorStop(0,"transparent"),T.addColorStop(.53,"rgba(255,255,248,"+xt*.104+")"),T.addColorStop(1,"transparent"),l.fillStyle=T,l.fillRect(0,0,U,M)}if(l.restore(),!!K.length){l.save();for(const at of K){const T=(A-at.delay)/at.span,I=j(T/.22),Y=d((T-.12)/.88),$=Y*Y*(1.47-.47*Y),At=E(f*$),Mt=.72+.28*E(at.phase+T*14),Tt=et.x+at.x*N-at.y*Q,vt=et.y+at.x*Q+at.y*N,Dt=H(Tt,320+at.landing,$)+(1-$)*I*at.scatter*.6+At*(12*E(at.phase+T*6)+25*E(6*$+et.id*.31)),Ht=H(vt,53,$)-(1-$)*I*(12+E(at.phase)*10)+At*7*C(at.phase+T*5),Yt=H(4.06*et.k,at.size,I)*(1-.55*$);if(Y>.79){const zt=j((Y-.79)/.21);st+=zt,ht+=at.r*zt,jt+=at.a*zt,Lt+=at.b*zt}if(l.fillStyle=at.color,l.globalAlpha=H(1,at.brightness,I),$>.16){const zt=(5+Mt*14)*j(($-.16)/.72),Kt=(320+at.landing-Dt)/(58+Ht-53),ae=1/Math.sqrt(Kt*Kt+1);l.globalAlpha=at.brightness*Mt*.56;const le=Vt,he=ae*le.a,ee=Kt*he;l.setTransform(he,ee,-ee,he,Dt*le.a+le.e,Ht*le.d+le.f),l.fillRect(-Yt*.44,0,Yt*.88,zt),l.setTransform(Vt)}l.globalAlpha=H(1,at.brightness*Mt,I),l.fillRect(Dt-Yt/2,Ht-Yt/2,Yt,Yt),Mt>.92&&$>.06&&(l.globalAlpha=.16,l.fillRect(Dt-Yt*1.43,Ht-Yt*1.43,Yt*2.86,Yt*2.86),l.fillStyle="#fffefa",l.globalAlpha=.84,l.fillRect(Dt-.61,Ht-.61,1.22,1.22))}l.restore()}}let Vt,Ut=0,ut=0;function bt(et,dt,w){if(l.save(),l.translate(et,dt),l.lineWidth=1.9,l.beginPath(),l.moveTo(-7,6),l.bezierCurveTo(-15,6,-15,-5,-8,-5),l.bezierCurveTo(-6,-14,7,-13,8,-4),l.bezierCurveTo(15,-3,14,6,7,6),l.stroke(),w>.92){const tt=j((w-.92)/.08);l.beginPath(),l.moveTo(-4,3),l.lineTo(-4+3*tt,3+3*tt),l.lineTo(-4+9*tt,3-4*tt),l.stroke()}else l.translate(0,w>0?E(w*27)*1.4:0),l.beginPath(),l.moveTo(0,10),l.lineTo(0,-2),l.moveTo(-4,2),l.lineTo(0,-2),l.lineTo(4,2),l.stroke();l.restore()}function Rt(et){const dt=j(wt/.14),w=j((wt-.9)/.1),tt=d(st/320),A=E(w*f),N=dt-w,Q=66+24*N+(s.en?29:17)*w+4*A,K=22+1.8*tt+2*w,at=35+w*120,T=tt*(11+E(wt*60)*1.5),I=st?ht/st:216,Y=st?jt/st:232,$=st?Lt/st:227,At=vt=>"rgba("+[I,Math.max(Math.min(I,$)-1,Y),$].map(Dt=>Math.round(Dt*.84+40)).join(",")+","+vt+")";if(l.save(),l.translate(320,at),tt>.01&&(l.save(),l.globalCompositeOperation="lighter",lt(0,K+5,213,119,At(tt*.26)),lt(0,K+5,87,46,At(tt*.51)),lt(0,K+4,30,50,"rgba(255,255,247,"+tt*.6+")"),l.restore()),w>0){l.save(),l.globalAlpha=w,lt(0,0,198,120,"#d9f2ea10");for(let vt=0;vt<4;vt++){const Dt=(vt-1.5)/1.5;l.save(),l.translate(Dt*47,-w*49+Math.abs(Dt)*9),l.rotate(Dt*.25),l.shadowColor="#0009",l.shadowBlur=et*11,l.drawImage(yt[Z[vt]].card,-31,-35,62,75),l.restore()}l.restore()}l.beginPath(),l.moveTo(-Q+K,-K),l.arc(Q-K,0,K,-f/2,f/2),l.lineTo(42,K),l.bezierCurveTo(16,K,19,K+T,0,K+T),l.bezierCurveTo(-19,K+T,-16,K,-42,K),l.lineTo(-Q+K,K),l.arc(-Q+K,0,K,f/2,1.5*f),l.closePath(),l.shadowColor="#000b",l.shadowBlur=11*et,l.shadowOffsetY=5*et,l.fillStyle="#040505",l.fill(),l.shadowColor="transparent";const Mt=l.createLinearGradient(0,-K,0,K+T);Mt.addColorStop(0,"#747775"),Mt.addColorStop(.52,"#292b2b"),Mt.addColorStop(1,At(.39+.6*tt)),l.lineWidth=1.26,l.strokeStyle=Mt,l.stroke(),l.strokeStyle="#f7faf7",l.fillStyle="#f1f3f1",l.lineCap="round",l.lineJoin="round";const Tt=-28-11*dt-(s.en?19:0)*w;if(bt(Tt,0,wt),l.font="600 16px Montserrat",l.textBaseline="middle",l.textAlign="center",w>.56)l.font='500 16px Montserrat, "HarmonyOS Sans SC"',l.fillText(s.en?"Backed up":"已备份",18,0);else{const vt=16+6*dt;l.fillText(N>.1?Math.round(100*j((wt-.18)/.74))+"%":"4",N>.1?vt:s.en?11:5,1),N<=.1&&!s.en&&(l.font='500 14px "HarmonyOS Sans SC"',l.fillText("张",21,1));const Dt=41+20*N;l.strokeStyle="#555956",l.lineWidth=1.8,l.beginPath(),l.arc(Dt,0,6.5,0,2*f),l.stroke(),l.strokeStyle="#edf6f2",l.beginPath(),l.arc(Dt,0,6.5,-f/2,2*f*j((wt-.18)/.74)-f/2),l.stroke(),N<.1&&(l.fillStyle="#c1cbc7",l.beginPath(),l.arc(Dt,0,2.1,0,2*f),l.fill())}l.restore()}function Ct(et){u.dataset.state!==et&&(u.dataset.state=et,r.setAttribute("aria-label",s.en?et==="idle"?"Swipe to browse. Tap to back up photos":et==="saved"?"Backed up. Tap to restore photos":"Tap to reverse":et==="idle"?"左右拨动照片，点按备份":et==="saved"?"备份成功，点按取回照片":"点按反向播放"),r.setAttribute("aria-pressed",String(gt===1)))}function Gt(et,dt,w){if(!yt){if(!g.every(N=>N.naturalWidth))return!1;yt=g.map(pt)}if(k){const N=et-k;N>2550?(gt=0,k=0):N>533&&(gt=1)}const tt=v.matches?1:1-Math.exp(-dt*12);if(xt+=(+_-xt)*tt,Bt+=(kt-Bt)*tt,!q){const N=Math.ceil(dt/.006);for(let Q=0;Q<N;Q++)St+=((mt-Et)*187-23*St)*dt/N,Et+=St*dt/N;(v.matches||Math.abs(mt-Et)+Math.abs(St)<.003||ut&&et>ut)&&(Et=mt,St=ut=0)}if(!q&&Math.abs(Et-mt)<.035&&wt!==gt){const N=(Ut?Math.min(120,Math.max(0,et-Ut)):dt*1e3)/(gt?1780:1560);wt=v.matches?gt:d(gt?wt+N:wt-N)}Ut=wt===gt||q?0:et,Vt=l.getTransform(),st=ht=jt=Lt=0;const A=ft.map((N,Q)=>it(Q)).sort((N,Q)=>N.z-Q.z);if(wt<.99)for(const N of A)Zt(N,w);return Rt(w),u.dataset.front=String(A[3].id),Ct(wt!==gt?gt?"uploading":"returning":wt?"saved":Et!==mt?"swiping":"idle"),!!k||wt!==gt||!q&&Et!==mt||Math.abs(kt-Bt)+Math.abs(+_-xt)>.005}function Qt(){gt=1-gt,h()}r.tabIndex=0,r.setAttribute("role","button"),r.style.cursor="pointer",r.onpointerdown=et=>{if(et.button||q||!et.isPrimary)return;ut=k=0;const dt=x(et);q={id:et.pointerId,x:dt.x,y:dt.y,from:Et,move:0,slide:wt===0&&gt===0&&dt.y>75},r.setPointerCapture(et.pointerId)},r.onpointermove=et=>{const dt=x(et);!v.matches&&et.pointerType==="mouse"&&(_=dt.y>74&&Math.abs(dt.x-320)<242&&wt===0,kt=_?d((dt.x-320)/228,-1,1):0),q&&q.id===et.pointerId&&q.slide&&(q.move=dt.x-q.x,Et=q.from+d(q.move/156,-1.52,1.52),St=0),h()};function Nt(et,dt=!1){if(!q||et.pointerId!==q.id)return;const w=q;q=null,r.hasPointerCapture(et.pointerId)&&r.releasePointerCapture(et.pointerId),ut=performance.now()+790,dt?mt=Math.round(w.from):Math.abs(w.move)>=7?mt=Math.round(w.from)+(Math.abs(w.move)>26?Math.sign(w.move):0):(mt=Math.round(w.from),Qt()),h()}r.onpointerup=et=>Nt(et),r.onpointercancel=r.onlostpointercapture=et=>Nt(et,!0),r.addEventListener("touchend",et=>{q&&!et.touches.length&&Nt({pointerId:q.id})},{passive:!0}),r.addEventListener("touchcancel",()=>{q&&Nt({pointerId:q.id},!0)},{passive:!0}),window.addEventListener("blur",()=>{q&&Nt({pointerId:q.id},!0)},{signal:s.signal}),r.onpointerleave=()=>{_=!1,kt=0,h()},r.onclick=et=>{!et.detail&&!q&&Qt()},r.onkeydown=et=>{q||((et.key==="Enter"||et.key===" ")&&(et.preventDefault(),et.repeat||Qt()),wt===0&&(et.key==="ArrowLeft"||et.key==="ArrowRight")&&(et.preventDefault(),ut=0,mt+=et.key==="ArrowRight"?1:-1,h()))},u.rewind=()=>{const et=q==null?void 0:q.id;q=null,et!=null&&r.hasPointerCapture(et)&&r.releasePointerCapture(et),Et=mt=St=wt=gt=k=kt=Bt=xt=Ut=ut=0,_=!1,Ct("idle"),h()},u.stopDemo=()=>{k=0},u.demo=()=>{u.rewind(),mt=-1,k=performance.now(),h()},s.translate=()=>{const et=u.dataset.state;delete u.dataset.state,Ct(et)},Ct("idle"),m(Gt)}function Qm(s){const{host:r,canvas:u,c:l,local:h,queue:m,run:v,rm:x,cap:g,smooth:d}=s,b=Math.PI,f=2*b,E=Math.sin,C=Math.cos,U=(T,I,Y)=>T+(I-T)*Y,M=352,y=148,S=320,j=101,H=282,D=366,W=3,V=[{discount:50,foil:["#bcc2c2","#fafbf7","#cad5d3","#f8efdb","#e5eae7","#a3abaa","#e8edeb"],ink:"#161918",metal:"#55615e"},{discount:30,foil:["#928472","#fff1d4","#bea98a","#f1e8cd","#fcf7ea","#a79475","#fff7dd"],ink:"#261f18",metal:"#695237"},{discount:70,foil:["#425451","#97b8b2","#c3dad6","#8daca7","#d3dfd5","#80948d","#bfd8d1"],ink:"#101917",metal:"#2c4b48"}],F=T=>(T%3+3)%3,ot=134,pt=(T,I)=>{const Y=document.createElement("canvas");return Y.width=T,Y.height=I,Y},yt=(T,I,Y,$,At,Mt)=>{const Tt=T.createLinearGradient(I,Y,$,At);return Mt.forEach((vt,Dt)=>Tt.addColorStop(Dt/(Mt.length-1),vt)),Tt},wt=(T,I,Y=500)=>{T.font=Y+" "+I+"px Montserrat",T.textBaseline="middle"};function gt(T,I,Y,$,At){T.beginPath(),T.arc(I,Y,$,0,f),T.fillStyle=At,T.fill()}function Et(T,I,Y,$,At,Mt,Tt="left",vt=0){wt(T,At,Mt),T.textAlign=Tt,vt&&(T.letterSpacing=vt+"px"),T.fillText(I,Y,$),vt&&(T.letterSpacing="0px")}function mt(T){T.beginPath(),T.moveTo(14,0),T.lineTo(H-8,0),T.arc(H,0,8,b,0,!0),T.lineTo(M-14,0),T.arcTo(M,0,M,14,14),T.lineTo(M,y/2-8),T.arc(M,y/2,8,-b/2,-3*b/2,!0),T.lineTo(M,y-14),T.arcTo(M,y,M-14,y,14),T.lineTo(H+8,y),T.arc(H,y,8,0,b,!0),T.lineTo(14,y),T.arcTo(0,y,0,y-14,14),T.lineTo(0,y/2+8),T.arc(0,y/2,8,b/2,-b/2,!0),T.lineTo(0,14),T.arcTo(0,0,14,0,14),T.closePath()}function St(T,{ink:I,metal:Y}){const $=new Path2D;$.addPath(new Path2D("M0 154V10Q0 0 10 0H73Q81 0 86 5L156 77Q160 81 164 77L234 5Q239 0 247 0H310Q320 0 320 10V154H249V81L180 150Q176 154 170 154H150Q144 154 140 150L71 81V154Z"),new DOMMatrix().skewX(-10).translate(-44,-29).scale(88/320,58/154)),T.save(),T.translate(215,74);const At=new Path2D,Mt=yt(T,-41,-31,38,24,[I,Y,I,I,Y,I]);for(let Tt=-15;Tt<=15;Tt++)for(let vt=-17;vt<=17;vt++){const Dt=vt*3.08,Ht=Tt*3.08,zt=2.26-1.75*d(g((Dt-.56*Ht+7)/72));At.moveTo(Dt+zt,Ht),At.arc(Dt,Ht,zt,0,f);const Kt=g(1-Math.abs(Ht)/48)*g(1-Math.abs(Dt)/55);Kt>.05&&gt(T,Dt,Ht,.22+Kt*.75,Y+"a8")}T.clip($),T.clip(At),T.fillStyle=Mt,T.fillRect(-56,-32,112,64),T.fillStyle=yt(T,-32,-14,42,18,["#ffffff00","#ffffff00","#bce6d733","#fef3cf7a","#abdee358","#ffffff00","#ffffff00"]),T.fillRect(-56,-32,112,64),T.restore()}function q(T,I){const Y=pt(M*W,y*W),$=Y.getContext("2d",{willReadFrequently:!0});let At=14;const Mt=()=>(At=Math.imul(At,1664525)+1013904223>>>0)/4294967296;$.scale(W,W),mt($),$.save(),$.clip(),$.fillStyle=yt($,4,154,M,-25,T.foil),$.fillRect(0,0,M,y),$.fillStyle=yt($,0,0,22,148,["#fff7","#fff0","#0001","#fff2"]),$.fillRect(0,0,M,y),$.fillStyle="#fffb",$.fillRect(1,0,M-2,1);for(let Ht=0;Ht<y;Ht+=.67)$.fillStyle=Mt()<.48?"#00000009":"#ffffff30",$.fillRect(0,Ht,M,.28);for(let Ht=0;Ht<13e3;Ht++)$.fillStyle=Ht%2?"#ffffff41":"#00000011",$.fillRect(M*Mt(),y*Mt(),.43,.46);St($,T),$.fillStyle=T.ink,Et($,"MIMO",23,25,16,900,"left",-1.15),Et($,"®",72,20,7.4,650),Et($,String(T.discount),20,77,66,670,"left",-4.2),Et($,"%",109,64,32,610,"left",-1),Et($,"OFF",109,93,16,690,"left",.55),Et($,"C O U P O N    /    0"+(I+1),24,126,10.3,600),$.strokeStyle=T.metal+"94",$.lineWidth=1,$.setLineDash([3,3]),$.beginPath(),$.moveTo(H,12),$.lineTo(H,y-12),$.stroke(),$.setLineDash([]);let Tt=20;for(;Tt<127;){const Ht=[.8,1,1.4,2,3][Math.floor(Mt()*5)];$.fillRect(307,Tt,26,Ht),Tt+=Ht+(.78+Mt()*1.66)}$.save(),$.translate(300,74),$.rotate(-b/2),Et($,"MO  017  "+T.discount+"  28",0,0,8.3,560,"center",1.4),$.restore(),mt($),$.strokeStyle="#53615d53",$.lineWidth=2.3,$.stroke(),$.translate(0,.35),mt($),$.lineWidth=1.15,$.strokeStyle="#ffffffcd",$.stroke(),$.restore(),T.print=Y;const vt=$.getImageData(0,0,Y.width,Y.height).data,Dt=[];for(let Ht=0;Ht<y;Ht+=2.85)for(let Yt=0;Yt<M;Yt+=2.85){const zt=Yt+Mt()*2.83,Kt=Ht+Mt()*2.83,ae=(Math.floor(Kt*W)*Y.width+Math.floor(zt*W))*4;if(zt>=M||Kt>=y||vt[ae+3]<135)continue;const le=Mt()*62;Dt.push({x:zt,y:Kt,start:xt(zt,Kt)+Mt()*.022-.007,duration:.39+Mt()*.085,r:Mt(),phase:Mt()*f,skew:Mt()-.5,shine:Mt(),color:"rgb("+[vt[ae],vt[ae+1],vt[ae+2]].map(he=>Math.min(255,Math.floor(he+le))).join(",")+")"})}T.grains=Dt}const _=T=>.012*E(T*.234)+.019*E(T*.105)+.006*C(T*.734)+.008*E(T*4.33);function xt(T,I){return .046+T/M*.426+_(I)}let Bt=!1;function kt(){Bt||(V.forEach(q),Bt=!0)}let k=0,Z=0,ft=0,it=0,lt=0,st=null,ht=0,jt=0,Lt=0,Zt=0,Vt=0,Ut=-1;const ut=pt(96,96),bt=ut.getContext("2d"),Rt=bt.createRadialGradient(48,48,0,48,48,48);Rt.addColorStop(0,"#f5fffae6"),Rt.addColorStop(.24,"#d8f6ee55"),Rt.addColorStop(1,"#c6ebe000"),bt.fillStyle=Rt,bt.fillRect(0,0,96,96);function Ct(T,I,Y,$){l.save(),l.globalAlpha*=$,l.drawImage(ut,T-Y,I-Y,2*Y,2*Y),l.restore()}function Gt(T,I,Y,$,At,Mt,Tt){if(!(At>.53||Mt<=0)){if(l.save(),l.translate(I,Y),l.scale($,$),l.translate(-M/2,-y/2),l.globalAlpha=Mt,At>0){l.beginPath();for(let vt=0;vt<=y;vt+=1)l.lineTo(M*(At-.046-_(vt))/.426,vt);l.lineTo(M,y),l.lineTo(M,0),l.closePath(),l.clip()}if(l.drawImage(T.print,0,0,M,y),Tt&&jt>.003){mt(l),l.clip();const vt=M*(.5+Zt*.78);l.fillStyle=yt(l,vt-90,0,vt+60,68,["#e1f9f600","#cefcf941","#fff9","#fff7cf2e","#fefddc00"]),l.globalCompositeOperation="screen",l.globalAlpha*=jt*.68,l.fillRect(0,0,M,y)}l.restore()}}function Qt(T,I){if(!I||I>=1)return;l.save(),l.globalCompositeOperation="lighter";const Y=S-M*.5,$=j-y*.5;let At=0;for(const Tt of T.grains){const vt=(I-Tt.start)/Tt.duration;if(vt<=0||vt>=1)continue;const Dt=vt*vt,Ht=1-vt,Yt=E(vt*b),zt=.28+.72*Tt.r,Kt=Y+Tt.x,ae=$+Tt.y,le=E(Tt.phase+vt*4.4)*Yt,he=Ht*Ht*Ht*Kt+3*vt*Ht*Ht*(Kt+Tt.skew*58-64)+3*Dt*Ht*513+Dt*vt*429+le*19*zt,ee=Ht*Ht*Ht*ae+3*vt*Ht*Ht*(ae+70+Tt.skew*79)+3*Dt*Ht*208+Dt*vt*270+C(Tt.phase+3.1*vt)*Yt*16*zt,qe=(.52+Tt.shine*1.4)*(.65+Ht*.42);if(l.globalAlpha=g((.31+Tt.r*.69)*(1-.38*vt)*Ht*10)*(.43+.57*Tt.shine),l.fillStyle=Tt.color,l.fillRect(he-qe*.5,ee-qe*.5,qe,qe),Tt.shine>.973){const Ke=E(b*g(vt*1.15))*Tt.shine;Ct(he,ee,7.4,Ke*.78),Tt.r>.68&&(l.fillStyle="#fffcef",l.fillRect(he-.4,ee-3,.82,6),l.fillRect(he-3,ee-.4,6,.82))}vt>.89&&(At+=.0025)}l.restore();const Mt=g(At);Ct(429,270,62,Mt*.53),Ct(429,270,15,Mt)}function Nt(T,I){const Y=d(g((I-.475)/.43)),$=d(g((I-.49)/.16)),At="$134.00",Mt=ot*(1-T.discount*.01),Tt=("$"+Mt.toFixed(2)).padStart(7," ");l.save();const vt=284-27*$;if(l.fillStyle="#b6bab9",Et(l,"Total",vt-15,271,17.5,500,"right"),l.fillStyle="#f8f9f7",Y===0||Y===1)Et(l,Y===0?At:Tt.trim(),vt,270,33,590,"left",-1);else{let Ht=function(Yt,zt){return l.measureText(Yt.slice(0,zt).trim()).width};l.beginPath(),l.rect(vt-3,252,164,37),l.clip();const Dt=Yt=>d(g(Y*1.42-.42*Yt/6));wt(l,33,590),l.letterSpacing="-1px",l.textAlign="left";for(let Yt=0;Yt<7;Yt++){const zt=Dt(Yt),Kt=vt+U(Ht(At,Yt),Ht(Tt,Yt),Y);At[Yt]===Tt[Yt]||Yt===4?l.fillText(At[Yt],Kt,270):(l.fillText(At[Yt],Kt,270+36*zt),l.fillText(Tt[Yt],Kt,270-36*(1-zt)))}}if(l.restore(),$>0){l.save(),l.translate(429,270);const Dt=$+.15*E(b*$);l.scale(Dt,Dt),l.globalAlpha=$,l.drawImage(T.print,-34,-14,68,28),l.restore()}}function et(T,I){const Y=d(g((I-.64)/.27));Y&&(l.save(),l.globalAlpha=Y,l.translate(S,j+9*(1-Y)),l.scale(.94+.06*Y,.94+.06*Y),l.translate(-M/2,-y/2),mt(l),l.fillStyle=yt(l,27,16,M,y,["#303532","#1b1f1e","#222625"]),l.fill(),l.strokeStyle="#d7e5dd36",l.lineWidth=1,l.stroke(),l.beginPath(),l.moveTo(H,14),l.lineTo(H,y-14),l.setLineDash([3,4]),l.stroke(),l.setLineDash([]),l.fillStyle="#b2ccc5",Et(l,T.discount+"% applied",29,41,17,560),l.fillStyle="#f6faf8",Et(l,"-$"+(ot*T.discount*.01).toFixed(2),25,91,43,595,"left",-1.9),gt(l,317,74,17,"#ffffff13"),l.strokeStyle="#eff2ee",l.lineWidth=1.65,l.lineCap="round",l.beginPath(),l.moveTo(312,69),l.lineTo(322,79),l.moveTo(322,69),l.lineTo(312,79),l.stroke(),l.restore())}function dt(){const T=F(Math.round(Z)),I=it===1;u.setAttribute("aria-label",s.en?I?"Applied. Press to remove":"Apply "+V[T].discount+"% off. Swipe or use arrow keys to change coupons":I?"已抵扣，点击移除优惠券":"点按使用 "+V[T].discount+"% 优惠券，左右拖动或按方向键换券"),u.setAttribute("aria-pressed",String(I)),r.dataset.state=it===lt?I?"applied":"idle":lt?"applying":"undo",r.dataset.discount=String(V[T].discount),r.dataset.total=(ot*(1-(I?V[T].discount*.01:0))).toFixed(2)}function w(T,I){if(kt(),Vt){const Dt=T-Vt;Dt>=315&&Ut===0&&(Z=1,Ut=1),Dt>=1040&&Ut===1&&(tt(),Ut=2),Dt>=3510&&Ut===2&&(tt(),Ut=3),Dt>=4820&&(Vt=0,Ut=-1)}const Y=it;it!==lt&&(x.matches?it=lt:lt?it=Math.min(1,it+I/1.82):it=Math.max(0,it-I/1.03)),Y!==it&&it===lt&&dt();const $=Math.max(1,Math.ceil(I/.008));for(let Dt=0;Dt<$;Dt++){const Ht=I/$;ft+=((Z-k)*163-21*ft)*Ht,k+=ft*Ht,jt+=(ht-jt)*Ht*15,Zt+=(Lt-Zt)*Ht*14}x.matches&&(ft=jt=Zt=0,k=Z),Math.abs(ft)+Math.abs(k-Z)<4e-4&&(k=Z,ft=0);const At=it,Mt=Math.round(k),Tt=V[F(Mt)],vt=1-d(g(At/.325));for(const Dt of[Mt-1,Mt+1,Mt]){const Ht=Dt-k,Yt=Math.abs(Ht),zt=Dt===Mt,Kt=d(g(Yt)),ae=(1-.54*Kt)*(zt?1:vt),le=1-.16*Kt,he=S+Ht*D,ee=j+2*Kt;Gt(V[F(Dt)],he,ee,le,zt?At:0,ae,zt)}l.save(),l.globalCompositeOperation="destination-in",l.fillStyle=yt(l,0,0,640,0,["#0000","#0008","#000","#000","#000","#000","#000","#000","#000","#0008","#0000"]),l.fillRect(-20,-20,680,360),l.restore();for(let Dt=0;Dt<3;Dt++){const Ht=1-g(Math.abs(((Dt-k+1.5)%3+3)%3-1.5));l.save(),l.globalAlpha=(.23+.54*Ht)*vt,l.fillStyle="#fff";const Yt=4+6*Ht;l.beginPath(),l.roundRect(S+(Dt-1)*14-Yt/2,199,Yt,4,2),l.fill(),l.restore()}return et(Tt,At),Nt(Tt,At),Qt(Tt,At),!!Vt||lt!==it||k!==Z||!x.matches&&Math.abs(jt-ht)+Math.abs(Zt-Lt)>.005}function tt(){st||Math.abs(Z-k)>.18||(k=Z=Math.round(Z),ft=0,lt=1-lt,ht=0,dt(),m())}function A(T){lt||it||st||(Z=Math.round(Z)+T,ht=0,dt(),m())}function N(){Vt=0,Ut=-1}function Q(){const T=st==null?void 0:st.id;st=null,T!=null&&u.hasPointerCapture(T)&&u.releasePointerCapture(T)}function K(){Q(),N(),Z=k=ft=lt=it=ht=jt=Lt=Zt=0,dt(),m()}u.setAttribute("role","button"),u.tabIndex=0,u.style.cursor="pointer",u.onpointerdown=T=>{if(st||!T.isPrimary||T.button!==0)return;N();const{x:I,y:Y}=h(T);st={x:I,y:Y,id:T.pointerId,start:k,drag:!1,t:performance.now(),last:I,v:0},u.setPointerCapture(st.id)},u.onpointermove=T=>{const{x:I,y:Y}=h(T);if(!it&&!lt)if(st&&st.id===T.pointerId){const $=I-st.x;if(st.drag||Math.abs($)>7){st.drag=!0;const At=performance.now();st.v=U(st.v,(I-st.last)/Math.max(9,At-st.t),.55),st.last=I,st.t=At,k=Z=st.start-$/D,ft=0,ht=0,u.style.cursor="grabbing",m()}}else T.pointerType==="mouse"&&(ht=Math.abs(I-S)<=175&&Math.abs(Y-j)<73?1:0,Lt=g((I-S)/165,-1,1),m())},u.onpointerleave=()=>{ht=0,Lt=0,m()};function at(T,I=!1){if(!st||st.id!==T.pointerId)return;const Y=st;if(Q(),u.style.cursor="pointer",Y.drag){const $=I||performance.now()-Y.t>112?0:g(Y.v*.32,-.69,.69);Z=Math.round(I?Y.start:k-$),!I&&Z===Math.round(Y.start)&&Math.abs(Y.x-Y.last)>48&&(Z+=Y.last>Y.x?-1:1),dt(),m()}else if(!I)if(it||lt)tt();else if(Y.y>184&&Y.y<219&&Math.abs(Y.x-S)<27){const $=g(Math.round((Y.x-S)/14)+1,0,2);A(F($-Math.round(Z)+1)-1)}else Y.y<188&&Math.abs(Y.x-S)>181?A(Math.sign(Y.x-S)):tt()}u.onpointerup=T=>at(T),u.onpointercancel=u.onlostpointercapture=T=>at(T,!0),u.onkeydown=T=>{T.altKey||T.ctrlKey||T.metaKey||st||["Enter"," ","ArrowLeft","ArrowRight","Escape"].includes(T.key)&&(N(),T.preventDefault(),T.key==="ArrowLeft"?A(-1):T.key==="ArrowRight"?A(1):T.key==="Escape"?lt&&tt():T.repeat||tt())},u.onclick=T=>{!T.detail&&!st&&tt()},r.rewind=K,r.stopDemo=N,r.demo=()=>{K(),Vt=performance.now(),Ut=0,m()},s.translate=dt,v(w),K()}function Km(s){const{canvas:r,c:u,host:l,local:h,run:m,rm:v,queue:x,cap:g,smooth:d}=s,b=414,f=286,E=(640-b)/2,C=18,U=26,M=Math.PI,y=(w,tt,A)=>w+(tt-w)*A,S=(w,tt,A,N,Q)=>{w.fillStyle=Q,w.beginPath(),w.arc(tt,A,N,0,M*2),w.fill()};function j(w,tt,A,N,Q,K,at,T){w.beginPath(),w.roundRect(tt,A,N,Q,K),at&&(w.fillStyle=at,w.fill()),T&&(w.lineWidth=1,w.strokeStyle=T,w.stroke())}function H(w,tt,A,N=1.7){w.beginPath(),w.moveTo(...tt[0]),tt.slice(1).forEach(Q=>w.lineTo(...Q)),w.strokeStyle=A,w.lineWidth=N,w.lineCap=w.lineJoin="round",w.stroke()}function D(w,tt,A,N,Q,K,at,T=0,I="left"){w.font=K+" "+Q+'px Montserrat, "HarmonyOS Sans SC"',w.textAlign=I,w.textBaseline="middle",w.fillStyle=at,w.letterSpacing=T+"px",w.fillText(tt,A,N),w.letterSpacing="0px"}function W(w,tt,A,N,Q,K){const at=w.createLinearGradient(tt,A,N,Q);return K.forEach((T,I)=>at.addColorStop(I/(K.length-1),T)),at}function V(w,tt,A,N,Q){const K=w.createRadialGradient(tt,A,0,tt,A,N);K.addColorStop(0,Q),K.addColorStop(1,"#bdffef00"),w.fillStyle=K,w.fillRect(tt-N,A-N,N*2,N*2)}function F(w){w.save(),w.translate(47,44),S(w,0,0,20,W(w,-14,-17,17,14,["#fff","#b3b7b5","#efeeea"]));for(const[tt,A]of[[[[0,-14],[-9,1],[0,6]],"#454848"],[[[0,-14],[9,1],[0,6]],"#141615"],[[[-9,3],[0,14],[0,8]],"#505552"],[[[9,3],[0,14],[0,8]],"#141615"]]){w.beginPath();for(const N of tt)w.lineTo(...N);w.closePath(),w.fillStyle=A,w.fill()}w.translate(32,0),S(w,0,0,22,"#161817"),S(w,0,0,20,W(w,-13,-12,14,18,["#929a96","#d9e0d9","#505854"])),S(w,0,0,19,"#303634"),D(w,"$",0,1,22,600,"#f5f7f4",0,"center");for(const tt of[0,M])w.beginPath(),w.arc(0,0,13.4,tt-1.09,tt+1.09),w.strokeStyle="#fafcfa",w.lineWidth=1.6,w.stroke();w.restore()}function ot(w){S(w,48,44,21.2,"#ccedde"),H(w,[[39,44],[45,50],[57,37]],"#0c201c",3.5),D(w,s.en?"Swap complete":"兑换成功",82,45,19,500,"#ebfff6")}function pt(w,tt){w.save(),V(w,363,58,185,tt?"#7dceb63e":"#bedbd03d"),V(w,389,184,141,"#e9eecc1c"),w.beginPath(),w.rect(0,0,b,f),w.clip();const A=Math.sin,N=Math.cos;for(let Q=-1;Q<107;Q++){const K=Q*2.82;for(let at=0;at<149;at++){const T=(at+.5*(Q%2))*2.82,I=T-341,Y=K-92,$=Math.atan2(Y,I),At=Math.hypot(I,Y),Mt=A($*2+At*.013+1.6)*18+A($*3-At*.015)*10,Tt=At-75-Mt,vt=Math.exp(-(Tt*Tt)/320),Dt=Math.exp(-((Tt-22)**2)/1400),Ht=A(T*.026+K*.017+A(K*.044+.51)*1.7+$),Yt=g(.11+.78*vt+.39*Dt+.22*Ht),zt=d((T-201)/62)*d((K-62)/30)*d((187-K)/26),Kt=d((T-180)/154)*d((f-K-22)/78)*(1-.94*zt*d((343-T)/41)),ae=Yt*Kt;if(ae<.034)continue;const le=d(.52+.51*N($*3-At*.021)),he=Math.floor(ae*190+58);let ee=he+24*le-(tt?31:19)*(1-le),qe=he+10,Ke=he+7-26*le;S(w,T,K,.19+ae*1.09,"rgb("+[ee|0,qe|0,Ke|0]+")")}}w.restore()}function yt(w,tt){const A=tt?"USDC":"ETH",N=tt?"+1,600.00":"0.50",Q=27,K=139;w.save(),w.textAlign="left",w.textBaseline="alphabetic",w.fillStyle="#f7fbf9",w.font="570 "+(tt?47:57)+"px Montserrat",w.letterSpacing=tt?"-1.35px":"-1.65px";const at=w.measureText(N),T=Q+at.actualBoundingBoxLeft;w.fillText(N,T,K),w.font="550 19px Montserrat",w.letterSpacing="-.35px",w.fillStyle="#e3e9e6";const I=12+w.measureText(A).actualBoundingBoxLeft;w.fillText(A,T+at.actualBoundingBoxRight+I,K),w.restore()}function wt(w,tt){const A=s.en?tt?"Paid":"Receive":tt?"已支付":"预计收到";D(w,A,27,173,16,400,"#bdc5c1");const N=27+w.measureText(A).width+13;D(w,tt?"0.50 ETH":"1,600.00 USDC",N,174,16,560,"#eef1ef",-.14)}function gt(w){const tt=document.createElement("canvas");tt.width=b*3,tt.height=f*3;const A=tt.getContext("2d");if(A.scale(3,3),A.fillStyle=W(A,0,0,280,200,["#282c2a","#1d201f","#111312"]),A.fillRect(0,0,b,f),pt(A,w),w?ot(A):(F(A),D(A,"ETH / USDC",112,45,17,590,"#f6f8f7",-.15)),yt(A,w),wt(A,w),!w)j(A,25,211,b-50,50,25,W(A,25,211,310,261,["#fff","#eeefec","#e3e7e5"]),"#ffffffa0"),D(A,s.en?"Confirm swap":"确认兑换",b/2,237,17.6,600,"#141616",.3,"center");else{H(A,[[27,202],[b-27,202]],"#ffffff24",1);let N=27,Q=1;for(A.fillStyle="#dde3e0";N<176;){const K=1+Q*587%13%4;A.fillRect(N,230,K,26),N+=K+(Q*57%7>2?2:3),Q++}D(A,"TX  0762",b-27,244,15,505,"#cbd2ce",.66,"right")}return tt}let Et,mt;function St(){Et=gt(!1),mt=gt(!0),x()}const q=[];let _=318;const xt=()=>(_=Math.imul(_,1664525)+1013904223>>>0,_/4294967296);for(let w=0;w<95;w++)for(let tt=0;tt<137;tt++){const A=(tt+.5)*3.04,N=(w+.5)*3.04,Q=xt(),K=xt();q.push({x:A,y:N,grain:Q,tint:K,edge:0})}const Bt=["#edf2ed","#f4e9ce","#ecf0eb","#bce0d8","#ffffff","#90b8b5","#d5dfdd"];let kt=0,k=0,Z=0,ft=0,it=0,lt=null,st=0,ht=0,jt=0,Lt=0,Zt=0,Vt=0,Ut=207,ut=240,bt=0;function Rt(w,tt){Ut=g(w,18,b-18),ut=g(tt,20,f-15),bt=Math.hypot(Math.max(b-Ut,Ut),Math.max(f-ut,ut));for(const A of q){const N=A.x-Ut,Q=A.y-ut,K=Math.hypot(N,Q);A.edge=K+8*Math.sin(A.x*.045+A.y*.021)+3*Math.cos(A.x*.068-A.y*.057)+(A.grain-.5)*6}}function Ct(w,tt){const A=-100+(bt+200)*tt,N=Math.max(0,A-95),Q=A+87;if(w.drawImage(Et,0,0,b,f),A<=-74)return;w.save(),w.beginPath(),w.arc(Ut,ut,Math.max(Q,0),0,M*2),w.clip();const K=w.createRadialGradient(Ut,ut,N,Ut,ut,Q);if(K.addColorStop(0,"#101512"),K.addColorStop(.18,"#101412f4"),K.addColorStop(.57,"#151d19fa"),K.addColorStop(1,"#18201d00"),w.fillStyle=K,w.fillRect(0,0,b,f),w.restore(),A>63){w.save(),w.beginPath(),w.arc(Ut,ut,A-63,0,M*2),w.clip(),w.drawImage(mt,0,0,b,f);const T=w.createRadialGradient(Ut,ut,Math.max(0,A-97),Ut,ut,A-62);T.addColorStop(0,"#10151200"),T.addColorStop(1,"#101512"),w.fillStyle=T,w.fillRect(0,0,b,f),w.restore()}w.save();const at=w.createRadialGradient(Ut,ut,Math.max(0,A-69),Ut,ut,A+75);at.addColorStop(0,"#bad7cf00"),at.addColorStop(.35,"#b5e1d52b"),at.addColorStop(.54,"#fffbda55"),at.addColorStop(.7,"#ebf4ff29"),at.addColorStop(1,"#bad7cf00"),w.fillStyle=at,w.globalAlpha=d((A+74)/70),w.fillRect(0,0,b,f);for(const T of q){const I=T.edge-A;if(Math.abs(I)>95)continue;const Y=1-Math.abs(I)/95,$=g(Y*1.53-.125+Math.sin(I*.17+T.x*.014)*.12);if($<.01)continue;const At=$*(.6+T.grain*2.32);w.globalAlpha=g($*(.52+T.grain*.93));const Mt=Math.floor(T.tint*7+Math.sin(I*.052)*1.4);w.fillStyle=Bt[(Mt+7)%7],w.fillRect(T.x-At/2,T.y-At/2,At,At)}w.restore()}function Gt(){const w=kt===k&&!(lt!=null&&lt.moved)?kt?"success":"idle":k?"processing":"returning";l.dataset.state!==w&&(l.dataset.state=w,r.setAttribute("aria-pressed",String(w==="success")),r.setAttribute("aria-label",s.en?w==="idle"?"Simulate swapping 0.50 ETH for 1,600 USDC":w==="success"?"Swap complete. Press to go back":"Press to reverse":w==="idle"?"点按模拟兑换 0.50 ETH 为 1,600 USDC":w==="success"?"模拟兑换成功，点按返回":"再点可反向切换"))}function Qt(w,tt=performance.now()){Z=kt,k=w,ft=tt,it=(w?1590:1310)*Math.abs(w-kt),Gt(),x()}function Nt(w){kt===k&&Rt(w?w.x-E:207,w?w.y-C:239),Qt(k?0:1)}function et(w,tt,A){if(!Et)return!1;if(st){const T=w-st;!ht&&T>130&&(ht=1,Nt()),ht===1&&T>3120&&(ht=2,Nt()),T>4630&&(st=0)}if(it&&!(lt!=null&&lt.moved)){const T=v.matches?1:g((w-ft)/it);kt=y(Z,k,T),T===1&&(kt=k,it=0)}Gt();const N=v.matches?1:1-Math.exp(-tt*14);jt+=N*(Zt-jt),Lt+=N*(Vt-Lt),u.translate(320,C+f/2),u.transform(1,.014*jt,-.019*Lt,1,0,0);const Q=1+Math.sin(kt*M)*.027-(lt&&!lt.moved?.012:0);u.scale(Q,Q),u.translate(-b/2,-f/2),u.save(),u.shadowColor="#000a",u.shadowBlur=19*A,u.shadowOffsetY=A*12,j(u,0,0,b,f,U,"#111312"),u.restore(),u.save(),u.beginPath(),u.roundRect(0,0,b,f,U),u.clip(),kt===0||kt===1?u.drawImage(kt?mt:Et,0,0,b,f):Ct(u,.24*kt+.76*d(kt));const K=210+jt*192,at=W(u,K-240,100,K+160,224,["#fff0","#fff0","#ebfefa0b","#fff0","#fff0"]);return u.fillStyle=at,u.fillRect(0,0,b,f),u.restore(),j(u,.5,.5,b-1,f-1,U,null,W(u,0,0,b,f,["#ffffff43","#ffffff13","#ffffff30","#ffffff19"])),!!st||!!it||Math.abs(jt-Zt)+Math.abs(Lt-Vt)>.002}l.stopDemo=()=>{st=ht=0},l.rewind=()=>{const w=lt==null?void 0:lt.id;lt=null,w!=null&&r.hasPointerCapture(w)&&r.releasePointerCapture(w),st=ht=it=kt=k=Zt=Vt=jt=Lt=0,Gt(),x()},l.demo=()=>{l.rewind(),st=performance.now(),x()},r.onpointerdown=w=>{if(!w.isPrimary||w.button||lt)return;l.stopDemo(),lt={...h(w),id:w.pointerId,moved:!1,base:kt,dir:k?-1:1},r.setPointerCapture(w.pointerId),x()},r.onpointermove=w=>{const tt=h(w);if(v.matches||(Zt=g((tt.x-320)/205,-1,1),Vt=g((tt.y-165)/145,-1,1),x()),!lt||lt.id!==w.pointerId)return;const A=tt.x-lt.x;!lt.moved&&Math.abs(A)<7||(lt.moved||(kt===k&&Rt(lt.x-E,lt.y-C),lt.moved=!0,lt.base=kt,it=0),kt=g(lt.base+lt.dir*Math.abs(A)/230),x())};function dt(w,tt){if(!lt||lt.id!==w.pointerId)return;const A=lt;lt=null,r.hasPointerCapture(A.id)&&r.releasePointerCapture(A.id),w.pointerType!=="mouse"&&(Zt=Vt=0),A.moved?Qt(tt?k:kt>.5?1:0):tt||Nt(A),x()}r.onpointerup=w=>dt(w,!1),r.onpointercancel=r.onlostpointercapture=w=>dt(w,!0),r.onpointerleave=()=>{Zt=Vt=0,x()},r.onclick=w=>{!w.detail&&!lt&&(l.stopDemo(),Nt())},r.onkeydown=w=>{(w.key==="Enter"||w.key===" ")&&(w.preventDefault(),w.repeat||(l.stopDemo(),Nt())),w.key==="Escape"&&(l.stopDemo(),kt?Qt(0):l.rewind())},s.translate=()=>{St(),delete l.dataset.state,Gt()},Rt(Ut,ut),St(),Gt(),m(et)}const Op=[["chart",Gm,"粒子 K 线","Particle chart"],["album",Xm,"照片备份","Photo backup"],["coupon",Qm,"星尘优惠券","Stardust coupon"],["trade",Km,"交易回执","Swap receipt"]];function Jm(s,r){const u=s.getContext("2d"),l=r%2*160,h=Math.floor(r/2)*90;return(m,v)=>{const x=Math.min(m.width,640*v),g=Math.min(m.height,330*v),d=Math.min(154/x,84/g);u.fillStyle="#1c1e1e",u.fillRect(l,h,160,90),u.drawImage(m,(m.width-x)/2,(m.height-g)/2,x,g,l+80-x*d/2,h+45-g*d/2,x*d,g*d),s.hasAttribute("data-painted")||s.setAttribute("data-painted","")}}function Im({en:s,thumb:r,active:u,deferred:l}){const h=z.useRef(null),m=z.useRef([]),v=z.useRef(s);return z.useLayoutEffect(()=>{if(v.current=s,u)for(const x of m.current)x.translate(s)},[s,u]),z.useEffect(()=>()=>{m.current.forEach(x=>x.dispose()),m.current=[]},[]),z.useEffect(()=>{if(l||!u||m.current.length)return;const x=h.current,g=[...x.querySelectorAll(".study-mount")];let d=!1;const b=new IntersectionObserver(([f])=>{f.isIntersecting&&(b.disconnect(),Vm().then(E=>{d||(x.style.setProperty("--grain",Fm()),m.current=g.map((C,U)=>Ym(C,Op[U][1],E,v.current,Jm(r.current,U))))}))},{rootMargin:"900px 0px"});return b.observe(x),()=>{d=!0,b.disconnect()}},[l,u]),R.jsx("div",{ref:h,className:"study-grid",role:"group",inert:!u,"aria-label":s?"Motion studies, simulated data":"动态作品，模拟数据","data-live":u,children:Op.map(([x,,g,d])=>R.jsx("div",{className:"study-board",role:"group","aria-label":s?d:g,children:R.jsx("div",{id:x,className:"study-mount"})},x))})}const Wm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Qn=Ae.some(s=>s==null?void 0:s.src.startsWith("clip:")),Ti=Ae.findIndex(s=>(s==null?void 0:s.id)==="nova-review"),Yl=Ae.findIndex(s=>(s==null?void 0:s.id)==="second-life"),Zp=(s,r,u)=>Math.max(r,Math.min(s,u));function Pm({en:s,reels:r}){var Ut;const u=z.useRef(),l=z.useRef(),h=z.useRef(0),m=z.useRef(),v=z.useRef(0),[x,g]=z.useState(0),[d,b]=z.useState(null),[f,E]=z.useState(!1),[C,U]=z.useState(Wm),[M,y]=z.useState(!1),S=d??x,[j,H]=z.useState([]),[D,W]=z.useState(0),[V]=z.useState(()=>["","#top","#work","#study"].includes(location.hash)),F=V&&!Qn&&!C&&!((Ut=navigator.connection)!=null&&Ut.saveData),[ot,pt]=z.useState(!1),[yt,wt]=z.useState(!1),gt=!Qn&&!r[Ti]&&!yt,[Et,mt]=z.useState(0),St=z.useRef(null),q=z.useRef(null),[_]=z.useState(()=>!Qn&&matchMedia("(max-width:740px)").matches),[xt,Bt]=z.useState(()=>!Qn&&Ae.some((ut,bt)=>(ut==null?void 0:ut.id)&&!r[bt]&&location.hash==="#"+ut.id));z.useEffect(()=>{if(!xt)return;const ut=setTimeout(()=>Bt(!1),_?4500:2e3);return()=>clearTimeout(ut)},[xt,_]);const kt=z.useRef(new Map),k=z.useRef(0),Z=ut=>{var bt;return((bt=Ae[ut])==null?void 0:bt.id)&&!r[ut]};function ft(ut){return ut===0?s?"Interactive studies":"四格动效":Z(ut)?s?Ae[ut].en:Ae[ut].zh:s?"Video "+ut:"视频 "+ut}z.useEffect(()=>{function ut(){function Rt(Ct){return kt.current.has(Ct)||kt.current.set(Ct,Eo(Ct)),kt.current.get(Ct)}H(Ae.map((Ct,Gt)=>{if(!(Ct!=null&&Ct.id)||r[Gt])return null;const Qt=Rt(_&&Ct.phone?Ct.phone:Ct.src);return{zh:Qt,en:Ct.srcEn?Rt(Ct.srcEn):Qt}}))}if(F){const Rt=requestAnimationFrame(ut);return()=>cancelAnimationFrame(Rt)}const bt=new IntersectionObserver(([Rt])=>{Rt.isIntersecting&&(bt.disconnect(),ut())},{rootMargin:"300px 0px"});return bt.observe(u.current),()=>bt.disconnect()},[r,F,_]);const it=!_||!V||ot||S>0||M,lt=j.length&&!xt&&it&&(!F||ot||f);function st(ut){return it?Qn||r[ut]||f&&S===ut||F&&Ae[ut].id&&(ut===Ti||ot||f)?"auto":f&&ut===D?"metadata":"none":"none"}z.useEffect(()=>()=>{for(const ut of kt.current.values())ut!=null&&ut.startsWith("blob:")&&URL.revokeObjectURL(ut);kt.current.clear()},[]);function ht(){clearTimeout(h.current),h.current=0}function jt(){ht(),b(null)}z.useLayoutEffect(()=>{const ut=u.current,bt=l.current,Rt=matchMedia("(prefers-reduced-motion:reduce)"),Ct=bt.querySelector(".study-grid"),Gt=bt.querySelector(".screen"),Qt=document.getElementById("work");let Nt=0,et=!1;const dt=()=>E(et&&!document.hidden),w=()=>{U(Rt.matches),y(!1)},tt=new IntersectionObserver(([K])=>{et=K.isIntersecting&&K.intersectionRatio>.02,dt()},{threshold:[0,.025,.1]});tt.observe(bt);function A(){Nt=0;const K=ut.getBoundingClientRect(),at=bt.offsetHeight;if(!at||!K.height)return;(_?K.top<innerHeight*.6:Qt.getBoundingClientRect().top<=innerHeight*.5)&&pt(!0);const T=Math.max(0,Ct.offsetHeight-Gt.clientHeight);T!==v.current&&(v.current=T,ut.style.setProperty("--extra",T+"px")),Ct.style.setProperty("--pan",-Zp(-K.top,0,T)+"px");const I=Zp((-K.top-T)/at,0,Ae.length-1),Y=Math.round(I);g(Y),W(I>Y+.18?Y+1:I<Y-.18?Y-1:0)}function N(){jt(),Nt||(Nt=requestAnimationFrame(A))}const Q=new ResizeObserver(N);return Q.observe(Ct),Q.observe(Gt),A(),window.addEventListener("scroll",N,{passive:!0}),window.addEventListener("resize",N),document.addEventListener("visibilitychange",dt),Rt.addEventListener("change",w),()=>{Q.disconnect(),tt.disconnect(),cancelAnimationFrame(Nt),ht(),window.removeEventListener("scroll",N),window.removeEventListener("resize",N),document.removeEventListener("visibilitychange",dt),Rt.removeEventListener("change",w)}},[]),z.useEffect(()=>{const ut=l.current,bt=ut.querySelectorAll(".chapters video"),Rt=ut.querySelectorAll(".screen > .film-frame");function Ct(Qt,Nt){var et;if(!Nt){Qt.pause();return}Qt.muted=!0,Qt.paused&&((et=Qt.play())==null||et.catch(()=>{}))}let Gt;return bt.forEach((Qt,Nt)=>{(Nt+1!==S||!Z(Nt+1))&&Ct(Qt,it&&f&&!C&&!xt)}),Rt.forEach((Qt,Nt)=>{const et=Nt+1,dt=Qt.querySelector("video");if(!dt)return;const w=f&&et===S&&(!C||M);if(Z(et)){let tt=function(Y){if(!N){if((Y==null?void 0:Y.type)==="waiting"||dt.readyState<3||dt.seeking||A.readyState<1){A.pause();return}Math.abs(A.currentTime-dt.currentTime)>.12&&(A.currentTime=dt.currentTime),Ct(A,w&&!dt.paused)}};if(et!==S){dt.pause();return}k.current!==et&&dt.currentTime&&(dt.currentTime=0);const A=bt[Nt],N=et===Yl&&!Qn&&q.current;N&&A.pause();const Q=N&&em(dt,N),K=["playing","pause","waiting","seeking","seeked","timeupdate","canplay"];for(const Y of K)dt.addEventListener(Y,tt);A.addEventListener("loadedmetadata",tt);const at=w&&j[et]&&!Qn,T=at&&e0(dt,_&&et===Yl?{...Ae[et],startBuffer:1.5,slowBuffer:2.4}:Ae[et]),I=at&&nm(dt,Ae[et]);at||Ct(dt,w&&!!j[et]),Gt=()=>{Q&&Q(),T&&T(),I&&I();for(const Y of K)dt.removeEventListener(Y,tt);A.removeEventListener("loadedmetadata",tt)},tt();return}w&&dt.paused&&dt.readyState>0&&bt[Nt].readyState>1&&Math.abs(dt.currentTime-bt[Nt].currentTime)>.18&&(dt.currentTime=bt[Nt].currentTime),Ct(dt,w)}),k.current=S,Gt},[f,S,r,C,M,j,s,xt,gt,it]);function Lt(ut,bt){ut.pointerType!=="mouse"||ut.buttons||C||h.current||d===bt||(h.current=setTimeout(()=>{h.current=0,b(bt)},125))}function Zt(ut){var Gt;jt(),y(!0),g(ut);const bt=u.current.getBoundingClientRect(),Rt=ut?v.current+ut*l.current.offsetHeight:0;if(window.scrollTo({top:scrollY+bt.top+Rt,behavior:"instant"}),ut===0)return;if(gt&&ut===Ti){mt(Qt=>Qt+1);return}const Ct=l.current.querySelectorAll(".screen > .film-frame")[ut-1].querySelector("video");Z(ut)&&(Ct.currentTime=0),Ct.muted=!0,(Gt=Ct.play())==null||Gt.catch(()=>{})}function Vt(ut,bt){const Rt=Ae.length,Ct={ArrowLeft:(bt+Rt-1)%Rt,ArrowRight:(bt+1)%Rt,Home:0,End:Rt-1}[ut.key];Ct!=null&&(ut.preventDefault(),Zt(Ct),ut.currentTarget.parentElement.children[Ct].focus({preventScroll:!0}))}return R.jsxs("section",{ref:u,id:"study",className:"study","aria-label":s?"Motion work":"动态作品",style:{"--film-count":Ae.length},children:[Ae.map((ut,bt)=>Z(bt)&&R.jsx("span",{className:"study-anchor",id:ut.id,style:{"--chapter-top":bt*100+"svh"},"aria-hidden":"true"},ut.id)),R.jsxs("div",{ref:l,className:"room wrap",children:[R.jsx("div",{className:"chapters",role:"group","aria-label":s?"Select motion work":"切换动态作品",onPointerLeave:jt,style:{"--current":S},children:Ae.map((ut,bt)=>R.jsx("button",{type:"button","aria-label":ft(bt),"aria-pressed":bt===S,"aria-controls":"study-view",onPointerMove:Rt=>Lt(Rt,bt),onPointerLeave:ht,onPointerCancel:jt,onKeyDown:Rt=>Vt(Rt,bt),onClick:()=>Zt(bt),children:bt===0?R.jsx("canvas",{className:"film-frame grid-preview",ref:m,width:"320",height:"180","aria-hidden":"true",style:{backgroundImage:"url("+(s?tm:_h)+")",backgroundSize:"cover"}}):R.jsx(Jl,{small:!0,videoRef:bt===Ti?St:void 0,mirrorRef:bt===Yl&&!Qn&&Z(bt)?q:void 0,className:Z(bt)?"original":"",muted:!0,playsInline:!0,loop:!0,disablePictureInPicture:!0,preload:bt===Yl&&Z(bt)&&!Qn&&S===bt?"none":lt||it&&F&&bt===Ti?"auto":"none","aria-hidden":"true",localized:!!ut.srcEn&&!r[bt],src:Rm(r[bt],bt,s)})},bt))}),R.jsxs("div",{className:"screen",id:"study-view","data-peek":d===0&&x!==0||void 0,children:[R.jsx(Im,{en:s,thumb:m,active:S===0,deferred:xt}),Ae.map((ut,bt)=>{var Rt,Ct;return ut?gt&&bt===Ti?R.jsx($h,{selected:S===bt,playing:f&&S===bt&&(!C||M),en:s,replay:Et,label:ft(bt),thumb:St,onReady:()=>{location.hash==="#nova-review"&&Bt(!1)},onError:()=>wt(!0)},bt):R.jsx(Jl,{muted:!0,playsInline:!0,loop:!0,disablePictureInPicture:!0,nativePlayback:!!Z(bt),className:r[bt]||ut.id?"original":"placeholder","data-live":S===bt,localized:!!ut.srcEn&&!r[bt],onPlaying:xt&&S===bt?()=>Bt(!1):void 0,preload:st(bt),src:((Rt=r[bt])==null?void 0:Rt.src)||(ut.id?(Ct=j[bt])==null?void 0:Ct[s?"en":"zh"]:ut.src),"aria-hidden":S!==bt,"aria-label":ft(bt)},bt):null})]})]})]})}const $m="modulepreload",_m=function(s){return"/mimo_portfolio/"+s},Vp={},t2=function(r,u,l){let h=Promise.resolve();if(u&&u.length>0){let v=function(d){return Promise.all(d.map(b=>Promise.resolve(b).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};document.getElementsByTagName("link");const x=document.querySelector("meta[property=csp-nonce]"),g=(x==null?void 0:x.nonce)||(x==null?void 0:x.getAttribute("nonce"));h=v(u.map(d=>{if(d=_m(d),d in Vp)return;Vp[d]=!0;const b=d.endsWith(".css"),f=b?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${d}"]${f}`))return;const E=document.createElement("link");if(E.rel=b?"stylesheet":$m,b||(E.as="script"),E.crossOrigin="",E.href=d,g&&E.setAttribute("nonce",g),document.head.appendChild(E),b)return new Promise((C,U)=>{E.addEventListener("load",C),E.addEventListener("error",()=>U(new Error(`Unable to preload CSS for ${d}`)))})}))}function m(v){const x=new Event("vite:preloadError",{cancelable:!0});if(x.payload=v,window.dispatchEvent(x),!x.defaultPrevented)throw v}return h.then(v=>{for(const x of v||[])x.status==="rejected"&&m(x.reason);return r().catch(m)})};let Fl,Mc;function i0(){return Fl||(Fl=t2(()=>import("./ProjectBody-B3WAZagI.js"),__vite__mapDeps([0,1])).then(s=>{Mc=s.default}).catch(s=>{throw Fl=null,s})),Fl}(!location.hash||location.hash==="#work"||location.hash==="#top")&&requestAnimationFrame(()=>requestAnimationFrame(()=>{var s;(s=navigator.connection)!=null&&s.saveData||i0().catch(()=>{})}));function e2(s){const[r,u]=z.useState(!!Mc),[l,h]=z.useState(!1);return z.useEffect(()=>{if(r||l)return;let m=!0;return i0().then(()=>{m&&u(!0)},()=>{m&&h(!0)}),()=>{m=!1}},[r,l]),z.useLayoutEffect(()=>{var m;r&&document.activeElement===document.body&&((m=document.querySelector(".project h1"))==null||m.focus({preventScroll:!0}))},[r]),r?R.jsx(Mc,{...s}):R.jsx("div",{"aria-busy":!l,style:{minHeight:"60svh"},children:l&&R.jsx("button",{type:"button",onClick:()=>location.reload(),children:s.en?"Reload":"重新加载"})})}function n2(s,r,u,l,h,m){const v=s.width*9/16,x=(s.height-v)/(u-1);if(x<=0)return 0;const d=Math.min(l/3,h+v+r-14)-s.top-v-r;let b=Math.max(0,Math.min(u-1,1+Math.floor(d/x)));return m>b&&d>=(m-1)*x-7&&(b=m),b}const a2=new URLSearchParams(location.search),Xl={b:"b",c:"c"}[a2.get("layout")||document.documentElement.dataset.layout]||"a",Na=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Un=s=>Math.max(0,Math.min(1,s)),ya=Object.keys(He).map(bm),hn=Xl==="a",Uo=matchMedia("(max-width:740px)");function i2({film:s}){return R.jsx("span",{className:"work-cover "+s.id+"-spine",style:{"--spine":'url("'+s.spine+'")'},children:R.jsx("span",{children:s.name})})}function o2({en:s,busy:r,onEnter:u,initialPanel:l=0,project:h=-1}){const[m,v]=z.useState(hn?-1:l),[x,g]=z.useState(()=>hn&&Uo.matches),d=z.useRef(-1),b=z.useRef(null),f=H=>{clearTimeout(M.current),M.current=0,v(H)},E=z.useRef(),C=z.useRef(),U=z.useRef(0),M=z.useRef(0),y=z.useRef(-1);z.useEffect(()=>()=>clearTimeout(M.current),[]),z.useEffect(()=>{if(!hn)return;const H=()=>{b.current=null,f(-1),g(Uo.matches)};return Uo.addEventListener("change",H),()=>Uo.removeEventListener("change",H)},[]),z.useLayoutEffect(()=>{if(!x){hn&&h>=0&&f(-1);return}if(h>=0)return;const H=C.current,D=window.visualViewport,W=matchMedia("(prefers-reduced-motion:reduce)"),V=document.querySelector(".mast");let F=0,ot=0,pt=-1,yt=scrollY,wt=performance.now(),gt,Et,mt;function St(k){pt!==k&&(pt=k,v(k))}function q(){F=0,clearTimeout(ot);const k=H.getBoundingClientRect(),Z=(D==null?void 0:D.height)||innerHeight,ft=performance.now(),it=Math.abs(scrollY-yt)/Math.max(1,ft-wt);yt=scrollY,wt=ft;const lt=b.current;if(lt&&(pt=lt.index),!k.height||k.top>=Z||k.bottom<=mt){b.current=null,St(-1);return}if(W.matches||lt&&scrollY>=lt.low-10&&scrollY<=lt.high+10)return;b.current=null;const st=n2(k,gt,ya.length,Z,Et,pt);st!==pt&&(it>1.2?ot=setTimeout(()=>{b.current||St(st)},65):St(st))}function _(){F||(F=requestAnimationFrame(q))}function xt(){gt=parseFloat(getComputedStyle(H).rowGap),Et=parseFloat(getComputedStyle(E.current).scrollMarginTop),mt=V.offsetHeight,_()}function Bt(){clearTimeout(ot),b.current=null,W.matches?(pt=-1,v(-1)):_()}const kt=new ResizeObserver(xt);return kt.observe(H),window.addEventListener("scroll",_,{passive:!0}),window.addEventListener("resize",xt),D==null||D.addEventListener("resize",xt),W.addEventListener("change",Bt),b.current&&(F=requestAnimationFrame(()=>{F=requestAnimationFrame(()=>{F=0,xt()})})),xt(),()=>{cancelAnimationFrame(F),clearTimeout(ot),kt.disconnect(),window.removeEventListener("scroll",_),window.removeEventListener("resize",xt),D==null||D.removeEventListener("resize",xt),W.removeEventListener("change",Bt)}},[x,h]),z.useLayoutEffect(()=>{if(Xl!=="c")return;const H=()=>{U.current=0;const W=E.current.getBoundingClientRect(),V=C.current.offsetHeight,F=W.height-V;if(F<1||r.current||W.top>0||W.bottom<V-1)return;const ot=Math.min(ya.length-1,Math.floor(ya.length*Un(-W.top/F)));y.current!==ot&&(v(ot),y.current=ot)},D=()=>{U.current||(U.current=requestAnimationFrame(H))};return window.addEventListener("scroll",D,{passive:!0}),window.addEventListener("resize",D),()=>{window.removeEventListener("resize",D),window.removeEventListener("scroll",D),cancelAnimationFrame(U.current)}},[]);const S=(H,D)=>{if(!(x||D.pointerType!=="mouse"||r.current||en||h>=0)){if(!hn&&!Na()){const W=D.currentTarget,V=W.getBoundingClientRect();W.style.setProperty("--aim-x",Un((D.clientX-V.left)/V.width)*56+22+"%"),W.style.setProperty("--aim-y",Un((D.clientY-V.top)/V.height)*46+27+"%")}H!==m&&!M.current&&(M.current=setTimeout(()=>{M.current=0,!r.current&&!en&&v(H)},58))}},j=H=>{clearTimeout(M.current),M.current=0,hn&&!x&&H.pointerType==="mouse"&&v(-1),H.currentTarget.style.removeProperty("--aim-x"),H.currentTarget.style.removeProperty("--aim-y")};return R.jsx("section",{id:"work",ref:E,className:"wrap selections layout-"+Xl,"aria-label":s?"Selected work":"作品",children:R.jsx("div",{ref:C,className:"plates",children:ya.map((H,D)=>{var W;return R.jsxs("button",{className:"panel",type:"button","aria-pressed":m===D,"aria-label":x?(m===D?s?"Open ":"查看详情 ":s?"Preview ":"预览 ")+He[D].name:(s?"Work ":"作品 ")+"0"+(D+1)+" "+He[D].name,"aria-expanded":x?m===D:void 0,style:{"--texture":!hn||m===D&&(!x||Na())||h===D||x&&d.current===D?H:void 0,"--n":D},onPointerMove:V=>S(D,V),onPointerLeave:j,onFocus:V=>{!x&&V.target.matches(":focus-visible")&&!V.target.hasAttribute("data-restoring")&&f(D)},onBlur:()=>{!x&&hn&&m===D&&f(-1)},onClick:V=>{var F,ot;if(!r.current){if(x&&m!==D){f(D);const pt=V.currentTarget.querySelector("video");pt&&!Na()&&(pt.muted=!0,pt.currentTime&&(pt.currentTime=0),(F=pt.play())==null||F.catch(()=>{}));const yt=C.current.getBoundingClientRect(),wt=yt.width*9/16,gt=parseFloat(getComputedStyle(C.current).rowGap),Et=yt.top+D*(yt.height-wt)/3,mt=document.querySelector(".mast").offsetHeight+gt,St=Et<mt?Et-mt:Math.max(0,Et+wt+gt-innerHeight);b.current={index:D,low:scrollY+Math.min(0,St),high:scrollY+Math.max(0,St)},Math.abs(St)>1&&window.scrollBy({top:St,behavior:Na()?"instant":"smooth"});return}if(hn||f(D),x){const pt=V.currentTarget.querySelector("video");pt!=null&&pt.paused&&!Na()&&(pt.error&&pt.load(),pt.muted=!0,(ot=pt.play())==null||ot.catch(()=>{})),d.current=D,b.current={index:D,low:scrollY,high:scrollY},V.currentTarget.style.setProperty("--texture",H)}u(D,V.currentTarget)}},children:[R.jsxs("span",{className:"surface","data-film-slot":(W=He[D])==null?void 0:W.id,"aria-hidden":"true",children:[hn&&R.jsx(i2,{film:He[D]}),R.jsx(Mm,{project:h,index:D,preview:!hn||h<0&&m===D,stacked:x})]}),Xl!=="a"&&R.jsxs("span",{className:"identifier",children:[R.jsx("span",{className:"folio-digit",children:"0"+(D+1)}),R.jsx("span",{className:"anon","aria-hidden":"true",children:"——"})]})]},D)})})})}const Ql=s=>String(s+1).padStart(2,"0");function Yp({index:s,forward:r,en:u,onChoose:l}){var b;const h=(s+(r?1:ya.length-1))%ya.length,m=z.useRef(null),[v,x]=z.useState(()=>!Uo.matches);z.useEffect(()=>{if(v)return;const f=new IntersectionObserver(([E])=>{E.isIntersecting&&(x(!0),f.disconnect())},{rootMargin:"400px 0px"});return f.observe(m.current),()=>f.disconnect()},[v]);const g=r?"下一个项目":"上一个项目",d=r?"Next project":"Previous project";return R.jsxs("button",{type:"button",className:"neighbour "+(r?"following":"preceding"),onClick:f=>l(h,f.currentTarget.querySelector(".mini-cover")),"aria-label":(u?d:g)+" "+Ql(h)+(He[h]?" "+He[h].name:""),children:[R.jsx("span",{className:"mini-cover",ref:m,"aria-hidden":"true",children:R.jsx("span",{className:"mini-art","data-film-art":(b=He[h])==null?void 0:b.id,style:{backgroundImage:v?ya[h]:"none"}})}),R.jsxs("span",{className:"next-info",children:[R.jsx(Ya,{en:u,zh:g,english:d}),R.jsx("span",{className:"project-by-name",children:He[h].name})]})]})}function l2({index:s,en:r,onExit:u,onChoose:l}){var h,m;return R.jsxs("main",{className:"project wrap case-"+Ql(s),"data-project":Ql(s),style:{"--art":ya[s]},"aria-label":(r?"Project ":"项目 ")+Ql(s)+(He[s]?" "+He[s].name:""),children:[R.jsxs("div",{className:"case-cover","data-film-slot":(h=He[s])==null?void 0:h.id,children:[R.jsx(ym,{en:r}),((m=He[s])==null?void 0:m.sound)&&R.jsx(Sm,{en:r})]}),R.jsx(e2,{index:s,en:r,children:R.jsxs("div",{className:"case-nav",role:"navigation","aria-label":r?"Projects":"项目切换",children:[R.jsx(Yp,{index:s,forward:!1,en:r,onChoose:l}),R.jsx("button",{className:"return-work",type:"button",onClick:u,children:R.jsx(Ya,{en:r,zh:"返回作品",english:"Back to work"})}),R.jsx(Yp,{index:s,forward:!0,en:r,onChoose:l})]})})]})}const In=s=>document.querySelector(s);let en=null;function o0(s){if(!s)return null;const r=s.getBoundingClientRect();if(!r.width||!r.height)return null;const u=s.matches(".surface"),l=s.querySelector(".mini-art"),h=(l||s).matches("[data-film-art],[data-film-slot]")?16/9:1200/1e3,m=l==null?void 0:l.getBoundingClientRect(),v=getComputedStyle(l||s,u?"::before":null);if(v.backgroundImage==="none")return null;const x=u&&v.transform!=="none"?new DOMMatrixReadOnly(v.transform).a:1,g=(m==null?void 0:m.width)??(u?parseFloat(v.width):r.width)*x,d=(m==null?void 0:m.height)??(u?parseFloat(v.height):r.height)*x,b=v.backgroundSize==="cover"?Math.max(g,d*h):g*parseFloat(v.backgroundSize)/100,f=b/h;return{matte:u&&s.dataset.filmSlot==="rena",rect:r,width:b,height:f,artRatio:h,texture:v.backgroundImage,alpha:Number(v.opacity),revealX:l?Math.max(0,g-r.width):0,revealY:l?Math.max(0,d-r.height):0,x:r.x+(r.width-g)/2+(g-b)*parseFloat(v.backgroundPositionX)/100,y:r.y+(r.height-d)/2+(d-f)*parseFloat(v.backgroundPositionY)/100}}function To(s){const r=s.getBoundingClientRect();return Math.max(0,Math.min(r.bottom,innerHeight)-Math.max(r.top,In(".mast").offsetHeight))*r.width}function s2(){return[In(".case-cover"),In(".case-crop")].filter(Boolean).sort((r,u)=>To(u)-To(r))[0]}function Za(s,r){const u=document.createElement("div");return u.className=s,r==null||r.appendChild(u),u}function r2(){return Array.from(document.querySelectorAll("#work .panel"),s=>{const r=getComputedStyle(s.querySelector(".surface"),"::before");return[getComputedStyle(s).flexGrow,r.transform,r.backgroundPositionX,r.backgroundPositionY,s.getBoundingClientRect().height]})}function c2(s,r){const u=s.querySelectorAll(".panel");!r||u.length!==r.length||(s.classList.add("pinned"),u.forEach((l,h)=>{const[m,v,x,g,d]=r[h];l.style.setProperty("--pin-height",d+"px"),l.style.setProperty("--pin-grow",m),l.style.setProperty("--pin-zoom",v),l.style.setProperty("--pin-x",x),l.style.setProperty("--pin-y",g)}))}function u2(s,r,u){const l=s.rect,h=r.rect,m=u?Math.max(0,Math.min(l.left-u.left,l.left-s.x)*.83):0,v=u?Math.max(0,Math.min(u.right-l.right,s.x+s.width-l.right)*.83):0;function x(g){const d=f=>l[f]+(h[f]-l[f])*g,b=(1-g)*(1-Math.pow(1-Math.min(1,g*2),2));return new DOMRect(d("x")-m*b,d("y"),d("width")+(m+v)*b,d("height"))}return x}function d2(s){return 1-(1-s)**3*(1+s)*(1+2*s)}const mn=s=>{const r=Un(s);return r*r*(3-2*r)};function f2(s,r){const{artRatio:u}=r,l=s.rect,h=r.rect,m=l.left+l.width/2>h.left+h.width/2,v=m?"right":"left",x=Un((h.height*u-s.width)/Math.max(1,r.width-s.width));return(g,d)=>{const b=1-(1-d)**8,f=s.revealX*b,E=g*(.24+.76*g*(2-g)),C=Un(g/.6),U=1-(1-E)*(1-C)**2*(1+1.67*C),M=l.width+(h.width-l.width)*E+f*(1-E),y=l.height+(h.height-l.height)*U+s.revealY*b*(1-U),S=l.bottom+(h.bottom-l.bottom)*U,j=l[v]+(h[v]-l[v])*E,H=new DOMRect(m?j-M:j,S-y,M,y),D=E+x*(U-E),W=Math.max(M,y*u,s.width+(r.width-s.width)*D);return{rect:H,sweep:E,rise:U,right:m,size:W,inset:f}}}function p2(s,r,u){const l=s.querySelector(".case-plates,.cw-ticket");if(!l)return()=>0;const h=l.getBoundingClientRect(),m=Array.from(l.children,U=>({el:U,r:U.getBoundingClientRect()})).sort((U,M)=>U.r.left-M.r.left),v=m.length===2&&Math.abs(m[0].r.top-m[1].r.top)<1,x=v?m:[{el:l,r:h}],g=v?m[1].r.left-m[0].r.right:0,d=g||Math.min(12,u.width*.024),b=Math.max(0,u.height/h.height-1),f=v?r.left+r.width/2>u.left+u.width/2?m[1]:m[0]:null,E=f==null?void 0:f.el,C=f?f.r.width/(h.width-g):0;for(const{el:U}of x)U.style.willChange="transform,clip-path,opacity";return(U,M)=>{const{rect:y,right:S}=M,j=mn((U-.04)/.51),H=r.top-h.bottom-d,D=(r.top-y.top+(u.bottom-h.bottom)*j)/Math.max(1,H),W=Math.max(1-(1-Un(U/.145))**2,mn(D)),V=Math.max(0,u.width-y.width+r.width*(1-W)),F=V-Math.min(d*W,V*.13),ot=Un((F/u.width-.08)/.92),pt=C*ot*(2-ot),yt=Math.min(g,F*pt*.32),wt=(F-yt)*pt,gt=h.top+(u.top-h.top)*j,Et=h.height+(u.height-h.height)*j,mt=1+b*j,St=Math.max(0,(h.height-Et/mt)*.5);let q=S?u.left:u.right-F;for(const{el:_,r:xt}of x){const Bt=_===E?wt:F-yt-wt,kt=q+Bt*.5-xt.left-xt.width*.5,k=gt+Et*.5-xt.top-xt.height*.5,Z=Math.max(0,(xt.width-Bt/mt)*.5);_.style.opacity=String(mn((Bt/d-.28)/(_===E?1.75:2.7))),_.style.transform="translate3d("+kt+"px,"+k+"px,0) scale("+mt+")",_.style.clipPath="inset("+St+"px "+Z+"px)",q+=Bt+yt}return gt-h.top}}function h2(s,r,u,l,h,m,v){const x=r.querySelector(".folio-code");if(!x||!u.classList.contains("folio-code"))return u.classList.contains("folio-code")&&m(u,[{opacity:0},{opacity:1}],{...v,delay:v.duration*.58,duration:v.duration*.4}),()=>{};const g=x.querySelector("span").getBoundingClientRect(),d=u.getBoundingClientRect(),b=g.height/d.height,f=Za("case-intro turn-folio",s),E=u.cloneNode(!0);E.removeAttribute("tabindex"),f.append(E),x.style.opacity="0",m(u,[{opacity:0},{opacity:0}],v);const C=g.left,U=g.top+g.height*.5-l.bottom,M=d.top+d.height*.5-h.bottom,y=E.querySelector("i"),S=y.getBoundingClientRect().height,j=Math.min(M,g.height*.5+Math.max(6,h.width*.008));return(H,{rect:D,sweep:W,rise:V,right:F,inset:ot})=>{const pt=b+(1-b)*W,yt=mn((H-.1)/.49),wt=C-l.left+(F?0:ot),gt=D.left+wt*(1-W)*(1-yt)+(d.left-h.left)*W,Et=1-(1-Un(H/.125))**2,mt=D.bottom+(U+(j-U)*Et)*(1-V)+M*V,St=1-.68*W*(1-W);y.style.transform="scale("+St+","+Math.max(1,1/(S*pt))+")",f.style.transform="translate3d("+gt+"px,"+(mt-d.height*.5)+"px,0) scale("+pt+")"}}function m2(s,r,u,l,h,m,v){const x=r.firstChild,g=x.querySelector(".case-nav"),d=u.left+u.width/2>l.left+l.width/2,b=g.querySelector(d?".following":".preceding"),f=b.querySelector(".turn"),E=x.querySelectorAll(".case-cover,.case-intro,.oa-story > .oa-page:not(.oa-system),.cw-story > section,.bc-story > section,.rl-story > section"),C=x.querySelector(".endcap"),U=p2(x,u,l),M=h2(s,b,h,u,l,m,v),y=Math.max(0,innerHeight-l.bottom);return(S,j)=>{const H=U(S,j),D=mn(S/.19),W=mn(S/.24);for(const V of E)V.style.opacity=String(1-W),V.style.transform="translateY("+(Math.min(0,H)-18*W)+"px)";f.style.opacity=String(1-mn(S/.1)),f.style.transform="translateX("+(d?-1:1)*(j.rect.width-u.width)+"px)",g.style.opacity=String(1-D),g.style.borderColor="color-mix(in srgb,var(--hair) "+100*(1-mn(S/.08))+"%,transparent)",g.style.transform="translateY("+18*D+"px)",C&&(C.style.opacity=String(1-W),C.style.transform="translateY("+24*W+"px)"),r.style.clipPath="inset(0 0 "+y*mn((S-.25)/.29)+"px)",r.style.opacity=String(1-mn((S-.94)/.06)),M(S,j)}}function g2(s,r){const u=s.closest(".plates"),l=u.getBoundingClientRect(),h=getComputedStyle(u).flexDirection==="column",m=[...u.children].filter(b=>!b.contains(s)).map(b=>{const f=b.getBoundingClientRect(),E=f.left<r.left,C=f.left+f.width*.5,U=E?"left":"right";return{el:b,center:C,edge:U,before:f.top<r.top,span:Math.abs(l[U]-r[U])}}),v=In("#top"),x=In("#study");u.classList.add("arriving");function g(b,f){if(h){const S=b.top-r.top,j=b.bottom-r.bottom;for(const{el:H,before:D}of m)H.style.transform="translateY("+(D?S:j)+"px)";v.style.transform="translateY("+S+"px)",x.style.transform="translateY("+j+"px)";return}const E=b.y+b.height*.5-r.y-r.height*.5,C=Math.max(0,(r.height-b.height)*.5),U=Math.max(1,b.height/r.height);for(const{el:S,center:j,edge:H,span:D}of m){const W=Math.abs(l[H]-b[H]),V=Math.min(1,W/D),F=b[H]+(j-r[H])*V-j;S.style.transform="translate3d("+F+"px,"+E+"px,0) scale("+U+")",S.style.clipPath="inset("+C+"px "+(1-V/U)*50+"%)"}const M=Math.min(0,b.top-r.top),y=Math.max(0,b.bottom-r.bottom);v.style.transform="translateY("+M+"px)",x.style.transform="translateY("+y+"px)",v.style.opacity=x.style.opacity=String(Un((f-.18)/.78))}function d(){u.classList.remove("arriving");for(const{el:b}of m)b.style.removeProperty("transform"),b.style.removeProperty("clip-path");for(const b of[v,x])b.style.removeProperty("transform"),b.style.removeProperty("opacity")}return{draw:g,clear:d}}function l0(s){var u;const r=s.cloneNode(!1);if(s.nodeName==="CANVAS")s.parentElement.dataset.live!=="false"&&(s.hasAttribute("data-painted")||s.closest(".cw-story")&&To(s)>0)&&((u=r.getContext("2d"))==null||u.drawImage(s,0,0));else for(const l of s.childNodes)l.nodeName!=="VIDEO"&&r.append(l0(l));return r}function b2(s,r,u){var m;const l=Za("turn-paper"),h=Za("turn-previous",l);for(const v of document.querySelectorAll(s?"#top,#work,#study":".project,#contact")){const x=v.getBoundingClientRect();if(x.bottom<=0||x.top>=innerHeight)continue;const g=v.id==="study"||v.querySelector(".project-film,.cw-story,.bc-story,.rl-story")?l0(v):v.cloneNode(!0);if(g.removeAttribute("id"),g.querySelectorAll("[id]").forEach(d=>d.removeAttribute("id")),Object.assign(g.style,{position:"absolute",left:x.left+"px",top:x.top+"px",margin:"0",width:x.width+"px",height:x.height+"px"}),v.contains(r)){const d=r.matches(".surface")?".surface":r.matches(".mini-cover")?".mini-cover":"."+r.classList[0],b=Array.from(v.querySelectorAll(d)).indexOf(r),f=g.querySelectorAll(d)[b];f.style.visibility="hidden",d===".mini-cover"&&(f.style.width=r.getBoundingClientRect().width+"px")}if(v.id==="work"&&c2(g,u),v.id==="top"){const d=v.querySelector("canvas"),b=g.querySelector("canvas");d!=null&&d.width&&d.height&&((m=b.getContext("2d"))==null||m.drawImage(d,0,0));const f=v.querySelectorAll(".hello span");g.querySelectorAll(".hello span").forEach((E,C)=>{E.style.animation="none",E.style.opacity=getComputedStyle(f[C]).opacity})}h.append(g)}return l}function ko(s,r){const u=r==="out",l=en&&(u||s===en.target)?en.current():null;if(en==null||en.finish(),Na()||!Element.prototype.animate||!hn||document.documentElement.dataset.sweep)return null;const h=u?s2():s,m=l||o0(h);if(!m||!h||!u&&!l&&!To(h))return null;if(u&&!l&&!To(h)&&In(".oa-story,.cw-story,.bc-story")){const C=In(".oa-story,.cw-story,.bc-story").getBoundingClientRect(),U=In(".mast").offsetHeight,M=new DOMRect(C.left,U,C.width,innerHeight-U),y=Math.max(C.width,M.height*m.artRatio),S=y/m.artRatio;Object.assign(m,{rect:M,width:y,height:S,alpha:0,x:C.left+(C.width-y)/2,y:U+(M.height-S)/2})}const v=r==="in"?r2():null,x=u&&!l&&h.matches(".case-crop")?h.parentElement.getBoundingClientRect():null,g=b2(r==="in",h,v),d=h.querySelector(".work-cover"),b=d?Number(getComputedStyle(d).opacity):0,f=r==="switch"?h.querySelector(".mini-art"):null,E=!!(x&&h.querySelector(":scope > .oneai-live"));return{mode:r,from:m,background:g,spread:x,miniature:f,liveEnd:E,cover:d,opacity:b}}function Fp(s,r){var Gt,Qt,Nt,et;if(!s||!r||Na())return;const{mode:u,from:l,background:h}=s,m=u==="out",v=u==="switch",x=o0(r);if(!x)return;const g=Za("cover-transition");g.inert=!0,g.setAttribute("aria-hidden","true"),g.appendChild(h);const d=Za("turn-aperture",g);(l.matte||x.matte)&&d.classList.add("rena-aperture");const b=s.miniature,f=b&&!b.isConnected?d.appendChild(b):Za("turn-print",d);f.className="turn-print";const E=l.texture!==x.texture,{artRatio:C}=x,U=Math.max(l.width,x.width);Object.assign(f.style,{width:U+"px",height:U/C+"px",backgroundImage:x.texture});const M=E?Za("turn-original",f):null;M&&(M.style.backgroundImage=l.texture);const y=m?r.querySelector(".work-cover"):s.opacity>0?s.cover:null,S=y&&d.appendChild(y.cloneNode(!0)),j=document.documentElement.clientWidth,H=innerHeight,D=v?f2(l,x):null,W=v?null:u2(l,x,s.spread),V=dt=>"inset("+[dt.top,j-dt.right,H-dt.bottom,dt.left].map(w=>w+"px").join(" ")+")",F=Math.hypot(l.rect.x-x.rect.x,l.rect.y-x.rect.y),ot=Math.max(Math.abs(l.rect.left-x.rect.left),Math.abs(l.rect.right-x.rect.right))/j,pt=Math.abs(l.rect.top-x.rect.top)/H,yt=640+Math.min(162,110*Math.hypot(ot,pt))+(s.spread?34:0),gt=(v?1210:m?yt:690+Math.min(115,F*.12))*(((Gt=l.reverse)==null?void 0:Gt.time)??1),mt={duration:gt,easing:v?"cubic-bezier(.405,.055,.21,1)":m?"cubic-bezier(.415,.035,.2,1)":"cubic-bezier(.32,.015,.13,1)",fill:"both"},St=scrollY,q=[];function _(dt,w,tt){const A=dt.animate(w,tt);return q.push(A),A}const xt=matchMedia("(prefers-reduced-motion:reduce)"),Bt=v?g:d;function kt(){Bt.style.translate="0 "+(St-scrollY)+"px"}let k,Z,ft=0,it=0;function lt(){if((en==null?void 0:en.finish)===lt){en=null,window.removeEventListener("resize",lt),window.removeEventListener("scroll",kt),xt.removeEventListener("change",lt),r.classList.remove("turn-slot"),cancelAnimationFrame(ft),k==null||k.clear(),ht==null||ht(),g.remove();for(const dt of q)dt.cancel()}}const st=In("#portfolio");st.appendChild(g);const ht=xm(r,f);ht&&(v||s.spread&&(!s.liveEnd||E))&&_(f.querySelector(".project-film"),[{opacity:0},{opacity:1}],{...mt,delay:gt*.17,duration:gt*.62}),r.classList.add("turn-slot");const jt=r.closest(".project"),Lt=v?m2(g,h,l.rect,x.rect,jt.querySelector("h1"),_,mt):null;function Zt(){const dt=f.getBoundingClientRect(),w=(Z==null?void 0:Z.rect)??W(it);w.y+=St-scrollY;const tt=Number(getComputedStyle(h).opacity),A=Number(getComputedStyle(h.firstChild).opacity),N=1-tt*A,Q={paper:N,content:N?(1-tt)/N:0,time:Math.max(.42,Math.sqrt(it)),spine:S?Number(S.style.opacity):0};return{...x,reverse:Q,rect:w,x:dt.x,y:dt.y,width:dt.width,height:dt.height,alpha:Number(getComputedStyle(f).opacity)}}en={finish:lt,current:Zt,target:r},window.addEventListener("resize",lt),window.addEventListener("scroll",kt,{passive:!0}),xt.addEventListener("change",lt),m&&!l.reverse&&(k=g2(r,x.rect));const Vt=_(d,[],v?{...mt,easing:"linear"}:mt);function Ut(){var at;const dt=Vt.effect.getComputedTiming().progress??0;it=v?d2(dt):dt,Z=D==null?void 0:D(it,dt);const w=(Z==null?void 0:Z.rect)??W(it),tt=T=>l[T]+(x[T]-l[T])*it,A=(Z==null?void 0:Z.size)??tt("width"),N=v?w.x+(w.width-A)*.5:tt("x"),Q=v?w.y+(w.height-A/C)*.5:tt("y");if(d.style.clipPath=V(w),S){S.style.width=w.width+"px",S.style.height=w.height+"px",S.style.transform="translate3d("+w.x+"px,"+w.y+"px,0)";const T=((at=l.reverse)==null?void 0:at.spine)??0;S.style.opacity=m?T+(1-T)*mn((it-.72)/.28):s.opacity*(1-mn(it/.45))}const K=l.artRatio===C?A/U:tt("height")*C/U;f.style.transform="translate3d("+N+"px,"+Q+"px,0) scale("+A/U+","+K+")",Lt==null||Lt(it,Z),(l.alpha!==1||x.alpha!==1)&&(f.style.opacity=String(tt("alpha"))),k==null||k.draw(w,it),it<1&&(ft=requestAnimationFrame(Ut))}if(Ut(),Vt.onfinish=lt,v){for(const[dt,w,tt]of[[".oa-lede,.cw-details,.bc-lede",.53,14],[".cw-otc,.bc-brand",.58,22]]){const A=jt.querySelector(dt);A&&_(A,[{transform:"translateY("+tt+"px)",opacity:0},{transform:"none",opacity:1}],{...mt,delay:gt*w,duration:gt*(.99-w)})}return}M&&_(M,[{opacity:1},{opacity:0}],{...mt,delay:gt*.08,duration:gt*.54});const ut={easing:"cubic-bezier(.34,0,.22,1)",fill:"both"},bt=m&&!l.reverse;_(h.firstChild,[{opacity:((Qt=l.reverse)==null?void 0:Qt.content)??1},{opacity:0}],{...ut,duration:gt*(bt?.32:.37)});const Rt=((Nt=l.reverse)==null?void 0:Nt.content)===0?0:bt?.16:.275;_(h,[{opacity:((et=l.reverse)==null?void 0:et.paper)??1},{opacity:0}],{...ut,delay:gt*Rt,duration:gt*(bt?.41:.61)});const Ct=!m&&(jt==null?void 0:jt.querySelector(".case-intro,.rl-opening"));Ct&&_(Ct,[{transform:"translateY(14px)"},{transform:"none"}],{...mt,delay:gt*.3,duration:gt*.68});for(const dt of st.querySelectorAll(m?".mast [data-dest]":".mast .case-back"))_(dt,[{opacity:0},{opacity:1}],{...ut,delay:m?gt*.12:0,duration:gt*.52})}const x2="/mimo_portfolio/assets/sample-CJghgwSi.mp4",v2="/mimo_portfolio/assets/field-BIBLPiWj.mp4",y2=s=>String(s).padStart(2,"0"),Gp=[[1,.8],[2,1.58],[3,1.61],[1,.84],[2,1.12],[3,1],[1,1.74],[2,1.66],[1,.9]],w2=[0,1,2,3,4,5,6,8,7].map(s=>({id:"s"+s,type:Gp[s][0],sample:s+1,title:"",ratio:Gp[s][1]})),Sc=!1;function A2(){var s;return JSON.parse(((s=document.querySelector("#collection"))==null?void 0:s.textContent)||"null")??w2}function M2(){var u;const s=JSON.parse(((u=document.getElementById("contact-data"))==null?void 0:u.textContent)||"{}"),r=l=>typeof(s==null?void 0:s[l])=="string"?s[l]:"";return{email:r("email"),wechat:r("wechat"),telegram:r("telegram")}}const Ci=(s,r=0,u=1)=>Math.min(u,Math.max(r,s));function S2(s,r){const u=r<670,l=Math.round(Ci(r*(u?.022:.0115),u?7:10,20)),h=s.map(b=>Ci(+b.ratio||1,.46,2.65)),m=s.length,v=Array.from({length:m+1},()=>[null,null]);v[m]=[{cost:0},{cost:0}];for(let b=m-1;b>=0;b--){let f=0;for(let E=1;E<=Math.min(m-b,u?2:4);E++){f+=h[b+E-1];const C=(r-(E-1)*l)/f,U=Ci(C,r*(u?.351:.19),r*(u?1.15:.52));for(let M=0;M<2;M++){const y=r*(u?M?.69:.485:M?.278:.413),S=b+E===m,j=u?0:E===1?.14:E===4?.023:0,H=(S?.62:1)*Math.log(C/y)**2+j+v[b+E][1-M].cost;(!v[b][M]||H<v[b][M].cost)&&(v[b][M]={cost:H,size:E,height:U,total:f})}}}const x=[];let g=0;for(let b=0;b<m;){const{size:f,height:E,total:C}=v[b][x.length%2],U=Array.from({length:f},(M,y)=>b+y);x.push({ids:U,y:g,h:E,weights:U.map(M=>h[M]/C)}),b+=f,g+=E+l}const d={rows:x,width:r,height:Math.max(0,g-l),gap:l,phone:u};return d.rest=s0(d),d}function s0({rows:s,width:r,gap:u,phone:l},h=null,m=[]){const v=[],x=s.map(({ids:d,y:b,h:f},E)=>{const C=h===null?0:Ci((h-b-f*.5)/f,-1,1),U=h===null?0:(1-C*C)**2,M=d.reduce((y,S)=>y+(m[S]||0),0);return{pull:(l?.04:.078)*U+(l?.085:.17)*M,shift:Math.sin(C*Math.PI*.5)*(E%2?-1:1)*(l?.064:.092)}});let g=0;return s.forEach(({ids:d,weights:b,y:f,h:E},C)=>{const U=s[C+1],M=x[C],y=f+E+(U?Math.min(E,U.h)*(M.pull-x[C+1].pull):0),S=y-g,j=r-(d.length-1)*u,H=b.map((V,F)=>{const ot=m[d[F]]||0,pt=d.length===1?0:1-2*F/(d.length-1),yt=V*(1+pt*M.shift),wt=Math.min(1-(d.length-1)*.105,V*Math.max(1.135,S/E)),gt=wt*(1-V)/Math.max(.001,V*(1-wt));return d.length===1?1:yt+(V*gt-yt)*ot}),D=H.reduce((V,F)=>V+F,0);let W=0;d.forEach((V,F)=>{const ot=j*H[F]/D;v[V]={x:W,y:g,w:ot,h:S,cue:g+S*(.5+(d.length===1?0:(F/(d.length-1)-.5)*.4))},W+=ot+u}),g=y+u}),v}function k2({work:s,play:r}){const u=z.useRef(),l=s.type===2,h=m=>{if(!l||!u.current)return;const v=m.currentTarget,x=u.current,g=Math.min(1,1400/Math.max(v.naturalWidth,v.naturalHeight));x.width=v.naturalWidth*g,x.height=v.naturalHeight*g,x.getContext("2d").drawImage(v,0,0,x.width,x.height)};return R.jsxs(R.Fragment,{children:[R.jsx("img",{alt:"",onLoad:h,loading:"lazy",src:s.src,draggable:!1}),l&&R.jsx("canvas",{ref:u,hidden:r})]})}function E2({work:s,order:r,active:u,interact:l,en:h,nearby:m}){const v=z.useRef(),x=z.useRef(),g=s.video||s.type===3,d=s.type!==1,[b,f]=z.useState(!1),[E,C]=z.useState(!1),U=u&&!b;z.useEffect(()=>{if(u||(f(!1),C(!1)),!g)return;const S=v.current;u?U?(S.muted=!E,S.play().catch(()=>{})):S.pause():(S.muted=!0,S.pause(),S.readyState>=1&&S.currentTime>.015&&(S.currentTime=0),x.current&&(x.current.value="0"))},[U,u,g,E]);const M=S=>{if(!u){l.select(r);return}d&&(!s.src||g)&&f(!b)},y=s.title||(h?"Archive item ":"创作 ")+y2(r+1);return R.jsx("article",{className:"workbox sample"+s.sample+(u?" viewing":"")+(U?" playing":""),"data-order":r,onPointerEnter:S=>l.hover(r,S),onPointerMove:S=>l.hover(r,S),onPointerLeave:S=>l.leave(r,S),onBlur:S=>{S.currentTarget.contains(S.relatedTarget)||l.clear(r)},children:R.jsxs("div",{className:"mount",children:[R.jsx("button",{className:"visual","aria-label":y,"aria-expanded":u,onFocus:S=>{S.currentTarget.matches(":focus-visible")&&l.select(r)},onClick:M,onKeyDown:S=>{S.key==="Escape"&&l.clear(r)},children:R.jsx("span",{className:"artwork",children:g?R.jsx(Jl,{videoRef:v,src:s.src||(s.sample===6?v2:x2),onTimeUpdate:S=>{x.current&&(x.current.value=String(S.target.currentTime/(S.target.duration||1)*100))},muted:!E,loop:!0,playsInline:!0,preload:m?"metadata":"none","aria-hidden":"true"}):s.src?R.jsx(k2,{work:s,play:U}):s.type===2?R.jsx("span",{className:"kinetic","aria-hidden":"true",children:Array.from({length:s.sample===8?27:17},(S,j)=>R.jsx("i",{style:{"--i":j}},j))},u?"on":"off"):null})}),s.type===3&&s.src&&R.jsxs("div",{className:"transport","aria-hidden":!u,children:[R.jsx("input",{"aria-label":h?"Playback position":"播放进度",ref:x,tabIndex:u?0:-1,type:"range",min:"0",max:"100",step:".1",defaultValue:"0",onChange:S=>{const j=v.current;j&&Number.isFinite(j.duration)&&(j.currentTime=j.duration*(+S.target.value/100))}}),s.src&&R.jsx("button",{tabIndex:u?0:-1,onClick:()=>C(!E),children:R.jsx(Ya,{en:h,zh:E?"静音":"声音",english:E?"Mute":"Sound"})})]})]})})}function U2({works:s,en:r,touring:u}){const l=z.useRef(),h=z.useRef(0),m=z.useRef(-1),v=z.useRef(!1),[x,g]=z.useState(!1);z.useEffect(()=>{const D=new IntersectionObserver(([W])=>{W.isIntersecting&&(g(!0),D.disconnect())},{rootMargin:"360px 0px"});return D.observe(l.current),()=>D.disconnect()},[]);const[d,b]=z.useState(-1),[f,E]=z.useState(()=>Math.min(innerWidth*(innerWidth<=740?.896:.912),1760)),C=z.useMemo(()=>S2(s,f),[s,f]),U=z.useRef(null),M=z.useRef(-1),y=D=>{clearTimeout(h.current),m.current=D,b(D)},S=D=>{(m.current===D||d===D)&&y(-1)};z.useLayoutEffect(()=>{const D=l.current,W=()=>{const F=D.getBoundingClientRect().width;F>0&&E(F)},V=new ResizeObserver(W);return V.observe(D),W(),()=>V.disconnect()},[]),z.useEffect(()=>{const D=W=>y(W.detail);return window.addEventListener("portfolio-preview",D),()=>{window.removeEventListener("portfolio-preview",D),clearTimeout(h.current)}},[]),z.useLayoutEffect(()=>{y(-1)},[s]),z.useLayoutEffect(()=>{var D;M.current=d,(D=U.current)==null||D.call(U)},[d]),z.useLayoutEffect(()=>{const D=l.current,W=matchMedia("(hover:none), (pointer:coarse)"),V=matchMedia("(prefers-reduced-motion: reduce)"),F=()=>W.matches||C.phone,ot=Array.from(D.querySelectorAll(".workbox")),pt=ot.map((st,ht)=>s[ht].src?st.querySelector(".artwork"):null),yt=location.pathname==="/capture",wt=ot.map(()=>0);let gt=0,Et=0,mt=0,St=null,q=-1,_=-1,xt=!0;const Bt=()=>{u.current||y(-1)},kt=()=>{gt||(gt=requestAnimationFrame(k))};function k(st){gt=0;const ht=D.getBoundingClientRect(),jt=innerHeight,Lt=V.matches||yt,Zt=ht.width>0&&ht.bottom>=0&&ht.top<=jt;if(!Zt&&m.current!==-1&&Bt(),!Zt&&St!==null&&wt.every(Rt=>Rt===0))return;const Vt=Ci(jt*.55-ht.top,0,C.height),Ut=mt?Ci(st-mt,1,64):16;St=!Zt||St===null||Lt?Vt:St+(Vt-St)*(1-Math.exp(-Ut/74)),Math.abs(Vt-St)<.2&&(St=Vt);let ut=St!==Vt;if(xt&&Zt&&F()&&!Lt&&!u.current){let Rt=-1,Ct=1/0;C.rest.forEach((Gt,Qt)=>{const Nt=Math.abs(jt*.55-ht.top-Gt.cue),et=Nt-(Qt===m.current?8:0)-(s[Qt].type!==1?Gt.h*.16:0);Nt<Math.max(Gt.h*.62,jt*.09)&&et<Ct&&(Ct=et,Rt=Qt)}),Rt!==m.current&&y(Rt)}xt=!1,wt.forEach((Rt,Ct)=>{const Gt=Zt&&!Lt&&Ct===M.current?1:0,Qt=Rt+(Gt-Rt)*(1-Math.exp(-Ut/(Gt?115:145)));wt[Ct]=Math.abs(Qt-Gt)<.001||!Zt||Lt?Gt:Qt,wt[Ct]!==Gt&&(ut=!0)}),(Lt?C.rest:s0(C,St,wt)).forEach(({x:Rt,y:Ct,w:Gt,h:Qt},Nt)=>{const et=ot[Nt].style;if(et.transform="translate3d("+Rt.toFixed(2)+"px,"+Ct.toFixed(2)+"px,0)",et.width=Gt.toFixed(2)+"px",et.height=Qt.toFixed(2)+"px",pt[Nt]){const dt=+s[Nt].ratio||1,w=Gt/dt,tt=Qt,A=Lt?Nt===M.current?1:0:wt[Nt],N=Math.max(w,tt)-Math.abs(w-tt)*A;pt[Nt].style.width=(N*dt).toFixed(2)+"px",pt[Nt].style.height=N.toFixed(2)+"px"}}),mt=ut?st:0,ut&&kt()}const Z=st=>{st.pointerType==="mouse"&&(q=st.clientX,_=st.clientY)};function ft(){xt=!0,kt(),!(u.current||F())&&(!v.current&&m.current!==-1&&Bt(),v.current=!0,clearTimeout(Et),Et=setTimeout(()=>{var ht;if(v.current=!1,u.current||_<0)return;const st=(ht=document.elementFromPoint(q,_))==null?void 0:ht.closest(".workbox");st&&D.contains(st)&&y(Number(st.dataset.order))},135))}const it=()=>{xt=!0,St=null,kt()},lt=()=>{Bt(),it()};return U.current=kt,k(performance.now()),window.addEventListener("resize",it),V.addEventListener("change",lt),window.addEventListener("scroll",ft,{passive:!0}),window.addEventListener("pointermove",Z,{passive:!0}),window.addEventListener("blur",Bt),()=>{U.current=null,cancelAnimationFrame(gt),clearTimeout(Et),v.current=!1,window.removeEventListener("resize",it),V.removeEventListener("change",lt),window.removeEventListener("scroll",ft),window.removeEventListener("pointermove",Z),window.removeEventListener("blur",Bt)}},[C]);function j(D,W){m.current!==D&&(clearTimeout(h.current),m.current=D,h.current=setTimeout(()=>{b(D),h.current=0},W))}const H={select:y,clear:S,hover:(D,W)=>{W.pointerType==="mouse"&&!u.current&&!v.current&&j(D,68)},leave:(D,W)=>{W.pointerType==="mouse"&&m.current===D&&!u.current&&j(-1,65)}};return R.jsxs("section",{className:"archive wrap",id:"creative","aria-labelledby":"archive-title",children:[R.jsx("h2",{id:"archive-title",lang:"en",children:"Creative archive"}),R.jsx("div",{ref:l,className:"wall",style:{height:C.height},children:s.map((D,W)=>R.jsx(E2,{work:D,order:W,en:r,nearby:x,active:d===W,interact:H},D.id))})]})}const{sin:kn,cos:Oa,abs:Pl,min:En,max:gn,round:Jn}=Math,Kl=s=>gn(0,En(s,1)),Kn=s=>(s=Kl(s),s*s*(3-2*s)),Oe=s=>{const r=1+s*s;return 1/(r*r)};function T2(){let u=new Float32Array(5452),l=new Float32Array(5452),h=0;function m(g,d,b,f){const E=g*93,C=d*57,U=Math.hypot(b,f);if(U<2e-4)return;const M=En(.8,U*13)/U;for(let y=gn(1,Jn(C)-7);y<=En(56,Jn(C)+7);y++)for(let S=gn(1,Jn(E)-7);S<=En(92,Jn(E)+7);S++){const j=S-E,H=y-C;u[S+94*y]+=M*(j*b+H*f)*Math.exp(-(j*j+H*H)*.103)}h=1}function v(){if(h<.005)return;for(let d=1;d<57;d++)for(let b=1;b<93;b++){const f=b+d*94,E=u[f+1]+u[f-1]+u[f+94]+u[f-94]-4*u[f];l[f]=u[f]+(u[f]-l[f])*.87+E*.33}h*=.94;const g=u;u=l,l=g}function x(g,d){if(h<.005)return 0;const b=g*93,f=d*57,E=b|0,C=f|0,U=E+C*94,M=b-E,y=f-C,S=u[U]+M*(u[U+1]-u[U]),j=u[U+94]+M*(u[U+94+1]-u[U+94]),H=S+(j-S)*y;return H/(1+Pl(H))*En(1,h*12)}return{push:m,step:v,sample:x}}function z2(s){const r=s.parentElement,u=s.getContext("2d");if(!u)return;const l=matchMedia("(prefers-reduced-motion:reduce)"),h=T2();let m=0,v=0,x=0,g=!0,d=0,b=0,f,E=0,C=.57,U=.43,M=.57,y=.43,S=null,j=!1;function H(mt){const St=f.data,q=l.matches,_=document.documentElement.dataset.theme==="dark",xt=(j?.78:.61)+(M-.57)*.104+.024*kn(mt*.42)+.016*Oa(mt*.34),Bt=(j?.215:.395)+(y-.43)*.19+.043*kn(.43*mt)-E*.12,kt=kn(mt*.53),k=Oa(mt*.39),Z=kn(mt*.4+1.1);for(let ft=0,it=0;ft<b;ft++){const lt=(ft+.5)/b,st=1-Kn((lt-.53)/.415),ht=lt-Bt,jt=Oe((ht+.006)/.178),Lt=ht*ht,Zt=.018*kn(ht*7+.58*mt),Vt=xt+ht*(.27+.165*k)+Lt*.31*Z+Zt,Ut=.009+.005*kt+.61*Lt,ut=.023+.009*kn(mt*.49+ht*7.8)+.14*Pl(ht)+.4*Lt,bt=ht*(.055+.034*Z),Rt=Oe((ht+.015)/.245)*st;for(let Ct=0;Ct<d;Ct++){const Gt=(Ct+.5)/d,Qt=q?0:h.sample(Gt,lt),Nt=(Gt-Vt)*(j?.64:1)+.032*Qt,et=ht+Nt*(.22+.16*Z)+Nt*Nt*.4*kt+.04*Qt,dt=Oe(et/.409)*Oe(Nt/.475),w=Oe(et/(.196+.29*Pl(Nt)))*Oe(Nt/.239),tt=Oe(Nt/Ut),A=Oe((Nt+.01)/(.055+Lt*.48)),N=Oe((Nt+.065+ht*.29+Zt)/(.047+Lt*.7)),Q=(Nt-bt)/ut,K=Oe((Q+.84)/1.12),at=Oe((Q+1.88)/1.31),T=Oe((Q-1.12)/1.26),I=Oe((Q-.33)/.85),Y=j?.67*(1-.68*Kn((lt-.205)/.14)):(.38+.62*Kn((Gt-.43)/.127))*(1-.68*Kn((Gt-.635)/.12)*Kn((lt-.37)/.15)),$=Rt*Y;let At,Mt,Tt;if(_){const vt=12+st*(4*dt+7*w+5*N*jt)+$*(21*A+79*tt+11*I+7*Qt);At=vt+$*(8*K+18*at+32*T),Mt=vt+dt+$*(25*K+12*at+20*T+5*I),Tt=vt+1+dt*2.9+$*(37*K+25*at+24*T+4*I)}else{const vt=248+st*(4+4*Oe((Gt-.19)/.29)-6*dt-9*w-5*N*jt)+$*(26*tt+6*I+4*Qt-10*A);At=vt+$*(-19*K-6*at+15*T),Mt=vt+$*(-2*K-12*at-4*T+4*I),Tt=vt-2+1.7*dt+$*(16*K+15*at+2*T)}St[it++]=At,St[it++]=Mt,St[it++]=Tt,St[it++]=255}}u.putImageData(f,0,0)}function D(){g&&!document.hidden&&!m&&(m=requestAnimationFrame(W))}function W(mt){if(m=0,!g||document.hidden||!f)return;if(document.documentElement.dataset.sweep||!l.matches&&mt-v<30){D();return}const St=v?En((mt-v)/1e3,.08):.016;x+=St,v=mt;const q=1-Math.exp(-St*3.45);M+=(C-M)*q,y+=(U-y)*q,h.step(),H(l.matches?0:x),l.matches||D()}function V(){E=l.matches?0:Kl(-r.getBoundingClientRect().top/r.offsetHeight)}function F(){j=s.clientWidth<=740;const mt=En(.52,540/gn(1,s.clientWidth)),St=gn(1,Jn(s.clientWidth*mt)),q=gn(1,Jn(s.clientHeight*mt));d===St&&b===q||(d=St,b=q,s.width=d,s.height=b,f=u.createImageData(d,b),V(),H(l.matches?0:x),l.matches||D())}function ot(mt){if(l.matches||mt.pointerType==="touch")return;const St=s.getBoundingClientRect(),q=Kl((mt.clientX-St.left)/St.width),_=Kl((mt.clientY-St.top)/St.height);S&&h.push(q,_,q-S[0],_-S[1]),S=[q,_],C=q,U=_}function pt(){S=null,C=.57,U=.43}function yt(){v=0,l.matches&&(pt(),M=C,y=U,E=0),D()}function wt(){f&&H(l.matches?0:x)}const gt=new IntersectionObserver(([mt])=>{g=mt.isIntersecting,g?yt():pt()}),Et=new ResizeObserver(F);return gt.observe(s),Et.observe(s),r.addEventListener("pointermove",ot,{passive:!0}),r.addEventListener("pointerleave",pt),window.addEventListener("palettechange",wt),window.addEventListener("blur",pt),window.addEventListener("scroll",V,{passive:!0}),document.addEventListener("visibilitychange",yt),l.addEventListener("change",yt),F(),()=>{cancelAnimationFrame(m),Et.disconnect(),gt.disconnect(),r.removeEventListener("pointermove",ot),r.removeEventListener("pointerleave",pt),window.removeEventListener("palettechange",wt),window.removeEventListener("blur",pt),window.removeEventListener("scroll",V),document.removeEventListener("visibilitychange",yt),l.removeEventListener("change",yt)}}let Gl;function kc(){if(Gl)return Gl;const s=768,r=document.createElement("canvas");r.width=s,r.height=s;const u=r.getContext("2d"),l=u.createImageData(s,s),h=u.createImageData(s,s);for(let v=0,x=0;v<s;v++){const g=(v+.5)*2/s-1;for(let d=0;d<s;d++,x+=4){const b=(d+.5)*2/s-1,f=Math.sqrt(b*b+g*g);if(l.data[x]=l.data[x+1]=128,l.data[x+3]=255,f>=1||f<=.23)continue;const E=b/f,C=g/f,U=Math.atan2(g,b),M=.62*kn(3*U-.65)+.32*Oa(5*U+.3)+.14*kn(8*U),y=(.868-f+.012*M)/.194,S=Kn((1-f)/.12)*Kn((f-.23)/.31)*Math.exp(-.89*gn(y,0)),j=2*Math.PI*(y+.145*y*y)+.24*M,D=kn(j)*S*(.87+.13*Oa(2*U+.8));l.data[x]=128+125*E*D,l.data[x+1]=128+125*C*D;const W=kn(j+.28)*(.57+.43*Oa(3*U+.58)),V=Oe((Oa(j-.2)-.91)/.37),F=(.09*W+.107*V-.082*Oa(j+1.1))*S;h.data[x]=h.data[x+1]=h.data[x+2]=F>0?255:0,h.data[x+3]=255*Pl(F)}}u.putImageData(l,0,0);const m=r.toDataURL();return u.putImageData(h,0,0),Gl={src:m,canvas:r},Gl}function C2(){if(!document.startViewTransition||matchMedia("(prefers-reduced-motion:reduce)").matches)return;if(window.requestIdleCallback){const r=requestIdleCallback(()=>kc(),{timeout:1250});return()=>cancelIdleCallback(r)}const s=setTimeout(kc,200);return()=>clearTimeout(s)}function B2(s,r){const u=innerWidth,l=innerHeight,h=Math.hypot(gn(s,u-s),gn(r,l-r)),m=h*1.72,v=document.documentElement,x=kc(),g=Jn(En(1440,gn(1080,1120+h*.13)));v.style.setProperty("--water-time",g+"ms"),v.style.setProperty("--water-point",s+"px "+r+"px"),v.style.setProperty("--water-end",m+"px");const d="http://www.w3.org/2000/svg";function b(V,F,ot){const pt=document.createElementNS(d,F);for(const[yt,wt]of Object.entries(ot))pt.setAttribute(yt,wt);return V.append(pt),pt}const f=b(document.body,"svg",{width:0,height:0,"aria-hidden":"true"});f.style.cssText="position:fixed;inset:0;pointer-events:none";const E=b(f,"filter",{id:"water-lens",filterUnits:"userSpaceOnUse",primitiveUnits:"userSpaceOnUse",x:0,y:0,width:u,height:l,"color-interpolation-filters":"sRGB"});b(E,"feFlood",{"flood-color":"#808080",result:"flat"});const C=b(E,"feImage",{href:x.src,x:s,y:r,width:1,height:1,preserveAspectRatio:"none",result:"slopes"});b(E,"feComposite",{in:"slopes",in2:"flat",operator:"over",result:"normal"});const U=b(E,"feDisplacementMap",{in:"SourceGraphic",in2:"normal",scale:0,xChannelSelector:"R",yChannelSelector:"G"}),M=document.createElement("canvas");M.className="water-reflection",M.setAttribute("aria-hidden","true");const y=En(devicePixelRatio||1,1300/gn(u,l),1.2);M.width=Jn(u*y),M.height=Jn(l*y);const S=M.getContext("2d");S.scale(y,y),document.body.append(M);let j=0,H=!1;function D(){if(H)return;const V=document.getAnimations().find(ot=>ot.animationName==="waterPass");if(!V)return;function F(){if(H)return;const ot=V.effect.getComputedTiming().progress;if(ot===null)return;const pt=gn(1,m*ot*(1.34-.34*ot)),yt=Kn(pt/155)*(1-Kn((ot-.39)/.58));C.setAttribute("x",s-pt),C.setAttribute("y",r-pt),C.setAttribute("width",pt*2),C.setAttribute("height",pt*2),U.setAttribute("scale",En(27,h*.021,pt*.032)*yt),S.clearRect(0,0,u,l),S.globalAlpha=yt,S.drawImage(x.canvas,s-pt,r-pt,2*pt,2*pt),ot<1&&(j=requestAnimationFrame(F))}F()}function W(){H=!0,cancelAnimationFrame(j),M.remove(),f.remove();for(const V of["--water-time","--water-point","--water-end"])v.style.removeProperty(V)}return{play:D,stop:W}}function j2({en:s}){const r=z.useRef(null);return z.useLayoutEffect(()=>z2(r.current),[]),R.jsxs("section",{id:"top",className:"cover",children:[R.jsx("canvas",{ref:r,className:"light","aria-hidden":"true"}),R.jsxs("div",{className:"wrap opening",children:[R.jsxs("div",{className:"intro-type",children:[R.jsxs("div",{className:"hello",children:[R.jsx("span",{lang:"en","aria-hidden":!s,children:"Hi, I’m Mimo."}),R.jsx("span",{lang:"zh-CN","aria-hidden":s,children:"你好，我是 Mimo。"})]}),R.jsxs("h1",{lang:"en",children:[R.jsx("span",{children:"Product Designer"})," ",R.jsxs("span",{children:["& AI Explorer",R.jsx("i",{className:"period",style:{fontStyle:"normal"},children:"."})]})]})]}),R.jsxs("p",{className:"statement",children:[R.jsxs("span",{lang:"zh-CN","aria-hidden":s,children:["用设计理解问题，",R.jsx("br",{}),"用 AI 拓展我能做到的事。"]}),R.jsxs("span",{lang:"en","aria-hidden":!s,children:["Design helps me understand problems.",R.jsx("br",{}),"AI expands what I can build."]})]})]})]})}const D2=[{lang:"zh-CN",paragraphs:[R.jsxs(R.Fragment,{children:["过去几年，我在品牌、金融科技和 ",R.jsx("span",{className:"phrase",children:"AI 产品"}),"之间探索，做过复杂的",R.jsx("span",{className:"phrase",children:"交易系统"}),"，也设计过",R.jsx("span",{className:"phrase",children:"人与 AI 对话"}),"的方式。"]}),R.jsx(R.Fragment,{children:"我喜欢把设计往前多做一步。从一张静态画面，到可以操作的原型，再到真正能够使用的产品。"}),R.jsxs(R.Fragment,{children:["现在，我也在重新设计自己的",R.jsx("span",{className:"phrase",children:"工作方式"}),"。",R.jsx("span",{className:"phrase",children:"把重复的工作"}),"交给工具，",R.jsx("span",{className:"phrase",children:"把更多时间"}),"留给",R.jsx("span",{className:"phrase",children:"判断、审美和创造"}),"。"]}),R.jsxs(R.Fragment,{children:["还有一些东西，",R.jsx("span",{className:"phrase",children:"单纯是因为"}),R.jsx("span",{className:"phrase",children:"我想看看它能不能被做出来。"})]})]},{lang:"en",paragraphs:["Over the past few years, I’ve worked across branding, fintech and AI. I’ve designed complex trading systems and shaped how people talk to AI.","I like to take a design one step further, from a static screen to an interactive prototype, then to a product people can use.","These days, I’m redesigning how I work, too. I let tools handle repetitive tasks so I have more time to make decisions, refine the details and create.","And some things I make just to see if I can."]}],Ec=()=>document.documentElement.dataset.film==="1"||new URLSearchParams(location.search).has("play"),$l=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;function L2(s){document.getElementById(s).scrollIntoView({behavior:$l()?"instant":"smooth",block:"start"})}function R2(s){z.useEffect(()=>{if(!Ec()||$l()||Sc)return;let r=!0,u=0,l=!1;const h=[],m=(U,M)=>h.push(setTimeout(M,U)),v=U=>window.dispatchEvent(new CustomEvent("portfolio-preview",{detail:U})),x=["pointerdown","wheel","keydown","touchstart"];function g(){if(r){r=!1,h.forEach(clearTimeout),cancelAnimationFrame(u),s.current=!1,l&&v(-1);for(const U of x)window.removeEventListener(U,g,!0)}}function d(U,M){cancelAnimationFrame(u);const y=scrollY,S=Math.max(0,Math.min(U,document.documentElement.scrollHeight-innerHeight)),j=performance.now();function H(D){const W=Math.min(1,Math.max(0,(D-j)/M));window.scrollTo(0,y+(S-y)*W*W*(3-2*W)),W<1&&r&&(u=requestAnimationFrame(H))}u=requestAnimationFrame(H)}const b=U=>document.getElementById(U),f=U=>U.getBoundingClientRect().top+scrollY,E=U=>document.querySelectorAll(".workbox")[U];function C(U){const M=E(U);M&&d(f(M)-(innerHeight-M.offsetHeight)*.53-28,900)}for(const U of x)window.addEventListener(U,g,{capture:!0,passive:!0});return document.fonts.ready.then(()=>{if(!r)return;l=!0,s.current=!0,window.scrollTo(0,0),m(2600,()=>d(f(b("work"))-parseFloat(getComputedStyle(b("work")).scrollMarginTop),990));const U=M=>{var y;return(y=b("work").querySelectorAll(".panel")[M])==null?void 0:y.click()};m(3450,()=>U(1)),m(4180,()=>U(2)),m(4960,()=>U(3)),m(5850,()=>U(0)),m(6560,()=>d(f(b("study")),1190)),m(7760,()=>b("study").querySelectorAll(".study-mount").forEach(M=>{var y;return(y=M.demo)==null?void 0:y.call(M)}));for(let M=1;M<4;M++)m(7740+M*1140,()=>{const y=b("study"),S=y.querySelector(".room").offsetHeight;d(f(y)+y.offsetHeight-(4-M)*S,850)});m(12600,()=>d(f(b("creative")),1580)),m(14800,()=>v(1)),m(16750,()=>v(-1)),m(17500,()=>C(2)),m(18500,()=>v(2)),m(21e3,()=>v(-1)),m(21650,()=>C(4)),m(22700,()=>v(4)),m(24400,()=>v(-1)),m(25e3,()=>C(7)),m(26e3,()=>v(7)),m(28e3,()=>v(-1)),m(28800,()=>d(f(b("about"))-document.querySelector(".mast").offsetHeight,1350)),m(31300,()=>d(f(b("contact"))-document.querySelector(".mast").offsetHeight,1120)),m(34e3,g)}),g},[])}const zi=document.documentElement,Xp="mimo.portfolio.theme";function H2({en:s,onBeforeChange:r}){const[u,l]=z.useState(()=>zi.dataset.theme==="dark"),h=z.useRef(),m=z.useRef(),v=z.useRef(),x=z.useRef(),g=z.useRef(!1),d=z.useRef(u),b=z.useRef(0);z.useEffect(C2,[]);const f=()=>{delete zi.dataset.sweep,delete zi.dataset.fade};function E(j){zi.dataset.theme=j?"dark":"light",l(j),window.dispatchEvent(new Event("palettechange"))}z.useEffect(()=>{const j=H=>{var D;H.key===Xp&&(b.current++,(D=x.current)==null||D.skipTransition(),d.current=H.newValue==="dark",E(d.current))};return window.addEventListener("storage",j),()=>window.removeEventListener("storage",j)},[]);async function C(j){if(j===d.current)return;r();const H=++b.current;d.current=j;try{localStorage.setItem(Xp,j?"dark":"light")}catch{}const D=x.current;if(D&&(D.skipTransition(),await D.finished.catch(()=>{}),H!==b.current))return;const W=m.current.getBoundingClientRect(),V=W.left+W.width/2,F=W.top+W.height/2;if($l()||!document.startViewTransition){$l()||(zi.dataset.fade="yes"),E(j);return}let ot,pt;const yt=()=>ot==null?void 0:ot.skipTransition();try{pt=B2(V,F),zi.dataset.sweep=j?"night":"day",ot=document.startViewTransition(()=>{Tc.flushSync(()=>E(d.current))}),x.current=ot,window.addEventListener("scroll",yt,{once:!0,passive:!0}),window.addEventListener("resize",yt,{once:!0}),ot.ready.then(pt.play,()=>{}),await ot.finished}catch{E(d.current)}finally{window.removeEventListener("scroll",yt),window.removeEventListener("resize",yt),pt==null||pt.stop(),(!ot||x.current===ot)&&(x.current=null,f())}}function U(j){if(!j.isPrimary||j.button!==0)return;g.current=!1;const H=m.current.parentElement.getBoundingClientRect();v.current={x:j.clientX,range:H.width-H.height,sliding:!1},h.current.setPointerCapture(j.pointerId)}function M(j){const H=v.current;if(!H||!j.isPrimary||!H.sliding&&Math.abs(j.clientX-H.x)<4)return;H.sliding=!0;const D=Math.min(H.range,Math.max(0,(u?H.range:0)+j.clientX-H.x));H.value=D>H.range/2,m.current.style.transform="translateX("+D+"px)",m.current.style.transition="none"}function y(j){const H=v.current;!H||!j.isPrimary||(v.current=null,H.sliding&&(g.current=!0,m.current.style.removeProperty("transition"),m.current.style.removeProperty("transform"),j.type==="pointerup"&&C(H.value)))}function S(j){if(g.current&&j.detail){g.current=!1;return}C(!d.current)}return R.jsxs("button",{ref:h,type:"button",role:"switch",className:"palette","aria-label":s?"Dark mode":"深色模式","aria-checked":u,onClick:S,onPointerDown:U,onPointerMove:M,onPointerUp:y,onPointerCancel:y,onLostPointerCapture:y,children:[R.jsx(Ip,{className:"daylight","aria-hidden":"true"}),R.jsx("span",{className:"toggle-line","aria-hidden":"true",children:R.jsx("span",{ref:m,className:"toggle-slide",children:R.jsx("span",{className:"toggle-bead"})})}),R.jsx(Wp,{className:"moonlight","aria-hidden":"true"})]})}function yc({kind:s,zh:r,english:u,value:l,en:h}){const[m,v]=z.useState(""),x=z.useRef(null);z.useEffect(()=>{if(!m)return;const E=setTimeout(()=>v(""),1800);return()=>clearTimeout(E)},[m]);async function g(){try{await navigator.clipboard.writeText(l),v("copied")}catch{if(!x.current)return;const E=document.createRange();E.selectNodeContents(x.current);const C=window.getSelection();C.removeAllRanges(),C.addRange(E),v("selected")}}const d=h?u:r,b=s==="email"?Pp:s==="wechat"?$p:_p,f=R.jsxs(R.Fragment,{children:[R.jsx(b,{weight:"regular","aria-hidden":"true"}),R.jsxs("span",{className:"address","aria-live":"polite",children:[R.jsx("span",{ref:x,dir:"auto",className:"detail-value",children:l||"——"}),m==="copied"&&R.jsx("span",{className:"copied",children:h?"Copied":"已复制"})]})]});return s==="telegram"?R.jsx("a",{className:"method",href:"https://t.me/"+l.slice(1),"aria-label":"Telegram "+l,rel:"noreferrer",children:f}):R.jsx("button",{type:"button",disabled:!l,className:"method",onClick:g,"data-status":m,"aria-label":(h?"Copy ":"复制")+d+" "+l,children:f})}function q2(s){const r=s.trim().match(/^(?:@|(?:https?:\/\/)?t\.me\/)?([a-z0-9_]{1,32})\/?$/i);return(r==null?void 0:r[1])||""}function N2({en:s,details:r,inProject:u}){const[l,h]=z.useState(()=>location.hash==="#contact");z.useEffect(()=>{const d=()=>h(location.hash==="#contact");return window.addEventListener("hashchange",d),()=>window.removeEventListener("hashchange",d)},[]);const m=r.email.trim(),v=r.wechat.trim(),x=q2(r.telegram),g=!m&&!v&&!x;return R.jsxs("footer",{className:"endcap",id:"contact","aria-label":s?"Contact":"联系","data-details":!u&&l?"open":void 0,children:[R.jsx("svg",{className:"imprint",viewBox:"0 0 320 154",preserveAspectRatio:"none","aria-hidden":"true",focusable:"false",children:R.jsx("path",{d:"M0 154V10Q0 0 10 0H73Q81 0 86 5L156 77Q160 81 164 77L234 5Q239 0 247 0H310Q320 0 320 10V154H249V81L180 150Q176 154 170 154H150Q144 154 140 150L71 81V154Z"})}),R.jsxs("div",{className:"wrap endline",children:[R.jsxs("a",{href:u?"#work":"#top",className:"credit","aria-label":u?s?"Back to work":"返回作品":s?"Back to top":"回到顶部",children:[R.jsxs("span",{children:["© ",new Date().getFullYear()," Portfolio"]}),R.jsx("span",{className:"return-label",children:R.jsx(Ya,{en:s,zh:u?"返回作品":"回到顶部",english:u?"Back to work":"Back to top"})})]}),R.jsxs("div",{className:"channels",children:[(m||g)&&R.jsx(yc,{en:s,kind:"email",zh:"邮箱",english:"Email",value:m}),(v||g)&&R.jsx(yc,{en:s,kind:"wechat",zh:"微信",english:"WeChat",value:v}),x&&R.jsx(yc,{en:s,kind:"telegram",value:"@"+x})]})]})]})}function O2(){return R.jsxs("div",{className:"nav-glass","aria-hidden":"true",children:[R.jsx("div",{className:"frost"}),R.jsx("div",{className:"glint"}),R.jsx("div",{className:"glass-flash"})]})}const Qp=()=>{const s=/^#project-0([1-4])$/.exec(location.hash);return s?Number(s[1])-1:-1},Kp=s=>"#project-0"+(s+1);function Z2(s){var E,C;const[r,u]=z.useState(Qp),l=z.useRef(r<0?null:((E=history.state)==null?void 0:E.portfolioOrigin)??null),h=z.useRef(null),m=z.useRef(!1),v=z.useRef(!1),x=z.useRef(r),g=z.useRef(history.scrollRestoration);function d(U,M){if(r>=0)return;s();const y=document.getElementById("work").getBoundingClientRect();l.current={index:U,y:scrollY,x:scrollX,width:innerWidth,offset:y.top/y.height},g.current=history.scrollRestoration,history.scrollRestoration="manual",h.current=ko(M.querySelector(".surface"),"in"),history.pushState({portfolioOrigin:l.current},"",Kp(U)),u(U)}function b(U,M){s(),h.current=ko(M,"switch"),history.replaceState({portfolioOrigin:l.current},"",Kp(U)),u(U)}function f(){var U;r<0||v.current||(s(),v.current=!0,l.current&&((U=history.state)!=null&&U.portfolioOrigin)?history.back():(h.current=ko(null,"out"),history.replaceState(null,"","#work"),m.current=!0,u(-1)))}return z.useEffect(()=>{const U=()=>{var S,j;const y=Qp();if(y!==x.current){if(s(),y>=0){history.scrollRestoration="manual",l.current=((S=history.state)==null?void 0:S.portfolioOrigin)??null;const H=document.querySelectorAll("#work .panel .surface")[((j=l.current)==null?void 0:j.index)??y];h.current=x.current<0?ko(H,"in"):null}else x.current>=0&&(m.current=!0,h.current=ko(null,"out"));u(y)}},M=y=>{y.key==="Escape"&&r>=0&&f()};return window.addEventListener("popstate",U),window.addEventListener("hashchange",U),window.addEventListener("keydown",M),()=>{window.removeEventListener("popstate",U),window.removeEventListener("hashchange",U),window.removeEventListener("keydown",M)}},[r]),z.useLayoutEffect(()=>{var ot;const U=x.current;x.current=r,v.current=!1;const M=h.current;if(h.current=null,r>=0){history.scrollRestoration="manual",window.scrollTo({left:0,top:0,behavior:"instant"}),(ot=document.querySelector(".project h1"))==null||ot.focus({preventScroll:!0}),Fp(M,document.querySelector(".case-cover"));return}if(!m.current)return;m.current=!1;const y=l.current,S=document.getElementById("work"),j=S.querySelectorAll(".panel")[(y==null?void 0:y.index)??U],H=j&&getComputedStyle(j.parentElement).flexDirection==="column",D=(!y&&H?j:S).getBoundingClientRect(),W=y?y.width===innerWidth?y.y:scrollY+D.top-D.height*y.offset:scrollY+D.top-parseFloat(getComputedStyle(S).scrollMarginTop);j&&(j.dataset.restoring="",j.focus({preventScroll:!0}),delete j.dataset.restoring);const V=()=>window.scrollTo({left:(y==null?void 0:y.x)??0,top:W,behavior:"instant"});V(),Fp(M,j==null?void 0:j.querySelector(".surface"));const F=requestAnimationFrame(()=>{V(),history.scrollRestoration=g.current});return()=>cancelAnimationFrame(F)},[r]),{index:r,enter:d,exit:f,choose:b,initialPanel:((C=l.current)==null?void 0:C.index)??Math.max(0,r)}}function V2(){const[s,r,u]=Qh(),l=Z2(u),h=l.index>=0,[m,v]=z.useState(A2),[x,g]=z.useState(Lm),[d,b]=z.useState(M2),f=z.useRef(!1);Yh(l.index),z.useLayoutEffect(()=>{if(Ec())return;const C=location.hash.slice(1)||document.documentElement.dataset.jump||"";if(!C)return;const U=document.getElementById(C);if(!U)return;const M=requestAnimationFrame(()=>U.scrollIntoView({behavior:"instant",block:"start"}));return()=>cancelAnimationFrame(M)},[]),R2(f);function E(C){const U=C.target.closest('a[href^="#"]');if(!U||C.defaultPrevented||C.ctrlKey||C.metaKey||C.altKey||C.shiftKey)return;const M=U.hash.slice(1);if(C.preventDefault(),h){l.exit();return}location.hash!==U.hash&&history.pushState(null,"",U.hash),L2(M),window.dispatchEvent(new Event("hashchange"))}return R.jsxs("div",{id:"portfolio",onClick:E,className:s?"en":"cn",children:[R.jsxs("header",{className:h?"mast in-project":"mast",children:[R.jsx(O2,{}),R.jsxs("div",{className:"wrap rail",children:[R.jsx("a",{href:h?"#work":"#top",className:"brand",children:"Portfolio"}),R.jsxs("nav",{"aria-label":s?"Main":"导航",children:[h&&R.jsx("a",{className:"case-back",href:"#work",children:R.jsx(Ya,{en:s,zh:"返回作品",english:"Back to work"})}),["work","creative","about","contact"].map((C,U)=>R.jsx("a",{href:"#"+C,"data-dest":C,children:R.jsx(Ya,{en:s,zh:["作品","创作","关于","联系"][U],english:["Work","Archive","About","Contact"][U]})},C)),Sc,R.jsx("button",{className:"language",type:"button",lang:s?"zh-CN":"en","aria-label":s?"中文":"EN",onClick:r,children:R.jsx(Ya,{en:!s,zh:"中文",english:"EN"})}),R.jsx(H2,{en:s,onBeforeChange:u})]})]})]}),R.jsxs("div",{className:"home-flow",hidden:h,children:[Sc,R.jsxs("main",{children:[R.jsx(j2,{en:s}),R.jsx(o2,{project:l.index,en:s,busy:f,onEnter:l.enter,initialPanel:l.initialPanel}),R.jsx(Pm,{en:s,reels:x}),R.jsx(U2,{works:m,en:s,touring:f}),R.jsxs("section",{className:"wrap about",id:"about","aria-labelledby":"about-heading",children:[R.jsx("h2",{id:"about-heading",lang:"en",children:"About me"}),R.jsx("div",{className:"portrait","aria-hidden":"true"}),R.jsx("div",{className:"bio",children:D2.map(({lang:C,paragraphs:U})=>{const M=s!==(C==="en");return R.jsx("div",{lang:C,"aria-hidden":M,children:U.map((y,S)=>R.jsx("p",{className:"turn",children:R.jsx("span",{"aria-hidden":M,children:y})},S))},C)})})]})]})]}),h&&R.jsx(l2,{index:l.index,en:s,onChoose:l.choose,onExit:l.exit},l.index),R.jsx(N2,{en:s,details:d,inProject:h}),!Ec()&&R.jsx(Vh,{})]})}zh.createRoot(document.getElementById("root")).render(R.jsx(Mh.StrictMode,{children:R.jsx(V2,{})}));export{ym as F,Mh as R,Wp as a,Ip as e,vm as i,R as j,Eo as l,Pp as o,Bi as p,z as r};
