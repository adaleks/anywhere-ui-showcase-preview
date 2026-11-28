System.register([],(function(n){"use strict";return{execute:function(){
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
var e=n("r",(function(n,e,i,r,t){{var u=e.querySelector("input.aux-input");if(!u){u=e.ownerDocument.createElement("input");u.type="hidden";u.classList.add("aux-input");e.appendChild(u)}u.disabled=t;u.name=i;u.value=r||""}}));var i=n("h",(function(n){return!!n.shadowRoot&&!!n.attachShadow}));var r=n("a",(function(n,e,i,r){if(typeof window!=="undefined"){var t=window;var u=t&&t.AnywhereUI&&t.AnywhereUI.config;if(u){var f=typeof u.get==="function"?u.get("_ael"):u._ael;if(f){return f(n,e,i,r)}else if(u._ael){return u._ael(n,e,i,r)}}}return n.addEventListener(e,i,r)}));var t=n("b",(function(n,e,i,r){if(typeof window!=="undefined"){var t=window;var u=t&&t.AnywhereUI&&t.AnywhereUI.config;if(u){var f=typeof u.get==="function"?u.get("_rel"):u._rel;if(f){return f(n,e,i,r)}else if(u._rel){return u._rel(n,e,i,r)}}}return n.removeEventListener(e,i,r)}));
/**
             * Patched version of requestAnimationFrame that avoids ngzone
             * Use only when you know ngzone should not run
             */var u=n("c",(function(n){if(typeof __zone_symbol__requestAnimationFrame==="function"){return __zone_symbol__requestAnimationFrame(n)}if(typeof requestAnimationFrame==="function"){return requestAnimationFrame(n)}return setTimeout(n)}));
/**
             * Elements inside of web components sometimes need to inherit global attributes
             * set on the host. For example, the inner input in `ion-input` should inherit
             * the `title` attribute that developers set directly on `ion-input`. This
             * helper function should be called in componentWillLoad and assigned to a variable
             * that is later used in the render function.
             *
             * This does not need to be reactive as changing attributes on the host element
             * does not trigger a re-render.
             */var f=n("i",(function(n,e){if(e===void 0){e=[]}var i={};e.forEach((function(e){if(n.hasAttribute(e)){var r=n.getAttribute(e);if(r!==null){i[e]=n.getAttribute(e)}n.removeAttribute(e)}}));return i}))}}}));