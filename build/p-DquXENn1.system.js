var __assign=this&&this.__assign||function(){__assign=Object.assign||function(r){for(var n,t=1,e=arguments.length;t<e;t++){n=arguments[t];for(var i in n)if(Object.prototype.hasOwnProperty.call(n,i))r[i]=n[i]}return r};return __assign.apply(this,arguments)};var __rest=this&&this.__rest||function(r,n){var t={};for(var e in r)if(Object.prototype.hasOwnProperty.call(r,e)&&n.indexOf(e)<0)t[e]=r[e];if(r!=null&&typeof Object.getOwnPropertySymbols==="function")for(var i=0,e=Object.getOwnPropertySymbols(r);i<e.length;i++){if(n.indexOf(e[i])<0&&Object.prototype.propertyIsEnumerable.call(r,e[i]))t[e[i]]=r[e[i]]}return t};var __spreadArray=this&&this.__spreadArray||function(r,n,t){if(t||arguments.length===2)for(var e=0,i=n.length,u;e<i;e++){if(u||!(e in n)){if(!u)u=Array.prototype.slice.call(n,0,e);u[e]=n[e]}}return r.concat(u||Array.prototype.slice.call(n))};System.register(["./p-B8gNu_tp.system.js"],(function(r){"use strict";var n;return{setters:[function(r){n=r.e}],execute:function(){
/**
             * This method is used to add a hidden input to a host element that contains
             * a Shadow DOM. It does not add the input inside of the Shadow root which
             * allows it to be picked up inside of forms. It should contain the same
             * values as the host element.
             *
             * @param always Add a hidden input even if the container does not use Shadow
             * @param container The element where the input will be added
             * @param name The name of the input
             * @param value The value of the input
             * @param disabled If true, the input is disabled
             */
var t=r("r",(function(r,n,t,e,i){{var u=n.querySelector("input.aux-input");if(!u){u=n.ownerDocument.createElement("input");u.type="hidden";u.classList.add("aux-input");n.appendChild(u)}u.disabled=i;u.name=t;u.value=e||""}}));var e=r("h",(function(r){return!!r.shadowRoot&&!!r.attachShadow}));var i=r("b",(function(r,n,t,e){if(typeof window!=="undefined"){var i=window;var u=i&&i.AnywhereUI&&i.AnywhereUI.config;if(u){var f=typeof u.get==="function"?u.get("_ael"):u._ael;if(f){return f(r,n,t,e)}else if(u._ael){return u._ael(r,n,t,e)}}}return r.addEventListener(n,t,e)}));var u=r("d",(function(r,n,t,e){if(typeof window!=="undefined"){var i=window;var u=i&&i.AnywhereUI&&i.AnywhereUI.config;if(u){var f=typeof u.get==="function"?u.get("_rel"):u._rel;if(f){return f(r,n,t,e)}else if(u._rel){return u._rel(r,n,t,e)}}}return r.removeEventListener(n,t,e)}));
/**
             * Patched version of requestAnimationFrame that avoids ngzone
             * Use only when you know ngzone should not run
             */var f=r("e",(function(r){if(typeof __zone_symbol__requestAnimationFrame==="function"){return __zone_symbol__requestAnimationFrame(r)}if(typeof requestAnimationFrame==="function"){return requestAnimationFrame(r)}return setTimeout(r)}));
/**
             * Elements inside of web components sometimes need to inherit global attributes
             * set on the host. For example, the inner input in `ion-input` should inherit
             * the `title` attribute that developers set directly on `ion-input`. This
             * helper function should be called in componentWillLoad and assigned to a variable
             * that is later used in the render function.
             *
             * This does not need to be reactive as changing attributes on the host element
             * does not trigger a re-render.
             */var a=r("i",(function(r,n){if(n===void 0){n=[]}var t={};n.forEach((function(n){if(r.hasAttribute(n)){var e=r.getAttribute(n);if(e!==null){t[n]=r.getAttribute(n)}r.removeAttribute(n)}}));return t}));
/**
             * Pass Through (PT) support.
             *
             * A PT section describes the attributes that should be added to a component
             * section, for example `box`, `input` or `label`. Section values can be plain
             * objects or functions that receive the component context.
             */var o=function(r){return r!==null&&typeof r==="object"&&!Array.isArray(r)};
/**
             * Builds a class string from strings, arrays and objects. Falsy entries are
             * ignored; object keys are included when their value is truthy.
             */var v=r("c",(function(){var r=[];for(var n=0;n<arguments.length;n++){r[n]=arguments[n]}var t=[];var e=function(r){if(!r){return}if(typeof r==="string"||typeof r==="number"){t.push(String(r));return}if(Array.isArray(r)){r.forEach(e);return}if(o(r)){Object.entries(r).forEach((function(r){var n=r[0],e=r[1];if(e){t.push(n)}}))}};r.forEach(e);return t.join(" ").trim()}));var s=function(r,n){var t=v(r,n);return t||undefined};var c=function(r,n){if(r===undefined){return n}if(n===undefined){return r}if(o(r)&&o(n)){return __assign(__assign({},r),n)}return"".concat(r,";").concat(n)};
/**
             * Resolves an object or function section into a plain attributes object.
             */var d=function(r,n){var t;if(!r){return{}}if(Array.isArray(r)){return r.reduce((function(r,t){return l(r,d(t,n))}),{})}if(typeof r==="function"){return(t=r(n))!==null&&t!==void 0?t:{}}return __assign({},r)};
/**
             * Merges two resolved PT objects. `class` and `style` are combined, while all
             * other attributes from `override` win.
             */var l=function(r,n){if(r===void 0){r={}}if(n===void 0){n={}}var t=__assign(__assign({},r),n);if(r.class!==undefined||n.class!==undefined){t.class=s(r.class,n.class)}if(r.style!==undefined||n.style!==undefined){t.style=c(r.style,n.style)}if(r.part!==undefined||n.part!==undefined){t.part=s(r.part,n.part)}return t};
/**
             * Resolves the effective PT attributes for one component section.
             *
             * Merge order is global (`pt[component][section]`) followed by the instance
             * `pt` prop, so an instance can extend or override the global configuration.
             */var y=r("g",(function(r,n,t,e,i){var u;if(i===void 0){i={}}var f=(u=i===null||i===void 0?void 0:i[r])===null||u===void 0?void 0:u[n];var a=t===null||t===void 0?void 0:t[n];return l(d(f,e),d(a,e))}));var _=r("s",(function(r){if(r===void 0){r={}}var n=r.class,t=r.style,e=r.part,i=__rest(r,["class","style","part"]);return{attrs:i,class:n,style:t,part:e}}));
/**
             * Merges inline styles coming from `anyStyle` and PT.
             */var p=r("m",(function(){var r=[];for(var n=0;n<arguments.length;n++){r[n]=arguments[n]}var t=r.filter((function(r){return r!==undefined&&r!==null&&r!==""}));if(!t.length){return undefined}if(t.every(o)){return Object.assign.apply(Object,__spreadArray([{}],t,false))}return t.map((function(r){return o(r)?Object.entries(r).map((function(r){var n=r[0],t=r[1];return"".concat(n,":").concat(t)})).join(";"):r})).join(";")}));var S=function(){return typeof CSSStyleSheet!=="undefined"&&typeof CSSStyleSheet.prototype.replaceSync==="function"};var b="\n:host(.any-unstyled) {\n  all: revert;\n  box-sizing: border-box;\n}\n\n:host(.any-unstyled) * {\n  all: revert;\n}\n";var h=null;var A=function(){if(!S()){return null}if(!h){h=new CSSStyleSheet;h.replaceSync(b)}return h};var m=function(r){if(typeof r==="string"){return r}if(!r){return null}try{return Array.from(r.cssRules).map((function(r){return r.cssText})).join("\n")}catch(r){return null}};var g=function(r){if(!r){return[]}return Array.isArray(r)?r:[r]};var j=function(r){if(!S()){return[]}return r.map((function(r){if(typeof r!=="string"){return r}var n=new CSSStyleSheet;n.replaceSync(r);return n})).filter(Boolean)};
/**
             * Adopts the global `externalStyles` and an optional per-instance list into a
             * component shadow root. In unstyled mode a reset sheet neutralises the
             * component's own styles before the external styles apply.
             *
             * Constructable stylesheets are used when available; older browsers get a
             * `<style data-any-external-styles>` fallback.
             */var w=r("a",(function(r,t){if(t===void 0){t={}}var e=r===null||r===void 0?void 0:r.shadowRoot;if(!e){return}var i=g(n.get("externalStyles",[]));var u=g(t.styles);var f=__spreadArray(__spreadArray([],i,true),u,true);var a=t.unstyled?A():null;var o=j(f);if(S()){var v=__spreadArray([],e.adoptedStyleSheets,true);if(a&&!v.includes(a)){v.push(a)}for(var s=0,c=o;s<c.length;s++){var d=c[s];if(!v.includes(d)){v.push(d)}}try{e.adoptedStyleSheets=v;return}catch(r){
// Ignore adoption failures and fall through to the style element.
}}var l=__spreadArray([t.unstyled?b:""],f.map(m).filter(Boolean),true).filter(Boolean).join("\n");if(!l){return}var y=e.querySelector("style[data-any-external-styles]");if(y){y.textContent=l;return}var _=document.createElement("style");_.setAttribute("data-any-external-styles","");_.textContent=l;e.appendChild(_)}))}}}));