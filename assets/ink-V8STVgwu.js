import{F as e,c as t,dt as n,k as r,mt as i,nt as a,pt as o,s,tt as c}from"./three.module-Bm6D79of.js";var l=`// Coordinates are in units of the shorter side of the sheet.
varying vec2 vUv;
uniform vec2 uSpan;
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.0),f.x),f.y);
}

vec2 fibreCoordinates(vec2 p) {
  float bend=.038*noise(p*10.0)+.054*sin(p.x*6.1);
  return vec2(p.x,p.y+.32*p.x+bend);
}
`,u=`uniform sampler2D uState, uPaper;
uniform vec4 uDrops[4], uBrush[4];
uniform vec2 uIntro;
uniform int uCount;
uniform float uWicking;

// RGBA tracks mobile dye, absorbed wash, heavy pigment and surface moisture.
// Tiny flecks can be almost black yet carry very little liquid.
vec4 deposit(float ink, float water) {
  return vec4(water, max(water, ink * .42), ink, max(ink, water));
}

float specks(vec2 p, float seed, float chance) {
  vec2 id = floor(p) + seed;
  vec2 offset = vec2(hash(id + .37), hash(id + 7.6)) - .5;
  float r = hash(id + 12.35);
  r = .04 + .36 * r * r * r;
  vec2 q = fract(p) - .5 - offset * (.88 - 2. * r);
  return step(1. - chance, hash(id)) * (1. - smoothstep(.5 * r, r + .02, length(q)));
}

vec4 splash(vec2 q, float fill, float seed) {
  if (dot(q,q) > 10.) return vec4(0.);
  vec2 warp = vec2(noise(q * 1.68 + seed), noise(q * 1.93 - seed)) - .5;
  float edge = length(q * vec2(.94, 1.09) + warp * .53);
  float burst = noise(q * (7. / max(.05, length(q))) + seed);
  edge += .15 * (noise(q * 6.7 + seed) - .5) + .065 * (noise(q * 19.) - .5);
  edge -= .44 * pow(burst, 8.) * smoothstep(.55, 1., fill);
  float blot = 1. - smoothstep(.82 * fill, fill + .04, edge);
  float scatter = smoothstep(.5, 1., fill) * (1. - smoothstep(1.8, 3.1, length(q)));
  float dust = max(specks(q * 2.4, seed, .12), specks(q * 6.4, seed + 2.8, .075));
  float spray = scatter * dust;
  float wet = blot * (.57 + .31 * noise(q * 2.7 + seed));
  float ink = blot * (1. - .72 * smoothstep(.14, 1., edge));
  return deposit(max(ink, spray), max(wet, .105 * spray));
}

// Long strands follow the brush. The drier it gets, the more paper shows
// between the bristles. Both the demonstration and freehand use this nib.
vec4 brush(float across, float along, float cap, float load, float tooth) {
  float fibres = noise(vec2(across * 11.6, along * 4.1));
  float hair = noise(vec2(across * 27.1, along * 9.2));
  float track = .51 * fibres + .32 * hair + .17 * tooth;
  float d = length(vec2(across, cap)) + .48 * (.5 - track);
  float body = 1. - smoothstep(.77, 1.06, d);
  float gaps = smoothstep(.34, .61, track + .56 * load - .20 * d);
  float pigment = body * gaps * (.45 + .39 * load + .72 * (track - .43));
  float water = body * gaps * load * load * (.34 + .27 * track);
  return deposit(min(pigment, 1.), water);
}

vec4 enso(vec2 p, float tooth) {
  vec2 q = (p - vec2(.023,.011)) * vec2(.96,1.04);
  float radius = length(q);
  if (radius < .10 || radius > .56) return vec4(0.);
  // A continuous polar path leaves a gap for the brush lifting off.
  float a = mod(atan(q.y,q.x) - 1.23 + .31, 6.283185) - .31;
  float u = a / 5.967;
  if (u < uIntro.x - .10 || u > uIntro.y + .10) return vec4(0.);
  float t = clamp(u, 0., 1.);
  float turn = .293 + .011 * sin(2. * a + .6) + .007 * sin(3. * a - .7)
             + .004 * sin(6. * a) - .027 * t - .068 * smoothstep(.81,1.05,t);
  float pressure = smoothstep(.0, .28, t) - smoothstep(.37, .70, t);
  float lift = smoothstep(.66, 1., t);
  float width = (.053 + .041 * pressure + .012 * cos(16. * t + .5)) * (1. - .86 * lift);
  float across = (radius - turn) / width;
  float load = .88 - .57 * smoothstep(.30, .82, t) + .13 * sin(15. * t) - .31 * lift;
  load = max(.01, load - .11 * smoothstep(.45, 1., abs(across)));
  float cap = (u - clamp(u, uIntro.x, uIntro.y)) * 1.56 / width;
  vec4 mark = brush(across, 2. * t, cap, load, tooth);
  mark *= 1. - smoothstep(.932, .997, t + .05 * (noise(vec2(across * 8., 4.)) - .5));
  float dryTip = radius - turn - .060 - .026 * sin(6. * t + .9);
  float streak = noise(vec2(279. * dryTip + 1.2 * sin(16. * t), t * 8.7));
  float loose = (1. - smoothstep(.002, .033, abs(dryTip))) * smoothstep(.45,.82,streak);
  loose *= smoothstep(.50, .78, t) * (1. - smoothstep(.89,.99,t)) * (1. - smoothstep(.0,.6,abs(cap)));
  mark = max(mark, deposit(.72 * loose, .04 * loose));
  // Droplets flung from the outside of the bend.
  float spray = max(specks(q * 19., 4.8, .16), specks(q * 55., 5.2, .14));
  float flight = 1. - smoothstep(.07, .25, abs(radius - turn));
  float cluster = max(1. - smoothstep(.035,.145,abs(t-.30)),
                      1. - smoothstep(.03,.135,abs(t-.85)));
  float flick = 1. - smoothstep(.013, .075, abs(q.y - .73*q.x - .22));
  float splatter = specks(q * 43., 84.9, .58);
  spray = max(spray, flick * splatter);
  spray *= cluster * flight * (1. - smoothstep(.01,.04,abs(u - clamp(u,uIntro.x,uIntro.y))));
  return max(mark, deposit(spray, .10 * spray));
}

vec4 stroke(vec2 p, vec4 start, vec4 end, float tooth) {
  vec2 line = end.xy - start.xy;
  float len = max(.0001, length(line));
  vec2 axis = line / len;
  vec2 delta = p - start.xy;
  float s = dot(delta, axis);
  float t = clamp(s / len, 0., 1.);
  float width = mix(start.z, end.z, t);
  if (length(delta - t * line) > width * 1.35) return vec4(0.);
  float across = dot(delta, vec2(-axis.y, axis.x)) / width;
  return brush(across, end.w + s, (s - t * len) / width,
               .24 + .62 * smoothstep(.006, .064, width), tooth);
}

float nearby(vec2 direction) {
  return max(texture2D(uState, vUv + direction).r, texture2D(uState, vUv - direction).r);
}

void main() {
  vec4 last = texture2D(uState, vUv);
  vec4 paper = texture2D(uPaper, vUv);
  vec2 along = normalize(paper.rg * 2. - 1.);
  vec2 across = vec2(-along.y, along.x);
  float wick = (.54 + .93 * paper.b) * uWicking;
  vec2 a = along * .0031 * wick / uSpan;
  vec2 b = across * .0024 * wick / uSpan;
  float feed = max(nearby(a), nearby(b));
  feed = max(feed, max(nearby(.69 * (a + b)), nearby(.69 * (a - b))));
  float loss = mix(.054, .009, paper.b);
  float mobile = max(0., max(last.r - .011, feed - loss));
  float wet = max(last.a - .008, smoothstep(.0, .09, mobile - last.g));
  vec4 state = vec4(mobile, max(last.g, mobile), last.b, wet);
  vec2 p = (vUv - .5) * uSpan;
  if (uIntro.y > uIntro.x) state = max(state, enso(p, paper.a));
  for (int i = 0; i < 4; i++) {
    if (i >= uCount) break;
    vec4 drop = uDrops[i];
    if (drop.w < 0.) state = max(state, stroke(p, drop, uBrush[i], paper.a));
    else state = max(state, splash((p - drop.xy) / drop.z, drop.w, 33. * hash(drop.xy + .35)));
  }
  gl_FragColor = state;
}
`,d=`uniform sampler2D uState, uPrevious, uPaper;
uniform float uBlend, uPigment;

vec4 readInk(vec2 uv) {
  return mix(texture2D(uPrevious, uv), texture2D(uState, uv), uBlend);
}

float band(float x, float center, float width) {
  float d = (x - center) / width;
  return exp(-d * d);
}

void main() {
  vec2 p = (vUv - .5) * uSpan;
  vec4 sheet = texture2D(uPaper, vUv);
  vec2 yarn = fibreCoordinates(p);
  float fine = noise(p * 580.);
  float fibre = noise(yarn * vec2(68., 485.));
  float thread = noise(vec2(p.x - .38 * p.y, p.y) * vec2(410., 48.));
  float tooth = .4 * sheet.a + .25 * fibre + .21 * fine + .14 * thread;
  float grain = hash(gl_FragCoord.xy) - .5;
  float light = 1.014 - .038 * dot(p, vec2(.32, -.90)) - .084 * dot(vUv - .5, vUv - .5);
  vec3 stock = vec3(.962, .932, .866) * (light + .128 * (tooth - .5) + .037 * grain);
  stock -= vec3(.042, .046, .049) * smoothstep(.72, .99, max(fibre, thread));

  vec2 warp = vec2(noise(p * 74.), noise(p * 81. + 9.2)) - .5;
  vec2 uv = vUv + (.0037 * warp + .0021 * (vec2(fibre, fine) - .5)) / uSpan;
  vec4 ink = readInk(uv);
  if (max(ink.g, ink.b) < .002) {
    gl_FragColor = vec4(stock, 1.);
    return;
  }

  // The wash separates into translucent dye and grains caught in the paper.
  float cloud = noise(p * 7. + 1.7);
  float plume = noise(p * 17. + 3.2 * cloud + .82 * sheet.a);
  float grit = .46 * (fine - .5) + .33 * (fibre - .5) + .21 * grain;
  float dye = ink.g * (.55 + .74 * plume + .35 * (sheet.a - .5)) + .055 * grit;
  float solids = ink.b * (.85 + .25 * (tooth - .5) + .13 * grit + .21 * plume);
  float edge = band(dye, .068, .025);
  float bloom = band(dye, .165, .023) * (.28 + .72 * sheet.b);

  vec3 tint = vec3(.24,.56,.63);
  vec3 body = vec3(.054,.206,.344);
  vec3 dark = vec3(.024,.043,.085);
  if (uPigment > 1.5) {
    tint = vec3(.94,.57,.34);
    body = vec3(.73,.14,.075);
    dark = vec3(.325,.022,.035);
  } else if (uPigment > .5) {
    tint = vec3(.60,.58,.54);
    body = vec3(.24,.24,.235);
    dark = vec3(.044,.045,.047);
  }
  float wash = smoothstep(.037, .28, dye);
  float depth = smoothstep(.06, .94, solids + .19 * dye);
  vec3 pigment = mix(tint, body, smoothstep(.02,.38,dye) + .36 * bloom + .22 * edge);
  pigment = mix(pigment, dark, depth);
  float opacity = smoothstep(.013,.06,dye) * (.145 + .72 * wash + .53 * edge);
  vec3 color = mix(stock, pigment, max(opacity, smoothstep(.015,.49,solids)));

  // Low grazing light on the meniscus fades as the surface dries.
  vec2 lightStep = vec2(-.0014, .0019) / uSpan;
  float slope = readInk(uv - lightStep).b - readInk(uv + lightStep).b;
  float glint = smoothstep(.085, .63, slope) * (.20 + .80 * smoothstep(.21,.76,fine));
  float sheen = smoothstep(.46, .83, plume) * (.5 + .5 * fibre) * depth;
  color += vec3(.84,.93,1.) * (glint * .61 + .105 * sheen) * ink.a * ink.a;
  color += grit * (.078 - .043 * depth) * max(depth, wash);
  gl_FragColor = vec4(color,1.);
}
`,f=1/28,p=7,m=42,h=180,g=4,ee=`
varying vec2 vUv;
void main() {
  vUv = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
  gl_Position = vec4(2. * vUv - 1., 0., 1.);
}`,_=`
void main() {
  vec2 p=(vUv-.5)*uSpan;
  vec2 line=fibreCoordinates(p);
  // Ink advances along contours of the same fibre field visible on the sheet.
  float tilt=(fibreCoordinates(p+vec2(.002,0.)).y-fibreCoordinates(p-vec2(.002,0.)).y)/.004;
  vec2 direction=normalize(vec2(1.,-tilt+.55*(noise(14.*p)-.5)));
  float channels=noise(line*vec2(16.0,170.0));
  float crossGrain=noise(p*vec2(100.0,27.0)+14.0);
  float permeability=clamp(.60*channels+.40*crossGrain+.66*(noise(p*22.)-.5),0.,1.);
  float grain=.53*noise(p*12.0+1.6)+.28*noise(p*38.0)+.19*noise(p*92.0);
  gl_FragColor=vec4(direction*.5+.5,permeability,grain);
}`,v=`
uniform sampler2D uState;
uniform vec2 uOldSpan;
void main(){
  vec2 uv=.5+(vUv-.5)*uSpan/uOldSpan;
  if(any(lessThan(uv,vec2(0))) || any(greaterThan(uv,vec2(1)))) gl_FragColor=vec4(0);
  else gl_FragColor=texture2D(uState,uv);
}`;function y({width:y,height:b,preview:x=!1}){let S=new t,C=new c,w=new s;w.setDrawRange(0,3);let T={uSpan:{value:new n},uOldSpan:{value:new n},uState:{value:null},uPaper:{value:null},uPrevious:{value:null},uBlend:{value:1},uDrops:{value:Array.from({length:g},()=>new o)},uBrush:{value:Array.from({length:g},()=>new o)},uIntro:{value:new n},uPigment:{value:0},uCount:{value:0},uWicking:{value:1}},E=e=>new a({uniforms:T,vertexShader:ee,fragmentShader:l+e,depthTest:!1,depthWrite:!1}),D=E(_),O=E(u),k=E(d),A=E(v),j=E(`void main(){gl_FragColor=vec4(0);}`),M=new e(w,k);M.frustumCulled=!1,C.add(M);let N=(e,t)=>new i(e,t,{depthBuffer:!1,stencilBuffer:!1,minFilter:r,magFilter:r}),P,F,I,L=!0,R=!1,z,B=0,V=0,H=.09,U=0,W=0,G=!1,K=[],q=[];function J(e,t){L=!0,y=e,b=t}function Y(e,t,n){M.material=t,e.setRenderTarget(n),e.render(C,S)}function te(e){T.uOldSpan.value.copy(T.uSpan.value);let t=Math.max(1,Math.min(y,b));T.uSpan.value.set(y/t,b/t);let n=Math.min(x?1:1.5,560/t,1200/Math.max(y,b)),r=Math.max(2,Math.round(y*n)),i=Math.max(2,Math.round(b*n)),a=N(r,i);P?(T.uState.value=P.texture,Y(e,A,a),P.dispose(),F.dispose(),I.dispose()):Y(e,j,a),P=a,F=N(r,i),I=N(r,i),T.uOldSpan.value.copy(T.uSpan.value),T.uState.value=P.texture,Y(e,A,F),Y(e,D,I),T.uPaper.value=I.texture,L=!1}function X(e,t){let n=Math.max(1,Math.min(y,b));return{x:(e-.5)*y/n,y:(t-.5)*b/n}}function ne(e,t){K.push({...X(e,t),r:H})}function re(e,t,n,r,i,a,o){let s={...X(n,r),r:H*a},c=K.at(-1);if(o>0&&K.length>=g&&c?.brush){Object.assign(c.brush,s);return}K.push({...X(e,t),r:H*i,brush:{...s,distance:o}})}function Z(){R=!0,K.length=q.length=0,W=m}function Q(){Z(),W=0,U=0}function $(e){let t=e/m;return t*(.38+.62*t*(3-2*t))}function ie(e){for(W<m?(T.uIntro.value.set($(W),$(W+1)),W++):T.uIntro.value.set(0,0);q.length<g&&K.length;)q.push({...K.shift(),age:0});(q.length||T.uIntro.value.y>0)&&(V=h),T.uCount.value=q.length;for(let e=q.length-1;e>=0;e--){let t=q[e],{x:n,y:r,r:i,brush:a}=t,o=++t.age/p;T.uDrops.value[e].set(n,r,i,a?-1:1-(1-o)*(1-o)),a&&T.uBrush.value[e].set(a.x,a.y,a.r,a.distance),(a||t.age===p)&&q.splice(e,1)}T.uState.value=P.texture,Y(e,O,F),[P,F]=[F,P],V--}return{addDrop:ne,addStroke:re,clear:Z,replay:Q,setSize:J,controlDefs:[{label:`Pigment`,type:`toggle`,options:[`Indigo`,`Sumi`,`Vermilion`],value:0,on:e=>{T.uPigment.value=e,G=!0}},{label:`Drop size`,type:`range`,min:.035,max:.18,step:.005,value:H,on:e=>{H=e}},{label:`Wicking`,type:`range`,min:.4,max:1.6,step:.05,value:1,on:e=>{T.uWicking.value=e}}],render(e,t){if(!x&&!L&&!G&&!R&&W===m&&!V&&!K.length)return;let n=e.getRenderTarget(),r=L;L&&te(e);let i=Math.min(.1,Math.max(0,t-(z??t)));for(z=t,U+=i,x&&U>9&&Q(),R&&=(Y(e,j,P),Y(e,j,F),V=B=0,!1),B=Math.min(.1,B+i),!V&&(K.length||W<m)&&(B=f);B>=f;)(V>0||K.length||W<m)&&ie(e),B-=f;T.uState.value=P.texture,T.uPrevious.value=F.texture,T.uBlend.value=V&&!r?B/f:1,Y(e,k,n),G=!1},dispose(){P?.dispose(),F?.dispose(),I?.dispose();for(let e of[O,k,A,j,D])e.dispose();w.dispose()}}}export{y as t};