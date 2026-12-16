import{B as e,Ot as t,Q as n,U as r,c as i,et as a,ft as o,s}from"./three.module-CgB8PgLo.js";var c=[0,3,5,7,10,12,15,17];function l(e){return 146.83*2**(c[Math.round(e*(c.length-1))]/12)}function u(e){let t=e.sampleRate,n=e.createBuffer(2,Math.ceil(t*4.5),t);for(let e=0;e<2;e++){let r=n.getChannelData(e),i=0;for(let e=Math.floor(t*.046);e<r.length;e++){let n=e/t-.046;i+=(Math.random()*2-1-i)*(.44/(1+n)),r[e]=i*Math.min(1,n*9)*Math.exp(-1.55*n)}r[Math.floor(t*(.032+e*.009))]=8,r[Math.floor(t*(.091-e*.013))]=-5}let r=e.createConvolver();return r.buffer=n,r}function d(){let e=globalThis.AudioContext||globalThis.webkitAudioContext,t,n,r,i=!1,a=!1,o=new Set;function s(){t=new e,n=t.createGain(),r=t.createGain();let i=t.createDynamicsCompressor();i.threshold.value=-12,i.knee.value=6,i.ratio.value=6,n.connect(i),n.connect(u(t)).connect(i),i.connect(r).connect(t.destination)}async function c(r,c){if(!(!e||a||i))try{if(t||s(),t.state!==`running`&&await t.resume(),a||i||t.state!==`running`)return;let e=t.currentTime;if(o.size>=6){let t=o.values().next().value;t.level.setTargetAtTime(0,e,.006);for(let n of t.oscillators)n.stop(e+.035);o.delete(t)}let u=t.createGain(),d=t.createStereoPanner();d.pan.value=(r-.5)*1.35,u.connect(d).connect(n);let f={level:u.gain,oscillators:[]};o.add(f);let p=l(r),m=1.25-.88*c;function h(n,r,i,a){let o=t.createOscillator(),s=t.createGain();o.frequency.value=p*n,s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(r,e+i),s.gain.exponentialRampToValueAtTime(1e-5,e+a),o.connect(s).connect(u),o.start(e),o.stop(e+a),f.oscillators.push(o)}return h(1,.072,.016,4.8),h(.5,.033,.16,4),h(1.004,.026,.25,4.4),h(2.006,.036*m,.009,2.4),h(3.018,.019*m,.006,1.3),h(5.41,.008*m,.005,.48),f.oscillators[0].onended=()=>{o.delete(f),d.disconnect()},!0}catch{f()}}function d(e){i=e,r&&!a&&r.gain.setTargetAtTime(+!i,t.currentTime,.01)}function f(){a||(a=!0,o.clear(),t?.close().catch(()=>{}))}return{strike:c,setMuted:d,dispose:f}}var f=Math.PI*2,{sin:p,cos:m,sqrt:h}=Math;function g(e){let t=48271;function n(){return t=Math.imul(1664525,t)+1013904223|0,(t>>>0)/4294967296}let r=Math.ceil(427e3*e)+1800,a=new Float32Array(r*3),o=new Float32Array(r*4),c=0;function l(e,t,r,i,s,l=0){if(c===a.length/3){let e=new Float32Array(a.length*2),t=new Float32Array(o.length*2);e.set(a),t.set(o),a=e,o=t}let u=c*3,d=c*4;a[u]=e,a[u+1]=t,a[u+2]=r,o[d]=i,o[d+1]=s,o[d+2]=n(),o[d+3]=l,c++}function u(t,r,i,a,o,s){let c=Math.ceil(t*e);for(let e=0;e<c;e++){let[t,u,d]=r((e+n())/c),f=i*(n()<.11?4:1);l(t+(n()-.5)*f,u+(n()-.5)*f,d+(n()-.5)*f,a,o,s)}}function d(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2];u(n*Math.hypot(o,s,c),t=>[e[0]+o*t,e[1]+s*t,e[2]+c*t],r,i,a)}function g(e,t,n,r,i,a,o,s,c=!1){u(f*r*i,i=>[e+r*m(i*f),t+(c?0:r*p(i*f)),n+(c?r*p(i*f):0)],a,o,s)}let _=e=>h(e*(4-e)/3);function v(e,t,n,r,i,a,o){let s=(e[0]+t[0])/2,c=(e[2]+t[2])/2;for(let[l,d,f]of[e,t])u(r*Math.hypot(s-l,n,c-f),e=>{let t=e*e;return[l+(s-l)*t,d+_(t)*n,f+(c-f)*t]},i,a,o)}function y(t,r,i){for(let a=0;a<18e3*e;a++){let e=h(n()),a=f*n(),o=a/f*12%1,s=Math.abs(o-.5)*2,c=s<Math.max(0,p((e-.14)*Math.PI/.63))**.6*.79,u=e<.14?.92:e>.77?.08+.42*m(a*24)**2:c?.49+.46*p(9*e+s*1.8)**2:.135;l(i*e*m(a),t+i*e*p(a),r,3,(c||e<.14?.61:.29)*(.28+.72*n()),u)}for(let[e,n,a]of[[.08,2,.6],[.16,1,.51],[.32,2,.32],[.77,2,.63],[.8,1,.28],[.966,2,.52],[1,1,.74],[1.052,1,.21],[1.075,2,.27]])g(0,t,r+.03,i*e,38,.044,n,a);for(let e=0;e<12;e++){let n=(e+.5)/12*f;for(let e of[-1,1])u(162,a=>{let o=i*(.14+a*.63),s=n+e*.21*p(Math.PI*a)**.6;return[o*m(s),t+o*p(s),r+.09]},.045,1,.58),u(95,a=>{let o=i*(.33+a*.37),s=n+e*.105*p(Math.PI*a);return[o*m(s),t+o*p(s),r+.05]},.047,2,.47);let a=n+Math.PI/12;d([i*.16*m(a),t+i*.16*p(a),r],[i*.77*m(a),t+i*.77*p(a),r],36,.045,1,.26);for(let e of[n,a]){let n=i*.883*m(e),a=t+i*.883*p(e);g(n,a,r+.08,i*.082,34,.035,1,.56),l(n,a,r+.08,6,.5,.6)}}l(0,t,r,6,1.7,.98)}function b(t,r,i,a,o,s,c){let u=(e,n)=>[t+(s?0:e),r+n,i+(s?e:0)],f=o-a*1.58;for(let t=0;t<a*o*136*e;t++){let e=n()*2-1,t=n()*o;if(t>f+a*1.58*_(1-Math.abs(e)))continue;let r=(.18+.29*(p(6.3*t/a+3*e)*m(4*e-1.7*t/a)+1)+c)%1;l(...u(a*e,t),3,.28+.49*n(),r)}for(let e of[1,1.17]){let t=u(-a*e,f),n=u(a*e,f),r=e===1?2:1;v(t,n,a*1.58*e,38,.05,r,.46),d(u(-a*e,0),t,34,.045,r,.39),d(u(a*e,0),n,34,.045,r,.39)}d(u(0,0),u(0,o-.76*a),30,.046,1,.4);for(let e=0;e<5;e++)d(u(-a,e*f/5),u(a,e*f/5),27,.04,2,.39)}function x(t,r){for(let i=0;i<6600*e;i++){let e=n()*f,i=n()*10.1,a=m(12*e),o=.64+.064*a+.17*Math.max(0,(i-9.18)/.92)**2,s=.55+.45*m(e+Math.sign(t)*2.45);l(t+o*m(e),i,r+o*p(e),0,.09+.52*s*(.6+.4*a))}for(let e=0;e<8;e++){let n=e/8*f,i=t+.715*m(n),a=r+.715*p(n);d([i,.52,a],[i,9.64,a],43,.067,e%4==2?2:1,.42)}for(let[e,n]of[[.08,1.1],[.25,1.1],[.41,.94],[.6,.8],[.71,.76],[1.25,.71],[6.82,.75],[7,.8],[9.25,.74],[9.42,.79],[9.93,1],[10.08,1.05]])g(t,e,r,n,35,.068,e===.6||e===7||e===9.42?2:1,.6,!0);for(let e=0;e<16;e++){let n=f*e/16;u(31,e=>{let i=.73+.28*e*e;return[t+i*m(n),9.38+.58*e,r+i*p(n)]},.085,2,.49)}}y(12.35,-8.97,4.65);for(let e=-3;e<=3;e++)b(e*1.53,2.07,-9,.56,5.3-Math.abs(e)*.38,!1,.02*e);for(let t=0;t<16500*e;t++){let e=(n()*2-1)*7.6,t=n()*20.25;t>10+10.25*_(1-Math.abs(e)/7.6)||Math.hypot(e,t-12.35)<5||Math.abs(e)<5.5&&t>2&&t<7||l(e,t,-9.1,0,.15)}for(let e of[1.73,1.94,2.03])d([-7.6,e,-8.97],[7.6,e,-8.97],36,.075,e===1.94?2:1,.39);for(let e=-7;e<=7;e++)d([e,1,-8.88],[e,1.72,-8.88],39,.07,1,.41);for(let t=-9;t<=15;t+=8){for(let e of[0,.24,.48])v([-7.6+e,10.1,t],[7.6-e,10.1,t],10.1-e,63,.092,e===.24?2:1,e===0?.79:.4);for(let r of[-1,1]){let i=r*7.6;if(x(i,t),t!==15){for(let e of[0,.24,.48])v([i,7,t+e],[i,7,t+8-e],5.3-e,57,.095,e===.24?2:1,.61);for(let e of[-1,1]){let n=t+4+e*4;for(let t of[0,.18])u(843,r=>[i*(1-r*r),10.1+10.1*_(r*r),n-e*4*r*r+t],.093,t?2:1,t?.35:.65);u(494,t=>[i*(1-t*t),10.1+10.1*_(t*t),n-e*2*t*t],.084,1,.38)}for(let r=0;r<6450*e;r++){let e=n(),r=2*n()-1,a=Math.max(_(e),.9*_(1-Math.abs(r)));l(i*(1-e),10.2+10.1*a,t+4+4*r,0,.21)}for(let e of[.23,1.54,1.73])d([11.9*r,e,t],[11.9*r,e,t+8],36,.07,1,.49);for(let e of[0,.23])v([11.9*r,7.4,t+e],[11.9*r,7.4,t+8-e],5.41-e,38,.083,1,.48),d([11.9*r,0,t+e],[11.9*r,7.4,t+e],38,.065,1,.53);for(let i=0;i<1450*e;i++){let e=n()*12.35,i=n()*8;(e<1.74||i<1||i>7||e>10)&&l(12*r,e,t+i,0,.24)}for(let e of[1.98,4,6.02])b(11.9*r,1.82,t+e,.78,e===4?8.86:7.85,!0,.15*r),b(i,12.65,t+e,.77,e===4?5.87:4.92,!0,.24);for(let e of[12.26,12.51])d([i,e,t],[i,e,t+8],44,.085,1,.61)}}d([0,20.2,t],[0,20.2,t+8],47,.08,2,.64)}for(let e=0;e<5;e++)for(let t of[0,.17]){let n=6.5-e*.32;d([-n,.21*e+t,-4-e*.52],[n,.21*e+t,-4-e*.52],44,.063,t?1:2,t?.52:.22)}for(let t=0;t<38400*e;t++){let e=(n()-.5)*23,t=n()*22-4;l(e,n()*.03,t,4,.16+.56*n())}for(let e=-10;e<=10;e+=2)d([e,0,-4],[e,0,18],30,.088,4,.44);for(let e=-3;e<18;e+=2)d([-10,0,e],[10,0,e],29,.08,4,.51);for(let e=0;e<12;e++)for(let t of[-1,1])u(71,n=>{let r=e*f/12+t*p(Math.PI*n)*.215,i=.42+2.1*n;return[i*m(r),.01,5.7+i*p(r)]},.047,2,.42);for(let e of[.42,2.55,2.8,3.13])g(0,0,5.7,e,38,.063,2,.34,!0);for(let t of[-1,1]){for(let e of[3.71,3.94])d([e*t,0,-4],[e*t,0,18],42,.06,2,.47);for(let r=-4;r<=16;r+=4)for(let[i,a]of[[0,1.28],[.28,.84],[-.22,.58]]){let o=(4.24+i)*t;d([o,0,r],[o,a,r],44,.062,2,.61),l(o,a,r,5,1.7),l(o,a,r,6,.82,1);for(let t=0;t<82*e;t++){let e=n();l(o+(n()-.5)*(e+.12),.01,r+8*e-.45,2,.62*(1-e))}}}let S=new i;return S.setAttribute(`position`,new s(a.subarray(0,c*3),3)),S.setAttribute(`aLook`,new s(o.subarray(0,c*4),4)),S}var _=`uniform vec4 uWaves[6];  // source.xyz, elapsed wave time (-1 for a free voice)
uniform vec4 uNotes[6];  // colour and phase velocity
uniform float uTime, uHeight, uDecay, uLight, uRain, uMotion, uDensity;

// Sum complex amplitudes. Subtract the individual powers to extract only
// the interference term, without making the whole scene pulse twice per cycle.
struct Field {
  vec3 tint;
  float energy;
  float front;
  float beat;
  float tail;
};

Field sampleField(vec3 point) {
  vec3 color = vec3(0.0);
  vec2 amplitude = vec2(0.0);
  float sum = 0.0, power = 0.0, crest = 0.0, strongest = 0.0;
  for (int i = 0; i < 6; i++) {
    vec4 wave = uWaves[i];
    if (wave.w < 0.0) continue;
    float t = wave.w - distance(wave.xyz, point) * (1.0 / 16.0);
    float age = max(0.0, t) / uDecay;
    if (t < -0.07 || age > 4.5) continue;
    float envelope = smoothstep(-0.07, 0.02, t) * exp(-0.45 * age)
                   * (1.0 - smoothstep(2.15, 4.5, age));
    float phase = t * uNotes[i].w;
    crest += exp(-abs(t) * 29.0);
    amplitude += envelope * vec2(cos(phase), sin(phase));
    power += envelope * envelope;
    color += uNotes[i].rgb * envelope;
    strongest = max(strongest, envelope);
    sum += envelope;
  }
  float interference = clamp((dot(amplitude, amplitude) - power) / max(0.5, sum), -1.0, 1.0);
  vec3 tint = color / max(0.001, sum);
  vec3 harmony = mix(vec3(0.47, 0.14, 1.0), vec3(1.0, 0.47, 0.12),
                    smoothstep(-0.25, 0.36, interference));
  tint = mix(tint, harmony, 0.91 * abs(interference));
  float energy = min(sum, 1.0) + 0.07 * max(0.0, sum - 1.0);
  energy *= 1.0 + 0.49 * interference;
  return Field(tint, energy, min(crest, 1.6), interference, 1.0 - strongest);
}
`,v=`attribute vec4 aLook;
varying vec3 vColor;
varying float vShape;

vec3 enamel(float t) {
  vec3 c = mix(vec3(0.025, 0.13, 1.0), vec3(0.03, 0.98, 1.0), smoothstep(0.0, 0.23, t));
  c = mix(c, vec3(0.42, 0.055, 1.0), smoothstep(0.24, 0.45, t));
  c = mix(c, vec3(1.0, 0.045, 0.24), smoothstep(0.48, 0.74, t));
  return mix(c, vec3(1.0, 0.71, 0.09), smoothstep(0.75, 0.96, t));
}

void main() {
  float kind = aLook.x, seed = aLook.z;
  Field field = sampleField(position);
  if (field.energy + field.front < 0.005) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    gl_PointSize = 1.0;
    return;
  }
  float rnd = fract(491.27 * seed);
  float sparkle = 0.5 + 0.5 * sin(uTime * (1.4 + 2.4 * seed) + 398.0 * seed);
  float flutter = sin(seed * 117.5 + uTime * 2.0);
  vec3 p = position;
  bool rose = position.z < -8.47 && length(position.xy - vec2(0.0,12.35)) < 5.16;
  // Loose grains converge as the crest passes, then peel off the stone.
  float loose = (0.045 * field.front + 0.79 * pow(field.tail, 4.0)) * uMotion;
  if (rose) loose *= 0.42;
  p += vec3(flutter * 0.46, 1.9 * rnd - 0.3, seed - 0.5) * loose * rnd;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  float depth = clamp(21.0 / gl_Position.w, 0.5, 2.25);
  float scale = uHeight / 720.0;
  float size = scale * (1.98 + 1.76 * seed) * pow(depth, 0.76) * uDensity;
  float strength = aLook.y * (0.43 + 0.81 * rnd + 0.41 * sparkle);
  if (rose) {
    strength *= 1.89;
    size *= 1.09;
  } else {
    strength *= kind < 2.5 ? 0.76 : 0.89;
  }
  float glint = pow(sparkle, 14.0) * step(0.983, seed);
  vec3 gold = vec3(1.0, 0.49, 0.11);
  vec3 color = mix(vec3(0.08, 0.37, 0.92), field.tint, 0.62);
  vShape = 0.0;
  if (kind < 0.5) {
    color *= vec3(0.76, 0.83, 1.0);
  } else if (kind < 1.5) {
    color = mix(color, vec3(0.42, 0.81, 1.0), 0.35);
  } else if (kind < 2.5) {
    color = mix(gold, field.tint, 0.16);
  } else if (kind < 3.5) {
    color = mix(enamel(aLook.w), field.tint, 0.12 + 0.47 * abs(field.beat));
    size *= 1.28;
    if (position.z < -8.8 && !rose) strength *= 1.37;
  } else if (kind < 4.5) {
    strength *= 0.74;
  } else if (kind < 5.5) {
    color = vec3(1.0, 0.65, 0.23);
    size = scale * 26.0 * depth;
    vShape = 1.0;
  } else {
    color = mix(enamel(aLook.w), field.tint, 0.22);
    size = scale * 96.0 * depth;
    vShape = 2.0;
  }
  if (glint > 0.16 && kind < 4.5) {
    size *= 1.0 + glint * 5.8;
    strength *= 1.0 + glint * 1.4;
    vShape = 1.0;
  }
  float coverage = min(1.0, size / 1.55);
  gl_PointSize = max(1.55, size);
  vec3 wave = mix(vec3(0.46, 0.86, 1.0), vec3(1.0, 0.71, 0.29), 0.5 + 0.5 * field.beat);
  float front = field.front * (rose ? 0.5 : 0.84);
  vec3 lit = color * field.energy + (color + wave * 0.62) * front;
  vColor = lit * (strength * coverage * coverage * uLight);
}
`,y=`varying vec3 vColor;
varying float vShape;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0;
  float r2 = dot(p, p);
  float a = exp(-4.3 * r2);
  if (vShape > 0.5) {
    float r = sqrt(r2);
    a = exp(-7.0 * r);
    if (vShape < 1.5) {
      float rays = exp(-min(abs(p.x), abs(p.y)) * 29.0);
      a += exp(-150.0 * r2) + 0.7 * rays * exp(-3.2 * r);
    }
  }
  gl_FragColor = vec4(vColor, a * (1.0 - smoothstep(0.65, 1.0, r2)));
}
`,b=`varying vec2 vP, vRose;
varying vec3 vTint;
varying vec4 vHaze;
uniform float uTime, uAspect, uLight;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1137, 0.1063, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}

void main() {
  vec2 p = vP;
  vec2 q = p - vRose;
  float floorY = vHaze.x;
  float h = max(0.0, floorY - p.y);
  float reflection = smoothstep(0.0, 0.075, h);
  float width = max(0.15, vRose.y - floorY);
  vec2 flow = p * vec2(3.0, 6.0) + uTime * vec2(-0.027, 0.013);
  float n = noise(flow);
  float mist = 0.57 * n + 0.28 * noise(flow * 2.7 + n) + 0.15 * noise(flow * 6.5 + n);
  vec3 blue = vec3(0.058, 0.32, 0.85);
  vec3 warm = vec3(1.0, 0.32, 0.065);
  vec3 c = vec3(0.007, 0.012, 0.033);
  float haze = exp(-2.2 * length(p * vec2(0.86, 1.25)));
  c += blue * haze * (0.047 + 0.135 * mist);
  c += vec3(0.084, 0.16, 0.23) * exp(-abs(p.y - floorY) * 9.0) * (0.45 + mist);
  float r = length(q) / width;
  float a = atan(q.y, q.x);
  float ray = noise(vec2(a * 31.0, 0.07 * uTime));
  float rays = 0.45 * noise(vec2(a * 11.0, 0.1 * uTime)) + 0.55 * ray;
  float disc = exp(-2.25 * r * r);
  vec3 rose = mix(vec3(0.24, 0.055, 0.91), vTint, 0.38);
  vec3 glow = rose * (0.24 * disc + 0.78 * exp(-1.52 * r) * rays * rays);
  glow += warm * exp(-r * 7.5) * 0.57;
  glow += mix(vec3(0.95, 0.11, 0.24), blue, step(0.0, sin(a * 12.0)))
        * exp(-abs(r - 0.31) * 14.0) * 0.11;
  // Narrow, dusty shafts under the clerestory on either side of the nave.
  float shaft = (abs(p.x) + 0.24) / max(0.26, 0.86 - p.y);
  float band = noise(vec2(shaft * 20.0, 0.063 * uTime));
  band *= noise(vec2(shaft * 83.0, 0.03 * uTime)) + 0.35;
  float falloff = exp(-abs(shaft - 0.74) * 3.1) * smoothstep(floorY - 0.09, 0.42, p.y);
  vec3 air = mix(blue, p.x < 0.0 ? vec3(0.38, 0.1, 0.91) : vec3(0.04, 0.7, 0.89), 0.58);
  c += air * falloff * band * mist * (0.26 + 0.9 * vHaze.z * uLight);
  c += (1.0 - reflection) * (glow * vHaze.y + blue * mist * 0.18 * vHaze.z) * uLight;
  if (h > 0.0) {
    vec2 g = vec2(p.x, h) * vec2(32.0, 580.0);
    float ripple = noise(g + vec2(uTime * 0.18, uTime * 0.5));
    float spec = noise(g * 2.13 - uTime * 0.42);
    float d = p.x + (ripple - 0.5) * (0.14 + h);
    float arc = abs(d) / (1.0 + 5.2 * h);
    float shade = (0.2 + 1.25 * spec * spec) * (0.36 + 0.75 * ripple);
    vec3 water = mix(vec3(0.4, 0.045, 0.96), vec3(0.9, 0.15, 0.09), 0.5 + 0.5 * sin(d * 49.0));
    water = mix(water, vTint, 0.3);
    vec3 floorLight = water * exp(-19.0 * arc) * (0.08 + 0.88 * vHaze.y * uLight);
    floorLight += warm * exp(-75.0 * abs(arc - 0.16)) * vHaze.w * 0.37 * uLight;
    floorLight += blue * (0.075 + 0.18 * vHaze.w * uLight);
    c = mix(c, c * 0.25 + floorLight * shade * exp(-4.4 * h), reflection);
  }
  vec2 edge = 2.0 * vec2(p.x / uAspect, p.y);
  c *= 1.0 - 0.79 * smoothstep(0.5, 1.65, dot(edge, edge));
  c += (hash(gl_FragCoord.xy) - 0.5) * 0.013;
  gl_FragColor = vec4(c, 1.0);
}
`,x=`varying vec3 vColor;
varying vec2 vShape;

void main() {
  vec3 seed = position;
  float x = 26.0 * (seed.x - 0.5);
  float z = 29.0 * seed.z - 9.0;
  float fall = fract(seed.y - uTime * (0.16 + 0.24 * fract(143.7 * seed.z)));
  float dust = step(0.58, fract(seed.y * 73.1));
  float rnd = fract(127.46 * seed.x);
  float life = 0.45 + 0.55 * sin(uTime * 1.6 + seed.x * 47.0);
  vec3 p = vec3(x, 21.0 * fall, z);
  p.y = mix(p.y, 20.0 * fract(3.19 * seed.y + 0.013 * uTime), dust);
  p.x += sin(uTime * 0.7 + p.y * 0.31 + z) * (0.054 + 0.24 * dust);
  Field field = sampleField(p);
  p.x += (rnd - 0.5) * field.front * uMotion * 0.7;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  float depth = clamp(14.0 / gl_Position.w, 0.55, 2.2);
  float size = mix(5.5 + 13.0 * rnd, 1.9 + rnd * rnd * 6.5, dust);
  gl_PointSize = max(1.8, size * depth * uHeight / 800.0);
  vec3 tint = mix(vec3(0.21, 0.69, 1.0), vec3(1.0, 0.51, 0.15), step(0.83, rnd));
  vColor = tint * (0.15 + 0.68 * life) + field.tint * (0.32 * field.energy + field.front);
  vColor *= uRain * (0.18 + 0.71 * rnd) * (0.42 + 0.4 * depth);
  vColor *= smoothstep(0.0, 0.22, p.y);
  vShape = vec2(dust, 0.021 + 0.35 / gl_PointSize);
}
`,S=`varying vec3 vColor;
varying vec2 vShape;
void main() {
  vec2 p = gl_PointCoord - 0.5;
  float a;
  if (vShape.x > 0.5) {
    a = 0.35 * exp(-dot(p, p) * 16.0) + exp(-dot(p, p) * 74.0);
  } else {
    vec2 q = vec2(p.x, p.y - 0.3) / vShape.y;
    float trail = exp(-q.x * q.x) * smoothstep(-0.5, 0.34, p.y);
    a = 0.78 * exp(-dot(q, q) * 0.5) + 0.49 * trail * (1.0 - smoothstep(0.3, 0.41, p.y));
  }
  gl_FragColor = vec4(vColor, a);
}
`,C=`
  uniform float uAspect;
  varying vec2 vP, vRose;
  varying vec3 vTint;
  varying vec4 vHaze;
  vec2 project(vec3 p) {
    vec4 clip = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    return 0.5 * vec2(uAspect, 1.0) * clip.xy / clip.w;
  }
  void main() {
    vec3 rose = vec3(0.0, 12.35, -9.0);
    Field light = sampleField(rose);
    Field nave = sampleField(vec3(0.0, 8.0, 2.0));
    Field floorLight = sampleField(vec3(0.0, 0.0, 4.0));
    vP = 0.5 * vec2(uAspect, 1.0) * position.xy;
    vRose = project(rose);
    vTint = light.tint;
    vHaze = vec4(project(vec3(0.0, 0.0, -6.0)).y, light.energy + 0.24 * light.front,
      nave.energy, floorLight.energy);
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,w=`
  varying vec3 vColor;
  varying float vShape;
  void main() {
    int i = int(position.z);
    vec4 w = uWaves[i];
    float t = w.w;
    if (t < 0.0 || t > 1.55) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 1.0;
      return;
    }
    float s = position.x, r = position.y;
    float a = s * 6.2831853;
    float z = 2.0 * fract(398.7 * s) - 1.0;
    // A close pair of corrugated wavefronts and sparse grains in the wake.
    float strand = step(0.32, r);
    float overtone = step(0.77, r);
    float ripple = sin(7.0 * a + t * 9.0) + 0.46 * cos(13.0 * a - 13.0 * t);
    z = mix(z, 0.19 * sin(a) + 0.036 * ripple + 0.028 * z, strand);
    vec3 dir = vec3(vec2(cos(a), sin(a)) * sqrt(max(0.0, 1.0 - z * z)), z);
    float radius = mix(0.39 + 1.9 * r, 1.0 - 0.085 * overtone + 0.014 * ripple, strand);
    float d = 0.04 + 16.0 * t * radius;
    d += 0.16 * sin(8.0 * a + z * 5.0 - t * 11.0) * smoothstep(0.0, 0.15, t);
    bool center = s < 0.0;
    vec3 p = center ? w.xyz : w.xyz + dir * d;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    float fade = 1.0 - smoothstep(0.04, 1.5, t);
    vColor = mix(uNotes[i].rgb, vec3(1.0, 0.73, 0.38), r * r);
    float rhythm = 0.6 + 0.4 * cos(5.0 * a + ripple + 7.0 * t);
    vColor *= fade * (0.23 + 0.54 * rhythm) * uLight;
    vColor *= mix(1.0, smoothstep(0.0, 0.3, t) * (1.0 - 0.56 * overtone), strand);
    gl_PointSize = max(1.6, uHeight / 720.0 * (2.1 + 3.2 * r * r) * clamp(18.0 / gl_Position.w, 0.7, 2.0));
    vShape = 0.0;
    if (center) {
      gl_PointSize = uHeight * (0.16 + 0.19 * t);
      vColor = (0.34 + uNotes[i].rgb) * exp(-t * 5.0) * uLight;
      vShape = 1.0;
    }
  }
