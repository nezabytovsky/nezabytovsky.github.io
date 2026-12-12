import{F as e,G as t,I as n,N as r,_t as i,at as a,c as o,gt as s,i as c,it as l,m as u,mt as d,pt as f,q as p,rt as m,s as h,vt as g,x as _}from"./three.module-dOS8uL68.js";var v=new f,y=new i,b=new s,x=new s,S=new s,C=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute(`position`),this.normalAttribute=this.geometry.getAttribute(`normal`),this.colorAttribute=this.geometry.getAttribute(`color`),this.uvAttribute=this.geometry.getAttribute(`uv`),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,r=e?e.count/3:t.count/3,i=new Float32Array(r);for(let a=0;a<r;a++){let r=1,o=3*a,s=3*a+1,c=3*a+2;e&&(o=e.getX(o),s=e.getX(s),c=e.getX(c)),n&&(r=n.getX(o)+n.getX(s)+n.getX(c)),v.a.fromBufferAttribute(t,o),v.b.fromBufferAttribute(t,s),v.c.fromBufferAttribute(t,c),r*=v.getArea(),i[a]=r}let a=new Float32Array(r),o=0;for(let e=0;e<r;e++)o+=i[e],a[e]=o;return this.distribution=a,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,r){let i=this._sampleFaceIndex();return this._sampleFace(i,e,t,n,r)}_sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this._binarySearch(this.randomFunction()*e)}_binarySearch(e){let t=this.distribution,n=0,r=t.length-1,i=-1;for(;n<=r;){let a=Math.ceil((n+r)/2);if(a===0||t[a-1]<=e&&t[a]>e){i=a;break}else e<t[a]?r=a-1:n=a+1}return i}_sampleFace(e,t,n,r,i){let a=this.randomFunction(),o=this.randomFunction();a+o>1&&(a=1-a,o=1-o);let s=this.indexAttribute,c=e*3,l=e*3+1,u=e*3+2;return s&&(c=s.getX(c),l=s.getX(l),u=s.getX(u)),v.a.fromBufferAttribute(this.positionAttribute,c),v.b.fromBufferAttribute(this.positionAttribute,l),v.c.fromBufferAttribute(this.positionAttribute,u),t.set(0,0,0).addScaledVector(v.a,a).addScaledVector(v.b,o).addScaledVector(v.c,1-(a+o)),n!==void 0&&(this.normalAttribute===void 0?v.getNormal(n):(v.a.fromBufferAttribute(this.normalAttribute,c),v.b.fromBufferAttribute(this.normalAttribute,l),v.c.fromBufferAttribute(this.normalAttribute,u),n.set(0,0,0).addScaledVector(v.a,a).addScaledVector(v.b,o).addScaledVector(v.c,1-(a+o)).normalize())),r!==void 0&&this.colorAttribute!==void 0&&(v.a.fromBufferAttribute(this.colorAttribute,c),v.b.fromBufferAttribute(this.colorAttribute,l),v.c.fromBufferAttribute(this.colorAttribute,u),y.set(0,0,0).addScaledVector(v.a,a).addScaledVector(v.b,o).addScaledVector(v.c,1-(a+o)),r.r=y.x,r.g=y.y,r.b=y.z),i!==void 0&&this.uvAttribute!==void 0&&(b.fromBufferAttribute(this.uvAttribute,c),x.fromBufferAttribute(this.uvAttribute,l),S.fromBufferAttribute(this.uvAttribute,u),i.set(0,0).addScaledVector(b,a).addScaledVector(x,o).addScaledVector(S,1-(a+o))),this}},w=[[-5.32,.2,.2,0],[-5.26,.32,.02,.3],[-5.06,.41,-.19,.53],[-4.56,.51,-.51,.75],[-3.75,.66,-.84,.91],[-2.94,.89,-1.02,1.01],[-2.12,1.14,-1.12,1.09],[-1.33,1.21,-1.1,1.12],[-.28,1.17,-.95,1.04],[.84,1.01,-.73,.85],[1.56,.88,-.54,.63],[2.3,.64,-.4,.43],[3.14,.39,-.29,.24],[3.8,.24,-.21,.14],[4.23,.16,-.15,.18],[4.64,.07,-.07,.33],[4.98,0,0,0]],T=[0,.35,1.35,2.25,3,3.8,4.32],{sin:E,cos:D,PI:O}=Math,{lerp:k,clamp:A,smoothstep:j}=r,M=(e,t,n)=>new i(e,t,n);function N(e,t){let n=Math.floor(e),r=e-n,i=w[Math.max(0,n-1)][t],a=w[n][t],o=w[Math.min(n+1,w.length-1)][t],s=w[Math.min(n+2,w.length-1)][t];return a+r*.5*(o-i+r*(2*i-5*a+4*o-s+r*(3*(a-o)+s-i)))}function P(e){for(let t=1;t<T.length;t++)if(e<T[t])return t-1+A((e-T[t-1])/(T[t]-T[t-1]),0,1);return T.length-1}function F(e){return 1.24+.52*j(e,2,5.85)}function I(e,t){let n=N(e,0),r=N(e,1),i=N(e,2),a=Math.abs(Math.acos(D(t))-F(e)),o=1-.054*Math.exp(-a*a*150)*(1-j(e,5,6)),s=.5*(r-i);return M(n,.5*(r+i)+s*D(t)*o,N(e,3)*E(t)*o)}function L(e,t,n){let r=(.32+.23*E(O*e))*(1.001-e)**.49,i=D(t)*r-.044*Math.max(0,-D(t))**2*E(O*e)*D(56*e+1.6*E(8*e)),a=.38*r*E(t);return M(-1.89+e*(1.13+.73*e)+i,-.31-1.97*e-.32*E(O*e)+i*(.52-e)+a,n*(.91+2.4*e+a+i*(.3-.68*e)))}function R(e,t,n){return M(k(3.71+1.96*e**1.72,4.87+.32*(1-Math.exp(-17*e))+.48*e**4+.028*E(39*e)*E(O*e),.5+.5*D(t)),.17*E(t)*(1-e)**.68-.14*E(O*e)+.08*e,n*(.005+1.97*e))}function z(e,t){let n=.62*(1-e)**1.65+.04*(1-e);return M(1.73+.41*e*e+n*D(t),.73+.52*e,.145*E(t)*(1-e))}function ee(){let t=[];function n(e,n){let r=new c;return r.position.copy(n),e&&(e.worldToLocal(r.position),e.add(r)),r.updateMatrixWorld(),t.push(r),r}let r=n(null,M(0,0,0));for(let e=1;e<T.length;e++)n(t[e-1],M(T[e],0,0));for(let e of[1,-1])n(n(n(r,M(-1.89,-.31,e*.91)),L(.5,O/2,e)),L(.86,O/2,e));let i=new l(t);function a(e,n){let a=e*1.06+.24*E(.63*e)+3.58,o=-.29+.16*E(.4*e-.62),s=.52+.23*E(.28*e+.52)+n*.04,c=-.08+.11*E(.37*e-1.05)-.03*D(a)-.95*n;r.position.set(.14-.38*E(.26*e)-.11*n,.36+.25*E(.43*e)+.09*D(a)+.62*n,.38+.61*E(.3*e)),r.rotation.set(o,s,c,`ZYX`);for(let n=1;n<T.length;n++){let r=a-n*.49;t[n].rotation.set(n===6?.38+.1*D(a):.054*n+.034,.041*E(.49*e-.4*n),(.064+.025*n)*E(r)+.017)}for(let n=7;n<=10;n+=3){let r=n===7?1:-1,i=.77*e+r*.68;t[n].rotation.set(r*(.16+.18*E(i)),r*(.12*D(i)-.06),0),t[n+1].rotation.x=r*.16*E(i-.88),t[n+2].rotation.y=r*.15*E(i-1.32)}r.updateMatrixWorld(!0),i.update()}let o=[];for(let e of[1,-1]){let t=e===1?7:10;for(let n of[.61,.997])o.push([L(n,0,e),t+2*n]);for(let t of[.44,.996])o.push([R(t,0,e),6])}let s=new e,u=M(),d=M();function f(e,t){for(let[n,r]of o){let a=Math.floor(r);u.copy(n).applyMatrix4(s.fromArray(i.boneMatrices,a*16)),d.copy(n).applyMatrix4(s.fromArray(i.boneMatrices,(a+1)*16)),u.lerp(d,r-a).toArray(e,t),t+=3}}return{skeleton:i,pose:a,record:f}}function B(e){let t=[],n=[],r=[],i=[],s=[],c=[];function l(a,o,l,u,d,f=!1){for(let p=0;p<=o;p++){let m=p/o,h=t.length/3;for(let o=0;o<l;o++){let g=2*O*o/l,_=u(m,g),v=d(m,_),y=Math.floor(v),b=v-y;if(t.push(_.x,_.y,_.z),i.push(y,Math.min(y+1,e.bones.length-1),0,0),r.push(1-b,b,0,0),s.push(m,Math.acos(D(g))),c.push(v,a,0),!p)continue;let x=h+o,S=h+(o+1)%l,C=x-l,w=S-l;f?n.push(C,x,S,C,S,w):n.push(C,S,x,C,w,S)}}}l(0,144,96,(e,t)=>I(e*16,t),(e,t)=>P(t.x));for(let e of[1,-1])l(1,84,32,(t,n)=>L(t,n,e),t=>(e===1?7:10)+2*t,e===-1),l(2,64,28,(t,n)=>R(t,n,e),()=>6,e===-1);l(3,32,24,z,(e,t)=>P(t.x),!0);let u=new o;u.setIndex(n),u.setAttribute(`position`,new _(t,3)),u.setAttribute(`uv`,new _(s,2)),u.setAttribute(`color`,new _(c,3)),u.setAttribute(`skinIndex`,new d(i,4)),u.setAttribute(`skinWeight`,new _(r,4)),u.computeVertexNormals();let f=new a(u,null);return f.add(e.bones[0]),f.bind(e),f}function te(e,t,n){let r=B(e),i=new C(r).setRandomGenerator(n).build(),a=new Float32Array(t*3),c=new Float32Array(t*3),l=new Float32Array(t*4),d=new Float32Array(t*3),f=M(),p=M(),m=new u,g=new s;for(let e=0;e<t;e++){let t=n(),r,o;if(t<.87)i.sample(f,p,m,g),r=Math.round(m.g),o=m.r;else{let i=n()<.5?-1:1,a=.48+5.18*n(),s=F(a)+.106+.029*(n()-.5);if(r=4,t>.884){a=1.2+7.25*n();let e=(Math.floor(n()*15)+.5)/15;s=k(F(a)+.205,O,e+.31*(1-e)*j(a,5.1,8.5)),s+=.017*(n()-.5),r=5}t>.9988&&(a=5.68+.067*D(e*2.4)*(.65+.35*n()),s=1.69+.03*E(e*2.4)*(.65+.35*n()),r=6),f.copy(I(a,i*s)),p.set(0,D(s),i*E(s)),g.set(a/16,s),o=P(f.x)}f.toArray(a,e*3),p.toArray(c,e*3),l.set([o,r,g.x,g.y],e*4),d.set([n(),n(),n()],e*3)}r.remove(e.bones[0]),r.geometry.dispose();let _=new o;return _.setAttribute(`position`,new h(a,3)),_.setAttribute(`normal`,new h(c,3)),_.setAttribute(`aBind`,new h(l,4)),_.setAttribute(`aSeed`,new h(d,3)),_}var ne=`uniform float uTime, uScale, uDensity, uLight, uWake, uScatter;
uniform vec2 uView, uDrift;
uniform vec4 uPulse;
uniform vec4 uCurrents[CURRENT_COUNT], uCurrentBounds;
uniform float uCurrentSpeed[CURRENT_COUNT];
uniform bool uStirring;
varying vec3 vColor;
varying float vGlow;

const float TAU = 6.2831853;
const vec3 deep = vec3(0.055, 0.19, 0.92);
const vec3 blue = vec3(0.025, 0.56, 1.0);
const vec3 ice = vec3(0.18, 1.0, 0.94);
const vec3 pearl = vec3(0.73, 1.0, 0.98);

// Analytic curl of a trigonometric vector potential. Each wave's direction
// is perpendicular to its gradient, keeping the flow divergence-free.
vec3 curl(vec3 p) {
  vec3 a = sin(p.yzx + vec3(0.2, 1.7, 3.2));
  vec3 b = cos(p.zxy - vec3(0.6, 3.3, 0.2));
  vec3 c = sin(1.7 * p.yzx + 1.3 * p.zxy);
  return 0.54 * (a + b + 0.65 * c);
}

float wave(vec3 p) {
  if (uPulse.w > 2.8) return 0.0;
  float d = distance(p, uPulse.xyz);
  float q = d - uPulse.w * 5.2;
  float front = exp(-q*q * 4.1);
  float echo = exp(-abs(q + 1.0) * 1.25);
  return (front + 0.46 * echo) * (1.0 - smoothstep(0.24, 2.8, uPulse.w));
}

// Measure distances in the Z=0 camera plane. Currents line up under the
// pointer through every depth layer, including the out-of-focus foreground.
float stir(inout vec3 p, float strength) {
  if (!uStirring) return 0.0;
  float zoom = max(0.2, 1.0 - p.z * 0.0625);
  vec2 q = p.xy / zoom;
  // The radial kernel below is exactly zero past sqrt(1 / 0.51).
  if (any(lessThan(q, uCurrentBounds.xy - 1.41)) ||
      any(greaterThan(q, uCurrentBounds.zw + 1.41))) return 0.0;
  vec2 offset = vec2(0.0);
  float energy = 0.0;
  for (int i = 0; i < CURRENT_COUNT; i++) {
    vec4 c = uCurrents[i];
    vec2 d = q - c.xy;
    float w = max(0.0, 1.0 - dot(d, d) * 0.51);
    float speed = uCurrentSpeed[i];
    vec2 turn = vec2(-d.y, d.x);
    float spin = dot(turn, c.zw);
    offset += w*w * (0.48 * c.zw + turn * (speed - 1.6*spin));
    energy += w*w * speed;
  }
  p.xy += zoom * strength * offset / (1.0 + 0.34*energy);
  return min(1.6, energy);
}

void grain(vec3 p, vec3 color, float size, float halo) {
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  float px = size * uScale * (16.0 / gl_Position.w);
  gl_PointSize = max(1.7, px);
  float coverage = min(1.0, px / 1.7);
  vColor = color * coverage * coverage * uLight;
  vGlow = halo;
}
`,re=`uniform mat4 uBones[BONES];
attribute vec4 aBind;
attribute vec3 aSeed;

void main() {
  int joint = int(aBind.x);
  float weight = fract(aBind.x);
  mat4 skin = (1.0 - weight) * uBones[joint] + weight * uBones[min(joint+1, BONES-1)];
  vec3 p = (skin * vec4(position, 1.0)).xyz;
  vec3 n = normalize(mat3(skin) * normal);
  float facing = dot(n, normalize(cameraPosition - p));
  float rim = pow(max(0.0, 1.0 - abs(facing)), 2.3);
  float key = max(0.0, dot(n, vec3(-0.2, 0.92, 0.32)));
  float visibility = mix(0.035, 1.0, smoothstep(-0.19, 0.10, facing));
  float part = aBind.y, row = aBind.z * 16.0, a = aBind.w;
  float x = position.x;
  vec3 seed = aSeed;
  float size = 0.013 + 0.032 * seed.x * seed.x;
  float shine = 0.31 + 0.72 * seed.y;
  float flash = pow(max(0.0, cos(uTime * (1.23 + seed.z) + 52.0 * seed.x)), 8.0);
  float eddy = sin(3.1*x - 4.0*a + 1.4*sin(5.2*a + x) - 0.46*uTime);
  float shoal = 0.5 + 0.5*sin(7.7*a + x - 1.9*eddy + 0.44*uTime);
  float filaments = pow(shoal, 4.0);
  float sheen = pow(0.5 + 0.5*cos(1.32*x + 1.8*eddy - 1.68*uTime), 5.0);
  vec3 color = mix(deep, blue, 0.4 + 0.6*key);
  color = mix(color, ice, clamp(0.66*key + 0.38*rim + 0.31*filaments, 0.0, 1.0));
  float power = (0.34 + 0.54*key + 0.56*rim + 0.56*filaments + 0.59*sheen)
              * (0.66 + 0.34*eddy);
  if (part < 0.5) {
    // Shadow under the jaw, a darker socket and isolated lights on the snout.
    float lip = 1.24 + 0.52 * smoothstep(2.0, 5.85, row);
    power *= mix(smoothstep(0.045, 0.13, abs(a-lip)), 1.0, smoothstep(5.1, 5.8, row));
    float socket = length((vec2(row, a) - vec2(5.68, 1.69)) * vec2(0.79, 1.18));
    power *= 0.07 + 0.93*smoothstep(0.115, 0.245, socket);
    float nodules = sin(13.7*row + sin(11.0*a)) * cos(15.0*(a - lip));
    float speck = smoothstep(0.77, 1.0, nodules) * (1.0 - smoothstep(4.5, 6.0, row));
    power += 1.5 * speck;
    float glint = pow(0.5 + 0.5*cos(24.0*a + 3.4*eddy + x*1.1 + 0.23*uTime), 6.0);
    color = mix(color, vec3(0.23,0.25,1.0), 0.62*glint*(1.0-key));
    power *= 0.84 + glint*0.93;
    color = mix(color, pearl, speck);
  } else if (part < 3.5) {
    float edge = pow(abs(cos(a)), 12.0);
    float rays = pow(0.5 + 0.5 * sin(a * 31.0 + row * 0.54 + eddy), 5.0);
    power = 0.52 + 0.78*edge + 0.36*rays + 0.47*sheen + 0.28*eddy;
    color = mix(blue, ice, 0.15 + 0.59*edge + 0.18*rays + 0.09*eddy);
    if (part < 1.5) color = mix(color, pearl, 0.50 * smoothstep(5.0, 15.0, row));
    if (part > 1.5) power *= 1.27;
  } else if (part < 5.5) {
    float throat = step(4.5, part);
    power = mix(0.72, 0.91, throat) * (1.0 - smoothstep(5.4, 8.6, row));
    color = mix(ice, vec3(0.34, 0.72, 1.0), throat);
    size *= 0.82;
  } else {
    color = vec3(1.0, 0.69, 0.32);
    power = 1.21;
    size *= 0.68;
    visibility = step(0.0, facing);
  }

  // A staggered front sheds the skin into vortices. Reattachment is to the
  // *current* pose, even when the tail has travelled a full stroke meanwhile.
  float release = 0.12 + 0.14*eddy + 0.026*x + 0.21*seed.y;
  float loose = smoothstep(0.0, 0.59, uScatter * 1.32 - max(0.0, release));
  vec3 flow = curl(position * 1.77 + vec3(-0.5,0.3,0.21)*uTime);
  if (part < 5.5) {
    p += flow * (0.012 + 0.068 * pow(seed.y, 14.0));
    // Flecks of bioluminescence detach even between full dispersals.
    if (seed.x < 0.073 && part < 3.5) {
      float life = fract(seed.x*52.0 + uTime*0.41);
      p += life * life * (0.52*n + vec3(uDrift*0.75, -0.02) + 0.37*flow);
      size *= 1.9;
      power *= (1.0 - life) * 1.32;
    }
  }
  if (loose > 0.0) {
    vec3 stream = curl(0.92*p + flow*0.58 + seed*0.08 + uTime*0.35);
    vec3 diffuse = (seed.zxy - 0.5) * (0.14 + 2.3*pow(seed.y, 3.8));
    p += loose * (1.91*stream + 0.93*flow + diffuse + n * (0.48 + 0.23*seed.x));
    p.xy += loose * uDrift * (0.29 + 0.17*seed.z);
    visibility = mix(visibility, 1.0, loose);
    power = mix(power, 0.19 + 0.31*filaments + 0.31*sheen, loose);
    color = mix(color, mix(deep, ice, 0.48 + 0.46*stream.y), loose*0.78);
    size *= 1.0 + loose*0.42;
  }
  float current = stir(p, 0.28 + 0.42*seed.y + 0.45*loose);
  float pulse = wave(p);
  color = mix(color, pearl, 0.54 * pulse);
  power = (power * (1.0 + 0.86*flash) + 0.60*current + 0.89*pulse) * visibility;
  if (seed.z > 0.984 && part < 5.5) {
    color = mix(color, pearl, flash);
    power *= 1.2 + 1.05 * flash;
    size *= 1.68;
  }
  float halo = step(0.955, seed.y);
  if (halo > 0.0) {
    float radius = (part > 5.5 ? 17.0 : 8.4) / sqrt(uDensity);
    size *= radius * (1.0 - 0.41 * loose);
    power *= (part > 5.5 ? 0.12 : 0.23) * uDensity;
  }
  grain(p, color * power * shine, size*uDensity, halo);
}
`,ie=`uniform vec3 uTrace[TRACE_SIZE];
uniform float uPhase;

void main() {
  int emitter = gl_VertexID % 4;
  float stream = floor(position.x * 17.0);
  float r = fract(17.0 * position.x);
  float lane = stream / 16.0;
  float speed = 0.30 + 0.063 * r;
  float age = fract(position.y + speed * uTime);
  float tail = float(emitter % 2);
  // Slot zero follows the fin exactly. The other slots are fixed-time
  // samples, so a change of frame rate cannot change the length of a wake.
  float frame = min(age / (speed * TRACE_STEP), float(TRACE_SIZE / 8) - 2.001);
  frame = frame < uPhase ? frame / max(0.001, uPhase) : frame + 1.0 - uPhase;
  int i = int(frame)*8 + 2*emitter;
  float width = min(1.0, 0.17 + 0.91*lane + 0.085*(r - 0.5));
  vec3 start = mix(uTrace[i], uTrace[i+1], width);
  vec3 end = mix(uTrace[i+8], uTrace[i+9], width);
  vec3 p = mix(start, end, fract(frame));
  float life = smoothstep(0.0, 0.028, age) * (1.0 - smoothstep(0.12, 0.98, age));
  float jitter = position.z - 0.5;
  float progress = age * (4.64 + 0.82*r + tail*0.82);
  p += vec3(uDrift * progress, -progress * 0.39);
  vec3 flow = curl(1.34*p + vec3(0.2*lane, -0.3*uTime, 0.26*uTime));
  float a = TAU*lane + 7.3*age + 0.45*uTime;
  vec3 roll = vec3(cos(a*0.7), sin(a), cos(a));
  p += age * (0.66*flow + 0.39*roll + 0.31*curl(2.07*p + flow + stream*0.14));
  p += (0.066 + 0.92*age) * jitter * curl(6.0*p + r*6.0 + uTime*0.4);
  float current = stir(p, 1.0);
  float pulse = wave(p);
  vec3 tint = mix(ice, vec3(0.13,0.42,1.0), smoothstep(0.0, 0.75, age));
  tint = mix(tint, vec3(0.47, 0.23, 1.0), 0.38 * sin(a) + 0.38);
  tint = mix(tint, pearl, 0.44*pulse);
  float shine = (0.25 + 0.94*r*r + 0.66*current + pulse) * (0.5 + 0.54*width);
  float halo = step(0.962, position.z);
  float size = (0.021 + 0.041*position.z*position.z) * mix(1.0, 6.6 / sqrt(uDensity), halo);
  shine *= mix(1.0, 0.23 * uDensity, halo);
  grain(p, tint * shine * life * (1.0 - uScatter) * uWake, size*uDensity, halo);
}
`,ae=`// Each grain travels continuously along the stroke. Stagger lifetimes so
// entire groups of glowing particles never respawn on the same frame.
uniform float uFlowPhase;
void main() {
  float age = fract(position.x + uFlowPhase);
  float sampleAt = age * float(CURRENT_COUNT - 1);
  int slot = min(int(sampleAt), CURRENT_COUNT - 2);
  vec4 water = mix(uCurrents[slot], uCurrents[slot + 1], fract(sampleAt));
  float speed = length(water.zw);
  vec2 dir = water.zw / max(speed, 0.0001);
  vec2 side = vec2(-dir.y, dir.x) * sign(position.z - 0.5);
  float r = abs(2.0 * position.z - 1.0);
  float lane = fract(17.0 * position.x);
  float life = age * (0.77 + 0.23 * r);
  float theta = (life * 5.3 + 0.62*lane) * (1.4 - r) + position.y * 1.3;
  float radius = (0.16 + 0.23*r) * (0.5 + life);
  vec2 p = water.xy + dir * (0.46*life) + side * (0.12 + 0.43*life);
  p += (side * -cos(theta) + dir * sin(theta)) * radius;
  p += (position.yz - 0.5) * (0.081 + 0.28*life);
  float z = 2.4 * (position.y - 0.5);
  float fade = smoothstep(0.0, 0.14, age) * (1.0 - smoothstep(0.12, 1.0, age));
  float power = speed * fade * (0.12 + 0.48*r*r);
  vec3 color = mix(blue, ice, 0.9*r);
  grain(vec3(p * (1.0 - z * 0.0625), z), color * power, 0.021 + 0.036*r, 0.0);
}
`,oe=`void main() {
  vec3 seed = position;
  float z = mix(-11.0, 9.5, seed.z);
  float zoom = 1.0 - z * 0.0625;
  vec2 uv = fract(seed.xy + vec2(0.53, 0.046) * uTime / (zoom*uView));
  vec3 p = vec3((uv - 0.5) * 1.24 * zoom*uView, z);
  vec3 flow = curl(0.52*p + 0.14*uTime);
  p += 0.49*flow;
  float current = stir(p, 1.12);
  float pulse = wave(p);
  float r = fract(73.5*seed.x);
  float life = 0.6 + 0.4*sin(11.0*flow.y + uTime * 0.7 + seed.z * 85.0);
  float focus = smoothstep(5.6, 9.6, z);
  float lum = (0.035 + 0.41 * pow(r, 6.0)) * (0.31 + 0.69*life);
  lum *= smoothstep(-16.0, 0.0, z);
  float size = (0.016 + 0.032*r*r) * (1.0 + 1.4*focus*focus + 0.72*pulse + current);
  vec3 tint = mix(blue, ice, r * 0.71);
  if (fract(143.2*seed.y) > 0.94) tint = vec3(1.0, 0.66, 0.31);
  tint = mix(tint, pearl, 0.49*pulse);
  lum += (0.29 + 0.8*life) * (0.73 * current + 0.92*pulse);
  lum *= 1.0 - 0.76*focus;
  grain(p, tint*lum, size*uDensity, 0.0);
}
`,se=`varying vec3 vColor;
varying float vGlow;
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0;
  float d = dot(q,q);
  float falloff = exp(-5.4*d);
  if (vGlow > 0.5) falloff = exp(-4.9*sqrt(d));
  gl_FragColor = vec4(vColor, falloff * (1.0 - smoothstep(0.66, 1.0, d)));
}
`,ce=`varying vec2 vUv;
uniform vec2 uView;
uniform vec3 uHeart;
uniform vec4 uPulse;
uniform float uTime, uLight, uScatter;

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
  vec2 p = (vUv - 0.5) * uView;
  vec2 q = p - uHeart.xy / (1.0 - uHeart.z / 16.0);
  float t = uTime;
  vec2 uv = p * vec2(0.47,0.81) - t * vec2(0.086, 0.072);
  float mist = noise(uv);
  mist = 0.65 * mist + 0.35 * noise(uv*2.7 + mist);
  // A faint fan of shafts high above the animal. The centre of the water
  // stays nearly black so that individual grains still read against it.
  float ray = (p.x + 5.2) / (1.45*uView.y - p.y);
  float shaft = noise(vec2(21.3 * ray, t*0.075)) * noise(vec2(77.8 * ray, t*0.058));
  float cone = exp(-2.2 * abs(ray - 0.39)) * pow(vUv.y, 3.2);
  vec3 c = vec3(0.002, 0.009, 0.025);
  c += vec3(0.015, 0.205, 0.29) * (0.32 + shaft) * cone * (0.7 + mist);
  float glow = exp(-length(q * vec2(0.39, 0.85)));
  c += vec3(0.005, 0.10, 0.21) * (0.4 + mist) * glow * uLight * (1.0 - 0.52*uScatter);
  if (uPulse.w < 3.0) {
    vec2 d = p - uPulse.xy / (1.0 - uPulse.z / 16.0);
    float r = length(d);
    vec2 dir = d / max(0.001, r);
    float n = noise(dir*7.0 + t*0.34);
    float f = r - uPulse.w*5.2 + (n-0.5)*0.28 + (mist-0.5)*0.37;
    float w = 0.31 + 0.69*n;
    float membrane = exp(-abs(f)*12.0) + 0.48 * exp(-abs(f + 0.18 + 0.16*n)*21.0);
    float crest = 0.43*exp(-abs(f)*1.21) + 0.61*exp(-abs(f+1.6)*0.62);
    float light = uLight * (1.0 - smoothstep(0.15, 2.85, uPulse.w));
    c += light * w * (0.24 + 0.76*mist) * (vec3(0.25, 0.96, 1.0)*membrane*0.62
      + vec3(0.02, 0.47, 0.86)*crest + vec3(0.08,0.31,0.54)*cone);
    c += vec3(0.21, 0.95, 1.0) * light * exp(-r*1.52 - uPulse.w*2.85);
  }
  vec2 edge = 2.0*vUv - 1.0;
  c *= 1.0 - 0.78*smoothstep(0.45, 1.95, dot(edge,edge));
  c += (hash(gl_FragCoord.xy) - 0.5) * 0.009;
  gl_FragColor = vec4(c, 1.0);
}
`,le=21,V=.18,H=24,U=6,W=.32,ue=W/(U-1),{smoothstep:G}=r;function K({aspect:e,preview:a=!1,mobile:c=!1,reduced:l=!1}){let u={speed:1,current:1,wake:1,light:1,auto:!l&&!a},d={position:[0,0,16],target:[0,0,0],fov:30},f=a?.21:c?.48:1,_=38073;function v(){return _=Math.imul(1664525,_)+1013904223|0,(_>>>0)/4294967296}function y(e){let t=new Float32Array(3*Math.round(e*f));for(let e=0;e<t.length;e++)t[e]=v();return new o().setAttribute(`position`,new h(t,3))}let b=ee(),x=te(b.skeleton,Math.round(134e3*f),v),S=new Float32Array(le*H),C=new s,w=new i,T=new g(0,0,0,5),E=new Float32Array(U*4),D=new Float32Array(U),O=new g,k={uBones:{value:b.skeleton.boneMatrices},uTrace:{value:S},uView:{value:C},uScale:{value:1},uDensity:{value:1/Math.sqrt(f)},uTime:{value:0},uPhase:{value:0},uLight:{value:1},uWake:{value:1},uDrift:{value:new s},uScatter:{value:0},uPulse:{value:T},uHeart:{value:w},uCurrents:{value:E},uStirring:{value:!1},uCurrentSpeed:{value:D},uCurrentBounds:{value:O},uFlowPhase:{value:0}};function A(e,t,n){let r=new p(t,new m({defines:{BONES:b.skeleton.bones.length,TRACE_SIZE:S.length/3,TRACE_STEP:V,CURRENT_COUNT:U},uniforms:k,vertexShader:ne+n,fragmentShader:se,transparent:!0,blending:2,depthTest:!1,depthWrite:!1}));return r.name=e,r.frustumCulled=!1,r}let j=new n(new t(2,2),new m({uniforms:k,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:ce,depthTest:!1,depthWrite:!1,blending:0}));j.frustumCulled=!1;let M=A(`Humpback`,x,re),N=A(`Fin wakes`,y(41400),ie),P=A(`Marine snow`,y(19800),oe),F=A(`Current`,y(a?0:5100),ae);F.visible=!1;let I=0,L,R=0;function z(){b.pose(I,L),b.record(S,0),w.set(-2.22,.01,.03).applyMatrix4(b.skeleton.bones[0].matrixWorld),k.uTime.value=I,k.uPhase.value=R/V}function B(e,t){de();let n=1-G(e,.4,1.15),i=Math.max(13.65-3.85*n,7.85*e);if(C.set(i,i/e),d.fov=2*r.radToDeg(Math.atan(C.y/32)),k.uScale.value=t/C.y,L===n)return;L=n;let a=-.08-L*.86;k.uDrift.value.set(Math.cos(a),Math.sin(a)),R=0;for(let e=1;e<le;e++)b.pose(I-V*(e-1),L),b.record(S,e*H);z()}let K=new Float32Array(E.length),q=new g,J,Y,X=1,Z=!0;function de(){Z=!0}function fe(e,t){if(J=(e-.5)*C.x,Y=(.5-t)*C.y,Z||X>=1){q.set(J,Y,0,0);for(let e=0;e<K.length;e+=4)q.toArray(K,e);Z=!1}X=0}function pe(e){if(X>=1||e<=0)return;X+=e;let t=1-Math.exp(-60*e),n=(J-q.x)*t,i=(Y-q.y)*t;q.x+=n,q.y+=i,q.z=r.damp(q.z,n/e,22,e),q.w=r.damp(q.w,i/e,22,e);let a=e/(ue+.5*e);for(let e=0;e<4;e++){let t=q.getComponent(e),n=.5*(K[e]+t);K[e]=t;for(let r=e+4;r<K.length;r+=4)t=K[r]+a*(n-K[r]),n=.5*(K[r]+t),K[r]=t}O.set(q.x,q.y,q.x,q.y);let o=u.current*(l?.36:1),s=0;for(let e=0;e<U;e++){let t=e*4,n=K[t+2],r=K[t+3],i=Math.hypot(n,r),a=o*(1-.7*e/(U-1))/(5+i);E[t]=K[t],E[t+1]=K[t+1],E[t+2]=n*a,E[t+3]=r*a,D[e]=i*a,s+=D[e],O.x=Math.min(O.x,K[t]),O.y=Math.min(O.y,K[t+1]),O.z=Math.max(O.z,K[t]),O.w=Math.max(O.w,K[t+1])}k.uFlowPhase.value=(k.uFlowPhase.value+e/W)%1,k.uStirring.value=X<1&&s>.001,F.visible=k.uStirring.value&&!l}B(e,300);let Q=-1,$=16,me=3.8;function he(){T.set(w.x,w.y,w.z,0)}function ge(){Q<0&&(Q=0)}function _e(e,t){let n=l?0:t*u.speed;I+=n,R+=n,R>=V&&(R%=V,S.copyWithin(2*H,H),b.pose(I-R,L),b.record(S,H)),z(),pe(t),a&&!l&&(me-=t)<=0&&(he(),me=8),T.w=Math.min(5,T.w+t),u.auto&&Q<0&&($-=t)<=0&&ge(),Q>=0&&(Q+=t,k.uScatter.value=G(Q,0,2.45)*(1-G(Q,3.18,6.2)),Q>=6.2&&(Q=-1,$=17+10*v())),k.uLight.value=u.light,k.uWake.value=u.wake,N.visible=u.wake>0&&k.uScatter.value<1}return{camera:d,background:66827,params:u,objects:[j,P,N,M,F],resize:B,update:_e,pulse:he,dissolve:ge,pointer:fe,leave:de}}export{K as t};