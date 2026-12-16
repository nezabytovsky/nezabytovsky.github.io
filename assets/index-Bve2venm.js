import"./section-access-CzX6gOax.js";import{i as e}from"./nav-l5xRGj8v.js";import{n as t,r as n}from"./analytics-performance-De4XWtSq.js";import{B as r,Dt as i,H as a,M as o,N as s,Ot as c,Q as l,S as u,U as d,X as f,c as p,dt as m,et as h,ft as g,n as _,nt as v,s as y,w as b}from"./three.module-CgB8PgLo.js";import{t as x}from"./OrbitControls-8GHwfl4_.js";import{t as S}from"./lil-gui.esm-BsdZdNnU.js";var{cos:C,sin:w,exp:T,sqrt:E,PI:D}=Math,{clamp:O,lerp:k}=r,A=2*D,j=e=>T(-e*e),M=e=>e*e*(3-2*e),N=6,P=6,F=12,I=0,L=1,R=2,z=3,B=4,V=5,H=[.32,.56,.26,.32,.58,.32],U=e=>e===z||e===V,ee=[[1,.76,.51],[1,.46,.39],[.95,.36,.83],[.52,.3,1],[.21,.43,1],[.17,.73,1],[.49,.84,1],[.96,.79,1]];function te(e){let t=191235,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),r=()=>(n()+n()+n()+n()-2)*1.71;return Array.from({length:e},(e,t)=>{let i=n(),a=n(),o=t%8==0,s=t%2*D+(t%7==0?D*.5:0),c=(.005+i**.808)*(.95+.072*r()),l=r()*(.11+.056*c)+.046*w(i*37),u=s+6.53*c**.6-.9+(o?n()*A:l+(a<.23?.46:-.06))+(a-.5)*6.24*j(c/.12),d=r()*(o?.107:.019+.018*j(c*5)+.034*c),f=20*D*a,p=i<.085;return{orbitRadius:p?.14*(i/.085)**.72:(1.5+.8*w(.3*f))/2.45,orbitHeight:p?0:-w(.5*f)*(.6+.5*C(.2*f))/2.45,orbitAngle:1.3*f,nucleus:p,radius:c,angle:u,height:d+.018*w(3*u+c*5),u:i,phase:a*A,scatter:r(),seed:n()*A,spread:r(),light:.12+.92*n()**2,flare:n(),latitude:n()*2-1,variation:r(),core:j(c/.233),x:0,y:0,vx:0,vy:0,heat:0}})}function ne(e,t,n,r,i){let{u:a,seed:o,scatter:s,spread:c,phase:l,latitude:u}=n;if(n.nucleus&&(t===I||U(t))){let t=n.orbitRadius,a=n.orbitAngle+i+(.26-.38*t)*w(.54*r),o=t*E(1-u*u);return e.set(o*C(a),u*t,o*w(a))}switch(t){case I:{let t=n.orbitRadius,a=n.orbitAngle+i+(.26-.38*t)*w(.54*r),u=n.flare<.12?.06:.021,d=o+.47*r;return e.set(t*C(a)+u*s+.017*w(d),n.orbitHeight+u*c+.022*w(d+l),t*w(a)+u*n.variation+.017*C(d))}case L:{let t=n.angle+i+.045*w(r*.4+a*5)+.24*w(.37*r-2*n.radius)+.34*w(r*.54)*j(n.radius/.36);return e.set(n.radius*C(t),n.height+.015*w(o+r*.56),n.radius*w(t))}case R:{let t=l+i+.14*w(4*u+r*.5),o=(.593+.021*s+.023*C(2*t+u*5+r*.38))*(n.flare<.19?.32+.65*a:1),c=o*E(1-u*u);return e.set(C(t)*c,u*o,w(t)*c)}case z:{let t=C(D*(a-.085)/.915),u=l+1.41*i+.03*w(6*l+.5*r),d=4*u+.28*r,f=.61+.322*C(3*u)+.128*t*C(d-.26)+.022*w(6*u+.67*r),p=2*u-D/2+.157*w(.46*r-.5)+.055*t*w(d),m=o<1.15?.073:.014+.006*(1+w(7*u+r)),h=1.057*f*C(p),g=.659*f*w(p),_=.417*w(3*u)+.15*t*w(d),v=.24*w(.37*r-.48);return e.set(h*C(v)-_*w(v)+m*s,g-.27*_+.069+m*c,_*C(v)+h*w(v)+m*n.variation)}case B:{let t=l+i,n=.185+.044*s,a=o+3*t+r*.44,c=.615+n*C(a)+.062*C(3*t+.26*r);return e.set(c*C(t),.205*w(2*t+r*.24)+n*w(a),c*w(t))}case V:{let t=2*(a-.085)/.915-1,i=5*l+.88*t+.38*w(.4*r),u=l-.187*w(i)+.7*w(4*t+.37*r)+.42*r,d=E(1-t*t),f=(.52-.383*T(-19*t*t)+.083*C(i)+.041*w(2*u+.42*r))*d,p=o<1.17?.069:.009,m=f*C(u)+.209*w(4.44*t-.38*r)-.095*t,h=.85*f*w(u)-.233*w(4*t-.17*r),g=.438*w(.35*r-.27),_=1.04*t+.107*C(2*u)*d;return e.set(_*C(g)-h*w(g)+p*s,m+p*c,_*w(g)+h*C(g)+p*n.variation)}}}function W(){let e=new g({uniforms:{uPower:{value:1},uCore:{value:new c}},transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:209,blendDst:201,vertexShader:`
      varying vec2 vOffset;
      void main() {
        vOffset = position.xy;
        vec4 center = modelViewMatrix[3];
        center.xy += vOffset;
        gl_Position = projectionMatrix * center;
      }
    `,fragmentShader:`
      uniform float uPower;
      uniform vec3 uCore;
      varying vec2 vOffset;
      float falloff(vec2 uv) {
        float f = max(0., 1. - length(uv));
        return f * (.55 + .45 * f);
      }
      void main() {
        vec3 haze = vec3(40., 36., 117.) * (.22 / 255.) * falloff(vOffset / vec2(1.63, 1.17));
        vec2 p = vOffset - uCore.xy;
        vec3 warm = vec3(1., .39, .48) * .29 * falloff(p / vec2(.375, .274))
                  + vec3(1., .66, .42) * .33 * falloff(p / vec2(.139, .119));
        gl_FragColor = vec4(uPower * (haze + warm * uCore.z), 1.);
      }
    `}),t=new d(new l(3.26,2.34),e);return t.renderOrder=1,t}function re(e){let t=new p;for(let n of[`position`,`color`]){let r=new y(new Float32Array(e.length*3),3);t.setAttribute(n,r.setUsage(u))}t.setAttribute(`flare`,new b(e.map(e=>e.flare),1));let n=new h(t,new g({uniforms:{uSize:{value:1},uLight:{value:1},uGlow:{value:1},uDistance:{value:1},uSaturation:{value:1.075},uTrailingView:{value:new a},uSpriteScale:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`
      attribute vec3 color;
      attribute float flare;
      uniform float uSize, uDistance, uSpriteScale, uSaturation;
      uniform mat4 uTrailingView;
      varying vec3 vLight;
      varying float vBright, vDiameter;
      varying vec2 vTail;
      void main() {
        vec4 mv = modelViewMatrix * vec4(position, 1.);
        // Project the same world point from the trailing orbit angle. Both
        // views use the same focal distance so zoom and morphing stay sharp.
        vec3 prev = mat3(uTrailingView) * position;
        vec2 delta = prev.xy * (-mv.z / (uDistance - prev.z)) - mv.xy;
        vec2 tail = delta * uSpriteScale;
        tail *= min(1., 10. / max(.001, length(tail)));
        mv.xy += .5 * tail / uSpriteScale;
        vTail = tail * vec2(1., -1.);
        vBright = smoothstep(.90, 1., flare);
        float luma = dot(color, vec3(.2126, .7152, .0722));
        vLight = mix(vec3(luma), color, uSaturation);
        // Only a small subset needs large sprites for the diffuse glow.
        float diameter = flare < .9 ? 5. : (flare < .916 ? 96. : 32.);
        vDiameter = diameter + length(tail);
        gl_PointSize = uSize * vDiameter * (uDistance / -mv.z);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uLight, uGlow;
      varying vec3 vLight;
      varying float vBright, vDiameter;
      varying vec2 vTail;
      void main() {
        vec2 uv = (gl_PointCoord * 2. - 1.) * vDiameter + vTail;
        float d = dot(uv, uv);
        vec3 glow = vec3(0.);
        if (vDiameter > 64.) {
          vec3 tint = vLight * vLight * vec3(.84, .57, 1.16);
          glow = .043 * exp(-.00048 * d) * tint;
          if (d > 1024.) {
            gl_FragColor = vec4(glow * uGlow * uLight, 1.);
            return;
          }
        }
        float core = exp(-mix(.82, .28, vBright) * d);
        float halo = exp(-mix(.18, .035, vBright) * d) * (.115 + .15 * vBright);
        float mist = .06 * step(20., vDiameter) * exp(-.0043 * d);
        // Keep a distinct point at the head of the short, tapered exposure.
        float len2 = dot(vTail, vTail);
        float along = clamp(.5 * dot(uv, vTail) / max(.0001, len2), 0., 1.);
        vec2 offset = uv - 2. * along * vTail;
        float streak = exp(-mix(.55, .22, vBright) * dot(offset, offset));
        float blur = .4 * smoothstep(.05, 6., len2);
        float particle = mix(core, streak * (1. - along) * (1. - .6 * along), blur);
        glow += halo * vLight + mist * vLight * vLight;
        vec3 light = vLight * particle + uGlow * glow;
        gl_FragColor = vec4(light * uLight, 1.);
      }
    `}));return n.frustumCulled=!1,n}function G({mobile:e}){let t=e?10800:16400,n=te(Math.round(t*1.1)),r=re(n),a=W();r.add(a);let{position:o,color:s}=r.geometry.attributes,l=r.material.uniforms,u={auto:!0,speed:1,brightness:1,glow:1,force:1,background:1,trail:.105,particleTrail:.035},d=new v,f=new i,p=new i,m=new c,h=new c,g=[],_=0,y=0,b=0;function x(e,t){g.push({x:e,y:t,age:0,power:1}),g.length>3&&g.shift()}function S(i,c,v,x,S,D){x||(y+=v,u.auto&&(_+=v*u.speed));let A=Math.floor(_/F),R=A%H.length,z=(R+1)%H.length,B=O((_%F-N)/P,0,1),V=M(B),te=B*(1-B)*4,W=R===I?1-V:z===I?V:0,re=R===L?1-V:z===L?V:0,G=U(R),K=U(z),q=G?1-V:K?V:0,J=y-(A+ +!G)*F,ie=G?J:y,ae=K?J:y,oe=ie*.143,se=ae*.143,ce=y*.143,Y=x?1:1-T(-20*v);c.active&&b<.01&&f.set(c.x,c.y);let le=(c.x-f.x)*Y,ue=(c.y-f.y)*Y;f.x+=le,f.y+=ue,p.x=k(p.x,O(le/v,-6,6),Y),p.y=k(p.y,O(ue/v,-6,6),Y),b=x?0:k(b,+!!c.active,1-T(-8*v));let de=b*u.force,fe=k(H[R],H[z],V)+.069*k(w(.31*y),w(.31*J),q)-.088*O(f.y,-1,1)*b,X=-.24+.21*(W+q)+.055*k(w(.27*y),w(.27*J),q)+.028*O(f.x,-1,1)*b,pe=C(fe),me=w(fe),he=C(X),ge=w(X),Z=i.matrixWorldInverse.elements,_e=i.position.length();for(let e=g.length-1;e>=0;e--){let t=g[e];t.age+=v,t.power=T(-t.age*2.46)*u.force,(x||t.age>1.3)&&g.splice(e,1)}let ve=.68*(W+q)+re,ye=r.geometry.drawRange.count,be=q>0?n.length:t;r.geometry.setDrawRange(0,be);let Q=0,$=0,xe=0,Se=0;for(let e=0;e<be;e++){let r=n[e];(x||e>=ye)&&(r.x=r.y=r.vx=r.vy=r.heat=0),ne(m,R,r,ie,oe),B>0&&ne(h,z,r,ae,se);let i=q>0?(G?m:h).length():0;if(B>0){let e=r.angle+ce,t=M(O(B+te*(.08*(.5-r.u)+.044*w(e)+.03*r.latitude),0,1)),n=4*t*(1-t);m.lerp(h,t),m.x+=.112*n*w(e+r.latitude),m.y+=.082*n*C(e+r.latitude),m.z+=.1*n*w(r.seed+y*.24)}let a=m.y*pe+m.z*me,c=m.x*he-a*ge,l=-m.x*ge-a*he,u=m.z*pe-m.y*me,d=Z[2]*c+Z[6]*l+Z[10]*u,_=_e/(_e-d),b=(Z[0]*c+Z[4]*l+Z[8]*u)*_,S=(Z[1]*c+Z[5]*l+Z[9]*u)*_,D=0,A=0,N=0,P=0,F=f.x-b-r.x,I=f.y-S-r.y,L=F*F+I*I;if(de>.001&&L<.52*.52){let e=E(L)+1e-5;N=de*M(1-e/.52)*(.72+.26*r.latitude)*(.96+.15*d);let t=(e-.102*(1+.46*w(r.seed)))*37,n=4.97*(.91+.29*C(r.seed));D=N*((F*t+I*n)/e+p.x*6.9),A=N*((I*t-F*n)/e+p.y*6.9),P=.37*N}for(let e=0;e<g.length;e++){let t=g[e],n=b-t.x,i=S-t.y,a=E(n*n+i*i)+1e-5,o=t.power*j((a-2.1*t.age)/.17),s=o*(34+13*r.latitude)/a;D+=n*s,A+=i*s,P+=o*.67}let V=21*(1-Math.min(.88*N,.91)),H=T(-v*(6.09-N));r.vx=(r.vx+(D-V*r.x)*v)*H,r.vy=(r.vy+(A-V*r.y)*v)*H,r.x+=r.vx*v,r.y+=r.vy*v,r.heat=k(r.heat,P,Math.min(1,v*9));let U=r.x/_,K=r.y/_;if(o.setXYZ(e,c+Z[0]*U+Z[1]*K,l+Z[4]*U+Z[5]*K,u+Z[8]*U+Z[9]*K),ve&&e<t&&r.radius<.074){let e=b+r.x,t=S+r.y;Q+=e,$+=t,xe+=e*e+t*t,Se++}let Y=.568+.125*w(r.angle+.5)-.584*r.core*re+.074*w(y*.31+3*m.x),le=.125+.53*r.orbitRadius+.045*w(r.orbitAngle+y*.23),ue=q>0?.125+.53*i+.045*w(r.phase+J*.23):0,fe=7*O(k(Y,le,W)+q*(ue-Y)+.081*r.variation+.143*d+.064*r.latitude,0,1),X=Math.min(6,Math.floor(fe)),be=ee[X],Ce=ee[X+1],we=.62*r.flare**7+.21*r.heat,Te=.87+.13*w(y*(1.12+.86*r.u)+r.seed),Ee=.17*W*r.orbitRadius+.17*q*i,De=(.84+.4*d+.24*r.heat+Ee)*Te*(.87+.28*r.latitude)*(r.light+.19*r.flare+.23*r.core*re)*(e<t?1:q);for(let t=0;t<3;t++)s.array[e*3+t]=k(k(be[t],Ce[t],fe-X),1,we)*De}let Ce=a.material.uniforms.uCore.value;if(Se){Q/=Se,$/=Se;let e=Math.max(0,xe/Se-Q*Q-$*$);Ce.set(Q,$,ve*T(-47*e))}else Ce.set(0,0,0);a.visible=u.glow>0,a.material.uniforms.uPower.value=u.brightness*u.glow,o.needsUpdate=s.needsUpdate=!0;let we=x?0:u.particleTrail;d.slerp(i.quaternion,v/(v+we)),l.uTrailingView.value.makeRotationFromQuaternion(d).transpose();let Te=O(S/205,.73,1.8);l.uDistance.value=_e,l.uSpriteScale.value=S/Te,l.uSize.value=D*Te,l.uSaturation.value=k(1.075,1.12,q),l.uGlow.value=u.glow,l.uLight.value=u.brightness*(e?1.24:1.07)*(1-.15*te)}return{points:r,params:u,update:S,burst:x}}function K(){let e=8200,t=new Float32Array(e*3),n=new Float32Array(e);for(let r=0;r<e;r++){let e=2.4+19*Math.random()**.62,i=Math.random()*2-1,a=e*Math.sqrt(1-i*i),o=Math.random()*Math.PI*2;t.set([a*Math.cos(o),e*i,a*Math.sin(o)],r*3),n[r]=Math.random()}let r=new l(1,1),c=new s;c.setIndex(r.index),c.setAttribute(`position`,r.attributes.position),c.setAttribute(`center`,new o(t,3)),c.setAttribute(`seed`,new o(n,1)),c.instanceCount=e;let u={uPrevious:{value:new a},uSize:{value:new i},uTime:{value:0},uBrightness:{value:1}},f=new d(c,new g({uniforms:u,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`
      attribute vec3 center;
      attribute float seed;
      uniform mat4 uPrevious;
      uniform vec2 uSize;
      uniform float uTime;
      varying vec2 vOffset;
      varying float vLength, vWidth, vLight;
      void main() {
        vec4 p = vec4(center, 1.);
        vec4 head = projectionMatrix * modelViewMatrix * p;
        vec4 tail = uPrevious * p;
        if (min(head.w, tail.w) < .75) {
          gl_Position = vec4(2., 2., 2., 1.);
          return;
        }
        vec2 travel = .5 * uSize * (head.xy / head.w - tail.xy / tail.w);
        float distancePx = length(travel);
        vec2 axis = distancePx > .001 ? travel / distancePx : vec2(1., 0.);
        vLength = min(distancePx, min(uSize.x, uSize.y) * .17);
        float nearStar = 1. - smoothstep(2., 19., head.w);
        float bright = seed * seed;
        vWidth = .93 + .96 * bright + .92 * nearStar;
        float margin = vWidth * 3.;
        vOffset = vec2(position.x * (vLength + 2. * margin) - .5 * vLength, position.y * 2. * margin);
        vec2 pixel = vOffset.x * axis + vOffset.y * vec2(-axis.y, axis.x);
        head.xy += pixel * 2. * head.w / uSize;
        gl_Position = head;
        vLight = (.34 + .55 * bright + .18 * nearStar) * smoothstep(.75, 2.5, head.w);
        vLight *= 1. - .32 * smoothstep(.52, .9, abs(head.y / head.w));
        vLight *= .87 + .13 * sin(seed * 71. + uTime * (.6 + seed));
      }
    `,fragmentShader:`
      uniform float uBrightness;
      varying vec2 vOffset;
      varying float vLength, vWidth, vLight;
      void main() {
        float along = clamp(-vOffset.x, 0., vLength);
        vec2 delta = (vOffset + vec2(along, 0.)) / vWidth;
        float d2 = dot(delta, delta);
        float profile = exp(-1.85 * d2) + .1 * exp(-.4 * d2);
        float fade = 1. - along / (vLength + .8);
        float glow = mix(1., .68, smoothstep(1., 32., vLength));
        gl_FragColor = vec4(vec3(.82, .88, 1.), vLight * uBrightness * profile * fade * fade * glow);
      }
    `}));f.frustumCulled=!1,f.renderOrder=-1;let p=new a,m=!0;function h(t,n,r){u.uSize.value.set(t,n),c.instanceCount=Math.min(e,Math.round(8200*(r/280)**2)),m=!0}function _(e,t,n,r,i){f.rotation.y=t*.025,f.rotation.x=.18*Math.sin(t*.065),f.updateMatrixWorld(),p.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(f.matrixWorld);let a=u.uPrevious.value;if(m||!i)a.copy(p);else{let e=1-Math.exp(-n/i);for(let t=0;t<16;t++)a.elements[t]+=(p.elements[t]-a.elements[t])*e}m=!1,u.uBrightness.value=r,u.uTime.value=t}return{mesh:f,resize:h,update:_}}var q=document.getElementById(`home-galaxy`),J=document.querySelector(`.home-heading`),ie=q.getContext(`webgl2`,{alpha:!1,antialias:!1});ie?ae():(t?.(`webgl_unavailable`),q.classList.add(`still`),J.after(q));function ae(){let t=new _({canvas:q,context:ie});t.setClearColor(263438);let a=new m,o=matchMedia(`(prefers-reduced-motion: reduce)`),s=matchMedia(`(max-width: 700px), (pointer: coarse)`).matches,c=G({mobile:s}),l=K(),{params:u}=c;a.add(l.mesh,c.points);let d=7.46,p=new f(35,1,.1,60);p.position.z=d;let h=new x(p,q);h.enablePan=!1,h.minDistance=d*.66,h.maxDistance=d*1.45,h.dampingFactor=.09,h.rotateSpeed=.62,h.zoomSpeed=.64;let g=new v;h.addEventListener(`start`,()=>g.copy(p.quaternion)),h.addEventListener(`end`,()=>{g.angleTo(p.quaternion)>.002&&e(`galaxy_rotated`)});let y=document.getElementById(`overlay-btn-group`),b=!0,C,w,T,E=!0,D=()=>{E=!0};h.addEventListener(`change`,D),o.addEventListener(`change`,D),q.addEventListener(`webglcontextrestored`,D);function O(){b=!1;let e=innerWidth,n=innerHeight;T=Math.min(devicePixelRatio,s?1.6:2,Math.sqrt(32e5/(e*n))),t.setDrawingBufferSize(e,n,T);let i=J.offsetTop+J.offsetHeight,a=Math.max(1,y.offsetTop-i);C=i+a/2,w=Math.min(.367*e,.361*n,.65*a),p.fov=r.radToDeg(2*Math.atan(n/(2*w*d))),p.setViewOffset(e,n,0,n/2-C,e,n),l.resize(e,n,w),D()}let k=()=>{b=!0};window.addEventListener(`resize`,k);let A=new ResizeObserver(k);A.observe(J.parentElement),A.observe(J),A.observe(y);let j={active:!1,x:0,y:0},M=new i,N=null,P=()=>w*d/p.position.length();function F(e){j.x=(M.x-innerWidth/2)/e,j.y=(C-M.y)/e}function I(e){e.isPrimary&&(M.set(e.clientX,e.clientY),N&&Math.hypot(e.clientX-N.x,e.clientY-N.y)>6&&(N=null),j.active=e.buttons===0&&e.pointerType!==`touch`)}function L(){N=null,j.active=!1}q.addEventListener(`pointerdown`,e=>{L(),!(!e.isPrimary||e.button!==0)&&(N={x:e.clientX,y:e.clientY})}),q.addEventListener(`pointermove`,I),q.addEventListener(`pointerup`,t=>{I(t),N&&t.isPrimary&&!o.matches&&w&&(F(P()),c.burst(j.x,j.y),e(`galaxy_burst`)),N=null}),q.addEventListener(`pointerleave`,L),q.addEventListener(`pointercancel`,L),window.addEventListener(`blur`,L);let R=0,z=0;function B(e){if(requestAnimationFrame(B),document.hidden||!innerHeight||!innerWidth)return;b&&O();let i=r.clamp((e-R)/1e3,.001,.05);if(R=e,o.matches||(z+=i),h.enableDamping=!o.matches,h.update(i),o.matches&&!E)return;E=!1,p.updateMatrixWorld();let s=P();j.active&&F(s),c.update(p,j,i,o.matches,s,T),l.update(p,z,i,u.background,o.matches?0:u.trail),t.render(a,p),n?.()}requestAnimationFrame(B);let V=new S({title:`Pocket Galaxy`});V.add(u,`auto`).name(`Morph shapes`),V.add(u,`speed`,.25,2,.05).name(`Morph speed`),V.add(u,`brightness`,.2,2,.05).name(`Galaxy brightness`),V.add(u,`glow`,0,2,.05).name(`Galaxy glow`),V.add(u,`particleTrail`,0,.1,.005).name(`Particle trails (s)`),V.add(u,`force`,0,1.8,.05).name(`Pointer force`),V.add(u,`background`,0,2,.05).name(`Background stars`),V.add(u,`trail`,0,.25,.005).name(`Star trails (s)`),V.onChange(()=>{D(),e(`settings_changed`)}),V.hide(),document.addEventListener(`keydown`,t=>{t.code===`KeyG`&&!t.repeat&&!t.metaKey&&!t.ctrlKey&&!t.altKey&&(V.show(V.domElement.style.display===`none`),V.domElement.style.display!==`none`&&e(`settings_opened`))})}