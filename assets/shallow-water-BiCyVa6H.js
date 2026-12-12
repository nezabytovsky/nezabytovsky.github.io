import{G as e,I as t,et as n,gt as r,l as i,m as a,nt as o,rt as s,yt as c}from"./three.module-dOS8uL68.js";var l=`// Integer wave vectors keep both the surface and its light map periodic.
uniform float uPoolTile;
const float rippleScale = 1.3;
uniform float uTime;

vec2 waterSlope(vec2 p) {
  vec2 q = p * (6.2831853 / uPoolTile);
  float t = uTime;
  vec2 bend = vec2(sin(q.y - 0.18 * t) + 0.48 * sin(q.x + q.y + 0.21 * t),
                   sin(q.x - q.y + 0.17 * t) + 0.36 * cos(2.0 * q.x - 0.13 * t));
  float swell = sin(q.x - 2.0 * q.y - 0.43 * t + 1.3 * bend.x);
  float packet = smoothstep(-0.72, 0.85, swell);
  q += 0.38 * bend;

  vec2 slope = vec2(0.06, -0.07) * swell;
  slope += vec2(0.27, 0.09) * sin(dot(q, vec2(6, 2)) - 0.76 * t + bend.y);
  slope += vec2(-0.13, 0.25) * sin(dot(q, vec2(-3, 6)) - 1.05 * t + 1.6);
  slope *= mix(0.60, 1.23, packet);
  // Shorter, differently oriented ripples arrive in groups across the swell.
  // Their crests briefly split the broad folds and then fall out of focus.
  slope += vec2(0.14, -0.12) * sin(dot(q, vec2(8, -7)) + 1.22 * t + swell);
  slope += packet * vec2(0.056, 0.116) * sin(dot(q, vec2(7, 14)) - 1.53 * t - 1.2 * bend.y);
  slope += packet * vec2(-0.075, 0.027) * sin(dot(q, vec2(-17, 6)) + 1.38 * t + bend.x);
  return slope;
}
`,u=`varying vec2 vUv;
uniform vec2 uSpan;
uniform float uDepth, uCaustics;
uniform sampler2D uLightMap;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}

mat2 turn(float a) {
  return mat2(cos(a), -sin(a), sin(a), cos(a));
}

vec3 sand(vec2 p) {
  vec2 r = turn(-0.49) * p;
  float drift = noise(r * vec2(0.85, 0.62)) + 0.42 * noise(r * 1.7 + 4.0);
  float phase = r.y * 14.5 + 8.5 * drift + 0.7 * sin(r.x * 2.3 + r.y);
  // Steeper lee sides collect darker grains along the troughs.
  float ridge = sin(phase + 0.65 * sin(phase));
  float grain = noise(p * 155.0);
  float fine = 1.0 - smoothstep(0.003, 0.014, fwidth(p.x));
  float minerals = noise(p * 31.0) - 0.5;
  vec3 color = mix(vec3(0.66, 0.51, 0.32), vec3(0.99, 0.90, 0.71),
                   0.42 + 0.30 * drift + 0.26 * ridge);
  color += (0.075 * minerals + 0.085 * (grain - 0.5) * fine);

  // Sparse shell grit sits in the sand, anchored to the same refracted coordinates.
  vec2 grid = p * 6.6;
  vec2 id = floor(grid);
  float seed = hash(id + 19.8);
  vec2 local = turn(seed * 5.0) * (fract(grid) - 0.24 - 0.52 * vec2(hash(id), hash(id + 2.2)));
  float chip = length(local * vec2(0.8, 1.45));
  float edge = max(0.018, fwidth(grid.x) * 0.6);
  float mask = (1.0 - smoothstep(0.055, 0.055 + edge, chip)) * smoothstep(0.66, 0.91, seed);
  return mix(color, mix(vec3(0.43, 0.37, 0.28), vec3(0.97, 0.91, 0.76), hash(id + 9.0)), mask);
}

struct Bed {
  vec3 color;
  float height;
  float shadow;
};

float outline(vec2 q, float seed) {
  // A rounded slab with low-frequency chips along its perimeter.
  float facet = max(abs(q.x + q.y * 0.22), abs(q.y - q.x * 0.14));
  return mix(length(q), facet, 0.26) + 0.10 * (noise(q * 3.2 + seed) - 0.5)
         + 0.10 * sin(q.x * 3.6 + seed) * sin(q.y * 2.4 - seed);
}

void stone(inout Bed bed, vec2 p, vec2 center, vec2 radii, float angle,
           float peak, float seed, vec3 base) {
  mat2 rot = turn(angle);
  vec2 q = rot * (p - center) / radii;
  // Outside the shadow footprint this stone cannot affect the pixel.
  if (max(abs(q.x), abs(q.y)) > 2.3) return;
  float d = outline(q, seed);
  vec2 shadowOffset = rot * vec2(0.46, -0.37) * peak / radii;
  float silhouette = outline(q - shadowOffset, seed);
  float shadow = mix(0.54, 1.0, smoothstep(0.90, 1.17, silhouette));
  bed.shadow = min(bed.shadow, shadow);

  float edge = max(0.005, fwidth(d) * 0.65);
  float cover = 1.0 - smoothstep(1.0 - edge, 1.0 + edge, d);
  if (cover <= 0.0) return;
  float dome = pow(max(1.0 - pow(max(d, 0.0), 2.9), 0.0), 0.62);
  float planes = 0.76 + 0.09 * q.y - 0.06 * q.x + 0.16 * noise(q * 2.5 + seed);
  float strata = q.y * 9.0 + q.x * 2.2 + 1.2 * noise(q * 2.3 + seed);
  float quartz = pow(max(0.0, cos(strata + seed)), 29.0) * smoothstep(0.18, 0.60, noise(q * 3.1));
  float mottle = 0.17 * (noise(p * 9.0 + seed) - 0.5) + 0.11 * (noise(p * 46.0) - 0.5);
  vec3 rock = base + mottle + 0.20 * quartz * vec3(1.0, 0.95, 0.76);
  bed.color = mix(bed.color, rock, cover);
  bed.height = mix(bed.height, peak * dome * planes, cover);
  bed.shadow = mix(bed.shadow, 1.0, cover);
}

void main() {
  vec2 surface = (vUv - 0.5) * uSpan;
  vec2 slope = waterSlope(surface * rippleScale);
  float slopeDepth = smoothstep(-3.3, 3.8, surface.x + 0.36 * surface.y);
  float depth = uDepth * mix(0.78, 1.18, slopeDepth);
  vec2 p = surface + depth * 0.055 * slope;

  Bed bed = Bed(sand(p), 0.0, 1.0);
  stone(bed, p, vec2(-1.38, -0.30), vec2(0.58, 0.34), 0.27, 0.29, 7.7, vec3(0.59, 0.49, 0.37));
  stone(bed, p, vec2( 0.65,  1.18), vec2(0.32, 0.21),  0.34, 0.21, 2.0, vec3(0.65, 0.62, 0.54));
  stone(bed, p, vec2( 1.31,  0.50), vec2(0.78, 0.50), -0.38, 0.43, 4.2, vec3(0.51, 0.52, 0.48));

  vec3 hit = vec3(p, bed.height);
  vec3 normal = normalize(cross(dFdx(hit), dFdy(hit)));
  vec3 sun = normalize(vec3(-0.50, 0.45, 0.84));
  float diffuse = max(dot(normal, sun), 0.0);
  vec3 bottom = bed.color * (0.50 + 0.60 * diffuse) * bed.shadow;

  // The same band of focused light shifts toward the sun on a raised stone.
  float waterColumn = max(0.08, depth - bed.height);
  vec2 lookup = (p - vec2(0.2336, -0.1752) * waterColumn) * rippleScale / uPoolTile + 0.5;
  // Integrate over a small sun disc. Keep the brightest parts of intersecting
  // folds as a narrow core inside the softer band.
  vec2 texel = 1.0 / vec2(textureSize(uLightMap, 0));
  vec2 radius = max(0.9 * waterColumn * texel, 0.45 * fwidth(lookup));
  float center = texture2D(uLightMap, lookup).r;
  float halo = (texture2D(uLightMap, lookup + radius * vec2(0.92, 0.39)).r
              + texture2D(uLightMap, lookup + radius * vec2(-0.80, 0.60)).r
              + texture2D(uLightMap, lookup + radius * vec2(-0.12, -0.99)).r) / 3.0;
  float flux = mix(halo, center, 0.32);
  float band = 1.0 - exp(-2.2 * max(flux - 0.095, 0.0) * uCaustics);
  // Slight dispersion along the refracted ray is visible only at tight folds.
  vec2 spread = (vec2(0.32, -0.24) + slope) * waterColumn * texel * 1.65;
  vec3 spectralFlux = vec3(texture2D(uLightMap, lookup - spread).r, center,
                           texture2D(uLightMap, lookup + spread).r);
  vec3 core = smoothstep(vec3(0.28), vec3(0.90), mix(vec3(halo), spectralFlux, 0.55))
            * (1.0 - exp(-1.7 * uCaustics));
  float sunlit = bed.shadow * (0.30 + 0.70 * diffuse);
  bottom += sunlit * (band * vec3(0.47, 0.49, 0.44) + core * vec3(0.32, 0.26, 0.17));
  bottom *= 1.0 - 0.10 * min(1.0, uCaustics) * (1.0 - smoothstep(0.03, 0.12, flux));

  float opticalDepth = waterColumn * mix(0.38, 1.48, slopeDepth);
  vec3 transmission = exp(-opticalDepth * vec3(0.37, 0.16, 0.19));
  vec3 color = mix(vec3(0.08, 0.65, 0.77), bottom, transmission);
  vec3 waterNormal = normalize(vec3(-slope, 1.0));
  vec3 halfVector = normalize(sun + vec3(0, 0, 1));
  float glint = pow(max(dot(waterNormal, halfVector), 0.0), 250.0);
  color += 0.075 * glint * vec3(1.0, 0.97, 0.81);
  gl_FragColor = vec4(color, 1.0);
}
`;function d({width:d,height:f}){let p=new i,m=new o,h=new o,g=new c(512,512,{wrapS:n,wrapT:n,depthBuffer:!1,samples:4}),_={uTime:{value:0},uDepth:{value:1.35},uCaustics:{value:1},uPoolTile:{value:9},uSpan:{value:new r},uLightMap:{value:g.texture}},v=new t(new e(11,11,192,192),new s({uniforms:_,side:2,forceSinglePass:!0,depthTest:!1,depthWrite:!1,transparent:!0,blending:2,vertexShader:`
      ${l}
      uniform float uDepth;
      varying vec2 vSource;
      varying vec2 vLanding;
      void main() {
        vSource = position.xy;
        vec3 normal = normalize(vec3(-waterSlope(vSource), 1.0));
        vec3 ray = refract(normalize(vec3(0.32, -0.24, -1.0)), normal, 1.0 / 1.333);
        // The mean sun angle is applied at lookup, for each receiver height.
        vec2 shift = ray.xy / -ray.z - vec2(0.2336, -0.1752);
        vLanding = vSource + uDepth * rippleScale * shift;
        gl_Position = vec4(2.0 * vLanding / uPoolTile, 0.0, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vSource;
      varying vec2 vLanding;
      float area(vec2 p) {
        vec2 dx = dFdx(p), dy = dFdy(p);
        return abs(dx.x * dy.y - dx.y * dy.x);
      }
      void main() {
        float concentration = area(vSource) / max(area(vLanding), 1e-8);
        gl_FragColor = vec4(vec3(min(0.12 * concentration, 1.0)), 1.0);
      }
    `}));v.frustumCulled=!1,m.add(v);let y=new t(new e(2,2),new s({uniforms:_,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:l+`
`+u}));y.frustumCulled=!1,h.add(y);function b(e,t){let n=e/t;_.uSpan.value.set(4.8*Math.max(1,n),4.8*Math.max(1,1/n))}b(d,f);let x=1,S,C=new a;return{setSize:b,controlDefs:[{label:`Wave speed`,type:`range`,min:0,max:2,step:.05,value:x,on:e=>{x=e}},{label:`Water depth`,type:`range`,min:.8,max:1.9,step:.05,value:_.uDepth.value,on:e=>{_.uDepth.value=e}},{label:`Caustics`,type:`range`,min:0,max:2,step:.05,value:_.uCaustics.value,on:e=>{_.uCaustics.value=e}}],render(e,t){if(_.uTime.value+=(S===void 0?t:Math.min(t-S,.1))*x,S=t,_.uCaustics.value>0){let t=e.getRenderTarget(),n=e.getClearAlpha();e.getClearColor(C),e.setRenderTarget(g),e.setClearColor(0,1),e.render(m,p),e.setRenderTarget(t),e.setClearColor(C,n)}e.render(h,p)},dispose(){for(let e of[v,y])e.geometry.dispose(),e.material.dispose();g.dispose()}}}export{d as t};