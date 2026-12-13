import{At as e,B as t,C as n,Dt as r,H as i,Ot as a,Q as o,U as s,V as c,X as l,c as u,dt as d,et as f,ft as p,h as m,kt as h,s as g,w as _}from"./three.module-CgB8PgLo.js";var{clamp:v,smoothstep:y}=t;function b(t,n,r){let i=new e(1,1),a=new l;a.position.fromArray(n.position),a.lookAt(...n.target);let o=new d;o.background=new m(0);for(let{geometry:e,material:t}of r){let n=new s(e,new p({uniforms:t.uniforms,defines:{...t.defines,PICK:1},side:2,vertexShader:t.vertexShader,fragmentShader:`
        varying vec3 vPattern;
        varying float vFlight;
        void main() {
          if (vFlight>0.) discard;
          float id=vPattern.z;
          #ifdef VEIL
            if (vPattern.x>.89) discard;
            id+=float(PETALS);
          #endif
          gl_FragColor=vec4((id+1.)/255.,vPattern.xy,1.);
        }`}));n.frustumCulled=!1,o.add(n)}return(e,r,s)=>{let{width:c,height:l}=t.domElement;a.fov=n.fov,a.setViewOffset(c,l,e*c-.5,r*l-.5,1,1);let u=t.getRenderTarget(),d=new Uint8Array(4);try{if(t.setRenderTarget(i),t.render(o,a),!s)return t.readRenderTargetPixelsAsync(i,0,0,1,1,d);let e=t.getContext();return e.bindBuffer(e.PIXEL_PACK_BUFFER,null),t.readRenderTargetPixels(i,0,0,1,1,d),d}finally{t.setRenderTarget(u)}}}function x(e,t,n,i,o){let s=e&&b(e,t,n),c=i.uView.value,l=i.uTouch.value,u=i.uBend.value,d=i.uThrow.value,f=new r,p=new r,m=new r,h=new r,g=new r,_=u.map(()=>new a),x=0,S=0,C=-1,w=1,T=-1,E=!1,D=!1,O=!1,k=0;function A(e,t,n,r=performance.now()){if(x=e,S=t,h.set((x-.5)*c.x,(.5-S)*c.y).sub(f),f.add(h),E||(D=!0),C<0||!n)m.set(0,0),C=r;else if(h.lengthSq()>1e-5){let e=(r-C)*.001;m.lerp(h.multiplyScalar(1/v(e,.002,.08)),1-Math.exp(-Math.max(e,.002)*65)),m.clampLength(0,32),C=r}}function j(e,t){let n=e[0]-1;if(n<0||n>=l.length||u[n].w>0)return-1;let r=l[n],i=e[1]/255,a=e[2]/255,o=t?1:.56+.46*y(m.length(),1,19);return t||!r.w||r.z>.32?r.set(i,a,0,o):(r.x+=(i-r.x)*.35,r.y+=(a-r.y)*.35,r.w=Math.max(r.w,o)),n}function M(e,t){if(E=e,D=!1,k++,e){p.copy(f),m.set(0,0),T=s&&w>0?j(s(x,S,!0),!0):-1;return}if(T<0)return;let n=u[T],r=l[T],a=m.length();if(t!=null&&T<o&&w>0&&t-C<85&&a>7&&f.distanceTo(p)>.63){let e=2.2+1.9*y(a,7,26);d[T].set(m.x*e/a,m.y*e/a,i.uTurn.value,i.uBloom.value),n.w=1e-4,_[T].set(0,0,0)}r.z=0,r.w=.45+.55*y(a,1,15),T=-1}function N(){M(!1),C=-1,m.set(0,0)}function P(t,n){if(w=n,s&&D&&!O&&!E&&w>0){D=!1,O=!0;let t=k;s(x,S,!1).then(e=>{t===k&&w>0&&j(e,!1)}).catch(t=>{e.getContext().isContextLost()||console.warn(t)}).finally(()=>{O=!1})}g.subVectors(f,p).clampLength(0,1.85);for(let e=0;e<l.length;e++){let n=l[e],r=u[e],i=_[e];if(!n.w)continue;if(r.w>0){r.w+=t/2.36,r.w>=1&&(r.set(0,0,0,0),n.w=0);continue}n.z+=t;let a=e===T,o=a?.68:.34*n.w*(1-y(n.z,.1,.4)),s=Math.max(1,Math.ceil(t*100)),c=t/s,d=Math.exp(-14*c);for(let e=0;e<s;e++)i.x=(i.x+((a?g.x:0)-r.x)*198*c)*d,i.y=(i.y+((a?g.y:0)-r.y)*198*c)*d,i.z=(i.z+(o-r.z)*198*c)*d,r.x+=i.x*c,r.y+=i.y*c,r.z+=i.z*c;!a&&n.z>1.3&&(n.w=0,r.set(0,0,0,0),i.set(0,0,0))}return T>=0}return{pointer:A,hold:M,leave:N,update:P}}var S=`uniform float uTime, uSpin, uTurn, uBloom, uScale, uDensity, uGold, uLength;
uniform vec3 uCenter;
uniform mat3 uTilt;
uniform vec2 uView;
const float tau = 6.2831853;
const vec3 pearl = vec3(1.,.823,.485);
const vec3 ruby = vec3(1.,.064,.113);

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*vec3(.1231,.129,.1173));
  q += dot(q,q.yzx+31.71);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);
}
`,C=`// UV, time since contact and stroke strength. The last two slots are ribbons.
uniform vec4 uTouch[PETALS+2];
// Screen displacement, lift and flight progress.
uniform vec4 uBend[PETALS+2];
uniform vec4 uThrow[PETALS];
uniform float uFlex;
#ifdef SPANGLES
varying vec4 vTint;
#else
varying vec3 vPattern;
varying float vFlight;
#ifndef PICK
varying vec3 vWorld, vNormal;
varying float vGlint;
#endif
#endif

#ifdef VEIL
// Two loose ends sweep out of the base. The wave reaches the trailing edge last.
vec3 silk(vec3 uvw) {
  float s=uvw.x, w=uvw.y*2.-1., side=uvw.z*2.-1.;
  float t=uTime*1.14+uvw.z*2.7;
  float wave=s*6.6-t+.32*sin(uTurn-4.*s);
  float sweep=sin(3.65*s-t*.66);
  float aspect=uView.x/uView.y;
  float portrait=1.-smoothstep(.48,1.,aspect);
  float span=mix(5.2,8.35,smoothstep(.9,1.8,aspect))+3.25*portrait;
  float reach=s*uLength*(span-.9+.64*uBloom);
  float x=.43+reach+.56*s*sin(wave);
  float y=-1.47+(.99+uSpin*.86)*sin(wave)*s+1.66*sweep*s+1.37*s;
  float z=-.88-1.6*s+1.46*s*cos(wave);
  float roll=wave*.63+.58*sin(2.4*w+3.1*s);
  float width=(.11+.74*sin(s*3.13))*(1.+.23*cos(wave*2.));
  vec3 p=vec3(side*x,y,z)+width*w*vec3(.27*side*cos(wave),sin(roll),cos(roll));
  // Sweep diagonally into the space above and below the rose on tall screens.
  float angle=portrait*(1.16+.2*sin(t*.47))+.14*sin(uTurn-3.1*s);
  p.xy=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p.xy;
  return uCenter+p;
}
#else
// The same surface is sampled by both the woven mesh and its free fibres.
// s runs from the calyx to the rolled lip. w follows the arc of that lip.
vec3 silk(vec3 uvw) {
  float s=uvw.x, id=uvw.z, k=id/float(PETALS-1);
  float crossAngle=(uvw.y-.5)*3.141593;
  float w=sin(crossAngle);
  float seed=id*2.399963;
  float offset=sin(id*17.82);
  float delay=(1.-k)*.34+.035*(offset+1.);
  float flight=uBend[int(id)].w;
  bool flying=flight>0. && flight<.7;
  vec2 pose=flying ? uThrow[int(id)].zw : vec2(uTurn,uBloom);
  float open=smoothstep(delay,delay+.59,pose.y);
  float breath=sin(uTime*1.52-3.5*s+seed);
  float wave=sin(4.6*w+seed+uTime*1.17);
  float fold=cos(w*9.+seed*2.-s*3.2+uTime*.95);
  float flare=k*(.24+.76*open);

  // The bud wraps around an upright axis. As it opens, the outer petals
  // spread and roll back while the innermost ones stay curled into a spiral.
  float core=1.-smoothstep(.0,.42,k);
  float span=mix(2.73,.82,pow(k,.48))+.5*(1.-open)+.48*core;
  float phi=seed+pose.x+w*span*(.57+.43*s)+.47*(s-1.);
  phi+=.34*(1.-s)*uSpin+.13*flare*breath+.17*offset;
  float roundness=pow(max(0.,cos(crossAngle)),.78);
  float arc=s*(1.-(.44+.27*open)*(1.-roundness));
  float lip=s*s*s*s;
  float curl=(.04+.57*flare)*(.83+.29*wave+.16*fold+.12*offset);
  float tip=mix(1.9-1.12*k*k,1.47+.4*k-1.94*pow(k,2.6),open);
  float height=mix(arc,s*(.94+.06*roundness),core);
  float h=mix(-1.72,tip,height);
  h+=flare*.43*sin(arc*3.141593)-curl*lip*lip*(1.-.6*w*w);
  h+=s*((.09*offset+.15*w)*(1.-.89*core)+(.13*fold+.22*wave+.26*breath)*k*(.42+.58*open));

  // At a given height each wrap of the bud sits outside its predecessor.
  // Once free, a petal follows its own cupped profile instead.
  float y=clamp((h+1.72)/3.77,0.,1.);
  float bud=(.135+1.69*k+s*w*(.083+.087*k))*(.13+.87*pow(4.*y*(1.-y),.76));
  bud-=.12*k*s*w*w*w*w;
  float radius=(.116+k*(2.39+1.4*k))*(.045+.955*arc*(2.-arc));
  radius+=s*w*(.096+.31*k)-.29*s*k*w*w*w*w;
  float r=mix(bud,radius,open)+curl*lip*(1.-.87*w*w);
  r+=k*s*(.055*wave+.033*fold+.1*breath)*(.35+.65*open);

  // Each folded petal has a high shoulder and a softer, turned-back side.
  // Keep the creases fixed to the silk as the bud turns.
  if (open<1.) {
    float closed=(1.-open)*(.16+.84*smoothstep(.04,.72,k));
    float skew=sin(seed*3.1+1.1);
    float shoulder=sin((4.3+.74*skew)*w+seed+.6*offset);
    float pleat=cos(9.7*w-seed*.87+1.7*s);
    float arcWeight=closed*(.21+.79*roundness);
    h+=arcWeight*s*s*(.18*shoulder+.065*pleat+.19*skew*w);
    r+=arcWeight*s*s*(.072*pleat-.05*shoulder);

    // Roll the free margin through an arc with a varying width and angle.
    float width=.16+.034*offset+.04*skew*w+.017*pleat;
    float angle=max(0.,1.+(s-1.)/width)*(1.91+.32*shoulder-.29*skew*w+.16*fold);
    r+=arcWeight*width*1.31*(1.-cos(angle));
    h-=arcWeight*width*1.08*(angle-sin(angle));
  }
  return uCenter+uTilt*vec3(r*cos(phi),h,r*sin(phi));
}
#endif

mat2 rotateBy(float a) {
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}

// Bend a single sheet in its own coordinates. Its root stays sewn into the rose.
// The wave travels across the weave, even if the pointer has already left.
vec4 shape(vec3 uvw, int id) {
  vec3 p=silk(uvw);
  vec4 touch=uTouch[id], bend=uBend[id];
  if (touch.w==0.) return vec4(p,0.);
  float flight=bend.w;
  if (flight>=.7) {
    // The replacement grows in the live pose, free of the old drag offset.
    float growth=smoothstep(.7,1.,flight);
    vec3 root=uCenter+uTilt*vec3(0.,-1.72,0.);
    return vec4(mix(root,p,growth),uFlex*growth*(1.-growth));
  }
  float s=uvw.x, w=uvw.y;
  vec2 diff=uvw.xy-touch.xy;
#ifdef VEIL
  float dist=length(diff*vec2(2.4,.62));
  float hinge=smoothstep(0.,max(.14,touch.x),s);
#else
  float dist=length(diff*vec2(.86,1.36));
  float hinge=smoothstep(0.,max(.26,touch.x),s)*(.58+.42*s);
#endif
  float zone=exp(-dist*dist*4.);
  float wave=(dist-touch.z*1.35)*7.;
  float crest=exp(-wave*wave)*touch.w*(1.-smoothstep(.15,.95,touch.z));
  float glint=zone*abs(bend.z)+.68*crest;
  float flex=hinge*min(1.45,uFlex)*(1.-smoothstep(.0,.42,flight));
  p.xy+=bend.xy*flex*(.42+.58*zone)*(1.-p.z/cameraPosition.z);
  p.yz+=vec2(.57,1.)*flex*(bend.z*(.33+.67*zone)+.26*crest);
  p.z+=flex*diff.y*bend.x*.64;

#ifndef VEIL
  if (flight>0.) {
    // Fold around the centre of the released petal, then drift with the flick.
    float t=flight/.7;
    vec2 push=uThrow[id].xy;
    vec3 hub=silk(vec3(.69,.5,uvw.z));
    vec3 rel=p-hub;
    rel.z+=.52*sin(t*12.+w*5.)*s*smoothstep(0.,.26,t);
    rel.yz=rotateBy(t*3.8)*rel.yz;
    rel.xy=rotateBy(sign(push.x)*t*2.7)*rel.xy;
    // Redirect excess travel along the edge of a narrow viewport.
    vec2 bounds=.42*uView*(1.-(hub.z+1.5)/cameraPosition.z);
    vec2 end=hub.xy+push;
    vec2 spill=end-clamp(end,-bounds,bounds);
    end+=vec2(-spill.y,spill.x)*sign(push.x*push.y)*.65;
    push=clamp(end,-bounds,bounds)-hub.xy;
    p=hub+rel*(1.-.61*smoothstep(0.,.82,t));
    p.xy+=push*t*(2.-t)+vec2(.37*sin(t*6.)*t,2.1*t-3.1*t*t);
    p.z+=1.64*sin(t*2.4);
    glint=.56+.25*sin(8.*t+s*5.);
  }
#endif
  return vec4(p,glint*uFlex*hinge);
}

void main() {
  vec3 uvw=position;
  int id=int(uvw.z);
#ifdef VEIL
  id+=PETALS;
#endif
  float flight=uBend[id].w;
#ifdef SPANGLES
  float free=hash(uvw.yx+uvw.z);
  float jitter=hash(uvw.xy);
  #ifndef VEIL
    // More of the sparkle catches along the hem than deep in the folds.
    uvw.x=1.-pow(1.-uvw.x,2.);
  #endif
  vec4 strand=shape(uvw,id);
  vec3 p=strand.xyz;
  float fray=pow(free,4.)*uvw.x*uvw.x;
  float glow=.5+.5*sin(51.*free+uTime*3.);
  vec3 scatter=vec3(sin(29.*free+uTime),sin(59.*jitter+uTime),sin(138.*free+uTime*2.));
  #ifdef VEIL
    p+=scatter*(.012+fray*(1.3+.64*uSpin));
    float brightness=(.18+.48*glow)*smoothstep(.06,.38,uvw.x)*(1.-smoothstep(.68,1.,uvw.x));
  #else
    p+=scatter*(.017+fray*(1.07+.8*uSpin));
    float brightness=(.14+.52*glow)*smoothstep(.2,.8,uvw.x);
  #endif
  float gleam=strand.w;
  float spray=gleam*free*free;
  p+=spray*vec3(.5*scatter.x,.72+.45*scatter.y,.55*scatter.z);
  if (flight>0.) {
    float split=smoothstep(.18,.67,flight);
    if (flight<.7) {
      p+=split*(scatter*1.7+vec3(0.,1.4*free,.54));
      brightness*=1.-smoothstep(.5,.7,flight);
    } else brightness*=smoothstep(.7,.95,flight);
  }
  vec3 color=ruby*(.44+.56*glow)+pearl*(.39+.65*glow)*smoothstep(.76,.99,jitter)*uGold;
  color+=pearl*gleam*(.4+1.5*glow)*uGold;
  vTint=vec4(color,brightness*(1.+gleam));
  gl_PointSize=clamp(uScale*uDensity*(.008+.026*free+.022*spray),1.,12.);
#else
  vec4 strand=shape(uvw,id);
  vPattern=uvw;
  vFlight=flight;
  #ifndef PICK
    // Normals follow the deformed cloth, including the moving crease.
    vec3 along=shape(uvw+vec3(.001,0.,0.),id).xyz-strand.xyz;
    vec3 across=shape(uvw+vec3(0.,.001,0.),id).xyz-strand.xyz;
    vNormal=normalize(cross(along,across));
    vGlint=strand.w;
    vWorld=strand.xyz;
  #endif
  vec3 p=strand.xyz;
#endif
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,w=`varying vec3 vWorld, vPattern, vNormal;
varying float vGlint, vFlight;

