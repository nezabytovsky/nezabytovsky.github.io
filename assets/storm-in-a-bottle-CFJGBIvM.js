import{B as e,D as t,Dt as n,F as r,L as i,M as a,N as o,Ot as s,Q as c,St as l,U as u,c as d,ct as f,et as p,f as m,ft as h,h as g,ht as _,it as v,k as y,lt as b,nt as x,o as ee,s as te,v as S,w as C,wt as w,y as ne}from"./three.module-CgB8PgLo.js";import{t as T}from"./BufferGeometryUtils-BnFQ6vKq.js";var{sin:E,cos:D,PI:O}=Math,k=O*2,A=new s(0,1,0),j=(e,t,n)=>new s(e,t,n);function re(e){let t=[[.001,.122],[.92,.105],[1.32,.037],[1.49,.005],[1.645,.005],[1.72,.029],[1.755,.072],[1.756,.121],[1.743,.146]],i=e?40:88;for(let e=0;e<=i;e++){let n=.18+3.48*e/i;t.push([2.22*Math.sqrt(1-((n-1.6)/2.3)**2),n])}return t.push([.867,3.72],[.742,3.78],[.638,3.84],[.568,3.905],[.53,3.973],[.516,4.055],[.516,4.367],[.532,4.423],[.601,4.442],[.628,4.473],[.637,4.533],[.636,4.65],[.619,4.701],[.576,4.732],[.473,4.735],[.424,4.704],[.412,4.658],[.407,4.42],[.413,4.014]),new r(t.map(e=>new n(...e)),e?76:148)}function M(){let e=[];function t(t,n,r){let i=new g(n).convertLinearToSRGB(),a=new Float32Array(t.attributes.position.count*4);for(let e=0;e<a.length;e+=4)i.toArray(a,e),a[e+3]=r;t.setAttribute(`aFinish`,new te(a,4)),e.push(t.index?t:t.setIndex(Array.from({length:a.length/4},(e,t)=>t)))}function n(e,n,r,i=4861220,a=0){let o=j(...e),s=j(...n).sub(o),c=o.clone().addScaledVector(s,.5),l=new S(r*.9,r,s.length(),r>.01?10:5);l.applyQuaternion(new x().setFromUnitVectors(A,s.normalize())),t(l.translate(c.x,c.y,c.z),i,a)}function r(e,n,r,i,a){let o=new c(1,1,e,n),{position:s,uv:l}=o.attributes;for(let e=0;e<s.count;e++)s.setXYZ(e,...r(l.getX(e),l.getY(e)));o.computeVertexNormals(),t(o,i,a)}function i(e,n,r,i,a,o,s,c){t(new ee(i,a,o).translate(e,n,r),s,c)}function a(e,n,r,i=13207609){t(new l(e,n,8,96).rotateX(O/2).translate(0,r,0),i,2)}return{add:t,tube:n,cloth:r,box:i,ring:a,finish:()=>T(e)}}function ie(e){let{add:t,ring:n,finish:r}=M();n(.543,.022,3.988),n(.522,.022,4.349),n(.532,.012,4.406),n(1.748,.018,.072,10642734);let i=[],a=e?280:700;for(let e=0;e<2;e++){i.length=0;for(let t=0;t<=a;t++){let n=t/a,r=n*k*5+O,o=29*r+e*O,s=.554+.012*D(o);i.push(j(s*E(r),4.038+.26*n+.012*E(o),s*D(r)))}t(new w(new m(i),a,.023,6),e?12089930:15317618,5)}return r()}function ae(){let{add:e,ring:t,finish:n}=M();return e(new S(.48,.383,.725,72,1).translate(0,-.072,0),12876605,4),e(new S(.464,.483,.038,72).translate(0,.305,0),14193496,4),t(.46,.014,.158),n()}function oe(){let{add:e,tube:t,cloth:n,box:r,finish:i}=M(),a=13403459,o=16760935,s=e=>(1-e**4)*(.214-.085*e),c=e=>.137+.086*e*e;for(let i of[-1,1]){n(36,8,(e,t)=>{let n=e*2-1,r=E(t*O*.61);return[n*(.6+.181*t),c(n)-.345*(1-t),i*s(n)*r]},8340259,0);for(let n of[0,.063]){let r=[];for(let e=0;e<=32;e++){let o=e/16-1,l=[o*.781,c(o)+n,i*s(o)*.94];r.push(j(...l)),e%3==0&&t(l,[l[0],l[1]+.066,l[2]],.0055,a)}e(new w(new m(r),36,n?.008:.014,5),a,2)}for(let e=-4;e<=4;e++){let t=e*.17;r(.75*t,c(t)-.058,i*s(t),.053,.03,.012,o,3)}}n(32,2,(e,t)=>[.781*(2*e-1),c(2*e-1),(t*2-1)*s(2*e-1)*.94],9724737,0),r(-.49,.247,0,.26,.16,.286,4990740,0),r(-.49,.331,0,.294,.034,.317,a,2);for(let e=0;e<3;e++)r(-.57+.078*e,.252,0,.047,.067,.297,o,3);t([.52,.159,0],[1.02,.316,0],.017),t([-.081,.13,0],[-.14,1.53,0],.021),t([-.09,.355,.03],[-.776,.4,.03],.011),t([-.118,1.107,0],[-.549,1.278,0],.012);for(let[e,n]of[[[-.744,.237,0],[-.14,1.452,0]],[[-.14,1.47,0],[.982,.31,0]],[[-.549,1.278,0],[-.14,1.45,0]],[[-.089,.19,.19],[-.14,1.434,0]],[[-.358,.19,.212],[-.13,1.112,0]],[[.15,.179,.199],[-.13,1.196,0]]])t(e,n,.0037,6637360,5);return n(18,26,(e,t)=>[-.738+.205*t+e*(.617-.223*t)+.029*E(t*O),.414-e*.05+t*(.847-e*.105)-.043*E(O*e),.034+.18*E(e*O)*E(2.2*t+.45)+.066*E(t*O)],16764815,1),n(22,26,(e,t)=>[-.024+e*(.926*(1-t)+.005)-.058*t+.033*E(t*O),.3-e*.022+1.046*t-.036*E(e*O)*(1-t),-.01+.18*E(O*e)*E(2.55*t+.3)*(1-t)+.053*E(t*O)],16770743,1),n(16,6,(e,t)=>[-.14-e*(.422-.124*(1-Math.abs(2*t-1))),1.39+t*.136-e*.06,.07*E(8*e)],14892060,6),e(new _(.031,10,7).translate(-.14,1.529,0),o,3),i()}var se=`uniform float uTime, uFlash, uSea, uRain, uOpen, uEruption, uScale;
uniform vec2 uView, uSlope, uBoat;
uniform vec4 uSwell[6];
uniform highp sampler3D uNoise;
const float tau = 6.28318530718;
const vec3 ice = vec3(0.52,0.86,1.);
const vec3 moon = vec3(0.15,0.62,0.96);
const vec3 lamp = vec3(1.,0.46,0.128);
float sat(float v){return clamp(v,0.,1.);}
float sq(float v){return v*v;}
float hash(vec2 p) {
  vec3 v = fract(p.xyx*vec3(.1031,.1123,.0931));
  v += dot(v,v.yzx + 31.7);
  return fract((v.x+v.z)*v.y);
}
float noiseAt(vec3 p) {return texture(uNoise,p*(1./64.)).x;}
float fbm(vec3 p) {
  return 0.53*noiseAt(p)+0.27*noiseAt(2.07*p)+0.133*noiseAt(4.21*p)+0.067*noiseAt(8.63*p);
}
float radius(float y) {
  return 2.22*sqrt(max(0.,1.-sq((y-1.6)/2.30)));
}
float water(vec2 p) {
  float h=0.;
  for(int i=0;i<6;i++) {
    vec4 k = uSwell[i];
    h += k.z*sin(dot(k.xy,p)+k.w);
  }
  return 1.075+dot(uSlope,p)+h*uSea;
}
vec2 eye(float h){
  return vec2(0.96 - 0.32*h*h + 0.15*sin(4.2*h+uTime*1.52),
    -0.46+0.12*cos(uTime*1.83 + h*4.2));
}
`,ce=`varying vec2 vUv;
varying vec3 vLocal;
uniform vec2 uFoot;
#ifdef ROOM
// A defocused porthole and a row of lamps on the far shelf.
float disc(vec2 p,float r,float blur) {
  return 1.-smoothstep(r-blur,r+blur,length(p));
}
void main() {
  vec2 p = (vUv-0.5)*uView;
  vec2 w = p+vec2(min(4.23,0.49*uView.x),-max(1.7,0.33*uView.y));
  float d = length(w);
  vec3 color = vec3(0.011,0.023,0.044);
  float grain = noiseAt(vec3(p*vec2(0.84,0.145),2.6));
  float planks = smoothstep(0.1,0.27,abs(fract(p.x*0.68)-0.5));
  color += vec3(0.076,0.043,0.021)*grain*planks;
  float crossbar = min(abs(w.x+0.035*w.y),abs(w.y-0.035*w.x));
  float window = disc(w,1.97,0.23) * (0.25+0.75*smoothstep(-0.02,0.38,crossbar));
  color += ice*exp(-6.5*sq(d-2.27))*0.112;
  color += moon*(exp(-d*0.48)*0.36 + window*(0.11+0.37*grain));
  color += ice*exp(-2.1*length(w-vec2(0.71,0.44)))*0.225;
  color += moon*0.09*exp(-0.72*abs(p.x+3.46-0.63*p.y));
  // Amber bokeh and reflected pools at different depths.
  for(int i=0;i<11;i++) {
    vec2 k = vec2(float(i),3.7);
    vec2 a = p-vec2(min(3.,.36*uView.x)+hash(k)*min(3.65,.21*uView.x),-0.64+hash(k+3.1)*2.6);
    float s = 0.052 + 0.152*hash(k+5.9);
    float flicker = 0.54+0.12*sin(2.85*uTime+17.*k.x)+0.16*sin(uTime*4.3+7.*k.x);
    float l = length(a);
    color += lamp*flicker*(0.24*exp(-2.65*l)+disc(a,s,s*0.62)*(0.58+0.38*hash(k+0.39)));
    color += vec3(1.,.73,.42)*disc(a,s*0.57,s)*0.18;
  }
  color += (moon*0.13+lamp*0.056)*exp(-sq(p.y+1.)*7.);
  color *= smoothstep(-1.01,0.6,p.y)*.65+.35;
  if(uEruption>0.001 && p.y>-.95){
    // Swell outward from the neck, initially veiling the distant window
    // and finally lit from within by the two bolts above the table.
    float reach = uEruption*(1.-smoothstep(.3,1.3,length(p-vec2(0.,2.))*0.14+1.-uEruption));
    vec3 q = vec3(p.x*.73,p.y*.99,-uTime*.42);
    q.x += .86*uTime;
    q.xy += 2.8*(fbm(q*.64)-.5);
    float flash = (0.25+.84*uFlash)*exp(-.51*abs(abs(p.x)-1.9)-.62*abs(p.y-1.6));
    for (int i=0;i<5;i++){
      float volume = fbm(q*1.61);
      float edge = p.y+.07*abs(p.x)-1.84+(volume-.5)*3.49;
      float mask = smoothstep(-.49,.28,edge)*smoothstep(-.95,.25,p.y);
      float silver = (1.-smoothstep(-.07,1.18,edge))*volume;
      vec3 cloud = vec3(.008,.025,.048)+ice*(.33*volume-.058+.24*silver);
      cloud += ice*flash*(.42+.69*silver+volume*volume);
      color=mix(color,cloud,mask*reach*.68);
      q.z+=.28;
    }
  }
  color *= 1.-0.68*smoothstep(0.29,0.72,length(vUv-0.5));
  color += (0.13*uFlash+0.07*uOpen)*moon*exp(-0.22*length(p));
  gl_FragColor=vec4(color+(hash(gl_FragCoord.xy)-0.5)*0.012,1.);
}
#else
void main() {
  vec2 p = vLocal.xz;
  float depth = smoothstep(-8.,4.,p.y);
  vec2 q = p+vec2(0.0,0.067*p.x);
  float plank = floor(q.y*0.83+0.17);
  float line = abs(fract(0.83*q.y+0.17)-0.5);
  float cut = smoothstep(0.474,0.499,line);
  float grit = hash(floor(p*360.));
  float knot = fbm(vec3(q*vec2(1.08,3.68),15.5));
  q.y += 0.21*knot + 0.052*sin(1.66*q.x+0.72*q.y);
  float n = fbm(vec3(q*vec2(1.27,23.0),41.));
  float grain = noiseAt(vec3(q*vec2(4.7,66.),plank));
  float pores=mix(n,grain,.39);
  pores += .16*cos(q.y*32.+n*9.+knot*8.);
  pores = mix(pores,.5,smoothstep(.03,.126,fwidth(q.y)));
  float wood = (0.55+0.43*hash(vec2(plank,57.))) * (0.44+0.96*pores);
  wood += (grit-0.5)*depth*0.09;
  vec3 color = vec3(0.276,0.139,0.072)*wood;
  vec2 f = p-uFoot;
  float dist = length(f);
  float angle = atan(f.y,f.x);
  float focus = exp(-0.36*abs(p.y-0.66));
  float reflection = (.18+1.08*pores)*(0.58+.32*knot+.14*grit);
  float glow = (0.49+uFlash*0.27+uOpen*0.31)*exp(-0.93*max(0.,dist-1.6));
  float cyan = exp(-0.31*sq(p.x+4.+0.32*p.y))*(0.18+0.24*focus);
  float orange = exp(-0.34*sq(p.x-4.1-0.35*p.y))*(0.21+0.33*focus);
  color += reflection*(moon*(glow+cyan)+orange*lamp);
  if (uOpen>0.) {
    float spread = smoothstep(5.3,9.,uView.x)*.34+.66;
    vec2 bolt = p.x<0. ? vec2(-4.89*spread,1.3) : vec2(5.24*spread,.3);
    float hit = length((p-bolt)*vec2(1.,.51));
    color += ice*uOpen*(.22+uFlash)*reflection*(1.7*exp(-4.6*hit)+.61*exp(-1.27*hit));
  }
  float caustic = 1.83+0.076*sin(7.*angle+0.3*uTime)+0.035*sin(29.*angle+uTime);
  color += ice*(0.22*exp(-280.*sq(dist-caustic))+0.04*exp(-27.*sq(dist-2.2))) * reflection;
  color *= 1.-0.93*(1.-smoothstep(1.42,1.89,dist));
  color *= 1.-cut*0.75;
  color *= 1.-0.81*smoothstep(.83,5.2,p.y);
  color *= 1.-0.73*smoothstep(4.2,10.,abs(p.x));
  color = mix(vec3(0.05,0.063,0.083),color,smoothstep(-8.,-1.6,p.y));
  gl_FragColor = vec4(color,smoothstep(-8.96,-6.8,p.y));
}
#endif
`,le=`varying vec3 vLocal,vWorld,vNormal;
uniform vec3 uCamera;

#ifdef SKY
// Walk from the back wall toward the viewer through a rotating bank of
// cumulus. The ellipsoid provides an analytic exit distance for each ray.
vec3 cloudBank(vec3 sky,vec3 p) {
  vec3 direction = normalize(uCamera-p);
  vec3 q = (p-vec3(0.,1.6,0.))/vec3(2.22,2.30,2.22);
  vec3 d = direction/vec3(2.22,2.30,2.22);
  float span = max(0.,-2.*dot(d,q)/dot(d,d));
  if (p.y+span*direction.y<2.1 || p.y>3.95) return sky;
  float stepSize = span/float(STEPS);
  p += direction*stepSize*hash(gl_FragCoord.xy);
  mat2 spin=mat2(cos(uTime*.54),sin(uTime*.54),-sin(uTime*.54),cos(uTime*.54));
  for (int i=0;i<STEPS;i++){
    vec3 b = vec3((p.xz-vec2(.48,-.32))*spin,p.y*1.35);
    b.z += 0.17*uTime+0.38*length(b.xy);
    float field = fbm(b*2.9);
    float height = p.y-2.66+1.53*(field-.5)-.103*length(b.xy);
    float opacity = smoothstep(-.044,.24,height);
    float light = 0.22 + 0.58*field + 0.27*sin(4.21*b.x+1.14*uTime);
    float silver = (1.-smoothstep(.0,.33,height))*light;
    float inner = exp(-1.27*length(p-vec3(-.62,3.0,-.61)));
    vec3 vapor = vec3(.008,.028,.047) + vec3(.18,.35,.55)*field*light;
    vapor += ice*(0.47*silver+0.15*inner) + vec3(.67,.87,1.)*uFlash*(inner*1.12+silver*.61);
    sky = mix(sky,vapor,1.-exp(-5.4*stepSize*opacity));
    p += direction*stepSize;
  }
  return sky;
}
void main() {
  vec3 p=vLocal;
  float haze=exp(-0.74*sq(p.y-1.42) - 0.33*sq(p.x+0.72));
  vec3 sky=vec3(.008,.053,.105) + vec3(.035,.31,.48)*haze;
  sky += vec3(.25,.49,.61)*exp(-1.27*length(p.xy-vec2(-.81,1.81)));
  sky += uFlash*ice*0.41*haze;
  sky *= .71+.41*fbm(p*2.8+vec3(uTime*0.16,0.,0.));
  sky=cloudBank(sky,p);
  sky += vec3(.41,.69,1.)*uFlash*.64*exp(-2.2*length(p.xy-vec2(-.34,2.95)));
  sky *= 1.-.59*smoothstep(3.63,4.23,p.y);
  gl_FragColor=vec4(sky,1.);
}
#else
uniform sampler2D uInterior;

// Two broad side softboxes, a slatted cabin window and amber lanterns
// reflected in the blown glass. Their highlights move with the bottle.
vec3 reflections(vec3 r) {
  float k = r.x+0.72+0.21*r.y;
  float lit = exp(-1.5*sq(r.y-.3));
  float slats = smoothstep(.042,.083,abs(fract(r.x*6.1)-0.5));
  float pane = smoothstep(.015,.05,abs(fract(r.y*2.2)-0.5));
  float box = (1.-smoothstep(.07,.103,abs(k)))*smoothstep(.13,.21,r.y)*smoothstep(-.88,-.78,-r.y);
  vec3 outColor = ice*(0.69*box*slats*pane + lit*(.16*exp(-abs(k)*5.)+.72*exp(-abs(k-.15)*95.)));
  outColor += vec3(1.,.76,.46)*(1.33*exp(-abs(r.x-.81+.052*r.y)*61.)*lit+.39*exp(-abs(r.x-.97)*9.));
  outColor += ice*(.22*exp(-17.*abs(r.y-.85))+.51*exp(-65.*abs(r.y+.82)));
  outColor += vec3(1.,.91,.73)*exp(-.85*length((r.xy-vec2(.48,.16))*vec2(64.,18.)));
  return outColor;
}
void main(){
  vec3 p=vLocal;
  vec3 view=normalize(vWorld-cameraPosition);
  vec3 n=normalize(vNormal);
  vec2 fine = vec2(noiseAt(p*37.),noiseAt(p*47.))-.5;
  n=normalize(n+vec3(fine,0.)*.006);
  float cosTheta=clamp(dot(n,-view),0.,1.);
  float rim=pow(1.-cosTheta,3.4);
  vec3 r=reflect(view,n);
  vec3 transmitted = refract(view,n,1./1.486);
  vec2 fragUV = gl_FragCoord.xy/vec2(textureSize(uInterior,0));
  vec2 bending = (transmitted-view).xy*(0.103+0.42*rim) / uView;
  vec3 through = texture2D(uInterior,fragUV+bending).rgb;
  through.r = texture2D(uInterior,fragUV+0.94*bending).r;
  through.b = texture2D(uInterior,fragUV+1.08*bending).b;
  float heel = 1.-smoothstep(.146,.285,p.y);
  float neck = smoothstep(3.66,4.17,p.y);
  float magnify = .21 + .26*neck+.44*heel;
  vec3 glare = reflections(r);
  vec3 color=through*mix(vec3(1.),vec3(.27,.71,.83),.54*rim+.25*heel);
  color += glare*(magnify+1.09*rim);
  color += reflections(-r)*(.14+neck*.21+heel*.18)*(.19+rim);
  color += ice*(rim*(.48+.38*uFlash) + .13*exp(-42.*sq(cosTheta-.29)));
  color += lamp*rim*max(0.,n.x)*.44;
  float sweep = exp(-abs(cosTheta-.199+0.047*n.y)*88.);
  float light = sat(0.39+0.78*n.y-0.42*n.x);
  color += ice*sweep*light*.49;
  color += vec3(1.,.86,.68)*exp(-abs(cosTheta-.32)*92.)*sat(n.x*.86+n.y*.46)*.42;
  color += vec3(.08,.38,.54)*(.46*heel+.14*neck);
  color += ice*(.37*exp(-abs(p.y-.161)*77.)+.48*exp(-abs(p.y-4.684)*76.));
  // Fine trapped pin bubbles, concentrated in the thicker glass.
  vec2 cell = vec2(atan(p.x,p.z)*2.12,p.y)*25.;
  float bubble = length(fract(cell)-.5);
  float air = smoothstep(.978,1.,hash(floor(cell)));
  color += ice*exp(-48.*abs(bubble-.145))*air*(.48+rim);
  gl_FragColor=vec4(color,1.);
}
#endif
`,N=`varying vec3 vWorld,vLocal,vNormal;
varying vec2 vUv;
varying vec4 vFinish;
void main(){
  vec3 n=normalize(vNormal);
  vec3 v=normalize(cameraPosition-vWorld);
  if(dot(n,v)<0.)n=-n;
  float key=sat(dot(n,normalize(vec3(-0.93,0.77,0.12))));
  float edge=sat(dot(n,normalize(vec3(0.80,0.59,-0.34))));
  float rim=1.-max(0.,dot(n,v));
  vec3 r=reflect(-v,n);
  float fleck=hash(floor(vUv*vec2(564.,128.)));
  float grain=fbm(vLocal*vec3(19.,59.,65.));
  vec3 albedo=vFinish.rgb;
  vec3 col=albedo*(0.255+0.38*key+0.53*edge+0.13*grain)
    +ice*(0.32*key +0.12*uFlash) + lamp*0.5*edge;
  float kind=vFinish.w;
  if (kind<0.5){
    float planks=0.76+0.24*smoothstep(0.,0.092,abs(fract(vUv.y*7.)-0.5));
    col *= (0.49+grain)*planks;
    col += albedo*exp(-length(vLocal-vec3(-0.49,0.23,0.14))*4.2)*0.72;
  } else if (kind<1.5){
    float seam=1.-smoothstep(0.,0.068,abs(fract(vUv.x*6.)-.5));
    vec2 bound = min(vUv,1.-vUv);
    float border=smoothstep(.002,.026,min(bound.x,bound.y));
    col = albedo*(0.43+0.42*key+0.19*rim) + ice*(0.34*key+0.27*uFlash);
    col += lamp*0.52*exp(-length(vLocal-vec3(-0.49,0.34,0.14))*3.92);
    col *= (0.79+0.21*border)*(0.83+0.31*grain-0.12*seam);
  } else if (kind<2.5) {
    col = albedo*(0.28+0.29*r.y+0.7*abs(r.x)+0.24*rim);
    col += ice*(0.76*exp(-50.*sq(r.x+0.69))+0.12*uFlash);
    col += vec3(1.,.87,.57)*exp(-36.*sq(r.x-.35));
  } else if (kind<3.5) {
    col = albedo*1.6;
  } else if (kind<4.5) {
    vec3 cork=vLocal*vec3(32.,74.,32.);
    float spot=smoothstep(.31,.38,noiseAt(cork)+0.23*grain);
    col *= (0.55+0.58*grain)*(0.37+0.63*spot)*(0.47+0.53*smoothstep(-.05,.08,vLocal.y));
  } else if (kind<5.5) {
    col *= 0.58+0.74*grain;
  } else {
    col = albedo*(0.76+0.28*edge);
  }
  gl_FragColor=vec4(col*(.95+.10*fleck),1.);
}
`,ue=`varying vec3 vLocal;
uniform vec3 uCamera;
void main(){
  vec3 p = vLocal;
  vec3 s=p+uTime*vec3(.48,0.0,-.117);
  float rough = fbm(s*16.);
  float fleck = hash(floor(p.xz*240.));
#ifdef SURFACE
  float wall=radius(p.y)-length(p.xz);
  vec3 n=normalize(cross(dFdx(p),dFdy(p)));
  if(wall<0.043)discard;
  if(n.y<0.)n=-n;
  n = normalize(n+vec3(rough-.5,0.,fbm(s*9.1)-.5)*.81*uSea);
  vec3 r = reflect(normalize(p-uCamera),n);
  float glint=pow(sat(dot(r,normalize(vec3(-.28,.6,-1.)))),12.);
  float front = sat(dot(n,normalize(vec3(-.33,.82,-.51))));
  float crest = p.y-dot(uSlope,p.xz)-1.075;
  float shoal = 1.-smoothstep(.11,.35,wall);
  float splash = 1.-smoothstep(.08,.51,length(p.xz-eye(0.)));
  float bow = 1.-smoothstep(.13,.37,length((p.xz-uBoat)*vec2(.35,1.)));
  float foam = smoothstep(.74,.97,rough+crest*1.78 + shoal*.21 + splash*.49 + bow*.22);
  vec3 color = vec3(.009,.071,.139)+moon*(.31*front+.28*glint);
  color += ice*(.53*glint+uFlash*.26*front+0.12*rough);
  color += lamp*.71*exp(-3.1*abs(p.x-uBoat.x+.46))*smoothstep(.1,.8,p.z)*sq(rough+glint);
  color += vec3(.65,1.,1.)*foam*(.38+.33*fleck);
  color += ice*.36*exp(-abs(wall-.056)*42.);
#else
  float depth=water(p.xz)-p.y;
  if (depth < 0.0) discard;
  float caustic = abs(fbm(s*vec3(4.,8.,5.))-.46);
  vec3 color = vec3(.006,.026,.067)+vec3(.009,.117,.193)*(p.y+rough*.52);
  color += vec3(.026,.57,.72)*exp(-5.21*depth)*(.47+rough+.24*uFlash);
  color += moon*(.089+.18*uFlash)*exp(-27.*caustic);
  color += ice*(.42+.59*rough)*exp(-108.*depth);
  color += ice*pow(hash(floor(p.xy*102.)),124.)*(.22+.33*rough);
  color *= smoothstep(.066,.43,p.y);
#endif
  gl_FragColor=vec4(color,1.);
}
`,de=`varying vec4 vColor;
void main(){
  vec3 seed=position;
  float a=hash(seed.xy);
  float b=hash(seed.yz);
  float c=hash(seed.zx);
  float size, opacity;
  vec3 color, p;
#ifdef FUNNEL
  // The foot of the funnel follows the waves. The upper bands accelerate
  // into a much wider rotating cloud, with a noisy sheath of fast spindrift.
  float h = fract(seed.x+uTime*(0.39+.074*b));
  float angle = tau*seed.z+uTime*(3.52+1.4*seed.y)-h*11.;
  float twist = cos(angle*2.0+25.*h-3.*uTime+1.6*sin(h*9.));
  float thread = .5+.5*cos(angle*3.0+73.*h-5.*uTime);
  float r = .062+.64*h*h*h+.09*exp(-h*12.);
  r *= (.28+.82*sqrt(seed.y))*(1.+.14*twist+.071*thread);
  r += .169*pow(a,7.);
  p.xz=eye(h)+r*vec2(cos(angle),sin(angle));
  p.y = mix(water(eye(0.))-.02,3.37,h);
  float escape = uEruption*smoothstep(.35,1.,h);
  p.xz *= 1.-.91*escape;
  p.y += 1.17*escape;
  float light = .5-.38*cos(angle)+.12*sin(angle);
  float filament = (.33+.44*thread+.34*twist)*(.37+.72*light);
  color = mix(vec3(.036,.122,.22),vec3(.61,.95,1.),filament+uFlash*.22);
  size = .023+.088*sq(b)+.05*h;
  opacity = (.18+.48*c)*(1.-smoothstep(.76+.18*uEruption,1.,h))*smoothstep(0.,.093,h);
#endif
#ifdef FOAM
  float life=fract(seed.y+uTime*(.59+.47*a));
  float phi=tau*seed.x+life*3.6;
  float r=.119+life*(.21+.46*c);
  p.xz=eye(0.)+r*vec2(cos(phi),sin(phi));
  if(seed.z<.45){
    p.xz=uBoat+vec2(seed.x*1.52-0.8,(a>.5?.19:-.19)*(1.+life*.79));
    p.x -= life*.31;
  }
  p.y = water(p.xz)+4.*life*(1.-life)*(.019+.27*sq(b))*uSea;
  color=ice*(.82+.64*c+.18*uFlash);
  size=.011+.028*c;
  opacity=(1.-life)*(.51+.45*b)*min(1.,uSea);
#endif
#ifdef DUST
  p=vec3((fract(seed.x+.014*uTime)-.5)*16.,seed.y*7.+.22,seed.z*10.-5.);
  p.y+=.21*sin(p.x*1.1+uTime*.61+seed.z*48.);
  color=mix(ice,lamp,smoothstep(-1.,3.,p.x));
  opacity=(.12+.25*b)*(.38+.57*sq(sin(9.*a+uTime*1.1)));
  size=.013+.025*sq(c)+.10*smoothstep(2.,5.,p.z);
#endif
#ifdef JET
  float h=fract(seed.x+uTime*(.409+.072*a));
  float phi=tau*seed.y + 3.73*uTime - h*7.;
  float flare=smoothstep(.06,.68,h);
  float curl=3.*phi+21.*h-6.*uTime;
  float band=sq(.5+.5*cos(curl));
  float radius=mix(.28,11.,pow(flare,1.43))*(.62+.53*seed.z+.21*sin(curl));
  p.xz=vec2(cos(phi),sin(phi))*radius;
  float shift=sin(phi+3.*h-2.9*uTime);
  p.y=4.14+sin(min(1.,h*1.45)*3.14)*2.77-5.12*sq(h)+(.5-a)*1.82*flare;
  p.y+=(.92*band+.47*shift)*flare;
  color=mix(vec3(.067,.277,.45),ice,0.24+0.38*band+.31*b);
  size=(.018+.122*sq(c))*(.97+1.11*flare);
  opacity=.265*sat(uEruption*1.72-h*1.85)*smoothstep(0.,.065,h)*(1.-smoothstep(.68,1.,h))*(.31+band);
#endif
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(size*uScale/-mv.z,1.,56.);
  vColor=vec4(color,sat(opacity));
  if(opacity<.003 || mv.z>-.44) gl_Position=vec4(3.,3.,3.,1.);
}
`,fe=`attribute vec3 aSeed;
varying vec4 vRain;
varying vec2 vDrop;
void main(){
  vDrop=position.xy*2.;
  vec3 s=aSeed;
  float a=hash(s.xy);
  float b=hash(s.yz);
  float h=fract(s.y-uTime*(1.64+.66*b));
  vec3 p;
#ifdef OUTSIDE
  p=vec3((s.x-.5)*18.+h*1.6-.8,h*10.,s.z*12.-6.);
  float light=0.36*uOpen;
#else
  p=vec3((s.x-.5)*4.4+h*.44-.33,1.03+2.18*h,s.z*4.-2.);
  float wall=radius(p.y)-length(p.xz);
  float light=.178*smoothstep(.083,.32,wall)*smoothstep(0.,.28,p.y-water(p.xz));
#endif
  light*=smoothstep(.0,.1,h)*(1.-smoothstep(.72,1.,h));
  float rise=position.y*(.022+.145*a);
  p.xy += vec2(position.x*.013+rise*.22, rise);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  vRain=vec4(mix(moon,ice,b),light*(.72+.91*a)*uRain*(1.+.49*uFlash));
}
`,pe=`attribute float aWidth;
varying vec2 vArc;
void main() {
  vec3 p=position;
  p.x+=sin(28.*p.y+uTime*1.8)*.026+sin(p.y*11.-uTime*1.35)*.047;
  float strike=floor((uTime+.094)/3.45);
  float offset=sin(strike*7.42+p.y*5.22);
#ifdef OUTSIDE
  p.x+=offset*.104+.14*sin(p.y*2.7+strike*2.56);
  p.x=mix(position.x,p.x,smoothstep(.03,.81,p.y))*(smoothstep(5.3,9.,uView.x)*.34+.66);
#else
  p.x+=offset*.037+.09*sin(p.y*4.3+strike*2.56);
#endif
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  vArc=vec2(uv.x,aWidth);
}
`,me=`varying vec2 vArc;
uniform float uCharge;
void main() {
  float d=abs(vArc.x);
  float core=1.-smoothstep(.014,.047+fwidth(d)*.46,d);
  float halo=exp(-5.*d)*(1.-smoothstep(.6,1.,d));
  float strength=uCharge;
#ifdef OUTSIDE
  strength*=uOpen;
#endif
  vec3 col=vec3(.67,.89,1.)*core*1.51+vec3(.16,.47,1.)*(.54*halo+exp(-19.*d));
  gl_FragColor=vec4(col,vArc.y*strength);
}
`,{smoothstep:P,damp:he,radToDeg:ge}=e,{sin:F,cos:_e,exp:ve}=Math,I=`
  varying vec2 vUv;
  varying vec3 vWorld, vLocal, vNormal;
  #ifdef DETAIL
    attribute vec4 aFinish;
    varying vec4 vFinish;
  #endif
  void main() {
    vLocal = position;
    vUv = uv;
    #ifdef DETAIL
      vFinish = aFinish;
      if(aFinish.w>5.5) vLocal.z+=.04*uv.x*sin(12.*uTime+uv.x*9.);
    #endif
    #ifdef SURFACE
      vLocal.y=water(position.xz);
    #endif
    vNormal=mat3(modelMatrix)*normal;
    vWorld=(modelMatrix*vec4(vLocal,1.)).xyz;
    gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);
    #ifdef ROOM
      gl_Position=vec4(position.xy,0.,1.);
    #endif
  }`;function ye(e,t){let n=[],r=[],i=[],a=[];function o(t,s,c,l,u,d,f,p){let m=new Float32Array(d+1);m[0]=t,m[d]=l;for(let t=d;t>1;t/=2){let n=f*1.88*(t/d)**.62;for(let r=0;r<d;r+=t)m[r+t/2]=(m[r]+m[r+t])*.5+(e()-.5)*n}let h;for(let t=0;t<=d;t++){let l=t/d,g=f*(1-.77*l*l),_=m[t],v=s+(u-s)*l,y=n.length/3;n.push(_-g,v,c,_+g,v,c),r.push(-1,0,1,0);let b=p*(p>.6?P(l,0,.108):1-P(l,.56,1));i.push(b,b),t&&a.push(h,h+1,y,y,h+1,y+1),h=y,p>.6&&t%(d/8)==3&&l<.7&&o(_,v,c,_+(e()-.5)*f*7,v-f*(1.4+e()*3),32,f*.47,p*.48)}}t?(o(-1.9,7.8,1.3,-4.89,0,128,.56,.97),o(1.7,7.4,.3,5.24,0,128,.52,.92)):(o(-.11,3.32,-.96,-1.47,1.11,64,.194,1),o(.21,3.38,-.94,1.55,1.09,64,.166,.75));let s=new d;return s.setAttribute(`position`,new C(n,3)),s.setAttribute(`uv`,new C(r,2)),s.setAttribute(`aWidth`,new C(i,1)),s.setIndex(a),s}function L({aspect:r,preview:l=!1,mobile:m=!1,reduced:g=!1}){let _={speed:1,waves:1,rain:1,lightning:1,auto:!l&&!g},x={position:[0,3.83,12],target:[0,2.44,0],fov:30},ee=l?.18:m?.52:1,S=53225;function C(){return S=Math.imul(S,1664525)+1013904223>>>0,S/4294967296}let w=new y,T=new y;w.add(T);let E=new Uint8Array(64**3);for(let e=0;e<E.length;e++)E[e]=C()*256;let D=new ne(E,64,64,64);D.format=f,D.magFilter=D.minFilter=i,D.wrapS=D.wrapT=D.wrapR=b,D.needsUpdate=!0;let O=new n,k=new n,A=new n,j=new n,M=new n,L=new s,R=[[3.7,1.5,.083,2.32],[1.71,-5.43,.061,2.67],[7.6,-2.14,.033,3.78],[11.4,8,.021,4.52],[-14.7,11.3,.014,5.1],[22.7,-9.6,.01,6.6]],z=new Float32Array(R.flat()),B={uTime:{value:0},uFlash:{value:0},uCharge:{value:0},uScale:{value:1},uView:{value:j},uSwell:{value:z},uSea:{value:1},uSlope:{value:O},uBoat:{value:A},uRain:{value:1},uCamera:{value:L},uNoise:{value:D},uInterior:{value:null},uFoot:{value:M},uOpen:{value:0},uEruption:{value:0}},V=(e,t,n,r,i={},a=I,o=T,s=u)=>{let c=new s(e,new h({uniforms:B,defines:n,vertexShader:se+a,fragmentShader:se+t,forceSinglePass:!0,...i}));return c.frustumCulled=!1,c.renderOrder=r,o.add(c),c},H={side:2},U={transparent:!0,depthWrite:!1,blending:2};V(new c(2,2),ce,{ROOM:1},-5,{depthWrite:!1,depthTest:!1},I,w),V(new c(50,18).rotateX(-Math.PI/2),ce,{},-4,{transparent:!0},I,w);let W=re(l);V(W,le,{SKY:1,STEPS:l?7:m?11:17},-2,{side:1}),V(W.clone().scale(.978,1,.978),ue,{},-1);let be=l?64:m?116:174;V(new c(4.44,4.44,be,be).rotateX(-Math.PI/2),ue,{SURFACE:1},0,H),V(ie(l),N,{DETAIL:1},1,H);let G=V(ae(),N,{DETAIL:1},1,H),xe=V(oe(),N,{DETAIL:1},1,H),Se=V(W,le,{},7,{transparent:!0,depthWrite:!1,blending:0}),K=new n;Se.onBeforeRender=e=>{e.getDrawingBufferSize(K);let n=B.uInterior.value;(!n||n.image.width!==K.x||n.image.height!==K.y)&&(n?.dispose(),n=new t(K.x,K.y),n.format=v,n.internalFormat=`RGB8`,n.minFilter=n.magFilter=i,B.uInterior.value=n),e.copyFramebufferToTexture(n)};function Ce(e){let t=new Float32Array(3*Math.round(e*ee));for(let e=0;e<t.length;e++)t[e]=C();return t}function we(e){let t=new o,n=new c(1,1);t.setAttribute(`position`,n.attributes.position),t.setIndex(n.index);let r=Ce(e?4360:1650);return t.instanceCount=r.length/3,t.setAttribute(`aSeed`,new a(r,3)),V(t,`
      varying vec4 vRain;
      varying vec2 vDrop;
      void main(){
        float streak=(1.-vDrop.x*vDrop.x)*(1.-vDrop.y*vDrop.y);
        gl_FragColor=vec4(vRain.rgb,vRain.a*streak);
      }`,e?{OUTSIDE:1}:{},e?13:5,U,fe)}function q(e,t,n,r,i=T){let a=new d;return a.setAttribute(`position`,new te(Ce(t),3)),V(a,`
      varying vec4 vColor;
      void main(){
        vec2 d=gl_PointCoord*2.-1.;
        float r=dot(d,d);
        float falloff=exp(-4.2*r)*(1.-smoothstep(.72,1.,r));
        gl_FragColor=vec4(vColor.rgb,vColor.a*falloff);
      }`,{[e]:1},n,r,de,i,p)}V(ye(C,!1),me,{},2,{...U,...H},pe),q(`FUNNEL`,19600,3,{transparent:!0,depthWrite:!1}),q(`FOAM`,4500,4,U),we(!1),q(`DUST`,970,6,U,w);let Te=q(`JET`,l?0:37400,9,U),Ee=V(ye(C,!0),me,{OUTSIDE:1},10,{...U,...H},pe),De=we(!0);function Oe(e,t){j.y=Math.max(l?6.24:6.78,5.56/e),j.x=j.y*e,x.fov=2*ge(Math.atan(j.y/24)),B.uScale.value=t*12/j.y}function J(e,t){let n=0;for(let r=0;r<z.length;r+=4)n+=z[r+2]*F(e*z[r]+t*z[r+1]+z[r+3]);return 1.075+e*O.x+t*O.y+n*B.uSea.value}function ke(e,t){k.set((.5-e)*.47,(.5-t)*.34)}function Ae(){k.set(0,0)}let Y=2.13,X=0,Z=0,Q=!1,je=0,Me=10.6;function Ne(){Q=!Q,je=2.54,Me=12.4}let $=new n;function Pe(t,n){let r=!Q&&Z===0,i=g&&r&&!_.auto?0:n*_.speed;X+=i,r&&_.auto&&(Me-=i)<=0&&Ne(),Q&&Z===Y&&(je-=i)<=0&&(Q=!1),Z=e.clamp(Z+(Q?i:-i),0,Y);let a=P(Z,.07,1.13),o=P(Z,.33,1.72),s=P(Z,.86,Y);B.uTime.value=X,B.uOpen.value=s,B.uEruption.value=o,B.uRain.value=_.rain,B.uSea.value=_.waves*(1+s*.33);let c=(X+.094)%3.45,l=g?0:ve(-c*3.4);B.uFlash.value=l*_.lightning,B.uCharge.value=_.lightning*(.22+.24*Fe(X)+1.2*l);for(let e=0;e<R.length;e++)z[e*4+3]=X*R[e][3]+e*2.28;T.rotation.z=he(T.rotation.z,k.x*(1-a),5,n),T.rotation.x=he(T.rotation.x,k.y*(1-a),5,n);let u=T.rotation.z,d=T.rotation.x;T.position.y=1.69*Math.hypot(F(u),F(d))+.003,M.set(-.34*F(u),.34*F(d)),$.x+=((-Math.tan(u)-O.x)*65-$.x*7.4)*n,$.y+=((Math.tan(d)-O.y)*65-$.y*7.4)*n,O.addScaledVector($,n),w.position.set(0,-1.17*a,-4.94*a),T.worldToLocal(L.fromArray(x.position)),A.set(-.665+.109*F(X*.8),.654+.13*_e(X*.62));let{x:f,y:p}=A,m=J(f+.46,p),h=J(f-.46,p);xe.position.set(f,.43*J(f,p)+.285*(m+h)-.026,p),xe.rotation.set((J(f,p-.23)-J(f,p+.23))*.93+.058*_e(2.2*X),-.29+.104*F(.94*X),Math.atan((m-h)/.92)+.079*F(X*1.8),`YXZ`);let v=P(Z,.05,.88);G.position.set(13.82*v**3,4.73+v*(6.33-3.49*v),3.4*v),G.rotation.set(.85*v,1.37*v,-2.68*v),G.visible=v<1,Te.visible=o>0,Ee.visible=De.visible=s>0}function Fe(e){return(.5+.5*F(e*4.4))**2}return Oe(r,300),Pe(0,0),{camera:x,params:_,background:330258,objects:[w],resize:Oe,update:Pe,pointer:ke,leave:Ae,pulse:Ne,get actionLabel(){return Q?`Recall`:`Uncork`}}}export{L as createStormInABottle};