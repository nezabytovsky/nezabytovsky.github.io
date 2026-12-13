var e=`in vec2 vUv;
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
`;export{e as default};