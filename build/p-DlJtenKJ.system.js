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
var r=n("r",(function(n,r,e,i,t){{var u=r.querySelector("input.aux-input");if(!u){u=r.ownerDocument.createElement("input");u.type="hidden";u.classList.add("aux-input");r.appendChild(u)}u.disabled=t;u.name=e;u.value=i||""}}));var e=n("h",(function(n){return!!n.shadowRoot&&!!n.attachShadow}));var i=n("a",(function(n,r,e,i){if(typeof window!=="undefined"){var t=window;var u=t&&t.AnywhereUI&&t.AnywhereUI.config;if(u){var f=u.get("_ael");if(f){return f(n,r,e,i)}else if(u._ael){return u._ael(n,r,e,i)}}}return n.addEventListener(r,e,i)}));var t=n("b",(function(n,r,e,i){if(typeof window!=="undefined"){var t=window;var u=t&&t.AnywhereUI&&t.AnywhereUI.config;if(u){var f=u.get("_rel");if(f){return f(n,r,e,i)}else if(u._rel){return u._rel(n,r,e,i)}}}return n.removeEventListener(r,e,i)}));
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
             */var f=n("i",(function(n,r){if(r===void 0){r=[]}var e={};r.forEach((function(r){if(n.hasAttribute(r)){var i=n.getAttribute(r);if(i!==null){e[r]=n.getAttribute(r)}n.removeAttribute(r)}}));return e}))}}}));