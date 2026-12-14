import"./nav-BefmWPu2.js";import{B as e,Dt as t,H as n,M as r,N as i,Ot as a,Q as o,S as s,U as c,X as l,c as u,dt as d,et as f,ft as p,n as m,nt as h,s as g,w as _}from"./three.module-CgB8PgLo.js";import{t as v}from"./OrbitControls-8GHwfl4_.js";import{t as y}from"./lil-gui.esm-BsdZdNnU.js";var{cos:b,sin:x,exp:S,sqrt:C,PI:w}=Math,{clamp:T,lerp:E}=e,D=2*w,O=e=>S(-e*e),k=e=>e*e*(3-2*e),A=6,j=6,M=12,N=[.32,.56,.26,.29,.58,.54],P=[[1,.76,.51],[1,.46,.39],[.95,.36,.83],[.52,.3,1],[.21,.43,1],[.17,.73,1],[.49,.84,1],[.96,.79,1]];function F(e){let t=191235,n=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296),r=()=>(n()+n()+n()+n()-2)*1.71;return Array.from({length:e},(e,t)=>{let i=n(),a=n(),o=t%8==0,s=t%2*w+(t%7==0?w*.5:0),c=(.005+i**.808)*(.95+.072*r()),l=r()*(.11+.056*c)+.046*x(i*37),u=s+6.53*c**.6-.9+(o?n()*D:l+(a<.23?.46:-.06))+(a-.5)*6.24*O(c/.12),d=r()*(o?.107:.019+.018*O(c*5)+.034*c),f=20*w*a,p=i<.085;return{orbitRadius:p?.14*(i/.085)**.72:(1.5+.8*x(.3*f))/2.45,orbitHeight:p?0:-x(.5*f)*(.6+.5*b(.2*f))/2.45,orbitAngle:1.3*f,nucleus:p,radius:c,angle:u,height:d+.018*x(3*u+c*5),u:i,phase:a*D,scatter:r(),seed:n()*D,spread:r(),light:.12+.92*n()**2,flare:n(),latitude:n()*2-1,variation:r(),strand:t%2*w,core:O(c/.233),x:0,y:0,vx:0,vy:0,heat:0}})}function I(e,t,n,r,i){let{u:a,seed:o,scatter:s,spread:c,phase:l,latitude:u}=n;switch(t){case 0:{let t=n.orbitRadius,a=n.orbitAngle+i+(.26-.38*t)*x(.54*r);if(n.nucleus){let n=t*C(1-u*u);return e.set(n*b(a),u*t,n*x(a))}let d=n.flare<.12?.06:.021,f=o+.47*r;return e.set(t*b(a)+d*s+.017*x(f),n.orbitHeight+d*c+.022*x(f+l),t*x(a)+d*n.variation+.017*b(f))}case 1:{let t=n.angle+i+.045*x(r*.4+a*5)+.24*x(.37*r-2*n.radius)+.34*x(r*.54)*O(n.radius/.36);return e.set(n.radius*b(t),n.height+.015*x(o+r*.56),n.radius*x(t))}case 2:{let t=l+i+.14*x(4*u+r*.5),o=(.593+.021*s+.023*b(2*t+u*5+r*.38))*(n.flare<.19?.32+.65*a:1),c=o*C(1-u*u);return e.set(b(t)*c,u*o,x(t)*c)}case 3:{let t=(a-.5)*12.66+n.strand+r*.46+.157*s,i=.37+.052*c+.043*b(3*a+r*.62),o=(a-.5)*1.66+.03*n.variation;return e.set(o,.37*o+i*x(t),i*b(t))}case 4:{let t=l+i,n=.185+.044*s,a=o+3*t+r*.44,c=.615+n*b(a)+.062*b(3*t+.26*r);return e.set(c*b(t),.205*x(2*t+r*.24)+n*x(a),c*x(t))}case 5:{let t=(a-.5)*1.76+.05*c+.055*x(o+r*.53),n=.59*u+.028*s,i=.237*x(t*5+.68*r+n*1.93)*b(n*2.7)+.042*c+.14*b(4.5*n+r*.56)+.03*b(o+r*.65);return e.set(t,i,n)}}}function L(){let e=new p({uniforms:{uPower:{value:1},uCore:{value:new a}},transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:209,blendDst:201,vertexShader:`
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
    `}),t=new c(new o(3.26,2.34),e);return t.renderOrder=1,t}function R(e){let t=new u;for(let n of[`position`,`color`]){let r=new g(new Float32Array(e.length*3),3);t.setAttribute(n,r.setUsage(s))}t.setAttribute(`flare`,new _(e.map(e=>e.flare),1));let r=new f(t,new p({uniforms:{uSize:{value:1},uLight:{value:1},uGlow:{value:1},uDistance:{value:1},uTrailingView:{value:new n},uSpriteScale:{value:1}},transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`
      attribute vec3 color;
      attribute float flare;
      uniform float uSize, uDistance, uSpriteScale;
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
        vLight = mix(vec3(luma), color, 1.075);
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
    `}));return r.frustumCulled=!1,r}function z({mobile:e}){let n=F(e?10800:16400),r=R(n),i=L();r.add(i);let{position:o,color:s}=r.geometry.attributes,c=r.material.uniforms,l={auto:!0,speed:1,brightness:1,glow:1,force:1,background:1,trail:.105,particleTrail:.035},u=new h,d=new t,f=new t,p=new a,m=new a,g=[],_=0,v=0,y=0;function w(e,t){g.push({x:e,y:t,age:0,power:1}),g.length>3&&g.shift()}function D(t,r,a,h,w,D){h||(v+=a,l.auto&&(_+=a*l.speed));let F=Math.floor(_/M)%N.length,L=(F+1)%N.length,R=T((_%M-A)/j,0,1),z=k(R),ee=R*(1-R)*4,B=F===0?1-z:L===0?z:0,V=F===1?1-z:L===1?z:0,H=v*.143,U=h?1:1-S(-20*a);r.active&&y<.01&&d.set(r.x,r.y);let W=(r.x-d.x)*U,G=(r.y-d.y)*U;d.x+=W,d.y+=G,f.x=E(f.x,T(W/a,-6,6),U),f.y=E(f.y,T(G/a,-6,6),U),y=h?0:E(y,+!!r.active,1-S(-8*a));let te=y*l.force,K=E(N[F],N[L],z)+.069*x(.31*v)-.088*T(d.y,-1,1)*y,q=-.24+.21*B+.055*x(.27*v)+.028*T(d.x,-1,1)*y,ne=b(K),re=x(K),ie=b(q),ae=x(q),J=t.matrixWorldInverse.elements,oe=t.position.length();for(let e=g.length-1;e>=0;e--){let t=g[e];t.age+=a,t.power=S(-t.age*2.46)*l.force,(h||t.age>1.3)&&g.splice(e,1)}let se=.68*B+V,Y=0,X=0,ce=0,Z=0;for(let e=0;e<n.length;e++){let t=n[e];if(h&&(t.x=t.y=t.vx=t.vy=t.heat=0),I(p,F,t,v,H),R>0){I(m,L,t,v,H);let e=t.angle+H,n=k(T(R+ee*(.08*(.5-t.u)+.044*x(e)+.03*t.latitude),0,1)),r=4*n*(1-n);p.lerp(m,n),p.x+=.112*r*x(e+t.latitude),p.y+=.082*r*b(e+t.latitude),p.z+=.1*r*x(t.seed+v*.24)}let r=p.y*ne+p.z*re,i=p.x*ie-r*ae,c=-p.x*ae-r*ie,l=p.z*ne-p.y*re,u=J[2]*i+J[6]*c+J[10]*l,_=oe/(oe-u),y=(J[0]*i+J[4]*c+J[8]*l)*_,w=(J[1]*i+J[5]*c+J[9]*l)*_,D=0,A=0,j=0,M=0,N=d.x-y-t.x,z=d.y-w-t.y,U=N*N+z*z;if(te>.001&&U<.52*.52){let e=C(U)+1e-5;j=te*k(1-e/.52)*(.72+.26*t.latitude)*(.96+.15*u);let n=(e-.102*(1+.46*x(t.seed)))*37,r=4.97*(.91+.29*b(t.seed));D=j*((N*n+z*r)/e+f.x*6.9),A=j*((z*n-N*r)/e+f.y*6.9),M=.37*j}for(let e=0;e<g.length;e++){let n=g[e],r=y-n.x,i=w-n.y,a=C(r*r+i*i)+1e-5,o=n.power*O((a-2.1*n.age)/.17),s=o*(34+13*t.latitude)/a;D+=r*s,A+=i*s,M+=o*.67}let W=21*(1-Math.min(.88*j,.91)),G=S(-a*(6.09-j));t.vx=(t.vx+(D-W*t.x)*a)*G,t.vy=(t.vy+(A-W*t.y)*a)*G,t.x+=t.vx*a,t.y+=t.vy*a,t.heat=E(t.heat,M,Math.min(1,a*9));let K=t.x/_,q=t.y/_;if(o.setXYZ(e,i+J[0]*K+J[1]*q,c+J[4]*K+J[5]*q,l+J[8]*K+J[9]*q),se&&t.radius<.074){let e=y+t.x,n=w+t.y;Y+=e,X+=n,ce+=e*e+n*n,Z++}let Q=7*T(E(.568+.125*x(t.angle+.5)-.584*t.core*V+.074*x(v*.31+3*p.x),.125+.53*t.orbitRadius+.045*x(t.orbitAngle+v*.23),B)+.081*t.variation+.143*u+.064*t.latitude,0,1),$=Math.min(6,Math.floor(Q)),le=P[$],ue=P[$+1],de=.62*t.flare**7+.21*t.heat,fe=.87+.13*x(v*(1.12+.86*t.u)+t.seed),pe=(.84+.4*u+.24*t.heat+.17*B*t.orbitRadius)*fe*(.87+.28*t.latitude)*(t.light+.19*t.flare+.23*t.core*V);for(let t=0;t<3;t++)s.array[e*3+t]=E(E(le[t],ue[t],Q-$),1,de)*pe}let Q=i.material.uniforms.uCore.value;if(Z){Y/=Z,X/=Z;let e=Math.max(0,ce/Z-Y*Y-X*X);Q.set(Y,X,se*S(-47*e))}else Q.set(0,0,0);i.visible=l.glow>0,i.material.uniforms.uPower.value=l.brightness*l.glow,o.needsUpdate=s.needsUpdate=!0;let $=h?0:l.particleTrail;u.slerp(t.quaternion,a/(a+$)),c.uTrailingView.value.makeRotationFromQuaternion(u).transpose();let le=T(w/205,.73,1.8);c.uDistance.value=oe,c.uSpriteScale.value=w/le,c.uSize.value=D*le,c.uGlow.value=l.glow,c.uLight.value=l.brightness*(e?1.24:1.07)*(1-.15*ee)}return{points:r,params:l,update:D,burst:w}}function ee(){let e=8200,a=new Float32Array(e*3),s=new Float32Array(e);for(let t=0;t<e;t++){let e=2.4+19*Math.random()**.62,n=Math.random()*2-1,r=e*Math.sqrt(1-n*n),i=Math.random()*Math.PI*2;a.set([r*Math.cos(i),e*n,r*Math.sin(i)],t*3),s[t]=Math.random()}let l=new o(1,1),u=new i;u.setIndex(l.index),u.setAttribute(`position`,l.attributes.position),u.setAttribute(`center`,new r(a,3)),u.setAttribute(`seed`,new r(s,1)),u.instanceCount=e;let d={uPrevious:{value:new n},uSize:{value:new t},uTime:{value:0},uBrightness:{value:1}},f=new c(u,new p({uniforms:d,transparent:!0,depthTest:!1,depthWrite:!1,blending:2,vertexShader:`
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
    `}));f.frustumCulled=!1,f.renderOrder=-1;let m=new n,h=!0;function g(t,n,r){d.uSize.value.set(t,n),u.instanceCount=Math.min(e,Math.round(8200*(r/280)**2)),h=!0}function _(e,t,n,r,i){f.rotation.y=t*.025,f.rotation.x=.18*Math.sin(t*.065),f.updateMatrixWorld(),m.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).multiply(f.matrixWorld);let a=d.uPrevious.value;if(h||!i)a.copy(m);else{let e=1-Math.exp(-n/i);for(let t=0;t<16;t++)a.elements[t]+=(m.elements[t]-a.elements[t])*e}h=!1,d.uBrightness.value=r,d.uTime.value=t}return{mesh:f,resize:g,update:_}}var B=document.getElementById(`home-galaxy`),V=B.getContext(`webgl2`,{alpha:!1,antialias:!1});V?H():B.classList.add(`still`);function H(){let n=new m({canvas:B,context:V});n.setClearColor(263438);let r=new d,i=matchMedia(`(prefers-reduced-motion: reduce)`),a=matchMedia(`(max-width: 700px), (pointer: coarse)`).matches,o=z({mobile:a}),s=ee(),{params:c}=o;r.add(s.mesh,o.points);let u=7.46,f=new l(35,1,.1,60);f.position.z=u;let p=new v(f,B);p.enablePan=!1,p.minDistance=u*.66,p.maxDistance=u*1.45,p.dampingFactor=.09,p.rotateSpeed=.62,p.zoomSpeed=.64;let h=document.getElementById(`overlay-subtitle-2`),g=document.getElementById(`overlay-btn-group`),_=!0,b,x,S,C=!0,w=()=>{C=!0};p.addEventListener(`change`,w),i.addEventListener(`change`,w),B.addEventListener(`webglcontextrestored`,w);function T(){_=!1;let t=innerWidth,r=innerHeight;S=Math.min(devicePixelRatio,a?1.6:2,Math.sqrt(32e5/(t*r))),n.setDrawingBufferSize(t,r,S);let i=h.offsetTop+h.offsetHeight,o=Math.max(1,g.offsetTop-i);b=i+o/2,x=Math.min(.367*t,.361*r,.65*o),f.fov=e.radToDeg(2*Math.atan(r/(2*x*u))),f.setViewOffset(t,r,0,r/2-b,t,r),s.resize(t,r,x),w()}let E=()=>{_=!0};window.addEventListener(`resize`,E);let D=new ResizeObserver(E);D.observe(h.parentElement),D.observe(h),D.observe(g);let O={active:!1,x:0,y:0},k=new t,A=null,j=()=>x*u/f.position.length();function M(e){O.x=(k.x-innerWidth/2)/e,O.y=(b-k.y)/e}function N(e){e.isPrimary&&(k.set(e.clientX,e.clientY),A&&Math.hypot(e.clientX-A.x,e.clientY-A.y)>6&&(A=null),O.active=e.buttons===0&&e.pointerType!==`touch`)}function P(){A=null,O.active=!1}B.addEventListener(`pointerdown`,e=>{P(),!(!e.isPrimary||e.button!==0)&&(A={x:e.clientX,y:e.clientY})}),B.addEventListener(`pointermove`,N),B.addEventListener(`pointerup`,e=>{N(e),A&&e.isPrimary&&!i.matches&&x&&(M(j()),o.burst(O.x,O.y)),A=null}),B.addEventListener(`pointerleave`,P),B.addEventListener(`pointercancel`,P),window.addEventListener(`blur`,P);let F=0,I=0;function L(t){if(requestAnimationFrame(L),document.hidden||!innerHeight||!innerWidth)return;_&&T();let a=e.clamp((t-F)/1e3,.001,.05);if(F=t,i.matches||(I+=a),p.enableDamping=!i.matches,p.update(a),i.matches&&!C)return;C=!1,f.updateMatrixWorld();let l=j();O.active&&M(l),o.update(f,O,a,i.matches,l,S),s.update(f,I,a,c.background,i.matches?0:c.trail),n.render(r,f)}requestAnimationFrame(L);let R=new y({title:`Pocket Galaxy`});R.add(c,`auto`).name(`Morph shapes`),R.add(c,`speed`,.25,2,.05).name(`Morph speed`),R.add(c,`brightness`,.2,2,.05).name(`Galaxy brightness`),R.add(c,`glow`,0,2,.05).name(`Galaxy glow`),R.add(c,`particleTrail`,0,.1,.005).name(`Particle trails (s)`),R.add(c,`force`,0,1.8,.05).name(`Pointer force`),R.add(c,`background`,0,2,.05).name(`Background stars`),R.add(c,`trail`,0,.25,.005).name(`Star trails (s)`),R.onChange(w),R.hide(),document.addEventListener(`keydown`,e=>{e.code===`KeyG`&&!e.repeat&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&R.show(R.domElement.style.display===`none`)})}