void main() {
  float s=vPattern.x, w=vPattern.y, id=vPattern.z;
  vec3 n=normalize(vNormal);
  vec3 view=normalize(cameraPosition-vWorld);
  float lit=abs(dot(n,normalize(vec3(-.72,.65,.31))));
  float sheen=pow(abs(dot(n,normalize(vec3(.48,.79,-.24)))),8.);
  float rim=pow(1.-clamp(abs(dot(n,view)),0.,1.),2.);
#ifdef VEIL
  float strands=w*69.+sin(s*16.+uTime)*.44;
  float edge=min(w,1.-w)*1.1;
  float alpha=.58*(1.-smoothstep(.62,1.,s))*smoothstep(0.,.16,s);
  float light=1.;
#else
  float strands=sin((w-.5)*3.14159)*(39.+56.*id/float(PETALS))+sin(s*7.+w*8.+id+uTime)*.68;
  float edge=min(1.-s,min(w,1.-w));
  float alpha=.87-(.11+.15*uBloom)*id/float(PETALS);
  float light=(.19+.81*smoothstep(.32,1.,s))*(.5+.5*smoothstep(0.,.23,min(w,1.-w)));
#endif
  float ridge=.5+.5*sin(strands*1.3);
  float grain=hash(vec2(floor(strands),id+38.5));
  float filament=.5+.5*cos(strands*tau);
  float thread=.58+.16*ridge+.42*grain+.23*filament;
  float detail=1.-smoothstep(.5,2.,fwidth(strands));
  thread=mix(1.,thread,detail);
  float band=1.-smoothstep(.0,.004+fwidth(edge),edge);
  float trim=1.-smoothstep(.0,.002+fwidth(edge)*.6,abs(edge-.019));
  float key=smoothstep(-3.,3.,dot(vWorld,vec3(-.45,.84,.27)));
  float satin=pow(s,7.)*(.54+.46*lit);
  vec3 color=mix(vec3(.26,.003,.052),vec3(.95,.051,.097),lit*lit);
  color+=vec3(.91,.34,.23)*sheen+vec3(.74,.145,.083)*rim;
  color+=vec3(.44,.082,.047)*satin;
  color=color*light*thread*(.74+.4*key)+vec3(.044,.002,.013);
  if (vFlight>0.) {
    // Strands unravel at different times. Invisible cloth must not occlude silk behind it.
    float yarn=.16*grain+.1*s;
    alpha*=vFlight<.7 ? 1.-smoothstep(.2+yarn,.4+yarn,vFlight) : smoothstep(.7,.92,vFlight);
    if (alpha<.025) discard;
  }
  color+=vec3(.24,.044,.035)*vGlint;
  float embroidery=(.7*band+.28*trim)*s*s+vGlint*(.16+.56*band+.29*pow(s,4.))+.32*pow(grain,13.)*light*detail;
  color+=pearl*(embroidery+.14*satin*key)*uGold;
  gl_FragColor=vec4(color,min(1.,alpha*(thread+.64*embroidery)));
}
`,T=`varying vec2 vUv;
void main() {
  vec2 p=(vUv-.5)*uView-uCenter.xy;
  vec2 g=p-vec2(-.35,1.18);
  float veil=noise(vec2(p.x*.62+uTime*.08,p.y*.19));
  float column=exp(-.092*pow(abs(g.x+.37*g.y),2.));
  float scatter=.68+.28*veil+.1*noise(p*.6);
  float dust=exp(-.062*dot(g,g))*scatter;
  vec3 c=vec3(.014,.007,.022);
  c+=vec3(.23,.026,.057)*dust+vec3(.24,.091,.064)*dust*column;
  c+=.16*vec3(.83,.45,.24)*noise(vec2((p.x+.37*p.y)*2.1,1.4))*column*scatter;
  c+=vec3(.28,.023,.042)*exp(-.075*p.x*p.x-1.5*pow(abs(p.y+2.4),2.))*scatter;
  c*=.98-.8*smoothstep(.22,.76,length(vUv-.5));
  c+=.023*(hash(gl_FragCoord.xy)-.5);
  gl_FragColor=vec4(c,1.);
}
`,E=`varying vec4 vTint;
void main() {
  float id=position.x, h=position.y, w=position.z;
  float life=fract(16.*h+uTime*(.047+.05*id));
  float a=id*tau+uTime*(.21+.18*h)+uTurn*.52;
  float r=(1.35+w*4.74)*(.76+.41*life);
  vec3 p;
  if (h<.58) {
    p=vec3((id-.5)*20.,(life-.5)*max(11.,uView.y),(w-.5)*12.);
    p.x+=.43*sin(p.y*1.67+uTime*.67);
  } else {
    p=uCenter+vec3(cos(a)*r,(life-.5)*7.2,sin(a)*r);
  }
  float glow=pow(.5+.5*sin(uTime*2.7+id*81.),3.);
  float blur=smoothstep(1.,5.,p.z);
  gl_PointSize=clamp(uDensity*uScale*(.011+.067*glow)*(.5+2.*blur),1.,37.);
  float fade=smoothstep(0.,.16,min(life,1.-life));
  vTint=vec4(mix(ruby,pearl,.29+.71*w),fade*(.12+.76*glow)*(.98-.87*blur)*uGold);
  gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}
