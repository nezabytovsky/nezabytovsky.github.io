import{n as e}from"../section-access-CzX6gOax.js";e.setup(),(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,k=1029,A=1030,j=1031,ee=1033,M=33776,N=33777,P=33778,F=33779,te=35840,ne=35841,re=35842,ie=35843,I=36196,ae=37492,oe=37496,L=37488,R=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,z=37812,pe=37813,me=37814,he=37815,ge=37816,_e=37817,ve=37818,ye=37819,be=37820,xe=37821,Se=36492,Ce=36494,we=36495,Te=36283,B=36284,Ee=36285,De=36286,Oe=2300,V=2301,ke=2302,H=2303,Ae=2400,je=2401,Me=2402,Ne=3200,Pe=`srgb`,Fe=`srgb-linear`,Ie=`linear`,Le=`srgb`,Re=7680,ze=35044,Be=35048,Ve=2e3;function He(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ue(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function We(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ge(){let e=We(`canvas`);return e.style.display=`block`,e}var Ke={};function qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Je(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function U(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function W(...e){e=Je(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Ye(...e){let t=e.join(` `);t in Ke||(Ke[t]=!0,U(...e))}function Xe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ze={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},Qe=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},$e=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),et=1234567,tt=Math.PI/180,nt=180/Math.PI;function rt(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return($e[e&255]+$e[e>>8&255]+$e[e>>16&255]+$e[e>>24&255]+`-`+$e[t&255]+$e[t>>8&255]+`-`+$e[t>>16&15|64]+$e[t>>24&255]+`-`+$e[n&63|128]+$e[n>>8&255]+`-`+$e[n>>16&255]+$e[n>>24&255]+$e[r&255]+$e[r>>8&255]+$e[r>>16&255]+$e[r>>24&255]).toLowerCase()}function it(e,t,n){return Math.max(t,Math.min(n,e))}function at(e,t){return(e%t+t)%t}function ot(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function st(e,t,n){return e===t?0:(n-e)/(t-e)}function ct(e,t,n){return(1-n)*e+n*t}function lt(e,t,n,r){return ct(e,t,1-Math.exp(-n*r))}function ut(e,t=1){return t-Math.abs(at(e,t*2)-t)}function dt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function ft(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function pt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function mt(e,t){return e+Math.random()*(t-e)}function ht(e){return e*(.5-Math.random())}function gt(e){e!==void 0&&(et=e);let t=et+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function _t(e){return e*tt}function vt(e){return e*nt}function yt(e){return!(e&e-1)&&e!==0}function bt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function xt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function St(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:U(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function Ct(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/4294967295;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/2147483647,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function wt(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*4294967295);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*2147483647);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var Tt={DEG2RAD:tt,RAD2DEG:nt,generateUUID:rt,clamp:it,euclideanModulo:at,mapLinear:ot,inverseLerp:st,lerp:ct,damp:lt,pingpong:ut,smoothstep:dt,smootherstep:ft,randInt:pt,randFloat:mt,randFloatSpread:ht,seededRandom:gt,degToRad:_t,radToDeg:vt,isPowerOfTwo:yt,ceilPowerOfTwo:bt,floorPowerOfTwo:xt,setQuaternionFromProperEuler:St,normalize:wt,denormalize:Ct},G=class e{static{e.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Et=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:U(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(it(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class e{static{e.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ot.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ot.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Dt.copy(this).projectOnVector(e),this.sub(Dt)}reflect(e){return this.sub(Dt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(it(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dt=new K,Ot=new Et,kt=class e{static{e.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(At.makeScale(e,t)),this}rotate(e){return this.premultiply(At.makeRotation(-e)),this}translate(e,t){return this.premultiply(At.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},At=new kt,jt=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mt=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nt(){let e={enabled:!0,workingColorSpace:Fe,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ft(e.r),e.g=Ft(e.g),e.b=Ft(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=It(e.r),e.g=It(e.g),e.b=It(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ie:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Ye(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Ye(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Fe]:{primaries:t,whitePoint:r,transfer:Ie,toXYZ:jt,fromXYZ:Mt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:t,whitePoint:r,transfer:Le,toXYZ:jt,fromXYZ:Mt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}}),e}var Pt=Nt();function Ft(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function It(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Lt,Rt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lt===void 0&&(Lt=We(`canvas`)),Lt.width=e.width,Lt.height=e.height;let t=Lt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Lt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=We(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ft(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ft(t[e]/255)*255):t[e]=Ft(t[e]);return{data:t,width:e.width,height:e.height}}return U(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},zt=0,Bt=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zt++}),this.uuid=rt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Vt(r[t].image)):e.push(Vt(r[t]))}else e=Vt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Vt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Rt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(U(`Texture: Unable to serialize Texture.`),{})}var Ht=0,Ut=new K,Wt=class e extends Qe{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ht++}),this.uuid=rt(),this.name=``,this.source=new Bt(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Ut).x}get height(){return this.source.getSize(Ut).y}get depth(){return this.source.getSize(Ut).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){U(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Wt.DEFAULT_IMAGE=null,Wt.DEFAULT_MAPPING=300,Wt.DEFAULT_ANISOTROPY=1;var Gt=class e{static{e.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=it(this.x,e.x,t.x),this.y=it(this.y,e.y,t.y),this.z=it(this.z,e.z,t.z),this.w=it(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=it(this.x,e,t),this.y=it(this.y,e,t),this.z=it(this.z,e,t),this.w=it(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(it(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kt=class extends Qe{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Gt(0,0,e,t),this.scissorTest=!1,this.viewport=new Gt(0,0,e,t),this.textures=[];let r=new Wt({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Bt(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this.multiview=e.multiview,this}dispose(){this.dispatchEvent({type:`dispose`})}},qt=class extends Kt{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Jt=class extends Wt{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Yt=class extends Wt{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Xt=class e{static{e.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinant()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinant()===0)return this.identity();let t=this.elements,n=e.elements,r=1/Zt.setFromMatrixColumn(e,0).length(),i=1/Zt.setFromMatrixColumn(e,1).length(),a=1/Zt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose($t,e,en)}lookAt(e,t,n){let r=this.elements;return rn.subVectors(e,t),rn.lengthSq()===0&&(rn.z=1),rn.normalize(),tn.crossVectors(n,rn),tn.lengthSq()===0&&(Math.abs(n.z)===1?rn.x+=1e-4:rn.z+=1e-4,rn.normalize(),tn.crossVectors(n,rn)),tn.normalize(),nn.crossVectors(rn,tn),r[0]=tn.x,r[4]=nn.x,r[8]=rn.x,r[1]=tn.y,r[5]=nn.y,r[9]=rn.y,r[2]=tn.z,r[6]=nn.z,r[10]=rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],P=r[11],F=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*ee+c*F,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*ee+f*F,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*ee+g*F,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*ee+b*F,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinant();if(i===0)return n.set(1,1,1),t.identity(),this;let a=Zt.set(r[0],r[1],r[2]).length(),o=Zt.set(r[4],r[5],r[6]).length(),s=Zt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Qt.copy(this);let c=1/a,l=1/o,u=1/s;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=l,Qt.elements[5]*=l,Qt.elements[6]*=l,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,t.setFromRotationMatrix(Qt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ve,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zt=new K,Qt=new Xt,$t=new K(0,0,0),en=new K(1,1,1),tn=new K,nn=new K,rn=new K,an=new Xt,on=new Et,sn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(it(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-it(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(it(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-it(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(it(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-it(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:U(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return an.makeRotationFromQuaternion(e),this.setFromRotationMatrix(an,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return on.setFromEuler(this),this.setFromQuaternion(on,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER=`XYZ`;var cn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ln=0,un=new K,dn=new Et,fn=new Xt,pn=new K,mn=new K,hn=new K,gn=new Et,_n=new K(1,0,0),vn=new K(0,1,0),yn=new K(0,0,1),bn={type:`added`},xn={type:`removed`},Sn={type:`childadded`,child:null},Cn={type:`childremoved`,child:null},wn=class e extends Qe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ln++}),this.uuid=rt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new sn,r=new Et,i=new K(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Xt},normalMatrix:{value:new kt}}),this.matrix=new Xt,this.matrixWorld=new Xt,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.multiply(dn),this}rotateOnWorldAxis(e,t){return dn.setFromAxisAngle(e,t),this.quaternion.premultiply(dn),this}rotateX(e){return this.rotateOnAxis(_n,e)}rotateY(e){return this.rotateOnAxis(vn,e)}rotateZ(e){return this.rotateOnAxis(yn,e)}translateOnAxis(e,t){return un.copy(e).applyQuaternion(this.quaternion),this.position.add(un.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(_n,e)}translateY(e){return this.translateOnAxis(vn,e)}translateZ(e){return this.translateOnAxis(yn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?pn.copy(e):pn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),mn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(mn,pn,this.up):fn.lookAt(pn,mn,this.up),this.quaternion.setFromRotationMatrix(fn),r&&(fn.extractRotation(r.matrixWorld),dn.setFromRotationMatrix(fn),this.quaternion.premultiply(dn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(W(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bn),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null):W(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(xn),Cn.child=e,this.dispatchEvent(Cn),Cn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bn),Sn.child=e,this.dispatchEvent(Sn),Sn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mn,e,hn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(mn,gn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),this.static!==!1&&(r.static=this.static),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material);if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};wn.DEFAULT_UP=new K(0,1,0),wn.DEFAULT_MATRIX_AUTO_UPDATE=!0,wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Tn=class extends wn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},En={type:`move`},Dn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(En)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Tn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},On={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kn={h:0,s:0,l:0},An={h:0,s:0,l:0};function jn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pe){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Pt.workingColorSpace){if(e=at(e,1),t=it(t,0,1),n=it(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=jn(i,r,e+1/3),this.g=jn(i,r,e),this.b=jn(i,r,e-1/3)}return Pt.colorSpaceToWorking(this,r),this}setStyle(e,t=Pe){function n(t){t!==void 0&&parseFloat(t)<1&&U(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:U(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);U(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pe){let n=On[e.toLowerCase()];return n===void 0?U(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ft(e.r),this.g=Ft(e.g),this.b=Ft(e.b),this}copyLinearToSRGB(e){return this.r=It(e.r),this.g=It(e.g),this.b=It(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pe){return Pt.workingToColorSpace(Mn.copy(this),e),Math.round(it(Mn.r*255,0,255))*65536+Math.round(it(Mn.g*255,0,255))*256+Math.round(it(Mn.b*255,0,255))}getHexString(e=Pe){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Pt.workingColorSpace){Pt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,r=Mn.g,i=Mn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Pt.workingColorSpace){return Pt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=Pe){Pt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,r=Mn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(kn),this.setHSL(kn.h+e,kn.s+t,kn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kn),e.getHSL(An);let n=ct(kn.h,An.h,t),r=ct(kn.s,An.s,t),i=ct(kn.l,An.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new q;q.NAMES=On;var Nn=class extends wn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Pn=new K,Fn=new K,In=new K,Ln=new K,Rn=new K,zn=new K,Bn=new K,Vn=new K,Hn=new K,Un=new K,Wn=new Gt,Gn=new Gt,Kn=new Gt,qn=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Pn.subVectors(e,t),r.cross(Pn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Pn.subVectors(r,t),Fn.subVectors(n,t),In.subVectors(e,t);let a=Pn.dot(Pn),o=Pn.dot(Fn),s=Pn.dot(In),c=Fn.dot(Fn),l=Fn.dot(In),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ln)!==null&&Ln.x>=0&&Ln.y>=0&&Ln.x+Ln.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Ln)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Ln.x),s.addScaledVector(a,Ln.y),s.addScaledVector(o,Ln.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Wn.setScalar(0),Gn.setScalar(0),Kn.setScalar(0),Wn.fromBufferAttribute(e,t),Gn.fromBufferAttribute(e,n),Kn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Wn,i.x),a.addScaledVector(Gn,i.y),a.addScaledVector(Kn,i.z),a}static isFrontFacing(e,t,n,r){return Pn.subVectors(n,t),Fn.subVectors(e,t),Pn.cross(Fn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Pn.subVectors(this.c,this.b),Fn.subVectors(this.a,this.b),Pn.cross(Fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Rn.subVectors(r,n),zn.subVectors(i,n),Vn.subVectors(e,n);let s=Rn.dot(Vn),c=zn.dot(Vn);if(s<=0&&c<=0)return t.copy(n);Hn.subVectors(e,r);let l=Rn.dot(Hn),u=zn.dot(Hn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(Rn,a);Un.subVectors(e,i);let f=Rn.dot(Un),p=zn.dot(Un);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(zn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Bn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Bn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Rn,a).addScaledVector(zn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Jn=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Xn):Xn.fromBufferAttribute(r,t),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Zn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Zn.copy(e.boundingBox)),Zn.applyMatrix4(e.matrixWorld),this.union(Zn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ir),ar.subVectors(this.max,ir),Qn.subVectors(e.a,ir),$n.subVectors(e.b,ir),er.subVectors(e.c,ir),tr.subVectors($n,Qn),nr.subVectors(er,$n),rr.subVectors(Qn,er);let t=[0,-tr.z,tr.y,0,-nr.z,nr.y,0,-rr.z,rr.y,tr.z,0,-tr.x,nr.z,0,-nr.x,rr.z,0,-rr.x,-tr.y,tr.x,0,-nr.y,nr.x,0,-rr.y,rr.x,0];return!cr(t,Qn,$n,er,ar)||(t=[1,0,0,0,1,0,0,0,1],!cr(t,Qn,$n,er,ar))?!1:(or.crossVectors(tr,nr),t=[or.x,or.y,or.z],cr(t,Qn,$n,er,ar))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Yn=[new K,new K,new K,new K,new K,new K,new K,new K],Xn=new K,Zn=new Jn,Qn=new K,$n=new K,er=new K,tr=new K,nr=new K,rr=new K,ir=new K,ar=new K,or=new K,sr=new K;function cr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){sr.fromArray(e,a);let o=i.x*Math.abs(sr.x)+i.y*Math.abs(sr.y)+i.z*Math.abs(sr.z),s=t.dot(sr),c=n.dot(sr),l=r.dot(sr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var lr=new K,ur=new G,dr=0,fr=class extends Qe{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=ze,this.updateRanges=[],this.gpuType=g,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ur.fromBufferAttribute(this,t),ur.applyMatrix3(e),this.setXY(t,ur.x,ur.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXYZ(t,lr.x,lr.y,lr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix4(e),this.setXYZ(t,lr.x,lr.y,lr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyNormalMatrix(e),this.setXYZ(t,lr.x,lr.y,lr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.transformDirection(e),this.setXYZ(t,lr.x,lr.y,lr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ct(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ct(t,this.array)),t}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ct(t,this.array)),t}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ct(t,this.array)),t}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ct(t,this.array)),t}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array),i=wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}dispose(){this.dispatchEvent({type:`dispose`})}},pr=class extends fr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},mr=class extends fr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},hr=class extends fr{constructor(e,t,n){super(new Float32Array(e),t,n)}},gr=new Jn,_r=new K,vr=new K,yr=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?gr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;_r.subVectors(e,this.center);let t=_r.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(_r,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(_r.copy(e.center).add(vr)),this.expandByPoint(_r.copy(e.center).sub(vr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},br=0,xr=new Xt,Sr=new wn,Cr=new K,wr=new Jn,Tr=new Jn,Er=new K,Dr=class e extends Qe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:br++}),this.uuid=rt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(He(e)?mr:pr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new kt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xr.makeRotationFromQuaternion(e),this.applyMatrix4(xr),this}rotateX(e){return xr.makeRotationX(e),this.applyMatrix4(xr),this}rotateY(e){return xr.makeRotationY(e),this.applyMatrix4(xr),this}rotateZ(e){return xr.makeRotationZ(e),this.applyMatrix4(xr),this}translate(e,t,n){return xr.makeTranslation(e,t,n),this.applyMatrix4(xr),this}scale(e,t,n){return xr.makeScale(e,t,n),this.applyMatrix4(xr),this}lookAt(e){return Sr.lookAt(e),Sr.updateMatrix(),this.applyMatrix4(Sr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new hr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&U(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];wr.setFromBufferAttribute(n),this.morphTargetsRelative?(Er.addVectors(this.boundingBox.min,wr.min),this.boundingBox.expandByPoint(Er),Er.addVectors(this.boundingBox.max,wr.max),this.boundingBox.expandByPoint(Er)):(this.boundingBox.expandByPoint(wr.min),this.boundingBox.expandByPoint(wr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&W(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new yr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)W(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(wr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Tr.setFromBufferAttribute(n),this.morphTargetsRelative?(Er.addVectors(wr.min,Tr.min),wr.expandByPoint(Er),Er.addVectors(wr.max,Tr.max),wr.expandByPoint(Er)):(wr.expandByPoint(Tr.min),wr.expandByPoint(Tr.max))}wr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Er.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Er));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Er.fromBufferAttribute(a,t),o&&(Cr.fromBufferAttribute(e,t),Er.add(Cr)),r=Math.max(r,n.distanceToSquared(Er))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&W(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){W(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new fr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let c=new K,l=new K,u=new K,d=new G,f=new G,p=new G,m=new K,h=new K;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new K,y=new K,b=new K,x=new K;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new fr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Er.fromBufferAttribute(e,t),Er.normalize(),e.setXYZ(t,Er.x,Er.y,Er.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new fr(a,r,i)}if(this.index===null)return U(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=ze,this.updateRanges=[],this.version=0,this.uuid=rt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=rt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},kr=new K,Ar=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyMatrix4(e),this.setXYZ(t,kr.x,kr.y,kr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.applyNormalMatrix(e),this.setXYZ(t,kr.x,kr.y,kr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kr.fromBufferAttribute(this,t),kr.transformDirection(e),this.setXYZ(t,kr.x,kr.y,kr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ct(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=wt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ct(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ct(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ct(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ct(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=wt(t,this.array),n=wt(n,this.array),r=wt(r,this.array),i=wt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){qe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new fr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){qe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},jr=0,Mr=class extends Qe{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jr++}),this.uuid=rt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Re,this.stencilZFail=Re,this.stencilZPass=Re,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){U(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?U(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.allowOverride===!1&&(n.allowOverride=!1),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Nr=class extends Mr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Pr,Fr=new K,Ir=new K,Lr=new K,Rr=new G,zr=new G,Br=new Xt,Vr=new K,Hr=new K,Ur=new K,Wr=new G,Gr=new G,Kr=new G,qr=class extends wn{constructor(e=new Nr){if(super(),this.isSprite=!0,this.type=`Sprite`,Pr===void 0){Pr=new Dr;let e=new Or(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Pr.setIndex([0,1,2,0,2,3]),Pr.setAttribute(`position`,new Ar(e,3,0,!1)),Pr.setAttribute(`uv`,new Ar(e,2,3,!1))}this.geometry=Pr,this.material=e,this.center=new G(.5,.5),this.count=1}raycast(e,t){e.camera===null&&W(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Ir.setFromMatrixScale(this.matrixWorld),Br.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Lr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ir.multiplyScalar(-Lr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Jr(Vr.set(-.5,-.5,0),Lr,a,Ir,r,i),Jr(Hr.set(.5,-.5,0),Lr,a,Ir,r,i),Jr(Ur.set(.5,.5,0),Lr,a,Ir,r,i),Wr.set(0,0),Gr.set(1,0),Kr.set(1,1);let o=e.ray.intersectTriangle(Vr,Hr,Ur,!1,Fr);if(o===null&&(Jr(Hr.set(-.5,.5,0),Lr,a,Ir,r,i),Gr.set(0,1),o=e.ray.intersectTriangle(Vr,Ur,Hr,!1,Fr),o===null))return;let s=e.ray.origin.distanceTo(Fr);s<e.near||s>e.far||t.push({distance:s,point:Fr.clone(),uv:qn.getInterpolation(Fr,Vr,Hr,Ur,Wr,Gr,Kr,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Jr(e,t,n,r,i,a){Rr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?zr.copy(Rr):(zr.x=a*Rr.x-i*Rr.y,zr.y=i*Rr.x+a*Rr.y),e.copy(t),e.x+=zr.x,e.y+=zr.y,e.applyMatrix4(Br)}var Yr=new K,Xr=new K,Zr=new K,Qr=new K,$r=new K,ei=new K,ti=new K,ni=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Yr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Yr.copy(this.origin).addScaledVector(this.direction,t),Yr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Xr.copy(e).add(t).multiplyScalar(.5),Zr.copy(t).sub(e).normalize(),Qr.copy(this.origin).sub(Xr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Zr),o=Qr.dot(this.direction),s=-Qr.dot(Zr),c=Qr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0)if(u=a*s-o,d=a*o-s,p=i*l,u>=0)if(d>=-p)if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c);else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Xr).addScaledVector(Zr,d),f}intersectSphere(e,t){Yr.subVectors(e.center,this.origin);let n=Yr.dot(this.direction),r=Yr.dot(Yr)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Yr)!==null}intersectTriangle(e,t,n,r,i){$r.subVectors(t,e),ei.subVectors(n,e),ti.crossVectors($r,ei);let a=this.direction.dot(ti),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Qr.subVectors(this.origin,e);let s=o*this.direction.dot(ei.crossVectors(Qr,ei));if(s<0)return null;let c=o*this.direction.dot($r.cross(Qr));if(c<0||s+c>a)return null;let l=-o*Qr.dot(ti);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ri=class extends Mr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ii=new Xt,ai=new ni,oi=new yr,si=new K,ci=new K,li=new K,ui=new K,di=new K,fi=new K,pi=new K,mi=new K,hi=class extends wn{constructor(e=new Dr,t=new ri){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){fi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(di.fromBufferAttribute(s,e),a?fi.addScaledVector(di,r):fi.addScaledVector(di.sub(t),r))}t.add(fi)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),oi.copy(n.boundingSphere),oi.applyMatrix4(i),ai.copy(e.ray).recast(e.near),oi.containsPoint(ai.origin)===!1&&(ai.intersectSphere(oi,si)===null||ai.origin.distanceToSquared(si)>(e.far-e.near)**2)||(ii.copy(i).invert(),ai.copy(e.ray).applyMatrix4(ii),(n.boundingBox===null||ai.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ai)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null)if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=_i(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=_i(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}else if(s!==void 0)if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=_i(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=_i(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}};function gi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;mi.copy(s),mi.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(mi);return l<n.near||l>n.far?null:{distance:l,point:mi.clone(),object:e}}function _i(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ci),e.getVertexPosition(c,li),e.getVertexPosition(l,ui);let u=gi(e,t,n,r,ci,li,ui,pi);if(u){let e=new K;qn.getBarycoord(pi,ci,li,ui,e),i&&(u.uv=qn.getInterpolatedAttribute(i,s,c,l,e,new G)),a&&(u.uv1=qn.getInterpolatedAttribute(a,s,c,l,e,new G)),o&&(u.normal=qn.getInterpolatedAttribute(o,s,c,l,e,new K),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new K,materialIndex:0};qn.getNormal(ci,li,ui,t.normal),u.face=t,u.barycoord=e}return u}var vi=class extends Wt{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yi=class extends fr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},bi=new Xt,xi=new Xt,Si=[],Ci=new Jn,wi=new Xt,Ti=new hi,Ei=new yr,Di=class extends hi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new yi(new Float32Array(n*16),16),this.previousInstanceMatrix=null,this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,wi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),Ci.copy(e.boundingBox).applyMatrix4(bi),this.boundingBox.union(Ci)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new yr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,bi),Ei.copy(e.boundingSphere).applyMatrix4(bi),this.boundingSphere.union(Ei)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.previousInstanceMatrix!==null&&(this.previousInstanceMatrix=e.previousInstanceMatrix.clone()),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ti.geometry=this.geometry,Ti.material=this.material,Ti.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ei.copy(this.boundingSphere),Ei.applyMatrix4(n),e.ray.intersectsSphere(Ei)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,bi),xi.multiplyMatrices(n,bi),Ti.matrixWorld=xi,Ti.raycast(e,Si);for(let e=0,n=Si.length;e<n;e++){let n=Si[e];n.instanceId=i,n.object=this,t.push(n)}Si.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new yi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vi(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){this.dispatchEvent({type:`dispose`}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Oi=new K,ki=new K,Ai=new kt,ji=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Oi.subVectors(n,t).cross(ki.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(Oi),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ai.getNormalMatrix(e),r=this.coplanarPoint(Oi).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Mi=new yr,Ni=new G(.5,.5),Pi=new K,Fi=class{constructor(e=new ji,t=new ji,n=new ji,r=new ji,i=new ji,a=new ji){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ve,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Mi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Mi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Mi)}intersectsSprite(e){return Mi.center.set(0,0,0),Mi.radius=.7071067811865476+Ni.distanceTo(e.center),Mi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Mi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Pi.x=r.normal.x>0?e.max.x:e.min.x,Pi.y=r.normal.y>0?e.max.y:e.min.y,Pi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ii=class extends Mr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Li=new Xt,Ri=new ni,zi=new yr,Bi=new K,Vi=class extends wn{constructor(e=new Dr,t=new Ii){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zi.copy(n.boundingSphere),zi.applyMatrix4(r),zi.radius+=i,e.ray.intersectsSphere(zi)===!1)return;Li.copy(r).invert(),Ri.copy(e.ray).applyMatrix4(Li);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Bi.fromBufferAttribute(l,n),Hi(Bi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Bi.fromBufferAttribute(l,a),Hi(Bi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Hi(e,t,n,r,i,a,o){let s=Ri.distanceSqToPoint(e);if(s<n){let n=new K;Ri.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ui=class extends Wt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Wi=class extends Wt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Gi=class extends Wt{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Bt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ki=class extends Gi{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},qi=class extends Wt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ji=class e extends Dr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new hr(c,3)),this.setAttribute(`normal`,new hr(l,3)),this.setAttribute(`uv`,new hr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Yi=class e extends Dr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new hr(a,3)),this.setAttribute(`normal`,new hr(o,3)),this.setAttribute(`uv`,new hr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xi=class e extends Dr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new hr(u,3)),this.setAttribute(`normal`,new hr(d,3)),this.setAttribute(`uv`,new hr(f,2));function _(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Zi=class e extends Xi{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Qi=class e extends Dr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new hr(i,3)),this.setAttribute(`normal`,new hr(i.slice(),3)),this.setAttribute(`uv`,new hr(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},$i=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){U(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new G:new K);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new Xt;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(it(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(it(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ea=class extends $i{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ta=class extends ea{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function na(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var ra=new K,ia=new K,aa=new na,oa=new na,sa=new na,ca=class extends $i{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ia.subVectors(r[0],r[1]).add(r[0]),c=ia);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(ra.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=ra),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),aa.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),oa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),sa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(aa.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),oa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),sa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(aa.calc(s),oa.calc(s),sa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function la(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ua(e,t){let n=1-e;return n*n*t}function da(e,t){return 2*(1-e)*e*t}function fa(e,t){return e*e*t}function pa(e,t,n,r){return ua(e,t)+da(e,n)+fa(e,r)}function ma(e,t){let n=1-e;return n*n*n*t}function ha(e,t){let n=1-e;return 3*n*n*e*t}function ga(e,t){return 3*(1-e)*e*e*t}function _a(e,t){return e*e*e*t}function va(e,t,n,r,i){return ma(e,t)+ha(e,n)+ga(e,r)+_a(e,i)}var ya=class extends $i{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(va(e,r.x,i.x,a.x,o.x),va(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ba=class extends $i{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(va(e,r.x,i.x,a.x,o.x),va(e,r.y,i.y,a.y,o.y),va(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xa=class extends $i{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends $i{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends $i{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pa(e,r.x,i.x,a.x),pa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wa=class extends $i{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(pa(e,r.x,i.x,a.x),pa(e,r.y,i.y,a.y),pa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends $i{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(la(o,s.x,c.x,l.x,u.x),la(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},Ea=Object.freeze({__proto__:null,ArcCurve:ta,CatmullRomCurve3:ca,CubicBezierCurve:ya,CubicBezierCurve3:ba,EllipseCurve:ea,LineCurve:xa,LineCurve3:Sa,QuadraticBezierCurve:Ca,QuadraticBezierCurve3:wa,SplineCurve:Ta}),Da=class extends $i{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new Ea[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new Ea[n.type]().fromJSON(n))}return this}},Oa=class extends Da{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new xa(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Ca(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new ya(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new Ta([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ea(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ka=class extends Oa{constructor(e){super(e),this.uuid=rt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new Oa().fromJSON(n))}return this}};function Aa(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ja(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ra(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return Na(a,o,n,s,c,l,0),o}function ja(e,t,n,r,i){let a;if(i===co(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ao(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ao(i/r|0,e[i],e[i+1],a);return a&&Za(a,a.next)&&(oo(a),a=a.next),a}function Ma(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Za(n,n.next)||Xa(n.prev,n,n.next)===0)){if(oo(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function Na(e,t,n,r,i,a,o){if(!e)return;!o&&a&&Ua(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Fa(e,r,i,a):Pa(e))t.push(c.i,e.i,l.i),oo(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=Ia(Ma(e),t),Na(e,t,n,r,i,a,2)):o===2&&La(e,t,n,r,i,a):Na(Ma(e),t,n,r,i,a,1);break}}}function Pa(e){let t=e.prev,n=e,r=e.next;if(Xa(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ja(i,s,a,c,o,l,m.x,m.y)&&Xa(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Fa(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Xa(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Ga(p,m,t,n,r),v=Ga(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ja(s,u,c,d,l,f,y.x,y.y)&&Xa(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ja(s,u,c,d,l,f,b.x,b.y)&&Xa(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ja(s,u,c,d,l,f,y.x,y.y)&&Xa(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ja(s,u,c,d,l,f,b.x,b.y)&&Xa(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function Ia(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Za(r,i)&&Qa(r,n,n.next,i)&&no(r,i)&&no(i,r)&&(t.push(r.i,n.i,i.i),oo(n),oo(n.next),n=e=i),n=n.next}while(n!==e);return Ma(n)}function La(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ya(o,e)){let s=io(o,e);o=Ma(o,o.next),s=Ma(s,s.next),Na(o,t,n,r,i,a,0),Na(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ra(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ja(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Ka(o))}i.sort(za);for(let e=0;e<i.length;e++)n=Ba(i[e],n);return n}function za(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Ba(e,t){let n=Va(e,t);if(!n)return t;let r=io(n,e);return Ma(r,r.next),Ma(n,n.next)}function Va(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Za(e,n))return n;do{if(Za(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&qa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);no(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Ha(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Ha(e,t){return Xa(e.prev,e,t.prev)<0&&Xa(t.next,e,e.next)<0}function Ua(e,t,n,r){let i=e;do i.z===0&&(i.z=Ga(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Wa(i)}function Wa(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Ga(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,e|t<<1}function Ka(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function qa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ja(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&qa(e,t,n,r,i,a,o,s)}function Ya(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!to(e,t)&&(no(e,t)&&no(t,e)&&ro(e,t)&&(Xa(e.prev,e,t.prev)||Xa(e,t.prev,t))||Za(e,t)&&Xa(e.prev,e,e.next)>0&&Xa(t.prev,t,t.next)>0)}function Xa(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Za(e,t){return e.x===t.x&&e.y===t.y}function Qa(e,t,n,r){let i=eo(Xa(e,t,n)),a=eo(Xa(e,t,r)),o=eo(Xa(n,r,e)),s=eo(Xa(n,r,t));return!!(i!==a&&o!==s||i===0&&$a(e,n,t)||a===0&&$a(e,r,t)||o===0&&$a(n,e,r)||s===0&&$a(n,t,r))}function $a(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function eo(e){return e>0?1:e<0?-1:0}function to(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Qa(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function no(e,t){return Xa(e.prev,e,e.next)<0?Xa(e,t,e.next)>=0&&Xa(e,e.prev,t)>=0:Xa(e,t,e.prev)<0||Xa(e,e.next,t)<0}function ro(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function io(e,t){let n=so(e.i,e.x,e.y),r=so(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ao(e,t,n,r){let i=so(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function oo(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function so(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function co(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var lo=class{static triangulate(e,t,n=2){return Aa(e,t,n)}},uo=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];fo(e),po(n,e);let a=e.length;t.forEach(fo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,po(n,t[e]);let o=lo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function fo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function po(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var mo=class e extends Dr{constructor(e=new ka([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++){let n=e[t];a(n)}this.setAttribute(`position`,new hr(r,3)),this.setAttribute(`uv`,new hr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ho:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!uo.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];uo.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||W(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let P;if(p===0)P=uo.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);I(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);I(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=uo.triangulateShape(e,t)}let F=P.length,te=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],te):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),I(x.x,x.y,x.z)):I(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],te):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),I(x.x,x.y,x.z)):I(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);I(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?I(i.x,i.y+g[s-1].y,g[s-1].x+n):I(i.x,i.y,c+n)}}}ne(),re();function ne(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<F;e++){let n=P[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<F;e++){let n=P[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<F;e++){let t=P[e];ae(t[2],t[1],t[0])}for(let e=0;e<F;e++){let t=P[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function re(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function I(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);R(o[0]),R(o[1]),R(o[2])}function oe(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);R(s[0]),R(s[1]),R(s[3]),R(s[1]),R(s[2]),R(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function R(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return go(t,n,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Ea[i.type]().fromJSON(i)),new e(r,t.options)}},ho={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}};function go(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var _o=class e extends Qi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},vo=class e extends Qi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},yo=class e extends Dr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new hr(p,3)),this.setAttribute(`normal`,new hr(m,3)),this.setAttribute(`uv`,new hr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bo=class e extends Dr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new hr(s,3)),this.setAttribute(`normal`,new hr(c,3)),this.setAttribute(`uv`,new hr(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},xo=class e extends Dr{constructor(e=new ka([new G(0,.5),new G(-.5,-.5),new G(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new hr(r,3)),this.setAttribute(`normal`,new hr(i,3)),this.setAttribute(`uv`,new hr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;uo.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];uo.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=uo.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return So(t,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function So(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Co=class e extends Dr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new hr(p,3)),this.setAttribute(`normal`,new hr(m,3)),this.setAttribute(`uv`,new hr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},wo=class e extends Dr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new hr(c,3)),this.setAttribute(`normal`,new hr(l,3)),this.setAttribute(`uv`,new hr(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},To=class e extends Dr{constructor(e=new wa(new K(-1,-1,0),new K(-1,1,0),new K(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new K,s=new K,c=new G,l=new K,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new hr(u,3)),this.setAttribute(`normal`,new hr(d,3)),this.setAttribute(`uv`,new hr(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new Ea[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Eo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Oo(i))i.isRenderTargetTexture?(U(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i))if(Oo(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice();else t[n][r]=i}}return t}function Do(e){let t={};for(let n=0;n<e.length;n++){let r=Eo(e[n]);for(let e in r)t[e]=r[e]}return t}function Oo(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function ko(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ao(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Pt.workingColorSpace}var jo={clone:Eo,merge:Do},Mo=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,No=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Po=class extends Mr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mo,this.fragmentShader=No,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Eo(e.uniforms),this.uniformsGroups=ko(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Fo=class extends Po{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Io=class extends Mr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Lo=class extends Mr{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new q(16777215),this.specular=new q(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ro=class extends Mr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zo=class extends Mr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Ne,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Bo=class extends Mr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}var Ho=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},Uo=class extends Ho{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ae,endingEnd:Ae}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case je:i=e,o=2*t-n;break;case Me:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case je:a=e,s=2*n-t;break;case Me:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Wo=class extends Ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},Go=class extends Ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ko=class extends Ho{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.settings||this.DefaultSettings_,u=l.inTangents,d=l.outTangents;if(!u||!d){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let f=o*2,p=e-1;for(let l=0;l!==o;++l){let o=a[c+l],m=a[s+l],h=p*f+l*2,g=d[h],_=d[h+1],v=e*f+l*2,y=u[v],b=u[v+1],x=(n-t)/(r-t),S,C,w,T,E;for(let e=0;e<8;e++){S=x*x,C=S*x,w=1-x,T=w*w,E=T*w;let e=E*t+3*T*x*g+3*w*S*y+C*r-n;if(Math.abs(e)<1e-10)break;let i=3*T*(g-t)+6*w*x*(y-g)+3*S*(r-y);if(Math.abs(i)<1e-10)break;x-=e/i,x=Math.max(0,Math.min(1,x))}i[l]=E*o+3*T*x*_+3*w*S*b+C*m}return i}},qo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=Vo(t,this.TimeBufferType),this.values=Vo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vo(e.times,Array),values:Vo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Go(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ko(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.settings=this.settings),t}setInterpolation(e){let t;switch(e){case Oe:t=this.InterpolantFactoryMethodDiscrete;break;case V:t=this.InterpolantFactoryMethodLinear;break;case ke:t=this.InterpolantFactoryMethodSmooth;break;case H:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t);return U(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oe;case this.InterpolantFactoryMethodLinear:return V;case this.InterpolantFactoryMethodSmooth:return ke;case this.InterpolantFactoryMethodBezier:return H}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(W(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(W(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){W(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){W(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Ue(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){W(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ke,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0]))if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};qo.prototype.ValueTypeName=``,qo.prototype.TimeBufferType=Float32Array,qo.prototype.ValueBufferType=Float32Array,qo.prototype.DefaultInterpolation=V;var Jo=class extends qo{constructor(e,t,n){super(e,t,n)}};Jo.prototype.ValueTypeName=`bool`,Jo.prototype.ValueBufferType=Array,Jo.prototype.DefaultInterpolation=Oe,Jo.prototype.InterpolantFactoryMethodLinear=void 0,Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends qo{constructor(e,t,n,r){super(e,t,n,r)}};Yo.prototype.ValueTypeName=`color`;var Xo=class extends qo{constructor(e,t,n,r){super(e,t,n,r)}};Xo.prototype.ValueTypeName=`number`;var Zo=class extends Ho{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Et.slerpFlat(i,0,a,c-o,a,c,s);return i}},Qo=class extends qo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Zo(this.times,this.values,this.getValueSize(),e)}};Qo.prototype.ValueTypeName=`quaternion`,Qo.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends qo{constructor(e,t,n){super(e,t,n)}};$o.prototype.ValueTypeName=`string`,$o.prototype.ValueBufferType=Array,$o.prototype.DefaultInterpolation=Oe,$o.prototype.InterpolantFactoryMethodLinear=void 0,$o.prototype.InterpolantFactoryMethodSmooth=void 0;var es=class extends qo{constructor(e,t,n,r){super(e,t,n,r)}};es.prototype.ValueTypeName=`vector`;var ts=class extends wn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}dispose(){this.dispatchEvent({type:`dispose`})}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},ns=class extends ts{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},rs=new Xt,is=new K,as=new K,os=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new Xt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fi,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new Gt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;is.setFromMatrixPosition(e.matrixWorld),t.position.copy(is),as.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(as),t.updateMatrixWorld(),rs.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(rs,t.coordinateSystem,t.reversedDepth),t.coordinateSystem===2001||t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(rs)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ss=new K,cs=new Et,ls=new K,us=class extends wn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new Xt,this.projectionMatrix=new Xt,this.projectionMatrixInverse=new Xt,this.coordinateSystem=Ve,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ss,cs,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,cs,ls.set(1,1,1)).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorld.decompose(ss,cs,ls),ls.x===1&&ls.y===1&&ls.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ss,cs,ls.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ds=new K,fs=new G,ps=new G,ms=class extends us{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nt*2*Math.atan(Math.tan(tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ds.x,ds.y).multiplyScalar(-e/ds.z),ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ds.x,ds.y).multiplyScalar(-e/ds.z)}getViewSize(e,t){return this.getViewBounds(e,fs,ps),t.subVectors(ps,fs)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},hs=class extends us{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},gs=class extends os{constructor(){super(new hs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_s=class extends ts{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(wn.DEFAULT_UP),this.updateMatrix(),this.target=new wn,this.shadow=new gs}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},vs=-90,ys=1,bs=class extends wn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new ms(vs,ys,e,t);r.layers=this.layers,this.add(r);let i=new ms(vs,ys,e,t);i.layers=this.layers,this.add(i);let a=new ms(vs,ys,e,t);a.layers=this.layers,this.add(a);let o=new ms(vs,ys,e,t);o.layers=this.layers,this.add(o);let s=new ms(vs,ys,e,t);s.layers=this.layers,this.add(s);let c=new ms(vs,ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},xs=class extends ms{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},Ss=`\\[\\]\\.:\\/`,Cs=RegExp(`[\\[\\]\\.:\\/]`,`g`),ws=`[^\\[\\]\\.:\\/]`,Ts=`[^`+Ss.replace(`\\.`,``)+`]`,Es=`((?:WC+[\\/:])*)`.replace(`WC`,ws),Ds=`(WCOD+)?`.replace(`WCOD`,Ts),Os=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ws),ks=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ws),As=RegExp(`^`+Es+Ds+Os+ks+`$`),js=[`material`,`materials`,`bones`,`map`],Ms=class{constructor(e,t,n){let r=n||Ns.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ns=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Cs,``)}static parseTrackName(e){let t=As.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);js.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){U(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){W(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){W(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){W(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){W(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){W(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){W(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;W(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){W(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ns.Composite=Ms,Ns.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Ns.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Ns.prototype.GetterByBindingType=[Ns.prototype._getValue_direct,Ns.prototype._getValue_array,Ns.prototype._getValue_arrayElement,Ns.prototype._getValue_toArray],Ns.prototype.SetterByBindingTypeAndVersioning=[[Ns.prototype._setValue_direct,Ns.prototype._setValue_direct_setNeedsUpdate,Ns.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ns.prototype._setValue_array,Ns.prototype._setValue_array_setNeedsUpdate,Ns.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ns.prototype._setValue_arrayElement,Ns.prototype._setValue_arrayElement_setNeedsUpdate,Ns.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ns.prototype._setValue_fromArray,Ns.prototype._setValue_fromArray_setNeedsUpdate,Ns.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class e{static{e.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function Ps(e,t,n,r){let i=Fs(r);switch(n){case C:return e*t;case O:return e*t/i.components*i.byteLength;case k:return e*t/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case j:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:return e*t*4/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case M:case N:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case P:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ne:case ie:return Math.max(e,16)*Math.max(t,8)/4;case te:case re:return Math.max(e,8)*Math.max(t,8)/2;case I:case ae:case L:case R:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case se:case ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case z:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pe:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ge:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case be:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Se:case Ce:case we:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Te:case B:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Fs(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`184`}})),typeof window<`u`&&(window.__THREE__?U(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`184`);function Is(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ls(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Rs={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
		vec3 iridescenceFresnelDielectric;
		vec3 iridescenceFresnelMetallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = texture2D( dfgLUT, vec2( material.roughness, dotNV ) ).rg;
	vec2 dfgL = texture2D( dfgLUT, vec2( material.roughness, dotNL ) ).rg;
	vec3 FssEss_V = material.specularColorBlended * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColorBlended * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColorBlended + ( 1.0 - material.specularColorBlended ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnelDielectric, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceFresnelMetallic, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( geometryNormal, geometryViewDir, material.diffuseColor, material.specularF90, material.roughness, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( material.iridescenceFresnelDielectric, material.iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = inverseTransformDirection( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new q(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new K},probesMax:{value:new K},probesResolution:{value:new K}},points:{diffuse:{value:new q(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new q(16777215)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},zs={basic:{uniforms:Do([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Rs.meshbasic_vert,fragmentShader:Rs.meshbasic_frag},lambert:{uniforms:Do([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Rs.meshlambert_vert,fragmentShader:Rs.meshlambert_frag},phong:{uniforms:Do([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Rs.meshphong_vert,fragmentShader:Rs.meshphong_frag},standard:{uniforms:Do([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Rs.meshphysical_vert,fragmentShader:Rs.meshphysical_frag},toon:{uniforms:Do([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new q(0)}}]),vertexShader:Rs.meshtoon_vert,fragmentShader:Rs.meshtoon_frag},matcap:{uniforms:Do([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Rs.meshmatcap_vert,fragmentShader:Rs.meshmatcap_frag},points:{uniforms:Do([J.points,J.fog]),vertexShader:Rs.points_vert,fragmentShader:Rs.points_frag},dashed:{uniforms:Do([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Rs.linedashed_vert,fragmentShader:Rs.linedashed_frag},depth:{uniforms:Do([J.common,J.displacementmap]),vertexShader:Rs.depth_vert,fragmentShader:Rs.depth_frag},normal:{uniforms:Do([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Rs.meshnormal_vert,fragmentShader:Rs.meshnormal_frag},sprite:{uniforms:Do([J.sprite,J.fog]),vertexShader:Rs.sprite_vert,fragmentShader:Rs.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Rs.background_vert,fragmentShader:Rs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Rs.backgroundCube_vert,fragmentShader:Rs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Rs.cube_vert,fragmentShader:Rs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Rs.equirect_vert,fragmentShader:Rs.equirect_frag},distance:{uniforms:Do([J.common,J.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Rs.distance_vert,fragmentShader:Rs.distance_frag},shadow:{uniforms:Do([J.lights,J.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Rs.shadow_vert,fragmentShader:Rs.shadow_frag}};zs.physical={uniforms:Do([zs.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Rs.meshphysical_vert,fragmentShader:Rs.meshphysical_frag};var Bs={r:0,b:0,g:0},Vs=new Xt,Hs=new kt;Hs.set(-1,0,0,0,1,0,0,0,1);function Us(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new hi(new Ji(1,1,1),new Po({name:`BackgroundCubeMaterial`,uniforms:Eo(zs.backgroundCube.uniforms),vertexShader:zs.backgroundCube.vertexShader,fragmentShader:zs.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Vs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Hs),l.material.toneMapped=Pt.getTransfer(i.colorSpace)!==Le,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new hi(new yo(2,2),new Po({name:`BackgroundMaterial`,uniforms:Eo(zs.background.uniforms),vertexShader:zs.background.vertexShader,fragmentShader:zs.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Pt.getTransfer(i.colorSpace)!==Le,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Bs,Ao(e)),n.buffers.color.setClear(Bs.r,Bs.g,Bs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Ws(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Gs(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Ks(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(U(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&f===!1&&U(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function qs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ji,s=new kt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Js=4,Ys=[.125,.215,.35,.446,.526,.582],Xs=20,Zs=256,Qs=new hs,$s=new q,ec=null,tc=0,nc=0,rc=!1,ic=new K,ac=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ic}=i;ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=fc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=dc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ec,tc,nc),this._renderer.xr.enabled=rc,e.scissorTest=!1,cc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ec=this._renderer.getRenderTarget(),tc=this._renderer.getActiveCubeFace(),nc=this._renderer.getActiveMipmapLevel(),rc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:s,minFilter:s,generateMipmaps:!1,type:_,format:T,colorSpace:Fe,depthBuffer:!1},r=sc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=sc(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=oc(r)),this._blurMaterial=uc(r,e,t),this._ggxMaterial=lc(r,e,t)}return r}_compileMaterial(e){let t=new hi(new Dr,e);this._renderer.compile(t,Qs)}_sceneToCubeUV(e,t,n,r,i){let a=new ms(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor($s),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new hi(new Ji,new ri({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy($s),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;cc(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=fc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=dc());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;cc(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,Qs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(0+c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-Js?n-d+Js:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,cc(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,Qs),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,cc(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,Qs)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&W(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):Xs;m>Xs&&U(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Xs}`);let h=[],g=0;for(let e=0;e<Xs;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];cc(t,3*v*(r>_-Js?r-_+Js:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,Qs)}};function oc(e){let t=[],n=[],r=[],i=e,a=e-Js+1+Ys.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-Js?s=Ys[o-e+Js-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Dr;h.setAttribute(`position`,new fr(f,3)),h.setAttribute(`uv`,new fr(p,2)),h.setAttribute(`faceIndex`,new fr(m,1)),r.push(new hi(h,null)),i>Js&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function sc(e,t,n){let r=new qt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function cc(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function lc(e,t,n){return new Po({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:Zs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:pc(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function uc(e,t,n){let r=new Float32Array(Xs),i=new K(0,1,0);return new Po({name:`SphericalGaussianBlur`,defines:{n:Xs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function dc(){return new Po({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function fc(){return new Po({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function pc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}var mc=class extends qt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ui(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Ji(5,5,5),i=new Po({name:`CubemapFromEquirect`,uniforms:Eo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new hi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new bs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function hc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new mc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ac(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ac(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function gc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ye(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _c(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?mr:pr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function vc(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function yc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:W(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function bc(e,t,n){let r=new WeakMap,i=new Gt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new Jt(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new G(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function xc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Sc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Cc(e,t,n,r,i){let a=new qt(t,n,{type:e,depthBuffer:r,stencilBuffer:i,depthTexture:r?new Gi(t,n):void 0}),o=new qt(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),s=new Dr;s.setAttribute(`position`,new hr([-1,3,0,-1,-1,0,3,-1,0],3)),s.setAttribute(`uv`,new hr([0,2,0,0,2,0],2));let c=new Fo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),l=new hi(s,c),u=new hs(-1,1,1,-1,0,1),d=null,f=null,p=!1,m,h=null,g=[],v=!1;this.setSize=function(e,t){a.setSize(e,t),o.setSize(e,t);for(let n=0;n<g.length;n++){let r=g[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){g=e,v=g.length>0&&g[0].isRenderPass===!0;let t=a.width,n=a.height;for(let e=0;e<g.length;e++){let r=g[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(p||e.toneMapping===0&&g.length===0)return!1;if(h=t,t!==null){let e=t.width,n=t.height;(a.width!==e||a.height!==n)&&this.setSize(e,n)}return v===!1&&e.setRenderTarget(a),m=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return v},this.end=function(e,t){e.toneMapping=m,p=!0;let n=a,r=o;for(let i=0;i<g.length;i++){let a=g[i];if(a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1)){let e=n;n=r,r=e}}if(d!==e.outputColorSpace||f!==e.toneMapping){d=e.outputColorSpace,f=e.toneMapping,c.defines={},Pt.getTransfer(d)===`srgb`&&(c.defines.SRGB_TRANSFER=``);let t=Sc[f];t&&(c.defines[t]=``),c.needsUpdate=!0}c.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(h),e.render(l,u),h=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.depthTexture&&a.depthTexture.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose()}}var wc=new Wt,Tc=new Gi(1,1),Ec=new Jt,Dc=new Yt,Oc=new Ui,kc=[],Ac=[],jc=new Float32Array(16),Mc=new Float32Array(9),Nc=new Float32Array(4);function Pc(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=kc[i];if(a===void 0&&(a=new Float32Array(i),kc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Fc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ic(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Lc(e,t){let n=Ac[t];n===void 0&&(n=new Int32Array(t),Ac[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Rc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fc(n,t))return;e.uniform2fv(this.addr,t),Ic(n,t)}}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Fc(n,t))return;e.uniform3fv(this.addr,t),Ic(n,t)}}function Vc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fc(n,t))return;e.uniform4fv(this.addr,t),Ic(n,t)}}function Hc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ic(n,t)}else{if(Fc(n,r))return;Nc.set(r),e.uniformMatrix2fv(this.addr,!1,Nc),Ic(n,r)}}function Uc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ic(n,t)}else{if(Fc(n,r))return;Mc.set(r),e.uniformMatrix3fv(this.addr,!1,Mc),Ic(n,r)}}function Wc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Fc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ic(n,t)}else{if(Fc(n,r))return;jc.set(r),e.uniformMatrix4fv(this.addr,!1,jc),Ic(n,r)}}function Gc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Kc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fc(n,t))return;e.uniform2iv(this.addr,t),Ic(n,t)}}function qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fc(n,t))return;e.uniform3iv(this.addr,t),Ic(n,t)}}function Jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fc(n,t))return;e.uniform4iv(this.addr,t),Ic(n,t)}}function Yc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Xc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Fc(n,t))return;e.uniform2uiv(this.addr,t),Ic(n,t)}}function Zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Fc(n,t))return;e.uniform3uiv(this.addr,t),Ic(n,t)}}function Qc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Fc(n,t))return;e.uniform4uiv(this.addr,t),Ic(n,t)}}function $c(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Tc.compareFunction=n.isReversedDepthBuffer()?518:515,a=Tc):a=wc,n.setTexture2D(t||a,i)}function el(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Dc,i)}function tl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Oc,i)}function nl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ec,i)}function rl(e){switch(e){case 5126:return Rc;case 35664:return zc;case 35665:return Bc;case 35666:return Vc;case 35674:return Hc;case 35675:return Uc;case 35676:return Wc;case 5124:case 35670:return Gc;case 35667:case 35671:return Kc;case 35668:case 35672:return qc;case 35669:case 35673:return Jc;case 5125:return Yc;case 36294:return Xc;case 36295:return Zc;case 36296:return Qc;case 35678:case 36198:case 36298:case 36306:case 35682:return $c;case 35679:case 36299:case 36307:return el;case 35680:case 36300:case 36308:case 36293:return tl;case 36289:case 36303:case 36311:case 36292:return nl}}function il(e,t){e.uniform1fv(this.addr,t)}function al(e,t){let n=Pc(t,this.size,2);e.uniform2fv(this.addr,n)}function ol(e,t){let n=Pc(t,this.size,3);e.uniform3fv(this.addr,n)}function sl(e,t){let n=Pc(t,this.size,4);e.uniform4fv(this.addr,n)}function cl(e,t){let n=Pc(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function ll(e,t){let n=Pc(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function ul(e,t){let n=Pc(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function dl(e,t){e.uniform1iv(this.addr,t)}function fl(e,t){e.uniform2iv(this.addr,t)}function pl(e,t){e.uniform3iv(this.addr,t)}function ml(e,t){e.uniform4iv(this.addr,t)}function hl(e,t){e.uniform1uiv(this.addr,t)}function gl(e,t){e.uniform2uiv(this.addr,t)}function _l(e,t){e.uniform3uiv(this.addr,t)}function vl(e,t){e.uniform4uiv(this.addr,t)}function yl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Tc:wc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function bl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Dc,a[e])}function xl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Oc,a[e])}function Sl(e,t,n){let r=this.cache,i=t.length,a=Lc(n,i);Fc(r,a)||(e.uniform1iv(this.addr,a),Ic(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ec,a[e])}function Cl(e){switch(e){case 5126:return il;case 35664:return al;case 35665:return ol;case 35666:return sl;case 35674:return cl;case 35675:return ll;case 35676:return ul;case 5124:case 35670:return dl;case 35667:case 35671:return fl;case 35668:case 35672:return pl;case 35669:case 35673:return ml;case 5125:return hl;case 36294:return gl;case 36295:return _l;case 36296:return vl;case 35678:case 36198:case 36298:case 36306:case 35682:return yl;case 35679:case 36299:case 36307:return bl;case 35680:case 36300:case 36308:case 36293:return xl;case 36289:case 36303:case 36311:case 36292:return Sl}}var wl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rl(t.type)}},Tl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cl(t.type)}},El=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Dl=/(\w+)(\])?(\[|\.)?/g;function Ol(e,t){e.seq.push(t),e.map[t.id]=t}function kl(e,t,n){let r=e.name,i=r.length;for(Dl.lastIndex=0;;){let a=Dl.exec(r),o=Dl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ol(n,l===void 0?new wl(s,e,t):new Tl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new El(s),Ol(n,e)),n=e}}}var Al=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);kl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function jl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Ml=37297,Nl=0;function Pl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Fl=new kt;function Il(e){Pt._getMatrix(Fl,Pt.workingColorSpace,e);let t=`mat3( ${Fl.elements.map(e=>e.toFixed(4))} )`;switch(Pt.getTransfer(e)){case Ie:return[t,`LinearTransferOETF`];case Le:return[t,`sRGBTransferOETF`];default:return U(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Ll(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Pl(e.getShaderSource(t),r)}return i}function Rl(e,t){let n=Il(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}var zl={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Bl(e,t){let n=zl[t];return n===void 0?(U(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Vl=new K;function Hl(){return Pt.getLuminanceCoefficients(Vl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Vl.x.toFixed(4)}, ${Vl.y.toFixed(4)}, ${Vl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Ul(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Kl).join(`
`)}function Wl(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Gl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Kl(e){return e!==``}function ql(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Jl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(e){return e.replace(Yl,Ql)}var Zl=new Map;function Ql(e,t){let n=Rs[t];if(n===void 0){let e=Zl.get(t);if(e!==void 0)n=Rs[e],U(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return Xl(n)}var $l=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function eu(e){return e.replace($l,tu)}function tu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function nu(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ru={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function iu(e){return ru[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var au={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`};function ou(e){return e.envMap===!1?`ENVMAP_TYPE_CUBE`:au[e.envMapMode]||`ENVMAP_TYPE_CUBE`}var su={302:`ENVMAP_MODE_REFRACTION`};function cu(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:su[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var lu={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function uu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:lu[e.combine]||`ENVMAP_BLENDING_NONE`}function du(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function fu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=iu(n),l=ou(n),u=cu(n),d=uu(n),f=du(n),p=Ul(n),m=Wl(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Kl).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(Kl).join(`
`),_.length>0&&(_+=`
`)):(g=[nu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Kl).join(`
`),_=[nu(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Rs.tonemapping_pars_fragment,n.toneMapping===0?``:Bl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Rs.colorspace_pars_fragment,Rl(`linearToOutputTexel`,n.outputColorSpace),Hl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Kl).join(`
`)),o=Xl(o),o=ql(o,n),o=Jl(o,n),s=Xl(s),s=ql(s,n),s=Jl(s,n),o=eu(o),s=eu(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=jl(i,i.VERTEX_SHADER,y),S=jl(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1)if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=Ll(i,x,`vertex`),n=Ll(i,S,`fragment`);W(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}else o===``?(s===``||c===``)&&(u=!1):U(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new Al(i,h),T=Gl(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Ml)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Nl++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var pu=0,mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hu(e),t.set(e,n)),n}},hu=class{constructor(e){this.id=pu++,this.code=e,this.usedTimes=0}};function gu(e){return e===1030||e===37490||e===36285}function _u(e,t,n,r,i,a){let o=new cn,s=new mu,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}function h(i,o,l,u,h,g){let _=u.fog,v=h.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=x&&x.mapping===306?x.image.height:null,C=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision),f!==i.precision&&U(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(C){let e=zs[C];D=e.vertexShader,O=e.fragmentShader}else D=i.vertexShader,O=i.fragmentShader,s.update(i),k=s.getVertexShaderID(i),A=s.getFragmentShaderID(i);let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=h.isInstancedMesh===!0,N=h.isBatchedMesh===!0,P=!!i.map,F=!!i.matcap,te=!!x,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap,I=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,L=!!i.metalnessMap,R=!!i.roughnessMap,se=i.anisotropy>0,ce=i.clearcoat>0,le=i.dispersion>0,ue=i.iridescence>0,de=i.sheen>0,fe=i.transmission>0,z=se&&!!i.anisotropyMap,pe=ce&&!!i.clearcoatMap,me=ce&&!!i.clearcoatNormalMap,he=ce&&!!i.clearcoatRoughnessMap,ge=ue&&!!i.iridescenceMap,_e=ue&&!!i.iridescenceThicknessMap,ve=de&&!!i.sheenColorMap,ye=de&&!!i.sheenRoughnessMap,be=!!i.specularMap,xe=!!i.specularColorMap,Se=!!i.specularIntensityMap,Ce=fe&&!!i.transmissionMap,we=fe&&!!i.thicknessMap,Te=!!i.gradientMap,B=!!i.alphaMap,Ee=i.alphaTest>0,De=!!i.alphaHash,Oe=!!i.extensions,V=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(V=e.toneMapping);let ke={shaderID:C,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:N,batchingColor:N&&h._colorsTexture!==null,instancing:M,instancingColor:M&&h.instanceColor!==null,instancingMorph:M&&h.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:Pt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:F,envMap:te,envMapMode:te&&x.mapping,envMapCubeUVHeight:S,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:I,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:I&&i.normalMapType===1,normalMapTangentSpace:I&&i.normalMapType===0,packedNormalMap:I&&i.normalMapType===0&&gu(i.normalMap.format),metalnessMap:L,roughnessMap:R,anisotropy:se,anisotropyMap:z,clearcoat:ce,clearcoatMap:pe,clearcoatNormalMap:me,clearcoatRoughnessMap:he,dispersion:le,iridescence:ue,iridescenceMap:ge,iridescenceThicknessMap:_e,sheen:de,sheenColorMap:ve,sheenRoughnessMap:ye,specularMap:be,specularColorMap:xe,specularIntensityMap:Se,transmission:fe,transmissionMap:Ce,thicknessMap:we,gradientMap:Te,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:B,alphaTest:Ee,alphaHash:De,combine:i.combine,mapUv:P&&m(i.map.channel),aoMapUv:ne&&m(i.aoMap.channel),lightMapUv:re&&m(i.lightMap.channel),bumpMapUv:ie&&m(i.bumpMap.channel),normalMapUv:I&&m(i.normalMap.channel),displacementMapUv:ae&&m(i.displacementMap.channel),emissiveMapUv:oe&&m(i.emissiveMap.channel),metalnessMapUv:L&&m(i.metalnessMap.channel),roughnessMapUv:R&&m(i.roughnessMap.channel),anisotropyMapUv:z&&m(i.anisotropyMap.channel),clearcoatMapUv:pe&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:me&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:he&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:_e&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:ye&&m(i.sheenRoughnessMap.channel),specularMapUv:be&&m(i.specularMap.channel),specularColorMapUv:xe&&m(i.specularColorMap.channel),specularIntensityMapUv:Se&&m(i.specularIntensityMap.channel),transmissionMapUv:Ce&&m(i.transmissionMap.channel),thicknessMapUv:we&&m(i.thicknessMap.channel),alphaMapUv:B&&m(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(I||se),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(P||B),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&I===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:h.isSkinnedMesh===!0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:V,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&Pt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Pt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Oe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Oe&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ke.vertexUv1s=c.has(1),ke.vertexUv2s=c.has(2),ke.vertexUv3s=c.has(3),c.clear(),ke}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),e.push(o.mask)}function y(e){let t=p[e.type],n;if(t){let e=zs[t];n=jo.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=u.get(n);return r===void 0?(r=new fu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function S(e){s.remove(e)}function C(){s.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:l,dispose:C}}function vu(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function yu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function bu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function xu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||yu),r.length>1&&r.sort(t||bu),i.length>1&&i.sort(t||bu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Su(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new xu,e.set(t,[i])):n>=r.length?(i=new xu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Cu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new K,color:new q};break;case`SpotLight`:n={position:new K,direction:new K,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}function wu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Tu=0;function Eu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Du(e){let t=new Cu,n=wu(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new K);let i=new K,a=new Xt,o=new Xt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Eu);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=null;if(y.shadow&&y.shadow.map&&(C=y.shadow.map.texture.format===1030?y.shadow.map.texture:y.shadow.map.depthTexture||y.shadow.map.texture),y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Tu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function Ou(e){let t=new Du(e),n=[],r=[],i=[];function a(e){d.camera=e,n.length=0,r.length=0,i.length=0}function o(e){n.push(e)}function s(e){r.push(e)}function c(e){i.push(e)}function l(){t.setup(n)}function u(e){t.setupView(n,e)}let d={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:d,setupLights:l,setupLightsView:u,pushLight:o,pushShadow:s,pushLightProbeGrid:c}}function ku(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ou(e),t.set(n,[a])):r>=i.length?(a=new Ou(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Au=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ju=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Mu=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],Nu=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Pu=new Xt,Fu=new K,Iu=new K;function Lu(e,t,n){let r=new Fi,a=new G,o=new G,c=new Gt,l=new zo,u=new Bo,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Po({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:Au,fragmentShader:ju}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Dr;y.setAttribute(`position`,new fr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new hi(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(U(`WebGLShadowMap: PCFSoftShadowMap has been deprecated. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){U(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){U(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new qt(a.x,a.y,{format:A,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Gi(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new mc(a.x),p.map.depthTexture=new Ki(a.x,h)):(p.map=new qt(a.x,a.y),p.map.depthTexture=new Gi(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}let x=p.map.isWebGLCubeRenderTarget?6:1;for(let t=0;t<x;t++){if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Fu.setFromMatrixPosition(d.matrixWorld),e.position.copy(Fu),Iu.copy(e.position),Iu.add(Mu[t]),e.up.copy(Nu[t]),e.lookAt(Iu),e.updateMatrixWorld(),n.makeTranslation(-Fu.x,-Fu.y,-Fu.z),Pu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Pu,e.coordinateSystem,e.reversedDepth)}else p.updateMatrices(d);r=p.getFrustum(),T(n,l,p.camera,d,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new qt(a.x,a.y,{format:A,type:_})),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value=n.mapSize,v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||r.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=w(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)T(c[e],i,a,o,s)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ru(e,t){function n(){let t=!1,n=new Gt,r=null,i=new Gt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?L(e.DEPTH_TEST):R(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ze[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?L(e.STENCIL_TEST):R(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),M=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),M=N>=1);let F=null,te={},ne=e.getParameter(e.SCISSOR_BOX),re=e.getParameter(e.VIEWPORT),ie=new Gt().fromArray(ne),I=new Gt().fromArray(re);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),L(e.DEPTH_TEST),o.setFunc(3),pe(!1),me(1),L(e.CULL_FACE),fe(0);function L(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function R(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function se(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function ce(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function le(t){return h!==t&&(e.useProgram(t),h=t,!0)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let de={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function fe(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(R(e.BLEND),g=!1);else if(g===!1&&(L(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:W(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:W(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:W(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:W(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(ue[n],ue[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(de[r],de[i],de[o],de[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function z(t,n){t.side===2?R(e.CULL_FACE):L(e.CULL_FACE);let r=t.side===1;n&&(r=!r),pe(r),t.blending===1&&t.transparent===!1?fe(0):fe(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ge(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?L(e.SAMPLE_ALPHA_TO_COVERAGE):R(e.SAMPLE_ALPHA_TO_COVERAGE)}function pe(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function me(t){t===0?R(e.CULL_FACE):(L(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function he(t){t!==k&&(M&&e.lineWidth(t),k=t)}function ge(t,n,r){t?(L(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n),e.polygonOffset(n,r))):R(e.POLYGON_OFFSET_FILL)}function _e(t){t?L(e.SCISSOR_TEST):R(e.SCISSOR_TEST)}function ve(t){t===void 0&&(t=e.TEXTURE0+ee-1),F!==t&&(e.activeTexture(t),F=t)}function ye(t,n,r){r===void 0&&(r=F===null?e.TEXTURE0+ee-1:F);let i=te[r];i===void 0&&(i={type:void 0,texture:void 0},te[r]=i),(i.type!==t||i.texture!==n)&&(F!==r&&(e.activeTexture(r),F=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)}function be(){let t=te[F];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function xe(){try{e.compressedTexImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function B(){try{e.compressedTexSubImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Ee(){try{e.texStorage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function De(){try{e.texStorage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function Oe(){try{e.texImage2D(...arguments)}catch(e){W(`WebGLState:`,e)}}function V(){try{e.texImage3D(...arguments)}catch(e){W(`WebGLState:`,e)}}function ke(t){return d[t]===void 0?e.getParameter(t):d[t]}function H(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ae(t){ie.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ie.copy(t))}function je(t){I.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),I.copy(t))}function Me(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Ne(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},F=null,te={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ie.set(0,0,e.canvas.width,e.canvas.height),I.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:L,disable:R,bindFramebuffer:se,drawBuffers:ce,useProgram:le,setBlending:fe,setMaterial:z,setFlipSided:pe,setCullFace:me,setLineWidth:he,setPolygonOffset:ge,setScissorTest:_e,activeTexture:ve,bindTexture:ye,unbindTexture:be,compressedTexImage2D:xe,compressedTexImage3D:Se,texImage2D:Oe,texImage3D:V,pixelStorei:H,getParameter:ke,updateUBOMapping:Me,uniformBlockBinding:Ne,texStorage2D:Ee,texStorage3D:De,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:B,scissor:Ae,viewport:je,reset:Pe}}function zu(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new G,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):We(`canvas`)}function T(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),U(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&U(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function O(t){e.generateMipmap(t)}function k(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function A(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];U(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&(s=u.get(`EXT_texture_norm16`),s||U(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?Ie:Pt.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function j(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,U(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function ee(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=e.target;t.removeEventListener(`dispose`,M),P(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function N(e){let t=e.target;t.removeEventListener(`dispose`,N),te(t)}function P(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&F(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function F(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function te(t){let n=f.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),f.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let r=t.textures;for(let t=0,n=r.length;t<n;t++){let n=f.get(r[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(r[t])}f.remove(t)}let ne=0;function re(){ne=0}function ie(){return ne}function I(e){ne=e}function ae(){let e=ne;return e>=p.maxTextures&&U(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),ne+=1,e}function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function L(t,n){let r=f.get(t);if(t.isVideoTexture&&Oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)U(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)U(`WebGLRenderer: Texture marked for update but image is incomplete`);else{he(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function R(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))}function se(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?he(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function ce(t,n){let r=f.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&r.__version!==t.version?ge(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let le={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},ue={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(t,n){if(n.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&U(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,le[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,le[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,le[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ue[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ue[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,de[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function z(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=oe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&F(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function pe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function me(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=pe(r.start,n.width,4),c=pe(t.start,n.width,4);r.start<=i+1&&s===c&&pe(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function he(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=z(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=Pt.getPrimaries(Pt.workingColorSpace),r=n.colorSpace===``?null:Pt.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=T(n.image,!1,p.maxTextureSize);t=V(n,t);let c=m.convert(n.format,n.colorSpace),l=m.convert(n.type),u=A(n.internalFormat,c,l,n.normalized,n.colorSpace,n.isVideoTexture);fe(i,n);let f,h=n.mipmaps,g=n.isVideoTexture!==!0,_=s.__version===void 0||a===!0,v=o.dataReady,y=ee(n,t);if(n.isDepthTexture)u=j(n.format===D,n.type),_&&(g?d.texStorage2D(e.TEXTURE_2D,1,u,t.width,t.height):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,null));else if(n.isDataTexture)if(h.length>0){g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data);n.generateMipmaps=!1}else g?(_&&d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height),v&&me(n,t,c,l)):d.texImage2D(e.TEXTURE_2D,0,u,t.width,t.height,0,c,l,t.data);else if(n.isCompressedTexture)if(n.isCompressedArrayTexture){g&&_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,t.depth);for(let r=0,i=h.length;r<i;r++)if(f=h[r],n.format!==1023)if(c!==null)if(g){if(v)if(n.layerUpdates.size>0){let t=Ps(f.width,f.height,n.format,n.type);for(let i of n.layerUpdates){let n=f.data.subarray(i*t/f.data.BYTES_PER_ELEMENT,(i+1)*t/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,f.width,f.height,1,c,n)}n.clearLayerUpdates()}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,f.data)}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,f.data,0,0);else U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`);else g?v&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,f.width,f.height,t.depth,c,l,f.data):d.texImage3D(e.TEXTURE_2D_ARRAY,r,u,f.width,f.height,t.depth,0,c,l,f.data)}else{g&&_&&d.texStorage2D(e.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let t=0,r=h.length;t<r;t++)f=h[t],n.format===1023?g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,l,f.data):d.texImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,c,l,f.data):c===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,f.width,f.height,c,f.data):d.compressedTexImage2D(e.TEXTURE_2D,t,u,f.width,f.height,0,f.data)}else if(n.isDataArrayTexture)if(g){if(_&&d.texStorage3D(e.TEXTURE_2D_ARRAY,y,u,t.width,t.height,t.depth),v)if(n.layerUpdates.size>0){let r=Ps(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,c,l,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isData3DTexture)g?(_&&d.texStorage3D(e.TEXTURE_3D,y,u,t.width,t.height,t.depth),v&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,c,l,t.data)):d.texImage3D(e.TEXTURE_3D,0,u,t.width,t.height,t.depth,0,c,l,t.data);else if(n.isFramebufferTexture){if(_)if(g)d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<y;t++)d.texImage2D(e.TEXTURE_2D,t,u,n,r,0,c,l,null),n>>=1,r>>=1}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}let i=e.RGBA,a=e.RGBA,o=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,i,a,o,t),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=ke(h[0]);d.texStorage2D(e.TEXTURE_2D,y,u,t.width,t.height)}for(let t=0,n=h.length;t<n;t++)f=h[t],g?v&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,c,l,f):d.texImage2D(e.TEXTURE_2D,t,u,c,l,f);n.generateMipmaps=!1}else if(g){if(_){let n=ke(t);d.texStorage2D(e.TEXTURE_2D,y,u,n.width,n.height)}v&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,c,l,t)}else d.texImage2D(e.TEXTURE_2D,0,u,c,l,t);E(n)&&O(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function ge(t,n,r){if(n.image.length!==6)return;let i=z(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=Pt.getPrimaries(Pt.workingColorSpace),s=n.colorSpace===``?null:Pt.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=T(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=V(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=A(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=ee(n,h);fe(e.TEXTURE_CUBE_MAP,n);let C;if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?U(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=ke(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}E(n)&&O(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function _e(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=A(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,Ee(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=j(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;De(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=A(a.internalFormat,o,s,a.normalized,a.colorSpace);De(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let a=f.get(n.depthTexture);if(a.__renderTarget=n,a.__webglTexture&&n.depthTexture.image.width===n.width&&n.depthTexture.image.height===n.height||(n.depthTexture.image.width=n.width,n.depthTexture.image.height=n.height,n.depthTexture.needsUpdate=!0),i){if(a.__webglInit===void 0&&(a.__webglInit=!0,n.depthTexture.addEventListener(`dispose`,M)),a.__webglTexture===void 0){a.__webglTexture=e.createTexture(),d.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture),fe(e.TEXTURE_CUBE_MAP,n.depthTexture);let t=m.convert(n.depthTexture.format),r=m.convert(n.depthTexture.type),i;n.depthTexture.format===1026?i=e.DEPTH_COMPONENT24:n.depthTexture.format===1027&&(i=e.DEPTH24_STENCIL8);for(let a=0;a<6;a++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+a,0,i,n.width,n.height,0,t,r,null)}}else L(n.depthTexture,0);let o=a.__webglTexture,s=Ee(n),c=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,l=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else if(n.depthTexture.format===1027)De(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,l,c,o,0,s):e.framebufferTexture2D(e.FRAMEBUFFER,l,c,o,0);else throw Error(`Unknown depthTexture format`)}function be(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer)if(r)for(let e=0;e<6;e++)ye(n.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?ye(n.__webglFramebuffer[0],t,0):ye(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ve(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}}d.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){let i=f.get(t);n!==void 0&&_e(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&be(t)}function Se(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,N);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps&&n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&De(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=A(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),fe(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps&&n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)_e(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else _e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);E(n)&&O(e.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),fe(s,i),_e(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),E(i)&&O(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),fe(a,n),n.mipmaps&&n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)_e(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else _e(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);E(n)&&O(a),d.unbindTexture()}t.depthBuffer&&be(t)}function Ce(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(E(r)){let t=k(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),O(t),d.unbindTexture()}}}let we=[],Te=[];function B(t){if(t.samples>0){if(De(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer);let l=t.texture.mipmaps;l&&l.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(we.length=0,Te.length=0,we.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.resolveDepthBuffer===!1&&(we.push(o),Te.push(o),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,Te)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.resolveDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Ee(e){return Math.min(p.maxSamples,e.samples)}function De(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Oe(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function V(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Pt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&U(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):W(`WebGLTextures: Unsupported texture color space:`,n)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=ae,this.resetTextureUnits=re,this.getTextureUnits=ie,this.setTextureUnits=I,this.setTexture2D=L,this.setTexture2DArray=R,this.setTexture3D=se,this.setTextureCube=ce,this.rebindTextures=xe,this.setupRenderTarget=Se,this.updateRenderTargetMipmap=Ce,this.updateMultisampleRenderTarget=B,this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=De,this.isReversedDepthBuffer=function(){return d.buffers.depth.getReversed()}}function Bu(e,t){function n(n,r=``){let i,a=Pt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779)if(a===`srgb`)if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===35840||n===35841||n===35842||n===35843)if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491)if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821)if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===36492||n===36494||n===36495)if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===36283||n===36284||n===36285||n===36286)if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Vu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hu=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new qi(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Po({vertexShader:Vu,fragmentShader:Hu,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new hi(new yo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wu=class extends Qe{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Uu,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new G,k=null,A=new ms;A.viewport=new Gt;let j=new ms;j.viewport=new Gt;let ee=[A,j],M=new xs,N=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Dn,C[e]=t),t.getHandSpace()};function F(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,F),r.removeEventListener(`selectstart`,F),r.removeEventListener(`selectend`,F),r.removeEventListener(`squeeze`,F),r.removeEventListener(`squeezestart`,F),r.removeEventListener(`squeezeend`,F),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}N=null,P=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&U(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,F),r.addEventListener(`selectstart`,F),r.addEventListener(`selectend`,F),r.addEventListener(`squeeze`,F),r.addEventListener(`squeezestart`,F),r.addEventListener(`squeezeend`,F),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),y.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new qt(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new Gi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new qt(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let re=new K,ie=new K;function I(e,t,n){re.setFromMatrixPosition(t.matrixWorld),ie.setFromMatrixPosition(n.matrixWorld);let r=re.distanceTo(ie),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=A.near=t,M.far=j.far=A.far=n,(N!==M.near||P!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,P=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;ae(M,i);for(let e=0;e<a.length;e++)ae(a[e],i);a.length===2?I(M,A,j):M.projectionMatrix.copy(A.projectionMatrix),oe(e,M,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let L=null;function R(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ee[n];o===void 0&&(o=new ms,o.layers.enable(n),o.viewport=new Gt,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new qi,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}L&&L(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let se=new Is;se.setAnimationLoop(R),this.setAnimationLoop=function(e){L=e},this.dispose=function(){}}},Gu=new Xt,Ku=new kt;Ku.set(-1,0,0,0,1,0,0,0,1);function qu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ao(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Gu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ku),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ju(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return W(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):ArrayBuffer.isView(o)?i.__data.set(new o.constructor(o.buffer,o.byteOffset,i.__data.length)):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=i[e],a=h(r),o=n%16,s=o%a.boundary,c=o+s;n+=s,c!==0&&16-c<a.storage&&(n+=16-c),t.__data=new Float32Array(a.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=a.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?U(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):U(`WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var Yu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Xu=null;function Zu(){return Xu===null&&(Xu=new vi(Yu,16,16,A,_),Xu.name=`DFG_LUT`,Xu.minFilter=s,Xu.magFilter=s,Xu.wrapS=n,Xu.wrapT=n,Xu.generateMipmaps=!1,Xu.needsUpdate=!0),Xu}var Qu=class{constructor(e={}){let{canvas:t=Ge(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ee,j,k]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D=new K,O=null,A=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,te=!1,ne=null;this._outputColorSpace=Pe;let re=0,ie=0,I=null,ae=-1,oe=null,L=new Gt,R=new Gt,se=null,ce=new q(0),le=0,ue=t.width,de=t.height,fe=1,z=null,pe=null,me=new Gt(0,0,ue,de),he=new Gt(0,0,ue,de),ge=!1,_e=new Fi,ve=!1,ye=!1,be=new Xt,xe=new K,Se=new Gt,Ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Te(){return I===null?fe:1}let B=n;function Ee(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r184`),t.addEventListener(`webglcontextlost`,tt,!1),t.addEventListener(`webglcontextrestored`,nt,!1),t.addEventListener(`webglcontextcreationerror`,rt,!1),B===null){let t=`webgl2`;if(B=Ee(t,e),B===null)throw Ee(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw W(`WebGLRenderer: `+e.message),e}let De,Oe,V,ke,H,Ae,je,Me,Ne,Fe,Ie,Le,Re,ze,Be,He,Ue,We,Ke,Je,Ye,Ze,Qe;function $e(){De=new gc(B),De.init(),Ye=new Bu(B,De),Oe=new Ks(B,De,e,Ye),V=new Ru(B,De),Oe.reversedDepthBuffer&&m&&V.buffers.depth.setReversed(!0),ke=new yc(B),H=new vu,Ae=new zu(B,De,V,H,Oe,Ye,ke),je=new hc(F),Me=new Ls(B),Ze=new Ws(B,Me),Ne=new _c(B,Me,ke,Ze),Fe=new xc(B,Ne,Me,Ze,ke),We=new bc(B,Oe,Ae),Be=new qs(H),Ie=new _u(F,je,De,Oe,Ze,Be),Le=new qu(F,H),Re=new Su,ze=new ku(De),Ue=new Us(F,je,V,Fe,x,s),He=new Lu(F,Fe,Oe),Qe=new Ju(B,ke,Oe,V),Ke=new Gs(B,De,ke),Je=new vc(B,De,ke),ke.programs=Ie.programs,F.capabilities=Oe,F.extensions=De,F.properties=H,F.renderLists=Re,F.shadowMap=He,F.state=V,F.info=ke}$e(),S!==1009&&(P=new Cc(S,t.width,t.height,r,i));let et=new Wu(F,B);this.xr=et,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=De.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=De.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,n,r=!0){et.isPresenting?U(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=n,t.width=Math.floor(e*fe),t.height=Math.floor(n*fe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,n,r){ue=e,de=n,fe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)W(`THREE.WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){U(`THREE.WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(L)},this.getViewport=function(e){return e.copy(me)},this.setViewport=function(e,t,n,r){e.isVector4?me.set(e.x,e.y,e.z,e.w):me.set(e,t,n,r),V.viewport(L.copy(me).multiplyScalar(fe).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),V.scissor(R.copy(he).multiplyScalar(fe).round())},this.getScissorTest=function(){return ge},this.setScissorTest=function(e){V.setScissorTest(ge=e)},this.setOpaqueSort=function(e){z=e},this.setTransparentSort=function(e){pe=e},this.getClearColor=function(e){return e.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(I!==null){let t=I.texture.format;e=C.has(t)}if(e){let e=I.texture.type,t=w.has(e),n=Ue.getClearColor(),r=Ue.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,B.clearBufferuiv(B.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,B.clearBufferiv(B.COLOR,0,E))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ne=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tt,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),Ue.dispose(),Re.dispose(),ze.dispose(),H.dispose(),je.dispose(),Fe.dispose(),Ze.dispose(),Qe.dispose(),Ie.dispose(),et.dispose(),et.removeEventListener(`sessionstart`,ut),et.removeEventListener(`sessionend`,dt),ft.stop()};function tt(e){e.preventDefault(),qe(`WebGLRenderer: Context Lost.`),te=!0}function nt(){qe(`WebGLRenderer: Context Restored.`),te=!1;let e=ke.autoReset,t=He.enabled,n=He.autoUpdate,r=He.needsUpdate,i=He.type;$e(),ke.autoReset=e,He.enabled=t,He.autoUpdate=n,He.needsUpdate=r,He.type=i}function rt(e){W(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function it(e){let t=e.target;t.removeEventListener(`dispose`,it),at(t)}function at(e){ot(e),H.remove(e)}function ot(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){Ie.releaseProgram(e)}),e.isShaderMaterial&&Ie.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ce);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=St(e,t,n,r,i);V.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ne.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ze.setup(i,r,s,n,c);let h,g=Ke;if(c!==null&&(h=Me.get(c),g=Je,g.setIndex(h)),i.isMesh)r.wireframe===!0?(V.setLineWidth(r.wireframeLinewidth*Te()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),V.setLineWidth(e*Te()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh)if(De.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Me.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function st(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,vt(e,t,n),e.side=0,e.needsUpdate=!0,vt(e,t,n),e.side=2):vt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),A=ze.get(n),A.init(t),N.push(A),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(A.pushLight(e),e.castShadow&&A.pushShadow(e))}),A.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t)if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];st(a,n,e),r.add(a)}else st(t,n,e),r.add(t)}),A=N.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){H.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}De.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ct=null;function lt(e){ct&&ct(e)}function ut(){ft.stop()}function dt(){ft.start()}let ft=new Is;ft.setAnimationLoop(lt),typeof self<`u`&&ft.setContext(self),this.setAnimationLoop=function(e){ct=e,et.setAnimationLoop(e),e===null?ft.stop():ft.start()},et.addEventListener(`sessionstart`,ut),et.addEventListener(`sessionend`,dt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){W(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;ne!==null&&ne.renderStart(e,t);let n=et.enabled===!0&&et.isPresenting===!0,r=P!==null&&(I===null||n)&&P.begin(F,I);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(t),t=et.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,I),A=ze.get(e,N.length),A.init(t),A.state.textureUnits=Ae.getTextureUnits(),N.push(A),be.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),_e.setFromProjectionMatrix(be,Ve,t.reversedDepth),ye=this.localClippingEnabled,ve=Be.init(this.clippingPlanes,ye),O=Re.get(e,M.length),O.init(),M.push(O),et.enabled===!0&&et.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&pt(e,t,-1/0,F.sortObjects)}pt(e,t,0,F.sortObjects),O.finish(),F.sortObjects===!0&&O.sort(z,pe),we=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,we&&Ue.addToRenderList(O,e),this.info.render.frame++,ve===!0&&Be.beginShadows();let i=A.state.shadowsArray;if(He.render(i,e,t),ve===!0&&Be.endShadows(),this.info.autoReset===!0&&this.info.reset(),(r&&P.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(A.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];ht(n,r,e,a)}we&&Ue.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];mt(O,e,n,n.viewport)}}else r.length>0&&ht(n,r,e,t),we&&Ue.render(e),mt(O,e,t)}I!==null&&ie===0&&(Ae.updateMultisampleRenderTarget(I),Ae.updateRenderTargetMipmap(I)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),Ze.resetDefaultState(),ae=-1,oe=null,N.pop(),N.length>0?(A=N[N.length-1],Ae.setTextureUnits(A.state.textureUnits),ve===!0&&Be.setGlobalState(F.clippingPlanes,A.state.camera)):A=null,M.pop(),O=M.length>0?M[M.length-1]:null,ne!==null&&ne.renderEnd()};function pt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)A.pushLightProbeGrid(e);else if(e.isLight)A.pushLight(e),e.castShadow&&A.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||_e.intersectsSprite(e)){r&&Se.setFromMatrixPosition(e.matrixWorld).applyMatrix4(be);let t=Fe.update(e),i=e.material;i.visible&&O.push(e,t,i,n,Se.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||_e.intersectsObject(e))){let t=Fe.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),Se.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Se.copy(e.boundingSphere.center)),Se.applyMatrix4(e.matrixWorld).applyMatrix4(be)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&O.push(e,t,s,n,Se.z,o)}}else i.visible&&O.push(e,t,i,n,Se.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)pt(i[e],t,n,r)}function mt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;A.setupLightsView(n),ve===!0&&Be.setGlobalState(F.clippingPlanes,n),r&&V.viewport(L.copy(r)),i.length>0&&gt(i,t,n),a.length>0&&gt(a,t,n),o.length>0&&gt(o,t,n),V.buffers.depth.setTest(!0),V.buffers.depth.setMask(!0),V.buffers.color.setMask(!0),V.setPolygonOffset(!1)}function ht(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[r.id]===void 0){let e=De.has(`EXT_color_buffer_half_float`)||De.has(`EXT_color_buffer_float`);A.state.transmissionRenderTarget[r.id]=new qt(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,Oe.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Pt.workingColorSpace})}let a=A.state.transmissionRenderTarget[r.id],o=r.viewport||L;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(ce),le=F.getClearAlpha(),le<1&&F.setClearColor(16777215,.5),F.clear(),we&&Ue.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),A.setupLightsView(r),ve===!0&&Be.setGlobalState(F.clippingPlanes,r),gt(e,n,r),Ae.updateMultisampleRenderTarget(a),Ae.updateRenderTargetMipmap(a),De.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,_t(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ae.updateMultisampleRenderTarget(a),Ae.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,d),F.setClearColor(ce,le),p!==void 0&&(r.viewport=p),F.toneMapping=f}function gt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&_t(o,t,n,s,l,c)}}function _t(e,t,n,r,i,a){e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function vt(e,t,n){t.isScene!==!0&&(t=Ce);let r=H.get(e),i=A.state.lights,a=A.state.shadowsArray,o=i.state.version,s=Ie.getParameters(e,i.state,a,t,n,A.state.lightProbeGridArray),c=Ie.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=je.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,it),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return bt(e,s),d}else s.uniforms=Ie.getUniforms(e),ne!==null&&e.isNodeMaterial&&ne.build(e,n,s),e.onBeforeCompile(s,F),d=Ie.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Be.uniform),bt(e,s),r.needsLights=wt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=A.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function yt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Al.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function bt(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function xt(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];D.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(D))return n}return null}function St(e,t,n,r,i){t.isScene!==!0&&(t=Ce),Ae.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=I===null?F.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Pt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=je.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(h=F.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=H.get(r),y=A.state.lights;if(ve===!0&&(ye===!0||e!==oe)){let t=e===oe&&r.id===ae;Be.setState(r,e,t)}let b=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version?b=!0:v.outputColorSpace===s?i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Be.numPlanes||v.numIntersection!==Be.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.toneMapping===h&&v.morphTargetsCount===_?!!v.lightProbeGrid!=A.state.lightProbeGridArray.length>0&&(b=!0):b=!0:b=!0:b=!0:(b=!0,v.__version=r.version);let x=v.currentProgram;b===!0&&(x=vt(r,t,i),ne&&r.isNodeMaterial&&ne.onUpdateProgram(r,x,v));let S=!1,C=!1,w=!1,T=x.getUniforms(),E=v.uniforms;if(V.useProgram(x.program)&&(S=!0,C=!0,w=!0),r.id!==ae&&(ae=r.id,C=!0),v.needsLights){let e=xt(A.state.lightProbeGridArray,i);v.lightProbeGrid!==e&&(v.lightProbeGrid=e,C=!0)}if(S||oe!==e){V.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),T.setValue(B,`projectionMatrix`,e.projectionMatrix),T.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=T.map.cameraPosition;t!==void 0&&t.setValue(B,xe.setFromMatrixPosition(e.matrixWorld)),Oe.logarithmicDepthBuffer&&T.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&T.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,C=!0,w=!0)}if(v.needsLights&&(y.state.directionalShadowMap.length>0&&T.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,Ae),y.state.spotShadowMap.length>0&&T.setValue(B,`spotShadowMap`,y.state.spotShadowMap,Ae),y.state.pointShadowMap.length>0&&T.setValue(B,`pointShadowMap`,y.state.pointShadowMap,Ae)),i.isSkinnedMesh){T.setOptional(B,i,`bindMatrix`),T.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),T.setValue(B,`boneTexture`,e.boneTexture,Ae))}i.isBatchedMesh&&(T.setOptional(B,i,`batchingTexture`),T.setValue(B,`batchingTexture`,i._matricesTexture,Ae),T.setOptional(B,i,`batchingIdTexture`),T.setValue(B,`batchingIdTexture`,i._indirectTexture,Ae),T.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&T.setValue(B,`batchingColorTexture`,i._colorsTexture,Ae));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&We.update(i,n,x),(C||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,T.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(E.envMapIntensity.value=t.environmentIntensity),E.dfgLUT!==void 0&&(E.dfgLUT.value=Zu()),C){if(T.setValue(B,`toneMappingExposure`,F.toneMappingExposure),v.needsLights&&Ct(E,w),a&&r.fog===!0&&Le.refreshFogUniforms(E,a),Le.refreshMaterialUniforms(E,r,fe,de,A.state.transmissionRenderTarget[e.id]),v.needsLights&&v.lightProbeGrid){let e=v.lightProbeGrid;E.probesSH.value=e.texture,E.probesMin.value.copy(e.boundingBox.min),E.probesMax.value.copy(e.boundingBox.max),E.probesResolution.value.copy(e.resolution)}Al.upload(B,yt(v),E,Ae)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Al.upload(B,yt(v),E,Ae),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&T.setValue(B,`center`,i.center),T.setValue(B,`modelViewMatrix`,i.modelViewMatrix),T.setValue(B,`normalMatrix`,i.normalMatrix),T.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Qe.update(n,x),Qe.bind(n,x)}}return x}function Ct(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function wt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let Tt=B.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){I=e,re=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){V.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),L.copy(e.viewport),R.copy(e.scissor),se=e.scissorTest,V.viewport(L),V.scissor(R),V.setScissorTest(se),ae=-1;return}if(o.__webglFramebuffer===void 0)Ae.setupRenderTarget(e);else if(o.__hasExternalTextures)Ae.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Ae.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ae.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,L.copy(e.viewport),R.copy(e.scissor),se=e.scissorTest}else L.copy(me).multiplyScalar(fe).floor(),R.copy(he).multiplyScalar(fe).floor(),se=ge;if(n!==0&&(r=Tt),V.bindFramebuffer(B.FRAMEBUFFER,r)&&V.drawBuffers(e,r),V.viewport(L),V.scissor(R),V.setScissorTest(se),i){let r=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ae=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){V.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),!Oe.textureFormatReadable(c)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Oe.textureTypeReadable(l)){W(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Ye.convert(c),Ye.convert(l),a)}finally{let e=I===null?null:H.get(I).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){V.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s),!Oe.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Oe.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Ye.convert(l),Ye.convert(u),0);let f=I===null?null:H.get(I).__webglFramebuffer;V.bindFramebuffer(B.FRAMEBUFFER,f);let p=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Xe(B,p,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,d),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.deleteBuffer(d),B.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ae.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),V.unbindTexture()};let G=B.createFramebuffer(),Et=B.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ye.convert(t.format),_=Ye.convert(t.type),v;t.isData3DTexture?(Ae.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ae.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(Ae.setTexture2D(t,0),v=B.TEXTURE_2D),V.activeTexture(B.TEXTURE0),V.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),V.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),V.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=V.getParameter(B.UNPACK_ROW_LENGTH),b=V.getParameter(B.UNPACK_IMAGE_HEIGHT),x=V.getParameter(B.UNPACK_SKIP_PIXELS),S=V.getParameter(B.UNPACK_SKIP_ROWS),C=V.getParameter(B.UNPACK_SKIP_IMAGES);V.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),V.pixelStorei(B.UNPACK_SKIP_PIXELS,l),V.pixelStorei(B.UNPACK_SKIP_ROWS,u),V.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);V.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,o,s,f,p,o,s,B.DEPTH_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);V.bindFramebuffer(B.READ_FRAMEBUFFER,G),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,Et);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,o,s,f,p,o,s,B.COLOR_BUFFER_BIT,B.NEAREST);V.bindFramebuffer(B.READ_FRAMEBUFFER,null),V.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);V.pixelStorei(B.UNPACK_ROW_LENGTH,y),V.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),V.pixelStorei(B.UNPACK_SKIP_PIXELS,x),V.pixelStorei(B.UNPACK_SKIP_ROWS,S),V.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&B.generateMipmap(v),V.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&Ae.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ae.setTextureCube(e,0):e.isData3DTexture?Ae.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ae.setTexture2DArray(e,0):Ae.setTexture2D(e,0),V.unbindTexture()},this.resetState=function(){re=0,ie=0,I=null,V.reset(),Ze.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ve}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Pt._getUnpackColorSpace()}},$u=new K;function ed(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;$u.copy(t),$u[r]=0,$u.normalize();let l=.5*o/(o+s),u=1-$u.angleTo(e)/c;return Math.sign($u[n])===1?u*l:s/(o+s)+l+l*(1-u)}var td=class e extends Ji{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ed(m,c,`z`,`y`,i,n),f[a+1]=1-ed(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ed(m,c,`z`,`y`,i,n),f[a+1]=1-ed(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ed(m,c,`x`,`z`,i,e),f[a+1]=ed(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ed(m,c,`x`,`z`,i,e),f[a+1]=1-ed(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ed(m,c,`x`,`y`,i,e),f[a+1]=1-ed(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ed(m,c,`x`,`y`,i,e),f[a+1]=1-ed(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},nd=Math.PI*2,rd=(e,t=0,n=1)=>Math.max(t,Math.min(n,e)),Y=(e,t,n)=>{let r=rd((n-e)/(t-e));return r*r*(3-2*r)};function id(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var ad=new Co(1,10,7),od=new Ji,sd=new K(1,1,1),X=class{positions=[];normals=[];colors=[];indices=[];add(e,t,n,r,i,a,o){let s=this.positions.length/3,c=e.getAttribute(`position`),l=e.getAttribute(`normal`),u=o instanceof Et?o:new Et().setFromEuler(new sn(...o??[0,0,0])),d=new Xt().compose(new K(n,r,i),u,a?new K(...a):sd),f=new kt().getNormalMatrix(d),p=new K,m=new q(t);for(let e=0;e<c.count;e++)p.fromBufferAttribute(c,e).applyMatrix4(d),this.positions.push(p.x,p.y,p.z),p.fromBufferAttribute(l,e).applyMatrix3(f).normalize(),this.normals.push(p.x,p.y,p.z),this.colors.push(m.r,m.g,m.b);let h=e.index;if(h)for(let e=0;e<h.count;e++)this.indices.push(s+h.getX(e));else for(let e=0;e<c.count;e++)this.indices.push(s+e)}ball(e,t,n,r,i,a=i,o=i){this.add(ad,e,t,n,r,[i,a,o])}box(e,t,n,r,i,a,o,s=0,c){s>0?this.add(new td(i,a,o,1,s),e,t,n,r,void 0,c):this.add(od,e,t,n,r,[i,a,o],c)}pole(e,t,n,r,i,a,o=i,s=10){this.add(new Xi(o,i,a,s),e,t,n,r)}rod(e,t,n,r,i=r){let a=new K(...n).sub(new K(...t)),o=new Xi(i,r,a.length(),7);this.add(o,e,(t[0]+n[0])/2,(t[1]+n[1])/2,(t[2]+n[2])/2,void 0,new Et().setFromUnitVectors(new K(0,1,0),a.normalize()))}star(e,t,n,r,i){let a=new ka;for(let e=0;e<10;e++){let t=e/10*nd,n=i*(e%2?.5:1);e?a.lineTo(Math.sin(t)*n,Math.cos(t)*n):a.moveTo(0,i)}a.closePath(),this.add(new mo(a,{depth:i*.25,bevelThickness:i*.09,bevelSize:i*.07,bevelSegments:2}),e,t,n,r,void 0,[-.54,0,0])}build(e=!1){let t=new Dr;t.setAttribute(`position`,new hr(this.positions,3)),t.setAttribute(`normal`,new hr(this.normals,3)),t.setAttribute(`color`,new hr(this.colors,3)),t.setIndex(this.indices);let n=new hi(t,e?new ri({vertexColors:!0}):new Ro({vertexColors:!0}));return n.receiveShadow=n.castShadow=!e,this.positions=[],this.normals=[],this.colors=[],this.indices=[],n}},cd;function ld(){if(!cd){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);for(let[e,t]of[[0,1],[.125,.82],[.25,.56],[.5,.2],[.75,.05],[1,0]])n.addColorStop(e,`rgba(255,255,255,`+t+`)`);t.fillStyle=n,t.fillRect(0,0,128,128),cd=new Wi(e)}return cd}function ud(e,t,n,r,i,a){let o=new qr(new Nr({map:ld(),color:r,transparent:!0,opacity:a,depthWrite:!1,blending:2}));return o.scale.setScalar(i),o.position.set(e,t,n),o.renderOrder=4,o}var dd=new yo(1,1).rotateX(-Math.PI/2);function fd(e,t,n){let r=new hi(dd,new ri({map:ld(),transparent:!0,opacity:n,color:2306905,depthWrite:!1}));return r.scale.set(e,1,t),r}var pd=[{x:-8.05,z:-2.2,angle:.54},{x:-4.3,z:-6,angle:.27},{x:4.15,z:-6,angle:-.35},{x:8.9,z:-1.55,angle:-.6},{x:-8.5,z:4.15,angle:.56}],md={x:-.02,z:-1.72},hd={x:0,z:.68},gd={x:4.8,z:3.25,rx:2.37,rz:1.72},_d={layout:`village`,hero:`baker`,side:1,number:1,title:`Первый снег`,seed:0,task:`lap`,rx:13.25,rz:9.72,houses:pd,tree:md,plaza:hd,pond:gd,shore:Array.from({length:4},(e,t)=>({x:gd.x+(gd.rx+1)*Math.cos(t*Math.PI/2),z:gd.z+(gd.rz+1)*Math.sin(t*Math.PI/2)})),bench:{x:-2.05,z:4.15},men:[{x:-4.45,z:1.58},{x:0,z:6.42}],pines:[[-10.2,-.32,2.5],[-10,-4.1,3.8],[-1.42,-6.8,3.44],[1.27,-6.78,2.8],[-1.8,-5.64,1.65],[6.79,-4.56,2.04],[-6.58,-4.76,1.98],[10.45,1.76,2.69],[-5.7,6.93,2.42],[6.23,6.82,1.61],[9.86,3.17,1.61]],lamps:[{x:-8.74,z:.45},{x:-5.68,z:-3.67},{x:1.96,z:-4.3},{x:6.56,z:-2.74},{x:-1.7,z:.03},{x:1.64,z:.03},{x:-5.69,z:5.41},{x:8.95,z:4.23},{x:2.3,z:6},{x:-3.3,z:4.25}]};function vd(e){return{x:e.x+1.74*Math.sin(e.angle),z:e.z+1.74*Math.cos(e.angle)}}function yd(e){switch(e.hero){case`baker`:return[e.plaza];case`postman`:return e.houses.slice(1,3).map(vd);case`keeper`:return[{x:e.side*3.42,z:0}];case`musician`:return[{x:e.bench.x,z:e.bench.z+.74}];case`skater`:return[e.shore[e.side>0?0:2]]}}function bd(e){return Math.sin(e*.56)*Math.max(0,Math.min(1,(Math.abs(e)-1.3)/3))*.92}var xd=2.12,Sd=1.04;function Cd(e){return e.story?e.story.second:e.task===`bench`?[{x:e.bench.x,z:e.bench.z+.74}]:e.task===`friends`?e.men.map(e=>({x:e.x,z:e.z+.83})):e.shore}function wd(e){return e.story?e.hero===`skater`:e.task===`lap`}var Td=class{camera=new hs(-1,1,1,-1,.1,120);renderer;scene=new Nn;canvas=document.querySelector(`#world`);level=_d;angle=.751;center={x:0,z:0};factor=1;scale=1;touch=matchMedia(`(pointer: coarse)`).matches;portrait=innerHeight>innerWidth;autoFrame=!0;focus=()=>[_d.houses[0]];bounds=document.getElementById(`yard-frame`);frame;origin={x:0,y:0};onMove;constructor(){let e=this.renderer=new Qu({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:`high-performance`});e.shadowMap.enabled=!0,e.shadowMap.type=1;let t=new _s(`#ffe4da`,1.02);t.position.set(-6,10,5),t.castShadow=!0,t.shadow.mapSize.set(2048,2048),Object.assign(t.shadow.camera,{top:16,bottom:-16,left:-16,right:16,near:.1,far:43}),t.shadow.normalBias=.026,t.shadow.bias=-2e-4,t.shadow.radius=4,this.scene.add(new ns(`#a5c2ff`,`#9975ac`,1.34),t);let n=new _s(`#9fc5ff`,.45);n.position.set(1,2,-4),this.scene.add(n),this.resize(),window.addEventListener(`resize`,()=>this.resize()),new ResizeObserver(()=>this.resize()).observe(this.bounds)}reset(e=this.level,t=this.focus){this.level=e,this.focus=t,this.autoFrame=!0,this.fit()}resize(){let e=innerHeight>innerWidth;this.touch&&this.portrait!==e&&(this.autoFrame=!0),this.portrait=e,this.frame=this.bounds.getBoundingClientRect(),this.origin.x=this.frame.left+this.frame.width/2,this.origin.y=this.frame.top+this.frame.height/2,this.renderer.setPixelRatio(Math.min(devicePixelRatio,2,Math.max(1,Math.sqrt(295e4/(innerWidth*innerHeight))))),this.renderer.setSize(innerWidth,innerHeight,!1),this.fit()}fit(){let e=innerWidth,t=innerHeight,n=this.camera,r=Math.max(1,this.frame.width),i=Math.max(1,this.frame.height),a=r<e||i<t,o=rd((t/e-1.08)/.63);this.angle=.751+o*.182,a&&(this.factor=Math.max(1,this.factor));let s=this.level.rx*2+(a?1:2.25),c=19.7+(this.level.rz-9.72)*1.44+o*1.6,l=Math.min(r/s,i/c);if(this.autoFrame&&(this.factor=1,this.center={x:0,z:0},this.touch&&this.portrait)){let e=this.focus().map(e=>e.x),t=Math.min(...e),n=Math.max(...e),a=2.1,o=n-t+2*a,s=2*this.level.rz*Math.sin(this.angle)+2.2;this.factor=rd(Math.min(i/s,r/o)/l,1,2.85);let c=Math.max((n-t)/2,r/(2*l*this.factor)-a);this.center.x=rd(0,n-c,t+c)}this.scale=l*this.factor;let u=this.scene.background;u instanceof Wt&&(u.repeat.set(Math.min(1,e/t/1.6),Math.min(1,1.6*t/e)),u.offset.set((1-u.repeat.x)/2,(1-u.repeat.y)/2)),n.left=-this.origin.x/this.scale,n.right=(e-this.origin.x)/this.scale,n.top=this.origin.y/this.scale,n.bottom=(this.origin.y-t)/this.scale,n.updateProjectionMatrix();let d=r/this.scale/2,f=i/this.scale/2,p=Math.max(0,this.level.rx+.45-d*.7),m=Math.max(0,this.level.rz+1.38-f*.9);a&&this.factor===1&&(this.center={x:0,z:0}),this.center.x=rd(this.center.x,-p,p),this.center.z=rd(this.center.z,-m,m);let h=this.center.x,g=this.center.z+.12;n.position.set(h,40*Math.sin(this.angle),g+40*Math.cos(this.angle)),n.lookAt(h,0,g),n.updateMatrixWorld(),this.onMove?.(this.factor!==1||h!==0||this.center.z!==0)}ground(e,t,n=.15){return{x:this.center.x+(e-this.origin.x)/this.scale,z:this.center.z+.12+((t-this.origin.y)/this.scale+n*Math.cos(this.angle))/Math.sin(this.angle)}}hits(e,t,n){let r=this.ground(e.clientX,e.clientY,t.y),i=e.pointerType===`touch`?Math.max(n,17/this.scale):n;return Math.hypot(r.x-t.x,(r.z-t.z)*Math.sin(this.angle))<=i}zoom(e,t=this.origin.x,n=this.origin.y){this.autoFrame=!1;let r=this.ground(t,n);this.factor=rd(this.factor*e,.82,innerHeight>innerWidth?3.7:2.6),this.fit();let i=this.ground(t,n);this.center.x+=r.x-i.x,this.center.z+=r.z-i.z,Math.abs(this.factor-1)<.01&&(this.center={x:0,z:0}),this.fit()}pan(e,t){this.autoFrame=!1,this.center.x-=e/this.scale,this.center.z-=t/(this.scale*Math.sin(this.angle)),this.fit()}clearTown(){let{scene:e}=this;e.background instanceof Wt&&e.background.dispose(),e.background=null;let t=new Set,n=new Set;for(let r of[...e.children])r instanceof ts||(r.traverse(e=>{if(e instanceof hi||e instanceof Vi||e instanceof qr){e instanceof qr||n.add(e.geometry),e instanceof Di&&e.dispose();let r=Array.isArray(e.material)?e.material:[e.material];for(let e of r)t.add(e)}}),r.removeFromParent());for(let e of n)e.dispose();for(let e of t)e.dispose()}draw(){this.renderer.render(this.scene,this.camera)}};function Ed(e,t){if(e===`ru`||e===`en`)return e;for(let e of t){let t=e.split(`-`)[0].toLowerCase();if(t===`ru`||t===`en`)return t}return`en`}var Dd=`ru`;function Od(e){Dd=e}function Z(e,t){return Dd===`ru`?e:t}var kd={"Первый снег":`First Snow`,"Почтовая улица":`Post Office Lane`,"Пряничный ряд":`Gingerbread Row`,"Северный проспект":`North Avenue`,"Мост фонарей":`Lantern Bridge`,"Два берега":`Two Riverbanks`,"Синяя речка":`Blue River`,"Музыкальный переулок":`Melody Lane`,"Еловый поворот":`Spruce Bend`,"Улица колокольчиков":`Jingle Bell Street`,"Серебряный каток":`Silver Rink`,"Хрустальный лёд":`Crystal Ice`,"Озёрная площадь":`Lakeside Square`,"Мандариновый двор":`Tangerine Court`,"Снежная слобода":`Snowy Village`,"Лисья опушка":`Fox Hollow`,"Еловый переулок":`Fir Tree Lane`,"Мятный посёлок":`Peppermint Village`,"Клюквенная горка":`Cranberry Hill`,"Тихий берег":`Quiet Shore`,"Звёздный мыс":`Starlight Point`,"Вишнёвый сад":`Cherry Orchard`,"Лунная поляна":`Moonlit Glade`,Синичкино:`Chickadee Village`,"Иней на крышах":`Frosty Rooftops`,Снегири:`Bullfinch Village`,"Медовый уголок":`Honey Corner`,"Зимняя сказка":`A Winter Tale`,"Серебряный бор":`Silver Pines`,"Сонная роща":`Sleepy Grove`,"Малиновый мыс":`Raspberry Point`,"Южный склон":`South Slope`};function Ad(e){return Dd===`en`?kd[e]??e:e}var jd=document.documentElement,Md=document;function Nd(){return!!(Md.fullscreenElement||Md.webkitFullscreenElement)}function Pd(e,t,n){if(!(Md.fullscreenEnabled??Md.webkitFullscreenEnabled))return e.remove(),()=>{};function r(){let n=Nd();e.innerHTML=t(n),e.title=n?Z(`Выйти из полноэкранного режима`,`Exit fullscreen`):Z(`Развернуть на весь экран`,`Enter fullscreen`),e.setAttribute(`aria-label`,e.title),e.setAttribute(`aria-pressed`,String(n))}let i=()=>n(Z(`В этом браузере полный экран недоступен`,`Fullscreen is unavailable in this browser`));return e.onclick=async()=>{try{Nd()?Md.exitFullscreen?await Md.exitFullscreen():Md.webkitExitFullscreen?.():jd.requestFullscreen?await jd.requestFullscreen({navigationUI:`hide`}):jd.webkitRequestFullscreen?jd.webkitRequestFullscreen():i()}catch{i()}},Md.addEventListener(`fullscreenchange`,r),Md.addEventListener(`webkitfullscreenchange`,r),Md.addEventListener(`webkitfullscreenerror`,i),r(),()=>{Md.removeEventListener(`fullscreenchange`,r),Md.removeEventListener(`webkitfullscreenchange`,r),Md.removeEventListener(`webkitfullscreenerror`,i)}}var{houses:Fd,tree:Id,plaza:Ld,pond:Rd,shore:zd,bench:Bd,men:Vd,pines:Hd,lamps:Ud}=_d,Wd=1/8,Gd=62713,Kd=.56,qd=e=>(e%289-144)*Wd,Jd=e=>(Math.floor(e/289)-108)*Wd,Yd=({x:e,z:t})=>Math.round(t/Wd)*289+Math.round(e/Wd)+31356,Xd=e=>({x:qd(e),z:Jd(e)}),Q=(e,t)=>Math.hypot(e.x-t.x,e.z-t.z);function Zd(e,t,n){let r=n.x-t.x,i=n.z-t.z,a=r*r+i*i,o=a?Math.max(0,Math.min(1,((e.x-t.x)*r+(e.z-t.z)*i)/a)):0;return Math.hypot(e.x-t.x-o*r,e.z-t.z-o*i)}function Qd(e,t,n=_d){let r=Math.abs(e)/n.rx,i=Math.abs(t)/n.rz;switch(n.layout){case`street`:return(r**10+i**10)**.1;case`river`:return(r**4+i**4)**.25;case`corner`:return Math.max((r**9+i**9)**(1/9),Math.min(n.side*e/3.65,t/2.45));case`rink`:return Math.max(r,i,(r+i)/1.36)}let a=Math.atan2(t,e);return(Math.abs(e/n.rx)**2.35+Math.abs(t/n.rz)**2.35)**(1/2.35)+.014*Math.cos(a*7)+.012*Math.sin(a*5)}function $d(e,t,n=_d){let r=n.pond,i=Math.atan2((t-r.z)/r.rz,(e-r.x)/r.rx);return Math.hypot((e-r.x)/r.rx,(t-r.z)/r.rz)/(1+.045*Math.cos(3*i+.4)+.022*Math.sin(5*i))}function ef(e,t,n=_d){let{houses:r,tree:i,bench:a,pines:o,men:s,lamps:c}=n;if(n.layout===`river`&&Math.abs(t)>1.04&&Math.abs(e-bd(t))<2.38||Qd(e,t,n)>.901||$d(e,t,n)<1.07||Math.hypot(e-i.x,t-i.z)<1.73)return!0;for(let n of r){let r=e-n.x,i=t-n.z,a=Math.cos(n.angle),o=Math.sin(n.angle);if(Math.abs(r*a-i*o)<1.75&&Math.abs(r*o+i*a)<1.41)return!0}if(Math.abs(e-a.x)<1.02&&Math.abs(t-a.z)<.38)return!0;for(let[n,r,i]of o)if(Math.hypot(e-n,t-r)<.28*i)return!0;for(let n of s)if(Math.hypot(e-n.x,t-n.z)<.51)return!0;for(let n of c)if(Math.hypot(e-n.x,t-n.z)<.22)return!0;return!1}var tf=[1,-1,289,-289,290,288,-288,-290],nf=class{solid=new Uint8Array(Gd);depth=new Float32Array(Gd);open=new Uint8Array(Gd);parent=new Int32Array(Gd);queue=new Int32Array(Gd);winding=new Int32Array(Gd);visited=new Uint8Array(Gd);base;targetArea;area=0;revision=0;level;constructor(e,t=_d){this.level=t;let n=t.plaza;this.depth.fill(2);for(let e=0;e<Gd;e++)this.solid[e]=+ef(qd(e),Jd(e),t);for(let t of[...e,n])this.dab(t);let{x:r,z:i}=n,a=t.number===1?.81:1.28;this.line({x:r-a,z:i+.01},{x:r+a,z:i+.01}),this.line({x:r-a+.31,z:i+.21},{x:r+a-.31,z:i+.21}),this.base=this.depth.slice();let o=0;for(let e=0;e<Gd;e++)this.hasSnow(e)&&o++;this.targetArea=Math.ceil(o*98/100)*Wd*Wd,this.area=0}get clearedPercent(){return this.targetArea?Math.min(100,Math.floor(100*this.area/this.targetArea)):0}hasSnow(e){return!this.solid[e]&&this.depth[e]>=.56}reset(){this.depth.set(this.base);for(let e=0;e<Gd;e++)this.open[e]=+(this.depth[e]<.39);this.area=0,this.revision++}dab(e){if(Math.abs(e.x)>17.9||Math.abs(e.z)>13.4)return!1;let t=Yd(e),n=!1;for(let r=-8;r<=8;r++)for(let i=-8;i<=8;i++){let a=t+r*289+i;if(this.solid[a]!==0)continue;let o=Math.fround(Math.hypot(qd(a)-e.x,Jd(a)-e.z));o>=.975||o>=this.depth[a]||(o<.56&&this.depth[a]>=.56&&(this.area+=Wd*Wd),this.depth[a]=o,o<.39&&(this.open[a]=1),n=!0)}return n&&this.revision++,n}line(e,t){let n=Math.max(1,Math.ceil(Q(e,t)/.095));for(let r=1;r<=n;r++)this.dab({x:e.x+(t.x-e.x)*r/n,z:e.z+(t.z-e.z)*r/n})}near(e,t,n=!1){let r=Math.ceil(t/Wd),i=Yd(e),a=-1,o=t;for(let t=-r;t<=r;t++)for(let s=-r;s<=r;s++){let r=i+t*289+s;if(!this.open[r]||n&&this.parent[r]<0)continue;let c=Math.hypot(qd(r)-e.x,Jd(r)-e.z);c<o&&(o=c,a=r)}return a}valid(e,t){let n=Math.abs(e-t);return this.open[t]&&(n===1||n===289||this.open[e+Math.sign(t-e)*289]&&this.open[t-Math.sign(t-e)*289])}flood(e){let t=Yd(e);if(this.parent.fill(-1),!this.open[t])return 0;let n=1;this.queue[0]=t,this.parent[t]=t;for(let e=0;e<n;e++){let t=this.queue[e];for(let e of tf){let r=t+e;this.parent[r]===-1&&this.valid(t,r)&&(this.parent[r]=t,this.queue[n++]=r)}}return n}pathTo(e){let t=[];if(e<0||this.parent[e]<0)return t;for(;this.parent[e]!==e;)t.push(Xd(e)),e=this.parent[e];return t.push(Xd(e)),t.reverse()}route(e,t){return this.flood(e),this.pathTo(Yd(t))}farthest(e){let t=this.flood(e);return t?this.pathTo(this.queue[t-1]):[]}lap(){let e=Math.round(this.level.pond.z/Wd)+108,t=Math.round(this.level.pond.x/Wd)+144,n=this.visited,r=this.winding;n.fill(0);for(let i=t+1;i<289;i++){let a=e*289+i;if(!this.open[a]||n[a])continue;this.queue[0]=a,n[a]=1,this.parent[a]=a,r[a]=0;let o=1;for(let i=0;i<o;i++){let a=this.queue[i];for(let i of tf){let s=a+i;if(!this.valid(a,s))continue;let c=r[a];if(a%289>t&&(c+=+(s>=e*289)-(a>=e*289)),!n[s])r[s]=c,this.parent[s]=a,n[s]=1,this.queue[o++]=s;else if(r[s]!==c){let e=this.pathTo(a),t=this.pathTo(s),n=0;for(;n+1<Math.min(e.length,t.length)&&Yd(e[n+1])===Yd(t[n+1]);)n++;return e.slice(n).concat(t.slice(n).reverse())}}}}return[]}};function rf(e){let t=e.houses.length,n=[...e.houses.map(vd),e.plaza];function r(e){let t=n.findIndex(t=>Q(e,t)<.01);return t>=0?t:n.push(e)-1}let i=Cd(e).map(r),a=yd(e).map(r),o=e.story?.final.map(r),s=e.story?r(e.story.origin):t;function c({stage:r,connected:c,visits:l,jobs:u,finals:d}){let f=n.map(()=>!1);return r===0?(f[0]=!0,a.forEach((e,t)=>f[e]=!u[t]?.length)):r===1?(f[t]=!wd(e)&&(!e.story||e.hero===`baker`||e.hero===`keeper`),l.forEach((e,t)=>f[i[t]]=!e.length)):r===2&&(f[s]=!0,o?o.forEach((e,t)=>f[e]=!d[t].length):c.forEach((e,t)=>f[t]=!e)),f}function l(r,a,o){let s=r===t?e.number===1?1.74:2.2:i.includes(r)&&wd(e)?1.16:1;return Zd(n[r],a,o)<=s}return{sites:n,active:c,touches:l}}var af={ru:[`вверху слева`,`вверху по центру`,`вверху справа`,`слева`,`в центре двора`,`справа`,`внизу слева`,`внизу по центру`,`внизу справа`],en:[`top left`,`top center`,`top right`,`left`,`center`,`right`,`bottom left`,`bottom center`,`bottom right`]},of=new Intl.PluralRules(`ru`),sf=e=>String(e).padStart(2,`0`);function cf(e){let t=Math.floor(e/1e3),n=Math.floor(t/60),r=Math.floor(n/60);return(r?r+`:`+sf(n%60):sf(n))+`:`+sf(t%60)}function lf(e){if(Dd===`en`)return`${e} ${e===1?`gift`:`gifts`}`;let t=of.select(e);return`${e} ${t===`one`?`подарок`:t===`few`?`подарка`:`подарков`}`}var uf={baker:{ru:`Пекарня`,en:`Bakery`},postman:{ru:`Почта`,en:`Post office`},skater:{ru:`Прокат`,en:`Skate rental`},musician:{ru:`Дом с нотой`,en:`Music house`},keeper:{ru:`Дом фонарщика`,en:`Lamplighter’s house`}};function df({houses:e,hero:t},n){let r=e[n],i=n===0?uf[t][Dd]:Z(`Остался дом`,`Last house`),a=e=>e.z<-4?0:e.z>3?2:1,o=a(r),s=e.filter(e=>a(e)===o),c=s.filter(e=>e.x<r.x).length,l=s.length-c-1,u=Math.abs(r.x)<1||o===0&&c===l&&c>0,d=c===l?r.x<0:c<l,f=Math.min(c,l)+1;if(Dd===`en`){let e=[`top`,`middle`,`bottom`][o],t=d?`left`:`right`;return u||f===1?`${i} · ${e} ${u?`center`:t}`:`${i} · ${e} row, ${f===2?`2nd`:f===3?`3rd`:f+`th`} from ${t}`}let p=[`вверху`,`в середине`,`внизу`][o];if(u)return`${i} ${p} по центру`;let m=d?`слева`:`справа`;return f===1?`${i} ${p} ${m}`:n===0&&(t===`postman`||t===`skater`)?`${i} · ${f}-й дом ${m} ${p}`:`${i} ${p}, ${f===2?`второй`:f+`-й`} ${m}`}var ff={sound:`<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14"/>`,muted:`<path d="M3 9h4l5-4v14l-5-4H3z" fill="currentColor"/><path d="m16 10 5 5m0-5-5 5"/>`,help:`<path d="M7.5 8a4.5 4 0 1 1 7 3.4C13 12.4 12 13 12 15"/><circle cx="12" cy="19" r="1.5" stroke="none" fill="currentColor"/>`,menu:`<path d="M4 6h16M4 12h16M4 18h16"/>`,globe:`<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4" ry="10"/><path d="M2 12h20"/>`,fullscreen:`<path d="M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5"/>`,shrink:`<path d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6"/>`,center:`<circle cx="12" cy="12" r="7"/><path d="M12 2v5m0 10v5M2 12h5m10 0h5"/>`,minus:`<path d="M5 12h14"/>`,plus:`<path d="M5 12h14M12 5v14"/>`,left:`<path d="m15 6-6 6 6 6"/>`,right:`<path d="m9 6 6 6-6 6"/>`,down:`<path d="m6 9 6 6 6-6"/>`,close:`<path d="m6 6 12 12M6 18 18 6"/>`,drag:`<rect x="5.5" y="2" width="13" height="20" rx="6.5"/><path d="M12 2v8H6"/><path fill="currentColor" d="M11 3a6 6 0 0 0-5 6h5z"/>`,touch:`<path d="M8 14V4a2 2 0 0 1 4 0v5l7 2q2 .5 2 3l-1 6q0 2-2 2H10l-7-8q-1-2 1-3l1 .2z"/>`,move:`<path d="M12 3v18M3 12h18M9 6l3-3 3 3m0 12-3 3-3-3m9-9 3 3-3 3M6 9l-3 3 3 3"/>`,star:`<path d="m12 2 3.2 6.6 7.3 1-5.3 5.2 1.3 7.2-6.5-3.4L5.5 22l1.3-7.2-5.3-5.2 7.3-1z" fill="currentColor"/>`,snow:`<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2 3-2M9 20l3-2 3 2M4 10.5 7 9l-.2-3.5M20 13.5 17 15l.2 3.5M4 13.5 7 15l-.2 3.5M20 10.5 17 9l.2-3.5"/>`,fire:`<path d="M12 22c-6 0-10-6-6-13q0 3 3 4C8 8 15 7 12 2q6 3 6 10l2-3c3 7-1 13-8 13Z"/>`,pickup:`<path d="m11 4 3 6 6 1-4.5 4.5 1 6-5.5-3-5.5 3 1-6L2 11l6-1z" fill="#ffdc60" stroke="#ae5919" stroke-width="1.5"/><path d="M20 2v4m-2-2h4" stroke="#d98319"/>`,cup:`<path d="M3 9h14v6a6 6 0 0 1-6 6H9a6 6 0 0 1-6-6Zm14 1h2a3 3 0 0 1 0 6h-2M7 6q2-1 0-4m6 4q2-1 0-4"/>`},pf=e=>`<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${ff[e]}</svg>`,mf=(e,t)=>`<button type="button" class="hud-button" data-key="${e}" aria-label="${t}" title="${t}">${pf(e)}</button>`,hf=(e,t,n)=>`<path fill="#ffe59a" transform="translate(${e} ${t}) scale(${n})" d="M0 -1Q.12 -.1 .74 0 .12 .1 0 1-.12 .1-.74 0-.12-.1 0-1Z"/>`,gf=`<svg viewBox="0 0 48 44" aria-hidden="true">
  <path d="m23 4 5.8 11.6L42 17.5l-9.6 9.3 2.2 13.1L23 33.6l-11.6 6.3 2.2-13.1L4 17.5l13.2-1.9Z"
    fill="#ffc638" stroke="#ae5919" stroke-width="2.6" stroke-linejoin="round"/>
  <path d="M23 7v16L7 18.5l11.5-1.6Z" fill="#fff3a1"/>
  <path d="m23 23 10 14-10-5.3L13 37Z" fill="#ed8a24"/>
  <path d="m23 23 16-4.5-8 7.7L33 37Z" fill="#ffac23"/>
  <path d="m23 7 4.7 9.8L39 18.5 23 23Z" fill="#ffda50"/>
  <path d="M40 1v10m-5-5h10M6 6v6m-3-3h6" stroke="#d98519" stroke-width="2" stroke-linecap="round"/>
</svg>`,_f=`<svg class="hud-flame" viewBox="0 0 40 40" aria-hidden="true">
  <path d="M20 37C8 37 2 25 9 14q0 5 5 6C11 13 24 11 19 2q12 6 10 18l4-5c6 13-2 22-13 22Z" fill="#ef713b" stroke="#ffd779" stroke-width="1.6" stroke-linejoin="round"/>
  <path d="M20 36C7 33 12 23 18 18q-1 4 2 5 5-6 4-11c10 14 4 23-4 24Z" fill="#ffb62e"/>
  <path d="M20 35c-6-1-5-7 0-11q0 3 3 4c3 4 0 7-3 7Z" fill="#fff5be"/>
  ${hf(9,8,4)}${hf(33,7,3)}
</svg>`,vf={parcel:`<g transform="rotate(-8,40,44)">
    <path d="M17 33h46v25L40 66 17 58Z" fill="#ce3446" stroke="#812944" stroke-width="2"/>
    <path d="m40 40 22-8v25l-22 8Z" fill="#ac293e"/>
    <path d="m14 29 26-9 26 9v8l-26 8-26-8Z" fill="#eb4357" stroke="#92233a" stroke-width="2"/>
    <path d="m14 29 26 8 26-8-26-9Z" fill="#ff8072"/>
    <path d="M27 60V33l24-8M53 60V33l-24-8" fill="none" stroke="#ffda59" stroke-width="5"/>
    <path d="M40 28C12 28 24 6 40 27 52 6 66 28 40 28Z" fill="none" stroke="#ffe494" stroke-width="4"/>
    ${hf(13,44,5)}${hf(65,49,6)}
  </g>`,window:`<rect x="18" y="16" width="44" height="48" rx="4" fill="#873940" stroke="#512438" stroke-width="2"/>
    <path d="M23 21h34v37H23Z" fill="#ffbb42"/>
    <circle cx="40" cy="41" r="15" fill="#ffec94"/>
    <path d="M23 21h34v37H23Zm17 0v37M23 38h34" fill="none" stroke="#9e5537" stroke-width="4"/>
    <path d="M20 18Q41 35 23 43l5 16h-9ZM60 18Q39 35 57 43l-5 16h9Z" fill="#bb3647"/>
    <path d="M15 61h50" stroke="#f4faff" stroke-width="7"/>
    ${hf(18,30,6)}${hf(54,48,4)}`,gate:`<path d="M11 56q25-9 58 0l-10 9H21Z" fill="#cbe5fd"/>
    <path d="M14 30h6v27h-6ZM60 30h6v27h-6Z" fill="#96413a" stroke="#542538" stroke-width="2"/>
    <path d="M21 39h9m-9 11h9m20-11h9m-9 11h9" stroke="#cd7748" stroke-width="4"/>
    <path d="M13 21h8v9h-8ZM59 21h8v9h-8Z" fill="#ffe781" stroke="#fff1d8" stroke-width="2"/>
    <path d="m40 16 4 11 12 1-9 8 3 12-10-6-10 6 3-12-9-8 12-1Z" fill="#ffdc59" stroke="#fff1a7" stroke-width="2"/>`,baker:`<g transform="rotate(-8,40,44)">
    <path d="M12 43 20 57Q40 67 60 57L68 43" fill="#c45940" stroke="#893841" stroke-width="2"/>
    <path d="M16 47Q40 59 64 47" fill="none" stroke="#ffd681" stroke-width="3"/>
    <ellipse cx="40" cy="40" rx="27" ry="11" fill="#8f3340"/>
    <ellipse cx="40" cy="39" rx="24" ry="9" fill="#ce344b"/>
    <path d="M21 43 37 31M29 47 49 32M43 48 59 36M22 35 42 48M34 31 54 46M48 32 61 41" fill="none" stroke="#ffbb51" stroke-width="4.3"/>
    <ellipse cx="40" cy="40" rx="27" ry="11" fill="none" stroke="#ee9044" stroke-width="7" stroke-dasharray="2 4"/>
    <ellipse cx="40" cy="39" rx="27" ry="11" fill="none" stroke="#ffe199" stroke-width="5.4" stroke-dasharray="1 5"/>
    <path d="M28 25q3-3 0-6m11 5q-3-3 0-6t0-6m11 12q-3-3 0-6" fill="none" stroke="#ffefdf" stroke-width="2.3"/>
  </g>`,postman:`<g transform="rotate(-11 40 40)">
    <rect x="14" y="24" width="52" height="35" rx="4" fill="#d79756" stroke="#753d41" stroke-width="2"/>
    <rect x="14" y="22" width="52" height="34" rx="4" fill="#fff1cd"/>
    <path d="M17 53 40 34 63 53" fill="#ffe1ae" stroke="#cd9057" stroke-width="2"/>
    <path d="M15 25 40 45 65 25" fill="#fff8e9" stroke="#ce7c49" stroke-width="3"/>
    <circle cx="40" cy="43" r="8" fill="#bc3445" stroke="#932a3c" stroke-width="2"/>
    ${hf(40,43,6)}
    <path d="M20 24h40" stroke="#ca3c4c" stroke-width="3" stroke-dasharray="4 8"/>
  </g>`,skater:`<g transform="rotate(-12 40 40)">
    <path d="M25 51v9m24-9v9m-29 1h35q8 0 10-7" fill="none" stroke="#ebfdff" stroke-width="4"/>
    <path d="M17 21h23q0 15 13 18 11 2 10 12H17Z" fill="#61c9d1" stroke="#223757" stroke-width="2.5"/>
    <path d="M17 51h46" stroke="#653e40" stroke-width="5"/>
    <path d="M17 20h24" stroke="#fff4dd" stroke-width="10"/>
    <path d="m35 30 7-2m-5 8 8-3m-4 8 7-4" stroke="#fff7df" stroke-width="3"/>
    <path d="M19 48v-9l10 9Z" fill="#1e8493"/>
    <path d="M49 40q11 1 12 8H46Z" fill="#f3fffe"/>
    ${hf(26,32,6)}
  </g>`,musician:`<g transform="rotate(8 40 42)">
    <path d="M18 29h43v27H18Z" fill="#71334d" stroke="#462f45" stroke-width="3"/>
    <path d="M31 30v25m6-25v25m6-25v25m6-25v25" stroke="#eda556" stroke-width="3"/>
    <rect x="14" y="26" width="13" height="33" rx="4" fill="#d74b48" stroke="#752f42" stroke-width="2"/>
    <rect x="52" y="26" width="14" height="33" rx="4" fill="#c43b46" stroke="#752f42" stroke-width="2"/>
    <path d="M18 30h7v25h-7Z" fill="#fff1cf"/>
    <path d="M18 35h4m-4 6h4m-4 8h4" stroke="#29263b" stroke-width="3"/>
    <path d="M59 34v18" stroke="#ffd889" stroke-width="4" stroke-dasharray=".1 8"/>
    <path d="M30 19v-8l13-3v8" stroke="#ffda77" stroke-width="3" fill="none"/>
    <ellipse cx="27" cy="20" rx="5" ry="3.5" fill="#ffda77"/><ellipse cx="40" cy="17" rx="5" ry="3.5" fill="#ffda77"/>
  </g>`,keeper:`<circle cx="40" cy="42" r="24" fill="#ffbf61" opacity=".25"/>
    <circle cx="40" cy="17" r="6" stroke="#ffd379" stroke-width="3" fill="none"/>
    <path d="M25 30h30l-4 25H29Z" fill="#ffb63c" stroke="#1b3646" stroke-width="4"/>
    <path d="M40 53q-12-2-2-12l3-7q13 17-1 19" fill="#fffbc6"/>
    <path d="M21 31 40 19l19 12Zm6 24h26l4 6H23Z" fill="#28736c" stroke="#1b3646" stroke-width="3"/>
    <path d="M28 25 40 18l12 7" fill="none" stroke="#fff4df" stroke-width="4"/>
    <path d="M14 39h5m-2 12 4-3m45-9h-5m2 12-4-3" stroke="#ffdf84" stroke-width="3"/>`,lap:`<g transform="rotate(10,40,40)">
    <path d="M25 51v9m24-9v9m-29 1h33q8 0 11-7" fill="none" stroke="#c3e9fa" stroke-width="4"/>
    <path d="M18 22h23q-1 16 11 17t11 12H18Z" fill="#fff2db" stroke="#74404a" stroke-width="2"/>
    <path d="M18 51h44" stroke="#8f5036" stroke-width="4"/>
    <path d="M17 22h24" stroke="#c53844" stroke-width="9"/>
    <path d="m36 30 7-2m-5 8 7-3m-3 7 6-3" stroke="#df5366" stroke-width="3"/>
  </g>`,bench:`<g transform="rotate(-5,40,40)">
    <path d="M14 59q24-9 52 1-27 21-52-1Z" fill="#e1efff"/>
    <path d="M23 27v33m33-33v33" stroke="#382f47" stroke-width="5"/>
    <path d="M18 29h43v13H18Zm-2 17h48v6H16Z" fill="#cc6542" stroke="#853a32" stroke-width="2"/>
    <path d="M20 31h39m-39 6h39m-42 10h46" stroke="#ffb161" stroke-width="3"/>
    <path d="M17 29Q20 21 38 25T62 28V31H17Z" fill="#fcfcfe"/>
    <circle cx="49" cy="39" r="5" fill="#ad3d44"/><path d="m48 33 4-6" stroke="#76a97e" stroke-width="3"/>
  </g>`,friends:`<g transform="rotate(7,40,40)">
    <circle cx="40" cy="51" r="16" fill="#e0f1ff"/><circle cx="40" cy="31" r="12" fill="#fffdf4"/>
    <path d="m25 51-9-9m39 9 9-9" stroke="#854734" stroke-width="3"/>
    <path d="M26 40q16 6 24 0l6 12" stroke="#cf3d39" stroke-width="6" fill="none"/>
    <path d="M28 24Q31 6 46 14l5 8" fill="#c3383d"/><path d="M27 24h24" stroke="#fff3df" stroke-width="5"/>
    <circle cx="50" cy="14" r="4" fill="#fff3df"/>
    <path d="m38 32-14 3 14 1" fill="#fb8936"/>
    <g fill="#243a57"><circle cx="34" cy="30" r="1.7"/><circle cx="43" cy="30" r="1.7"/>
    <circle cx="38" cy="51" r="2"/><circle cx="38" cy="59" r="2"/></g>
  </g>`,shore:`<ellipse cx="40" cy="50" rx="27" ry="12" fill="#61bdda" stroke="#d7f0ff" stroke-width="3"/>
    <path d="m19 51 9-2m24 3 8-2m-26 6 11-2" stroke="#bce6ff" stroke-width="2"/>
    <path d="M40 14v8m-9 2-2 21h22l-2-21Z" fill="#ffce6d" stroke="#733b47" stroke-width="4"/>
    <path d="M25 25 40 14l15 11Zm2 17h26v5H27Z" fill="#b63a39"/>
    <path d="M28 22 40 15l12 7" stroke="#fff5da" stroke-width="4"/>
    ${hf(40,34,8)}`,homes:`<path d="M9 62q31-11 62 0l-11 6q-20 9-40 0z" fill="#d4e5ff"/>
    <path d="M18 37 40 17l22 20v24H18Z" fill="#b23a42"/>
    <path d="M48 18h8v11h-8Z" fill="#f3a268"/>
    <path d="M16 38 40 17l24 21" stroke="#f8fcff" stroke-width="8" fill="none"/>
    <path d="M27 60V44h12v16" fill="#724351"/>
    <path d="M43 43h12v12H43Z" fill="#ffe48f"/>
    <circle cx="40" cy="33" r="5" fill="#ffe48f"/>`,holiday:`<path d="M40 58v8" stroke="#996352" stroke-width="7"/>
    <path d="M40 20 15 58Q40 66 65 58Z" fill="#165747" stroke="#dbfbff" stroke-width="3"/>
    <path d="M40 17 20 45Q40 52 60 45Z" fill="#237663" stroke="#dbfbff" stroke-width="3"/>
    <path d="M40 15 27 33Q40 39 53 33Z" fill="#308d79" stroke="#dbfbff" stroke-width="3"/>
    <path d="m40 8 3 6 6 1-5 4 1 7-5-3-5 3 1-7-5-4 6-1Z" fill="#ffcc58"/>
    <circle cx="31" cy="40" r="3" fill="#fd6767"/><circle cx="49" cy="53" r="3" fill="#ffd675"/>`},yf=e=>`<svg aria-hidden="true" viewBox="0 0 80 80" class="hud-pin" stroke-linecap="round" stroke-linejoin="round">
  <circle cx="40" cy="40" r="38" fill="#f0c77c"/>
  <circle cx="40" cy="40" r="35.5" fill="#425e86" stroke="#fff1cd" stroke-width="2"/>
  <path d="M9 49Q41 71 71 49A32 32 0 0 1 9 49" fill="#5b759c"/>
  ${hf(17,26,5)}${hf(61,20,6)}${hf(42,68,3)}
  ${vf[e]}</svg>`,bf=`<svg class="hud-present" viewBox="0 0 40 40" aria-hidden="true">
  <g transform="rotate(-8,20,20)">
    <path d="M5 16h30v18q0 3-3 3H8q-3 0-3-3z" fill="#c73549" stroke="#81293c" stroke-width="1.5"/>
    <path fill="#ed5261" d="M6 17h15v18H8q-2 0-2-2Z"/>
    <path d="M20 14C-6 12 13-9 20 14 27-9 46 12 20 14Z" fill="none" stroke="#ffd574" stroke-width="3.5"/>
    <rect x="2" y="12" width="36" height="9" rx="2.5" fill="#fa6571" stroke="#922d46" stroke-width="1.5"/>
    <path fill="#ffda71" d="M16 12h8v25h-8Z"/><path fill="#fff1ae" d="M16 12h4v24h-4Z"/>
    <path d="M5 14h30" fill="none" stroke="#ffe0ab" stroke-width="2" stroke-linecap="round"/>
  </g>
</svg>`,xf=`<svg class="hud-winter" aria-hidden="true" viewBox="0 0 236 100" stroke-linecap="round" stroke-linejoin="round">
  <defs>
    <linearGradient id="hud-sky" x2="0" y2="1">
      <stop stop-color="#21385d"/><stop offset="1" stop-color="#729ccc"/>
    </linearGradient>
  </defs>
  <path d="M21 77C45-21 189-21 215 77Z" fill="url(#hud-sky)"/>
  <path fill="#ffe59a" d="M105 15a12 12 0 1 0 15 15 14 14 0 0 1-15-15"/>
  ${hf(64,32,6)}${hf(126,16,5)}${hf(132,41,4)}${hf(175,33,6)}
  ${[20,38,53,102,120,168,193,212].map((e,t)=>`<path fill="${t%2?`#38567a`:`#58779b`}" d="M${e} ${40+t*13%17}l-9 19h4l-7 12h24l-7-12h4z"/>`).join(``)}
  <path d="M3 78Q36 58 110 68T233 74Q193 91 116 93T3 78" fill="#c6def9"/>
  <path d="M6 80Q49 73 120 77T183 65Q211 64 234 75Q194 89 125 89T6 80" fill="#f3fbff"/>
  <g transform="translate(36 14)">${vf.homes}</g>
  <path d="M69 75C73 89 130 74 120 91M114 81Q143 84 158 76" stroke="#97b9e6" fill="none" stroke-width="3" stroke-dasharray="2 5"/>
  <g transform="translate(110 5) scale(1.13)">${vf.holiday}</g>
</svg>`;function Sf(){let e={baker:[Z(`Праздничный пирог`,`Holiday pie`),Z(`Соедини пекарню и ёлку`,`Link the bakery to the tree`)],postman:[Z(`Два письма`,`Two letters`),Z(`От почты к двум домам`,`Link the post office to two homes`)],skater:[Z(`Первый лёд`,`First ice`),Z(`От проката к пруду`,`From the skate rental to the pond`)],musician:[Z(`Зимний концерт`,`Winter concert`),Z(`От дома с нотой к скамейке`,`From the music house to the bench`)],keeper:[Z(`Фонарщик`,`The lamplighter`),Z(`Зажги фонарь за мостом`,`Light the lamp across the bridge`)],lap:[Z(`Зимняя прогулка`,`Winter walk`),Z(`Замкни тропу вокруг пруда`,`Make a loop around the pond`)],bench:[Z(`Тихий уголок`,`A quiet corner`),Z(`Соедини ёлку и скамейку`,`Link the tree to the bench`)],friends:[Z(`Снежные друзья`,`Snowy friends`),Z(`От ёлки к снеговикам`,`From the tree to the snowmen`)],shore:[Z(`У пруда`,`By the pond`),Z(`От ёлки к четырём звёздам`,`Link the tree to four stars`)],homes:[Z(`Все на праздник`,`Everyone’s invited`),Z(`Соедини дома с ёлкой`,`Link the houses to the tree`)],holiday:[Z(`Тропинки готовы`,`Paths cleared`),Z(`С Новым годом!`,`Happy New Year!`)]},t={baker:[[`homes`,Z(`Пирог остывает`,`The pie is cooling`),Z(`Позови соседей к ёлке`,`Invite the neighbors to the tree`)],[`gate`,Z(`Последний гость`,`One last guest`),Z(`От ёлки к калитке`,`From the tree to the gate`)]],postman:[[`parcel`,Z(`Пропажа`,`Lost in the snow`),Z(`Откопай посылку`,`Dig up the parcel`)],[`window`,Z(`Особый адрес`,`A special address`),Z(`От посылки к тёплому окну`,`From the parcel to the lit window`)]],keeper:[[`keeper`,Z(`Два берега`,`Two riverbanks`),Z(`Зажги фонари на берегах`,`Light the lamps on both banks`)],[`window`,Z(`Тебя ждут`,`Someone’s waiting`),Z(`От ёлки к тёплому окну`,`From the tree to the lit window`)]],musician:[[`musician`,Z(`Под снегом`,`Under the snow`),Z(`Откопай два инструмента`,`Dig up two instruments`)],[`bench`,Z(`Зимний концерт`,`Winter concert`),Z(`Позови соседей к скамейке`,`Invite the neighbors to the bench`)]],skater:[[`lap`,Z(`Вдоль берега`,`Along the shore`),Z(`Замкни тропу вокруг катка`,`Make a loop around the rink`)],[`skater`,Z(`Все на лёд`,`Time to skate`),Z(`Проведи детей на каток`,`Lead the children to the rink`)]]};return(n,r)=>{if(n.story&&(r===1||r===2))return t[n.hero][r-1];let i=[n.hero,n.task,`homes`,`holiday`][r];return[i,...e[i]]}}function Cf(e,t=!0){let n=matchMedia(`(pointer: coarse)`).matches,r=Sf(),i=[[n?`touch`:`drag`,n?Z(`Проведи пальцем по снегу, чтобы расчистить тропинку.`,`Drag your finger through the snow to clear a path.`):Z(`Зажми левую кнопку мыши и веди по снегу.`,`Hold the left mouse button and drag through the snow.`)],[`star`,Z(`За каждое задание получишь звезду. Выполни все три, и откроется следующий двор. В этом тебя ждут подарок и тепло без ограничений.`,`Earn a star for each task. Finish all three to unlock the next yard and get a gift and unlimited warmth here.`)],[`fire`,Z(`Тепло уходит только на свежий снег. Веди тропу от дома героя или зажжённой ёлки мимо фонарей. Каждый даст +3 тепла.`,`Only fresh snow costs warmth. Clear a path from the starting house or the lit tree past the lamps. Each lamp gives you +3 warmth.`)],[`pickup`,Z(`Проведи лопатой по золотой звёздочке, чтобы получить +2 тепла.`,`Sweep over a golden star for +2 warmth.`)],[`cup`,Z(`Когда тепло закончится, нажми на кружку какао во дворе. В меню можно включить «Уютную уборку» без ограничений.`,`Out of warmth? Pick up the mug of cocoa. For unlimited warmth, turn on Cozy Clearing in the menu.`)],[`snow`,Z(`Расчисти двор на 100%, чтобы получить достижение «Чистый двор», звезду и подарок. Фонарик покажет, где остался снег.`,`Clear 100% of the snow to earn Spotless Yard, a star and a gift. The lantern shows you where snow remains.`)],[`move`,n?Z(`Двигай двор двумя пальцами. Разведи их, чтобы приблизить, и сведи, чтобы увидеть весь двор.`,`Drag with two fingers to move around. Spread them to zoom in or pinch to see the whole yard.`):Z(`Меняй масштаб колёсиком или кнопками +\xA0и\xA0−. Двигай двор правой кнопкой мыши.`,`Zoom with the mouse wheel or +\xA0and\xA0−. Hold the right mouse button and drag to move around.`)],[`center`,Z(`Приблизив двор, нажми на прицел, чтобы снова увидеть его целиком.`,`Click the crosshair to see the whole yard again.`)],[`snow`,Z(`Присмотрись к сугробам. Из снега могут торчать ушки, ленточка или кусочек игрушки.`,`Look closely at the drifts. You might spot a pair of ears, a ribbon or a toy peeking out.`)]].filter(([e])=>!n||e!==`center`),a=`<a class="hud-author" href="https://nezabytovsky.github.io/" target="_blank" rel="noopener"
          aria-description="${Z(`Откроется в новой вкладке`,`Opens in a new tab`)}">
         <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
           <circle cx="12" cy="7" r="4"/><path d="M4 21a8 7 0 0 1 16 0"/>
         </svg>
         ${Z(`Об авторе`,`About the author`)}
         <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
           <path d="M5 19 19 5M7 5h12v12"/>
         </svg>
       </a>`,o=document.createElement(`div`);o.className=`winter-hud`,o.innerHTML=`
    <div class="hud-wish" hidden aria-hidden="true"></div>
    <header class="hud-brand">
      <h1 class="hud-title">
        <span>${Z(`Тропинки`,`Winter`)}<svg aria-hidden="true" viewBox="0 0 36 36">
          ${hf(15,14,13)}${hf(29,25,6)}${hf(5,28,4)}
        </svg></span>
        <i><svg aria-hidden="true" viewBox="0 0 24 24">${hf(12,12,11)}</svg>${Z(`к празднику`,`Paths`)}</i>
      </h1>
      <button type="button" class="hud-level" data-key="level" aria-haspopup="dialog" title="${Z(`Выбрать двор`,`Choose a yard`)}">
        <b></b><span></span>${pf(`down`)}
      </button>
    </header>
    <div class="hud-heat" hidden>
      ${_f}
      <div class="hud-heat-reading">
        <span class="hud-heat-label">${Z(`Тепло`,`Warmth`)}</span>
        <span class="hud-heat-gain"></span>
        <b class="hud-heat-value"></b>
      </div>
      <div class="hud-heat-track" role="meter" aria-label="${Z(`Тепло`,`Warmth`)}" aria-valuemin="0"><div></div></div>
    </div>
    <div class="hud-options">
      ${n?``:mf(`sound`,Z(`Звук`,`Sound`))+mf(`help`,Z(`Как играть`,`How to play`))}${mf(`menu`,Z(`Меню`,`Menu`))}
    </div>
    <div class="hud-inventory">
      <button type="button" class="hud-gifts" data-key="lantern">
        ${bf}<b class="hud-gift-count"></b>
        <svg class="hud-lamp" viewBox="6 6 68 68" aria-hidden="true" stroke-linecap="round" stroke-linejoin="round">${vf.keeper}</svg>
        <span>${Z(`Фонарик`,`Lantern`)}</span>
      </button>
      <div class="hud-gain" role="status"></div>
    </div>
    <div class="hud-tools">
      ${mf(`center`,Z(`Показать весь двор`,`Show the whole yard`))}
      ${mf(`fullscreen`,Z(`Развернуть на весь экран`,`Enter fullscreen`))}
      ${mf(`minus`,Z(`Отдалить`,`Zoom out`))}${mf(`plus`,Z(`Приблизить`,`Zoom in`))}
    </div>
    <section class="hud-quest" aria-label="${Z(`Задание`,`Task`)}">
      <div class="hud-main">
        <div class="hud-picture"></div>
        <div class="hud-content" aria-live="polite" aria-atomic="true">
          <div class="hud-heading"><span></span><div class="hud-stars"></div></div>
          <strong class="hud-task"></strong>
          <div class="hud-result">${Z(`Звёзд собрано`,`Stars collected`)} <b data-stat="stars"></b></div>
          <div class="hud-tip"></div>
        </div>
        <button type="button" class="hud-next" data-key="next" hidden>${Z(`Следующий двор`,`Next yard`)}${pf(`right`)}</button>
      </div>
      <div class="hud-bonus">
        <span>${Z(`Расчищено`,`Cleared`)} <b class="hud-bonus-percent"></b></span>
        <div class="hud-track" aria-hidden="true"><div></div></div>
        <span class="hud-medal">${pf(`star`)}<b>${Z(`Чистый двор`,`Spotless Yard`)}</b></span>
      </div>
    </section>
    <div class="hud-toast" role="status"></div>
    <div class="hud-pickups" aria-hidden="true"></div>
    <dialog class="hud-help" aria-labelledby="hud-help-title">
      ${mf(`close`,Z(`Закрыть`,`Close`))}
      <div class="hud-lantern" hidden>
        <div class="hud-lantern-head">
          ${yf(`keeper`)}
          <div>
            <h2 id="hud-lantern-title">${Z(`Волшебный фонарик`,`Magic Lantern`)}</h2>
            <div class="hud-balance">${bf} ${Z(`В запасе`,`You have`)} <b></b></div>
          </div>
        </div>
        <p id="hud-lantern-note"></p>
        <p class="hud-earning">${Z(`Получи подарок за три задания и ещё один за достижение «Чистый двор».`,`Earn one gift for all three tasks and another for Spotless Yard.`)}</p>
        <div class="hud-row">
          <button type="button" data-key="leave-lantern">${Z(`К игре`,`Back to game`)}</button>
          <button type="button" data-key="light" aria-describedby="hud-lantern-note">${Z(`Зажечь за 1 подарок`,`Light for 1 gift`)}</button>
        </div>
      </div>
      <div class="hud-menu" hidden>
        <div class="hud-language">
          <button type="button" data-key="language" lang="${Z(`en`,`ru`)}" aria-label="${Z(`Switch to English`,`Переключить на русский`)}">
            ${pf(`globe`)}${Z(`EN`,`RU`)}
          </button>
        </div>
        ${xf}
        <h2 id="hud-menu-title">${Z(`Тропинки к празднику`,`Winter Paths`)}</h2>
        <p class="hud-menu-progress" id="hud-saved-yard"></p>
        <div class="hud-save-warning" role="alert" hidden>${Z(`Не всё удалось сохранить. Часть прогресса исчезнет при закрытии страницы.`,`Some progress could not be saved and will be lost when you close this page.`)}</div>
        <section class="hud-stats" aria-label="${Z(`Статистика игры`,`Game stats`)}">
          <div class="hud-stats-total">${gf} ${Z(`Звёзд собрано`,`Stars collected`)} <b data-stat="stars"></b></div>
          <dl>
            <div><dt>${Z(`Пройдено дворов`,`Yards finished`)}</dt><dd data-stat="completed"></dd></div>
            <div title="${Z(`Достижение за расчистку двора на 100%`,`Clear 100% of a yard to earn this achievement`)}"><dt>${Z(`Чистый двор`,`Spotless Yard`)}</dt><dd data-stat="clean"></dd></div>
            <div><dt>${Z(`Время в игре`,`Time played`)}</dt><dd data-stat="time"></dd></div>
          </dl>
        </section>
        <button type="button" data-key="resume" aria-describedby="hud-saved-yard"></button>
        <button type="button" data-key="new-game">${Z(`Новая игра`,`New game`)}</button>
        ${n?`<button type="button" data-key="help">${pf(`help`)}${Z(`Как играть`,`How to play`)}</button>`:``}
        <div class="hud-volume">
          <label for="hud-volume-range">${Z(`Громкость`,`Volume`)}</label>
          <span aria-hidden="true"></span>
          <button type="button" class="hud-button" data-key="mute"></button>
          <input id="hud-volume-range" type="range" min="0" max="100" data-key="volume">
        </div>
        <label class="hud-cozy">
          <span>${Z(`Уютная уборка`,`Cozy Clearing`)}<small id="hud-cozy-note">${Z(`Без ограничений`,`Unlimited warmth`)}</small></span>
          <input type="checkbox" role="switch" data-key="cozy" aria-label="${Z(`Уютная уборка`,`Cozy Clearing`)}" aria-describedby="hud-cozy-note">
        </label>
        ${a}
      </div>
      <div class="hud-new" hidden>
        <h2 id="hud-new-title">${Z(`Начать новую игру?`,`Start a new game?`)}</h2>
        <p id="hud-new-note">${Z(`Тропинки, звёзды, достижения, подарки и время в игре сбросятся.`,`This will reset your paths, stars, achievements, gifts and time played.`)}</p>
        <div class="hud-row">
          <button type="button" data-key="confirm-new" aria-describedby="hud-new-note">${Z(`Начать с первого двора`,`Start from Yard 1`)}</button>
          <button type="button" data-key="cancel-new">${Z(`Отмена`,`Cancel`)}</button>
        </div>
      </div>
      <div class="hud-conflict" hidden>
        <h2 id="hud-conflict-title">${Z(`Сохранение изменилось`,`Your save has changed`)}</h2>
        <p>${Z(`Игра продолжилась в другой вкладке. Загрузи свежее сохранение, чтобы играть здесь.`,`You played in another tab. Load the latest save to keep playing here.`)}</p>
        <div class="hud-row">
          <button type="button" data-key="reload">${Z(`Загрузить сохранение`,`Load latest save`)}</button>
        </div>
      </div>
      <div class="hud-guide">
        <h2 id="hud-help-title">${Z(`Как играть`,`How to play`)}</h2>
        <div class="hud-tips">
          ${i.map(([e,t])=>`<p>${pf(e)}<span>${e===`star`?`<span class="hud-guide-clue"></span> `:``}${t}</span></p>`).join(``)}
        </div>
        <div class="hud-row">
          <button type="button" data-key="restart">${Z(`Начать заново`,`Restart yard`)}</button>
          <button type="button" data-key="continue">${Z(`К игре`,`Back to game`)}</button>
        </div>
      </div>
      <div class="hud-confirm" hidden>
        <h2 id="hud-confirm-title">${Z(`Начать заново?`,`Restart this yard?`)}</h2>
        <p></p>
        <div class="hud-row">
          <button type="button" data-key="reset">${Z(`Начать заново`,`Restart yard`)}</button>
          <button type="button" data-key="cancel">${Z(`Отмена`,`Cancel`)}</button>
        </div>
      </div>
      <section class="hud-selection" hidden>
        <h2 id="hud-selection-title">${Z(`Выбрать двор`,`Choose a yard`)}</h2>
        <p class="hud-level-name"></p>
        <p class="hud-unlock"></p>
        <div class="hud-picker">
          ${mf(`left`,Z(`Предыдущий номер`,`Previous yard`))}
          <span aria-live="polite" aria-atomic="true"></span>
          ${mf(`right`,Z(`Следующий номер`,`Next yard`))}
        </div>
        ${n?`<div class="hud-preview" aria-live="polite"></div>`:``}
        <div class="hud-collection">
          <div class="hud-achievement">${pf(`star`)}<span>${Z(`Достижение «Чистый двор»`,`Spotless Yard achievement`)}</span><b></b></div>
          <div>${Z(`Звёзд собрано`,`Stars collected`)} <b data-stat="stars"></b></div>
        </div>
        <div class="hud-row"><button type="button" data-key="visit">${Z(`К игре`,`Back to game`)}</button></div>
      </section>
    </dialog>`,document.body.append(o);let s=e=>o.querySelector(e),c=e=>o.querySelector(`[data-key="${e}"]`),l=o.querySelector(`dialog`);l.addEventListener(`close`,e.onDialog);let u=s(`.hud-selection`),d=s(`.hud-picker`),f=1,p=c(`center`);p.hidden=!0,p.onclick=e.center;let m=c(`fullscreen`);n&&(d.after(s(`#hud-selection-title`)),m.classList.remove(`hud-button`),s(`.hud-volume`).before(m),m.addEventListener(`click`,()=>l.close()));let h=Pd(m,e=>{let t=e?Z(`Свернуть экран`,`Exit fullscreen`):Z(`На весь экран`,`Fullscreen`);return pf(e?`shrink`:`fullscreen`)+(n?t:``)},V),g=n?[c(`mute`)]:[c(`sound`),c(`mute`)],_=o.querySelector(`[data-key=volume]`),v=o.querySelector(`[data-key=cozy]`);v.checked=e.cozy,v.onchange=()=>e.setCozy(v.checked);let y=s(`.hud-volume span`),b=s(`.hud-toast`),x=s(`.hud-save-warning`),S=s(`.hud-conflict`),C=s(`.hud-wish`),w=s(`.hud-tip`),T=s(`.hud-bonus`),E=s(`.hud-bonus-percent`),D=s(`.hud-track div`),O=s(`.hud-medal`),k=s(`.hud-collection`),A=s(`.hud-result [data-stat=stars]`),j=c(`lantern`),ee=s(`.hud-gain`),M=s(`.hud-heat`),N=s(`.hud-heat-track`),P=s(`.hud-heat-track div`),F=s(`.hud-heat-value`),te=s(`.hud-heat-label`),ne=s(`.hud-heat-gain`),re=s(`.hud-flame`),ie=s(`.hud-pickups`),I=matchMedia(`(prefers-reduced-motion: reduce)`),ae=0,oe=0,L,R,se,ce=-1,le,{soundOn:ue,volume:de}=e,fe,z;function pe(e=ue?de:0){_.valueAsNumber!==e&&(_.valueAsNumber=e),y.textContent=e+`%`,_.setAttribute(`aria-valuetext`,y.textContent);let t=e?Z(`Выключить звук`,`Mute`):Z(`Включить звук`,`Unmute`);for(let n of g)n.title!==t&&(n.innerHTML=pf(e?`sound`:`muted`),n.title=t,n.toggleAttribute(`data-muted`,!e),n.setAttribute(`aria-label`,t))}function me(t,n=`close`){S.hidden=t!==`conflict`,c(`close`).hidden=!S.hidden,s(`.hud-lantern`).hidden=t!==`lantern`,s(`.hud-menu`).hidden=t!==`menu`,s(`.hud-new`).hidden=t!==`new`,l.classList.toggle(`hud-start`,t===`menu`||t===`new`||t===`conflict`),s(`.hud-guide`).hidden=t!==`help`,s(`.hud-confirm`).hidden=t!==`confirm`,u.hidden=t!==`selection`,l.setAttribute(`aria-labelledby`,`hud-${t}-title`),l.open||(l.showModal(),e.onDialog()),c(n).focus()}function he(){s(`.hud-menu-progress`).textContent=`${Z(`Двор`,`Yard`)} ${z.number} · ${z.title}`,c(`resume`).textContent=e.hasProgress()?Z(`Продолжить`,`Continue`):Z(`К игре`,`Play`),me(`menu`,`resume`);let t=e.statistics();s(`.hud-menu [data-stat=stars]`).textContent=String(t.stars),s(`.hud-menu [data-stat=completed]`).textContent=String(t.completed),s(`.hud-menu [data-stat=clean]`).textContent=String(t.clean),s(`.hud-menu [data-stat=time]`).textContent=cf(t.playMs)}function ge(){clearTimeout(L),M.classList.remove(`warming`),ne.textContent=``}function _e(){cancelAnimationFrame(ae),ae=oe=0,ie.replaceChildren()}window.addEventListener(`resize`,_e);function ve(){_e(),ge()}function ye(e,t,n){oe+=n,ae||=requestAnimationFrame(()=>{let n=oe;if(ae=oe=0,l.open)return;let r=document.createElement(`div`);r.className=`hud-pickup`,r.style.left=e+`px`,r.style.top=t+`px`,r.innerHTML=`<span>${pf(`star`)}</span>`,ie.childElementCount>=2&&ie.firstElementChild.remove(),ie.append(r);let i=!I.matches;if(!M.hidden){let a=document.createElement(`b`);a.textContent=`+`+n,e<24&&(a.style.left=`0`),e>innerWidth-24&&(a.style.left=`-48px`),t<65&&(a.style.top=`18px`),r.append(a),i&&a.animate({transform:[`translateY(0)`,`translateY(${t<65?20:-20}px)`]},780)}let a=r.animate({opacity:[1,1,1,0]},780);if(a.onfinish=()=>r.remove(),!i||M.hidden)return;let o=re.getBoundingClientRect(),s=o.left+o.width/2-e,c=o.top+o.height/2-t,u=Math.min(95,Math.hypot(s,c)*.3),d=s*.25+(e<innerWidth/2?u:-u),f=Math.max(12-t,Math.min(0,c)-u),p=Array.from({length:19},(e,t)=>{let n=t/18,r=2*n*(1-n);return{transform:`${`translate(${r*d+n*n*s}px, ${r*f+n*n*c}px)`} rotate(${n*144}deg) scale(${1-n**4*.75})`}}),m={duration:655,easing:`cubic-bezier(.36,.02,.56,1)`,fill:`both`};r.firstElementChild.animate(p,m);for(let e=1;e<=4;e++){let t=document.createElement(`i`);r.append(t),t.animate(p,{...m,delay:e*27})}})}function be(e,t,r,i){M.hidden!==r&&(M.hidden=r,ie.replaceChildren(),ge()),r||(i>0&&(clearTimeout(L),ne.textContent=`+`+i,M.classList.add(`warming`),L=window.setTimeout(ge,1450)),(F.textContent!==String(e)||N.getAttribute(`aria-valuemax`)!==String(t))&&(e||ge(),M.classList.toggle(`empty`,!e),te.textContent=e?Z(`Тепло`,`Warmth`):Z(`Нажми на какао`,n?`Tap the cocoa`:`Click the cocoa`),F.textContent=String(e),N.setAttribute(`aria-valuemax`,String(t)),N.setAttribute(`aria-valuenow`,String(e)),P.style.width=`${100*e/t}%`))}function xe(e,t){let{gifts:n,owned:r,clean:i,active:a}=e;t&&(clearTimeout(se),ee.textContent=`+`+lf(t),ee.classList.add(`visible`),se=window.setTimeout(()=>ee.classList.remove(`visible`),2800)),R&&n===R.gifts&&r===R.owned&&a===R.active&&i===R.clean||(R=e,s(`.hud-gift-count`).textContent=String(n),j.setAttribute(`aria-pressed`,String(a)),j.setAttribute(`aria-haspopup`,r&&!i?`false`:`dialog`),j.title=i?Z(`Двор уже чист`,`Yard already clear`):r?a?Z(`Погасить фонарик`,`Turn off the lantern`):Z(`Зажечь фонарик бесплатно`,`Relight the lantern for free`):Z(`Волшебный фонарик · Показать оставшийся снег`,`Magic Lantern · Show remaining snow`),j.setAttribute(`aria-label`,`${j.title}. ${Z(`В запасе`,`You have`)} ${lf(n)}`))}j.onclick=()=>{R.owned&&!R.clean?e.lantern():(s(`.hud-balance b`).textContent=lf(R.gifts),s(`#hud-lantern-note`).textContent=R.clean?Z(`Этот двор уже сияет чистотой! Сохрани подарки для следующего двора.`,`This yard is spotless! Save your gifts for the next one.`):Z(`Фонарик подсветит оставшийся снег до конца уборки. В этом дворе ты сможешь зажигать его снова бесплатно.`,`The lantern makes the last patches of snow glow. Once you light it, you can relight it for free in this yard.`),c(`light`).disabled=R.clean||!R.gifts,c(`light`).textContent=R.clean?Z(`Двор уже чист`,`Yard already clear`):Z(`Зажечь за 1 подарок`,`Light for 1 gift`),me(`lantern`,`leave-lantern`))},c(`leave-lantern`).onclick=()=>l.close(),c(`light`).onclick=()=>{l.close(),e.lantern()};function Se(r){let i=t&&!z&&n&&!e.hasProgress();z={...r,title:Ad(r.title)},C.hidden=!0,C.innerHTML=`<svg viewBox="5 6 70 70" stroke-linecap="round" stroke-linejoin="round">${vf[z.hero]}</svg>`,ce=-1,clearTimeout(se),ee.classList.remove(`visible`),clearTimeout(fe),b.classList.remove(`visible`),i&&V(Z(`Двумя пальцами двигай двор и меняй масштаб`,`Use two fingers to move and zoom`)),s(`.hud-level b`).textContent=`${Z(`Двор`,`Yard`)} ${z.number}`,s(`.hud-level span`).textContent=z.title,s(`.hud-level-name`).textContent=`${Z(`Сейчас открыт двор`,`Current yard`)} ${z.number} · ${z.title}`,s(`.hud-confirm p`).textContent=z.changesOnReset?Z(`Этот двор получит новую планировку. Его старые тропинки исчезнут. Звёзды и другие дворы сохранятся.`,`This yard will get a new layout and lose its old paths. You’ll keep your stars and other yards.`):Z(`Снег снова укроет этот двор. Звёзды, достижения и тропинки в других дворах сохранятся.`,`Fresh snow will cover this yard. You’ll keep your stars, achievements and paths in other yards.`),s(`.hud-guide-clue`).textContent={baker:Z(`Звёзды подскажут путь.`,`Follow the stars.`),postman:Z(`Соедини почту с красными ящиками в любом порядке.`,`Link the post office to the red mailboxes in any order.`),skater:Z(`Начни у дома с коньком и проложи тропу до звезды у пруда.`,`Start at the house with the skate and clear a path to the star by the pond.`),musician:Z(`Музыкант живёт в доме с нотой и хочет сыграть у скамейки.`,`Look for the house with a musical note. The musician wants to play by the bench.`),keeper:Z(`Проведи тропинку от дома с фонарём на крыше через мост к звезде на другом берегу.`,`Start at the house with a rooftop lamp and cross the bridge to the star on the far bank.`)}[z.hero]}function Ce(t){let n=t===z.number,i=s(`#hud-selection-title`),a=s(`.hud-preview`),{level:o,state:c}=n?{level:z,state:le}:e.preview(t),l=r(o,c.stage);i.textContent=n?o.title:Ad(o.title),a.innerHTML=`
      <div class="hud-preview-main">
        ${yf(l[0])}
        <div>
          <b>${c.stage===3?Z(`Готово 3 из 3`,`3 of 3 done`):Z(`Задание ${c.stage+1} из 3`,`Task ${c.stage+1} of 3`)}</b>
          <strong>${l[2]}</strong>
          <span>${De(c,o)}</span>
        </div>
      </div>
      <div class="hud-preview-meter">
        ${Z(`Расчищено`,`Cleared`)} ${c.cleared}%
        <div class="hud-track" aria-hidden="true"><div style="width:${c.cleared}%"></div></div>
      </div>`}function we(t){if(t<1||t>z.unlocked)return;f=t,s(`.hud-picker span`).textContent=Z(`Двор ${t} из ${z.unlocked}`,`Yard ${t} of ${z.unlocked}`);let r=e.bonuses.has(t);k.classList.toggle(`earned`,r),s(`.hud-achievement b`).textContent=r?Z(`Получено`,`Earned`):Z(`За 100%`,`At 100%`),s(`.hud-collection [data-stat=stars]`).textContent=String(e.statistics().stars),c(`left`).disabled=t===1,c(`right`).disabled=t===z.unlocked,c(`visit`).textContent=t===z.number?Z(`К игре`,`Back to game`):Z(`Перейти`,`Visit yard`),n&&Ce(t)}c(`level`).onclick=()=>{let e=3-ce;s(`.hud-unlock`).textContent=z.number===z.unlocked?Z(`До двора ${z.unlocked+1} осталось ${e} ${e===1?`задание`:`задания`}`,`${e} more ${e===1?`task`:`tasks`} to unlock Yard ${z.unlocked+1}`):Z(`Чтобы открыть двор ${z.unlocked+1}, заверши двор ${z.unlocked}.`,`Finish Yard ${z.unlocked} to unlock Yard ${z.unlocked+1}.`),d.hidden=!n&&z.unlocked===1,we(z.number),me(`selection`)},c(`left`).onclick=()=>we(f-1),c(`right`).onclick=()=>we(f+1),c(`visit`).onclick=()=>{l.close(),f!==z.number&&e.goTo(f)},c(`next`).onclick=()=>e.next(),pe();function Te(t){ue=t>0,ue&&(de=t),e.sound(ue,de),pe()}for(let e of g)e.onclick=()=>Te(ue?0:de);_.oninput=()=>{let t=_.valueAsNumber;e.sound(t>0,t||de,!0),pe(t)},_.onchange=()=>Te(_.valueAsNumber),c(`minus`).onclick=()=>e.zoom(-1),c(`plus`).onclick=()=>e.zoom(1),c(`menu`).onclick=he,c(`language`).onclick=e.switchLanguage,c(`reload`).onclick=()=>window.location.reload(),c(`resume`).onclick=()=>{l.close(),e.resume()};function B(){l.close(),e.newGame()}c(`new-game`).onclick=()=>{e.hasProgress()?me(`new`,`cancel-new`):B()},c(`confirm-new`).onclick=B,c(`cancel-new`).onclick=he,c(`help`).onclick=()=>me(`help`),c(`continue`).onclick=()=>l.close(),c(`restart`).onclick=()=>me(`confirm`,`cancel`),c(`cancel`).onclick=()=>me(`help`),c(`reset`).onclick=()=>{l.close(),Se(z),e.reset()};function Ee(){S.hidden&&(s(`.hud-new`).hidden?l.close():he())}c(`close`).onclick=Ee,l.oncancel=e=>{e.preventDefault(),Ee()},l.onclick=e=>{if(e.target!==l)return;let t=l.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&Ee()};function De({stage:t,count:r,benchFound:i,connected:a,canUndo:o,zone:s},c){if(t===0)switch(c.hero){case`baker`:return o?Z(`Пекарь пока не может дойти до ёлки`,`The baker still needs a path to the tree`):n?Z(`Проведи пальцем по снегу`,`Swipe through the snow`):Z(`Зажми и веди мышью по снегу`,`Click and drag through the snow`);case`postman`:return Z(`Красные ящики · ${r} из 2`,`Red mailboxes · ${r} of 2`);case`skater`:return Z(`Доведи тропу до звезды на берегу`,`Reach the star on the shore`);case`musician`:return i?Z(`Доведи тропу до дома с нотой`,`Reach the house with a musical note`):Z(`Ищи скамейку под снегом`,`Find the bench under the snow`);case`keeper`:{let e=c.houses[0],t=(e.z<0?0:6)+(e.x<0?0:2);return Z(`Старт ${af.ru[t]} · фонарь на крыше`,`Start ${af.en[t]} · lamp on the roof`)}}if(t===1){if(c.story)switch(c.hero){case`baker`:return r===c.story.second.length-1?df(c,a.indexOf(!1)):Z(`Соедини дома с ёлкой · ${r} из ${c.story.second.length}`,`Link houses to the tree · ${r} of ${c.story.second.length}`);case`postman`:return Z(`Из сугроба торчит красный бант`,`Look for a red bow in the snow`);case`keeper`:return Z(`Веди тропы от моста или ёлки · ${r} из 2`,`Start at the bridge or tree · ${r} of 2`);case`musician`:return Z(`Барабан и колокольчик · ${r} из 2`,`Drum and bell · ${r} of 2`);case`skater`:return r===4?Z(`Закрой разрыв по золотым точкам`,`Follow the gold dots to close the gap`):Z(`Вдоль берега · ${r} из 4`,`Along the shore · ${r} of 4`)}switch(c.task){case`lap`:return r===4?Z(`Закрой разрыв по золотым точкам`,`Follow the gold dots to close the gap`):Z(`Звёзды вдоль тропы · ${r} из 4`,`Stars along the path · ${r} of 4`);case`bench`:return i?Z(`Нет пути от скамейки до ёлки`,`The bench still needs a path to the tree`):Z(`Ищи скамейку под снегом`,`Find the bench under the snow`);case`friends`:return r===1?Z(`Остался ещё один снеговик`,`One snowman left`):Z(`Пока нет пути ни к одному снеговику`,`Both snowmen still need a path`);case`shore`:return Z(`Соединено с ёлкой · ${r} из 4 звёзд`,`Linked to the tree · ${r} of 4 stars`)}}if(t===2){if(c.story)switch(c.hero){case`baker`:return Z(`У санок внизу кто-то ждёт`,`Someone’s waiting by the sled below`);case`postman`:return Z(`Доведи тропинку до крыльца`,`Take the path all the way to the porch`);case`keeper`:return Z(`Проведи тропинку к дому со звездой`,`Reach the house with a star`);case`musician`:return Z(`От отмеченных домов · ${r} из 2`,`From the marked houses · ${r} of 2`);case`skater`:return Z(`К отмеченному берегу · ${r} из 2`,`To the marked shore · ${r} of 2`)}let e=c.houses.length-+(c.hero===`baker`)-r;return e===1?df(c,a.indexOf(!1)):Z(`Осталось соединить ${e} ${e<5?`дома`:`домов`}`,`${e} houses left to connect`)}return e.bonuses.has(c.number)?Z(`Достижение «Чистый двор» получено`,`Spotless Yard earned`):s>=0?Z(`Снег ${af.ru[s]}`,`Snow left · ${af.en[s]}`):Z(`Тепла хватит на весь двор`,`Enough warmth for the whole yard`)}function Oe(t){le=t;let{stage:i,canUndo:a,cleared:o}=t;(a||i!==0)&&(C.hidden=!0);let l=e.bonuses.has(z.number);if(ce===-1||l!==T.classList.contains(`earned`)){T.classList.toggle(`earned`,l);let e=l?Z(`Достижение «Чистый двор» получено`,`Spotless Yard earned`):Z(`Достижение «Чистый двор» за 100% уборки`,`Clear 100% of the snow to earn Spotless Yard`);O.title=e,O.setAttribute(`aria-label`,e)}if(E.textContent!==`${o}%`&&(E.textContent=`${o}%`,D.style.width=`${o}%`),ce!==i){ce=i,b.classList.toggle(`above-yard`,z.number===1&&!!z.story&&i>=2);let e=s(`.hud-stars`);e.innerHTML=`<b>${Z(`Готово ${i} из 3`,`${i} of 3 done`)}</b>`+[0,1,2].map(e=>`<span class="${e<i?`earned`:e===i?`active`:``}">${pf(`star`)}</span>`).join(``),e.setAttribute(`aria-label`,Z(`Выполнено заданий: ${i} из 3`,`${i} of 3 tasks complete`));let t=r(z,i);s(`.hud-picture`).innerHTML=yf(t[0]),s(`.hud-heading span`).textContent=t[1],s(`.hud-task`).textContent=t[2],s(`.hud-quest`).classList.toggle(`finished`,i===3),c(`next`).hidden=i!==3}let u=i===3&&(l||t.zone<0)?``:De(t,z);w.textContent!==u&&(w.textContent=u,!n&&z.hero===`baker`&&i===0&&!a&&w.insertAdjacentHTML(`afterbegin`,pf(`drag`)))}function V(e){clearTimeout(fe),b.textContent=e,b.classList.add(`visible`),fe=window.setTimeout(()=>b.classList.remove(`visible`),2900)}let ke=!1;function H(){ke&&!l.open&&(ke=!1,V(x.textContent))}return l.addEventListener(`close`,H),{dispose(){ve(),clearTimeout(se),clearTimeout(fe);for(let e of o.getAnimations({subtree:!0}))e.cancel();window.removeEventListener(`resize`,_e),h(),l.removeEventListener(`close`,e.onDialog),l.removeEventListener(`close`,H),l.close(),o.remove()},update:Oe,dialogOpen:()=>l.open,showConflict:()=>me(`conflict`,`reload`),setSaveWarning(e){e!==!x.hidden&&(x.hidden=!e,ke=e,e?H():b.textContent===x.textContent&&b.classList.remove(`visible`))},setScore(e,t){z.unlocked=t;let n=String(e);A.textContent!==n&&(A.textContent=n)},positionWish(e,t){C.style.left=`${e}px`,C.style.top=`${t}px`,C.hidden=!1},setLevel:Se,setHeat:be,clearHeatEffects:ve,collectStar:ye,setLantern:xe,showMenu:he,toast:V,setCameraMoved(e){p.hidden=!e}}}var wf=[[43,55,59,62,74,79],[40,55,59,64,71],[36,52,55,62,76,74],[38,50,57,62],[43,50,59,64,79,83],[35,54,59,62,81],[36,52,55,59,79,76],[38,54,57,64,74]],Tf=[[79,83],[74,79,83,86],[76,79,84,88],[67,74,79,83,86,91,86,83,86,91],[79,83,86,90,91,95,98],[74,79,83,86,83,81,79,74,76,78,79],[88]];function Ef(e){return typeof e==`number`&&Number.isInteger(e)&&e>=1&&e<=100?e:30}var Df=class{enabled;volume;context;master;snow;timer;bar=0;nextBar=0;lastCrunch=-1/0;paused=!1;constructor(e,t){this.enabled=e,this.volume=Ef(t)}setVolume(e){e!==0&&(this.volume=Ef(e),this.master&&this.context&&this.master.gain.setTargetAtTime(.85*(this.volume/100),this.context.currentTime,.012))}setEnabled(e){this.enabled=e,e?this.unlock():this.stop()}setPaused(e){this.paused=e,e?this.stop():this.context&&this.unlock()}unlock(){if(!(!this.enabled||this.paused||typeof document>`u`||document.hidden))try{this.context||=new AudioContext;let e=this.context;if(e.state!==`running`&&e.resume().catch(()=>this.stop()),this.master)return;let t=e.createGain();t.gain.setValueAtTime(0,e.currentTime),t.connect(e.destination),this.master=t,this.setVolume(this.volume),this.lastCrunch=-1/0,this.nextBar=e.currentTime+.1,this.timer=window.setInterval(()=>this.music(),700),this.music()}catch{this.stop()}}stop(){this.timer!==void 0&&window.clearInterval(this.timer);let e=this.master,t=this.context;if(this.master=void 0,e&&t)try{e.gain.cancelScheduledValues(t.currentTime),e.gain.setTargetAtTime(0,t.currentTime,.012),window.setTimeout(()=>{e.disconnect(),!this.master&&t.state===`running`&&t.suspend().catch(()=>{})},85)}catch{e.disconnect()}}tone(e,t,n,r,i=`bell`){let a=this.context,o=this.master,s=440*2**((e-69)/12),c=i===`bell`?[1,2.004,3.967]:[1,2.002];for(let[e,l]of c.entries()){let c=a.createOscillator(),u=a.createGain();i===`pop`?(c.frequency.setValueAtTime(s*l*.75,t),c.frequency.exponentialRampToValueAtTime(s*l,t+.033)):c.frequency.value=s*l;let d=t+n/(1+e*.65),f=r*.18**e;u.gain.setValueAtTime(0,t),u.gain.linearRampToValueAtTime(f,t+(i===`pad`?.82:.013)),i===`pad`&&u.gain.linearRampToValueAtTime(f*.72,t+2.1),u.gain.exponentialRampToValueAtTime(1e-5,d),c.connect(u).connect(o),c.start(t),c.stop(d)}}music(){if(!this.master||!this.context)return;let e=this.context.currentTime;if(!(this.nextBar>e+.95))try{let t=Math.max(e+.03,this.nextBar),n=wf[this.bar++%wf.length];for(let e=0;e<4;e++)this.tone(n[e],t+e*.105,7.4,.016,`pad`);n[4]&&this.tone(n[4],t+1.4,3.6,.022),n[5]&&this.tone(n[5],t+3.5,3.2,.017),this.nextBar=t+5.6}catch{this.stop()}}chime(e){if(this.master&&this.context)try{let t=this.context.currentTime;(Tf[e]??Tf[0]).forEach((n,r)=>{let i=t+r*(e===3?.23:.16);this.tone(n,i,2.3,.07),e===3&&r%3==0&&this.tone(n-12,i,3.4,.046)})}catch{this.stop()}}cocoaPop(){if(this.enabled&&this.master&&this.context&&!document.hidden)try{this.tone(79,this.context.currentTime,.25,.096,`pop`)}catch{this.stop()}}shovel(){let e=this.context,t=this.master;if(!e||!t||e.currentTime-this.lastCrunch<.085)return;let n=this.lastCrunch=e.currentTime;try{if(!this.snow){this.snow=e.createBuffer(1,e.sampleRate,e.sampleRate);let t=this.snow.getChannelData(0),n=0,r=0;for(let i=0;i<t.length;i++)Math.random()<260/e.sampleRate&&(r=.22+.78*Math.random()**2),n+=(r-n)*.04,t[i]=(Math.random()*2-1)*n}let r=e.createBufferSource(),i=e.createBiquadFilter(),a=e.createGain();r.buffer=this.snow,r.playbackRate.value=.85+Math.random()*.3,i.frequency.setValueAtTime(1500+Math.random()*880,n),i.frequency.exponentialRampToValueAtTime(580,n+.17),a.gain.setValueAtTime(0,n),a.gain.linearRampToValueAtTime(.27,n+.012),a.gain.linearRampToValueAtTime(.13,n+.056),a.gain.linearRampToValueAtTime(.18,n+.075),a.gain.exponentialRampToValueAtTime(1e-4,n+.204),r.connect(i).connect(a).connect(t),r.start(n,Math.random()*.72),r.stop(n+.21)}catch{this.stop()}}};function Of(e,t){let n=!0,r=!0,i=!0,a=!0;function o(){let e=i&&n&&r&&!document.hidden;e!==a&&(a=e,t(a))}function s(){r=!0,o()}document.addEventListener(`visibilitychange`,o),window.addEventListener(`pagehide`,()=>{i=!1,o()}),window.addEventListener(`pageshow`,()=>{i=!0,s()}),window.addEventListener(`blur`,()=>{r=!1,o()}),window.addEventListener(`focus`,s),window.addEventListener(`pointerdown`,s,{capture:!0,passive:!0}),window.parent!==window&&`IntersectionObserver`in window&&new IntersectionObserver(e=>{n=e[e.length-1].isIntersecting,o()}).observe(e),o()}function kf(e,t,n=e.current){return n!==e.unlocked||!Number.isInteger(t)||t<=e.bestStage||t>3?!1:t===3?(e.unlocked++,e.bestStage=0,!0):(e.bestStage=t,!1)}function Af(e){let t=e.unlocked-1,n=e.bonuses.size;return{stars:t*3+e.bestStage+n,completed:t,clean:n,playMs:e.playMs}}function jf(e,t){let{current:n,unlocked:r,bonuses:i,lanterns:a}=e,o=Math.max(0,r-1+i.size-a.size),s=a.has(n),c=t===100;return{gifts:o,owned:s,clean:c,active:!c&&a.get(n)===!0}}function Mf(e,t){let{gifts:n,owned:r,clean:i,active:a}=jf(e,t);return i||!r&&!n?!1:(e.lanterns.set(e.current,!a),!0)}function Nf(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Dr,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Pf(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Pf(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Pf(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new fr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}var Ff=new Io({vertexColors:!0,roughness:.88}),If=16775398,Lf=2175308,Rf=13575229,zf=16760630,Bf=2956852,Vf=new Co(1,12,8).toNonIndexed(),Hf=new Co(1,8,6).toNonIndexed(),Uf=new Xi(1,1,1,8).toNonIndexed(),Wf=new K(0,1,0),Gf=[-1,1],Kf=class{pieces=[];add(e,t,n,r,i){let a=new q(t),o=new Float32Array(e.attributes.position.count*3);for(let e=0;e<o.length;e+=3)a.toArray(o,e);e.setAttribute(`color`,new fr(o,3)),this.pieces.push(e.translate(n,r,i))}oval(e,t,n,r,i,a=i,o=i,s=0){let c=Math.max(i,a,o)<.105?Hf:Vf;this.add(c.clone().scale(i,a,o).rotateZ(s),e,t,n,r)}block(e,t,n,r,i,a,o,s=0){this.add(new td(i,a,o,1,.02).rotateY(s),e,t,n,r)}disc(e,t,n,r,i=n){this.add(new Xi(i,n,r,16).toNonIndexed(),e,0,t,0)}line(e,t,n,r){let i=new K(...n),a=new K(...r),o=a.clone().sub(i),s=new Et().setFromUnitVectors(Wf,o.clone().normalize());this.add(Uf.clone().scale(t,o.length(),t).applyQuaternion(s),e,...i.lerp(a,.5).toArray())}mesh(){let e=new hi(Nf(this.pieces),Ff);return e.castShadow=!0,e.receiveShadow=!0,e}},qf=[{coat:Rf,hat:If,knit:Rf,skin:16761497,hair:6764070,parcel:0},{coat:14493255,hat:14824257,knit:zf,skin:16763289,hair:6895911,parcel:44432},{coat:16752404,hat:Lf,knit:47266,skin:12217156,hair:3612193,parcel:14165819},{coat:36235,hat:7951783,knit:16737676,skin:16166528,hair:12208157,parcel:zf},{coat:8668588,hat:16671616,knit:If,skin:15112038,hair:4138292,parcel:2459362},{coat:13784860,hat:15624220,knit:27256,skin:16762769,hair:8467744,parcel:3576575},{coat:2585778,hat:1228195,knit:zf,skin:13533277,hair:2563623,parcel:15289994},{coat:3443537,hat:14298178,knit:16760900,skin:16366722,hair:5515809,parcel:15675735},{coat:15815296,hat:8923745,knit:6022842,skin:9916468,hair:2758437,parcel:6699964},{coat:3688100,hat:16228644,knit:15547456,skin:16757624,hair:13333797,parcel:2148507}],Jf={baker:qf[0],postman:{coat:2118574,hat:2975688,knit:Rf,skin:15440998,hair:5254688},skater:{coat:43192,hat:15219065,knit:16737431,skin:16759954,hair:11356706},musician:{coat:6696579,hat:13243956,knit:zf,skin:13533008,hair:4071713},keeper:{coat:811860,hat:7419680,knit:16748053,skin:16102025,hair:7750704}};function Yf(e,t,n){let r=id(Math.imul(t,2310252029)),i=Math.floor(r()*9),a=[1,2,4,5,7,8][Math.floor(r()*6)],o=t&&e?1+(i+a*e)%9:e,s=t&&e?1+(e+Math.floor(r()*7))%7:[0,1,2,3,4,4,3][e],{knit:c}=qf[o];return{...qf[o],...n&&Jf[n],hatIndex:s,rim:s===3||s===6?c:If,ribbon:o===3?Rf:o===1||o===7?If:zf}}function Xf({hair:e,skin:t,hat:n,knit:r,rim:i,hatIndex:a},o){let s=new Kf;s.oval(e,0,.01,-.056,.272,.246,.225),s.oval(t,0,-.008,.015,.25,.223,.232);for(let n of Gf)s.oval(t,n*.242,-.035,.019,.048,.063,.04),s.oval(e,n*.19,.063,.116,.056,.095,.042,n*.48),s.oval(Bf,n*.085,-.009,.229,.025,.035,.016),s.oval(If,n*.085+.006,.004,.243,.008),s.oval(16019809,n*.144,-.058,.2,.041,.023,.015),s.line(8927546,.008,[0,-.095,.228],[n*.034,-.082,.23]);if(s.oval(e,-.079,.104,.193,.092,.048,.035,.26),o===`postman`){s.disc(Lf,.136,.279,.092),s.disc(zf,.178,.285,.025),s.disc(n,.222,.276,.107,.342),s.oval(n,0,.273,0,.345,.067,.343),s.oval(Lf,0,.115,.217,.235,.031,.137),s.block(zf,0,.253,.332,.133,.089,.022);for(let e of Gf)s.line(Lf,.008,[0,.242,.343],[e*.059,.288,.343]),s.oval(zf,e*.205,.134,.193,.026)}else if(o===`skater`){s.oval(n,0,.144,-.014,.287,.204,.274),s.disc(If,.124,.286,.065);for(let t of Gf)s.oval(If,t*.196,.335,-.025,.112),s.oval(r,t*.252,.021,0,.073,.103,.102),s.oval(e,t*.214,-.135,-.107,.051,.146,.059,t*.29),s.oval(r,t*.25,-.246,-.107,.054,.032,.056)}else if(o===`musician`)s.disc(Lf,.133,.282,.083),s.oval(n,-.063,.222,-.022,.35,.14,.31,.224),s.oval(n,-.101,.347,-.027,.047),s.oval(If,.24,.299,.091,.053,.176,.047,-.599),s.oval(zf,.165,.206,.187,.049);else if(o===`keeper`){s.block(n,0,.195,-.03,.511,.221,.427),s.oval(n,0,.282,-.043,.273,.072,.239);for(let e of Gf)s.oval(n,e*.253,.045,-.019,.088,.209,.187),s.oval(14989178,e*.24,.021,.066,.074,.173,.104);s.block(16767640,0,.203,.198,.469,.203,.148),s.oval(Rf,0,.209,.272,.055,.055,.02),s.oval(zf,0,.209,.288,.027)}else if(a===0){s.disc(If,.16,.279,.125,.261),s.oval(If,0,.266,0,.28,.161,.265);for(let e=0;e<7;e++){let t=e*Math.PI*2/7;s.oval(If,Math.cos(t)*.196,.27,Math.sin(t)*.196,.116,.122,.119)}}else if(s.oval(n,0,.158,-.01,.281,.195,.265),s.disc(i,.128,.287,.076,.282),a===2){for(let e of Gf)s.oval(n,e*.257,.01,.015,.067,.137,.122);s.block(If,0,.181,.248,.338,.148,.078)}else if(a===5){for(let e of Gf)s.oval(r,e*.179,.316,0,.101);s.disc(r,.201,.274,.046,.265)}else if(a===6)s.oval(n,.105,.291,-.035,.207,.103,.15,-.31),s.oval(If,.28,.205,-.063,.089);else if(a===7){for(let e of Gf)s.oval(r,.263*e,.027,0,.086,.112,.111),s.oval(If,.322*e,.027,0,.032,.066,.076);s.oval(r,0,.336,-.031,.148,.049,.138)}else if(a===4)for(let e of Gf)s.oval(n,.199*e,.306,.01,.085,.101,.081,-e*.47),s.oval(i,.209*e,.322,.077,.041,.046,.018);else s.oval(i,.055,.365,-.045,.088),s.disc(n,.196,.276,.036,.272);return s.mesh()}function Zf(e,t,n){e.block(If,t,n+.163,0,.149,.174,.139),e.oval(If,t,n+.1,.049,.083,.058,.129),e.block(3502221,t,n+.054,.046,.117,.028,.213);for(let r of[-.034,.126])e.block(Lf,t,n+.034,r,.039,.048,.044);e.block(9287374,t,n+.011,.048,.028,.022,.273),e.line(9287374,.013,[t,n+.011,.176],[t,n+.051,.197]),e.oval(15943042,t,n+.208,.069,.046,.039,.042)}function Qf(){let e=new Tn,t=new Kf;t.block(6166583,0,0,0,.227,.224,.155);for(let e=-3;e<=3;e++)t.block(15158326,e*.033,0,0,.013,.239,.183);let n=t.mesh();e.add(n);let r=Gf.map(t=>{let n=new Kf;n.block(Lf,0,0,0,.102,.26,.205);for(let e of Gf)n.block(zf,0,e*.118,0,.104,.02,.209);for(let e=-2;e<=2;e++)t>0?(n.block(If,0,e*.04,.108,.083,.035,.022),e!==0&&e<2&&n.block(Lf,-.02,e*.04+.02,.125,.043,.016,.015)):n.oval(zf,e%2?-.018:.018,e*.041,.105,.018);let r=n.mesh();return e.add(r),{s:t,side:r}});return{root:e,pump(e){n.scale.x=1+e*.58;for(let{s:t,side:n}of r)n.position.x=t*(.157+e*.064)}}}function $f(e,{parcel:t,ribbon:n}){let r=new Kf;if(e===`postman`){for(let e=0;e<3;e++)r.block([9623807,16171657,If][e],0,.058-e*.04,.043*e,.342,.213,.041);for(let e of Gf)r.line(11430982,.009,[e*.16,.077,.106],[0,-.038,.108]);r.oval(Rf,0,-.038,.11,.042,.042,.015),r.oval(zf,0,-.038,.123,.019)}else if(e===`skater`)for(let e of Gf)Zf(r,e*.094,-.126);else if(e===`keeper`){r.disc(Lf,-.127,.139,.042,.115),r.disc(Lf,.117,.147,.081,.059),r.disc(zf,.16,.048,.024);for(let e of Gf)r.line(12084e3,.015,[e*.084,-.124,.056],[e*.102,.091,.057]),r.line(Lf,.012,[e*.136,-.034,0],[e*.074,-.034,0]);let e=r.mesh(),t=new hi(new Xi(.113,.101,.197,8),new ri({color:16771476}));return t.position.y=-.012,e.add(t,ud(0,.013,.118,`#ff962c`,.97,.91)),e}else if(e===`baker`){r.disc(If,-.039,.172,.045,.227),r.disc(14185e3,-.004,.163,.059,.194),r.disc(11343408,.027,.175,.016);for(let e of[-.102,0,.102]){let t=Math.sqrt(.18**2-e**2);r.line(zf,.014,[e,.036,-t],[e,.036,t]),r.line(zf,.014,[-t,.039,e],[t,.039,e])}}else{r.block(t,0,0,0,.306,.229,.24),r.block(n,0,0,0,.046,.239,.251),r.block(n,0,0,0,.316,.238,.046);for(let e of Gf)r.oval(n,e*.047,.139,0,.061,.033,.031,e*.42)}return r.mesh()}function ep(){let e=new Kf;e.block(Lf,0,0,0,.285,.176,.113),e.block(If,-.068,.079,0,.098,.047,.135),e.line(If,.068,[0,0,.051],[0,0,.081]),e.line(Lf,.053,[0,0,.074],[0,0,.089]),e.oval(5422043,0,0,.085,.036,.036,.012);let t=e.mesh(),n=new hi(Hf,new ri({color:16776671}));return n.position.set(-.068,.079,.089),n.scale.setScalar(.15),t.add(n),{camera:t,flash:n}}function tp(e,t=0,n=`baker`){let r=e===0?n:void 0,i=Yf(e,t,r),{coat:a,knit:o}=i,s=e>=(t?8:5),c=new Tn,l=new Tn;s&&l.scale.setScalar(.83),c.add(l);let u=new Kf;if(u.oval(a,0,.364,0,.221,.221,.19),r===`baker`&&u.oval(If,0,.345,.116,.18,.176,.087),r===`postman`)u.line(10111283,.028,[-.193,.3,.137],[.125,.516,.18]),u.block(10439974,-.216,.288,-.034,.126,.191,.246),u.block(11954233,-.23,.346,-.034,.139,.091,.253),u.oval(zf,-.303,.315,-.034,.026);else if(r===`skater`)u.disc(a,.297,.269,.163,.18),u.disc(If,.222,.274,.031,.265),u.oval(o,-.136,.495,-.242,.067,.045,.193,-.35);else if(r===`keeper`)u.disc(10047788,.308,.222,.053),u.block(zf,0,.308,.22,.083,.064,.022);else if(r===`musician`)for(let e of Gf)u.oval(Rf,e*.062,.472,.202,.067,.044,.036,e*.24);for(let e=0;e<2;e++)u.oval(r===`baker`?Lf:zf,0,.416-e*.082,.19,.022);u.oval(o,0,.519,0,.237,.092,.213),u.oval(o,.143,.425,.155,.053,.134,.046,.31),u.oval(If,.175,.322,.155,.053,.021,.048,.31);let d=Xf(i,r);d.position.set(0,.736,.01);let f=r===`musician`?Qf():null,p=s?null:f?.root??$f(r,i);p&&(p.position.set(0,.443,r===`keeper`||r===`postman`?.288:.336),l.add(p));let{camera:m,flash:h}=ep();m.position.set(0,.691,.297),l.add(u.mesh(),d,m);let g=Gf.map(e=>{let t=new Kf;t.oval(a,0,-.091,0,.078,.135,.079),t.oval(If,0,-.17,0,.074,.037,.072),t.oval(o,0,-.221,0,.067,.078,.069);let i=t.mesh();i.position.set(.189*e,.461,.017);let c=new Kf;c.oval(Lf,0,.148,0,.085,.118,.086),c.oval(5254710,0,.067,.042,.093,.067,.124);let u=c.mesh(),d=new Tn;d.add(u);let f;if(r===`skater`||n===`skater`&&s){let e=new Kf;Zf(e,0,0),f=e.mesh(),d.add(f)}return d.position.x=e*.094,l.add(i,d),{s:e,sleeve:i,boot:d,shoe:u,blade:f}}),_=!!p;function v(e){_=e&&!!p,p&&(p.visible=_)}function y(t,n,i){let a=t+e*.71,o=!n&&i===`dance`,s=!n&&i===`rest`,c=!n&&i===`photo`,u=i===`skate`,v=r===`musician`&&i===`play`,y=u?Math.sin(a*3.18):0,b=v?(1+Math.sin(a*4.7))/2:0,x=n&&!u?Math.sin(a*11.6):0,S=o?Math.max(Math.sin(a*7.6),0):0,C=S*.107+Math.abs(x)*.025;l.position.y=C+(s?-.078:0)+(u?Math.abs(y)*.015:b*.027),l.rotation.x=u?.133:0,l.rotation.z=o?Math.sin(a*3.8)*.167:-x*.046+y*.162,v&&(l.rotation.z+=Math.sin(a*2.35)*.088),d.rotation.set(c?-.085:-.29+Math.cos(a*3)*.049,c?0:Math.sin(a*1.57)*.17,Math.sin(a*2.7)*.079),m.visible=c,h.visible=c&&Math.sin(a*3.5)>.965,p&&(p.visible=(_||v)&&!c&&!u),f?.pump(b);for(let{s:e,sleeve:t,boot:r,shoe:d,blade:f}of g)if(f&&(d.visible=!u,f.visible=u),u){let n=Math.max(0,e*y);r.position.set(e*(.094+n*.109),n*.132,-n*.203),r.rotation.set(n*.49-l.rotation.x,-e*n*.48,-l.rotation.z),t.rotation.set(-.19+e*y*.53,0,e*1.47-y*.29)}else r.position.x=e*.094,r.position.y=s?.088:Math.max(0,x*e)*.053,r.position.z=s?.158:x*e*.088,r.rotation.set(s?-.47:x*e*.185,0,0),v?t.rotation.set(-1.35,0,e*(.057+b*.289)):e>0&&i===`wave`&&!n?t.rotation.set(-.1,0,2.19+Math.sin(a*8)*.39):c||_?t.rotation.set(c?-2.29:-1.35,0,-e*.027):o?t.rotation.set(-.33,0,e*(1.72+S*.66)):t.rotation.set(-.21+e*x*.53,0,e*(.25+.063*Math.sin(a*3)))}return y(0,!1,`idle`),{root:c,animate:y,setCargo:v}}function np(){let e=new Tn,t=new Kf,n=new Kf,r=new Kf,i=new Kf,a=16251903,o=6829343;t.oval(a,0,.335,0,.43,.377,.417),t.oval(a,0,.737,0,.345,.297,.337),t.oval(Rf,0,.93,0,.322,.093,.311),t.oval(Rf,-.212,.74,.247,.083,.228,.064,-.24),t.oval(If,-.25,.581,.247,.08,.029,.068,-.24);for(let e of[.655,.795])t.oval(Lf,0,e,.321,.038);n.oval(a,0,0,0,.284,.267,.273);for(let e of Gf)r.oval(Lf,e*.103,0,.248,.032,.042,.025),n.oval(16746111,e*.173,-.032,.214,.049,.028,.016);for(let e=-2;e<=2;e++)n.oval(Lf,.05*e,-.114+e*e*.009,.24,.015);i.disc(Lf,.177,.317,.042),i.disc(Lf,.266,.192,.179,.212),i.disc(Rf,.231,.199,.071,.207),i.oval(zf,.11,.237,.174,.039);let s=n.mesh(),c=i.mesh(),l=r.mesh();l.position.y=.031;let u=new hi(new Zi(.051,.215,10),new Io({color:16740887}));u.position.set(0,-.026,.357),u.rotation.x=1.63,s.add(u,l,c),e.add(t.mesh(),s);let d=Gf.map(t=>{let n=new Kf,r=[t*.48,.796+t*.113,.043],i=[t*.16,.758,0],a=[t*.643,r[1]+.194,.055];n.line(o,.033,i,r),n.line(o,.028,r,a),n.line(o,.023,r,[t*.512,r[1]+.157,-.041]);let s=n.mesh();s.position.set(...i);let c=new K(...a).sub(s.position),l=new Et().setFromUnitVectors(c.clone().normalize(),Wf);return s.geometry.translate(-i[0],-i[1],0).applyQuaternion(l),e.add(s),{arm:s,s:t,rest:c,length:c.length()}}),f=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),p=new K,m=1/0,h=1;function g(e){let t=Y(0,.14,e)*Y(.44,.14,e),n=Y(.19,.45,e)*Y(1.51,1.19,e),r=Y(.91,1.14,e)*Y(1.44,1.14,e),i=Y(1.34,1.53,e)*Y(1.87,1.53,e),a=Y(.035,.31,e)-Y(.93,1.31,e),o=Y(1.21,1.32,e)*Y(1.53,1.32,e);s.position.y=1.132+.066*t-.043*i,s.rotation.set(-.319-.26*n+.17*i,.11+.24*h*n,-.106*(1-n)+h*(.18*t-.14*n)),l.scale.y=1+.36*n-.88*(t+i),c.rotation.z=h*(-.63*a+.11*o),c.position.set(.049*h*a,.142*t+.089*r,0);for(let{arm:n,s:r,rest:i,length:o}of d){let l=e-(r===h?0:.072),u=Y(.49,.84,l)*Y(1.91,1.46,l);n.position.set(r*(.16+.11*u),.758,.109*u),p.set(.282*r,.164,.133).applyQuaternion(c.quaternion).add(c.position).applyQuaternion(s.quaternion).add(s.position).sub(n.position),r!==h&&(p.x+=.41*r*a,p.y-=.22*a,p.z+=.17*a),p.lerp(i,1-u),p.x+=.55*r*u*(1-u),p.y+=.121*t,n.scale.y=p.length()/o,n.quaternion.setFromUnitVectors(Wf,p.normalize())}}function _(){m=1/0,g(0)}return _(),{root:e,reset:_,nudge(e){m<3.2||f?.matches||(m=0,h=e<0?-1:1)},animate(e,t){if(m===1/0)return;if(f?.matches)return _();let n=m<2;m+=t,n&&g(m),m>=3.2&&(m=1/0)}}}var rp=16770748,ip=6828857,ap=14037059;function op(e,t,n,r,i){let a=new Tn,o=new X;e.add(a),o.pole(ip,0,.022,0,.122,.044,.15,16),o.pole(i,0,.155,0,.15,.245,.164,16),o.add(new wo(.083,.029,6,16),i,t*.196,.151,0),o.add(new wo(.153,.019,6,16),rp,0,.277,0,void 0,[-Math.PI/2,0,0]),o.pole(6498852,0,.28,0,.146,.01,.146,16),o.box(16774361,-.054,.294,.023,.067,.057,.065,.01,[0,.26,.18]);let s=new ka;s.moveTo(0,-.061),s.bezierCurveTo(-.15,.047,-.036,.087,0,.036),s.bezierCurveTo(.036,.087,.15,.047,0,-.061),o.add(new xo(s,6),16775643,0,.147,.163),a.add(o.build(!0));let c=new yo(1,1,2,14),l=c.getAttribute(`position`),u=new fr(new Float32Array(l.count*4),4);for(let e=0;e<=14;e++){let t=1-e/14,n=Y(0,.12,t)*(1-Y(.28,1,t));for(let t=0;t<3;t++)u.setXYZW(e*3+t,1,.94,.82,t===1?n:0)}c.setAttribute(`color`,u);let d=new ri({vertexColors:!0,transparent:!0,depthWrite:!1});return a.add(new hi(c,d)),(e,i)=>{let o=Y(0,.42,i);if(a.visible=o>0,!a.visible)return;let s=Math.sin(Math.PI*o);a.position.set(n,-.548+.083*s,.299),a.rotation.z=t*s*.14,a.scale.setScalar(r*o),d.opacity=.86*Y(.25,.83,i);for(let n=0;n<=14;n++){let r=1-n/14,i=(.012+r*.042)*Math.sin(r*nd-e*2.5+t);for(let e=0;e<3;e++)l.setXYZ(n*3+e,i+(e-1)*(.04+.018*r),.321+r*.274,0)}l.needsUpdate=!0}}function sp(e){let t=new Tn;t.position.set(0,2.495,1.77),t.rotation.x=-.46,e.add(t);let n=new X,r=new ka;r.moveTo(-1,-.8),r.lineTo(-1,0),r.absarc(0,0,1,Math.PI,0,!0),r.lineTo(1,-.8),r.closePath();let i=new mo(r,{depth:1,bevelEnabled:!1});n.add(i,ip,0,0,-.74,[.964,.915,.74]),n.add(i,rp,0,0,0,[.893,.872,.04]),n.add(i,16684077,0,0,.04,[.825,.804,.017]),n.box(ip,0,-.661,.069,2.02,.137,.266,.045),n.box(16777199,0,-.61,.175,2.035,.123,.202,.047);for(let e of[-1,1])n.rod(ap,[e*.676,.378,.108],[e*.744,-.251,.108],.154,.057),n.rod(ap,[e*.744,-.248,.106],[e*.72,-.564,.106],.06,.12),n.ball(16760127,e*.732,-.251,.143,.095,.061,.067);let a=new X;a.add(i,16763991,0,0,.057,[.775,.758,.021]),a.box(rp,.518,-.404,.215,.112,.303,.106),a.ball(16776421,.517,-.119,.219,.081,.139,.063);function o(e,n,r,i){let a=new ri({map:ld(),color:16751403,transparent:!0,depthWrite:!1,blending:2}),o=new hi(new yo(e,e),a);return o.position.set(n,r,i),t.add(o),a}let s=o(1.48,.512,-.144,.293),c=o(3.96,0,.03,.098);t.add(n.build(),a.build(!0));function l(e){let n=new X,r=5777211;n.ball(r,0,.17,0,.3,.278,.067),n.ball(r,0,.551,0,.259,.262,.076),n.ball(r,e?.045:-.174,.824,0,e?.099:.142),e?n.ball(ap,0,.68,.06,.274,.045,.06):n.ball(11676224,0,.329,.058,.223,.062,.047);let i=n.build(!0);return i.position.set(0,-.523,.183),e&&i.scale.setScalar(.805),t.add(i),i}let u=l(!1),d=l(!0),f=op(t,-1,-.302,1,15544897),p=op(t,1,.193,.8,1686697),m=0,h=-1/0;function g(e,t=!1){u.visible=e!==`empty`,u.position.x=e===`together`?-.277:-.105,d.visible=e===`together`,d.position.x=.263,h=t?-1/0:m,f(m,d.visible&&t?1:0),p(m,d.visible&&t?1:0)}function _(e){m=e,d.visible&&(e===0&&(h=-1/0),f(e,e-h-.23),p(e,e-h-.52));let t=Math.sin(e*3.4)+.42*Math.sin(e*7.8);s.opacity=.81+.093*t,c.opacity=.49+.056*t,u.rotation.z=d.visible?-.04:.094*Math.sin(e*1.62),d.rotation.z=.049+.042*Math.sin(e*2.11)}return g(`waiting`),{show:g,animate:_}}function cp(e){let t=sp(e),n=new X;n.box(ip,0,.87,1.285,1.179,1.658,.143,.051),n.box(rp,0,.847,1.351,1.036,1.579,.105,.021),n.box(ip,0,.087,1.596,1.351,.24,.549,.05),n.box(12217147,0,.181,1.596,1.37,.08,.564,.032);let r=new X;r.box(16764759,0,.884,1.404,.917,1.323,.031),r.box(16774065,0,.74,1.417,.865,1.014,.029);let i=new Tn,a=new X;a.box(1406313,0,.892,0,.948,1.368,.091,.025),a.box(605257,0,.53,.059,.743,.406,.038,.022),a.box(1406313,0,.53,.075,.64,.313,.028),a.add(new wo(.227,.079,6,24),1328431,0,1.152,.082);for(let e of[-1,1])a.ball(ap,e*.081,.959,.173,.102,.073,.064);a.ball(16759873,-.37,.811,.095,.069);let o=a.build();i.add(o);let s=ud(0,.852,1.51,`#ffa620`,3.42,0);e.add(n.build(),r.build(!0),i,s);function c(t){let n=e.rotation.y<0?-1:1;i.position.set(.469*n,0,1.484),o.position.x=-.469*n,o.scale.x=n,i.rotation.y=n*t*1.98,s.visible=t>0,s.material.opacity=t*.81}return c(0),{...t,open:c}}var lp=16776440,up=16770748,dp=7224888,fp=8536635,pp=4663350,mp=1398342,hp=14498112,gp=16755513,_p=[{wall:15311958,trim:10828849,shutter:2448996,eaves:2.03,height:3.32},{wall:12534340,trim:16768941,shutter:2975836,eaves:2.88,height:4.05},{wall:4492691,trim:16770231,shutter:11745331,eaves:2.01,height:3.02},{wall:5793945,trim:16770763,shutter:2571107,eaves:.79,height:3.65},{wall:2650981,trim:15974009,shutter:8205365,eaves:1.69,height:2.33},{wall:14778423,trim:16773324,shutter:1921647,eaves:1.91,height:3.43},{wall:11356272,trim:16764821,shutter:6957133,eaves:2.01,height:3.09},{wall:3765162,trim:16772567,shutter:12138553,eaves:1.96,height:2.99}],vp={baker:{name:`Bakery`,..._p[0]},postman:{name:`PostOffice`,wall:2514607,trim:16770753,shutter:14037047,eaves:2.17,height:3.08},skater:{name:`SkateRental`,wall:4703197,trim:15465215,shutter:2117799,eaves:2.62,height:3.34},musician:{name:`MusicHouse`,wall:9913481,trim:16759891,shutter:4531799,eaves:2.15,height:3.63},keeper:{name:`BridgeWorkshop`,wall:12212531,trim:4535862,shutter:1533781,eaves:1.99,height:2.88}},yp={home:{name:`WelcomeHome`,eaves:2.67,height:3.88},clock:{name:`ClockTower`,eaves:1.99,height:2.69},cafe:{name:`Cafe`,eaves:2.22,height:3.44},toys:{name:`Toyshop`,eaves:1.94,height:3.28}};function bp(e,t,n,r){if(!e||n===`postman`&&e<=2)return;if(r)return yp.home;let i=t?(e+t)%7:e-2;return[yp.clock,yp.cafe,yp.toys][i]}var xp=[[16772500,16732737,16759878,9043918],[16759889,16773048,16734543,16773283],[16740775,16764517,6811135,16770746],[10354651,16772541,7192063,16759896]];function Sp(e,t){let n=id(Math.imul(t,1103515245)),r=n()<.5?1:-1,i=1+Math.floor(n()*5),a=t&&e?1+(10+r*(e-i))%7:e,o=1+Math.floor(n()*6),s=t&&e?1+(Math.floor(n()*7)+e*o)%7:e,c=id(t^Math.imul(e+1,2654435769));return{kind:a,palette:s,bulbs:xp[t?Math.floor(c()*xp.length):0],mirror:t&&c()<.5?-1:1}}var Cp=new Ji,wp=new Co(1,9,6),Tp=new Co(1,6,4),Ep=new Xi(1,1,1,10),Dp=[1,1,1],Op=[0,0,0],kp=new K(0,1,0);function Ap(e,t=0,n=`baker`,r=!1){let i=new Tn,a=Sp(e,t),{palette:o,bulbs:s,mirror:c}=a,l=bp(e,t,n,r),u=l?-1:a.kind,d=e===0?vp[n]:void 0,f=d&&n===`keeper`?new K:void 0;i.name=d?.name??l?.name??[``,`Cranberry`,`Mint`,`Blueberry`,`Spruce`,`Tangerine`,`Rose`,`Ice`][o];let{wall:p,trim:m,shutter:h}=d??_p[o],{eaves:g,height:_}=d??l??_p[u],v=l===yp.home?cp(i):void 0,y,b=u===4,x=u===3,S=u===1,C=b?2.26:S?2.82:3.2,w=new X,T=new X,E=new X,D=[],O=[],k=new Xt;function A(e,t,n,r=0){let i=k;k=i.clone().multiply(new Xt().makeRotationY(t).setPosition(...e)),r&&k.multiply(new Xt().makeRotationX(r)),n(),k=i}function j(e,t,n,r,i=Op,a=!1){let o=i instanceof Et?i:new Et().setFromEuler(new sn(...i)),s=new K(...t).applyMatrix4(k);o.premultiply(new Et().setFromRotationMatrix(k));let c=r===`window`?E:r===`warm`||a?T:w,l=r===`window`?16777215:r===`warm`?16761440:r;c.add(e,l,s.x,s.y,s.z,n,o)}function ee(e,t,n){let r=new K(...e).applyMatrix4(k),a=k.elements[10];if(a<-.5)return;let o=a<.5?.29:.54,s=ud(r.x,r.y,r.z,`#ff922d`,t*(n===`window`?1.65:1.32),o);D.push({light:s,opacity:o}),i.add(s)}function M(e,t,n,r=0,i=Op){r?j(new td(...t,1,r),e,Dp,n,i):j(Cp,e,t,n,i)}function N(e,t,n,r=!1){j(Math.max(...t)<.113?Tp:wp,e,t,n,Op,r)}function P(e,t,n,r){let i=new K(...t).sub(new K(...e)),a=i.length();j(Ep,i.clone().multiplyScalar(.5).add(new K(...e)).toArray(),[n,a,n],r,new Et().setFromUnitVectors(kp,i.normalize()))}function F(e,t,n,r){j(new wo(t,n,7,24),e,Dp,r)}function te(e,t,n){F([0,e,t],n,.31*n,mp);for(let r of[-1,1])N([r*n*.27,e-.96*n,t+n*.28],[.34*n,.24*n,.19*n],hp),N([r*n*.88,e+.44*n,t+n*.28],[.16*n,.16*n,.14*n],gp);N([0,e-n,t+.4*n],[.18*n,.2*n,.18*n],gp)}function ne(t,n,r,i){let a=t/2,o=Math.atan2(r,a),c=Math.hypot(a,r),l=n/2,u=t>2,d=u?1:.65;for(let t of[-1,1]){let f=[0,0,-o*t],p=t*a/2;M([p,-r/2,0],[c+.05,.186*d,n],pp,.04,f),M([p+t*.16*Math.sin(o)*d,-r/2+.16*Math.cos(o)*d,0],[c+.22*d,.26*d,n+.15*d],lp,.12*d,f),M([p,-r/2,l+.007],[c+.04,.11*d,.035],m,0,f);let h=u?8:3;for(let n=0;n<h;n++){let o=(n+.45)/h,c=Math.sin(n*3.6+e+t),f=o*a,p=-r*o;if(N([t*(f+.08*d),p+(.12+c*.043)*d,l+.015],[.16*d,(.122+.039*c)*d,.092*d],lp),u&&(n+e+t)%3==0&&j(new Zi(.047,.21+.07*c,6),[t*f,p-.08,l+.04],Dp,14217215,[Math.PI,0,0]),i){let r=s[(n+e)%4];N([t*f,p-.098,l+.05],[.05,.063,.05],r,!0)}}if(u)for(let i=0;i<10;i++){let o=n*((i+.45)/10-.5),s=Math.cos(i*1.84+t+e);N([t*(a+.082),-r+.11+.045*s,o],[.136,.125+.038*s,.19],lp)}}M([0,.163*d,0],[.35*d,.26*d,n+.13*d],lp,.12*d)}function re(e,t,n,r){let i=new ka;i.moveTo(-e/2,0),i.lineTo(e/2,0),i.lineTo(0,n),i.closePath(),j(new mo(i,{depth:t,bevelEnabled:!1}),[0,-n,-t/2],Dp,r)}function ie(e,t,n,r,i,a=!1){if(ee([e,t,.245],2.92*n,i),M([e,t,.025],[n+.18,r+.18,.07],dp,.03),M([e,t,.067],[n+.117,r+.117,.067],up),M([e,t,.105],[n,r,.023],i),M([e,t,.129],[.045,r,.036],dp),M([e,t+.065,.13],[n,.037,.033],dp),a)for(let i of[-1,1]){let a=e+i*(n/2+.165);M([a,t,.083],[.173,r+.08,.08],h,.02);for(let e of[-.3,.3])M([a,t+e*r,.13],[.16,.046,.02],dp)}M([e,t-r/2-.09,.125],[n+.262,.11,.234],dp,.025),N([e,t-r/2-.025,.176],[n*.56+.09,.076,.124],lp)}function I(e,t,n){ee([0,e,.205],5.2*t,n),P([0,e,.012],[0,e,.067],t+.067,dp),P([0,e,.07],[0,e,.094],t,n),F([0,e,.1],t+.026,.047,up),M([0,e,.116],[2*t,.039,.033],dp),M([0,e,.115],[.039,2*t,.035],dp)}function ae(){let e=new ca([[-.39,0],[-.16,.1],[.23,.42],[.43,.3],[.39,.06],[0,-.1],[-.39,.06],[-.43,.3],[-.23,.42],[.16,.1],[.39,0]].map(([e,t],n)=>new K(e,t,Math.sin(n*.83)*.043)));j(new To(e,44,.083,8),[0,2.36,.12],Dp,9321243),j(new To(e,44,.062,8),[0,2.389,.18],Dp,16758838,Op,!0);for(let e=-5;e<=5;e++){let t=e*.263,n=e%2?hp:up;M([t,1.799,.27],[.265,.092,.65],n,.022,[.413,0,0]),M([t,1.627,.546],[.265,.155,.057],n,.027),N([t,1.568,.548],[.13,.082,.029],n)}M([0,1.971,.125],[2.91,.104,.292],lp,.051,[.32,0,0]);for(let e of[-1,1])for(let t=-1;t<=1;t++){let n=e*.934+t*.207;N([n,.721,.166],[.102,.084,.088],t===0?16163385:12408617),N([n-.018,.77,.189],[.067,.046,.058],up)}}function oe(e,t,n,r=0){j(Cp,e,t,n,[0,0,r],!0)}function L(e){let t=e*.59;M([0,0,0],[e*1.12,t*1.19,e*.115],1190233,e*.049),oe([0,0,e*.06],[e,t,e*.038],16774872);for(let n of[-1,1])P([n*.49*e,t*.475,e*.088],[0,-t*.079,e*.088],e*.032,1980272);N([0,-t*.1,e*.13],[e*.092,e*.092,e*.035],15215925,!0)}let R=n===`postman`&&(e===1||e===2)?new K(b?-.847:-1.088,.8,1.604):null;function se(e){A([e,0,.354],0,()=>{M([0,.35,0],[.131,.69,.124],dp,.018),M([0,.69,0],[.522,.435,.338],15936313,.068),M([0,.884,0],[.57,.115,.372],13898286,.043),oe([0,.686,.17],[.381,.177,.018],15672630),M([0,.761,.182],[.342,.048,.015],pp),N([0,.634,.193],[.048,.046,.03],gp),A([0,1.014,.065],0,()=>L(.387),-.5)})}function ce(){M([0,1.791,.176],[3.11,.34,.334],hp,.043),oe([0,1.784,.35],[3.025,.177,.026],16773078);for(let e=-5;e<=5;e++)oe([e*.27,1.784,.37],[.129,.206,.026],e%2?14821693:1465261,-.52);M([0,2.337,.201],[.81,.735,.437],h),A([0,2.471,.493],0,()=>L(1.322),-.43)}function le(){M([0,1.673,.212],[3.099,.116,.433],h,.043);for(let e=-6;e<=6;e++){let t=e%2?.174:.282;j(new Zi(.061,t,6),[e*.234,1.637-t/2,.377],Dp,12381439,[Math.PI,0,0])}M([0,2.273,.25],[.978,.823,.558],h),A([0,2.304,.644],0,()=>{M([0,0,0],[1.681,1.241,.187],1259637,.089),oe([-.195,.112,.12],[.524,.664,.085],16186879),N([.053,-.094,.123],[.519,.167,.063],16186879,!0),oe([-.203,.396,.17],[.637,.138,.087],16400467);for(let e=0;e<3;e++)oe([-.032+e*.021,.21-e*.112,.2],[.231,.046,.029],1533869);for(let e of[-.326,.277])oe([e,-.296,.151],[.077,.207,.046],9170927);oe([.005,-.404,.163],[1.103,.081,.046],9170927),oe([.586,-.348,.163],[.179,.081,.046],9170927,.711)},-.413)}function ue(){A([0,1.825,.229],0,()=>{M([0,0,0],[3.064,.483,.14],pp,.047);for(let e=0;e<14;e++){let t=(e-6.5)*.208;oe([t,0,.086],[.19,.386,.033],16773843),e%7!=2&&e%7!=6&&M([t+.104,.079,.128],[.101,.231,.068],2627634)}},-.662),A([0,2.729,.418],0,()=>{let e=16767561;P([0,0,-.313],[0,0,.061],.664,h),F([0,0,.073],.639,.046,gp);for(let t of[-1,1]){let n=t*.236,r=t*.047;N([n-.056,r-.252,.12],[.163,.124,.052],e,!0),oe([n+.049,r+.064,.133],[.107,.657,.064],e)}oe([.049,.319,.141],[.58,.153,.093],e,.19)},-.412)}function de(){for(let e of[-1,1])M([e*1.396,.869,.367],[.152,1.643,.161],dp),M([e*1.396,1.412,.367],[.189,.129,.182],gp);M([0,1.727,.204],[3.145,.172,.588],h,.043),M([0,1.857,.204],[3.163,.134,.605],lp,.063),te(2.229,.104,.248),A([0,_+.225,-.547],0,()=>{let e=1783366;M([0,-.179,0],[.944,.584,.863],dp,.041),M([0,.084,0],[1.246,.192,1.246],e,.062),oe([0,.186,0],[1.104,.079,1.104],16758327);let t=.416,n=.584;j(new Xi(n*Math.SQRT2,t*Math.SQRT2,1.14,4),[0,.765,0],Dp,16753705,[0,Math.PI/4,0],!0),f?.set(0,.765,1/2).applyMatrix4(k);for(let r of[-1,1])for(let i of[-1,1])P([r*t,.176,i*t],[r*n,1.335,i*n],.084,e);let r=new ka;r.moveTo(0,-.327),r.bezierCurveTo(-.49,-.25,-.068,.129,.035,.412),r.bezierCurveTo(.21,.148,.47,-.267,0,-.327);let i=new xo(r);for(let e=0;e<4;e++)A([0,0,0],e*Math.PI/2,()=>{j(i,[0,.657,.491],Dp,16776134,[Math.atan(.16799999999999998/1.14),0,0],!0)});ee([0,.697,.64],3.14,`warm`),oe([0,1.302,0],[1.374,.076,1.374],16758327),M([0,1.394,0],[1.528,.148,1.528],e,.042),j(new Zi(1.043,.449,4),[0,1.68,0],Dp,h,[0,Math.PI/4,0]);let a=[-.48,0,0];j(new wo(.279,.102,8,24),[0,2.115,-.13],Dp,10440215,a),j(new wo(.279,.066,8,24),[0,2.145,-.068],Dp,16765546,a,!0)})}function fe(e,n,r){let i=t=>[(t/12-.5)*e,n-.115*Math.sin(Math.PI*t/6)**2,r];for(let e=0;e<=12;e++){let n=i(e);e&&P(i(e-1),n,.052,mp);let a=t?s[e%4]:e%3==1?16728889:16768104;N([n[0],n[1]-.063,r+.04],[.045,.059,.045],a,!0)}}function z(e){A([e,2.912,-.238],0,()=>{M([0,-.77,0],[1.039,.604,.694],p),re(1.04,.694,.505,p),ne(1.34,.955,.648,!1),A([0,-.518,.353],0,()=>I(0,.197,`warm`))})}function pe(){let e=g+.52;P([0,e,.01],[0,e,.11],.397,pp),P([0,e,.11],[0,e,.135],.341,`warm`),F([0,e,.14],.356,.039,gp);for(let t=0;t<12;t++){let n=t*Math.PI/6;N([.284*Math.sin(n),e+.284*Math.cos(n),.147],[.022,.022,.018],dp)}P([0,e,.154],[-.115,e+.151,.154],.029,pp),P([0,e,.154],[0,e+.24,.154],.021,pp),N([0,e,.183],[.044,.044,.034],hp),ee([0,e,.206],1.64,`warm`)}function me(e,t){let n=e.build(!0);return O.push(n.material.color),n.position.set(...t).applyMatrix4(k),n.quaternion.setFromRotationMatrix(k),i.add(n),n}function he(){M([0,2.67,-.637],[1.435,1.723,1.25],p);for(let e of[-1,1])M([e*.675,2.754,.048],[.131,1.516,.377],m);M([0,3.49,-.603],[1.766,.18,1.658],dp,.028);for(let[e,t,n]of[[3.854,1.317,h],[3.98,1.299,lp]])j(new Zi(t,.65,4),[0,e,-.605],Dp,n,[0,Math.PI/4,0]);for(let e=-5;e<=5;e++){let t=.092+.032*Math.sin(e*3.8);N([e*.168,3.663,.272],[.131,t,.114],lp),e%2&&N([e*.165,3.476,.257],[.054,.068,.056],s[(e+5)%4],!0);for(let n of[-1,1])N([.877*n,3.663,e*.168-.605],[.11,t,.135],lp)}N([0,4.326,-.605],[.119,.135,.119],gp),A([0,2.791,.376],0,()=>{j(new Xi(.612,.612,.092,36),Op,Dp,16773316,[Math.PI/2,0,0],!0),F(Op,.638,.107,pp),F([0,0,.056],.62,.062,gp);for(let e=0;e<12;e++){let t=e*Math.PI/6;M([.49*Math.sin(t),.49*Math.cos(t),.064],[.053,e%3?.078:.143,.028],pp,0,[0,0,-t])}P([0,0,.085],[-.226,.251,.085],.049,pp);let e=new X;e.box(4728118,0,.177,0,.068,.537,.044,.018);let t=me(e,[0,0,.11]);N([0,0,.154],[.077,.077,.045],hp,!0),y=e=>{t.rotation.z=-.76-Math.floor(e)*Math.PI/30}},-.414),fe(2.81,1.879,.24)}function ge(){for(let e=-4;e<=4;e++){let t=e%2?555897:up;M([e*.33,1.896,.284],[.33,.108,.605],t,.014,[.47,0,0]),N([e*.33,1.755,.533],[.163,.123,.058],t)}A([0,2.519,.234],0,()=>{F([.431,-.026,.085],.18,.062,hp),j(new Xi(.45,.346,.54,24),[0,-.051,.073],Dp,15152702,Op,!0),j(new wo(.436,.04,7,24),[0,.22,.073],Dp,up,[Math.PI/2,0,0],!0),N([0,-.34,.043],[.641,.058,.49],16768922,!0),N([0,.232,.073],[.401,.035,.399],pp);for(let e of[-1,1])j(wp,[.065*e,-.038,.492],[.084,.138,.035],lp,[0,0,-e*.68],!0);let e=new X;for(let t of[-.14,.14]){let n=new ca(Array.from({length:10},(e,n)=>new K(t+.054*Math.sin(.7*n),.047*n,0)));e.add(new To(n,16,.041,6),up,0,0,0)}let t=me(e,[0,.32,.218]),n=t.position.y;t.material.transparent=!0,t.material.depthWrite=!1,y=e=>{t.position.y=n+.048*Math.sin(3*e),t.rotation.z=Math.sin(e*2.35)*.18,t.material.opacity=.77+.21*Math.cos(3*e)}},-.31)}function _e(){let e=14123314;M([0,1.77,.222],[3.088,.154,.517],h,.048),A([0,2.418,.339],0,()=>{for(let t of[-1,1])N([.439*t,.325,0],[.215,.218,.16],e,!0),N([.439*t,.333,.11],[.131,.129,.09],up,!0),N([.185*t,.09,.291],[.051,.071,.039],pp),N([.148*t,-.469,.259],[.173,.116,.092],hp,!0);N([0,0,0],[.543,.467,.304],e,!0),N([0,-.14,.294],[.279,.194,.113],up,!0),N([0,-.077,.405],[.09,.064,.046],pp),N([0,-.467,.331],[.083,.087,.083],gp,!0);let t=new X;t.ball(e,0,.171,0,.165,.294,.145),t.ball(up,0,.245,.102,.112,.14,.047);let n=me(t,[.635,-.471,.124]);y=e=>{n.rotation.z=-.48+Math.sin(e*5.2)*.43}},-.441);for(let e of[-1,1])for(let t of[-1,0,1]){let n=.936*e+t*.196;M([n,.721,.245],[.191,.189,.174],[hp,gp,2860730][t+1],.022),N([n,.721,.339],[.039,.039,.022],up)}}function ve(){for(let e of[-1,1])ie(.58*e,2.24,.55,.74,e<0?`window`:`warm`),M([1.13*e,1.89,.25],[.068,.39,.421],dp);M([0,1.69,.236],[2.41,.13,.51],dp,.025);for(let e=-4;e<=4;e++)M([e*.28,1.879,.446],[.08,.32,.085],m);M([0,2.063,.446],[2.426,.094,.127],dp,.029),M([0,2.128,.446],[2.45,.087,.15],lp,.04),fe(2.28,1.976,.518),te(1.93,.56,.171),I(g+.282,.177,`warm`)}function ye(){A([1.389*c,0,.624],0,()=>{for(let e=0;e<4;e++)for(let t of[-.113,.113]){let n=.222+e*.212,r=.536+.021*Math.sin(e+t*12);P([t,n,-.5],[t,n,r],.116,dp),P([t,n,r],[t,n,r+.014],.087,15311196)}M([0,1.015,0],[.561,.11,1.22],pp,.038),M([0,1.127,0],[.576,.176,1.255],lp,.081)});for(let[e,t,n]of[[-1,1.021,.368],[-1,.316,.325],[-1,-.605,.411],[1,-.725,.364]]){let r=e*c*1.35;N([r,n,t],[n,n,n],mp),N([r,n*1.56,t],[n*.98,n*.697,n*.988],lp);for(let e of[-.09,.065])N([r+e,n*1.04,t+n*.95],[.057,.061,.052],hp)}}function be(e){let t=Math.atan2(_-g,C/2);function n(n,r,i){let a=C/4+Math.sin(t)*n,o=(_+g)/2+Math.cos(t)*n;M([e*a,o,.446],r,i,0,[0,0,-t*e])}n(.308,[.982,.109,.765],dp),n(.37,[.824,.036,.629],`warm`),n(.4,[.052,.053,.674],up),n(.4,[.864,.053,.052],up)}let xe=u===2||u===6||e===0&&n===`skater`,Se=xe?2.5:C,Ce=xe?C:2.5,we=_-g;M([0,.11,0],[C+.06,.4,2.56],6574949,.065),M([0,g/2+.08,0],[C,g-.12,2.5],p,.042),M([0,.33,0],[C+.05,.138,2.54],dp,.023),M([0,g-.107,0],[C+.05,.211,2.55],dp);let Te=C/2-.073;for(let e of[-Te,Te])for(let t of[-1.18,1.18])M([e,g/2,t],[.194,g-.12,.194],m,.03),M([e,.256,t],[.241,.264,.241],dp,.029);if(u===7)for(let e of[-.8,.8])A([e,_,0],0,()=>{re(1.6,Ce,we,p),ne(1.85,Ce+.423,we*1.85/1.6,!0)});else A([0,_,0],xe?Math.PI/2:0,()=>{re(Se,Ce,we,p);let e=Se+(b?.266:.382);ne(e,Ce+.423,we*e/Se,!xe)});for(let e of[-1,1])x?be(e):A([e*C/2,0,0],e*Math.PI/2,()=>{b?ie(.52*c,.943,.59,.566,`warm`):(ie(-.545,.983,.555,.689,e<0?`warm`:`window`),ie(.545,.983,.555,.689,e>0?`warm`:`window`),S&&ie(0,2.192,.684,.635,`warm`,!0),xe?I(g+.26,.19,`warm`):fe(2.23,g-.255,.115))}),A([0,0,-1.25],Math.PI,()=>ie(e*C/4,.98,.609,.692,`window`,!b));A([0,0,1.25],0,()=>{for(let t of[-1,1])ie((b?.71:x?.821:S?.86:.935)*t,.974,e===0?.776:b?.349:x?.448:.53,b||x?.549:.722,e===0?`warm`:`window`,e!==0&&!b&&!x&&!S);if(!v){if(M([0,.811,.054],[.805,1.416,.105],dp,.046),M([0,.81,.096],[.696,1.366,.099],up,.023),M([0,.794,.144],[.572,1.284,.056],h,.023),M([0,.483,.183],[.436,.361,.032],dp,.015),M([0,.483,.196],[.363,.283,.023],h),u===0||u===4?A([0,0,.165],0,()=>I(1.122,.158,`warm`)):te(1.122,.21,.182),N([.195,.747,.219],[.053,.053,.053],gp),M([0,.068,.333],[1.052,.24,.533],dp,.043),M([0,.181,.332],[1.062,.08,.54],11892042,.035),e===0&&{baker:ae,postman:ce,skater:le,musician:ue,keeper:de}[n](),R&&se(R.x),l===yp.clock&&he(),l===yp.cafe&&ge(),l===yp.toys&&_e(),S&&ve(),x&&(M([0,1.77,.055],[2.089,.117,.118],m),I(2.346,.361,`warm`),fe(1.984,1.734,.146)),u===5){M([0,g+.012,.037],[3.16,.102,.082],m);for(let e of[-1,1])M([e*.77,g+.209,.044],[.093,.68,.081],m,0,[0,0,-e*.794]);pe(),fe(2.761,g-.075,.196)}if(u===2&&z(t?.35*c:0),u===6&&(z(-.77),z(.77)),u===7){for(let e of[-.8,.8])A([e,0,0],0,()=>I(g+.285,.17,`warm`));fe(3.127,1.707,.188)}b&&te(1.839,.088,.174),xe&&e!==0&&fe(3.127,1.643,.188)}});let B=xe?1.035:u===7?1.21:x?.538:b?.603:.86,Ee=new K((u===0||x?-1:1)*c*B,_+(xe?.461:.312),xe?-.494:-.57);A(Ee.toArray(),0,()=>{M([0,-.664,0],[.445,1.328,.438],fp,.029);for(let e=0;e<4;e++)M([0,-.361-.169*e,0],[.451,.023,.445],12875355),M([e%2?-.091:.105,-.437-.169*e,.221],[.021,.162,.01],12875355);M([0,-.157,0],[.577,.144,.577],pp,.042),M([0,-.052,0],[.593,.17,.597],lp,.074),M([0,.036,0],[.285,.012,.293],pp)}),b&&ye();for(let e of[-1,1])N([e*(C/2-.04),.123,1.18],[.286,.225,.297],lp),N([e*C*.356,.095,1.305],[C*.176,.141,.181],lp);let De=w.build(),Oe=E.build(!0),V=T.build(!0);i.add(De,V,Oe);let ke=new q(`#344263`),H=new q(`#ffe09a`);function Ae(e){V.material.color.setScalar(.21+.79*e);for(let e of O)e.copy(V.material.color);Oe.material.color.lerpColors(ke,H,e),De.material.color.setRGB(1+.31*e,1+.085*e,1);for(let{light:t,opacity:n}of D)t.visible=e>0,t.material.opacity=n*e}return globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`).matches&&(y?.(0,0),y=void 0),{root:i,chimney:Ee,door:new K(0,0,1.74),mailSlot:R,roofLantern:f,setLight:Ae,animate:y,hearth:v}}function jp(e){let t=new Uint16Array(9),{rx:n,rz:r}=e.level;for(let i=0;i<Gd;i++){if(!e.hasSnow(i))continue;let a=1+Math.round(qd(i)*1.5/n),o=1+Math.round(Jd(i)*1.5/r);t[o*3+a]++}return t.indexOf(Math.max(...t))}function Mp(e,t){let n=e.level;e.flood(n.plaza);let r=t.map(t=>e.pathTo(Yd(t)).reverse()),i=r.map(e=>e.length>0),{story:a,hero:o}=n,s=wd(n),c=Cd(n).map((t,i)=>{if(a){if(o===`baker`)return r[i+1];if(o===`postman`||o===`musician`)return e.near(t,.46)<0?[]:[t];if(o===`keeper`)return e.pathTo(e.near(n.lamps[a.lamps[i]],.96,!0))}let c=e.near(t,s?.77:.59,!s);return c<0?[]:s?[t]:e.pathTo(c)}),l=n.hero===`baker`,u=[];if(!l){e.flood(t[0]);for(let t of yd(n)){let r=n.hero===`postman`?Yd(t):e.near(t,.53,!0);u.push(e.pathTo(r))}a&&o===`keeper`&&a.lamps.forEach((t,r)=>{let i=e.pathTo(e.near(n.lamps[t],.96,!0));(i.length||!u[0].length)&&(c[r]=i)})}let d=u.filter(e=>e.length).length,f=l?i[0]:d===u.length,p=e.lap(),m=s?p.length>0:c.every(e=>e.length),h=[],g=[];if(a&&f&&m)if(l){e.flood(n.plaza);let t=e.pathTo(e.near(a.final[0],.59,!0));h.push(t),t.length&&(g=[...t.slice(1).reverse(),...r[a.home].slice().reverse()])}else{for(let t of a.final){e.flood(t);let r=o===`keeper`?Yd(n.plaza):e.near(a.origin,.57,!0);h.push(e.pathTo(r).reverse())}g=h[0]}let _=a?h.length>0&&h.every(e=>e.length):i.every(Boolean),v=f?m?_?3:2:1:0;return{paths:r,connected:i,visits:c,jobs:u,lap:p,stage:v,count:v===0?d:v===1?c.filter(e=>e.length>0).length:a?h.filter(e=>e.length).length:i.slice(+!!l).filter(Boolean).length,finals:h,homePath:g}}function Np(e,t,n){let{stage:r,count:i,connected:a,visits:o}=t,{level:s,clearedPercent:c}=e;return{stage:r,count:i,connected:a,benchFound:e.near(s.bench,1.01)>=0||!s.story&&s.task===`bench`&&!!o[0].length||s.hero===`musician`&&r>0,canUndo:n,cleared:c,zone:r===3&&c>=80&&c<100?jp(e):-1}}function Pp(e){let t=vd(e.houses[0]),n=(e,t)=>t.reduce((t,n)=>t+Q(e,n),0),r=e.hero===`postman`?1.25:1.55,i=e.number===1?11:Math.max(12,Math.ceil(n(t,yd(e))*r)),{pond:a,plaza:o,task:s}=e,c=Math.PI*(a.rx+a.rz+2),{story:l}=e;if(l){let t=e.hero===`skater`?c:e.hero===`keeper`?n(yd(e)[0],l.second)+10:e.hero===`baker`?n(o,l.second):11,r=e.hero===`skater`?c*.4:4,a=n(l.origin,l.final)+r;return{start:i,first:Math.ceil(t*1.45),second:Math.ceil(a*1.55)}}let u=s===`lap`?c:s===`shore`?c+Q(o,a):n(o,Cd(e));return{start:i,first:Math.max(12,Math.ceil(u*1.4)),second:e.number===1?20:40}}function Fp(e,t,n){let{level:r}=e,{connected:i,jobs:a,stage:o}=n,s=o>0||i[0],c=i.map((e,t)=>t===0||e||r.hero===`postman`&&!!a[t-1]?.length);if(r.story){let{guests:e,home:t}=r.story;e.forEach((e,t)=>{n.finals[t]?.length&&(c[e]=!0)}),o===3&&(c[t]=!0)}let l=r.lamps.map(()=>!1);function u(t){e.flood(t);for(let[t,n]of r.lamps.entries())t===0&&r.layout===`river`?l[t]=o>0:l[t]||(l[t]=e.near(n,.96,!0)>=0)}return u(t),s&&!i[0]&&u(r.plaza),{lamps:l,homes:c,tree:s}}function Ip(e,t,n){let r=(t>=1?e.first:0)+(t>=2?e.second:0),i=n.homes.slice(1).filter(Boolean).length;return e.start+r+n.lamps.filter(Boolean).length*3+i*5}function Lp(e,t,n,r){e.push({after:t,credit:n-r+12})}function Rp(e,t,n){return n?1/0:e+(t.at(-1)?.credit??0)}function zp(e,t,n,r){let i=t.at(-1);if(e.area>=r)return;if(!i){e.dab(n),t.push(n);return}let a=Q(i,n);if(r-e.area>2+a*1.5){e.line(i,n),t.push(n);return}let o=Math.max(1,Math.ceil(a/.09));for(let a=1;a<=o&&e.area<r;a++){let r=a===o?n:{x:Math.round((i.x+(n.x-i.x)*a/o)*1e3)/1e3,z:Math.round((i.z+(n.z-i.z)*a/o)*1e3)/1e3};e.dab(r),t.push(r)}}function Bp(e,t){let n=new fr(new Float32Array(495),3).setUsage(Be),r=new Dr;r.setAttribute(`position`,n);let i={value:0},a={value:22},o=matchMedia(`(prefers-reduced-motion: reduce)`),s=new Po({transparent:!0,depthWrite:!1,depthTest:!1,uniforms:{time:i,size:a},vertexShader:`
      uniform float time, size;
      varying float shine;
      void main() {
        shine = 0.5 + 0.5 * sin(time * 2.4 + dot(position.xz, vec2(7.7, 3.42)));
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        gl_PointSize = size * (0.72 + 0.36 * shine);
      }
    `,fragmentShader:`
      varying float shine;
      void main() {
        vec2 p = abs(gl_PointCoord - 0.5) * 2.;
        float d = p.x + 0.71 * p.y + 6. * p.x * p.y;
        float star = 1. - smoothstep(0.35, 0.55, d);
        float halo = 0.85 * exp(-4.5 * dot(p, p));
        gl_FragColor = vec4(mix(vec3(.29,.11,.84), vec3(1.,1.,.87), star),
          max(halo, star) * (0.64 + 0.36 * shine));
        #include <colorspace_fragment>
      }
    `}),c=new Vi(r,s);c.frustumCulled=!1,c.renderOrder=7,e.add(c);let l=-1;function u(){s.depthTest=t.clearedPercent<80;let e=0;for(let r=0;r<217;r+=20)for(let i=0;i<289;i+=20){let a=-1,o=1/0,s=i+10+5*Math.sin(i+r*3),c=r+10+5*Math.cos(r-i*2);for(let e=r;e<Math.min(r+20,217);e++)for(let n=i;n<Math.min(i+20,289);n++){let r=e*289+n;if(!t.hasSnow(r))continue;let i=(n-s)**2+(e-c)**2;i<o&&(o=i,a=r)}a>=0&&n.setXYZ(e++,qd(a),.25,Jd(a))}r.setDrawRange(0,e),n.needsUpdate=!0,l=t.revision}return{glitter:c,animate(e){l!==t.revision&&u(),a.value=Math.min(2,devicePixelRatio)*(innerWidth<600?16:23),i.value=o.matches?0:e}}}function Vp(e,t,n=0){let r=new Tn,i=new Tn,a=new X,o=new X;a.star(`#a65521`,0,0,0,.313),o.star(`#ffdb56`,0,.028,.054,.269),i.add(a.build(),o.build(!0),ud(0,.083,.05,`#ffc549`,1.18,.54));let s=new hi(new bo(.4,.47,36),new ri({color:`#fff8bd`,side:2}));s.rotation.x=-Math.PI*.5;let c=new hi(new bo(.39,.5,36),new ri({color:`#ce8735`,side:2}));return c.rotation.x=s.rotation.x,c.position.y=-.012,r.position.set(t.x,.232,t.z),r.add(i,s,c),e.add(r),i.position.y=.38+n,{root:r,pin:i,update(e){i.position.y=.38+n+.063*Math.sin(e*3),i.rotation.y=Math.sin(e*2.7)*.3,s.scale.setScalar(.99+Math.cos(e*3)*.035),c.scale.copy(s.scale)}}}function Hp(e,t){let n=id(657),r=[];for(let t=0;t<3;t++){let i=[720,345,76][t],a=new Float32Array(3*i);for(let e=0;e<a.length;e+=3)a[e]=n()*46-23,a[e+1]=n()*19,a[e+2]=n()*44-16;let o=new Dr;o.setAttribute(`position`,new fr(a,3));let s=new Vi(o,new Ii({color:`#f9ffff`,map:ld(),transparent:!0,opacity:[.94,.83,.56][t],depthWrite:!1,size:[4.2,8,13.2][t]}));s.renderOrder=5,e.add(s),r.push(s)}let i=t.flatMap((t,n)=>Array.from({length:6},(r,i)=>{let a=new qr(new Nr({map:ld(),color:`#f1e5ef`,transparent:!0,opacity:.43,depthWrite:!1}));return e.add(a),{p:t,t0:i/6+n*.17,sprite:a}}));return(e,t)=>{for(let n=0;n<r.length;n++){let i=r[n].material;i.size=[4.2,8,13.2][n]*Math.min(1,.41+innerWidth/1820);let a=r[n].geometry.getAttribute(`position`);for(let r=0;r<a.count;r++){let i=a.getY(r)-t*(.52+n*.16+.17*Math.sin(r));a.setY(r,i<0?19:i);let o=a.getX(r)+t*(.165+.21*Math.cos(e*.6+r));a.setX(r,o>23?-23:o)}a.needsUpdate=!0}for(let{p:t,t0:n,sprite:r}of i){let i=(n+e*.233)%1;r.position.set(t.x+i*i*1.22+.11*Math.sin(10*i+e*.64)*i,t.y+2.35*i,t.z+.05*Math.sin(12*i)),r.scale.setScalar(.47+1.24*i),r.material.opacity=.5*(1-i)}}}var Up=new Xt,Wp=new Et,Gp=new K,Kp=new K;function qp(){let e=(e,t,n,r,i=0)=>{let a=new ka;return a.absellipse(e,-t,n,r,0,nd,!1,i),a},t=[e(0,-.049,.079,.058)];for(let n of[-1,1])t.push(e(n*.037,.077,.029,.04,n*.15)),t.push(e(n*.103,.023,.027,.037,n*.47));return new xo(t,5)}function Jp(e,t=`boots`){let n=t===`paws`,r=n?96:520,i=n?new K(1,1,1):new K(.059,1,.103),a=new Di((n?qp():new Yi(1,8)).rotateX(-Math.PI*.5),new ri({color:n?`#384772`:`#496087`,transparent:!0,opacity:n?.67:.48,depthWrite:!1}),r);a.frustumCulled=!1,a.count=0,e.add(a);let o=0;return{add(e,t,n,s){Kp.set(e.x+s*.091*Math.cos(n),t+.025,e.z-s*.091*Math.sin(n)),Wp.setFromAxisAngle(wn.DEFAULT_UP,n+.095*s),a.setMatrixAt(o++,Up.compose(Kp,Wp,i)),a.count=Math.max(o,a.count),o%=r,a.instanceMatrix.needsUpdate=!0},clear(){o=a.count=0}}}function Yp(e){let t=new Di(new _o(1,0),new ri,550);t.frustumCulled=!1,t.count=0,e.add(t);let n=Array.from({length:550},()=>({p:new K,v:new K,c:new q,age:0,end:0,r:0,g:0})),r=ud(0,0,0,`#ffb56a`,5.7,0);e.add(r);let i=0;function a(e,t,r,a,o,s,c,l,u,d){let f=n[i++%550];f.p.set(e,t,r),f.v.set(a,o,s),f.c.set(c),f.age=0,f.end=u,f.r=l,f.g=d}let o=[`#fff1c1`,`#ffbc2c`,`#ff5765`,`#aefbff`,`#ff9aa7`],s=Math.random,c=matchMedia(`(prefers-reduced-motion: reduce)`),l=[];return{trace(e){!c.matches&&e.length&&l.push({path:e,at:0})},ignite(e){if(!c.matches)for(let t=0;t<13;t++){let n=t*nd/13;a(e.x,1.94,e.z,Math.cos(n)*.88,.5+s()*1.45,Math.sin(n)*.88,t%2?`#ffb22b`:`#fff3b1`,.064,.6+s()*.35,2.45)}},burst(e,t=1,n=!1){let i=o[Math.floor(s()*o.length)];n&&(r.position.set(e.x,t,e.z),r.material.color.set(i),r.material.opacity=.85);for(let r=0;r<(n?132:23);r++){let c=s()*nd,l=(n?.83+s()*.48:.36+s()*.9)*(n?3.7:1.55);a(e.x,t,e.z,Math.cos(c)*l,n?Math.sin(c)*l+1:s()*2.9,n?-Math.sin(c)*l*.43+(s()-.5)*l*.39:Math.sin(c)*l,n?r%3?i:`#ffec90`:o[r%5],.036+s()*.051,(n?.86:.5)+s()*.45,n?2.45:5)}},sweep(e,t){let n=Math.atan2(t.x-e.x,t.z-e.z),r=Math.min(27,Math.ceil(Math.hypot(t.x-e.x,t.z-e.z)*16));for(let i=0;i<r;i++){let o=e.x+(t.x-e.x)*i/r,c=e.z+(t.z-e.z)*i/r,l=n+(s()-.5)*.8,u=s()>.5?1:-1,d=1+s()*1.25,f=Math.cos(l)*u,p=-Math.sin(l)*u;a(o+f*.33,.119,c+p*.33,f*d,1.3+s()*1.6,p*d,`#f5ffff`,.028+s()*.063,.29+s()*.21,11)}},clear(){l.length=0,r.material.opacity=0;for(let e of n)e.end=0},update(e){for(let t=l.length-1;t>=0;t--){let n=l[t],r=Math.floor(n.at);n.at+=e*Math.max(56,n.path.length/1.25);for(let e=r;e<Math.min(n.path.length,Math.floor(n.at));e++){let t=n.path[e];a(t.x,.29,t.z,s()*.26-.13,.24+s()*.54,0,e%3?`#ffb22b`:`#fff6b0`,.093,.36,.44)}n.at>=n.path.length&&l.splice(t,1)}r.material.opacity*=Math.exp(-e*3.4);let i=0;for(let r of n)r.age>=r.end||(r.age+=e,r.v.y-=e*r.g,r.p.addScaledVector(r.v,e),r.p.y<0||(Gp.setScalar(r.r*Math.max(0,1-r.age/r.end)),t.setMatrixAt(i,Up.makeScale(Gp.x,Gp.y,Gp.z).setPosition(r.p)),t.setColorAt(i++,r.c)));t.count=i,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0)}}}function Xp(e){let t=new ka;t.moveTo(0,-.96),t.bezierCurveTo(-.24,-.72,-1.03,-.12,-1.03,.39),t.bezierCurveTo(-1.03,1,-.38,1.22,0,.61),t.bezierCurveTo(.38,1.22,1.03,1,1.03,.39),t.bezierCurveTo(1.03,-.12,.24,-.72,0,-.96);let n=new xo(t,9),r=new Tn,i=new ri({color:`#ff3852`,transparent:!0,depthWrite:!1}),a=new ri({color:`#fff5da`,transparent:!0,depthWrite:!1}),o=new hi(n,a);o.scale.setScalar(1.15),o.renderOrder=5;let s=new hi(n,i);s.renderOrder=6,r.rotation.x=-.76,r.visible=!1,r.add(o,s),e.add(r);let c=0;return{reset(){r.visible=!1},start(){r.visible=!0,c=0},update(e,t){r.visible&&(c+=t*.82,c>=1?r.visible=!1:(r.position.set(e.x+.12*Math.sin(c*5),e.y+1.63+.84*c,e.z+.22),r.scale.setScalar(.181*Math.min(1,c*6)*(1+.12*Math.sin(c*14))),i.opacity=a.opacity=Math.min(1,(1-c)*3)))}}}function Zp(e){let t=new Float32Array(e.length);for(let n=1;n<e.length;n++)t[n]=t[n-1]+Q(e[n-1],e[n]);let n=t.at(-1)??0;function r(r,i){if(!e.length)return;let a=rd(r,0,n),o=0,s=e.length-1;for(;s>o+1;){let e=o+s>>1;t[e]<a?o=e:s=e}let c=(a-t[o])/(t[s]-t[o]||1);i.x=Tt.lerp(e[o].x,e[s].x,c),i.z=Tt.lerp(e[o].z,e[s].z,c)}return{length:n,duration:rd(n/2.85,1.65,5.2),sample:r}}var Qp=`#e52942`,$p=`#16c7b1`,em=`#fff8dd`,tm=`#37243d`,nm=`#ffbd91`,rm=`#d5d7e6`;function im(){let e=new X;e.add(new wo(.113,.021,5,14),tm,0,.197,0),e.pole(tm,0,.142,0,.184,.092,.078,6),e.pole(tm,0,-.121,0,.138,.062,.139,6);for(let t of[-.111,.111])e.rod(tm,[t,-.112,0],[1.22*t,.116,0],.019);let t=e.build(),n=new X;return n.pole(`#fff38d`,0,0,0,.105,.208,.139,6),t.add(n.build(!0)),t}function am(e,t){let n=new Tn,r=new Tn;n.scale.setScalar(t?1.02:1.214),n.add(r,fd(.93,.69,.65)),n.visible=!1,e.add(n);let i=t?Qp:`#673685`,a=t?$p:`#d72c49`,o=new X;o.ball(i,0,.381,0,.251,.233,.213),o.pole(i,0,.321,0,t?.244:.295,.23,.204),o.pole(em,0,.211,0,t?.246:.294,.032);for(let e of[.305,.413])o.ball(`#ffcf50`,0,e,.22,.029);o.ball(a,0,.531,0,.264,.095,.218),o.box(a,.152,.444,.193,.117,.241,.088,.027,[0,0,.281]),o.box(em,.176,.364,.2,.123,.042,.087,0,[0,0,.281]);let s=new X,c=t?`#7a3826`:rm;s.ball(c,0,.027,-.058,.293,.274,.261),s.ball(nm,0,-.005,.045,.266,.237,.235);for(let e of[-1,1])s.ball(c,.124*e,.149,.174,.157,.085,.085),s.ball(tm,.098*e,-.009,.268,.026,.036,.019),s.ball(`#ff7463`,.152*e,-.064,.231,.05,.027,.019),s.rod(tm,[0,-.093,.263],[e*.042,-.078,.26],.009),t||s.add(new wo(.079,.014,6,18),tm,.092*e,-.006,.285);t?(s.ball(Qp,0,.189,0,.296,.192,.29),s.pole(em,0,.149,0,.305,.087,.297,18),s.ball(em,.06,.402,-.042,.109)):(s.rod(tm,[-.029,0,.287],[.029,0,.287],.012),s.ball(rm,0,.261,-.154,.164,.16,.156),s.ball(a,0,.208,-.151,.17,.052,.154));let l=s.build();l.position.y=.765,r.add(l,o.build());let u=t?{mesh:im(),halo:ud(0,0,0,`#ffad35`,2.124,.86)}:void 0;u&&r.add(u.mesh,u.halo);let d=[-1,1].map(e=>{let t=new X,n=new X;t.ball(i,0,-.096,0,.09,.161,.081),t.pole(em,0,-.195,0,.083,.053),t.ball(a,0,-.261,0,.081,.104,.083),n.pole(tm,0,.143,0,.084,.164),n.ball(`#4b2937`,0,.069,.045,.101,.076,.138);let o=t.build(),s=n.build();return o.position.set(e*.213,.473,.02),s.position.x=e*.105,r.add(o,s),{s:e,arm:o,foot:s}});function f(e,i,a=0,o=0){let s=i?Math.sin(e*15):0;r.position.y=Math.abs(s)*.036,r.rotation.x=a*(t?.03:.145),r.rotation.z=s*.065,l.rotation.x=-.22+a*(t?-.263:.24),l.rotation.z=-.091*a+Math.cos(e*3.2)*.054;for(let{s:t,arm:r,foot:i}of d)if(i.position.y=Math.max(0,s*t)*.064,i.position.z=s*t*.115,i.rotation.x=s*t*.27,r.rotation.set(-.2+s*t*.53-a*1.35,0,t*(.201+a*.16)),t===1&&u){r.rotation.set(-1.41-.14*a,0,.63-.27*a),u.mesh.position.set(0,-.269,0).applyQuaternion(r.quaternion).add(r.position),u.mesh.position.y-=.24,u.mesh.rotation.x=-.3*s;let e=n.rotation.y;u.halo.position.set(-.49*Math.sin(e),.536,.49*Math.cos(e)).add(u.mesh.position)}else t===1&&o&&(r.rotation.z+=o*(2.02+.429*Math.sin(e*11)))}return{root:n,pose:f}}function om(e,t,n){let r=new Dr,i=[],a=[],o=new fr(new Float32Array(1035),3);for(let e=0;e<=22;e++){let t=e/22;for(let n=0;n<=14;n++){let r=Math.abs(2*n/14-1);if(i.push(1,.921-.61*t,.319-.296*t,Y(1,.73,r)*Y(1,.329,t)),!e||!n)continue;let o=e*15+n;a.push(o-14-2,o-1,o,o-14-2,o,o-14-1)}}r.setAttribute(`position`,o),r.setAttribute(`color`,new hr(i,4)),r.setIndex(a);let s=new ri({vertexColors:!0,transparent:!0,depthWrite:!1}),c=new hi(r,s);c.visible=!1,c.frustumCulled=!1,e.add(c);let l=new K;return e=>{if(c.visible=e>0,c.visible){s.opacity=e*.88;for(let r=0;r<=22;r++){let i=r/22,a=1.456+i*3.17;for(let s=0;s<=14;s++){let c=(2*s/14-1)*(.439+i*.916)*e;l.set(c,0,a).applyMatrix4(t.matrixWorld);let u=a<1.88?t.position.y+.232:(n?.at(l)??.14)+.046;o.setXYZ(r*15+s,l.x,u,l.z)}}o.needsUpdate=!0}}}function sm(e,t,n,r,i){if(!t.hearth)throw Error(`Homecoming needs a house with a waiting window`);let{root:a,hearth:o}=t;a.updateWorldMatrix(!0,!1);let s=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),c=am(e,!0),l=am(e,!1),u=Xp(e),d=om(e,a,i),f=new K,p=new K,m=a.rotation.y<0?-1:1,h,g=0,_=0;function v(e){h=void 0,c.root.visible=l.root.visible=!1,o.open(0),o.show(e?`together`:`waiting`,_===0||s?.matches),d(0),u.reset()}function y(){_=0,v(!1)}function b(e){let t=c.root.position;t.set(e.x-.54,0,e.z-.5),t.y=i?.at(t)??.15,c.root.rotation.y=.55,c.root.visible=!0}function x(e,t){let n=!h&&c.root.visible;y(),t||s?.matches||e.length<2?v(!0):(h=Zp(n?[c.root.position.clone(),...e]:e),_=h.duration+3.27,g=0,c.root.visible=!0,h.sample(0,c.root.position),h.sample(.37,f),c.root.rotation.y=Math.atan2(f.x-c.root.position.x,f.z-c.root.position.z),c.root.position.y=i?.at(c.root.position)??.06)}function S(e){let t=i?.at(e)??.06;p.copy(e).applyMatrix4(C);let n=Y(2.01,1.821,p.z)*Y(.73,.53,Math.abs(p.x));return Tt.lerp(t,a.position.y+.225,n)}let C=a.matrixWorld.clone().invert();function w(e,t,n){let r=t-e.rotation.y;e.rotation.y+=Math.atan2(Math.sin(r),Math.cos(r))*(1-Math.exp(-19*n))}function T(e,t){if(o.animate(s?.matches?0:e),!h){c.root.visible&&(c.root.position.y=i?.at(c.root.position)??.15,c.pose(s?.matches?0:e,!1));return}if(g+=t,s?.matches||g>=_){v(!0);return}let p=g-h.duration,y=c.root.position;if(p>=-.3&&o.show(`empty`),p<0){let n=h.length*g/h.duration;h.sample(n,y),h.sample(n+.354,f),w(c.root,Math.atan2(f.x-y.x,f.z-y.z),t),y.y=Tt.lerp(y.y,S(y),rd(21*t)),c.pose(e,!0);return}let b=Y(.257,.632,p)*Y(3.21,2.82,p);o.open(b),d(b);let x=Y(.019,.431,p),C=Y(.339,.853,p),T=Y(.775,1.16,p)*Y(1.926,1.596,p),E=Y(1.816,2.447,p),D=Y(2.267,2.934,p),O=m*(.454-.108*T);y.set(-O*x*(1-E),0,1.74+x*.482-E*1.266).applyMatrix4(a.matrixWorld),y.y=S(y),c.root.visible=E<1,w(c.root,a.rotation.y+m*Math.PI*(E>0?1:.47),t),c.pose(e,x<1||E>0,T);let k=l.root.position;k.set(O*C*(1-D),0,.954+(C-D)*1.273).applyMatrix4(a.matrixWorld),k.y=S(k),l.root.visible=C>0&&D<1,w(l.root,a.rotation.y-m*Math.PI*(D>0?1:C*.44),t),l.pose(e,C<1||D>0,T,C*Y(1.05,.77,p)),p>=1.036&&p-t<1.036&&(n.chime(0),u.start()),f.lerpVectors(y,k,.5),u.update(f,t),p>=3&&p-t<3&&r.burst(a.localToWorld(f.set(0,0,1.84)),2.64)}return y(),{reset:y,waitAt:b,start:x,animate:T,get active(){return!!h},get duration(){return _}}}function cm(){let e=new Tn,t=new X,n=new X,r=new X,i=`#ed2534`,a=`#ffbd3c`,o=`#008f7d`,s=`#252544`;t.box(i,0,.293,0,.57,.126,1.21,.035),t.box(a,0,.361,0,.56,.045,1.17),t.rod(o,[0,.55,-.13],[0,.55,.534],.223);for(let e of[.026,.435,.535])t.rod(a,[0,.55,e-.018],[0,.55,e+.018],.231);t.rod(s,[0,.55,.553],[0,.55,.584],.182),n.rod(`#fff7ab`,[0,.55,.58],[0,.55,.619],.115),t.pole(s,0,.837,.306,.093,.253,.131),t.pole(i,0,.966,.306,.154,.084),t.pole(a,0,1.012,.306,.148,.031),t.pole(s,0,1.031,.306,.094,.014),t.box(i,0,.643,-.339,.537,.582,.491,.036),t.box(o,0,.959,-.339,.668,.118,.612,.054),t.box(a,0,.897,-.339,.623,.049,.579),n.box(`#ffdc71`,0,.695,-.589,.34,.23,.026,.012);for(let e of[-1,1]){n.box(`#ffdc71`,e*.27,.695,-.339,.027,.23,.295,.013),t.box(a,e*.288,.695,-.339,.021,.257,.036);for(let n of[-.411,0,.411])t.rod(s,[e*.226,.17,n],[e*.318,.17,n],.174),t.rod(i,[e*.316,.17,n],[e*.331,.17,n],.136),r.ball(a,e*.345,.17,n,.03,.046,.046);r.box(`#ffe89a`,e*.339,.17,0,.023,.048,.824)}let c=r.build();e.add(t.build(),n.build(!0),c,ud(0,.57,.68,`#ffb338`,.86,.68));let l=Array.from({length:3},()=>{let t=new X;t.ball(`#fff9ec`,0,0,0,.14),t.ball(`#fff9ec`,.096,.05,0,.09);let n=t.build(!0);return n.material.transparent=!0,n.material.depthWrite=!1,n.visible=!1,e.add(n),n}),u=matchMedia(`(prefers-reduced-motion: reduce)`);function d(e,t){let n=t&&!u.matches;n&&c.position.set(0,.068*Math.cos(e*11),.068*Math.sin(e*11));for(let t=0;t<l.length;t++){let r=l[t];if(r.visible=n,!n)continue;let i=(e*1.29+t/l.length)%1;r.position.set(-.04*Math.sin(i*nd),1.04+i*.78,.306-i*i*.95),r.scale.setScalar(.33+1.26*i),r.material.opacity=.89*(1-i*i)}}return{root:e,animate:d}}var lm=`#ecf7ff`,um=[{sky:[`#1c3559`,`#6d87aa`,`#304d74`,`#0e203c`],forest:[`#48678b`,`#375479`,`#2b466e`,`#21395b`,`#182c4d`],needles:[`#07514d`,`#076053`,`#126550`,`#12785a`,`#247957`],bulbs:[`#ff3455`,`#ffe696`,`#6ae1ff`,`#fc8047`,`#fff6bd`,`#fff6bd`],ornaments:[`#ff304d`,`#ffbf26`,`#de1644`,`#19c5da`,`#fff3b1`],strand:[`#ffe996`,`#ff4451`,`#ffeabb`,`#63edce`,`#ffc84b`]},{sky:[`#302957`,`#b08bab`,`#5a4d85`,`#231d43`],forest:[`#78638f`,`#594c7d`,`#463e6d`,`#342f59`,`#242346`],needles:[`#133e50`,`#135668`,`#10646c`,`#127581`,`#348583`],bulbs:[`#ff88bb`,`#ffd264`,`#fe7c63`,`#fff0aa`,`#ffacc3`],ornaments:[`#e05086`,`#ffae20`,`#d93445`,`#ff7a61`,`#fdf2d1`],strand:[`#fff0af`,`#ff7770`,`#ff97cf`,`#ffbd3c`,`#fff9ca`]},{sky:[`#122d4e`,`#659caa`,`#255876`,`#0b243c`],forest:[`#437b8a`,`#326379`,`#224f69`,`#153c57`,`#112e48`],needles:[`#0f4643`,`#0d564a`,`#176445`,`#267448`,`#398256`],bulbs:[`#68fff0`,`#ffed89`,`#a8d1ff`,`#fffacc`,`#ffc559`],ornaments:[`#158bb7`,`#f7be1b`,`#17c6b6`,`#e6533e`,`#ffedcb`],strand:[`#8adaff`,`#ffebb4`,`#6dffd3`,`#ffc957`,`#ffffdc`]},{sky:[`#1f2c51`,`#948cbd`,`#4b557a`,`#1d243f`],forest:[`#676e9a`,`#4e588b`,`#384577`,`#293761`,`#1c284b`],needles:[`#13435b`,`#105368`,`#0c6366`,`#197373`,`#388a7b`],bulbs:[`#ff486a`,`#83d7ff`,`#fff7b4`,`#ff8bbc`,`#e5c4ff`],ornaments:[`#f54369`,`#75cbde`,`#f3a927`,`#ba5ec7`,`#fff5cb`],strand:[`#fed997`,`#ff5a9b`,`#fff0dc`,`#90deff`,`#e3b2ff`]}];function dm(e){return um[(e.number-1)%um.length]}function fm(e,t,n,r,i){let a=r?i?[[.5,.43],[.78,.26],[.84,.22],[.85,.16],[.8,.14],[.6,.14]]:[[.02,1],[.14,.91],[.54,.48],[.94,.21],[1,.155],[.975,.08],[.9,.05],[.45,.17]]:[[.02,1],[.3,.72],[.64,.36],[.96,.14],[1,.075],[.98,.02],[.84,-.015],[.28,.08]],o=[],s=[],c=i?64:32;for(let r=0;r<a.length;r++){let[l,u]=a[r];for(let a=0;a<c;a++){let d=a*nd/c,f=Math.cos((i?10:7)*d+n)*.7+Math.sin(4*d+n)*.3,p=l*e*(1+.064*f);if(o.push(p*Math.sin(d),t*(u-f*l*l*.102),p*Math.cos(d)),r){let e=r*c+a,t=r*c+(a+1)%c;s.push(e-c,e,t,t,t-c,e-c)}}}let l=new Dr;return l.setAttribute(`position`,new hr(o,3)),l.setIndex(s),l.computeVertexNormals(),l}function pm(e,t){let n=new X;n.pole(`#633e36`,0,.18,0,.052,.37);for(let r=0;r<3;r++){let i=.337-.071*r,a=.15+.202*r;n.add(fm(i,.42,t+r*1.72,!1,!1),e,0,a,0),n.add(fm(i*.965,.42,t+r*1.72,!0,!1),lm,0,a+.045,0)}return n.ball(lm,0,1.006,0,.026,.04,.026),n.build()}function mm(e,t){let n=new Tn,r=new X,i=new X,a=Array.from({length:5},()=>({bulbs:new X,halos:[]}));n.position.set(e.tree.x,.1,e.tree.z);let{needles:o,bulbs:s,ornaments:c}=dm(e),l=e.seed?t()*nd:0;r.pole(`#7c4728`,0,.56,0,.26,1.08);for(let e=0;e<5;e++){let{bulbs:t,halos:n}=a[e],u=2.05-.33*e,d=1.96-e*.096,f=.55+e*.795,p=1.7*e+l;r.add(fm(u,d,p,!1,!0),o[e],0,f,0),r.add(fm(u,d,p,!0,!0),lm,0,f+.034,0);let m=40-6*e,h;for(let a=0;a<=m;a++){let o=a*nd/m,l=Math.sin(o),d=Math.cos(o),g=Math.cos(10*o+p)*.7+Math.sin(4*o+p)*.3,_=u*(1.015+.05*g),v=[_*l,f+.18+.103*Math.sin(5*o+e*2)-.14*g,_*d];if(h&&r.rod(`#ffc659`,h,v,.021),h=v,a===m)continue;let y=s[(a+e*3)%s.length];if(t.ball(y,...v,.079),d>-.12&&a%3==0&&n.push(ud(v[0],v[1]+.08,v[2]+.09,y,1.12,.58)),a%3==0){r.rod(`#deb154`,v,[v[0],v[1]-.11,v[2]],.012);let n=.137-e*.008;i.ball(c[(e+a)%c.length],v[0],v[1]-.19,v[2],n),t.ball(`#fff4ce`,v[0]-.035,v[1]-.19+n*.78,v[2]+n*.54,n*.28)}}}let u=a.map(({bulbs:e,halos:t})=>{let r=e.build(!0);return n.add(r,...t),{strand:r,halos:t}}),d=new X;d.star(`#ffed96`,0,5.55,0,.56),r.star(`#ff992e`,0,5.48,-.06,.665);let f=ud(0,5.85,.21,`#ffaf31`,4.5,.8),p=d.build(!0);n.add(f,r.build(),p,i.build());function m(e,t=e){u.forEach(({strand:t,halos:n},r)=>{let i=r*.13,a=Y(i,i+.19,e),o=a*(1-Y(i+.19,i+.43,e));t.material.color.setScalar(.13+1.12*a+.8*o);for(let e of n)e.visible=a>0,e.material.opacity=a*.59+o*.3,e.scale.setScalar(1.12+.75*o)});let n=Y(.62,.82,t),r=n*(1-Y(.82,1,t));p.material.color.setScalar(.36+.64*n),f.visible=n>0,f.scale.setScalar(4.5+2.2*r)}let h=new X;for(let e=0;e<8;e++){let n=nd*(e+.4)/8,r=1.5*Math.sin(n),i=1.46*Math.cos(n),a=.35+t()*.27,o=[`#ec2f42`,`#288b8d`,`#cc384d`,`#fda545`][e%4],s=[`#ffdd6b`,`#ffefbc`,`#ffce46`,`#e33844`][e%4];h.box(o,r,a*.52,i,a,a,a,.045),h.box(s,r,a*.52,i,a*1.02,a*1.04,a*.17),h.box(s,r,a*.52,i,a*.17,a*1.04,a*1.02),h.ball(s,r,a*1.08,i,.145,.06,.085)}return n.add(h.build()),{root:n,halo:f,setLight:m}}var hm=`#f1faff`,gm=`#e83142`,_m=`#ffc04e`,vm=`#107963`,ym=`#87432d`,bm=[-1,1];function xm(e,t,n,r){let{level:i}=t,a={scene:e,level:i,story:i.story,audio:n,effects:r},o={baker:Am,postman:wm,keeper:Tm,musician:Om,skater:km}[i.hero](a),s=matchMedia(`(prefers-reduced-motion: reduce)`),c=-1,l=0,u=0;return{refresh(e,t){let n=t||s.matches,r=c!==e.stage||t;c=e.stage,r&&(l=n?120:0),o.refresh?.(e,r,n),r&&o.draw(c,l,u,0)},animate(e,t){u=s.matches?0:e,s.matches&&(l=120,t=0),l+=t,o.draw(c,l,u,t)}}}function Sm(){let e=new X;for(let t of bm){let n=t*.296;e.box(`#932843`,n,.057,0,.08,.098,1.17,.036),e.rod(_m,[n,.055,.52],[n,.185,.71],.047),e.rod(_m,[n,.185,.71],[n,.25,.65],.047);for(let t of[-.32,.32])e.pole(ym,n,.15,t,.047,.19)}e.rod(gm,[-.3,.25,.65],[.3,.25,.65],.043);for(let t=-2;t<=2;t++)e.box(`#c16333`,0,.222,t*.212,.8,.08,.19,.023);let t=e.build();return t.add(fd(1.48,1.94,.68)),t}function Cm(e,t){let n=new X;n.ball(hm,0,.116,0,.68,.299,.54),n.ball(`#e7f6ff`,.32,.115,.122,.38,.21,.36);let r=n.build();return r.position.set(t.x,.097,t.z),e.add(r),r}function wm({scene:e,story:t,audio:n,effects:r}){let i=t.second[0],a=Cm(e,i),o=Sm(),s=new X,c=new X;s.box(`#95233c`,0,.28,0,.73,.077,.68);for(let e of bm)s.box(gm,e*.342,.521,0,.067,.49,.68),s.box(gm,0,.521,e*.31,.691,.49,.065),s.box(_m,0,.521,e*.332,.119,.49,.036),s.box(_m,e*.369,.521,0,.042,.49,.119),c.ball(`#ee2037`,e*.139,.172,-.34,.165,.129,.11);c.box(`#ff4650`,0,0,-.34,.821,.168,.773,.04),c.box(_m,0,.008,-.34,.838,.179,.119),c.box(_m,0,.008,-.34,.119,.182,.789),s.rod(`#fff0bc`,[0,.867,.406],[.193,.696,.431],.017),s.box(`#fff3cd`,.193,.56,.431,.317,.342,.029,.013),s.box(ym,.193,.554,.45,.246,.246,.016);for(let e of[.143,.243])for(let t of[.505,.603])s.box(`#ffcf50`,e,t,.464,.081,.082,.017);let l=c.build();l.position.set(0,.815,.34);let u=ud(0,.89,0,`#ffb829`,2.8,0);o.add(s.build(),l,u);let d=cm(),f=new hi(new Ji(.032,.032,1),new Ro({color:ym})),p=new K,m=new K;e.add(o,d.root,f);let h=Zp([]),g={...i},_={...i};function v(e,t,n=!1){h.sample(t,e.position),h.sample(t-.41,g),h.sample(t+.41,_),e.rotation.y=Math.atan2(_.x-g.x,_.z-g.z)+(n?Math.PI:0)}return{refresh(e,t){t&&e.stage===3&&(h=Zp(e.homePath))},draw(e,t,s,c){let g=e<2?0:e===2?Y(0,.4,t):1;if(a.visible=e>0&&g<1,a.scale.y=1-g,o.visible=e>0,o.position.set(i.x,.067,i.z),o.scale.setScalar(.39+.61*g),o.rotation.y=-.48,l.rotation.x=0,u.material.opacity=0,d.root.visible=!1,f.visible=!1,e<3)return;let _=h.length*rd(t/h.duration),y=1.07+.77*Y(h.length-1.59,h.length,_),b=Math.max(0,_-y);v(o,b),_>.7&&t<h.duration&&(f.visible=!0,h.sample(_,p),p.y=.327,m.set(0,.25,.65).applyQuaternion(o.quaternion).add(o.position),f.position.lerpVectors(p,m,.5),f.scale.z=p.distanceTo(m),f.lookAt(p));let x=t-h.duration-1.65;if(l.rotation.x=2.37*Y(0,.45,x),u.material.opacity=Y(0,.32,x)*(1-Y(.56,1.37,x)),x<=.28)return;x-c<=.28&&(r.burst(o.position,.87),n.chime(0));let S=Y(.28,1.08,x),C=Math.max(0,x-1.08),w=Math.max(0,b-1.15*S-1.87*C);d.root.visible=!0,v(d.root,w,!0),d.root.position.y=.069+.71*(1-S)+.69*Math.sin(Math.PI*S),d.root.scale.setScalar(.86*Y(.28,.84,x)),d.animate(s,w>0)}}}function Tm({scene:e,level:t}){let n=new Tn,r=-3.4;n.position.set(bd(r),0,r);let i=new X,a=new X,o=dm(t).strand,s=new Di(new Co(.091,8,6),new ri,21),c=[];for(let e of bm){let t=e*xd;i.pole(`#263d58`,t,1.35,0,.098,2.56,.065);for(let e of[.34,2.48,2.67])i.pole(_m,t,e,0,.119,.082);i.ball(hm,t,2.74,0,.151,.114,.151)}let l,u=Array.from({length:21},(e,t)=>{let r=xd*(t/10-1),u=2.51-.665*Math.sin(Math.PI*t/20),d=[r,u,0];l&&i.rod(`#263c4f`,l,d,.026),l=d;let f=o[t%o.length];if(s.setMatrixAt(t,new Xt().makeScale(1,1.26,1).setPosition(r,u-.065,0)),t%4==2){let e=ud(r,u,.13,f,1.62,0),i=ud(r,.118,.66,f,1,0);i.scale.set(.69,1.69,1),c.push({halo:e,reflection:i,i:t}),n.add(e,i)}return(t===10||t===4||t===16)&&(i.rod(_m,d,[r,u-.39,0],.017),a.star(`#fff4ab`,r,u-.471,0,t===10?.321:.228)),new q(f)}),d=a.build(!0),f=new q;return n.add(i.build(),s,d),e.add(n),{draw(e,t,r){if(n.visible=e===3,!n.visible)return;let i=e=>Y(0,.29,t-.105*Math.min(e,20-e));d.material.color.setScalar(.17+.92*i(10)),u.forEach((e,t)=>s.setColorAt(t,f.copy(e).multiplyScalar(.08+1.2*i(t)))),s.instanceColor.needsUpdate=!0;for(let{halo:e,reflection:t,i:n}of c)e.material.opacity=i(n)*(.74+.15*Math.sin(r*2.36+n)),t.material.opacity=e.material.opacity*.66}}}function Em(){let e=new X;e.pole(gm,0,.297,0,.435,.47,.435,24),e.pole(`#fff4ca`,0,.559,0,.431,.046,.431,24);for(let t of[.087,.522])e.pole(_m,0,t,0,.467,.083,.467,24);let t=e=>[.458*Math.cos(e*nd/16),e%2?.497:.114,.458*Math.sin(e*nd/16)];for(let n=0;n<16;n++)e.rod(`#fff4bc`,t(n),t(n+1),.027);let n=e.build(),r=bm.map(e=>{let t=new X;t.rod(ym,[e*.125,0,.144],[-e*.18,0,-.29],.037),t.ball(_m,-e*.18,0,-.29,.065);let r=t.build();return r.position.set(e*.3,.662,.226),n.add(r),r});return{root:n,play(e){r.forEach((t,n)=>t.rotation.x=.38+Math.sin(e+n*Math.PI)*.39)}}}function Dm(){let e=new X;e.pole(`#ffb537`,0,-.36,0,.411,.56,.219,18),e.pole(`#ffdf72`,0,-.613,0,.483,.142,.376,18),e.pole(`#cf7331`,0,-.692,0,.457,.044,.477,18),e.ball(_m,0,-.75,0,.111),e.add(new wo(.134,.042,6,14),_m,0,.061,0);for(let t of bm)e.ball(gm,t*.158,-.042,.187,.169,.108,.082),e.rod(gm,[0,-.043,.202],[t*.135,-.292,.339],.045,.07);e.ball(vm,0,-.032,.24,.094);let t=new Tn,n=e.build();return t.add(n),n.position.y=.875,{root:t,play(e){n.rotation.z=Math.sin(e*.5)*.453}}}function Om({scene:e,story:t,level:n,effects:r,audio:i}){let a=[Em(),Dm()].map((n,r)=>{let{root:i}=n,a=t.second[r],o=Cm(e,a),s=new X,c=r?`#ffe76b`:`#ff6988`;for(let e of[-.133,.133])s.ball(c,e,0,0,.098,.075,.045),s.rod(c,[e+.068,0,0],[e+.068,.32,0],.026);s.rod(c,[-.065,.32,0],[.201,.32,0],.054);let l=s.build(!0);return l.rotation.set(-.57,0,-.12),e.add(i,l),{...n,start:a,mound:o,note:l,found:!1,reveal:0}});return{refresh({visits:e,stage:t},n,i){a.forEach((a,o)=>{let s=t>0&&!!e[o].length;(i||!s)&&(a.reveal=Number(s)),s&&!a.found&&!i&&!n&&r.burst(a.start,.64),a.found=s})},draw(e,t,r,o){e===3&&t>=2.45&&t-o<2.45&&i.chime(5),a.forEach((i,a)=>{let{root:s,start:c,mound:l,note:u,found:d}=i,f=bm[a];d&&(i.reveal=Math.min(1,i.reveal+o*2.7));let p=Y(0,1,i.reveal);l.visible=!d&&e>0,s.visible=e>0,s.scale.setScalar(.34+.66*p);let m=e===3?Y(a*.33,1.53+a*.33,t):0;s.position.set(Tt.lerp(c.x,n.bench.x+f*1.38,m),.104+2.76*Math.sin(Math.PI*m)+.15*m,Tt.lerp(c.z,n.bench.z+1.21,m)),s.rotation.z=-f*.41*Math.sin(Math.PI*m),i.play(m===1?r*nd/.64:0),u.visible=m===1;let h=(.25+.71*r+a*.44)%1;u.position.copy(s.position),u.position.x+=f*.41*h,u.position.y+=1.13+h*1.52,u.scale.setScalar(Math.sin(Math.PI*h))})}}}function km({scene:e,level:t}){let{pond:n}=t,r={value:0},i={value:0},a=new Po({transparent:!0,depthWrite:!1,uniforms:{reach:r,clock:i},vertexShader:`
      varying vec2 ice;
      void main() {
        ice = 2. * uv - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`
      varying vec2 ice;
      uniform float reach, clock;
      float line(vec2 p, vec2 a, vec2 b) {
        vec2 v = b - a;
        return length(p - a - v * clamp(dot(p - a, v) / dot(v, v), 0., 1.));
      }
      void main() {
        float r = length(ice);
        float a = mod(atan(ice.y, ice.x) + 0.523599, 1.047198) - 0.523599;
        vec2 p = vec2(cos(a), abs(sin(a))) * r;
        float d = line(p, vec2(0.), vec2(.8, 0.));
        d = min(d, line(p, vec2(.20, 0.), vec2(.30, .1732)));
        d = min(d, line(p, vec2(.48, 0.), vec2(.64, .16)));
        d = min(d, line(p, vec2(.64, 0.), vec2(.73, .09)));
        d = min(d, length(p - vec2(.81, 0.)) - .024);
        d = min(d, length(p - vec2(.56, .3233)) - .017);
        float reveal = smoothstep(r - .04, r + .09, reach);
        float shine = .5 + .5 * cos(15. * r - clock * 2.3);
        float core = 1. - smoothstep(.005, .012 + fwidth(r), d);
        float halo = exp(-24. * max(d, 0.));
        float edge = exp(-20. * abs(reach - r));
        vec3 iceLight = mix(vec3(.20, .94, 1.), vec3(1., .98, .76), .83 * core + .16 * shine);
        gl_FragColor = vec4(iceLight, reveal * clamp(.57 * core + (.32 + .3 * shine + edge) * halo, 0., 1.));
        #include <colorspace_fragment>
      }`}),o=new hi(new yo(n.rx*2,n.rz*2),a);return o.rotation.x=-Math.PI/2,o.position.set(n.x,.121,n.z),e.add(o),{draw(e,t,n){o.visible=e===3,r.value=Y(0,2.55,t),i.value=n}}}function Am({scene:e,level:t,story:n,audio:r,effects:i}){let a=n.final[0],o=new Tn;o.position.set(a.x,0,a.z+.83);let s=new X,c=new X,l=bm.map(e=>{let t=e*.934;s.box(ym,t,.76,0,.24,1.23,.24,.025),s.box(vm,t,1.29,0,.37,.12,.37,.035),c.pole(`#fff0ad`,t,1.533,0,.15,.375,.182,6),s.pole(vm,t,1.776,0,.26,.17,.098,6),s.pole(hm,t,1.84,0,.236,.146,.075,6),s.ball(_m,t,1.94,0,.067);for(let e of bm)s.ball(gm,t+e*.128,1.18,.161,.128,.094,.075);s.ball(_m,t,1.19,.213,.082);let n=new X;for(let t=0;t<4;t++){let r=-e*(.114+.201*t),i=.82-.065*t;n.box(`#b76540`,r,.3+i/2,0,.176,i,.1,.022),n.ball(hm,r,.31+i,0,.106,.066,.083)}for(let t of[.42,.754])n.box(ym,-e*.409,t,.054,.81,.075,.068);let r=n.build();r.position.x=t-e*.11;let i=ud(t,1.675,.18,`#ffab3d`,2.45,.78);return o.add(r,i),{leaf:r,halo:i,s:e}}),u=c.build(!0);o.add(s.build(),u);let d=Sm(),f=new X;for(let e of bm){let t=e*.237;f.box(e>0?gm:vm,0,.467,t,.56,.42,.447,.04),f.box(_m,0,.469,t,.099,.439,.462),f.box(_m,0,.469,t,.577,.437,.094);for(let e of bm)f.ball(`#fff4ab`,.103*e,.722,t,.11,.067,.072)}d.add(f.build()),d.position.set(a.x+1.37,.151,a.z-.29),d.rotation.y=-1.02;let p=new X;p.star(`#ffae21`,0,0,0,.456),p.star(`#fff4a8`,0,.062,.089,.37);let m=p.build(!0);m.add(ud(0,.15,.17,`#ffb536`,2.4,.67));let h=new Di(new vo(1),new ri,44);h.frustumCulled=!1;let g=new Xt,_=new K,v=new K(t.tree.x,5.65,t.tree.z);function y(e,t){let n=Math.sin(Math.PI*e);t.lerpVectors(d.position,v,e),t.y+=1.17*(1-e)+2.42*n,t.x+=1.85*n}for(let e=0;e<h.count;e++)h.setColorAt(e,new q(e%3?`#ffb527`:`#fff8be`));return e.add(o,d,m,h),{draw(e,n,a,o){let s=e<2?0:e===2?Y(0,.78,n):1;for(let{leaf:e,halo:t,s:n}of l)e.rotation.y=1.37*s*n,t.material.opacity=s*(.77+.08*Math.sin(a*2.3));u.material.color.setScalar(.09+s),d.visible=e>=2;let c=e===3?n:0;if(m.visible=e>=2&&c<1.9,h.visible=c>0&&c<2.54,m.visible&&(y(Y(0,1.9,c),m.position),m.position.y+=.064*Math.sin(a*3),m.rotation.z=Math.sin(c*3.3)*.41,m.scale.setScalar(s*(.87+Y(0,1.9,c)*.46))),h.visible){for(let e=0;e<h.count;e++){let t=e/h.count,n=c-.64*t;y(Y(0,1.9,n),_),_.x+=Math.cos(e*16)*t*.48,_.y+=(Math.sin(e*11)-.6)*t*.39;let r=n<=0||n>=1.9?0:(1-t)*(.068+.04*Math.sin(a*8+e));h.setMatrixAt(e,g.makeScale(r,r*1.7,r).setPosition(_))}h.instanceMatrix.needsUpdate=!0}c>=1.9&&c-o<1.9&&(i.burst(t.tree,5.65),r.chime(6))}}}var jm=[`cat`,`rabbit`,`gift`,`feeder`,`lantern`,`train`,`ornament`];function Mm(e){let t=new Uint8Array(Gd),n=new Int32Array(Gd),r=[1,-1,289,-289];n[0]=Yd(e.level.plaza),t[n[0]]=1;let i=1;for(let a=0;a<i;a++)for(let o of r){let r=n[a]+o;t[r]||e.solid[r]||(t[r]=1,n[i++]=r)}return t}function Nm(e){let{level:t}=e,{plaza:n,tree:r,bench:i,houses:a,lamps:o,pines:s,men:c}=t,l=a.map(vd),u=yd(t),{story:d}=t,f=[...l,...u,...Cd(t),...d?.final??[]],p=Mm(e),m=[],h=t.seed^163504971,g=()=>(h=Math.imul(h,1664525)+1013904223>>>0)/4294967296,_=2+Math.floor(g()*3),v=jm.filter(e=>!(d&&t.hero===`postman`&&e===`train`));for(let e=v.length-1;e>0;e--){let t=Math.floor(g()*(e+1));[v[e],v[t]]=[v[t],v[e]]}let y=[[`cat`,`ornament`,`train`],[`feeder`,`rabbit`,`gift`],[`lantern`,`train`,`cat`,`feeder`]][t.number-1]??v.slice(0,_),b=[{x:-5.25,z:-.5},{x:2.75,z:1.125},{x:-4.5,z:3.375}],x=e=>{let t=Yd(e);if(!p[t]||Q(e,n)<2.52||Q(e,r)<2.45)return!1;for(let e of[-4,0,4])for(let n of[-4,0,4])if(!p[t+e*289+n])return!1;if(f.some(t=>Q(e,t)<1.52)||Q(e,i)<1.81||c.some(t=>Q(e,t)<1.42)||m.some(t=>Q(e,t)<3.15))return!1;let l=(t,n,r,i)=>Math.abs(e.x-t)<r&&e.z<n&&e.z>n-i;return a.some(e=>l(e.x,e.z,2.28,5.45))||l(r.x,r.z,2.2,6.2)||s.some(([e,t,n])=>l(e,t,n*.34+.43,n+.53))?!1:o.every(t=>Q(e,t)>1.21&&!l(t.x,t.z,.7,2.64))};for(let[e,n]of y.entries()){let r=t.number===1?b[e]:e===0?{x:(l[0].x+u[0].x)/2,z:(l[0].z+u[0].z)/2}:{x:(g()-.5)*1.52*t.rx,z:(g()-.42)*1.28*t.rz},i,a=1/0;if(t.number===1&&x(r))i=r;else for(let e=-t.rz;e<=t.rz;e+=.625)for(let n=-t.rx;n<=t.rx;n+=.625){let t=Xd(Yd({x:n,z:e})),o=Q(t,r);o>=a||!x(t)||(i=t,a=o)}i&&m.push({...i,kind:n})}return m}function Pm(e,t){return t.map(t=>e.depth[Yd(t)]<Kd)}function Fm(e,t,n,r){let i=-1,a=1/0,{lamps:o,plaza:s,men:c}=e.level;return o.forEach((o,l)=>{if(n[l])for(let n of[-.8,.8]){let l={x:o.x+n,z:o.z+.54},u=e.near(l,.51,!0);if(u<0)continue;let d=Xd(u);if(Q(d,o)<.63||Q(d,s)<1.75||r.some(e=>Q(d,e)<.91)||c.some(e=>Q(d,e)<1.24))continue;let f=Q(t,d)+2*Q(d,l);f<a&&(a=f,i=u)}}),i}var Im=`#fff4d8`,Lm=`#291e39`,Rm=`#ffbd28`,zm=`#ee2344`,Bm=[-1,1];function Vm(e){let t=new X;t.ball(`#e8f4ff`,0,0,0,.53,.294,.414),t.ball(`#f4fbff`,-.084,.105,-.041,.35,.226,.3),t.ball(`#d4e8ff`,.33,.048,.152,.283,.156,.207),t.ball(`#e1efff`,-.33,.024,.154,.26,.165,.18),e===`cat`?(t.rod(`#e67a27`,[-.29,.15,0],[-.45,.435,-.024],.084),t.ball(Im,-.45,.435,-.024,.086)):e===`gift`||e===`ornament`?(t.add(new wo(.116,.035,6,14),Rm,.095,.34,0,void 0,[-.52,.2,.134]),t.ball(zm,.027,.244,.089,.138,.12,.108)):e===`train`&&(t.pole(Lm,.157,.299,.015,.076,.204,.119),t.pole(zm,.157,.411,.015,.134,.049),t.ball(`#f7fcff`,.153,.441,.046,.132,.043,.12));let n=t.build(),r=fd(1.69,1.24,.53);return r.position.y=.02,n.add(r),n}function Hm(e){let t=new Tn,n=e?`#bcb1c1`:`#f68727`,r=e?zm:`#00b2aa`,i=new X,a=new X,o=new X,s=new X;i.ball(n,0,.328,-.135,.312,.319,.379),i.ball(Im,0,.318,.112,.207,.253,.156),i.ball(r,0,.524,.088,.347,.116,.293),i.box(r,-.231,.403,.235,.139,.322,.096,.024,[0,0,-.365]),i.ball(Rm,0,.484,.373,.071),a.ball(n,0,0,0,.387,.342,.316);for(let t of Bm)if(i.ball(Im,.141*t,.104,.196,.107,.114,.15),i.ball(n,.216*t,.135,-.189,.137,.133,.192),a.ball(Im,.074*t,-.098,.274,.122,.101,.077),s.ball(Lm,.165*t,0,.287,.054,.068,.039),s.ball(`#fffdfa`,.165*t-.012,.02,.317,.017),e)a.rod(n,[.124*t,.175,0],[.251*t,.733,-.041],.093,.113),a.ball(n,.251*t,.733,-.041,.115),a.rod(`#ff91a9`,[.16*t,.325,.077],[.246*t,.718,.052],.043,.061);else{a.rod(n,[.205*t,.146,0],[.311*t,.476,0],.167,.023),a.rod(`#fb9186`,[.228*t,.209,.118],[.3*t,.422,.038],.086,.012),a.ball(`#a94b22`,.112*t,.218,.195,.036,.103,.043);for(let e of[-.12,-.074])a.rod(`#663639`,[.16*t,e,.293],[.422*t,e+1.44*(e+.098),.337],.013,.007)}a.ball(`#84384a`,0,-.059,.344,.051,.035,.042),e?o.ball(Im,0,.086,0,.159):(o.rod(n,[0,0,0],[.236,.29,-.088],.105,.084),o.rod(`#9d4426`,[.236,.285,-.088],[.246,.389,-.094],.084),o.rod(n,[.246,.389,-.094],[.19,.558,-.089],.084,.09),o.ball(Im,.19,.561,-.089,.093));let c=a.build(),l=s.build(),u=o.build();l.position.y=.021,c.add(l),c.position.set(0,.809,.135),u.position.set(e?0:.143,.31,-.426);let d=i.build();return t.add(d,c,u),{root:t,pose(t,n,r,i,a=0){let o=Math.sin(n*34)*Y(.5,.7,n)*(1-Y(.7,1.19,n)),s=Math.sin(t*2.45);c.rotation.set(-.36-.054*Math.cos(t*3.2)-(i?.24:0)-.12*a,.24*Math.sin(t*1.75)*(1-a)+.39*o+.31*a,.135*Math.sin(t*2.4)*(1-a)+(i?.17:0)-.28*a);let f=(.809+.024*Math.sin(t*(r?13:3.2)))*(1-a)+(.428+.009*s)*a;c.position.set(-.15*a,f,.135+.046*a),l.scale.y=Math.abs(t%4.12-2.1)<.093?.09:1-.84*Y(.18,.76,a);let p=-.39+.49*Math.cos(t*(r?7:3.1));e?u.rotation.z=p:(d.scale.set(1+.28*a,1-(.31-.026*s)*a,1),u.position.y=.31-.205*a,u.rotation.set(1.63*a,-.15*a,p*(1-a),`YXZ`),u.scale.y=1+.35*a)}}}function Um(){let e=new Tn,t=new X;t.pole(`#955333`,0,.51,0,.098,1),t.box(`#c77739`,0,.907,0,1.162,.107,.71,.044),t.box(`#ffe195`,0,.969,0,1,.037,.58);for(let e of Bm){t.pole(`#77422c`,.37*e,1.204,-.19,.043,.568),t.rod(`#a56436`,[0,.591,0],[.414*e,.87,0],.048);for(let n of[!1,!0])t.box(n?`#f0f8ff`:zm,.293*e,n?1.588:1.513,-.117,.693,n?.076:.112,.657,.036,[0,0,-e*.433])}e.add(t.build());let n=Bm.map(t=>{let n=new X;n.ball(`#f6333c`,0,.176,0,.167,.182,.211),n.ball(Lm,0,.302,.086,.143,.122,.139),n.rod(`#ffb842`,[0,.263,.189],[0,.258,.307],.056,.007),n.box(`#313554`,0,.197,-.207,.15,.059,.259,.023,[.42,0,0]);for(let e of Bm)n.ball(`#3d4463`,e*.127,.22,-.09,.07,.119,.179),n.ball(Im,e*.16,.247,-.116,.044,.025,.092),n.ball(Im,e*.083,.319,.199,.019);let r=n.build();return r.rotation.y=-.87*t,e.add(r),r});return{root:e,pose(e,t,r,i){for(let[r,a]of n.entries()){let n=Bm[r],o=1-Y(.48+r*.28,1.4+r*.31,t),s=Math.max(0,Math.sin(e*2.2+r*1.65))**14,c=i?.5+.14*Math.sin(e*8+r):.12*s;a.position.set(n*(.353+o*2.64),.991+c+o*1.87,.342-o),a.rotation.x=c>.07?-.163:.59*Math.max(0,Math.cos(e*4.6+r*1.81))**4,a.rotation.z=o*Math.sin(e*28)*.42}}}}function Wm(){let e=new Tn,t=new X,n=new X,r=new X;t.box(`#8131b0`,0,.306,0,.838,.6,.746,.066),t.box(Rm,0,.304,0,.857,.597,.131),t.box(Rm,0,.304,0,.142,.598,.765),n.box(`#ab46d7`,0,0,0,.926,.165,.838,.049),n.box(Rm,0,0,0,.941,.183,.146),n.box(Rm,0,0,0,.157,.185,.847);for(let e of Bm)n.add(new wo(.126,.043,8,18),Rm,e*.142,.188,0,[1.32,.68,1],[-.5,0,e*.43]);n.ball(`#ffec7e`,0,.168,0,.083),r.star(`#fff4ab`,0,0,0,.22);let i=n.build(),a=r.build(!0);return a.add(ud(0,0,0,`#ffb727`,1.54,.86)),e.add(t.build(),i,a),{root:e,pose(e,t){let n=Y(.57,.86,t)*(1-Y(1.68,2.19,t));i.position.set(0,.628+n*.476,-.422*n),i.rotation.x=-1.08*n,a.position.set(0,.635+n*.68,.255),a.scale.setScalar(n),a.rotation.y=.54*Math.sin(e*7),a.visible=n>0}}}function Gm(){let e=new Tn,t=new X,n=new X,r=`#8d4a2d`;t.pole(Lm,0,.08,0,.389,.136,.34,8),t.pole(Rm,0,.183,0,.35,.075,.326,8);for(let e of Bm)t.rod(r,[e*.273,.17,.098],[e*.343,.989,.095],.049);n.pole(`#ffbd24`,0,.538,0,.22,.669,.25,8),n.ball(`#fffacc`,0,.534,.158,.149,.274,.124),t.pole(Lm,0,.895,0,.394,.102,.404,8),t.pole(r,0,1.019,0,.382,.172,.155,8),t.pole(Rm,0,1.116,0,.16,.053),t.add(new wo(.156,.036,7,20),Lm,0,1.265,0);let i=n.build(!0),a=ud(0,.678,.311,`#ff9b0c`,2.28,.9),o=ud(0,.187,-.081,`#ff8b18`,2.74,.71);return e.add(t.build(),i,a,o),{root:e,pose(e,t){let n=Y(.31,.83,t)*(.932+.068*Math.sin(e*7.1));i.material.color.setScalar(.15+n),a.material.opacity=n,o.material.opacity=n*.72}}}function Km(){let e=new Tn,t=new X,n=new X;t.add(new Co(.403,22,14),`#f61653`,0,.41,0);for(let e of Bm)t.add(new wo(.325,.021,7,24),Rm,0,.41+e*.24,0,void 0,[Math.PI/2,0,0]);t.pole(Rm,0,.824,0,.131,.113,.128),t.add(new wo(.092,.021,7,16),Rm,0,.943,0),n.star(`#ffeb84`,0,.581,.363,.165),n.ball(`#fff9ec`,-.162,.69,.25,.054);let r=ud(0,.476,0,`#ffae28`,2.48,.88);return e.add(t.build(),n.build(!0),r),{root:e,pose(e,t){r.material.opacity=.43+.31*(1-Y(1.55,2.37,t))+.11*Math.sin(e*3.5)}}}function qm(e){switch(e){case`cat`:return Hm(!1);case`rabbit`:return Hm(!0);case`gift`:return Wm();case`feeder`:return Um();case`lantern`:return Gm();case`ornament`:return Km();case`train`:{let e=cm();return{root:e.root,pose:(t,n,r)=>e.animate(t,r||n<1.42)}}}}function Jm(e,t,n,r,i,a){let o=matchMedia(`(prefers-reduced-motion: reduce)`),{tree:s,bench:c}=t.level,l=!1,u=n.map(t=>{let n=Vm(t.kind);n.position.set(t.x,a.at(t),t.z);let r=qm(t.kind),{root:i}=r;i.visible=!1,i.name=`secret-`+t.kind;let o=fd(1.47,1.16,.73);return o.visible=!1,e.add(n,i,o),{site:t,model:r,root:i,mound:n,shade:o,trail:Array.from({length:t.kind===`ornament`?7:0},(t,n)=>{let r=ud(0,0,0,n%2?`#ffb52e`:`#fffbb0`,.96-n*.087,.86);return r.visible=!1,e.add(r),r}),found:!1,age:0,near:!1,rustle:0,route:[],next:0,wait:0,checked:-1,visited:0,alert:0,nearby:!1}}),d=u.find(e=>e.site.kind===`train`),f=u.find(e=>e.site.kind===`cat`),p=u.find(e=>e.site.kind===`feeder`),m=f&&Jp(e,`paws`),h=[],g=!1,_=0,v=0,y=1;function b(e){if(e.checked===t.revision)return;e.checked=t.revision;let r=t.near(e.root.position,.39);if(!(r<0)){if(e===d){let n=t.farthest(Xd(r));if(n.length<14)return;for(n.length-=4;n.length>8&&u.some(t=>t!==e&&t.found&&Q(n[n.length-1],t.root.position)<1.14);)n.pop();e.route=n}else{t.flood(Xd(r));let i=(n,r)=>{if(e.visited&r)return!1;let i=t.near(n,1.25,!0);return i<0?!1:(e.visited|=r,e.route=t.pathTo(i),!0)};if(p?.found&&i({x:p.site.x,z:p.site.z+.83},1)||l&&i({x:c.x,z:c.z+.87},2))g=!1;else{if(g)return;let r=Fm(t,e.root.position,h,n);if(r<0)return;g=!0,e.route=t.pathTo(r)}}e.next=0}}function x(e,t){if(e.age<1.46||(e.wait-=t)>0||(e.next>=e.route.length&&b(e),e.next>=e.route.length||e===f&&_>0))return!1;let n=e.root.position,r=n.x,i=n.z,o=t*(e===d?1.92:1.48);for(;o>0&&e.next<e.route.length;){let t=e.route[e.next],r=Q(n,t);if(r>o){n.x+=(t.x-n.x)*o/r,n.z+=(t.z-n.z)*o/r;break}n.x=t.x,n.z=t.z,o-=r,e.next++}if(e===f&&(v+=Math.hypot(n.x-r,n.z-i),v>=.32&&(v-=.32,y*=-1,m?.add(n,a.at(n),Math.atan2(n.x-r,n.z-i),y))),e.next===e.route.length)return e.checked=-1,e.wait=e===d?.78:4.65,!1;let s=e.route[Math.min(e.next+2,e.route.length-1)],c=Math.atan2(s.x-n.x,s.z-n.z),l=e.root.rotation.y-c;return e.root.rotation.y=c+Math.atan2(Math.sin(l),Math.cos(l))*(1-rd(t*14)),!0}function S(e,t){let n=(t,n)=>{let r=Y(.33,1.92,t),i=4*r*(1-r);return n.set(Tt.lerp(e.site.x,s.x+.55,r)+.53*i,Tt.lerp(a.at(e.site)+.5*Y(0,.33,t),1.77,r)+2.46*i,Tt.lerp(e.site.z,s.z+1.56,r)),r},r=n(e.age,e.root.position);e.root.scale.setScalar(Y(0,.21,e.age)*(1-.32*r)),e.root.rotation.set(0,nd*r,.086*Math.sin(t*2.34)+.31*Math.sin(r*nd));for(let[t,r]of e.trail.entries()){let i=e.age-(t+1)*.035;r.visible=i>.33&&i<1.92,r.visible&&(n(i,r.position),r.position.y+=.325)}}function C(e,t,n){let{kind:r}=e.site,{root:i,age:s}=e,c=i.position,l=!!n&&(e===f||e===d)&&x(e,n);if(r===`ornament`){S(e,t),e.model.pose(t,s,!1,!1);return}let u=e===p?f:r===`rabbit`?d:void 0,m=!!u?.found&&Q(c,u.root.position)<1.68;e.alert=m&&!e.nearby&&n?1:Math.max(0,e.alert-n*1.25),e.nearby=m;let h=!o.matches&&e.alert>0,v=rd(s/.578),y=4*v*(1-v),b=r===`rabbit`?.96:e===f?.68:r===`feeder`?.13:.34,C=l&&e===f?Math.abs(Math.sin(t*7.2))*.083:h&&r===`rabbit`?.426*Math.sin(e.alert*Math.PI):0,w=a.at(c);c.y=w+.013+y*b+C,e.shade.position.set(c.x,w+.02,c.z),e.shade.scale.set(1.47-.38*y,1,1.16-.28*y),!l&&e!==d&&(i.rotation.y*=1-rd(n*6)),i.rotation.z=y*(r===`lantern`?.27:-.114)*Math.sin(v*nd);let T=.055+.945*Y(0,.21,s)+y*.132,E=.13*Math.max(0,1-Math.abs(s-.59)/.105);if(i.scale.set(T+E,T-E,T+E),e===f){let t=g&&e.next>=e.route.length;_=rd(_+n*(t?.82:-2.6))}e.model.pose(t,s,l,h,e===f?Y(0,1,_):0)}function w(e,t,n,a){l=n,h=a;for(let[n,a]of u.entries()){if(!t&&e[n]===a.found)continue;a===f&&(m?.clear(),g=!1,_=v=0,y=1);let{site:s,root:c}=a;a.found=e[n],a.near=!1,a.rustle=a.mound.rotation.z=0,a.mound.scale.y=1,a.mound.visible=!a.found,c.visible=a.found,a.shade.visible=a.found&&s.kind!==`ornament`;for(let e of a.trail)e.visible=!1;a.route=[],a.next=a.wait=a.visited=a.alert=0,a.nearby=!1,a.checked=-1,a.found&&(c.position.set(s.x,0,s.z),c.rotation.set(0,a===d?1.07:0,0),a.age=t||o.matches?3:0,C(a,0,0),t||(s.kind===`rabbit`||a===f||a===p?r.cocoaPop():r.chime(s.kind===`lantern`||a===d?0:6),o.matches||i.sweep({x:s.x-.51,z:s.z},{x:s.x+.51,z:s.z})))}}function T(e){if(!o.matches)for(let t of u){if(t.found)continue;let n=Q(e,t.site);n<1.48&&!t.near?(t.near=!0,t.rustle=.5):n>2.1&&(t.near=!1)}}function E(e,t){for(let n of u){if(n.rustle>0){n.rustle=o.matches?0:Math.max(0,n.rustle-t);let e=Math.sin(n.rustle*nd);n.mound.rotation.z=.13*e*Math.sin(n.rustle*4*nd),n.mound.scale.y=1+.35*e}if(!n.found)continue;let r=n.age;if(n.age=o.matches?3:n.age+t,C(n,o.matches?0:e,o.matches?0:t),r>=2||o.matches)continue;let{site:a}=n,s=e=>r<e&&n.age>=e;(n===f||a.kind===`rabbit`)&&s(.68)&&i.sweep({x:a.x,z:a.z-.32},{x:a.x,z:a.z+.32}),a.kind===`gift`&&s(.85)&&i.burst(a,1.17),a.kind===`lantern`&&s(.63)&&i.burst(a,.79),a.kind===`ornament`&&s(1.92)&&i.burst(n.root.position,2.12)}}return{refresh:w,animate:E,approach:T}}var Ym=e=>.195*Math.sin(14*e)*Math.exp(-3.9*e);function Xm(e,t,n){let r=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),i=[`#155263`,`#1b605b`].map((n,r)=>{let i=pm(n,r*2.19),a=new Di(i.geometry,i.material,t.length);return a.count=0,a.castShadow=a.receiveShadow=!0,e.add(a),a}),a=t.map(e=>{let t=n()*nd,r=i[n()<.5?0:1];return{...e,yaw:t,mesh:r,index:r.count++,age:0,direction:1,near:!1}}),o=new wn;function s(e,t){o.position.set(e.x,e.y,e.z),o.scale.setScalar(e.h),o.rotation.set(0,e.yaw,-t,`ZXY`),o.updateMatrix(),e.mesh.setMatrixAt(e.index,o.matrix),e.mesh.instanceMatrix.needsUpdate=!0}for(let e of a)s(e,0);let c=[],l=Array.from({length:30},(e,t)=>{let r=t%3,i=2.2*(t+n()*.32),a=.064+(2-r)*.067+n()*.126;return{dx:Math.sin(i),dz:Math.cos(i),height:.25+.202*r,radius:.337-.071*r,delay:a,lean:Math.sin(Ym(a)),size:t%4==0?.095:.032+n()*.036,speed:.62+n()*1.16}}),u=new Di(new _o(1,0),new Ro({color:`#edfaff`,emissive:`#96abc6`}),l.length*5);u.frustumCulled=!1,u.visible=!1,e.add(u);let d=new Xt;function f(){for(let e of c)s(e,0);c.length=u.count=0;for(let e of a)e.near=!1;u.visible=!1}function p(e,t){if(!r?.matches)for(let n of a){let r=Kd+n.h*.337;(!n.near||e===t)&&c.length<5&&Zd(n,e,t)<=r&&!c.includes(n)&&(n.direction=Math.sign(n.x-e.x)||1,n.age=0,c.push(n),n.near=!0),n.near&&Q(n,t)>r+.36&&(n.near=!1)}}function m(e,t){if(!c.length)return;if(r?.matches)return f();let n=0;for(let e=c.length-1;e>=0;e--){let r=c[e];if(r.age+=t,r.age>=1.34)s(r,0),c.splice(e,1);else{s(r,r.direction*Ym(r.age));for(let e of l){let t=r.age-e.delay;if(t<=0)continue;let i=e.height*r.h,a=r.y+i-4.9*t*t;if(a<.09)continue;let o=e.radius*r.h+t*e.speed,s=r.x+r.direction*e.lean*i+o*e.dx,c=e.size*Y(0,.055,t)*Y(.09,.43,a);d.makeScale(c,c*.91,c).setPosition(s,a,r.z+o*e.dz),u.setMatrixAt(n++,d)}}}u.visible=n>0,u.count=n,u.instanceMatrix.needsUpdate=!0}return{brush:p,animate:m,reset:f}}var Zm=.07,Qm=`#edf9ff`,$m=`#25394a`,eh=`#db993d`,th=`#884033`;function nh(e){let t=[],n=[],r=[],i=id(e.seed+219),a=new q(`#448fbf`),o=new q(`#aee9f8`),s=new q(`#2a6893`);for(let c of[-1,1]){let l=t.length/3;for(let u=0;u<=102;u++){let d=(c<0?102-u:u)/102,f=c*Tt.lerp(Sd+.02,e.rz*.976,d);for(let c=0;c<=32;c++){let d=2*c/32-1,p=bd(f)+d*(xd+.09),m=Qd(p,f,e),h=Math.min(1,.978/m);t.push(p*h,Zm,f*h);let g=Math.cos(f*3.4-p+.2*Math.sin(2*f)),_=Math.max(0,Math.sin(f*10+p*1.6))**6,v=.16+.1*g+.065*_+.04*i()+.67*d**4,y=a.clone().lerp(o,v).lerp(s,.72*Y(2.07,1.15,Math.abs(f)));if(n.push(y.r,y.g,y.b),!c||!u)continue;let b=l+u*33+c;r.push(b-32-2,b-1,b,b-32-2,b,b-32-1)}}}let c=new Dr;c.setAttribute(`position`,new hr(t,3)),c.setAttribute(`color`,new hr(n,3)),c.setIndex(r),c.computeVertexNormals();let l=new hi(c,new Lo({vertexColors:!0,specular:`#77a5c7`,shininess:28}));return l.receiveShadow=!0,l}function rh(e,t){let n=id(e.seed+5231),r=e.rz*.942,i=new X,a=new Xi(.94,1,1,6);for(let e of[-1,1]){for(let i of[-1,1])for(let o=Sd+.43;o<r;o+=.22+n()*.21){let r=e*o,s=bd(r)+i*(xd-.012+(n()-.5)*.15),c=.15+n()*.144;if(n()<.31?(t.ball(`#667c95`,s,.072,r,c,c*.81,c*1.16),t.ball(Qm,s,.088+.53*c,r,c*.93,c*.38,c)):t.ball(`#d8efff`,s,.125,r,c,c*.65,c*1.19),n()<.29){let e=.09+.155*n();t.add(a,`#beedfa`,s-i*(c+.16),.08600000000000001,r,[e,.041,e*.67],[0,n()*nd,0])}}for(let t=0;t<32;t++){let a=e*(1.66+n()*(r-1.66)),o=bd(a)+(n()-.5)*xd*1.28;i.box(t%3?`#9bd8f0`:`#c1eaff`,o,.07700000000000001,a,.087+n()*.386,.007,.015+n()*.015,0,[0,.08,0]),t%7==0&&(i.box(`#eafaff`,o,.083,a,.036,.008,.24),i.box(`#eafaff`,o,.083,a,.156,.008,.034))}}return i.build(!0)}function ih(e,t,n,r,i,a){let o=(t,o,s,c,l=s)=>e.pole(t,n,r+a*o,i,a*s,a*c,a*l,6);o($m,-.417,.138,.19,.322),o(eh,-.312,.322,.047),t.pole(`#ffdf84`,n,r,i,.267*a,.608*a,.322*a,6);for(let t=0;t<6;t++){let o=t*nd/6,s=(e,t)=>[n+Math.sin(o)*a*e,r+a*t,i+Math.cos(o)*a*e];e.rod($m,s(.27,-.314),s(.325,.324),.025*a)}o(eh,.313,.351,.045),o($m,.454,.46,.244,.123),o(Qm,.525,.452,.223,.096),o(eh,.668,.075,.116),e.ball(eh,n,r+.746*a,i,.092*a)}function ah(e,t){let n=new X,r=new X,i=new Tn,a=rh(t,n),o=xd+.215,s=[`#ffc862`,`#ff5960`,`#ffe8ad`,`#85eedd`];for(let e of[-1,1]){let t=e*(Sd+.09);n.box(th,0,.079,t,o*2+.21,.216,.18,.025),n.box(`#b65736`,0,.641,t,o*2+.19,.104,.159,.021),n.box(Qm,0,.719,t,o*2+.18,.072,.17,.033);for(let e=-2;e<=2;e++){let a=e*o/2;n.box(th,a,.415,t,.177,.937,.177,.018),n.box(eh,a,.772,t,.192,.067,.19),Math.abs(e)===2?(ih(n,r,a,1.097,t,.51),i.add(ud(a,1.138,t+.117,`#ff962e`,2.05,.84))):n.ball(Qm,a,.873,t,.138,.073,.138)}let a;for(let c=0;c<=20;c++){let l=o*(c/10-1),u=.679-.239*Math.abs(Math.sin(c*Math.PI/5)),d=[l,u,t+(e<0?.035:.093)];a&&n.rod($m,a,d,.016),a=d;let f=s[c%s.length];r.ball(f,l,u-.052,d[2],.054,.079,.054),c%4==2&&i.add(ud(l,u,d[2]+.041,f,.51,.61))}for(let n of[-1,1])i.add(ud(n*(xd-.45),.105,t+.37*e,`#ffad4c`,2.33,.47))}let c=t.side*3.42,l=-.83;n.pole($m,c,.237,l,.236,.49,.163),n.pole($m,c,1.075,l,.113,1.45,.086);for(let e of[.444,.558,1.478,1.673])n.pole(eh,c,e,l,.142,.067);for(let e of[-1,1])n.ball(`#cc2639`,c+e*.149,1.6,-.734,.144,.101,.074),n.rod(`#ae2336`,[c,1.592,-.723],[c+.12*e,1.35,-.712],.051);n.ball(`#ffba42`,c,1.595,-.6769999999999999,.077),ih(n,r,c,2.26,l,1.12),i.add(ud(c,2.395,-.49999999999999994,`#ff9c2a`,4.34,.93));let u=r.build(!0);e.add(nh(t),a,n.build(),u,i);let d=new q(`#46597a`),f=new q(`#ffffff`),p=i.children.map(e=>e.material.opacity),m=-1;function h(e){m!==e&&(m=e,u.material.color.lerpColors(d,f,Math.min(1,e)),i.visible=e>0,i.children.forEach((t,n)=>{t.material.opacity=p[n]*e}))}return{setLight:h}}function oh(e){let t=document.createElement(`canvas`),n=t.width=1920,r=t.height=1200,i=t.getContext(`2d`),a=id(839+e.seed),{sky:o,forest:s}=dm(e),c=e.seed?a()*nd:0,l=i.createLinearGradient(0,0,0,r);[0,.28,.68,1].forEach((e,t)=>l.addColorStop(e,o[t])),i.fillStyle=l,i.fillRect(0,0,n,r);for(let e=0;e<190;e++){let t=a()*n,o=a()*r*.3;i.fillStyle=`rgba(236,245,255,`+(.3+a()*.5)+`)`,i.beginPath(),i.arc(t,o,a()*1.75,0,nd),i.fill(),e%13==0&&(i.beginPath(),i.moveTo(t,o-7),i.lineTo(t+1,o-1),i.lineTo(t+6,o),i.lineTo(t+1,o+1),i.lineTo(t,o+7),i.lineTo(t-1,o+1),i.lineTo(t-6,o),i.lineTo(t-1,o-1),i.fill())}for(let e=0;e<5;e++){let t=t=>r*(.27+e*.137+.056*Math.cos(t*.004+e*1.8+c)+.023*Math.cos(t*.011+e-c));i.fillStyle=s[e],i.beginPath(),i.moveTo(0,r);for(let e=0;e<=n;e+=3)i.lineTo(e,t(e));i.lineTo(n,r),i.fill();for(let r=0;r<340-e*46;r++){let r=a()*n,o=t(r)+10,s=(a()*.7+.4)*(45+e*44);for(let e=0;e<3;e++){let t=s*(.21-e*.045),n=o-e*s*.235;i.beginPath(),i.moveTo(r-t,n),i.lineTo(r+t,n),i.lineTo(r,n-s*.55),i.fill()}}}let u=new Wi(t);return u.colorSpace=Pe,u}function sh(e,t,n){let r=`#294058`,i=`#d79545`;e.pole(r,t,.28,n,.18,.4,.123),e.pole(r,t,1.02,n,.072,1.25,.057);for(let r of[.42,1.44,1.62])e.pole(i,t,r,n,.095,.07);e.pole(r,t,1.58,n,.09,.19,.23,6);for(let i=0;i<6;i++)e.rod(r,[t+Math.sin(i*nd/6)*.18,1.65,n+Math.cos(i*nd/6)*.18],[t+Math.sin(i*nd/6)*.23,2.13,n+Math.cos(i*nd/6)*.23],.021);e.pole(r,t,2.19,n,.328,.196,.092,6),e.pole(`#edfaff`,t,2.25,n,.316,.172,.07,6),e.ball(i,t,2.374,n,.066),e.ball(`#c64249`,t,1.42,n+.075,.087);for(let r of[-1,1])e.ball(`#d52437`,t+r*.109,1.43,n+.064,.114,.081,.055)}function ch(e,t,n){let r=+(n.layout===`river`),i=new Di(new Xi(.227,.177,.48,6),new ri,n.lamps.length-r),a=new q(`#344762`),o=new q(`#fff5b8`),s=new q,c=n.lamps.slice(r).map(({x:n,z:r},o)=>{sh(t,n,r),i.setMatrixAt(o,new Xt().makeTranslation(n,1.89,r)),i.setColorAt(o,a);let s=ud(n,2.13,r+.27,`#ff9524`,3.7,.42);s.material.blending=1,s.renderOrder=3;let c=ud(n,2.14,r+.28,`#ffbf52`,1.65,.94);return c.visible=!1,s.visible=!1,e.add(s,c),{halo:s,core:c}});e.add(i);let l=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),u=n.lamps.map(()=>0),d=n.lamps.map(()=>null),f=1.08;function p(e,t){let n=0;for(let r=0;r<d.length;r++)e[r]?t||l?.matches?d[r]=f:d[r]===null&&(d[r]=-n,n+=.19):d[r]=null}function m(e){for(let t=0;t<d.length;t++){let n=d[t];n!==null&&(d[t]=Math.min(f,n+e));let l=d[t]??0,p=Y(0,.33,l),m=p*(1-Y(.33,f,l)),h=p+.58*m;if(h===u[t]||(u[t]=h,t<r))continue;i.setColorAt(t-r,s.lerpColors(a,o,p)),i.instanceColor.needsUpdate=!0;let{halo:g,core:_}=c[t-r];g.visible=_.visible=p>0,g.material.opacity=.42*p+.21*m,g.scale.setScalar(3.7+1.3*m),_.material.opacity=.94*p,_.scale.setScalar(1.65+m*1.35)}return u}return{setLights:p,animateLights:m}}function lh(e,t){let n=e.pond,r=Math.cos(t)*n.rx,i=Math.sin(t)*n.rz,a=$d(n.x+r,n.z+i,e);return{x:r/a,z:i/a}}function uh(e){let t=e.pond,n=[],r=[],i=[],a=id(12472+e.seed),o=Array.from({length:96},(t,n)=>lh(e,nd*n/96));for(let e=0;e<=19;e++)for(let s=0;s<96;s++){let{x:c,z:l}=o[s],u=nd*s/96,d=e/18*Math.hypot(c/t.rx,l/t.rz);n.push(e/18*c,.102,e/18*l);let f=new q(`#4aa2ca`).lerp(new q(`#bfe9fa`),(e/19)**4*.85+.06*a()+.04*Math.sin(9*d+2.2*u));if(r.push(f.r,f.g,f.b),e){let t=e*96+s,n=e*96+(s+1)%96;i.push(t-96,n,t,t-96,n-96,n)}}let s=new Dr;s.setAttribute(`position`,new hr(n,3)),s.setAttribute(`color`,new hr(r,3)),s.setIndex(i),s.computeVertexNormals();let c=new hi(s,new Lo({vertexColors:!0,shininess:30,specular:`#679dc0`}));c.receiveShadow=!0,c.position.set(t.x,0,t.z);let l=new X;for(let e=0;e<10;e++){let e=a()*nd,t=.84+a()*.49,n=(a()-.5)*1.25,r=(a()-.5)*.51,i=e=>[n+Math.sin(e)*t*1.17,.108,r+Math.cos(e)*t*.77];for(let t=0;t<28;t++)l.rod(`#94d5e8`,i(e+t*.074),i(e+(t+1)*.074),.008)}for(let e=0;e<18;e++){let e=(a()-.5)*3.65,t=(a()-.5)*1.76;l.box(`#a0e2f5`,e,.115,t,.08+a()*.4,.008,.025)}let u=new X;for(let e=0;e<96;e++){let{x:t,z:n}=o[e];if(u.ball(`#c6f7ff`,t*.966,.091,n*.966,.111,.038,.108),e>58&&e<70||e>81&&e<90||e>7&&e<13||e===42){let e=a()*.13+.137;u.ball(`#eff8ff`,t*1.013,.152,n*1.013,e,e*.84,e)}}let d=l.build(!0);return d.scale.set(t.rx/_d.pond.rx,1,t.rz/_d.pond.rz),c.add(d,u.build()),c}function dh(e){let t=new X,n=new X;for(let e of[-.78,.78])t.box(`#2b485d`,e,.36,0,.105,.63,.115),t.box(`#2b485d`,e,.8,-.25,.085,.65,.1),t.box(`#2b485d`,e,.53,0,.105,.106,.76);for(let e=0;e<3;e++)t.box(`#bd673f`,0,.6,(e-1)*.2,1.92,.1,.18,.035);for(let e=0;e<2;e++)t.box(`#bc5e38`,0,.84+e*.216,-.233,1.98,.2,.11,.036);t.box(`#f5feff`,0,1.19,-.24,2.03,.095,.2,.043),n.ball(`#edf8ff`,0,.47,0,1.23,.67,.67),n.ball(`#f4fbff`,-.23,.88,-.22,.93,.414,.36);let r=t.build(),i=n.build();return r.add(i),r.position.set(e.bench.x,0,e.bench.z),{root:r,cover:i}}function fh(e,t){let n=Math.sin(t)*e.rx,r=Math.cos(t)*e.rz;for(let t=0;t<3;t++){let t=Qd(n,r,e);n/=t,r/=t}return{x:n,z:r}}var ph=new WeakMap;function mh(e,t){if(e.layout===`village`)return fh(e,t);let n=ph.get(e);if(!n){let t=Array.from({length:1025},(t,n)=>fh(e,nd*n/1024)),r=[0];for(let e=1;e<t.length;e++){let n=t[e-1],i=t[e];r.push(r[e-1]+Math.hypot(i.x-n.x,i.z-n.z))}n=e=>{let n=0,i=r.length-1,a=e*r[i];for(;i-n>1;){let e=n+i>>1;r[e]>a?i=e:n=e}let o=(a-r[n])/(r[i]-r[n]);return{x:Tt.lerp(t[n].x,t[i].x,o),z:Tt.lerp(t[n].z,t[i].z,o)}},ph.set(e,n)}return n(t/nd-Math.floor(t/nd))}function hh(e){return Math.sqrt(e.rx*e.rz/(_d.rx*_d.rz))}function gh(e){let t=hh(e),n=[[-.45,.45],[.81,1.25],[1.65,1.9],[2.88,3.43],[3.93,4.14],[4.63,4.85],[5.41,5.78]].map(([n,r])=>{let i=Math.ceil((r-n)*13*t);return Array.from({length:i+1},(t,a)=>{let{x:o,z:s}=mh(e,n+(r-n)*a/i);return{x:o*.916,z:s*.916}})});if(e.story&&e.hero===`baker`){let e=n[0].splice(3);n.push(e.slice(1))}return n}function _h(e,t,n){let r=hh(t),i=Math.round((t.layout===`village`?110:146)*r),a=new Xi(.957,.88,1,i),o=a.getAttribute(`position`);for(let e=0;e<o.count;e++){let n=o.getX(e),r=o.getZ(e),i=Math.hypot(n,r);if(!i)continue;let a=mh(t,Math.atan2(n,r));o.setXYZ(e,a.x*i,o.getY(e),a.z*i)}a.computeVertexNormals(),e.add(a,`#3b557b`,0,-.8,0);for(let a=0;a<i;a++){let{x:o,z:s}=mh(t,nd*a/i);e.ball(`#485e84`,o*.942,-.73,s*.942,1.04,.97,1.04),e.ball(`#dcefff`,o*.976,-.075,s*.976,.695,.42+n()*.15,.7);let c=.976+.043/r;a%3==0&&e.pole(`#b2d8ea`,o*c,-.55,s*c,.023,.55+n()*.45,.129)}}function vh(e,t){e.background=oh(t);let n=new X,r=id(1942+t.seed),i=id(247+t.seed),a=mm(t,i),o=dh(t),s=t.layout===`river`?ah(e,t):null,c=ch(e,n,t);_h(n,t,r);let l=Math.round(47*hh(t)),u=[],d=t.houses.map(vd);t.layout!==`village`&&d.push(...yd(t),...Cd(t));for(let e=0;e<l;e++){let{x:n,z:i}=mh(t,nd*(e+r()*.47)/l),a=.947+r()*.046,o=i/t.rz,s=(1.68+r()*2.2)*(o>.515?.64:o>0?.81:o<-.905?.78:1);if(o>.77&&Math.abs(n)<t.rx/3)continue;let c=n*a+(o<-.926&&Math.abs(n)<.66?-.95:0),f=i*a;t.seed&&d.some(e=>Math.abs(c-e.x)<1.2+.28*s&&f>e.z-.7&&f<e.z+s*1.17+.55)||t.seed&&t.houses.some(e=>Math.hypot(c-e.x,f-e.z)<2.14)||u.push({x:c,z:f,h:s,y:.124})}for(let[e,n,r]of t.pines)u.push({x:e,z:n,h:r,y:.08});let f=Xm(e,u,i);for(let e of gh(t))e.forEach(({x:t,z:r},i)=>{n.box(`#89463c`,t,.58,r,.162,.91,.162,.018),n.ball(`#ebfaff`,t,1.03,r,.145,.09,.14);let a=e[i+1];if(a){for(let e of[.46,.79])n.rod(`#aa5e42`,[t,e,r],[a.x,e,a.z],.068);n.rod(`#edf6ff`,[t,.86,r],[a.x,.86,a.z],.052)}});for(let e=0;e<Math.round(70*hh(t));e++){let{x:e,z:i}=mh(t,nd*r()),a=.9+r()*.067,o=r()*.33+.14;n.ball(`#e8f4ff`,e*a,.19,i*a,o,o*.75,o*.9)}return e.add(n.build(),a.root,o.root,uh(t)),{tree:a,bench:o,firs:f,river:s,...c}}function yh(e,t){let n=[],r=[];for(let i=0;i<Gd;i++){let a=(qd(i)-e.x)**2+(Jd(i)-e.z)**2;a>(t?36:20)||(n.push(i),r.push(t?.73*Math.exp(-a/4.7):1.16*Math.exp(-a/1.8)+.13*Math.exp(-a/3.75)))}return{cells:n,weights:r,strength:0}}var bh=class{height=new Float32Array(Gd);ao=new Float32Array(Gd);colors=new Float32Array(Gd*3);ground=new Float32Array(Gd*3);seen=new Float32Array(Gd);geometry=new Dr;attr=new fr(this.ground,3).setUsage(Be);col=new fr(this.colors,3).setUsage(Be);remaining=new fr(new Uint8Array(Gd),1).setUsage(Be);lamplight=new fr(new Float32Array(Gd),1).setUsage(Be);pools;lanternTime={value:0};lanternStrength={value:0};reducedMotion=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`);mesh;constructor(e,t){let n=e.level,{tree:r,houses:i,bench:a,lamps:o}=n,s=[],c=id(9877+n.seed);for(let e=0;e<Gd;e++){let t=qd(e),o=Jd(e),l=Qd(t,o,n),u=$d(t,o,n),d=n.seed||Math.abs(t)<=14&&Math.abs(o)<=11?c():0,f=.163+.018*Math.sin(1.63*t+.57*o)*Math.cos(1.7*o)+d*.012;if(f+=.048*Y(1.35,1.08,u)-.27*Y(1.07,.94,u),f+=.17*Y(.85,.96,l)-.61*Y(.973,1.01,l),f+=.06*Math.sin(2.7*t)*Math.cos(o*3)*Y(.86,1,l),n.layout===`river`){let e=Y(xd+.34,xd-.18,Math.abs(t-bd(o)));f-=.52*e*Y(Sd-.03,Sd+.18,Math.abs(o))}this.height[e]=f;let p=Math.max(1,l/.995);this.ground[3*e]=t/p,this.ground[3*e+2]=o/p,e%289!=288&&e<62424&&l<1.047&&s.push(e,e+289,e+1,e+1,e+289,e+289+1);let m=.98+.065*(d===0?0:c()-.5)-Y(.83,1.045,l)*.41;m-=.28*Math.exp(-((t-r.x)**2+(o-r.z)**2)/3.2);for(let e of i){let n=(t-e.x)*Math.cos(e.angle)-(o-e.z)*Math.sin(e.angle),r=(t-e.x)*Math.sin(e.angle)+(o-e.z)*Math.cos(e.angle);m-=.42*Math.exp(-(Math.max(0,Math.abs(n)-1.38)**2+Math.max(0,Math.abs(r)-1.03)**2)*2)}m-=.28*Math.exp(-((t-a.x)**2/1.3+(o-a.z)**2/.42)),this.ao[e]=rd(m,.3,1.1)}this.geometry.setAttribute(`position`,this.attr),this.geometry.setAttribute(`color`,this.col),this.geometry.setIndex(s);let l=new Ro({vertexColors:!0});this.pools=[...o,...t].map(e=>yh(e,!1)),this.pools.push(yh(r,!0)),this.geometry.setAttribute(`lamplight`,this.lamplight),this.geometry.setAttribute(`remainingSnow`,this.remaining),l.onBeforeCompile=e=>{e.uniforms.lanternTime=this.lanternTime,e.uniforms.lanternStrength=this.lanternStrength,e.vertexShader=`attribute float lamplight;
         attribute float remainingSnow;
         uniform float lanternTime, lanternStrength;
         varying float vWarm;
         varying vec4 vAurora;
        `+e.vertexShader.replace(`#include <begin_vertex>`,`
          #include <begin_vertex>
          // Compressed snow in the path reflects less than the banks.
          float albedo = smoothstep(0.31, 0.73, color.r);
          vWarm = (0.78 + 0.22 * albedo) * (1.0 - exp2(-2.2 * max(lamplight, 0.0)));
          vAurora = vec4(0.0);
          if (lanternStrength > 0.0 && remainingSnow > 0.5) {
            vec2 p = position.xz;
            float bend = sin(dot(p, vec2(0.76, 0.48)) + lanternTime * 0.32);
            float wave = sin(dot(p, vec2(0.47, -0.91)) + bend * 0.94 + lanternTime * 0.62);
            float glow = 0.96 + 0.09 * sin(dot(p, vec2(1.74, -1.32)) + bend + lanternTime * 1.16);
            vec3 tint = mix(vec3(0.012, 0.85, 0.71), vec3(0.56, 0.17, 1.0), smoothstep(-0.86, 0.86, wave));
            vAurora = vec4(tint * glow, 1.0) * lanternStrength;
          }
        `),e.fragmentShader=`varying float vWarm; varying vec4 vAurora;
`+e.fragmentShader.replace(`#include <opaque_fragment>`,`
          // Retain the grooves and soft shadows in overlapping pools of lamplight.
          outgoingLight *= vec3(0.82, 0.90, 1.0);
          outgoingLight *= 1.0 - vec3(0.20, 0.34, 0.68) * vWarm;
          outgoingLight += vec3(1.015, 0.47, 0.047) * vWarm + vec3(0.0, 0.16, 0.11) * pow(vWarm, 4.0);
          if (vAurora.a > 0.0) {
            // Interpolated premultiplied tint fades at the edge of a shovel stroke.
            float shade = min(dot(outgoingLight, vec3(0.21, 0.72, 0.07)), 0.85);
            outgoingLight = outgoingLight * (1.0 - 0.87 * vAurora.a) + vAurora.rgb * (0.36 + 0.63 * shade);
          }
          #include <opaque_fragment>
        `)},this.mesh=new hi(this.geometry,l),this.mesh.receiveShadow=!0,this.seen.fill(-1),this.update(e)}setLights(e,t,n){for(let r=0;r<this.pools.length;r++){let i=this.pools[r],a=r<e.length?e[r]:t[r-e.length]??n,o=a-i.strength;if(!o)continue;i.strength=a;let{cells:s,weights:c}=i;for(let e=0;e<s.length;e++)this.lamplight.array[s[e]]+=o*c[e];this.lamplight.addUpdateRange(s[0],s[s.length-1]-s[0]+1),this.lamplight.needsUpdate=!0}}setLantern(e,t){e&&!this.lanternStrength.value&&(this.remaining.needsUpdate=!0),this.lanternStrength.value=e?.43+.47*Y(40,95,t):0}animate(e){this.lanternTime.value=this.reducedMotion?.matches?0:e}at(e){return this.ground[3*Yd(e)+1]??0}update(e){let t=!1;for(let n=0;n<Gd;n++){let r=e.depth[n];if(this.seen[n]===r)continue;this.seen[n]=r,this.remaining.array[n]=+e.hasSnow(n),t=!0;let i=Y(.41,.7,r),a=Math.exp(-((r-.72)**2)/.022),o=.5+.5*Math.cos(r*28),s=this.height[n];this.ground[3*n+1]=s-(1-i)*(.14+o*.019)+a*.12;let c=this.ao[n]*(1+a*.09),l=.96+.17*o-.13*Y(.28,.5,r);this.colors[n*3]=c*(.775*i+.386*(1-i)*l),this.colors[n*3+1]=c*(.865*i+.574*(1-i)*l),this.colors[n*3+2]=c*(1.015*i+.75*(1-i)*l)}t&&(this.attr.needsUpdate=this.col.needsUpdate=!0,this.lanternStrength.value&&(this.remaining.needsUpdate=!0),this.geometry.computeVertexNormals())}};function xh(e){let t=e.houses.filter(t=>t.z<e.tree.z-1).sort((e,t)=>e.x-t.x),n=(e,t)=>{let n=.88*t,r=1.24;return{x:e.x+n*Math.cos(e.angle)+r*Math.sin(e.angle),z:e.z-n*Math.sin(e.angle)+r*Math.cos(e.angle)}},r=[];for(let i=1;i<t.length;i++){let a=n(t[i-1],1),o=n(t[i],-1),s=Math.hypot(o.x-a.x,o.z-a.z);if(o.x-a.x<1.8||s>9||Math.abs(o.z-a.z)>3)continue;let c=Math.abs((a.x+o.x)/2-e.tree.x)+Math.abs(o.z-a.z);r.push({left:a,right:o,length:s,score:c})}return e.layout===`street`?r:r.sort((e,t)=>e.score-t.score).slice(0,1)}function Sh(e,t){let n=Array.from({length:3},()=>new Tn),r=[],i=matchMedia(`(prefers-reduced-motion: reduce)`),a=[0,0,0],o=dm(t).strand,s=gh(t);function c(e,i,a,s=!1){let c=new X,l=new X,u;for(let d=0;d<=i;d++){let f=a(d/i);u&&c.rod(`#35485b`,u,f,.015),u=f;let[p,m,h]=f,g=o[d%o.length];if(l.ball(g,p,m-.055,h,.071,.094,.071),d%3==0){let a=ud(p,m+.04,h+.1,g,1.14,.62),o;if(s){let r=t.pond;o=ud(p+(r.x-p)*.21,.16,h+(r.z-h)*.25,g,1,.42),o.scale.set(.7,1.37,1),n[e].add(o)}r.push({sprite:a,index:e,delay:d/i*.83,reflection:o}),n[e].add(a)}}n[e].add(c.build(),l.build(!0))}function l(e,t){let n=t.length-1;c(e,n*4,e=>{let r=e*n,i=Math.min(n-1,Math.floor(r)),a=i-i%3,o=(r-a)/Math.min(3,n-a),s=t[i],c=t[i+1];return[s.x+(c.x-s.x)*(r-i),.99-.315*Math.sin(o*Math.PI),s.z+(c.z-s.z)*(r-i)+.08]})}let u=xh(t);for(let{left:e,right:t,length:r}of u){let i=new X;for(let n of[e,t])i.pole(`#955133`,n.x,1.96,n.z,.044,.9),i.ball(`#ffc958`,n.x,2.38,n.z,.078);n[0].add(i.build()),c(0,Math.ceil(r*3.2),n=>[e.x+(t.x-e.x)*n,2.38-Math.min(.63,r*.1)*Math.sin(n*Math.PI),e.z+(t.z-e.z)*n])}if(u.length||l(0,s[3]),t.task===`friends`)l(1,s[1]),l(1,s[6]);else if(t.task===`bench`){let{x:e,z:r}=t.bench,i=new X;for(let t of[-1,1])i.pole(`#2b485d`,e+t*.78,1.43,r-.25,.039,1.02),i.ball(`#ffcc68`,e+t*.78,1.94,r-.25,.074);n[1].add(i.build()),c(1,8,t=>[e+1.56*(t-.5),1.92-.22*Math.sin(t*Math.PI),r-.25])}else{let e=e=>{let n=lh(t,nd*(.56+.36*e));return[t.pond.x+n.x,.425+.094*Math.cos(e*nd*3),t.pond.z+n.z]};c(1,21,e,!0);let r=new X;for(let t=0;t<=3;t++){let[n,,i]=e(t/3);r.pole(`#955133`,n,.28,i,.045,.54)}n[1].add(r.build())}return l(2,s[0]),s[7]&&l(2,s[7]),e.add(...n),{show(e,t){n.forEach((n,r)=>{t||i.matches?a[r]=2:n.visible||(a[r]=0),n.visible=r<e})},twinkle(e,t){for(let e=0;e<a.length;e++)a[e]=Math.min(2,a[e]+t);r.forEach(({sprite:t,index:r,delay:o,reflection:s},c)=>{if(!n[r].visible)return;let l=a[r]-o,u=Y(0,.14,l),d=u*(1-Y(.14,.58,l)),f=i.matches?0:.16*Math.sin(e*2.9+c*2);t.scale.setScalar(1.14+.98*d),t.material.opacity=(.62+f)*u+.34*d,s&&(s.material.opacity=t.material.opacity*.71)})}}}var Ch=[{x:-.64,z:.62},{x:-1.19,z:.83},{x:.58,z:.62},{x:1.16,z:.93},{x:0,z:1.35}];function wh(e,t,n,r,i){let a=tp(t,r,i),o=fd(1.03,.73,.75),s=a.root;return s.scale.setScalar(!t&&i!==`baker`?1.35:1.12),s.add(o),e.add(s),{model:a,cheer:Xp(e),root:s,origin:n,route:[],at:0,walked:0,side:1,angle:0,waiting:0,action:`idle`,delivered:!1,trip:``,revision:-1}}function Th(e){let t=new X;if(e)t.box([``,`#f4ac43`,`#d2343f`,`#49bbb2`,`#883e72`,`#7cb059`,`#ff7861`,`#b84364`][e],0,.23,0,.47,.43,.47,.045),t.box(`#ffe69b`,0,.24,0,.48,.45,.077),t.box(`#ffedbf`,0,.24,0,.077,.45,.48),t.ball(`#ffeea6`,0,.517,0,.16,.07,.07);else{t.pole(`#955337`,0,.23,0,.26,.45,.24),t.pole(`#bb7641`,0,.45,0,.47,.088,.47),t.pole(`#fffcdf`,0,.535,0,.35,.06,.36),t.pole(`#e29644`,0,.61,0,.3,.11,.32),t.pole(`#c7363e`,0,.666,0,.25,.015);for(let e=-1;e<=1;e++)t.box(`#ffc568`,0,.684,e*.112,.45,.026,.034),t.box(`#ffc568`,e*.112,.687,0,.034,.031,.45)}let n=t.build();return n.position.set([-.79,-1.27,.12,1.26,.71,-1.46,1.52,-.3][e],.154,[.09,-.42,-.07,-.38,.006,-1.05,-1.02,-.27][e]),n.rotation.y=e*1.1,n.visible=!1,n}function Eh(e,t,n,r){let i=r.level,{houses:a,shore:o,plaza:s,pond:c,men:l,bench:u}=i,d=a.length,{hero:f,story:p}=i,m=p?.home??(f===`postman`?3:1),h=p&&f===`baker`,g=Pp(i),_=g.start,v,y=yd(i),b=Cd(i),x=i.number===1?Ch:a.map((e,t)=>({x:s.x+(t%4-1.5)*.775,z:s.z-.11+Math.floor(t/4)*.79+t%2*.1})),S=vh(e,i),C=Sh(e,i),w=a.map(({x:t,z:n,angle:r},a)=>{let o=Ap(a,i.seed,f,a===m);return o.root.position.set(t,.072,n),o.root.rotation.y=r,e.add(o.root),o}),T=w.map(e=>e.root.localToWorld(e.door.clone())),E=w[0].roofLantern&&w[0].root.localToWorld(w[0].roofLantern.clone()),D=w.flatMap(e=>e.mailSlot?[e.root.localToWorld(e.mailSlot.clone())]:[]);f===`keeper`&&D.push(new K(i.lamps[0].x,2.26,i.lamps[0].z)),f===`musician`&&D.push(new K(u.x,.46,u.z));let O=new bh(r,T);e.add(O.mesh);let k=matchMedia(`(prefers-reduced-motion: reduce)`),A=k.matches,j=w.map(()=>0),ee=i.lamps.map(()=>!0),M=0,N=0;function P(e,t){(e||k.matches)&&(w.forEach((e,t)=>{j[t]=Number(v.homes[t]),e.setLight(j[t])}),M=Number(v.tree),N=t?2.3:0,S.tree.setLight(M,h?Number(t):M))}function F(e,t){v.tree&&(M<1||h&&Se===3&&N<2.3)&&(M=Math.min(1,M+t/1.24),Se===3&&(N+=t),S.tree.setLight(M,h?rd((N-1.57)/.45):M)),w.forEach((n,r)=>{n.animate?.(e,t),v.homes[r]&&j[r]!==1&&(j[r]=Math.min(1,j[r]+t/.52),n.setLight(j[r]))});let n=S.animateLights(t);S.river?.setLight(n[0]),O.setLights(n,j,Y(0,.6,M))}let te;function ne(t){O.setLantern(t,r.clearedPercent),t&&(te??=Bp(e,r)),te&&(te.glitter.visible=t)}let re=Hp(e,w.map(e=>e.root.localToWorld(e.chimney.clone()))),ie=Yp(e),I=Jp(e),ae=sm(e,w[m],t,ie,O),oe=p?xm(e,r,t,ie):void 0,L=Nm(r),R=Jm(e,r,L,t,ie,O),se=L.findIndex(e=>e.kind===`lantern`),ce=T.map((e,t)=>Th(t));for(let e of ce)e.position.x+=i.tree.x+.02,e.position.z+=i.tree.z+1.72;e.add(...ce);let le=[...T,o[2],o[0]].map((t,n)=>{let r=f===`skater`?p?.guests.indexOf(n)??-1:-1;return wh(e,r>=0?8+r:n<d||!i.seed?n:8+n-d,t,i.seed,f)}),ue=rf(i),de=p&&(f===`musician`||f===`postman`)?p.second:[],fe=ue.sites.map(t=>Vp(e,t,de.includes(t)?.6:0)),z=[];function pe(e,t){return fe.map((n,r)=>{let i=e[r]<=t?e[r]:0;return n.pin.visible=!i,i})}function me(e,t,n){fe.forEach(({root:r,pin:i},a)=>{r.visible&&i.visible&&ue.touches(a,e,t)&&(i.visible=!1,n(a,i.getWorldPosition(new K)))})}let he=new Tn;if(f===`musician`){for(let e=0;e<3;e++){let t=new X,n=[`#ffca4e`,`#ff6582`,`#48cbe6`][e];t.ball(n,0,0,0,.126,.096,.07),t.rod(n,[.09,0,0],[.09,.36,0],.032),t.rod(n,[.09,.36,0],[.254,.302,0],.045);let r=t.build(!0);r.rotation.set(-.57,0,-.17),he.add(r)}e.add(he)}let ge=new X;for(let e=0;e<58;e++){let t=nd*e/58;ge.ball(`#ffb22f`,c.x+Math.cos(t)*(c.rx+1),.31,c.z+Math.sin(t)*(c.rz+1),.063)}let _e=ge.build(!0);_e.material.transparent=!0,_e.material.depthWrite=!1,e.add(_e);let ve=l.map(({x:t,z:n},r)=>{let i=np();return i.root.position.set(t,.11,n),i.root.rotation.y=r?-.48:.53,i.root.add(fd(1.58,1.23,.7)),i.root.visible=!1,e.add(i.root),{...i,hat:{x:t,z:n-1.05},near:!1}});function ye(e,t){if(!k.matches){S.firs.brush(e,t);for(let n of ve){if(!n.root.visible||n.root.scale.x<1)continue;let r=n.root.position,i=Math.min(Zd(r,e,t),Zd(n.hat,e,t)+.35);i<1?(n.near&&e!==t||n.nudge(Math.sign(t.x-e.x)||Math.sign(r.x-t.x)||1),n.near=!0):i>1.17&&(n.near=!1)}}}let be=l.map(({x:t,z:n})=>{let r=new X;r.ball(`#eaf7ff`,0,.04,0,.47,.23,.49),r.ball(`#edf9ff`,.2,.12,.17,.27,.15,.25);let i=r.build();return i.position.set(t,.148,n),e.add(i),i}),xe=-1,Se=0,Ce=[],we=!1,Te=0,B=0,Ee=0,De=[],Oe=-1,V,ke=[],H=new Set;function Ae(){if(Se===0)return[a[0]];if(Se===3)return[i.tree];if(Se===1&&wd(i))return b;let e=ue.sites.filter((e,t)=>fe[t].root.visible);return Se===1&&p&&f===`keeper`&&e.push(y[0]),e.length?e:[i.tree]}function je(e){k.matches||(B=Math.max(B,e),Ee=0)}function Me(){I.clear(),ie.clear(),ae.reset(),S.firs.reset();for(let e of ve)e.near=!1,e.reset();B=0,xe=-1,Oe=-1,we=!1,ke=[],H.clear(),he.visible=!1,Te=0,ce.forEach(e=>e.visible=!1),le.forEach((e,t)=>{e.walked=0,e.cheer.reset(),e.side=1,e.trip=``,e.delivered=!1,e.waiting=0,e.revision=-1,e.route=[],e.action=`idle`,e.at=0,e.model.setCargo(t<d&&!p?.guests.includes(t)),e.angle=t<d?a[t].angle:0;let n=e.origin.x+(t<d?.68*Math.cos(e.angle)+.265*Math.sin(e.angle):0),r=e.origin.z-(t<d?.68*Math.sin(e.angle)-.265*Math.cos(e.angle):0);e.root.position.set(n,O.at({x:n,z:r}),r),e.root.rotation.y=e.angle,e.root.visible=t<d})}function Ne(e,t,n){let r=le[e];r.route=t,r.at=0,r.trip=n,r.waiting=0,r.action=`idle`}function Pe(e,a,o){if(r.revision===Oe&&V){n.update({...V,canUndo:e});return}Oe=r.revision,O.update(r);let b=Ce,w=Mp(r,T),{paths:E,visits:D}=w,k=v;v=Fp(r,T[0],w);let A=Pm(r,L);_=Ip(g,w.stage,v)+(A[se]?3:0);let j=w.stage===3?ee:v.lamps;S.setLights(j,a),P(a,w.stage===3);let M=f===`postman`?w.jobs.findIndex((e,t)=>e.length&&!ke[t]?.length):-1;ke=w.jobs,De=w.connected,Ce=w.lap,Se=w.stage,V=Np(r,w,e);let N=Se>xe&&xe>=0,F=!p&&i.task===`friends`&&Se>=1?2:+(r.area>=9)+ +(r.area>=26),te=V.benchFound;if(R.refresh(A,a,te,j),oe?.refresh(w,a),h&&Se===2&&xe!==2&&ae.waitAt(p.final[0]),Se===3&&xe!==3){let e=p?w.homePath:E[m].slice().reverse();ae.start(e,a)}if(!a&&k){let e=!1;v.lamps.forEach((t,n)=>{t&&!k.lamps[n]&&(ie.ignite(i.lamps[n]),e=!0)}),e&&!N&&M<0&&!o&&t.chime(0),v.tree&&!k.tree&&E[0].length&&ie.trace(E[0]);for(let e=1;e<d;e++)De[e]&&!k.homes[e]&&ie.trace(E[e].slice().reverse())}let ne=``;if(!we&&te&&(ne=Z(`Под снегом нашлась скамейка!`,`A bench under the snow!`)),F>Te&&(ne=Z(`Из сугроба вырос снеговик!`,`A snowman popped out of a snowdrift!`)),M>=0&&(ne=Z(`Первое письмо в пути!`,`The first letter is on its way!`)),N){let e={lap:Z(`Вокруг пруда можно гулять!`,`Now we can walk all the way around the pond!`),bench:Z(`У скамейки снова встречаются соседи!`,`The neighbors are meeting by the bench again!`),friends:Z(`Пора фотографироваться со снеговиками!`,`Time for a photo with the snowmen!`),shore:Z(`Все дорожки к пруду открыты!`,`All the paths to the pond are clear!`)},t={baker:Z(`Пекарь несёт пирог к ёлке!`,`The baker is bringing a pie to the tree!`),postman:Z(`Оба письма дойдут к празднику!`,`Both letters will arrive in time!`),skater:Z(`Фигуристка спешит на лёд!`,`The skater is heading for the ice!`),keeper:Z(`На мосту зажглись огни!`,`The bridge is lit!`),musician:Z(`Скоро заиграет музыка!`,`The music will start any moment!`)},n={baker:[Z(`Пекарь несёт пирог. Зовём соседей?`,`The pie is on its way. Shall we invite the neighbors?`),Z(`У калитки зажёгся огонёк…`,`A little light flickers by the gate…`),Z(`В окошке оставили свет…`,`Someone left a light on…`)],postman:[Z(`Письма в пути. А где посылка?`,`The letters are on their way. Where’s the parcel?`),Z(`На бирке нарисовано светлое окно!`,`Someone drew a glowing window on the tag!`),Z(`Уже слышно, как скрипят полозья…`,`Hear the sleigh runners creak…`)],keeper:[Z(`Мост светится! А на берегах темно…`,`The bridge is lit! The riverbanks are still dark…`),Z(`На другом конце улицы кто-то ждёт…`,`Someone is waiting at the end of the street…`),Z(`Огоньки добрались до самого дома.`,`The lights lead all the way home.`)],musician:[Z(`А где же барабан и колокольчик?`,`Where are the drum and the bell?`),Z(`Для концерта всё готово!`,`All set for the concert!`),Z(`Соседи спешат на первые аккорды.`,`The first notes bring the neighbors out.`)],skater:[Z(`Пора на лёд!`,`Time to skate!`),Z(`Кто ещё хочет на каток?`,`Who else wants to skate?`),Z(`На льду зажигаются звёзды!`,`Stars are lighting up the ice!`)]};ne=p?n[f][Se-1]:Se===3?n.baker[2]:Se===1?t[f]:e[i.task],Se===3&&!a&&je(8)}if(!a&&o?(n.toast(Z(`Достижение «Чистый двор» · +1 звезда`,`Spotless Yard unlocked · +1 star`)),t.chime(4),je(4)):!a&&ne&&(t.chime(N?Se:0),n.toast(ne),(!p||Se<2||!N)&&ie.burst(N?Se===2?i.task===`bench`?u:i.task===`friends`?l[1]:c:Se===1?y[0]:s:M>=0?y[M]:F>Te?l[F-1]:u)),xe=Se,we=te,Te=F,S.bench.cover.visible=!we,C.show(Se,a),ve.forEach(({root:e},t)=>{be[t].visible=t>=F,be[t].scale.y=1+.95*rd(t===0?r.area/9:(r.area-9)/17),!e.visible&&t<F&&e.scale.setScalar(a?1:.01),e.visible=t<F}),E.forEach((e,n)=>{let i=le[n];if((n!==0||f===`baker`)&&!p?.guests.includes(n)&&De[n]&&!i.delivered&&i.trip!==`delivery`){let o=r.near(i.root.position,.25),c=i.trip===`walk`&&o>=0?r.route(Xd(o),s):[];Ne(n,[...c.length?c:e,x[n]],`delivery`),!a&&!N&&(ie.burst(T[n],1.2),t.chime(0))}}),p&&p.guests.length&&p.guests.forEach((e,t)=>{let n=w.finals[t],r=le[e];if(!n?.length||r.trip)return;let i=n.slice().reverse();f===`musician`?(i.push({x:u.x+(t?.64:-.64),z:u.z+1.25}),Ne(e,i,`concert`)):Ne(e,i,`rink`)}),Ce.length&&!(p&&f===`skater`)&&(!b.length||le[d].trip!==`lap`))for(let e=d;e<d+2;e++){let t=Ce.length-1,n=e===d?0:Math.floor(t*.51),r=Ce.slice(n,t).concat(Ce.slice(0,n+1)),i=le[e];i.root.position.set(r[0].x,.04,r[0].z),i.root.visible=!0,Ne(e,r,`lap`)}if(!p&&!Ce.length&&Se>=2&&i.task!==`lap`)for(let e=0;e<2;e++){let t=d+e,n=le[t];if(n.root.visible)continue;let r=D[i.task===`shore`?e*2:e%D.length].slice();r.length&&(n.root.position.set(s.x,.04,s.z),n.root.visible=!0,i.task===`bench`&&r.push({x:u.x+(e?-.36:.36),z:u.z+.18}),Ne(t,r,i.task),n.waiting=e*.79)}let re=ue.active(w);fe.forEach((e,t)=>e.root.visible=re[t]),z=ue.sites.filter((e,t)=>t>d&&re[t]),_e.visible=Se===1&&wd(i)&&V.count===4,n.update(V)}function Fe(e){let t=le[e];if(!(e>=d||p?.guests.includes(e)||t.at<t.route.length||t.waiting>0)){if(e===0&&f!==`baker`){let e=ke.findIndex((e,t)=>e.length&&!H.has(t));e>=0&&(H.add(e),Ne(0,ke[e],`errand`))}else if(t.delivered&&(t.trip===`visit`||t.trip===`sit`))Ne(e,[...t.route.slice().reverse(),x[e]],`home`);else if(t.delivered){if(t.revision===r.revision)return;t.revision=r.revision;let n=[l[0],u,l[1],l[0],u],a=n[e%n.length],o=a===u;if(i.task===`bench`&&o||i.task===`friends`&&!o||e>=5&&o||(o?!we:Te<=l.indexOf(a)))return;r.flood(s);let c=r.near(o?{x:a.x,z:a.z+.63}:a,1.31,!0);if(c<0)return;let d=r.pathTo(c);d.length>4&&(o&&d.push({x:a.x+(e===1?-.36:.36),z:a.z+.18}),Ne(e,d,o?`sit`:`visit`))}else if(!De[e]&&t.revision!==r.revision){t.revision=r.revision;let n=r.farthest(t.origin);n.length>14&&Ne(e,n.concat(n.slice(0,-1).reverse()),`walk`)}}}function Ie(e){let n=le[e];if(n.trip===`concert`)n.action=`dance`,n.angle=0,n.cheer.start();else if(n.trip===`rink`){let t=p.guests.indexOf(e);Ne(e,Array.from({length:85},(e,n)=>{let r=(t?-1:1)*nd*n/84;return{x:c.x+i.side*c.rx*(t?.66:.86)*Math.cos(r),z:c.z+c.rz*(t?.59:.78)*Math.sin(r)}}),`skate`),n.action=`skate`}else if(n.trip===`lap`||n.trip===`skate`)n.at=1;else if(n.trip===`errand`)ie.burst(n.root.position,1.15),n.cheer.start(),n.angle=0,n.action=`wave`,n.model.setCargo(!1),f===`postman`?(Ne(0,n.route.slice().reverse(),`post`),n.action=`wave`,n.waiting=.86):f===`skater`?(Ne(0,Array.from({length:97},(e,t)=>{let n=nd*t/96;return{x:c.x+i.side*c.rx*.78*Math.cos(n),z:c.z+c.rz*.49*Math.sin(2*n)}}),`skate`),n.action=`skate`):f===`musician`&&(n.action=`play`,he.position.copy(n.root.position),he.visible=!0,t.chime(5));else if(n.trip===`post`)n.model.setCargo(H.size<ke.length),n.angle=a[0].angle,n.action=`wave`;else if(e>=d){if(n.cheer.start(),n.trip===`bench`&&(n.action=`rest`,n.angle=0),n.trip===`friends`){let t=l[e-d];n.action=`photo`,n.angle=Math.atan2(t.x-n.root.position.x,t.z-n.root.position.z)}n.trip===`shore`&&(n.action=`wave`,n.angle=0)}else{if(n.trip===`delivery`&&(ce[e].visible=!0,n.delivered=!0,n.model.setCargo(!1),ie.burst(n.root.position,.91),n.cheer.start()),n.trip===`sit`)n.action=`rest`,n.angle=0;else if(n.trip===`visit`){let t=l[+(e%5==2)];n.action=`photo`,n.angle=Math.atan2(t.x-n.root.position.x,t.z-n.root.position.z)}else n.action=Se===3?`dance`:`wave`,n.angle=e<d&&!n.delivered?a[e].angle:0;n.waiting=4.2+e*.55}}let Le=1;function Re(e,t,r){F(e,t),S.firs.animate(e,t),R.animate(e,t),oe?.animate(e,t);let i=ae.active;ae.animate(e,t),i&&!ae.active&&n.toast(Z(`Все дома. Свет оставим включённым.`,`Everyone’s home. Let’s leave a light on.`)),re(e,t),te?.glitter.visible&&(O.animate(e),te.animate(e)),C.twinkle(e,t),Le=k.matches?Number(!r):rd(Le+t*(r?-1.6:8)),_e.visible&&(_e.material.opacity=Le*(.7+.22*Math.sin(e*3.3)));for(let n of ve){if(!n.root.visible)continue;let r=n.root.scale;r.x<1&&r.setScalar(Math.min(1,r.x+t*2.46)),n.animate(e,t)}!A&&k.matches&&(B=0,ie.clear()),A=k.matches,ie.update(t),S.tree.halo.material.opacity=.8+(k.matches?0:Math.sin(e*2.7)*.09),B&&!ae.active&&(Ee-=t)<=0&&(ie.burst({x:Math.sin(B*1.37)*7.4,z:-2.3+Math.sin(B*7.33)*1.1},5.65,!0),Ee=.86,B--);for(let t of fe)t.root.visible&&(t.root.scale.setScalar(Le),t.update(e));he.visible&&he.children.forEach((t,n)=>{let r=(e*.56+n/3)%1;t.position.set((n%2?1:-1)*(.44+r*.6),1.14+1.62*r,.05),t.scale.setScalar(Math.sin(Math.PI*r))});for(let n=0;n<le.length;n++){let r=le[n],i=r.root.position;if(!r.root.visible)continue;r.waiting-=t,Fe(n);let a=r.trip===`skate`?2.92:r.trip===`errand`||r.trip===`post`?2.1:n>=d?1.26:1.57+n*.059,o=r.waiting>0?0:t*a;for(;r.at<r.route.length&&o>0;){let e=r.route[r.at],t=Q(i,e);if(t>0){r.angle=Math.atan2(e.x-i.x,e.z-i.z);let n=Math.min(t,o);i.x+=(e.x-i.x)*n/t,i.z+=(e.z-i.z)*n/t,r.walked+=n,r.walked>.23&&(r.walked=0,r.side*=-1,I.add(i,O.at(i),r.angle,r.side))}o>=t&&++r.at===r.route.length&&Ie(n),o-=t}let s=r.at<r.route.length&&r.waiting<=0;!s&&Se===3&&r.delivered&&r.trip!==`visit`&&r.trip!==`sit`&&(r.action=`dance`);let c=r.angle-r.root.rotation.y;r.root.rotation.y+=Math.atan2(Math.sin(c),Math.cos(c))*rd(11*t);let l=r.trip===`skate`?.119:O.at(i)+(r.action===`rest`?.03:.014);i.y+=(l-i.y)*rd(23*t);let u=n<d&&fe[n].root.visible&&r.trip===``&&!s&&Se<3;r.model.animate(e,s,u?`wave`:r.action),r.cheer.update(i,t)}}return{trails:r,doors:T,requester:le[0].root.position,roofLantern:E,allowance:()=>_,restoreStars:pe,collectStars:me,setLantern:ne,refresh:Pe,reset:Me,animate:Re,cameraFocus:Ae,effects:ie,snow:O,activeStops:()=>z,brush:ye,digSites:de,approach:R.approach,destinations:y,landmarks:D,stage:()=>Se}}var Dh={street:{title:[`Почтовая улица`,`Пряничный ряд`,`Северный проспект`],size:[16.95,9.94],tree:[0,1.65],pond:[8.4,3.42,2.64,1.86],bench:[-2.7,6.05],lots:[[-12.4,-5.84,.18],[-7.43,-6.13,.08],[-2.49,-6.18,.02],[2.49,-6.18,-.02],[7.43,-6.13,-.08],[12.4,-5.84,-.18],[-11.9,3.55,.46],[-6.33,3.8,.22]]},river:{title:[`Мост фонарей`,`Два берега`,`Синяя речка`],size:[16.3,11.6],tree:[-8.52,-.66],pond:[6.9,4.84,2.24,1.66],bench:[10.98,-.83],lots:[[-11.43,-6.34,.33],[-5.62,-6.86,.12],[5.66,-6.75,-.1],[11.37,-6.35,-.38],[-11.78,4.36,.51],[-5.54,4.89,.22],[11.98,3.83,-.5]]},corner:{title:[`Музыкальный переулок`,`Еловый поворот`,`Улица колокольчиков`],size:[16.55,12.06],tree:[-3.02,-2.13],pond:[-1.12,6.48,2.26,1.65],bench:[-6.68,6.33],lots:[[-12.18,-7.94,.49],[-6.21,-8.13,.14],[0,-8.21,.05],[6.12,-8.12,-.13],[12.05,-7.46,-.48],[-12.2,-.58,.81],[-11.69,6.85,.51]]},rink:{title:[`Серебряный каток`,`Хрустальный лёд`,`Озёрная площадь`],size:[16.94,12.45],tree:[-5.25,-2.45],pond:[1.73,1.34,4.16,2.77],bench:[1.16,7.72],lots:[[-3.51,-8.28,.19],[3.53,-8.3,-.22],[-9.39,-4.73,.45],[9.45,-4.76,-.53],[-11.03,1.97,.6],[11.09,2,-.58],[-5.95,6.58,.31]]}},Oh=[`street`,`river`,`corner`,`rink`,`village`],kh={street:`postman`,river:`keeper`,corner:`musician`,rink:`skater`};function Ah(e){return e===1?`village`:Oh[(e-2)%Oh.length]}function jh(e,t,n,r){let i=Ah(e);if(i===`village`)return null;let a=Dh[i],o=Math.floor((e-2)/Oh.length),s=r()<.5?-1:1,c=(e,t)=>e+(r()*2-1)*t,l=([e,t],n)=>({x:s*c(e,n),z:c(t,n)}),u=a.lots.slice();o%2&&(i===`street`&&u.splice(0,6,[-12.25,-5.22,.3],[-6.93,-6.21,.2],[-1.95,-6.86,.08],[4.66,-6.58,-.16],[11.3,-5.15,-.3]),i===`corner`&&u.push([8.18,-.83,-.48]),i===`rink`&&u.push([6.12,6.86,-.37]),i===`river`&&(u[0]=[-11.67,-4.94,.6],u[1]=[-5.37,-7.41,.21],u[2]=[5.36,-7.44,-.17],u[3]=[11.77,-5.58,-.42]));let d=l(i===`street`&&o%2?[1.32,1.68]:a.tree,.18),f={...l(a.pond,.23),rx:c(a.pond[2],.16),rz:c(a.pond[3],.13)},p=u.map(e=>({...l(e,.23),angle:s*c(e[2],.065)})),m=kh[i];o%2&&(i===`street`||i===`corner`)&&(m=i===`street`?`musician`:`postman`),m===`musician`&&n===`bench`&&(n=`friends`);let h=e=>e[Math.floor(r()*e.length)],g=h(i===`river`?[0,1,4,5]:i===`rink`?[1,3,5]:[3,4]),_=[g];m===`postman`&&_.push(g-1,h(i===`street`?[p.length-2,p.length-1]:[5,6]));let v=p.filter((e,t)=>!_.includes(t));for(let e=v.length-1;e>0;e--){let t=Math.floor(r()*(e+1));[v[e],v[t]]=[v[t],v[e]]}return{number:e,seed:t,layout:i,side:s,hero:m,task:n,title:a.title[o%a.title.length],rx:a.size[0],rz:a.size[1],houses:[..._.map(e=>p[e]),...v],tree:d,plaza:{x:d.x,z:d.z+2.4},pond:f,shore:Array.from({length:4},(e,t)=>({x:f.x+(f.rx+1)*Math.cos(t*Math.PI/2),z:f.z+(f.rz+1)*Math.sin(t*Math.PI/2)})),bench:l(a.bench,.27),men:[],lamps:[],pines:[]}}function Mh(e){let{level:t}=e,{hero:n,plaza:r,tree:i,lamps:a,side:o,houses:s}=t,c=s.map(vd),l=yd(t)[0];if(n===`baker`)return{home:1,second:c.slice(1),origin:r,final:[{x:-2.7,z:7.85}],guests:[],lamps:[]};let u=c.map((e,t)=>t).slice(n===`postman`?3:1),d=e=>Math.abs(c[e].x)+Math.abs(c[e].z+5)+(Q(c[e],l)<4?12:0);u.sort((e,t)=>d(e)-d(t));let f=u[0],p={home:f,origin:l,second:[],final:[c[f]],guests:[],lamps:[]};if(n===`skater`||n===`musician`){let e=u.slice(1).sort((e,t)=>Q(c[e],l)-Q(c[t],l))[0];if(p.guests=[f,e],p.final.push(c[e]),n===`skater`)return p.second=t.shore,p}let{solid:m,open:h}=e;for(let e=0;e<Gd;e++)h[e]=+(!m[e]&&!m[e-1]&&!m[e+1]&&!m[e-289]&&!m[e+289]);if(e.flood(r),n===`keeper`){p.origin=r;for(let n of[-1,1]){let o=a.flatMap((a,o)=>{if(!o||a.x*n<=0||Q(a,r)<2.6)return[];let l=e.near({x:a.x,z:a.z+.6},.3,!0);if(l<0)return[];let u=(e,t,n,r)=>Math.abs(e-a.x)<n&&t>a.z+.6&&t<a.z+r;if(u(i.x,i.z,2.5,6.4)||s.some(e=>u(e.x,e.z,2.45,5.85))||t.pines.some(([e,t,n])=>u(e,t,.38*n+.37,n+1)))return[];let d=Math.min(Q(a,r),Q(a,c[0]),Q(a,c[f]))-.39*Math.abs(a.x);return[{index:o,p:Xd(l),score:d}]}).sort((e,t)=>t.score-e.score)[0];o&&(p.lamps.push(o.index),p.second.push(o.p))}}else{let l=n=>{let o=1/0,l=n;for(let u=-4;u<=8;u+=.5)for(let d=-13;d<=13;d+=.5){let f={x:d,z:u};if(e.parent[Yd(f)]<0||!e.hasSnow(Yd(f))||Q(f,r)<2.3||c.some(e=>Q(f,e)<2.4)||Math.abs(d-i.x)<2.5&&u<i.z+1&&u>i.z-6||s.some(e=>Math.abs(e.x-d)<2.65&&e.z>u-1.7&&e.z<u+5.4)||a.some(e=>Math.abs(e.x-d)<1.05&&e.z>u-1&&e.z<u+2.9)||t.pines.some(([e,t,n])=>Math.abs(e-d)<1.35&&t>u-1&&t<u+n)||[t.bench,...t.men].some(e=>Q(f,e)<1.9)||p.second.some(e=>Q(f,e)<4))continue;let m=Q(f,n);m<o&&(o=m,l=f)}Number.isFinite(o)&&p.second.push(l)};n===`postman`?(l({x:4.8*o,z:1.7}),p.origin=p.second[0]):(l({x:-4.5*o,z:1.2}),l({x:5.5*o,z:-1.6}))}return e.reset(),p}function Nh(e){return e=Math.imul(e^e>>>16,2146121005),e=Math.imul(e^e>>>15,2221713035),(e^e>>>16)>>>0}var Ph=[`Мандариновый двор`,`Снежная слобода`,`Лисья опушка`,`Еловый переулок`,`Мятный посёлок`,`Клюквенная горка`,`Тихий берег`,`Звёздный мыс`,`Пряничный ряд`,`Вишнёвый сад`,`Лунная поляна`,`Синичкино`,`Иней на крышах`,`Снегири`,`Медовый уголок`,`Зимняя сказка`,`Серебряный бор`,`Сонная роща`,`Малиновый мыс`,`Южный склон`],Fh=class extends Error{},Ih=[`bench`,`friends`,`shore`,`lap`];function Lh(e,t,n,r=!1){let i=Nh(t^Nh(e)^Nh(n*797))||1,a=i,o=()=>Nh(a=a+2654435769|0)/4294967296,s=(e,t)=>e+t*(2*o()-1),c=e=>{for(let t=e.length-1;t>0;t--){let n=Math.floor((t+1)*o()),r=e[t];e[t]=e[n],e[n]=r}return e},l=Ih[(e-2)%4],u=!r&&jh(e,i,l,o);function d(){let r=(e+Math.floor((e-2)/4)+Nh(t)+Math.floor(n/6))%4,a=(e+Math.floor(e/3)+t)%2==0?-1:1,u=r===0||r===2,d={x:u?s(0,.63):a*s(3.21,.48),z:s(u?-1.42:-.54,.66)},f={x:d.x,z:d.z+2.4},p={x:r===3?s(0,.42):-a*s(4.53,.39),z:s(r===3?5.26:3.72,.47),rx:s(2.26,.24),rz:s(1.63,.18)};r===3&&(d.z-=1.17,f.z-=1.17),r===1&&(p.x=-a*s(4.86,.34),p.z=s(-1.04,.26),d.z=s(-.1,.42),f.z=d.z+2.4);let m={layout:`village`,hero:`baker`,side:a,number:e,title:Ph[(t%Ph.length+e*7)%Ph.length],seed:i,task:l,rx:s(16,.4),rz:s(11.62,.35),houses:[],tree:d,plaza:f,pond:p,shore:Array.from({length:4},(e,t)=>({x:p.x+(p.rx+1)*Math.cos(t*Math.PI/2),z:p.z+(p.rz+1)*Math.sin(t*Math.PI/2)})),bench:{x:0,z:0},men:[],lamps:[],pines:[]},h=(e,t,n)=>{m.houses.push({x:s(e,.31),z:s(t,.33),angle:s(n,.095)})};if(u){let e=s(5.41,.2);for(let t of[-1.5,-.5,.5,1.5])h(e*t,-7.77+.8*Math.abs(t),-t*.205)}else for(let e of[-1,0,1])h(7.34*e,-7.61+.82*Math.abs(e),-e*.33);for(let e of[-1,1]){if(h(11.21*e,-2.16,-e*.64),r===0&&a!==e&&o()<.59)continue;if(r===2&&e===a){h(5.42*e,.93,-e*.34);continue}let t=r===1&&e!==a?8.23:r===3?8.68:9.83;h(e*s(t,.48),5.24,-e*(t>7?.68:.38))}return r===3&&h(-a*4.35,-.67,a*.33),c(m.houses),{level:m,bank:r===3?-a:a,split:r===3}}let{level:f,bank:p,split:m}=u?{level:u,bank:u.side,split:!1}:d(),{tree:h,plaza:g,pond:_,side:v}=f,y=f.houses.map(vd),b=e=>f.houses.every(t=>!(Math.abs(t.x-e.x)<2.13&&t.z>e.z+1&&t.z<e.z+5.25));if(y.some(e=>!b(e))||f.shore.some(e=>!b(e)))throw new Fh;let x=[{p:h,size:2.08},{p:g,size:1.55}];function S(e,t){return Qd(e.x,e.z,f)>.878-t*.05||f.layout===`river`&&Math.abs(e.x-bd(e.z))<2.85+t||Math.hypot((e.x-_.x)/(_.rx+1.51+t),(e.z-_.z)/(_.rz+1.51+t))<1||x.some(n=>Q(e,n.p)<t+n.size)||y.some(n=>Q(e,n)<1.12+t)?!1:f.houses.every(n=>Rh(n,e)>t+.23)}function C(e,t){return x.push({p:e,size:t}),e}function w(e,t){let n=e=>{if(!S(e,t)||!b(e))return!1;if(!u)return!0;let n={x:e.x,z:e.z+.83};return!b(n)||Math.abs(h.x-e.x)<1.94&&n.z<h.z&&n.z>h.z-5.5?!1:!f.lamps.some(t=>Math.abs(t.x-e.x)<1&&t.z>e.z&&t.z<e.z+4)};for(let r of e)if(n(r))return C(r,t);for(let e=0;e<200;e++){let e=u?{x:s(0,12.5),z:s(1.3,7)}:{x:s(0,7.23),z:s(3,5.25)};if(n(e))return C(e,t)}throw new Fh}if(u){C(f.bench,1.32),f.layout===`river`&&f.lamps.push(C({x:f.side*3.42,z:-.83},.56));for(let e of yd(f))x.push({p:e,size:.73})}else f.bench=w(c([{x:p*s(5.2,.85),z:s(4.67,.67)},{x:p*s(3.38,.68),z:s(6.1,.53)},{x:p*s(5.11,.7),z:s(2,.62)}]),1.32);f.men=[w([...f.layout===`river`?[{x:7.33*v,z:-1.58}]:[],{x:p*s(5.76,.73),z:s(.63,1.4)},{x:-p*5,z:.7}],1.04),w([...f.layout===`river`?[{x:-11.89*v,z:-2.09}]:[],{x:m?v*5.2:s(0,.7),z:s(6.71,.96)},{x:p*6.37,z:5.52}],1.04)];let T=u?[...y,...yd(f),...Cd(f),g]:y;for(let e of Cd(f))x.push({p:e,size:.67});let E=e=>{S(e,.36)&&!T.some(t=>Math.abs(e.x-t.x)<.69&&e.z>t.z&&e.z<t.z+2.61)&&f.lamps.push(C(e,.7))};for(let e of[-1,1]){let t={x:h.x+1.74*e,z:h.z+1.81};Q(t,_)>3.95&&f.lamps.push(C(t,.53))}for(let e of[-1,1])E({x:f.bench.x+e*1.52,z:f.bench.z-.08});for(let e of f.houses){let t=vd(e);for(let n of c([-1,1])){let r={x:t.x+1.73*n*Math.cos(e.angle)+.47*Math.sin(e.angle),z:t.z-1.73*n*Math.sin(e.angle)+.47*Math.cos(e.angle)};if(S(r,.37)){E(r);break}}}for(let e=0;e<36&&f.lamps.length<10;e++)E({x:s(0,10),z:s(.4,7.8)});for(let e=0;e<175&&f.pines.length<11;e++){let e={x:s(0,13),z:s(0,9.23)},t=e.z>3?s(1.74,.44):s(2.31,.91),n=.31*t;S(e,n)&&!T.some(r=>Math.abs(e.x-r.x)<1.2+n&&e.z>r.z-.7&&e.z<r.z+t*1.14+.44)&&(Q(e,g)<2.57||Math.abs(e.x-h.x)<2.5&&e.z>h.z&&e.z<g.z+2||(C(e,n),f.pines.push([e.x,e.z,t])))}return f}function Rh(e,t){let n=t.x-e.x,r=t.z-e.z,i=Math.cos(e.angle),a=Math.sin(e.angle);return Math.hypot(Math.max(0,Math.abs(n*i-r*a)-1.75),Math.max(0,Math.abs(n*a+r*i)-1.41))}function zh(e){let t=e.level,n=[...t.houses.map(vd),...yd(t),...t.shore,...Cd(t),{x:t.bench.x,z:t.bench.z+.74},...t.men.map(e=>({x:e.x,z:e.z+.83}))];for(let t=0;t<Gd;t++){let n=e.solid;e.open[t]=+(!n[t]&&!n[t+1]&&!n[t-1]&&!n[t-289]&&!n[t+289])}e.flood(t.plaza);let r=n.every(t=>e.parent[Yd(t)]>=0);if(e.reset(),!r)return!1;for(let n=0;n<110;n++){let r=2*Math.PI*n/110;e.dab({x:t.pond.x+(t.pond.rx+1)*Math.cos(r),z:t.pond.z+(t.pond.rz+1)*Math.sin(r)})}let i=e.lap().length>0;return e.reset(),i}function Bh(e,t,n=!1,r=!0){let i=r&&!n&&e<=5;if(e===1){let e=i?{..._d}:_d,t=new nf(e.houses.map(vd),e);return i&&(e.story=Mh(t)),{level:e,trails:t}}for(let r=0;r<24;r++){let a;try{a=Lh(e,t,r,n)}catch(e){if(e instanceof Fh)continue;throw e}let o=new nf(a.houses.map(vd),a);if(zh(o)&&!(i&&(a.story=Mh(o),a.story.second.length<(a.hero===`postman`?1:2))))return{level:a,trails:o}}if(i&&t!==623495)return Bh(e,623495);let a={...Lh(3,623495,0,!0),number:e,task:Ih[(e-2)%4],seed:Nh(t^e)||1,title:Ph[(t%Ph.length+e*7)%Ph.length]};return{level:a,trails:new nf(a.houses.map(vd),a)}}var Vh=.62;function Hh(e,t){let n=new ka;n.moveTo(0,1),n.quadraticCurveTo(.1,.1,.76,0),n.quadraticCurveTo(.1,-.1,0,-1),n.quadraticCurveTo(-.1,-.1,-.76,0),n.quadraticCurveTo(-.1,.1,0,1);let r=new xo(n,5),i=new X,a=new X;for(let e=0;e<12;e++){let t=e*nd/12+.23,n=Math.cos(t),o=Math.sin(t),s=e%2?.92:1.22,c=e%2?.105:.21;i.add(r,e%2?`#ffad1b`:`#fff9bd`,n*s,o*s,0,[c,c,c]),i.ball(`#ffcf42`,n*s-o*.18,o*s+n*.18,0,.048),a.ball(e%2?`#ffefd4`:`#fcffff`,n*s,e%3*.08,o*s,e%2?.07:.105)}let o=i.build(!0),s=a.build(!0);for(let t of[o,s])t.material.transparent=!0,t.material.depthWrite=!1,t.renderOrder=5,e.add(t);return(e,n)=>{o.visible=e<.56,o.visible&&(o.quaternion.copy(t.quaternion),o.position.set(-.18,n+.52,0),o.scale.setScalar(.25+.78*(1-(1-rd(e/.48))**3)+e*.54),o.material.opacity=1-Y(.23,.56,e));let r=(e-Vh)/.38;if(s.visible=r>=0&&r<1,s.visible){let e=.32+r*.8;s.position.y=.08+1.18*r*(1-r),s.scale.set(e,1-r,e),s.material.opacity=1-Y(.33,1,r)}}}function Uh(e,t,n,r){let i=new Tn;i.visible=!1,e.scene.add(i);let a=Hh(i,e.camera),o=matchMedia(`(prefers-reduced-motion: reduce)`),s=new Tn,c=new X,l=`#ed2939`,u=`#fff2cd`,d=[-Math.PI/2,0,0];c.pole(`#a61b32`,0,.055,0,.33,.11,.403,32),c.pole(l,0,.47,0,.403,.72,.453,32),c.add(new wo(.224,.069,10,28),l,.51,.47,0,[1,1.1,1],[-.24,0,0]),c.add(new wo(.405,.017,8,32),`#ffd486`,0,.15,0,void 0,d),c.add(new wo(.423,.047,10,32),u,0,.838,0,void 0,d),c.pole(`#c47842`,0,.838,0,.398,.018,.398,32),c.pole(`#692c22`,0,.848,0,.357,.012,.357,32),c.box(u,-.142,.89,.045,.19,.158,.177,.04,[.15,.5,.18]),c.box(`#fffaf1`,.069,.88,-.125,.162,.16,.164,.04,[-.2,.18,.4]),c.box(`#ffc9ae`,.133,.89,.12,.16,.15,.149,.04,[-.12,-.26,.12]);let f=new ka;f.moveTo(0,-.2),f.bezierCurveTo(-.45,.12,-.12,.27,0,.105),f.bezierCurveTo(.12,.27,.45,.12,0,-.2);let p=new mo(f,{depth:.1,bevelThickness:.011,bevelSize:.009,bevelSegments:2});c.add(p,u,0,.47,.35),s.add(c.build());let m=new X;for(let e of[-1,1]){let t=new ca(Array.from({length:10},(t,n)=>{let r=n/9;return new K(.129*e+.062*Math.sin(nd*r+e),1+r*(.69-e*.105),0)}));m.add(new To(t,18,.032,6),`#fff9e7`,0,0,0)}let h=m.build(!0);h.material.transparent=!0,h.material.depthWrite=!1,s.add(h);let g=ud(0,.48,-.36,`#ffab33`,3.25,.78),_=new X;_.add(new bo(.682,.777,48),`#eb8124`,0,.045,0,void 0,d),_.add(new bo(.71,.762,48),`#fff7ab`,0,.051,0,void 0,d);let v=_.build(!0),y=fd(1.86,1.53,.79);y.position.y=.025,i.add(s,g,v,y);let b=0,x=0,S=0;function C(a,s){i.visible||(b=0),S=Wh(i,t,e,n,r,a,!o.matches&&b<Vh,s);let c=innerWidth/(e.camera.right-e.camera.left);x=S/(c*i.scale.y*e.camera.matrixWorld.elements[5])}function w(e){let n=o.matches;b===0&&document.querySelector(`dialog[open]`)&&(e=0),b=n?2:b+e;let r=n?0:b,i=Math.sin(r*3.1),c=rd(b/.235)-1,l=rd((b-.26)/.36),u=(.9+.1*Y(0,.18,b))*(1-l*l),d=Math.max(0,b-Vh),f=rd(d/.18),p=x*u+.64*f*(1-f),m=b<Vh?-.23+.32*Y(.16,Vh,b):.32*Math.exp(-4.1*d)*Math.sin(17.6*d+.285);s.position.set(-.06-.14*u,.068+p+.33*Math.abs(Math.sin(m)),0),s.rotation.set(-.11,.14*u,m),s.scale.setScalar(1+2.8*c**3+1.8*c**2),a(b,x);let _=1-Y(.07,.39,b);g.position.y=p+.48,g.scale.setScalar(3.25+1.35*_),g.material.opacity=.74+.14*i+.55*_,y.material.opacity=.79-.51*u,v.scale.setScalar(1+.09*i+.32*Math.sin(Math.PI*rd(d/.35))),S&&b>=Vh&&(t.style.removeProperty(`--rise`),S=0),h.position.x=.056*Math.sin(r*2.6),h.position.y=.046*Math.sin(r*2.1),h.material.opacity=.71+.14*Math.cos(r*2.1)}return{root:i,place:C,animate:w,center:()=>s.localToWorld(new K(0,.5,0))}}function Wh(e,t,n,r,i,a,o,s){let{level:c}=r,l=document.getElementById(`yard-frame`).getBoundingClientRect(),u=innerWidth/(n.camera.right-n.camera.left),d=Math.max(43,Math.min(87,u*1.46)),f=d/(u*1.46),p=Math.min(.25*l.height,d*.6+31),m=Math.min(l.bottom-p,innerHeight-Math.min(innerHeight*.32,190)),h=Math.max(l.top,Math.min(innerHeight*.2,78))+d*.7,g=o?Math.max(0,Math.min(d*1.38,96,l.height*.2,m-h)):0,_=Math.min(m,Math.max(l.top+p,Math.min(innerHeight*.32,132),h+g)),v=l.left+58,y=l.right-58,b=.6*f,x=()=>{let t=e.position.clone();return t.y+=b,t.project(n.camera),{x:(1+t.x)*innerWidth/2,y:(1-t.y)*innerHeight/2}},{x:S,y:C}=x();if(!e.visible||S<v||S>y||C<_||C>m){let t=1/0,r=new K(a.x,.15,a.z).project(n.camera),o={x:rd((1+r.x)*innerWidth/2,l.left,l.right),y:rd((1-r.y)*innerHeight/2,l.top,l.bottom)},p=rd(d*1.95,104,148);for(let r=0;r<=16;r++)for(let a=0;a<=24;a++){let l=v+(y-v)*a/24,h=_+(m-_)*r/16,x=n.ground(l,h,b+.16),S=(e,t,n,r=1.4)=>Math.abs(e.x-x.x)<t+.79*f&&e.z>x.z-r&&e.z<x.z+n,C=e=>Math.hypot(l-e.x,e.y-rd(e.y,h-g,h+d*.55)),w=Math.min(C(o),s?C(s):1/0),T=Math.hypot(l-(v+y)/2,h-(_+m)/2),E=(Math.abs(Math.hypot(o.x-l,o.y-h)-p)+.22*T+.25*Math.abs(h-o.y))/40;E+=Math.max(0,d*.5+48-w)*.45,ef(x.x,x.z,c)&&(E+=40),(c.houses.some(e=>S(e,2,5.2,2))||S(c.tree,2.13,6.1,2.2))&&(E+=60),c.pines.some(([e,t,n])=>S({x:e,z:t},.3*n,n+.45))&&(E+=24),(c.lamps.some(e=>S(e,.37,2.6))||c.men.some(e=>S(e,.57,1.7)))&&(E+=12),(Q(x,c.plaza)<1.2+f||S(c.bench,1,1.1))&&(E+=10),S(c.tree,2,6.1,2.2+g/u*1.4)&&(E+=3),i.at(x)<.1&&(E+=1.2),E>=t||(t=E,e.position.set(x.x,Math.max(.18,i.at(x)),x.z))}({x:S,y:C}=x())}return e.scale.setScalar(f),e.visible=!0,t.style.left=S+`px`,t.style.top=C+`px`,t.style.width=t.style.height=d+`px`,g?t.style.setProperty(`--rise`,-g+`px`):t.style.removeProperty(`--rise`),t.hidden=!1,g}var Gh=`cozywintr.series.v1`,Kh=`cozywintr.courtyard.v1`,qh=new Map,Jh=Symbol(`last persisted series`);function Yh(e){try{return localStorage.getItem(e)}catch{return}}function Xh(e){return qh.get(e)??Yh(e)}function Zh(e,t){try{return localStorage.setItem(e,t),qh.delete(e),!0}catch{return qh.set(e,t),!1}}function Qh(e){try{return JSON.parse(e??`null`)}catch{return null}}function $h(e){return Qh(Xh(e))}function eg(e){return e===0||e===1||e===2}function tg(){let e=$h(Gh);return e!=null&&!eg(e.bestStage)}function ng(){let e=Yh(Gh),t=Qh(qh.get(`cozywintr.series.v1`)??e),n=t??$h(Kh),r=Number.isSafeInteger(t?.unlocked)&&t.unlocked>=1?t.unlocked:1,i=Number.isSafeInteger(t?.current)&&t.current>=1&&t.current<=r?t.current:1,a=new Set;if(Array.isArray(t?.bonuses))for(let e of t.bonuses)Number.isSafeInteger(e)&&e>0&&e<=r&&a.add(e);let o=new Map;if(Array.isArray(t?.lanterns))for(let e of t.lanterns){if(!Array.isArray(e))continue;let[t,n]=e;Number.isSafeInteger(t)&&t>0&&t<=r&&typeof n==`boolean`&&o.set(t,n)}let s=new Map;if(Array.isArray(t?.refills))for(let e of t.refills){if(!Array.isArray(e))continue;let[t,n]=e;if(!Number.isSafeInteger(t)||t<1||t>r||!Array.isArray(n))continue;let i=n.filter(e=>Number.isSafeInteger(e?.after)&&e.after>0&&Number.isFinite(e.credit)&&e.credit>0);i.length&&s.set(t,i)}let c=new Map;if(Array.isArray(t?.starTurns))for(let e of t.starTurns){if(!Array.isArray(e))continue;let[t,n]=e;!Number.isSafeInteger(t)||t<1||t>r||!Array.isArray(n)||c.set(t,n.map(e=>Number.isSafeInteger(e)&&e>0?e:0))}return{[Jh]:e,pathRevision:Number.isSafeInteger(t?.pathRevision)?t.pathRevision:0,unlocked:r,current:i,bestStage:eg(t?.bestStage)?t.bestStage:0,playMs:Number.isFinite(t?.playMs)&&t.playMs>=0&&t.playMs<=2**53-1?t.playMs:0,bonuses:a,lanterns:o,refills:s,starTurns:c,language:Ed(n?.language,globalThis.navigator?.languages??[]),cozy:n?.cozy===!0,seed:Number.isSafeInteger(t?.seed)?t.seed>>>0:crypto.getRandomValues(new Uint32Array(1))[0],soundOn:n?.soundOn!==!1,volume:Ef(n?.volume)}}function rg(e){let t=Yh(Gh);if(t===void 0||t===e[Jh])return!0;let n=Qh(e[Jh]),r=Qh(t);return!n||!Number.isFinite(r?.playMs)||JSON.stringify({...n,playMs:r.playMs})!==t?!1:(e.playMs=Math.max(e.playMs,r.playMs),e[Jh]=t,!0)}function ig(e,t){if(!rg(e))return!1;t&&qh.set(Gh+`.`+e.current,ug(e.current,t)),[...qh.keys()].some(e=>e!==`cozywintr.series.v1`)&&e.pathRevision++;let n=JSON.stringify({...e,bonuses:[...e.bonuses],lanterns:[...e.lanterns],refills:[...e.refills],starTurns:[...e.starTurns]});if(!Zh(`cozywintr.series.v1`,n))return!1;e[Jh]=n;for(let[e,t]of qh)Zh(e,t);return qh.size===0}function ag(e){if(!rg(e))return!1;qh.clear();let t=Gh+`.`;try{for(let e of Object.keys(localStorage))(e===Kh||e.startsWith(t)&&/^\d+$/.test(e.slice(20)))&&localStorage.removeItem(e)}catch{}e.current=e.unlocked=1,e.bestStage=e.playMs=0,e.bonuses.clear(),e.lanterns.clear(),e.refills.clear(),e.starTurns.clear();let n=crypto.getRandomValues(new Uint32Array(1))[0];return e.seed=n===e.seed?n+1>>>0:n,!0}function og(e){return e.map(e=>e.map(e=>String.fromCharCode(Math.round(e.x*1e3)+18001,Math.round(e.z*1e3)+14001)).join(``)).join(`\0`)}function sg(e){let t=[];for(let n of e.split(`\0`)){if(!n.length||n.length%2)continue;let e=[];for(let t=0;t<n.length;t+=2){let r=(n.charCodeAt(t)-18001)/1e3,i=(n.charCodeAt(t+1)-14001)/1e3;if(Math.abs(r)>18||Math.abs(i)>14)break;e.push({x:r,z:i})}e.length===n.length/2&&t.push(e)}return t}var cg=`L`;function lg(e){let t=Xh(Gh+`.`+e);if(t!=null||e!==1){let n=sg(t??``),r=n.length>0||t===cg||t===`\0L`;return{history:n,classic:e>1&&r&&!t?.startsWith(`\0`),stories:!r||!!t?.startsWith(`\0\0`)}}let n=$h(Kh)?.strokes,r=Array.isArray(n)?n.filter(e=>Array.isArray(e)&&e.length&&e.every(e=>e&&Number.isFinite(e.x)&&Number.isFinite(e.z)&&Math.abs(e.x)<16&&Math.abs(e.z)<13)):[];return{history:r,classic:!1,stories:!r.length}}function ug(e,{history:t,classic:n,story:r}){return(r&&t.length?`\0\0`:n||e===1?``:`\0`)+(!t.length&&!r&&(n||e<=5)?cg:og(t))}function dg(e,t){e.reset();for(let n of t)if(n.length){e.dab(n[0]);for(let t=1;t<n.length;t++)e.line(n[t-1],n[t])}}function fg(e,t){let{history:n,classic:r,stories:i}=lg(e),{level:a,trails:o}=Bh(e,t,r,i);return dg(o,n),{level:a,state:Np(o,Mp(o,a.houses.map(vd)),n.length>0)}}var $=ng();Od($.language);var pg=document.querySelector(`#world`),mg=document.querySelector(`#cocoa`);wg();function hg(){try{return new Td}catch(e){throw document.querySelector(`#arrival p`).textContent=Z(`Не удалось открыть зимний двор. Проверьте, включено ли аппаратное ускорение, или откройте игру в браузере с WebGL 2.`,`We couldn’t open the winter yard. Check that hardware acceleration is on or try another browser with WebGL 2.`),e}}var gg=hg();if($.current<$.unlocked&&tg()&&lg($.unlocked).history.length){let{state:e}=fg($.unlocked,$.seed);kf($,e.stage,$.unlocked)}var{history:_g,classic:vg,stories:yg}=lg($.current),bg,xg=[],Sg=[],Cg=1/0;function wg(){document.documentElement.lang=$.language,document.title=Z(`Тропинки к празднику`,`Winter Paths`),pg.setAttribute(`aria-label`,Z(`Зимний двор. Расчищайте снег мышью или пальцем.`,`Winter yard. Drag with your mouse or finger to clear snow.`)),mg.setAttribute(`aria-label`,Z(`Выпить какао`,`Drink cocoa`)),mg.querySelector(`span`).textContent=`${Z(`Какао`,`Cocoa`)} +12`}var Tg=new Df($.soundOn,$.volume);function Eg(){return $.unlocked>1||$.bestStage>0||_g.length>0||$.bonuses.size>0}var Dg=!1,Og=!1,kg,Ag=$.playMs;function jg(e=kg!==void 0){let t=performance.now();if(kg!==void 0){let e=t-kg;$.playMs+=e}kg=e?t:void 0}function Mg(){jg(!Og&&!document.hidden&&!Dg&&!Lg.dialogOpen())}var Ng=!1;function Pg(){return Ng?!1:rg($)?!0:(Ng=!0,Tg.setPaused(!0),Lg.showConflict(),!1)}function Fg(e=!0){if(Ng)return;jg();let t=ig($,e?{history:_g,classic:vg,story:!!Hg.story}:void 0);if(t)Ag=$.playMs;else if(!Pg())return;Lg.setSaveWarning(!t)}var Ig={bonuses:$.bonuses,statistics:()=>Af($),onDialog:Mg,lantern(){if(!Mf($,Ug.clearedPercent))return;let e=Xg();Fg(!1),e&&(Tg.unlock(),Tg.chime(1))},hasProgress:Eg,resume:()=>Tg.unlock(),newGame(){y_(),jg(!1),ag($)?Qg(1,!0):Pg()},get soundOn(){return $.soundOn},get cozy(){return $.cozy},switchLanguage(){$.language=$.language===`ru`?`en`:`ru`,Od($.language),wg(),Lg.dispose(),Lg=Cf(Ig,!1),Bg(Hg),Zg(!0),Lg.setCameraMoved(Rg),zg(),Lg.showMenu(),Fg(!1)},setCozy(e){e&&$.cozy,$.cozy=e,Yg(),Fg(!1)},get volume(){return $.volume},sound(e,t,n){e&&Tg.setVolume(t),Tg.setEnabled(e),n||($.soundOn=e,$.volume=t,Fg(!1))},reset(){vg||!yg&&$.current<=5?Qg($.current,!0):(_g.length=0,$g(),Fg())},center:()=>gg.reset(),zoom:e=>gg.zoom(1.23**e),next:()=>Qg($.current+1),preview:e=>fg(e,$.seed),goTo:Qg},Lg=Cf(Ig),Rg=!1;gg.onMove=e=>{Rg=e,Lg.setCameraMoved(e),zg(),mg.hidden||qg()};function zg(){if(!Hg.story||_g.length||bg)return;let e=Wg.requester.clone();e.y+=1.53,e.project(gg.camera),Lg.positionWish((1+e.x)*innerWidth/2,(1-e.y)*innerHeight/2)}function Bg(e){Lg.setLevel({number:e.number,title:e.title,task:e.task,hero:e.hero,story:e.story,changesOnReset:vg&&Ah(e.number)!==`village`,houses:e.houses,unlocked:$.unlocked})}function Vg(e){let{level:t,trails:n}=e,r=Eh(gg.scene,Tg,{update:e=>Lg.update(e),toast:e=>Lg.toast(e)},n);return Bg(t),{level:t,trails:n,town:r,cocoa:Uh(gg,mg,n,r.snow),landings:[...r.doors,t.plaza]}}var{level:Hg,trails:Ug,town:Wg,cocoa:Gg,landings:Kg}=Vg(Bh($.current,$.seed,vg,yg));function qg(){let e=bg?.at(-1)??_g.at(-1)?.at(-1)??Hg.plaza;Gg.place(e,bg?d_.values().next().value:void 0)}function Jg(){return Wg.allowance()+Sg.filter(Boolean).length*2}function Yg(e=0){let t=$.cozy||Wg.stage()===3,n=Jg();Cg=Rp(n,xg,t);let r=t?0:Math.max(0,Math.ceil(Cg-Ug.area));Lg.setHeat(r,Math.max(r,n),t,e),Ug.area<Cg?(mg.hidden=!0,Gg.root.visible=!1):mg.hidden&&(qg(),bg&&Tg.cocoaPop())}mg.onpointerdown=e=>{mg.style.getPropertyValue(`--rise`)&&mg.setPointerCapture(e.pointerId)},mg.onclick=()=>{if(Ug.area<Cg||mg.hidden)return;y_(),Lp(xg,_g.length,Ug.area,Jg()),$.refills.set($.current,xg),Tg.unlock(),Tg.chime(1);let e=Gg.center();Wg.effects.burst(e,e.y),Yg(12),Fg(!1)};function Xg(e=0){let t=jf($,Ug.clearedPercent);return Wg.setLantern(t.active),Lg.setLantern(t,e),t.active}function Zg(e=!1){let t=Ug.clearedPercent===100&&!$.bonuses.has($.current);t&&$.bonuses.add($.current);let n=Wg.allowance();Wg.refresh(_g.length>0,e,t),Yg(e?0:Wg.allowance()-n);let r=$.bestStage,i=kf($,Wg.stage());Lg.setScore(Af($).stars,$.unlocked),Xg(e?0:Number(i)+Number(t)),(i||t||r!==$.bestStage)&&Fg(!1)}function Qg(e,t=!1){if(!t&&e===$.current||e<1||e>$.unlocked||!Number.isSafeInteger(e))return;y_(),jg(!1),d_.clear(),o_=void 0,a_=l_=u_=!1,pg.style.cursor=n_;let n=t?{history:[],classic:!1,stories:!0}:lg(e),r=Bh(e,$.seed,n.classic,n.stories);t_.visible=!1,t_.removeFromParent(),gg.clearTown(),$.current=e,_g=n.history,vg=n.classic,yg=n.stories,{level:Hg,trails:Ug,town:Wg,cocoa:Gg,landings:Kg}=Vg(r),gg.scene.add(t_),$g(),Fg(t),Mg(),matchMedia(`(prefers-reduced-motion: reduce)`).matches||pg.animate([{opacity:.32},{opacity:1}],{duration:420,easing:`ease-out`}),Tg.unlock(),Tg.chime(0)}function $g(e=!0){for(mg.hidden=!0,Gg.root.visible=!1,Lg.clearHeatEffects(),Sg=Wg.restoreStars($.starTurns.get($.current)??[],_g.length),Sg.some(Boolean)?$.starTurns.set($.current,Sg):$.starTurns.delete($.current),xg=$.refills.get($.current)??[];xg.length&&xg.at(-1).after>_g.length;)xg.pop();xg.length||$.refills.delete($.current),dg(Ug,_g),Wg.reset(),Zg(!0),e?gg.reset(Hg,Wg.cameraFocus):zg()}function e_(){_g.length&&(_g.pop(),$g(!1),Fg())}$g(),Fg(!1),!Ng&&Eg()&&Lg.showMenu(),window.addEventListener(`storage`,e=>{(e.key===`cozywintr.series.v1`||e.key===null)&&Pg()}),window.addEventListener(`pageshow`,Pg),Mg();var t_=new hi(new bo(Kd-.043,Kd,40),new ri({transparent:!0,opacity:.93,color:`#fffdf0`,depthWrite:!1,side:2}));t_.rotation.x=-Math.PI*.5,t_.visible=!1,gg.scene.add(t_);var n_=`url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2236%22%20height%3D%2236%22%20viewBox%3D%220%200%2036%2036%22%3E%3Cg%20transform%3D%22rotate(42%2018%2018)%22%20stroke%3D%22%23513744%22%20stroke-linejoin%3D%22round%22%3E%3Cpath%20fill%3D%22%23f3bd76%22%20d%3D%22M16%208h4v17h-4z%22%2F%3E%3Cpath%20fill%3D%22%23cf3e30%22%20fill-rule%3D%22evenodd%22%20d%3D%22M12%202h12v5l-4%204h-4l-4-4zm3%203v1l2%202h2l2-2V5z%22%2F%3E%3Cpath%20fill%3D%22%23c9403c%22%20d%3D%22M10%2019h16v12q-8%203-16%200z%22%2F%3E%3Cpath%20fill%3D%22%23dcf3ff%22%20d%3D%22M10%2028q8%203%2016%200v3q-8%203-16%200z%22%2F%3E%3Cpath%20stroke%3D%22%23ffafa3%22%20d%3D%22M14%2021v5m4-5v5m4-5v5%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E") 9 28, crosshair`;pg.style.cursor=n_;var r_=0,i_=!1,a_=!1,o_,s_=!1,c_=!1,l_=!1,u_=!1,d_=new Map,f_=performance.now();function p_(){f_=performance.now(),Dg&&(Dg=!1,document.body.classList.remove(`watching`),Mg())}function m_(e){Dg||e-f_<15e3||(f_=e,document.hidden||d_.size||Lg.dialogOpen()||(Dg=!0,Mg(),t_.visible=!1,document.body.classList.add(`watching`)))}for(let e of[`pointermove`,`pointerdown`,`pointerup`,`wheel`,`keydown`,`focusin`,`resize`])window.addEventListener(e,p_,{passive:!0});function h_(){let[e,t]=Array.from(d_.values());return{x:(e.x+t.x)*.5,y:(e.y+t.y)*.5,span:Math.max(1,Math.hypot(e.x-t.x,e.y-t.y))}}function g_(e,t=!1){let n=gg.ground(e.clientX,e.clientY);if(Wg.roofLantern&&Wg.stage()===0){let r=Wg.doors[0];if(t&&(c_=gg.hits(e,Wg.roofLantern,1.02)),c_){if(t||Math.abs(n.x-r.x)<1.42&&n.z<r.z-.35)return r;c_=!1}}if(Wg.stage()===3&&$.lanterns.get($.current))return n;for(let e of Kg){let t=n.x-e.x,r=n.z-e.z;if(Math.abs(t)<.57&&r>-.96&&r<.29)return{x:e.x,z:e.z}}if(Wg.stage()<3){for(let e of Wg.activeStops())if(Wg.stage()===1&&Wg.digSites.includes(e)&&Math.abs(n.x-e.x)<.43&&Math.abs(n.z-e.z+1.01)<.54||Math.abs(n.x-e.x)<.39&&Math.abs(n.z-e.z+.36)<.49)return e}if(Wg.stage()===0){for(let[t,n]of Wg.landmarks.entries())if(gg.hits(e,n,.58))return Wg.destinations[t]}if(t&&ef(n.x,n.z,Hg)){if(Q(n,Hg.tree)<1.86)return{...Hg.plaza};for(let e of Wg.doors)if(Q(e,n)<2.13)return{x:e.x,z:e.z}}return n}function __(e,t){!l_&&!u_&&Ug.area<Cg&&Wg.approach(e),t_.visible=t.pointerType!==`touch`&&!l_&&!u_&&Ug.area<Cg&&Qd(e.x,e.z,Hg)<.92,t_.position.set(e.x,Math.max(.246,Wg.snow.at(e)+.044),e.z),t_.material.color.set(ef(e.x,e.z,Hg)?`#8399bd`:`#fffdf0`)}function v_(e){if(!bg||Ug.area>=Cg)return;e={x:Math.round(Math.max(-17.8,Math.min(17.8,e.x))*1e3)/1e3,z:Math.round(Math.max(-13.35,Math.min(13.35,e.z))*1e3)/1e3};let t=bg.at(-1);if(t&&Q(t,e)<.037)return;let n=Ug.revision,r=Ug.area,i=t;do{zp(Ug,bg,e,Cg);let t=bg.at(-1);Wg.brush(i??t,t);let n=0;Wg.collectStars(i??t,t,(e,t)=>{Sg[e]=_g.length+1,n+=2,t.project(gg.camera),Lg.collectStar((1+t.x)*innerWidth/2,(1-t.y)*innerHeight/2,2)}),n&&($.starTurns.set($.current,Sg),Yg(n),Tg.chime(6)),Ug.area>=Cg&&Zg(),i=t}while(Ug.area<Cg&&i!==e);n!==Ug.revision&&(i_&&Ug.area>r&&(i_=!1),Tg.shovel(),t&&Wg.effects.sweep(t,bg.at(-1)),a_=!0)}function y_(){bg?.length&&(r_!==Ug.revision||Sg.includes(_g.length+1))&&(_g.push(bg),Fg(),a_=!0),bg=void 0,c_=!1}for(let e of[`selectstart`,`dragstart`,`contextmenu`])document.addEventListener(e,e=>e.preventDefault());document.addEventListener(`selectionchange`,()=>{let e=document.getSelection();e&&!e.isCollapsed&&e.removeAllRanges()}),pg.addEventListener(`pointerdown`,e=>{if(e.button!==0&&e.button!==2&&e.button!==1)return;if(e.preventDefault(),pg.setPointerCapture(e.pointerId),Tg.unlock(),d_.set(e.pointerId,{x:e.clientX,y:e.clientY}),d_.size>1){y_(),o_=void 0,u_=!0,t_.visible=!1;return}if(l_=e.button!==0||e.shiftKey,l_){t_.visible=!1,pg.style.cursor=`grabbing`;return}let t=g_(e,!0);r_=Ug.revision,i_=Wg.stage()===3,bg=[],s_=Dg,e.pointerType===`touch`||s_?o_=t:v_(t),__(t,e)}),pg.addEventListener(`pointermove`,e=>{let t=d_.get(e.pointerId);if(t){if(o_&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<6)return;let n=d_.size===2?h_():void 0;if(d_.set(e.pointerId,{x:e.clientX,y:e.clientY}),n){let e=h_();gg.zoom(e.span/n.span,n.x,n.y),gg.pan(e.x-n.x,e.y-n.y);return}if(l_){gg.pan(e.clientX-t.x,e.clientY-t.y);return}if(u_)return;o_&&=(v_(o_),void 0);for(let t of e.getCoalescedEvents?.()??[])v_(g_(t));v_(g_(e))}__(g_(e),e)});function b_(e){d_.has(e.pointerId)&&(e.type===`pointerup`&&!(s_&&o_)&&(o_&&v_(o_),!u_&&!l_&&v_(g_(e))),o_=void 0,s_=!1,y_(),d_.delete(e.pointerId),d_.size||(l_=u_=!1,pg.style.cursor=n_))}for(let e of[`pointerup`,`pointercancel`,`lostpointercapture`])pg.addEventListener(e,b_);pg.addEventListener(`pointerleave`,()=>t_.visible=!1),pg.addEventListener(`wheel`,e=>{e.preventDefault(),bg||(t_.visible=!1,gg.zoom(Math.exp(-Math.max(-120,Math.min(120,e.deltaY))*.0018),e.clientX,e.clientY))},{passive:!1}),window.addEventListener(`keydown`,e=>{(e.metaKey||e.ctrlKey)&&e.code===`KeyA`?e.preventDefault():document.querySelector(`dialog[open]`)||bg||(e.code!==`Escape`||Nd()||e.repeat||d_.size||(e.preventDefault(),t_.visible=!1,Lg.showMenu()),(e.metaKey||e.ctrlKey)&&!e.shiftKey&&!e.altKey&&e.code===`KeyZ`&&(e.preventDefault(),e_()),e.code===`Digit0`&&gg.reset())});var x_,S_=0,C_=document.getElementById(`arrival`);function w_(e){let t=Math.min(.09,(e-(x_??e))/1e3);x_=e,S_+=t,a_&&=(Zg(),!1),m_(e),Wg.animate(S_,t,Dg),Gg.root.visible&&Gg.animate(t),gg.draw(),C_&&=(C_.remove(),null),T_=requestAnimationFrame(w_)}var T_=requestAnimationFrame(w_);Of(pg,e=>{if(Og=!e,Tg.setPaused(Og||!Pg()),e)x_=void 0,p_(),Mg(),T_=requestAnimationFrame(w_);else{cancelAnimationFrame(T_),Mg(),y_(),a_&&=(Zg(),!1);for(let e of d_.keys())pg.hasPointerCapture(e)&&pg.releasePointerCapture(e);d_.clear(),o_=void 0,l_=u_=t_.visible=!1,pg.style.cursor=n_,$.playMs!==Ag&&Fg(!1)}});