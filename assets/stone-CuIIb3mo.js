import{A as e,D as t,E as n,G as r,I as i,N as a,U as o,_t as s,a as c,c as l,gt as u,j as d,l as f,m as p,nt as m,rt as h,u as g,x as _,yt as v}from"./three.module-dOS8uL68.js";var y=`uniform float uStoneHeight, uGapWidth, uEdgeRolloff, uGapRandomness;
varying vec3 vWorld, vNormal;
varying vec4 vStone;
varying float vBed;
#ifdef PAVER
attribute vec2 iCenter;
attribute vec4 iRandom, radius0, radius1, radius2, radius3, radius4, radius5;
attribute float station;
float outline(int i) {
  vec4 groups[6]=vec4[6](radius0,radius1,radius2,radius3,radius4,radius5);
  int k=(i+24)%24;
  return groups[k/4][k%4];
}
#endif

float streetBed(vec2 p) {
  vec2 q=vec2(dot(p,vec2(0.89,-0.46)),dot(p,vec2(0.46,0.89)));
  q.y-=0.25*sin(q.x*1.52+0.4) + 0.11*cos(q.x*2.7);
  vec2 mainBasin=(q-vec2(0.25,0.0))/vec2(2.90,1.32);
  vec2 side=(q-vec2(-1.55,0.68))/vec2(1.28,0.56);
  return 0.060+0.014*sin(p.x*2.1-p.y)
       -0.46*exp(-1.30*dot(mainBasin,mainBasin))-0.21*exp(-dot(side,side));
}

vec2 coursePosition(vec2 p) {
  return p + uGapRandomness*vec2(0.13*sin(p.y*0.86),
     0.15*sin(p.x*0.79+p.y*0.41)+0.052*sin(1.86*p.x-p.y*0.36));
}

void main() {
  vec3 p=position;
  vStone=vec4(0.0);
  vNormal=vec3(0,1,0);
#ifdef PAVER
  int i=int(station);
  float r=outline(i), dr=(outline(i+1)-outline(i-1))*1.910;
  float roll=(0.12-uEdgeRolloff)*0.58*smoothstep(0.50,0.95,p.y);
  float radialScale=(1.0-uGapWidth*0.84)*(1.0+roll);
  vec2 local=position.xz*r*radialScale;
  vec2 world=coursePosition(iCenter+local);
  float floorY=streetBed(world);
  float base=mix(floorY,streetBed(coursePosition(iCenter)),0.64*smoothstep(0.0,0.85,position.y));
  float height=uStoneHeight*(0.66+0.48*iRandom.w);
  vec2 tilt=vec2(iRandom.y-0.5,iRandom.z-0.5)*0.10;
  float phase=iRandom.x*31.4;
  vec2 split=vec2(cos(phase),sin(phase));
  float cut=dot(local,split)-r*0.50;
  float cutSlope=0.15*(0.30+iRandom.z)*smoothstep(0.52,0.93,position.y);
  vBed=floorY+0.38*uStoneHeight;
  p=vec3(world.x,base+position.y*height+dot(tilt,local)-max(cut,0.0)*cutSlope,world.y);
  tilt-=split*cutSlope*smoothstep(-0.02,0.035,cut);
  vec2 outward=vec2(cos(station*0.2617994),sin(station*0.2617994));
  vec2 contourNormal=outward-vec2(-outward.y,outward.x)*dr/r;
  vec2 horizontal=contourNormal*length(normal.xz)/(r*radialScale)-normal.y/height*tilt;
  vNormal=normalize(vec3(horizontal.x,normal.y/height,horizontal.y));
  vStone=iRandom;
#else
  #ifdef BED
    // Keep most bed vertices near the puddle where the elevation varies.
    p.xz*=1.0+0.013*p.xz*p.xz;
  #endif
  vBed=streetBed(p.xz)+0.38*uStoneHeight;
  #ifdef BED
    p.y=vBed;
  #else
    p.y=0.0;
  #endif
#endif
  vWorld=p;
  #ifdef HEIGHT_PASS
    gl_Position=vec4(p.xz/8.0,-p.y*0.5,1.0);
  #else
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.0);
  #endif
}
`,b=`varying vec3 vWorld, vNormal;
varying vec4 vStone;
varying float vBed;
uniform sampler2D uFacade, uHeights;
uniform float uTime;

float hash(vec2 p) {
  vec3 q=fract(vec3(p.xyx)*vec3(0.1031,0.1030,0.0973));
  q+=dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise2(vec2 p) {
  vec2 i=floor(p),f=fract(p);
  f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.0),f.x),f.y);
}
vec2 noiseGradient(vec2 p) {
  vec2 i=floor(p),f=fract(p),s=f*f*(3.0-2.0*f);
  float a=hash(i), b=hash(i+vec2(1,0)), c=hash(i+vec2(0,1)), d=hash(i+1.0);
  return 6.0*f*(1.0-f)*vec2(mix(b-a,d-c,s.y),mix(c-a,d-b,s.x));
}
float elevation(vec2 p) {
  return (texture2D(uHeights,p/16.0+0.5).r-0.38)/0.65;
}
float contactShadow(vec3 p) {
  const vec2 towardLight=vec2(-0.43,-0.90);
  float near=elevation(p.xz+towardLight*0.11)-p.y-0.030;
  float far=elevation(p.xz+towardLight*0.29)-p.y-0.093;
  float occlusion=0.56*smoothstep(0.0,0.10,near)+0.44*smoothstep(0.0,0.18,far);
  return occlusion*(1.0-smoothstep(7.5,8.0,max(abs(p.x),abs(p.z))));
}

#ifdef WATER
// A small curled leaf rests on the surface. The passing crest rocks its tip.
vec4 fallenLeaf(vec2 p,float wave) {
  vec2 q=mat2(0.82,-0.572,0.572,0.82)*(p-vec2(-0.98,0.63));
  q.y-=wave*0.09;
  float x=q.x/0.183;
  float axis=0.013*(x*x-0.30)+0.010*x;
  float y=q.y-axis;
  float width=0.093*pow(max(0.0,1.0-x*x),0.83)*(1.0-0.31*x);
  width*=0.95+0.05*cos(39.0*x+sign(y)*0.63);
  float aa=max(fwidth(y),0.0012);
  float silhouette=(1.0-smoothstep(-aa,aa,abs(y)-width))*(1.0-smoothstep(0.98,1.0,abs(x)));
  float stem=(1.0-smoothstep(0.003,0.003+aa,abs(y)))*smoothstep(-1.48,-1.43,x)*(1.0-smoothstep(-0.96,-0.92,x));
  float folded=smoothstep(-0.003,0.006,y);
  float stains=noise2(q*52.0)*0.63+noise2(q*134.0)*0.37;
  vec3 copper=mix(vec3(0.39,0.211,0.109),vec3(0.62,0.37,0.172),folded);
  copper*=0.70+0.59*stains;
  float veinPos=x-abs(y)*8.4;
  float veins=1.0-smoothstep(0.018,0.125,abs(fract(4.0*veinPos)-0.5));
  copper+=vec3(0.115,0.087,0.035)*veins*(1.0-smoothstep(0.3,1.0,abs(y)/max(width,0.001)));
  copper+=vec3(0.23,0.16,0.071)*(1.0-smoothstep(0.001,0.004+aa,abs(y)));
  return vec4(mix(copper,vec3(0.44,0.27,0.13),stem),max(silhouette,stem));
}
#endif

// Reflected rays actually meet the offscreen facade. On a sloping bevel a pane
// becomes a streak; across coplanar water the mouldings line up continuously.
vec3 environment(vec3 origin, vec3 ray, float rough) {
  const vec3 center=vec3(-0.49,5.95,-8.1);
  const vec3 wallNormal=vec3(-0.49,0.0,0.872);
  vec3 sky=mix(vec3(0.16,0.26,0.34),vec3(0.42,0.55,0.65),
               smoothstep(-0.12,0.8,ray.y));
  sky+=vec3(0.11,0.063,0.031)*smoothstep(0.15,0.85,-ray.x)*sky.g;
  float facing=-dot(ray,wallNormal);
  float dist=dot(origin-center,wallNormal)/max(facing,0.001);
  vec3 hit=origin+ray*dist-center;
  vec2 uv=vec2(dot(hit,vec3(0.872,0,0.49))/16.0+0.5,hit.y/16.8+1.0/3.0);
  float building=smoothstep(0.04,0.40,facing)*(1.0-smoothstep(0.94,1.04,uv.y));
  // Filter the source by material roughness, independent of neighbouring
  // pixels whose normals may point at quite different parts of the facade.
  vec3 facade=textureLod(uFacade,clamp(uv,vec2(0.002),vec2(0.998)),0.85+rough*7.9).rgb;
  vec2 glow=(uv-vec2(0.50,0.34))/vec2(0.19,0.22);
  facade+=vec3(0.10,0.046,0.010)*exp(-1.65*dot(glow,glow));
  return mix(sky,facade,building);
}

void main() {
  vec2 p=vWorld.xz;
  vec3 view=normalize(cameraPosition-vWorld);
  vec3 color;
  float alpha=1.0;
#ifdef BED
  vec2 bed=p*49.0;
  float grains=noise2(bed)+0.40*noise2(bed*2.7);
  float silt=noise2(p*4.2);
  color=mix(vec3(0.080,0.087,0.096),vec3(0.20,0.193,0.178),silt);
  color*=0.68+0.47*grains;
  color+=vec3(0.10,0.076,0.043)*smoothstep(0.96,1.19,grains);
#elif defined(PAVER)
  vec2 tex=p+vStone.zy*36.7;
  tex=mat2(0.91,0.414,-0.414,0.91)*tex;
  float fleck=noise2(tex*54.0);
  float strata=noise2(tex*vec2(3.2,9.0));
  float mineral=0.50*noise2(tex*3.1)+0.34*noise2(tex*10.4)+0.16*noise2(tex*23.4);
  float seam=abs(noise2(tex*vec2(2.3,4.7))+0.15*strata-0.63);
  float vein=(1.0-smoothstep(0.008,0.038,seam))*smoothstep(0.43,0.76,mineral);
  vec2 grainCell=tex*67.0;
  vec2 grainId=floor(grainCell);
  vec2 crystal=(fract(grainCell)-0.5)*vec2(1.0,1.8);
  float aaGrain=clamp(fwidth(grainCell.x)*0.5,0.02,0.24);
  float mica=1.0-smoothstep(0.15-aaGrain,0.28+aaGrain,abs(crystal.x)+abs(crystal.y+0.34*crystal.x));
  float gritId=hash(grainId+2.42);
  vec2 slope=0.067*noiseGradient(tex*3.1)+0.049*noiseGradient(tex*10.4)+0.023*noiseGradient(tex*24.0);
  slope=mat2(0.91,-0.414,0.414,0.91)*slope;
  vec3 baseNormal=normalize(vNormal);
  vec3 grainSlope=vec3(slope.x,0.0,slope.y);
  vec3 normal=normalize(baseNormal-grainSlope+dot(grainSlope,baseNormal)*baseNormal);
  vec3 albedo=mix(vec3(0.115,0.163,0.191),vec3(0.292,0.297,0.296),vStone.x);
  albedo+=vec3(0.077,0.021,-0.012)*smoothstep(0.55,0.90,vStone.y);
  albedo*=0.60+0.74*mineral+0.18*strata;
  albedo+=vec3(0.13,0.13,0.119)*(0.60*vein+smoothstep(0.72,0.96,fleck)*mineral);
  albedo+=mica*smoothstep(0.36,0.67,mineral)*(step(0.74,gritId)*vec3(0.19,0.18,0.16)-step(gritId,0.20)*vec3(0.10));
  float crown=smoothstep(-0.01,0.13,vWorld.y-vBed);
  float wet=clamp(0.88-0.46*mineral-0.21*vStone.y + 0.23*(1.0-smoothstep(0.0,0.17,vWorld.y)),0.0,1.0);
  vec3 ray=reflect(-view,normal);
  vec3 reflected=environment(vWorld,ray,0.99-0.53*wet);
  float nv=max(dot(normal,view),0.0);
  float fresnel=0.065+0.57*pow(1.0-nv,3.8);
  float polish=(0.22+fresnel)*wet*crown;
  float lamplight=max(max(reflected.r-reflected.b,0.0)-0.07,0.0);
  float exposure=0.67+0.30*crown+0.10*normal.y;
  color=albedo*exposure*(1.0-0.26*wet);
  color+=reflected*polish + reflected*lamplight*wet*vec3(1.11,1.03,0.91);
  vec2 spill=(p-vec2(0.10,-1.45))/vec2(2.40,3.8);
  color+=vec3(0.14,0.066,0.019)*exp(-dot(spill,spill))*max(dot(normal,normalize(vec3(-0.26,0.55,-0.84))),0.0);
  color+=vec3(0.054,0.074,0.096)*max(dot(normal,normalize(vec3(-0.47,0.42,-0.71))),0.0);
  float wetLine=(1.0-smoothstep(0.006,0.025,abs(vWorld.y)))*smoothstep(0.012,0.10,-vBed);
  color=mix(color,reflected,wetLine*0.36);
#else
  if(vBed>0.0) discard;
  float cycle=floor(uTime/3.65);
  float age=mod(uTime,3.65)-0.64;
  vec2 impact=vec2(0.12,0.14)+0.24*(vec2(hash(vec2(cycle,6.0)),hash(vec2(cycle,19.5)))-0.5);
  vec2 radial=p-impact;
  float radius=length(radial);
  vec2 direction=radial/max(radius,0.0001);
  float life=smoothstep(0.0,0.055,age)*(1.0-smoothstep(0.57,1.29,age));
  float waterDepth=max(0.0,-elevation(p));
  float front=radius-2.10*age;
  float primary=(front+0.018)/(0.11+0.045*max(age,0.0));
  float trail=(front+0.20)/(0.15+0.055*max(age,0.0));
  float wave=(0.048*cos(32.0*front)*exp(-primary*primary)
             +0.023*cos(29.0*(front+0.20))*exp(-trail*trail))*life;
  wave*=smoothstep(0.0,0.09,radius)*smoothstep(0.0,0.055,waterDepth)/(1.0+0.75*radius);
  vec2 slope=direction*wave+0.0028*(vec2(noise2(p*4.2),noise2(p*3.6+7.0))-0.5);
  vec2 bank=vec2(elevation(p+vec2(0.025,0))-elevation(p-vec2(0.025,0)),
                 elevation(p+vec2(0,0.025))-elevation(p-vec2(0,0.025)));
  slope-=bank*1.18*exp(-waterDepth*37.0);
  vec3 normal=normalize(vec3(slope.x,1.0,slope.y));
  vec3 ray=reflect(-view,normal);
  vec3 reflected=environment(vWorld,ray,0.045);
  float lamp=smoothstep(0.19,0.51,reflected.r-reflected.b)*smoothstep(0.49,0.95,reflected.g);
  reflected+=vec3(0.17,0.14,0.090)*lamp;
  float fresnel=pow(1.0-max(dot(view,normal),0.0),3.0);
  color=mix(reflected,vec3(0.055,0.106,0.136),0.16-0.10*fresnel);
  float shallows=1.0-smoothstep(0.0,0.12,waterDepth);
  alpha=(0.94-0.42*shallows+0.045*fresnel)*smoothstep(0.0,0.015,-vBed);
  float fall=clamp(1.0+age/0.18,0.0,1.0);
  vec2 bead=(radial-vec2(-0.06,-0.69)*(1.0-fall*fall))/vec2(0.017,0.069);
  float drop=(1.0-smoothstep(0.46,1.0,length(bead)))*smoothstep(0.0,0.42,fall)*(1.0-step(0.0,age));
  color+=vec3(0.56,0.60,0.59)*drop;
  vec4 leaf=fallenLeaf(p,wave);
  color=mix(color,leaf.rgb,leaf.a);
  alpha=mix(alpha,1.0,leaf.a);
#endif
  color*=1.0-0.25*contactShadow(vWorld);
  // The shadowed foreground frames the warm patch; the far pavement picks
  // up a little of the blue hour sky.
  float distanceToEye=length(cameraPosition-vWorld);
  color=mix(color,vec3(0.24,0.30,0.36),0.43*smoothstep(9.0,24.0,distanceToEye));
  float shade=smoothstep(-3.4,1.35,p.x-0.46*p.y);
  color*=0.82+0.18*shade;
  gl_FragColor=vec4(color,alpha);
}
`,x=`varying vec2 vUv;
uniform sampler2D uStreet;
uniform vec2 uPixel;
uniform float uShortSide;

void main() {
  vec3 center=texture2D(uStreet,vUv).rgb;
  vec3 focused=center*2.0, glow=vec3(0.0);
  // Focus on the water. On the tilted street the foreground and far courses
  // leave the focal plane in opposite directions.
  float defocus=pow(min(1.0,abs(2.0*(vUv.y-0.48))),1.65);
  vec2 aperture=uPixel*uShortSide*(0.00015+0.0075*defocus);
  for(int i=0;i<12;i++){
    float sampleId=float(i)+0.5;
    float angle=sampleId*2.399963;
    vec2 disk=vec2(cos(angle),sin(angle))*sqrt(sampleId/12.0);
    focused+=texture2D(uStreet,vUv+aperture*disk).rgb;
    vec3 bright=texture2D(uStreet,vUv+disk*uPixel*uShortSide*0.020).rgb;
    glow+=bright*smoothstep(0.57,0.90,bright.g)*smoothstep(0.16,0.46,bright.r-bright.b);
  }
  vec3 color=focused/14.0+glow*vec3(0.092,0.084,0.067)/12.0;
  float luminance=dot(color,vec3(0.2126,0.7152,0.0722));
  color=mix(vec3(luminance),color,0.84);
  color=vec3(0.041,0.044,0.054)+color*vec3(0.948,0.942,0.924);
  vec3 shoulder=max(color-0.70,0.0);
  color-=0.28*shoulder*shoulder/(shoulder+0.12);
  color*=1.0-0.075*smoothstep(0.24,0.72,length((vUv-vec2(0.53,0.51))*vec2(0.95,1.0)));
  gl_FragColor=vec4(color,1.0);
}
`,S=Array.from({length:24},(e,t)=>{let n=2*Math.PI*t/24;return[Math.cos(n),Math.sin(n)]});function C(e,t,n){let r=Math.imul(e+137,2654435761)^Math.imul(t+577,2246822507)^Math.imul(n,3266489909);return r=Math.imul(r^r>>>16,569420461),r=Math.imul(r^r>>>15,1935289751),((r^r>>>15)>>>0)/4294967296}function w(){let e=[[.86,-.23],[.982,.09],[1,.35],[.964,.62],[.86,.82],[.67,.95],[.42,1.016],[.19,1.044]],n=[],r=[],i=[],a=S.length;for(let t=0;t<e.length;t++){let[o,s]=e[t];for(let e=0;e<a;e++){let[c,l]=S[e];if(n.push(c*o,s,l*o),i.push(e),t===0)continue;let u=(t-1)*a+e,d=(t-1)*a+(e+1)%a;r.push(u,u+a,d,d,u+a,d+a)}}let o=n.length/3,s=o-a;n.push(0,1.05,0),i.push(0);for(let e=0;e<a;e++)r.push(s+e,o,s+(e+1)%a);let c=new t;return c.setAttribute(`position`,new _(n,3)),c.setAttribute(`station`,new _(i,1)),c.setIndex(r),c.computeVertexNormals(),c}function T(e,t,r,i){let o=new c;for(let e of[-1,1])for(let n of[-1,1]){let r=new s(e,n,.5).unproject(t).sub(t.position),i=-t.position.y/r.y;o.expandByPoint(new u(t.position.x+i*r.x,t.position.z+i*r.z))}let l=8/r,d=Math.floor(o.min.x/l)-3,f=Math.ceil(o.max.x/l)+2,p=Math.floor(o.min.y/(.92*l))-3,m=Math.ceil(o.max.y/(.92*l))+2,h=[],g=f-d+5;for(let e=p-2;e<=m+2;e++)for(let t=d-2;t<=f+2;t++){let n=.36+.52*i;h.push([t+Math.abs(e)%2*.5+(C(t,e,1)-.5)*n,.92*(e+(C(t,e,2)-.5)*n),.21*(C(t,e,3)-.5)])}let _=[],v=[],y=Array.from({length:6},()=>[]);for(let e=p;e<=m;e++)for(let t=d;t<=f;t++){let n=(e-p+2)*g+t-d+2,[r,i,o]=h[n],s=Array(S.length).fill(2);for(let e=-2;e<=2;e++)for(let t=-2;t<=2;t++){if(!t&&!e)continue;let[c,l,u]=h[n+e*g+t],d=c-r,f=l-i,p=d*d+f*f,m=a.clamp((p+o-u)*.5,.27*p,.73*p);for(let e=0;e<S.length;e++){let t=d*S[e][0]+f*S[e][1];t>.001&&(s[e]=Math.min(s[e],m/t))}}let c=s.reduce((e,t)=>e+t,0)/s.length;_.push(r*l,i*l),v.push(C(t,e,4),C(t,e,5),C(t,e,6),C(t,e,7));for(let e=0;e<s.length;e++){let t=0;for(let n=-3;n<=3;n++)t+=s[(e+n+s.length)%s.length]*(4-Math.abs(n))/16;let n=Math.min(s[e],t*.971),r=n-.18*Math.max(0,n-c);y[e>>2].push(r*l)}}let b=(e,t)=>new n(new Float32Array(e),t);e.setAttribute(`iCenter`,b(_,2)),e.setAttribute(`iRandom`,b(v,4)),y.forEach((t,n)=>e.setAttribute(`radius`+n,b(t,4))),e.instanceCount=_.length/2}function E(){let e=document.createElement(`canvas`);e.width=1024,e.height=1152;let t=e.getContext(`2d`);t.translate(0,384);let n=(e,n,r,i,a)=>{t.fillStyle=a,t.fillRect(e,n,r,i)},r=(e,n,r,i,a)=>{let o=t.createLinearGradient(e,n,r,i);return a.forEach(([e,t])=>o.addColorStop(e,t)),o},i=8917,a=()=>(i=Math.imul(i,1664525)+1013904223>>>0,i/4294967296),o=(e,n,r,i,a)=>{t.beginPath(),t.moveTo(e,n+i),t.lineTo(e,n+a),t.bezierCurveTo(e,n-a*.32,e+r,n-a*.32,e+r,n+a),t.lineTo(e+r,n+i),t.closePath()};n(0,-384,1024,1152,r(0,-384,180,120,[[0,`#374f68`],[.63,`#708995`],[1,`#a09e96`]])),t.save(),t.beginPath(),[[-8,89],[91,82],[97,59],[125,60],[128,79],[227,69],[246,54],[351,49],[363,62],[541,55],[546,25],[571,26],[574,50],[695,46],[701,35],[777,33],[790,41],[1032,24]].forEach(([e,n],r)=>r?t.lineTo(e,n):t.moveTo(e,n)),t.lineTo(1032,770),t.lineTo(-8,770),t.closePath(),t.clip(),n(0,0,1024,768,r(0,0,280,768,[[0,`#505665`],[.48,`#344451`],[1,`#171f29`]]));for(let e=39;e<768;e+=67){n(0,e,1024,2,`#242e3a`),n(0,e+3,1024,1,`#536070`);for(let t=e%3*78-130;t<1024;t+=215)n(t,e+4,2,63,`#35414e`)}for(let[e,t]of[[150,19],[238,5],[739,22],[860,16]])n(e,0,t,768,r(e,0,e+t,0,[[0,`#202a37`],[.65,`#53606c`],[1,`#35414b`]]));let s=t.createRadialGradient(509,440,48,509,440,272);s.addColorStop(0,`rgba(215,137,68,.71)`),s.addColorStop(1,`rgba(158,86,37,0)`),n(200,100,620,630,s),o(357,181,300,419,74),t.fillStyle=r(360,192,665,570,[[0,`#848079`],[.38,`#5d5350`],[1,`#383d43`]]),t.fill(),o(366,192,282,400,69),t.fillStyle=`#44382e`,t.fill(),o(376,199,262,388,66),t.fillStyle=`#a57e54`,t.fill(),o(381,204,252,375,63),t.save(),t.clip(),n(375,200,270,391,r(375,205,587,581,[[0,`#a66334`],[.3,`#e1a555`],[.7,`#ffe0a1`],[1,`#a3582d`]]));let c=t.createRadialGradient(435,435,4,437,436,147);c.addColorStop(0,`#fff5cd`),c.addColorStop(.35,`rgba(255,215,129,.86)`),c.addColorStop(1,`rgba(248,168,77,0)`),n(375,200,270,390,c),t.save(),t.beginPath(),t.moveTo(506,173),t.bezierCurveTo(519,270,576,315,571,394),t.bezierCurveTo(563,469,537,515,526,590),t.lineTo(658,590),t.lineTo(658,173),t.closePath(),t.clip(),n(500,173,164,425,`#cc965e`);for(let e=0;e<13;e++){let n=502+e*12;t.beginPath(),t.moveTo(n,176),t.bezierCurveTo(n+2,286,n+55-e*3,348,n+44-e*2.7,398),t.bezierCurveTo(n+36-e*2,446,n+15,529,n+7,593),t.strokeStyle=e%3==0?`#97663f`:`#eec58a`,t.lineWidth=e%3==0?5:7,t.stroke()}t.restore(),t.strokeStyle=`#6c563b`,t.fillStyle=`#6c563b`,t.lineWidth=2;for(let e=0;e<12;e++){let e=375+a()*84,n=468+a()*75;t.beginPath(),t.moveTo(397,590),t.quadraticCurveTo(408,535,e,n),t.stroke();for(let r=0;r<3;r++){let i=.56+r*.17,a=397+(e-397)*i,o=590+(n-590)*i;t.beginPath(),t.ellipse(a,o,3.8,9,r%2?.8:-.74,0,Math.PI*2),t.fill()}}let l=(e,t,r,i)=>{n(e-1,t-1,r+3,i+3,`rgba(104,63,38,.68)`),n(e,t,r,i,`#684d35`),n(e+1,t+1,r>i?r-1:1,r>i?1:i-1,`#b19161`)};l(379,274,260,8),l(500,278,7,303),l(379,412,255,5),t.lineWidth=4,t.strokeStyle=`#725537`;for(let e of[386,433,503,576,630])t.beginPath(),t.moveTo(505,278),t.lineTo(e,198),t.stroke();t.restore(),n(361,581,288,6,`#ab865c`),n(351,587,309,7,`#6a5948`),n(354,594,304,6,`#343843`),t.restore();function u(e,n,r,i,o,s){let c=i+(a()-.5)*.2,l=e+r*Math.cos(c),d=n+r*Math.sin(c);if(t.beginPath(),t.moveTo(e,n),t.quadraticCurveTo(e+.52*r*Math.cos(i+.14),n+.52*r*Math.sin(i+.14),l,d),t.lineWidth=o,t.strokeStyle=s>1?`#35434a`:`#445159`,t.stroke(),s===0)return;u(l,d,r*(.66+.12*a()),c-.13,o*.68,s-1);let f=a()>.44?1:-1;u(e+(l-e)*.69,n+(d-n)*.69,r*.58,c+f*(.35+.4*a()),o*.53,s-1)}u(-30,-28,142,-.23,9,6),u(1060,-175,128,2.5,6,5);let f=new g(e);return f.minFilter=d,f}function D({width:t=400,height:n=200}={}){let s=new m;s.background=new p(3688017);let c=new o(33,1,.1,110);c.position.set(1.7,4.7,6.35),c.lookAt(0,0,-.05),c.updateMatrixWorld();let d=E(),g=Math.min(t,n)<=256?384:768,_=new v(g,g,{minFilter:e,magFilter:e,generateMipmaps:!1}),S={uTime:{value:0},uSpeed:{value:.8},uFacade:{value:d},uHeights:{value:_.texture},uStoneHeight:{value:.07},uStoneScale:{value:10.5},uGapRandomness:{value:.9},uGapWidth:{value:.098},uEdgeRolloff:{value:.075}};function C(e){return new h({uniforms:S,vertexShader:y,fragmentShader:b,defines:{[e]:1},transparent:e===`WATER`,depthWrite:e!==`WATER`})}let D=new i(new l,C(`PAVER`));D.frustumCulled=!1;let O=new i(new r(30,30,96,96).rotateX(-Math.PI/2),C(`BED`)),k=new i(new r(14,12,76,68).rotateX(-Math.PI/2),C(`WATER`));s.add(O,D,k);let A=new v(t,n,{samples:2}),j=new m,M=new f,N=new i(new r(2,2),new h({uniforms:{uStreet:{value:A.texture},uPixel:{value:new u},uShortSide:{value:1}},vertexShader:`varying vec2 vUv; void main() { vUv=uv; gl_Position=vec4(position.xy,0.0,1.0); }`,fragmentShader:x,depthTest:!1,depthWrite:!1}));N.frustumCulled=!1,j.add(N);let P=new m;function F(e,t){let n=new h({uniforms:S,vertexShader:y,defines:{[t]:1,HEIGHT_PASS:1},side:2,fragmentShader:`varying vec3 vWorld; void main() { gl_FragColor=vec4(vec3(vWorld.y*0.65+0.38),1.0); }`}),r=new i(e.geometry,n);return r.frustumCulled=!1,P.add(r),r}let I=F(O,`BED`),L=F(D,`PAVER`),R=!0,z=!0;function B(e,t){A.setSize(e,t),N.material.uniforms.uPixel.value.set(1/e,1/t),N.material.uniforms.uShortSide.value=Math.min(e,t);let n=e/Math.max(1,t);R||=c.aspect!==n,c.aspect=n;let r=Math.tan(a.degToRad(16.5))/Math.min(1,n);c.fov=Math.min(56,a.radToDeg(2*Math.atan(r))),c.updateProjectionMatrix()}B(t,n);let V=[{label:`SPEED`,type:`range`,min:`0`,max:`3`,step:`0.1`,value:S.uSpeed.value,on(e){S.uSpeed.value=e}},{label:`HEIGHT`,type:`range`,min:`0.05`,max:`0.5`,step:`0.01`,value:S.uStoneHeight.value,on(e){S.uStoneHeight.value=e,z=!0}},{label:`SCALE`,type:`range`,min:`2`,max:`20`,step:`0.5`,value:S.uStoneScale.value,on(e){S.uStoneScale.value=e,R=!0}},{label:`JITTER`,type:`range`,min:`0`,max:`1`,step:`0.01`,value:S.uGapRandomness.value,on(e){S.uGapRandomness.value=e,R=!0}},{label:`GAP`,type:`range`,min:`0.01`,max:`0.15`,step:`0.002`,value:S.uGapWidth.value,on(e){S.uGapWidth.value=e,z=!0}},{label:`ROLLOFF`,type:`range`,min:`0`,max:`0.3`,step:`0.005`,value:S.uEdgeRolloff.value,on(e){S.uEdgeRolloff.value=e,z=!0}}],H;return{uniforms:S,controlDefs:V,setSize:B,render(e,t){let n=H===void 0?t:Math.max(0,t-H);if(S.uTime.value+=n*S.uSpeed.value,H=t,R){let e=w();T(e,c,S.uStoneScale.value,S.uGapRandomness.value),D.geometry.dispose(),D.geometry=e,L.geometry=e,R=!1,z=!0}let r=e.getRenderTarget();z&&=(e.setRenderTarget(_),e.render(P,c),!1),e.setRenderTarget(A),e.render(s,c),e.setRenderTarget(r),e.render(j,M)},dispose(){for(let e of[O,D,k,N])e.geometry.dispose(),e.material.dispose();d.dispose(),_.dispose(),A.dispose(),I.material.dispose(),L.material.dispose()}}}export{D as t};