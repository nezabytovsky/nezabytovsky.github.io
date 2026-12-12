import{A as e,F as t,W as n,c as r,dt as i,g as a,k as o,nt as s,tt as c}from"./three.module-Bm6D79of.js";var l=`varying vec2 vUv;
uniform vec2 uSpan;
uniform float uTime, uWear, uShadow;
uniform sampler2D uLeaves;

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x),
             mix(hash(i + vec2(0, 1)), hash(i + 1.0), f.x), f.y);
}

// Coordinates in board widths, with y running down from the top of the frame.
struct Picket {
  float x, halfWidth, top, side, seed;
};

float joinX(float id) {
  return id + 0.16*sin(2.42*id + 1.3) + 0.05*sin(0.79*id);
}

Picket picketAt(vec2 p) {
  float id = floor(p.x);
  if (p.x < joinX(id)) id -= 1.0;
  else if (p.x > joinX(id + 1.0)) id += 1.0;
  float seed = hash(vec2(id, 4.7)) * 57.0;
  float left = joinX(id), right = joinX(id + 1.0);
  float x = p.x - 0.5*(left+right) + 0.020 * sin(p.y * 1.12 + seed);
  float hw = 0.5*(right-left) - 0.053 + 0.013*sin(seed+2.4) + 0.009*noise(vec2(p.y*3.2,seed));
  float apex = 0.16 * hw * sin(seed * 4.7);
  float tip = 0.25 + 0.72*(0.5 - 0.5*cos(3.14159*id)) + 0.40*(0.5+0.5*sin(1.09*id+0.6))
              + 0.24*max(0.0, uSpan.y - 6.7);
  float shoulder = clamp(abs(x-apex)/(hw-sign(x-apex)*apex), 0.0, 1.0);
  float cut = sqrt((x-apex)*(x-apex) + 0.0016) - 0.04;
  float roof = tip + cut*(1.12 + 0.43*hash(vec2(id,8.3))) + 0.10*x*sin(seed)
               + 0.15*smoothstep(0.72, 1.0, shoulder);
  roof += 0.009 * noise(vec2(x * 29.0, seed));
  return Picket(x, hw, p.y - roof, hw - abs(x), seed);
}

float signedEdge(Picket b) {
  return min(b.side, b.top * 0.76);
}

float leafShadow(vec2 p) {
  float w = min(uSpan.x * 0.86, 10.0);
  vec2 pivot = vec2(0.35 - 0.5*uSpan.x - 0.025*w, uSpan.y*0.36);
  vec2 local = (p - pivot) / w;
  // Rotate in board space so the branch keeps its shape at every aspect ratio.
  float angle = -0.105 + 0.014*sin(uTime*0.58) + 0.005*sin(uTime*0.91 + 0.7);
  float c = cos(angle), s = sin(angle);
  vec2 uv = (mat2(c,s,-s,c)*local) * vec2(1.0,2.0) + vec2(0.0,0.17);
  vec4 poses = texture2D(uLeaves, uv);
  float phase = mod(uTime*0.52,4.0);
  int pose = int(phase);
  float mask = mix(poses[pose], poses[(pose+1)%4], smoothstep(0.0,1.0,fract(phase)));
  return mask * uShadow;
}

vec3 shaded(vec3 color, float shadow) {
  return color * mix(vec3(1), vec3(0.57, 0.63, 0.56), shadow);
}

// Intersection of the front profile and its offset rear profile gives the
// width of each visible saw cut. Each sloping cut catches a different light.
vec3 exposedFace(Picket front, Picket rear, float y, float aa) {
  float across = clamp(-front.top / max(0.008, rear.top-front.top),0.0,1.0);
  float lean = 0.16 * front.halfWidth * sin(front.seed*4.7);
  float sunward = 1.0 - smoothstep(-0.025,0.025,front.x - lean);
  vec3 end = mix(vec3(0.72,0.506,0.279),vec3(0.966,0.804,0.496),sunward);
  float annual = length(vec2(front.x + 0.20*sin(front.seed), across*0.045 + 0.22));
  float rings = smoothstep(0.55,0.95,cos(annual*89.0 + 0.6*sin(front.x*14.0)));
  end *= 1.0 - 0.12*rings*(1.0-smoothstep(0.013,0.032,aa));
  end += vec3(0.046,0.034,0.010)*across;
  float ribbons = noise(vec2(front.x*85.0 + front.seed, y*0.72));
  vec3 side = mix(vec3(0.35,0.261,0.152),vec3(0.575,0.455,0.273),ribbons);
  float endMask = smoothstep(-aa,aa,front.side - front.top*0.76);
  return mix(side,end,endMask);
}

vec3 boardColor(Picket b, float y, float nailY, float aa) {
  vec2 wood = vec2(b.x, y);
  float seed = b.seed;
  vec2 knot = wood - vec2(0.23*sin(seed + 1.0), 2.0 + 2.9*hash(vec2(seed, 5)));
  float hasKnot = step(0.69, hash(vec2(seed, 11)));
  vec2 knotAxes = vec2(knot.x + 0.21*knot.y + 0.016*sin(14.0*knot.y), knot.y*0.69);
  float knotR = length(knotAxes) + 0.022*(noise(knot*14.0 + seed)-0.5);
  float curl = hasKnot * 0.16 * exp(-4.8*abs(knot.x) - 2.8*knot.y*knot.y)
             * (2.0*smoothstep(-0.15, 0.15, knot.x) - 1.0);
  float fiber = b.x - curl + 0.022*sin(y*1.65 + seed) + 0.030*noise(vec2(b.x*3.0, y*0.9 + seed));
  float earlyWood = noise(vec2(12.0*fiber + seed, 0.45*y));
  float lateWood = noise(vec2(fiber*49.0, y*1.7 + seed));
  float fine = noise(vec2(fiber*145.0, y*6.4 + seed)) - 0.5;
  float ridge = 1.0 - smoothstep(0.018, 0.11, abs(earlyWood - 0.47));
  float ring = hasKnot * (1.0-smoothstep(0.10, 0.26, knotR))
             * smoothstep(0.46, 0.91, cos(knotR*131.0 + earlyWood*4.5));

  vec3 bare = mix(vec3(0.585,0.379,0.178), vec3(0.94,0.736,0.424),
                  0.28 + 0.53*earlyWood + 0.18*lateWood);
  bare *= 1.0 - 0.20*ridge - 0.27*ring;
  bare *= 1.0 - hasKnot * 0.47*(1.0-smoothstep(0.010,0.040,knotR));

  // Sun-faded sage, warm yellow-green in the light and olive in the pores.
  float patina = noise(vec2(fiber*4.2 + seed, y*0.83));
  vec3 paint = mix(vec3(0.584,0.653,0.462), vec3(0.739,0.790,0.579),
                   0.20 + 0.19*hash(vec2(seed,4)) + 0.43*patina + 0.14*earlyWood);
  paint += 0.035*(lateWood-0.5) + 0.011*fine;
  float split = (1.0 - smoothstep(0.032,0.16,abs(sin(fiber*45.0 + earlyWood*2.2))))
              * smoothstep(0.49,0.77,noise(wood*vec2(4.0,2.1) + seed));
  paint -= vec3(0.105 * split);
  paint -= vec3(0.055*ridge * smoothstep(0.35,0.78,noise(wood*vec2(8,1.2) + seed)) + 0.052*ring);

  // Peeling follows the grain. End cuts, exposed edges and raised knots lose
  // pigment first. A narrow light lip catches the sun on the remaining paint.
  float flakes = noise(vec2(fiber*15.0 + seed, y*2.5))*0.72 + lateWood*0.28;
  float sidePatch = smoothstep(0.23,0.79,noise(vec2(sign(b.x)*7.0 + seed,y*1.13)));
  float weather = noise(vec2(fiber*5.8 + seed, 0.68*y));
  float topChip = uWear * (0.37 + 0.83*hash(vec2(seed,8))) *
                  (0.08 + 0.38*weather + 0.22*smoothstep(0.52,0.85,flakes));
  float foot = smoothstep(0.67,1.04,y/uSpan.y);
  float sideChip = uWear * (0.005 + (0.24+0.51*foot)*sidePatch*sidePatch*flakes);
  float intact = min(b.top-topChip, b.side-sideChip);
  intact = min(intact, knotR - hasKnot*uWear*(0.095 + 0.16*flakes));
  float lowPatch = noise(vec2(fiber*12.0 + seed, y*0.9)) + 0.26*lateWood;
  intact = min(intact, 0.95 - lowPatch + 0.52*(1.0-uWear) - 0.11*foot);
  float worn = smoothstep(0.0,0.06,uWear);
  float edgeAA = max(aa,0.68*fwidth(intact));
  float pigment = mix(1.0, smoothstep(-edgeAA,edgeAA,intact), worn);
  vec3 color = mix(bare,paint,pigment);

  // A height field in board units: a slightly cupped surface, broken brush
  // ridges, then a thicker, curling film just inside each chipped edge.
  float comb = noise(vec2(fiber*30.0 + seed,y*2.7));
  float bristles = smoothstep(0.21,0.77,comb) * (0.3 + 0.7*patina);
  float stipple = noise(wood*vec2(56.0,41.0) + seed) - 0.5;
  float pores = (1.0 - smoothstep(0.23,0.40,stipple+0.5)) * smoothstep(0.31,0.70,patina);
  color -= pigment*pores*vec3(0.037,0.032,0.021);
  float lip = (1.0 - smoothstep(0.002,0.030,abs(intact - 0.010))) * worn;
  float film = mix(1.0,smoothstep(-0.013-edgeAA,0.013+edgeAA,intact),worn);
  float nx = clamp(b.x/b.halfWidth,-1.0,1.0);
  float relief = 0.036*(1.0 - nx*nx) + 0.006*earlyWood
               + film*(0.009 + 0.0065*bristles + 0.0016*stipple - 0.002*split + 0.004*lip)
               - 0.0025*(1.0-film)*(ridge + ring);
  vec2 slope = vec2(dFdx(relief), -dFdy(relief)) / max(fwidth(y),0.0001);
  vec3 normal = normalize(vec3(-slope,1.0));
  vec3 sun = normalize(vec3(-0.67,-0.47,0.77));
  float reliefLight = dot(normal,sun) - sun.z;
  color += reliefLight * vec3(0.32,0.27,0.19);
  color += lip*pigment*vec3(0.04,0.032,0.012);

  // A few boards split down from the cut. The tapered check extends through
  // both the exposed fibres and the painted face below.
  float checkLength = 0.25 + 1.08*hash(vec2(seed,23));
  float checkT = clamp(b.top / checkLength,0.0,1.0);
  float checkX = b.x - 0.30*sin(seed*1.3)*b.halfWidth
               + 0.013*sin(y*5.2 + seed) + 0.008*noise(vec2(y*13.0,seed));
  float checkWidth = 0.009*(1.0-checkT)*(1.0-checkT);
  float checkMask = (1.0 - smoothstep(0.0,checkWidth + aa,abs(checkX))) * (1.0-checkT)
                  * smoothstep(0.32,0.69,hash(vec2(seed,17))) * (0.3+0.7*uWear);
  color *= 1.0 - 0.56*checkMask;

  // Broad planed face, sunlit left bevel and the darker side of the picket.
  color += vec3(0.044,0.031,0.010) * (0.45 - nx*0.5) + 0.012*sin(seed + y*0.64);
  float bevel = 1.0 - smoothstep(0.002, 0.027 + 0.015*earlyWood, b.side);
  color *= 1.0 - bevel * step(0.0,b.x) * 0.31;
  color += vec3(0.15,0.13,0.081) * bevel * step(b.x,0.0);
  color += vec3(0.065,0.045,0.019) * (1.0 - smoothstep(0.0,0.016,b.top));

  vec2 nail = wood - vec2(0.15*sin(seed*3.0), nailY + 0.045*sin(seed));
  float nailSize = 0.031 + 0.007*sin(seed);
  float d = length(nail) - nailSize;
  float rust = exp(-abs(nail.x)*49.0) * (1.0 - smoothstep(0.02,0.25,nail.y)) * step(0.0,nail.y);
  color *= 1.0 - 0.16*rust*uWear;
  float nailLight = clamp(0.48 - dot(nail, normalize(vec2(0.6,1.0))) / (1.7*nailSize), 0.0, 1.0);
  vec3 metal = mix(vec3(0.27,0.201,0.139), vec3(0.97,0.827,0.546), nailLight);
  float scratched = smoothstep(0.74,0.92,hash(vec2(seed,nailY)) + 0.3*(uWear-0.5));
  color *= 1.0 - mix(0.04,0.29,scratched)*(1.0 - smoothstep(nailSize,nailSize+0.015,length(nail-vec2(0.009,0.014))));
  vec3 nailColor = mix(color*(0.97+0.043*nailLight), metal, scratched);
  return mix(color, nailColor, 1.0 - smoothstep(-aa,aa,d));
}

void main() {
  vec2 p = vec2((vUv.x - 0.5)*uSpan.x + 0.35, (1.0-vUv.y)*uSpan.y);
  float aa = max(0.001, fwidth(p.x)*0.68);
  Picket b = picketAt(p);
  Picket rear = picketAt(p - vec2(0.020,-0.032));
  float edge = signedEdge(b);
  float firstRail = uSpan.y * 0.39;
  float secondRail = uSpan.y * 0.83;
  float railY = abs(p.y-firstRail) < abs(p.y-secondRail) ? firstRail : secondRail;
  float railEdge = 0.19 - abs(p.y - railY);
  float haze = 0.48 + 0.22*sin(p.x*0.49 + p.y*0.34) + 0.26*noise(p*0.27);
  vec3 garden = mix(vec3(0.306,0.354,0.231), vec3(0.478,0.516,0.329),haze);
  float railGrain = noise(p*vec2(0.69,30.0));
  vec3 rail = mix(vec3(0.252,0.208,0.14),vec3(0.515,0.395,0.235),railGrain);
  rail += 0.095*(1.0-smoothstep(0.0,0.032,railEdge))*step(p.y,railY);
  float castEdge = signedEdge(picketAt(p - vec2(0.12,0.069)));
  rail *= 1.0 - 0.37*smoothstep(-0.022,0.022,castEdge);
  rail = shaded(rail, leafShadow(p - vec2(0.10,0.065)));
  vec3 color = mix(garden, rail, smoothstep(-aa,aa,railEdge));
  float shadow = leafShadow(p);
  color = mix(color,shaded(exposedFace(b,rear,p.y,aa),shadow),smoothstep(-aa,aa,signedEdge(rear)));
  vec3 front = boardColor(b, p.y, railY, aa);
  front = shaded(front,shadow);
  color = mix(color, front, smoothstep(-aa,aa,edge));
  gl_FragColor = vec4(color,1.0);
}
`;function u(){let t=document.createElement(`canvas`);t.width=1024,t.height=512;let n=t.getContext(`2d`,{willReadFrequently:!0}),r=0;function i(e,t,i,a,o,s){n.save(),n.translate(e,t);let c=e*.031+t*.019;n.rotate(i+.058*Math.sin(r+c)),n.beginPath(),n.moveTo(0,0),n.bezierCurveTo(a*.3,-o,a*.67,-o+s,a,s),n.bezierCurveTo(a*.63,o*.55+s,a*.36,o,0,0),n.fill(),n.restore()}function s(e,t,r,a,o,s,c,l,u){let d=o-e,f=s-t,p=Math.hypot(d,f),m=-f/p*l*.033,h=d/p*l*.033;n.beginPath(),n.moveTo(e+m,t+h),n.quadraticCurveTo(r+m,a+h,o,s),n.quadraticCurveTo(r-m,a-h,e-m,t-h),n.fill();for(let n=0;n<c;n++){let d=(n+1)/(c+1),f=1-d,p=f*f*e+2*f*d*r+d*d*o,m=f*f*t+2*f*d*a+d*d*s,h=Math.atan2(f*(a-t)+d*(s-a),f*(r-e)+d*(o-r)),g=n%2?-1:1,_=Math.sin(n*2.7+u),v=l*(1.09-.29*d+.15*_);i(p,m,h+g*(.74+.25*_),v,v*(.17+.045*_),g*v*.13)}i(o,s,Math.atan2(s-a,o-r)+.15,l*.62,l*.12,-3)}function c(){n.fillStyle=`#000`,n.fillRect(0,0,t.width,t.height),n.fillStyle=`#fff`,n.beginPath(),n.moveTo(-26,76),n.bezierCurveTo(195,91,379,289,655,290),n.bezierCurveTo(742,296,791,317,850,351),n.bezierCurveTo(775,312,730,303,654,298),n.bezierCurveTo(370,302,196,110,-26,100),n.fill(),s(30,101,114,171,146,278,5,85,1),s(100,124,167,63,225,47,4,72,3),s(209,171,308,221,337,324,4,94,5),s(318,223,391,177,461,182,4,79,8),s(426,264,496,349,584,378,5,77,2),s(565,289,653,272,694,211,4,70,4),s(692,299,748,343,766,404,3,60,6),s(775,314,852,319,915,360,4,63,9)}let l=document.createElement(`canvas`);l.width=t.width,l.height=t.height;function u(e,n,r,i){e.clearRect(0,0,t.width,t.height),e.globalCompositeOperation=`lighter`,[1,4,6,4,1].forEach((t,a)=>{e.globalAlpha=t/16,e.drawImage(n,r*(a-2),i*(a-2))}),e.globalAlpha=1,e.globalCompositeOperation=`source-over`}let d=new Uint8Array(t.width*t.height*4);for(let e=0;e<4;e++){r=e*Math.PI/2,c(),u(l.getContext(`2d`),t,3.2,0),u(n,l,0,3.2);let i=n.getImageData(0,0,t.width,t.height).data;for(let t=0;t<i.length;t+=4)d[t+e]=i[t]}let f=new a(d,t.width,t.height);return f.generateMipmaps=!0,f.minFilter=e,f.magFilter=o,f.needsUpdate=!0,f}function d({width:e,height:a}){let o=u(),d={uSpan:{value:new i},uTime:{value:0},uWear:{value:.62},uShadow:{value:.74},uLeaves:{value:o}},f=new c,p=new r,m=new t(new n(2,2),new s({uniforms:d,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy, 0.0, 1.0);
      }
    `,fragmentShader:l,depthTest:!1,depthWrite:!1}));m.frustumCulled=!1,f.add(m);function h(e,t){let n=e/t,r=Math.max(4.75,Math.min(6.7,8.65/n),4.65/n);d.uSpan.value.set(r*n,r)}h(e,a);let g=1,_;return{setSize:h,controlDefs:[{label:`Wind speed`,type:`range`,min:0,max:2,step:.05,value:g,on:e=>{g=e}},{label:`Paint wear`,type:`range`,min:0,max:1,step:.01,value:d.uWear.value,on:e=>{d.uWear.value=e}},{label:`Leaf shadow`,type:`range`,min:0,max:1,step:.01,value:d.uShadow.value,on:e=>{d.uShadow.value=e}}],render(e,t){d.uTime.value+=(_===void 0?t:Math.min(t-_,.1))*g,_=t,e.render(f,p)},dispose(){m.geometry.dispose(),m.material.dispose(),o.dispose()}}}export{d as t};