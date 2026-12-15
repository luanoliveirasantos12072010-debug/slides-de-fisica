var P={exports:{}},o={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var W;function ot(){if(W)return o;W=1;var a=Symbol.for("react.transitional.element"),f=Symbol.for("react.portal"),y=Symbol.for("react.fragment"),_=Symbol.for("react.strict_mode"),m=Symbol.for("react.profiler"),h=Symbol.for("react.consumer"),w=Symbol.for("react.context"),R=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),A=Symbol.for("react.memo"),T=Symbol.for("react.lazy"),V=Symbol.for("react.activity"),X=Symbol.for("react.view_transition"),j=Symbol.iterator;function Q(t){return t===null||typeof t!="object"?null:(t=j&&t[j]||t["@@iterator"],typeof t=="function"?t:null)}var O={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},I=Object.assign,L={};function v(t,e,n){this.props=t,this.context=e,this.refs=L,this.updater=n||O}v.prototype.isReactComponent={},v.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")},v.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Y(){}Y.prototype=v.prototype;function $(t,e,n){this.props=t,this.context=e,this.refs=L,this.updater=n||O}var S=$.prototype=new Y;S.constructor=$,I(S,v.prototype),S.isPureReactComponent=!0;var b=Array.isArray;function N(){}var c={H:null,A:null,T:null,S:null},q=Object.prototype.hasOwnProperty;function M(t,e,n){var r=n.ref;return{$$typeof:a,type:t,key:e,ref:r!==void 0?r:null,props:n}}function J(t,e){return M(t.type,e,t.props)}function x(t){return typeof t=="object"&&t!==null&&t.$$typeof===a}function F(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var U=/\/+/g;function H(t,e){return typeof t=="object"&&t!==null&&t.key!=null?F(""+t.key):e.toString(36)}function tt(t){switch(t.status){case"fulfilled":return t.value;case"rejected":throw t.reason;default:switch(typeof t.status=="string"?t.then(N,N):(t.status="pending",t.then(function(e){t.status==="pending"&&(t.status="fulfilled",t.value=e)},function(e){t.status==="pending"&&(t.status="rejected",t.reason=e)})),t.status){case"fulfilled":return t.value;case"rejected":throw t.reason}}throw t}function E(t,e,n,r,u){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var i=!1;if(t===null)i=!0;else switch(s){case"bigint":case"string":case"number":i=!0;break;case"object":switch(t.$$typeof){case a:case f:i=!0;break;case T:return i=t._init,E(i(t._payload),e,n,r,u)}}if(i)return u=u(t),i=r===""?"."+H(t,0):r,b(u)?(n="",i!=null&&(n=i.replace(U,"$&/")+"/"),E(u,e,n,"",function(rt){return rt})):u!=null&&(x(u)&&(u=J(u,n+(u.key==null||t&&t.key===u.key?"":(""+u.key).replace(U,"$&/")+"/")+i)),e.push(u)),1;i=0;var d=r===""?".":r+":";if(b(t))for(var l=0;l<t.length;l++)r=t[l],s=d+H(r,l),i+=E(r,e,n,s,u);else if(l=Q(t),typeof l=="function")for(t=l.call(t),l=0;!(r=t.next()).done;)r=r.value,s=d+H(r,l++),i+=E(r,e,n,s,u);else if(s==="object"){if(typeof t.then=="function")return E(tt(t),e,n,r,u);throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.")}return i}function k(t,e,n){if(t==null)return t;var r=[],u=0;return E(t,r,"","",function(s){return e.call(n,s,u++)}),r}function et(t){if(t._status===-1){var e=t._result,n=e();n.then(function(r){(t._status===0||t._status===-1)&&(t._status=1,t._result=r,n.status===void 0&&(n.status="fulfilled",n.value=r))},function(r){(t._status===0||t._status===-1)&&(t._status=2,t._result=r,n.status===void 0&&(n.status="rejected",n.reason=r))}),t._status===-1&&(t._status=0,t._result=n)}if(t._status===1)return t._result.default;throw t._result}var z=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)};function D(t){var e=c.T,n={};n.types=e!==null?e.types:null,c.T=n;try{var r=t(),u=c.S;u!==null&&u(n,r),typeof r=="object"&&r!==null&&typeof r.then=="function"&&r.then(N,z)}catch(s){z(s)}finally{e!==null&&n.types!==null&&(e.types=n.types),c.T=e}}function G(t){var e=c.T;if(e!==null){var n=e.types;n===null?e.types=[t]:n.indexOf(t)===-1&&n.push(t)}else D(G.bind(null,t))}var nt={map:k,forEach:function(t,e,n){k(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return k(t,function(){e++}),e},toArray:function(t){return k(t,function(e){return e})||[]},only:function(t){if(!x(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};return o.Activity=V,o.Children=nt,o.Component=v,o.Fragment=y,o.Profiler=m,o.PureComponent=$,o.StrictMode=_,o.Suspense=g,o.ViewTransition=X,o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=c,o.__COMPILER_RUNTIME={__proto__:null,c:function(t){return c.H.useMemoCache(t)}},o.addTransitionType=G,o.cache=function(t){return function(){return t.apply(null,arguments)}},o.cacheSignal=function(){return null},o.cloneElement=function(t,e,n){if(t==null)throw Error("The argument must be a React element, but you passed "+t+".");var r=I({},t.props),u=t.key;if(e!=null)for(s in e.key!==void 0&&(u=""+e.key),e)!q.call(e,s)||s==="key"||s==="__self"||s==="__source"||s==="ref"&&e.ref===void 0||(r[s]=e[s]);var s=arguments.length-2;if(s===1)r.children=n;else if(1<s){for(var i=Array(s),d=0;d<s;d++)i[d]=arguments[d+2];r.children=i}return M(t.type,u,r)},o.createContext=function(t){return t={$$typeof:w,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null},t.Provider=t,t.Consumer={$$typeof:h,_context:t},t},o.createElement=function(t,e,n){var r,u={},s=null;if(e!=null)for(r in e.key!==void 0&&(s=""+e.key),e)q.call(e,r)&&r!=="key"&&r!=="__self"&&r!=="__source"&&(u[r]=e[r]);var i=arguments.length-2;if(i===1)u.children=n;else if(1<i){for(var d=Array(i),l=0;l<i;l++)d[l]=arguments[l+2];u.children=d}if(t&&t.defaultProps)for(r in i=t.defaultProps,i)u[r]===void 0&&(u[r]=i[r]);return M(t,s,u)},o.createRef=function(){return{current:null}},o.forwardRef=function(t){return{$$typeof:R,render:t}},o.isValidElement=x,o.lazy=function(t){return{$$typeof:T,_payload:{_status:-1,_result:t},_init:et}},o.memo=function(t,e){return{$$typeof:A,type:t,compare:e===void 0?null:e}},o.startTransition=D,o.unstable_useCacheRefresh=function(){return c.H.useCacheRefresh()},o.use=function(t){return c.H.use(t)},o.useActionState=function(t,e,n){return c.H.useActionState(t,e,n)},o.useCallback=function(t,e){return c.H.useCallback(t,e)},o.useContext=function(t){return c.H.useContext(t)},o.useDebugValue=function(){},o.useDeferredValue=function(t,e){return c.H.useDeferredValue(t,e)},o.useEffect=function(t,e){return c.H.useEffect(t,e)},o.useEffectEvent=function(t){return c.H.useEffectEvent(t)},o.useId=function(){return c.H.useId()},o.useImperativeHandle=function(t,e,n){return c.H.useImperativeHandle(t,e,n)},o.useInsertionEffect=function(t,e){return c.H.useInsertionEffect(t,e)},o.useLayoutEffect=function(t,e){return c.H.useLayoutEffect(t,e)},o.useMemo=function(t,e){return c.H.useMemo(t,e)},o.useOptimistic=function(t,e){return c.H.useOptimistic(t,e)},o.useReducer=function(t,e,n){return c.H.useReducer(t,e,n)},o.useRef=function(t){return c.H.useRef(t)},o.useState=function(t){return c.H.useState(t)},o.useSyncExternalStore=function(t,e,n){return c.H.useSyncExternalStore(t,e,n)},o.useTransition=function(){return c.H.useTransition()},o.version="19.3.0",o}var Z;function ut(){return Z||(Z=1,P.exports=ot()),P.exports}var C=ut();/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const st=a=>a.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),ct=a=>a.replace(/^([A-Z])|[\s-_]+(\w)/g,(f,y,_)=>_?_.toUpperCase():y.toLowerCase()),B=a=>{const f=ct(a);return f.charAt(0).toUpperCase()+f.slice(1)},K=(...a)=>a.filter((f,y,_)=>!!f&&f.trim()!==""&&_.indexOf(f)===y).join(" ").trim(),it=a=>{for(const f in a)if(f.startsWith("aria-")||f==="role"||f==="title")return!0};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var at={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ft=C.forwardRef(({color:a="currentColor",size:f=24,strokeWidth:y=2,absoluteStrokeWidth:_,className:m="",children:h,iconNode:w,...R},g)=>C.createElement("svg",{ref:g,...at,width:f,height:f,stroke:a,strokeWidth:_?Number(y)*24/Number(f):y,className:K("lucide",m),...!h&&!it(R)&&{"aria-hidden":"true"},...R},[...w.map(([A,T])=>C.createElement(A,T)),...Array.isArray(h)?h:[h]]));/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const p=(a,f)=>{const y=C.forwardRef(({className:_,...m},h)=>C.createElement(ft,{ref:h,iconNode:f,className:K(`lucide-${st(B(a))}`,`lucide-${a}`,_),...m}));return y.displayName=B(a),y};/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pt=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],St=p("arrow-left",pt);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lt=[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]],Nt=p("arrow-right",lt);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yt=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],Mt=p("award",yt);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _t=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],xt=p("check",_t);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dt=[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]],Ht=p("chevron-down",dt);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ht=[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]],Pt=p("chevron-up",ht);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vt=[["path",{d:"M12 6v6l4 2",key:"mmk7yg"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]],jt=p("clock",vt);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Et=[["path",{d:"M12 15V3",key:"m9g1x1"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["path",{d:"m7 10 5 5 5-5",key:"brsn70"}]],Ot=p("download",Et);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mt=[["rect",{x:"3",y:"8",width:"18",height:"4",rx:"1",key:"bkv52"}],["path",{d:"M12 8v13",key:"1c76mn"}],["path",{d:"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7",key:"6wjy6b"}],["path",{d:"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5",key:"1ihvrl"}]],It=p("gift",mt);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ct=[["path",{d:"M6 16c5 0 7-8 12-8a4 4 0 0 1 0 8c-5 0-7-8-12-8a4 4 0 1 0 0 8",key:"18ogeb"}]],Lt=p("infinity",Ct);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Rt=[["path",{d:"M22 17a2 2 0 0 1-2 2H6.828a2 2 0 0 0-1.414.586l-2.202 2.202A.71.71 0 0 1 2 21.286V5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2z",key:"18887p"}]],Yt=p("message-square",Rt);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Tt=[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]],bt=p("printer",Tt);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kt=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],qt=p("shield-check",kt);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wt=[["circle",{cx:"8",cy:"21",r:"1",key:"jimo8o"}],["circle",{cx:"19",cy:"21",r:"1",key:"13723u"}],["path",{d:"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12",key:"9zh506"}]],Ut=p("shopping-cart",wt);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gt=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],zt=p("star",gt);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const At=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Dt=p("x",At);/**
 * @license lucide-react v0.546.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $t=[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]],Gt=p("zap",$t);export{St as A,xt as C,Ot as D,It as G,Lt as I,Yt as M,bt as P,zt as S,Dt as X,Gt as Z,C as a,Nt as b,Mt as c,qt as d,jt as e,Pt as f,Ht as g,Ut as h,ut as r};
