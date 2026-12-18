System.register([],(function(n){"use strict";return{execute:function(){
// Showcase URL helpers shared by the router, views and docs components.
// The showcase is served from the repository root locally and from a project
// subdirectory on GitHub Pages. The deployment script writes the deployed
// base into <meta name="any-ui-base">; development keeps the default "/".
var r='meta[name="any-ui-base"]';var e=function(){var n;if(typeof document==="undefined")return"/";var e=((n=document.querySelector(r))===null||n===void 0?void 0:n.getAttribute("content"))||"/";var i=e.startsWith("/")?e:"/".concat(e);return i.endsWith("/")?i:"".concat(i,"/")};
/** Converts a browser pathname into the app route path, without the base. */var i=function(n){if(n===void 0){n="/"}var r=e();var i=n||"/";var o=i.startsWith(r)?i.slice(r.length):i;o="/".concat(o).replace(/\/+$/,"");return o||"/"};var o=n("g",(function(){return typeof window==="undefined"?"/":i(window.location.pathname)}));
/** Builds an absolute-in-the-app URL that already contains the deployed base. */var t=n("a",(function(n){if(n===void 0){n="/"}var r=e();var i=String(n||"/");var o=i.startsWith("/")?i:"/".concat(i);return o==="/"?r:r+o.replace(/^\/+/,"")}));
/** Updates the URL anchor without treating it as a route change. */var a=n("s",(function(n,r){var e=r===void 0?{}:r,i=e.replace,o=i===void 0?false:i;if(typeof window==="undefined")return;var t=n?"#".concat(encodeURIComponent(n)):"";var a="".concat(window.location.pathname).concat(window.location.search).concat(t);window.history[o?"replaceState":"pushState"](null,"",a)}))}}}));