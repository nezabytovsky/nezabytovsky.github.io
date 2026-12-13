import{B as e,Dt as t,M as n,N as r,Ot as i,Q as a,U as o,c as s,et as c,ft as l,ht as u,j as d,k as f,nt as ee,s as p}from"./three.module-CgB8PgLo.js";import{n as m}from"./BufferGeometryUtils-BnFQ6vKq.js";var h=`uniform float uTime,uFilm,uBloom;
varying vec3 vWorld,vN,vLayer;

// Long soft boxes, two flags and a strip of light along the horizon.
// Work in display values so the shared gallery and page match.
float box(vec3 r,vec3 axis,vec3 up,float w,float h,float softness) {
  vec3 right = normalize(cross(up,axis));
  vec2 p = abs(vec2(dot(r,right),dot(r,cross(axis,right)))) - vec2(w,h)*dot(r,axis);
  return 1.-smoothstep(-softness,softness,max(p.x,p.y));
}
void main() {
  vec3 v = normalize(cameraPosition-vWorld);
  vec3 n = normalize(vN);
  if(dot(n,v)<0.) n = -n;
  float f = max(0.,dot(n,v));
  vec3 r = reflect(-v,n);
  float edge = pow(1.-f,3.8);
  vec3 up = vec3(0.,1.,0.);
  vec3 top = normalize(vec3(-.2,.95,.18));
  float key = box(r,normalize(vec3(-.81,.49,.21)),vec3(.39,.92,.1),.18,1.52,.092);
  float light = box(r,top,vec3(.08,-.13,1.),1.16,.54,.24);
  float strip = box(r,normalize(vec3(.86,-.18,-.21)),vec3(.28,1.,0.),.081,1.82,.044);
  float warm = box(r,normalize(vec3(.61,-.58,.42)),vec3(.72,.91,0.),.56,.078,.073);
  float rim = smoothstep(.47,.98,-r.z);
  float gleam = exp(-12.*abs(r.y+0.34+0.34*r.x));
  vec3 env = vec3(.034,.042,.062)+vec3(.145,.2,.26)*max(r.y+.04,0.);
  env += light*vec3(.67,.79,.96) + key*vec3(.92,1.13,1.36);
  env += strip*vec3(1.24,1.02,1.06)+warm*vec3(1.08,.64,.41);
  env += gleam*vec3(.31,.22,.46)+rim*vec3(.24,.44,.55);
  // Interference varies with thickness across each leaf and viewing angle.
  float optical = 4.4*f + 1.65*vLayer.y + 1.16*sin(1.8*vWorld.x+vWorld.y+uTime*.44);
  vec3 film = 0.5+0.5*cos(optical+vec3(1.,3.2,4.85));
  float mask = uFilm*(.54+.084*uBloom);
  vec3 color = env*mix(vec3(1.),.24+film*.96,mask);
  color += film*mask*(.032+.134*(1.-f)) + edge*vec3(.42,.55,.68);
  color += smoothstep(.976,1.,vLayer.z)*vec3(.084,.1,.15);
  color *= vLayer.x;
  color = mix(vec3(dot(color,vec3(.32,.54,.14))),color,.84)*vec3(.93,.985,1.055);
  color += max(0.,max(key,strip)-.7)*.53*vLayer.x;
  gl_FragColor = vec4(color,1.);
}
`,g=`attribute vec3 aAxis;
uniform float uTime,uBloom,uField,uPull;
uniform vec3 uMagnet;
varying vec3 vWorld,vN,vLayer;

void main() {
  vec3 d = normalize(position);
  float nearPole = dot(aAxis,uMagnet);
  float pull = pow(max(nearPole,0.),6.);
  float poles = pow(abs(nearPole),3.);
  float flow = 0.5+0.5*sin(6.7*aAxis.x + 4.1*aAxis.y - uTime*1.6);
  float height = uField*(0.12 + 0.24*flow + 0.43*poles + 0.44*uPull*pull);
  height = mix(height,0.27+0.09*flow+0.26*pull*uField,uBloom);
  float radius = mix(1.48,0.41,uBloom);
  // A rounded conical cap with a horizontal tangent at each cell boundary.
  float r = sqrt(0.00036+dot(d-aAxis,d-aAxis));
  float s = max(0.,1.-r/0.173);
  float amp = height*s*s;
  float dr = -height*2.*s/(r*0.173);
  vec3 phase = d*5.2 + vec3(uTime*0.78,uTime*0.61,-uTime*0.84);
  radius += 0.033*dot(sin(phase),vec3(1));
  float align = dot(d,uMagnet);
  float rise = uField*uPull*0.24*pow(max(align,0.),5.);
  vec3 grad = dr*(d-aAxis) + 0.1716*cos(phase)
      + uField*uPull*1.2*pow(max(align,0.),4.)*uMagnet;
  radius += amp + rise;
  vec3 n = normalize(d-(grad-d*dot(grad,d))/radius);
  vN = mat3(modelMatrix)*n;
  vWorld = (modelMatrix*vec4(radius*d,1.)).xyz;
  vLayer = vec3(0.62+0.38*s,s+0.2*flow,0.);
  gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
`,_=`attribute vec4 aSeed;
uniform float uTime,uBloom,uField,uPull;
uniform vec3 uMagnet;
varying vec3 vWorld,vN,vLayer;

vec3 petal(vec2 p,float opening, float angle, float lengthScale) {
  float t = clamp(p.x,.0001,.9999);
  float tier = aSeed.y, side = cos(p.y);
  float twist = -0.46*t*t + 0.18*tier + 0.038*side*sin(t*3.141593);
  float a = angle + twist;
  vec3 outDir = vec3(cos(a),sin(a),0.);
  vec3 lateral = vec3(-sin(a),cos(a),0.);
  // Swept lanceolate cross-section with a central crease and rolled edges.
  float profile = pow(max(0.0001,sin(t*3.141593)),0.72);
  float width = (0.476-0.209*tier)*profile*(0.75+t*.61);
  float radial = 0.27 + t*(2.54-1.72*tier)*lengthScale;
  float z = -.47 + tier*.99 + (0.49 + 0.71*tier)*sin(t*2.08)
          + t*t*t*(0.16-0.58*tier) + (0.13*aSeed.w-0.07)*t;
  z += 0.17*t*sin(t*4.8 + uTime*1.48 + 5.2*aSeed.z);
  z += width*(.42*side*side+.032*exp(-22.*side*side)+0.34*side*t);
  z += sin(p.y)*profile*(0.057+0.12*(1.-t));
  vec3 open = radial*outDir + side*width*lateral + vec3(0.,0.,z);
  vec3 closed = outDir*(0.14+0.49*t) + vec3(0.,0.,tier*0.5);
  return mix(closed,open,opening);
}
void main() {
  float tier = aSeed.y;
  float angle = aSeed.x + 0.19*uBloom*tier;
  float opening = smoothstep(0.03+0.21*tier, .73+0.24*tier,uBloom);
  float pole = max(dot(vec3(cos(angle),sin(angle),0.),uMagnet),0.);
  float reach = .955+.095*aSeed.z + 0.12*uField*uPull*pow(pole,5.);
  vec2 p = vec2(uv.x,uv.y*6.2831853);
  vec3 pos = petal(p,opening,angle,reach);
  vec3 u = petal(p+vec2(.0009,0.),opening,angle,reach)-petal(p-vec2(.0009,0.),opening,angle,reach);
  vec3 v = petal(p+vec2(0.,.002),opening,angle,reach)-petal(p-vec2(0.,.002),opening,angle,reach);
  vN = mat3(modelMatrix)*normalize(cross(v,u)+vec3(0.,0.,1.e-10));
  vWorld = (modelMatrix*vec4(pos,1.)).xyz;
  vLayer = vec3((.18+.82*smoothstep(.04,.87,p.x))*(1.-.2*tier),tier+p.x*.2,abs(cos(p.y)));
  gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
}
`,v=`attribute vec4 aSeed;
uniform float uTime,uBloom,uScale,uPull,uField,uFilings,uBurst;
uniform vec3 uPole;
#ifdef DROP
varying vec3 vWorld,vN,vLayer;
#else
varying vec4 vColor;
#endif

void main() {
  float a = aSeed.x + uTime*.104;
  vec3 axis = normalize(uPole);
  vec3 side = normalize(cross(axis,vec3(0.,1.,0.)));
  vec3 arc = side*cos(a) + cross(axis,side)*sin(a);
  float phase = aSeed.y*6.283185 + (0.21+0.23*aSeed.z)*uTime;
  float s = sin(phase), c = cos(phase);
  float radius = (2.18+1.5*aSeed.z) * (.93 + .14*uField) + uBurst*1.16;
  float random = aSeed.w-.5;
  float energy = .44+.56*abs(c);
  float spread = (aSeed.w-.5)*aSeed.w*aSeed.w;
  vec3 p = (axis*c + arc*s) * (radius*(.22+.78*s*s)+.17*spread);
  p += .14*spread*side;
  p += arc*(random*.075+uBloom*.22) + axis*(uPull*.21);
  p += vec3(cos(a+phase*2.),sin(phase+a*3.),sin(a*.7+phase))*.014*sin(a*44.);
#ifdef DROP
  float scale = (0.008 + .092*pow(aSeed.w,5.))*(.8+.2*sin(a+uTime));
  vec3 tangent = normalize(-axis*s + arc*c);
  float stretch = 1.+.65*energy;
  vec3 delta = position + tangent*dot(position,tangent)*(stretch-1.);
  vN = normalize(position + tangent*dot(position,tangent)*(1./stretch-1.));
  vLayer = vec3(.94, aSeed.y,0.);
  vWorld = p + delta*scale;
  gl_Position = projectionMatrix*viewMatrix*vec4(vWorld,1.);
#else
  vec4 mv = viewMatrix*vec4(p,1.);
  gl_Position = projectionMatrix*mv;
  float bright = pow(aSeed.w,9.) * (.68+.32*cos(uTime*3.8+aSeed.y*22.));
  gl_PointSize = clamp((.013+.022*bright)*uScale*10./(-mv.z),1.,12.);
  vec3 color = mix(vec3(.29,.76,.99),vec3(.98,.61,.45),.5+.5*arc.x);
  float fade = (.335+bright*.84) * (.44+.56*energy) * (.25+.75*smoothstep(1.4,2.9,length(p)));
  vColor = vec4(color,uFilings*fade*(.68+.32*uField));
#endif
}
`,{smoothstep:y,damp:b,lerp:x}=e;function S(e){function t(e){let t=new d(1,e);return t.deleteAttribute(`uv`),t.deleteAttribute(`normal`),m(t)}let n=t(e),r=t(2).attributes.position.array,i=n.attributes.position.array,a=new Float32Array(i.length);for(let e=0;e<i.length;e+=3){let t=-1,n=0;for(let a=0;a<r.length;a+=3){let o=i[e]*r[a]+i[e+1]*r[a+1]+i[e+2]*r[a+2];o>t&&(t=o,n=a)}a[e]=r[n],a[e+1]=r[n+1],a[e+2]=r[n+2]}return n.setAttribute(`aAxis`,new p(a,3)),n}function C(e,t){let i=new r;return i.index=e.index,i.setAttribute(`position`,e.attributes.position),i.setAttribute(`uv`,e.attributes.uv),i.setAttribute(`aSeed`,new n(t,4)),i.instanceCount=t.length/4,i}function w({aspect:n,preview:r=!1,mobile:d=!1,reduced:m=!1}){let w={speed:1,field:1,film:1,filings:1,auto:!m&&!r},T={position:[0,0,10],target:[0,0,0],fov:36},E=7985;function D(){return E=Math.imul(1664525,E)+1013904223|0,(E>>>0)/4294967296}let O=r||d,k=new f,A=new t,j=new i,M=new i,N={uTime:{value:0},uBloom:{value:0},uPull:{value:0},uField:{value:1},uMagnet:{value:M},uView:{value:A},uScale:{value:1},uPole:{value:j},uFilm:{value:1},uFilings:{value:1},uBurst:{value:0}};function P(e,t,n={}){let r=new o(e,new l({uniforms:N,vertexShader:t,fragmentShader:h,defines:n}));return r.frustumCulled=!1,r}let F=P(S(r?37:d?65:106),g),I=[];for(let e=0;e<5;e++){let t=15-e;for(let n=0;n<t;n++)I.push((n+.02*D())*2*Math.PI/t+e*2.39996,e/4,D(),D())}let L=P(C(new a(1,1,O?27:52,O?16:32),new Float32Array(I)),_);L.material.side=1,k.add(F,L);function R(e){let t=new Float32Array(e*4);for(let n=0;n<e;n++){let e=Math.floor(D()*28);t[4*n]=e*2.39996+(D()-.5)*.028,t[4*n+1]=D(),t[4*n+2]=e%17/17+.013*D(),t[4*n+3]=D()}return t}let z=P(C(new u(1,O?8:13,O?6:9),R(r?94:d?180:308)),v,{DROP:1}),B=r?9300:d?27800:57200,V=new s;V.setAttribute(`position`,new p(new Float32Array(B*3),3)),V.setAttribute(`aSeed`,new p(R(B),4));let H=new c(V,new l({uniforms:N,vertexShader:v,fragmentShader:`
      varying vec4 vColor;
      void main() {
        vec2 p = (gl_PointCoord-0.5)*2.;
        gl_FragColor = vec4(vColor.rgb,vColor.a*(1.-smoothstep(0.06,1.,dot(p,p))));
      }`,transparent:!0,depthWrite:!1,blending:2}));H.frustumCulled=!1;let U=new o(new a(2,2),new l({uniforms:N,depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy,0.,1.);
      }`,fragmentShader:`
      uniform vec2 uView;
      varying vec2 vUv;
      uniform float uBloom;
      void main() {
        vec2 p = (vUv-.5)*uView;
        float falloff = exp(-0.077*dot(p,p));
        float mist = exp(-0.13*dot(p-vec2(-1.6,1.3),p-vec2(-1.6,1.3)));
        float ember = exp(-0.17*dot(p-vec2(2.1,-.8),p-vec2(2.1,-.8)));
        vec3 c = vec3(.012,.017,.031)+vec3(.084,.125,.165)*falloff;
        c += vec3(.134,.234,.283)*mist + vec3(.18,.065,.09)*ember;
        c += vec3(.07,.061,.17)*falloff*uBloom;
        c *= 1.-0.66*smoothstep(.22,.74,length(vUv-.5));
        c += (fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5)*.014;
        gl_FragColor = vec4(c,1.);
      }`}));U.renderOrder=-1,U.frustumCulled=!1;let W=new ee,G=new i(0,0,1),K=0,q=10,J=0,Y=r||m?3.2:-1,X=2.85;function Z(t,n){A.y=Math.max(6.76,6.83/t),A.x=A.y*t,N.uScale.value=n/A.y*(r?1.6:d?1.25:1),T.fov=2*e.radToDeg(Math.atan(A.y/20))}function Q(e,t){G.set((e-.5)*A.x,(.5-t)*A.y,0),G.z=.32+Math.sqrt(Math.max(0,2.1-G.lengthSq())),G.normalize(),q=0}function te(){q=6}function ne(){Y=Y<0?0:Y>=1.86&&Y<5.55?5.55:Y>=5.55?1.86*(7.95-Y)/2.4:7.95-2.4*Y/1.86}function $(e,t){let n=t*w.speed;q+=t,(!m||w.auto)&&(K+=n),Y<0&&w.auto&&(X-=n)<=0&&(Y=0),Y>=0&&(w.auto||Y<1.86||Y>=5.55)&&(Y+=n,Y>=7.95&&(Y=-1,X=4.8));let r=y(Y,0,1.86)*(1-y(Y,5.55,7.95)),i=y(Y,0,.7)*(1-y(Y,.7,2.4));J=b(J,1-y(q,1.75,3.8),7,t);let a=.5*Math.sin(K*.38)+G.x*J*.32;k.rotation.set(-.31+.32*Math.sin(K*.48)-G.y*J*.3,a,K*.12+r*.52,`YXZ`),k.position.y=.065*Math.sin(K*1.13),F.position.z=r*1.08;let o=x(.79*Math.cos(K*.48),G.x,J),s=x(.82*Math.sin(K*.48),G.y,J);j.set(o,s,x(.27,G.z,J)).normalize(),M.copy(j).applyQuaternion(W.copy(k.quaternion).invert()),N.uTime.value=K,N.uBloom.value=r,N.uBurst.value=i,N.uPull.value=J,N.uField.value=w.field,N.uFilm.value=w.film,N.uFilings.value=w.filings,L.visible=r>.001,H.visible=w.filings>0}return Z(n,300),$(0,0),{params:w,camera:T,objects:[U,k,z,H],background:461588,get actionLabel(){return Y>=0&&Y<5.55?`Fold`:`Bloom`},resize:Z,pointer:Q,leave:te,pulse:ne,update:$}}export{w as createFerroBloom};