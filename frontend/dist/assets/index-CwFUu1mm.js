(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))s(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const c of l.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function Gx(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Ad={exports:{}},mo={},Cd={exports:{}},Tt={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var h0;function J_(){if(h0)return Tt;h0=1;var i=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),c=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),p=Symbol.for("react.memo"),x=Symbol.for("react.lazy"),v=Symbol.iterator;function g(D){return D===null||typeof D!="object"?null:(D=v&&D[v]||D["@@iterator"],typeof D=="function"?D:null)}var S={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,E={};function b(D,Y,Se){this.props=D,this.context=Y,this.refs=E,this.updater=Se||S}b.prototype.isReactComponent={},b.prototype.setState=function(D,Y){if(typeof D!="object"&&typeof D!="function"&&D!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,D,Y,"setState")},b.prototype.forceUpdate=function(D){this.updater.enqueueForceUpdate(this,D,"forceUpdate")};function y(){}y.prototype=b.prototype;function P(D,Y,Se){this.props=D,this.context=Y,this.refs=E,this.updater=Se||S}var R=P.prototype=new y;R.constructor=P,M(R,b.prototype),R.isPureReactComponent=!0;var A=Array.isArray,I=Object.prototype.hasOwnProperty,L={current:null},k={key:!0,ref:!0,__self:!0,__source:!0};function T(D,Y,Se){var Re,Ve={},J=null,xe=null;if(Y!=null)for(Re in Y.ref!==void 0&&(xe=Y.ref),Y.key!==void 0&&(J=""+Y.key),Y)I.call(Y,Re)&&!k.hasOwnProperty(Re)&&(Ve[Re]=Y[Re]);var pe=arguments.length-2;if(pe===1)Ve.children=Se;else if(1<pe){for(var Fe=Array(pe),qe=0;qe<pe;qe++)Fe[qe]=arguments[qe+2];Ve.children=Fe}if(D&&D.defaultProps)for(Re in pe=D.defaultProps,pe)Ve[Re]===void 0&&(Ve[Re]=pe[Re]);return{$$typeof:i,type:D,key:J,ref:xe,props:Ve,_owner:L.current}}function U(D,Y){return{$$typeof:i,type:D.type,key:Y,ref:D.ref,props:D.props,_owner:D._owner}}function z(D){return typeof D=="object"&&D!==null&&D.$$typeof===i}function j(D){var Y={"=":"=0",":":"=2"};return"$"+D.replace(/[=:]/g,function(Se){return Y[Se]})}var Z=/\/+/g;function fe(D,Y){return typeof D=="object"&&D!==null&&D.key!=null?j(""+D.key):Y.toString(36)}function ne(D,Y,Se,Re,Ve){var J=typeof D;(J==="undefined"||J==="boolean")&&(D=null);var xe=!1;if(D===null)xe=!0;else switch(J){case"string":case"number":xe=!0;break;case"object":switch(D.$$typeof){case i:case e:xe=!0}}if(xe)return xe=D,Ve=Ve(xe),D=Re===""?"."+fe(xe,0):Re,A(Ve)?(Se="",D!=null&&(Se=D.replace(Z,"$&/")+"/"),ne(Ve,Y,Se,"",function(qe){return qe})):Ve!=null&&(z(Ve)&&(Ve=U(Ve,Se+(!Ve.key||xe&&xe.key===Ve.key?"":(""+Ve.key).replace(Z,"$&/")+"/")+D)),Y.push(Ve)),1;if(xe=0,Re=Re===""?".":Re+":",A(D))for(var pe=0;pe<D.length;pe++){J=D[pe];var Fe=Re+fe(J,pe);xe+=ne(J,Y,Se,Fe,Ve)}else if(Fe=g(D),typeof Fe=="function")for(D=Fe.call(D),pe=0;!(J=D.next()).done;)J=J.value,Fe=Re+fe(J,pe++),xe+=ne(J,Y,Se,Fe,Ve);else if(J==="object")throw Y=String(D),Error("Objects are not valid as a React child (found: "+(Y==="[object Object]"?"object with keys {"+Object.keys(D).join(", ")+"}":Y)+"). If you meant to render a collection of children, use an array instead.");return xe}function B(D,Y,Se){if(D==null)return D;var Re=[],Ve=0;return ne(D,Re,"","",function(J){return Y.call(Se,J,Ve++)}),Re}function ie(D){if(D._status===-1){var Y=D._result;Y=Y(),Y.then(function(Se){(D._status===0||D._status===-1)&&(D._status=1,D._result=Se)},function(Se){(D._status===0||D._status===-1)&&(D._status=2,D._result=Se)}),D._status===-1&&(D._status=0,D._result=Y)}if(D._status===1)return D._result.default;throw D._result}var X={current:null},W={transition:null},le={ReactCurrentDispatcher:X,ReactCurrentBatchConfig:W,ReactCurrentOwner:L};function q(){throw Error("act(...) is not supported in production builds of React.")}return Tt.Children={map:B,forEach:function(D,Y,Se){B(D,function(){Y.apply(this,arguments)},Se)},count:function(D){var Y=0;return B(D,function(){Y++}),Y},toArray:function(D){return B(D,function(Y){return Y})||[]},only:function(D){if(!z(D))throw Error("React.Children.only expected to receive a single React element child.");return D}},Tt.Component=b,Tt.Fragment=t,Tt.Profiler=a,Tt.PureComponent=P,Tt.StrictMode=s,Tt.Suspense=h,Tt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=le,Tt.act=q,Tt.cloneElement=function(D,Y,Se){if(D==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+D+".");var Re=M({},D.props),Ve=D.key,J=D.ref,xe=D._owner;if(Y!=null){if(Y.ref!==void 0&&(J=Y.ref,xe=L.current),Y.key!==void 0&&(Ve=""+Y.key),D.type&&D.type.defaultProps)var pe=D.type.defaultProps;for(Fe in Y)I.call(Y,Fe)&&!k.hasOwnProperty(Fe)&&(Re[Fe]=Y[Fe]===void 0&&pe!==void 0?pe[Fe]:Y[Fe])}var Fe=arguments.length-2;if(Fe===1)Re.children=Se;else if(1<Fe){pe=Array(Fe);for(var qe=0;qe<Fe;qe++)pe[qe]=arguments[qe+2];Re.children=pe}return{$$typeof:i,type:D.type,key:Ve,ref:J,props:Re,_owner:xe}},Tt.createContext=function(D){return D={$$typeof:c,_currentValue:D,_currentValue2:D,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},D.Provider={$$typeof:l,_context:D},D.Consumer=D},Tt.createElement=T,Tt.createFactory=function(D){var Y=T.bind(null,D);return Y.type=D,Y},Tt.createRef=function(){return{current:null}},Tt.forwardRef=function(D){return{$$typeof:f,render:D}},Tt.isValidElement=z,Tt.lazy=function(D){return{$$typeof:x,_payload:{_status:-1,_result:D},_init:ie}},Tt.memo=function(D,Y){return{$$typeof:p,type:D,compare:Y===void 0?null:Y}},Tt.startTransition=function(D){var Y=W.transition;W.transition={};try{D()}finally{W.transition=Y}},Tt.unstable_act=q,Tt.useCallback=function(D,Y){return X.current.useCallback(D,Y)},Tt.useContext=function(D){return X.current.useContext(D)},Tt.useDebugValue=function(){},Tt.useDeferredValue=function(D){return X.current.useDeferredValue(D)},Tt.useEffect=function(D,Y){return X.current.useEffect(D,Y)},Tt.useId=function(){return X.current.useId()},Tt.useImperativeHandle=function(D,Y,Se){return X.current.useImperativeHandle(D,Y,Se)},Tt.useInsertionEffect=function(D,Y){return X.current.useInsertionEffect(D,Y)},Tt.useLayoutEffect=function(D,Y){return X.current.useLayoutEffect(D,Y)},Tt.useMemo=function(D,Y){return X.current.useMemo(D,Y)},Tt.useReducer=function(D,Y,Se){return X.current.useReducer(D,Y,Se)},Tt.useRef=function(D){return X.current.useRef(D)},Tt.useState=function(D){return X.current.useState(D)},Tt.useSyncExternalStore=function(D,Y,Se){return X.current.useSyncExternalStore(D,Y,Se)},Tt.useTransition=function(){return X.current.useTransition()},Tt.version="18.3.1",Tt}var p0;function xh(){return p0||(p0=1,Cd.exports=J_()),Cd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m0;function Q_(){if(m0)return mo;m0=1;var i=xh(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,a=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function c(f,h,p){var x,v={},g=null,S=null;p!==void 0&&(g=""+p),h.key!==void 0&&(g=""+h.key),h.ref!==void 0&&(S=h.ref);for(x in h)s.call(h,x)&&!l.hasOwnProperty(x)&&(v[x]=h[x]);if(f&&f.defaultProps)for(x in h=f.defaultProps,h)v[x]===void 0&&(v[x]=h[x]);return{$$typeof:e,type:f,key:g,ref:S,props:v,_owner:a.current}}return mo.Fragment=t,mo.jsx=c,mo.jsxs=c,mo}var x0;function ey(){return x0||(x0=1,Ad.exports=Q_()),Ad.exports}var d=ey(),we=xh();const ty=Gx(we);var Wl={},Rd={exports:{}},Jn={},Nd={exports:{}},Pd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var g0;function ny(){return g0||(g0=1,(function(i){function e(W,le){var q=W.length;W.push(le);e:for(;0<q;){var D=q-1>>>1,Y=W[D];if(0<a(Y,le))W[D]=le,W[q]=Y,q=D;else break e}}function t(W){return W.length===0?null:W[0]}function s(W){if(W.length===0)return null;var le=W[0],q=W.pop();if(q!==le){W[0]=q;e:for(var D=0,Y=W.length,Se=Y>>>1;D<Se;){var Re=2*(D+1)-1,Ve=W[Re],J=Re+1,xe=W[J];if(0>a(Ve,q))J<Y&&0>a(xe,Ve)?(W[D]=xe,W[J]=q,D=J):(W[D]=Ve,W[Re]=q,D=Re);else if(J<Y&&0>a(xe,q))W[D]=xe,W[J]=q,D=J;else break e}}return le}function a(W,le){var q=W.sortIndex-le.sortIndex;return q!==0?q:W.id-le.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;i.unstable_now=function(){return l.now()}}else{var c=Date,f=c.now();i.unstable_now=function(){return c.now()-f}}var h=[],p=[],x=1,v=null,g=3,S=!1,M=!1,E=!1,b=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function R(W){for(var le=t(p);le!==null;){if(le.callback===null)s(p);else if(le.startTime<=W)s(p),le.sortIndex=le.expirationTime,e(h,le);else break;le=t(p)}}function A(W){if(E=!1,R(W),!M)if(t(h)!==null)M=!0,ie(I);else{var le=t(p);le!==null&&X(A,le.startTime-W)}}function I(W,le){M=!1,E&&(E=!1,y(T),T=-1),S=!0;var q=g;try{for(R(le),v=t(h);v!==null&&(!(v.expirationTime>le)||W&&!j());){var D=v.callback;if(typeof D=="function"){v.callback=null,g=v.priorityLevel;var Y=D(v.expirationTime<=le);le=i.unstable_now(),typeof Y=="function"?v.callback=Y:v===t(h)&&s(h),R(le)}else s(h);v=t(h)}if(v!==null)var Se=!0;else{var Re=t(p);Re!==null&&X(A,Re.startTime-le),Se=!1}return Se}finally{v=null,g=q,S=!1}}var L=!1,k=null,T=-1,U=5,z=-1;function j(){return!(i.unstable_now()-z<U)}function Z(){if(k!==null){var W=i.unstable_now();z=W;var le=!0;try{le=k(!0,W)}finally{le?fe():(L=!1,k=null)}}else L=!1}var fe;if(typeof P=="function")fe=function(){P(Z)};else if(typeof MessageChannel<"u"){var ne=new MessageChannel,B=ne.port2;ne.port1.onmessage=Z,fe=function(){B.postMessage(null)}}else fe=function(){b(Z,0)};function ie(W){k=W,L||(L=!0,fe())}function X(W,le){T=b(function(){W(i.unstable_now())},le)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(W){W.callback=null},i.unstable_continueExecution=function(){M||S||(M=!0,ie(I))},i.unstable_forceFrameRate=function(W){0>W||125<W?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<W?Math.floor(1e3/W):5},i.unstable_getCurrentPriorityLevel=function(){return g},i.unstable_getFirstCallbackNode=function(){return t(h)},i.unstable_next=function(W){switch(g){case 1:case 2:case 3:var le=3;break;default:le=g}var q=g;g=le;try{return W()}finally{g=q}},i.unstable_pauseExecution=function(){},i.unstable_requestPaint=function(){},i.unstable_runWithPriority=function(W,le){switch(W){case 1:case 2:case 3:case 4:case 5:break;default:W=3}var q=g;g=W;try{return le()}finally{g=q}},i.unstable_scheduleCallback=function(W,le,q){var D=i.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?D+q:D):q=D,W){case 1:var Y=-1;break;case 2:Y=250;break;case 5:Y=1073741823;break;case 4:Y=1e4;break;default:Y=5e3}return Y=q+Y,W={id:x++,callback:le,priorityLevel:W,startTime:q,expirationTime:Y,sortIndex:-1},q>D?(W.sortIndex=q,e(p,W),t(h)===null&&W===t(p)&&(E?(y(T),T=-1):E=!0,X(A,q-D))):(W.sortIndex=Y,e(h,W),M||S||(M=!0,ie(I))),W},i.unstable_shouldYield=j,i.unstable_wrapCallback=function(W){var le=g;return function(){var q=g;g=le;try{return W.apply(this,arguments)}finally{g=q}}}})(Pd)),Pd}var v0;function iy(){return v0||(v0=1,Nd.exports=ny()),Nd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _0;function ry(){if(_0)return Jn;_0=1;var i=xh(),e=iy();function t(n){for(var r="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)r+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+r+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,a={};function l(n,r){c(n,r),c(n+"Capture",r)}function c(n,r){for(a[n]=r,n=0;n<r.length;n++)s.add(r[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,p=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,x={},v={};function g(n){return h.call(v,n)?!0:h.call(x,n)?!1:p.test(n)?v[n]=!0:(x[n]=!0,!1)}function S(n,r,o,u){if(o!==null&&o.type===0)return!1;switch(typeof r){case"function":case"symbol":return!0;case"boolean":return u?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function M(n,r,o,u){if(r===null||typeof r>"u"||S(n,r,o,u))return!0;if(u)return!1;if(o!==null)switch(o.type){case 3:return!r;case 4:return r===!1;case 5:return isNaN(r);case 6:return isNaN(r)||1>r}return!1}function E(n,r,o,u,m,_,C){this.acceptsBooleans=r===2||r===3||r===4,this.attributeName=u,this.attributeNamespace=m,this.mustUseProperty=o,this.propertyName=n,this.type=r,this.sanitizeURL=_,this.removeEmptyString=C}var b={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){b[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var r=n[0];b[r]=new E(r,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){b[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){b[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){b[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){b[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){b[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){b[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){b[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var r=n.replace(y,P);b[r]=new E(r,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var r=n.replace(y,P);b[r]=new E(r,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var r=n.replace(y,P);b[r]=new E(r,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){b[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),b.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){b[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function R(n,r,o,u){var m=b.hasOwnProperty(r)?b[r]:null;(m!==null?m.type!==0:u||!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(M(r,o,m,u)&&(o=null),u||m===null?g(r)&&(o===null?n.removeAttribute(r):n.setAttribute(r,""+o)):m.mustUseProperty?n[m.propertyName]=o===null?m.type===3?!1:"":o:(r=m.attributeName,u=m.attributeNamespace,o===null?n.removeAttribute(r):(m=m.type,o=m===3||m===4&&o===!0?"":""+o,u?n.setAttributeNS(u,r,o):n.setAttribute(r,o))))}var A=i.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,I=Symbol.for("react.element"),L=Symbol.for("react.portal"),k=Symbol.for("react.fragment"),T=Symbol.for("react.strict_mode"),U=Symbol.for("react.profiler"),z=Symbol.for("react.provider"),j=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),fe=Symbol.for("react.suspense"),ne=Symbol.for("react.suspense_list"),B=Symbol.for("react.memo"),ie=Symbol.for("react.lazy"),X=Symbol.for("react.offscreen"),W=Symbol.iterator;function le(n){return n===null||typeof n!="object"?null:(n=W&&n[W]||n["@@iterator"],typeof n=="function"?n:null)}var q=Object.assign,D;function Y(n){if(D===void 0)try{throw Error()}catch(o){var r=o.stack.trim().match(/\n( *(at )?)/);D=r&&r[1]||""}return`
`+D+n}var Se=!1;function Re(n,r){if(!n||Se)return"";Se=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(r)if(r=function(){throw Error()},Object.defineProperty(r.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(r,[])}catch(de){var u=de}Reflect.construct(n,[],r)}else{try{r.call()}catch(de){u=de}n.call(r.prototype)}else{try{throw Error()}catch(de){u=de}n()}}catch(de){if(de&&u&&typeof de.stack=="string"){for(var m=de.stack.split(`
`),_=u.stack.split(`
`),C=m.length-1,O=_.length-1;1<=C&&0<=O&&m[C]!==_[O];)O--;for(;1<=C&&0<=O;C--,O--)if(m[C]!==_[O]){if(C!==1||O!==1)do if(C--,O--,0>O||m[C]!==_[O]){var V=`
`+m[C].replace(" at new "," at ");return n.displayName&&V.includes("<anonymous>")&&(V=V.replace("<anonymous>",n.displayName)),V}while(1<=C&&0<=O);break}}}finally{Se=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?Y(n):""}function Ve(n){switch(n.tag){case 5:return Y(n.type);case 16:return Y("Lazy");case 13:return Y("Suspense");case 19:return Y("SuspenseList");case 0:case 2:case 15:return n=Re(n.type,!1),n;case 11:return n=Re(n.type.render,!1),n;case 1:return n=Re(n.type,!0),n;default:return""}}function J(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case k:return"Fragment";case L:return"Portal";case U:return"Profiler";case T:return"StrictMode";case fe:return"Suspense";case ne:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case j:return(n.displayName||"Context")+".Consumer";case z:return(n._context.displayName||"Context")+".Provider";case Z:var r=n.render;return n=n.displayName,n||(n=r.displayName||r.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case B:return r=n.displayName||null,r!==null?r:J(n.type)||"Memo";case ie:r=n._payload,n=n._init;try{return J(n(r))}catch{}}return null}function xe(n){var r=n.type;switch(n.tag){case 24:return"Cache";case 9:return(r.displayName||"Context")+".Consumer";case 10:return(r._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=r.render,n=n.displayName||n.name||"",r.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return r;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return J(r);case 8:return r===T?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof r=="function")return r.displayName||r.name||null;if(typeof r=="string")return r}return null}function pe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function Fe(n){var r=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(r==="checkbox"||r==="radio")}function qe(n){var r=Fe(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,r),u=""+n[r];if(!n.hasOwnProperty(r)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var m=o.get,_=o.set;return Object.defineProperty(n,r,{configurable:!0,get:function(){return m.call(this)},set:function(C){u=""+C,_.call(this,C)}}),Object.defineProperty(n,r,{enumerable:o.enumerable}),{getValue:function(){return u},setValue:function(C){u=""+C},stopTracking:function(){n._valueTracker=null,delete n[r]}}}}function Ae(n){n._valueTracker||(n._valueTracker=qe(n))}function at(n){if(!n)return!1;var r=n._valueTracker;if(!r)return!0;var o=r.getValue(),u="";return n&&(u=Fe(n)?n.checked?"true":"false":n.value),n=u,n!==o?(r.setValue(n),!0):!1}function tt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function dt(n,r){var o=r.checked;return q({},r,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function ot(n,r){var o=r.defaultValue==null?"":r.defaultValue,u=r.checked!=null?r.checked:r.defaultChecked;o=pe(r.value!=null?r.value:o),n._wrapperState={initialChecked:u,initialValue:o,controlled:r.type==="checkbox"||r.type==="radio"?r.checked!=null:r.value!=null}}function Ce(n,r){r=r.checked,r!=null&&R(n,"checked",r,!1)}function mt(n,r){Ce(n,r);var o=pe(r.value),u=r.type;if(o!=null)u==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(u==="submit"||u==="reset"){n.removeAttribute("value");return}r.hasOwnProperty("value")?Et(n,r.type,o):r.hasOwnProperty("defaultValue")&&Et(n,r.type,pe(r.defaultValue)),r.checked==null&&r.defaultChecked!=null&&(n.defaultChecked=!!r.defaultChecked)}function _t(n,r,o){if(r.hasOwnProperty("value")||r.hasOwnProperty("defaultValue")){var u=r.type;if(!(u!=="submit"&&u!=="reset"||r.value!==void 0&&r.value!==null))return;r=""+n._wrapperState.initialValue,o||r===n.value||(n.value=r),n.defaultValue=r}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Et(n,r,o){(r!=="number"||tt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Rt=Array.isArray;function yt(n,r,o,u){if(n=n.options,r){r={};for(var m=0;m<o.length;m++)r["$"+o[m]]=!0;for(o=0;o<n.length;o++)m=r.hasOwnProperty("$"+n[o].value),n[o].selected!==m&&(n[o].selected=m),m&&u&&(n[o].defaultSelected=!0)}else{for(o=""+pe(o),r=null,m=0;m<n.length;m++){if(n[m].value===o){n[m].selected=!0,u&&(n[m].defaultSelected=!0);return}r!==null||n[m].disabled||(r=n[m])}r!==null&&(r.selected=!0)}}function Nt(n,r){if(r.dangerouslySetInnerHTML!=null)throw Error(t(91));return q({},r,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function K(n,r){var o=r.value;if(o==null){if(o=r.children,r=r.defaultValue,o!=null){if(r!=null)throw Error(t(92));if(Rt(o)){if(1<o.length)throw Error(t(93));o=o[0]}r=o}r==null&&(r=""),o=r}n._wrapperState={initialValue:pe(o)}}function yn(n,r){var o=pe(r.value),u=pe(r.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),r.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),u!=null&&(n.defaultValue=""+u)}function Ut(n){var r=n.textContent;r===n._wrapperState.initialValue&&r!==""&&r!==null&&(n.value=r)}function F(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function w(n,r){return n==null||n==="http://www.w3.org/1999/xhtml"?F(r):n==="http://www.w3.org/2000/svg"&&r==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ee,ce=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(r,o,u,m){MSApp.execUnsafeLocalFunction(function(){return n(r,o,u,m)})}:n})(function(n,r){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=r;else{for(ee=ee||document.createElement("div"),ee.innerHTML="<svg>"+r.valueOf().toString()+"</svg>",r=ee.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;r.firstChild;)n.appendChild(r.firstChild)}});function he(n,r){if(r){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=r;return}}n.textContent=r}var Ee={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ie=["Webkit","ms","Moz","O"];Object.keys(Ee).forEach(function(n){Ie.forEach(function(r){r=r+n.charAt(0).toUpperCase()+n.substring(1),Ee[r]=Ee[n]})});function me(n,r,o){return r==null||typeof r=="boolean"||r===""?"":o||typeof r!="number"||r===0||Ee.hasOwnProperty(n)&&Ee[n]?(""+r).trim():r+"px"}function ve(n,r){n=n.style;for(var o in r)if(r.hasOwnProperty(o)){var u=o.indexOf("--")===0,m=me(o,r[o],u);o==="float"&&(o="cssFloat"),u?n.setProperty(o,m):n[o]=m}}var ke=q({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Qe(n,r){if(r){if(ke[n]&&(r.children!=null||r.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(r.dangerouslySetInnerHTML!=null){if(r.children!=null)throw Error(t(60));if(typeof r.dangerouslySetInnerHTML!="object"||!("__html"in r.dangerouslySetInnerHTML))throw Error(t(61))}if(r.style!=null&&typeof r.style!="object")throw Error(t(62))}}function Oe(n,r){if(n.indexOf("-")===-1)return typeof r.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var De=null;function rt(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var st=null,ft=null,H=null;function Le(n){if(n=Qa(n)){if(typeof st!="function")throw Error(t(280));var r=n.stateNode;r&&(r=al(r),st(n.stateNode,n.type,r))}}function ge(n){ft?H?H.push(n):H=[n]:ft=n}function Ue(){if(ft){var n=ft,r=H;if(H=ft=null,Le(n),r)for(n=0;n<r.length;n++)Le(r[n])}}function Be(n,r){return n(r)}function _e(){}var Ke=!1;function $e(n,r,o){if(Ke)return n(r,o);Ke=!0;try{return Be(n,r,o)}finally{Ke=!1,(ft!==null||H!==null)&&(_e(),Ue())}}function Ht(n,r){var o=n.stateNode;if(o===null)return null;var u=al(o);if(u===null)return null;o=u[r];e:switch(r){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(u=!u.disabled)||(n=n.type,u=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!u;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,r,typeof o));return o}var kt=!1;if(f)try{var Cn={};Object.defineProperty(Cn,"passive",{get:function(){kt=!0}}),window.addEventListener("test",Cn,Cn),window.removeEventListener("test",Cn,Cn)}catch{kt=!1}function di(n,r,o,u,m,_,C,O,V){var de=Array.prototype.slice.call(arguments,3);try{r.apply(o,de)}catch(be){this.onError(be)}}var Yr=!1,Is=null,Kr=!1,Zr=null,Kc={onError:function(n){Yr=!0,Is=n}};function Vo(n,r,o,u,m,_,C,O,V){Yr=!1,Is=null,di.apply(Kc,arguments)}function Ho(n,r,o,u,m,_,C,O,V){if(Vo.apply(this,arguments),Yr){if(Yr){var de=Is;Yr=!1,Is=null}else throw Error(t(198));Kr||(Kr=!0,Zr=de)}}function zn(n){var r=n,o=n;if(n.alternate)for(;r.return;)r=r.return;else{n=r;do r=n,(r.flags&4098)!==0&&(o=r.return),n=r.return;while(n)}return r.tag===3?o:null}function Us(n){if(n.tag===13){var r=n.memoizedState;if(r===null&&(n=n.alternate,n!==null&&(r=n.memoizedState)),r!==null)return r.dehydrated}return null}function Da(n){if(zn(n)!==n)throw Error(t(188))}function Go(n){var r=n.alternate;if(!r){if(r=zn(n),r===null)throw Error(t(188));return r!==n?null:n}for(var o=n,u=r;;){var m=o.return;if(m===null)break;var _=m.alternate;if(_===null){if(u=m.return,u!==null){o=u;continue}break}if(m.child===_.child){for(_=m.child;_;){if(_===o)return Da(m),n;if(_===u)return Da(m),r;_=_.sibling}throw Error(t(188))}if(o.return!==u.return)o=m,u=_;else{for(var C=!1,O=m.child;O;){if(O===o){C=!0,o=m,u=_;break}if(O===u){C=!0,u=m,o=_;break}O=O.sibling}if(!C){for(O=_.child;O;){if(O===o){C=!0,o=_,u=m;break}if(O===u){C=!0,u=_,o=m;break}O=O.sibling}if(!C)throw Error(t(189))}}if(o.alternate!==u)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:r}function Jr(n){return n=Go(n),n!==null?Ia(n):null}function Ia(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var r=Ia(n);if(r!==null)return r;n=n.sibling}return null}var Qr=e.unstable_scheduleCallback,Ua=e.unstable_cancelCallback,Wo=e.unstable_shouldYield,Zc=e.unstable_requestPaint,Qt=e.unstable_now,Jc=e.unstable_getCurrentPriorityLevel,Fa=e.unstable_ImmediatePriority,N=e.unstable_UserBlockingPriority,Q=e.unstable_NormalPriority,ue=e.unstable_LowPriority,ae=e.unstable_IdlePriority,se=null,Pe=null;function We(n){if(Pe&&typeof Pe.onCommitFiberRoot=="function")try{Pe.onCommitFiberRoot(se,n,void 0,(n.current.flags&128)===128)}catch{}}var Ne=Math.clz32?Math.clz32:xt,Ze=Math.log,it=Math.LN2;function xt(n){return n>>>=0,n===0?32:31-(Ze(n)/it|0)|0}var gt=64,et=4194304;function Pt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Gt(n,r){var o=n.pendingLanes;if(o===0)return 0;var u=0,m=n.suspendedLanes,_=n.pingedLanes,C=o&268435455;if(C!==0){var O=C&~m;O!==0?u=Pt(O):(_&=C,_!==0&&(u=Pt(_)))}else C=o&~m,C!==0?u=Pt(C):_!==0&&(u=Pt(_));if(u===0)return 0;if(r!==0&&r!==u&&(r&m)===0&&(m=u&-u,_=r&-r,m>=_||m===16&&(_&4194240)!==0))return r;if((u&4)!==0&&(u|=o&16),r=n.entangledLanes,r!==0)for(n=n.entanglements,r&=u;0<r;)o=31-Ne(r),m=1<<o,u|=n[o],r&=~m;return u}function Zt(n,r){switch(n){case 1:case 2:case 4:return r+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return r+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Bt(n,r){for(var o=n.suspendedLanes,u=n.pingedLanes,m=n.expirationTimes,_=n.pendingLanes;0<_;){var C=31-Ne(_),O=1<<C,V=m[C];V===-1?((O&o)===0||(O&u)!==0)&&(m[C]=Zt(O,r)):V<=r&&(n.expiredLanes|=O),_&=~O}}function ln(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function He(){var n=gt;return gt<<=1,(gt&4194240)===0&&(gt=64),n}function bn(n){for(var r=[],o=0;31>o;o++)r.push(n);return r}function St(n,r,o){n.pendingLanes|=r,r!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,r=31-Ne(r),n[r]=o}function Wn(n,r){var o=n.pendingLanes&~r;n.pendingLanes=r,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=r,n.mutableReadLanes&=r,n.entangledLanes&=r,r=n.entanglements;var u=n.eventTimes;for(n=n.expirationTimes;0<o;){var m=31-Ne(o),_=1<<m;r[m]=0,u[m]=-1,n[m]=-1,o&=~_}}function Xn(n,r){var o=n.entangledLanes|=r;for(n=n.entanglements;o;){var u=31-Ne(o),m=1<<u;m&r|n[u]&r&&(n[u]|=r),o&=~m}}var wt=0;function Ji(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Ot,$t,Ei,zt,wi,ki=!1,es=[],yr=null,br=null,Sr=null,ka=new Map,Oa=new Map,Mr=[],yv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Kh(n,r){switch(n){case"focusin":case"focusout":yr=null;break;case"dragenter":case"dragleave":br=null;break;case"mouseover":case"mouseout":Sr=null;break;case"pointerover":case"pointerout":ka.delete(r.pointerId);break;case"gotpointercapture":case"lostpointercapture":Oa.delete(r.pointerId)}}function Ba(n,r,o,u,m,_){return n===null||n.nativeEvent!==_?(n={blockedOn:r,domEventName:o,eventSystemFlags:u,nativeEvent:_,targetContainers:[m]},r!==null&&(r=Qa(r),r!==null&&$t(r)),n):(n.eventSystemFlags|=u,r=n.targetContainers,m!==null&&r.indexOf(m)===-1&&r.push(m),n)}function bv(n,r,o,u,m){switch(r){case"focusin":return yr=Ba(yr,n,r,o,u,m),!0;case"dragenter":return br=Ba(br,n,r,o,u,m),!0;case"mouseover":return Sr=Ba(Sr,n,r,o,u,m),!0;case"pointerover":var _=m.pointerId;return ka.set(_,Ba(ka.get(_)||null,n,r,o,u,m)),!0;case"gotpointercapture":return _=m.pointerId,Oa.set(_,Ba(Oa.get(_)||null,n,r,o,u,m)),!0}return!1}function Zh(n){var r=ts(n.target);if(r!==null){var o=zn(r);if(o!==null){if(r=o.tag,r===13){if(r=Us(o),r!==null){n.blockedOn=r,wi(n.priority,function(){Ei(o)});return}}else if(r===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Xo(n){if(n.blockedOn!==null)return!1;for(var r=n.targetContainers;0<r.length;){var o=eu(n.domEventName,n.eventSystemFlags,r[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var u=new o.constructor(o.type,o);De=u,o.target.dispatchEvent(u),De=null}else return r=Qa(o),r!==null&&$t(r),n.blockedOn=o,!1;r.shift()}return!0}function Jh(n,r,o){Xo(n)&&o.delete(r)}function Sv(){ki=!1,yr!==null&&Xo(yr)&&(yr=null),br!==null&&Xo(br)&&(br=null),Sr!==null&&Xo(Sr)&&(Sr=null),ka.forEach(Jh),Oa.forEach(Jh)}function za(n,r){n.blockedOn===r&&(n.blockedOn=null,ki||(ki=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Sv)))}function ja(n){function r(m){return za(m,n)}if(0<es.length){za(es[0],n);for(var o=1;o<es.length;o++){var u=es[o];u.blockedOn===n&&(u.blockedOn=null)}}for(yr!==null&&za(yr,n),br!==null&&za(br,n),Sr!==null&&za(Sr,n),ka.forEach(r),Oa.forEach(r),o=0;o<Mr.length;o++)u=Mr[o],u.blockedOn===n&&(u.blockedOn=null);for(;0<Mr.length&&(o=Mr[0],o.blockedOn===null);)Zh(o),o.blockedOn===null&&Mr.shift()}var Fs=A.ReactCurrentBatchConfig,qo=!0;function Mv(n,r,o,u){var m=wt,_=Fs.transition;Fs.transition=null;try{wt=1,Qc(n,r,o,u)}finally{wt=m,Fs.transition=_}}function Ev(n,r,o,u){var m=wt,_=Fs.transition;Fs.transition=null;try{wt=4,Qc(n,r,o,u)}finally{wt=m,Fs.transition=_}}function Qc(n,r,o,u){if(qo){var m=eu(n,r,o,u);if(m===null)gu(n,r,u,$o,o),Kh(n,u);else if(bv(m,n,r,o,u))u.stopPropagation();else if(Kh(n,u),r&4&&-1<yv.indexOf(n)){for(;m!==null;){var _=Qa(m);if(_!==null&&Ot(_),_=eu(n,r,o,u),_===null&&gu(n,r,u,$o,o),_===m)break;m=_}m!==null&&u.stopPropagation()}else gu(n,r,u,null,o)}}var $o=null;function eu(n,r,o,u){if($o=null,n=rt(u),n=ts(n),n!==null)if(r=zn(n),r===null)n=null;else if(o=r.tag,o===13){if(n=Us(r),n!==null)return n;n=null}else if(o===3){if(r.stateNode.current.memoizedState.isDehydrated)return r.tag===3?r.stateNode.containerInfo:null;n=null}else r!==n&&(n=null);return $o=n,null}function Qh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Jc()){case Fa:return 1;case N:return 4;case Q:case ue:return 16;case ae:return 536870912;default:return 16}default:return 16}}var Er=null,tu=null,Yo=null;function ep(){if(Yo)return Yo;var n,r=tu,o=r.length,u,m="value"in Er?Er.value:Er.textContent,_=m.length;for(n=0;n<o&&r[n]===m[n];n++);var C=o-n;for(u=1;u<=C&&r[o-u]===m[_-u];u++);return Yo=m.slice(n,1<u?1-u:void 0)}function Ko(n){var r=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&r===13&&(n=13)):n=r,n===10&&(n=13),32<=n||n===13?n:0}function Zo(){return!0}function tp(){return!1}function ni(n){function r(o,u,m,_,C){this._reactName=o,this._targetInst=m,this.type=u,this.nativeEvent=_,this.target=C,this.currentTarget=null;for(var O in n)n.hasOwnProperty(O)&&(o=n[O],this[O]=o?o(_):_[O]);return this.isDefaultPrevented=(_.defaultPrevented!=null?_.defaultPrevented:_.returnValue===!1)?Zo:tp,this.isPropagationStopped=tp,this}return q(r.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=Zo)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=Zo)},persist:function(){},isPersistent:Zo}),r}var ks={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},nu=ni(ks),Va=q({},ks,{view:0,detail:0}),wv=ni(Va),iu,ru,Ha,Jo=q({},Va,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:au,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ha&&(Ha&&n.type==="mousemove"?(iu=n.screenX-Ha.screenX,ru=n.screenY-Ha.screenY):ru=iu=0,Ha=n),iu)},movementY:function(n){return"movementY"in n?n.movementY:ru}}),np=ni(Jo),Tv=q({},Jo,{dataTransfer:0}),Av=ni(Tv),Cv=q({},Va,{relatedTarget:0}),su=ni(Cv),Rv=q({},ks,{animationName:0,elapsedTime:0,pseudoElement:0}),Nv=ni(Rv),Pv=q({},ks,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),Lv=ni(Pv),Dv=q({},ks,{data:0}),ip=ni(Dv),Iv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Uv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Fv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kv(n){var r=this.nativeEvent;return r.getModifierState?r.getModifierState(n):(n=Fv[n])?!!r[n]:!1}function au(){return kv}var Ov=q({},Va,{key:function(n){if(n.key){var r=Iv[n.key]||n.key;if(r!=="Unidentified")return r}return n.type==="keypress"?(n=Ko(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?Uv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:au,charCode:function(n){return n.type==="keypress"?Ko(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Ko(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Bv=ni(Ov),zv=q({},Jo,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),rp=ni(zv),jv=q({},Va,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:au}),Vv=ni(jv),Hv=q({},ks,{propertyName:0,elapsedTime:0,pseudoElement:0}),Gv=ni(Hv),Wv=q({},Jo,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Xv=ni(Wv),qv=[9,13,27,32],ou=f&&"CompositionEvent"in window,Ga=null;f&&"documentMode"in document&&(Ga=document.documentMode);var $v=f&&"TextEvent"in window&&!Ga,sp=f&&(!ou||Ga&&8<Ga&&11>=Ga),ap=" ",op=!1;function lp(n,r){switch(n){case"keyup":return qv.indexOf(r.keyCode)!==-1;case"keydown":return r.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function cp(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Os=!1;function Yv(n,r){switch(n){case"compositionend":return cp(r);case"keypress":return r.which!==32?null:(op=!0,ap);case"textInput":return n=r.data,n===ap&&op?null:n;default:return null}}function Kv(n,r){if(Os)return n==="compositionend"||!ou&&lp(n,r)?(n=ep(),Yo=tu=Er=null,Os=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(r.ctrlKey||r.altKey||r.metaKey)||r.ctrlKey&&r.altKey){if(r.char&&1<r.char.length)return r.char;if(r.which)return String.fromCharCode(r.which)}return null;case"compositionend":return sp&&r.locale!=="ko"?null:r.data;default:return null}}var Zv={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function up(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r==="input"?!!Zv[n.type]:r==="textarea"}function dp(n,r,o,u){ge(u),r=il(r,"onChange"),0<r.length&&(o=new nu("onChange","change",null,o,u),n.push({event:o,listeners:r}))}var Wa=null,Xa=null;function Jv(n){Rp(n,0)}function Qo(n){var r=Hs(n);if(at(r))return n}function Qv(n,r){if(n==="change")return r}var fp=!1;if(f){var lu;if(f){var cu="oninput"in document;if(!cu){var hp=document.createElement("div");hp.setAttribute("oninput","return;"),cu=typeof hp.oninput=="function"}lu=cu}else lu=!1;fp=lu&&(!document.documentMode||9<document.documentMode)}function pp(){Wa&&(Wa.detachEvent("onpropertychange",mp),Xa=Wa=null)}function mp(n){if(n.propertyName==="value"&&Qo(Xa)){var r=[];dp(r,Xa,n,rt(n)),$e(Jv,r)}}function e_(n,r,o){n==="focusin"?(pp(),Wa=r,Xa=o,Wa.attachEvent("onpropertychange",mp)):n==="focusout"&&pp()}function t_(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Qo(Xa)}function n_(n,r){if(n==="click")return Qo(r)}function i_(n,r){if(n==="input"||n==="change")return Qo(r)}function r_(n,r){return n===r&&(n!==0||1/n===1/r)||n!==n&&r!==r}var Ti=typeof Object.is=="function"?Object.is:r_;function qa(n,r){if(Ti(n,r))return!0;if(typeof n!="object"||n===null||typeof r!="object"||r===null)return!1;var o=Object.keys(n),u=Object.keys(r);if(o.length!==u.length)return!1;for(u=0;u<o.length;u++){var m=o[u];if(!h.call(r,m)||!Ti(n[m],r[m]))return!1}return!0}function xp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function gp(n,r){var o=xp(n);n=0;for(var u;o;){if(o.nodeType===3){if(u=n+o.textContent.length,n<=r&&u>=r)return{node:o,offset:r-n};n=u}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=xp(o)}}function vp(n,r){return n&&r?n===r?!0:n&&n.nodeType===3?!1:r&&r.nodeType===3?vp(n,r.parentNode):"contains"in n?n.contains(r):n.compareDocumentPosition?!!(n.compareDocumentPosition(r)&16):!1:!1}function _p(){for(var n=window,r=tt();r instanceof n.HTMLIFrameElement;){try{var o=typeof r.contentWindow.location.href=="string"}catch{o=!1}if(o)n=r.contentWindow;else break;r=tt(n.document)}return r}function uu(n){var r=n&&n.nodeName&&n.nodeName.toLowerCase();return r&&(r==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||r==="textarea"||n.contentEditable==="true")}function s_(n){var r=_p(),o=n.focusedElem,u=n.selectionRange;if(r!==o&&o&&o.ownerDocument&&vp(o.ownerDocument.documentElement,o)){if(u!==null&&uu(o)){if(r=u.start,n=u.end,n===void 0&&(n=r),"selectionStart"in o)o.selectionStart=r,o.selectionEnd=Math.min(n,o.value.length);else if(n=(r=o.ownerDocument||document)&&r.defaultView||window,n.getSelection){n=n.getSelection();var m=o.textContent.length,_=Math.min(u.start,m);u=u.end===void 0?_:Math.min(u.end,m),!n.extend&&_>u&&(m=u,u=_,_=m),m=gp(o,_);var C=gp(o,u);m&&C&&(n.rangeCount!==1||n.anchorNode!==m.node||n.anchorOffset!==m.offset||n.focusNode!==C.node||n.focusOffset!==C.offset)&&(r=r.createRange(),r.setStart(m.node,m.offset),n.removeAllRanges(),_>u?(n.addRange(r),n.extend(C.node,C.offset)):(r.setEnd(C.node,C.offset),n.addRange(r)))}}for(r=[],n=o;n=n.parentNode;)n.nodeType===1&&r.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<r.length;o++)n=r[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var a_=f&&"documentMode"in document&&11>=document.documentMode,Bs=null,du=null,$a=null,fu=!1;function yp(n,r,o){var u=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;fu||Bs==null||Bs!==tt(u)||(u=Bs,"selectionStart"in u&&uu(u)?u={start:u.selectionStart,end:u.selectionEnd}:(u=(u.ownerDocument&&u.ownerDocument.defaultView||window).getSelection(),u={anchorNode:u.anchorNode,anchorOffset:u.anchorOffset,focusNode:u.focusNode,focusOffset:u.focusOffset}),$a&&qa($a,u)||($a=u,u=il(du,"onSelect"),0<u.length&&(r=new nu("onSelect","select",null,r,o),n.push({event:r,listeners:u}),r.target=Bs)))}function el(n,r){var o={};return o[n.toLowerCase()]=r.toLowerCase(),o["Webkit"+n]="webkit"+r,o["Moz"+n]="moz"+r,o}var zs={animationend:el("Animation","AnimationEnd"),animationiteration:el("Animation","AnimationIteration"),animationstart:el("Animation","AnimationStart"),transitionend:el("Transition","TransitionEnd")},hu={},bp={};f&&(bp=document.createElement("div").style,"AnimationEvent"in window||(delete zs.animationend.animation,delete zs.animationiteration.animation,delete zs.animationstart.animation),"TransitionEvent"in window||delete zs.transitionend.transition);function tl(n){if(hu[n])return hu[n];if(!zs[n])return n;var r=zs[n],o;for(o in r)if(r.hasOwnProperty(o)&&o in bp)return hu[n]=r[o];return n}var Sp=tl("animationend"),Mp=tl("animationiteration"),Ep=tl("animationstart"),wp=tl("transitionend"),Tp=new Map,Ap="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function wr(n,r){Tp.set(n,r),l(r,[n])}for(var pu=0;pu<Ap.length;pu++){var mu=Ap[pu],o_=mu.toLowerCase(),l_=mu[0].toUpperCase()+mu.slice(1);wr(o_,"on"+l_)}wr(Sp,"onAnimationEnd"),wr(Mp,"onAnimationIteration"),wr(Ep,"onAnimationStart"),wr("dblclick","onDoubleClick"),wr("focusin","onFocus"),wr("focusout","onBlur"),wr(wp,"onTransitionEnd"),c("onMouseEnter",["mouseout","mouseover"]),c("onMouseLeave",["mouseout","mouseover"]),c("onPointerEnter",["pointerout","pointerover"]),c("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ya="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),c_=new Set("cancel close invalid load scroll toggle".split(" ").concat(Ya));function Cp(n,r,o){var u=n.type||"unknown-event";n.currentTarget=o,Ho(u,r,void 0,n),n.currentTarget=null}function Rp(n,r){r=(r&4)!==0;for(var o=0;o<n.length;o++){var u=n[o],m=u.event;u=u.listeners;e:{var _=void 0;if(r)for(var C=u.length-1;0<=C;C--){var O=u[C],V=O.instance,de=O.currentTarget;if(O=O.listener,V!==_&&m.isPropagationStopped())break e;Cp(m,O,de),_=V}else for(C=0;C<u.length;C++){if(O=u[C],V=O.instance,de=O.currentTarget,O=O.listener,V!==_&&m.isPropagationStopped())break e;Cp(m,O,de),_=V}}}if(Kr)throw n=Zr,Kr=!1,Zr=null,n}function Yt(n,r){var o=r[Mu];o===void 0&&(o=r[Mu]=new Set);var u=n+"__bubble";o.has(u)||(Np(r,n,2,!1),o.add(u))}function xu(n,r,o){var u=0;r&&(u|=4),Np(o,n,u,r)}var nl="_reactListening"+Math.random().toString(36).slice(2);function Ka(n){if(!n[nl]){n[nl]=!0,s.forEach(function(o){o!=="selectionchange"&&(c_.has(o)||xu(o,!1,n),xu(o,!0,n))});var r=n.nodeType===9?n:n.ownerDocument;r===null||r[nl]||(r[nl]=!0,xu("selectionchange",!1,r))}}function Np(n,r,o,u){switch(Qh(r)){case 1:var m=Mv;break;case 4:m=Ev;break;default:m=Qc}o=m.bind(null,r,o,n),m=void 0,!kt||r!=="touchstart"&&r!=="touchmove"&&r!=="wheel"||(m=!0),u?m!==void 0?n.addEventListener(r,o,{capture:!0,passive:m}):n.addEventListener(r,o,!0):m!==void 0?n.addEventListener(r,o,{passive:m}):n.addEventListener(r,o,!1)}function gu(n,r,o,u,m){var _=u;if((r&1)===0&&(r&2)===0&&u!==null)e:for(;;){if(u===null)return;var C=u.tag;if(C===3||C===4){var O=u.stateNode.containerInfo;if(O===m||O.nodeType===8&&O.parentNode===m)break;if(C===4)for(C=u.return;C!==null;){var V=C.tag;if((V===3||V===4)&&(V=C.stateNode.containerInfo,V===m||V.nodeType===8&&V.parentNode===m))return;C=C.return}for(;O!==null;){if(C=ts(O),C===null)return;if(V=C.tag,V===5||V===6){u=_=C;continue e}O=O.parentNode}}u=u.return}$e(function(){var de=_,be=rt(o),Me=[];e:{var ye=Tp.get(n);if(ye!==void 0){var Ge=nu,Ye=n;switch(n){case"keypress":if(Ko(o)===0)break e;case"keydown":case"keyup":Ge=Bv;break;case"focusin":Ye="focus",Ge=su;break;case"focusout":Ye="blur",Ge=su;break;case"beforeblur":case"afterblur":Ge=su;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ge=np;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ge=Av;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ge=Vv;break;case Sp:case Mp:case Ep:Ge=Nv;break;case wp:Ge=Gv;break;case"scroll":Ge=wv;break;case"wheel":Ge=Xv;break;case"copy":case"cut":case"paste":Ge=Lv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ge=rp}var Je=(r&4)!==0,an=!Je&&n==="scroll",re=Je?ye!==null?ye+"Capture":null:ye;Je=[];for(var $=de,oe;$!==null;){oe=$;var Te=oe.stateNode;if(oe.tag===5&&Te!==null&&(oe=Te,re!==null&&(Te=Ht($,re),Te!=null&&Je.push(Za($,Te,oe)))),an)break;$=$.return}0<Je.length&&(ye=new Ge(ye,Ye,null,o,be),Me.push({event:ye,listeners:Je}))}}if((r&7)===0){e:{if(ye=n==="mouseover"||n==="pointerover",Ge=n==="mouseout"||n==="pointerout",ye&&o!==De&&(Ye=o.relatedTarget||o.fromElement)&&(ts(Ye)||Ye[Qi]))break e;if((Ge||ye)&&(ye=be.window===be?be:(ye=be.ownerDocument)?ye.defaultView||ye.parentWindow:window,Ge?(Ye=o.relatedTarget||o.toElement,Ge=de,Ye=Ye?ts(Ye):null,Ye!==null&&(an=zn(Ye),Ye!==an||Ye.tag!==5&&Ye.tag!==6)&&(Ye=null)):(Ge=null,Ye=de),Ge!==Ye)){if(Je=np,Te="onMouseLeave",re="onMouseEnter",$="mouse",(n==="pointerout"||n==="pointerover")&&(Je=rp,Te="onPointerLeave",re="onPointerEnter",$="pointer"),an=Ge==null?ye:Hs(Ge),oe=Ye==null?ye:Hs(Ye),ye=new Je(Te,$+"leave",Ge,o,be),ye.target=an,ye.relatedTarget=oe,Te=null,ts(be)===de&&(Je=new Je(re,$+"enter",Ye,o,be),Je.target=oe,Je.relatedTarget=an,Te=Je),an=Te,Ge&&Ye)t:{for(Je=Ge,re=Ye,$=0,oe=Je;oe;oe=js(oe))$++;for(oe=0,Te=re;Te;Te=js(Te))oe++;for(;0<$-oe;)Je=js(Je),$--;for(;0<oe-$;)re=js(re),oe--;for(;$--;){if(Je===re||re!==null&&Je===re.alternate)break t;Je=js(Je),re=js(re)}Je=null}else Je=null;Ge!==null&&Pp(Me,ye,Ge,Je,!1),Ye!==null&&an!==null&&Pp(Me,an,Ye,Je,!0)}}e:{if(ye=de?Hs(de):window,Ge=ye.nodeName&&ye.nodeName.toLowerCase(),Ge==="select"||Ge==="input"&&ye.type==="file")var nt=Qv;else if(up(ye))if(fp)nt=i_;else{nt=t_;var lt=e_}else(Ge=ye.nodeName)&&Ge.toLowerCase()==="input"&&(ye.type==="checkbox"||ye.type==="radio")&&(nt=n_);if(nt&&(nt=nt(n,de))){dp(Me,nt,o,be);break e}lt&&lt(n,ye,de),n==="focusout"&&(lt=ye._wrapperState)&&lt.controlled&&ye.type==="number"&&Et(ye,"number",ye.value)}switch(lt=de?Hs(de):window,n){case"focusin":(up(lt)||lt.contentEditable==="true")&&(Bs=lt,du=de,$a=null);break;case"focusout":$a=du=Bs=null;break;case"mousedown":fu=!0;break;case"contextmenu":case"mouseup":case"dragend":fu=!1,yp(Me,o,be);break;case"selectionchange":if(a_)break;case"keydown":case"keyup":yp(Me,o,be)}var ct;if(ou)e:{switch(n){case"compositionstart":var pt="onCompositionStart";break e;case"compositionend":pt="onCompositionEnd";break e;case"compositionupdate":pt="onCompositionUpdate";break e}pt=void 0}else Os?lp(n,o)&&(pt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(pt="onCompositionStart");pt&&(sp&&o.locale!=="ko"&&(Os||pt!=="onCompositionStart"?pt==="onCompositionEnd"&&Os&&(ct=ep()):(Er=be,tu="value"in Er?Er.value:Er.textContent,Os=!0)),lt=il(de,pt),0<lt.length&&(pt=new ip(pt,n,null,o,be),Me.push({event:pt,listeners:lt}),ct?pt.data=ct:(ct=cp(o),ct!==null&&(pt.data=ct)))),(ct=$v?Yv(n,o):Kv(n,o))&&(de=il(de,"onBeforeInput"),0<de.length&&(be=new ip("onBeforeInput","beforeinput",null,o,be),Me.push({event:be,listeners:de}),be.data=ct))}Rp(Me,r)})}function Za(n,r,o){return{instance:n,listener:r,currentTarget:o}}function il(n,r){for(var o=r+"Capture",u=[];n!==null;){var m=n,_=m.stateNode;m.tag===5&&_!==null&&(m=_,_=Ht(n,o),_!=null&&u.unshift(Za(n,_,m)),_=Ht(n,r),_!=null&&u.push(Za(n,_,m))),n=n.return}return u}function js(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Pp(n,r,o,u,m){for(var _=r._reactName,C=[];o!==null&&o!==u;){var O=o,V=O.alternate,de=O.stateNode;if(V!==null&&V===u)break;O.tag===5&&de!==null&&(O=de,m?(V=Ht(o,_),V!=null&&C.unshift(Za(o,V,O))):m||(V=Ht(o,_),V!=null&&C.push(Za(o,V,O)))),o=o.return}C.length!==0&&n.push({event:r,listeners:C})}var u_=/\r\n?/g,d_=/\u0000|\uFFFD/g;function Lp(n){return(typeof n=="string"?n:""+n).replace(u_,`
`).replace(d_,"")}function rl(n,r,o){if(r=Lp(r),Lp(n)!==r&&o)throw Error(t(425))}function sl(){}var vu=null,_u=null;function yu(n,r){return n==="textarea"||n==="noscript"||typeof r.children=="string"||typeof r.children=="number"||typeof r.dangerouslySetInnerHTML=="object"&&r.dangerouslySetInnerHTML!==null&&r.dangerouslySetInnerHTML.__html!=null}var bu=typeof setTimeout=="function"?setTimeout:void 0,f_=typeof clearTimeout=="function"?clearTimeout:void 0,Dp=typeof Promise=="function"?Promise:void 0,h_=typeof queueMicrotask=="function"?queueMicrotask:typeof Dp<"u"?function(n){return Dp.resolve(null).then(n).catch(p_)}:bu;function p_(n){setTimeout(function(){throw n})}function Su(n,r){var o=r,u=0;do{var m=o.nextSibling;if(n.removeChild(o),m&&m.nodeType===8)if(o=m.data,o==="/$"){if(u===0){n.removeChild(m),ja(r);return}u--}else o!=="$"&&o!=="$?"&&o!=="$!"||u++;o=m}while(o);ja(r)}function Tr(n){for(;n!=null;n=n.nextSibling){var r=n.nodeType;if(r===1||r===3)break;if(r===8){if(r=n.data,r==="$"||r==="$!"||r==="$?")break;if(r==="/$")return null}}return n}function Ip(n){n=n.previousSibling;for(var r=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(r===0)return n;r--}else o==="/$"&&r++}n=n.previousSibling}return null}var Vs=Math.random().toString(36).slice(2),Oi="__reactFiber$"+Vs,Ja="__reactProps$"+Vs,Qi="__reactContainer$"+Vs,Mu="__reactEvents$"+Vs,m_="__reactListeners$"+Vs,x_="__reactHandles$"+Vs;function ts(n){var r=n[Oi];if(r)return r;for(var o=n.parentNode;o;){if(r=o[Qi]||o[Oi]){if(o=r.alternate,r.child!==null||o!==null&&o.child!==null)for(n=Ip(n);n!==null;){if(o=n[Oi])return o;n=Ip(n)}return r}n=o,o=n.parentNode}return null}function Qa(n){return n=n[Oi]||n[Qi],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function Hs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function al(n){return n[Ja]||null}var Eu=[],Gs=-1;function Ar(n){return{current:n}}function Kt(n){0>Gs||(n.current=Eu[Gs],Eu[Gs]=null,Gs--)}function Wt(n,r){Gs++,Eu[Gs]=n.current,n.current=r}var Cr={},Rn=Ar(Cr),qn=Ar(!1),ns=Cr;function Ws(n,r){var o=n.type.contextTypes;if(!o)return Cr;var u=n.stateNode;if(u&&u.__reactInternalMemoizedUnmaskedChildContext===r)return u.__reactInternalMemoizedMaskedChildContext;var m={},_;for(_ in o)m[_]=r[_];return u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=r,n.__reactInternalMemoizedMaskedChildContext=m),m}function $n(n){return n=n.childContextTypes,n!=null}function ol(){Kt(qn),Kt(Rn)}function Up(n,r,o){if(Rn.current!==Cr)throw Error(t(168));Wt(Rn,r),Wt(qn,o)}function Fp(n,r,o){var u=n.stateNode;if(r=r.childContextTypes,typeof u.getChildContext!="function")return o;u=u.getChildContext();for(var m in u)if(!(m in r))throw Error(t(108,xe(n)||"Unknown",m));return q({},o,u)}function ll(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Cr,ns=Rn.current,Wt(Rn,n),Wt(qn,qn.current),!0}function kp(n,r,o){var u=n.stateNode;if(!u)throw Error(t(169));o?(n=Fp(n,r,ns),u.__reactInternalMemoizedMergedChildContext=n,Kt(qn),Kt(Rn),Wt(Rn,n)):Kt(qn),Wt(qn,o)}var er=null,cl=!1,wu=!1;function Op(n){er===null?er=[n]:er.push(n)}function g_(n){cl=!0,Op(n)}function Rr(){if(!wu&&er!==null){wu=!0;var n=0,r=wt;try{var o=er;for(wt=1;n<o.length;n++){var u=o[n];do u=u(!0);while(u!==null)}er=null,cl=!1}catch(m){throw er!==null&&(er=er.slice(n+1)),Qr(Fa,Rr),m}finally{wt=r,wu=!1}}return null}var Xs=[],qs=0,ul=null,dl=0,fi=[],hi=0,is=null,tr=1,nr="";function rs(n,r){Xs[qs++]=dl,Xs[qs++]=ul,ul=n,dl=r}function Bp(n,r,o){fi[hi++]=tr,fi[hi++]=nr,fi[hi++]=is,is=n;var u=tr;n=nr;var m=32-Ne(u)-1;u&=~(1<<m),o+=1;var _=32-Ne(r)+m;if(30<_){var C=m-m%5;_=(u&(1<<C)-1).toString(32),u>>=C,m-=C,tr=1<<32-Ne(r)+m|o<<m|u,nr=_+n}else tr=1<<_|o<<m|u,nr=n}function Tu(n){n.return!==null&&(rs(n,1),Bp(n,1,0))}function Au(n){for(;n===ul;)ul=Xs[--qs],Xs[qs]=null,dl=Xs[--qs],Xs[qs]=null;for(;n===is;)is=fi[--hi],fi[hi]=null,nr=fi[--hi],fi[hi]=null,tr=fi[--hi],fi[hi]=null}var ii=null,ri=null,Jt=!1,Ai=null;function zp(n,r){var o=gi(5,null,null,0);o.elementType="DELETED",o.stateNode=r,o.return=n,r=n.deletions,r===null?(n.deletions=[o],n.flags|=16):r.push(o)}function jp(n,r){switch(n.tag){case 5:var o=n.type;return r=r.nodeType!==1||o.toLowerCase()!==r.nodeName.toLowerCase()?null:r,r!==null?(n.stateNode=r,ii=n,ri=Tr(r.firstChild),!0):!1;case 6:return r=n.pendingProps===""||r.nodeType!==3?null:r,r!==null?(n.stateNode=r,ii=n,ri=null,!0):!1;case 13:return r=r.nodeType!==8?null:r,r!==null?(o=is!==null?{id:tr,overflow:nr}:null,n.memoizedState={dehydrated:r,treeContext:o,retryLane:1073741824},o=gi(18,null,null,0),o.stateNode=r,o.return=n,n.child=o,ii=n,ri=null,!0):!1;default:return!1}}function Cu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Ru(n){if(Jt){var r=ri;if(r){var o=r;if(!jp(n,r)){if(Cu(n))throw Error(t(418));r=Tr(o.nextSibling);var u=ii;r&&jp(n,r)?zp(u,o):(n.flags=n.flags&-4097|2,Jt=!1,ii=n)}}else{if(Cu(n))throw Error(t(418));n.flags=n.flags&-4097|2,Jt=!1,ii=n}}}function Vp(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;ii=n}function fl(n){if(n!==ii)return!1;if(!Jt)return Vp(n),Jt=!0,!1;var r;if((r=n.tag!==3)&&!(r=n.tag!==5)&&(r=n.type,r=r!=="head"&&r!=="body"&&!yu(n.type,n.memoizedProps)),r&&(r=ri)){if(Cu(n))throw Hp(),Error(t(418));for(;r;)zp(n,r),r=Tr(r.nextSibling)}if(Vp(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,r=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(r===0){ri=Tr(n.nextSibling);break e}r--}else o!=="$"&&o!=="$!"&&o!=="$?"||r++}n=n.nextSibling}ri=null}}else ri=ii?Tr(n.stateNode.nextSibling):null;return!0}function Hp(){for(var n=ri;n;)n=Tr(n.nextSibling)}function $s(){ri=ii=null,Jt=!1}function Nu(n){Ai===null?Ai=[n]:Ai.push(n)}var v_=A.ReactCurrentBatchConfig;function eo(n,r,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var u=o.stateNode}if(!u)throw Error(t(147,n));var m=u,_=""+n;return r!==null&&r.ref!==null&&typeof r.ref=="function"&&r.ref._stringRef===_?r.ref:(r=function(C){var O=m.refs;C===null?delete O[_]:O[_]=C},r._stringRef=_,r)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function hl(n,r){throw n=Object.prototype.toString.call(r),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(r).join(", ")+"}":n))}function Gp(n){var r=n._init;return r(n._payload)}function Wp(n){function r(re,$){if(n){var oe=re.deletions;oe===null?(re.deletions=[$],re.flags|=16):oe.push($)}}function o(re,$){if(!n)return null;for(;$!==null;)r(re,$),$=$.sibling;return null}function u(re,$){for(re=new Map;$!==null;)$.key!==null?re.set($.key,$):re.set($.index,$),$=$.sibling;return re}function m(re,$){return re=kr(re,$),re.index=0,re.sibling=null,re}function _(re,$,oe){return re.index=oe,n?(oe=re.alternate,oe!==null?(oe=oe.index,oe<$?(re.flags|=2,$):oe):(re.flags|=2,$)):(re.flags|=1048576,$)}function C(re){return n&&re.alternate===null&&(re.flags|=2),re}function O(re,$,oe,Te){return $===null||$.tag!==6?($=bd(oe,re.mode,Te),$.return=re,$):($=m($,oe),$.return=re,$)}function V(re,$,oe,Te){var nt=oe.type;return nt===k?be(re,$,oe.props.children,Te,oe.key):$!==null&&($.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===ie&&Gp(nt)===$.type)?(Te=m($,oe.props),Te.ref=eo(re,$,oe),Te.return=re,Te):(Te=kl(oe.type,oe.key,oe.props,null,re.mode,Te),Te.ref=eo(re,$,oe),Te.return=re,Te)}function de(re,$,oe,Te){return $===null||$.tag!==4||$.stateNode.containerInfo!==oe.containerInfo||$.stateNode.implementation!==oe.implementation?($=Sd(oe,re.mode,Te),$.return=re,$):($=m($,oe.children||[]),$.return=re,$)}function be(re,$,oe,Te,nt){return $===null||$.tag!==7?($=fs(oe,re.mode,Te,nt),$.return=re,$):($=m($,oe),$.return=re,$)}function Me(re,$,oe){if(typeof $=="string"&&$!==""||typeof $=="number")return $=bd(""+$,re.mode,oe),$.return=re,$;if(typeof $=="object"&&$!==null){switch($.$$typeof){case I:return oe=kl($.type,$.key,$.props,null,re.mode,oe),oe.ref=eo(re,null,$),oe.return=re,oe;case L:return $=Sd($,re.mode,oe),$.return=re,$;case ie:var Te=$._init;return Me(re,Te($._payload),oe)}if(Rt($)||le($))return $=fs($,re.mode,oe,null),$.return=re,$;hl(re,$)}return null}function ye(re,$,oe,Te){var nt=$!==null?$.key:null;if(typeof oe=="string"&&oe!==""||typeof oe=="number")return nt!==null?null:O(re,$,""+oe,Te);if(typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case I:return oe.key===nt?V(re,$,oe,Te):null;case L:return oe.key===nt?de(re,$,oe,Te):null;case ie:return nt=oe._init,ye(re,$,nt(oe._payload),Te)}if(Rt(oe)||le(oe))return nt!==null?null:be(re,$,oe,Te,null);hl(re,oe)}return null}function Ge(re,$,oe,Te,nt){if(typeof Te=="string"&&Te!==""||typeof Te=="number")return re=re.get(oe)||null,O($,re,""+Te,nt);if(typeof Te=="object"&&Te!==null){switch(Te.$$typeof){case I:return re=re.get(Te.key===null?oe:Te.key)||null,V($,re,Te,nt);case L:return re=re.get(Te.key===null?oe:Te.key)||null,de($,re,Te,nt);case ie:var lt=Te._init;return Ge(re,$,oe,lt(Te._payload),nt)}if(Rt(Te)||le(Te))return re=re.get(oe)||null,be($,re,Te,nt,null);hl($,Te)}return null}function Ye(re,$,oe,Te){for(var nt=null,lt=null,ct=$,pt=$=0,vn=null;ct!==null&&pt<oe.length;pt++){ct.index>pt?(vn=ct,ct=null):vn=ct.sibling;var Ft=ye(re,ct,oe[pt],Te);if(Ft===null){ct===null&&(ct=vn);break}n&&ct&&Ft.alternate===null&&r(re,ct),$=_(Ft,$,pt),lt===null?nt=Ft:lt.sibling=Ft,lt=Ft,ct=vn}if(pt===oe.length)return o(re,ct),Jt&&rs(re,pt),nt;if(ct===null){for(;pt<oe.length;pt++)ct=Me(re,oe[pt],Te),ct!==null&&($=_(ct,$,pt),lt===null?nt=ct:lt.sibling=ct,lt=ct);return Jt&&rs(re,pt),nt}for(ct=u(re,ct);pt<oe.length;pt++)vn=Ge(ct,re,pt,oe[pt],Te),vn!==null&&(n&&vn.alternate!==null&&ct.delete(vn.key===null?pt:vn.key),$=_(vn,$,pt),lt===null?nt=vn:lt.sibling=vn,lt=vn);return n&&ct.forEach(function(Or){return r(re,Or)}),Jt&&rs(re,pt),nt}function Je(re,$,oe,Te){var nt=le(oe);if(typeof nt!="function")throw Error(t(150));if(oe=nt.call(oe),oe==null)throw Error(t(151));for(var lt=nt=null,ct=$,pt=$=0,vn=null,Ft=oe.next();ct!==null&&!Ft.done;pt++,Ft=oe.next()){ct.index>pt?(vn=ct,ct=null):vn=ct.sibling;var Or=ye(re,ct,Ft.value,Te);if(Or===null){ct===null&&(ct=vn);break}n&&ct&&Or.alternate===null&&r(re,ct),$=_(Or,$,pt),lt===null?nt=Or:lt.sibling=Or,lt=Or,ct=vn}if(Ft.done)return o(re,ct),Jt&&rs(re,pt),nt;if(ct===null){for(;!Ft.done;pt++,Ft=oe.next())Ft=Me(re,Ft.value,Te),Ft!==null&&($=_(Ft,$,pt),lt===null?nt=Ft:lt.sibling=Ft,lt=Ft);return Jt&&rs(re,pt),nt}for(ct=u(re,ct);!Ft.done;pt++,Ft=oe.next())Ft=Ge(ct,re,pt,Ft.value,Te),Ft!==null&&(n&&Ft.alternate!==null&&ct.delete(Ft.key===null?pt:Ft.key),$=_(Ft,$,pt),lt===null?nt=Ft:lt.sibling=Ft,lt=Ft);return n&&ct.forEach(function(Z_){return r(re,Z_)}),Jt&&rs(re,pt),nt}function an(re,$,oe,Te){if(typeof oe=="object"&&oe!==null&&oe.type===k&&oe.key===null&&(oe=oe.props.children),typeof oe=="object"&&oe!==null){switch(oe.$$typeof){case I:e:{for(var nt=oe.key,lt=$;lt!==null;){if(lt.key===nt){if(nt=oe.type,nt===k){if(lt.tag===7){o(re,lt.sibling),$=m(lt,oe.props.children),$.return=re,re=$;break e}}else if(lt.elementType===nt||typeof nt=="object"&&nt!==null&&nt.$$typeof===ie&&Gp(nt)===lt.type){o(re,lt.sibling),$=m(lt,oe.props),$.ref=eo(re,lt,oe),$.return=re,re=$;break e}o(re,lt);break}else r(re,lt);lt=lt.sibling}oe.type===k?($=fs(oe.props.children,re.mode,Te,oe.key),$.return=re,re=$):(Te=kl(oe.type,oe.key,oe.props,null,re.mode,Te),Te.ref=eo(re,$,oe),Te.return=re,re=Te)}return C(re);case L:e:{for(lt=oe.key;$!==null;){if($.key===lt)if($.tag===4&&$.stateNode.containerInfo===oe.containerInfo&&$.stateNode.implementation===oe.implementation){o(re,$.sibling),$=m($,oe.children||[]),$.return=re,re=$;break e}else{o(re,$);break}else r(re,$);$=$.sibling}$=Sd(oe,re.mode,Te),$.return=re,re=$}return C(re);case ie:return lt=oe._init,an(re,$,lt(oe._payload),Te)}if(Rt(oe))return Ye(re,$,oe,Te);if(le(oe))return Je(re,$,oe,Te);hl(re,oe)}return typeof oe=="string"&&oe!==""||typeof oe=="number"?(oe=""+oe,$!==null&&$.tag===6?(o(re,$.sibling),$=m($,oe),$.return=re,re=$):(o(re,$),$=bd(oe,re.mode,Te),$.return=re,re=$),C(re)):o(re,$)}return an}var Ys=Wp(!0),Xp=Wp(!1),pl=Ar(null),ml=null,Ks=null,Pu=null;function Lu(){Pu=Ks=ml=null}function Du(n){var r=pl.current;Kt(pl),n._currentValue=r}function Iu(n,r,o){for(;n!==null;){var u=n.alternate;if((n.childLanes&r)!==r?(n.childLanes|=r,u!==null&&(u.childLanes|=r)):u!==null&&(u.childLanes&r)!==r&&(u.childLanes|=r),n===o)break;n=n.return}}function Zs(n,r){ml=n,Pu=Ks=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&r)!==0&&(Yn=!0),n.firstContext=null)}function pi(n){var r=n._currentValue;if(Pu!==n)if(n={context:n,memoizedValue:r,next:null},Ks===null){if(ml===null)throw Error(t(308));Ks=n,ml.dependencies={lanes:0,firstContext:n}}else Ks=Ks.next=n;return r}var ss=null;function Uu(n){ss===null?ss=[n]:ss.push(n)}function qp(n,r,o,u){var m=r.interleaved;return m===null?(o.next=o,Uu(r)):(o.next=m.next,m.next=o),r.interleaved=o,ir(n,u)}function ir(n,r){n.lanes|=r;var o=n.alternate;for(o!==null&&(o.lanes|=r),o=n,n=n.return;n!==null;)n.childLanes|=r,o=n.alternate,o!==null&&(o.childLanes|=r),o=n,n=n.return;return o.tag===3?o.stateNode:null}var Nr=!1;function Fu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function $p(n,r){n=n.updateQueue,r.updateQueue===n&&(r.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function rr(n,r){return{eventTime:n,lane:r,tag:0,payload:null,callback:null,next:null}}function Pr(n,r,o){var u=n.updateQueue;if(u===null)return null;if(u=u.shared,(Dt&2)!==0){var m=u.pending;return m===null?r.next=r:(r.next=m.next,m.next=r),u.pending=r,ir(n,o)}return m=u.interleaved,m===null?(r.next=r,Uu(u)):(r.next=m.next,m.next=r),u.interleaved=r,ir(n,o)}function xl(n,r,o){if(r=r.updateQueue,r!==null&&(r=r.shared,(o&4194240)!==0)){var u=r.lanes;u&=n.pendingLanes,o|=u,r.lanes=o,Xn(n,o)}}function Yp(n,r){var o=n.updateQueue,u=n.alternate;if(u!==null&&(u=u.updateQueue,o===u)){var m=null,_=null;if(o=o.firstBaseUpdate,o!==null){do{var C={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};_===null?m=_=C:_=_.next=C,o=o.next}while(o!==null);_===null?m=_=r:_=_.next=r}else m=_=r;o={baseState:u.baseState,firstBaseUpdate:m,lastBaseUpdate:_,shared:u.shared,effects:u.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=r:n.next=r,o.lastBaseUpdate=r}function gl(n,r,o,u){var m=n.updateQueue;Nr=!1;var _=m.firstBaseUpdate,C=m.lastBaseUpdate,O=m.shared.pending;if(O!==null){m.shared.pending=null;var V=O,de=V.next;V.next=null,C===null?_=de:C.next=de,C=V;var be=n.alternate;be!==null&&(be=be.updateQueue,O=be.lastBaseUpdate,O!==C&&(O===null?be.firstBaseUpdate=de:O.next=de,be.lastBaseUpdate=V))}if(_!==null){var Me=m.baseState;C=0,be=de=V=null,O=_;do{var ye=O.lane,Ge=O.eventTime;if((u&ye)===ye){be!==null&&(be=be.next={eventTime:Ge,lane:0,tag:O.tag,payload:O.payload,callback:O.callback,next:null});e:{var Ye=n,Je=O;switch(ye=r,Ge=o,Je.tag){case 1:if(Ye=Je.payload,typeof Ye=="function"){Me=Ye.call(Ge,Me,ye);break e}Me=Ye;break e;case 3:Ye.flags=Ye.flags&-65537|128;case 0:if(Ye=Je.payload,ye=typeof Ye=="function"?Ye.call(Ge,Me,ye):Ye,ye==null)break e;Me=q({},Me,ye);break e;case 2:Nr=!0}}O.callback!==null&&O.lane!==0&&(n.flags|=64,ye=m.effects,ye===null?m.effects=[O]:ye.push(O))}else Ge={eventTime:Ge,lane:ye,tag:O.tag,payload:O.payload,callback:O.callback,next:null},be===null?(de=be=Ge,V=Me):be=be.next=Ge,C|=ye;if(O=O.next,O===null){if(O=m.shared.pending,O===null)break;ye=O,O=ye.next,ye.next=null,m.lastBaseUpdate=ye,m.shared.pending=null}}while(!0);if(be===null&&(V=Me),m.baseState=V,m.firstBaseUpdate=de,m.lastBaseUpdate=be,r=m.shared.interleaved,r!==null){m=r;do C|=m.lane,m=m.next;while(m!==r)}else _===null&&(m.shared.lanes=0);ls|=C,n.lanes=C,n.memoizedState=Me}}function Kp(n,r,o){if(n=r.effects,r.effects=null,n!==null)for(r=0;r<n.length;r++){var u=n[r],m=u.callback;if(m!==null){if(u.callback=null,u=o,typeof m!="function")throw Error(t(191,m));m.call(u)}}}var to={},Bi=Ar(to),no=Ar(to),io=Ar(to);function as(n){if(n===to)throw Error(t(174));return n}function ku(n,r){switch(Wt(io,r),Wt(no,n),Wt(Bi,to),n=r.nodeType,n){case 9:case 11:r=(r=r.documentElement)?r.namespaceURI:w(null,"");break;default:n=n===8?r.parentNode:r,r=n.namespaceURI||null,n=n.tagName,r=w(r,n)}Kt(Bi),Wt(Bi,r)}function Js(){Kt(Bi),Kt(no),Kt(io)}function Zp(n){as(io.current);var r=as(Bi.current),o=w(r,n.type);r!==o&&(Wt(no,n),Wt(Bi,o))}function Ou(n){no.current===n&&(Kt(Bi),Kt(no))}var en=Ar(0);function vl(n){for(var r=n;r!==null;){if(r.tag===13){var o=r.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return r}else if(r.tag===19&&r.memoizedProps.revealOrder!==void 0){if((r.flags&128)!==0)return r}else if(r.child!==null){r.child.return=r,r=r.child;continue}if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return null;r=r.return}r.sibling.return=r.return,r=r.sibling}return null}var Bu=[];function zu(){for(var n=0;n<Bu.length;n++)Bu[n]._workInProgressVersionPrimary=null;Bu.length=0}var _l=A.ReactCurrentDispatcher,ju=A.ReactCurrentBatchConfig,os=0,tn=null,fn=null,xn=null,yl=!1,ro=!1,so=0,__=0;function Nn(){throw Error(t(321))}function Vu(n,r){if(r===null)return!1;for(var o=0;o<r.length&&o<n.length;o++)if(!Ti(n[o],r[o]))return!1;return!0}function Hu(n,r,o,u,m,_){if(os=_,tn=r,r.memoizedState=null,r.updateQueue=null,r.lanes=0,_l.current=n===null||n.memoizedState===null?M_:E_,n=o(u,m),ro){_=0;do{if(ro=!1,so=0,25<=_)throw Error(t(301));_+=1,xn=fn=null,r.updateQueue=null,_l.current=w_,n=o(u,m)}while(ro)}if(_l.current=Ml,r=fn!==null&&fn.next!==null,os=0,xn=fn=tn=null,yl=!1,r)throw Error(t(300));return n}function Gu(){var n=so!==0;return so=0,n}function zi(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?tn.memoizedState=xn=n:xn=xn.next=n,xn}function mi(){if(fn===null){var n=tn.alternate;n=n!==null?n.memoizedState:null}else n=fn.next;var r=xn===null?tn.memoizedState:xn.next;if(r!==null)xn=r,fn=n;else{if(n===null)throw Error(t(310));fn=n,n={memoizedState:fn.memoizedState,baseState:fn.baseState,baseQueue:fn.baseQueue,queue:fn.queue,next:null},xn===null?tn.memoizedState=xn=n:xn=xn.next=n}return xn}function ao(n,r){return typeof r=="function"?r(n):r}function Wu(n){var r=mi(),o=r.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=fn,m=u.baseQueue,_=o.pending;if(_!==null){if(m!==null){var C=m.next;m.next=_.next,_.next=C}u.baseQueue=m=_,o.pending=null}if(m!==null){_=m.next,u=u.baseState;var O=C=null,V=null,de=_;do{var be=de.lane;if((os&be)===be)V!==null&&(V=V.next={lane:0,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null}),u=de.hasEagerState?de.eagerState:n(u,de.action);else{var Me={lane:be,action:de.action,hasEagerState:de.hasEagerState,eagerState:de.eagerState,next:null};V===null?(O=V=Me,C=u):V=V.next=Me,tn.lanes|=be,ls|=be}de=de.next}while(de!==null&&de!==_);V===null?C=u:V.next=O,Ti(u,r.memoizedState)||(Yn=!0),r.memoizedState=u,r.baseState=C,r.baseQueue=V,o.lastRenderedState=u}if(n=o.interleaved,n!==null){m=n;do _=m.lane,tn.lanes|=_,ls|=_,m=m.next;while(m!==n)}else m===null&&(o.lanes=0);return[r.memoizedState,o.dispatch]}function Xu(n){var r=mi(),o=r.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var u=o.dispatch,m=o.pending,_=r.memoizedState;if(m!==null){o.pending=null;var C=m=m.next;do _=n(_,C.action),C=C.next;while(C!==m);Ti(_,r.memoizedState)||(Yn=!0),r.memoizedState=_,r.baseQueue===null&&(r.baseState=_),o.lastRenderedState=_}return[_,u]}function Jp(){}function Qp(n,r){var o=tn,u=mi(),m=r(),_=!Ti(u.memoizedState,m);if(_&&(u.memoizedState=m,Yn=!0),u=u.queue,qu(nm.bind(null,o,u,n),[n]),u.getSnapshot!==r||_||xn!==null&&xn.memoizedState.tag&1){if(o.flags|=2048,oo(9,tm.bind(null,o,u,m,r),void 0,null),gn===null)throw Error(t(349));(os&30)!==0||em(o,r,m)}return m}function em(n,r,o){n.flags|=16384,n={getSnapshot:r,value:o},r=tn.updateQueue,r===null?(r={lastEffect:null,stores:null},tn.updateQueue=r,r.stores=[n]):(o=r.stores,o===null?r.stores=[n]:o.push(n))}function tm(n,r,o,u){r.value=o,r.getSnapshot=u,im(r)&&rm(n)}function nm(n,r,o){return o(function(){im(r)&&rm(n)})}function im(n){var r=n.getSnapshot;n=n.value;try{var o=r();return!Ti(n,o)}catch{return!0}}function rm(n){var r=ir(n,1);r!==null&&Pi(r,n,1,-1)}function sm(n){var r=zi();return typeof n=="function"&&(n=n()),r.memoizedState=r.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:ao,lastRenderedState:n},r.queue=n,n=n.dispatch=S_.bind(null,tn,n),[r.memoizedState,n]}function oo(n,r,o,u){return n={tag:n,create:r,destroy:o,deps:u,next:null},r=tn.updateQueue,r===null?(r={lastEffect:null,stores:null},tn.updateQueue=r,r.lastEffect=n.next=n):(o=r.lastEffect,o===null?r.lastEffect=n.next=n:(u=o.next,o.next=n,n.next=u,r.lastEffect=n)),n}function am(){return mi().memoizedState}function bl(n,r,o,u){var m=zi();tn.flags|=n,m.memoizedState=oo(1|r,o,void 0,u===void 0?null:u)}function Sl(n,r,o,u){var m=mi();u=u===void 0?null:u;var _=void 0;if(fn!==null){var C=fn.memoizedState;if(_=C.destroy,u!==null&&Vu(u,C.deps)){m.memoizedState=oo(r,o,_,u);return}}tn.flags|=n,m.memoizedState=oo(1|r,o,_,u)}function om(n,r){return bl(8390656,8,n,r)}function qu(n,r){return Sl(2048,8,n,r)}function lm(n,r){return Sl(4,2,n,r)}function cm(n,r){return Sl(4,4,n,r)}function um(n,r){if(typeof r=="function")return n=n(),r(n),function(){r(null)};if(r!=null)return n=n(),r.current=n,function(){r.current=null}}function dm(n,r,o){return o=o!=null?o.concat([n]):null,Sl(4,4,um.bind(null,r,n),o)}function $u(){}function fm(n,r){var o=mi();r=r===void 0?null:r;var u=o.memoizedState;return u!==null&&r!==null&&Vu(r,u[1])?u[0]:(o.memoizedState=[n,r],n)}function hm(n,r){var o=mi();r=r===void 0?null:r;var u=o.memoizedState;return u!==null&&r!==null&&Vu(r,u[1])?u[0]:(n=n(),o.memoizedState=[n,r],n)}function pm(n,r,o){return(os&21)===0?(n.baseState&&(n.baseState=!1,Yn=!0),n.memoizedState=o):(Ti(o,r)||(o=He(),tn.lanes|=o,ls|=o,n.baseState=!0),r)}function y_(n,r){var o=wt;wt=o!==0&&4>o?o:4,n(!0);var u=ju.transition;ju.transition={};try{n(!1),r()}finally{wt=o,ju.transition=u}}function mm(){return mi().memoizedState}function b_(n,r,o){var u=Ur(n);if(o={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null},xm(n))gm(r,o);else if(o=qp(n,r,o,u),o!==null){var m=Vn();Pi(o,n,u,m),vm(o,r,u)}}function S_(n,r,o){var u=Ur(n),m={lane:u,action:o,hasEagerState:!1,eagerState:null,next:null};if(xm(n))gm(r,m);else{var _=n.alternate;if(n.lanes===0&&(_===null||_.lanes===0)&&(_=r.lastRenderedReducer,_!==null))try{var C=r.lastRenderedState,O=_(C,o);if(m.hasEagerState=!0,m.eagerState=O,Ti(O,C)){var V=r.interleaved;V===null?(m.next=m,Uu(r)):(m.next=V.next,V.next=m),r.interleaved=m;return}}catch{}finally{}o=qp(n,r,m,u),o!==null&&(m=Vn(),Pi(o,n,u,m),vm(o,r,u))}}function xm(n){var r=n.alternate;return n===tn||r!==null&&r===tn}function gm(n,r){ro=yl=!0;var o=n.pending;o===null?r.next=r:(r.next=o.next,o.next=r),n.pending=r}function vm(n,r,o){if((o&4194240)!==0){var u=r.lanes;u&=n.pendingLanes,o|=u,r.lanes=o,Xn(n,o)}}var Ml={readContext:pi,useCallback:Nn,useContext:Nn,useEffect:Nn,useImperativeHandle:Nn,useInsertionEffect:Nn,useLayoutEffect:Nn,useMemo:Nn,useReducer:Nn,useRef:Nn,useState:Nn,useDebugValue:Nn,useDeferredValue:Nn,useTransition:Nn,useMutableSource:Nn,useSyncExternalStore:Nn,useId:Nn,unstable_isNewReconciler:!1},M_={readContext:pi,useCallback:function(n,r){return zi().memoizedState=[n,r===void 0?null:r],n},useContext:pi,useEffect:om,useImperativeHandle:function(n,r,o){return o=o!=null?o.concat([n]):null,bl(4194308,4,um.bind(null,r,n),o)},useLayoutEffect:function(n,r){return bl(4194308,4,n,r)},useInsertionEffect:function(n,r){return bl(4,2,n,r)},useMemo:function(n,r){var o=zi();return r=r===void 0?null:r,n=n(),o.memoizedState=[n,r],n},useReducer:function(n,r,o){var u=zi();return r=o!==void 0?o(r):r,u.memoizedState=u.baseState=r,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:r},u.queue=n,n=n.dispatch=b_.bind(null,tn,n),[u.memoizedState,n]},useRef:function(n){var r=zi();return n={current:n},r.memoizedState=n},useState:sm,useDebugValue:$u,useDeferredValue:function(n){return zi().memoizedState=n},useTransition:function(){var n=sm(!1),r=n[0];return n=y_.bind(null,n[1]),zi().memoizedState=n,[r,n]},useMutableSource:function(){},useSyncExternalStore:function(n,r,o){var u=tn,m=zi();if(Jt){if(o===void 0)throw Error(t(407));o=o()}else{if(o=r(),gn===null)throw Error(t(349));(os&30)!==0||em(u,r,o)}m.memoizedState=o;var _={value:o,getSnapshot:r};return m.queue=_,om(nm.bind(null,u,_,n),[n]),u.flags|=2048,oo(9,tm.bind(null,u,_,o,r),void 0,null),o},useId:function(){var n=zi(),r=gn.identifierPrefix;if(Jt){var o=nr,u=tr;o=(u&~(1<<32-Ne(u)-1)).toString(32)+o,r=":"+r+"R"+o,o=so++,0<o&&(r+="H"+o.toString(32)),r+=":"}else o=__++,r=":"+r+"r"+o.toString(32)+":";return n.memoizedState=r},unstable_isNewReconciler:!1},E_={readContext:pi,useCallback:fm,useContext:pi,useEffect:qu,useImperativeHandle:dm,useInsertionEffect:lm,useLayoutEffect:cm,useMemo:hm,useReducer:Wu,useRef:am,useState:function(){return Wu(ao)},useDebugValue:$u,useDeferredValue:function(n){var r=mi();return pm(r,fn.memoizedState,n)},useTransition:function(){var n=Wu(ao)[0],r=mi().memoizedState;return[n,r]},useMutableSource:Jp,useSyncExternalStore:Qp,useId:mm,unstable_isNewReconciler:!1},w_={readContext:pi,useCallback:fm,useContext:pi,useEffect:qu,useImperativeHandle:dm,useInsertionEffect:lm,useLayoutEffect:cm,useMemo:hm,useReducer:Xu,useRef:am,useState:function(){return Xu(ao)},useDebugValue:$u,useDeferredValue:function(n){var r=mi();return fn===null?r.memoizedState=n:pm(r,fn.memoizedState,n)},useTransition:function(){var n=Xu(ao)[0],r=mi().memoizedState;return[n,r]},useMutableSource:Jp,useSyncExternalStore:Qp,useId:mm,unstable_isNewReconciler:!1};function Ci(n,r){if(n&&n.defaultProps){r=q({},r),n=n.defaultProps;for(var o in n)r[o]===void 0&&(r[o]=n[o]);return r}return r}function Yu(n,r,o,u){r=n.memoizedState,o=o(u,r),o=o==null?r:q({},r,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var El={isMounted:function(n){return(n=n._reactInternals)?zn(n)===n:!1},enqueueSetState:function(n,r,o){n=n._reactInternals;var u=Vn(),m=Ur(n),_=rr(u,m);_.payload=r,o!=null&&(_.callback=o),r=Pr(n,_,m),r!==null&&(Pi(r,n,m,u),xl(r,n,m))},enqueueReplaceState:function(n,r,o){n=n._reactInternals;var u=Vn(),m=Ur(n),_=rr(u,m);_.tag=1,_.payload=r,o!=null&&(_.callback=o),r=Pr(n,_,m),r!==null&&(Pi(r,n,m,u),xl(r,n,m))},enqueueForceUpdate:function(n,r){n=n._reactInternals;var o=Vn(),u=Ur(n),m=rr(o,u);m.tag=2,r!=null&&(m.callback=r),r=Pr(n,m,u),r!==null&&(Pi(r,n,u,o),xl(r,n,u))}};function _m(n,r,o,u,m,_,C){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(u,_,C):r.prototype&&r.prototype.isPureReactComponent?!qa(o,u)||!qa(m,_):!0}function ym(n,r,o){var u=!1,m=Cr,_=r.contextType;return typeof _=="object"&&_!==null?_=pi(_):(m=$n(r)?ns:Rn.current,u=r.contextTypes,_=(u=u!=null)?Ws(n,m):Cr),r=new r(o,_),n.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,r.updater=El,n.stateNode=r,r._reactInternals=n,u&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=m,n.__reactInternalMemoizedMaskedChildContext=_),r}function bm(n,r,o,u){n=r.state,typeof r.componentWillReceiveProps=="function"&&r.componentWillReceiveProps(o,u),typeof r.UNSAFE_componentWillReceiveProps=="function"&&r.UNSAFE_componentWillReceiveProps(o,u),r.state!==n&&El.enqueueReplaceState(r,r.state,null)}function Ku(n,r,o,u){var m=n.stateNode;m.props=o,m.state=n.memoizedState,m.refs={},Fu(n);var _=r.contextType;typeof _=="object"&&_!==null?m.context=pi(_):(_=$n(r)?ns:Rn.current,m.context=Ws(n,_)),m.state=n.memoizedState,_=r.getDerivedStateFromProps,typeof _=="function"&&(Yu(n,r,_,o),m.state=n.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(r=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),r!==m.state&&El.enqueueReplaceState(m,m.state,null),gl(n,o,m,u),m.state=n.memoizedState),typeof m.componentDidMount=="function"&&(n.flags|=4194308)}function Qs(n,r){try{var o="",u=r;do o+=Ve(u),u=u.return;while(u);var m=o}catch(_){m=`
Error generating stack: `+_.message+`
`+_.stack}return{value:n,source:r,stack:m,digest:null}}function Zu(n,r,o){return{value:n,source:null,stack:o??null,digest:r??null}}function Ju(n,r){try{console.error(r.value)}catch(o){setTimeout(function(){throw o})}}var T_=typeof WeakMap=="function"?WeakMap:Map;function Sm(n,r,o){o=rr(-1,o),o.tag=3,o.payload={element:null};var u=r.value;return o.callback=function(){Pl||(Pl=!0,hd=u),Ju(n,r)},o}function Mm(n,r,o){o=rr(-1,o),o.tag=3;var u=n.type.getDerivedStateFromError;if(typeof u=="function"){var m=r.value;o.payload=function(){return u(m)},o.callback=function(){Ju(n,r)}}var _=n.stateNode;return _!==null&&typeof _.componentDidCatch=="function"&&(o.callback=function(){Ju(n,r),typeof u!="function"&&(Dr===null?Dr=new Set([this]):Dr.add(this));var C=r.stack;this.componentDidCatch(r.value,{componentStack:C!==null?C:""})}),o}function Em(n,r,o){var u=n.pingCache;if(u===null){u=n.pingCache=new T_;var m=new Set;u.set(r,m)}else m=u.get(r),m===void 0&&(m=new Set,u.set(r,m));m.has(o)||(m.add(o),n=z_.bind(null,n,r,o),r.then(n,n))}function wm(n){do{var r;if((r=n.tag===13)&&(r=n.memoizedState,r=r!==null?r.dehydrated!==null:!0),r)return n;n=n.return}while(n!==null);return null}function Tm(n,r,o,u,m){return(n.mode&1)===0?(n===r?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(r=rr(-1,1),r.tag=2,Pr(o,r,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=m,n)}var A_=A.ReactCurrentOwner,Yn=!1;function jn(n,r,o,u){r.child=n===null?Xp(r,null,o,u):Ys(r,n.child,o,u)}function Am(n,r,o,u,m){o=o.render;var _=r.ref;return Zs(r,m),u=Hu(n,r,o,u,_,m),o=Gu(),n!==null&&!Yn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,sr(n,r,m)):(Jt&&o&&Tu(r),r.flags|=1,jn(n,r,u,m),r.child)}function Cm(n,r,o,u,m){if(n===null){var _=o.type;return typeof _=="function"&&!yd(_)&&_.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(r.tag=15,r.type=_,Rm(n,r,_,u,m)):(n=kl(o.type,null,u,r,r.mode,m),n.ref=r.ref,n.return=r,r.child=n)}if(_=n.child,(n.lanes&m)===0){var C=_.memoizedProps;if(o=o.compare,o=o!==null?o:qa,o(C,u)&&n.ref===r.ref)return sr(n,r,m)}return r.flags|=1,n=kr(_,u),n.ref=r.ref,n.return=r,r.child=n}function Rm(n,r,o,u,m){if(n!==null){var _=n.memoizedProps;if(qa(_,u)&&n.ref===r.ref)if(Yn=!1,r.pendingProps=u=_,(n.lanes&m)!==0)(n.flags&131072)!==0&&(Yn=!0);else return r.lanes=n.lanes,sr(n,r,m)}return Qu(n,r,o,u,m)}function Nm(n,r,o){var u=r.pendingProps,m=u.children,_=n!==null?n.memoizedState:null;if(u.mode==="hidden")if((r.mode&1)===0)r.memoizedState={baseLanes:0,cachePool:null,transitions:null},Wt(ta,si),si|=o;else{if((o&1073741824)===0)return n=_!==null?_.baseLanes|o:o,r.lanes=r.childLanes=1073741824,r.memoizedState={baseLanes:n,cachePool:null,transitions:null},r.updateQueue=null,Wt(ta,si),si|=n,null;r.memoizedState={baseLanes:0,cachePool:null,transitions:null},u=_!==null?_.baseLanes:o,Wt(ta,si),si|=u}else _!==null?(u=_.baseLanes|o,r.memoizedState=null):u=o,Wt(ta,si),si|=u;return jn(n,r,m,o),r.child}function Pm(n,r){var o=r.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(r.flags|=512,r.flags|=2097152)}function Qu(n,r,o,u,m){var _=$n(o)?ns:Rn.current;return _=Ws(r,_),Zs(r,m),o=Hu(n,r,o,u,_,m),u=Gu(),n!==null&&!Yn?(r.updateQueue=n.updateQueue,r.flags&=-2053,n.lanes&=~m,sr(n,r,m)):(Jt&&u&&Tu(r),r.flags|=1,jn(n,r,o,m),r.child)}function Lm(n,r,o,u,m){if($n(o)){var _=!0;ll(r)}else _=!1;if(Zs(r,m),r.stateNode===null)Tl(n,r),ym(r,o,u),Ku(r,o,u,m),u=!0;else if(n===null){var C=r.stateNode,O=r.memoizedProps;C.props=O;var V=C.context,de=o.contextType;typeof de=="object"&&de!==null?de=pi(de):(de=$n(o)?ns:Rn.current,de=Ws(r,de));var be=o.getDerivedStateFromProps,Me=typeof be=="function"||typeof C.getSnapshotBeforeUpdate=="function";Me||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(O!==u||V!==de)&&bm(r,C,u,de),Nr=!1;var ye=r.memoizedState;C.state=ye,gl(r,u,C,m),V=r.memoizedState,O!==u||ye!==V||qn.current||Nr?(typeof be=="function"&&(Yu(r,o,be,u),V=r.memoizedState),(O=Nr||_m(r,o,O,u,ye,V,de))?(Me||typeof C.UNSAFE_componentWillMount!="function"&&typeof C.componentWillMount!="function"||(typeof C.componentWillMount=="function"&&C.componentWillMount(),typeof C.UNSAFE_componentWillMount=="function"&&C.UNSAFE_componentWillMount()),typeof C.componentDidMount=="function"&&(r.flags|=4194308)):(typeof C.componentDidMount=="function"&&(r.flags|=4194308),r.memoizedProps=u,r.memoizedState=V),C.props=u,C.state=V,C.context=de,u=O):(typeof C.componentDidMount=="function"&&(r.flags|=4194308),u=!1)}else{C=r.stateNode,$p(n,r),O=r.memoizedProps,de=r.type===r.elementType?O:Ci(r.type,O),C.props=de,Me=r.pendingProps,ye=C.context,V=o.contextType,typeof V=="object"&&V!==null?V=pi(V):(V=$n(o)?ns:Rn.current,V=Ws(r,V));var Ge=o.getDerivedStateFromProps;(be=typeof Ge=="function"||typeof C.getSnapshotBeforeUpdate=="function")||typeof C.UNSAFE_componentWillReceiveProps!="function"&&typeof C.componentWillReceiveProps!="function"||(O!==Me||ye!==V)&&bm(r,C,u,V),Nr=!1,ye=r.memoizedState,C.state=ye,gl(r,u,C,m);var Ye=r.memoizedState;O!==Me||ye!==Ye||qn.current||Nr?(typeof Ge=="function"&&(Yu(r,o,Ge,u),Ye=r.memoizedState),(de=Nr||_m(r,o,de,u,ye,Ye,V)||!1)?(be||typeof C.UNSAFE_componentWillUpdate!="function"&&typeof C.componentWillUpdate!="function"||(typeof C.componentWillUpdate=="function"&&C.componentWillUpdate(u,Ye,V),typeof C.UNSAFE_componentWillUpdate=="function"&&C.UNSAFE_componentWillUpdate(u,Ye,V)),typeof C.componentDidUpdate=="function"&&(r.flags|=4),typeof C.getSnapshotBeforeUpdate=="function"&&(r.flags|=1024)):(typeof C.componentDidUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(r.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(r.flags|=1024),r.memoizedProps=u,r.memoizedState=Ye),C.props=u,C.state=Ye,C.context=V,u=de):(typeof C.componentDidUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(r.flags|=4),typeof C.getSnapshotBeforeUpdate!="function"||O===n.memoizedProps&&ye===n.memoizedState||(r.flags|=1024),u=!1)}return ed(n,r,o,u,_,m)}function ed(n,r,o,u,m,_){Pm(n,r);var C=(r.flags&128)!==0;if(!u&&!C)return m&&kp(r,o,!1),sr(n,r,_);u=r.stateNode,A_.current=r;var O=C&&typeof o.getDerivedStateFromError!="function"?null:u.render();return r.flags|=1,n!==null&&C?(r.child=Ys(r,n.child,null,_),r.child=Ys(r,null,O,_)):jn(n,r,O,_),r.memoizedState=u.state,m&&kp(r,o,!0),r.child}function Dm(n){var r=n.stateNode;r.pendingContext?Up(n,r.pendingContext,r.pendingContext!==r.context):r.context&&Up(n,r.context,!1),ku(n,r.containerInfo)}function Im(n,r,o,u,m){return $s(),Nu(m),r.flags|=256,jn(n,r,o,u),r.child}var td={dehydrated:null,treeContext:null,retryLane:0};function nd(n){return{baseLanes:n,cachePool:null,transitions:null}}function Um(n,r,o){var u=r.pendingProps,m=en.current,_=!1,C=(r.flags&128)!==0,O;if((O=C)||(O=n!==null&&n.memoizedState===null?!1:(m&2)!==0),O?(_=!0,r.flags&=-129):(n===null||n.memoizedState!==null)&&(m|=1),Wt(en,m&1),n===null)return Ru(r),n=r.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((r.mode&1)===0?r.lanes=1:n.data==="$!"?r.lanes=8:r.lanes=1073741824,null):(C=u.children,n=u.fallback,_?(u=r.mode,_=r.child,C={mode:"hidden",children:C},(u&1)===0&&_!==null?(_.childLanes=0,_.pendingProps=C):_=Ol(C,u,0,null),n=fs(n,u,o,null),_.return=r,n.return=r,_.sibling=n,r.child=_,r.child.memoizedState=nd(o),r.memoizedState=td,n):id(r,C));if(m=n.memoizedState,m!==null&&(O=m.dehydrated,O!==null))return C_(n,r,C,u,O,m,o);if(_){_=u.fallback,C=r.mode,m=n.child,O=m.sibling;var V={mode:"hidden",children:u.children};return(C&1)===0&&r.child!==m?(u=r.child,u.childLanes=0,u.pendingProps=V,r.deletions=null):(u=kr(m,V),u.subtreeFlags=m.subtreeFlags&14680064),O!==null?_=kr(O,_):(_=fs(_,C,o,null),_.flags|=2),_.return=r,u.return=r,u.sibling=_,r.child=u,u=_,_=r.child,C=n.child.memoizedState,C=C===null?nd(o):{baseLanes:C.baseLanes|o,cachePool:null,transitions:C.transitions},_.memoizedState=C,_.childLanes=n.childLanes&~o,r.memoizedState=td,u}return _=n.child,n=_.sibling,u=kr(_,{mode:"visible",children:u.children}),(r.mode&1)===0&&(u.lanes=o),u.return=r,u.sibling=null,n!==null&&(o=r.deletions,o===null?(r.deletions=[n],r.flags|=16):o.push(n)),r.child=u,r.memoizedState=null,u}function id(n,r){return r=Ol({mode:"visible",children:r},n.mode,0,null),r.return=n,n.child=r}function wl(n,r,o,u){return u!==null&&Nu(u),Ys(r,n.child,null,o),n=id(r,r.pendingProps.children),n.flags|=2,r.memoizedState=null,n}function C_(n,r,o,u,m,_,C){if(o)return r.flags&256?(r.flags&=-257,u=Zu(Error(t(422))),wl(n,r,C,u)):r.memoizedState!==null?(r.child=n.child,r.flags|=128,null):(_=u.fallback,m=r.mode,u=Ol({mode:"visible",children:u.children},m,0,null),_=fs(_,m,C,null),_.flags|=2,u.return=r,_.return=r,u.sibling=_,r.child=u,(r.mode&1)!==0&&Ys(r,n.child,null,C),r.child.memoizedState=nd(C),r.memoizedState=td,_);if((r.mode&1)===0)return wl(n,r,C,null);if(m.data==="$!"){if(u=m.nextSibling&&m.nextSibling.dataset,u)var O=u.dgst;return u=O,_=Error(t(419)),u=Zu(_,u,void 0),wl(n,r,C,u)}if(O=(C&n.childLanes)!==0,Yn||O){if(u=gn,u!==null){switch(C&-C){case 4:m=2;break;case 16:m=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:m=32;break;case 536870912:m=268435456;break;default:m=0}m=(m&(u.suspendedLanes|C))!==0?0:m,m!==0&&m!==_.retryLane&&(_.retryLane=m,ir(n,m),Pi(u,n,m,-1))}return _d(),u=Zu(Error(t(421))),wl(n,r,C,u)}return m.data==="$?"?(r.flags|=128,r.child=n.child,r=j_.bind(null,n),m._reactRetry=r,null):(n=_.treeContext,ri=Tr(m.nextSibling),ii=r,Jt=!0,Ai=null,n!==null&&(fi[hi++]=tr,fi[hi++]=nr,fi[hi++]=is,tr=n.id,nr=n.overflow,is=r),r=id(r,u.children),r.flags|=4096,r)}function Fm(n,r,o){n.lanes|=r;var u=n.alternate;u!==null&&(u.lanes|=r),Iu(n.return,r,o)}function rd(n,r,o,u,m){var _=n.memoizedState;_===null?n.memoizedState={isBackwards:r,rendering:null,renderingStartTime:0,last:u,tail:o,tailMode:m}:(_.isBackwards=r,_.rendering=null,_.renderingStartTime=0,_.last=u,_.tail=o,_.tailMode=m)}function km(n,r,o){var u=r.pendingProps,m=u.revealOrder,_=u.tail;if(jn(n,r,u.children,o),u=en.current,(u&2)!==0)u=u&1|2,r.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=r.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Fm(n,o,r);else if(n.tag===19)Fm(n,o,r);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===r)break e;for(;n.sibling===null;){if(n.return===null||n.return===r)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}u&=1}if(Wt(en,u),(r.mode&1)===0)r.memoizedState=null;else switch(m){case"forwards":for(o=r.child,m=null;o!==null;)n=o.alternate,n!==null&&vl(n)===null&&(m=o),o=o.sibling;o=m,o===null?(m=r.child,r.child=null):(m=o.sibling,o.sibling=null),rd(r,!1,m,o,_);break;case"backwards":for(o=null,m=r.child,r.child=null;m!==null;){if(n=m.alternate,n!==null&&vl(n)===null){r.child=m;break}n=m.sibling,m.sibling=o,o=m,m=n}rd(r,!0,o,null,_);break;case"together":rd(r,!1,null,null,void 0);break;default:r.memoizedState=null}return r.child}function Tl(n,r){(r.mode&1)===0&&n!==null&&(n.alternate=null,r.alternate=null,r.flags|=2)}function sr(n,r,o){if(n!==null&&(r.dependencies=n.dependencies),ls|=r.lanes,(o&r.childLanes)===0)return null;if(n!==null&&r.child!==n.child)throw Error(t(153));if(r.child!==null){for(n=r.child,o=kr(n,n.pendingProps),r.child=o,o.return=r;n.sibling!==null;)n=n.sibling,o=o.sibling=kr(n,n.pendingProps),o.return=r;o.sibling=null}return r.child}function R_(n,r,o){switch(r.tag){case 3:Dm(r),$s();break;case 5:Zp(r);break;case 1:$n(r.type)&&ll(r);break;case 4:ku(r,r.stateNode.containerInfo);break;case 10:var u=r.type._context,m=r.memoizedProps.value;Wt(pl,u._currentValue),u._currentValue=m;break;case 13:if(u=r.memoizedState,u!==null)return u.dehydrated!==null?(Wt(en,en.current&1),r.flags|=128,null):(o&r.child.childLanes)!==0?Um(n,r,o):(Wt(en,en.current&1),n=sr(n,r,o),n!==null?n.sibling:null);Wt(en,en.current&1);break;case 19:if(u=(o&r.childLanes)!==0,(n.flags&128)!==0){if(u)return km(n,r,o);r.flags|=128}if(m=r.memoizedState,m!==null&&(m.rendering=null,m.tail=null,m.lastEffect=null),Wt(en,en.current),u)break;return null;case 22:case 23:return r.lanes=0,Nm(n,r,o)}return sr(n,r,o)}var Om,sd,Bm,zm;Om=function(n,r){for(var o=r.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===r)break;for(;o.sibling===null;){if(o.return===null||o.return===r)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},sd=function(){},Bm=function(n,r,o,u){var m=n.memoizedProps;if(m!==u){n=r.stateNode,as(Bi.current);var _=null;switch(o){case"input":m=dt(n,m),u=dt(n,u),_=[];break;case"select":m=q({},m,{value:void 0}),u=q({},u,{value:void 0}),_=[];break;case"textarea":m=Nt(n,m),u=Nt(n,u),_=[];break;default:typeof m.onClick!="function"&&typeof u.onClick=="function"&&(n.onclick=sl)}Qe(o,u);var C;o=null;for(de in m)if(!u.hasOwnProperty(de)&&m.hasOwnProperty(de)&&m[de]!=null)if(de==="style"){var O=m[de];for(C in O)O.hasOwnProperty(C)&&(o||(o={}),o[C]="")}else de!=="dangerouslySetInnerHTML"&&de!=="children"&&de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&de!=="autoFocus"&&(a.hasOwnProperty(de)?_||(_=[]):(_=_||[]).push(de,null));for(de in u){var V=u[de];if(O=m!=null?m[de]:void 0,u.hasOwnProperty(de)&&V!==O&&(V!=null||O!=null))if(de==="style")if(O){for(C in O)!O.hasOwnProperty(C)||V&&V.hasOwnProperty(C)||(o||(o={}),o[C]="");for(C in V)V.hasOwnProperty(C)&&O[C]!==V[C]&&(o||(o={}),o[C]=V[C])}else o||(_||(_=[]),_.push(de,o)),o=V;else de==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,O=O?O.__html:void 0,V!=null&&O!==V&&(_=_||[]).push(de,V)):de==="children"?typeof V!="string"&&typeof V!="number"||(_=_||[]).push(de,""+V):de!=="suppressContentEditableWarning"&&de!=="suppressHydrationWarning"&&(a.hasOwnProperty(de)?(V!=null&&de==="onScroll"&&Yt("scroll",n),_||O===V||(_=[])):(_=_||[]).push(de,V))}o&&(_=_||[]).push("style",o);var de=_;(r.updateQueue=de)&&(r.flags|=4)}},zm=function(n,r,o,u){o!==u&&(r.flags|=4)};function lo(n,r){if(!Jt)switch(n.tailMode){case"hidden":r=n.tail;for(var o=null;r!==null;)r.alternate!==null&&(o=r),r=r.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var u=null;o!==null;)o.alternate!==null&&(u=o),o=o.sibling;u===null?r||n.tail===null?n.tail=null:n.tail.sibling=null:u.sibling=null}}function Pn(n){var r=n.alternate!==null&&n.alternate.child===n.child,o=0,u=0;if(r)for(var m=n.child;m!==null;)o|=m.lanes|m.childLanes,u|=m.subtreeFlags&14680064,u|=m.flags&14680064,m.return=n,m=m.sibling;else for(m=n.child;m!==null;)o|=m.lanes|m.childLanes,u|=m.subtreeFlags,u|=m.flags,m.return=n,m=m.sibling;return n.subtreeFlags|=u,n.childLanes=o,r}function N_(n,r,o){var u=r.pendingProps;switch(Au(r),r.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Pn(r),null;case 1:return $n(r.type)&&ol(),Pn(r),null;case 3:return u=r.stateNode,Js(),Kt(qn),Kt(Rn),zu(),u.pendingContext&&(u.context=u.pendingContext,u.pendingContext=null),(n===null||n.child===null)&&(fl(r)?r.flags|=4:n===null||n.memoizedState.isDehydrated&&(r.flags&256)===0||(r.flags|=1024,Ai!==null&&(xd(Ai),Ai=null))),sd(n,r),Pn(r),null;case 5:Ou(r);var m=as(io.current);if(o=r.type,n!==null&&r.stateNode!=null)Bm(n,r,o,u,m),n.ref!==r.ref&&(r.flags|=512,r.flags|=2097152);else{if(!u){if(r.stateNode===null)throw Error(t(166));return Pn(r),null}if(n=as(Bi.current),fl(r)){u=r.stateNode,o=r.type;var _=r.memoizedProps;switch(u[Oi]=r,u[Ja]=_,n=(r.mode&1)!==0,o){case"dialog":Yt("cancel",u),Yt("close",u);break;case"iframe":case"object":case"embed":Yt("load",u);break;case"video":case"audio":for(m=0;m<Ya.length;m++)Yt(Ya[m],u);break;case"source":Yt("error",u);break;case"img":case"image":case"link":Yt("error",u),Yt("load",u);break;case"details":Yt("toggle",u);break;case"input":ot(u,_),Yt("invalid",u);break;case"select":u._wrapperState={wasMultiple:!!_.multiple},Yt("invalid",u);break;case"textarea":K(u,_),Yt("invalid",u)}Qe(o,_),m=null;for(var C in _)if(_.hasOwnProperty(C)){var O=_[C];C==="children"?typeof O=="string"?u.textContent!==O&&(_.suppressHydrationWarning!==!0&&rl(u.textContent,O,n),m=["children",O]):typeof O=="number"&&u.textContent!==""+O&&(_.suppressHydrationWarning!==!0&&rl(u.textContent,O,n),m=["children",""+O]):a.hasOwnProperty(C)&&O!=null&&C==="onScroll"&&Yt("scroll",u)}switch(o){case"input":Ae(u),_t(u,_,!0);break;case"textarea":Ae(u),Ut(u);break;case"select":case"option":break;default:typeof _.onClick=="function"&&(u.onclick=sl)}u=m,r.updateQueue=u,u!==null&&(r.flags|=4)}else{C=m.nodeType===9?m:m.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=F(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=C.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof u.is=="string"?n=C.createElement(o,{is:u.is}):(n=C.createElement(o),o==="select"&&(C=n,u.multiple?C.multiple=!0:u.size&&(C.size=u.size))):n=C.createElementNS(n,o),n[Oi]=r,n[Ja]=u,Om(n,r,!1,!1),r.stateNode=n;e:{switch(C=Oe(o,u),o){case"dialog":Yt("cancel",n),Yt("close",n),m=u;break;case"iframe":case"object":case"embed":Yt("load",n),m=u;break;case"video":case"audio":for(m=0;m<Ya.length;m++)Yt(Ya[m],n);m=u;break;case"source":Yt("error",n),m=u;break;case"img":case"image":case"link":Yt("error",n),Yt("load",n),m=u;break;case"details":Yt("toggle",n),m=u;break;case"input":ot(n,u),m=dt(n,u),Yt("invalid",n);break;case"option":m=u;break;case"select":n._wrapperState={wasMultiple:!!u.multiple},m=q({},u,{value:void 0}),Yt("invalid",n);break;case"textarea":K(n,u),m=Nt(n,u),Yt("invalid",n);break;default:m=u}Qe(o,m),O=m;for(_ in O)if(O.hasOwnProperty(_)){var V=O[_];_==="style"?ve(n,V):_==="dangerouslySetInnerHTML"?(V=V?V.__html:void 0,V!=null&&ce(n,V)):_==="children"?typeof V=="string"?(o!=="textarea"||V!=="")&&he(n,V):typeof V=="number"&&he(n,""+V):_!=="suppressContentEditableWarning"&&_!=="suppressHydrationWarning"&&_!=="autoFocus"&&(a.hasOwnProperty(_)?V!=null&&_==="onScroll"&&Yt("scroll",n):V!=null&&R(n,_,V,C))}switch(o){case"input":Ae(n),_t(n,u,!1);break;case"textarea":Ae(n),Ut(n);break;case"option":u.value!=null&&n.setAttribute("value",""+pe(u.value));break;case"select":n.multiple=!!u.multiple,_=u.value,_!=null?yt(n,!!u.multiple,_,!1):u.defaultValue!=null&&yt(n,!!u.multiple,u.defaultValue,!0);break;default:typeof m.onClick=="function"&&(n.onclick=sl)}switch(o){case"button":case"input":case"select":case"textarea":u=!!u.autoFocus;break e;case"img":u=!0;break e;default:u=!1}}u&&(r.flags|=4)}r.ref!==null&&(r.flags|=512,r.flags|=2097152)}return Pn(r),null;case 6:if(n&&r.stateNode!=null)zm(n,r,n.memoizedProps,u);else{if(typeof u!="string"&&r.stateNode===null)throw Error(t(166));if(o=as(io.current),as(Bi.current),fl(r)){if(u=r.stateNode,o=r.memoizedProps,u[Oi]=r,(_=u.nodeValue!==o)&&(n=ii,n!==null))switch(n.tag){case 3:rl(u.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&rl(u.nodeValue,o,(n.mode&1)!==0)}_&&(r.flags|=4)}else u=(o.nodeType===9?o:o.ownerDocument).createTextNode(u),u[Oi]=r,r.stateNode=u}return Pn(r),null;case 13:if(Kt(en),u=r.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(Jt&&ri!==null&&(r.mode&1)!==0&&(r.flags&128)===0)Hp(),$s(),r.flags|=98560,_=!1;else if(_=fl(r),u!==null&&u.dehydrated!==null){if(n===null){if(!_)throw Error(t(318));if(_=r.memoizedState,_=_!==null?_.dehydrated:null,!_)throw Error(t(317));_[Oi]=r}else $s(),(r.flags&128)===0&&(r.memoizedState=null),r.flags|=4;Pn(r),_=!1}else Ai!==null&&(xd(Ai),Ai=null),_=!0;if(!_)return r.flags&65536?r:null}return(r.flags&128)!==0?(r.lanes=o,r):(u=u!==null,u!==(n!==null&&n.memoizedState!==null)&&u&&(r.child.flags|=8192,(r.mode&1)!==0&&(n===null||(en.current&1)!==0?hn===0&&(hn=3):_d())),r.updateQueue!==null&&(r.flags|=4),Pn(r),null);case 4:return Js(),sd(n,r),n===null&&Ka(r.stateNode.containerInfo),Pn(r),null;case 10:return Du(r.type._context),Pn(r),null;case 17:return $n(r.type)&&ol(),Pn(r),null;case 19:if(Kt(en),_=r.memoizedState,_===null)return Pn(r),null;if(u=(r.flags&128)!==0,C=_.rendering,C===null)if(u)lo(_,!1);else{if(hn!==0||n!==null&&(n.flags&128)!==0)for(n=r.child;n!==null;){if(C=vl(n),C!==null){for(r.flags|=128,lo(_,!1),u=C.updateQueue,u!==null&&(r.updateQueue=u,r.flags|=4),r.subtreeFlags=0,u=o,o=r.child;o!==null;)_=o,n=u,_.flags&=14680066,C=_.alternate,C===null?(_.childLanes=0,_.lanes=n,_.child=null,_.subtreeFlags=0,_.memoizedProps=null,_.memoizedState=null,_.updateQueue=null,_.dependencies=null,_.stateNode=null):(_.childLanes=C.childLanes,_.lanes=C.lanes,_.child=C.child,_.subtreeFlags=0,_.deletions=null,_.memoizedProps=C.memoizedProps,_.memoizedState=C.memoizedState,_.updateQueue=C.updateQueue,_.type=C.type,n=C.dependencies,_.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return Wt(en,en.current&1|2),r.child}n=n.sibling}_.tail!==null&&Qt()>na&&(r.flags|=128,u=!0,lo(_,!1),r.lanes=4194304)}else{if(!u)if(n=vl(C),n!==null){if(r.flags|=128,u=!0,o=n.updateQueue,o!==null&&(r.updateQueue=o,r.flags|=4),lo(_,!0),_.tail===null&&_.tailMode==="hidden"&&!C.alternate&&!Jt)return Pn(r),null}else 2*Qt()-_.renderingStartTime>na&&o!==1073741824&&(r.flags|=128,u=!0,lo(_,!1),r.lanes=4194304);_.isBackwards?(C.sibling=r.child,r.child=C):(o=_.last,o!==null?o.sibling=C:r.child=C,_.last=C)}return _.tail!==null?(r=_.tail,_.rendering=r,_.tail=r.sibling,_.renderingStartTime=Qt(),r.sibling=null,o=en.current,Wt(en,u?o&1|2:o&1),r):(Pn(r),null);case 22:case 23:return vd(),u=r.memoizedState!==null,n!==null&&n.memoizedState!==null!==u&&(r.flags|=8192),u&&(r.mode&1)!==0?(si&1073741824)!==0&&(Pn(r),r.subtreeFlags&6&&(r.flags|=8192)):Pn(r),null;case 24:return null;case 25:return null}throw Error(t(156,r.tag))}function P_(n,r){switch(Au(r),r.tag){case 1:return $n(r.type)&&ol(),n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 3:return Js(),Kt(qn),Kt(Rn),zu(),n=r.flags,(n&65536)!==0&&(n&128)===0?(r.flags=n&-65537|128,r):null;case 5:return Ou(r),null;case 13:if(Kt(en),n=r.memoizedState,n!==null&&n.dehydrated!==null){if(r.alternate===null)throw Error(t(340));$s()}return n=r.flags,n&65536?(r.flags=n&-65537|128,r):null;case 19:return Kt(en),null;case 4:return Js(),null;case 10:return Du(r.type._context),null;case 22:case 23:return vd(),null;case 24:return null;default:return null}}var Al=!1,Ln=!1,L_=typeof WeakSet=="function"?WeakSet:Set,Xe=null;function ea(n,r){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(u){nn(n,r,u)}else o.current=null}function ad(n,r,o){try{o()}catch(u){nn(n,r,u)}}var jm=!1;function D_(n,r){if(vu=qo,n=_p(),uu(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var u=o.getSelection&&o.getSelection();if(u&&u.rangeCount!==0){o=u.anchorNode;var m=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{o.nodeType,_.nodeType}catch{o=null;break e}var C=0,O=-1,V=-1,de=0,be=0,Me=n,ye=null;t:for(;;){for(var Ge;Me!==o||m!==0&&Me.nodeType!==3||(O=C+m),Me!==_||u!==0&&Me.nodeType!==3||(V=C+u),Me.nodeType===3&&(C+=Me.nodeValue.length),(Ge=Me.firstChild)!==null;)ye=Me,Me=Ge;for(;;){if(Me===n)break t;if(ye===o&&++de===m&&(O=C),ye===_&&++be===u&&(V=C),(Ge=Me.nextSibling)!==null)break;Me=ye,ye=Me.parentNode}Me=Ge}o=O===-1||V===-1?null:{start:O,end:V}}else o=null}o=o||{start:0,end:0}}else o=null;for(_u={focusedElem:n,selectionRange:o},qo=!1,Xe=r;Xe!==null;)if(r=Xe,n=r.child,(r.subtreeFlags&1028)!==0&&n!==null)n.return=r,Xe=n;else for(;Xe!==null;){r=Xe;try{var Ye=r.alternate;if((r.flags&1024)!==0)switch(r.tag){case 0:case 11:case 15:break;case 1:if(Ye!==null){var Je=Ye.memoizedProps,an=Ye.memoizedState,re=r.stateNode,$=re.getSnapshotBeforeUpdate(r.elementType===r.type?Je:Ci(r.type,Je),an);re.__reactInternalSnapshotBeforeUpdate=$}break;case 3:var oe=r.stateNode.containerInfo;oe.nodeType===1?oe.textContent="":oe.nodeType===9&&oe.documentElement&&oe.removeChild(oe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Te){nn(r,r.return,Te)}if(n=r.sibling,n!==null){n.return=r.return,Xe=n;break}Xe=r.return}return Ye=jm,jm=!1,Ye}function co(n,r,o){var u=r.updateQueue;if(u=u!==null?u.lastEffect:null,u!==null){var m=u=u.next;do{if((m.tag&n)===n){var _=m.destroy;m.destroy=void 0,_!==void 0&&ad(r,o,_)}m=m.next}while(m!==u)}}function Cl(n,r){if(r=r.updateQueue,r=r!==null?r.lastEffect:null,r!==null){var o=r=r.next;do{if((o.tag&n)===n){var u=o.create;o.destroy=u()}o=o.next}while(o!==r)}}function od(n){var r=n.ref;if(r!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof r=="function"?r(n):r.current=n}}function Vm(n){var r=n.alternate;r!==null&&(n.alternate=null,Vm(r)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(r=n.stateNode,r!==null&&(delete r[Oi],delete r[Ja],delete r[Mu],delete r[m_],delete r[x_])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function Hm(n){return n.tag===5||n.tag===3||n.tag===4}function Gm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||Hm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function ld(n,r,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,r?o.nodeType===8?o.parentNode.insertBefore(n,r):o.insertBefore(n,r):(o.nodeType===8?(r=o.parentNode,r.insertBefore(n,o)):(r=o,r.appendChild(n)),o=o._reactRootContainer,o!=null||r.onclick!==null||(r.onclick=sl));else if(u!==4&&(n=n.child,n!==null))for(ld(n,r,o),n=n.sibling;n!==null;)ld(n,r,o),n=n.sibling}function cd(n,r,o){var u=n.tag;if(u===5||u===6)n=n.stateNode,r?o.insertBefore(n,r):o.appendChild(n);else if(u!==4&&(n=n.child,n!==null))for(cd(n,r,o),n=n.sibling;n!==null;)cd(n,r,o),n=n.sibling}var Sn=null,Ri=!1;function Lr(n,r,o){for(o=o.child;o!==null;)Wm(n,r,o),o=o.sibling}function Wm(n,r,o){if(Pe&&typeof Pe.onCommitFiberUnmount=="function")try{Pe.onCommitFiberUnmount(se,o)}catch{}switch(o.tag){case 5:Ln||ea(o,r);case 6:var u=Sn,m=Ri;Sn=null,Lr(n,r,o),Sn=u,Ri=m,Sn!==null&&(Ri?(n=Sn,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):Sn.removeChild(o.stateNode));break;case 18:Sn!==null&&(Ri?(n=Sn,o=o.stateNode,n.nodeType===8?Su(n.parentNode,o):n.nodeType===1&&Su(n,o),ja(n)):Su(Sn,o.stateNode));break;case 4:u=Sn,m=Ri,Sn=o.stateNode.containerInfo,Ri=!0,Lr(n,r,o),Sn=u,Ri=m;break;case 0:case 11:case 14:case 15:if(!Ln&&(u=o.updateQueue,u!==null&&(u=u.lastEffect,u!==null))){m=u=u.next;do{var _=m,C=_.destroy;_=_.tag,C!==void 0&&((_&2)!==0||(_&4)!==0)&&ad(o,r,C),m=m.next}while(m!==u)}Lr(n,r,o);break;case 1:if(!Ln&&(ea(o,r),u=o.stateNode,typeof u.componentWillUnmount=="function"))try{u.props=o.memoizedProps,u.state=o.memoizedState,u.componentWillUnmount()}catch(O){nn(o,r,O)}Lr(n,r,o);break;case 21:Lr(n,r,o);break;case 22:o.mode&1?(Ln=(u=Ln)||o.memoizedState!==null,Lr(n,r,o),Ln=u):Lr(n,r,o);break;default:Lr(n,r,o)}}function Xm(n){var r=n.updateQueue;if(r!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new L_),r.forEach(function(u){var m=V_.bind(null,n,u);o.has(u)||(o.add(u),u.then(m,m))})}}function Ni(n,r){var o=r.deletions;if(o!==null)for(var u=0;u<o.length;u++){var m=o[u];try{var _=n,C=r,O=C;e:for(;O!==null;){switch(O.tag){case 5:Sn=O.stateNode,Ri=!1;break e;case 3:Sn=O.stateNode.containerInfo,Ri=!0;break e;case 4:Sn=O.stateNode.containerInfo,Ri=!0;break e}O=O.return}if(Sn===null)throw Error(t(160));Wm(_,C,m),Sn=null,Ri=!1;var V=m.alternate;V!==null&&(V.return=null),m.return=null}catch(de){nn(m,r,de)}}if(r.subtreeFlags&12854)for(r=r.child;r!==null;)qm(r,n),r=r.sibling}function qm(n,r){var o=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Ni(r,n),ji(n),u&4){try{co(3,n,n.return),Cl(3,n)}catch(Je){nn(n,n.return,Je)}try{co(5,n,n.return)}catch(Je){nn(n,n.return,Je)}}break;case 1:Ni(r,n),ji(n),u&512&&o!==null&&ea(o,o.return);break;case 5:if(Ni(r,n),ji(n),u&512&&o!==null&&ea(o,o.return),n.flags&32){var m=n.stateNode;try{he(m,"")}catch(Je){nn(n,n.return,Je)}}if(u&4&&(m=n.stateNode,m!=null)){var _=n.memoizedProps,C=o!==null?o.memoizedProps:_,O=n.type,V=n.updateQueue;if(n.updateQueue=null,V!==null)try{O==="input"&&_.type==="radio"&&_.name!=null&&Ce(m,_),Oe(O,C);var de=Oe(O,_);for(C=0;C<V.length;C+=2){var be=V[C],Me=V[C+1];be==="style"?ve(m,Me):be==="dangerouslySetInnerHTML"?ce(m,Me):be==="children"?he(m,Me):R(m,be,Me,de)}switch(O){case"input":mt(m,_);break;case"textarea":yn(m,_);break;case"select":var ye=m._wrapperState.wasMultiple;m._wrapperState.wasMultiple=!!_.multiple;var Ge=_.value;Ge!=null?yt(m,!!_.multiple,Ge,!1):ye!==!!_.multiple&&(_.defaultValue!=null?yt(m,!!_.multiple,_.defaultValue,!0):yt(m,!!_.multiple,_.multiple?[]:"",!1))}m[Ja]=_}catch(Je){nn(n,n.return,Je)}}break;case 6:if(Ni(r,n),ji(n),u&4){if(n.stateNode===null)throw Error(t(162));m=n.stateNode,_=n.memoizedProps;try{m.nodeValue=_}catch(Je){nn(n,n.return,Je)}}break;case 3:if(Ni(r,n),ji(n),u&4&&o!==null&&o.memoizedState.isDehydrated)try{ja(r.containerInfo)}catch(Je){nn(n,n.return,Je)}break;case 4:Ni(r,n),ji(n);break;case 13:Ni(r,n),ji(n),m=n.child,m.flags&8192&&(_=m.memoizedState!==null,m.stateNode.isHidden=_,!_||m.alternate!==null&&m.alternate.memoizedState!==null||(fd=Qt())),u&4&&Xm(n);break;case 22:if(be=o!==null&&o.memoizedState!==null,n.mode&1?(Ln=(de=Ln)||be,Ni(r,n),Ln=de):Ni(r,n),ji(n),u&8192){if(de=n.memoizedState!==null,(n.stateNode.isHidden=de)&&!be&&(n.mode&1)!==0)for(Xe=n,be=n.child;be!==null;){for(Me=Xe=be;Xe!==null;){switch(ye=Xe,Ge=ye.child,ye.tag){case 0:case 11:case 14:case 15:co(4,ye,ye.return);break;case 1:ea(ye,ye.return);var Ye=ye.stateNode;if(typeof Ye.componentWillUnmount=="function"){u=ye,o=ye.return;try{r=u,Ye.props=r.memoizedProps,Ye.state=r.memoizedState,Ye.componentWillUnmount()}catch(Je){nn(u,o,Je)}}break;case 5:ea(ye,ye.return);break;case 22:if(ye.memoizedState!==null){Km(Me);continue}}Ge!==null?(Ge.return=ye,Xe=Ge):Km(Me)}be=be.sibling}e:for(be=null,Me=n;;){if(Me.tag===5){if(be===null){be=Me;try{m=Me.stateNode,de?(_=m.style,typeof _.setProperty=="function"?_.setProperty("display","none","important"):_.display="none"):(O=Me.stateNode,V=Me.memoizedProps.style,C=V!=null&&V.hasOwnProperty("display")?V.display:null,O.style.display=me("display",C))}catch(Je){nn(n,n.return,Je)}}}else if(Me.tag===6){if(be===null)try{Me.stateNode.nodeValue=de?"":Me.memoizedProps}catch(Je){nn(n,n.return,Je)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===n)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===n)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===n)break e;be===Me&&(be=null),Me=Me.return}be===Me&&(be=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:Ni(r,n),ji(n),u&4&&Xm(n);break;case 21:break;default:Ni(r,n),ji(n)}}function ji(n){var r=n.flags;if(r&2){try{e:{for(var o=n.return;o!==null;){if(Hm(o)){var u=o;break e}o=o.return}throw Error(t(160))}switch(u.tag){case 5:var m=u.stateNode;u.flags&32&&(he(m,""),u.flags&=-33);var _=Gm(n);cd(n,_,m);break;case 3:case 4:var C=u.stateNode.containerInfo,O=Gm(n);ld(n,O,C);break;default:throw Error(t(161))}}catch(V){nn(n,n.return,V)}n.flags&=-3}r&4096&&(n.flags&=-4097)}function I_(n,r,o){Xe=n,$m(n)}function $m(n,r,o){for(var u=(n.mode&1)!==0;Xe!==null;){var m=Xe,_=m.child;if(m.tag===22&&u){var C=m.memoizedState!==null||Al;if(!C){var O=m.alternate,V=O!==null&&O.memoizedState!==null||Ln;O=Al;var de=Ln;if(Al=C,(Ln=V)&&!de)for(Xe=m;Xe!==null;)C=Xe,V=C.child,C.tag===22&&C.memoizedState!==null?Zm(m):V!==null?(V.return=C,Xe=V):Zm(m);for(;_!==null;)Xe=_,$m(_),_=_.sibling;Xe=m,Al=O,Ln=de}Ym(n)}else(m.subtreeFlags&8772)!==0&&_!==null?(_.return=m,Xe=_):Ym(n)}}function Ym(n){for(;Xe!==null;){var r=Xe;if((r.flags&8772)!==0){var o=r.alternate;try{if((r.flags&8772)!==0)switch(r.tag){case 0:case 11:case 15:Ln||Cl(5,r);break;case 1:var u=r.stateNode;if(r.flags&4&&!Ln)if(o===null)u.componentDidMount();else{var m=r.elementType===r.type?o.memoizedProps:Ci(r.type,o.memoizedProps);u.componentDidUpdate(m,o.memoizedState,u.__reactInternalSnapshotBeforeUpdate)}var _=r.updateQueue;_!==null&&Kp(r,_,u);break;case 3:var C=r.updateQueue;if(C!==null){if(o=null,r.child!==null)switch(r.child.tag){case 5:o=r.child.stateNode;break;case 1:o=r.child.stateNode}Kp(r,C,o)}break;case 5:var O=r.stateNode;if(o===null&&r.flags&4){o=O;var V=r.memoizedProps;switch(r.type){case"button":case"input":case"select":case"textarea":V.autoFocus&&o.focus();break;case"img":V.src&&(o.src=V.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(r.memoizedState===null){var de=r.alternate;if(de!==null){var be=de.memoizedState;if(be!==null){var Me=be.dehydrated;Me!==null&&ja(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Ln||r.flags&512&&od(r)}catch(ye){nn(r,r.return,ye)}}if(r===n){Xe=null;break}if(o=r.sibling,o!==null){o.return=r.return,Xe=o;break}Xe=r.return}}function Km(n){for(;Xe!==null;){var r=Xe;if(r===n){Xe=null;break}var o=r.sibling;if(o!==null){o.return=r.return,Xe=o;break}Xe=r.return}}function Zm(n){for(;Xe!==null;){var r=Xe;try{switch(r.tag){case 0:case 11:case 15:var o=r.return;try{Cl(4,r)}catch(V){nn(r,o,V)}break;case 1:var u=r.stateNode;if(typeof u.componentDidMount=="function"){var m=r.return;try{u.componentDidMount()}catch(V){nn(r,m,V)}}var _=r.return;try{od(r)}catch(V){nn(r,_,V)}break;case 5:var C=r.return;try{od(r)}catch(V){nn(r,C,V)}}}catch(V){nn(r,r.return,V)}if(r===n){Xe=null;break}var O=r.sibling;if(O!==null){O.return=r.return,Xe=O;break}Xe=r.return}}var U_=Math.ceil,Rl=A.ReactCurrentDispatcher,ud=A.ReactCurrentOwner,xi=A.ReactCurrentBatchConfig,Dt=0,gn=null,cn=null,Mn=0,si=0,ta=Ar(0),hn=0,uo=null,ls=0,Nl=0,dd=0,fo=null,Kn=null,fd=0,na=1/0,ar=null,Pl=!1,hd=null,Dr=null,Ll=!1,Ir=null,Dl=0,ho=0,pd=null,Il=-1,Ul=0;function Vn(){return(Dt&6)!==0?Qt():Il!==-1?Il:Il=Qt()}function Ur(n){return(n.mode&1)===0?1:(Dt&2)!==0&&Mn!==0?Mn&-Mn:v_.transition!==null?(Ul===0&&(Ul=He()),Ul):(n=wt,n!==0||(n=window.event,n=n===void 0?16:Qh(n.type)),n)}function Pi(n,r,o,u){if(50<ho)throw ho=0,pd=null,Error(t(185));St(n,o,u),((Dt&2)===0||n!==gn)&&(n===gn&&((Dt&2)===0&&(Nl|=o),hn===4&&Fr(n,Mn)),Zn(n,u),o===1&&Dt===0&&(r.mode&1)===0&&(na=Qt()+500,cl&&Rr()))}function Zn(n,r){var o=n.callbackNode;Bt(n,r);var u=Gt(n,n===gn?Mn:0);if(u===0)o!==null&&Ua(o),n.callbackNode=null,n.callbackPriority=0;else if(r=u&-u,n.callbackPriority!==r){if(o!=null&&Ua(o),r===1)n.tag===0?g_(Qm.bind(null,n)):Op(Qm.bind(null,n)),h_(function(){(Dt&6)===0&&Rr()}),o=null;else{switch(Ji(u)){case 1:o=Fa;break;case 4:o=N;break;case 16:o=Q;break;case 536870912:o=ae;break;default:o=Q}o=o0(o,Jm.bind(null,n))}n.callbackPriority=r,n.callbackNode=o}}function Jm(n,r){if(Il=-1,Ul=0,(Dt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(ia()&&n.callbackNode!==o)return null;var u=Gt(n,n===gn?Mn:0);if(u===0)return null;if((u&30)!==0||(u&n.expiredLanes)!==0||r)r=Fl(n,u);else{r=u;var m=Dt;Dt|=2;var _=t0();(gn!==n||Mn!==r)&&(ar=null,na=Qt()+500,us(n,r));do try{O_();break}catch(O){e0(n,O)}while(!0);Lu(),Rl.current=_,Dt=m,cn!==null?r=0:(gn=null,Mn=0,r=hn)}if(r!==0){if(r===2&&(m=ln(n),m!==0&&(u=m,r=md(n,m))),r===1)throw o=uo,us(n,0),Fr(n,u),Zn(n,Qt()),o;if(r===6)Fr(n,u);else{if(m=n.current.alternate,(u&30)===0&&!F_(m)&&(r=Fl(n,u),r===2&&(_=ln(n),_!==0&&(u=_,r=md(n,_))),r===1))throw o=uo,us(n,0),Fr(n,u),Zn(n,Qt()),o;switch(n.finishedWork=m,n.finishedLanes=u,r){case 0:case 1:throw Error(t(345));case 2:ds(n,Kn,ar);break;case 3:if(Fr(n,u),(u&130023424)===u&&(r=fd+500-Qt(),10<r)){if(Gt(n,0)!==0)break;if(m=n.suspendedLanes,(m&u)!==u){Vn(),n.pingedLanes|=n.suspendedLanes&m;break}n.timeoutHandle=bu(ds.bind(null,n,Kn,ar),r);break}ds(n,Kn,ar);break;case 4:if(Fr(n,u),(u&4194240)===u)break;for(r=n.eventTimes,m=-1;0<u;){var C=31-Ne(u);_=1<<C,C=r[C],C>m&&(m=C),u&=~_}if(u=m,u=Qt()-u,u=(120>u?120:480>u?480:1080>u?1080:1920>u?1920:3e3>u?3e3:4320>u?4320:1960*U_(u/1960))-u,10<u){n.timeoutHandle=bu(ds.bind(null,n,Kn,ar),u);break}ds(n,Kn,ar);break;case 5:ds(n,Kn,ar);break;default:throw Error(t(329))}}}return Zn(n,Qt()),n.callbackNode===o?Jm.bind(null,n):null}function md(n,r){var o=fo;return n.current.memoizedState.isDehydrated&&(us(n,r).flags|=256),n=Fl(n,r),n!==2&&(r=Kn,Kn=o,r!==null&&xd(r)),n}function xd(n){Kn===null?Kn=n:Kn.push.apply(Kn,n)}function F_(n){for(var r=n;;){if(r.flags&16384){var o=r.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var u=0;u<o.length;u++){var m=o[u],_=m.getSnapshot;m=m.value;try{if(!Ti(_(),m))return!1}catch{return!1}}}if(o=r.child,r.subtreeFlags&16384&&o!==null)o.return=r,r=o;else{if(r===n)break;for(;r.sibling===null;){if(r.return===null||r.return===n)return!0;r=r.return}r.sibling.return=r.return,r=r.sibling}}return!0}function Fr(n,r){for(r&=~dd,r&=~Nl,n.suspendedLanes|=r,n.pingedLanes&=~r,n=n.expirationTimes;0<r;){var o=31-Ne(r),u=1<<o;n[o]=-1,r&=~u}}function Qm(n){if((Dt&6)!==0)throw Error(t(327));ia();var r=Gt(n,0);if((r&1)===0)return Zn(n,Qt()),null;var o=Fl(n,r);if(n.tag!==0&&o===2){var u=ln(n);u!==0&&(r=u,o=md(n,u))}if(o===1)throw o=uo,us(n,0),Fr(n,r),Zn(n,Qt()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=r,ds(n,Kn,ar),Zn(n,Qt()),null}function gd(n,r){var o=Dt;Dt|=1;try{return n(r)}finally{Dt=o,Dt===0&&(na=Qt()+500,cl&&Rr())}}function cs(n){Ir!==null&&Ir.tag===0&&(Dt&6)===0&&ia();var r=Dt;Dt|=1;var o=xi.transition,u=wt;try{if(xi.transition=null,wt=1,n)return n()}finally{wt=u,xi.transition=o,Dt=r,(Dt&6)===0&&Rr()}}function vd(){si=ta.current,Kt(ta)}function us(n,r){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,f_(o)),cn!==null)for(o=cn.return;o!==null;){var u=o;switch(Au(u),u.tag){case 1:u=u.type.childContextTypes,u!=null&&ol();break;case 3:Js(),Kt(qn),Kt(Rn),zu();break;case 5:Ou(u);break;case 4:Js();break;case 13:Kt(en);break;case 19:Kt(en);break;case 10:Du(u.type._context);break;case 22:case 23:vd()}o=o.return}if(gn=n,cn=n=kr(n.current,null),Mn=si=r,hn=0,uo=null,dd=Nl=ls=0,Kn=fo=null,ss!==null){for(r=0;r<ss.length;r++)if(o=ss[r],u=o.interleaved,u!==null){o.interleaved=null;var m=u.next,_=o.pending;if(_!==null){var C=_.next;_.next=m,u.next=C}o.pending=u}ss=null}return n}function e0(n,r){do{var o=cn;try{if(Lu(),_l.current=Ml,yl){for(var u=tn.memoizedState;u!==null;){var m=u.queue;m!==null&&(m.pending=null),u=u.next}yl=!1}if(os=0,xn=fn=tn=null,ro=!1,so=0,ud.current=null,o===null||o.return===null){hn=1,uo=r,cn=null;break}e:{var _=n,C=o.return,O=o,V=r;if(r=Mn,O.flags|=32768,V!==null&&typeof V=="object"&&typeof V.then=="function"){var de=V,be=O,Me=be.tag;if((be.mode&1)===0&&(Me===0||Me===11||Me===15)){var ye=be.alternate;ye?(be.updateQueue=ye.updateQueue,be.memoizedState=ye.memoizedState,be.lanes=ye.lanes):(be.updateQueue=null,be.memoizedState=null)}var Ge=wm(C);if(Ge!==null){Ge.flags&=-257,Tm(Ge,C,O,_,r),Ge.mode&1&&Em(_,de,r),r=Ge,V=de;var Ye=r.updateQueue;if(Ye===null){var Je=new Set;Je.add(V),r.updateQueue=Je}else Ye.add(V);break e}else{if((r&1)===0){Em(_,de,r),_d();break e}V=Error(t(426))}}else if(Jt&&O.mode&1){var an=wm(C);if(an!==null){(an.flags&65536)===0&&(an.flags|=256),Tm(an,C,O,_,r),Nu(Qs(V,O));break e}}_=V=Qs(V,O),hn!==4&&(hn=2),fo===null?fo=[_]:fo.push(_),_=C;do{switch(_.tag){case 3:_.flags|=65536,r&=-r,_.lanes|=r;var re=Sm(_,V,r);Yp(_,re);break e;case 1:O=V;var $=_.type,oe=_.stateNode;if((_.flags&128)===0&&(typeof $.getDerivedStateFromError=="function"||oe!==null&&typeof oe.componentDidCatch=="function"&&(Dr===null||!Dr.has(oe)))){_.flags|=65536,r&=-r,_.lanes|=r;var Te=Mm(_,O,r);Yp(_,Te);break e}}_=_.return}while(_!==null)}i0(o)}catch(nt){r=nt,cn===o&&o!==null&&(cn=o=o.return);continue}break}while(!0)}function t0(){var n=Rl.current;return Rl.current=Ml,n===null?Ml:n}function _d(){(hn===0||hn===3||hn===2)&&(hn=4),gn===null||(ls&268435455)===0&&(Nl&268435455)===0||Fr(gn,Mn)}function Fl(n,r){var o=Dt;Dt|=2;var u=t0();(gn!==n||Mn!==r)&&(ar=null,us(n,r));do try{k_();break}catch(m){e0(n,m)}while(!0);if(Lu(),Dt=o,Rl.current=u,cn!==null)throw Error(t(261));return gn=null,Mn=0,hn}function k_(){for(;cn!==null;)n0(cn)}function O_(){for(;cn!==null&&!Wo();)n0(cn)}function n0(n){var r=a0(n.alternate,n,si);n.memoizedProps=n.pendingProps,r===null?i0(n):cn=r,ud.current=null}function i0(n){var r=n;do{var o=r.alternate;if(n=r.return,(r.flags&32768)===0){if(o=N_(o,r,si),o!==null){cn=o;return}}else{if(o=P_(o,r),o!==null){o.flags&=32767,cn=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{hn=6,cn=null;return}}if(r=r.sibling,r!==null){cn=r;return}cn=r=n}while(r!==null);hn===0&&(hn=5)}function ds(n,r,o){var u=wt,m=xi.transition;try{xi.transition=null,wt=1,B_(n,r,o,u)}finally{xi.transition=m,wt=u}return null}function B_(n,r,o,u){do ia();while(Ir!==null);if((Dt&6)!==0)throw Error(t(327));o=n.finishedWork;var m=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var _=o.lanes|o.childLanes;if(Wn(n,_),n===gn&&(cn=gn=null,Mn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Ll||(Ll=!0,o0(Q,function(){return ia(),null})),_=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||_){_=xi.transition,xi.transition=null;var C=wt;wt=1;var O=Dt;Dt|=4,ud.current=null,D_(n,o),qm(o,n),s_(_u),qo=!!vu,_u=vu=null,n.current=o,I_(o),Zc(),Dt=O,wt=C,xi.transition=_}else n.current=o;if(Ll&&(Ll=!1,Ir=n,Dl=m),_=n.pendingLanes,_===0&&(Dr=null),We(o.stateNode),Zn(n,Qt()),r!==null)for(u=n.onRecoverableError,o=0;o<r.length;o++)m=r[o],u(m.value,{componentStack:m.stack,digest:m.digest});if(Pl)throw Pl=!1,n=hd,hd=null,n;return(Dl&1)!==0&&n.tag!==0&&ia(),_=n.pendingLanes,(_&1)!==0?n===pd?ho++:(ho=0,pd=n):ho=0,Rr(),null}function ia(){if(Ir!==null){var n=Ji(Dl),r=xi.transition,o=wt;try{if(xi.transition=null,wt=16>n?16:n,Ir===null)var u=!1;else{if(n=Ir,Ir=null,Dl=0,(Dt&6)!==0)throw Error(t(331));var m=Dt;for(Dt|=4,Xe=n.current;Xe!==null;){var _=Xe,C=_.child;if((Xe.flags&16)!==0){var O=_.deletions;if(O!==null){for(var V=0;V<O.length;V++){var de=O[V];for(Xe=de;Xe!==null;){var be=Xe;switch(be.tag){case 0:case 11:case 15:co(8,be,_)}var Me=be.child;if(Me!==null)Me.return=be,Xe=Me;else for(;Xe!==null;){be=Xe;var ye=be.sibling,Ge=be.return;if(Vm(be),be===de){Xe=null;break}if(ye!==null){ye.return=Ge,Xe=ye;break}Xe=Ge}}}var Ye=_.alternate;if(Ye!==null){var Je=Ye.child;if(Je!==null){Ye.child=null;do{var an=Je.sibling;Je.sibling=null,Je=an}while(Je!==null)}}Xe=_}}if((_.subtreeFlags&2064)!==0&&C!==null)C.return=_,Xe=C;else e:for(;Xe!==null;){if(_=Xe,(_.flags&2048)!==0)switch(_.tag){case 0:case 11:case 15:co(9,_,_.return)}var re=_.sibling;if(re!==null){re.return=_.return,Xe=re;break e}Xe=_.return}}var $=n.current;for(Xe=$;Xe!==null;){C=Xe;var oe=C.child;if((C.subtreeFlags&2064)!==0&&oe!==null)oe.return=C,Xe=oe;else e:for(C=$;Xe!==null;){if(O=Xe,(O.flags&2048)!==0)try{switch(O.tag){case 0:case 11:case 15:Cl(9,O)}}catch(nt){nn(O,O.return,nt)}if(O===C){Xe=null;break e}var Te=O.sibling;if(Te!==null){Te.return=O.return,Xe=Te;break e}Xe=O.return}}if(Dt=m,Rr(),Pe&&typeof Pe.onPostCommitFiberRoot=="function")try{Pe.onPostCommitFiberRoot(se,n)}catch{}u=!0}return u}finally{wt=o,xi.transition=r}}return!1}function r0(n,r,o){r=Qs(o,r),r=Sm(n,r,1),n=Pr(n,r,1),r=Vn(),n!==null&&(St(n,1,r),Zn(n,r))}function nn(n,r,o){if(n.tag===3)r0(n,n,o);else for(;r!==null;){if(r.tag===3){r0(r,n,o);break}else if(r.tag===1){var u=r.stateNode;if(typeof r.type.getDerivedStateFromError=="function"||typeof u.componentDidCatch=="function"&&(Dr===null||!Dr.has(u))){n=Qs(o,n),n=Mm(r,n,1),r=Pr(r,n,1),n=Vn(),r!==null&&(St(r,1,n),Zn(r,n));break}}r=r.return}}function z_(n,r,o){var u=n.pingCache;u!==null&&u.delete(r),r=Vn(),n.pingedLanes|=n.suspendedLanes&o,gn===n&&(Mn&o)===o&&(hn===4||hn===3&&(Mn&130023424)===Mn&&500>Qt()-fd?us(n,0):dd|=o),Zn(n,r)}function s0(n,r){r===0&&((n.mode&1)===0?r=1:(r=et,et<<=1,(et&130023424)===0&&(et=4194304)));var o=Vn();n=ir(n,r),n!==null&&(St(n,r,o),Zn(n,o))}function j_(n){var r=n.memoizedState,o=0;r!==null&&(o=r.retryLane),s0(n,o)}function V_(n,r){var o=0;switch(n.tag){case 13:var u=n.stateNode,m=n.memoizedState;m!==null&&(o=m.retryLane);break;case 19:u=n.stateNode;break;default:throw Error(t(314))}u!==null&&u.delete(r),s0(n,o)}var a0;a0=function(n,r,o){if(n!==null)if(n.memoizedProps!==r.pendingProps||qn.current)Yn=!0;else{if((n.lanes&o)===0&&(r.flags&128)===0)return Yn=!1,R_(n,r,o);Yn=(n.flags&131072)!==0}else Yn=!1,Jt&&(r.flags&1048576)!==0&&Bp(r,dl,r.index);switch(r.lanes=0,r.tag){case 2:var u=r.type;Tl(n,r),n=r.pendingProps;var m=Ws(r,Rn.current);Zs(r,o),m=Hu(null,r,u,n,m,o);var _=Gu();return r.flags|=1,typeof m=="object"&&m!==null&&typeof m.render=="function"&&m.$$typeof===void 0?(r.tag=1,r.memoizedState=null,r.updateQueue=null,$n(u)?(_=!0,ll(r)):_=!1,r.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,Fu(r),m.updater=El,r.stateNode=m,m._reactInternals=r,Ku(r,u,n,o),r=ed(null,r,u,!0,_,o)):(r.tag=0,Jt&&_&&Tu(r),jn(null,r,m,o),r=r.child),r;case 16:u=r.elementType;e:{switch(Tl(n,r),n=r.pendingProps,m=u._init,u=m(u._payload),r.type=u,m=r.tag=G_(u),n=Ci(u,n),m){case 0:r=Qu(null,r,u,n,o);break e;case 1:r=Lm(null,r,u,n,o);break e;case 11:r=Am(null,r,u,n,o);break e;case 14:r=Cm(null,r,u,Ci(u.type,n),o);break e}throw Error(t(306,u,""))}return r;case 0:return u=r.type,m=r.pendingProps,m=r.elementType===u?m:Ci(u,m),Qu(n,r,u,m,o);case 1:return u=r.type,m=r.pendingProps,m=r.elementType===u?m:Ci(u,m),Lm(n,r,u,m,o);case 3:e:{if(Dm(r),n===null)throw Error(t(387));u=r.pendingProps,_=r.memoizedState,m=_.element,$p(n,r),gl(r,u,null,o);var C=r.memoizedState;if(u=C.element,_.isDehydrated)if(_={element:u,isDehydrated:!1,cache:C.cache,pendingSuspenseBoundaries:C.pendingSuspenseBoundaries,transitions:C.transitions},r.updateQueue.baseState=_,r.memoizedState=_,r.flags&256){m=Qs(Error(t(423)),r),r=Im(n,r,u,o,m);break e}else if(u!==m){m=Qs(Error(t(424)),r),r=Im(n,r,u,o,m);break e}else for(ri=Tr(r.stateNode.containerInfo.firstChild),ii=r,Jt=!0,Ai=null,o=Xp(r,null,u,o),r.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if($s(),u===m){r=sr(n,r,o);break e}jn(n,r,u,o)}r=r.child}return r;case 5:return Zp(r),n===null&&Ru(r),u=r.type,m=r.pendingProps,_=n!==null?n.memoizedProps:null,C=m.children,yu(u,m)?C=null:_!==null&&yu(u,_)&&(r.flags|=32),Pm(n,r),jn(n,r,C,o),r.child;case 6:return n===null&&Ru(r),null;case 13:return Um(n,r,o);case 4:return ku(r,r.stateNode.containerInfo),u=r.pendingProps,n===null?r.child=Ys(r,null,u,o):jn(n,r,u,o),r.child;case 11:return u=r.type,m=r.pendingProps,m=r.elementType===u?m:Ci(u,m),Am(n,r,u,m,o);case 7:return jn(n,r,r.pendingProps,o),r.child;case 8:return jn(n,r,r.pendingProps.children,o),r.child;case 12:return jn(n,r,r.pendingProps.children,o),r.child;case 10:e:{if(u=r.type._context,m=r.pendingProps,_=r.memoizedProps,C=m.value,Wt(pl,u._currentValue),u._currentValue=C,_!==null)if(Ti(_.value,C)){if(_.children===m.children&&!qn.current){r=sr(n,r,o);break e}}else for(_=r.child,_!==null&&(_.return=r);_!==null;){var O=_.dependencies;if(O!==null){C=_.child;for(var V=O.firstContext;V!==null;){if(V.context===u){if(_.tag===1){V=rr(-1,o&-o),V.tag=2;var de=_.updateQueue;if(de!==null){de=de.shared;var be=de.pending;be===null?V.next=V:(V.next=be.next,be.next=V),de.pending=V}}_.lanes|=o,V=_.alternate,V!==null&&(V.lanes|=o),Iu(_.return,o,r),O.lanes|=o;break}V=V.next}}else if(_.tag===10)C=_.type===r.type?null:_.child;else if(_.tag===18){if(C=_.return,C===null)throw Error(t(341));C.lanes|=o,O=C.alternate,O!==null&&(O.lanes|=o),Iu(C,o,r),C=_.sibling}else C=_.child;if(C!==null)C.return=_;else for(C=_;C!==null;){if(C===r){C=null;break}if(_=C.sibling,_!==null){_.return=C.return,C=_;break}C=C.return}_=C}jn(n,r,m.children,o),r=r.child}return r;case 9:return m=r.type,u=r.pendingProps.children,Zs(r,o),m=pi(m),u=u(m),r.flags|=1,jn(n,r,u,o),r.child;case 14:return u=r.type,m=Ci(u,r.pendingProps),m=Ci(u.type,m),Cm(n,r,u,m,o);case 15:return Rm(n,r,r.type,r.pendingProps,o);case 17:return u=r.type,m=r.pendingProps,m=r.elementType===u?m:Ci(u,m),Tl(n,r),r.tag=1,$n(u)?(n=!0,ll(r)):n=!1,Zs(r,o),ym(r,u,m),Ku(r,u,m,o),ed(null,r,u,!0,n,o);case 19:return km(n,r,o);case 22:return Nm(n,r,o)}throw Error(t(156,r.tag))};function o0(n,r){return Qr(n,r)}function H_(n,r,o,u){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=r,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=u,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function gi(n,r,o,u){return new H_(n,r,o,u)}function yd(n){return n=n.prototype,!(!n||!n.isReactComponent)}function G_(n){if(typeof n=="function")return yd(n)?1:0;if(n!=null){if(n=n.$$typeof,n===Z)return 11;if(n===B)return 14}return 2}function kr(n,r){var o=n.alternate;return o===null?(o=gi(n.tag,r,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=r,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,r=n.dependencies,o.dependencies=r===null?null:{lanes:r.lanes,firstContext:r.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function kl(n,r,o,u,m,_){var C=2;if(u=n,typeof n=="function")yd(n)&&(C=1);else if(typeof n=="string")C=5;else e:switch(n){case k:return fs(o.children,m,_,r);case T:C=8,m|=8;break;case U:return n=gi(12,o,r,m|2),n.elementType=U,n.lanes=_,n;case fe:return n=gi(13,o,r,m),n.elementType=fe,n.lanes=_,n;case ne:return n=gi(19,o,r,m),n.elementType=ne,n.lanes=_,n;case X:return Ol(o,m,_,r);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case z:C=10;break e;case j:C=9;break e;case Z:C=11;break e;case B:C=14;break e;case ie:C=16,u=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return r=gi(C,o,r,m),r.elementType=n,r.type=u,r.lanes=_,r}function fs(n,r,o,u){return n=gi(7,n,u,r),n.lanes=o,n}function Ol(n,r,o,u){return n=gi(22,n,u,r),n.elementType=X,n.lanes=o,n.stateNode={isHidden:!1},n}function bd(n,r,o){return n=gi(6,n,null,r),n.lanes=o,n}function Sd(n,r,o){return r=gi(4,n.children!==null?n.children:[],n.key,r),r.lanes=o,r.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},r}function W_(n,r,o,u,m){this.tag=r,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=bn(0),this.expirationTimes=bn(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=bn(0),this.identifierPrefix=u,this.onRecoverableError=m,this.mutableSourceEagerHydrationData=null}function Md(n,r,o,u,m,_,C,O,V){return n=new W_(n,r,o,O,V),r===1?(r=1,_===!0&&(r|=8)):r=0,_=gi(3,null,null,r),n.current=_,_.stateNode=n,_.memoizedState={element:u,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Fu(_),n}function X_(n,r,o){var u=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:L,key:u==null?null:""+u,children:n,containerInfo:r,implementation:o}}function l0(n){if(!n)return Cr;n=n._reactInternals;e:{if(zn(n)!==n||n.tag!==1)throw Error(t(170));var r=n;do{switch(r.tag){case 3:r=r.stateNode.context;break e;case 1:if($n(r.type)){r=r.stateNode.__reactInternalMemoizedMergedChildContext;break e}}r=r.return}while(r!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if($n(o))return Fp(n,o,r)}return r}function c0(n,r,o,u,m,_,C,O,V){return n=Md(o,u,!0,n,m,_,C,O,V),n.context=l0(null),o=n.current,u=Vn(),m=Ur(o),_=rr(u,m),_.callback=r??null,Pr(o,_,m),n.current.lanes=m,St(n,m,u),Zn(n,u),n}function Bl(n,r,o,u){var m=r.current,_=Vn(),C=Ur(m);return o=l0(o),r.context===null?r.context=o:r.pendingContext=o,r=rr(_,C),r.payload={element:n},u=u===void 0?null:u,u!==null&&(r.callback=u),n=Pr(m,r,C),n!==null&&(Pi(n,m,C,_),xl(n,m,C)),C}function zl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function u0(n,r){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<r?o:r}}function Ed(n,r){u0(n,r),(n=n.alternate)&&u0(n,r)}function q_(){return null}var d0=typeof reportError=="function"?reportError:function(n){console.error(n)};function wd(n){this._internalRoot=n}jl.prototype.render=wd.prototype.render=function(n){var r=this._internalRoot;if(r===null)throw Error(t(409));Bl(n,r,null,null)},jl.prototype.unmount=wd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var r=n.containerInfo;cs(function(){Bl(null,n,null,null)}),r[Qi]=null}};function jl(n){this._internalRoot=n}jl.prototype.unstable_scheduleHydration=function(n){if(n){var r=zt();n={blockedOn:null,target:n,priority:r};for(var o=0;o<Mr.length&&r!==0&&r<Mr[o].priority;o++);Mr.splice(o,0,n),o===0&&Zh(n)}};function Td(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function Vl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function f0(){}function $_(n,r,o,u,m){if(m){if(typeof u=="function"){var _=u;u=function(){var de=zl(C);_.call(de)}}var C=c0(r,u,n,0,null,!1,!1,"",f0);return n._reactRootContainer=C,n[Qi]=C.current,Ka(n.nodeType===8?n.parentNode:n),cs(),C}for(;m=n.lastChild;)n.removeChild(m);if(typeof u=="function"){var O=u;u=function(){var de=zl(V);O.call(de)}}var V=Md(n,0,!1,null,null,!1,!1,"",f0);return n._reactRootContainer=V,n[Qi]=V.current,Ka(n.nodeType===8?n.parentNode:n),cs(function(){Bl(r,V,o,u)}),V}function Hl(n,r,o,u,m){var _=o._reactRootContainer;if(_){var C=_;if(typeof m=="function"){var O=m;m=function(){var V=zl(C);O.call(V)}}Bl(r,C,n,m)}else C=$_(o,r,n,m,u);return zl(C)}Ot=function(n){switch(n.tag){case 3:var r=n.stateNode;if(r.current.memoizedState.isDehydrated){var o=Pt(r.pendingLanes);o!==0&&(Xn(r,o|1),Zn(r,Qt()),(Dt&6)===0&&(na=Qt()+500,Rr()))}break;case 13:cs(function(){var u=ir(n,1);if(u!==null){var m=Vn();Pi(u,n,1,m)}}),Ed(n,1)}},$t=function(n){if(n.tag===13){var r=ir(n,134217728);if(r!==null){var o=Vn();Pi(r,n,134217728,o)}Ed(n,134217728)}},Ei=function(n){if(n.tag===13){var r=Ur(n),o=ir(n,r);if(o!==null){var u=Vn();Pi(o,n,r,u)}Ed(n,r)}},zt=function(){return wt},wi=function(n,r){var o=wt;try{return wt=n,r()}finally{wt=o}},st=function(n,r,o){switch(r){case"input":if(mt(n,o),r=o.name,o.type==="radio"&&r!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+r)+'][type="radio"]'),r=0;r<o.length;r++){var u=o[r];if(u!==n&&u.form===n.form){var m=al(u);if(!m)throw Error(t(90));at(u),mt(u,m)}}}break;case"textarea":yn(n,o);break;case"select":r=o.value,r!=null&&yt(n,!!o.multiple,r,!1)}},Be=gd,_e=cs;var Y_={usingClientEntryPoint:!1,Events:[Qa,Hs,al,ge,Ue,gd]},po={findFiberByHostInstance:ts,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},K_={bundleType:po.bundleType,version:po.version,rendererPackageName:po.rendererPackageName,rendererConfig:po.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:A.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=Jr(n),n===null?null:n.stateNode},findFiberByHostInstance:po.findFiberByHostInstance||q_,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gl.isDisabled&&Gl.supportsFiber)try{se=Gl.inject(K_),Pe=Gl}catch{}}return Jn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Y_,Jn.createPortal=function(n,r){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Td(r))throw Error(t(200));return X_(n,r,null,o)},Jn.createRoot=function(n,r){if(!Td(n))throw Error(t(299));var o=!1,u="",m=d0;return r!=null&&(r.unstable_strictMode===!0&&(o=!0),r.identifierPrefix!==void 0&&(u=r.identifierPrefix),r.onRecoverableError!==void 0&&(m=r.onRecoverableError)),r=Md(n,1,!1,null,null,o,!1,u,m),n[Qi]=r.current,Ka(n.nodeType===8?n.parentNode:n),new wd(r)},Jn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var r=n._reactInternals;if(r===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=Jr(r),n=n===null?null:n.stateNode,n},Jn.flushSync=function(n){return cs(n)},Jn.hydrate=function(n,r,o){if(!Vl(r))throw Error(t(200));return Hl(null,n,r,!0,o)},Jn.hydrateRoot=function(n,r,o){if(!Td(n))throw Error(t(405));var u=o!=null&&o.hydratedSources||null,m=!1,_="",C=d0;if(o!=null&&(o.unstable_strictMode===!0&&(m=!0),o.identifierPrefix!==void 0&&(_=o.identifierPrefix),o.onRecoverableError!==void 0&&(C=o.onRecoverableError)),r=c0(r,null,n,1,o??null,m,!1,_,C),n[Qi]=r.current,Ka(n),u)for(n=0;n<u.length;n++)o=u[n],m=o._getVersion,m=m(o._source),r.mutableSourceEagerHydrationData==null?r.mutableSourceEagerHydrationData=[o,m]:r.mutableSourceEagerHydrationData.push(o,m);return new jl(r)},Jn.render=function(n,r,o){if(!Vl(r))throw Error(t(200));return Hl(null,n,r,!1,o)},Jn.unmountComponentAtNode=function(n){if(!Vl(n))throw Error(t(40));return n._reactRootContainer?(cs(function(){Hl(null,null,n,!1,function(){n._reactRootContainer=null,n[Qi]=null})}),!0):!1},Jn.unstable_batchedUpdates=gd,Jn.unstable_renderSubtreeIntoContainer=function(n,r,o,u){if(!Vl(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Hl(n,r,o,!1,u)},Jn.version="18.3.1-next-f1338f8080-20240426",Jn}var y0;function sy(){if(y0)return Rd.exports;y0=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(e){console.error(e)}}return i(),Rd.exports=ry(),Rd.exports}var b0;function ay(){if(b0)return Wl;b0=1;var i=sy();return Wl.createRoot=i.createRoot,Wl.hydrateRoot=i.hydrateRoot,Wl}var oy=ay();const ly=Gx(oy);function Wx(i,e){return function(){return i.apply(e,arguments)}}const{toString:cy}=Object.prototype,{getPrototypeOf:Ma}=Object,{iterator:Do,toStringTag:Xx}=Symbol,Cc=(({hasOwnProperty:i})=>(e,t)=>i.call(e,t))(Object.prototype),Ro=(i,e)=>{let t=i;const s=[];for(;t!=null&&t!==Object.prototype;){if(s.indexOf(t)!==-1)return!1;if(s.push(t),Cc(t,e))return!0;t=Ma(t)}return!1},uy=(i,e)=>i!=null&&Ro(i,e)?i[e]:void 0,gh=(i=>e=>{const t=cy.call(e);return i[t]||(i[t]=t.slice(8,-1).toLowerCase())})(Object.create(null)),Mi=i=>(i=i.toLowerCase(),e=>gh(e)===i),jc=i=>e=>typeof e===i,{isArray:Es}=Array,ws=jc("undefined");function Ca(i){return i!==null&&!ws(i)&&i.constructor!==null&&!ws(i.constructor)&&ei(i.constructor.isBuffer)&&i.constructor.isBuffer(i)}const qx=Mi("ArrayBuffer");function dy(i){let e;return typeof ArrayBuffer<"u"&&ArrayBuffer.isView?e=ArrayBuffer.isView(i):e=i&&i.buffer&&qx(i.buffer),e}const fy=jc("string"),ei=jc("function"),$x=jc("number"),Ra=i=>i!==null&&typeof i=="object",hy=i=>i===!0||i===!1,_c=i=>{if(!Ra(i))return!1;const e=Ma(i);return(e===null||e===Object.prototype||Ma(e)===null)&&!Ro(i,Xx)&&!Ro(i,Do)},py=i=>{if(!Ra(i)||Ca(i))return!1;try{return Object.keys(i).length===0&&Object.getPrototypeOf(i)===Object.prototype}catch{return!1}},my=Mi("Date"),xy=Mi("File"),gy=i=>!!(i&&typeof i.uri<"u"),vy=i=>i&&typeof i.getParts<"u",_y=Mi("Blob"),yy=Mi("FileList"),by=Mi("Set"),Sy=i=>Ra(i)&&ei(i.pipe);function My(){return typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{}}const S0=My(),M0=typeof S0.FormData<"u"?S0.FormData:void 0,Ey=i=>{if(!i)return!1;if(M0&&i instanceof M0)return!0;const e=Ma(i);if(!e||e===Object.prototype||!ei(i.append))return!1;const t=gh(i);return t==="formdata"||t==="object"&&ei(i.toString)&&i.toString()==="[object FormData]"},wy=Mi("URLSearchParams"),[Ty,Ay,Cy,Ry]=["ReadableStream","Request","Response","Headers"].map(Mi),Ny=i=>i.trim?i.trim():i.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g,"");function Io(i,e,{allOwnKeys:t=!1}={}){if(i===null||typeof i>"u")return;let s,a;if(typeof i!="object"&&(i=[i]),Es(i))for(s=0,a=i.length;s<a;s++)e.call(null,i[s],s,i);else{if(Ca(i))return;const l=t?Object.getOwnPropertyNames(i):Object.keys(i),c=l.length;let f;for(s=0;s<c;s++)f=l[s],e.call(null,i[f],f,i)}}function Yx(i,e){if(Ca(i))return null;e=e.toLowerCase();const t=Object.keys(i);let s=t.length,a;for(;s-- >0;)if(a=t[s],e===a.toLowerCase())return a;return null}const ys=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:global,Kx=i=>!ws(i)&&i!==ys;function _f(...i){const{caseless:e,skipUndefined:t}=Kx(this)&&this||{},s={},a=(l,c)=>{if(c==="__proto__"||c==="constructor"||c==="prototype")return;const f=e&&typeof c=="string"&&Yx(s,c)||c,h=Cc(s,f)?s[f]:void 0;_c(h)&&_c(l)?s[f]=_f(h,l):_c(l)?s[f]=_f({},l):Es(l)?s[f]=l.slice():(!t||!ws(l))&&(s[f]=l)};for(let l=0,c=i.length;l<c;l++){const f=i[l];if(!f||Ca(f)||(Io(f,a),typeof f!="object"||Es(f)))continue;const h=Object.getOwnPropertySymbols(f);for(let p=0;p<h.length;p++){const x=h[p];Vy.call(f,x)&&a(f[x],x)}}return s}const Py=(i,e,t,{allOwnKeys:s}={})=>(Io(e,(a,l)=>{t&&ei(a)?Object.defineProperty(i,l,{__proto__:null,value:Wx(a,t),writable:!0,enumerable:!0,configurable:!0}):Object.defineProperty(i,l,{__proto__:null,value:a,writable:!0,enumerable:!0,configurable:!0})},{allOwnKeys:s}),i),Ly=i=>(i.charCodeAt(0)===65279&&(i=i.slice(1)),i),Dy=(i,e,t,s)=>{i.prototype=Object.create(e.prototype,s),Object.defineProperty(i.prototype,"constructor",{__proto__:null,value:i,writable:!0,enumerable:!1,configurable:!0}),Object.defineProperty(i,"super",{__proto__:null,value:e.prototype}),t&&Object.assign(i.prototype,t)},Iy=(i,e,t,s)=>{let a,l,c;const f={};if(e=e||{},i==null)return e;do{for(a=Object.getOwnPropertyNames(i),l=a.length;l-- >0;)c=a[l],(!s||s(c,i,e))&&!f[c]&&(e[c]=i[c],f[c]=!0);i=t!==!1&&Ma(i)}while(i&&(!t||t(i,e))&&i!==Object.prototype);return e},Uy=(i,e,t)=>{i=String(i),(t===void 0||t>i.length)&&(t=i.length),t-=e.length;const s=i.indexOf(e,t);return s!==-1&&s===t},Fy=i=>{if(!i)return null;if(Es(i))return i;let e=i.length;if(!$x(e))return null;const t=new Array(e);for(;e-- >0;)t[e]=i[e];return t},ky=(i=>e=>i&&e instanceof i)(typeof Uint8Array<"u"&&Ma(Uint8Array)),Oy=(i,e)=>{const s=(i&&i[Do]).call(i);let a;for(;(a=s.next())&&!a.done;){const l=a.value;e.call(i,l[0],l[1])}},By=(i,e)=>{let t;const s=[];for(;(t=i.exec(e))!==null;)s.push(t);return s},zy=Mi("HTMLFormElement"),jy=i=>i.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g,function(t,s,a){return s.toUpperCase()+a}),{propertyIsEnumerable:Vy}=Object.prototype,Hy=Mi("RegExp"),Zx=(i,e)=>{const t=Object.getOwnPropertyDescriptors(i),s={};Io(t,(a,l)=>{let c;(c=e(a,l,i))!==!1&&(s[l]=c||a)}),Object.defineProperties(i,s)},Gy=i=>{Zx(i,(e,t)=>{if(ei(i)&&["arguments","caller","callee"].includes(t))return!1;const s=i[t];if(ei(s)){if(e.enumerable=!1,"writable"in e){e.writable=!1;return}e.set||(e.set=()=>{throw Error("Can not rewrite read-only method '"+t+"'")})}})},Wy=(i,e)=>{const t={},s=a=>{a.forEach(l=>{t[l]=!0})};return Es(i)?s(i):s(String(i).split(e)),t},Xy=()=>{},qy=(i,e)=>i!=null&&Number.isFinite(i=+i)?i:e;function $y(i){return!!(i&&ei(i.append)&&i[Xx]==="FormData"&&i[Do])}const Yy=i=>{const e=new WeakSet,t=s=>{if(Ra(s)){if(e.has(s))return;if(Ca(s))return s;if(!("toJSON"in s)){e.add(s);let a;if(by(s)){a=[];for(const l of s){const c=t(l);!ws(c)&&a.push(c)}}else a=Es(s)?[]:{},Io(s,(l,c)=>{const f=t(l);!ws(f)&&(a[c]=f)});return e.delete(s),a}}return s};return t(i)},Ky=Mi("AsyncFunction"),Zy=i=>i&&(Ra(i)||ei(i))&&ei(i.then)&&ei(i.catch),Jx=((i,e)=>i?setImmediate:e?((t,s)=>(ys.addEventListener("message",({source:a,data:l})=>{a===ys&&l===t&&s.length&&s.shift()()},!1),a=>{s.push(a),ys.postMessage(t,"*")}))(`axios@${Math.random()}`,[]):t=>setTimeout(t))(typeof setImmediate=="function",ei(ys.postMessage)),Jy=typeof queueMicrotask<"u"?queueMicrotask.bind(ys):typeof process<"u"&&process.nextTick||Jx,Qx=i=>i!=null&&ei(i[Do]),Qy=i=>i!=null&&Ro(i,Do)&&Qx(i),G={isArray:Es,isArrayBuffer:qx,isBuffer:Ca,isFormData:Ey,isArrayBufferView:dy,isString:fy,isNumber:$x,isBoolean:hy,isObject:Ra,isPlainObject:_c,isEmptyObject:py,isReadableStream:Ty,isRequest:Ay,isResponse:Cy,isHeaders:Ry,isUndefined:ws,isDate:my,isFile:xy,isReactNativeBlob:gy,isReactNative:vy,isBlob:_y,isRegExp:Hy,isFunction:ei,isStream:Sy,isURLSearchParams:wy,isTypedArray:ky,isFileList:yy,forEach:Io,merge:_f,extend:Py,trim:Ny,stripBOM:Ly,inherits:Dy,toFlatObject:Iy,kindOf:gh,kindOfTest:Mi,endsWith:Uy,toArray:Fy,forEachEntry:Oy,matchAll:By,isHTMLForm:zy,hasOwnProperty:Cc,hasOwnProp:Cc,hasOwnInPrototypeChain:Ro,getSafeProp:uy,reduceDescriptors:Zx,freezeMethods:Gy,toObjectSet:Wy,toCamelCase:jy,noop:Xy,toFiniteNumber:qy,findKey:Yx,global:ys,isContextDefined:Kx,isSpecCompliantForm:$y,toJSONObject:Yy,isAsyncFn:Ky,isThenable:Zy,setImmediate:Jx,asap:Jy,isIterable:Qx,isSafeIterable:Qy},eb=G.toObjectSet(["age","authorization","content-length","content-type","etag","expires","from","host","if-modified-since","if-unmodified-since","last-modified","location","max-forwards","proxy-authorization","referer","retry-after","user-agent"]),tb=i=>{const e={};let t,s,a;return i&&i.split(`
`).forEach(function(c){a=c.indexOf(":"),t=c.substring(0,a).trim().toLowerCase(),s=c.substring(a+1).trim();const f=G.hasOwnProp(e,t);!t||f&&G.hasOwnProp(eb,t)||(t==="set-cookie"?f?e[t].push(s):e[t]=[s]:e[t]=f?e[t]+", "+s:s)}),e};function nb(i){let e=0,t=i.length;for(;e<t;){const s=i.charCodeAt(e);if(s!==9&&s!==32)break;e+=1}for(;t>e;){const s=i.charCodeAt(t-1);if(s!==9&&s!==32)break;t-=1}return e===0&&t===i.length?i:i.slice(e,t)}const ib=new RegExp("[\\u0000-\\u0008\\u000a-\\u001f\\u007f]+","g"),rb=new RegExp("[^\\u0009\\u0020-\\u007e\\u0080-\\u00ff]+","g");function vh(i,e){return G.isArray(i)?i.map(t=>vh(t,e)):nb(String(i).replace(e,""))}const sb=i=>vh(i,ib),ab=i=>vh(i,rb);function eg(i){const e=Object.create(null);return G.forEach(i.toJSON(),(t,s)=>{e[s]=ab(t)}),e}const E0=Symbol("internals");function xo(i){return i&&String(i).trim().toLowerCase()}function yc(i){return i===!1||i==null?i:G.isArray(i)?i.map(yc):sb(String(i))}function ob(i){const e=Object.create(null),t=/([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;let s;for(;s=t.exec(i);)e[s[1]]=s[2];return e}const lb=/^[!#$%&'*+\-.^_`|~0-9A-Za-z]+$/;function Ld(i){let e=0,t=i.length;for(;e<t;){const s=i.charCodeAt(e);if(s!==9&&s!==32)break;e+=1}for(;t>e;){const s=i.charCodeAt(t-1);if(s!==9&&s!==32)break;t-=1}return e===0&&t===i.length?i:i.slice(e,t)}function cb(i){const e=i.length-1;if(e<1||i.charCodeAt(0)!==34||i.charCodeAt(e)!==34)return i;let t="";for(let s=1;s<e;s++){const a=i.charCodeAt(s);if(a===34||a===92&&(s+=1,s>=e))return i;t+=i[s]}return t}function ub(i){const e=Object.create(null),t=String(i);let s=0,a=!1,l=!1;function c(f){const h=Ld(t.slice(s,f)),p=h.indexOf("=");if(p<1)return;const x=Ld(h.slice(0,p));if(!lb.test(x))return;const v=x.toLowerCase();if(v==="__proto__"||v==="constructor"||v==="prototype")return;const g=Ld(h.slice(p+1));e[v]=cb(g)}for(let f=0;f<t.length;f++){const h=t.charCodeAt(f);a?l?l=!1:h===92?l=!0:h===34&&(a=!1):h===34?a=!0:(h===44||h===59)&&(c(f),s=f+1)}return c(t.length),e}const db=i=>/^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(i.trim());function Dd(i,e,t,s,a){if(G.isFunction(s))return s.call(this,e,t);if(a&&(e=t),!!G.isString(e)){if(G.isString(s))return e.indexOf(s)!==-1;if(G.isRegExp(s))return s.test(e)}}function fb(i){return i.trim().toLowerCase().replace(/([a-z\d])(\w*)/g,(e,t,s)=>t.toUpperCase()+s)}function hb(i,e){const t=G.toCamelCase(" "+e);["get","set","has"].forEach(s=>{Object.defineProperty(i,s+t,{__proto__:null,value:function(a,l,c){return this[s].call(this,e,a,l,c)},configurable:!0})})}let On=class{constructor(e){e&&this.set(e)}set(e,t,s){const a=this;function l(f,h,p){const x=xo(h);if(!x)return;const v=G.findKey(a,x);(!v||a[v]===void 0||p===!0||p===void 0&&a[v]!==!1)&&(a[v||h]=yc(f))}const c=(f,h)=>G.forEach(f,(p,x)=>l(p,x,h));if(G.isPlainObject(e)||e instanceof this.constructor)c(e,t);else if(G.isString(e)&&(e=e.trim())&&!db(e))c(tb(e),t);else if(G.isObject(e)&&G.isSafeIterable(e)){let f=Object.create(null),h,p;for(const x of e){if(!G.isArray(x))throw new TypeError("Object iterator must return a key-value pair");p=x[0],G.hasOwnProp(f,p)?(h=f[p],f[p]=G.isArray(h)?[...h,x[1]]:[h,x[1]]):f[p]=x[1]}c(f,t)}else e!=null&&l(t,e,s);return this}get(e,t){if(e=xo(e),e){const s=G.findKey(this,e);if(s){const a=this[s];if(!t)return a;if(t===!0)return ob(a);if(G.isFunction(t))return t.call(this,a,s);if(G.isRegExp(t))return t.exec(a);throw new TypeError("parser must be boolean|regexp|function")}}}has(e,t){if(e=xo(e),e){const s=G.findKey(this,e);return!!(s&&this[s]!==void 0&&(!t||Dd(this,this[s],s,t)))}return!1}delete(e,t){const s=this;let a=!1;function l(c){if(c=xo(c),c){const f=G.findKey(s,c);f&&(!t||Dd(s,s[f],f,t))&&(delete s[f],a=!0)}}return G.isArray(e)?e.forEach(l):l(e),a}clear(e){const t=Object.keys(this);let s=t.length,a=!1;for(;s--;){const l=t[s];(!e||Dd(this,this[l],l,e,!0))&&(delete this[l],a=!0)}return a}normalize(e){const t=this,s={};return G.forEach(this,(a,l)=>{const c=G.findKey(s,l);if(c){t[c]=yc(a),delete t[l];return}const f=e?fb(l):String(l).trim();f!==l&&delete t[l],t[f]=yc(a),s[f]=!0}),this}concat(...e){return this.constructor.concat(this,...e)}toJSON(e){const t=Object.create(null);return G.forEach(this,(s,a)=>{s!=null&&s!==!1&&(t[a]=e&&G.isArray(s)?s.join(", "):s)}),t}[Symbol.iterator](){return Object.entries(this.toJSON())[Symbol.iterator]()}toString(){return Object.entries(this.toJSON()).map(([e,t])=>e+": "+t).join(`
`)}getSetCookie(){const e=this.get("set-cookie");return G.isArray(e)?e:e==null||e===!1?[]:[e]}get[Symbol.toStringTag](){return"AxiosHeaders"}static from(e){return e instanceof this?e:new this(e)}static parseParameters(e){return ub(e)}static concat(e,...t){const s=new this(e);return t.forEach(a=>s.set(a)),s}static accessor(e){const s=(this[E0]=this[E0]={accessors:{}}).accessors,a=this.prototype;function l(c){const f=xo(c);s[f]||(hb(a,c),s[f]=!0)}return G.isArray(e)?e.forEach(l):l(e),this}};On.accessor(["Content-Type","Content-Length","Accept","Accept-Encoding","User-Agent","Authorization"]);G.reduceDescriptors(On.prototype,({value:i},e)=>{let t=e[0].toUpperCase()+e.slice(1);return{get:()=>i,set(s){this[t]=s}}});G.freezeMethods(On);const Rc="[REDACTED ****]";function pb(i){if(G.hasOwnProp(i,"toJSON"))return!0;let e=Object.getPrototypeOf(i);for(;e&&e!==Object.prototype;){if(G.hasOwnProp(e,"toJSON"))return!0;e=Object.getPrototypeOf(e)}return!1}function mb(i,e){const t=new Set(e.map(l=>String(l).toLowerCase())),s=[],a=l=>{if(l===null||typeof l!="object"||G.isBuffer(l))return l;if(s.indexOf(l)!==-1)return;l instanceof On&&(l=l.toJSON()),s.push(l);let c;if(G.isArray(l))c=[],l.forEach((f,h)=>{const p=a(f);G.isUndefined(p)||(c[h]=p)});else{if(!G.isPlainObject(l)&&pb(l))return s.pop(),l;c=Object.create(null);for(const[f,h]of Object.entries(l)){const p=t.has(f.toLowerCase())?Rc:a(h);G.isUndefined(p)||(c[f]=p)}}return s.pop(),c};return a(i)}function w0(i){try{return String(i)}catch{return""}}function xb(i){return i.errors.map(t=>{try{return t&&t.message?w0(t.message):w0(t)}catch{return""}}).filter(Boolean).join("; ")||i.name||"AggregateError"}let je=class tg extends Error{static from(e,t,s,a,l,c){let f=e.message;!f&&G.isArray(e.errors)&&e.errors.length&&(f=xb(e));const h=new tg(f,t||e.code,s,a,l);return Object.defineProperty(h,"cause",{__proto__:null,value:e,writable:!0,enumerable:!1,configurable:!0}),h.name=e.name,e.status!=null&&h.status==null&&(h.status=e.status),c&&Object.assign(h,c),h}constructor(e,t,s,a,l){super(e),Object.defineProperty(this,"message",{__proto__:null,value:e,enumerable:!0,writable:!0,configurable:!0}),this.name="AxiosError",this.isAxiosError=!0,t&&(this.code=t),s&&(this.config=s),a&&(this.request=a),l&&(this.response=l,this.status=l.status)}toJSON(){const e=this.config,t=e&&G.hasOwnProp(e,"redact")?e.redact:void 0,s=G.isArray(t)&&t.length>0?mb(e,t):G.toJSONObject(e);return{message:this.message,name:this.name,description:this.description,number:this.number,fileName:this.fileName,lineNumber:this.lineNumber,columnNumber:this.columnNumber,stack:this.stack,config:s,code:this.code,status:this.status}}};je.ERR_BAD_OPTION_VALUE="ERR_BAD_OPTION_VALUE";je.ERR_BAD_OPTION="ERR_BAD_OPTION";je.ECONNABORTED="ECONNABORTED";je.ETIMEDOUT="ETIMEDOUT";je.ECONNREFUSED="ECONNREFUSED";je.ERR_NETWORK="ERR_NETWORK";je.ERR_FR_TOO_MANY_REDIRECTS="ERR_FR_TOO_MANY_REDIRECTS";je.ERR_DEPRECATED="ERR_DEPRECATED";je.ERR_BAD_RESPONSE="ERR_BAD_RESPONSE";je.ERR_BAD_REQUEST="ERR_BAD_REQUEST";je.ERR_CANCELED="ERR_CANCELED";je.ERR_NOT_SUPPORT="ERR_NOT_SUPPORT";je.ERR_INVALID_URL="ERR_INVALID_URL";je.ERR_FORM_DATA_DEPTH_EXCEEDED="ERR_FORM_DATA_DEPTH_EXCEEDED";const gb=null,ng=100;function yf(i){return G.isPlainObject(i)||G.isArray(i)}function ig(i){return G.endsWith(i,"[]")?i.slice(0,-2):i}function Id(i,e,t){return i?i.concat(e).map(function(a,l){return a=ig(a),!t&&l?"["+a+"]":a}).join(t?".":""):e}function vb(i){return G.isArray(i)&&!i.some(yf)}const _b=G.toFlatObject(G,{},null,function(e){return/^is[A-Z]/.test(e)});function Vc(i,e,t){if(!G.isObject(i))throw new TypeError("target must be an object");e=e||new FormData,t=G.toFlatObject(t,{metaTokens:!0,dots:!1,indexes:!1},!1,function(P,R){return!G.isUndefined(R[P])});const s=t.metaTokens,a=t.visitor||M,l=t.dots,c=t.indexes,f=t.Blob||typeof Blob<"u"&&Blob,h=t.maxDepth===void 0?ng:t.maxDepth,p=f&&G.isSpecCompliantForm(e),x=[];if(!G.isFunction(a))throw new TypeError("visitor must be a function");function v(y){if(y===null)return"";if(G.isDate(y))return y.toISOString();if(G.isBoolean(y))return y.toString();if(!p&&G.isBlob(y))throw new je("Blob is not supported. Use a Buffer instead.");if(G.isArrayBuffer(y)||G.isTypedArray(y)){if(p&&typeof f=="function")return new f([y]);throw new je("Blob is not supported. Use a Buffer instead.",je.ERR_NOT_SUPPORT)}return y}function g(y){if(y>h)throw new je("Object is too deeply nested ("+y+" levels). Max depth: "+h,je.ERR_FORM_DATA_DEPTH_EXCEEDED)}function S(y,P){if(h===1/0)return JSON.stringify(y);const R=[];return JSON.stringify(y,function(I,L){if(!G.isObject(L))return L;for(;R.length&&R[R.length-1]!==this;)R.pop();return R.push(L),g(P+R.length-1),L})}function M(y,P,R){let A=y;if(G.isReactNative(e)&&G.isReactNativeBlob(y))return e.append(Id(R,P,l),v(y)),!1;if(y&&!R&&typeof y=="object"){if(G.endsWith(P,"{}"))P=s?P:P.slice(0,-2),y=S(y,1);else if(G.isArray(y)&&vb(y)||(G.isFileList(y)||G.endsWith(P,"[]"))&&(A=G.toArray(y)))return P=ig(P),A.forEach(function(L,k){!(G.isUndefined(L)||L===null)&&e.append(c===!0?Id([P],k,l):c===null?P:P+"[]",v(L))}),!1}return yf(y)?!0:(e.append(Id(R,P,l),v(y)),!1)}const E=Object.assign(_b,{defaultVisitor:M,convertValue:v,isVisitable:yf});function b(y,P,R=0){if(!G.isUndefined(y)){if(g(R),x.indexOf(y)!==-1)throw new Error("Circular reference detected in "+P.join("."));x.push(y),G.forEach(y,function(I,L){(!(G.isUndefined(I)||I===null)&&a.call(e,I,G.isString(L)?L.trim():L,P,E))===!0&&b(I,P?P.concat(L):[L],R+1)}),x.pop()}}if(!G.isObject(i))throw new TypeError("data must be an object");return b(i),e}function T0(i){const e={"!":"%21","'":"%27","(":"%28",")":"%29","~":"%7E","%20":"+"};return encodeURIComponent(i).replace(/[!'()~]|%20/g,function(s){return e[s]})}function _h(i,e){this._pairs=[],i&&Vc(i,this,e)}const rg=_h.prototype;rg.append=function(e,t){this._pairs.push([e,t])};rg.toString=function(e){const t=e?s=>e.call(this,s,T0):T0;return this._pairs.map(function(a){return t(a[0])+"="+t(a[1])},"").join("&")};function yb(i){return encodeURIComponent(i).replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",").replace(/%20/g,"+")}function sg(i,e,t){if(!e)return i;i=i||"";const s=G.isFunction(t)?{serialize:t}:t,a=G.getSafeProp(s,"encode")||yb,l=G.getSafeProp(s,"serialize");let c;if(l?c=l(e,s):c=G.isURLSearchParams(e)?e.toString():new _h(e,s).toString(a),c){const f=i.indexOf("#");f!==-1&&(i=i.slice(0,f)),i+=(i.indexOf("?")===-1?"?":"&")+c}return i}class A0{constructor(){this.handlers=[]}use(e,t,s){return this.handlers.push({fulfilled:e,rejected:t,synchronous:s?s.synchronous:!1,runWhen:s?s.runWhen:null}),this.handlers.length-1}eject(e){this.handlers[e]&&(this.handlers[e]=null)}clear(){this.handlers&&(this.handlers=[])}forEach(e){G.forEach(this.handlers,function(s){s!==null&&e(s)})}}const yh={silentJSONParsing:!0,forcedJSONParsing:!0,clarifyTimeoutError:!1,legacyInterceptorReqResOrdering:!0,advertiseZstdAcceptEncoding:!1,validateStatusUndefinedResolves:!0},bb=typeof URLSearchParams<"u"?URLSearchParams:_h,Sb=typeof FormData<"u"?FormData:null,Mb=typeof Blob<"u"?Blob:null,Eb={isBrowser:!0,classes:{URLSearchParams:bb,FormData:Sb,Blob:Mb},protocols:["http","https","file","blob","url","data"]},bh=typeof window<"u"&&typeof document<"u",bf=typeof navigator=="object"&&navigator||void 0,wb=bh&&(!bf||["ReactNative","NativeScript","NS"].indexOf(bf.product)<0),Tb=typeof WorkerGlobalScope<"u"&&self instanceof WorkerGlobalScope&&typeof self.importScripts=="function",Ab=bh&&window.location.href||"http://localhost",Cb=Object.freeze(Object.defineProperty({__proto__:null,hasBrowserEnv:bh,hasStandardBrowserEnv:wb,hasStandardBrowserWebWorkerEnv:Tb,navigator:bf,origin:Ab},Symbol.toStringTag,{value:"Module"})),En={...Cb,...Eb};function Rb(i,e){return Vc(i,new En.classes.URLSearchParams,{visitor:function(t,s,a,l){return En.isNode&&G.isBuffer(t)?(this.append(s,t.toString("base64")),!1):l.defaultVisitor.apply(this,arguments)},...e})}const C0=ng;function ag(i){if(i>C0)throw new je("FormData field is too deeply nested ("+i+" levels). Max depth: "+C0,je.ERR_FORM_DATA_DEPTH_EXCEEDED)}function Nb(i){const e=[],t=/[^.[\]]+|\[([^.[\]]*)]/g;let s;for(;(s=t.exec(i))!==null;)ag(e.length),e.push(s[0]==="[]"?"":s[1]||s[0]);return e}function Pb(i){const e={},t=Object.keys(i);let s;const a=t.length;let l;for(s=0;s<a;s++)l=t[s],e[l]=i[l];return e}function og(i){function e(t,s,a,l){ag(l);let c=t[l++];if(c==="__proto__")return!0;const f=Number.isFinite(+c),h=l>=t.length;return c=!c&&G.isArray(a)?a.length:c,h?(G.hasOwnProp(a,c)?a[c]=G.isArray(a[c])?a[c].concat(s):[a[c],s]:a[c]=s,!f):((!G.hasOwnProp(a,c)||!G.isObject(a[c]))&&(a[c]=[]),e(t,s,a[c],l)&&G.isArray(a[c])&&(a[c]=Pb(a[c])),!f)}if(G.isFormData(i)&&G.isFunction(i.entries)){const t={};return G.forEachEntry(i,(s,a)=>{e(Nb(s),a,t,0)}),t}return null}const ra=(i,e)=>i!=null&&G.hasOwnProp(i,e)?i[e]:void 0;function Lb(i,e,t){if(G.isString(i))try{return(e||JSON.parse)(i),G.trim(i)}catch(s){if(s.name!=="SyntaxError")throw s}return(t||JSON.stringify)(i)}const Uo={transitional:yh,adapter:["xhr","http","fetch"],transformRequest:[function(e,t){const s=t.getContentType()||"",a=s.indexOf("application/json")>-1,l=G.isObject(e);if(l&&G.isHTMLForm(e)&&(e=new FormData(e)),G.isFormData(e))return a?JSON.stringify(og(e)):e;if(G.isArrayBuffer(e)||G.isBuffer(e)||G.isStream(e)||G.isFile(e)||G.isBlob(e)||G.isReadableStream(e))return e;if(G.isArrayBufferView(e))return e.buffer;if(G.isURLSearchParams(e))return t.setContentType("application/x-www-form-urlencoded;charset=utf-8",!1),e.toString();let f;if(l){const h=ra(this,"formSerializer");if(s.indexOf("application/x-www-form-urlencoded")>-1)return Rb(e,h).toString();if((f=G.isFileList(e))||s.indexOf("multipart/form-data")>-1){const p=ra(this,"env"),x=p&&p.FormData;return Vc(f?{"files[]":e}:e,x&&new x,h)}}return l||a?(t.setContentType("application/json",!1),Lb(e)):e}],transformResponse:[function(e){const t=ra(this,"transitional")||Uo.transitional,s=t&&t.forcedJSONParsing,a=ra(this,"responseType"),l=a==="json";if(G.isResponse(e)||G.isReadableStream(e))return e;if(e&&G.isString(e)&&(s&&!a||l)){const f=!(t&&t.silentJSONParsing)&&l;try{return JSON.parse(e,ra(this,"parseReviver"))}catch(h){if(f)throw h.name==="SyntaxError"?je.from(h,je.ERR_BAD_RESPONSE,this,null,ra(this,"response")):h}}return e}],timeout:0,xsrfCookieName:"XSRF-TOKEN",xsrfHeaderName:"X-XSRF-TOKEN",maxContentLength:-1,maxBodyLength:-1,env:{FormData:En.classes.FormData,Blob:En.classes.Blob},validateStatus:function(e){return e>=200&&e<300},headers:{common:{Accept:"application/json, text/plain, */*","Content-Type":void 0}}};G.forEach(["delete","get","head","post","put","patch","query"],i=>{Uo.headers[i]={}});function Ud(i,e){const t=this||Uo,s=e||t,a=On.from(s.headers);let l=s.data;return G.forEach(i,function(f){l=f.call(t,l,a.normalize(),e?e.status:void 0)}),a.normalize(),l}function lg(i){return!!(i&&i.__CANCEL__)}let Fo=class extends je{constructor(e,t,s){super(e??"canceled",je.ERR_CANCELED,t,s),this.name="CanceledError",this.__CANCEL__=!0}};function cg(i,e,t){const s=t.config.validateStatus;!t.status||!s||s(t.status)?i(t):e(new je("Request failed with status code "+t.status,t.status>=400&&t.status<500?je.ERR_BAD_REQUEST:je.ERR_BAD_RESPONSE,t.config,t.request,t))}function Db(i){const e=/^([-+\w]{1,25}):(?:\/\/)?/.exec(i);return e&&e[1]||""}function Ib(i,e){i=i||10;const t=new Array(i),s=new Array(i);let a=0,l=0,c;return e=e!==void 0?e:1e3,function(h){const p=Date.now(),x=s[l];c||(c=p),t[a]=h,s[a]=p;let v=l,g=0;for(;v!==a;)g+=t[v++],v=v%i;if(a=(a+1)%i,a===l&&(l=(l+1)%i),p-c<e)return;const S=x&&p-x;return S?Math.round(g*1e3/S):void 0}}function Ub(i,e){let t=0,s=1e3/e,a,l;const c=(p,x=Date.now())=>{t=x,a=null,l&&(clearTimeout(l),l=null),i(...p)};return[(...p)=>{const x=Date.now(),v=x-t;v>=s?c(p,x):(a=p,l||(l=setTimeout(()=>{l=null,c(a)},s-v)))},()=>a&&c(a)]}const Nc=(i,e,t=3)=>{let s=0;const a=Ib(50,250);return Ub(l=>{if(!l||typeof l.loaded!="number")return;const c=l.loaded,f=l.lengthComputable?l.total:void 0,h=Math.max(0,f!=null?Math.min(c,f):c),p=Math.max(0,h-s),x=a(p);s=Math.max(s,h);const v={loaded:h,total:f,progress:f?h/f:void 0,bytes:p,rate:x||void 0,estimated:x&&f?(f-h)/x:void 0,event:l,lengthComputable:f!=null,[e?"download":"upload"]:!0};i(v)},t)},R0=(i,e)=>{const t=i!=null;return[s=>e[0]({lengthComputable:t,total:i,loaded:s}),e[1]]},N0=(i,e=G.asap)=>(...t)=>e(()=>i(...t)),Fb=En.hasStandardBrowserEnv?((i,e)=>t=>(t=new URL(t,En.origin),i.protocol===t.protocol&&i.host===t.host&&(e||i.port===t.port)))(new URL(En.origin),En.navigator&&/(msie|trident)/i.test(En.navigator.userAgent)):()=>!0,kb=En.hasStandardBrowserEnv?{write(i,e,t,s,a,l,c){if(typeof document>"u")return;const f=[`${i}=${encodeURIComponent(e)}`];G.isNumber(t)&&f.push(`expires=${new Date(t).toUTCString()}`),G.isString(s)&&f.push(`path=${s}`),G.isString(a)&&f.push(`domain=${a}`),l===!0&&f.push("secure"),G.isString(c)&&f.push(`SameSite=${c}`),document.cookie=f.join("; ")},read(i){if(typeof document>"u")return null;const e=document.cookie.split(";");for(let t=0;t<e.length;t++){const s=e[t].replace(/^\s+/,""),a=s.indexOf("=");if(a!==-1&&s.slice(0,a)===i)try{return decodeURIComponent(s.slice(a+1))}catch{return s.slice(a+1)}}return null},remove(i){this.write(i,"",Date.now()-864e5,"/")}}:{write(){},read(){return null},remove(){}};function Ob(i){return typeof i!="string"?!1:/^([a-z][a-z\d+\-.]*:)?\/\//i.test(i)}function Bb(i,e){if(!e)return i;let t=i.length;for(;t>0&&i.charCodeAt(t-1)===47;)t--;return i.slice(0,t)+"/"+e.replace(/^\/+/,"")}const zb=/^https?:(?!\/\/)/i,jb=/[\t\n\r]/g;function Vb(i){let e=0;for(;e<i.length&&i.charCodeAt(e)<=32;)e++;return i.slice(e)}function Hb(i){return Vb(i).replace(jb,"")}function Gb(i){return i&&i.replace(/(^|&)([^=&]*=)?[^&]+/g,(e,t,s="")=>`${t}${s}${Rc}`)}function Wb(i){const e=i.replace(/^(https?:\/{0,2})[^/?#]*@/i,`$1${Rc}@`),t=e.indexOf("#"),a=(t===-1?e:e.slice(0,t)).replace(/([?&][^=&#]*=)[^&#]*/g,`$1${Rc}`);return t===-1?a:`${a}#${Gb(e.slice(t+1))}`}function P0(i,e){if(typeof i=="string"){const t=Hb(i);if(zb.test(t))throw new je(`Invalid URL ${JSON.stringify(Wb(t))}: missing "//" after protocol`,je.ERR_INVALID_URL,e)}}function ug(i,e,t,s){P0(e,s);let a=!Ob(e);return i&&(a||t===!1)?(P0(i,s),Bb(i,e)):e}const L0=i=>i instanceof On?{...i}:i,Xb=i=>Object.getOwnPropertySymbols&&Object.getOwnPropertyDescriptor?Object.keys(i).concat(Object.getOwnPropertySymbols(i).filter(e=>Object.getOwnPropertyDescriptor(i,e).enumerable)):Object.keys(i);function Ts(i,e){i=i||{},e=e||{};const t=Object.create(null);Object.defineProperty(t,"hasOwnProperty",{__proto__:null,value:Object.prototype.hasOwnProperty,enumerable:!1,writable:!0,configurable:!0});function s(x,v,g,S){return G.isPlainObject(x)&&G.isPlainObject(v)?G.merge.call({caseless:S},x,v):G.isPlainObject(v)?G.merge({},v):G.isArray(v)?v.slice():v}function a(x,v,g,S){if(G.isUndefined(v)){if(!G.isUndefined(x))return s(void 0,x,g,S)}else return s(x,v,g,S)}function l(x,v){if(!G.isUndefined(v))return s(void 0,v)}function c(x,v){if(G.isUndefined(v)){if(!G.isUndefined(x))return s(void 0,x)}else return s(void 0,v)}function f(x){const v=G.hasOwnProp(e,"transitional")?e.transitional:void 0;if(!G.isUndefined(v))if(G.isPlainObject(v)){if(G.hasOwnProp(v,x))return v[x]}else return;const g=G.hasOwnProp(i,"transitional")?i.transitional:void 0;if(G.isPlainObject(g)&&G.hasOwnProp(g,x))return g[x]}function h(x,v,g){if(G.hasOwnProp(e,g))return s(x,v);if(G.hasOwnProp(i,g))return s(void 0,x)}const p={url:l,method:l,data:l,baseURL:c,transformRequest:c,transformResponse:c,paramsSerializer:c,timeout:c,timeoutMessage:c,withCredentials:c,withXSRFToken:c,adapter:c,responseType:c,xsrfCookieName:c,xsrfHeaderName:c,onUploadProgress:c,onDownloadProgress:c,decompress:c,maxContentLength:c,maxBodyLength:c,beforeRedirect:c,transport:c,httpAgent:c,httpsAgent:c,cancelToken:c,socketPath:c,allowedSocketPaths:c,responseEncoding:c,validateStatus:h,headers:(x,v,g)=>a(L0(x),L0(v),g,!0)};return G.forEach(Xb({...i,...e}),function(v){if(v==="__proto__"||v==="constructor"||v==="prototype")return;const g=G.hasOwnProp(p,v)?p[v]:a,S=G.hasOwnProp(i,v)?i[v]:void 0,M=G.hasOwnProp(e,v)?e[v]:void 0,E=g(S,M,v);G.isUndefined(E)&&g!==h||(t[v]=E)}),G.hasOwnProp(e,"validateStatus")&&G.isUndefined(e.validateStatus)&&f("validateStatusUndefinedResolves")===!1&&(G.hasOwnProp(i,"validateStatus")?t.validateStatus=s(void 0,i.validateStatus):delete t.validateStatus),t}const qb=["content-type","content-length"];function $b(i,e,t){if(t!=="content-only"){i.set(e);return}Object.entries(e||{}).forEach(([s,a])=>{qb.includes(s.toLowerCase())&&i.set(s,a)})}const Yb=i=>encodeURIComponent(i).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16)));function dg(i){const e=Ts({},i),t=g=>G.hasOwnProp(e,g)?e[g]:void 0,s=t("data");let a=t("withXSRFToken");const l=t("xsrfHeaderName"),c=t("xsrfCookieName");let f=t("headers");const h=t("auth"),p=t("baseURL"),x=t("allowAbsoluteUrls"),v=t("url");if(e.headers=f=On.from(f),e.url=sg(ug(p,v,x,e),t("params"),t("paramsSerializer")),h){const g=G.getSafeProp(h,"username")||"",S=G.getSafeProp(h,"password")||"";try{f.set("Authorization","Basic "+btoa(g+":"+(S?Yb(S):"")))}catch(M){throw je.from(M,je.ERR_BAD_OPTION_VALUE,i)}}if(G.isFormData(s)&&(En.hasStandardBrowserEnv||En.hasStandardBrowserWebWorkerEnv||G.isReactNative(s)?f.setContentType(void 0):G.isFunction(s.getHeaders)&&$b(f,s.getHeaders(),t("formDataHeaderPolicy"))),En.hasStandardBrowserEnv&&(G.isFunction(a)&&(a=a(e)),a===!0||a==null&&Fb(e.url))){const S=l&&c&&kb.read(c);S&&f.set(l,S)}return e}const Kb=typeof XMLHttpRequest<"u",Zb=Kb&&function(i){return new Promise(function(t,s){const a=dg(i);let l=a.data;const c=On.from(a.headers).normalize();let{responseType:f,onUploadProgress:h,onDownloadProgress:p}=a,x,v,g,S,M;function E(){S&&S(),M&&M(),a.cancelToken&&a.cancelToken.unsubscribe(x),a.signal&&a.signal.removeEventListener("abort",x)}let b=new XMLHttpRequest;b.open(a.method.toUpperCase(),a.url,!0),b.timeout=a.timeout;function y(){if(!b)return;const R=On.from("getAllResponseHeaders"in b&&b.getAllResponseHeaders()),I={data:!f||f==="text"||f==="json"?b.responseText:b.response,status:b.status,statusText:b.statusText,headers:R,config:i,request:b};cg(function(k){t(k),E()},function(k){s(k),E()},I),b=null}"onloadend"in b?b.onloadend=y:b.onreadystatechange=function(){!b||b.readyState!==4||b.status===0&&!(b.responseURL&&b.responseURL.startsWith("file:"))||setTimeout(y)},b.onabort=function(){b&&(s(new je("Request aborted",je.ECONNABORTED,i,b)),E(),b=null)},b.onerror=function(A){const I=A&&A.message?A.message:"Network Error",L=new je(I,je.ERR_NETWORK,i,b);L.event=A||null,s(L),E(),b=null},b.ontimeout=function(){let A=a.timeout?"timeout of "+a.timeout+"ms exceeded":"timeout exceeded";const I=a.transitional||yh;a.timeoutErrorMessage&&(A=a.timeoutErrorMessage),s(new je(A,I.clarifyTimeoutError?je.ETIMEDOUT:je.ECONNABORTED,i,b)),E(),b=null},l===void 0&&c.setContentType(null),"setRequestHeader"in b&&G.forEach(eg(c),function(A,I){b.setRequestHeader(I,A)}),G.isUndefined(a.withCredentials)||(b.withCredentials=!!a.withCredentials),f&&f!=="json"&&(b.responseType=a.responseType),p&&([g,M]=Nc(p,!0),b.addEventListener("progress",g)),h&&b.upload&&([v,S]=Nc(h),b.upload.addEventListener("progress",v),b.upload.addEventListener("loadend",S)),(a.cancelToken||a.signal)&&(x=R=>{b&&(s(!R||R.type?new Fo(null,i,b):R),b.abort(),E(),b=null)},a.cancelToken&&a.cancelToken.subscribe(x),a.signal&&(a.signal.aborted?x():a.signal.addEventListener("abort",x)));const P=Db(a.url);if(P&&!En.protocols.includes(P)){s(new je("Unsupported protocol "+P+":",je.ERR_BAD_REQUEST,i)),E();return}b.send(l||null)})},Jb=(i,e)=>{if(i=i?i.filter(Boolean):[],!e&&!i.length)return;const t=new AbortController;let s=!1;const a=function(h){if(!s){s=!0,c();const p=h instanceof Error?h:this.reason;t.abort(p instanceof je?p:new Fo(p instanceof Error?p.message:p))}};let l=e&&setTimeout(()=>{l=null,a(new je(`timeout of ${e}ms exceeded`,je.ETIMEDOUT))},e);const c=()=>{i&&(l&&clearTimeout(l),l=null,i.forEach(h=>{h.unsubscribe?h.unsubscribe(a):h.removeEventListener("abort",a)}),i=null)};i.forEach(h=>{if(!s){if(h.aborted){a.call(h);return}h.addEventListener("abort",a,{once:!0})}});const{signal:f}=t;return f.unsubscribe=()=>G.asap(c),f},Qb=function*(i,e){let t=i.byteLength;if(t<e){yield i;return}let s=0,a;for(;s<t;)a=s+e,yield i.slice(s,a),s=a},eS=async function*(i,e){for await(const t of tS(i))yield*Qb(t,e)},tS=async function*(i){if(i[Symbol.asyncIterator]){yield*i;return}const e=i.getReader();try{for(;;){const{done:t,value:s}=await e.read();if(t)break;yield s}}finally{await e.cancel()}},D0=(i,e,t,s)=>{const a=eS(i,e);let l=0,c,f=h=>{c||(c=!0,s&&s(h))};return new ReadableStream({async pull(h){try{const{done:p,value:x}=await a.next();if(p){f(),h.close();return}let v=x.byteLength;if(t){let g=l+=v;t(g)}h.enqueue(new Uint8Array(x))}catch(p){throw f(p),p}},cancel(h){return f(h),a.return()}},{highWaterMark:2})},I0=i=>i>=48&&i<=57||i>=65&&i<=70||i>=97&&i<=102,fg=(i,e,t)=>e+2<t&&I0(i.charCodeAt(e+1))&&I0(i.charCodeAt(e+2)),U0=i=>i<=57?i-48:(i&223)-55,nS=i=>i>=65&&i<=90||i>=97&&i<=122||i>=48&&i<=57||i===43||i===47||i===45||i===95,iS=i=>i===9||i===10||i===12||i===13||i===32,rS=i=>{const e=Math.floor(i/4),t=i%4;return e*3+(t===2?1:t===3?2:0)},sS=i=>{const e=i.length;let t=0;return e>0&&i.charCodeAt(e-1)===61&&(t++,e>1&&i.charCodeAt(e-2)===61&&t++),Math.floor((e-t)*3/4)},aS=i=>{const e=i.length;let t=0,s=0,a=!1;for(let l=0;l<e;l++){let c=i.charCodeAt(l);if(c===37&&fg(i,l,e)&&(c=U0(i.charCodeAt(l+1))*16+U0(i.charCodeAt(l+2)),l+=2),!iS(c)){if(c===61){s++;continue}if(!nS(c)||s>0){a=!0;continue}t++}}return a||s>2||s>0&&(t+s)%4!==0||t%4===1?sS(i):rS(t)},oS=(i,e)=>{if(!i||typeof i!="string"||!i.startsWith("data:"))return 0;const t=i.indexOf(",");if(t<0)return 0;const s=i.slice(5,t),a=i.slice(t+1);if(/;base64/i.test(s))return e(a);let c=0;for(let f=0,h=a.length;f<h;f++){const p=a.charCodeAt(f);if(p===37&&fg(a,f,h))c+=1,f+=2;else if(p<128)c+=1;else if(p<2048)c+=2;else if(p>=55296&&p<=56319&&f+1<h){const x=a.charCodeAt(f+1);x>=56320&&x<=57343?(c+=4,f++):c+=3}else c+=3}return c};function lS(i){const e=typeof i=="string"?i.indexOf("#"):-1;return oS(e===-1?i:i.slice(0,e),aS)}const Sh="1.19.0",F0=64*1024,{isFunction:Xl}=G,cS=i=>encodeURIComponent(i).replace(/%([0-9A-F]{2})/gi,(e,t)=>String.fromCharCode(parseInt(t,16))),k0=i=>{if(!G.isString(i))return i;try{return decodeURIComponent(i)}catch{return i}},O0=(i,...e)=>{try{return!!i(...e)}catch{return!1}},uS=i=>{const e=i.indexOf("://");let t=i;return e!==-1&&(t=t.slice(e+3)),t.includes("@")||t.includes(":")},dS=i=>{const e=G.global!==void 0&&G.global!==null?G.global:globalThis,{ReadableStream:t,TextEncoder:s}=e;i=G.merge.call({skipUndefined:!0},{Request:e.Request,Response:e.Response},i);const{fetch:a,Request:l,Response:c}=i,f=a?Xl(a):typeof fetch=="function",h=Xl(l),p=Xl(c);if(!f)return!1;const x=f&&Xl(t),v=f&&(typeof s=="function"?(y=>P=>y.encode(P))(new s):async y=>new Uint8Array(await new l(y).arrayBuffer())),g=h&&x&&O0(()=>{let y=!1;const P=new l(En.origin,{body:new t,method:"POST",get duplex(){return y=!0,"half"}}),R=P.headers.has("Content-Type");return P.body!=null&&P.body.cancel(),y&&!R}),S=p&&x&&O0(()=>G.isReadableStream(new c("").body)),M={stream:S&&(y=>y.body)};f&&["text","arrayBuffer","blob","formData","stream"].forEach(y=>{!M[y]&&(M[y]=(P,R)=>{let A=P&&P[y];if(A)return A.call(P);throw new je(`Response type '${y}' is not supported`,je.ERR_NOT_SUPPORT,R)})});const E=async y=>{if(y==null)return 0;if(G.isBlob(y))return y.size;if(G.isSpecCompliantForm(y))return(await new l(En.origin,{method:"POST",body:y}).arrayBuffer()).byteLength;if(G.isArrayBufferView(y)||G.isArrayBuffer(y))return y.byteLength;if(G.isURLSearchParams(y)&&(y=y+""),G.isString(y))return(await v(y)).byteLength},b=async(y,P)=>{const R=G.toFiniteNumber(y.getContentLength());return R??E(P)};return async y=>{let{url:P,method:R,data:A,signal:I,cancelToken:L,timeout:k,onDownloadProgress:T,onUploadProgress:U,responseType:z,headers:j,withCredentials:Z="same-origin",fetchOptions:fe,maxContentLength:ne,maxBodyLength:B}=dg(y);const ie=G.isNumber(ne)&&ne>-1,X=G.isNumber(B)&&B>-1,W=J=>G.hasOwnProp(y,J)?y[J]:void 0;let le=a||fetch;z=z?(z+"").toLowerCase():"text";let q=Jb([I,L&&L.toAbortSignal()],k),D=null;const Y=q&&q.unsubscribe&&(()=>{q.unsubscribe()});let Se,Re=null;const Ve=()=>new je("Request body larger than maxBodyLength limit",je.ERR_BAD_REQUEST,y,D);try{let J;const xe=W("auth");if(xe){const Ce=G.getSafeProp(xe,"username")||"",mt=G.getSafeProp(xe,"password")||"";J={username:Ce,password:mt}}if(uS(P)){const Ce=new URL(P,En.origin);if(!J&&(Ce.username||Ce.password)){const mt=k0(Ce.username),_t=k0(Ce.password);J={username:mt,password:_t}}(Ce.username||Ce.password)&&(Ce.username="",Ce.password="",P=Ce.href)}if(J&&(j.delete("authorization"),j.set("Authorization","Basic "+btoa(cS((J.username||"")+":"+(J.password||""))))),ie&&typeof P=="string"&&P.startsWith("data:")&&lS(P)>ne)throw new je("maxContentLength size of "+ne+" exceeded",je.ERR_BAD_RESPONSE,y,D);if(X&&R!=="get"&&R!=="head"){const Ce=await E(A);if(typeof Ce=="number"&&isFinite(Ce)&&(Se=Ce,Ce>B))throw Ve()}const pe=X&&(G.isReadableStream(A)||G.isStream(A)),Fe=(Ce,mt,_t)=>D0(Ce,F0,Et=>{if(X&&Et>B)throw Re=Ve();mt&&mt(Et)},_t);if(g&&R!=="get"&&R!=="head"&&(U||pe)){if(Se=Se??await b(j,A),Se!==0||pe){let Ce=new l(P,{method:"POST",body:A,duplex:"half"}),mt;if(G.isFormData(A)&&(mt=Ce.headers.get("content-type"))&&j.setContentType(mt),Ce.body){const[_t,Et]=U&&R0(Se,Nc(N0(U)))||[];A=Fe(Ce.body,_t,Et)}}}else if(pe&&!h&&x&&R!=="get"&&R!=="head")A=Fe(A);else if(pe&&h&&!g&&R!=="get"&&R!=="head")throw new je("Stream request bodies are not supported by the current fetch implementation",je.ERR_NOT_SUPPORT,y,D);G.isString(Z)||(Z=Z?"include":"omit");const qe=h&&"credentials"in l.prototype;if(G.isFormData(A)){const Ce=j.getContentType();Ce&&/^multipart\/form-data/i.test(Ce)&&!/boundary=/i.test(Ce)&&j.delete("content-type")}j.set("User-Agent","axios/"+Sh,!1);const Ae={...fe,signal:q,method:R.toUpperCase(),headers:eg(j.normalize()),body:A,duplex:"half",credentials:qe?Z:void 0};D=h&&new l(P,Ae);let at=await(h?le(D,fe):le(P,Ae));const tt=On.from(at.headers);if(ie){const Ce=G.toFiniteNumber(tt.getContentLength());if(Ce!=null&&Ce>ne)throw new je("maxContentLength size of "+ne+" exceeded",je.ERR_BAD_RESPONSE,y,D)}const dt=S&&(z==="stream"||z==="response");if(S&&at.body&&(T||ie||dt&&Y)){const Ce={};["status","statusText","headers"].forEach(Nt=>{Ce[Nt]=at[Nt]});const mt=G.toFiniteNumber(tt.getContentLength()),[_t,Et]=T&&R0(mt,Nc(N0(T),!0))||[];let Rt=0;const yt=Nt=>{if(ie&&(Rt=Nt,Rt>ne))throw new je("maxContentLength size of "+ne+" exceeded",je.ERR_BAD_RESPONSE,y,D);_t&&_t(Nt)};at=new c(D0(at.body,F0,yt,()=>{Et&&Et(),Y&&Y()}),Ce)}z=z||"text";let ot=await M[G.findKey(M,z)||"text"](at,y);if(ie&&!S&&!dt){let Ce;if(ot!=null&&(typeof ot.byteLength=="number"?Ce=ot.byteLength:typeof ot.size=="number"?Ce=ot.size:typeof ot=="string"&&(Ce=typeof s=="function"?new s().encode(ot).byteLength:ot.length)),typeof Ce=="number"&&Ce>ne)throw new je("maxContentLength size of "+ne+" exceeded",je.ERR_BAD_RESPONSE,y,D)}return!dt&&Y&&Y(),await new Promise((Ce,mt)=>{cg(Ce,mt,{data:ot,headers:On.from(at.headers),status:at.status,statusText:at.statusText,config:y,request:D})})}catch(J){if(Y&&Y(),q&&q.aborted&&q.reason instanceof je){const xe=q.reason;throw xe.config=y,D&&(xe.request=D),J!==xe&&Object.defineProperty(xe,"cause",{__proto__:null,value:J,writable:!0,enumerable:!1,configurable:!0}),xe}if(Re)throw D&&!Re.request&&(Re.request=D),Re;if(J instanceof je)throw D&&!J.request&&(J.request=D),J;if(J&&J.name==="TypeError"&&/Load failed|fetch/i.test(J.message)){const xe=new je("Network Error",je.ERR_NETWORK,y,D,J&&J.response);throw Object.defineProperty(xe,"cause",{__proto__:null,value:J.cause||J,writable:!0,enumerable:!1,configurable:!0}),xe}throw je.from(J,J&&J.code,y,D,J&&J.response)}}},fS=new Map,hg=i=>{let e=i&&i.env||{};const{fetch:t,Request:s,Response:a}=e,l=[s,a,t];let c=l.length,f=c,h,p,x=fS;for(;f--;)h=l[f],p=x.get(h),p===void 0&&x.set(h,p=f?new Map:dS(e)),x=p;return p};hg();const Mh={http:gb,xhr:Zb,fetch:{get:hg}};G.forEach(Mh,(i,e)=>{if(i){try{Object.defineProperty(i,"name",{__proto__:null,value:e})}catch{}Object.defineProperty(i,"adapterName",{__proto__:null,value:e})}});const B0=i=>`- ${i}`,hS=i=>G.isFunction(i)||i===null||i===!1;function pS(i,e){i=G.isArray(i)?i:[i];const{length:t}=i;let s,a;const l={};for(let c=0;c<t;c++){s=i[c];let f;if(a=s,!hS(s)&&(a=Mh[(f=String(s)).toLowerCase()],a===void 0))throw new je(`Unknown adapter '${f}'`);if(a&&(G.isFunction(a)||(a=a.get(e))))break;l[f||"#"+c]=a}if(!a){const c=Object.entries(l).map(([h,p])=>`adapter ${h} `+(p===!1?"is not supported by the environment":"is not available in the build"));let f=t?c.length>1?`since :
`+c.map(B0).join(`
`):" "+B0(c[0]):"as no adapter specified";throw new je("There is no suitable adapter to dispatch the request "+f,je.ERR_NOT_SUPPORT)}return a}const pg={getAdapter:pS,adapters:Mh};function Fd(i){if(i.cancelToken&&i.cancelToken.throwIfRequested(),i.signal&&i.signal.aborted)throw new Fo(null,i)}function kd(i){return Fd(i),i.headers=On.from(i.headers),i.data=Ud.call(i,i.transformRequest),["post","put","patch"].indexOf(i.method)!==-1&&i.headers.setContentType("application/x-www-form-urlencoded",!1),pg.getAdapter(i.adapter||Uo.adapter,i)(i).then(function(s){Fd(i),i.response=s;try{s.data=Ud.call(i,i.transformResponse,s)}finally{delete i.response}return s.headers=On.from(s.headers),s},function(s){if(!lg(s)&&(Fd(i),s&&s.response)){i.response=s.response;try{s.response.data=Ud.call(i,i.transformResponse,s.response)}finally{delete i.response}s.response.headers=On.from(s.response.headers)}return Promise.reject(s)})}const Hc={};["object","boolean","number","function","string","symbol"].forEach((i,e)=>{Hc[i]=function(s){return typeof s===i||"a"+(e<1?"n ":" ")+i}});const z0={};Hc.transitional=function(e,t,s){function a(l,c){return"[Axios v"+Sh+"] Transitional option '"+l+"'"+c+(s?". "+s:"")}return(l,c,f)=>{if(e===!1)throw new je(a(c," has been removed"+(t?" in "+t:"")),je.ERR_DEPRECATED);return t&&!z0[c]&&(z0[c]=!0,console.warn(a(c," has been deprecated since v"+t+" and will be removed in the near future"))),e?e(l,c,f):!0}};Hc.spelling=function(e){return(t,s)=>(console.warn(`${s} is likely a misspelling of ${e}`),!0)};function mS(i,e,t){if(typeof i!="object"||i===null)throw new je("options must be an object",je.ERR_BAD_OPTION_VALUE);const s=Object.keys(i);let a=s.length;for(;a-- >0;){const l=s[a],c=Object.prototype.hasOwnProperty.call(e,l)?e[l]:void 0;if(c){const f=i[l],h=f===void 0||c(f,l,i);if(h!==!0)throw new je("option "+l+" must be "+h,je.ERR_BAD_OPTION_VALUE);continue}if(t!==!0)throw new je("Unknown option "+l,je.ERR_BAD_OPTION)}}const bc={assertOptions:mS,validators:Hc},Dn=bc.validators;let Ms=class{constructor(e){this.defaults=e||{},this.interceptors={request:new A0,response:new A0}}async request(e,t){try{return await this._request(e,t)}catch(s){if(s instanceof Error){let a={};Error.captureStackTrace?Error.captureStackTrace(a):a=new Error;const l=(()=>{if(!a.stack)return"";const c=a.stack.indexOf(`
`);return c===-1?"":a.stack.slice(c+1)})();try{if(!s.stack)s.stack=l;else if(l){const c=l.indexOf(`
`),f=c===-1?-1:l.indexOf(`
`,c+1),h=f===-1?"":l.slice(f+1);String(s.stack).endsWith(h)||(s.stack+=`
`+l)}}catch{}}throw s}}_request(e,t){typeof e=="string"?(t=t||{},t.url=e):t=e||{},t=Ts(this.defaults,t);const{transitional:s,paramsSerializer:a,headers:l}=t;s!==void 0&&bc.assertOptions(s,{silentJSONParsing:Dn.transitional(Dn.boolean),forcedJSONParsing:Dn.transitional(Dn.boolean),clarifyTimeoutError:Dn.transitional(Dn.boolean),legacyInterceptorReqResOrdering:Dn.transitional(Dn.boolean),advertiseZstdAcceptEncoding:Dn.transitional(Dn.boolean),validateStatusUndefinedResolves:Dn.transitional(Dn.boolean)},!1),a!=null&&(G.isFunction(a)?t.paramsSerializer={serialize:a}:bc.assertOptions(a,{encode:Dn.function,serialize:Dn.function},!0)),t.allowAbsoluteUrls!==void 0||(this.defaults.allowAbsoluteUrls!==void 0?t.allowAbsoluteUrls=this.defaults.allowAbsoluteUrls:t.allowAbsoluteUrls=!0),bc.assertOptions(t,{baseUrl:Dn.spelling("baseURL"),withXsrfToken:Dn.spelling("withXSRFToken")},!0),t.method=(t.method||this.defaults.method||"get").toLowerCase();let c=l&&G.merge(l.common,l[t.method]);l&&G.forEach(["delete","get","head","post","put","patch","query","common"],M=>{delete l[M]}),t.headers=On.concat(c,l);const f=[];let h=!0;this.interceptors.request.forEach(function(E){if(typeof E.runWhen=="function"&&E.runWhen(t)===!1)return;h=h&&E.synchronous;const b=t.transitional||yh;b&&b.legacyInterceptorReqResOrdering?f.unshift(E.fulfilled,E.rejected):f.push(E.fulfilled,E.rejected)});const p=[];this.interceptors.response.forEach(function(E){p.push(E.fulfilled,E.rejected)});let x,v=0,g;if(!h){const M=[kd.bind(this),void 0];for(M.unshift(...f),M.push(...p),g=M.length,x=Promise.resolve(t);v<g;)x=x.then(M[v++],M[v++]);return x}g=f.length;let S=t;for(;v<g;){const M=f[v++],E=f[v++];try{S=M?M(S):S}catch(b){if(!E){x=Promise.reject(b);break}try{const y=E.call(this,b);G.isThenable(y)&&(x=Promise.resolve(y).then(()=>kd.call(this,S)))}catch(y){x=Promise.reject(y)}break}}if(!x)try{x=kd.call(this,S)}catch(M){x=Promise.reject(M)}for(v=0,g=p.length;v<g;)x=x.then(p[v++],p[v++]);return x}getUri(e){e=Ts(this.defaults,e);const t=ug(e.baseURL,e.url,e.allowAbsoluteUrls,e);return sg(t,e.params,e.paramsSerializer)}};G.forEach(["delete","get","head","options"],function(e){Ms.prototype[e]=function(t,s){return this.request(Ts(s||{},{method:e,url:t,data:s&&G.hasOwnProp(s,"data")?s.data:void 0}))}});G.forEach(["post","put","patch","query"],function(e){function t(s){return function(l,c,f){return this.request(Ts(f||{},{method:e,headers:s?{"Content-Type":"multipart/form-data"}:{},url:l,data:c}))}}Ms.prototype[e]=t(),e!=="query"&&(Ms.prototype[e+"Form"]=t(!0))});let xS=class mg{constructor(e){if(typeof e!="function")throw new TypeError("executor must be a function.");let t;this.promise=new Promise(function(l){t=l});const s=this;this.promise.then(a=>{if(!s._listeners)return;let l=s._listeners.length;for(;l-- >0;)s._listeners[l](a);s._listeners=null}),this.promise.then=a=>{let l;const c=new Promise(f=>{s.subscribe(f),l=f}).then(a);return c.cancel=function(){s.unsubscribe(l)},c},e(function(l,c,f){s.reason||(s.reason=new Fo(l,c,f),t(s.reason))})}throwIfRequested(){if(this.reason)throw this.reason}subscribe(e){if(this.reason){e(this.reason);return}this._listeners?this._listeners.push(e):this._listeners=[e]}unsubscribe(e){if(!this._listeners)return;const t=this._listeners.indexOf(e);t!==-1&&this._listeners.splice(t,1)}toAbortSignal(){const e=new AbortController,t=s=>{e.abort(s)};return this.subscribe(t),e.signal.unsubscribe=()=>this.unsubscribe(t),e.signal}static source(){let e;return{token:new mg(function(a){e=a}),cancel:e}}};function gS(i){return function(t){return i.apply(null,t)}}function vS(i){return G.isObject(i)&&i.isAxiosError===!0}const Sf={Continue:100,SwitchingProtocols:101,Processing:102,EarlyHints:103,Ok:200,Created:201,Accepted:202,NonAuthoritativeInformation:203,NoContent:204,ResetContent:205,PartialContent:206,MultiStatus:207,AlreadyReported:208,ImUsed:226,MultipleChoices:300,MovedPermanently:301,Found:302,SeeOther:303,NotModified:304,UseProxy:305,Unused:306,TemporaryRedirect:307,PermanentRedirect:308,BadRequest:400,Unauthorized:401,PaymentRequired:402,Forbidden:403,NotFound:404,MethodNotAllowed:405,NotAcceptable:406,ProxyAuthenticationRequired:407,RequestTimeout:408,Conflict:409,Gone:410,LengthRequired:411,PreconditionFailed:412,PayloadTooLarge:413,UriTooLong:414,UnsupportedMediaType:415,RangeNotSatisfiable:416,ExpectationFailed:417,ImATeapot:418,MisdirectedRequest:421,UnprocessableEntity:422,Locked:423,FailedDependency:424,TooEarly:425,UpgradeRequired:426,PreconditionRequired:428,TooManyRequests:429,RequestHeaderFieldsTooLarge:431,UnavailableForLegalReasons:451,InternalServerError:500,NotImplemented:501,BadGateway:502,ServiceUnavailable:503,GatewayTimeout:504,HttpVersionNotSupported:505,VariantAlsoNegotiates:506,InsufficientStorage:507,LoopDetected:508,NotExtended:510,NetworkAuthenticationRequired:511,WebServerReturnsAnUnknownError:520,WebServerIsDown:521,ConnectionTimedOut:522,OriginIsUnreachable:523,TimeoutOccurred:524,SslHandshakeFailed:525,InvalidSslCertificate:526};Object.entries(Sf).forEach(([i,e])=>{Sf[e]=i});function xg(i){const e=new Ms(i),t=Wx(Ms.prototype.request,e);return G.extend(t,Ms.prototype,e,{allOwnKeys:!0}),G.extend(t,e,null,{allOwnKeys:!0}),t.create=function(a){return xg(Ts(i,a))},t}const on=xg(Uo);on.Axios=Ms;on.CanceledError=Fo;on.CancelToken=xS;on.isCancel=lg;on.VERSION=Sh;on.toFormData=Vc;on.AxiosError=je;on.Cancel=on.CanceledError;on.all=function(e){return Promise.all(e)};on.spread=gS;on.isAxiosError=vS;on.mergeConfig=Ts;on.AxiosHeaders=On;on.formToJSON=i=>og(G.isHTMLForm(i)?new FormData(i):i);on.getAdapter=pg.getAdapter;on.HttpStatusCode=Sf;on.default=on;const{Axios:wC,AxiosError:TC,CanceledError:AC,isCancel:CC,CancelToken:RC,VERSION:NC,all:PC,Cancel:LC,isAxiosError:DC,spread:IC,toFormData:UC,AxiosHeaders:FC,HttpStatusCode:kC,formToJSON:OC,getAdapter:BC,mergeConfig:zC,create:jC}=on,_S="http://localhost:8000/api/v1",Xt=on.create({baseURL:_S,headers:{"Content-Type":"application/json"}});Xt.interceptors.request.use(i=>{const e=localStorage.getItem("college_erp_token");return e&&i.headers&&(i.headers.Authorization=`Bearer ${e}`),i});Xt.interceptors.response.use(i=>i,i=>{var e;return((e=i.response)==null?void 0:e.status)===401&&localStorage.removeItem("college_erp_token"),Promise.reject(i)});const gg=we.createContext(void 0),Mf={student:{label:"Arun Kumar (Student - CSE 5A)",email:"arun.student@college.edu",password:"Password@123",role:"student"},student2:{label:"Priya Sharma (Student - CSE 5A)",email:"priya.student@college.edu",password:"Password@123",role:"student"},faculty:{label:"Dr. Rajesh Sharma (Faculty - CSE)",email:"rajesh.faculty@college.edu",password:"Password@123",role:"faculty"},admin:{label:"Dean Office (Administrator)",email:"admin@college.edu",password:"AdminPassword@123",role:"admin"}},yS=({children:i})=>{const[e,t]=we.useState(null),[s,a]=we.useState(localStorage.getItem("college_erp_token")),[l,c]=we.useState(!0),f=async()=>{try{const v=await Xt.get("/auth/me");t(v.data)}catch(v){console.error("Failed to load user profile:",v),x()}finally{c(!1)}};we.useEffect(()=>{s?f():c(!1)},[s]);const h=async(v,g)=>{var S,M;c(!0);try{const E=await Xt.post("/auth/login",{email:v,password:g}),{access_token:b}=E.data;localStorage.setItem("college_erp_token",b),a(b),await f()}catch(E){throw c(!1),new Error(((M=(S=E.response)==null?void 0:S.data)==null?void 0:M.detail)||"Invalid login credentials")}},p=async v=>{const g=Mf[v];g&&await h(g.email,g.password)},x=()=>{localStorage.removeItem("college_erp_token"),a(null),t(null)};return d.jsx(gg.Provider,{value:{user:e,token:s,isAuthenticated:!!e&&!!s,isLoading:l,login:h,quickLogin:p,logout:x,refreshProfile:f},children:i})},ui=()=>{const i=we.useContext(gg);if(!i)throw new Error("useAuth must be used within an AuthProvider");return i};/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Eh="185",bS=0,j0=1,SS=2,Sc=1,MS=2,wo=3,qr=0,ti=1,fr=2,mr=0,ya=1,hr=2,V0=3,H0=4,ES=5,vs=100,wS=101,TS=102,AS=103,CS=104,RS=200,NS=201,PS=202,LS=203,Ef=204,wf=205,DS=206,IS=207,US=208,FS=209,kS=210,OS=211,BS=212,zS=213,jS=214,Tf=0,Af=1,Cf=2,Ea=3,Rf=4,Nf=5,Pf=6,Lf=7,vg=0,VS=1,HS=2,qi=0,_g=1,yg=2,bg=3,Sg=4,Mg=5,Eg=6,wg=7,Tg=300,As=301,wa=302,Od=303,Bd=304,Gc=306,Df=1e3,pr=1001,If=1002,wn=1003,GS=1004,ql=1005,Fn=1006,zd=1007,bs=1008,yi=1009,Ag=1010,Cg=1011,No=1012,wh=1013,Yi=1014,Wi=1015,vr=1016,Th=1017,Ah=1018,Po=1020,Rg=35902,Ng=35899,Pg=1021,Lg=1022,Fi=1023,_r=1026,Ss=1027,Dg=1028,Ch=1029,Cs=1030,Rh=1031,Nh=1033,Mc=33776,Ec=33777,wc=33778,Tc=33779,Uf=35840,Ff=35841,kf=35842,Of=35843,Bf=36196,zf=37492,jf=37496,Vf=37488,Hf=37489,Pc=37490,Gf=37491,Wf=37808,Xf=37809,qf=37810,$f=37811,Yf=37812,Kf=37813,Zf=37814,Jf=37815,Qf=37816,eh=37817,th=37818,nh=37819,ih=37820,rh=37821,sh=36492,ah=36494,oh=36495,lh=36283,ch=36284,Lc=36285,uh=36286,WS=3200,G0=0,XS=1,Wr="",_i="srgb",Dc="srgb-linear",Ic="linear",jt="srgb",sa=7680,W0=519,qS=512,$S=513,YS=514,Ph=515,KS=516,ZS=517,Lh=518,JS=519,X0=35044,q0="300 es",Xi=2e3,Uc=2001;function QS(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Fc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function e1(){const i=Fc("canvas");return i.style.display="block",i}const $0={};function Y0(...i){const e="THREE."+i.shift();console.log(e,...i)}function Ig(i){const e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ut(...i){i=Ig(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function It(...i){i=Ig(i);const e="THREE."+i.shift();{const t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ba(...i){const e=i.join(" ");e in $0||($0[e]=!0,ut(...i))}function t1(i,e,t){return new Promise(function(s,a){function l(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:a();break;case i.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}const n1={[Tf]:Af,[Cf]:Pf,[Rf]:Lf,[Ea]:Nf,[Af]:Tf,[Pf]:Cf,[Lf]:Rf,[Nf]:Ea};class Ds{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){const s=this._listeners;if(s===void 0)return;const a=s[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const s=t[e.type];if(s!==void 0){e.target=this;const a=s.slice(0);for(let l=0,c=a.length;l<c;l++)a[l].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],jd=Math.PI/180,dh=180/Math.PI;function ko(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[t&63|128]+In[t>>8&255]+"-"+In[t>>16&255]+In[t>>24&255]+In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]).toLowerCase()}function Ct(i,e,t){return Math.max(e,Math.min(t,i))}function i1(i,e){return(i%e+e)%e}function Vd(i,e,t){return(1-t)*i+t*e}function go(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Qn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}const Wh=class Wh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,a=e.elements;return this.x=a[0]*t+a[3]*s+a[6],this.y=a[1]*t+a[4]*s+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ct(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Ct(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),a=Math.sin(t),l=this.x-e.x,c=this.y-e.y;return this.x=l*s-c*a+e.x,this.y=l*a+c*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Wh.prototype.isVector2=!0;let Lt=Wh;class Na{constructor(e=0,t=0,s=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=a}static slerpFlat(e,t,s,a,l,c,f){let h=s[a+0],p=s[a+1],x=s[a+2],v=s[a+3],g=l[c+0],S=l[c+1],M=l[c+2],E=l[c+3];if(v!==E||h!==g||p!==S||x!==M){let b=h*g+p*S+x*M+v*E;b<0&&(g=-g,S=-S,M=-M,E=-E,b=-b);let y=1-f;if(b<.9995){const P=Math.acos(b),R=Math.sin(P);y=Math.sin(y*P)/R,f=Math.sin(f*P)/R,h=h*y+g*f,p=p*y+S*f,x=x*y+M*f,v=v*y+E*f}else{h=h*y+g*f,p=p*y+S*f,x=x*y+M*f,v=v*y+E*f;const P=1/Math.sqrt(h*h+p*p+x*x+v*v);h*=P,p*=P,x*=P,v*=P}}e[t]=h,e[t+1]=p,e[t+2]=x,e[t+3]=v}static multiplyQuaternionsFlat(e,t,s,a,l,c){const f=s[a],h=s[a+1],p=s[a+2],x=s[a+3],v=l[c],g=l[c+1],S=l[c+2],M=l[c+3];return e[t]=f*M+x*v+h*S-p*g,e[t+1]=h*M+x*g+p*v-f*S,e[t+2]=p*M+x*S+f*g-h*v,e[t+3]=x*M-f*v-h*g-p*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,a){return this._x=e,this._y=t,this._z=s,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,a=e._y,l=e._z,c=e._order,f=Math.cos,h=Math.sin,p=f(s/2),x=f(a/2),v=f(l/2),g=h(s/2),S=h(a/2),M=h(l/2);switch(c){case"XYZ":this._x=g*x*v+p*S*M,this._y=p*S*v-g*x*M,this._z=p*x*M+g*S*v,this._w=p*x*v-g*S*M;break;case"YXZ":this._x=g*x*v+p*S*M,this._y=p*S*v-g*x*M,this._z=p*x*M-g*S*v,this._w=p*x*v+g*S*M;break;case"ZXY":this._x=g*x*v-p*S*M,this._y=p*S*v+g*x*M,this._z=p*x*M+g*S*v,this._w=p*x*v-g*S*M;break;case"ZYX":this._x=g*x*v-p*S*M,this._y=p*S*v+g*x*M,this._z=p*x*M-g*S*v,this._w=p*x*v+g*S*M;break;case"YZX":this._x=g*x*v+p*S*M,this._y=p*S*v+g*x*M,this._z=p*x*M-g*S*v,this._w=p*x*v-g*S*M;break;case"XZY":this._x=g*x*v-p*S*M,this._y=p*S*v-g*x*M,this._z=p*x*M+g*S*v,this._w=p*x*v+g*S*M;break;default:ut("Quaternion: .setFromEuler() encountered an unknown order: "+c)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,a=Math.sin(s);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],a=t[4],l=t[8],c=t[1],f=t[5],h=t[9],p=t[2],x=t[6],v=t[10],g=s+f+v;if(g>0){const S=.5/Math.sqrt(g+1);this._w=.25/S,this._x=(x-h)*S,this._y=(l-p)*S,this._z=(c-a)*S}else if(s>f&&s>v){const S=2*Math.sqrt(1+s-f-v);this._w=(x-h)/S,this._x=.25*S,this._y=(a+c)/S,this._z=(l+p)/S}else if(f>v){const S=2*Math.sqrt(1+f-s-v);this._w=(l-p)/S,this._x=(a+c)/S,this._y=.25*S,this._z=(h+x)/S}else{const S=2*Math.sqrt(1+v-s-f);this._w=(c-a)/S,this._x=(l+p)/S,this._y=(h+x)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ct(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const a=Math.min(1,t/s);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,a=e._y,l=e._z,c=e._w,f=t._x,h=t._y,p=t._z,x=t._w;return this._x=s*x+c*f+a*p-l*h,this._y=a*x+c*h+l*f-s*p,this._z=l*x+c*p+s*h-a*f,this._w=c*x-s*f-a*h-l*p,this._onChangeCallback(),this}slerp(e,t){let s=e._x,a=e._y,l=e._z,c=e._w,f=this.dot(e);f<0&&(s=-s,a=-a,l=-l,c=-c,f=-f);let h=1-t;if(f<.9995){const p=Math.acos(f),x=Math.sin(p);h=Math.sin(h*p)/x,t=Math.sin(t*p)/x,this._x=this._x*h+s*t,this._y=this._y*h+a*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this._onChangeCallback()}else this._x=this._x*h+s*t,this._y=this._y*h+a*t,this._z=this._z*h+l*t,this._w=this._w*h+c*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),a=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Xh=class Xh{constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(K0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(K0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*a,this.y=l[1]*t+l[4]*s+l[7]*a,this.z=l[2]*t+l[5]*s+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=e.elements,c=1/(l[3]*t+l[7]*s+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*a+l[12])*c,this.y=(l[1]*t+l[5]*s+l[9]*a+l[13])*c,this.z=(l[2]*t+l[6]*s+l[10]*a+l[14])*c,this}applyQuaternion(e){const t=this.x,s=this.y,a=this.z,l=e.x,c=e.y,f=e.z,h=e.w,p=2*(c*a-f*s),x=2*(f*t-l*a),v=2*(l*s-c*t);return this.x=t+h*p+c*v-f*x,this.y=s+h*x+f*p-l*v,this.z=a+h*v+l*x-c*p,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*a,this.y=l[1]*t+l[5]*s+l[9]*a,this.z=l[2]*t+l[6]*s+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ct(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,a=e.y,l=e.z,c=t.x,f=t.y,h=t.z;return this.x=a*h-l*f,this.y=l*c-s*h,this.z=s*f-a*c,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Hd.copy(this).projectOnVector(e),this.sub(Hd)}reflect(e){return this.sub(Hd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(Ct(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,a=this.z-e.z;return t*t+s*s+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const a=Math.sin(t)*e;return this.x=a*Math.sin(s),this.y=Math.cos(t)*e,this.z=a*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Xh.prototype.isVector3=!0;let te=Xh;const Hd=new te,K0=new Na,qh=class qh{constructor(e,t,s,a,l,c,f,h,p){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,c,f,h,p)}set(e,t,s,a,l,c,f,h,p){const x=this.elements;return x[0]=e,x[1]=a,x[2]=f,x[3]=t,x[4]=l,x[5]=h,x[6]=s,x[7]=c,x[8]=p,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,c=s[0],f=s[3],h=s[6],p=s[1],x=s[4],v=s[7],g=s[2],S=s[5],M=s[8],E=a[0],b=a[3],y=a[6],P=a[1],R=a[4],A=a[7],I=a[2],L=a[5],k=a[8];return l[0]=c*E+f*P+h*I,l[3]=c*b+f*R+h*L,l[6]=c*y+f*A+h*k,l[1]=p*E+x*P+v*I,l[4]=p*b+x*R+v*L,l[7]=p*y+x*A+v*k,l[2]=g*E+S*P+M*I,l[5]=g*b+S*R+M*L,l[8]=g*y+S*A+M*k,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],c=e[4],f=e[5],h=e[6],p=e[7],x=e[8];return t*c*x-t*f*p-s*l*x+s*f*h+a*l*p-a*c*h}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],c=e[4],f=e[5],h=e[6],p=e[7],x=e[8],v=x*c-f*p,g=f*h-x*l,S=p*l-c*h,M=t*v+s*g+a*S;if(M===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/M;return e[0]=v*E,e[1]=(a*p-x*s)*E,e[2]=(f*s-a*c)*E,e[3]=g*E,e[4]=(x*t-a*h)*E,e[5]=(a*l-f*t)*E,e[6]=S*E,e[7]=(s*h-p*t)*E,e[8]=(c*t-s*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,a,l,c,f){const h=Math.cos(l),p=Math.sin(l);return this.set(s*h,s*p,-s*(h*c+p*f)+c+e,-a*p,a*h,-a*(-p*c+h*f)+f+t,0,0,1),this}scale(e,t){return ba("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gd.makeScale(e,t)),this}rotate(e){return ba("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gd.makeRotation(-e)),this}translate(e,t){return ba("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<9;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};qh.prototype.isMatrix3=!0;let vt=qh;const Gd=new vt,Z0=new vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),J0=new vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function r1(){const i={enabled:!0,workingColorSpace:Dc,spaces:{},convert:function(a,l,c){return this.enabled===!1||l===c||!l||!c||(this.spaces[l].transfer===jt&&(a.r=xr(a.r),a.g=xr(a.g),a.b=xr(a.b)),this.spaces[l].primaries!==this.spaces[c].primaries&&(a.applyMatrix3(this.spaces[l].toXYZ),a.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===jt&&(a.r=Sa(a.r),a.g=Sa(a.g),a.b=Sa(a.b))),a},workingToColorSpace:function(a,l){return this.convert(a,this.workingColorSpace,l)},colorSpaceToWorking:function(a,l){return this.convert(a,l,this.workingColorSpace)},getPrimaries:function(a){return this.spaces[a].primaries},getTransfer:function(a){return a===Wr?Ic:this.spaces[a].transfer},getToneMappingMode:function(a){return this.spaces[a].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(a,l=this.workingColorSpace){return a.fromArray(this.spaces[l].luminanceCoefficients)},define:function(a){Object.assign(this.spaces,a)},_getMatrix:function(a,l,c){return a.copy(this.spaces[l].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(a){return this.spaces[a].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(a=this.workingColorSpace){return this.spaces[a].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(a,l){return ba("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(a,l)},toWorkingColorSpace:function(a,l){return ba("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(a,l)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return i.define({[Dc]:{primaries:e,whitePoint:s,transfer:Ic,toXYZ:Z0,fromXYZ:J0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:_i},outputColorSpaceConfig:{drawingBufferColorSpace:_i}},[_i]:{primaries:e,whitePoint:s,transfer:jt,toXYZ:Z0,fromXYZ:J0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:_i}}}),i}const At=r1();function xr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sa(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let aa;class s1{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{aa===void 0&&(aa=Fc("canvas")),aa.width=e.width,aa.height=e.height;const a=aa.getContext("2d");e instanceof ImageData?a.putImageData(e,0,0):a.drawImage(e,0,0,e.width,e.height),s=aa}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Fc("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const a=s.getImageData(0,0,e.width,e.height),l=a.data;for(let c=0;c<l.length;c++)l[c]=xr(l[c]/255)*255;return s.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(xr(t[s]/255)*255):t[s]=xr(t[s]);return{data:t,width:e.width,height:e.height}}else return ut("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let a1=0;class Dh{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=ko(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let c=0,f=a.length;c<f;c++)a[c].isDataTexture?l.push(Wd(a[c].image)):l.push(Wd(a[c]))}else l=Wd(a);s.url=l}return t||(e.images[this.uuid]=s),s}}function Wd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?s1.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ut("Texture: Unable to serialize Texture."),{})}let o1=0;const Xd=new te;class Bn extends Ds{constructor(e=Bn.DEFAULT_IMAGE,t=Bn.DEFAULT_MAPPING,s=pr,a=pr,l=Fn,c=bs,f=Fi,h=yi,p=Bn.DEFAULT_ANISOTROPY,x=Wr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=ko(),this.name="",this.source=new Dh(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=a,this.magFilter=l,this.minFilter=c,this.anisotropy=p,this.format=f,this.internalFormat=null,this.type=h,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=x,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xd).x}get height(){return this.source.getSize(Xd).y}get depth(){return this.source.getSize(Xd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const s=e[t];if(s===void 0){ut(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){ut(`Texture.setValues(): property '${t}' does not exist.`);continue}a&&s&&a.isVector2&&s.isVector2||a&&s&&a.isVector3&&s.isVector3||a&&s&&a.isMatrix3&&s.isMatrix3?a.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tg)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Df:e.x=e.x-Math.floor(e.x);break;case pr:e.x=e.x<0?0:1;break;case If:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Df:e.y=e.y-Math.floor(e.y);break;case pr:e.y=e.y<0?0:1;break;case If:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Tg;Bn.DEFAULT_ANISOTROPY=1;const $h=class $h{constructor(e=0,t=0,s=0,a=1){this.x=e,this.y=t,this.z=s,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,a){return this.x=e,this.y=t,this.z=s,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,a=this.z,l=this.w,c=e.elements;return this.x=c[0]*t+c[4]*s+c[8]*a+c[12]*l,this.y=c[1]*t+c[5]*s+c[9]*a+c[13]*l,this.z=c[2]*t+c[6]*s+c[10]*a+c[14]*l,this.w=c[3]*t+c[7]*s+c[11]*a+c[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,s,a,l;const h=e.elements,p=h[0],x=h[4],v=h[8],g=h[1],S=h[5],M=h[9],E=h[2],b=h[6],y=h[10];if(Math.abs(x-g)<.01&&Math.abs(v-E)<.01&&Math.abs(M-b)<.01){if(Math.abs(x+g)<.1&&Math.abs(v+E)<.1&&Math.abs(M+b)<.1&&Math.abs(p+S+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const R=(p+1)/2,A=(S+1)/2,I=(y+1)/2,L=(x+g)/4,k=(v+E)/4,T=(M+b)/4;return R>A&&R>I?R<.01?(s=0,a=.707106781,l=.707106781):(s=Math.sqrt(R),a=L/s,l=k/s):A>I?A<.01?(s=.707106781,a=0,l=.707106781):(a=Math.sqrt(A),s=L/a,l=T/a):I<.01?(s=.707106781,a=.707106781,l=0):(l=Math.sqrt(I),s=k/l,a=T/l),this.set(s,a,l,t),this}let P=Math.sqrt((b-M)*(b-M)+(v-E)*(v-E)+(g-x)*(g-x));return Math.abs(P)<.001&&(P=1),this.x=(b-M)/P,this.y=(v-E)/P,this.z=(g-x)/P,this.w=Math.acos((p+S+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ct(this.x,e.x,t.x),this.y=Ct(this.y,e.y,t.y),this.z=Ct(this.z,e.z,t.z),this.w=Ct(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ct(this.x,e,t),this.y=Ct(this.y,e,t),this.z=Ct(this.z,e,t),this.w=Ct(this.w,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Ct(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$h.prototype.isVector4=!0;let rn=$h;class l1 extends Ds{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Fn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new rn(0,0,e,t),this.scissorTest=!1,this.viewport=new rn(0,0,e,t),this.textures=[];const a={width:e,height:t,depth:s.depth},l=new Bn(a),c=s.count;for(let f=0;f<c;f++)this.textures[f]=l.clone(),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Fn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=s,this.textures[a].isData3DTexture!==!0&&(this.textures[a].isArrayTexture=this.textures[a].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const a=Object.assign({},e.textures[t].image);this.textures[t].source=new Dh(a)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $i extends l1{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class Ug extends Bn{constructor(e=null,t=1,s=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=wn,this.minFilter=wn,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class c1 extends Bn{constructor(e=null,t=1,s=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:a},this.magFilter=wn,this.minFilter=wn,this.wrapR=pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const zc=class zc{constructor(e,t,s,a,l,c,f,h,p,x,v,g,S,M,E,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,a,l,c,f,h,p,x,v,g,S,M,E,b)}set(e,t,s,a,l,c,f,h,p,x,v,g,S,M,E,b){const y=this.elements;return y[0]=e,y[4]=t,y[8]=s,y[12]=a,y[1]=l,y[5]=c,y[9]=f,y[13]=h,y[2]=p,y[6]=x,y[10]=v,y[14]=g,y[3]=S,y[7]=M,y[11]=E,y[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new zc().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,s=e.elements,a=1/oa.setFromMatrixColumn(e,0).length(),l=1/oa.setFromMatrixColumn(e,1).length(),c=1/oa.setFromMatrixColumn(e,2).length();return t[0]=s[0]*a,t[1]=s[1]*a,t[2]=s[2]*a,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*c,t[9]=s[9]*c,t[10]=s[10]*c,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,a=e.y,l=e.z,c=Math.cos(s),f=Math.sin(s),h=Math.cos(a),p=Math.sin(a),x=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const g=c*x,S=c*v,M=f*x,E=f*v;t[0]=h*x,t[4]=-h*v,t[8]=p,t[1]=S+M*p,t[5]=g-E*p,t[9]=-f*h,t[2]=E-g*p,t[6]=M+S*p,t[10]=c*h}else if(e.order==="YXZ"){const g=h*x,S=h*v,M=p*x,E=p*v;t[0]=g+E*f,t[4]=M*f-S,t[8]=c*p,t[1]=c*v,t[5]=c*x,t[9]=-f,t[2]=S*f-M,t[6]=E+g*f,t[10]=c*h}else if(e.order==="ZXY"){const g=h*x,S=h*v,M=p*x,E=p*v;t[0]=g-E*f,t[4]=-c*v,t[8]=M+S*f,t[1]=S+M*f,t[5]=c*x,t[9]=E-g*f,t[2]=-c*p,t[6]=f,t[10]=c*h}else if(e.order==="ZYX"){const g=c*x,S=c*v,M=f*x,E=f*v;t[0]=h*x,t[4]=M*p-S,t[8]=g*p+E,t[1]=h*v,t[5]=E*p+g,t[9]=S*p-M,t[2]=-p,t[6]=f*h,t[10]=c*h}else if(e.order==="YZX"){const g=c*h,S=c*p,M=f*h,E=f*p;t[0]=h*x,t[4]=E-g*v,t[8]=M*v+S,t[1]=v,t[5]=c*x,t[9]=-f*x,t[2]=-p*x,t[6]=S*v+M,t[10]=g-E*v}else if(e.order==="XZY"){const g=c*h,S=c*p,M=f*h,E=f*p;t[0]=h*x,t[4]=-v,t[8]=p*x,t[1]=g*v+E,t[5]=c*x,t[9]=S*v-M,t[2]=M*v-S,t[6]=f*x,t[10]=E*v+g}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(u1,e,d1)}lookAt(e,t,s){const a=this.elements;return ai.subVectors(e,t),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Br.crossVectors(s,ai),Br.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Br.crossVectors(s,ai)),Br.normalize(),$l.crossVectors(ai,Br),a[0]=Br.x,a[4]=$l.x,a[8]=ai.x,a[1]=Br.y,a[5]=$l.y,a[9]=ai.y,a[2]=Br.z,a[6]=$l.z,a[10]=ai.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,a=t.elements,l=this.elements,c=s[0],f=s[4],h=s[8],p=s[12],x=s[1],v=s[5],g=s[9],S=s[13],M=s[2],E=s[6],b=s[10],y=s[14],P=s[3],R=s[7],A=s[11],I=s[15],L=a[0],k=a[4],T=a[8],U=a[12],z=a[1],j=a[5],Z=a[9],fe=a[13],ne=a[2],B=a[6],ie=a[10],X=a[14],W=a[3],le=a[7],q=a[11],D=a[15];return l[0]=c*L+f*z+h*ne+p*W,l[4]=c*k+f*j+h*B+p*le,l[8]=c*T+f*Z+h*ie+p*q,l[12]=c*U+f*fe+h*X+p*D,l[1]=x*L+v*z+g*ne+S*W,l[5]=x*k+v*j+g*B+S*le,l[9]=x*T+v*Z+g*ie+S*q,l[13]=x*U+v*fe+g*X+S*D,l[2]=M*L+E*z+b*ne+y*W,l[6]=M*k+E*j+b*B+y*le,l[10]=M*T+E*Z+b*ie+y*q,l[14]=M*U+E*fe+b*X+y*D,l[3]=P*L+R*z+A*ne+I*W,l[7]=P*k+R*j+A*B+I*le,l[11]=P*T+R*Z+A*ie+I*q,l[15]=P*U+R*fe+A*X+I*D,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],a=e[8],l=e[12],c=e[1],f=e[5],h=e[9],p=e[13],x=e[2],v=e[6],g=e[10],S=e[14],M=e[3],E=e[7],b=e[11],y=e[15],P=h*S-p*g,R=f*S-p*v,A=f*g-h*v,I=c*S-p*x,L=c*g-h*x,k=c*v-f*x;return t*(E*P-b*R+y*A)-s*(M*P-b*I+y*L)+a*(M*R-E*I+y*k)-l*(M*A-E*L+b*k)}determinantAffine(){const e=this.elements,t=e[0],s=e[4],a=e[8],l=e[1],c=e[5],f=e[9],h=e[2],p=e[6],x=e[10];return t*(c*x-f*p)-s*(l*x-f*h)+a*(l*p-c*h)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],a=e[2],l=e[3],c=e[4],f=e[5],h=e[6],p=e[7],x=e[8],v=e[9],g=e[10],S=e[11],M=e[12],E=e[13],b=e[14],y=e[15],P=t*f-s*c,R=t*h-a*c,A=t*p-l*c,I=s*h-a*f,L=s*p-l*f,k=a*p-l*h,T=x*E-v*M,U=x*b-g*M,z=x*y-S*M,j=v*b-g*E,Z=v*y-S*E,fe=g*y-S*b,ne=P*fe-R*Z+A*j+I*z-L*U+k*T;if(ne===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const B=1/ne;return e[0]=(f*fe-h*Z+p*j)*B,e[1]=(a*Z-s*fe-l*j)*B,e[2]=(E*k-b*L+y*I)*B,e[3]=(g*L-v*k-S*I)*B,e[4]=(h*z-c*fe-p*U)*B,e[5]=(t*fe-a*z+l*U)*B,e[6]=(b*A-M*k-y*R)*B,e[7]=(x*k-g*A+S*R)*B,e[8]=(c*Z-f*z+p*T)*B,e[9]=(s*z-t*Z-l*T)*B,e[10]=(M*L-E*A+y*P)*B,e[11]=(v*A-x*L-S*P)*B,e[12]=(f*U-c*j-h*T)*B,e[13]=(t*j-s*U+a*T)*B,e[14]=(E*R-M*I-b*P)*B,e[15]=(x*I-v*R+g*P)*B,this}scale(e){const t=this.elements,s=e.x,a=e.y,l=e.z;return t[0]*=s,t[4]*=a,t[8]*=l,t[1]*=s,t[5]*=a,t[9]*=l,t[2]*=s,t[6]*=a,t[10]*=l,t[3]*=s,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,a))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),a=Math.sin(t),l=1-s,c=e.x,f=e.y,h=e.z,p=l*c,x=l*f;return this.set(p*c+s,p*f-a*h,p*h+a*f,0,p*f+a*h,x*f+s,x*h-a*c,0,p*h-a*f,x*h+a*c,l*h*h+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,a,l,c){return this.set(1,s,l,0,e,1,c,0,t,a,1,0,0,0,0,1),this}compose(e,t,s){const a=this.elements,l=t._x,c=t._y,f=t._z,h=t._w,p=l+l,x=c+c,v=f+f,g=l*p,S=l*x,M=l*v,E=c*x,b=c*v,y=f*v,P=h*p,R=h*x,A=h*v,I=s.x,L=s.y,k=s.z;return a[0]=(1-(E+y))*I,a[1]=(S+A)*I,a[2]=(M-R)*I,a[3]=0,a[4]=(S-A)*L,a[5]=(1-(g+y))*L,a[6]=(b+P)*L,a[7]=0,a[8]=(M+R)*k,a[9]=(b-P)*k,a[10]=(1-(g+E))*k,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,s){const a=this.elements;e.x=a[12],e.y=a[13],e.z=a[14];const l=this.determinantAffine();if(l===0)return s.set(1,1,1),t.identity(),this;let c=oa.set(a[0],a[1],a[2]).length();const f=oa.set(a[4],a[5],a[6]).length(),h=oa.set(a[8],a[9],a[10]).length();l<0&&(c=-c),Li.copy(this);const p=1/c,x=1/f,v=1/h;return Li.elements[0]*=p,Li.elements[1]*=p,Li.elements[2]*=p,Li.elements[4]*=x,Li.elements[5]*=x,Li.elements[6]*=x,Li.elements[8]*=v,Li.elements[9]*=v,Li.elements[10]*=v,t.setFromRotationMatrix(Li),s.x=c,s.y=f,s.z=h,this}makePerspective(e,t,s,a,l,c,f=Xi,h=!1){const p=this.elements,x=2*l/(t-e),v=2*l/(s-a),g=(t+e)/(t-e),S=(s+a)/(s-a);let M,E;if(h)M=l/(c-l),E=c*l/(c-l);else if(f===Xi)M=-(c+l)/(c-l),E=-2*c*l/(c-l);else if(f===Uc)M=-c/(c-l),E=-c*l/(c-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return p[0]=x,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=S,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,t,s,a,l,c,f=Xi,h=!1){const p=this.elements,x=2/(t-e),v=2/(s-a),g=-(t+e)/(t-e),S=-(s+a)/(s-a);let M,E;if(h)M=1/(c-l),E=c/(c-l);else if(f===Xi)M=-2/(c-l),E=-(c+l)/(c-l);else if(f===Uc)M=-1/(c-l),E=-l/(c-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return p[0]=x,p[4]=0,p[8]=0,p[12]=g,p[1]=0,p[5]=v,p[9]=0,p[13]=S,p[2]=0,p[6]=0,p[10]=M,p[14]=E,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let a=0;a<16;a++)if(t[a]!==s[a])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}};zc.prototype.isMatrix4=!0;let sn=zc;const oa=new te,Li=new sn,u1=new te(0,0,0),d1=new te(1,1,1),Br=new te,$l=new te,ai=new te,Q0=new sn,ex=new Na;class Rs{constructor(e=0,t=0,s=0,a=Rs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,a=this._order){return this._x=e,this._y=t,this._z=s,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const a=e.elements,l=a[0],c=a[4],f=a[8],h=a[1],p=a[5],x=a[9],v=a[2],g=a[6],S=a[10];switch(t){case"XYZ":this._y=Math.asin(Ct(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-x,S),this._z=Math.atan2(-c,l)):(this._x=Math.atan2(g,p),this._z=0);break;case"YXZ":this._x=Math.asin(-Ct(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(f,S),this._z=Math.atan2(h,p)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(Ct(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(-v,S),this._z=Math.atan2(-c,p)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Ct(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(g,S),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-c,p));break;case"YZX":this._z=Math.asin(Ct(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-x,p),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(f,S));break;case"XZY":this._z=Math.asin(-Ct(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(g,p),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-x,S),this._y=0);break;default:ut("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return Q0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Q0,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ex.setFromEuler(this),this.setFromQuaternion(ex,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Rs.DEFAULT_ORDER="XYZ";let Fg=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},f1=0;const tx=new te,la=new Na,or=new sn,Yl=new te,vo=new te,h1=new te,p1=new Na,nx=new te(1,0,0),ix=new te(0,1,0),rx=new te(0,0,1),sx={type:"added"},m1={type:"removed"},ca={type:"childadded",child:null},qd={type:"childremoved",child:null};class Gn extends Ds{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=ko(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Gn.DEFAULT_UP.clone();const e=new te,t=new Rs,s=new Na,a=new te(1,1,1);function l(){s.setFromEuler(t,!1)}function c(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new sn},normalMatrix:{value:new vt}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=Gn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Fg,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.multiply(la),this}rotateOnWorldAxis(e,t){return la.setFromAxisAngle(e,t),this.quaternion.premultiply(la),this}rotateX(e){return this.rotateOnAxis(nx,e)}rotateY(e){return this.rotateOnAxis(ix,e)}rotateZ(e){return this.rotateOnAxis(rx,e)}translateOnAxis(e,t){return tx.copy(e).applyQuaternion(this.quaternion),this.position.add(tx.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nx,e)}translateY(e){return this.translateOnAxis(ix,e)}translateZ(e){return this.translateOnAxis(rx,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Yl.copy(e):Yl.set(e,t,s);const a=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(vo,Yl,this.up):or.lookAt(Yl,vo,this.up),this.quaternion.setFromRotationMatrix(or),a&&(or.extractRotation(a.matrixWorld),la.setFromRotationMatrix(or),this.quaternion.premultiply(la.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(It("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(sx),ca.child=e,this.dispatchEvent(ca),ca.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(m1),qd.child=e,this.dispatchEvent(qd),qd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(sx),ca.child=e,this.dispatchEvent(ca),ca.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,a=this.children.length;s<a;s++){const c=this.children[s].getObjectByProperty(e,t);if(c!==void 0)return c}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const a=this.children;for(let l=0,c=a.length;l<c;l++)a[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,h1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,p1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,s=e.y,a=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*s-l[8]*a,l[13]+=s-l[1]*t-l[5]*s-l[9]*a,l[14]+=a-l[2]*t-l[6]*s-l[10]*a}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,a=t.length;s<a;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){const a=this.parent;if(e===!0&&a!==null&&a.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){const l=this.children;for(let c=0,f=l.length;c<f;c++)l[c].updateWorldMatrix(!1,!0,s)}}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),this.static!==!1&&(a.static=this.static),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.pivot!==null&&(a.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(a.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(a.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),a.instanceInfo=this._instanceInfo.map(f=>({...f})),a.availableInstanceIds=this._availableInstanceIds.slice(),a.availableGeometryIds=this._availableGeometryIds.slice(),a.nextIndexStart=this._nextIndexStart,a.nextVertexStart=this._nextVertexStart,a.geometryCount=this._geometryCount,a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.matricesTexture=this._matricesTexture.toJSON(e),a.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(a.boundingBox=this.boundingBox.toJSON()));function l(f,h){return f[h.uuid]===void 0&&(f[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const h=f.shapes;if(Array.isArray(h))for(let p=0,x=h.length;p<x;p++){const v=h[p];l(e.shapes,v)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let h=0,p=this.material.length;h<p;h++)f.push(l(e.materials,this.material[h]));a.material=f}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let f=0;f<this.children.length;f++)a.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let f=0;f<this.animations.length;f++){const h=this.animations[f];a.animations.push(l(e.animations,h))}}if(t){const f=c(e.geometries),h=c(e.materials),p=c(e.textures),x=c(e.images),v=c(e.shapes),g=c(e.skeletons),S=c(e.animations),M=c(e.nodes);f.length>0&&(s.geometries=f),h.length>0&&(s.materials=h),p.length>0&&(s.textures=p),x.length>0&&(s.images=x),v.length>0&&(s.shapes=v),g.length>0&&(s.skeletons=g),S.length>0&&(s.animations=S),M.length>0&&(s.nodes=M)}return s.object=a,s;function c(f){const h=[];for(const p in f){const x=f[p];delete x.metadata,h.push(x)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const a=e.children[s];this.add(a.clone())}return this}}Gn.DEFAULT_UP=new te(0,1,0);Gn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Gn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class To extends Gn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const x1={type:"move"};class $d{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new To,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new To,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new To,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let a=null,l=null,c=null;const f=this._targetRay,h=this._grip,p=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(p&&e.hand){c=!0;for(const E of e.hand.values()){const b=t.getJointPose(E,s),y=this._getHandJoint(p,E);b!==null&&(y.matrix.fromArray(b.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=b.radius),y.visible=b!==null}const x=p.joints["index-finger-tip"],v=p.joints["thumb-tip"],g=x.position.distanceTo(v.position),S=.02,M=.005;p.inputState.pinching&&g>S+M?(p.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!p.inputState.pinching&&g<=S-M&&(p.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,h.eventsEnabled&&h.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(a=t.getPose(e.targetRaySpace,s),a===null&&l!==null&&(a=l),a!==null&&(f.matrix.fromArray(a.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,a.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(a.linearVelocity)):f.hasLinearVelocity=!1,a.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(a.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(x1)))}return f!==null&&(f.visible=a!==null),h!==null&&(h.visible=l!==null),p!==null&&(p.visible=c!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new To;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const kg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zr={h:0,s:0,l:0},Kl={h:0,s:0,l:0};function Yd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Mt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_i){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,At.colorSpaceToWorking(this,t),this}setRGB(e,t,s,a=At.workingColorSpace){return this.r=e,this.g=t,this.b=s,At.colorSpaceToWorking(this,a),this}setHSL(e,t,s,a=At.workingColorSpace){if(e=i1(e,1),t=Ct(t,0,1),s=Ct(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,c=2*s-l;this.r=Yd(c,l,e+1/3),this.g=Yd(c,l,e),this.b=Yd(c,l,e-1/3)}return At.colorSpaceToWorking(this,a),this}setStyle(e,t=_i){function s(l){l!==void 0&&parseFloat(l)<1&&ut("Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const c=a[1],f=a[2];switch(c){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(f))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:ut("Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],c=l.length;if(c===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(c===6)return this.setHex(parseInt(l,16),t);ut("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_i){const s=kg[e.toLowerCase()];return s!==void 0?this.setHex(s,t):ut("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_i){return At.workingToColorSpace(Un.copy(this),e),Math.round(Ct(Un.r*255,0,255))*65536+Math.round(Ct(Un.g*255,0,255))*256+Math.round(Ct(Un.b*255,0,255))}getHexString(e=_i){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=At.workingColorSpace){At.workingToColorSpace(Un.copy(this),t);const s=Un.r,a=Un.g,l=Un.b,c=Math.max(s,a,l),f=Math.min(s,a,l);let h,p;const x=(f+c)/2;if(f===c)h=0,p=0;else{const v=c-f;switch(p=x<=.5?v/(c+f):v/(2-c-f),c){case s:h=(a-l)/v+(a<l?6:0);break;case a:h=(l-s)/v+2;break;case l:h=(s-a)/v+4;break}h/=6}return e.h=h,e.s=p,e.l=x,e}getRGB(e,t=At.workingColorSpace){return At.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=_i){At.workingToColorSpace(Un.copy(this),e);const t=Un.r,s=Un.g,a=Un.b;return e!==_i?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(a*255)})`}offsetHSL(e,t,s){return this.getHSL(zr),this.setHSL(zr.h+e,zr.s+t,zr.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(zr),e.getHSL(Kl);const s=Vd(zr.h,Kl.h,t),a=Vd(zr.s,Kl.s,t),l=Vd(zr.l,Kl.l,t);return this.setHSL(s,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*a,this.g=l[1]*t+l[4]*s+l[7]*a,this.b=l[2]*t+l[5]*s+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Un=new Mt;Mt.NAMES=kg;class Og extends Gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rs,this.environmentIntensity=1,this.environmentRotation=new Rs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Di=new te,lr=new te,Kd=new te,cr=new te,ua=new te,da=new te,ax=new te,Zd=new te,Jd=new te,Qd=new te,ef=new rn,tf=new rn,nf=new rn;class Ui{constructor(e=new te,t=new te,s=new te){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,a){a.subVectors(s,t),Di.subVectors(e,t),a.cross(Di);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,s,a,l){Di.subVectors(a,t),lr.subVectors(s,t),Kd.subVectors(e,t);const c=Di.dot(Di),f=Di.dot(lr),h=Di.dot(Kd),p=lr.dot(lr),x=lr.dot(Kd),v=c*p-f*f;if(v===0)return l.set(0,0,0),null;const g=1/v,S=(p*h-f*x)*g,M=(c*x-f*h)*g;return l.set(1-S-M,M,S)}static containsPoint(e,t,s,a){return this.getBarycoord(e,t,s,a,cr)===null?!1:cr.x>=0&&cr.y>=0&&cr.x+cr.y<=1}static getInterpolation(e,t,s,a,l,c,f,h){return this.getBarycoord(e,t,s,a,cr)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,cr.x),h.addScaledVector(c,cr.y),h.addScaledVector(f,cr.z),h)}static getInterpolatedAttribute(e,t,s,a,l,c){return ef.setScalar(0),tf.setScalar(0),nf.setScalar(0),ef.fromBufferAttribute(e,t),tf.fromBufferAttribute(e,s),nf.fromBufferAttribute(e,a),c.setScalar(0),c.addScaledVector(ef,l.x),c.addScaledVector(tf,l.y),c.addScaledVector(nf,l.z),c}static isFrontFacing(e,t,s,a){return Di.subVectors(s,t),lr.subVectors(e,t),Di.cross(lr).dot(a)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,a){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,s,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),lr.subVectors(this.a,this.b),Di.cross(lr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Ui.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Ui.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,a,l){return Ui.getInterpolation(e,this.a,this.b,this.c,t,s,a,l)}containsPoint(e){return Ui.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Ui.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,a=this.b,l=this.c;let c,f;ua.subVectors(a,s),da.subVectors(l,s),Zd.subVectors(e,s);const h=ua.dot(Zd),p=da.dot(Zd);if(h<=0&&p<=0)return t.copy(s);Jd.subVectors(e,a);const x=ua.dot(Jd),v=da.dot(Jd);if(x>=0&&v<=x)return t.copy(a);const g=h*v-x*p;if(g<=0&&h>=0&&x<=0)return c=h/(h-x),t.copy(s).addScaledVector(ua,c);Qd.subVectors(e,l);const S=ua.dot(Qd),M=da.dot(Qd);if(M>=0&&S<=M)return t.copy(l);const E=S*p-h*M;if(E<=0&&p>=0&&M<=0)return f=p/(p-M),t.copy(s).addScaledVector(da,f);const b=x*M-S*v;if(b<=0&&v-x>=0&&S-M>=0)return ax.subVectors(l,a),f=(v-x)/(v-x+(S-M)),t.copy(a).addScaledVector(ax,f);const y=1/(b+E+g);return c=E*y,f=g*y,t.copy(s).addScaledVector(ua,c).addScaledVector(da,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Oo{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(Ii.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(Ii.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=Ii.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let c=0,f=l.count;c<f;c++)e.isMesh===!0?e.getVertexPosition(c,Ii):Ii.fromBufferAttribute(l,c),Ii.applyMatrix4(e.matrixWorld),this.expandByPoint(Ii);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Zl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Zl.copy(s.boundingBox)),Zl.applyMatrix4(e.matrixWorld),this.union(Zl)}const a=e.children;for(let l=0,c=a.length;l<c;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ii),Ii.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),Jl.subVectors(this.max,_o),fa.subVectors(e.a,_o),ha.subVectors(e.b,_o),pa.subVectors(e.c,_o),jr.subVectors(ha,fa),Vr.subVectors(pa,ha),hs.subVectors(fa,pa);let t=[0,-jr.z,jr.y,0,-Vr.z,Vr.y,0,-hs.z,hs.y,jr.z,0,-jr.x,Vr.z,0,-Vr.x,hs.z,0,-hs.x,-jr.y,jr.x,0,-Vr.y,Vr.x,0,-hs.y,hs.x,0];return!rf(t,fa,ha,pa,Jl)||(t=[1,0,0,0,1,0,0,0,1],!rf(t,fa,ha,pa,Jl))?!1:(Ql.crossVectors(jr,Vr),t=[Ql.x,Ql.y,Ql.z],rf(t,fa,ha,pa,Jl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ii).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ii).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ur[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ur[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ur[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ur[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ur[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ur[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ur[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ur[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ur),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const ur=[new te,new te,new te,new te,new te,new te,new te,new te],Ii=new te,Zl=new Oo,fa=new te,ha=new te,pa=new te,jr=new te,Vr=new te,hs=new te,_o=new te,Jl=new te,Ql=new te,ps=new te;function rf(i,e,t,s,a){for(let l=0,c=i.length-3;l<=c;l+=3){ps.fromArray(i,l);const f=a.x*Math.abs(ps.x)+a.y*Math.abs(ps.y)+a.z*Math.abs(ps.z),h=e.dot(ps),p=t.dot(ps),x=s.dot(ps);if(Math.max(-Math.max(h,p,x),Math.min(h,p,x))>f)return!1}return!0}const un=new te,ec=new Lt;let g1=0;class kn extends Ds{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=X0,this.updateRanges=[],this.gpuType=Wi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[s+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)ec.fromBufferAttribute(this,t),ec.applyMatrix3(e),this.setXY(t,ec.x,ec.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)un.fromBufferAttribute(this,t),un.applyMatrix3(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)un.fromBufferAttribute(this,t),un.applyMatrix4(e),this.setXYZ(t,un.x,un.y,un.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)un.fromBufferAttribute(this,t),un.applyNormalMatrix(e),this.setXYZ(t,un.x,un.y,un.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)un.fromBufferAttribute(this,t),un.transformDirection(e),this.setXYZ(t,un.x,un.y,un.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=go(s,this.array)),s}setComponent(e,t,s){return this.normalized&&(s=Qn(s,this.array)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=go(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=go(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=go(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=go(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),s=Qn(s,this.array)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,a){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),s=Qn(s,this.array),a=Qn(a,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this}setXYZW(e,t,s,a,l){return e*=this.itemSize,this.normalized&&(t=Qn(t,this.array),s=Qn(s,this.array),a=Qn(a,this.array),l=Qn(l,this.array)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==X0&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:"dispose"})}}class Bg extends kn{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class zg extends kn{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class dn extends kn{constructor(e,t,s){super(new Float32Array(e),t,s)}}const v1=new Oo,yo=new te,sf=new te;class Bo{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):v1.setFromPoints(e).getCenter(s);let a=0;for(let l=0,c=e.length;l<c;l++)a=Math.max(a,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;yo.subVectors(e,this.center);const t=yo.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),a=(s-this.radius)*.5;this.center.addScaledVector(yo,a/s),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(sf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(yo.copy(e.center).add(sf)),this.expandByPoint(yo.copy(e.center).sub(sf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _1=0;const vi=new sn,af=new Gn,ma=new te,oi=new Oo,bo=new Oo,_n=new te;class Tn extends Ds{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=ko(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(QS(e)?zg:Bg)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new vt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return vi.makeRotationFromQuaternion(e),this.applyMatrix4(vi),this}rotateX(e){return vi.makeRotationX(e),this.applyMatrix4(vi),this}rotateY(e){return vi.makeRotationY(e),this.applyMatrix4(vi),this}rotateZ(e){return vi.makeRotationZ(e),this.applyMatrix4(vi),this}translate(e,t,s){return vi.makeTranslation(e,t,s),this.applyMatrix4(vi),this}scale(e,t,s){return vi.makeScale(e,t,s),this.applyMatrix4(vi),this}lookAt(e){return af.lookAt(e),af.updateMatrix(),this.applyMatrix4(af.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ma).negate(),this.translate(ma.x,ma.y,ma.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let a=0,l=e.length;a<l;a++){const c=e[a];s.push(c.x,c.y,c.z||0)}this.setAttribute("position",new dn(s,3))}else{const s=Math.min(e.length,t.count);for(let a=0;a<s;a++){const l=e[a];t.setXYZ(a,l.x,l.y,l.z||0)}e.length>t.count&&ut("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const l=t[s];oi.setFromBufferAttribute(l),this.morphTargetsRelative?(_n.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(_n),_n.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(_n)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Bo);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){const s=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let l=0,c=t.length;l<c;l++){const f=t[l];bo.setFromBufferAttribute(f),this.morphTargetsRelative?(_n.addVectors(oi.min,bo.min),oi.expandByPoint(_n),_n.addVectors(oi.max,bo.max),oi.expandByPoint(_n)):(oi.expandByPoint(bo.min),oi.expandByPoint(bo.max))}oi.getCenter(s);let a=0;for(let l=0,c=e.count;l<c;l++)_n.fromBufferAttribute(e,l),a=Math.max(a,s.distanceToSquared(_n));if(t)for(let l=0,c=t.length;l<c;l++){const f=t[l],h=this.morphTargetsRelative;for(let p=0,x=f.count;p<x;p++)_n.fromBufferAttribute(f,p),h&&(ma.fromBufferAttribute(e,p),_n.add(ma)),a=Math.max(a,s.distanceToSquared(_n))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,a=t.normal,l=t.uv;let c=this.getAttribute("tangent");(c===void 0||c.count!==s.count)&&(c=new kn(new Float32Array(4*s.count),4),this.setAttribute("tangent",c));const f=[],h=[];for(let T=0;T<s.count;T++)f[T]=new te,h[T]=new te;const p=new te,x=new te,v=new te,g=new Lt,S=new Lt,M=new Lt,E=new te,b=new te;function y(T,U,z){p.fromBufferAttribute(s,T),x.fromBufferAttribute(s,U),v.fromBufferAttribute(s,z),g.fromBufferAttribute(l,T),S.fromBufferAttribute(l,U),M.fromBufferAttribute(l,z),x.sub(p),v.sub(p),S.sub(g),M.sub(g);const j=1/(S.x*M.y-M.x*S.y);isFinite(j)&&(E.copy(x).multiplyScalar(M.y).addScaledVector(v,-S.y).multiplyScalar(j),b.copy(v).multiplyScalar(S.x).addScaledVector(x,-M.x).multiplyScalar(j),f[T].add(E),f[U].add(E),f[z].add(E),h[T].add(b),h[U].add(b),h[z].add(b))}let P=this.groups;P.length===0&&(P=[{start:0,count:e.count}]);for(let T=0,U=P.length;T<U;++T){const z=P[T],j=z.start,Z=z.count;for(let fe=j,ne=j+Z;fe<ne;fe+=3)y(e.getX(fe+0),e.getX(fe+1),e.getX(fe+2))}const R=new te,A=new te,I=new te,L=new te;function k(T){I.fromBufferAttribute(a,T),L.copy(I);const U=f[T];R.copy(U),R.sub(I.multiplyScalar(I.dot(U))).normalize(),A.crossVectors(L,U);const j=A.dot(h[T])<0?-1:1;c.setXYZW(T,R.x,R.y,R.z,j)}for(let T=0,U=P.length;T<U;++T){const z=P[T],j=z.start,Z=z.count;for(let fe=j,ne=j+Z;fe<ne;fe+=3)k(e.getX(fe+0)),k(e.getX(fe+1)),k(e.getX(fe+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new kn(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let g=0,S=s.count;g<S;g++)s.setXYZ(g,0,0,0);const a=new te,l=new te,c=new te,f=new te,h=new te,p=new te,x=new te,v=new te;if(e)for(let g=0,S=e.count;g<S;g+=3){const M=e.getX(g+0),E=e.getX(g+1),b=e.getX(g+2);a.fromBufferAttribute(t,M),l.fromBufferAttribute(t,E),c.fromBufferAttribute(t,b),x.subVectors(c,l),v.subVectors(a,l),x.cross(v),f.fromBufferAttribute(s,M),h.fromBufferAttribute(s,E),p.fromBufferAttribute(s,b),f.add(x),h.add(x),p.add(x),s.setXYZ(M,f.x,f.y,f.z),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(b,p.x,p.y,p.z)}else for(let g=0,S=t.count;g<S;g+=3)a.fromBufferAttribute(t,g+0),l.fromBufferAttribute(t,g+1),c.fromBufferAttribute(t,g+2),x.subVectors(c,l),v.subVectors(a,l),x.cross(v),s.setXYZ(g+0,x.x,x.y,x.z),s.setXYZ(g+1,x.x,x.y,x.z),s.setXYZ(g+2,x.x,x.y,x.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)_n.fromBufferAttribute(e,t),_n.normalize(),e.setXYZ(t,_n.x,_n.y,_n.z)}toNonIndexed(){function e(f,h){const p=f.array,x=f.itemSize,v=f.normalized,g=new p.constructor(h.length*x);let S=0,M=0;for(let E=0,b=h.length;E<b;E++){f.isInterleavedBufferAttribute?S=h[E]*f.data.stride+f.offset:S=h[E]*x;for(let y=0;y<x;y++)g[M++]=p[S++]}return new kn(g,x,v)}if(this.index===null)return ut("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Tn,s=this.index.array,a=this.attributes;for(const f in a){const h=a[f],p=e(h,s);t.setAttribute(f,p)}const l=this.morphAttributes;for(const f in l){const h=[],p=l[f];for(let x=0,v=p.length;x<v;x++){const g=p[x],S=e(g,s);h.push(S)}t.morphAttributes[f]=h}t.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let f=0,h=c.length;f<h;f++){const p=c[f];t.addGroup(p.start,p.count,p.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const h=this.parameters;for(const p in h)h[p]!==void 0&&(e[p]=h[p]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const h in s){const p=s[h];e.data.attributes[h]=p.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const p=this.morphAttributes[h],x=[];for(let v=0,g=p.length;v<g;v++){const S=p[v];x.push(S.toJSON(e.data))}x.length>0&&(a[h]=x,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(e.data.groups=JSON.parse(JSON.stringify(c)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const a=e.attributes;for(const p in a){const x=a[p];this.setAttribute(p,x.clone(t))}const l=e.morphAttributes;for(const p in l){const x=[],v=l[p];for(let g=0,S=v.length;g<S;g++)x.push(v[g].clone(t));this.morphAttributes[p]=x}this.morphTargetsRelative=e.morphTargetsRelative;const c=e.groups;for(let p=0,x=c.length;p<x;p++){const v=c[p];this.addGroup(v.start,v.count,v.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}let y1=0;class Pa extends Ds{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=ko(),this.name="",this.type="Material",this.blending=ya,this.side=qr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ef,this.blendDst=wf,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=Ea,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=W0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=sa,this.stencilZFail=sa,this.stencilZPass=sa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){ut(`Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){ut(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(s):a&&a.isVector2&&s&&s.isVector2||a&&a.isEuler&&s&&s.isEuler||a&&a.isVector3&&s&&s.isVector3?a.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==ya&&(s.blending=this.blending),this.side!==qr&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Ef&&(s.blendSrc=this.blendSrc),this.blendDst!==wf&&(s.blendDst=this.blendDst),this.blendEquation!==vs&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Ea&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==W0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==sa&&(s.stencilFail=this.stencilFail),this.stencilZFail!==sa&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==sa&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.allowOverride===!1&&(s.allowOverride=!1),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function a(l){const c=[];for(const f in l){const h=l[f];delete h.metadata,c.push(h)}return c}if(t){const l=a(e.textures),c=a(e.images);l.length>0&&(s.textures=l),c.length>0&&(s.images=c)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Lt().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const a=t.length;s=new Array(a);for(let l=0;l!==a;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const dr=new te,of=new te,tc=new te,Hr=new te,lf=new te,nc=new te,cf=new te;class Ih{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,s,a){of.copy(e).add(t).multiplyScalar(.5),tc.copy(t).sub(e).normalize(),Hr.copy(this.origin).sub(of);const l=e.distanceTo(t)*.5,c=-this.direction.dot(tc),f=Hr.dot(this.direction),h=-Hr.dot(tc),p=Hr.lengthSq(),x=Math.abs(1-c*c);let v,g,S,M;if(x>0)if(v=c*h-f,g=c*f-h,M=l*x,v>=0)if(g>=-M)if(g<=M){const E=1/x;v*=E,g*=E,S=v*(v+c*g+2*f)+g*(c*v+g+2*h)+p}else g=l,v=Math.max(0,-(c*g+f)),S=-v*v+g*(g+2*h)+p;else g=-l,v=Math.max(0,-(c*g+f)),S=-v*v+g*(g+2*h)+p;else g<=-M?(v=Math.max(0,-(-c*l+f)),g=v>0?-l:Math.min(Math.max(-l,-h),l),S=-v*v+g*(g+2*h)+p):g<=M?(v=0,g=Math.min(Math.max(-l,-h),l),S=g*(g+2*h)+p):(v=Math.max(0,-(c*l+f)),g=v>0?l:Math.min(Math.max(-l,-h),l),S=-v*v+g*(g+2*h)+p);else g=c>0?-l:l,v=Math.max(0,-(c*g+f)),S=-v*v+g*(g+2*h)+p;return s&&s.copy(this.origin).addScaledVector(this.direction,v),a&&a.copy(of).addScaledVector(tc,g),S}intersectSphere(e,t){dr.subVectors(e.center,this.origin);const s=dr.dot(this.direction),a=dr.dot(dr)-s*s,l=e.radius*e.radius;if(a>l)return null;const c=Math.sqrt(l-a),f=s-c,h=s+c;return h<0?null:f<0?this.at(h,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,a,l,c,f,h;const p=1/this.direction.x,x=1/this.direction.y,v=1/this.direction.z,g=this.origin;return p>=0?(s=(e.min.x-g.x)*p,a=(e.max.x-g.x)*p):(s=(e.max.x-g.x)*p,a=(e.min.x-g.x)*p),x>=0?(l=(e.min.y-g.y)*x,c=(e.max.y-g.y)*x):(l=(e.max.y-g.y)*x,c=(e.min.y-g.y)*x),s>c||l>a||((l>s||isNaN(s))&&(s=l),(c<a||isNaN(a))&&(a=c),v>=0?(f=(e.min.z-g.z)*v,h=(e.max.z-g.z)*v):(f=(e.max.z-g.z)*v,h=(e.min.z-g.z)*v),s>h||f>a)||((f>s||s!==s)&&(s=f),(h<a||a!==a)&&(a=h),a<0)?null:this.at(s>=0?s:a,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,s,a,l){lf.subVectors(t,e),nc.subVectors(s,e),cf.crossVectors(lf,nc);let c=this.direction.dot(cf),f;if(c>0){if(a)return null;f=1}else if(c<0)f=-1,c=-c;else return null;Hr.subVectors(this.origin,e);const h=f*this.direction.dot(nc.crossVectors(Hr,nc));if(h<0)return null;const p=f*this.direction.dot(lf.cross(Hr));if(p<0||h+p>c)return null;const x=-f*Hr.dot(cf);return x<0?null:this.at(x/c,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class _a extends Pa{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rs,this.combine=vg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ox=new sn,ms=new Ih,ic=new Bo,lx=new te,rc=new te,sc=new te,ac=new te,uf=new te,oc=new te,cx=new te,lc=new te;class ci extends Gn{constructor(e=new Tn,t=new _a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){const s=this.geometry,a=s.attributes.position,l=s.morphAttributes.position,c=s.morphTargetsRelative;t.fromBufferAttribute(a,e);const f=this.morphTargetInfluences;if(l&&f){oc.set(0,0,0);for(let h=0,p=l.length;h<p;h++){const x=f[h],v=l[h];x!==0&&(uf.fromBufferAttribute(v,e),c?oc.addScaledVector(uf,x):oc.addScaledVector(uf.sub(t),x))}t.add(oc)}return t}raycast(e,t){const s=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),ic.copy(s.boundingSphere),ic.applyMatrix4(l),ms.copy(e.ray).recast(e.near),!(ic.containsPoint(ms.origin)===!1&&(ms.intersectSphere(ic,lx)===null||ms.origin.distanceToSquared(lx)>(e.far-e.near)**2))&&(ox.copy(l).invert(),ms.copy(e.ray).applyMatrix4(ox),!(s.boundingBox!==null&&ms.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,s){let a;const l=this.geometry,c=this.material,f=l.index,h=l.attributes.position,p=l.attributes.uv,x=l.attributes.uv1,v=l.attributes.normal,g=l.groups,S=l.drawRange;if(f!==null)if(Array.isArray(c))for(let M=0,E=g.length;M<E;M++){const b=g[M],y=c[b.materialIndex],P=Math.max(b.start,S.start),R=Math.min(f.count,Math.min(b.start+b.count,S.start+S.count));for(let A=P,I=R;A<I;A+=3){const L=f.getX(A),k=f.getX(A+1),T=f.getX(A+2);a=cc(this,y,e,s,p,x,v,L,k,T),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=b.materialIndex,t.push(a))}}else{const M=Math.max(0,S.start),E=Math.min(f.count,S.start+S.count);for(let b=M,y=E;b<y;b+=3){const P=f.getX(b),R=f.getX(b+1),A=f.getX(b+2);a=cc(this,c,e,s,p,x,v,P,R,A),a&&(a.faceIndex=Math.floor(b/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(c))for(let M=0,E=g.length;M<E;M++){const b=g[M],y=c[b.materialIndex],P=Math.max(b.start,S.start),R=Math.min(h.count,Math.min(b.start+b.count,S.start+S.count));for(let A=P,I=R;A<I;A+=3){const L=A,k=A+1,T=A+2;a=cc(this,y,e,s,p,x,v,L,k,T),a&&(a.faceIndex=Math.floor(A/3),a.face.materialIndex=b.materialIndex,t.push(a))}}else{const M=Math.max(0,S.start),E=Math.min(h.count,S.start+S.count);for(let b=M,y=E;b<y;b+=3){const P=b,R=b+1,A=b+2;a=cc(this,c,e,s,p,x,v,P,R,A),a&&(a.faceIndex=Math.floor(b/3),t.push(a))}}}}function b1(i,e,t,s,a,l,c,f){let h;if(e.side===ti?h=s.intersectTriangle(c,l,a,!0,f):h=s.intersectTriangle(a,l,c,e.side===qr,f),h===null)return null;lc.copy(f),lc.applyMatrix4(i.matrixWorld);const p=t.ray.origin.distanceTo(lc);return p<t.near||p>t.far?null:{distance:p,point:lc.clone(),object:i}}function cc(i,e,t,s,a,l,c,f,h,p){i.getVertexPosition(f,rc),i.getVertexPosition(h,sc),i.getVertexPosition(p,ac);const x=b1(i,e,t,s,rc,sc,ac,cx);if(x){const v=new te;Ui.getBarycoord(cx,rc,sc,ac,v),a&&(x.uv=Ui.getInterpolatedAttribute(a,f,h,p,v,new Lt)),l&&(x.uv1=Ui.getInterpolatedAttribute(l,f,h,p,v,new Lt)),c&&(x.normal=Ui.getInterpolatedAttribute(c,f,h,p,v,new te),x.normal.dot(s.direction)>0&&x.normal.multiplyScalar(-1));const g={a:f,b:h,c:p,normal:new te,materialIndex:0};Ui.getNormal(rc,sc,ac,g.normal),x.face=g,x.barycoord=v}return x}class S1 extends Bn{constructor(e=null,t=1,s=1,a,l,c,f,h,p=wn,x=wn,v,g){super(null,c,f,h,p,x,a,l,v,g),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const df=new te,M1=new te,E1=new vt;class gs{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,a){return this.normal.set(e,t,s),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const a=df.subVectors(s,t).cross(M1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){const a=e.delta(df),l=this.normal.dot(a);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return s===!0&&(c<0||c>1)?null:t.copy(e.start).addScaledVector(a,c)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||E1.getNormalMatrix(e),a=this.coplanarPoint(df).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const xs=new Bo,w1=new Lt(.5,.5),uc=new te;class jg{constructor(e=new gs,t=new gs,s=new gs,a=new gs,l=new gs,c=new gs){this.planes=[e,t,s,a,l,c]}set(e,t,s,a,l,c){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(s),f[3].copy(a),f[4].copy(l),f[5].copy(c),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Xi,s=!1){const a=this.planes,l=e.elements,c=l[0],f=l[1],h=l[2],p=l[3],x=l[4],v=l[5],g=l[6],S=l[7],M=l[8],E=l[9],b=l[10],y=l[11],P=l[12],R=l[13],A=l[14],I=l[15];if(a[0].setComponents(p-c,S-x,y-M,I-P).normalize(),a[1].setComponents(p+c,S+x,y+M,I+P).normalize(),a[2].setComponents(p+f,S+v,y+E,I+R).normalize(),a[3].setComponents(p-f,S-v,y-E,I-R).normalize(),s)a[4].setComponents(h,g,b,A).normalize(),a[5].setComponents(p-h,S-g,y-b,I-A).normalize();else if(a[4].setComponents(p-h,S-g,y-b,I-A).normalize(),t===Xi)a[5].setComponents(p+h,S+g,y+b,I+A).normalize();else if(t===Uc)a[5].setComponents(h,g,b,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);const t=w1.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){const t=this.planes,s=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const a=t[s];if(uc.x=a.normal.x>0?e.max.x:e.min.x,uc.y=a.normal.y>0?e.max.y:e.min.y,uc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(uc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Vg extends Pa{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Mt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const kc=new te,Oc=new te,ux=new sn,So=new Ih,dc=new Bo,ff=new te,dx=new te;class T1 extends Gn{constructor(e=new Tn,t=new Vg){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[0];for(let a=1,l=t.count;a<l;a++)kc.fromBufferAttribute(t,a-1),Oc.fromBufferAttribute(t,a),s[a]=s[a-1],s[a]+=kc.distanceTo(Oc);e.setAttribute("lineDistance",new dn(s,1))}else ut("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const s=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,c=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),dc.copy(s.boundingSphere),dc.applyMatrix4(a),dc.radius+=l,e.ray.intersectsSphere(dc)===!1)return;ux.copy(a).invert(),So.copy(e.ray).applyMatrix4(ux);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=f*f,p=this.isLineSegments?2:1,x=s.index,g=s.attributes.position;if(x!==null){const S=Math.max(0,c.start),M=Math.min(x.count,c.start+c.count);for(let E=S,b=M-1;E<b;E+=p){const y=x.getX(E),P=x.getX(E+1),R=fc(this,e,So,h,y,P,E);R&&t.push(R)}if(this.isLineLoop){const E=x.getX(M-1),b=x.getX(S),y=fc(this,e,So,h,E,b,M-1);y&&t.push(y)}}else{const S=Math.max(0,c.start),M=Math.min(g.count,c.start+c.count);for(let E=S,b=M-1;E<b;E+=p){const y=fc(this,e,So,h,E,E+1,E);y&&t.push(y)}if(this.isLineLoop){const E=fc(this,e,So,h,M-1,S,M-1);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function fc(i,e,t,s,a,l,c){const f=i.geometry.attributes.position;if(kc.fromBufferAttribute(f,a),Oc.fromBufferAttribute(f,l),t.distanceSqToSegment(kc,Oc,ff,dx)>s)return;ff.applyMatrix4(i.matrixWorld);const p=e.ray.origin.distanceTo(ff);if(!(p<e.near||p>e.far))return{distance:p,point:dx.clone().applyMatrix4(i.matrixWorld),index:c,face:null,faceIndex:null,barycoord:null,object:i}}const fx=new te,hx=new te;class A1 extends T1{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,s=[];for(let a=0,l=t.count;a<l;a+=2)fx.fromBufferAttribute(t,a),hx.fromBufferAttribute(t,a+1),s[a]=a===0?0:s[a-1],s[a+1]=s[a]+fx.distanceTo(hx);e.setAttribute("lineDistance",new dn(s,1))}else ut("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Uh extends Pa{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Mt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const px=new sn,fh=new Ih,hc=new Bo,pc=new te;class Hg extends Gn{constructor(e=new Tn,t=new Uh){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const s=this.geometry,a=this.matrixWorld,l=e.params.Points.threshold,c=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),hc.copy(s.boundingSphere),hc.applyMatrix4(a),hc.radius+=l,e.ray.intersectsSphere(hc)===!1)return;px.copy(a).invert(),fh.copy(e.ray).applyMatrix4(px);const f=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=f*f,p=s.index,v=s.attributes.position;if(p!==null){const g=Math.max(0,c.start),S=Math.min(p.count,c.start+c.count);for(let M=g,E=S;M<E;M++){const b=p.getX(M);pc.fromBufferAttribute(v,b),mx(pc,b,h,a,e,t,this)}}else{const g=Math.max(0,c.start),S=Math.min(v.count,c.start+c.count);for(let M=g,E=S;M<E;M++)pc.fromBufferAttribute(v,M),mx(pc,M,h,a,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const a=t[s[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,c=a.length;l<c;l++){const f=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}}function mx(i,e,t,s,a,l,c){const f=fh.distanceSqToPoint(i);if(f<t){const h=new te;fh.closestPointToPoint(i,h),h.applyMatrix4(s);const p=a.ray.origin.distanceTo(h);if(p<a.near||p>a.far)return;l.push({distance:p,distanceToRay:Math.sqrt(f),point:h,index:e,face:null,faceIndex:null,barycoord:null,object:c})}}class Gg extends Bn{constructor(e=[],t=As,s,a,l,c,f,h,p,x){super(e,t,s,a,l,c,f,h,p,x),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wg extends Bn{constructor(e,t,s,a,l,c,f,h,p){super(e,t,s,a,l,c,f,h,p),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ta extends Bn{constructor(e,t,s=Yi,a,l,c,f=wn,h=wn,p,x=_r,v=1){if(x!==_r&&x!==Ss)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const g={width:e,height:t,depth:v};super(g,a,l,c,f,h,x,s,p),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Dh(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class C1 extends Ta{constructor(e,t=Yi,s=As,a,l,c=wn,f=wn,h,p=_r){const x={width:e,height:e,depth:1},v=[x,x,x,x,x,x];super(e,e,t,s,a,l,c,f,h,p),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Xg extends Bn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class zo extends Tn{constructor(e=1,t=1,s=1,a=1,l=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:a,heightSegments:l,depthSegments:c};const f=this;a=Math.floor(a),l=Math.floor(l),c=Math.floor(c);const h=[],p=[],x=[],v=[];let g=0,S=0;M("z","y","x",-1,-1,s,t,e,c,l,0),M("z","y","x",1,-1,s,t,-e,c,l,1),M("x","z","y",1,1,e,s,t,a,c,2),M("x","z","y",1,-1,e,s,-t,a,c,3),M("x","y","z",1,-1,e,t,s,a,l,4),M("x","y","z",-1,-1,e,t,-s,a,l,5),this.setIndex(h),this.setAttribute("position",new dn(p,3)),this.setAttribute("normal",new dn(x,3)),this.setAttribute("uv",new dn(v,2));function M(E,b,y,P,R,A,I,L,k,T,U){const z=A/k,j=I/T,Z=A/2,fe=I/2,ne=L/2,B=k+1,ie=T+1;let X=0,W=0;const le=new te;for(let q=0;q<ie;q++){const D=q*j-fe;for(let Y=0;Y<B;Y++){const Se=Y*z-Z;le[E]=Se*P,le[b]=D*R,le[y]=ne,p.push(le.x,le.y,le.z),le[E]=0,le[b]=0,le[y]=L>0?1:-1,x.push(le.x,le.y,le.z),v.push(Y/k),v.push(1-q/T),X+=1}}for(let q=0;q<T;q++)for(let D=0;D<k;D++){const Y=g+D+B*q,Se=g+D+B*(q+1),Re=g+(D+1)+B*(q+1),Ve=g+(D+1)+B*q;h.push(Y,Se,Ve),h.push(Se,Re,Ve),W+=6}f.addGroup(S,W,U),S+=W,g+=X}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new zo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Fh extends Tn{constructor(e=[],t=[],s=1,a=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:s,detail:a};const l=[],c=[];f(a),p(s),x(),this.setAttribute("position",new dn(l,3)),this.setAttribute("normal",new dn(l.slice(),3)),this.setAttribute("uv",new dn(c,2)),a===0?this.computeVertexNormals():this.normalizeNormals();function f(P){const R=new te,A=new te,I=new te;for(let L=0;L<t.length;L+=3)S(t[L+0],R),S(t[L+1],A),S(t[L+2],I),h(R,A,I,P)}function h(P,R,A,I){const L=I+1,k=[];for(let T=0;T<=L;T++){k[T]=[];const U=P.clone().lerp(A,T/L),z=R.clone().lerp(A,T/L),j=L-T;for(let Z=0;Z<=j;Z++)Z===0&&T===L?k[T][Z]=U:k[T][Z]=U.clone().lerp(z,Z/j)}for(let T=0;T<L;T++)for(let U=0;U<2*(L-T)-1;U++){const z=Math.floor(U/2);U%2===0?(g(k[T][z+1]),g(k[T+1][z]),g(k[T][z])):(g(k[T][z+1]),g(k[T+1][z+1]),g(k[T+1][z]))}}function p(P){const R=new te;for(let A=0;A<l.length;A+=3)R.x=l[A+0],R.y=l[A+1],R.z=l[A+2],R.normalize().multiplyScalar(P),l[A+0]=R.x,l[A+1]=R.y,l[A+2]=R.z}function x(){const P=new te;for(let R=0;R<l.length;R+=3){P.x=l[R+0],P.y=l[R+1],P.z=l[R+2];const A=b(P)/2/Math.PI+.5,I=y(P)/Math.PI+.5;c.push(A,1-I)}M(),v()}function v(){for(let P=0;P<c.length;P+=6){const R=c[P+0],A=c[P+2],I=c[P+4],L=Math.max(R,A,I),k=Math.min(R,A,I);L>.9&&k<.1&&(R<.2&&(c[P+0]+=1),A<.2&&(c[P+2]+=1),I<.2&&(c[P+4]+=1))}}function g(P){l.push(P.x,P.y,P.z)}function S(P,R){const A=P*3;R.x=e[A+0],R.y=e[A+1],R.z=e[A+2]}function M(){const P=new te,R=new te,A=new te,I=new te,L=new Lt,k=new Lt,T=new Lt;for(let U=0,z=0;U<l.length;U+=9,z+=6){P.set(l[U+0],l[U+1],l[U+2]),R.set(l[U+3],l[U+4],l[U+5]),A.set(l[U+6],l[U+7],l[U+8]),L.set(c[z+0],c[z+1]),k.set(c[z+2],c[z+3]),T.set(c[z+4],c[z+5]),I.copy(P).add(R).add(A).divideScalar(3);const j=b(I);E(L,z+0,P,j),E(k,z+2,R,j),E(T,z+4,A,j)}}function E(P,R,A,I){I<0&&P.x===1&&(c[R]=P.x-1),A.x===0&&A.z===0&&(c[R]=I/2/Math.PI+.5)}function b(P){return Math.atan2(P.z,-P.x)}function y(P){return Math.atan2(-P.y,Math.sqrt(P.x*P.x+P.z*P.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fh(e.vertices,e.indices,e.radius,e.detail)}}class kh extends Fh{constructor(e=1,t=0){const s=(1+Math.sqrt(5))/2,a=[-1,s,0,1,s,0,-1,-s,0,1,-s,0,0,-1,s,0,1,s,0,-1,-s,0,1,-s,s,0,-1,s,0,1,-s,0,-1,-s,0,1],l=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(a,l,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new kh(e.radius,e.detail)}}class Wc extends Tn{constructor(e=1,t=1,s=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:a};const l=e/2,c=t/2,f=Math.floor(s),h=Math.floor(a),p=f+1,x=h+1,v=e/f,g=t/h,S=[],M=[],E=[],b=[];for(let y=0;y<x;y++){const P=y*g-c;for(let R=0;R<p;R++){const A=R*v-l;M.push(A,-P,0),E.push(0,0,1),b.push(R/f),b.push(1-y/h)}}for(let y=0;y<h;y++)for(let P=0;P<f;P++){const R=P+p*y,A=P+p*(y+1),I=P+1+p*(y+1),L=P+1+p*y;S.push(R,A,L),S.push(A,I,L)}this.setIndex(S),this.setAttribute("position",new dn(M,3)),this.setAttribute("normal",new dn(E,3)),this.setAttribute("uv",new dn(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wc(e.width,e.height,e.widthSegments,e.heightSegments)}}class Oh extends Tn{constructor(e=1,t=32,s=16,a=0,l=Math.PI*2,c=0,f=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:s,phiStart:a,phiLength:l,thetaStart:c,thetaLength:f},t=Math.max(3,Math.floor(t)),s=Math.max(2,Math.floor(s));const h=Math.min(c+f,Math.PI);let p=0;const x=[],v=new te,g=new te,S=[],M=[],E=[],b=[];for(let y=0;y<=s;y++){const P=[],R=y/s,A=c+R*f,I=e*Math.cos(A),L=Math.sqrt(e*e-I*I);let k=0;y===0&&c===0?k=.5/t:y===s&&h===Math.PI&&(k=-.5/t);for(let T=0;T<=t;T++){const U=T/t,z=a+U*l;v.x=-L*Math.cos(z),v.y=I,v.z=L*Math.sin(z),M.push(v.x,v.y,v.z),g.copy(v).normalize(),E.push(g.x,g.y,g.z),b.push(U+k,1-R),P.push(p++)}x.push(P)}for(let y=0;y<s;y++)for(let P=0;P<t;P++){const R=x[y][P+1],A=x[y][P],I=x[y+1][P],L=x[y+1][P+1];(y!==0||c>0)&&S.push(R,A,L),(y!==s-1||h<Math.PI)&&S.push(A,I,L)}this.setIndex(S),this.setAttribute("position",new dn(M,3)),this.setAttribute("normal",new dn(E,3)),this.setAttribute("uv",new dn(b,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Oh(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Bc extends Tn{constructor(e=1,t=.4,s=12,a=48,l=Math.PI*2,c=0,f=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:s,tubularSegments:a,arc:l,thetaStart:c,thetaLength:f},s=Math.floor(s),a=Math.floor(a);const h=[],p=[],x=[],v=[],g=new te,S=new te,M=new te;for(let E=0;E<=s;E++){const b=c+E/s*f;for(let y=0;y<=a;y++){const P=y/a*l;S.x=(e+t*Math.cos(b))*Math.cos(P),S.y=(e+t*Math.cos(b))*Math.sin(P),S.z=t*Math.sin(b),p.push(S.x,S.y,S.z),g.x=e*Math.cos(P),g.y=e*Math.sin(P),M.subVectors(S,g).normalize(),x.push(M.x,M.y,M.z),v.push(y/a),v.push(E/s)}}for(let E=1;E<=s;E++)for(let b=1;b<=a;b++){const y=(a+1)*E+b-1,P=(a+1)*(E-1)+b-1,R=(a+1)*(E-1)+b,A=(a+1)*E+b;h.push(y,P,A),h.push(P,R,A)}this.setIndex(h),this.setAttribute("position",new dn(p,3)),this.setAttribute("normal",new dn(x,3)),this.setAttribute("uv",new dn(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}function Aa(i){const e={};for(const t in i){e[t]={};for(const s in i[t]){const a=i[t][s];if(xx(a))a.isRenderTargetTexture?(ut("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=a.clone();else if(Array.isArray(a))if(xx(a[0])){const l=[];for(let c=0,f=a.length;c<f;c++)l[c]=a[c].clone();e[t][s]=l}else e[t][s]=a.slice();else e[t][s]=a}}return e}function Hn(i){const e={};for(let t=0;t<i.length;t++){const s=Aa(i[t]);for(const a in s)e[a]=s[a]}return e}function xx(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function R1(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function qg(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:At.workingColorSpace}const N1={clone:Aa,merge:Hn};var P1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,L1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ki extends Pa{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=P1,this.fragmentShader=L1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Aa(e.uniforms),this.uniformsGroups=R1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const c=this.uniforms[a].value;c&&c.isTexture?t.uniforms[a]={type:"t",value:c.toJSON(e).uuid}:c&&c.isColor?t.uniforms[a]={type:"c",value:c.getHex()}:c&&c.isVector2?t.uniforms[a]={type:"v2",value:c.toArray()}:c&&c.isVector3?t.uniforms[a]={type:"v3",value:c.toArray()}:c&&c.isVector4?t.uniforms[a]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?t.uniforms[a]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?t.uniforms[a]={type:"m4",value:c.toArray()}:t.uniforms[a]={value:c}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const a in this.extensions)this.extensions[a]===!0&&(s[a]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const s in e.uniforms){const a=e.uniforms[s];switch(this.uniforms[s]={},a.type){case"t":this.uniforms[s].value=t[a.value]||null;break;case"c":this.uniforms[s].value=new Mt().setHex(a.value);break;case"v2":this.uniforms[s].value=new Lt().fromArray(a.value);break;case"v3":this.uniforms[s].value=new te().fromArray(a.value);break;case"v4":this.uniforms[s].value=new rn().fromArray(a.value);break;case"m3":this.uniforms[s].value=new vt().fromArray(a.value);break;case"m4":this.uniforms[s].value=new sn().fromArray(a.value);break;default:this.uniforms[s].value=a.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class D1 extends Ki{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class I1 extends Pa{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=WS,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class U1 extends Pa{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const mc=new te,xc=new Na,Vi=new te;class $g extends Gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=Xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mc,xc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,xc,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){super.updateWorldMatrix(e,t,s),this.matrixWorld.decompose(mc,xc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mc,xc,Vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gr=new te,gx=new Lt,vx=new Lt;class li extends $g{constructor(e=50,t=1,s=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=dh*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(jd*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return dh*2*Math.atan(Math.tan(jd*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Gr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z),Gr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Gr.x,Gr.y).multiplyScalar(-e/Gr.z)}getViewSize(e,t){return this.getViewBounds(e,gx,vx),t.subVectors(vx,gx)}setViewOffset(e,t,s,a,l,c){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(jd*.5*this.fov)/this.zoom,s=2*t,a=this.aspect*s,l=-.5*a;const c=this.view;if(this.view!==null&&this.view.enabled){const h=c.fullWidth,p=c.fullHeight;l+=c.offsetX*a/h,t-=c.offsetY*s/p,a*=c.width/h,s*=c.height/p}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Yg extends $g{constructor(e=-1,t=1,s=1,a=-1,l=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=a,this.near=l,this.far=c,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,a,l,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=a,this.view.width=l,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=s-e,c=s+e,f=a+t,h=a-t;if(this.view!==null&&this.view.enabled){const p=(this.right-this.left)/this.view.fullWidth/this.zoom,x=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=p*this.view.offsetX,c=l+p*this.view.width,f-=x*this.view.offsetY,h=f-x*this.view.height}this.projectionMatrix.makeOrthographic(l,c,f,h,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const xa=-90,ga=1;class F1 extends Gn{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new li(xa,ga,e,t);a.layers=this.layers,this.add(a);const l=new li(xa,ga,e,t);l.layers=this.layers,this.add(l);const c=new li(xa,ga,e,t);c.layers=this.layers,this.add(c);const f=new li(xa,ga,e,t);f.layers=this.layers,this.add(f);const h=new li(xa,ga,e,t);h.layers=this.layers,this.add(h);const p=new li(xa,ga,e,t);p.layers=this.layers,this.add(p)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,a,l,c,f,h]=t;for(const p of t)this.remove(p);if(e===Xi)s.up.set(0,1,0),s.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Uc)s.up.set(0,-1,0),s.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const p of t)this.add(p),p.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,c,f,h,p,x]=this.children,v=e.getRenderTarget(),g=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),M=e.xr.enabled;e.xr.enabled=!1;const E=s.texture.generateMipmaps;s.texture.generateMipmaps=!1;let b=!1;e.isWebGLRenderer===!0?b=e.state.buffers.depth.getReversed():b=e.reversedDepthBuffer,e.setRenderTarget(s,0,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,1,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(s,2,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(s,3,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(s,4,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),s.texture.generateMipmaps=E,e.setRenderTarget(s,5,a),b&&e.autoClear===!1&&e.clearDepth(),e.render(t,x),e.setRenderTarget(v,g,S),e.xr.enabled=M,s.texture.needsPMREMUpdate=!0}}class k1 extends li{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}let O1=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,ut("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};const Yh=class Yh{constructor(e,t,s,a){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,s,a)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let s=0;s<4;s++)this.elements[s]=e[s+t];return this}set(e,t,s,a){const l=this.elements;return l[0]=e,l[2]=t,l[1]=s,l[3]=a,this}};Yh.prototype.isMatrix2=!0;let _x=Yh;function yx(i,e,t,s){const a=B1(s);switch(t){case Pg:return i*e;case Dg:return i*e/a.components*a.byteLength;case Ch:return i*e/a.components*a.byteLength;case Cs:return i*e*2/a.components*a.byteLength;case Rh:return i*e*2/a.components*a.byteLength;case Lg:return i*e*3/a.components*a.byteLength;case Fi:return i*e*4/a.components*a.byteLength;case Nh:return i*e*4/a.components*a.byteLength;case Mc:case Ec:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case wc:case Tc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ff:case Of:return Math.max(i,16)*Math.max(e,8)/4;case Uf:case kf:return Math.max(i,8)*Math.max(e,8)/2;case Bf:case zf:case Vf:case Hf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case jf:case Pc:case Gf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wf:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xf:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qf:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $f:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Yf:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Kf:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Zf:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Jf:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Qf:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case eh:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case th:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case nh:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ih:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rh:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sh:case ah:case oh:return Math.ceil(i/4)*Math.ceil(e/4)*16;case lh:case ch:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Lc:case uh:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function B1(i){switch(i){case yi:case Ag:return{byteLength:1,components:1};case No:case Cg:case vr:return{byteLength:2,components:1};case Th:case Ah:return{byteLength:2,components:4};case Yi:case wh:case Wi:return{byteLength:4,components:1};case Rg:case Ng:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Eh}}));typeof window<"u"&&(window.__THREE__?ut("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Eh);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Kg(){let i=null,e=!1,t=null,s=null;function a(l,c){t(l,c),s=i.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(s=i.requestAnimationFrame(a),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){i=l}}}function z1(i){const e=new WeakMap;function t(f,h){const p=f.array,x=f.usage,v=p.byteLength,g=i.createBuffer();i.bindBuffer(h,g),i.bufferData(h,p,x),f.onUploadCallback();let S;if(p instanceof Float32Array)S=i.FLOAT;else if(typeof Float16Array<"u"&&p instanceof Float16Array)S=i.HALF_FLOAT;else if(p instanceof Uint16Array)f.isFloat16BufferAttribute?S=i.HALF_FLOAT:S=i.UNSIGNED_SHORT;else if(p instanceof Int16Array)S=i.SHORT;else if(p instanceof Uint32Array)S=i.UNSIGNED_INT;else if(p instanceof Int32Array)S=i.INT;else if(p instanceof Int8Array)S=i.BYTE;else if(p instanceof Uint8Array)S=i.UNSIGNED_BYTE;else if(p instanceof Uint8ClampedArray)S=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+p);return{buffer:g,type:S,bytesPerElement:p.BYTES_PER_ELEMENT,version:f.version,size:v}}function s(f,h,p){const x=h.array,v=h.updateRanges;if(i.bindBuffer(p,f),v.length===0)i.bufferSubData(p,0,x);else{v.sort((S,M)=>S.start-M.start);let g=0;for(let S=1;S<v.length;S++){const M=v[g],E=v[S];E.start<=M.start+M.count+1?M.count=Math.max(M.count,E.start+E.count-M.start):(++g,v[g]=E)}v.length=g+1;for(let S=0,M=v.length;S<M;S++){const E=v[S];i.bufferSubData(p,E.start*x.BYTES_PER_ELEMENT,x,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(f){return f.isInterleavedBufferAttribute&&(f=f.data),e.get(f)}function l(f){f.isInterleavedBufferAttribute&&(f=f.data);const h=e.get(f);h&&(i.deleteBuffer(h.buffer),e.delete(f))}function c(f,h){if(f.isInterleavedBufferAttribute&&(f=f.data),f.isGLBufferAttribute){const x=e.get(f);(!x||x.version<f.version)&&e.set(f,{buffer:f.buffer,type:f.type,bytesPerElement:f.elementSize,version:f.version});return}const p=e.get(f);if(p===void 0)e.set(f,t(f,h));else if(p.version<f.version){if(p.size!==f.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(p.buffer,f,h),p.version=f.version}}return{get:a,remove:l,update:c}}var j1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V1=`#ifdef USE_ALPHAHASH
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
#endif`,H1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,G1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,W1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,X1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,q1=`#ifdef USE_AOMAP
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
#endif`,$1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Y1=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,K1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,J1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eM=`#ifdef USE_IRIDESCENCE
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
#endif`,tM=`#ifdef USE_BUMPMAP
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
#endif`,nM=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,aM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,oM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,uM=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,dM=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fM=`vec3 transformedNormal = objectNormal;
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
#endif`,hM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,xM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gM="gl_FragColor = linearToOutputTexel( gl_FragColor );",vM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,_M=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,yM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,bM=`#ifdef USE_ENVMAP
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
#endif`,SM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,MM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,EM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,TM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,AM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,CM=`#ifdef USE_GRADIENTMAP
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
}`,RM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,NM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,PM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,LM=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#endif
#include <lightprobes_pars_fragment>`,DM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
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
#endif`,IM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,UM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,FM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,kM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,OM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,BM=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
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
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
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
		return 0.5 / max( gv + gl, EPSILON );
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
	vec3 f0 = material.specularColorBlended;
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,zM=`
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
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,jM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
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
#endif`,VM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,HM=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,GM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,WM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,XM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,$M=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,YM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,KM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ZM=`#if defined( USE_POINTS_UV )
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
#endif`,JM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,QM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,eE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tE=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iE=`#ifdef USE_MORPHTARGETS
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
#endif`,rE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,aE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,oE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uE=`#ifdef USE_NORMALMAP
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
#endif`,dE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,xE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,gE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,_E=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,yE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ME=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,EE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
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
#endif`,TE=`float getShadowMask() {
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,AE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,CE=`#ifdef USE_SKINNING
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
#endif`,RE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,NE=`#ifdef USE_SKINNING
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
#endif`,PE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,LE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,DE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,IE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,UE=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,FE=`#ifdef USE_TRANSMISSION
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
#endif`,kE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VE=`uniform sampler2D t2D;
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
}`,HE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,GE=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,XE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qE=`#include <common>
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
}`,$E=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,YE=`#define DISTANCE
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
}`,KE=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,ZE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,JE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QE=`uniform float scale;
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
}`,ew=`uniform vec3 diffuse;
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
}`,tw=`#include <common>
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
}`,nw=`uniform vec3 diffuse;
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
}`,iw=`#define LAMBERT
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
}`,rw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,sw=`#define MATCAP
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
}`,aw=`#define MATCAP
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
}`,ow=`#define NORMAL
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
}`,lw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,cw=`#define PHONG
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
}`,uw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,dw=`#define STANDARD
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
}`,fw=`#define STANDARD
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,hw=`#define TOON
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
}`,pw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,mw=`uniform float size;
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
}`,xw=`uniform vec3 diffuse;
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
}`,gw=`#include <common>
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
}`,vw=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,_w=`uniform float rotation;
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
}`,yw=`uniform vec3 diffuse;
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
}`,bt={alphahash_fragment:j1,alphahash_pars_fragment:V1,alphamap_fragment:H1,alphamap_pars_fragment:G1,alphatest_fragment:W1,alphatest_pars_fragment:X1,aomap_fragment:q1,aomap_pars_fragment:$1,batching_pars_vertex:Y1,batching_vertex:K1,begin_vertex:Z1,beginnormal_vertex:J1,bsdfs:Q1,iridescence_fragment:eM,bumpmap_pars_fragment:tM,clipping_planes_fragment:nM,clipping_planes_pars_fragment:iM,clipping_planes_pars_vertex:rM,clipping_planes_vertex:sM,color_fragment:aM,color_pars_fragment:oM,color_pars_vertex:lM,color_vertex:cM,common:uM,cube_uv_reflection_fragment:dM,defaultnormal_vertex:fM,displacementmap_pars_vertex:hM,displacementmap_vertex:pM,emissivemap_fragment:mM,emissivemap_pars_fragment:xM,colorspace_fragment:gM,colorspace_pars_fragment:vM,envmap_fragment:_M,envmap_common_pars_fragment:yM,envmap_pars_fragment:bM,envmap_pars_vertex:SM,envmap_physical_pars_fragment:DM,envmap_vertex:MM,fog_vertex:EM,fog_pars_vertex:wM,fog_fragment:TM,fog_pars_fragment:AM,gradientmap_pars_fragment:CM,lightmap_pars_fragment:RM,lights_lambert_fragment:NM,lights_lambert_pars_fragment:PM,lights_pars_begin:LM,lights_toon_fragment:IM,lights_toon_pars_fragment:UM,lights_phong_fragment:FM,lights_phong_pars_fragment:kM,lights_physical_fragment:OM,lights_physical_pars_fragment:BM,lights_fragment_begin:zM,lights_fragment_maps:jM,lights_fragment_end:VM,lightprobes_pars_fragment:HM,logdepthbuf_fragment:GM,logdepthbuf_pars_fragment:WM,logdepthbuf_pars_vertex:XM,logdepthbuf_vertex:qM,map_fragment:$M,map_pars_fragment:YM,map_particle_fragment:KM,map_particle_pars_fragment:ZM,metalnessmap_fragment:JM,metalnessmap_pars_fragment:QM,morphinstance_vertex:eE,morphcolor_vertex:tE,morphnormal_vertex:nE,morphtarget_pars_vertex:iE,morphtarget_vertex:rE,normal_fragment_begin:sE,normal_fragment_maps:aE,normal_pars_fragment:oE,normal_pars_vertex:lE,normal_vertex:cE,normalmap_pars_fragment:uE,clearcoat_normal_fragment_begin:dE,clearcoat_normal_fragment_maps:fE,clearcoat_pars_fragment:hE,iridescence_pars_fragment:pE,opaque_fragment:mE,packing:xE,premultiplied_alpha_fragment:gE,project_vertex:vE,dithering_fragment:_E,dithering_pars_fragment:yE,roughnessmap_fragment:bE,roughnessmap_pars_fragment:SE,shadowmap_pars_fragment:ME,shadowmap_pars_vertex:EE,shadowmap_vertex:wE,shadowmask_pars_fragment:TE,skinbase_vertex:AE,skinning_pars_vertex:CE,skinning_vertex:RE,skinnormal_vertex:NE,specularmap_fragment:PE,specularmap_pars_fragment:LE,tonemapping_fragment:DE,tonemapping_pars_fragment:IE,transmission_fragment:UE,transmission_pars_fragment:FE,uv_pars_fragment:kE,uv_pars_vertex:OE,uv_vertex:BE,worldpos_vertex:zE,background_vert:jE,background_frag:VE,backgroundCube_vert:HE,backgroundCube_frag:GE,cube_vert:WE,cube_frag:XE,depth_vert:qE,depth_frag:$E,distance_vert:YE,distance_frag:KE,equirect_vert:ZE,equirect_frag:JE,linedashed_vert:QE,linedashed_frag:ew,meshbasic_vert:tw,meshbasic_frag:nw,meshlambert_vert:iw,meshlambert_frag:rw,meshmatcap_vert:sw,meshmatcap_frag:aw,meshnormal_vert:ow,meshnormal_frag:lw,meshphong_vert:cw,meshphong_frag:uw,meshphysical_vert:dw,meshphysical_frag:fw,meshtoon_vert:hw,meshtoon_frag:pw,points_vert:mw,points_frag:xw,shadow_vert:gw,shadow_frag:vw,sprite_vert:_w,sprite_frag:yw},ze={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new vt}},envmap:{envMap:{value:null},envMapRotation:{value:new vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new vt},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new te},probesMax:{value:new te},probesResolution:{value:new te}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0},uvTransform:{value:new vt}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new vt},alphaMap:{value:null},alphaMapTransform:{value:new vt},alphaTest:{value:0}}},Gi={basic:{uniforms:Hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.fog]),vertexShader:bt.meshbasic_vert,fragmentShader:bt.meshbasic_frag},lambert:{uniforms:Hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:bt.meshlambert_vert,fragmentShader:bt.meshlambert_frag},phong:{uniforms:Hn([ze.common,ze.specularmap,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,ze.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:bt.meshphong_vert,fragmentShader:bt.meshphong_frag},standard:{uniforms:Hn([ze.common,ze.envmap,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.roughnessmap,ze.metalnessmap,ze.fog,ze.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag},toon:{uniforms:Hn([ze.common,ze.aomap,ze.lightmap,ze.emissivemap,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.gradientmap,ze.fog,ze.lights,{emissive:{value:new Mt(0)}}]),vertexShader:bt.meshtoon_vert,fragmentShader:bt.meshtoon_frag},matcap:{uniforms:Hn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,ze.fog,{matcap:{value:null}}]),vertexShader:bt.meshmatcap_vert,fragmentShader:bt.meshmatcap_frag},points:{uniforms:Hn([ze.points,ze.fog]),vertexShader:bt.points_vert,fragmentShader:bt.points_frag},dashed:{uniforms:Hn([ze.common,ze.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:bt.linedashed_vert,fragmentShader:bt.linedashed_frag},depth:{uniforms:Hn([ze.common,ze.displacementmap]),vertexShader:bt.depth_vert,fragmentShader:bt.depth_frag},normal:{uniforms:Hn([ze.common,ze.bumpmap,ze.normalmap,ze.displacementmap,{opacity:{value:1}}]),vertexShader:bt.meshnormal_vert,fragmentShader:bt.meshnormal_frag},sprite:{uniforms:Hn([ze.sprite,ze.fog]),vertexShader:bt.sprite_vert,fragmentShader:bt.sprite_frag},background:{uniforms:{uvTransform:{value:new vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:bt.background_vert,fragmentShader:bt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new vt}},vertexShader:bt.backgroundCube_vert,fragmentShader:bt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:bt.cube_vert,fragmentShader:bt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:bt.equirect_vert,fragmentShader:bt.equirect_frag},distance:{uniforms:Hn([ze.common,ze.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:bt.distance_vert,fragmentShader:bt.distance_frag},shadow:{uniforms:Hn([ze.lights,ze.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:bt.shadow_vert,fragmentShader:bt.shadow_frag}};Gi.physical={uniforms:Hn([Gi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new vt},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new vt},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new vt},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new vt},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new vt},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new vt}}]),vertexShader:bt.meshphysical_vert,fragmentShader:bt.meshphysical_frag};const gc={r:0,b:0,g:0},bw=new sn,Zg=new vt;Zg.set(-1,0,0,0,1,0,0,0,1);function Sw(i,e,t,s,a,l){const c=new Mt(0);let f=a===!0?0:1,h,p,x=null,v=0,g=null;function S(P){let R=P.isScene===!0?P.background:null;if(R&&R.isTexture){const A=P.backgroundBlurriness>0;R=e.get(R,A)}return R}function M(P){let R=!1;const A=S(P);A===null?b(c,f):A&&A.isColor&&(b(A,1),R=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?t.buffers.color.setClear(0,0,0,1,l):I==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(i.autoClear||R)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(P,R){const A=S(R);A&&(A.isCubeTexture||A.mapping===Gc)?(p===void 0&&(p=new ci(new zo(1,1,1),new Ki({name:"BackgroundCubeMaterial",uniforms:Aa(Gi.backgroundCube.uniforms),vertexShader:Gi.backgroundCube.vertexShader,fragmentShader:Gi.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),p.geometry.deleteAttribute("uv"),p.onBeforeRender=function(I,L,k){this.matrixWorld.copyPosition(k.matrixWorld)},Object.defineProperty(p.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(p)),p.material.uniforms.envMap.value=A,p.material.uniforms.backgroundBlurriness.value=R.backgroundBlurriness,p.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,p.material.uniforms.backgroundRotation.value.setFromMatrix4(bw.makeRotationFromEuler(R.backgroundRotation)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.material.uniforms.backgroundRotation.value.premultiply(Zg),p.material.toneMapped=At.getTransfer(A.colorSpace)!==jt,(x!==A||v!==A.version||g!==i.toneMapping)&&(p.material.needsUpdate=!0,x=A,v=A.version,g=i.toneMapping),p.layers.enableAll(),P.unshift(p,p.geometry,p.material,0,0,null)):A&&A.isTexture&&(h===void 0&&(h=new ci(new Wc(2,2),new Ki({name:"BackgroundMaterial",uniforms:Aa(Gi.background.uniforms),vertexShader:Gi.background.vertexShader,fragmentShader:Gi.background.fragmentShader,side:qr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=A,h.material.uniforms.backgroundIntensity.value=R.backgroundIntensity,h.material.toneMapped=At.getTransfer(A.colorSpace)!==jt,A.matrixAutoUpdate===!0&&A.updateMatrix(),h.material.uniforms.uvTransform.value.copy(A.matrix),(x!==A||v!==A.version||g!==i.toneMapping)&&(h.material.needsUpdate=!0,x=A,v=A.version,g=i.toneMapping),h.layers.enableAll(),P.unshift(h,h.geometry,h.material,0,0,null))}function b(P,R){P.getRGB(gc,qg(i)),t.buffers.color.setClear(gc.r,gc.g,gc.b,R,l)}function y(){p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0)}return{getClearColor:function(){return c},setClearColor:function(P,R=1){c.set(P),f=R,b(c,f)},getClearAlpha:function(){return f},setClearAlpha:function(P){f=P,b(c,f)},render:M,addToRenderList:E,dispose:y}}function Mw(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),s={},a=g(null);let l=a,c=!1;function f(j,Z,fe,ne,B){let ie=!1;const X=v(j,ne,fe,Z);l!==X&&(l=X,p(l.object)),ie=S(j,ne,fe,B),ie&&M(j,ne,fe,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(ie||c)&&(c=!1,A(j,Z,fe,ne),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function h(){return i.createVertexArray()}function p(j){return i.bindVertexArray(j)}function x(j){return i.deleteVertexArray(j)}function v(j,Z,fe,ne){const B=ne.wireframe===!0;let ie=s[Z.id];ie===void 0&&(ie={},s[Z.id]=ie);const X=j.isInstancedMesh===!0?j.id:0;let W=ie[X];W===void 0&&(W={},ie[X]=W);let le=W[fe.id];le===void 0&&(le={},W[fe.id]=le);let q=le[B];return q===void 0&&(q=g(h()),le[B]=q),q}function g(j){const Z=[],fe=[],ne=[];for(let B=0;B<t;B++)Z[B]=0,fe[B]=0,ne[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Z,enabledAttributes:fe,attributeDivisors:ne,object:j,attributes:{},index:null}}function S(j,Z,fe,ne){const B=l.attributes,ie=Z.attributes;let X=0;const W=fe.getAttributes();for(const le in W)if(W[le].location>=0){const D=B[le];let Y=ie[le];if(Y===void 0&&(le==="instanceMatrix"&&j.instanceMatrix&&(Y=j.instanceMatrix),le==="instanceColor"&&j.instanceColor&&(Y=j.instanceColor)),D===void 0||D.attribute!==Y||Y&&D.data!==Y.data)return!0;X++}return l.attributesNum!==X||l.index!==ne}function M(j,Z,fe,ne){const B={},ie=Z.attributes;let X=0;const W=fe.getAttributes();for(const le in W)if(W[le].location>=0){let D=ie[le];D===void 0&&(le==="instanceMatrix"&&j.instanceMatrix&&(D=j.instanceMatrix),le==="instanceColor"&&j.instanceColor&&(D=j.instanceColor));const Y={};Y.attribute=D,D&&D.data&&(Y.data=D.data),B[le]=Y,X++}l.attributes=B,l.attributesNum=X,l.index=ne}function E(){const j=l.newAttributes;for(let Z=0,fe=j.length;Z<fe;Z++)j[Z]=0}function b(j){y(j,0)}function y(j,Z){const fe=l.newAttributes,ne=l.enabledAttributes,B=l.attributeDivisors;fe[j]=1,ne[j]===0&&(i.enableVertexAttribArray(j),ne[j]=1),B[j]!==Z&&(i.vertexAttribDivisor(j,Z),B[j]=Z)}function P(){const j=l.newAttributes,Z=l.enabledAttributes;for(let fe=0,ne=Z.length;fe<ne;fe++)Z[fe]!==j[fe]&&(i.disableVertexAttribArray(fe),Z[fe]=0)}function R(j,Z,fe,ne,B,ie,X){X===!0?i.vertexAttribIPointer(j,Z,fe,B,ie):i.vertexAttribPointer(j,Z,fe,ne,B,ie)}function A(j,Z,fe,ne){E();const B=ne.attributes,ie=fe.getAttributes(),X=Z.defaultAttributeValues;for(const W in ie){const le=ie[W];if(le.location>=0){let q=B[W];if(q===void 0&&(W==="instanceMatrix"&&j.instanceMatrix&&(q=j.instanceMatrix),W==="instanceColor"&&j.instanceColor&&(q=j.instanceColor)),q!==void 0){const D=q.normalized,Y=q.itemSize,Se=e.get(q);if(Se===void 0)continue;const Re=Se.buffer,Ve=Se.type,J=Se.bytesPerElement,xe=Ve===i.INT||Ve===i.UNSIGNED_INT||q.gpuType===wh;if(q.isInterleavedBufferAttribute){const pe=q.data,Fe=pe.stride,qe=q.offset;if(pe.isInstancedInterleavedBuffer){for(let Ae=0;Ae<le.locationSize;Ae++)y(le.location+Ae,pe.meshPerAttribute);j.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=pe.meshPerAttribute*pe.count)}else for(let Ae=0;Ae<le.locationSize;Ae++)b(le.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let Ae=0;Ae<le.locationSize;Ae++)R(le.location+Ae,Y/le.locationSize,Ve,D,Fe*J,(qe+Y/le.locationSize*Ae)*J,xe)}else{if(q.isInstancedBufferAttribute){for(let pe=0;pe<le.locationSize;pe++)y(le.location+pe,q.meshPerAttribute);j.isInstancedMesh!==!0&&ne._maxInstanceCount===void 0&&(ne._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let pe=0;pe<le.locationSize;pe++)b(le.location+pe);i.bindBuffer(i.ARRAY_BUFFER,Re);for(let pe=0;pe<le.locationSize;pe++)R(le.location+pe,Y/le.locationSize,Ve,D,Y*J,Y/le.locationSize*pe*J,xe)}}else if(X!==void 0){const D=X[W];if(D!==void 0)switch(D.length){case 2:i.vertexAttrib2fv(le.location,D);break;case 3:i.vertexAttrib3fv(le.location,D);break;case 4:i.vertexAttrib4fv(le.location,D);break;default:i.vertexAttrib1fv(le.location,D)}}}}P()}function I(){U();for(const j in s){const Z=s[j];for(const fe in Z){const ne=Z[fe];for(const B in ne){const ie=ne[B];for(const X in ie)x(ie[X].object),delete ie[X];delete ne[B]}}delete s[j]}}function L(j){if(s[j.id]===void 0)return;const Z=s[j.id];for(const fe in Z){const ne=Z[fe];for(const B in ne){const ie=ne[B];for(const X in ie)x(ie[X].object),delete ie[X];delete ne[B]}}delete s[j.id]}function k(j){for(const Z in s){const fe=s[Z];for(const ne in fe){const B=fe[ne];if(B[j.id]===void 0)continue;const ie=B[j.id];for(const X in ie)x(ie[X].object),delete ie[X];delete B[j.id]}}}function T(j){for(const Z in s){const fe=s[Z],ne=j.isInstancedMesh===!0?j.id:0,B=fe[ne];if(B!==void 0){for(const ie in B){const X=B[ie];for(const W in X)x(X[W].object),delete X[W];delete B[ie]}delete fe[ne],Object.keys(fe).length===0&&delete s[Z]}}}function U(){z(),c=!0,l!==a&&(l=a,p(l.object))}function z(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:f,reset:U,resetDefaultState:z,dispose:I,releaseStatesOfGeometry:L,releaseStatesOfObject:T,releaseStatesOfProgram:k,initAttributes:E,enableAttribute:b,disableUnusedAttributes:P}}function Ew(i,e,t){let s;function a(h){s=h}function l(h,p){i.drawArrays(s,h,p),t.update(p,s,1)}function c(h,p,x){x!==0&&(i.drawArraysInstanced(s,h,p,x),t.update(p,s,x))}function f(h,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,h,0,p,0,x);let g=0;for(let S=0;S<x;S++)g+=p[S];t.update(g,s,1)}this.setMode=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function ww(i,e,t,s){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const k=e.get("EXT_texture_filter_anisotropic");a=i.getParameter(k.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function c(k){return!(k!==Fi&&s.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(k){const T=k===vr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(k!==yi&&s.convert(k)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&k!==Wi&&!T)}function h(k){if(k==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";k="mediump"}return k==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let p=t.precision!==void 0?t.precision:"highp";const x=h(p);x!==p&&(ut("WebGLRenderer:",p,"not supported, using",x,"instead."),p=x);const v=t.logarithmicDepthBuffer===!0,g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&g===!1&&ut("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const S=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),M=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_TEXTURE_SIZE),b=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),P=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),R=i.getParameter(i.MAX_VARYING_VECTORS),A=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=i.getParameter(i.MAX_SAMPLES),L=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:c,textureTypeReadable:f,precision:p,logarithmicDepthBuffer:v,reversedDepthBuffer:g,maxTextures:S,maxVertexTextures:M,maxTextureSize:E,maxCubemapSize:b,maxAttributes:y,maxVertexUniforms:P,maxVaryings:R,maxFragmentUniforms:A,maxSamples:I,samples:L}}function Tw(i){const e=this;let t=null,s=0,a=!1,l=!1;const c=new gs,f=new vt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,g){const S=v.length!==0||g||s!==0||a;return a=g,s=v.length,S},this.beginShadows=function(){l=!0,x(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,g){t=x(v,g,0)},this.setState=function(v,g,S){const M=v.clippingPlanes,E=v.clipIntersection,b=v.clipShadows,y=i.get(v);if(!a||M===null||M.length===0||l&&!b)l?x(null):p();else{const P=l?0:s,R=P*4;let A=y.clippingState||null;h.value=A,A=x(M,g,R,S);for(let I=0;I!==R;++I)A[I]=t[I];y.clippingState=A,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=P}};function p(){h.value!==t&&(h.value=t,h.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function x(v,g,S,M){const E=v!==null?v.length:0;let b=null;if(E!==0){if(b=h.value,M!==!0||b===null){const y=S+E*4,P=g.matrixWorldInverse;f.getNormalMatrix(P),(b===null||b.length<y)&&(b=new Float32Array(y));for(let R=0,A=S;R!==E;++R,A+=4)c.copy(v[R]).applyMatrix4(P,f),c.normal.toArray(b,A),b[A+3]=c.constant}h.value=b,h.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,b}}const Xr=4,bx=[.125,.215,.35,.446,.526,.582],_s=20,Aw=256,Mo=new Yg,Sx=new Mt;let hf=null,pf=0,mf=0,xf=!1;const Cw=new te;class Mx{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,s=.1,a=100,l={}){const{size:c=256,position:f=Cw}=l;hf=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const h=this._allocateTargets();return h.depthBuffer=!0,this._sceneToCubeUV(e,s,a,h,f),t>0&&this._blur(h,0,0,t),this._applyPMREM(h),this._cleanup(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tx(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wx(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(hf,pf,mf),this._renderer.xr.enabled=xf,e.scissorTest=!1,va(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===As||e.mapping===wa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),hf=this._renderer.getRenderTarget(),pf=this._renderer.getActiveCubeFace(),mf=this._renderer.getActiveMipmapLevel(),xf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=t||this._allocateTargets();return this._textureToCubeUV(e,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,s={magFilter:Fn,minFilter:Fn,generateMipmaps:!1,type:vr,format:Fi,colorSpace:Dc,depthBuffer:!1},a=Ex(e,t,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ex(e,t,s);const{_lodMax:l}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Rw(l)),this._blurMaterial=Pw(l,e,t),this._ggxMaterial=Nw(l,e,t)}return a}_compileMaterial(e){const t=new ci(new Tn,e);this._renderer.compile(t,Mo)}_sceneToCubeUV(e,t,s,a,l){const h=new li(90,1,t,s),p=[1,-1,1,1,1,1],x=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,S=v.toneMapping;v.getClearColor(Sx),v.toneMapping=qi,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(a),v.clearDepth(),v.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ci(new zo,new _a({name:"PMREM.Background",side:ti,depthWrite:!1,depthTest:!1})));const E=this._backgroundBox,b=E.material;let y=!1;const P=e.background;P?P.isColor&&(b.color.copy(P),e.background=null,y=!0):(b.color.copy(Sx),y=!0);for(let R=0;R<6;R++){const A=R%3;A===0?(h.up.set(0,p[R],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x+x[R],l.y,l.z)):A===1?(h.up.set(0,0,p[R]),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y+x[R],l.z)):(h.up.set(0,p[R],0),h.position.set(l.x,l.y,l.z),h.lookAt(l.x,l.y,l.z+x[R]));const I=this._cubeSize;va(a,A*I,R>2?I:0,I,I),v.setRenderTarget(a),y&&v.render(E,h),v.render(e,h)}v.toneMapping=S,v.autoClear=g,e.background=P}_textureToCubeUV(e,t){const s=this._renderer,a=e.mapping===As||e.mapping===wa;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tx()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wx());const l=a?this._cubemapMaterial:this._equirectMaterial,c=this._lodMeshes[0];c.material=l;const f=l.uniforms;f.envMap.value=e;const h=this._cubeSize;va(t,0,0,3*h,2*h),s.setRenderTarget(t),s.render(c,Mo)}_applyPMREM(e){const t=this._renderer,s=t.autoClear;t.autoClear=!1;const a=this._lodMeshes.length;for(let l=1;l<a;l++)this._applyGGXFilter(e,l-1,l);t.autoClear=s}_applyGGXFilter(e,t,s){const a=this._renderer,l=this._pingPongRenderTarget,c=this._ggxMaterial,f=this._lodMeshes[s];f.material=c;const h=c.uniforms,p=s/(this._lodMeshes.length-1),x=t/(this._lodMeshes.length-1),v=Math.sqrt(p*p-x*x),g=0+p*1.25,S=v*g,{_lodMax:M}=this,E=this._sizeLods[s],b=3*E*(s>M-Xr?s-M+Xr:0),y=4*(this._cubeSize-E);h.envMap.value=e.texture,h.roughness.value=S,h.mipInt.value=M-t,va(l,b,y,3*E,2*E),a.setRenderTarget(l),a.render(f,Mo),h.envMap.value=l.texture,h.roughness.value=0,h.mipInt.value=M-s,va(e,b,y,3*E,2*E),a.setRenderTarget(e),a.render(f,Mo)}_blur(e,t,s,a,l){const c=this._pingPongRenderTarget;this._halfBlur(e,c,t,s,a,"latitudinal",l),this._halfBlur(c,e,s,s,a,"longitudinal",l)}_halfBlur(e,t,s,a,l,c,f){const h=this._renderer,p=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&It("blur direction must be either latitudinal or longitudinal!");const x=3,v=this._lodMeshes[a];v.material=p;const g=p.uniforms,S=this._sizeLods[s]-1,M=isFinite(l)?Math.PI/(2*S):2*Math.PI/(2*_s-1),E=l/M,b=isFinite(l)?1+Math.floor(x*E):_s;b>_s&&ut(`sigmaRadians, ${l}, is too large and will clip, as it requested ${b} samples when the maximum is set to ${_s}`);const y=[];let P=0;for(let k=0;k<_s;++k){const T=k/E,U=Math.exp(-T*T/2);y.push(U),k===0?P+=U:k<b&&(P+=2*U)}for(let k=0;k<y.length;k++)y[k]=y[k]/P;g.envMap.value=e.texture,g.samples.value=b,g.weights.value=y,g.latitudinal.value=c==="latitudinal",f&&(g.poleAxis.value=f);const{_lodMax:R}=this;g.dTheta.value=M,g.mipInt.value=R-s;const A=this._sizeLods[a],I=3*A*(a>R-Xr?a-R+Xr:0),L=4*(this._cubeSize-A);va(t,I,L,3*A,2*A),h.setRenderTarget(t),h.render(v,Mo)}}function Rw(i){const e=[],t=[],s=[];let a=i;const l=i-Xr+1+bx.length;for(let c=0;c<l;c++){const f=Math.pow(2,a);e.push(f);let h=1/f;c>i-Xr?h=bx[c-i+Xr-1]:c===0&&(h=0),t.push(h);const p=1/(f-2),x=-p,v=1+p,g=[x,x,v,x,v,v,x,x,v,v,x,v],S=6,M=6,E=3,b=2,y=1,P=new Float32Array(E*M*S),R=new Float32Array(b*M*S),A=new Float32Array(y*M*S);for(let L=0;L<S;L++){const k=L%3*2/3-1,T=L>2?0:-1,U=[k,T,0,k+2/3,T,0,k+2/3,T+1,0,k,T,0,k+2/3,T+1,0,k,T+1,0];P.set(U,E*M*L),R.set(g,b*M*L);const z=[L,L,L,L,L,L];A.set(z,y*M*L)}const I=new Tn;I.setAttribute("position",new kn(P,E)),I.setAttribute("uv",new kn(R,b)),I.setAttribute("faceIndex",new kn(A,y)),s.push(new ci(I,null)),a>Xr&&a--}return{lodMeshes:s,sizeLods:e,sigmas:t}}function Ex(i,e,t){const s=new $i(i,e,t);return s.texture.mapping=Gc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function va(i,e,t,s,a){i.viewport.set(e,t,s,a),i.scissor.set(e,t,s,a)}function Nw(i,e,t){return new Ki({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Aw,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Xc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Pw(i,e,t){const s=new Float32Array(_s),a=new te(0,1,0);return new Ki({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function wx(){return new Ki({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xc(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Tx(){return new Ki({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Xc(){return`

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
	`}class Jg extends $i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},a=[s,s,s,s,s,s];this.texture=new Gg(a),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},a=new zo(5,5,5),l=new Ki({name:"CubemapFromEquirect",uniforms:Aa(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:ti,blending:mr});l.uniforms.tEquirect.value=t;const c=new ci(a,l),f=t.minFilter;return t.minFilter===bs&&(t.minFilter=Fn),new F1(1,10,this).update(e,c),t.minFilter=f,c.geometry.dispose(),c.material.dispose(),this}clear(e,t=!0,s=!0,a=!0){const l=e.getRenderTarget();for(let c=0;c<6;c++)e.setRenderTarget(this,c),e.clear(t,s,a);e.setRenderTarget(l)}}function Lw(i){let e=new WeakMap,t=new WeakMap,s=null;function a(g,S=!1){return g==null?null:S?c(g):l(g)}function l(g){if(g&&g.isTexture){const S=g.mapping;if(S===Od||S===Bd)if(e.has(g)){const M=e.get(g).texture;return f(M,g.mapping)}else{const M=g.image;if(M&&M.height>0){const E=new Jg(M.height);return E.fromEquirectangularTexture(i,g),e.set(g,E),g.addEventListener("dispose",p),f(E.texture,g.mapping)}else return null}}return g}function c(g){if(g&&g.isTexture){const S=g.mapping,M=S===Od||S===Bd,E=S===As||S===wa;if(M||E){let b=t.get(g);const y=b!==void 0?b.texture.pmremVersion:0;if(g.isRenderTargetTexture&&g.pmremVersion!==y)return s===null&&(s=new Mx(i)),b=M?s.fromEquirectangular(g,b):s.fromCubemap(g,b),b.texture.pmremVersion=g.pmremVersion,t.set(g,b),b.texture;if(b!==void 0)return b.texture;{const P=g.image;return M&&P&&P.height>0||E&&P&&h(P)?(s===null&&(s=new Mx(i)),b=M?s.fromEquirectangular(g):s.fromCubemap(g),b.texture.pmremVersion=g.pmremVersion,t.set(g,b),g.addEventListener("dispose",x),b.texture):null}}}return g}function f(g,S){return S===Od?g.mapping=As:S===Bd&&(g.mapping=wa),g}function h(g){let S=0;const M=6;for(let E=0;E<M;E++)g[E]!==void 0&&S++;return S===M}function p(g){const S=g.target;S.removeEventListener("dispose",p);const M=e.get(S);M!==void 0&&(e.delete(S),M.dispose())}function x(g){const S=g.target;S.removeEventListener("dispose",x);const M=t.get(S);M!==void 0&&(t.delete(S),M.dispose())}function v(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:a,dispose:v}}function Dw(i){const e={};function t(s){if(e[s]!==void 0)return e[s];const a=i.getExtension(s);return e[s]=a,a}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const a=t(s);return a===null&&ba("WebGLRenderer: "+s+" extension not supported."),a}}}function Iw(i,e,t,s){const a={},l=new WeakMap;function c(v){const g=v.target;g.index!==null&&e.remove(g.index);for(const M in g.attributes)e.remove(g.attributes[M]);g.removeEventListener("dispose",c),delete a[g.id];const S=l.get(g);S&&(e.remove(S),l.delete(g)),s.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function f(v,g){return a[g.id]===!0||(g.addEventListener("dispose",c),a[g.id]=!0,t.memory.geometries++),g}function h(v){const g=v.attributes;for(const S in g)e.update(g[S],i.ARRAY_BUFFER)}function p(v){const g=[],S=v.index,M=v.attributes.position;let E=0;if(M===void 0)return;if(S!==null){const P=S.array;E=S.version;for(let R=0,A=P.length;R<A;R+=3){const I=P[R+0],L=P[R+1],k=P[R+2];g.push(I,L,L,k,k,I)}}else{const P=M.array;E=M.version;for(let R=0,A=P.length/3-1;R<A;R+=3){const I=R+0,L=R+1,k=R+2;g.push(I,L,L,k,k,I)}}const b=new(M.count>=65535?zg:Bg)(g,1);b.version=E;const y=l.get(v);y&&e.remove(y),l.set(v,b)}function x(v){const g=l.get(v);if(g){const S=v.index;S!==null&&g.version<S.version&&p(v)}else p(v);return l.get(v)}return{get:f,update:h,getWireframeAttribute:x}}function Uw(i,e,t){let s;function a(v){s=v}let l,c;function f(v){l=v.type,c=v.bytesPerElement}function h(v,g){i.drawElements(s,g,l,v*c),t.update(g,s,1)}function p(v,g,S){S!==0&&(i.drawElementsInstanced(s,g,l,v*c,S),t.update(g,s,S))}function x(v,g,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,g,0,l,v,0,S);let E=0;for(let b=0;b<S;b++)E+=g[b];t.update(E,s,1)}this.setMode=a,this.setIndex=f,this.render=h,this.renderInstances=p,this.renderMultiDraw=x}function Fw(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,c,f){switch(t.calls++,c){case i.TRIANGLES:t.triangles+=f*(l/3);break;case i.LINES:t.lines+=f*(l/2);break;case i.LINE_STRIP:t.lines+=f*(l-1);break;case i.LINE_LOOP:t.lines+=f*l;break;case i.POINTS:t.points+=f*l;break;default:It("WebGLInfo: Unknown draw mode:",c);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:s}}function kw(i,e,t){const s=new WeakMap,a=new rn;function l(c,f,h){const p=c.morphTargetInfluences,x=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,v=x!==void 0?x.length:0;let g=s.get(f);if(g===void 0||g.count!==v){let z=function(){T.dispose(),s.delete(f),f.removeEventListener("dispose",z)};var S=z;g!==void 0&&g.texture.dispose();const M=f.morphAttributes.position!==void 0,E=f.morphAttributes.normal!==void 0,b=f.morphAttributes.color!==void 0,y=f.morphAttributes.position||[],P=f.morphAttributes.normal||[],R=f.morphAttributes.color||[];let A=0;M===!0&&(A=1),E===!0&&(A=2),b===!0&&(A=3);let I=f.attributes.position.count*A,L=1;I>e.maxTextureSize&&(L=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const k=new Float32Array(I*L*4*v),T=new Ug(k,I,L,v);T.type=Wi,T.needsUpdate=!0;const U=A*4;for(let j=0;j<v;j++){const Z=y[j],fe=P[j],ne=R[j],B=I*L*4*j;for(let ie=0;ie<Z.count;ie++){const X=ie*U;M===!0&&(a.fromBufferAttribute(Z,ie),k[B+X+0]=a.x,k[B+X+1]=a.y,k[B+X+2]=a.z,k[B+X+3]=0),E===!0&&(a.fromBufferAttribute(fe,ie),k[B+X+4]=a.x,k[B+X+5]=a.y,k[B+X+6]=a.z,k[B+X+7]=0),b===!0&&(a.fromBufferAttribute(ne,ie),k[B+X+8]=a.x,k[B+X+9]=a.y,k[B+X+10]=a.z,k[B+X+11]=ne.itemSize===4?a.w:1)}}g={count:v,texture:T,size:new Lt(I,L)},s.set(f,g),f.addEventListener("dispose",z)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(i,"morphTexture",c.morphTexture,t);else{let M=0;for(let b=0;b<p.length;b++)M+=p[b];const E=f.morphTargetsRelative?1:1-M;h.getUniforms().setValue(i,"morphTargetBaseInfluence",E),h.getUniforms().setValue(i,"morphTargetInfluences",p)}h.getUniforms().setValue(i,"morphTargetsTexture",g.texture,t),h.getUniforms().setValue(i,"morphTargetsTextureSize",g.size)}return{update:l}}function Ow(i,e,t,s,a){let l=new WeakMap;function c(p){const x=a.render.frame,v=p.geometry,g=e.get(p,v);if(l.get(g)!==x&&(e.update(g),l.set(g,x)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),l.get(p)!==x&&(t.update(p.instanceMatrix,i.ARRAY_BUFFER),p.instanceColor!==null&&t.update(p.instanceColor,i.ARRAY_BUFFER),l.set(p,x))),p.isSkinnedMesh){const S=p.skeleton;l.get(S)!==x&&(S.update(),l.set(S,x))}return g}function f(){l=new WeakMap}function h(p){const x=p.target;x.removeEventListener("dispose",h),s.releaseStatesOfObject(x),t.remove(x.instanceMatrix),x.instanceColor!==null&&t.remove(x.instanceColor)}return{update:c,dispose:f}}const Bw={[_g]:"LINEAR_TONE_MAPPING",[yg]:"REINHARD_TONE_MAPPING",[bg]:"CINEON_TONE_MAPPING",[Sg]:"ACES_FILMIC_TONE_MAPPING",[Eg]:"AGX_TONE_MAPPING",[wg]:"NEUTRAL_TONE_MAPPING",[Mg]:"CUSTOM_TONE_MAPPING"};function zw(i,e,t,s,a,l){const c=new $i(e,t,{type:i,depthBuffer:a,stencilBuffer:l,samples:s?4:0,depthTexture:a?new Ta(e,t):void 0}),f=new $i(e,t,{type:vr,depthBuffer:!1,stencilBuffer:!1}),h=new Tn;h.setAttribute("position",new dn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new dn([0,2,0,0,2,0],2));const p=new D1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),x=new ci(h,p),v=new Yg(-1,1,1,-1,0,1);let g=null,S=null,M=!1,E,b=null,y=[],P=!1;this.setSize=function(R,A){c.setSize(R,A),f.setSize(R,A);for(let I=0;I<y.length;I++){const L=y[I];L.setSize&&L.setSize(R,A)}},this.setEffects=function(R){y=R,P=y.length>0&&y[0].isRenderPass===!0;const A=c.width,I=c.height;for(let L=0;L<y.length;L++){const k=y[L];k.setSize&&k.setSize(A,I)}},this.begin=function(R,A){if(M||R.toneMapping===qi&&y.length===0)return!1;if(b=A,A!==null){const I=A.width,L=A.height;(c.width!==I||c.height!==L)&&this.setSize(I,L)}return P===!1&&R.setRenderTarget(c),E=R.toneMapping,R.toneMapping=qi,!0},this.hasRenderPass=function(){return P},this.end=function(R,A){R.toneMapping=E,M=!0;let I=c,L=f;for(let k=0;k<y.length;k++){const T=y[k];if(T.enabled!==!1&&(T.render(R,L,I,A),T.needsSwap!==!1)){const U=I;I=L,L=U}}if(g!==R.outputColorSpace||S!==R.toneMapping){g=R.outputColorSpace,S=R.toneMapping,p.defines={},At.getTransfer(g)===jt&&(p.defines.SRGB_TRANSFER="");const k=Bw[S];k&&(p.defines[k]=""),p.needsUpdate=!0}p.uniforms.tDiffuse.value=I.texture,R.setRenderTarget(b),R.render(x,v),b=null,M=!1},this.isCompositing=function(){return M},this.dispose=function(){c.depthTexture&&c.depthTexture.dispose(),c.dispose(),f.dispose(),h.dispose(),p.dispose()}}const Qg=new Bn,hh=new Ta(1,1),ev=new Ug,tv=new c1,nv=new Gg,Ax=[],Cx=[],Rx=new Float32Array(16),Nx=new Float32Array(9),Px=new Float32Array(4);function La(i,e,t){const s=i[0];if(s<=0||s>0)return i;const a=e*t;let l=Ax[a];if(l===void 0&&(l=new Float32Array(a),Ax[a]=l),e!==0){s.toArray(l,0);for(let c=1,f=0;c!==e;++c)f+=t,i[c].toArray(l,f)}return l}function pn(i,e){if(i.length!==e.length)return!1;for(let t=0,s=i.length;t<s;t++)if(i[t]!==e[t])return!1;return!0}function mn(i,e){for(let t=0,s=e.length;t<s;t++)i[t]=e[t]}function qc(i,e){let t=Cx[e];t===void 0&&(t=new Int32Array(e),Cx[e]=t);for(let s=0;s!==e;++s)t[s]=i.allocateTextureUnit();return t}function jw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2fv(this.addr,e),mn(t,e)}}function Hw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;i.uniform3fv(this.addr,e),mn(t,e)}}function Gw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4fv(this.addr,e),mn(t,e)}}function Ww(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;Px.set(s),i.uniformMatrix2fv(this.addr,!1,Px),mn(t,s)}}function Xw(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;Nx.set(s),i.uniformMatrix3fv(this.addr,!1,Nx),mn(t,s)}}function qw(i,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;Rx.set(s),i.uniformMatrix4fv(this.addr,!1,Rx),mn(t,s)}}function $w(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Yw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2iv(this.addr,e),mn(t,e)}}function Kw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3iv(this.addr,e),mn(t,e)}}function Zw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4iv(this.addr,e),mn(t,e)}}function Jw(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Qw(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;i.uniform2uiv(this.addr,e),mn(t,e)}}function eT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;i.uniform3uiv(this.addr,e),mn(t,e)}}function tT(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;i.uniform4uiv(this.addr,e),mn(t,e)}}function nT(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a);let l;this.type===i.SAMPLER_2D_SHADOW?(hh.compareFunction=t.isReversedDepthBuffer()?Lh:Ph,l=hh):l=Qg,t.setTexture2D(e||l,a)}function iT(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a),t.setTexture3D(e||tv,a)}function rT(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a),t.setTextureCube(e||nv,a)}function sT(i,e,t){const s=this.cache,a=t.allocateTextureUnit();s[0]!==a&&(i.uniform1i(this.addr,a),s[0]=a),t.setTexture2DArray(e||ev,a)}function aT(i){switch(i){case 5126:return jw;case 35664:return Vw;case 35665:return Hw;case 35666:return Gw;case 35674:return Ww;case 35675:return Xw;case 35676:return qw;case 5124:case 35670:return $w;case 35667:case 35671:return Yw;case 35668:case 35672:return Kw;case 35669:case 35673:return Zw;case 5125:return Jw;case 36294:return Qw;case 36295:return eT;case 36296:return tT;case 35678:case 36198:case 36298:case 36306:case 35682:return nT;case 35679:case 36299:case 36307:return iT;case 35680:case 36300:case 36308:case 36293:return rT;case 36289:case 36303:case 36311:case 36292:return sT}}function oT(i,e){i.uniform1fv(this.addr,e)}function lT(i,e){const t=La(e,this.size,2);i.uniform2fv(this.addr,t)}function cT(i,e){const t=La(e,this.size,3);i.uniform3fv(this.addr,t)}function uT(i,e){const t=La(e,this.size,4);i.uniform4fv(this.addr,t)}function dT(i,e){const t=La(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function fT(i,e){const t=La(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function hT(i,e){const t=La(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function pT(i,e){i.uniform1iv(this.addr,e)}function mT(i,e){i.uniform2iv(this.addr,e)}function xT(i,e){i.uniform3iv(this.addr,e)}function gT(i,e){i.uniform4iv(this.addr,e)}function vT(i,e){i.uniform1uiv(this.addr,e)}function _T(i,e){i.uniform2uiv(this.addr,e)}function yT(i,e){i.uniform3uiv(this.addr,e)}function bT(i,e){i.uniform4uiv(this.addr,e)}function ST(i,e,t){const s=this.cache,a=e.length,l=qc(t,a);pn(s,l)||(i.uniform1iv(this.addr,l),mn(s,l));let c;this.type===i.SAMPLER_2D_SHADOW?c=hh:c=Qg;for(let f=0;f!==a;++f)t.setTexture2D(e[f]||c,l[f])}function MT(i,e,t){const s=this.cache,a=e.length,l=qc(t,a);pn(s,l)||(i.uniform1iv(this.addr,l),mn(s,l));for(let c=0;c!==a;++c)t.setTexture3D(e[c]||tv,l[c])}function ET(i,e,t){const s=this.cache,a=e.length,l=qc(t,a);pn(s,l)||(i.uniform1iv(this.addr,l),mn(s,l));for(let c=0;c!==a;++c)t.setTextureCube(e[c]||nv,l[c])}function wT(i,e,t){const s=this.cache,a=e.length,l=qc(t,a);pn(s,l)||(i.uniform1iv(this.addr,l),mn(s,l));for(let c=0;c!==a;++c)t.setTexture2DArray(e[c]||ev,l[c])}function TT(i){switch(i){case 5126:return oT;case 35664:return lT;case 35665:return cT;case 35666:return uT;case 35674:return dT;case 35675:return fT;case 35676:return hT;case 5124:case 35670:return pT;case 35667:case 35671:return mT;case 35668:case 35672:return xT;case 35669:case 35673:return gT;case 5125:return vT;case 36294:return _T;case 36295:return yT;case 36296:return bT;case 35678:case 36198:case 36298:case 36306:case 35682:return ST;case 35679:case 36299:case 36307:return MT;case 35680:case 36300:case 36308:case 36293:return ET;case 36289:case 36303:case 36311:case 36292:return wT}}class AT{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=aT(t.type)}}class CT{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=TT(t.type)}}class RT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const a=this.seq;for(let l=0,c=a.length;l!==c;++l){const f=a[l];f.setValue(e,t[f.id],s)}}}const gf=/(\w+)(\])?(\[|\.)?/g;function Lx(i,e){i.seq.push(e),i.map[e.id]=e}function NT(i,e,t){const s=i.name,a=s.length;for(gf.lastIndex=0;;){const l=gf.exec(s),c=gf.lastIndex;let f=l[1];const h=l[2]==="]",p=l[3];if(h&&(f=f|0),p===void 0||p==="["&&c+2===a){Lx(t,p===void 0?new AT(f,i,e):new CT(f,i,e));break}else{let v=t.map[f];v===void 0&&(v=new RT(f),Lx(t,v)),t=v}}}class Ac{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let c=0;c<s;++c){const f=e.getActiveUniform(t,c),h=e.getUniformLocation(t,f.name);NT(f,h,this)}const a=[],l=[];for(const c of this.seq)c.type===e.SAMPLER_2D_SHADOW||c.type===e.SAMPLER_CUBE_SHADOW||c.type===e.SAMPLER_2D_ARRAY_SHADOW?a.push(c):l.push(c);a.length>0&&(this.seq=a.concat(l))}setValue(e,t,s,a){const l=this.map[t];l!==void 0&&l.setValue(e,s,a)}setOptional(e,t,s){const a=t[s];a!==void 0&&this.setValue(e,s,a)}static upload(e,t,s,a){for(let l=0,c=t.length;l!==c;++l){const f=t[l],h=s[f.id];h.needsUpdate!==!1&&f.setValue(e,h.value,a)}}static seqWithValue(e,t){const s=[];for(let a=0,l=e.length;a!==l;++a){const c=e[a];c.id in t&&s.push(c)}return s}}function Dx(i,e,t){const s=i.createShader(e);return i.shaderSource(s,t),i.compileShader(s),s}const PT=37297;let LT=0;function DT(i,e){const t=i.split(`
`),s=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let c=a;c<l;c++){const f=c+1;s.push(`${f===e?">":" "} ${f}: ${t[c]}`)}return s.join(`
`)}const Ix=new vt;function IT(i){At._getMatrix(Ix,At.workingColorSpace,i);const e=`mat3( ${Ix.elements.map(t=>t.toFixed(4))} )`;switch(At.getTransfer(i)){case Ic:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return ut("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ux(i,e,t){const s=i.getShaderParameter(e,i.COMPILE_STATUS),l=(i.getShaderInfoLog(e)||"").trim();if(s&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const f=parseInt(c[1]);return t.toUpperCase()+`

`+l+`

`+DT(i.getShaderSource(e),f)}else return l}function UT(i,e){const t=IT(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const FT={[_g]:"Linear",[yg]:"Reinhard",[bg]:"Cineon",[Sg]:"ACESFilmic",[Eg]:"AgX",[wg]:"Neutral",[Mg]:"Custom"};function kT(i,e){const t=FT[e];return t===void 0?(ut("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const vc=new te;function OT(){At.getLuminanceCoefficients(vc);const i=vc.x.toFixed(4),e=vc.y.toFixed(4),t=vc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function BT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ao).join(`
`)}function zT(i){const e=[];for(const t in i){const s=i[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function jT(i,e){const t={},s=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let a=0;a<s;a++){const l=i.getActiveAttrib(e,a),c=l.name;let f=1;l.type===i.FLOAT_MAT2&&(f=2),l.type===i.FLOAT_MAT3&&(f=3),l.type===i.FLOAT_MAT4&&(f=4),t[c]={type:l.type,location:i.getAttribLocation(e,c),locationSize:f}}return t}function Ao(i){return i!==""}function Fx(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kx(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const VT=/^[ \t]*#include +<([\w\d./]+)>/gm;function ph(i){return i.replace(VT,GT)}const HT=new Map;function GT(i,e){let t=bt[e];if(t===void 0){const s=HT.get(e);if(s!==void 0)t=bt[s],ut('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,s);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return ph(t)}const WT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ox(i){return i.replace(WT,XT)}function XT(i,e,t,s){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function Bx(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const qT={[Sc]:"SHADOWMAP_TYPE_PCF",[wo]:"SHADOWMAP_TYPE_VSM"};function $T(i){return qT[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const YT={[As]:"ENVMAP_TYPE_CUBE",[wa]:"ENVMAP_TYPE_CUBE",[Gc]:"ENVMAP_TYPE_CUBE_UV"};function KT(i){return i.envMap===!1?"ENVMAP_TYPE_CUBE":YT[i.envMapMode]||"ENVMAP_TYPE_CUBE"}const ZT={[wa]:"ENVMAP_MODE_REFRACTION"};function JT(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":ZT[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}const QT={[vg]:"ENVMAP_BLENDING_MULTIPLY",[VS]:"ENVMAP_BLENDING_MIX",[HS]:"ENVMAP_BLENDING_ADD"};function eA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":QT[i.combine]||"ENVMAP_BLENDING_NONE"}function tA(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,s=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:s,maxMip:t}}function nA(i,e,t,s){const a=i.getContext(),l=t.defines;let c=t.vertexShader,f=t.fragmentShader;const h=$T(t),p=KT(t),x=JT(t),v=eA(t),g=tA(t),S=BT(t),M=zT(l),E=a.createProgram();let b,y,P=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ao).join(`
`),b.length>0&&(b+=`
`),y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M].filter(Ao).join(`
`),y.length>0&&(y+=`
`)):(b=[Bx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+x:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ao).join(`
`),y=[Bx(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,M,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+p:"",t.envMap?"#define "+x:"",t.envMap?"#define "+v:"",g?"#define CUBEUV_TEXEL_WIDTH "+g.texelWidth:"",g?"#define CUBEUV_TEXEL_HEIGHT "+g.texelHeight:"",g?"#define CUBEUV_MAX_MIP "+g.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==qi?"#define TONE_MAPPING":"",t.toneMapping!==qi?bt.tonemapping_pars_fragment:"",t.toneMapping!==qi?kT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",bt.colorspace_pars_fragment,UT("linearToOutputTexel",t.outputColorSpace),OT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ao).join(`
`)),c=ph(c),c=Fx(c,t),c=kx(c,t),f=ph(f),f=Fx(f,t),f=kx(f,t),c=Ox(c),f=Ox(f),t.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,b=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,y=["#define varying in",t.glslVersion===q0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===q0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const R=P+b+c,A=P+y+f,I=Dx(a,a.VERTEX_SHADER,R),L=Dx(a,a.FRAGMENT_SHADER,A);a.attachShader(E,I),a.attachShader(E,L),t.index0AttributeName!==void 0?a.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&a.bindAttribLocation(E,0,"position"),a.linkProgram(E);function k(j){if(i.debug.checkShaderErrors){const Z=a.getProgramInfoLog(E)||"",fe=a.getShaderInfoLog(I)||"",ne=a.getShaderInfoLog(L)||"",B=Z.trim(),ie=fe.trim(),X=ne.trim();let W=!0,le=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(a,E,I,L);else{const q=Ux(a,I,"vertex"),D=Ux(a,L,"fragment");It("WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+j.name+`
Material Type: `+j.type+`

Program Info Log: `+B+`
`+q+`
`+D)}else B!==""?ut("WebGLProgram: Program Info Log:",B):(ie===""||X==="")&&(le=!1);le&&(j.diagnostics={runnable:W,programLog:B,vertexShader:{log:ie,prefix:b},fragmentShader:{log:X,prefix:y}})}a.deleteShader(I),a.deleteShader(L),T=new Ac(a,E),U=jT(a,E)}let T;this.getUniforms=function(){return T===void 0&&k(this),T};let U;this.getAttributes=function(){return U===void 0&&k(this),U};let z=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=a.getProgramParameter(E,PT)),z},this.destroy=function(){s.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=LT++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=I,this.fragmentShader=L,this}let iA=0;class rA{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){const a=this._getShaderCacheForMaterial(e);return a.has(t)===!1&&(a.add(t),t.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new sA(e),t.set(e,s)),s}}class sA{constructor(e){this.id=iA++,this.code=e,this.usedTimes=0}}function aA(i){return i===Cs||i===Pc||i===Lc}function oA(i,e,t,s,a,l){const c=new Fg,f=new rA,h=new Set,p=[],x=new Map,v=s.logarithmicDepthBuffer;let g=s.precision;const S={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(T){return h.add(T),T===0?"uv":`uv${T}`}function E(T,U,z,j,Z,fe){const ne=j.fog,B=Z.geometry,ie=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?j.environment:null,X=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,W=e.get(T.envMap||ie,X),le=W&&W.mapping===Gc?W.image.height:null,q=S[T.type];T.precision!==null&&(g=s.getMaxPrecision(T.precision),g!==T.precision&&ut("WebGLProgram.getParameters:",T.precision,"not supported, using",g,"instead."));const D=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Y=D!==void 0?D.length:0;let Se=0;B.morphAttributes.position!==void 0&&(Se=1),B.morphAttributes.normal!==void 0&&(Se=2),B.morphAttributes.color!==void 0&&(Se=3);let Re,Ve,J,xe;if(q){const $e=Gi[q];Re=$e.vertexShader,Ve=$e.fragmentShader}else{Re=T.vertexShader,Ve=T.fragmentShader;const $e=f.getVertexShaderStage(T),Ht=f.getFragmentShaderStage(T);f.update(T,$e,Ht),J=$e.id,xe=Ht.id}const pe=i.getRenderTarget(),Fe=i.state.buffers.depth.getReversed(),qe=Z.isInstancedMesh===!0,Ae=Z.isBatchedMesh===!0,at=!!T.map,tt=!!T.matcap,dt=!!W,ot=!!T.aoMap,Ce=!!T.lightMap,mt=!!T.bumpMap&&T.wireframe===!1,_t=!!T.normalMap,Et=!!T.displacementMap,Rt=!!T.emissiveMap,yt=!!T.metalnessMap,Nt=!!T.roughnessMap,K=T.anisotropy>0,yn=T.clearcoat>0,Ut=T.dispersion>0,F=T.iridescence>0,w=T.sheen>0,ee=T.transmission>0,ce=K&&!!T.anisotropyMap,he=yn&&!!T.clearcoatMap,Ee=yn&&!!T.clearcoatNormalMap,Ie=yn&&!!T.clearcoatRoughnessMap,me=F&&!!T.iridescenceMap,ve=F&&!!T.iridescenceThicknessMap,ke=w&&!!T.sheenColorMap,Qe=w&&!!T.sheenRoughnessMap,Oe=!!T.specularMap,De=!!T.specularColorMap,rt=!!T.specularIntensityMap,st=ee&&!!T.transmissionMap,ft=ee&&!!T.thicknessMap,H=!!T.gradientMap,Le=!!T.alphaMap,ge=T.alphaTest>0,Ue=!!T.alphaHash,Be=!!T.extensions;let _e=qi;T.toneMapped&&(pe===null||pe.isXRRenderTarget===!0)&&(_e=i.toneMapping);const Ke={shaderID:q,shaderType:T.type,shaderName:T.name,vertexShader:Re,fragmentShader:Ve,defines:T.defines,customVertexShaderID:J,customFragmentShaderID:xe,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:g,batching:Ae,batchingColor:Ae&&Z._colorsTexture!==null,instancing:qe,instancingColor:qe&&Z.instanceColor!==null,instancingMorph:qe&&Z.morphTexture!==null,outputColorSpace:pe===null?i.outputColorSpace:pe.isXRRenderTarget===!0?pe.texture.colorSpace:At.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:at,matcap:tt,envMap:dt,envMapMode:dt&&W.mapping,envMapCubeUVHeight:le,aoMap:ot,lightMap:Ce,bumpMap:mt,normalMap:_t,displacementMap:Et,emissiveMap:Rt,normalMapObjectSpace:_t&&T.normalMapType===XS,normalMapTangentSpace:_t&&T.normalMapType===G0,packedNormalMap:_t&&T.normalMapType===G0&&aA(T.normalMap.format),metalnessMap:yt,roughnessMap:Nt,anisotropy:K,anisotropyMap:ce,clearcoat:yn,clearcoatMap:he,clearcoatNormalMap:Ee,clearcoatRoughnessMap:Ie,dispersion:Ut,iridescence:F,iridescenceMap:me,iridescenceThicknessMap:ve,sheen:w,sheenColorMap:ke,sheenRoughnessMap:Qe,specularMap:Oe,specularColorMap:De,specularIntensityMap:rt,transmission:ee,transmissionMap:st,thicknessMap:ft,gradientMap:H,opaque:T.transparent===!1&&T.blending===ya&&T.alphaToCoverage===!1,alphaMap:Le,alphaTest:ge,alphaHash:Ue,combine:T.combine,mapUv:at&&M(T.map.channel),aoMapUv:ot&&M(T.aoMap.channel),lightMapUv:Ce&&M(T.lightMap.channel),bumpMapUv:mt&&M(T.bumpMap.channel),normalMapUv:_t&&M(T.normalMap.channel),displacementMapUv:Et&&M(T.displacementMap.channel),emissiveMapUv:Rt&&M(T.emissiveMap.channel),metalnessMapUv:yt&&M(T.metalnessMap.channel),roughnessMapUv:Nt&&M(T.roughnessMap.channel),anisotropyMapUv:ce&&M(T.anisotropyMap.channel),clearcoatMapUv:he&&M(T.clearcoatMap.channel),clearcoatNormalMapUv:Ee&&M(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ie&&M(T.clearcoatRoughnessMap.channel),iridescenceMapUv:me&&M(T.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&M(T.iridescenceThicknessMap.channel),sheenColorMapUv:ke&&M(T.sheenColorMap.channel),sheenRoughnessMapUv:Qe&&M(T.sheenRoughnessMap.channel),specularMapUv:Oe&&M(T.specularMap.channel),specularColorMapUv:De&&M(T.specularColorMap.channel),specularIntensityMapUv:rt&&M(T.specularIntensityMap.channel),transmissionMapUv:st&&M(T.transmissionMap.channel),thicknessMapUv:ft&&M(T.thicknessMap.channel),alphaMapUv:Le&&M(T.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(_t||K),vertexNormals:!!B.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:Z.isPoints===!0&&!!B.attributes.uv&&(at||Le),fog:!!ne,useFog:T.fog===!0,fogExp2:!!ne&&ne.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||B.attributes.normal===void 0&&_t===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Fe,skinning:Z.isSkinnedMesh===!0,hasPositionAttribute:B.attributes.position!==void 0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:Se,numDirLights:U.directional.length,numPointLights:U.point.length,numSpotLights:U.spot.length,numSpotLightMaps:U.spotLightMap.length,numRectAreaLights:U.rectArea.length,numHemiLights:U.hemi.length,numDirLightShadows:U.directionalShadowMap.length,numPointLightShadows:U.pointShadowMap.length,numSpotLightShadows:U.spotShadowMap.length,numSpotLightShadowsWithMaps:U.numSpotLightShadowsWithMaps,numLightProbes:U.numLightProbes,numLightProbeGrids:fe.length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&z.length>0,shadowMapType:i.shadowMap.type,toneMapping:_e,decodeVideoTexture:at&&T.map.isVideoTexture===!0&&At.getTransfer(T.map.colorSpace)===jt,decodeVideoTextureEmissive:Rt&&T.emissiveMap.isVideoTexture===!0&&At.getTransfer(T.emissiveMap.colorSpace)===jt,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===fr,flipSided:T.side===ti,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:Be&&T.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&T.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return Ke.vertexUv1s=h.has(1),Ke.vertexUv2s=h.has(2),Ke.vertexUv3s=h.has(3),h.clear(),Ke}function b(T){const U=[];if(T.shaderID?U.push(T.shaderID):(U.push(T.customVertexShaderID),U.push(T.customFragmentShaderID)),T.defines!==void 0)for(const z in T.defines)U.push(z),U.push(T.defines[z]);return T.isRawShaderMaterial===!1&&(y(U,T),P(U,T),U.push(i.outputColorSpace)),U.push(T.customProgramCacheKey),U.join()}function y(T,U){T.push(U.precision),T.push(U.outputColorSpace),T.push(U.envMapMode),T.push(U.envMapCubeUVHeight),T.push(U.mapUv),T.push(U.alphaMapUv),T.push(U.lightMapUv),T.push(U.aoMapUv),T.push(U.bumpMapUv),T.push(U.normalMapUv),T.push(U.displacementMapUv),T.push(U.emissiveMapUv),T.push(U.metalnessMapUv),T.push(U.roughnessMapUv),T.push(U.anisotropyMapUv),T.push(U.clearcoatMapUv),T.push(U.clearcoatNormalMapUv),T.push(U.clearcoatRoughnessMapUv),T.push(U.iridescenceMapUv),T.push(U.iridescenceThicknessMapUv),T.push(U.sheenColorMapUv),T.push(U.sheenRoughnessMapUv),T.push(U.specularMapUv),T.push(U.specularColorMapUv),T.push(U.specularIntensityMapUv),T.push(U.transmissionMapUv),T.push(U.thicknessMapUv),T.push(U.combine),T.push(U.fogExp2),T.push(U.sizeAttenuation),T.push(U.morphTargetsCount),T.push(U.morphAttributeCount),T.push(U.numDirLights),T.push(U.numPointLights),T.push(U.numSpotLights),T.push(U.numSpotLightMaps),T.push(U.numHemiLights),T.push(U.numRectAreaLights),T.push(U.numDirLightShadows),T.push(U.numPointLightShadows),T.push(U.numSpotLightShadows),T.push(U.numSpotLightShadowsWithMaps),T.push(U.numLightProbes),T.push(U.shadowMapType),T.push(U.toneMapping),T.push(U.numClippingPlanes),T.push(U.numClipIntersection),T.push(U.depthPacking)}function P(T,U){c.disableAll(),U.instancing&&c.enable(0),U.instancingColor&&c.enable(1),U.instancingMorph&&c.enable(2),U.matcap&&c.enable(3),U.envMap&&c.enable(4),U.normalMapObjectSpace&&c.enable(5),U.normalMapTangentSpace&&c.enable(6),U.clearcoat&&c.enable(7),U.iridescence&&c.enable(8),U.alphaTest&&c.enable(9),U.vertexColors&&c.enable(10),U.vertexAlphas&&c.enable(11),U.vertexUv1s&&c.enable(12),U.vertexUv2s&&c.enable(13),U.vertexUv3s&&c.enable(14),U.vertexTangents&&c.enable(15),U.anisotropy&&c.enable(16),U.alphaHash&&c.enable(17),U.batching&&c.enable(18),U.dispersion&&c.enable(19),U.batchingColor&&c.enable(20),U.gradientMap&&c.enable(21),U.packedNormalMap&&c.enable(22),U.vertexNormals&&c.enable(23),T.push(c.mask),c.disableAll(),U.fog&&c.enable(0),U.useFog&&c.enable(1),U.flatShading&&c.enable(2),U.logarithmicDepthBuffer&&c.enable(3),U.reversedDepthBuffer&&c.enable(4),U.skinning&&c.enable(5),U.morphTargets&&c.enable(6),U.morphNormals&&c.enable(7),U.morphColors&&c.enable(8),U.premultipliedAlpha&&c.enable(9),U.shadowMapEnabled&&c.enable(10),U.doubleSided&&c.enable(11),U.flipSided&&c.enable(12),U.useDepthPacking&&c.enable(13),U.dithering&&c.enable(14),U.transmission&&c.enable(15),U.sheen&&c.enable(16),U.opaque&&c.enable(17),U.pointsUvs&&c.enable(18),U.decodeVideoTexture&&c.enable(19),U.decodeVideoTextureEmissive&&c.enable(20),U.alphaToCoverage&&c.enable(21),U.numLightProbeGrids>0&&c.enable(22),U.hasPositionAttribute&&c.enable(23),T.push(c.mask)}function R(T){const U=S[T.type];let z;if(U){const j=Gi[U];z=N1.clone(j.uniforms)}else z=T.uniforms;return z}function A(T,U){let z=x.get(U);return z!==void 0?++z.usedTimes:(z=new nA(i,U,T,a),p.push(z),x.set(U,z)),z}function I(T){if(--T.usedTimes===0){const U=p.indexOf(T);p[U]=p[p.length-1],p.pop(),x.delete(T.cacheKey),T.destroy()}}function L(T){f.remove(T)}function k(){f.dispose()}return{getParameters:E,getProgramCacheKey:b,getUniforms:R,acquireProgram:A,releaseProgram:I,releaseShaderCache:L,programs:p,dispose:k}}function lA(){let i=new WeakMap;function e(c){return i.has(c)}function t(c){let f=i.get(c);return f===void 0&&(f={},i.set(c,f)),f}function s(c){i.delete(c)}function a(c,f,h){i.get(c)[f]=h}function l(){i=new WeakMap}return{has:e,get:t,remove:s,update:a,dispose:l}}function cA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function zx(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function jx(){const i=[];let e=0;const t=[],s=[],a=[];function l(){e=0,t.length=0,s.length=0,a.length=0}function c(g){let S=0;return g.isInstancedMesh&&(S+=2),g.isSkinnedMesh&&(S+=1),S}function f(g,S,M,E,b,y){let P=i[e];return P===void 0?(P={id:g.id,object:g,geometry:S,material:M,materialVariant:c(g),groupOrder:E,renderOrder:g.renderOrder,z:b,group:y},i[e]=P):(P.id=g.id,P.object=g,P.geometry=S,P.material=M,P.materialVariant=c(g),P.groupOrder=E,P.renderOrder=g.renderOrder,P.z=b,P.group=y),e++,P}function h(g,S,M,E,b,y){const P=f(g,S,M,E,b,y);M.transmission>0?s.push(P):M.transparent===!0?a.push(P):t.push(P)}function p(g,S,M,E,b,y){const P=f(g,S,M,E,b,y);M.transmission>0?s.unshift(P):M.transparent===!0?a.unshift(P):t.unshift(P)}function x(g,S,M){t.length>1&&t.sort(g||cA),s.length>1&&s.sort(S||zx),a.length>1&&a.sort(S||zx),M&&(t.reverse(),s.reverse(),a.reverse())}function v(){for(let g=e,S=i.length;g<S;g++){const M=i[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:t,transmissive:s,transparent:a,init:l,push:h,unshift:p,finish:v,sort:x}}function uA(){let i=new WeakMap;function e(s,a){const l=i.get(s);let c;return l===void 0?(c=new jx,i.set(s,[c])):a>=l.length?(c=new jx,l.push(c)):c=l[a],c}function t(){i=new WeakMap}return{get:e,dispose:t}}function dA(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new te,color:new Mt};break;case"SpotLight":t={position:new te,direction:new te,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":t={color:new Mt,position:new te,halfWidth:new te,halfHeight:new te};break}return i[e.id]=t,t}}}function fA(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let hA=0;function pA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function mA(i){const e=new dA,t=fA(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let p=0;p<9;p++)s.probe.push(new te);const a=new te,l=new sn,c=new sn;function f(p){let x=0,v=0,g=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let S=0,M=0,E=0,b=0,y=0,P=0,R=0,A=0,I=0,L=0,k=0;p.sort(pA);for(let U=0,z=p.length;U<z;U++){const j=p[U],Z=j.color,fe=j.intensity,ne=j.distance;let B=null;if(j.shadow&&j.shadow.map&&(j.shadow.map.texture.format===Cs?B=j.shadow.map.texture:B=j.shadow.map.depthTexture||j.shadow.map.texture),j.isAmbientLight)x+=Z.r*fe,v+=Z.g*fe,g+=Z.b*fe;else if(j.isLightProbe){for(let ie=0;ie<9;ie++)s.probe[ie].addScaledVector(j.sh.coefficients[ie],fe);k++}else if(j.isDirectionalLight){const ie=e.get(j);if(ie.color.copy(j.color).multiplyScalar(j.intensity),j.castShadow){const X=j.shadow,W=t.get(j);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,s.directionalShadow[S]=W,s.directionalShadowMap[S]=B,s.directionalShadowMatrix[S]=j.shadow.matrix,P++}s.directional[S]=ie,S++}else if(j.isSpotLight){const ie=e.get(j);ie.position.setFromMatrixPosition(j.matrixWorld),ie.color.copy(Z).multiplyScalar(fe),ie.distance=ne,ie.coneCos=Math.cos(j.angle),ie.penumbraCos=Math.cos(j.angle*(1-j.penumbra)),ie.decay=j.decay,s.spot[E]=ie;const X=j.shadow;if(j.map&&(s.spotLightMap[I]=j.map,I++,X.updateMatrices(j),j.castShadow&&L++),s.spotLightMatrix[E]=X.matrix,j.castShadow){const W=t.get(j);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,s.spotShadow[E]=W,s.spotShadowMap[E]=B,A++}E++}else if(j.isRectAreaLight){const ie=e.get(j);ie.color.copy(Z).multiplyScalar(fe),ie.halfWidth.set(j.width*.5,0,0),ie.halfHeight.set(0,j.height*.5,0),s.rectArea[b]=ie,b++}else if(j.isPointLight){const ie=e.get(j);if(ie.color.copy(j.color).multiplyScalar(j.intensity),ie.distance=j.distance,ie.decay=j.decay,j.castShadow){const X=j.shadow,W=t.get(j);W.shadowIntensity=X.intensity,W.shadowBias=X.bias,W.shadowNormalBias=X.normalBias,W.shadowRadius=X.radius,W.shadowMapSize=X.mapSize,W.shadowCameraNear=X.camera.near,W.shadowCameraFar=X.camera.far,s.pointShadow[M]=W,s.pointShadowMap[M]=B,s.pointShadowMatrix[M]=j.shadow.matrix,R++}s.point[M]=ie,M++}else if(j.isHemisphereLight){const ie=e.get(j);ie.skyColor.copy(j.color).multiplyScalar(fe),ie.groundColor.copy(j.groundColor).multiplyScalar(fe),s.hemi[y]=ie,y++}}b>0&&(i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ze.LTC_FLOAT_1,s.rectAreaLTC2=ze.LTC_FLOAT_2):(s.rectAreaLTC1=ze.LTC_HALF_1,s.rectAreaLTC2=ze.LTC_HALF_2)),s.ambient[0]=x,s.ambient[1]=v,s.ambient[2]=g;const T=s.hash;(T.directionalLength!==S||T.pointLength!==M||T.spotLength!==E||T.rectAreaLength!==b||T.hemiLength!==y||T.numDirectionalShadows!==P||T.numPointShadows!==R||T.numSpotShadows!==A||T.numSpotMaps!==I||T.numLightProbes!==k)&&(s.directional.length=S,s.spot.length=E,s.rectArea.length=b,s.point.length=M,s.hemi.length=y,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=A,s.spotShadowMap.length=A,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=A+I-L,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=L,s.numLightProbes=k,T.directionalLength=S,T.pointLength=M,T.spotLength=E,T.rectAreaLength=b,T.hemiLength=y,T.numDirectionalShadows=P,T.numPointShadows=R,T.numSpotShadows=A,T.numSpotMaps=I,T.numLightProbes=k,s.version=hA++)}function h(p,x){let v=0,g=0,S=0,M=0,E=0;const b=x.matrixWorldInverse;for(let y=0,P=p.length;y<P;y++){const R=p[y];if(R.isDirectionalLight){const A=s.directional[v];A.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(b),v++}else if(R.isSpotLight){const A=s.spot[S];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(b),A.direction.setFromMatrixPosition(R.matrixWorld),a.setFromMatrixPosition(R.target.matrixWorld),A.direction.sub(a),A.direction.transformDirection(b),S++}else if(R.isRectAreaLight){const A=s.rectArea[M];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(b),c.identity(),l.copy(R.matrixWorld),l.premultiply(b),c.extractRotation(l),A.halfWidth.set(R.width*.5,0,0),A.halfHeight.set(0,R.height*.5,0),A.halfWidth.applyMatrix4(c),A.halfHeight.applyMatrix4(c),M++}else if(R.isPointLight){const A=s.point[g];A.position.setFromMatrixPosition(R.matrixWorld),A.position.applyMatrix4(b),g++}else if(R.isHemisphereLight){const A=s.hemi[E];A.direction.setFromMatrixPosition(R.matrixWorld),A.direction.transformDirection(b),E++}}}return{setup:f,setupView:h,state:s}}function Vx(i){const e=new mA(i),t=[],s=[],a=[];function l(g){v.camera=g,t.length=0,s.length=0,a.length=0}function c(g){t.push(g)}function f(g){s.push(g)}function h(g){a.push(g)}function p(){e.setup(t)}function x(g){e.setupView(t,g)}const v={lightsArray:t,shadowsArray:s,lightProbeGridArray:a,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:v,setupLights:p,setupLightsView:x,pushLight:c,pushShadow:f,pushLightProbeGrid:h}}function xA(i){let e=new WeakMap;function t(a,l=0){const c=e.get(a);let f;return c===void 0?(f=new Vx(i),e.set(a,[f])):l>=c.length?(f=new Vx(i),c.push(f)):f=c[l],f}function s(){e=new WeakMap}return{get:t,dispose:s}}const gA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,_A=[new te(1,0,0),new te(-1,0,0),new te(0,1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1)],yA=[new te(0,-1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1),new te(0,-1,0),new te(0,-1,0)],Hx=new sn,Eo=new te,vf=new te;function bA(i,e,t){let s=new jg;const a=new Lt,l=new Lt,c=new rn,f=new I1,h=new U1,p={},x=t.maxTextureSize,v={[qr]:ti,[ti]:qr,[fr]:fr},g=new Ki({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:gA,fragmentShader:vA}),S=g.clone();S.defines.HORIZONTAL_PASS=1;const M=new Tn;M.setAttribute("position",new kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new ci(M,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let y=this.type;this.render=function(L,k,T){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||L.length===0)return;this.type===MS&&(ut("WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead."),this.type=Sc);const U=i.getRenderTarget(),z=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),Z=i.state;Z.setBlending(mr),Z.buffers.depth.getReversed()===!0?Z.buffers.color.setClear(0,0,0,0):Z.buffers.color.setClear(1,1,1,1),Z.buffers.depth.setTest(!0),Z.setScissorTest(!1);const fe=y!==this.type;fe&&k.traverse(function(ne){ne.material&&(Array.isArray(ne.material)?ne.material.forEach(B=>B.needsUpdate=!0):ne.material.needsUpdate=!0)});for(let ne=0,B=L.length;ne<B;ne++){const ie=L[ne],X=ie.shadow;if(X===void 0){ut("WebGLShadowMap:",ie,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;a.copy(X.mapSize);const W=X.getFrameExtents();a.multiply(W),l.copy(X.mapSize),(a.x>x||a.y>x)&&(a.x>x&&(l.x=Math.floor(x/W.x),a.x=l.x*W.x,X.mapSize.x=l.x),a.y>x&&(l.y=Math.floor(x/W.y),a.y=l.y*W.y,X.mapSize.y=l.y));const le=i.state.buffers.depth.getReversed();if(X.camera._reversedDepth=le,X.map===null||fe===!0){if(X.map!==null&&(X.map.depthTexture!==null&&(X.map.depthTexture.dispose(),X.map.depthTexture=null),X.map.dispose()),this.type===wo){if(ie.isPointLight){ut("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}X.map=new $i(a.x,a.y,{format:Cs,type:vr,minFilter:Fn,magFilter:Fn,generateMipmaps:!1}),X.map.texture.name=ie.name+".shadowMap",X.map.depthTexture=new Ta(a.x,a.y,Wi),X.map.depthTexture.name=ie.name+".shadowMapDepth",X.map.depthTexture.format=_r,X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=wn,X.map.depthTexture.magFilter=wn}else ie.isPointLight?(X.map=new Jg(a.x),X.map.depthTexture=new C1(a.x,Yi)):(X.map=new $i(a.x,a.y),X.map.depthTexture=new Ta(a.x,a.y,Yi)),X.map.depthTexture.name=ie.name+".shadowMap",X.map.depthTexture.format=_r,this.type===Sc?(X.map.depthTexture.compareFunction=le?Lh:Ph,X.map.depthTexture.minFilter=Fn,X.map.depthTexture.magFilter=Fn):(X.map.depthTexture.compareFunction=null,X.map.depthTexture.minFilter=wn,X.map.depthTexture.magFilter=wn);X.camera.updateProjectionMatrix()}const q=X.map.isWebGLCubeRenderTarget?6:1;for(let D=0;D<q;D++){if(X.map.isWebGLCubeRenderTarget)i.setRenderTarget(X.map,D),i.clear();else{D===0&&(i.setRenderTarget(X.map),i.clear());const Y=X.getViewport(D);c.set(l.x*Y.x,l.y*Y.y,l.x*Y.z,l.y*Y.w),Z.viewport(c)}if(ie.isPointLight){const Y=X.camera,Se=X.matrix,Re=ie.distance||Y.far;Re!==Y.far&&(Y.far=Re,Y.updateProjectionMatrix()),Eo.setFromMatrixPosition(ie.matrixWorld),Y.position.copy(Eo),vf.copy(Y.position),vf.add(_A[D]),Y.up.copy(yA[D]),Y.lookAt(vf),Y.updateMatrixWorld(),Se.makeTranslation(-Eo.x,-Eo.y,-Eo.z),Hx.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),X._frustum.setFromProjectionMatrix(Hx,Y.coordinateSystem,Y.reversedDepth)}else X.updateMatrices(ie);s=X.getFrustum(),A(k,T,X.camera,ie,this.type)}X.isPointLightShadow!==!0&&this.type===wo&&P(X,T),X.needsUpdate=!1}y=this.type,b.needsUpdate=!1,i.setRenderTarget(U,z,j)};function P(L,k){const T=e.update(E);g.defines.VSM_SAMPLES!==L.blurSamples&&(g.defines.VSM_SAMPLES=L.blurSamples,S.defines.VSM_SAMPLES=L.blurSamples,g.needsUpdate=!0,S.needsUpdate=!0),L.mapPass===null&&(L.mapPass=new $i(a.x,a.y,{format:Cs,type:vr})),g.uniforms.shadow_pass.value=L.map.depthTexture,g.uniforms.resolution.value=L.mapSize,g.uniforms.radius.value=L.radius,i.setRenderTarget(L.mapPass),i.clear(),i.renderBufferDirect(k,null,T,g,E,null),S.uniforms.shadow_pass.value=L.mapPass.texture,S.uniforms.resolution.value=L.mapSize,S.uniforms.radius.value=L.radius,i.setRenderTarget(L.map),i.clear(),i.renderBufferDirect(k,null,T,S,E,null)}function R(L,k,T,U){let z=null;const j=T.isPointLight===!0?L.customDistanceMaterial:L.customDepthMaterial;if(j!==void 0)z=j;else if(z=T.isPointLight===!0?h:f,i.localClippingEnabled&&k.clipShadows===!0&&Array.isArray(k.clippingPlanes)&&k.clippingPlanes.length!==0||k.displacementMap&&k.displacementScale!==0||k.alphaMap&&k.alphaTest>0||k.map&&k.alphaTest>0||k.alphaToCoverage===!0){const Z=z.uuid,fe=k.uuid;let ne=p[Z];ne===void 0&&(ne={},p[Z]=ne);let B=ne[fe];B===void 0&&(B=z.clone(),ne[fe]=B,k.addEventListener("dispose",I)),z=B}if(z.visible=k.visible,z.wireframe=k.wireframe,U===wo?z.side=k.shadowSide!==null?k.shadowSide:k.side:z.side=k.shadowSide!==null?k.shadowSide:v[k.side],z.alphaMap=k.alphaMap,z.alphaTest=k.alphaToCoverage===!0?.5:k.alphaTest,z.map=k.map,z.clipShadows=k.clipShadows,z.clippingPlanes=k.clippingPlanes,z.clipIntersection=k.clipIntersection,z.displacementMap=k.displacementMap,z.displacementScale=k.displacementScale,z.displacementBias=k.displacementBias,z.wireframeLinewidth=k.wireframeLinewidth,z.linewidth=k.linewidth,T.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const Z=i.properties.get(z);Z.light=T}return z}function A(L,k,T,U,z){if(L.visible===!1)return;if(L.layers.test(k.layers)&&(L.isMesh||L.isLine||L.isPoints)&&(L.castShadow||L.receiveShadow&&z===wo)&&(!L.frustumCulled||s.intersectsObject(L))){L.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,L.matrixWorld);const fe=e.update(L),ne=L.material;if(Array.isArray(ne)){const B=fe.groups;for(let ie=0,X=B.length;ie<X;ie++){const W=B[ie],le=ne[W.materialIndex];if(le&&le.visible){const q=R(L,le,U,z);L.onBeforeShadow(i,L,k,T,fe,q,W),i.renderBufferDirect(T,null,fe,q,L,W),L.onAfterShadow(i,L,k,T,fe,q,W)}}}else if(ne.visible){const B=R(L,ne,U,z);L.onBeforeShadow(i,L,k,T,fe,B,null),i.renderBufferDirect(T,null,fe,B,L,null),L.onAfterShadow(i,L,k,T,fe,B,null)}}const Z=L.children;for(let fe=0,ne=Z.length;fe<ne;fe++)A(Z[fe],k,T,U,z)}function I(L){L.target.removeEventListener("dispose",I);for(const T in p){const U=p[T],z=L.target.uuid;z in U&&(U[z].dispose(),delete U[z])}}}function SA(i,e){function t(){let H=!1;const Le=new rn;let ge=null;const Ue=new rn(0,0,0,0);return{setMask:function(Be){ge!==Be&&!H&&(i.colorMask(Be,Be,Be,Be),ge=Be)},setLocked:function(Be){H=Be},setClear:function(Be,_e,Ke,$e,Ht){Ht===!0&&(Be*=$e,_e*=$e,Ke*=$e),Le.set(Be,_e,Ke,$e),Ue.equals(Le)===!1&&(i.clearColor(Be,_e,Ke,$e),Ue.copy(Le))},reset:function(){H=!1,ge=null,Ue.set(-1,0,0,0)}}}function s(){let H=!1,Le=!1,ge=null,Ue=null,Be=null;return{setReversed:function(_e){if(Le!==_e){const Ke=e.get("EXT_clip_control");_e?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),Le=_e;const $e=Be;Be=null,this.setClear($e)}},getReversed:function(){return Le},setTest:function(_e){_e?pe(i.DEPTH_TEST):Fe(i.DEPTH_TEST)},setMask:function(_e){ge!==_e&&!H&&(i.depthMask(_e),ge=_e)},setFunc:function(_e){if(Le&&(_e=n1[_e]),Ue!==_e){switch(_e){case Tf:i.depthFunc(i.NEVER);break;case Af:i.depthFunc(i.ALWAYS);break;case Cf:i.depthFunc(i.LESS);break;case Ea:i.depthFunc(i.LEQUAL);break;case Rf:i.depthFunc(i.EQUAL);break;case Nf:i.depthFunc(i.GEQUAL);break;case Pf:i.depthFunc(i.GREATER);break;case Lf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ue=_e}},setLocked:function(_e){H=_e},setClear:function(_e){Be!==_e&&(Be=_e,Le&&(_e=1-_e),i.clearDepth(_e))},reset:function(){H=!1,ge=null,Ue=null,Be=null,Le=!1}}}function a(){let H=!1,Le=null,ge=null,Ue=null,Be=null,_e=null,Ke=null,$e=null,Ht=null;return{setTest:function(kt){H||(kt?pe(i.STENCIL_TEST):Fe(i.STENCIL_TEST))},setMask:function(kt){Le!==kt&&!H&&(i.stencilMask(kt),Le=kt)},setFunc:function(kt,Cn,di){(ge!==kt||Ue!==Cn||Be!==di)&&(i.stencilFunc(kt,Cn,di),ge=kt,Ue=Cn,Be=di)},setOp:function(kt,Cn,di){(_e!==kt||Ke!==Cn||$e!==di)&&(i.stencilOp(kt,Cn,di),_e=kt,Ke=Cn,$e=di)},setLocked:function(kt){H=kt},setClear:function(kt){Ht!==kt&&(i.clearStencil(kt),Ht=kt)},reset:function(){H=!1,Le=null,ge=null,Ue=null,Be=null,_e=null,Ke=null,$e=null,Ht=null}}}const l=new t,c=new s,f=new a,h=new WeakMap,p=new WeakMap;let x={},v={},g={},S=new WeakMap,M=[],E=null,b=!1,y=null,P=null,R=null,A=null,I=null,L=null,k=null,T=new Mt(0,0,0),U=0,z=!1,j=null,Z=null,fe=null,ne=null,B=null;const ie=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,W=0;const le=i.getParameter(i.VERSION);le.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(le)[1]),X=W>=1):le.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(le)[1]),X=W>=2);let q=null,D={};const Y=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),Re=new rn().fromArray(Y),Ve=new rn().fromArray(Se);function J(H,Le,ge,Ue){const Be=new Uint8Array(4),_e=i.createTexture();i.bindTexture(H,_e),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ke=0;Ke<ge;Ke++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(Le,0,i.RGBA,1,1,Ue,0,i.RGBA,i.UNSIGNED_BYTE,Be):i.texImage2D(Le+Ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Be);return _e}const xe={};xe[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),xe[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),xe[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),xe[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),l.setClear(0,0,0,1),c.setClear(1),f.setClear(0),pe(i.DEPTH_TEST),c.setFunc(Ea),mt(!1),_t(j0),pe(i.CULL_FACE),ot(mr);function pe(H){x[H]!==!0&&(i.enable(H),x[H]=!0)}function Fe(H){x[H]!==!1&&(i.disable(H),x[H]=!1)}function qe(H,Le){return g[H]!==Le?(i.bindFramebuffer(H,Le),g[H]=Le,H===i.DRAW_FRAMEBUFFER&&(g[i.FRAMEBUFFER]=Le),H===i.FRAMEBUFFER&&(g[i.DRAW_FRAMEBUFFER]=Le),!0):!1}function Ae(H,Le){let ge=M,Ue=!1;if(H){ge=S.get(Le),ge===void 0&&(ge=[],S.set(Le,ge));const Be=H.textures;if(ge.length!==Be.length||ge[0]!==i.COLOR_ATTACHMENT0){for(let _e=0,Ke=Be.length;_e<Ke;_e++)ge[_e]=i.COLOR_ATTACHMENT0+_e;ge.length=Be.length,Ue=!0}}else ge[0]!==i.BACK&&(ge[0]=i.BACK,Ue=!0);Ue&&i.drawBuffers(ge)}function at(H){return E!==H?(i.useProgram(H),E=H,!0):!1}const tt={[vs]:i.FUNC_ADD,[wS]:i.FUNC_SUBTRACT,[TS]:i.FUNC_REVERSE_SUBTRACT};tt[AS]=i.MIN,tt[CS]=i.MAX;const dt={[RS]:i.ZERO,[NS]:i.ONE,[PS]:i.SRC_COLOR,[Ef]:i.SRC_ALPHA,[kS]:i.SRC_ALPHA_SATURATE,[US]:i.DST_COLOR,[DS]:i.DST_ALPHA,[LS]:i.ONE_MINUS_SRC_COLOR,[wf]:i.ONE_MINUS_SRC_ALPHA,[FS]:i.ONE_MINUS_DST_COLOR,[IS]:i.ONE_MINUS_DST_ALPHA,[OS]:i.CONSTANT_COLOR,[BS]:i.ONE_MINUS_CONSTANT_COLOR,[zS]:i.CONSTANT_ALPHA,[jS]:i.ONE_MINUS_CONSTANT_ALPHA};function ot(H,Le,ge,Ue,Be,_e,Ke,$e,Ht,kt){if(H===mr){b===!0&&(Fe(i.BLEND),b=!1);return}if(b===!1&&(pe(i.BLEND),b=!0),H!==ES){if(H!==y||kt!==z){if((P!==vs||I!==vs)&&(i.blendEquation(i.FUNC_ADD),P=vs,I=vs),kt)switch(H){case ya:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFunc(i.ONE,i.ONE);break;case V0:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case H0:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:It("WebGLState: Invalid blending: ",H);break}else switch(H){case ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case V0:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case H0:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",H);break}R=null,A=null,L=null,k=null,T.set(0,0,0),U=0,y=H,z=kt}return}Be=Be||Le,_e=_e||ge,Ke=Ke||Ue,(Le!==P||Be!==I)&&(i.blendEquationSeparate(tt[Le],tt[Be]),P=Le,I=Be),(ge!==R||Ue!==A||_e!==L||Ke!==k)&&(i.blendFuncSeparate(dt[ge],dt[Ue],dt[_e],dt[Ke]),R=ge,A=Ue,L=_e,k=Ke),($e.equals(T)===!1||Ht!==U)&&(i.blendColor($e.r,$e.g,$e.b,Ht),T.copy($e),U=Ht),y=H,z=!1}function Ce(H,Le){H.side===fr?Fe(i.CULL_FACE):pe(i.CULL_FACE);let ge=H.side===ti;Le&&(ge=!ge),mt(ge),H.blending===ya&&H.transparent===!1?ot(mr):ot(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),c.setFunc(H.depthFunc),c.setTest(H.depthTest),c.setMask(H.depthWrite),l.setMask(H.colorWrite);const Ue=H.stencilWrite;f.setTest(Ue),Ue&&(f.setMask(H.stencilWriteMask),f.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),f.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Rt(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?pe(i.SAMPLE_ALPHA_TO_COVERAGE):Fe(i.SAMPLE_ALPHA_TO_COVERAGE)}function mt(H){j!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),j=H)}function _t(H){H!==bS?(pe(i.CULL_FACE),H!==Z&&(H===j0?i.cullFace(i.BACK):H===SS?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Fe(i.CULL_FACE),Z=H}function Et(H){H!==fe&&(X&&i.lineWidth(H),fe=H)}function Rt(H,Le,ge){H?(pe(i.POLYGON_OFFSET_FILL),(ne!==Le||B!==ge)&&(ne=Le,B=ge,c.getReversed()&&(Le=-Le),i.polygonOffset(Le,ge))):Fe(i.POLYGON_OFFSET_FILL)}function yt(H){H?pe(i.SCISSOR_TEST):Fe(i.SCISSOR_TEST)}function Nt(H){H===void 0&&(H=i.TEXTURE0+ie-1),q!==H&&(i.activeTexture(H),q=H)}function K(H,Le,ge){ge===void 0&&(q===null?ge=i.TEXTURE0+ie-1:ge=q);let Ue=D[ge];Ue===void 0&&(Ue={type:void 0,texture:void 0},D[ge]=Ue),(Ue.type!==H||Ue.texture!==Le)&&(q!==ge&&(i.activeTexture(ge),q=ge),i.bindTexture(H,Le||xe[H]),Ue.type=H,Ue.texture=Le)}function yn(){const H=D[q];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function Ut(){try{i.compressedTexImage2D(...arguments)}catch(H){It("WebGLState:",H)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(H){It("WebGLState:",H)}}function w(){try{i.texSubImage2D(...arguments)}catch(H){It("WebGLState:",H)}}function ee(){try{i.texSubImage3D(...arguments)}catch(H){It("WebGLState:",H)}}function ce(){try{i.compressedTexSubImage2D(...arguments)}catch(H){It("WebGLState:",H)}}function he(){try{i.compressedTexSubImage3D(...arguments)}catch(H){It("WebGLState:",H)}}function Ee(){try{i.texStorage2D(...arguments)}catch(H){It("WebGLState:",H)}}function Ie(){try{i.texStorage3D(...arguments)}catch(H){It("WebGLState:",H)}}function me(){try{i.texImage2D(...arguments)}catch(H){It("WebGLState:",H)}}function ve(){try{i.texImage3D(...arguments)}catch(H){It("WebGLState:",H)}}function ke(H){return v[H]!==void 0?v[H]:i.getParameter(H)}function Qe(H,Le){v[H]!==Le&&(i.pixelStorei(H,Le),v[H]=Le)}function Oe(H){Re.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Re.copy(H))}function De(H){Ve.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),Ve.copy(H))}function rt(H,Le){let ge=p.get(Le);ge===void 0&&(ge=new WeakMap,p.set(Le,ge));let Ue=ge.get(H);Ue===void 0&&(Ue=i.getUniformBlockIndex(Le,H.name),ge.set(H,Ue))}function st(H,Le){const Ue=p.get(Le).get(H);h.get(Le)!==Ue&&(i.uniformBlockBinding(Le,Ue,H.__bindingPointIndex),h.set(Le,Ue))}function ft(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),x={},v={},q=null,D={},g={},S=new WeakMap,M=[],E=null,b=!1,y=null,P=null,R=null,A=null,I=null,L=null,k=null,T=new Mt(0,0,0),U=0,z=!1,j=null,Z=null,fe=null,ne=null,B=null,Re.set(0,0,i.canvas.width,i.canvas.height),Ve.set(0,0,i.canvas.width,i.canvas.height),l.reset(),c.reset(),f.reset()}return{buffers:{color:l,depth:c,stencil:f},enable:pe,disable:Fe,bindFramebuffer:qe,drawBuffers:Ae,useProgram:at,setBlending:ot,setMaterial:Ce,setFlipSided:mt,setCullFace:_t,setLineWidth:Et,setPolygonOffset:Rt,setScissorTest:yt,activeTexture:Nt,bindTexture:K,unbindTexture:yn,compressedTexImage2D:Ut,compressedTexImage3D:F,texImage2D:me,texImage3D:ve,pixelStorei:Qe,getParameter:ke,updateUBOMapping:rt,uniformBlockBinding:st,texStorage2D:Ee,texStorage3D:Ie,texSubImage2D:w,texSubImage3D:ee,compressedTexSubImage2D:ce,compressedTexSubImage3D:he,scissor:Oe,viewport:De,reset:ft}}function MA(i,e,t,s,a,l,c){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),p=new Lt,x=new WeakMap,v=new Set;let g;const S=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(F,w){return M?new OffscreenCanvas(F,w):Fc("canvas")}function b(F,w,ee){let ce=1;const he=Ut(F);if((he.width>ee||he.height>ee)&&(ce=ee/Math.max(he.width,he.height)),ce<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){const Ee=Math.floor(ce*he.width),Ie=Math.floor(ce*he.height);g===void 0&&(g=E(Ee,Ie));const me=w?E(Ee,Ie):g;return me.width=Ee,me.height=Ie,me.getContext("2d").drawImage(F,0,0,Ee,Ie),ut("WebGLRenderer: Texture has been resized from ("+he.width+"x"+he.height+") to ("+Ee+"x"+Ie+")."),me}else return"data"in F&&ut("WebGLRenderer: Image in DataTexture is too big ("+he.width+"x"+he.height+")."),F;return F}function y(F){return F.generateMipmaps}function P(F){i.generateMipmap(F)}function R(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function A(F,w,ee,ce,he,Ee=!1){if(F!==null){if(i[F]!==void 0)return i[F];ut("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let Ie;ce&&(Ie=e.get("EXT_texture_norm16"),Ie||ut("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let me=w;if(w===i.RED&&(ee===i.FLOAT&&(me=i.R32F),ee===i.HALF_FLOAT&&(me=i.R16F),ee===i.UNSIGNED_BYTE&&(me=i.R8),ee===i.UNSIGNED_SHORT&&Ie&&(me=Ie.R16_EXT),ee===i.SHORT&&Ie&&(me=Ie.R16_SNORM_EXT)),w===i.RED_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.R8UI),ee===i.UNSIGNED_SHORT&&(me=i.R16UI),ee===i.UNSIGNED_INT&&(me=i.R32UI),ee===i.BYTE&&(me=i.R8I),ee===i.SHORT&&(me=i.R16I),ee===i.INT&&(me=i.R32I)),w===i.RG&&(ee===i.FLOAT&&(me=i.RG32F),ee===i.HALF_FLOAT&&(me=i.RG16F),ee===i.UNSIGNED_BYTE&&(me=i.RG8),ee===i.UNSIGNED_SHORT&&Ie&&(me=Ie.RG16_EXT),ee===i.SHORT&&Ie&&(me=Ie.RG16_SNORM_EXT)),w===i.RG_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RG8UI),ee===i.UNSIGNED_SHORT&&(me=i.RG16UI),ee===i.UNSIGNED_INT&&(me=i.RG32UI),ee===i.BYTE&&(me=i.RG8I),ee===i.SHORT&&(me=i.RG16I),ee===i.INT&&(me=i.RG32I)),w===i.RGB_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RGB8UI),ee===i.UNSIGNED_SHORT&&(me=i.RGB16UI),ee===i.UNSIGNED_INT&&(me=i.RGB32UI),ee===i.BYTE&&(me=i.RGB8I),ee===i.SHORT&&(me=i.RGB16I),ee===i.INT&&(me=i.RGB32I)),w===i.RGBA_INTEGER&&(ee===i.UNSIGNED_BYTE&&(me=i.RGBA8UI),ee===i.UNSIGNED_SHORT&&(me=i.RGBA16UI),ee===i.UNSIGNED_INT&&(me=i.RGBA32UI),ee===i.BYTE&&(me=i.RGBA8I),ee===i.SHORT&&(me=i.RGBA16I),ee===i.INT&&(me=i.RGBA32I)),w===i.RGB&&(ee===i.UNSIGNED_SHORT&&Ie&&(me=Ie.RGB16_EXT),ee===i.SHORT&&Ie&&(me=Ie.RGB16_SNORM_EXT),ee===i.UNSIGNED_INT_5_9_9_9_REV&&(me=i.RGB9_E5),ee===i.UNSIGNED_INT_10F_11F_11F_REV&&(me=i.R11F_G11F_B10F)),w===i.RGBA){const ve=Ee?Ic:At.getTransfer(he);ee===i.FLOAT&&(me=i.RGBA32F),ee===i.HALF_FLOAT&&(me=i.RGBA16F),ee===i.UNSIGNED_BYTE&&(me=ve===jt?i.SRGB8_ALPHA8:i.RGBA8),ee===i.UNSIGNED_SHORT&&Ie&&(me=Ie.RGBA16_EXT),ee===i.SHORT&&Ie&&(me=Ie.RGBA16_SNORM_EXT),ee===i.UNSIGNED_SHORT_4_4_4_4&&(me=i.RGBA4),ee===i.UNSIGNED_SHORT_5_5_5_1&&(me=i.RGB5_A1)}return(me===i.R16F||me===i.R32F||me===i.RG16F||me===i.RG32F||me===i.RGBA16F||me===i.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function I(F,w){let ee;return F?w===null||w===Yi||w===Po?ee=i.DEPTH24_STENCIL8:w===Wi?ee=i.DEPTH32F_STENCIL8:w===No&&(ee=i.DEPTH24_STENCIL8,ut("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===Yi||w===Po?ee=i.DEPTH_COMPONENT24:w===Wi?ee=i.DEPTH_COMPONENT32F:w===No&&(ee=i.DEPTH_COMPONENT16),ee}function L(F,w){return y(F)===!0||F.isFramebufferTexture&&F.minFilter!==wn&&F.minFilter!==Fn?Math.log2(Math.max(w.width,w.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?w.mipmaps.length:1}function k(F){const w=F.target;w.removeEventListener("dispose",k),U(w),w.isVideoTexture&&x.delete(w),w.isHTMLTexture&&v.delete(w)}function T(F){const w=F.target;w.removeEventListener("dispose",T),j(w)}function U(F){const w=s.get(F);if(w.__webglInit===void 0)return;const ee=F.source,ce=S.get(ee);if(ce){const he=ce[w.__cacheKey];he.usedTimes--,he.usedTimes===0&&z(F),Object.keys(ce).length===0&&S.delete(ee)}s.remove(F)}function z(F){const w=s.get(F);i.deleteTexture(w.__webglTexture);const ee=F.source,ce=S.get(ee);delete ce[w.__cacheKey],c.memory.textures--}function j(F){const w=s.get(F);if(F.depthTexture&&(F.depthTexture.dispose(),s.remove(F.depthTexture)),F.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++){if(Array.isArray(w.__webglFramebuffer[ce]))for(let he=0;he<w.__webglFramebuffer[ce].length;he++)i.deleteFramebuffer(w.__webglFramebuffer[ce][he]);else i.deleteFramebuffer(w.__webglFramebuffer[ce]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[ce])}else{if(Array.isArray(w.__webglFramebuffer))for(let ce=0;ce<w.__webglFramebuffer.length;ce++)i.deleteFramebuffer(w.__webglFramebuffer[ce]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let ce=0;ce<w.__webglColorRenderbuffer.length;ce++)w.__webglColorRenderbuffer[ce]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[ce]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}const ee=F.textures;for(let ce=0,he=ee.length;ce<he;ce++){const Ee=s.get(ee[ce]);Ee.__webglTexture&&(i.deleteTexture(Ee.__webglTexture),c.memory.textures--),s.remove(ee[ce])}s.remove(F)}let Z=0;function fe(){Z=0}function ne(){return Z}function B(F){Z=F}function ie(){const F=Z;return F>=a.maxTextures&&ut("WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+a.maxTextures),Z+=1,F}function X(F){const w=[];return w.push(F.wrapS),w.push(F.wrapT),w.push(F.wrapR||0),w.push(F.magFilter),w.push(F.minFilter),w.push(F.anisotropy),w.push(F.internalFormat),w.push(F.format),w.push(F.type),w.push(F.generateMipmaps),w.push(F.premultiplyAlpha),w.push(F.flipY),w.push(F.unpackAlignment),w.push(F.colorSpace),w.join()}function W(F,w){const ee=s.get(F);if(F.isVideoTexture&&K(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&ee.__version!==F.version){const ce=F.image;if(ce===null)ut("WebGLRenderer: Texture marked for update but no image data found.");else if(ce.complete===!1)ut("WebGLRenderer: Texture marked for update but image is incomplete");else{Fe(ee,F,w);return}}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ee.__webglTexture,i.TEXTURE0+w)}function le(F,w){const ee=s.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){Fe(ee,F,w);return}else F.isExternalTexture&&(ee.__webglTexture=F.sourceTexture?F.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,ee.__webglTexture,i.TEXTURE0+w)}function q(F,w){const ee=s.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&ee.__version!==F.version){Fe(ee,F,w);return}t.bindTexture(i.TEXTURE_3D,ee.__webglTexture,i.TEXTURE0+w)}function D(F,w){const ee=s.get(F);if(F.isCubeDepthTexture!==!0&&F.version>0&&ee.__version!==F.version){qe(ee,F,w);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ee.__webglTexture,i.TEXTURE0+w)}const Y={[Df]:i.REPEAT,[pr]:i.CLAMP_TO_EDGE,[If]:i.MIRRORED_REPEAT},Se={[wn]:i.NEAREST,[GS]:i.NEAREST_MIPMAP_NEAREST,[ql]:i.NEAREST_MIPMAP_LINEAR,[Fn]:i.LINEAR,[zd]:i.LINEAR_MIPMAP_NEAREST,[bs]:i.LINEAR_MIPMAP_LINEAR},Re={[qS]:i.NEVER,[JS]:i.ALWAYS,[$S]:i.LESS,[Ph]:i.LEQUAL,[YS]:i.EQUAL,[Lh]:i.GEQUAL,[KS]:i.GREATER,[ZS]:i.NOTEQUAL};function Ve(F,w){if(w.type===Wi&&e.has("OES_texture_float_linear")===!1&&(w.magFilter===Fn||w.magFilter===zd||w.magFilter===ql||w.magFilter===bs||w.minFilter===Fn||w.minFilter===zd||w.minFilter===ql||w.minFilter===bs)&&ut("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(F,i.TEXTURE_WRAP_S,Y[w.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Y[w.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Y[w.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,Se[w.magFilter]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,Se[w.minFilter]),w.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,Re[w.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===wn||w.minFilter!==ql&&w.minFilter!==bs||w.type===Wi&&e.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||s.get(w).__currentAnisotropy){const ee=e.get("EXT_texture_filter_anisotropic");i.texParameterf(F,ee.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,a.getMaxAnisotropy())),s.get(w).__currentAnisotropy=w.anisotropy}}}function J(F,w){let ee=!1;F.__webglInit===void 0&&(F.__webglInit=!0,w.addEventListener("dispose",k));const ce=w.source;let he=S.get(ce);he===void 0&&(he={},S.set(ce,he));const Ee=X(w);if(Ee!==F.__cacheKey){he[Ee]===void 0&&(he[Ee]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,ee=!0),he[Ee].usedTimes++;const Ie=he[F.__cacheKey];Ie!==void 0&&(he[F.__cacheKey].usedTimes--,Ie.usedTimes===0&&z(w)),F.__cacheKey=Ee,F.__webglTexture=he[Ee].texture}return ee}function xe(F,w,ee){return Math.floor(Math.floor(F/ee)/w)}function pe(F,w,ee,ce){const Ee=F.updateRanges;if(Ee.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,w.width,w.height,ee,ce,w.data);else{Ee.sort((Qe,Oe)=>Qe.start-Oe.start);let Ie=0;for(let Qe=1;Qe<Ee.length;Qe++){const Oe=Ee[Ie],De=Ee[Qe],rt=Oe.start+Oe.count,st=xe(De.start,w.width,4),ft=xe(Oe.start,w.width,4);De.start<=rt+1&&st===ft&&xe(De.start+De.count-1,w.width,4)===st?Oe.count=Math.max(Oe.count,De.start+De.count-Oe.start):(++Ie,Ee[Ie]=De)}Ee.length=Ie+1;const me=t.getParameter(i.UNPACK_ROW_LENGTH),ve=t.getParameter(i.UNPACK_SKIP_PIXELS),ke=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,w.width);for(let Qe=0,Oe=Ee.length;Qe<Oe;Qe++){const De=Ee[Qe],rt=Math.floor(De.start/4),st=Math.ceil(De.count/4),ft=rt%w.width,H=Math.floor(rt/w.width),Le=st,ge=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ft),t.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,ft,H,Le,ge,ee,ce,w.data)}F.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,me),t.pixelStorei(i.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(i.UNPACK_SKIP_ROWS,ke)}}function Fe(F,w,ee){let ce=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ce=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ce=i.TEXTURE_3D);const he=J(F,w),Ee=w.source;t.bindTexture(ce,F.__webglTexture,i.TEXTURE0+ee);const Ie=s.get(Ee);if(Ee.version!==Ie.__version||he===!0){if(t.activeTexture(i.TEXTURE0+ee),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){const ge=At.getPrimaries(At.workingColorSpace),Ue=w.colorSpace===Wr?null:At.getPrimaries(w.colorSpace),Be=w.colorSpace===Wr||ge===Ue?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be)}t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment);let ve=b(w.image,!1,a.maxTextureSize);ve=yn(w,ve);const ke=l.convert(w.format,w.colorSpace),Qe=l.convert(w.type);let Oe=A(w.internalFormat,ke,Qe,w.normalized,w.colorSpace,w.isVideoTexture);Ve(ce,w);let De;const rt=w.mipmaps,st=w.isVideoTexture!==!0,ft=Ie.__version===void 0||he===!0,H=Ee.dataReady,Le=L(w,ve);if(w.isDepthTexture)Oe=I(w.format===Ss,w.type),ft&&(st?t.texStorage2D(i.TEXTURE_2D,1,Oe,ve.width,ve.height):t.texImage2D(i.TEXTURE_2D,0,Oe,ve.width,ve.height,0,ke,Qe,null));else if(w.isDataTexture)if(rt.length>0){st&&ft&&t.texStorage2D(i.TEXTURE_2D,Le,Oe,rt[0].width,rt[0].height);for(let ge=0,Ue=rt.length;ge<Ue;ge++)De=rt[ge],st?H&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,De.width,De.height,ke,Qe,De.data):t.texImage2D(i.TEXTURE_2D,ge,Oe,De.width,De.height,0,ke,Qe,De.data);w.generateMipmaps=!1}else st?(ft&&t.texStorage2D(i.TEXTURE_2D,Le,Oe,ve.width,ve.height),H&&pe(w,ve,ke,Qe)):t.texImage2D(i.TEXTURE_2D,0,Oe,ve.width,ve.height,0,ke,Qe,ve.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){st&&ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Oe,rt[0].width,rt[0].height,ve.depth);for(let ge=0,Ue=rt.length;ge<Ue;ge++)if(De=rt[ge],w.format!==Fi)if(ke!==null)if(st){if(H)if(w.layerUpdates.size>0){const Be=yx(De.width,De.height,w.format,w.type);for(const _e of w.layerUpdates){const Ke=De.data.subarray(_e*Be/De.data.BYTES_PER_ELEMENT,(_e+1)*Be/De.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,_e,De.width,De.height,1,ke,Ke)}w.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,De.width,De.height,ve.depth,ke,De.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ge,Oe,De.width,De.height,ve.depth,0,De.data,0,0);else ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else st?H&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ge,0,0,0,De.width,De.height,ve.depth,ke,Qe,De.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ge,Oe,De.width,De.height,ve.depth,0,ke,Qe,De.data)}else{st&&ft&&t.texStorage2D(i.TEXTURE_2D,Le,Oe,rt[0].width,rt[0].height);for(let ge=0,Ue=rt.length;ge<Ue;ge++)De=rt[ge],w.format!==Fi?ke!==null?st?H&&t.compressedTexSubImage2D(i.TEXTURE_2D,ge,0,0,De.width,De.height,ke,De.data):t.compressedTexImage2D(i.TEXTURE_2D,ge,Oe,De.width,De.height,0,De.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):st?H&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,De.width,De.height,ke,Qe,De.data):t.texImage2D(i.TEXTURE_2D,ge,Oe,De.width,De.height,0,ke,Qe,De.data)}else if(w.isDataArrayTexture)if(st){if(ft&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Le,Oe,ve.width,ve.height,ve.depth),H)if(w.layerUpdates.size>0){const ge=yx(ve.width,ve.height,w.format,w.type);for(const Ue of w.layerUpdates){const Be=ve.data.subarray(Ue*ge/ve.data.BYTES_PER_ELEMENT,(Ue+1)*ge/ve.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ue,ve.width,ve.height,1,ke,Qe,Be)}w.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ve.width,ve.height,ve.depth,ke,Qe,ve.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Oe,ve.width,ve.height,ve.depth,0,ke,Qe,ve.data);else if(w.isData3DTexture)st?(ft&&t.texStorage3D(i.TEXTURE_3D,Le,Oe,ve.width,ve.height,ve.depth),H&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ve.width,ve.height,ve.depth,ke,Qe,ve.data)):t.texImage3D(i.TEXTURE_3D,0,Oe,ve.width,ve.height,ve.depth,0,ke,Qe,ve.data);else if(w.isFramebufferTexture){if(ft)if(st)t.texStorage2D(i.TEXTURE_2D,Le,Oe,ve.width,ve.height);else{let ge=ve.width,Ue=ve.height;for(let Be=0;Be<Le;Be++)t.texImage2D(i.TEXTURE_2D,Be,Oe,ge,Ue,0,ke,Qe,null),ge>>=1,Ue>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in i){const ge=i.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),ve.parentNode!==ge){ge.appendChild(ve),v.add(w),ge.onpaint=Ue=>{const Be=Ue.changedElements;for(const _e of v)Be.includes(_e.image)&&(_e.needsUpdate=!0)},ge.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,ve);else{const Be=i.RGBA,_e=i.RGBA,Ke=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Be,_e,Ke,ve)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(rt.length>0){if(st&&ft){const ge=Ut(rt[0]);t.texStorage2D(i.TEXTURE_2D,Le,Oe,ge.width,ge.height)}for(let ge=0,Ue=rt.length;ge<Ue;ge++)De=rt[ge],st?H&&t.texSubImage2D(i.TEXTURE_2D,ge,0,0,ke,Qe,De):t.texImage2D(i.TEXTURE_2D,ge,Oe,ke,Qe,De);w.generateMipmaps=!1}else if(st){if(ft){const ge=Ut(ve);t.texStorage2D(i.TEXTURE_2D,Le,Oe,ge.width,ge.height)}H&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ke,Qe,ve)}else t.texImage2D(i.TEXTURE_2D,0,Oe,ke,Qe,ve);y(w)&&P(ce),Ie.__version=Ee.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function qe(F,w,ee){if(w.image.length!==6)return;const ce=J(F,w),he=w.source;t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+ee);const Ee=s.get(he);if(he.version!==Ee.__version||ce===!0){t.activeTexture(i.TEXTURE0+ee);const Ie=At.getPrimaries(At.workingColorSpace),me=w.colorSpace===Wr?null:At.getPrimaries(w.colorSpace),ve=w.colorSpace===Wr||Ie===me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ve);const ke=w.isCompressedTexture||w.image[0].isCompressedTexture,Qe=w.image[0]&&w.image[0].isDataTexture,Oe=[];for(let _e=0;_e<6;_e++)!ke&&!Qe?Oe[_e]=b(w.image[_e],!0,a.maxCubemapSize):Oe[_e]=Qe?w.image[_e].image:w.image[_e],Oe[_e]=yn(w,Oe[_e]);const De=Oe[0],rt=l.convert(w.format,w.colorSpace),st=l.convert(w.type),ft=A(w.internalFormat,rt,st,w.normalized,w.colorSpace),H=w.isVideoTexture!==!0,Le=Ee.__version===void 0||ce===!0,ge=he.dataReady;let Ue=L(w,De);Ve(i.TEXTURE_CUBE_MAP,w);let Be;if(ke){H&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ft,De.width,De.height);for(let _e=0;_e<6;_e++){Be=Oe[_e].mipmaps;for(let Ke=0;Ke<Be.length;Ke++){const $e=Be[Ke];w.format!==Fi?rt!==null?H?ge&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,0,0,$e.width,$e.height,rt,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,ft,$e.width,$e.height,0,$e.data):ut("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,0,0,$e.width,$e.height,rt,st,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke,ft,$e.width,$e.height,0,rt,st,$e.data)}}}else{if(Be=w.mipmaps,H&&Le){Be.length>0&&Ue++;const _e=Ut(Oe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ue,ft,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(Qe){H?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Oe[_e].width,Oe[_e].height,rt,st,Oe[_e].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ft,Oe[_e].width,Oe[_e].height,0,rt,st,Oe[_e].data);for(let Ke=0;Ke<Be.length;Ke++){const Ht=Be[Ke].image[_e].image;H?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,0,0,Ht.width,Ht.height,rt,st,Ht.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,ft,Ht.width,Ht.height,0,rt,st,Ht.data)}}else{H?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,rt,st,Oe[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,ft,rt,st,Oe[_e]);for(let Ke=0;Ke<Be.length;Ke++){const $e=Be[Ke];H?ge&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,0,0,rt,st,$e.image[_e]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ke+1,ft,rt,st,$e.image[_e])}}}y(w)&&P(i.TEXTURE_CUBE_MAP),Ee.__version=he.version,w.onUpdate&&w.onUpdate(w)}F.__version=w.version}function Ae(F,w,ee,ce,he,Ee){const Ie=l.convert(ee.format,ee.colorSpace),me=l.convert(ee.type),ve=A(ee.internalFormat,Ie,me,ee.normalized,ee.colorSpace),ke=s.get(w),Qe=s.get(ee);if(Qe.__renderTarget=w,!ke.__hasExternalTextures){const Oe=Math.max(1,w.width>>Ee),De=Math.max(1,w.height>>Ee);he===i.TEXTURE_3D||he===i.TEXTURE_2D_ARRAY?t.texImage3D(he,Ee,ve,Oe,De,w.depth,0,Ie,me,null):t.texImage2D(he,Ee,ve,Oe,De,0,Ie,me,null)}t.bindFramebuffer(i.FRAMEBUFFER,F),Nt(w)?f.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ce,he,Qe.__webglTexture,0,yt(w)):(he===i.TEXTURE_2D||he>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&he<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ce,he,Qe.__webglTexture,Ee),t.bindFramebuffer(i.FRAMEBUFFER,null)}function at(F,w,ee){if(i.bindRenderbuffer(i.RENDERBUFFER,F),w.depthBuffer){const ce=w.depthTexture,he=ce&&ce.isDepthTexture?ce.type:null,Ee=I(w.stencilBuffer,he),Ie=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Nt(w)?f.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(w),Ee,w.width,w.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(w),Ee,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ie,i.RENDERBUFFER,F)}else{const ce=w.textures;for(let he=0;he<ce.length;he++){const Ee=ce[he],Ie=l.convert(Ee.format,Ee.colorSpace),me=l.convert(Ee.type),ve=A(Ee.internalFormat,Ie,me,Ee.normalized,Ee.colorSpace);Nt(w)?f.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt(w),ve,w.width,w.height):ee?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt(w),ve,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,ve,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function tt(F,w,ee){const ce=w.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,F),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const he=s.get(w.depthTexture);if(he.__renderTarget=w,(!he.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),ce){if(he.__webglInit===void 0&&(he.__webglInit=!0,w.depthTexture.addEventListener("dispose",k)),he.__webglTexture===void 0){he.__webglTexture=i.createTexture(),t.bindTexture(i.TEXTURE_CUBE_MAP,he.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,w.depthTexture);const ke=l.convert(w.depthTexture.format),Qe=l.convert(w.depthTexture.type);let Oe;w.depthTexture.format===_r?Oe=i.DEPTH_COMPONENT24:w.depthTexture.format===Ss&&(Oe=i.DEPTH24_STENCIL8);for(let De=0;De<6;De++)i.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,Oe,w.width,w.height,0,ke,Qe,null)}}else W(w.depthTexture,0);const Ee=he.__webglTexture,Ie=yt(w),me=ce?i.TEXTURE_CUBE_MAP_POSITIVE_X+ee:i.TEXTURE_2D,ve=w.depthTexture.format===Ss?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(w.depthTexture.format===_r)Nt(w)?f.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,me,Ee,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,ve,me,Ee,0);else if(w.depthTexture.format===Ss)Nt(w)?f.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,me,Ee,0,Ie):i.framebufferTexture2D(i.FRAMEBUFFER,ve,me,Ee,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function dt(F){const w=s.get(F),ee=F.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==F.depthTexture){const ce=F.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ce){const he=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ce.removeEventListener("dispose",he)};ce.addEventListener("dispose",he),w.__depthDisposeCallback=he}w.__boundDepthTexture=ce}if(F.depthTexture&&!w.__autoAllocateDepthBuffer)if(ee)for(let ce=0;ce<6;ce++)tt(w.__webglFramebuffer[ce],F,ce);else{const ce=F.texture.mipmaps;ce&&ce.length>0?tt(w.__webglFramebuffer[0],F,0):tt(w.__webglFramebuffer,F,0)}else if(ee){w.__webglDepthbuffer=[];for(let ce=0;ce<6;ce++)if(t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[ce]),w.__webglDepthbuffer[ce]===void 0)w.__webglDepthbuffer[ce]=i.createRenderbuffer(),at(w.__webglDepthbuffer[ce],F,!1);else{const he=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer[ce];i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ee)}}else{const ce=F.texture.mipmaps;if(ce&&ce.length>0?t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),at(w.__webglDepthbuffer,F,!1);else{const he=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ee=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,Ee),i.framebufferRenderbuffer(i.FRAMEBUFFER,he,i.RENDERBUFFER,Ee)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ot(F,w,ee){const ce=s.get(F);w!==void 0&&Ae(ce.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ee!==void 0&&dt(F)}function Ce(F){const w=F.texture,ee=s.get(F),ce=s.get(w);F.addEventListener("dispose",T);const he=F.textures,Ee=F.isWebGLCubeRenderTarget===!0,Ie=he.length>1;if(Ie||(ce.__webglTexture===void 0&&(ce.__webglTexture=i.createTexture()),ce.__version=w.version,c.memory.textures++),Ee){ee.__webglFramebuffer=[];for(let me=0;me<6;me++)if(w.mipmaps&&w.mipmaps.length>0){ee.__webglFramebuffer[me]=[];for(let ve=0;ve<w.mipmaps.length;ve++)ee.__webglFramebuffer[me][ve]=i.createFramebuffer()}else ee.__webglFramebuffer[me]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){ee.__webglFramebuffer=[];for(let me=0;me<w.mipmaps.length;me++)ee.__webglFramebuffer[me]=i.createFramebuffer()}else ee.__webglFramebuffer=i.createFramebuffer();if(Ie)for(let me=0,ve=he.length;me<ve;me++){const ke=s.get(he[me]);ke.__webglTexture===void 0&&(ke.__webglTexture=i.createTexture(),c.memory.textures++)}if(F.samples>0&&Nt(F)===!1){ee.__webglMultisampledFramebuffer=i.createFramebuffer(),ee.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ee.__webglMultisampledFramebuffer);for(let me=0;me<he.length;me++){const ve=he[me];ee.__webglColorRenderbuffer[me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ee.__webglColorRenderbuffer[me]);const ke=l.convert(ve.format,ve.colorSpace),Qe=l.convert(ve.type),Oe=A(ve.internalFormat,ke,Qe,ve.normalized,ve.colorSpace,F.isXRRenderTarget===!0),De=yt(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,De,Oe,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+me,i.RENDERBUFFER,ee.__webglColorRenderbuffer[me])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(ee.__webglDepthRenderbuffer=i.createRenderbuffer(),at(ee.__webglDepthRenderbuffer,F,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Ee){t.bindTexture(i.TEXTURE_CUBE_MAP,ce.__webglTexture),Ve(i.TEXTURE_CUBE_MAP,w);for(let me=0;me<6;me++)if(w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)Ae(ee.__webglFramebuffer[me][ve],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,ve);else Ae(ee.__webglFramebuffer[me],F,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);y(w)&&P(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ie){for(let me=0,ve=he.length;me<ve;me++){const ke=he[me],Qe=s.get(ke);let Oe=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(Oe=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Oe,Qe.__webglTexture),Ve(Oe,ke),Ae(ee.__webglFramebuffer,F,ke,i.COLOR_ATTACHMENT0+me,Oe,0),y(ke)&&P(Oe)}t.unbindTexture()}else{let me=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(me=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,ce.__webglTexture),Ve(me,w),w.mipmaps&&w.mipmaps.length>0)for(let ve=0;ve<w.mipmaps.length;ve++)Ae(ee.__webglFramebuffer[ve],F,w,i.COLOR_ATTACHMENT0,me,ve);else Ae(ee.__webglFramebuffer,F,w,i.COLOR_ATTACHMENT0,me,0);y(w)&&P(me),t.unbindTexture()}F.depthBuffer&&dt(F)}function mt(F){const w=F.textures;for(let ee=0,ce=w.length;ee<ce;ee++){const he=w[ee];if(y(he)){const Ee=R(F),Ie=s.get(he).__webglTexture;t.bindTexture(Ee,Ie),P(Ee),t.unbindTexture()}}}const _t=[],Et=[];function Rt(F){if(F.samples>0){if(Nt(F)===!1){const w=F.textures,ee=F.width,ce=F.height;let he=i.COLOR_BUFFER_BIT;const Ee=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ie=s.get(F),me=w.length>1;if(me)for(let ke=0;ke<w.length;ke++)t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer);const ve=F.texture.mipmaps;ve&&ve.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let ke=0;ke<w.length;ke++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(he|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(he|=i.STENCIL_BUFFER_BIT)),me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ke]);const Qe=s.get(w[ke]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qe,0)}i.blitFramebuffer(0,0,ee,ce,0,0,ee,ce,he,i.NEAREST),h===!0&&(_t.length=0,Et.length=0,_t.push(i.COLOR_ATTACHMENT0+ke),F.depthBuffer&&F.resolveDepthBuffer===!1&&(_t.push(Ee),Et.push(Ee),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Et)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),me)for(let ke=0;ke<w.length;ke++){t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.RENDERBUFFER,Ie.__webglColorRenderbuffer[ke]);const Qe=s.get(w[ke]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ie.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ke,i.TEXTURE_2D,Qe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.resolveDepthBuffer===!1&&h){const w=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function yt(F){return Math.min(a.maxSamples,F.samples)}function Nt(F){const w=s.get(F);return F.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function K(F){const w=c.render.frame;x.get(F)!==w&&(x.set(F,w),F.update())}function yn(F,w){const ee=F.colorSpace,ce=F.format,he=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||ee!==Dc&&ee!==Wr&&(At.getTransfer(ee)===jt?(ce!==Fi||he!==yi)&&ut("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",ee)),w}function Ut(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(p.width=F.naturalWidth||F.width,p.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(p.width=F.displayWidth,p.height=F.displayHeight):(p.width=F.width,p.height=F.height),p}this.allocateTextureUnit=ie,this.resetTextureUnits=fe,this.getTextureUnits=ne,this.setTextureUnits=B,this.setTexture2D=W,this.setTexture2DArray=le,this.setTexture3D=q,this.setTextureCube=D,this.rebindTextures=ot,this.setupRenderTarget=Ce,this.updateRenderTargetMipmap=mt,this.updateMultisampleRenderTarget=Rt,this.setupDepthRenderbuffer=dt,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=Nt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function EA(i,e){function t(s,a=Wr){let l;const c=At.getTransfer(a);if(s===yi)return i.UNSIGNED_BYTE;if(s===Th)return i.UNSIGNED_SHORT_4_4_4_4;if(s===Ah)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Rg)return i.UNSIGNED_INT_5_9_9_9_REV;if(s===Ng)return i.UNSIGNED_INT_10F_11F_11F_REV;if(s===Ag)return i.BYTE;if(s===Cg)return i.SHORT;if(s===No)return i.UNSIGNED_SHORT;if(s===wh)return i.INT;if(s===Yi)return i.UNSIGNED_INT;if(s===Wi)return i.FLOAT;if(s===vr)return i.HALF_FLOAT;if(s===Pg)return i.ALPHA;if(s===Lg)return i.RGB;if(s===Fi)return i.RGBA;if(s===_r)return i.DEPTH_COMPONENT;if(s===Ss)return i.DEPTH_STENCIL;if(s===Dg)return i.RED;if(s===Ch)return i.RED_INTEGER;if(s===Cs)return i.RG;if(s===Rh)return i.RG_INTEGER;if(s===Nh)return i.RGBA_INTEGER;if(s===Mc||s===Ec||s===wc||s===Tc)if(c===jt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===Mc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Ec)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===wc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Tc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===Mc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Ec)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===wc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Tc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Uf||s===Ff||s===kf||s===Of)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Uf)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Ff)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===kf)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Of)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Bf||s===zf||s===jf||s===Vf||s===Hf||s===Pc||s===Gf)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===Bf||s===zf)return c===jt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===jf)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(s===Vf)return l.COMPRESSED_R11_EAC;if(s===Hf)return l.COMPRESSED_SIGNED_R11_EAC;if(s===Pc)return l.COMPRESSED_RG11_EAC;if(s===Gf)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Wf||s===Xf||s===qf||s===$f||s===Yf||s===Kf||s===Zf||s===Jf||s===Qf||s===eh||s===th||s===nh||s===ih||s===rh)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===Wf)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Xf)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===qf)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===$f)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Yf)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Kf)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Zf)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===Jf)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Qf)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===eh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===th)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===nh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===ih)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===rh)return c===jt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===sh||s===ah||s===oh)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===sh)return c===jt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===ah)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===oh)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===lh||s===ch||s===Lc||s===uh)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===lh)return l.COMPRESSED_RED_RGTC1_EXT;if(s===ch)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Lc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===uh)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===Po?i.UNSIGNED_INT_24_8:i[s]!==void 0?i[s]:null}return{convert:t}}const wA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TA=`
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

}`;class AA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const s=new Xg(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new Ki({vertexShader:wA,fragmentShader:TA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ci(new Wc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class CA extends Ds{constructor(e,t){super();const s=this;let a=null,l=1,c=null,f="local-floor",h=1,p=null,x=null,v=null,g=null,S=null,M=null;const E=typeof XRWebGLBinding<"u",b=new AA,y={},P=t.getContextAttributes();let R=null,A=null;const I=[],L=[],k=new Lt;let T=null;const U=new li;U.viewport=new rn;const z=new li;z.viewport=new rn;const j=[U,z],Z=new k1;let fe=null,ne=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let xe=I[J];return xe===void 0&&(xe=new $d,I[J]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(J){let xe=I[J];return xe===void 0&&(xe=new $d,I[J]=xe),xe.getGripSpace()},this.getHand=function(J){let xe=I[J];return xe===void 0&&(xe=new $d,I[J]=xe),xe.getHandSpace()};function B(J){const xe=L.indexOf(J.inputSource);if(xe===-1)return;const pe=I[xe];pe!==void 0&&(pe.update(J.inputSource,J.frame,p||c),pe.dispatchEvent({type:J.type,data:J.inputSource}))}function ie(){a.removeEventListener("select",B),a.removeEventListener("selectstart",B),a.removeEventListener("selectend",B),a.removeEventListener("squeeze",B),a.removeEventListener("squeezestart",B),a.removeEventListener("squeezeend",B),a.removeEventListener("end",ie),a.removeEventListener("inputsourceschange",X);for(let J=0;J<I.length;J++){const xe=L[J];xe!==null&&(L[J]=null,I[J].disconnect(xe))}fe=null,ne=null,b.reset();for(const J in y)delete y[J];e.setRenderTarget(R),S=null,g=null,v=null,a=null,A=null,Ve.stop(),s.isPresenting=!1,e.setPixelRatio(T),e.setSize(k.width,k.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){l=J,s.isPresenting===!0&&ut("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){f=J,s.isPresenting===!0&&ut("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return p||c},this.setReferenceSpace=function(J){p=J},this.getBaseLayer=function(){return g!==null?g:S},this.getBinding=function(){return v===null&&E&&(v=new XRWebGLBinding(a,t)),v},this.getFrame=function(){return M},this.getSession=function(){return a},this.setSession=async function(J){if(a=J,a!==null){if(R=e.getRenderTarget(),a.addEventListener("select",B),a.addEventListener("selectstart",B),a.addEventListener("selectend",B),a.addEventListener("squeeze",B),a.addEventListener("squeezestart",B),a.addEventListener("squeezeend",B),a.addEventListener("end",ie),a.addEventListener("inputsourceschange",X),P.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(k),E&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Fe=null,qe=null;P.depth&&(qe=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=P.stencil?Ss:_r,Fe=P.stencil?Po:Yi);const Ae={colorFormat:t.RGBA8,depthFormat:qe,scaleFactor:l};v=this.getBinding(),g=v.createProjectionLayer(Ae),a.updateRenderState({layers:[g]}),e.setPixelRatio(1),e.setSize(g.textureWidth,g.textureHeight,!1),A=new $i(g.textureWidth,g.textureHeight,{format:Fi,type:yi,depthTexture:new Ta(g.textureWidth,g.textureHeight,Fe,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1})}else{const pe={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:l};S=new XRWebGLLayer(a,t,pe),a.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),A=new $i(S.framebufferWidth,S.framebufferHeight,{format:Fi,type:yi,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(h),p=null,c=await a.requestReferenceSpace(f),Ve.setContext(a),Ve.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function X(J){for(let xe=0;xe<J.removed.length;xe++){const pe=J.removed[xe],Fe=L.indexOf(pe);Fe>=0&&(L[Fe]=null,I[Fe].disconnect(pe))}for(let xe=0;xe<J.added.length;xe++){const pe=J.added[xe];let Fe=L.indexOf(pe);if(Fe===-1){for(let Ae=0;Ae<I.length;Ae++)if(Ae>=L.length){L.push(pe),Fe=Ae;break}else if(L[Ae]===null){L[Ae]=pe,Fe=Ae;break}if(Fe===-1)break}const qe=I[Fe];qe&&qe.connect(pe)}}const W=new te,le=new te;function q(J,xe,pe){W.setFromMatrixPosition(xe.matrixWorld),le.setFromMatrixPosition(pe.matrixWorld);const Fe=W.distanceTo(le),qe=xe.projectionMatrix.elements,Ae=pe.projectionMatrix.elements,at=qe[14]/(qe[10]-1),tt=qe[14]/(qe[10]+1),dt=(qe[9]+1)/qe[5],ot=(qe[9]-1)/qe[5],Ce=(qe[8]-1)/qe[0],mt=(Ae[8]+1)/Ae[0],_t=at*Ce,Et=at*mt,Rt=Fe/(-Ce+mt),yt=Rt*-Ce;if(xe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(yt),J.translateZ(Rt),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),qe[10]===-1)J.projectionMatrix.copy(xe.projectionMatrix),J.projectionMatrixInverse.copy(xe.projectionMatrixInverse);else{const Nt=at+Rt,K=tt+Rt,yn=_t-yt,Ut=Et+(Fe-yt),F=dt*tt/K*Nt,w=ot*tt/K*Nt;J.projectionMatrix.makePerspective(yn,Ut,F,w,Nt,K),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function D(J,xe){xe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(xe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(a===null)return;let xe=J.near,pe=J.far;b.texture!==null&&(b.depthNear>0&&(xe=b.depthNear),b.depthFar>0&&(pe=b.depthFar)),Z.near=z.near=U.near=xe,Z.far=z.far=U.far=pe,(fe!==Z.near||ne!==Z.far)&&(a.updateRenderState({depthNear:Z.near,depthFar:Z.far}),fe=Z.near,ne=Z.far),Z.layers.mask=J.layers.mask|6,U.layers.mask=Z.layers.mask&-5,z.layers.mask=Z.layers.mask&-3;const Fe=J.parent,qe=Z.cameras;D(Z,Fe);for(let Ae=0;Ae<qe.length;Ae++)D(qe[Ae],Fe);qe.length===2?q(Z,U,z):Z.projectionMatrix.copy(U.projectionMatrix),Y(J,Z,Fe)};function Y(J,xe,pe){pe===null?J.matrix.copy(xe.matrixWorld):(J.matrix.copy(pe.matrixWorld),J.matrix.invert(),J.matrix.multiply(xe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(xe.projectionMatrix),J.projectionMatrixInverse.copy(xe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=dh*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return Z},this.getFoveation=function(){if(!(g===null&&S===null))return h},this.setFoveation=function(J){h=J,g!==null&&(g.fixedFoveation=J),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=J)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(Z)},this.getCameraTexture=function(J){return y[J]};let Se=null;function Re(J,xe){if(x=xe.getViewerPose(p||c),M=xe,x!==null){const pe=x.views;S!==null&&(e.setRenderTargetFramebuffer(A,S.framebuffer),e.setRenderTarget(A));let Fe=!1;pe.length!==Z.cameras.length&&(Z.cameras.length=0,Fe=!0);for(let tt=0;tt<pe.length;tt++){const dt=pe[tt];let ot=null;if(S!==null)ot=S.getViewport(dt);else{const mt=v.getViewSubImage(g,dt);ot=mt.viewport,tt===0&&(e.setRenderTargetTextures(A,mt.colorTexture,mt.depthStencilTexture),e.setRenderTarget(A))}let Ce=j[tt];Ce===void 0&&(Ce=new li,Ce.layers.enable(tt),Ce.viewport=new rn,j[tt]=Ce),Ce.matrix.fromArray(dt.transform.matrix),Ce.matrix.decompose(Ce.position,Ce.quaternion,Ce.scale),Ce.projectionMatrix.fromArray(dt.projectionMatrix),Ce.projectionMatrixInverse.copy(Ce.projectionMatrix).invert(),Ce.viewport.set(ot.x,ot.y,ot.width,ot.height),tt===0&&(Z.matrix.copy(Ce.matrix),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)),Fe===!0&&Z.cameras.push(Ce)}const qe=a.enabledFeatures;if(qe&&qe.includes("depth-sensing")&&a.depthUsage=="gpu-optimized"&&E){v=s.getBinding();const tt=v.getDepthInformation(pe[0]);tt&&tt.isValid&&tt.texture&&b.init(tt,a.renderState)}if(qe&&qe.includes("camera-access")&&E){e.state.unbindTexture(),v=s.getBinding();for(let tt=0;tt<pe.length;tt++){const dt=pe[tt].camera;if(dt){let ot=y[dt];ot||(ot=new Xg,y[dt]=ot);const Ce=v.getCameraImage(dt);ot.sourceTexture=Ce}}}}for(let pe=0;pe<I.length;pe++){const Fe=L[pe],qe=I[pe];Fe!==null&&qe!==void 0&&qe.update(Fe,xe,p||c)}Se&&Se(J,xe),xe.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:xe}),M=null}const Ve=new Kg;Ve.setAnimationLoop(Re),this.setAnimationLoop=function(J){Se=J},this.dispose=function(){}}}const RA=new sn,iv=new vt;iv.set(-1,0,0,0,1,0,0,0,1);function NA(i,e){function t(b,y){b.matrixAutoUpdate===!0&&b.updateMatrix(),y.value.copy(b.matrix)}function s(b,y){y.color.getRGB(b.fogColor.value,qg(i)),y.isFog?(b.fogNear.value=y.near,b.fogFar.value=y.far):y.isFogExp2&&(b.fogDensity.value=y.density)}function a(b,y,P,R,A){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?l(b,y):y.isMeshLambertMaterial?(l(b,y),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(l(b,y),v(b,y)):y.isMeshPhongMaterial?(l(b,y),x(b,y),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(l(b,y),g(b,y),y.isMeshPhysicalMaterial&&S(b,y,A)):y.isMeshMatcapMaterial?(l(b,y),M(b,y)):y.isMeshDepthMaterial?l(b,y):y.isMeshDistanceMaterial?(l(b,y),E(b,y)):y.isMeshNormalMaterial?l(b,y):y.isLineBasicMaterial?(c(b,y),y.isLineDashedMaterial&&f(b,y)):y.isPointsMaterial?h(b,y,P,R):y.isSpriteMaterial?p(b,y):y.isShadowMaterial?(b.color.value.copy(y.color),b.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(b,y){b.opacity.value=y.opacity,y.color&&b.diffuse.value.copy(y.color),y.emissive&&b.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(b.map.value=y.map,t(y.map,b.mapTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,t(y.alphaMap,b.alphaMapTransform)),y.bumpMap&&(b.bumpMap.value=y.bumpMap,t(y.bumpMap,b.bumpMapTransform),b.bumpScale.value=y.bumpScale,y.side===ti&&(b.bumpScale.value*=-1)),y.normalMap&&(b.normalMap.value=y.normalMap,t(y.normalMap,b.normalMapTransform),b.normalScale.value.copy(y.normalScale),y.side===ti&&b.normalScale.value.negate()),y.displacementMap&&(b.displacementMap.value=y.displacementMap,t(y.displacementMap,b.displacementMapTransform),b.displacementScale.value=y.displacementScale,b.displacementBias.value=y.displacementBias),y.emissiveMap&&(b.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,b.emissiveMapTransform)),y.specularMap&&(b.specularMap.value=y.specularMap,t(y.specularMap,b.specularMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest);const P=e.get(y),R=P.envMap,A=P.envMapRotation;R&&(b.envMap.value=R,b.envMapRotation.value.setFromMatrix4(RA.makeRotationFromEuler(A)).transpose(),R.isCubeTexture&&R.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(iv),b.reflectivity.value=y.reflectivity,b.ior.value=y.ior,b.refractionRatio.value=y.refractionRatio),y.lightMap&&(b.lightMap.value=y.lightMap,b.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,b.lightMapTransform)),y.aoMap&&(b.aoMap.value=y.aoMap,b.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,b.aoMapTransform))}function c(b,y){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,y.map&&(b.map.value=y.map,t(y.map,b.mapTransform))}function f(b,y){b.dashSize.value=y.dashSize,b.totalSize.value=y.dashSize+y.gapSize,b.scale.value=y.scale}function h(b,y,P,R){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,b.size.value=y.size*P,b.scale.value=R*.5,y.map&&(b.map.value=y.map,t(y.map,b.uvTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,t(y.alphaMap,b.alphaMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest)}function p(b,y){b.diffuse.value.copy(y.color),b.opacity.value=y.opacity,b.rotation.value=y.rotation,y.map&&(b.map.value=y.map,t(y.map,b.mapTransform)),y.alphaMap&&(b.alphaMap.value=y.alphaMap,t(y.alphaMap,b.alphaMapTransform)),y.alphaTest>0&&(b.alphaTest.value=y.alphaTest)}function x(b,y){b.specular.value.copy(y.specular),b.shininess.value=Math.max(y.shininess,1e-4)}function v(b,y){y.gradientMap&&(b.gradientMap.value=y.gradientMap)}function g(b,y){b.metalness.value=y.metalness,y.metalnessMap&&(b.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,b.metalnessMapTransform)),b.roughness.value=y.roughness,y.roughnessMap&&(b.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,b.roughnessMapTransform)),y.envMap&&(b.envMapIntensity.value=y.envMapIntensity)}function S(b,y,P){b.ior.value=y.ior,y.sheen>0&&(b.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),b.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(b.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,b.sheenColorMapTransform)),y.sheenRoughnessMap&&(b.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,b.sheenRoughnessMapTransform))),y.clearcoat>0&&(b.clearcoat.value=y.clearcoat,b.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(b.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,b.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(b.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===ti&&b.clearcoatNormalScale.value.negate())),y.dispersion>0&&(b.dispersion.value=y.dispersion),y.iridescence>0&&(b.iridescence.value=y.iridescence,b.iridescenceIOR.value=y.iridescenceIOR,b.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],b.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(b.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,b.iridescenceMapTransform)),y.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),y.transmission>0&&(b.transmission.value=y.transmission,b.transmissionSamplerMap.value=P.texture,b.transmissionSamplerSize.value.set(P.width,P.height),y.transmissionMap&&(b.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,b.transmissionMapTransform)),b.thickness.value=y.thickness,y.thicknessMap&&(b.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=y.attenuationDistance,b.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(b.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(b.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=y.specularIntensity,b.specularColor.value.copy(y.specularColor),y.specularColorMap&&(b.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,b.specularColorMapTransform)),y.specularIntensityMap&&(b.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,b.specularIntensityMapTransform))}function M(b,y){y.matcap&&(b.matcap.value=y.matcap)}function E(b,y){const P=e.get(y).light;b.referencePosition.value.setFromMatrixPosition(P.matrixWorld),b.nearDistance.value=P.shadow.camera.near,b.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:a}}function PA(i,e,t,s){let a={},l={},c=[];const f=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function h(A,I){const L=I.program;s.uniformBlockBinding(A,L)}function p(A,I){let L=a[A.id];L===void 0&&(b(A),L=x(A),a[A.id]=L,A.addEventListener("dispose",P));const k=I.program;s.updateUBOMapping(A,k);const T=e.render.frame;l[A.id]!==T&&(g(A),l[A.id]=T)}function x(A){const I=v();A.__bindingPointIndex=I;const L=i.createBuffer(),k=A.__size,T=A.usage;return i.bindBuffer(i.UNIFORM_BUFFER,L),i.bufferData(i.UNIFORM_BUFFER,k,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,I,L),L}function v(){for(let A=0;A<f;A++)if(c.indexOf(A)===-1)return c.push(A),A;return It("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function g(A){const I=a[A.id],L=A.uniforms,k=A.__cache;i.bindBuffer(i.UNIFORM_BUFFER,I);for(let T=0,U=L.length;T<U;T++){const z=L[T];if(Array.isArray(z))for(let j=0,Z=z.length;j<Z;j++)S(z[j],T,j,k);else S(z,T,0,k)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function S(A,I,L,k){if(E(A,I,L,k)===!0){const T=A.__offset,U=A.value;if(Array.isArray(U)){let z=0;for(let j=0;j<U.length;j++){const Z=U[j],fe=y(Z);M(Z,A.__data,z),typeof Z!="number"&&typeof Z!="boolean"&&!Z.isMatrix3&&!ArrayBuffer.isView(Z)&&(z+=fe.storage/Float32Array.BYTES_PER_ELEMENT)}}else M(U,A.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,T,A.__data)}}function M(A,I,L){typeof A=="number"||typeof A=="boolean"?I[0]=A:A.isMatrix3?(I[0]=A.elements[0],I[1]=A.elements[1],I[2]=A.elements[2],I[3]=0,I[4]=A.elements[3],I[5]=A.elements[4],I[6]=A.elements[5],I[7]=0,I[8]=A.elements[6],I[9]=A.elements[7],I[10]=A.elements[8],I[11]=0):ArrayBuffer.isView(A)?I.set(new A.constructor(A.buffer,A.byteOffset,I.length)):A.toArray(I,L)}function E(A,I,L,k){const T=A.value,U=I+"_"+L;if(k[U]===void 0)return typeof T=="number"||typeof T=="boolean"?k[U]=T:ArrayBuffer.isView(T)?k[U]=T.slice():k[U]=T.clone(),!0;{const z=k[U];if(typeof T=="number"||typeof T=="boolean"){if(z!==T)return k[U]=T,!0}else{if(ArrayBuffer.isView(T))return!0;if(z.equals(T)===!1)return z.copy(T),!0}}return!1}function b(A){const I=A.uniforms;let L=0;const k=16;for(let U=0,z=I.length;U<z;U++){const j=Array.isArray(I[U])?I[U]:[I[U]];for(let Z=0,fe=j.length;Z<fe;Z++){const ne=j[Z],B=Array.isArray(ne.value)?ne.value:[ne.value];for(let ie=0,X=B.length;ie<X;ie++){const W=B[ie],le=y(W),q=L%k,D=q%le.boundary,Y=q+D;L+=D,Y!==0&&k-Y<le.storage&&(L+=k-Y),ne.__data=new Float32Array(le.storage/Float32Array.BYTES_PER_ELEMENT),ne.__offset=L,L+=le.storage}}}const T=L%k;return T>0&&(L+=k-T),A.__size=L,A.__cache={},this}function y(A){const I={boundary:0,storage:0};return typeof A=="number"||typeof A=="boolean"?(I.boundary=4,I.storage=4):A.isVector2?(I.boundary=8,I.storage=8):A.isVector3||A.isColor?(I.boundary=16,I.storage=12):A.isVector4?(I.boundary=16,I.storage=16):A.isMatrix3?(I.boundary=48,I.storage=48):A.isMatrix4?(I.boundary=64,I.storage=64):A.isTexture?ut("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(A)?(I.boundary=16,I.storage=A.byteLength):ut("WebGLRenderer: Unsupported uniform value type.",A),I}function P(A){const I=A.target;I.removeEventListener("dispose",P);const L=c.indexOf(I.__bindingPointIndex);c.splice(L,1),i.deleteBuffer(a[I.id]),delete a[I.id],delete l[I.id]}function R(){for(const A in a)i.deleteBuffer(a[A]);c=[],a={},l={}}return{bind:h,update:p,dispose:R}}const LA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Hi=null;function DA(){return Hi===null&&(Hi=new S1(LA,16,16,Cs,vr),Hi.name="DFG_LUT",Hi.minFilter=Fn,Hi.magFilter=Fn,Hi.wrapS=pr,Hi.wrapT=pr,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}class rv{constructor(e={}){const{canvas:t=e1(),context:s=null,depth:a=!0,stencil:l=!1,alpha:c=!1,antialias:f=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:p=!1,powerPreference:x="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:g=!1,outputBufferType:S=yi}=e;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=c;const E=S,b=new Set([Nh,Rh,Ch]),y=new Set([yi,Yi,No,Po,Th,Ah]),P=new Uint32Array(4),R=new Int32Array(4),A=new te;let I=null,L=null;const k=[],T=[];let U=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=qi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let j=!1,Z=null,fe=null,ne=null,B=null;this._outputColorSpace=_i;let ie=0,X=0,W=null,le=-1,q=null;const D=new rn,Y=new rn;let Se=null;const Re=new Mt(0);let Ve=0,J=t.width,xe=t.height,pe=1,Fe=null,qe=null;const Ae=new rn(0,0,J,xe),at=new rn(0,0,J,xe);let tt=!1;const dt=new jg;let ot=!1,Ce=!1;const mt=new sn,_t=new te,Et=new rn,Rt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let yt=!1;function Nt(){return W===null?pe:1}let K=s;function yn(N,Q){return t.getContext(N,Q)}try{const N={alpha:!0,depth:a,stencil:l,antialias:f,premultipliedAlpha:h,preserveDrawingBuffer:p,powerPreference:x,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Eh}`),t.addEventListener("webglcontextlost",Ht,!1),t.addEventListener("webglcontextrestored",kt,!1),t.addEventListener("webglcontextcreationerror",Cn,!1),K===null){const Q="webgl2";if(K=yn(Q,N),K===null)throw yn(Q)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}}catch(N){throw It("WebGLRenderer: "+N.message),N}let Ut,F,w,ee,ce,he,Ee,Ie,me,ve,ke,Qe,Oe,De,rt,st,ft,H,Le,ge,Ue,Be,_e;function Ke(){Ut=new Dw(K),Ut.init(),Ue=new EA(K,Ut),F=new ww(K,Ut,e,Ue),w=new SA(K,Ut),F.reversedDepthBuffer&&g&&w.buffers.depth.setReversed(!0),fe=K.createFramebuffer(),ne=K.createFramebuffer(),B=K.createFramebuffer(),ee=new Fw(K),ce=new lA,he=new MA(K,Ut,w,ce,F,Ue,ee),Ee=new Lw(z),Ie=new z1(K),Be=new Mw(K,Ie),me=new Iw(K,Ie,ee,Be),ve=new Ow(K,me,Ie,Be,ee),H=new kw(K,F,he),rt=new Tw(ce),ke=new oA(z,Ee,Ut,F,Be,rt),Qe=new NA(z,ce),Oe=new uA,De=new xA(Ut),ft=new Sw(z,Ee,w,ve,M,h),st=new bA(z,ve,F),_e=new PA(K,ee,F,w),Le=new Ew(K,Ut,ee),ge=new Uw(K,Ut,ee),ee.programs=ke.programs,z.capabilities=F,z.extensions=Ut,z.properties=ce,z.renderLists=Oe,z.shadowMap=st,z.state=w,z.info=ee}Ke(),E!==yi&&(U=new zw(E,t.width,t.height,f,a,l));const $e=new CA(z,K);this.xr=$e,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const N=Ut.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){const N=Ut.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(N){N!==void 0&&(pe=N,this.setSize(J,xe,!1))},this.getSize=function(N){return N.set(J,xe)},this.setSize=function(N,Q,ue=!0){if($e.isPresenting){ut("WebGLRenderer: Can't change size while VR device is presenting.");return}J=N,xe=Q,t.width=Math.floor(N*pe),t.height=Math.floor(Q*pe),ue===!0&&(t.style.width=N+"px",t.style.height=Q+"px"),U!==null&&U.setSize(t.width,t.height),this.setViewport(0,0,N,Q)},this.getDrawingBufferSize=function(N){return N.set(J*pe,xe*pe).floor()},this.setDrawingBufferSize=function(N,Q,ue){J=N,xe=Q,pe=ue,t.width=Math.floor(N*ue),t.height=Math.floor(Q*ue),this.setViewport(0,0,N,Q)},this.setEffects=function(N){if(E===yi){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(N){for(let Q=0;Q<N.length;Q++)if(N[Q].isOutputPass===!0){ut("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(N||[])},this.getCurrentViewport=function(N){return N.copy(D)},this.getViewport=function(N){return N.copy(Ae)},this.setViewport=function(N,Q,ue,ae){N.isVector4?Ae.set(N.x,N.y,N.z,N.w):Ae.set(N,Q,ue,ae),w.viewport(D.copy(Ae).multiplyScalar(pe).round())},this.getScissor=function(N){return N.copy(at)},this.setScissor=function(N,Q,ue,ae){N.isVector4?at.set(N.x,N.y,N.z,N.w):at.set(N,Q,ue,ae),w.scissor(Y.copy(at).multiplyScalar(pe).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(N){w.setScissorTest(tt=N)},this.setOpaqueSort=function(N){Fe=N},this.setTransparentSort=function(N){qe=N},this.getClearColor=function(N){return N.copy(ft.getClearColor())},this.setClearColor=function(){ft.setClearColor(...arguments)},this.getClearAlpha=function(){return ft.getClearAlpha()},this.setClearAlpha=function(){ft.setClearAlpha(...arguments)},this.clear=function(N=!0,Q=!0,ue=!0){let ae=0;if(N){let se=!1;if(W!==null){const Pe=W.texture.format;se=b.has(Pe)}if(se){const Pe=W.texture.type,We=y.has(Pe),Ne=ft.getClearColor(),Ze=ft.getClearAlpha(),it=Ne.r,xt=Ne.g,gt=Ne.b;We?(P[0]=it,P[1]=xt,P[2]=gt,P[3]=Ze,K.clearBufferuiv(K.COLOR,0,P)):(R[0]=it,R[1]=xt,R[2]=gt,R[3]=Ze,K.clearBufferiv(K.COLOR,0,R))}else ae|=K.COLOR_BUFFER_BIT}Q&&(ae|=K.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ue&&(ae|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&K.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(N){N.setRenderer(this),Z=N},this.dispose=function(){t.removeEventListener("webglcontextlost",Ht,!1),t.removeEventListener("webglcontextrestored",kt,!1),t.removeEventListener("webglcontextcreationerror",Cn,!1),ft.dispose(),Oe.dispose(),De.dispose(),ce.dispose(),Ee.dispose(),ve.dispose(),Be.dispose(),_e.dispose(),ke.dispose(),$e.dispose(),$e.removeEventListener("sessionstart",Vo),$e.removeEventListener("sessionend",Ho),zn.stop()};function Ht(N){N.preventDefault(),Y0("WebGLRenderer: Context Lost."),j=!0}function kt(){Y0("WebGLRenderer: Context Restored."),j=!1;const N=ee.autoReset,Q=st.enabled,ue=st.autoUpdate,ae=st.needsUpdate,se=st.type;Ke(),ee.autoReset=N,st.enabled=Q,st.autoUpdate=ue,st.needsUpdate=ae,st.type=se}function Cn(N){It("WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function di(N){const Q=N.target;Q.removeEventListener("dispose",di),Yr(Q)}function Yr(N){Is(N),ce.remove(N)}function Is(N){const Q=ce.get(N).programs;Q!==void 0&&(Q.forEach(function(ue){ke.releaseProgram(ue)}),N.isShaderMaterial&&ke.releaseShaderCache(N))}this.renderBufferDirect=function(N,Q,ue,ae,se,Pe){Q===null&&(Q=Rt);const We=se.isMesh&&se.matrixWorld.determinantAffine()<0,Ne=Qt(N,Q,ue,ae,se);w.setMaterial(ae,We);let Ze=ue.index,it=1;if(ae.wireframe===!0){if(Ze=me.getWireframeAttribute(ue),Ze===void 0)return;it=2}const xt=ue.drawRange,gt=ue.attributes.position;let et=xt.start*it,Pt=(xt.start+xt.count)*it;Pe!==null&&(et=Math.max(et,Pe.start*it),Pt=Math.min(Pt,(Pe.start+Pe.count)*it)),Ze!==null?(et=Math.max(et,0),Pt=Math.min(Pt,Ze.count)):gt!=null&&(et=Math.max(et,0),Pt=Math.min(Pt,gt.count));const Gt=Pt-et;if(Gt<0||Gt===1/0)return;Be.setup(se,ae,Ne,ue,Ze);let Zt,Bt=Le;if(Ze!==null&&(Zt=Ie.get(Ze),Bt=ge,Bt.setIndex(Zt)),se.isMesh)ae.wireframe===!0?(w.setLineWidth(ae.wireframeLinewidth*Nt()),Bt.setMode(K.LINES)):Bt.setMode(K.TRIANGLES);else if(se.isLine){let ln=ae.linewidth;ln===void 0&&(ln=1),w.setLineWidth(ln*Nt()),se.isLineSegments?Bt.setMode(K.LINES):se.isLineLoop?Bt.setMode(K.LINE_LOOP):Bt.setMode(K.LINE_STRIP)}else se.isPoints?Bt.setMode(K.POINTS):se.isSprite&&Bt.setMode(K.TRIANGLES);if(se.isBatchedMesh)if(Ut.get("WEBGL_multi_draw"))Bt.renderMultiDraw(se._multiDrawStarts,se._multiDrawCounts,se._multiDrawCount);else{const ln=se._multiDrawStarts,He=se._multiDrawCounts,bn=se._multiDrawCount,St=Ze?Ie.get(Ze).bytesPerElement:1,Wn=ce.get(ae).currentProgram.getUniforms();for(let Xn=0;Xn<bn;Xn++)Wn.setValue(K,"_gl_DrawID",Xn),Bt.render(ln[Xn]/St,He[Xn])}else if(se.isInstancedMesh)Bt.renderInstances(et,Gt,se.count);else if(ue.isInstancedBufferGeometry){const ln=ue._maxInstanceCount!==void 0?ue._maxInstanceCount:1/0,He=Math.min(ue.instanceCount,ln);Bt.renderInstances(et,Gt,He)}else Bt.render(et,Gt)};function Kr(N,Q,ue){N.transparent===!0&&N.side===fr&&N.forceSinglePass===!1?(N.side=ti,N.needsUpdate=!0,Qr(N,Q,ue),N.side=qr,N.needsUpdate=!0,Qr(N,Q,ue),N.side=fr):Qr(N,Q,ue)}this.compile=function(N,Q,ue=null){ue===null&&(ue=N),L=De.get(ue),L.init(Q),T.push(L),ue.traverseVisible(function(se){se.isLight&&se.layers.test(Q.layers)&&(L.pushLight(se),se.castShadow&&L.pushShadow(se))}),N!==ue&&N.traverseVisible(function(se){se.isLight&&se.layers.test(Q.layers)&&(L.pushLight(se),se.castShadow&&L.pushShadow(se))}),L.setupLights();const ae=new Set;return N.traverse(function(se){if(!(se.isMesh||se.isPoints||se.isLine||se.isSprite))return;const Pe=se.material;if(Pe)if(Array.isArray(Pe))for(let We=0;We<Pe.length;We++){const Ne=Pe[We];Kr(Ne,ue,se),ae.add(Ne)}else Kr(Pe,ue,se),ae.add(Pe)}),L=T.pop(),ae},this.compileAsync=function(N,Q,ue=null){const ae=this.compile(N,Q,ue);return new Promise(se=>{function Pe(){if(ae.forEach(function(We){ce.get(We).currentProgram.isReady()&&ae.delete(We)}),ae.size===0){se(N);return}setTimeout(Pe,10)}Ut.get("KHR_parallel_shader_compile")!==null?Pe():setTimeout(Pe,10)})};let Zr=null;function Kc(N){Zr&&Zr(N)}function Vo(){zn.stop()}function Ho(){zn.start()}const zn=new Kg;zn.setAnimationLoop(Kc),typeof self<"u"&&zn.setContext(self),this.setAnimationLoop=function(N){Zr=N,$e.setAnimationLoop(N),N===null?zn.stop():zn.start()},$e.addEventListener("sessionstart",Vo),$e.addEventListener("sessionend",Ho),this.render=function(N,Q){if(Q!==void 0&&Q.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;Z!==null&&Z.renderStart(N,Q);const ue=$e.enabled===!0&&$e.isPresenting===!0,ae=U!==null&&(W===null||ue)&&U.begin(z,W);if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Q.parent===null&&Q.matrixWorldAutoUpdate===!0&&Q.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(Q),Q=$e.getCamera()),N.isScene===!0&&N.onBeforeRender(z,N,Q,W),L=De.get(N,T.length),L.init(Q),L.state.textureUnits=he.getTextureUnits(),T.push(L),mt.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),dt.setFromProjectionMatrix(mt,Xi,Q.reversedDepth),Ce=this.localClippingEnabled,ot=rt.init(this.clippingPlanes,Ce),I=Oe.get(N,k.length),I.init(),k.push(I),$e.enabled===!0&&$e.isPresenting===!0){const We=z.xr.getDepthSensingMesh();We!==null&&Us(We,Q,-1/0,z.sortObjects)}Us(N,Q,0,z.sortObjects),I.finish(),z.sortObjects===!0&&I.sort(Fe,qe,Q.reversedDepth),yt=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,yt&&ft.addToRenderList(I,N),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),ot===!0&&rt.beginShadows();const se=L.state.shadowsArray;if(st.render(se,N,Q),ot===!0&&rt.endShadows(),(ae&&U.hasRenderPass())===!1){const We=I.opaque,Ne=I.transmissive;if(L.setupLights(),Q.isArrayCamera){const Ze=Q.cameras;if(Ne.length>0)for(let it=0,xt=Ze.length;it<xt;it++){const gt=Ze[it];Go(We,Ne,N,gt)}yt&&ft.render(N);for(let it=0,xt=Ze.length;it<xt;it++){const gt=Ze[it];Da(I,N,gt,gt.viewport)}}else Ne.length>0&&Go(We,Ne,N,Q),yt&&ft.render(N),Da(I,N,Q)}W!==null&&X===0&&(he.updateMultisampleRenderTarget(W),he.updateRenderTargetMipmap(W)),ae&&U.end(z),N.isScene===!0&&N.onAfterRender(z,N,Q),Be.resetDefaultState(),le=-1,q=null,T.pop(),T.length>0?(L=T[T.length-1],he.setTextureUnits(L.state.textureUnits),ot===!0&&rt.setGlobalState(z.clippingPlanes,L.state.camera)):L=null,k.pop(),k.length>0?I=k[k.length-1]:I=null,Z!==null&&Z.renderEnd()};function Us(N,Q,ue,ae){if(N.visible===!1)return;if(N.layers.test(Q.layers)){if(N.isGroup)ue=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(Q);else if(N.isLightProbeGrid)L.pushLightProbeGrid(N);else if(N.isLight)L.pushLight(N),N.castShadow&&L.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||dt.intersectsSprite(N)){ae&&Et.setFromMatrixPosition(N.matrixWorld).applyMatrix4(mt);const We=ve.update(N),Ne=N.material;Ne.visible&&I.push(N,We,Ne,ue,Et.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||dt.intersectsObject(N))){const We=ve.update(N),Ne=N.material;if(ae&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),Et.copy(N.boundingSphere.center)):(We.boundingSphere===null&&We.computeBoundingSphere(),Et.copy(We.boundingSphere.center)),Et.applyMatrix4(N.matrixWorld).applyMatrix4(mt)),Array.isArray(Ne)){const Ze=We.groups;for(let it=0,xt=Ze.length;it<xt;it++){const gt=Ze[it],et=Ne[gt.materialIndex];et&&et.visible&&I.push(N,We,et,ue,Et.z,gt)}}else Ne.visible&&I.push(N,We,Ne,ue,Et.z,null)}}const Pe=N.children;for(let We=0,Ne=Pe.length;We<Ne;We++)Us(Pe[We],Q,ue,ae)}function Da(N,Q,ue,ae){const{opaque:se,transmissive:Pe,transparent:We}=N;L.setupLightsView(ue),ot===!0&&rt.setGlobalState(z.clippingPlanes,ue),ae&&w.viewport(D.copy(ae)),se.length>0&&Jr(se,Q,ue),Pe.length>0&&Jr(Pe,Q,ue),We.length>0&&Jr(We,Q,ue),w.buffers.depth.setTest(!0),w.buffers.depth.setMask(!0),w.buffers.color.setMask(!0),w.setPolygonOffset(!1)}function Go(N,Q,ue,ae){if((ue.isScene===!0?ue.overrideMaterial:null)!==null)return;if(L.state.transmissionRenderTarget[ae.id]===void 0){const et=Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float");L.state.transmissionRenderTarget[ae.id]=new $i(1,1,{generateMipmaps:!0,type:et?vr:yi,minFilter:bs,samples:Math.max(4,F.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:At.workingColorSpace})}const Pe=L.state.transmissionRenderTarget[ae.id],We=ae.viewport||D;Pe.setSize(We.z*z.transmissionResolutionScale,We.w*z.transmissionResolutionScale);const Ne=z.getRenderTarget(),Ze=z.getActiveCubeFace(),it=z.getActiveMipmapLevel();z.setRenderTarget(Pe),z.getClearColor(Re),Ve=z.getClearAlpha(),Ve<1&&z.setClearColor(16777215,.5),z.clear(),yt&&ft.render(ue);const xt=z.toneMapping;z.toneMapping=qi;const gt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),L.setupLightsView(ae),ot===!0&&rt.setGlobalState(z.clippingPlanes,ae),Jr(N,ue,ae),he.updateMultisampleRenderTarget(Pe),he.updateRenderTargetMipmap(Pe),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let Pt=0,Gt=Q.length;Pt<Gt;Pt++){const Zt=Q[Pt],{object:Bt,geometry:ln,material:He,group:bn}=Zt;if(He.side===fr&&Bt.layers.test(ae.layers)){const St=He.side;He.side=ti,He.needsUpdate=!0,Ia(Bt,ue,ae,ln,He,bn),He.side=St,He.needsUpdate=!0,et=!0}}et===!0&&(he.updateMultisampleRenderTarget(Pe),he.updateRenderTargetMipmap(Pe))}z.setRenderTarget(Ne,Ze,it),z.setClearColor(Re,Ve),gt!==void 0&&(ae.viewport=gt),z.toneMapping=xt}function Jr(N,Q,ue){const ae=Q.isScene===!0?Q.overrideMaterial:null;for(let se=0,Pe=N.length;se<Pe;se++){const We=N[se],{object:Ne,geometry:Ze,group:it}=We;let xt=We.material;xt.allowOverride===!0&&ae!==null&&(xt=ae),Ne.layers.test(ue.layers)&&Ia(Ne,Q,ue,Ze,xt,it)}}function Ia(N,Q,ue,ae,se,Pe){N.onBeforeRender(z,Q,ue,ae,se,Pe),N.modelViewMatrix.multiplyMatrices(ue.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),se.onBeforeRender(z,Q,ue,ae,N,Pe),se.transparent===!0&&se.side===fr&&se.forceSinglePass===!1?(se.side=ti,se.needsUpdate=!0,z.renderBufferDirect(ue,Q,ae,se,N,Pe),se.side=qr,se.needsUpdate=!0,z.renderBufferDirect(ue,Q,ae,se,N,Pe),se.side=fr):z.renderBufferDirect(ue,Q,ae,se,N,Pe),N.onAfterRender(z,Q,ue,ae,se,Pe)}function Qr(N,Q,ue){Q.isScene!==!0&&(Q=Rt);const ae=ce.get(N),se=L.state.lights,Pe=L.state.shadowsArray,We=se.state.version,Ne=ke.getParameters(N,se.state,Pe,Q,ue,L.state.lightProbeGridArray),Ze=ke.getProgramCacheKey(Ne);let it=ae.programs;ae.environment=N.isMeshStandardMaterial||N.isMeshLambertMaterial||N.isMeshPhongMaterial?Q.environment:null,ae.fog=Q.fog;const xt=N.isMeshStandardMaterial||N.isMeshLambertMaterial&&!N.envMap||N.isMeshPhongMaterial&&!N.envMap;ae.envMap=Ee.get(N.envMap||ae.environment,xt),ae.envMapRotation=ae.environment!==null&&N.envMap===null?Q.environmentRotation:N.envMapRotation,it===void 0&&(N.addEventListener("dispose",di),it=new Map,ae.programs=it);let gt=it.get(Ze);if(gt!==void 0){if(ae.currentProgram===gt&&ae.lightsStateVersion===We)return Wo(N,Ne),gt}else Ne.uniforms=ke.getUniforms(N),Z!==null&&N.isNodeMaterial&&Z.build(N,ue,Ne),N.onBeforeCompile(Ne,z),gt=ke.acquireProgram(Ne,Ze),it.set(Ze,gt),ae.uniforms=Ne.uniforms;const et=ae.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(et.clippingPlanes=rt.uniform),Wo(N,Ne),ae.needsLights=Fa(N),ae.lightsStateVersion=We,ae.needsLights&&(et.ambientLightColor.value=se.state.ambient,et.lightProbe.value=se.state.probe,et.directionalLights.value=se.state.directional,et.directionalLightShadows.value=se.state.directionalShadow,et.spotLights.value=se.state.spot,et.spotLightShadows.value=se.state.spotShadow,et.rectAreaLights.value=se.state.rectArea,et.ltc_1.value=se.state.rectAreaLTC1,et.ltc_2.value=se.state.rectAreaLTC2,et.pointLights.value=se.state.point,et.pointLightShadows.value=se.state.pointShadow,et.hemisphereLights.value=se.state.hemi,et.directionalShadowMatrix.value=se.state.directionalShadowMatrix,et.spotLightMatrix.value=se.state.spotLightMatrix,et.spotLightMap.value=se.state.spotLightMap,et.pointShadowMatrix.value=se.state.pointShadowMatrix),ae.lightProbeGrid=L.state.lightProbeGridArray.length>0,ae.currentProgram=gt,ae.uniformsList=null,gt}function Ua(N){if(N.uniformsList===null){const Q=N.currentProgram.getUniforms();N.uniformsList=Ac.seqWithValue(Q.seq,N.uniforms)}return N.uniformsList}function Wo(N,Q){const ue=ce.get(N);ue.outputColorSpace=Q.outputColorSpace,ue.batching=Q.batching,ue.batchingColor=Q.batchingColor,ue.instancing=Q.instancing,ue.instancingColor=Q.instancingColor,ue.instancingMorph=Q.instancingMorph,ue.skinning=Q.skinning,ue.morphTargets=Q.morphTargets,ue.morphNormals=Q.morphNormals,ue.morphColors=Q.morphColors,ue.morphTargetsCount=Q.morphTargetsCount,ue.numClippingPlanes=Q.numClippingPlanes,ue.numIntersection=Q.numClipIntersection,ue.vertexAlphas=Q.vertexAlphas,ue.vertexTangents=Q.vertexTangents,ue.toneMapping=Q.toneMapping}function Zc(N,Q){if(N.length===0)return null;if(N.length===1)return N[0].texture!==null?N[0]:null;A.setFromMatrixPosition(Q.matrixWorld);for(let ue=0,ae=N.length;ue<ae;ue++){const se=N[ue];if(se.texture!==null&&se.boundingBox.containsPoint(A))return se}return null}function Qt(N,Q,ue,ae,se){Q.isScene!==!0&&(Q=Rt),he.resetTextureUnits();const Pe=Q.fog,We=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?Q.environment:null,Ne=W===null?z.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:At.workingColorSpace,Ze=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,it=Ee.get(ae.envMap||We,Ze),xt=ae.vertexColors===!0&&!!ue.attributes.color&&ue.attributes.color.itemSize===4,gt=!!ue.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),et=!!ue.morphAttributes.position,Pt=!!ue.morphAttributes.normal,Gt=!!ue.morphAttributes.color;let Zt=qi;ae.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Zt=z.toneMapping);const Bt=ue.morphAttributes.position||ue.morphAttributes.normal||ue.morphAttributes.color,ln=Bt!==void 0?Bt.length:0,He=ce.get(ae),bn=L.state.lights;if(ot===!0&&(Ce===!0||N!==q)){const zt=N===q&&ae.id===le;rt.setState(ae,N,zt)}let St=!1;ae.version===He.__version?(He.needsLights&&He.lightsStateVersion!==bn.state.version||He.outputColorSpace!==Ne||se.isBatchedMesh&&He.batching===!1||!se.isBatchedMesh&&He.batching===!0||se.isBatchedMesh&&He.batchingColor===!0&&se.colorTexture===null||se.isBatchedMesh&&He.batchingColor===!1&&se.colorTexture!==null||se.isInstancedMesh&&He.instancing===!1||!se.isInstancedMesh&&He.instancing===!0||se.isSkinnedMesh&&He.skinning===!1||!se.isSkinnedMesh&&He.skinning===!0||se.isInstancedMesh&&He.instancingColor===!0&&se.instanceColor===null||se.isInstancedMesh&&He.instancingColor===!1&&se.instanceColor!==null||se.isInstancedMesh&&He.instancingMorph===!0&&se.morphTexture===null||se.isInstancedMesh&&He.instancingMorph===!1&&se.morphTexture!==null||He.envMap!==it||ae.fog===!0&&He.fog!==Pe||He.numClippingPlanes!==void 0&&(He.numClippingPlanes!==rt.numPlanes||He.numIntersection!==rt.numIntersection)||He.vertexAlphas!==xt||He.vertexTangents!==gt||He.morphTargets!==et||He.morphNormals!==Pt||He.morphColors!==Gt||He.toneMapping!==Zt||He.morphTargetsCount!==ln||!!He.lightProbeGrid!=L.state.lightProbeGridArray.length>0)&&(St=!0):(St=!0,He.__version=ae.version);let Wn=He.currentProgram;St===!0&&(Wn=Qr(ae,Q,se),Z&&ae.isNodeMaterial&&Z.onUpdateProgram(ae,Wn,He));let Xn=!1,wt=!1,Ji=!1;const Ot=Wn.getUniforms(),$t=He.uniforms;if(w.useProgram(Wn.program)&&(Xn=!0,wt=!0,Ji=!0),ae.id!==le&&(le=ae.id,wt=!0),He.needsLights){const zt=Zc(L.state.lightProbeGridArray,se);He.lightProbeGrid!==zt&&(He.lightProbeGrid=zt,wt=!0)}if(Xn||q!==N){w.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Ot.setValue(K,"projectionMatrix",N.projectionMatrix),Ot.setValue(K,"viewMatrix",N.matrixWorldInverse);const wi=Ot.map.cameraPosition;wi!==void 0&&wi.setValue(K,_t.setFromMatrixPosition(N.matrixWorld)),F.logarithmicDepthBuffer&&Ot.setValue(K,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&Ot.setValue(K,"isOrthographic",N.isOrthographicCamera===!0),q!==N&&(q=N,wt=!0,Ji=!0)}if(He.needsLights&&(bn.state.directionalShadowMap.length>0&&Ot.setValue(K,"directionalShadowMap",bn.state.directionalShadowMap,he),bn.state.spotShadowMap.length>0&&Ot.setValue(K,"spotShadowMap",bn.state.spotShadowMap,he),bn.state.pointShadowMap.length>0&&Ot.setValue(K,"pointShadowMap",bn.state.pointShadowMap,he)),se.isSkinnedMesh){Ot.setOptional(K,se,"bindMatrix"),Ot.setOptional(K,se,"bindMatrixInverse");const zt=se.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),Ot.setValue(K,"boneTexture",zt.boneTexture,he))}se.isBatchedMesh&&(Ot.setOptional(K,se,"batchingTexture"),Ot.setValue(K,"batchingTexture",se._matricesTexture,he),Ot.setOptional(K,se,"batchingIdTexture"),Ot.setValue(K,"batchingIdTexture",se._indirectTexture,he),Ot.setOptional(K,se,"batchingColorTexture"),se._colorsTexture!==null&&Ot.setValue(K,"batchingColorTexture",se._colorsTexture,he));const Ei=ue.morphAttributes;if((Ei.position!==void 0||Ei.normal!==void 0||Ei.color!==void 0)&&H.update(se,ue,Wn),(wt||He.receiveShadow!==se.receiveShadow)&&(He.receiveShadow=se.receiveShadow,Ot.setValue(K,"receiveShadow",se.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&Q.environment!==null&&($t.envMapIntensity.value=Q.environmentIntensity),$t.dfgLUT!==void 0&&($t.dfgLUT.value=DA()),wt){if(Ot.setValue(K,"toneMappingExposure",z.toneMappingExposure),He.needsLights&&Jc($t,Ji),Pe&&ae.fog===!0&&Qe.refreshFogUniforms($t,Pe),Qe.refreshMaterialUniforms($t,ae,pe,xe,L.state.transmissionRenderTarget[N.id]),He.needsLights&&He.lightProbeGrid){const zt=He.lightProbeGrid;$t.probesSH.value=zt.texture,$t.probesMin.value.copy(zt.boundingBox.min),$t.probesMax.value.copy(zt.boundingBox.max),$t.probesResolution.value.copy(zt.resolution)}Ac.upload(K,Ua(He),$t,he)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(Ac.upload(K,Ua(He),$t,he),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&Ot.setValue(K,"center",se.center),Ot.setValue(K,"modelViewMatrix",se.modelViewMatrix),Ot.setValue(K,"normalMatrix",se.normalMatrix),Ot.setValue(K,"modelMatrix",se.matrixWorld),ae.uniformsGroups!==void 0){const zt=ae.uniformsGroups;for(let wi=0,ki=zt.length;wi<ki;wi++){const es=zt[wi];_e.update(es,Wn),_e.bind(es,Wn)}}return Wn}function Jc(N,Q){N.ambientLightColor.needsUpdate=Q,N.lightProbe.needsUpdate=Q,N.directionalLights.needsUpdate=Q,N.directionalLightShadows.needsUpdate=Q,N.pointLights.needsUpdate=Q,N.pointLightShadows.needsUpdate=Q,N.spotLights.needsUpdate=Q,N.spotLightShadows.needsUpdate=Q,N.rectAreaLights.needsUpdate=Q,N.hemisphereLights.needsUpdate=Q}function Fa(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return X},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(N,Q,ue){const ae=ce.get(N);ae.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),ce.get(N.texture).__webglTexture=Q,ce.get(N.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:ue,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,Q){const ue=ce.get(N);ue.__webglFramebuffer=Q,ue.__useDefaultFramebuffer=Q===void 0},this.setRenderTarget=function(N,Q=0,ue=0){W=N,ie=Q,X=ue;let ae=null,se=!1,Pe=!1;if(N){const Ne=ce.get(N);if(Ne.__useDefaultFramebuffer!==void 0){w.bindFramebuffer(K.FRAMEBUFFER,Ne.__webglFramebuffer),D.copy(N.viewport),Y.copy(N.scissor),Se=N.scissorTest,w.viewport(D),w.scissor(Y),w.setScissorTest(Se),le=-1;return}else if(Ne.__webglFramebuffer===void 0)he.setupRenderTarget(N);else if(Ne.__hasExternalTextures)he.rebindTextures(N,ce.get(N.texture).__webglTexture,ce.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){const xt=N.depthTexture;if(Ne.__boundDepthTexture!==xt){if(xt!==null&&ce.has(xt)&&(N.width!==xt.image.width||N.height!==xt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");he.setupDepthRenderbuffer(N)}}const Ze=N.texture;(Ze.isData3DTexture||Ze.isDataArrayTexture||Ze.isCompressedArrayTexture)&&(Pe=!0);const it=ce.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(it[Q])?ae=it[Q][ue]:ae=it[Q],se=!0):N.samples>0&&he.useMultisampledRTT(N)===!1?ae=ce.get(N).__webglMultisampledFramebuffer:Array.isArray(it)?ae=it[ue]:ae=it,D.copy(N.viewport),Y.copy(N.scissor),Se=N.scissorTest}else D.copy(Ae).multiplyScalar(pe).floor(),Y.copy(at).multiplyScalar(pe).floor(),Se=tt;if(ue!==0&&(ae=fe),w.bindFramebuffer(K.FRAMEBUFFER,ae)&&w.drawBuffers(N,ae),w.viewport(D),w.scissor(Y),w.setScissorTest(Se),se){const Ne=ce.get(N.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+Q,Ne.__webglTexture,ue)}else if(Pe){const Ne=Q;for(let Ze=0;Ze<N.textures.length;Ze++){const it=ce.get(N.textures[Ze]);K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0+Ze,it.__webglTexture,ue,Ne)}}else if(N!==null&&ue!==0){const Ne=ce.get(N.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ne.__webglTexture,ue)}le=-1},this.readRenderTargetPixels=function(N,Q,ue,ae,se,Pe,We,Ne=0){if(!(N&&N.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=ce.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&We!==void 0&&(Ze=Ze[We]),Ze){w.bindFramebuffer(K.FRAMEBUFFER,Ze);try{const it=N.textures[Ne],xt=it.format,gt=it.type;if(N.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ne),!F.textureFormatReadable(xt)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!F.textureTypeReadable(gt)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Q>=0&&Q<=N.width-ae&&ue>=0&&ue<=N.height-se&&K.readPixels(Q,ue,ae,se,Ue.convert(xt),Ue.convert(gt),Pe)}finally{const it=W!==null?ce.get(W).__webglFramebuffer:null;w.bindFramebuffer(K.FRAMEBUFFER,it)}}},this.readRenderTargetPixelsAsync=async function(N,Q,ue,ae,se,Pe,We,Ne=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=ce.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&We!==void 0&&(Ze=Ze[We]),Ze)if(Q>=0&&Q<=N.width-ae&&ue>=0&&ue<=N.height-se){w.bindFramebuffer(K.FRAMEBUFFER,Ze);const it=N.textures[Ne],xt=it.format,gt=it.type;if(N.textures.length>1&&K.readBuffer(K.COLOR_ATTACHMENT0+Ne),!F.textureFormatReadable(xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!F.textureTypeReadable(gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const et=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,et),K.bufferData(K.PIXEL_PACK_BUFFER,Pe.byteLength,K.STREAM_READ),K.readPixels(Q,ue,ae,se,Ue.convert(xt),Ue.convert(gt),0);const Pt=W!==null?ce.get(W).__webglFramebuffer:null;w.bindFramebuffer(K.FRAMEBUFFER,Pt);const Gt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await t1(K,Gt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,et),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Pe),K.deleteBuffer(et),K.deleteSync(Gt),Pe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,Q=null,ue=0){const ae=Math.pow(2,-ue),se=Math.floor(N.image.width*ae),Pe=Math.floor(N.image.height*ae),We=Q!==null?Q.x:0,Ne=Q!==null?Q.y:0;he.setTexture2D(N,0),K.copyTexSubImage2D(K.TEXTURE_2D,ue,0,0,We,Ne,se,Pe),w.unbindTexture()},this.copyTextureToTexture=function(N,Q,ue=null,ae=null,se=0,Pe=0){let We,Ne,Ze,it,xt,gt,et,Pt,Gt;const Zt=N.isCompressedTexture?N.mipmaps[Pe]:N.image;if(ue!==null)We=ue.max.x-ue.min.x,Ne=ue.max.y-ue.min.y,Ze=ue.isBox3?ue.max.z-ue.min.z:1,it=ue.min.x,xt=ue.min.y,gt=ue.isBox3?ue.min.z:0;else{const $t=Math.pow(2,-se);We=Math.floor(Zt.width*$t),Ne=Math.floor(Zt.height*$t),N.isDataArrayTexture?Ze=Zt.depth:N.isData3DTexture?Ze=Math.floor(Zt.depth*$t):Ze=1,it=0,xt=0,gt=0}ae!==null?(et=ae.x,Pt=ae.y,Gt=ae.z):(et=0,Pt=0,Gt=0);const Bt=Ue.convert(Q.format),ln=Ue.convert(Q.type);let He;Q.isData3DTexture?(he.setTexture3D(Q,0),He=K.TEXTURE_3D):Q.isDataArrayTexture||Q.isCompressedArrayTexture?(he.setTexture2DArray(Q,0),He=K.TEXTURE_2D_ARRAY):(he.setTexture2D(Q,0),He=K.TEXTURE_2D),w.activeTexture(K.TEXTURE0),w.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,Q.flipY),w.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),w.pixelStorei(K.UNPACK_ALIGNMENT,Q.unpackAlignment);const bn=w.getParameter(K.UNPACK_ROW_LENGTH),St=w.getParameter(K.UNPACK_IMAGE_HEIGHT),Wn=w.getParameter(K.UNPACK_SKIP_PIXELS),Xn=w.getParameter(K.UNPACK_SKIP_ROWS),wt=w.getParameter(K.UNPACK_SKIP_IMAGES);w.pixelStorei(K.UNPACK_ROW_LENGTH,Zt.width),w.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Zt.height),w.pixelStorei(K.UNPACK_SKIP_PIXELS,it),w.pixelStorei(K.UNPACK_SKIP_ROWS,xt),w.pixelStorei(K.UNPACK_SKIP_IMAGES,gt);const Ji=N.isDataArrayTexture||N.isData3DTexture,Ot=Q.isDataArrayTexture||Q.isData3DTexture;if(N.isDepthTexture){const $t=ce.get(N),Ei=ce.get(Q),zt=ce.get($t.__renderTarget),wi=ce.get(Ei.__renderTarget);w.bindFramebuffer(K.READ_FRAMEBUFFER,zt.__webglFramebuffer),w.bindFramebuffer(K.DRAW_FRAMEBUFFER,wi.__webglFramebuffer);for(let ki=0;ki<Ze;ki++)Ji&&(K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ce.get(N).__webglTexture,se,gt+ki),K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,ce.get(Q).__webglTexture,Pe,Gt+ki)),K.blitFramebuffer(it,xt,We,Ne,et,Pt,We,Ne,K.DEPTH_BUFFER_BIT,K.NEAREST);w.bindFramebuffer(K.READ_FRAMEBUFFER,null),w.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else if(se!==0||N.isRenderTargetTexture||ce.has(N)){const $t=ce.get(N),Ei=ce.get(Q);w.bindFramebuffer(K.READ_FRAMEBUFFER,ne),w.bindFramebuffer(K.DRAW_FRAMEBUFFER,B);for(let zt=0;zt<Ze;zt++)Ji?K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,$t.__webglTexture,se,gt+zt):K.framebufferTexture2D(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,$t.__webglTexture,se),Ot?K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ei.__webglTexture,Pe,Gt+zt):K.framebufferTexture2D(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_2D,Ei.__webglTexture,Pe),se!==0?K.blitFramebuffer(it,xt,We,Ne,et,Pt,We,Ne,K.COLOR_BUFFER_BIT,K.NEAREST):Ot?K.copyTexSubImage3D(He,Pe,et,Pt,Gt+zt,it,xt,We,Ne):K.copyTexSubImage2D(He,Pe,et,Pt,it,xt,We,Ne);w.bindFramebuffer(K.READ_FRAMEBUFFER,null),w.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Ot?N.isDataTexture||N.isData3DTexture?K.texSubImage3D(He,Pe,et,Pt,Gt,We,Ne,Ze,Bt,ln,Zt.data):Q.isCompressedArrayTexture?K.compressedTexSubImage3D(He,Pe,et,Pt,Gt,We,Ne,Ze,Bt,Zt.data):K.texSubImage3D(He,Pe,et,Pt,Gt,We,Ne,Ze,Bt,ln,Zt):N.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Pe,et,Pt,We,Ne,Bt,ln,Zt.data):N.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Pe,et,Pt,Zt.width,Zt.height,Bt,Zt.data):K.texSubImage2D(K.TEXTURE_2D,Pe,et,Pt,We,Ne,Bt,ln,Zt);w.pixelStorei(K.UNPACK_ROW_LENGTH,bn),w.pixelStorei(K.UNPACK_IMAGE_HEIGHT,St),w.pixelStorei(K.UNPACK_SKIP_PIXELS,Wn),w.pixelStorei(K.UNPACK_SKIP_ROWS,Xn),w.pixelStorei(K.UNPACK_SKIP_IMAGES,wt),Pe===0&&Q.generateMipmaps&&K.generateMipmap(He),w.unbindTexture()},this.initRenderTarget=function(N){ce.get(N).__webglFramebuffer===void 0&&he.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?he.setTextureCube(N,0):N.isData3DTexture?he.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?he.setTexture2DArray(N,0):he.setTexture2D(N,0),w.unbindTexture()},this.resetState=function(){ie=0,X=0,W=null,w.reset(),Be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=At._getDrawingBufferColorSpace(e),t.unpackColorSpace=At._getUnpackColorSpace()}}const sv=({intensity:i="medium",className:e=""})=>{const t=we.useRef(null);return we.useEffect(()=>{const s=t.current;if(!s)return;const a=window.matchMedia("(prefers-reduced-motion: reduce)").matches,l=new Og,c=new li(60,s.clientWidth/s.clientHeight,.1,1e3);c.position.z=80;const f=new rv({alpha:!0,antialias:!0,powerPreference:"high-performance"});f.setPixelRatio(Math.min(window.devicePixelRatio,2)),f.setSize(s.clientWidth,s.clientHeight),f.setClearColor(0,0),s.appendChild(f.domElement);const h=i==="subtle"?70:i==="medium"?120:180,p=i==="subtle"?18:24,x=new Float32Array(h*3),v=[],g=new Float32Array(h*3),S=new Mt(165063),M=new Mt(440020),E=new Mt(6514417);for(let q=0;q<h;q++){const D=q*3;x[D]=(Math.random()-.5)*140,x[D+1]=(Math.random()-.5)*100,x[D+2]=(Math.random()-.5)*60,v.push({x:(Math.random()-.5)*.08,y:(Math.random()-.5)*.08,z:(Math.random()-.5)*.04});const Y=Math.random(),Se=Y<.45?S:Y<.85?M:E;g[D]=Se.r,g[D+1]=Se.g,g[D+2]=Se.b}const b=new Tn;b.setAttribute("position",new kn(x,3)),b.setAttribute("color",new kn(g,3));const y=document.createElement("canvas");y.width=16,y.height=16;const P=y.getContext("2d");if(P){const q=P.createRadialGradient(8,8,0,8,8,8);q.addColorStop(0,"rgba(255,255,255,1)"),q.addColorStop(.3,"rgba(56,189,248,0.8)"),q.addColorStop(1,"rgba(2,132,199,0)"),P.fillStyle=q,P.fillRect(0,0,16,16)}const R=new Wg(y),A=new Uh({size:2.2,vertexColors:!0,map:R,transparent:!0,opacity:i==="subtle"?.4:.7,blending:hr,depthWrite:!1}),I=new Hg(b,A);l.add(I);const L=new Float32Array(h*h*6),k=new Float32Array(h*h*6),T=new Tn;T.setAttribute("position",new kn(L,3)),T.setAttribute("color",new kn(k,3));const U=new Vg({vertexColors:!0,transparent:!0,opacity:.35,blending:hr,depthWrite:!1}),z=new A1(T,U);l.add(z);let j=0,Z=0,fe=0,ne=0;const B=q=>{const{innerWidth:D,innerHeight:Y}=window;j=(q.clientX/D-.5)*15,Z=(q.clientY/Y-.5)*15};window.addEventListener("mousemove",B,{passive:!0});const ie=()=>{if(!s)return;const q=s.clientWidth,D=s.clientHeight;c.aspect=q/D,c.updateProjectionMatrix(),f.setSize(q,D)},X=new ResizeObserver(ie);X.observe(s);let W;const le=()=>{if(!a){fe+=(j-fe)*.04,ne+=(Z-ne)*.04,c.position.x=fe,c.position.y=-ne,c.lookAt(l.position);const q=b.attributes.position.array;let D=0,Y=0;for(let Se=0;Se<h;Se++){const Re=Se*3;q[Re]+=v[Se].x,q[Re+1]+=v[Se].y,q[Re+2]+=v[Se].z,(q[Re]<-70||q[Re]>70)&&(v[Se].x*=-1),(q[Re+1]<-50||q[Re+1]>50)&&(v[Se].y*=-1),(q[Re+2]<-30||q[Re+2]>30)&&(v[Se].z*=-1);for(let Ve=Se+1;Ve<h;Ve++){const J=Ve*3,xe=q[Re]-q[J],pe=q[Re+1]-q[J+1],Fe=q[Re+2]-q[J+2],qe=Math.sqrt(xe*xe+pe*pe+Fe*Fe);if(qe<p){const Ae=1-qe/p;L[D]=q[Re],L[D+1]=q[Re+1],L[D+2]=q[Re+2],L[D+3]=q[J],L[D+4]=q[J+1],L[D+5]=q[J+2],k[D]=.02*Ae,k[D+1]=.52*Ae,k[D+2]=.78*Ae,k[D+3]=.02*Ae,k[D+4]=.52*Ae,k[D+5]=.78*Ae,D+=6,Y++}}}b.attributes.position.needsUpdate=!0,T.attributes.position.needsUpdate=!0,T.attributes.color.needsUpdate=!0,T.setDrawRange(0,Y*2),I.rotation.y+=6e-4,z.rotation.y+=6e-4}f.render(l,c),W=requestAnimationFrame(le)};return le(),()=>{cancelAnimationFrame(W),window.removeEventListener("mousemove",B),X.disconnect(),s&&f.domElement&&s.contains(f.domElement)&&s.removeChild(f.domElement),b.dispose(),A.dispose(),R.dispose(),T.dispose(),U.dispose(),f.dispose()}},[i]),d.jsx("div",{ref:t,className:`absolute inset-0 pointer-events-none overflow-hidden z-0 ${e}`,"aria-hidden":"true"})},Bh=({state:i="idle",size:e="md",interactive:t=!0,className:s=""})=>{const a=we.useRef(null),l=we.useRef(i);we.useEffect(()=>{l.current=i},[i]);const c={sm:{width:140,height:140,fov:45,cameraZ:5.5},md:{width:220,height:220,fov:45,cameraZ:5.2},lg:{width:320,height:320,fov:45,cameraZ:5},xl:{width:440,height:440,fov:45,cameraZ:4.8}}[e];return we.useEffect(()=>{const f=a.current;if(!f)return;const h=window.matchMedia("(prefers-reduced-motion: reduce)").matches,p=new Og,x=new li(c.fov,f.clientWidth/f.clientHeight,.1,100);x.position.z=c.cameraZ;const v=new rv({alpha:!0,antialias:!0,powerPreference:"high-performance"});v.setPixelRatio(Math.min(window.devicePixelRatio,2)),v.setSize(f.clientWidth,f.clientHeight),v.setClearColor(0,0),f.appendChild(v.domElement);const g=new To;p.add(g);const S=new kh(1,1),M=new _a({color:3718648,wireframe:!0,transparent:!0,opacity:.75,blending:hr}),E=new ci(S,M);g.add(E);const b=new Oh(.7,24,24),y=new _a({color:165063,transparent:!0,opacity:.45,blending:hr}),P=new ci(b,y);g.add(P);const R=new Bc(1.6,.015,16,100),A=new _a({color:61695,transparent:!0,opacity:.6,blending:hr}),I=new ci(R,A);I.rotation.x=Math.PI/3,g.add(I);const L=new Bc(1.85,.012,16,100),k=new _a({color:8490232,transparent:!0,opacity:.45,blending:hr}),T=new ci(L,k);T.rotation.y=Math.PI/4,T.rotation.x=-Math.PI/6,g.add(T);const U=200,z=new Float32Array(U*3),j=new Float32Array(U*3),Z=[],fe=new Mt(3718648),ne=new Mt(11032055);for(let Ae=0;Ae<U;Ae++){const at=1.3+Math.random()*.9,tt=Math.random()*Math.PI*2,dt=Math.acos(Math.random()*2-1),ot=(.5+Math.random()*.5)*(Math.random()>.5?1:-1);Z.push({r:at,theta:tt,phi:dt,speed:ot});const Ce=at*Math.sin(dt)*Math.cos(tt),mt=at*Math.sin(dt)*Math.sin(tt),_t=at*Math.cos(dt);z[Ae*3]=Ce,z[Ae*3+1]=mt,z[Ae*3+2]=_t;const Et=Math.random()>.4?fe:ne;j[Ae*3]=Et.r,j[Ae*3+1]=Et.g,j[Ae*3+2]=Et.b}const B=new Tn;B.setAttribute("position",new kn(z,3)),B.setAttribute("color",new kn(j,3));const ie=document.createElement("canvas");ie.width=16,ie.height=16;const X=ie.getContext("2d");if(X){const Ae=X.createRadialGradient(8,8,0,8,8,8);Ae.addColorStop(0,"rgba(255,255,255,1)"),Ae.addColorStop(.4,"rgba(56,189,248,0.9)"),Ae.addColorStop(1,"rgba(2,132,199,0)"),X.fillStyle=Ae,X.fillRect(0,0,16,16)}const W=new Wg(ie),le=new Uh({size:.12,vertexColors:!0,map:W,transparent:!0,opacity:.85,blending:hr,depthWrite:!1}),q=new Hg(B,le);g.add(q);let D=0,Y=0,Se=0,Re=0;const Ve=Ae=>{if(!t)return;const at=f.getBoundingClientRect(),tt=(Ae.clientX-at.left)/at.width-.5,dt=(Ae.clientY-at.top)/at.height-.5;D=tt*1.5,Y=dt*1.5};window.addEventListener("mousemove",Ve,{passive:!0});const J=()=>{if(!f)return;const Ae=f.clientWidth,at=f.clientHeight;x.aspect=Ae/at,x.updateProjectionMatrix(),v.setSize(Ae,at)},xe=new ResizeObserver(J);xe.observe(f);let pe,Fe=new O1;const qe=()=>{const Ae=Fe.getElapsedTime(),at=l.current;if(!h){Se+=(D-Se)*.08,Re+=(Y-Re)*.08,g.rotation.y=Se,g.rotation.x=-Re;let tt=.008,dt=1.8,ot=.06,Ce=new Mt(3718648),mt=new Mt(165063);at==="input"?(tt=.018,dt=3.2,ot=.09,Ce.setHex(61695),mt.setHex(223649)):at==="processing"?(tt=.038,dt=6,ot=.16,Ce.setHex(11032055),mt.setHex(6514417)):at==="response"||at==="success"?(tt=.012,dt=2.4,ot=.08,Ce.setHex(1096065),mt.setHex(366185)):at==="error"&&(tt=.025,dt=5,ot=.12,Ce.setHex(16007006),mt.setHex(12456508)),M.color.lerp(Ce,.08),y.color.lerp(mt,.08),A.color.lerp(Ce,.08);const _t=1+Math.sin(Ae*dt)*ot;E.scale.set(_t,_t,_t),P.scale.set(_t*.9,_t*.9,_t*.9),E.rotation.x+=tt,E.rotation.y+=tt*1.3,I.rotation.z+=tt*1.5,T.rotation.z-=tt*1.2;const Et=B.attributes.position.array;for(let Rt=0;Rt<U;Rt++){const yt=Z[Rt];yt.theta+=yt.speed*tt*.8;const Nt=yt.r*(1+Math.sin(Ae*dt+Rt)*.05);Et[Rt*3]=Nt*Math.sin(yt.phi)*Math.cos(yt.theta),Et[Rt*3+1]=Nt*Math.sin(yt.phi)*Math.sin(yt.theta),Et[Rt*3+2]=Nt*Math.cos(yt.phi)}B.attributes.position.needsUpdate=!0}v.render(p,x),pe=requestAnimationFrame(qe)};return qe(),()=>{cancelAnimationFrame(pe),window.removeEventListener("mousemove",Ve),xe.disconnect(),f&&v.domElement&&f.contains(v.domElement)&&f.removeChild(v.domElement),S.dispose(),M.dispose(),b.dispose(),y.dispose(),R.dispose(),A.dispose(),L.dispose(),k.dispose(),B.dispose(),le.dispose(),W.dispose(),v.dispose()}},[e,t]),d.jsx("div",{ref:a,style:{width:c.width,height:c.height},className:`relative flex items-center justify-center select-none ${s}`,"aria-label":`AI System Holographic Core (${i})`,children:d.jsx("div",{className:`absolute inset-0 rounded-full blur-2xl opacity-40 transition-colors duration-500 pointer-events-none ${i==="processing"?"bg-purple-500/40":i==="error"?"bg-rose-500/40":i==="response"||i==="success"?"bg-emerald-500/40":"bg-cyan-500/30"}`})})};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IA=i=>i.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),av=(...i)=>i.filter((e,t,s)=>!!e&&e.trim()!==""&&s.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var UA={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FA=we.forwardRef(({color:i="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:s,className:a="",children:l,iconNode:c,...f},h)=>we.createElement("svg",{ref:h,...UA,width:e,height:e,stroke:i,strokeWidth:s?Number(t)*24/Number(e):t,className:av("lucide",a),...f},[...c.map(([p,x])=>we.createElement(p,x)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ht=(i,e)=>{const t=we.forwardRef(({className:s,...a},l)=>we.createElement(FA,{ref:l,iconNode:e,className:av(`lucide-${IA(i)}`,s),...a}));return t.displayName=`${i}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ov=ht("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=ht("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ns=ht("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Si=ht("BookOpen",[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jh=ht("Bot",[["path",{d:"M12 8V4H8",key:"hb8ula"}],["rect",{width:"16",height:"12",x:"4",y:"8",rx:"2",key:"enze0r"}],["path",{d:"M2 14h2",key:"vft8re"}],["path",{d:"M20 14h2",key:"4cs60a"}],["path",{d:"M15 13v2",key:"1xurst"}],["path",{d:"M9 13v2",key:"rq6x2g"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lo=ht("CalendarCheck",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}],["path",{d:"m9 16 2 2 4-4",key:"19s6y9"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lv=ht("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kA=ht("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cv=ht("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uv=ht("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Co=ht("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const OA=ht("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vh=ht("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dv=ht("CircleCheckBig",[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ps=ht("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BA=ht("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bi=ht("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $c=ht("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jo=ht("CreditCard",[["rect",{width:"20",height:"14",x:"2",y:"5",rx:"2",key:"ynyp8z"}],["line",{x1:"2",x2:"22",y1:"10",y2:"10",key:"1b3vmo"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zA=ht("Database",[["ellipse",{cx:"12",cy:"5",rx:"9",ry:"3",key:"msslwz"}],["path",{d:"M3 5V19A9 3 0 0 0 21 19V5",key:"1wlel7"}],["path",{d:"M3 12A9 3 0 0 0 21 12",key:"mv7ke4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jA=ht("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VA=ht("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gr=ht("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const HA=ht("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yc=ht("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GA=ht("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fv=ht("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const WA=ht("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hv=ht("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const XA=ht("MapPin",[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qA=ht("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pv=ht("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $A=ht("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YA=ht("Receipt",[["path",{d:"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z",key:"q3az6g"}],["path",{d:"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8",key:"1h4pet"}],["path",{d:"M12 17.5v-11",key:"1jc1ny"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KA=ht("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ZA=ht("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=ht("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JA=ht("Send",[["path",{d:"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",key:"1ffxy3"}],["path",{d:"m21.854 2.147-10.94 10.939",key:"12cjpa"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zi=ht("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QA=ht("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const An=ht("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eC=ht("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mv=ht("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=ht("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gv=ht("UserCheck",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["polyline",{points:"16 11 18 13 22 9",key:"1pwet4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=ht("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ls=ht("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=ht("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),tC=({isOpen:i})=>{const{login:e,quickLogin:t,isLoading:s}=ui(),[a,l]=we.useState("arun.student@college.edu"),[c,f]=we.useState("Password@123"),[h,p]=we.useState(!1),[x,v]=we.useState(null),[g,S]=we.useState("idle"),[M,E]=we.useState(!1);if(!i)return null;const b=async A=>{A.preventDefault(),v(null),S("processing");try{await e(a,c),S("success"),E(!0)}catch(I){S("error"),v(I.message||"Authentication failed. Please verify your credentials."),setTimeout(()=>S("idle"),2500)}},y=async A=>{v(null),S("processing");try{await t(A),S("success"),E(!0)}catch(I){S("error"),v(I.message||"Quick login failed"),setTimeout(()=>S("idle"),2500)}},P=()=>{g!=="processing"&&S("input")},R=()=>{g==="input"&&S("idle")};return d.jsxs("div",{className:`fixed inset-0 z-50 flex items-center justify-center bg-cyber-950 text-slate-100 overflow-hidden transition-all duration-700 ${M?"scale-105 opacity-0":"opacity-100"}`,children:[d.jsx(sv,{intensity:"immersive"}),d.jsxs("div",{className:"w-full h-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-between p-4 sm:p-8 lg:p-12 relative z-10",children:[d.jsxs("div",{className:"hidden lg:flex flex-col items-start justify-center flex-1 pr-12 select-none",children:[d.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 mb-6 shadow-glow-cyan",children:[d.jsx(An,{className:"w-3.5 h-3.5 animate-spin-slow"}),d.jsx("span",{children:"AI-POWERED ACADEMIC INTELLIGENCE MATRIX"})]}),d.jsxs("h1",{className:"text-4xl xl:text-5xl font-black text-white tracking-tight leading-tight mb-4",children:["College ERP",d.jsx("br",{}),d.jsx("span",{className:"cyber-gradient-text",children:"Neural Command Center"})]}),d.jsx("p",{className:"text-sm text-slate-400 max-w-lg mb-8 leading-relaxed",children:"Unified academic operating system powered by semantic NLP intent classification, multi-turn context memory, and cryptographic role-based access control."}),d.jsxs("div",{className:"relative my-2 w-full flex items-center justify-center",children:[d.jsx(Bh,{state:g,size:"lg",interactive:!0}),d.jsx("div",{className:"absolute -bottom-4 text-center",children:d.jsxs("span",{className:"text-[11px] font-mono text-sky-400 bg-cyber-900/90 px-3 py-1 rounded-full border border-sky-500/30 shadow-glass",children:["Core State: ",d.jsx("strong",{className:"text-white uppercase",children:g})]})})]}),d.jsxs("div",{className:"grid grid-cols-2 gap-3 mt-10 w-full max-w-lg",children:[d.jsxs("div",{className:"p-3 rounded-xl bg-cyber-900/60 border border-cyber-border flex items-center gap-3",children:[d.jsx($c,{className:"w-4 h-4 text-sky-400 flex-shrink-0"}),d.jsxs("div",{className:"text-xs",children:[d.jsx("div",{className:"font-semibold text-white",children:"Semantic AI NLP"}),d.jsx("div",{className:"text-[10px] text-slate-400 font-mono",children:"Real-time Intent Vectors"})]})]}),d.jsxs("div",{className:"p-3 rounded-xl bg-cyber-900/60 border border-cyber-border flex items-center gap-3",children:[d.jsx(zA,{className:"w-4 h-4 text-emerald-400 flex-shrink-0"}),d.jsxs("div",{className:"text-xs",children:[d.jsx("div",{className:"font-semibold text-white",children:"Direct ERP Telemetry"}),d.jsx("div",{className:"text-[10px] text-slate-400 font-mono",children:"Marks, Attendance, Fees"})]})]})]})]}),d.jsx("div",{className:"w-full max-w-md my-auto",children:d.jsxs("div",{className:"relative rounded-3xl bg-cyber-900/80 backdrop-blur-2xl border border-cyber-border-active p-6 sm:p-8 shadow-2xl overflow-hidden",children:[d.jsx("div",{className:"absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500"}),d.jsxs("div",{className:"lg:hidden text-center mb-6",children:[d.jsx("div",{className:"inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sky-400 mb-3 shadow-glow-cyan",children:d.jsx(gr,{className:"w-6 h-6"})}),d.jsx("h2",{className:"text-xl font-bold text-white",children:"College ERP AI Portal"}),d.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"AI-Powered Academic Intelligence"})]}),d.jsxs("div",{className:"hidden lg:block mb-6",children:[d.jsx("h2",{className:"text-2xl font-bold text-white tracking-tight",children:"Welcome Back"}),d.jsx("p",{className:"text-xs text-slate-400 mt-1",children:"Enter your credentials or choose a 1-click test persona."})]}),x&&d.jsxs("div",{className:"mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2.5 animate-shake",children:[d.jsx(Vh,{className:"w-4 h-4 flex-shrink-0 text-rose-400"}),d.jsx("span",{children:x})]}),d.jsxs("div",{className:"mb-6",children:[d.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono font-semibold text-slate-400 mb-2.5 uppercase tracking-wider",children:[d.jsxs("span",{className:"flex items-center gap-1.5 text-sky-400",children:[d.jsx(An,{className:"w-3.5 h-3.5 text-amber-400"})," 1-Click Personas"]}),d.jsx("span",{className:"text-[10px] text-slate-400 font-normal",children:"Instant Demo"})]}),d.jsxs("div",{className:"grid grid-cols-2 gap-2",children:[d.jsx("button",{type:"button",onClick:()=>y("student"),disabled:s,className:"p-2.5 rounded-xl bg-cyber-950/80 hover:bg-cyber-850 border border-cyber-border hover:border-emerald-500/50 text-left transition group relative overflow-hidden",children:d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsx("div",{className:"w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition",children:d.jsx(gr,{className:"w-3.5 h-3.5"})}),d.jsxs("div",{className:"truncate",children:[d.jsx("div",{className:"font-semibold text-xs text-slate-200 group-hover:text-emerald-300 transition",children:"Arun (Student)"}),d.jsx("div",{className:"text-[10px] text-slate-400 font-mono",children:"CSE Sem 5A"})]})]})}),d.jsx("button",{type:"button",onClick:()=>y("student2"),disabled:s,className:"p-2.5 rounded-xl bg-cyber-950/80 hover:bg-cyber-850 border border-cyber-border hover:border-emerald-500/50 text-left transition group relative overflow-hidden",children:d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsx("div",{className:"w-6 h-6 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition",children:d.jsx(gr,{className:"w-3.5 h-3.5"})}),d.jsxs("div",{className:"truncate",children:[d.jsx("div",{className:"font-semibold text-xs text-slate-200 group-hover:text-emerald-300 transition",children:"Priya (Student)"}),d.jsx("div",{className:"text-[10px] text-slate-400 font-mono",children:"CSE Sem 5A"})]})]})}),d.jsx("button",{type:"button",onClick:()=>y("faculty"),disabled:s,className:"p-2.5 rounded-xl bg-cyber-950/80 hover:bg-cyber-850 border border-cyber-border hover:border-indigo-500/50 text-left transition group relative overflow-hidden",children:d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsx("div",{className:"w-6 h-6 rounded-lg bg-indigo-500/10 text-indigo-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition",children:d.jsx(Si,{className:"w-3.5 h-3.5"})}),d.jsxs("div",{className:"truncate",children:[d.jsx("div",{className:"font-semibold text-xs text-slate-200 group-hover:text-indigo-300 transition",children:"Dr. Rajesh"}),d.jsx("div",{className:"text-[10px] text-slate-400 font-mono",children:"Faculty (CSE)"})]})]})}),d.jsx("button",{type:"button",onClick:()=>y("admin"),disabled:s,className:"p-2.5 rounded-xl bg-cyber-950/80 hover:bg-cyber-850 border border-cyber-border hover:border-amber-500/50 text-left transition group relative overflow-hidden",children:d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsx("div",{className:"w-6 h-6 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition",children:d.jsx(Zi,{className:"w-3.5 h-3.5"})}),d.jsxs("div",{className:"truncate",children:[d.jsx("div",{className:"font-semibold text-xs text-slate-200 group-hover:text-amber-300 transition",children:"Dean Office"}),d.jsx("div",{className:"text-[10px] text-slate-400 font-mono",children:"Admin Access"})]})]})})]})]}),d.jsxs("div",{className:"relative flex py-2 items-center mb-4",children:[d.jsx("div",{className:"flex-grow border-t border-cyber-border"}),d.jsx("span",{className:"flex-shrink mx-3 text-[10px] font-mono text-slate-400 uppercase tracking-wider",children:"Or Manual Login"}),d.jsx("div",{className:"flex-grow border-t border-cyber-border"})]}),d.jsxs("form",{onSubmit:b,className:"space-y-4",children:[d.jsxs("div",{children:[d.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Academic Email"}),d.jsxs("div",{className:"relative",children:[d.jsx(hv,{className:"w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"}),d.jsx("input",{type:"email",required:!0,value:a,onChange:A=>l(A.target.value),onFocus:P,onBlur:R,placeholder:"user@college.edu",className:"w-full pl-10 pr-4 py-2.5 rounded-xl bg-cyber-950/90 border border-cyber-border text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition"})]})]}),d.jsxs("div",{children:[d.jsx("label",{className:"block text-xs font-semibold text-slate-300 mb-1.5",children:"Password"}),d.jsxs("div",{className:"relative",children:[d.jsx(fv,{className:"w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"}),d.jsx("input",{type:h?"text":"password",required:!0,value:c,onChange:A=>f(A.target.value),onFocus:P,onBlur:R,placeholder:"••••••••",className:"w-full pl-10 pr-10 py-2.5 rounded-xl bg-cyber-950/90 border border-cyber-border text-xs text-white placeholder-slate-400 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 transition"}),d.jsx("button",{type:"button",onClick:()=>p(!h),className:"absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 transition","aria-label":h?"Hide password":"Show password",children:h?d.jsx(jA,{className:"w-4 h-4"}):d.jsx(VA,{className:"w-4 h-4"})})]})]}),d.jsx("button",{type:"submit",disabled:s,className:"w-full py-3 px-4 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 active:from-sky-600 active:to-indigo-700 text-white font-bold text-xs transition shadow-glow-cyan disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-4",children:s?d.jsxs(d.Fragment,{children:[d.jsx("div",{className:"w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"}),d.jsx("span",{children:"Authenticating Neural Core..."})]}):d.jsxs(d.Fragment,{children:[d.jsx(HA,{className:"w-4 h-4"}),d.jsx("span",{children:"AUTHENTICATE & ENTER ERP"}),d.jsx(zh,{className:"w-4 h-4"})]})})]}),d.jsx("div",{className:"mt-5 text-center text-[11px] text-slate-400 font-mono",children:"Role-Based Access Control • TLS 1.3 Encryption"})]})})]})]})},nC=({currentView:i,onViewChange:e,collapsed:t,onToggleCollapse:s,mobileOpen:a,onMobileClose:l})=>{const{user:c}=ui();if(!c)return null;const h=[{id:"overview",label:"Command Center",icon:GA},{id:"chat",label:"AI Chat Core",icon:jh,badge:"AI",badgeColor:"bg-sky-500/20 text-sky-300 border-sky-500/30"},{id:"marks",label:"Marks & Grades",icon:Ns},{id:"attendance",label:"Attendance",icon:Lo},{id:"fees",label:"Fees & Dues",icon:jo,roles:["student","admin"]},{id:"timetable",label:"Timetable",icon:bi},{id:"subjects",label:"Course Catalog",icon:Si},{id:"faculty_classes",label:"Faculty Batches",icon:Ls,roles:["faculty","admin"]},{id:"admin",label:"Security & Audits",icon:Zi,roles:["admin"],badge:"ADMIN",badgeColor:"bg-amber-500/20 text-amber-300 border-amber-500/30"},{id:"profile",label:"Academic Dossier",icon:gv}].filter(x=>x.roles?x.roles.includes(c.role):!0),p=x=>{e(x),l()};return d.jsxs(d.Fragment,{children:[a&&d.jsx("div",{onClick:l,className:"fixed inset-0 z-40 bg-black/80 backdrop-blur-sm lg:hidden transition-opacity","aria-hidden":"true"}),d.jsxs("aside",{className:`fixed lg:static top-0 bottom-0 left-0 z-50 flex flex-col bg-cyber-950/95 lg:bg-cyber-950/80 backdrop-blur-2xl border-r border-cyber-border transition-all duration-300 ease-in-out ${t?"w-20":"w-64"} ${a?"translate-x-0":"-translate-x-full lg:translate-x-0"}`,children:[d.jsxs("div",{className:"h-16 px-4 border-b border-cyber-border flex items-center justify-between",children:[d.jsxs("div",{onClick:()=>p("overview"),className:"flex items-center gap-3 cursor-pointer select-none group",children:[d.jsx("div",{className:"w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500 to-indigo-600 p-0.5 flex items-center justify-center shadow-glow-cyan flex-shrink-0 group-hover:scale-105 transition-transform",children:d.jsx("div",{className:"w-full h-full bg-cyber-950 rounded-[10px] flex items-center justify-center",children:d.jsx(An,{className:"w-5 h-5 text-sky-400"})})}),!t&&d.jsxs("div",{className:"overflow-hidden",children:[d.jsxs("div",{className:"font-bold text-sm text-white tracking-wider flex items-center gap-1.5 font-mono",children:[d.jsx("span",{children:"CAMPUS"}),d.jsx("span",{className:"text-sky-400",children:"AI"})]}),d.jsx("div",{className:"text-[10px] text-slate-400 tracking-tight truncate",children:"Intelligent ERP Command"})]})]}),d.jsx("button",{type:"button",onClick:s,className:"hidden lg:flex p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 border border-transparent hover:border-cyber-border transition",title:t?"Expand sidebar":"Collapse sidebar","aria-label":t?"Expand sidebar":"Collapse sidebar",children:t?d.jsx(Co,{className:"w-4 h-4"}):d.jsx(uv,{className:"w-4 h-4"})})]}),d.jsxs("div",{className:"flex-1 overflow-y-auto py-4 px-3 space-y-1.5",children:[!t&&d.jsx("div",{className:"px-3 py-1 text-[10px] font-mono font-semibold uppercase tracking-widest text-slate-400",children:"Navigation"}),h.map(x=>{const v=x.icon,g=i===x.id;return d.jsxs("button",{type:"button",onClick:()=>p(x.id),className:`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-semibold transition-all group relative ${g?"bg-sky-500/15 text-white border border-sky-500/35 shadow-glow-cyan":"text-slate-400 hover:text-slate-100 hover:bg-slate-800/50 border border-transparent"} ${t?"justify-center":"justify-between"}`,title:t?x.label:void 0,children:[d.jsxs("div",{className:"flex items-center gap-3",children:[d.jsx(v,{className:`w-4 h-4 flex-shrink-0 transition-colors ${g?"text-sky-400":"text-slate-400 group-hover:text-slate-200"}`}),!t&&d.jsx("span",{className:"truncate",children:x.label})]}),!t&&x.badge&&d.jsx("span",{className:`px-1.5 py-0.5 rounded text-[9px] font-mono border font-bold ${x.badgeColor||"bg-sky-500/20 text-sky-300 border-sky-500/30"}`,children:x.badge}),g&&d.jsx("span",{className:"absolute left-0 inset-y-2 w-1 rounded-r bg-sky-400"})]},x.id)})]}),d.jsx("div",{className:"p-3 border-t border-cyber-border bg-cyber-900/60",children:t?d.jsx("div",{className:"flex justify-center",title:"AI Core Online: Latency ~18ms",children:d.jsxs("span",{className:"relative flex h-3 w-3",children:[d.jsx("span",{className:"animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"}),d.jsx("span",{className:"relative inline-flex rounded-full h-3 w-3 bg-emerald-500"})]})}):d.jsxs("div",{className:"p-2.5 rounded-xl bg-cyber-950 border border-cyber-border space-y-1.5",children:[d.jsxs("div",{className:"flex items-center justify-between text-[11px]",children:[d.jsxs("span",{className:"text-slate-400 flex items-center gap-1.5",children:[d.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-ping"}),d.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 -ml-3.5"}),d.jsx("span",{className:"font-mono text-slate-300",children:"AI Core Active"})]}),d.jsx("span",{className:"text-[10px] font-mono text-sky-400",children:"v1.0.0"})]}),d.jsxs("div",{className:"flex items-center justify-between text-[10px] text-slate-400 font-mono",children:[d.jsxs("span",{className:"flex items-center gap-1",children:[d.jsx(vv,{className:"w-3 h-3 text-amber-400"})," Latency"]}),d.jsx("span",{className:"text-emerald-400",children:"~18ms"})]})]})})]})]})},mh=({role:i,showIcon:e=!0})=>{const t=()=>{switch(i){case"student":return{bg:"bg-emerald-500/10 text-emerald-400 border-emerald-500/30",label:"Student",icon:gr};case"faculty":return{bg:"bg-indigo-500/10 text-indigo-400 border-indigo-500/30",label:"Faculty",icon:Si};case"admin":return{bg:"bg-amber-500/10 text-amber-400 border-amber-500/30",label:"Administrator",icon:Zi}}},{bg:s,label:a,icon:l}=t();return d.jsxs("span",{className:`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${s}`,children:[e&&d.jsx(l,{className:"w-3.5 h-3.5"}),a]})},iC=({currentView:i,onViewChange:e,onOpenMobileMenu:t})=>{const{user:s,logout:a,quickLogin:l}=ui(),[c,f]=we.useState(!1),[h,p]=we.useState(!1),x=we.useRef(null),v=we.useRef(null);if(we.useEffect(()=>{const M=E=>{x.current&&!x.current.contains(E.target)&&f(!1),v.current&&!v.current.contains(E.target)&&p(!1)};return document.addEventListener("mousedown",M),()=>document.removeEventListener("mousedown",M)},[]),!s)return null;const S={overview:{title:"Command Center",category:"Overview & Telemetry"},chat:{title:"AI Academic Assistant",category:"Conversational Intelligence"},marks:{title:"Examination & Assessment Records",category:"Academic Telemetry"},attendance:{title:"Attendance Analytics",category:"Academic Telemetry"},fees:{title:"Fee Ledger & Financial Dues",category:"Finance & Accounts"},timetable:{title:"Master Schedule & Timetable",category:"Academic Operations"},subjects:{title:"Curriculum & Course Catalog",category:"Academic Operations"},faculty_classes:{title:"Assigned Teaching Batches",category:"Faculty Portal"},admin:{title:"System Security & Audit Trail",category:"Governance & RBAC"},profile:{title:"Academic Dossier",category:"Identity & Access"}}[i]||{title:"College ERP",category:"Command Center"};return d.jsxs("header",{className:"h-16 border-b border-cyber-border bg-cyber-950/80 backdrop-blur-xl sticky top-0 z-30 px-4 sm:px-6 flex items-center justify-between gap-4",children:[d.jsxs("div",{className:"flex items-center gap-3 sm:gap-4 overflow-hidden",children:[d.jsx("button",{type:"button",onClick:t,className:"lg:hidden p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 border border-cyber-border transition","aria-label":"Open navigation menu",children:d.jsx(qA,{className:"w-5 h-5"})}),d.jsxs("div",{className:"flex items-center gap-2 overflow-hidden",children:[d.jsx("span",{className:"hidden sm:inline-block text-[11px] font-mono font-semibold text-slate-400 uppercase tracking-wider",children:S.category}),d.jsx("span",{className:"hidden sm:inline-block text-slate-600",children:"/"}),d.jsx("h2",{className:"text-sm sm:text-base font-bold text-white tracking-tight truncate",children:S.title})]})]}),d.jsx("div",{className:"hidden md:flex flex-1 max-w-md mx-2",children:d.jsxs("button",{type:"button",onClick:()=>e("chat"),className:"w-full flex items-center justify-between px-3.5 py-1.5 rounded-xl bg-cyber-900/80 hover:bg-cyber-850 border border-cyber-border hover:border-sky-500/40 text-left text-xs transition group shadow-inner",children:[d.jsxs("div",{className:"flex items-center gap-2 text-slate-400 group-hover:text-slate-200 truncate",children:[d.jsx(Hh,{className:"w-3.5 h-3.5 text-sky-400"}),d.jsx("span",{className:"truncate",children:"Ask AI: marks, attendance, schedule, fees..."})]}),d.jsx("span",{className:"flex items-center gap-1 font-mono text-[10px] bg-cyber-950 px-1.5 py-0.5 rounded border border-cyber-border text-slate-400",children:d.jsx("span",{children:"AI Core"})})]})}),d.jsxs("div",{className:"flex items-center gap-2.5 sm:gap-3 flex-shrink-0",children:[d.jsxs("div",{className:"relative",ref:x,children:[d.jsxs("button",{type:"button",onClick:()=>f(!c),className:"flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-cyber-900 hover:bg-cyber-850 border border-cyber-border hover:border-sky-500/30 transition text-xs group",title:"Switch demo persona account",children:[d.jsx(Yc,{className:"w-3.5 h-3.5 text-sky-400 group-hover:rotate-45 transition-transform"}),d.jsxs("div",{className:"text-left hidden sm:block",children:[d.jsx("div",{className:"font-semibold text-slate-200 leading-none truncate max-w-[100px]",children:s.full_name.split(" ")[0]}),d.jsx("div",{className:"text-[9px] text-slate-400 font-mono capitalize",children:s.role})]}),d.jsx(cv,{className:"w-3.5 h-3.5 text-slate-400 ml-0.5"})]}),c&&d.jsxs("div",{className:"absolute right-0 mt-2 w-72 p-2 rounded-2xl bg-cyber-950 border border-cyber-border shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150",children:[d.jsxs("div",{className:"px-3 py-2 border-b border-cyber-border mb-1",children:[d.jsxs("div",{className:"text-xs font-bold text-white flex items-center gap-1.5",children:[d.jsx(An,{className:"w-3.5 h-3.5 text-amber-400"}),d.jsx("span",{children:"Instant Persona Switcher"})]}),d.jsx("p",{className:"text-[10px] text-slate-400 mt-0.5",children:"Switch roles instantly to test RBAC & view custom records."})]}),d.jsx("div",{className:"space-y-1",children:Object.keys(Mf).map(M=>{const E=Mf[M],b=s.email===E.email,y=E.role==="student"?gr:E.role==="faculty"?Si:QA;return d.jsxs("button",{type:"button",onClick:()=>{l(M),f(!1)},className:`w-full p-2.5 rounded-xl text-left text-xs transition flex items-center justify-between ${b?"bg-sky-500/20 text-white font-semibold border border-sky-500/40 shadow-glow-cyan":"hover:bg-cyber-850 text-slate-300 hover:text-white border border-transparent"}`,children:[d.jsxs("div",{className:"flex items-center gap-2.5",children:[d.jsx("div",{className:`p-1.5 rounded-lg ${E.role==="student"?"bg-emerald-500/10 text-emerald-400":E.role==="faculty"?"bg-indigo-500/10 text-indigo-400":"bg-amber-500/10 text-amber-400"}`,children:d.jsx(y,{className:"w-3.5 h-3.5"})}),d.jsxs("div",{children:[d.jsx("div",{className:"font-semibold",children:E.label.split("(")[0]}),d.jsx("div",{className:"text-[10px] text-slate-400 font-mono",children:E.email})]})]}),b&&d.jsx(kA,{className:"w-4 h-4 text-sky-400"})]},M)})})]})]}),d.jsxs("div",{className:"relative",ref:v,children:[d.jsxs("button",{type:"button",onClick:()=>p(!h),className:"flex items-center gap-2 p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl bg-cyber-900 hover:bg-cyber-850 border border-cyber-border transition",children:[d.jsx("div",{className:"w-7 h-7 rounded-lg bg-sky-500/20 border border-sky-500/30 text-sky-300 flex items-center justify-center font-bold text-xs",children:s.full_name.charAt(0)}),d.jsx("div",{className:"hidden xl:block text-left",children:d.jsx("div",{className:"text-xs font-semibold text-slate-200 truncate max-w-[120px]",children:s.full_name})}),d.jsx(mh,{role:s.role,showIcon:!1})]}),h&&d.jsxs("div",{className:"absolute right-0 mt-2 w-64 p-2 rounded-2xl bg-cyber-950 border border-cyber-border shadow-2xl z-50 animate-in fade-in zoom-in-95 duration-150",children:[d.jsxs("div",{className:"p-3 border-b border-cyber-border mb-1",children:[d.jsx("div",{className:"font-semibold text-xs text-white",children:s.full_name}),d.jsx("div",{className:"text-[11px] text-slate-400 font-mono truncate",children:s.email}),d.jsx("div",{className:"mt-2",children:d.jsx(mh,{role:s.role})})]}),d.jsxs("div",{className:"space-y-1",children:[d.jsxs("button",{type:"button",onClick:()=>{e("profile"),p(!1)},className:"w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-slate-300 hover:text-white hover:bg-cyber-850 transition",children:[d.jsx(Gh,{className:"w-3.5 h-3.5 text-sky-400"}),d.jsx("span",{children:"Academic Dossier"})]}),d.jsxs("button",{type:"button",onClick:a,className:"w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs text-rose-400 hover:bg-rose-500/10 transition",children:[d.jsx(WA,{className:"w-3.5 h-3.5"}),d.jsx("span",{children:"Sign Out"})]})]})]})]})]})]})},rC=({currentView:i,onViewChange:e,children:t})=>{const[s,a]=we.useState(!1),[l,c]=we.useState(!1);return d.jsxs("div",{className:"relative min-h-screen bg-cyber-950 text-slate-100 flex overflow-hidden",children:[d.jsx(sv,{intensity:"subtle"}),d.jsx(nC,{currentView:i,onViewChange:e,collapsed:s,onToggleCollapse:()=>a(!s),mobileOpen:l,onMobileClose:()=>c(!1)}),d.jsxs("div",{className:"flex-1 flex flex-col min-w-0 h-screen overflow-hidden z-10",children:[d.jsx(iC,{currentView:i,onViewChange:e,onOpenMobileMenu:()=>c(!0)}),d.jsx("main",{className:"flex-1 overflow-y-auto relative scroll-smooth focus:outline-none",children:d.jsx("div",{className:"max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 animate-in fade-in duration-300",children:t})})]})]})},qt=({children:i,className:e="",hover:t=!0,glow:s="none",onClick:a})=>{const l={none:"",cyan:"border-cyan-500/30 hover:shadow-glow-cyan",emerald:"border-emerald-500/30 hover:shadow-glow-emerald",amber:"border-amber-500/30 hover:shadow-glow-amber",rose:"border-rose-500/30 hover:shadow-glow-rose",purple:"border-purple-500/30 hover:shadow-glow-cyan"}[s];return d.jsxs("div",{onClick:a,className:`relative rounded-2xl bg-cyber-900/70 backdrop-blur-xl border border-cyber-border p-5 transition-all duration-300 ${t?"hover:border-cyber-border-active hover:bg-cyber-850/80 hover:-translate-y-0.5 shadow-glass":"shadow-glass"} ${l} ${a?"cursor-pointer":""} ${e}`,children:[d.jsx("div",{className:"absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/20 to-transparent pointer-events-none"}),i]})},Vt=({title:i,value:e,subtitle:t,icon:s,badge:a,accentColor:l="cyan",onClick:c,className:f=""})=>{const h={cyan:{iconBg:"bg-sky-500/10 border-sky-500/25 text-sky-400",glow:"hover:border-sky-500/30 hover:shadow-glow-cyan",bar:"bg-sky-400"},emerald:{iconBg:"bg-emerald-500/10 border-emerald-500/25 text-emerald-400",glow:"hover:border-emerald-500/30 hover:shadow-glow-emerald",bar:"bg-emerald-400"},amber:{iconBg:"bg-amber-500/10 border-amber-500/25 text-amber-400",glow:"hover:border-amber-500/30 hover:shadow-glow-amber",bar:"bg-amber-400"},rose:{iconBg:"bg-rose-500/10 border-rose-500/25 text-rose-400",glow:"hover:border-rose-500/30 hover:shadow-glow-rose",bar:"bg-rose-400"},purple:{iconBg:"bg-purple-500/10 border-purple-500/25 text-purple-400",glow:"hover:border-purple-500/30 hover:shadow-glow-cyan",bar:"bg-purple-400"}}[l],p={success:"bg-emerald-500/10 text-emerald-400 border-emerald-500/30",warning:"bg-amber-500/10 text-amber-400 border-amber-500/30",danger:"bg-rose-500/10 text-rose-400 border-rose-500/30",info:"bg-sky-500/10 text-sky-300 border-sky-500/30",purple:"bg-purple-500/10 text-purple-300 border-purple-500/30"}[(a==null?void 0:a.variant)||"info"];return d.jsxs("div",{onClick:c,className:`group relative rounded-2xl bg-cyber-900/75 backdrop-blur-xl border border-cyber-border p-5 transition-all duration-300 ${c?"cursor-pointer hover:-translate-y-0.5":""} ${h.glow} shadow-glass ${f}`,children:[d.jsxs("div",{className:"flex items-start justify-between",children:[d.jsxs("div",{className:"flex-1",children:[d.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1",children:i}),d.jsx("div",{className:"text-2xl font-bold text-white tracking-tight font-mono",children:e}),t&&d.jsx("div",{className:"text-xs text-slate-400 mt-1 flex items-center gap-1.5",children:t})]}),d.jsx("div",{className:`p-3 rounded-xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 ${h.iconBg}`,children:d.jsx(s,{className:"w-5 h-5"})})]}),a&&d.jsxs("div",{className:"mt-3.5 pt-3 border-t border-slate-800/80 flex items-center justify-between",children:[d.jsx("span",{className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${p}`,children:a.text}),c&&d.jsx("span",{className:"text-[11px] font-mono text-sky-400 group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5",children:"Details →"})]})]})},_v=({percentage:i,size:e=120,strokeWidth:t=10,label:s,sublabel:a,color:l="cyan",showPercentage:c=!0})=>{const f=Math.max(0,Math.min(100,i)),h=(e-t)/2,p=h*2*Math.PI,x=p-f/100*p,v={cyan:{start:"#38bdf8",end:"#0284c7",glow:"rgba(56, 189, 248, 0.4)"},emerald:{start:"#34d399",end:"#059669",glow:"rgba(52, 211, 153, 0.4)"},amber:{start:"#fbbf24",end:"#d97706",glow:"rgba(251, 191, 36, 0.4)"},rose:{start:"#fb7185",end:"#e11d48",glow:"rgba(251, 113, 133, 0.4)"},purple:{start:"#c084fc",end:"#7c3aed",glow:"rgba(192, 132, 252, 0.4)"}}[l],g=`ring-grad-${l}-${e}`;return d.jsxs("div",{className:"relative inline-flex items-center justify-center select-none",style:{width:e,height:e},children:[d.jsxs("svg",{width:e,height:e,className:"transform -rotate-90",children:[d.jsx("defs",{children:d.jsxs("linearGradient",{id:g,x1:"0%",y1:"0%",x2:"100%",y2:"100%",children:[d.jsx("stop",{offset:"0%",stopColor:v.start}),d.jsx("stop",{offset:"100%",stopColor:v.end})]})}),d.jsx("circle",{cx:e/2,cy:e/2,r:h,stroke:"rgba(30, 41, 59, 0.6)",strokeWidth:t,fill:"transparent"}),d.jsx("circle",{cx:e/2,cy:e/2,r:h,stroke:`url(#${g})`,strokeWidth:t,strokeDasharray:p,strokeDashoffset:x,strokeLinecap:"round",fill:"transparent",style:{transition:"stroke-dashoffset 0.8s cubic-bezier(0.4, 0, 0.2, 1)",filter:`drop-shadow(0 0 6px ${v.glow})`}})]}),d.jsxs("div",{className:"absolute inset-0 flex flex-col items-center justify-center text-center",children:[c&&d.jsxs("span",{className:"text-xl font-bold text-white font-mono tracking-tight",children:[f,"%"]}),s&&d.jsx("span",{className:"text-[10px] font-medium text-slate-400 mt-0.5",children:s}),a&&d.jsx("span",{className:"text-[9px] text-slate-500",children:a})]})]})},sC=({onNavigate:i,onAskAI:e})=>{var I,L,k,T,U,z,j,Z,fe,ne;const{user:t}=ui(),[s,a]=we.useState([]),[l,c]=we.useState([]),[f,h]=we.useState(null),[p,x]=we.useState(null),[v,g]=we.useState([]),[S,M]=we.useState([]),[E,b]=we.useState(null);we.useEffect(()=>{(async()=>{try{if((t==null?void 0:t.role)==="student"){const[ie,X,W,le]=await Promise.all([Xt.get("/erp/marks").catch(()=>({data:{records:[]}})),Xt.get("/erp/attendance").catch(()=>({data:{records:[]}})),Xt.get("/erp/fees").catch(()=>({data:{records:[]}})),Xt.get("/erp/timetable").catch(()=>({data:{records:[]}}))]);a(ie.data.records||[]),c(X.data.records||[]),h(X.data),x(W.data),g(le.data.records||[])}else if((t==null?void 0:t.role)==="faculty"){const[ie,X]=await Promise.all([Xt.get("/erp/faculty-classes").catch(()=>({data:{records:[]}})),Xt.get("/erp/timetable").catch(()=>({data:{records:[]}}))]);M(ie.data.records||ie.data||[]),g(X.data.records||[])}else if((t==null?void 0:t.role)==="admin"){const[ie,X]=await Promise.all([Xt.get("/admin/stats").catch(()=>({data:null})),Xt.get("/erp/timetable").catch(()=>({data:{records:[]}}))]);b(ie.data),g(X.data.records||[])}}catch(ie){console.error("Error fetching dashboard overview:",ie)}})()},[t]);const y=()=>{const B=new Date().getHours();return B<12?"Good morning":B<17?"Good afternoon":"Good evening"},P=s.length>0?s[0]:null,R=s.length>0?(s.reduce((B,ie)=>B+ie.percentage,0)/s.length).toFixed(1):"0",A=(f==null?void 0:f.overall_percentage)??(l.length>0?(l.reduce((B,ie)=>B+ie.attended_classes,0)/Math.max(1,l.reduce((B,ie)=>B+ie.total_classes,0))*100).toFixed(1):"91.25");return d.jsxs("div",{className:"space-y-6",children:[d.jsx(qt,{className:"relative overflow-hidden border-sky-500/20 bg-gradient-to-r from-cyber-900/90 via-cyber-850/80 to-sky-950/30",children:d.jsxs("div",{className:"flex flex-col md:flex-row items-center justify-between gap-6",children:[d.jsxs("div",{className:"space-y-2 text-center md:text-left",children:[d.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400",children:[d.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-pulse"}),d.jsx("span",{children:"ACADEMIC INTELLIGENCE ONLINE"})]}),d.jsxs("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:[y(),","," ",d.jsx("span",{className:"cyber-gradient-text",children:t==null?void 0:t.full_name.split(" ")[0]})]}),d.jsx("p",{className:"text-xs sm:text-sm text-slate-400 max-w-xl",children:(t==null?void 0:t.role)==="student"?`You are enrolled in Department of ${((I=t==null?void 0:t.student_profile)==null?void 0:I.department)||"Computer Science"}, Semester ${((L=t==null?void 0:t.student_profile)==null?void 0:L.semester)||"5"}, Section ${((k=t==null?void 0:t.student_profile)==null?void 0:k.section)||"A"}.`:(t==null?void 0:t.role)==="faculty"?`Faculty in Department of ${((T=t==null?void 0:t.faculty_profile)==null?void 0:T.department)||"Computer Science"}, ${((U=t==null?void 0:t.faculty_profile)==null?void 0:U.designation)||"Assistant Professor"}.`:"Administrator Console — System governance, RBAC audits, and global course registries."}),d.jsxs("div",{className:"flex flex-wrap gap-2 pt-2 justify-center md:justify-start",children:[d.jsxs("button",{type:"button",onClick:()=>e((t==null?void 0:t.role)==="student"?"What did I score in Physics CIA 2?":(t==null?void 0:t.role)==="faculty"?"Show my assigned classes":"Show system audit stats"),className:"px-3 py-1.5 rounded-xl bg-cyber-950/80 hover:bg-sky-500/20 border border-cyber-border hover:border-sky-500/40 text-xs text-slate-300 hover:text-sky-300 font-medium transition flex items-center gap-1.5 shadow-sm",children:[d.jsx(An,{className:"w-3.5 h-3.5 text-amber-400"}),d.jsx("span",{children:(t==null?void 0:t.role)==="student"?"Check Physics CIA 2":(t==null?void 0:t.role)==="faculty"?"Check My Classes":"System Audit"})]}),d.jsxs("button",{type:"button",onClick:()=>e("What's my timetable today?"),className:"px-3 py-1.5 rounded-xl bg-cyber-950/80 hover:bg-sky-500/20 border border-cyber-border hover:border-sky-500/40 text-xs text-slate-300 hover:text-sky-300 font-medium transition flex items-center gap-1.5 shadow-sm",children:[d.jsx(bi,{className:"w-3.5 h-3.5 text-sky-400"}),d.jsx("span",{children:"Today's Routine"})]}),d.jsxs("button",{type:"button",onClick:()=>i("chat"),className:"px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-xs text-sky-300 font-semibold transition flex items-center gap-1.5 shadow-glow-cyan",children:[d.jsx("span",{children:"Launch AI Chat"}),d.jsx(zh,{className:"w-3.5 h-3.5"})]})]})]}),d.jsx("div",{className:"flex-shrink-0 flex items-center justify-center",children:d.jsx(Bh,{state:"idle",size:"md",interactive:!0})})]})}),(t==null?void 0:t.role)==="student"&&d.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[d.jsx(Vt,{title:"Overall Attendance",value:`${A}%`,subtitle:"Minimum 75% required for exams",icon:Lo,accentColor:"emerald",badge:{text:Number(A)>=75?"ELIGIBLE":"SHORTAGE",variant:Number(A)>=75?"success":"danger"},onClick:()=>i("attendance")}),d.jsx(Vt,{title:"Academic Performance",value:`${R}%`,subtitle:P?`Top: ${P.subject_name}`:"Assessment Average",icon:Ns,accentColor:"amber",badge:{text:`${s.length} Assessments`,variant:"warning"},onClick:()=>i("marks")}),d.jsx(Vt,{title:"Fee Dues & Balance",value:`₹${((p==null?void 0:p.total_balance)||0).toLocaleString()}`,subtitle:(p==null?void 0:p.total_balance)>0?"Due for Academic Term":"All Clear • No Dues",icon:jo,accentColor:(p==null?void 0:p.total_balance)>0?"rose":"emerald",badge:{text:(p==null?void 0:p.total_balance)>0?"PENDING":"PAID IN FULL",variant:(p==null?void 0:p.total_balance)>0?"danger":"success"},onClick:()=>i("fees")}),d.jsx(Vt,{title:"Semester Status",value:`Sem ${((z=t==null?void 0:t.student_profile)==null?void 0:z.semester)||5}`,subtitle:`Section ${((j=t==null?void 0:t.student_profile)==null?void 0:j.section)||"A"} • Reg: ${((Z=t==null?void 0:t.student_profile)==null?void 0:Z.register_number)||"2022CSE042"}`,icon:Yc,accentColor:"cyan",badge:{text:"ACTIVE ENROLLED",variant:"info"},onClick:()=>i("profile")})]}),(t==null?void 0:t.role)==="faculty"&&d.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[d.jsx(Vt,{title:"Assigned Courses",value:S.length||2,subtitle:"Department of Computer Science",icon:Si,accentColor:"purple",badge:{text:"ACTIVE MODULES",variant:"purple"},onClick:()=>i("faculty_classes")}),d.jsx(Vt,{title:"Lecture Schedule",value:`${v.length} Slots`,subtitle:"Weekly Teaching Time Allocation",icon:bi,accentColor:"cyan",badge:{text:"SEMESTER 5",variant:"info"},onClick:()=>i("timetable")}),d.jsx(Vt,{title:"Faculty Credentials",value:((fe=t==null?void 0:t.faculty_profile)==null?void 0:fe.employee_id)||"FAC2021001",subtitle:((ne=t==null?void 0:t.faculty_profile)==null?void 0:ne.designation)||"Assistant Professor",icon:Ls,accentColor:"emerald",badge:{text:"FACULTY ROLE",variant:"success"},onClick:()=>i("profile")})]}),(t==null?void 0:t.role)==="admin"&&d.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-4 gap-4",children:[d.jsx(Vt,{title:"Total Users",value:(E==null?void 0:E.total_users)||4,subtitle:`${(E==null?void 0:E.total_students)||3} Students, ${(E==null?void 0:E.total_faculty)||1} Faculty`,icon:Ls,accentColor:"cyan",badge:{text:"IDENTITY MATRIX",variant:"info"},onClick:()=>i("admin")}),d.jsx(Vt,{title:"AI Inquiries",value:(E==null?void 0:E.total_chat_messages)||128,subtitle:"Processed via Vector Semantic NLP",icon:An,accentColor:"purple",badge:{text:"NLP ACTIVE",variant:"purple"},onClick:()=>i("chat")}),d.jsx(Vt,{title:"Audit Security Events",value:(E==null?void 0:E.total_audit_events)||250,subtitle:"RBAC & Transaction Verifications",icon:Zi,accentColor:"emerald",badge:{text:"100% VERIFIED",variant:"success"},onClick:()=>i("admin")}),d.jsx(Vt,{title:"Top Intent",value:E!=null&&E.intent_distribution?Object.keys(E.intent_distribution)[0]:"GET_MARKS",subtitle:"High Traffic Semantic Category",icon:ov,accentColor:"amber",badge:{text:"ACCURACY 99.4%",variant:"warning"},onClick:()=>i("admin")})]}),d.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[(t==null?void 0:t.role)==="student"&&d.jsxs(qt,{className:"lg:col-span-1 flex flex-col justify-between",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center justify-between mb-4",children:[d.jsx("div",{className:"text-xs font-mono font-semibold uppercase tracking-wider text-slate-400",children:"Attendance Radial Matrix"}),d.jsxs("button",{type:"button",onClick:()=>i("attendance"),className:"text-xs font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1",children:[d.jsx("span",{children:"Full Analytics"}),d.jsx(Co,{className:"w-3.5 h-3.5"})]})]}),d.jsx("div",{className:"flex items-center justify-center my-4",children:d.jsx(_v,{percentage:Number(A),size:150,strokeWidth:12,color:Number(A)>=75?"emerald":"amber",label:"Overall Attendance",sublabel:"Exam Threshold: 75%"})}),d.jsx("div",{className:"space-y-2 mt-4",children:l.slice(0,3).map(B=>d.jsxs("div",{className:"flex items-center justify-between p-2.5 rounded-xl bg-cyber-950/60 border border-cyber-border text-xs",children:[d.jsxs("div",{className:"truncate mr-2",children:[d.jsx("div",{className:"font-semibold text-slate-200 truncate",children:B.subject_name}),d.jsxs("div",{className:"text-[10px] text-slate-400 font-mono",children:[B.attended_classes," / ",B.total_classes," Classes"]})]}),d.jsxs("span",{className:`font-bold font-mono ${B.percentage>=75?"text-emerald-400":"text-amber-400"}`,children:[B.percentage,"%"]})]},B.id))})]}),d.jsxs("div",{className:"mt-4 pt-3 border-t border-cyber-border flex items-center justify-between text-xs text-slate-400",children:[d.jsxs("span",{className:"flex items-center gap-1 text-emerald-400",children:[d.jsx(Ps,{className:"w-3.5 h-3.5"})," Exam Ready"]}),d.jsx("span",{className:"font-mono text-[11px]",children:"Sem 5 Track"})]})]}),d.jsxs(qt,{className:(t==null?void 0:t.role)==="student"?"lg:col-span-2":"lg:col-span-3",children:[d.jsxs("div",{className:"flex items-center justify-between mb-4",children:[d.jsxs("div",{children:[d.jsx("div",{className:"text-xs font-mono font-semibold uppercase tracking-wider text-slate-400",children:"Today's Lecture Schedule"}),d.jsx("h3",{className:"text-base font-bold text-white tracking-tight mt-0.5",children:"Classroom Schedule & Timings"})]}),d.jsxs("button",{type:"button",onClick:()=>i("timetable"),className:"text-xs font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1",children:[d.jsx("span",{children:"Weekly Grid"}),d.jsx(Co,{className:"w-3.5 h-3.5"})]})]}),v.length===0?d.jsx("div",{className:"p-8 text-center text-xs text-slate-400",children:"No class sessions scheduled for today."}):d.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:v.slice(0,4).map(B=>d.jsxs("div",{className:"p-3.5 rounded-xl bg-cyber-950/80 border border-cyber-border hover:border-sky-500/40 transition group",children:[d.jsxs("div",{className:"flex items-center justify-between mb-2",children:[d.jsxs("span",{className:"px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/30 text-sky-300 font-mono text-[10px] font-bold",children:["Period ",B.period_number," • ",B.start_time," - ",B.end_time]}),d.jsxs("span",{className:"text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20",children:["Room ",B.room_number]})]}),d.jsx("div",{className:"font-semibold text-sm text-slate-100 group-hover:text-sky-300 transition",children:B.subject_name}),d.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400 mt-2 pt-2 border-t border-slate-800/80",children:[d.jsx("span",{className:"font-mono text-brand-400",children:B.subject_code}),d.jsx("span",{children:B.faculty_name})]})]},B.id))}),d.jsxs("div",{className:"mt-4 pt-3 border-t border-cyber-border flex items-center justify-between text-xs",children:[d.jsxs("span",{className:"text-slate-400 flex items-center gap-1.5",children:[d.jsx(bi,{className:"w-3.5 h-3.5 text-sky-400"}),d.jsx("span",{children:"Have questions about rescheduled classes or faculty timings?"})]}),d.jsxs("button",{type:"button",onClick:()=>e("What's my timetable today?"),className:"text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-1",children:[d.jsx("span",{children:"Ask AI Routine"})," →"]})]})]})]}),(t==null?void 0:t.role)==="student"&&s.length>0&&d.jsxs(qt,{children:[d.jsxs("div",{className:"flex items-center justify-between mb-4",children:[d.jsxs("div",{children:[d.jsx("div",{className:"text-xs font-mono font-semibold uppercase tracking-wider text-slate-400",children:"Recent Examination Assessments"}),d.jsx("h3",{className:"text-base font-bold text-white tracking-tight mt-0.5",children:"Internal Assessment Continuous Evaluation"})]}),d.jsxs("button",{type:"button",onClick:()=>i("marks"),className:"text-xs font-mono text-sky-400 hover:text-sky-300 flex items-center gap-1",children:[d.jsxs("span",{children:["View All (",s.length,")"]}),d.jsx(Co,{className:"w-3.5 h-3.5"})]})]}),d.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3",children:s.slice(0,3).map(B=>d.jsxs("div",{className:"p-4 rounded-xl bg-cyber-950/80 border border-cyber-border hover:border-amber-500/40 transition group",children:[d.jsxs("div",{className:"flex items-center justify-between mb-2",children:[d.jsx("span",{className:"font-mono text-xs text-brand-300 font-bold px-2 py-0.5 rounded bg-brand-500/10 border border-brand-500/20",children:B.subject_code}),d.jsx("span",{className:"px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono text-[10px] uppercase font-bold",children:B.exam_type})]}),d.jsx("div",{className:"font-bold text-sm text-slate-100 group-hover:text-amber-300 transition",children:B.subject_name}),d.jsxs("div",{className:"mt-3 flex items-baseline justify-between",children:[d.jsxs("div",{children:[d.jsx("span",{className:"text-2xl font-black text-white font-mono",children:B.score}),d.jsxs("span",{className:"text-xs text-slate-400 font-mono",children:[" / ",B.max_marks]})]}),d.jsxs("span",{className:"px-2.5 py-0.5 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-300 font-mono font-bold text-xs",children:["Grade ",B.grade||"A"," (",B.percentage,"%)"]})]})]},B.id))})]})]})},aC=({debug:i})=>{const[e,t]=we.useState(!1);if(!i)return null;const s=Math.round(i.confidence*100);return d.jsxs("div",{className:"mt-2.5 text-xs border border-cyber-border rounded-xl bg-cyber-950/80 overflow-hidden shadow-inner",children:[d.jsxs("button",{type:"button",onClick:()=>t(!e),className:"w-full px-3 py-2 flex items-center justify-between text-slate-400 hover:text-slate-200 hover:bg-cyber-900/60 transition group","aria-expanded":e,children:[d.jsxs("div",{className:"flex flex-wrap items-center gap-2 text-[11px] font-mono",children:[d.jsxs("div",{className:"flex items-center gap-1.5 text-sky-400",children:[d.jsx($c,{className:"w-3.5 h-3.5"}),d.jsx("span",{className:"text-slate-400",children:"Intent:"}),d.jsx("strong",{className:"text-sky-300 font-bold bg-sky-500/10 px-1.5 py-0.2 rounded border border-sky-500/20",children:i.detected_intent})]}),d.jsx("span",{className:"text-slate-700 hidden sm:inline",children:"|"}),d.jsxs("div",{className:"flex items-center gap-1 text-slate-400",children:[d.jsx("span",{className:"text-slate-500",children:"Conf:"}),d.jsxs("span",{className:"text-white font-semibold",children:[s,"%"]})]}),d.jsx("span",{className:"text-slate-700 hidden sm:inline",children:"|"}),d.jsxs("div",{className:"flex items-center gap-1 text-amber-400",children:[d.jsx(vv,{className:"w-3 h-3"}),d.jsxs("span",{children:[i.latency_ms,"ms"]})]}),d.jsx("span",{className:"text-slate-700 hidden sm:inline",children:"|"}),d.jsx("div",{children:i.was_authorized?d.jsxs("span",{className:"text-emerald-400 flex items-center gap-1",children:[d.jsx(dv,{className:"w-3 h-3"})," RBAC OK"]}):d.jsxs("span",{className:"text-rose-400 flex items-center gap-1",children:[d.jsx(BA,{className:"w-3 h-3"})," RBAC Blocked"]})})]}),d.jsxs("div",{className:"flex items-center gap-1 text-slate-500 group-hover:text-slate-300 transition",children:[d.jsx("span",{className:"text-[10px] font-mono hidden md:inline",children:"Telemetry"}),e?d.jsx(OA,{className:"w-3.5 h-3.5"}):d.jsx(cv,{className:"w-3.5 h-3.5"})]})]}),e&&d.jsxs("div",{className:"p-3.5 border-t border-cyber-border bg-cyber-950 font-mono text-[11px] space-y-3 animate-in fade-in duration-150",children:[d.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-2.5",children:[d.jsxs("div",{className:"p-2 rounded-lg bg-cyber-900 border border-cyber-border",children:[d.jsx("span",{className:"text-slate-500 block text-[10px] mb-0.5 uppercase tracking-wider",children:"Service Invoked"}),d.jsx("span",{className:"text-emerald-400 font-semibold truncate block",children:i.service_called||"Direct Response"})]}),d.jsxs("div",{className:"p-2 rounded-lg bg-cyber-900 border border-cyber-border",children:[d.jsx("span",{className:"text-slate-500 block text-[10px] mb-0.5 uppercase tracking-wider",children:"Vector Cosine Confidence"}),d.jsxs("div",{className:"flex items-center gap-2 mt-1",children:[d.jsx("div",{className:"w-20 h-1.5 bg-slate-800 rounded-full overflow-hidden",children:d.jsx("div",{className:"h-full bg-sky-400 rounded-full",style:{width:`${s}%`}})}),d.jsx("span",{className:"text-white font-bold",children:i.confidence.toFixed(3)})]})]}),d.jsxs("div",{className:"p-2 rounded-lg bg-cyber-900 border border-cyber-border",children:[d.jsx("span",{className:"text-slate-500 block text-[10px] mb-0.5 uppercase tracking-wider",children:"Access Policy"}),d.jsxs("span",{className:"text-sky-300 font-medium flex items-center gap-1",children:[d.jsx(Zi,{className:"w-3 h-3 text-emerald-400"}),i.was_authorized?"Authorized Persona":"Restricted Role Policy"]})]})]}),d.jsxs("div",{children:[d.jsx("span",{className:"text-slate-400 block text-[10px] mb-1 font-semibold uppercase tracking-wider",children:"Extracted Semantic Entities:"}),d.jsx("pre",{className:"p-2.5 bg-cyber-900 rounded-xl border border-cyber-border text-sky-300 overflow-x-auto text-[10px] leading-relaxed",children:JSON.stringify(i.extracted_entities,null,2)})]}),d.jsxs("div",{children:[d.jsx("span",{className:"text-slate-400 block text-[10px] mb-1 font-semibold uppercase tracking-wider",children:"Multi-Turn Context Slots Memory:"}),d.jsx("pre",{className:"p-2.5 bg-cyber-900 rounded-xl border border-cyber-border text-slate-300 overflow-x-auto text-[10px] leading-relaxed",children:JSON.stringify(i.context_slots_used,null,2)})]})]})]})},oC=({data:i,intent:e})=>{var t,s,a,l,c;if(!i||Object.keys(i).length===0)return null;if(i.records&&Array.isArray(i.records)&&(e!=null&&e.includes("MARK")||((t=i.records[0])==null?void 0:t.score)!==void 0)){const f=i.records;return d.jsxs("div",{className:"my-3 rounded-2xl bg-cyber-950/90 border border-cyber-border-active p-4 shadow-glass overflow-hidden",children:[d.jsxs("div",{className:"flex items-center justify-between mb-3 pb-2 border-b border-cyber-border",children:[d.jsxs("span",{className:"text-xs font-mono font-bold text-amber-400 flex items-center gap-1.5 uppercase tracking-wider",children:[d.jsx(Ns,{className:"w-4 h-4 text-amber-400"}),d.jsx("span",{children:"Official Assessment Telemetry"})]}),d.jsxs("span",{className:"text-[10px] font-mono text-slate-400 bg-cyber-900 px-2 py-0.5 rounded border border-cyber-border",children:[f.length," Record",f.length>1?"s":""]})]}),d.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5",children:f.map((h,p)=>d.jsxs("div",{className:"p-3 rounded-xl bg-cyber-900/90 border border-cyber-border hover:border-amber-500/40 transition",children:[d.jsxs("div",{className:"flex items-center justify-between text-xs mb-1",children:[d.jsx("span",{className:"font-mono text-sky-400 font-bold",children:h.subject_code}),d.jsx("span",{className:"px-2 py-0.2 rounded-full bg-slate-800 text-[10px] font-mono text-slate-300 font-bold",children:h.exam_type})]}),d.jsx("div",{className:"font-semibold text-xs text-white truncate",children:h.subject_name}),d.jsxs("div",{className:"mt-2 flex items-baseline justify-between pt-2 border-t border-slate-800/80",children:[d.jsxs("div",{className:"text-base font-bold font-mono text-white",children:[h.score," ",d.jsxs("span",{className:"text-[11px] text-slate-400 font-normal",children:["/ ",h.max_marks]})]}),d.jsxs("span",{className:"text-xs font-mono font-bold text-emerald-400",children:[h.percentage,"% (",h.grade||"A",")"]})]})]},p))})]})}if(i.overall_percentage!==void 0||i.records&&((s=i.records[0])==null?void 0:s.attended_classes)!==void 0){const f=i,h=i.records||[];return d.jsxs("div",{className:"my-3 rounded-2xl bg-cyber-950/90 border border-emerald-500/25 p-4 shadow-glass",children:[d.jsxs("div",{className:"flex items-center justify-between mb-3 pb-2 border-b border-cyber-border",children:[d.jsxs("span",{className:"text-xs font-mono font-bold text-emerald-400 flex items-center gap-1.5 uppercase tracking-wider",children:[d.jsx(Lo,{className:"w-4 h-4 text-emerald-400"}),d.jsx("span",{children:"Attendance Intelligence Summary"})]}),f.overall_percentage!==void 0&&d.jsxs("span",{className:"text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40",children:[f.overall_percentage,"% Overall"]})]}),h.length>0&&d.jsx("div",{className:"space-y-2",children:h.map((p,x)=>{const v=p.percentage>=75;return d.jsxs("div",{className:"p-2.5 rounded-xl bg-cyber-900/90 border border-cyber-border flex items-center justify-between text-xs",children:[d.jsxs("div",{className:"truncate mr-3",children:[d.jsx("div",{className:"font-semibold text-slate-200",children:p.subject_name}),d.jsxs("div",{className:"text-[10px] text-slate-400 font-mono",children:[p.subject_code," • ",p.attended_classes," of ",p.total_classes," classes"]})]}),d.jsxs("div",{className:"flex items-center gap-2 flex-shrink-0",children:[d.jsxs("span",{className:`font-mono font-bold ${v?"text-emerald-400":"text-amber-400"}`,children:[p.percentage,"%"]}),d.jsx("span",{className:`p-1 rounded-md ${v?"bg-emerald-500/10 text-emerald-400":"bg-amber-500/10 text-amber-400"}`,children:v?d.jsx(Ps,{className:"w-3.5 h-3.5"}):d.jsx(xv,{className:"w-3.5 h-3.5"})})]})]},x)})})]})}if(i.total_due!==void 0||i.records&&((a=i.records[0])==null?void 0:a.fee_type)!==void 0){const f=i,h=i.records||[];return d.jsxs("div",{className:"my-3 rounded-2xl bg-cyber-950/90 border border-sky-500/25 p-4 shadow-glass",children:[d.jsxs("div",{className:"flex items-center justify-between mb-3 pb-2 border-b border-cyber-border",children:[d.jsxs("span",{className:"text-xs font-mono font-bold text-sky-400 flex items-center gap-1.5 uppercase tracking-wider",children:[d.jsx(jo,{className:"w-4 h-4 text-sky-400"}),d.jsx("span",{children:"Financial Fee Ledger"})]}),f.total_balance!==void 0&&d.jsxs("span",{className:`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full border ${f.total_balance>0?"bg-rose-500/20 text-rose-300 border-rose-500/40":"bg-emerald-500/20 text-emerald-300 border-emerald-500/40"}`,children:["Balance: ₹",(l=f.total_balance)==null?void 0:l.toLocaleString()]})]}),h.length>0&&d.jsx("div",{className:"space-y-2",children:h.map((p,x)=>{var v;return d.jsxs("div",{className:"p-2.5 rounded-xl bg-cyber-900/90 border border-cyber-border flex items-center justify-between text-xs",children:[d.jsxs("div",{children:[d.jsx("div",{className:"font-semibold text-slate-200",children:p.fee_type}),d.jsxs("div",{className:"text-[10px] text-slate-400 font-mono",children:[p.academic_term," • Due: ",p.due_date]})]}),d.jsxs("div",{className:"text-right",children:[d.jsxs("div",{className:"font-mono font-bold text-white",children:["₹",(v=p.amount_due)==null?void 0:v.toLocaleString()]}),d.jsx("span",{className:`text-[9px] font-mono font-bold px-2 py-0.2 rounded-full border ${p.status==="PAID"?"bg-emerald-500/10 text-emerald-400 border-emerald-500/30":"bg-rose-500/10 text-rose-400 border-rose-500/30"}`,children:p.status})]})]},x)})})]})}if(i.records&&((c=i.records[0])==null?void 0:c.period_number)!==void 0){const f=i.records;return d.jsxs("div",{className:"my-3 rounded-2xl bg-cyber-950/90 border border-cyber-border-active p-4 shadow-glass",children:[d.jsxs("div",{className:"flex items-center justify-between mb-3 pb-2 border-b border-cyber-border",children:[d.jsxs("span",{className:"text-xs font-mono font-bold text-sky-400 flex items-center gap-1.5 uppercase tracking-wider",children:[d.jsx(bi,{className:"w-4 h-4 text-sky-400"}),d.jsx("span",{children:"Class Timetable Schedule"})]}),d.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:[f.length," Period",f.length>1?"s":""]})]}),d.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2",children:f.map((h,p)=>d.jsxs("div",{className:"p-2.5 rounded-xl bg-cyber-900/90 border border-cyber-border text-xs",children:[d.jsxs("div",{className:"flex items-center justify-between text-[10px] font-mono mb-1",children:[d.jsxs("span",{className:"text-sky-400 font-bold",children:["Period ",h.period_number," (",h.start_time," - ",h.end_time,")"]}),d.jsxs("span",{className:"text-emerald-400 font-bold",children:["Room ",h.room_number]})]}),d.jsx("div",{className:"font-semibold text-slate-200 truncate",children:h.subject_name}),d.jsx("div",{className:"text-[10px] text-slate-400 mt-1",children:h.faculty_name})]},p))})]})}return null},lC=i=>{const e=i.split(`
`),t=[];let s=[],a=!1;const l=f=>{if(s.length>0){const h=s[0],p=s.slice(1).filter(x=>!x.every(v=>v.trim().match(/^[:\- ]+$/)));t.push(d.jsx("div",{className:"overflow-x-auto my-2.5 rounded-xl border border-cyber-border bg-cyber-950/60",children:d.jsxs("table",{className:"min-w-full text-xs text-left",children:[d.jsx("thead",{className:"bg-cyber-900/90 text-sky-400 font-mono font-semibold border-b border-cyber-border",children:d.jsx("tr",{children:h.map((x,v)=>d.jsx("th",{className:"px-3.5 py-2.5 border-r border-cyber-border/40 last:border-r-0 uppercase tracking-wider text-[11px]",children:c(x.trim())},v))})}),d.jsx("tbody",{className:"divide-y divide-cyber-border/40",children:p.map((x,v)=>d.jsx("tr",{className:"hover:bg-cyber-850/60 transition",children:x.map((g,S)=>d.jsx("td",{className:"px-3.5 py-2.5 text-slate-200 border-r border-cyber-border/30 last:border-r-0 text-xs",children:c(g.trim())},S))},v))})]})},f)),s=[],a=!1}},c=f=>{const h=[],p=/(\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;let x=0,v;for(;(v=p.exec(f))!==null;){v.index>x&&h.push(f.substring(x,v.index));const g=v[0];g.startsWith("**")&&g.endsWith("**")?h.push(d.jsx("strong",{className:"font-bold text-white tracking-tight",children:g.slice(2,-2)},v.index)):g.startsWith("`")&&g.endsWith("`")?h.push(d.jsx("code",{className:"px-1.5 py-0.5 rounded bg-cyber-950 border border-cyber-border text-sky-300 font-mono text-[11px]",children:g.slice(1,-1)},v.index)):g.startsWith("*")&&g.endsWith("*")&&h.push(d.jsx("em",{className:"text-slate-400",children:g.slice(1,-1)},v.index)),x=v.index+g.length}return x<f.length&&h.push(f.substring(x)),h.length>0?h:f};return e.forEach((f,h)=>{const p=f.trim();if(p.startsWith("|")&&p.endsWith("|")){a=!0;const x=p.split("|").slice(1,-1);s.push(x)}else a&&l(`table-${h}`),p.startsWith("### ")?t.push(d.jsxs("h3",{className:"text-sm font-bold text-white mt-3 mb-1.5 flex items-center gap-1.5",children:[d.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-sky-400"}),c(p.replace("### ",""))]},h)):p.startsWith("> ")?t.push(d.jsx("div",{className:"my-2 pl-3.5 py-1.5 border-l-2 border-sky-400 bg-sky-500/10 text-xs text-slate-300 rounded-r-xl",children:c(p.replace("> ",""))},h)):p.startsWith("- ")?t.push(d.jsx("li",{className:"ml-4 text-xs text-slate-200 list-disc my-1 leading-relaxed",children:c(p.replace("- ",""))},h)):p===""?t.push(d.jsx("div",{className:"h-1.5"},h)):t.push(d.jsx("p",{className:"text-xs leading-relaxed text-slate-200 my-1",children:c(p)},h))}),a&&l("table-end"),t},cC=({message:i,onSelectSuggestion:e})=>{const t=i.sender==="user",s=new Date(i.created_at||Date.now()).toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"});return d.jsxs("div",{className:`flex gap-3 my-4 ${t?"flex-row-reverse":"flex-row"} animate-in fade-in slide-in-from-bottom-2 duration-200`,children:[d.jsx("div",{className:`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 shadow-glass ${t?"bg-gradient-to-br from-sky-500 to-indigo-600 text-white shadow-glow-cyan":"bg-cyber-900 border border-cyber-border-active text-sky-400"}`,children:t?d.jsx(Gh,{className:"w-4 h-4"}):d.jsx(jh,{className:"w-4 h-4"})}),d.jsxs("div",{className:`max-w-3xl ${t?"items-end":"items-start"} flex flex-col flex-1 min-w-0`,children:[d.jsx("div",{className:`p-4 rounded-2xl shadow-glass border text-sm relative ${t?"bg-gradient-to-r from-sky-600 to-indigo-700 border-sky-400/40 text-white rounded-tr-none":"bg-cyber-900/90 backdrop-blur-xl border-cyber-border text-slate-100 rounded-tl-none markdown-content w-full"}`,children:t?d.jsx("p",{className:"text-xs sm:text-sm leading-relaxed whitespace-pre-wrap font-medium",children:i.content}):d.jsxs("div",{className:"space-y-1",children:[lC(i.content),i.structured_data&&d.jsx(oC,{data:i.structured_data,intent:i.intent})]})}),!t&&i.debug&&d.jsx("div",{className:"w-full",children:d.jsx(aC,{debug:i.debug})}),!t&&i.suggested_followups&&i.suggested_followups.length>0&&e&&d.jsx("div",{className:"flex flex-wrap gap-1.5 mt-2.5",children:i.suggested_followups.map((a,l)=>d.jsxs("button",{type:"button",onClick:()=>e(a),className:"px-3 py-1 text-[11px] font-medium rounded-full bg-cyber-900/90 hover:bg-sky-500/20 text-slate-300 hover:text-sky-300 border border-cyber-border hover:border-sky-500/40 transition flex items-center gap-1.5 shadow-sm group",children:[d.jsx(An,{className:"w-3 h-3 text-amber-400 group-hover:rotate-12 transition-transform"}),d.jsx("span",{children:a})]},l))}),d.jsxs("div",{className:"flex items-center gap-1 text-[10px] text-slate-400 mt-1 px-1 font-mono",children:[d.jsx(bi,{className:"w-2.5 h-2.5"}),d.jsx("span",{children:s})]})]})]})},uC=({role:i,onSelect:e})=>{const s=(()=>{switch(i){case"student":return[{icon:Ns,title:"Assessment Marks",query:"What did I score in Physics CIA 2?",badge:"Physics CIA 2",color:"text-amber-400 bg-amber-500/10 border-amber-500/30"},{icon:lv,title:"Attendance Check",query:"What is my attendance percentage?",badge:"Eligibility Threshold",color:"text-emerald-400 bg-emerald-500/10 border-emerald-500/30"},{icon:jo,title:"Fee Dues & Ledger",query:"Show my pending fees",badge:"Balance Dues",color:"text-rose-400 bg-rose-500/10 border-rose-500/30"},{icon:bi,title:"Class Routine",query:"What's my timetable today?",badge:"Daily Schedule",color:"text-sky-400 bg-sky-500/10 border-sky-500/30"}];case"faculty":return[{icon:Si,title:"Assigned Batches",query:"Show my assigned classes",badge:"Courses & Batches",color:"text-indigo-400 bg-indigo-500/10 border-indigo-500/30"},{icon:Ls,title:"Student Roster",query:"List students in my DBMS class",badge:"CSE Sem 5 Section A",color:"text-emerald-400 bg-emerald-500/10 border-emerald-500/30"},{icon:bi,title:"Faculty Timetable",query:"Show my timetable for today",badge:"Assigned Slots",color:"text-sky-400 bg-sky-500/10 border-sky-500/30"},{icon:Ns,title:"Class Performance",query:"Show marks for DBMS class",badge:"Assessment Overview",color:"text-amber-400 bg-amber-500/10 border-amber-500/30"}];case"admin":return[{icon:Si,title:"Curriculum Catalog",query:"List all subjects for semester 5",badge:"Department Courses",color:"text-amber-400 bg-amber-500/10 border-amber-500/30"},{icon:bi,title:"Master Schedule",query:"Show timetable for CSE Semester 5",badge:"Timetable Slots",color:"text-sky-400 bg-sky-500/10 border-sky-500/30"},{icon:Zi,title:"System Access & Audits",query:"Show system audit stats",badge:"Audit & RBAC",color:"text-emerald-400 bg-emerald-500/10 border-emerald-500/30"}]}})();return d.jsxs("div",{className:"my-6 max-w-2xl mx-auto",children:[d.jsxs("div",{className:"flex items-center justify-center gap-1.5 text-xs font-mono font-semibold text-slate-400 mb-3 uppercase tracking-wider",children:[d.jsx(An,{className:"w-3.5 h-3.5 text-sky-400"}),d.jsx("span",{children:"Suggested AI Telemetry Queries"})]}),d.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-2.5",children:s.map((a,l)=>{const c=a.icon;return d.jsxs("button",{type:"button",onClick:()=>e(a.query),className:"p-3.5 rounded-2xl bg-cyber-900/80 hover:bg-cyber-850 border border-cyber-border hover:border-sky-500/40 text-left transition flex items-center justify-between group shadow-sm",children:[d.jsxs("div",{className:"flex items-center gap-3",children:[d.jsx("div",{className:`p-2 rounded-xl border flex-shrink-0 ${a.color}`,children:d.jsx(c,{className:"w-4 h-4"})}),d.jsxs("div",{className:"min-w-0",children:[d.jsx("div",{className:"text-xs font-bold text-slate-200 group-hover:text-sky-300 transition truncate",children:a.title}),d.jsxs("div",{className:"text-[11px] text-slate-400 font-mono truncate",children:['"',a.query,'"']})]})]}),d.jsx(zh,{className:"w-3.5 h-3.5 text-slate-500 group-hover:text-sky-400 group-hover:translate-x-1 transition flex-shrink-0 ml-2"})]},l)})})]})},dC=({initialQuery:i,onClearInitialQuery:e})=>{const{user:t}=ui(),[s,a]=we.useState([]),[l,c]=we.useState(""),[f,h]=we.useState(!1),[p,x]=we.useState(null),[v,g]=we.useState([]),[S,M]=we.useState(!1),[E,b]=we.useState("idle"),[y,P]=we.useState(!0),R=we.useRef(null),A=we.useRef(null),I=()=>{var ne;(ne=R.current)==null||ne.scrollIntoView({behavior:"smooth"})};we.useEffect(()=>{I()},[s,f]);const L=async()=>{try{const ne=await Xt.get("/chat/sessions");g(ne.data),ne.data.length>0&&!p&&k(ne.data[0].id)}catch(ne){console.error("Failed to load chat sessions:",ne)}},k=async ne=>{try{const B=await Xt.get(`/chat/sessions/${ne}`);x(ne),a(B.data.messages||[])}catch(B){console.error("Failed to load session messages:",B)}},T=()=>{x(null),a([]),M(!1),b("idle")},U=async(ne,B)=>{ne.stopPropagation();try{await Xt.delete(`/chat/sessions/${B}`),g(ie=>ie.filter(X=>X.id!==B)),p===B&&T()}catch(ie){console.error("Failed to delete session:",ie)}};we.useEffect(()=>{L()},[t]),we.useEffect(()=>{i&&(z(i),e&&e())},[i]);const z=async ne=>{var X,W,le;const B=ne||l.trim();if(!B||f)return;c(""),b("processing");const ie={id:Date.now(),sender:"user",content:B,created_at:new Date().toISOString()};a(q=>[...q,ie]),h(!0);try{const D=(await Xt.post("/chat/message",{message:B,session_id:p,reset_context:S})).data;x(D.session_id),M(!1),b("response"),setTimeout(()=>b("idle"),3e3);const Y={id:D.message_id,sender:"assistant",content:D.response,intent:D.intent,confidence:D.confidence,entities:D.entities,structured_data:D.data,suggested_followups:D.suggested_followups,debug:D.debug,was_authorized:D.authorized,latency_ms:(X=D.debug)==null?void 0:X.latency_ms,created_at:D.created_at};a(Se=>[...Se,Y]),L()}catch(q){b("error"),setTimeout(()=>b("idle"),3e3);const D={id:Date.now()+1,sender:"assistant",content:"⚠️ "+(((le=(W=q.response)==null?void 0:W.data)==null?void 0:le.detail)||"An error occurred while connecting to the ERP assistant."),created_at:new Date().toISOString()};a(Y=>[...Y,D])}finally{h(!1)}},j=ne=>{ne.key==="Enter"&&!ne.shiftKey&&(ne.preventDefault(),z())},Z=()=>{E!=="processing"&&b("input")},fe=()=>{E==="input"&&b("idle")};return d.jsxs("div",{className:"flex h-[calc(100vh-8.5rem)] sm:h-[calc(100vh-7.5rem)] rounded-2xl border border-cyber-border bg-cyber-950/90 backdrop-blur-2xl overflow-hidden shadow-glass relative",children:[d.jsxs("aside",{className:`border-r border-cyber-border bg-cyber-900/60 backdrop-blur-xl transition-all duration-300 flex flex-col z-20 ${y?"w-64":"w-0 border-r-0"} overflow-hidden`,children:[d.jsx("div",{className:"p-3 border-b border-cyber-border flex items-center justify-between gap-2",children:d.jsxs("button",{type:"button",onClick:T,className:"flex-1 flex items-center justify-center gap-2 py-2 px-3 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 text-white font-bold text-xs transition shadow-glow-cyan",children:[d.jsx($A,{className:"w-4 h-4"}),d.jsx("span",{children:"New Chat Session"})]})}),d.jsxs("div",{className:"flex-1 overflow-y-auto p-2 space-y-1",children:[d.jsx("div",{className:"px-2 py-1 text-[10px] font-mono font-semibold text-slate-400 uppercase tracking-widest",children:"Recent Telemetry Logs"}),v.length===0?d.jsx("div",{className:"p-4 text-center text-xs text-slate-400 font-mono",children:"No previous chat history"}):v.map(ne=>d.jsxs("div",{onClick:()=>k(ne.id),className:`group w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-left text-xs cursor-pointer transition ${p===ne.id?"bg-sky-500/20 text-white font-semibold border border-sky-500/40 shadow-glow-cyan":"text-slate-300 hover:bg-cyber-850 hover:text-white border border-transparent"}`,children:[d.jsxs("div",{className:"flex items-center gap-2 truncate min-w-0",children:[d.jsx(pv,{className:"w-3.5 h-3.5 flex-shrink-0 text-sky-400"}),d.jsx("span",{className:"truncate",children:ne.title})]}),d.jsx("button",{type:"button",onClick:B=>U(B,ne.id),className:"opacity-0 group-hover:opacity-100 p-1 hover:text-rose-400 text-slate-500 transition ml-1 flex-shrink-0",title:"Delete chat session",children:d.jsx(eC,{className:"w-3 h-3"})})]},ne.id))]})]}),d.jsxs("main",{className:"flex-1 flex flex-col h-full bg-cyber-950/80 relative min-w-0",children:[d.jsxs("div",{className:"px-4 py-2.5 border-b border-cyber-border bg-cyber-900/50 backdrop-blur-md flex items-center justify-between text-xs",children:[d.jsxs("div",{className:"flex items-center gap-2",children:[d.jsx("button",{type:"button",onClick:()=>P(!y),className:"p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-cyber-850 border border-cyber-border transition",title:y?"Collapse sessions":"Expand sessions",children:y?d.jsx(uv,{className:"w-3.5 h-3.5"}):d.jsx(Co,{className:"w-3.5 h-3.5"})}),d.jsxs("div",{className:"flex items-center gap-1.5 text-[11px] font-mono text-slate-300",children:[d.jsx("span",{className:"w-2 h-2 rounded-full bg-sky-400 animate-pulse"}),d.jsx("span",{children:"Multi-Turn Contextual Vector Memory"})]})]}),d.jsx("div",{className:"flex items-center gap-2",children:d.jsxs("button",{type:"button",onClick:()=>M(!S),className:`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-mono transition ${S?"bg-rose-500/20 text-rose-300 border border-rose-500/40 shadow-glow-rose":"text-slate-400 hover:text-slate-200 bg-cyber-900 border border-cyber-border"}`,title:"Toggle fresh conversational context for next query",children:[d.jsx(ZA,{className:`w-3 h-3 ${S?"animate-spin":""}`}),d.jsx("span",{children:S?"Context Will Reset":"Reset Context"})]})})]}),d.jsx("div",{className:"flex-1 overflow-y-auto p-4 sm:p-6",children:d.jsx("div",{className:"max-w-4xl mx-auto",children:s.length===0?d.jsxs("div",{className:"py-6 sm:py-10 text-center select-none animate-in fade-in zoom-in-95 duration-300",children:[d.jsx("div",{className:"flex items-center justify-center my-2",children:d.jsx(Bh,{state:E,size:"lg",interactive:!0})}),d.jsxs("div",{className:"inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-xs font-mono text-sky-400 mt-2 mb-3",children:[d.jsx($c,{className:"w-3.5 h-3.5"}),d.jsx("span",{children:"COLLEGE ERP AI OPERATING CORE"})]}),d.jsx("h1",{className:"text-2xl sm:text-3xl font-extrabold text-white tracking-tight",children:"How can I assist your academic journey?"}),d.jsx("p",{className:"text-xs sm:text-sm text-slate-400 mt-2 max-w-md mx-auto leading-relaxed",children:"Ask natural questions about Marks, Attendance eligibility, Fee dues, Master timetables, or Teaching schedules."}),t&&d.jsx(uC,{role:t.role,onSelect:ne=>z(ne)})]}):d.jsxs("div",{children:[s.map(ne=>d.jsx(cC,{message:ne,onSelectSuggestion:B=>z(B)},ne.id)),f&&d.jsxs("div",{className:"flex gap-3 my-4 animate-in fade-in duration-200",children:[d.jsx("div",{className:"w-9 h-9 rounded-xl bg-cyber-900 border border-sky-500/40 text-sky-400 flex items-center justify-center shadow-glow-cyan flex-shrink-0",children:d.jsx(jh,{className:"w-4 h-4 animate-spin-slow"})}),d.jsxs("div",{className:"p-4 rounded-2xl rounded-tl-none bg-cyber-900/90 border border-cyber-border text-xs text-slate-300 flex items-center gap-3 shadow-glass",children:[d.jsxs("div",{className:"flex items-center gap-1.5",children:[d.jsx("span",{className:"w-2 h-2 rounded-full bg-sky-400 animate-bounce",style:{animationDelay:"0ms"}}),d.jsx("span",{className:"w-2 h-2 rounded-full bg-sky-400 animate-bounce",style:{animationDelay:"150ms"}}),d.jsx("span",{className:"w-2 h-2 rounded-full bg-sky-400 animate-bounce",style:{animationDelay:"300ms"}})]}),d.jsx("span",{className:"font-mono text-sky-300",children:"Neural Vector Intent Classification & ERP Database Telemetry..."})]})]}),d.jsx("div",{ref:R})]})})}),d.jsx("div",{className:"p-3 sm:p-4 border-t border-cyber-border bg-cyber-950/90 backdrop-blur-2xl",children:d.jsxs("div",{className:"max-w-4xl mx-auto",children:[d.jsxs("div",{className:"relative flex items-center",children:[d.jsx("input",{ref:A,type:"text",value:l,onChange:ne=>c(ne.target.value),onKeyDown:j,onFocus:Z,onBlur:fe,placeholder:"Ask about marks, attendance percentage, pending fees, today's schedule...",disabled:f,className:"w-full pl-5 pr-14 py-3.5 bg-cyber-900/90 border border-cyber-border rounded-2xl text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 focus:ring-1 focus:ring-sky-400 shadow-inner transition"}),d.jsx("button",{type:"button",onClick:()=>z(),disabled:!l.trim()||f,className:"absolute right-2.5 p-2.5 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-400 hover:to-indigo-500 active:from-sky-600 active:to-indigo-700 text-white transition disabled:opacity-30 disabled:cursor-not-allowed shadow-glow-cyan",title:"Send Command (Enter)","aria-label":"Send Query",children:d.jsx(JA,{className:"w-4 h-4"})})]}),d.jsxs("div",{className:"flex items-center justify-between text-[10px] text-slate-400 mt-2 px-1 font-mono",children:[d.jsxs("div",{className:"flex items-center gap-1.5",children:[d.jsx(An,{className:"w-3 h-3 text-sky-400"}),d.jsx("span",{children:"AI NLP Model: sentence-transformers/all-MiniLM-L6-v2"})]}),d.jsx("span",{className:"hidden sm:inline",children:"Press Enter to Send"})]})]})})]})]})},$r=({category:i,title:e,description:t,icon:s,badge:a,actions:l})=>d.jsxs("div",{className:"flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-cyber-border",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center gap-2 mb-1.5",children:[i&&d.jsxs("span",{className:"text-[11px] font-mono font-semibold uppercase tracking-widest text-sky-400 flex items-center gap-1",children:[d.jsx("span",{className:"w-1.5 h-1.5 rounded-full bg-sky-400 animate-pulse"}),i]}),a&&d.jsx("span",{className:"px-2 py-0.5 rounded-md bg-brand-500/10 border border-brand-500/30 text-[10px] font-mono text-brand-300",children:a})]}),d.jsxs("h1",{className:"text-xl sm:text-2xl font-bold text-white tracking-tight flex items-center gap-2.5",children:[s&&d.jsx(s,{className:"w-6 h-6 text-sky-400 flex-shrink-0"}),d.jsx("span",{className:"cyber-gradient-text",children:e})]}),t&&d.jsx("p",{className:"text-xs sm:text-sm text-slate-400 mt-1 max-w-2xl",children:t})]}),l&&d.jsx("div",{className:"flex items-center gap-2.5 flex-shrink-0",children:l})]}),fC=({onAskAI:i})=>{const{user:e}=ui(),[t,s]=we.useState([]),[a,l]=we.useState(!0),[c,f]=we.useState("ALL"),[h,p]=we.useState(""),[x,v]=we.useState("cards"),g=async()=>{l(!0);try{const R=await Xt.get("/erp/marks");s(R.data.records||[])}catch(R){console.error("Failed to fetch marks:",R)}finally{l(!1)}};we.useEffect(()=>{g()},[e]);const S=t.length,M=S>0?(t.reduce((R,A)=>R+A.percentage,0)/S).toFixed(1):"0",E=S>0?Math.max(...t.map(R=>R.percentage)):0,b=t.filter(R=>R.percentage>=85).length,y=["ALL",...Array.from(new Set(t.map(R=>R.exam_type)))],P=t.filter(R=>{const A=c==="ALL"||R.exam_type===c,I=R.subject_name.toLowerCase().includes(h.toLowerCase())||R.subject_code.toLowerCase().includes(h.toLowerCase());return A&&I});return d.jsxs("div",{className:"space-y-6",children:[d.jsx($r,{category:"ACADEMIC TELEMETRY",title:"Examination & Assessment Records",description:"Continuous internal assessments (CIA), grade points, and performance analytics.",icon:Ns,actions:i&&d.jsxs("button",{type:"button",onClick:()=>i("What did I score in Physics CIA 2?"),className:"px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan",children:[d.jsx(An,{className:"w-4 h-4 text-amber-400"}),d.jsx("span",{children:"Query Marks via AI"})]})}),d.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:[d.jsx(Vt,{title:"Average Score",value:`${M}%`,subtitle:"Cumulative internal aggregate",icon:mv,accentColor:"amber",badge:{text:"ACADEMIC GPA",variant:"warning"}}),d.jsx(Vt,{title:"Highest Score",value:`${E}%`,subtitle:"Peak assessment performance",icon:Ns,accentColor:"emerald",badge:{text:"TOP PERCENTILE",variant:"success"}}),d.jsx(Vt,{title:"Total Evaluations",value:S,subtitle:"Recorded examination papers",icon:Si,accentColor:"cyan",badge:{text:"VERIFIED",variant:"info"}}),d.jsx(Vt,{title:"Distinctions (>= 85%)",value:b,subtitle:"Exemplary grade achievements",icon:Ps,accentColor:"purple",badge:{text:"HONORS",variant:"purple"}})]}),d.jsx(qt,{className:"p-4",children:d.jsxs("div",{className:"flex flex-col sm:flex-row items-center justify-between gap-4",children:[d.jsxs("div",{className:"relative w-full sm:w-72",children:[d.jsx(Hh,{className:"w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"}),d.jsx("input",{type:"text",value:h,onChange:R=>p(R.target.value),placeholder:"Search course or code...",className:"w-full pl-10 pr-4 py-2 rounded-xl bg-cyber-950/80 border border-cyber-border text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition"})]}),d.jsx("div",{className:"flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0",children:y.map(R=>d.jsx("button",{type:"button",onClick:()=>f(R),className:`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition whitespace-nowrap ${c===R?"bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-glow-cyan":"text-slate-400 hover:text-slate-200 hover:bg-cyber-850 border border-transparent"}`,children:R},R))}),d.jsxs("div",{className:"hidden md:flex items-center space-x-1 bg-cyber-950 p-1 rounded-xl border border-cyber-border",children:[d.jsx("button",{type:"button",onClick:()=>v("cards"),className:`px-2.5 py-1 rounded-lg text-xs font-medium transition ${x==="cards"?"bg-sky-500/20 text-sky-300":"text-slate-400"}`,children:"Cards"}),d.jsx("button",{type:"button",onClick:()=>v("table"),className:`px-2.5 py-1 rounded-lg text-xs font-medium transition ${x==="table"?"bg-sky-500/20 text-sky-300":"text-slate-400"}`,children:"Table"})]})]})}),a?d.jsxs("div",{className:"p-12 text-center text-xs text-slate-400 font-mono",children:[d.jsx("div",{className:"w-8 h-8 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"}),d.jsx("span",{children:"Synchronizing Assessment Records..."})]}):P.length===0?d.jsx(qt,{className:"p-12 text-center text-slate-400 text-xs",children:"No examination records match your filter criteria."}):x==="cards"?d.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",children:P.map(R=>d.jsxs(qt,{className:"p-5 hover:border-amber-500/40 group flex flex-col justify-between",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center justify-between mb-2.5",children:[d.jsx("span",{className:"font-mono text-xs text-sky-300 font-bold px-2.5 py-0.5 rounded-lg bg-sky-500/10 border border-sky-500/25",children:R.subject_code}),d.jsx("span",{className:"px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 font-mono text-[11px] font-bold",children:R.exam_type})]}),d.jsx("h3",{className:"font-bold text-sm text-white group-hover:text-amber-300 transition line-clamp-1",children:R.subject_name}),d.jsxs("div",{className:"mt-4 flex items-baseline justify-between",children:[d.jsxs("div",{children:[d.jsx("span",{className:"text-3xl font-black text-white font-mono tracking-tight",children:R.score}),d.jsxs("span",{className:"text-xs text-slate-400 font-mono font-medium",children:[" / ",R.max_marks]})]}),d.jsxs("span",{className:`px-2.5 py-1 rounded-xl text-xs font-mono font-bold border ${R.percentage>=85?"bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shadow-glow-emerald":R.percentage>=60?"bg-amber-500/10 text-amber-400 border-amber-500/30":"bg-rose-500/10 text-rose-400 border-rose-500/30"}`,children:["Grade ",R.grade||"A"," (",R.percentage,"%)"]})]}),d.jsx("div",{className:"w-full h-2 bg-slate-800 rounded-full overflow-hidden mt-3",children:d.jsx("div",{className:`h-full rounded-full transition-all duration-700 ${R.percentage>=85?"bg-emerald-400":R.percentage>=60?"bg-amber-400":"bg-rose-400"}`,style:{width:`${Math.min(100,R.percentage)}%`}})})]}),d.jsxs("div",{className:"mt-4 pt-3 border-t border-cyber-border flex items-center justify-between text-[11px] text-slate-400",children:[d.jsx("span",{className:"italic truncate",children:R.remarks||"Evaluated"}),i&&d.jsxs("button",{type:"button",onClick:()=>i(`Tell me about my score in ${R.subject_name}`),className:"text-sky-400 hover:text-sky-300 font-mono flex items-center gap-1 flex-shrink-0 ml-2",children:[d.jsx(An,{className:"w-3 h-3"}),d.jsx("span",{children:"AI Insight"})]})]})]},R.id))}):d.jsx(qt,{className:"p-0 overflow-hidden",children:d.jsx("div",{className:"overflow-x-auto",children:d.jsxs("table",{className:"w-full text-xs text-left",children:[d.jsx("thead",{className:"bg-cyber-900/90 text-sky-400 font-mono font-semibold border-b border-cyber-border",children:d.jsxs("tr",{children:[d.jsx("th",{className:"px-5 py-3.5",children:"Subject"}),d.jsx("th",{className:"px-4 py-3.5",children:"Code"}),d.jsx("th",{className:"px-4 py-3.5",children:"Exam"}),d.jsx("th",{className:"px-4 py-3.5",children:"Score"}),d.jsx("th",{className:"px-4 py-3.5",children:"Max Marks"}),d.jsx("th",{className:"px-4 py-3.5",children:"Percentage"}),d.jsx("th",{className:"px-4 py-3.5",children:"Grade"}),d.jsx("th",{className:"px-5 py-3.5",children:"Remarks"})]})}),d.jsx("tbody",{className:"divide-y divide-cyber-border/40 font-mono",children:P.map(R=>d.jsxs("tr",{className:"hover:bg-cyber-850/50 transition",children:[d.jsx("td",{className:"px-5 py-3.5 font-sans font-semibold text-slate-200",children:R.subject_name}),d.jsx("td",{className:"px-4 py-3.5 text-sky-400 font-bold",children:R.subject_code}),d.jsx("td",{className:"px-4 py-3.5",children:d.jsx("span",{className:"px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px]",children:R.exam_type})}),d.jsx("td",{className:"px-4 py-3.5 font-bold text-white text-sm",children:R.score}),d.jsx("td",{className:"px-4 py-3.5 text-slate-400",children:R.max_marks}),d.jsxs("td",{className:"px-4 py-3.5 font-bold text-emerald-400",children:[R.percentage,"%"]}),d.jsx("td",{className:"px-4 py-3.5 font-bold text-amber-400",children:R.grade||"-"}),d.jsx("td",{className:"px-5 py-3.5 font-sans text-slate-400 italic",children:R.remarks||"Standard Assessment"})]},R.id))})]})})})]})},hC=({onAskAI:i})=>{const{user:e}=ui(),[t,s]=we.useState([]),[a,l]=we.useState(null),[c,f]=we.useState(!0),h=async()=>{f(!0);try{const S=await Xt.get("/erp/attendance");s(S.data.records||[]),l(S.data)}catch(S){console.error("Failed to fetch attendance:",S)}finally{f(!1)}};we.useEffect(()=>{h()},[e]);const p=(a==null?void 0:a.overall_percentage)??(t.length>0?(t.reduce((S,M)=>S+M.attended_classes,0)/Math.max(1,t.reduce((S,M)=>S+M.total_classes,0))*100).toFixed(1):"91.25"),x=(a==null?void 0:a.total_classes_attended)??t.reduce((S,M)=>S+M.attended_classes,0),v=(a==null?void 0:a.total_classes_held)??t.reduce((S,M)=>S+M.total_classes,0),g=Number(p)>=75;return d.jsxs("div",{className:"space-y-6",children:[d.jsx($r,{category:"ACADEMIC TELEMETRY",title:"Attendance Analytics & Eligibility",description:"Course attendance percentages, examination eligibility thresholds, and class telemetry.",icon:Lo,actions:i&&d.jsxs("button",{type:"button",onClick:()=>i("What is my attendance percentage?"),className:"px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan",children:[d.jsx(An,{className:"w-4 h-4 text-emerald-400"}),d.jsx("span",{children:"Query Attendance via AI"})]})}),d.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-6",children:[d.jsxs(qt,{className:"flex flex-col items-center justify-center text-center p-6 border-emerald-500/20 bg-gradient-to-b from-cyber-900/90 to-emerald-950/20",children:[d.jsx("div",{className:"text-xs font-mono font-bold uppercase tracking-wider text-emerald-400 mb-3",children:"Cumulative Academic Attendance"}),d.jsx(_v,{percentage:Number(p),size:180,strokeWidth:14,color:g?"emerald":"amber",label:"Overall Score",sublabel:"Threshold: 75%"}),d.jsxs("div",{className:"mt-4 pt-3 border-t border-cyber-border w-full flex items-center justify-between text-xs",children:[d.jsx("span",{className:"text-slate-400 font-mono",children:"Exam Hall Ticket:"}),d.jsx("span",{className:`font-bold font-mono px-2.5 py-0.5 rounded-full border ${g?"bg-emerald-500/10 text-emerald-400 border-emerald-500/30":"bg-rose-500/10 text-rose-400 border-rose-500/30"}`,children:g?"ELIGIBLE":"CONDONATION REQ"})]})]}),d.jsxs("div",{className:"lg:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4",children:[d.jsx(Vt,{title:"Classes Attended / Held",value:`${x} / ${v}`,subtitle:"Lectures, practicals & tutorials",icon:Si,accentColor:"cyan",badge:{text:"TOTAL SESSIONS",variant:"info"}}),d.jsx(Vt,{title:"Attendance Compliance",value:g?"Compliant":"Shortage",subtitle:"University regulation >= 75%",icon:Zi,accentColor:g?"emerald":"rose",badge:{text:g?"NO CONDONATION":"SHORTAGE ALERT",variant:g?"success":"danger"}}),d.jsx(Vt,{title:"Enrolled Subjects",value:t.length,subtitle:"Active semester curriculum",icon:Lo,accentColor:"purple",badge:{text:"SEMESTER 5",variant:"purple"}}),d.jsx(Vt,{title:"Safe Absence Margin",value:Math.max(0,Math.floor(x-v*.75)),subtitle:"Estimated classes can safely skip",icon:mv,accentColor:"emerald",badge:{text:"SAFE BUFFER",variant:"success"}})]})]}),d.jsxs(qt,{className:"p-5",children:[d.jsxs("div",{className:"flex items-center justify-between mb-4 pb-3 border-b border-cyber-border",children:[d.jsxs("div",{children:[d.jsx("div",{className:"text-xs font-mono font-semibold uppercase tracking-wider text-slate-400",children:"Course-wise Telemetry"}),d.jsx("h3",{className:"text-base font-bold text-white tracking-tight mt-0.5",children:"Subject Attendance & Threshold Compliance"})]}),d.jsxs("span",{className:"text-xs font-mono text-slate-400",children:[t.length," Subjects Tracked"]})]}),c?d.jsxs("div",{className:"p-12 text-center text-xs text-slate-400 font-mono",children:[d.jsx("div",{className:"w-8 h-8 border-2 border-emerald-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"}),d.jsx("span",{children:"Calculating Attendance Percentages..."})]}):d.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:t.map(S=>{const M=S.percentage>=75;return d.jsxs("div",{className:`p-4 rounded-2xl bg-cyber-950/80 border transition-all ${M?"border-cyber-border hover:border-emerald-500/40":"border-rose-500/30 hover:border-rose-500/50"}`,children:[d.jsxs("div",{className:"flex items-start justify-between mb-2",children:[d.jsxs("div",{children:[d.jsx("span",{className:"font-mono text-xs text-sky-400 font-bold px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20",children:S.subject_code}),d.jsx("h4",{className:"font-bold text-sm text-white mt-1.5 line-clamp-1",children:S.subject_name})]}),d.jsxs("div",{className:"text-right",children:[d.jsxs("div",{className:`text-xl font-bold font-mono ${M?"text-emerald-400":"text-rose-400"}`,children:[S.percentage,"%"]}),d.jsxs("span",{className:`inline-flex items-center gap-1 text-[10px] font-mono font-bold px-2 py-0.2 rounded-full border ${M?"bg-emerald-500/10 text-emerald-400 border-emerald-500/30":"bg-rose-500/10 text-rose-400 border-rose-500/30"}`,children:[M?d.jsx(Ps,{className:"w-3 h-3"}):d.jsx(xv,{className:"w-3 h-3"}),S.status]})]})]}),d.jsxs("div",{className:"mt-3",children:[d.jsxs("div",{className:"flex items-center justify-between text-[11px] font-mono text-slate-400 mb-1",children:[d.jsxs("span",{children:["Attended: ",d.jsx("strong",{className:"text-white",children:S.attended_classes})]}),d.jsxs("span",{children:["Total Held: ",d.jsx("strong",{className:"text-white",children:S.total_classes})]})]}),d.jsx("div",{className:"w-full h-2 bg-slate-800 rounded-full overflow-hidden",children:d.jsx("div",{className:`h-full rounded-full transition-all duration-700 ${M?"bg-emerald-400":"bg-rose-400"}`,style:{width:`${Math.min(100,S.percentage)}%`}})})]})]},S.id)})})]})]})},pC=({onAskAI:i})=>{const{user:e}=ui(),[t,s]=we.useState([]),[a,l]=we.useState(null),[c,f]=we.useState(!0),[h,p]=we.useState("ALL"),x=async()=>{f(!0);try{const E=await Xt.get("/erp/fees");s(E.data.records||[]),l(E.data)}catch(E){console.error("Failed to fetch fees:",E)}finally{f(!1)}};we.useEffect(()=>{x()},[e]);const v=(a==null?void 0:a.total_due)||t.reduce((E,b)=>E+b.amount_due,0),g=(a==null?void 0:a.total_paid)||t.reduce((E,b)=>E+b.amount_paid,0),S=(a==null?void 0:a.total_balance)??t.reduce((E,b)=>E+b.balance_amount,0),M=t.filter(E=>h==="ALL"?!0:E.status===h);return d.jsxs("div",{className:"space-y-6",children:[d.jsx($r,{category:"FINANCE & ACCOUNTS",title:"Fee Ledger & Billing Telemetry",description:"Tuition billing, term instalments, payment receipts, and balance dues.",icon:jo,actions:i&&d.jsxs("button",{type:"button",onClick:()=>i("Show my pending fees"),className:"px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan",children:[d.jsx(An,{className:"w-4 h-4 text-amber-400"}),d.jsx("span",{children:"Query Fees via AI"})]})}),d.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[d.jsx(Vt,{title:"Total Billed Amount",value:`₹${v.toLocaleString()}`,subtitle:"Academic year curriculum dues",icon:YA,accentColor:"cyan",badge:{text:"TOTAL BILLED",variant:"info"}}),d.jsx(Vt,{title:"Total Amount Settled",value:`₹${g.toLocaleString()}`,subtitle:"Cleared bank transactions",icon:Ps,accentColor:"emerald",badge:{text:"PAID & VERIFIED",variant:"success"}}),d.jsx(Vt,{title:"Outstanding Balance",value:`₹${S.toLocaleString()}`,subtitle:S>0?"Pending payment required":"No outstanding balances",icon:Vh,accentColor:S>0?"rose":"emerald",badge:{text:S>0?"PAYMENT DUE":"NO DUES CLEARANCE",variant:S>0?"danger":"success"}})]}),d.jsx("div",{className:"flex items-center gap-2 border-b border-cyber-border pb-2",children:["ALL","PENDING","PAID","OVERDUE"].map(E=>d.jsxs("button",{type:"button",onClick:()=>p(E),className:`px-3 py-1.5 rounded-xl text-xs font-mono font-semibold transition ${h===E?"bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-glow-cyan":"text-slate-400 hover:text-slate-200"}`,children:[E," (",E==="ALL"?t.length:t.filter(b=>b.status===E).length,")"]},E))}),c?d.jsxs("div",{className:"p-12 text-center text-xs text-slate-400 font-mono",children:[d.jsx("div",{className:"w-8 h-8 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"}),d.jsx("span",{children:"Fetching Financial Records..."})]}):M.length===0?d.jsx(qt,{className:"p-12 text-center text-slate-400 text-xs",children:"No fee records found for the selected status."}):d.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:M.map(E=>{const b=E.status==="PAID";return d.jsxs(qt,{className:`p-5 hover:border-sky-500/40 ${b?"border-emerald-500/20":"border-rose-500/25"}`,children:[d.jsxs("div",{className:"flex items-start justify-between mb-3",children:[d.jsxs("div",{children:[d.jsx("span",{className:"text-xs font-mono font-bold text-sky-400 px-2 py-0.5 rounded bg-sky-500/10 border border-sky-500/20",children:E.academic_term}),d.jsx("h3",{className:"font-bold text-base text-white mt-1.5",children:E.fee_type})]}),d.jsxs("span",{className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold border ${b?"bg-emerald-500/10 text-emerald-400 border-emerald-500/30":"bg-rose-500/10 text-rose-400 border-rose-500/30 shadow-glow-rose"}`,children:[b?d.jsx(Ps,{className:"w-3.5 h-3.5"}):d.jsx(bi,{className:"w-3.5 h-3.5"}),E.status]})]}),d.jsxs("div",{className:"grid grid-cols-3 gap-2 my-3 p-3 rounded-xl bg-cyber-950/80 border border-cyber-border text-center font-mono",children:[d.jsxs("div",{children:[d.jsx("div",{className:"text-[10px] text-slate-400 uppercase",children:"Amount Due"}),d.jsxs("div",{className:"text-sm font-bold text-white mt-0.5",children:["₹",E.amount_due.toLocaleString()]})]}),d.jsxs("div",{children:[d.jsx("div",{className:"text-[10px] text-slate-400 uppercase",children:"Amount Paid"}),d.jsxs("div",{className:"text-sm font-bold text-emerald-400 mt-0.5",children:["₹",E.amount_paid.toLocaleString()]})]}),d.jsxs("div",{children:[d.jsx("div",{className:"text-[10px] text-slate-400 uppercase",children:"Balance"}),d.jsxs("div",{className:`text-sm font-bold mt-0.5 ${E.balance_amount>0?"text-rose-400":"text-slate-300"}`,children:["₹",E.balance_amount.toLocaleString()]})]})]}),d.jsxs("div",{className:"flex items-center justify-between text-xs text-slate-400 font-mono mt-3 pt-2 border-t border-cyber-border",children:[d.jsxs("span",{className:"flex items-center gap-1",children:[d.jsx(lv,{className:"w-3.5 h-3.5 text-sky-400"}),d.jsxs("span",{children:["Due Date: ",E.due_date]})]}),E.payment_date&&d.jsxs("span",{className:"text-emerald-400",children:["Paid: ",E.payment_date]})]})]},E.id)})})]})},mC=({onAskAI:i})=>{const{user:e}=ui(),[t,s]=we.useState([]),[a,l]=we.useState(!0),c=["Monday","Tuesday","Wednesday","Thursday","Friday"],f=new Intl.DateTimeFormat("en-US",{weekday:"long"}).format(new Date),h=c.includes(f)?f:"Monday",[p,x]=we.useState(h),v=async()=>{l(!0);try{const S=await Xt.get("/erp/timetable");s(S.data.records||[])}catch(S){console.error("Failed to fetch timetable:",S)}finally{l(!1)}};we.useEffect(()=>{v()},[e]);const g=t.filter(S=>S.day_of_week.toLowerCase()===p.toLowerCase()).sort((S,M)=>S.period_number-M.period_number);return d.jsxs("div",{className:"space-y-6",children:[d.jsx($r,{category:"ACADEMIC OPERATIONS",title:"Weekly Timetable & Schedule",description:"Daily class timings, lecture hall locations, and assigned faculty instructors.",icon:bi,actions:i&&d.jsxs("button",{type:"button",onClick:()=>i("What's my timetable today?"),className:"px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan",children:[d.jsx(An,{className:"w-4 h-4 text-sky-400"}),d.jsx("span",{children:"Ask Schedule via AI"})]})}),d.jsx(qt,{className:"p-2",children:d.jsx("div",{className:"flex items-center gap-2 overflow-x-auto",children:c.map(S=>{const M=p===S,E=f===S,b=t.filter(y=>y.day_of_week.toLowerCase()===S.toLowerCase()).length;return d.jsxs("button",{type:"button",onClick:()=>x(S),className:`flex-1 min-w-[120px] py-3 px-4 rounded-xl text-xs font-bold transition-all flex flex-col items-center gap-1 relative ${M?"bg-sky-500/20 text-white border border-sky-500/40 shadow-glow-cyan":"text-slate-400 hover:text-white hover:bg-cyber-850 border border-transparent"}`,children:[d.jsxs("div",{className:"flex items-center gap-1.5",children:[d.jsx("span",{children:S}),E&&d.jsx("span",{className:"w-2 h-2 rounded-full bg-emerald-400 animate-pulse"})]}),d.jsxs("span",{className:"text-[10px] font-mono font-normal text-slate-400",children:[b," Lecture",b>1?"s":""]}),M&&d.jsx("span",{className:"absolute bottom-0 inset-x-4 h-0.5 bg-sky-400 rounded-full"})]},S)})})}),a?d.jsxs("div",{className:"p-12 text-center text-xs text-slate-400 font-mono",children:[d.jsx("div",{className:"w-8 h-8 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"}),d.jsx("span",{children:"Synchronizing Classroom Timetable..."})]}):g.length===0?d.jsxs(qt,{className:"p-12 text-center text-slate-400 text-xs",children:["No scheduled classes on ",p,"."]}):d.jsx("div",{className:"space-y-3",children:g.map(S=>d.jsxs(qt,{className:"p-4 sm:p-5 hover:border-sky-500/40 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 group",children:[d.jsxs("div",{className:"flex items-center gap-4",children:[d.jsxs("div",{className:"w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 text-sky-400 flex flex-col items-center justify-center flex-shrink-0 group-hover:scale-105 transition shadow-sm",children:[d.jsx("span",{className:"text-[10px] font-mono uppercase font-bold text-slate-400",children:"Period"}),d.jsx("span",{className:"text-base font-bold font-mono text-white leading-none",children:S.period_number})]}),d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center gap-2 mb-1",children:[d.jsx("span",{className:"font-mono text-xs text-sky-400 font-bold px-2 py-0.2 rounded bg-sky-500/10 border border-sky-500/20",children:S.subject_code}),d.jsxs("span",{className:"text-xs font-mono text-slate-400 flex items-center gap-1",children:[d.jsx(bi,{className:"w-3 h-3 text-slate-400"}),S.start_time," - ",S.end_time]})]}),d.jsx("h3",{className:"font-bold text-sm sm:text-base text-white group-hover:text-sky-300 transition",children:S.subject_name})]})]}),d.jsxs("div",{className:"flex items-center gap-3 sm:gap-4 justify-between sm:justify-end pt-3 sm:pt-0 border-t sm:border-t-0 border-cyber-border",children:[d.jsxs("div",{className:"flex items-center gap-1.5 text-xs text-slate-300",children:[d.jsx(Gh,{className:"w-3.5 h-3.5 text-slate-400"}),d.jsx("span",{children:S.faculty_name})]}),d.jsxs("div",{className:"flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyber-950 border border-cyber-border text-xs font-mono font-bold text-emerald-400",children:[d.jsx(XA,{className:"w-3.5 h-3.5"}),d.jsxs("span",{children:["Room ",S.room_number]})]})]})]},S.id))})]})},xC=({onAskAI:i})=>{const{user:e}=ui(),[t,s]=we.useState([]),[a,l]=we.useState(!0),[c,f]=we.useState(""),h=async()=>{l(!0);try{const x=await Xt.get("/erp/subjects");s(x.data.records||[])}catch(x){console.error("Failed to fetch subjects:",x)}finally{l(!1)}};we.useEffect(()=>{h()},[e]);const p=t.filter(x=>x.name.toLowerCase().includes(c.toLowerCase())||x.code.toLowerCase().includes(c.toLowerCase())||x.department.toLowerCase().includes(c.toLowerCase()));return d.jsxs("div",{className:"space-y-6",children:[d.jsx($r,{category:"ACADEMIC OPERATIONS",title:"Curriculum & Course Catalog",description:"Department course registries, credit point allocations, and semester curriculum tracks.",icon:Si,actions:i&&d.jsxs("button",{type:"button",onClick:()=>i("List all subjects for semester 5"),className:"px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan",children:[d.jsx(An,{className:"w-4 h-4 text-sky-400"}),d.jsx("span",{children:"Query Curriculum via AI"})]})}),d.jsx(qt,{className:"p-4",children:d.jsxs("div",{className:"relative max-w-md",children:[d.jsx(Hh,{className:"w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2"}),d.jsx("input",{type:"text",value:c,onChange:x=>f(x.target.value),placeholder:"Search subjects by name, code or department...",className:"w-full pl-10 pr-4 py-2 rounded-xl bg-cyber-950/80 border border-cyber-border text-xs text-white placeholder-slate-500 focus:outline-none focus:border-sky-400 transition"})]})}),a?d.jsxs("div",{className:"p-12 text-center text-xs text-slate-400 font-mono",children:[d.jsx("div",{className:"w-8 h-8 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"}),d.jsx("span",{children:"Fetching Course Curriculum Catalog..."})]}):p.length===0?d.jsx(qt,{className:"p-12 text-center text-slate-400 text-xs",children:"No courses found matching your query."}):d.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",children:p.map(x=>d.jsxs(qt,{className:"p-5 hover:border-sky-500/40 transition group flex flex-col justify-between",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center justify-between mb-3",children:[d.jsx("span",{className:"font-mono text-xs text-sky-300 font-bold px-2.5 py-0.5 rounded-lg bg-sky-500/10 border border-sky-500/25",children:x.code}),d.jsxs("span",{className:"px-2.5 py-0.5 rounded-full bg-cyber-950 border border-cyber-border text-amber-400 font-mono text-[11px] font-bold",children:[x.credits," Credits"]})]}),d.jsx("h3",{className:"font-bold text-sm sm:text-base text-white group-hover:text-sky-300 transition",children:x.name})]}),d.jsxs("div",{className:"mt-4 pt-3 border-t border-cyber-border flex items-center justify-between text-xs text-slate-400 font-mono",children:[d.jsxs("span",{className:"flex items-center gap-1",children:[d.jsx(Yc,{className:"w-3.5 h-3.5 text-sky-400"}),d.jsxs("span",{children:["Semester ",x.semester]})]}),d.jsx("span",{className:"truncate max-w-[140px]",children:x.department})]})]},x.id))})]})},gC=({onAskAI:i})=>{var f,h;const{user:e}=ui(),[t,s]=we.useState([]),[a,l]=we.useState(!0),c=async()=>{l(!0);try{const p=await Xt.get("/erp/faculty-classes");s(p.data.records||p.data||[])}catch(p){console.error("Failed to fetch faculty classes:",p)}finally{l(!1)}};return we.useEffect(()=>{c()},[e]),d.jsxs("div",{className:"space-y-6",children:[d.jsx($r,{category:"FACULTY COMMAND",title:"Assigned Teaching Modules & Batches",description:"Assigned department course loads, student section allocations, and classroom rosters.",icon:Ls,actions:i&&d.jsxs("button",{type:"button",onClick:()=>i("Show my assigned classes"),className:"px-3.5 py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 border border-sky-500/40 text-sky-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-cyan",children:[d.jsx(An,{className:"w-4 h-4 text-sky-400"}),d.jsx("span",{children:"Query Classes via AI"})]})}),d.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-3 gap-4",children:[d.jsx(Vt,{title:"Allocated Modules",value:t.length||2,subtitle:"Current academic term load",icon:Si,accentColor:"purple",badge:{text:"TEACHING LOAD",variant:"purple"}}),d.jsx(Vt,{title:"Total Student Reach",value:"~120 Students",subtitle:"Enrolled batch strength",icon:Ls,accentColor:"emerald",badge:{text:"ROSTER ACTIVE",variant:"success"}}),d.jsx(Vt,{title:"Department",value:((f=e==null?void 0:e.faculty_profile)==null?void 0:f.department)||"Computer Science",subtitle:`ID: ${((h=e==null?void 0:e.faculty_profile)==null?void 0:h.employee_id)||"FAC2021001"}`,icon:gr,accentColor:"cyan",badge:{text:"FACULTY PROFILE",variant:"info"}})]}),a?d.jsxs("div",{className:"p-12 text-center text-xs text-slate-400 font-mono",children:[d.jsx("div",{className:"w-8 h-8 border-2 border-purple-400 border-t-transparent rounded-full animate-spin mx-auto mb-3"}),d.jsx("span",{children:"Synchronizing Faculty Class Allocations..."})]}):t.length===0?d.jsx(qt,{className:"p-12 text-center text-slate-400 text-xs",children:"No faculty class allocations found for your profile."}):d.jsx("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-4",children:t.map((p,x)=>d.jsxs(qt,{className:"p-5 hover:border-purple-500/40 transition group flex flex-col justify-between",children:[d.jsxs("div",{children:[d.jsxs("div",{className:"flex items-center justify-between mb-3",children:[d.jsx("span",{className:"font-mono text-xs text-purple-300 font-bold px-2.5 py-0.5 rounded-lg bg-purple-500/10 border border-purple-500/25",children:p.subject_code||"CS501"}),d.jsxs("span",{className:"px-2.5 py-0.5 rounded-full bg-cyber-950 border border-cyber-border text-slate-300 font-mono text-[11px] font-bold",children:["Section ",p.section||"A"]})]}),d.jsx("h3",{className:"font-bold text-base text-white group-hover:text-purple-300 transition",children:p.subject_name||"Database Management Systems"})]}),d.jsxs("div",{className:"mt-4 pt-3 border-t border-cyber-border grid grid-cols-2 gap-2 text-xs font-mono text-slate-400",children:[d.jsxs("div",{className:"flex items-center gap-1.5",children:[d.jsx(Yc,{className:"w-3.5 h-3.5 text-purple-400"}),d.jsxs("span",{children:["Semester ",p.semester]})]}),d.jsxs("div",{className:"flex items-center gap-1.5 justify-end",children:[d.jsx(gr,{className:"w-3.5 h-3.5 text-emerald-400"}),d.jsx("span",{children:p.department})]})]})]},p.id||x))})]})},vC=()=>{const[i,e]=we.useState([]),[t,s]=we.useState(null),[a,l]=we.useState([]),[c,f]=we.useState(!1),[h,p]=we.useState("audit"),[x,v]=we.useState("ALL"),g=async()=>{f(!0);try{const[M,E,b]=await Promise.all([Xt.get("/admin/audit-logs?limit=50"),Xt.get("/admin/stats"),Xt.get("/admin/users")]);e(M.data.records||[]),s(E.data),l(b.data||[])}catch(M){console.error("Failed to load admin data:",M)}finally{f(!1)}};we.useEffect(()=>{g()},[]);const S=i.filter(M=>x==="ALL"?!0:M.status===x);return d.jsxs("div",{className:"space-y-6",children:[d.jsx($r,{category:"GOVERNANCE & AUDIT",title:"System Security & Access Audit Trail",description:"Cryptographic RBAC query verification logs, NLP pipeline telemetry, and user identity management.",icon:Zi,actions:d.jsxs("button",{type:"button",onClick:g,disabled:c,className:"px-3.5 py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 font-semibold text-xs transition flex items-center gap-2 shadow-glow-amber",children:[d.jsx(KA,{className:`w-3.5 h-3.5 ${c?"animate-spin":""}`}),d.jsx("span",{children:"Refresh Audit Trail"})]})}),t&&d.jsxs("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4",children:[d.jsx(Vt,{title:"Total Registered Users",value:t.total_users,subtitle:`${t.total_students} Students, ${t.total_faculty} Faculty`,icon:Ls,accentColor:"cyan",badge:{text:"IDENTITY MATRIX",variant:"info"}}),d.jsx(Vt,{title:"NLP Chat Messages",value:t.total_chat_messages,subtitle:"Semantic intent classifications",icon:pv,accentColor:"purple",badge:{text:"NLP ACTIVE",variant:"purple"}}),d.jsx(Vt,{title:"RBAC Audit Events",value:t.total_audit_events,subtitle:"Access policy verifications",icon:Zi,accentColor:"emerald",badge:{text:"100% AUDITED",variant:"success"}}),d.jsx(Vt,{title:"Top NLP Intent",value:Object.keys(t.intent_distribution||{})[0]||"GET_MARKS",subtitle:"Most frequent query category",icon:ov,accentColor:"amber",badge:{text:"SEMANTIC HIGH",variant:"warning"}})]}),d.jsxs("div",{className:"flex items-center justify-between border-b border-cyber-border pb-2",children:[d.jsxs("div",{className:"flex space-x-2",children:[d.jsx("button",{type:"button",onClick:()=>p("audit"),className:`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition ${h==="audit"?"bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-glow-amber":"text-slate-400 hover:text-slate-200"}`,children:"Live Security Audit Trail"}),d.jsxs("button",{type:"button",onClick:()=>p("users"),className:`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition ${h==="users"?"bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-glow-amber":"text-slate-400 hover:text-slate-200"}`,children:["System User Directory (",a.length,")"]}),d.jsx("button",{type:"button",onClick:()=>p("intents"),className:`px-3.5 py-2 rounded-xl text-xs font-mono font-bold transition ${h==="intents"?"bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-glow-amber":"text-slate-400 hover:text-slate-200"}`,children:"Intent Vector Space"})]}),h==="audit"&&d.jsx("div",{className:"flex items-center gap-1",children:["ALL","SUCCESS","DENIED"].map(M=>d.jsx("button",{type:"button",onClick:()=>v(M),className:`px-2.5 py-1 rounded-lg text-[10px] font-mono transition ${x===M?"bg-cyber-850 text-white border border-cyber-border":"text-slate-400 hover:text-slate-300"}`,children:M},M))})]}),h==="audit"&&d.jsx(qt,{className:"p-0 overflow-hidden",children:d.jsx("div",{className:"overflow-x-auto",children:d.jsxs("table",{className:"w-full text-xs text-left",children:[d.jsx("thead",{className:"bg-cyber-900/90 text-amber-400 font-mono font-semibold border-b border-cyber-border",children:d.jsxs("tr",{children:[d.jsx("th",{className:"px-4 py-3.5",children:"Timestamp"}),d.jsx("th",{className:"px-4 py-3.5",children:"User Identity"}),d.jsx("th",{className:"px-4 py-3.5",children:"Action Code"}),d.jsx("th",{className:"px-4 py-3.5",children:"Target Resource"}),d.jsx("th",{className:"px-4 py-3.5",children:"Policy Status"}),d.jsx("th",{className:"px-4 py-3.5",children:"Payload Details"})]})}),d.jsx("tbody",{className:"divide-y divide-cyber-border/40 font-mono text-[11px]",children:S.map(M=>{const E=M.status==="SUCCESS",b=M.status==="DENIED";return d.jsxs("tr",{className:"hover:bg-cyber-850/50 transition",children:[d.jsxs("td",{className:"px-4 py-3 text-slate-400",children:[new Date(M.timestamp).toLocaleTimeString()," •"," ",new Date(M.timestamp).toLocaleDateString()]}),d.jsx("td",{className:"px-4 py-3 text-white font-sans font-medium",children:M.user_name}),d.jsx("td",{className:"px-4 py-3 text-sky-400 font-bold",children:M.action}),d.jsx("td",{className:"px-4 py-3 text-slate-300",children:M.resource}),d.jsx("td",{className:"px-4 py-3",children:d.jsxs("span",{className:`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${E?"bg-emerald-500/10 text-emerald-400 border-emerald-500/30":b?"bg-rose-500/10 text-rose-400 border-rose-500/30 shadow-glow-rose":"bg-amber-500/10 text-amber-400 border-amber-500/30"}`,children:[E?d.jsx(dv,{className:"w-3 h-3"}):d.jsx(Vh,{className:"w-3 h-3"}),M.status]})}),d.jsx("td",{className:"px-4 py-3 text-slate-400 max-w-xs truncate font-mono text-[10px]",children:JSON.stringify(M.details)})]},M.id)})})]})})}),h==="users"&&d.jsx(qt,{className:"p-0 overflow-hidden",children:d.jsx("div",{className:"overflow-x-auto",children:d.jsxs("table",{className:"w-full text-xs text-left",children:[d.jsx("thead",{className:"bg-cyber-900/90 text-amber-400 font-mono font-semibold border-b border-cyber-border",children:d.jsxs("tr",{children:[d.jsx("th",{className:"px-5 py-3.5",children:"ID"}),d.jsx("th",{className:"px-5 py-3.5",children:"Full Name"}),d.jsx("th",{className:"px-5 py-3.5",children:"Email Address"}),d.jsx("th",{className:"px-5 py-3.5",children:"Role"}),d.jsx("th",{className:"px-5 py-3.5",children:"Account Status"})]})}),d.jsx("tbody",{className:"divide-y divide-cyber-border/40 font-mono",children:a.map(M=>d.jsxs("tr",{className:"hover:bg-cyber-850/50 transition",children:[d.jsxs("td",{className:"px-5 py-3.5 text-slate-400 font-bold",children:["#",M.id]}),d.jsx("td",{className:"px-5 py-3.5 font-sans font-bold text-white",children:M.full_name}),d.jsx("td",{className:"px-5 py-3.5 text-sky-400",children:M.email}),d.jsx("td",{className:"px-5 py-3.5",children:d.jsx("span",{className:"px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-200 text-[10px] uppercase font-bold",children:M.role})}),d.jsx("td",{className:"px-5 py-3.5",children:d.jsx("span",{className:"px-2.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold",children:"ACTIVE"})})]},M.id))})]})})}),h==="intents"&&(t==null?void 0:t.intent_distribution)&&d.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4",children:Object.entries(t.intent_distribution).map(([M,E])=>d.jsxs(qt,{className:"p-4",children:[d.jsxs("div",{className:"flex items-center justify-between mb-2",children:[d.jsx("span",{className:"font-mono text-xs text-sky-400 font-bold",children:M}),d.jsx($c,{className:"w-4 h-4 text-purple-400"})]}),d.jsxs("div",{className:"text-2xl font-bold font-mono text-white mt-1",children:[E," queries"]}),d.jsx("div",{className:"text-[10px] text-slate-400 mt-1",children:"Vector Semantic Space"})]},M))})]})},_C=()=>{const{user:i}=ui(),[e,t]=we.useState(null);if(we.useEffect(()=>{(async()=>{try{const f=await Xt.get("/erp/profile");t(f.data)}catch(f){console.error("Failed to fetch detailed profile:",f)}})()},[i]),!i)return null;const s=(e==null?void 0:e.student_profile)||i.student_profile,a=(e==null?void 0:e.faculty_profile)||i.faculty_profile,l=[{scope:"Assessments & Marks",description:"Read internal assessment marks and continuous grades",allowedRoles:["student","faculty","admin"],currentAllowed:!0},{scope:"Attendance Analytics",description:"View attendance percentage, thresholds, and subject breakdown",allowedRoles:["student","faculty","admin"],currentAllowed:!0},{scope:"Fee Ledger & Payments",description:"Access billing ledger, payment receipts, and balance dues",allowedRoles:["student","admin"],currentAllowed:i.role!=="faculty"},{scope:"Classroom Timetable",description:"Access master schedules, period allocations, and room registries",allowedRoles:["student","faculty","admin"],currentAllowed:!0},{scope:"Faculty Batch Allocations",description:"Access faculty teaching course loads and class rosters",allowedRoles:["faculty","admin"],currentAllowed:i.role==="faculty"||i.role==="admin"},{scope:"Security Audit Trail & Governance",description:"Inspect cryptographic audit logs and user access events",allowedRoles:["admin"],currentAllowed:i.role==="admin"}];return d.jsxs("div",{className:"space-y-6",children:[d.jsx($r,{category:"IDENTITY & ACCESS",title:"Academic Identity Dossier",description:"Verified student/faculty profile, department credentials, and cryptographic RBAC security clearances.",icon:gv}),d.jsx(qt,{className:"p-6 border-sky-500/20 bg-gradient-to-r from-cyber-900/90 via-cyber-850/80 to-sky-950/20",children:d.jsxs("div",{className:"flex flex-col sm:flex-row items-center sm:items-start gap-6",children:[d.jsx("div",{className:"w-20 h-20 rounded-3xl bg-gradient-to-br from-sky-500 to-indigo-600 p-1 flex-shrink-0 shadow-glow-cyan",children:d.jsx("div",{className:"w-full h-full bg-cyber-950 rounded-[22px] flex items-center justify-center text-2xl font-black text-white font-mono",children:i.full_name.charAt(0)})}),d.jsxs("div",{className:"flex-1 text-center sm:text-left space-y-2",children:[d.jsxs("div",{className:"flex flex-wrap items-center justify-center sm:justify-start gap-2.5",children:[d.jsx("h2",{className:"text-xl sm:text-2xl font-extrabold text-white tracking-tight",children:i.full_name}),d.jsx(mh,{role:i.role})]}),d.jsxs("div",{className:"flex flex-wrap items-center justify-center sm:justify-start gap-4 text-xs text-slate-400 font-mono",children:[d.jsxs("span",{className:"flex items-center gap-1.5",children:[d.jsx(hv,{className:"w-3.5 h-3.5 text-sky-400"}),d.jsx("span",{children:i.email})]}),(s==null?void 0:s.register_number)&&d.jsxs("span",{className:"flex items-center gap-1.5",children:[d.jsx(gr,{className:"w-3.5 h-3.5 text-emerald-400"}),d.jsxs("span",{children:["Reg: ",d.jsx("strong",{children:s.register_number})]})]}),(a==null?void 0:a.employee_id)&&d.jsxs("span",{className:"flex items-center gap-1.5",children:[d.jsx(Si,{className:"w-3.5 h-3.5 text-indigo-400"}),d.jsxs("span",{children:["Emp ID: ",d.jsx("strong",{children:a.employee_id})]})]})]})]})]})}),d.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[d.jsxs(qt,{className:"p-6",children:[d.jsxs("div",{className:"flex items-center justify-between mb-4 pb-3 border-b border-cyber-border",children:[d.jsxs("h3",{className:"font-bold text-sm text-white flex items-center gap-2",children:[d.jsx(gr,{className:"w-4 h-4 text-sky-400"}),d.jsx("span",{children:"Academic Enrollment Details"})]}),d.jsx("span",{className:"text-[11px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20",children:"ACTIVE ENROLLED"})]}),d.jsxs("div",{className:"space-y-3 text-xs",children:[d.jsxs("div",{className:"flex justify-between py-2 border-b border-cyber-border/50",children:[d.jsx("span",{className:"text-slate-400",children:"Department"}),d.jsx("span",{className:"font-semibold text-white font-mono",children:(s==null?void 0:s.department)||(a==null?void 0:a.department)||"Computer Science and Engineering"})]}),s&&d.jsxs(d.Fragment,{children:[d.jsxs("div",{className:"flex justify-between py-2 border-b border-cyber-border/50",children:[d.jsx("span",{className:"text-slate-400",children:"Current Semester"}),d.jsxs("span",{className:"font-semibold text-white font-mono",children:["Semester ",s.semester," • Section ",s.section]})]}),d.jsxs("div",{className:"flex justify-between py-2 border-b border-cyber-border/50",children:[d.jsx("span",{className:"text-slate-400",children:"Academic Year"}),d.jsx("span",{className:"font-semibold text-white font-mono",children:s.academic_year||"2024-2025"})]}),s.date_of_birth&&d.jsxs("div",{className:"flex justify-between py-2 border-b border-cyber-border/50",children:[d.jsx("span",{className:"text-slate-400",children:"Date of Birth"}),d.jsx("span",{className:"font-semibold text-white font-mono",children:s.date_of_birth})]}),s.contact_number&&d.jsxs("div",{className:"flex justify-between py-2 border-b border-cyber-border/50",children:[d.jsx("span",{className:"text-slate-400",children:"Contact Number"}),d.jsx("span",{className:"font-semibold text-white font-mono",children:s.contact_number})]}),s.address&&d.jsxs("div",{className:"flex justify-between py-2 border-b border-cyber-border/50",children:[d.jsx("span",{className:"text-slate-400",children:"Campus Address"}),d.jsx("span",{className:"font-semibold text-white font-mono",children:s.address})]})]}),a&&d.jsxs(d.Fragment,{children:[d.jsxs("div",{className:"flex justify-between py-2 border-b border-cyber-border/50",children:[d.jsx("span",{className:"text-slate-400",children:"Designation"}),d.jsx("span",{className:"font-semibold text-white font-mono",children:a.designation})]}),a.qualification&&d.jsxs("div",{className:"flex justify-between py-2 border-b border-cyber-border/50",children:[d.jsx("span",{className:"text-slate-400",children:"Highest Qualification"}),d.jsx("span",{className:"font-semibold text-white font-mono",children:a.qualification})]}),a.contact_number&&d.jsxs("div",{className:"flex justify-between py-2 border-b border-cyber-border/50",children:[d.jsx("span",{className:"text-slate-400",children:"Direct Contact"}),d.jsx("span",{className:"font-semibold text-white font-mono",children:a.contact_number})]})]})]})]}),d.jsxs(qt,{className:"p-6",children:[d.jsxs("div",{className:"flex items-center justify-between mb-4 pb-3 border-b border-cyber-border",children:[d.jsxs("h3",{className:"font-bold text-sm text-white flex items-center gap-2",children:[d.jsx(Zi,{className:"w-4 h-4 text-emerald-400"}),d.jsx("span",{children:"RBAC Cryptographic Permissions"})]}),d.jsx("span",{className:"text-[11px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20",children:"JWT VERIFIED"})]}),d.jsx("div",{className:"space-y-2.5",children:l.map((c,f)=>d.jsxs("div",{className:"p-3 rounded-xl bg-cyber-950/80 border border-cyber-border flex items-center justify-between text-xs",children:[d.jsxs("div",{children:[d.jsx("div",{className:"font-semibold text-white",children:c.scope}),d.jsx("div",{className:"text-[10px] text-slate-400 font-mono mt-0.5",children:c.description})]}),d.jsx("div",{className:"flex-shrink-0 ml-2",children:c.currentAllowed?d.jsxs("span",{className:"inline-flex items-center gap-1 text-[10px] font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/30",children:[d.jsx(Ps,{className:"w-3 h-3"})," ALLOWED"]}):d.jsxs("span",{className:"inline-flex items-center gap-1 text-[10px] font-mono font-bold text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-full border border-rose-500/30",children:[d.jsx(fv,{className:"w-3 h-3"})," RESTRICTED"]})})]},f))})]})]})]})},yC=()=>{const{isAuthenticated:i,isLoading:e}=ui(),[t,s]=we.useState("overview"),[a,l]=we.useState(null),c=f=>{l(f),s("chat")};return e?d.jsxs("div",{className:"min-h-screen bg-cyber-950 flex flex-col items-center justify-center text-slate-400 relative overflow-hidden select-none",children:[d.jsx("div",{className:"absolute w-72 h-72 rounded-full bg-sky-500/10 blur-3xl pointer-events-none animate-pulse-slow"}),d.jsxs("div",{className:"relative z-10 flex flex-col items-center",children:[d.jsx("div",{className:"w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 p-0.5 flex items-center justify-center shadow-glow-cyan mb-4 animate-bounce",children:d.jsx("div",{className:"w-full h-full bg-cyber-950 rounded-[14px] flex items-center justify-center",children:d.jsx(An,{className:"w-6 h-6 text-sky-400"})})}),d.jsx("div",{className:"text-sm font-bold font-mono text-white tracking-wider",children:"COLLEGE ERP AI MATRIX"}),d.jsx("div",{className:"text-xs text-sky-400/80 font-mono mt-1",children:"Establishing Secure Cryptographic Telemetry..."})]})]}):i?d.jsxs(rC,{currentView:t,onViewChange:s,children:[t==="overview"&&d.jsx(sC,{onNavigate:s,onAskAI:c}),t==="chat"&&d.jsx(dC,{initialQuery:a,onClearInitialQuery:()=>l(null)}),t==="marks"&&d.jsx(fC,{onAskAI:c}),t==="attendance"&&d.jsx(hC,{onAskAI:c}),t==="fees"&&d.jsx(pC,{onAskAI:c}),t==="timetable"&&d.jsx(mC,{onAskAI:c}),t==="subjects"&&d.jsx(xC,{onAskAI:c}),t==="faculty_classes"&&d.jsx(gC,{onAskAI:c}),t==="admin"&&d.jsx(vC,{}),t==="profile"&&d.jsx(_C,{})]}):d.jsx(tC,{isOpen:!0})};function bC(){return d.jsx(yS,{children:d.jsx(yC,{})})}ly.createRoot(document.getElementById("root")).render(d.jsx(ty.StrictMode,{children:d.jsx(bC,{})}));
