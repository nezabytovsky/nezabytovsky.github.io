import"./section-access-CzX6gOax.js";import"./nav-uEXP8m6O.js";import{B as e,Dt as t,H as n,M as r,N as i,Ot as a,Q as o,S as s,U as c,X as l,c as u,dt as d,et as f,ft as p,n as m,nt as h,s as g,w as _}from"./three.module-CgB8PgLo.js";import{t as v}from"./OrbitControls-8GHwfl4_.js";import{t as y}from"./lil-gui.esm-BsdZdNnU.js";var{cos:b,sin:x,exp:S,sqrt:C,PI:w}=Math,{clamp:T,lerp:E}=e,D=2*w,O=e=>S(-e*e),k=e=>e*e*(3-2*e),A=6,j=6,M=12,N=0,P=1,F=2,I=3,L=4,R=5,z=[.32,.56,.26,.32,.58,.32],B=e=>e===I||e===R,ee=[[1,.76,.51],[1,.46,.39],[.95,.36,.83],[.52,.3,1],[.21,.43,1],[.17,.73,1],[.49,.84,1],[.96,.79,1]];function V(e){let t=191235,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),r=()=>(n()+n()+n()+n()-2)*1.71;return Array.from({length:e},(e,t)=>{let i=n(),a=n(),o=t%8==0,s=t%2*w+(t%7==0?w*.5:0),c=(.005+i**.808)*(.95+.072*r()),l=r()*(.11+.056*c)+.046*x(i*37),u=s+6.53*c**.6-.9+(o?n()*D:l+(a<.23?.46:-.06))+(a-.5)*6.24*O(c/.12),d=r()*(o?.107:.019+.018*O(c*5)+.034*c),f=20*w*a,p=i<.085;return{orbitRadius:p?.14*(i/.085)**.72:(1.5+.8*x(.3*f))/2.45,orbitHeight:p?0:-x(.5*f)*(.6+.5*b(.2*f))/2.45,orbitAngle:1.3*f,nucleus:p,radius:c,angle:u,height:d+.018*x(3*u+c*5),u:i,phase:a*D,scatter:r(),seed:n()*D,spread:r(),light:.12+.92*n()**2,flare:n(),latitude:n()*2-1,variation:r(),core:O(c/.233),x:0,y:0,vx:0,vy:0,heat:0}})}function te(e,t,n,r,i){let{u:a,seed:o,scatter:s,spread:c,phase:l,latitude:u}=n;if(n.nucleus&&(t===N||B(t))){let t=n.orbitRadius,a=n.orbitAngle+i+(.26-.38*t)*x(.54*r),o=t*C(1-u*u);return e.set(o*b(a),u*t,o*x(a))}switch(t){case N:{let t=n.orbitRadius,a=n.orbitAngle+i+(.26-.38*t)*x(.54*r),u=n.flare<.12?.06:.021,d=o+.47*r;return e.set(t*b(a)+u*s+.017*x(d),n.orbitHeight+u*c+.022*x(d+l),t*x(a)+u*n.variation+.017*b(d))}case P:{let t=n.angle+i+.045*x(r*.4+a*5)+.24*x(.37*r-2*n.radius)+.34*x(r*.54)*O(n.radius/.36);return e.set(n.radius*b(t),n.height+.015*x(o+r*.56),n.radius*x(t))}case F:{let t=l+i+.14*x(4*u+r*.5),o=(.593+.021*s+.023*b(2*t+u*5+r*.38))*(n.flare<.19?.32+.65*a:1),c=o*C(1-u*u);return e.set(b(t)*c,u*o,x(t)*c)}case I:{let t=b(w*(a-.085)/.915),u=l+1.41*i+.03*x(6*l+.5*r),d=4*u+.28*r,f=.61+.322*b(3*u)+.128*t*b(d-.26)+.022*x(6*u+.67*r),p=2*u-w/2+.157*x(.46*r-.5)+.055*t*x(d),m=o<1.15?.073:.014+.006*(1+x(7*u+r)),h=1.057*f*b(p),g=.659*f*x(p),_=.417*x(3*u)+.15*t*x(d),v=.24*x(.37*r-.48);return e.set(h*b(v)-_*x(v)+m*s,g-.27*_+.069+m*c,_*b(v)+h*x(v)+m*n.variation)}case L:{let t=l+i,n=.185+.044*s,a=o+3*t+r*.44,c=.615+n*b(a)+.062*b(3*t+.26*r);return e.set(c*b(t),.205*x(2*t+r*.24)+n*x(a),c*x(t))}case R:{let t=2*(a-.085)/.915-1,i=5*l+.88*t+.38*x(.4*r),u=l-.187*x(i)+.7*x(4*t+.37*r)+.42*r,d=C(1-t*t),f=(.52-.383*S(-19*t*t)+.083*b(i)+.041*x(2*u+.42*r))*d,p=o<1.17?.069:.009,m=f*b(u)+.209*x(4.44*t-.38*r)-.095*t,h=.85*f*x(u)-.233*x(4*t-.17*r),g=.438*x(.35*r-.27),_=1.04*t+.107*b(2*u)*d;return e.set(_*b(g)-h*x(g)+p*s,m+p*c,_*x(g)+h*b(g)+p*n.variation)}}}function H(){let e=new p({uniforms:{uPower:{value:1},uCore:{value:new a}},transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:209,blendDst:201,vertexShader:`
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
    `}),t=new c(new o(3.26,2.34),e);return t.renderOrder=1,t}function U(e){let t=new u;for(let n of[`position`,`color`]){let r=new g(new Float32Array(e.length*3),3);t.setAttribute(n,r.setUsage(s))}t.setAttribute(`flare`,new _(e.map(e=>e.flare),1));let r=new f(t,new p({uniforms:{uSize:{value:1},uLight:{value:1},uGlow:{value:1},uDistance:{value:1},uSaturation:{value:1.075},uTrailingView:{value:new n},uSpriteScale:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`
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
    `}));return r.frustumCulled=!1,r}function ne({mobile:e}){let n=e?10800:16400,r=V(Math.round(n*1.1)),i=U(r),o=H();i.add(o);let{position:s,color:c}=i.geometry.attributes,l=i.material.uniforms,u={auto:!0,speed:1,brightness:1,glow:1,force:1,background:1,trail:.105,particleTrail:.035},d=new h,f=new t,p=new t,m=new a,g=new a,_=[],v=0,y=0,w=0;function D(e,t){_.push({x:e,y:t,age:0,power:1}),_.length>3&&_.shift()}function F(t,a,h,D,F,I){D||(y+=h,u.auto&&(v+=h*u.speed));let L=Math.floor(v/M),R=L%z.length,V=(R+1)%z.length,H=T((v%M-A)/j,0,1),U=k(H),ne=H*(1-H)*4,W=R===N?1-U:V===N?U:0,G=R===P?1-U:V===P?U:0,K=B(R),q=B(V),J=K?1-U:q?U:0,Y=y-(L+ +!K)*M,re=K?Y:y,ie=q?Y:y,ae=re*.143,oe=ie*.143,se=y*.143,X=D?1:1-S(-20*h);a.active&&w<.01&&f.set(a.x,a.y);let ce=(a.x-f.x)*X,le=(a.y-f.y)*X;f.x+=ce,f.y+=le,p.x=E(p.x,T(ce/h,-6,6),X),p.y=E(p.y,T(le/h,-6,6),X),w=D?0:E(w,+!!a.active,1-S(-8*h));let ue=w*u.force,de=E(z[R],z[V],U)+.069*E(x(.31*y),x(.31*Y),J)-.088*T(f.y,-1,1)*w,Z=-.24+.21*(W+J)+.055*E(x(.27*y),x(.27*Y),J)+.028*T(f.x,-1,1)*w,fe=b(de),pe=x(de),me=b(Z),he=x(Z),Q=t.matrixWorldInverse.elements,ge=t.position.length();for(let e=_.length-1;e>=0;e--){let t=_[e];t.age+=h,t.power=S(-t.age*2.46)*u.force,(D||t.age>1.3)&&_.splice(e,1)}let _e=.68*(W+J)+G,ve=i.geometry.drawRange.count,ye=J>0?r.length:n;i.geometry.setDrawRange(0,ye);let $=0,be=0,xe=0,Se=0;for(let e=0;e<ye;e++){let t=r[e];(D||e>=ve)&&(t.x=t.y=t.vx=t.vy=t.heat=0),te(m,R,t,re,ae),H>0&&te(g,V,t,ie,oe);let i=J>0?(K?m:g).length():0;if(H>0){let e=t.angle+se,n=k(T(H+ne*(.08*(.5-t.u)+.044*x(e)+.03*t.latitude),0,1)),r=4*n*(1-n);m.lerp(g,n),m.x+=.112*r*x(e+t.latitude),m.y+=.082*r*b(e+t.latitude),m.z+=.1*r*x(t.seed+y*.24)}let a=m.y*fe+m.z*pe,o=m.x*me-a*he,l=-m.x*he-a*me,u=m.z*fe-m.y*pe,d=Q[2]*o+Q[6]*l+Q[10]*u,v=ge/(ge-d),w=(Q[0]*o+Q[4]*l+Q[8]*u)*v,A=(Q[1]*o+Q[5]*l+Q[9]*u)*v,j=0,M=0,N=0,P=0,F=f.x-w-t.x,I=f.y-A-t.y,L=F*F+I*I;if(ue>.001&&L<.52*.52){let e=C(L)+1e-5;N=ue*k(1-e/.52)*(.72+.26*t.latitude)*(.96+.15*d);let n=(e-.102*(1+.46*x(t.seed)))*37,r=4.97*(.91+.29*b(t.seed));j=N*((F*n+I*r)/e+p.x*6.9),M=N*((I*n-F*r)/e+p.y*6.9),P=.37*N}for(let e=0;e<_.length;e++){let n=_[e],r=w-n.x,i=A-n.y,a=C(r*r+i*i)+1e-5,o=n.power*O((a-2.1*n.age)/.17),s=o*(34+13*t.latitude)/a;j+=r*s,M+=i*s,P+=o*.67}let z=21*(1-Math.min(.88*N,.91)),B=S(-h*(6.09-N));t.vx=(t.vx+(j-z*t.x)*h)*B,t.vy=(t.vy+(M-z*t.y)*h)*B,t.x+=t.vx*h,t.y+=t.vy*h,t.heat=E(t.heat,P,Math.min(1,h*9));let U=t.x/v,q=t.y/v;if(s.setXYZ(e,o+Q[0]*U+Q[1]*q,l+Q[4]*U+Q[5]*q,u+Q[8]*U+Q[9]*q),_e&&e<n&&t.radius<.074){let e=w+t.x,n=A+t.y;$+=e,be+=n,xe+=e*e+n*n,Se++}let X=.568+.125*x(t.angle+.5)-.584*t.core*G+.074*x(y*.31+3*m.x),ce=.125+.53*t.orbitRadius+.045*x(t.orbitAngle+y*.23),le=J>0?.125+.53*i+.045*x(t.phase+Y*.23):0,de=7*T(E(X,ce,W)+J*(le-X)+.081*t.variation+.143*d+.064*t.latitude,0,1),Z=Math.min(6,Math.floor(de)),ye=ee[Z],Ce=ee[Z+1],we=.62*t.flare**7+.21*t.heat,Te=.87+.13*x(y*(1.12+.86*t.u)+t.seed),Ee=.17*W*t.orbitRadius+.17*J*i,De=(.84+.4*d+.24*t.heat+Ee)*Te*(.87+.28*t.latitude)*(t.light+.19*t.flare+.23*t.core*G)*(e<n?1:J);for(let t=0;t<3;t++)c.array[e*3+t]=E(E(ye[t],Ce[t],de-Z),1,we)*De}let Ce=o.material.uniforms.uCore.value;if(Se){$/=Se,be/=Se;let e=Math.max(0,xe/Se-$*$-be*be);Ce.set($,be,_e*S(-47*e))}else Ce.set(0,0,0);o.visible=u.glow>0,o.material.uniforms.uPower.value=u.brightness*u.glow,s.needsUpdate=c.needsUpdate=!0;let we=D?0:u.particleTrail;d.slerp(t.quaternion,h/(h+we)),l.uTrailingView.value.makeRotationFromQuaternion(d).transpose();let Te=T(F/205,.73,1.8);l.uDistance.value=ge,l.uSpriteScale.value=F/Te,l.uSize.value=I*Te,l.uSaturation.value=E(1.075,1.12,J),l.uGlow.value=u.glow,l.uLight.value=u.brightness*(e?1.24:1.07)*(1-.15*ne)}return{points:i,params:u,update:F,burst:D}}function W(){let e=8200,a=new Float32Array(e*3),s=new Float32Array(e);for(let t=0;t<e;t++){let e=2.4+19*Math.random()**.62,n=Math.random()*2-1,r=e*Math.sqrt(1-n*n),i=Math.random()*Math.PI*2;a.set([r*Math.cos(i),e*n,r*Math.sin(i)],t*3),s[t]=Math.random()}let l=new o(1,1),u=new i;u.setIndex(l.index),u.setAttribute(`position`,l.attributes.position),u.setAttribute(`center`,new r(a,3)),u.setAttribute(`seed`,new r(s,1)),u.instanceCount=e;let d={uPrevious:{value:new n},uSize:{value:new t},uTime:{value:0},uBrightness:{value:1}},f=new c(u,new p({uniforms:d,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`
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
    `}));f.frustumCulled=!1,f.renderOrder=-1;let m=new n,h=!0;function g(t,n,r){d.uSize.value.set(t,n),u.instanceCount=Math.min(e,Math.round(8200*(r/280)**2)),h=!0}function _(e,t,n,r,i){f.rotation.y=t*.025,f.rotation.x=.18*Math.sin(t*.065),f.updateMatrixWorld(),m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(f.matrixWorld);let a=d.uPrevious.value;if(h||!i)a.copy(m);else{let e=1-Math.exp(-n/i);for(let t=0;t<16;t++)a.elements[t]+=(m.elements[t]-a.elements[t])*e}h=!1,d.uBrightness.value=r,d.uTime.value=t}return{mesh:f,resize:g,update:_}}var G=document.getElementById(`home-galaxy`),K=document.querySelector(`.home-heading`),q=G.getContext(`webgl2`,{alpha:!1,antialias:!1});q?J():(G.classList.add(`still`),K.after(G));function J(){let n=new m({canvas:G,context:q});n.setClearColor(263438);let r=new d,i=matchMedia(`(prefers-reduced-motion: reduce)`),a=matchMedia(`(max-width: 700px), (pointer: coarse)`).matches,o=ne({mobile:a}),s=W(),{params:c}=o;r.add(s.mesh,o.points);let u=7.46,f=new l(35,1,.1,60);f.position.z=u;let p=new v(f,G);p.enablePan=!1,p.minDistance=u*.66,p.maxDistance=u*1.45,p.dampingFactor=.09,p.rotateSpeed=.62,p.zoomSpeed=.64;let h=document.getElementById(`overlay-btn-group`),g=!0,_,b,x,S=!0,C=()=>{S=!0};p.addEventListener(`change`,C),i.addEventListener(`change`,C),G.addEventListener(`webglcontextrestored`,C);function w(){g=!1;let t=innerWidth,r=innerHeight;x=Math.min(devicePixelRatio,a?1.6:2,Math.sqrt(32e5/(t*r))),n.setDrawingBufferSize(t,r,x);let i=K.offsetTop+K.offsetHeight,o=Math.max(1,h.offsetTop-i);_=i+o/2,b=Math.min(.367*t,.361*r,.65*o),f.fov=e.radToDeg(2*Math.atan(r/(2*b*u))),f.setViewOffset(t,r,0,r/2-_,t,r),s.resize(t,r,b),C()}let T=()=>{g=!0};window.addEventListener(`resize`,T);let E=new ResizeObserver(T);E.observe(K.parentElement),E.observe(K),E.observe(h);let D={active:!1,x:0,y:0},O=new t,k=null,A=()=>b*u/f.position.length();function j(e){D.x=(O.x-innerWidth/2)/e,D.y=(_-O.y)/e}function M(e){e.isPrimary&&(O.set(e.clientX,e.clientY),k&&Math.hypot(e.clientX-k.x,e.clientY-k.y)>6&&(k=null),D.active=e.buttons===0&&e.pointerType!==`touch`)}function N(){k=null,D.active=!1}G.addEventListener(`pointerdown`,e=>{N(),!(!e.isPrimary||e.button!==0)&&(k={x:e.clientX,y:e.clientY})}),G.addEventListener(`pointermove`,M),G.addEventListener(`pointerup`,e=>{M(e),k&&e.isPrimary&&!i.matches&&b&&(j(A()),o.burst(D.x,D.y)),k=null}),G.addEventListener(`pointerleave`,N),G.addEventListener(`pointercancel`,N),window.addEventListener(`blur`,N);let P=0,F=0;function I(t){if(requestAnimationFrame(I),document.hidden||!innerHeight||!innerWidth)return;g&&w();let a=e.clamp((t-P)/1e3,.001,.05);if(P=t,i.matches||(F+=a),p.enableDamping=!i.matches,p.update(a),i.matches&&!S)return;S=!1,f.updateMatrixWorld();let l=A();D.active&&j(l),o.update(f,D,a,i.matches,l,x),s.update(f,F,a,c.background,i.matches?0:c.trail),n.render(r,f)}requestAnimationFrame(I);let L=new y({title:`Pocket Galaxy`});L.add(c,`auto`).name(`Morph shapes`),L.add(c,`speed`,.25,2,.05).name(`Morph speed`),L.add(c,`brightness`,.2,2,.05).name(`Galaxy brightness`),L.add(c,`glow`,0,2,.05).name(`Galaxy glow`),L.add(c,`particleTrail`,0,.1,.005).name(`Particle trails (s)`),L.add(c,`force`,0,1.8,.05).name(`Pointer force`),L.add(c,`background`,0,2,.05).name(`Background stars`),L.add(c,`trail`,0,.25,.005).name(`Star trails (s)`),L.onChange(C),L.hide(),document.addEventListener(`keydown`,e=>{e.code===`KeyG`&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&L.show(L.domElement.style.display===`none`)})}