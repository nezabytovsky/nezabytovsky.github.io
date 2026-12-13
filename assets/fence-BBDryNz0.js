import{B as e,Dt as t,U as n,c as r,dt as i,ft as a,u as o,w as s}from"./three.module-CgB8PgLo.js";var c=`varying vec2 vGrain;
varying vec3 vTimber, vWorld;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*vec3(0.1031,0.1030,0.0973));
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.0),f.x),f.y);
}

// Growth layers cross the face in long irregular ribbons. The centre plank
// has open, branching cathedral grain with its pith outside the visible cut.
float growthPhase(vec2 p, float seed, bool center) {
  float x = p.x-0.5, y = p.y;
  float drift = 0.12*sin(y*5.7+seed) + 0.045*sin(y*12.0+seed*0.4);
  if (center) {
    float axis = x - 0.08 - 0.14*sin(y*4.4+seed*0.23) + 0.08*(y-0.45);
    float curve = sqrt(axis*axis + 0.0025 + 0.008*y*y);
    return 3.65*curve + 2.45*y + 0.46*axis + 0.13*sin(6.6*y+seed)
           + 0.15*noise(vec2(axis*4.0+seed,y*3.1));
  }
  float tilt = (hash(vec2(seed,6))-0.5)*1.6;
  float flow = x + drift + tilt*(y-0.5) + 0.27*sin(y*3.6+seed*1.1);
  return (3.4+1.8*hash(vec2(seed,8)))*flow + 0.64*noise(vec2(flow*3.4+seed,y*1.8))
         + 0.23*noise(vec2(flow*7.0,y*3.2+seed));
}

vec3 faceColor(vec2 p, float seed, bool center) {
  float phase = growthPhase(p,seed,center) + seed;
  float ring = fract(phase);
  float aa = min(0.18,max(0.008,fwidth(phase)*0.63));
  float latewood = noise(vec2(floor(phase)+seed,p.y*2.6));
  float width = 0.055+0.45*smoothstep(0.23,0.83,latewood);
  float band = smoothstep(0.04-aa,0.04+aa,ring)
             * (1.0-smoothstep(width-aa,width+aa,ring));
  float fade = smoothstep(0.22,0.70,noise(vec2(phase*0.26,p.y*3.3+seed)));
  float curl = noise(vec2(phase*1.85+seed,p.y*3.0));
  float strand = noise(vec2(phase*7.2,p.y*7.0+seed));
  float fleck = noise(vec2(phase*26.0,p.y*30.0));
  float detail = 1.0-smoothstep(0.045,0.13,fwidth(phase));

  vec3 amber = mix(vec3(0.676,0.400,0.155),vec3(0.845,0.545,0.218),
                   0.14+0.46*hash(vec2(seed,4))+0.36*curl);
  float contrast = (center ? 0.69 : 0.25+0.42*hash(vec2(seed,6.1))) + 0.48*fade;
  amber -= vec3(0.180,0.145,0.065)*band*contrast;
  float edge = 1.0-smoothstep(aa,aa+0.026,abs(ring-width));
  amber += vec3(0.074,0.056,0.019)*edge*fade;

  // Broad strokes left by the adze taper to a cutting edge. Uneven coverage
  // leaves quieter passages where the fine straight fibres show through.
  vec2 strokeGrid = vec2(p.x*1.8 + 0.40*sin(4.0*p.y+seed),p.y*4.8 + p.x*0.41);
  vec2 tile = floor(strokeGrid) + seed;
  vec2 local = fract(strokeGrid);
  float slant = mix(-0.5,0.7,hash(tile));
  float centerX = 0.20 + 0.53*hash(tile+7.0) + slant*(local.y-0.5);
  float taper = sin(3.14159*local.y);
  float cut = (0.12+0.22*hash(tile+3.0))*taper - abs(local.x-centerX);
  float facet = smoothstep(-0.018,0.020,cut)*smoothstep(0.22,0.75,hash(tile+2.0));
  amber += vec3(0.135,0.095,0.041)*facet*(local.y-0.22);
  // Longer hewing marks cut across the annual bands and run out at one edge.
  float lift = 2.7*p.y + 0.47*p.x + hash(vec2(seed,19));
  float strokeId = floor(lift), travel = fract(lift);
  float fromEdge = hash(vec2(strokeId,seed)) < 0.5 ? p.x : 1.0-p.x;
  float sweep = (0.29 + 0.64*hash(vec2(seed,strokeId+3.0))) * sin(3.14159*travel);
  float toolFace = smoothstep(-0.02,0.012,sweep-fromEdge);
  float toolTone = mix(-0.17,0.18,hash(vec2(seed,strokeId-4.0)));
  amber += vec3(1.0,0.76,0.42)*toolTone*toolFace*(0.3+0.7*travel);
  amber += vec3(0.055,0.041,0.019)*(strand-0.5) + 0.018*(fleck-0.5)*detail;

  float checkX = p.x - hash(vec2(seed,12)) + 0.012*sin(16.0*p.y+seed);
  float checkY = smoothstep(0.76+0.14*hash(vec2(seed,9)),1.0,p.y);
  float split = (1.0 - smoothstep(0.001,0.003+fwidth(p.x),abs(checkX)))*checkY;
  return amber*(1.0 - 0.52*split);
}

void main() {
  float surface = vTimber.x, seed = vTimber.y;
  vec3 normal = normalize(cross(dFdx(vWorld),dFdy(vWorld)));
  vec3 color;
  if (surface > 2.5) {
    float haze = 0.48 + 0.24*(vGrain.y-0.5) + 0.28*noise(vWorld.xy*0.32);
    color = mix(vec3(0.155,0.210,0.218),vec3(0.255,0.347,0.350),haze);
  } else if (surface > 1.5) {
    float streak = noise(vec2(vGrain.x*0.82,vGrain.y*16.0 + seed));
    color = mix(vec3(0.296,0.181,0.090),vec3(0.492,0.329,0.147),streak);
    color *= 0.87 + 0.23*max(normal.y,0.0);
  } else if (surface > 0.5) {
    float across = vGrain.x - 0.68 + 0.14*sin(seed);
    float annual = length(vec2(across,0.78+vGrain.y))*17.0;
    float line = smoothstep(0.62,0.95,cos(6.28318*annual + 1.2*noise(vGrain*7.0+seed)));
    line *= 1.0-smoothstep(0.15,0.5,fwidth(annual));
    float cutLight = clamp(dot(normal,normalize(vec3(-0.54,0.78,0.35))),0.0,1.0);
    color = mix(vec3(0.712,0.449,0.192),vec3(0.985,0.741,0.381),cutLight);
    color *= 1.0 - 0.085*line;
  } else {
    color = faceColor(vGrain,seed,vTimber.z > 0.5);
    float sun = dot(normal,normalize(vec3(-0.68,0.43,0.67)));
    color *= 0.71 + 0.44*max(0.0,sun);
    color += vec3(0.082,0.058,0.021)*max(0.0,-normal.x);
    color *= 0.97 + 0.055*vGrain.y;
  }
  gl_FragColor = vec4(color,1.0);
}
`;function l(t){let i=[],o=[],c=[],l=[],u=[],d=173;function f(){return d=Math.imul(d,1664525)+1013904223>>>0,d/4294967296}let p=[0,0,-1],m,h;function g(e,t,n,r,a,s,d){for(let f of[e,t,n])i.push(f[0],f[1],d),o.push(...r),c.push(...m),l.push(...a),u.push(...s)}function _(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=Math.hypot(o,s),l=-s/c,u=o/c,d=[e[0]+l*n,e[1]+u*n],f=[e[0]-l*n,e[1]-u*n],m=[t[0]+l*r,t[1]+u*r],_=[t[0]-l*r,t[1]-u*r],v=h?[.19,.245,.203]:[.244,.258,.167];g(d,f,_,v,i,p,a),g(d,_,m,v,i,p,a)}function v(t,n,r,i,a){let o=r*(.19+.12*f()),s=(f()-.5)*o*1.35,c=Math.cos(n),l=Math.sin(n),u=(e,n)=>[t[0]+c*e-l*n,t[1]+l*e+c*n],d=u(r,s),p=u(r*.55,s*.13),m=u(r*.36,o),_=u(r*.46,-o*.86),v=u(r*.71,o*.66+s*.45),y=[...t,f()*6.28],b=e.clamp(.54*t[1]+.41*f()-.1*t[0],0,1),x=h?[.15+.15*b,.23+.13*b,.215+.065*b]:[.19+.27*b,.26+.27*b,.155+.14*b],S=h?.91:.84+.06*f(),C=x.map(e=>e*S);g(t,m,p,x,i,y,a),g(m,v,p,x,i,y,a),g(v,d,p,x,i,y,a),g(t,p,_,C,i,y,a),g(p,d,_,C,i,y,a)}function y(e,t,n,r,i){let a=(f()-.5)*.63,o=[...e,f()*6.28],s=e,c=4+Math.floor(f()*3);for(let e=0;e<c;e++){let l=(e+1)/c,u=t+a*l,d=[s[0]+Math.cos(u)*n/c,s[1]+Math.sin(u)*n/c];_(s,d,.006*(1.1-e/c),.006*(1.1-l),o,i),v(d,u+(e%2==0?1:-1)*(.55+.65*f()),r*(1.13-.42*l)*(.77+.5*f()),o,i-2e-4),s=d}v(s,t+a,r*.76,o,i-3e-4)}function b(e,t,n,r,i){m=[e,t,n,f()*6.28],h=i;for(let e=0;e<10;e++){let t=2*(e+.22+.56*f())/10-1,n=t*(.82+.19*f()),i=.89-.47*t*t+.13*(f()-.5),a=(f()-.5)*.25,o=(f()-.5)*.33,s=r-9e-4*e,c=[a,-.36];for(let t=1;t<=4;t++){let r=t/4,l=[a+(n-a)*r+o*r*(1-r),-.36+(i+.36)*r];_(c,l,.015*(1-(t-1)/5),.015*(1-t/5),p,s);let u=Math.atan2(l[1]-c[1],l[0]-c[0]);if(t>=2){let n=(e+t)%2?1:-1;y(l,u+n*(.59+.53*f()),.13+.18*f(),.11+.055*f(),s-4e-4),t===3&&y(l,u-n*.76,.18,.12,s-5e-4)}c=l}}}b(-.15,.74,.43,.455,!0),b(.48,.8,.55,.435,!0),b(-.44,.84,.47,.393,!1),b(.33,.83,.38,.355,!1);let x=new r;for(let[e,t,n]of[[`position`,i,3],[`color`,o,3],[`plant`,c,4],[`hinge`,l,3],[`leaf`,u,3]])x.setAttribute(e,new s(t,n));let S=new n(x,new a({side:2,vertexColors:!0,uniforms:{uSpan:{value:t},uTime:{value:0},uBreeze:{value:.65}},vertexShader:`
      attribute vec4 plant;
      attribute vec3 hinge, leaf;
      uniform vec2 uSpan;
      uniform float uTime, uBreeze;
      varying vec3 vColor;
      vec2 rotateAt(vec2 p, vec2 pivot, float angle) {
        float c=cos(angle), s=sin(angle);
        return pivot + mat2(c,s,-s,c)*(p-pivot);
      }
      void main() {
        vec2 p = position.xy;
        float gust = sin(0.73*uTime+plant.w) + 0.34*sin(1.21*uTime+0.4*plant.w);
        if (leaf.z>=0.0) p=rotateAt(p,leaf.xy,uBreeze*0.098*sin(1.84*uTime+leaf.z));
        if (hinge.z>=0.0) p=rotateAt(p,hinge.xy,uBreeze*0.036*sin(1.08*uTime+hinge.z));
        p=rotateAt(p,vec2(0.0,-0.36),uBreeze*0.026*gust);
        float scale = min(uSpan.x,uSpan.y)*plant.z;
        vec2 world = plant.xy*uSpan + (p-vec2(0.0,1.0))*scale;
        gl_Position = vec4(2.0*world/uSpan-vec2(0.0,1.0),position.z,1.0);
        vColor=color;
      }
    `,fragmentShader:`
      varying vec3 vColor;
      void main() { gl_FragColor=vec4(vColor,1.0); }
    `}));return S.frustumCulled=!1,S}var u=0,d=1,f=2,p=3;function m(e,t){let n=[],i=[],a=[];function o(e,n){let r=Math.imul(e+19,2654435761)^Math.imul(t.seed+1,2246822507)^Math.imul(n+1,3266489909);return r=Math.imul(r^r>>>16,569420461),r=Math.imul(r^r>>>15,1935289751),((r^r>>>15)>>>0)/4294967296}function c(e,t,r,o,s,c=0,l=!1){for(let[u,d,f,p,m]of[e,t,r,e,r,o])n.push(u,d,f),i.push(p,m),a.push(s,c,+!!l)}let l=e.x/2+1.5;c([-l,-2,-2,0,0],[l,-2,-2,1,0],[l,e.y+2,-2,1,1],[-l,e.y+2,-2,0,1],p);let m=e.y*t.height,h=-1.32*t.thickness-.1,g=m;function _(e){return t.width*(e===0?1.14:.78+.38*o(e,0))}function v(e,n,r){let i=e===0,a=2+47*o(e,1),s=t.thickness*(.83+.36*o(e,2)),l=m*(i?.92+.035*o(e,3):.72+.18*o(e,3)),f=-.5,p=(o(e,4)-.5)*.072,h=(i||o(e,5)>.48?1:-1)*(.25+.38*o(e,6)),_=[0,.048,.35,.68,.945,1],v=_.map((t,n)=>r*(h*(t-.5)+.12*(o(e,10+n)-.5)));v[0]-=r*(.09+.1*o(e,16)),v[5]-=r*(.08+.11*o(e,17));let y=l-Math.max(...v)-.087-.4*s;g=Math.min(g,y+Math.min(...v));let b=[0,.14,.39,.65,.86,1],x=[],S=[];for(let[t,i]of b.entries()){let a=r*(p*(i-.5)+(o(e,20+t)-.5)*.024),c=r*(.974+.04*o(e,28+t)),l=[],u=[];for(let[r,d]of _.entries()){let p=d;r===1&&(p+=.19*o(e,72+t)**2),r===4&&(p-=.16*o(e,80+t)**2);let m=n+a+(p-.5)*c,h=t===b.length-1,g=f+i*(y+v[r]-f),x=r===0||r===_.length-1?-s*(.21+.17*o(e,36+r)):.008+.022*o(e,48+r+t*7);l.push([m,g,x,p,(g-f)/(y-f)]),u.push([m,g+(h?.035+.052*o(e,57+r):0),-s,p,(g-f)/(y-f)])}x.push(l),S.push(u)}let C=_.length-1;for(let e=0;e<x.length-1;e++){let t=x[e],n=x[e+1];for(let e=0;e<C;e++)c(t[e],t[e+1],n[e+1],n[e],u,a,i);for(let o of[0,C]){let l=o===0?-s/r:1+s/r,d=[...S[e][o]],f=[...S[e+1][o]];d[3]=f[3]=l,c(t[o],d,f,n[o],u,a,i)}}let w=x.at(-1),T=S.at(-1);for(let e=0;e<C;e++)c(...[w[e],w[e+1],T[e+1],T[e]].map(([e,t,n,r])=>[e,t,n,r,-n]),d,a,i)}let y=_(0);v(0,0,y);for(let e of[-1,1]){let t=y/2;for(let n=1;t<l;n++){let r=e*n,i=_(r),a=.095+.063*o(r,67);v(r,e*(t+a+i/2),i),t+=a+i}}let b=Math.min(.35,e.y*.055),x=Math.min(m*.54,g+.4*(h-.2)-b);for(let e of[.38,1]){let t=x*e,n=b;c([-l,t-n/2,h,-l,0],[l,t-n/2,h,l,0],[l,t+n/2,h,l,1],[-l,t+n/2,h,-l,1],f,e),c([-l,t+n/2,h,-l,1],[l,t+n/2,h,l,1],[l,t+n/2,h-.2,l,1.2],[-l,t+n/2,h-.2,-l,1.2],f,e)}let S=new r;return S.setAttribute(`position`,new s(n,3)),S.setAttribute(`uv`,new s(i,2)),S.setAttribute(`timber`,new s(a,3)),S}function h({width:e,height:s}){let u=new i,d=new o,f=new t,p=l(f);u.add(p);let h=p.material.uniforms,g=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches?0:h.uBreeze.value;h.uBreeze.value=g;let _={width:1.02,thickness:.32,height:.96,seed:7},v=!0,y=new a({uniforms:{uSpan:{value:f}},side:2,vertexShader:`
      attribute vec3 timber;
      uniform vec2 uSpan;
      varying vec2 vGrain;
      varying vec3 vTimber, vWorld;
      void main() {
        vGrain = uv;
        vTimber = timber;
        vWorld = position;
        vec2 screen = position.xy - position.z * vec2(0.25, 0.40);
        gl_Position = vec4(2.0*screen/uSpan - vec2(0.0,1.0), -position.z*0.25, 1.0);
      }
    `,fragmentShader:c}),b=new n(new r,y);b.frustumCulled=!1,u.add(b);function x(e,t){let n=e/t,r=Math.max(4.5,Math.min(7,8.35/n),4.65/n);f.set(r*n,r),v=!0}x(e,s);function S(e,t,n,r,i){return{label:e,type:`range`,min:n,max:r,step:i,value:_[t],on(e){_[t]=e,v=!0}}}return{setSize:x,controlDefs:[S(`Width`,`width`,.65,1.5,.01),S(`Thickness`,`thickness`,.1,.6,.01),S(`Height`,`height`,.6,1,.01),S(`Seed`,`seed`,0,127,1),{label:`Breeze`,type:`range`,min:0,max:1.5,step:.05,value:g,on(e){h.uBreeze.value=e}}],get animated(){return h.uBreeze.value>0},render(e,t=0){if(h.uTime.value=t,v){let e=b.geometry;b.geometry=m(f,_),e.dispose(),v=!1}e.render(u,d)},dispose(){b.geometry.dispose(),y.dispose(),p.geometry.dispose(),p.material.dispose()}}}export{h as t};