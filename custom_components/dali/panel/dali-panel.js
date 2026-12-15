var k1=Object.defineProperty;var B1=Object.getOwnPropertyDescriptor;var S=(M,C,H,V)=>{for(var L=V>1?void 0:V?B1(C,H):C,r=M.length-1,e;r>=0;r--)(e=M[r])&&(L=(V?e(C,H,L):e(L))||L);return V&&L&&k1(C,H,L),L};var L1="M11,15H13V17H11V15M11,7H13V13H11V7M12,2C6.47,2 2,6.5 2,12A10,10 0 0,0 12,22A10,10 0 0,0 22,12A10,10 0 0,0 12,2M12,20A8,8 0 0,1 4,12A8,8 0 0,1 12,4A8,8 0 0,1 20,12A8,8 0 0,1 12,20Z";var M1="M21,7L9,19L3.5,13.5L4.91,12.09L9,16.17L19.59,5.59L21,7Z";var r1="M13 5C15.21 5 17 6.79 17 9C17 10.5 16.2 11.77 15 12.46V11.24C15.61 10.69 16 9.89 16 9C16 7.34 14.66 6 13 6S10 7.34 10 9C10 9.89 10.39 10.69 11 11.24V12.46C9.8 11.77 9 10.5 9 9C9 6.79 10.79 5 13 5M20 20.5C19.97 21.32 19.32 21.97 18.5 22H13C12.62 22 12.26 21.85 12 21.57L8 17.37L8.74 16.6C8.93 16.39 9.2 16.28 9.5 16.28H9.7L12 18V9C12 8.45 12.45 8 13 8S14 8.45 14 9V13.47L15.21 13.6L19.15 15.79C19.68 16.03 20 16.56 20 17.14V20.5M20 2H4C2.9 2 2 2.9 2 4V12C2 13.11 2.9 14 4 14H8V12L4 12L4 4H20L20 12H18V14H20V13.96L20.04 14C21.13 14 22 13.09 22 12V4C22 2.9 21.11 2 20 2Z";var e1="M15 14V16A1 1 0 0 1 14 17H10A1 1 0 0 1 9 16V14A5 5 0 1 1 15 14M14 18H10V19A1 1 0 0 0 11 20H13A1 1 0 0 0 14 19M7 19V18H5V19A1 1 0 0 0 6 20H7.17A2.93 2.93 0 0 1 7 19M5 10A6.79 6.79 0 0 1 5.68 7A4 4 0 0 0 4 14.45V16A1 1 0 0 0 5 17H7V14.88A6.92 6.92 0 0 1 5 10M17 18V19A2.93 2.93 0 0 1 16.83 20H18A1 1 0 0 0 19 19V18M18.32 7A6.79 6.79 0 0 1 19 10A6.92 6.92 0 0 1 17 14.88V17H19A1 1 0 0 0 20 16V14.45A4 4 0 0 0 18.32 7Z";var A1="M12,2A7,7 0 0,1 19,9C19,11.38 17.81,13.47 16,14.74V17A1,1 0 0,1 15,18H9A1,1 0 0,1 8,17V14.74C6.19,13.47 5,11.38 5,9A7,7 0 0,1 12,2M9,21V20H15V21A1,1 0 0,1 14,22H10A1,1 0 0,1 9,21M12,4A5,5 0 0,0 7,9C7,11.05 8.23,12.81 10,13.58V16H14V13.58C15.77,12.81 17,11.05 17,9A5,5 0 0,0 12,4Z";var t1="M17.65,6.35C16.2,4.9 14.21,4 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20C15.73,20 18.84,17.45 19.73,14H17.65C16.83,16.33 14.61,18 12,18A6,6 0 0,1 6,12A6,6 0 0,1 12,6C13.66,6 15.14,6.69 16.22,7.78L13,11H20V4L17.65,6.35Z";var D=globalThis,E=D.ShadowRoot&&(D.ShadyCSS===void 0||D.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,G=Symbol(),i1=new WeakMap,f=class{constructor(C,H,V){if(this._$cssResult$=!0,V!==G)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=C,this.t=H}get styleSheet(){let C=this.o,H=this.t;if(E&&C===void 0){let V=H!==void 0&&H.length===1;V&&(C=i1.get(H)),C===void 0&&((this.o=C=new CSSStyleSheet).replaceSync(this.cssText),V&&i1.set(H,C))}return C}toString(){return this.cssText}},o1=M=>new f(typeof M=="string"?M:M+"",void 0,G),$=(M,...C)=>{let H=M.length===1?M[0]:C.reduce((V,L,r)=>V+(e=>{if(e._$cssResult$===!0)return e.cssText;if(typeof e=="number")return e;throw Error("Value passed to 'css' function must be a 'css' function result: "+e+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(L)+M[r+1],M[0]);return new f(H,M,G)},a1=(M,C)=>{if(E)M.adoptedStyleSheets=C.map(H=>H instanceof CSSStyleSheet?H:H.styleSheet);else for(let H of C){let V=document.createElement("style"),L=D.litNonce;L!==void 0&&V.setAttribute("nonce",L),V.textContent=H.cssText,M.appendChild(V)}},_=E?M=>M:M=>M instanceof CSSStyleSheet?(C=>{let H="";for(let V of C.cssRules)H+=V.cssText;return o1(H)})(M):M;var{is:P1,defineProperty:T1,getOwnPropertyDescriptor:w1,getOwnPropertyNames:y1,getOwnPropertySymbols:b1,getPrototypeOf:F1}=Object,W=globalThis,d1=W.trustedTypes,R1=d1?d1.emptyScript:"",D1=W.reactiveElementPolyfillSupport,k=(M,C)=>M,B={toAttribute(M,C){switch(C){case Boolean:M=M?R1:null;break;case Object:case Array:M=M==null?M:JSON.stringify(M)}return M},fromAttribute(M,C){let H=M;switch(C){case Boolean:H=M!==null;break;case Number:H=M===null?null:Number(M);break;case Object:case Array:try{H=JSON.parse(M)}catch{H=null}}return H}},N=(M,C)=>!P1(M,C),p1={attribute:!0,type:String,converter:B,reflect:!1,useDefault:!1,hasChanged:N};Symbol.metadata??=Symbol("metadata"),W.litPropertyMetadata??=new WeakMap;var x=class extends HTMLElement{static addInitializer(C){this._$Ei(),(this.l??=[]).push(C)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(C,H=p1){if(H.state&&(H.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(C)&&((H=Object.create(H)).wrapped=!0),this.elementProperties.set(C,H),!H.noAccessor){let V=Symbol(),L=this.getPropertyDescriptor(C,V,H);L!==void 0&&T1(this.prototype,C,L)}}static getPropertyDescriptor(C,H,V){let{get:L,set:r}=w1(this.prototype,C)??{get(){return this[H]},set(e){this[H]=e}};return{get:L,set(e){let t=L?.call(this);r?.call(this,e),this.requestUpdate(C,t,V)},configurable:!0,enumerable:!0}}static getPropertyOptions(C){return this.elementProperties.get(C)??p1}static _$Ei(){if(this.hasOwnProperty(k("elementProperties")))return;let C=F1(this);C.finalize(),C.l!==void 0&&(this.l=[...C.l]),this.elementProperties=new Map(C.elementProperties)}static finalize(){if(this.hasOwnProperty(k("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(k("properties"))){let H=this.properties,V=[...y1(H),...b1(H)];for(let L of V)this.createProperty(L,H[L])}let C=this[Symbol.metadata];if(C!==null){let H=litPropertyMetadata.get(C);if(H!==void 0)for(let[V,L]of H)this.elementProperties.set(V,L)}this._$Eh=new Map;for(let[H,V]of this.elementProperties){let L=this._$Eu(H,V);L!==void 0&&this._$Eh.set(L,H)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(C){let H=[];if(Array.isArray(C)){let V=new Set(C.flat(1/0).reverse());for(let L of V)H.unshift(_(L))}else C!==void 0&&H.push(_(C));return H}static _$Eu(C,H){let V=H.attribute;return V===!1?void 0:typeof V=="string"?V:typeof C=="string"?C.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(C=>this.enableUpdating=C),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(C=>C(this))}addController(C){(this._$EO??=new Set).add(C),this.renderRoot!==void 0&&this.isConnected&&C.hostConnected?.()}removeController(C){this._$EO?.delete(C)}_$E_(){let C=new Map,H=this.constructor.elementProperties;for(let V of H.keys())this.hasOwnProperty(V)&&(C.set(V,this[V]),delete this[V]);C.size>0&&(this._$Ep=C)}createRenderRoot(){let C=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return a1(C,this.constructor.elementStyles),C}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(C=>C.hostConnected?.())}enableUpdating(C){}disconnectedCallback(){this._$EO?.forEach(C=>C.hostDisconnected?.())}attributeChangedCallback(C,H,V){this._$AK(C,V)}_$ET(C,H){let V=this.constructor.elementProperties.get(C),L=this.constructor._$Eu(C,V);if(L!==void 0&&V.reflect===!0){let r=(V.converter?.toAttribute!==void 0?V.converter:B).toAttribute(H,V.type);this._$Em=C,r==null?this.removeAttribute(L):this.setAttribute(L,r),this._$Em=null}}_$AK(C,H){let V=this.constructor,L=V._$Eh.get(C);if(L!==void 0&&this._$Em!==L){let r=V.getPropertyOptions(L),e=typeof r.converter=="function"?{fromAttribute:r.converter}:r.converter?.fromAttribute!==void 0?r.converter:B;this._$Em=L;let t=e.fromAttribute(H,r.type);this[L]=t??this._$Ej?.get(L)??t,this._$Em=null}}requestUpdate(C,H,V,L=!1,r){if(C!==void 0){let e=this.constructor;if(L===!1&&(r=this[C]),V??=e.getPropertyOptions(C),!((V.hasChanged??N)(r,H)||V.useDefault&&V.reflect&&r===this._$Ej?.get(C)&&!this.hasAttribute(e._$Eu(C,V))))return;this.C(C,H,V)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(C,H,{useDefault:V,reflect:L,wrapped:r},e){V&&!(this._$Ej??=new Map).has(C)&&(this._$Ej.set(C,e??H??this[C]),r!==!0||e!==void 0)||(this._$AL.has(C)||(this.hasUpdated||V||(H=void 0),this._$AL.set(C,H)),L===!0&&this._$Em!==C&&(this._$Eq??=new Set).add(C))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(H){Promise.reject(H)}let C=this.scheduleUpdate();return C!=null&&await C,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[L,r]of this._$Ep)this[L]=r;this._$Ep=void 0}let V=this.constructor.elementProperties;if(V.size>0)for(let[L,r]of V){let{wrapped:e}=r,t=this[L];e!==!0||this._$AL.has(L)||t===void 0||this.C(L,void 0,r,t)}}let C=!1,H=this._$AL;try{C=this.shouldUpdate(H),C?(this.willUpdate(H),this._$EO?.forEach(V=>V.hostUpdate?.()),this.update(H)):this._$EM()}catch(V){throw C=!1,this._$EM(),V}C&&this._$AE(H)}willUpdate(C){}_$AE(C){this._$EO?.forEach(H=>H.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(C)),this.updated(C)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(C){return!0}update(C){this._$Eq&&=this._$Eq.forEach(H=>this._$ET(H,this[H])),this._$EM()}updated(C){}firstUpdated(C){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[k("elementProperties")]=new Map,x[k("finalized")]=new Map,D1?.({ReactiveElement:x}),(W.reactiveElementVersions??=[]).push("2.1.2");var J=globalThis,m1=M=>M,I=J.trustedTypes,v1=I?I.createPolicy("lit-html",{createHTML:M=>M}):void 0,u1="$lit$",n=`lit$${Math.random().toFixed(9).slice(2)}$`,c1="?"+n,E1=`<${c1}>`,s=document,T=()=>s.createComment(""),w=M=>M===null||typeof M!="object"&&typeof M!="function",C1=Array.isArray,W1=M=>C1(M)||typeof M?.[Symbol.iterator]=="function",z=`[ 	
\f\r]`,P=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,x1=/-->/g,l1=/>/g,u=RegExp(`>|${z}(?:([^\\s"'>=/]+)(${z}*=${z}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),n1=/'/g,Z1=/"/g,s1=/^(?:script|style|textarea|title)$/i,H1=M=>(C,...H)=>({_$litType$:M,strings:C,values:H}),p=H1(1),J1=H1(2),C2=H1(3),O=Symbol.for("lit-noChange"),o=Symbol.for("lit-nothing"),S1=new WeakMap,c=s.createTreeWalker(s,129);function O1(M,C){if(!C1(M)||!M.hasOwnProperty("raw"))throw Error("invalid template strings array");return v1!==void 0?v1.createHTML(C):C}var N1=(M,C)=>{let H=M.length-1,V=[],L,r=C===2?"<svg>":C===3?"<math>":"",e=P;for(let t=0;t<H;t++){let A=M[t],a,d,i=-1,v=0;for(;v<A.length&&(e.lastIndex=v,d=e.exec(A),d!==null);)v=e.lastIndex,e===P?d[1]==="!--"?e=x1:d[1]!==void 0?e=l1:d[2]!==void 0?(s1.test(d[2])&&(L=RegExp("</"+d[2],"g")),e=u):d[3]!==void 0&&(e=u):e===u?d[0]===">"?(e=L??P,i=-1):d[1]===void 0?i=-2:(i=e.lastIndex-d[2].length,a=d[1],e=d[3]===void 0?u:d[3]==='"'?Z1:n1):e===Z1||e===n1?e=u:e===x1||e===l1?e=P:(e=u,L=void 0);let l=e===u&&M[t+1].startsWith("/>")?" ":"";r+=e===P?A+E1:i>=0?(V.push(a),A.slice(0,i)+u1+A.slice(i)+n+l):A+n+(i===-2?t:l)}return[O1(M,r+(M[H]||"<?>")+(C===2?"</svg>":C===3?"</math>":"")),V]},y=class M{constructor({strings:C,_$litType$:H},V){let L;this.parts=[];let r=0,e=0,t=C.length-1,A=this.parts,[a,d]=N1(C,H);if(this.el=M.createElement(a,V),c.currentNode=this.el.content,H===2||H===3){let i=this.el.content.firstChild;i.replaceWith(...i.childNodes)}for(;(L=c.nextNode())!==null&&A.length<t;){if(L.nodeType===1){if(L.hasAttributes())for(let i of L.getAttributeNames())if(i.endsWith(u1)){let v=d[e++],l=L.getAttribute(i).split(n),R=/([.?@])?(.*)/.exec(v);A.push({type:1,index:r,name:R[2],strings:l,ctor:R[1]==="."?q:R[1]==="?"?j:R[1]==="@"?X:g}),L.removeAttribute(i)}else i.startsWith(n)&&(A.push({type:6,index:r}),L.removeAttribute(i));if(s1.test(L.tagName)){let i=L.textContent.split(n),v=i.length-1;if(v>0){L.textContent=I?I.emptyScript:"";for(let l=0;l<v;l++)L.append(i[l],T()),c.nextNode(),A.push({type:2,index:++r});L.append(i[v],T())}}}else if(L.nodeType===8)if(L.data===c1)A.push({type:2,index:r});else{let i=-1;for(;(i=L.data.indexOf(n,i+1))!==-1;)A.push({type:7,index:r}),i+=n.length-1}r++}}static createElement(C,H){let V=s.createElement("template");return V.innerHTML=C,V}};function h(M,C,H=M,V){if(C===O)return C;let L=V!==void 0?H._$Co?.[V]:H._$Cl,r=w(C)?void 0:C._$litDirective$;return L?.constructor!==r&&(L?._$AO?.(!1),r===void 0?L=void 0:(L=new r(M),L._$AT(M,H,V)),V!==void 0?(H._$Co??=[])[V]=L:H._$Cl=L),L!==void 0&&(C=h(M,L._$AS(M,C.values),L,V)),C}var K=class{constructor(C,H){this._$AV=[],this._$AN=void 0,this._$AD=C,this._$AM=H}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(C){let{el:{content:H},parts:V}=this._$AD,L=(C?.creationScope??s).importNode(H,!0);c.currentNode=L;let r=c.nextNode(),e=0,t=0,A=V[0];for(;A!==void 0;){if(e===A.index){let a;A.type===2?a=new b(r,r.nextSibling,this,C):A.type===1?a=new A.ctor(r,A.name,A.strings,this,C):A.type===6&&(a=new Y(r,this,C)),this._$AV.push(a),A=V[++t]}e!==A?.index&&(r=c.nextNode(),e++)}return c.currentNode=s,L}p(C){let H=0;for(let V of this._$AV)V!==void 0&&(V.strings!==void 0?(V._$AI(C,V,H),H+=V.strings.length-2):V._$AI(C[H])),H++}},b=class M{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(C,H,V,L){this.type=2,this._$AH=o,this._$AN=void 0,this._$AA=C,this._$AB=H,this._$AM=V,this.options=L,this._$Cv=L?.isConnected??!0}get parentNode(){let C=this._$AA.parentNode,H=this._$AM;return H!==void 0&&C?.nodeType===11&&(C=H.parentNode),C}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(C,H=this){C=h(this,C,H),w(C)?C===o||C==null||C===""?(this._$AH!==o&&this._$AR(),this._$AH=o):C!==this._$AH&&C!==O&&this._(C):C._$litType$!==void 0?this.$(C):C.nodeType!==void 0?this.T(C):W1(C)?this.k(C):this._(C)}O(C){return this._$AA.parentNode.insertBefore(C,this._$AB)}T(C){this._$AH!==C&&(this._$AR(),this._$AH=this.O(C))}_(C){this._$AH!==o&&w(this._$AH)?this._$AA.nextSibling.data=C:this.T(s.createTextNode(C)),this._$AH=C}$(C){let{values:H,_$litType$:V}=C,L=typeof V=="number"?this._$AC(C):(V.el===void 0&&(V.el=y.createElement(O1(V.h,V.h[0]),this.options)),V);if(this._$AH?._$AD===L)this._$AH.p(H);else{let r=new K(L,this),e=r.u(this.options);r.p(H),this.T(e),this._$AH=r}}_$AC(C){let H=S1.get(C.strings);return H===void 0&&S1.set(C.strings,H=new y(C)),H}k(C){C1(this._$AH)||(this._$AH=[],this._$AR());let H=this._$AH,V,L=0;for(let r of C)L===H.length?H.push(V=new M(this.O(T()),this.O(T()),this,this.options)):V=H[L],V._$AI(r),L++;L<H.length&&(this._$AR(V&&V._$AB.nextSibling,L),H.length=L)}_$AR(C=this._$AA.nextSibling,H){for(this._$AP?.(!1,!0,H);C!==this._$AB;){let V=m1(C).nextSibling;m1(C).remove(),C=V}}setConnected(C){this._$AM===void 0&&(this._$Cv=C,this._$AP?.(C))}},g=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(C,H,V,L,r){this.type=1,this._$AH=o,this._$AN=void 0,this.element=C,this.name=H,this._$AM=L,this.options=r,V.length>2||V[0]!==""||V[1]!==""?(this._$AH=Array(V.length-1).fill(new String),this.strings=V):this._$AH=o}_$AI(C,H=this,V,L){let r=this.strings,e=!1;if(r===void 0)C=h(this,C,H,0),e=!w(C)||C!==this._$AH&&C!==O,e&&(this._$AH=C);else{let t=C,A,a;for(C=r[0],A=0;A<r.length-1;A++)a=h(this,t[V+A],H,A),a===O&&(a=this._$AH[A]),e||=!w(a)||a!==this._$AH[A],a===o?C=o:C!==o&&(C+=(a??"")+r[A+1]),this._$AH[A]=a}e&&!L&&this.j(C)}j(C){C===o?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,C??"")}},q=class extends g{constructor(){super(...arguments),this.type=3}j(C){this.element[this.name]=C===o?void 0:C}},j=class extends g{constructor(){super(...arguments),this.type=4}j(C){this.element.toggleAttribute(this.name,!!C&&C!==o)}},X=class extends g{constructor(C,H,V,L,r){super(C,H,V,L,r),this.type=5}_$AI(C,H=this){if((C=h(this,C,H,0)??o)===O)return;let V=this._$AH,L=C===o&&V!==o||C.capture!==V.capture||C.once!==V.once||C.passive!==V.passive,r=C!==o&&(V===o||L);L&&this.element.removeEventListener(this.name,this,V),r&&this.element.addEventListener(this.name,this,C),this._$AH=C}handleEvent(C){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,C):this._$AH.handleEvent(C)}},Y=class{constructor(C,H,V){this.element=C,this.type=6,this._$AN=void 0,this._$AM=H,this.options=V}get _$AU(){return this._$AM._$AU}_$AI(C){h(this,C)}};var I1=J.litHtmlPolyfillSupport;I1?.(y,b),(J.litHtmlVersions??=[]).push("3.3.3");var h1=(M,C,H)=>{let V=H?.renderBefore??C,L=V._$litPart$;if(L===void 0){let r=H?.renderBefore??null;V._$litPart$=L=new b(C.insertBefore(T(),r),r,void 0,H??{})}return L._$AI(M),L};var V1=globalThis,Z=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let C=super.createRenderRoot();return this.renderOptions.renderBefore??=C.firstChild,C}update(C){let H=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(C),this._$Do=h1(H,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return O}};Z._$litElement$=!0,Z.finalized=!0,V1.litElementHydrateSupport?.({LitElement:Z});var U1=V1.litElementPolyfillSupport;U1?.({LitElement:Z});(V1.litElementVersions??=[]).push("4.2.2");var g1=M=>(C,H)=>{H!==void 0?H.addInitializer(()=>{customElements.define(M,C)}):customElements.define(M,C)};var Q1={attribute:!0,type:String,converter:B,reflect:!1,hasChanged:N},G1=(M=Q1,C,H)=>{let{kind:V,metadata:L}=H,r=globalThis.litPropertyMetadata.get(L);if(r===void 0&&globalThis.litPropertyMetadata.set(L,r=new Map),V==="setter"&&((M=Object.create(M)).wrapped=!0),r.set(H.name,M),V==="accessor"){let{name:e}=H;return{set(t){let A=C.get.call(this);C.set.call(this,t),this.requestUpdate(e,A,M,!0,t)},init(t){return t!==void 0&&this.C(e,void 0,M,t),t}}}if(V==="setter"){let{name:e}=H;return function(t){let A=this[e];C.call(this,t),this.requestUpdate(e,A,M,!0,t)}}throw Error("Unsupported decorator location: "+V)};function F(M){return(C,H)=>typeof H=="object"?G1(M,C,H):((V,L,r)=>{let e=L.hasOwnProperty(r);return L.constructor.createProperty(r,V),e?Object.getOwnPropertyDescriptor(L,r):void 0})(M,C,H)}function U(M){return F({...M,state:!0,attribute:!1})}var f1={6:"LED module"},$1=M=>f1[M]?`${f1[M]} (DT${M}, IEC 62386-${201+M})`:`Device type ${M}`,_1=(M,C)=>{M.dispatchEvent(new CustomEvent("hass-notification",{bubbles:!0,composed:!0,detail:{message:C}}))},m=class extends Z{constructor(){super(...arguments);this.narrow=!1;this._rescanning=new Set}firstUpdated(){this._fetchInterfaces()}async _fetchInterfaces(){try{let{interfaces:H}=await this.hass.callWS({type:"dali/interfaces"});this._interfaces=H,this._error=void 0}catch(H){this._error=H.message||String(H)}}render(){return p`
      <hass-subpage
        .hass=${this.hass}
        .narrow=${this.narrow}
        header="DALI"
        back-path="/config/connectivity"
      >
        <ha-icon-button
          slot="toolbar-icon"
          label="Refresh"
          .path=${t1}
          @click=${this._fetchInterfaces}
        ></ha-icon-button>
        <div class="container">${this._renderContent()}</div>
      </hass-subpage>
    `}_renderContent(){return this._error!==void 0?p`
        <ha-alert alert-type="error" title="Failed to load DALI interfaces">
          ${this._error}
        </ha-alert>
      `:this._interfaces?this._interfaces.length?p`${this._interfaces.map(H=>this._renderInterface(H))}`:p`
        <ha-card>
          <div class="card-content">
            <div class="empty">No DALI interfaces are configured.</div>
          </div>
        </ha-card>
      `:p`<div class="loading"><ha-spinner></ha-spinner></div>`}_renderInterface(H){let V=H.connected?"ok":"disconnected",L=this._rescanning.has(H.config_entry_id),r=`${H.gear.length} control gear`,e=`${H.control_devices.length} control devices`;return p`
      <ha-card>
        <div class="card-content">
          <div class="heading">
            <div class="icon ${V}">
              <ha-svg-icon
                .path=${H.connected?M1:L1}
              ></ha-svg-icon>
            </div>
            <div class="details">
              ${H.label}
              <br />
              <small>
                ${H.connected?"Connected":"Disconnected"} ·
                ${r}
                ${H.control_devices.length?p`· ${e}`:o}
              </small>
            </div>
            <ha-svg-icon class="logo" .path=${e1}></ha-svg-icon>
          </div>
        </div>
        ${H.gear.length||H.control_devices.length?p`<div class="items">
              ${H.gear.map(t=>this._renderGear(t))}
              ${H.control_devices.map(t=>this._renderControlDevice(t))}
            </div>`:p`<div class="card-content">
              <div class="empty">No control gear found on this bus.</div>
            </div>`}
        <div class="card-actions">
          <ha-button
            size="s"
            .configEntryId=${H.config_entry_id}
            .disabled=${L||!H.connected}
            @click=${this._rescan}
          >
            ${L?"Rescanning\u2026":"Rescan bus"}
          </ha-button>
        </div>
      </ha-card>
    `}_renderGear(H){let V=H.device_types.map(L=>$1(L)).join(", ");return p`
      <div class="row">
        <ha-svg-icon
          class=${H.available?"":"unavailable"}
          .path=${A1}
        ></ha-svg-icon>
        <div class="row-text">
          <div class="headline">A${H.address} · ${H.name}</div>
          <div class="supporting">
            ${H.available?V:"Unavailable"}
          </div>
        </div>
        ${H.available&&H.level!==null?p`<div class="level">
              ${Math.round(H.level/255*100)}%
            </div>`:o}
      </div>
    `}_renderControlDevice(H){return p`
      <div class="row">
        <ha-svg-icon
          class=${H.available?"":"unavailable"}
          .path=${r1}
        ></ha-svg-icon>
        <div class="row-text">
          <div class="headline">A${H.address} · ${H.name}</div>
          <div class="supporting">
            ${H.available?"Control device":"Unavailable"}
          </div>
        </div>
      </div>
    `}async _rescan(H){let V=H.currentTarget.configEntryId;this._rescanning=new Set(this._rescanning).add(V);try{let{interfaces:L}=await this.hass.callWS({type:"dali/rescan",config_entry_id:V});this._interfaces=L}catch(L){_1(this,`Rescan failed: ${L.message||L}`)}finally{let L=new Set(this._rescanning);L.delete(V),this._rescanning=L}}};m.styles=$`
    .container {
      padding: 8px 16px 16px;
    }
    ha-card,
    ha-alert {
      display: block;
      margin: 0 auto 16px;
      max-width: 600px;
    }
    ha-card:first-child {
      margin-top: 24px;
    }
    .loading {
      display: flex;
      justify-content: center;
      padding: 48px 0;
    }
    .heading {
      display: flex;
      align-items: center;
      column-gap: 16px;
    }
    .heading .logo {
      margin-inline-start: auto;
      --mdc-icon-size: 40px;
    }
    .heading .icon {
      position: relative;
      border-radius: 20px;
      width: 40px;
      height: 40px;
      display: flex;
      align-items: center;
      justify-content: center;
      overflow: hidden;
      flex-shrink: 0;
      --icon-color: var(--primary-color);
    }
    .heading .icon.ok {
      --icon-color: var(--success-color);
    }
    .heading .icon.disconnected {
      --icon-color: var(--warning-color);
    }
    .heading .icon::before {
      display: block;
      content: "";
      position: absolute;
      inset: 0;
      background-color: var(--icon-color);
      opacity: 0.2;
    }
    .heading .icon ha-svg-icon {
      color: var(--icon-color);
      width: 24px;
      height: 24px;
    }
    .heading .details {
      font-size: 20px;
      line-height: 1.2;
      color: var(--primary-text-color);
    }
    .heading small {
      font-size: 14px;
      line-height: 1.2;
      letter-spacing: 0.25px;
      color: var(--secondary-text-color);
    }
    .items {
      border-top: 1px solid var(--divider-color);
    }
    .row {
      display: flex;
      align-items: center;
      column-gap: 16px;
      padding: 8px 16px;
    }
    .row ha-svg-icon {
      flex-shrink: 0;
      color: var(--primary-text-color);
    }
    .row .unavailable {
      color: var(--disabled-text-color);
    }
    .row-text {
      flex: 1;
      min-width: 0;
    }
    .row .headline {
      color: var(--primary-text-color);
    }
    .row .supporting {
      font-size: 14px;
      color: var(--secondary-text-color);
    }
    .level {
      color: var(--secondary-text-color);
      font-size: 14px;
    }
    .empty {
      padding: 16px;
      color: var(--secondary-text-color);
    }
  `,S([F({attribute:!1})],m.prototype,"hass",2),S([F({type:Boolean})],m.prototype,"narrow",2),S([U()],m.prototype,"_interfaces",2),S([U()],m.prototype,"_error",2),S([U()],m.prototype,"_rescanning",2),m=S([g1("dali-config-dashboard")],m);export{m as DaliConfigDashboard};
