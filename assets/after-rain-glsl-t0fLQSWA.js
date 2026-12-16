import{n as e,r as t}from"./analytics-performance-De4XWtSq.js";import{t as n}from"./controls-CuNLE7HH.js";var r=`#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime, uHeight, uScale, uJitter, uGap, uRolloff;
out vec4 fragColor;

vec2 hash22(vec2 p) {
  vec3 a = fract(vec3(p.xyx) * vec3(5.3987, 5.4421, 6.9371));
  a += dot(a, a.yzx + 19.19);
  return fract(vec2(a.x*a.y, a.y*a.z));
}

float hash21(vec2 p) {
  p = fract(p * vec2(5.3987,5.4421));
  p += dot(p.yx,p.xy + vec2(21.5351,14.3137));
  return fract(p.x*p.y*95.4307);
}

float noise2(vec2 p) {
  vec2 i=floor(p), f=fract(p);
  f=f*f*(3.0-2.0*f);
  return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),
             mix(hash21(i+vec2(0,1)),hash21(i+1.0),f.x),f.y);
}

float streetBed(vec2 p) {
  vec2 q=vec2(dot(p,vec2(0.89,-0.46)),dot(p,vec2(0.46,0.89)));
  q.y-=0.25*sin(q.x*1.52+0.4)+0.11*cos(q.x*2.7);
  vec2 mainBasin=(q-vec2(0.25,0.0))/vec2(2.90,1.32);
  vec2 inlet=(q-vec2(-1.55,0.68))/vec2(1.28,0.56);
  return 0.06+0.014*sin(p.x*2.1-p.y)
       -0.46*exp(-1.30*dot(mainBasin,mainBasin))-0.21*exp(-dot(inlet,inlet));
}

struct Stone { vec2 id; float cover; float height; vec2 slope; };

vec2 stoneSite(vec2 id) {
  vec2 stagger=vec2(0.5*mod(id.y,2.0),0.0);
  return (id+stagger+(hash22(id)-0.5)*(0.34+0.46*uJitter))*vec2(1.0,0.93);
}

Stone stoneAt(vec2 p) {
  float scale=uScale/8.0;
  vec2 st=p*scale;
  st+=0.073*vec2(sin(1.17*st.y+0.33*st.x),sin(0.94*st.x-0.58*st.y));
  st+=0.041*vec2(sin(4.3*st.y+1.4*st.x),sin(3.7*st.x-1.6*st.y));
  // Both sides of a joint follow the same small deviations in the rock.
  st+=0.042*(vec2(noise2(st*6.1),noise2(st*6.1+13.7))-0.5);
  vec2 tile=floor(st/vec2(1.0,0.93)+0.5);
  vec2 id=tile, center=vec2(0.0);
  float closest=100.0;
  for(int y=-1;y<=1;y++) for(int x=-2;x<=1;x++){
    vec2 cell=tile+vec2(x,y), site=stoneSite(cell), delta=st-site;
    float distance2=dot(delta,delta);
    if(distance2<closest) { closest=distance2; center=site; id=cell; }
  }

  // Neighbouring bisectors give the stones close-fitting sides. Only
  // their intersections are softened to leave small worn corners.
  vec2 q=st-center;
  float radius=0.0;
  vec2 gradient=vec2(0.0);
  float rounding=0.10+0.12*hash21(id+3.1)+0.66*uRolloff;
  for(int y=-2;y<=2;y++) for(int x=-2;x<=2;x++){
    if(x==0 && y==0) continue;
    vec2 offset=stoneSite(id+vec2(x,y))-center;
    vec2 plane=2.0*offset/dot(offset,offset);
    float side=dot(q,plane);
    float blend=clamp(0.5+0.5*(side-radius)/rounding,0.0,1.0);
    radius=mix(radius,side,blend)+rounding*blend*(1.0-blend);
    gradient=mix(gradient,plane,blend);
  }
  radius+=0.22*uGap;
  float cover=1.0-smoothstep(0.987,1.002,radius);
  float shoulder=sqrt(max(0.0,1.0-radius*radius)+0.055);
  float flank=shoulder-sqrt(0.055);
  vec2 flankSlope=-radius/shoulder*gradient;

  // A tilted wear plane meets the rounded flank. Its height determines
  // whether the top reads as a broad face or a small patch of wear.
  vec2 tilt=(hash22(id+11.7)-0.5)*0.34;
  float face=mix(0.46,0.82,hash21(id+5.9))+dot(q,tilt);
  float transition=0.09;
  float faceWeight=clamp(0.5+0.5*(flank-face)/transition,0.0,1.0);
  float profile=mix(flank,face,faceWeight)-transition*faceWeight*(1.0-faceWeight);
  float peak=(0.026+1.32*uHeight)*(0.85+0.33*hash21(id+2.6));
  float relief=peak*profile;
  vec2 slope=peak*mix(flankSlope,tilt,faceWeight)*scale*cover;
  float base=streetBed(p);
  vec2 bedSlope=vec2(streetBed(p+vec2(0.012,0))-base,streetBed(p+vec2(0,0.012))-base)/0.012;
  return Stone(id,cover,base+relief,bedSlope+slope);
}

float filled(float d,float softness) { return 1.0-smoothstep(-softness,softness,d); }

float arch(vec2 p) {
  // Flat jambs rise to the spring line, then meet an elliptical arch.
  vec2 upper=vec2(p.x/1.94,max(0.0,p.y-1.67)/0.98);
  return max((length(upper)-1.0)*1.5,-p.y-2.81);
}

float twig(vec2 p,vec2 a,vec2 b,float bend,float width) {
  vec2 axis=b-a;
  float t=clamp(dot(p-a,axis)/dot(axis,axis),0.0,1.0);
  vec2 normal=normalize(vec2(-axis.y,axis.x));
  vec2 center=mix(a,b,t)+normal*(bend*4.0*t*(1.0-t));
  return filled(length(p-center)-mix(width,0.018,t),0.053);
}

vec3 facade(vec3 origin,vec3 ray,float blur) {
  const vec3 center=vec3(-0.49,5.95,-8.1), wall=vec3(-0.49,0,0.872);
  vec3 sky=mix(vec3(0.205,0.293,0.347),vec3(0.44,0.54,0.61),smoothstep(0.0,0.94,ray.y));
  if(blur>0.3){
    // The thin film on rough stone integrates the window over a broad angle.
    // Sample its angular extent directly so subpixel bevels do not sparkle.
    float alignment=max(0.0,dot(ray,normalize(center-origin)));
    float areaLight=pow(alignment,15.0+10.0*(1.0-min(blur,1.0)));
    return mix(sky*0.68,vec3(0.89,0.71,0.50),areaLight);
  }
  float facing=-dot(ray,wall);
  if(facing<=0.035) return sky;
  vec3 hit=origin+ray*(dot(origin-center,wall)/facing)-center;
  vec2 w=vec2(dot(hit,vec3(0.872,0,0.49)),hit.y);
  float roof=4.82+0.12*clamp(w.x,-12.0,10.0)+0.43*filled(abs(w.x+2.6)-0.22,0.04+blur);
  float wallMask=filled(w.y-roof,0.035+blur);
  vec3 brick=mix(vec3(0.124,0.159,0.187),vec3(0.30,0.315,0.328),smoothstep(-6.0,5.0,w.y));
  float course=abs(fract(w.y/0.93)-0.5)*0.93;
  brick*=1.0-0.09*filled(course-0.017,0.018+blur);
  float glow=exp(-0.16*w.x*w.x-0.075*w.y*w.y);
  brick+=vec3(0.22,0.111,0.044)*glow;
  float d=arch(w);
  float building=wallMask*smoothstep(0.035,0.30,facing);
  vec3 frame=mix(brick,vec3(0.41,0.355,0.276),filled(d-0.16,blur));
  frame=mix(frame,vec3(0.245,0.194,0.158),filled(d-0.055,blur));
  vec2 lamp=(w-vec2(-0.8,-0.78))*vec2(0.72,0.55);
  vec3 room=mix(vec3(0.78,0.49,0.28),vec3(1.0,0.895,0.66),exp(-dot(lamp,lamp)));
  float curtain= smoothstep(0.31-blur,0.39+blur,w.x-0.19*w.y+0.14*cos(1.6*w.y));
  float folds=0.5+0.5*cos(10.2*w.x-2.0*w.y+0.64*cos(1.3*w.y));
  room=mix(room,mix(vec3(0.71,0.47,0.29),vec3(0.99,0.81,0.54),folds),curtain*0.79/(1.0+blur));
  float bars=min(abs(w.x+0.13)-0.047,min(abs(w.y+0.55)-0.051,abs(w.y-1.54)-0.067));
  if(w.y>1.54){
    vec2 fan=w-vec2(-0.13,1.54);
    bars=min(bars,abs(sin(4.0*atan(fan.y,fan.x)))*length(fan)*0.25-0.027);
  }
  room=mix(room,vec3(0.40,0.292,0.20),filled(bars,blur)*0.94);
  vec3 color=mix(frame,room,filled(d,blur));
  float sill=max(abs(w.x)-2.15,abs(w.y+2.97)-0.054);
  color=mix(color,vec3(0.49,0.396,0.284),filled(sill,blur));
  color=mix(sky,color,building);
  if(w.x < -3.2 && w.x > -28.0 && w.y > 2.8 && w.y < 17.0){
    float branch=twig(w,vec2(-27,13),vec2(-9.8,7.3),-0.60,0.20);
    branch=max(branch,twig(w,vec2(-10,7.35),vec2(-4.3,6.1),0.36,0.081));
    branch=max(branch,twig(w,vec2(-14,8.35),vec2(-10.2,12.9),-0.40,0.09));
    branch=max(branch,twig(w,vec2(-7.3,7.10),vec2(-5.4,8.35),-0.12,0.047));
    branch=max(branch,twig(w,vec2(-11.9,10.05),vec2(-8.8,10.8),0.13,0.046));
    color=mix(color,vec3(0.18,0.221,0.236),0.64*branch);
  }
  return color;
}

vec3 stoneColor(Stone s,vec2 p,vec3 view) {
  vec2 tex=p+s.id*5.7;
  float strata=noise2(tex*vec2(3.1,8.0));
  float mineral=0.53*noise2(tex*3.4)+0.31*noise2(tex*10.4)+0.16*noise2(tex*22.4);
  float grit=noise2(tex*53.0);
  vec2 textureSlope=vec2(noise2(tex*7.0+1.2)-0.5,noise2(tex*8.6+7.6)-0.5)*0.084;
  vec3 n=normalize(vec3(-s.slope.x-textureSlope.x,1.0,-s.slope.y-textureSlope.y));
  vec3 ray=reflect(-view,n);
  vec3 stone=mix(vec3(0.17,0.224,0.258),vec3(0.375,0.369,0.346),hash21(s.id));
  stone+=vec3(0.055,0.008,-0.014)*smoothstep(0.56,0.91,hash21(s.id+7.0));
  stone*=(0.60+0.72*mineral+0.15*strata)*(0.59+0.41*max(0.0,dot(n,normalize(vec3(-0.51,0.81,-0.36)))));
  float vein=abs(noise2(tex*vec2(2.2,5.1))+0.19*strata-0.57);
  float quartz=(1.0-smoothstep(0.007,0.038,vein))*smoothstep(0.50,0.76,mineral);
  float mica=smoothstep(0.72,0.94,grit)*mineral;
  stone+=vec3(0.15,0.143,0.127)*(0.66*quartz+0.58*mica)-vec3(0.030)*(1.0-smoothstep(0.04,0.22,grit));
  vec3 env=facade(vec3(p.x,s.height,p.y),ray,0.42+0.68*mineral);
  float warm=smoothstep(0.07,0.47,env.r-env.b);
  stone+=env*(0.13+0.16*pow(1.0-max(0.0,dot(view,n)),3.0)+0.37*warm);
  vec2 lightPatch=(p-vec2(0.15,-1.34))/vec2(2.35,3.8);
  stone+=vec3(0.105,0.054,0.020)*exp(-dot(lightPatch,lightPatch))*(0.3+0.7*n.y);
  float shoulder=s.cover;
  vec3 sand=vec3(0.156,0.161,0.164)*(0.81+0.30*grit+0.18*strata);
  return mix(sand,stone,shoulder);
}

vec4 leafAt(vec2 p,float tilt) {
  vec2 q=mat2(0.82,-0.572,0.572,0.82)*(p-vec2(-0.98,0.63));
  q.y-=tilt*0.09;
  float x=q.x/0.183, y=q.y-0.013*(x*x-0.30)-0.010*x;
  float width=0.093*pow(max(0.0,1.0-x*x),0.83)*(1.0-0.31*x)*(0.95+0.05*cos(39.0*x+sign(y)*0.63));
  float aa=max(fwidth(y),0.0012);
  float blade=filled(abs(y)-width,aa)*(1.0-smoothstep(0.98,1.0,abs(x)));
  float stem=filled(abs(y)-0.003,aa)*smoothstep(-1.48,-1.43,x)*(1.0-smoothstep(-0.96,-0.92,x));
  vec3 copper=mix(vec3(0.39,0.211,0.109),vec3(0.62,0.37,0.172),smoothstep(-0.003,0.006,y));
  copper*=0.74+0.53*noise2(q*63.0);
  copper+=vec3(0.20,0.135,0.067)*filled(abs(y)-0.002,aa);
  return vec4(mix(copper,vec3(0.44,0.27,0.13),stem),max(blade,stem));
}

void main() {
  vec2 uv=gl_FragCoord.xy/uResolution;
  float aspect=uResolution.x/uResolution.y;
  vec3 eye=vec3(1.7,4.7,6.35), forward=normalize(vec3(0,0,-0.05)-eye);
  vec3 right=normalize(cross(forward,vec3(0,1,0))), up=cross(right,forward);
  float fov=min(0.532,0.2962/min(1.0,aspect));
  vec2 screen=(uv*2.0-1.0)*vec2(aspect,1.0)*fov;
  vec3 rd=normalize(forward+right*screen.x+up*screen.y);
  vec2 surface=eye.xz-rd.xz*(eye.y/rd.y);
  // A small parallax offset embeds the relief in the sloping street view.
  vec2 p=surface+rd.xz/rd.y*clamp(streetBed(surface)+0.70*uHeight,-0.15,0.16);
  Stone s=stoneAt(p);
  vec3 color=stoneColor(s,p,-rd);
  float depth=-s.height;
  float aa=clamp(fwidth(depth)*0.85,0.0015,0.035);
  float cover=smoothstep(-aa,aa,depth);

  float cycle=floor(uTime/3.65), age=mod(uTime,3.65)-0.64;
  vec2 impact=vec2(0.12,0.14)+0.24*(hash22(vec2(cycle,6.3))-0.5);
  vec2 radial=surface-impact;
  float r=length(radial), dist=r-2.10*age;
  float life=smoothstep(0.0,0.055,age)*(1.0-smoothstep(0.57,1.29,age));
  float front=(dist+0.018)/(0.11+0.045*max(age,0.0));
  float wake=(dist+0.20)/(0.15+0.055*max(age,0.0));
  float wave=(0.051*cos(32.0*dist)*exp(-front*front)+0.022*cos(29.0*(dist+0.20))*exp(-wake*wake))
       *life*smoothstep(0.0,0.09,r)*smoothstep(0.0,0.055,depth)/(1.0+0.75*r);
  vec2 slope=radial/max(r,0.0001)*wave+0.0026*(vec2(noise2(surface*4.2),noise2(surface*3.6+7.0))-0.5);
  slope-=clamp(s.slope,vec2(-1),vec2(1))*0.036*exp(-max(depth,0.0)*36.0);
  vec3 reflection=facade(vec3(surface.x,0,surface.y),reflect(rd,normalize(vec3(slope.x,1,slope.y))),0.035);
  float lamp=smoothstep(0.19,0.51,reflection.r-reflection.b)*smoothstep(0.49,0.95,reflection.g);
  reflection+=vec3(0.14,0.12,0.078)*lamp;
  vec3 water=mix(reflection,vec3(0.073,0.126,0.154),0.14);
  float fall=clamp(1.0+age/0.18,0.0,1.0);
  vec2 bead=(radial-vec2(-0.06,-0.69)*(1.0-fall*fall))/vec2(0.017,0.069);
  float drop=(1.0-smoothstep(0.45,1.0,length(bead)))*smoothstep(0.0,0.42,fall)*(1.0-step(0.0,age));
  water+=vec3(0.53,0.55,0.51)*drop;
  vec4 leaf=leafAt(surface,wave);
  water=mix(water,leaf.rgb,leaf.a);
  color=mix(color,water,cover*mix(0.51,0.94,smoothstep(0.0,0.12,depth)));
  color=mix(color,vec3(0.26,0.31,0.355),0.39*smoothstep(9.0,24.0,length(vec3(surface.x,0,surface.y)-eye)));
  color=mix(vec3(dot(color,vec3(0.2126,0.7152,0.0722))),color,0.84);
  color=vec3(0.041,0.044,0.054)+color*vec3(0.948,0.942,0.924);
  vec3 highlight=max(color-0.70,0.0);
  color-=0.28*highlight*highlight/(highlight+0.12);
  color*=1.0-0.11*smoothstep(0.23,0.75,length((uv-vec2(0.53,0.51))*vec2(0.94,1)));
  fragColor=vec4(color,1);
}
`,i=`#version 300 es
void main() {
  vec2 corner = vec2(gl_VertexID & 1, gl_VertexID >> 1);
  gl_Position = vec4(corner * 2.0 - 1.0, 0.0, 1.0);
}`;function a(e){let t=e.createProgram();try{for(let[n,a]of[[e.VERTEX_SHADER,i],[e.FRAGMENT_SHADER,r]]){let r=e.createShader(n);if(e.shaderSource(r,a),e.compileShader(r),e.attachShader(t,r),e.deleteShader(r),!e.getShaderParameter(r,e.COMPILE_STATUS))throw Error(e.getShaderInfoLog(r))}if(e.linkProgram(t),!e.getProgramParameter(t,e.LINK_STATUS))throw Error(e.getProgramInfoLog(t));return t}catch(n){throw e.deleteProgram(t),n}}function o(r){let i=r.closest(`.fx-card`)!==null,o=r.getContext(`webgl2`,{alpha:!1,antialias:!1,depth:!1,stencil:!1});if(!o){i||e?.(`webgl_unavailable`);let t=document.getElementById(`rain-glsl-status`);t&&(t.hidden=!1);return}let s={Speed:.8,Height:.07,Scale:10.5,Jitter:.9,Gap:.098,Rolloff:.075},c,l=0,u,d=0,f=!i,p;function m(){let e=a(o);o.useProgram(e),c=Object.fromEntries([`Resolution`,`Time`,...Object.keys(s).filter(e=>e!==`Speed`)].map(t=>[t,o.getUniformLocation(e,`u`+t)])),p=void 0,h()}function h(){!l&&f&&!document.hidden&&!o.isContextLost()&&(l=requestAnimationFrame(g))}function g(e){if(l=0,!f||document.hidden){u=void 0;return}if(!i||u===void 0||e-u>=1e3/30){u!==void 0&&(d+=Math.min((e-u)*.001,.15)*s.Speed),u=e;let n=d%3.65,a=n>.46&&n<1.94?d:0;if(p!==a){o.uniform2f(c.Resolution,r.width,r.height),o.uniform1f(c.Time,a);for(let[e,t]of Object.entries(s))e!==`Speed`&&o.uniform1f(c[e],t);o.drawArrays(o.TRIANGLE_STRIP,0,4),i||t?.(!1),p=a}}s.Speed>0&&h()}function _(){let e=i?Math.min(1,480/Math.max(1,r.clientWidth)):Math.min(devicePixelRatio,1.5),t=Math.max(1,Math.round(r.clientWidth*e)),n=Math.max(1,Math.round(r.clientHeight*e));(t!==r.width||n!==r.height)&&(r.width=t,r.height=n,p=void 0),o.viewport(0,0,t,n),h()}m(),i?new IntersectionObserver(([e])=>{f=e.isIntersecting,u=void 0,h()},{rootMargin:`100px`}).observe(r):n(document.getElementById(`ctrl-panel`),Object.entries({Speed:[0,3,.1],Height:[.05,.5,.01],Scale:[2,20,.5],Jitter:[0,1,.01],Gap:[.01,.15,.002],Rolloff:[0,.3,.005]}).map(([e,[t,n,r]])=>({label:e,min:t,max:n,step:r,type:`range`,value:s[e],on(t){e===`Speed`&&(u=void 0),s[e]=t,p=void 0,h()}}))),new ResizeObserver(_).observe(r),_(),document.addEventListener(`visibilitychange`,()=>{u=void 0,h()}),r.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),cancelAnimationFrame(l),l=0}),r.addEventListener(`webglcontextrestored`,()=>{u=void 0,m(),_()})}o(document.getElementById(`rain-glsl`));