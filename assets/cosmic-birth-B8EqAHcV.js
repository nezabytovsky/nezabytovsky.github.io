import{B as e,C as t,Dt as n,H as r,L as i,M as a,N as o,Ot as s,Q as c,U as l,V as u,c as d,et as f,ft as p,ht as m,j as h,kt as g,lt as _,s as v,w as y,y as b}from"./three.module-CgB8PgLo.js";var x=`uniform highp sampler3D uMap;
uniform float uTime, uAge, uMass, uRadius, uCore, uGlow, uDust, uScale;
uniform float uHeat, uOcean, uBurst, uFlash;
uniform vec2 uView;
uniform vec4 uImpact;
uniform vec3 uAxis, uWell;
uniform mat3 uPlane, uSpin;
const vec3 starDir = vec3(-.781,.51,.36);
const vec3 ice = vec3(.34,.72,1.);
const vec3 ember = vec3(1.,.303,.059);
const vec3 ivory = vec3(1.,.822,.587);
const float TAU = 6.2831853;
const mat3 twist = mat3(.00,.8,.60,-.80,.36,-.48,-.60,-.48,.64);

float sq(float x) { return x*x; }
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*vec3(.1031,.11369,.13787));
  q += dot(q,q.yzx+19.19);
  return fract((q.x+q.y)*q.z);
}
vec3 noise3(vec3 p) {
  vec3 i=floor(p), f=fract(p);
  return texture(uMap,(i+f*f*(3.-2.*f)+.5)/48.).rgb;
}
vec3 fbm(vec3 p) {
  vec3 sum = vec3(0.);
  float w = .505;
#ifdef PREVIEW
  for (int i=0; i<4; i++) {
#else
  for (int i=0; i<7; i++) {
#endif
    sum += w*noise3(p);
    w *= .52;
    p = 2.071*twist*p+9.32;
  }
  return sum;
}
mat2 rotation(float a) {
  float s=sin(a), c=cos(a);
  return mat2(c,s,-s,c);
}
vec3 spinAround(vec3 v, vec3 axis, float angle) {
  float s=sin(angle), c=cos(angle);
  return v*c + cross(axis,v)*s + axis*(1.-c)*dot(axis,v);
}
float gravity(vec3 p) {
  vec2 d = uWell.xy*(14.-p.z)/14. - p.xy;
  return uWell.z/(1.+1.72*dot(d,d));
}
vec3 attract(vec3 p) {
  vec2 d = uWell.xy*(14.-p.z)/14. - p.xy;
  float g = gravity(p);
  p.xy += (d*1.14 + vec2(-d.y,d.x)*.91) * g;
  p.z += .51*g;
  return p;
}
float shadow(vec3 p) {
  float t = max(0.,dot(-p,starDir));
  return mix(1.,smoothstep(.85,1.14,length(p+starDir*t)/max(.001,uCore)),smoothstep(.46,2.,uCore));
}
float release(vec3 center) {
  return max(0.,uBurst-.13-.49*(1.-abs(dot(center,uAxis))));
}
vec3 tide(vec3 p,float dt) {
  vec3 parallel = uAxis*dot(p,uAxis);
  vec3 radial = p - parallel;
  return parallel * (1.+2.48*pow(dt,1.41)) + radial * (1.+.54*dt)
       + cross(uAxis,radial)*.65*dt;
}
`,S=`varying vec2 vUv;

float stars(vec2 p, float scale, float falloff) {
  vec2 cell = floor(p*scale), q = fract(p*scale) - .5;
  float seed = hash(cell);
  vec2 delta = (vec2(hash(cell+7.61),hash(cell+84.3))-.5)*.81;
  float d = dot(q-delta,q-delta);
  return exp(-d*falloff)*smoothstep(.76,1.,seed);
}

void main() {
  vec2 p = (vUv-.5)*uView;
  vec3 v = vec3(p*.32,7.83);
  float night = smoothstep(0.,.8,uMass);
  vec3 field = fbm(v);
  vec3 bank = fbm(v*2.35 + field*1.47);
  float path = abs(p.y + p.x*.38 - .96 - .95*field.g);
  float clouds = exp(-.72*path) * smoothstep(.36,.79,.53*field.r+.47*bank.g);
  vec3 sky = vec3(.006,.011,.036) + vec3(.022,.038,.068)*bank.r;
  sky += mix(vec3(.156,.095,.35),vec3(.08,.38,.55),field.b) * (clouds+.056*field.g);
  sky += vec3(.39,.152,.040) * sq(smoothstep(.43,.86,bank.r)) * exp(-.26*length(p+vec2(4.,2.)));
  float faint = stars(p,23.,174.)*.38 + stars(p,9.74,82.)*.60 + stars(p,5.1,285.);
  sky += faint*mix(vec3(.49,.65,1.),vec3(1.,.76,.56),field.b)*(.68+2.6*clouds);
  sky += 1.26*stars(p,1.47,447.)*mix(vec3(.54,.65,1.),vec3(1.,.84,.7),field.r);
  sky *= 1.-.77*smoothstep(.27,.75,length(vUv-.5));

  float r = length(p);
  float core = uCore/sqrt(1.-sq(uCore/14.));
  float h = max(0.,r-core);
  float earth = uOcean * (1.-smoothstep(.03,1.1,uBurst));
  float solar = max(0.,dot(p/max(.001,r),normalize(starDir.xy)));
  float glow = .46 + .12*uHeat + .48*solar;
  vec3 halo = mix(mix(ember,vec3(.86,.153,.032),uMass),vec3(.11,.38,1.),earth);
  sky += halo * uGlow * glow * (.36+1.01*(1.-night)) * exp(-1.6*h);
  sky += halo * uGlow * (.55+solar) * exp(-12.*h);
  sky += (ivory + vec3(.13)) * .7*solar*uGlow*exp(-47.*h);
  sky += (ember+.27)*uFlash*1.32*exp(-.55*r)*uGlow;
  float shock = abs(r-uBurst*5.2+3.4);
  sky += mix(ice,ember,field.b)*.46*exp(-8.*shock)*uGlow
      * smoothstep(.56,.92,uBurst)*(1.-smoothstep(1.,2.17,uBurst));

  // The distant star lies just beyond the atmosphere on the illuminated side.
  vec2 star = vec2(-2.39,1.43) + vec2(-.29,.19)*sin(uTime*.15);
  vec2 q = p-star;
  float d = length(q);
  float beam = exp(-18.*abs(q.y)-.62*abs(q.x));
  float spike = exp(-68.*abs(q.y)+-.52*abs(q.x)) + exp(-66.*abs(q.x)-2.5*abs(q.y));
  float rays = hash(vec2(floor(atan(q.y,q.x)*73.4),0.));
  sky += (.57+.36*night)*uGlow*(
    vec3(1.,.58,.27)*(.052/(.027+d*d)+.38*exp(-.83*d)+.182*beam)
    + ivory*(.48*spike + 1.33*exp(-12.*d)) + vec3(.32,.44,.77)*rays*.20*exp(-1.8*d));
  sky += ivory*(1.-smoothstep(.105,.114,d));
  sky += (hash(gl_FragCoord.xy)-.5)*.016;
  gl_FragColor=vec4(sky,1.);
}
`,C=`varying vec3 vLocal, vNormal, vWorld;
varying float vSide, vAge;

// Thin cloud bands wind around two low-pressure systems as the mantle cools.
vec3 cyclone(vec3 p, vec3 center, float speed) {
  vec3 axis = normalize(center);
  float r = distance(p,axis);
  float angle = (3.4+speed*sin(uTime*.4))*exp(-13.*r*r);
  return spinAround(p,axis,angle);
}

void main() {
  vec3 local = normalize(vLocal);
  vec3 n = normalize(vNormal);
#ifdef PLATES
  // The cut faces expose rock, with normals unrelated to the globe's radius.
  vec3 face = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
  if (vSide > .5) n = face;
#endif
  vec3 eye = normalize(cameraPosition - vWorld);
  float rim = 1.-clamp(dot(n,eye),0.,1.);
  float lambert = dot(n,starDir);
  float day = smoothstep(-.10,.14,lambert);
  float noon = max(0.,lambert);
  float crest = pow(rim,2.7);
  float noise = hash(gl_FragCoord.xy)-.5;

#ifdef MOON
  vec3 crags = fbm(local*6.);
  float pit = .1+smoothstep(.28,.65,crags.g);
  vec3 moon = vec3(.51,.46,.38)*pit*(.085+noon) + vec3(.26,.32,.49)*crest*(noon+.12);
  gl_FragColor = vec4(moon+noise*.026,1.);
#else
  float earth = uOcean*(1.-smoothstep(.02,.84,vAge));
  float heat = uHeat;
#ifdef MANTLE
  heat = 1.;
  earth = 0.;
#endif
  float blast = smoothstep(.08,.75,uBurst) * (1.-smoothstep(.48,2.1,vAge));
  vec3 domain = fbm(local*2.7);
  vec3 folds = fbm(local*7.4 + (domain-.5)*2.8);
  vec3 cracks = noise3(local*33.+folds*3.);
  vec3 ridge = fbm(local*57.+folds*3.6);
  float terrain = dot(domain,vec3(.39,.21,.4)) + .36*(folds.g-.52) + .13*(ridge.r-.52);
  float elevation = .65*terrain + .35*folds.r;
  float water = 1.-smoothstep(.551,.569,terrain);
  float shore = exp(-45.*abs(terrain-.551));
  vec3 color;

  // Silicate crust starts as dark islands floating in incandescent lava.
  float fissure = abs(folds.r-.52+(.5-cracks.b)*.075);
  float fine = exp(-61.*abs(ridge.b-.46))*smoothstep(.43,.64,folds.b);
  float magma = exp(-56.*fissure) + .52*fine + .63*exp(-49.*abs(domain.g-.52+.17*(folds.b-.5)));
  float islands = smoothstep(.316,.53,elevation+.055*(ridge.g-.45) - .42*heat*(1.-uMass));
  float crust = smoothstep(.06,.71,uMass);
  float molten = .31+.76*(1.-islands) + .47*magma + .49*(ridge.r-.5);
  float flow = mix(.76+.26*folds.g+.39*(ridge.g-.5),molten,crust);
  float intensity = (flow*(.08+.91*heat) + magma*(1.-.94*earth)) * (1.-.96*earth);
#ifdef MANTLE
  intensity *= 1.-.25*uMass;
#else
  intensity += blast * (.02 + .58*magma + .13*uFlash);
  if (vSide > .5) {
    vec3 vein = fbm(vLocal * 13. + ridge*.4);
    float depth = 1.-smoothstep(.76,1.,length(vLocal));
    intensity = (.063 + 1.48*smoothstep(.39,.90,vein.r+.15*(ridge.g-.5))) * (.12+.84*blast);
    intensity += .23*depth*blast;
    earth = 0.;
  }
  intensity *= 1.-smoothstep(.25,2.,vAge);
#endif
  float plasma = clamp(intensity,0.,1.73);
  vec3 fire = vec3(1.34*plasma, .48*pow(plasma,2.1), .121*pow(plasma,3.54));
  fire = min(fire,vec3(1.,.945,.755))*uGlow;

  vec3 rock = mix(vec3(.087,.057,.058),vec3(.43,.30,.23),smoothstep(.38,.72,elevation));
  rock *= .48+ridge.r*.87;
  color = rock*(.16+.84*noon)*(1.-.6*vSide) + fire;
  if (earth > .001) {
    vec3 land = mix(vec3(.085,.297,.19),vec3(.65,.477,.264),smoothstep(.45,.67,folds.r));
    land *= (.33+.95*ridge.r)*(.53+.93*folds.g);
    land = mix(land,vec3(.947,.94,.87),smoothstep(.662,.748,elevation+.09*ridge.g));
    vec3 sea = mix(vec3(.013,.079,.257),vec3(.016,.365,.54),smoothstep(.387,.545,terrain));
    sea += vec3(.10,.43,.36)*shore;
    vec3 globe = mix(land,sea,water);
    float polar = smoothstep(.86,.95,abs(local.y)+.11*(folds.r-.45));
    globe = mix(globe,vec3(.77,.85,.93),polar);

    vec3 cloudP = local;
    cloudP.xz = rotation(-.027*uTime+.12*sin(7.*local.y))*cloudP.xz;
    cloudP = cyclone(cloudP,vec3(.14,.46,.95),.83);
    cloudP = cyclone(cloudP,vec3(-.69,-.32,-.6),-.75);
    vec3 cloud = fbm(cloudP*6.2 + 1.91*(noise3(cloudP*2.5)-.5));
    vec3 flecks = fbm(cloudP*35.+cloud*4.4);
    float vapour = smoothstep(.511,.737,cloud.g+.46*(flecks.g-.5)+.17*(cloud.r-.5));
    vec3 dayColor = globe*(.22+.93*noon);
    dayColor *= 1.-.53*pow(vapour,.46);
    float glint = pow(max(0.,dot(n,normalize(starDir+eye))),72.);
    dayColor += vec3(1.,.823,.583)*glint*water*(1.-vapour)*(.35+ridge.g);
    dayColor = mix(dayColor, vec3(1.,.98,.97)*(.33+.81*noon), vapour);
    vec3 night = vec3(.014,.019,.054)+globe*.036 + vec3(.036,.054,.107)*vapour;
    vec3 terra = mix(night,dayColor,day);
    terra += vec3(.054,.155,.31)*smoothstep(-.3,.44,lambert)*(rim+.12);
    terra += vec3(1.,.184,.02)*.21*exp(-sq((lambert-.04)*11.))*vapour;
    color = mix(color,terra+fire,earth);
  }
  float atmosphere = (1.-vSide)*(1.-smoothstep(.0,.56,vAge));
  color += mix(ember*.7,ice,earth)*uGlow*crest*(.27+1.62*noon+.33*day)*atmosphere;
  color += pow(rim,6.)*ivory*noon*.78*atmosphere;
  float impact = distance(n,uImpact.xyz);
  float shock = exp(-24.*sq(impact)) + .61*exp(-168.*sq(impact-uImpact.w*1.41));
  color += ivory*uGlow*shock*exp(-7.*abs(uImpact.w));
  color *= 1.-.35*smoothstep(.33,1.8,vAge);
  color += gravity(vWorld)*mix(ember,ice,earth)*.20;
  gl_FragColor = vec4(color+noise*.016,1.);
#endif
}
`,w=`#ifdef PLATES
attribute vec3 aCenter;
attribute float aSide;
#endif
varying vec3 vLocal, vNormal, vWorld;
varying float vSide, vAge;
void main() {
  vec3 p;
  vSide = 0.;
  vAge = 0.;
  vLocal = position;
  vNormal = uSpin*position;
#ifdef PLATES
  vec3 center = uSpin*aCenter;
  float seed = hash(aCenter.xz*15.3);
  float age = release(center);
  float falloff = 1.-smoothstep(.85+seed*.89,3.53+seed*.34,age);
  float fracture = smoothstep(.0,.68,age);
  vec3 axis = normalize(aCenter.zxy+vec3(.17,-.37,.54));
  float angle = (seed-.5)*3.2*age;
  // Taper the underside, leaving the neighbouring outer edges perfectly
  // matched until the two plates separate. Small chunks erode first.
  vec3 v = normalize(position);
  float rock = hash(v.xy*43.2);
  if (length(position)<.9) {
    v = mix(v,aCenter,.37+.31*rock) * (.93-.11*seed-.09*rock);
  }
  v += (rock-.5)*v*.048*fracture;
  falloff *= 1.-(.23+.61*sq(seed))*fracture;
  vec3 offset = spinAround(uSpin*v-center,axis,angle);
  vec3 shard = tide(center,age);
  shard += age*(axis*.52 + .62*seed*center);
  falloff *= 1.-smoothstep(8.,11.,uRadius*shard.z);
  p = uRadius*(shard + offset*falloff);
  vNormal = spinAround(vNormal,axis,angle);
  vSide = aSide;
  vAge = age;
#elif defined(MOON)
  float arc = (uTime-15.)*.116;
  float size = .274*smoothstep(8.6,13.,uAge)*(1.-smoothstep(.3,2.38,uBurst));
  p = uPlane * vec3(3.88*cos(arc),.41,3.88*sin(arc));
  p += uAxis*dot(uAxis,p)*.5*sq(uBurst);
  p += vNormal*size;
#else
  p = vNormal*uCore;
#endif
  vWorld = p;
  gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.);
}
`,ee=`attribute vec4 aSeed;
varying vec4 vTint;
#ifdef BOULDER
varying vec3 vWorld, vRock;
#endif
#ifdef STREAK
varying float vHead;
#endif

#if !defined(EJECTA) && !defined(IMPACT)
// A Keplerian stream with a three-arm density wave. After the central body
// grows, the remaining mass settles into a few thin, inclined orbital belts.
vec3 orbit(float age, out float strength) {
  float a = aSeed.x, b = aSeed.y, c = aSeed.z;
  float k = hash(aSeed.xz), l = hash(aSeed.yw);
  float pick = hash(aSeed.xy);
  float start = .44 + pow(a,.74)*7.94;
  float belt = 2.92 + 1.94*sq(a)+.11*(l-.5);
  belt += .42*step(.4,a) + .64*step(.87,a);
  // As the old belt is pulled apart, stagger individual grains' return
  // to the new disk. Both paths use the same inertial time at the seam.
  float launch = 1.53 + 2.47*hash(aSeed.zy);
  bool newOrbit = uBurst > launch;
  float ageMass = newOrbit ? 0. : smoothstep(.5,8.35,uAge-age);
  float radius = mix(start,belt,ageMass);
  float infall = smoothstep(0.,1.,(ageMass-.58*pick)*2.12);
  float capture = step(.67,pick);
  radius = mix(radius,.10, infall*(1.-capture));
  float inner = 1.-smoothstep(.0,1.35,radius);
  float omega = 2.46*inversesqrt(max(.53,start*start*start));
  float t = uTime-age;
  float pattern = .19*t+2.8*log(.42+radius);
  float orbitAngle = TAU*b + t*(.098+omega) + (1.-capture)*infall*1.82;
  float wave = 3.*(orbitAngle-pattern);
  orbitAngle -= .27*sin(wave)*(.83-.79*ageMass);
  float offset = .034 + .067*sq(a) + .125*inner;
  float height = (c-.5)*(.35+1.6*sq(a))*(1.-.94*ageMass);
  height += sin(orbitAngle*2.+TAU*k)*offset;
  height += .11*sin(orbitAngle+radius+TAU*c)*sin(2.*radius);
#ifdef BOULDER
  height += (k-.5)*(1.26+.26*radius)*(.36+.78*a);
  radius += ((l-.5)*.84 + 1.6*sq(a))*(1.-infall*(1.-capture));
#endif
  vec3 p = uPlane * vec3(radius*cos(orbitAngle), height, radius*sin(orbitAngle));
  p = attract(p);
  strength = smoothstep(.0,.44,radius)*mix(.45+.54*sq(cos(.5*wave)),.8,ageMass);
  // Absorbed grains stay gone even when the mantle shrinks during rupture.
  strength *= 1.-(1.-capture)*smoothstep(.88,1.,infall);
  strength *= smoothstep(uCore*.89, uCore*1.04+.095, length(p));
  if (newOrbit) {
    strength *= smoothstep(launch,launch+.62,uBurst);
  } else {
    p = tide(p,max(0.,uBurst-.32)*.65);
    strength *= 1.-smoothstep(launch-.67,launch,uBurst);
  }
  return p;
}
#endif

void main() {
  vec3 p;
  float intensity, size;
  float a = aSeed.x, b = aSeed.y, c = aSeed.z, d = aSeed.w;
  vec3 hue;
#ifdef IMPACT
  vec3 dir = uImpact.xyz;
  vec3 tangent = normalize(cross(dir,uPlane[1]));
  vec3 normal = cross(tangent,dir);
  float spark = max(0.,uImpact.w-.08*c);
  float lead = max(0.,-uImpact.w+.23*sq(d));
  float phi = TAU*a;
  vec3 arc = tangent*cos(phi)+normal*sin(phi);
  vec3 contact = dir * (uRadius + .04);
  p = contact + (dir*5.7 + tangent*4.6)*lead;
  p += arc*(.012+sq(c)*(.05+.31*lead));
  p += spark*(dir*(1.09+3.8*b) + arc*3.05 - tangent*2.15);
  p -= 7.5*dir*sq(spark);
  intensity = smoothstep(-.73,-.43,uImpact.w)*(1.-smoothstep(.12,.55,uImpact.w+.22*b));
  intensity *= (1.-.84*smoothstep(0.,.019,lead));
  hue = mix(ember,ivory,b);
  size = .011+.027*c;
#elif defined(EJECTA)
  float az = TAU*b;
  vec3 dir = vec3(cos(az)*sqrt(1.-sq(a*2.-1.)),a*2.-1.,sin(az)*sqrt(1.-sq(a*2.-1.)));
  float life = max(0.,release(dir)-.45*c);
  p = tide(dir*uRadius,life);
  p += life * (dir*(.21+1.63*c)+vec3(d-.5,a-.5,b-.5)*3.1);
  p += vec3(-.2,.37,0.)*life*life;
  p = attract(p);
  size = .009+.026*d;
  intensity = smoothstep(.0,.28,life)*(1.-smoothstep(1.1,3.8,life));
  hue = mix(ember,ivory,d) + vec3(.24,.17,.1)*uFlash;
#else
  float delay = 0.;
#ifdef STREAK
  delay = (position.x+.5)*(.12+.26*d);
  vHead = .5-position.x;
#endif
  p = orbit(delay,intensity);
  float radius = length(p);
  float g = gravity(p);
  float warm = exp(-.72*max(0.,radius-uCore));
  float line = hash(aSeed.zw);
  hue = mix(mix(vec3(.329,.66,1.),vec3(.63,.48,.96),c),ivory,line);
  hue = mix(hue,mix(ember,ivory,c),smoothstep(.12,1.,warm));
  hue = mix(hue,vec3(.98,.64,.34), (1.-uMass)*exp(-radius*.47));
  hue += (1.42*warm+.71*sq(d))*ivory*(1.-.59*uMass);
  hue += ice*g + uFlash*ember;
  intensity *= shadow(p)*(.36+.64*sq(d));
#ifdef BOULDER
  float s = (.011+.101*pow(d,5.)) * (.61 + .46*a);
  float phase = mix(uAge,0.,smoothstep(2.4,5.15,uBurst));
  s *= (1.-.49*smoothstep(8.7,14.4,phase))*(.48+.92*smoothstep(.33,1.91,phase));
  s *= 1.-smoothstep(8.5,12.,p.z);
  s *= smoothstep(uCore*.78, uCore*1.19+.44, length(p)) * smoothstep(.01,.17,intensity);
  vec3 q = position * (.76+.49*hash(position.xy+vec2(b,d)));
  q *= vec3(1.,.61+.28*a,.87);
  vRock = q + vec3(a,b,c)*4.;
  q = spinAround(q, normalize(vec3(c,a,d)-.5), 43.*a + uTime*(.31+1.86*b));
  vTint = vec4(vec3(.46,.395,.36)*(.52+.64*c),warm);
  p += q*s;
  vWorld = p;
#elif defined(STREAK)
  vec3 axis = normalize(cross(p,uPlane[1]));
  vec3 normal = normalize(cross(axis, cameraPosition-p));
  p += normal*position.y*(.007+.011*sq(d))*vHead;
  vTint = vec4(hue, intensity*vHead*(.34+g)*uDust);
#else
  size = .009+.021*sq(d) + .027*pow(line,11.);
#endif
#endif
  vec4 mv = modelViewMatrix*vec4(p,1.);
  gl_Position = projectionMatrix*mv;
#if defined(EJECTA) || defined(DUST) || defined(IMPACT)
  gl_PointSize = clamp(uScale*14.*size/max(.1,-mv.z),1.,48.);
  vTint = vec4(hue,intensity*uDust*(.5+.5*uGlow));
#endif
}
`,te=`varying vec4 vTint;
#ifdef BOULDER
varying vec3 vWorld, vRock;
#elif defined(STREAK)
varying float vHead;
#endif
void main() {
#ifdef BOULDER
  vec3 n = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
  vec3 pits = fbm(vRock*4.);
  vec3 micro = noise3(vRock*17.);
  n = normalize(n+.97*(pits-.5)+.46*(micro-.5));
  float lit = max(0.,dot(n,starDir));
  float silicate = .41 + .54*pits.r + .39*micro.b;
  float edge = 1.-clamp(dot(n,normalize(cameraPosition-vWorld)),0.,1.);
  float under = max(0.,dot(n,-normalize(vWorld)));
  float boil = vTint.a*(1.-uOcean);
  vec3 color = vTint.rgb*(.17+1.36*lit)*shadow(vWorld)*silicate;
  color += ember*under*(boil*1.15+.65*uFlash)*uGlow*silicate;
  color += ice*(.024+.09*uOcean)*under + mix(ice,ivory,lit)*sq(edge)*(.16+.27*lit);
  gl_FragColor = vec4(color,1.);
#elif defined(STREAK)
  gl_FragColor = vec4(vTint.rgb,vTint.a*pow(vHead,1.5)*smoothstep(0.,.31,1.-vHead));
#else
  vec2 q = gl_PointCoord-.5;
  float rr = dot(q,q);
  float glimmer = exp(-22.*rr)*(1.-smoothstep(.10,.25,rr));
  gl_FragColor = vec4(vTint.rgb,vTint.a*glimmer);
#endif
}
`,ne=`varying vec3 vWorld;
void main() {
  vec2 p = (transpose(uPlane)*vWorld).xz;
  float r = length(p);
  float edge = 1.-smoothstep(6.7,10.,r);
  float nearEdge = smoothstep(uCore*.87,uCore+.57,r);
  float angle = atan(p.y,p.x) - uTime*.19;
  float arm = 2.8*log(.42+r);
  vec2 adv = rotation(arm-angle)*vec2(r,0.);
  vec3 cloud = fbm(vec3(adv*.78,.086*uTime));
  vec3 filaments = fbm(vec3(adv*2.2+cloud.xy*.74,r));
  float band = .5+.5*cos(3.*(angle-arm) + 2.3*cloud.g);
  float ion = smoothstep(.32,.68,.78*cloud.r+.22*filaments.r);
  float streak = .44+.56*noise3(vec3(r*13.,cloud.b,1.)).g;
  float disk = (.035 + .51*ion)*(.45+.55*band)*streak;
  float fade = mix(1.,.16,uMass);
  vec3 c = mix(vec3(1.,.29,.047),vec3(.25,.36,.91),smoothstep(1.42,5.63,r+cloud.r));
  c += ivory*1.8*exp(-r*.76);
  c *= shadow(vWorld) * fade*(1.22-.61*smoothstep(3.,8.,r));
  gl_FragColor = vec4(c,edge*nearEdge*disk*uDust*(1.-.58*gravity(vWorld)));
}
`,{smoothstep:T,damp:E,lerp:D}=e,O=14,k=.34,re=2.05,ie=18.5,ae=22,A=5.2;function oe(e){let t=new Uint8Array(48**3*4);for(let n=0;n<t.length;n++)t[n]=e()*256;let n=new b(t,48,48,48);return n.wrapS=n.wrapT=n.wrapR=_,n.magFilter=n.minFilter=i,n.needsUpdate=!0,n}function se(e,t,n){let r=new h(1,t?12:n?20:29),i=r.attributes.position,a=t?72:194,o=[];for(let t=0;t<a;t++){let n=2*(t+e())/a-1,r=Math.sqrt(1-n*n),i=t*2.399963+.15*e();o.push(new s(Math.cos(i)*r,n,Math.sin(i)*r))}let c=[],l=[],u=[],f=new s,p=new s,m=new s,g=new s,_=new Map;function v(e,t,n,r){c.push(t.x*n,t.y*n,t.z*n),l.push(e.x,e.y,e.z),u.push(r)}function b(e){return Math.round(e.x*1024)*16777216+Math.round(e.y*1024)*4096+Math.round(e.z*1024)}function x(e,t,n){let r=b(t)+`:`+b(n),i=b(n)+`:`+b(t);_.get(i)?.cell===e?_.delete(i):_.set(r,{cell:e,v:t.clone(),w:n.clone()})}for(let e=0;e<i.count;e+=3){p.fromBufferAttribute(i,e),m.fromBufferAttribute(i,e+1),g.fromBufferAttribute(i,e+2),f.copy(p).add(m).add(g);let t=-1/0,n;for(let e of o){let r=e.dot(f);r>t&&(t=r,n=e)}v(n,p,1,0),v(n,m,1,0),v(n,g,1,0),v(n,g,.76,1),v(n,m,.76,1),v(n,p,.76,1),x(n,p,m),x(n,m,g),x(n,g,p)}for(let{cell:e,v:t,w:n}of _.values())v(e,n,1,1),v(e,t,1,1),v(e,t,.76,1),v(e,n,1,1),v(e,t,.76,1),v(e,n,.76,1);r.dispose();let S=new d;return S.setAttribute(`position`,new y(c,3)),S.setAttribute(`aCenter`,new y(l,3)),S.setAttribute(`aSide`,new y(u,1)),S}function j({aspect:i,mobile:_=!1,reduced:y=!1,preview:b=!1}){let j={speed:1,gravity:1,dust:1,glow:1,auto:!y&&!b},M={position:[0,0,O],target:[0,0,0],fov:27},N=b?.16:_?.48:1,P=3759;function F(){return P=Math.imul(1664525,P)+1013904223|0,(P>>>0)/4294967296}let I=new n,L=new s,R=new g,z=new n,B=new s(1,.32,.12).normalize(),V=new u,H=new u,U=new r,W=new t,G={uMap:{value:oe(F)},uTime:{value:0},uAge:{value:0},uView:{value:I},uWell:{value:L},uAxis:{value:B},uPlane:{value:V},uSpin:{value:H},uCore:{value:k},uRadius:{value:k},uMass:{value:0},uHeat:{value:1},uOcean:{value:0},uBurst:{value:0},uFlash:{value:0},uGlow:{value:1},uDust:{value:1},uScale:{value:1},uImpact:{value:R}},K=[];function q(e,t,n,r,i,a=!1){let o=new p({uniforms:G,vertexShader:x+n,fragmentShader:x+r,defines:{[e]:1,...b?{PREVIEW:1}:{}},transparent:!!i,depthWrite:!i,blending:i||0}),s=a?new f(t,o):new l(t,o);return s.name=e,s.frustumCulled=!1,s.renderOrder=K.length,K.push(s),s}let J=q(`NEBULA`,new c(2,2),`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy,0.,1.);
    }`,S);J.material.depthTest=J.material.depthWrite=!1;let ce=q(`PLATES`,se(F,b,_),w,C),le=q(`MANTLE`,new m(1,56,36),w,C),ue=q(`MOON`,new m(1,36,22),w,C),de=q(`VAPOUR`,new c(22,22),`
    varying vec3 vWorld;
    void main() {
      vWorld = uPlane * vec3(position.x,0.,position.y);
      gl_Position = projectionMatrix*modelViewMatrix*vec4(vWorld,1.);
    }`,ne,2);de.material.side=2,de.material.forceSinglePass=!0;function fe(e,t){let n=new Float32Array(4*Math.round(e*N));for(let e=0;e<n.length;e++)n[e]=F();return t?new a(n,4):new v(n,4)}function Y(e,t){let n=new d,r=fe(t,!1);return n.setAttribute(`aSeed`,r),n.setAttribute(`position`,r),q(e,n,ee,te,2,!0)}function pe(e,t,n,r){let i=new o;return i.index=t.index,i.setAttribute(`position`,t.attributes.position),i.setAttribute(`aSeed`,fe(n,!0)),i.instanceCount=i.attributes.aSeed.count,q(e,i,ee,te,r)}pe(`BOULDER`,new h(1,1),1430);let me=pe(`STREAK`,new c(1,1,6,1),2300,2);me.material.side=2,me.material.forceSinglePass=!0,Y(`DUST`,118e3);let he=Y(`EJECTA`,42e3),ge=Y(`IMPACT`,4200),X=b?15.6:y?ie:0,Z=X,Q=-1,$=10;function _e(){$=10}function ve(t,n){_e(),i=t,I.y=Math.max(6.65,5.85/t),I.x=t*I.y,M.fov=2*e.radToDeg(Math.atan(.5*I.y/O)),G.uScale.value=n/I.y/Math.sqrt(N)}function ye(e,t){z.set((e-.5)*I.x,(.5-t)*I.y),$=0}function be(){Q>=0||($<4&&z.lengthSq()>.1?B.set(z.x,z.y,.19*z.length()).normalize():B.set(1,.34,-.16).normalize(),Q=0)}function xe(e,t){let n=t*j.speed,r=!b&&X<ie;$+=t,(!y||j.auto||Q>=0||r)&&(Z+=n),Q>=0?(Q+=n,Q>=A&&(Q=-1,X=0)):(j.auto||r)&&(X+=n,X>=ae&&be());let a=Math.max(0,Q),o=T(a,2.38,A),s=T(X,.65,8.35),c=D(k,re,s),l=1-T(X,6.6,13.4),u=T(X,10.5,16.9),d=a>0?Math.exp(-((a-.83)**2)/.078):0,f=(1-T($,2.4,4.2))*j.gravity;L.x=E(L.x,z.x,7.8,t),L.y=E(L.y,z.y,7.8,t),L.z=E(L.z,f,4.6,t),G.uTime.value=Z,G.uAge.value=X,G.uMass.value=s*(1-o),G.uRadius.value=c;let p=c*(.991-.131*T(a,0,.33)+d*.09)*(1-T(a,1,2.91));G.uCore.value=Q<0?c:D(p,k,o),G.uHeat.value=D(l,1,o),G.uOcean.value=u*(1-o),G.uBurst.value=a,G.uFlash.value=d,G.uGlow.value=j.glow,G.uDust.value=j.dust;let m=D(.45,.23,G.uMass.value)+.043*Math.sin(Z*.49),h=.297+.076*Math.cos(.32*Z)+.16*(1-T(i,.4,1.3));V.setFromMatrix4(U.makeRotationFromEuler(W.set(m,0,h,`ZXY`))),H.setFromMatrix4(U.makeRotationFromEuler(W.set(.11,Z*.22,h,`ZXY`)));let g=Math.max(0,Math.min(5,Math.floor((X-.92)/1.29))),_=X-1.66-g*1.29,v=.252+Math.cos(g*4.921)*.43+g%2*Math.PI,x=.34+.24*Math.cos(g*3.43),S=Math.sqrt(1-x*x);R.set(Math.cos(v)*S,Math.sin(v)*S,x,Q<0?_:20),ge.visible=Q<0&&X>.92&&_<.55,le.visible=Q>=0,ce.visible=a<4.51,ue.visible=X>8.6&&a<2.8,he.visible=Q>=0}return ve(i,300),xe(0,0),{params:j,camera:M,background:131850,objects:K,resize:ve,update:xe,pulse:be,pointer:ye,leave:_e}}export{j as createCosmicBirth};