`;function T(e,t=0){let n=new Float32Array(e*3),r=683;for(let i=0;i<e;i++){for(let e=0;e<3;e++)r=Math.imul(1664525,r)+1013904223|0,n[i*3+e]=(r>>>0)/4294967296;t&&(i<t&&(n[i*3]=-1),n[i*3+2]=i%t)}return new i().setAttribute(`position`,new s(n,3))}function E(n,r,i,a){let o=Math.tan(e.degToRad(i.fov)/2),s=Math.atan2(i.target[1]-i.position[1],i.position[2]),c=(1-2*r)*o,l=new t((2*n-1)*o*a,Math.sin(s)+c*Math.cos(s),-Math.cos(s)+c*Math.sin(s)),u=new t(...i.position),d=l.y>0?(19.5-u.y)/l.y:u.y/Math.abs(l.y),f=Math.min(7.6/Math.abs(l.x),d,(-9-u.z)/l.z);return u.addScaledVector(l,f)}function D({aspect:t,preview:i=!1,mobile:s=!1,reduced:c=!1}){let u={position:[0,4,23],target:[0,7.6,0],fov:55},d={speed:1,decay:1,light:1,rain:1},f=i?.19:s?.46:.84,p=new Float32Array(24).fill(-1),m=new Float32Array(24),h={uTime:{value:0},uHeight:{value:300},uAspect:{value:t},uWaves:{value:p},uNotes:{value:m},uDecay:{value:1},uLight:{value:1},uRain:{value:1},uDensity:{value:1/Math.sqrt(f)},uMotion:{value:+!c}};function D(e,t,n){let r=new a(e,new o({uniforms:h,vertexShader:_+t,fragmentShader:n,transparent:!0,blending:2,depthTest:!1,depthWrite:!1}));return r.frustumCulled=!1,r}let O=new r(new n(2,2),new o({uniforms:h,vertexShader:_+C,fragmentShader:b,depthTest:!1,depthWrite:!1,blending:0}));O.frustumCulled=!1;let k=D(g(f),v,y),A=D(T(i?1900:s?4800:8800),x,S),j=D(T((i?820:s?1850:3600)*6,6),w,y);function M(t,n){h.uAspect.value=t,h.uHeight.value=n,u.fov=55+23*(1-e.smoothstep(t,.38,1.14));let r=.52/Math.tan(e.degToRad(u.fov)/2);h.uDensity.value=r**.77/Math.sqrt(f)}M(t,300);let N=[[.59,.18,1],[.19,.36,1],[.06,.71,1],[.1,.96,.85],[.12,.66,1],[.96,.14,.48],[1,.36,.09],[1,.78,.24]],P=0;function F(e,t,n=0){let r=E(e,t,u,h.uAspect.value);p.set([r.x,r.y,r.z,n],4*P),m.set(N[Math.round(e*(N.length-1))],4*P),m[4*P+3]=12.5+.019*l(e),P=(P+1)%6}let I=.85,L=0,R=[[.18,.53],[.83,.32],[.51,.66],[.48,.37]],z=i&&window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;i&&F(.5,.4,1.86);function B(e,t){z&&(t=0),h.uTime.value+=t*(c?.08:1),h.uLight.value=d.light,h.uRain.value=d.rain,h.uDecay.value=d.decay,i&&(I-=t),i&&I<=0&&(F(...R[L]),L=(L+1)%R.length,I+=2.7);let n=!1,r=!1;for(let e=3;e<p.length;e+=4)p[e]<0||(p[e]+=t*d.speed,p[e]>2.75+4.5*d.decay?p[e]=-1:(n=!0,p[e]<1.55&&(r=!0)));k.visible=n,j.visible=r&&!c,A.visible=d.rain>0}return{camera:u,params:d,objects:[O,k,A,j],background:131856,resize:M,strike:F,update:B}}export{d as n,D as t};