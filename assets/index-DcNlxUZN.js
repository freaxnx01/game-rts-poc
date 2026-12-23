(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e=`attached`,t=1e3,n=1001,r=1002,i=1003,a=1004,o=1005,s=1006,c=1007,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,O=1028,ee=1029,k=1030,te=1031,ne=1033,re=33776,A=33777,ie=33778,j=33779,ae=35840,M=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,N=37488,de=37489,fe=37490,pe=37491,me=37808,he=37809,ge=37810,_e=37811,ve=37812,ye=37813,be=37814,xe=37815,Se=37816,Ce=37817,we=37818,Te=37819,Ee=37820,et=37821,tt=36492,nt=36494,rt=36495,it=36283,at=36284,ot=36285,st=36286,ct=2200,P=2201,lt=2202,ut=2300,dt=2301,F=2302,ft=2303,I=2400,L=2401,pt=2402,mt=2500,ht=2501,gt=3200,_t=`srgb`,vt=`srgb-linear`,yt=`linear`,bt=`srgb`,xt=7680,St=35044,Ct=35048,wt=2e3;function Tt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Et(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function en(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function tn(){let e=en(`canvas`);return e.style.display=`block`,e}var nn={};function rn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function an(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function R(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function z(...e){e=an(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function on(...e){let t=e.join(` `);t in nn||(nn[t]=!0,R(...e))}function sn(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var cn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ln=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},B=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),un=1234567,dn=Math.PI/180,fn=180/Math.PI;function pn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(B[e&255]+B[e>>8&255]+B[e>>16&255]+B[e>>24&255]+`-`+B[t&255]+B[t>>8&255]+`-`+B[t>>16&15|64]+B[t>>24&255]+`-`+B[n&63|128]+B[n>>8&255]+`-`+B[n>>16&255]+B[n>>24&255]+B[r&255]+B[r>>8&255]+B[r>>16&255]+B[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function mn(e,t){return(e%t+t)%t}function hn(e,t,n){return(1-n)*e+n*t}function gn(e){return 2**Math.floor(Math.log2(e))}function _n(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function vn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function yn(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=_n(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var bn={DEG2RAD:dn,RAD2DEG:fn,generateUUID:pn,clamp:V,euclideanModulo:mn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:hn,damp:function(e,t,n,r){return hn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(mn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(un=e);let t=un+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*dn},radToDeg:function(e){return e*fn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:gn,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:R(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:yn,denormalize:vn},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},xn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:R(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Cn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Cn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sn.copy(this).projectOnVector(e),this.sub(Sn)}reflect(e){return this.sub(Sn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sn=new U,Cn=new xn,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return on(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(wn.makeScale(e,t)),this}rotate(e){return on(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(wn.makeRotation(-e)),this}translate(e,t){return on(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(wn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},wn=new W,Tn=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),En=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),G=function(){let e={enabled:!0,workingColorSpace:vt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tr(e.r),e.g=tr(e.g),e.b=tr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?yt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[vt]:{primaries:t,whitePoint:r,transfer:yt,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:_t},outputColorSpaceConfig:{drawingBufferColorSpace:_t}},[_t]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:Tn,fromXYZ:En,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:_t}}}),e}();function er(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nr,rr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nr===void 0&&(nr=en(`canvas`)),nr.width=e.width,nr.height=e.height;let t=nr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=en(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=er(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(er(t[e]/255)*255):t[e]=er(t[e]);return{data:t,width:e.width,height:e.height}}return R(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},ir=0,ar=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ir++}),this.uuid=pn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(or(r[t].image)):e.push(or(r[t]))}else e=or(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function or(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(R(`Texture: Unable to serialize Texture.`),{})}var sr=0,cr=new U,lr=class e extends ln{constructor(t=e.DEFAULT_IMAGE,r=e.DEFAULT_MAPPING,i=n,a=n,o=s,c=l,d=T,f=u,p=e.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sr++}),this.uuid=pn(),this.name=``,this.source=new ar(t),this.mipmaps=[],this.mapping=r,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=o,this.minFilter=c,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(cr).x}get height(){return this.source.getSize(cr).y}get depth(){return this.source.getSize(cr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){R(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case t:e.x-=Math.floor(e.x);break;case n:e.x=e.x<0?0:1;break;case r:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case t:e.y-=Math.floor(e.y);break;case n:e.y=e.y<0?0:1;break;case r:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};lr.DEFAULT_IMAGE=null,lr.DEFAULT_MAPPING=300,lr.DEFAULT_ANISOTROPY=1;var ur=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},dr=class extends ln{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:s,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ur(0,0,e,t),this.scissorTest=!1,this.viewport=new ur(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new lr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:s,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ar(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},fr=class extends dr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pr=class extends lr{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},mr=class extends lr{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=i,this.minFilter=i,this.wrapR=n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/hr.setFromMatrixColumn(e,0).length(),i=1/hr.setFromMatrixColumn(e,1).length(),a=1/hr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(_r,e,vr)}lookAt(e,t,n){let r=this.elements;return xr.subVectors(e,t),xr.lengthSq()===0&&(xr.z=1),xr.normalize(),yr.crossVectors(n,xr),yr.lengthSq()===0&&(Math.abs(n.z)===1?xr.x+=1e-4:xr.z+=1e-4,xr.normalize(),yr.crossVectors(n,xr)),yr.normalize(),br.crossVectors(xr,yr),r[0]=yr.x,r[4]=br.x,r[8]=xr.x,r[1]=yr.y,r[5]=br.y,r[9]=xr.y,r[2]=yr.z,r[6]=br.z,r[10]=xr.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],ee=r[2],k=r[6],te=r[10],ne=r[14],re=r[3],A=r[7],ie=r[11],j=r[15];return i[0]=a*x+o*T+s*ee+c*re,i[4]=a*S+o*E+s*k+c*A,i[8]=a*C+o*D+s*te+c*ie,i[12]=a*w+o*O+s*ne+c*j,i[1]=l*x+u*T+d*ee+f*re,i[5]=l*S+u*E+d*k+f*A,i[9]=l*C+u*D+d*te+f*ie,i[13]=l*w+u*O+d*ne+f*j,i[2]=p*x+m*T+h*ee+g*re,i[6]=p*S+m*E+h*k+g*A,i[10]=p*C+m*D+h*te+g*ie,i[14]=p*w+m*O+h*ne+g*j,i[3]=_*x+v*T+y*ee+b*re,i[7]=_*S+v*E+y*k+b*A,i[11]=_*C+v*D+y*te+b*ie,i[15]=_*w+v*O+y*ne+b*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,ee=_*O-v*D+y*E+b*T-x*w+S*C;if(ee===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/ee;return e[0]=(o*O-s*D+c*E)*k,e[1]=(r*D-n*O-i*E)*k,e[2]=(m*S-h*x+g*b)*k,e[3]=(d*x-u*S-f*b)*k,e[4]=(s*T-a*O-c*w)*k,e[5]=(t*O-r*T+i*w)*k,e[6]=(h*y-p*S-g*v)*k,e[7]=(l*S-d*y+f*v)*k,e[8]=(a*D-o*T+c*C)*k,e[9]=(n*T-t*D-i*C)*k,e[10]=(p*x-m*y+g*_)*k,e[11]=(u*y-l*x-f*_)*k,e[12]=(o*w-a*E-s*C)*k,e[13]=(t*E-n*w+r*C)*k,e[14]=(m*v-p*b-h*_)*k,e[15]=(l*b-u*v+d*_)*k,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=hr.set(r[0],r[1],r[2]).length(),o=hr.set(r[4],r[5],r[6]).length(),s=hr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),gr.copy(this);let c=1/a,l=1/o,u=1/s;return gr.elements[0]*=c,gr.elements[1]*=c,gr.elements[2]*=c,gr.elements[4]*=l,gr.elements[5]*=l,gr.elements[6]*=l,gr.elements[8]*=u,gr.elements[9]*=u,gr.elements[10]*=u,t.setFromRotationMatrix(gr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=wt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hr=new U,gr=new K,_r=new U(0,0,0),vr=new U(1,1,1),yr=new U,br=new U,xr=new U,Sr=new K,Cr=new xn,wr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:R(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cr.setFromEuler(this),this.setFromQuaternion(Cr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wr.DEFAULT_ORDER=`XYZ`;var Tr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Er=0,ei=new U,ti=new xn,ni=new K,ri=new U,ii=new U,ai=new U,oi=new xn,si=new U(1,0,0),ci=new U(0,1,0),li=new U(0,0,1),ui={type:`added`},di={type:`removed`},fi={type:`childadded`,child:null},pi={type:`childremoved`,child:null},mi=!0,hi=!0,gi=class e extends ln{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Er++}),this.uuid=pn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new wr,r=new xn,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new W}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=mi,this.matrixWorldAutoUpdate=hi,this.matrixWorldNeedsUpdate=!1,this.layers=new Tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.multiply(ti),this}rotateOnWorldAxis(e,t){return ti.setFromAxisAngle(e,t),this.quaternion.premultiply(ti),this}rotateX(e){return this.rotateOnAxis(si,e)}rotateY(e){return this.rotateOnAxis(ci,e)}rotateZ(e){return this.rotateOnAxis(li,e)}translateOnAxis(e,t){return ei.copy(e).applyQuaternion(this.quaternion),this.position.add(ei.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(si,e)}translateY(e){return this.translateOnAxis(ci,e)}translateZ(e){return this.translateOnAxis(li,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ri.copy(e):ri.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ii.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(ii,ri,this.up):ni.lookAt(ri,ii,this.up),this.quaternion.setFromRotationMatrix(ni),r&&(ni.extractRotation(r.matrixWorld),ti.setFromRotationMatrix(ni),this.quaternion.premultiply(ti.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(z(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null):z(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(di),pi.child=e,this.dispatchEvent(pi),pi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ni.multiply(e.parent.matrixWorld)),e.applyMatrix4(ni),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,e,ai),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ii,oi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi}static set DEFAULT_MATRIX_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),mi=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){on(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),hi=e}};gi.DEFAULT_UP=new U(0,1,0);var _i=class extends gi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},vi={type:`move`},yi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _i,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _i,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _i,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(vi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _i;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bi={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},xi={h:0,s:0,l:0},Si={h:0,s:0,l:0};function Ci(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=mn(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Ci(i,r,e+1/3),this.g=Ci(i,r,e),this.b=Ci(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=_t){function n(t){t!==void 0&&parseFloat(t)<1&&R(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:R(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);R(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=bi[e.toLowerCase()];return n===void 0?R(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return G.workingToColorSpace(wi.copy(this),e),Math.round(V(wi.r*255,0,255))*65536+Math.round(V(wi.g*255,0,255))*256+Math.round(V(wi.b*255,0,255))}getHexString(e=_t){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(wi.copy(this),t);let n=wi.r,r=wi.g,i=wi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(wi.copy(this),t),e.r=wi.r,e.g=wi.g,e.b=wi.b,e}getStyle(e=_t){G.workingToColorSpace(wi.copy(this),e);let t=wi.r,n=wi.g,r=wi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(xi),this.setHSL(xi.h+e,xi.s+t,xi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xi),e.getHSL(Si),xi.s===0&&(xi.h=Si.h),Si.s===0&&(Si.h=xi.h);let n=hn(xi.h,Si.h,t),r=hn(xi.s,Si.s,t),i=hn(xi.l,Si.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},wi=new q;q.NAMES=bi;var Ti=class extends gi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wr,this.environmentIntensity=1,this.environmentRotation=new wr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ei=new U,ea=new U,ta=new U,na=new U,ra=new U,ia=new U,aa=new U,oa=new U,sa=new U,ca=new U,la=new ur,ua=new ur,da=new ur,fa=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Ei.subVectors(r,t),ea.subVectors(n,t),ta.subVectors(e,t);let a=Ei.dot(Ei),o=Ei.dot(ea),s=Ei.dot(ta),c=ea.dot(ea),l=ea.dot(ta),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,na)!==null&&na.x>=0&&na.y>=0&&na.x+na.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,na)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,na.x),s.addScaledVector(a,na.y),s.addScaledVector(o,na.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return la.setScalar(0),ua.setScalar(0),da.setScalar(0),la.fromBufferAttribute(e,t),ua.fromBufferAttribute(e,n),da.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(la,i.x),a.addScaledVector(ua,i.y),a.addScaledVector(da,i.z),a}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),ea.subVectors(e,t),Ei.cross(ea).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),ea.subVectors(this.a,this.b),Ei.cross(ea).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ra.subVectors(r,n),ia.subVectors(i,n),oa.subVectors(e,n);let s=ra.dot(oa),c=ia.dot(oa);if(s<=0&&c<=0)return t.copy(n);sa.subVectors(e,r);let l=ra.dot(sa),u=ia.dot(sa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ra,a);ca.subVectors(e,i);let f=ra.dot(ca),p=ia.dot(ca);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(ia,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return aa.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(aa,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ra,a).addScaledVector(ia,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},pa=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ha.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ha.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ha.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ha):ha.fromBufferAttribute(r,t),ha.applyMatrix4(e.matrixWorld),this.expandByPoint(ha);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ga.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ga.copy(e.boundingBox)),ga.applyMatrix4(e.matrixWorld),this.union(ga)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ha),ha.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Ca),wa.subVectors(this.max,Ca),_a.subVectors(e.a,Ca),va.subVectors(e.b,Ca),ya.subVectors(e.c,Ca),!to(eo,_a,va,ya,wa)))return!1;ba.subVectors(va,_a),xa.subVectors(ya,va),Sa.subVectors(_a,ya);let t=[0,-ba.z,ba.y,0,-xa.z,xa.y,0,-Sa.z,Sa.y,ba.z,0,-ba.x,xa.z,0,-xa.x,Sa.z,0,-Sa.x,-ba.y,ba.x,0,-xa.y,xa.x,0,-Sa.y,Sa.x,0];return to(t,_a,va,ya,wa)?(Ta.crossVectors(ba,xa),t=[Ta.x,Ta.y,Ta.z],to(t,_a,va,ya,wa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ha).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ha).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ma[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ma[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ma[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ma[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ma[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ma[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ma[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ma[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ma)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ma=[new U,new U,new U,new U,new U,new U,new U,new U],ha=new U,ga=new pa,_a=new U,va=new U,ya=new U,ba=new U,xa=new U,Sa=new U,Ca=new U,wa=new U,Ta=new U,Ea=new U,eo=[1,0,0,0,1,0,0,0,1];function to(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Ea.fromArray(e,a);let o=i.x*Math.abs(Ea.x)+i.y*Math.abs(Ea.y)+i.z*Math.abs(Ea.z),s=t.dot(Ea),c=n.dot(Ea),l=r.dot(Ea);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var no=new U,ro=new H,io=0,ao=class extends ln{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:io++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=St,this.updateRanges=[],this.gpuType=g,this.version=0,this._normalizationScale=e===void 0?void 0:_n(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ro.fromBufferAttribute(this,t),ro.applyMatrix3(e),this.setXY(t,ro.x,ro.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix3(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyMatrix4(e),this.setXYZ(t,no.x,no.y,no.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.applyNormalMatrix(e),this.setXYZ(t,no.x,no.y,no.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)no.fromBufferAttribute(this,t),no.transformDirection(e),this.setXYZ(t,no.x,no.y,no.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.array):Math.round(e*t)}},oo=class extends ao{constructor(e,t,n){super(new Uint16Array(e),t,n)}},so=class extends ao{constructor(e,t,n){super(new Uint32Array(e),t,n)}},co=class extends ao{constructor(e,t,n){super(new Float32Array(e),t,n)}},lo=new pa,uo=new U,fo=new U,po=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?lo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;uo.subVectors(e,this.center);let t=uo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(uo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(uo.copy(e.center).add(fo)),this.expandByPoint(uo.copy(e.center).sub(fo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mo=0,ho=new K,go=new gi,_o=new U,vo=new pa,yo=new pa,bo=new U,xo=new U,So=new U,Co=class e extends ln{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mo++}),this.uuid=pn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Tt(e)?so:oo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ho.makeRotationFromQuaternion(e),this.applyMatrix4(ho),this}rotateX(e){return ho.makeRotationX(e),this.applyMatrix4(ho),this}rotateY(e){return ho.makeRotationY(e),this.applyMatrix4(ho),this}rotateZ(e){return ho.makeRotationZ(e),this.applyMatrix4(ho),this}translate(e,t,n){return ho.makeTranslation(e,t,n),this.applyMatrix4(ho),this}scale(e,t,n){return ho.makeScale(e,t,n),this.applyMatrix4(ho),this}lookAt(e){return go.lookAt(e),go.updateMatrix(),this.applyMatrix4(go.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_o).negate(),this.translate(_o.x,_o.y,_o.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new co(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&R(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pa);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];vo.setFromBufferAttribute(n),this.morphTargetsRelative?(xo.addVectors(this.boundingBox.min,vo.min),So.addVectors(this.boundingBox.max,vo.max),this.boundingBox.expandByPoint(xo),this.boundingBox.expandByPoint(So)):(this.boundingBox.expandByPoint(vo.min),this.boundingBox.expandByPoint(vo.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&z(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new po);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)z(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(vo.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yo.setFromBufferAttribute(n),this.morphTargetsRelative?(xo.addVectors(vo.min,yo.min),So.addVectors(vo.max,yo.max),vo.expandByPoint(xo),vo.expandByPoint(So)):(vo.expandByPoint(yo.min),vo.expandByPoint(yo.max))}vo.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)bo.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(bo));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)bo.fromBufferAttribute(a,t),o&&(_o.fromBufferAttribute(e,t),bo.add(_o)),r=Math.max(r,n.distanceToSquared(bo))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&z(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){z(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new ao(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new ao(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)bo.fromBufferAttribute(e,t),bo.normalize(),e.setXYZ(t,bo.x,bo.y,bo.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new ao(a,r,i)}if(this.index===null)return R(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=St,this.updateRanges=[],this.version=0,this.uuid=pn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=To(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=To(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function To(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=pn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Eo=new U,es=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:_n(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyMatrix4(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.applyNormalMatrix(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Eo.fromBufferAttribute(this,t),Eo.transformDirection(e),this.setXYZ(t,Eo.x,Eo.y,Eo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){rn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new ao(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){rn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?vn(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?yn(e,this.data.array):Math.round(e*t)}},ts=new U,ns=new U,rs=new W,is=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ts.subVectors(n,t).cross(ns.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ts),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||rs.getNormalMatrix(e),r=this.coplanarPoint(ts).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},as=0,os=class extends ln{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:as++}),this.uuid=pn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xt,this.stencilZFail=xt,this.stencilZPass=xt,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){R(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?R(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new is().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ss=new U,cs=new U,ls=new U,us=new U,ds=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ss)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ss.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ss.copy(this.origin).addScaledVector(this.direction,t),ss.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){cs.copy(e).add(t).multiplyScalar(.5),ls.copy(t).sub(e).normalize(),us.copy(this.origin).sub(cs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ls),o=us.dot(this.direction),s=-us.dot(ls),c=us.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(cs).addScaledVector(ls,d),f}intersectSphere(e,t){if(e.radius<0)return null;ss.subVectors(e.center,this.origin);let n=ss.dot(this.direction),r=ss.dot(ss)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ss)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,ee,k,te,ne,re;if(y>=b&&y>=x?(w=s,D=u,k=p,re=g,s>=0?(S=c,C=l,T=d,E=f,O=m,ee=h,te=_,ne=v):(S=l,C=c,T=f,E=d,O=h,ee=m,te=v,ne=_)):b>=x?(w=c,D=d,k=m,re=_,c>=0?(S=l,C=s,T=f,E=u,O=h,ee=p,te=v,ne=g):(S=s,C=l,T=u,E=f,O=p,ee=h,te=g,ne=v)):(w=l,D=f,k=h,re=v,l>=0?(S=s,C=c,T=u,E=d,O=p,ee=m,te=g,ne=_):(S=c,C=s,T=d,E=u,O=m,ee=p,te=_,ne=g)),w===0)return null;let A=S/w,ie=C/w,j=1/w,ae=T-A*D,M=E-ie*D,oe=O-A*k,se=ee-ie*k,ce=te-A*re,le=ne-ie*re,ue=ce*se-le*oe,N=ae*le-M*ce,de=oe*M-se*ae;if(r){if(ue<0||N<0||de<0)return null}else if((ue<0||N<0||de<0)&&(ue>0||N>0||de>0))return null;let fe=ue+N+de;if(fe===0)return null;let pe=j*(ue*D+N*k+de*re);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fs=class extends os{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ps=new K,ms=new ds,hs=new po,gs=new U,_s=new U,vs=new U,ys=new U,bs=new U,xs=new U,Ss=new U,Cs=new H,ws=new H,Ts=new H,Es=new ur,ec=new ur,tc=new U,nc=new U,rc=class extends gi{constructor(e=new Co,t=new fs){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ec.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Es.fromBufferAttribute(a[e],t),o?ec.addScaledVector(Es,r):ec.addScaledVector(Es.sub(n),r))}n.add(ec)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hs.copy(n.boundingSphere),hs.applyMatrix4(i),ms.copy(e.ray).recast(e.near),hs.containsPoint(ms.origin)===!1&&(ms.intersectSphere(hs,gs)===null||ms.origin.distanceToSquared(gs)>(e.far-e.near)**2)||(ps.copy(i).invert(),ms.copy(e.ray).applyMatrix4(ps),(n.boundingBox===null||ms.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ac(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ac(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ac(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ac(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ic(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nc.copy(s),nc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nc);return c<n.near||c>n.far?null:{distance:c,point:nc.clone(),object:e}}function ac(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,_s),e.getVertexAttribute(`position`,c,vs),e.getVertexAttribute(`position`,l,ys);let u=ic(e,t,n,r,_s,vs,ys,tc);if(u){let t=new U;fa.getBarycoord(tc,_s,vs,ys,t),i&&(e.getVertexAttribute(`uv`,s,Cs),e.getVertexAttribute(`uv`,c,ws),e.getVertexAttribute(`uv`,l,Ts),u.uv=new H().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Cs),e.getVertexAttribute(`uv1`,c,ws),e.getVertexAttribute(`uv1`,l,Ts),u.uv1=new H().addScaledVector(Cs,t.x).addScaledVector(ws,t.y).addScaledVector(Ts,t.z)),o&&(e.getVertexAttribute(`normal`,s,bs),e.getVertexAttribute(`normal`,c,xs),e.getVertexAttribute(`normal`,l,Ss),u.normal=new U().addScaledVector(bs,t.x).addScaledVector(xs,t.y).addScaledVector(Ss,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};fa.getNormal(_s,vs,ys,n.normal),u.face=n,u.barycoord=t}return u}var oc=new ur,sc=new ur,cc=new ur,lc=new ur,uc=new ur,dc=new U,fc=new po,pc=new K,mc=new ds,hc=class extends rc{constructor(t,n){super(t,n),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=e,this.bindMatrix=new K,this.bindMatrixInverse=new K,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new pa),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,dc),this.boundingBox.expandByPoint(dc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new po),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,dc),this.boundingSphere.expandByPoint(dc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fc.copy(this.boundingSphere),fc.applyMatrix4(r),e.ray.intersectsSphere(fc)!==!1&&(pc.copy(r).invert(),mc.copy(e.ray).applyMatrix4(pc),this.boundingBox===null||mc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,mc))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(uc.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,uc),n.x=uc.x,n.y=uc.y,n.z=uc.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ur,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():R(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;sc.fromBufferAttribute(r.attributes.skinIndex,e),cc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(oc.copy(t),t.set(0,0,0,0)):(oc.set(t.x,t.y,t.z,1),t.set(0,0,0)),oc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=cc.getComponent(e);if(r!==0){let i=sc.getComponent(e);lc.copy(oc).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(lc,r)}}return t.isVector4&&(t.w=oc.w),t.applyMatrix4(this.bindMatrixInverse)}},gc=class extends gi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},_c=class extends lr{constructor(e=null,t=1,n=1,r,a,o,s,c,l=i,u=i,d,f){super(null,o,s,c,l,u,r,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},vc=new K,yc=new K,bc=class e{constructor(e=[],t=[]){this.uuid=pn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){R(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new K)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new K;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:yc;vc.multiplyMatrices(i,t[r]),vc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new _c(t,e,e,T,g);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(R(`Skeleton: No bone found with UUID:`,r),i=new gc),this.bones.push(i),this.boneInverses.push(new K().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},xc=class extends ao{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Sc=new K,Cc=new K,wc=[],Tc=new pa,Ec=new K,el=new rc,tl=new po,nl=class extends rc{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Ec)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new pa),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sc),Tc.copy(e.boundingBox).applyMatrix4(Sc),this.boundingBox.union(Tc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new po),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Sc),tl.copy(e.boundingSphere).applyMatrix4(Sc),this.boundingSphere.union(tl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(el.geometry=this.geometry,el.material=this.material,el.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),tl.copy(this.boundingSphere),tl.applyMatrix4(n),e.ray.intersectsSphere(tl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Sc),Cc.multiplyMatrices(n,Sc),el.matrixWorld=Cc,el.raycast(e,wc);for(let e=0,n=wc.length;e<n;e++){let n=wc[e];n.instanceId=i,n.object=this,t.push(n)}wc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new _c(new Float32Array(r*this.count),r,this.count,O,g));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},rl=new po,il=new H(.5,.5),al=new U,ol=class{constructor(e=new is,t=new is,n=new is,r=new is,i=new is,a=new is){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rl.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),rl.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rl)}intersectsSprite(e){return rl.center.set(0,0,0),rl.radius=.7071067811865476+il.distanceTo(e.center),rl.applyMatrix4(e.matrixWorld),this.intersectsSphere(rl)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(al.x=r.normal.x>0?e.max.x:e.min.x,al.y=r.normal.y>0?e.max.y:e.min.y,al.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(al)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sl=new K,cl=class e{constructor(){this.coordinateSystem=wt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];sl.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ol),n[e].setFromProjectionMatrix(sl,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ol),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},ll=class extends os{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ul=new U,dl=new U,fl=new K,pl=new ds,ml=new po,hl=new U,gl=new U,_l=class extends gi{constructor(e=new Co,t=new ll){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ul.fromBufferAttribute(t,e-1),dl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ul.distanceTo(dl);e.setAttribute(`lineDistance`,new co(n,1))}else R(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),ml.radius+=i,e.ray.intersectsSphere(ml)===!1)return;fl.copy(r).invert(),pl.copy(e.ray).applyMatrix4(fl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=vl(this,e,pl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=vl(this,e,pl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=vl(this,e,pl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=vl(this,e,pl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ul.fromBufferAttribute(s,i),dl.fromBufferAttribute(s,a),n.distanceSqToSegment(ul,dl,hl,gl)>r)return;hl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(hl);if(!(c<t.near||c>t.far))return{distance:c,point:gl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var yl=new U,bl=new U,xl=class extends _l{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)yl.fromBufferAttribute(t,e),bl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+yl.distanceTo(bl);e.setAttribute(`lineDistance`,new co(n,1))}else R(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Sl=class extends _l{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Cl=class extends os{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wl=new K,Tl=new ds,El=new po,eu=new U,tu=class extends gi{constructor(e=new Co,t=new Cl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),El.radius+=i,e.ray.intersectsSphere(El)===!1)return;wl.copy(r).invert(),Tl.copy(e.ray).applyMatrix4(wl);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);eu.fromBufferAttribute(l,n),nu(eu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)eu.fromBufferAttribute(l,a),nu(eu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function nu(e,t,n,r,i,a,o){let s=Tl.distanceSqToPoint(e);if(s<n){let n=new U;Tl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ru=class extends lr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},iu=class extends lr{constructor(e,t,n=h,r,a,o,s=i,c=i,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},r,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ar(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},au=class extends iu{constructor(e,t=h,n=301,r,a,o=i,s=i,c,l=E){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,r,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ou=class extends lr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},su=class e extends Co{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new co(c,3)),this.setAttribute(`normal`,new co(l,3)),this.setAttribute(`uv`,new co(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},cu=class e extends Co{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new co(u,3)),this.setAttribute(`normal`,new co(d,3)),this.setAttribute(`uv`,new co(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lu=class e extends cu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uu=class e extends Co{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new U,r=new U,i=new U;for(let a=0;a<t.length;a+=3)l(t[a+0],n),l(t[a+1],r),l(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new U;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new U;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=f(e)/2/Math.PI+.5,r=p(e)/Math.PI+.5;a.push(n,1-r)}u(),s()}(),this.setAttribute(`position`,new co(i,3)),this.setAttribute(`normal`,new co(i.slice(),3)),this.setAttribute(`uv`,new co(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(c(a[e][n+1]),c(a[e+1][n]),c(a[e][n])):(c(a[e][n+1]),c(a[e+1][n+1]),c(a[e+1][n]))}}function s(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function c(e){i.push(e.x,e.y,e.z)}function l(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function u(){let e=new U,t=new U,n=new U,r=new U,o=new H,s=new H,c=new H;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=f(r);d(o,u+0,e,p),d(s,u+2,t,p),d(c,u+4,n,p)}}function d(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function f(e){return Math.atan2(e.z,-e.x)}function p(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},du=class e extends uu{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},fu=class e extends Co{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},pu=class e extends Co{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new U,p=new H;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new co(s,3)),this.setAttribute(`normal`,new co(c,3)),this.setAttribute(`uv`,new co(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},mu=class e extends Co{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new co(p,3)),this.setAttribute(`normal`,new co(m,3)),this.setAttribute(`uv`,new co(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function hu(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(_u(i))i.isRenderTargetTexture?(R(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(_u(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function gu(e){let t={};for(let n=0;n<e.length;n++){let r=hu(e[n]);for(let e in r)t[e]=r[e]}return t}function _u(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function vu(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function yu(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var bu={clone:hu,merge:gu},xu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Su=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cu=class extends os{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xu,this.fragmentShader=Su,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hu(e.uniforms),this.uniformsGroups=vu(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ur().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wu=class extends Cu{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tu=class extends os{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Eu=class extends Tu{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new H(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new q(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new q(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new q(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return V(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return on(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){on(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ed=class extends os{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wr,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},td=class extends os{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=gt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},nd=class extends os{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function rd(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function id(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ad(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function od(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}function sd(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}}var cd=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},ld=class extends cd{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:I,endingEnd:I}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case L:i=e,o=2*t-n;break;case pt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case L:a=e,s=2*n-t;break;case pt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ud=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},dd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},fd=class extends cd{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=hd(n,t,g,y,r);i[p]=pd(x,o,_,b,m)}return i}};function pd(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function md(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function hd(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=pd(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=md(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var gd=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=rd(t,this.TimeBufferType),this.values=rd(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rd(e.times,Array),values:rd(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),id(e.settings)&&(n.settings={inTangents:rd(e.settings.inTangents,Array),outTangents:rd(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dd(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ud(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ld(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new fd(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ut:t=this.InterpolantFactoryMethodDiscrete;break;case dt:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth;break;case ft:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return R(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ut;case this.InterpolantFactoryMethodLinear:return dt;case this.InterpolantFactoryMethodSmooth:return F;case this.InterpolantFactoryMethodBezier:return ft}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;id(this.settings)&&(_d(this.settings.inTangents,e),_d(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;id(this.settings)&&(vd(this.settings.inTangents,e),vd(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(z(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(z(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){z(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){z(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Et(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){z(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,id(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _d(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function vd(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}gd.prototype.ValueTypeName=``,gd.prototype.TimeBufferType=Float32Array,gd.prototype.ValueBufferType=Float32Array,gd.prototype.DefaultInterpolation=dt;var yd=class extends gd{constructor(e,t,n){super(e,t,n)}};yd.prototype.ValueTypeName=`bool`,yd.prototype.ValueBufferType=Array,yd.prototype.DefaultInterpolation=ut,yd.prototype.InterpolantFactoryMethodLinear=void 0,yd.prototype.InterpolantFactoryMethodSmooth=void 0;var bd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}};bd.prototype.ValueTypeName=`color`;var xd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}};xd.prototype.ValueTypeName=`number`;var Sd=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)xn.slerpFlat(i,0,a,c-o,a,c,s);return i}},Cd=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Sd(this.times,this.values,this.getValueSize(),e)}};Cd.prototype.ValueTypeName=`quaternion`,Cd.prototype.InterpolantFactoryMethodSmooth=void 0;var wd=class extends gd{constructor(e,t,n){super(e,t,n)}};wd.prototype.ValueTypeName=`string`,wd.prototype.ValueBufferType=Array,wd.prototype.DefaultInterpolation=ut,wd.prototype.InterpolantFactoryMethodLinear=void 0,wd.prototype.InterpolantFactoryMethodSmooth=void 0;var Td=class extends gd{constructor(e,t,n,r){super(e,t,n,r)}};Td.prototype.ValueTypeName=`vector`;var Ed=class{constructor(e=``,t=-1,n=[],r=mt){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=pn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(tf(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(gd.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=ad(o);o=od(o,1,c),s=od(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new xd(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let t=e;n=t.geometry&&t.geometry.animations||t.animations}for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function ef(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return xd;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Td;case`color`:return bd;case`quaternion`:return Cd;case`bool`:case`boolean`:return yd;case`string`:return wd}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}function tf(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=ef(e.type),n;if(e.times===void 0){let t=[],n=[];sd(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),id(e.settings)&&(n.settings={inTangents:rd(e.settings.inTangents,Float32Array),outTangents:rd(e.settings.outTangents,Float32Array)}),n}var nf={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(rf(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!rf(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function rf(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var af=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},of=class{constructor(e){this.manager=e===void 0?af:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};of.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var sf={},cf=class extends Error{constructor(e,t){super(e),this.response=t}},lf=class extends of{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=nf.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(sf[e]!==void 0){sf[e].push({onLoad:t,onProgress:n,onError:r});return}sf[e]=[],sf[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&R(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=sf[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new cf(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{nf.add(`file:${e}`,t);let n=sf[e];delete sf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=sf[e];if(n===void 0)throw this.manager.itemError(e),t;delete sf[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},uf=new WeakMap,df=class extends of{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=nf.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=uf.get(a);e===void 0&&(e=[],uf.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=en(`img`);function s(){l(),t&&t(this);let n=uf.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}uf.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),nf.remove(`image:${e}`);let n=uf.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}uf.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),nf.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},ff=class extends of{constructor(e){super(e)}load(e,t,n,r){let i=new lr,a=new df(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},pf=class extends gi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mf=class extends pf{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},hf=new K,gf=new U,_f=new U,vf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ol,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new ur(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;gf.setFromMatrixPosition(e.matrixWorld),t.position.copy(gf),_f.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(_f),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){hf.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(hf,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(hf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},yf=new U,bf=new xn,xf=new U,Sf=class extends gi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=wt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(yf,bf,xf),xf.x===1&&xf.y===1&&xf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,bf,xf.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(yf,bf,xf),xf.x===1&&xf.y===1&&xf.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(yf,bf,xf.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Cf=new U,wf=new H,Tf=new H,Ef=class extends Sf{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fn*2*Math.atan(Math.tan(dn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Cf.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Cf.x,Cf.y).multiplyScalar(-e/Cf.z),Cf.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cf.x,Cf.y).multiplyScalar(-e/Cf.z)}getViewSize(e,t){return this.getViewBounds(e,wf,Tf),t.subVectors(Tf,wf)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ep=class extends vf{constructor(){super(new Ef(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=fn*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},tp=class extends pf{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new ep}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},np=class extends vf{constructor(){super(new Ef(90,1,.5,500)),this.isPointLightShadow=!0}},rp=class extends pf{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new np}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ip=class extends Sf{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ap=class extends vf{constructor(){super(new ip(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},op=class extends pf{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(gi.DEFAULT_UP),this.updateMatrix(),this.target=new gi,this.shadow=new ap}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},sp=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},cp=new WeakMap,lp=class extends of{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&R(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&R(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=nf.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{cp.has(a)===!0?(r&&r(cp.get(a)),i.manager.itemError(e),i.manager.itemEnd(e)):(t&&t(n),i.manager.itemEnd(e))});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return nf.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),cp.set(s,t),nf.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});nf.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},up=-90,dp=1,fp=class extends gi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ef(up,dp,e,t);r.layers=this.layers,this.add(r);let i=new Ef(up,dp,e,t);i.layers=this.layers,this.add(i);let a=new Ef(up,dp,e,t);a.layers=this.layers,this.add(a);let o=new Ef(up,dp,e,t);o.layers=this.layers,this.add(o);let s=new Ef(up,dp,e,t);s.layers=this.layers,this.add(s);let c=new Ef(up,dp,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},pp=class extends Ef{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},mp=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){xn.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;xn.multiplyQuaternionsFlat(e,a,e,t,e,n),xn.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},hp=RegExp(`[\\[\\]\\.:\\/]`,`g`),gp=`[^\\[\\]\\.:\\/]`,_p=`((?:WC+[\\/:])*)`.replace(`WC`,gp),vp=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,gp),yp=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,gp),bp=RegExp(`^`+_p+`([^\\[\\]:\\/]+)?`+vp+yp+`$`),xp=[`material`,`materials`,`bones`,`map`],Sp=[`__proto__`,`constructor`,`prototype`],Cp=class{constructor(e,t,n){let r=n||wp.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},wp=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(hp,``)}static parseTrackName(e){let t=bp.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);xp.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){R(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(Sp.includes(r)||Sp.includes(n.objectIndex)||Sp.includes(i)||Sp.includes(a)){z(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){z(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){z(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){z(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){z(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){z(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){z(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){z(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){z(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){z(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};wp.Composite=Cp,wp.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},wp.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},wp.prototype.GetterByBindingType=[wp.prototype._getValue_direct,wp.prototype._getValue_array,wp.prototype._getValue_arrayElement,wp.prototype._getValue_toArray],wp.prototype.SetterByBindingTypeAndVersioning=[[wp.prototype._setValue_direct,wp.prototype._setValue_direct_setNeedsUpdate,wp.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[wp.prototype._setValue_array,wp.prototype._setValue_array_setNeedsUpdate,wp.prototype._setValue_array_setMatrixWorldNeedsUpdate],[wp.prototype._setValue_arrayElement,wp.prototype._setValue_arrayElement_setNeedsUpdate,wp.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[wp.prototype._setValue_fromArray,wp.prototype._setValue_fromArray_setNeedsUpdate,wp.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Tp=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:I,endingEnd:I};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=P,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case ht:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case mt:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===lt;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=L,r.endingEnd=L):(r.endingStart=e?this.zeroSlopeAtStart?L:I:pt,r.endingEnd=t?this.zeroSlopeAtEnd?L:I:pt),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},Ep=new Float32Array(1),em=class extends ln{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new mp(wp.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new ud(new Float32Array(2),new Float32Array(2),1,Ep),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?Ed.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?mt:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new Tp(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?Ed.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},tm=new K,nm=class{constructor(e,t,n=0,r=1/0){this.ray=new ds(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):z(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return tm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(tm),this}intersectObject(e,t=!0,n=[]){return im(e,this,n,t),n.sort(rm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)im(e[r],this,n,t);return n.sort(rm),n}};function rm(e,t){return e.distance-t.distance}function im(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)im(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});function am(e,t,n,r){let i=om(r);switch(n){case C:return e*t;case O:case ee:return e*t/i.components*i.byteLength;case k:case te:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case ne:return e*t*4/i.components*i.byteLength;case re:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ie:case j:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case M:case se:return Math.max(e,16)*Math.max(t,8)/4;case ae:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:case N:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case fe:case pe:case me:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case ve:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Te:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case et:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case tt:case nt:case rt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function om(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?R(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function sm(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function cm(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var J={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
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
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
void main() {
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
}`},lm=class extends fr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ru(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new su(5,5,5),i=new Cu({name:`CubemapFromEquirect`,uniforms:hu(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new rc(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=s),new fp(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},um=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new fp(1,10,null),this._boxMesh=new rc(new su(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mm(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pm(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pm(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dm(e,t,n){return new lm(e,{minFilter:l,generateMipmaps:t,type:_,colorSpace:vt,depthBuffer:n})}function fm(e,t,n){return new Cu({name:e,uniforms:t,vertexShader:J.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function pm(e){return fm(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function mm(e){return fm(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var hm=256,gm=256,_m=512,vm=class{constructor(e){this._cubeMapGenerator=new um(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(gn(6/i),16),hm),o=Math.min(2*a,gm),c=2/o,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=dm(a,!1,!1),n.texture.minFilter=s);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=ym());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(gn(n),gm),_m);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dm(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function ym(){return fm(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var Y={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},bm={basic:{uniforms:gu([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:J.meshbasic_vert,fragmentShader:J.meshbasic_frag},lambert:{uniforms:gu([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:J.meshlambert_vert,fragmentShader:J.meshlambert_frag},phong:{uniforms:gu([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:J.meshphong_vert,fragmentShader:J.meshphong_frag},standard:{uniforms:gu([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag},toon:{uniforms:gu([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new q(0)}}]),vertexShader:J.meshtoon_vert,fragmentShader:J.meshtoon_frag},matcap:{uniforms:gu([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:J.meshmatcap_vert,fragmentShader:J.meshmatcap_frag},points:{uniforms:gu([Y.points,Y.fog]),vertexShader:J.points_vert,fragmentShader:J.points_frag},dashed:{uniforms:gu([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:J.linedashed_vert,fragmentShader:J.linedashed_frag},depth:{uniforms:gu([Y.common,Y.displacementmap]),vertexShader:J.depth_vert,fragmentShader:J.depth_frag},normal:{uniforms:gu([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:J.meshnormal_vert,fragmentShader:J.meshnormal_frag},sprite:{uniforms:gu([Y.sprite,Y.fog]),vertexShader:J.sprite_vert,fragmentShader:J.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:J.background_vert,fragmentShader:J.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:J.backgroundCube_vert,fragmentShader:J.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:J.cube_vert,fragmentShader:J.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:J.equirect_vert,fragmentShader:J.equirect_frag},distance:{uniforms:gu([Y.common,Y.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:J.distance_vert,fragmentShader:J.distance_frag},shadow:{uniforms:gu([Y.lights,Y.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:J.shadow_vert,fragmentShader:J.shadow_frag}};bm.physical={uniforms:gu([bm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:J.meshphysical_vert,fragmentShader:J.meshphysical_frag};var xm={r:0,b:0,g:0},Sm=new K,Cm=new W;Cm.set(-1,0,0,0,1,0,0,0,1);function wm(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new vm(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t,r){t.getRGB(xm,yu(e)),n.buffers.color.setClear(xm.r,xm.g,xm.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,_(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,_(o,s)},render:function(t){let r=!1,i=h(t);i===null?_(o,s):i&&i.isColor&&(_(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new rc(new su(1,1,1),new Cu({name:`BackgroundCubeMaterial`,uniforms:hu(bm.backgroundCube.uniforms),vertexShader:bm.backgroundCube.vertexShader,fragmentShader:bm.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Sm.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Cm),l.material.toneMapped=G.getTransfer(i.colorSpace)!==bt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new rc(new fu(2,2),new Cu({name:`BackgroundMaterial`,uniforms:hu(bm.background.uniforms),vertexShader:bm.background.vertexShader,fragmentShader:bm.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==bt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function Tm(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function Em(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function eh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(R(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&R(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&R(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function th(e){let t=this,n=null,r=0,i=!1,a=!1,o=new is,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var nh=256,rh=3,ih=20,ah=256,oh=16,sh=3,ch=new U,lh=new q,uh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new um(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ch}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(lh));let h=new fp(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(nh,gn(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?nh:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=dm(e,!1,!1),n=Math.log2(e)-rh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=dm(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=dh(),this._integrationMaterial=fh());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/oh);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-sh)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ah*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ph());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function dh(){return fm(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ah}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fh(){return fm(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:oh}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ph(){return fm(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ih}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function mh(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new lm(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new uh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new uh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function hh(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&on(`WebGLRenderer: `+e+` extension not supported.`),t}}}function gh(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?so:oo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function _h(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function vh(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:z(`WebGLInfo: Unknown draw mode:`,r)}}}}function yh(e,t,n){let r=new WeakMap,i=new ur;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new pr(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new H(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function bh(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var xh={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Sh(e,t,n,r,i,a){let o=new fr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Co;u.setAttribute(`position`,new co([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new co([0,2,0,0,2,0],2));let d=new wu({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new rc(u,d),p=new ip(-1,1,1,-1,0,1),m=null,h=null,g=!1,v,y=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new fr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}),c=new fr(t,n,{type:_,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new iu(t,n),a===!0&&(l.format=D,l.type=b)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&x.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,g=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},G.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=xh[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(y),e.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var Ch=new lr,wh=new iu(1,1),Th=new au(1),Eh=new pr,eg=new mr,tg=new ru,ng=[],rg=[],ig=new Float32Array(16),ag=new Float32Array(9),og=new Float32Array(4);function sg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ng[i];if(a===void 0&&(a=new Float32Array(i),ng[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function cg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function lg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ug(e,t){let n=rg[t];n===void 0&&(n=new Int32Array(t),rg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function dg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function fg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cg(n,t))return;e.uniform2fv(this.addr,t),lg(n,t)}}function pg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(cg(n,t))return;e.uniform3fv(this.addr,t),lg(n,t)}}function mg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cg(n,t))return;e.uniform4fv(this.addr,t),lg(n,t)}}function hg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),lg(n,t)}else{if(cg(n,r))return;og.set(r),e.uniformMatrix2fv(this.addr,!1,og),lg(n,r)}}function gg(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),lg(n,t)}else{if(cg(n,r))return;ag.set(r),e.uniformMatrix3fv(this.addr,!1,ag),lg(n,r)}}function _g(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(cg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),lg(n,t)}else{if(cg(n,r))return;ig.set(r),e.uniformMatrix4fv(this.addr,!1,ig),lg(n,r)}}function vg(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function yg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cg(n,t))return;e.uniform2iv(this.addr,t),lg(n,t)}}function bg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cg(n,t))return;e.uniform3iv(this.addr,t),lg(n,t)}}function xg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cg(n,t))return;e.uniform4iv(this.addr,t),lg(n,t)}}function Sg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Cg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(cg(n,t))return;e.uniform2uiv(this.addr,t),lg(n,t)}}function wg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(cg(n,t))return;e.uniform3uiv(this.addr,t),lg(n,t)}}function Tg(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(cg(n,t))return;e.uniform4uiv(this.addr,t),lg(n,t)}}function Eg(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function e_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?Eg(wh):Ch,n.setTexture2D(t||a,i)}function t_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||eg,i)}function n_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?Eg(Th):tg,n.setTextureCube(t||a,i)}function r_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Eh,i)}function i_(e){switch(e){case 5126:return dg;case 35664:return fg;case 35665:return pg;case 35666:return mg;case 35674:return hg;case 35675:return gg;case 35676:return _g;case 5124:case 35670:return vg;case 35667:case 35671:return yg;case 35668:case 35672:return bg;case 35669:case 35673:return xg;case 5125:return Sg;case 36294:return Cg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return e_;case 35679:case 36299:case 36307:return t_;case 35680:case 36300:case 36308:case 36293:return n_;case 36289:case 36303:case 36311:case 36292:return r_}}function a_(e,t){e.uniform1fv(this.addr,t)}function o_(e,t){let n=sg(t,this.size,2);e.uniform2fv(this.addr,n)}function s_(e,t){let n=sg(t,this.size,3);e.uniform3fv(this.addr,n)}function c_(e,t){let n=sg(t,this.size,4);e.uniform4fv(this.addr,n)}function l_(e,t){let n=sg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function u_(e,t){let n=sg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function d_(e,t){let n=sg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function f_(e,t){e.uniform1iv(this.addr,t)}function p_(e,t){e.uniform2iv(this.addr,t)}function m_(e,t){e.uniform3iv(this.addr,t)}function h_(e,t){e.uniform4iv(this.addr,t)}function g_(e,t){e.uniform1uiv(this.addr,t)}function __(e,t){e.uniform2uiv(this.addr,t)}function v_(e,t){e.uniform3uiv(this.addr,t)}function y_(e,t){e.uniform4uiv(this.addr,t)}function b_(e,t,n){let r=this.cache,i=t.length,a=ug(n,i),o;cg(r,a)||(e.uniform1iv(this.addr,a),lg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?Eg(wh):Ch;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function x_(e,t,n){let r=this.cache,i=t.length,a=ug(n,i);cg(r,a)||(e.uniform1iv(this.addr,a),lg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||eg,a[e])}function S_(e,t,n){let r=this.cache,i=t.length,a=ug(n,i),o;cg(r,a)||(e.uniform1iv(this.addr,a),lg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?Eg(Th):tg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function C_(e,t,n){let r=this.cache,i=t.length,a=ug(n,i);cg(r,a)||(e.uniform1iv(this.addr,a),lg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Eh,a[e])}function w_(e){switch(e){case 5126:return a_;case 35664:return o_;case 35665:return s_;case 35666:return c_;case 35674:return l_;case 35675:return u_;case 35676:return d_;case 5124:case 35670:return f_;case 35667:case 35671:return p_;case 35668:case 35672:return m_;case 35669:case 35673:return h_;case 5125:return g_;case 36294:return __;case 36295:return v_;case 36296:return y_;case 35678:case 36198:case 36298:case 36306:case 35682:return b_;case 35679:case 36299:case 36307:return x_;case 35680:case 36300:case 36308:case 36293:return S_;case 36289:case 36303:case 36311:case 36292:return C_}}var T_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=i_(t.type)}},E_=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=w_(t.type)}},e1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},t1=/(\w+)(\])?(\[|\.)?/g;function n1(e,t){e.seq.push(t),e.map[t.id]=t}function r1(e,t,n){let r=e.name,i=r.length;for(t1.lastIndex=0;;){let a=t1.exec(r),o=t1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){n1(n,l===void 0?new T_(s,e,t):new E_(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new e1(s),n1(n,e)),n=e}}}var i1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);r1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function a1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var o1=37297,s1=0;function c1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var l1=new W;function u1(e){G._getMatrix(l1,G.workingColorSpace,e);let t=`mat3( ${l1.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case yt:return[t,`LinearTransferOETF`];case bt:return[t,`sRGBTransferOETF`];default:return R(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function d1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+c1(e.getShaderSource(t),r)}return i}var f1={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},p1=new U;function m1(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function h1(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function g1(e){return e!==``}function _1(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function v1(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function b1(e){return e.replace(y1,x1)}function x1(e,t){let n=J[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return b1(n)}var S1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function C1(e){return e.replace(S1,w1)}function w1(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function T1(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var E1={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},e0={302:`ENVMAP_MODE_REFRACTION`},t0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function n0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return E1[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:e0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:t0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(g1).join(`
`),p=m1(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g1).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(g1).join(`
`)).length>0&&(g+=`
`)):(h=[T1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(g1).join(`
`),g=[T1(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:J.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=f1[t];return n===void 0?(R(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,J.colorspace_pars_fragment,function(e,t){let n=u1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(G.getLuminanceCoefficients(p1),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${p1.x.toFixed(4)}, ${p1.y.toFixed(4)}, ${p1.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(g1).join(`
`)),o=b1(o),o=_1(o,n),o=v1(o,n),s=b1(s),s=_1(s,n),s=v1(s,n),o=C1(o),s=C1(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=a1(i,i.VERTEX_SHADER,v),x=a1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=d1(i,b,`vertex`),n=d1(i,x,`fragment`);z(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):R(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new i1(i,m),w=h1(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,o1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=s1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var r0=0,i0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new a0(e),t.set(e,n)),n}},a0=class{constructor(e){this.id=r0++,this.code=e,this.usedTimes=0}};function o0(e,t,n,r,i,a){let o=new Tr,s=new i0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&R(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,ee,k;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=bm[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),ee=e.id,k=t.id}let te=e.getRenderTarget(),ne=e.state.buffers.depth.getReversed(),re=m.isInstancedMesh===!0,A=m.isBatchedMesh===!0,ie=!!i.map,j=!!i.matcap,ae=!!x,M=ae&&x.isPMREMTexture===!0,oe=!!i.aoMap,se=!!i.lightMap,ce=!!i.bumpMap&&i.wireframe===!1,le=!!i.normalMap,ue=!!i.displacementMap,N=!!i.emissiveMap,de=!!i.metalnessMap,fe=!!i.roughnessMap,pe=i.anisotropy>0,me=i.clearcoat>0,he=i.diffuseRoughness>0,ge=i.dispersion>0,_e=i.retroreflectivity>0,ve=i.iridescence>0,ye=i.sheen>0,be=i.transmission>0,xe=pe&&!!i.anisotropyMap,Se=me&&!!i.clearcoatMap,Ce=me&&!!i.clearcoatNormalMap,we=me&&!!i.clearcoatRoughnessMap,Te=he&&!!i.diffuseRoughnessMap,Ee=ve&&!!i.iridescenceMap,et=ve&&!!i.iridescenceThicknessMap,tt=ye&&!!i.sheenColorMap,nt=ye&&!!i.sheenRoughnessMap,rt=!!i.specularMap,it=!!i.specularColorMap,at=!!i.specularIntensityMap,ot=be&&!!i.transmissionMap,st=be&&!!i.thicknessMap,ct=!!i.gradientMap,P=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,dt=!!i.extensions,F=0;i.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(F=e.toneMapping);let ft=M?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,I={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:A,batchingColor:A&&m._colorsTexture!==null,instancing:re,instancingColor:re&&m.instanceColor!==null,instancingMorph:re&&m.morphTexture!==null,outputColorSpace:te===null?e.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ie,matcap:j,envMap:ae,envMapMode:ae&&x.mapping,envMapPMREM:M,envMapMaxLod:M?ft.length-1:null,envMapSize:M?ft[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:N,normalMapObjectSpace:le&&i.normalMapType===1,normalMapTangentSpace:le&&i.normalMapType===0,packedNormalMap:le&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:xe,clearcoat:me,clearcoatMap:Se,clearcoatNormalMap:Ce,clearcoatRoughnessMap:we,diffuseRoughness:he,diffuseRoughnessMap:Te,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ee,iridescenceThicknessMap:et,sheen:ye,sheenColorMap:tt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:it,specularIntensityMap:at,transmission:be,transmissionMap:ot,thicknessMap:st,gradientMap:ct,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:P,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:ie&&p(i.map.channel),aoMapUv:oe&&p(i.aoMap.channel),lightMapUv:se&&p(i.lightMap.channel),bumpMapUv:ce&&p(i.bumpMap.channel),normalMapUv:le&&p(i.normalMap.channel),displacementMapUv:ue&&p(i.displacementMap.channel),emissiveMapUv:N&&p(i.emissiveMap.channel),metalnessMapUv:de&&p(i.metalnessMap.channel),roughnessMapUv:fe&&p(i.roughnessMap.channel),anisotropyMapUv:xe&&p(i.anisotropyMap.channel),clearcoatMapUv:Se&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Ce&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Te&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ee&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:et&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:tt&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:nt&&p(i.sheenRoughnessMap.channel),specularMapUv:rt&&p(i.specularMap.channel),specularColorMapUv:it&&p(i.specularColorMap.channel),specularIntensityMapUv:at&&p(i.specularIntensityMap.channel),transmissionMapUv:ot&&p(i.transmissionMap.channel),thicknessMapUv:st&&p(i.thicknessMap.channel),alphaMapUv:P&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||pe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(ie||P),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ne,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:F,decodeVideoTexture:ie&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:N&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:dt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(dt&&i.extensions.multiDraw===!0||A)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return I.vertexUv1s=c.has(1),I.vertexUv2s=c.has(2),I.vertexUv3s=c.has(3),c.clear(),I},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(m(t,e),h(t,e)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=bm[t];n=bu.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new n0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function s0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function c0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function l0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function u0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||c0),r.length>1&&r.sort(t||l0),i.length>1&&i.sort(t||l0)}}}function d0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new u0,e.set(t,[i])):n>=r.length?(i=new u0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function f0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new q};break;case`SpotLight`:n={position:new U,direction:new U,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}function p0(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var m0=0;function h0(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function g0(e){let t=new f0,n=p0(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new K,o=new K;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(h0);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Y.LTC_FLOAT_1,r.rectAreaLTC2=Y.LTC_FLOAT_2):(r.rectAreaLTC1=Y.LTC_HALF_1,r.rectAreaLTC2=Y.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=m0++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function _0(e){let t=new g0(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function v0(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _0(e),t.set(n,[a])):r>=i.length?(a=new _0(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var y0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,b0=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,x0=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],S0=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],C0=new K,w0=new U,T0=new U;function E0(e,t,n){let r=new ol,a=new H,o=new H,c=new ur,l=new td,u=new nd,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},m=new Cu({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:y0,fragmentShader:b0}),v=m.clone();v.defines.HORIZONTAL_PASS=1;let y=new Co;y.setAttribute(`position`,new ao(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new rc(y,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(R(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){R(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),o.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/y.x),a.x=o.x*y.x,p.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/y.y),a.y=o.y*y.y,p.mapSize.y=o.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){R(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new fr(a.x,a.y,{format:k,type:_,minFilter:s,magFilter:s,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new iu(a.x,a.y,g),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=E,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new lm(a.x),p.map.depthTexture=new au(a.x,h)):(p.map=new fr(a.x,a.y),p.map.depthTexture=new iu(a.x,a.y,h)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=E,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=s,p.map.depthTexture.magFilter=s):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&0xfffffffe?p.camera.layers:l.layers;for(let t=0;t<x;t++){let i=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),w0.setFromMatrixPosition(d.matrixWorld),e.position.copy(w0),T0.copy(e.position),T0.add(x0[t]),e.up.copy(S0[t]),e.lookAt(T0),e.updateMatrixWorld(),n.makeTranslation(-w0.x,-w0.y,-w0.z),C0.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(C0,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),m.viewport(c)}r=p.getFrustum(t),T(n,l,i,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);m.defines.VSM_SAMPLES!==n.blurSamples&&(m.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,m.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new fr(a.x,a.y,{format:k,type:_}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),m.uniforms.shadow_pass.value=n.map.depthTexture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function T(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)T(l[e],i,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ev(e,t){let n=new function(){let t=!1,n=new ur,r=null,i=new ur(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ce(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=cn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ce(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,te=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),k=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(ne)[1]),k=te>=1);let re=null,A={},ie=e.getParameter(e.SCISSOR_BOX),j=e.getParameter(e.VIEWPORT),ae=new ur().fromArray(ie),M=new ur().fromArray(j);function oe(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let se={};se[e.TEXTURE_2D]=oe(e.TEXTURE_2D,e.TEXTURE_2D,1),se[e.TEXTURE_CUBE_MAP]=oe(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),se[e.TEXTURE_2D_ARRAY]=oe(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),se[e.TEXTURE_3D]=oe(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ce(e.DEPTH_TEST),r.setFunc(3),fe(!1),pe(1),ce(e.CULL_FACE),de(0);function ce(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function le(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ue={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ue[103]=e.MIN,ue[104]=e.MAX;let N={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function de(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(le(e.BLEND),p=!1);else if(p===!1&&(ce(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:z(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:z(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:z(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:z(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ue[n],ue[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(N[r],N[i],N[o],N[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function fe(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function pe(t){t===0?le(e.CULL_FACE):(ce(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function me(t,n,i){t?(ce(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):le(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ce,disable:le,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:de,setMaterial:function(t,a){t.side===2?le(e.CULL_FACE):ce(e.CULL_FACE);let o=t.side===1;a&&(o=!o),fe(o),t.blending===1&&t.transparent===!1?de(0):de(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),me(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ce(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:fe,setCullFace:pe,setLineWidth:function(t){t!==E&&(k&&e.lineWidth(t),E=t)},setPolygonOffset:me,setScissorTest:function(t){t?ce(e.SCISSOR_TEST):le(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+ee-1),re!==t&&(e.activeTexture(t),re=t)},bindTexture:function(t,n,r){r===void 0&&(r=re===null?e.TEXTURE0+ee-1:re);let i=A[r];i===void 0&&(i={type:void 0,texture:void 0},A[r]=i),(i.type!==t||i.texture!==n)&&(re!==r&&(e.activeTexture(r),re=r),e.bindTexture(t,n||se[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=A[re];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){z(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){z(`WebGLState:`,e)}},scissor:function(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))},viewport:function(t){M.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),M.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},re=null,A={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ae.set(0,0,e.canvas.width,e.canvas.height),M.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function tv(e,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new H,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):en(`canvas`)}function O(e,t,n){let r=1,i=it(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),R(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&R(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function ee(e){return e.type===1015&&(u.has(`OES_texture_float_linear`)===!1||u.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function k(t){e.generateMipmap(t)}function te(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function ne(t,n,r,i,a,o=!1){if(t!==null){if(e[t]!==void 0)return e[t];R(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let s;i&&((s=u.get(`EXT_texture_norm16`))||R(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let c=n;if(n===e.RED&&(r===e.FLOAT&&(c=e.R32F),r===e.HALF_FLOAT&&(c=e.R16F),r===e.UNSIGNED_BYTE&&(c=e.R8),r===e.UNSIGNED_SHORT&&s&&(c=s.R16_EXT),r===e.SHORT&&s&&(c=s.R16_SNORM_EXT)),n===e.RED_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.R8UI),r===e.UNSIGNED_SHORT&&(c=e.R16UI),r===e.UNSIGNED_INT&&(c=e.R32UI),r===e.BYTE&&(c=e.R8I),r===e.SHORT&&(c=e.R16I),r===e.INT&&(c=e.R32I)),n===e.RG&&(r===e.FLOAT&&(c=e.RG32F),r===e.HALF_FLOAT&&(c=e.RG16F),r===e.UNSIGNED_BYTE&&(c=e.RG8),r===e.UNSIGNED_SHORT&&s&&(c=s.RG16_EXT),r===e.SHORT&&s&&(c=s.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RG8UI),r===e.UNSIGNED_SHORT&&(c=e.RG16UI),r===e.UNSIGNED_INT&&(c=e.RG32UI),r===e.BYTE&&(c=e.RG8I),r===e.SHORT&&(c=e.RG16I),r===e.INT&&(c=e.RG32I)),n===e.RGB_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGB8UI),r===e.UNSIGNED_SHORT&&(c=e.RGB16UI),r===e.UNSIGNED_INT&&(c=e.RGB32UI),r===e.BYTE&&(c=e.RGB8I),r===e.SHORT&&(c=e.RGB16I),r===e.INT&&(c=e.RGB32I)),n===e.RGBA_INTEGER&&(r===e.UNSIGNED_BYTE&&(c=e.RGBA8UI),r===e.UNSIGNED_SHORT&&(c=e.RGBA16UI),r===e.UNSIGNED_INT&&(c=e.RGBA32UI),r===e.BYTE&&(c=e.RGBA8I),r===e.SHORT&&(c=e.RGBA16I),r===e.INT&&(c=e.RGBA32I)),n===e.RGB&&(r===e.UNSIGNED_SHORT&&s&&(c=s.RGB16_EXT),r===e.SHORT&&s&&(c=s.RGB16_SNORM_EXT),r===e.UNSIGNED_INT_5_9_9_9_REV&&(c=e.RGB9_E5),r===e.UNSIGNED_INT_10F_11F_11F_REV&&(c=e.R11F_G11F_B10F)),n===e.RGBA){let t=o?yt:G.getTransfer(a);r===e.FLOAT&&(c=e.RGBA32F),r===e.HALF_FLOAT&&(c=e.RGBA16F),r===e.UNSIGNED_BYTE&&(c=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),r===e.UNSIGNED_SHORT&&s&&(c=s.RGBA16_EXT),r===e.SHORT&&s&&(c=s.RGBA16_SNORM_EXT),r===e.UNSIGNED_SHORT_4_4_4_4&&(c=e.RGBA4),r===e.UNSIGNED_SHORT_5_5_5_1&&(c=e.RGB5_A1)}return(c===e.R16F||c===e.R32F||c===e.RG16F||c===e.RG32F||c===e.RGBA16F||c===e.RGBA32F)&&u.get(`EXT_color_buffer_float`),c}function re(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,R(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return ee(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ie(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function j(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ae(e){oe(e.target)}function M(e){se(e.target)}function oe(e){e.removeEventListener(`dispose`,ae),j(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function se(e){e.removeEventListener(`dispose`,M),j(e),ue(e)}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(t){let n=f.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=S.get(r);delete i[n.__cacheKey],h.memory.textures--}function ue(t){let n=f.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&oe(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=f.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),h.memory.textures--),f.remove(i[t])}f.remove(t)}let N=0;function de(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function fe(t,n){let r=f.get(t);if(t.isVideoTexture&&function(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)R(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)R(`WebGLRenderer: Texture marked for update but image is incomplete`);else{xe(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);d.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function pe(t,n){let r=f.get(t);t.version>0&&r.__version!==t.version?Se(r,t,n):d.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let me={[t]:e.REPEAT,[n]:e.CLAMP_TO_EDGE,[r]:e.MIRRORED_REPEAT},he={[i]:e.NEAREST,[a]:e.NEAREST_MIPMAP_NEAREST,[o]:e.NEAREST_MIPMAP_LINEAR,[s]:e.LINEAR,[c]:e.LINEAR_MIPMAP_NEAREST,[l]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function _e(t,n){let r=n.magFilter,o=n.minFilter;if(n.type===1015&&n.format!==1026&&n.format!==1027&&u.has(`OES_texture_float_linear`)===!1&&((r!==1003||o!==1003&&o!==1004)&&on(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),r=i,o=o!==1003&&o!==1006&&n.mipmaps.length>0?a:i),e.texParameteri(t,e.TEXTURE_WRAP_S,me[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,me[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,me[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,he[r]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,he[o]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ge[n.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||f.get(n).__currentAnisotropy){let r=u.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,p.getMaxAnisotropy())),f.get(n).__currentAnisotropy=n.anisotropy}}}function ve(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ae),ie(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let o=de(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},h.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&le(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ye(e,t,n){return Math.floor(Math.floor(e/n)/t)}function be(t,n,r,i){let a=t.updateRanges;if(a.length===0)d.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{a.sort((e,t)=>e.start-t.start);let o=0;for(let e=1;e<a.length;e++){let t=a[o],r=a[e],i=t.start+t.count,s=ye(r.start,n.width,4),c=ye(t.start,n.width,4);r.start<=i+1&&s===c&&ye(r.start+r.count-1,n.width,4)===s?t.count=Math.max(t.count,r.start+r.count-t.start):(++o,a[o]=r)}a.length=o+1;let s=d.getParameter(e.UNPACK_ROW_LENGTH),c=d.getParameter(e.UNPACK_SKIP_PIXELS),l=d.getParameter(e.UNPACK_SKIP_ROWS);d.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,o=a.length;t<o;t++){let o=a[t],s=Math.floor(o.start/4),c=Math.ceil(o.count/4),l=s%n.width,u=Math.floor(s/n.width),f=c;d.pixelStorei(e.UNPACK_SKIP_PIXELS,l),d.pixelStorei(e.UNPACK_SKIP_ROWS,u),d.texSubImage2D(e.TEXTURE_2D,0,l,u,f,1,r,i,n.data)}t.clearUpdateRanges(),d.pixelStorei(e.UNPACK_ROW_LENGTH,s),d.pixelStorei(e.UNPACK_SKIP_PIXELS,c),d.pixelStorei(e.UNPACK_SKIP_ROWS,l)}}function xe(t,n,r){let i=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(i=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(i=e.TEXTURE_3D);let a=ve(t,n),o=n.source;d.bindTexture(i,t.__webglTexture,e.TEXTURE0+r);let s=f.get(o);if(o.version!==s.__version||a===!0){if(d.activeTexture(e.TEXTURE0+r),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=G.getPrimaries(G.workingColorSpace),r=n.colorSpace===``?null:G.getPrimaries(n.colorSpace),i=n.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let c=O(n.image,!1,p.maxTextureSize);c=rt(n,c);let l=m.convert(n.format,n.colorSpace),u=m.convert(n.type),f=ne(n.internalFormat,l,u,n.normalized,n.colorSpace,n.isVideoTexture);_e(i,n);let h,g=n.mipmaps,_=n.isVideoTexture!==!0,v=s.__version===void 0||a===!0,y=o.dataReady,x=A(n,c);if(n.isDepthTexture)f=re(n.format===D,n.type),v&&(_?d.texStorage2D(e.TEXTURE_2D,1,f,c.width,c.height):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,null));else if(n.isDataTexture){if(g.length>0){_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data);n.generateMipmaps=!1}else _?(v&&d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height),y&&be(n,c,l,u)):d.texImage2D(e.TEXTURE_2D,0,f,c.width,c.height,0,l,u,c.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){_&&v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,g[0].width,g[0].height,c.depth);for(let t=0,r=g.length;t<r;t++)if(h=g[t],n.format!==1023){if(l!==null){if(_){if(y){if(n.layerUpdates.size>0){let r=am(h.width,h.height,n.format,n.type);for(let i of n.layerUpdates){let n=h.data.subarray(i*r/h.data.BYTES_PER_ELEMENT,(i+1)*r/h.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,h.width,h.height,1,l,n)}}else d.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,h.data)}}else d.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,h.data,0,0)}else R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&d.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,c.depth,l,u,h.data):d.texImage3D(e.TEXTURE_2D_ARRAY,t,f,h.width,h.height,c.depth,0,l,u,h.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{_&&v&&d.texStorage2D(e.TEXTURE_2D,x,f,g[0].width,g[0].height);for(let t=0,r=g.length;t<r;t++)h=g[t],n.format===1023?_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,u,h.data):d.texImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,l,u,h.data):l===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&d.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,l,h.data):d.compressedTexImage2D(e.TEXTURE_2D,t,f,h.width,h.height,0,h.data)}}else if(n.isDataArrayTexture){if(_){if(v&&d.texStorage3D(e.TEXTURE_2D_ARRAY,x,f,c.width,c.height,c.depth),y){if(n.layerUpdates.size>0){let t=am(c.width,c.height,n.format,n.type);for(let r of n.layerUpdates){let n=c.data.subarray(r*t/c.data.BYTES_PER_ELEMENT,(r+1)*t/c.data.BYTES_PER_ELEMENT);d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,r,c.width,c.height,1,l,u,n)}n.clearLayerUpdates()}else d.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)}}else d.texImage3D(e.TEXTURE_2D_ARRAY,0,f,c.width,c.height,c.depth,0,l,u,c.data)}else if(n.isData3DTexture)_?(v&&d.texStorage3D(e.TEXTURE_3D,x,f,c.width,c.height,c.depth),y&&d.texSubImage3D(e.TEXTURE_3D,0,0,0,0,c.width,c.height,c.depth,l,u,c.data)):d.texImage3D(e.TEXTURE_3D,0,f,c.width,c.height,c.depth,0,l,u,c.data);else if(n.isFramebufferTexture){if(v){if(_)d.texStorage2D(e.TEXTURE_2D,x,f,c.width,c.height);else{let t=c.width,n=c.height;for(let r=0;r<x;r++)d.texImage2D(e.TEXTURE_2D,r,f,t,n,0,l,u,null),t>>=1,n>>=1}}}else if(n.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let r=e.canvas,i;if(r.getAttribute(`content`)!==`drawable`&&r.setAttribute(`content`,`drawable`),c.hasAttribute(`drawable`)||c.setAttribute(`drawable`,``),c.parentNode!==r){r.appendChild(c),b.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}try{i=r.getElementImageDefaultSize(c)}catch(e){if(e.name!==`InvalidStateError`)throw e;r.requestPaint();return}let a=Math.ceil(i.width),o=Math.ceil(i.height);if(a===0||o===0)return;(v||t.__width!==a||t.__height!==o)&&(d.texImage2D(e.TEXTURE_2D,0,e.RGBA8,a,o,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=a,t.__height=o),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,c,{width:a,height:o}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=it(g[0]);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}for(let t=0,n=g.length;t<n;t++)h=g[t],_?y&&d.texSubImage2D(e.TEXTURE_2D,t,0,0,l,u,h):d.texImage2D(e.TEXTURE_2D,t,f,l,u,h);n.generateMipmaps=!1}else if(_){if(v){let t=it(c);d.texStorage2D(e.TEXTURE_2D,x,f,t.width,t.height)}y&&d.texSubImage2D(e.TEXTURE_2D,0,0,0,l,u,c)}else d.texImage2D(e.TEXTURE_2D,0,f,l,u,c);ee(n)&&n.mipmapsAutoUpdate===!0&&k(i),s.__version=o.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Se(t,n,r){if(n.image.length!==6)return;let i=ve(t,n),a=n.source;d.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+r);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(e.TEXTURE0+r);let t=G.getPrimaries(G.workingColorSpace),s=n.colorSpace===``?null:G.getPrimaries(n.colorSpace),c=n.colorSpace===``||t===s?e.NONE:e.BROWSER_DEFAULT_WEBGL;d.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),d.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),d.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),d.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let l=n.isCompressedTexture||n.image[0].isCompressedTexture,u=n.image[0]&&n.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!l&&!u?f[e]=O(n.image[e],!0,p.maxCubemapSize):f[e]=u?n.image[e].image:n.image[e],f[e]=rt(n,f[e]);let h=f[0],g=m.convert(n.format,n.colorSpace),_=m.convert(n.type),v=ne(n.internalFormat,g,_,n.normalized,n.colorSpace),y=n.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=A(n,h),C;if(_e(e.TEXTURE_CUBE_MAP,n),n.isDepthTexture){if(v=re(n.format===D,n.type),b){if(y)d.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(l){y&&b&&d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=f[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];n.format===1023?y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?R(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):d.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=n.mipmaps,y&&b){C.length>0&&S++;let t=it(f[0]);d.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(u){y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,f[t].width,f[t].height,g,_,f[t].data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,f[t].width,f[t].height,0,g,_,f[t].data);for(let n=0;n<C.length;n++){let r=C[n].image[t].image;y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,g,_,r.data):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,r.width,r.height,0,g,_,r.data)}}else{y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,f[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,f[t]);for(let n=0;n<C.length;n++){let r=C[n];y?x&&d.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,g,_,r.image[t]):d.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,v,g,_,r.image[t])}}}ee(n)&&n.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),o.__version=a.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,r,i,a,o){let s=m.convert(r.format,r.colorSpace),c=m.convert(r.type),l=ne(r.internalFormat,s,c,r.normalized,r.colorSpace),u=f.get(n),p=f.get(r);if(p.__renderTarget=n,!u.__hasExternalTextures){let t=Math.max(1,n.width>>o),r=Math.max(1,n.height>>o);a===e.TEXTURE_3D||a===e.TEXTURE_2D_ARRAY?d.texImage3D(a,o,l,t,r,n.depth,0,s,c,null):d.texImage2D(a,o,l,t,r,0,s,c,null)}d.bindFramebuffer(e.FRAMEBUFFER,t),nt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,a,p.__webglTexture,0,tt(n)):(a===e.TEXTURE_2D||a>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&a<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,a,p.__webglTexture,o),d.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=re(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=m.convert(a.format,a.colorSpace),s=m.convert(a.type),c=ne(a.internalFormat,o,s,a.normalized,a.colorSpace);nt(n)?g.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,tt(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,tt(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let a=f.get(n.depthTexture);a.__renderTarget=n;let o=i?n.depthTexture.image[0]:n.depthTexture.image;a.__webglTexture&&o.width===n.width&&o.height===n.height||(o.width=n.width,o.height=n.height,n.depthTexture.needsUpdate=!0),i?pe(n.depthTexture,0):fe(n.depthTexture,0);let s=a.__webglTexture,c=tt(n),l=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,u=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)nt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else if(n.depthTexture.format===1027)nt(n)?g.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,u,l,s,0,c):e.framebufferTexture2D(e.FRAMEBUFFER,u,l,s,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ee(t){let n=f.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Te(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(n.__webglFramebuffer[0],t,0):Te(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),we(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):d.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),we(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}d.bindFramebuffer(e.FRAMEBUFFER,null)}let et=[];function tt(e){return Math.min(p.maxSamples,e.samples)}function nt(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function rt(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&R(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):z(`WebGLTextures: Unsupported texture color space:`,n)),t}function it(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=N;return e>=p.maxTextures&&R(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),N+=1,e},this.resetTextureUnits=function(){N=0},this.getTextureUnits=function(){return N},this.setTextureUnits=function(e){N=e},this.setTexture2D=fe,this.setTexture2DArray=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),d.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let r=f.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?xe(r,t,n):d.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=pe,this.rebindTextures=function(t,n,r){let i=f.get(t);n!==void 0&&Ce(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&Ee(t)},this.setupRenderTarget=function(t){let n=t.texture,r=f.get(t),i=f.get(n);t.addEventListener(`dispose`,M),ie(t);let a=t.textures,o=t.isWebGLCubeRenderTarget===!0,s=a.length>1;if(s||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,h.memory.textures++),o){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(s)for(let t=0,n=a.length;t<n;t++){let n=f.get(a[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),h.memory.textures++)}if(t.samples>0&&nt(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],d.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<a.length;n++){let i=a[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let o=m.convert(i.format,i.colorSpace),s=m.convert(i.type),c=ne(i.internalFormat,o,s,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),l=tt(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),we(r.__webglDepthRenderbuffer,t,!0)),d.bindFramebuffer(e.FRAMEBUFFER,null)}}if(o){d.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),_e(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)Ce(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);ee(n)?k(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}else if(s){for(let n=0,i=a.length;n<i;n++){let i=a[n],o=f.get(i),s=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(s=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(s,o.__webglTexture),_e(s,i),Ce(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,s,0),ee(i)&&k(s)}d.unbindTexture()}else{let a=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(a=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),d.bindTexture(a,i.__webglTexture),_e(a,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)Ce(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,a,i);else Ce(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,a,0);ee(n)?k(a):n.mipmaps.length>0&&e.texParameteri(a,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),d.unbindTexture()}t.depthBuffer&&Ee(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(ee(r)&&r.mipmapsAutoUpdate===!0){let t=te(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),k(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(nt(t)===!1){let n=t.textures,r=t.width,i=t.height,a=e.COLOR_BUFFER_BIT,o=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,s=f.get(t),c=n.length>1;if(c)for(let t=0;t<n.length;t++)d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);d.bindFramebuffer(e.READ_FRAMEBUFFER,s.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer[0]):d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglFramebuffer);for(let l=0;l<n.length;l++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(a|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(a|=e.STENCIL_BUFFER_BIT)),c){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,s.__webglColorRenderbuffer[l]);let t=f.get(n[l]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,a,e.NEAREST),_===!0&&(et.length=0,et.push(e.COLOR_ATTACHMENT0+l),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&et.push(o),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,et))}if(d.bindFramebuffer(e.READ_FRAMEBUFFER,null),d.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),c)for(let t=0;t<n.length;t++){d.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,s.__webglColorRenderbuffer[t]);let r=f.get(n[t]).__webglTexture;d.bindFramebuffer(e.FRAMEBUFFER,s.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}d.bindFramebuffer(e.DRAW_FRAMEBUFFER,s.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&_){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=Ce,this.useMultisampledRTT=nt,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?se(t):oe(t))}C.clear(),b.clear()}}function nv(e,t){return{convert:function(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var rv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iv=`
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

}`,av=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ou(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cu({vertexShader:rv,fragmentShader:iv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rc(new fu(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ov=class extends ln{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new av,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],O=new H,ee=null,k=null,te=new Ef;te.viewport=new ur;let ne=new Ef;ne.viewport=new ur;let re=[te,ne],A=new pp,ie=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new yi,C[e]=t),t.getHandSpace()};function ae(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,ae),r.removeEventListener(`selectstart`,ae),r.removeEventListener(`selectend`,ae),r.removeEventListener(`squeeze`,ae),r.removeEventListener(`squeezestart`,ae),r.removeEventListener(`squeezeend`,ae),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,oe);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}ie=null,j=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(ee),e.setSize(O.width,O.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&R(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,ae),r.addEventListener(`selectstart`,ae),r.addEventListener(`selectend`,ae),r.addEventListener(`squeeze`,ae),r.addEventListener(`squeezestart`,ae),r.addEventListener(`squeezeend`,ae),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,oe),y.xrCompatible!==!0&&await t.makeXRCompatible(),ee=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new fr(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new iu(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new fr(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function oe(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function se(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),A.near=ne.near=te.near=t,A.far=ne.far=te.far=n,(ie!==A.near||j!==A.far)&&(r.updateRenderState({depthNear:A.near,depthFar:A.far}),ie=A.near,j=A.far),A.layers.mask=e.layers.mask|6,te.layers.mask=A.layers.mask&-5,ne.layers.mask=A.layers.mask&-3;let i=e.parent,a=A.cameras;se(A,i);for(let e=0;e<a.length;e++)se(a[e],i);A.projectionMatrix.copy(te.projectionMatrix),A.projectionMatrixInverse.copy(te.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ce(e,A,i)};function ce(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=fn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(A)},this.getCameraTexture=function(e){return v[e]};let le=null,ue=new sm;ue.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==A.cameras.length&&(A.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new Ef,o.layers.enable(n),o.viewport=new ur,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(A.matrix.copy(o.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),i===!0&&A.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new ou,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}le&&le(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}),this.setAnimationLoop=function(e){le=e},this.dispose=function(){}}},sv=new K,cv=new W;cv.set(-1,0,0,0,1,0,0,0,1);function lv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(sv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(cv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yu(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function uv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?R(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):R(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var dv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fv=null;function pv(){return fv===null&&(fv=new _c(dv,16,16,k,_),fv.name=`DFG_LUT`,fv.minFilter=s,fv.magFilter=s,fv.wrapS=n,fv.wrapT=n,fv.generateMipmaps=!1,fv.needsUpdate=!0),fv}var mv=class{constructor(e={}){let{canvas:t=tn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1,outputBufferType:g=u}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=g,C=new Set([ne,te,ee]),w=new Set([u,h,p,b,v,y]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[],intensity:[]},O=null,k=null,re=[],A=[],ie=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,ae=!1,M=null,oe=null,se=null,ce=null;this._outputColorSpace=_t;let le=0,ue=0,N=null,de=-1,fe=null,pe=new ur,me=new ur,he=null,ge=new q(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new ur(0,0,ve,ye),we=new ur(0,0,ve,ye),Te=!1,Ee=new ol,et=new cl,tt=!1,nt=!1,rt=new K,it=new U,at=new ur,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},st=!1;function ct(){return N===null?be:1}let P=n;function lt(e,n){return t.getContext(e,n)}let ut,dt,F,ft,I,L,pt,mt,ht,gt,vt,yt,bt,xt,St,Ct,Tt,Et,en,nn,an,on,cn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,un,!1),t.addEventListener(`webglcontextrestored`,dn,!1),t.addEventListener(`webglcontextcreationerror`,fn,!1),P===null){let t=`webgl2`;if((P=lt(t,e))===null)throw lt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ln()}catch(e){throw t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),z(`WebGLRenderer: `+e.message),e}function ln(){ut=new hh(P),ut.init(),an=new nv(P,ut),dt=new eh(P,ut,e,an),F=new ev(P,ut),dt.reversedDepthBuffer&&m&&F.buffers.depth.setReversed(!0),oe=P.createFramebuffer(),se=P.createFramebuffer(),ce=P.createFramebuffer(),ft=new vh(P),I=new s0,L=new tv(P,ut,F,I,dt,an,ft),pt=new mh(j),mt=new cm(P),on=new Tm(P,mt),ht=new gh(P,mt,ft,on),gt=new bh(P,ht,mt,on,ft),Et=new yh(P,dt,L),St=new th(I),vt=new o0(j,pt,ut,dt,on,St),yt=new lv(j,I),bt=new d0,xt=new v0(ut),Tt=new wm(j,pt,F,gt,x,s),Ct=new E0(j,gt,dt),cn=new uv(P,ft,dt,F),en=new Em(P,ut,ft),nn=new _h(P,ut,ft),ft.programs=vt.programs,j.capabilities=dt,j.extensions=ut,j.properties=I,j.renderLists=bt,j.shadowMap=Ct,j.state=F,j.info=ft}S!==1009&&(ie=new Sh(S,t.width,t.height,o,r,i));let B=new ov(j,P);this.xr=B,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ut.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&e!==be&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){B.isPresenting?R(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),ie!==null&&ie.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)z(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){R(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ie.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(ct()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(ct()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=C.has(t)}if(e){let e=N.texture.type,t=w.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,un,!1),t.removeEventListener(`webglcontextrestored`,dn,!1),t.removeEventListener(`webglcontextcreationerror`,fn,!1),ie!==null&&ie.dispose(),Tt.dispose(),bt.dispose(),xt.dispose(),L.dispose(),I.dispose(),pt.dispose(),gt.dispose(),ht.dispose(),on.dispose(),cn.dispose(),vt.dispose(),B.dispose(),B.removeEventListener(`sessionstart`,hn),B.removeEventListener(`sessionend`,gn),_n.stop()};function un(e){e.preventDefault(),rn(`WebGLRenderer: Context Lost.`),ae=!0}function dn(){rn(`WebGLRenderer: Context Restored.`),ae=!1;let e=ft.autoReset,t=Ct.enabled,n=Ct.autoUpdate,r=Ct.needsUpdate,i=Ct.type;ln(),ft.autoReset=e,Ct.enabled=t,Ct.autoUpdate=n,Ct.needsUpdate=r,Ct.type=i}function fn(e){z(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function pn(e){let t=e.target;t.removeEventListener(`dispose`,pn),function(e){(function(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){vt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&vt.releaseShaderCache(e)})(e),I.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ot);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=En(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=ht.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;on.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=mt.get(c),(g=nn).setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*ct()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*ct()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(ut.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?mt.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function V(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),tt===!0&&St.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Cn(e,t,r),e.side=0,e.needsUpdate=!0,Cn(e,t,r),e.side=2):Cn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),k=xt.get(n),k.init(t),A.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),M!==null&&M.updateLights(k.state.lightsArray),nt=this.localClippingEnabled,(tt=St.init(this.clippingPlanes,nt))===!0&&St.setGlobalState(this.clippingPlanes,t),M!==null&&Ct.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];V(o,n,t,e),r.add(o)}else V(i,n,t,e),r.add(i)}}),k=A.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ut.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new sm;_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,B.setAnimationLoop(e),e===null?_n.stop():_n.start()},B.addEventListener(`sessionstart`,hn),B.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){z(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ae===!0)return;M!==null&&M.renderStart(e,t);let n=B.enabled===!0&&B.isPresenting===!0,r=ie!==null&&(N===null||n)&&ie.begin(j,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(ie===null||ie.isCompositing()===!1)&&(B.cameraAutoUpdate===!0&&B.updateCamera(t),t=B.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,N),k=xt.get(e,A.length),k.init(t),k.state.textureUnits=L.getTextureUnits(),A.push(k),rt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?et.setFromArrayCamera(t):Ee.setFromProjectionMatrix(rt,wt,t.reversedDepth),nt=this.localClippingEnabled,tt=St.init(this.clippingPlanes,nt),O=bt.get(e,re.length),O.init(),re.push(O),this.info.render.frame++,B.enabled===!0&&B.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&vn(e,t,-1/0,j.sortObjects)}vn(e,t,0,j.sortObjects),O.finish(),M!==null&&M.updateLights(k.state.lightsArray),j.sortObjects===!0&&O.sort(xe,Se),(st=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1)&&Tt.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),tt===!0&&St.beginShadows();let i=k.state.shadowsArray;if(Ct.render(i,e,t),tt===!0&&St.endShadows(),(r&&ie.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)bn(n,r,e,i[t]);st&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];yn(O,e,n,n.viewport)}}else r.length>0&&bn(n,r,e,t),st&&Tt.render(e),yn(O,e,t)}N!==null&&ue===0&&(L.updateMultisampleRenderTarget(N),L.updateRenderTargetMipmap(N)),r&&ie.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),on.resetDefaultState(),de=-1,fe=null,A.pop(),A.length>0?(k=A[A.length-1],L.setTextureUnits(k.state.textureUnits),tt===!0&&St.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,re.pop(),O=re.length>0?re[re.length-1]:null,M!==null&&M.renderEnd()};function vn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&at.setFromMatrixPosition(e.matrixWorld).applyMatrix4(rt);let i=gt.update(e),a=e.material;a.visible&&O.push(e,i,a,n,at.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?et:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=gt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),at.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),at.copy(e.boundingSphere.center)),at.applyMatrix4(e.matrixWorld).applyMatrix4(rt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,at.z,s,t)}}else a.visible&&O.push(e,i,a,n,at.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)vn(i[e],t,n,r)}function yn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),tt===!0&&St.setGlobalState(j.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&H(i,t,n),a.length>0&&H(a,t,n),o.length>0&&H(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function bn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[r.id]===void 0){let e=ut.has(`EXT_color_buffer_half_float`)||ut.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[r.id]=new fr(1,1,{generateMipmaps:!0,type:e?_:u,minFilter:l,samples:Math.max(4,dt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=k.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*j.transmissionResolutionScale,o.w*j.transmissionResolutionScale);let s=j.getRenderTarget(),c=j.getActiveCubeFace(),d=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(ge),(_e=j.getClearAlpha())<1&&j.setClearColor(0xffffff,.5),j.clear(),st&&Tt.render(n);let f=j.toneMapping;j.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),k.setupLightsView(r),tt===!0&&St.setGlobalState(j.clippingPlanes,r),H(e,n,r),L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a),ut.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(L.updateMultisampleRenderTarget(a),L.updateRenderTargetMipmap(a))}j.setRenderTarget(s,c,d),j.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),j.toneMapping=f}function H(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function Sn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Cn(e,t,n){t.isScene!==!0&&(t=ot);let r=I.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=vt.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=vt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=pt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,pn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Tn(e,s),d}else s.uniforms=vt.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,j),d=vt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=St.uniform),Tn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Sn(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function W(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Cn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=i1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Tn(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e,t,n,r,i){t.isScene!==!0&&(t=ot),L.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?j.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:G.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=pt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=j.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=k.state.lights;if(tt===!0&&(nt===!0||e!==fe)){let t=e===fe&&r.id===de;St.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==St.numPlanes||v.numIntersection!==St.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Sn(k.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?W(r,t,i,s,h):Cn(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(T=w=C=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,it.setFromMatrixPosition(e.matrixWorld)),dt.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=w=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,L),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,L),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,L),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,L)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,L))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,L),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,L),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,L));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Et.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=pv()),w){if(E.setValue(P,`toneMappingExposure`,j.toneMappingExposure),v.needsLights&&er(O,T),a&&r.fog===!0&&yt.refreshFogUniforms(O,a),yt.refreshMaterialUniforms(O,r,be,ye,k.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution,O.probesIntensity.value=e.intensity}i1.upload(P,wn(v),O,L)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(i1.upload(P,wn(v),O,L),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];cn.update(n,S),cn.bind(n,S)}}return S}function er(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return le},this.getActiveMipmapLevel=function(){return ue},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,le=t,ue=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)L.setupRenderTarget(e);else if(o.__hasExternalTextures)L.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);L.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&L.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).round(),me.copy(we).multiplyScalar(be).round(),he=Te;if(n!==0&&(r=oe),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function tr(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=dt.textureFormatReadable(e.format),t.__typeReadable=dt.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){z(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,an.convert(c),an.convert(l),a)}finally{F.bindFramebuffer(P.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=F.getBoundFramebuffer(P.READ_FRAMEBUFFER);F.bindFramebuffer(P.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let f=tr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,an.convert(u),an.convert(d),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),F.bindFramebuffer(P.READ_FRAMEBUFFER,o);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await sn(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,p),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(p),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;L.setTexture2D(e,0),F.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=an.convert(t.format),_=an.convert(t.type),v;t.isData3DTexture?(L.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(L.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(L.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,se),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,ce);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&L.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?L.setTextureCube(e,0):e.isData3DTexture?L.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?L.setTexture2DArray(e,0):L.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){le=0,ue=0,N=null,F.reset(),on.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return wt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}};function hv(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Co;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=gv(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=gv(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function gv(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?g:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new ao(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function _v(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function vv(e){let t=e>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=Math.imul(t^t>>>15,1|t);return(((e=e+Math.imul(e^e>>>7,61|e)^e)^e>>>14)>>>0)/4294967296}}var yv=9;function bv(e,t,n,r){let i=Math.atan2(t,n)-e,a=Math.atan2(Math.sin(i),Math.cos(i)),o=yv*r;return e+Math.max(-o,Math.min(o,a))}function xv(e,t,n,r){let i=Math.ceil(Math.sqrt(t*1.6)),a=Math.ceil(t/i),o=[];for(let s=0;s<t;s++){let c=Math.floor(s/i),l=c===a-1?t-c*i:i,u=(s%i-(l-1)/2)*n,d=((a-1)/2-c)*n;o.push({x:e.x+u*Math.cos(r)+d*Math.sin(r),z:e.z-u*Math.sin(r)+d*Math.cos(r)})}return o}var X=1e4,Sv=X/2,Cv={house:{cost:{wood:50,stone:40},seconds:28,size:[1.5,1.5]},settlement:{cost:{wood:50},seconds:25,size:[2,1.5]},barracks:{cost:{wood:140},seconds:72,size:[2.5,2.5]},stable:{cost:{wood:125},seconds:72,size:[2.5,2.5]},siege_workshop:{cost:{wood:300},seconds:90,size:[2.5,2.5],age:2},temple:{cost:{wood:200},seconds:72,size:[2.5,2]},town_center:{cost:{wood:100},seconds:45,size:[2.5,2.5]},farm:{cost:{wood:60},seconds:18,size:[2,2]},wall:{cost:{stone:10},seconds:40,size:[1,1]},gate:{cost:{},seconds:40,size:[1,2]},tower:{cost:{stone:175},seconds:80,size:[1,1]}},wv={england:Cv,france:{...Cv,settlement:{...Cv.settlement,seconds:45},barracks:{...Cv.barracks,cost:{wood:175}},stable:{...Cv.stable,cost:{wood:175}},town_center:{...Cv.town_center,seconds:36},farm:{...Cv.farm,cost:{}},wall:{...Cv.wall,cost:{stone:5},seconds:10},gate:{...Cv.gate,seconds:10},tower:{...Cv.tower,cost:{stone:170},seconds:120}}},Tv={england:!0,france:!1},Ev={england:{citizen:.55,archer:.605,infantry:.77,cavalry:.88,gunner:.66,cavalier:.88,cannon:.495},france:{citizen:.65,archer:.605,infantry:.66,cavalry:.88,gunner:.66,cavalier:.88,cannon:.55}},ey={england:{wood:4e3,gold:2700,stone:2550,forage:1500,hunt:2065,farm:2500},france:{wood:3200,gold:2700,stone:2550,forage:1500,hunt:1720,farm:2700}},ty={england:15,france:10},ny={england:{wood:4,gold:6,stone:6,forage:6,hunt:6,farm:1},france:{wood:4,gold:8,stone:8,forage:6,hunt:6,farm:1}},ry={wood:100,gold:2e3,stone:2e3,forage:200,hunt:150},iy={graze:.25,flee:1.1},ay=[`settlement`,`town_center`],oy={england:{citizen:{building:`town_center`,cost:{food:50},seconds:45},infantry:{building:`barracks`,cost:{food:80,gold:40},seconds:28},archer:{building:`barracks`,cost:{wood:65,gold:55},seconds:31},cavalry:{building:`stable`,cost:{food:65,gold:85},seconds:41},gunner:{building:`barracks`,cost:{food:65,gold:55},seconds:37,age:2},cavalier:{building:`stable`,cost:{food:85,gold:105},seconds:54,age:2},cannon:{building:`siege_workshop`,cost:{wood:160,gold:190},seconds:35,age:2}},france:{citizen:{building:`town_center`,cost:{food:50},seconds:25},infantry:{building:`barracks`,cost:{food:50,gold:30},seconds:24},archer:{building:`barracks`,cost:{wood:55,gold:45},seconds:31},cavalry:{building:`stable`,cost:{food:110,gold:140},seconds:72},gunner:{building:`barracks`,cost:{food:55,gold:45},seconds:30,age:2},cavalier:{building:`stable`,cost:{food:110,gold:140},seconds:75,age:2},cannon:{building:`siege_workshop`,cost:{wood:200,gold:250},seconds:75,age:2}}},sy={gunpowder:{building:`town_center`,cost:{food:600,gold:600},seconds:90,needs:`barracks`,age:2}},cy=(e,t)=>oy[e][t]??sy[t],ly={england:20,france:200},uy={england:[],france:[`house`]},dy={food:400,wood:300,gold:100,stone:200},fy=(e=0,t=0,n=0,r=0)=>({sword:e,arrow:t,lance:n,tool:0,gun:r,cannon:0}),py={weapon:`cannon`,reload:4,blind:1.5,sight:8},my={england:{citizen:{health:400,attack:10,weapon:`tool`,armour:fy(),range:.6,sight:5},infantry:{health:500,attack:20,weapon:`sword`,armour:fy(0,3),range:.6,sight:4},archer:{health:275,attack:18,weapon:`arrow`,armour:fy(0,4,3),range:6,sight:7},cavalry:{health:595,attack:26,weapon:`lance`,armour:fy(4,0,0,3),range:.8,sight:4},gunner:{health:470,attack:19,weapon:`gun`,armour:fy(0,0,6),range:5,sight:6},cavalier:{health:1010,attack:30,weapon:`sword`,armour:fy(0,1,0,5),range:.7,sight:4},cannon:{...py,health:650,attack:70,armour:fy(0,7,0,9),range:7}},france:{citizen:{health:325,attack:5,weapon:`tool`,armour:fy(),range:.6,sight:8},infantry:{health:350,attack:14,weapon:`sword`,armour:fy(0,3),range:.6,sight:4},archer:{health:345,attack:10,weapon:`arrow`,armour:fy(0,4,3),range:5,sight:6},cavalry:{health:875,attack:35,weapon:`lance`,armour:fy(4,0,0,3),range:.8,sight:4},gunner:{health:345,attack:17,weapon:`gun`,armour:fy(0,0,6),range:4,sight:5},cavalier:{health:1250,attack:36,weapon:`sword`,armour:fy(0,1,0,5),range:.7,sight:4},cannon:{...py,health:800,attack:150,armour:fy(0,8,0,11),range:8}}},hy={sword:`lance`,lance:`arrow`,arrow:`sword`},gy={arrow:34,gun:34,cannon:200},_y={damage:125,from:.5,range:1,sight:1.5},vy={building:.2,fortification:.8},yy={england:{health:1250,attack:60,weapon:`tool`,armour:fy(),range:6,sight:6,reload:4},france:{health:750,attack:20,weapon:`tool`,armour:fy(),range:6,sight:6,reload:2}},by=[`wall`,`gate`,`tower`],xy={arrow:9,gun:45,cannon:14},Sy={england:4,france:8},Cy={house:1e3,settlement:1e3,barracks:1750,stable:1750,siege_workshop:3e3,temple:2e3,town_center:3e3,farm:400},wy={england:{wall:2650,gate:4e3,tower:yy.england.health},france:{wall:6600,gate:12e3,tower:yy.france.health}},Ty=(e,t)=>wy[e][t]??Cy[t],Ey=(e,t)=>t===`tower`?Math.max(Sy[e],yy[e].sight):Sy[e],e2={england:{x:-12,z:4},france:{x:12,z:-4}},t2=[`england`,`france`],n2=[[1.5,7.5,1.7,5,1.4],[-26,6,2,5.5,1.6],[20,22,2.6,7.5,2.2]].flatMap(([e,t,n,r,i])=>[1,-1].map(a=>({x:a*e*X,z:a*t*X,top:n*X,r:r*X,height:i*X}))),r2=[[`town_center`,0,0,0],[`house`,-2.6,.3,0],[`house`,-2.8,1.9,1],[`house`,-2.4,-1.4,0],[`house`,-1.1,-2.7,0],[`barracks`,3.4,1.4,0],[`stable`,3.2,-2,0],[`siege_workshop`,.7,-4.4,0],[`temple`,-4.6,-3.4,0],[`settlement`,-4.9,4.6,0],[`gate`,6.5,0,0],...[1.5,2.5,3.5].flatMap(e=>[[`wall`,6.5,e,0],[`wall`,6.5,-e,0]]),[`tower`,6.5,4.5,0],[`tower`,6.5,-4.5,0],[`well`,.4,2.3,0],[`haystack`,-3.6,4.6,0],[`haystack`,-3.3,5.1,0],[`woodpile`,-1.8,1.3,0],[`woodpile`,1.65,-1.3,1],[`fence`,-4.9,5.9,0],[`fence`,-3.9,5.9,0],[`fence`,-2.9,5.9,0]],i2={well:[.6,.5],haystack:[.5,.5],woodpile:[.4,.4],fence:[1,.1]},a2=e=>e2[e].x<0?1:-1;function o2(e){let{x:t,z:n}=e2[e];return r2.map(([r,i,a,o])=>({name:r,type:r in wv[e]?r:null,x:t+a2(e)*i,z:n+a,turns:o}))}var s2=[`gold`,`stone`],c2={gold:`gold`,stone:`stone`,berries:`forage`,deer:`hunt`},l2=[[-6.7,3.5],[-7.3,3.1],[-7.4,3.9],[-6.8,4.3],[-7.1,5]],u2=[[2,10],[2,-10]],d2=4;function f2(e){let t=Object.keys(e.scenery),n=e.buildings.england;return{trees:t.filter(e=>e!==`bush`&&!(e in c2)),bush:t.includes(`bush`),ores:t.filter(e=>s2.includes(e)),decoration:Object.keys(i2).filter(e=>e in n)}}var p2=[[`gold`,-21,13],[`stone`,-18,15],[`gold`,-20,-12],[`stone`,-23,-11],[`gold`,-1,21],[`stone`,2,22]];function m2(e,t,n){for(let r=0;r<20;r++)for(let i=-r;i<=r;i++)for(let a=-r;a<=r;a++){if(Math.max(Math.abs(i),Math.abs(a))!==r)continue;let o={x:e+i/2,z:t+a/2};if(n.every(e=>Math.hypot(e.x-o.x,e.z-o.z)>1.5))return o}return{x:e,z:t}}function h2(e){let t=vv(7),n=new Map,r=(e,r,i)=>{n.has(e)||n.set(e,[]),n.get(e).push({x:r,z:i,size:.85+t()*.35,turn:t()*Math.PI*2})},{trees:i}=e,a=(e,t)=>Object.values(e2).every(n=>Math.hypot(e-n.x,t-n.z)>8.6)&&Math.hypot(e/1.3,t)>6.5;for(let e=0;i.length&&e<34;e++){let e=(t()-.5)*64*.92,n=(t()-.5)*64*.92,o=i[Math.floor(t()*i.length)];for(let s=0;s<16;s++){let s=t()*Math.PI*2,c=Math.sqrt(t())*3.2,l=e+Math.cos(s)*c,u=n+Math.sin(s)*c;a(l,u)&&r(t()<.75?o:i[Math.floor(t()*i.length)],l,u)}}if(e.bush)for(let e=0;e<90;e++){let[e,n]=[(t()-.5)*64*.9,(t()-.5)*64*.9];a(e,n)&&r(`bush`,e,n)}for(let t of t2){let n=e2[t],i={gold:[5.4,.4],stone:[5.2,2.6]};for(let a of e.ores)r(a,n.x-a2(t)*i[a][0],n.z+i[a][1])}let o=[...n.values()].flat();for(let t of[1,-1])for(let[i,a,s]of p2){if(!e.ores.includes(i))continue;let c=m2(t*a,t*s,o);r(i,c.x,c.z),o.push(n.get(i).at(-1))}let s=[...n.values()].flat();for(let e of t2){let i=e2[e];for(let[t,n]of l2)r(`berries`,i.x+a2(e)*t,i.z+n);for(let[a,o]of u2)for(let c=0,l=0;c<d2&&l<500;l++){let u=1.2+l*.01,d=i.x+a2(e)*a+(t()-.5)*2*u,f=i.z+o+(t()-.5)*2*u;s.some(e=>Math.hypot(e.x-d,e.z-f)<.75)||n.get(`deer`)?.some(e=>Math.hypot(e.x-d,e.z-f)<.6)||(r(`deer`,d,f),c++)}}return n}function g2(e){let t=e=>Math.round(e*X),n=h2(e),r=(e,n)=>({x:t(e.x),z:t(e.z),r:t(n*e.size)}),i=(n.get(`bush`)??[]).map(e=>r(e,.2)),a=[...n].filter(([e])=>e!==`bush`).flatMap(([e,t])=>{let n=c2[e]??`wood`,i=n===`forage`||n===`hunt`?`food`:n,a={wood:.35,gold:.5,stone:.5,forage:.28,hunt:.2}[n];return t.map((t,o)=>({key:`${e}:${o}`,resource:i,source:n,amount:ry[n],...r(t,a)}))}),o=e=>{let[t,n]=e.key.split(`:`);return s2.includes(t)&&Number(n)>1};a.sort((e,t)=>Number(o(e))-Number(o(t)));let s=t2.flatMap(n=>o2(n).flatMap(n=>{let r=i2[n.name];if(!r||e.decoration?.includes(n.name)===!1)return[];let[i,a]=n.turns%2?[r[1],r[0]]:r;return[{x:t(n.x),z:t(n.z),w:t(i),d:t(a)}]}));return{halfSize:t(32),circles:i,deposits:a,boxes:s,hills:n2}}function _2(e){return Math.round(e*X/Sv)*Sv+0}function v2(e){let t=e2[e],n=a2(e),r=n*Math.PI/2;return[[`infantry`,3,8.6,n*-1.6],[`archer`,2,8.6,n*1.6],[`citizen`,5,-4.6,1.6]].flatMap(([e,i,a,o])=>xv({x:t.x+n*a,z:t.z+o},i,e===`cavalry`?.75:.5,r).map(t=>({kind:e,...t,heading:r})))}function y2(e,t,n){let r=0;for(let i of e){let[e,a]=[t-i.x,n-i.z],o=e*e+a*a;if(o>=i.r*i.r)continue;let s=Math.min(1,(i.r-Math.sqrt(o))/(i.r-i.top));r=Math.max(r,Math.round(i.height*s*s*(3-2*s)))}return r}var b2=(e,t)=>y2(n2,e*X,t*X)/X,x2=(e,t,n,r)=>[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]].map(([i,a])=>b2(e+i*n,t+a*r)),S2=(e,t,n,r)=>Math.min(...x2(e,t,n,r)),C2=(e,t,n,r)=>Math.max(...x2(e,t,n,r)),w2=Math.max(0,...n2.map(e=>e.height))/X,T2=48;function E2(e,t){if(t.y>=0)return null;let n=n=>({x:e.x+t.x*n,y:e.y+t.y*n,z:e.z+t.z*n}),r=e=>{let t=n(e);return t.y<=b2(t.x,t.z)+1e-9},[i,a]=[(w2-e.y)/t.y,-e.y/t.y],[o,s]=[i,a];for(let e=0;e<=T2;e++){let t=i+(a-i)*e/T2;if(r(t)){s=t;break}o=t}for(let e=0;e<14;e++){let e=(o+s)/2;r(e)?s=e:o=e}return n(s)}var e4=new U(0,1,0),t4=new U;function n4(e,t,n=t4){let r=.05;return n.set((b2(e-r,t)-b2(e+r,t))/(2*r),1,(b2(e,t-r)-b2(e,t+r))/(2*r)).normalize()}function r4(e,t,n){e.position.set(t,b2(t,n),n),e.quaternion.setFromUnitVectors(e4,n4(t,n))}function i4(e){let t=[],n=[],r=[],i=[],a=e/2;for(let o=-a;o<a;o++)for(let s=-a;s<a;s++){let a=n2.some(e=>Math.hypot(o+.5-e.x/1e4,s+.5-e.z/1e4)<e.r/1e4+.75)?5:1,c=t.length/3;for(let l=0;l<=a;l++)for(let u=0;u<=a;u++){let[d,f]=[o+l/a,s+u/a];if(t.push(d,b2(d,f),f),n.push(...n4(d,f).toArray()),r.push(d/e+.5,.5-f/e),l===a||u===a)continue;let p=c+l*(a+1)+u;i.push(p,p+1,p+a+1,p+1,p+a+2,p+a+1)}}return new Co().setAttribute(`position`,new co(t,3)).setAttribute(`normal`,new co(n,3)).setAttribute(`uv`,new co(r,2)).setIndex(i)}var a4=9067060,o4=0xc9a577,s4=3811355,c4=0xd8c39a,l4=64,u4=.27,d4=new U(0,.4,.17),f4=[[.05,.15,0],[-.05,.15,Math.PI],[.05,-.15,Math.PI],[-.05,-.15,0]];function p4(e,t){let{r:n,g:r,b:i}=new q(t),a=e.getAttribute(`position`).count;return e.setAttribute(`color`,new co(Array.from({length:a},()=>[n,r,i]).flat(),3)),e}var m4=(e,[t,n,r],[i,a,o])=>p4(new mu(1,10,8).scale(i,a,o).translate(t,n,r),e);function h4(e,t,n,r,i){let[a,o]=[new U(...t),new U(...n)],s=o.clone().sub(a),c=new xn().setFromUnitVectors(new U(0,1,0),s.clone().normalize()),l=a.add(o).multiplyScalar(.5);return p4(new cu(i,r,s.length(),6).applyQuaternion(c).translate(l.x,l.y,l.z),e)}var g4=()=>hv([m4(a4,[0,.35,0],[.085,.095,.21]),m4(a4,[0,.36,.11],[.08,.1,.1]),m4(a4,[0,.36,-.13],[.085,.095,.1]),m4(o4,[0,.31,0],[.066,.075,.17]),m4(o4,[0,.38,-.225],[.03,.045,.025])]),_4=()=>hv([h4(a4,[0,-.04,-.03],[0,.17,.09],.055,.034),m4(a4,[0,.19,.12],[.036,.038,.062]),m4(o4,[0,.175,.175],[.021,.021,.034]),m4(s4,[0,.182,.207],[.011,.01,.008]),...[1,-1].flatMap(e=>[m4(a4,[e*.05,.225,.085],[.03,.014,.012]),h4(c4,[e*.018,.22,.095],[e*.075,.33,.05],.009,.007),h4(c4,[e*.075,.33,.05],[e*.07,.42,.09],.007,.003),h4(c4,[e*.05,.28,.07],[e*.06,.33,.13],.007,.003)])]),v4=()=>hv([h4(a4,[0,.03,0],[0,-.13,0],.03,.015),h4(a4,[0,-.13,0],[0,-.25,0],.014,.011),h4(s4,[0,-.25,0],[0,-.27,0],.013,.015)]),y4=class{parts;views=new Map;constructor(e){let t=new ed({vertexColors:!0}),n=(n,r)=>{let i=new nl(n,t,r);return i.castShadow=i.receiveShadow=!0,i.frustumCulled=!1,i.count=0,e.add(i),i};this.parts={body:n(g4(),l4),head:n(_4(),l4),leg:n(v4(),256)}}update(e,t,n,r){let{body:i,head:a,leg:o}=this.parts,s=0,c=new K,l=new K;for(let u of e.deposits.values()){if(u.source!==`hunt`||s>=l4||!r(u.x,u.z))continue;let d=this.views.get(u.id);d||this.views.set(u.id,d={heading:u.id*2.4,pace:0,head:0,fallen:0});let[f,p]=u.animal?[u.x-u.lastX,u.z-u.lastZ]:[0,0],m=Math.hypot(f,p)/X,h=!!(u.animal?.fleeing&&m);m&&(d.heading=bv(d.heading,f,p,h?n:n*.4)),d.pace=m?d.pace+n*(h?17:7):0,u.animal||(d.fallen=Math.min(1,d.fallen+n*2.5));let g=u.animal&&!m&&Math.sin(e.time*.035+u.id*1.7)>-.3;d.head+=((g?1.75:h?.35:0)-d.head)*Math.min(1,n*4);let[_,v]=[(u.lastX+(u.x-u.lastX)*t)/X,(u.lastZ+(u.z-u.lastZ)*t)/X],y=m?Math.sin(d.pace)*(h?.75:.35):0;c.makeRotationFromEuler(new wr(0,d.heading,d.fallen*Math.PI/2,`YXZ`)).setPosition(_,b2(_,v)+.08*d.fallen+(h?.05*Math.abs(Math.sin(d.pace/2)):0),v),i.setMatrixAt(s,c),a.setMatrixAt(s,l.makeRotationX(d.head).setPosition(d4).premultiply(c)),f4.forEach(([e,t,n],r)=>o.setMatrixAt(s*4+r,l.makeRotationX(n?-y:y).setPosition(e,u4,t).premultiply(c))),s++}i.count=a.count=s,o.count=s*4;for(let e of[i,a,o])e.instanceMatrix.needsUpdate=!0}};function b4(e){let t=new Map,n=new Map,r=e.clone();return x4(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=e,i=t.get(e),a=i.skeleton.bones;r.skeleton=i.skeleton.clone(),r.bindMatrix.copy(i.bindMatrix),r.skeleton.bones=a.map(function(e){return n.get(e)}),r.bind(r.skeleton,r.bindMatrix)}),r}function x4(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)x4(e.children[r],t.children[r],n)}var S4=class extends of{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new t3(e)}),this.register(function(e){return new n3(e)}),this.register(function(e){return new r3(e)}),this.register(function(e){return new f3(e)}),this.register(function(e){return new p3(e)}),this.register(function(e){return new m3(e)}),this.register(function(e){return new a3(e)}),this.register(function(e){return new o3(e)}),this.register(function(e){return new s3(e)}),this.register(function(e){return new c3(e)}),this.register(function(e){return new e3(e)}),this.register(function(e){return new l3(e)}),this.register(function(e){return new i3(e)}),this.register(function(e){return new d3(e)}),this.register(function(e){return new u3(e)}),this.register(function(e){return new T4(e)}),this.register(function(e){return new h3(e,Z.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new h3(e,Z.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new g3(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=sp.extractUrlBase(e);a=sp.resolveURL(t,this.path)}else a=sp.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new lf(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===_3){try{a[Z.KHR_BINARY_GLTF]=new b3(e)}catch(e){r&&r(e);return}i=JSON.parse(a[Z.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new y6(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case Z.KHR_MATERIALS_UNLIT:a[t]=new E4;break;case Z.KHR_DRACO_MESH_COMPRESSION:a[t]=new x3(i,this.dracoLoader);break;case Z.KHR_TEXTURE_TRANSFORM:a[t]=new S3;break;case Z.KHR_MESH_QUANTIZATION:a[t]=new C3;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function C4(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function w4(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var Z={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},T4=class{constructor(e){this.parser=e,this.name=Z.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new q(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],vt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new op(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new rp(s),o.distance=c;break;case`spot`:o=new tp(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),d6(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},E4=class{constructor(){this.name=Z.KHR_MATERIALS_UNLIT}getMaterialType(){return fs}extendParams(e,t,n){let r=[];e.color=new q(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],vt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,_t))}return Promise.all(r)}},e3=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},t3=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return w4(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new H(e,e)}return Promise.all(r)}},n3=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return w4(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},r3=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_DISPERSION}getMaterialType(e){return w4(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},i3=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return w4(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},a3=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SHEEN}getMaterialType(e){return w4(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new q(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],vt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,_t)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},o3=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return w4(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},s3=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_VOLUME}getMaterialType(e){return w4(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new q().setRGB(i[0],i[1],i[2],vt),Promise.all(r)}},c3=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_IOR}getMaterialType(e){return w4(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},l3=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_SPECULAR}getMaterialType(e){return w4(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new q().setRGB(i[0],i[1],i[2],vt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,_t)),Promise.all(r)}},u3=class{constructor(e){this.parser=e,this.name=Z.EXT_MATERIALS_BUMP}getMaterialType(e){return w4(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},d3=class{constructor(e){this.parser=e,this.name=Z.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return w4(this.parser,e,this.name)===null?null:Eu}extendMaterialParams(e,t){let n=w4(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},f3=class{constructor(e){this.parser=e,this.name=Z.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},p3=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},m3=class{constructor(e){this.parser=e,this.name=Z.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},h3=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},g3=class{constructor(e){this.name=Z.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==e6.TRIANGLES&&e.mode!==e6.TRIANGLE_STRIP&&e.mode!==e6.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new K,n=new U,a=new xn,s=new U(1,1,1),c=new nl(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new xc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new Co,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new xc(t.array,t.itemSize,t.normalized))}gi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},_3=`glTF`,v3=12,y3={JSON:0x4e4f534a,BIN:5130562},b3=class{constructor(e){this.name=Z.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,v3),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_3)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-v3,i=new DataView(e,v3),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===y3.JSON){let r=new Uint8Array(e,v3+a,t);this.content=n.decode(r)}else if(r===y3.BIN){let n=v3+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},x3=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=Z.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=a6[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=a6[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=t6[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,vt,n)})})}},S3=class{constructor(){this.name=Z.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},C3=class{constructor(){this.name=Z.KHR_MESH_QUANTIZATION}},w3=class extends cd{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},T3=new xn,E3=class extends w3{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return T3.fromArray(i).normalize().toArray(i),i}},e6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},t6={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},n6={9728:i,9729:s,9984:a,9985:c,9986:o,9987:l},r6={33071:n,33648:r,10497:t},i6={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},a6={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},o6={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},s6={CUBICSPLINE:void 0,LINEAR:dt,STEP:ut},c6={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function l6(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Tu({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function u6(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function d6(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function f6(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}function p6(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function m6(e){let t,n=e.extensions&&e.extensions[Z.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+h6(n.attributes):e.indices+`:`+h6(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+h6(e.targets[n]);return t}function h6(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function g6(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}function _6(e){return e.search(/\.jpe?g($|\?)/i)>0||e.search(/^data\:image\/jpeg/)===0?`image/jpeg`:e.search(/\.webp($|\?)/i)>0||e.search(/^data\:image\/webp/)===0?`image/webp`:e.search(/\.ktx2($|\?)/i)>0||e.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`}var v6=new K,y6=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new C4,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>`u`||n&&r<17||i&&a<98?(this.textureLoader=new ff(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)):(this.textureLoader=new lp(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache)),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new lf(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return u6(i,a,r),d6(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Z.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(sp.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=i6[r.type],t=t6[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new ao(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=i6[r.type],o=t6[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new wo(f,u/s),t.cache.add(n,c)),p=new es(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new ao(f,a,d);if(r.sparse!==void 0){let t=i6.SCALAR,n=t6[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new ao(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=n6[n.magFilter]||1006,t.minFilter=n6[n.minFilter]||1008,t.wrapS=r6[n.wrapS]||1e3,t.wrapT=r6[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new lr(e);t.needsUpdate=!0,n(t)}),t.load(sp.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){return c===!0&&o.revokeObjectURL(s),d6(e,a),e.userData.mimeType=a.mimeType||_6(a.uri),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[Z.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[Z.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[Z.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Cl,os.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ll,os.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Tu}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[Z.KHR_MATERIALS_UNLIT]){let e=r[Z.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new q(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],vt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,_t)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||c6.OPAQUE;if(l===c6.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===c6.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==fs&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new H(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==fs&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==fs){let e=i.emissiveFactor;o.emissive=new q().setRGB(e[0],e[1],e[2],vt)}return i.emissiveTexture!==void 0&&a!==fs&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,_t)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),d6(n,i),t.associations.set(n,{materials:e}),i.extensions&&u6(r,n,i),n})}createUniqueName(e){let t=wp.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[Z.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return x6(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=m6(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[Z.KHR_DRACO_MESH_COMPRESSION]?i(o):x6(new Co,o,t),o.mode===e6.TRIANGLE_STRIP?e=e.then(e=>_v(e,1)):o.mode===e6.TRIANGLE_FAN&&(e=e.then(e=>_v(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?l6(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===e6.TRIANGLES||u.mode===e6.TRIANGLE_STRIP||u.mode===e6.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new hc(l,f):new rc(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===e6.LINES)d=new xl(l,f);else if(u.mode===e6.LINE_STRIP)d=new _l(l,f);else if(u.mode===e6.LINE_LOOP)d=new Sl(l,f);else if(u.mode===e6.POINTS)d=new tu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&p6(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),d6(d,i),u.extensions&&u6(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&u6(r,c[0],i),c[0];let l=new _i;i.extensions&&u6(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new Ef(bn.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new ip(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),d6(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=e,i=[],a=[];for(let e=0,o=r.length;e<o;e++){let o=r[e];if(o){i.push(o);let t=new K;n!==null&&t.fromArray(n.array,e*16),a.push(t)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[e])}return new bc(i,a)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Ed(i,void 0,l);return d6(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,v6)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new U().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new gc:t.length>1?new _i:t.length===1?t[0]:new gi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),d6(o,i),i.extensions&&u6(n,o,i),i.matrix!==void 0){let e=new K;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new _i;n.name&&(i.name=r.createUniqueName(n.name)),d6(i,n),n.extensions&&u6(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(b4(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof os||e instanceof lr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(o6[i.path]===o6.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),o6[i.path]){case o6.weights:c=xd;break;case o6.rotation:c=Cd;break;case o6.translation:case o6.scale:c=Td;break;default:c=n.itemSize===1?xd:Td}let u=r.interpolation===void 0?dt:s6[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+o6[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=g6(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof Cd?E3:w3)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function b6(e,t,n){let r=t.attributes,i=new pa;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new U(t[0],t[1],t[2]),new U(a[0],a[1],a[2])),e.normalized){let t=g6(t6[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new U,t=new U;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=g6(t6[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new po;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}function x6(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=a6[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return G.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${G.workingColorSpace}" not supported.`),d6(e,t),b6(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:f6(e,t.targets,n)})}var S6=new S4,C6=new Map,w6=`./`,T6=e=>window.__ASSETS?.[e]??e;af.setURLModifier(T6);async function E6(e){w6=e;let t=await fetch(T6(`${w6}manifest.json`));if(!t.ok||t.headers.get(`content-type`)?.includes(`html`))throw Error(`Modelle nicht gefunden (siehe poc/README.md).`);let n=await t.json();n.scenery.berries={file:eb()?`own:berries`:`own:berries_plain`,scale:1};for(let e of Object.values(n.buildings))e.farm={files:[`own:farm`],scale:1};for(let e of Object.values(n.buildings)){if(!e.wall)continue;let{files:t,scale:n,turns:r}=e.wall,i=t.find(e=>e.includes(`gate`));e.gate=i?{files:[i],scale:n,turns:r}:{files:[`own:wall_gate`],scale:1}}for(let[e,t]of Object.entries(n.units))for(let n of[`gunner`,`cavalier`,`cannon`])t[n]??={file:`own:${n}_${e}`,scale:.36,speed:.6};return n}var eb=()=>w6.endsWith(`/own/`);function tb(e){let t=C6.get(e);return t||(t=S6.loadAsync(w6+e),C6.set(e,t)),t}async function nb(e){let n=e.startsWith(`#`)?new _c(new Uint8Array([1,3,5].map(t=>parseInt(e.slice(t,t+2),16)).concat(255)),1,1):await new ff().loadAsync(w6+e);return n.needsUpdate=!0,n.colorSpace=_t,n.wrapS=n.wrapT=t,n.anisotropy=8,n}function rb(e,t){let n=e,r=new ed({map:n.map,color:n.color,side:n.side,alphaTest:n.alphaTest,vertexColors:n.vertexColors}),i=n.userData.playerColour;return(i===`tint`||i===`solid`)&&r.color.copy(t),i===`solid`&&(r.map=null),i===`mask`&&(r.onBeforeCompile=e=>{e.uniforms.uTeam={value:t},e.fragmentShader=`uniform vec3 uTeam;
`+e.fragmentShader.replace(`#include <map_fragment>`,`#include <map_fragment>
        diffuseColor = vec4(mix(uTeam, diffuseColor.rgb, sampledDiffuseColor.a), 1.0);`)},r.customProgramCacheKey=()=>`team-mask`),r}function ib(e,t){return Math.floor(Math.min(e,t)*5/t)}var ab={thatch:.9,slate:.8,shingle:.8,tile:.75,brick:.7,ashlar:.85,plaster:1.2,stone:.75,timber:.6,planks:.45,bark:.5,leaves:1,team:.45,ore:.3,bronze:1,dark:1,earth:1.4,crop:.5,green:1,berry:1},ob=class{buffers=new Map;random;matrix=new K;constructor(e){this.random=vv(e)}at(e,t,n,r,i){let a=this.matrix.clone();this.matrix.multiply(new K().makeRotationY(r).setPosition(e,t,n)),i(),this.matrix=a}quad(e,t,n={}){let[r,i,a,o]=t.map(e=>new U(...e)),s=i.clone().sub(r),c=o.clone().sub(r),l=n.normal?new U(...n.normal):s.clone().cross(c).normalize(),u=n.uv;if(!u){let t=this.random(),n=this.random(),r=s.length()/ab[e],i=c.length()/ab[e];u=[t,n,t+r,n,t+r,n+i,t,n+i]}let d=[0,1,2,0,2,3];this.push(e,d.map(e=>[r,i,a,o][e]),d.map(()=>l),d.flatMap(e=>u.slice(e*2,e*2+2)),n.shade??1)}triangle(e,t,n=1){let r=t.map(e=>new U(...e)),i=r[1].clone().sub(r[0]),a=i.clone().cross(r[2].clone().sub(r[0])).normalize(),o=i.clone().normalize(),s=a.clone().cross(o),c=r.flatMap(t=>{let n=t.clone().sub(r[0]);return[n.dot(o)/ab[e],n.dot(s)/ab[e]]});this.push(e,r,r.map(()=>a),c,n)}box(e,t,n,r,i,a,o,s=1){let[c,l,u,d,f,p]=[t-i/2,t+i/2,n,n+a,r-o/2,r+o/2],m={shade:s};this.quad(e,[[c,u,p],[l,u,p],[l,d,p],[c,d,p]],m),this.quad(e,[[l,u,p],[l,u,f],[l,d,f],[l,d,p]],m),this.quad(e,[[l,u,f],[c,u,f],[c,d,f],[l,d,f]],m),this.quad(e,[[c,u,f],[c,u,p],[c,d,p],[c,d,f]],m),this.quad(e,[[c,d,p],[l,d,p],[l,d,f],[c,d,f]],m)}beam(e,t,n,r,i=1){let a=new U(...t),o=new U(...n),s=o.clone().sub(a),c=s.length();s.normalize();let l=(Math.abs(s.y)>.9?new U(1,0,0):new U(0,1,0)).cross(s).normalize().multiplyScalar(r/2),u=s.clone().cross(l.clone().normalize()).multiplyScalar(r/2),d=(e,t,n)=>e.clone().addScaledVector(l,t).addScaledVector(u,n).toArray(),f=[[-1,-1],[1,-1],[1,1],[-1,1]],p=this.random(),m=c/ab[e];f.forEach(([t,n],r)=>{let[s,c]=f[(r+1)%4];this.quad(e,[d(a,t,n),d(a,s,c),d(o,s,c),d(o,t,n)],{shade:i,uv:[p,0,p+.12,0,p+.12,m,p,m]})}),this.quad(e,[d(a,-1,1),d(a,1,1),d(a,1,-1),d(a,-1,-1)],{shade:i}),this.quad(e,[d(o,-1,-1),d(o,1,-1),d(o,1,1),d(o,-1,1)],{shade:i})}push(e,t,n,r,i){let a=this.buffers.get(e);a||this.buffers.set(e,a={position:[],normal:[],uv:[],colour:[]});let o=a;t.forEach((e,t)=>{let r=e.clone().applyMatrix4(this.matrix),a=n[t].clone().transformDirection(this.matrix);o.position.push(r.x,r.y,r.z),o.normal.push(a.x,a.y,a.z);let s=.68+.32*bn.smoothstep(r.y,0,.3),c=(typeof i==`number`?i:i[t])*s;o.colour.push(c,c,c)}),o.uv.push(...r)}build(e){let t=new _i;for(let[n,r]of this.buffers){let i=new Co;i.setAttribute(`position`,new co(r.position,3)),i.setAttribute(`normal`,new co(r.normal,3)),i.setAttribute(`uv`,new co(r.uv,2)),i.setAttribute(`color`,new co(r.colour,3)),t.add(new rc(i,e(n)))}return t}};function sb(e,t){let n=t.base??0,r=t.overhang??.09,i=t.cover===`thatch`?.075:.03,a=t.depth/2+r,o=t.length/2+r*.8,s=n+t.wall+t.roof+i,c=t.roof/(t.depth/2),l=s-c*a,u=t.cover===`thatch`?1.1:.8,d=Math.hypot(a,s-l),f=t.cover===`thatch`?.014:.005,p=e=>-Math.cos(e/o*(Math.PI/2))*f*1.6,m=Array.from({length:14},()=>(e.random()-.5)*2*f),h=e.random(),g=Math.hypot(c,1);for(let n of[1,-1]){for(let r=0;r<6;r++){let f=e=>(-o+2*o*e/6)*n,[_,v]=[f(r),f(r+1)],y=l+m[n===1?r:13-r],b=l+m[n===1?r+1:12-r],x=t.cover===`thatch`?.98:d/u,S=[h+_/u,h+v/u];e.quad(t.cover,[[_,y,n*a],[v,b,n*a],[v,s+p(v),0],[_,s+p(_),0]],{uv:[S[0],.01,S[1],.01,S[1],x,S[0],x],normal:[0,1/g,n*c/g]}),e.quad(t.cover,[[_,y-i,n*(a-.02)],[v,b-i,n*(a-.02)],[v,b,n*a],[_,y,n*a]],{shade:.62})}e.quad(t.cover,[[o*n,l-i,n*(a-.02)],[-o*n,l-i,n*(a-.02)],[-o*n,s-i,0],[o*n,s-i,0]],{shade:.4});for(let r of[1,-1]){let c=[r*o,l-i,n*a],u=[r*o,s,0],d=[r*o,s-i*1.6,0],f=[r*o,l,n*a];e.quad(t.cover,r*n===1?[c,d,u,f]:[d,c,f,u],{shade:.75})}}t.cover===`thatch`?e.box(`thatch`,0,s-.035,0,o*2+.01,.05,.13,.86):e.box(`timber`,0,s-.012,0,o*2,.025,.04,.9)}function cb(e,t){let n=t.base??0,r=t.overhang??.09,i=t.cover===`thatch`?.075:.03,a=t.length/2+r*.8+.012,o=t.roof/(t.depth/2),s=n+t.wall+t.roof+i-.03,c=t.depth/2+r;for(let t of[1,-1])for(let n of[1,-1])e.beam(`team`,[t*a,s-o*c,n*c],[t*a,s+.01,0],.036)}function lb(e,t,n,r,i){let a=.036,o=t/2,s=.004;for(let t of[n+a/2,(n+r)/2+.03,r-a/2])e.beam(`timber`,[-o,t,s],[o,t,s],a);for(let s=0;s<=i;s++){let c=-o+t*s/i;e.beam(`timber`,[c,n,.006],[c,r,.006],a*1.1)}let c=t/i;e.beam(`timber`,[-o,r-.04,s],[-o+c*.85,n+.02,s],a*.85),e.beam(`timber`,[o,r-.04,s],[o-c*.85,n+.02,s],a*.85)}function ub(e,t,n,r){e.at(0,0,n/2,0,()=>r(t,`front`)),e.at(t/2,0,0,Math.PI/2,()=>r(n,`right`)),e.at(0,0,-n/2,Math.PI,()=>r(t,`back`)),e.at(-t/2,0,0,-Math.PI/2,()=>r(n,`left`))}function db(e,t){let n=t.base??0,r=t.walls??`plaster`,i=n+t.wall;e.box(r,0,n,0,t.length,t.wall,t.depth);for(let n of[1,-1]){let a=n*t.length/2;if(e.triangle(r,[[a,i,n*(t.depth/2)],[a,i,-n*(t.depth/2)],[a,i+t.roof,0]],.92),t.timbered){let r=a+n*.004;e.beam(`timber`,[r,i,0],[r,i+t.roof*.95,0],.036),e.beam(`timber`,[r,i+t.roof*.45,-t.depth*.26],[r,i+t.roof*.45,t.depth*.26],.032)}}t.timbered&&ub(e,t.length,t.depth,t=>lb(e,t,n,i,Math.max(2,Math.round(t/.26)))),sb(e,t)}function fb(e,t,n,r,i,a=`planks`){let o=.014;e.quad(`dark`,[[t-r/2,n,o],[t+r/2,n,o],[t+r/2,n+i,o],[t-r/2,n+i,o]]),e.beam(`timber`,[t,n,o],[t,n+i,o],.012,1.3),e.beam(`timber`,[t-r/2,n+i/2,o],[t+r/2,n+i/2,o],.012,1.3);for(let a of[n,n+i])e.beam(`timber`,[t-r/2-.012,a,o],[t+r/2+.012,a,o],.022);if(a)for(let s of[-1,1])e.box(a,t+s*r*.82,n,o,r*.52,i,.014)}function pb(e,t,n,r){e.box(`planks`,t,0,.004,n,r,.028,.62);for(let i of[-1,1])e.beam(`timber`,[t+i*n/2,0,.014],[t+i*n/2,r,.014],.034);e.beam(`timber`,[t-n/2-.02,r,.014],[t+n/2+.02,r,.014],.036),e.box(`stone`,t,0,.05,n+.08,.03,.09)}function mb(e,t,n,r){e.box(`stone`,t,0,n,.15,r,.15),e.box(`stone`,t,r,n,.19,.035,.19,.85),e.box(`dark`,t,r+.036,n,.09,.004,.09)}function hb(e,t,n,r,i){for(let a=0;a<4;a++)e.at(0,0,0,a*Math.PI/2,()=>{e.triangle(t,[[-n,r,n],[n,r,n],[0,r+i,0]]),e.quad(`timber`,[[-n,r-.03,n-.015],[n,r-.03,n-.015],[n,r,n],[-n,r,n]],{shade:.7}),e.triangle(t,[[n,r-.02,n],[-n,r-.02,n],[0,r-.02,0]],.4),e.beam(`team`,[n,r,n],[0,r+i,0],.03)})}function gb(e,t,n,r,i){e.beam(`timber`,[t,n,r],[t,n+i,r],.018);let[a,o]=[.22,.13];for(let s=0;s<3;s++){let c=e=>Math.sin(e*2.2)*.022,[l,u,d,f]=[t+a*s/3,t+a*(s+1)/3,r+c(s),r+c(s+1)],p=n+i-.01;e.quad(`team`,[[l,p-o,d],[u,p-o,f],[u,p,f],[l,p,d]],{shade:1.1}),e.quad(`team`,[[u,p-o,f],[l,p-o,d],[l,p,d],[u,p,f]],{shade:1.1})}}function _b(e,t,n){let r=(t.base??0)+t.wall,i=(t.roof+.1)/5,a=t.length/2+(t.overhang??.09)*.4;for(let o of[1,-1])for(let s=0;s<5;s++){let c=(t.depth+.12)*(1-s/5);e.box(n,o*a,r+s*i,0,.11,i,c),e.box(`ashlar`,o*a,r+(s+1)*i,0,.135,.022,c+.03,1.05)}}function vb(e,t,n,r,i){let a=Math.max(2,Math.round((i-r)/.09)),o=(i-r)/a;for(let i=0;i<a;i++){let[a,s]=i%2?[.13,.08]:[.08,.13];for(let[c,l]of[[1,1],[1,-1],[-1,1],[-1,-1]])e.box(`ashlar`,c*(t/2-a/2+.012),r+i*o,l*(n/2-s/2+.012),a,o*.9,s,1.04)}}function yb(e,t,n,r,i,a=!0){e.box(`ashlar`,t,n-.03,.008,r+.05,.025,.05,1.1),e.box(`ashlar`,t,n+i+.004,.006,r+.05,.028,.035,1.1),fb(e,t,n,r,i,a?`team`:null)}function bb(e,t,n,r,i,a){e.at(t,0,r,-Math.PI/2,()=>{let t={length:.34,depth:.2,wall:.2,roof:.13,cover:i,walls:a,base:n,overhang:.04};db(e,t),cb(e,t)}),e.at(t,0,r+.17,0,()=>fb(e,0,n+.05,.09,.12,null))}var xb=X/4,Sb=2**17,Cb=10,wb=14,Tb=6*X,Eb=8,e8=class{halfSize;size;blocked;region;regionsKnown=!1;seen;closed;cost;from;heap=[];search=0;known=[];constructor(e){this.halfSize=e,this.size=Math.ceil(2*e/xb);let t=this.size*this.size;this.blocked=new Uint8Array(t),this.region=new Int32Array(t),this.seen=new Uint32Array(t),this.closed=new Uint32Array(t),this.cost=new Int32Array(t),this.from=new Int32Array(t)}clear(){this.blocked.fill(0),this.changed()}blockBox(e,t,n,r){this.fill(e,t,n,r,1)}open(e,t,n,r){this.fill(e,t,n,r,0)}blockCircle(e,t,n){let[r,i]=this.range(e,n),[a,o]=this.range(t,n);for(let s=a;s<=o;s++)for(let c=r;c<=i;c++){let[l,u]=[this.middle(c)-e,this.middle(s)-t];(l*l+u*u<n*n||r===i&&a===o)&&(this.blocked[s*this.size+c]=1)}this.changed()}changed(){this.regionsKnown=!1,this.known=[]}connected(e,t,n,r){this.label();let i=this.nearestCell(this.cellAt(e,t),0);return i>=0&&this.region[this.cellAt(n,r)]===this.region[i]}find(e,t,n,r){this.label();let i=this.cellAt(e,t),a=this.nearestCell(i,0);if(a<0)return{path:[[e,t]],effort:0};let o=this.cellAt(n,r),s=this.nearestCell(o,this.region[a]),c=s===o?[n,r]:this.centre(s),l=a===i?[e,t]:this.centre(a),u=a===i?[]:[l];if(this.sees(l[0],l[1],c[0],c[1]))return{path:[...u,c],effort:0};let d=this.share(l,c);if(d)return{path:[...u,...d],effort:0};let f=this.run(a,s),p=[c];for(let e=this.from[s];e!==a&&e>=0;e=this.from[e])p.push(this.centre(e));p.reverse();let m=this.shorten(l,p);return this.known.unshift({start:l,path:m}),this.known.length=Math.min(this.known.length,Eb),{path:[...u,...m],effort:f}}share(e,t){let n=(e,t)=>Math.abs(e[0]-t[0])<Tb&&Math.abs(e[1]-t[1])<Tb;for(let{start:r,path:i}of this.known){if(i.length<2||!n(e,r)||!n(t,i.at(-1)))continue;let a=i.slice(0,-1),[o,s]=[a[0],a.at(-1)];if(this.sees(...e,...o)&&this.sees(...s,...t))return[...a,t]}return null}sees(e,t,n,r){if(e>n)return this.sees(n,r,e,t);let[i,a]=[this.index(e-1),this.index(n+1)];for(let o=i;o<=a;o++){let i=Math.max(e,o*xb-this.halfSize),a=Math.min(n,(o+1)*xb-this.halfSize),s=i=>n===e?t:t+(r-t)*(i-e)/(n-e),[c,l]=n===e?[t,r]:[s(Math.min(i,n)),s(Math.max(a,e))],u=this.index(Math.max(c,l)+1);for(let e=this.index(Math.min(c,l)-1);e<=u;e++)if(this.blocked[e*this.size+o])return!1}return!0}shorten(e,t){let n=[],r=e;for(let e=0;e<t.length;){let i=e;for(let e=1;e>0;){let n=t[i+e];n&&this.sees(r[0],r[1],n[0],n[1])?(i+=e,e*=2):e>>=1}r=t[i],n.push(r),e=i+1}return n}run(e,t){let{size:n,blocked:r,seen:i,closed:a,cost:o,from:s,heap:c}=this,l=++this.search,u=t%n,d=Math.floor(t/n),f=(e,t)=>{let n=e>u?e-u:u-e,r=t>d?t-d:d-t;return n>r?Cb*n+4*r:Cb*r+4*n};c.length=0,i[e]=l,o[e]=0,s[e]=-1,this.push(0,e);let p=0;for(;c.length;){let e=this.pop();if(a[e]===l)continue;if(a[e]=l,p++,e===t)break;let c=e%n,u=(e-c)/n;for(let t=-1;t<=1;t++){let d=u+t;if(!(d<0||d>=n))for(let p=-1;p<=1;p++){let m=c+p;if(p===0&&t===0||m<0||m>=n)continue;let h=d*n+m;if(r[h]||a[h]===l)continue;let g=p!==0&&t!==0;if(g&&(r[u*n+m]||r[d*n+c]))continue;let _=o[e]+(g?wb:Cb);i[h]===l&&_>=o[h]||(i[h]=l,o[h]=_,s[h]=e,this.push(_+f(m,d),h))}}}return p}push(e,t){let{heap:n}=this,r=e*Sb+t,i=n.length;for(n.push(r);i>0;){let e=i-1>>1,t=n[e];if(t<=r)break;n[i]=t,i=e}n[i]=r}pop(){let{heap:e}=this,t=e[0],n=e.pop(),{length:r}=e;if(r){let t=0;for(;;){let i=t*2+1;if(i>=r||(i+1<r&&e[i+1]<e[i]&&i++,e[i]>=n))break;e[t]=e[i],t=i}e[t]=n}return t%Sb}label(){if(this.regionsKnown)return;this.regionsKnown=!0;let{size:e,blocked:t,region:n,from:r}=this;n.fill(0);let{length:i}=n,a=0;for(let o=0;o<i;o++){if(t[o]||n[o])continue;n[o]=++a;let s=0;for(r[s++]=o;s;){let o=r[--s],c=o%e;for(let l=0;l<4;l++){if(l===0&&c===0||l===1&&c===e-1)continue;let u=l===0?o-1:l===1?o+1:l===2?o-e:o+e;u<0||u>=i||t[u]||n[u]||(n[u]=a,r[s++]=u)}}}}nearestCell(e,t){let{size:n,region:r}=this,i=e=>t?r[e]===t:r[e]!==0;if(i(e))return e;let[a,o]=[e%n,Math.floor(e/n)],s=-1,c=1/0;for(let e=1;e<n&&e*e<=c;e++)for(let t=Math.max(0,o-e);t<=Math.min(n-1,o+e);t++){let r=Math.abs(t-o)===e;for(let l=a-e;l<=a+e;l+=r?1:2*e){if(l<0||l>=n||!i(t*n+l))continue;let e=(l-a)*(l-a)+(t-o)*(t-o);e>=c||(s=t*n+l,c=e)}}return s}fill(e,t,n,r,i){let[a,o]=this.range(e,n),[s,c]=this.range(t,r);for(let e=s;e<=c;e++)for(let t=a;t<=o;t++)this.blocked[e*this.size+t]=i;this.changed()}range(e,t){let n=Math.max(0,Math.ceil((e-t+this.halfSize)/xb-.5)),r=Math.min(this.size-1,Math.floor((e+t+this.halfSize)/xb-.5));return n<=r?[n,r]:[this.index(e),this.index(e)]}index(e){return Math.max(0,Math.min(this.size-1,Math.floor((e+this.halfSize)/xb)))}cellAt(e,t){return this.index(t)*this.size+this.index(e)}middle(e){return e*xb+xb/2-this.halfSize}centre(e){return[this.middle(e%this.size),this.middle(Math.floor(e/this.size))]}},t8=X/2,n8=8,r8=16,i8=class{halfSize;side;seen;known;version=0;constructor(e){this.halfSize=e,this.side=Math.ceil(2*e/t8),this.seen=new Uint8Array(this.side*this.side),this.known=new Uint8Array(this.side*this.side)}save(){let e=e=>{let t=[0],n=0;for(let r of e)r!==n&&(t.push(0),n=r),t[t.length-1]++;return t};return{version:this.version,seen:e(this.seen),known:e(this.known)}}restore(e){this.version=e.version;for(let[t,n]of[[e.seen,this.seen],[e.known,this.known]]){let e=0;t.forEach((t,r)=>{n.fill(r%2,e,e+t),e+=t})}}sees(e,t){return this.seen[this.cell(t)*this.side+this.cell(e)]===1}knows(e,t){return this.known[this.cell(t)*this.side+this.cell(e)]===1}begin(){this.seen.fill(0),this.version++}look(e,t,n){let{side:r}=this,[i,a]=[this.cell(e),this.cell(t)],o=Math.floor(n/t8);for(let e=-o;e<=o;e++){let t=a+e;if(t<0||t>=r)continue;let n=Math.floor(Math.sqrt(o*o-e*e)),[s,c]=[t*r+Math.max(0,i-n),t*r+Math.min(r-1,i+n)+1];this.seen.fill(1,s,c),this.known.fill(1,s,c)}}unknown(){let e=[];for(let t=0;t<this.side;t+=n8)for(let n=0;n<this.side;n+=n8)this.isUnknown(n,t)&&e.push([(n+n8/2)*t8-this.halfSize,(t+n8/2)*t8-this.halfSize]);return e}isUnknownAround(e,t){return this.isUnknown(this.cell(e)-this.cell(e)%n8,this.cell(t)-this.cell(t)%n8)}isUnknown(e,t){let n=0;for(let r=t;r<Math.min(this.side,t+n8);r++)for(let t=e;t<Math.min(this.side,e+n8);t++)this.known[r*this.side+t]||n++;return n>=r8}cell(e){return Math.max(0,Math.min(this.side-1,Math.floor((e+this.halfSize)/t8)))}},a8=10,o8=5,s8=Math.round(X*.22),c8=16*X,l8=[[1e3,0],[707,707],[0,1e3],[-707,707],[-1e3,0],[-707,-707],[0,-1e3],[707,-707]],u8=2e4,d8=Math.round(X*.4),f8=2,p8=9*X,m8=10*X,h8=X/4,g8=5,_8=2,v8=X/2,y8=4*X,b8=5*X,x8=70,S8=(e,t)=>Math.floor(Math.sqrt(e*e+t*t)),C8=(e,t)=>S8(Math.max(0,Math.abs(e.x-t.x)-e.halfX),Math.max(0,Math.abs(e.z-t.z)-e.halfZ));function w8(e,[t,n],[r,i]){let[a,o]=[t-e.x,n-e.z],s=Math.max(0,Math.min(1,((r-e.x)*a+(i-e.z)*o)/Math.max(1,a*a+o*o))),c=S8(e.x+a*s-r,e.z+o*s-i);return c<p8&&c<S8(e.x-r,e.z-i)-5e3}function T8(e,t){if(t===`building`)return Math.max(1,Math.floor(e.attack*(gy[e.weapon]??100)/100));let n=hy[e.weapon]===t.weapon?Math.floor(e.attack*150/100):e.attack;return Math.max(1,n-t.armour[e.weapon])}var E8=e=>e.weapon in xy?e.weapon:null;function ex(e){return Math.floor(Ty(e.owner,e.type)*(e.needed+9*e.work)/(10*e.needed))-e.damage}var tx=class e{terrain;units=new Map;buildings=new Map;deposits=new Map;herd=new Set;stock={england:{...dy},france:{...dy}};age={england:1,france:1};sight;shots=[];time=0;nextId=1;commands=[];events=[];grids;gridOutdated=!0;searching=[];constructor(e){this.terrain=e,this.grids={england:new e8(e.halfSize),france:new e8(e.halfSize)},this.sight={england:new i8(e.halfSize),france:new i8(e.halfSize)};for(let{amount:t,...n}of e.deposits){let e=this.nextId++,r=n.source??n.resource,i=r===`hunt`?{health:20,home:[n.x,n.z],target:null,fleeing:!1}:null,a={id:e,...n,source:r,left:t,animal:i,lastX:n.x,lastZ:n.z,farm:null};this.deposits.set(e,a),i&&this.herd.add(a)}}save(){this.gridOutdated=!0;let{time:e,nextId:t,stock:n,age:r,shots:i,commands:a,searching:o}=this;return{time:e,nextId:t,stock:n,age:r,shots:i,commands:a,searching:o,units:[...this.units.values()].map(e=>({...e,struck:Number.isFinite(e.struck)?e.struck:null})),buildings:[...this.buildings.values()],deposits:[...this.deposits.values()],sight:{england:this.sight.england.save(),france:this.sight.france.save()}}}static restore(t,n){let r=new e(t),{units:i,buildings:a,deposits:o,sight:s,stock:c,age:l,shots:u,...d}=structuredClone(n);Object.assign(r,d),Object.assign(r.stock,c),Object.assign(r.age,l),r.shots.push(...u);for(let e of i)r.units.set(e.id,{...e,struck:e.struck??-1/0});for(let e of a)r.buildings.set(e.id,e);r.deposits.clear(),r.herd.clear();for(let e of o)r.deposits.set(e.id,e),e.animal&&r.herd.add(e);return r.sight.england.restore(s.england),r.sight.france.restore(s.france),r}addUnit(e,t,n,r){let[i,a]=[Math.round(n),Math.round(r)],o={id:this.nextId++,owner:e,kind:t,x:i,z:a,lastX:i,lastZ:a,target:null,path:null,state:`idle`,jobs:[],gather:null,load:null,lastDeposit:null,progress:0,store:null,health:this.fighter(e,t).health,foe:null,ordered:!1,struck:-1/0,route:[],hold:!1,scout:null};return this.units.set(o.id,o),o}addBuilding(e,t,n,r,i){let a=this.createBuilding(e,t,Math.round(n),Math.round(r),i);return a.work=a.needed,a.done=!0,t===`farm`&&this.openField(a),a}fighter(e,t){return my[e][t]??my[e].citizen}issue(e){this.commands.push(e)}takeEvents(){return this.events.splice(0)}tick(){this.time++;for(let e of this.units.values())e.lastX=e.x,e.lastZ=e.z;for(let e of this.commands.splice(0))this.apply(e);this.moveAnimals();for(let e of this.units.values()){let t=e.store===null&&e.gather!==null?this.deposits.get(e.gather):void 0;t?.animal?this.hunt(e,t):this.fight(e)}for(let e of this.units.values())e.scout&&this.explore(e,e.scout);this.findPaths(),this.land();let e=new Map;for(let t of this.units.values())t.target&&this.walk(t),t.state===`work`&&t.gather!==null?this.dig(t):t.state===`work`&&e.set(t.jobs[0],(e.get(t.jobs[0])??0)+1);for(let t of this.buildings.values())this.construct(t,e.get(t.id)??0),this.train(t),t.type===`tower`&&this.guard(t);this.time%f8===1&&this.lookAtMap()}height({x:e,z:t}){return y2(this.terrain.hills??[],e,t)}farSight(e,t){return t.sight*X+Math.floor(this.height(e)*_y.sight)}range(e,t,n){let r=e.range>1?Math.max(0,this.height(t)-this.height(n)):0;return e.range*X+Math.floor(r*_y.range)}lookAtMap(){this.sight.england.begin(),this.sight.france.begin();for(let e of this.units.values())this.sight[e.owner].look(e.x,e.z,this.farSight(e,this.fighter(e.owner,e.kind)));for(let e of this.buildings.values())this.sight[e.owner].look(e.x,e.z,Math.max(e.halfX,e.halfZ)+this.farSight(e,{sight:Ey(e.owner,e.type)}))}explore(e,t){let n=this.sight[e.owner];if(this.time<=f8||t.goal&&e.state===`walk`&&((this.time+e.id)%g8!==0||n.isUnknownAround(...t.goal)))return;let r=[...this.units.values()].flatMap(t=>t!==e&&t.owner===e.owner&&t.scout?.goal?[t.scout.goal]:[]),i,a=1/0;for(let o of n.unknown()){let[n,s]=o;if(t.danger.some(([e,t])=>S8(e-n,t-s)<p8))continue;let c=S8(n-e.x,s-e.z)+Math.floor(S8(n-t.home[0],s-t.home[1])/2);for(let[e,t]of r)S8(e-n,t-s)<m8&&(c+=2*m8);for(let n of t.danger)w8(e,o,n)&&(c+=4*m8);if(c>=a)continue;let l=[o,...l8.map(([e,t])=>[n+e*X*3/2e3,s+t*X*3/2e3])].find(([t,n])=>this.ways(e.owner).connected(e.x,e.z,t,n));l&&(i={place:o,spot:l},a=c)}i?(t.goal=i.place,this.send(e,...i.spot)):this.endScouting(e,!1)}endScouting(e,t){let{home:n}=e.scout;this.clear(e),this.events.push({type:`explored`,owner:e.owner,hurt:t}),e.route=[{x:n[0],z:n[1],fight:!1}],this.goOn(e)}isBeaten(e){return![...this.buildings.values()].some(t=>t.owner===e&&t.type!==`farm`&&!by.includes(t.type))}affordable(e,t){return this.canPay(e,wv[e][t].cost)}population(e){let t=0,n=ly[e];for(let n of this.units.values())n.owner===e&&t++;for(let r of this.buildings.values())r.owner===e&&(t+=r.queue.filter(e=>!sy[e]).length,r.done&&r.type===`house`&&(n+=5));return{now:t,limit:Math.min(n,200)}}canPlace(e,t,n,r,i){if(n%5e3!=0||r%5e3!=0)return!1;let[a,o]=this.halfSize(e,t,i),s=this.terrain.halfSize;if(Math.abs(n)+a>s||Math.abs(r)+o>s)return!1;let c=(e,t,i,s)=>Math.abs(n-e)<a+i&&Math.abs(r-t)<o+s;for(let i of this.buildings.values())if(c(i.x,i.z,i.halfX,i.halfZ)&&!this.replaces(e,t,n,r,a,o,i))return!1;if(this.terrain.boxes.some(e=>c(e.x,e.z,e.w/2,e.d/2)))return!1;let l=e=>{let t=Math.max(0,Math.abs(e.x-n)-a),i=Math.max(0,Math.abs(e.z-r)-o);return t*t+i*i<e.r*e.r};for(let e of this.deposits.values())if(l(e))return!1;return!this.terrain.circles.some(l)&&!this.isSteep(t,n,r,a,o)}isSteep(e,t,n,r,i){let a=[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]].map(([e,a])=>this.height({x:t+e*r,z:n+a*i}));return Math.max(...a)-Math.min(...a)>vy[by.includes(e)?`fortification`:`building`]*X}checksum(){let e=17,t=t=>{e=Math.imul(e^t,16777619)>>>0};for(let e of this.units.values())[e.id,e.x,e.z,e.jobs.length,e.state.length,e.load?.amount??0,e.progress,e.gather??0,e.health,e.foe??0,e.route.length,Number(e.hold),e.scout?.goal?.[0]??0].forEach(t);for(let e of this.deposits.values())[e.id,e.left,e.x,e.z].forEach(t);for(let e of this.buildings.values())[e.id,e.x,e.z,e.work,e.queue.length,e.trained,e.damage].forEach(t);for(let e of[this.stock.england,this.stock.france])[e.food,e.wood,e.gold,e.stone].forEach(t);return t(this.age.england*4+this.age.france),e}canPay(e,t){return Object.entries(t).every(([t,n])=>this.stock[e][t]>=n)}pay(e,t){for(let[n,r]of Object.entries(t))this.stock[e][n]-=r}refund(e,t){for(let[n,r]of Object.entries(t))this.stock[e][n]+=r}halfSize(e,t,n){let[r,i]=wv[e][t].size.map(e=>Math.round(e*X/2));return n%2?[i,r]:[r,i]}createBuilding(e,t,n,r,i){let[a,o]=this.halfSize(e,t,i),s={id:this.nextId++,owner:e,type:t,x:n,z:r,turns:i,halfX:a,halfZ:o,work:0,needed:wv[e][t].seconds*10*a8,done:!1,damage:0,struck:-1e3,queue:[],trained:0,rally:null};return this.buildings.set(s.id,s),t!==`farm`&&(this.gridOutdated=!0),s}own(e){return e.units.flatMap(t=>{let n=this.units.get(t);return n?.owner===e.owner?[n]:[]})}apply(e){switch(e.type){case`move`:e.units.forEach((t,n)=>{let r=this.units.get(t),i=e.targets[n];if(r?.owner!==e.owner||!i)return;let a=e.queue&&(r.route.length>0||r.foe!==null);a||this.clear(r),r.route.push({x:i[0],z:i[1],fight:e.fight===!0&&r.kind!==`citizen`}),a||this.goOn(r)});break;case`stance`:for(let t of this.own(e))t.hold=e.hold;break;case`stop`:for(let t of this.own(e))this.clear(t);break;case`explore`:for(let t of this.own(e))this.clear(t),t.scout={home:[t.x,t.z],goal:null,danger:[]};break;case`place`:this.place(e);break;case`wall`:this.placeWall(e);break;case`demolish`:{let t=this.buildings.get(e.building);if(t?.owner!==e.owner||!by.includes(t.type))break;t.damage+=ex(t),this.remove(t);break}case`construct`:{let t=this.buildings.get(e.building);t?.owner===e.owner&&this.assign(this.own(e),t,e.queue);break}case`attack`:{let t=this.units.get(e.target)??this.buildings.get(e.target);if(!t||t.owner===e.owner)break;for(let n of this.own(e))this.clear(n),Object.assign(n,{foe:t.id,ordered:!0});break}case`gather`:for(let t of this.own(e)){let n=this.deposits.get(e.deposit);t.kind===`citizen`&&n&&this.isOpen(n,t)&&(this.clear(t),this.goGather(t,n))}break;case`deliver`:{let t=this.buildings.get(e.building);if(!t||!this.isStore(t,e.owner))break;for(let n of this.own(e))n.load&&(this.clear(n),this.bringTo(n,t));break}case`train`:this.enqueue(e);break;case`untrain`:{let t=this.buildings.get(e.building),n=t?.owner===e.owner?t.queue.lastIndexOf(e.kind):-1;if(!t||n<0)break;t.queue.splice(n,1),n===0&&(t.trained=0),this.refund(e.owner,cy(e.owner,e.kind).cost);break}case`rally`:{let t=this.buildings.get(e.building);t?.owner===e.owner&&(t.rally={x:Math.round(e.x),z:Math.round(e.z),deposit:e.deposit});break}case`cancel`:{let t=this.buildings.get(e.building);if(!t||t.owner!==e.owner||t.done)break;this.refund(t.owner,wv[t.owner][t.type].cost),this.remove(t);break}case`kill`:for(let t of this.own(e))this.units.delete(t.id)}}place(e){let{owner:t,building:n,x:r,z:i,turns:a}=e,o=this.own(e).filter(e=>e.kind===`citizen`);if(!o.length||!this.knows(t,wv[t][n]))return;let s=this.canPlace(t,n,r,i,a)?this.affordable(t,n)?null:`resources`:`space`;if(s){this.refuse(t,s);return}this.pay(t,wv[t][n].cost);let[c,l]=this.halfSize(t,n,a);for(let e of this.buildings.values())this.replaces(t,n,r,i,c,l,e)&&this.remove(e);let u=this.createBuilding(t,n,r,i,a);this.assign(o,u,e.queue),n!==`farm`&&this.makeRoom([u])}placeWall({owner:e,units:t,cells:n,queue:r}){let i=this.own({owner:e,units:t}).filter(e=>e.kind===`citizen`);if(!i.length)return;let{cost:a}=wv[e].wall,o=[],s=!1;for(let[t,r]of n)if(!this.canPlace(e,`wall`,t,r,0))s=!0;else{if(!this.canPay(e,a)){this.refuse(e,`resources`);break}this.pay(e,a),o.push(this.createBuilding(e,`wall`,t,r,0))}!o.length&&s&&this.refuse(e,`space`),o.forEach((e,t)=>this.assign(i,e,r||t>0)),o.length&&this.makeRoom(o)}makeRoom(e){this.checkPaths();for(let t of this.units.values()){if(t.state!==`idle`)continue;let n=e.find(e=>Math.abs(t.x-e.x)<e.halfX&&Math.abs(t.z-e.z)<e.halfZ);n&&this.send(t,...this.spotAt(n,t,[]))}}replaces(e,t,n,r,i,a,o){return(t===`gate`||t===`tower`)&&o.type===`wall`&&o.owner===e&&Math.abs(o.x-n)+o.halfX<=i&&Math.abs(o.z-r)+o.halfZ<=a}knows(e,t){return this.age[e]>=(t.age??1)}canResearch(e,t){let n=sy[t];return n!==void 0&&this.age[e]<n.age&&![...this.buildings.values()].some(n=>n.owner===e&&n.queue.includes(t))}research(e,t){let{owner:n}=e,r=sy[t];if(e.type!==r.building||!this.canResearch(n,t))return;let i=[...this.buildings.values()].some(e=>e.owner===n&&e.done&&e.type===r.needs)?e.queue.length>=10?`queue`:this.canPay(n,r.cost)?null:`resources`:`barracks`;if(i)return this.refuse(n,i);this.pay(n,r.cost),e.queue.push(t)}enqueue({owner:e,building:t,kind:n,count:r}){let i=this.buildings.get(t);if(!i?.done||i.owner!==e)return;if(sy[n])return this.research(i,n);let a=oy[e][n];if(a?.building===i.type&&this.knows(e,a))for(let t=0;t<r;t++){let{now:t,limit:r}=this.population(e),o=i.queue.length>=10?`queue`:t>=r?`population`:this.canPay(e,a.cost)?null:`resources`;if(o)return this.refuse(e,o);this.pay(e,a.cost),i.queue.push(n)}}train(e){let t=e.queue[0];if(!t||(e.trained++,e.trained<cy(e.owner,t).seconds*10))return;e.trained=0,e.queue.shift();let n=sy[t];if(n){this.age[e.owner]=n.age,this.events.push({type:`advanced`,owner:e.owner,building:e.id});return}this.events.push({type:`trained`,owner:e.owner,building:e.id,kind:t});let{rally:r,x:i,z:a,halfZ:o}=e,s=r??{x:i,z:a+o+1e4,deposit:null},c=this.addUnit(e.owner,t,s.x,s.z);[c.x,c.z]=this.spotAt(e,c,[]),[c.lastX,c.lastZ]=[c.x,c.z];let l=s.deposit===null||t!==`citizen`?void 0:this.deposits.get(s.deposit);l?this.goGather(c,l):this.send(c,...this.freeSpot(s.x,s.z,c))}freeSpot(e,t,n){let r=Sv;for(let i=0;i<=8;i++)for(let a=-i;a<=i;a++)for(let o=-i;o<=i;o++){if(Math.max(Math.abs(a),Math.abs(o))!==i)continue;let s=[e+a*r,t+o*r];if(this.isFree(s,n))return s}return[e,t]}isFree([e,t],n){if(!this.ways(n.owner).connected(n.x,n.z,e,t))return!1;for(let r of this.units.values()){let[i,a]=r.target??[r.x,r.z];if(r!==n&&Math.abs(i-e)<4e3&&Math.abs(a-t)<4e3)return!1}return!0}assign(e,t,n){if(this.needsHands(t))for(let r of e)r.kind!==`citizen`||n&&r.jobs.includes(t.id)||(n&&r.jobs.length?r.jobs.push(t.id):(this.clear(r),r.jobs=[t.id],this.startJob(r)))}needsHands(e){return e.done?e.damage>0:!(Tv[e.owner]&&e.work>=40*a8)}startJob(e){for(;e.jobs.length;){let t=this.buildings.get(e.jobs[0]);if(t&&this.needsHands(t)){let n=[...this.units.values()].filter(n=>n!==e&&n.jobs[0]===t.id).map(e=>e.target??[e.x,e.z]);this.send(e,...this.spotAt(t,e,n));return}e.jobs.shift()}e.target=null,e.state=`idle`}release(e){for(let t of this.units.values()){let n=t.jobs[0]===e;t.jobs=t.jobs.filter(t=>t!==e),n&&this.startJob(t)}}clear(e){Object.assign(e,{jobs:[],gather:null,store:null,target:null,path:null,state:`idle`,progress:0,foe:null,ordered:!1,route:[],scout:null})}goOn(e){let t=e.route[0];if(!t)return;let n=this.ways(e.owner).connected(e.x,e.z,t.x,t.z);this.send(e,...n?[t.x,t.z]:this.freeSpot(t.x,t.z,e))}breakOff(e){let{route:t}=e;this.clear(e),e.route=t,this.goOn(e)}refuse(e,t){this.events.some(n=>n.type===`refused`&&n.owner===e&&n.reason===t)||this.events.push({type:`refused`,owner:e,reason:t})}around(e){let t=e.r+s8;return l8.map(([n,r])=>[e.x+Math.round(n*t/1e3),e.z+Math.round(r*t/1e3)])}hasAccess(e,t){return this.around(e).some(([e,n])=>this.ways(t.owner).connected(t.x,t.z,e,n))}isOpen(e,t){return e.farm===null||this.buildings.get(e.farm)?.owner===t.owner}hasRoom(e,t){let n=0;for(let r of this.units.values())r!==t&&r.gather===e.id&&n++;return n<ny[t.owner][e.source]}goGather(e,t){let n=this.deposits.get(t.id);if(!n||!this.hasAccess(n,e)||!this.hasRoom(n,e)){n=void 0;let r=c8;for(let i of this.deposits.values()){if(i.source!==t.source||!this.isOpen(i,e))continue;let a=S8(i.x-t.x,i.z-t.z);a>=r||!this.hasAccess(i,e)||!this.hasRoom(i,e)||(n=i,r=a)}}if(!n){this.clear(e),e.load&&this.bringHome(e),this.refuse(e.owner,`full`);return}let r=n;if(e.gather=r.id,e.lastDeposit={id:r.id,source:r.source,x:r.x,z:r.z},e.progress=0,r.animal)return;let i=[...this.units.values()].filter(t=>t!==e&&t.gather===r.id&&t.store===null).map(e=>e.target??[e.x,e.z]);this.send(e,...this.nearest(this.around(r),e,i))}dig(e){let t=this.deposits.get(e.gather);if(!t)return this.moveOn(e);let{resource:n,source:r}=t;if(e.load?.resource!==n&&(e.load=null),(e.load?.amount??0)<ty[e.owner]){if(e.progress+=100,e.progress<ey[e.owner][r])return;e.progress-=ey[e.owner][r],e.load={resource:n,amount:(e.load?.amount??0)+1},r!==`farm`&&t.left--,t.left===0&&(this.deposits.delete(t.id),this.gridOutdated=!0)}e.load.amount>=ty[e.owner]?this.bringHome(e):t.left===0&&this.goGather(e,t)}moveOn(e){e.lastDeposit?this.goGather(e,e.lastDeposit):this.clear(e)}isStore(e,t){return e.done&&e.owner===t&&ay.includes(e.type)}bringHome(e){let t,n=1/0;for(let r of this.buildings.values()){if(!this.isStore(r,e.owner))continue;let i=S8(r.x-e.x,r.z-e.z);i>=n||(t=r,n=i)}if(t)return this.bringTo(e,t);this.clear(e),this.refuse(e.owner,`store`)}bringTo(e,t){e.store=t.id,this.send(e,...this.spotAt(t,e,[]))}deliver(e){e.load&&(this.stock[e.owner][e.load.resource]+=e.load.amount),e.load=null,e.store=null,e.state=`idle`,e.gather!==null&&this.moveOn(e)}spotAt(e,t,n){return this.nearest(this.outside(e),t,n)}outside(e){let[t,n]=[e.halfX+s8,e.halfZ+s8],r=[];for(let t=-e.halfX;t<=e.halfX;t+=Sv)r.push([e.x+t,e.z-n],[e.x+t,e.z+n]);for(let n=-e.halfZ;n<=e.halfZ;n+=Sv)r.push([e.x-t,e.z+n],[e.x+t,e.z+n]);return r}nearest(e,t,n){let r=e.filter(([e,n])=>this.ways(t.owner).connected(t.x,t.z,e,n)),i=r.length?r:e,a=i[0],o=1/0;for(let e of i){let r=n.filter(([t,n])=>t===e[0]&&n===e[1]).length,i=S8(e[0]-t.x,e[1]-t.z)+r*100*X;i<o&&(a=e,o=i)}return a}send(e,t,n){let r=this.terrain.halfSize,i=e=>Math.max(-r,Math.min(r,Math.round(e)));e.target=[i(t),i(n)],e.path=null,e.state=`walk`,this.searching.includes(e.id)||this.searching.push(e.id)}ways(e){if(!this.gridOutdated)return this.grids[e];this.gridOutdated=!1;for(let e of[`england`,`france`]){let t=this.grids[e];t.clear();for(let e of this.terrain.boxes)t.blockBox(e.x,e.z,e.w/2,e.d/2);for(let e of this.deposits.values())e.source!==`hunt`&&e.source!==`farm`&&t.blockCircle(e.x,e.z,e.r);for(let e of this.buildings.values())e.type!==`farm`&&t.blockBox(e.x,e.z,e.halfX,e.halfZ);for(let n of this.buildings.values())n.type===`gate`&&n.done&&n.owner===e&&t.open(n.x,n.z,n.turns%2?h8:n.halfX,n.turns%2?n.halfZ:h8)}return this.grids[e]}reaches(e,t){return(`halfX`in t?this.outside(t):[[t.x,t.z]]).some(([t,n])=>this.ways(e.owner).connected(e.x,e.z,t,n))}findPaths(){let e=0,t=0;for(;t<this.searching.length&&e<u8;){let n=this.units.get(this.searching[t++]);if(!n?.target||n.path)continue;let r=this.ways(n.owner).find(n.x,n.z,...n.target);n.path=r.path,n.target=r.path.at(-1),e+=r.effort}this.searching.splice(0,t)}checkPaths(){for(let e of this.units.values()){if(!e.path||!e.target)continue;let[t,n]=[e.x,e.z];e.path.every(([r,i])=>{let a=this.ways(e.owner).sees(t,n,r,i);return[t,n]=[r,i],a})||this.send(e,...e.target)}}walk(e){if(!e.path)return;let t=Math.round((Ev[e.owner][e.kind]??.6)*X/10);for(;e.path.length;){let[n,r]=e.path[0],[i,a]=[n-e.x,r-e.z],o=S8(i,a);if(o>t){e.x+=Math.trunc(i*t/o),e.z+=Math.trunc(a*t/o);return}e.x=n,e.z=r,t-=o,e.path.shift()}e.target=null,e.path=null,e.store===null&&this.deposits.get(e.gather??-1)?.animal?e.state=`idle`:this.atWork(e)?e.store===null?e.foe===null&&e.route.length?(e.state=`idle`,e.route.shift(),this.goOn(e)):e.state=e.jobs.length||e.gather!==null?`work`:`idle`:this.deliver(e):(this.clear(e),this.refuse(e.owner,`way`))}atWork(e){let t=s8+d8,n=this.buildings.get(e.store??e.jobs[0]??-1);if(n)return Math.abs(e.x-n.x)<=n.halfX+t&&Math.abs(e.z-n.z)<=n.halfZ+t;let r=this.deposits.get(e.gather??-1);return!r||S8(e.x-r.x,e.z-r.z)<=r.r+t}remove(e){this.buildings.delete(e.id),this.gridOutdated=!0,this.release(e.id);let t=[...this.deposits.values()].find(t=>t.farm===e.id);if(t){this.deposits.delete(t.id);for(let e of this.units.values())e.gather===t.id&&e.store===null&&this.moveOn(e)}}guard(e){let t=yy[e.owner];if(!e.done||(this.time+e.id)%g8!==0||this.time-e.struck<t.reload*10)return;let n,r=1/0;for(let i of this.units.values()){if(i.owner===e.owner)continue;let a=C8(e,i);a>=r||a>this.range(t,e,i)||(n=i,r=a)}n&&this.strike(e,n.id,`arrow`,r,T8(t,this.fighter(n.owner,n.kind)))}fight(e){let t=this.fighter(e.owner,e.kind);if(e.foe===null&&((e.state===`idle`||e.state===`walk`&&e.route[0]?.fight)&&!e.scout&&e.kind!==`citizen`&&(this.time+e.id)%g8===0&&this.lookAround(e,t),e.foe===null))return;let n=this.units.get(e.foe)??this.buildings.get(e.foe);if(!n){let{route:n}=e;this.clear(e),e.route=n,e.kind!==`citizen`&&n[0]?.fight!==!1&&this.lookAround(e,t),e.foe===null&&this.goOn(e);return}let r=`halfX`in n,i=r?C8(n,e):S8(n.x-e.x,n.z-e.z);if(i<=this.range(t,e,n)){if(Object.assign(e,{target:null,path:null,state:`attack`}),!r&&i<(t.blind??0)*1e4){e.ordered||this.breakOff(e);return}this.time-e.struck>=(t.reload??2)*10&&this.strike(e,n.id,E8(t),i,T8(t,r?`building`:this.fighter(n.owner,n.kind)));return}if(!e.ordered&&(e.hold||i>this.farSight(e,t)*_8))return this.breakOff(e);if(e.state===`walk`){let[i,a]=e.target;if(r||(this.time+e.id)%g8!==0||S8(n.x-i,n.z-a)<=t.range*1e4+v8)return}let a=r?this.outside(n):this.near(n,t);if(!a.some(([t,n])=>this.ways(e.owner).connected(e.x,e.z,t,n))){let{ordered:t}=e;this.breakOff(e),t&&this.refuse(e.owner,`way`);return}let o=[...this.units.values()].filter(t=>t!==e&&t.foe===n.id).map(e=>e.target??[e.x,e.z]);this.send(e,...this.nearest(a,e,o))}near(e,t){let n=Math.min(t.range,1)*X*.8;return l8.map(([t,r])=>[e.x+Math.round(t*n/1e3),e.z+Math.round(r*n/1e3)])}lookAround(e,t){let n=this.farSight(e,t),r,i=1/0;for(let a of this.units.values()){if(a.owner===e.owner)continue;let o=S8(a.x-e.x,a.z-e.z);if(o>=i||o<(t.blind??0)*1e4)continue;let s=this.range(t,e,a);o>(e.hold?s:n)||o>s&&!this.near(a,t).some(([t,n])=>this.ways(e.owner).connected(e.x,e.z,t,n))||(r=a,i=o)}!r&&e.route[0]?.fight&&(r=[...this.buildings.values()].find(r=>r.type===`tower`&&r.owner!==e.owner&&C8(r,e)<=(e.hold?this.range(t,e,r):n)&&this.reaches(e,r))),r&&Object.assign(e,{foe:r.id,ordered:!1})}strike(e,t,n,r,i){e.struck=this.time;let a=this.units.get(t)??this.buildings.get(t),o=a!==void 0&&this.height(e)-this.height(a)>=_y.from*1e4?Math.floor(i*_y.damage/100):i,s=this.time+4,c=n?Math.ceil(r*10/(xy[n]*X)):0;this.shots.push({id:this.nextId++,from:e.id,target:t,missile:n,x:e.x,z:e.z,start:s,end:s+c,damage:o})}land(){for(let e=0;e<this.shots.length;){let t=this.shots[e],n=this.units.get(t.from)??this.buildings.get(t.from);!n&&this.time<=t.start?this.shots.splice(e,1):this.time<t.end?e++:(this.shots.splice(e,1),this.hit(t,n))}}hit({target:e,damage:t},n){let r=this.units.get(e);if(r){r.health-=t,r.health<=0?this.units.delete(r.id):n&&r.scout?(r.scout.danger.push([n.x,n.z]),r.scout.goal=null,r.health*2<this.fighter(r.owner,r.kind).health&&this.endScouting(r,!0)):n&&r.state===`idle`&&r.foe===null&&r.kind!==`citizen`&&(r.foe=n.id);return}let i=this.deposits.get(e);i?.animal&&this.wound(i,t,n&&`kind`in n?n:void 0);let a=this.buildings.get(e);a&&(a.damage+=t,ex(a)>0||(this.remove(a),this.events.push({type:`destroyed`,owner:a.owner,building:a.type,x:a.x,z:a.z})))}hunt(e,t){let n=S8(t.x-e.x,t.z-e.z);if(n<=2e4)Object.assign(e,{target:null,path:null,state:`attack`}),this.time-e.struck>=20&&this.strike(e,t.id,`arrow`,n,this.fighter(e.owner,e.kind).attack);else{if(e.state===`walk`&&e.target){let[n,r]=e.target;if((this.time+e.id)%g8!==0||S8(t.x-n,t.z-r)<=v8)return}if(!this.hasAccess(t,e))return this.goGather(e,t);this.send(e,t.x,t.z)}}wound(e,t,n){let r=e.animal;if(r.health-=t,n)for(let t of this.herd)t.animal&&S8(t.x-e.x,t.z-e.z)<y8&&this.flee(t,n);if(!(r.health>0)){e.animal=null,this.herd.delete(e),[e.lastX,e.lastZ]=[e.x,e.z];for(let t of this.units.values())t.gather===e.id&&t.store===null&&this.goGather(t,e)}}flee(e,t){let[n,r]=[e.x-t.x,e.z-t.z],i=Math.max(1,S8(n,r)),[a,o]=[Math.trunc(n*b8/i),Math.trunc(r*b8/i)];for(let[t,n]of[[a,o],[o,-a],[-o,a]])if(this.leadDeer(e,e.x+t,e.z+n,!0)){e.animal.home=e.animal.target;return}}leadDeer(e,t,n,r){let i=this.terrain.halfSize-X;return Math.abs(t)>i||Math.abs(n)>i||!this.ways(`england`).sees(e.x,e.z,t,n)?!1:(Object.assign(e.animal,{target:[t,n],fleeing:r}),!0)}moveAnimals(){for(let e of this.herd){let{animal:t}=e;if(!t)continue;if([e.lastX,e.lastZ]=[e.x,e.z],!t.target){if((this.time+e.id*37)%x8!==0)continue;let n=Math.imul(this.time^e.id*7919,0x9e3779b1)>>>8,[r,i]=[n%31,Math.floor(n/31)%31];this.leadDeer(e,t.home[0]+(r-15)*(X/10),t.home[1]+(i-15)*(X/10),!1);continue}let n=Math.round((t.fleeing?iy.flee:iy.graze)*X/10),[r,i]=[t.target[0]-e.x,t.target[1]-e.z],a=S8(r,i);a>n?(e.x+=Math.trunc(r*n/a),e.z+=Math.trunc(i*n/a)):([e.x,e.z]=t.target,t.target=null)}}openField({id:e,x:t,z:n}){let r={id:this.nextId++,key:`farm:${e}`,resource:`food`,source:`farm`,x:t,z:n,r:Math.round(X*.4),left:1,animal:null,lastX:t,lastZ:n,farm:e};return this.deposits.set(r.id,r),r}repair(e,t){t&&e.damage&&(e.damage=Math.max(0,e.damage-Math.floor(24*(t+1)/20)),e.damage||this.release(e.id))}construct(e,t){if(e.done)return this.repair(e,t);let n=!this.needsHands(e);if(n?e.work+=a8:t>0&&(e.work+=a8+o8*(t-1)),e.work>=e.needed&&(e.work=e.needed,e.done=!0,e.type===`gate`&&(this.gridOutdated=!0),this.events.push({type:`finished`,owner:e.owner,building:e.id})),!n&&!this.needsHands(e)&&this.release(e.id),!e.done||e.type!==`farm`)return;let r=this.openField(e),i;for(let t of this.units.values()){if(t.owner!==e.owner||t.kind!==`citizen`||t.state!==`idle`)continue;let n=S8(t.x-e.x,t.z-e.z);n<3e4&&(!i||n<S8(i.x-e.x,i.z-e.z))&&(i=t)}i&&this.goGather(i,r)}},nx=1.75;function rx(e,t){let[n,r]=[Math.round((t.x-e.x)/X),Math.round((t.z-e.z)/X)],i=[[e.x,e.z]],a=(e,t,n)=>{for(let r=0;r<n;r++){let[n,r]=i.at(-1);i.push([n+e*X,r+t*X])}},o=()=>a(Math.sign(n),0,Math.abs(n)),s=()=>a(0,Math.sign(r),Math.abs(r));return Math.abs(n)>=Math.abs(r)?(o(),s()):(s(),o()),i}var ix=e=>e.type===`wall`||e.type===`tower`;function ax(e,t){let n,r=nx;for(let i of t){let t=Math.hypot(i.x/X-e.x,i.z/X-e.z);!ix(i)||t>=r||(n=i,r=t)}if(!n)return{x:_2(e.x),z:_2(e.z)};let i=(e,t)=>t+Math.round(e-t/X)*X;return{x:i(e.x,n.x),z:i(e.z,n.z)}}function ox(e,t,n){let r=t.filter(e=>e.type===`wall`),i=new Set(r.map(e=>`${e.x}|${e.z}`)),a,o=nx;for(let{x:t,z:n}of r)for(let[r,s,c]of[[X,0,1],[0,X,0]]){if(!i.has(`${t+r}|${n+s}`))continue;let l={x:t+r/2,z:n+s/2,turns:c},u=Math.hypot(l.x/X-e.x,l.z/X-e.z);u>=o||(a=l,o=u)}return a??{x:_2(e.x),z:_2(e.z),turns:n}}function sx(e){let t=new Set;for(let{type:n,x:r,z:i,turns:a}of e){if((n===`wall`||n===`tower`)&&t.add(`${r}|${i}`),n!==`gate`)continue;let[e,o]=a%2?[X/2,0]:[0,X/2];t.add(`${r+e}|${i+o}`).add(`${r-e}|${i-o}`)}let n=(e,n)=>t.has(`${e}|${n}`);return({x:e,z:t})=>[n(e,t-X),n(e+X,t),n(e,t+X),n(e-X,t)]}var cx={cottage:e=>vx(e,.95,.68,`thatch`),cottage_wide:e=>vx(e,1.15,.7,`thatch`),cottage_slate:e=>vx(e,1,.7,`slate`),longhouse:function(e){vx(e,1.35,.66,`thatch`),e.at(.36,0,.4,Math.PI/2,()=>{db(e,{length:.5,depth:.44,wall:.3,roof:.26,cover:`thatch`,timbered:!0})})},townhouse:e=>yx(e,.8,.74),townhouse_wide:e=>yx(e,1,.76),barn:bx,barracks_shingle:e=>xx(e,`shingle`),barracks_slate:e=>xx(e,`slate`),stable_thatch:e=>Sx(e,`thatch`),stable_slate:e=>Sx(e,`slate`),hall_thatch:e=>Cx(e,`thatch`),hall_slate:e=>Cx(e,`slate`),house_brick:e=>px(e,.95,.72),house_wide_brick:e=>px(e,1.15,.72),house_ashlar:e=>mx(e,.86,.74),house_wide_ashlar:e=>mx(e,1.1,.76),barn_brick:e=>bx(e,ux),barn_ashlar:e=>bx(e,dx),barracks_brick:e=>xx(e,`tile`,ux),barracks_ashlar:e=>xx(e,`slate`,dx),stable_brick:e=>Sx(e,`tile`,ux),stable_ashlar:e=>Sx(e,`slate`,dx),hall_brick:e=>Cx(e,`tile`,ux),hall_ashlar:e=>Cx(e,`slate`,dx),workshop_brick:e=>_x(e,ux),workshop_ashlar:e=>_x(e,dx),tower_shingle:e=>e5(e,`shingle`),tower_slate:e=>e5(e,`slate`),wall_straight:function(e){e.at(0,0,0,Math.PI/2,()=>{e.box(`stone`,0,0,0,1,Tx,Ex),e.box(`stone`,0,0,0,1,.13,.43000000000000005,.9),e.box(`planks`,0,Tx,0,1,.012,.19000000000000003,.8);for(let t of[1,-1])e.at(0,0,0,t===1?0:Math.PI,()=>wx(e,1,Tx,Ex/2-.035,4))})},wall_connector:function(e){e.box(`stone`,0,0,0,.6,.12,.6,.9),e.box(`stone`,0,0,0,.52,1.16,.52),e.box(`stone`,0,1.16,0,.6,.06,.6,.85);for(let t=0;t<4;t++)e.at(0,0,0,t*Math.PI/2,()=>{wx(e,.6,1.22,.26,3),e.box(`dark`,0,.62,.261,.03,.17,.004),e.box(`team`,0,1,.268,.5,.05,.012)})},wall_gate:function(e){e.at(0,0,0,Math.PI/2,()=>{let[t,n,r]=[.36,.42,.72];for(let n of[-1,1])e.box(`stone`,n*((t+1)/2),0,0,1-t,1.02,.4);e.box(`stone`,0,r,0,t*2,1.02-r,.4);let i=e=>[t*Math.cos(e*Math.PI/2)**.9,n+(r-n)*Math.sin(e*Math.PI/2)];for(let n of[1,-1])e.at(0,0,0,n===1?0:Math.PI,()=>{for(let n=0;n<6;n++){let[r,a]=i(n/6),[o,s]=i((n+1)/6);e.quad(`stone`,[[r,a,.2],[t,a,.2],[t,s,.2],[o,s,.2]],{shade:.95,normal:[0,0,1]}),e.quad(`stone`,[[-t,a,.2],[-r,a,.2],[-o,s,.2],[-t,s,.2]],{shade:.95,normal:[0,0,1]}),e.quad(`stone`,[[r,a,.2],[o,s,.2],[o,s,0],[r,a,0]],{shade:.55}),e.quad(`stone`,[[-o,s,.2],[-r,a,.2],[-r,a,0],[-o,s,0]],{shade:.55})}wx(e,2,1.02,.165,8),e.box(`team`,0,.78,.206,.2,.2,.01,1.1),e.at(t,0,.2,1.25,()=>e.box(`planks`,-.17,.02,0,.34,.6,.03,.7))});e.box(`planks`,0,1.02,0,2,.012,.25,.8)})},portcullis:function(e){for(let t=-3;t<=3;t++)e.box(`timber`,0,0,t*.11,.045,.72,.035),e.box(`dark`,0,0,t*.11,.05,.05,.04);for(let t of[.12,.3,.48,.64])e.box(`timber`,0,t,0,.055,.035,.72,.8)},well:function(e){for(let t=0;t<10;t++)e.at(0,0,0,t*2*Math.PI/10,()=>e.box(`stone`,0,0,.13,.1,.15,.05));e.box(`dark`,0,.1,0,.2,.004,.2);for(let t of[-.16,.16])e.beam(`timber`,[t,0,0],[t,.42,0],.032);e.beam(`timber`,[-.16,.33,0],[.16,.33,0],.03),e.at(0,0,0,0,()=>t5(e))},haystack:function(e){let t=[[.2,0],[.24,.12],[.18,.27],[.07,.38],[0,.4]],n=(e,t,n)=>{let r=n*2*Math.PI/10;return new U(Math.sin(r)*e,t,Math.cos(r)*e)};for(let r=0;r+1<t.length;r++){let[[i,a],[o,s]]=[t[r],t[r+1]];for(let t=0;t<10;t++){let r=[n(i,a,t),n(i,a,t+1),n(o,s,t+1),n(o,s,t)],c=[0,1,2,0,2,3],l=[t*.12,a,t*.12+.12,a,t*.12+.12,s,t*.12,s],u=e=>new U(e.x,.12,e.z).normalize();e.push(`thatch`,c.map(e=>r[e]),c.map(e=>u(r[e])),c.flatMap(e=>l.slice(e*2,e*2+2)),1.1)}}e.beam(`timber`,[0,.3,0],[0,.52,0],.02)},woodpile:function(e){[[-.12,0],[-.04,0],[.04,0],[.12,0],[-.08,.07],[0,.07],[.08,.07],[-.04,.14],[.04,.14]].forEach(([t,n])=>e.beam(`bark`,[t,n+.035,-.16-e.random()*.03],[t,n+.035,.16+e.random()*.03],.066,1.1))},fence:function(e){for(let t=0;t<=4;t++)e.beam(`timber`,[-.5+t*.25,0,0],[-.5+t*.25,.2+e.random()*.03,0],.026,1.4);for(let t of[.08,.15])e.beam(`timber`,[-.5,t,0],[.5,t+(e.random()-.5)*.02,0],.02,1.5)},tree_round:e=>o5(e,.55,[.5,.42],6),tree_tall:e=>o5(e,.62,[.38,.62],7),tree_wide:e=>o5(e,.5,[.66,.4],8),bush:e=>a5(e,.14,[.24,.17],2),berries:e=>{a5(e,.17,[.27,.19],3),r5(e,.17,.27,.2)},berries_plain:e=>{for(let[t,n,r,i]of[[0,.17,0,.2],[.15,.12,.06,.14],[-.13,.12,.09,.15],[.02,.11,-.16,.14]])n5(e,`green`,[t,n,r],i,1);r5(e,.15,.24,.18)},farm:function(e){e.box(`earth`,0,0,0,1.94,.035,1.94,1.45);for(let t=0;t<8;t++){let n=-.84+t*1.68/7,r=Array.from({length:17},()=>.15+e.random()*.06),i=Array.from({length:17},()=>(e.random()-.5)*.04);for(let t=0;t<16;t++){let[a,o]=[-.88+t*1.76/16,-.88+(t+1)*1.76/16],[s,c,l,u]=[r[t],r[t+1],i[t],i[t+1]],d=1.05+e.random()*.25;e.quad(`crop`,[[a,.03,n+.075],[o,.03,n+.075],[o,c,n+u],[a,s,n+l]],{shade:d}),e.quad(`crop`,[[o,.03,n-.075],[a,.03,n-.075],[a,s,n+l],[o,c,n+u]],{shade:d});let f=(a+o)/2;e.box(`crop`,f,(s+c)/2-.02,n+(l+u)/2,.02,.05+e.random()*.03,.02,1.4)}}},stone:e=>i5(e,7,`stone`),gold:e=>{i5(e,6,`stone`),i5(e,13,`ore`,.6,.06)}},lx={ground:`stone`,walls:`plaster`,timbered:!0,stepped:!1},ux={cover:`tile`,ground:`brick`,walls:`brick`,timbered:!1,stepped:!0},dx={cover:`slate`,ground:`ashlar`,walls:`ashlar`,timbered:!1,stepped:!1};function fx(e,t,n){n.stepped?_b(e,t,n.walls):cb(e,t)}function px(e,t,n){let r={length:t,depth:n,wall:.62,roof:.42,cover:`tile`,walls:`brick`,base:.05,overhang:.06};e.box(`stone`,0,0,0,t+.05,.055,n+.05),db(e,r),_b(e,r,`brick`),vb(e,t,n,.05,.67),e.box(`ashlar`,0,.35,0,t+.025,.028,n+.025,1.05);for(let r of[-1,1])e.box(`brick`,r*t*.32,.8,-n*.12,.13,.62,.17),e.box(`ashlar`,r*t*.32,1.42,-n*.12,.17,.035,.21);ub(e,t,n,(t,n)=>{if(n===`front`){pb(e,0,.16,.26),e.box(`ashlar`,0,.275,.02,.24,.03,.05,1.1);for(let n of[-.31,.31])yb(e,n*t,.12,.1,.14,!1);for(let n of[-.31,0,.31])yb(e,n*t,.43,.1,.15)}else if(n===`right`){for(let n of[-.2,.2])yb(e,n*t,.12,.09,.14,!1);for(let n of[-.2,.2])yb(e,n*t,.43,.09,.15);e.at(0,0,.09,0,()=>fb(e,0,.76,.08,.1,null))}})}function mx(e,t,n){let r={length:t,depth:n,wall:.6,roof:.62,cover:`slate`,walls:`ashlar`,base:.05,overhang:.07};e.box(`stone`,0,0,0,t+.05,.055,n+.05),db(e,r),cb(e,r),e.box(`ashlar`,0,.345,0,t+.03,.026,n+.03,1.1),e.box(`ashlar`,0,.62,0,t+.04,.03,n+.04,1.1);for(let r of t>1?[-.3,0,.3]:[-.2,.2])bb(e,r,.68,n/2-.13,`slate`,`ashlar`);e.box(`ashlar`,-t*.36,.8,-n*.1,.14,.68,.2,.95),e.box(`stone`,-t*.36,1.48,-n*.1,.18,.035,.24),ub(e,t,n,(t,n)=>{if(n===`front`){pb(e,-t*.02,.16,.27);for(let n of[-.31,.31])yb(e,n*t,.12,.1,.15,!1);for(let n of[-.31,0,.31])yb(e,n*t,.41,.1,.16)}else if(n===`right`){for(let n of[-.2,.2])yb(e,n*t,.12,.09,.15,!1);for(let n of[-.2,.2])yb(e,n*t,.41,.09,.16);fb(e,0,.8,.09,.12,null)}})}function hx(e,t,n,r,i=.13){for(let a of[-.3,.3])e.box(`timber`,t,0,n+a*r,.24,i-.03,.07);for(let[a,o,s]of[[-.5,-.42,.075],[-.42,.05,.064],[.05,.42,.052],[.42,.5,.066]]){let[c,l]=[n+a*r,n+o*r],u=(e,n,r=1)=>[t+Math.sin(e*2*Math.PI/8)*s*r,i+.03+Math.cos(e*2*Math.PI/8)*s*r,n];for(let t=0;t<8;t++)e.quad(`bronze`,[u(t,l),u(t+1,l),u(t+1,c),u(t,c)],{shade:.95+.25*Math.cos((t+.5)*2*Math.PI/8)}),e.triangle(`bronze`,[u(t+1,l),u(t,l),u(t,l,0)])}e.box(`dark`,t,i+.008,n+r/2+.002,.045,.045,.004)}function gx(e,t){let n=(e,n=1)=>[Math.cos(e*2*Math.PI/10)*t*n,t+.02+Math.sin(e*2*Math.PI/10)*t*n,0];for(let t=0;t<10;t++)e.beam(`timber`,n(t),n(t+1),.036,1.2);for(let t=0;t<5;t++)e.beam(`timber`,n(t,.95),n(t+5,.95),.022,1.2)}function _x(e,t){let[n,r]=[1.85,.85];e.at(0,0,-.6,0,()=>{e.box(`stone`,0,0,0,n+.05,.06,r+.05),e.box(t.ground,0,.06,-r/2+.06,n,.5,.12),e.box(t.ground,n/2-.3,.06,0,.6,.5,r),e.box(`dark`,-.3,.061,0,n-.62,.004,r-.1);for(let t of[-.9,-.48,-.06,.32])e.beam(`timber`,[t,.06,r/2-.05],[t,.56,r/2-.05],.06),e.beam(`timber`,[t,.42,r/2-.05],[t+.12,.55,r/2-.05],.034);e.box(t.ground,-n/2+.05,.06,-.1,.1,.5,r-.25);let i={length:n,depth:r,wall:.1,roof:.44,cover:t.cover,walls:t.walls,base:.54,overhang:.1};db(e,i),fx(e,i,t),e.at(n/2-.3,0,r/2,0,()=>{pb(e,.03,.2,.32),yb(e,-.18,.2,.09,.14)}),e.box(`timber`,-.55,.06,.05,.14,.12,.14),e.box(`stone`,-.55,.18,.05,.2,.06,.09,.5),e.box(`planks`,.1,.24,-.2,.4,.03,.18)}),e.at(-.72,0,-.98,0,()=>{e.box(t.ground,0,0,0,.46,1.05,.4),e.box(`ashlar`,0,1.05,0,.5,.035,.44),e.box(t.ground,0,1.08,0,.3,.55,.28),e.box(`ashlar`,0,1.63,0,.35,.05,.33),e.box(`dark`,0,1.681,0,.2,.004,.18)}),hx(e,-.62,.42,.8),hx(e,-.28,.5,.72),e.at(.2,0,.1,.25,()=>gx(e,.17)),e.at(.34,0,.16,.25,()=>gx(e,.17));for(let t=0;t<3;t++)for(let n=0;n<3-t;n++)for(let r=0;r<3-t;r++)n5(e,`dark`,[.7+(n-(2-t)/2)*.1,.05+t*.078,.5+(r-(2-t)/2)*.1],.052,0);for(let t=0;t<4;t++)e.box(`timber`,.35,.03+t%2*.055,.86+(t-1.5)*.06,.62,.05,.055,.95+t*.05);gb(e,1.02,0,.98,.72)}function vx(e,t,n,r){let i={length:t,depth:n,wall:.36,roof:.4,cover:r,timbered:!0,base:.07};e.box(`stone`,0,0,0,t+.05,.075,n+.05),db(e,i),cb(e,i),mb(e,-t*.3,-n*.18,.98),ub(e,t,n,(t,n)=>{n===`front`?(pb(e,-t*.12,.15,.31),fb(e,t*.27,.22,.12,.13,`team`)):n===`right`&&(fb(e,t*.02,.22,.12,.13),fb(e,0,.54,.09,.1,null))})}function yx(e,t,n){e.box(`stone`,0,0,0,t,.36,n);let r=.09,i={length:t+r,depth:n+r,wall:.34,roof:.56,cover:`slate`,timbered:!0,base:.36,overhang:.07};db(e,i),cb(e,i);for(let i=0;i<6;i++){let a=-t/2+t*i/5;e.beam(`timber`,[a,.345,-(n+r)/2],[a,.345,(n+r)/2],.034)}mb(e,t*.28,-n*.2,1.32),ub(e,t,n,(t,n)=>{n===`front`&&pb(e,-t*.2,.16,.29),n===`front`&&fb(e,t*.24,.14,.1,.13),n===`right`&&fb(e,0,.14,.1,.13)}),ub(e,t+r,n+r,(t,n)=>{if(n!==`back`&&n!==`left`){for(let n of[-1,1])fb(e,n*t*.25,.49,.1,.13,`team`);n===`right`&&fb(e,0,.82,.1,.12,null)}})}function bx(e,t){let n={length:1.3,depth:.85,wall:.42,roof:.48,cover:t?.cover??`thatch`,walls:t?.walls??`planks`,base:.06};e.box(`stone`,0,0,0,1.34,.065,.89),db(e,n),t&&(fx(e,n,t),vb(e,1.3,.85,.06,.48)),ub(e,1.3,.85,(n,r)=>{if(t||lb(e,n,.06,.48,3),t&&r===`right`&&yb(e,0,.18,.12,.15),r===`front`){e.quad(`dark`,[[-.17,0,.012],[.17,0,.012],[.17,.4,.012],[-.17,.4,.012]]);for(let t of[-1,1])e.at(t*.17,0,.02,t*-1.1,()=>e.box(`team`,t*.085,.02,0,.17,.37,.018))}}),e.at(.35,0,.62,.3,()=>e.box(`thatch`,0,0,0,.2,.12,.14))}function xx(e,t,n=lx){let[r,i,a]=[1.75,.8,.44];e.at(0,0,-.62,0,()=>{e.box(`stone`,0,0,0,r+.05,.07,i+.05,.85),e.box(n.ground,0,0,0,r,a,i);let o={length:r+.08,depth:i+.08,wall:.3,roof:.42,cover:t,walls:n.walls,timbered:n.timbered,base:a,overhang:.07};db(e,o),fx(e,o,n),n.timbered||e.box(`ashlar`,0,a-.02,0,r+.12,.035,i+.12,1.05),ub(e,r,i,(t,n)=>{if(n===`front`){pb(e,.1,.26,.34);for(let t of[-.62,-.34,.5])fb(e,t,.16,.06,.16,null)}else n===`right`&&fb(e,0,.16,.06,.16,null)}),ub(e,r+.08,i+.08,(t,n)=>{if(n===`front`)for(let t of[-.3,.1,.5])fb(e,t,a+.09,.11,.14,`team`);if(n===`right`)for(let n of[-.2,.2])fb(e,n*t,a+.09,.11,.14,`team`)})}),e.at(-.78,0,-.26,0,()=>{if(e.box(n.ground,0,0,0,.5,1.22,.5),e.box(`stone`,0,1.22,0,.58,.06,.58,.85),!n.timbered)vb(e,.5,.5,0,1.22),hb(e,t,.33,1.3,.5);else for(let t=0;t<4;t++)e.at(0,1.28,0,t*Math.PI/2,()=>{for(let t of[-.24,0,.24])e.box(`stone`,t,0,.25,.12,.12,.07)});ub(e,.5,.5,(t,n)=>{n!==`back`&&n!==`left`&&(fb(e,0,.8,.055,.18,null),e.box(`team`,0,.42,.01,.17,.3,.012))}),gb(e,0,n.timbered?1.24:1.72,0,n.timbered?.62:.4)});let[o,s,c]=[-1.02,1.02,1.05],l=(t,n)=>{for(let r=0;r<=t;r++){let[i,a]=n(r/t);e.box(`bark`,i,0,a,.06,.27+e.random()*.05,.06,.95+e.random()*.2)}};l(18,e=>[s,-.2+e*(c+.2)]),l(13,e=>[o,.05+e*(c-.05)]),l(10,e=>[o+e*.72,c]),l(10,e=>[s-e*.72,c]);for(let t of[-.27,.27])e.box(`timber`,t,0,c,.075,.44,.075);e.at(.72,0,-.02,0,()=>{for(let t of[-.17,.17])e.beam(`timber`,[t,0,0],[t,.26,-.03],.03);e.beam(`timber`,[-.2,.24,-.03],[.2,.24,-.03],.026);for(let t=0;t<4;t++)e.beam(`timber`,[-.13+t*.085,0,.05],[-.13+t*.085,.44,-.05],.014,1.3);for(let t of[-.09,.09])e.box(`team`,t,.05,.055,.12,.15,.016)});for(let t of[-.5,-.08])e.beam(`timber`,[t,0,.5],[t,.36,.5],.045),e.beam(`timber`,[t-.12,.25,.5],[t+.12,.25,.5],.032),e.box(`thatch`,t,.12,.5,.11,.2,.1);e.at(.66,0,.66,-.5,()=>{e.beam(`timber`,[-.12,0,-.06],[0,.4,0],.028),e.beam(`timber`,[.12,0,-.06],[0,.4,0],.028),e.box(`thatch`,0,.1,.03,.26,.26,.07,1.1),e.box(`team`,0,.18,.068,.1,.1,.006)})}function Sx(e,t,n){let[r,i]=[1.95,.72];e.at(0,0,-.6,0,()=>{e.box(`stone`,0,0,0,r+.05,.1,i+.05);let a={length:r,depth:i,wall:.36,roof:.4,cover:t,walls:n?.walls??`planks`,base:.08,overhang:.12};db(e,a),n?fx(e,a,n):cb(e,a),e.at(0,0,.2,-Math.PI/2,()=>{let r={length:.5,depth:.5,wall:.36,roof:.3,cover:t,walls:n?.walls??`planks`,base:.36,overhang:.06};db(e,r),cb(e,r),e.at(.25,0,0,Math.PI/2,()=>{e.quad(`dark`,[[-.1,.52,.012],[.1,.52,.012],[.1,.74,.012],[-.1,.74,.012]]),e.box(`thatch`,0,.52,.02,.17,.08,.05,1.1),e.beam(`timber`,[0,.86,0],[0,.86,.2],.03)})}),ub(e,r,i,(t,i)=>{if(n||lb(e,t,.08,.44,i===`front`?5:2),i===`front`)for(let t=0;t<5;t++){let n=-r/2+r*(t+.5)/5;e.quad(`dark`,[[n-.13,.02,.026],[n+.13,.02,.026],[n+.13,.38,.026],[n-.13,.38,.026]]);for(let t of[-1,1])e.beam(`timber`,[n+t*.14,0,.03],[n+t*.14,.4,.03],.036);e.beam(`timber`,[n-.15,.39,.03],[n+.15,.39,.03],.036),t!==2&&e.box(`team`,n,.03,.045,.25,.17,.02)}})});let[a,o,s]=[-1.08,1.08,1.05],c=(t,n,r)=>{for(let r of[.11,.21])e.beam(`timber`,[t[0],r,t[1]],[n[0],r,n[1]],.022,1.15);for(let i=0;i<=r;i++){let a=i/r;e.box(`timber`,t[0]+(n[0]-t[0])*a,0,t[1]+(n[1]-t[1])*a,.04,.27,.04)}};c([a,-.2],[a,s],4),c([o,-.2],[o,s],4),c([a,s],[-.1,s],3),c([.42,s],[o,s],2),e.at(-.62,0,.62,.15,()=>{e.box(`planks`,0,0,0,.42,.13,.17,.8),e.box(`dark`,0,.131,0,.36,.004,.11)}),e.box(`thatch`,.72,0,.55,.3,.17,.22),e.box(`thatch`,.68,.17,.53,.2,.12,.17,1.08),gb(e,o,0,s,.72)}function Cx(e,t,n=lx){let[r,i,a]=[1.75,.95,.42];e.box(`stone`,0,0,0,r+.5,.05,i+.6),e.box(n.ground,0,.05,-.12,r-.08,a-.05,i-.3);for(let t=0;t<=6;t++){let o=-r/2+.04+(r-.08)*t/6;if(e.beam(n.timbered?`timber`:`ashlar`,[o,.05,i/2-.03],[o,a,i/2-.03],n.timbered?.062:.085),n.timbered)for(let t of[-1,1])Math.abs(o+t*.1)>r/2||e.beam(`timber`,[o,a-.13,i/2-.03],[o+t*.1,a,i/2-.03],.034)}e.at(0,.05,i/2-.27,0,()=>{pb(e,0,.24,.3);for(let t of[-.6,-.33,.33,.6])fb(e,t,.13,.11,.13,null)});let o={length:r,depth:i,wall:.36,roof:.56,cover:t,walls:n.walls,timbered:n.timbered,base:a,overhang:.1};if(db(e,o),fx(e,o,n),!n.timbered&&(e.box(`ashlar`,0,a-.02,0,r+.05,.035,i+.05,1.05),vb(e,r,i,a,a+.36),!n.stepped))for(let r of[-.7,.62])bb(e,r,a+.42,i/2-.16,t,n.walls);ub(e,r,i,(t,n)=>{if(n===`front`)for(let t of[-.62,.62])fb(e,t,a+.12,.13,.16,`team`);if(n===`right`)for(let n of[-.24,.24])fb(e,n*t,a+.12,.13,.16,`team`);n===`right`&&fb(e,0,a+.5,.12,.15,null)}),e.at(0,0,i/2+.02,-Math.PI/2,()=>{let r={length:.5,depth:.62,wall:.4,roof:.42,cover:t,walls:n.walls,timbered:n.timbered,base:a,overhang:.07};db(e,r),cb(e,r)}),e.at(0,0,i/2+.27,0,()=>{n.timbered?fb(e,0,a+.13,.2,.17,null):yb(e,0,a+.12,.2,.2,!1);for(let t of[-.29,.29])e.beam(`timber`,[t,0,-.02],[t,a,-.02],.06);e.box(`team`,-.2,a+.02,.02,.09,.3,.008,1.1),e.box(`team`,.2,a+.02,.02,.09,.3,.008,1.1)}),e.at(-.45,0,0,0,()=>{e.box(n.timbered?`planks`:n.walls,0,1,0,.32,.5,.32,n.timbered?.8:1);for(let[t,n]of[[-1,-1],[1,-1],[1,1],[-1,1]])e.beam(`timber`,[t*.15,1.5,n*.15],[t*.15,1.72,n*.15],.036);e.box(`timber`,0,1.56,0,.09,.1,.09,1.6),hb(e,t===`thatch`?`shingle`:t,.23,1.72,.42),gb(e,0,2.08,0,.32)}),mb(e,.6,-.2,1.55)}function wx(e,t,n,r,i){for(let a=0;a<i;a++){let o=-t/2+t*(a+.5)/i;e.box(`stone`,o,n,r,t/i*.58,.13,.075),e.box(`stone`,o,n+.13,r,t/i*.64,.022,.1,1.1)}}var Tx=.86,Ex=.34;function e5(e,t){e.box(`stone`,0,0,0,.86,.16,.86,.9),e.box(`stone`,0,0,0,.76,1.45,.76),e.box(`planks`,0,1.45,0,.98,.3,.98,.85);for(let t=0;t<4;t++)e.at(0,0,0,t*Math.PI/2,()=>{for(let t of[-.3,0,.3])e.beam(`timber`,[t,1.24,.38],[t,1.45,.48],.045);for(let t of[-.24,0,.24])e.box(`dark`,t,1.56,.491,.09,.09,.004);for(let t of[1.46,1.74])e.beam(`timber`,[-.49,t,.49],[.49,t,.49],.035);e.beam(`timber`,[.49,1.45,.49],[.49,1.86,.49],.045),e.box(`dark`,0,.75,.381,.035,.2,.004),e.box(`team`,0,1.02,.386,.13,.24,.01,1.1)});hb(e,t,.6,1.86,.6),gb(e,0,2.42,0,.34)}function t5(e){for(let t of[1,-1])e.at(0,0,0,t===1?0:Math.PI,()=>{e.quad(`shingle`,[[-.23,.4,.17],[.23,.4,.17],[.23,.54,0],[-.23,.54,0]]),e.quad(`shingle`,[[.23,.395,.17],[-.23,.395,.17],[-.23,.535,0],[.23,.535,0]],{shade:.4})})}function n5(e,t,[n,r,i],a,o){let s=new du(a,o).getAttribute(`position`),c=e=>[n+s.getX(e),r+s.getY(e),i+s.getZ(e)];for(let n=0;n<s.count;n+=3)e.triangle(t,[c(n),c(n+1),c(n+2)],1+(e.random()-.5)*.12)}function r5(e,t,n,r){for(let i=0;i<26;i++){let a=.95-i/26*1.2,o=Math.sqrt(1-a*a),s=i*2.39996;n5(e,`berry`,[Math.cos(s)*o*n,t+a*r,Math.sin(s)*o*n],.026,0)}}function i5(e,t,n,r=1,i=0){for(let a=0;a<t;a++){let t=(.1+e.random()*.16)*r;e.at((e.random()-.5)*.55,i-t*.25,(e.random()-.5)*.45,e.random()*3,()=>{let r=new du(t,1).getAttribute(`position`),i=Array.from({length:r.count},(e,t)=>{let n=new U().fromBufferAttribute(r,t);return n.multiplyScalar(.85+.25*Math.abs(Math.sin(n.x*91+n.y*57+n.z*33+a))).setY(n.y*.8)});for(let t=0;t<i.length;t+=3)e.triangle(n,i.slice(t,t+3).map(e=>e.toArray()),1.15)})}}function a5(e,t,[n,r],i){let a=new U(0,t,0),o=Array.from({length:i},(a,o)=>{let s=o*2*Math.PI/Math.max(1,i-1)+e.random(),c=o===0?0:.5;return new U(Math.cos(s)*n*c,t+(o===0?r*.45:(e.random()-.4)*r*.8),Math.sin(s)*n*c)});for(let i of o){let o=n*(.62+e.random()*.16);for(let s=0;s<15;s++){let c=1-2*(s+.5)/15,l=s*2.39996+e.random()*.5,u=Math.sqrt(1-c*c),d=new U(Math.cos(l)*u,c,Math.sin(l)*u),f=i.clone().addScaledVector(d,o*.55),p=d.clone().add(new U((e.random()-.5)*.9,.35,(e.random()-.5)*.9)).normalize(),m=new U(0,1,0).cross(p).normalize().applyAxisAngle(p,e.random()*6),h=p.clone().cross(m),g=o*.62,_=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>f.clone().addScaledVector(m,e*g).addScaledVector(h,t*g)),v=[0,1,2,0,2,3],y=[0,0,1,0,1,1,0,1],b=e=>e.clone().sub(a).divide(new U(n,r,n)).add(new U(0,.35,0)).normalize(),x=e=>.62+.55*bn.clamp((e.y-t+r)/(2*r),0,1);e.push(`leaves`,v.map(e=>_[e]),v.map(e=>b(_[e])),v.flatMap(e=>y.slice(e*2,e*2+2)),v.map(e=>x(_[e])))}}}function o5(e,t,n,r){let i=(t,n,r,i)=>{let a=(e,t,n)=>{let r=n*2*Math.PI/7;return[e.clone().add(new U(Math.sin(r)*t,0,Math.cos(r)*t)),new U(Math.sin(r),0,Math.cos(r))]};for(let o=0;o<7;o++){let s=[a(t,r,o),a(t,r,o+1),a(n,i,o+1),a(n,i,o)],c=[0,1,2,0,2,3],l=[o/7,0,(o+1)/7,0,(o+1)/7,1,o/7,1];e.push(`bark`,c.map(e=>s[e][0]),c.map(e=>s[e][1]),c.flatMap(e=>l.slice(e*2,e*2+2)),1.2)}},a=new U((e.random()-.5)*.08,t,(e.random()-.5)*.08);i(new U(0,-.02,0),new U(0,.08,0),.1,.066),i(new U(0,.08,0),a,.066,.042);for(let t=0;t<4;t++){let r=t*1.6+e.random();i(a,a.clone().add(new U(Math.cos(r)*n[0]*.5,n[1]*.6,Math.sin(r)*n[0]*.5)),.036,.012)}a5(e,t+n[1]*.62,n,r)}var s5=new Map,c5={earth:{colour:7230006,file:`dirt.jpg`,tint:[.72,.58,.46]},crop:{colour:0xd9b44a,file:`thatch.jpg`,tint:[1.5,1.25,.62]},green:{colour:5209395},berry:{colour:0xb3202c},bronze:{colour:0xb98a45}},l5={stone:0x9aa3ae,planks:0x9c6b3f,timber:7030054};async function u5(e){if(e===`dark`)return new ed({color:1314828,vertexColors:!0});let t=c5[e];if(t){if(!t.file||!eb())return new ed({color:t.colour,vertexColors:!0});let e=new ed({map:await nb(t.file),vertexColors:!0});return e.color.setRGB(...t.tint),e}if(!eb()){let t=new ed({color:l5[e]??0x9a9a9a,vertexColors:!0});return e===`team`&&(t.userData.playerColour=`solid`),t}let n=new ed({map:await nb(e===`leaves`?`leaves.png`:`${{team:`planks`,ore:`stone`}[e]??e}.jpg`),vertexColors:!0});return e===`ore`&&n.color.setRGB(3.4,2.1,.35),e===`team`&&(n.userData.playerColour=`solid`),e===`leaves`&&Object.assign(n,{alphaTest:.4,side:2}),n}async function d5(e){let t=cx[e];if(!t)throw Error(`Eigenes Modell ${e} fehlt`);let n=new ob([...e].reduce((e,t)=>e*31+t.charCodeAt(0),7));t(n);let r=new Map;return await Promise.all([...n.buffers.keys()].map(async e=>{s5.has(e)||s5.set(e,u5(e)),r.set(e,await s5.get(e))})),n.build(e=>r.get(e))}var f5={england:new q(0xc42a1c),france:new q(2379976)},p5=new Map;function m5(e){let t=p5.get(e);return t||(t=e.startsWith(`own:`)?d5(e.slice(4)):tb(e).then(e=>e.scene),p5.set(e,t)),t}async function h5(e,t){let[n]=await Promise.all([x5(e,t),g5(e,t),...t2.map(n=>_5(e,t,n))]);return n}async function g5(e,t){let[n,r]=await Promise.all([nb(t.terrain.grass),nb(t.terrain.dry)]);n.repeat.setScalar(12.8);let i=new ed({map:n}),a=Object.values(e2).map(e=>new H(e.x,e.z));i.onBeforeCompile=e=>{e.uniforms.uDry={value:r},e.uniforms.uVillages={value:a},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vGround;
varying float vSteep;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vGround = (modelMatrix * vec4(position, 1.0)).xz;
vSteep = 1.0 - normal.y;`),e.fragmentShader=e.fragmentShader.replace(`vSight.z > 0.03`,`false`).replace(`#include <common>`,`#include <common>
        varying vec2 vGround;
        varying float vSteep;
        uniform sampler2D uDry;
        uniform vec2 uVillages[${a.length}];
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y);
        }`).replace(`#include <map_fragment>`,`#include <map_fragment>
        // worn grass in patches and around the villages, which also hides the tiling
        float patches = noise(vGround * 0.35) * 0.6 + noise(vGround * 1.1) * 0.4;
        float worn = smoothstep(0.55, 0.85, patches);
        for (int i = 0; i < ${a.length}; i++) {
          float d = distance(vGround, uVillages[i]) + (patches - 0.5) * 4.0;
          worn = max(worn, 0.85 * (1.0 - smoothstep(2.5, 6.5, d)));
        }
        // bare earth shows on slopes
        worn = max(worn, 0.6 * smoothstep(0.08, 0.2, vSteep + (patches - 0.5) * 0.3));
        vec3 dryColour = texture2D(uDry, vMapUv * 1.3).rgb;
        diffuseColor.rgb = mix(diffuseColor.rgb, dryColour, worn);
        diffuseColor.rgb *= 0.85 + 0.3 * noise(vGround * 0.12);`)};let o=new rc(i4(64),i);o.receiveShadow=!0,e.add(o)}async function _5(e,t,n){let r=t.buildings[n],i=async(t,r,i,a,o=0)=>{let s=await v5(t,r,n);s.position.set(i,b2(i,a),a),s.rotation.y=o*Math.PI/2,e.add(s)},a=o2(n).flatMap(({name:e,type:t,x:n,z:a,turns:o})=>{let s=r[e];return s&&!t?[i(s.files[0],s.scale,n,a,o)]:[]});await Promise.all(a)}async function v5(e,t,n){let r=(await m5(e)).clone(!0);r.traverse(e=>{let t=e;t.isMesh&&(t.material=function(e,t){let n=`${e}|${t.uuid}`,r=y5.get(n);return r||(y5.set(n,r=rb(t,f5[e])),b5.set(r,t)),r}(n,t.material),t.castShadow=t.receiveShadow=!0)});let i=new _i;return i.add(r),i.scale.setScalar(t),i}var y5=new Map,b5=new Map;async function x5(e,t){let n=new Map,r=h2(f2(t)),i=new gi;await Promise.all([...r].map(async([r,a])=>{let o=t.scenery[r];if(!o)return;let s=await m5(o.file);s.updateMatrixWorld(!0),s.traverse(t=>{let s=t;if(!s.isMesh)return;let c=new nl(s.geometry,rb(s.material,new q),a.length);a.forEach((e,t)=>{i.position.set(e.x,b2(e.x,e.z),e.z),i.rotation.y=e.turn,i.scale.setScalar(o.scale*e.size),i.updateMatrix(),c.setMatrixAt(t,i.matrix.multiply(s.matrixWorld))}),c.castShadow=c.receiveShadow=!0,c.name=r,n.set(r,[...n.get(r)??[],c]),e.add(c)})}));let a=new K().makeScale(0,0,0);return{hide(e){let[t,r]=e.split(`:`);for(let e of n.get(t)??[])e.setMatrixAt(Number(r),a),e.instanceMatrix.needsUpdate=!0},pick(e){let t=e.intersectObjects([...n.values()].flat(),!1)[0];return t?`${t.object.name}:${t.instanceId}`:null}}}var S5=new ed({color:0xa27a48,vertexColors:!0}),C5=new ed({color:9140830,vertexColors:!0}),w5=new ed({color:0xf2e6b0,vertexColors:!0}),T5=.72,E5=7332698,e7=0xf0402c,t7=e=>{let t=[];return e.traverse(e=>{e.isMesh&&t.push(e)}),t},n7=class e{scene;templates;views=new Map;ghost=new _i;ghostModel=new ed({transparent:!0,opacity:.55,depthWrite:!1});ghostGround=new rc(new fu(1,1).rotateX(-Math.PI/2),new fs({transparent:!0,opacity:.4,depthWrite:!1}));outline=new Sl(new Co().setFromPoints([[-1,-1],[1,-1],[1,1],[-1,1]].map(([e,t])=>new U(e,0,t))),new ll({color:0xd8ff9a}));rally=new _i;falling=[];renewed=[];age={england:1,france:1};ghostKey=``;line=new nl(new su(.98,.7,.98).translate(0,.35,0),new fs({transparent:!0,opacity:.45,depthWrite:!1}),80);wallsKnown=``;constructor(e,t){this.scene=e,this.templates=t,this.ghostGround.position.y=.03,this.outline.position.y=.04;let n=new ob(1);gb(n,0,0,0,.7),this.rally.add(n.build(e=>e===`team`?w5:S5)),this.line.count=0,this.line.frustumCulled=!1,e.add(this.line),this.ghost.visible=this.outline.visible=this.rally.visible=!1,e.add(this.ghost,this.outline,this.rally)}static async create(t,n){let r=new Map;return await Promise.all(t2.flatMap(e=>Object.keys(wv[e]).map(async t=>{let i=n.buildings[e]?.[t];if(i){if(t===`wall`){for(let[t,n]of[[`straight`,`${e}|wall`],[`connector`,`${e}|wall|post`]]){let a=new _i,o=await v5(i.files.find(e=>e.includes(t)),i.scale,e);o.rotation.y=(i.turns??0)*Math.PI/2,a.add(o),r.set(n,[a])}r.set(`${e}|gate|door`,[await v5(`own:portcullis`,1,e)])}else for(let[n,a]of[[`${e}|${t}`,i.files],[`${e}|${t}|later`,i.later]])a&&r.set(n,await Promise.all(a.map(t=>v5(t,i.scale,e))))}}))),new e(t,r)}available(e){return Object.keys(wv[e]).filter(t=>this.templates.has(`${e}|${t}`))}drawn(){return[...this.views.values()].map(e=>e.building)}remembered(){return[...this.views.values()].filter(e=>!e.seen).map(e=>e.building)}remember(e,t){Object.assign(this.age,t.age);for(let n of e)this.add(t.buildings.get(n.id)??n).seen=!1}sync(e,t,n){Object.assign(this.age,e.age);for(let[r,i]of this.views){let a=i.seen;i.seen=t(i.building),!i.seen&&!n(i.building)?(this.views.delete(r),this.scene.remove(i.group)):!e.buildings.has(r)&&i.seen&&(this.endSite(i),this.views.delete(r),a&&ex(i.building)<=0?this.falling.push({view:i,seconds:0}):this.scene.remove(i.group))}for(let n of e.buildings.values())!this.views.has(n.id)&&t(n)&&this.add(n);this.joinWalls();for(let n of e.buildings.values()){if(!t(n))continue;let r=this.views.get(n.id);r.age!==e.age[n.owner]&&this.renew(r);let i=n.done?5:ib(n.work,n.needed);i!==r.stage&&(r.stage=i,i===5?this.endSite(r):this.showSite(r))}}joinWalls(){let e=this.drawn().filter(e=>e.type===`wall`||e.type===`gate`||e.type===`tower`),t=e.map(e=>e.id).join();if(t!==this.wallsKnown){this.wallsKnown=t;for(let t of t2){let n=e.filter(e=>e.owner===t),r=sx(n);for(let e of n){let n=this.views.get(e.id);if(e.type!==`wall`)continue;let i=r(e);n.joined!==i.join()&&(n.joined=i.join(),this.replaceModel(n,this.wallModel(t,i)))}}}}wallModel(e,[t,n,r,i]){let a=new _i,[o]=this.templates.get(`${e}|wall`),s=t&&r&&!n&&!i,c=n&&i&&!t&&!r;if(s||c){let e=o.clone(!0);return e.rotation.y=c?Math.PI/2:0,a.add(e),a}return a.add(this.templates.get(`${e}|wall|post`)[0].clone(!0)),[r,n,t,i].forEach((e,t)=>{if(!e)return;let n=new _i,r=o.clone(!0);r.scale.z=.5,r.position.z=.25,n.rotation.y=t*Math.PI/2,n.add(r),a.add(n)}),a}moveGates(e,t){for(let{building:n,door:r,seen:i}of this.views.values()){if(!r||!i)continue;r.visible=n.done;let a=e(n)?.12:1;r.scale.y+=Math.max(-t*2.5,Math.min(t*2.5,a-r.scale.y)),r.position.y=T5*(1-r.scale.y)}}showDamage(e,t,n,r){for(let r of this.views.values()){if(!r.seen)continue;let{building:i,bounds:a,base:o}=r,s=ex(i)/(Ty(i.owner,i.type)*(.1+.9*i.work/i.needed)),[c,l]=[i.x/X,i.z/X];(i.id===t||i.damage>0)&&e.bar(c,o+a.max.y+.25,l,i.type===`wall`||i.type===`tower`?.8:1.3,s);let u=i.type===`wall`||i.type===`gate`?0:s<.25?3:s<.5?2:+(s<.7);u&&(r.hearths??=r7(r));for(let t=0;t<u;t++){let a=r.hearths[t];a&&e.fire(a.x,a.y-.04,a.z,.75+t*.12,n,i.id+t)}}for(let t=this.renewed.length-1;t>=0;t--){let{view:{building:n,bounds:i,base:a},seconds:o}=this.renewed[t],s=o/1.6;for(let t=0;t<12;t++){let r=t*2.4,o=.7+.5*s;e.puff((n.x+Math.cos(r)*o*n.halfX)/X,a+i.max.y*(.1+.55*(t%4/3))*(.6+s),(n.z+Math.sin(r)*o*n.halfZ)/X,3.4*(1-s)**.6,0xc9b99a)}(this.renewed[t].seconds+=r)>=1.6&&this.renewed.splice(t,1)}for(let t of[...this.falling]){let{view:{group:n,bounds:i,base:a,building:o}}=t;t.seconds+=r;let s=t.seconds/1.8;n.position.y=a-i.max.y*s*s,n.rotation.z=.12*s;for(let t=0;t<14;t++){let r=t*2.4,i=(.6+.5*s)*(o.halfX/X);e.puff(n.position.x+Math.cos(r)*i,a+.15+t%3*.2*s,n.position.z+Math.sin(r)*i,2.6*Math.sin(Math.PI*Math.min(1,s*.95+.05)),0xa8957a)}s<1||(this.scene.remove(n),this.falling.splice(this.falling.indexOf(t),1))}}showGhost(e,t,n,r,i,a){let o=this.nextVariant(e,t),s=`${e}|${t}|${o}|${this.age[e]}`;if(s!==this.ghostKey){this.ghostKey=s;let n=this.template(e,t,o).clone(!0);for(let e of t7(n))e.material=this.ghostModel,e.castShadow=e.receiveShadow=!1;this.ghost.clear(),this.ghost.add(n,this.ghostGround);let[r,i]=wv[e][t].size;this.ghostGround.scale.set(r,1,i)}this.ghostModel.color.set(a?E5:e7),this.ghostGround.material.color.set(a?E5:e7);let[c,l]=wv[e][t].size,[u,d]=i%2?[l/2,c/2]:[c/2,l/2],f=S2(n/X,r/X,u,d);this.ghost.position.set(n/X,f,r/X),this.ghostGround.position.y=.03+C2(n/X,r/X,u,d)-f,this.ghost.rotation.y=i*Math.PI/2,this.ghost.visible=!0}showLine(e){this.line.count=Math.min(80,e.length),e.slice(0,80).forEach(({x:e,z:t,allowed:n},r)=>{this.line.setMatrixAt(r,new K().makeTranslation(e/X,S2(e/X,t/X,.5,.5),t/X)),this.line.setColorAt(r,new q(n?E5:e7))}),this.line.instanceMatrix.needsUpdate=!0,this.line.instanceColor&&(this.line.instanceColor.needsUpdate=!0)}hideGhost(){this.ghost.visible=!1}select(e){if(this.outline.visible=e!==void 0,this.rally.visible=!!e?.rally,e?.rally&&this.rally.position.set(e.rally.x/X,b2(e.rally.x/X,e.rally.z/X),e.rally.z/X),!e)return;let t=[e.x/X,e.z/X,e.halfX/X,e.halfZ/X];this.outline.position.set(t[0],C2(...t)+.04,t[1]),this.outline.scale.set(e.halfX/X,1,e.halfZ/X)}pick(e,t){let n=e.intersectObjects([...this.views.values()].map(e=>e.group),!0)[0];for(let e=n?.object??null;e;e=e.parent)if(typeof e.userData.building==`number`)return e.userData.building;return t?[...this.views.values()].find(({building:e})=>Math.abs(t.x*1e4-e.x)<e.halfX&&Math.abs(t.z*1e4-e.z)<e.halfZ)?.building.id??null:null}examples(){return new Map([...this.templates].filter(([e])=>!e.endsWith(`|post`)&&!e.endsWith(`|door`)).map(([e,t])=>[e,t[0]]))}template(e,t,n){let r=(this.age[e]>1?this.templates.get(`${e}|${t}|later`):void 0)??this.templates.get(`${e}|${t}`);return r[n%r.length]}nextVariant(e,t){return[...this.views.values()].filter(n=>n.building.owner===e&&n.building.type===t).length}add(e){let{owner:t,type:n,turns:r}=e,i=this.nextVariant(t,n),a=this.template(t,n,i).clone(!0),o=new _i,s=new pa().setFromObject(a);o.add(a);let c=S2(e.x/X,e.z/X,e.halfX/X,e.halfZ/X);o.position.set(e.x/X,c,e.z/X),o.rotation.y=r*Math.PI/2,o.userData.building=e.id,this.scene.add(o);let l={building:e,age:this.age[t],variant:i,group:o,model:a,bounds:s,base:c,stage:e.done?5:-1,hearths:null,joined:``,door:null,site:null,seen:!0};return n===`gate`&&(l.door=this.templates.get(`${t}|gate|door`)[0].clone(!0),l.door.visible=!1,o.add(l.door)),this.views.set(e.id,l),l}renew(e){let{building:{owner:t,type:n}}=e;e.age=this.age[t],this.templates.has(`${t}|${n}|later`)&&(this.replaceModel(e,this.template(t,n,e.variant).clone(!0)),this.renewed.push({view:e,seconds:0}))}replaceModel(e,t){this.endSite(e),e.group.remove(e.model),e.model=t,e.bounds=new pa().setFromObject(t),e.hearths=null,e.stage=e.building.done?5:-1,e.group.add(t)}showSite(e){if(!e.site){let t=new is(new U(0,-1,0),0),n=new Map;for(let r of t7(e.model)){let i=r.material;n.set(r,i);let a=rb(b5.get(i),f5[e.building.owner]);Object.assign(a,{clippingPlanes:[t],clipShadows:!0,side:2}),a.color.multiplyScalar(.8),r.material=a}e.site={clip:t,frame:new _i,finished:n},e.group.add(e.site.frame)}let{site:t,bounds:n,stage:r}=e,i=n.max.y*(r/5);t.clip.constant=e.base+i,e.model.visible=r>0,this.clearFrame(t.frame),t.frame.add(...i7(n,i,r))}endSite(e){if(e.site){for(let[t,n]of e.site.finished)t.material.dispose(),t.material=n;this.clearFrame(e.site.frame),e.group.remove(e.site.frame),e.model.visible=!0,e.site=null}}clearFrame(e){for(let t of t7(e))t.geometry.dispose();e.clear()}};function r7({group:e,bounds:t,base:n,building:r}){let i=new nm,a=[];for(let o=-3;o<=3;o++)for(let s=-3;s<=3;s++){let c=new U((r.x+o/4*r.halfX)/X,n+t.max.y+1,(r.z+s/4*r.halfZ)/X);i.set(c,new U(0,-1,0));let l=i.intersectObject(e,!0)[0];l&&a.push(l.point)}a.sort((e,t)=>t.y-e.y);let o=[];for(let e of a)o.length<3&&o.every(t=>t.distanceTo(e)>.55)&&o.push(e);return o}function i7(e,t,n){let{min:r,max:i}=e,[a,o]=[(r.x+i.x)/2,(r.z+i.z)/2],[s,c]=[i.x-r.x,i.z-r.z],l=new ob(3);l.box(`stone`,a,0,o,s+.12,.05,c+.12,1.3);let u=new ob(5),d=Math.max(.3,Math.min(i.y,t+.28)),[f,p,m,h]=[r.x-.12,i.x+.12,r.z-.12,i.z+.12],g=Math.max(1,Math.round(s/.7)),_=Math.max(1,Math.round(c/.7));for(let e=0;e<=g;e++)for(let t of[m,h])u.box(`timber`,f+(p-f)*e/g,0,t,.035,d,.035);for(let e=1;e<_;e++)for(let t of[f,p])u.box(`timber`,t,0,m+(h-m)*e/_,.035,d,.035);if(n===0){for(let e of[m,h])u.box(`timber`,a,.2,e,p-f,.025,.02);for(let e of[f,p])u.box(`timber`,e,.2,o,.02,.025,h-m);for(let e=0;e<4;e++)u.box(`timber`,a,.05,o+(e-1.5)*.09,s*.5,.06,.06,.85+e*.08)}for(let e=.36;e<d;e+=.36){for(let t of[m,h])u.box(`planks`,a,e,t,p-f+.08,.025,.1);for(let t of[f,p])u.box(`planks`,t,e,o,.1,.025,h-m+.08)}let v=[l.build(()=>C5),u.build(()=>S5)];for(let e of v)for(let t of t7(e))t.castShadow=t.receiveShadow=!0;return v}var a7=600,o7=0xe9e6df,s7=new gi,c7=new q;function l7(e,t,n=0){let r=new nl(e,t,a7);return r.setColorAt(0,c7.set(0xffffff)),r.frustumCulled=!1,r.renderOrder=n,r.count=0,r}var u7=class{camera;arrows=l7(new su(.014,.014,.3),new ed({color:4863008}));flames=l7(new lu(.075,.34,7).translate(0,.17,0),new fs({transparent:!0,opacity:.85,depthWrite:!1}),1);puffs=l7(new du(.16,1),new ed({transparent:!0,opacity:.32,depthWrite:!1}),2);bars=l7(new fu(1,1),new fs({depthTest:!1,depthWrite:!1,transparent:!0}),10);balls=l7(new du(.05,1),new ed({color:2302239}));flashes=l7(new du(.1,1),new fs({transparent:!0,opacity:.9,depthWrite:!1}),3);clouds=[];all=[this.balls,this.flashes,this.arrows,this.flames,this.puffs,this.bars];constructor(e,t){this.camera=t,e.add(...this.all)}begin(e=0){for(let e of this.all)e.count=0;for(let t=this.clouds.length-1;t>=0;t--){let n=this.clouds[t];n.age+=e;let r=n.age/n.life;if(r>=1){this.clouds.splice(t,1);continue}if(r<0)continue;let i=1-(1-r)**3;this.puff(n.x+n.dx*i,n.y+r*r*.5,n.z+n.dz*i,n.size*(.5+i)*(1-r**3),n.tint),n.age<.09&&n.tint===o7&&(s7.position.set(n.x,n.y,n.z),s7.scale.setScalar(n.size*.9),this.put(this.flashes,0xffd75e))}}end(){for(let e of this.all)e.visible=e.count>0,e.instanceMatrix.needsUpdate=e.instanceColor.needsUpdate=!0}arrow(e,t,n){let r=e.distanceTo(t)*.13,i=(n,i)=>(i.lerpVectors(e,t,n),i.y+=r*4*n*(1-n),i);i(n,s7.position),s7.lookAt(i(n+.02,new U)),s7.scale.setScalar(1),this.put(this.arrows,0xffffff)}ball(e,t,n){s7.position.lerpVectors(e,t,n),s7.position.y+=e.distanceTo(t)*.2*n*(1-n),s7.scale.setScalar(1),this.put(this.balls,0xffffff)}shoot(e,t,n,r,i){let[a,o]=[Math.sin(r),Math.cos(r)];for(let r=0;r<5;r++){let s=i*(.25+r*.22),c=(r*7%5-2)*.09*i;this.clouds.push({x:e,y:t,z:n,dx:a*s+o*c,dz:o*s-a*c,size:i*(1.15-r*.12),age:-.01*r,life:.9+i*.5+r*.12,tint:o7})}}strike(e,t,n){for(let r=0;r<6;r++)this.clouds.push({x:e,y:t,z:n,dx:Math.cos(r*1.05)*.45,dz:Math.sin(r*1.05)*.45,size:1.1,age:0,life:.8+r*.06,tint:0xa8957a})}bar(e,t,n,r,i){let a=Math.max(0,Math.min(1,i)),o=(r,i,a,o)=>{s7.quaternion.copy(this.camera.quaternion),s7.position.set(a,0,0).applyQuaternion(s7.quaternion).add({x:e,y:t,z:n}),s7.scale.set(r,i,1),this.put(this.bars,o)};o(r+.03,.085,0,1315084),a>0&&o(r*a,.055,-r*(1-a)/2,a>.6?6474052:a>.3?0xe8b32e:0xdb3a26)}fire(e,t,n,r,i,a){for(let o=0;o<5;o++){let s=.75+.35*Math.sin(i*(9+o*2.3)+a*7+o*2);s7.rotation.set(.15*Math.sin(i*5+o+a),o,0),s7.position.set(e+(o-2)*.07*r,t,n+((o*7+a)%3-1)*.07*r),s7.scale.set(r,r*s*(1.35-Math.abs(o-2)*.3),r),this.put(this.flames,o%2?0xffc84a:0xf2701d)}for(let o=0;o<4;o++){let s=(i*.35+o/4+a*.37)%1;this.puff(e+s*.35,t+.3+s*1.4,n-s*.2,r*(.6+s*1.6)*(1-s**4),3881012)}}puff(e,t,n,r,i){s7.position.set(e,t,n),s7.rotation.set(r,r*2,0),s7.scale.setScalar(Math.max(.001,r)),this.put(this.puffs,i)}put(e,t){e.count>=a7||(s7.updateMatrix(),e.setMatrixAt(e.count,s7.matrix),e.setColorAt(e.count,c7.set(t)),e.count++)}},d7=.35,f7=128,p7=new q(4870228),m7=256,h7=new _c(new Uint8Array(f7*f7*2).fill(255),f7,f7,k);h7.magFilter=h7.minFilter=s,h7.needsUpdate=!0,h7.clone=()=>h7;var g7=function(){let e=vv(11),n=new Float32Array(m7*m7),r=e=>e*e*(3-2*e);for(let t=4,i=.5;t<=64;t*=2,i/=2){let a=Array.from({length:t*t},e),o=(e,n)=>a[n%t*t+e%t];for(let e=0;e<m7;e++)for(let a=0;a<m7;a++){let[s,c]=[a*t/m7,e*t/m7],[l,u]=[Math.floor(s),Math.floor(c)],[d,f]=[r(s-l),r(c-u)];n[e*m7+a]+=i*((o(l,u)*(1-d)+o(l+1,u)*d)*(1-f)+(o(l,u+1)*(1-d)+o(l+1,u+1)*d)*f)}}let i=new _c(Uint8Array.from(n,e=>e*255),m7,m7,O);return i.wrapS=i.wrapT=t,i.magFilter=s,i.minFilter=l,i.generateMipmaps=!0,i.needsUpdate=!0,i}();g7.clone=()=>g7;var _7=new U;_7.clone=()=>_7;var{lambert:v7}=bm;Object.assign(v7.uniforms,{uSight:{value:h7},uCloud:{value:g7},uDrift:{value:_7}}),v7.vertexShader=v7.vertexShader.replace(`#include <fog_pars_vertex>`,`#include <fog_pars_vertex>
varying vec3 vSight;`).replace(`#include <fog_vertex>`,`#include <fog_vertex>
    vec4 sightPlace = vec4(transformed, 1.0);
    #ifdef USE_INSTANCING
      sightPlace = instanceMatrix * sightPlace;
    #endif
    sightPlace = modelMatrix * sightPlace;
    vSight = vec3(sightPlace.xz / ${64 .toFixed(1)} + 0.5, sightPlace.y);`),v7.fragmentShader=v7.fragmentShader.replace(`#include <fog_pars_fragment>`,`#include <fog_pars_fragment>
    varying vec3 vSight;
    uniform sampler2D uSight, uCloud;
    uniform vec3 uDrift;`).replace(`#include <fog_fragment>`,`#include <fog_fragment>
    if (uDrift.z > 0.5) {
      vec2 place = (vSight.xy - 0.5) * ${64 .toFixed(1)};
      float big = texture2D(uCloud, place * 0.028 + uDrift.xy).r;
      float small = texture2D(uCloud, place * 0.075 - uDrift.yx * 1.7).r;
      // ragged edges: look a little beside the place
      vec2 sight = texture2D(uSight, vSight.xy + (vec2(big, small) - 0.48) * ${(5/64).toFixed(4)}).rg;
      vec2 inside = smoothstep(0.5, 0.47, abs(vSight.xy - 0.5));
      sight *= inside.x * inside.y;
      // no shapes in front of the clouds
      if (sight.r < 0.3 && vSight.z > 0.03) discard;
      float billow = smoothstep(0.28, 0.68, big * 0.62 + small * 0.38);
      vec3 cloud = mix(vec3(0.17, 0.19, 0.21), vec3(0.62, 0.65, 0.67), billow);
      float grey = dot(gl_FragColor.rgb, vec3(0.3, 0.59, 0.11));
      vec3 remembered = mix(mix(vec3(grey), gl_FragColor.rgb, 0.5) * 0.55, cloud, 0.12 + 0.3 * billow);
      vec3 clear = mix(remembered, gl_FragColor.rgb, smoothstep(0.05, 0.95, sight.g));
      gl_FragColor.rgb = mix(cloud, clear, smoothstep(0.1, 0.9, sight.r));
    }`);function y7(e,t){for(let n=0;n<f7;n++){let[r,i]=[Math.max(0,n-1)*f7,Math.min(f7-1,n+1)*f7];for(let a=0;a<f7;a++){let[o,s]=[Math.max(0,a-1),Math.min(f7-1,a+1)],c=n*f7;t[c+a]=(e[c+a]*2+e[c+o]+e[c+s]+e[r+a]+e[i+a])*255/6}}}var b7=class{goal=[new Float32Array(f7*f7).fill(255),new Float32Array(f7*f7).fill(255)];now=[new Float32Array(f7*f7).fill(255),new Float32Array(f7*f7).fill(255)];version=-1;started=!1;beyond=new rc(new fu(256,256).rotateX(-Math.PI/2),new ed);constructor(e){this.beyond.position.y=-.02,e.add(this.beyond)}update(e,t){this.beyond.visible=e!==null,_7.set(_7.x+t*.0035,_7.y+t*.0022,+!!e);let n=e?.version??-1;if(n!==this.version){if(this.version=n,e)y7(e.known,this.goal[0]),y7(e.seen,this.goal[1]);else for(let e of this.goal)e.fill(255)}let r=this.started?255*t/d7:255;this.started||=n>0;let i=h7.image.data;this.now.forEach((e,t)=>{let n=this.goal[t];for(let a=0;a<e.length;a++){let o=n[a]-e[a];e[a]+=Math.max(-r,Math.min(r,o)),i[a*2+t]=e[a]}}),h7.needsUpdate=!0}},x7=class{saved=new Map;last={key:-1,time:-1/0};save(e,t){this.saved.set(e,[...t])}add(e,t){this.saved.set(e,[...new Set([...this.saved.get(e)??[],...t])])}get(e,t){return(this.saved.get(e)??[]).filter(t)}entries(){return[...this.saved]}pressed(e,t){let n=e===this.last.key&&t-this.last.time<400;return this.last={key:e,time:n?-1/0:t},n}};function S7(e,t){return e.find(e=>t!==null&&e>t)??e[0]}var C7=[.25,.5,1,2,4,8],w7={england:`England`,france:`Frankreich`},T7={house:`Haus`,settlement:`Siedlung`,barracks:`Kaserne`,stable:`Stall`,siege_workshop:`Giesserei`,temple:`Tempel`,town_center:`Stadtzentrum`,farm:`Feld`,wall:`Mauer`,gate:`Tor`,tower:`Turm`},E7={wall:` Ziehen: ganze Mauer auf einmal.`,gate:` Lässt nur die eigenen Einheiten durch, auch nachträglich in eine Mauer.`,tower:` Schiesst selbständig auf Feinde.`},e9={citizen:[`Bürger`,`Bürger`],infantry:[`Schwertkämpfer`,`Schwertkämpfer`],archer:[`Bogenschütze`,`Bogenschützen`],cavalry:[`Ritter`,`Ritter`],gunner:[`Arkebusier`,`Arkebusiere`],cavalier:[`Schwerer Reiter`,`Schwere Reiter`],cannon:[`Kanone`,`Kanonen`]},t9={gunpowder:`Schiesspulver`},n9={1:`Mittelalter`,2:`Schiesspulver-Zeitalter`},r9={food:{name:`Nahrung`,icon:`<path d="M10 19V8" stroke="#b98a2f" stroke-width="1.6"/><g fill="#e8bd4a"><ellipse cx="10" cy="4" rx="1.8" ry="3"/><ellipse cx="6.8" cy="8" rx="1.6" ry="2.8" transform="rotate(-28 6.8 8)"/><ellipse cx="13.2" cy="8" rx="1.6" ry="2.8" transform="rotate(28 13.2 8)"/><ellipse cx="6.8" cy="12.6" rx="1.6" ry="2.8" transform="rotate(-28 6.8 12.6)"/><ellipse cx="13.2" cy="12.6" rx="1.6" ry="2.8" transform="rotate(28 13.2 12.6)"/></g>`},wood:{name:`Holz`,icon:`<g stroke="#4d3115"><path d="M3 13.500h11v5H3z" fill="#8a5a2b"/><circle cx="14.5" cy="16" r="2.7" fill="#d9ae72"/><path d="M5 5.500h9v5H5z" fill="#9c6833"/><circle cx="14.5" cy="8" r="2.7" fill="#e2ba80"/></g>`},gold:{name:`Gold`,icon:`<circle cx="10" cy="10" r="7.5" fill="#e9b93a" stroke="#8d6512" stroke-width="1.4"/><circle cx="10" cy="10" r="4.6" fill="none" stroke="#a97b1b" stroke-width="1.2"/>`},stone:{name:`Stein`,icon:`<path d="M2.5 15.5 5 7l6-3.5 6 4.5 1 7.5-6 2.500z" fill="#a9a79f" stroke="#55534c"/><path d="M5 7l5 3.5 7-2.500M10 10.5 12 18" stroke="#6f6d65" fill="none"/>`}},i9={resources:`Nicht genug Rohstoffe.`,space:`Hier ist kein Platz, oder es ist zu steil.`,population:`Bevölkerungslimit erreicht. Baue Häuser.`,queue:`Die Warteschlange ist voll.`,barracks:`Dafür brauchst Du eine Kaserne.`,way:`Kein Weg dorthin.`,store:`Keine Siedlung zum Abladen.`,full:`Hier ist nichts mehr frei zum Sammeln.`},a9=[`food`,`wood`,`gold`,`stone`],o9=(e,t)=>`<span class="amount" title="${r9[e].name}"><svg viewBox="0 0 20 20" aria-label="${r9[e].name}">${r9[e].icon}</svg>${t}</span>`,s9=`<p><small>Anhöhe: weitere Sicht und Schüsse, +${_y.damage-100} % Schaden nach unten</small></p>`,c9={fight:{name:`Angriff`,key:`A`,hint:`zum Ziel gehen und unterwegs alle Feinde angreifen. Danach Ziel anklicken, oder Strg + Rechtsklick. Umschalt: Wegpunkt.`,icon:`<path d="M6 32 26 8l5-3-1 6L10 35z" fill="#d9dde0" stroke="#4b4f55"/><path d="M5 27l9 9M4 37l5-5" stroke="#8a5a2b" stroke-width="3.500"/><path d="M32 30h20m-7-7 8 7-8 7" stroke="#ff5a3c" stroke-width="4" fill="none"/>`},hold:{name:`Stellung`,key:`T`,hint:`Stellung halten: nur angreifen, wer in Reichweite kommt, nicht nachlaufen.`,icon:`<path d="M30 5 46 10c0 13-4 21-16 27C18 31 14 23 14 10z" fill="#7d8791" stroke="#e4c36f" stroke-width="2.500"/><path d="M30 6v30M15 17h30" stroke="#e4c36f" stroke-width="2.500"/>`},loose:{name:`Aggressiv`,key:`J`,hint:`Feinde in Sicht selbst angreifen und verfolgen.`,icon:`<path d="M12 34 40 6l6-2-2 6-28 28zM48 34 20 6l-6-2 2 6 28 28z" fill="#d9dde0" stroke="#4b4f55"/><path d="M10 28l10 10M50 28 40 38" stroke="#8a5a2b" stroke-width="3.500"/>`},scout:{name:`Erkunden`,key:`I`,hint:`selbständig die unbekannten Gebiete absuchen, Angreifern ausweichen und danach zurückkommen.`,icon:`<path d="M8 32 30 14l6 7-24 15z" fill="#a8763a" stroke="#5b3b18"/><path d="M29 13 45 4l7 9-15 9z" fill="#d9ae52" stroke="#5b3b18"/><circle cx="49" cy="8.500" r="3.500" fill="#bfe4ff"/>`},stop:{name:`Halt`,key:``,hint:`Alle Befehle und Wegpunkte vergessen.`,icon:`<path d="M23 5h14l10 10v12L37 37H23L13 27V15z" fill="#a83224" stroke="#e8cfa4" stroke-width="2.500"/><path d="M22 21h16" stroke="#fff3da" stroke-width="5"/>`}},l9=`<svg viewBox="0 0 20 20" aria-label="Bevölkerung"><circle cx="10" cy="6" r="3.6" fill="#e8cfa4" stroke="#6b5233"/><path d="M3 18c0-5 3-7 7-7s7 2 7 7z" fill="#b9a077" stroke="#6b5233"/></svg>`,u9=class{portraits;on;shown=new Map;toastTimer=0;constructor(e,t){this.portraits=e,this.on=t,document.getElementById(`hud`).addEventListener(`contextmenu`,e=>e.preventDefault())}lost(e,t){this.say(`${T7[t]} zerstört (${w7[e]}).`)}explored(e){this.say(e?`Kundschafter verletzt, er kehrt um.`:`Erkundung beendet.`)}advanced(e,t,n){this.say(n?`Das ${n9[t]} beginnt!`:`${w7[e]} erreicht das ${n9[t]}.`,4e3)}buildingName(e){return T7[e]}refused(e){this.say(i9[e])}say(e,t=1800){let n=document.getElementById(`toast`);n.textContent=e,n.classList.add(`on`),clearTimeout(this.toastTimer),this.toastTimer=window.setTimeout(()=>n.classList.remove(`on`),t)}update(e){this.html(`stock`,`<b>${w7[e.civ]}</b><span class="age">${n9[e.age]}</span>${a9.map(t=>o9(t,e.stock[t])).join(``)}<span class="amount" title="Bevölkerung und Limit">${l9}${e.population.now}/${e.population.limit}</span>`),this.selection(e),this.commands(e)}selection({civ:e,units:t,building:n,single:r,high:i,carried:a}){let o=a9.filter(e=>a[e]).map(e=>o9(e,a[e])).join(` `),s=`<p>Nichts ausgewählt</p>`;if(t.length){let e=new Map;for(let n of t)e.set(n.kind,(e.get(n.kind)??0)+1);if(s=[...e].map(([e,t])=>{let[n,r]=e9[e]??[e,e];return`<h2>${t===1?n:`${t} ${r}`}</h2>`}).join(``)+o,r){let{health:e,attack:t,armour:n}=my[r.owner][r.kind];s+=`<p>Leben <span id="health"></span>/${e}<br>Angriff ${t}<br>Rüstung ${n.sword}/${n.arrow}/${n.lance}/${n.gun} <small title="gegen Schwert, Pfeil, Lanze und Kugel">(S/P/L/K)</small></p>`,i&&(s+=s9)}}else n&&(s=`<h2>${T7[n.type]}</h2><p>${w7[n.owner]} · Leben <span id="health"></span>/${Ty(n.owner,n.type)}</p>`,n.type===`tower`&&(s+=`<p>Angriff ${yy[n.owner].attack} · Reichweite ${yy[n.owner].range}</p>${i?s9:``}`),n.done&&n.damage>0&&n.owner===e&&(s+=`<p><small>Reparieren: Bürger wählen, Rechtsklick</small></p>`),n.done&&n.owner===e&&by.includes(n.type)&&(s+=`<p><small>Entf: abreissen</small></p>`),n.queue.length&&(s+=`<div>${sy[n.queue[0]]?`Forschung: ${t9[n.queue[0]]}`:`Ausbildung: ${e9[n.queue[0]][0]}`}</div><div id="progress"><i></i></div>`),!n.done&&n.owner===e&&(s+=`<div id="progress"><i></i></div><button id="cancel" data-building="${n.id}">Abbrechen, Kosten zurück</button>`));this.html(`selection`,s)&&document.getElementById(`cancel`)?.addEventListener(`click`,()=>this.on.cancel(n.id));let c=document.getElementById(`health`),l=String(Math.max(0,r?r.health:n?ex(n):0));c&&c.textContent!==l&&(c.textContent=l);let u=document.querySelector(`#progress i`);if(u&&n){let e=n.done?n.trained/(cy(n.owner,n.queue[0]).seconds*10):n.work/n.needed;u.style.width=`${100*e}%`}}commands({civ:e,age:t,stock:n,buildable:r,placing:i,trainable:a,researchable:o,building:s,orders:c}){let l=e=>Object.entries(e).map(([e,t])=>`${t} ${r9[e].name}`).join(`, `)||`kostenlos`,u=[...r.map(t=>{let{cost:n,seconds:r}=wv[e][t],a=Tv[e]?`Baut sich nach dem Fundament selbst fertig.`:`Mehr Bürger bauen schneller.`;return{key:t,name:T7[t],cost:n,hint:`${l(n)}, ${r} s. ${a}${E7[t]??``}`,active:t===i,count:0}}),...a.map(t=>{let{cost:n,seconds:r}=oy[e][t],i=`${l(n)}, ${r} s. Umschalt: fünf auf einmal, Rechtsklick: eine weniger.`;return{key:t,name:e9[t][0],cost:n,hint:i,active:!1,count:s?.queue.filter(e=>e===t).length??0}}),...o.map(e=>{let{cost:t,seconds:n,needs:r}=sy[e],i=`${l(t)}, ${n} s, braucht eine ${T7[r]}. Neue Einheiten, neue Gebäude. Rechtsklick: abbrechen.`,a=s?.queue.includes(e)??!1;return{key:e,name:t9[e],cost:t,hint:i,active:a,count:0}}),...(c?Object.keys(c9):[]).map(e=>{let t={fight:c.aiming,hold:c.hold,loose:!c.hold,scout:c.scout,stop:!1}[e];return{key:e,name:c9[e].name,cost:{},hint:c9[e].hint,active:t,count:0}})],d=n=>(sy[n]&&(this.portraits.get(`${e}|town_center|later`)??this.portraits.get(`${e}|town_center`)))??(t>1?this.portraits.get(`${e}|${n}|later`):void 0)??this.portraits.get(`${e}|${n}`),f=document.getElementById(`commands`),p=this.html(`commands`,u.map(({key:e,name:t,cost:n,hint:r})=>`<button data-key="${e}" title="${t}: ${r}">${e in c9?`<svg viewBox="0 0 60 42" aria-hidden="true">${c9[e].icon}</svg>`:`<img src="${d(e)}" alt="">`}${t}<span class="cost">${e in c9?c9[e].key&&`Taste ${c9[e].key}`:Object.entries(n).map(([e,t])=>o9(e,t)).join(``)||`kostenlos`}</span><i class="count"></i></button>`).join(``));f.querySelectorAll(`button`).forEach((e,t)=>{let{key:i,cost:a,active:o,count:s}=u[t],c=t>=r.length;p&&(e.addEventListener(`click`,t=>{e.blur(),i in c9?this.on.order(i):c?this.on.train(i,t.shiftKey?5:1):this.on.build(i)}),c&&!(i in c9)&&e.addEventListener(`contextmenu`,()=>this.on.untrain(i))),e.classList.toggle(`active`,o),e.classList.toggle(`poor`,Object.entries(a).some(([e,t])=>n[e]<t));let l=e.querySelector(`.count`);l.textContent!==(s?String(s):``)&&(l.textContent=s?String(s):``)})}html(e,t){return this.shown.get(e)!==t&&(this.shown.set(e,t),document.getElementById(e).innerHTML=t,!0)}},d9=new Intl.DateTimeFormat(`de-CH`,{dateStyle:`medium`,timeStyle:`short`}),f9=class{dialog;on;constructor(e,t){this.dialog=e,this.on=t,e.addEventListener(`close`,()=>t.paused(!1)),e.addEventListener(`contextmenu`,e=>e.preventDefault())}get isOpen(){return this.dialog.open}open(){this.dialog.open||(this.start(),this.dialog.showModal(),this.on.paused(!0))}start(e=``){let t=this.on.saves().length>0;this.show(`Pause`,[p9(`Weiterspielen`,()=>this.dialog.close()),p9(`Speichern`,()=>this.savePage()),p9(`Laden`,()=>this.loadPage(),{disabled:!t}),p9(`Neue Partie`,()=>this.on.restart(),{ask:`Partie wirklich beenden?`})],e)}savePage(e=``){let t=document.createElement(`form`),n=Object.assign(document.createElement(`input`),{value:this.on.suggestion(),maxLength:40,required:!0,ariaLabel:`Name des Spielstands`}),r=Object.assign(document.createElement(`button`),{textContent:`Speichern`});t.append(n,r);let i=(e,t)=>this.on.save(e,t)?this.start(`„${e}“ ist gespeichert.`):this.savePage(`Kein Platz mehr im Browser. Lösche einen alten Spielstand.`);t.addEventListener(`submit`,e=>{e.preventDefault(),n.value.trim()&&i(n.value.trim())}),this.show(`Speichern`,[t,...this.list(e=>p9(`Überschreiben`,()=>i(e.name,e.id),{ask:`Wirklich?`}),()=>this.savePage()),this.back()],e),n.select()}loadPage(){let e=this.list(e=>p9(`Laden`,()=>this.on.load(e.id)),()=>this.loadPage());this.show(`Laden`,[...e.length?e:[`Keine Spielstände vorhanden.`],this.back()])}back(){return p9(`Zurück`,()=>this.start())}list(e,t){let n=this.on.saves();if(!n.length)return[];let r=document.createElement(`ul`);for(let i of n){let n=document.createElement(`li`),a=document.createElement(`span`);a.append(Object.assign(document.createElement(`b`),{textContent:i.name}),Object.assign(document.createElement(`small`),{textContent:`${d9.format(i.date)} · ${i.details}`})),n.append(a,e(i),p9(`Löschen`,()=>{this.on.remove(i.id),t()},{ask:`Wirklich?`})),r.append(n)}return[r]}show(e,t,n=``){let r=Object.assign(document.createElement(`h1`),{textContent:e}),i=Object.assign(document.createElement(`p`),{textContent:n,role:`status`});this.dialog.replaceChildren(r,...n?[i]:[],...t),this.dialog.open&&this.dialog.querySelector(`input, button`)?.focus()}};function p9(e,t,{ask:n,disabled:r=!1}={}){let i=Object.assign(document.createElement(`button`),{type:`button`,textContent:e,disabled:r}),a=!n;return i.addEventListener(`click`,()=>{if(a)return t();a=!0,i.textContent=n,i.classList.add(`sure`)}),i.addEventListener(`blur`,()=>{n&&(a=!1,i.textContent=e,i.classList.remove(`sure`))}),i}var m9=`rts.saves`,h9=e=>`rts.save.${e}`,g9=class{storage;constructor(e){this.storage=e}list(){let e=this.read(m9);return Array.isArray(e)?e.sort((e,t)=>t.date-e.date):[]}get(e){return this.read(h9(e))}put(e,t,n,r,i){if(!this.storage)return null;let a=i??`${r.toString(36)}-${this.list().length}`;try{this.storage.setItem(h9(a),JSON.stringify(n))}catch{return null}try{this.storage.setItem(m9,JSON.stringify([...this.list().filter(e=>e.id!==a),{id:a,name:e,details:t,date:r}]))}catch{return i||this.storage.removeItem(h9(a)),null}return a}remove(e){this.storage?.setItem(m9,JSON.stringify(this.list().filter(t=>t.id!==e))),this.storage?.removeItem(h9(e))}read(e){try{return JSON.parse(this.storage?.getItem(e)??`null`)}catch{return null}}},_9=1/Math.sqrt(3);function v9(e,t,n){return{x:e*Math.cos(n)-t*Math.sin(n),y:(e*Math.sin(n)+t*Math.cos(n))*_9}}function y9(e,t,n){let r=t/_9;return{x:e*Math.cos(n)+r*Math.sin(n),z:r*Math.cos(n)-e*Math.sin(n)}}var b9=5,x9=9,S9=12,C9=class{list=[];raise(e,t,n){this.list=this.list.filter(e=>n-e.latest<S9);let r=this.list.find(n=>Math.hypot(n.x-e,n.z-t)<x9);return r?r.latest=n:this.list.push({x:e,z:t,since:n,latest:n}),!r}active(e){return this.list.flatMap(({x:t,z:n,since:r})=>e-r<b9?[{x:t,z:n,age:e-r}]:[])}},w9=class{canvas;mapSize;yaw;context;ground=document.createElement(`canvas`);fog=document.createElement(`canvas`);groundKey=``;scale;constructor(e,t,n,r){this.canvas=e,this.mapSize=t,this.yaw=n;let i=Math.min(devicePixelRatio,2);for(let t of[e,this.ground])t.width=e.clientWidth*i,t.height=e.clientHeight*i;this.context=e.getContext(`2d`),this.scale=Math.min(e.width,e.height/_9)/(t*Math.SQRT2);let a=n=>{let r=e.getBoundingClientRect(),a=y9(((n.clientX-r.left)*i-e.width/2)/this.scale,((n.clientY-r.top)*i-e.height/2)/this.scale,this.yaw()),o=t/2;return{x:Math.max(-o,Math.min(o,a.x)),z:Math.max(-o,Math.min(o,a.z))}},o=!1;e.addEventListener(`pointerdown`,t=>{t.button===2&&r.order(a(t),t),t.button===0&&(e.setPointerCapture(t.pointerId),o=!e.classList.contains(`aiming`),r.look(a(t),!0,t))}),e.addEventListener(`pointermove`,e=>{o&&e.buttons&1&&r.look(a(e),!1,e)})}draw(e,t,n,r,i,a){let{context:o,canvas:s,scale:c}=this,l=`${this.yaw().toFixed(3)}|${t}`;l!==this.groundKey&&(this.groundKey=l,this.drawGround(e())),o.clearRect(0,0,s.width,s.height),o.drawImage(this.ground,0,0),a&&this.drawFog(a),this.dots(o,n),o.strokeStyle=`#ffe9a8`,o.lineWidth=s.width/s.clientWidth,o.strokeRect(s.width/2+r.x*c,s.height/2+r.y*c,r.width*c,r.height*c);for(let e of i){let{x:t,y:n}=v9(e.x,e.z,this.yaw());o.strokeStyle=e.age%.5<.25?`#ffffff`:`#ff3b20`,o.lineWidth=c,o.beginPath(),o.arc(s.width/2+t*c,s.height/2+n*c,c*(2.5+6*(1-e.age%1)),0,7),o.stroke()}}drawFog({side:e,known:t,seen:n}){let{fog:r,context:i,canvas:a,scale:o}=this;r.width!==e&&(r.width=r.height=e);let s=r.getContext(`2d`),c=s.createImageData(e,e);for(let e=0;e<t.length;e++)c.data.set(t[e]?[40,44,48,n[e]?0:130]:[104,111,116,255],e*4);s.putImageData(c,0,0);let[l,u]=[this.mapSize/e,this.mapSize/2],[d,f,p]=[v9(-u,-u,this.yaw()),v9(l,0,this.yaw()),v9(0,l,this.yaw())];i.setTransform(f.x*o,f.y*o,p.x*o,p.y*o,a.width/2+d.x*o,a.height/2+d.y*o),i.drawImage(r,0,0),i.resetTransform()}drawGround(e){let t=this.ground.getContext(`2d`),n=this.mapSize/2;t.clearRect(0,0,this.ground.width,this.ground.height),t.beginPath();for(let[e,r]of[[-n,-n],[n,-n],[n,n],[-n,n]]){let n=v9(e,r,this.yaw());t.lineTo(this.ground.width/2+n.x*this.scale,this.ground.height/2+n.y*this.scale)}t.closePath(),t.fillStyle=`#5d7a3a`,t.fill();for(let e of n2)this.drawHill(t,e.x/X,e.z/X,[e.r,(e.r+e.top)/2,e.top].map(e=>e/X));this.dots(t,e)}drawHill(e,t,n,r){let i=v9(t,n,this.yaw());e.fillStyle=`rgb(236 214 150 / 0.2)`;for(let t of r)e.beginPath(),e.ellipse(this.ground.width/2+i.x*this.scale,this.ground.height/2+i.y*this.scale,t*this.scale,t*this.scale*_9,0,0,7),e.fill()}dots(e,t){let n=this.canvas.width/this.canvas.clientWidth;for(let{x:r,z:i,colour:a,size:o}of t){let t=v9(r,i,this.yaw()),s=o*n;e.fillStyle=a,e.fillRect(this.canvas.width/2+t.x*this.scale-s/2,this.canvas.height/2+t.y*this.scale-s/2,s,s)}}};function T9(e){let t=new Map;for(let n of e)n.route.length&&t.set(n.route.length,[...t.get(n.route.length)??[],n]);let n=e=>({x:e.reduce((e,t)=>e+t.x,0)/e.length,z:e.reduce((e,t)=>e+t.z,0)/e.length});return[...t.values()].flatMap(e=>{let t=n(e);return e[0].route.map(({fight:r},i)=>{let a={from:t,to:n(e.map(e=>e.route[i])),fight:r};return t=a.to,a})})}function E9(e,t){let[n,r]=[184,100],i=e.getSize(new H),a=e.getPixelRatio();e.setPixelRatio(1),e.setSize(n,r,!1);let o=new Ti;o.background=new q(4872756);let s=new op(0xfff0d2,3);s.position.set(-2,5,4),o.add(s,new mf(0xe8efff,6972480,2.2));let c=new Map;for(let[i,{object:a,centre:s,radius:l}]of t){let t=new ip(-l*n/r,l*n/r,l,-l,.1,100);t.position.copy(s).add(new U(20,16,20)),t.lookAt(s);let u=a.parent;o.add(a),e.render(o,t),o.remove(a),u?.add(a),c.set(i,e.domElement.toDataURL(`image/png`))}return e.setPixelRatio(a),e.setSize(i.x,i.y),c}var eS=Math.PI/4;function tS(e,t,n){return{x:t*Math.cos(e)-n*Math.sin(e),z:-t*Math.sin(e)-n*Math.cos(e)}}function nS(e){return Math.round(e/eS)*eS}var rS=8,iS=24;function aS(e,t,n,r,i){let a=t>r-rS||t>=r-i-iS&&t<r-i;return{right:e<rS?-1:+(e>n-rS),up:t<rS?1:a?-1:0}}var oS=Math.atan(1/Math.SQRT2),sS=60,cS=.12,lS=class{mapRadius;barHeight;camera=new ip(-1,1,1,-1,1,160);target=new U;viewHeight=11;wantedHeight=11;yaw=Math.PI/4;wantedYaw=Math.PI/4;taken=()=>!1;frozen=!1;keys=new Set;pointer=null;resting=0;constructor(e,t){this.mapRadius=e,this.barHeight=t,addEventListener(`keydown`,e=>{this.frozen||(e.ctrlKey||e.metaKey||e.altKey||this.taken(e.code)||this.keys.add(e.code),e.repeat||(e.code===`KeyQ`&&this.rotate(-1),e.code===`KeyE`&&this.rotate(1)))}),addEventListener(`keyup`,e=>this.keys.delete(e.code)),addEventListener(`blur`,()=>this.keys.clear()),addEventListener(`pointermove`,e=>{this.pointer={x:e.clientX,y:e.clientY}}),document.addEventListener(`pointerleave`,()=>{this.pointer=null}),addEventListener(`wheel`,e=>this.frozen||this.zoom(Math.exp(e.deltaY*.0012)),{passive:!0}),this.apply()}freeze(e){this.frozen=e,this.keys.clear()}save(){return{x:this.target.x,z:this.target.z,height:this.wantedHeight,yaw:this.wantedYaw}}restore({x:e,z:t,height:n,yaw:r}){this.yaw=this.wantedYaw=r,this.jump(e,t,n)}rotate(e){this.wantedYaw=nS(this.wantedYaw+e*eS)}zoom(e){this.wantedHeight=bn.clamp(this.wantedHeight*e,4,42)}jump(e,t,n){this.target.set(e,0,t),this.viewHeight=this.wantedHeight=n,this.apply()}centre(e,t){this.jump(e,t,this.viewHeight)}update(e){if(this.frozen)return;let t=(...e)=>+!!e.some(e=>this.keys.has(e)),n=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`),r=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`);if(this.pointer&&document.hasFocus()){let t=aS(this.pointer.x,this.pointer.y,innerWidth,innerHeight,this.barHeight());this.resting=t.right||t.up?this.resting+e:0,this.resting>cS&&(n=t.right||n,r=t.up||r)}let i=tS(this.yaw,n,r),a=this.viewHeight*1.1*e,o=this.mapRadius;this.target.x=bn.clamp(this.target.x+i.x*a,-o,o),this.target.z=bn.clamp(this.target.z+i.z*a,-o,o);let s=1-Math.exp(-12*e);this.viewHeight+=(this.wantedHeight-this.viewHeight)*s,this.yaw+=(this.wantedYaw-this.yaw)*s,this.apply()}apply(){let e=this.viewHeight/2,t=innerWidth/innerHeight;Object.assign(this.camera,{left:-e*t,right:e*t,top:e,bottom:-e}),this.camera.position.set(this.target.x+Math.sin(this.yaw)*Math.cos(oS)*sS,Math.sin(oS)*sS,this.target.z+Math.cos(this.yaw)*Math.cos(oS)*sS),this.camera.lookAt(this.target),this.camera.updateProjectionMatrix(),this.camera.updateMatrixWorld()}};function uS(e,t,n,r){return{left:Math.min(e,n),top:Math.min(t,r),right:Math.max(e,n),bottom:Math.max(t,r)}}function dS(e,t,n){return t>=e.left&&t<=e.right&&n>=e.top&&n<=e.bottom}function fS(e,t,n,r){let i=-1,a=r;return e.forEach((e,r)=>{let o=Math.hypot(e.x-t,e.y-n);o<=a&&(i=r,a=o)}),i}var pS={easy:{think:3,citizens:10,farms:4,barracks:1,firstAttack:480,pause:240,wave:5,growth:2,army:14,gunpowder:720,towers:0},normal:{think:1,citizens:20,farms:8,barracks:2,firstAttack:240,pause:130,wave:8,growth:4,army:50,gunpowder:360,towers:2}},mS={food:5,wood:3.5,gold:6,stone:.7},hS={food:[`forage`,`hunt`,`farm`],wood:[`wood`],gold:[`gold`],stone:[`stone`]},gS=17,_S=8,vS=7,yS=6,bS=20,xS=(e,t)=>Math.max(Math.abs(e.x-t.x),Math.abs(e.z-t.z))+Math.min(Math.abs(e.x-t.x),Math.abs(e.z-t.z))/2;function SS(e,t){let n;for(let r of e)(!n||xS(r,t)<xS(n,t))&&(n=r);return n}var CS=class e{owner;level;can;attackers=new Set;waves=0;start;saving=!1;nextAttack;purse={food:0,wood:0,gold:0,stone:0};constructor(e,t,n=()=>!0,r=0){this.owner=e,this.level=t,this.can=n,this.start=r/10,this.nextAttack=this.start+pS[t].firstAttack}save(){let{level:e,waves:t,start:n,saving:r,nextAttack:i}=this;return{level:e,waves:t,start:n,saving:r,nextAttack:i,attackers:[...this.attackers]}}static restore(t,{level:n,attackers:r,...i},a){let o=new e(t,n,a);Object.assign(o,i);for(let e of r)o.attackers.add(e);return o}think(e){let t=pS[this.level];if(e.time%(t.think*10)!=0)return;let n=[...e.units.values()],r=n.filter(e=>e.owner===this.owner),i=r.filter(e=>e.kind===`citizen`),a=r.filter(e=>e.kind!==`citizen`),o=n.filter(e=>e.owner!==this.owner),s=[...e.buildings.values()].filter(e=>e.owner===this.owner),c=s.find(e=>e.type===`town_center`)??s.find(e=>!by.includes(e.type));if(this.purse={...e.stock[this.owner]},c){this.build(e,i,s,c);let t=this.trainer(e,s),n=s.some(e=>e.queue.includes(`citizen`));i.length<pS[this.level].citizens&&!n&&t(`citizen`),this.advance(e,i,o,s),this.recruit(e,a,o,s,t),this.employ(e,i,s,c)}this.command(e,a,o,s)}pay(e){let t=Object.entries(e).every(([e,t])=>this.purse[e]>=t);for(let[t,n]of Object.entries(e))this.purse[t]-=n;return t}build(e,t,n,r){let i=pS[this.level],a=e=>n.filter(t=>t.type===e).length;for(let r of n){if(r.done||t.some(e=>e.jobs.includes(r.id)))continue;let n=this.builder(t,r);n&&e.issue({type:`construct`,owner:this.owner,units:[n.id],building:r.id,queue:!1})}if(n.some(e=>!e.done&&e.type!==`farm`)||this.repair(e,t,n)||this.settle(e,t,n,r))return;let{now:o,limit:s}=e.population(this.owner),c=[[`town_center`,a(`town_center`)===0],[`house`,s-o<4&&s<200&&!uy[this.owner].includes(`house`)],[`barracks`,a(`barracks`)===0],[`settlement`,a(`settlement`)===0],[`stable`,a(`stable`)===0&&this.can(`cavalry`)&&t.length>=8],[`siege_workshop`,a(`siege_workshop`)===0&&e.age[this.owner]>=2&&this.can(`cannon`)],[`barracks`,a(`barracks`)<i.barracks&&t.length>=14],[`tower`,a(`tower`)<2+i.towers&&t.length>=14&&e.stock[this.owner].stone>=250]].find(([e,t])=>t&&this.can(e))?.[0];c&&this.pay(wv[this.owner][c].cost)&&this.place(e,c,this.builder(t,r),r,n)}repair(e,t,n){let r=n.filter(e=>e.done&&e.type!==`farm`&&e.damage>Ty(this.owner,e.type)/10&&!t.some(t=>t.jobs.includes(e.id))),i=[...e.units.values()].filter(e=>e.owner!==this.owner);if(!r.length||this.intruders(i,n).length)return!1;let a=this.builder(t,r[0]);return a&&e.issue({type:`construct`,owner:this.owner,units:[a.id],building:r[0].id,queue:!1}),a!==void 0}settle(e,t,n,r){let i=n.filter(e=>ay.includes(e.type)),a=[...e.deposits.values()].filter(e=>e.source===`gold`&&xS(e,r)<=gS*1e4),o=SS(a,r);return!o||i.some(e=>a.some(t=>xS(e,t)<_S*1e4))||!this.pay(wv[this.owner].settlement.cost)?!1:this.place(e,`settlement`,this.builder(t,o),o,n)}advance(e,t,n,r){let i=pS[this.level];if(this.saving=!1,e.time<(this.start+i.gunpowder)*10||t.length<i.citizens/2)return;let{building:a,needs:o,cost:s}=sy.gunpowder,c=r.find(e=>e.done&&e.type===a);c&&r.some(e=>e.done&&e.type===o)&&e.canResearch(this.owner,`gunpowder`)&&(this.intruders(n,r).length||(this.saving=!this.pay(s),this.saving||e.issue({type:`train`,owner:this.owner,building:c.id,kind:`gunpowder`,count:1})))}intruders(e,t){return e.filter(e=>t.some(t=>xS(e,t)<vS*X))}builder(e,t){let n=e.filter(e=>!e.jobs.length);return SS(n.filter(e=>e.state===`idle`),t)??SS(n,t)}place(e,t,n,r,i){if(!n)return!1;let[a,o]=wv[this.owner][t].size,s=t===`farm`?.25:1,c=Math.round(r.x/Sv),l=Math.round(r.z/Sv);for(let r=5;r<=26;r++)for(let u=-r;u<=r;u++)for(let[d,f]of[[u,r],[u,-r],[r,u],[-r,u]]){let[r,u]=[(c+d)*Sv,(l+f)*Sv];if(e.canPlace(this.owner,t,r,u,0)&&!i.some(e=>Math.abs(e.x-r)<e.halfX+(a/2+s)*1e4&&Math.abs(e.z-u)<e.halfZ+(o/2+s)*1e4))return e.issue({type:`place`,owner:this.owner,building:t,x:r,z:u,turns:0,units:[n.id],queue:!1}),!0}return!1}trainer(e,t){let{now:n,limit:r}=e.population(this.owner);return i=>{let a=oy[this.owner][i],o=t.filter(e=>e.done&&e.type===a.building).sort((e,t)=>e.queue.length-t.queue.length||e.id-t.id)[0];return!o||o.queue.length>1||n>=r||!this.pay(a.cost)?!1:(n++,e.issue({type:`train`,owner:this.owner,building:o.id,kind:i,count:1}),!0)}}recruit(e,t,n,r,i){let a=pS[this.level],o=e=>r.reduce((t,n)=>t+n.queue.filter(t=>t===e).length,0);if(t.length>=a.army)return;let s=(e,t)=>my[e][t].weapon,c=new Map;for(let e of n)e.kind!==`citizen`&&c.set(s(e.owner,e.kind),(c.get(s(e.owner,e.kind))??0)+1);let l=[...c].sort((e,t)=>t[1]-e[1]||(e[0]<t[0]?-1:1))[0]?.[0],u=Object.keys(oy[this.owner]).filter(t=>t!==`citizen`&&this.can(t)&&e.knows(this.owner,oy[this.owner][t])&&r.some(e=>e.done&&e.type===oy[this.owner][t].building)),d=e=>(t.filter(t=>t.kind===e).length+o(e))/(l&&hy[s(this.owner,e)]===l?2:1);u.sort((e,t)=>d(e)-d(t)||(e<t?-1:1)),u[0]&&i(u[0])}employ(e,t,n,r){let i={food:[],wood:[],gold:[],stone:[]};for(let n of t){let t=e.deposits.get(n.gather??-1);t&&i[t.resource].push(n)}let a=e.stock[this.owner],o=e=>250+(this.saving?4*(sy.gunpowder.cost[e]??0):0),s=e=>i[e].length*(1+a[e]/o(e))/mS[e],c=()=>Object.keys(mS).sort((e,t)=>s(e)-s(t)),l=t.filter(e=>e.state===`idle`&&!e.jobs.length&&e.gather===null),[u,...d]=c(),f=d.at(-1);if(!l.length&&e.time%150==0&&s(f)>2.5*s(u)+.5){let t=i[f].find(t=>e.deposits.get(t.gather)?.source!==`farm`&&!t.load);t&&l.push(t)}for(let a of l)for(let o of c())if(this.gather(e,a,o,t,n,r)){i[o].push(a);break}}gather(e,t,n,r,i,a){let o=i.filter(e=>e.done&&ay.includes(e.type)),s=t=>!hS[n].includes(t.source)||t.farm!==null&&e.buildings.get(t.farm)?.owner!==this.owner||xS(t,a)>gS*1e4?!1:r.filter(e=>e.gather===t.id).length<ny[this.owner][t.source],c=SS(o,t)??a,l=SS([...e.deposits.values()].filter(s),c),u=i.filter(e=>e.type===`farm`).length,d=!l||l.source===`hunt`&&xS(l,c)>6e4;return n===`food`&&d&&u<pS[this.level].farms&&this.can(`farm`)&&this.pay(wv[this.owner].farm.cost)&&this.place(e,`farm`,t,c,i)?!0:l?(e.issue({type:`gather`,owner:this.owner,units:[t.id],deposit:l.id}),!0):!1}command(e,t,n,r){let i=pS[this.level];for(let t of this.attackers)e.units.has(t)||this.attackers.delete(t);let a=this.intruders(n,r);if(e.time>=this.nextAttack*10&&!a.length){let n=[...e.buildings.values()].filter(e=>e.owner!==this.owner&&e.type===`tower`).length,r=i.wave+i.growth*this.waves+(this.waves?2*n:0),a=Math.floor((e.time/10-this.nextAttack)/bS),o=t.filter(e=>!this.attackers.has(e.id));if(o.length>=Math.max(i.wave/2,Math.min(i.army,r)-a)){for(let e of o)this.attackers.add(e.id);this.waves++,this.nextAttack=e.time/10+i.pause}}let o=[...e.buildings.values()].filter(e=>e.owner!==this.owner&&e.type!==`farm`),s=o.filter(e=>e.type===`wall`||e.type===`gate`),c=o.filter(e=>!s.includes(e)),l=new Map;for(let r of t){let t=e.units.get(r.foe??-1);if(t&&xS(t,r)<yS*1e4)continue;let i=this.attackers.has(r.id),o=SS((i?n:a).filter(e=>!i||xS(e,r)<yS*1e4),r),u=o??(i?SS(c,r)??SS(n,r):void 0);u&&!e.reaches(r,u)&&(u=SS(s,r)),!u||u.id===r.foe||!o&&r.foe!==null&&e.buildings.has(r.foe)||l.set(u.id,[...l.get(u.id)??[],r.id])}for(let[t,n]of l)e.issue({type:`attack`,owner:this.owner,units:n,target:t})}},wS=new URL(`cannon-DKq8E_iu.mp3`,import.meta.url).href,TS=new URL(`chop-1-B0dugBFy.mp3`,import.meta.url).href,ES=new URL(`collapse-DGhCFLP9.mp3`,import.meta.url).href,eC=new URL(`done-C4UJ16pw.mp3`,import.meta.url).href,tC=new URL(`hammer-1-BeNR-fUR.mp3`,import.meta.url).href,nC=new URL(`impact-CghowcrA.mp3`,import.meta.url).href,rC=new URL(`music-aufbau-BVt3ilVx.mp3`,import.meta.url).href,iC=new URL(`music-schlacht-oUmcjEZB.mp3`,import.meta.url).href,aC=new URL(`music-titel-CgicvBbn.mp3`,import.meta.url).href,oC=new URL(`order-CdTyyeGh.mp3`,import.meta.url).href,sC=new URL(`pick-1-13Gb9W_J.mp3`,import.meta.url).href,cC=new URL(`pick-2-Dl9CVmeL.mp3`,import.meta.url).href,lC=new URL(`place-CvOD7sGN.mp3`,import.meta.url).href,uC=new URL(`shot-1-C8XSzH0j.mp3`,import.meta.url).href,dC=new URL(`shot-2-IBiMIb3P.mp3`,import.meta.url).href,fC=new URL(`shot-3-yQbQBmgB.mp3`,import.meta.url).href,pC=new URL(`sword-1-DZfXdjdX.mp3`,import.meta.url).href,mC=new URL(`sword-2-B5SYcT9C.mp3`,import.meta.url).href,hC=new URL(`sword-3-DPexYCrS.mp3`,import.meta.url).href,gC=new URL(`tree-Dq7XACEg.mp3`,import.meta.url).href,_C=new Map(Object.entries(Object.assign({"../sound/arrow-1.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAFAAAGHwBVVVVVVVVVVVVVVVVVVVVVVVVVgICAgICAgICAgICAgICAgICAgICqqqqqqqqqqqqqqqqqqqqqqqqqqtXV1dXV1dXV1dXV1dXV1dXV1dXV//////////////////////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJALsAAAAAAAABh+oLktHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAAACmg/PFTBgAI6oqinNsAAAArwAwPqzgQAIA0EQmGZmvXr169fdEREREQWBi3B8HwcBAMYHB8P/DAHB8H/w/0eD4Pg+D/EAYB8Hw/R4Pg++gQAgCAYB8HwfB8CAgCAIHAOD4fAAAUwQAAEQkAMgNkrjBM4QBBmckacCJqMvMIAGdGGCYcISNxIalq+HELZkiIQOHC4dTpSfDMGg+kFZLuH5PYRFhEcGdaSv+9bHmJ2W9TP1u+xM1rlKv0orif/+zbyxB0cFmHd3dW7SafkzSe68zS1Jpr/x1tau9k3z6dMvipUPraKAgZMD37KPV6B5lpsTAWv9WlB7HeRs3A3TlJI//tixAcADy2PZzz0ADnHGGrKtJAA5q0hJb7GYlHcVMIEBcGwfg+HYkFR8zPLk/H1MxFSnOS0qcLyPc+x83clki92ywbNs8u6M8F38NU73Nz//XuOqYvfn5iVv+e/6fSfjmv4n4W/W3hXr9H/ODUWSPLc86qkfY7WU3tCxgzW3ZsODDS6Gem+vAjGTAWHMAUbRWjjDoYeuPVuRK0Iwmal7JKlKFCOZ5MeQHxU4MlEx4Pmm8xvzs3e7aOeZWestKTtQ55qK7F0ehRFGMvF4sRYV1gM9IBe8mESBEUdiNpM2I0hFEHwxZNnTOPjz67lFx5RnpVVMuYnAMfs2ETEZFulBYARyjTbvv/7YMQJgA/RDVYZlAABzSGsczCAAJD8Sj/aOeCEWPZw5AsUA0AoqKiVUMSxcHyhx7I4x5m7FhUgaRZpO51zQwsYMKHzNcNsIZSKbs19RHCUtTN46F7mh/LGtD/rH9x0trGNGnDyAfAoSY0NijELXVkJNzGo7VGrySBRn/45f/7hYERuNxpQsv+6mYaogE9zFnngFe0MNRa9ayuSyI2qlFwQxhgpZOYeIgLhHDmbFpF6U5KeTSB8EZKoEY2Kt2d6eZcdVja7aL5q4MZEW2hNuJ8mI3Us+T4/3X5ram+LviKsyQ8fFwMKD0rYRoTRAa/tW//VD6UAtdxEADMMEfwHgcStQqs65v/7YMQIgI2VjVF88oAB1xvo0PMN+KikYf6gW045MPDBcRGFD44PHQmQiFGuVGMQ49zoPZB8OqccypUSEmcxDqg7I51YtVMZUYzSGrIdLdpVVlRTuxaU2eiSIpS6++lDG31Zr3079P2bUuljJd1FabNbCejgIMpXg5gAScZOWcsZunumVGdDMujKXa7000yVJdqAiS7QuZS8nFLHKlk4ROqUiJpLQMidhJNNlXMKTV0S2a8JcjAZIzAVxA8J6XmVyvMUkRmQVEg5gcngOKHGpIjHkAcBqVDdgqCU87Al1B5Z1LuGqazNKgAnK0gAAD4CSi4ACodSeHEqi+u06aKgOpPJ5RQyWv/7YMQPAI6xczmHmE/B7qMggYYYeQEJO61URROCjYtqbTYJaRyu8t/pFGtYkWolRdkVaajv/rcqkqOYzlSY1So5eUzq1kcpjd5nMZSlmMaY30Kj05kcrGdjfN67fzPlbQwEcBFiJJbicrFRLpMMC2Y8VMIOTBW7Zq61M+YpkYklM1JRfKAjDycD9Z2tBIFFGLnCRsLNtE61JGtsnGmLmCQKLDEi1JPm+rlrRJG3jaaVaqa8p8o06Nn//0143ltfy1zT5TXlP/smwtGg3KUkllu5L/1TBMrvblJf9nV7JJSsxWXyk1iSWYrVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVQ==`,"../sound/arrow-2.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAIAAAJLwA4ODg4ODg4ODg4ODhVVVVVVVVVVVVVVVVxcXFxcXFxcXFxcXFxjo6Ojo6Ojo6Ojo6OqqqqqqqqqqqqqqqqqsfHx8fHx8fHx8fHx+Pj4+Pj4+Pj4+Pj4+P///////////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJASsAAAAAAAACS8WDy30AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAAAC3grOlTBAAIQGK33MPICAARgICIobJYliWJZPEgmGCxYsWLFgGBgYPg+H1AgCAIAmD4Pg+D4IAhlwfB8HwfBAEAQBAEwfB8HwfBAEAQDHlwQBAEDgD4fBDlw//+CH/BB0Bg+D4Ph8YCAIHEBK5XNVbJXI7dpLJoBAigsSbbyARoih6+2doHs3e5rTuOlAOoSo+JgXChu0w/05tyVRq4TjG9fx7x+nFtVrces9ZfHw8w8UsCP7+SI/vp5E1urI/YosjcaCF0U60x6b2XEDFKQL01ua8KpOMPi4nYZNJCxE0QrB9AsJw8D6mn5R3/+pT0AFqiAWJjGRMTICwHiRAYS//tixAgCj1D1VF20AAm5JislpI1hJp9wOrx2W6Pe+d3O5ZFQFghJLHCGgqIRgdhwNFlJKGBBjWDuks0XeOkupDhRDYVF05vsk4jpzt+6G1q8EHjTyjjxeY6Rn/4iq4nbmDOWGaZLLEK69vxFj3C+ovqa1P/V6eZX8zz4HQ9r/kYAaoIGQRu9ROABwZL9+VcMwpFvPwAUGSxYbEpofZKs4gvxSMEYFhlJFAC6EGQjPMOJ9h5XT+TKKcl7aeQozU2PL8inV2p+XEF8JWR06aOk9Xyy7E3OFYbkXnhw5TP5CjG/La/mXa0v+/u9ybTHdQGGkQWL5cuc7C8oCkweFr0fVmbtua3j6//7YMQMAA4M81ktGG7Jw5VpIaYY+Amy8sogEKCiYofoo19itBqpruWDqpALEZkozNCdXASfcgma0wbbD/n2zCsxkRuTsuX/5kZKWVWlOifaKdxEncf6nuuF7x8vTjfwIVaH+gbH/7571hjen41AAYAACboVFgH0Z8gRClJMITcHIdQCqVhoMDMdCBvE44wxeY07Jy45SPlVn1uEJETJ0mbrmlRBJnBWlA4eiqD84Em8Ok8nVSe3PPDhZ7RcJEQYxgND8JHCB5SqgpaTdiqEit9VXkaHr3laQo88JfLbO5UEAAAE4KcCWwjUDIoqs4YEsZOV3ow7z3uEDQaFZooEwFDIWDIpbP/7YMQTAY70zUDMJG3CBhvmwZek8YjQkjqI8khICpOuZPLh4VNFkEFRThg7M4K0sZjAZKwVhbKJBCiD8pgKM6csVWWjQ86My1IFhhpwkhoqNy0nveVKlmvPHdvmg4krkVTyUoUHV1oCCIkyPTjKWcUEpbJIkkQkLgRI0VwVaHtDixKIfLRVPLTke7Mr2ptaKhAufIiwmOgyLHVYg6GTBSLMy4kOnAtGzSJGD0fTF2kGykkBNJeMU6k25vbg9JV0NV93Nbdz/PDGu7xuQfg2gy5P803RXEs9ziOVPk/+zn29q1nqXf1rnf4qbQGghwoKEAQGDqcABI8INhazNQ8RBQf3AaWgSP/7YMQOAE9Q4zINsMvBrhfl4ZSZIEYb21s0UX87OH4hrLDF4DqCuK7mLl+lNepiYjrgStZSdgZpN1MUkmNnolHa/PycSRlA7XbVkZx8lm3Pk/s/LcKLLPQPIiNoVF7yz2LIlFvPJ61KsHj3jCsyoYENK9ywC8AhDxAyGqtPWk7621WuU+QAxoDguHZAaRg6CDburQnCNSzSJV0S3HPcVIdFuloemM2cQP4pK2bZqSOFPG5GTeZ3LmNg7XZ5NQy2WCxYKKHrMGVKPNcaVKiNQo/nUpYuIXEpuLuSutldNmsBBuQgEHNUBrGsRKWHa0DcGgAzy84NjEOhoRHUb/rtHFVG2KNRS//7YsQTAM0YjyiHsMdBsiHj4YYMeGC2kuEhh8pVUPPd3g3wW/LWcuGfDSoBFCLiwbLGgACp0PNbpAIdOhRb3oLFQofTHn5aEgpDWeUORWh1yb19T9f9n6wAGEqpJnIa6xUbEtzSYW0jLpDW+S1rJ7zi6BcgmilqjAgaRMlGBiWCOQUSZjEwKwwuRATEKHyCxqIMLQuDqnbmKVIM5H3JvlLhxss2pESqXfrOhmJWBnhNKCLSNgRCblCVLbE7x0ivri4B7vuqAAWrmFBUAgLk4iQBzuAiLMwEUFQLOgpw3BoFahcSXHVqJPJmypJaGcyFAZ8KDnlRE9RsjFCRJ0CxEONgqPRNseL/+2DEIIAJlHsdJDxgAPgLYujAjPgtnOy1Xf/XliVNf1AAoy222m5ghASLU7nrFkLJyfzW7IJQ1jUTDVT3YaJcsgJNq648YP+WyusbOzrtjtnK3edPDywFOrs5Kd4iVQmL4ITGLUkbZsvot2NtPNl5L5TbZa4lxBGpueVdKbjL0G+U3KalF7ijU3pdVHYlGpvK+S+bvEvleTHd/yrspeork3Smy5Y+VdNLjlk8k812U3P8358fb+535X6x5L4WlUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2DEUwPL6BTiBhjACAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=`,"../sound/arrow-3.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAIAAAJLwA4ODg4ODg4ODg4ODhVVVVVVVVVVVVVVVVxcXFxcXFxcXFxcXFxjo6Ojo6Ojo6Ojo6OqqqqqqqqqqqqqqqqqsfHx8fHx8fHx8fHx+Pj4+Pj4+Pj4+Pj4+P///////////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAXgAAAAAAAACS9ke03TAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAAAC+hPMjTxgAIKmS03HpADAICAJgykrCPg5w1YuZcy4GghiGIYrFY8iC3cOBgYGBixCAAAAAAhEAwNwfB8HwQDFQDB94Pg+CAIAgCAJg+D4Ph8EAQBAEATB8HwfB8EAQOU4Pn3f4IAhp8py7/zlYfJHi2urkersmi9ertlsTMw0y8IkRgEuPgySXmii2hACfuRYi/kYYBTSh5hqzTUSJQhJxYToyQOOiUZnUZ6mRpMMUyoRkfF0c8fSOSakJPzb34oc+3kkG5BBG5zz5+5TMRrilrn8785ns0ejID4wDX4dKvVfjuuK9Qa8poOPmUN9+pdymAQZokk0YinNtagEEvL//tixAcADrS/Yb2EgCnmH+ulhI1xRxp3JuN4WKR/pmXtLfZtCgOisimKGE9hracsb2Gzp0Nb3ISHEFrvXc0y1a8FZymjmgQKMQjvhe1BfCDEDN7OHR517gWkH89E6SHNmP8Mh65xxlnd/+j4iymvh7+3z6ZtZb/YEapP/+YEiAYF/t1TSR6LagxUAQKp5437hxyxsPj4FTIidCaKSRJrqH9cyhnUa0+jNkRKoTEh4RUQIxkJQ1U1POtLwS9oPpH4Esh8JWYnlIXaR4cdjCVDUHQz0HAQ7iGCho/h9/hehg6VP5vM0ZJ5VgBH7+z8/9Ol+uMx7jNK1YAACAQAADRpEgy4Y81MzP/7YMQHgM6Je1mNGFGB2a1qlZSNuQIYEue2rM27MgddzXofKvdh6IRqT0w/DTDuDBFggO79TpJFMLwgeqTkIzXMKDYYSZLKg7Za9m/OxDMeDRlVSMHVHHv1ZP/PM6Vs5czI5rf9rUXmVUa5fK36K9WXNnWsQZECvJ16QYQwDMDQPNrFEVaMjAgLFY1LmXQmWPA2QgTIhAhJoTPXMysyVwWaDxWoeCKWRTRFlIpyk12qT270rFW4bs3DZNylQnJaCFB1X2ypmrn+uM0TycNYRWLl/W/zIl5VjGuZm5Ivn/f795nlH6piSldmOQih5TtjfJoASQABZEatRt+GqnIUjCI+C3bed//7YMQKAI6U308MpG3B6bAo5ZSNufnliTmyEHUQWCpkwGkSFEmtGyNCSvHI0sqe1pBJpOVnkkyXGINSRM+dqrMtP6qQpaTOJjXJJsWR5RnU+zy7S4oR4qEmuLFmvqEKwArDTCRkrXzoUe8iVU9C3RLeBjYK6mgA6IhbxmPgf5iYTQ2rrBMZXq2zoxVW54o0JgqBD1QONoz5WSwYR4pG+oRy3YquRNjUR1XNSVlB7mJbqJCtFYmgyrQRlVITwwz1ylDQUjYXtic87GWp5+plnS/8qTa7a+3PeM26cNqTlfI1qn98pxtj9my7AI42tehD/QAIiQAAADKYlnWrnbaSKxVHFXxtpv/7YMQKgI5Inz2MMMnBvxXmFZYZMIrLIllfTQyTF92IeiXzTx0tQFJ4uM2T2rCdQhosVlnwOtJW/9SNYmeARkxHR2oj90TngkmceChMxER+1zlNPC4NGoaa3cGZHQLrAB5ijYs+5euMNCqKGjHVG1yNBoFEGeBcEx3jrKVcyQGoMmgN+jYaCSJIEVh6SaFUkmROMh6e66RatdXIaY+MwmrFijh2GApHEUZiQVFIpI4w7UGaoKciio3LZ9xlTOGkjwxAdDp5m4TFioacg8XJYdsM1B2ikqReVdbxdKFLW8Xd9+oPAARAlbDwTNEXm6iPSkY0z0ISomMReOtRCOWTVgpF+I57oP/7YsQRgMzQsyassMnBu5ajAZSZMG1KVapLJZQzyzyUsuPNDalzkpXRKrI+sIsjCzZFJ+jpmPk638u6JrhXLXcOIERISza4get1MtQrO0s458jx9H0Cb3jXKAiZ0Po+ILTyU7FJx0QZRHaRUCSFEwBpEBS7yI8ycbKNOGQgRMaeSubxIkk2m5L8sixUJmjWMSpPlJVpZlx5S7SRyvhJLoVCXg0CsiyHGLSDRYCtPCVzoiFwVFCcFVacmecec56zD3TQlluWYv11ZQVXsOTlSZAVClSucSjLAqnnXR5stNGzACNKAUgwVWxueZ8u/NRo8jnp4o4GjTBdJVYaaxD1GDpHolSwNZP/+2DEHwMKmIEQRgTIAT6CHwhjDAEliUkWf2iWp9Gg7332EhEoeNcoOrd/pBWvwVAKsTBwEBJJXJZpjhpqLFhLr5uFHjYv2NfFk6aFJX/jl+xX5Cgoq6frCVF8WWX8v82+LjrVHfi/pswz/G/aFF8WCq8Tf/ym/4rL/hTKTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+2DERIPAAAGkAAAAIAAANIAAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=`,"../sound/cannon.mp3":wS,"../sound/chop-1.mp3":TS,"../sound/chop-2.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAOAAAPTgAiIiIiIiIiMzMzMzMzM0RERERERERVVVVVVVVVZmZmZmZmZnd3d3d3d3eIiIiIiIiImZmZmZmZmZmqqqqqqqqqu7u7u7u7u8zMzMzMzMzd3d3d3d3d7u7u7u7u7v////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAR+AAAAAAAAD06mbzd4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAAADGBbQlT2AAIAnK33MPACAAGicE4Oh0f4t4asf66ELHG0pw0FBEgJwCYHyfYkCADQRDz7nZmfv/00pSjCxY5wglwffUCAIA+D4Pg/iAEAQB8P4EBDg//w/lAQdv5QEAQBAMA+D4Pg+BAQBAEIHB8H6CgYABRICQSdkkkkt3/wAAgZYgMDVDBRNFCGCLKhq4lbYWuiXt8u2cGczAxGE6XE00JWjoPhoFsMkbqRUY5jRLAT2jL06XpFXyoDo1VURWmGyn6rWxjZ5n8a75XvqNdn7++Kb5kNmb13tSS6//cJ7VzrxsazSJJr6xm/jKh0uDIadVaqAALlAMADzeJUyEAF//tixAYDjoitTn28ABHfnKhNvSD7AFpIGGy84JEQCDjIOLCRZoxArZYYCaBDYMCoKISazPWeMVbZHpHOUPm6kE14q3zEqbKjjP2bvc5ZVwvVe6wpt6z+zj/Lnec7j+72srn44Y/+eeOGPaTtVLhInER42srNP55CokLnBwQUgA62GVyhhJ+AScbCxwfBMECUs0zEadGQELmMRIMDbP07OK2MieOOoLKB01hIQKAAeUTCh6YghDLBqsiDT4Eh/J9qdAcAeIJJQNkeRCMHjNyRww8kZc63F0SSVbLKycVxvENLf88f8uZP86LWx92RjekMfTpXdN7VAAC3AM/JQy6PSJ0hDIwYx//7YMQIA444nT5t5S0B65qnScyhO4/In8uQjmYSPoAyqLCBbKgoLGYIgNFI9SARUleAC3me9S5ERgi3GWNAfx4XnVtkLSbMtMg6HzAAjVzoVC5qa0bE4qRrP7GTmyup6uP+/GWUpQLjPwPtPi9p9ETMKhouOamm8DHShM7T0y05zEoUMVBUSFZqgqmASGZEGzcgeaZxoieByRnvG26DvQzEr2KgZjBMjeNYeNtsqsnKyNrLwP43Ws6L+NKhcqfmSSmJ2MgkFgLCp5ghigmEJXdYosexjJU7c1B+ddffdrzr+9fLaTjcdXWaq73zUKdJPu/aAAC1AM5izrOsyO5CiOGdJlgCZ//7YMQJg474pzZt5SzB4pPlzd0w+HlAoaMxG3bMcHU/jCiIGFRhKEGjmn8aIgeQa0I0mW8bMLHrsZbBqNLMIeSdCYZFwMAwFiVZsAwPGeTJKSRnDC4rAZImIQriaNXZLKXPWa/8tnl72u9Ed1hkJkA0PSE1ewCrPVxVwAGAhlmhN9GO4DmP4IGRglFmDEMqzGIIxAQMk3XIraDuZbkiimWWmSthFAy6oxYo3IISbrVMSABRZrysKtocNlabqCqfMRZzKXzHCEPURUeOaEA6Mg6VaSRSVwLCKQSwcuH2s2ZgRz9HunaT1nUoMGXFfUeFkdRNVQBeA4BDTfHjMauA12wzYAKMvv/7YMQJAw6cmypOaYfB6xSkycyl4Qg0IJgYCjDEQAgIttKDup94Bn652YIYBAjk4YgSGjxoBDkwkfRYAlKgnS9edgSmrgS5y2oiwF5x6DQwDCrS5a7Bqc+On7ksqsXdyCs/DuuVynzlsejpBo3Z6c2qtdBSiI32VgB4BsN+HV/wYIE5gxZmWjGBkkDT6ZCD44TgsAzB4QBwYMikc0UQiEGmpxCYaNIkKTHnA2ppTmmIHfgot4GSEJSmKJzlw06j1mAG0GbrTFlfzJN09+lSFTehVQiLQAJHV9K3ZqqTFoXUtqkt+zrmyGAgzesQr2DKs/Rb4gAC4ADOUDApSNBjowGQzAYDMP/7YsQJAw481yhuaQfJ5xOkBd28OAAgSQKSZuQRgASKzEDPDg6wbkaZqgRcDNEDCoVuh1tEJlZZSYUxWFctMdlyf0jh1pyz396IosoaHpZIjGlSNHDjxgTwLM5lvWbA01CnutvSvlf4fba5+Z4eN3ope/s6jAwabjEYE2waEbGzGgRJmZAZjSsVRgwcyIB0xcOFkAElht7sYIJHJkhoiUaAAgJEaWEByZIOoLAIhyMsHaADzgRY5BMg1CJUSJg0PdGzRnqTV8u7PHqwdqhVD+mtLmNi97WjW38an1bWYAKiookK1uNv1JDmTeoW1P9FAf0DYhsOhiEy6JAUOGCBYKCEIjAFRET/+2DEC4MMsJkoTmTHwamUJAnNIPgJI9qWDqJkOgA0x9wUsFQY0MhgJZKVVNNZb8EtIgViVe02aEw9TU8hZk4SCaxvecv0KSjEOl6jH9I7iu7pyIxRx+8zIOew+enVE2Nr0aaQAkA2qnzxw9IqsYvExhEFGEAALGZMk0IYwJoxIt/DBlDFXDZphlEZkeXYBTsWNJAoqLTUVQ6KPrALCLeWPStYh7H8adosk8Aw1OGvJHDBIq2OY2x42O657mYRYUmSAimTxpt79bjAJE7n1gQM+QI175BrvGIyEHCEwkEwAERCCQRSPSOsVCy4htmuWWCTSwBg5qrA5UyCBADCUSFBYEXcjQ//+2DEG4PNWLccLmTHwZCUY0HMmLgC8ok991gsHVLQ27wkcnapHFtqiCRukDyisebr98bx9t/fz+VM7V1uiJxdVZmLD19tY/xYxHmTd5+IjSYGBxhIIAkLAwALhFLQACbgVBQQSRWCIUuscIwH6XKDSUli6qqq7WlKcPTAcTfl0AkkTG1BqrVy0EDp1NDP8RQfUn17r7Tt3mZOr4WhRM0LPFHmhrZFiyqNr2Js1zJUajOSgzG8nyYCQgIBIMjEGQlkxi4kzFiDCQaGIeUAZtqy0QKhUkSlWOKAvmyFNqD5uUxliYOgAwkciWVnJSeWEn5k+SzCnibO2LfzURjVL2H6jMYcCi//+2DELAMNFJ8WDuTFyXkTI43MGLg7b1oFfvPmm/xP/r+rBR/70ACSBaaeH5kyBGQR0DQKwFZKmzWi38qfSG3EWmVaoUC6BbYCcaQNa0w1xG6NtQOjFr8YABwNuVzN+D5zG3c7ntaBjFTrNMy37MhjOlB0fQk6ZmUGmej+iL/3/o/0f9gAAKOOmwwkLgEkSYjuOgNCGq30rIX+ialUDtjAzzsBayC1JL2prtYrYjLpwPIn2vjfPK4sdTzHQyq22IyUmWZUlksb4YCIxiRzz9LTEJ4RLPGIUVbUnRSY2sN9yv/o6W/zZ3o/GWF2IggYDApWkHYNZmvNxgtuiShd8wHP3WELaZj/+2LEQIPMLH0YTmEl0aYXIkHMLHkrOnEw1iLO1GJlwA3IckSUPKigsK1B91F0zYnuVNs6cTOsLWOJiG5RrkHITG5qFcRHHDpZP1VKXXkXepLMRoZfoEpjrqZiz69tNwACAJR+/KoyZmABUEJguOLBypPZOmifpcDTC6kpkTNmntGVisAOeEBGHnC2dzP2lH6givusyvLTmIQipFHNS9caKW616rRY1wEB42MHvbN1YYKR369P6+iEOh+2tyBAQCQLTcRDHchZGs1h1I/zxQRVqxh9mCIksRYxFBUPgGWya409jbXOCU9WGZAT+LI6MPcfCEmHVzoEcWCkNYDIn01ec19XYr9V//tgxFOBC7iRGG2kcMFNjGNdpg3QbWpNUbE3//RlNCoFUCikmidhiKYIqrAsZf7jWbUoq260KbZm5KAh4TEYWw4kxKh2XQGZK7EFwIwZszGZLG0c4WxylCgMAYbCCppLbhSrbdu2ou/+/6v69ze7oOx4DE1s00QDhZvmbxJG6gZrOQUsVJBy1KUxZIvR+00XdiusKsYWE0UWhyPlRDEIYFLN0KIkuQvKLXbwUcc+PuSGwJqIsHJlIjLMq6pgs2Mj3SGRqRvccjekuP35JxcGAEACQRIdE0gQcCBuAF1RCRxKWw5aeCTv1F3fg+LBbEzZ9iCubGnXaHxg1/HNapJyzfXpOSP3//tgxHKACfiNIU0kbIF8HyIBsw5hCqvGAismfaeHAcV0MeQVCm5VyIyml0X/0M1M/s+/X1o1G0yKJD4FdoFDI5KYgEAS3koSEgtK9LFni/1Nm4LcWIIDSyLuype1OgvxyNUObG2aMojFLdk9HVnrntLpp6/GYbtVMn3huxnBEjdmZl++dr2+8qVcs6enkFbdnu/s53J/DW7l3Dna2VS7Y/W6XPLVrljfOX6tXPHlenz5UxvZWp+9jU+9////jey5j////YsTlPb7YBAH7U3/+DgYB9AY7av/RM3v7fSwBicIAMPggCYfAAEIAAABAgAAAx4kwNDDcmTTAEAItTqxHw+35FC8//tgxJMACuR/FvW0gALDpuHDOYAA+LI8Pb8WKZRDa/xPQU0ABUDKARX/gXQ4QuoKyFuBav/wSYSULyF1E+C9CNf/4koJyC0ifCNCNGKJd///JwwxLJj1HwukiE1E+C7f//+OIkR6iWkkPYYYkR6jCkkPYYYkRw/////jCkkPYexNHqPUnD2LxiXUVJPmVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tgxIcAEs2+/vlWgAAAADSDgAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV`,"../sound/collapse.mp3":ES,"../sound/done.mp3":eC,"../sound/hammer-1.mp3":tC,"../sound/hammer-2.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAKAAALOgAuLi4uLi4uLi5FRUVFRUVFRUVFXV1dXV1dXV1dXXR0dHR0dHR0dHSLi4uLi4uLi4uLoqKioqKioqKiorq6urq6urq6urrR0dHR0dHR0dHR6Ojo6Ojo6Ojo6P////////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAVLAAAAAAAACzpj7yS7AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAAACMgBa7QRgAJuMi5/HtAA+0ck9AIAAH5QMLE6AQBAEJQ4XHS4Pg+D4AxODgIAgCAYid8uD4Pg/OcEwfD/1g4CGoPqBAEATB8PxAD5//4Jh//y59QIBhmje6Jp1hDYiKegkAgEhX82CITr0lRznmPMcAL0TcHWWAqR0KMeCEBDDvPKCfCYjUMKM6KqY9jQYg8w8FbGpZqWkOYhDhIReHAOMepLBaR/PF4xWXjuSJaYrqWXVLXx6JjUiQzp5o9RwpUTVMvnTQ1YusmTCOUES8WqSSZE11vrNE1Kjmpf//3/9SNSbaig7/0S41ATNJfq57WaLYZ5lXUhEAgAP9tMxXD9//tixAcAD019Y/z0AAHML2v8xB54PIsQ5jebTdW2U9c0alMxCqkD0HKfebMbslpbk1Voxspqp4/+YiGjrao8bru01W47NHA6HgLCSB1Cl2kXIxv4i59hcTCm+ut2KmWOaY/////mKiVtZuaqd7ZRj7/ewkHlyNfT4mLYBwesIr1TMrDoiqgiAAABYQPJZCLg1gIYPRIHk8SHRXEZBJyJCs91oZWkppWTmD8PjVgRGgpiEvGtUz3ZXUnzwsG3M1dnxDh6LiOI5QoKUoqSGjiquXiR0Rpdt1oaSaIpiet3ORWmf/+Y5x6o+9XZr0O35lSz/+wCVSqamIVzMhAIAB+iF1Q8up5QS//7YMQIgA79e2PnpVHJ4i9sPPQqeWMRznu2qscSscbtiopQ6GRuSpJsL3UDC6OycTpdiM6Ums75vz5fpKHYh5WvdQj4RRrk8vZckJFzTTx6ZIKL9TdLqeibvU4oYMWIXJDd8xT31//5prM136zMx7GelJMTlk9eaeGReTUMruimIgAAAHvGPY3jsiGMZQ+DGWVlSoSu0apYkKmWqJPSzipTXbHC0WaLuYWiQMm2bmY+i5FezeeloZAyxgjHQaosD1yQeIIwPRAMElRUQq8z131TM1mMsrV55xGRTFU50v/+yGq3848lelbfdVYsiKmrbAFToz91l3hoYzIQAAALJEMgFkEiOP/7YMQIAI2te1vmIFkB4qwqvPYWOBcuCCTxIiBuuEseVjFVjCFBHrr3vRx9i3L4ravEmvOOOm63tDU1Qqh+99KxQ+S1uiCEix6yCwIMAKFBoq6SqntTUs18tDiAL5F9eqsu///5liKNfM1itZf81P/mFPMs7shmAAK5lPplEdMJVqozEKN1Sn8nmtDTdVrqaSMrZau09uTlVjzril53L1b2uvXnddptNtZd25Xrwfvy7vNRL1LS1OxrqGVhQBrfJcX33K1schEMhtTHCQGKiltdmMUQD7uv/p5Ua9qu6LWSyU/MHCiQqsOjJqlqZkNCAAAAAAts+FfCtQKlN1URVcvoco1YuP/7YMQNAI/hX03npLPJ269pdPYeOGXDy8BmhQavZlbi+UiVqBwJHhDCgeXtqcJtTVi1srZRLkyIkeWl6bZaal6SMLKCcAJxUEhgBwqJ0BCBJ+wz555wXO5TtlL25MiJUNZHZqhSVldf/+Uw5TL6TX0uf2qwDTfx69sPv39cRAA0xHLqrTpTatLqTJPqJNprNFArmSaePHhvGl6yhp9MuWrT1clMTiIpHXTr2Wa6XcjijbSVdpmPbzNGrvO+niZ4q1Kt2l5ZClKFw+1LDDUCWs6zHT2nNsOlA5RsdTNs5rH///VU+9FZktRDs7uazt/6CS5HWXMyAgAAAB7r49EgZqgMDsIheP/7YsQKAI81e0XmMLHB5R0ndMebwMjEDqdKkhNdSwXWvUxSs6PaWfMn3kF5K5LRyvvG5CusvSXeZheTKoUtjxZu9znLFsFcPvVtGOHScGxcUgAhwdUYaquvsiJWRdrXESDw87PzO2c3//yKKjGZHu5hal2u/mrZL/+DOXPEiAABRNMfHbwpJhCERevLTAXkTDlNeE9ajlktpmiVctEp+x4sBoVpoubWyZJVlbsKIlx6StR8Uj/TE+JSp56jxycKh5WGRVPT3C4eySJqfidKQR0eCedKVUunr7fJNpUtvy20KqrRLAolCCix3/hkRchHCxvb/EsXa1wgAAFkyeMhIgvYHawkF0f/+2DECQCNuOU5hjBxwbCc5hDHjqkjksk4kpHnKmsOc3AxWIpGxlCnHYTw8GorHSM72i4pnYkuNMxe4mmtUa1bF5SbXOWfOF65GtLN330UBJEhSgKDQDD4loPKEOn01aKSd0cVIHgIGnrCawEeIf/2LBbVsAEzfjhc9AXVpidilJKYXmWoaqXnHWUzPFJDZzofQEJKGKPUoGWLaE9envtaRSub3Noa3UlnFfbYXpVUruaFHisk7Yu40XbdHUSYWl5KGqVInRlmiS1UvKtO68cMOMe/SNwwIEYCNTaLZAAZIyAAAQaxr4+6tDLEXS1ETilaUYy1c71i6fX9YeXSuQ5HlCXphUb/+2DEFADM1OMth7B4yYuZZRCXj8Gwj5WR6pEokVLnNDMT05cwyRLOeWJE6Fzy89/bSvs3Vl8qnpeaRk0PR4LmHAhH0fWa/Z1KNL7NBIoVOrNmgiAJFWQD/9ErSq2U2LExEColIZkWtkLtjD0uCLBMApQ6dQgFAkaFxSZW6yIAz0zMyVJ9BY+zEiRMzSJkUZFnpoSQTMkTxKAbLKdpyJcWYrl1Dlt5aZxi0Nc3+ymzLb4OvI1+7bqAAAACLO0IzKVGGsIQ38OcqzEpoUtrzZ4Kmw9yJVayI42ysnBpCRHEbD0MlatMysqo2SgkAoKjAjFBOOCYKjRRGxMy1GV3TQSEqA08ClT/+2DEJwGMFM0JAJkygWciWEQwj0BThJhHlu1/ZqY7Cn17af//q1SoQEE6csdyPyYKGBB0eVgYJHIyNWULH7LAdQ8mstT5GX+TKssssB1D/yZrL1goIE6P2ZF39WCg45cstL/ZWDU4sVFA9lRZqhYXDPfiooHtAxsTC4j/WKNiwsK1TEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2LEQYPAAAGkAAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV`,"../sound/hit-1.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAOAAAPTgAiIiIiIiIiMzMzMzMzM0RERERERERVVVVVVVVVZmZmZmZmZnd3d3d3d3eIiIiIiIiImZmZmZmZmZmqqqqqqqqqu7u7u7u7u8zMzMzMzMzd3d3d3d3d7u7u7u7u7v////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJARrAAAAAAAAD07S5uQxAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAAADBDXWNQUgAIKoKynGPAARAAAVgSzGMYFMYxspznOc575z9QQIECBHOa5GKwTFbdzXRznNdGKAQAIAADAYJMmgQIECBBCEEaOfUFAoBAMBsVk7dQhC4Qhn9zRoEDFro0aMPIid/lwfE4P/KHP//KBhVXLAEAAAADPCM1JIufDzBzMw9424Hi+RiSPipJ4UD6AdLxHN0SRuQ7dle5KwAGRrJAjFbyKoSrWK+BaJKXFfZYjp4zLTRCOVibXTAN6XqqNmu2OJdvVh/mUcyzBew4bXNf+ItV2/+LtZWs1WWnza1t2/9vb61m2v71kqB4s/6vlcrUqa+sAgAAqXJ6tAu5Z//tixAYADt1rY1z0ABnMpe109A5jpUV4WIvRfSek5eNi5O0n8RwfYWNKKEA6FHUJRHDlaL7uRp04QZI9oKJeGT1+pUtVm3iEc9FGNUvoSYhFV7X0NizTrW6bvnmExtLVNfUP/fN///6dqQXUVdTCS///9WcNiON84xa9FF0q4rWUlkSKQBJMuIUA6CbkwPwiEmMYnSGmmTk6HZ1sp3vIKsUserC8hCc0pSRc4kWUR6riqvIPqOG9AidYrueVUWsTjWm4kEUI03dipnm55btynIfz8z+DhYyq3unufn5n/C4Ox6Y6A53+58iKusbn19f/rX8lV+kAAAAF2pdkSJCeiSZCAkpseP/7YMQJgI31ZVtHpFHSDB1p9PYbGClRR1mgeg/ts7GwWY3Q9iyS2o9Ux1TpYPsH4nplSElihR9hJMzsJ/p3K12Jp5cd8FIuiJsxq5KyXd9vNuGmespA7dmutLTSqn//+lmai/T/qt9SDkMjwijvUVB8tAWwwAADO1hUlAF8nj1MgnR3KGZEnO2nK3JE2DCU5Wq9eLzZFpRmg5gPJozIpNQKw1GDFSmWQC4dWMkqIgjEGxBVFTDGUOWcsoXrq66ot7S1C42aIYjqWT1c2hNmDlNhxtb5HcA5qMrY33ml88GhCRAztzPQsJNFA3p+RUgNB0yHkexFi/lAAAAK1iLaT1c1MUgaaP/7YMQIAI4JPVdHpGvR+R1o9PYnQPEt4qilFQVAU2BsUhBHQjZEwrUFDvGcIbCN3JMhBllJdDcfaiJcmqLGnSZXgqHdVg7jwxSP2B2AmPy0Ow0Mj+Ze01yLHdsjL+f///+qygg/emg4IfuFQ6Cxswyy1l1Zq9AyIAAACiMLMPAmwu7eXMhUAlDQ1p5Ep9XJlTluKkhBzXoS4OpFLbI7VLIhzAxaYHClUwX5BK0uIhRI1mZW0SByqE6ABx3JTSe27HChJG0pZUCZJSSEXVf8hsJiUkIlZnblpy1aJtEqCNsSlmom4+yEBiI+dd/qWGQgPYwZtqUhYogAAAAA0JkwiTGCfiPXkv/7YMQIgI747UWnsRNB2JvoNPYbUCjYR2rtgTztuUo9LEQJSKEuCnKBTEhkgXcLigyuJS1YfOqieGMBqaqT8pJCwSFsVBcYOxQTNYEpcVGxzvS0vJq2i4rFYphncULFIMIMgu3Y8PjwiU+aSRyRykLbHSReZV/xdSmHyqoVCEAAAcENEAFdHwoBsFjWGZOLiM2oBlUJdzkcDjOlCmgz2VYVSdZXrmr4tHNNuW6Pj+PVPIo70qj0Ma3S2vsxNTkAGbUk6l51caJkdSbm1s+deVicIxtEdazW5b9couxf189sULlM2FzJ5lVgQAiwcCv/pVg0AwAAAFYRgSoApNM5TFRSAfQ1S//7YsQJgI+I5zkHsRxJtxsnJMexkXo4XEMEC4JoEeALhYWcOUOUOQmoh4kyro1pxsORuLai2J81sg/CbqQ4x4zqOBGME6mFFibFIh6E225Ya4kU7o5qvytlR0UmBAhMxDWElDRM0HE/MA6JL7lptmBfG2KsHyws1kn0SCnBooS9AAgSgeF4BgKl0PBSOYEmSLhFF6QLgJODbDfAPC3CkogW4HMI1h1ZiOysfIVn9erc5XGxdDIGZVtpLufH4tD4aBfdy2avTLnXX3tWtL1xbUpEzbZtdbx1SMrvWpeWaus+27XPZrB+WRS8JgEaAMRIAAABAwjDD/G6cx/nstIiM8ONVJ9HFsL/+2DEDQCOGPE1h6TcSZkZJrT2GmBu5LtXEwTvE2OFCS2OLIh7inmQ7Fa/050lO5WqEtFSZpLn8BInUZSRLCevYyTK9w3eaJBWaLdHFrDBuPOD0NQH8jxMiOxT9zhajIKtKdiN3f6+63MnpoAHZAAAFAIBMUoSpGoUV7UcqkbTnblouJ1O0ypE6qi2n+hRrkmOjheWj7ozyY2I9ZSgaUvCIFIwhaKcK50sLRxRLnJm1rwH1gu36M90BZUJpn1fwaHLI127d6Ktx8spZoUGGkEwr5AgxoAAAZCIQZ4kphq5CkmnkWfiDil1QSrQo/z8HMTqYgZCWOQJ45Pxx8uCE8aNU46JJMT/+2DEGYCM/NUvZ7DTCaGWpbT2JmCD0SjgWtJHRICg5Hi4iK0x9+QfrR0fmgqLU64FiAUJEolG7hwo8FBZq69L0qf6wj/bFmZZtARuoAAJSRAtSmEaEdOh/uKsmWdLErzIRysL7FQpULIJk6loktXEhte9FS612WGmQ9OCyTg/IC9vjYdTswuKFTrr22byr8Kjm7nedn8g1TTM4WUDQaRBkXCgGHiVZ06mqfv2///V/9H6ajAABHEwgCSDFOmncmrUdhvGIQpl8AqJMgVsVWZe4jEl7qYJGqZdg+llyxprAbD1sSQUqRw6Igi65k4IIRj2GbRyLusb163QNOrljmQ7VInPhPv/+2DEKQHNQMsirDDVAZsZY8D2G0hFoBQpCjlpoKeZLRJo50gADD3js7f//+2QHqIQC/BzSUgvGlWsbIZ5/IcHYiRIQg5gAcgiFeSeQkJlzPHhvI1kjPpZHGyGMJyxxch8oUnXuVwFVIfwrgsEqATmK9A2sdJUWxOUg94+eXmiWSXmR7Ig0Kev0Sr7LEQTCDt6w8+qEs11JLAau39oQiAYVnmqNESbCMMohCYa7AyVOaRE1VlKiZP+HQFmNc+HsBOJFSLz1boirEsj0hIKg0VInW6gaI0/y3u6vVutf+rqpgpxS8Y6WqWo1TpT0CoGSSWYVLio6DwyZfY1WOKIC6JbpoKjL6j/+2LEOIAJYHczpJhuQXiQH8BmDchQTcoCGTpEyAYKzpUrgFxUiVJWWNCRJV4VAQ4GiQaUGhKSpbYJfhr1Hi2eZc47KlfoV6/kqlHaCtUDgl4SM+UZRREJU4upOCaxUZKI2H5uf//NisqnV1clSx06EdHI+2GRqwUMCDo8soIEDhoChUW+ZBYWEbEuLCxoGRV//gIJC4Z/s/+AhZlYqKH/4uz+pUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tgxFwDyrCk0iCka9AAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tgxIeDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tgxIeDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tgxIeDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV`,"../sound/hit-2.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAANAAAOSQAkJCQkJCQkNjY2NjY2NjZJSUlJSUlJSVtbW1tbW1ttbW1tbW1tbYCAgICAgICAkpKSkpKSkqSkpKSkpKSktra2tra2trbJycnJycnJ29vb29vb29vt7e3t7e3t7f////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAZhAAAAAAAADknINSKTAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAAADBT5UZQUAAILnK8/MJAA9ukVoEAADBAAANTMd/88v7v/9/6IiIju+goKCiXu///JYdg3BueQAuC8Pz3d3/+XF3vcsXF3uXFBQUMpxcOwbgKA0MkXBuDcXPMTcXFxcLA+D4P/EAPg/EAJh/EAPg/w/aEzHNPKEzsppmgAAAA3NusIqizBJCGoxD9OYhM6k8tyl5dli0MNyUISQZZIUizKJsCBSTQ+NOxZlpZJlVYDhskRvvCNeErZnvtKp9eJOhRZCsv7O6T2a+SlmlPLy/u14L57/itqz+qACVjj4ZLXhJd0Cua2UeKiM2Y0jizc3BqKmyy1ieUAAAACagOgUBpE//tixAYAjdzzZVzDAAHfnCw09hi4AQtgwEOIyHY0iUmK06Fg+nAtOEFYC0V/q0ZXsOscSaebOs1SUspmfW2d3FYWWiQNJLOWJTMZYdiSLXR0irKTQ6OGXFcpWurU83l+udr9f9Ow65jmyNIKw2oCjXnnyR+aDowmTSWmAADNU7ydg/bCcBILhsej4UgYqx/MaCQvYZJKYtLGi0/LNFOWzpbAbrHs7UXgMTajNLVeBlXUGUmhCtjNSSGY1pGnJLFlVj6RB1ETQyGGuTQ1E8ii6uUAFIUF2hIwAmOttwLmNQNLYpS0DhGVWMlagmWNCgs9zj5AAAAK+4VBzElPswhJWQJB+CgyLf/7YMQLAI5Y3V9HsMcBpJvraPYZKIlJySSnH1JfcAILzQKbMJW9W090ZaE1x9jkf5toSozTVkpPI25Y1M6C7NKkJD4WhtyadMOv69krRJVW6V2cxgYIRKBRw5QVck9plWEnMjBkZ4jCAUnR5KJmB0sWpCGYAA32FMEfCwQksBJmAkLMUbngeKkIvXqpZTL+PeNjHLMeXlyd4ld2mlaFzbyU9FLMuJWgcxzz6BswCtWEiGnIqKOA2KMO755EoWUgky4LZ4EJHDwi+vNf6qwDr6egk+kgTFcWUMNjkAAAAFaYZhClK04EzUzE6k5JCOApDYE1noQvKBYXqDc5K46hWDbRJEFKRf/7YMQVAI/s405sMSlB9Bwp3YYlcBsWSDRtyAlKsIFyCdCoecKgtJ7KiayOCZogXo4IxMTLLBUMhldsUi6FEQoUiJKhpmEm+hJURZ6T82J2Sq54Uu6AdPBupqv62r6b36IysK0tdUPQEIKgwAe/UtodBxc2hw29DILD8vuWTkJVA/DyN1KxSwJKVOOw+EYfTZNeFb61pNEpt5COZky8iExh+EVYcQsqsP8W20PSKcHgurEqwxJN9zdNqTTql5UWbnDKOlULrRPJklXCxKMECWZufadsEQUPFluWKHtIoPco8OvJIrJAbXWgAAAAAAABUOE08RNZkx9uyzCAaOMYd6Jg4TR/Of/7YMQOgI+o5UmsMSuCARyoXYew8CWLhJNTwBwSIBKZOROEMfjNa55WdZhYaRjSfOl4lKmRtEoRLSEhrIvEdqJRRvLrh5cBQMuB1mzRxZtGRhVoiWIGCsEiKnakk/2nFLaPv9RyWrLPjhUihLIq1bsk8ygTY6KAAostLOR0TH9LoiRBYabZ06h64PgvhTiAsg9K5TR6j6JOoY50oVsW85FCg/114hoaxLcSCcRGHT5YSkpxRx1cnOSmTAqgVqDB1DBuPjZofpQbNssl9ojiS8TFZ6Pxr4lHDEbfaiX/CibMePvZiZup2uNtB00bSnnvnWKcTve+hQAAAcJ15R5pMtHBZakXef/7YsQHgc5M6UJsMSuBv5voIYYiMD6iT7uKRR/SDtGJRKfEQdniwkLpXEg4JZUactJylucrnHkgYIV3qMGte7UKeyODK2qCgrpAVKaIVCUdiTF9EAcCx0GmEyGFKuele01Oqnmm7yUjVSqbcnyLCn/4PCYhBcYtfQgFYbmWZBbcUDnZaircpu/b84y55YtOunQr1xckmD8JBsNCGyHBmiJSyyv5MnzxhOgcdnYncnVQ/9zzG3lh3Wzy042ywun4+h2Q1jyRPUmjtYCAWHMe0zeXl0tjFqxksexiEoJ2CpUBBXfo+RT9uNqVAGQAAAAHCkUPHYiIEnR8OEwhwKZmRu0mfhbEqnj/+2DEDoGNQOFBTD0lwZoYJ/WGJHiZPle0KQfjEwuLGvIOClvnaHuL9GgRmGl0axycG4lkSnVmin5KwG0RpcthGxNERBosJd6yB+bG7tX1bOfVbdbvmJ98Hm2JFfo/Yme9aAADAHhHkEJgKTEBAiCOciWUSWKDgFFVS00DA+HlwMzsSLo0QqF9qUrjduxVmpTl5tkpyj71SOS8dZjPyZQxXDRonUMStSJRo20QsVOewX+bG3CwhCpM+ZLBshDqFpdGoG182F9v3PUAEgAAAAoGwJSmBKvRYIWCFUZypPCCfbOdxzp5Q0Ng529XktEyPBmVDgiV18jsbt0b/JPOSN1IEMSq0J3/+2DEHgCMbNE7TLzFwZidJkGHpHmpmurK0iaokBiVQWRMWiHTOygNpnK2cdq9L57kD4wYODox9R5tH/KrkCpzF8XSQBEIcRYEUMRmXA9RzkoHiGeaJxE8PBRHUJibyWDZbPjeVaaactYDMCROVrTDAICkMmebMZJEnFS1kmcnKaxADOJq4ltb9i55QXfNbU1WUEJvWqd7ntTbNktN0fOuqt/VASOKZmZ4nNlyRbJ020fVgT+XlaQpDSWMBdg2wh8ycQ0sUYgx4k0VIVUKXe09ZHNomvEk9khQIxLJAKTKmP6CKNpf7xKuZMkM4srMFZwpRFIaO1YlMJz7sTZNPlWm8nFZtyX/+2DEMQPNTOUwLD0pAZKcZcGHpHmqB4RJAJJLvW6RCN1wV0sgjbOLsGE7MkmB1D3NchKKJ6TJgJDFVxDzhIOHCIjLQWYh1lU5Wouow0ybQ5DhUnksCqa9nBuK0HQQbjL0KdoCqpnT8KXgbUF2IoTaCTcLv/Nj4K20teFtWDKHnHn8DOAAgAAJyCHVERRoTXFn06eg5AnUOAyPyktLIgjqbIIlJiyi1LfXMeOXJlp7o7MhJh+qFVrStJGhwIxvQykRqdYLpIPjGGSgueqER5mRDKPIgqNUH2gHpv/cz//Qvv6WqFA7LwOEkqX9d1rzvOTTSpHJbyXFFTvQoM0V86Xj7SqAnCT/+2LEQYEL8NsxTDBnwYadJMGTJmAUeshzd3NI0lRHF27vgEeReoWSBUUojxOxbUE8cOr5GU0ytrtoUMWsaqClSZeQqIpFI915LcWevfQrCV5G5CoMECQZERWgP2nGv9QBsFtOa7EXYvwlkGn6CEo1ika3TPF1ZhRkFkdnHx3V0MMwrObyGtRBk0suSmEgIlTuEGCRh5IXKKRx5o9KiOih2OagxaOyeNdCIn46NnmRCNMcl98uSfwgAgAKgVFBMaX7msRStpBBPSeDUVCOvVoiMIKZ0rH2fZCLKa0LlwkeejNpPANvNt5x7zs3ZJzYZI3cCkEFlpxzwxKuxhjIClhPpOlzBw5g//tgxFkADHzhJKw8xcmHnaQVlhjyCa5QfHCoNsp0GZJNERBp5TQX364oEAAJQgyEsmp0XZTpYpERSCRTaHloKnS4lcFp0vSGECjIMNQPT2EZQR3ZjHhHZwqnmmKwmZOI5Hfi0N9zM0t1HPBZJWd0PpSyl7xOVuk2I5jsVZGiLIYRmGMvRW36Feqm7V/6ABdFDEwFL0tya9PREALwqGVASDRr1FUUiklZihQ7FDiJFqqGX7ATH9CrGZQFqpUv/4GZjVv2bqnhQES4FQaBo8GoluEpUYDQ9wlOg0VPCXbh37SrhEs99wiWeK/ET5W+BIJQ6B0LgvBQOxAKidoSKAxAOQQ3QTSI//tgxG4BDIjtHsywxwF+FaMFhIz4K7d5Kr/xpt/kqr/XTTbtVVX100////////Kv/tNNNNVVVVdNNNNVVVVdNNNNVVVVdNNNNVVVVdNNNNVVVVdNNNNVVVVdNNNNVVVVdNNNNVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tgxIQDzSwoogYwxIgAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV`,"../sound/impact.mp3":nC,"../sound/music-aufbau.mp3":rC,"../sound/music-schlacht.mp3":iC,"../sound/music-titel.mp3":aC,"../sound/order.mp3":oC,"../sound/pick-1.mp3":sC,"../sound/pick-2.mp3":cC,"../sound/place.mp3":lC,"../sound/refused.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAKAAALOgAuLi4uLi4uLi5FRUVFRUVFRUVFXV1dXV1dXV1dXXR0dHR0dHR0dHSLi4uLi4uLi4uLoqKioqKioqKiorq6urq6urq6urrR0dHR0dHR0dHR6Ojo6Ojo6Ojo6P////////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJAL0AAAAAAAACzraCcscAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAAADDTTWzQUgAIEsi63HoADgAAAAAPkQAAAAAxjGOQAI29qEM84IECBBCEECMjFYrC4JhsVo2IeaMjFYrJyRAghCEEAoBMEw2Ttz8ITnOc5o25whCCBAgQIEaNvahCGe5o0aMHwcBCIIg4jB///yjvicP223JNJJIAgEAgElRyCk8OdRKXUE7U92xBiRqZpyvR2QGw9SugIg8HYh2OFzw/IUsQpmoWSMOTazKZPSZIsews1DYnr4ZJp0pi2O6vmKtibVqgORRyYnlJqOrr6V6JGS1BgHj04hUldmn//H3Pc/zoprKbCrE1f/////+120TSj+DWqbHdWIAAAABvu2rg5//tixAaADlzdYfz0gAHSLyz88YrrZksW8UpXKxmPCCnFWdK0txg3N85yqkUdgxOSKMl8ptZiScaQaxdvjFGipHqkY3BO9u/scbjkT5hYgWORcWHHN3rZhubZ7PWQTkcYRUCgXBEPkBtCv8x8/2VKM5AAjWFSp8akTAYy8KrIaEQoAABOFtRxyCZthezxJoXobpmKxsLauy9l9Jx23LG5tWI18brKuo062/ebh9hWjqIFl+lNMG7g1NhH2E+QaOCGFiw1Ugp4YGIGDOXekFaE+hUuEVPuJVBDOiEM9nsm39m9G/0/ScnpZ7kWCOw07ruqqnd2QxAAAAALia5YjE8Gh8NaEAKSCP/7YMQLAJAY6V3mJNHBwZnsPPMh+EQA/H0e0Q9qMOuf9g8lhG6JGMRpp2OadVrTGTOnhSwishMjtE0+YMFSiGCxFNFyxMjLGxSjmdBIsRmQRHS1rEw8iLLFmU9uiyEopnASEsRkvmiUUDhbb/bIgNy2ZKIVKUXUDSnlwOgBFc0qfyJhGQwAe9NMhOycEhjF+XJynsiuiUWnVGpEmCEiR4SFJOySSDJwaSV1b/T08+ju5zwbQGx9aTin9vUPJPKFH0UIpohswbIc0khnuyH9sYwqAQKDQaOBIBCos47eJXeMvXUymxQ9Z0yRsa1VoiNkCtW7WRpEAAABObpaAkixqkyTdXy7Kv/7YMQKAA8xaVunoFPZxZorNPYY4xcrI9jSkXmhtQ2DPCV8CmF7fPaiLSQ6KISUPtTzXoyMSFiURcPmmXl0aiaheS5YQhIWg8g4MiyKNNIHcO1s1VF0w6myW9Ns4lDlschJmzXW9vVE1+vVPVmj7hmBDmdjBT3nk1kby++NpEkAABSUu8N5tFyHSJurDImAurDovFwSyyytKTdLBFSyWzKKKSFdGErFJEvES/aN05hOZTRHub1nR9bqeFUUYsTmwnXMLw04jtvs6g+BuAxjC29C6YqlUFf/fi+eC4qN8aDrfvJRQUqdI/u7WcT2CWuVIBAAAAAJv4jZBHCryXqEayuMasRHSv/7YMQMgJAA60vnpe/B552o/AewEMjELNhFgs20y2awlZJTErqJKH2y1v0hJ1RSmSgQ0kTSQnDYb0vBonfbnALImKoTgJLEegWfQVTh9spVH2zMbhOrT1bk9AclSpaaZcwIjN8bZo9cQo8KXeaKmEU+phT9jtbPAVMi1ugGi3QxEAAElOzCBDXRIqHUgjYdTUTDKFhwrPI/K7Sdey6tpRI+15DfEoglZ1kksD6qVK+HZG9MblDsmEw5Ny5EysK578azFi2B4hkw+iMSuuGkfWicWljMKJNQqkhuEsnxXY2CF2dZu71GWn13nD15JX9Zfzdmn+271SaZhRMAAAAADDHrk/VeLv/7YsQHgI8o6UPnvS3BxpwnvACwAE4m8hCPS8zei3aSU6l1LSK9iK7albW6fUSnyzQHJwjafvYitRNJ4rtSx9xGxyy8Kp8X/cTvYlHU6gcFZlQw2whDLJdAOE5tEqTGGDYpBEzZKwkJiaKuHmGi0YktSgiAQoeIlv+gXo6wzUSA2hjMQAADRNaExFPzAqukAyHhcXT1Ui5d2XSxljjlhWmq4Y3vUurtfXpUuNHy1BPi0V6qzlmJSwWmyVdZHqwpGTdzhWlEk7sXTA7KSUEWkMYF9C8eh+65UKzDJZRRHTD9DlDcsm+EMio9ZoXAotSr7Coi31kAAJcBy6tHECoglYvmSlJS2lP/+2DECoCNGOc5YIGACasdJlAAsABxiO70k5tV53FWNOXVqRpEYyyTCyeFWpWll46ZHe8bBdlObxSxKAWXnUx8tKbKg+VJh/ZLwVFt07Ky2JVYa0IqsGT9OWcoeusvzWp6XrBGC2NajwQld0EAVo+fw5dCU6Pl4jPrh6PEw80uj7uX66hv4vQkG6dcsutw9rU4J7w/I3HENOMIkpKMR4H4SSAtPnbj2THzuipdUuCW8O4+nJVKpIPkMnGSFCZJTk3WlVTAnm8N69ajcsNZSWjQmejYqgUmoSAcPCdsXlgo+vANIho1yOE5adXsJ7iWkqcFpIPQivjMezkiKOOiGtuqXL1RNLz/+2DEGICNdOssgJmCyaacpSAXsTmmViM2JBSIKRfcxv25lFxCJ6ctLgRdRmCQUsJhUekEISwSTIGB0VyxUt6ZF0wM01obXW9m9FreJzWf4AmIBKn1cWbeVOpmNjvWirYadRIS4ulJEhP40WVUkyYWZGq5VLSOPC2htGpaLZyQCxCCFh1EpMPQbk81UuRtGCaNppMYyPRynPHy/y84ehKxhoWojuq1dZa4tQ+fg39jyjVHhoNpCDJf52oAGYAErRc5xcIS6MJqnZ/c2bKzKZuNCtCpOD5OjTnUCyA+bYOExaKoHYR8dRH7aYSoT4rNNgdhWOOxL2X4T0/OBKKxaHUStVrQpIL/+2DEJYCM+PElAIGEQaWco5Q0sWEMY1cUBkrXlV2Bqy9NtD46ouu2pZpk/M1s8uRosAoBZu1JSoSiFsWkIgVTZWEyRVCQHXF0DydWpeA8OI+lUDI08WHmjAZk1atpTU47WXE0TwEgxdWqVq+oi/AtvcSSrVE2Tcoe4VhLLNR1K5qJS0+MSuNr+tx+Bdx0vx2XI+e5TlMp3fmx/lXbgBSEAA/5C34y7GpcaN0jVBUPNf7SwzgKMwY0PCQMkiwFGBQKhIkeUBeoqAjVIaPK4x3puSn/yJWVUHRK8FRj1Hv7C2ppFUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+2LENIPI0F0bQIRgAAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV`,"../sound/shot-1.mp3":uC,"../sound/shot-2.mp3":dC,"../sound/shot-3.mp3":fC,"../sound/sword-1.mp3":pC,"../sound/sword-2.mp3":mC,"../sound/sword-3.mp3":hC,"../sound/trained.mp3":`data:audio/mpeg;base64,SUQzBAAAAAAAI1RTU0UAAAAPAAADTGF2ZjYwLjE2LjEwMAAAAAAAAAAAAAAA//tgwAAAAAAAAAAAAAAAAAAAAAAASW5mbwAAAA8AAAAMAAANRAAnJycnJycnJzs7Ozs7Ozs7Tk5OTk5OTk5iYmJiYmJiYmJ2dnZ2dnZ2domJiYmJiYmJnZ2dnZ2dnZ2dsbGxsbGxsbHExMTExMTExNjY2NjY2NjY2Ozs7Ozs7Ozs//////////8AAAAATGF2YzYwLjMxAAAAAAAAAAAAAAAAJALxAAAAAAAADUR6H2g5AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA//tgxAAAC8DNXbQUgAICKe23HrADltKYAAAAAFoMxjlGNuOY4QhCH/85z31BAgFYrFYrJ0c0hQCYJgmKxWTo5+aNGRisVo9gjJ0aNHOe/fCEPNdGgQMZc5/+a6MVisnbpGjmfwfB8+oEwfB///1g+f/8H7bbtu5UmAACAAAimnQBXy4CSrDMqTKLEvLyqMkmY4WUtreXF4DlQlE4RDrAEt53pE2NjAEbRr+LJzB6JJMv21d6bB1W4uHcO1PuKmNt8LFJ08YmQ3b2vt+rrPrzZ6DQ/DqPHnRUQ05/t0oO95NOtb/unr///7///HciapOs2jeJJamad5hlEAAACUUh8D5WCUfB//tixAiAjqTnWfzEgAHpMmx8xI5wcIeH5JHpKA49NxyPGTKM2bH1M9ZjTG5cHp1uKQlsV4KpY9AYiqNEkLnNVjITJiTR1YPCzEoqFGUaCTb2CmEDp73nkahQMTnULhKEPtrWjWGCERvkf9K3sbTPnLMgikuzgPIFCdZ/VLPECANmU5YhUHQ5DGJOpPPfVPr1Z8XSSA4fDBlVlftManCG56/gkzcUlTg2wIDxvCdeH9/7mPtkuOFSDq6TmrpHNBmpXb5M754sMhAR2+R/GiP9LRLEpuf////+a1nMyRzdzybLiFlnvzPJmNBCJ0y3D6hxaGLNCoq6iGVlJEkEp1WrtCBti9JGXf/7YMQJAA8lk3PnmLHZ25xt+PQaYwf8YsBBW1JPVXImKqdXtDqA+o//ycgzZP7M8QxjnGk0Z3OmHU+MnuzdbkZf2IPPL9suEYx9vLeHvszIM6WVJGMp7MdSONjazP//f9P//azlGVQWFTILC4qBg4CoZkYQFRgcEyCBRaPEzTuzKpyAD4zD7UiXJqoBA1jB/NqkOWMvqU3pqnoha6VyoV9uKU61cpXpB4tSwWnY7cRQqMI7h2i43bdoCygoAQDkwdNgCL3CcfLrxrx2aaQPTbGvvlrMB3JpC1vW4Zfn//lKtAZ+00fJ0mW7D/+9sZL+y6h71Yq6mHdlTlAvJ4sE4FwIQrECof/7YMQJAA6FjXPHmHGZ+BmuvaYZc45B06yGFVfUKsUqizSjDkNyfSVlu1PlySyjc9ealpbPTXMNRc4j2qSRyoXegqSZinQ4cnSb/Mqwx5zzwRjMXu4fFpYVR46OxrF/XlYjINdkuxZGf631wpIf+fPz5n1DINkuzV3Lw8MsRIALZf1XrAVHDhHhRWY0YaYuCiYFOtCasyKCKU3rfpUQL1Py4yiEcBAFQPiccnXExvFvuHaRQgfWHxNw03D/Lbu1bP4HpcXuPONScPuOzO2bFtiB/RwX6rA9F9Fv/7X3bf/4TM+rRYWjp3//j/N9jI5GhRbNUijI1ZzcmbyXGAAfge9GNQHiMP/7YMQHgA6k9V3GDTMB6B7p+PGmGB4SXzIGoUnqY+OSbaN1qy71v3DAxPGDZZNRAEpiTshGzg1DbE19rZ8Bs0lyZDBtS2HnSSnaiaWPhVhafCqkD5mUZU1HFk2Umk1J3GXTEIwqEjS0HuSfeBngX3ZZT8iMQFHkVgIqCyzu3N7TJgAF+vqXcWcQg4j+J6ciQUT7R2T0liPbWummHxJlTuv3BjrZqqGdqqoqnsyXfKOYdgq4yXJxQKwgSNrmC5VCRNFhqRmwemJdER0qSHMIViNqPFcYqW3EulsbTumHkYGfUvtFyykqfCk6kPJqFDqatoqNUKrIqmm9uMyoNAAAGWMdwKiEAv/7YsQHgA4s5U/kjTFBzJ5pPPGmYIbiPkwnNydZERqNIpM4z8jm35T3ik4m1hzwThWXFI0qSlZTZkJCBVARqTebI5FkcWWJyLus0YQNuVbjMrqPGkbtuWrIQUlwSLEEouf4YQGx6WkeOLGxhsUEQ9NjjC0mhQilhu8ZGXUmwAAA782rmu4qLDNc0skH6sgPlp+yxIbVNX9pDC5swDzrShIKmHdYOUYwJ/eZJ9ewCSI+UxNWIVMYRkS5UufQlCGgRRE8ETbDTSZJlfXRnhVYmqeTnqwo5H9iS9D18ZXYkeoik+KgFqwi4LDAqQpompvNykpAABlxSetxayKQBwyBJ4qF2lmdJ1D/+2DEDYAM3PdL5IzTAb0eKDjDMiiii6X6OGZ1M/QdqMLyzCiWwxU2bfuVjI/TCzgQ/E6DHoGMIFGTtnkkcQsg1IrKTK14O+xF08viorU0dCVXYbrAtip+t2CdX0C7oqeYbPEzMyyQAB1HYqbR5KtOmw/gRdaJ2xZc1DTcp2o0c2POf6geIH5plgEG54Mbk6pGczvm6ymO15sG2Kk5wSykiXj4dH5hDrq2l36jwuL139aPlkcapc91fzDlU5bZ6IDLcxQq2d3OGvUu9G2qpn/1VSVliIh3JgAACCpquFs8gkCKuXeyUWSJOy271IMnm5myj0Tfe6kpCzN0kWGsqXmcRudfupb/+2DEGgAM/PM/5BmPgZWdpziDMwioVlj2nZyP4uOFKQ1okTjA4biOnnT4nGULjsXQUOGns6GBDU+25OtvJRzuWyjCy0EIeXrcBmzM7w6IABH1PZNyUWpbc0KJZQmQXopbkw/VtoVGs+Q2HJwZOT9AIBElNRskzlTCqIYiW8CqolNSZKyWtHdKt0wRunLaK3E04j5FC/9W2rZbF8n8BeXsK4l7QTBK9mdDNO45RupVAkeu+RAAAEBOd3RZSy3ZHcWCh6TfY1EW/sl8uI6yqslKL0K76ei3kikdF1lntomxoFz46KMLKEK5KRCsHaMNmZnCqAgQkomHUok6OcCWDMWKIWDw8kn/+2DEKwAMvOk3oo0wgaOepnCXp4BoVEIPE2stFTvjzrdzDJkeA3Hd+8AAxS/89eOwz7JuOwYaSRWzVxvr1qzMd/d9ehJljNsm6MiCa0SUpSi7KUJp6+V0/ZW5GmwyNqJTiqIgnMnBUjAMVQgiP8NnhoVJmnQStpGzsEMQ+YVKNIk4xzUdjH1m/Vm0+sapAUHwAOHMK/yChCFCpCcQjUtVZWRb6EIlUAMBU4xWCoZZVZLCpEFjIiNELLVhdPoSREJJLIrnI/S4zn6hL0nouKEvXvbkOUUN7BP1CctRBiXOVpUNePa6hHMhTay4rBVqtilgK/DVbiWR/YERl/dXX+bko1d1PP//+2LEO4ONTPUlAKX2gWaeGoQQJLr9lGUZISIqHjhdA25qMlSEsmpaSZwumpOF1cJ7Grr+5LKpWsqWGQ8Hi6iNiebGKUwzFf4FFRYkaHijTQFFRZBpYoJDRpYsh8Ub////F0xBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tgxFIDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV//tgxIeDwAABpAAAACAAADSAAAAEVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV`,"../sound/tree.mp3":gC})).map(([e,t])=>[e.split(`/`).at(-1).replace(`.mp3`,``),t])),vC=.22,yC=.6,bC={sword:.4,arrow:.35,hit:.45,chop:.4,pick:.35,hammer:.3,tree:.6,collapse:1,done:.5,trained:.4,order:.4,place:.5,refused:.5,shot:.6,cannon:.8,impact:.5},xC=1.2,SC=.07,CC=14,wC=class{heat=0;quiet=0;battle=!1;update(e,t){let n=e>=3;return this.heat=n?this.heat+t:0,this.quiet=n?0:this.quiet+t,this.heat>1.5&&(this.battle=!0),this.quiet>8&&(this.battle=!1),this.battle}};function TC(e){return e.length>1&&e.slice(-2).every(e=>e===`aufbau`)?`titel`:`aufbau`}function EC(e){try{return localStorage.getItem(e)!==`off`}catch{return!0}}function ew(e,t){try{localStorage.setItem(e,t?`on`:`off`)}catch{}}var tw=class{on={music:EC(`rts.music`),effects:EC(`rts.effects`)};context=null;musicGain;effectsGain;buffers=new Map;tracks=new Map;played=[`titel`];latest=new Map;voices=0;battle=!1;tension=new wC;start(){if(this.context)return;let e=this.context=new AudioContext,t=new DynamicsCompressorNode(e,{threshold:-10,ratio:12});this.musicGain=new GainNode(e,{gain:this.on.music?vC:0}),this.effectsGain=new GainNode(e,{gain:this.on.effects?yC:0}),this.effectsGain.connect(t).connect(e.destination),this.musicGain.connect(e.destination),document.addEventListener(`visibilitychange`,()=>void(document.hidden?e.suspend():e.resume()));for(let[e,t]of _C)e.startsWith(`music-`)||this.load(e,t);this.on.music&&this.fadeTo(`titel`)}update(e,t){let n=this.tension.update(e,t);this.context&&n!==this.battle&&(this.battle=n,this.on.music&&this.fadeTo(this.current()))}toggle(e){let t=this.on[e]=!this.on[e];if(ew(`rts.${e}`,t),!this.context)return t;if(e===`effects`)this.ramp(this.effectsGain,t?yC:0,.1);else if(this.ramp(this.musicGain,t?vC:0,.3),t)this.fadeTo(this.current());else for(let{audio:e}of this.tracks.values())e.pause();return t}play(e,t={gain:1,pan:0},n=0){let{context:r}=this;if(!r||!this.on.effects||t.gain<.03||this.voices>=CC)return;let i=r.currentTime;if(i-(this.latest.get(e)??-1)<SC)return;let a=[...this.buffers.keys()].filter(t=>t===e||t.startsWith(`${e}-`)),o=this.buffers.get(a[Math.floor(Math.random()*a.length)]??``);if(!o)return;this.latest.set(e,i),this.voices++;let s=new AudioBufferSourceNode(r,{buffer:o,playbackRate:.93+Math.random()*.14});s.connect(new GainNode(r,{gain:bC[e]*t.gain})).connect(new StereoPannerNode(r,{pan:t.pan})).connect(this.effectsGain),s.onended=()=>{this.voices--},s.start(i+n)}state(){let e=[...this.tracks].filter(([,e])=>!e.audio.paused).map(([e,t])=>({name:e,time:t.audio.currentTime,gain:t.gain.gain.value}));return{started:this.context?.state??null,buffers:this.buffers.size,voices:this.voices,latest:[...this.latest.keys()],playing:e}}current(){return this.battle?`schlacht`:this.played.at(-1)}async load(e,t){try{this.buffers.set(e,await this.context.decodeAudioData(await(await fetch(t)).arrayBuffer()))}catch(t){console.warn(`sound ${e}`,t)}}track(e){let t=this.tracks.get(e);if(!t){let n=new Audio(_C.get(`music-${e}`));n.loop=e===`schlacht`;let r=new GainNode(this.context,{gain:0});this.context.createMediaElementSource(n).connect(r).connect(this.musicGain),n.addEventListener(`ended`,()=>{this.played.push(TC(this.played)),n.currentTime=0,!this.battle&&this.on.music&&this.fadeTo(this.current())}),t={audio:n,gain:r},this.tracks.set(e,t)}return t}fadeTo(e){this.track(e).audio.play().catch(t=>console.warn(`music ${e}`,t));for(let[t,{audio:n,gain:r}]of this.tracks)this.ramp(r,+(t===e),xC),t!==e&&setTimeout(()=>{this.current()!==t&&(n.pause(),t===`schlacht`&&(n.currentTime=0))},xC*1e3)}ramp({gain:e},t,n){let r=this.context.currentTime;e.cancelScheduledValues(r),e.setValueAtTime(e.value,r),e.linearRampToValueAtTime(t,r+n)}};function nw(e,t,n){let r=e.end-e.start+1;if(r===1||e.frameMs<=0)return{a:e.start,b:e.start,mix:0,done:!n};let i=t/e.frameMs;if(!n&&i>=r-1)return{a:e.end,b:e.end,mix:0,done:!0};let a=Math.floor(i)%r;return{a:e.start+a,b:e.start+(a+1)%r,mix:i-Math.floor(i),done:!1}}function rw(e,t,n){let r=Math.max(1,Math.round(e*1e3/t));return Array.from({length:n?r:r+1},(t,n)=>n*e/r)}function iw(e,t){return Math.min(e<9?0:e<16?1:e<26?2:3,t-1)}var aw={cloth:[0,.5],mail:[.5,.5],plain:[0,0],steel:[.5,0]},ow=class{position=[];uv=[];colour=[];weights=[];prop=[];fine=[];coarse=[];seams=[];tube(e,t){let n=t.sides??8,r=this.position.length/3,i=e.map(e=>new U(...e.at)),[a,o]=aw[t.fabric??`cloth`];e.forEach((s,c)=>{let l=i[Math.min(c+1,e.length-1)].clone().sub(i[Math.max(c-1,0)]).normalize(),u=new U(1,0,0);Math.abs(l.x)>.8&&u.set(0,0,1),u.addScaledVector(l,-u.dot(l)).normalize();let d=u.clone().cross(l).normalize();(d.z<0||Math.abs(d.z)<1e-6&&d.y<0)&&d.negate();for(let r=0;r<=n;r++){let l=r*2*Math.PI/n,f=i[c].clone().addScaledVector(u,Math.sin(l)*s.r[0]).addScaledVector(d,Math.cos(l)*s.r[1]);this.position.push(f.x,f.y,f.z),this.uv.push(a+.03+.44*r/n,o+.03+.44*c/Math.max(1,e.length-1));let p=new q(typeof t.colour==`number`?t.colour:t.colour(r===n?0:l,c));this.colour.push(p.r,p.g,p.b);let m=s.on??(typeof t.on==`function`?t.on(f):t.on)??`hips`;this.weights.push(typeof m==`string`?[[m,1]]:m),this.prop.push(t.prop??!1)}this.seams.push([r+c*(n+1),r+c*(n+1)+n])});let s=(e,t)=>r+e*(n+1)+t,c=this.looksInward(e,s,n),l=(t,r)=>{for(let i=0;i+1<e.length;i++)for(let e=0;e<n;e+=r){let[n,a,o,l]=[s(i,e),s(i,e+r),s(i+1,e+r),s(i+1,e)];t.push(...c?[n,o,a,n,l,o]:[n,a,o,n,o,l])}};l(this.fine,1),l(this.coarse,n%2==0&&n>=8?2:1)}looksInward(e,t,n){let r=0,i=e=>new U().fromArray(this.position,e*3);for(let a=0;a+1<e.length;a++){let o=new U(...e[a].at).add(new U(...e[a+1].at)).multiplyScalar(.5);for(let e=0;e<n;e++){let[n,s,c]=[i(t(a,e)),i(t(a,e+1)),i(t(a+1,e))];r+=s.clone().sub(n).cross(c.sub(n)).dot(n.sub(o))}}return r<0}bar(e,t,n,r,i){let a=(e,t)=>e.map((e,n)=>e+(t[n]-e)*.001);this.tube([{at:e,r:[0,0]},{at:a(e,t),r:[n,r]},{at:a(t,e),r:[n,r]},{at:t,r:[0,0]}],{sides:4,...i})}plate(e,t,n,r,i){let a=(r,i,a)=>{let o=i/4*2-1,{y:s,half:c}=t[r];return[e[0]+o*c,e[1]+s,e[2]-n*o*o-a]};for(let e=0;e+1<t.length;e++)for(let t=0;t<4;t++){let n=i(e,t);this.face([a(e+1,t,0),a(e+1,t+1,0),a(e,t+1,0),a(e,t,0)],n),this.face([a(e+1,t+1,r),a(e+1,t,r),a(e,t,r),a(e,t+1,r)],{...n,team:!1,colour:5915177,fabric:`plain`})}}add(e,t){let n=this.position.length/3,r=(e,t)=>{for(let n of t)e.push(n)};r(this.position,e.position),r(this.uv,e.uv),r(this.colour,e.colour),r(this.prop,e.prop),r(this.weights,e.weights.map(e=>e.map(([e,n])=>[e+t,n]))),r(this.fine,e.fine.map(e=>e+n)),r(this.coarse,e.coarse.map(e=>e+n)),r(this.seams,e.seams.map(([e,t])=>[e+n,t+n]))}face(e,t){let n=this.position.length/3,[r,i]=aw[t.fabric??`plain`];e.forEach((e,n)=>{this.position.push(...e),this.uv.push(r+(n===1||n===2?.4:.1),i+(n>1?.4:.1));let a=new q(typeof t.colour==`number`?t.colour:t.colour(0,n));this.colour.push(a.r,a.g,a.b);let o=typeof t.on==`function`?t.on(new U(...e)):t.on??`hips`;this.weights.push(typeof o==`string`?[[o,1]]:o),this.prop.push(t.prop??!1)});for(let e of[this.fine,this.coarse])e.push(n,n+1,n+2,n,n+2,n+3)}},sw=class{body=new ow;team=new ow;tube(e,t){(t.team?this.team:this.body).tube(e,t)}add(e,t){this.body.add(e.body,t),this.team.add(e.team,t)}bar(e,t,n,r,i){(i.team?this.team:this.body).bar(e,t,n,r,i)}plate(e,t,n,r,i){for(let a of[!1,!0]){let o=a?this.team:this.body,s=new ow;s.plate(e,t,n,r,i);let c=s.fine.length/6;for(let e=0;e<c;e++){let t=e%2==1,n=(e-e%2)/2,r=i(Math.floor(n/4),n%4);if((!t&&!!r.team)!==a)continue;let c=e*4,l=[0,1,2,3].map(e=>s.position.slice((c+e)*3,(c+e)*3+3));o.face(l,t?{...r,colour:5915177,fabric:`plain`}:r)}}}},cw=0xdba27c,lw=[4861724,7030054,3022872],uw=6176034,dw=8016432,fw=0xb4bac2,pw=9212313,mw=0xd9ccae,hw=(e,t,n=.5)=>[[e,1-n],[t,n]],gw=e=>{e(`L`,1),e(`R`,-1)};function _w(e,t,n){gw((r,i)=>{let[a,o,s]=[`thigh${r}`,`shin${r}`,`foot${r}`],c=i*.1;e.tube([{at:[c*.75,.96,0],r:[.07,.085],on:hw(`hips`,a)},{at:[c*.95,.8,0],r:[.08,.09],on:a},{at:[c,.6,.005],r:[.066,.074],on:a},{at:[c,.5,.012],r:[.058,.064],on:hw(a,o)},{at:[c,.38,-.012],r:[.058,.068],on:o}],{colour:t}),e.tube([{at:[c,.42,-.01],r:[.069,.078],on:o},{at:[c,.34,-.014],r:[.064,.074],on:o},{at:[c,.16,-.008],r:[.045,.05],on:o},{at:[c,.08,-.005],r:[.045,.056],on:hw(o,s)}],{fabric:`plain`,colour:n}),e.tube([{at:[c,.045,-.075],r:[.02,.03]},{at:[c,.05,-.05],r:[.042,.048]},{at:[c,.05,.05],r:[.048,.046]},{at:[c,.032,.15],r:[.042,.03]},{at:[c,.028,.19],r:[.012,.014]}],{fabric:`plain`,colour:n,on:s})})}function vw(e,t,n=1){e.tube([{at:[0,.9,0],r:[.165*n,.115*n],on:`hips`},{at:[0,1.02,0],r:[.15*n,.105*n],on:`hips`},{at:[0,1.14,.004],r:[.155*n,.112*n],on:hw(`hips`,`chest`,.7)},{at:[0,1.3,.008],r:[.182*n,.126*n],on:`chest`},{at:[0,1.41,0],r:[.18*n,.108*n],on:`chest`},{at:[0,1.475,-.004],r:[.1,.075],on:`chest`},{at:[0,1.5,0],r:[.055,.055],on:`chest`}],{sides:10,...t})}function yw(e,t,n,r=1){let i=e=>t=>{let n=Math.min(1,Math.max(0,.5+t.x*4));return[[`hips`,1-e],[`thighL`,e*n],[`thighR`,e*(1-n)]]},a=[0,.33,.66,1].map(e=>({at:[0,1.02-(n+.08)*e,0],r:[(.155+.075*e)*r,(.11+.085*e)*r]}));e.tube(a,{sides:10,...t,on:e=>i(.72*Math.min(1,Math.max(0,(1-e.y)/.35)))(e)})}function bw(e){e.tube([{at:[0,1.055,0],r:[.166,.12]},{at:[0,1.015,0],r:[.168,.122]}],{fabric:`plain`,colour:3810838,on:`hips`,sides:10}),e.bar([0,1.055,.124],[0,1.015,.126],.02,.008,{fabric:`steel`,colour:0xc9a54e,on:`hips`})}function xw(e,t,n,r=1){gw((i,a)=>{let[o,s,c]=[`arm${i}`,`fore${i}`,`hand${i}`];e.tube([{at:[a*.14,1.455,0],r:[.02,.05],on:`chest`},{at:[a*.195,1.43,0],r:[.062*r,.07*r],on:hw(`chest`,o,.75)},{at:[a*.222,1.34,0],r:[.056*r,.064*r],on:o},{at:[a*.23,1.2,0],r:[.047*r,.053*r],on:o},{at:[a*.23,1.13,0],r:[.045*r,.05*r],on:hw(o,s)}],t),e.tube([{at:[a*.23,1.15,0],r:[.044*r,.049*r],on:hw(o,s)},{at:[a*.23,1.06,0],r:[.045*r,.049*r],on:s},{at:[a*.23,.9,.006],r:[.033*r,.036*r],on:s}],n),e.tube([{at:[a*.23,.905,.006],r:[.026,.03],on:c},{at:[a*.23,.86,.012],r:[.026,.042],on:c},{at:[a*.23,.81,.016],r:[.022,.036],on:c},{at:[a*.23,.79,.016],r:[.006,.01],on:c}],{fabric:`plain`,colour:cw,sides:6})})}function Sw(e,t,n){let r=e=>Math.cos(e);e.tube([{at:[0,1.46,0],r:[.05,.052],on:hw(`chest`,`head`)},{at:[0,1.545,.006],r:[.052,.058]},{at:[0,1.57,.018],r:[.062,.078]},{at:[0,1.615,.012],r:[.076,.092]},{at:[0,1.665,.008],r:[.08,.097]},{at:[0,1.715,.002],r:[.076,.092]},{at:[0,1.755,-.004],r:[.052,.064]},{at:[0,1.772,-.006],r:[.006,.008]}],{fabric:`plain`,on:`head`,sides:12,colour:(e,i)=>i<=1?cw:i>=6||r(e)<(i>=5?.9:.15)||n&&i<=3?t:i===4?0xb98160:cw}),e.bar([0,1.665,.1],[0,1.625,.122],.012,.014,{fabric:`plain`,colour:0xd49c78,on:`head`})}function Cw(e,t){e.tube([{at:[0,1.36,0],r:[.215,.14],on:`chest`},{at:[0,1.43,0],r:[.19,.125],on:`chest`},{at:[0,1.5,-.006],r:[.1,.092],on:hw(`chest`,`head`)},{at:[0,1.545,-.012],r:[.078,.078],on:`head`}],{sides:10,...t}),e.tube([{at:[0,1.545,-.03],r:[.082,.074]},{at:[0,1.62,-.032],r:[.092,.088]},{at:[0,1.7,-.026],r:[.093,.096]},{at:[0,1.765,-.02],r:[.07,.08]},{at:[0,1.795,-.045],r:[.03,.04]},{at:[0,1.79,-.09],r:[.004,.004]}],{sides:10,...t,on:`head`})}function ww(e){e.tube([{at:[0,1.695,0],r:[.155,.172]},{at:[0,1.715,0],r:[.1,.116]},{at:[0,1.76,0],r:[.094,.11]},{at:[0,1.81,0],r:[.062,.074]},{at:[0,1.83,0],r:[.004,.004]}],{fabric:`steel`,colour:fw,on:`head`,sides:12}),e.tube([{at:[0,1.694,0],r:[.155,.172]},{at:[0,1.7,0],r:[.07,.08]}],{fabric:`steel`,colour:4935510,on:`head`,sides:12})}function Tw(e){e.tube([{at:[0,1.66,-.004],r:[.09,.104]},{at:[0,1.72,-.006],r:[.09,.106]},{at:[0,1.79,-.018],r:[.062,.074]},{at:[0,1.85,-.034],r:[.02,.024]},{at:[0,1.866,-.04],r:[.002,.002]}],{fabric:`steel`,colour:fw,on:`head`,sides:10}),e.bar([0,1.71,.1],[0,1.62,.118],.012,.007,{fabric:`steel`,colour:fw,on:`head`}),e.tube([{at:[0,1.38,0],r:[.2,.134],on:`chest`},{at:[0,1.45,0],r:[.15,.115],on:`chest`},{at:[0,1.53,0],r:[.088,.086],on:hw(`chest`,`head`)},{at:[0,1.59,-.006],r:[.088,.088],on:`head`},{at:[0,1.675,-.012],r:[.088,.09],on:`head`}],{fabric:`mail`,colour:pw,sides:10})}function Ew(e){e.tube([{at:[0,1.7,0],r:[.19,.2]},{at:[0,1.725,0],r:[.092,.106]},{at:[0,1.79,0],r:[.076,.088]},{at:[0,1.805,0],r:[.004,.004]}],{colour:0xd8b566,on:`head`,sides:12}),e.tube([{at:[0,1.699,0],r:[.19,.2]},{at:[0,1.705,0],r:[.07,.08]}],{colour:8217908,on:`head`,sides:12}),e.tube([{at:[0,1.728,0],r:[.095,.109]},{at:[0,1.75,0],r:[.09,.104]}],{colour:0xffffff,team:!0,on:`head`,sides:12})}function eT(e){let[t,n]=[-.23,.835],r={on:`handR`,prop:!0};e.bar([t,n,-.06],[t,n,.08],.014,.014,{...r,fabric:`plain`,colour:uw}),e.bar([t,n-.1,.085],[t,n+.1,.085],.014,.014,{...r,fabric:`steel`,colour:0xa8914e}),e.tube([{at:[t,n,-.095],r:[.004,.004]},{at:[t,n,-.078],r:[.024,.024]},{at:[t,n,-.06],r:[.004,.004]}],{...r,fabric:`steel`,colour:0xa8914e,sides:6}),e.tube([{at:[t,n,.09],r:[.007,.032]},{at:[t,n,.75],r:[.006,.024]},{at:[t,n,.88],r:[.001,.002]}],{...r,fabric:`steel`,colour:0xdfe4ea,sides:4})}function tT(e){let[t,n]=[-.23,.835],r={on:`handR`,prop:!0};e.bar([t,n,-.16],[t,n,.5],.015,.015,{...r,fabric:`plain`,colour:dw}),e.tube([{at:[t,n+.03,.46],r:[.018,.03]},{at:[t,n-.05,.46],r:[.012,.04]},{at:[t,n-.13,.46],r:[.002,.075]}],{...r,fabric:`steel`,colour:fw,sides:4})}function nT(e,t){let n=t?[{y:.3,half:.1},{y:.27,half:.17},{y:.12,half:.2},{y:-.1,half:.17},{y:-.32,half:.1},{y:-.5,half:.012}]:[{y:.24,half:.19},{y:.12,half:.195},{y:0,half:.18},{y:-.13,half:.13},{y:-.27,half:.012}];e.plate([.2,1.12,.31],n,.07,.015,(e,n)=>(t?n===1||n===2:e===1)?{fabric:`plain`,colour:0xe6dcc0,on:`chest`,prop:!0}:{fabric:`plain`,colour:0xffffff,team:!0,on:`chest`,prop:!0}),e.tube([{at:[.2,1.17,.3],r:[.05,.05]},{at:[.2,1.17,.34],r:[.03,.03]},{at:[.2,1.17,.35],r:[.002,.002]}],{fabric:`steel`,colour:fw,on:`chest`,prop:!0,sides:8})}function rT(e){let t={on:`handL`,prop:!0},[n,r,i]=[.23,.825,.02];e.tube([-1,-.8,-.5,-.2,0,.2,.5,.8,1].map(e=>({at:[n+e*.86,r+.17*e*e,i],r:[.016*(1.15-Math.abs(e)*.75),.016*(1.15-Math.abs(e)*.75)]})),{...t,fabric:`plain`,colour:0x9a6a35,sides:4}),e.bar([n-.86,r+.17,i],[n+.86,r+.17,i],.004,.004,{...t,fabric:`plain`,colour:mw})}function iT(e){let[t,n]=[[-.17,1.12,-.12],[-.2,.68,-.02]];e.tube([{at:n,r:[.03,.03]},{at:t,r:[.048,.048]}],{fabric:`plain`,colour:uw,on:`hips`,sides:6,prop:!0});for(let[n,r]of[[-.018,0],[.018,.012],[0,-.02],[.004,.026]])e.bar([t[0]+n,t[1]-.05,t[2]+r],[t[0]+n*1.3,t[1]+.13,t[2]+r-.03],.013,.013,{fabric:`plain`,colour:0xe9e2cf,on:`hips`,prop:!0})}function aT(e){let t={on:`gear`,prop:!0},[n,r]=[-.06,1.24];e.bar([n,r-.03,.06],[n,r,.66],.022,.03,{...t,fabric:`plain`,colour:dw}),e.tube([-1,-.5,0,.5,1].map(e=>({at:[n+e*.33,r+.012,.62-.13*e*e],r:[.014,.014]})),{...t,fabric:`steel`,colour:8225417,sides:4}),e.bar([n-.33,r+.014,.49],[n+.33,r+.014,.49],.005,.005,{...t,fabric:`plain`,colour:mw})}function oT(e){let[t,n]=[-.23,.03],r={on:`handR`,prop:!0};e.tube([{at:[t,.835,n-.75],r:[.016,.016]},{at:[t,.835,n+1.5],r:[.014,.014]}],{...r,fabric:`plain`,colour:dw,sides:6}),e.tube([{at:[t,.835,n+1.5],r:[.022,.022]},{at:[t,.835,n+1.56],r:[.026,.01]},{at:[t,.835,n+1.7],r:[.001,.001]}],{...r,fabric:`steel`,colour:0xd6dbe2,sides:4});for(let i of[!1,!0]){let a=(e,r)=>[t+.004*(i?-1:1)+Math.sin(e*5)*.03,.835+e,n+r],o=[a(0,1.18),a(0,1.44),a(.42,1.33),a(.42,1.29)];e.team.face(i?o:[o[1],o[0],o[3],o[2]],{...r,colour:0xffffff,team:!0,fabric:`cloth`})}}function sT(e,t,n){let r={fabric:`plain`,sides:12};e.tube([{at:[0,1.32,-.9],r:[.05,.06]},{at:[0,1.3,-.84],r:[.19,.2]},{at:[0,1.28,-.62],r:[.265,.285]},{at:[0,1.24,-.3],r:[.27,.285]},{at:[0,1.22,.05],r:[.27,.29]},{at:[0,1.24,.36],r:[.25,.3]},{at:[0,1.27,.58],r:[.19,.25]},{at:[0,1.28,.7],r:[.09,.13]},{at:[0,1.28,.73],r:[.01,.01]}],{...r,colour:t,on:`horse`}),e.tube([{at:[0,1.3,.42],r:[.15,.25],on:`horse`},{at:[0,1.5,.6],r:[.115,.19],on:hw(`horse`,`neck`,.7)},{at:[0,1.74,.78],r:[.085,.135],on:`neck`},{at:[0,1.94,.93],r:[.075,.11],on:`neck`},{at:[0,2,.98],r:[.05,.07],on:`neck`}],{...r,colour:t}),e.tube([{at:[0,2.03,.9],r:[.045,.05]},{at:[0,1.98,.99],r:[.08,.105]},{at:[0,1.87,1.13],r:[.066,.082]},{at:[0,1.75,1.27],r:[.048,.056]},{at:[0,1.69,1.35],r:[.048,.05]},{at:[0,1.665,1.38],r:[.01,.01]}],{...r,colour:(e,r)=>r>=4?n:t,on:`muzzle`});for(let n of[-.045,.045])e.tube([{at:[n,2.03,.92],r:[.02,.016]},{at:[n*1.25,2.13,.92],r:[.002,.002]}],{...r,sides:4,colour:t,on:`muzzle`});e.tube([{at:[0,2.06,.94],r:[.018,.03]},{at:[0,1.95,.8],r:[.026,.06]},{at:[0,1.76,.63],r:[.026,.075]},{at:[0,1.56,.42],r:[.02,.05]}],{fabric:`cloth`,sides:6,colour:n,on:e=>e.y>1.6?[[`neck`,1]]:hw(`horse`,`neck`)}),e.tube([{at:[0,1.42,-.86],r:[.03,.03]},{at:[0,1.36,-.96],r:[.05,.045]},{at:[0,1.1,-1.02],r:[.06,.05]},{at:[0,.8,-1.02],r:[.04,.035]},{at:[0,.64,-1],r:[.004,.004]}],{fabric:`cloth`,sides:6,colour:n,on:`tail`}),gw((r,i)=>{let a=i*.16,o=(e,r)=>r>=5?2760729:r>=4?n:t;e.tube([{at:[a*.8,1.28,.46],r:[.09,.15],on:`horse`},{at:[a,1.02,.48],r:[.076,.105],on:hw(`horse`,`front${r}`,.8)},{at:[a,.78,.5],r:[.052,.062],on:`front${r}`},{at:[a,.6,.505],r:[.044,.05],on:hw(`front${r}`,`frontLow${r}`)},{at:[a,.4,.5],r:[.031,.036],on:`frontLow${r}`},{at:[a,.15,.5],r:[.04,.045],on:`frontLow${r}`},{at:[a,.09,.525],r:[.045,.055],on:`frontLow${r}`},{at:[a,0,.54],r:[.058,.07],on:`frontLow${r}`},{at:[a,0,.54],r:[.002,.002],on:`frontLow${r}`}],{fabric:`plain`,colour:o}),e.tube([{at:[a*.8,1.32,-.6],r:[.1,.2],on:`horse`},{at:[a,1.04,-.57],r:[.095,.155],on:hw(`horse`,`hind${r}`,.8)},{at:[a,.8,-.62],r:[.06,.085],on:`hind${r}`},{at:[a,.63,-.71],r:[.045,.058],on:hw(`hind${r}`,`hindLow${r}`)},{at:[a,.4,-.69],r:[.034,.04],on:`hindLow${r}`},{at:[a,.15,-.67],r:[.042,.046],on:`hindLow${r}`},{at:[a,.09,-.645],r:[.046,.056],on:`hindLow${r}`},{at:[a,0,-.63],r:[.058,.07],on:`hindLow${r}`},{at:[a,0,-.63],r:[.002,.002],on:`hindLow${r}`}],{fabric:`plain`,colour:o})})}function cT(e){let t=(e,t)=>({at:[0,1.27,e],r:[.285+t,.29+t]});e.tube([t(-.42,0),t(-.4,.012),t(.24,.012),t(.26,0)],{team:!0,colour:0xffffff,on:`horse`,sides:12}),e.tube([{at:[0,1.52,-.3],r:[.15,.03]},{at:[0,1.6,-.26],r:[.17,.1]},{at:[0,1.55,-.1],r:[.16,.06]},{at:[0,1.56,.08],r:[.14,.07]},{at:[0,1.62,.16],r:[.08,.06]},{at:[0,1.6,.2],r:[.01,.01]}],{fabric:`plain`,colour:uw,on:`horse`}),e.tube([{at:[0,1.79,1.215],r:[.06,.07]},{at:[0,1.77,1.245],r:[.057,.066]}],{fabric:`plain`,colour:3810838,on:`muzzle`}),e.tube([{at:[0,1.34,.5],r:[.225,.275]},{at:[0,1.33,.55],r:[.21,.268]}],{team:!0,colour:0xd8d8d8,on:`horse`,sides:12});for(let t of[-1,1])e.bar([t*.055,1.77,1.23],[t*.13,1.62,.3],.006,.006,{fabric:`plain`,colour:3810838,on:e=>e.z>.8?[[`muzzle`,1]]:[[`horse`,1]]})}var lT=e=>({fabric:`cloth`,colour:e}),uT=(e=0xffffff)=>({fabric:`cloth`,colour:e,team:!0}),dT={fabric:`mail`,colour:pw};function fT(e,t){return{fighting:`tool`,sculpt:n=>{_w(n,7168592,uw),vw(n,lT(e),1.04),yw(n,lT(e),.36),bw(n),xw(n,uT(),lT(mw),1.04),Sw(n,lw[1],!0),t?Ew(n):Cw(n,uT()),tT(n)}}}function pT(e){return{fighting:`sword`,sculpt:t=>{_w(t,pw,4140060),yw(t,dT,.44,.98),vw(t,uT(),1.1),yw(t,uT(0xe8e8e8),.36,1.07),bw(t),xw(t,dT,dT,1.08),Sw(t,lw[0],!e),e?Tw(t):ww(t),e||t.tube([{at:[0,1.4,0],r:[.185,.128],on:`chest`},{at:[0,1.48,0],r:[.1,.09],on:`chest`},{at:[0,1.55,-.004],r:[.075,.08],on:`head`}],{...dT,sides:10}),eT(t),nT(t,e)}}}function mT(e,t,n){return{fighting:`lance`,mounted:!0,sculpt:r=>{sT(r,e,t),cT(r),_w(r,pw,4140060),vw(r,uT(),1.1),yw(r,uT(0xe8e8e8),.24,1.08),bw(r),xw(r,dT,dT,1.08),Sw(r,lw[0],!1),Tw(r),oT(r),nT(r,n)}}}function hT(e){let t={fabric:`steel`,colour:fw,on:`head`};e.tube([{at:[0,1.69,0],r:[.13,.19]},{at:[0,1.712,0],r:[.1,.12]},{at:[0,1.77,0],r:[.093,.108]},{at:[0,1.83,0],r:[.058,.074]},{at:[0,1.85,0],r:[.004,.004]}],{...t,sides:12}),e.tube([{at:[0,1.76,.13],r:[.006,.01]},{at:[0,1.84,.1],r:[.011,.04]},{at:[0,1.89,0],r:[.011,.05]},{at:[0,1.84,-.1],r:[.011,.04]},{at:[0,1.76,-.13],r:[.006,.01]}],{...t,sides:4});for(let n of[-1,1])e.tube([{at:[0,1.69,n*.16],r:[.075,.03]},{at:[0,1.735,n*.225],r:[.004,.008]}],{...t,sides:6})}function gT(e,t){e.tube([{at:[0,1.7,0],r:[.2,.21]},{at:[0,1.722,0],r:[.1,.114]},{at:[0,1.8,-.005],r:[.088,.1]},{at:[0,1.812,-.005],r:[.004,.004]}],{colour:t,on:`head`,sides:12}),e.tube([{at:[0,1.699,0],r:[.2,.21]},{at:[0,1.705,0],r:[.07,.08]}],{colour:2760729,on:`head`,sides:12}),e.tube([{at:[0,1.724,0],r:[.104,.118]},{at:[0,1.75,0],r:[.1,.114]}],{colour:0xffffff,team:!0,on:`head`,sides:12}),e.tube([{at:[.1,1.74,.03],r:[.01,.01]},{at:[.12,1.87,-.04],r:[.02,.05]},{at:[.12,1.9,-.15],r:[.02,.055]},{at:[.11,1.85,-.24],r:[.004,.006]}],{colour:0xf2f2f2,team:!0,on:`head`,sides:6})}function _T(e,t){gw((n,r)=>{let i=r*.1;e.tube([{at:[i*.8,.98,0],r:[.085,.1],on:hw(`hips`,`thigh${n}`)},{at:[i*1.05,.8,0],r:[.115,.13],on:`thigh${n}`},{at:[i*1.05,.62,0],r:[.105,.115],on:`thigh${n}`},{at:[i,.53,.005],r:[.065,.072],on:`thigh${n}`}],{sides:10,...t})})}function vT(e,t=fw){e.tube([{at:[0,1.06,0],r:[.2,.15]},{at:[0,1.1,.002],r:[.168,.126]},{at:[0,1.2,.012],r:[.192,.16]},{at:[0,1.33,.012],r:[.2,.15]},{at:[0,1.42,0],r:[.17,.116]},{at:[0,1.47,0],r:[.1,.08]}],{fabric:`steel`,colour:t,on:`chest`,sides:12})}function yT(e){e.tube([{at:[-.12,1.47,.03],r:[.03,.012]},{at:[-.07,1.38,.155],r:[.045,.012]},{at:[.04,1.24,.182],r:[.05,.012]},{at:[.14,1.1,.12],r:[.045,.012]},{at:[.2,1.05,0],r:[.02,.03]}],{colour:0xffffff,team:!0,on:`chest`,sides:6})}function bT(e){let t={on:`gear`,prop:!0},[n,r]=[-.06,1.24];e.tube([{at:[n,r-.075,-.2],r:[.018,.05]},{at:[n,r-.05,-.04],r:[.018,.034]},{at:[n,r-.015,.1],r:[.022,.026]},{at:[n,r-.012,.86],r:[.018,.018]}],{...t,fabric:`plain`,colour:dw,sides:6}),e.tube([{at:[n,r+.016,.04],r:[.018,.018]},{at:[n,r+.016,1],r:[.014,.014]},{at:[n,r+.016,1.02],r:[.02,.02]},{at:[n,r+.016,1.04],r:[.004,.004]}],{...t,fabric:`steel`,colour:7172730,sides:6}),e.bar([n-.03,r+.05,.12],[n-.03,r-.01,.2],.01,.014,{...t,fabric:`steel`,colour:0xa8914e})}function xT(e){let t=[[.13,1.46,.05],[.08,1.37,.13],[0,1.26,.142],[-.09,1.14,.125],[-.15,1.05,.06]];e.tube(t.map(e=>({at:e,r:[.022,.01]})),{fabric:`plain`,colour:uw,on:`chest`,sides:4});for(let[n,r,i]of t.slice(1,4))e.tube([{at:[n,r,i+.012],r:[.014,.014]},{at:[n,r-.075,i+.018],r:[.016,.016]}],{fabric:`plain`,colour:0x9a7444,on:`chest`,sides:6,prop:!0})}function ST(e){return{fighting:`gun`,sculpt:t=>{_w(t,e?0xcfc4a8:9058864,3811354),_T(t,uT(e?0xffffff:0xdedede));let n=lT(e?0xb7a27c:0x9c8a66);vw(t,n,1.08),yw(t,n,.16,1.08),bw(t),xw(t,uT(),lT(mw),1.12),Sw(t,lw[+!e],!0),e?gT(t,5916210):hT(t),xT(t),bT(t)}}}function CT(e){let[t,n]=[-.23,.835],r={on:`handR`,prop:!0};e.bar([t,n,-.06],[t,n,.08],.014,.014,{...r,fabric:`plain`,colour:uw}),e.tube([{at:[t,n-.01,-.06],r:[.006,.006]},{at:[t,n-.07,.01],r:[.008,.01]},{at:[t,n-.02,.09],r:[.016,.03]}],{...r,fabric:`steel`,colour:0xc9a54e,sides:4}),e.tube([{at:[t,n,.09],r:[.007,.03]},{at:[t,n-.03,.42],r:[.006,.028]},{at:[t,n+.01,.75],r:[.005,.024]},{at:[t,n+.07,.95],r:[.001,.002]}],{...r,fabric:`steel`,colour:0xdfe4ea,sides:4})}function wT(e,t,n){return{fighting:`sabre`,mounted:!0,sculpt:r=>{sT(r,e,t),cT(r),_w(r,4863268,3088662),_T(r,uT(0xe2e2e2)),vw(r,uT(),1.08),yw(r,n?uT(0xe8e8e8):lT(0xb08d55),.2,1.08),vT(r,n?0x9ba2ab:fw),yT(r),bw(r),xw(r,n?uT():lT(0xb08d55),lT(mw),1.12),Sw(r,lw[n?2:1],!0),n?gT(r,3090984):hT(r),CT(r)}}}var TT=0xb98a45;function ET(e,t){let n=.35,r={on:`gun`,prop:!0},[i,a]=t?[.1,1.05]:[.12,.9],o=.78;e.tube([{at:[0,o,-.27],r:[.004,.004]},{at:[0,o,-.25],r:[.05,.05]},{at:[0,o,-.18000000000000005],r:[.035,.035]},{at:[0,o,-.15000000000000002],r:[i*1.35,i*1.35]},{at:[0,o,-.07],r:[i*1.35,i*1.35]},{at:[0,o,-.050000000000000044],r:[i*1.18,i*1.18]},{at:[0,.79,.44999999999999996],r:[i*1.06,i*1.06]},{at:[0,.79,.47],r:[i*1.16,i*1.16]},{at:[0,.79,.53],r:[i*.98,i*.98]},{at:[0,.8,n+a-.1],r:[i*.8,i*.8]},{at:[0,.8,n+a-.04],r:[i*1.1,i*1.1]},{at:[0,.8,n+a],r:[i,i]},{at:[0,.8,n+a],r:[i*.55,i*.55]}],{...r,fabric:`steel`,colour:TT,sides:10}),e.tube([{at:[0,.8,n+a+.004],r:[i*.56,i*.56]},{at:[0,.8,n+a+.005],r:[.002,.002]}],{...r,fabric:`plain`,colour:1314828,sides:10});for(let t of[-.15,.15])e.tube([{at:[t,.7,.6699999999999999],r:[.03,.08]},{at:[t,.66,.24999999999999997],r:[.034,.11]},{at:[t*.9,.42,-.4],r:[.032,.08]},{at:[t*.7,.07,-1.0499999999999998],r:[.03,.06]}],{...r,fabric:`plain`,colour:0xffffff,team:!0,sides:4});e.bar([-.12,.12,-.9500000000000001],[.12,.12,-.9500000000000001],.03,.05,{...r,fabric:`plain`,colour:dw});let s={on:`wheels`,prop:!0,fabric:`plain`},[c,l]=[.52,.5];e.bar([-.42,c,n],[.42,c,n],.04,.04,{...s,colour:dw});for(let t of[-.34,.34]){let r=(e,r)=>[t,c+Math.sin(e*Math.PI/6)*r,n+Math.cos(e*Math.PI/6)*r];e.tube(Array.from({length:13},(e,t)=>({at:r(t,l-.035),r:[.032,.035]})),{...s,colour:6964518,sides:4});for(let t=0;t<6;t++)e.bar(r(t,l-.05),r(t+6,l-.05),.02,.02,{...s,colour:9068344});e.tube([{at:[t-.07,c,n],r:[.05,.05]},{at:[t+.07,c,n],r:[.05,.05]}],{...s,colour:4935510,sides:6})}}function eE(e,t,n){_w(e,0xcfc4a8,3811354),_T(e,lT(n?7166528:6050632)),vw(e,n?uT():lT(0xb7a27c),1.08),yw(e,n?uT(0xe4e4e4):lT(0xb7a27c),.16,1.08),bw(e),xw(e,uT(),lT(mw),1.1),Sw(e,lw[+!n],!n),n===t?gT(e,5916210):hT(e)}function tE(e){return{fighting:`cannon`,sculpt:t=>{eE(t,e,!0);let[n,r]=[-.23,.835];t.bar([n,r,-.25],[n,r,.62],.012,.012,{on:`handR`,prop:!0,fabric:`plain`,colour:dw}),t.bar([n,r,.6],[n,r+.03,.68],.018,.018,{on:`handR`,prop:!0,fabric:`plain`,colour:0xff8a30});let i=new sw;eE(i,e,!1),t.add(i,`2`),ET(t,!e)}}}var nE={citizen_england:fT(9071173,!0),citizen_france:fT(0x9a8f7c,!1),archer_england:{fighting:`bow`,sculpt:e=>{_w(e,5001536,uw),vw(e,lT(0xb9a077),1.08),yw(e,lT(0xb9a077),.26,1.05),bw(e),xw(e,lT(0xb9a077),{fabric:`plain`,colour:uw},1.06),Sw(e,lw[0],!1),Cw(e,uT()),rT(e),iT(e)}},archer_france:{fighting:`crossbow`,sculpt:e=>{_w(e,5720644,4140060),vw(e,uT(),1.08),yw(e,uT(0xe4e4e4),.3,1.05),bw(e),xw(e,dT,lT(9073493),1.04),Sw(e,lw[2],!1),ww(e),aT(e),iT(e)}},infantry_england:pT(!1),infantry_france:pT(!0),cavalry_england:mT(6962978,2824720,!1),cavalry_france:mT(0xb9b2a6,7235421,!0),gunner_england:ST(!1),gunner_france:ST(!0),cavalier_england:wT(4008478,1839885,!1),cavalier_france:wT(9067060,0xd9c49a,!0),cannon_england:tE(!1),cannon_france:tE(!0)},rE={idle:{frames:16,ms:140,loop:!0},walk:{frames:16,ms:58,loop:!0},attack:{frames:18,ms:65,loop:!1},death:{frames:16,ms:65,loop:!1}},iE={frames:32,ms:66,loop:!0},aE=(e,t)=>e===`cannon`&&t===`walk`?iE:rE[t],{sin:oE,cos:sE,PI:cE,max:lE}=Math,uE=(e,t,n)=>e.map((e,r)=>e+(t[r]-e)*n);function dE(e,t){let n=0;for(;n+2<t.length&&e>t[n+1][0];)n++;let[r,i]=t[n],[a,o]=t[n+1],s=bn.smoothstep(e,r,a),c=(e={},t={})=>Object.fromEntries([...new Set([...Object.keys(e),...Object.keys(t)])].map(n=>[n,uE(e[n]??[0,0,0],t[n]??[0,0,0],s)]));return{turn:c(i.turn,o.turn),move:c(i.move,o.move)}}var fE={sword:{armR:[12,0,-14],foreR:[62,0,0],handR:[6,0,0],armL:[28,0,16],foreL:[72,-40,0]},bow:{armR:[2,0,-8],foreR:[16,0,0],armL:[16,0,12],foreL:[34,0,0],handL:[-8,0,78]},crossbow:{armR:[24,0,-10],foreR:[78,35,0],armL:[38,0,8],foreL:[66,-40,0],gear:[-38,25,0]},tool:{armR:[10,0,-14],foreR:[70,0,0],handR:[14,0,0],armL:[0,0,8],foreL:[14,0,0]},lance:{armR:[14,0,-14],foreR:[74,0,0],armL:[30,0,8],foreL:[52,-30,0]},gun:{armR:[24,0,-10],foreR:[78,35,0],armL:[38,0,8],foreL:[66,-40,0],gear:[-52,22,0]},sabre:{armR:[26,0,-20],foreR:[82,0,0],handR:[34,0,0],armL:[30,0,8],foreL:[52,-30,0]},cannon:{armR:[8,0,-10],foreR:[20,0,0],armL:[8,0,10],foreL:[20,0,0]}},pE={turn:{thighL:[58,0,27],shinL:[-62,0,-8],thighR:[58,0,-27],shinR:[-62,0,8],footL:[8,0,-12],footR:[8,0,12]},move:{hips:[0,.63,-.02]}};function mE(e,t,n){let r=n*2*cE,i=fE[e],a=oE(r),o={turn:{...i,chest:[-2-a*1.2,0,0],head:[0,oE(r)*9,0],thighL:[6,0,5],shinL:[-7,0,-3],thighR:[-4,0,-5],shinR:[-5,0,3],footL:[1,12,0],footR:[8,-14,0],armR:[i.armR[0]+a*1.5,0,i.armR[2]]}};if(t===`idle`)return o;if(t===`walk`){let t=oE(r),n=e=>{let t=27*oE(e)+3,n=9+50*lE(0,sE(e+.25));return[[t,0,0],[-n,0,0],[n-t*.75-4+12*-oE(e)*lE(0,-sE(e)),0,0]]},[a,o,s]=n(r),[c,l,u]=n(r+cE),d=e===`bow`?24:7,f=e===`tool`?24:4,p=(e,t)=>[(i[e]?.[0]??0)+t,i[e]?.[1]??0,i[e]?.[2]??0];return{turn:{...i,thighL:a,shinL:o,footL:s,thighR:c,shinR:l,footR:u,hips:[-3,t*7,0],chest:[-4,-t*13,0],head:[5,t*6,0],armR:p(`armR`,t*d),armL:p(`armL`,-t*f)}}}if(t===`attack`)return hE(e,o,n);let s=e===`gun`?{gear:[-84,14,0]}:{};return dE(n,[[0,o],[.25,{turn:{...i,chest:[18,12,0],head:[16,0,0],armL:[30,0,60],armR:[40,0,-55],thighL:[24,0,6],shinL:[-46,0,0],thighR:[10,0,-6],shinR:[-50,0,0]}}],[.62,{turn:{...s,hips:[62,14,0],chest:[10,10,0],head:[-14,0,0],armL:[60,0,80],foreL:[30,0,0],armR:[70,0,-75],foreR:[40,0,0],thighL:[44,0,10],shinL:[-70,0,0],thighR:[20,0,-10],shinR:[-50,0,0]}}],[.82,{turn:{...s,hips:[92,20,0],chest:[-3,6,0],head:[6,24,0],armL:[10,0,96],foreL:[14,0,20],armR:[6,0,-78],foreR:[10,0,-34],handR:[-84,0,0],thighL:[26,0,14],shinL:[-46,0,0],thighR:[4,0,-12],shinR:[-8,0,0],footL:[-30,0,0],footR:[-34,0,0]}}],[1,{turn:{...s,hips:[90,20,0],chest:[-2,6,0],head:[2,32,0],armL:[2,0,92],foreL:[8,0,24],armR:[0,0,-74],foreR:[4,0,-38],handR:[-90,0,0],thighL:[14,0,16],shinL:[-26,0,0],thighR:[0,0,-12],shinR:[-4,0,0],footL:[-34,0,0],footR:[-38,0,0]}}]])}function hE(e,t,n){let r={thighL:[30,0,6],shinL:[-28,0,0],thighR:[-22,0,-8],shinR:[-10,0,0],footR:[18,-20,0]};if(e===`sword`||e===`tool`){let i=e===`sword`?{armL:t.turn.armL,foreL:t.turn.foreL}:{armL:[30,0,10],foreL:[50,0,0]};return dE(n,[[0,t],[.38,{turn:{...i,chest:[12,-34,0],head:[-6,26,0],armR:[158,0,-22],foreR:[62,0,0],handR:[16,0,0],thighL:[14,0,6],shinL:[-22,0,0],thighR:[-8,0,-8],shinR:[-14,0,0]}}],[.58,{turn:{...i,...r,chest:[-24,26,0],head:[12,-14,0],armR:[58,0,8],foreR:[10,0,0],handR:[-52,0,0]}}],[.72,{turn:{...i,...r,chest:[-26,32,0],head:[14,-16,0],armR:[36,0,18],foreR:[12,0,0],handR:[-60,0,0]}}],[1,t]])}if(e===`bow`){let e={hips:[0,-72,0],head:[0,66,0],thighL:[0,0,13],thighR:[0,0,-13],armL:[0,0,92],foreL:[0,0,0],handL:[0,0,0]},r={turn:{...e,armR:[72,58,0],foreR:[14,0,0]}},i={turn:{...e,chest:[0,-6,0],armR:[0,0,-96],foreR:[0,0,172]}},a={turn:{...e,chest:[0,-8,0],armR:[0,0,-92],foreR:[0,0,118]}};return dE(n,[[0,t],[.24,r],[.52,i],[.7,i],[.76,a],[1,t]])}if(e===`gun`){let e={turn:{hips:[0,-26,0],chest:[-3,10,0],head:[-6,14,-8],armR:[50,0,-36],foreR:[98,30,0],armL:[74,0,-4],foreL:[26,-16,0],thighL:[14,0,7],shinL:[-12,0,0],thighR:[-10,0,-7],shinR:[-8,0,0],gear:[2,14,0]},move:{gear:[0,.18,.02]}},r={turn:{...e.turn,chest:[9,10,0],gear:[15,14,0]},move:{gear:[0,.2,-.09]}},i={turn:{...fE.gun,chest:[-8,0,0],head:[-16,0,0],armR:[44,0,-4],foreR:[70,20,0],gear:[58,6,0]},move:{gear:[0,-.22,.12]}};return dE(n,[[0,t],[.2,e],[.34,e],[.4,r],[.52,e],[.74,i],[.88,i],[1,t]])}if(e===`sabre`)return dE(n,[[0,t],[.32,{turn:{...t.turn,chest:[8,-30,0],armR:[165,0,-26],foreR:[50,0,0],handR:[20,0,0]}}],[.52,{turn:{...t.turn,chest:[-20,24,-8],armR:[64,0,-6],foreR:[14,0,0],handR:[-46,0,0]}}],[.68,{turn:{...t.turn,chest:[-24,30,-10],armR:[30,0,10],foreR:[12,0,0],handR:[-58,0,0]}}],[1,t]]);if(e===`crossbow`){let e={turn:{hips:[0,-24,0],chest:[-4,10,0],head:[-6,12,-8],armR:[48,0,-34],foreR:[98,30,0],armL:[70,0,-4],foreL:[34,-20,0],thighL:[14,0,7],shinL:[-12,0,0],thighR:[-10,0,-7],shinR:[-8,0,0],gear:[2,12,0]},move:{gear:[0,.17,.02]}},r={turn:{...e.turn,chest:[4,10,0],gear:[8,12,0]},move:{gear:[0,.18,-.05]}};return dE(n,[[0,t],[.34,e],[.58,e],[.66,r],[.78,e],[1,t]])}return dE(n,[[0,t],[.35,{turn:{...t.turn,chest:[8,-26,0],armR:[-30,0,-20],foreR:[88,0,0],handR:[-58,0,0]}}],[.55,{turn:{...t.turn,chest:[-22,20,0],armR:[52,0,-10],foreR:[26,0,0],handR:[-70,0,0]}}],[.68,{turn:{...t.turn,chest:[-22,20,0],armR:[50,0,-10],foreR:[28,0,0],handR:[-70,0,0]}}],[1,t]])}var gE=[[``,[-.5,0,-.75],14],[`2`,[.52,0,-.55],-12]];function _E(e,t){let n={turn:{},move:{}};if(gE.forEach(([r,i,a],o)=>{let s=mE(`cannon`,e,e===`walk`?(t*2+o*.5)%1:e===`idle`?(t+o*.4)%1:t);if(e===`walk`)s={turn:{...s.turn,chest:[-16,0,0],armR:[62,0,-4],foreR:[22,0,0],armL:[62,0,4],foreL:[22,0,0]}};else if(e===`attack`&&o===0){let e={turn:{...s.turn,chest:[-14,-8,0],armR:[70,0,24],foreR:[18,0,0],thighL:[22,0,5],shinL:[-24,0,0]}},n=mE(`cannon`,`idle`,0);s=dE(t,[[0,n],[.24,e],[.4,e],[.6,n],[1,n]])}else if(e===`attack`){let e=mE(`cannon`,`idle`,.4),n={turn:{...e.turn,chest:[-10,0,0],armR:[60,0,-60],foreR:[140,0,0],armL:[60,0,60],foreL:[140,0,0]}};s=dE(t,[[0,e],[.2,n],[.55,n],[.85,e],[1,e]])}let c=e===`walk`?[0,0,0]:[0,a,0];for(let[e,t]of Object.entries(s.turn))n.turn[e+r]=t;let l=s.turn.hips??[0,0,0];n.turn[`hips${r}`]=[l[0],l[1]+c[1],l[2]];let u=s.move?.hips??[0,0,0];n.move[`hips${r}`]=[u[0]+i[0],u[1]+i[1],u[2]+i[2]]}),e===`walk`&&(n.turn.wheels=[-360*t,0,0]),e===`attack`){let e=dE(t,[[0,{turn:{}}],[.34,{turn:{}}],[.42,{turn:{gun:[5,0,0]},move:{gun:[0,0,-.3]}}],[.55,{turn:{},move:{gun:[0,0,-.3]}}],[1,{turn:{}}]]);Object.assign(n.turn,e.turn),Object.assign(n.move,e.move)}return n}function vE(e,t,n=`lance`){let r=t*2*cE,i=mE(n,e===`walk`?`idle`:e,t);if(e===`death`){let e={turn:{horse:[0,0,84],neck:[-18,0,0],muzzle:[-10,0,0],tail:[-20,0,0],frontL:[30,0,0],frontLowL:[-50,0,0],frontR:[44,0,0],frontLowR:[-64,0,0],hindL:[-16,0,0],hindLowL:[-14,0,0],hindR:[6,0,0],hindLowR:[-24,0,0],...fE[n],armR:[60,0,-6],foreR:[30,0,0],armL:[70,0,-10],foreL:[30,0,0],hips:[-14,25,6],chest:[-10,0,0],head:[-12,0,10],thighL:[40,0,6],shinL:[-52,0,0],thighR:[16,0,-4],shinR:[-30,0,0]},move:{hips:[-.08,.95,-.1]}},r={turn:{...mE(n,`death`,.3).turn,...pE.turn,horse:[-20,0,16],neck:[14,0,0],frontL:[56,0,0],frontLowL:[-84,0,0],frontR:[40,0,0],frontLowR:[-70,0,0],hindL:[24,0,0],hindR:[20,0,0],hindLowL:[-10,0,0],hindLowR:[-10,0,0]},move:pE.move};return dE(t,[[0,vE(`idle`,0,n)],[.32,r],[.85,e],[1,e]])}let a={};e===`walk`&&[[`frontL`,0],[`hindR`,0],[`frontR`,cE],[`hindL`,cE]].forEach(([e,t])=>{let n=r+t,i=e.slice(-1),o=e.startsWith(`front`);a[e]=[(o?27:23)*oE(n)+(o?4:2),0,0],a[`${o?`frontLow`:`hindLow`}${i}`]=[-(6+(o?62:44)*lE(0,sE(n+.3))),0,0]});let o=e===`walk`?oE(r*2):0,s=e===`walk`?o*3:oE(r)*3;return{turn:{...i.turn,...pE.turn,...a,hips:[-o*2,0,0],horse:[o*1.2,0,0],neck:[s,0,0],muzzle:[-s*.7,0,0],tail:[e===`walk`?-24:-4,0,oE(r)*9]},move:{hips:[0,.63+o*.02,-.02]}}}var yE=[[`hips`,null,[0,.95,0]],[`chest`,`hips`,[0,1.12,0]],[`head`,`chest`,[0,1.5,0]],...[[`L`,1],[`R`,-1]].flatMap(([e,t])=>[[`arm${e}`,`chest`,[t*.2,1.42,0]],[`fore${e}`,`arm${e}`,[t*.23,1.14,0]],[`hand${e}`,`fore${e}`,[t*.23,.88,.01]],[`thigh${e}`,`hips`,[t*.1,.92,0]],[`shin${e}`,`thigh${e}`,[t*.1,.5,.01]],[`foot${e}`,`shin${e}`,[t*.1,.09,-.01]]])],bE=[[`horse`,null,[0,1.25,0]],[`neck`,`horse`,[0,1.4,.55]],[`muzzle`,`neck`,[0,1.95,.98]],[`tail`,`horse`,[0,1.4,-.85]],...[`L`,`R`].flatMap(e=>{let t=e===`L`?.17:-.17;return[[`front${e}`,`horse`,[t,1.1,.48]],[`frontLow${e}`,`front${e}`,[t,.6,.5]],[`hind${e}`,`horse`,[t,1.12,-.58]],[`hindLow${e}`,`hind${e}`,[t,.62,-.7]]]}),...yE.map(([e,t,n])=>[e,t??`horse`,n])],xE=[...yE,...yE.map(([e,t,n])=>[`${e}2`,t&&`${t}2`,n]),[`gun`,null,[0,.52,.35]],[`wheels`,`gun`,[0,.52,.35]]];function SE(e,t){let n=new Map,r=new Map(e.map(([e,,t])=>[e,t])),i=new Map;for(let[a,o,s]of e){let e=o?r.get(o):[0,0,0],c=t.move?.[a]??[0,0,0],[l,u,d]=(t.turn[a]??[0,0,0]).map(bn.degToRad),f=new K().makeRotationFromEuler(new wr(-l,u,d,`YXZ`)).setPosition(s[0]-e[0]+c[0],s[1]-e[1]+c[1],s[2]-e[2]+c[2]),p=o?n.get(o).clone().multiply(f):f;n.set(a,p),i.set(a,p.clone().multiply(new K().makeTranslation(-s[0],-s[1],-s[2])))}return i}var CE=[`idle`,`walk`,`attack`,`death`];function wE(e){let t=nE[e];if(!t)throw Error(`Eigene Figur ${e} fehlt`);let n=new sw;t.sculpt(n);let r=[...t.mounted?bE:t.fighting===`cannon`?xE:yE,[`gear`,`chest`,[-.06,1.24,.06]]],i={},a=[];for(let e of CE){let{frames:n,ms:o,loop:s}=aE(t.fighting,e);i[e]={start:a.length,end:a.length+n-1,frameMs:o};for(let i=0;i<n;i++){let o=i/(s?n:n-1);a.push(SE(r,t.mounted?vE(e,o,t.fighting):t.fighting===`cannon`?_E(e,o):mE(t.fighting,e,o)))}}let o=[[n.body,!1],[n.team,!0]],s=o.map(([e,t])=>{let n=e.position.length/3;return{team:t,positions:new Float32Array(n*a.length*4),normals:new Int8Array(n*a.length*4),uv:new Float32Array(e.uv),colour:new Float32Array(e.colour),lods:[e.fine,e.fine,e.coarse,e.coarse].map(e=>new Uint32Array(e))}}),c=o.map(([e])=>e.weights.map(e=>{let t=e[0][0];return t===`gun`||t===`wheels`?2:+!!t.endsWith(`2`)}));return a.forEach((e,t)=>{let n=o.map(([t])=>TE(t,e)),r=[1/0,1/0,0];o.forEach(([e],t)=>e.prop.forEach((e,i)=>{let a=c[t][i];!e&&a<2&&(r[a]=Math.min(r[a],n[t][i*3+1]))})),o.forEach(([e],i)=>{let a=n[i],o=EE(a,e),l=e.prop.length;for(let e=0;e<l;e++){let n=(t*l+e)*4;s[i].positions.set([a[e*3],Math.max(.006,a[e*3+1]-r[c[i][e]]),a[e*3+2],1],n),s[i].normals.set([0,1,2].map(t=>Math.round(o[e*3+t]*127)),n)}})}),{parts:s,clips:i}}function TE(e,t){let n=new Float32Array(e.position.length),r=new U,i=new U,a=new U;return e.weights.forEach((o,s)=>{r.fromArray(e.position,s*3),a.set(0,0,0);for(let[e,n]of o)a.addScaledVector(i.copy(r).applyMatrix4(t.get(e)),n);a.toArray(n,s*3)}),n}function EE(e,t){let n=new Float32Array(e.length),[r,i,a]=[new U,new U,new U];for(let o=0;o<t.fine.length;o+=3){let[s,c,l]=[t.fine[o]*3,t.fine[o+1]*3,t.fine[o+2]*3];r.fromArray(e,s),i.fromArray(e,c).sub(r),a.fromArray(e,l).sub(r),i.cross(a);for(let e of[s,c,l])n[e]+=i.x,n[e+1]+=i.y,n[e+2]+=i.z}for(let[e,r]of t.seams)for(let t=0;t<3;t++)n[e*3+t]=n[r*3+t]=n[e*3+t]+n[r*3+t];for(let e=0;e<n.length;e+=3)r.fromArray(n,e),r.lengthSq()<1e-16&&r.set(0,1,0),r.normalize().toArray(n,e);return n}async function eD(e){let t=await nb(eb()?`figure.png`:`#f0f0f0`),{parts:n,clips:r}=wE(e);return{clips:r,base:new K,parts:n.map(e=>{let n=new ed({map:t,vertexColors:!0});return e.team&&(n.userData.playerColour=`tint`),{positions:e.positions,normals:e.normals,material:n,uv:new ao(e.uv,2),colour:new ao(e.colour,3),lods:e.lods.map(e=>new ao(e,1))}})}}var tD=66;async function nD(e){if(e.file.startsWith(`own:`))return eD(e.file.slice(4));let t=await tb(e.file);return t.scene.updateMatrixWorld(!0),e.animations?aD(t,e):iD(t,e)}function rD(e){let t=[];return e.scene.traverse(e=>{e.isMesh&&t.push(e)}),t}async function iD(e,t){let n=rD(e),r=await Promise.all(n.map(async t=>{let n=t.geometry.userData,[r,i,...a]=await Promise.all([n.framePositions,n.frameNormals,...n.lodIndices].map(t=>e.parser.getDependency(`accessor`,t))),o=new Float32Array(r.count*4);for(let e=0;e<r.count;e++)o.set([r.getX(e),r.getY(e),r.getZ(e),1],e*4);return{positions:o,lods:a,normals:new Int8Array(i.array),uv:t.geometry.getAttribute(`uv`),material:t.material}})),i=new K().makeRotationY(Math.PI).multiply(n[0].matrixWorld);return{parts:r,clips:t.clips,base:i}}function aD(e,t){let n=rD(e).filter(e=>t.parts.includes(e.name)),r=e=>t.teamParts?.includes(e.name)??!1,i={},a=[];for(let[n,r]of Object.entries(t.animations)){let o=Ed.findByName(e.animations,r);if(!o)throw Error(`${t.file}: Animation ${r} fehlt`);let s=rw(o.duration,tD,n===`idle`||n===`walk`);i[n]={start:a.length,end:a.length+s.length-1,frameMs:tD},a.push(...s.map(e=>({clip:o,time:e})))}let o=[n.filter(e=>!r(e)),n.filter(r)].filter(e=>e.length>0),s=o.map(e=>oD(e,a.length,r(e[0]))),c=new em(e.scene);return a.forEach(({clip:t,time:n},r)=>{c.stopAllAction(),c.clipAction(t).setLoop(ct,1).play().clampWhenFinished=!0,c.setTime(n),e.scene.updateMatrixWorld(!0),o.forEach((e,t)=>cD(e,s[t],r))}),c.stopAllAction(),{parts:s,clips:i,base:new K}}function oD(e,t,n){let r=[],i=[],a=0;for(let t of e){let{geometry:e}=t,n=e.getAttribute(`uv`);for(let e=0;e<n.count;e++)r.push(n.getX(e),n.getY(e));for(let t=0;t<e.index.count;t++)i.push(a+e.index.getX(t));a+=n.count}let o=e[0].material.clone();return n&&(o.userData.playerColour=`solid`),{positions:new Float32Array(a*t*4),normals:new Int8Array(a*t*4),uv:new co(r,2),lods:[new so(i,1)],material:o}}var sD=.01;function cD(e,t,n){let r=new U,i=new U,a=n*t.uv.count*4;for(let n of e){let e=n.geometry.getAttribute(`position`),o=n.geometry.getAttribute(`normal`),s=n;for(let c=0;c<e.count;c++,a+=4)r.fromBufferAttribute(e,c),i.fromBufferAttribute(o,c).multiplyScalar(sD).add(r),s.isSkinnedMesh&&(s.applyBoneTransform(c,r),s.applyBoneTransform(c,i)),r.applyMatrix4(n.matrixWorld),i.applyMatrix4(n.matrixWorld).sub(r).normalize().multiplyScalar(127),t.positions.set([r.x,r.y,r.z,1],a),t.normals.set([i.x,i.y,i.z,0],a)}}var lD=`
  uniform sampler2D uPositions;
  uniform sampler2D uNormals;
  attribute vec3 aFrame; // frame a, frame b, blend
  vec3 framePosition() {
    return mix(texelFetch(uPositions, ivec2(gl_VertexID, int(aFrame.x)), 0).xyz,
               texelFetch(uPositions, ivec2(gl_VertexID, int(aFrame.y)), 0).xyz, aFrame.z);
  }
  vec3 frameNormal() {
    return mix(texelFetch(uNormals, ivec2(gl_VertexID, int(aFrame.x)), 0).xyz,
               texelFetch(uNormals, ivec2(gl_VertexID, int(aFrame.y)), 0).xyz, aFrame.z);
  }
`;function uD(e,t,n){let r=e.onBeforeCompile.bind(e),i=e.customProgramCacheKey();e.onBeforeCompile=(e,i)=>{r(e,i),e.uniforms.uPositions={value:t},e.uniforms.uNormals={value:n},e.vertexShader=lD+e.vertexShader.replace(`#include <beginnormal_vertex>`,`vec3 objectNormal = frameNormal();`).replace(`#include <begin_vertex>`,`vec3 transformed = framePosition();`)},e.customProgramCacheKey=()=>`${i}|frames`}var dD=class e{parts;frames;clips;scale;units=[];group=new _i;toWorld=new K;matrix=new K;level=0;constructor(e,t,n,r,i){this.parts=e,this.frames=t,this.clips=n,this.scale=i,this.toWorld.makeScale(i,i,i).multiply(r);for(let t of e)this.group.add(t.mesh)}static async create(t,n,r){let i=await nD(t),a=new xc(new Float32Array(r*3),3);a.setUsage(Ct);let o=i.parts.map(e=>{let t=e.uv.count,i=e.positions.length/t/4,o=new _c(e.positions,t,i,T,g),s=new _c(e.normals,t,i,T,d);s.internalFormat=`RGBA8_SNORM`,o.needsUpdate=s.needsUpdate=!0;let c=new Co;c.setAttribute(`position`,new ao(new Float32Array(t*3),3)),c.setAttribute(`normal`,new ao(new Float32Array(t*3),3)),c.setAttribute(`uv`,e.uv),e.colour&&c.setAttribute(`color`,e.colour),c.setAttribute(`aFrame`,a),c.setIndex(e.lods[0]);let l=rb(e.material,n);uD(l,o,s);let u=new nl(c,l,r);return u.instanceMatrix.setUsage(Ct),u.customDepthMaterial=new td,uD(u.customDepthMaterial,o,s),u.castShadow=u.receiveShadow=!0,u.frustumCulled=!1,{mesh:u,lods:e.lods}});return new e(o,a,i.clips,i.base,t.scale)}update(e,t,n){let r=0;for(let t of this.units){t.time+=e;let i=this.clips[t.action===`work`?`attack`:t.action]??this.clips.idle,a=t.action===`attack`||t.action===`death`,o=nw(i,t.time,!a);if(o.done&&t.action===`attack`&&this.play(t,`idle`),n(t)){this.matrix.makeRotationY(t.heading).setPosition(t.x,t.y,t.z).multiply(this.toWorld);for(let e of this.parts)e.mesh.setMatrixAt(r,this.matrix);this.frames.setXYZ(r,o.a,o.b,o.mix),r++}}let i=iw(t,this.parts[0].lods.length);for(let e of this.parts)i!==this.level&&e.mesh.geometry.setIndex(e.lods[i]),e.mesh.count=r,e.mesh.visible=r>0,e.mesh.instanceMatrix.needsUpdate=!0;return this.level=i,this.frames.needsUpdate=!0,r}play(e,t){e.action=t,e.time=t===`idle`||t===`work`?Math.random()*3e3:0}},fD=new URLSearchParams(location.search),pD=[`own`,`cc0`],mD=pD.find(e=>e===fD.get(`look`))??pD[0],hD=Number(fD.get(`units`)??0),gD=e=>document.getElementById(e),_D=new mv({antialias:!0,powerPreference:`high-performance`});_D.setPixelRatio(Math.min(devicePixelRatio,2)),_D.shadowMap.enabled=!0,_D.shadowMap.type=1,_D.localClippingEnabled=!0,document.body.prepend(_D.domElement);var vD=new Ti,yD=new q(2898466);vD.background=yD,vD.add(new mf(0xe8efff,6972480,2.1));var bD=new op(0xfff0d2,3.2);bD.castShadow=!0,bD.shadow.mapSize.set(2048,2048),bD.shadow.normalBias=.03,bD.shadow.camera.far=90,vD.add(bD,bD.target);var xD=new U(-14,30,20),SD=new lS(32,()=>gD(`hud`).offsetHeight),CD=[],wD=new nl(new pu(.2,.235,28).rotateX(-Math.PI/2),new fs({color:0xd8ff9a,transparent:!0,opacity:.9,depthWrite:!1}),1e3);wD.position.y=.02,wD.frustumCulled=!1,vD.add(wD);function TD(){_D.setSize(innerWidth,innerHeight)}addEventListener(`resize`,TD),TD();var ED=new tw,eO=new U;function tO(e,t,n,r=0){xO(t,n)&&(eO.set(t,0,n).applyMatrix4(SD.camera.matrixWorldInverse),ED.play(e,function(e,t,n){let r=Math.min(1,14/n)**.7,i=Math.hypot(e,t)/(n*.9+6);return{gain:r*Math.max(0,1-i),pan:Math.max(-.8,Math.min(.8,e/n))}}(eO.x,eO.y,SD.viewHeight),r))}var nO=new u7(vD,SD.camera),rO=new rc(new pu(.85,1,32).rotateX(-Math.PI/2),new fs({color:0xff4a2e,transparent:!0,depthWrite:!1}));rO.position.y=.05,rO.visible=!1;var iO={target:0,size:0,left:0};vD.add(rO);var aO={cavalry:{ring:1.7,bar:1.1,gap:.75},cavalier:{ring:1.7,bar:1.1,gap:.75},cannon:{ring:2.4,bar:.86,gap:1.1}},oO=e=>aO[e]??{ring:1,bar:.82,gap:.5},sO=()=>CD.flatMap(e=>e.batch.units),cO=e=>CD.find(t=>t.civ===e.civ&&t.kind===e.kind).batch,Q,lO,uO,dO,fO,pO=new Map,$=`england`,mO=null,hO=`england`,gO=`france`,_O=null,vO=e=>!_O||e===hO,yO=new b7(vD),bO=()=>_O&&fD.get(`fog`)!==`off`?Q.sight[hO]:null,xO=(e,t)=>bO()?.sees(Math.round(e*1e4),Math.round(t*1e4))??!0,SO=e=>vO(e.civ)||xO(e.x,e.z),CO=(e,t)=>[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]].some(([n,r])=>t(e.x+n*e.halfX,e.z+r*e.halfZ)),wO=e=>vO(e.owner)||CO(e,(e,t)=>bO()?.sees(e,t)??!0),TO=e=>vO(e.owner)||CO(e,(e,t)=>bO()?.knows(e,t)??!0),EO=null,ek={x:innerWidth/2,y:innerHeight/2},tk=e=>[Math.round(e.x*X),Math.round(e.z*X)],nk=new Set;function rk({id:e,owner:t,kind:n,x:r,z:i,struck:a},o){let s={id:e,civ:t,kind:n,x:r/X,y:b2(r/X,i/X),z:i/X,heading:o,action:`idle`,time:0,selected:!1,struck:a,beat:0};cO(s).play(s,`idle`),cO(s).units.push(s),nk.add(e)}function ik(e,t,n,r){rk(Q.addUnit(e,t,...tk(n)),r)}function ak(){let e=E9(_D,new Map([...lO.examples()].map(([e,t])=>[e,function(e){let{center:t,radius:n}=new pa().setFromObject(e).getBoundingSphere(new po);return{object:e,centre:t,radius:n*.72}}(t)])));for(let{civ:t,kind:n,batch:r}of CD){r.units.push({id:0,civ:t,kind:n,x:0,y:0,z:0,heading:.3,action:`idle`,time:0,selected:!1,struck:0,beat:0}),r.update(0,4,()=>!0);let i={object:r.group,centre:new U(0,n===`cannon`?.28:oO(n).bar>1?.46:.35,0),radius:oO(n).ring>1?.44:.34};e.set(`${t}|${n}`,E9(_D,new Map([[n,i]])).get(n)),r.units.length=0}return e}var ok=vv(3);function sk(){return{x:(ok()-.5)*24,z:(ok()-.5)*16}}function ck(e){for(let t=0;t<e;t++){let{civ:e,kind:n}=CD[t%CD.length];ik(e,n,sk(),0)}}var lk=new U;function uk(e){return lk.set(e.x,e.y+.3,e.z).project(SD.camera),{x:(lk.x+1)/2*innerWidth,y:(1-lk.y)/2*innerHeight}}var dk=new nm;function fk(e,t){return Tk(e,t),E2(dk.ray.origin,dk.ray.direction)}var pk=()=>sO().filter(e=>e.selected),mk=()=>pk().filter(e=>e.kind===`citizen`&&e.civ===$).map(e=>e.id),hk=()=>pk().filter(e=>e.kind!==`citizen`&&vO(e.civ));function gk(e,t={}){let n=pk().filter(e=>vO(e.civ));if(!n.length)return;ED.play(`order`);let r=n.reduce((e,t)=>e+t.x,0)/n.length,i=n.reduce((e,t)=>e+t.z,0)/n.length,a=Math.max(...n.map(e=>oO(e.kind).gap)),o=xv(e,n.length,a,Math.atan2(e.x-r,e.z-i)).map(tk);for(let e of t2){let r=n.flatMap((t,n)=>t.civ===e?[{id:t.id,target:o[n]}]:[]);r.length&&Q.issue({type:`move`,owner:e,units:r.map(e=>e.id),targets:r.map(e=>e.target),...t})}}function _k(e){let t=pk();mO=t.length?null:e;let n=(t.find(e=>e.kind===`citizen`)??t[0])?.civ??Q.buildings.get(mO??-1)?.owner;n&&vO(n)&&($=n),mk().length||(EO=null),hk().length||yk(!1)}var vk=!1;function yk(e){vk=e,gD(`minimap`).classList.toggle(`aiming`,e),_D.domElement.classList.toggle(`aiming`,e)}function bk(e,t){gk(e,{fight:!0,queue:t}),t||yk(!1)}function xk(e){let t=e===`scout`?pk().filter(e=>vO(e.civ)):hk();if(t.length){if(e===`fight`)return EO=null,yk(!vk);ED.play(`order`);for(let n of t2){let r=t.filter(e=>e.civ===n).map(e=>e.id);r.length&&Q.issue(e===`stop`||e===`scout`?{type:e===`stop`?`stop`:`explore`,owner:n,units:r}:{type:`stance`,owner:n,units:r,hold:e===`hold`})}}}var Sk=new xl(new Co,new ll({vertexColors:!0,transparent:!0,opacity:.85,depthTest:!1}));Sk.frustumCulled=!1,Sk.renderOrder=5,vD.add(Sk);var Ck=``;function wk(){let e=T9(pk().filter(e=>vO(e.civ)).flatMap(e=>{let t=Q.units.get(e.id);return!t||t.route.length<2&&!t.route[0]?.fight?[]:[{x:e.x,z:e.z,route:t.route.map(e=>({x:e.x/X,z:e.z/X,fight:e.fight}))}]})),t=JSON.stringify(e);if(t===Ck)return;Ck=t;let n=[],r=[],i=(e,t,i,a,o)=>{let s=Math.max(1,Math.ceil(Math.hypot(i-e,a-t)*2));for(let c=0;c<s*2;c++){let l=Math.ceil(c/2)/s,[u,d]=[e+(i-e)*l,t+(a-t)*l];n.push(u,b2(u,d)+.06,d),r.push(...o?[1,.12,.05]:[.5,1,.25])}};for(let{from:t,to:n,fight:r}of e){i(t.x,t.z,n.x,n.z,r);let e=[[.25,0],[0,.25],[-.25,0],[0,-.25]];e.forEach(([t,a],o)=>{let[s,c]=e[(o+1)%4];i(n.x+t,n.z+a,n.x+s,n.z+c,r)})}Sk.geometry.dispose(),Sk.geometry=new Co().setAttribute(`position`,new co(n,3)).setAttribute(`color`,new co(r,3)),Sk.visible=e.length>0}function Tk(e,t){dk.setFromCamera(new H(e/innerWidth*2-1,1-t/innerHeight*2),SD.camera)}function Ek({type:e,turns:t}){let n=fk(ek.x,ek.y);if(!n)return null;if(!by.includes(e))return{x:_2(n.x),z:_2(n.z),turns:t};let r=lO.drawn().filter(e=>e.owner===$);return e===`gate`?ox(n,r,t):{...ax(n,r),turns:0}}function eA(){let e=EO&&Ek(EO);if(!EO||!e)return[];let t=fk(ek.x,ek.y),n=EO.from?rx(EO.from,{x:t.x*X,z:t.z*X}):[[e.x,e.z]],r=new Set([...Q.buildings.values()].filter(e=>e.owner===$&&e.type!==`gate`&&by.includes(e.type)).map(e=>`${e.x}|${e.z}`)),i=Q.stock[$].stone;return n.slice(0,80).filter(([e,t])=>!r.has(`${e}|${t}`)).map(([e,t])=>{let n=nA(`wall`,e,t,0);return n&&(i-=wv[$].wall.cost.stone??0),{x:e,z:t,allowed:n&&i>=0}})}function tA(e){let t=eA(),n=t.filter(e=>nA(`wall`,e.x,e.z,0)).map(e=>[e.x,e.z]);n.length?(tO(`place`,n[0][0]/X,n[0][1]/X),Q.issue({type:`wall`,owner:$,units:mk(),cells:n,queue:e})):t.length&&uO.refused(`space`),EO=e?{type:`wall`,turns:0}:null}var nA=(e,t,n,r)=>(bO()?.knows(t,n)??!0)&&Q.canPlace($,e,t,n,r);function rA(e){let t=EO&&Ek(EO);if(!EO||!t)return;let{type:n}=EO;if(n===`wall`){EO.from=t;return}let{turns:r}=t;if(!nA(n,t.x,t.z,r))return uO.refused(`space`);if(!Q.affordable($,n))return uO.refused(`resources`);tO(`place`,t.x/X,t.z/X),Q.issue({type:`place`,owner:$,building:n,...t,units:mk(),queue:e}),e||(EO=null)}var iA=new U;function aA(e,t){let n=dO.pick(dk);for(let r of Q.deposits.values())if(t?r.farm===t.id:r.key===n||(r.animal?dk.ray.distanceToPoint(iA.set(r.x/1e4,b2(r.x/1e4,r.z/1e4)+.3,r.z/1e4))<.35:e&&Math.hypot(e.x*1e4-r.x,e.z*1e4-r.z)<r.r))return r.id}function oA(e,t,n){let r=pk().filter(e=>e.civ===$).map(e=>e.id),i=r.length?function(e,t,n){return n[fS(n.map(uk),e,t,Math.max(14,innerHeight/SD.viewHeight*.35))]}(e,t,sO().filter(e=>e.civ!==$&&e.action!==`death`&&SO(e))):void 0,a=i?Q.units.get(i.id):n?.owner===$?void 0:n;return!a||!r.length?!1:(ED.play(`order`),Q.issue({type:`attack`,owner:$,units:r,target:a.id}),iO={target:a.id,size:`halfX`in a?Math.max(a.halfX,a.halfZ)/X*1.25:.4,left:.7},!0)}function sA(e,t){let n=Q.buildings.get(mO??-1);if(!n||!vO(n.owner)||!eM(n).length)return!1;let[r,i]=tk(e);return Q.issue({type:`rally`,owner:$,building:n.id,x:r,z:i,deposit:t}),!0}function cA(e,t,n){if(EO||vk){EO=null,yk(!1);return}let r=fk(e,t);if(r&&(n.fight||n.queue)&&pk().length)return gk(r,n);Tk(e,t);let i=Q.buildings.get(lO.pick(dk,r)??-1);if(r&&sA(r,aA(r,i)??null)||oA(e,t,i))return;let a=mk(),o=i&&(!i.done||i.type!==`farm`||i.owner!==$)?void 0:aA(r,i);a.length&&(o||i?.owner===$)&&ED.play(`order`),o&&a.length?Q.issue({type:`gather`,owner:$,units:a,deposit:o}):i?.done&&i.owner===$&&ay.includes(i.type)&&a.some(e=>Q.units.get(e)?.load)?Q.issue({type:`deliver`,owner:$,units:a,building:i.id}):i&&(!i.done||i.damage>0)&&i.owner===$&&a.length?Q.issue({type:`construct`,owner:$,units:a,building:i.id,queue:!1}):r&&gk(r)}function lA(){for(let e of[`pointerdown`,`keydown`])addEventListener(e,()=>ED.start(),{capture:!0});for(let e of document.querySelectorAll(`#sound button[data-sound]`)){let t=e.dataset.sound;e.setAttribute(`aria-pressed`,String(ED.on[t])),e.addEventListener(`click`,()=>{e.blur(),e.setAttribute(`aria-pressed`,String(ED.toggle(t)))})}}var uA=1,dA=null;try{dA=localStorage}catch{}var fA=new g9(dA),pA=`rts.load`,mA=!1,hA;function gA(){return{format:uA,look:mD,sim:Q.save(),rival:_O?.save()??null,view:SD.save(),speed:wA,active:$,groups:CA.entries(),headings:sO().filter(e=>e.action!==`death`).map(e=>[e.id,e.heading]),standing:[...pO.keys()],remembered:lO.remembered(),decided:hM}}function _A(){let e=null;try{e=sessionStorage.getItem(pA),sessionStorage.removeItem(pA)}catch{}let t=e===null?null:fA.get(e);return t?.format===uA&&t.look===mD?t:null}function vA(e){let t=fA.get(e);if(t?.format!==uA||!pD.includes(t.look))gD(`menu`).querySelector(`h1`).textContent=`Passt nicht mehr zu dieser Version`;else{sessionStorage.setItem(pA,e),fD.set(`look`,t.look);for(let e of[`units`,`opponent`])fD.delete(e);location.search===`?${fD}`?location.reload():location.search=fD.toString()}}function yA(e){let t=new Map(e.headings);for(let e of Q.units.values())rk(e,t.get(e.id)??0);let n=new Set(e.standing);for(let[e,{key:t}]of pO)n.has(e)||(dO.hide(t),pO.delete(e));lO.remember(e.remembered,Q);for(let[t,n]of e.groups)CA.save(t,n);SD.restore(e.view),ej(e.speed),{active:$,decided:hM}=e,gM=vM()}function bA(){let e=()=>Math.floor(Q.time/10/60);hA=new f9(gD(`menu`),{paused:e=>{mA=e,SD.freeze(e)},saves:()=>fA.list(),suggestion:()=>`Partie ${fA.list().length+1}`,save:(t,n)=>{let r=e()===1?`1 Minute`:`${e()} Minuten`;return fA.put(t,`${r} gespielt · Gegner ${dM[_O?.level??`off`]}`,gA(),Date.now(),n)!==null},load:vA,remove:e=>fA.remove(e),restart:()=>location.reload()}),gD(`keys`).addEventListener(`click`,e=>{e.currentTarget.blur(),xA()}),gD(`openmenu`).addEventListener(`click`,e=>{e.currentTarget.blur(),hA.open()})}function xA(){let e=gD(`help`);e.hidden=!e.hidden,gD(`keys`).setAttribute(`aria-expanded`,String(!e.hidden))}var SA=400,CA=new x7,wA=1,TA=null,EA=null;function ej(e){wA=e;let t=`Tempo ${String(wA).replace(`.`,`,`)}×`;return gD(`speed`).textContent=wA===1?``:t,t}function tj(e,t=!1){for(let n of sO())n.selected=e.includes(n.id)||t&&n.selected;_k(null)}function nj(e){let t=sO().filter(t=>e.includes(t.id));t.length&&SD.centre(t.reduce((e,t)=>e+t.x,0)/t.length,t.reduce((e,t)=>e+t.z,0)/t.length)}var rj=e=>[...Q.units.values()].filter(t=>t.owner===$&&t.state===`idle`&&t.kind===`citizen`===e).map(e=>e.id).sort((e,t)=>e-t);function ij(e,t,n){let r=rj(e);if(!r.length)return uO.say(e?`Alle Bürger arbeiten.`:`Kein Soldat ist frei.`);if(t)return tj(r);TA=S7(r,TA),tj([TA],n),nj([TA])}function aj(){let e=S7([...Q.buildings.values()].filter(e=>e.owner===$&&e.type===`town_center`).map(e=>e.id),EA);if(e===void 0)return uO.say(`Kein Stadtzentrum vorhanden.`);EA=e;let{x:t,z:n}=Q.buildings.get(e);for(let e of sO())e.selected=!1;_k(e),SD.centre(t/X,n/X)}function oj(e,t){let n=pk().map(e=>e.id);if(t.ctrlKey||t.metaKey){if(!n.length)return;CA.save(e,n),uO.say(`Gruppe ${e}: ${n.length} ${n.length===1?`Einheit`:`Einheiten`}`)}else if(t.shiftKey)CA.add(e,n),uO.say(`Gruppe ${e}: ${CA.get(e,e=>Q.units.has(e)).length} Einheiten`);else{let n=CA.get(e,e=>Q.units.has(e)),r=CA.pressed(e,t.timeStamp);if(!n.length)return;tj(n),(r||t.altKey)&&nj(n)}}var sj={KeyA:`fight`,KeyT:`hold`,KeyJ:`loose`,KeyI:`scout`};function cj(e){let t=/^(?:Digit|Numpad)(\d)$/.exec(e.code),n=e.ctrlKey||e.metaKey||e.altKey;if(!n&&(e.key===`+`||e.key===`-`))uO.say(ej(function(e,t){return C7[Math.max(0,Math.min(C7.length-1,C7.indexOf(e)+t))]}(wA,e.key===`+`?1:-1)));else if(t)oj(Number(t[1]),e);else if(n)return!1;else if(e.code===`KeyH`)aj();else if(e.code===`Tab`)ij(!0,!1,e.shiftKey);else if(e.code===`F1`)xA();else if(e.code===`F2`)ij(!0,!0,!1);else if(e.code===`Comma`)ij(!1,!1,e.shiftKey);else if(e.code===`F3`)ij(!1,!0,!1);else if(e.code in sj&&(hk().length||e.code===`KeyI`&&mk().length))e.repeat||xk(sj[e.code]);else return!1;return!0}function lj(){SD.taken=e=>e in sj&&hk().length>0;let e=_D.domElement,t=gD(`marquee`),n=null,r={time:0,unit:0};e.addEventListener(`contextmenu`,e=>e.preventDefault()),addEventListener(`pointermove`,e=>{Object.assign(ek,{x:e.clientX,y:e.clientY})}),e.addEventListener(`pointerdown`,t=>{if(Object.assign(ek,{x:t.clientX,y:t.clientY}),t.button===0&&EO)rA(t.shiftKey),e.setPointerCapture(t.pointerId);else if(t.button===0&&vk){let e=fk(t.clientX,t.clientY);e&&bk(e,t.shiftKey)}else t.button===0?(n={x:t.clientX,y:t.clientY},e.setPointerCapture(t.pointerId)):t.button===2&&cA(t.clientX,t.clientY,{fight:t.ctrlKey,queue:t.shiftKey})}),e.addEventListener(`pointermove`,e=>{if(!n)return;let r=uS(n.x,n.y,e.clientX,e.clientY);Object.assign(t.style,{display:`block`,left:`${r.left}px`,top:`${r.top}px`,width:`${r.right-r.left}px`,height:`${r.bottom-r.top}px`})}),e.addEventListener(`pointerup`,e=>{if(e.button===0&&EO?.from)return tA(e.shiftKey);if(!n||e.button!==0)return;let i=sO().filter(e=>e.action!==`death`&&SO(e)),a=i.map(uk),o=uS(n.x,n.y,e.clientX,e.clientY),s=o.right-o.left<5&&o.bottom-o.top<5,c=s?fS(a,e.clientX,e.clientY,Math.max(14,innerHeight/SD.viewHeight*.35)):-1,l=i[c],u=l!==void 0&&l.id===r.unit&&e.timeStamp-r.time<SA;r={time:u?0:e.timeStamp,unit:l?.id??0};let d=u?function(e,t,n,r){return e.map((e,i)=>e.civ===n.civ&&e.kind===n.kind&&dS(r,t[i].x,t[i].y))}(i,a,l,{left:0,top:0,right:innerWidth,bottom:innerHeight-gD(`hud`).offsetHeight}):null;if(i.forEach((t,n)=>{t.selected=(d?d[n]:s?n===c:dS(o,a[n].x,a[n].y))||e.shiftKey&&t.selected}),!s&&i.some(e=>e.selected&&vO(e.civ)))for(let e of i)e.selected&&=vO(e.civ);let f=fk(e.clientX,e.clientY);Tk(e.clientX,e.clientY),_k(s&&c<0?lO.pick(dk,f):null),n=null,t.style.display=`none`}),e.addEventListener(`pointercancel`,()=>{n=EO=null,t.style.display=`none`}),addEventListener(`keydown`,e=>{if(!hA.isOpen){if(cj(e))return e.preventDefault();if(e.code===`KeyL`&&(fD.set(`look`,pD[(pD.indexOf(mD)+1)%pD.length]),location.search=fD.toString()),e.code===`Escape`&&(e.preventDefault(),!EO&&!vk&&hA.open(),EO=null,yk(!1)),e.code===`KeyR`&&EO&&(EO.turns=(EO.turns+1)%4),e.code===`Delete`){mO!==null&&Q.issue({type:`demolish`,owner:$,building:mO});for(let e of pk())vO(e.civ)&&Q.issue({type:`kill`,owner:e.civ,units:[e.id]})}}})}var uj=new gi;function dj(){let e=0;for(let t of sO())!t.selected||e>=1e3||!SO(t)||(r4(uj,t.x,t.z),uj.scale.setScalar(oO(t.kind).ring),uj.updateMatrix(),wD.setMatrixAt(e++,uj.matrix));return wD.count=e,wD.instanceMatrix.needsUpdate=!0,e}function fj(){let e=SD.viewHeight*Math.max(1,innerWidth/innerHeight)*.75+3;bD.target.position.copy(SD.target),bD.position.copy(SD.target).add(xD);let t=bD.shadow.camera;Math.abs(t.right-e)>.01&&(Object.assign(t,{left:-e,right:e,top:e,bottom:-e}),t.updateProjectionMatrix())}var pj=3e4,mj={wood:`chop`,gold:`pick`,stone:`pick`,farm:`pick`,site:`hammer`},hj=e=>e.state===`attack`&&e.foe===null&&e.gather!==null?Q.deposits.get(e.gather):void 0;function gj(e,t){for(let e of Q.units.values())nk.has(e.id)||rk(e,0);for(let{batch:n}of CD){let r=n.units.findIndex(e=>e.action===`death`&&e.time>pj);r>=0&&n.units.splice(r,1);for(let r of n.units){if(r.action===`death`)continue;let i=Q.units.get(r.id);if(!i){n.play(r,`death`),r.selected=!1;continue}r.x=(i.lastX+(i.x-i.lastX)*e)/X,r.z=(i.lastZ+(i.z-i.lastZ)*e)/X,r.y=b2(r.x,r.z);let a=i.foe!==null&&i.state===`attack`?Q.units.get(i.foe)??Q.buildings.get(i.foe):hj(i)??(i.state===`work`?i.gather===null?Q.buildings.get(i.jobs[0]):Q.deposits.get(i.gather):void 0),[o,s]=a?[a.x-i.x,a.z-i.z]:[i.x-i.lastX,i.z-i.lastZ];if((o||s)&&(r.heading=bv(r.heading,o,s,t)),i.struck!==r.struck&&i.state===`attack`){r.struck=i.struck,n.play(r,`attack`);let e=hj(i)?`arrow`:my[i.owner][i.kind]?.weapon,t=i.foe!==null&&Q.units.has(i.foe);tO(e===`gun`?`shot`:e===`cannon`?`cannon`:e===`arrow`?`arrow`:e===`tool`||!t?`hit`:`sword`,r.x,r.z,.4)}let c=Math.floor(Q.time/11+i.id*.37);if(i.state===`work`&&c!==r.beat){let e=i.gather===null?`site`:Q.deposits.get(i.gather)?.source,t=e&&mj[e];t&&tO(t,r.x,r.z)}r.beat=c;let l=i.state===`idle`||i.state===`attack`;(l?r.action===`walk`||r.action===`work`:r.action!==i.state)&&n.play(r,l?`idle`:i.state)}}}var _j=new U,vj=new U,yj=[],bj=0,xj=e=>[...Q.units.values()].some(t=>t.owner===e.owner&&Math.abs(t.x-e.x)<e.halfX+1e4&&Math.abs(t.z-e.z)<e.halfZ+5e3),Sj=0,Cj=1.6;function wj(e,t,n){nO.begin(t);let r=Q.time-1+e,i=e=>b2(e.x/X,e.z/X);for(let e of Q.shots){let t=Q.units.get(e.target)??Q.buildings.get(e.target)??Q.deposits.get(e.target);if(!e.missile||!t||r<e.start||!xO(e.x/1e4,e.z/1e4)&&!xO(t.x/1e4,t.z/1e4))continue;if(e.missile!==`arrow`&&e.id>bj){yj.push(e);let[n,r]=[t.x-e.x,t.z-e.z],a=Math.atan2(n,r),[o,s,c]=e.missile===`gun`?[.42,.47,.42]:[.52,.3,1.25];nO.shoot(e.x/X+Math.sin(a)*o,i(e)+s,e.z/X+Math.cos(a)*o,a,c)}if(e.missile===`gun`)continue;let n=Q.buildings.has(e.from);n&&e.id>Sj&&(Sj=e.id,tO(`arrow`,e.x/X,e.z/X)),_j.set(e.x/X,i(e)+(n?Cj:.42),e.z/X),vj.set(t.x/X,i(t)+(`halfX`in t?.6:.32),t.z/X);let a=Math.min(1,(r-e.start)/Math.max(1,e.end-e.start));e.missile===`arrow`?nO.arrow(_j,vj,a):nO.ball(_j,vj,a)}for(let e of yj)bj=Math.max(bj,e.id);for(let e=yj.length-1;e>=0;e--){let t=yj[e];if(Q.shots.includes(t))continue;yj.splice(e,1);let n=Q.units.get(t.target)??Q.buildings.get(t.target);if(t.missile!==`cannon`||!n)continue;let[r,i]=[n.x/X,n.z/X];nO.strike(r,b2(r,i)+(`halfX`in n?.6:.15),i),tO(`impact`,r,i)}for(let e of sO()){let t=Q.units.get(e.id),n=my[e.civ][e.kind]?.health??1;t&&SO(e)&&(e.selected||t.health<n)&&nO.bar(e.x,e.y+oO(e.kind).bar,e.z,.4,t.health/n)}lO.showDamage(nO,mO,n/1e3,t),nO.end(),iO.left-=t;let a=Q.units.get(iO.target)??Q.buildings.get(iO.target);rO.visible=iO.left>0&&a!==void 0,rO.visible&&a&&(r4(rO,a.x/X,a.z/X),rO.position.y+=.05,rO.scale.setScalar(iO.size*(1+.25*Math.sin(iO.left*18))))}function Tj(){for(let[e,{key:t,x:n,z:r,source:i}]of pO)!Q.deposits.has(e)&&xO(n,r)&&(i===`wood`?tO(`tree`,n,r):(i===`gold`||i===`stone`)&&tO(`pick`,n,r),dO.hide(t),pO.delete(e))}function Ej(){lO.showLine(EO?.type===`wall`?eA():[]);let e=EO&&EO.type!==`wall`&&Ek(EO);if(!EO||!e)return lO.hideGhost();let t=nA(EO.type,e.x,e.z,e.turns)&&Q.affordable($,EO.type);lO.showGhost($,EO.type,e.x,e.z,e.turns,t)}function eM({owner:e,type:t}){return Object.entries(oy[e]).flatMap(([n,r])=>r.building===t&&Q.knows(e,r)&&CD.some(t=>t.civ===e&&t.kind===n)?[n]:[])}var tM=({owner:e,type:t})=>Object.entries(sy).flatMap(([n,r])=>r.building===t&&Q.age[e]<r.age?[n]:[]);function nM(){let e=Q.buildings.get(mO??-1);e||(mO=null),lO.select(e);let t=pk(),n={};for(let{id:e}of t){let t=Q.units.get(e)?.load;t&&(n[t.resource]=(n[t.resource]??0)+t.amount)}let r=t.length===1?t[0]:e&&{x:e.x/1e4,z:e.z/1e4};uO.update({high:r!==void 0&&b2(r.x,r.z)>=_y.from,civ:$,stock:Q.stock[$],units:t,building:e,carried:n,single:t.length===1?Q.units.get(t[0].id):void 0,buildable:mk().length?lO.available($).filter(e=>!uy[$].includes(e)&&Q.knows($,wv[$][e])):[],orders:hk().length&&!mk().length?{aiming:vk,hold:hk().every(e=>Q.units.get(e.id)?.hold),scout:hk().every(e=>Q.units.get(e.id)?.scout)}:null,age:Q.age[$],researchable:e?.done&&vO(e.owner)?tM(e):[],trainable:e?.done&&vO(e.owner)?eM(e):[],population:Q.population($),placing:EO?.type??null})}var rM={wood:`#2f5423`,gold:`#f2c230`,stone:`#b9b9b4`,forage:`#c2475a`,hunt:`#8a6238`,farm:`#d9b44a`},iM={england:`#ff4a34`,france:`#4f86ff`},aM=new C9,oM,sM=0,cM=new Map;function lM(e){let t=new Map,n=(n,r,i,a)=>{t.set(n,r),r<(cM.get(n)??r)&&aM.raise(i/X,a/X,e)};for(let e of Q.units.values())e.owner===hO&&n(e.id,e.health,e.x,e.z);for(let e of Q.buildings.values())e.owner===hO&&n(e.id,-e.damage,e.x,e.z);cM=t}function uM(e,t){if((sM-=e)>0)return;sM=.1,_O&&lM(t);let n=[];for(let e of lO.drawn())n.push({x:e.x/X,z:e.z/X,colour:e.type===`farm`?rM.farm:iM[e.owner],size:e.type===`town_center`?7:e.type===`wall`||e.type===`gate`?2.5:5});for(let e of sO())e.action!==`death`&&SO(e)&&n.push({x:e.x,z:e.z,colour:e.selected?`#ffffff`:iM[e.civ],size:2.5});let r=()=>[...pO.values()].filter(e=>e.source!==`hunt`).map(e=>({x:e.x,z:e.z,colour:rM[e.source],size:e.source===`wood`?2:3}));for(let e of Q.deposits.values())e.source===`hunt`&&xO(e.x/1e4,e.z/1e4)&&n.push({x:e.x/X,z:e.z/X,colour:rM.hunt,size:2});let i=function(e,t,n,r,i,a){let o=v9(e.x,e.z,t),s=n*r/i;return{x:o.x-s/2,y:o.y-n/2,width:s,height:n*(1-a/i)}}(SD.target,SD.yaw,SD.viewHeight,innerWidth,innerHeight,gD(`hud`).offsetHeight);oM.draw(r,pO.size,n,i,aM.active(t),bO())}var dM={off:`aus`,easy:`leicht`,normal:`normal`},fM=[`normal`,`easy`,`off`];function pM(e,t){let n=e=>CD.some(t=>t.civ===gO&&t.kind===e)||lO.available(gO).includes(e);_O=e===`off`?null:t?CS.restore(gO,t,n):new CS(gO,e,n,Q.time),gD(`rival`).textContent=`Gegner: ${dM[e]}`,_O&&($=hO)}function mM(e){let t=null;try{t=localStorage.getItem(`rts.opponent`)}catch{}let n=hD?`off`:fD.get(`opponent`)??t,r=fM.find(e=>e===n)??`normal`;e&&(r=e.rival?.level??`off`),pM(r,e?.rival);let i=gD(`rival`);i.addEventListener(`click`,()=>{i.blur(),r=fM[(fM.indexOf(r)+1)%fM.length],pM(r),tj([]);try{localStorage.setItem(`rts.opponent`,r)}catch{}}),gD(`again`).addEventListener(`click`,()=>location.reload()),gD(`stay`).addEventListener(`click`,()=>{gD(`end`).hidden=!0})}var hM=!1,gM=0,_M=-1/0;function vM(){let e=0;for(let t of Q.buildings.values())t.owner===hO&&(e+=t.damage);return e}function yM(){if(!_O)return;let e=vM();if(e>gM&&Q.time-_M>300&&(_M=Q.time,uO.say(`Dein Dorf wird angegriffen!`),ED.play(`refused`)),gM=e,hM||!Q.isBeaten(hO)&&!Q.isBeaten(gO))return;hM=!0;let t=Q.isBeaten(gO);gD(`end`).querySelector(`h1`).textContent=t?`Sieg!`:`Niederlage`,gD(`end`).querySelector(`p`).textContent=`${t?`Alle Gebäude des Gegners sind zerstört`:`Alle Deine Gebäude sind zerstört`} (${Math.round(Q.time/10/60)} Minuten).`,gD(`end`).hidden=!1}var bM=.1,xM=0;function SM(e){for(xM+=e*wA;xM>=bM;){if(xM-=bM,hD)for(let e of Q.units.values())e.state===`idle`&&Q.issue({type:`move`,owner:e.owner,units:[e.id],targets:[tk(sk())]});_O?.think(Q),Q.tick()}for(let e of Q.takeEvents())if(e.type===`destroyed`||e.type===`advanced`||vO(e.owner)){if(e.type===`refused`)uO.refused(e.reason),ED.play(`refused`);else if(e.type===`destroyed`)uO.lost(e.owner,e.building),tO(`collapse`,e.x/X,e.z/X);else if(e.type===`explored`)uO.explored(e.hurt),ED.play(e.hurt?`refused`:`done`);else if(e.type===`advanced`)uO.advanced(e.owner,Q.age[e.owner],!_O||e.owner===hO),ED.play(`done`);else{let t=Q.buildings.get(e.building);if(!t||e.type===`finished`&&t.type===`wall`)continue;e.type===`finished`&&uO.say(`${uO.buildingName(t.type)} fertig.`),tO(e.type===`finished`?`done`:`trained`,t.x/X,t.z/X)}}}var CM={frames:0,cpuMs:0,since:performance.now(),fps:0,drawn:0},wM=performance.now();function TM(e){let t=mA?0:Math.min(.25,(e-wM)/1e3);wM=e;let n=performance.now();SD.update(t),SM(t),gj(xM/bM,t*wA),vD.background=bO()?p7:yD,yO.update(bO(),t),lO.sync(Q,wO,TO),lO.moveGates(xj,t*wA),wj(xM/bM,t,e),yM();let r=0;for(let e of Q.units.values())e.state===`attack`&&e.foe!==null&&r++;ED.update(r,t),Tj(),fO.update(Q,xM/bM,t*wA,(e,t)=>xO(e/X,t/X)),Ej(),nM(),uM(t,e/1e3);let i=0,a=SD.camera.right+1,o=SD.camera.top+1,s=e=>SO(e)?(lk.set(e.x,e.y+.3,e.z).applyMatrix4(SD.camera.matrixWorldInverse),Math.abs(lk.x)<a&&Math.abs(lk.y)<o):!1;for(let{batch:e}of CD)i+=e.update(t*1e3*wA,SD.viewHeight,s);let c=dj();wk(),fj(),_D.render(vD,SD.camera),CM.frames++,CM.cpuMs+=performance.now()-n,CM.drawn=i,e-CM.since>500&&(CM.fps=CM.frames*1e3/(e-CM.since),gD(`info`).textContent=`${CM.fps.toFixed(0)} Bilder/s · ${(CM.cpuMs/CM.frames).toFixed(1)} ms CPU · ${sO().length} Einheiten (${i} sichtbar) · ${_D.info.render.calls} Zeichenaufrufe · ${(_D.info.render.triangles/1e3).toFixed(0)}k Dreiecke${c?` · ${c} ausgewählt`:``}`,Object.assign(CM,{frames:0,cpuMs:0,since:e}))}(async function(){let e=await E6(mD===`original`?`./`:`./${mD}/`),t=Math.max(300,hD),[n,r]=await Promise.all([h5(vD,e),n7.create(vD,e),...t2.flatMap(n=>Object.entries(e.units[n]).map(async([e,r])=>{let i=await dD.create(r,f5[n],t);CD.push({civ:n,kind:e,batch:i}),vD.add(i.group)}))]);lO=r,dO=n,fO=new y4(vD);let i=g2(f2(e)),a=_A();Q=new tx(i);for(let e of Q.deposits.values())pO.set(e.id,{key:e.key,x:e.x/X,z:e.z/X,source:e.source});if(a)Q=tx.restore(i,a.sim);else for(let e of t2)for(let{type:t,x:n,z:r,turns:i}of o2(e))t&&lO.available(e).includes(t)&&Q.knows(e,wv[e][t])&&Q.addBuilding(e,t,...tk({x:n,z:r}),i);uO=new u9(ak(),{train:(e,t)=>{mO!==null&&Q.issue({type:`train`,owner:$,building:mO,kind:e,count:t})},untrain:e=>{mO!==null&&Q.issue({type:`untrain`,owner:$,building:mO,kind:e})},build:e=>{Q.affordable($,e)?EO={type:e,turns:0}:uO.refused(`resources`)},order:xk,cancel:e=>Q.issue({type:`cancel`,owner:$,building:e})}),CD.sort((e,t)=>`${e.civ}${e.kind}`.localeCompare(`${t.civ}${t.kind}`)),hD?ck(hD):a||function(){for(let e of t2)for(let{kind:t,heading:n,...r}of v2(e))CD.some(n=>n.civ===e&&n.kind===t)&&ik(e,t,r,n)}(),SD.jump(0,0,hD?16:22),lj(),lA(),oM=new w9(gD(`minimap`),64,()=>SD.yaw,{look:({x:e,z:t},n,r)=>{vk&&n?bk({x:e,z:t},r.shiftKey):SD.centre(e,t)},order:(e,t)=>{vk?yk(!1):sA(e,null)||gk(e,{fight:t.ctrlKey,queue:t.shiftKey})}}),bA(),mM(a),a?yA(a):_O&&SD.jump(e2[hO].x,e2[hO].z,16),gD(`message`).remove(),fD.has(`still`)||_D.setAnimationLoop(TM),Object.assign(window,{poc:{view:SD,batches:CD,stats:CM,renderer:_D,scene:vD,sim:Q,spawn:ik,sendSelected:gk,onScreen:uk,allUnits:sO,advance:(e,t=1)=>{_D.setAnimationLoop(null);for(let n=0;n<t;n++)TM(wM+e*1e3/t);return _D.domElement.toDataURL(`image/png`)},sound:ED,ready:!0,advanceSim:e=>{for(let t=0;t<e;t++)_O?.think(Q),Q.tick()}}})})().catch(e=>{console.error(e),gD(`message`).textContent=e instanceof Error?e.message:String(e)});