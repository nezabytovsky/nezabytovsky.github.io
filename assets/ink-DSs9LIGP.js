import{F as e,W as t,c as n,dt as r,k as i,mt as a,nt as o,pt as s,tt as c}from"./three.module-Bm6D79of.js";var l=`// Coordinates are in units of the shorter side of the sheet.
varying vec2 vUv;
uniform vec2 uSpan;
float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  q += dot(q,q.yzx+33.33);
  return fract((q.x+q.y)*q.z);
}
float noise(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),
             mix(hash(i+vec2(0,1)),hash(i+1.0),f.x),f.y);
}

vec2 fibreCoordinates(vec2 p) {
  float bend=.038*noise(p*10.0)+.054*sin(p.x*6.1);
  return vec2(p.x,p.y+.32*p.x+bend);
}
`,u=`uniform sampler2D uState, uPaper;
uniform vec4 uDrops[4];
uniform int uCount;
uniform float uWicking;

float splatter(vec2 q,float index) {
  float angle=6.283*hash(vec2(index,12.1));
  float reach=1.18+0.98*hash(vec2(index,5.6));
  vec2 delta=q-reach*vec2(cos(angle),sin(angle));
  float radius=0.024+0.15*pow(hash(vec2(index,2.4)),2.0);
  return 1.0-smoothstep(radius*.82,radius,length(delta));
}

void main() {
  vec4 last=texture2D(uState,vUv);
  vec4 paper=texture2D(uPaper,vUv);
  vec2 along=normalize(paper.rg*2.0-1.0);
  vec2 crosswise=vec2(-along.y,along.x);
  float wick=(0.72+0.88*paper.b)*uWicking;
  vec2 a=along*0.00295*wick/uSpan;
  vec2 b=crosswise*0.0022*wick/uSpan;
  // R is mobile ink. Paper fibres carry it farther along the grain.
  float feed=max(max(texture2D(uState,vUv+a).r,texture2D(uState,vUv-a).r),
                 max(texture2D(uState,vUv+b).r,texture2D(uState,vUv-b).r));
  float mobile=max(last.r-0.009,feed-mix(0.039,0.013,paper.b));
  mobile=max(0.0,mobile);
  float stain=max(last.g,mobile);
  float wet=max(last.a-0.006,0.0);
  wet=max(wet,smoothstep(0.0,0.12,mobile-last.r));
  float pool=last.b;
  for(int j=0;j<4;j++) {
    if(j>=uCount) break;
    vec2 uDrop=uDrops[j].xy;
    float uRadius=uDrops[j].z;
    float fill=uDrops[j].w;
    vec2 p=(vUv-0.5)*uSpan;
    vec2 q=(p-uDrop)/uRadius;
    if(dot(q,q)<6.0) {
      // A broken impact rim and fine satellite droplets come from one deposit.
      vec2 warp=vec2(noise(q*1.6+uDrop*27.0),noise(q*1.6+8.7+uDrop*24.0))-0.5;
      float edge=length(q*vec2(.91,1.08)+warp*.51)
                +.14*(noise(q*5.2)-.5)+.07*(noise(q*13.0)-.5);
      float core=1.0-smoothstep(.82*fill,fill+.025,edge);
      float spray=0.0;
      for(int i=1;i<=9;i++) spray=max(spray,splatter(q,float(i)+floor(uDrop.y*10.0)));
      spray*=smoothstep(.68,1.0,fill);
      float body=max(core,spray);
      float fresh=max(core,.31*spray)*(.87+.042*paper.a);
      mobile=max(mobile,fresh);
      stain=max(stain,fresh);
      pool=max(pool,max(core*(1.0-.65*smoothstep(.35,1.0,edge)),spray));
      wet=max(wet,body);
    }
  }
  gl_FragColor=vec4(mobile,stain,pool,wet);
}
`,d=`uniform sampler2D uState, uPrevious, uPaper;
uniform float uBlend;
void main() {
  vec2 p=(vUv-.5)*uSpan;
  vec4 sheet=texture2D(uPaper,vUv);
  vec2 yarn=fibreCoordinates(p);
  float fine=noise(p*520.0);
  float fibre=noise(yarn*vec2(78.,460.));
  float tooth=.48*sheet.a+.32*fibre+.20*fine;
  float light=1.01-.047*dot(p,vec2(.30,-.90))-.062*dot(vUv-.5,vUv-.5);
  vec3 stock=vec3(.942,.893,.794)*(light+.105*(tooth-.5));
  stock-=vec3(.030,.035,.041)*smoothstep(.66,.95,fibre);

  vec2 jitter=vec2(fibre-.5,fine-.5)*.0015/uSpan;
  vec2 uv=vUv+jitter;
  vec4 ink=mix(texture2D(uPrevious,uv),texture2D(uState,uv),uBlend);
  float density=ink.g;
  float wash=noise(p*5.0+1.7);
  // Dye travels furthest. The heavier pigment settles into the paper tooth.
  float fringe=density+.023*(fibre-.5)+.014*(fine-.5);
  float coverage=smoothstep(.038,.145,fringe);
  vec3 dilute=mix(vec3(.33,.56,.63),vec3(.46,.61,.66),wash);
  vec3 blue=mix(vec3(.13,.22,.36),vec3(.21,.32,.45),wash);
  vec3 pigment=mix(dilute,blue,smoothstep(.14,.66,density));
  float pool=ink.b*(.58+.12*(1.-wash));
  pigment=mix(pigment,vec3(.050,.069,.154),pool);
  float dryEdge=exp(-pow(abs(fringe-.17)/.069,2.0));
  pigment=mix(pigment,vec3(.16,.29,.39),dryEdge*(.28+.17*(1.-ink.a)));
  pigment+=vec3(.013,.015,.017)*(fibre-.5);
  vec3 color=mix(stock,pigment,coverage*min(1.0,.62+.64*density));
  float edgeLight=exp(-pow(abs(ink.b-.46)/.25,2.0));
  color+=vec3(.042,.05,.06)*edgeLight*ink.a*(.22+.78*sheet.a);
  gl_FragColor=vec4(color,1);
}
`,f=1/28,p=12,m=4,h=`varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}`,g=`
void main() {
  vec2 p=(vUv-.5)*uSpan;
  vec2 line=fibreCoordinates(p);
  // Ink advances along contours of the same fibre field visible on the sheet.
  float tilt=(fibreCoordinates(p+vec2(.002,0.)).y-fibreCoordinates(p-vec2(.002,0.)).y)/.004;
  vec2 direction=normalize(vec2(1.,-tilt+.55*(noise(14.*p)-.5)));
  float channels=noise(line*vec2(16.0,170.0));
  float crossGrain=noise(p*vec2(100.0,27.0)+14.0);
  float permeability=clamp(.65*channels+.35*crossGrain+.44*(noise(p*22.)-.5),0.,1.);
  float grain=.53*noise(p*12.0+1.6)+.28*noise(p*38.0)+.19*noise(p*92.0);
  gl_FragColor=vec4(direction*.5+.5,permeability,grain);
}`,_=`
uniform sampler2D uState;
uniform vec2 uOldSpan;
void main(){
  vec2 uv=.5+(vUv-.5)*uSpan/uOldSpan;
  if(any(lessThan(uv,vec2(0))) || any(greaterThan(uv,vec2(1)))) gl_FragColor=vec4(0);
  else gl_FragColor=texture2D(uState,uv);
}`;function v({width:v,height:y,preview:b=!1}){let x=new n,S=new c,C=new t(2,2),w={uSpan:{value:new r},uOldSpan:{value:new r},uState:{value:null},uPaper:{value:null},uPrevious:{value:null},uBlend:{value:1},uDrops:{value:Array.from({length:m},()=>new s)},uCount:{value:0},uWicking:{value:1}},T=e=>new o({uniforms:w,vertexShader:h,fragmentShader:l+e,depthTest:!1,depthWrite:!1}),E=T(g),D=T(u),O=T(d),k=T(_),A=T(`void main(){gl_FragColor=vec4(0);}`),j=new e(C,O);j.frustumCulled=!1,S.add(j);let M=(e,t)=>new a(e,t,{depthBuffer:!1,stencilBuffer:!1,minFilter:i,magFilter:i}),N,P,F,I=!0,L=!1,R,z=0,B=0,V=.09,H=0,U=!0,W=[],G=[];function K(e,t){I=!0,v=e,y=t}function q(e,t,n){j.material=t,e.setRenderTarget(n),e.render(S,x)}function J(e){w.uOldSpan.value.copy(w.uSpan.value);let t=Math.max(1,Math.min(v,y));w.uSpan.value.set(v/t,y/t);let n=Math.min(1,420/t,940/Math.max(v,y)),r=Math.max(2,Math.round(v*n)),i=Math.max(2,Math.round(y*n)),a=M(r,i);N?(w.uState.value=N.texture,q(e,k,a),N.dispose(),P.dispose(),F.dispose()):q(e,A,a),N=a,P=M(r,i),F=M(r,i),w.uOldSpan.value.copy(w.uSpan.value),w.uState.value=N.texture,q(e,k,P),q(e,E,F),w.uPaper.value=F.texture,I=!1}function Y(e,t){let n=w.uSpan.value;W.push({x:(e-.5)*n.x,y:(t-.5)*n.y,r:V})}function X(){L=!0,W.length=0,G.length=0,U=!1}function Z(e){for(;G.length<m&&W.length;)G.push({...W.shift(),age:0}),B=180;w.uCount.value=G.length;for(let e=G.length-1;e>=0;e--){let t=G[e],n=++t.age/p;w.uDrops.value[e].set(t.x,t.y,t.r,1-(1-n)*(1-n)),t.age===p&&G.splice(e,1)}w.uState.value=N.texture,q(e,D,P),[N,P]=[P,N],B--}return{addDrop:Y,clear:X,setSize:K,controlDefs:[{label:`Drop size`,type:`range`,min:.035,max:.18,step:.005,value:V,on:e=>{V=e}},{label:`Wicking`,type:`range`,min:.4,max:1.6,step:.05,value:1,on:e=>{w.uWicking.value=e}}],render(e,t){if(!b&&!I&&!L&&!U&&!B&&!W.length)return;let n=e.getRenderTarget(),r=I;I&&J(e);let i=Math.min(.1,Math.max(0,t-(R??t)));if(R=t,H+=i,b&&H>11&&(X(),U=!0,H=0),L&&=(q(e,A,N),B=0,!1),U){let e=w.uSpan.value;W.unshift({x:.066*Math.min(e.x,1.8),y:.045*Math.min(e.y,1.6),r:.155}),U=!1}for(z=Math.min(.1,z+i),W.length&&z<f&&(z=f);z>=f;)(B>0||W.length)&&Z(e),z-=f;w.uState.value=N.texture,w.uPrevious.value=P.texture,w.uBlend.value=B&&!r?z/f:1,q(e,O,n)},dispose(){N?.dispose(),P?.dispose(),F?.dispose();for(let e of[D,O,k,A,E])e.dispose();C.dispose()}}}export{v as t};