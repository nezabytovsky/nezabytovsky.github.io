import{A as e,At as t,Dt as n,Et as r,Ot as i,X as a,Z as o,dt as s,ft as c,m as l,n as u,q as d,st as f}from"./three.module-CgB8PgLo.js";import{n as p,t as m}from"./Pass-VRfg2Jox.js";import{t as h}from"./OrbitControls-8GHwfl4_.js";import{t as g}from"./lil-gui.esm-BsdZdNnU.js";import{i as _,n as v,r as y,t as b}from"./UnrealBloomPass-eHEzDBjv.js";import{t as x}from"./main-DBBSXOc2.js";var S={name:`AfterimageShader`,uniforms:{damp:{value:.96},tOld:{value:null},tNew:{value:null}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float damp;

		uniform sampler2D tOld;
		uniform sampler2D tNew;

		varying vec2 vUv;

		vec4 when_gt( vec4 x, float y ) {

			return max( sign( x - y ), 0.0 );

		}

		void main() {

			vec4 texelOld = texture2D( tOld, vUv );
			vec4 texelNew = texture2D( tNew, vUv );

			texelOld *= damp * when_gt( texelOld, 0.1 );

			gl_FragColor = max(texelNew, texelOld);

		}`},C=class extends p{constructor(n=.96){super(),this.uniforms=r.clone(S.uniforms),this.damp=n,this.compFsMaterial=new c({uniforms:this.uniforms,vertexShader:S.vertexShader,fragmentShader:S.fragmentShader}),this.copyFsMaterial=new c({uniforms:r.clone(_.uniforms),vertexShader:_.vertexShader,fragmentShader:_.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this._textureComp=new t(window.innerWidth,window.innerHeight,{magFilter:d,type:e}),this._textureOld=new t(window.innerWidth,window.innerHeight,{magFilter:d,type:e}),this._compFsQuad=new m(this.compFsMaterial),this._copyFsQuad=new m(this.copyFsMaterial)}get damp(){return this.uniforms.damp.value}set damp(e){this.uniforms.damp.value=e}render(e,t,n){this.uniforms.tOld.value=this._textureOld.texture,this.uniforms.tNew.value=n.texture,e.setRenderTarget(this._textureComp),this._compFsQuad.render(e),this._copyFsQuad.material.uniforms.tDiffuse.value=this._textureComp.texture,this.renderToScreen?(e.setRenderTarget(null),this._copyFsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._copyFsQuad.render(e));let r=this._textureOld;this._textureOld=this._textureComp,this._textureComp=r}setSize(e,t){this._textureComp.setSize(e,t),this._textureOld.setSize(e,t)}dispose(){this._textureComp.dispose(),this._textureOld.dispose(),this.compFsMaterial.dispose(),this.copyFsMaterial.dispose(),this._compFsQuad.dispose(),this._copyFsQuad.dispose()}},w=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,T=x({reducedMotion:w}),E=T.params,D=new s;D.background=null;var O=new a(T.camera.fov,window.innerWidth/window.innerHeight,.1,100);O.position.set(...T.camera.position);var k=new u({antialias:!0,alpha:!0});k.setClearColor(0,0),k.setSize(window.innerWidth,window.innerHeight),k.setPixelRatio(Math.min(window.devicePixelRatio,2)),k.domElement.style.position=`fixed`,k.domElement.style.top=`0`,k.domElement.style.left=`0`,k.domElement.style.zIndex=`0`,document.body.appendChild(k.domElement);var A=new h(O,k.domElement);A.enableDamping=!0,A.dampingFactor=.08,A.autoRotate=!w,A.autoRotateSpeed=.25,A.target.set(...T.camera.target);var j=new y(k);j.addPass(new v(D,O));var M=new b(new n(window.innerWidth,window.innerHeight),E.bloom,.6,.1);j.addPass(M);var N=new C(E.trail);N.enabled=!w,j.addPass(N),T.objects.forEach(e=>D.add(e));function P(){let e=k.getDrawingBufferSize(new n).y;T.setPointScale(e)}P();var F=new n(-999,-999),I=new f,L=new i,R=new o,z=new i(0,0,-999),B=!1;function V(){O.getWorldDirection(L),R.setFromNormalAndCoplanarPoint(L,A.target)}function H(e){F.x=e.clientX/window.innerWidth*2-1,F.y=-(e.clientY/window.innerHeight)*2+1}k.domElement.addEventListener(`pointermove`,e=>{H(e),B=!0}),k.domElement.addEventListener(`pointerleave`,()=>{B=!1}),k.domElement.addEventListener(`pointerdown`,e=>{H(e),V(),I.setFromCamera(F,O);let t=new i;I.ray.intersectPlane(R,t)&&T.burst(t)});var U=new l;function W(){requestAnimationFrame(W),B&&(V(),I.setFromCamera(F,O),I.ray.intersectPlane(R,z));let e=U.getDelta();T.setPointer(z,B),T.update(U.elapsedTime,e),A.update(),j.render()}W();var G=new g({title:`Glow`});for(let e of T.controlDefs){let t=G.add(E,e.key,e.min,e.max,e.step).name(e.label);e.target===`bloom`&&t.onChange(e=>{M.strength=e}),e.target===`trail`&&t.onChange(e=>{N.uniforms.damp.value=e,N.enabled=e>.01})}G.close(),G.domElement.style.display=`none`,document.addEventListener(`keydown`,e=>{e.code===`KeyG`&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&(G.domElement.style.display=G.domElement.style.display===`none`?``:`none`)}),window.addEventListener(`resize`,()=>{O.aspect=window.innerWidth/window.innerHeight,O.updateProjectionMatrix(),k.setSize(window.innerWidth,window.innerHeight),j.setSize(window.innerWidth,window.innerHeight),P()});