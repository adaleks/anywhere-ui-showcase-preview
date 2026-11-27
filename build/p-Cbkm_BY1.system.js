var __assign=this&&this.__assign||function(){__assign=Object.assign||function(r){for(var n,t=1,e=arguments.length;t<e;t++){n=arguments[t];for(var i in n)if(Object.prototype.hasOwnProperty.call(n,i))r[i]=n[i]}return r};return __assign.apply(this,arguments)};System.register(["./p-Bzy18UgU.system.js"],(function(r){"use strict";var n;return{setters:[function(r){n=r.g}],execute:function(){var t={};
/**
            * (c) Iconify
            *
            * For the full copyright and license information, please view the license.txt or license.gpl.txt
            * files at https://github.com/iconify/iconify
            *
            * Licensed under MIT.
            *
            * @license MIT
            * @version 3.1.1
            */var e;function i(){if(e)return t;e=1;Object.defineProperty(t,"__esModule",{value:true});var r=Object.freeze({left:0,top:0,width:16,height:16});var n=Object.freeze({rotate:0,vFlip:false,hFlip:false});var i=Object.freeze(__assign(__assign({},r),n));var a=Object.freeze(__assign(__assign({},i),{body:"",hidden:false}));function f(r,n){var t={};if(!r.hFlip!==!n.hFlip){t.hFlip=true}if(!r.vFlip!==!n.vFlip){t.vFlip=true}var e=((r.rotate||0)+(n.rotate||0))%4;if(e){t.rotate=e}return t}function u(r,t){var e=f(r,t);for(var i in a){if(i in n){if(i in r&&!(i in e)){e[i]=n[i]}}else if(i in t){e[i]=t[i]}else if(i in r){e[i]=r[i]}}return e}function o(r,n){var t=r.icons;var e=r.aliases||Object.create(null);var i=Object.create(null);function a(r){if(t[r]){return i[r]=[]}if(!(r in i)){i[r]=null;var n=e[r]&&e[r].parent;var f=n&&a(n);if(f){i[r]=[n].concat(f)}}return i[r]}Object.keys(t).concat(Object.keys(e)).forEach(a);return i}function v(r,n,t){var e=r.icons;var i=r.aliases||Object.create(null);var a={};function f(r){a=u(e[r]||i[r],a)}f(n);t.forEach(f);return u(r,a)}function c(r,n){var t=[];if(typeof r!=="object"||typeof r.icons!=="object"){return t}if(r.not_found instanceof Array){r.not_found.forEach((function(r){n(r,null);t.push(r)}))}var e=o(r);for(var i in e){var a=e[i];if(a){n(i,v(r,i,a));t.push(i)}}return t}var s=/^[a-z0-9]+(-[a-z0-9]+)*$/;var l=function(r,n,t,e){if(e===void 0){e=""}var i=r.split(":");if(r.slice(0,1)==="@"){if(i.length<2||i.length>3){return null}e=i.shift().slice(1)}if(i.length>3||!i.length){return null}if(i.length>1){var a=i.pop();var f=i.pop();var u={
// Allow provider without '@': "provider:prefix:name"
provider:i.length>0?i[0]:e,prefix:f,name:a};return n&&!d(u)?null:u}var o=i[0];var v=o.split("-");if(v.length>1){var u={provider:e,prefix:v.shift(),name:v.join("-")};return n&&!d(u)?null:u}if(t&&e===""){var u={provider:e,prefix:"",name:o};return n&&!d(u,t)?null:u}return null};var d=function(r,n){if(!r){return false}return!!((r.provider===""||r.provider.match(s))&&(n&&r.prefix===""||r.prefix.match(s))&&r.name.match(s))};var p=__assign({provider:"",aliases:{},not_found:{}},r);function g(r,n){for(var t in n){if(t in r&&typeof r[t]!==typeof n[t]){return false}}return true}function y(r){if(typeof r!=="object"||r===null){return null}var n=r;if(typeof n.prefix!=="string"||!r.icons||typeof r.icons!=="object"){return null}if(!g(r,p)){return null}var t=n.icons;for(var e in t){var i=t[e];if(!e.match(s)||typeof i.body!=="string"||!g(i,a)){return null}}var f=n.aliases||Object.create(null);for(var e in f){var i=f[e];var u=i.parent;if(!e.match(s)||typeof u!=="string"||!t[u]&&!f[u]||!g(i,a)){return null}}return n}var b=Object.create(null);function _(r,n){return{provider:r,prefix:n,icons:Object.create(null),missing:new Set}}function h(r,n){var t=b[r]||(b[r]=Object.create(null));return t[n]||(t[n]=_(r,n))}function m(r,n){if(!y(n)){return[]}return c(n,(function(n,t){if(t){r.icons[n]=t}else{r.missing.add(n)}}))}function w(r,n,t){try{if(typeof t.body==="string"){r.icons[n]=__assign({},t);return true}}catch(r){}return false}function j(r,n){var t=[];var e=typeof r==="string"?[r]:Object.keys(b);e.forEach((function(r){var e=typeof r==="string"&&typeof n==="string"?[n]:Object.keys(b[r]||{});e.forEach((function(n){var e=h(r,n);t=t.concat(Object.keys(e.icons).map((function(t){return(r!==""?"@"+r+":":"")+n+":"+t})))}))}));return t}var O=false;function x(r){return O}function k(r){var n=typeof r==="string"?l(r,true,O):r;if(n){var t=h(n.provider,n.prefix);var e=n.name;return t.icons[e]||(t.missing.has(e)?null:void 0)}}function I(r,n){var t=l(r,true,O);if(!t){return false}var e=h(t.provider,t.prefix);return w(e,t.name,n)}function S(r,n){if(typeof r!=="object"){return false}if(typeof n!=="string"){n=r.provider||""}var t=r.prefix;if(!d({provider:n,prefix:t,name:"a"})){return false}var e=h(n,t);return!!m(e,r)}function T(r){return!!k(r)}function M(r){var n=k(r);return n?__assign(__assign({},i),n):null}var A=Object.freeze({width:null,height:null});var P=Object.freeze(__assign(__assign({},A),n));var C=/(-?[0-9.]*[0-9]+[0-9.]*)/g;var D=/^-?[0-9.]*[0-9]+[0-9.]*$/g;function F(r,n,t){if(n===1){return r}t=t||100;if(typeof r==="number"){return Math.ceil(r*n*t)/t}if(typeof r!=="string"){return r}var e=r.split(C);if(e===null||!e.length){return r}var i=[];var a=e.shift();var f=D.test(a);while(true){if(f){var u=parseFloat(a);if(isNaN(u)){i.push(a)}else{i.push(Math.ceil(u*n*t)/t)}}else{i.push(a)}a=e.shift();if(a===void 0){return i.join("")}f=!f}}var N=function(r){return r==="unset"||r==="undefined"||r==="none"};function z(r,n){var t=__assign(__assign({},i),r);var e=__assign(__assign({},P),n);var a={left:t.left,top:t.top,width:t.width,height:t.height};var f=t.body;[t,e].forEach((function(r){var n=[];var t=r.hFlip;var e=r.vFlip;var i=r.rotate;if(t){if(e){i+=2}else{n.push("translate("+(a.width+a.left).toString()+" "+(0-a.top).toString()+")");n.push("scale(-1 1)");a.top=a.left=0}}else if(e){n.push("translate("+(0-a.left).toString()+" "+(a.height+a.top).toString()+")");n.push("scale(1 -1)");a.top=a.left=0}var u;if(i<0){i-=Math.floor(i/4)*4}i=i%4;switch(i){case 1:u=a.height/2+a.top;n.unshift("rotate(90 "+u.toString()+" "+u.toString()+")");break;case 2:n.unshift("rotate(180 "+(a.width/2+a.left).toString()+" "+(a.height/2+a.top).toString()+")");break;case 3:u=a.width/2+a.left;n.unshift("rotate(-90 "+u.toString()+" "+u.toString()+")");break}if(i%2===1){if(a.left!==a.top){u=a.left;a.left=a.top;a.top=u}if(a.width!==a.height){u=a.width;a.width=a.height;a.height=u}}if(n.length){f='<g transform="'+n.join(" ")+'">'+f+"</g>"}}));var u=e.width;var o=e.height;var v=a.width;var c=a.height;var s;var l;if(u===null){l=o===null?"1em":o==="auto"?c:o;s=F(l,v/c)}else{s=u==="auto"?v:u;l=o===null?F(s,c/v):o==="auto"?c:o}var d={};var p=function(r,n){if(!N(n)){d[r]=n.toString()}};p("width",s);p("height",l);d.viewBox=a.left.toString()+" "+a.top.toString()+" "+v.toString()+" "+c.toString();return{attributes:d,body:f}}var $=/\sid="(\S+)"/g;var L="IconifyId"+Date.now().toString(16)+(Math.random()*16777216|0).toString(16);var E=0;function R(r,n){if(n===void 0){n=L}var t=[];var e;while(e=$.exec(r)){t.push(e[1])}if(!t.length){return r}var i="suffix"+(Math.random()*16777216|Date.now()).toString(16);t.forEach((function(t){var e=typeof n==="function"?n(t):n+(E++).toString();var a=t.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");r=r.replace(
// Allowed characters before id: [#;"]
// Allowed characters after id: [)"], .[a-z]
new RegExp('([#;"])('+a+')([")]|\\.[a-z])',"g"),"$1"+e+i+"$3")}));r=r.replace(new RegExp(i,"g"),"");return r}var U={local:true,session:true};var q={local:new Set,session:new Set};var V=false;function G(r){V=r}var H="iconify2";var J="iconify";var B=J+"-count";var Q=J+"-version";var K=36e5;var W=168;function X(r,n){try{return r.getItem(n)}catch(r){}}function Y(r,n,t){try{r.setItem(n,t);return true}catch(r){}}function Z(r,n){try{r.removeItem(n)}catch(r){}}function rr(r,n){return Y(r,B,n.toString())}function nr(r){return parseInt(X(r,B))||0}var tr=typeof window==="undefined"?{}:window;function er(r){var n=r+"Storage";try{if(tr&&tr[n]&&typeof tr[n].length==="number"){return tr[n]}}catch(r){}U[r]=false}function ir(r,n){var t=er(r);if(!t){return}var e=X(t,Q);if(e!==H){if(e){var i=nr(t);for(var a=0;a<i;a++){Z(t,J+a.toString())}}Y(t,Q,H);rr(t,0);return}var f=Math.floor(Date.now()/K)-W;var u=function(r){var e=J+r.toString();var i=X(t,e);if(typeof i!=="string"){return}try{var a=JSON.parse(i);if(typeof a==="object"&&typeof a.cached==="number"&&a.cached>f&&typeof a.provider==="string"&&typeof a.data==="object"&&typeof a.data.prefix==="string"&&// Valid item: run callback
n(a,r)){return true}}catch(r){}Z(t,e)};var o=nr(t);for(var a=o-1;a>=0;a--){if(!u(a)){if(a===o-1){o--;rr(t,o)}else{q[r].add(a)}}}}function ar(){if(V){return}G(true);for(var r in U){ir(r,(function(r){var n=r.data;var t=r.provider;var e=n.prefix;var i=h(t,e);if(!m(i,n).length){return false}var a=n.lastModified||-1;i.lastModifiedCached=i.lastModifiedCached?Math.min(i.lastModifiedCached,a):a;return true}))}}function fr(r,n){switch(r){case"local":case"session":U[r]=n;break;case"all":for(var t in U){U[t]=n}break}}var ur=Object.create(null);function or(r,n){ur[r]=n}function vr(r){return ur[r]||ur[""]}function cr(r){var n;if(typeof r.resources==="string"){n=[r.resources]}else{n=r.resources;if(!(n instanceof Array)||!n.length){return null}}var t={
// API hosts
resources:n,
// Root path
path:r.path||"/",
// URL length limit
maxURL:r.maxURL||500,
// Timeout before next host is used.
rotate:r.rotate||750,
// Timeout before failing query.
timeout:r.timeout||5e3,
// Randomise default API end point.
random:r.random===true,
// Start index
index:r.index||0,
// Receive data after time out (used if time out kicks in first, then API module sends data anyway).
dataAfterTimeout:r.dataAfterTimeout!==false};return t}var sr=Object.create(null);var lr=["https://api.simplesvg.com","https://api.unisvg.com"];var dr=[];while(lr.length>0){if(lr.length===1){dr.push(lr.shift())}else{if(Math.random()>.5){dr.push(lr.shift())}else{dr.push(lr.pop())}}}sr[""]=cr({resources:["https://api.iconify.design"].concat(dr)});function pr(r,n){var t=cr(n);if(t===null){return false}sr[r]=t;return true}function gr(r){return sr[r]}function yr(){return Object.keys(sr)}var br=function(){var r;try{r=fetch;if(typeof r==="function"){return r}}catch(r){}};var _r=br();function hr(r){_r=r}function mr(){return _r}function wr(r,n){var t=gr(r);if(!t){return 0}var e;if(!t.maxURL){e=0}else{var i=0;t.resources.forEach((function(r){var n=r;i=Math.max(i,n.length)}));var a=n+".json?icons=";e=t.maxURL-i-t.path.length-a.length}return e}function jr(r){return r===404}var Or=function(r,n,t){var e=[];var i=wr(r,n);var a="icons";var f={type:a,provider:r,prefix:n,icons:[]};var u=0;t.forEach((function(t,o){u+=t.length+1;if(u>=i&&o>0){e.push(f);f={type:a,provider:r,prefix:n,icons:[]};u=t.length}f.icons.push(t)}));e.push(f);return e};function xr(r){if(typeof r==="string"){var n=gr(r);if(n){return n.path}}return"/"}var kr=function(r,n,t){if(!_r){t("abort",424);return}var e=xr(n.provider);switch(n.type){case"icons":{var i=n.prefix;var a=n.icons;var f=a.join(",");var u=new URLSearchParams({icons:f});e+=i+".json?"+u.toString();break}case"custom":{var o=n.uri;e+=o.slice(0,1)==="/"?o.slice(1):o;break}default:t("abort",400);return}var v=503;_r(r+e).then((function(r){var n=r.status;if(n!==200){setTimeout((function(){t(jr(n)?"abort":"next",n)}));return}v=501;return r.json()})).then((function(r){if(typeof r!=="object"||r===null){setTimeout((function(){if(r===404){t("abort",r)}else{t("next",v)}}));return}setTimeout((function(){t("success",r)}))})).catch((function(){t("next",v)}))};var Ir={prepare:Or,send:kr};function Sr(r){var n={loaded:[],missing:[],pending:[]};var t=Object.create(null);r.sort((function(r,n){if(r.provider!==n.provider){return r.provider.localeCompare(n.provider)}if(r.prefix!==n.prefix){return r.prefix.localeCompare(n.prefix)}return r.name.localeCompare(n.name)}));var e={provider:"",prefix:"",name:""};r.forEach((function(r){if(e.name===r.name&&e.prefix===r.prefix&&e.provider===r.provider){return}e=r;var i=r.provider;var a=r.prefix;var f=r.name;var u=t[i]||(t[i]=Object.create(null));var o=u[a]||(u[a]=h(i,a));var v;if(f in o.icons){v=n.loaded}else if(a===""||o.missing.has(f)){v=n.missing}else{v=n.pending}var c={provider:i,prefix:a,name:f};v.push(c)}));return n}function Tr(r,n){r.forEach((function(r){var t=r.loaderCallbacks;if(t){r.loaderCallbacks=t.filter((function(r){return r.id!==n}))}}))}function Mr(r){if(!r.pendingCallbacksFlag){r.pendingCallbacksFlag=true;setTimeout((function(){r.pendingCallbacksFlag=false;var n=r.loaderCallbacks?r.loaderCallbacks.slice(0):[];if(!n.length){return}var t=false;var e=r.provider;var i=r.prefix;n.forEach((function(n){var a=n.icons;var f=a.pending.length;a.pending=a.pending.filter((function(n){if(n.prefix!==i){return true}var f=n.name;if(r.icons[f]){a.loaded.push({provider:e,prefix:i,name:f})}else if(r.missing.has(f)){a.missing.push({provider:e,prefix:i,name:f})}else{t=true;return true}return false}));if(a.pending.length!==f){if(!t){Tr([r],n.id)}n.callback(a.loaded.slice(0),a.missing.slice(0),a.pending.slice(0),n.abort)}}))}))}}var Ar=0;function Pr(r,n,t){var e=Ar++;var i=Tr.bind(null,t,e);if(!n.pending.length){return i}var a={id:e,icons:n,callback:r,abort:i};t.forEach((function(r){(r.loaderCallbacks||(r.loaderCallbacks=[])).push(a)}));return i}function Cr(r,n,t){if(n===void 0){n=true}if(t===void 0){t=false}var e=[];r.forEach((function(r){var i=typeof r==="string"?l(r,n,t):r;if(i){e.push(i)}}));return e}
// src/config.ts
var Dr={resources:[],index:0,timeout:2e3,rotate:750,random:false,dataAfterTimeout:false};
// src/query.ts
function Fr(r,n,t,e){var i=r.resources.length;var a=r.random?Math.floor(Math.random()*i):r.index;var f;if(r.random){var u=r.resources.slice(0);f=[];while(u.length>1){var o=Math.floor(Math.random()*u.length);f.push(u[o]);u=u.slice(0,o).concat(u.slice(o+1))}f=f.concat(u)}else{f=r.resources.slice(a).concat(r.resources.slice(0,a))}var v=Date.now();var c="pending";var s=0;var l;var d=null;var p=[];var g=[];if(typeof e==="function"){g.push(e)}function y(){if(d){clearTimeout(d);d=null}}function b(){if(c==="pending"){c="aborted"}y();p.forEach((function(r){if(r.status==="pending"){r.status="aborted"}}));p=[]}function _(r,n){if(n){g=[]}if(typeof r==="function"){g.push(r)}}function h(){return{startTime:v,payload:n,status:c,queriesSent:s,queriesPending:p.length,subscribe:_,abort:b}}function m(){c="failed";g.forEach((function(r){r(void 0,l)}))}function w(){p.forEach((function(r){if(r.status==="pending"){r.status="aborted"}}));p=[]}function j(n,t,e){var i=t!=="success";p=p.filter((function(r){return r!==n}));switch(c){case"pending":break;case"failed":if(i||!r.dataAfterTimeout){return}break;default:return}if(t==="abort"){l=e;m();return}if(i){l=e;if(!p.length){if(!f.length){m()}else{O()}}return}y();w();if(!r.random){var a=r.resources.indexOf(n.resource);if(a!==-1&&a!==r.index){r.index=a}}c="completed";g.forEach((function(r){r(e)}))}function O(){if(c!=="pending"){return}y();var e=f.shift();if(e===void 0){if(p.length){d=setTimeout((function(){y();if(c==="pending"){w();m()}}),r.timeout);return}m();return}var i={status:"pending",resource:e,callback:function(r,n){j(i,r,n)}};p.push(i);s++;d=setTimeout(O,r.rotate);t(e,n,i.callback)}setTimeout(O);return h}
// src/index.ts
function Nr(r){var n=__assign(__assign({},Dr),r);var t=[];function e(){t=t.filter((function(r){return r().status==="pending"}))}function i(r,i,a){var f=Fr(n,r,i,(function(r,n){e();if(a){a(r,n)}}));t.push(f);return f}function a(r){return t.find((function(n){return r(n)}))||null}var f={query:i,find:a,setIndex:function(r){n.index=r},getIndex:function(){return n.index},cleanup:e};return f}function zr(){}var $r=Object.create(null);function Lr(r){if(!$r[r]){var n=gr(r);if(!n){return}var t=Nr(n);var e={config:n,redundancy:t};$r[r]=e}return $r[r]}function Er(r,n,t){var e;var i;if(typeof r==="string"){var a=vr(r);if(!a){t(void 0,424);return zr}i=a.send;var f=Lr(r);if(f){e=f.redundancy}}else{var u=cr(r);if(u){e=Nr(u);var o=r.resources?r.resources[0]:"";var a=vr(o);if(a){i=a.send}}}if(!e||!i){t(void 0,424);return zr}return e.query(n,i,t)().abort}function Rr(r,n){var t=r.lastModifiedCached;if(
// Matches or newer
t&&t>=n){return t===n}r.lastModifiedCached=n;if(t){for(var e in U){ir(e,(function(t){var e=t.data;return t.provider!==r.provider||e.prefix!==r.prefix||e.lastModified===n}))}}return true}function Ur(r,n){if(!V){ar()}function t(t){var e;if(!U[t]||!(e=er(t))){return}var i=q[t];var a;if(i.size){i.delete(a=Array.from(i).shift())}else{a=nr(e);if(!rr(e,a+1)){return}}var f={cached:Math.floor(Date.now()/K),provider:r.provider,data:n};return Y(e,J+a.toString(),JSON.stringify(f))}if(n.lastModified&&!Rr(r,n.lastModified)){return}if(!Object.keys(n.icons).length){return}if(n.not_found){n=Object.assign({},n);delete n.not_found}if(!t("local")){t("session")}}function qr(){}function Vr(r){if(!r.iconsLoaderFlag){r.iconsLoaderFlag=true;setTimeout((function(){r.iconsLoaderFlag=false;Mr(r)}))}}function Gr(r,n){if(!r.iconsToLoad){r.iconsToLoad=n}else{r.iconsToLoad=r.iconsToLoad.concat(n).sort()}if(!r.iconsQueueFlag){r.iconsQueueFlag=true;setTimeout((function(){r.iconsQueueFlag=false;var n=r.provider,t=r.prefix;var e=r.iconsToLoad;delete r.iconsToLoad;var i;if(!e||!(i=vr(n))){return}var a=i.prepare(n,t,e);a.forEach((function(t){Er(n,t,(function(n){if(typeof n!=="object"){t.icons.forEach((function(n){r.missing.add(n)}))}else{try{var e=m(r,n);if(!e.length){return}var i=r.pendingIcons;if(i){e.forEach((function(r){i.delete(r)}))}Ur(r,n)}catch(r){console.error(r)}}Vr(r)}))}))}))}}var Hr=function(r){var n=h(r.provider,r.prefix);var t=n.pendingIcons;return!!(t&&t.has(r.name))};var Jr=function(r,n){var t=Cr(r,true,x());var e=Sr(t);if(!e.pending.length){var i=true;if(n){setTimeout((function(){if(i){n(e.loaded,e.missing,e.pending,qr)}}))}return function(){i=false}}var a=Object.create(null);var f=[];var u,o;e.pending.forEach((function(r){var n=r.provider,t=r.prefix;if(t===o&&n===u){return}u=n;o=t;f.push(h(n,t));var e=a[n]||(a[n]=Object.create(null));if(!e[t]){e[t]=[]}}));e.pending.forEach((function(r){var n=r.provider,t=r.prefix,e=r.name;var i=h(n,t);var f=i.pendingIcons||(i.pendingIcons=new Set);if(!f.has(e)){f.add(e);a[n][t].push(e)}}));f.forEach((function(r){var n=r.provider,t=r.prefix;if(a[n][t].length){Gr(r,a[n][t])}}));return n?Pr(n,e,f):qr};var Br=function(r){return new Promise((function(n,t){var e=typeof r==="string"?l(r,true):r;if(!e){t(r);return}Jr([e||r],(function(a){if(a.length&&e){var f=k(e);if(f){n(__assign(__assign({},i),f));return}}t(r)}))}))};function Qr(r,n){var t=__assign({},r);for(var e in n){var i=n[e];var a=typeof i;if(e in A){if(i===null||i&&(a==="string"||a==="number")){t[e]=i}}else if(a===typeof t[e]){t[e]=e==="rotate"?i%4:i}}return t}var Kr=__assign(__assign({},P),{inline:false});
/**
                 * Class names
                 */var Wr="iconify";var Xr="iconify-inline";
/**
                 * Names of properties to add to nodes
                 */var Yr="iconifyData"+Date.now();
/**
                 * List of root nodes
                 */var Zr=[];
/**
                 * Find node
                 */function rn(r){for(var n=0;n<Zr.length;n++){var t=Zr[n];var e=typeof t.node==="function"?t.node():t.node;if(e===r){return t}}}
/**
                 * Add extra root node
                 */function nn(r,n){if(n===void 0){n=false}var t=rn(r);if(t){
// Node already exist: switch type if needed
if(t.temporary){t.temporary=n}return t}
// Create item, add it to list
t={node:r,temporary:n};Zr.push(t);return t}
/**
                 * Add document.body node
                 */function tn(){if(document.documentElement){return nn(document.documentElement)}Zr.push({node:function(){return document.documentElement}})}
/**
                 * Remove root node
                 */function en(r){Zr=Zr.filter((function(n){return r!==n&&r!==(typeof n.node==="function"?n.node():n.node)}))}
/**
                 * Get list of root nodes
                 */function an(){return Zr}
/**
                 * Execute function when DOM is ready
                 */function fn(r){var n=document;if(n.readyState&&n.readyState!=="loading"){r()}else{n.addEventListener("DOMContentLoaded",r)}}
/**
                 * Callback
                 */var un=null;
/**
                 * Parameters for mutation observer
                 */var on={childList:true,subtree:true,attributes:true};
/**
                 * Queue DOM scan
                 */function vn(r){if(!r.observer){return}var n=r.observer;if(!n.pendingScan){n.pendingScan=setTimeout((function(){delete n.pendingScan;if(un){un(r)}}))}}
/**
                 * Check mutations for added nodes
                 */function cn(r,n){if(!r.observer){return}var t=r.observer;if(!t.pendingScan){for(var e=0;e<n.length;e++){var i=n[e];if(
// Check for added nodes
i.addedNodes&&i.addedNodes.length>0||
// Check for icon or placeholder with modified attributes
i.type==="attributes"&&i.target[Yr]!==void 0){if(!t.paused){vn(r)}return}}}}
/**
                 * Start/resume observer
                 */function sn(r,n){r.observer.instance.observe(n,on)}
/**
                 * Start mutation observer
                 */function ln(r){var n=r.observer;if(n&&n.instance){
// Already started
return}var t=typeof r.node==="function"?r.node():r.node;if(!t||!window){
// document.body is not available yet or window is missing
return}if(!n){n={paused:0};r.observer=n}
// Create new instance, observe
n.instance=new window.MutationObserver(cn.bind(null,r));sn(r,t);
// Scan immediately
if(!n.paused){vn(r)}}
/**
                 * Start all observers
                 */function dn(){an().forEach(ln)}
/**
                 * Stop observer
                 */function pn(r){if(!r.observer){return}var n=r.observer;
// Stop scan
if(n.pendingScan){clearTimeout(n.pendingScan);delete n.pendingScan}
// Disconnect observer
if(n.instance){n.instance.disconnect();delete n.instance}}
/**
                 * Start observer when DOM is ready
                 */function gn(r){var n=un!==null;if(un!==r){
// Change callback and stop all pending observers
un=r;if(n){an().forEach(pn)}}if(n){
// Restart instances
dn();return}
// Start observers when document is ready
fn(dn)}
/**
                 * Pause observing node
                 */function yn(r){(r?[r]:an()).forEach((function(r){if(!r.observer){r.observer={paused:1};return}var n=r.observer;n.paused++;if(n.paused>1||!n.instance){return}
// Disconnect observer
var t=n.instance;
// checkMutations(node, instance.takeRecords());
t.disconnect()}))}
/**
                 * Pause observer
                 */function bn(r){if(r){var n=rn(r);if(n){yn(n)}}else{yn()}}
/**
                 * Resume observer
                 */function _n(r){(r?[r]:an()).forEach((function(r){if(!r.observer){
// Start observer
ln(r);return}var n=r.observer;if(n.paused){n.paused--;if(!n.paused){
// Start / resume
var t=typeof r.node==="function"?r.node():r.node;if(!t){return}else if(n.instance){sn(r,t)}else{ln(r)}}}}))}
/**
                 * Resume observer
                 */function hn(r){if(r){var n=rn(r);if(n){_n(n)}}else{_n()}}
/**
                 * Observe node
                 */function mn(r,n){if(n===void 0){n=false}var t=nn(r,n);ln(t);return t}
/**
                 * Remove observed node
                 */function wn(r){var n=rn(r);if(n){pn(n);en(r)}}
/**
                 * Compare props
                 */function jn(r,n){if(r.name!==n.name||r.mode!==n.mode){return true}var t=r.customisations;var e=n.customisations;for(var i in Kr){if(t[i]!==e[i]){return true}}return false}function On(r,n){if(n===void 0){n=0}var t=r.replace(/^-?[0-9.]*/,"");function e(r){while(r<0){r+=4}return r%4}if(t===""){var i=parseInt(r);return isNaN(i)?0:e(i)}else if(t!==r){var a=0;switch(t){case"%":a=25;break;case"deg":a=90}if(a){var i=parseFloat(r.slice(0,r.length-t.length));if(isNaN(i)){return 0}i=i/a;return i%1===0?e(i):0}}return n}var xn=/[\s,]+/;function kn(r,n){n.split(xn).forEach((function(n){var t=n.trim();switch(t){case"horizontal":r.hFlip=true;break;case"vertical":r.vFlip=true;break}}))}
/**
                 * Size attributes
                 */var In=["width","height"];
/**
                 * Boolean attributes
                 */var Sn=["inline","hFlip","vFlip"];
/**
                 * Get attribute value
                 */function Tn(r,n){if(r===n||r==="true"){return true}if(r===""||r==="false"){return false}return null}
/**
                 * Get element properties from HTML element
                 */function Mn(r){
// Get icon name
var n=r.getAttribute("data-icon");var t=typeof n==="string"&&l(n,true);if(!t){return null}
// Get defaults and inline
var e=__assign(__assign({},Kr),{inline:r.classList&&r.classList.contains(Xr)});
// Get dimensions
In.forEach((function(n){var t=r.getAttribute("data-"+n);if(t){e[n]=t}}));
// Get rotation
var i=r.getAttribute("data-rotate");if(typeof i==="string"){e.rotate=On(i)}
// Get flip shorthand
var a=r.getAttribute("data-flip");if(typeof a==="string"){kn(e,a)}
// Boolean attributes
Sn.forEach((function(n){var t="data-"+n;var i=Tn(r.getAttribute(t),t);if(typeof i==="boolean"){e[n]=i}}));
// Get render mode. Not checking actual value because incorrect values are treated as inline
var f=r.getAttribute("data-mode");return{name:n,icon:t,customisations:e,mode:f}}
/**
                 * Selector combining class names and tags
                 */var An="svg."+Wr+", i."+Wr+", span."+Wr+", i."+Xr+", span."+Xr;
/**
                 * Find all parent nodes in DOM
                 */function Pn(r){var n=[];r.querySelectorAll(An).forEach((function(r){
// Get props, ignore SVG rendered outside of SVG framework
var t=r[Yr]||r.tagName.toLowerCase()!=="svg"?Mn(r):null;if(t){n.push({node:r,props:t})}}));return n}function Cn(r,n){var t=r.indexOf("xlink:")===-1?"":' xmlns:xlink="http://www.w3.org/1999/xlink"';for(var e in n){t+=" "+e+'="'+n[e]+'"'}return'<svg xmlns="http://www.w3.org/2000/svg"'+t+">"+r+"</svg>"}var Dn;function Fn(){try{Dn=window.trustedTypes.createPolicy("iconify",{
// eslint-disable-next-line @typescript-eslint/no-unsafe-return
createHTML:function(r){return r}})}catch(r){Dn=null}}function Nn(r){if(Dn===void 0){Fn()}return Dn?Dn.createHTML(r):r}
/**
                 * Get classes to add from icon name
                 */function zn(r){var n=new Set(["iconify"]);["provider","prefix"].forEach((function(t){if(r[t]){n.add("iconify--"+r[t])}}));return n}
/**
                 * Add classes to SVG, removing previously added classes, keeping custom classes
                 */function $n(r,n,t,e){var i=r.classList;
// Copy classes from placeholder
if(e){var a=e.classList;Array.from(a).forEach((function(r){i.add(r)}))}
// Add new classes
var f=[];n.forEach((function(r){if(!i.contains(r)){
// Add new class
i.add(r);f.push(r)}else if(t.has(r)){
// Was added before: keep it
f.push(r)}}));
// Remove previously added classes
t.forEach((function(r){if(!n.has(r)){
// Class that was added before, but no longer needed
i.remove(r)}}));return f}
/**
                 * Copy old styles, apply new styles
                 */function Ln(r,n,t){var e=r.style;
// Remove previously added styles
(t||[]).forEach((function(r){e.removeProperty(r)}));
// Apply new styles, ignoring styles that already exist
var i=[];for(var a in n){if(!e.getPropertyValue(a)){i.push(a);e.setProperty(a,n[a])}}return i}
/**
                 * Render icon as inline SVG
                 */function En(r,n,t){
// Create placeholder. Why placeholder? innerHTML setter on SVG does not work in some environments.
var e;try{e=document.createElement("span")}catch(n){return r}
// Generate data to render
var i=n.customisations;var a=z(t,i);
// Get old data
var f=r[Yr];
// Generate SVG
var u=Cn(R(a.body),__assign({"aria-hidden":"true",role:"img"},a.attributes));e.innerHTML=Nn(u);
// Get SVG element
var o=e.childNodes[0];
// Add attributes
var v=r.attributes;for(var c=0;c<v.length;c++){var s=v.item(c);var l=s.name;if(l!=="class"&&!o.hasAttribute(l)){o.setAttribute(l,s.value)}}
// Add classes
var d=zn(n.icon);var p=$n(o,d,new Set(f&&f.addedClasses),r);
// Update style
var g=Ln(o,i.inline?{"vertical-align":"-0.125em"}:{},f&&f.addedStyles);
// Add data to element
var y=__assign(__assign({},n),{status:"loaded",addedClasses:p,addedStyles:g});o[Yr]=y;
// Replace old element
if(r.parentNode){r.parentNode.replaceChild(o,r)}return o}function Rn(r){return r.replace(/"/g,"'").replace(/%/g,"%25").replace(/#/g,"%23").replace(/</g,"%3C").replace(/>/g,"%3E").replace(/\s+/g," ")}function Un(r){return"data:image/svg+xml,"+Rn(r)}function qn(r){return'url("'+Un(r)+'")'}var Vn={display:"inline-block"};var Gn={"background-color":"currentColor"};var Hn={"background-color":"transparent"};
// Dynamically add common props to variables above
var Jn={image:"var(--svg)",repeat:"no-repeat",size:"100% 100%"};var Bn={"-webkit-mask":Gn,mask:Gn,background:Hn};for(var Qn in Bn){var Kn=Bn[Qn];for(var Wn in Jn){Kn[Qn+"-"+Wn]=Jn[Wn]}}
/**
                 * Fix size: add 'px' to numbers
                 */function Xn(r){return r+(r.match(/^[-0-9.]+$/)?"px":"")}
/**
                 * Render icon as inline SVG
                 */function Yn(r,n,t,e){
// Generate data to render
var i=n.customisations;var a=z(t,i);var f=a.attributes;
// Get old data
var u=r[Yr];
// Generate SVG
var o=Cn(a.body,__assign(__assign({},f),{width:t.width+"",height:t.height+""}));
// Add classes
var v=zn(n.icon);var c=$n(r,v,new Set(u&&u.addedClasses));
// Update style
var s=qn(o);var l=__assign(__assign({"--svg":s,width:Xn(f.width),height:Xn(f.height)},Vn),e?Gn:Hn);if(i.inline){l["vertical-align"]="-0.125em"}var d=Ln(r,l,u&&u.addedStyles);
// Add data to element
var p=__assign(__assign({},n),{status:"loaded",addedClasses:c,addedStyles:d});r[Yr]=p;return r}
/**
                 * Flag to avoid scanning DOM too often
                 */var Zn=false;
/**
                 * Icons have been loaded
                 */function rt(){if(!Zn){Zn=true;setTimeout((function(){if(Zn){Zn=false;nt()}}))}}
/**
                 * Scan node for placeholders
                 */function nt(r,n){if(n===void 0){n=false}
// List of icons to load: [provider][prefix] = Set<name>
var t=Object.create(null);function e(r,n){var e=r.provider,i=r.prefix,a=r.name;var f=h(e,i);var u=f.icons[a];if(u){return{status:"loaded",icon:u}}if(f.missing.has(a)){return{status:"missing"}}if(n&&!Hr(r)){var o=t[e]||(t[e]=Object.create(null));var v=o[i]||(o[i]=new Set);v.add(a)}return{status:"loading"}}
// Parse all root nodes
(r?[r]:an()).forEach((function(r){var t=typeof r.node==="function"?r.node():r.node;if(!t||!t.querySelectorAll){return}
// Track placeholders
var a=false;
// Observer
var f=false;
/**
                         * Render icon
                         */function u(n,t,e){if(!f){f=true;yn(r)}if(n.tagName.toUpperCase()!=="SVG"){
// Check for one of style modes
var a=t.mode;var u=a==="mask"||(a==="bg"?false:a==="style"?e.body.indexOf("currentColor")!==-1:null);if(typeof u==="boolean"){Yn(n,t,__assign(__assign({},i),e),u);return}}En(n,t,e)}
// Find all elements
Pn(t).forEach((function(r){var n=r.node,t=r.props;
// Check if item already has props
var i=n[Yr];if(!i){
// New icon without data
var f=e(t.icon,true),o=f.status,v=f.icon;if(v){
// Ready to render!
u(n,t,v);return}
// Loading or missing
a=a||o==="loading";n[Yr]=__assign(__assign({},t),{status:o});return}
// Previously found icon
var c;if(!jn(i,t)){
// Props have not changed. Check status
var s=i.status;if(s!=="loading"){return}c=e(t.icon,false);if(!c.icon){
// Nothing to render
i.status=c.status;return}}else{
// Properties have changed: load icon if name has changed
c=e(t.icon,i.name!==t.name);if(!c.icon){
// Cannot render icon: update status and props
a=a||c.status==="loading";Object.assign(i,__assign(__assign({},t),{status:c.status}));return}}
// Re-render icon
u(n,t,c.icon)}));
// Observed node stuff
if(r.temporary&&!a){
// Remove temporary node
wn(t)}else if(n&&a){
// Add new temporary node
mn(t,true)}else if(f&&r.observer){
// Resume observer
_n(r)}}));var a=function(r){var n=t[r];var e=function(t){var e=n[t];Jr(Array.from(e).map((function(n){return{provider:r,prefix:t,name:n}})),rt)};for(var i in n){e(i)}};
// Load icons
for(var f in t){a(f)}}
/**
                 * Scan node for placeholders
                 */function tt(r){
// Add temporary node
var n=rn(r);if(!n){nt({node:r,temporary:true},true)}else{nt(n)}}function et(r,n,t){if(t===void 0){t=false}
// Get icon data
var e=k(r);if(!e){return null}
// Split name
var i=l(r);
// Clean up customisations
var a=Qr(Kr,n||{});
// Get data
var f=En(document.createElement("span"),{name:r,icon:i,customisations:a},e);return t?f.outerHTML:f}
/**
                 * Get version
                 */function it(){return"3.1.1"}
/**
                 * Generate SVG element
                 */function at(r,n){return et(r,n,false)}
/**
                 * Generate SVG as string
                 */function ft(r,n){return et(r,n,true)}
/**
                 * Get rendered icon as object that can be used to create SVG (use replaceIDs on body)
                 */function ut(r,n){
// Get icon data
var t=k(r);if(!t){return null}
// Clean up customisations
var e=Qr(Kr,n||{});
// Get data
return z(t,e)}
/**
                 * Scan DOM
                 */function ot(r){if(r){tt(r)}else{nt()}}
/**
                 * Initialise stuff
                 */if(typeof document!=="undefined"&&typeof window!=="undefined"){
// Add document.body node
tn();var vt=window;
// Load icons from global "IconifyPreload"
if(vt.IconifyPreload!==void 0){var ct=vt.IconifyPreload;var st="Invalid IconifyPreload syntax.";if(typeof ct==="object"&&ct!==null){(ct instanceof Array?ct:[ct]).forEach((function(r){try{if(
// Check if item is an object and not null/array
typeof r!=="object"||r===null||r instanceof Array||
// Check for 'icons' and 'prefix'
typeof r.icons!=="object"||typeof r.prefix!=="string"||
// Add icon set
!S(r)){console.error(st)}}catch(r){console.error(st)}}))}}
// Load observer and scan DOM on next tick
setTimeout((function(){gn(nt);nt()}))}
/**
                 * Enable cache
                 */function lt(r,n){fr(r,n!==false)}
/**
                 * Disable cache
                 */function dt(r){fr(r,true)}
/**
                 * Initialise stuff
                 */
// Set API module
or("",Ir);
/**
                 * Browser stuff
                 */if(typeof document!=="undefined"&&typeof window!=="undefined"){
// Set cache and load existing cache
ar();var pt=window;
// Set API from global "IconifyProviders"
if(pt.IconifyProviders!==void 0){var gt=pt.IconifyProviders;if(typeof gt==="object"&&gt!==null){for(var yt in gt){var bt="IconifyProviders["+yt+"] is invalid.";try{var _t=gt[yt];if(typeof _t!=="object"||!_t||_t.resources===void 0){continue}if(!pr(yt,_t)){console.error(bt)}}catch(r){console.error(bt)}}}}}
/**
                 * Internal API
                 */var ht={getAPIConfig:gr,setAPIModule:or,sendAPIQuery:Er,setFetch:hr,getFetch:mr,listAPIProviders:yr};
/**
                 * Global variable
                 */var mt={
// IconifyAPIInternalFunctions
_api:ht,
// IconifyAPIFunctions
addAPIProvider:pr,loadIcons:Jr,loadIcon:Br,
// IconifyStorageFunctions
iconExists:T,getIcon:M,listIcons:j,addIcon:I,addCollection:S,
// IconifyBuilderFunctions
replaceIDs:R,calculateSize:F,buildIcon:z,
// IconifyCommonFunctions
getVersion:it,renderSVG:at,renderHTML:ft,renderIcon:ut,scan:ot,observe:mn,stopObserving:wn,pauseObserver:bn,resumeObserver:hn,
// IconifyBrowserCacheFunctions
enableCache:lt,disableCache:dt};t._api=ht;t.addAPIProvider=pr;t.addCollection=S;t.addIcon=I;t.buildIcon=z;t.calculateSize=F;t.default=mt;t.disableCache=dt;t.enableCache=lt;t.getIcon=M;t.getVersion=it;t.iconExists=T;t.listIcons=j;t.loadIcon=Br;t.loadIcons=Jr;t.observe=mn;t.pauseObserver=bn;t.renderHTML=ft;t.renderIcon=ut;t.renderSVG=at;t.replaceIDs=R;t.resumeObserver=hn;t.scan=ot;t.stopObserving=wn;
// Export to window or web worker
try{if(self.Iconify===void 0){self.Iconify=mt}}catch(bt){}return t}var a=i();var f=r("I",n(a));var u=r("l",(function(r){return new Promise((function(n,t){f.loadIcons(r,(function(r,e,i){if(i.length){
// Icons are pending, wait for all to load/fail
return}if(e.length){t({loaded:r,missing:e})}else{n({loaded:r})}}))}))}))}}}));