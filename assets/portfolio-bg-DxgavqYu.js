import{X as e,c as t,dt as n,et as r,ft as i,h as a,n as o,s}from"./three.module-CgB8PgLo.js";var c=500,l=18,u=.04,d=.06,f=3,p=new t,m=new Float32Array(c*3),h=new Float32Array(c);for(let e=0;e<c;e++){let t=Math.random()*Math.PI*2,n=Math.sqrt(Math.random())*l,r=(Math.random()-.5)*8;m[e*3]=Math.cos(t)*n,m[e*3+1]=r,m[e*3+2]=Math.sin(t)*n,h[e]=Math.random()*Math.PI*2}p.setAttribute(`position`,new s(m,3)),p.setAttribute(`aSeed`,new s(h,1));var g=new i({uniforms:{uTime:{value:0},uRotateSpeed:{value:u},uRiseSpeed:{value:d},uPointSize:{value:f}},vertexShader:`
    attribute float aSeed;
    uniform float uTime;
    uniform float uRotateSpeed;
    uniform float uRiseSpeed;
    uniform float uPointSize;
    varying float vAlpha;
    void main() {
      vec3 pos = position;
      // Clockwise rotation around Y axis
      float angle = uTime * uRotateSpeed + aSeed * 0.1;
      float cosA = cos(angle);
      float sinA = sin(angle);
      float x = pos.x * cosA + pos.z * sinA;
      float z = -pos.x * sinA + pos.z * cosA;
      pos.x = x;
      pos.z = z;
      // Slow vertical drift
      pos.y += sin(uTime * uRiseSpeed + aSeed) * 0.3;
      // Twinkle
      float twinkle = 0.5 + 0.5 * sin(uTime * 0.5 + aSeed * 3.0);
      vAlpha = 0.2 + 0.4 * twinkle;
      vec4 mv = modelViewMatrix * vec4(pos, 1.0);
      float sizeVar = 1.0 + aSeed * 2.5;
      gl_PointSize = (uPointSize * (2.5 + sizeVar)) / -mv.z;
      gl_Position = projectionMatrix * mv;
    }
  `,fragmentShader:`
    varying float vAlpha;
    void main() {
      float d = length(gl_PointCoord - 0.5);
      float a = smoothstep(0.5, 0.0, d);
      gl_FragColor = vec4(1.0, 1.0, 1.0, a * vAlpha);
    }
  `,transparent:!0,blending:2,depthWrite:!1}),_=new r(p,g),v=new n;v.background=new a(328976);var y=new e(60,window.innerWidth/window.innerHeight,.1,100);y.position.set(0,0,16);var b=document.createElement(`canvas`),x=b.getContext(`webgl2`,{antialias:!0});if(x){let e=new o({canvas:b,context:x});e.setSize(window.innerWidth,window.innerHeight),e.setPixelRatio(Math.min(window.devicePixelRatio,2)),b.style.cssText=`position:fixed;top:0;left:0;z-index:0;`,document.body.prepend(b),v.add(_);let t=performance.now();function n(r){requestAnimationFrame(n),g.uniforms.uTime.value=(r-t)/1e3,e.render(v,y)}n(t),window.addEventListener(`resize`,()=>{y.aspect=window.innerWidth/window.innerHeight,y.updateProjectionMatrix(),e.setSize(window.innerWidth,window.innerHeight)})}