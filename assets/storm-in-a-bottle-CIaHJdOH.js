import{B as e,D as t,Dt as n,F as r,L as i,M as a,N as o,Ot as s,Q as c,St as l,U as u,c as d,ct as f,et as p,f as m,ft as h,h as g,ht as _,it as v,k as y,lt as b,nt as ee,o as x,s as te,v as S,w as C,wt as w,y as ne}from"./three.module-CgB8PgLo.js";import{t as T}from"./BufferGeometryUtils-BnFQ6vKq.js";var{sin:E,cos:D,PI:O}=Math,k=O*2,re=new s(0,1,0),A=(e,t,n)=>new s(e,t,n);function ie(e){let t=[[.001,.122],[.92,.105],[1.32,.037],[1.49,.005],[1.645,.005],[1.72,.029],[1.755,.072],[1.756,.121],[1.743,.146]],i=e?40:88;for(let e=0;e<=i;e++){let n=.18+3.48*e/i;t.push([2.22*Math.sqrt(1-((n-1.6)/2.3)**2),n])}return t.push([.867,3.72],[.742,3.78],[.638,3.84],[.568,3.905],[.53,3.973],[.516,4.055],[.516,4.367],[.532,4.423],[.601,4.442],[.628,4.473],[.637,4.533],[.636,4.65],[.619,4.701],[.576,4.732],[.473,4.735],[.424,4.704],[.412,4.658],[.407,4.42],[.413,4.014]),new r(t.map(e=>new n(...e)),e?76:148)}function j(){let e=[];function t(t,n,r){let i=new g(n).convertLinearToSRGB(),a=new Float32Array(t.attributes.position.count*4);for(let e=0;e<a.length;e+=4)i.toArray(a,e),a[e+3]=r;t.setAttribute(`aFinish`,new te(a,4)),e.push(t.index?t:t.setIndex(Array.from({length:a.length/4},(e,t)=>t)))}function n(e,n,r,i=4861220,a=0){let o=A(...e),s=A(...n).sub(o),c=o.clone().addScaledVector(s,.5),l=new S(r*.9,r,s.length(),r>.01?10:5);l.applyQuaternion(new ee().setFromUnitVectors(re,s.normalize())),t(l.translate(c.x,c.y,c.z),i,a)}function r(e,n,r,i,a){let o=new c(1,1,e,n),{position:s,uv:l}=o.attributes;for(let e=0;e<s.count;e++)s.setXYZ(e,...r(l.getX(e),l.getY(e)));o.computeVertexNormals(),t(o,i,a)}function i(e,n,r,i,a,o,s,c){t(new x(i,a,o).translate(e,n,r),s,c)}function a(e,n,r,i=13207609){t(new l(e,n,8,96).rotateX(O/2).translate(0,r,0),i,2)}return{add:t,tube:n,cloth:r,box:i,ring:a,finish:()=>T(e)}}function ae(e){let{add:t,ring:n,finish:r}=j();n(.543,.022,3.988),n(.522,.022,4.349),n(.532,.012,4.406),n(1.748,.018,.072,10642734);let i=[],a=e?280:700;for(let e=0;e<2;e++){i.length=0;for(let t=0;t<=a;t++){let n=t/a,r=n*k*5+O,o=29*r+e*O,s=.554+.012*D(o);i.push(A(s*E(r),4.038+.26*n+.012*E(o),s*D(r)))}t(new w(new m(i),a,.023,6),e?12089930:15317618,5)}return r()}function oe(){let{add:e,ring:t,finish:n}=j();return e(new S(.48,.383,.725,72,1).translate(0,-.072,0),12876605,4),e(new S(.464,.483,.038,72).translate(0,.305,0),14193496,4),t(.46,.014,.158),n()}function se(){let{add:e,tube:t,cloth:n,box:r,finish:i}=j(),a=[],o=7550488,s=13338941,c=16756040,l=(e,n)=>t(e,n,.0032,4469546,5);function u(e,t,n){let r=.226-.044*e-.13*e**2-.052*e**3;return[e*(.6+.18*t),.17+.081*e*e-.027*e-.366*(1-t),n*r*E(.61*O*t)]}for(let r of[-1,1]){n(36,8,(e,t)=>u(2*e-1,t,r),o,0);for(let n of[-.111,0,.056]){let i=[];for(let e=0;e<=32;e++){let a=u(e/16-1,1+Math.min(0,n)/.366,r);a[1]+=Math.max(0,n),i.push(A(...a)),n===0&&e%3==0&&t(a,[a[0],a[1]+.057,a[2]],.005,s)}e(new w(new m(i),36,n?.006:.012,5),s,2)}for(let e=-4;e<=4;e++)n(2,1,(t,n)=>u(e*.18+(t-.5)*.073,.778+n*.098,r*1.014),c,3),r===1&&a.push(...u(e*.18,.83,1.14))}n(32,2,(e,t)=>u(2*e-1,1,2*t-1),9655093,0),n(2,8,(e,t)=>u(-1,t,2*e-1),o,0),r(-.56,.282,0,.314,.15,.301,4793625,0),r(-.56,.358,0,.35,.026,.331,s,2);for(let e=0;e<4;e++){let n=-.67+.073*e;r(n,.299,0,.047,.067,.307,c,3),a.push(n,.299,.172),t([n-.024,.308,.156],[n+.024,.308,.156],.0025)}t([.52,.17,0],[1.087,.389,0],.017),l([.76,.196,0],[1.08,.386,0]);function d(r,i,d,f,p,m){let h=e=>r-.055*(e-.16),g=[h(i),i,0];t([r,.16,0],g,.017),e(new _(.021,10,7).translate(...g),c,3),a.push(g[0],i,.025);let v=d+.028;e(new S(.055,.031,.042,12).translate(h(v),v,0),o,0),t([h(v),v+.017,0],[h(v),v+.028,0],.055,s,2);for(let e of[-.144,-.063,.125])l(u((r+e)/.78,1,1),[h(v),v,0]);let y=[h(v)-.15,v-.026,.103];l(u((r-.276)/.78,1,1),y),l(y,[h(v),v,0]);function b(e,r,i,a,o){function s(e){return[h(r)+e,r-.062*e,.032-.38*e]}let c=i*a*.5+.043;t(s(-c),s(c),.01);for(let e of[-1,1])l(s(e*c),g);n(22,16,(t,n)=>{let o=(t-.5)*i*(1-(1-a)*n-.073*E(O*n)),c=E(O*t),l=E(O*n)*(.58+.42*c),u=s(o);return u[0]+=(r-e)*.055*(1-n)+.077*i*l,u[1]-=(r-e)*(1-n)-.113*i*c*(1-n),u[2]+=i*(.34*l+.11*c*(1-n)+.009*E(12*O*t)*E(O*n)),u},o,1)}return b(r<0?.402:.341,d,p,.887,16767903),b(d+.066,f,p*.87,.704,16772553),n(18,6,(e,t)=>[g[0]-m*e*(1-.29*(1-Math.abs(2*t-1))),i-.017-m*((1-t)*.305+.096*e-.043*E(6.7*e)),.043*E(8*e)],16728097,6),g}let f=d(-.216,1.485,.914,1.303,.53,.365),p=d(.377,1.262,.791,1.106,.46,.231);l(f,p),l([-.77,.324,0],f),l(p,[1.077,.385,0]),t([-.226,.385,0],[-.852,.431,-.052],.01),t([-.256,.855,0],[-.613,1.026,-.048],.009),l([-.613,1.026,-.048],f),n(16,16,(e,t)=>[-.835+.232*t+e*(.588-.258*t)+.037*E(O*t),.429-.043*e+t*(.59-.121*e)+.014*E(O*e)*(1-t),-.05*(1-e)+.107*E(O*e)*E(O*t)],16434044,1),n(18,20,(e,t)=>[.563+e*(.461-.455*t)-.19*t+.019*E(O*t),.321+.063*e+t*(.786-.063*e)+.045*E(O*e)*(1-t),(1-e)*(1-t)*(-.138+.31*E(O*e)*E(2.8*t+.36))],16770743,1);let h=i();return h.userData.lights=new Float32Array(a),h}var ce=`uniform float uTime, uFlash, uSea, uRain, uStrike, uSlosh, uScale;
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

// Map the window into the composition, keeping the headland above the
// bottle's shoulder on narrow screens.
float portrait() {return 1.-smoothstep(5.9,9.3,uView.x);}
float horizon() {return -.02+.69*portrait();}
float windowEdge(vec2 p) {
  return abs(p.x)+mix(.052,.026,portrait())*sq(max(0.,p.y+.68))-min(5.32,.497*uView.x);
}
float strikeX() {
  float spread=min(4.09,.34*uView.x);
  return -spread+sin(uStrike*4.85)*.12*spread;
}
`,le=`varying vec2 vUv;
varying vec3 vLocal;
uniform vec2 uFoot; // Horizontal offset and roll of the bottle base
#ifdef ROOM
// The headland and beacon are seen through the far window of the cabin.
// Keep the sea in a separate coordinate system from the moving bottle.
const vec3 mist=vec3(.39,.66,.82);
const vec3 amber=vec3(1.,.51,.19);
float softBox(vec2 p,vec2 size,float blur){
  vec2 edge=abs(p)-size;
  return 1.-smoothstep(-blur,blur,max(edge.x,edge.y));
}
vec3 sky(vec2 p,float storm) {
  vec3 q=vec3(p.x*.62+uTime*.056,p.y*.98,uTime*.049);
  float veil=fbm(q*.8);
  q.y+=.39*veil+.1*sin(p.x*1.7);
  float billows=fbm(q*1.67+veil*1.6);
  float detail=fbm(q*5.2+billows);
  float cover=.59*billows+.27*veil+.14*detail;
  float edge=smoothstep(.18,.97,cover);
  float bank=p.y-1.52+4.8*(cover-.5)+.6*(detail-.5);
  float shelf=smoothstep(-.33,.42,bank);
  float silver=exp(-5.4*sq(bank+.03))*(.54+.81*detail);
  float light=exp(-.26*sq(p.y-.38)-.097*sq(p.x+3.1));
  float shafts=noiseAt(vec3(2.*p.x-.87*p.y+uTime*.17,p.y*.26,1.8));
  vec3 color=vec3(.037,.081,.15)+mist*(.55*light+.11+.14*shafts);
  vec3 cloud=vec3(.017,.036,.07)+mist*(.64-.76*edge)*(.38+.84*light);
  cloud+=vec3(.28,.55,.81)*silver*(.26+.26*light);
  color=mix(color,cloud,shelf);
  color+=mist*(.12*silver+.31*light)*(1.-shelf)*(.23+.75*shafts);
  color=mix(color,vec3(.32,.54,.67),.36*exp(-3.4*max(0.,p.y)));
  color+=vec3(.52,.7,1.)*storm*(.45+.56*silver+.48*detail);
  return color;
}

vec3 sea(vec2 p,float storm,float beaconX) {
  float depth=.24-p.y;
  vec3 q=vec3(p.x*2.7/depth,7.7/depth+uTime*1.08,uTime*.71);
  float wave=fbm(q);
  float ripples=fbm(2.06*q+vec3(wave,-uTime*1.8,1.));
  float crest=smoothstep(.62,.95,wave*.81+ripples*.37);
  float foam=crest*smoothstep(.46,.79,ripples);
  float strip=exp(-.77*sq(p.x+3.6));
  float gold=exp(-4.3*sq(p.x-beaconX+wave-.5));
  vec3 color=vec3(.012,.051,.094)+mist*(wave*.18+crest*.33+.5*foam);
  color+=mist*(.32*strip+storm)*(.15+crest+.31*foam);
  color+=amber*gold*(.04+foam+.48*crest);
  float path=exp(-sq((p.x-strikeX()+.47*(wave-.45))/(.14+.51*depth)));
  color+=ice*storm*path*(.57+1.53*crest)*exp(-1.6*abs(p.y));
  return mix(color,vec3(.24,.42,.55)+mist*storm*.39,.72*exp(6.6*p.y));
}

vec3 coast(vec3 col,vec2 p,vec2 beacon,float storm) {
  vec2 s=p-beacon;
  float haze=fbm(vec3(p*vec2(.89,2.),uTime*.047));
  float distant=fbm(vec3(p.x*1.36,1.41,7.5))*.46-.08;
  distant+=.6*smoothstep(4.2,6.6,abs(p.x));
  float cliffs=1.-smoothstep(distant-.043,distant+.043,p.y);
  col=mix(col,vec3(.087,.174,.26)+mist*(.31*haze+.27*storm),cliffs*smoothstep(-.053,.06,p.y));
  // Broken basalt ledges below the lighthouse.
  float rock=fbm(vec3(s.x*4.,1.,.8));
  float ledge=.83*beacon.y-.37-.56*abs(s.x)+.33*(rock-.5);
  ledge+=.15*smoothstep(.21,.32,s.x)+.19*smoothstep(.7,1.,s.x);
  float wall=1.-smoothstep(ledge-.027,ledge+.027,p.y);
  float surf=smoothstep(-.04,.04,p.y+.091+.08*(haze-.5));
  vec3 stone=vec3(.015,.043,.074)+mist*(.15*rock+.043*haze);
  stone+=mist*(.17+.18*storm)*exp(-17.*abs(p.y-ledge))*rock;
  col=mix(col,stone,wall*surf);
  // Tapered stone tower, lantern railing, copper roof and lit windows.
  float h=-s.y;
  float shaft=softBox(s+vec2(0.,.39),vec2(.083+.054*h,.30),.018);
  float stripe=softBox(s+vec2(0.,.32),vec2(.11,.065),.016);
  vec3 paint=mix(vec3(.58,.68,.67),vec3(.53,.19,.12),stripe)*(.68-.35*smoothstep(-.06,.049,s.x));
  col=mix(col,paint,shaft*(1.-wall));
  float roof=softBox(s-vec2(0.,.108),vec2(.12-.98*(s.y-.077),.033),.019);
  float tower=softBox(s,vec2(.078,.08),.018)+roof+softBox(s+vec2(0.,.088),vec2(.135,.021),.017);
  tower+=softBox(s-vec2(0.,.162),vec2(.009,.051),.015);
  col=mix(col,vec3(.048,.045,.059),sat(tower));
  float orbit=cos(.55*uTime+.29);
  float beam=exp(-sq((s.y+.061*s.x)/(.034+.094*abs(s.x))));
  beam*=smoothstep(.0,.21,-s.x*orbit)*exp(-.51*abs(s.x));
  col+=vec3(1.,.75,.39)*beam*(.25+.74*haze)*abs(orbit);
  col+=amber*.54*softBox(s+vec2(.025,.192),vec2(.014,.028),.02);
  float r=length(s);
  col+=amber*(.55*exp(-3.*r)+.86*exp(-12.*r));
  col+=vec3(1.,.84,.51)*(softBox(s,vec2(.074,.05),.021)+.52*exp(-9.*abs(s.x)-45.*abs(s.y)));
  for(int i=0;i<6;i++) {
    vec2 k=vec2(float(i),.18);
    vec2 light=s-vec2(.16+.96*hash(k),-.66-.17*hash(k+2.));
    col+=amber*(.62*exp(-36.*length(light))+.081*exp(-5.*length(light)));
  }
  return col;
}

// Highlights on wind-driven rain beyond the panes.
float streaks(vec2 p,float speed) {
  vec2 st=vec2((p.x-.31*p.y)*61.,p.y*2.96);
  st.y+=uTime*speed+hash(vec2(floor(st.x),.59))*19.;
  vec2 cell=fract(st)-.5;
  float seed=hash(floor(st));
  return smoothstep(.83,1.,seed)*exp(-11.*sq(cell.y)-5.*sq(cell.x));
}
void main() {
  vec2 p = (vUv-.5)*uView;
  vec2 w = p-vec2(0.,horizon());
  vec2 beacon=vec2(min(.34*uView.x,3.98),1.03+.29*portrait());
  float storm=uFlash*exp(-.75*abs(w.x-strikeX())-.19*sq(w.y-1.7));
  vec3 color;
  if(w.y>0.)color=sky(w,storm);
  else color=sea(w,storm,beacon.x);
  color=coast(color,w,beacon,storm);
  float rain=streaks(w,15.)+.62*streaks(w*.58+1.6,11.);
  color+=ice*rain*(.16+.31*storm)*uRain;
  // Droplets on the window catch the blue sky above and the lamp to the right.
  vec2 cell=p*vec2(6.3,4.2);
  cell.y+=.13*uTime*sq(hash(vec2(floor(cell.x),2.)));
  vec2 id=floor(cell);
  vec2 drop=fract(cell)-.5+(vec2(hash(id),hash(id+1.))-.5)*.51;
  float wet=smoothstep(.68,.99,hash(id+7.))*uRain;
  float bead=exp(-62.*dot(drop,drop));
  float glint=exp(-108.*dot(drop+vec2(.02,.084),drop+vec2(.02,.084)));
  color+=wet*(ice*(.19*glint+.24*drop.y*bead)-color*.138*bead);
  // The cabin frame, far enough to fall out of focus.
  float edge=windowEdge(p);
  float mullion=abs(edge+.15);
  float side=smoothstep(-.19,.084,edge);
  vec3 oak=vec3(.036,.019,.016)+vec3(.069,.031,.011)*noiseAt(vec3(p*vec2(3.21,.31),6.));
  oak+=mist*(.26+.2*storm)*exp(-14.*abs(edge-.04));
  color=mix(color,oak,side*.95);
  float trim=exp(-18.*abs(edge-.109));
  float stud=length(vec2(edge-.287,mod(p.y+.32,.72)-.36));
  float rivet=exp(-73.*sq(stud));
  vec3 brass=mix(mist,amber,smoothstep(-1.,1.,p.x));
  color+=brass*(.25*trim+.34*rivet+.15*exp(-16.*abs(edge-.43)));
  color+=mist*.086*exp(-25.*mullion);
  color+=amber*.31*exp(-.57*length((p-vec2(5.4,-.54))*vec2(1.,1.4)));
  color*=1.-.78*smoothstep(.24,.69,length(vUv-.5));
  color*=.85-.44*smoothstep(1.7,3.92,p.y);
  color=mix(color,vec3(.025,.038,.06),1.-smoothstep(-1.32,-.54,p.y));
  gl_FragColor=vec4(color+(hash(gl_FragCoord.xy)-.5)*.012,1.);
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
  vec2 f = p-vec2(uFoot.x,0.);
  float roll=uFoot.y;
  // As the heel lifts, the contact shadow softens across the table and
  // contracts to a short arc under the low side of the glass.
  float gap=max(0.,1.68*abs(sin(roll))+f.x*tan(roll));
  f.x/=cos(roll);
  float dist = length(f);
  float angle = atan(f.y,f.x);
  float focus = exp(-0.36*abs(p.y-0.66));
  float reflection = (.18+1.08*pores)*(0.58+.32*knot+.14*grit);
  float glow = (0.49+uFlash*0.27)*exp(-0.93*max(0.,dist-1.6));
  float cyan = exp(-0.31*sq(p.x+4.+0.32*p.y))*(0.18+0.24*focus+.51*uFlash);
  float orange = exp(-0.34*sq(p.x-4.1-0.35*p.y))*(0.21+0.33*focus);
  color += reflection*(moon*(glow+cyan)+orange*lamp);
  float caustic = 1.83+0.076*sin(7.*angle+0.3*uTime)+0.035*sin(29.*angle+uTime);
  color += ice*(0.22*exp(-280.*sq(dist-caustic))+0.04*exp(-27.*sq(dist-2.2))) * reflection;
  float shadow=1.-smoothstep(1.54-gap*.54,1.85+gap*.53,dist);
  color*=1.-shadow*(.37+.57*exp(-3.9*gap));
  color+=moon*reflection*.44*exp(-sq((dist-1.55)/.43))*(1.-exp(-4.*gap));
  color*=1.-.52*exp(-64.*sq(dist-1.68)-11.*gap);
  color *= 1.-cut*0.75;
  color *= 1.-0.81*smoothstep(.83,5.2,p.y);
  color *= 1.-0.73*smoothstep(4.2,10.,abs(p.x));
  color = mix(vec3(0.031,0.047,0.069),color,smoothstep(-8.,-1.6,p.y));
  gl_FragColor = vec4(color,smoothstep(-8.96,-6.8,p.y));
}
#endif
`,ue=`varying vec3 vLocal,vWorld,vNormal;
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
    float height = p.y-2.98+1.53*(field-.5)-.103*length(b.xy);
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
  vec3 sky=vec3(.008,.053,.105) + vec3(.025,.236,.34)*haze;
  sky += vec3(.155,.265,.42)*exp(-1.27*length(p.xy-vec2(-.81,1.81)));
  sky += uFlash*ice*0.28*haze;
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
`,de=`varying vec3 vWorld,vLocal,vNormal;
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
    col *= (0.41+grain)*planks*(.73+.27*smoothstep(.06,.27,vLocal.y));
    col += albedo*exp(-length(vLocal-vec3(-0.49,0.23,0.14))*4.2)*0.72;
  } else if (kind<1.5){
    float seam=1.-smoothstep(0.,0.068,abs(fract(vUv.x*6.)-.5));
    vec2 bound = min(vUv,1.-vUv);
    float border=smoothstep(.002,.026,min(bound.x,bound.y));
    col = albedo*(0.49+0.40*key+0.13*rim) + ice*(0.23*key+0.19*uFlash);
    col += lamp*0.66*exp(-length(vLocal-vec3(-0.49,0.34,0.14))*3.92);
    col *= (0.79+0.21*border)*(0.83+0.31*grain-0.12*seam);
  } else if (kind<2.5) {
    col = albedo*(0.28+0.29*r.y+0.7*abs(r.x)+0.24*rim);
    col += ice*(0.76*exp(-50.*sq(r.x+0.69))+0.12*uFlash);
    col += vec3(1.,.87,.57)*exp(-36.*sq(r.x-.35));
  } else if (kind<3.5) {
    col = albedo*vec3(1.65,1.39,1.31);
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
`,fe=`varying vec3 vLocal;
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
  float splash = shoal*uSlosh;
  float bow = 1.-smoothstep(.13,.37,length(vec2((p.x-uBoat.x)*.22,p.z-uBoat.y-.18*(p.x-uBoat.x))));
  float foam = smoothstep(.74,.97,rough+crest*1.78 + shoal*.21 + splash*.49 + bow*.22);
  vec3 color = vec3(.009,.071,.139)+moon*(.31*front+.28*glint);
  color += ice*(.41*glint+uFlash*.18*front+0.099*rough);
  color += lamp*.89*exp(-3.1*abs(p.x-uBoat.x+.72))*smoothstep(.1,.8,p.z)*sq(rough+glint);
  color += vec3(.65,1.,1.)*foam*(.33+.27*fleck);
  color += ice*.36*exp(-abs(wall-.056)*42.);
#else
  float depth=water(p.xz)-p.y;
  if (depth < 0.0) discard;
  float caustic = abs(fbm(s*vec3(4.,8.,5.))-.46);
  vec3 color = vec3(.006,.026,.067)+vec3(.009,.117,.193)*(p.y+rough*.52);
  color += vec3(.026,.49,.68)*exp(-5.21*depth)*(.47+rough+.24*uFlash);
  color += moon*(.089+.18*uFlash)*exp(-27.*caustic);
  color += ice*(.42+.59*rough)*exp(-108.*depth);
  color += ice*pow(hash(floor(p.xy*102.)),124.)*(.22+.33*rough);
  color *= smoothstep(.066,.43,p.y);
#endif
  gl_FragColor=vec4(color,1.);
}
`,pe=`varying vec4 vColor;
void main(){
  vec3 seed=position;
  float a=hash(seed.xy);
  float b=hash(seed.yz);
  float c=hash(seed.zx);
  float size, opacity;
  vec3 color, p;
#ifdef LAMPS
  p=position;
  color=vec3(1.,.51,.13);
  size=p.y>1. ? .44 : .275;
  opacity=(p.y>1. ? .47 : .28)*(.94+.06*sin(5.*uTime+12.*a));
#endif
#ifdef FOAM
  // Bursts along the hull and the rising edge of the wave at the glass.
  float life=fract(seed.y+uTime*(.84+.57*a));
  float side=a>.5 ? 1. : -1.;
  float kick=uSlosh;
  if(seed.z<.6){
    float x=(seed.x-.5)*2.09;
    float width=(.29-.093*x)*(1.-pow(abs(x)*.92,4.));
    p.xz=uBoat+vec2(x-life*.29,.18*x+side*(width+life*.19));
    kick+=.37*smoothstep(.35,1.,x);
  } else {
    float phi=seed.x*tau;
    vec2 dir=vec2(cos(phi),sin(phi));
    float edge=radius(water(dir*2.));
    p.xz=dir*(edge-.083-life*(.13+.39*c));
    kick*=.42+.93*abs(dir.x);
  }
  p.y = water(p.xz)+4.*life*(1.-life)*(.012+(.135+.39*kick)*sq(b))*uSea;
  color=ice*(.82+.64*c+.18*uFlash);
  size=.011+.029*c;
  opacity=(1.-life)*(.36+.51*b+.42*kick)*min(1.,uSea)*smoothstep(.064,.19,radius(p.y)-length(p.xz));
#endif
#ifdef DUST
  p=vec3((fract(seed.x+.008*uTime)-.5)*16.,seed.y*7.+.22,seed.z*10.-5.);
  p.y+=.21*sin(p.x*1.1+uTime*.61+seed.z*48.);
  color=mix(ice,lamp,smoothstep(-1.,3.,p.x));
  opacity=(.12+.25*b)*(.38+.57*sq(sin(9.*a+uTime*1.1)));
  size=.013+.025*sq(c)+.10*smoothstep(2.,5.,p.z);
#endif
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(size*uScale/-mv.z,1.,56.);
  vColor=vec4(color,sat(opacity));
  if(opacity<.003 || mv.z>-.44) gl_Position=vec4(3.,3.,3.,1.);
}
`,me=`attribute vec3 aSeed;
varying vec4 vRain;
varying vec2 vDrop;
void main(){
  vDrop=position.xy*2.;
  vec3 s=aSeed;
  float a=hash(s.xy);
  float b=hash(s.yz);
  float h=fract(s.y-uTime*(1.64+.66*b));
  vec3 p=vec3((s.x-.5)*4.4+h*.58-.31,.7+2.67*h,s.z*4.-2.);
  float wall=radius(p.y)-length(p.xz);
  float light=.132*smoothstep(.083,.32,wall)*smoothstep(0.,.28,p.y-water(p.xz));
  light*=smoothstep(.0,.1,h)*(1.-smoothstep(.72,1.,h));
  float rise=position.y*(.022+.145*a);
  p.xy += vec2(position.x*.013+rise*.22, rise);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  vRain=vec4(mix(moon,ice,b),light*(.72+.91*a)*uRain*(1.+.49*uFlash));
}
`,he=`attribute float aWidth;
varying vec2 vArc;
void main() {
  vec3 p=position;
#ifdef DISTANT
  p.x+=strikeX()+(.21*sin(2.76*p.y+uStrike*2.97)+.059*sin(10.*p.y+uStrike)) * smoothstep(.0,.6,p.y);
  p.y*=1.+portrait()*.43;
  p.y+=horizon();
  gl_Position=vec4(2.*p.xy/uView,.997,1.);
  float window=1.-smoothstep(-.27,-.036,windowEdge(p.xy));
  vArc=vec2(uv.x,aWidth*window*smoothstep(horizon()-.025,horizon()+.08,p.y));
#else
  p.x+=.048*sin(13.*p.y+uStrike)+.082*sin(p.y*4.3+uStrike*2.56);
  gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
  vArc=vec2(uv.x,aWidth*(p.x>0. ? 1. : .64));
#endif
}
`,ge=`varying vec2 vArc;
uniform float uCharge;
void main() {
  float d=abs(vArc.x);
  float core=1.-smoothstep(.009,.034+fwidth(d)*.46,d);
  float halo=exp(-5.*d)*(1.-smoothstep(.6,1.,d));
#ifdef DISTANT
  float strength=uFlash*1.13;
#else
  float strength=uCharge;
#endif
  vec3 col=vec3(.67,.89,1.)*core*1.51+vec3(.19,.46,.88)*(.54*halo+exp(-19.*d));
  gl_FragColor=vec4(col,vArc.y*strength);
}
`,{smoothstep:M,clamp:N,radToDeg:_e}=e,{sin:P,cos:F,exp:I,abs:L}=Math,ve=`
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
      if(aFinish.w>5.5) {
        vLocal.z+=.04*uv.x*sin(12.*uTime-uv.x*9.);
        vLocal.y+=.026*uv.x*sin(9.*uTime-uv.x*6.+position.x*5.);
      } else if(aFinish.w==1.) {
        float pressure=sin(5.*uTime+position.x*4.+3.*uv.y);
        float fill=sin(uv.x*3.14159)*(.017+.026*uSlosh);
        vLocal.z+=fill*sin(uv.y*3.14159)*pressure;
        vLocal.y+=fill*(1.-uv.y)*pressure*.52;
      }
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
  }`;function ye(e,t){let n=[],r=[],i=[],a=[];function o(t,s,c,l,u,d,f,p){let m=new Float32Array(d+1);m[0]=t,m[d]=l;for(let t=d;t>1;t/=2){let n=f*1.88*(t/d)**.62;for(let r=0;r<d;r+=t)m[r+t/2]=(m[r]+m[r+t])*.5+(e()-.5)*n}let h;for(let t=0;t<=d;t++){let l=t/d,g=f*(1-.77*l*l),_=m[t],v=s+(u-s)*l,y=n.length/3;n.push(_-g,v,c,_+g,v,c),r.push(-1,0,1,0);let b=p*(p>.6?M(l,0,.108):1-M(l,.56,1));i.push(b,b),t&&a.push(h,h+1,y,y,h+1,y+1),h=y,p>.6&&t%(d/8)==3&&l<.7&&o(_,v,c,_+(e()-.5)*f*7,v-f*(1.4+e()*3),32,f*.47,p*.48)}}t?o(.64,3.8,0,0,0,128,.71,1):(o(-.67,3.38,-.94,-1.69,1.08,64,.171,1),o(.62,3.38,-.94,1.57,1.11,64,.16,.9));let s=new d;return s.setAttribute(`position`,new C(n,3)),s.setAttribute(`uv`,new C(r,2)),s.setAttribute(`aWidth`,new C(i,1)),s.setIndex(a),s}function R({aspect:e,preview:r=!1,mobile:l=!1,reduced:m=!1}){let g={speed:1,waves:1,rain:1,lightning:1,auto:r&&!m},_={position:[0,3.88,12],target:[0,2.52,0],fov:30},ee=r?.18:l?.52:1,x=53225;function S(){return x=Math.imul(x,1664525)+1013904223>>>0,x/4294967296}let C=new y,w=new y;C.add(w);let T=new Uint8Array(64**3);for(let e=0;e<T.length;e++)T[e]=S()*256;let E=new ne(T,64,64,64);E.format=f,E.magFilter=E.minFilter=i,E.wrapS=E.wrapT=E.wrapR=b,E.needsUpdate=!0;let D=new n,O=new n,k=new n,re=new n,A=new s,j=[[3.7,1.5,.083,2.32],[1.71,-5.43,.061,2.67],[7.6,-2.14,.033,3.78],[11.4,8,.021,4.52],[-14.7,11.3,.014,5.1],[22.7,-9.6,.01,6.6]],R=new Float32Array(j.flat()),z={uTime:{value:0},uFlash:{value:0},uCharge:{value:0},uScale:{value:1},uView:{value:k},uSwell:{value:R},uSea:{value:1},uSlope:{value:D},uBoat:{value:O},uRain:{value:1},uCamera:{value:A},uNoise:{value:E},uInterior:{value:null},uFoot:{value:re},uSlosh:{value:0},uStrike:{value:0}},B=(e,t,n,r,i={},a=ve,o=w,s=u)=>{let c=new s(e,new h({uniforms:z,defines:n,vertexShader:ce+a,fragmentShader:ce+t,forceSinglePass:!0,...i}));return c.frustumCulled=!1,c.renderOrder=r,o.add(c),c},V={side:2},H={transparent:!0,depthWrite:!1,blending:2};B(new c(2,2),le,{ROOM:1},-5,{depthWrite:!1,depthTest:!1},ve,C),B(new c(50,18).rotateX(-Math.PI/2),le,{},-4,{transparent:!0},ve,C);let be=ie(r);B(be,ue,{SKY:1,STEPS:r?7:l?11:17},-2,{side:1}),B(be.clone().scale(.978,1,.978),fe,{},-1);let xe=r?64:l?116:174;B(new c(4.44,4.44,xe,xe).rotateX(-Math.PI/2),fe,{SURFACE:1},0,V),B(ae(r),de,{DETAIL:1},1,V);let Se=B(oe(),de,{DETAIL:1},1,V);Se.position.y=4.73;let U=B(se(),de,{DETAIL:1},1,V);U.scale.setScalar(1.38);let Ce=B(be,ue,{},7,{transparent:!0,depthWrite:!1,blending:0}),W=new n;Ce.onBeforeRender=e=>{e.getDrawingBufferSize(W);let n=z.uInterior.value;(!n||n.image.width!==W.x||n.image.height!==W.y)&&(n?.dispose(),n=new t(W.x,W.y),n.format=v,n.internalFormat=`RGB8`,n.minFilter=n.magFilter=i,z.uInterior.value=n),e.copyFramebufferToTexture(n)};function we(e){let t=new Float32Array(3*Math.round(e*ee));for(let e=0;e<t.length;e++)t[e]=S();return t}function Te(){let e=new o,t=new c(1,1);e.setAttribute(`position`,t.attributes.position),e.setIndex(t.index);let n=we(1380);return e.instanceCount=n.length/3,e.setAttribute(`aSeed`,new a(n,3)),B(e,`
      varying vec4 vRain;
      varying vec2 vDrop;
      void main(){
        float streak=(1.-vDrop.x*vDrop.x)*(1.-vDrop.y*vDrop.y);
        gl_FragColor=vec4(vRain.rgb,vRain.a*streak);
      }`,{},5,H,me)}function Ee(e,t,n,r=w){let i=new d;return i.setAttribute(`position`,new te(t,3)),B(i,`
      varying vec4 vColor;
      void main(){
        vec2 d=gl_PointCoord*2.-1.;
        float r=dot(d,d);
        float falloff=exp(-4.2*r)*(1.-smoothstep(.72,1.,r));
        gl_FragColor=vec4(vColor.rgb,vColor.a*falloff);
      }`,{[e]:1},n,H,pe,r,p)}B(ye(S,!0),ge,{DISTANT:1},-5,{...H,...V},he,C),B(ye(S,!1),ge,{},2,{...H,...V},he),Ee(`LAMPS`,U.geometry.userData.lights,3,U),Ee(`FOAM`,we(5300),4),Te(),Ee(`DUST`,we(490),6,C);function De(e,t){let n=1-M(e,.81,1.37);k.y=Math.max(r?6.15:6.72+n*1.66,5.82/e),k.x=k.y*e,_.fov=2*_e(Math.atan(k.y/24)),z.uScale.value=t*12/k.y}function G(e,t){let n=0;for(let r=0;r<R.length;r+=4)n+=R[r+2]*P(e*R[r]+t*R[r+1]+R[r+3]);return 1.075+e*D.x+t*D.y+n*z.uSea.value}let K=!1,Oe=.5,ke=0,Ae=0,q=0,je=0,J=0,Y=0,X=0,Me=0,Z=0,Q=0,$=10,Ne=-1,Pe=.32;function Fe(e,t,n,r){if(K){let t=(e-Oe)*k.x;Ae=N(ke-e*k.x*.175,-.32,Pe);let n=N((r-je)*.001,.008,.09);q=.35*q-.65*N(t*.175/n,-3,3),$=0}Oe=e,je=r}function Ie(e,t){K=e,e?($=q=0,ke=J+Oe*k.x*.175,Ae=J):t!==void 0&&t-je<95&&(Y=.47*Y+.53*q)}function Le(){K=!1}function Re(){$=0,Y=Ne*(m?1.2:2.85),Ne*=-1}function ze(e){let t=g.auto?M($,2,4)*(.082*P(1.81*Q)+.029*P(Q*2.7)):0,n=K?Ae:t,r=Math.ceil(e*120);for(let t=0;t<r;t++){let t=e/r;Y+=t*((n-J)*(K?495:74)-Y*(K?37:m?16:5.7)),J+=Y*t,L(J)>Pe&&(J=Math.sign(J)*Pe,Y*=-.095),X+=t*((-Math.tan(J)-D.x)*48-X*4.65),D.x=N(D.x+X*t,-.395,.395),Z+=t*(-8.4*Me-3.1*Z-12*(D.x+J)),Me+=t*Z}w.rotation.z=J,w.position.x=-Math.sign(J)*1.69*(1-F(J)),w.position.y=Math.max(0,1.645*L(P(J))-.005*F(J),1.72*L(P(J))-.029*F(J))+.002,re.set(w.position.x,J),z.uSlosh.value=Math.min(1,L(X)*.38+L(Y)*.17)}function Be(e,t){let n=m&&!g.auto?0:t*g.speed;$+=t,Q+=n,ze(t),z.uTime.value=Q,z.uRain.value=g.rain,z.uSea.value=g.waves*(.84+.42*z.uSlosh.value);let r=(Q+.1)%5.76,i=m?0:I(-r*4.6)+.52*I(-L(r-.31)*19);z.uStrike.value=Math.floor((Q+.1)/5.76),z.uFlash.value=i*g.lightning,z.uCharge.value=m?0:g.lightning*(1.34*i+.78*I(-L(r-3.42)*7.1));for(let e=0;e<j.length;e++)R[e*4+3]=Q*j[e][3]+e*2.28;w.worldToLocal(A.fromArray(_.position)),O.set(-.09+.089*P(Q*.8)+.3*Math.tanh(Me/.3),.34+.076*F(Q*.62));let{x:a,y:o}=O,s=G(a+.74,o+.14),c=G(a-.74,o-.14);U.position.set(a,.43*G(a,o)+.285*(s+c)+.024,o),U.rotation.set((G(a,o-.32)-G(a,o+.32))*.54+.037*F(2.2*Q),-.18+.065*P(.94*Q),Math.atan((s-c)/1.48)+.043*P(Q*1.8),`YXZ`)}return De(e,300),Be(0,0),{camera:_,params:g,background:330258,objects:[C],resize:De,update:Be,pointer:Fe,hold:Ie,leave:Le,pulse:Re}}export{R as createStormInABottle};