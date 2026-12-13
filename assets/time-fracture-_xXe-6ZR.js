import{B as e,C as t,Dt as n,H as r,M as i,N as a,Ot as o,Q as s,S as c,U as l,V as u,c as d,et as f,f as p,ft as m,s as h,w as g}from"./three.module-CgB8PgLo.js";var _=[[.026,.11],[.13,.31],[.37,.565],[.66,.723],[.915,.809],[1.035,.843],[1.07,.79],[1.056,.638],[1.003,.527],[.987,.43],[.91,.304],[.891,.232],[.829,.168],[.792,.105],[.711,.055],[.6,.028],[.368,.028],[.13,.05]],v=[[.035,.038],[.24,.058],[.565,.047],[.727,.046],[.813,-.024],[.821,-.107],[.766,-.162],[.75,-.258],[.687,-.306],[.655,-.408],[.57,-.442],[.527,-.531],[.428,-.56],[.352,-.662],[.31,-.804],[.262,-.816],[.25,-.674],[.202,-.547],[.145,-.505],[.123,-.415],[.047,-.305],[.027,-.129]];function y(e,t,n,r,i,a){let s=new p(e.map(([e,t])=>new o(e,t,0)),!0);function c(e,t,n){return[e,t,e*(r?.3:.19)+.11*Math.sin(e*3.2)+.052*Math.sin(t*6.2)+.03*Math.cos(e*6.5+t*4.3)-(r?0:.04),n]}function l(e,t,n){let i=([e,t,n,r])=>[-e,t,n,r];a(e,t,n,+!r),a(i(e),i(n),i(t),+!r)}let u=[c(...t,0)];for(let e=1;e<=n;e++){let r=7*e,a=[];for(let o=0;o<r;o++){let l=(o+i()*.47)/r,{x:u,y:d}=s.getPointAt(l),f=e===n?1:(e+.68*(i()-.5))/n;a.push(c(t[0]*(1-f)+u*f,t[1]*(1-f)+d*f,f))}let o=u.length,d=0;for(let e=0;e<r;e++){let t=a[e],n=a[(e+1)%r];l(u[d%o],t,n),o>1&&(e+1)*o>=(d+1)*r&&(l(u[d%o],n,u[(d+1)%o]),d++)}u=a}}function b(e,t){let n=[[-.46,.004],[-.4,.019],[-.29,.032],[-.13,.041],[-.068,.031],[.024,.064],[.11,.056],[.143,.033],[.18,.047],[.216,.024],[.218,.002]],r=t?6:10,i;for(let[t,a]of n){let n=Array.from({length:r},(e,n)=>{let i=n/r*Math.PI*2;return[Math.sin(i)*a,t,.077+Math.cos(i)*a,0]});if(i)for(let t=0;t<r;t++){let a=(t+1)%r;e(i[t],i[a],n[t],2),e(i[a],n[a],n[t],2)}i=n}for(let n of[-1,1]){let r=t?10:18,i;for(let t=0;t<=r;t++){let a=t/r,o=n*(.016+.06*a+.116*a*a),s=.191+a*.39-.102*a*a,c=.094+a*.1,l=.0034+.008*Math.exp(-((a-.94)**2)*950),u=[[o-l,s,c,0],[o+l,s,c,0]];i&&(e(i[0],i[1],u[0],3),e(i[1],u[1],u[0],3)),i=u}}}function x(e,t){let n=[[],[],[]],r=[],o=[];function s(e,i,a,s){let c=(e[0]+i[0]+a[0])/3,l=(e[1]+i[1]+a[1])/3,u=(e[2]+i[2]+a[2])/3;r.push(c,l,u),n[0].push(...e),n[1].push(...i),n[2].push(...a),o.push(t(),t(),t(),s)}y(_,[.604,.38],e?6:10,!0,t,s),y(v,[.39,-.245],e?5:8,!1,t,s),b(s,e);let c=new a,l=[],u=[];for(let[e,t]of[[.033,1],[0,.45],[0,-1]])l.push(e,e,t,1-e*2,e,t,e,1-e*2,t);u.push(0,1,2,6,8,7);for(let e=0;e<2;e++)for(let t=0;t<3;t++){let n=e*3+t,r=e*3+(t+1)%3;u.push(n,n+3,r,r,n+3,r+3)}c.setIndex(u),c.setAttribute(`position`,new g(l,3));for(let e=0;e<3;e++)c.setAttribute([`aA`,`aB`,`aC`][e],new i(new Float32Array(n[e]),4));return c.setAttribute(`aFacet`,new i(new Float32Array(o),4)),c.instanceCount=r.length/3,{geometry:c,centers:new Float32Array(r)}}function S(e,t,n,r,i){let a=new d;a.setAttribute(`position`,new h(e,3)),a.setAttribute(`aMotion`,t),a.setAttribute(`aSeed`,new h(n,3));let o=new f(a,new m({uniforms:r,transparent:!0,blending:2,depthWrite:!1,vertexShader:i+`
      attribute vec4 aMotion;
      attribute vec3 aSeed;
      uniform mat3 uPose;
      uniform float uScale;
      varying vec3 vTint, vShape;
      varying vec2 vDirection;
      void main() {
        vec3 p = uPose * (position + aMotion.xyz) * uScale;
        float age = aMotion.w;
        float dust = step(0.71, aSeed.x);
        float glint = 1.0 - step(0.065, aSeed.x);
        float fire = pow(0.5 + 0.5 * sin(aSeed.y * 203.0 + age * 4.5 + 1.77 * uTime), 13.0);
        float speed = exp(-age * 1.4) * smoothstep(0.0, 0.12, age);
        float heat = smoothstep(0.005, 0.13, age);
        float radius = 1.2 + 5.2 * aSeed.z * aSeed.z + 24.0 * speed;
        radius += glint * (18.0 + fire * 32.0) + dust * 7.0 * abs(p.z);
        vec3 direction = uPose * aMotion.xyz;
        vDirection = normalize(direction.xy + vec2(0.0001, 0.0));
        vDirection.y *= -1.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = clamp(radius * (uHeight / 870.0) * (4.8 / gl_Position.w), 1.3, 84.0);
        vec3 tint = mix(vec3(0.22, 0.79, 1.0), vec3(1.0, 0.51, 0.13), step(0.42, aSeed.y));
        vTint = mix(tint, vec3(1.0, 0.90, 0.75), 0.62 * fire);
        vTint *= mix(0.13 + heat * 0.72, 0.18, dust) * (0.51 + fire * 1.68 + uFlash);
        vShape = vec3(speed, glint * fire, dust);
      }
    `,fragmentShader:`
      varying vec3 vTint, vShape;
      varying vec2 vDirection;
      void main() {
        vec2 p = gl_PointCoord - 0.5;
        float d = length(p);
        float along = dot(p, vDirection);
        float across = dot(p, vec2(vDirection.y, -vDirection.x));
        float r = length(vec2(along, across * (1.0 + vShape.x * 8.0)));
        float spark = 0.72 * exp(-r * 9.0) + 0.53 * exp(-r*r * 85.0);
        float bokeh = 0.28 * (1.0 - smoothstep(0.24, 0.49, d)) + 0.48 * exp(-8.0*d);
        float star = exp(-min(abs(p.x), abs(p.y)) * 105.0) * exp(-d * 4.0);
        float light = mix(spark, bokeh, vShape.z) + 1.35 * vShape.y * star;
        gl_FragColor = vec4(vTint, light * (1.0 - smoothstep(0.4, 0.5, d)));
      }
    `}));return o.frustumCulled=!1,o.renderOrder=1,o}var C=`// The backdrop and the refracted view through the glass share this radiance field.
float studioHash(vec2 p) {
  vec3 q = fract(p.xyx * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float studioNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(studioHash(i), studioHash(i + vec2(1, 0)), f.x),
             mix(studioHash(i + vec2(0, 1)), studioHash(i + 1.0), f.x), f.y);
}

float studioLobe(vec2 p) {
  return exp(-dot(p, p));
}

vec3 studio(vec2 p) {
  float width = clamp(0.65 * uAspect, 0.4, 1.18);
  vec2 q = vec2(p.x / width, p.y);
  vec2 flow = q * vec2(4.0, 6.0) + vec2(-0.027, 0.011) * uTime;
  float haze = studioNoise(flow + 9.5);
  haze = 0.6 * haze + 0.27 * studioNoise(flow * 2.35 + haze)
                   + 0.13 * studioNoise(flow * 5.3 - haze);

  // The key light is above the frame. Project streaks out from that point.
  float shaft = (q.x + 0.58) / max(0.14, 0.74 - q.y);
  float veil = studioNoise(vec2(shaft * 13.0, uTime * 0.035));
  veil += 0.45 * studioNoise(vec2(shaft * 57.0 + 2.8, uTime * 0.05));
  float blue = studioLobe(vec2((shaft - 0.48) * 2.55, (q.y - 0.5) * 2.28))
             * (0.32 + 0.6 * veil) * (0.38 + haze);
  float amber = studioLobe((q - vec2(0.65, -0.07)) * vec2(2.92, 3.9))
              * (0.21 + 0.92 * haze);
  vec3 color = vec3(0.012, 0.014, 0.039);
  color += vec3(0.037, 0.047, 0.130) * studioLobe(q * vec2(1.7, 2.9)) * (0.54 + haze);
  color += vec3(0.037, 0.316, 0.382) * blue;
  color += vec3(0.341, 0.134, 0.046) * amber;
  float flare = studioLobe(vec2((q.x - 0.755) * 4.7, (q.y - 0.25 * q.x + 0.242) * 13.8));
  color += vec3(0.29, 0.165, 0.039) * flare * haze;

  // Low grazing light catches fine horizontal ridges on the studio floor.
  if (q.y < -0.26) {
    vec2 g = vec2(q.x, q.y + 0.357);
    vec2 grain = g * vec2(31.0, 372.0);
    float rough = 0.62 * studioNoise(grain) + 0.38 * studioNoise(grain * 2.86);
    float streak = smoothstep(0.53, 0.94, rough);
    float pool = studioLobe(g * vec2(2.1, 19.0));
    vec3 reflection = mix(vec3(0.06, 0.33, 0.48), vec3(0.63, 0.28, 0.09),
                          smoothstep(-0.07, 0.28, g.x));
    float light = 0.26 + 0.74 * studioNoise(g * vec2(9.4, 19.0) + 3.8);
    color += reflection * pool * (0.27 + 1.12 * streak) * light * smoothstep(0.26, 0.31, -q.y);
  }

  vec2 edge = 2.0 * vec2(p.x / uAspect, p.y);
  float corners = dot(edge * edge, edge * edge);
  color *= 1.0 - 0.79 * smoothstep(0.35, 1.57, corners);
  color *= 1.0 - 0.61 * smoothstep(0.415, 0.53, abs(p.y));
  return color;
}
`,w=`varying vec2 vUv;

void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  vec2 d = p - uLens.xy;
  float r = max(0.001, uLens.z);
  float q = length(d) / r;
  float z = sqrt(max(0.0, 1.0 - q * q));
  float fade = smoothstep(0.012, 0.10, r) * (1.0 - smoothstep(0.55, 1.3, r));
#ifdef RIM
  float px = 1.0 / uHeight;
  float edge = (q - 1.0) * r;
  if (abs(edge) > 0.09 || fade < 0.001) discard;
  float a = atan(d.y, d.x);
  float wave = sin(3.0 * a + uTime * 0.7) + 0.4 * cos(7.0 * a - uTime);
  float flare = pow(0.5 + 0.5 * cos(2.0 * a + uTime * 0.77), 12.0);
  float inner = abs(edge + 0.011 + 0.008 * wave);
  float split = abs(edge - 0.005 - wave * 0.004);
  float line = 1.0 - smoothstep(0.1 * px, max(0.0017, 1.4 * px), abs(edge));
  float marks = pow(max(0.0, cos(a * 96.0 + uTime * 1.8)), 9.0);
  float ticks = marks * smoothstep(-0.02, -0.015, edge) * (1.0 - smoothstep(-0.009, -0.006, edge));
  vec3 cold = vec3(0.32, 0.85, 1.0);
  vec3 warm = vec3(1.0, 0.55, 0.25);
  vec3 tint = mix(cold, warm, smoothstep(-0.2, 0.79, cos(a + 0.73)));
  vec3 color = tint * (0.50 * line + 0.21 * ticks + 0.21 * exp(-abs(edge) * 126.0));
  color += cold * exp(-inner * 580.0) * (0.26 + 0.15 * wave);
  color += warm * exp(-split * 780.0) * (0.21 - 0.14 * wave);
  color += tint * (exp(-abs(edge) * 53.0) + 1.6 * line) * flare * 0.86;
  gl_FragColor = vec4(color, fade);
#else
  // The lens magnifies the environment towards its centre, with a much
  // steeper change in the grazing rays just inside the boundary.
  vec2 ray = p - d * z * 0.29 * fade;
  vec3 color = studio(ray);
  color += vec3(0.026, 0.12, 0.16) * fade * (1.0 - smoothstep(0.94, 1.0, q))
         * (0.26 + 0.7 * pow(1.0 - z, 1.4) + 0.48 * max(0.0, d.y / r));
  float dist = length(p);
  color += vec3(0.088, 0.37, 0.55) * exp(-5.3 * dist);
  color += vec3(1.0, 0.58, 0.23) * uFlash * (exp(-11.0 * dist) + 0.31 * exp(-abs(p.y) * 200.0 - abs(p.x) * 5.0));
  color += (studioHash(gl_FragCoord.xy) - 0.5) * 0.015;
  gl_FragColor = vec4(color, 1.0);
#endif
}
`,T=`attribute vec4 aA, aB, aC, aFacet, aMotion;
uniform mat3 uPose;
uniform float uScale;
varying vec3 vWorld, vRest;
varying vec4 vFacet;
varying vec3 vEdge;
varying float vFlight;

void main() {
  vec3 bary = vec3(1.0 - position.x - position.y, position.xy);
  vec4 surface = aA * bary.x + aB * bary.y + aC * bary.z;
  vec3 center = (aA.xyz + aB.xyz + aC.xyz) / 3.0;
  vec3 face = cross(aB.xyz - aA.xyz, aC.xyz - aA.xyz);
  face = normalize(face + vec3(0., 0., 1e-10));
  if (face.z < 0.0) face = -face;
  float thick = aFacet.w < 1.5 ? 0.0058 : 0.002;
  vec3 local = surface.xyz - center + face * position.z * thick;
  float age = aMotion.w;
  vec3 axis = normalize(aFacet.xyz - 0.5);
  float angle = (0.6 + aFacet.y * 5.2) * (1.0 - exp(-age * 1.6) + age * 0.14);
  vec3 spun = local * cos(angle) + cross(axis, local) * sin(angle)
            + axis * dot(axis, local) * (1.0 - cos(angle));
  vWorld = (uPose * (center + spun + aMotion.xyz)) * uScale;
  vRest = vec3(abs(surface.x), surface.y, surface.w);
  vEdge = bary;
  vFacet = aFacet;
  vFlight = 1.0 - exp(-age * 2.8);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(vWorld, 1.0);
}
`,E=`uniform float uDispersion;
varying vec3 vWorld, vRest, vEdge;
varying vec4 vFacet;
varying float vFlight;

// Long softboxes and a warm strip behind the sculpture. Narrow lobes
// catch the bevels as each shard spins through the light.
vec3 lights(vec3 r) {
  float band = abs(r.x + 0.42 * r.y + 0.44);
  float gold = abs(r.x - 0.35 * r.y - 0.64);
  vec3 c = vec3(0.055, 0.75, 1.0) * (0.09 + 0.91 * max(0.0, -r.x))
         * (0.58 * exp(-band * 5.5) + 1.5 * exp(-band * 85.0));
  c += vec3(1.0, 0.58, 0.23) * (0.43 * exp(-gold * 5.0) + 1.4 * exp(-gold * 56.0));
  c += vec3(0.82, 0.94, 1.0) * (1.7 * exp(-abs(r.y + 0.13 * r.x - 0.47) * 55.0)
       + 0.75 * exp(-abs(r.y + 0.56) * 32.0));
  return c;
}

void main() {
  vec3 N = normalize(cross(dFdx(vWorld), dFdy(vWorld)));
  vec3 I = normalize(vWorld - cameraPosition);
  vec2 p = (gl_FragCoord.xy / uHeight - vec2(uAspect, 1.0) * 0.5);
  float edge = min(vEdge.x, min(vEdge.y, vEdge.z));
  float bevel = 1.0 - smoothstep(0.009, 0.042, edge);
  vec3 grain = vFacet.xyz - 0.5;
  N = normalize(N + (0.08 + 0.28 * vFlight) * grain);
  float fresnel = 0.055 + 0.945 * pow(1.0 - clamp(dot(-I, N), 0.0, 1.0), 4.0);
  vec3 reflection = lights(reflect(I, N));

  // Trace the transmitted ray into the same environment as the background.
  // Wavelength-dependent indices separate the three outgoing rays.
  vec3 ray = refract(I, N, 1.0 / 1.51);
  vec3 red = refract(I, N, 1.0 / (1.51 - 0.058 * uDispersion));
  vec3 blue = refract(I, N, 1.0 / (1.51 + 0.058 * uDispersion));
  vec2 hit = p + (ray.xy - I.xy) * 0.85;
  vec3 through = studio(hit);
  vec3 bounce = vec3(lights(red).r, lights(ray).g, lights(blue).b);
  float shade = 0.7 + 0.37 * vFacet.y;
  vec3 col = through * (0.85 + fresnel) + reflection * (0.64 + 0.60 * fresnel)
           + bounce * 0.51;

  // Permanent, mirror-symmetric inlays in the unbroken glass. Coordinates
  // travel with the prisms, so the veins meet when time reaches zero.
  vec2 q = vRest.xy - vec2(0.018, 0.044);
  float d = length(q);
  float a = atan(q.y, max(0.002, q.x));
  float front = 1.0 - step(0.5, vFacet.w);
  float sector = a * mix(6.6, 8.15, front) + d * (0.3 + front)
               + 0.21 * sin(a * 6.0 - d * 4.1);
  float vein = abs(fract(sector) - 0.5);
  float width = clamp(fwidth(sector) * 0.5, 0.005, 0.086);
  float line = 1.0 - smoothstep(0.012, 0.021 + width, vein);
  float rim = vRest.z;
  float arc = rim + 0.047 * cos(sector * 6.28318);
  float trim = exp(-abs(arc - 0.686) * 85.0) + exp(-abs(rim - 0.978) * 90.0);
  float ocelli = length(vec2(vein - 0.5, (rim - 0.83) * 3.2));
  float pearl = 1.0 - smoothstep(0.10, 0.23, ocelli);
  vec3 tint = mix(vec3(0.11, 0.085, 0.37), vec3(0.015, 0.73, 0.90),
                  smoothstep(-0.15, 0.78, sin(a * 3.1 + d * 4.9 - 2.2)));
  tint = mix(tint, vec3(0.17, 0.24, 0.68), 0.68 * smoothstep(0.32, 0.91, rim));
  vec3 amber = vec3(1.0, 0.66, 0.29);
  float assembled = 1.0 - smoothstep(0.02, 0.86, vFlight);
  float band = smoothstep(0.65, 0.75, arc);
  col *= shade * mix(1.0, 0.45, assembled * band);
  col += tint * (0.18 + 0.49 * assembled) * (0.38 + vFacet.x * 0.75) * (1.0 - 0.78 * band);
  col *= 1.0 - assembled * 0.77 * (1.0 - smoothstep(0.035, 0.075 + width, vein));
  col += amber * (0.65 * line + trim * 0.91) * (0.34 + 0.66 * assembled);
  col += vec3(0.68, 0.97, 1.0) * pearl;
  if (vFacet.w > 1.5) {
    col = reflection + amber * (0.32 + 0.48 * vFacet.x + 0.31 * sin(q.y * 103.0));
    if (vFacet.w > 2.5) col += amber * 0.48;
  }
  col += (vec3(0.28, 0.69, 0.87) * (0.045 + 0.4 * vFlight) + 0.35 * reflection) * bevel;
  col += vec3(0.13, 0.37, 0.5) * fresnel;
  float seam = abs(length(p - uLens.xy) - uLens.z);
  col += vec3(0.33, 0.81, 1.0) * (0.27 * exp(-seam * 62.0) * smoothstep(0.0, 0.04, uLens.z));
  col += amber * uFlash * exp(-3.2 * d);
  gl_FragColor = vec4(col, 1.0);
}
`,D=2.56,O=4.8,k=`
  uniform float uTime, uAspect, uHeight, uFlash;
  uniform vec3 uLens;
`,A=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;function j(e,t,n,r){let a=e.length/3,o=new Float32Array(a),s=new Float32Array(a*3),l=new Float32Array(a),u=new Float32Array(a*4),d=r?new h(u,4):new i(u,4);d.setUsage(c);for(let i=0;i<a;i++){let a=i*3,o=e[a],c=e[a+1],u=Math.hypot(o,c),d=r?0:t[i*4+3],f=Math.atan2(c,o)+(n()-.47)*1.98,p=r?.46+n()*1.85:(.055+1.32*n()**2.2)*(d>=2?.43:1);s[a]=Math.cos(f)*p,s[a+1]=Math.sin(f)*p*.73+.16*n(),s[a+2]=(2.1*n()-.92)*p,l[i]=.68+.34*u+n()*.22}function f(){for(let e=0;e<a;e++)o[e]=-l[e];u.fill(0)}f();function p(t,n,r,i){let c=r*r,l=1/Math.max(1e-5,c),f=1-Math.exp(-6.6*t);for(let r=0;r<a;r++){let a=3*r,d=4*r,p=e[a]-n.x,m=e[a+1]-n.y,h=e[a+2]-n.z,g=p+u[d],_=m+u[d+1],v=h+u[d+2],y=Math.min(p*p+m*m+h*h,g*g+_*_+v*v),b=o[r];if(y>=c||b<0)b+=t;else{let e=Math.min(1,(1-y*l)*4),n=(b+.32)*f;b=Math.max(0,b+(1-e)*t-e*n)}o[r]=b,b=Math.max(o[r],0);let x=(1-Math.exp(-2.05*b))*i,S=x*(.068+.033*s[a+2]),C=r*23.17+b*.67;u[d]=s[a]*x+S*Math.sin(C),u[d+1]=s[a+1]*x+S*Math.cos(C)-.126*x*x,u[d+2]=s[a+2]*x+.11*x*Math.sin(C*.68),u[d+3]=b}d.needsUpdate=!0}return{motion:d,reset:f,step:p}}function M({aspect:i,preview:a=!1,mobile:c=!1}){let d=90723,f=()=>(d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296),p={radius:.62,speed:1,power:1,dispersion:1},h=new u,g=new r,_=new t,v=new o,y=new o,b={uTime:{value:0},uHeight:{value:300},uAspect:{value:i},uLens:{value:y},uPose:{value:h},uScale:{value:1},uFlash:{value:0},uDispersion:{value:1}},M=new s(2,2);function N(e){let t=new l(M,new m({uniforms:b,vertexShader:A,fragmentShader:k+(e?``:C)+w,defines:{RIM:e},depthTest:!1,depthWrite:!1,transparent:e,blending:e?2:0}));return t.frustumCulled=!1,t.renderOrder=e?2:-1,t}let{geometry:P,centers:F}=x(a,f),I=j(F,P.attributes.aFacet.array,f,!1);P.setAttribute(`aMotion`,I.motion);let L=new l(P,new m({uniforms:b,vertexShader:T,fragmentShader:k+C+E,side:2}));L.frustumCulled=!1;let R=a?740:c?1800:3200,z=new Float32Array(R*3),B=new Float32Array(R*3);for(let e=0;e<R;e++){let t=3*Math.floor(f()*P.instanceCount),n=3*e,r=f(),i=r>.71?1.25:.025;for(let e=0;e<3;e++)z[n+e]=F[t+e]+(f()-.5)*2*i;B[n]=r,B[n+1]=f(),B[n+2]=f()}let V=j(z,B,f,!0),H=S(z,V.motion,B,b,k),U=new n,W=window.matchMedia(`(prefers-reduced-motion: reduce)`),G=0,K=!1,q=!1,J=0,Y=0;function X(e,t){b.uAspect.value=e,b.uHeight.value=t;let n=Math.min(1,e*1.02);y.multiplyScalar(n/b.uScale.value),b.uScale.value=n}X(i,300);function Z(e,t,n){U.set(e,t),K=!0,q=n}function Q(){K=q=!1,J=1.1}function $(){I.reset(),V.reset(),G=Y=J=b.uTime.value=0,K=q=!1,y.set(0,0,0)}function ee(t,n){a&&W.matches&&(n=0);let r=n*p.speed,i=b.uTime.value+=r,o=b.uScale.value,s=o/D;J=Math.max(0,J-n);let c=K||J>0;G+=r,c&&r>0&&(G=Math.min(G,2.3)),G>=9&&(I.reset(),V.reset(),G=0),_.set(.09*Math.cos(i*.57),-.22+.24*Math.sin(i*.48),-.12+.072*Math.sin(.76*i)),h.setFromMatrix4(g.makeRotationFromEuler(_));let l=e.smoothstep,u=l(G,2.45,6.7),d=l(G,6.9,8.15),f=l(G,1.4,2.12);Y=e.damp(Y,+!!q,q?2.1:6,n);let m=c?U.x:(-.43+u*.93)*s*(1-d),x=c?U.y:(.05+.15*Math.cos(.93*G-2.2))*s*(1-d),S=p.radius*s,C=c?S+Y*(Math.hypot(m,x)+1.7*s):f*(S*1.21+d*1.4*s),w=1-Math.exp(-n*(c?22:6));y.x+=(m-y.x)*w,y.y+=(x-y.y)*w,y.z+=(C-y.z)*w;let T=(1-.18*o/O)/s;v.set(y.x*T,y.y*T,.18).applyMatrix3(h.transpose()),h.transpose(),b.uFlash.value=Math.exp(-Math.abs(G-.86)*12),b.uDispersion.value=p.dispersion,I.step(r,v,y.z/s,p.power),V.step(r,v,y.z/s,p.power)}return{camera:{fov:e.radToDeg(2*Math.atan(D/(2*O))),position:[0,0,O],target:[0,0,0]},objects:[N(!1),L,H,N(!0)],background:132103,params:p,update:ee,resize:X,setPointer:Z,leave:Q,restart:$}}export{M as t};