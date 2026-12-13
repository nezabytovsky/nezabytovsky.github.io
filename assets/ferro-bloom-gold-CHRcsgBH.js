import{B as e,Dt as t,M as n,N as r,Ot as i,Q as a,S as o,U as s,c,et as l,ft as u,ht as d,k as f,s as p,w as m}from"./three.module-CgB8PgLo.js";var h=`uniform float uTime, uBloom, uPull;
uniform vec2 uFocus;
varying vec3 vWorld, vN;
varying vec3 vFinish;
#ifdef NEEDLE
attribute vec4 aRoot;
#endif

#ifdef PETALS
// One pair of attributes for each leaf. Needles use the same pair with
// a larger divisor, so their bases follow the deforming skin exactly.
attribute vec4 aTip, aShape;
vec3 leaf(float t, float side, float face) {
  float tier = aShape.x;
  float mid = max(.0001, sin(3.141593*t));
  float bend = aShape.y * (1.-t*t);
  vec2 dir = mat2(cos(bend),sin(bend),-sin(bend),cos(bend))*aTip.xy;
  float width = aShape.z * pow(mid,.74) * (.79+.42*t);
  float r = mix(.18,aTip.z,t) + (.08+.18*tier)*mid;
  float height = mix(-.74+.94*tier,aTip.w,t) + mid*(.35-.69*tier + .10*aShape.w);
  // A convex midrib, concave flanks and a rolled edge on a closed section.
  height += width*(.55*side*side+.14*exp(-19.*side*side)+.18*face
                  + (.17+.31*t+.16*aShape.w)*side*(1.-.78*uBloom));
  return vec3(r*dir + width*side*vec2(-dir.y,dir.x),height);
}
#endif

// Softened attraction in the camera plane. Account for perspective before
// taking the gradient, including on the parts of the flower nearest us.
vec3 field(vec3 p) {
  vec2 delta = uFocus * (1.-.1*p.z) - p.xy;
  float a = uPull / (1. + .64*uPull + .94*dot(delta,delta));
  return a * vec3(1.48*delta,1.);
}

void main() {
  vec3 p,n;
  mat3 basis = mat3(modelMatrix);
#ifdef PETALS
#ifndef NEEDLE
  float t = clamp(uv.x,.0001,.9999);
  float phi = uv.y*6.2831853;
  float side = cos(phi);
  vec3 pos = leaf(t,side,sin(phi));
  vec3 across = leaf(t,cos(phi+.004),sin(phi+.004))-leaf(t,cos(phi-.004),sin(phi-.004));
  vec3 along = leaf(min(1.,t+.001),side,sin(phi))-leaf(max(.0,t-.001),side,sin(phi));
  p = (modelMatrix*vec4(pos,1.)).xyz;
  vec3 force = field(p);
  vec3 u = basis*along;
  vec3 v = basis*across;
  n = normalize(cross(v+field(p+v)-force, u+field(p+u)-force));
  p += force;
  float lip = smoothstep(.972,.999,abs(side));
  float vein = 1.-smoothstep(.0,.046,abs(side));
  float glint = exp(-128.*pow(abs(t-1.6*uBloom+.29),2.));
  float gold = .012+.92*lip+.55*vein+smoothstep(.945,1.,t) + .35*glint;
  float ao = .07+.93*smoothstep(.22,.96,t);
  vFinish = vec3(ao*(.76+.24*abs(side))+.2*glint, gold, .175+.04*aShape.x);
#else
  float t = aRoot.x, side = aRoot.y;
  vec3 pos = leaf(t,side,sqrt(1.-side*side));
  p = (modelMatrix*vec4(pos,1.)).xyz;
  vec3 radial = vec3(normalize(pos.xy),0.);
  vec3 dir = (.34 + .77*t - .28*aShape.x)*radial + vec3(0.,0.,.78);
  dir += vec3(-radial.y,radial.x,0.)*(.60*side-.16);
  vec3 attraction = field(p);
  p += attraction;
  float lift = .86+.16*sin(aShape.w*2.+t*9.+uTime*2.7)-.25*uBloom;
  float height = aRoot.w*lift;
  vec3 axis = normalize(basis*dir+attraction*1.72);
  height += length(attraction)*(.16+.51*aRoot.z)*aRoot.w*3.;
  float radius = (.023+.104*aRoot.w)*(1.-.14*uBloom);
#endif
#elif defined(NEEDLE)
  vec3 dir = aRoot.xyz;
  p = (modelMatrix*vec4(.57*dir+vec3(0.,0.,.67),1.)).xyz;
  vec3 attraction = field(p);
  p += attraction;
  vec3 axis = normalize(basis*dir + 1.13*attraction);
  float height = aRoot.w*(.94+.23*sin(12.*dir.z+uTime*2.)+.05*uBloom)+.39*length(attraction);
  float radius = .084;
#else
  p = (modelMatrix*vec4(.573*position+vec3(0.,0.,.67),1.)).xyz;
  p += field(p);
  n = basis*position;
  vFinish = vec3(.32,.68,.26);
#endif
#ifdef NEEDLE
  vec3 x = normalize(cross(axis,abs(axis.z)<.92 ? vec3(0.,0.,1.) : vec3(0.,1.,0.)));
  vec3 y = cross(axis,x);
  p += radius*(position.x*x + position.y*y) + axis*(height*position.z-.009);
  n = normalize(normal.x*x + normal.y*y + normal.z*(radius/height)*axis);
  float point = smoothstep(.66,.97,position.z);
  float gold = .005+.58*point;
  float ao = .12+.88*smoothstep(.02,.91,position.z);
  #ifdef PETALS
    ao *= (.28+.72*smoothstep(.30,.9,t));
    gold *= .5+.5*aRoot.z;
  #else
    gold = .059+.88*point+.68*smoothstep(.84,1.,dir.z);
  #endif
  vFinish = vec3(ao, gold, .195);
#endif
  vWorld = p;
  vN = n;
  gl_Position = projectionMatrix*viewMatrix*vec4(p,1.);
}
`,g=`uniform float uGold;
varying vec3 vWorld, vN, vFinish;

// Analytical HDR studio. Rougher surfaces see wider, dimmer softboxes.
float strip(vec3 r,vec3 axis,vec3 up,vec2 size,float blur) {
  vec3 right = normalize(cross(up,axis));
  vec2 p = abs(vec2(dot(r,right),dot(r,cross(axis,right)))) - size*dot(r,axis);
  return 1.-smoothstep(-blur,blur,max(p.x,p.y));
}
vec3 environment(vec3 r, float blur) {
  float top = strip(r,normalize(vec3(-.44,.88,.14)),vec3(1.,.52,.07),vec2(.13,1.52),.105+blur);
  float left = strip(r,normalize(vec3(-.98,.12,-.14)),vec3(.17,.95,.18),vec2(.108,1.6),.075+blur);
  float warm = strip(r,normalize(vec3(.82,.34,-.32)),vec3(-.66,1.,-.24),vec2(.214,1.35),.115+blur);
  float wire = strip(r,normalize(vec3(.41,-.49,.78)),vec3(.98,.28,.1),vec2(.062,.93),.052+blur);
  float rim = smoothstep(.817,.999,-r.z);
  float floorLight = exp(-20.*abs(r.y+.65-.23*r.x));
  vec3 cool = vec3(.030,.042,.062)*(.5+max(0.,r.y)) + vec3(.11,.14,.19)*pow(max(r.y,0.),3.);
  cool += vec3(.76,.87,1.)*(4.9*top+2.55*left+1.05*rim);
  vec3 amber = vec3(1.,.51,.115)*(9.7*warm+7.6*wire+1.2*floorLight+3.4*rim*max(.0,r.x+.35));
  return cool + amber*uGold;
}

// Cook-Torrance GGX with Smith masking and Schlick Fresnel, in linear light.
vec3 specular(vec3 n,vec3 v,vec3 l,vec3 f0,float a2,float nv) {
  vec3 h = normalize(v+l);
  float nl = max(0.,dot(n,l));
  float nh = max(.0,dot(n,h));
  float d = 1.+(a2-1.)*nh*nh;
  float D = a2/(3.14159*d*d);
  float G = .5/max(.001,nl*sqrt(nv*nv*(1.-a2)+a2)+nv*sqrt(nl*nl*(1.-a2)+a2));
  vec3 F = f0+(1.-f0)*pow(clamp(1.-dot(v,h),0.,1.),5.);
  return D*G*F*nl;
}

vec3 metal(vec3 world,vec3 normal,vec3 finish) {
  vec3 v = normalize(cameraPosition-world);
  vec3 n = normalize(normal);
  if(dot(n,v)<0.) n=-n;
  float nv = clamp(dot(n,v),.001,1.);
  // Broaden sub-pixel highlights at grazing angles on the spines.
  float spread = min(.43,length(fwidth(n))*.26);
  float rough = finish.z+spread*.64;
  float a2 = rough*rough*rough*rough;
  float gold = clamp(finish.y*uGold,0.,1.);
  vec3 f0 = mix(vec3(.042,.049,.063),vec3(.96,.54,.128),gold);
  vec3 F = f0+(1.-f0)*pow(1.-nv,5.);
  vec3 r = reflect(-v,n);
  vec3 color = F*environment(r,rough*rough*1.9);
  color += vec3(1.,.67,.31)*uGold*specular(n,v,normalize(vec3(.65,.72,.26)),f0,a2+.0008,nv)*2.1;
  color += vec3(.81,.90,1.)*specular(n,v,normalize(vec3(-.5,.57,.78)),f0,a2+.004,nv)*.84;
  color *= finish.x/(1.+3.*spread);
  // Filmic shoulder and display conversion, shared by page and card.
  color = (color*(2.51*color+.03))/(color*(2.43*color+.59)+.14);
  return pow(clamp(color,0.,1.),vec3(.4545));
}

#ifndef METABALL
void main() {
  gl_FragColor = vec4(metal(vWorld,vN,vFinish),1.);
}
#endif
`,_=`uniform vec2 uView;
uniform float uTime,uBloom,uGold;
varying vec2 vUv;
void main(){
  vec2 p = (vUv-.5)*uView;
  vec2 q = p-vec2(-1.9,1.3);
  vec2 w = p-vec2(2.2,.6);
  float soft = exp(-.164*dot(q,q));
  float amber = exp(-.196*dot(w,w));
  vec3 c = vec3(.022,.023,.032);
  c += vec3(.121,.173,.213)*soft;
  c += vec3(.34,.20,.076)*amber*uGold;
  c += vec3(.17,.115,.049)*exp(-.144*dot(p,p))*(.5+.7*uBloom);
  float aura = exp(-.28*dot(p-vec2(.6,1.9),p-vec2(.6,1.9)));
  c += aura*uGold*vec3(.14,.098,.039)*(.8+.2*sin(uTime*.72));
  c *= 1.-.73*smoothstep(.22,.74,length(vUv-.5));
  c += (fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.014;
  gl_FragColor = vec4(c,1.);
}
`,v=`#ifdef VERTEX
attribute vec4 aHead, aTail;
varying vec3 vRay;
varying vec4 vHead, vTail;
varying vec2 vDepth;

void main() {
  vHead = aHead;
  vTail = aTail;
  // Bound the two blobs on the focus plane. Even when the field separates
  // them, only this small patch needs to evaluate the implicit surface.
  vec2 a = aHead.xy/(1.-.1*aHead.z);
  vec2 b = aTail.xy/(1.-.1*aTail.z);
  vec2 p = mix(min(a,b),max(a,b),uv)+position.xy*4.6*aHead.w;
  vRay = vec3(p,-10.);
  vDepth = vec2(projectionMatrix[2].z,projectionMatrix[3].z);
  gl_Position = projectionMatrix*vec4(vRay,1.);
}
#else
varying vec3 vRay;
varying vec4 vHead, vTail;
varying vec2 vDepth;

// Compact metaball field: smooth union and its analytical gradient.
// The neck narrows to a pinch, vanishes and reforms on the return trip.
float fluid(vec3 p, out vec3 normal) {
  vec3 a = p-vHead.xyz, b = p-vTail.xyz;
  float da = length(a), db = length(b);
  float k = vHead.w*.98;
  float h = clamp(.5+.5*(db-vTail.w-da+vHead.w)/k,0.,1.);
  normal = mix(b/max(db,.00001),a/max(da,.00001),h);
  return mix(db-vTail.w,da-vHead.w,h) - k*h*(1.-h);
}
void main() {
  vec3 ray = normalize(vRay);
  vec2 depths = vec2(dot(vHead.xyz-cameraPosition,ray),dot(vTail.xyz-cameraPosition,ray));
  float t = min(depths.x,depths.y);
  float end = max(depths.x,depths.y)+vHead.w*1.3;
  vec3 p = cameraPosition+ray*(t-vHead.w*1.3);
  vec3 n;
  float d = 0.;
  for(int i=0;i<20;i++) {
    d = fluid(p,n);
    if(d < .0006) break;
    p += d*ray;
    if(dot(p-cameraPosition,ray)>end) discard;
  }
  if(d>.001) discard;
  float z = p.z-cameraPosition.z;
  gl_FragDepth = .5-.5*(vDepth.x+vDepth.y/z);
  gl_FragColor = vec4(metal(p,n,vec3(1.,.08,.115)),1.);
}
#endif
`,{clamp:y,smoothstep:b}=e;function x(e,d,f){let m=e.length/4,h=new r,_=new a(1,1);h.index=_.index,h.attributes=_.attributes,h.instanceCount=m;function x(t){let r=new n(new Float32Array(e.length),4);return h.setAttribute(t,r.setUsage(o)),r}let S=x(`aHead`),C=x(`aTail`),w=new s(h,new u({uniforms:d,vertexShader:`#define VERTEX
`+v,fragmentShader:`#define METABALL
`+g+`
`+v}));w.name=`Droplets`,w.frustumCulled=!1;let T=new c,E=new p(S.array,4).setUsage(o);T.setAttribute(`position`,E);let D=new l(T,new u({uniforms:d,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float uTime,uScale,uGold;
      varying float vLight;
      void main() {
        float shift = dot(position,vec3(.8,1.3,1.2));
        float f = max(0.,cos(shift + uTime*1.35));
        vLight = uGold*pow(f,36.);
        gl_Position = projectionMatrix*viewMatrix*vec4(position + vec3(.035,.035,.114),1.);
        gl_PointSize = clamp(uScale*.55*vLight,1.,120.);
      }`,fragmentShader:`
      varying float vLight;
      void main() {
        vec2 q = abs(gl_PointCoord-.5)*2.;
        float star = exp(-55.*min(q.x,q.y)-4.*max(q.x,q.y));
        float halo = exp(-5.*length(q));
        gl_FragColor = vec4(1.,.73,.34,vLight*(star+.55*halo));
      }`}));D.name=`Glints`,D.frustumCulled=!1,w.add(D);let O=Array.from({length:m},()=>({home:new i,kick:new i,age:1,size:.044+.069*f()**2,duration:1.24+.56*f(),spread:f()-.5})),k=new i,A=new t,j=-1;function M(e,t,n,r){let i=(n-j)*.001,a=e.x-A.x,o=e.y-A.y,s=a*a+o*o;if(t&&j>=0&&i>=0&&r>0){if(i<.032&&s<.055)return;let e=Math.sqrt(s),t=e/y(i,.012,.08);if(t>7.5&&e>.22){let n=a/e,i=o/e;for(let e of O){if(e.age<1)continue;let c=e.home,l=c.x/(1-.1*c.z)-A.x,u=c.y/(1-.1*c.z)-A.y,d=y((l*a+u*o)/s,0,1),f=Math.hypot(l-d*a,u-d*o);if(f>1.24)continue;let p=(.8+.34*e.spread)*(1-.59*b(f,.35,1.24)),m=Math.min(3.1,(1.2+.102*t)*p*Math.sqrt(r));e.kick.set(n-i*e.spread,i+n*e.spread,.39+.54*p).multiplyScalar(m),e.age=0}}}A.copy(e),j=n}function N(e){let t=y(e,0,1);return 2.24*Math.sin(Math.PI*t)*Math.exp(-2*t)*(1-b(t,.76,1))}function ee(t,n){let r=d.uPull.value,i=d.uFocus.value;for(let a=0;a<m;a++){let o=4*a,s=O[a],c=s.home.set(e[o]*e[o+2],e[o+1]*e[o+2],e[o+3]).applyMatrix4(t),l=i.x*(1-.1*c.z)-c.x,u=i.y*(1-.1*c.z)-c.y,d=r/(1+.64*r+.94*(l*l+u*u));c.x+=d*1.48*l,c.y+=d*1.48*u,c.z+=d,s.age=Math.min(1,s.age+n/s.duration);let f=N(s.age),p=s.size*(.8+d*.45)+.052*b(f,0,.7);k.copy(c).addScaledVector(s.kick,f);let m=2.8*d*p*(1-f);k.x+=l*m,k.y+=u*m,k.z+=.75*m,S.setXYZW(a,k.x,k.y,k.z,p);let h=.77*N(s.age*1.09-.09);k.copy(c).addScaledVector(s.kick,h),C.setXYZW(a,k.x,k.y,k.z,.52*p)}S.needsUpdate=C.needsUpdate=E.needsUpdate=!0}return{mesh:w,update:ee,sample:M,reset(){j=-1}}}var S=`uniform float uTime, uBloom, uScale, uFilings, uPull, uGold;
uniform vec2 uFocus, uView;
varying vec4 vColor;
varying float vBlur;

const float PI = 3.14159265;
void main(){
  vec3 p;
  float t = uTime, seed = position.z;
  float light = .55+.45*sin(seed*237.+t*1.6);
  float size, opacity;
  if (position.x < 0.) {
    // Suspended dust in front of and behind the plane of focus.
    p = vec3((-position.x-.5)*uView.x,(position.y-.5)*uView.y,seed*9.-5.);
    p.xy += vec2(.15*sin(t*.4+31.*seed),.19*cos(t*.27+40.*seed));
    p.xy *= 1.-p.z*.1;
    vBlur = smoothstep(.3,4.,abs(p.z));
    float glow = pow(fract(seed*285.365),8.);
    size = (.013+.023*light)+vBlur*(.17+.59*glow);
    opacity = (.12+.55*glow)*(.33+.67*light)/(1.+vBlur*9.);
  } else {
    // Filings describe the flux loops. On opening they settle into the
    // twelve gaps in the rosette, in phase with the turning corolla.
    float strand = floor(position.x*24.);
    float f = fract(position.y + t*(.07+.007*mod(strand,4.)));
    float arc = sin(f*PI);
    float jitter = seed-.5;
    float scatter = jitter*(.09+.79*jitter*jitter)*(1.-.86*uBloom);
    float angle = (strand+.5)*PI/6.;
    angle += mix(.96*(f-.5)+.57*arc, .27*cos(PI*f),uBloom);
    float height = mix(2.42+.7*sin(strand*147.32+t*.32),2.64-.24*step(12.,strand),uBloom);
    float radius = .61+height*arc+scatter;
    p = vec3(radius*cos(angle),radius*sin(angle),-.35+.76*cos(PI*f)+scatter);
    p = (modelMatrix*vec4(p,1.)).xyz;
    vec2 delta = uFocus*(1.-.1*p.z)-p.xy;
    float magnet = uPull/(1.+dot(delta,delta));
    p.xy += magnet*(1.9*delta+.63*vec2(-delta.y,delta.x));
    p.z += .8*magnet;
    float speck = pow(fract(seed*781.31),16.);
    size = .011+.027*speck;
    opacity = (.17+.58*speck)*(.33+.67*light)*arc*(.55+uBloom*.88+magnet);
    vBlur = .0;
  }
  vec3 gold = mix(vec3(1.,.51,.13),vec3(1.,.92,.69),light*light);
  vec3 color = mix(vec3(.58,.68,.88),gold,min(1.,uGold));
  vColor = vec4(color,opacity*uFilings);
  vec4 mv = viewMatrix*vec4(p,1.);
  gl_Position = projectionMatrix*mv;
  gl_PointSize = clamp(size*uScale*10./(-mv.z),1.,180.);
}
`,C=`varying vec4 vColor;
varying float vBlur;
void main() {
  vec2 p = (gl_PointCoord-.5)*2.;
  float r = dot(p,p);
  float crisp = 1.-smoothstep(.0,.97,r);
  float bokeh = .66*(1.-smoothstep(.51,1.,r)) + .3*exp(-76.*(r-.54)*(r-.54));
  gl_FragColor = vec4(vColor.rgb,vColor.a*mix(crisp,bokeh,vBlur));
}
`,{damp:w,lerp:T,smoothstep:E,clamp:D,radToDeg:O}=e,k=2*Math.PI,A=12,j=4*A;function M(e,t){let n=new r;return n.index=e.index,n.attributes=e.attributes,n.instanceCount=t,n}function N(e){let t=[[1.24,-.03],[.78,.07],[.46,.26],[.19,.68],[.073,.96],[0,1]],n=[],r=[],i=[];t.forEach(([a,o],s)=>{let[c,l]=t[Math.max(s-1,0)],[u,d]=t[Math.min(s+1,t.length-1)];for(let t=0;t<e;t++){let f=Math.cos(k*t/e),p=Math.sin(k*t/e);n.push(a*f,a*p,o);let m=a?d-l:0;r.push(m*f,m*p,c-u);let h=s*e+t,g=s*e+(t+1)%e;s&&(i.push(h-e,g-e,h),a&&i.push(h,g-e,g))}});let a=new c;return a.setAttribute(`position`,new m(n,3)),a.setAttribute(`normal`,new m(r,3)),a.setIndex(i),a}function ee(e,t){let n=[];for(let r=0;r<j;r++)for(let r=0;r<e;r++){let i=r/(e-1),a=.26+.73*i,o=Math.sin(Math.PI*i);for(let e=-2;e<=2;e++){let r=t(),s=Math.abs(e),c=(.155+.2*r*r+.055*o)*(1-.33*s)*(.63+.37*i);n.push(a-.027*s,e*(.28+.09*o)+.045*(t()-.5),r,c)}}return new Float32Array(n)}function te(e,t){let n=[];for(let r=0;r<e;r++){let i=1-1.35*(r+.5)/e,a=Math.sqrt(1-i*i),o=2.39996323*r;n.push(a*Math.cos(o),a*Math.sin(o),i,.17+.19*t()+.055*i)}return new Float32Array(n)}function P({aspect:e,preview:r=!1,mobile:i=!1,reduced:m=!1}){let v={position:[0,0,10],target:[0,0,0],fov:34},y={speed:1,field:1,gold:1,filings:1,auto:!m&&!r},b=7941;function P(){return b=Math.imul(1664525,b)+1013904223|0,(b>>>0)/4294967296}let F=new t,I=new t,L=new t,R={uTime:{value:0},uBloom:{value:0},uView:{value:F},uFocus:{value:I},uPull:{value:0},uGold:{value:1},uFilings:{value:1},uScale:{value:1}},z=new s(new a(2,2),new u({uniforms:R,depthTest:!1,depthWrite:!1,fragmentShader:_,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy,0.,1.);
      }`}));z.name=`Studio`,z.renderOrder=-1,z.frustumCulled=!1;let B=new f;function V(e,t,n){let r=new s(t,new u({uniforms:R,defines:n,vertexShader:h,fragmentShader:g}));return r.name=e,r.frustumCulled=!1,B.add(r),r}let H=i||r,ne=r?5:i?10:16,U=M(new a(1,1,H?27:46,H?18:32),j),re=new Float32Array(4*j),ie=new Float32Array(4*j),W=M(N(r?5:i?6:8),j*ne*5),ae=[U,W];for(let e of ae){let t=e.instanceCount/j;e.setAttribute(`aTip`,new n(re,4,!1,t).setUsage(o)),e.setAttribute(`aShape`,new n(ie,4,!1,t).setUsage(o))}W.setAttribute(`aRoot`,new n(ee(ne,P),4)),V(`Petals`,U,{PETALS:1}).material.side=1,V(`Needles`,W,{PETALS:1,NEEDLE:1}),V(`Heart`,new d(1,H?24:48,H?16:32),{});let G=M(N(H?7:12),r?100:217);G.setAttribute(`aRoot`,new n(te(G.instanceCount,P),4)),V(`Crown`,G,{NEEDLE:1});let K=x(re,R,P),oe=new c,se=r?3400:i?8600:15200,q=new Float32Array(se*3);for(let e=0;e<se;e++)q[e*3]=P()*(e%19?1:-1),q[e*3+1]=P(),q[e*3+2]=P();oe.setAttribute(`position`,new p(q,3));let J=new l(oe,new u({uniforms:R,vertexShader:S,fragmentShader:C,transparent:!0,depthWrite:!1,blending:2}));J.name=`Filings`,J.frustumCulled=!1,B.add(J);let Y=0,X=0,Z=0,Q=!1,ce=!1,$=!1;function le(e,t){let n=F.x,a=F.y;F.y=Math.max(6.65,7.24/e),F.x=F.y*e,$&&(L.set(L.x*F.x/n,L.y*F.y/a),I.copy(L)),R.uScale.value=t/F.y*(r?1.8:i?1.28:1),v.fov=2*O(Math.atan(F.y/20)),K.reset()}function ue(e,t,n=!0,r=performance.now()){X=0,L.set((e-.5)*F.x,(.5-t)*F.y),$||I.copy(L),K.sample(L,n,r,y.field),$=!0}function de(e){Q=e,X=0}function fe(){$=Q=!1,K.reset()}function pe(){ce=!me(),X=0}function me(){return ce||Q||y.auto&&X>7&&X<11}function he(e,t){let n=t*y.speed;(!m||y.auto)&&(Y+=n),X=y.auto&&!ce&&!Q?(X+n)%16:0,Z=D(Z+n*(me()?.76:-.64),0,1);let r=E(Z,0,1);I.lerp(L,1-Math.exp(-20*t));let i=1.65*y.field/(1+y.field)*(1-.72*r),a=w(R.uPull.value,$?i:0,14,t);R.uTime.value=Y,R.uBloom.value=r,R.uPull.value=a,R.uGold.value=y.gold,R.uFilings.value=y.filings,J.visible=y.filings>0;let o=1-.94*r;B.rotation.set((-.46+.16*Math.sin(.28*Y))*o,(.19+.23*Math.cos(.32*Y))*o,.1*Y+.11+.35*r,`YXZ`),B.position.y=.035*Math.sin(Y*.7);for(let e=0;e<j;e++){let t=Math.floor(e/A),n=t/3,r=E(Z,.21*n,.79+.21*n),i=(e%A+t%2*.5)*k/A,a=i*3+t*1.67+Y*1.18,o=Math.sin(a),s=i+(1-r)*(.57*n+.05*o)+r*(t%2?-.52:.52),c=2.51-1.42*n+.085*o,l=-.29+1.91*n+.14*Math.cos(a);U.attributes.aTip.setXYZW(e,Math.cos(s),Math.sin(s),T(c,2.93-1.6*n,r),T(l,-.35+1.31*n,r)),U.attributes.aShape.setXYZW(e,n,T(.56+.1*o,t%2?-.19:.19,r),(.57-.29*n)*(1-.32*r),o)}for(let e of ae)e.attributes.aTip.needsUpdate=!0,e.attributes.aShape.needsUpdate=!0;B.updateMatrix(),K.update(B.matrix,n)}return le(e,300),he(0,0),{params:y,camera:v,objects:[z,B,K.mesh],background:526085,get actionLabel(){return me()?`Fold`:`Bloom`},resize:le,pointer:ue,hold:de,leave:fe,pulse:pe,update:he}}export{P as createFerroBloomGold};