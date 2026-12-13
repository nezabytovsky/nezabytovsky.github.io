import{B as e,C as t,Ct as n,Dt as r,H as i,L as a,Ot as o,T as s,U as c,b as l,c as u,et as d,f,ft as p,kt as m,rt as h,s as g,w as _}from"./three.module-CgB8PgLo.js";import{t as v}from"./GPUComputationRenderer-BVg1-G7S.js";var y=`varying vec2 vWorld;
varying vec2 vUv;
varying float vLayer;
varying float vEdge;
uniform float uTime;
uniform float uGround;
uniform float uStag;
uniform float uContact;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*vec3(.1031,.103,.0973));
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}

float noise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f*f*(3.-2.*f);
  vec2 k = vec2(1.,0.);
  return mix(mix(hash(i),hash(i+k),f.x),
             mix(hash(i+k.yx),hash(i+1.),f.x),f.y);
}

float sq(float x) { return x*x; }

// Project the hoof centres in the standing pose, including the rig's offset.
// Each contact patch casts a softer, longer shadow towards the camera.
float hoof(vec2 p,float x,float z) {
  vec2 d = p - vec2((x-.21)*14.,uGround*z)/(14.-z);
  return exp(-36.*sq(d.x)-435.*sq(d.y))
       + .36*exp(-25.*sq(d.x)-31.*sq(d.y+.105));
}

void main() {
  vec2 p = vWorld;
  float t = uTime*.12;

  vec3 c = vec3(.009,.014,.046);

  if (vLayer<0.) {
    // Wet earth broken up by streaks of reflected moonlight.
    vec2 g = p * vec2(7.,58.) / max(.45,1.-p.y);
    float silt = noise2(g)*.58+noise2(g*2.7)*.25+noise2(g*5.5)*.17;
    float glint = smoothstep(.49,.95,silt);
    glint *= 1.+.21*sin(uTime*1.35+g.y+.6*g.x);
    float shore = exp(-.19*sq(p.x+.32)-2.5*sq(p.y));
    c += vec3(.052,.15,.25)*(silt+glint*2.)*shore;
    float reflection = exp(-.58*sq(p.x+.26) - 5.*sq(p.y+.06));
    c += vec3(.35,.91,1.3)*reflection*(.08+silt*silt+.82*glint)*uStag;
    float contacts = uStag;
    float shadow = hoof(p,-1.813,-.237) + hoof(p,-1.096,.230)
                 + hoof(p,.903,-.204) + uContact*hoof(p,.242,.242);
    c *= 1.-contacts*(.27*exp(-.63*sq(p.x+.42)-65.*sq(p.y))+.44*shadow);
  } else {
    float z = vLayer;
    float river = exp(-.55*sq(p.y-.78));
    vec2 q = p*vec2(.73,1.58)-vec2(t,.1*t);
    float warp = noise2(q);
    q += .55*warp;
    float curl = noise2(q*2.42+vec2(.7*t,0.));
    float cloud = .42*warp+.29*curl+.19*noise2(q*6.2-t+curl)+.10*noise2(q*17.);
    float haze = (cloud-.5);
    float opening = exp(-.065*sq(p.x-.1)-.059*sq(p.y-2.52));
    float visibility = sq(1.-z) + .23*river*(1.-smoothstep(.15,.55,z));
    float light = visibility * opening;
    c += mix(vec3(.018,.056,.12),vec3(.048,.108,.216),opening)*light*(.74+.44*haze);

    // High silver light from a gap between the crowns.
    float slope = (p.x-3.1)/max(1.,12.-p.y);
    float shaft = noise2(vec2(slope*33.+.035*t,3.98))*.72
                + noise2(vec2(slope*92.,.5))*.28;
    float beam = exp(-19.*sq(slope+.245));
    c += vec3(.145,.259,.46)*beam*(.12+1.07*sq(shaft))*smoothstep(.42,5.,p.y)*(1.-z);
    c += vec3(.031,.088,.16)*river*(.91+2.35*haze)*(1.-smoothstep(.43,.91,z));
    c += vec3(.041,.107,.21)*exp(-9.*sq(p.y-.31+.25*haze))*(.5+cloud)*(1.-smoothstep(.48,.75,z));
    c += vec3(.064,.12,.207)*pow(max(0.,-sign(p.x)*vEdge),4.)
          *(.2+cloud)*smoothstep(.22,.7,z)*opening;

    // A soft pool of blue light across the mist recedes with the apparition.
    float glow = exp(-.29*sq(p.x)-.27*sq(p.y-1.48));
    float crown = exp(-.48*sq(p.x-1.) - .45*sq(p.y-3.85));
    c += vec3(.022,.069,.112)*uStag*crown*(.63+cloud);
    c += vec3(.016,.05,.077)*uStag*glow*(.71+cloud)*(1.-z);
  }

  c *= 1.-.77*smoothstep(.22,.68,length(vUv*vec2(1.05,.82)));
  c += .016*(fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5);
  gl_FragColor = vec4(c,1.);
}
`;function b(e){let t=[],n=[],r=[],i=10366;function a(){return i^=i<<13,i^=i>>>17,i^=i<<5,(i>>>0)/4294967296}let o=(e,t)=>e+a()*(t-e);function s(e,i,a,o,s,c,l,u,d,f=0){let p=n.length;t.push(e,i,d,a,o,d,s,c,d,l,u,d),n.push(-f,f,f,-f),r.push(p,p+1,p+2,p,p+2,p+3)}function c(e,i,a,o,c,l,u){let d=1/(Math.hypot(a-e,o-i)||1),f=(o-i)*d,p=(e-a)*d;if(l<=5e-4){let s=n.length;t.push(e-f*c,i-p*c,u,e+f*c,i+p*c,u,a,o,u),n.push(0,0,0),r.push(s,s+1,s+2);return}s(e-f*c,i-p*c,e+f*c,i+p*c,a+f*l,o+p*l,a-f*l,o-p*l,u)}function l(t,n,r,i,s,l){let u=e?4:6,d=Math.abs(r);for(let f=0;f<u;f++){let p=f/u,m=t+r/u*o(.65,1.35),h=n+d*(i+.65*p+o(-.33,.33))/u;if(c(t,n,m,h,d*.025*(1-p),d*.022*(1-p),s),l){let i=e?3:5;for(let e=0;e<i;e++){let e=a(),i=t+(m-t)*e,l=n+(h-n)*e,u=o(.05,.4)*(1.2-p);c(i,l,i+r*o(-.025,.18),l-d*u,d*o(.01,.06),5e-4,s)}}else if(a()<.63){let e=r*o(.07,.34),i=d*o(-.19,.25);c(t,n,t+e,n+i,d*.012,d*.005,s),c(t+e,n+i,t+e*1.6,n+i+d*o(.02,.23),d*.006,5e-4,s),c(t+e*.75,n+i*.75,t+e*.9,n+i+d*.12,d*.004,0,s)}t=m,n=h}}function d(e,t,n,r,i,c=!1){let u=o(-.093,.093),d=Math.ceil(r/(c?.18:.33)),f=e-n*2,p=e+n*2;for(let m=1;m<=d;m++){let h=m/d,g=n*(1-h*.92)*(1+.63*Math.exp(-m*.65)),_=e+u*r*h+n*.34*Math.sin(13*h+e)+g*o(-.09,.09),v=_-g*o(.91,1.08),y=_+g*o(.91,1.08),b=t+r*h;if(s(f,b-r/d,p,b-r/d,y,b,v,b,i,c?.76:1),f=v,p=y,!(b>8||b<.4||i<.1||Math.abs(_)<2.05&&i<.28)){if(c){let e=r*(1.07-h)*.24;for(let t=-1;t<=1;t+=2)l(_,b,t*e*o(.4,1.3),o(-.8,-.25),i,!0)}else if(a()<.28&&(b>2||a()<.2)){let e=o(.16,1.18)*(.6+i);l(_,b,a()<.5?e:-e,o(-.42,.25),i,a()<.41)}}}}s(-50,-50,50,-50,50,50,-50,50,0);for(let e=0;e<3;e++)for(let t=-7.6;t<7.6;t+=o(.12,.48)*(1+e*.7)){if(e===2&&Math.abs(t)<1.8)continue;let n=o(.045,.15)+e*.115;d(t,o(-.7,-.32),o(.024,.108)*(1+e*.27),o(10,14),n)}i=5520;for(let e=0;e<7;e++)d(o(2.15,6.8)*(e%2?1:-1),-.1,o(.03,.074),o(1.7,4.6),o(.34,.57),!0);d(-2.39,-.23,.075,4.28,.53,!0),d(2.15,-.23,.055,2.7,.48,!0),i=1222;for(let[e,t,n]of[[-2.85,.19,.52],[3.07,.15,.55],[-3.4,.1,.6],[4.1,.29,.68],[-4.3,.34,.73],[5.3,.42,.9],[-5.86,.52,.9]])d(e,-.3,t,12,n);function f(e,t,n){let r=e;for(let i=0;i<320;i++){let l=i*.05-8,u=l+.05,d=e+.026*u*u+.11*Math.sin(1.9*u+n)+.06*Math.sin(4.3*u)+o(-.028,.028);if(s(l,-.2,u,-.2,u,d,l,r,t),a()<.58){let e=o(.018,.075);c(l,r-.05,l+o(-.06,.06),r+e,e*.39,.002,t)}r=d}}f(.41,.44,0),f(.26,.55,2.1);function p(e,t,n,r){for(let i=0;i<7;i++){let a=n*((i-3)/3+o(-.12,.12)),s=n*o(.7,1.3),l=e,u=t;for(let i=1;i<=10;i++){let o=i*.1,d=e+a*o,f=t+(s-(s*.26+.39*Math.abs(a))*o)*o;if(c(l,u,d,f,n*.011,n*.009,r),i>2){let e=(.24-o*.16)*10;for(let t=-1;t<=1;t+=2)c(d,f,d+(d-l)*1.6+t*(f-u)*e,f+(f-u)*1.6-t*(d-l)*e,n*(.034-.022*o),0,r)}l=d,u=f}}}let m=e=>.077+.02*e*e+.04*Math.sin(4*e)+.017*Math.sin(13*e+.56);function h(t){let n=e?190:370,r=-8,i=m(r);for(let l=1;l<=n;l++){let u=(l/n-.5)*16,d=m(u)+o(-.023,.019)+(t?-.76+.03*u*u+.12*Math.cos(u*3.1):0);s(r,-20,u,-20,u,d,r,i,t?.995:-1);let f=(.035+Math.min(.35,Math.abs(r)*.078))*o(.21,1);Math.abs(r)>2.1&&a()<.066&&p(r,i-.02,o(.35,.91),t?.985:.83);let h=t?o(.94,1):o(.68,.92);for(let t=0;t<(e?3:7);t++){let e=f*o(-.94,.94),t=f*o(.16,1.2),n=f*.035;c(r,i-.025,r+e*.35,i+t*.58,n,n*.65,h),c(r+e*.35,i+t*.58,r+e,i+t,n*.65,0,h)}if(a()<.24){let e=f*o(.54,1.8),t=f*o(.18,.6);s(r-e,i-.03,r+e,i-.03,r+.61*e,i+t,r-.32*e,i+t*.78,h)}r=u,i=d}}let g=n.length;h(!1),h(!0),n.fill(2,g);let v=new u;return v.setAttribute(`position`,new _(t,3)),v.setAttribute(`aEdge`,new _(n,1)),v.setIndex(r),v}function x(e,{preview:t,mobile:n}){let{uView:r,uTime:i,uGround:a,uStag:o,uContact:s}=e,l=new p({uniforms:{uView:r,uTime:i,uGround:a,uStag:o,uContact:s},depthTest:!1,depthWrite:!1,side:2,vertexShader:`
      uniform vec2 uView;
      uniform float uGround;
      attribute float aEdge;
      varying vec2 vWorld;
      varying vec2 vUv;
      varying float vLayer;
      varying float vEdge;
      void main() {
        vec2 p = position.xy;
        // Bring the framing trees in for portrait displays.
        p.x *= clamp(uView.x / 10.8, aEdge>1. ? .94 : .54, 1.42);
        vec2 uv = (p+vec2(0., uGround)) / uView;
        vUv = uv;
        vWorld = p;
        vLayer = position.z;
        vEdge = aEdge>1. ? 0. : aEdge;
        gl_Position = vec4(uv*2.,0.,1.);
      }
    `,fragmentShader:y}),u=new c(b(t||n),l);return u.name=`Mist and black spruce`,u.frustumCulled=!1,u.renderOrder=-20,[u]}var S=`// RG is the drift of the motes in world units. B is the local strength,
// A the age of the gust. Strength stays at the stroke while the released
// particles follow a buoyant, curling flow.
uniform vec2 uView;
uniform vec4 uStroke;
uniform vec4 uGust;

void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  vec2 p = (uv - .5) * uView;
  vec4 field = texelFetch(history, ivec2(gl_FragCoord.xy), 0);
  float decay = uGust.w;
  if (field.b > decay) {
    float age = min(1., field.a + decay);
    vec2 q = p + .3 * field.xy;
    vec2 flow = vec2(.8 * sin(6.7 * q.y + 7. * age),
                     .85 + .75 * cos(5. * q.x - 8. * age));
    float opening = field.b - decay;
    field = vec4((field.xy / field.b + decay * flow) * opening, opening, age);
  } else {
    field = vec4(0.);
  }

  // Sweep a capsule between input samples so even fast swipes stay continuous.
  if (uGust.z > 0.) {
    vec2 d = p - uStroke.xy;
    vec2 line = uStroke.zw;
    float t = clamp(dot(d, line) / max(dot(line, line), 1e-8), 0., 1.);
    float falloff = 1. - smoothstep(0., .68, length(d - t * line));
    float brush = uGust.z * falloff * falloff;
    if (brush > field.b) {
      vec2 gust = mix(field.xy, uGust.xy * brush, 1. - .12 * field.b);
      field = vec4(gust, brush, 0.);
    }
  }
  gl_FragColor = field;
}
`,C=1.6,{clamp:w,smoothstep:T}=e;function E(e,t){let n=t?80:160,i=t?64:128,o=new r,s=new m,c=new m,l={uView:{value:o},uStroke:{value:s},uGust:{value:c}},u=e?.extensions.has(`OES_texture_float_linear`),d;if(e?.extensions.has(`EXT_color_buffer_float`)){let t=new v(n,i,e),r=t.addVariable(`history`,S,t.createTexture());u&&(r.minFilter=r.magFilter=a),t.setVariableDependencies(r,[r]),Object.assign(r.material.uniforms,l),t.init()?t.dispose():d={get texture(){return t.getCurrentRenderTarget(r).texture},step(){t.compute()},dispose(){t.dispose()}}}d??=D(n,i,u,o,s,c);let f=new r,p=new r,h=new r,g=-1,_=0,y=0,b=!1,x=0;function T(e,t,n=!0,r=performance.now()){let i=e-.5,a=.5-t;g<0&&(b=!1),n&&g>=0&&(i!==f.x||a!==f.y)&&(b||(p.copy(f),_=g),h.set(i,a),y=r,b=!0),f.set(i,a),g=r}function E(e,t,n){let r=b&&n>0;if(b=!1,!(!r&&!x)){if(o.copy(t),x=n>0?Math.max(0,x-e):0,c.set(0,0,0,x?e/C:1),r){let e=(h.x-p.x)*o.x,t=(h.y-p.y)*o.y,r=Math.hypot(e,t),i=r/w((y-_)*.001,.008,.1),a=Math.min(1,n*(1-Math.exp(-i*.21))),l=(.42+.29*a)/Math.max(.001,r);s.set(p.x*o.x,p.y*o.y,e,t),c.set(e*l,t*l+.115,a,c.w),x=C}d.step()}}return{get texture(){return d.texture},pointer:T,update:E,leave(){g=-1},dispose(){d.dispose()}}}function D(e,t,n,r,i,o){let c=new Float32Array(e*t*4),u=new l(c,e,t,h,s);n&&(u.minFilter=u.magFilter=a),u.needsUpdate=!0;function d(){let{x:n,y:a,z:s,w:l}=i,d=Math.max(s*s+l*l,1e-8),f=o.w;for(let i=0;i<t;i++){let u=((i+.5)/t-.5)*r.y;for(let t=0;t<e;t++){let p=(i*e+t)*4;if(!c[p+2]&&!o.z)continue;let m=((t+.5)/e-.5)*r.x,h=c[p+2],g=0,_=0,v=0,y=0;if(h>f){y=Math.min(1,c[p+3]+f),v=h-f;let e=.8*Math.sin(6.7*(u+.3*c[p+1])+7*y),t=.85+.75*Math.cos(5*(m+.3*c[p])-8*y);g=(c[p]/h+f*e)*v,_=(c[p+1]/h+f*t)*v}if(o.z){let e=w(((m-n)*s+(u-a)*l)/d,0,1),t=Math.sqrt((m-n-e*s)**2+(u-a-e*l)**2),r=o.z*(1-T(t,0,.68))**2;r>v&&(g+=(o.x*r-g)*(1-.12*v),_+=(o.y*r-_)*(1-.12*v),v=r,y=0)}c[p]=g,c[p+1]=_,c[p+2]=v,c[p+3]=y}}u.needsUpdate=!0}return{texture:u,step:d,dispose(){u.dispose()}}}function O(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function k(e){let t=[],n=[],r=[],i=[],a=O(5417),s=new o,c=new o;function l(a,l=0,u=14){let d=new f(a.map(e=>new o(...e)),!1,`catmullrom`,.45),p=new f(a.map(e=>new o(e[3],e[4]??e[3])),!1,`catmullrom`,.42),m=(a.length-1)*(e?2:4);e&&(u=Math.max(4,Math.floor(u*.65)));let h=t.length/3;for(let e=0;e<=m;e++){let a=e/m,o=d.getPoint(a),f=d.getTangent(a),g=p.getPoint(a),_=Math.max(.001,Math.hypot(f.x,f.y)),v=-f.y/_,y=f.x/_,b=Math.max(5e-4,g.x),x=Math.max(5e-4,g.y),S=p.getPoint(Math.min(1,a+.002)).sub(p.getPoint(Math.max(0,a-.002))),C=d.getPoint(Math.min(1,a+.002)).distanceTo(d.getPoint(Math.max(0,a-.002)))||1;for(let a=0;a<u;a++){let d=Math.cos(2*Math.PI*a/u),p=Math.sin(2*Math.PI*a/u);if(t.push(o.x+v*d*b,o.y+y*d*b,o.z+p*x),s.set(-v*p*b,-y*p*b,d*x),c.set(f.x+v*d*S.x/C,f.y+y*d*S.x/C,f.z+p*S.y/C),s.cross(c).normalize(),n.push(s.x,s.y,s.z),r.push(l),e===m)continue;let g=h+a,_=h+(a+1)%u;i.push(g,_,g+u,_,_+u,g+u)}h+=u}}l([[-1.69,1.98,0,0],[-1.61,1.99,0,.26,.23],[-1.42,2,0,.428,.344],[-1.17,2.01,0,.478,.4],[-.83,2.04,0,.42,.356],[-.44,2,0,.455,.385],[.03,1.984,0,.546,.435],[.46,2.016,0,.61,.43],[.717,2.026,0,.525,.354],[.882,2.063,0,.333,.244],[.928,2.128,0,0]],0,28),l([[.295,1.695,0,.04,.05],[.419,1.926,0,.43,.383],[.56,2.202,0,.53,.406],[.726,2.458,.02,.465,.357],[.923,2.722,.065,.336,.278],[1.088,3,.128,.249,.202],[1.207,3.221,.16,.205,.182],[1.263,3.323,.16,.035,.038]],0,24);for(let e=0;e<17;e++){let e=a(),t=.36*(a()-.5),n=.99+.27*e-1.42*t*t,r=1.94+.9*e,i=.024+.046*a();l([[n-.12,r+.06,t,i,i],[n-.03,r,t,i*.65,i*.69],[n+.008+a()*.072,r-.08-i*.6,t,0,0]],0,5)}l([[-1.486,2.27,-.015,.045,.065],[-1.637,2.229,-.01,.108,.11],[-1.742,2.08,.015,.083,.086],[-1.84,1.933,.04,0,0]]),l([[1.029,3.224,.156,.01],[1.12,3.232,.155,.166,.183],[1.258,3.233,.18,.231,.216],[1.408,3.22,.215,.218,.193],[1.567,3.192,.264,.14,.132],[1.768,3.126,.31,.116,.108],[1.914,3.104,.356,.104,.104],[1.969,3.11,.36,.025]],0,22),l([[1.22,3.144,.17,.1,.152],[1.343,3.092,.217,.138,.152],[1.574,3.046,.28,.071,.104],[1.832,3.004,.34,.048,.083],[1.926,3.026,.362,.006]]),l([[1.82,3.118,.323,.071],[1.925,3.123,.351,.098,.112],[1.988,3.139,.373,.04],[1.991,3.135,.374,.003]],3),l([[1.411,3.271,.421,0],[1.458,3.266,.429,.016,.009],[1.507,3.282,.415,0]],2,10),l([[1.205,3.294,.068,.046,.054],[1.108,3.431,-.049,.066,.059],[.986,3.556,-.178,.071,.061],[.829,3.714,-.312,.001]],0,12),l([[1.205,3.294,.248,.046,.054],[1.07,3.313,.371,.073,.065],[.917,3.32,.51,.093,.055],[.714,3.383,.616,.001]],0,12);function d(e){l(e);let[t,n,r]=e[e.length-1];l([[t-.022,n+.145,r,.032,.038],[t+.012,n+.084,r,.064,.067],[t+.031,n+.034,r,.086,.079],[t+.031,.009,r,.091,.076],[t+.031,0,r,0]],3,10)}d([[-1.335,2.31,-.15,.03,.08],[-1.31,2.094,-.223,.313,.207],[-1.264,1.7,-.24,.292,.191],[-1.258,1.48,-.242,.176,.129],[-1.51,1.109,-.241,.113,.1],[-1.679,.888,-.236,.079,.077],[-1.746,.547,-.243,.053,.05],[-1.841,.207,-.238,.066,.059],[-1.813,.033,-.237,.043,.04]]),d([[-1.214,2.38,.162,.055,.07],[-1.178,2.067,.208,.389,.24],[-1.066,1.746,.224,.364,.223],[-.948,1.422,.221,.209,.154],[-1.108,1.143,.223,.138,.118],[-1.269,.897,.229,.095,.095],[-1.23,.685,.225,.063,.061],[-1.164,.242,.232,.054,.056],[-1.154,.181,.235,.072,.062],[-1.096,.013,.23,.041,.046]]),d([[.561,2.313,-.184,.061,.055],[.61,2.016,-.228,.24,.21],[.669,1.631,-.233,.162,.144],[.717,1.395,-.239,.119,.1],[.793,.918,-.229,.078,.073],[.798,.813,-.228,.084,.081],[.818,.594,-.214,.053,.046],[.849,.22,-.207,.065,.06],[.903,.029,-.204,.052,.054]]);let p=r.length;d([[.473,2.379,.174,.03,.057],[.495,2.109,.203,.293,.239],[.384,1.784,.232,.228,.186],[.367,1.48,.236,.146,.119],[.393,1.196,.241,.095,.086],[.406,.895,.235,.077,.074],[.353,.774,.241,.068,.064],[.212,.322,.232,.047,.05],[.19,.197,.235,.065,.061],[.242,.015,.242,.048,.048]]);let m=r.length,h=O(2026);function v(e,t,n=!1){let r=t.map(([t,n,r],i)=>[t,n,e+i*(e>.2?.049:-.05)+.031*Math.sin(i*3),r]);if(l(r,1,n?5:9),!n)for(let e=1;e<t.length-1;e++){if(h()<.45)continue;let[n,i,a,o]=r[e],s=h()<.5?-1:1,c=.091+h()*.149,l=(t[e+1][0]-t[e-1][0])*.19;v(a,[[n,i,o*.54],[n+l*.32+s*c*.38,i+c*.35,.011],[n+l+s*c*.84,i+c*(.5+h()*.56),5e-4]],!0)}}v(.07,[[1.31,3.394,.082],[1.465,3.624,.071],[1.753,3.806,.058],[1.996,4.114,.049],[2.002,4.427,.039],[2.143,4.754,.023],[2.092,5.044,0]]),v(-.01,[[1.511,3.672,.052],[1.842,3.67,.032],[2.124,3.779,.015],[2.221,3.956,0]]),v(-.075,[[1.96,4.069,.041],[2.253,4.216,.024],[2.423,4.442,.018],[2.574,4.513,0]]),v(-.13,[[2,4.28,.035],[1.829,4.513,.025],[1.83,4.759,.013],[1.71,4.931,0]]),v(-.19,[[2.122,4.686,.026],[2.367,4.828,.014],[2.495,5.062,0]]),v(0,[[1.679,3.746,.04],[1.62,4.042,.027],[1.691,4.278,.018],[1.616,4.422,0]]),v(.29,[[1.245,3.382,.098],[1.158,3.626,.077],[.989,3.78,.07],[.711,3.914,.062],[.409,4.126,.052],[.258,4.429,.04],[.228,4.731,.026],[.105,4.962,.012],[.147,5.113,0]]),v(.384,[[1.104,3.68,.053],[1.285,3.852,.034],[1.4,4.159,.019],[1.356,4.42,0]]),v(.404,[[.885,3.845,.052],[.836,4.179,.036],[.929,4.432,.027],[.904,4.793,.018],[1.026,5.033,0]]),v(.493,[[.926,4.475,.027],[1.168,4.697,.017],[1.226,4.913,0]]),v(.542,[[.879,4.69,.019],[.677,4.872,.011],[.632,5.17,0]]),v(.493,[[.533,4.039,.042],[.132,4.08,.03],[-.151,4.201,.024],[-.439,4.439,.017],[-.672,4.508,0]]),v(.578,[[-.153,4.199,.023],[-.176,4.496,.014],[-.289,4.72,0]]),v(.476,[[.25,4.518,.037],[.012,4.678,.021],[-.105,4.939,.009],[-.269,5.069,0]]),v(.528,[[.196,4.808,.019],[.346,4.985,.012],[.31,5.197,0]]);let y=new u,b=new Uint8Array(r.length).fill(1,p,m);y.setAttribute(`aForeleg`,new g(b,1));for(let[e,i,a]of[[`position`,t,3],[`normal`,n,3],[`aPart`,r,1]])y.setAttribute(e,new _(i,a));return y.setIndex(i),y}function A(){let n=new i,r=[new i,new i,new i],a=new t,o=new i,{smoothstep:s}=e;function c(e,t,n,r,i,s=0){e.makeRotationFromEuler(a.set(0,s,i,`ZYX`)),e.setPosition(t,n,r).multiply(o.makeTranslation(-t,-n,-r))}function l(e){let t=e%19,i=t>=8,a=t-(i?9.55:1.15),o=i?.86:1,l=o*(s(a,0,1.04)-s(a,1.46,2.85)),u=o*(s(a,0,.93)-s(a,1.58,2.85));c(r[0],.367,1.48,.236,.33*l),c(r[1],.406,.895,.235,-.73*u),c(r[2],.19,.197,.235,-.14*u),r[1].premultiply(r[0]),r[2].premultiply(r[1]);let d=s(a,-.68,1.25)-s(a,1.72,3.93);return c(n,1.09,3.04,.13,.018*Math.sin(1.38*e)+.014*Math.sin(.73*e)-.064*d,-.055*Math.sin(.93*e)-.106*d),1-s(u,.08,.74)}return{head:n,leg:r,update:l}}function j(t){let r=t.index.array,{position:i,aPart:a}=t.attributes,s=new Float32Array(256*256).fill(-1/0),c=(e,t)=>Math.floor((e+2.5)*44)+256*Math.floor((t+.25)*44),l=new n,u=new o,d=new Float64Array(r.length/3),f=new o,p=new o;for(let e=0;e<r.length;e+=3){l.setFromAttributeAndIndices(i,r[e],r[e+1],r[e+2]);let{a:t,b:n,c:a}=l;f.subVectors(n,t),p.subVectors(a,t);let o=Math.max(1,Math.ceil(44*Math.SQRT2*Math.max(f.length(),p.length())));for(let e=0;e<=o;e++)for(let n=0;n<=o-e;n++){let r=t.x+(e*f.x+n*p.x)/o,i=t.y+(e*f.y+n*p.y)/o,a=t.z+(e*f.z+n*p.z)/o,l=c(r,i);s[l]=Math.max(s[l],a)}}let m=0;for(let t=0;t<r.length;t+=3){l.setFromAttributeAndIndices(i,r[t],r[t+1],r[t+2]),l.getMidpoint(u);let{x:n,y:o,z:f}=u,p=a.getX(r[t]),h=s[c(n,o)]-f,g=1-.948*e.smoothstep(h,.028,.14);if(p===0&&n>1.3&&o>3){let t=Math.hypot((n-1.458)/.106,(o-3.27)/.079);g*=.08+.92*e.smoothstep(t,.36,1.05)}p===1&&(g=.71+.54*e.smoothstep(o,3.8,4.76)),p===2&&(g=.78),p===3&&(g*=.6),m+=l.getArea()*g,d[t/3]=m}return d}function M(e,t){let n=O(912),r=e.index.array,{position:i,normal:a,aPart:o,aForeleg:s}=e.attributes,c=j(e),l=c[c.length-1],d=new Float32Array(t*3),f=new Float32Array(t*3),p=new Float32Array(t),m=new Float32Array(t*3),h=new Uint8Array(t),_=0;for(let e=0;e<t;e++){let u=(e+n())*l/t;for(;c[_]<u;)_++;let g=r[_*3],v=r[_*3+1],y=r[_*3+2],b=Math.sqrt(n()),x=n()*b;for(let t=0;t<3;t++){let r=g*3+t,o=v*3+t,s=y*3+t;d[e*3+t]=(1-b)*i.array[r]+x*i.array[o]+(b-x)*i.array[s],f[e*3+t]=(1-b)*a.array[r]+x*a.array[o]+(b-x)*a.array[s],m[e*3+t]=n()}p[e]=o.getX(g),h[e]=s.getX(g)}let v=new u;return v.setAttribute(`position`,new g(d,3)),v.setAttribute(`normal`,new g(f,3)),v.setAttribute(`aSeed`,new g(m,3)),v.setAttribute(`aPart`,new g(p,1)),v.setAttribute(`aForeleg`,new g(h,1)),v.normalizeNormals(),v}var N=[[[1.14,3.29,.19,.02],[.48,2.77,.25,.16],[-.27,2.56,.46,.31],[-1.4,2.89,.26,.38],[-2.27,2.84,-.23,.31],[-3.29,2.55,-.36,.41],[-4.7,3.72,-.76,.66]],[[.95,2.88,.17,.03],[.61,2.22,.47,.14],[-.18,1.96,.5,.21],[-1.55,2.38,.37,.15],[-2.57,2.26,.04,.32],[-3.4,1.81,-.43,.34],[-4.27,2.3,-.74,.61]],[[.42,1.84,.27,.03],[-.52,1.57,.41,.13],[-1.67,1.84,.35,.19],[-2.08,2.52,.23,.22],[-2.58,3.63,-.43,.39],[-3.57,3.9,-1.03,.82]],[[1.37,3.54,.06,.02],[.73,3.99,.51,.1],[.12,4.23,.72,.24],[-.48,4.36,.45,.18],[-1.22,4.93,-.33,.33],[-2.6,5.25,-1.18,.69]],[[1.97,4.19,-.06,.02],[2.12,4.68,-.08,.12],[2.57,4.98,0,.24],[2.91,5.56,.1,.42],[2.63,6.12,.2,.53]],[[-2.57,.2,-.12,.24],[-1.3,.14,.53,.18],[.02,.08,.72,.1],[1.16,.33,.31,.16],[1.73,.65,-.42,.19],[2.27,.79,-.56,.28],[3.6,.33,-.94,.39]]];function P(t){let n=new Float32Array(t*3),r=new Float32Array(t*4),i=O(8073),a=0,s=new o;for(let[c,l]of N.entries()){let u=new f(l.map(([e,t,n])=>new o(e,t,n))),d=Math.floor(t*(c+1)/N.length),p=a;for(;a<d;a++){let t=(a-p+i())/(d-p);u.getPoint(t,s).toArray(n,a*3);let o=t*(l.length-1),c=Math.floor(o);r[a*4]=t,r[a*4+1]=e.lerp(l[c][3],l[c+1][3],o-c),r[a*4+2]=i(),r[a*4+3]=i()}}let c=new u;return c.setAttribute(`position`,new g(n,3)),c.setAttribute(`aVeil`,new g(r,4)),c}var F=`attribute vec4 aVeil;
void main(){
  float u = aVeil.x, width = aVeil.y;
  // Follow the head at the roots only. The far ends float freely.
  float follow = headWeight(position.y) * (1.-smoothstep(0.,.75,u));
  vec3 p = mix(position,(uHead*vec4(position,1.)).xyz,follow) + vec3(-.24,uGround,0.);
  float fold = aVeil.z*2.-1., grain = aVeil.w;
  float t = uTime*.54;
  // Caustic folds produce thin silver strands inside the diffuse plume.
  bool silk = grain<.39;
  if (silk) fold = floor(fold*1.5+.5)*.51 + .045*fold;
  float flutter = 8.*u + 1.77*position.y + fold*2.7 - t;
  float sheen = pow(.5+.5*cos(24.*u-2.4*t+3.1*fold+sin(flutter)),3.);
  vec3 offset = vec3(.56*sin(flutter),.89*cos(flutter),sin(1.63*flutter-.7*t));
  offset.y += .68*sin(12.*u+fold-.94*t+position.y);
  offset.y += fold*.58;
  p += width*(offset + pow(grain,6.)*sin(473.*aVeil.zww+t)*1.32);
  vec4 wind = texture2D(uWind,.5 + p.xy/(uView*(1.-p.z/14.)));
  float drift = .25+.75*smoothstep(.0,.16,wind.w);
  p.xy += (.29+.56*grain)*drift*(wind.xy+.24*wind.z*offset.xy);

  float release = smoothstep(.015,.93,uFade+.08*uFade*fold);
  p += release * (flow(p*1.6+t+.29*fold)+vec3(-1.,1.,0.));
  float fade = 1.-smoothstep(.15,.88,release);
  float veil = sin(3.14159*u)*(.29+.71*sheen);
  vec3 color = mix(lapis,ice,.49+.4*sin(flutter));
  float size = (.013+.016*grain)*uDensity;
  float power = (.18+.37*grain)*veil*fade;
  color = mix(color,vec3(.4,.42,1.),.29-.26*sin(11.*u-t));
  if (silk) {
    power = (.14+.36*sheen)*fade*sin(3.14159*u);
    size = (.013+.016*grain)*uDensity;
    color = mix(color,ice,.32);
  }
  float halo = step(.925,grain);
  if (halo>.5) {
    size *= 7./sqrt(uDensity);
    power *= .105*uDensity;
  }
  point(p,color*power*uLight*uVeil*(1.+.69*wind.z),size,halo);
}
`,I=`uniform float uTime, uPixels, uGround, uFade, uDensity, uLight, uVeil;
uniform sampler2D uWind;
uniform vec2 uView;
uniform mat4 uHead;
varying vec3 vColor;
varying float vGlow;

const vec3 lapis = vec3(.075,.235,.94);
const vec3 blue = vec3(.095,.59,1.);
const vec3 ice = vec3(.37,.88,1.);
const vec3 pearl = vec3(.846,.986,1.);

// Blend across the neck, keeping the jaw, eyes and crown together.
float headWeight(float y) {
  return smoothstep(2.46, 2.98, y);
}

vec3 flow(vec3 p) {
  vec3 a = sin(p.yzx + vec3(.2,1.7,3.2));
  vec3 b = cos(p.zxy - vec3(.6,3.3,.2));
  return .54*(a + b + .65*sin(1.7*p.yzx + 1.3*p.zxy));
}

void point(vec3 p, vec3 color, float size, float halo) {
  gl_Position = projectionMatrix * viewMatrix * vec4(p,1.);
  float px = uPixels * size * 14. / gl_Position.w;
  float coverage = min(1.,px/1.5);
  gl_PointSize = clamp(px,1.5,160.);
  vColor = color * coverage * coverage;
  vGlow = halo;
}
`,L=`attribute float aPart;
attribute vec3 aSeed;
attribute float aForeleg;
uniform mat4 uLeg[3];

void main(){
  vec3 s = aSeed;
  vec3 p = position;
  vec3 n = normal;
  if (aForeleg > .5) {
    float elbow = 1.-smoothstep(1.34,1.76,p.y);
    float wrist = 1.-smoothstep(.77,1.03,p.y);
    float ankle = 1.-smoothstep(.16,.27,p.y);
    mat4 bend = mat4(1.)*(1.-elbow) + uLeg[0]*(elbow-wrist)
              + uLeg[1]*(wrist-ankle) + uLeg[2]*ankle;
    p = (bend*vec4(p,1.)).xyz;
    n = normalize(mat3(bend)*n);
  } else if (p.y > 2.46) {
    float weight = headWeight(p.y);
    p = mix(p,(uHead*vec4(p,1.)).xyz,weight);
    n = normalize(mix(n,mat3(uHead)*n,weight));
  }
  p += vec3(-.24,uGround,0.);
  float facing = dot(n,normalize(cameraPosition-p));
  float rim = pow(max(0.,1.-abs(facing)),2.35);
  float sky = max(0.,dot(n,vec3(-.29,.89,.34)));
  float visibility = mix(.042,1.,smoothstep(-.19,.12,facing));
  float t = uTime;
  float sheen = dot(position,vec3(-2.2,3.3,1.7)) + sin(position.x*3.4-.49*t);
  float band = .5+.5*cos(sheen-1.11*t+sin(2.6*position.y+.22*t));
  float stream = pow(.5+.5*sin(5.3*sheen+2.6*n.y-t),5.);
  float blink = pow(max(0.,cos(29.*s.y+t*(1.07+s.x))),9.);
  float shine = .43+.69*s.y+.59*blink;
  float size = (.010+.019*s.x*s.x)*uDensity;
  float power = (.082+.21*sky+.68*rim+.19*stream+.26*band*band)*shine;
  float opal = .5+.5*cos(sheen*.56+.39*t-1.6*n.y);
  vec3 col = mix(lapis,blue,.17+.56*sky);
  col = mix(col,vec3(.12,.97,.99),opal*opal*.76);
  col = mix(col,vec3(.49,.39,1.),(1.-opal)*band*.72);
  col = mix(col,ice,clamp(.17+rim*.78+sky*.31+stream*.33,0.,1.));
  bool crown = aPart>.5 && aPart<1.5;
  if (crown) {
    float silver = .5+.5*sin(4.1*p.y+3.*p.x-.66*t);
    col = mix(vec3(.13,.74,1.),pearl,.19+.76*silver);
    power = (.34+.21*band+.28*rim)*shine;
    size *= 1.17;
    visibility = .31+.69*visibility;
  } else if(aPart>2.5) {
    power *= .57;
  } else if(aPart>1.5) {
    col = pearl;
    power = .85;
    visibility = 1.;
    size *= 1.56;
  }
  // Keep the head readable through the drifting motes.
  if (!crown && position.y>2.95 && position.x>.64) {
    power *= 1.2;
    col = mix(col,pearl,sky*.48);
  }
  power *= 1.+.34*(1.-smoothstep(.72,1.67,position.y));
  bool eye = aPart>1.5 && aPart<2.5;
  float glint = eye ? 0. : step(.976,s.z);
  col = mix(col,pearl,glint*.79);
  size *= 1.+.56*glint;
  power *= 1.+glint*(.32+blink*.88);
  vec3 eddy = flow(position*2.7+vec3(.39,.14,.12)*t);
  float scatter = pow(s.z,11.);
  if (!eye) p += n*(s.y-.5)*.021 + eddy*(.006+.066*scatter);
  // A small number of motes leave the silhouette like vapour.
  if (s.x<.125 && !eye) {
    float life = fract(s.x*61.+t*(.105+s.z*.075));
    p += life * life * (n*.32+eddy*.41+vec3(-.86,.59,.0));
    power *= 1.-life;
    size *= 2.45;
  }

  // Keep the coat, eyes and antler silhouette on the rig. The wake travels
  // through the silver tips, while only loose motes lift into the air.
  vec4 wind = texture2D(uWind,.5 + p.xy/(uView*(1.-p.z/14.)));
  if (!eye && wind.z>0.) {
    float glimmer = wind.z*(.32+.68*band)*(.26+.74*shine);
    col = mix(col,pearl,min(.85,glimmer*.82));
    power *= 1.+glimmer*(crown ? .31 : .78);
    if (s.x<.125 && s.y<.956) {
      float drift = .24+.76*smoothstep(.0,.21,wind.w);
      p.xy += drift*(wind.xy+wind.z*(.27*eddy.xy+vec2(-.09,.38)));
      power *= 1.+1.23*wind.z;
    }
  }

  if (uFade>0.) {
    float lag = .052*(position.x+1.9)+.049*(5.2-position.y)+.11*s.x+.052*eddy.x;
    float release = mix(uFade,smoothstep(max(lag-.09,0.),min(.99,lag+.51),uFade),.82);
    vec3 current = flow(p*.97+eddy*.64+vec3(.18,.31,.16)*t);
    vec3 diffuse = (s.zxy-.5)*(.35+2.4*s.z*s.z);
    p += release * (1.36*current + .77*eddy + diffuse + n*.39 + vec3(-1.27,1.12,0.));
    visibility = mix(visibility,1.,release);
    col = mix(col,mix(lapis,ice,.32+.44*s.x),release);
    power = mix(power,.29*shine,release)*(1.-smoothstep(.41,1.,release));
    size *= 1.+release*.55;
  }
  float halo = step(.956,s.y);
  if (halo>.5) {
    size *= 11./sqrt(uDensity);
    power *= .19*uDensity;
  }
  if (glint>.5 && s.z>.994 && halo<.5 && blink>.015) {
    float gleam = blink*blink*visibility;
    size += (.18+.117*s.x)*gleam;
    col = mix(col,pearl,blink);
    power *= 1.+gleam;
    halo = 2.;
  }
  point(p,col*power*visibility*uLight,size,halo);
}
`,R=`varying vec3 vColor;
varying float vGlow;
void main() {
  vec2 q = gl_PointCoord*2.-1.;
  float d = dot(q,q);
  float falloff = exp(-4.3*d);
  if (vGlow>1.5) {
    vec2 flare = exp(-abs(q)*42.) * exp(-abs(q.yx)*4.);
    falloff = exp(-70.*d)+.52*(flare.x+flare.y)+.11*exp(-7.*d);
  } else if (vGlow>.5) falloff = exp(-4.9*sqrt(d));
  gl_FragColor = vec4(vColor,falloff*(1.-smoothstep(.66,1.,d)));
}
`,z=`void main() {
  vec3 seed=position;
  float depth=seed.z*seed.z;
  float glint=.5+.5*cos(17.*seed.z+seed.x*32.+uTime*(.49+.87*seed.z));
  float life=fract(seed.y+uTime*(.016+.039*depth));
  vec3 p;
  p.z=-5.+10.*depth;
  p.x=(seed.x-.5)*max(11.,uView.x)+.31*sin(.32*uTime+seed.y*13.+life*7.)-.88*life;
  p.y=uGround-.43+life*uView.y*1.14;
  vec4 wind=texture2D(uWind,.5+p.xy/(uView*(1.-p.z/14.)));
  p.xy+=(.16+.68*depth)*wind.xy;
  float alpha=sin(3.14159*life)*(.12+.46*depth)*(.15+.85*glint*glint);
  float size=.018+.035*depth;
  float soft=smoothstep(.88,.994,seed.z);
  size+=.138*soft*fract(seed.y*42.);
  alpha*=1.-soft*.76;
  point(p,mix(blue,pearl,glint)*alpha*(1.+1.3*wind.z),size,soft);
}
`;function B(e){let t=O(627),n=new Float32Array(e*3);for(let e=0;e<n.length;e++)n[e]=t();let r=new u;return r.setAttribute(`position`,new g(n,3)),r}function V({renderer:t,aspect:n,preview:i=!1,mobile:a=!1,reduced:o=!1}){let s=i?22e3:a?6e4:116e3,c={speed:1,auto:!1,wind:1,light:1,veil:1},l={position:[0,0,14],target:[0,0,0],fov:25},u=new r,f=A(),m=E(t,i),h={uView:{value:u},uPixels:{value:1},uGround:{value:-2.41},uTime:{value:0},uFade:{value:0},uStag:{value:1},uLight:{value:1},uVeil:{value:1},uWind:{value:m.texture},uDensity:{value:Math.sqrt(116e3/s)},uHead:{value:f.head},uLeg:{value:f.leg},uContact:{value:1}};function g(t,n){let r=Math.max(6.78,6.05/t);u.set(r*t,r),l.fov=2*e.radToDeg(Math.atan(r/28)),h.uGround.value=-2.43+.38*(1-e.smoothstep(t,.48,1)),h.uPixels.value=n/r}g(n,i?300:900);function _(e,t,n){let r=new d(t,new p({uniforms:h,vertexShader:I+n,fragmentShader:R,depthTest:!1,depthWrite:!1,transparent:!0,blending:2}));return r.name=e,r.frustumCulled=!1,r}let v=x(h,{preview:i,mobile:a}),y=k(i),b=_(`Moonlit stag`,M(y,s),L);y.dispose();let S=_(`Silver mist`,P(Math.round(s*.36)),F),C=_(`Moon dust`,B(i?460:a?1120:2100),z),w=3.35,T=0,D=0,O=0,j=0,N=!1;function V(){N=!N,O=T=0}function H(t,n){let r=n*c.speed;h.uTime.value+=r*(o?.36:1),N?(D=Math.min(w,D+r),D===w&&(O+=r,O>=.62&&(N=!1))):D>0?D=Math.max(0,D-r):c.auto?(T+=r,T>16&&V()):T=0;let i=e.smoothstep(D,0,w);o||(j+=r*(1-e.smoothstep(i,0,.32)),h.uContact.value=f.update(j)),m.update(n,u,c.wind),h.uWind.value=m.texture,h.uLight.value=c.light,h.uVeil.value=c.veil,b.visible=i<.99,S.visible=c.veil>0&&i<.95,h.uFade.value=i,h.uStag.value=c.light*(1-i)}return{camera:l,params:c,background:264483,objects:[...v,b,S,C],resize:g,update:H,pulse:V,get actionLabel(){return N?`Reform`:`Dissolve`},pointer(e,t,n,r){T=0,m.pointer(e,t,n,r)},leave(){m.leave()},contextLost(){m.dispose()},restore(){m=E(t,i),h.uWind.value=m.texture}}}export{V as createAshenStag};