var __assign=this&&this.__assign||function(){__assign=Object.assign||function(r){for(var n,i=1,t=arguments.length;i<t;i++){n=arguments[i];for(var e in n)if(Object.prototype.hasOwnProperty.call(n,e))r[e]=n[e]}return r};return __assign.apply(this,arguments)};var __rest=this&&this.__rest||function(r,n){var i={};for(var t in r)if(Object.prototype.hasOwnProperty.call(r,t)&&n.indexOf(t)<0)i[t]=r[t];if(r!=null&&typeof Object.getOwnPropertySymbols==="function")for(var e=0,t=Object.getOwnPropertySymbols(r);e<t.length;e++){if(n.indexOf(t[e])<0&&Object.prototype.propertyIsEnumerable.call(r,t[e]))i[t[e]]=r[t[e]]}return i};var __spreadArray=this&&this.__spreadArray||function(r,n,i){if(i||arguments.length===2)for(var t=0,e=n.length,f;t<e;t++){if(f||!(t in n)){if(!f)f=Array.prototype.slice.call(n,0,t);f[t]=n[t]}}return r.concat(f||Array.prototype.slice.call(n))};System.register([],(function(r){"use strict";return{execute:function(){
/**
             * Pass Through (PT) support.
             *
             * A PT section describes the attributes that should be added to a component
             * section, for example `box`, `input` or `label`. Section values can be plain
             * objects or functions that receive the component context.
             */
var n=function(r){return r!==null&&typeof r==="object"&&!Array.isArray(r)};
/**
             * Builds a class string from strings, arrays and objects. Falsy entries are
             * ignored; object keys are included when their value is truthy.
             */var i=r("c",(function(){var r=[];for(var i=0;i<arguments.length;i++){r[i]=arguments[i]}var t=[];var e=function(r){if(!r){return}if(typeof r==="string"||typeof r==="number"){t.push(String(r));return}if(Array.isArray(r)){r.forEach(e);return}if(n(r)){Object.entries(r).forEach((function(r){var n=r[0],i=r[1];if(i){t.push(n)}}))}};r.forEach(e);return t.join(" ").trim()}));var t=function(r,n){var t=i(r,n);return t||undefined};var e=function(r,i){if(r===undefined){return i}if(i===undefined){return r}if(n(r)&&n(i)){return __assign(__assign({},r),i)}return"".concat(r,";").concat(i)};
/**
             * Resolves an object or function section into a plain attributes object.
             */var f=function(r,n){var i;if(!r){return{}}if(Array.isArray(r)){return r.reduce((function(r,i){return u(r,f(i,n))}),{})}if(typeof r==="function"){return(i=r(n))!==null&&i!==void 0?i:{}}return __assign({},r)};
/**
             * Merges two resolved PT objects. `class` and `style` are combined, while all
             * other attributes from `override` win.
             */var u=function(r,n){if(r===void 0){r={}}if(n===void 0){n={}}var i=__assign(__assign({},r),n);if(r.class!==undefined||n.class!==undefined){i.class=t(r.class,n.class)}if(r.style!==undefined||n.style!==undefined){i.style=e(r.style,n.style)}if(r.part!==undefined||n.part!==undefined){i.part=t(r.part,n.part)}return i};
/**
             * Resolves the effective PT attributes for one component section.
             *
             * Merge order is global (`pt[component][section]`) followed by the instance
             * `pt` prop, so an instance can extend or override the global configuration.
             */var a=r("g",(function(r,n,i,t,e){var a;if(e===void 0){e={}}var o=(a=e===null||e===void 0?void 0:e[r])===null||a===void 0?void 0:a[n];var v=i===null||i===void 0?void 0:i[n];return u(f(o,t),f(v,t))}));var o=r("s",(function(r){if(r===void 0){r={}}var n=r.class,i=r.style,t=r.part,e=__rest(r,["class","style","part"]);return{attrs:e,class:n,style:i,part:t}}));
/**
             * Merges inline styles coming from `anyStyle` and PT.
             */var v=r("m",(function(){var r=[];for(var i=0;i<arguments.length;i++){r[i]=arguments[i]}var t=r.filter((function(r){return r!==undefined&&r!==null&&r!==""}));if(!t.length){return undefined}if(t.every(n)){return Object.assign.apply(Object,__spreadArray([{}],t,false))}return t.map((function(r){return n(r)?Object.entries(r).map((function(r){var n=r[0],i=r[1];return"".concat(n,":").concat(i)})).join(";"):r})).join(";")}))}}}));