import"./section-access-CzX6gOax.js";import"./nav-Blfo-pOx.js";import{a as e,d as t,f as n,i as r,p as i}from"./analytics-BW96LpY4.js";import{B as a,Dt as o,H as s,M as c,N as l,Ot as u,Q as d,S as f,U as p,X as m,c as h,dt as g,et as _,ft as v,n as y,nt as b,s as x,w as S}from"./three.module-CgB8PgLo.js";import{t as C}from"./OrbitControls-8GHwfl4_.js";import{t as w}from"./lil-gui.esm-BsdZdNnU.js";var{cos:T,sin:E,exp:D,sqrt:O,PI:k}=Math,{clamp:A,lerp:j}=a,M=2*k,N=e=>D(-e*e),P=e=>e*e*(3-2*e),F=6,I=6,L=12,R=0,z=1,B=2,V=3,H=4,U=5,W=[.32,.56,.26,.32,.58,.32],G=e=>e===V||e===U,ee=[[1,.76,.51],[1,.46,.39],[.95,.36,.83],[.52,.3,1],[.21,.43,1],[.17,.73,1],[.49,.84,1],[.96,.79,1]];function te(e){let t=191235,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),r=()=>(n()+n()+n()+n()-2)*1.71;return Array.from({length:e},(e,t)=>{let i=n(),a=n(),o=t%8==0,s=t%2*k+(t%7==0?k*.5:0),c=(.005+i**.808)*(.95+.072*r()),l=r()*(.11+.056*c)+.046*E(i*37),u=s+6.53*c**.6-.9+(o?n()*M:l+(a<.23?.46:-.06))+(a-.5)*6.24*N(c/.12),d=r()*(o?.107:.019+.018*N(c*5)+.034*c),f=20*k*a,p=i<.085;return{orbitRadius:p?.14*(i/.085)**.72:(1.5+.8*E(.3*f))/2.45,orbitHeight:p?0:-E(.5*f)*(.6+.5*T(.2*f))/2.45,orbitAngle:1.3*f,nucleus:p,radius:c,angle:u,height:d+.018*E(3*u+c*5),u:i,phase:a*M,scatter:r(),seed:n()*M,spread:r(),light:.12+.92*n()**2,flare:n(),latitude:n()*2-1,variation:r(),core:N(c/.233),x:0,y:0,vx:0,vy:0,heat:0}})}function ne(e,t,n,r,i){let{u:a,seed:o,scatter:s,spread:c,phase:l,latitude:u}=n;if(n.nucleus&&(t===R||G(t))){let t=n.orbitRadius,a=n.orbitAngle+i+(.26-.38*t)*E(.54*r),o=t*O(1-u*u);return e.set(o*T(a),u*t,o*E(a))}switch(t){case R:{let t=n.orbitRadius,a=n.orbitAngle+i+(.26-.38*t)*E(.54*r),u=n.flare<.12?.06:.021,d=o+.47*r;return e.set(t*T(a)+u*s+.017*E(d),n.orbitHeight+u*c+.022*E(d+l),t*E(a)+u*n.variation+.017*T(d))}case z:{let t=n.angle+i+.045*E(r*.4+a*5)+.24*E(.37*r-2*n.radius)+.34*E(r*.54)*N(n.radius/.36);return e.set(n.radius*T(t),n.height+.015*E(o+r*.56),n.radius*E(t))}case B:{let t=l+i+.14*E(4*u+r*.5),o=(.593+.021*s+.023*T(2*t+u*5+r*.38))*(n.flare<.19?.32+.65*a:1),c=o*O(1-u*u);return e.set(T(t)*c,u*o,E(t)*c)}case V:{let t=T(k*(a-.085)/.915),u=l+1.41*i+.03*E(6*l+.5*r),d=4*u+.28*r,f=.61+.322*T(3*u)+.128*t*T(d-.26)+.022*E(6*u+.67*r),p=2*u-k/2+.157*E(.46*r-.5)+.055*t*E(d),m=o<1.15?.073:.014+.006*(1+E(7*u+r)),h=1.057*f*T(p),g=.659*f*E(p),_=.417*E(3*u)+.15*t*E(d),v=.24*E(.37*r-.48);return e.set(h*T(v)-_*E(v)+m*s,g-.27*_+.069+m*c,_*T(v)+h*E(v)+m*n.variation)}case H:{let t=l+i,n=.185+.044*s,a=o+3*t+r*.44,c=.615+n*T(a)+.062*T(3*t+.26*r);return e.set(c*T(t),.205*E(2*t+r*.24)+n*E(a),c*E(t))}case U:{let t=2*(a-.085)/.915-1,i=5*l+.88*t+.38*E(.4*r),u=l-.187*E(i)+.7*E(4*t+.37*r)+.42*r,d=O(1-t*t),f=(.52-.383*D(-19*t*t)+.083*T(i)+.041*E(2*u+.42*r))*d,p=o<1.17?.069:.009,m=f*T(u)+.209*E(4.44*t-.38*r)-.095*t,h=.85*f*E(u)-.233*E(4*t-.17*r),g=.438*E(.35*r-.27),_=1.04*t+.107*T(2*u)*d;return e.set(_*T(g)-h*E(g)+p*s,m+p*c,_*E(g)+h*T(g)+p*n.variation)}}}function K(){let e=new v({uniforms:{uPower:{value:1},uCore:{value:new u}},transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:209,blendDst:201,vertexShader:`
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
    `}),t=new p(new d(3.26,2.34),e);return t.renderOrder=1,t}function q(e){let t=new h;for(let n of[`position`,`color`]){let r=new x(new Float32Array(e.length*3),3);t.setAttribute(n,r.setUsage(f))}t.setAttribute(`flare`,new S(e.map(e=>e.flare),1));let n=new _(t,new v({uniforms:{uSize:{value:1},uLight:{value:1},uGlow:{value:1},uDistance:{value:1},uSaturation:{value:1.075},uTrailingView:{value:new s},uSpriteScale:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`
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
    `}));return n.frustumCulled=!1,n}function J({mobile:e}){let t=e?10800:16400,n=te(Math.round(t*1.1)),r=q(n),i=K();r.add(i);let{position:a,color:s}=r.geometry.attributes,c=r.material.uniforms,l={auto:!0,speed:1,brightness:1,glow:1,force:1,background:1,trail:.105,particleTrail:.035},d=new b,f=new o,p=new o,m=new u,h=new u,g=[],_=0,v=0,y=0;function x(e,t){g.push({x:e,y:t,age:0,power:1}),g.length>3&&g.shift()}function S(o,u,b,x,S,C){x||(v+=b,l.auto&&(_+=b*l.speed));let w=Math.floor(_/L),k=w%W.length,M=(k+1)%W.length,B=A((_%L-F)/I,0,1),V=P(B),H=B*(1-B)*4,U=k===R?1-V:M===R?V:0,te=k===z?1-V:M===z?V:0,K=G(k),q=G(M),J=K?1-V:q?V:0,Y=v-(w+ +!K)*L,X=K?Y:v,Z=q?Y:v,re=X*.143,ie=Z*.143,ae=v*.143,Q=x?1:1-D(-20*b);u.active&&y<.01&&f.set(u.x,u.y);let oe=(u.x-f.x)*Q,se=(u.y-f.y)*Q;f.x+=oe,f.y+=se,p.x=j(p.x,A(oe/b,-6,6),Q),p.y=j(p.y,A(se/b,-6,6),Q),y=x?0:j(y,+!!u.active,1-D(-8*b));let ce=y*l.force,le=j(W[k],W[M],V)+.069*j(E(.31*v),E(.31*Y),J)-.088*A(f.y,-1,1)*y,ue=-.24+.21*(U+J)+.055*j(E(.27*v),E(.27*Y),J)+.028*A(f.x,-1,1)*y,de=T(le),fe=E(le),pe=T(ue),me=E(ue),$=o.matrixWorldInverse.elements,he=o.position.length();for(let e=g.length-1;e>=0;e--){let t=g[e];t.age+=b,t.power=D(-t.age*2.46)*l.force,(x||t.age>1.3)&&g.splice(e,1)}let ge=.68*(U+J)+te,_e=r.geometry.drawRange.count,ve=J>0?n.length:t;r.geometry.setDrawRange(0,ve);let ye=0,be=0,xe=0,Se=0;for(let e=0;e<ve;e++){let r=n[e];(x||e>=_e)&&(r.x=r.y=r.vx=r.vy=r.heat=0),ne(m,k,r,X,re),B>0&&ne(h,M,r,Z,ie);let i=J>0?(K?m:h).length():0;if(B>0){let e=r.angle+ae,t=P(A(B+H*(.08*(.5-r.u)+.044*E(e)+.03*r.latitude),0,1)),n=4*t*(1-t);m.lerp(h,t),m.x+=.112*n*E(e+r.latitude),m.y+=.082*n*T(e+r.latitude),m.z+=.1*n*E(r.seed+v*.24)}let o=m.y*de+m.z*fe,c=m.x*pe-o*me,l=-m.x*me-o*pe,u=m.z*de-m.y*fe,d=$[2]*c+$[6]*l+$[10]*u,_=he/(he-d),y=($[0]*c+$[4]*l+$[8]*u)*_,S=($[1]*c+$[5]*l+$[9]*u)*_,C=0,w=0,F=0,I=0,L=f.x-y-r.x,R=f.y-S-r.y,z=L*L+R*R;if(ce>.001&&z<.52*.52){let e=O(z)+1e-5;F=ce*P(1-e/.52)*(.72+.26*r.latitude)*(.96+.15*d);let t=(e-.102*(1+.46*E(r.seed)))*37,n=4.97*(.91+.29*T(r.seed));C=F*((L*t+R*n)/e+p.x*6.9),w=F*((R*t-L*n)/e+p.y*6.9),I=.37*F}for(let e=0;e<g.length;e++){let t=g[e],n=y-t.x,i=S-t.y,a=O(n*n+i*i)+1e-5,o=t.power*N((a-2.1*t.age)/.17),s=o*(34+13*r.latitude)/a;C+=n*s,w+=i*s,I+=o*.67}let V=21*(1-Math.min(.88*F,.91)),W=D(-b*(6.09-F));r.vx=(r.vx+(C-V*r.x)*b)*W,r.vy=(r.vy+(w-V*r.y)*b)*W,r.x+=r.vx*b,r.y+=r.vy*b,r.heat=j(r.heat,I,Math.min(1,b*9));let G=r.x/_,q=r.y/_;if(a.setXYZ(e,c+$[0]*G+$[1]*q,l+$[4]*G+$[5]*q,u+$[8]*G+$[9]*q),ge&&e<t&&r.radius<.074){let e=y+r.x,t=S+r.y;ye+=e,be+=t,xe+=e*e+t*t,Se++}let Q=.568+.125*E(r.angle+.5)-.584*r.core*te+.074*E(v*.31+3*m.x),oe=.125+.53*r.orbitRadius+.045*E(r.orbitAngle+v*.23),se=J>0?.125+.53*i+.045*E(r.phase+Y*.23):0,le=7*A(j(Q,oe,U)+J*(se-Q)+.081*r.variation+.143*d+.064*r.latitude,0,1),ue=Math.min(6,Math.floor(le)),ve=ee[ue],Ce=ee[ue+1],we=.62*r.flare**7+.21*r.heat,Te=.87+.13*E(v*(1.12+.86*r.u)+r.seed),Ee=.17*U*r.orbitRadius+.17*J*i,De=(.84+.4*d+.24*r.heat+Ee)*Te*(.87+.28*r.latitude)*(r.light+.19*r.flare+.23*r.core*te)*(e<t?1:J);for(let t=0;t<3;t++)s.array[e*3+t]=j(j(ve[t],Ce[t],le-ue),1,we)*De}let Ce=i.material.uniforms.uCore.value;if(Se){ye/=Se,be/=Se;let e=Math.max(0,xe/Se-ye*ye-be*be);Ce.set(ye,be,ge*D(-47*e))}else Ce.set(0,0,0);i.visible=l.glow>0,i.material.uniforms.uPower.value=l.brightness*l.glow,a.needsUpdate=s.needsUpdate=!0;let we=x?0:l.particleTrail;d.slerp(o.quaternion,b/(b+we)),c.uTrailingView.value.makeRotationFromQuaternion(d).transpose();let Te=A(S/205,.73,1.8);c.uDistance.value=he,c.uSpriteScale.value=S/Te,c.uSize.value=C*Te,c.uSaturation.value=j(1.075,1.12,J),c.uGlow.value=l.glow,c.uLight.value=l.brightness*(e?1.24:1.07)*(1-.15*H)}return{points:r,params:l,update:S,burst:x}}function Y(){let e=8200,t=new Float32Array(e*3),n=new Float32Array(e);for(let r=0;r<e;r++){let e=2.4+19*Math.random()**.62,i=Math.random()*2-1,a=e*Math.sqrt(1-i*i),o=Math.random()*Math.PI*2;t.set([a*Math.cos(o),e*i,a*Math.sin(o)],r*3),n[r]=Math.random()}let r=new d(1,1),i=new l;i.setIndex(r.index),i.setAttribute(`position`,r.attributes.position),i.setAttribute(`center`,new c(t,3)),i.setAttribute(`seed`,new c(n,1)),i.instanceCount=e;let a={uPrevious:{value:new s},uSize:{value:new o},uTime:{value:0},uBrightness:{value:1}},u=new p(i,new v({uniforms:a,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`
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
    `}));u.frustumCulled=!1,u.renderOrder=-1;let f=new s,m=!0;function h(t,n,r){a.uSize.value.set(t,n),i.instanceCount=Math.min(e,Math.round(8200*(r/280)**2)),m=!0}function g(e,t,n,r,i){u.rotation.y=t*.025,u.rotation.x=.18*Math.sin(t*.065),u.updateMatrixWorld(),f.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(u.matrixWorld);let o=a.uPrevious.value;if(m||!i)o.copy(f);else{let e=1-Math.exp(-n/i);for(let t=0;t<16;t++)o.elements[t]+=(f.elements[t]-o.elements[t])*e}m=!1,a.uBrightness.value=r,a.uTime.value=t}return{mesh:u,resize:h,update:g}}var X=document.getElementById(`home-galaxy`),Z=document.querySelector(`.home-heading`),re=X.getContext(`webgl2`,{alpha:!1,antialias:!1});re?ie():(t?.(`webgl_unavailable`),X.classList.add(`still`),Z.after(X));function ie(){let t=new y({canvas:X,context:re});t.setClearColor(263438);let s=new g,c=matchMedia(`(prefers-reduced-motion: reduce)`);i(X,()=>!c.matches);let l=matchMedia(`(max-width: 700px), (pointer: coarse)`).matches,u=J({mobile:l}),d=Y(),{params:f}=u;s.add(d.mesh,u.points);let p=7.46,h=new m(35,1,.1,60);h.position.z=p;let _=new C(h,X);_.enablePan=!1,_.minDistance=p*.66,_.maxDistance=p*1.45,_.dampingFactor=.09,_.rotateSpeed=.62,_.zoomSpeed=.64;let v=new b;_.addEventListener(`start`,()=>v.copy(h.quaternion)),_.addEventListener(`end`,()=>{v.angleTo(h.quaternion)>.002&&e(`galaxy_rotated`)});let x=document.getElementById(`overlay-btn-group`),S=!0,T,E,D,O=!0,k=()=>{O=!0};_.addEventListener(`change`,k),c.addEventListener(`change`,k),X.addEventListener(`webglcontextrestored`,k);function A(){S=!1;let e=innerWidth,n=innerHeight;D=Math.min(devicePixelRatio,l?1.6:2,Math.sqrt(32e5/(e*n))),t.setDrawingBufferSize(e,n,D);let r=Z.offsetTop+Z.offsetHeight,i=Math.max(1,x.offsetTop-r);T=r+i/2,E=Math.min(.367*e,.361*n,.65*i),h.fov=a.radToDeg(2*Math.atan(n/(2*E*p))),h.setViewOffset(e,n,0,n/2-T,e,n),d.resize(e,n,E),k()}let j=()=>{S=!0};window.addEventListener(`resize`,j);let M=new ResizeObserver(j);M.observe(Z.parentElement),M.observe(Z),M.observe(x);let N={active:!1,x:0,y:0},P=new o,F=null,I=()=>E*p/h.position.length();function L(e){N.x=(P.x-innerWidth/2)/e,N.y=(T-P.y)/e}function R(e){e.isPrimary&&(P.set(e.clientX,e.clientY),F&&Math.hypot(e.clientX-F.x,e.clientY-F.y)>6&&(F=null),N.active=e.buttons===0&&e.pointerType!==`touch`)}function z(){F=null,N.active=!1}X.addEventListener(`pointerdown`,e=>{z(),!(!e.isPrimary||e.button!==0)&&(F={x:e.clientX,y:e.clientY})}),X.addEventListener(`pointermove`,R),X.addEventListener(`pointerup`,t=>{R(t),F&&t.isPrimary&&!c.matches&&E&&(L(I()),u.burst(N.x,N.y),e(`galaxy_burst`)),F=null}),X.addEventListener(`pointerleave`,z),X.addEventListener(`pointercancel`,z),window.addEventListener(`blur`,z);let B=0,V=0;function H(e){if(requestAnimationFrame(H),document.hidden||!innerHeight||!innerWidth)return;S&&A();let r=a.clamp((e-B)/1e3,.001,.05);if(B=e,c.matches||(V+=r),_.enableDamping=!c.matches,_.update(r),c.matches&&!O)return;O=!1,h.updateMatrixWorld();let i=I();N.active&&L(i),u.update(h,N,r,c.matches,i,D),d.update(h,V,r,f.background,c.matches?0:f.trail),t.render(s,h),n?.()}requestAnimationFrame(H);let U=new w({title:`Pocket Galaxy`});U.add(f,`auto`).name(`Morph shapes`),U.add(f,`speed`,.25,2,.05).name(`Morph speed`),U.add(f,`brightness`,.2,2,.05).name(`Galaxy brightness`),U.add(f,`glow`,0,2,.05).name(`Galaxy glow`),U.add(f,`particleTrail`,0,.1,.005).name(`Particle trails (s)`),U.add(f,`force`,0,1.8,.05).name(`Pointer force`),U.add(f,`background`,0,2,.05).name(`Background stars`),U.add(f,`trail`,0,.25,.005).name(`Star trails (s)`),U.onChange(()=>{k(),r()}),U.onFinishChange(({controller:t})=>e(`settings_changed`,t._name)),U.hide(),document.addEventListener(`keydown`,t=>{t.code===`KeyG`&&!t.repeat&&!t.metaKey&&!t.ctrlKey&&!t.altKey&&(U.show(U.domElement.style.display===`none`),U.domElement.style.display!==`none`&&e(`settings_opened`))})}