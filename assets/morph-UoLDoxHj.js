import"./nav-tIiNhZWp.js";import{$ as e,U as t,W as n,_t as r,c as i,gt as a,m as o,n as s,nt as c,p as ee,q as te,rt as l,s as u,u as d,y as f}from"./three.module-dOS8uL68.js";import{t as p}from"./controls-CuNLE7HH.js";import{t as m}from"./OrbitControls-Cvgo2fiN.js";import{n as ne,r as re,t as ie}from"./UnrealBloomPass-tsaWx3L5.js";var h=16e4,g=42,_=3.2,v=4,ae=2.6,y=.7,b=.35,oe=.1,se=.08,ce=.04,x=.15,S=.2,C=.2,w=new c;w.background=new o(197644);var T=new t(60,window.innerWidth/window.innerHeight,.1,100);T.position.set(0,3.5,13);var E=new s({antialias:!0});E.setSize(window.innerWidth,window.innerHeight),E.setPixelRatio(Math.min(window.devicePixelRatio,2)),E.domElement.style.cssText=`position:fixed;top:0;left:0;z-index:0;`,document.body.appendChild(E.domElement);var D=new m(T,E.domElement);D.enableDamping=!0,D.dampingFactor=.08,D.autoRotate=!0,D.autoRotateSpeed=.35,D.enablePan=!1,D.minDistance=6,D.maxDistance=30,D.target.set(0,0,0);var O=new re(E);O.addPass(new ne(w,T));var k=new ie(new a(window.innerWidth,window.innerHeight),x,S,C);O.addPass(k),p(document.getElementById(`ctrl-panel`),[{label:`Swirl`,type:`range`,min:0,max:3,step:.05,value:y,on:e=>{R.uniforms.uSwirl.value=e}},{label:`Turbulence`,type:`range`,min:0,max:1,step:.01,value:b,on:e=>{R.uniforms.uTurb.value=e}},{label:`Point Size`,type:`range`,min:10,max:120,step:1,value:g,on:e=>{R.uniforms.uPointSize.value=e}},{label:`Bloom`,type:`range`,min:0,max:2,step:.01,value:x,on:e=>{k.strength=e}},{label:`Bloom Radius`,type:`range`,min:0,max:1,step:.01,value:S,on:e=>{k.radius=e}},{label:`Bloom Threshold`,type:`range`,min:0,max:1,step:.01,value:C,on:e=>{k.threshold=e}}]);var A=5.2;function le(e){let t=.55;for(let n=0;n<h;n++){let r=n*3,i=Math.random()**.6*A,a=n%5/5*Math.PI*2+i*1.05,o=Math.random()**3*(Math.random()<.5?1:-1)*t*(i*.3+.3),s=Math.random()**3*(Math.random()<.5?1:-1)*t*.5,c=Math.random()**3*(Math.random()<.5?1:-1)*t*(i*.3+.3);e[r]=Math.cos(a)*i+o,e[r+1]=s,e[r+2]=Math.sin(a)*i+c}}function ue(e){let t=Math.PI*(3-Math.sqrt(5));for(let n=0;n<h;n++){let r=n*3,i=1-n/(h-1)*2,a=Math.sqrt(Math.max(0,1-i*i)),o=n*t,s=A*.85*(.96+Math.random()*.04);e[r]=Math.cos(o)*a*s,e[r+1]=i*s,e[r+2]=Math.sin(o)*a*s}}function de(e){let t=A*.7,n=A*.26;for(let r=0;r<h;r++){let i=r*3,a=Math.random()*Math.PI*2,o=Math.random()*Math.PI*2,s=n*(.85+Math.random()*.15);e[i]=(t+s*Math.cos(o))*Math.cos(a),e[i+1]=s*Math.sin(o),e[i+2]=(t+s*Math.cos(o))*Math.sin(a)}}function fe(e){let t=A*1.9,n=A*.42;for(let r=0;r<h;r++){let i=r*3,a=r/h,o=r%2,s=a*5*Math.PI*2+o*Math.PI;if(Math.random()<.3){let r=Math.random();e[i]=Math.cos(s)*n*(1-r)+Math.cos(s+Math.PI)*n*r,e[i+1]=(a-.5)*t,e[i+2]=Math.sin(s)*n*(1-r)+Math.sin(s+Math.PI)*n*r}else{let r=.12;e[i]=Math.cos(s)*n+(Math.random()-.5)*r,e[i+1]=(a-.5)*t+(Math.random()-.5)*r,e[i+2]=Math.sin(s)*n+(Math.random()-.5)*r}}}function pe(e){for(let t=0;t<h;t++){let n=t*3,r=Math.random()*Math.PI*2,i=A*(.95+(Math.random()-.5)*.18),a=(Math.random()-.5)*.7;e[n]=Math.cos(r)*i,e[n+1]=a+Math.sin(r*6)*.2,e[n+2]=Math.sin(r)*i}}var j=[le,ue,de,fe,pe].map(e=>{let t=new Float32Array(h*3);return e(t),t}),M=new i,N=new Float32Array(h*3),P=new Float32Array(h*3),F=new Float32Array(h*3);N.set(j[0]),P.set(j[1]);for(let e=0;e<h*3;e++)F[e]=Math.random();var I=new u(N,3),L=new u(P,3);I.setUsage(f),L.setUsage(f),M.setAttribute(`position`,I),M.setAttribute(`aPosA`,I),M.setAttribute(`aPosB`,L),M.setAttribute(`aSeed`,new u(F,3));var R=new l({uniforms:{uTime:{value:0},uMorph:{value:0},uIntro:{value:0},uSwirl:{value:y},uTurb:{value:b},uPointSize:{value:g},uTexture:{value:ge()},uMouse:{value:new r(0,0,-999)},uMouseStrength:{value:0},uColorCore:{value:new o(1,.9,.8)},uColorMid:{value:new o(.2,.6,1)},uColorEdge:{value:new o(.85,.25,.95)}},vertexShader:`
    attribute vec3 aPosA;
    attribute vec3 aPosB;
    attribute vec3 aSeed;

    uniform float uTime;
    uniform float uMorph;
    uniform float uIntro;
    uniform float uSwirl;
    uniform float uTurb;
    uniform float uPointSize;
    uniform vec3 uMouse;
    uniform float uMouseStrength;
    uniform vec3 uColorCore;
    uniform vec3 uColorMid;
    uniform vec3 uColorEdge;

    varying vec3 vColor;
    varying float vAlpha;

    float hash(float n) { return fract(sin(n) * 43758.5453123); }

    float noise3D(vec3 x) {
      vec3 i = floor(x);
      vec3 f = fract(x);
      f = f * f * (3.0 - 2.0 * f);
      float n = i.x + i.y * 57.0 + i.z * 113.0;
      return mix(
        mix(mix(hash(n), hash(n + 1.0), f.x),
            mix(hash(n + 57.0), hash(n + 58.0), f.x), f.y),
        mix(mix(hash(n + 113.0), hash(n + 114.0), f.x),
            mix(hash(n + 170.0), hash(n + 171.0), f.x), f.y),
        f.z);
    }

    vec3 curl3D(vec3 p) {
      float e = 0.4;
      float ny = noise3D(p + vec3(0.0, e, 0.0)) - noise3D(p - vec3(0.0, e, 0.0));
      float nz = noise3D(p + vec3(0.0, 0.0, e)) - noise3D(p - vec3(0.0, 0.0, e));
      float nx = noise3D(p + vec3(e, 0.0, 0.0)) - noise3D(p - vec3(e, 0.0, 0.0));
      return vec3(ny - nz, nz - nx, nx - ny) / e;
    }

    mat2 rot(float a) { float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }

    void main() {
      float m = smoothstep(0.0, 1.0, uMorph);
      vec3 pos = mix(aPosA, aPosB, m);

      // Differential swirl — inner particles rotate faster (galaxy-like).
      float rad = length(pos.xz);
      float ang = uTime * uSwirl / (rad * 0.35 + 0.5);
      pos.xz = rot(ang) * pos.xz;

      // Curl-noise shimmer keeps shapes alive.
      pos += curl3D(pos * 0.22 + vec3(0.0, uTime * 0.05, 0.0)) * uTurb;

      // Intro: assemble from a scattered cloud.
      float intro = smoothstep(0.0, 1.0, uIntro);
      vec3 dir = normalize(pos + aSeed * 2.0 - 1.0 + 0.001);
      vec3 scatter = pos * 2.5 + dir * (5.0 + aSeed.z * 10.0);
      pos = mix(scatter, pos, intro);

      // Mouse vortex.
      vec3 toMouse = pos - uMouse;
      float md = length(toMouse);
      if (md < 4.0 && uMouseStrength > 0.01) {
        float f = uMouseStrength / (md * md * 0.25 + 0.06);
        pos -= normalize(toMouse) * f * 1.6;
        vec3 tang = normalize(cross(normalize(toMouse), vec3(0.0, 1.0, 0.0)));
        pos += tang * f * 1.3;
      }

      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      gl_Position = projectionMatrix * mv;
      gl_PointSize = (uPointSize / -mv.z) * (0.45 + aSeed.x * 0.85);

      // Color: warm core → blue mid → violet edge.
      float cr = clamp(rad / 6.0, 0.0, 1.0);
      vec3 col = mix(uColorCore, uColorMid, smoothstep(0.0, 0.45, cr));
      col = mix(col, uColorEdge, smoothstep(0.45, 1.0, cr));
      float twinkle = 0.7 + 0.5 * sin(uTime * 0.6 + aSeed.x * 6.28318);
      vColor = col * (0.65 + 0.7 * twinkle);
      vAlpha = (0.3 + 0.7 * aSeed.x) * intro;
    }
  `,fragmentShader:`
    uniform sampler2D uTexture;
    varying vec3 vColor;
    varying float vAlpha;
    void main() {
      vec4 tex = texture2D(uTexture, gl_PointCoord);
      gl_FragColor = vec4(vColor * tex.rgb, tex.a * vAlpha);
    }
  `,blending:2,depthWrite:!1,transparent:!0}),z=new te(M,R);z.frustumCulled=!1,w.add(z);var B=0,V=1,H=`hold`,U=0;function me(){B=V,V=(V+1)%j.length,N.set(j[B]),P.set(j[V]),I.needsUpdate=!0,L.needsUpdate=!0,R.uniforms.uMorph.value=0}var W=new a,G=new e,K=new n(new r(0,0,1),0),q=new r,J=new r,Y=new r(0,0,-999),X=!1,Z=0;window.addEventListener(`pointermove`,e=>{W.x=e.clientX/window.innerWidth*2-1,W.y=-(e.clientY/window.innerHeight)*2+1,X=!0}),window.addEventListener(`pointerleave`,()=>{X=!1});function he(){X&&(G.setFromCamera(W,T),G.ray.intersectPlane(K,q)&&J.copy(q)),Y.lerp(J,oe),Z+=(+!!X-Z)*(X?se:ce),R.uniforms.uMouse.value.copy(Y),R.uniforms.uMouseStrength.value=Z}var Q=new ee;function $(){requestAnimationFrame($);let e=Math.min(Q.getDelta(),.05),t=Q.getElapsedTime();if(R.uniforms.uTime.value=t,R.uniforms.uIntro.value=Math.min(1,t/_),R.uniforms.uIntro.value>=1)if(U+=e,H===`hold`)U>=v&&(H=`morph`,U=0);else{let e=Math.min(1,U/ae);R.uniforms.uMorph.value=e,e>=1&&(me(),H=`hold`,U=0)}he(),D.update(),O.render()}$(),window.addEventListener(`resize`,()=>{T.aspect=window.innerWidth/window.innerHeight,T.updateProjectionMatrix(),E.setSize(window.innerWidth,window.innerHeight),O.setSize(window.innerWidth,window.innerHeight)}),document.addEventListener(`keydown`,e=>{if(e.code===`KeyG`&&!e.metaKey&&!e.ctrlKey&&!e.altKey){if(document.body.classList.contains(`scene-refined`)){document.querySelector(`.scene-settings`)?.click();return}let e=document.getElementById(`ctrl-panel`);e.style.display=e.style.display===`none`?``:`none`}});function ge(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.1,`rgba(255,255,255,0.9)`),n.addColorStop(.35,`rgba(255,255,255,0.45)`),n.addColorStop(.7,`rgba(255,255,255,0.1)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,64,64),new d(e)}