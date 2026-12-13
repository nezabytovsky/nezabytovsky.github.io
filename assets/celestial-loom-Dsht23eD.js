import{B as e,Dt as t,M as n,N as r,Ot as i,Q as a,T as o,U as s,b as c,c as l,et as u,f as d,ft as f,kt as p,rt as m,s as h,w as g}from"./three.module-CgB8PgLo.js";import{t as _}from"./GPUComputationRenderer-BVg1-G7S.js";var{sin:v,cos:y,PI:b,pow:x}=Math,S=2*b,{lerp:C,smoothstep:w}=e;function T(e,t){let n=S*t+.69*e+.1*v(4*S*t+5*e),r=e*e*e,a=.14*v(6*n+e)+.075*y(11*n-2*e),o=.004+1.701*e,s=(2.12+a*r)*v(o)*(1-.063*v(b*e)),c=s*y(n),l=s*v(n),u=-1.68*y(o)+r*(.2*v(5*n)+.105*y(9*n))-.27*l;return new i(-1.64+.71*c+.704*u,.69+.704*c-.71*u,l)}function E(e,t,n,r,a){let o=new d([T(1,e),...t.map(e=>new i(...e))]);return(e,t)=>{let s=o.getPoint(e),c=o.getTangent(e),l=new i(-c.y,c.x,0).normalize(),u=new i().crossVectors(c,l),d=t*2-1,f=n*(.33+.67*x(v(b*e),.72))*(1-.86*w(e,.71,1)),p=a+r*e+1.23*v(6.7*e+a)+.68*d,m=.17*v(6.6*d+8*e+a)+.19*y(2.4*d-8.5*e);return s.addScaledVector(l,f*(d*y(p)-m*v(p))),s.addScaledVector(u,f*(d*v(p)+m*y(p))),s}}function ee(e,t){let n=e?60:t?80:104,r=n+1,i=19397;function a(){return i=Math.imul(1664525,i)+1013904223|0,(i>>>0)/4294967296}let s=[],l=[],u=[];function d(i,o,c,d,f,p=!1){let m=s.length/(4*r),h=m+i-1;u.push({start:m,end:h});for(let e=0;e<i;e++){let t=e/(i-1);for(let e=0;e<r;e++){let r=e/n,i=f(r,t),a=p?(.11+.89*w(r,0,.15))*(1-w(r,.76,1)):.32+.68*w(r,.01,.42);s.push(i.x,i.y,i.z,a)}}let g=Math.round(o*(e?.32:t?.66:1));for(let e=0;e<g;e++){let t=(e+.88*a())/g,n=(.32+1.4*a()**3)*(.62+.38*y(19*t+c));l.push(C(m,h,t),c+.32*t,a(),d*n*o/g)}}d(65,480,-.22,1.22,(e,t)=>T(e,t)),d(32,292,.013,.47,(e,t)=>T(.012+.988*t,e)),d(11,104,-.09,.77,(e,t)=>T(.94+.09*t+.034*v(16*b*e),e));for(let[e,t,n,r,i,a]of[[.33,.71,5.2,.4,.11,[[-1.4,-.41,1.72],[-.62,-1.23,1.33],[.4,-1.68,.78],[1.68,-1.74,-.45],[2.77,-1.32,-1.09],[3.75,-1.2,-.33],[4.92,-1.66,.53]]],[.15,.81,-5.9,1.1,.38,[[-.21,.85,1.39],[.57,.28,.8],[1.68,.15,.06],[2.66,.56,-.63],[3.53,.61,-.87],[4.37,.1,-.28],[5.01,.24,.45]]],[.47,.64,5.6,2,-.32,[[-2.26,-1.23,.37],[-1.28,-1.83,-.31],[.05,-1.58,-.87],[1.1,-.81,-.65],[2.06,-.49,.18],[3.07,-.88,.47],[3.84,-1.84,.17],[4.72,-2.14,-.43]]],[.78,.77,6.8,-1.3,.57,[[.07,-.25,-1.5],[.57,-1.07,-.46],[1.73,-1.42,.72],[2.52,-.96,1],[3.23,.14,.49],[4.14,.65,-.45],[4.94,.55,-1.02]]],[.92,.5,-4.2,2.1,-.03,[[.47,1.47,-1.11],[1.23,.77,-.32],[2.27,.45,.34],[3.08,.82,.22],[3.8,1.28,-.43],[4.47,1.46,-.65]]]])d(19,206,i,.86,E(e,a,t,n,r),!0);for(let e=0;e<13;e++){let t=e*2.39996,n=(e+.5)/13,r=[];for(let e=0;e<7;e++){let n=e/6;r.push([-1.26+n*(5.2+a()*.32)+.49*y(t+5*n),-.47-1.09*v(b*n)+1.15*y(t)+.62*v(8*n+t),1.49*v(t+4.4*n)])}d(5,38,.22+.52*v(t),1.04,E(n,r,.095+.14*a(),7,t),!0)}let f=new Float32Array(s),p=f.length/(r*4),h=new Float32Array(f.length),g=new c(h,r,p,m,o),_=new Float32Array(r*p*9);for(let e=0,t=0;e<f.length;e+=4,t+=9){let n=f[e],r=f[e+1],i=f[e+2],a=w(n,-1.2,2.9),o=1.63*n+.64*i,s=.91*r+.44*i,c=4*r+.5*i,l=o*.88+.65*r;_[t]=.073*(1-a),_[t+1]=.14*v(s),_[t+2]=.14*y(s),_[t+3]=(.106+.39*a)*v(o),_[t+4]=(.106+.39*a)*y(o),_[t+5]=.08*y(c),_[t+6]=.08*v(c),_[t+7]=(.11+.42*a)*y(l),_[t+8]=(.11+.42*a)*v(l),h[e+3]=f[e+3]}function x(e,t,n,r){let i=t+.063*v(e*.32),a=y(i),o=v(i),s=v(e*1.38),c=.19*v(e*.39),l=y(c),u=v(c),d=y(e*.74),p=v(e*.74),m=y(e*1.28),b=v(e*1.28),x=y(e),S=v(e),C=y(1.28*.88*e),w=v(1.28*.88*e);for(let e=0,t=0;e<f.length;e+=4,t+=9){let i=f[e],c=f[e+1],g=_[t]*s,v=i+g*(i+1.6)+_[t+1]*d+_[t+2]*p,y=c+g*(c-.66)+_[t+3]*m-_[t+4]*b+_[t+5]*x+_[t+6]*S,T=f[e+2]+_[t+7]*C+_[t+8]*w,E=y*l-T*u;h[e]=v*a-E*o+n,h[e+1]=v*o+E*a+r,h[e+2]=T*l+y*u}g.needsUpdate=!0}return{rows:p,columns:r,texture:g,positions:h,pose:x,batches:u,fibers:new Float32Array(l)}}var D=`uniform vec4 uPatch;       // picked node, first & last row of its strip
uniform vec3 uGrab;        // target displacement, grip
uniform vec2 uKick;        // impulse accumulated between physics ticks
uniform float uSpring, uRipple;

void main() {
  ivec2 id = ivec2(gl_FragCoord.xy);
  int last = int(resolution.x)-1;
  vec4 state = texelFetch(history, id, 0);
  vec2 before = texelFetch(history,ivec2(max(id.x-1,0),id.y),0).xy;
  vec2 after = texelFetch(history,ivec2(min(id.x+1,last),id.y),0).xy;
  vec2 bend = before+after-2.*state.xy;
  float influence = 0.;
  if (float(id.y)>=uPatch.z && float(id.y)<=uPatch.w) {
    vec2 span = vec2(.076*float(last),clamp(.19*(uPatch.w-uPatch.z),1.5,6.));
    vec2 r = (vec2(id)-uPatch.xy)/span;
    float w = max(0.,1.-.33*dot(r,r));
    influence = w*w*w;
  }
  float grip = influence*uGrab.z;
  vec2 force = uSpring*bend - .0024*state.xy;
  force += .14*grip*(uGrab.xy-state.xy) + influence*uKick;
  if(uRipple!=0.){
    float angle = 6.283185*float(id.y)/resolution.y;
    float d = (float(id.x)/float(last)-.46-.11*cos(angle*2.))*14.;
    force += uRipple*exp(-d*d)*vec2(cos(angle),sin(angle));
  }
  // Position Verlet in the co-moving frame of the rest curve.
  // Endpoints are pinned; the rest of the strand can overshoot freely.
  vec2 nextP = state.xy + (.981-.26*grip)*(state.xy-state.zw) + force;
  gl_FragColor = (id.x==0 || id.x==last) ? vec4(0.) : vec4(nextP,state.xy);
}
`;function O(e,t,n,r){if(e?.extensions.has(`EXT_color_buffer_float`)){let i=new _(t,n,e),a=i.addVariable(`history`,D,i.createTexture());if(i.setVariableDependencies(a,[a]),Object.assign(a.material.uniforms,r),!i.init())return{get texture(){return i.getCurrentRenderTarget(a).texture},step(){i.compute()},dispose(){i.dispose()}};i.dispose()}return k(t,n,r)}function k(t,n,r){let i=new Float32Array(t*n*4),a=new c(i,t,n,m,o);a.needsUpdate=!0;function s(){let o=r.uPatch.value,s=r.uGrab.value,c=r.uKick.value,l=r.uSpring.value,u=r.uRipple.value,d=t-1,f=e.clamp(.19*(o.w-o.z),1.5,6);for(let e=0;e<n;e++){let r=(e-o.y)/f,a=e>=o.z&&e<=o.w,p=2*Math.PI*e/n,m=0,h=0;for(let n=1;n<d;n++){let f=(e*t+n)*4,g=i[f],_=i[f+1],v=(n-o.x)/(.076*d),y=a?Math.max(0,1-.33*(v*v+r*r))**3:0,b=y*s.z,x=l*(m+i[f+4]-2*g)-.0024*g+.14*b*(s.x-g)+y*c.x,S=l*(h+i[f+5]-2*_)-.0024*_+.14*b*(s.y-_)+y*c.y;if(u){let e=(n/d-.46-.11*Math.cos(p*2))*14,t=u*Math.exp(-e*e);x+=t*Math.cos(p),S+=t*Math.sin(p)}i[f]=g+(.981-.26*b)*(g-i[f+2])+x,i[f+1]=_+(.981-.26*b)*(_-i[f+3])+S,i[f+2]=m=g,i[f+3]=h=_}}a.needsUpdate=!0}return{texture:a,step:s,dispose(){a.dispose()}}}var A=`attribute vec4 aThread;
uniform sampler2D uPaths, uHistory;
uniform float uTime, uIris, uGlow, uScale;
uniform vec2 uPixels;
uniform vec2 uFocus;
uniform float uTouch;
varying vec3 vColor;
varying float vSide;

struct Sample {
  vec4 rest;
  vec4 state;
};

Sample node(int col) {
  ivec2 id = ivec2(col,int(aThread.x));
  float f = fract(aThread.x);
  ivec2 up = id + ivec2(0,1);
  return Sample(
    mix(texelFetch(uPaths,id,0),texelFetch(uPaths,up,0),f),
    mix(texelFetch(uHistory,id,0),texelFetch(uHistory,up,0),f)
  );
}

vec3 iridescence(float h) {
  vec3 ice = vec3(.083,.78,1.);
  vec3 mint = vec3(.16,1.,.57);
  vec3 violet = vec3(.36,.20,1.);
  vec3 rose = vec3(1.,.30,.65);
  float phase = .5+.5*sin(h);
  vec3 silk = mix(mint,ice,smoothstep(.04,.44,phase));
  silk = mix(silk,violet,smoothstep(.47,.89,phase));
  silk = mix(silk,rose,smoothstep(.86,1.,phase));
  return max(vec3(.015),mix(ice,silk,uIris));
}

void main() {
  int last = textureSize(uPaths,0).x-1;
  int i = int(position.x);
  float s = float(i)/float(last);
  float seed = aThread.z;
  Sample center = node(i);
  Sample l = node(max(0,i-1));
  Sample r = node(min(last,i+1));
  vec3 p = center.rest.xyz;
  p.xy += center.state.xy;
  vec2 toHand = uFocus*(1.-p.z/cameraPosition.z)-p.xy;
  float nearHand = uTouch*exp(-14.*dot(toHand,toHand));
  p.xy += .56*nearHand*toHand;
  vec3 rest = r.rest.xyz-l.rest.xyz;
  vec3 tangent = rest+vec3(r.state.xy-l.state.xy,0.);
  float stretch = max(0.,length(tangent)/max(.018,length(rest))-1.);
  float strain = smoothstep(.015,.66,.55*stretch+length(center.state.xy)*.35+
                       6.*length(center.state.xy-center.state.zw));
  vec3 dir = normalize(tangent+vec3(1.e-6,0.,0.));
  float shimmer = 1.24*dir.z+.28*dir.y+sin(s*7.+aThread.x*.09-uTime*.66)*.37;
  float hue = 3.64*aThread.y+.57*p.x+.47*p.y+shimmer+.45*sin(uTime*.52)+.31*seed;
  vec3 color = iridescence(hue);
  vec3 heat = mix(vec3(1.,.24,.49),vec3(1.,.89,.52),smoothstep(.42,.99,strain));
  color = mix(color,heat,strain);
  float glint = pow(.5+.5*sin(22.*s+aThread.x*.39-2.8*uTime+seed*.8),9.);
  float flash = pow(.5+.5*cos(s*44.-uTime*(3.4+seed)+seed*93.),32.);
  float gleam = .48+.26*dir.z*dir.z+.41*glint+.35*flash;
  float weight = center.rest.w * aThread.w * gleam * uGlow * (1.+.93*strain);
  float depth = smoothstep(-2.2,2.1,p.z);
  weight *= .44+.74*depth;
  color = mix(color,vec3(.78,.97,1.),.21*glint+.17*flash);
  color += vec3(.23,.36,.25)*nearHand;

  vec4 clip = projectionMatrix*viewMatrix*vec4(p,1.);
  vec2 slope = tangent.xy+clip.xy/vec2(projectionMatrix[0].x,projectionMatrix[1].y)*tangent.z/clip.w;
  vec2 side = normalize(vec2(-slope.y,slope.x)+vec2(1.e-7,0.));
  float offset = .015*(seed-.5)*sin(19.*s+seed*80.+uTime);
  clip.xy += side * offset * vec2(projectionMatrix[0].x,projectionMatrix[1].y);
#ifdef HALO
  // Narrow the halo at folds that turn towards the camera to avoid fans
  // of overlapping triangles extending beyond the edge of the bell.
  float halfWidth = 32.*uScale*smoothstep(.02,.65,length(slope)/max(.001,length(tangent)));
  vColor = .036*color*weight;
#else
  float halfWidth = max(.86,(.88+.46*seed)*uScale);
  vColor = .355*color*weight*(uScale/halfWidth);
#endif
  vSide = position.y;
  clip.xy += side * (halfWidth*vSide) * (2./uPixels) * clip.w;
  gl_Position = clip;
}
`,j=`varying vec3 vColor;
varying float vSide;
void main() {
#ifdef HALO
  float edge = exp(-5.*vSide*vSide);
#else
  float edge = 1.-smoothstep(.0,.97,abs(vSide));
#endif
  gl_FragColor = vec4(vColor*edge,1.);
}
`,M=`uniform sampler2D uPaths,uHistory;
uniform float uTime,uScale,uGlow;
uniform vec2 uView,uFocus;
uniform float uTouch;
varying vec3 vColor;
varying float vSharp;
void main(){
  float seed = position.z;
  float t = uTime;
  vec3 p;
  float phase = t*(1.1 + 1.5*seed)+seed*1631.;
  float blink = pow(.5+.5*cos(phase),8.);
  float light = fract(157.958*seed);
  float size, opacity;
  vec3 hue = mix(vec3(.25,.97,1.),vec3(.95,.49,1.),light);
  if (position.y<0.) {
    // Suspended motes. Foreground grains lose focus and brightness.
    p = vec3((position.x-.5)*uView.x,(-position.y-.5)*uView.y,seed*10.-5.);
    p.xy += vec2(.15*sin(t*.4+31.*seed),.19*cos(t*.27+40.*seed));
    p.xy *= 1.-p.z/14.;
    vec2 d = uFocus*(1.-p.z/14.)-p.xy;
    p.xy += .56*d*uTouch*exp(-dot(d,d)*.78);
    vSharp = 1.-smoothstep(2.4,5.,abs(p.z));
    float glow = pow(light,6.);
    size = 1.3+4.*glow+(1.-vSharp)*(9.+18.*glow);
    opacity = (.2+.6*glow)*(.37+.63*blink)*(.09+.71*vSharp);
  } else {
    // A few travelling beads of light reveal the direction of the weave.
    int row = int(position.y);
    int last = textureSize(uPaths,0).x-1;
    float f = fract(position.x+t*(.035+.082*seed));
    float index = f*float(last);
    ivec2 id = ivec2(int(index),row);
    ivec2 nextId = id+ivec2(1,0);
    vec4 base = mix(texelFetch(uPaths,id,0),texelFetch(uPaths,nextId,0),fract(index));
    vec4 shift = mix(texelFetch(uHistory,id,0),texelFetch(uHistory,nextId,0),fract(index));
    float strain = smoothstep(.08,1.1,length(shift.xy));
    p = base.xyz+vec3(shift.xy,0.);
    float spread = .017+.34*pow(light,5.);
    p += spread*vec3(sin(72.*seed+t),cos(345.*seed-t*.45),cos(188.*seed));
    float star = pow(fract(seed*705.92),19.);
    vSharp = 1.;
    size = 1.2+2.7*light+star*(4.+12.*blink)+strain*4.;
    opacity = (.11+.3*blink+.22*light+star*.65+strain*.38)*base.w;
    opacity *= smoothstep(.0,.09,min(f,1.-f));
    hue = mix(mix(hue,vec3(.85,.96,1.),blink),vec3(1.,.72,.38),strain);
  }
  vec4 mv = viewMatrix*vec4(p,1.);
  gl_Position = projectionMatrix*mv;
  gl_PointSize = clamp(size*uScale*14./(-mv.z),1.,96.);
  vColor = hue*opacity*uGlow;
}
`,N=`varying vec3 vColor;
varying float vSharp;
void main() {
  vec2 q = abs(gl_PointCoord-.5)*2.;
  float rr = dot(q,q);
  float light = .27*exp(-3.9*rr)+vSharp*(exp(-19.*rr)+.46*exp(-31.*min(q.x,q.y)-3.*max(q.x,q.y)));
  gl_FragColor = vec4(vColor*light,1.);
}
`,te=`varying vec2 vUv;
uniform vec2 uView;
uniform float uTime;
uniform vec2 uFocus;
uniform float uTouch;
void main(){
  vec2 uv = vUv-.5;
  vec2 p = uv*uView;
  vec2 q = p+vec2(1.7,-.9);
  vec2 r = p-vec2(1.95,-.47);
  vec3 c = vec3(.006,.009,.032);
  c += vec3(.01,.114,.157)*exp(-.162*dot(q,q));
  c += vec3(.089,.043,.19)*exp(-.15*dot(r,r));
  float t = uTime*.17;
  float a = p.x+.32*p.y+.45*sin(.67*p.y+t)+.23*sin(1.7*p.x+.47*p.y-t);
  float haze = .5+.5*sin(a*2.7+.3*sin(7.*a+t));
  c += vec3(.006,.043,.065)*haze*smoothstep(-1.,3.,p.y)*exp(-.064*dot(p,p));
  vec2 ray = p-uFocus;
  c += vec3(.15,.16,.29)*uTouch*exp(-4.4*dot(ray,ray));
  c *= 1.-.75*smoothstep(.19,.74,length(uv));
  c += .011*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5);
  gl_FragColor = vec4(c,1.);
}
`,{clamp:P,lerp:ne,smoothstep:F,radToDeg:re,damp:ie}=e,I=14,L=1/120;function R(e,t,i){let a=new r,o=[],c=[];for(let t=0;t<e.columns;t++){o.push(t,-1,0,t,1,0);let e=2*t;t&&c.push(e-2,e-1,e,e,e-1,e+1)}a.setIndex(c),a.setAttribute(`position`,new g(o,3));let l=i?e.fibers.filter((e,t)=>t%32<4):e.fibers;a.setAttribute(`aThread`,new n(l,4)),a.instanceCount=l.length/4;let u=new s(a,new f({uniforms:t,vertexShader:A,fragmentShader:j,defines:i?{HALO:1}:{},transparent:!0,depthWrite:!1,side:2,blending:2,forceSinglePass:!0}));return u.name=i?`Silk glow`:`Filaments`,u.frustumCulled=!1,u}function z(e,t,n){let r=new Float32Array(t*3),i=193;function a(){return i=Math.imul(1664525,i)+1013904223|0,(i>>>0)/4294967296}for(let n=0;n<t;n++)r[n*3]=a(),r[n*3+1]=a()*(n%4?e:-1),r[n*3+2]=a();let o=new l;o.setAttribute(`position`,new h(r,3));let s=new u(o,new f({uniforms:n,vertexShader:M,fragmentShader:N,transparent:!0,depthWrite:!1,blending:2}));return s.name=`Stardust`,s.frustumCulled=!1,s}function B({renderer:e,aspect:n,preview:r=!1,mobile:o=!1,reduced:c=!1}){let l={speed:1,tension:1,glow:1,iris:1,auto:!c&&!r},u={position:[0,0,I],target:[0,0,0],fov:28},d=ee(r,o),{columns:m,rows:h,positions:g}=d,_=new p(0,0,-1,-1),v=new i,y=new t,b={uGrab:{value:v},uKick:{value:y},uPatch:{value:_},uSpring:{value:.34},uRipple:{value:0}},x=O(e,m,h,b),S=new t,C=new t,w=new t,T={uPaths:{value:d.texture},uHistory:{value:x.texture},uTime:{value:0},uIris:{value:1},uGlow:{value:1},uView:{value:S},uPixels:{value:new t},uScale:{value:1},uFocus:{value:C},uTouch:{value:0}},E=new s(new a(2,2),new f({uniforms:T,depthTest:!1,depthWrite:!1,fragmentShader:te,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy,0.,1.);
      }`}));E.name=`Night`,E.renderOrder=-1,E.frustumCulled=!1;let D=[E,R(d,T,!0),R(d,T,!1),z(h,r?3400:o?8100:14800,T)],k=0,A=0,j=0,M=0,N=0,B=!1,V=-1,H=0,U=1;function W(e,t,n,r=0,i=0){let a=r*r+i*i,o=n*n,s=-1;for(let{start:n,end:c}of d.batches)for(let l=n;l<=c;l++)for(let u=3;u<m-3;u++){let d=(l*m+u)*4,f=1/(1-g[d+2]/I),p=g[d]*f-e,h=g[d+1]*f-t,v=a?P((p*r+h*i)/a,0,1):0,y=(p-v*r)**2+(h-v*i)**2+.003*(2.5-g[d+2]);y<o&&(o=y,s=d,_.set(u,l,n,c))}return s}let G=-1,K=new t,q=new t,J=new t,Y=new t,X=new t;function ae(e,t,n=!0,r=performance.now()){if(C.set((e-.5)*S.x,(.5-t)*S.y),j=0,n&&G>=0&&r>=G){let e=(r-G)*.001,t=C.x-K.x,n=C.y-K.y,i=Math.hypot(t,n);if(e<.023&&i<.17)return;let a=i/P(e,.01,.068);if((a<4||e>.085||t*X.x+n*X.y<.3*i)&&X.set(0,0),i>.14&&a>5.5&&X.lengthSq()===0){let e=.23+.77*F(a,5.5,23);e>q.length()&&(J.copy(K),Y.set(t,n),q.set(t,n).multiplyScalar(e/i))}}else X.set(0,0);K.copy(C),G=r}function oe(e){B=e,e&&(V=W(C.x,C.y,.78)),j=0}function Z(){B=!1,G=-1,X.set(0,0)}function Q(){H=.09*U,U*=-1,j=0}function $(e,t){let n=1-F(e,.55,1.35);N=-1.21*n,w.set(ne(-.52,-.22,n),.25+.83*n**4),S.y=Math.max(7.25,(11.25-4.25*n+.63*Math.sin(Math.PI*n))/e),S.x=S.y*e,T.uPixels.value.set(t*e,t),T.uScale.value=t/(S.y*122),u.fov=2*re(Math.atan(.5*S.y/I)),d.pose(k,N,w.x,w.y),Z()}function se(){x.dispose(),x=O(e,m,h,b),T.uHistory.value=x.texture,M=A=H=0,V=-1,q.set(0,0),y.set(0,0)}function ce(e,t){let n=t*l.speed;if(j+=n,(!c||l.auto)&&(k+=n,d.pose(k,N,w.x,w.y)),l.auto&&!B&&j>7.8&&Q(),B&&V<0&&(V=W(C.x,C.y,.58)),q.lengthSq()>0&&(V<0&&(V=W(J.x,J.y,.73,Y.x,Y.y)),V>=0&&(y.copy(q).multiplyScalar(B?.045:.108),X.copy(q).normalize()),q.set(0,0)),B&&V>=0){let e=1-g[V+2]/I;v.set(C.x*e-g[V],C.y*e-g[V+1],0),v.clampLength(0,5.4),v.z=1}else v.set(0,0,0),V=-1;let r=G<0?0:.42*(1-F(j,.25,1.3));if(T.uTouch.value=ie(T.uTouch.value,v.z||r,14,t),T.uTime.value=k,T.uIris.value=l.iris,T.uGlow.value=l.glow,b.uSpring.value=.34*l.tension*((m-1)/104)**2,(H||v.z||y.lengthSq())&&(M=5),M>0){for(A+=Math.min(.09,n);A>=L;)b.uRipple.value=H,x.step(),H=0,y.set(0,0),A-=L,M-=L;T.uHistory.value=x.texture}}return $(n,300),{params:l,camera:u,objects:D,background:197914,resize:$,restore:se,pointer:ae,hold:oe,leave:Z,pulse:Q,update:ce}}export{B as createCelestialLoom};