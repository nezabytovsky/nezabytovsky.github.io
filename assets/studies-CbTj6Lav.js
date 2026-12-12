var e={aurora:{source:`in vec2 vUv;
out vec4 fragColor;
uniform vec2 uResolution, uPointer;
uniform float uTime, uIntensity, uRipple, uView;

float hash(float n) {
  n = fract(n * 0.1031);
  n *= n + 33.33;
  return fract(n * (n + n));
}

float hash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise1(float x) {
  float i = floor(x), f = fract(x);
  return mix(hash(vec2(i, 95.1)), hash(vec2(i + 1.0, 95.1)), smoothstep(0.0, 1.0, f));
}

float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}

float stars(vec2 p, float scale, float px) {
  vec2 grid = p * scale;
  vec2 id = floor(grid);
  vec2 offset = vec2(hash(id + 17.0), hash(id + 55.0)) - 0.5;
  vec2 d = (fract(grid) - 0.5 - offset * 0.72) / scale;
  float size = max(px * 0.57, 0.0007);
  float seed = hash(id);
  float light = smoothstep(0.76, 1.0, seed);
  light *= 0.85 + 0.15 * sin(uTime * 1.5 + offset.y * 42.0);
  return light * (exp(-dot(d,d) / (size * size))
        + 0.16 * exp(-dot(d,d) / (12.0 * size * size)));
}

// Time is also a noise coordinate. Strands grow and fade as they drift,
// and the finest two layers travel in opposite directions within each tuft.
float filaments(float x, float t) {
  float ray = x + 0.014 * noise2(vec2(16.0 * x + t * 0.62, 0.65 * t));
  float rays = 0.56 * noise2(vec2(42.0 * ray, t * 0.41 + 6.26))
             + 0.44 * noise2(vec2(123.0 * ray, t * 0.81 + 2.0));
  #ifndef PREVIEW
    // Fade subpixel strands toward their mean, especially in the ripples.
    vec2 scale = vec2(275.0, 513.0);
    vec2 detail = vec2(noise2(vec2(scale.x * ray + 1.93 * t, t * 0.98)),
                       noise2(vec2(scale.y * ray - 4.70 * t, t * 1.40)));
    detail = mix(detail, vec2(0.5), smoothstep(0.6, 1.5, scale * fwidth(ray)));
    rays = 0.66 * rays + dot(detail, vec2(0.22, 0.12));
  #endif
  return rays;
}

vec3 aurora(vec2 p) {
  float t = uTime;
  // Project onto the field lines before bending the sheet. The lake
  // samples the same field through its displaced sky coordinates.
  float tilt = 0.14 + 0.20 * noise1(t * 0.136 + 39.211);
  float x = (p.x + tilt * p.y) / (1.0 - 0.39 * p.y) - 0.53 * (uPointer.x - 0.5);
  float swell = noise2(vec2(x * 1.65 + 27.1, 0.16 * t + 1.42)) - 0.5;
  float base = 0.309 - 0.065 * x + 0.15 * (uPointer.y - 0.5) + 0.175 * swell
             + 0.067 * (noise2(vec2(5.2 * x + swell, 0.21 * t + 25.4)) - 0.5);
  x += 0.12 * (noise2(vec2(3.14 * x, 0.14 * t + 2.57)) - 0.5);
  float y = p.y - base;
  float shear = 1.73 * sin(x * 3.17 + 0.26 * t + 2.1 * swell + 1.17);
  float frequency = 7.44 + 2.05 * noise1(t * 0.12 + 11.7);
  float gust = 0.35 + 1.23 * noise1(0.14 * t + 17.42);
  float wind = 0.46 * t + 1.07 * noise1(t * 0.24 + 0.3);
  float ripple = 0.019 * (noise2(vec2(18.5 * x + 0.41 * t, 0.34 * t)) - 0.5);

  float flow = x - 0.021 * t + 0.132 * noise2(vec2(x * 2.45, t * 0.24));
  float surge = noise2(vec2(3.2 * x - t * 0.54, 0.21 * t + 81.14));
  float groups = noise2(vec2(8.7 * flow, 0.31 * t + 17.83));
  float energy = smoothstep(0.21, 0.80, 0.68 * surge + 0.32 * groups);
  float rays = filaments(flow, t);
  float stretch = 0.34 + 0.40 * groups + 0.45 * energy + 0.45 * rays;
  float power = (0.42 + 1.12 * energy) * (0.3 + 2.01 * rays * rays);
  vec3 core = mix(vec3(0.12, 1.42, 1.31), vec3(0.31, 1.92, 0.60), energy);
  vec3 crown = mix(vec3(1.28, 0.41, 2.83), vec3(2.42, 0.35, 2.45), smoothstep(0.25, 0.76, groups));

  // Follow a projected line through the folds. Each crossing of the sheet
  // emits its own band, so folds can split, overlap and disappear smoothly.
  #ifdef PREVIEW
    const int STEPS = 10;
  #else
    const int STEPS = 14;
  #endif
  const float stepSize = 0.32 / float(STEPS);
  float distanceToSheet = -0.16;
  float coverage = 0.0;
  vec3 light = vec3(0.0);
  for (int i = 1; i <= STEPS; i++) {
    float depth = float(i) * stepSize - 0.16;
    float s = x + depth * shear;
    float lift = 1.24 * sin(4.15 * s + 0.25 * t) + 0.90 * sin(2.72 * s - 0.193 * t);
    float previous = distanceToSheet;
    distanceToSheet = depth + ripple + 0.088 * sin(s * frequency - wind + lift + 0.53 * swell)
                    + 0.022 * sin(19.2 * s + gust * lift + 0.48 * t);
    float w = abs(smoothstep(-0.032, 0.032, distanceToSheet) - smoothstep(-0.032, 0.032, previous));
    if (w == 0.0) continue;
    coverage += w;

    // Interpolate the crossing inside the step. Near tangencies ease back
    // toward its midpoint to keep the lower edge stable.
    float delta = distanceToSheet - previous;
    float offset = 0.5 + 0.5 * (distanceToSheet + previous) * delta / (0.0004 + delta * delta);
    float crossing = depth - stepSize * clamp(offset, 0.0, 1.0);
    float arc = x + shear * crossing;
    float wave = smoothstep(0.34, 0.94, noise1(4.31 * arc + 0.82 * t + 2.36));
    float h = y - crossing;
    float z = max(h, 0.0) / (stretch * (0.83 + 0.39 * wave));
    float body = smoothstep(-0.012, 0.025, h) * exp(-13.0 * z);
    float tail = smoothstep(0.036, 0.2, z) * exp(-8.1 * z);
    vec3 beam = (core * body + crown * tail) * power;
    beam += vec3(0.066, 0.43, 0.27) * (0.32 + energy) * exp(-29.0 * abs(h));
    beam += vec3(0.019, 0.125, 0.09) * (0.43 + surge) * exp(-8.0 * abs(h));
    light += w * beam * (0.69 + 0.87 * wave);
  }
  light *= inversesqrt(max(1.0, coverage));
  float veil = y + 0.03 - 0.12 * (noise2(vec2(x * 2.7 + 4.7, t * 0.1)) - 0.5);
  light += vec3(0.024, 0.205, 0.14) * exp(-10.0 * abs(veil)) * (0.58 + 0.77 * groups);
  return light * uIntensity;
}

// Piecewise linear noise keeps the summits angular.
float rock(float x) {
  return mix(hash(floor(x)), hash(floor(x) + 1.0), fract(x)) - 0.5;
}

float ridge(float x) {
  return rock(x) + 0.54 * rock(2.4 * x) + 0.28 * rock(5.3 * x)
       + 0.13 * rock(12.1 * x) + 0.06 * rock(25.1 * x) + 0.03 * rock(57.0 * x);
}

vec3 fjord(vec2 p, vec3 sky, float px) {
  float x = p.x;
  float y = p.y;
  float edge = smoothstep(0.07, 0.88, abs(x - 0.06));
  float distant = 0.066 + 0.045 * edge + 0.068 * ridge(11.0 * x + 35.0);
  vec3 mist = vec3(0.086, 0.19, 0.26) + vec3(0.09,0.11,0.15) * exp(-20.0 * y);
  vec3 col = mix(sky, mist, smoothstep(-px, px, distant - y));

  float peak = max(0.214 - 0.63 * abs(x - 0.49), 0.159 - 0.51 * abs(x + 0.39));
  float height = max(peak, 0.022 + 0.132 * edge) + 0.049 * ridge(x * 16.0 + 8.0);
  if (y < height + px) {
    float depth = height - y;
    float vein = x - 0.57 * depth + 0.009 * (noise2(p * 79.0) - 0.5);
    float snow = ridge(vein * 31.0) - depth * 4.1 + 0.36 * (y - 0.09);
    vec3 stone = vec3(0.022, 0.057, 0.115) + vec3(0.037, 0.083, 0.11) * exp(-32.0 * y);
    stone += vec3(0.16, 0.32, 0.36) * smoothstep(-0.13, 0.47, snow) * smoothstep(0.042,0.15,y);
    col = mix(col, stone, smoothstep(-px, px, depth));
  }
  float nearBank = (abs(x - 0.13) - 0.14) * 0.13 + 0.014 * ridge(x * 13.0 - 9.0);
  float pine = x * 142.0;
  nearBank += (0.004 + 0.013 * hash(floor(pine))) * (1.0 - abs(2.0 * fract(pine) - 1.0));
  col = mix(col, vec3(0.009,0.024,0.051), smoothstep(-px, px, nearBank - y));
  if (y < 0.05) {
    float cell = 83.0 * x;
    float id = floor(cell);
    vec2 d = vec2((fract(cell) - 0.24 - 0.52 * hash(id)) / 83.0, y - 0.006 - 0.01 * hash(id+78.0));
    float r = length(d);
    float windows = exp(-r * r / max(0.000002, 0.27 * px * px)) * 1.7 + 0.32 * exp(-190.0 * r);
    float town = smoothstep(0.33,0.48,x) * (1.0 - smoothstep(0.51,0.64,x));
    town += 0.72 * smoothstep(-0.37,-0.28,x) * (1.0 - smoothstep(-0.28,-0.19,x));
    col += vec3(1.0,0.54,0.2) * town * (windows * hash(id+18.0) + 0.10 * exp(-110.0 * abs(y-0.01)));
  }
  return col;
}

void main() {
  float px = 1.0 / uResolution.y;
  float aspect = uResolution.x * px;
  float span = clamp(aspect, 1.04, 2.45);
  bool skyOnly = uView == 1.0;
  vec2 p = (vUv - vec2(0.5, 0.335)) * vec2(span, 1.0);
  if (skyOnly) p = vec2(p.x * 0.86, 0.04 + 0.66 * vUv.y);
  float depth = max(-p.y, 0.0);
  float slope = 0.0;
  if (depth > 0.0) {
    // Sample the same sky through ripples. Their apparent wavelength and
    // amplitude grow toward the viewer.
    vec2 q = vec2(p.x * 17.0, 21.0 * log(0.05 + depth));
    slope = noise2(q + vec2(0.42, 0.69) * uTime) - 0.5;
    slope += 0.56 * (noise2(q * 2.27 - vec2(0.38, 0.55) * uTime) - 0.5);
    slope += 0.25 * (noise2(q * 5.13 + vec2(1.9, 0.2) * uTime) - 0.5);
    p.y = depth * (1.0 + 0.56 * depth + slope * uRipple * 0.54);
    p.x += 0.07 * depth * slope * uRipple;
  }
  vec3 sky = vec3(0.012, 0.027, 0.097);
  sky += vec3(0.045, 0.22, 0.26) * exp(-3.3 * p.y);
  sky += vec3(0.41, 0.41, 0.42) * exp(-13.0 * p.y);
  vec2 field = skyOnly ? vUv * vec2(aspect, 1.0) : p * vec2(aspect / span, 1.0);
  sky += vec3(0.75,0.89,1.0) * (stars(field, 26.0, px) + 0.36 * stars(field, 58.0, px))
       * smoothstep(0.06, 0.32, p.y) * (depth > 0.0 ? 0.22 : 0.89);
  if (uView != 2.0) sky += aurora(p);
  vec3 col = !skyOnly && p.y < 0.30 ? fjord(p, sky, px) : sky;
  if (depth > 0.0) {
    col *= vec3(0.57, 0.75, 0.84) * (0.91 - 0.70 * depth) * (1.0 + 0.36 * slope * uRipple);
    col += vec3(0.007, 0.017, 0.027);
  }
  col *= 1.0 - 0.74 * dot(vUv - 0.5, vUv - 0.5);
  col = 1.0 - exp(-1.28 * col);
  col += (hash(gl_FragCoord.xy) - 0.5) / 190.0;
  fragColor = vec4(col, 1.0);
}
`,views:[`Final`,`Sky`,`Landscape`],parameters:{Intensity:[.2,2],Ripple:[0,2]}},prism:{source:`in vec2 vUv;
out vec4 fragColor;
uniform vec2 uResolution, uPointer;
uniform float uTime, uTwist, uDispersion, uView;

#ifdef PREVIEW
const int STEPS = 49;
const int INSIDE = 13;
#else
const int STEPS = 80;
const int INSIDE = 23;
#endif

mat2 rotate(float a) {
  float s = sin(a), c = cos(a);
  return mat2(c, s, -s, c);
}

// A (2,3) torus knot projected from a 3-sphere. Raising the radial
// direction to the third power gives both branches without atan().
vec2 complexMul(vec2 a, vec2 b) {
  return mat2(a, -a.y, a.x)*b;
}

mat2 flow, flutes;
vec2 pulse;
float field(vec3 p) {
  float r = length(p.xy);
  vec2 dir = p.xy/max(r,.0001);
  vec2 d2 = complexMul(dir,dir);
  vec2 d3 = complexMul(d2,dir);
  vec2 axis = flow*d3;
  // Half-angle of the meridian, then fold the two opposing strands.
  vec2 halfDir = normalize(axis.x > 0.
    ? vec2(1.+axis.x,axis.y) : vec2(axis.y,1.-axis.x));
  vec2 meridian = vec2((dot(p,p) - .81)/1.8, p.z);
  vec2 q = meridian * mat2(halfDir,-halfDir.y,halfDir.x);
  q *= q.x < 0. ? -1. : 1.;
  q = vec2(q.x-.71*r, q.y*.755)*.815;
  float radius = (.258 + .028*dot(d3,pulse))*(.64+.50*r);
  vec2 f = flutes*complexMul(d2,q);
  float flute = 4.*f.x*f.y*(f.x*f.x - f.y*f.y);
  return length(q) - radius + uTwist*.008*flute / (.0008 + dot(q,q)*dot(q,q));
}

vec3 normalAt(vec3 p) {
  vec2 e = vec2(.0012, 0.);
  return normalize(vec3(
    field(p + e.xyy) - field(p - e.xyy),
    field(p + e.yxy) - field(p - e.yxy),
    field(p + e.yyx) - field(p - e.yyx)
  ));
}

float strip(float x, float width, float feather) {
  return 1. - smoothstep(width, width + feather, abs(x));
}

// Virtual photographic studio. A pair of warm/cool softboxes, a slit
// light and narrow white cards give the glass something to refract.
vec3 studio(vec3 d, vec3 p) {
  d = normalize(d + .18*p);
  float k = d.y - .28*d.x;
  vec3 c = vec3(.006,.009,.023);
  c += vec3(.17,.28,.62) * smoothstep(.08,.98,k);
  c += vec3(1.45,.46,.12) * strip(k + .56,.032,.24) * smoothstep(-.4,.62,d.x);
  c += vec3(1.5,.20,.63) * strip(k + .49,.015,.065) * smoothstep(.4,.99,d.z);
  c += vec3(.08,.68,1.3) * strip(d.x + .68*d.y + .69,.04,.14);
  c += vec3(.37,.11,1.35) * strip(k + .3,.03,.24) * smoothstep(.3,1.,-d.z);
  c += vec3(3.2,3.8,4.) * strip(k - .66,.034,.045) * smoothstep(-.63,.18,d.z);
  c += vec3(2.1,1.9,1.8) * strip(d.x - .80 + .16*d.z,.022,.034);
  c += vec3(2.25,2.4,2.65) * strip(k + .8,.013,.024);
  return c;
}

float fresnel(vec3 d, vec3 n) {
  return .055 + .945*pow(clamp(1. - abs(dot(d,n)),0.,1.),5.);
}

// Travel from the entry point along the green ray. Use the resulting exit
// tangent plane for all three wavelengths to keep the second march cheap.
vec3 glass(vec3 p, vec3 d, mat3 view, float eps) {
  vec3 n = normalAt(p);
  if (uView == 1.) return .5 + .5*(view*n);
  float F = fresnel(d,n);
  vec3 reflection = studio(view * reflect(d,n),view*p);
  if (uView > 1.5) return reflection;
  vec3 ray = refract(d,n,1./1.48);
  float t = .012;
  for (int i=0; i<INSIDE; ++i) {
    float h = -field(p + t*ray);
    if (h < eps || t>2.) break;
    t += h*mix(.85,.53,smoothstep(.5,1.95,length((p+ray*t).xy)));
  }
  vec3 exitP = p + ray*t;
  vec3 exitN = normalAt(exitP);
  vec3 bounce = reflect(ray,exitN);
  vec3 internal = studio(view*bounce, view*exitP);
  vec3 split = vec3(1.48) + vec3(-.043,0.,.062)*uDispersion;
  vec3 transmission;
  for (int j=0; j<3; ++j) {
    vec3 incoming = refract(d,n,1./split[j]);
    vec3 outgoing = refract(incoming,-exitN,split[j]);
    float weight = smoothstep(0.,.32,dot(outgoing,exitN)) * (1.-fresnel(incoming,exitN));
    transmission[j] = mix(internal[j],studio(view*outgoing,view*exitP)[j],weight);
  }
  transmission *= exp(-t*vec3(.69,.46,.32));
  vec3 light = mix(transmission,reflection,F);
  light += reflection*(.18 + .17*F);
  light += vec3(.06,.095,.2)*F;
  // A little falloff between overlapping strands makes the weave legible.
  float occlusion = clamp(field(p+n*.32)/.32,0.,1.);
  return light * (.54 + .46*occlusion) * (1. + .24*(view*p).z);
}

void main() {
  vec2 st = (vUv-.5) * uResolution/min(uResolution.x,uResolution.y);
#ifdef PREVIEW
  // Leave the caption clear without changing the camera for the full scene.
  st = (st - vec2(0., .078)) * 1.14;
#endif
  flow = rotate(.56*sin(.47*uTime) + .75*(uTwist-1.));
  flutes = rotate(.36*uTime);
  pulse = vec2(cos(.74*uTime),sin(.74*uTime));
  vec2 pointer = uPointer - .5;
  mat3 basis = mat3(1.);
  mat2 pitch = rotate(-.21 + .25*sin(.41*uTime) - 1.75*pointer.y);
  mat2 yaw = rotate(.36*cos(.34*uTime) + 2.45*pointer.x);
  mat2 roll = rotate(-1.32 + .14*uTime);
  for(int j=0;j<3;j++){
    basis[j].yz = pitch*basis[j].yz;
    basis[j].xz = yaw*basis[j].xz;
    basis[j].xy = roll*basis[j].xy;
  }
  vec3 ro = basis*vec3(0.,0.,6.8);
  vec3 rd = basis*normalize(vec3(st,-1.28));
  float b = dot(ro,rd);
  // Clip the march to a bounding sphere around the outermost strand.
  float disc = b*b-dot(ro,ro)+5.15;
  float eps = 1.2/min(uResolution.x,uResolution.y);
  vec3 color = vec3(.0017,.002,.006);
  color += vec3(.008,.003,.022)*exp(-4.3*dot(st,st));
  vec2 spot = st + vec2(.32,-.27);
  color += vec3(.004,.012,.026)*exp(-9.*dot(spot,spot));

  if (disc>0.) {
    float t = -b - sqrt(disc);
    float farT = -b + sqrt(disc);
    for(int i=0;i<STEPS;i++){
      vec3 p = ro + rd*t;
      float h = field(p);
      if(h < eps){
        color = glass(p,rd,transpose(basis),eps*.45);
        break;
      }
      t += h*mix(.78,.48,smoothstep(.5,1.95,length(p.xy)));
      if(t>farT) break;
    }
  }

  if (uView == 1.) {
    fragColor = vec4(color,1.);
    return;
  }
  color = (color*(2.51*color+.03))/(color*(2.43*color+.59)+.14);
  float dither = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
  fragColor = vec4(pow(color,vec3(.4545))+(dither-.5)/255.,1.);
}
`,views:[`Final`,`Normals`,`Reflection`],parameters:{Dispersion:[0,2],Twist:[0,2]}},koi:{source:`in vec2 vUv;
out vec4 fragColor;
uniform vec2 uResolution;
uniform vec4 uImpacts[6], uTrail[14];
uniform float uTime, uRipple, uInk, uView;

const vec3 ivory = vec3(1.0, 0.966, 0.841);
const vec3 sumi = vec3(0.055, 0.111, 0.137);
const vec3 gold = vec3(1.0, 0.788, 0.384);
const float tau = 6.2831853;
float pixel;

float hash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float wash(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1,0)), f.x),
             mix(hash(i + vec2(0,1)), hash(i + 1.0), f.x), f.y);
}

float fill(float d, float aa) {
  return 1.0 - smoothstep(-aa, aa, d);
}

mat2 rotate(float a) {
  float c = cos(a), s = sin(a);
  return mat2(c, s, -s, c);
}

// The gallery demonstrates a tap without any pointer input.
vec4 impact(int i) {
#ifdef PREVIEW
  float t = uTime + .28;
  float cycle = floor(t / 4.7);
  vec2 spot = vec2(.5 + .18*sin(cycle*2.7), .59 + .07*sin(cycle*4.1));
  return vec4(spot, mod(t,4.7), i == 0 ? .9 : 0.);
#else
  return uImpacts[i];
#endif
}

// Accumulate slopes before shading. Opposite waves can cancel one another,
// while intersecting fronts can form a much brighter, sharper crest.
struct Surface {
  vec2 slope;
  float froth;
  float glass;
  float sparkle;
};

// Each angular sector launches one bead. Different scales break up the
// crown, then leave little capillary wakes where the beads fall back in.
void scatter(inout Surface s, vec2 d, float age, float seed, float count, float size) {
  float angle = atan(d.y, d.x + .000001);
  float sector = angle * count / tau + seed;
  float id = mod(floor(sector),count);
  float a = hash(vec2(id,seed));
  float b = hash(vec2(id+3.1,seed+7.7));
  float theta = (floor(sector) + .25 + .5*b - seed)*tau/count;
  vec2 dir = vec2(cos(theta),sin(theta));
  float flight = .23 + .27*a;
  float t = clamp(age / flight,0.,1.);
  float spread = .098 + .14*b + .04*smoothstep(.002,.006,size);
  float height = 4.*t*(1.-t);
  vec2 q = d - dir * (spread*t + .039*height);
  float dist = length(q);
  if (age < flight) {
    float r = size*(.47 + .66*a) * smoothstep(0.,.13,t);
    vec2 local = vec2(dot(q,dir),dot(q,vec2(-dir.y,dir.x)));
    local.x /= 1. + 1.65*(1.-t)*(1.-t);
    float bead = fill(length(local) - r,pixel) * smoothstep(.015,.14,t);
    s.glass += bead;
    float glint = fill(length(q - vec2(-.37,.36)*r) - r*.48, pixel);
    s.sparkle += bead*(.28 + .51*height + .65*glint);
    // A smaller bead trailing the tip gives the spray a tapered profile.
    vec2 small = q + dir * (.011 + .016*b)*height;
    s.sparkle += .79*height*fill(length(small)-.36*r,pixel);
  } else {
    float fall = age - flight;
    float ring = dist - .082*fall;
    float edge = min(fract(sector),1.-fract(sector));
    float rim = exp(-19300.*ring*ring) * (1.-smoothstep(.0,.30,fall)) * smoothstep(.0,.22,edge);
    s.slope += q/max(dist,.001) * (.44*rim*sin(300.*ring));
    s.froth += .64*rim*fill(abs(ring)-.001,pixel) *
               (.54+.46*dot(q/max(dist,.001),vec2(-.8,.6)));
  }
}

void splash(inout Surface s, vec2 d, vec4 hit, vec2 noise) {
  float t = hit.z;
  float r = length(d);
  float front = .018 + .49*t;
  if (r > max(.31,front+.23) || r < front*.54 - .17) return;
  vec2 dir = d/max(.001,r);
  float seed = hash(hit.xy + .76)*9.;
  float rough = noise.x + .42*noise.y;
  // A fast, smooth leading swell leaves a slower train of fine ripples.
  float x = r - front + (.017 + .028*r)*rough;
  float width = .042 + .075*t;
  float phase = x*(83. - 80.*x);
  float wave = exp(-x*x/(width*width)) * sin(phase);
  float secondary = r - front*.69 + .036*rough;
  wave += .41*cos(137.*secondary + noise.y*2.)*exp(-364.*secondary*secondary);
  float envelope = hit.w * exp(-1.46*t) * (1. - smoothstep(1.7,2.4,t));
  s.slope += (dir + .4*noise)*wave*envelope*1.52;
  s.froth += .52*envelope*smoothstep(.72,1.18,wave + .4*noise.y);

  if (t > .84 || r > .31) return;
  // The cavity closes and sends up a smaller return jet. Break the crest
  // with a drifting noise field instead of a repeating angular pattern.
  d = rotate(2.4*sin(3.1*(uTime-t))) * d;
  float a = atan(d.y,d.x+.000001);
  float lip = wash(dir*5.8 + seed + t*1.6);
  float fingers = sin(7.*a+seed + 1.8*sin(4.*a+seed))*.08 + .33*(lip-.5);
  float crown = r - (.017+.22*t)*(1.+fingers+.42*rough);
  float edge = exp(-crown*crown*5100.) * (1.-smoothstep(.07,.46,t));
  s.froth += edge*(.34+noise.y+.46*lip) + edge*fill(abs(crown)-.002,pixel);
  s.slope += dir*edge*(1.+rough);
  float returnWave = r - .34*(t-.135) + .008*noise.x;
  float jet = exp(-3600.*returnWave*returnWave)*(1.-smoothstep(.17,.56,t));
  s.slope += dir * jet * sin(returnWave*137.)*.87;
  s.sparkle += .58*jet*fill(r-.008,pixel);
  scatter(s,d,t,seed,16.,.0062);
#ifndef PREVIEW
  scatter(s,d,t,seed+7.,29.,.0034);
  if (t < .45) scatter(s,d,1.8*t,seed+15.,37.,.0020);
#endif
}

Surface disturb(vec2 p, vec2 span, vec2 noise) {
  Surface s = Surface(vec2(0.),0.,0.,0.);
  if (uRipple == 0.) return s;
  for (int i=0; i<6; i++) {
    vec4 hit = impact(i);
    if (hit.w == 0. || hit.z > 2.4) break;
    splash(s,p-(hit.xy-.5)*span,hit,noise);
  }
#ifndef PREVIEW
  // Overlapping short waves form a continuous wake along a stroke.
  for (int i=0; i<14; i++) {
    vec4 point = uTrail[i];
    if (point.w == 0. || point.z > .8) break;
    vec2 d = p - (point.xy-.5)*span;
    float r = length(d);
    float x = r - .022 - .22*point.z;
    if (abs(x) > .085) continue;
    x += (.012 + .02*point.z)*noise.y;
    float fade = (1.-smoothstep(.62,.8,point.z)) * (1.-smoothstep(10.,14.,float(i)));
    float power = point.w*exp(-4.9*point.z - 1090.*x*x)*fade;
    s.slope += d/max(r,.001) * (1.32*power*sin(96.*x));
    s.froth += power*(.39 + .49*noise.y)*exp(-2000.*x*x);
    vec2 offset = vec2(hash(point.xy),hash(point.yx+.34))-.5;
    float lift = clamp(point.z*2.7,0.,1.);
    float spread = .059 + .16*lift*(2.-lift);
    float bubble = length(d - offset*spread);
    float fleck = length(d + offset*spread*.78);
    s.sparkle += fade*(1.-lift)*point.w*(fill(bubble-.004,pixel) + .66*fill(fleck-.0027,pixel));
  }
#endif
  s.slope *= uRipple * inversesqrt(1. + .43*dot(s.slope,s.slope));
  return s;
}

vec3 reflectWater(vec3 col, Surface s, vec2 noise) {
  float light = dot(s.slope,vec2(-.67,.74));
  float slope = length(s.slope);
  vec3 sky = vec3(.51,.89,.86);
  float silver = smoothstep(.24,.86,light + .28*noise.x);
  float sheen = smoothstep(.15,.83,slope) * (.23 + .48*noise.y);
  col *= 1. - .32*smoothstep(.0,.63,-light);
  col = mix(col,sky,clamp(sheen + .42*silver,0.,.75));
  col += vec3(.42,.54,.42)*smoothstep(.63,.91,light+.36*noise.y);
  vec3 foam = mix(sky,ivory,.49+.47*noise.y);
  col = mix(col,foam,clamp(s.froth*uRipple*.83,0.,.92));
  return col;
}

// Approximate the earlier position along the tangent so a nearby fish
// darts away from the contact and eases back into its orbit.
vec3 escapeMotion(vec2 centre, vec2 forward, vec2 span, float id) {
  vec3 reaction = vec3(0.);
  for (int i=0; i<6; i++) {
    vec4 hit = impact(i);
    if (hit.w == 0. || hit.z > 1.85) break;
    float t = hit.z;
    vec2 away = centre - forward*(.10*t) - (hit.xy-.5)*span;
    float near = 1.-smoothstep(.05,.46,length(away));
    float kick = near * smoothstep(.015,.24,t) * (1.-smoothstep(.24,1.83,t));
    vec2 escape = away + forward*.077;
    reaction.xy += kick*escape/max(.095,length(escape));
    reaction.z += near * smoothstep(.0,.14,t) * (1.-smoothstep(.14,.92,t));
  }
#ifndef PREVIEW
  // React to a moving finger as well as an isolated tap.
  for (int i=0; i<14; i++) {
    vec4 trace = uTrail[i];
    if (trace.w == 0. || trace.z > .76) break;
    vec2 away = centre - (trace.xy-.5)*span;
    float kick = trace.w * (1.-smoothstep(9.,14.,float(i))) * (1.-smoothstep(.02,.31,length(away))) *
                 smoothstep(.0,.13,trace.z) * (1.-smoothstep(.13,.76,trace.z));
    reaction.xy += .19*kick*away/max(.07,length(away));
    reaction.z += .14*kick;
  }
#endif
  reaction.xy *= inversesqrt(.72 + dot(reaction.xy,reaction.xy));
  return vec3(reaction.xy*(.14-.012*id), min(1.,reaction.z));
}

// A rounded head, full shoulders and a long taper down to the tail.
float profile(float x) {
  float head = sqrt(max(0.0, 1.0 - pow(max(1.0 - 4.4*x, 0.0), 2.0)));
  return head * (0.138 - 0.102*smoothstep(0.32, 1.02, x));
}

// Fan shape and radial striations in fin space.
vec3 fin(vec3 col, vec2 p, float aa, vec3 tint) {
  float r = length(p);
  float a = atan(p.y, max(0.0001, p.x)) + 0.28*r;
  float rays = sin(49.0*a + 3.2*r);
  float d = max(r - 1.0 + 1.12*a*a - 0.023*rays, (abs(a)-0.58)*r);
  if (uView == 1.0) return mix(col,ivory,fill(d,aa));
  float rim = fill(abs(d)-0.024, aa);
  vec3 paint = mix(tint, ivory, smoothstep(0.22, 0.86, r));
  return mix(col, paint, fill(d, aa) * (0.56 + 0.16*rays + 0.26*rim));
}

vec3 koi(vec3 col, vec2 p, vec2 span, float angle, float size, float id) {
  vec2 orbit = .246*span;
  vec2 dir = vec2(cos(angle), sin(angle));
  // Reject distant pixels before computing this fish's response to the stroke.
  if (length(p - orbit*dir) > 1.21*size+.14) return col;
  vec2 forward = normalize(orbit * vec2(-dir.y, dir.x));
  vec3 reaction = escapeMotion(orbit*dir, forward, span, id);
  vec2 offset = (p - orbit*dir - reaction.xy) / size;
  if (dot(offset, offset) > 1.45) return col;

  // Map the whole fish onto a curved spine tangent to the swimming path.
  forward = normalize(forward + 4.1*reaction.xy);
  vec2 side = vec2(-forward.y, forward.x);
  float along = dot(offset, forward), across = dot(offset, side);
  float bend = 1.48 + 0.36*dir.y;
  float x = 0.45 - bend*atan(along, bend - across);
  float lateral = bend - length(vec2(along, bend - across));
  float beat = uTime*(2.9 + id*0.17) + id*3.1 + 2.7*reaction.z;
  float y = lateral - (0.027 + 0.12*x*x)*sin(beat - 5.3*x);
  float aa = 0.75 * pixel/size;
  if (x < -0.22 || x > 1.56 || abs(y) > 0.75) return col;

  vec2 uv = vec2(x,y);
  vec2 shadow = uv - vec2(dot(forward,vec2(0.046,0.102)), -dot(side,vec2(0.046,0.102)));
  float shade = max(abs(shadow.y) - profile(shadow.x), max(-shadow.x,shadow.x - 1.2));
  if (uView != 1.0) col *= 0.58 + 0.42*smoothstep(-0.02, 0.12, shade);

  vec2 q = vec2(x, abs(y));
  vec3 red = id < 1.5 ? vec3(0.987,0.199,0.087) : vec3(1.0,0.563,0.055);
  vec3 tint = mix(ivory, red, (id == 0.0 ? 0.1 : 0.64)*min(uInk,1.0));
  float flap = 0.16*sin(beat + 1.5*sign(y));
  col = fin(col, rotate(-0.80 + flap)*(q-vec2(0.245,0.086))/0.223, aa/0.223, tint);
  col = fin(col, rotate(-0.43 - flap)*(q-vec2(0.566,0.074))/0.154, aa/0.154, tint);

  // Align the fan to the spine tangent, then let its tips trail the beat.
  float phase = beat - 5.3*0.92;
  float slope = 0.221*sin(phase) - 0.681*cos(phase);
  vec2 tail = rotate(-atan(slope)) * vec2(x-0.92, lateral-0.129*sin(phase));
  tail.y = abs(tail.y + 1.15*tail.x*tail.x*sin(phase-0.76));
  float rays = sin(66.0*atan(tail.y, max(0.001,tail.x+0.07)) + 6.0*tail.x);
  float edge = tail.x - 0.29 - 0.155*smoothstep(0.008,0.161,tail.y)
             + 0.104*smoothstep(0.137,0.224,tail.y) - 0.008*rays;
  float caudal = max(max(-tail.x,edge),tail.y-0.034-0.47*tail.x+0.14*tail.x*tail.x);
  float w = profile(x);
  float body = max(q.y - w, max(-x, x-0.992));
  if (uView == 1.0) return mix(col,ivory,fill(min(caudal,body),aa));

  vec3 veil = mix(tint, ivory, smoothstep(0.0,0.41,tail.x));
  col = mix(col, veil, fill(caudal,aa)*(0.74 + 0.15*rays + 0.09*fill(abs(edge)-0.009,aa)));
  if (body > aa) return col;

  // Wet pigment blooms and a contrasting red cap on the forehead.
  vec2 st = uv + 7.41*id;
  float bloom = 0.68*wash(st*6.5) + 0.23*wash(st*19.0) + 0.09*wash(st*54.0);
  float cap = length(uv - vec2(0.156,0.014)) + 0.026*bloom;
  float pigment = max(bloom + 0.09*id, 1.14 - 6.5*cap);
  float colorMask = smoothstep(0.73, 0.78, pigment + 0.23*uInk)*smoothstep(0.0,0.28,uInk);
  vec3 paint = mix(ivory, red, colorMask);
  float black = smoothstep(0.68,0.765,wash(st*10.0+0.5) + 0.08*bloom);
  paint = mix(paint, sumi, black*step(0.5,id)*smoothstep(0.2,0.35,x)*min(1.0,uInk));
  float roundness = y/max(0.001,w);
  paint *= 1.0 - 0.26*roundness*roundness + 0.05*roundness;
  paint += 0.14 * fill(abs(y-0.024)-0.008,0.015) * smoothstep(0.15,0.42,x);

#ifndef PREVIEW
  // Overlapping scallops catch the light along the back.
  vec2 cell = vec2(x*31.0,y*30.0);
  cell.x += 0.5*mod(floor(cell.y),2.0);
  float scale = length(fract(cell)-vec2(0.08,0.5));
  paint += (0.025 + 0.085*hash(floor(cell)))*fill(abs(scale-0.69)-0.043,31.0*aa)
           * smoothstep(0.26,0.39,x)*fill(x-0.8,0.12);
#endif

  float gill = length(uv - vec2(0.108,0.0)) - 0.148;
  paint *= 1.0 - 0.28*fill(abs(gill)-0.003,aa)*smoothstep(0.026,0.11,q.y);
  float dorsal = fill(abs(y+0.013*sin(9.0*x))-0.013,aa)
               * smoothstep(0.29,0.44,x) * fill(x-0.71,0.09);
  paint = mix(paint,ivory,dorsal*(0.39+0.18*sin(182.0*x+19.0*y)));
  float mouth = length(uv-vec2(0.083,0.0))-0.065;
  paint *= 1.0 - 0.39*fill(abs(mouth)-0.002,aa)*fill(q.y-0.037,0.012)*fill(x-0.08,aa);
  float eye = length(q-vec2(0.122,0.097));
  paint = mix(paint, gold, fill(eye-0.019,aa));
  paint = mix(paint, sumi, fill(eye-0.014,aa));
  paint = mix(paint, ivory, fill(length(q-vec2(0.118,0.101))-0.005,aa));
  return mix(col, paint, fill(body,aa)*fill(x-0.967,0.028));
}

// Pads have a radial incision, radiating ribs and an upturned, sunlit edge.
vec3 pad(vec3 col, vec2 pos, float r, float turn, float hue) {
  vec2 q = rotate(turn + 0.04*sin(uTime*0.46+turn))*pos/r;
  if (dot(q,q)>1.9) return col;
  float aa = pixel/r;
  float a = atan(q.y,q.x+0.00001);
  float ripple = sin(16.0*a+0.8*sin(5.0*a));
  float d = length(q) + 0.022*ripple + 0.012*sin(33.0*a);
  float shape = max(d - 1.0, 0.15*q.x - abs(q.y) - 0.008);
  float ribs = fill(abs(ripple)-0.055,aa*12.0)*smoothstep(0.0,0.3,d);
  vec3 leaf = mix(vec3(0.087,0.288,0.225), vec3(0.488,0.651,0.332),hue);
  leaf *= 0.83 + 0.29*wash(3.0*q) + 0.15*d + 0.06*ripple;
  leaf += vec3(0.10,0.096,0.05)*ribs;
  leaf = mix(leaf, gold, 0.49*fill(abs(shape)-0.022,aa));
  col *= 0.56 + 0.44*smoothstep(0.01,0.29,shape);
  return mix(col,leaf,fill(shape,aa));
}

vec3 lotus(vec3 col, vec2 pos, float r) {
  vec2 q = pos/r;
  float d = length(q);
  if (d>1.3) return col;
  float aa = pixel/r;
  float a = atan(q.y,q.x+0.00001) + 0.06*sin(0.41*uTime);
  col *= mix(0.53,1.0,smoothstep(0.23,1.1,d));
  for (int i=0; i<3; i++) {
    float layer = float(i);
    float petal = abs(fract(a*(9.0-layer)/tau + 0.33*layer)-0.5);
    float local = d*(1.0+0.51*layer);
    float edge = local + petal*petal*1.7 + 0.29*petal - 1.0;
    vec3 silk = mix(vec3(0.87,0.353,0.319), ivory, smoothstep(0.14,0.92,local));
    silk -= vec3(0.02,0.14,0.09)*petal;
    col = mix(col,silk,fill(edge,aa));
  }
  return mix(col,gold + 0.18*sin(a*18.0),fill(d-0.16,aa));
}

vec3 school(vec3 col, vec2 uv, vec2 span) {
  float size = mix(0.84,1.0,smoothstep(1.0,1.62,max(span.x,span.y)));
  float path = 0.23*uTime + 0.19*sin(uTime*0.33);
  col = koi(col, uv, span, path+5.23, 0.325*size, 2.0);
  col = koi(col, uv, span, path+1.05+0.15*sin(0.31*uTime), 0.421*size, 1.0);
  return koi(col, uv, span, path+3.26+0.14*sin(0.28*uTime), 0.464*size, 0.0);
}

void main() {
  vec2 span = uResolution/min(uResolution.x,uResolution.y);
  vec2 p = (vUv-0.5)*span;
  pixel = 1.0/min(uResolution.x,uResolution.y);
  if (uView == 1.0) {
    fragColor = vec4(school(sumi,p,span),1.0);
    return;
  }

  float t = uTime;
  vec2 drift = vec2(0.051,-0.023)*t;
  float current = wash(3.4*p+drift);
  float swell = wash(6.7*p-0.75*drift+current);
  float brush = wash(20.0*p+1.93*swell+drift);
  vec2 noise = vec2(brush, wash(40.*p+1.3*current-drift))-.5;
  Surface surface = disturb(p,span,noise);
  vec2 uv = p + .012*surface.slope + .009*uRipple*(vec2(swell,brush)-.5);
  float water = current*.46 + .38*wash(6.7*uv-.75*drift+current) + .16*wash(20.*uv+1.93*swell+drift);
  vec3 col = mix(vec3(0.012,0.083,0.127), vec3(0.084,0.453,0.436),water);
  col += vec3(0.065,0.107,0.075)*smoothstep(0.59,0.74,water);
  if (uView != 2.0) col = school(col,uv,span);
  float gleam = fill(abs(fract(3.8*water+0.3*swell)-0.5)-0.024,pixel*14.0);
  col += vec3(0.31,0.54,0.47)*gleam*smoothstep(0.53,0.84,brush)*0.46*uRipple;
  col = reflectWater(col,surface,noise);

  vec2 left = p - vec2(-0.45,0.42)*span;
  vec2 right = p - vec2(0.445,-0.386)*span;
  col = pad(col,left-vec2(0.183,0.047),0.132,-1.92,0.37);
  col = pad(col,left+vec2(0.024,0.178),0.12,0.42,0.73);
  col = pad(col,left,0.174,0.69,0.89);
  col = pad(col,left-vec2(0.246,-0.119),0.058,-2.14,0.9);
  col = lotus(col,left-vec2(0.131,-0.098),0.103);
  col = pad(col,right+vec2(0.145,0.096),0.114,3.8,0.66);
  col = pad(col,right-vec2(0.121,0.153),0.084,1.87,0.88);
  col = pad(col,right,0.139,2.38,0.51);
  col = lotus(col,right-vec2(-0.074,0.062),0.074);

  // Sparse flakes of gold suspended above a fine paper grain.
  vec2 tile = p*16.0;
  float seed = hash(floor(tile));
  vec2 chip = fract(tile)-0.5 + 0.26*vec2(sin(seed*74.0+t*0.4),cos(seed*42.0+t*0.3));
  float fleck = length(chip*vec2(1.0,1.45)) - 0.029 - 0.027*seed;
  col = mix(col, gold, 0.83*fill(fleck,16.0*pixel)*step(0.84,seed));
  // Bright beads sit above the floating leaves as well as the water.
  col = mix(col,vec3(.02,.22,.28),clamp(surface.glass*.77*uRipple,0.,1.));
  col += vec3(.83,.98,.91)*surface.sparkle*uRipple;
  col += 0.038*(hash(gl_FragCoord.xy)-0.5);
  fragColor = vec4(col,1.0);
}
`,views:[`Final`,`Silhouettes`,`Pond`],parameters:{Ink:[0,2],Ripple:[0,2]}}},t=`#version 300 es
out vec2 vUv;
void main() {
  vUv = vec2(gl_VertexID == 1 ? 2. : 0., gl_VertexID == 2 ? 2. : 0.);
  gl_Position = vec4(2. * vUv - 1., 0., 1.);
}`;function n(e){return e.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1})}function r(n,r,i=!1){let a=`#version 300 es
precision highp float;
precision highp int;
${i?`#define PREVIEW 1`:``}
#line 1
${r.source}`,o=n.createProgram();try{for(let[e,r]of[[n.VERTEX_SHADER,t],[n.FRAGMENT_SHADER,a]]){let t=n.createShader(e);if(n.shaderSource(t,r),n.compileShader(t),n.attachShader(o,t),n.deleteShader(t),!n.getShaderParameter(t,n.COMPILE_STATUS))throw Error(n.getShaderInfoLog(t))}if(n.linkProgram(o),!n.getProgramParameter(o,n.LINK_STATUS))throw Error(n.getProgramInfoLog(o))}catch(e){throw n.deleteProgram(o),e}let s=Object.keys(r.parameters),c=[`Time`,`Resolution`,`Pointer`,`View`,...s],l=Object.fromEntries(c.map(e=>[e,n.getUniformLocation(o,`u`+e)]));return r===e.koi&&!i&&(l.impacts=n.getUniformLocation(o,`uImpacts[0]`),l.trail=n.getUniformLocation(o,`uTrail[0]`)),function(e,t,r,i=.5,a=.5,c,u){n.viewport(0,0,e,t),n.useProgram(o),n.uniform2f(l.Resolution,e,t),n.uniform2f(l.Pointer,i,a),u&&(n.uniform4fv(l.impacts,u.impacts),n.uniform4fv(l.trail,u.trail)),n.uniform1f(l.Time,r),n.uniform1f(l.View,c?.View??0);for(let e of s)n.uniform1f(l[e],c?.[e]??1);n.drawArrays(n.TRIANGLES,0,3)}}export{n,e as r,r as t};