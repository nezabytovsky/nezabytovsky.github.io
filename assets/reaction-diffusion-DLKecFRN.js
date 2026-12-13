import{At as e,Dt as t,Q as n,T as r,U as i,Y as a,d as o,dt as s,ft as c,h as l,q as u,rt as d}from"./three.module-CgB8PgLo.js";function f({width:f,height:p,scale:m=.6}={}){let h=m,g=new a(-1,1,1,-1,.1,10);g.position.z=1;let _=new n(2,2),v=0,y=0,b=null,x=null,S=!0,C=f,w=p,T=new c({uniforms:{uPrev:{value:null},uResolution:{value:new t(1,1)},uFeed:{value:.054},uKill:{value:.062},uDA:{value:1},uDB:{value:.5},uSpeed:{value:1}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position,1.0); }`,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D uPrev;
      uniform vec2 uResolution;
      uniform float uFeed, uKill, uDA, uDB, uSpeed;
      void main() {
        vec2 t = 1.0 / uResolution;
        vec4 c  = texture2D(uPrev, vUv);
        // Weighted 9-point Laplacian (center -1, orthogonal 0.2, diagonal 0.05).
        // Stable at dt~1 for DA=1/DB=0.5 and avoids the checkerboard blow-up of
        // the simple 5-point stencil.
        vec4 lap = -c;
        lap += texture2D(uPrev, vUv + vec2(-t.x, 0.0)) * 0.2;
        lap += texture2D(uPrev, vUv + vec2( t.x, 0.0)) * 0.2;
        lap += texture2D(uPrev, vUv + vec2(0.0,  t.y)) * 0.2;
        lap += texture2D(uPrev, vUv + vec2(0.0, -t.y)) * 0.2;
        lap += texture2D(uPrev, vUv + vec2(-t.x,  t.y)) * 0.05;
        lap += texture2D(uPrev, vUv + vec2( t.x,  t.y)) * 0.05;
        lap += texture2D(uPrev, vUv + vec2(-t.x, -t.y)) * 0.05;
        lap += texture2D(uPrev, vUv + vec2( t.x, -t.y)) * 0.05;
        float a = c.r, b = c.g;
        float r = a * b * b;
        float dt = uSpeed;
        float na = a + (uDA * lap.r - r + uFeed * (1.0 - a)) * dt;
        float nb = b + (uDB * lap.g + r - (uKill + uFeed) * b) * dt;
        gl_FragColor = vec4(clamp(na, 0.0, 1.0), clamp(nb, 0.0, 1.0), 0.0, 1.0);
      }
    `}),E=new c({uniforms:{uTex:{value:null},uColorA:{value:new l(`#000a20`)},uColorB:{value:new l(`#40a0ff`)}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position,1.0); }`,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D uTex;
      uniform vec3 uColorA, uColorB;
      void main() {
        vec4 s = texture2D(uTex, vUv);
        float total = s.r + s.g;
        vec3 col = mix(uColorA, uColorB, total * 0.7);
        float inten = smoothstep(0.05, 0.6, total);
        gl_FragColor = vec4(col * inten, 1.0);
      }
    `}),D=new s;D.add(new i(_,E));let O=new i(_,T),k=new s;k.add(O);function A(e,t){let n=document.createElement(`canvas`);n.width=v,n.height=y;let r=n.getContext(`2d`),a=r.createImageData(v,y);for(let e=0;e<v*y;e++)a.data[e*4]=255,a.data[e*4+1]=Math.random()<.04?255:0,a.data[e*4+2]=0,a.data[e*4+3]=255;r.putImageData(a,0,0);let l=new o(n);l.minFilter=u,l.magFilter=u;let d=new c({uniforms:{uTex:{value:l}},vertexShader:`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position,1.0); }`,fragmentShader:`uniform sampler2D uTex; varying vec2 vUv; void main() { gl_FragColor = texture2D(uTex, vUv); }`}),f=new s;f.add(new i(_,d)),e.setRenderTarget(t),e.render(f,g),e.setRenderTarget(null),d.dispose(),l.dispose()}function j(t){b&&b.dispose(),x&&x.dispose(),v=Math.max(1,Math.floor(C*h)),y=Math.max(1,Math.floor(w*h));let n={minFilter:u,magFilter:u,format:d,type:r};b=new e(v,y,n),x=new e(v,y,n),T.uniforms.uResolution.value.set(v,y),A(t,b),E.uniforms.uTex.value=b.texture,S=!1}function M(e){T.uniforms.uPrev.value=b.texture,e.setRenderTarget(x),e.render(k,g),e.setRenderTarget(null);let t=b;b=x,x=t,E.uniforms.uTex.value=b.texture}return{uniforms:T.uniforms,controlDefs:[{label:`FEED`,type:`range`,min:`0.02`,max:`0.08`,step:`0.001`,value:`0.054`,on(e){T.uniforms.uFeed.value=e}},{label:`KILL`,type:`range`,min:`0.04`,max:`0.07`,step:`0.001`,value:`0.062`,on(e){T.uniforms.uKill.value=e}},{label:`DIFF A`,type:`range`,min:`0.5`,max:`1.2`,step:`0.01`,value:`1.0`,on(e){T.uniforms.uDA.value=e}},{label:`DIFF B`,type:`range`,min:`0.2`,max:`0.6`,step:`0.01`,value:`0.5`,on(e){T.uniforms.uDB.value=e}},{label:`SPEED`,type:`range`,min:`0.2`,max:`1.0`,step:`0.05`,value:`1.0`,on(e){T.uniforms.uSpeed.value=e}},{label:`BG`,type:`color`,value:`#000a20`,on(e){E.uniforms.uColorA.value.set(e)}},{label:`PATTERN`,type:`color`,value:`#40a0ff`,on(e){E.uniforms.uColorB.value.set(e)}}],setSize(e,t){C=e,w=t,S=!0},render(e){S&&j(e),M(e),e.render(D,g)},dispose(){b&&b.dispose(),x&&x.dispose(),_.dispose(),T.dispose(),E.dispose()}}}export{f as t};