`,{smoothstep:D,damp:O}=t,k=25,A=`
  varying vec4 vTint;
  void main() {
    vec2 p = gl_PointCoord*2.-1.;
    float d = dot(p,p);
    float intensity = (1.-smoothstep(.41,1.,d))*exp(-2.1*d);
    gl_FragColor = vec4(vTint.rgb,vTint.a*intensity);
  }`;function j(e,t,n){let r=[],i=[];for(let a=0;a<e;a++)for(let e=0;e<=t;e++)for(let o=0;o<=n;o++){let s=r.length/3,c=s-n-1;r.push(e/t,o/n,a),e&&o&&i.push(s,c,c-1,s,c-1,s-1)}let a=new u;return a.setAttribute(`position`,new _(r,3)),a.setIndex(i),a}function M({renderer:e,aspect:l,mobile:d=!1,reduced:m=!1,preview:_=!1}){let v={position:[0,0,15],target:[0,0,0],fov:32},y={speed:1,trails:1,flex:1,gold:1,auto:!m},b=_?.15:d?.47:1,M=53977;function N(){return M=Math.imul(1664525,M)+1013904223|0,(M>>>0)/4294967296}function P(e,t){let n=new u,r=Math.round(b*e),i=new Float32Array(r*3);for(let e=0;e<3*r;e+=3)i[e]=N(),i[e+1]=N(),i[e+2]=t?Math.floor(N()*t):N();return n.setAttribute(`position`,new g(i,3)),n}let F=new r,I=e=>Array.from({length:e},()=>new h(0,0,0,0)),L=new n(0,0,0,`ZXY`),ee=new i,R={uTime:{value:0},uSpin:{value:0},uTurn:{value:0},uBloom:{value:0},uScale:{value:1},uView:{value:F},uDensity:{value:1/Math.sqrt(b)},uLength:{value:1},uGold:{value:1},uFlex:{value:1},uTouch:{value:I(27)},uBend:{value:I(27)},uThrow:{value:I(k)},uTilt:{value:new c},uCenter:{value:new a}},z=[];function B(e,t,n,r,i={},a={}){let o=r===A,c=new p({uniforms:R,vertexShader:S+n,fragmentShader:S+r,defines:{PETALS:k,...i},...o?{transparent:!0,blending:2,depthWrite:!1}:null,...a}),l=o?new f(t,c):new s(t,c);return l.name=e,l.frustumCulled=!1,l.renderOrder=z.length,z.push(l),l}let V={side:2,transparent:!0,depthWrite:!1,forceSinglePass:!0};B(`Backlight`,new o(2,2),`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = vec4(position.xy,0.,1.);
    }`,T,{},{depthTest:!1,depthWrite:!1});let H=B(`Rose petals`,j(k,_?16:d?28:40,_?26:d?44:64),C,w,{},{...V,depthWrite:!0}),U=B(`Trailing silk`,j(2,_?54:124,_?9:23),C,w,{VEIL:1},V);B(`Petal threads`,P(104e3,k),C,A,{SPANGLES:1}),B(`Loose threads`,P(29500,2),C,A,{SPANGLES:1,VEIL:1}),B(`Gold dust`,P(4900),E,A);let W=x(e,v,[H,U],R,k),G=0,K=0,q=1,J=m||_?1:0,Y=J===1,X=_?3.8:.65;function Z(e,n){F.y=Math.max(9.45,10.45/e),F.x=e*F.y,R.uScale.value=n/F.y,v.fov=2*t.radToDeg(Math.atan(F.y/30)),W.leave()}function Q(){Y=!Y,X=Y?4.8:1.35}function $(e,t){R.uFlex.value=y.flex;let n=W.update(t,y.flex);q=O(q,n?.08:1,13,t);let r=t*y.speed*q,i=+!!Y;J===i?y.auto&&(X-=r)<=0&&Q():J=Y?Math.min(1,J+r/5.2):Math.max(0,J-r/4.2);let a=Math.sin(Math.PI*J),o=D(J,0,1);(!m||y.auto||J!==i)&&(G+=r,K+=r*(.14+a*a*.96)),L.x=.47+.46*o+.09*Math.sin(G*.72),L.z=.18*Math.cos(G*.55)+.12*a,R.uTilt.value.setFromMatrix4(ee.makeRotationFromEuler(L)).multiplyScalar(1.17-.17*o),R.uCenter.value.set(.14*Math.sin(G*.84),.24+.1*Math.sin(G*1.14)+.045*Math.max(0,F.y-9.45),0),R.uTime.value=G,R.uTurn.value=K,R.uSpin.value=a,R.uBloom.value=J,R.uGold.value=y.gold,R.uLength.value=y.trails}return Z(l,300),$(0,0),{camera:v,params:y,background:525066,objects:z,resize:Z,pulse:Q,update:$,pointer:W.pointer,hold:W.hold,leave:W.leave,get actionLabel(){return Y?`Fold`:`Bloom`}}}export{M as createSilkDancer};