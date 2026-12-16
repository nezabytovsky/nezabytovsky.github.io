import"./section-access-CzX6gOax.js";import"./nav-DP6VBTWG.js";import{a as e,i as t,l as n,u as r}from"./analytics-BvL1sqSP.js";import{B as i,Dt as a,H as o,M as s,N as c,Ot as l,Q as u,S as d,U as f,X as p,c as m,dt as h,et as g,ft as _,n as v,nt as y,s as b,w as x}from"./three.module-CgB8PgLo.js";import{t as S}from"./OrbitControls-8GHwfl4_.js";import{t as C}from"./lil-gui.esm-BsdZdNnU.js";var{cos:w,sin:T,exp:E,sqrt:D,PI:O}=Math,{clamp:k,lerp:A}=i,j=2*O,M=e=>E(-e*e),N=e=>e*e*(3-2*e),P=6,F=6,I=12,L=0,R=1,z=2,B=3,V=4,H=5,U=[.32,.56,.26,.32,.58,.32],W=e=>e===B||e===H,ee=[[1,.76,.51],[1,.46,.39],[.95,.36,.83],[.52,.3,1],[.21,.43,1],[.17,.73,1],[.49,.84,1],[.96,.79,1]];function G(e){let t=191235,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),r=()=>(n()+n()+n()+n()-2)*1.71;return Array.from({length:e},(e,t)=>{let i=n(),a=n(),o=t%8==0,s=t%2*O+(t%7==0?O*.5:0),c=(.005+i**.808)*(.95+.072*r()),l=r()*(.11+.056*c)+.046*T(i*37),u=s+6.53*c**.6-.9+(o?n()*j:l+(a<.23?.46:-.06))+(a-.5)*6.24*M(c/.12),d=r()*(o?.107:.019+.018*M(c*5)+.034*c),f=20*O*a,p=i<.085;return{orbitRadius:p?.14*(i/.085)**.72:(1.5+.8*T(.3*f))/2.45,orbitHeight:p?0:-T(.5*f)*(.6+.5*w(.2*f))/2.45,orbitAngle:1.3*f,nucleus:p,radius:c,angle:u,height:d+.018*T(3*u+c*5),u:i,phase:a*j,scatter:r(),seed:n()*j,spread:r(),light:.12+.92*n()**2,flare:n(),latitude:n()*2-1,variation:r(),core:M(c/.233),x:0,y:0,vx:0,vy:0,heat:0}})}function te(e,t,n,r,i){let{u:a,seed:o,scatter:s,spread:c,phase:l,latitude:u}=n;if(n.nucleus&&(t===L||W(t))){let t=n.orbitRadius,a=n.orbitAngle+i+(.26-.38*t)*T(.54*r),o=t*D(1-u*u);return e.set(o*w(a),u*t,o*T(a))}switch(t){case L:{let t=n.orbitRadius,a=n.orbitAngle+i+(.26-.38*t)*T(.54*r),u=n.flare<.12?.06:.021,d=o+.47*r;return e.set(t*w(a)+u*s+.017*T(d),n.orbitHeight+u*c+.022*T(d+l),t*T(a)+u*n.variation+.017*w(d))}case R:{let t=n.angle+i+.045*T(r*.4+a*5)+.24*T(.37*r-2*n.radius)+.34*T(r*.54)*M(n.radius/.36);return e.set(n.radius*w(t),n.height+.015*T(o+r*.56),n.radius*T(t))}case z:{let t=l+i+.14*T(4*u+r*.5),o=(.593+.021*s+.023*w(2*t+u*5+r*.38))*(n.flare<.19?.32+.65*a:1),c=o*D(1-u*u);return e.set(w(t)*c,u*o,T(t)*c)}case B:{let t=w(O*(a-.085)/.915),u=l+1.41*i+.03*T(6*l+.5*r),d=4*u+.28*r,f=.61+.322*w(3*u)+.128*t*w(d-.26)+.022*T(6*u+.67*r),p=2*u-O/2+.157*T(.46*r-.5)+.055*t*T(d),m=o<1.15?.073:.014+.006*(1+T(7*u+r)),h=1.057*f*w(p),g=.659*f*T(p),_=.417*T(3*u)+.15*t*T(d),v=.24*T(.37*r-.48);return e.set(h*w(v)-_*T(v)+m*s,g-.27*_+.069+m*c,_*w(v)+h*T(v)+m*n.variation)}case V:{let t=l+i,n=.185+.044*s,a=o+3*t+r*.44,c=.615+n*w(a)+.062*w(3*t+.26*r);return e.set(c*w(t),.205*T(2*t+r*.24)+n*T(a),c*T(t))}case H:{let t=2*(a-.085)/.915-1,i=5*l+.88*t+.38*T(.4*r),u=l-.187*T(i)+.7*T(4*t+.37*r)+.42*r,d=D(1-t*t),f=(.52-.383*E(-19*t*t)+.083*w(i)+.041*T(2*u+.42*r))*d,p=o<1.17?.069:.009,m=f*w(u)+.209*T(4.44*t-.38*r)-.095*t,h=.85*f*T(u)-.233*T(4*t-.17*r),g=.438*T(.35*r-.27),_=1.04*t+.107*w(2*u)*d;return e.set(_*w(g)-h*T(g)+p*s,m+p*c,_*T(g)+h*w(g)+p*n.variation)}}}function ne(){let e=new _({uniforms:{uPower:{value:1},uCore:{value:new l}},transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:209,blendDst:201,vertexShader:`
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
    `}),t=new f(new u(3.26,2.34),e);return t.renderOrder=1,t}function K(e){let t=new m;for(let n of[`position`,`color`]){let r=new b(new Float32Array(e.length*3),3);t.setAttribute(n,r.setUsage(d))}t.setAttribute(`flare`,new x(e.map(e=>e.flare),1));let n=new g(t,new _({uniforms:{uSize:{value:1},uLight:{value:1},uGlow:{value:1},uDistance:{value:1},uSaturation:{value:1.075},uTrailingView:{value:new o},uSpriteScale:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`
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
    `}));return n.frustumCulled=!1,n}function q({mobile:e}){let t=e?10800:16400,n=G(Math.round(t*1.1)),r=K(n),i=ne();r.add(i);let{position:o,color:s}=r.geometry.attributes,c=r.material.uniforms,u={auto:!0,speed:1,brightness:1,glow:1,force:1,background:1,trail:.105,particleTrail:.035},d=new y,f=new a,p=new a,m=new l,h=new l,g=[],_=0,v=0,b=0;function x(e,t){g.push({x:e,y:t,age:0,power:1}),g.length>3&&g.shift()}function S(a,l,y,x,S,C){x||(v+=y,u.auto&&(_+=y*u.speed));let O=Math.floor(_/I),j=O%U.length,z=(j+1)%U.length,B=k((_%I-P)/F,0,1),V=N(B),H=B*(1-B)*4,G=j===L?1-V:z===L?V:0,ne=j===R?1-V:z===R?V:0,K=W(j),q=W(z),J=K?1-V:q?V:0,Y=v-(O+ +!K)*I,X=K?Y:v,re=q?Y:v,ie=X*.143,ae=re*.143,oe=v*.143,Z=x?1:1-E(-20*y);l.active&&b<.01&&f.set(l.x,l.y);let se=(l.x-f.x)*Z,ce=(l.y-f.y)*Z;f.x+=se,f.y+=ce,p.x=A(p.x,k(se/y,-6,6),Z),p.y=A(p.y,k(ce/y,-6,6),Z),b=x?0:A(b,+!!l.active,1-E(-8*y));let le=b*u.force,ue=A(U[j],U[z],V)+.069*A(T(.31*v),T(.31*Y),J)-.088*k(f.y,-1,1)*b,Q=-.24+.21*(G+J)+.055*A(T(.27*v),T(.27*Y),J)+.028*k(f.x,-1,1)*b,de=w(ue),fe=T(ue),pe=w(Q),me=T(Q),$=a.matrixWorldInverse.elements,he=a.position.length();for(let e=g.length-1;e>=0;e--){let t=g[e];t.age+=y,t.power=E(-t.age*2.46)*u.force,(x||t.age>1.3)&&g.splice(e,1)}let ge=.68*(G+J)+ne,_e=r.geometry.drawRange.count,ve=J>0?n.length:t;r.geometry.setDrawRange(0,ve);let ye=0,be=0,xe=0,Se=0;for(let e=0;e<ve;e++){let r=n[e];(x||e>=_e)&&(r.x=r.y=r.vx=r.vy=r.heat=0),te(m,j,r,X,ie),B>0&&te(h,z,r,re,ae);let i=J>0?(K?m:h).length():0;if(B>0){let e=r.angle+oe,t=N(k(B+H*(.08*(.5-r.u)+.044*T(e)+.03*r.latitude),0,1)),n=4*t*(1-t);m.lerp(h,t),m.x+=.112*n*T(e+r.latitude),m.y+=.082*n*w(e+r.latitude),m.z+=.1*n*T(r.seed+v*.24)}let a=m.y*de+m.z*fe,c=m.x*pe-a*me,l=-m.x*me-a*pe,u=m.z*de-m.y*fe,d=$[2]*c+$[6]*l+$[10]*u,_=he/(he-d),b=($[0]*c+$[4]*l+$[8]*u)*_,S=($[1]*c+$[5]*l+$[9]*u)*_,C=0,O=0,P=0,F=0,I=f.x-b-r.x,L=f.y-S-r.y,R=I*I+L*L;if(le>.001&&R<.52*.52){let e=D(R)+1e-5;P=le*N(1-e/.52)*(.72+.26*r.latitude)*(.96+.15*d);let t=(e-.102*(1+.46*T(r.seed)))*37,n=4.97*(.91+.29*w(r.seed));C=P*((I*t+L*n)/e+p.x*6.9),O=P*((L*t-I*n)/e+p.y*6.9),F=.37*P}for(let e=0;e<g.length;e++){let t=g[e],n=b-t.x,i=S-t.y,a=D(n*n+i*i)+1e-5,o=t.power*M((a-2.1*t.age)/.17),s=o*(34+13*r.latitude)/a;C+=n*s,O+=i*s,F+=o*.67}let V=21*(1-Math.min(.88*P,.91)),U=E(-y*(6.09-P));r.vx=(r.vx+(C-V*r.x)*y)*U,r.vy=(r.vy+(O-V*r.y)*y)*U,r.x+=r.vx*y,r.y+=r.vy*y,r.heat=A(r.heat,F,Math.min(1,y*9));let W=r.x/_,q=r.y/_;if(o.setXYZ(e,c+$[0]*W+$[1]*q,l+$[4]*W+$[5]*q,u+$[8]*W+$[9]*q),ge&&e<t&&r.radius<.074){let e=b+r.x,t=S+r.y;ye+=e,be+=t,xe+=e*e+t*t,Se++}let Z=.568+.125*T(r.angle+.5)-.584*r.core*ne+.074*T(v*.31+3*m.x),se=.125+.53*r.orbitRadius+.045*T(r.orbitAngle+v*.23),ce=J>0?.125+.53*i+.045*T(r.phase+Y*.23):0,ue=7*k(A(Z,se,G)+J*(ce-Z)+.081*r.variation+.143*d+.064*r.latitude,0,1),Q=Math.min(6,Math.floor(ue)),ve=ee[Q],Ce=ee[Q+1],we=.62*r.flare**7+.21*r.heat,Te=.87+.13*T(v*(1.12+.86*r.u)+r.seed),Ee=.17*G*r.orbitRadius+.17*J*i,De=(.84+.4*d+.24*r.heat+Ee)*Te*(.87+.28*r.latitude)*(r.light+.19*r.flare+.23*r.core*ne)*(e<t?1:J);for(let t=0;t<3;t++)s.array[e*3+t]=A(A(ve[t],Ce[t],ue-Q),1,we)*De}let Ce=i.material.uniforms.uCore.value;if(Se){ye/=Se,be/=Se;let e=Math.max(0,xe/Se-ye*ye-be*be);Ce.set(ye,be,ge*E(-47*e))}else Ce.set(0,0,0);i.visible=u.glow>0,i.material.uniforms.uPower.value=u.brightness*u.glow,o.needsUpdate=s.needsUpdate=!0;let we=x?0:u.particleTrail;d.slerp(a.quaternion,y/(y+we)),c.uTrailingView.value.makeRotationFromQuaternion(d).transpose();let Te=k(S/205,.73,1.8);c.uDistance.value=he,c.uSpriteScale.value=S/Te,c.uSize.value=C*Te,c.uSaturation.value=A(1.075,1.12,J),c.uGlow.value=u.glow,c.uLight.value=u.brightness*(e?1.24:1.07)*(1-.15*H)}return{points:r,params:u,update:S,burst:x}}function J(){let e=8200,t=new Float32Array(e*3),n=new Float32Array(e);for(let r=0;r<e;r++){let e=2.4+19*Math.random()**.62,i=Math.random()*2-1,a=e*Math.sqrt(1-i*i),o=Math.random()*Math.PI*2;t.set([a*Math.cos(o),e*i,a*Math.sin(o)],r*3),n[r]=Math.random()}let r=new u(1,1),i=new c;i.setIndex(r.index),i.setAttribute(`position`,r.attributes.position),i.setAttribute(`center`,new s(t,3)),i.setAttribute(`seed`,new s(n,1)),i.instanceCount=e;let l={uPrevious:{value:new o},uSize:{value:new a},uTime:{value:0},uBrightness:{value:1}},d=new f(i,new _({uniforms:l,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`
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
    `}));d.frustumCulled=!1,d.renderOrder=-1;let p=new o,m=!0;function h(t,n,r){l.uSize.value.set(t,n),i.instanceCount=Math.min(e,Math.round(8200*(r/280)**2)),m=!0}function g(e,t,n,r,i){d.rotation.y=t*.025,d.rotation.x=.18*Math.sin(t*.065),d.updateMatrixWorld(),p.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(d.matrixWorld);let a=l.uPrevious.value;if(m||!i)a.copy(p);else{let e=1-Math.exp(-n/i);for(let t=0;t<16;t++)a.elements[t]+=(p.elements[t]-a.elements[t])*e}m=!1,l.uBrightness.value=r,l.uTime.value=t}return{mesh:d,resize:h,update:g}}var Y=document.getElementById(`home-galaxy`),X=document.querySelector(`.home-heading`),re=Y.getContext(`webgl2`,{alpha:!1,antialias:!1});re?ie():(n?.(`webgl_unavailable`),Y.classList.add(`still`),X.after(Y));function ie(){let n=new v({canvas:Y,context:re});n.setClearColor(263438);let o=new h,s=matchMedia(`(prefers-reduced-motion: reduce)`),c=matchMedia(`(max-width: 700px), (pointer: coarse)`).matches,l=q({mobile:c}),u=J(),{params:d}=l;o.add(u.mesh,l.points);let f=7.46,m=new p(35,1,.1,60);m.position.z=f;let g=new S(m,Y);g.enablePan=!1,g.minDistance=f*.66,g.maxDistance=f*1.45,g.dampingFactor=.09,g.rotateSpeed=.62,g.zoomSpeed=.64;let _=new y;g.addEventListener(`start`,()=>_.copy(m.quaternion)),g.addEventListener(`end`,()=>{_.angleTo(m.quaternion)>.002&&e(`galaxy_rotated`)});let b=document.getElementById(`overlay-btn-group`),x=!0,w,T,E,D=!0,O=()=>{D=!0};g.addEventListener(`change`,O),s.addEventListener(`change`,O),Y.addEventListener(`webglcontextrestored`,O);function k(){x=!1;let e=innerWidth,t=innerHeight;E=Math.min(devicePixelRatio,c?1.6:2,Math.sqrt(32e5/(e*t))),n.setDrawingBufferSize(e,t,E);let r=X.offsetTop+X.offsetHeight,a=Math.max(1,b.offsetTop-r);w=r+a/2,T=Math.min(.367*e,.361*t,.65*a),m.fov=i.radToDeg(2*Math.atan(t/(2*T*f))),m.setViewOffset(e,t,0,t/2-w,e,t),u.resize(e,t,T),O()}let A=()=>{x=!0};window.addEventListener(`resize`,A);let j=new ResizeObserver(A);j.observe(X.parentElement),j.observe(X),j.observe(b);let M={active:!1,x:0,y:0},N=new a,P=null,F=()=>T*f/m.position.length();function I(e){M.x=(N.x-innerWidth/2)/e,M.y=(w-N.y)/e}function L(e){e.isPrimary&&(N.set(e.clientX,e.clientY),P&&Math.hypot(e.clientX-P.x,e.clientY-P.y)>6&&(P=null),M.active=e.buttons===0&&e.pointerType!==`touch`)}function R(){P=null,M.active=!1}Y.addEventListener(`pointerdown`,e=>{R(),!(!e.isPrimary||e.button!==0)&&(P={x:e.clientX,y:e.clientY})}),Y.addEventListener(`pointermove`,L),Y.addEventListener(`pointerup`,t=>{L(t),P&&t.isPrimary&&!s.matches&&T&&(I(F()),l.burst(M.x,M.y),e(`galaxy_burst`)),P=null}),Y.addEventListener(`pointerleave`,R),Y.addEventListener(`pointercancel`,R),window.addEventListener(`blur`,R);let z=0,B=0;function V(e){if(requestAnimationFrame(V),document.hidden||!innerHeight||!innerWidth)return;x&&k();let t=i.clamp((e-z)/1e3,.001,.05);if(z=e,s.matches||(B+=t),g.enableDamping=!s.matches,g.update(t),s.matches&&!D)return;D=!1,m.updateMatrixWorld();let a=F();M.active&&I(a),l.update(m,M,t,s.matches,a,E),u.update(m,B,t,d.background,s.matches?0:d.trail),n.render(o,m),r?.()}requestAnimationFrame(V);let H=new C({title:`Pocket Galaxy`});H.add(d,`auto`).name(`Morph shapes`),H.add(d,`speed`,.25,2,.05).name(`Morph speed`),H.add(d,`brightness`,.2,2,.05).name(`Galaxy brightness`),H.add(d,`glow`,0,2,.05).name(`Galaxy glow`),H.add(d,`particleTrail`,0,.1,.005).name(`Particle trails (s)`),H.add(d,`force`,0,1.8,.05).name(`Pointer force`),H.add(d,`background`,0,2,.05).name(`Background stars`),H.add(d,`trail`,0,.25,.005).name(`Star trails (s)`),H.onChange(()=>{O(),t()}),H.onFinishChange(({controller:t})=>e(`settings_changed`,t._name)),H.hide(),document.addEventListener(`keydown`,t=>{t.code===`KeyG`&&!t.repeat&&!t.metaKey&&!t.ctrlKey&&!t.altKey&&(H.show(H.domElement.style.display===`none`),H.domElement.style.display!==`none`&&e(`settings_opened`))})}