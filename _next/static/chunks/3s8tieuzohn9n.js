(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,59709,e=>{"use strict";var t=e.i(18566),r=e.i(71645);let a={travel:0,lastEvent:0,turned:!1,turnedAt:0,scrolled:!1},n={target:0,at:-1/0};function s(e){return!!a.turned&&!(e-a.turnedAt>2500)&&(e-a.lastEvent<=250||e-a.turnedAt<700)}let i=!1;function o(e){let t=performance.now();s(t)?(a.lastEvent=t,e.cancelable&&e.preventDefault()):l()}function l(){window.removeEventListener("wheel",o),i=!1}e.s(["UniverseKeys",0,function({previous:e,next:c}){let d=(0,t.useRouter)();return(0,r.useEffect)(()=>{let t=t=>{if(t.defaultPrevented||t.repeat||t.altKey||t.ctrlKey||t.metaKey||t.shiftKey)return;let r=t.target;if(r&&(r.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(r.tagName)))return;let a="ArrowLeft"===t.key?e:"ArrowRight"===t.key?c:void 0;a&&(t.preventDefault(),d.push(a))},r=t=>{if(t.ctrlKey||t.metaKey||window.visualViewport&&window.visualViewport.scale>1.01)return;let r=performance.now();if(s(r)){a.lastEvent=r,t.cancelable&&t.preventDefault();return}if(r-a.lastEvent>250&&(a.travel=0,a.turned=!1,a.scrolled=!1),a.lastEvent=r,a.turned&&(a.scrolled=!0),Math.abs(t.deltaX)>Math.abs(t.deltaY))return;let u=t.target?.closest(".uv-sheet"),f=t.deltaY>0?c:t.deltaY<0?e:void 0;if(!u||!f||!t.cancelable){a.scrolled=!0,a.travel=0;return}t.preventDefault();let h=t.deltaY*(1===t.deltaMode?40:2===t.deltaMode?window.innerHeight:1),m=u.closest("main")??u,v=Math.max(0,window.scrollY+m.getBoundingClientRect().bottom-window.innerHeight),p=r-n.at<400?n.target:window.scrollY;if(!(h>0?p>=v-2:p<=2)){a.scrolled=!0,a.travel=0;let e=Math.min(v,Math.max(0,p+h));n.target=e,n.at=r,window.scrollTo({top:e,behavior:40>Math.abs(h)?"instant":"smooth"});return}a.scrolled||(a.travel+=h,30>Math.abs(a.travel)||(a.travel=0,a.turned=!0,a.turnedAt=r,i||(i=!0,window.addEventListener("wheel",o,{passive:!1})),window.setTimeout(()=>{s(performance.now())||l()},2550),d.push(f)))};return window.addEventListener("keydown",t),window.addEventListener("wheel",r,{passive:!1}),()=>{window.removeEventListener("keydown",t),window.removeEventListener("wheel",r)}},[e,c,d]),null}])},96396,e=>{"use strict";var t=e.i(43476),r=e.i(71645),a=e.i(66577);let n={void:{en:"The Darkness",tr:"Karanlık"},scream:{en:"The Scream of the Universe",tr:"Evren'in Çığlığı"},"blood-crest":{en:"A crest of the Ezelîler",tr:"Bir Ezelî arması"},"masked-crest":{en:"A masked crest of the Ezelîler",tr:"Maskeli bir Ezelî arması"},"hunter-crest":{en:"A hunting crest of the Ezelîler",tr:"Avcı bir Ezelî arması"},"flower-crest":{en:"A flowering crest of the Ezelîler",tr:"Çiçekli bir Ezelî arması"},wild:{en:"The Wild",tr:"Vahşi"},electric:{en:"Lightning",tr:"Elektrik"},frost:{en:"Frost",tr:"Ayaz"},fire:{en:"Fire",tr:"Ateş"},heart:{en:"The Crystal Heart",tr:"Kristal Kalp"},crown:{en:"The Crown of the God Emperor",tr:"Ulu İmparator'un Tacı"}},s={void:["D"],scream:["D","S"],"flower-crest":["D","S"]},i="/assets/universe/semboller";function o({name:e,locale:r,className:a="",decorative:l=!1,size:c="D"}){let d=n[e][r],u=`url(${i}/${e}-${c}.svg)`,f=s[e]?.includes(c)?`url(${i}/${e}-${c}-ic.svg)`:null;return(0,t.jsxs)("span",{className:`uv-mark ${a}`,role:l?void 0:"img","aria-hidden":!!l||void 0,"aria-label":l?void 0:d,children:[f&&(0,t.jsx)("span",{className:"uv-mark-plate",style:{maskImage:f,WebkitMaskImage:f}}),(0,t.jsx)("span",{className:"uv-mark-body",style:{maskImage:u,WebkitMaskImage:u}})]})}var l=e.i(85982),c=e.i(2417);let d=e=>Math.min(1,Math.max(0,e)),u=e=>e*e*(3-2*e);e.s(["UniverseTale",0,function({chapters:e,coverFocus:n,locale:s,label:i,previous:f,next:h,cover:m,panels:v,end:p}){let{box:g,active:b,ready:E,onKeyDown:w}=(0,c.O)("tale",e.map(e=>e.id),{scroll:!0}),x=Math.max(0,e.findIndex(e=>e.id===b)),k=(0,r.useRef)(null),y=(0,r.useRef)(null),T=(0,r.useRef)(0);T.current=x+1,(0,c.u)(y,b);let{painted:A}=(0,l.f)({canvas:k,sources:t=>[0,...e.map((e,t)=>t+1)].map(e=>`/assets/universe/scene-${e}-${t>1e3||1.2*innerHeight>1100?1920:960}.webp`),focus:[n,...e.map(e=>e.focus)],look:{kind:()=>4,mode:()=>3,head:84},where:()=>g.current&&g.current.getBoundingClientRect().top<.5*innerHeight?T.current:0,shade:()=>{let e=g.current?.getBoundingClientRect(),t=e?u(d((-e.top-.12*innerHeight)/(.45*innerHeight))):0;return{dim:.42*t,side:t,head:84+64*(e?u(d((.5*innerHeight-e.top)/(.5*innerHeight-84))):0)}},duration:1500}),R=e[x-1],q=e[x+1];return(0,t.jsxs)("div",{className:`tale${A?" is-painted":""}`,children:[(0,t.jsx)("div",{className:"tale-stage","aria-hidden":"true",children:(0,t.jsx)("canvas",{ref:k})}),m,(0,t.jsxs)("div",{ref:g,className:"tale-chapters",children:[(0,t.jsxs)("div",{className:"tabs-bar tale-bar",children:[(0,t.jsx)("a",{className:"tale-step",href:R?`#${R.id}`:void 0,"aria-disabled":!R,"aria-label":R?`${f}: ${R.name}`:f,children:(0,t.jsx)(a.f,{direction:"right"})}),(0,t.jsx)("div",{ref:y,className:"tabs-row",role:"tablist","aria-label":i,onKeyDown:w,children:e.map(e=>(0,t.jsxs)("a",{id:`tab-${e.id}`,role:"tab",href:`#${e.id}`,title:e.name,"aria-label":e.name,"aria-selected":e.id===b,"aria-controls":e.id,tabIndex:e.id===b?0:-1,children:[(0,t.jsx)(o,{name:e.symbol,locale:s,size:"S",decorative:!0}),(0,t.jsx)("span",{children:e.name})]},e.id))}),(0,t.jsx)("a",{className:"tale-step",href:q?`#${q.id}`:void 0,"aria-disabled":!q,"aria-label":q?`${h}: ${q.name}`:h,children:(0,t.jsx)(a.f,{direction:"right"})})]}),e.map((r,n)=>{let s=e[n+1];return(0,t.jsxs)("article",{id:r.id,"data-panel":`tale:${r.id}`,className:"tale-chapter",role:"tabpanel","aria-labelledby":`tab-${r.id}`,hidden:E&&r.id!==b,children:[v[n],s?(0,t.jsxs)("a",{className:"tale-next",href:`#${s.id}`,children:[(0,t.jsx)("span",{children:h}),s.name," ",(0,t.jsx)(a.f,{direction:"right"})]}):p]},r.id)})]})]})}],96396)},85982,e=>{"use strict";var t=e.i(71645);let r=`#version 300 es
in vec2 p; out vec2 v; void main(){ v = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`,a=`#version 300 es
precision highp float;
in vec2 v; out vec4 o;
uniform sampler2D a, b;
uniform vec2 res, mouse;
uniform float t, p, mode, kindA, kindB, focusA, focusB, aspect, dim, head, side;

float h(vec2 q){ q = fract(q * vec2(123.34, 456.21)); q += dot(q, q + 45.32); return fract(q.x * q.y); }
float n(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f);
  return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 q){ return n(q) * .55 + n(q * 2.1 + 7.) * .3 + n(q * 4.3 + 3.) * .15; }

/* Screen position to picture position: cover on a wide screen; on a tall one the picture fills the upper part. */
vec2 fit(vec2 u, float zoom, float focus, out float shade){
  float r = res.x / res.y; shade = 1.;
  if (r < 1.) {
    float base = .3; shade = smoothstep(base - .02, base + .24, u.y);
    u.y = max(0., (u.y - base) / (1. - base - head)); r /= (1. - base - head);
  }
  else { u.y = u.y / (1. - head); r /= (1. - head); } /* the site header lies over the top of the picture */
  vec2 s = r < aspect ? vec2(r / aspect, 1.) : vec2(1., aspect / r);
  s /= zoom; return (u - .5) * s + vec2(clamp(focus, s.x * .5, 1. - s.x * .5), .5);
}

/* Falling or rising specks: size, speed and slant decide whether they read as embers, ash or rain. */
float specks(vec2 u, float scale, vec2 speed, float size){
  u.x *= res.x / res.y; vec2 q = u * scale + speed * t; vec2 c = floor(q); vec2 f = fract(q) - .5;
  vec2 j = vec2(h(c), h(c + 9.)) - .5; float on = step(.72, h(c + 21.));
  float tw = .55 + .45 * sin(t * (2. + 4. * h(c + 5.)) + 6.28 * h(c));
  return on * tw * smoothstep(size, 0., length(f - j * .7));
}

vec3 scene(sampler2D s, vec2 u, float kind, float push, float focus){
  float shade; float breathe = 1.035 + .012 * sin(t * .22) + push;
  vec2 q = fit(u, breathe, focus, shade) + mouse * vec2(.007, .005);
  if (kind < 1.5 && kind > .5) { /* black water */
    float d = smoothstep(.34, 0., q.y);
    q.x += sin(q.y * 95. + t * 1.3) * .0022 * d; q.y += sin(q.x * 40. - t * .9) * .0016 * d;
  }
  if (kind > 1.5 && kind < 2.5) { /* heat */
    float d = smoothstep(.25, .95, q.y) * .6 + .25;
    q += (vec2(n(q * 13. + vec2(0., -t * .55)), n(q * 13. + vec2(5., -t * .6))) - .5) * .0042 * d;
  }
  vec3 c = texture(s, vec2(q.x, 1. - q.y)).rgb;
  if (kind < .5) c += vec3(1., .55, .2) * specks(u, 13., vec2(.12, -.42), .06) * .5;
  else if (kind < 1.5) {
    c *= .94 + .1 * n(vec2(t * .5, 1.));
    c += vec3(.25, .9, .6) * (specks(u, 9., vec2(.1, -.16), .05) * .38 + specks(u + .3, 17., vec2(-.06, -.12), .05) * .2);
  } else if (kind < 2.5) {
    c *= .93 + .13 * n(vec2(t * 1.3, 2.));
    c += vec3(1., .3, .1) * (specks(u, 11., vec2(.2, -.62), .06) * .75 + specks(u + .4, 21., vec2(.3, -.9), .06) * .45);
  } else if (kind > 3.5) { /* slow ash */
    c *= .95 + .08 * n(vec2(t * .35, 6.));
    c += vec3(.62, .56, .54) * (specks(u, 8., vec2(.05, .1), .045) * .3 + specks(u + .3, 16., vec2(-.04, .07), .05) * .2);
    c += vec3(1., .16, .1) * specks(u + .6, 12., vec2(.09, -.13), .045) * .34;
  } else {
    float strike = step(.965, n(vec2(floor(t * 9.), 4.))) * n(vec2(t * 40., 8.));
    c *= 1. + strike * .55;
    vec2 q2 = vec2(u.x * 90. + u.y * 9., u.y * 2.6 + t * 3.1); float drop = step(.965, h(vec2(floor(q2.x), floor(q2.y))));
    c += vec3(.55, .7, .9) * drop * smoothstep(.5, 0., abs(fract(q2.x) - .5)) * smoothstep(0., .6, fract(q2.y)) * .1;
  }
  return c * shade;
}

void main(){
  vec2 u = v; float r = res.x / res.y; vec3 glow = vec3(0.); float open = 0.; float shift = 0.; vec2 bend = vec2(0.);
  if (p > .001 && p < .999) {
    vec2 c = (u - vec2(.5, .52)) * vec2(r, 1.);
    if (mode < .5) { /* claws */
      vec2 dir = normalize(vec2(.62, -1.)); vec2 nor = vec2(-dir.y, dir.x); float s = r < 1. ? .62 : 1.;
      float along = dot(c, dir), across = dot(c, nor); float w = 0., edge = 9.;
      for (int k = 0; k < 3; k++) {
        float fk = float(k) - 1.; float start = -.75 + abs(fk) * .1; float run = smoothstep(.04 + .05 * float(k), .3 + .05 * float(k), p) * 1.9;
        float body = smoothstep(start, start + .35, along) * smoothstep(start + run, start + run - .45, along);
        float grow = .022 + pow(max(0., p - .3) / .7, 1.7) * 1.5;
        float jag = (fbm(vec2(along * 26., fk * 7.)) - .5) * (.022 + .05 * p);
        float d = abs(across - fk * .26 * s + jag) - grow * mix(body, 1., smoothstep(.55, .9, p));
        edge = min(edge, body > .01 || p > .55 ? d : 9.);
      }
      open = smoothstep(.004, -.004, edge);
      glow = vec3(1., .07, .3) * (exp(-abs(edge) * 85.) * 1.3 + exp(-abs(edge) * 20.) * .22) * smoothstep(1., .8, p);
      shift = .005 * sin(p * 3.14159);
    } else if (mode < 1.5) { /* shock wave */
      float d = length(c); float ang = atan(c.y, c.x);
      float rad = pow(p, 1.35) * (length(vec2(r, 1.)) * .5 + .5);
      float rough = (fbm(vec2(ang * 3.2, t * .4)) - .5) * .13 + (fbm(vec2(ang * 11., 3.)) - .5) * .05;
      float e = d - rad + rough; open = smoothstep(.006, -.006, e);
      float ring = exp(-pow(e / .085, 2.)); bend = normalize(c + 1e-4) * ring * .055 * (1. - p);
      glow = vec3(1., .2, .07) * (exp(-abs(e) * 40.) * 1.5 + ring * .38) * smoothstep(1., .75, p);
      shift = .02 * ring;
    } else if (mode > 2.5) { /* blood soaks through the picture */
      float field = fbm(u * vec2(r, 1.) * 3.1 + mode) * .62 + fbm(u * vec2(r, 1.) * 9.) * .2 + (1. - u.y) * .16 + abs(u.x - .62) * .12;
      float e = field - (p * 1.18 - .04); open = smoothstep(.012, -.012, e);
      glow = vec3(.62, .03, .05) * (exp(-abs(e) * 34.) * .85 + exp(-max(e, 0.) * 9.) * .2) * smoothstep(0., .12, p) * smoothstep(1., .8, p);
      bend = vec2(n(u * 9. + 3.) - .5, n(u * 9. + 11.) - .5) * exp(-abs(e) * 20.) * .02;
    } else { /* rift */
      float line = (fbm(vec2(u.y * 5.5, 2.)) - .5) * .34 + (n(vec2(u.y * 21., 5.)) - .5) * .07;
      float reach = smoothstep(0., .32, p) * .75; float mask = smoothstep(reach, reach - .16, abs(u.y - .52));
      float wide = pow(max(0., p - .22) / .78, 1.8) * (r * .5 + .34);
      float e = abs(c.x - line * (1. - .4 * p)) - wide * mix(mask, 1., smoothstep(.5, .85, p)) - .004 * mask;
      open = smoothstep(.004, -.004, e) * step(.001, mask + smoothstep(.5, .6, p));
      float flick = .7 + .6 * n(vec2(t * 24., 1.));
      float arc = exp(-abs(e - .05 - .09 * n(vec2(u.y * 16., floor(t * 15.)))) * 130.);
      glow = vec3(.72, .86, 1.) * (exp(-abs(e) * 55.) * 1.7 + exp(-abs(e) * 11.) * .42 + arc * .9) * flick * mask * smoothstep(1., .8, p);
      shift = .006 * sin(p * 3.14159);
    }
  } else open = step(.5, p);

  vec3 c;
  if (open < .999) {
    vec3 A = scene(a, u + bend, kindA, p * .07, focusA);
    if (shift > .0005) { A.r = scene(a, u + bend + vec2(shift, 0.), kindA, p * .07, focusA).r; }
    c = A;
  }
  if (open > .001) { vec3 B = scene(b, u + bend * .6, kindB, (1. - p) * .09, focusB); c = open < .999 ? mix(c, B, open) : B; }
  c += glow;
  /* Darker where the words stand, and at the edges. */
  float low = smoothstep(.62, 0., u.y);
  c *= mix(1., .2, low * .9) * mix(1., .16, dim);
  c *= mix(1., mix(.2, 1., smoothstep(.02, .62, u.x)), side);
  vec2 e = u - .5; c *= 1. - dot(e, e) * .75;
  c += (h(u * res + fract(t)) - .5) * .018;
  o = vec4(c, 1.);
}`;e.s(["f",0,function(e){let n=(0,t.useRef)(e);n.current=e;let{canvas:s}=e,[i,o]=(0,t.useState)(!1),[l,c]=(0,t.useState)(!1);return(0,t.useEffect)(()=>{let e=matchMedia("(prefers-reduced-motion: reduce)"),t=()=>o(!e.matches);return t(),e.addEventListener("change",t),()=>e.removeEventListener("change",t)},[]),(0,t.useEffect)(()=>{let e=s.current;if(!i||!e)return;let{sources:t,focus:o,look:l,duration:d}=n.current,u=n.current.where(),f=function(e,t,n,s,i,o=0){let l=e.getContext("webgl2",{antialias:!1,alpha:!1,powerPreference:"high-performance"});if(!l)return null;let c=(e,t)=>{let r=l.createShader(e);return(l.shaderSource(r,t),l.compileShader(r),l.getShaderParameter(r,l.COMPILE_STATUS))?r:(console.warn(l.getShaderInfoLog(r)),null)},d=c(l.VERTEX_SHADER,r),u=c(l.FRAGMENT_SHADER,a);if(!d||!u)return null;let f=l.createProgram();if(l.attachShader(f,d),l.attachShader(f,u),l.linkProgram(f),!l.getProgramParameter(f,l.LINK_STATUS))return null;l.useProgram(f),l.bindBuffer(l.ARRAY_BUFFER,l.createBuffer()),l.bufferData(l.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),l.STATIC_DRAW);let h=l.getAttribLocation(f,"p");l.enableVertexAttribArray(h),l.vertexAttribPointer(h,2,l.FLOAT,!1,0,0);let m=Object.fromEntries(["a","b","res","mouse","t","p","mode","kindA","kindB","focusA","focusB","aspect","dim","head","side"].map(e=>[e,l.getUniformLocation(f,e)]));l.uniform1i(m.a,0),l.uniform1i(m.b,1);let v=t.map(()=>!1),p=16/9,g=!1,b=t.map(()=>{let e=l.createTexture();return l.bindTexture(l.TEXTURE_2D,e),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,1,1,0,l.RGBA,l.UNSIGNED_BYTE,new Uint8Array([16,17,18,255])),e}),E=t.map(()=>!1),w=[],x=!1,k=()=>{let e=w.shift();if(g||void 0===e){x=!1;return}x=!0;let r=new Image;r.decoding="async",r.onload=()=>{g||(l.bindTexture(l.TEXTURE_2D,b[e]),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,r),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.MIRRORED_REPEAT),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.MIRRORED_REPEAT),l.generateMipmap(l.TEXTURE_2D),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),v[e]=!0,e===o&&(p=r.naturalWidth/r.naturalHeight,s()),k())},r.onerror=k,r.src=t[e]},y=e=>{for(let r of[e,e+1,e-1])r>=0&&r<t.length&&!E[r]&&(E[r]=!0,w.push(r));x||k()};y(o);let T=0,A=0,R=0,q=0,D=()=>{let t=Math.min(Math.min(devicePixelRatio||1,e.clientWidth<760?1.25:1.5),2200/Math.max(1,e.clientWidth)),r=Math.max(1,Math.round(e.clientWidth*t)),a=Math.max(1,Math.round(e.clientHeight*t));(e.width!==r||e.height!==a)&&(e.width=r,e.height=a,l.viewport(0,0,r,a))};return D(),{resize:D,pointer(e,t){R=e,q=t},ready:e=>v[e],want:y,draw(t,r){T+=(R-T)*.05,A+=(q-A)*.05;let a=v[r.to]?r.to:r.from;l.activeTexture(l.TEXTURE0),l.bindTexture(l.TEXTURE_2D,b[r.from]),l.activeTexture(l.TEXTURE1),l.bindTexture(l.TEXTURE_2D,b[a]),l.uniform2f(m.res,e.width,e.height),l.uniform2f(m.mouse,T,A),l.uniform1f(m.t,t%600),l.uniform1f(m.p,a===r.from?0:r.progress),l.uniform1f(m.mode,i.mode(a)),l.uniform1f(m.kindA,i.kind(r.from)),l.uniform1f(m.kindB,i.kind(a)),l.uniform1f(m.focusA,n[r.from]),l.uniform1f(m.focusB,n[a]),l.uniform1f(m.aspect,p),l.uniform1f(m.dim,r.dim),l.uniform1f(m.side,r.side??0),l.uniform1f(m.head,(r.head??i.head)/Math.max(500,e.clientHeight)),l.drawArrays(l.TRIANGLES,0,3),l.activeTexture(l.TEXTURE0)},destroy(){g=!0,l.getExtension("WEBGL_lose_context")?.loseContext()}}}(e,t((e.clientWidth||innerWidth)*Math.min(devicePixelRatio||1,1.5)),o,()=>c(!0),l,u);if(!f)return;let h=null,m=0,v=!0,p=e=>{let t;m=requestAnimationFrame(p),h&&e-h.at>=d&&(u=h.to,h=null);let r=n.current.where();f.want(r),!h&&r!==u&&f.ready(r)&&(h={to:r,at:e});let a=n.current.shade?.()??{dim:0,side:0};f.draw(e/1e3,{from:u,to:h?h.to:u,progress:h?(t=Math.min(1,(e-h.at)/d))*t*(3-2*t):0,...a})},g=()=>{m||!v||document.hidden||(m=requestAnimationFrame(p))},b=()=>{cancelAnimationFrame(m),m=0},E=new IntersectionObserver(([e])=>{(v=e.isIntersecting)?g():b()});E.observe(e);let w=()=>{document.hidden?b():g()},x=e=>{"mouse"===e.pointerType&&f.pointer(e.clientX/innerWidth-.5,.5-e.clientY/innerHeight)},k=new ResizeObserver(()=>{e.clientWidth&&f.resize()});return k.observe(e),document.addEventListener("visibilitychange",w),addEventListener("pointermove",x,{passive:!0}),g(),()=>{b(),E.disconnect(),k.disconnect(),document.removeEventListener("visibilitychange",w),removeEventListener("pointermove",x),f.destroy(),c(!1)}},[i,s]),{live:i,painted:l}}],85982)},2417,e=>{"use strict";var t=e.i(71645);e.s(["u",0,function(e,r){(0,t.useEffect)(()=>{let t=e.current,r=t?.querySelector("[aria-selected=true]");t&&r&&t.scrollTo({left:r.offsetLeft-(t.clientWidth-r.offsetWidth)/2,behavior:"smooth"})},[e,r])},"O",0,function(e,r,a){let n=(0,t.useRef)(null),[s,i]=(0,t.useState)(r[0]),[o,l]=(0,t.useState)(!1),c=(0,t.useRef)(a);return c.current=a,(0,t.useEffect)(()=>{let t=t=>{let r=decodeURIComponent(t.replace(/^#/,"")),a=r?document.getElementById(r):null,s=a?.closest(`[data-panel^="${e}:"]`);return!!a&&!!s&&(i(s.dataset.panel.slice(e.length+1)),c.current.scroll&&requestAnimationFrame(()=>requestAnimationFrame(()=>{let e=n.current;if(!e)return;let t=document.querySelector(".header")?.clientHeight??0,r=e.querySelector(".tabs-bar")?.offsetHeight??0,i=e.getBoundingClientRect().top;scrollTo({top:scrollY+(a===s?i-t:Math.max(i-t,a.getBoundingClientRect().top-t-r-24))+1,behavior:i>t+2?"smooth":"instant"})})),!0)};l(!0),location.hash.length>1&&t(location.hash);let r=e=>{if(e.button||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;let r=e.target.closest?.('a[href^="#"]');r&&t(r.hash)&&(e.preventDefault(),history.replaceState(history.state,"",r.hash))},a=()=>t(location.hash);return document.addEventListener("click",r),addEventListener("hashchange",a),()=>{document.removeEventListener("click",r),removeEventListener("hashchange",a)}},[e]),{box:n,active:s,ready:o,onKeyDown:e=>{let t=r.indexOf(s),a="ArrowRight"===e.key?t+1:"ArrowLeft"===e.key?t-1:"Home"===e.key?0:"End"===e.key?r.length-1:-9;if(-9===a)return;e.preventDefault();let n=e.currentTarget.querySelectorAll("[role=tab]")[(a+r.length)%r.length];n.focus({preventScroll:!0}),n.click()}}}])}]);