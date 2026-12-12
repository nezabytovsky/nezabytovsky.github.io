import{E as e,F as t,M as n,T as r,W as i,Y as a,b as o,ft as s,g as c,mt as l,nt as u,pt as d,x as f,z as p}from"./three.module-Bm6D79of.js";import{t as m}from"./Pass--75PfqmI.js";var h=class{constructor(e,t,n){this.variables=[],this.currentTextureIndex=0;let r=f,i={passThruTexture:{value:null}},o=h(_(),i),s=new m(o);this.setDataType=function(e){return r=e,this},this.addVariable=function(e,t,n){let r={name:e,initialValueTexture:n,material:this.createShaderMaterial(t),dependencies:null,renderTargets:[],wrapS:null,wrapT:null,minFilter:p,magFilter:p};return this.variables.push(r),r},this.setVariableDependencies=function(e,t){e.dependencies=t},this.init=function(){if(n.capabilities.maxVertexTextures===0)return`No support for vertex shader textures.`;for(let n=0;n<this.variables.length;n++){let r=this.variables[n];r.renderTargets[0]=this.createRenderTarget(e,t,r.wrapS,r.wrapT,r.minFilter,r.magFilter),r.renderTargets[1]=this.createRenderTarget(e,t,r.wrapS,r.wrapT,r.minFilter,r.magFilter),this.renderTexture(r.initialValueTexture,r.renderTargets[0]),this.renderTexture(r.initialValueTexture,r.renderTargets[1]);let i=r.material,a=i.uniforms;if(r.dependencies!==null)for(let e=0;e<r.dependencies.length;e++){let t=r.dependencies[e];if(t.name!==r.name){let e=!1;for(let n=0;n<this.variables.length;n++)if(t.name===this.variables[n].name){e=!0;break}if(!e)return`Variable dependency not found. Variable=`+r.name+`, dependency=`+t.name}a[t.name]={value:null},i.fragmentShader=`
uniform sampler2D `+t.name+`;
`+i.fragmentShader}}return this.currentTextureIndex=0,null},this.compute=function(){let e=this.currentTextureIndex,t=+(this.currentTextureIndex===0);for(let n=0,r=this.variables.length;n<r;n++){let r=this.variables[n];if(r.dependencies!==null){let t=r.material.uniforms;for(let n=0,i=r.dependencies.length;n<i;n++){let i=r.dependencies[n];t[i.name].value=i.renderTargets[e].texture}}this.doRenderTarget(r.material,r.renderTargets[t])}this.currentTextureIndex=t},this.getCurrentRenderTarget=function(e){return e.renderTargets[this.currentTextureIndex]},this.getAlternateRenderTarget=function(e){return e.renderTargets[+(this.currentTextureIndex===0)]},this.dispose=function(){s.dispose();let e=this.variables;for(let t=0;t<e.length;t++){let n=e[t];n.initialValueTexture&&n.initialValueTexture.dispose();let r=n.renderTargets;for(let e=0;e<r.length;e++)r[e].dispose();n.material.dispose()}};function d(n){n.defines.resolution=`vec2( `+e.toFixed(1)+`, `+t.toFixed(1)+` )`}this.addResolutionDefine=d;function h(e,t){t||={};let n=new u({name:`GPUComputationShader`,uniforms:t,vertexShader:g(),fragmentShader:e});return d(n),n}this.createShaderMaterial=h,this.createRenderTarget=function(n,i,o,s,c,u){return n||=e,i||=t,o||=1001,s||=1001,c||=1003,u||=1003,new l(n,i,{wrapS:o,wrapT:s,minFilter:c,magFilter:u,format:a,type:r,depthBuffer:!1})},this.createTexture=function(){let n=new c(new Float32Array(e*t*4),e,t,a,f);return n.needsUpdate=!0,n},this.renderTexture=function(e,t){i.passThruTexture.value=e,this.doRenderTarget(o,t),i.passThruTexture.value=null},this.doRenderTarget=function(e,t){let r=n.getRenderTarget(),i=n.xr.enabled,a=n.shadowMap.autoUpdate;n.xr.enabled=!1,n.shadowMap.autoUpdate=!1,s.material=e,n.setRenderTarget(t),s.render(n),s.material=o,n.xr.enabled=i,n.shadowMap.autoUpdate=a,n.setRenderTarget(r)};function g(){return`void main()	{

	gl_Position = vec4( position, 1.0 );

}
`}function _(){return`uniform sampler2D passThruTexture;

void main() {

	vec2 uv = gl_FragCoord.xy / resolution.xy;

	gl_FragColor = texture2D( passThruTexture, uv );

}
`}}},g=`// The focal plane is one unit tall. Keep the simulation in that space even
// on a portrait display, so rotation/resize never has to reset the flock.
uniform float uTime, uSpan, uZoom, uSpread, uBend, uMode;
uniform vec3 uSun;
uniform vec4 uPointer; // xy in screen heights, z proximity strength, w vortex strength
uniform vec3 uPulse;   // xy click origin, z elapsed seconds

// Texels run from the back to the front of the flock. The rotating cross
// section widens, folds and sometimes splits as the birds round a bend.
vec3 flight(vec2 uv, float time) {
  float s = (uv.y - 0.5 + (uv.x - 0.5) / SIDE) * 2.0;
  float angle = 6.283185 * fract(uv.x * 17.31 + uv.y * 11.17);
  float radius = sqrt(-log(max(0.005, fract(uv.y * 7.63 - uv.x * 5.85))));
  float phase = time * 0.39 - 0.24;
  float arc = phase + 1.48 * s + 0.085 * sin(s * 5.0 + time * 0.6);
  float roll = angle + 3.2 * s - 0.82 * time;
  vec2 section = vec2(cos(roll), sin(roll)) * radius * uSpread;
  float swell = 0.5 + 0.5 * sin(5.1 * s - 1.2 * time + 2.0);
  float turn = sin(arc);
  float fold = cos(arc);
  float crest = 2.18 * arc - 0.56 * time + 1.34;
  vec3 p;
  p.x = 0.565 * turn - 0.21 * sin(phase) + 0.085 * sin(2.0 * arc - 0.45 * time);
  p.y = 0.039 + uBend * (0.117 * sin(crest) + 0.05 * sin(1.71 * crest + time * 0.91));
  p.z = 0.35 * fold - 0.14;
  p.xz += vec2(turn, fold) * section.x * (0.044 + 0.065 * swell);
  p.z += 0.12 * section.y;
  p.y += section.y * (0.023 + 0.055 * swell) + 0.027 * section.x * sin(crest);
  p.y += 0.065 * pow(max(0.0, sin(0.83 * time - s)), 4.0) * tanh(section.x * 5.0);
  // Once per sweep the flock winds around the eclipsed sun, then peels
  // away. Target a world-space orbit so zooming still brings birds closer.
  if (uMode == 1.0) {
    float wrap = smoothstep(-0.45, 0.95, sin(0.47 * time - 0.22));
    float orbit = 2.78 * s - 0.91 * time + 0.18 * section.x;
    float distance = uSun.z * (1.25 + 0.13 * sin(crest) + 0.17 * section.y);
    vec2 ring = uSun.xy + vec2(cos(orbit), sin(orbit)) * distance;
    p.xy = mix(p.xy, ring * (1.0 - p.z / 1.65) / vec2(uSpan, 1.0), wrap);
  }
  return p;
}

vec2 disturbance(vec3 p) {
  vec2 stretch = vec2(uSpan, 1.0) * uZoom / (1.0 - p.z / 1.65);
  vec2 screen = p.xy * stretch;
  vec2 d = screen - uPointer.xy;
  float r = length(d);
  vec2 n = d / max(0.001, r);
  float evade = (1.0 - smoothstep(0.0, 0.19, r)) * uPointer.z;
  vec2 orbit = vec2(-n.y, n.x) * 0.25 + n * (0.115 - r);
  vec2 shift = mix(n * (0.19 * evade), orbit * (1.0 - smoothstep(0.23, 0.52, r)), uPointer.w);
  if (uPulse.z < 1.45) {
    vec2 delta = screen - uPulse.xy;
    float distanceToWave = length(delta) - uPulse.z * 0.63;
    float wave = 1.0 - smoothstep(0.0, 0.175, abs(distanceToWave));
    shift += delta / max(0.001, length(delta)) * (0.38 * wave * (1.0 - uPulse.z / 1.45));
  }
  return shift / stretch;
}
`,_=`uniform float uDelta;

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  vec4 p = texture2D(positions, uv);
  vec3 nextP = p.w == 0.0 ? flight(uv, uTime) : p.xyz + texture2D(velocities, uv).xyz * uDelta;
  gl_FragColor = vec4(nextP, 1.0);
}
`,v=`uniform float uDelta, uFlock;

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  vec3 guide = flight(uv, uTime);
  vec3 flow = (flight(uv, uTime + 0.02) - guide) * 50.0;
  vec4 state = texture2D(positions, uv);
  if (state.w == 0.0) {
    gl_FragColor = vec4(flow, 0.0);
    return;
  }
  vec3 p = state.xyz;
  vec4 v = texture2D(velocities, uv);
  vec3 separation = vec3(0.0), cohesion = vec3(0.0), alignment = vec3(0.0);
  float weight = 0.0;

  // Sample a window along the flight order and a sparse set of birds
  // elsewhere in the flock to catch two wings of the flock crossing.
  float id = floor(gl_FragCoord.x) + floor(gl_FragCoord.y) * SIDE;
  for (int i = 0; i < 80; i++) {
    float offset = i < 64 ? float(i - 32) : float(i - 63) * 61.0;
    float index = mod(id + offset, SIDE * SIDE);
    vec2 other = (vec2(mod(index, SIDE), floor(index / SIDE)) + 0.5) / SIDE;
    vec3 diff = texture2D(positions, other).xyz - p;
    float r2 = dot(diff, diff);
    if (r2 < 0.0000001 || r2 > 0.0121) continue;
    float w = 1.0 - r2 / 0.0121;
    separation -= diff * max(0.0, 1.0 - r2 / 0.00085);
    alignment += (texture2D(velocities, other).xyz - v.xyz) * w;
    cohesion += diff * w;
    weight += w;
  }

  vec3 steering = (alignment * 0.52 + cohesion * 1.9) / max(weight, 1.0) + separation * 4.6;
  vec3 desired = flow + (guide - p) * 2.7 + steering * uFlock;
  desired.xy += 4.5 * disturbance(p);
  vec3 nextV = mix(v.xyz, desired, 1.0 - exp(-uDelta * 6.8));
  nextV *= min(1.0, 1.05 / max(0.001, length(nextV)));
  float turn = (v.x * nextV.z - v.z * nextV.x) / max(0.001, uDelta * length(v.xyz));
  float bank = mix(v.w, clamp(2.4 * turn, -0.95, 0.95), 1.0 - exp(-uDelta * 5.0));
  gl_FragColor = vec4(nextV, bank);
}
`,y=`attribute vec2 aAgent;
attribute vec4 aSeed;
uniform float uSize, uAspect;
#ifdef TRAIL
varying vec3 vTrail;
#endif
varying vec3 vColor;

#ifdef SIMULATED
uniform sampler2D uPositions, uVelocities;
#endif

void main() {
  vec3 p, velocity;
  float bank;
#ifdef SIMULATED
  p = texture2D(uPositions, aAgent).xyz;
  vec4 motion = texture2D(uVelocities, aAgent);
  velocity = motion.xyz;
  bank = motion.w;
#else
  p = flight(aAgent, uTime);
  velocity = (flight(aAgent, uTime + 0.02) - p) * 50.0;
  bank = -0.5 * sin(uTime * 0.43 + aAgent.y * 3.0);
  p.xy += disturbance(p);
#endif

  // Followers occupy a soft volume around their agent. Different frequencies
  // keep nearby birds from moving as one rigid cluster.
  float seed = 6.283185 * aSeed.x;
  float drift = seed + uTime * (0.6 + aSeed.y * 0.36);
  vec3 offset = vec3(cos(drift), sin(drift + 0.7 * seed), sin(drift * 1.53));
  p += (aSeed.yzw + offset * 0.34) * vec3(0.048, 0.028, 0.072) * uSpread;
  velocity += vec3(-sin(drift), cos(drift + 0.7 * seed), cos(drift * 1.53)) * 0.022;
  p.x *= uSpan;
  velocity.x *= uSpan;

  // A few stragglers fly between the camera and the main flock. Project
  // their crossing in the focal plane so the shot works on narrow screens.
  float nearBird = smoothstep(0.996, 1.0, aSeed.x);
  float nearScale = 1.0;
  if (nearBird > 0.0) {
    float crossing = fract(uTime * (0.066 + 0.021 * aSeed.z) + aSeed.w);
    float h = 0.035 + aSeed.y * 0.222 + 0.08 * sin(crossing * 5.2 + drift);
    // Start and finish off-screen even when zoomed out on an ultrawide display.
    vec3 passing = vec3((crossing - 0.5) * (1.34 * uAspect + 0.14), h, 0.0);
    passing.z = 0.58 + 0.68 * nearBird;
    passing.xy *= 1.0 - passing.z / 1.65;
    p = passing;
    vec2 dodge = disturbance(vec3(p.x / uSpan, p.yz));
    p.xy += dodge * vec2(uSpan, 1.0) * 0.42;
    velocity = vec3(0.24, 0.06 * cos(crossing * 5.2 + drift), 0.17 * sin(drift)) + vec3(dodge, 0.0);
    bank = 0.55 * sin(drift);
    nearScale = 1.24;
  }

#ifdef TRAIL
  // Project the velocity into the image plane and curve the wake with the
  // bank. Its tapered edge is evaluated per fragment.
  float age = position.x;
  vec3 trail = p - velocity * age * (0.09 + 0.055 * aSeed.z);
  vec2 normal2D = normalize(vec2(-velocity.y, velocity.x) + 0.00001);
  float curve = age * age * bank * 0.007;
  trail.xy += normal2D * (curve + position.y * uSize * (0.53 - age * 0.35));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(trail, 1.0);
  float r = length(p.xy * uZoom / (1.0 - p.z / 1.65) - uSun.xy);
  vTrail = vec3(position.xy, smoothstep(0.85, 1.25, r / uSun.z));
  vColor = vec3(0.16, 0.82, 0.95) * (0.85 + 0.35 * sin(drift));
#else
  vec3 dir = normalize(velocity + vec3(0.0001, 0.0, 0.0));
  vec3 lateral = normalize(vec3(dir.z, 0.0, -dir.x) + vec3(0.00001, 0.0, 0.0));
  vec3 up = cross(dir, lateral);
  float tilt = bank + sin(drift * 1.31) * 0.31 + aSeed.z * 0.42;
  vec3 right = lateral * cos(tilt) + up * sin(tilt);
  up = cross(dir, right);

  // The wrist follows the shoulder with a phase lag. The outer primaries
  // sweep back on the upstroke. Short glides interrupt the wingbeat.
  float flap = uTime * (26.0 + aSeed.y * 5.0) + seed * 11.0;
  float glide = smoothstep(0.46, 0.89, sin(drift * 2.38 + seed));
  float amplitude = (1.0 - 0.92 * glide) * (0.73 + 0.2 * aSeed.w);
  float upper = 0.12 + amplitude * sin(flap);
  float outer = -0.15 + amplitude * sin(flap - 0.92) * 1.17;
  vec3 local = position;
  if (abs(local.x) > 0.12) {
    float arm = min(0.40, abs(local.x) - 0.09);
    float tip = max(0.0, abs(local.x) - 0.49);
    local.x = sign(local.x) * (0.09 + arm * cos(upper) + tip * cos(outer));
    local.y += arm * sin(upper) + tip * sin(outer);
    local.z -= tip * max(0.0, cos(flap)) * amplitude * 0.32;
  }
  float scale = uSize * nearScale * (1.0 + 0.23 * aSeed.z);
  vec3 world = p + (local.x * right + local.y * up + local.z * dir) * scale;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);

  vec2 solar = p.xy * uZoom / (1.0 - p.z / 1.65) - uSun.xy;
  float radius = length(solar) / uSun.z;
  float haze = smoothstep(0.33, 0.81, -p.z);
  float glint = pow(max(0.0, dot(up, normalize(vec3(-solar, 0.38)))), 12.0);
  float wing = smoothstep(0.09, 0.78, abs(position.x));
  if (uMode < 0.5) {
    vColor = mix(vec3(0.065, 0.039, 0.084), vec3(0.50, 0.24, 0.25), haze);
    vColor += (0.48 * glint * wing + 0.12 * exp(-radius)) * vec3(1.0, 0.57, 0.22);
  } else if (uMode < 1.5) {
    float rim = exp(-1.9 * abs(radius - 1.0));
    vColor = vec3(0.047, 0.038, 0.087) + haze * 0.21;
    vColor += vec3(0.96, 0.91, 0.84) * (0.07 + 0.93 * glint) * wing * rim;
  } else {
    vec3 moonlight = mix(vec3(0.11, 0.78, 0.88), vec3(0.89, 1.0, 1.0), wing * 0.87 + glint);
    vColor = mix(moonlight * (0.75 + 0.23 * sin(flap) - 0.28 * haze),
                 vec3(0.02, 0.16, 0.29), 1.0 - smoothstep(0.82, 1.12, radius));
  }
#endif
}
`,b=`varying vec2 vUv;
uniform float uTime, uAspect, uMode;
uniform vec3 uSun;

float hashSky(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float field(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hashSky(i), hashSky(i + vec2(1, 0)), f.x),
             mix(hashSky(i + vec2(0, 1)), hashSky(i + 1.0), f.x), f.y);
}

float billows(vec2 p) {
  float sum = 0.0, weight = 0.48;
  for (int i = 0; i < 6; i++) {
    sum += weight * field(p);
    p = mat2(1.72, 1.27, -1.27, 1.72) * p + 9.1;
    weight *= 0.53;
  }
  return sum;
}

// The finer octaves break up each crest into rocks and treetops.
float ridge(float x, float seed) {
  float h = 0.0, weight = 0.054;
  for (int i = 0; i < 8; i++) {
    float index = floor(x), f = fract(x);
    float n = mix(hashSky(vec2(index, seed)), hashSky(vec2(index + 1.0, seed)),
                  mix(smoothstep(0.0, 1.0, f), f, 0.76));
    h += weight * (n - 0.5);
    x = x * 2.18 + 5.3;
    weight *= 0.60;
  }
  return h;
}

vec3 hills(vec3 sky, vec2 p, vec3 mist, vec3 shadow, float px) {
  float x = vUv.x, y = vUv.y;
  float valley = abs(x - 0.61);
  float light = exp(-4.3 * abs(p.x - uSun.x));
  // Overlapping spurs approach the valley from alternating sides.
  for (int i = 0; i < 5; i++) {
    float layer = float(i);
    float z = layer * 0.25;
    float side = (i == 1 || i == 3) ? x : 1.0 - x;
    float height = 0.215 - z * 0.221 + valley * 0.073
                 + (side - 0.24) * (0.034 + z * 0.129)
                 + ridge(p.x * (6.0 - z * 3.8) + 32.7 * layer, 3.7 + layer);
    float fog = (0.72 + 0.20 * light) * (1.0 - z)
              + (0.19 - z * 0.17) * smoothstep(0.0, 0.105, height - y);
    vec3 rock = mix(shadow, mist, fog * fog);
    sky = mix(sky, rock, smoothstep(-px, px, height - y));
  }
  return sky;
}

float stars(vec2 p, float px) {
  vec2 grid = p * 35.0;
  vec2 cell = floor(grid);
  vec2 point = 0.12 + 0.76 * vec2(hashSky(cell), hashSky(cell + 17.7));
  float r = length(fract(grid) - point) / 35.0;
  float seed = hashSky(cell + 3.1);
  return smoothstep(0.58, 1.0, seed)
       * (1.0 - smoothstep(0.0, max(0.00155, px), r)) * 0.58;
}

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float px = fwidth(vUv.y);
  vec2 solar = (p - uSun.xy) / uSun.z;
  float r = length(solar);
  float disc = 1.0 - smoothstep(-px, px, (r - 1.0) * uSun.z);
  float halo = exp(-1.28 * max(0.0, r - 1.0));
  float rim = exp(-12.0 * abs(r - 1.0));

  vec3 sky, mist, shadow, litCloud, darkCloud;
  if (uMode < 0.5) {
    // Warm, low sun with a longer optical path along the lower limb.
    sky = mix(vec3(1.0, 0.65, 0.30), vec3(0.945, 0.38, 0.245),
              smoothstep(-0.31, 0.10, p.y));
    sky = mix(sky, vec3(0.215, 0.171, 0.296), smoothstep(0.015, 0.55, p.y));
    sky += halo * vec3(0.20, 0.156, 0.056) + rim * vec3(0.12, 0.061, 0.027);
    vec3 sun = mix(vec3(1.0, 0.904, 0.531), vec3(1.0, 1.0, 0.86),
                   smoothstep(-1.20, 0.54, solar.y));
    sky = mix(sky, sun - vec3(0.0, 0.025, 0.105) * pow(min(r, 1.0), 6.0), disc);
    mist = vec3(1.0, 0.505, 0.292) + halo * vec3(0.08, 0.19, 0.031);
    shadow = vec3(0.092, 0.052, 0.096);
    litCloud = vec3(1.0, 0.63, 0.36) + halo * vec3(0.0, 0.14, 0.026);
    darkCloud = vec3(0.315, 0.157, 0.244) + halo * vec3(0.46, 0.18, 0.0);
  } else if (uMode < 1.5) {
    sky = mix(vec3(0.96, 0.61, 0.434), vec3(0.083, 0.113, 0.202),
              smoothstep(-0.30, 0.49, p.y));
    // Sample around a unit circle so the fine streamers have no angular seam.
    vec2 ray = solar / max(0.0001, r);
    float wind = field(ray * 7.0 + r * 0.56) + 0.4 * field(ray * 49.0);
    float corona = exp(-max(0.0, r - 1.0) * (6.4 - wind * 3.0));
    sky += vec3(0.82, 0.795, 0.73) * (0.54 * corona + 0.29 * rim + 0.12 * halo);
    sky = mix(sky, vec3(0.065, 0.061, 0.113) + 0.09 * rim, disc);
    float bead = length(solar - vec2(-0.8, 0.6));
    sky += vec3(1.0, 0.77, 0.44) * (exp(-bead * 8.0) + exp(-bead * 50.0));
    mist = vec3(0.98, 0.61, 0.436);
    shadow = vec3(0.045, 0.045, 0.084);
    litCloud = vec3(0.87, 0.60, 0.472);
    darkCloud = vec3(0.156, 0.176, 0.28);
  } else {
    sky = mix(vec3(0.166, 0.423, 0.527), vec3(0.023, 0.027, 0.10),
              smoothstep(-0.33, 0.47, p.y));
    sky += stars(p, px) * smoothstep(-0.12, 0.36, p.y);
    sky += vec3(0.066, 0.208, 0.227) * (halo + 0.47 * rim);
    if (r < 1.05) {
      float maria = smoothstep(0.34, 0.61, billows(solar * 3.6 + 13.0));
      vec3 moon = mix(vec3(0.55, 0.78, 0.86), vec3(0.81, 0.96, 1.0), maria);
      sky = mix(sky, moon * (0.93 + 0.09 * solar.y), disc);
    }
    mist = vec3(0.171, 0.453, 0.57);
    shadow = vec3(0.016, 0.022, 0.065);
    litCloud = vec3(0.32, 0.61, 0.688);
    darkCloud = vec3(0.043, 0.078, 0.18);
  }

  // Perspective squeezes the wind-swept cloud bands near the horizon.
  vec2 q = p - vec2(uTime * 0.004, 0.0);
  float warp = field(q * vec2(2.9, 6.8) + 5.5) - 0.5;
  q.y += 0.047 * warp - 0.041 * p.x * (p.y + 0.27);
  float layer = billows(vec2(q.x * 2.9, q.y * (20.0 - 14.0 * q.y)) + 23.8);
  float high = smoothstep(0.02, 0.43, p.y);
  float cloud = smoothstep(0.52, 0.72, layer + 0.05 * high);
  float shade = smoothstep(0.56, 0.82, layer + 0.062 * high);
  vec3 cloudColor = mix(litCloud, darkCloud, shade);
  float veil = 0.36 + 0.27 * high - 0.27 * disc;
  sky = mix(sky, cloudColor, cloud * veil);
  float cirrus = field(vec2(q.x * 9.0, q.y * 153.0) + 0.92 * layer);
  sky += (cirrus - 0.5) * cloud * vec3(0.09, 0.07, 0.05);

  if (p.y < -0.13) sky = hills(sky, p, mist, shadow, px);
  vec2 edge = abs(vUv - 0.5) * 2.0;
  float vignette = dot(edge * edge, edge * edge);
  sky *= 1.0 - 0.138 * vignette - 0.28 * smoothstep(0.79, 1.0, vUv.y);
  sky += (hashSky(gl_FragCoord.xy) - 0.5) * 0.023;
  gl_FragColor = vec4(sky, 1.0);
}
`;function x(t,n){let i=new e,a=[0,.045,.62,0,.12,.32,0,-.037,.31,-.075,.034,.32,.075,.034,.32,0,.096,.085,0,-.107,.085,-.108,0,.08,.108,0,.08,0,.007,-.385,-.105,.01,-.58,.105,.01,-.58],s=[0,1,3,0,3,2,0,2,4,0,4,1,1,3,7,1,7,5,1,5,8,1,8,4,2,7,3,2,6,7,2,8,6,2,4,8,5,7,9,5,9,8,6,9,7,6,8,9,7,10,9,8,9,11,9,10,11];for(let e of[-1,1]){let t=a.length/3;a.push(.055*e,.01,.23,.058*e,0,-.2,.49*e,.038,.155,.49*e,.018,-.19,.81*e,.01,-.012,.78*e,0,-.22,1*e,0,-.22),s.push(t,t+1,t+2,t+1,t+3,t+2,t+2,t+3,t+4,t+3,t+5,t+4,t+4,t+5,t+6)}i.setAttribute(`position`,new o(a,3)),i.setIndex(s);let c=t*t*n,l=new Float32Array(c*2),u=new Float32Array(c*4),d=311,f=()=>(d=Math.imul(1664525,d)+1013904223>>>0,d/4294967296);for(let e=0;e<c;e++){let n=e%(t*t);l[2*e]=(n%t+.5)/t,l[2*e+1]=(Math.floor(n/t)+.5)/t,u[4*e]=f();for(let t=1;t<4;t++)u[4*e+t]=f()+f()-1}return i.setAttribute(`aAgent`,new r(l,2)),i.setAttribute(`aSeed`,new r(u,4)),i.instanceCount=c,i}function S(n){let r=new e,i=[],a=[];for(let e=0;e<=4;e++){i.push(e/4,-1,0,e/4,1,0);let t=e*2;e&&a.push(t-2,t-1,t,t-1,t+1,t)}r.setIndex(a),r.setAttribute(`position`,new o(i,3)),r.setAttribute(`aAgent`,n.geometry.attributes.aAgent),r.setAttribute(`aSeed`,n.geometry.attributes.aSeed),r.instanceCount=Math.floor(n.geometry.instanceCount/3);let s=new t(r,new u({uniforms:n.material.uniforms,defines:{...n.material.defines,TRAIL:!0},vertexShader:n.material.vertexShader,fragmentShader:`
      varying vec3 vTrail, vColor;
      void main() {
        float core = 1.0 - abs(vTrail.y);
        float light = core * core * pow(1.0 - vTrail.x, 2.0);
        gl_FragColor = vec4(vColor, 0.39 * light * vTrail.z);
      }
    `,side:2,transparent:!0,blending:2,depthWrite:!1}));return s.frustumCulled=!1,s.visible=!1,s}function C(e,t,n){let r=new h(t,t,e),i=r.addVariable(`positions`,g+_,r.createTexture()),a=r.addVariable(`velocities`,g+v,r.createTexture());for(let e of[i,a])r.setVariableDependencies(e,[i,a]),e.material.defines.SIDE=t.toFixed(1),Object.assign(e.material.uniforms,n);return r.init()?(r.dispose(),null):()=>{r.compute(),n.uPositions.value=r.getCurrentRenderTarget(i).texture,n.uVelocities.value=r.getCurrentRenderTarget(a).texture}}function w({renderer:e,preview:r=!1,aspect:a,mobile:o=!1}){let c=r?16:o?24:32,l=r?8:o?7:10,f={uTime:{value:0},uDelta:{value:0},uMode:{value:0},uFlock:{value:1},uSpread:{value:1},uBend:{value:1},uZoom:{value:1},uSize:{value:r?.0105:o?.0052:.0058},uAspect:{value:a},uSpan:{value:1},uSun:{value:new s},uPointer:{value:new d(0,0,0,0)},uPulse:{value:new s(0,0,10)},uPositions:{value:null},uVelocities:{value:null}},p=!r&&e.extensions.has(`EXT_color_buffer_float`)?C(e,c,f):null,m=new t(new i(2,2),new u({uniforms:f,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:b}));m.frustumCulled=!1,m.renderOrder=-1;let h=new t(x(c,l),new u({uniforms:f,defines:{SIDE:c.toFixed(1),SIMULATED:!!p},side:2,vertexShader:g+y,fragmentShader:`varying vec3 vColor; void main() { gl_FragColor = vec4(vColor, 1.0); }`}));h.frustumCulled=!1;let _=[m,h],v=r?null:S(h);v&&_.push(v);function w(e){f.uAspect.value=e,f.uSpan.value=n.clamp(e/1.64,.3,1.22),f.uSun.value.set(.16*e,-.03,Math.min(.182,.24*e))}w(a);let T=window.matchMedia(`(prefers-reduced-motion: reduce)`);function E(e,t){r&&T.matches||(f.uTime.value+=t,f.uDelta.value=t,f.uPulse.value.z+=t,v&&(v.visible=f.uMode.value===2),p?.())}return{camera:{fov:n.radToDeg(2*Math.atan(.5/1.65)),target:[0,0,0]},objects:_,background:1511201,uniforms:f,resize:w,update:E,simulated:!!p}}export{w as t};