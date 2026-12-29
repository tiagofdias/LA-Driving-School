import{$ as ca,A as Cf,B as wf,C as rp,D as i,E as a,F as o,G as s,H as c,I as l,J as u,K as d,L as f,M as p,N as m,O as h,Q as g,R as _,S as v,T as y,U as b,V as x,W as S,X as C,Y as w,Z as T,_ as E,a as D,b as O,c as k,d as A,et as j,f as M,g as N,h as ee,i as P,j as te,k as ne,l as re,m as ie,n as ae,o as oe,p as F,q as I,r as se,s as ce,t as le,tt as ue,u as de,v as fe,w as pe,x as me,y as he,z as ge}from"./index-DPZ68Rtr.js";var _e=`attached`,ve=1e3,ye=1001,be=1002,xe=1003,Se=1004,L=1005,Ce=1006,we=1007,Te=1008,Ee=1009,et=1010,tt=1011,nt=1012,R=1013,rt=1014,it=1015,at=1016,ot=1017,st=1018,ct=1020,z=35902,B=35899,lt=1021,ut=1022,dt=1023,ft=1026,pt=1027,mt=1028,ht=1029,gt=1030,_t=1031,vt=1033,yt=33776,bt=33777,xt=33778,St=33779,Ct=35840,wt=35841,Tt=35842,Et=35843,en=36196,tn=37492,nn=37496,rn=37488,an=37489,on=37490,sn=37491,cn=37808,ln=37809,un=37810,dn=37811,fn=37812,pn=37813,mn=37814,hn=37815,gn=37816,_n=37817,vn=37818,yn=37819,bn=37820,xn=37821,Sn=36492,Cn=36494,wn=36495,Tn=36283,En=36284,er=36285,tr=36286,nr=2201,rr=2202,ir=2300,ar=2301,or=2302,sr=2303,cr=2400,lr=2401,ur=2402,dr=2500,fr=2501,pr=3200,mr=`srgb`,hr=`srgb-linear`,gr=`linear`,_r=`srgb`,vr=7680,yr=35044,br=35048,xr=2e3;function Sr(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var Cr={};function wr(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tr(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=Tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=Tr(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Er(...e){let t=e.join(` `);t in Cr||(Cr[t]=!0,V(...e))}var ei={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ni=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ri=1234567,ii=Math.PI/180,ai=180/Math.PI;function oi(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(ni[e&255]+ni[e>>8&255]+ni[e>>16&255]+ni[e>>24&255]+`-`+ni[t&255]+ni[t>>8&255]+`-`+ni[t>>16&15|64]+ni[t>>24&255]+`-`+ni[n&63|128]+ni[n>>8&255]+`-`+ni[n>>16&255]+ni[n>>24&255]+ni[r&255]+ni[r>>8&255]+ni[r>>16&255]+ni[r>>24&255]).toLowerCase()}function U(e,t,n){return Math.max(t,Math.min(n,e))}function si(e,t){return(e%t+t)%t}function ci(e,t,n){return(1-n)*e+n*t}function li(e){return 2**Math.floor(Math.log2(e))}function ui(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function di(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ui(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function fi(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=ui(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var pi={DEG2RAD:ii,RAD2DEG:ai,generateUUID:oi,clamp:U,euclideanModulo:si,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:ci,damp:function(e,t,n,r){return ci(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(si(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ri=e);let t=ri+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ii},radToDeg:function(e){return e*ai},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:li,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:fi,denormalize:di},W=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mi=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(U(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gi.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gi.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hi.copy(this).projectOnVector(e),this.sub(hi)}reflect(e){return this.sub(hi.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(U(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hi=new G,gi=new mi,K=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Er(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_i.makeScale(e,t)),this}rotate(e){return Er(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_i.makeRotation(-e)),this}translate(e,t){return Er(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_i.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_i=new K,vi=new K().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yi=new K().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),bi=function(){let e={enabled:!0,workingColorSpace:hr,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xi(e.r),e.g=xi(e.g),e.b=xi(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Si(e.r),e.g=Si(e.g),e.b=Si(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?gr:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[hr]:{primaries:t,whitePoint:r,transfer:gr,toXYZ:vi,fromXYZ:yi,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:mr},outputColorSpaceConfig:{drawingBufferColorSpace:mr}},[mr]:{primaries:t,whitePoint:r,transfer:_r,toXYZ:vi,fromXYZ:yi,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:mr}}}),e}();function xi(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Si(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Ci,wi=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ci===void 0&&(Ci=Sr(`canvas`)),Ci.width=e.width,Ci.height=e.height;let t=Ci.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Ci}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Sr(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xi(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xi(t[e]/255)*255):t[e]=xi(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Ti=0,Ei=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ti++}),this.uuid=oi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ea(r[t].image)):e.push(ea(r[t]))}else e=ea(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ea(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wi.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var ta=0,na=new G,ra=class e extends ti{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ye,i=ye,a=Ce,o=Te,s=dt,c=Ee,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ta++}),this.uuid=oi(),this.name=``,this.source=new Ei(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new W(0,0),this.repeat=new W(1,1),this.center=new W(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new K,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(na).x}get height(){return this.source.getSize(na).y}get depth(){return this.source.getSize(na).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ve:e.x-=Math.floor(e.x);break;case ye:e.x=e.x<0?0:1;break;case be:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case ve:e.y-=Math.floor(e.y);break;case ye:e.y=e.y<0?0:1;break;case be:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ra.DEFAULT_IMAGE=null,ra.DEFAULT_MAPPING=300,ra.DEFAULT_ANISOTROPY=1;var ia=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=U(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=U(this.x,e.x,t.x),this.y=U(this.y,e.y,t.y),this.z=U(this.z,e.z,t.z),this.w=U(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=U(this.x,e,t),this.y=U(this.y,e,t),this.z=U(this.z,e,t),this.w=U(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(U(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},aa=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ce,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ia(0,0,e,t),this.scissorTest=!1,this.viewport=new ia(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ra({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ce,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Ei(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},oa=class extends aa{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},sa=class extends ra{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xe,this.minFilter=xe,this.wrapR=ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ra{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=xe,this.minFilter=xe,this.wrapR=ye,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},q=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/la.setFromMatrixColumn(e,0).length(),i=1/la.setFromMatrixColumn(e,1).length(),a=1/la.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(da,e,fa)}lookAt(e,t,n){let r=this.elements;return ha.subVectors(e,t),ha.lengthSq()===0&&(ha.z=1),ha.normalize(),pa.crossVectors(n,ha),pa.lengthSq()===0&&(Math.abs(n.z)===1?ha.x+=1e-4:ha.z+=1e-4,ha.normalize(),pa.crossVectors(n,ha)),pa.normalize(),ma.crossVectors(ha,pa),r[0]=pa.x,r[4]=ma.x,r[8]=ha.x,r[1]=pa.y,r[5]=ma.y,r[9]=ha.y,r[2]=pa.z,r[6]=ma.z,r[10]=ha.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],P=r[11],te=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*P,i[12]=a*w+o*O+s*M+c*te,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*P,i[13]=l*w+u*O+d*M+f*te,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*P,i[14]=p*w+m*O+h*M+g*te,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*P,i[15]=_*w+v*O+y*M+b*te,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=la.set(r[0],r[1],r[2]).length(),o=la.set(r[4],r[5],r[6]).length(),s=la.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ua.copy(this);let c=1/a,l=1/o,u=1/s;return ua.elements[0]*=c,ua.elements[1]*=c,ua.elements[2]*=c,ua.elements[4]*=l,ua.elements[5]*=l,ua.elements[6]*=l,ua.elements[8]*=u,ua.elements[9]*=u,ua.elements[10]*=u,t.setFromRotationMatrix(ua),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=xr,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=xr,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},la=new G,ua=new q,da=new G(0,0,0),fa=new G(1,1,1),pa=new G,ma=new G,ha=new G,ga=new q,_a=new mi,va=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(U(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-U(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(U(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-U(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(U(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-U(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ga.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ga,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _a.setFromEuler(this),this.setFromQuaternion(_a,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};va.DEFAULT_ORDER=`XYZ`;var ya=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},ba=0,xa=new G,Sa=new mi,Ca=new q,wa=new G,Ta=new G,Ea=new G,eo=new mi,to=new G(1,0,0),no=new G(0,1,0),ro=new G(0,0,1),io={type:`added`},ao={type:`removed`},oo={type:`childadded`,child:null},so={type:`childremoved`,child:null},co=!0,lo=!0,uo=class e extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ba++}),this.uuid=oi(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new G,n=new va,r=new mi,i=new G(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new q},normalMatrix:{value:new K}}),this.matrix=new q,this.matrixWorld=new q,this.matrixAutoUpdate=co,this.matrixWorldAutoUpdate=lo,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.multiply(Sa),this}rotateOnWorldAxis(e,t){return Sa.setFromAxisAngle(e,t),this.quaternion.premultiply(Sa),this}rotateX(e){return this.rotateOnAxis(to,e)}rotateY(e){return this.rotateOnAxis(no,e)}rotateZ(e){return this.rotateOnAxis(ro,e)}translateOnAxis(e,t){return xa.copy(e).applyQuaternion(this.quaternion),this.position.add(xa.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(to,e)}translateY(e){return this.translateOnAxis(no,e)}translateZ(e){return this.translateOnAxis(ro,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?wa.copy(e):wa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ta.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(Ta,wa,this.up):Ca.lookAt(wa,Ta,this.up),this.quaternion.setFromRotationMatrix(Ca),r&&(Ca.extractRotation(r.matrixWorld),Sa.setFromRotationMatrix(Ca),this.quaternion.premultiply(Sa.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(io),oo.child=e,this.dispatchEvent(oo),oo.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ao),so.child=e,this.dispatchEvent(so),so.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ca.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ca),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(io),oo.child=e,this.dispatchEvent(oo),oo.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,e,Ea),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ta,eo,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Er(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),co}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Er(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),co=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Er(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),lo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Er(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),lo=e}};uo.DEFAULT_UP=new G(0,1,0);var J=class extends uo{constructor(){super(),this.isGroup=!0,this.type=`Group`}},fo={type:`move`},po=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new J,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new J,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new J,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(fo)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new J;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mo={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ho={h:0,s:0,l:0},go={h:0,s:0,l:0};function _o(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mr){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,bi.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=bi.workingColorSpace){return this.r=e,this.g=t,this.b=n,bi.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=bi.workingColorSpace){if(e=si(e,1),t=U(t,0,1),n=U(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=_o(i,r,e+1/3),this.g=_o(i,r,e),this.b=_o(i,r,e-1/3)}return bi.colorSpaceToWorking(this,r),this}setStyle(e,t=mr){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mr){let n=mo[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mr){return bi.workingToColorSpace(vo.copy(this),e),Math.round(U(vo.r*255,0,255))*65536+Math.round(U(vo.g*255,0,255))*256+Math.round(U(vo.b*255,0,255))}getHexString(e=mr){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=bi.workingColorSpace){bi.workingToColorSpace(vo.copy(this),t);let n=vo.r,r=vo.g,i=vo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=bi.workingColorSpace){return bi.workingToColorSpace(vo.copy(this),t),e.r=vo.r,e.g=vo.g,e.b=vo.b,e}getStyle(e=mr){bi.workingToColorSpace(vo.copy(this),e);let t=vo.r,n=vo.g,r=vo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ho),this.setHSL(ho.h+e,ho.s+t,ho.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ho),e.getHSL(go),ho.s===0&&(ho.h=go.h),go.s===0&&(go.h=ho.h);let n=ci(ho.h,go.h,t),r=ci(ho.s,go.s,t),i=ci(ho.l,go.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vo=new Y;Y.NAMES=mo;var yo=class extends uo{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new va,this.environmentIntensity=1,this.environmentRotation=new va,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},bo=new G,xo=new G,So=new G,Co=new G,wo=new G,To=new G,Eo=new G,es=new G,ts=new G,ns=new G,rs=new ia,is=new ia,as=new ia,os=class e{constructor(e=new G,t=new G,n=new G){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),bo.subVectors(e,t),r.cross(bo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){bo.subVectors(r,t),xo.subVectors(n,t),So.subVectors(e,t);let a=bo.dot(bo),o=bo.dot(xo),s=bo.dot(So),c=xo.dot(xo),l=xo.dot(So),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Co)!==null&&Co.x>=0&&Co.y>=0&&Co.x+Co.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Co)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Co.x),s.addScaledVector(a,Co.y),s.addScaledVector(o,Co.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return rs.setScalar(0),is.setScalar(0),as.setScalar(0),rs.fromBufferAttribute(e,t),is.fromBufferAttribute(e,n),as.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(rs,i.x),a.addScaledVector(is,i.y),a.addScaledVector(as,i.z),a}static isFrontFacing(e,t,n,r){return bo.subVectors(n,t),xo.subVectors(e,t),bo.cross(xo).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return bo.subVectors(this.c,this.b),xo.subVectors(this.a,this.b),bo.cross(xo).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;wo.subVectors(r,n),To.subVectors(i,n),es.subVectors(e,n);let s=wo.dot(es),c=To.dot(es);if(s<=0&&c<=0)return t.copy(n);ts.subVectors(e,r);let l=wo.dot(ts),u=To.dot(ts);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(wo,a);ns.subVectors(e,i);let f=wo.dot(ns),p=To.dot(ns);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(To,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Eo.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Eo,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(wo,a).addScaledVector(To,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ss=class{constructor(e=new G(1/0,1/0,1/0),t=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ls.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ls.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ls.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ls):ls.fromBufferAttribute(r,t),ls.applyMatrix4(e.matrixWorld),this.expandByPoint(ls);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),us.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),us.copy(e.boundingBox)),us.applyMatrix4(e.matrixWorld),this.union(us)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,ls),ls.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(_s),vs.subVectors(this.max,_s),ds.subVectors(e.a,_s),fs.subVectors(e.b,_s),ps.subVectors(e.c,_s),!Ss(xs,ds,fs,ps,vs)))return!1;ms.subVectors(fs,ds),hs.subVectors(ps,fs),gs.subVectors(ds,ps);let t=[0,-ms.z,ms.y,0,-hs.z,hs.y,0,-gs.z,gs.y,ms.z,0,-ms.x,hs.z,0,-hs.x,gs.z,0,-gs.x,-ms.y,ms.x,0,-hs.y,hs.x,0,-gs.y,gs.x,0];return Ss(t,ds,fs,ps,vs)?(ys.crossVectors(ms,hs),t=[ys.x,ys.y,ys.z],Ss(t,ds,fs,ps,vs)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ls).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ls).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(cs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),cs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),cs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),cs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),cs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),cs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),cs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),cs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(cs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},cs=[new G,new G,new G,new G,new G,new G,new G,new G],ls=new G,us=new ss,ds=new G,fs=new G,ps=new G,ms=new G,hs=new G,gs=new G,_s=new G,vs=new G,ys=new G,bs=new G,xs=[1,0,0,0,1,0,0,0,1];function Ss(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){bs.fromArray(e,a);let o=i.x*Math.abs(bs.x)+i.y*Math.abs(bs.y)+i.z*Math.abs(bs.z),s=t.dot(bs),c=n.dot(bs),l=r.dot(bs);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Cs=new G,ws=new W,Ts=0,Es=class extends ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Ts++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=yr,this.updateRanges=[],this.gpuType=it,this.version=0,this._normalizationScale=e===void 0?void 0:ui(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ws.fromBufferAttribute(this,t),ws.applyMatrix3(e),this.setXY(t,ws.x,ws.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix3(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyMatrix4(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.applyNormalMatrix(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Cs.fromBufferAttribute(this,t),Cs.transformDirection(e),this.setXYZ(t,Cs.x,Cs.y,Cs.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?di(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fi(e,this.array):Math.round(e*t)}},ec=class extends Es{constructor(e,t,n){super(new Uint16Array(e),t,n)}},tc=class extends Es{constructor(e,t,n){super(new Uint32Array(e),t,n)}},nc=class extends Es{constructor(e,t,n){super(new Float32Array(e),t,n)}},rc=new ss,ic=new G,ac=new G,oc=class{constructor(e=new G,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?rc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ic.subVectors(e,this.center);let t=ic.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(ic,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ac.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ic.copy(e.center).add(ac)),this.expandByPoint(ic.copy(e.center).sub(ac)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sc=0,cc=new q,lc=new uo,uc=new G,dc=new ss,fc=new ss,pc=new G,mc=new G,hc=new G,gc=class e extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sc++}),this.uuid=oi(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?tc:ec)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new K().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return cc.makeRotationFromQuaternion(e),this.applyMatrix4(cc),this}rotateX(e){return cc.makeRotationX(e),this.applyMatrix4(cc),this}rotateY(e){return cc.makeRotationY(e),this.applyMatrix4(cc),this}rotateZ(e){return cc.makeRotationZ(e),this.applyMatrix4(cc),this}translate(e,t,n){return cc.makeTranslation(e,t,n),this.applyMatrix4(cc),this}scale(e,t,n){return cc.makeScale(e,t,n),this.applyMatrix4(cc),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(uc).negate(),this.translate(uc.x,uc.y,uc.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new nc(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ss);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];dc.setFromBufferAttribute(n),this.morphTargetsRelative?(mc.addVectors(this.boundingBox.min,dc.min),hc.addVectors(this.boundingBox.max,dc.max),this.boundingBox.expandByPoint(mc),this.boundingBox.expandByPoint(hc)):(this.boundingBox.expandByPoint(dc.min),this.boundingBox.expandByPoint(dc.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new oc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new G,1/0);else if(e){let n=this.boundingSphere.center;if(dc.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];fc.setFromBufferAttribute(n),this.morphTargetsRelative?(mc.addVectors(dc.min,fc.min),hc.addVectors(dc.max,fc.max),dc.expandByPoint(mc),dc.expandByPoint(hc)):(dc.expandByPoint(fc.min),dc.expandByPoint(fc.max))}dc.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)pc.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(pc));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)pc.fromBufferAttribute(a,t),o&&(uc.fromBufferAttribute(e,t),pc.add(uc)),r=Math.max(r,n.distanceToSquared(pc))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Es(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new G,s[e]=new G;let l=new G,u=new G,d=new G,f=new W,p=new W,m=new W,h=new G,g=new G;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new G,b=new G,x=new G,S=new G;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Es(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new G,i=new G,a=new G,o=new G,s=new G,c=new G,l=new G,u=new G;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)pc.fromBufferAttribute(e,t),pc.normalize(),e.setXYZ(t,pc.x,pc.y,pc.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Es(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},_c=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=yr,this.updateRanges=[],this.version=0,this.uuid=oi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=vc(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function vc(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=oi()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var yc=new G,bc=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:ui(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)yc.fromBufferAttribute(this,t),yc.applyMatrix4(e),this.setXYZ(t,yc.x,yc.y,yc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yc.fromBufferAttribute(this,t),yc.applyNormalMatrix(e),this.setXYZ(t,yc.x,yc.y,yc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yc.fromBufferAttribute(this,t),yc.transformDirection(e),this.setXYZ(t,yc.x,yc.y,yc.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){wr(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Es(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){wr(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?di(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?fi(e,this.data.array):Math.round(e*t)}},xc=new G,Sc=new G,Cc=new K,wc=class{constructor(e=new G(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=xc.subVectors(n,t).cross(Sc.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(xc),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cc.getNormalMatrix(e),r=this.coplanarPoint(xc).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Tc=0,Ec=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tc++}),this.uuid=oi(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vr,this.stencilZFail=vr,this.stencilZPass=vr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new wc().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new W().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new W().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},el=class extends Ec{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tl,nl=new G,rl=new G,il=new G,al=new W,ol=new W,sl=new q,cl=new G,ll=new G,ul=new G,dl=new W,fl=new W,pl=new W,ml=class extends uo{constructor(e=new el){if(super(),this.isSprite=!0,this.type=`Sprite`,tl===void 0){tl=new gc;let e=new _c(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);tl.setIndex([0,1,2,0,2,3]),tl.setAttribute(`position`,new bc(e,3,0,!1)),tl.setAttribute(`uv`,new bc(e,2,3,!1))}this.geometry=tl,this.material=e,this.center=new W(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&H(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),rl.setFromMatrixScale(this.matrixWorld),sl.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),il.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&rl.multiplyScalar(-il.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;hl(cl.set(-.5,-.5,0),il,a,rl,r,i),hl(ll.set(.5,-.5,0),il,a,rl,r,i),hl(ul.set(.5,.5,0),il,a,rl,r,i),dl.set(0,0),fl.set(1,0),pl.set(1,1);let o=e.ray.intersectTriangle(cl,ll,ul,!1,nl);if(o===null&&(hl(ll.set(-.5,.5,0),il,a,rl,r,i),fl.set(0,1),(o=e.ray.intersectTriangle(cl,ul,ll,!1,nl))===null))return;let s=e.ray.origin.distanceTo(nl);s<e.near||s>e.far||t.push({distance:s,point:nl.clone(),uv:os.getInterpolation(nl,cl,ll,ul,dl,fl,pl,new W),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function hl(e,t,n,r,i,a){al.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ol.copy(al):(ol.x=a*al.x-i*al.y,ol.y=i*al.x+a*al.y),e.copy(t),e.x+=ol.x,e.y+=ol.y,e.applyMatrix4(sl)}var gl=new G,_l=new G,vl=new G,yl=new G,bl=class{constructor(e=new G,t=new G(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gl)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gl.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gl.copy(this.origin).addScaledVector(this.direction,t),gl.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_l.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),yl.copy(this.origin).sub(_l);let i=e.distanceTo(t)*.5,a=-this.direction.dot(vl),o=yl.dot(this.direction),s=-yl.dot(vl),c=yl.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_l).addScaledVector(vl,d),f}intersectSphere(e,t){if(e.radius<0)return null;gl.subVectors(e.center,this.origin);let n=gl.dot(this.direction),r=gl.dot(gl)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gl)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,P=C/w,te=1/w,ne=T-ee*D,re=E-P*D,ie=O-ee*A,ae=k-P*A,oe=j-ee*N,F=M-P*N,I=oe*ae-F*ie,se=ne*F-re*oe,ce=ie*re-ae*ne;if(r){if(I<0||se<0||ce<0)return null}else if((I<0||se<0||ce<0)&&(I>0||se>0||ce>0))return null;let le=I+se+ce;if(le===0)return null;let ue=te*(I*D+se*A+ce*N);return(le>0?ue<0:ue>0)?null:this.at(ue/le,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xl=class extends Ec{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new va,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Sl=new q,Cl=new bl,wl=new oc,Tl=new G,El=new G,eu=new G,tu=new G,nu=new G,ru=new G,iu=new G,au=new W,ou=new W,su=new W,cu=new ia,lu=new ia,uu=new G,du=new G,X=class extends uo{constructor(e=new gc,t=new xl){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){lu.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(cu.fromBufferAttribute(a[e],t),o?lu.addScaledVector(cu,r):lu.addScaledVector(cu.sub(n),r))}n.add(lu)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(i),Cl.copy(e.ray).recast(e.near),wl.containsPoint(Cl.origin)===!1&&(Cl.intersectSphere(wl,Tl)===null||Cl.origin.distanceToSquared(Tl)>(e.far-e.near)**2)||(Sl.copy(i).invert(),Cl.copy(e.ray).applyMatrix4(Sl),(n.boundingBox===null||Cl.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Cl)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=fu(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=fu(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=fu(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=fu(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function fu(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,El),e.getVertexAttribute(`position`,c,eu),e.getVertexAttribute(`position`,l,tu);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;du.copy(s),du.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(du);return c<n.near||c>n.far?null:{distance:c,point:du.clone(),object:e}}(e,t,n,r,El,eu,tu,uu);if(u){let t=new G;os.getBarycoord(uu,El,eu,tu,t),i&&(e.getVertexAttribute(`uv`,s,au),e.getVertexAttribute(`uv`,c,ou),e.getVertexAttribute(`uv`,l,su),u.uv=new W().addScaledVector(au,t.x).addScaledVector(ou,t.y).addScaledVector(su,t.z)),a&&(e.getVertexAttribute(`uv1`,s,au),e.getVertexAttribute(`uv1`,c,ou),e.getVertexAttribute(`uv1`,l,su),u.uv1=new W().addScaledVector(au,t.x).addScaledVector(ou,t.y).addScaledVector(su,t.z)),o&&(e.getVertexAttribute(`normal`,s,nu),e.getVertexAttribute(`normal`,c,ru),e.getVertexAttribute(`normal`,l,iu),u.normal=new G().addScaledVector(nu,t.x).addScaledVector(ru,t.y).addScaledVector(iu,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new G,materialIndex:0};os.getNormal(El,eu,tu,n.normal),u.face=n,u.barycoord=t}return u}var pu=new ia,mu=new ia,hu=new ia,gu=new ia,_u=new ia,vu=new G,yu=new oc,bu=new q,xu=new bl,Su=class extends X{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=_e,this.bindMatrix=new q,this.bindMatrixInverse=new q,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new ss),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,vu),this.boundingBox.expandByPoint(vu)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new oc),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,vu),this.boundingSphere.expandByPoint(vu)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yu.copy(this.boundingSphere),yu.applyMatrix4(r),e.ray.intersectsSphere(yu)!==!1&&(bu.copy(r).invert(),xu.copy(e.ray).applyMatrix4(bu),this.boundingBox===null||xu.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,xu))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(_u.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,_u),n.x=_u.x,n.y=_u.y,n.z=_u.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ia,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;mu.fromBufferAttribute(r.attributes.skinIndex,e),hu.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(pu.copy(t),t.set(0,0,0,0)):(pu.set(t.x,t.y,t.z,1),t.set(0,0,0)),pu.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=hu.getComponent(e);if(r!==0){let i=mu.getComponent(e);gu.copy(pu).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(gu,r)}}return t.isVector4&&(t.w=pu.w),t.applyMatrix4(this.bindMatrixInverse)}},Cu=class extends uo{constructor(){super(),this.isBone=!0,this.type=`Bone`}},wu=class extends ra{constructor(e=null,t=1,n=1,r,i,a,o,s,c=xe,l=xe,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tu=new q,Eu=new q,ed=class e{constructor(e=[],t=[]){this.uuid=oi(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new q)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new q;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:Eu;Tu.multiplyMatrices(i,t[r]),Tu.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new wu(t,e,e,dt,it);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new Cu),this.bones.push(i),this.boneInverses.push(new q().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},td=class extends Es{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},nd=new q,rd=new q,id=[],ad=new ss,od=new q,sd=new X,cd=new oc,ld=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new td(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,od)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ss),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nd),ad.copy(e.boundingBox).applyMatrix4(nd),this.boundingBox.union(ad)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new oc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,nd),cd.copy(e.boundingSphere).applyMatrix4(nd),this.boundingSphere.union(cd)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(sd.geometry=this.geometry,sd.material=this.material,sd.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),cd.copy(this.boundingSphere),cd.applyMatrix4(n),e.ray.intersectsSphere(cd)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,nd),rd.multiplyMatrices(n,nd),sd.matrixWorld=rd,sd.raycast(e,id);for(let e=0,n=id.length;e<n;e++){let n=id[e];n.instanceId=i,n.object=this,t.push(n)}id.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new td(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new wu(new Float32Array(r*this.count),r,this.count,mt,it));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},ud=new oc,dd=new W(.5,.5),fd=new G,pd=class{constructor(e=new wc,t=new wc,n=new wc,r=new wc,i=new wc,a=new wc){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xr,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ud.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ud.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ud)}intersectsSprite(e){return ud.center.set(0,0,0),ud.radius=.7071067811865476+dd.distanceTo(e.center),ud.applyMatrix4(e.matrixWorld),this.intersectsSphere(ud)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(fd.x=r.normal.x>0?e.max.x:e.min.x,fd.y=r.normal.y>0?e.max.y:e.min.y,fd.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(fd)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},md=new q,hd=class e{constructor(){this.coordinateSystem=xr,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];md.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new pd),n[e].setFromProjectionMatrix(md,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new pd),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},gd=class extends Ec{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},_d=new G,vd=new G,yd=new q,bd=new bl,xd=new oc,Sd=new G,Cd=new G,wd=class extends uo{constructor(e=new gc,t=new gd){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)_d.fromBufferAttribute(t,e-1),vd.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=_d.distanceTo(vd);e.setAttribute(`lineDistance`,new nc(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),xd.copy(n.boundingSphere),xd.applyMatrix4(r),xd.radius+=i,e.ray.intersectsSphere(xd)===!1)return;yd.copy(r).invert(),bd.copy(e.ray).applyMatrix4(yd);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=Td(this,e,bd,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=Td(this,e,bd,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=Td(this,e,bd,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=Td(this,e,bd,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Td(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(_d.fromBufferAttribute(s,i),vd.fromBufferAttribute(s,a),n.distanceSqToSegment(_d,vd,Sd,Cd)>r)return;Sd.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(Sd);if(!(c<t.near||c>t.far))return{distance:c,point:Cd.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Ed=new G,ef=new G,tf=class extends wd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Ed.fromBufferAttribute(t,e),ef.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Ed.distanceTo(ef);e.setAttribute(`lineDistance`,new nc(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},nf=class extends wd{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},rf=class extends Ec{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new Y(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},af=new q,of=new bl,sf=new oc,cf=new G,lf=class extends uo{constructor(e=new gc,t=new rf){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),sf.copy(n.boundingSphere),sf.applyMatrix4(r),sf.radius+=i,e.ray.intersectsSphere(sf)===!1)return;af.copy(r).invert(),of.copy(e.ray).applyMatrix4(af);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);cf.fromBufferAttribute(l,n),uf(cf,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)cf.fromBufferAttribute(l,a),uf(cf,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function uf(e,t,n,r,i,a,o){let s=of.distanceSqToPoint(e);if(s<n){let n=new G;of.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var df=class extends ra{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ff=class extends ra{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},pf=class extends ra{constructor(e,t,n=rt,r,i,a,o=xe,s=xe,c,l=ft,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ei(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},mf=class extends pf{constructor(e,t=rt,n=301,r,i,a=xe,o=xe,s,c=ft){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},hf=class extends ra{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},gf=class e extends gc{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new nc(c,3)),this.setAttribute(`normal`,new nc(l,3)),this.setAttribute(`uv`,new nc(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new G;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},_f=class e extends gc{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new G,l=new W;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new nc(a,3)),this.setAttribute(`normal`,new nc(o,3)),this.setAttribute(`uv`,new nc(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},vf=class e extends gc{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new G,_=new G,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new nc(u,3)),this.setAttribute(`normal`,new nc(d,3)),this.setAttribute(`uv`,new nc(f,2));function _(n){let i=p,a=new W,m=new G,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},yf=class e extends vf{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},bf=class e extends gc{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new G,r=new G,i=new G;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new G;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new G;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new G,t=new G,n=new G,r=new G,o=new W,s=new W,c=new W;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new nc(i,3)),this.setAttribute(`normal`,new nc(i.slice(),3)),this.setAttribute(`uv`,new nc(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},xf=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new W:new G);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new G,r=[],i=[],a=[],o=new G,s=new q;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new G)}i[0]=new G,a[0]=new G;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(U(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(U(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Sf=class extends xf{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new W){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},t=class extends Sf{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function n(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Tf=new G,Ef=new G,ep=new n,tp=new n,np=new n,r=class extends xf{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new G){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Ef.subVectors(n[0],n[1]).add(n[0]),s=Ef);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Tf.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Tf),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ep.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),tp.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),np.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(ep.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),tp.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),np.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(ep.calc(o),tp.calc(o),np.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ip(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ap(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function op(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var sp=class extends xf{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(op(e,n.x,r.x,i.x,a.x),op(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cp=class extends xf{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(op(e,n.x,r.x,i.x,a.x),op(e,n.y,r.y,i.y,a.y),op(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},lp=class extends xf{constructor(e=new W,t=new W){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},up=class extends xf{constructor(e=new G,t=new G){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},dp=class extends xf{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(ap(e,n.x,r.x,i.x),ap(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fp=class extends xf{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(ap(e,n.x,r.x,i.x),ap(e,n.y,r.y,i.y),ap(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pp=class extends xf{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new W){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(ip(a,o.x,s.x,c.x,l.x),ip(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this}},mp=Object.freeze({__proto__:null,ArcCurve:t,CatmullRomCurve3:r,CubicBezierCurve:sp,CubicBezierCurve3:cp,EllipseCurve:Sf,LineCurve:lp,LineCurve3:up,QuadraticBezierCurve:dp,QuadraticBezierCurve3:fp,SplineCurve:pp}),hp=class extends xf{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new mp[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new mp[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},gp=class extends hp{constructor(e){super(),this.type=`Path`,this.currentPoint=new W,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new lp(this.currentPoint.clone(),new W(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new dp(this.currentPoint.clone(),new W(e,t),new W(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new sp(this.currentPoint.clone(),new W(e,t),new W(n,r),new W(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pp([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Sf(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_p=class extends gp{constructor(e){super(e),this.uuid=oi(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new gp().fromJSON(n))}return this}};function vp(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=yp(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=yp(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(rm(o))}i.sort(Ep);for(let e=0;e<i.length;e++)n=em(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xp(a,o,n,s,c,l,0),o}function yp(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=mm(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=mm(i/r|0,e[i],e[i+1],a);return a&&cm(a,a.next)&&(hm(a),a=a.next),a}function bp(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(cm(n,n.next)||sm(n.prev,n,n.next)===0)){if(hm(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xp(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=nm(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Cp(e,r,i,a):Sp(e))t.push(c.i,e.i,l.i),hm(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=wp(bp(e),t),xp(e,t,n,r,i,a,2)):o===2&&Tp(e,t,n,r,i,a):xp(bp(e),t,n,r,i,a,1);break}}}function Sp(e){let t=e.prev,n=e.next;if(sm(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&am(r,o,i,s,a,c,p.x,p.y)&&sm(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Cp(e,t,n,r){let i=e.prev,a=e.next;if(sm(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=nm(f,p,t,n,r),_=nm(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&am(o,l,s,u,c,d,v.x,v.y)&&sm(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&am(o,l,s,u,c,d,y.x,y.y)&&sm(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&am(o,l,s,u,c,d,v.x,v.y)&&sm(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&am(o,l,s,u,c,d,y.x,y.y)&&sm(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function wp(e,t){let n=e;do{let r=n.prev,i=n.next.next;!cm(r,i)&&lm(r,n,n.next,i)&&fm(r,i)&&fm(i,r)&&(t.push(r.i,n.i,i.i),hm(n),hm(n.next),n=e=i),n=n.next}while(n!==e);return bp(n)}function Tp(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&om(o,e)){let s=pm(o,e);o=bp(o,o.next),s=bp(s,s.next),xp(o,t,n,r,i,a,0),xp(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ep(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function em(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(cm(e,n))return n;do{if(cm(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&im(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);fm(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&tm(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=pm(n,e);return bp(r,r.next),bp(n,n.next)}function tm(e,t){return sm(e.prev,e,t.prev)<0&&sm(t.next,e,e.next)<0}function nm(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function rm(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function im(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function am(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&im(e,t,n,r,i,a,o,s)}function om(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&lm(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(fm(e,t)&&fm(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(sm(e.prev,e,t.prev)||sm(e,t.prev,t))||cm(e,t)&&sm(e.prev,e,e.next)>0&&sm(t.prev,t,t.next)>0)}function sm(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function cm(e,t){return e.x===t.x&&e.y===t.y}function lm(e,t,n,r){let i=dm(sm(e,t,n)),a=dm(sm(e,t,r)),o=dm(sm(n,r,e)),s=dm(sm(n,r,t));return!!(i!==a&&o!==s||i===0&&um(e,n,t)||a===0&&um(e,r,t)||o===0&&um(n,e,r)||s===0&&um(n,t,r))}function um(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function dm(e){return e>0?1:e<0?-1:0}function fm(e,t){return sm(e.prev,e,e.next)<0?sm(e,t,e.next)>=0&&sm(e,e.prev,t)>=0:sm(e,t,e.prev)<0||sm(e,e.next,t)<0}function pm(e,t){let n=gm(e.i,e.x,e.y),r=gm(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function mm(e,t,n,r){let i=gm(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function hm(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function gm(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var _m=class{static triangulate(e,t,n=2){return vp(e,t,n)}},vm=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];ym(e),bm(n,e);let a=e.length;t.forEach(ym);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,bm(n,t[e]);let o=_m.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function ym(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function bm(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var xm=class e extends gc{constructor(e=new _p([new W(.5,.5),new W(-.5,.5),new W(-.5,-.5),new W(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new nc(r,3)),this.setAttribute(`uv`,new nc(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Sm:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new G,b=new G,x=new G}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;vm.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];vm.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new W(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new W(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let P;if(p===0)P=vm.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ie(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ie(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}P=vm.triangulateShape(e,t)}let te=P.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ie(x.x,x.y,x.z)):ie(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ie(x.x,x.y,x.z)):ie(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ie(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ie(i.x,i.y+g[s-1].y,g[s-1].x+n):ie(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<te;e++){let n=P[e];ae(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<te;e++){let n=P[e];ae(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<te;e++){let t=P[e];ae(t[2],t[1],t[0])}for(let e=0;e<te;e++){let t=P[e];ae(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;re(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];re(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function re(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);oe(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ie(e,t,n){a.push(e),a.push(t),a.push(n)}function ae(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);I(o[0]),I(o[1]),I(o[2])}function oe(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);I(s[0]),I(s[1]),I(s[3]),I(s[1]),I(s[2]),I(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function I(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new mp[i.type]().fromJSON(i)),new e(r,t.options)}},Sm={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new W(a,o),new W(s,c),new W(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new W(o,1-c),new W(l,1-d),new W(f,1-m),new W(h,1-_)]:[new W(s,1-c),new W(u,1-d),new W(p,1-m),new W(g,1-_)]}},Cm=class e extends bf{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},wm=class e extends gc{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new nc(p,3)),this.setAttribute(`normal`,new nc(m,3)),this.setAttribute(`uv`,new nc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Tm=class e extends gc{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new G,d=new G,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new nc(p,3)),this.setAttribute(`normal`,new nc(m,3)),this.setAttribute(`uv`,new nc(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Em=class e extends gc{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new G,f=new G,p=new G;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new nc(c,3)),this.setAttribute(`normal`,new nc(l,3)),this.setAttribute(`uv`,new nc(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function eh(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(nh(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(nh(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function th(e){let t={};for(let n=0;n<e.length;n++){let r=eh(e[n]);for(let e in r)t[e]=r[e]}return t}function nh(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rh(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:bi.workingColorSpace}var ih={clone:eh,merge:th},ah=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,oh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sh=class extends Ec{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ah,this.fragmentShader=oh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=eh(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ia().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new q().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ch=class extends sh{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},lh=class extends Ec{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new Y(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new W(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new va,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uh=class extends lh{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new W(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Y(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Y(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Y(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return U(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return Er(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){Er(`MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".`),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},dh=class extends Ec{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=pr,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fh=class extends Ec{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function ph(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mh(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function hh(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function gh(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var _h=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vh=class extends _h{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cr,endingEnd:cr}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case lr:i=e,o=2*t-n;break;case ur:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case lr:a=e,s=2*n-t;break;case ur:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},yh=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bh=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xh=class extends _h{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=wh(n,t,g,y,r);i[p]=Sh(x,o,_,b,m)}return i}};function Sh(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Ch(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function wh(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Sh(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Ch(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Th=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=ph(t,this.TimeBufferType),this.values=ph(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:ph(e.times,Array),values:ph(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mh(e.settings)&&(n.settings={inTangents:ph(e.settings.inTangents,Array),outTangents:ph(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ir:t=this.InterpolantFactoryMethodDiscrete;break;case ar:t=this.InterpolantFactoryMethodLinear;break;case or:t=this.InterpolantFactoryMethodSmooth;break;case sr:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ir;case this.InterpolantFactoryMethodLinear:return ar;case this.InterpolantFactoryMethodSmooth:return or;case this.InterpolantFactoryMethodBezier:return sr}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mh(this.settings)&&(Eh(this.settings.inTangents,e),Eh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mh(this.settings)&&(eg(this.settings.inTangents,e),eg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===or,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,mh(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Eh(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function eg(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Th.prototype.ValueTypeName=``,Th.prototype.TimeBufferType=Float32Array,Th.prototype.ValueBufferType=Float32Array,Th.prototype.DefaultInterpolation=ar;var tg=class extends Th{constructor(e,t,n){super(e,t,n)}};tg.prototype.ValueTypeName=`bool`,tg.prototype.ValueBufferType=Array,tg.prototype.DefaultInterpolation=ir,tg.prototype.InterpolantFactoryMethodLinear=void 0,tg.prototype.InterpolantFactoryMethodSmooth=void 0;var ng=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}};ng.prototype.ValueTypeName=`color`;var rg=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}};rg.prototype.ValueTypeName=`number`;var ig=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mi.slerpFlat(i,0,a,c-o,a,c,s);return i}},ag=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new ig(this.times,this.values,this.getValueSize(),e)}};ag.prototype.ValueTypeName=`quaternion`,ag.prototype.InterpolantFactoryMethodSmooth=void 0;var og=class extends Th{constructor(e,t,n){super(e,t,n)}};og.prototype.ValueTypeName=`string`,og.prototype.ValueBufferType=Array,og.prototype.DefaultInterpolation=ir,og.prototype.InterpolantFactoryMethodLinear=void 0,og.prototype.InterpolantFactoryMethodSmooth=void 0;var sg=class extends Th{constructor(e,t,n,r){super(e,t,n,r)}};sg.prototype.ValueTypeName=`vector`;var cg=class{constructor(e=``,t=-1,n=[],r=dr){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=oi(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(lg(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(Th.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=hh(o);o=gh(o,1,c),s=gh(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new rg(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e&&=this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function lg(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return rg;case`vector`:case`vector2`:case`vector3`:case`vector4`:return sg;case`color`:return ng;case`quaternion`:return ag;case`bool`:case`boolean`:return tg;case`string`:return og}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),mh(e.settings)&&(n.settings={inTangents:ph(e.settings.inTangents,Float32Array),outTangents:ph(e.settings.outTangents,Float32Array)}),n}var ug={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(dg(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!dg(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function dg(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var fg=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},pg=class{constructor(e){this.manager=e===void 0?fg:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};pg.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var mg={},hg=class extends Error{constructor(e,t){super(e),this.response=t}},gg=class extends pg{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=ug.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(mg[e]!==void 0){mg[e].push({onLoad:t,onProgress:n,onError:r});return}mg[e]=[],mg[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=mg[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new hg(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{ug.add(`file:${e}`,t);let n=mg[e];delete mg[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=mg[e];if(n===void 0)throw this.manager.itemError(e),t;delete mg[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},_g=new WeakMap,vg=class extends pg{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ug.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=_g.get(a);e===void 0&&(e=[],_g.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Sr(`img`);function s(){l(),t&&t(this);let n=_g.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}_g.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),ug.remove(`image:${e}`);let n=_g.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}_g.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ug.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},yg=class extends pg{constructor(e){super(e)}load(e,t,n,r){let i=new ra,a=new vg(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},bg=class extends uo{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xg=new q,Sg=new G,Cg=new G,wg=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new W(512,512),this.mapType=Ee,this.map=null,this.mapPass=null,this.matrix=new q,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new pd,this._frameExtents=new W(1,1),this._viewportCount=1,this._viewports=[new ia(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Sg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sg),Cg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cg),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){xg.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(xg,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(xg)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Tg=new G,Eg=new mi,e_=new G,t_=class extends uo{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new q,this.projectionMatrix=new q,this.projectionMatrixInverse=new q,this.coordinateSystem=xr,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tg,Eg,e_),e_.x===1&&e_.y===1&&e_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tg,Eg,e_.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Tg,Eg,e_),e_.x===1&&e_.y===1&&e_.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tg,Eg,e_.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},n_=new G,r_=new W,i_=new W,a_=class extends t_{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ai*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ii*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ai*2*Math.atan(Math.tan(ii*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){n_.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(n_.x,n_.y).multiplyScalar(-e/n_.z),n_.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(n_.x,n_.y).multiplyScalar(-e/n_.z)}getViewSize(e,t){return this.getViewBounds(e,r_,i_),t.subVectors(i_,r_)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ii*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},o_=class extends wg{constructor(){super(new a_(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ai*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},s_=class extends bg{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(uo.DEFAULT_UP),this.updateMatrix(),this.target=new uo,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new o_}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},c_=class extends wg{constructor(){super(new a_(90,1,.5,500)),this.isPointLightShadow=!0}},l_=class extends bg{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new c_}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},u_=class extends t_{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},d_=class extends wg{constructor(){super(new u_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},f_=class extends bg{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(uo.DEFAULT_UP),this.updateMatrix(),this.target=new uo,this.shadow=new d_}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},p_=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},m_=new WeakMap,h_=class extends pg{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&V(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&V(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=ug.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{m_.has(a)===!0?(r&&r(m_.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.withCredentials||this.crossOrigin!==`anonymous`?`include`:`same-origin`,o.headers=this.requestHeader,o.priority=this.priority,o.cache=this.cache,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return ug.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),m_.set(s,t),ug.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});ug.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},g_=-90,__=1,v_=class extends uo{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new a_(g_,__,e,t);r.layers=this.layers,this.add(r);let i=new a_(g_,__,e,t);i.layers=this.layers,this.add(i);let a=new a_(g_,__,e,t);a.layers=this.layers,this.add(a);let o=new a_(g_,__,e,t);o.layers=this.layers,this.add(o);let s=new a_(g_,__,e,t);s.layers=this.layers,this.add(s);let c=new a_(g_,__,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},y_=class extends a_{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},b_=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,i,a;switch(t){case`quaternion`:r=this._slerp,i=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case`string`:case`bool`:r=this._select,i=this._select,a=this._setAdditiveIdentityOther,this.buffer=Array(n*5);break;default:r=this._lerp,i=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=i,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,i=e*r+r,a=this.cumulativeWeight;if(a===0){for(let e=0;e!==r;++e)n[i+e]=n[e];a=t}else{a+=t;let e=t/a;this._mixBufferRegion(n,i,0,e,r)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,i=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,i<1){let e=t*this._origIndex;this._mixBufferRegion(n,r,e,1-i,t)}a>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let e=t,i=t+t;e!==i;++e)if(n[e]!==n[e+t]){o.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let e=n,i=r;e!==i;++e)t[e]=t[r+e%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,i){if(r>=.5)for(let r=0;r!==i;++r)e[t+r]=e[n+r]}_slerp(e,t,n,r){mi.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,i){let a=this._workIndex*i;mi.multiplyQuaternionsFlat(e,a,e,t,e,n),mi.slerpFlat(e,t,e,t,e,a,r)}_lerp(e,t,n,r,i){let a=1-r;for(let o=0;o!==i;++o){let i=t+o;e[i]=e[i]*a+e[n+o]*r}}_lerpAdditive(e,t,n,r,i){for(let a=0;a!==i;++a){let i=t+a;e[i]=e[i]+e[n+a]*r}}},x_=RegExp(`[\\[\\]\\.:\\/]`,`g`),S_=`[^\\[\\]\\.:\\/]`,C_=`((?:WC+[\\/:])*)`.replace(`WC`,S_),w_=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,S_),T_=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,S_),E_=RegExp(`^`+C_+`([^\\[\\]:\\/]+)?`+w_+T_+`$`),e1=[`material`,`materials`,`bones`,`map`],t1=[`__proto__`,`constructor`,`prototype`],n1=class{constructor(e,t,n){let r=n||r1.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},r1=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(x_,``)}static parseTrackName(e){let t=E_.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);e1.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(t1.includes(r)||t1.includes(n.objectIndex)||t1.includes(i)||t1.includes(a)){H(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){H(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};r1.Composite=n1,r1.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},r1.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},r1.prototype.GetterByBindingType=[r1.prototype._getValue_direct,r1.prototype._getValue_array,r1.prototype._getValue_arrayElement,r1.prototype._getValue_toArray],r1.prototype.SetterByBindingTypeAndVersioning=[[r1.prototype._setValue_direct,r1.prototype._setValue_direct_setNeedsUpdate,r1.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[r1.prototype._setValue_array,r1.prototype._setValue_array_setNeedsUpdate,r1.prototype._setValue_array_setMatrixWorldNeedsUpdate],[r1.prototype._setValue_arrayElement,r1.prototype._setValue_arrayElement_setNeedsUpdate,r1.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[r1.prototype._setValue_fromArray,r1.prototype._setValue_fromArray_setNeedsUpdate,r1.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var i1=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let i=t.tracks,a=i.length,o=Array(a),s={endingStart:cr,endingEnd:cr};for(let e=0;e!==a;++e){let t=i[e].createInterpolant(null);o[e]=t,t.settings=s}this._interpolantSettings=s,this._interpolants=o,this._propertyBindings=Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._restoreTimeScale=null,this._weightInterpolant=null,this.loop=nr,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n=!1){if(e.fadeOut(t),this.fadeIn(t),n===!0){let n=this._clip.duration,r=e._clip.duration,i=r/n,a=n/r;e._restoreTimeScale=e.timeScale,this._restoreTimeScale=this.timeScale,e.warp(1,i,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n=!1){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,i=r.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=r._lendControlInterpolant(),this._timeScaleInterpolant=o);let s=o.parameterPositions,c=o.sampleValues;return s[0]=i,s[1]=i+n,c[0]=e/a,c[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this._restoreTimeScale=null,this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let i=this._startTime;if(i!==null){let r=(e-i)*n;r<0||n===0?t=0:(this._startTime=null,t=n*r)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let e=this._interpolants,t=this._propertyBindings;switch(this.blendMode){case fr:for(let n=0,r=e.length;n!==r;++n)e[n].evaluate(a),t[n].accumulateAdditive(o);break;case dr:default:for(let n=0,i=e.length;n!==i;++n)e[n].evaluate(a),t[n].accumulate(r,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(t===0?this.paused=!0:(this._restoreTimeScale!==null&&(t=this._restoreTimeScale),this.timeScale=t),this.stopWarping())}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,i=this._loopCount,a=n===rr;if(e===0)return i===-1?r:a&&(i&1)==1?t-r:r;if(n===2200){i===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e<0?-1:1})}}else{if(i===-1&&(e>=0?(i=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),r>=t||r<0){let n=Math.floor(r/t);r-=t*n,i+=Math.abs(n);let o=this.repetitions-i;if(o<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:`finished`,action:this,direction:e>0?1:-1});else{if(o===1){let t=e<0;this._setEndings(t,!t,a)}else this._setEndings(!1,!1,a);this._loopCount=i,this.time=r,this._mixer.dispatchEvent({type:`loop`,action:this,loopDelta:n})}}else this._loopCount=i,this.time=r;if(a&&(i&1)==1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings,i=r.endingStart,a=r.endingEnd;if(n?(r.endingStart=lr,r.endingEnd=lr):(r.endingStart=e?this.zeroSlopeAtStart?lr:cr:ur,r.endingEnd=t?this.zeroSlopeAtEnd?lr:cr:ur),r.endingStart!==i||r.endingEnd!==a){let e=this._interpolants;for(let t=0,n=e.length;t!==n;++t)e[t]._cachedIndex=0}}_scheduleFading(e,t,n){let r=this._mixer,i=r.time,a=this._weightInterpolant;a===null&&(a=r._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,s=a.sampleValues;return o[0]=i,s[0]=t,o[1]=i+e,s[1]=n,this}},a1=new Float32Array(1),o1=class extends ti{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,i=r.length,a=e._propertyBindings,o=e._interpolants,s=n.uuid,c=this._bindingsByRootAndName,l=c.get(s);l===void 0&&(l=new Map,c.set(s,l));for(let e=0;e!==i;++e){let i=r[e],c=i.name,u=l.get(c);if(u!==void 0)++u.referenceCount,a[e]=u;else{if((u=a[e])!==void 0){u._cacheIndex===null&&(++u.referenceCount,this._addInactiveBinding(u,s,c));continue}let r=t&&t._propertyBindings[e].binding.parsedPath;u=new b_(r1.create(n,c,r),i.ValueTypeName,i.getValueSize()),++u.referenceCount,this._addInactiveBinding(u,s,c),a[e]=u}o[e].resultBuffer=u.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let t=(e._localRoot||this._root).uuid,n=e._clip.uuid,r=this._actionsByClip.get(n);this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,n,t)}let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];n.useCount++===0&&(this._lendBinding(n),n.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.useCount===0&&(n.restoreOriginalState(),this._takeBackBinding(n))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip=new Map,this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName=new Map,this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,i=this._actionsByClip,a=i.get(t);if(a===void 0)a={knownActions:[e],actionByRoot:new Map},e._byClipCacheIndex=0,i.set(t,a);else{let t=a.knownActions;e._byClipCacheIndex=t.length,t.push(e)}e._cacheIndex=r.length,r.push(e),a.actionByRoot.set(n,e)}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let i=e._clip.uuid,a=this._actionsByClip,o=a.get(i),s=o.knownActions,c=s[s.length-1],l=e._byClipCacheIndex;c._byClipCacheIndex=l,s[l]=c,s.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,d=(e._localRoot||this._root).uuid;u.delete(d),s.length===0&&a.delete(i),this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let e=0,n=t.length;e!==n;++e){let n=t[e];--n.referenceCount===0&&this._removeInactiveBinding(n)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,i=this._bindings,a=r.get(t);a===void 0&&(a=new Map,r.set(t,a)),a.set(n,e),e._cacheIndex=i.length,i.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,i=n.path,a=this._bindingsByRootAndName,o=a.get(r),s=t[t.length-1],c=e._cacheIndex;s._cacheIndex=c,t[c]=s,t.pop(),o.delete(i),o.size===0&&a.delete(r)}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,i=t[r];e._cacheIndex=r,t[r]=e,i._cacheIndex=n,t[n]=i}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new yh(new Float32Array(2),new Float32Array(2),1,a1),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,i=t[r];e.__cacheIndex=r,t[r]=e,i.__cacheIndex=n,t[n]=i}clipAction(e,t,n){let r=t||this._root,i=r.uuid,a=typeof e==`string`?cg.findByName(r,e):e,o=a===null?e:a.uuid,s=this._actionsByClip.get(o),c=null;if(n===void 0&&(n=a===null?dr:a.blendMode),s!==void 0){let e=s.actionByRoot.get(i);if(e!==void 0&&e.blendMode===n)return e;c=s.knownActions[0],a===null&&(a=c._clip)}if(a===null)return null;let l=new i1(this,a,t,n);return this._bindAction(l,c),this._addInactiveAction(l,o,i),l}existingAction(e,t){let n=t||this._root,r=n.uuid,i=typeof e==`string`?cg.findByName(n,e):e,a=i?i.uuid:e,o=this._actionsByClip.get(a);return o===void 0?null:o.actionByRoot.get(r)||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,i=Math.sign(e),a=this._accuIndex^=1;for(let o=0;o!==n;++o)t[o]._update(r,e,i,a);let o=this._bindings,s=this._nActiveBindings;for(let e=0;e!==s;++e)o[e].apply(a);return this}setTime(e){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0,this._actions[e]._loopCount=-1;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,i=r.get(n);if(i!==void 0){let e=i.knownActions;for(let n=0,r=e.length;n!==r;++n){let r=e[n];this._deactivateAction(r);let i=r._cacheIndex,a=t[t.length-1];r._cacheIndex=null,r._byClipCacheIndex=null,a._cacheIndex=i,t[i]=a,t.pop(),this._removeInactiveBindingsForAction(r)}r.delete(n)}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let e of n.values()){let n=e.actionByRoot.get(t);n!==void 0&&(this._deactivateAction(n),this._removeInactiveAction(n))}let r=this._bindingsByRootAndName.get(t);if(r!==void 0)for(let e of r.values())e.restoreOriginalState(),this._removeInactiveBinding(e)}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}},s1=new q,c1=class{constructor(e,t,n=0,r=1/0){this.ray=new bl(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):H(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return s1.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(s1),this}intersectObject(e,t=!0,n=[]){return u1(e,this,n,t),n.sort(l1),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)u1(e[r],this,n,t);return n.sort(l1),n}};function l1(e,t){return e.distance-t.distance}function u1(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)u1(r[e],t,n,!0)}}function d1(e,t,n,r){let i=function(e){switch(e){case Ee:case et:return{byteLength:1,components:1};case nt:case tt:case at:return{byteLength:2,components:1};case ot:case st:return{byteLength:2,components:4};case rt:case R:case it:return{byteLength:4,components:1};case z:case B:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case lt:return e*t;case mt:case ht:return e*t/i.components*i.byteLength;case gt:case _t:return e*t*2/i.components*i.byteLength;case ut:return e*t*3/i.components*i.byteLength;case dt:case vt:return e*t*4/i.components*i.byteLength;case yt:case bt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case xt:case St:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case wt:case Et:return Math.max(e,16)*Math.max(t,8)/4;case Ct:case Tt:return Math.max(e,8)*Math.max(t,8)/2;case en:case tn:case rn:case an:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case nn:case on:case sn:case cn:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ln:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case un:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case dn:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case fn:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case pn:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case mn:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case hn:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case gn:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case _n:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case vn:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case yn:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case bn:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case xn:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Sn:case Cn:case wn:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Tn:case En:return Math.ceil(e/4)*Math.ceil(t/4)*8;case er:case tr:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function f1(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function p1(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},m1=class extends oa{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new df(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new gf(5,5,5),i=new sh({name:`CubemapFromEquirect`,uniforms:eh(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Ce),new v_(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},h1=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new v_(1,10,null),this._boxMesh=new X(new gf(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=y1(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=v1(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=y1(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v1(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function g1(e,t,n){return new m1(e,{minFilter:Te,generateMipmaps:t,type:at,colorSpace:hr,depthBuffer:n})}function _1(e,t,n){return new sh({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function v1(e){return _1(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function y1(e){return _1(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var b1=256,x1=256,S1=512,C1=class{constructor(e){this._cubeMapGenerator=new h1(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(li(6/i),16),b1),o=Math.min(2*a,x1),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=g1(a,!1,!1),n.texture.minFilter=Ce);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=_1(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(li(n),x1),S1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=g1(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new K}},envmap:{envMap:{value:null},envMapRotation:{value:new K},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new K}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new K}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new K},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new K},normalScale:{value:new W(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new K},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new K}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new K}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new K}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0},uvTransform:{value:new K}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new W(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new K},alphaMap:{value:null},alphaMapTransform:{value:new K},alphaTest:{value:0}}},w1={basic:{uniforms:th([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:th([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:th([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:th([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:th([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new Y(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:th([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:th([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:th([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:th([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:th([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:th([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new K},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new K}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:th([Q.common,Q.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:th([Q.lights,Q.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};w1.physical={uniforms:th([w1.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new K},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new K},clearcoatNormalScale:{value:new W(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new K},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new K},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new K},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new K},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new K},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new K},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new K},transmissionSamplerSize:{value:new W},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new K},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new K},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new K},anisotropyVector:{value:new W},anisotropyMap:{value:null},anisotropyMapTransform:{value:new K}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var T1={r:0,b:0,g:0},E1=new q,e0=new K;e0.set(-1,0,0,0,1,0,0,0,1);function t0(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new C1(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(T1,rh(e)),n.buffers.color.setClear(T1.r,T1.g,T1.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new gf(1,1,1),new sh({name:`BackgroundCubeMaterial`,uniforms:eh(w1.backgroundCube.uniforms),vertexShader:w1.backgroundCube.vertexShader,fragmentShader:w1.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(e0),l.material.toneMapped=bi.getTransfer(i.colorSpace)!==_r,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new wm(2,2),new sh({name:`BackgroundMaterial`,uniforms:eh(w1.background.uniforms),vertexShader:w1.background.vertexShader,fragmentShader:w1.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=bi.getTransfer(i.colorSpace)!==_r,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function n0(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function r0(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function i0(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&V(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function a0(e){let t=this,n=null,r=0,i=!1,a=!1,o=new wc,s=new K,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var o0=256,s0=3,c0=20,l0=256,u0=16,d0=3,f0=new G,p0=new Y,m0=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new h1(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=f0}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(p0));let h=new v_(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(o0,li(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?o0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=g1(e,!1,!1),n=Math.log2(e)-s0;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=g1(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=_1(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${l0}u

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
	`),this._integrationMaterial=_1(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:u0}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/u0);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-d0)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(l0*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_1(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${c0}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function h0(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new m0(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new m0(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new m1(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function g0(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Er(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _0(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?tc:ec)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function v0(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function y0(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function b0(e,t,n){let r=new WeakMap,i=new ia;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new sa(h,p,m,u);g.type=it,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new W(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function x0(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var S0={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function C0(e,t,n,r,i,a){let o=new oa(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new gc;u.setAttribute(`position`,new nc([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new nc([0,2,0,0,2,0],2));let d=new ch({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new u_(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new oa(t,n,{type:at,depthBuffer:!1,stencilBuffer:!1}),c=new oa(t,n,{type:at,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new pf(t,n),a===!0&&(l.format=pt,l.type=ct)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},bi.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=S0[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var w0=new ra,T0=new pf(1,1),E0=new mf(1),ev=new sa,tv=new e,nv=new df,rv=[],iv=[],av=new Float32Array(16),ov=new Float32Array(9),sv=new Float32Array(4);function cv(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=rv[i];if(a===void 0&&(a=new Float32Array(i),rv[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function lv(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function uv(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function dv(e,t){let n=iv[t];n===void 0&&(n=new Int32Array(t),iv[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function fv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function pv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lv(n,t))return;e.uniform2fv(this.addr,t),uv(n,t)}}function mv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(lv(n,t))return;e.uniform3fv(this.addr,t),uv(n,t)}}function hv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lv(n,t))return;e.uniform4fv(this.addr,t),uv(n,t)}}function gv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lv(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),uv(n,t)}else{if(lv(n,r))return;sv.set(r),e.uniformMatrix2fv(this.addr,!1,sv),uv(n,r)}}function _v(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lv(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),uv(n,t)}else{if(lv(n,r))return;ov.set(r),e.uniformMatrix3fv(this.addr,!1,ov),uv(n,r)}}function vv(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(lv(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),uv(n,t)}else{if(lv(n,r))return;av.set(r),e.uniformMatrix4fv(this.addr,!1,av),uv(n,r)}}function yv(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function bv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lv(n,t))return;e.uniform2iv(this.addr,t),uv(n,t)}}function xv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lv(n,t))return;e.uniform3iv(this.addr,t),uv(n,t)}}function Sv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lv(n,t))return;e.uniform4iv(this.addr,t),uv(n,t)}}function Cv(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function wv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(lv(n,t))return;e.uniform2uiv(this.addr,t),uv(n,t)}}function Tv(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(lv(n,t))return;e.uniform3uiv(this.addr,t),uv(n,t)}}function Ev(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(lv(n,t))return;e.uniform4uiv(this.addr,t),uv(n,t)}}function ey(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function ty(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?ey(T0):w0,n.setTexture2D(t||a,i)}function ny(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||tv,i)}function ry(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?ey(E0):nv,n.setTextureCube(t||a,i)}function iy(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||ev,i)}function ay(e,t){e.uniform1fv(this.addr,t)}function oy(e,t){let n=cv(t,this.size,2);e.uniform2fv(this.addr,n)}function sy(e,t){let n=cv(t,this.size,3);e.uniform3fv(this.addr,n)}function cy(e,t){let n=cv(t,this.size,4);e.uniform4fv(this.addr,n)}function ly(e,t){let n=cv(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function uy(e,t){let n=cv(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function dy(e,t){let n=cv(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function fy(e,t){e.uniform1iv(this.addr,t)}function py(e,t){e.uniform2iv(this.addr,t)}function my(e,t){e.uniform3iv(this.addr,t)}function hy(e,t){e.uniform4iv(this.addr,t)}function gy(e,t){e.uniform1uiv(this.addr,t)}function _y(e,t){e.uniform2uiv(this.addr,t)}function vy(e,t){e.uniform3uiv(this.addr,t)}function yy(e,t){e.uniform4uiv(this.addr,t)}function by(e,t,n){let r=this.cache,i=t.length,a=dv(n,i),o;lv(r,a)||(e.uniform1iv(this.addr,a),uv(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?ey(T0):w0;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function xy(e,t,n){let r=this.cache,i=t.length,a=dv(n,i);lv(r,a)||(e.uniform1iv(this.addr,a),uv(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||tv,a[e])}function Sy(e,t,n){let r=this.cache,i=t.length,a=dv(n,i),o;lv(r,a)||(e.uniform1iv(this.addr,a),uv(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?ey(E0):nv;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Cy(e,t,n){let r=this.cache,i=t.length,a=dv(n,i);lv(r,a)||(e.uniform1iv(this.addr,a),uv(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||ev,a[e])}var wy=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return fv;case 35664:return pv;case 35665:return mv;case 35666:return hv;case 35674:return gv;case 35675:return _v;case 35676:return vv;case 5124:case 35670:return yv;case 35667:case 35671:return bv;case 35668:case 35672:return xv;case 35669:case 35673:return Sv;case 5125:return Cv;case 36294:return wv;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return ty;case 35679:case 36299:case 36307:return ny;case 35680:case 36300:case 36308:case 36293:return ry;case 36289:case 36303:case 36311:case 36292:return iy}}(t.type)}},Ty=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return ay;case 35664:return oy;case 35665:return sy;case 35666:return cy;case 35674:return ly;case 35675:return uy;case 35676:return dy;case 5124:case 35670:return fy;case 35667:case 35671:return py;case 35668:case 35672:return my;case 35669:case 35673:return hy;case 5125:return gy;case 36294:return _y;case 36295:return vy;case 36296:return yy;case 35678:case 36198:case 36298:case 36306:case 35682:return by;case 35679:case 36299:case 36307:return xy;case 35680:case 36300:case 36308:case 36293:return Sy;case 36289:case 36303:case 36311:case 36292:return Cy}}(t.type)}},Ey=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},e2=/(\w+)(\])?(\[|\.)?/g;function t2(e,t){e.seq.push(t),e.map[t.id]=t}function n2(e,t,n){let r=e.name,i=r.length;for(e2.lastIndex=0;;){let a=e2.exec(r),o=e2.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){t2(n,l===void 0?new wy(s,e,t):new Ty(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Ey(s),t2(n,e)),n=e}}}var r2=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);n2(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function i2(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var a2=37297,o2=0,s2=new K;function c2(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var l2={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},u2=new G;function d2(e){return e!==``}function f2(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function p2(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var m2=/^[ \t]*#include +<([\w\d./]+)>/gm;function h2(e){return e.replace(m2,g2)}function g2(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return h2(n)}var _2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v2(e){return e.replace(_2,y2)}function y2(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function b2(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var x2={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},S2={302:`ENVMAP_MODE_REFRACTION`},C2={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function w2(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return x2[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:S2[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:C2[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(d2).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d2).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(d2).join(`
`)).length>0&&(g+=`
`)):(h=[b2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(d2).join(`
`),g=[b2(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=l2[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=function(e){bi._getMatrix(s2,bi.workingColorSpace,e);let t=`mat3( ${s2.elements.map(e=>e.toFixed(4))} )`;switch(bi.getTransfer(e)){case gr:return[t,`LinearTransferOETF`];case _r:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(bi.getLuminanceCoefficients(u2),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${u2.x.toFixed(4)}, ${u2.y.toFixed(4)}, ${u2.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(d2).join(`
`)),o=h2(o),o=f2(o,n),o=p2(o,n),s=h2(s),s=f2(s,n),s=p2(s,n),o=v2(o),s=v2(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=i2(i,i.VERTEX_SHADER,v),x=i2(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=c2(i,b,`vertex`),n=c2(i,x,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new r2(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,a2)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=o2++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var T2=0,E2=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new e4(e),t.set(e,n)),n}},e4=class{constructor(e){this.id=T2++,this.code=e,this.usedTimes=0}};function t4(e,t,n,r,i,a){let o=new ya,s=new E2,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=w1[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,P=!!i.map,te=!!i.matcap,ne=!!x,re=ne&&x.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,F=!!i.normalMap,I=!!i.displacementMap,se=!!i.emissiveMap,ce=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,L=he&&!!i.iridescenceMap,Ce=he&&!!i.iridescenceThicknessMap,we=ge&&!!i.sheenColorMap,Te=ge&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=_e&&!!i.transmissionMap,R=_e&&!!i.thicknessMap,rt=!!i.gradientMap,it=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,ct=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(ct=e.toneMapping);let z=re?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:bi.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:P,matcap:te,envMap:ne,envMapMode:ne&&x.mapping,envMapPMREM:re,envMapMaxLod:re?z.length-1:null,envMapSize:re?z[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:F,displacementMap:I,emissiveMap:se,normalMapObjectSpace:F&&i.normalMapType===1,normalMapTangentSpace:F&&i.normalMapType===0,packedNormalMap:F&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ce,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:L,iridescenceThicknessMap:Ce,sheen:ge,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:_e,transmissionMap:nt,thicknessMap:R,gradientMap:rt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:it,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:P&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:F&&p(i.normalMap.channel),displacementMapUv:I&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:ce&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:L&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:R&&p(i.thicknessMap.channel),alphaMapUv:it&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(F||ue),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(P||it),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&F===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:ct,decodeVideoTexture:P&&i.map.isVideoTexture===!0&&bi.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&bi.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=w1[t];n=ih.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new w2(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function n4(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function r4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function i4(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function a4(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||r4),r.length>1&&r.sort(t||i4),i.length>1&&i.sort(t||i4)}}}function o4(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new a4,e.set(t,[i])):n>=r.length?(i=new a4,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function s4(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new G,color:new Y};break;case`SpotLight`:n={position:new G,direction:new G,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new G,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new G,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new G,halfWidth:new G,halfHeight:new G}}return e[t.id]=n,n}}}var c4=0;function l4(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function u4(e){let t=new s4,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new W,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new G,a=new q,o=new q;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(l4);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=c4++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function d4(e){let t=new u4(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function f4(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new d4(e),t.set(n,[a])):r>=i.length?(a=new d4(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var p4=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m4=`uniform sampler2D shadow_pass;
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
}`,h4=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],g4=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],_4=new q,v4=new G,y4=new G;function b4(e,t,n){let r=new pd,i=new W,a=new W,o=new ia,s=new dh,c=new fh,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new sh({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new W},radius:{value:4}},vertexShader:p4,fragmentShader:m4}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new gc;m.setAttribute(`position`,new Es(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new X(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new oa(i.x,i.y,{format:gt,type:at,minFilter:Ce,magFilter:Ce,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new pf(i.x,i.y,it),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ft,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xe,d.map.depthTexture.magFilter=xe}else l.isPointLight?(d.map=new m1(i.x),d.map.depthTexture=new mf(i.x,rt)):(d.map=new oa(i.x,i.y),d.map.depthTexture=new pf(i.x,i.y,rt)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ft,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=Ce,d.map.depthTexture.magFilter=Ce):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=xe,d.map.depthTexture.magFilter=xe);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),v4.setFromMatrixPosition(l.matrixWorld),e.position.copy(v4),y4.copy(e.position),y4.add(h4[t]),e.up.copy(g4[t]),e.lookAt(y4),e.updateMatrixWorld(),n.makeTranslation(-v4.x,-v4.y,-v4.z),_4.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(_4,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new oa(i.x,i.y,{format:gt,type:at}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function x4(e,t){let n=new function(){let t=!1,n=new ia,r=null,i=new ia(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?oe(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=ei[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?oe(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},P=e.getParameter(e.SCISSOR_BOX),te=e.getParameter(e.VIEWPORT),ne=new ia().fromArray(P),re=new ia().fromArray(te);function ie(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ae={};ae[e.TEXTURE_2D]=ie(e.TEXTURE_2D,e.TEXTURE_2D,1),ae[e.TEXTURE_CUBE_MAP]=ie(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[e.TEXTURE_2D_ARRAY]=ie(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ae[e.TEXTURE_3D]=ie(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),oe(e.DEPTH_TEST),r.setFunc(3),le(!1),ue(1),oe(e.CULL_FACE),ce(0);function oe(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function F(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let I={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};I[103]=e.MIN,I[104]=e.MAX;let se={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ce(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(F(e.BLEND),p=!1);else if(p===!1&&(oe(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(I[n],I[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(se[r],se[i],se[o],se[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function le(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function ue(t){t===0?F(e.CULL_FACE):(oe(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function de(t,n,i){t?(oe(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):F(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:oe,disable:F,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ce,setMaterial:function(t,a){t.side===2?F(e.CULL_FACE):oe(e.CULL_FACE);let o=t.side===1;a&&(o=!o),le(o),t.blending===1&&t.transparent===!1?ce(0):ce(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),de(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?oe(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:le,setCullFace:ue,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:de,setScissorTest:function(t){t?oe(e.SCISSOR_TEST):F(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ae[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){ne.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ne.copy(t))},viewport:function(t){re.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),re.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,ne.set(0,0,e.canvas.width,e.canvas.height),re.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function S4(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new W,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Sr(`canvas`)}function v(e,t,n){let r=1,i=pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?gr:bi.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&j(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(t){t.removeEventListener(`dispose`,O),E(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function j(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let M=0;function N(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ee(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=ie(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=bi.getPrimaries(bi.workingColorSpace),r=o.colorSpace===``?null:bi.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=fe(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(re(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===pt,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=pe(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let P={[ve]:e.REPEAT,[ye]:e.CLAMP_TO_EDGE,[be]:e.MIRRORED_REPEAT},te={[xe]:e.NEAREST,[Se]:e.NEAREST_MIPMAP_NEAREST,[L]:e.NEAREST_MIPMAP_LINEAR,[Ce]:e.LINEAR,[we]:e.LINEAR_MIPMAP_NEAREST,[Te]:e.LINEAR_MIPMAP_LINEAR},ne={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function re(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Er(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=xe,s=s!==1003&&s!==1006&&a.mipmaps.length>0?Se:xe),e.texParameteri(n,e.TEXTURE_WRAP_S,P[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,P[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,P[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,te[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,te[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ne[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ie(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&j(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ie(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=bi.getPrimaries(bi.workingColorSpace),r=o.colorSpace===``?null:bi.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=fe(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);re(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===pt,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=d1(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=d1(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=pe(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=pe(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function F(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,ue(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function I(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);de(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,ue(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,ue(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ee(i.depthTexture,0):N(i.depthTexture,0);let u=c.__webglTexture,d=ue(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)de(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?se(i.__webglFramebuffer[0],t,0):se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),I(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),I(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let le=[];function ue(e){return Math.min(i.maxSamples,e.samples)}function de(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function fe(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(bi.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=M;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=N,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ee,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&F(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&de(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=ue(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),I(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),re(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)F(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),re(c,a),F(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),re(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)F(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else F(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(de(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(le.length=0,le.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&le.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,le))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=F,this.useMultisampledRTT=de,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function C4(e,t){return{convert:function(n,r=``){let i,a=bi.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var w4=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,T4=`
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

}`,E4=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new hf(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sh({vertexShader:w4,fragmentShader:T4,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new wm(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},e3=class extends ti{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new E4,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new W,C=null,w=null,T=new a_;T.viewport=new ia;let E=new a_;E.viewport=new ia;let D=[T,E],O=new y_,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,te.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function ee(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new po,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?pt:ft,a=_.stencil?ct:rt);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new oa(d.textureWidth,d.textureHeight,{format:dt,type:Ee,depthTexture:new pf(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oa(f.framebufferWidth,f.framebufferHeight,{format:dt,type:Ee,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;ee(O,i);for(let e=0;e<a.length;e++)ee(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ai*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null,te=new f1;te.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new a_,o.layers.enable(n),o.viewport=new ia,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new hf,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},t3=new q,n3=new K;n3.set(-1,0,0,0,1,0,0,0,1);function r3(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(t3.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(n3),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,rh(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function i3(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var a3=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),o3=null,s3=class{constructor(e={}){let{canvas:t=function(){let e=Sr(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ee}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([vt,_t,ht]),g=new Set([Ee,rt,nt,ct,ot,st]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=mr;let j=0,M=0,N=null,ee=-1,P=null,te=new ia,ne=new ia,re=null,ie=new Y(0),ae=0,oe=t.width,F=t.height,I=1,se=null,ce=null,le=new ia(0,0,oe,F),ue=new ia(0,0,oe,F),de=!1,fe=new pd,pe=new hd,me=!1,he=!1,ge=new q,_e=new G,ve=new ia,be={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},xe=!1;function Se(){return N===null?I:1}let L=n;function we(e,n){return t.getContext(e,n)}let et,tt,R,it,z,B,lt,ut,dt,ft,pt,mt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,on,!1),t.addEventListener(`webglcontextrestored`,sn,!1),t.addEventListener(`webglcontextcreationerror`,cn,!1),L===null){let t=`webgl2`;if((L=we(t,e))===null)throw we(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}rn()}catch(e){throw t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),H(`WebGLRenderer: `+e.message),e}function rn(){et=new g0(L),et.init(),en=new C4(L,et),tt=new i0(L,et,e,en),R=new x4(L,et),tt.reversedDepthBuffer&&d&&R.buffers.depth.setReversed(!0),O=L.createFramebuffer(),k=L.createFramebuffer(),A=L.createFramebuffer(),it=new y0(L),z=new n4,B=new S4(L,et,R,z,tt,en,it),lt=new h0(T),ut=new p1(L),tn=new n0(L,ut),dt=new _0(L,ut,it,tn),ft=new x0(L,dt,ut,tn,it),wt=new b0(L,tt,B),xt=new a0(z),pt=new t4(T,lt,et,tt,tn,xt),mt=new r3(T,z),yt=new o4,bt=new f4(et),Ct=new t0(T,lt,R,ft,p,s),St=new b4(T,ft,tt),nn=new i3(L,it,tt,R),Tt=new r0(L,et,it),Et=new v0(L,et,it),it.programs=pt.programs,T.capabilities=tt,T.extensions=et,T.properties=z,T.renderLists=yt,T.shadowMap=St,T.state=R,T.info=it}m!==1009&&(w=new C0(m,t.width,t.height,o,r,i));let an=new e3(T,L);function on(e){e.preventDefault(),wr(`WebGLRenderer: Context Lost.`),E=!0}function sn(){wr(`WebGLRenderer: Context Restored.`),E=!1;let e=it.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;rn(),it.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function cn(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ln(e){let t=e.target;t.removeEventListener(`dispose`,ln),function(e){(function(e){let t=z.get(e).programs;t!==void 0&&(t.forEach(function(e){pt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&pt.releaseShaderCache(e)})(e),z.remove(e)}(t)}function un(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),me===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,xn(e,t,r),e.side=0,e.needsUpdate=!0,xn(e,t,r),e.side=2):xn(e,t,r)}this.xr=an,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let e=et.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=et.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&e!==I&&(I=e,this.setSize(oe,F,!1))},this.getSize=function(e){return e.set(oe,F)},this.setSize=function(e,n,r=!0){an.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,F=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*I,F*I).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,F=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(te)},this.getViewport=function(e){return e.copy(le)},this.setViewport=function(e,t,n,r){e.isVector4?le.set(e.x,e.y,e.z,e.w):le.set(e,t,n,r),R.viewport(te.copy(le).multiplyScalar(Se()).round())},this.getScissor=function(e){return e.copy(ue)},this.setScissor=function(e,t,n,r){e.isVector4?ue.set(e.x,e.y,e.z,e.w):ue.set(e,t,n,r),R.scissor(ne.copy(ue).multiplyScalar(Se()).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(e){R.setScissorTest(de=e)},this.setOpaqueSort=function(e){se=e},this.setTransparentSort=function(e){ce=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,L.clearBufferuiv(L.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,L.clearBufferiv(L.COLOR,0,v))}else r|=L.COLOR_BUFFER_BIT}t&&(r|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&L.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,on,!1),t.removeEventListener(`webglcontextrestored`,sn,!1),t.removeEventListener(`webglcontextcreationerror`,cn,!1),w!==null&&w.dispose(),Ct.dispose(),yt.dispose(),bt.dispose(),B.dispose(),z.dispose(),lt.dispose(),ft.dispose(),dt.dispose(),tn.dispose(),nn.dispose(),pt.dispose(),an.dispose(),an.removeEventListener(`sessionstart`,fn),an.removeEventListener(`sessionend`,pn),mn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=be);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=be),B.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:bi.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=lt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=z.get(r),b=x.state.lights;if(me===!0&&(he===!0||e!==P)){let t=e===P&&r.id===ee;xt.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==xt.numPlanes||v.numIntersection!==xt.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===bn(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=z.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=xn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):xn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(R.useProgram(w.program)&&(k=O=E=!0),r.id!==ee&&(ee=r.id,O=!0),E||P!==e){R.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(L,`projectionMatrix`,e.projectionMatrix),A.setValue(L,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(L,_e.setFromMatrixPosition(e.matrixWorld)),tt.logarithmicDepthBuffer&&A.setValue(L,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(L,`isOrthographic`,e.isOrthographicCamera===!0),P!==e&&(P=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(L,`sunShadowMap`,b.state.sunShadowMap,B),b.state.directionalShadowMap.length>0&&A.setValue(L,`directionalShadowMap`,b.state.directionalShadowMap,B),b.state.spotShadowMap.length>0&&A.setValue(L,`spotShadowMap`,b.state.spotShadowMap,B),b.state.pointShadowMap.length>0&&A.setValue(L,`pointShadowMap`,b.state.pointShadowMap,B)),i.isSkinnedMesh){A.setOptional(L,i,`bindMatrix`),A.setOptional(L,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(L,`boneTexture`,e.boneTexture,B))}i.isBatchedMesh&&(A.setOptional(L,i,`batchingTexture`),A.setValue(L,`batchingTexture`,i._matricesTexture,B),A.setOptional(L,i,`batchingIdTexture`),A.setValue(L,`batchingIdTexture`,i._indirectTexture,B),A.setOptional(L,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(L,`batchingColorTexture`,i._colorsTexture,B));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&wt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(L,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=(o3===null&&(o3=new wu(a3,16,16,gt,at),o3.name=`DFG_LUT`,o3.minFilter=Ce,o3.magFilter=Ce,o3.wrapS=ye,o3.wrapT=ye,o3.generateMipmaps=!1,o3.needsUpdate=!0),o3)),O){if(A.setValue(L,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(j,k),a&&r.fog===!0&&mt.refreshFogUniforms(j,a),mt.refreshMaterialUniforms(j,r,I,F,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}r2.upload(L,Sn(v),j,B)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(r2.upload(L,Sn(v),j,B),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(L,`center`,i.center),A.setValue(L,`modelViewMatrix`,i.modelViewMatrix),A.setValue(L,`normalMatrix`,i.normalMatrix),A.setValue(L,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nn.update(n,w),nn.bind(n,w)}}return w}(e,t,n,r,i);R.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=dt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tn.setup(i,r,s,n,c);let h,g=Tt;if(c!==null&&(h=ut.get(c),(g=Et).setIndex(h)),i.isMesh)r.wireframe===!0?(R.setLineWidth(r.wireframeLinewidth*Se()),g.setMode(L.LINES)):g.setMode(L.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),R.setLineWidth(e*Se()),i.isLineSegments?g.setMode(L.LINES):i.isLineLoop?g.setMode(L.LINE_LOOP):g.setMode(L.LINE_STRIP)}else i.isPoints?g.setMode(L.POINTS):i.isSprite&&g.setMode(L.TRIANGLES);if(i.isBatchedMesh){if(et.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ut.get(c).bytesPerElement:1,o=z.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(L,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=bt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),he=this.localClippingEnabled,(me=xt.init(this.clippingPlanes,he))===!0&&xt.setGlobalState(this.clippingPlanes,t),D!==null&&St.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];un(o,n,t,e),r.add(o)}else un(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=z.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}et.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dn=null;function fn(){mn.stop()}function pn(){mn.start()}let mn=new f1;function hn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ve.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ge);let i=ft.update(e),a=e.material;a.visible&&b.push(e,i,a,n,ve.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?pe:fe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ft.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ve.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ve.copy(e.boundingSphere.center)),ve.applyMatrix4(e.matrixWorld).applyMatrix4(ge)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,ve.z,s,t)}}else a.visible&&b.push(e,i,a,n,ve.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hn(i[e],t,n,r)}function gn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),me===!0&&xt.setGlobalState(T.clippingPlanes,n),r&&R.viewport(te.copy(r)),i.length>0&&vn(i,t,n),a.length>0&&vn(a,t,n),o.length>0&&vn(o,t,n),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function _n(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=et.has(`EXT_color_buffer_half_float`)||et.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new oa(1,1,{generateMipmaps:!0,type:e?at:Ee,minFilter:Te,samples:Math.max(4,tt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:bi.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||te;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),(ae=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),xe&&Ct.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),me===!0&&xt.setGlobalState(T.clippingPlanes,r),vn(e,n,r),B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a),et.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,yn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(B.updateMultisampleRenderTarget(a),B.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function vn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&yn(o,t,n,s,l,c)}}function yn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function bn(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function xn(e,t,n){t.isScene!==!0&&(t=be);let r=z.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=pt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=pt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=lt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ln),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=pt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=pt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=bn(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Sn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=r2.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=z.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function wn(e){let t=z.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=tt.textureFormatReadable(e.format),t.__typeReadable=tt.textureTypeReadable(e.type)),t}mn.setAnimationLoop(function(e){dn&&dn(e)}),typeof self<`u`&&mn.setContext(self),this.setAnimationLoop=function(e){dn=e,an.setAnimationLoop(e),e===null?mn.stop():mn.start()},an.addEventListener(`sessionstart`,fn),an.addEventListener(`sessionend`,pn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=an.enabled===!0&&an.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),an.enabled===!0&&an.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(an.cameraAutoUpdate===!0&&an.updateCamera(t),t=an.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=bt.get(e,C.length),x.init(t),x.state.textureUnits=B.getTextureUnits(),C.push(x),ge.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?pe.setFromArrayCamera(t):fe.setFromProjectionMatrix(ge,xr,t.reversedDepth),he=this.localClippingEnabled,me=xt.init(this.clippingPlanes,he),b=yt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,an.enabled===!0&&an.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&hn(e,t,-1/0,T.sortObjects)}hn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(se,ce),(xe=an.enabled===!1||an.isPresenting===!1||an.hasDepthSensing()===!1)&&Ct.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),me===!0&&xt.beginShadows();let i=x.state.shadowsArray;if(St.render(i,e,t),me===!0&&xt.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_n(n,r,e,i[t]);xe&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gn(b,e,n,n.viewport)}}else r.length>0&&_n(n,r,e,t),xe&&Ct.render(e),gn(b,e,t)}N!==null&&M===0&&(B.updateMultisampleRenderTarget(N),B.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),tn.resetDefaultState(),ee=-1,P=null,C.pop(),C.length>0?(x=C[C.length-1],B.setTextureUnits(x.state.textureUnits),me===!0&&xt.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()},this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=z.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),z.get(e.texture).__webglTexture=t,z.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=z.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=z.get(e);if(o.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(L.FRAMEBUFFER,o.__webglFramebuffer),te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,R.viewport(te),R.scissor(ne),R.setScissorTest(re),ee=-1;return}if(o.__webglFramebuffer===void 0)B.setupRenderTarget(e);else if(o.__hasExternalTextures)B.rebindTextures(e,z.get(e.texture).__webglTexture,z.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&z.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);B.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=z.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&B.useMultisampledRTT(e)===!1?z.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,te.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else te.copy(le).multiplyScalar(I).round(),ne.copy(ue).multiplyScalar(I).round(),re=de;if(n!==0&&(r=O),R.bindFramebuffer(L.FRAMEBUFFER,r)&&R.drawBuffers(e,r),R.viewport(te),R.scissor(ne),R.setScissorTest(re),i){let r=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=z.get(e.textures[r]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=z.get(e.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,t.__webglTexture,n)}ee=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let u=wn(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&L.readPixels(t,n,r,i,en.convert(c),en.convert(l),a)}finally{R.bindFramebuffer(L.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=z.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=R.getBoundFramebuffer(L.READ_FRAMEBUFFER);R.bindFramebuffer(L.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+s);let f=wn(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.bufferData(L.PIXEL_PACK_BUFFER,a.byteLength,L.STREAM_READ),L.readPixels(t,n,r,i,en.convert(u),en.convert(d),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(L.READ_FRAMEBUFFER,o);let m=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(L,m,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,p),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,a),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(p),L.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;B.setTexture2D(e,0),R.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,n,0,0,o,s,i,a),R.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=en.convert(t.format),_=en.convert(t.type),v;t.isData3DTexture?(B.setTexture3D(t,0),v=L.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(B.setTexture2DArray(t,0),v=L.TEXTURE_2D_ARRAY):(B.setTexture2D(t,0),v=L.TEXTURE_2D),R.activeTexture(L.TEXTURE0),R.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,t.flipY),R.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),R.pixelStorei(L.UNPACK_ALIGNMENT,t.unpackAlignment);let y=R.getParameter(L.UNPACK_ROW_LENGTH),b=R.getParameter(L.UNPACK_IMAGE_HEIGHT),x=R.getParameter(L.UNPACK_SKIP_PIXELS),S=R.getParameter(L.UNPACK_SKIP_ROWS),C=R.getParameter(L.UNPACK_SKIP_IMAGES);R.pixelStorei(L.UNPACK_ROW_LENGTH,h.width),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,h.height),R.pixelStorei(L.UNPACK_SKIP_PIXELS,l),R.pixelStorei(L.UNPACK_SKIP_ROWS,u),R.pixelStorei(L.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=z.get(e),r=z.get(t),h=z.get(n.__renderTarget),g=z.get(r.__renderTarget);R.bindFramebuffer(L.READ_FRAMEBUFFER,h.__webglFramebuffer),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(e).__webglTexture,i,d+n),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,z.get(t).__webglTexture,a,m+n)),L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.DEPTH_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||z.has(e)){let n=z.get(e),r=z.get(t);R.bindFramebuffer(L.READ_FRAMEBUFFER,k),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,n.__webglTexture,i),T?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,r.__webglTexture,a),i===0?T?L.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):L.copyTexSubImage2D(v,a,f,p,l,u,o,s):L.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,L.COLOR_BUFFER_BIT,L.NEAREST);R.bindFramebuffer(L.READ_FRAMEBUFFER,null),R.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?L.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):L.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):L.texSubImage2D(L.TEXTURE_2D,a,f,p,o,s,g,_,h);R.pixelStorei(L.UNPACK_ROW_LENGTH,y),R.pixelStorei(L.UNPACK_IMAGE_HEIGHT,b),R.pixelStorei(L.UNPACK_SKIP_PIXELS,x),R.pixelStorei(L.UNPACK_SKIP_ROWS,S),R.pixelStorei(L.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&L.generateMipmap(v),R.unbindTexture()},this.initRenderTarget=function(e){z.get(e).__webglFramebuffer===void 0&&B.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?B.setTextureCube(e,0):e.isData3DTexture?B.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?B.setTexture2DArray(e,0):B.setTexture2D(e,0),R.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,R.reset(),tn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return xr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=bi._getDrawingBufferColorSpace(e),t.unpackColorSpace=bi._getUnpackColorSpace()}};function c3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new gc;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=l3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=l3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function l3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?it:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Es(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);function u3(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function d3(e){let t=new Map,n=new Map,r=e.clone();return f3(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function f3(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)f3(e.children[r],t.children[r],n)}var p3=class extends pg{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new b3(e)}),this.register(function(e){return new x3(e)}),this.register(function(e){return new S3(e)}),this.register(function(e){return new i6(e)}),this.register(function(e){return new a6(e)}),this.register(function(e){return new o6(e)}),this.register(function(e){return new w3(e)}),this.register(function(e){return new T3(e)}),this.register(function(e){return new E3(e)}),this.register(function(e){return new e6(e)}),this.register(function(e){return new y3(e)}),this.register(function(e){return new t6(e)}),this.register(function(e){return new C3(e)}),this.register(function(e){return new r6(e)}),this.register(function(e){return new n6(e)}),this.register(function(e){return new _3(e)}),this.register(function(e){return new s6(e,g3.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new s6(e,g3.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new c6(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=p_.extractUrlBase(e);a=p_.resolveURL(t,this.path)}else a=p_.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new gg(this.manager);s.setPriority(this.priority),s.setCache(this.cache),s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===l6){try{a[g3.KHR_BINARY_GLTF]=new f6(e)}catch(e){r&&r(e);return}i=JSON.parse(a[g3.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new lb(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,priority:this.priority,cache:this.cache,withCredentials:this.withCredentials,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case g3.KHR_MATERIALS_UNLIT:a[t]=new v3;break;case g3.KHR_DRACO_MESH_COMPRESSION:a[t]=new p6(i,this.dracoLoader);break;case g3.KHR_TEXTURE_TRANSFORM:a[t]=new m6;break;case g3.KHR_MESH_QUANTIZATION:a[t]=new h6;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function m3(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function h3(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var g3={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DIFFUSE_ROUGHNESS:`KHR_materials_diffuse_roughness`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},_3=class{constructor(e){this.parser=e,this.name=g3.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new Y(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],hr);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new f_(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new l_(s),o.distance=c;break;case`spot`:o=new s_(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),rb(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},v3=class{constructor(){this.name=g3.KHR_MATERIALS_UNLIT}getMaterialType(){return xl}extendParams(e,t,n){let r=[];e.color=new Y(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],hr),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,mr))}return Promise.all(r)}},y3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},b3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:uh}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new W(e,e)}return Promise.all(r)}},x3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_DIFFUSE_ROUGHNESS}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:uh}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.diffuseRoughness=n.diffuseRoughnessFactor===void 0?0:n.diffuseRoughnessFactor,n.diffuseRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`diffuseRoughnessMap`,n.diffuseRoughnessTexture)),Promise.all(r)}},S3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_DISPERSION}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:uh}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},C3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:uh}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessMinimum=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessMaximum=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},w3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_SHEEN}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:uh}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new Y(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],hr)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,mr)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},T3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:uh}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},E3=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_VOLUME}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:uh}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new Y().setRGB(i[0],i[1],i[2],hr),Promise.all(r)}},e6=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_IOR}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:uh}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},t6=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_SPECULAR}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:uh}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new Y().setRGB(i[0],i[1],i[2],hr),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,mr)),Promise.all(r)}},n6=class{constructor(e){this.parser=e,this.name=g3.EXT_MATERIALS_BUMP}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:uh}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},r6=class{constructor(e){this.parser=e,this.name=g3.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return h3(this.parser,e,this.name)===null?null:uh}extendMaterialParams(e,t){let n=h3(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},i6=class{constructor(e){this.parser=e,this.name=g3.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},a6=class{constructor(e){this.parser=e,this.name=g3.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},o6=class{constructor(e){this.parser=e,this.name=g3.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},s6=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},c6=class{constructor(e){this.name=g3.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==y6.TRIANGLES&&e.mode!==y6.TRIANGLE_STRIP&&e.mode!==y6.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new q,n=new G,a=new mi,s=new G(1,1,1),c=new ld(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new td(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new gc,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new td(t.array,t.itemSize,t.normalized))}uo.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},l6=`glTF`,u6=12,d6={JSON:0x4e4f534a,BIN:5130562},f6=class{constructor(e){this.name=g3.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,u6),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==l6)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-u6,i=new DataView(e,u6),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===d6.JSON){let r=new Uint8Array(e,u6+a,t);this.content=n.decode(r)}else if(r===d6.BIN){let n=u6+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},p6=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=g3.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=w6[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=w6[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=b6[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,hr,n)})})}},m6=class{constructor(){this.name=g3.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},h6=class{constructor(){this.name=g3.KHR_MESH_QUANTIZATION}},g6=class extends _h{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},_6=new mi,v6=class extends g6{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return _6.fromArray(i).normalize().toArray(i),i}},y6={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},b6={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},x6={9728:xe,9729:Ce,9984:Se,9985:we,9986:L,9987:Te},S6={33071:ye,33648:be,10497:ve},C6={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},w6={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},T6={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},E6={CUBICSPLINE:void 0,LINEAR:ar,STEP:ir},eb={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function tb(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new lh({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function nb(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function rb(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function ib(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function ab(e){let t,n=e.extensions&&e.extensions[g3.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+ob(n.attributes):e.indices+`:`+ob(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+ob(e.targets[n]);return t}function ob(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function sb(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var cb=new q,lb=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new m3,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed=new Map;let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new yg(this.options.manager):new h_(this.options.manager),this.textureLoader.setPriority(this.options.priority),this.textureLoader.setCache(this.options.cache),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setWithCredentials(this.options.withCredentials),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new gg(this.options.manager),this.fileLoader.setPriority(this.options.priority),this.fileLoader.setCache(this.options.cache),this.fileLoader.setResponseType(`arraybuffer`),(this.options.withCredentials||this.options.crossOrigin===`use-credentials`)&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return nb(i,a,r),rb(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[g3.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(p_.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=C6[r.type],t=b6[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new Es(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=C6[r.type],o=b6[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new _c(f,u/s),t.cache.add(n,c)),p=new bc(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new Es(f,a,d);if(r.sparse!==void 0){let t=C6.SCALAR,n=b6[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new Es(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=x6[n.magFilter]||1006,t.minFilter=x6[n.minFilter]||1008,t.wrapS=S6[n.wrapS]||1e3,t.wrapT=S6[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1,l;if(t.isKTX2Loader===!0&&a.bufferView!==void 0)l=n.getDependency(`bufferView`,a.bufferView).then(function(e){return new Promise(function(n,r){t.parse(e,n,r)})});else{if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new ra(e);t.needsUpdate=!0,n(t)}),t.load(p_.resolveURL(e,i.path),a,void 0,r)})})}let u=l.then(function(e){var t;return c===!0&&o.revokeObjectURL(s),rb(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=u,u}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[g3.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[g3.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[g3.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new rf,Ec.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new gd,Ec.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return lh}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[g3.KHR_MATERIALS_UNLIT]){let e=r[g3.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new Y(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],hr),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,mr)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||eb.OPAQUE;if(l===eb.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===eb.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==xl&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new W(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==xl&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==xl){let e=i.emissiveFactor;o.emissive=new Y().setRGB(e[0],e[1],e[2],hr)}return i.emissiveTexture!==void 0&&a!==xl&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,mr)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),rb(n,i),t.associations.set(n,{materials:e}),i.extensions&&nb(r,n,i),n})}createUniqueName(e){let t=r1.sanitizeNodeName(e||``);if(this.nodeNamesUsed.has(t)){let e=this.nodeNamesUsed.get(t)+1;return this.nodeNamesUsed.set(t,e),t+`_`+e}return this.nodeNamesUsed.set(t,0),t}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[g3.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return ub(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=ab(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[g3.KHR_DRACO_MESH_COMPRESSION]?i(o):ub(new gc,o,t),o.mode===y6.TRIANGLE_STRIP?e=e.then(e=>u3(e,1)):o.mode===y6.TRIANGLE_FAN&&(e=e.then(e=>u3(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?tb(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===y6.TRIANGLES||u.mode===y6.TRIANGLE_STRIP||u.mode===y6.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new Su(l,f):new X(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===y6.LINES)d=new tf(l,f);else if(u.mode===y6.LINE_STRIP)d=new wd(l,f);else if(u.mode===y6.LINE_LOOP)d=new nf(l,f);else if(u.mode===y6.POINTS)d=new lf(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&ib(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),rb(d,i),u.extensions&&nb(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&nb(r,c[0],i),c[0];let l=new J;i.extensions&&nb(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new a_(pi.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new u_(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),rb(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new q;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new ed(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new cg(i,void 0,l);return rb(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,cb)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new G().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new Cu:t.length>1?new J:t.length===1?t[0]:new uo)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),rb(o,i),i.extensions&&nb(n,o,i),i.matrix!==void 0){let e=new q;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new J;n.name&&(i.name=r.createUniqueName(n.name)),rb(i,n),n.extensions&&nb(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(d3(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof Ec||e instanceof ra)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(T6[i.path]===T6.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),T6[i.path]){case T6.weights:c=rg;break;case T6.rotation:c=ag;break;case T6.translation:case T6.scale:c=sg;break;default:c=n.itemSize===1?rg:sg}let u=r.interpolation===void 0?ar:E6[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+T6[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=sb(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof ag?v6:g6)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function ub(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=w6[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return bi.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${bi.workingColorSpace}" not supported.`),rb(e,t),function(e,t,n){let r=t.attributes,i=new ss;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new G(t[0],t[1],t[2]),new G(a[0],a[1],a[2])),e.normalized){let t=sb(b6[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new G,t=new G;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=sb(b6[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new oc;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var db=(function(){var e=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),t=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!=`object`)return{supported:!1};var n=WebAssembly.validate(e)?a(`b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:I9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:SBlEud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fgOavcjdfasaeaH9RaHasfae6EgAaAcsfgoc9WGgCSEhXaPaDfhQaocl4cifcd4hLavcj;cbfaCcetfhKavcj;cbfaCci2fhYavcj;cbfaCfh8AcbhEaoc;ab6h3incbh5dnawTmbaPaEcd4fRbbh5kcbh8Eavcj;cbfh8Findndndndna5a8Ecet4ciGgoc9:fPdebdkaxaQ9RaC6mwdnaCTmbavcj;cbfa8EaC2faQaC;8qbbkaQaAfhQxdkaCTmeavcj;cbfa8EaC2fcbaC;8kbxekaxaQ9RaL6moaoclVcbawEhraQaLfhocbhidna3mbaxao9Rc;Gb6mbcbhlina8FalfhidndndndndndnaQalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaiczfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaoclffa8JRb:q:W:cjbfhoxikaicafaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbagaocwffa8JRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbagaocdffa8JRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsaap5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaC0meaihlaxao9Rc;Fb0mbkkdnaiaC9pmbaici4hlinaxao9RcK6mwa8FaifhqdndndndndndnaQaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLgacdp:meaapmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9oghpxiiiiiiiiiiiiiiiip8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaoclffa8JRb:q:W:cjbfhoxikaqaopbbwaopbbbgaclp:meaapmbzeHdOiAlCvXoQrLpxssssssssssssssssp9oghpxssssssssssssssssp8Jgap5b9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbagRb:q:W:cjbggpsaap5e9cjF;8;4;W;G;ab9:9cU1:Ng8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPahaap9spkbbagaocwffa8JRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbggcitpbi:q:G:cjbagRb:q:W:cjbggpsaoRbeg8Jcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbagaocdffa8JRb:q:W:cjbfhokalcdfhlaiczfgiaC6mbkkaohQaoTmoka8FaCfh8Fa8Ecefg8Ecl9hmbkdndndndnawTmbazaEcd4fRbbglciGPlbedwbkaCTmdaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep9Taapxeeeeeeeeeeeeeeeeghp9op9Hp9rgaa8Kp9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep9Taaahp9op9Hp9rgap9Ug8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp9Ug8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp9Ug8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep9Taaahp9op9Hp9rgap9Ughp9Abbbaladfglahaaaapmlvorlvorlvorlvorp9Ughp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp9Ughp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp9Ug8Kp9AbbbaladfhlaoczfgoaC6mbxikkaCTmeaXaEfhlavaEfpbdbh8Kcbhoinalavcj;cbfaofpblbg8La8Aaofpblbg8MpmbzeHdOiAlCvXoQrLg8NaKaofpblbgyaYaofpblbg8PpmbzeHdOiAlCvXoQrLgIpmbezHdiOAlvCXorQLgacep:neaapxebebebebebebebebghp9op:bep9rgaa8Kp:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8NaIpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwKDYq8AkEx3m5P8Es8Fg8Laya8PpmwKDYq8AkEx3m5P8Es8Fg8MpmbezHdiOAlvCXorQLgacep:neaaahp9op:bep9rgap:oeg8Kp9Abbbaladfgla8Kaaaapmlvorlvorlvorlvorp:oeg8Kp9Abbbaladfgla8KaaaapmwDqkwDqkwDqkwDqkp:oeg8Kp9Abbbaladfgla8KaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9Abbbaladfgla8Ka8La8MpmwDKYqk8AExm35Ps8E8Fgacep:neaaahp9op:bep9rgap:oeghp9Abbbaladfglahaaaapmlvorlvorlvorlvorp:oeghp9AbbbaladfglahaaaapmwDqkwDqkwDqkwDqkp:oeghp9AbbbaladfglahaaaapmxmPsxmPsxmPsxmPsp:oeg8Kp9AbbbaladfhlaoczfgoaC6mbxdkkaCTmbaXaEfhrcbhocbalcl4gl9Rc8FGhiavaEfpbdbhhinaravcj;cbfaofpblbg8Ka8Aaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaKaofpblbg8NaYaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgaahp9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ma8PpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9Abbbaradfgraha8Ka8LpmwDKYqk8AExm35Ps8E8Fgaaip:Reaaalp:Tep9qgap9rghp9Abbbaradfgrahaaaapmlvorlvorlvorlvorp9rghp9AbbbaradfgrahaaaapmwDqkwDqkwDqkwDqkp9rghp9AbbbaradfgrahaaaapmxmPsxmPsxmPsxmPsp9rghp9AbbbaradfhraoczfgoaC6mbkkaEclfgEad6mbkdnaXavcjdf9hmbaAad2goTmbaOavcjdfao;8qbbkdnammbavaXaAcufad2fad;8qbbkaAaHfhHc9:hoaQhPaQmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkpPesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb`):a(`b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq;X8:kdbk:kYi5ud9:du8Jjjjjbcjq9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCaAcethXaxaDfhiaOaeaoaeao6E9RhQalcl4cifcd4hLazcjdfaAfhKcbhYabaOad2fg8AhEaHh3incbh5dnawTmbaxaYcd4fRbbh5kcbh8Eazcjdfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcjdfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcjdfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaL6mva8FaLfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasaYcd4fRbbgociGPlbedrbkaATmdazaYfh8Fazcjdfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeazaYfhaazcjdfhhcbhoceh8EaKh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaQaocefgofmbka8FaXfh8FcdhoaacdfhaahaXfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8EazaYfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaKhainazcjdfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3aYclfgYad6mbkaza8AaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcjqf8Kjjjjbaok:bsesu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgwce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhDaicefgiarfhqdndnaeci9pmbaqhexekcmcsawceSEhkcbhxcbhmaqhecbhlcbhoindndnaiRbbgrc;Ve0mbavc;abfaoarcu7gPcl4fcsGcitfgwydlhsawydbhzdndnarcsGgwak9pmbavalaPfcsGcdtfydbaxawEhraxawTgHfhxxekdnaeaD9nmbc9:hoxokdndnawcsSmbcehHamawcetfcWfhrxekaecefhrae8SbbgwcFeGhPdndnawcu9mmbarhexekaecvfheaPcFbGhPcrhwdninar8SbbgHcFbGawtaPVhPaHcu9kmearcefhrawcrfgwc8J9hmbxdkkarcefhekcehHaPce4cbaPceG9R7amfhrkarhmkavc;abfaocitfgwarBdbawasBdlavalcdtfarBdbavc;abfaocefcsGcitfgwazBdbawarBdlaocdfhoaHalfhldnadcd9hmbabar87elabas87edabaz87ebabcofhbxdkabarBdwabasBdlabazBdbabcxfhbxekdnarcpe0mbavalaDarcsGfRbbgwcl4gP9RcsGcdtfydbaxcefgsaPEhravalaw9RcsGcdtfydbasaPTgzfgsawcsGgPEhwaPThPdndnadcd9hmbabaw87elabar87edabax87ebcohHxekabawBdwabarBdlabaxBdbcxhHkavalcdtfaxBdbavc;abfaocitfgOarBdbaOaxBdlavalcefglcsGcdtfarBdbavc;abfaocefcsGcitfgOawBdbaOarBdlavalazfglcsGcdtfawBdbavc;abfaocdfcsGcitfgraxBdbarawBdlaocifhoabaHfhbalaPfhlasaPfhxxekdnaeaD9nmbc9:hoxlkaxcbaeRbbgwEgHarc;:eSgrfhsawcsGhOdndnawcl4gAmbascefhzxekashzavalaA9RcsGcdtfydbhskdndnaOmbazcefhxxekazhxavalaw9RcsGcdtfydbhzkdndnarTmbaecefhrxekaecdfhrae8SbegPcFeGhwdnaPcu9kmbaecofhHawcFbGhwcrhedninar8SbbgPcFbGaetawVhwaPcu9kmearcefhraecrfgec8J9hmbkaHhrxekarcefhrkawce4cbawceG9R7amfgmhHkdndnaAcsSmbarhwxekarcefhwar8SbbgecFeGhPdnaecu9kmbarcvfhsaPcFbGhPcrhedninaw8SbbgrcFbGaetaPVhParcu9kmeawcefhwaecrfgec8J9hmbkashwxekawcefhwkaPce4cbaPceG9R7amfgmhskdndnaOcsSmbawhexekawcefheaw8SbbgrcFeGhPdnarcu9kmbawcvfhzaPcFbGhPcrhrdninae8SbbgwcFbGartaPVhPawcu9kmeaecefhearcrfgrc8J9hmbkazhexekaecefhekaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabaz87elabas87edabaH87ebcohrxekabazBdwabasBdlabaHBdbcxhrkavc;abfaocitfgwasBdbawaHBdlavalcdtfaHBdbavc;abfaocefcsGcitfgwazBdbawasBdlavalcefglcsGcdtfasBdbavc;abfaocdfcsGcitfgwaHBdbawazBdlavalaATaAcsSVfglcsGcdtfazBdbalaOTaOcsSVfhlaocifhoabarfhbkaocsGhoalcsGhlaicefgiaq6mbkkcbc99aeaDSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb`),r,i=WebAssembly.instantiate(n,{}).then(function(e){(r=e.instance).exports.__wasm_call_ctors()});function a(e){for(var n=new Uint8Array(e.length),r=0;r<e.length;++r){var i=e.charCodeAt(r);n[r]=i>96?i-97:i>64?i-39:i+4}for(var a=0,r=0;r<e.length;++r)n[a++]=n[r]<60?t[n[r]]:(n[r]-60)*64+n[++r];return n.buffer.slice(0,a)}function o(e,t,n,r,i,a,o){var s=e.exports.sbrk,c=r+3&-4,l=s(c*i),u=s(a.length),d=new Uint8Array(e.exports.memory.buffer);d.set(a,u);var f=t(l,r,i,u,a.length);if(f==0&&o&&o(l,c,i),n.set(d.subarray(l,l+r*i)),s(l-s(0)),f!=0)throw Error(`Malformed buffer data: `+f)}var s={NONE:``,OCTAHEDRAL:`meshopt_decodeFilterOct`,QUATERNION:`meshopt_decodeFilterQuat`,EXPONENTIAL:`meshopt_decodeFilterExp`,COLOR:`meshopt_decodeFilterColor`},c={ATTRIBUTES:`meshopt_decodeVertexBuffer`,TRIANGLES:`meshopt_decodeIndexBuffer`,INDICES:`meshopt_decodeIndexSequence`},l=[],u=0;function d(e){var t={object:new Worker(e),pending:0,requests:{}};return t.object.onmessage=function(e){var n=e.data;t.pending-=n.count,t.requests[n.id][n.action](n.value),delete t.requests[n.id]},t}function f(e){var t=e.data;self.ready.then(function(e){if(!t.id)return self.close();try{var n=new Uint8Array(t.count*t.size);o(e,e.exports[t.mode],n,t.count,t.size,t.source,e.exports[t.filter]),self.postMessage({id:t.id,count:t.count,action:`resolve`,value:n},[n.buffer])}catch(e){self.postMessage({id:t.id,count:t.count,action:`reject`,value:e})}})}return{ready:i,supported:!0,useWorkers:function(e){(function(e){for(var t=`self.ready = WebAssembly.instantiate(new Uint8Array([`+new Uint8Array(n)+`]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = `+f.name+`;`+o.toString()+f.toString(),r=new Blob([t],{type:`text/javascript`}),i=URL.createObjectURL(r),a=l.length;a<e;++a)l[a]=d(i);for(var a=e;a<l.length;++a)l[a].object.postMessage({});l.length=e,URL.revokeObjectURL(i)})(e)},decodeVertexBuffer:function(e,t,n,i,a){o(r,r.exports.meshopt_decodeVertexBuffer,e,t,n,i,r.exports[s[a]])},decodeIndexBuffer:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexBuffer,e,t,n,i)},decodeIndexSequence:function(e,t,n,i){o(r,r.exports.meshopt_decodeIndexSequence,e,t,n,i)},decodeGltfBuffer:function(e,t,n,i,a,l){o(r,r.exports[c[a]],e,t,n,i,r.exports[s[l]])},decodeGltfBufferAsync:function(e,t,n,a,d){return l.length>0?function(e,t,n,r,i){for(var a=l[0],o=1;o<l.length;++o)l[o].pending<a.pending&&(a=l[o]);return new Promise(function(o,s){var c=new Uint8Array(n),l=++u;a.pending+=e,a.requests[l]={resolve:o,reject:s},a.object.postMessage({id:l,count:e,size:t,source:c,mode:r,filter:i},[c.buffer])})}(e,t,n,c[a],s[d]):i.then(function(){var i=new Uint8Array(e*t);return o(r,r.exports[c[a]],i,e,t,n,r.exports[s[d]]),i})}}})(),fb=new ra,pb={uTime:{value:0},uZenith:{value:new Y},uMid:{value:new Y},uHorizon:{value:new Y},uSun:{value:new Y},uFog:{value:new Y},uGround:{value:new Y},uSunDir:{value:new G(0,1,0)},uSunPower:{value:1},uNight:{value:0},uHaze:{value:1},uClouds:{value:0},uWet:{value:0},uStudio:{value:0},uRound:{value:0},uCar:{value:new ia},uFilm:{value:new ia},uGlow:{value:new ia},tNoise:{value:fb},tCity:{value:null},uCity:{value:new q},uCityOn:{value:new W}},mb=`
uniform float uTime, uSunPower, uNight, uStudio, uRound, uHaze, uClouds, uWet;
uniform vec3 uZenith, uMid, uHorizon, uSun, uFog, uGround, uSunDir;
// Light that bounced off warm walls. It balances the blue of a clear sky, so other skies get none of it.
vec3 warmed(vec3 tint) { return mix(vec3(1.0), tint, smoothstep(0.02, 0.22, uMid.b - uMid.r)); }
uniform vec4 uCar, uGlow, uFilm;
uniform sampler2D tNoise;
const float LAMP_GAP = ${40 .toFixed(1)};

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
/** Air between the eye and a point, thickest near the ground and warmer towards the sun. */
vec3 haze(vec3 color, vec3 world) {
  vec3 v = world - cameraPosition;
  float d = length(v);
  float glow = pow(max(dot(v / d, uSunDir), 0.0), 5.0);
  float low = exp(-max(world.y, 0.0) * 0.006);
  float k = 1.0 - exp(-(d * 0.0009 + d * d * 0.0000016) * uHaze * low);
  return mix(color, uFog * (0.72 + 0.2 * uSunPower * glow), k);
}
`,hb=`
float lampAt(vec3 to, vec3 n) { float d2 = dot(to, to); return max(dot(n, to), 0.0) / sqrt(d2) * 34.0 / (d2 + 14.0); }
vec3 lampLight(vec3 p, vec3 n) {
  // Rooms are lit from the ceiling at any hour
  if (p.x > 46.0 && p.x < 66.0 && p.z > -126.0 && p.z < -94.0) return vec3(1.0, 0.93, 0.84) * (0.55 + 0.45 * n.y + 0.12 * n.x);
  if (p.x > 30.0 && p.x < 54.0 && p.z > -305.0 && p.z < -285.0) return vec3(0.88, 0.95, 1.0) * (0.45 + 0.5 * n.y + 0.1 * n.z);
  if (uNight < 0.02) return vec3(0.0);
  float dx = p.x - 160.0 * clamp(floor(p.x / 160.0 + 0.5), -1.0, 1.0);
  float dz = p.z - 200.0 * clamp(floor(p.z / 200.0 + 0.5), -3.0, 0.0);
  float near = 0.0;
  if (abs(dx) < 34.0 && p.z < 30.0 && p.z > -630.0) near += lampAt(vec3((dx < 0.0 ? -7.9 : 7.9) - dx, 8.0 - p.y, LAMP_GAP * floor(p.z / LAMP_GAP + 0.5) - p.z), n);
  if (abs(dz) < 34.0 && abs(p.x) < 190.0) near += lampAt(vec3(LAMP_GAP * floor(p.x / LAMP_GAP + 0.5) - p.x, 8.0 - p.y, (dz < 0.0 ? -7.9 : 7.9) - dz), n);
  vec3 light = vec3(1.0, 0.72, 0.42) * near * uNight * 1.15;
  vec2 q = p.xz - uCar.xy; float c = cos(uCar.z), s = sin(uCar.z);
  q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
  float ahead = -q.y - 1.9;
  if (ahead > 0.0 && ahead < 70.0) {
    float w = 0.5 + ahead * 0.2, beam = 0.0;
    beam += exp(-pow((q.x - 0.7) / w, 2.0)) + exp(-pow((q.x + 0.7) / w, 2.0));
    beam *= smoothstep(0.0, 3.0, ahead) * exp(-ahead * 0.045) * exp(-max(p.y - 0.5 - ahead * 0.05, 0.0) * 1.4);
    light += vec3(1.0, 0.95, 0.86) * beam * uCar.w * 1.5 * uNight;
  }
  if (uFilm.w > 0.0) { vec3 to = uFilm.xyz - p; float d2 = dot(to, to); light += vec3(1.0, 0.88, 0.72) * uFilm.w * uNight * max(dot(n, to), 0.0) / sqrt(d2) / (0.6 + d2); }
  return light;
}
`,gb=`
#if NUM_DIR_LIGHT_SHADOWS > 0
uniform highp sampler2DShadow tCity;
uniform mat4 uCity;
uniform vec2 uCityOn;
float cityShadow(float close, vec3 at, vec3 n) {
  vec2 e = abs(at.xy - 0.5) * 2.0;
  float k = max(uCityOn.y, smoothstep(0.74, 0.96, max(e.x, e.y))) * uCityOn.x;
  if (k <= 0.0) return close;
  vec3 c = (uCity * vec4(vW + n * 0.3, 1.0)).xyz;
  if (any(lessThan(c, vec3(0.0))) || any(greaterThan(c, vec3(1.0)))) return mix(close, 1.0, k);
  vec2 t = 0.75 / vec2(textureSize(tCity, 0));
  c.z -= 0.0004;
  float far = texture(tCity, c + vec3(-t.x, -t.y, 0.0)) + texture(tCity, c + vec3(t.x, -t.y, 0.0)) + texture(tCity, c + vec3(-t.x, t.y, 0.0)) + texture(tCity, c + vec3(t.x, t.y, 0.0));
  return mix(close, far * 0.25, k);
}
#endif`,_b=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>`,vb=(e,t)=>(e.wrapS=e.wrapT=ve,e.anisotropy=16,t&&(e.colorSpace=mr),e),yb=Z.lights_fragment_begin.replace(/getShadow\( directionalShadowMap\[ i \][^;]*?vDirectionalShadowCoord\[ i \] \)/,e=>`cityShadow( ${e}, vDirectionalShadowCoord[ i ].xyz, inverseTransformDirection( geometryNormal, viewMatrix ) )`);function bb(e,t,n={}){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,pb,n.uniforms),e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
${mb}
varying vec3 vW;
${n.both??``}
${n.vertexHead??``}`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
${n.vertex??``}`).replace(`#include <project_vertex>`,`#include <project_vertex>
        vec4 wp = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          wp = instanceMatrix * wp;
        #endif
        vW = (modelMatrix * wp).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
${mb}
${hb}
varying vec3 vW;
${n.both??``}
${n.head??``}`).replace(`#include <map_fragment>`,`#include <map_fragment>
${n.albedo??``}`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
${n.surface??``}`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
vec3 N = inverseTransformDirection(normal, viewMatrix);
${n.normal??``}`).replace(`#include <lights_pars_begin>`,`#include <lights_pars_begin>
${gb}`).replace(`#include <lights_fragment_begin>`,yb).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        // Walls and pavement throw warm light back into the shade
        reflectedLight.indirectDiffuse *= warmed(vec3(1.16, 1.0, 0.82));
        ${n.dry?``:`reflectedLight.directDiffuse += diffuseColor.rgb * lampLight(vW, N);`}
        ${n.light??``}`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
${n.end??``}
gl_FragColor.rgb = haze(gl_FragColor.rgb, mix(cameraPosition, vW, ${(n.air??1).toFixed(3)}));`)},e.customProgramCacheKey=()=>t,e}var xb=bb(new lh({roughness:.75}),`built`,{both:`varying vec3 vC; varying vec4 vFx;`,vertexHead:`attribute vec3 aColor; attribute vec4 aFx;`,vertex:`vC = aColor; vFx = aFx;`,albedo:`float worn = texture2D(tNoise, vW.xz * 0.11 + vW.y * vec2(0.07, 0.13)).r; diffuseColor.rgb = vC * (0.86 + 0.28 * worn); if (vFx.y < 0.5 && vFx.x < 0.01) { vec2 flat_ = vec2(vW.x + vW.z, vW.y); float grit = texture2D(tNoise, flat_ * 0.9 + vW.z * 0.31).g, run = texture2D(tNoise, vec2((vW.x + vW.z) * 0.4, vW.y * 0.05)).r; diffuseColor.rgb *= 0.72 + 0.34 * grit + 0.3 * run; }`,surface:`roughnessFactor = vFx.z; metalnessFactor = vFx.w;`,light:`
    if (vFx.y > 0.5) {
      float up = smoothstep(0.0, 1.2, vW.y);
      vec3 room = vec3(1.0, 0.95, 0.88) * (0.66 + 0.26 * N.y + 0.1 * N.x) * (0.55 + 0.45 * up);
      reflectedLight.directDiffuse = diffuseColor.rgb * room;
      reflectedLight.indirectDiffuse *= 0.0;
      reflectedLight.directSpecular *= 0.0;
      reflectedLight.indirectSpecular *= 0.35;
    } else reflectedLight.indirectDiffuse *= 0.62 + 0.38 * smoothstep(0.0, 5.0, vW.y);
    totalEmissiveRadiance += vC * vFx.x;`}),Sb=.14,Cb=e=>e.toFixed(2),wb=e=>`area(p, vec4(${Cb(e.x0)}, ${Cb(e.x1)}, ${Cb(e.z0)}, ${Cb(e.z1)}))`,Tb=`
float stripe(float x, float at, float w) { float aa = fwidth(x) + 0.004; return smoothstep(w + aa, w, abs(x - at)); }
float band(float x, float a, float b) { float aa = fwidth(x) + 0.004; return smoothstep(a - aa, a, x) * smoothstep(b + aa, b, x); }
vec2 toLocal(vec2 p, vec3 car) { p -= car.xy; float c = cos(car.z), s = sin(car.z); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }
float area(vec2 p, vec4 r) { return step(r.x, p.x) * step(p.x, r.y) * step(r.z, p.y) * step(p.y, r.w); }
/** Distances to the nearest avenue and street. */
vec2 grid(vec2 p) { return vec2(p.x - 160.0 * clamp(floor(p.x / 160.0 + 0.5), -1.0, 1.0), p.y - 200.0 * clamp(floor(p.y / 200.0 + 0.5), -3.0, 0.0)); }`,Eb=`
vec3 streaks(vec3 p, vec3 n, float dx, float dz) {
  vec3 v = normalize(p - cameraPosition), r = reflect(v, n), sum = vec3(0.0);
  bool ns = abs(dx) < abs(dz);
  float along = ns ? p.z : p.x, first = floor(along / LAMP_GAP + 0.5), way = sign(ns ? r.z : r.x);
  for (int i = 0; i < 3; i++) for (int s = -1; s < 2; s += 2) {
    float side = float(s) * 7.9 - (ns ? dx : dz), run = (first + way * float(i)) * LAMP_GAP - along;
    vec3 l = normalize(ns ? vec3(side, 8.0, run) : vec3(run, 8.0, side));
    vec2 miss = vec2(length(l.xz) * length(r.xz) > 0.001 ? (l.x * r.z - l.z * r.x) / max(length(r.xz), 0.05) : 0.0, l.y - r.y);
    sum += vec3(1.0, 0.68, 0.36) * exp(-abs(miss.x) * 34.0 - abs(miss.y) * 5.0) / (1.0 + float(i) * 0.4);
  }
  return sum;
}`,e8=class{group=new J;guide={value:new Y(`#3df5b0`)};bay=new ia(0,0,0,0);bayShape=new ia(1.25,3.3,0,0);size=new W(.98,2.3);constructor(e,t){let n=new X(new wm(1200,1200).rotateX(-Math.PI/2),function(e,t){return bb(new lh({roughness:.9}),`road`,{uniforms:{tAsphalt:{value:t},uBay:{value:e.bay},uBayShape:{value:e.bayShape},uGuide:e.guide,uCarSize:{value:e.size}},head:`
      uniform sampler2D tAsphalt; uniform vec4 uBay, uBayShape; uniform vec3 uGuide; uniform vec2 uCarSize;
      ${Tb} ${Eb}
      float rough = 0.9, metal = 0.0, indoor = 0.0, shade = 0.0, puddle = 0.0, school = 0.0; vec2 away;
      // Paint on one street. x runs across it, with the right side of travel positive; g runs along it.
      // c is the distance to the nearest crossing in the direction of travel, m the distance to the crossing for people halfway.
      vec2 paint(float x, float g, float c, float m) {
        float clear = step(15.9, abs(c)) * step(4.4, abs(m));
        float dash = step(fract(g / 12.0), 0.3);
        float white = (stripe(abs(x), 3.62, 0.055) * dash + stripe(abs(x), 7.1, 0.05)) * clear;
        white = max(white, stripe(abs(mod(g - ${Cb(m)}, 7.0) - 3.5), 0.0, 0.05) * step(7.1, abs(x)) * step(abs(x), 9.3) * step(24.0, abs(c)) * step(12.0, abs(m)));
        float bars = step(fract(x / 1.2 + 0.25), 0.5) * step(abs(x), 9.1);
        white = max(white, bars * max(band(abs(c), 11.0, 13.8), band(abs(m), 0.0, 1.6)));
        white = max(white, band(abs(c), 14.9, 15.4) * step(0.3, x * -sign(c)) * step(abs(x), 7.1));
        // Shark teeth where cars give way to people
        float tooth = abs(fract(x / 0.9) - 0.5) * 2.0, reach = (abs(m) - 3.2) / 0.7;
        white = max(white, step(0.0, reach) * step(reach, 1.0 - tooth) * step(0.3, x * -sign(m)) * step(abs(x), 7.1));
        // Double yellow in the middle
        return vec2(white, stripe(abs(x), 0.14, 0.05) * clear);
      }`,albedo:`
      vec2 p = vW.xz; away = grid(p);
      float dx = away.x, dz = away.y;
      float ns = step(abs(dx), 9.7) * step(p.y, 9.7) * step(-609.7, p.y), ew = step(abs(dz), 9.7) * step(abs(p.x), 169.7);
      float dist = length(cameraPosition - vW), detail = exp(-dist * 0.03);
      vec3 n1 = texture2D(tNoise, p * 0.013).rgb, n2 = texture2D(tNoise, p.yx * 0.071 + 0.3).rgb;
      school = ${wb(f.hall)}; float workshop = ${wb(y.hall)};
      indoor = max(school, workshop);
      vec3 a = texture2D(tAsphalt, p * 0.25).rgb;
      a = mix(a, texture2D(tAsphalt, p.yx * 0.087 + 0.4).rgb, 0.35);
      // Bleached by the sun: lighter and warmer than new asphalt
      a = (a * 1.25 + 0.012) * vec3(1.03, 1.0, 0.95) * (0.72 + 0.6 * n1.b);
      // Tar in old cracks, oil in the middle of each lane, tyres on either side of it
      float crack = smoothstep(0.006, 0.002, abs(n1.r - 0.5)) * smoothstep(0.52, 0.66, n1.b);
      a *= 1.0 - 0.28 * crack;
      float acrossRoad = ns > 0.5 ? abs(dx) : abs(dz);
      float lane = min(abs(acrossRoad - 1.85), abs(acrossRoad - 5.35));
      float inStreet = max(ns, ew) * step(ns * ew, 0.5);
      a *= 1.0 - inStreet * (0.24 * exp(-lane * lane * 5.0) * (0.5 + n2.r) - 0.1 * exp(-pow(lane - 0.8, 2.0) * 14.0));
      a *= 1.0 - 0.45 * inStreet * smoothstep(0.8, 0.0, 9.7 - acrossRoad);

      vec2 marks = vec2(0.0);
      if (ns > 0.5 && ew < 0.5) marks = paint(dx, p.y, -dz, -(p.y + 60.0 - 200.0 * floor((p.y + 60.0) / 200.0 + 0.5)));
      if (ew > 0.5 && ns < 0.5) marks = paint(dz, p.x, dx, p.x - 80.0 * sign(p.x));
      float lot = ${wb({...f.lot,x0:9.7,x1:46})};
      float gap = abs(p.y - ${Cb(f.door.z)});
      marks.x = max(marks.x, lot * stripe(abs(mod(p.y - ${Cb(f.door.z)} + 1.5, 3.2) - 1.6), 0.0, 0.05) * step(34.2, p.x) * step(p.x, 39.8) * step(2.4, gap) * step(gap, 23.0));
      marks.x = max(marks.x, lot * step(fract(p.x / 1.1), 0.5) * step(gap, 1.7) * step(34.0, p.x));
      float edge = box(p - vec2(${Cb((ge.lot.x0+ge.lot.x1)/2)}, ${Cb((ge.lot.z0+ge.lot.z1)/2)}), vec2(${Cb((ge.lot.x1-ge.lot.x0)/2-1)}, ${Cb((ge.lot.z1-ge.lot.z0)/2-1)}), 2.0);
      marks.x = max(marks.x, stripe(edge, 0.0, 0.05));
      float worn = smoothstep(0.24, 0.5, a.r * 1.6 + n2.r * 0.45 + n1.g * 0.12);
      diffuseColor.rgb = mix(a, vec3(0.62, 0.62, 0.58) * (0.8 + 0.4 * n2.r), marks.x * worn);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.36, 0.04) * (0.8 + 0.4 * n2.r), marks.y * worn);
      rough = 0.94 - 0.2 * marks.x - 0.1 * n2.r;

      if (indoor < 0.5) {
        // Rain: a dark film everywhere, standing water where the street is low
        float low = smoothstep(0.62, 0.4, n1.b * 0.7 + n2.b * 0.3 - 0.1 * smoothstep(3.0, 0.0, 9.7 - acrossRoad) * inStreet);
        puddle = low * smoothstep(0.3, 0.9, uWet);
        diffuseColor.rgb *= 1.0 - 0.5 * uWet;
        rough = mix(rough, 0.34, uWet);
        rough = mix(rough, 0.035, puddle);
      } else if (school > 0.5) {
        // Large stone tiles, each a slightly different piece
        vec2 slab = floor(p / 1.2), seam = abs(fract(p / 1.2) - 0.5) * 1.2;
        float cloud = texture2D(tNoise, p * 0.16 + hash(slab) * 7.0).b * 0.7 + texture2D(tNoise, p * 0.7 + hash(slab) * 3.0).r * 0.3;
        diffuseColor.rgb = vec3(0.27, 0.255, 0.235) * (0.74 + 0.4 * cloud + 0.08 * hash(slab));
        diffuseColor.rgb *= 1.0 - 0.45 * detail * smoothstep(0.594, 0.598, max(seam.x, seam.y));
        rough = 0.2;
      } else {
        vec3 resin = vec3(0.036, 0.038, 0.042) * (0.7 + 0.6 * n2.b);
        vec3 tape = vec3(0.8, 0.5, 0.03);
        resin = mix(resin, tape, stripe(box(p - vec2(${Cb(y.spot.x)}, ${Cb(y.spot.z)}), vec2(3.6, 1.9), 0.3), 0.0, 0.05));
        resin = mix(resin, tape, step(fract((p.x + p.y) * 1.4), 0.5) * step(abs(p.x - 30.9), 0.35) * step(abs(p.y - ${Cb(y.door.z)}), 3.9));
        diffuseColor.rgb = resin;
        rough = 0.09 + 0.12 * n2.r;
      }
      vec2 car = toLocal(p, uCar.xyz);
      shade = smoothstep(0.5, -0.5, box(car, uCarSize, min(uCarSize.x, 0.5)));`,surface:`roughnessFactor = rough; metalnessFactor = 0.0;`,normal:`
      if (indoor < 0.5) {
        vec2 bump = (texture2D(tNoise, vW.xz * 0.9).rg - 0.5) * 0.16 * exp(-length(cameraPosition - vW) * 0.05) * (1.0 - puddle);
        // Rings of rain in the puddles
        if (uWet > 0.9) {
          vec2 cell = floor(vW.xz * 2.2), q = fract(vW.xz * 2.2) - 0.5;
          float h = hash(cell), age = fract(uTime * 1.6 + h), r = length(q);
          bump += normalize(q + 0.001) * sin((r - age * 0.5) * 60.0) * smoothstep(0.08, 0.0, abs(r - age * 0.5)) * (1.0 - age) * 0.18 * exp(-length(cameraPosition - vW) * 0.08);
        }
        N = normalize(vec3(bump.x, 1.0, bump.y));
        normal = normalize((viewMatrix * vec4(N, 0.0)).xyz);
      }`,light:`
      if (indoor > 0.5) {
        reflectedLight.directDiffuse = diffuseColor.rgb * (school > 0.5 ? vec3(0.95, 0.9, 0.82) : vec3(0.85, 0.92, 1.0) * 1.5);
        reflectedLight.indirectDiffuse = vec3(0.0);
        reflectedLight.directSpecular = vec3(0.0);
        if (school > 0.5) {
          // The polished floor mirrors the lights in the ceiling
          vec3 look = normalize(vW - cameraPosition), up = reflect(look, vec3(0.0, 1.0, 0.0));
          vec2 lamp = vW.xz + up.xz / max(up.y, 0.02) * 4.25;
          float soft = 0.05 + 0.03 * length(lamp - vW.xz), across = abs(mod(lamp.y - ${Cb(f.door.z)}, 5.0) - 2.5), run = abs(mod(lamp.x - ${Cb(f.hall.x0+3.5)} + 2.3, 4.6) - 2.3);
          float lit = smoothstep(0.11 + soft, 0.11 - soft, across) * smoothstep(1.5 + soft, 1.5 - soft, run);
          lit *= step(${Cb(f.hall.x0)}, lamp.x) * step(lamp.x, ${Cb(f.hall.x1-1)}) * step(abs(lamp.y - ${Cb(f.door.z)}), 14.0) * min(1.0, 0.22 / soft);
          reflectedLight.indirectSpecular = (vec3(0.3) + 2.2 * lit) * (0.04 + 0.6 * pow(1.0 - max(dot(N, -look), 0.0), 4.0));
        }
      } else {
        // Light that falls out of the school
        float spill = exp(-max(46.0 - vW.x, 0.0) * 0.16) * smoothstep(22.0, 12.0, abs(vW.z - ${Cb(f.door.z)})) * step(20.0, vW.x) * step(vW.x, 46.0);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.86, 0.66) * spill * (0.1 + 1.3 * uNight);
        if (uNight * uWet > 0.02) reflectedLight.directSpecular += streaks(vW, N, away.x, away.y) * uNight * uWet * (0.35 + 1.1 * puddle);
        reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.0, 0.05, 0.03) * exp(-length(vec2(car.x * 0.9, car.y - 2.6)) * 1.5) * uCar.w * uNight * 0.75;
      }
      if (indoor < 0.5) { reflectedLight.indirectDiffuse *= 1.3 * warmed(vec3(1.06, 1.0, 0.88)); reflectedLight.indirectSpecular *= mix(warmed(vec3(1.1, 1.0, 0.86)), vec3(1.0), uWet); }
      float dim = 1.0 - 0.88 * shade;
      reflectedLight.directDiffuse *= dim; reflectedLight.indirectDiffuse *= dim; reflectedLight.indirectSpecular *= dim; reflectedLight.directSpecular *= dim;
      // Neon under the car
      float under = exp(-max(box(car, uCarSize * vec2(1.0, 0.92), 0.4), 0.0) * 2.3);
      totalEmissiveRadiance += uGlow.rgb * uGlow.w * under * (0.35 + 0.65 * smoothstep(-0.5, 0.0, box(car, uCarSize, 0.4))) * (0.35 + diffuseColor.rgb * 4.0) * 1.5;
      // The space to stop in lights up
      if (uBay.w > 0.001) {
        float d = box(toLocal(vW.xz, uBay.xyz), uBayShape.xy, 0.2), aa = fwidth(d) + 0.01;
        vec2 l = toLocal(vW.xz, uBay.xyz);
        float inner = smoothstep(0.0, -0.1, d), rim = smoothstep(0.1 + aa, 0.1, abs(d + 0.1)), hatch = (l.x + l.y) * 0.72, soft = fwidth(hatch) + 0.01;
        float stripes = smoothstep(0.25 + soft, 0.25 - soft, abs(fract(hatch) - 0.5)) * (1.0 - uBayShape.z), mark = max(rim, inner * (0.16 + 0.34 * stripes + 0.3 * uBayShape.z)) * uBay.w;
        // Paint covers the asphalt, so that it shows in bright sun as well
        reflectedLight.directDiffuse *= 1.0 - 0.8 * mark; reflectedLight.indirectDiffuse *= 1.0 - 0.8 * mark;
        totalEmissiveRadiance += uGuide * mark * (0.5 + 0.08 * sin(uTime * 3.0)) * (1.0 - shade * 0.8);
      }`})}(this,e));n.position.z=te/2,n.receiveShadow=!0,this.group.add(n,function(e){let t=new J,n=n=>{let r=new X(new xm(n,{depth:Sb,bevelEnabled:!1,curveSegments:8}).rotateX(Math.PI/2).translate(0,Sb,0),e);r.receiveShadow=!0,t.add(r)},{lot:r,hall:i}=f,{apron:a,hall:o}=y,s={0:[[0,r.z1],[r.x1,r.z1],[r.x1,i.z1+.3],[i.x1+.3,i.z1+.3],[i.x1+.3,i.z0-.3],[r.x1,i.z0-.3],[r.x1,r.z0],[0,r.z0]],1:[[0,a.z1],[a.x1,a.z1],[a.x1,o.z1+.4],[o.x1+.4,o.z1+.4],[o.x1+.4,o.z0-.4],[a.x1,o.z0-.4],[a.x1,a.z0],[0,a.z0]]},{gate:c,lot:l}=ge,u={0:[[0,c.z0],[l.x1,c.z0],[l.x1,l.z0],[l.x0,l.z0],[l.x0,l.z1],[l.x1,l.z1],[l.x1,c.z1],[0,c.z1]]};for(let e of[0,1])for(let t of[0,1,2]){let r=(e-1)*160+_,i=e*160-_,a=-200*t-_,o=-200*(t+1)+_,c=new _p;if(c.moveTo(r+5,o),c.lineTo(i-5,o),c.absarc(i-5,o+5,5,-Math.PI/2,0,!1),e===0)for(let[e,n]of u[t]??[])c.lineTo(e||i,n);if(c.lineTo(i,a-5),c.absarc(i-5,a-5,5,0,Math.PI/2,!1),c.lineTo(r+5,a),c.absarc(r+5,a-5,5,Math.PI/2,Math.PI,!1),e===1)for(let[e,n]of s[t]??[])c.lineTo(e||r,n);c.lineTo(r,o+5),c.absarc(r+5,o+5,5,Math.PI,Math.PI*1.5,!1),n(c)}let d=(e,t)=>{let[n,r,i]=[160+e,te-e,e];return t.moveTo(-n,r),t.lineTo(n,r),t.lineTo(n,i),t.lineTo(-n,i),t.closePath(),t},p=d(260,new _p);return p.holes.push(d(_,new gp)),n(p),t}(((e,t)=>bb(new lh({roughness:.85}),`pavement`,{uniforms:{tConcrete:{value:t},uBay:{value:e.bay},uBayShape:{value:e.bayShape},uGuide:e.guide},head:`uniform sampler2D tConcrete; uniform vec4 uBay, uBayShape; uniform vec3 uGuide; ${Tb} ${Eb} float rough = 0.85, puddle = 0.0, marked = 0.0; vec2 away;`,albedo:`
    vec2 p = vW.xz; away = grid(p);
    vec3 n1 = texture2D(tNoise, p * 0.017).rgb, n2 = texture2D(tNoise, p * 0.09).rgb;
    vec3 slab = texture2D(tConcrete, p / 1.8).rgb * (0.68 + 0.4 * n1.b + 0.2 * n2.r) * vec3(1.02, 1.0, 0.96);
    // Every slab was poured on its own day; some have been replaced, all have gum on them
    slab *= 0.9 + 0.2 * hash(floor(p / 1.8) + 3.0);
    slab *= 1.0 - 0.35 * smoothstep(0.7, 0.8, texture2D(tNoise, p * 0.31).g) * step(0.5, n2.b);
    vec2 q = abs(away) - 9.7;
    float kerb = (q.x > -0.02 && q.y > -0.02) ? min(q.x, q.y) : max(q.x, q.y);
    if (q.x > 0.0 && q.y > 0.0 && max(q.x, q.y) < 5.0) kerb = 5.0 - length(5.0 - q);
    float isKerb = max(smoothstep(0.2, 0.17, kerb), 1.0 - smoothstep(0.4, 0.6, N0.y));
    vec3 stone = vec3(0.33, 0.32, 0.3) * (0.7 + 0.5 * n2.r);
    // Red curbs near the crossings: no stopping
    float run = max(abs(away.x), abs(away.y));
    stone = mix(stone, vec3(0.42, 0.035, 0.025) * (0.6 + 0.7 * n2.g), smoothstep(0.3, 0.46, n2.r + 0.18) * band(run, 16.0, 25.0));
    // The curb beside the space to stop in lights up with it
    if (uBay.w > 0.001) {
      vec2 l = abs(toLocal(p, uBay.xyz)) - uBayShape.xy;
      marked = isKerb * step(l.x, 1.1) * step(l.y, 0.0) * uBay.w;
    }
    diffuseColor.rgb = mix(slab, stone, isKerb) * (1.0 - 0.8 * marked);
    puddle = smoothstep(0.55, 0.38, n1.b) * smoothstep(0.5, 1.0, uWet) * step(0.5, N0.y);
    diffuseColor.rgb *= 1.0 - 0.45 * uWet;
    rough = mix(mix(0.86, 0.45, uWet), 0.05, puddle);`,surface:`roughnessFactor = rough;`,light:`totalEmissiveRadiance += uGuide * marked * 0.45; if (uNight * uWet > 0.02) reflectedLight.directSpecular += streaks(vW, N, away.x, away.y) * uNight * uWet * (0.2 + puddle);`,both:`varying vec3 N0;`,vertex:`N0 = normal;`}))(this,t)))}},t8=class{ground;group=new J;pin;constructor(e){this.ground=e;let t=new X(new gf(2,1,2).translate(0,.5,0),new sh({transparent:!0,depthWrite:!1,side:2,blending:2,uniforms:{...pb,uGuide:e.guide,uBay:{value:e.bay},uBayShape:{value:e.bayShape}},vertexShader:`
        uniform vec4 uBay, uBayShape; varying float vUp; varying float vSide;
        void main() {
          vUp = position.y; vSide = 1.0 - abs(normal.y);
          vec2 l = position.xz * uBayShape.xy; float c = cos(uBay.z), s = sin(uBay.z);
          gl_Position = projectionMatrix * viewMatrix * vec4(uBay.x + c * l.x + s * l.y, 0.02 + position.y * 0.95, uBay.y - s * l.x + c * l.y, 1.0);
        }`,fragmentShader:`
        ${mb} uniform vec3 uGuide; uniform vec4 uBay; varying float vUp; varying float vSide;
        void main() {
          if (vSide < 0.5) discard;
          gl_FragColor = vec4(uGuide * pow(1.0 - vUp, 1.8) * 0.3 * uBay.w, 1.0);
          ${_b}
        }`}));t.frustumCulled=!1,t.renderOrder=2;let n=document.createElement(`canvas`),r=n.getContext(`2d`);n.width=128,n.height=160,r.fillStyle=`#04130d`,r.beginPath(),r.arc(64,64,60,Math.PI*.8,Math.PI*.2),r.lineTo(64,158),r.closePath(),r.fill(),r.fillStyle=`#3df5b0`,r.beginPath(),r.arc(64,64,52,Math.PI*.8,Math.PI*.2),r.lineTo(64,146),r.closePath(),r.fill(),r.fillStyle=`#04130d`,r.font=`800 82px system-ui, sans-serif`,r.textAlign=`center`,r.fillText(`P`,64,92);let i=new ff(n);i.colorSpace=mr,this.pin=new ml(new el({map:i,transparent:!0,depthTest:!1,depthWrite:!1,fog:!1,toneMapped:!1})),this.pin.center.set(.5,0),this.pin.renderOrder=5,this.group.add(t,this.pin),this.group.visible=!1}update(e,t,n){let{bay:r}=this.ground,i=Math.hypot(t.x-r.x,t.y,t.z-r.y),a=Math.max(.9,i*.05);this.group.visible=e&&r.w>.01,this.pin.position.set(r.x,1.9+Math.sin(n*3)*.12,r.y),this.pin.scale.set(a,a*1.25,1),this.pin.material.opacity=r.w*Math.min(1,Math.max(0,(i-7)/5))}},n8=class e{static POINTS=110;mesh;strength={value:0};position;constructor(t){let n=e.POINTS,r=new gc;this.position=new Es(new Float32Array(n*6),3);let i=new Float32Array(n*4),a=[];for(let e=0;e<n;e++)if(i.set([-1,e/(n-1),1,e/(n-1)],e*4),e<n-1){let t=e*2;a.push(t,t+1,t+2,t+1,t+3,t+2)}r.setAttribute(`position`,this.position),r.setAttribute(`uv`,new Es(i,2)),r.setAttribute(`aRun`,new Es(new Float32Array(n*2),1)),r.setIndex(a),this.mesh=new X(r,new sh({transparent:!0,depthWrite:!1,side:2,blending:2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,uniforms:{...pb,uGuide:t,uStrength:this.strength},vertexShader:`
        attribute float aRun; varying vec2 vUv; varying float vRun;
        void main() { vUv = uv; vRun = aRun; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`
        ${mb} uniform vec3 uGuide; uniform float uStrength; varying vec2 vUv; varying float vRun;
        void main() {
          float e = abs(vUv.x);
          float core = smoothstep(0.42, 0.3, e), halo = pow(1.0 - e, 2.0) * 0.4;
          float chevron = smoothstep(0.32, 0.5, abs(fract((vRun + e * 0.55) / 2.4 - uTime * 0.8) - 0.5) + 0.12);
          float fade = smoothstep(0.0, 0.05, vUv.y) * smoothstep(1.0, 0.55, vUv.y);
          gl_FragColor = vec4(uGuide * (core * mix(0.35, 1.5, chevron) + halo) * fade * uStrength, 1.0);
          ${_b}
        }`})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2}update(t,n,r=1,i=.42){if(t.length<2)return;let a=e.POINTS,o=this.position.array,s=this.mesh.geometry.getAttribute(`aRun`),c=e=>{let n=Math.min(t.length-1,Math.max(0,e)),r=Math.floor(n),i=Math.min(t.length-1,r+1),a=n-r;return[t[r][0]+(t[i][0]-t[r][0])*a,t[r][1]+(t[i][1]-t[r][1])*a]},l=0,u=-1;for(let e=0;e<a;e++){let t=n+e*r,[a,d]=c(t),[f,p]=c(t+.5),m=Math.hypot(f-a,p-d);m>1e-4&&(l=(f-a)/m,u=(p-d)/m),o.set([a+u*i,.03,d-l*i,a-u*i,.03,d+l*i],e*6),s.setX(e*2,t),s.setX(e*2+1,t)}this.position.needsUpdate=!0,s.needsUpdate=!0}};function r8(e){return()=>((e=e*16807%0x7fffffff)-1)/0x7ffffffe}var i8=(e,t)=>e[Math.floor(t()*e.length)%e.length],a8=new G(0,1,0),o8=(e,t,n,r=0,i=1,a=i,o=i)=>new q().compose(new G(e,t,n),new mi().setFromAxisAngle(a8,r),new G(i,a,o));function s8(e,t,n){let r=new ld(e,t,n.length);return n.forEach((e,t)=>r.setMatrixAt(t,e)),r.computeBoundingSphere(),r}var c8={rough:.4,metal:.8},l8=class{parts=[];matrix=new q;indoors=0;at(e,t,n,r=0){return this.matrix.copy(o8(e,t,n,r)),this}home(){return this.matrix.identity(),this}add(e,t,n=0){let r=typeof n==`number`?{glow:n}:n,i=e.index?e.toNonIndexed():e,a=i.getAttribute(`position`).count,o=new Y(t),s=new Float32Array(a*3),c=new Float32Array(a*4);for(let e=0;e<a;e++)s.set([o.r,o.g,o.b],e*3),c.set([r.glow??0,this.indoors,r.rough??.75,r.metal??0],e*4);i.deleteAttribute(`uv`),i.setAttribute(`aColor`,new Es(s,3)),i.setAttribute(`aFx`,new Es(c,4)),i.applyMatrix4(this.matrix),this.parts.push(i)}box(e,t,n,r,i,a,o,s=0){this.add(new gf(t-e,r-n,a-i).translate((e+t)/2,(n+r)/2,(i+a)/2),o,s)}rod(e,t,n,r,i,a,o=c8,s=8,c=r){this.add(new vf(c,r,i,s).translate(e,t+i/2,n),a,o)}beam(e,t,n,r,i=c8,a=6){let o=new G(...e),s=new G(...t).sub(o),c=s.length(),l=new q().compose(o.addScaledVector(s,.5),new mi().setFromUnitVectors(a8,s.normalize()),new G(1,1,1));this.add(new vf(n,n,c,a).applyMatrix4(l),r,i)}get empty(){return!this.parts.length}mesh(e=xb){let t=new X(c3(this.parts),e);return t.castShadow=t.receiveShadow=!0,t}},u8=class{cells=new Map;at(e,t,n=0,r=Sb){let i=`${Math.floor((e+40)/80)}|${Math.floor(t/100)}`,a=this.cells.get(i);return a||this.cells.set(i,a=new l8),a.at(e,r,t,n)}group(){let e=new J;for(let t of this.cells.values())t.empty||e.add(t.mesh());return e}};function d8(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`));let i=new ff(r);return i.colorSpace=mr,i.anisotropy=8,i}var f8=`"Overpass Variable", Overpass, sans-serif`;function p8(e,t,n){let r=[``];for(let i of t.split(` `)){let t=r[r.length-1]?`${r[r.length-1]} ${i}`:i;e.measureText(t).width>n&&r[r.length-1]?r.push(i):r[r.length-1]=t}return r}function m8(e,t,n,r,i,a,o=800){do e.font=`${o} ${a}px ${f8}`;while(e.measureText(t).width>i&&(a-=2)>10);return e.fillText(t,n,r),a}var h8=(e,t)=>bb(new lh({map:e,roughness:.55}),`printed${t}`,{light:`totalEmissiveRadiance += diffuseColor.rgb * ${t.toFixed(2)} * uNight;`}),g8=.05;async function _8(e){let t=new Int16Array(await(await fetch(`${e}models/downtown.bin`)).arrayBuffer()),n=1;return Array.from({length:t[0]},()=>{let e=t[n]===1,r=t[n+1],i=t[n+2]*9,a=[];n+=3;let o=0,s=0,c=0;for(let e=0;e<r;e++,n+=7){let[e,i,l,u,d,f]=Array.from(t.subarray(n,n+6),e=>e*g8),p=t[n+6];a.push({ax:e,az:i,bx:l,bz:u,y0:d,y1:f,front:p===1,cut:p===2}),o=Math.max(o,f),s+=(e+l)/2/r,c+=(i+u)/2/r}let l=Array.from(t.subarray(n,n+i),e=>e*g8);return n+=i,{near:e,height:o,x:s,z:c,walls:a,roof:l}})}function v8(e,t=e=>e){return new gc().setAttribute(`position`,new nc(e.map((e,n)=>n%3==1?t(e):e),3))}function y8(e,t,n,r,i,a,o,s,c,l){let u=[[t-r,n+i],[t+r,n+i],[t+r,n-i],[t-r,n-i]],[d,f]=rx(s);u.forEach((t,n)=>{let p=u[(n+1)%4];e.quad(t[0],t[1],p[0],p[1],a,o,(n%2?i:r)*2/d,(o-a)/T8/f,s,c,l)})}function b8(e,t,n,r){let i=new l8,a=`#d9d2c4`;i.add(new vf(r+1.6,r+1.6,4,28).translate(e,t+2,n),a),i.add(new vf(r-1,r,13,28,1,!0).translate(e,t+9,n),`#cfe4ee`,{rough:.12,metal:.5,glow:.16});for(let o=0;o<14;o++){let s=o/14*Math.PI*2;i.beam([e+Math.sin(s)*(r+.1),t+3,n+Math.cos(s)*(r+.1)],[e+Math.sin(s)*(r-.9),t+17,n+Math.cos(s)*(r-.9)],.5,a)}return i.mesh(x8)}var x8=bb(new lh({roughness:.8}),`far-built`,{air:.42,dry:!0,both:`varying vec3 vC; varying vec4 vFx;`,vertexHead:`attribute vec3 aColor; attribute vec4 aFx;`,vertex:`vC = aColor; vFx = aFx;`,albedo:`diffuseColor.rgb = vC;`,surface:`roughnessFactor = vFx.z; metalnessFactor = vFx.w;`,light:`totalEmissiveRadiance += vC * vFx.x * (0.2 + 2.0 * uNight);`}),S8=[`Full Stop`,`Mirror Checker`,`Smooth Braker`,`Parallel Parker`,`Shoulder Check`,`Seat Belt`,`Zipper Merger`,`Three-Point Turner`,`Both Hands`,`First Try`,`Patient Yielder`,`Your Name Here`],$={wide:0,pair:1,long:2,arch:3,loft:4,slim:5,spanish:6,deco:7,blank:8,blankBrick:9,glass:10,ribbon:11,grid:12,fins:13,office:14,slab:15,cafe:16,clothes:17,market:18,diner:19,lobby:20,shutter:21,garage:22,closed:23},C8=36,w8=6,T8=3.3,E8=4.2,ex=e=>e>=$.glass&&e<=$.slab,tx=e=>e===$.arch||e===$.loft||e===$.slim||e===$.blankBrick,nx={[$.spanish]:[4,1,2,1],[$.deco]:[4,1,2,1],[$.pair]:[3,1,2,1],[$.long]:[3,1,2,1],[$.slim]:[3,1,2,1],[$.blank]:[9,3,2,3],[$.blankBrick]:[9,3,2,3],[$.glass]:[24,10,16,10],[$.ribbon]:[21,8,14,8],[$.grid]:[24,6,6,6],[$.fins]:[32,12,16,12],[$.office]:[36,12,12,12],[$.slab]:[32,12,8,12]},rx=e=>nx[e]??[3,1,1,1],ix=Array.from({length:24},(e,t)=>{let n=rx(t);return`vec2(${n[2]}.0, ${n[3]}.0)`}).join(`, `),ax={premultiplyAlpha:`none`,colorSpaceConversion:`none`};async function ox(e){let t=new Blob([await(await fetch(e)).arrayBuffer()],{type:`image/webp`});return createImageBitmap(t,ax)}function sx(e,t,n){let r=new sa(e,t,t,C8);return r.wrapS=r.wrapT=ve,r.minFilter=Te,r.magFilter=Ce,r.generateMipmaps=!0,r.anisotropy=8,n&&(r.colorSpace=mr),r.needsUpdate=!0,r}async function cx(e,t){let n=await ox(e),r=n.width/w8,i=r*r*4,a=new Uint8Array(i*C8),o=document.createElement(`canvas`).getContext(`webgl2`),s=o.createTexture(),c=o.createFramebuffer();o.bindTexture(o.TEXTURE_2D,s),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.texImage2D(o.TEXTURE_2D,0,o.RGBA8,o.RGBA,o.UNSIGNED_BYTE,n),o.bindFramebuffer(o.FRAMEBUFFER,c),o.framebufferTexture2D(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,s,0);for(let e=0;e<C8;e++)o.readPixels(e%w8*r,Math.floor(e/w8)*r,r,r,o.RGBA,o.UNSIGNED_BYTE,a.subarray(e*i,(e+1)*i));return o.getExtension(`WEBGL_lose_context`)?.loseContext(),n.close(),{value:sx(a,r,t)}}async function lx(e,[t,n],r,i){let a=r.getContext(),{state:o,properties:s}=r,c=[],l=[`color`,`shape`].map(t=>ox(`${e}textures/facade-${t}.webp`));for(let[e,t]of l.entries()){let n=await t,l=n.width/w8,u=sx(null,l,e===0);if(!await i())return;u.source.dataReady=!1,r.initTexture(u);let{__webglTexture:d}=s.get(u),f=()=>o.bindTexture(a.TEXTURE_2D_ARRAY,d);for(let e=0;e<C8;e++){let t=await createImageBitmap(n,e%w8*l,Math.floor(e/w8)*l,l,l,ax);if(!await i())return;f(),o.pixelStorei(a.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(a.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(a.UNPACK_COLORSPACE_CONVERSION_WEBGL,a.NONE),a.texSubImage3D(a.TEXTURE_2D_ARRAY,0,0,0,e,l,l,1,a.RGBA,a.UNSIGNED_BYTE,t),t.close()}if(!await i())return;f(),a.generateMipmap(a.TEXTURE_2D_ARRAY),o.unbindTexture(),n.close(),c.push(u)}await i()&&[t,n].forEach((e,t)=>{let n=e.value;e.value=c[t],n.dispose()})}async function ux(e){let t=new Int16Array(await(await fetch(e)).arrayBuffer()),n=8;return Array.from({length:8},(e,r)=>{let i=t[r],a=new Float32Array(i*3),o=rx(r)[0]*1e3,s=r<6?3e3:3300;for(let e=0;e<i;e++)a[e*3]=t[n+e*3]/o,a[e*3+1]=t[n+e*3+1]/s,a[e*3+2]=t[n+e*3+2]/1e3;n+=i*3;let c=new gc;return c.setAttribute(`position`,new Es(a,3)),c.computeVertexNormals(),c})}var dx=async e=>Promise.all([cx(`${e}textures/facade-color-small.webp`,!0),cx(`${e}textures/facade-shape-small.webp`,!1),ux(`${e}models/relief.bin`)]),fx=100,px=.25,mx=.97,hx=.31;function gx([e,t],n=1,r=!1){return bb(new lh,`facade${n}${r}`,{air:n,uniforms:{tColor:e,tShape:t},both:`varying vec3 vT; varying vec4 vF; varying vec3 vNw; varying float vSide;`,vertexHead:`attribute vec3 aTint; attribute vec4 aFace;`,vertex:r?`vT = aTint; vF = vec4(aFace.xy + position.xy, aFace.zw); vNw = normalize(mat3(instanceMatrix) * vec3(0.0, 0.0, 1.0)); vSide = normal.z;float flatter = smoothstep(${(fx*.4).toFixed(1)}, ${fx.toFixed(1)}, distance(cameraPosition, instanceMatrix[3].xyz)); transformed.z = mix(position.z, ${(-.23).toFixed(2)} + (position.z + 0.35) * 0.04, flatter);`:`vT = aTint; vF = aFace; vNw = normal; vSide = 1.0;`,head:`
      uniform highp sampler2DArray tColor, tShape;
      const vec2 CELLS[24] = vec2[24](${ix});
      vec4 facade; vec4 relief; vec3 fn, right, eyeW, behind; float pane, photo, front, cloth, own, spot;
      /** What a window sees: the other side of the street, and the sky above its roofs. */
      vec3 mirrored(vec3 r) {
        vec3 sky = mix(uHorizon, uMid, smoothstep(0.0, 0.3, r.y)); sky = mix(sky, uZenith, smoothstep(0.25, 0.9, r.y));
        sky += (uSun * 0.3 * uSunPower - 0.1) * smoothstep(0.5, 0.72, texture2D(tNoise, r.xz / (r.y + 0.35) * 0.08).b) * smoothstep(0.05, 0.3, r.y) * (0.3 + 0.7 * uClouds) * (1.0 - 0.8 * uNight);
        float go = 27.0 / max(dot(r, fn), 0.02);
        vec3 hit = vW + r * go;
        float along = dot(hit, right), plot = floor(along / 17.0), high = 9.0 + 34.0 * hash(vec2(plot, 3.0)), k = 1.0 - smoothstep(60.0, 260.0, go);
        if (hit.y > high) return sky;
        if (hit.y < 0.0) return uGround * (0.16 + 0.05 * uSunPower);
        bool low = hit.y < 4.2;
        float other = low ? 16.0 + floor(hash(vec2(plot, 8.0)) * 4.0) : floor(hash(vec2(plot, 5.0)) * 8.0);
        vec4 c = textureLod(tColor, vec3(low ? vec2(along / 5.0, -hit.y / 4.2) : vec2(along / 3.0, -(hit.y - 4.2) / 3.3), other), 2.5 + go * 0.02);
        vec3 light = uSun * uSunPower * 0.3 * max(-dot(fn, uSunDir), 0.0) * step(0.0, uSunDir.y) + uMid * 0.34 + uGround * 0.2;
        vec3 paint = mix(vec3(0.75, 0.68, 0.58), vec3(0.42, 0.26, 0.2), step(0.5, hash(vec2(plot, 6.0))));
        vec3 wall = mix(c.rgb * paint * light, sky * 0.16, c.a) + c.a * uNight * vec3(0.5, 0.33, 0.16) * step(0.5, hash(floor(hit.y / 3.3) + vec2(floor(along / 3.0), 2.0)));
        return mix(uFog * 0.7, wall, k);
      }`,albedo:`
      vec2 fuv = vec2(vF.x, -vF.y), gx = dFdx(fuv), gy = dFdy(fuv);
      float layer = floor(vF.z + 0.5), id = floor(vF.w + 0.5), turned = 0.0;
      if (layer > 7.5 && layer < 9.5) {
        // Side walls repeat the same three floors, so every stretch starts on another one and may be the other way round
        float stretch = floor(vF.x) + id * 3.0;
        turned = step(0.5, hash(vec2(stretch, 2.0)));
        fuv = vec2(mix(fuv.x, -fuv.x, turned), fuv.y + floor(hash(vec2(stretch, 9.0)) * 3.0) / 3.0);
      }
      relief = texture(tShape, vec3(fuv, layer));
      relief.r = mix(relief.r, 1.0 - relief.r, turned);
      facade = texture(tColor, vec3(fuv, layer));
      pane = smoothstep(0.75, 1.0, facade.a);
      photo = step(9.5, layer) * step(layer, 15.5); front = step(15.5, layer);
      if (vSide < 0.6) pane = 0.0;
      fn = normalize(vNw); right = vec3(fn.z, 0.0, -fn.x); eyeW = normalize(vW - cameraPosition);
      own = hash(floor(vF.xy * (photo > 0.5 ? CELLS[int(layer)] : vec2(1.0))) + floor(vF.w * 100.0 + 0.5) * 0.071);
      spot = 1.0;
      behind = vec3(0.0); cloth = 0.0;
      if (pane > 0.01 && photo < 0.5) {
        // A photo of a room, pushed back as deep as the room is. No two windows have the same one.
        vec2 at = fract(vF.xy), size = front > 0.5 ? vec2(5.0, 4.2) : vec2(3.0, 3.3);
        float which = front > 0.5 ? floor(fract(vF.z + 0.01) / 0.03) : 8.0 + floor(own * 3.99);
        vec3 into = vec3(dot(eyeW, right) / size.x, eyeW.y / size.y, max(-dot(eyeW, fn), 0.08) / size.x);
        // Seen from far to the side a photo would smear, so the look into the room never gets steeper than this
        into.xy = clamp(into.xy, -0.9 * into.z, 0.9 * into.z);
        vec2 wallAt = (step(vec2(0.0), into.xy) - at) / (into.xy + vec2(1e-5));
        float t = min(min(wallAt.x, wallAt.y), 0.75 / into.z);
        vec2 p = vec2(0.5, 0.4) + (at + into.xy * t - vec2(0.5, 0.4)) * 1.5 / (1.5 + t * into.z);
        if (fract(own * 31.0) > 0.5 && front < 0.5) p.x = 1.0 - p.x;
        behind = textureGrad(tColor, vec3(p.x, 1.0 - p.y, 24.0 + which), gx * 0.8, gy * 0.8).rgb;
        if (front < 0.5) {
          // Blinds stop at any height, curtains are drawn to the side
          float how = fract(own * 57.0), edge = fract(own * 13.0), side = abs(fract(at.x * CELLS[int(layer)].x) - 0.5) * 2.0;
          bool curtain = layer == 1.0 || layer == 5.0 || layer == 6.0;
          cloth = curtain ? (how < 0.3 ? 1.0 : how < 0.8 ? step(0.1 + edge * 0.35, side) : 0.0) : (how < 0.22 ? 1.0 : how < 0.72 ? step(0.25 + edge * 0.45, at.y) : 0.0);
          spot = 0.4 + 0.6 * fract(own * 7.0);
        }
      }
      vec3 wall = facade.rgb * mix(vec3(1.0), vT * 1.3, smoothstep(0.25, 0.5, relief.a));
      // The concrete skeleton of brick side walls is as dirty as the bricks
      if (layer == 9.0) wall *= mix(0.5, 1.0, smoothstep(0.25, 0.5, relief.a));
      // Window frames have a color of their own in every building
      float paint = hash(vec2(id, 7.0)), frame = smoothstep(0.6, 0.95, relief.a);
      wall *= mix(vec3(1.0), paint < 0.4 ? vec3(1.15, 1.08, 0.95) : paint < 0.75 ? vec3(0.13, 0.12, 0.11) : paint < 0.88 ? vec3(0.17, 0.24, 0.2) : vec3(0.3, 0.13, 0.09), frame);
      // Rain, sun and exhaust: large faded patches, streaks from the roof, and soot near the pavement
      float along = dot(vW, right);
      float fade = texture2D(tNoise, vec2(along, vW.y) * 0.021 + id * 0.137).r, streak = texture2D(tNoise, vec2(along * 0.21 + id * 0.37, vW.y * 0.012)).r, grain = texture2D(tNoise, vec2(along, vW.y) * 0.17).g;
      float worn = 0.62 + 0.42 * fade + 0.26 * streak + 0.16 * (grain - 0.5);
      wall *= mix(1.0, worn, 1.0 - 0.6 * photo) * mix(vec3(1.0), vec3(1.05, 0.98, 0.88), smoothstep(0.55, 0.2, streak));
      wall *= 0.62 + 0.38 * smoothstep(-0.2, 1.1, vW.y + (streak - 0.5) * 1.2);
      diffuseColor.rgb = mix(wall, facade.rgb * vec3(1.5, 1.42, 1.28) * cloth * (0.75 + 0.5 * spot) * (1.0 - photo) * (1.0 - front), pane);`,surface:`roughnessFactor = mix(clamp(relief.b + (0.5 - fade) * 0.2, 0.05, 1.0), 0.05, pane); metalnessFactor = (relief.b > 0.4 && relief.b < 0.5 ? 0.35 : 0.0) * (1.0 - pane);`,normal:`
      vec2 bend = (relief.rg * 2.0 - 1.0) * (1.0 - pane);
      // Old glass is never quite flat, and no two panes stand quite the same
      vec2 lean = vec2(hash(floor(vF.xy * CELLS[int(layer)] * vec2(1.0, 2.0)) + id), hash(floor(vF.xy * CELLS[int(layer)] * vec2(1.0, 2.0)) + id + 5.0)) - 0.5;
      bend += pane * ((texture2D(tNoise, vW.xy * 0.05 + vW.z * 0.05 + vF.w).rg - 0.5) * 0.03 + lean * 0.022);
      if (vSide > 0.6) N = normalize(fn * sqrt(max(0.05, 1.0 - dot(bend, bend))) + right * bend.x + vec3(0.0, bend.y, 0.0));
      normal = normalize((viewMatrix * vec4(N, 0.0)).xyz);`,light:`
      reflectedLight.indirectDiffuse *= 0.5 + 0.5 * smoothstep(0.0, 9.0, vW.y);
      if (pane > 0.01) {
        float facing = max(-dot(eyeW, N), 0.0), dark = smoothstep(0.02, 0.5, uNight);
        float shine = (photo > 0.5 ? 0.24 : 0.1) + 0.76 * pow(1.0 - facing, 4.0);
        vec3 lamp = mix(vec3(1.0, 0.62, 0.3), vec3(0.75, 0.86, 1.0), step(0.86, fract(own * 17.0))) * (0.25 + 0.75 * fract(own * 7.0));
        float on = front > 0.5 ? 1.0 : step(0.56, own);
        vec3 inside;
        if (photo > 0.5) inside = facade.rgb * (0.5 + 0.4 * vT) * 0.35 * (1.0 - dark) + (facade.rgb * 0.8 + 0.12) * lamp * 0.85 * on * (0.55 + 0.45 * fract(vF.y * CELLS[int(layer)].y)) * dark;
        // By day a room is far darker than the street. At night it is the other way round.
        else inside = mix(behind * (front > 0.5 ? 0.42 : 0.24 * spot), behind * (front > 0.5 ? vec3(0.72, 0.68, 0.6) : lamp * 1.7 * on + 0.01), dark) * (1.0 - cloth) + cloth * facade.rgb * lamp * on * dark * 1.3;
        reflectedLight.directDiffuse *= 1.0 - pane * 0.35;
        reflectedLight.indirectSpecular *= 1.0 - pane;
        totalEmissiveRadiance += pane * (inside * (1.0 - shine) + mirrored(reflect(eyeW, N)) * shine);
      }`})}var _x=class{p=[];n=[];tint=[];face=[];index=[];quad(e,t,n,r,i,a,o,s,c,l,u,d=0,f=0){let p=Math.hypot(n-e,r-t),m=-(r-t)/p,h=(n-e)/p,g=this.p.length/3;this.p.push(e,i,t,n,i,r,n,a,r,e,a,t);for(let[e,t]of[[d,f],[d+o,f],[d+o,f+s],[d,f+s]])this.n.push(m,0,h),this.tint.push(...l),this.face.push(e,t,c,u);this.index.push(g,g+1,g+2,g,g+2,g+3)}mesh(e){let t=new gc,n=(e,n,r)=>t.setAttribute(e,new Es(new Float32Array(n),r));n(`position`,this.p,3),n(`normal`,this.n,3),n(`aTint`,this.tint,3),n(`aFace`,this.face,4),t.setIndex(this.index);let r=new X(t,e);return r.castShadow=r.receiveShadow=!0,r}get empty(){return!this.p.length}},vx=class{group=new J;bays=Array.from({length:8},()=>[]);meshes=[];last=new G(1e6,0,0);ahead=new W;add(e,t,n,r,i,a,o,s,c){let l=Math.hypot(n-e,r-t),u=-(r-t)/l,d=(n-e)/l,f=new q().makeBasis(new G((n-e)*1.002,0,(r-t)*1.002),new G(0,a,0),new G(u,0,d)).setPosition(e+u*px,i,t+d*px);this.bays[o].push({at:f,x:(e+n)/2,y:i,z:(t+r)/2,nx:u,nz:d,tint:s,face:c})}build([e,t,n]){let r=gx([e,t,n],1,!0);return this.bays.forEach((e,t)=>{let i=Math.min(e.length,900),a=n[t].clone();a.setAttribute(`aTint`,new td(new Float32Array(i*3),3)),a.setAttribute(`aFace`,new td(new Float32Array(i*4),4));let o=new ld(a,r,i);o.frustumCulled=!1,o.receiveShadow=!0,o.count=0,this.meshes.push(o),this.group.add(o)}),this}update(e,t){let n=Math.hypot(t.x,t.z)||1,r=t.x/n,i=t.z/n;this.last.distanceToSquared(e)<100&&this.ahead.x*r+this.ahead.y*i>mx||(this.last.copy(e),this.ahead.set(r,i),this.bays.forEach((t,n)=>{let a=this.meshes[n],o=a.instanceMatrix.count,s=a.geometry.getAttribute(`aTint`),c=a.geometry.getAttribute(`aFace`),l=[];for(let n of t){let t=e.x-n.x,a=e.z-n.z,o=t*t+a*a;o<110**2&&t*n.nx+a*n.nz>-14&&(o<900||-(t*r+a*i)>hx*Math.sqrt(o))&&l.push([o,n])}l.length>o&&l.sort((e,t)=>e[0]-t[0]),a.count=Math.min(o,l.length);for(let e=0;e<a.count;e++){let t=l[e][1];a.setMatrixAt(e,t.at),s.array.set(t.tint,e*3),c.array.set(t.face,e*4)}a.instanceMatrix.needsUpdate=s.needsUpdate=c.needsUpdate=!0}))}},yx=`Tacos El Sol.Echo Records.Sunset Laundry.Palm Hardware.Luna Café.Golden Donuts.Mateo’s Barbers.Pacific Optics.Vista Florist.Rosa’s Bakery.Silver Lake Books.Cali Smoothies.Boulevard Shoes.Angel City Gym.Fig & Olive.Corner Market.Seoul Kitchen.Melrose Vintage.Hana Sushi.Union Pharmacy.Arts District Coffee.Surf & Skate.La Brea Tailor.Noor Grill.Canyon Cycles.Mirage Nails.Westside Pets.Olive Deli.Neon Arcade.Jazz Room.City Phones.Garden Thai`.split(`.`),bx=4,xx=yx.length/bx,Sx=(...e)=>e.map(e=>yx.indexOf(e)),Cx=Sx(`Tacos El Sol`,`Luna Café`,`Rosa’s Bakery`,`Cali Smoothies`,`Fig & Olive`,`Seoul Kitchen`,`Hana Sushi`,`Arts District Coffee`,`Noor Grill`,`Olive Deli`,`Garden Thai`,`Golden Donuts`),wx=Sx(`Echo Records`,`Silver Lake Books`,`Melrose Vintage`,`Vista Florist`,`Mateo’s Barbers`,`Mirage Nails`),Tx=Sx(`La Brea Tailor`,`Boulevard Shoes`,`Surf & Skate`,`Canyon Cycles`,`Westside Pets`,`Sunset Laundry`),Ex=Sx(`City Phones`,`Pacific Optics`,`Union Pharmacy`,`Corner Market`,`Palm Hardware`),e5=[{front:$.cafe,room:0,names:Cx},{front:$.cafe,room:5,names:Cx},{front:$.diner,room:5,names:Cx},{front:$.diner,room:1,names:Sx(`Jazz Room`,`Neon Arcade`)},{front:$.clothes,room:2,names:wx},{front:$.clothes,room:4,names:Tx},{front:$.clothes,room:6,names:Sx(`Angel City Gym`)},{front:$.market,room:3,names:Ex},{front:$.market,room:2,names:wx},{front:$.closed,room:0,names:[...Ex,...Tx]}],t5={lobby:{front:$.lobby,room:7,names:[]},shutter:{front:$.shutter,room:0,names:[]},garage:{front:$.garage,room:0,names:[]}},n5=e=>bb(new lh({map:e,roughness:.95,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),`faded`,{albedo:`float gone = texture2D(tNoise, vec2(vW.x + vW.z, vW.y) * 0.05).r * 0.6 + texture2D(tNoise, vec2(vW.x + vW.z, vW.y) * vec2(0.5, 0.16)).g * 0.55;
    diffuseColor.rgb *= 0.62; diffuseColor.a *= 0.8 * smoothstep(0.68, 0.4, gone);`}),r5=class{p=[];n=[];uv=[];index=[];add(e,t,n,r,i,a,o,s){let c=s%bx/bx,l=1-Math.floor(s/bx)/xx;this.part(e,t,n,r,i,a,o,[c,l-1/xx,c+1/bx,l])}part(e,t,n,r,i,a,o,s){let c=this.p.length/3;for(let[c,l]of[[-1,-1],[1,-1],[1,1],[-1,1]])this.p.push(e+i*c*a/2,t+l*o/2,n-r*c*a/2),this.n.push(r,0,i),this.uv.push(c<0?s[0]:s[2],l<0?s[1]:s[3]);this.index.push(c,c+1,c+2,c,c+2,c+3)}geometry(){let e=new gc;return e.setAttribute(`position`,new Es(new Float32Array(this.p),3)),e.setAttribute(`normal`,new Es(new Float32Array(this.n),3)),e.setAttribute(`uv`,new Es(new Float32Array(this.uv),2)),e.setIndex(this.index),e}};function i5(e,t){let n=[];for(let r=0;r+1<t.length;r++){let[i,a]=t[r],[o,s]=t[r+1];n.push(0,a,i,e,a,i,e,s,o,0,a,i,e,s,o,0,s,o)}for(let r=1;r+1<t.length;r++)for(let[i,a]of[[0,[0,r,r+1]],[e,[0,r+1,r]]])for(let e of a)n.push(i,t[e][1],t[e][0]);let r=new gc;return r.setAttribute(`position`,new Es(new Float32Array(n),3)),r.computeVertexNormals(),r}function a5(){let e=new l8,t=`#2b2724`,n={rough:.7,metal:.25},r=1.75,i=(r,i,a=.014)=>{let o=new G(...r),s=new G(...i).sub(o),c=s.length();e.add(new vf(a,a,c,4,1,!0).applyMatrix4(new q().compose(o.addScaledVector(s,.5),new mi().setFromUnitVectors(new G(0,1,0),s.normalize()),new G(1,1,1))),t,n)};for(let e of[.27,1.3])i([-1.75,0,e],[r,0,e],.035);for(let e=0;e<=9;e++)i([-1.75,0,.27+1.03*e/9],[r,0,.27+1.03*e/9],.012);for(let e=0;e<=6;e++){let t=-1.75+e*r/3;i([t,-.02,0],[t,-.02,1.3],.02),e%3==0&&i([t,-.75,.24],[t,-.03,1.2],.022)}for(let e of[.5,.98]){i([-1.75,e,1.3],[r,e,1.3],.02);for(let t of[-1.75,r])i([t,e,.2],[t,e,1.3],.02)}for(let e=0;e<=26;e++)i([-1.75+e*r/13,0,1.3],[-1.75+e*r/13,.98,1.3],e%13?.009:.024);for(let e of[-1.75,r])for(let t=1;t<6;t++)i([e,0,.27+1.03*t/6],[e,.98,.27+1.03*t/6],.009);for(let e of[.68,1.2])i([-1.2,0,e],[1.05,T8,e],.03),i([-1.2,.85,e],[.75,3.71,e],.014);for(let r=1;r<13;r++){let i=r/13;e.box(-1.2+2.25*i-.1,-1.2+2.25*i+.1,T8*i-.012,T8*i+.012,.68,1.2,t,n)}return e.mesh().geometry}function o5(){let e=new l8,t={rough:.6,metal:.1};e.box(-.3,.3,0,.4,.05,.62,`#b9b4a8`,t);for(let n=0;n<7;n++)e.box(-.26,.26,.05+n*.047,.066+n*.047,.615,.63,`#57544e`,t);for(let n of[-.3,.3])e.box(n-.004,n+.004,.08,.32,.3,.56,`#6d6a62`,t);return e.mesh().geometry}var s5=[`#e2dfd6`,`#cfc3ad`,`#c3c5c4`,`#c9b896`,`#a9acab`,`#e6e1d4`,`#b98d72`,`#b7b3a9`,`#a7b0a2`,`#dcd8cc`,`#cdb98f`,`#9fabb3`,`#8f8c86`,`#c9a08c`],c5=[[.5,.25,.18],[.42,.22,.17],[.34,.22,.17],[.74,.62,.48],[.56,.31,.22],[1.05,1.02,.96],[.5,.45,.41],[.46,.24,.18]],l5=[[.55,.5,.42],[.42,.39,.35],[.62,.57,.5],[.3,.28,.26]],u5=[[1.5,1.42,1.28],[1.2,1.17,1.12],[1.65,1.6,1.5],[1.3,1.12,.94],[1.05,1.12,1.18]],d5=[`#5e231e`,`#1f3a33`,`#26344d`,`#8a6a3c`,`#26262a`,`#8b857a`],f5=[$.wide,$.pair,$.long],p5=[$.arch,$.loft,$.slim];function m5(e){let t=new Map,n=e.flatMap(e=>e.walls.map(t=>({h:e,w:t}))).sort((e,t)=>Number(t.w.front)-Number(e.w.front)||t.w.y1-e.w.y1),r=new Set;for(let{w:e}of n){let n=Math.hypot(e.bx-e.ax,e.bz-e.az),i=(e.bx-e.ax)/n,a=(e.bz-e.az)/n,o=e.ax*a-e.az*i,s=Math.round(Math.atan2(a,i)*60),c=e.ax*i+e.az*a,l=Math.round(o),u=c,d=c+n;for(let n of[l-1,l,l+1])for(let r of t.get(`${s}|${n}`)??[])if(!(Math.abs(r.off-o)>.3||r.from>d-.05||r.to<u+.05||r.w.y0>e.y0+.5||r.w.y1<e.y1-3)&&(r.from-u>d-r.to?d=r.from:u=r.to,d-u<.3))break;if(d-u<.3){r.add(e);continue}let{ax:f,az:p}=e;u>c&&(e.ax=f+i*(u-c),e.az=p+a*(u-c)),d<c+n&&(e.bx=f+i*(d-c),e.bz=p+a*(d-c));let m=`${s}|${l}`;t.set(m,[...t.get(m)??[],{w:e,from:u,to:d,off:o}])}for(let t of e)t.walls=t.walls.filter(e=>!r.has(e))}var h5=new p3().setMeshoptDecoder(db),g5=`examiner.instructor.desk.mechanic.worker.w1.w2.w3.w4.m1.m2.m3.m4.m5.m6.m7.w5.m8.w6.m9.w7.m10.w8.m11.w9.m12.w10.m13.guard.medic`.split(`.`),_5=async(e,t)=>(await h5.loadAsync(`${e}models/people/${t}.glb`)).scene,v5=async e=>(await h5.loadAsync(`${e}models/props.glb`)).scene;async function y5(e,t){let n=0,r=[],i=e=>(r.push(e),e.then(()=>t(++n/r.length)),e),a=(t,n)=>i(new yg().loadAsync(`${e}textures/${t}.webp`).then(e=>vb(e,n))),o=(e,t)=>{let n=e.getObjectByName(t),r=[];return n.updateWorldMatrix(!0,!0),n.traverse(e=>{e.isMesh&&r.push(e)}),r.map(e=>{let t=e.geometry.clone();for(let e of[`position`,`normal`]){let n=t.getAttribute(e),r=new Float32Array(n.count*3);for(let e=0;e<n.count;e++)r.set([n.getX(e),n.getY(e),n.getZ(e)],e*3);t.setAttribute(e,new Es(r,3))}return{geometry:t.applyMatrix4(e.matrixWorld),material:e.material}})},[s,c,l,u,d,f,p,m,h,g,..._]=await Promise.all([a(`noise`,!1),a(`asphalt`,!0),a(`concrete`,!0),a(`frond`,!0),a(`signs`,!0),i(dx(e)),i(_8(e)),i(h5.loadAsync(`${e}models/trees.glb`)),i(h5.loadAsync(`${e}models/traffic.glb`)),i(h5.loadAsync(`${e}models/people/clips.glb`)),...le.map(t=>i(_5(e,t)))]);return pb.tNoise.value=s,{asphalt:c,concrete:l,frond:u,signs:d,facades:f,downtown:p,trees:[`round`,`wide`].map(e=>{let t=o(m.scene,e),n=t.find(e=>e.material.alphaTest>0||e.material.transparent||/leaf/i.test(e.material.name))??t[1],r=t.find(e=>e!==n);return{bark:r.geometry,leaf:n.geometry,barkMap:r.material.map,leafMap:n.material.map}}),traffic:[`mclaren`,`aventador`,`centenario`,`ghost`,`porsche`].map(e=>{let[t]=o(h.scene,e);return{name:e,geometry:t.geometry,far:o(h.scene,`${e}_far`)[0].geometry,map:t.material.map}}),clips:new Map(g.animations.map(e=>[e.name,{clip:e,speed:Number(e.userData.speed??0)}])),people:new Map(_.map((e,t)=>[le[t],e]))}}var b5=`M121 5Q75 5 55 -15Q36 -36 36 -68Q36 -95 45 -124Q54 -153 71 -182Q87 -211 108 -238Q129 -265 152 -286Q175 -308 197 -323Q219 -337 240 -344Q261 -352 282 -352Q303 -352 318 -343Q333 -333 333 -308Q333 -298 328 -283Q324 -268 316 -253Q307 -238 295 -228Q283 -218 270 -218Q265 -218 257 -220Q248 -222 248 -231Q248 -234 250 -238Q251 -242 256 -247Q261 -253 268 -263Q275 -272 279 -282Q284 -292 284 -300Q284 -315 270 -315Q259 -315 246 -308Q233 -302 218 -290Q204 -278 187 -259Q170 -240 153 -218Q136 -195 123 -171Q109 -147 101 -124Q93 -101 93 -82Q93 -64 102 -53Q112 -42 134 -42Q148 -42 166 -50Q183 -57 201 -68Q219 -80 236 -92Q253 -104 267 -114Q281 -124 291 -129Q292 -130 294 -130Q298 -130 299 -124Q301 -117 301 -110Q301 -106 299 -100Q298 -94 292 -86Q277 -67 255 -51Q234 -34 210 -21Q186 -9 163 -2Q140 5 121 5ZM317 6Q309 6 298 1Q286 -3 277 -14Q269 -25 269 -43Q269 -58 276 -81Q282 -103 297 -125Q312 -148 335 -163Q357 -177 387 -177Q398 -177 406 -175Q414 -172 420 -169Q423 -167 426 -165Q429 -163 431 -160L440 -165Q443 -166 447 -168Q451 -169 454 -169Q464 -169 469 -164Q475 -159 475 -153Q475 -151 475 -150Q473 -143 469 -131Q464 -119 459 -104Q454 -90 451 -77Q447 -64 447 -55Q447 -48 449 -43Q452 -39 458 -39Q465 -39 477 -47Q489 -55 501 -66Q508 -72 516 -79Q523 -86 531 -94Q534 -97 538 -97Q543 -97 546 -92Q550 -88 550 -82Q550 -75 545 -70Q535 -61 525 -51Q515 -41 497 -26Q480 -13 463 -3Q446 6 433 6Q416 6 408 -7Q400 -21 400 -36Q400 -47 403 -55Q393 -42 379 -27Q366 -13 350 -4Q334 6 317 6ZM337 -37Q345 -37 357 -47Q368 -57 379 -70Q392 -85 399 -97Q406 -109 406 -113Q406 -122 395 -128Q384 -133 376 -133Q361 -133 347 -124Q333 -114 325 -99Q316 -83 316 -67Q316 -57 320 -47Q323 -37 337 -37ZM541 6Q521 6 514 -4Q506 -14 506 -28Q506 -40 510 -53Q513 -65 518 -76Q527 -95 536 -114Q544 -133 552 -148L626 -306Q631 -318 643 -322Q654 -325 663 -321Q673 -317 673 -305Q673 -301 671 -296Q668 -291 665 -286Q656 -269 643 -242Q629 -215 613 -181Q595 -144 583 -118Q571 -93 561 -71Q558 -65 555 -57Q553 -50 553 -44Q553 -36 560 -36Q568 -36 581 -43Q594 -49 608 -59Q622 -68 636 -79Q649 -89 661 -99Q665 -102 670 -102Q681 -102 681 -90Q681 -84 678 -78Q674 -72 666 -66Q650 -51 634 -38Q619 -26 603 -16Q587 -6 572 0Q556 6 541 6ZM735 -194Q720 -194 714 -199Q708 -203 707 -211Q707 -223 716 -234Q724 -245 741 -245Q755 -245 760 -239Q766 -234 766 -226Q766 -216 759 -205Q752 -194 735 -194ZM676 6Q656 6 644 -4Q633 -14 633 -36Q633 -51 639 -65Q644 -80 651 -93Q657 -106 661 -116Q663 -119 666 -126Q669 -132 672 -139L680 -156Q685 -163 690 -166Q695 -169 701 -169Q710 -169 717 -163Q724 -157 724 -148Q723 -146 723 -143Q723 -141 721 -139Q716 -129 712 -121Q708 -112 704 -104Q701 -97 696 -86Q690 -76 687 -66Q683 -55 683 -47Q683 -41 686 -39Q689 -37 695 -37Q705 -37 717 -43Q729 -49 740 -58Q751 -67 760 -76Q770 -86 774 -92Q779 -96 784 -96Q789 -96 791 -92Q794 -88 794 -82Q794 -77 791 -70Q789 -64 782 -58Q766 -42 749 -27Q731 -12 713 -3Q694 6 676 6ZM723 74Q717 74 712 71Q708 68 708 62Q708 56 713 44L799 -138H786Q773 -138 768 -142Q763 -146 763 -152Q763 -158 769 -163Q775 -169 787 -169H816Q839 -216 862 -241Q885 -266 907 -276Q929 -286 948 -286Q962 -286 973 -275Q983 -264 983 -242Q983 -232 980 -219Q979 -213 973 -210Q966 -207 962 -207Q958 -207 953 -209Q949 -212 949 -217Q949 -219 950 -222Q950 -224 950 -228Q950 -247 936 -247Q926 -247 912 -236Q898 -225 884 -207Q871 -189 862 -169H919Q935 -169 945 -167Q956 -166 956 -155Q956 -149 951 -144Q946 -140 934 -139Q911 -138 889 -138Q868 -137 845 -137Q840 -127 832 -110Q823 -93 814 -74Q805 -55 797 -38Q783 -8 773 15Q762 37 756 48Q751 60 741 67Q732 74 723 74ZM925 6Q915 6 903 1Q890 -4 881 -16Q872 -27 872 -46Q872 -61 880 -83Q887 -105 902 -127Q917 -148 940 -163Q964 -177 995 -177Q1008 -177 1022 -173Q1036 -168 1046 -157Q1056 -146 1056 -127Q1056 -112 1048 -91Q1052 -86 1061 -86Q1068 -86 1078 -92Q1088 -98 1098 -107Q1108 -115 1116 -124Q1124 -133 1129 -138Q1131 -140 1133 -140Q1138 -140 1141 -133Q1143 -126 1140 -116Q1136 -106 1124 -95Q1117 -87 1106 -76Q1095 -64 1083 -56Q1071 -47 1058 -47Q1045 -47 1034 -55Q1016 -27 988 -10Q960 6 925 6ZM946 -37Q961 -37 975 -47Q988 -57 997 -73Q1005 -88 1005 -105Q1005 -111 1004 -118Q1002 -125 998 -130Q993 -135 983 -135Q968 -135 954 -125Q941 -115 932 -100Q924 -85 924 -68Q924 -62 925 -55Q927 -47 932 -42Q936 -37 946 -37ZM1083 6Q1071 6 1071 -6Q1071 -9 1071 -13Q1072 -17 1075 -22Q1079 -30 1084 -40Q1089 -51 1094 -62Q1100 -75 1108 -91Q1115 -107 1126 -129Q1123 -132 1120 -136Q1118 -140 1118 -146Q1118 -158 1127 -163Q1136 -169 1148 -169Q1160 -169 1172 -165Q1184 -160 1184 -152Q1184 -151 1182 -147Q1180 -144 1180 -143Q1180 -142 1181 -142H1181L1181 -142Q1199 -154 1220 -161Q1241 -169 1254 -169Q1265 -169 1271 -164Q1277 -159 1277 -146Q1277 -144 1277 -141Q1277 -137 1276 -134Q1274 -125 1262 -111Q1250 -96 1237 -83Q1231 -77 1222 -68Q1214 -60 1208 -53Q1201 -46 1201 -43Q1201 -40 1204 -40Q1221 -48 1243 -59Q1266 -70 1286 -81Q1307 -92 1320 -100Q1325 -103 1329 -103Q1339 -103 1339 -92Q1339 -86 1335 -79Q1330 -72 1319 -64Q1308 -58 1290 -46Q1272 -34 1254 -24Q1236 -14 1220 -7Q1204 0 1194 0Q1177 0 1168 -8Q1160 -16 1160 -29Q1160 -31 1160 -32Q1163 -47 1171 -62Q1180 -77 1189 -89Q1198 -101 1206 -111Q1213 -121 1213 -129Q1213 -132 1210 -132Q1206 -132 1196 -129Q1186 -125 1176 -119Q1166 -113 1162 -106Q1157 -97 1150 -82Q1142 -67 1135 -51Q1128 -35 1123 -24Q1118 -11 1105 -2Q1093 6 1083 6ZM1299 6Q1290 6 1285 1Q1281 -5 1281 -12Q1281 -19 1288 -36Q1295 -54 1305 -74Q1317 -100 1327 -119Q1336 -138 1341 -148Q1346 -159 1353 -164Q1361 -169 1368 -169Q1374 -169 1378 -165Q1383 -160 1383 -152Q1383 -149 1382 -145Q1381 -142 1379 -137Q1387 -147 1402 -156Q1417 -165 1434 -171Q1451 -177 1466 -177Q1479 -177 1488 -171Q1496 -165 1496 -150Q1496 -137 1491 -123Q1485 -108 1477 -94Q1469 -80 1462 -69Q1455 -58 1451 -51Q1448 -47 1448 -42Q1448 -37 1453 -37Q1454 -37 1457 -37Q1459 -38 1462 -40Q1480 -47 1498 -57Q1517 -68 1532 -79Q1547 -90 1556 -99Q1560 -102 1564 -102Q1573 -102 1573 -91Q1573 -83 1568 -74Q1563 -65 1553 -57Q1535 -44 1520 -33Q1504 -22 1487 -13Q1469 -5 1446 2Q1433 6 1424 6Q1399 6 1399 -21Q1399 -23 1400 -25Q1400 -26 1400 -28Q1401 -39 1408 -54Q1415 -68 1423 -82Q1431 -96 1438 -108Q1445 -120 1445 -126Q1445 -135 1436 -135Q1421 -135 1407 -125Q1393 -116 1380 -103Q1368 -89 1358 -74Q1348 -59 1340 -47Q1334 -37 1329 -25Q1324 -12 1317 -3Q1310 6 1299 6ZM1621 -194Q1606 -194 1600 -199Q1594 -203 1593 -211Q1593 -223 1601 -234Q1610 -245 1626 -245Q1641 -245 1646 -239Q1652 -234 1652 -226Q1652 -216 1645 -205Q1637 -194 1621 -194ZM1561 6Q1542 6 1530 -4Q1519 -14 1519 -36Q1519 -51 1524 -65Q1530 -80 1536 -93Q1543 -106 1547 -116Q1548 -119 1551 -126Q1554 -132 1558 -139L1566 -156Q1570 -163 1576 -166Q1581 -169 1587 -169Q1596 -169 1603 -163Q1609 -157 1609 -148Q1609 -146 1609 -143Q1608 -141 1607 -139Q1602 -129 1598 -121Q1594 -112 1590 -104Q1586 -97 1581 -86Q1576 -76 1572 -66Q1568 -55 1568 -47Q1568 -41 1572 -39Q1575 -37 1581 -37Q1591 -37 1603 -43Q1615 -49 1625 -58Q1636 -67 1646 -76Q1656 -86 1660 -92Q1665 -96 1670 -96Q1674 -96 1677 -92Q1680 -88 1680 -82Q1680 -77 1677 -70Q1674 -64 1668 -58Q1652 -42 1634 -27Q1617 -12 1598 -3Q1580 6 1561 6ZM1689 6Q1681 6 1670 1Q1658 -3 1650 -14Q1641 -25 1641 -43Q1641 -58 1648 -81Q1655 -103 1669 -125Q1684 -148 1707 -163Q1729 -177 1760 -177Q1770 -177 1778 -175Q1786 -172 1792 -169Q1795 -167 1798 -165Q1801 -163 1803 -160L1812 -165Q1815 -166 1819 -168Q1823 -169 1826 -169Q1836 -169 1842 -164Q1847 -159 1847 -153Q1847 -151 1847 -150Q1845 -143 1841 -131Q1836 -119 1831 -104Q1826 -90 1823 -77Q1819 -64 1819 -55Q1819 -48 1822 -43Q1824 -39 1830 -39Q1837 -39 1849 -47Q1861 -55 1874 -66Q1880 -72 1888 -79Q1895 -86 1903 -94Q1906 -97 1910 -97Q1915 -97 1918 -92Q1922 -88 1922 -82Q1922 -75 1917 -70Q1907 -61 1897 -51Q1887 -41 1869 -26Q1853 -13 1835 -3Q1818 6 1805 6Q1788 6 1780 -7Q1772 -21 1772 -36Q1772 -47 1775 -55Q1765 -42 1751 -27Q1738 -13 1722 -4Q1706 6 1689 6ZM1709 -37Q1717 -37 1729 -47Q1740 -57 1751 -70Q1764 -85 1771 -97Q1778 -109 1778 -113Q1778 -122 1767 -128Q1756 -133 1748 -133Q1733 -133 1719 -124Q1706 -114 1697 -99Q1688 -83 1688 -67Q1688 -57 1692 -47Q1696 -37 1709 -37Z`,x5=`M0 32Q0 0 33 0T66 32V164Q66 196 33 196T0 164Z`,S5=`M0 196V0H30Q66 0 66 34V74Q66 108 30 108H0`,C5=`M66 44V32Q66 0 33 0T0 32V164Q0 196 33 196T66 164V`,w5={0:x5,1:`M14 26L38 0V196`,2:`M0 42V32Q0 0 33 0T66 32V54Q66 74 54 92L0 176V196H66`,3:`M0 38V32Q0 0 33 0T66 32V62Q66 92 34 92Q66 92 66 124V164Q66 196 33 196T0 164V156`,4:`M50 196V0H46L0 130V140H70`,5:`M62 0H2V88Q12 74 34 74Q66 74 66 108V164Q66 196 33 196T0 164V156`,6:`M66 36V32Q66 0 33 0T0 32V164Q0 196 33 196T66 164V114Q66 82 33 82T0 114`,7:`M0 0H66V16L24 196`,8:`M33 92Q2 92 2 62V32Q2 0 33 0T64 32V62Q64 92 33 92Q0 92 0 124V164Q0 196 33 196T66 164V124Q66 92 33 92Z`,9:`M0 160V164Q0 196 33 196T66 164V32Q66 0 33 0T0 32V82Q0 114 33 114T66 82`,A:`M0 196L29 0H37L66 196M10 134H56`,B:`M0 0V196H30Q66 196 66 162V126Q66 94 34 94H0M34 94Q62 94 62 62V34Q62 0 30 0H0`,C:C5+`152`,D:`M0 0V196H26Q66 196 66 156V40Q66 0 26 0Z`,E:`M64 0H0V196H64M0 94H50`,F:`M64 0H0V196M0 94H50`,G:C5+`104H38`,H:`M0 0V196M66 0V196M0 94H66`,I:`M33 0V196`,J:`M66 0V164Q66 196 33 196T0 164V148`,K:`M0 0V196M66 0L4 112M26 76L66 196`,L:`M0 0V196H62`,M:`M0 196V0H4L33 92L62 0H66V196`,N:`M0 196V0H4L62 196H66V0`,O:x5,P:S5,Q:x5+`M40 152L64 192`,R:S5+`M36 108L66 196`,S:`M66 42V32Q66 0 33 0T0 32V58Q0 82 33 98T66 138V164Q66 196 33 196T0 164V154`,T:`M0 0H66M33 0V196`,U:`M0 0V164Q0 196 33 196T66 164V0`,V:`M0 0L29 196H37L66 0`,W:`M0 0L12 196H16L33 84L50 196H54L66 0`,X:`M0 0L66 196M66 0L0 196`,Y:`M0 0L33 98L66 0M33 98V196`,Z:`M0 0H66V14L0 182V196H66`},T5=1024,E5=512,e7=27,t7=34,n7=46;function r7(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,n.getContext(`2d`,{willReadFrequently:!0})}function i7(e,t,n,r=0){let i=[...t.trim()],a=e=>e===` `?n7:93,o=i.reduce((e,t)=>e+a(t)+t7,-34),s=Math.min(1.06,930/o);e.save(),e.translate(T5/2-o*s/2,172),e.scale(s,1.06),e.strokeStyle=n,e.lineWidth=e7+r,e.lineCap=`square`,e.lineJoin=`round`;let c=e7/2;for(let t of i)w5[t]&&(e.save(),e.translate(c,0),e.stroke(new Path2D(w5[t])),e.restore()),c+=a(t)+t7;e.restore()}function a7(e,t,n){e.beginPath(),e.roundRect(t,t,T5-2*t,E5-2*t,n)}var o7=[[213,52],[811,52],[213,460],[811,460]],s7=3,c7=new mi,l7={l:new mi(-.456,-.064,.116,.88).normalize(),r:new mi(-.463,.117,-.129,.869).normalize()},u7,d7=class e{group=new J;spec;parts={};wheels=[];paint=[];red=[];white=[];tails=[];heads=[];signals=[];glass=[];scan={value:s7};time={value:0};pane={value:new G(1,0,9)};holo=new J;sign;trim=[];rims=[];model;rest={};wing=new J;plate=new X(new wm(.31,.155),new lh({roughness:.38,alphaTest:.5,emissive:`#fff3dc`}));plateText=``;spin=0;wheelRadius;signAt;static async load(t,n){let r=await h5.loadAsync(`${n}models/${t.file}`);return new e(t,r.scene)}constructor(e,t){this.spec=e,this.model=t,this.group.add(t);let n=new Map,r=this.holoMaterial();t.updateMatrixWorld(!0),t.traverse(e=>{if(/^(body|wheel_|door_)/.test(e.name)&&!this.parts[e.parent?.name??``]&&!this.parts[e.name]&&(this.parts[e.name]=e,e.name.startsWith(`wheel_`)&&this.wheels.push(e),e.rotation.order=`YXZ`),!e.isMesh)return;let t=e.material;n.has(t)||n.set(t,this.prepare(t)),e.material=n.get(t);let i=new X(e.geometry,r);i.matrixAutoUpdate=!1,i.matrix.copy(e.matrixWorld),this.holo.add(i)}),e.slide&&this.slide(t,e.slide),this.holo.visible=!1,this.group.add(this.holo),this.wheelRadius=this.wheels[0]?.position.y||.34,this.sign=function(){let e=document.createElement(`canvas`);e.width=768,e.height=192;let t=e.getContext(`2d`);t.fillStyle=`#ffc72c`,t.fillRect(0,0,768,192),t.strokeStyle=`#111`,t.lineWidth=9,t.beginPath(),t.roundRect(14,14,740,164,22),t.stroke(),t.fillStyle=`#111`,t.font=`800 92px "Overpass Variable", sans-serif`,t.textAlign=`center`,t.fillText(`Student driver`,384,126);let n=new ff(e);n.colorSpace=mr,n.anisotropy=8;let r=new lh({map:n,emissive:`#ffffff`,emissiveMap:n,emissiveIntensity:.2,roughness:.5}),i=new J;return i.add(new X(new gf(.98,.26,.2).translate(0,.17,0),new lh({color:`#17181a`,roughness:.5}))),i.add(new X(new wm(.96,.24).translate(0,.17,.101),r)),i.add(new X(new wm(.96,.24).rotateY(Math.PI).translate(0,.17,-.101),r)),{sign:i,face:r}}(),this.signAt=e.signZ?(new c1(new G(0,3,e.signZ),new G(0,-1,0)).intersectObject(t,!0)[0]?.point.y??e.roof)-.01:e.roof-.03,this.sign.sign.position.set(0,this.signAt,e.signZ??e.roofZ),this.sign.sign.visible=!e.bike,this.group.add(this.sign.sign);for(let e of[`body`,`door_l`,`door_r`])this.parts[e]&&(this.rest[e]=this.parts[e].position.y);e.bike||this.extras(),u7??=function(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.12,`rgba(255,255,255,.55)`),n.addColorStop(.4,`rgba(255,255,255,.1)`),n.addColorStop(1,`rgba(255,255,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128),new ff(e)}();let i=([e,t,n],r,i)=>{for(let a of e?[-1,1]:[0]){let o=new ml(new el({map:u7,color:r,blending:2,depthWrite:!1,transparent:!0}));o.position.set(e*a,t,n),o.renderOrder=7,i.push(o),this.group.add(o)}};if(i(e.head,`#fff0d6`,this.heads),i(e.tail,`#ff1a12`,this.tails),!e.bike)for(let[t,n,r]of[e.head,e.tail])i([t+.1,n,r],`#ff9a10`,this.signals)}extras(){let{tail:e}=this.spec,t=this.parts.body,n=(t,n=0)=>new c1(new G(n,t,5),new G(0,0,-1)).intersectObject(this.model,!0)[0]?.point.z??e[2],r=new c1(new G(0,3,e[2]-.42),new G(0,-1,0)).intersectObject(this.model,!0)[0]?.point.y??e[1]+.15,i=new uh({color:`#0d0e11`,roughness:.35,clearcoat:1,clearcoatRoughness:.1}),a=new X(new gf(1.72,.035,.34).rotateX(.13).translate(0,.34,0),i);this.wing.add(a);for(let e of[-1,1])this.wing.add(new X(new gf(.03,.2,.42).translate(e*.87,.31,0),i)),this.wing.add(new X(new gf(.035,.42,.13).rotateX(-.25).translate(e*.48,.13,-.03),i));this.wing.position.set(0,r,e[2]-.42),this.wing.visible=!1;let o=this.spec.plateY??Math.max(.36,e[1]-.27),s=[-.16,-.08,0,.08,.16].flatMap(e=>[-.08,-.04,0,.04,.08].map(t=>({h:t,z:n(o+t,e)}))),c=e=>Math.max(...s.filter(t=>t.h===e).map(e=>e.z)),l=Math.max(-.35,Math.min(.35,(c(.08)-c(-.08))/.16));this.plate.position.set(0,o,Math.max(...s.map(e=>e.z-e.h*l))+.02),this.plate.rotation.x=Math.atan(l),this.plate.add(new X(new gf(.3,.145,.016).translate(0,0,-.0095),i));let u=new lh({color:`#b9bdc2`,roughness:.3,metalness:.9});for(let[e,t]of o7)this.plate.add(new X(new vf(.0052,.006,.003,14).rotateX(Math.PI/2).translate((e/1024-.5)*.31,(.5-t/512)*.155,.0015),u));this.spec.id===`centenario`&&this.rename(n(.7),t),t.updateWorldMatrix(!0,!1),t.attach(this.wing),t.attach(this.plate)}slide(e,t){let n=new G;e.traverse(e=>{if(!(e instanceof X)||e.name!==`body_1`)return;let r=e.geometry.getAttribute(`position`);for(let i=0;i<r.count;i++){e.localToWorld(n.fromBufferAttribute(r,i));let a=Math.abs(n.x);a<.145||a>.635||n.y<.365||n.y>.905||n.z<-.435||n.z>.235||n.y>.5&&n.z<.065||(n.z+=t,e.worldToLocal(n),r.setXYZ(i,n.x,n.y,n.z))}})}rename(e,t){this.model.updateWorldMatrix(!0,!0),this.model.traverse(e=>{if(!(e instanceof X)||e.material.name!==`material_0`||!e.geometry.index)return;let t=e.geometry.getAttribute(`position`),n=new G,r=e.geometry.index.array,i=[];for(let a=0;a<r.length;a+=3)[0,1,2].every(i=>this.model.worldToLocal(e.localToWorld(n.fromBufferAttribute(t,r[a+i]))).z>2.2)||i.push(r[a],r[a+1],r[a+2]);e.geometry=e.geometry.clone().setIndex(i)});let n=document.createElement(`canvas`),r=n.getContext(`2d`);n.width=1024,n.height=96,r.font=`800 84px "Overpass Variable", sans-serif`,r.textAlign=`center`,r.fillStyle=`#fff`,r.letterSpacing=`26px`,r.fillText(`CENTENARIO`,525,78);let i=new ff(n);i.anisotropy=8;let a=new X(new wm(.42,.0394),new lh({color:`#17181b`,alphaMap:i,transparent:!0,depthWrite:!1,roughness:.3,metalness:.6,polygonOffset:!0,polygonOffsetFactor:-2}));a.position.set(0,.7,e+.006),t.updateWorldMatrix(!0,!1),t.attach(a)}prepare(e){let t=e;if(e.name===`paint`){let n=new uh({name:`paint`,color:e.color,roughness:.32,metalness:.25,clearcoat:1,clearcoatRoughness:.05,side:e.side,normalMap:this.spec.id===`centenario`?null:e.normalMap});this.paint.push(n),t=n}else/LIGT_RED|brakelight|Lanterna|RedGlass|Red_glass|Fake_tails|tailights|lights_rear|EXT_Emissive_Light_Rear|Stoplight|tailight_red|^brake_light/i.test(t.name)&&(t.emissive=new Y(`#ff1a10`),this.red.push(t)),/^(rims|CRBN_JANTE)$/.test(t.name)&&(this.rims.push(t),t.userData.map=t.map),this.spec.id===`centenario`&&/^(Material|TIRE32)$/.test(t.name)&&this.trim.push(t),/LIGT_BLC|^Headlight$|^ext_light|^small_light/i.test(t.name)&&(t.emissive=new Y(`#ffeedd`),this.white.push(t)),{c10:/^Glass$/,porsche:/^window$/,ghost:/^windshield_shad/}[this.spec.id]?.test(t.name)&&(t.transparent=!0,t.opacity=this.spec.id===`porsche`?.72:.45),(t.transparent||t.opacity<1)&&(t.depthWrite=!1,/^(Glass|GLS_AR|material_31)$/.test(t.name)&&this.glass.push({m:t,opacity:t.opacity}));t.envMapIntensity=1;let n=t.transparent;return bb(t,n?`glass`:`car`,{uniforms:{uScan:this.scan,uPane:this.pane},head:`uniform float uScan; uniform vec3 uPane;`,albedo:`if (vW.y > uScan) discard;${n?`
        if (vW.y > uPane.z) {
          vec2 q = vW.xz - uCar.xy; float c = cos(uCar.z), s = sin(uCar.z);
          q = vec2(c * q.x - s * q.y, s * q.x + c * q.y);
          vec3 flat_ = normalize(cross(dFdx(vW), dFdy(vW)));
          if (q.x * uPane.x > 0.3 && abs(q.y - uPane.y) < 0.62 && abs(c * flat_.x - s * flat_.z) > 0.55) discard;
        }`:``}`,end:`gl_FragColor.rgb += vec3(0.24, 0.96, 0.69) * 3.0 * smoothstep(0.05, 0.0, uScan - vW.y);`})}holoMaterial(){return new sh({transparent:!0,depthWrite:!1,blending:2,uniforms:{uScan:this.scan,uTime:this.time},vertexShader:`
        varying vec3 vN, vV; varying float vY;
        void main() {
          vec4 w = modelMatrix * vec4(position, 1.0); vY = w.y;
          vN = normalize(mat3(modelMatrix) * normal); vV = cameraPosition - w.xyz;
          gl_Position = projectionMatrix * viewMatrix * w;
        }`,fragmentShader:`
        uniform float uScan, uTime; varying vec3 vN, vV; varying float vY;
        void main() {
          if (vY < uScan) discard;
          float rim = pow(1.0 - abs(dot(normalize(vN), normalize(vV))), 2.0);
          float lines = smoothstep(0.35, 0.5, abs(fract(vY * 34.0 - uTime * 1.5) - 0.5));
          gl_FragColor = vec4(vec3(0.24, 0.96, 0.69) * (rim * 0.34 + lines * 0.07), 1.0);
          #include <colorspace_fragment>
        }`})}setBuild(e){let t={Gloss:[.32,.2,1,.05],Satin:[.42,.55,.35,.4],Matte:[.72,.15,.001,1],Chrome:[.07,1,1,.02]}[e.finish];for(let n of this.paint){n.color.set(e.paint);let r=n.color.r+n.color.g+n.color.b<.05;[n.roughness,n.metalness,n.clearcoat,n.clearcoatRoughness]=t,r&&e.finish===`Gloss`&&(n.metalness=.6)}for(let t of this.trim)t.color.set(e.paint);if(this.spec.paintable)for(let t of this.rims){let n=e.rims===ue.rims?t.userData.map:null;t.map!==n&&(t.map=n,t.needsUpdate=!0),t.color.set(e.rims),t.metalness=e.rims===`#f2f2f0`?.1:.75,t.roughness=.28}this.signOn=e.sign,this.wing.visible=e.wing&&this.spec.paintable&&!this.spec.winged;let n=this.spec.paintable?{Low:-.055,Stock:0,High:.08}[e.height]:0;for(let e in this.rest)this.parts[e].position.y=this.rest[e]+n;if(this.sign.sign.position.y=this.signAt+n,e.plate!==this.plateText){this.plateText=e.plate;let t=this.plate.material;t.map?.dispose(),t.normalMap?.dispose(),Object.assign(t,function(e){let t=r7(T5,E5);a7(t,0,36),t.fillStyle=`#eceeed`,t.fill(),t.save(),t.fillStyle=`#c4202e`,t.translate(T5/2-192,118),t.scale(.206,.206),t.fill(new Path2D(b5)),t.restore(),i7(t,e,`#17254f`),t.textAlign=`center`,t.fillStyle=`#17254f`,t.font=`700 38px "Overpass Variable", sans-serif`,t.fillText(`dmv.ca.gov`,T5/2,474);let n=(e,n,r,i,a)=>{t.fillStyle=n,t.beginPath(),t.roundRect(e,24,122,84,8),t.fill(),t.fillStyle=r,t.font=`800 52px "Overpass Variable", sans-serif`,t.fillText(i,e+61,74),t.font=`600 17px "Overpass Variable", sans-serif`,t.fillText(a,e+61,98)};n(34,`#f6f6f3`,`#22242a`,`DEC`,`CALIFORNIA`),n(868,`#e8802a`,`#22242a`,`27`,`K4821907`),t.fillStyle=`#23252a`;for(let[e,n]of o7)t.beginPath(),t.roundRect(e-21,n-11,42,22,11),t.fill();let r=T5/2,i=E5/2,a=r7(r,i);a.fillStyle=`#000`,a.fillRect(0,0,r,i),a.filter=`blur(2px)`,a.scale(.5,.5),i7(a,e,`#fff`,8),a7(a,13,28),a.strokeStyle=`#fff`,a.lineWidth=12,a.stroke();let o=a.getImageData(0,0,r,i).data,s=a.createImageData(r,i),c=(e,t)=>o[(Math.min(255,Math.max(0,t))*r+Math.min(511,Math.max(0,e)))*4];for(let e=0,t=0;e<i;e++)for(let n=0;n<r;n++,t+=4){let r=(c(n-1,e)-c(n+1,e))/255*1.5,i=(c(n,e+1)-c(n,e-1))/255*1.5,a=Math.hypot(r,i,1);s.data[t]=r/a*127+128,s.data[t+1]=i/a*127+128,s.data[t+2]=127/a+128,s.data[t+3]=255}a.putImageData(s,0,0);let l=new ff(t.canvas),u=new ff(a.canvas);return l.colorSpace=mr,l.anisotropy=u.anisotropy=8,{map:l,normalMap:u}}(e.plate)),t.emissiveMap=t.map,t.needsUpdate=!0}this.plate.visible=this.spec.paintable}signOn=!0;lean(e,t){this.model.rotation.set(e,0,t)}setScan(e){let t=this.spec.roof+.35;this.scan.value=e>=1?s7:e*t-.02,this.holo.visible=e<1}setDoors(e){for(let t of[`l`,`r`])this.parts[`door_${t}`]?.quaternion.slerpQuaternions(c7,l7[t],e*e*(3-2*e))}setPane(e){let t=this.spec.cabin;t&&this.pane.value.set(-Math.sign(t.x),t.hip[1]-.12,e>0?1.5+(t.sill[0]-1.5)*e:9)}tint(e){if(this.spec.seat)for(let t of this.glass)t.m.opacity=t.opacity*e}showSign(e){this.sign.sign.visible=e&&this.signOn&&!this.spec.bike}update(e){this.time.value=e.time,this.spec.float&&(this.model.position.y=this.spec.float+Math.sin(e.time*2.1)*.02),this.spin=(this.spin-e.travel/this.wheelRadius)%(Math.PI*2);for(let t of this.wheels)t.rotation.x=this.spin,t.rotation.y=t.name.startsWith(`wheel_f`)?e.steer:0;let t=.6+e.lights*2.2+e.brake*4;for(let e of this.red)e.emissiveIntensity=t;for(let t of this.white)t.emissiveIntensity=.4+e.lights*3;this.sign.face.emissiveIntensity=.12+e.lights*.75,this.plate.material.emissiveIntensity=Math.max(0,e.lights-.3)*.5;let n=(e,t,n)=>{for(let r of e)r.scale.setScalar(t),r.material.opacity=n,r.visible=n>.01};n(this.tails,.7+e.brake*.7,Math.min(1,e.lights*.75+e.brake*.6)*e.flare),n(this.heads,1.5,e.lights*.9*e.flare),this.signals.forEach((t,n)=>{t.scale.setScalar(.85),t.visible=!!e.blink&&(n%2?-1:1)===e.blink&&e.time*1.5%1<.55})}faceLamps(e){for(let t of this.tails)t.visible&&=e>.5;for(let t of this.heads)t.visible&&=e<-.5;this.signals.forEach((t,n)=>{t.visible&&=n<2?e<.5:e>-.5})}},f7=90,p7=class{mesh;list=[];m=new q;q=new mi;e=new va(0,0,0,`YXZ`);constructor(){let e=new l8;e.add(new gf(.38,.04,.38).translate(0,.02,0),`#1d1e20`,{rough:.9}),e.add(new vf(.035,.145,.68,16,1).translate(0,.38,0),`#ff4d12`,{rough:.55}),e.add(new vf(.069,.1,.19,16,1,!0).translate(0,.48,0),`#f4f4ee`,{rough:.3,glow:.12}),e.add(new yf(.036,.02,12).translate(0,.73,0),`#ff4d12`),this.mesh=new ld(e.mesh().geometry,xb,f7),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0}set(e){this.list.length=0;for(let[t,n]of e.slice(0,f7))this.list.push({x:t,z:n,vx:0,vz:0,tilt:0,dir:0,down:!1});this.draw()}update(e,t,n){let r=0,i=!1;for(let a of this.list){if(Math.abs(a.x-t.x)<4&&Math.abs(a.z-t.z)<4){let[e,i]=E(t,a.x,a.z);if(Math.abs(e)<M.half+.12&&i<M.front+.12&&i>-M.back-.12){a.down||r++;let i=n*1.15+Math.sign(n||1)*.6,o=Math.sign(e||1)*(.8+Math.abs(n)*.16);a.vx=-Math.sin(t.yaw)*i+Math.cos(t.yaw)*o,a.vz=-Math.cos(t.yaw)*i-Math.sin(t.yaw)*o,a.dir=Math.atan2(a.vx,a.vz),a.down=!0}}if(!a.down)continue;let o=Math.hypot(a.vx,a.vz);if(o<.02&&a.tilt>1.44)continue;i=!0,a.tilt+=(1.45-a.tilt)*Math.min(1,e*11);let s=Math.max(0,1-5.5*e/Math.max(o,.1));a.x+=a.vx*e,a.z+=a.vz*e,a.vx*=s,a.vz*=s}return i&&this.draw(),r}draw(){this.list.forEach((e,t)=>{this.q.setFromEuler(this.e.set(e.tilt,e.dir,0)),this.mesh.setMatrixAt(t,this.m.compose(new G(e.x,e.tilt*.08,e.z),this.q,new G(1,1,1)))}),this.mesh.count=this.list.length,this.mesh.instanceMatrix.needsUpdate=!0}},m7=[[42.3,-84.8],[-72.4,-144.4],[63.9,-110],[27.6,-301.4],[-167.6,-607.4],[167.6,7.6],[10.4,-425.5]],h7=`la-driving-school:cones`,g7=90,_7=`ArrowUp ArrowUp ArrowDown ArrowDown ArrowLeft ArrowRight ArrowLeft ArrowRight KeyB KeyA`,v7=[...`HOLLYWOOD`].map(e=>`Key${e}`).join(` `),y7=class{show;group=new J;cones;fire;born;found=new Set;typed=[];flame=0;burn=0;drop=0;warped=!1;spin=0;lastYaw=0;spun=!1;constructor(e){this.show=e;try{for(let e of JSON.parse(localStorage.getItem(h7)??`[]`))e in m7&&this.found.add(e)}catch{}let t=new l8,n={rough:.18,metal:1,glow:.35};t.add(new vf(.24,.24,.05,4).rotateY(Math.PI/4).translate(0,.03,0),`#f2b824`,n),t.add(new vf(.04,.16,.72,20).translate(0,.4,0),`#f2b824`,n),t.add(new vf(.078,.11,.19,20,1,!0).translate(0,.5,0),`#fff6d8`,{rough:.2,glow:.8}),t.add(new yf(.041,.03,12).translate(0,.775,0),`#f2b824`,n),t.add(new Em(.42,.015,6,32).rotateX(Math.PI/2).translate(0,.04,0),`#ffd34d`,2),this.cones=new ld(t.mesh().geometry,xb,m7.length),this.cones.castShadow=!0;let r=new wm(1,1).translate(0,.5,0);this.born=new td(new Float32Array(360).fill(-99),4),r.setAttribute(`aFlame`,this.born),this.fire=new ld(r,new sh({transparent:!0,depthWrite:!1,blending:2,uniforms:pb,vertexShader:`
        ${mb} attribute vec4 aFlame; varying vec2 vUv; varying float vAge; varying float vId;
        void main() {
          vUv = uv; vAge = (uTime - aFlame.w) / 2.6; vId = aFlame.x * 7.0 + aFlame.z;
          vec4 v = viewMatrix * vec4(aFlame.x, 0.0, aFlame.z, 1.0);
          v.x += position.x * 0.75; v.xyz += (viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz * position.y * 1.15 * (1.0 - vAge * 0.7);
          gl_Position = vAge < 0.0 || vAge > 1.0 ? vec4(2.0) : projectionMatrix * v;
        }`,fragmentShader:`
        ${mb} varying vec2 vUv; varying float vAge; varying float vId;
        void main() {
          float n = texture2D(tNoise, vec2(vUv.x * 0.5 + vId, vUv.y * 0.35 - uTime * 0.9)).r, w = abs(vUv.x - 0.5) * 2.0;
          float k = smoothstep(1.0, 0.15, w + vUv.y * 0.9 - (n - 0.4) * 1.3) * (1.0 - vAge);
          gl_FragColor = vec4(mix(vec3(1.0, 0.22, 0.02), vec3(1.0, 0.85, 0.4), k * (1.0 - vUv.y)) * k * 2.4, 1.0);
          ${_b}
        }`}),g7),this.fire.frustumCulled=!1,this.fire.renderOrder=7,this.group.add(this.cones,this.fire),this.draw(0)}key(e){this.typed.push(e),this.typed.length>12&&this.typed.shift();let t=this.typed.join(` `);if(t.endsWith(v7))this.show({title:`Welcome to Hollywood`,text:`The sign on the hill has changed. Type the word again to change it back.`},`sign`);else if(t.endsWith(_7))this.show({title:`Party mode`,text:`Enter the same code again when your eyes hurt.`},`party`);else return;this.typed.length=0}update(e,t,n,r,i,a,o){this.draw(t),this.trail(e,t,n);let s=Math.atan2(Math.sin(n.yaw-this.lastYaw),Math.cos(n.yaw-this.lastYaw));if(this.lastYaw=n.yaw,!o){this.spin=0;return}let c=a??n,l=a?1.3:2.4;m7.forEach(([e,t],n)=>{if(this.found.has(n)||Math.hypot(c.x-e,c.z-t)>l)return;this.found.add(n);try{localStorage.setItem(h7,JSON.stringify([...this.found]))}catch{}let r=this.found.size,i=m7.length-r;i?this.show({title:`Golden cone ${r} of ${m7.length}`,text:r===1?`There are six more hidden in the city. Something happens when you have them all.`:i===1?`Only one to go.`:`${i} are still out there.`}):this.show({title:`All seven golden cones`,text:`You know this city better than your examiner does. Your car is solid gold now.`},`gold`)}),a||(r>=88&&!this.warped?(this.warped=!0,this.burn=1.3,this.show({title:`88 miles per hour`,text:`It’s another time of day now. Where you’re going, you still need a license.`},`warp`)):r<60&&(this.warped=!1),this.spin=i?this.spin+s:0,i||(this.spun=!1),Math.abs(this.spin)>Math.PI*2&&!this.spun&&(this.spun=!0,this.show({title:`That’s a donut`,text:`A full circle, nicely done. Please don’t show this one to your examiner.`})))}draw(e){m7.forEach(([t,n],r)=>this.cones.setMatrixAt(r,this.found.has(r)?o8(0,-9,0):o8(t,.12+Math.sin(e*2+r)*.05,n,e*1.4+r))),this.cones.instanceMatrix.needsUpdate=!0}trail(e,t,n){if(this.burn<=0||(this.burn-=e,this.drop-=e,this.drop>0))return;this.drop=.03;let[,,r,i]=ee(n,.82,0,1.45);for(let[e,n]of[r,i])this.born.setXYZW(this.flame++%g7,e,0,n,t);this.born.needsUpdate=!0}},b7=700,x7=44,S7=class{group=new J;marks;smoke;fade;puffs=Array.from({length:x7},()=>({x:0,y:0,z:0,vx:0,vz:0,age:9}));next=0;puff=0;last=null;wait=0;constructor(){this.marks=new gc,this.marks.setAttribute(`position`,new Es(new Float32Array(b7*12),3));let e=[];for(let t=0;t<b7;t++)e.push(t*4,t*4+1,t*4+2,t*4+1,t*4+3,t*4+2);this.marks.setIndex(e);let t=new X(this.marks,new sh({transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:pb,vertexShader:`void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`,fragmentShader:`void main() { gl_FragColor = vec4(0.008, 0.008, 0.01, 0.5); }`}));t.frustumCulled=!1,t.renderOrder=1;let n=new wm(1,1);this.fade=new td(new Float32Array(176),4),n.setAttribute(`aPuff`,this.fade),this.smoke=new ld(n,new sh({transparent:!0,depthWrite:!1,uniforms:pb,vertexShader:`
        attribute vec4 aPuff; varying vec2 vUv; varying float vAge; varying vec3 vW;
        void main() { vUv = uv - 0.5; vAge = aPuff.w; vW = aPuff.xyz; vec4 v = viewMatrix * vec4(aPuff.xyz, 1.0); v.xy += position.xy * (0.7 + aPuff.w * 2.4); gl_Position = aPuff.w >= 1.0 ? vec4(2.0) : projectionMatrix * v; }`,fragmentShader:`
        ${mb} varying vec2 vUv; varying float vAge; varying vec3 vW;
        void main() {
          float r = length(vUv) * 2.0, n = texture2D(tNoise, vUv * 0.35 + vW.xz * 0.2 + vAge * 0.05).r;
          vec3 c = mix(uMid, uHorizon, 0.5) * 0.6 + uSun * uSunPower * 0.12 + vec3(1.0, 0.75, 0.5) * uNight * 0.12;
          gl_FragColor = vec4(haze(c, vW), smoothstep(1.0, 0.1, r + n * 0.35) * (1.0 - vAge) * smoothstep(0.0, 0.08, vAge) * 0.42);
          ${_b}
        }`}),x7),this.smoke.frustumCulled=!1,this.smoke.renderOrder=8;for(let e=0;e<x7;e++)this.fade.setW(e,1);this.group.add(t,this.smoke)}update(e,t,n){let[,,r,i]=ee(t,.82,0,1.45);if(n>.15){if(this.last){let e=this.marks.getAttribute(`position`),n=Math.cos(t.yaw)*.11,a=-Math.sin(t.yaw)*.11;[i,r].forEach(([t,r],i)=>{let[o,s]=this.last[i];e.array.set([o-n,.012,s-a,o+n,.012,s+a,t-n,.012,r-a,t+n,.012,r+a],this.next*12),this.next=(this.next+1)%b7}),e.needsUpdate=!0}if(this.last=[[i[0],i[1]],[r[0],r[1]]],this.wait-=e,n>.35&&this.wait<=0){this.wait=.045;let e=this.puff%2?i:r;Object.assign(this.puffs[this.puff%x7],{x:e[0],y:.25,z:e[1],vx:(Math.random()-.5)*.9,vz:(Math.random()-.5)*.9,age:0}),this.puff++}}else this.last=null;this.puffs.forEach((t,n)=>{t.age>=1||(t.age=Math.min(1,t.age+e/1.3),t.x+=t.vx*e,t.y+=e*.8,t.z+=t.vz*e,this.fade.setXYZW(n,t.x,t.y,t.z,t.age),this.fade.needsUpdate=!0)})}};function C7(e){let t=[];for(let n=1;n<e.length;n++){let[r,i]=C(...e[n-1]),[a,o]=C(...e[n]),s=Math.abs(r)<7.4&&Math.abs(i)>=17.6&&Math.abs(o)<17.6;(s||Math.abs(i)<7.4&&Math.abs(r)>=17.6&&Math.abs(a)<17.6)&&t.push({at:n,row:Math.round(e[n][1]/200),ns:s,lights:Math.round(e[n][0]/160)===0})}return t}var w7=(e,t)=>{let[n,r]=C(e.x,e.z);return Math.abs(Math.cos(t))>.7?{x:e.x-n,z:e.z}:{x:e.x,z:e.z-r}};function T7(e,t,n,r){let i=e*160,a=t*160,o=n*200,s=r*200,c=o-100,l=u([[i,c],[i,s],[a,s],[a,o],[i,o],[i,c]],5.35);return{path:l,stops:C7(l),closed:!0}}var E7=[`#c9ccd1`,`#1b1d22`,`#8b1f24`,`#1f3f73`,`#e9e6df`,`#4b5058`,`#0f4f41`,`#b98a2e`,`#6e7175`,`#33373d`,`#dadcd8`,`#7b2f1c`].map(e=>new Y(e)),e9=18,t9=34,n9=360,r9=60,i9=e=>Math.max(0,e-6.6)*.9,a9=[0,0,1,1,2,3,3,3,4,4,4,4],o9=class{group=new J;boxes=[];cars=[];parked=[];obstacles=[];works=null;seen=()=>!1;away=[];rand=r8(991);bodies;flare;blob;bar;m=new q;constructor(e){let t=e.map(e=>this.material(e));this.bodies=[...e,...e].map((n,r)=>{let i=r>=e.length,a=i?n.far:n.geometry,o=new ld(a,t[r%e.length],68),s=new td(new Float32Array(272),4),c=new td(new Float32Array(272),4);for(let e of[s,c,o.instanceMatrix])e.setUsage(br);return a.setAttribute(`aPaint`,s),a.setAttribute(`aState`,c),o.castShadow=i,i&&(o.onBeforeShadow=()=>{o.count=this.bodies[r].n+this.bodies[r-e.length].n},o.onAfterShadow=()=>{o.count=this.bodies[r].n}),o.receiveShadow=!0,o.frustumCulled=!1,this.group.add(o),{mesh:o,paint:s,state:c,n:0}}),this.flare=this.flares(),this.blob=this.blobs(),this.bar=this.lightBar(),this.group.add(this.flare,this.blob,this.bar),this.park(),this.populate()}material(e){return bb(new lh({map:e.map,roughness:.4}),`traffic`,{both:`varying vec4 vC, vFx, vPaint, vState; varying vec3 vL;`,vertexHead:`attribute vec4 color; attribute vec4 _fx; attribute vec3 _axle; attribute vec4 aPaint, aState;`,vertex:`
        vC = color; vFx = _fx; vPaint = aPaint; vState = aState; vL = position;
        if (_axle.x > 0.5) { float c = cos(aState.x), s = sin(aState.x); vec2 q = transformed.yz - _axle.yz; transformed.yz = _axle.yz + vec2(c * q.x - s * q.y, s * q.x + c * q.y); }`,albedo:`
        vec3 coat = vPaint.rgb;
        // Black and white for the police
        if (vPaint.a > 0.5) coat = abs(vL.z + 0.1) < 1.0 && vL.y < 1.0 ? vec3(0.85) : vec3(0.012);
        diffuseColor.rgb *= vC.rgb;
        diffuseColor.rgb = mix(diffuseColor.rgb, coat, vC.a);`,surface:`roughnessFactor = mix(vFx.x, 0.3, vC.a); metalnessFactor = mix(vFx.y, 0.25, vC.a);`,light:`
        // Clear coat
        float edge = pow(1.0 - max(dot(N, normalize(cameraPosition - vW)), 0.0), 5.0);
        reflectedLight.indirectSpecular += mix(uHorizon, uMid, clamp(reflect(normalize(vW - cameraPosition), N).y * 3.0, 0.0, 1.0)) * (0.02 + 0.55 * edge) * vC.a;
        float blink = step(0.5, fract(uTime * 1.4)), side = vL.x > 0.0 ? vState.w : vState.z;
        totalEmissiveRadiance += vec3(1.0, 0.03, 0.015) * vFx.z * (0.12 + 0.7 * uNight + 3.2 * vState.y);
        totalEmissiveRadiance += vec3(1.0, 0.93, 0.8) * vFx.w * (0.5 + 3.0 * uNight);
        totalEmissiveRadiance += vec3(1.0, 0.42, 0.02) * max(vFx.z, vFx.w) * side * blink * 4.0 * step(0.35, abs(vL.x));`})}flares(){let e=new ld(new wm(1,1),new sh({uniforms:pb,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
        ${mb} varying vec2 vUv; varying vec3 vC; varying float vSpread;
        void main() {
          vUv = uv - 0.5;
          vec3 at = (instanceMatrix * vec4(0.0, 0.66, 0.0, 1.0)).xyz, nose = normalize(mat3(instanceMatrix) * vec3(0.0, 0.0, -1.0));
          vec3 eye = normalize(cameraPosition - at);
          float face = dot(nose, eye), front = step(0.0, face);
          at += nose * (front > 0.5 ? 2.2 : -2.3);
          vec4 v = viewMatrix * vec4(at, 1.0);
          vSpread = 0.7 * abs(face);
          vC = mix(vec3(0.9, 0.06, 0.05), vec3(1.0, 0.88, 0.7), front) * uNight * exp(v.z * 0.008) * smoothstep(0.25, 0.8, abs(face));
          v.xy += position.xy * vec2(4.6, 2.4);
          gl_Position = uNight < 0.05 ? vec4(2.0) : projectionMatrix * v;
        }`,fragmentShader:`
        ${mb} varying vec2 vUv; varying vec3 vC; varying float vSpread;
        void main() {
          vec2 p = vUv * vec2(4.6, 2.4), o = vec2(vSpread, 0.0);
          float a = exp(-length(p - o) * 5.0) + exp(-length(p + o) * 5.0);
          gl_FragColor = vec4(vC * a * smoothstep(0.5, 0.3, max(abs(vUv.x), abs(vUv.y))), 1.0);
          ${_b}
        }`}),102);return e.renderOrder=6,e.frustumCulled=!1,e}blobs(){let e=new ld(new wm(2.7,5.4).rotateX(-Math.PI/2).translate(0,.015,0),new sh({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`varying vec2 vP; void main() { vP = position.xz; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec2 vP; void main() { vec2 q = abs(vP) - vec2(0.62, 1.95); float d = length(max(q, 0.0)); gl_FragColor = vec4(0.0, 0.0, 0.0, 0.82 * smoothstep(0.7, 0.0, d)); }`}),102);return e.frustumCulled=!1,e}lightBar(){let e=new J,t=new l8;t.box(-.56,.56,1.2,1.26,-.14,.14,`#15161a`),t.box(-.55,-.1,1.26,1.36,-.12,.12,`#1030ff`,1.6),t.box(.1,.55,1.26,1.36,-.12,.12,`#ff1408`,1.6),t.box(-.1,.1,1.26,1.34,-.11,.11,`#dfe3e8`);let n=new ld(new wm(1,1),new sh({uniforms:pb,transparent:!0,depthWrite:!1,blending:2,vertexShader:`${mb} varying vec2 vUv; varying vec3 vC; void main() { vUv = uv - 0.5; float s = float(gl_InstanceID) * 2.0 - 1.0; float on = step(0.5, fract(uTime * 2.6 + s * 0.25)) * step(0.35, fract(uTime * 10.4)); vC = (s < 0.0 ? vec3(0.1, 0.25, 1.0) : vec3(1.0, 0.08, 0.05)) * on * 2.0; vec4 v = viewMatrix * modelMatrix * vec4(s * 0.33, 1.32, 0.0, 1.0); v.xy += position.xy * 2.6; gl_Position = projectionMatrix * v; }`,fragmentShader:`${mb} varying vec2 vUv; varying vec3 vC; void main() { float d = length(vUv) * 2.0; gl_FragColor = vec4(vC * (exp(-d * 6.0) + smoothstep(0.12, 0.0, d)) * smoothstep(1.0, 0.7, d), 1.0); ${_b} }`}),2);return n.frustumCulled=!1,n.renderOrder=7,e.add(t.mesh(),n),e.visible=!1,e}make(e){return{model:i8(a9,this.rand),paint:i8(E7,this.rand),loop:null,s:0,v:0,pose:{x:0,z:0,yaw:0},roll:0,brake:0,waited:0,cleared:-1,stunned:0,shift:0,shiftTo:0,cruise:9.5+this.rand()*2.2,blink:0,...e}}park(){let e=this.rand,t=(e,t)=>Math.abs(e-Math.round(e/t)*t),n=e=>this.parked.push(this.make({pose:e}));for(let r of rp)for(let i of[-1,1])for(let a=m-98;a<0;a+=7){let o=r*160+i*8.4;t(a,200)<27||ne.some(e=>Math.abs(a-e)<15)||!I(o+i*2,a)||b(o,a)||e()>(r===0?.42:.55)||r===0&&i>0&&Math.abs(a- -500)<30||n({x:o+(e()-.5)*.16,z:a+(e()-.5)*.9,yaw:(i>0?0:Math.PI)+(e()-.5)*.05})}for(let r of l)for(let i of[-1,1])for(let a=-133;a<160;a+=7){let o=r*200+i*8.4;t(a,160)<27||Cf.some(e=>Math.abs(a-e)<15)||!I(a,o+i*2)||b(a,o)||e()>.5||n({x:a+(e()-.5)*.9,z:o+(e()-.5)*.16,yaw:Math.PI/2*(i>0?-1:1)+(e()-.5)*.05})}for(let e of s9)n({...e});for(let[e,t]of[[16.1,-1],[-9.6,1],[-16,-1]])n({x:37,z:f.door.z+e,yaw:t*Math.PI/2})}populate(){let e=[T7(0,1,0,-1),T7(-1,0,0,-1),T7(0,1,-1,-2),T7(-1,0,-1,-2),T7(0,1,-2,-3),T7(-1,0,-2,-3),T7(-1,1,0,-3),T7(-1,0,0,-3)];for(let t=0;t<e9;t++){let n=e[t%e.length],r=Math.floor(t/e.length);this.cars.push(this.make({loop:n,s:(r+.35+this.rand()*.4)/3*n.path.length,v:9}))}let t=e=>e.loop.path[Math.floor(e.s)%e.loop.path.length];this.cars.forEach((e,n)=>{for(let r=0;r<60&&this.cars.slice(0,n).some(n=>Math.hypot(t(n)[0]-t(e)[0],t(n)[1]-t(e)[1])<14);r++)e.s+=6})}clear(e,t,n,r=n){for(let r=this.parked.length;r--;)Math.hypot(this.parked[r].pose.x-e,this.parked[r].pose.z-t)<n&&this.parked.splice(r,1);for(let n of this.cars)for(let i=0;n.loop&&i<40;i++){let i=n.loop.path[Math.floor(n.s)%n.loop.path.length];if(Math.hypot(i[0]-e,i[1]-t)>r)break;n.s=(n.s+8)%n.loop.path.length}}reset(){this.works=null,this.obstacles=[],this.parked.length=0,this.park(),this.cars.push(...this.away.splice(0));for(let e=this.cars.length;e--;)this.cars[e].loop?.closed||this.cars.splice(e,1);for(let e of this.cars)e.shiftTo=0}makeRoom(e,t,n=!1,r=!1){let i={...e,yaw:t};for(let a=this.cars.length;a--;){let o=this.cars[a];if(r||(o.yields=!1),!o.loop?.closed||Math.cos(o.pose.yaw-t)<.5)continue;let[s,c]=E(i,o.pose.x,o.pose.z),l=E({...w7(e,t),yaw:t},o.pose.x,o.pose.z)[0];Math.abs(s)>12||l<.4||c<-80||c>(n?45:5)||(n||!this.seen(o.pose.x,o.pose.z)?this.away.push(...this.cars.splice(a,1)):o.yields=c<(r?-24:-5))}}setGuests(e){for(let e of this.guests){let t=this.parked.indexOf(e);t>=0&&this.parked.splice(t,1)}this.guests=e.map((e,t)=>this.make({pose:{...e},model:t%3==2?1:t%3})),this.parked.push(...this.guests)}guests=[];giveBack(e){for(let e of this.cars)e.yields=!1;for(let t=this.away.length;t--;){let n=this.away[t],{x:r,z:i}=n.pose;Math.hypot(r-e.x,i-e.z)<60||this.seen(r,i)||this.cars.some(e=>Math.hypot(e.pose.x-r,e.pose.z-i)<16)||(n.v=Math.min(n.v,6),this.cars.push(...this.away.splice(t,1)))}}bump(e){for(let t of this.cars)Math.hypot(t.pose.x-e.x,t.pose.z-e.z)<5.5&&(t.v=0,t.stunned=2.5)}playerMoves=!1;last=[0,0];update(e,t,n){this.playerMoves=Math.hypot(n.x-this.last[0],n.z-this.last[1])>e*.8,this.last=[n.x,n.z];for(let r of this.cars)r.loop&&this.move(r,r.loop,e,t,n);for(let e=this.cars.length;e--;)this.cars[e].gone&&this.cars.splice(e,1);this.boxes.length=0;for(let e of[this.cars,this.parked])for(let t of e)Math.abs(t.pose.x-n.x)<16&&Math.abs(t.pose.z-n.z)<16&&this.boxes.push(ee(t.pose,.94,2.24,2.24))}draw(e,t){for(let e of this.bodies)e.n=0;let n=0,r=0;this.bar.visible=!1;let i=[];for(let n of[this.cars,this.parked])for(let r of n){let n=Math.hypot(r.pose.x-e,r.pose.z-t);n<n9&&n>3.4&&(n<24||this.seen(r.pose.x,r.pose.z))&&i.push({c:r,d:n})}i.sort((e,t)=>e.d-t.d);for(let{c:e,d:t}of i){let{pose:i}=e,a=this.bodies[e.model+(t>r9?this.bodies.length/2:0)],o=a.n;o>=t9||(a.n++,this.m.makeRotationY(i.yaw).setPosition(i.x,0,i.z),a.mesh.setMatrixAt(o,this.m),a.paint.setXYZW(o,e.paint.r,e.paint.g,e.paint.b,+!!e.siren),a.state.setXYZW(o,e.roll,e.brake,+(e.blink===1||e.blink===2),+(e.blink===-1||e.blink===2)),this.blob.setMatrixAt(n++,this.m),e.loop&&this.flare.setMatrixAt(r++,this.m),e.siren&&(this.bar.visible=!0,this.bar.position.set(i.x,0,i.z),this.bar.rotation.y=i.yaw))}let a=this.bodies.length/2;for(let e=0;e<a;e++){let t=this.bodies[e],n=this.bodies[e+a];for(let e=0;e<t.n;e++)t.mesh.getMatrixAt(e,this.m),n.mesh.setMatrixAt(n.n+e,this.m)}for(let e of this.bodies){e.mesh.count=e.n;for(let t of[e.mesh.instanceMatrix,e.paint,e.state])t.needsUpdate=!0}this.blob.count=n,this.flare.count=r,this.blob.instanceMatrix.needsUpdate=this.flare.instanceMatrix.needsUpdate=!0}gap(e,t,n,r=1.9){let{loop:i,s:a,pose:o}=e;if(!i||Math.abs(t-o.x)>24||Math.abs(n-o.z)>24)return 1/0;let s=i.path.length;for(let o=3;o<=21;o+=1.2){let c=Math.floor(a+o);if(!i.closed&&c>=s-1)break;let[l,u]=i.path[c%s],[d,f]=i.path[(c+1)%s],p=Math.hypot(d-l,f-u)||1,m=l+(f-u)/p*e.shift,h=u-(d-l)/p*e.shift;if(Math.hypot(t-m,n-h)<r)return o+1.2}return 1/0}fromLeft(e,t,n,r,i,a,o,s){let[c,l]=C(e+n*14,t+r*14),u=e+n*14-c,d=t+r*14-l,f=e=>{let t=e.x-u,a=e.z-d,o=t*-r+a*n;return o>-i&&o<8&&Math.abs(t*n+a*r)<10&&Math.sin(e.yaw)*r-Math.cos(e.yaw)*n>.7},p=a!==void 0&&[0,3].some(e=>g(Math.round(d/200),Math.abs(n)>.7,a+e)===`go`);return this.cars.some(e=>e!==o&&(p||e.v>1)&&f(e.pose))||!!(s&&(p||this.playerMoves)&&f(s))}move(e,t,n,r,i){let{path:a,stops:o,closed:s}=t,l=a.length;if(!s&&e.s>l-3){e.gone=!0;return}let u=e=>s?(e%l+l)%l:Math.min(l-1,Math.max(0,e)),d=e=>{let t=Math.floor(e),n=e-t,r=a[u(t)],i=a[u(t+1)];return[r[0]+(i[0]-r[0])*n,r[1]+(i[1]-r[1])*n]},[f,p]=d(e.s),[m,h]=d(e.s+1),_=Math.hypot(m-f,h-p)||1,v=(m-f)/_,y=(h-p)/_,b=e.cruise,[x,S]=d(e.s+9),w=(x-f)*-y+(S-p)*v;if(Math.abs(w)>1&&(b=Math.min(b,6)),e.blink!==2&&s){let[t,n]=d(e.s+24),r=(t-f)*-y+(n-p)*v;e.blink=r>5?-1:+(r<-5)}if(!e.siren)for(let t of o){let a=s?(t.at-(e.s+2.3)+l)%l:t.at-(e.s+2.3);if(a>28||a<-.5||e.cleared===t.at)continue;let o=g(t.row,t.ns,r),u=t.lights&&c.row!==t.row;u&&(o===`go`||o===`slow`&&a<7)?e.waited=0:(b=Math.min(b,Math.sqrt(Math.max(0,a-.5)*2*3.2)),(!u||o===`stop`&&e.blink===-1&&!this.fromLeft(e.pose.x,e.pose.z,v,y,60,r,e,i))&&a<1.4&&e.v<.5&&(e.waited+=n,e.waited>1.1&&!(()=>{let[t,n]=C(e.pose.x,e.pose.z),r=e.pose.x-t,a=e.pose.z-n;return!u&&((this.playerMoves||e.waited<4.5)&&Math.hypot(i.x-r,i.z-a)<24||this.cars.some(t=>t!==e&&(t.cleared>=0||t.v>3)&&Math.hypot(t.pose.x-r,t.pose.z-a)<23))})()&&(e.cleared=t.at,e.waited=0)))}if(e.cleared>=0){let t=s?(e.s-e.cleared+l)%l:e.s-e.cleared;t>30&&t<60&&(e.cleared=-1)}if(this.works&&s){let t=this.works,n=t.ns?(t.z-e.pose.z)*t.dir:(t.x-e.pose.x)*t.dir;e.shiftTo=(t.ns?Math.abs(e.pose.x-t.x):Math.abs(e.pose.z-t.z))<5&&(t.ns?y:v)*t.dir>.9&&n<34&&n>-14?3.5:0}if(s){let[t,n]=C(e.pose.x,e.pose.z);Math.max(Math.abs(t),Math.abs(n))>19&&this.cars.some(t=>{if(!t.siren||Math.cos(t.pose.yaw-e.pose.yaw)<.7)return!1;let[n,r]=E(t.pose,e.pose.x,e.pose.z);return Math.abs(n)<12&&r>-6&&r<60})?(e.aside=!0,e.shiftTo=-.9,b=Math.min(b,e.shift<-.7?0:3)):e.aside&&(e.aside=!1,e.shiftTo=0)}e.shift+=Math.max(-1.9*n,Math.min(1.9*n,e.shiftTo-e.shift))*Math.min(1,e.v/4);let[T,D]=[i.x,i.z];b=Math.min(b,i9(this.gap(e,T,D)));for(let t of this.obstacles)b=Math.min(b,i9(this.gap(e,t.x,t.z,t.r+1.1)+2.4));e.siren||this.cars.forEach((t,n)=>{if(t===e)return;let r=this.gap(e,t.pose.x,t.pose.z);r<1/0&&!(n>this.cars.indexOf(e)&&this.gap(t,e.pose.x,e.pose.z)<1/0)&&(b=Math.min(b,i9(r)))}),e.stunned=Math.max(0,e.stunned-n),(e.stunned||e.hold||e.yields)&&(b=0);let O=Math.max(-9*n,Math.min(3*n,b-e.v));e.v=Math.max(0,e.v+O),e.brake+=(+(O<-1.2*n||e.v<.2)-e.brake)*Math.min(1,n*12),e.roll=(e.roll-e.v*n/.34)%(Math.PI*2),e.s=s?(e.s+e.v*n)%l:e.s+e.v*n;let[k,A]=d(e.s),[j,M]=d(e.s-1.4),[N,ee]=d(e.s+1.4),P=Math.hypot(N-j,ee-M)||1,te=(N-j)/P,ne=(ee-M)/P,re=Math.max(-.12,Math.min(.12,(e.shiftTo-e.shift)*.08));e.pose={x:k+ne*e.shift,z:A-te*e.shift,yaw:Math.atan2(-te,-ne)+re}}},s9=[{x:8.42,z:m-7.3,yaw:.02},{x:8.38,z:m+7,yaw:-.015}],c9=(e,t)=>e[0]===t[0]&&e[1]===t[1];function l9(e,t){let[n,r]=e[e.length-1];for(let i=1;i<=14;i++){let a=i/14,o=1-a;e.push([o*o*n+2*a*o*n+a*a*(n+9+2),o*o*r+2*a*o*t.z+a*a*t.z])}for(let r=n+9+3;r<t.x;r+=1)e.push([r,t.z]);return e}var u9=[{r:{...y.hall,x0:9},end:y.spot},{r:{...f.hall,x0:9},end:f.stall}],d9={x:-23,z:(ge.gate.z0+ge.gate.z1)/2,yaw:-Math.PI/2},f9=(()=>{let e=[],t=[0,-1],n=[0,-2],r=(i,a)=>{let o=a[a.length-1],s=a[a.length-2];if(a.length>3&&c9(o,t)&&!c9(s,n)){let t=(e=>e.slice(1,-1).map((t,n)=>{let r=e[n],i=e[n+2];return-Math.sign((t[0]-r[0])*(i[1]-t[1])-(t[1]-r[1])*(i[0]-t[0]))}))([...a,n]);t.filter(Boolean).length>1&&e.push({out:i,nodes:a.slice(1),turns:t})}else if(!(a.length>7))for(let[e,n]of[[1,0],[-1,0],[0,1],[0,-1]]){let c=[o[0]+e,o[1]+n];Math.abs(c[0])>1||c[1]>0||c[1]<-3||c9(c,s)||!c9(c,t)&&a.slice(1).some(e=>c9(e,c))||r(i,[...a,c])}};return r(-1,[t,[0,0]]),r(1,[[0,0],t]),e})();function p9(e=Math.random,t=-1){let n=Math.floor(e()*f9.length);n===t&&(n=(n+1)%f9.length);let{out:r,nodes:i,turns:a}=f9[n],o=r*p,s=d9.z-r*11,c=[];for(let e=d9.x;e<-14;e++)c.push([e,d9.z]);for(let e=0;e<18;e++){let t=e/18,n=1-t;c.push([n*n*-14+(2*t*n+t*t)*o,(n*n+2*t*n)*d9.z+t*t*s])}c.push(...l9(u([[0,s],...i.map(x),[0,y.door.z+11]],p,p),y.spot));let l=C7(c).map((e,t)=>({at:e.at,node:i[t],ns:e.ns,lights:e.lights,turn:a[t]})),d=[...l,{at:c.length-42}].map((e,t)=>{let n=t?l[t-1].at+40:0,r=e.at,i=null;for(let e=n;e<r&&i===null;e++){let[t,n]=c[e];wf.some(e=>e.ns?Math.abs(n-e.z)<.6&&Math.abs(t-e.x)<8:Math.abs(t-e.x)<.6&&Math.abs(n-e.z)<8)&&(i=e)}return{from:n,to:r,zebra:i}});return{way:n,path:c,start:d9,out:r,crossings:l,legs:d}}function m9(e,t,n=0){let r=e[Math.max(0,Math.floor(t))],i=e[Math.min(e.length-1,Math.floor(t)+1)],a=Math.hypot(i[0]-r[0],i[1]-r[1])||1,o=(i[0]-r[0])/a,s=(i[1]-r[1])/a;return{x:r[0]-s*n,z:r[1]+o*n,yaw:Math.atan2(-o,-s)}}function h9(e){let[t,n]=C(e.x,e.z),r=Math.abs(t)<Math.abs(n),i=-Math.sin(e.yaw),a=-Math.cos(e.yaw);return r?t*-Math.sign(a):n*Math.sign(i)}var g9=[`w1`,`w2`,`w3`,`w4`,`m1`,`m3`,`m4`,`m5`,`m6`,`m7`],_9=(e,t)=>Math.atan2(-(t[0]-e[0]),-(t[1]-e[1])),v9=11.2,y9=()=>{let e=new X(new Tm(.14,20,14),bb(new lh({roughness:.5}),`ball`,{both:`varying vec3 vB;`,vertex:`vB = position;`,albedo:`diffuseColor.rgb = abs(vB.x) < 0.028 || abs(vB.z) < 0.028 ? vec3(0.02) : vec3(0.75, 0.2, 0.04);`}));return e.castShadow=!0,e},b9=(e,t,n,r)=>d8(e,t,i=>{i.fillStyle=n,i.fillRect(0,0,e,t),i.fillStyle=i.strokeStyle=`#141414`,i.textAlign=`center`,r(i)}),x9=null;function S9(){if(x9)return x9;let e=new J,t=new l8;for(let[e,n]of[[-.9,0],[.9,0]])t.rod(e,0,n,.03,1.15,`#c9ccc9`,void 0,6);for(let e of[.55,.95])for(let n=0;n<8;n++)t.box(-1.2+n*.3,-.9+n*.3,e,e+.2,-.03,.03,n%2?`#f3f3ee`:`#ff5a1a`,{rough:.4,glow:.1});t.add(new Tm(1.1,14,8).scale(1,.55,1.3).translate(.1,0,-7),`#b59a6d`,{rough:1}),t.box(-.75,.75,.35,1.35,-14.6,-12.4,`#e0a21b`,{rough:.45}),t.box(-.6,.6,1.35,1.45,-14.4,-12.6,`#33363a`);for(let e of[-.75,.75])t.add(new Tm(.3,12,8).scale(.4,1,1).translate(e,.3,-13.5),`#17181a`);t.box(-.9,.9,.006,.012,-11.6,-8.8,`#14110e`),t.box(-1.05,1.05,.004,.02,-11.8,-11.6,`#7a6a52`),t.box(-1.05,1.05,.004,.02,-8.8,-8.6,`#7a6a52`),t.rod(-.55,0,15,.03,2.1,`#c9ccc9`,void 0,6),e.add(t.mesh());let n=new X(new wm(.95,.95).rotateZ(Math.PI/4).translate(-.55,2,15.05),h8(b9(512,512,`#ff6b12`,e=>{e.lineWidth=11,e.beginPath(),e.roundRect(14,14,484,484,26),e.stroke(),e.translate(256,256),e.rotate(Math.PI/4),m8(e,`ROAD`,0,-62,300,104,700),m8(e,`WORK`,0,42,400,104,700),m8(e,`AHEAD`,0,146,330,104,700)}),.4)),r=new X(new wm(1.7,.8).translate(0,1.65,.05),h8(b9(512,240,`#17181a`,e=>{let t=[...Array.from({length:9},(e,t)=>[92+t*41,120]),[130,82],[130,158],[168,44],[168,196]];for(let[n,r]of t)e.fillStyle=`#4a3208`,e.beginPath(),e.arc(n,r,19,0,7),e.fill(),e.fillStyle=`#ffb21e`,e.beginPath(),e.arc(n,r,14,0,7),e.fill()}),1.4));return e.add(n,r),x9=e}var C9=()=>{let e=new J;return e.add(y9(),S9()),e},w9={from:2.4,to:7.4,end:9},T9=(e,t,n)=>{let r=Math.min(1,Math.max(0,(e-t)/(n-t)));return r*r*(3-2*r)},E9=420,eS=9.8,tS=new uo,nS=new G,rS=new G(0,0,1),iS=[`#b3a24a`,`#b0a047`,`#b6a54e`,`#aea149`,`#b98f3e`,`#a19a43`].map(e=>new Y(e)),aS=class{group=new J;drops;list=Array.from({length:E9},()=>({at:new G,v:new G,size:0,live:!1,small:!1}));puddle;size={value:0};next=0;due=0;moving=!1;constructor(){this.drops=new ld(new Cm(1,1),bb(new lh({roughness:.28}),`sick`),E9),this.drops.frustumCulled=!1,this.drops.castShadow=!0,this.drops.visible=!1;for(let e=0;e<E9;e++)this.drops.setColorAt(e,iS[e%17==0?4:e%13==0?5:e%4]),this.hide(e);this.puddle=new X(new wm(1.5,1.5).rotateX(-Math.PI/2),bb(new lh({roughness:.22,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),`puddle`,{uniforms:{uSize:this.size},both:`varying vec2 vP;`,vertex:`vP = position.xz;`,head:`uniform float uSize;`,albedo:`
        float a = atan(vP.y, vP.x), r = length(vP * vec2(1.0, 0.82));
        float edge = uSize * (0.44 + 0.07 * sin(a * 3.0 + 1.0) + 0.05 * sin(a * 5.0 + 4.0) + 0.035 * sin(a * 11.0) + 0.02 * sin(a * 17.0 + 2.0)) - r;
        // What splashed further
        for (float i = 0.0; i < 9.0; i++) {
          float w = i * 2.4, d = uSize * (0.52 + 0.17 * fract(i * 0.618));
          edge = max(edge, uSize * (0.022 + 0.035 * fract(i * 0.37)) - length(vP - d * vec2(cos(w), sin(w))));
        }
        vec3 soft = texture2D(tNoise, vP * 0.35 + 0.3).rgb;
        float bits = texture2D(tNoise, vP * 0.9 + 0.7).r;
        diffuseColor.rgb = mix(vec3(0.5, 0.4, 0.09), vec3(0.4, 0.34, 0.075), smoothstep(0.35, 0.65, soft.r));
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.5, 0.21, 0.04), smoothstep(0.62, 0.66, bits));
        // Thicker in the middle than along the edge
        diffuseColor.rgb *= 0.72 + 0.28 * smoothstep(0.0, 0.07, edge);
        diffuseColor.a = smoothstep(0.0, 0.012, edge) * 0.96;`})),this.puddle.renderOrder=2,this.puddle.receiveShadow=!0,this.puddle.visible=!1,this.group.add(this.drops,this.puddle)}hide(e){tS.scale.setScalar(0),tS.position.set(0,-5,0),tS.updateMatrix(),this.drops.setMatrixAt(e,tS.matrix)}clear(){this.size.value=0,this.puddle.visible=!1,this.list.forEach((e,t)=>{e.live&&this.hide(t),e.live=!1}),this.drops.instanceMatrix.needsUpdate=!0}add(e,t,n,r){let i=this.list[this.next];this.next=(this.next+1)%E9,i.at.copy(e),i.v.copy(t),i.size=n,i.live=!0,i.small=r}update(e,t,n,r){this.due=t>.02?this.due+e*430*t:0;let i=e=>(Math.random()-.5)*e;for(;this.due>1;){this.due--;let a=this.due/t/430%e,o=.9+t*1.1;nS.set(r.x*o+i(.16),r.y*o+i(.12),r.z*o+i(.16)),nS.y-=eS*a,this.add(tS.position.copy(n).addScaledVector(nS,a),nS,.008+Math.random()**2*.013,!1)}let a=!1;this.list.forEach((t,n)=>{if(!t.live)return;if(a=!0,t.v.y-=eS*e,t.at.addScaledVector(t.v,e),t.at.y<.015){if(t.live=!1,this.hide(n),t.small)return;this.puddle.visible||(this.puddle.visible=!0,this.puddle.position.set(t.at.x,.014,t.at.z),this.puddle.rotation.y=Math.random()*6),this.size.value+=(1-this.size.value)*.0021,Math.random()<.16&&this.add(t.at.setY(.02),nS.set(i(1.5),.5+Math.random()*.9,i(1.5)),t.size*.45,!0);return}let r=t.v.length();tS.position.copy(t.at),tS.quaternion.setFromUnitVectors(rS,nS.copy(t.v).divideScalar(r)),tS.scale.set(t.size,t.size,t.size*(1+r*(t.small?.2:1.3))),tS.updateMatrix(),this.drops.setMatrixAt(n,tS.matrix)}),(a||this.moving)&&(this.drops.instanceMatrix.needsUpdate=!0),this.moving=this.drops.visible=a}},oS=15,sS=1.8,cS={active:!1,say:``,errors:0,allowed:oS,progress:0,report:null},lS=[`park`,`pull`,`stop`,`turn`],uS=[`left`,`nose`,`angled`,`garage`,`turn`,`uturn`,`side`,`slalom`,`reverse`,`eight`],dS=2,fS=2,pS=(ge.gate.z0+ge.gate.z1)/2,mS={x:42.2,z:-102.6,yaw:0},hS=[46.4,f.door.z],gS=[[45,f.door.z+1.2],[mS.x+1.75,mS.z-.3]],_S=(()=>{let{x:e,z:t}=mS,n=[],r=[e,t-7],i=[e-7.5,t-7];for(let a=0;a<=12;a++){let o=a/12,s=1-o;n.push([s*s*e+2*o*s*r[0]+o*o*i[0],s*s*t+(2*o*s+o*o)*i[1]])}for(let e=i[0]-1;e>-22;e--)n.push([e,pS+(i[1]-pS)*Math.max(0,(e-9)/(i[0]-9))]);return n})(),vS={x:-21.5,z:pS,yaw:Math.PI/2,half:2.2,long:3.6},yS=class{traffic;people;cones;state={...cS};route=p9();props=new J;space=null;curb=null;careful=!1;index=0;faults=[];praise=[];cool=new Map;happenings=[];task=null;queue=[];trips=[];run=new k;recent=new Set;passed=0;slowest=99;lead=0;asked=0;slow=0;said=new Set;clock=0;top=0;idle=0;wrong=0;hush=0;pulled=!1;stage=`street`;steps=0;lanes=0;signaled=!1;at=mS;constructor(e,t,n){this.traffic=e,this.people=t,this.cones=n}start(e){let t=Math.random,n=this.route.way;for(let r=0;r<120&&(this.stop(),this.route=p9(t,n),this.plan(t,e),!(e||this.queue.length>=(r<80?dS:1)&&this.happenings.length>1&&this.happenings.some(e=>e.h.name===`crosswalk`)));r++);if(this.recent=new Set([...this.queue.map(e=>e.kind),...this.trips.map(e=>`yard ${e.id}`)]),this.faults=[],this.praise=[],this.cool.clear(),this.said.clear(),this.index=this.passed=this.clock=this.top=this.idle=this.wrong=this.hush=this.lead=this.asked=this.slow=0,this.slowest=99,this.pulled=!1,this.steps=this.lanes=0,this.signaled=!1,!this.trips.length)return this.stage=`street`,this.state={...cS,active:!0},this.leaveYard();this.stage=`pickup`;let{examiner:r}=this.people;return r.ride=r.y=null,r.place(...hS,Math.PI/2),r.play(`idle`),this.state={...cS,active:!0,say:`Good to meet you. I’m your examiner today. One moment, I’ll get in.`},mS}plan(e,t){let{legs:n,crossings:r}=this.route,i=t=>t.map(t=>[e(),t]).sort((e,t)=>e[0]-t[0]).map(e=>e[1]);this.happenings=[],this.task=null,this.queue=[],this.trips=[];let a=e=>this.happenings.push({h:e,on:!1,over:!1}),o=(t,r=34,i=34,a=24)=>{let o=n[t],s=[];for(let e=o.from+(t?a:78);e<o.to-i;e++)(o.zebra===null||e>o.zebra+18||e<o.zebra-r)&&s.push(e);return s.length?s[Math.floor(e()*s.length)]:null},s=i(n.map((e,t)=>t)),l=e=>{let t=s.findIndex(t=>e(t));t>=0&&s.splice(t,1)},u=(e,t)=>{let n=i(e);return[...n.filter(e=>!this.recent.has(t+e)),...n.filter(e=>this.recent.has(t+e))]},d=t?lS.filter(e=>t.includes(e)):u(lS,``).slice(0,dS),f=1/0;if(d.includes(`turn`)){let e=r.map((e,t)=>t).filter(e=>e>0),t=e.reverse().find(e=>r[e].turn>0)??e[0];if(t){let{at:e}=r[t];r[t].turn=1,r[t].back=!0,this.queue.push({kind:`turn`,at:e,phase:`ask`,clock:0,from:[0,0],seen:0,yaw:m9(this.route.path,e-4).yaw}),f=e,s.splice(0,s.length,...s.filter(e=>e<t))}}(!t||t.includes(`crosswalk`))&&l(t=>{let r=n[t].zebra;return r===null||r<70?!1:(a(function(e,t){let n=[],r=t()<.6,i=t()<.35?2:1,a=!1,o=0,s=!1;return{name:`crosswalk`,at:e,early:95,begin(a){let o=m9(a.route.path,e),s=h9(o),c=[...g9].sort(()=>t()-.5);for(let e=0;e<i;e++){let i=a.people.actor(c[e]),l=N(o,(r?v9:-11.2)-s,e*.9-.3),u=N(o,(r?-12.2:12.2)-s,e*.9-.3);i.place(...l,_9(l,u)),i.play(t()<.4?`phone`:`idle`),n.push({who:i,delay:e*.5,from:l,to:u})}let[l,u]=a.route.path[e];a.traffic.clear(l,u,13,0)},update(t,i){let c=e-(i.index+2.3);if(!a)return c<Math.max(30,i.speed*2.6)&&(a=!0),c<-20;o+=t;let l=!1;for(let e of n){if(o<e.delay){l=!0;continue}let[n,r]=E(i.pose,e.who.x,e.who.z),a=i.speed>3&&r>-1&&r<2.4+i.speed*.62&&Math.abs(n)<4.4&&Math.abs(n)>1.2;Math.hypot(e.to[0]-e.who.x,e.to[1]-e.who.z)<.3?e.who.play(`idle`):(l=!0,a?e.who.play(`idle`):(e.who.step(t,...e.to,1.55),i.traffic.obstacles.push({x:e.who.x,z:e.who.z,r:.5})))}return!s&&c<-1.5&&(s=!0,n.some(t=>{let n=h9({x:t.who.x,z:t.who.z,yaw:m9(i.route.path,e).yaw});return r?n>-1&&n<9.6:n>-4&&n<9})?i.fault(`Didn’t stop for a person on the crosswalk`,!0):i.praise(`Gave way at the crosswalk`)),!l&&c<-12||c<-60},end(e){for(let t of n)e.people.dismiss(t.who)}}}(r,e)),!0)});for(let e of d.filter(e=>e!==`turn`))l(t=>{let n=null;for(let r=0;r<20&&n===null;r++){let r=o(t,50,e===`stop`?40:46);if(r===null)return!1;let i=m9(this.route.path,r),a=m9(this.route.path,r,8.35-h9(i));e!==`stop`&&[-7,0,7].some(e=>b(...N(a,0,e)))||(n=r)}if(n===null)return!1;let r=m9(this.route.path,n),i=m9(this.route.path,n,8.35-h9(r)),a={kind:e,at:n,phase:`ask`,clock:0,from:[0,0],seen:0,yaw:r.yaw};if(this.queue.push(a),e===`park`){let e={...i,half:1.3,long:3.45};this.traffic.clear(i.x,i.z,17,0);for(let e of[-7.1,7.1]){let[t,n]=N(i,0,e);this.traffic.parked.push(this.traffic.make({model:+(e>0),pose:{x:t,z:n,yaw:i.yaw}}))}a.space=e}else e===`pull`&&(a.space={...i,half:1.3,long:8.5},this.traffic.clear(i.x,i.z,34,0));return!0});this.queue.sort((e,t)=>e.at-t.at);let p=t?uS.filter(e=>t.includes(`yard ${e}`)):u(uS,`yard `).filter(e=>!(d.includes(`turn`)&&e===`uturn`)).slice(0,fS);this.trips=p.map(e=>({id:e,phase:`plan`,clock:0}));let m={runner:t=>function(e,t){let n=t()<.65,r=y9(),i=null,a=-1,o=[0,0],s=[0,0],c=!1,l=3,u=0,d=99;return{name:`runner`,at:e,early:110,begin(r){let a=m9(r.route.path,e),c=h9(a);o=N(a,12.4-c,0),s=N(a,-12-c,-1),l=(n?.85:0)+(12.4-c)/2.7,i=r.people.actor(i8([`m3`,`w2`,`m1`,`w4`],t)),i.place(...o,_9(o,s)),i.play(`idle`);let[u,d]=N(a,8.4-c,0);r.traffic.clear(u,d,3.6,0);let[f,p]=N(a,8.4-c,-4.4);r.traffic.clear(f,p,4,0),r.traffic.parked.push(r.traffic.make({model:1,pose:{x:f,z:p,yaw:a.yaw}}))},update(t,f){let p=e-(f.index+2.3);if(a<0){if(p<Math.max(16,f.speed*l)&&p>4)a=0,u=f.speed;else return p<-10}a+=t,d=Math.min(d,f.speed);let m=i;if(n){let e=Math.min(1,a/2.8),t=1-(1-e)*(1-e),n=Math.hypot(s[0]-o[0],s[1]-o[1])-3,[i,c]=[o[0]+(s[0]-o[0])*t*.86,o[1]+(s[1]-o[1])*t*.86];f.props.add(r),r.position.set(i,.14+Math.abs(Math.sin(a*7))*.5*(1-e),c),r.rotation.x=t*n/.14}if(a<(n?.85:0))return!1;let[h,g]=E(f.pose,m.x,m.z),_=Math.hypot(s[0]-m.x,s[1]-m.z),v=f.speed>3&&g>0&&g<2.4+f.speed*.5&&Math.abs(h)<4.2&&Math.abs(h)>1.2;return _>.3?(v?m.play(`idle`):m.step(t,...s,2.7),f.traffic.obstacles.push({x:m.x,z:m.z,r:.5})):m.play(`idle`),!c&&p<-1.5&&(c=!0,Math.abs(h)<3.2&&d>2?f.fault(`Didn’t stop for someone running into the street`,!0):d<u*.6&&f.praise(`Reacted in time to someone in the street`)),_<=.3&&p<-10||p<-60},end(e){i&&e.people.dismiss(i),e.props.remove(r)}}}(t,e),braker:t=>function(e,t){let n=null,r=-1;return{name:`braker`,at:e,early:75,begin(r){let{path:i}=r.route,a=Math.min(e-8,r.index+30),[o,s]=i[Math.floor(a)];r.traffic.clear(o,s,0,16);let c=i.slice(0,i.length-40);n=r.traffic.make({model:t()<.5?0:1,loop:{path:c,stops:C7(c),closed:!1},s:a,v:Math.max(7,r.speed),cruise:11}),r.traffic.cars.push(n)},update(t,i){if(!n||n.gone)return!0;let a=n.s-i.index;return r<0?(n.s>e&&a<30&&n.v>6?r=0:a>45?n.cruise=6.5:n.cruise=11,i.index>e+60):(r+=t,n.hold=r<2.4,n.hold&&n.v>0&&(n.v=Math.max(0,n.v-5*t)),r>3&&(n.cruise=14.5,r>3.2&&r-t<=3.2&&i.praise(`Kept a safe distance`)),r>5)},end(){n&&(n.hold=!1)}}}(t,e),puller:e=>function(e){let t=null,n=-1;return{name:`puller`,at:e,early:120,begin(n){let{path:r}=n.route,i=m9(r,e),a=h9(i),o=[];for(let t=0;t<16;t++){let n=t/15,i=n*n*(3-2*n),s=m9(r,e+t*.95,(8.4-a)*(1-i));o.push([s.x,s.z])}o.push(...r.slice(e+15,r.length-40));let[s,c]=N(i,8.4-a,2);n.traffic.clear(s,c,9.5,0),t=n.traffic.make({model:1,paint:new Y(`#e9e6df`),loop:{path:o,stops:C7(o),closed:!1},s:1.5,v:0,cruise:8,hold:!0}),n.traffic.cars.push(t)},update(r,i){if(!t||t.gone)return!0;let a=e-i.index;return n<0?(a<48&&(t.blink=1),a<Math.max(24,i.speed*2.1)&&(n=0),a<-5):(n+=r,t.hold=!1,a>6&&n<1.6&&(t.v=Math.max(t.v,2.6+n*1.4)),n>3&&(t.blink=0),n>5&&(t.cruise=13,i.praise(`Made room for a car that pulled out`)),n>5)},end(){t&&(t.hold=!1)}}}(e),works:e=>h9(m9(this.route.path,e-20))>4.5&&h9(m9(this.route.path,e))>4.5?function(e){let t=null;return{name:`works`,at:e,early:150,begin(n){let r=m9(n.route.path,e),i=h9(r),a=(e,t)=>N(r,e-i,t),[o,s]=a(6,6);n.traffic.clear(o,s,26,0);let c=S9();c.position.set(a(5.6,0)[0],0,a(5.6,0)[1]),c.rotation.y=r.yaw,n.props.add(c),n.cones.set([...Array.from({length:6},(e,t)=>a(7.2-t*.68,-11+t*2)),...Array.from({length:7},(e,t)=>a(3.75,2+t*2.7)),a(5,20.5),a(6.6,21.5)]),t=n.people.actor(`worker`);let l=a(5.4,3.2);t.place(...l,r.yaw+Math.PI),t.play(`wave`);let u=Math.cos(r.yaw),d=Math.abs(u)>.5;n.traffic.works={x:o,z:s,ns:d,dir:d?-Math.sign(u):-Math.sign(Math.sin(r.yaw))}},update(t,n){return e-n.index<60&&n.traffic.works&&n.index<e-58&&n.say(`Roadworks ahead. Move over when it’s clear.`),n.index>e+24&&n.index<e+26&&n.praise(`Passed the roadworks`),n.index>e+45},end(e){t&&e.people.dismiss(t),e.props.remove(S9()),e.traffic.works=null,e.cones.set([])}}}(e):null,siren:e=>function(e){let t=null,n=0,r=!1,i=!1,a=!1;return{name:`siren`,at:e,early:0,begin(e){let{path:n}=e.route,r=n.slice(0,n.length-40),i=Math.max(1,e.index-62);t=e.traffic.make({model:0,paint:new Y(`#ffffff`),siren:!0,loop:{path:r,stops:[],closed:!1},s:i,v:15,cruise:17,shift:3.5,shiftTo:3.5}),e.traffic.cars.push(t)},update(e,o){if(!t||t.gone)return!0;n+=e;let s=t.s-o.index;if(!r){let e=h9(o.pose)>5.7;e&&o.speed<.6&&(i=!0),(e||o.speed<2)&&(a=!0),(s>4||n>14)&&(r=!0,i?o.praise(`Pulled over for the police car`):a?o.fault(`Didn’t pull over and stop for the police car`):o.fault(`Ignored a police car with its siren on`,!0))}return n>13&&(t.shiftTo=7),s>90||n>26},end(){t&&(t.shiftTo=3.5)}}}(e)};for(let e of i((t??Object.keys(m)).filter(e=>m[e])))l(t=>{let n=e===`siren`?o(t,0,78,40):o(t,40,e===`works`?52:30),r=n===null?null:m[e](n,t);return r&&a(r),!!r});let h=r.filter(e=>e.lights&&e.at<f);if(h.length&&(t?t.includes(`blackout`):e()<.3)){let t=h[Math.floor(e()*h.length)];a(function(e,t){return{name:`blackout`,at:e,early:170,begin(){c.row=t},update:(t,n)=>n.index>e+40,end(){c.row=9}}}(t.at,t.node[1]))}}stop(){let e=this.scene({x:0,z:0,yaw:0},0,0,0);for(let t of this.happenings)t.on&&!t.over&&t.h.end(e);this.happenings=[],this.task=null,this.queue=[],this.trips=[],this.space=this.curb=null,this.careful=!1,c.row=9,this.traffic.reset(),this.cones.set([]),this.state={...cS}}scene(e,t,n,r){return{route:this.route,traffic:this.traffic,people:this.people,cones:this.cones,props:this.props,pose:e,speed:t,index:this.index,time:n,blink:r,say:e=>this.say(e),fault:(e,t)=>this.fault(e,t),praise:e=>{this.praise.includes(e)||this.praise.push(e)}}}say(e,t=4){e!==this.state.say&&(this.state={...this.state,say:e},this.hush=t)}fault(e,t=!1,n=9){(this.cool.get(e)??-1)>this.clock||this.state.report||(this.cool.set(e,this.clock+n),this.faults.push({text:e,critical:t,time:this.clock}),this.state={...this.state,errors:this.faults.length},(t||this.faults.length>oS)&&this.finish())}finish(){if(!this.state.active||this.state.report)return;let e=this.faults.some(e=>e.critical)||this.faults.length>oS;this.state={...this.state,progress:e?this.state.progress:1,say:``,report:{result:e?`fail`:`pass`,faults:this.faults,praise:this.praise,time:this.clock,mph:this.top}},this.space=null,this.careful=!1}update(e,t,n,r,i,a,o,s){let l=this.state;if(!l.active||l.report)return!1;let u=Math.abs(r),d=u*ie,{path:f,crossings:p}=this.route;if(this.stage===`pickup`)return this.board(e),this.state!==l;if(this.stage===`across`&&!this.trip)return this.clock+=e,this.over(n,u,a,o),this.state!==l;if(this.trip)return this.clock+=e,this.away(e,n,d,i.throttle!==0,o,s),this.state!==l;let[m,h]=w(f,n.x,n.z,Math.max(0,this.index-3),45);h<11&&(this.index=m),(u>.5||this.pulled)&&(this.clock+=e),this.top=Math.max(this.top,d),this.hush=Math.max(0,this.hush-e);let g=Math.round(this.index/f.length*40)/40;g!==this.state.progress&&(this.state={...this.state,progress:g}),this.pulled||(this.enter(n),!this.signaled&&Math.abs(n.x)<9.4&&(this.signaled=!0,i.blink!==this.route.out&&this.fault(`Pulled out without a signal`)),Math.abs(n.x)<8.4&&Math.abs(Math.cos(n.yaw))>.85&&(this.pulled=!0,this.say(`Good. The limit is 35. Signal 100 feet before every turn, and follow the road until I say otherwise.`)));let _=this.scene(n,u,t,i.blink);for(let t of this.happenings)if(!t.over&&(!t.on&&this.index>t.h.at-Math.max(t.h.early,0)&&(t.on=!0,t.h.begin(_)),t.on&&t.h.update(e,_)&&(t.over=!0,t.h.end(_)),this.state.report))return!0;this.task&&this.task.phase!==`done`||(this.task=this.queue.shift()??null),this.perform(e,n,u,r,i);let v=p[this.passed];if(v){let e=v.at-this.index,r=v.lights?c.row===v.node[1]?`The lights are out ahead. Treat it as a stop sign, then`:`At the lights,`:`At the stop sign,`,a=v.lights&&v.turn<0&&c.row!==v.node[1]?` If they’re red, stop first, then go when it’s clear.`:``,o=v.turn<0?`turn right.${a}`:v.back?`make a U-turn when it’s safe. Take the left lane, and drive to the middle before you turn.`:v.turn>0?`turn left.`:`go straight on.`;this.pulled&&e<88&&this.hush<=0&&!this.said.has(`c${this.passed}`)&&this.task?.phase!==`do`&&this.task?.phase!==`back`&&(this.said.add(`c${this.passed}`),this.asked=e,this.say(`${r} ${o}`)),this.lead=v.turn&&i.blink===v.turn?Math.max(this.lead,e):0,e<7.5&&e>-1.5&&(this.slowest=Math.min(this.slowest,u)),e<-1.2&&h<9&&this.cross(v,t,n,i.blink)}else this.index>f.length-128&&!this.said.has(`end`)&&this.hush<=0&&this.task?.phase!==`do`&&(this.said.add(`end`),this.say(`LA Customs is coming up on the right. Signal and turn in.`));this.rules(n,u,a,o,s);let[y,b]=C(n.x,n.z),x=Math.max(Math.abs(y),Math.abs(b))>22&&Math.min(Math.abs(y),Math.abs(b))<9.7;return this.wrong=this.pulled&&x&&h9(n)<-.7&&u>2&&h>3&&!this.turning?this.wrong+e:0,this.wrong>1.3&&this.fault(`Drove on the wrong side of the road`,!0),this.hesitate(e,t,n,u,i.throttle),h>17&&u<14&&!this.careful&&!this.turning&&this.detour(n),this.state!==l}rules(e,t,n,r,i){let a=t*ie;a>=45?this.fault(`Drove 10 mph over the speed limit`,!0):a>39&&this.fault(`Drove over the speed limit`,!1,10),t>.8&&!T(e.x,e.z,.1)&&![...h,O].some(t=>d(t,e.x,e.z,1))?this.fault(`Drove on the sidewalk`,!0):n&&t>.8&&this.fault(`Touched the curb`,!1,7),r?.what===`car`&&r.speed>.6&&this.fault(`Hit another car`,!0),r?.what===`person`&&this.fault(`Hit a person`,!0),i&&this.fault(`Hit a cone`,!0);for(let n of this.people.near(e.x,e.z)){let[r,i]=E(e,n.x,n.z),[a,o]=C(n.x,n.z);t>2.6&&i>0&&i<3.4&&Math.abs(r)<1.7&&(Math.abs(a)<9.4||Math.abs(o)<9.4)&&this.fault(`Drove at a person on the road`,!0)}}cross(e,t,n,r){let{slowest:i,lead:a,asked:o}=this,s=i<.45,l=e.node[1],u=c.row===l;this.passed++,this.slowest=99,this.lead=this.asked=0,!e.lights&&!s&&this.fault(i>sS?`Ran a stop sign`:`Rolled through a stop sign`,i>sS),e.lights&&u&&!s&&this.fault(`Didn’t stop at lights that were out`,i>sS),e.lights&&!u&&g(l,e.ns,t)===`stop`&&(e.turn>=0||i>sS?this.fault(`Ran a red light`,!0):s?this.traffic.fromLeft(n.x,n.z,-Math.sin(n.yaw),-Math.cos(n.yaw),18)&&this.fault(`Turned right on red in front of another car`):this.fault(`Turned right on red without a full stop`)),e.turn&&r!==e.turn?this.fault(e.back?`Made a U-turn without a signal`:`Turned ${e.turn<0?`right`:`left`} without a signal`):e.turn&&a<27&&o>45&&this.fault(`Signaled less than 100 feet before the turn`);let d=h9(n);e.turn>0&&d>4.2&&this.fault(`${e.back?`Made a U-turn`:`Turned left`} from the wrong lane`,!0),e.turn<0&&d<3&&this.fault(`Turned right from the wrong lane`,!0)}hesitate(e,t,n,r,i){let a=this.route.crossings[this.passed],o=a?a.at-this.index:99,s=a&&o<34&&(a.lights?g(a.node[1],a.ns,t)!==`go`:o<4),c=(e,t,r)=>{let[i,a]=E(n,e,t);return a>0&&a<r&&Math.abs(i)<7},l=!this.pulled||s||this.careful||this.task&&this.task.phase!==`done`&&this.task.phase!==`ask`||this.traffic.cars.some(e=>c(e.pose.x,e.pose.z,18)||e.siren)||this.traffic.obstacles.some(e=>c(e.x,e.z,22))||this.people.near(n.x,n.z,22).some(e=>c(e.x,e.z,20)&&Math.min(...C(e.x,e.z).map(Math.abs))<10.8);this.idle=r<.4&&!i&&!l?this.idle+e:0;let u=this.route.crossings[this.passed-1],d=o>60&&(!u||this.index-u.at>60)&&this.index>60&&this.index<this.route.path.length-110;this.slow=d&&!l&&r>=.4&&r*2.237<25?this.slow+e:0,this.slow>9&&(this.slow=0,this.fault(`Drove too slowly`,!1,20)),this.idle>8&&(this.idle=0,this.fault(`Stood still without a reason`,!1,12),this.say(`It’s clear. Drive on, please.`))}detour(e){this.fault(`Missed the way`,!1,20),this.state.report||(this.reroute(e),this.say(`That wasn’t the way I asked for. No problem, I’ll take you back to the route.`))}reroute(e){let{door:t,spot:n}=y,r=l9(S(e.x,e.z,e.yaw,{x:9,z:t.z+11}),n),i=this.route,a=this.scene(e,0,0,0);for(let e of this.happenings)e.over||=(e.on&&e.h.end(a),!0);this.task=null,this.queue=[],this.space=this.curb=null,this.route={...i,path:r,crossings:bS(r),legs:[]},this.index=this.passed=0,this.said.clear(),this.slowest=99}get boarding(){return this.state.active&&this.stage===`pickup`}board(e){let{examiner:t}=this.people,n=gS[this.steps];t.step(e,...n,1.75)>.15||++this.steps<gS.length||(this.stage=`across`,this.say(`Thanks for picking me up. First the training yard, straight across the avenue. Go when it’s clear.`))}yielded(e,t){this.traffic.cars.some(n=>{let{x:r,z:i,yaw:a}=n.pose,o=-Math.cos(a),s=(e.z-i)*o;return Math.sign(r)===t&&Math.abs(r)<9&&Math.abs(o)>.8&&n.v>4&&s>0&&s<n.v*1.5})&&this.fault(`Pulled out in front of another car`)}enter(e){let t=this.stage===`street`?-1:1;this.lanes===0&&e.x*t<9.4&&(this.lanes=1,this.yielded(e,t)),this.lanes===1&&e.x*t<.4&&(this.lanes=2,this.yielded(e,-t))}over(e,t,n,r){let[,i]=w(_S,e.x,e.z),a=t*ie;if(this.at=e,this.enter(e),this.top=Math.max(this.top,a),this.rules(e,t,n,r,0),this.state.report)return;let o=i>26;o&&this.fault(`Missed the way`,!1,20),(o||d(ge.lot,e.x,e.z)&&e.x<-18)&&(this.stage=`yard`,this.trips[0].phase=`go`)}get trip(){return this.trips.find(e=>e.phase===`go`||e.phase===`drive`||e.phase===`back`)}get following(){return this.trips.find(e=>e.phase===`plan`)}get place(){return this.stage===`street`?m9(this.route.path,Math.max(1,this.index-2)):this.stage===`pickup`?mS:m9(_S,Math.max(0,w(_S,this.at.x,this.at.z)[0]-2))}get move(){let e=this.trip;return!this.state.active||this.state.report||!e?null:e.phase===`go`?`yard`:e.phase===`back`&&e.clock>1.6?this.following?`yard`:`street`:null}get yard(){let e=this.trip;return this.state.active&&e&&e.phase!==`go`?this.run.drill:null}enterYard(){let e=this.trip;return e.phase===`back`&&(e.phase=`over`,e=this.following),e.phase=`drive`,e.clock=0,this.run.start(e.id),this.careful=this.run.drill.careful,this.state={...this.state,say:this.run.drill.brief},this.run.drill}leaveYard(){return this.trip&&(this.trip.phase=`over`),this.careful=!1,this.stage=`street`,this.signaled=!1,this.lanes=this.idle=this.slow=0,this.traffic.clear(0,pS,13,30),this.say(`Now the road. Signal ${this.route.out>0?`left`:`right`}, let the traffic pass, and turn ${this.route.out>0?`left`:`right`} out of the gate.`,3),this.route.start}away(e,t,n,r,i,a){let o=this.trip,{drill:s}=this.run,c=s.name.toLowerCase();if(o.clock+=e,o.phase!==`drive`||(this.run.step(e,t,n,r,a),a&&this.fault(`Hit a cone: ${c}`,!1,2),i?.what===`car`&&i.speed>.4&&this.fault(`Hit a parked car: ${c}`,i.speed>2,3),this.state.report))return;let l=e=>{o.phase=`back`,o.clock=0,this.say(e)};this.run.state.done?(this.praise.push(`${s.name}${this.run.state.hits?``:` without touching anything`}`),l(this.following?`Good, that’s it. One more in here.`:`Good, that’s it. Now let’s go out on the road.`)):d(ge.lot,t.x,t.z,2)?o.clock>s.par[1]*2+25&&(this.fault(`Took too long: ${c}`),l(`Let’s leave it there and carry on.`)):(this.fault(`Left the practice yard: ${c}`),l(`We weren’t finished, but let’s carry on.`))}perform(e,t,n,r,i){let a=this.task;if(!a||a.phase===`done`)return;let o=a.at-this.index;a.clock+=e;let s=e=>{a.phase=`done`,this.careful=!1,this.space=this.curb=null,e&&!this.praise.includes(e)&&this.praise.push(e),this.hush=0};if(a.phase===`back`){if(a.kind===`pull`){let[e,n]=E({...t,x:a.from[0],z:a.from[1]},t.x,t.z);n<-13?(h9(t)<7.75?this.fault(`Backed up more than 3 feet from the curb`):Math.abs(e)>.7?this.fault(`Didn’t keep straight while reversing`):this.praise.push(`Reversed in a straight line`),a.kind=`park`,a.clock=0,this.careful=!1,this.say(`That’s far enough. Signal left and pull out when it’s clear.`,6)):(n>4||a.clock>50)&&(this.fault(`Didn’t reverse when asked`),s())}else h9(t)<6.6&&r>1&&(i.blink!==1&&this.fault(`Pulled out without a signal`),s())}else if(a.kind===`turn`){if(a.phase===`ask`&&o<14&&(a.phase=`do`,a.clock=0),a.phase!==`do`)return;let e=Math.abs(Math.atan2(Math.sin(t.yaw-a.yaw),Math.cos(t.yaw-a.yaw))),[n,r]=C(t.x,t.z);e>2.75&&h9(t)>.8&&Math.max(Math.abs(n),Math.abs(r))>17?(this.praise.push(`Turned the car around`),s(),this.reroute(t),this.say(`Well done. Carry on until I say otherwise.`)):(o<-48||a.clock>75)&&(this.fault(`Didn’t turn around when asked`),this.say(`Never mind. Follow the road.`),e>.8&&this.reroute(t),s())}else if(a.kind===`park`){let r=a.space;if(a.phase===`ask`&&o<62&&(a.phase=`do`,a.clock=0,this.space=r,this.say(`Park in the marked space on the right. Pull up beside the car in front of it, then reverse in.`)),a.phase!==`do`)return;let i=Math.hypot(t.x-r.x,t.z-r.z);this.careful=i<13&&n<3.4,n<.1&&de(t,r)?(a.seen+=e,a.seen>.6&&(a.phase=`back`,this.space=null,this.careful=!1,this.praise.push(`Parked in the space`),this.say(`Nicely done. Signal and pull out again when it’s clear.`,6))):a.seen=0,o<-30&&(this.fault(`Didn’t park where the examiner asked`),s()),a.clock>95&&(this.fault(`Took too long to park`),this.say(`Let’s leave it there. Drive on when it’s clear.`),s())}else if(a.kind===`pull`){if(a.phase===`ask`&&o<48&&(a.phase=`do`,a.clock=0,this.curb=a.space,this.say(`Pull over to the right and stop at the marked curb, please.`)),a.phase!==`do`)return;let[,r]=E(a.space,t.x,t.z),c=Math.abs(r)<a.space.long;n<.1&&h9(t)>7.3&&!c&&r<0&&a.clock>2&&this.hush<=0&&this.say(`A little further, please. Stop where the curb is marked.`,5),n<.1&&h9(t)>7.3&&c?(a.seen+=e,a.seen>.7&&(i.blink!==-1&&this.fault(`Pulled over without a signal`),a.phase=`back`,a.clock=0,a.from=[t.x,t.z],this.careful=!0,this.curb=null,this.say(`Now reverse in a straight line along the curb for about three car lengths.`,6))):a.seen=0,(o<-34||a.clock>40)&&(this.fault(`Didn’t pull over when asked`),s())}else{if(a.phase===`ask`&&o<74&&(a.phase=`do`,a.clock=0,this.say(`In a moment I’ll say stop. When I do, stop the car as fast as you safely can.`,3)),a.phase!==`do`)return;if(!a.seen&&o<0&&n>6&&a.clock>3&&(a.seen=1,a.clock=0,a.from=[t.x,t.z],this.say(`Stop!`,5)),!a.seen&&o<-26&&s(),a.seen===2){let t=a.clock-e;a.clock>w9.from&&t<=w9.from&&this.say(`Bleeeurgh!`,9),a.clock>w9.to+.5&&t<=w9.to+.5&&this.say(`Oh. Oh, that’s better.`,9),a.clock>w9.end&&(this.say(`Sorry about that. It was the breakfast burrito, not your driving. Go on when it’s clear.`,6),s(),this.hush=6);return}if(a.seen&&n<.2){let e=Math.hypot(t.x-a.from[0],t.z-a.from[1]);if(e>24?this.fault(`Too slow in the emergency stop`):this.praise.push(`Emergency stop in ${Math.round(e*3.28)} feet`),this.state.report)return;this.say(e>24?`You need to react faster than that. And I… oh no. One second.`:`Good stop. Very… sudden. Oh no. One second.`,9),a.seen=2,a.clock=0;return}a.seen&&a.clock>4.5&&n>3&&(this.fault(`Ignored the emergency stop`),s())}}get maneuvering(){return this.state.active&&!this.state.report&&(this.task?.phase===`do`||this.task?.phase===`back`)}get ill(){let e=this.task;return this.maneuvering&&e?.kind===`stop`&&e.seen===2?e.clock:null}get turning(){return this.task?.kind===`turn`&&this.task.phase===`do`}get target(){return this.stage===`across`&&!this.trip?vS:this.space??this.curb}get guide(){return this.space?A(this.space):null}},bS=e=>C7(e).map(t=>{let n=m9(e,t.at-6),r=m9(e,Math.min(e.length-2,t.at+42)),i=Math.sin(r.yaw-n.yaw);return{at:t.at,node:[Math.round(e[t.at][0]/160),t.row],ns:t.ns,lights:t.lights,turn:i>.5?1:i<-.5?-1:0}}),xS=[{name:`Golden hour`,zenith:`#4a72a8`,mid:`#9db4cb`,horizon:`#f3d2b0`,sun:`#ffdcb6`,fog:`#cfc4ba`,ground:`#746a5e`,sunPower:5.2,sky:1,elevation:25,heading:-58,night:.04,exposure:1,haze:.5,clouds:.5,wet:0},{name:`Afternoon`,zenith:`#3f75b3`,mid:`#86b0d6`,horizon:`#d9e1e4`,sun:`#fff0d8`,fog:`#c6d0d6`,ground:`#857b6e`,sunPower:5.4,sky:1.05,elevation:48,heading:-120,night:0,exposure:.72,haze:.42,clouds:.42,wet:0},{name:`Sunset`,zenith:`#3a5590`,mid:`#9a9bb6`,horizon:`#ffb574`,sun:`#ffa866`,fog:`#c9a797`,ground:`#4d4144`,sunPower:3.6,sky:.95,elevation:7,heading:-34,night:.3,exposure:1.02,haze:.6,clouds:.62,wet:0},{name:`Night`,zenith:`#05091c`,mid:`#0d1838`,horizon:`#3a3560`,sun:`#7f95d8`,fog:`#171d3a`,ground:`#0d0f18`,sunPower:.28,sky:.8,elevation:42,heading:30,night:1,exposure:1.25,haze:.7,clouds:.3,wet:.35},{name:`Rain`,zenith:`#5c6a7a`,mid:`#8794a1`,horizon:`#b4bcc2`,sun:`#dfe6ee`,fog:`#98a4ae`,ground:`#3f4348`,sunPower:.5,sky:.95,elevation:50,heading:-80,night:.42,exposure:.9,haze:1.5,clouds:1,wet:1},{name:`Morning`,zenith:`#5585bd`,mid:`#a9c6db`,horizon:`#ffe2bd`,sun:`#ffe0b0`,fog:`#dcd9d2`,ground:`#6e675f`,sunPower:4.4,sky:1.05,elevation:22,heading:62,night:0,exposure:.84,haze:.6,clouds:.35,wet:.2}],SS=[`zenith`,`mid`,`horizon`,`sun`,`fog`,`ground`],CS=[`sunPower`,`sky`,`night`,`exposure`,`haze`,`clouds`,`wet`],wS=(e,t)=>{let n=pi.degToRad(e.elevation),r=pi.degToRad(e.heading);return t.set(Math.sin(r)*Math.cos(n),Math.sin(n),-Math.cos(r)*Math.cos(n))},TS=xS.map(e=>({...Object.fromEntries(SS.map(t=>[t,new Y(e[t])])),...Object.fromEntries(CS.map(t=>[t,e[t]])),sunDir:wS(e,new G)})),ES=(e=0)=>{let t=TS[e];return{...t,...Object.fromEntries(SS.map(e=>[e,t[e].clone()])),sunDir:t.sunDir.clone()}};function eC(e,t,n,r){let i=TS[e],a=TS[t];for(let e of SS)r[e].lerpColors(i[e],a[e],n);for(let e of CS)r[e]=pi.lerp(i[e],a[e],n);r.sunDir.lerpVectors(i.sunDir,a.sunDir,n).normalize()}var tC=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),nC=.59,rC=.92,iC=/^(w\d+|medic|instructor|desk)$/,aC=new G,oC=new G,sC=new G,cC=new G,lC=new mi,uC=new mi;function dC(e,t){e.quaternion.premultiply(e.parent.getWorldQuaternion(uC).invert().multiply(t).multiply(e.parent.getWorldQuaternion(new mi))),e.updateMatrixWorld(!0)}function fC(e,t,n){e.getWorldPosition(aC),dC(e,lC.setFromUnitVectors(t.getWorldPosition(oC).sub(aC).normalize(),sC.copy(n).sub(aC).normalize()))}function pC(e,t,n,r,i){let a=e.getWorldPosition(new G),o=t.getWorldPosition(oC),s=a.distanceTo(o),c=o.distanceTo(n.getWorldPosition(sC)),l=cC.copy(r).sub(a),u=Math.min(l.length(),(s+c)*.995);l.normalize();let d=(s*s-c*c+u*u)/(2*u),f=Math.sqrt(Math.max(0,s*s-d*d)),p=i.clone().addScaledVector(l,-i.dot(l)).normalize(),m=a.clone().addScaledVector(l,u);fC(e,t,a.addScaledVector(l,d).addScaledVector(p,f)),fC(t,n,m)}var mC=class{role;clips;object=new J;sex;x=0;z=0;yaw=0;y=null;standIn=!1;ride=null;mouth=new G;facing=new G;shift=new G;bones={};still=[];mixer;actions=new Map;now;doing=``;constructor(e,t,n){this.role=e,this.clips=n,this.sex=iC.test(e)?`f`:`m`;let r=d3(t);r.rotation.y=Math.PI,r.traverse(e=>{if(e.isBone&&(this.bones[e.name.replace(`Bip01_`,``)]=e),!e.isSkinnedMesh)return;let t=e;t.castShadow=t.receiveShadow=!0,t.boundingSphere=new oc(new G(0,.9,0),2)}),this.object.add(r),this.mixer=new o1(r),this.play(`idle`),this.mixer.update(Math.random()*4)}play(e,t=0){let n=this.clips.has(`${e}_${this.sex}`)?`${e}_${this.sex}`:this.clips.has(`${e}_m`)?`${e}_m`:`${e}_f`,r=this.clips.get(n);if(!r)return;let i=this.actions.get(n);i||((i=this.mixer.clipAction(r.clip)).setLoop(nr,1/0),this.actions.set(n,i)),i.timeScale=t&&r.speed?t/r.speed:1,this.doing!==n&&(this.doing=n,i.reset().play(),this.now&&this.now.crossFadeTo(i,.28,!1),this.now=i)}place(e,t,n){this.x=e,this.z=t,this.yaw=n,this.sync(1)}step(e,t,n,r){let i=t-this.x,a=n-this.z,o=Math.hypot(i,a);if(o>.02){this.yaw+=tC(this.yaw,Math.atan2(-i,-a))*Math.min(1,e*7);let t=Math.min(o,r*e);this.x+=i/o*t,this.z+=a/o*t}return this.play(r>2.1?`run`:`walk`,r),Math.max(0,o-r*e)}face(e,t){this.yaw+=tC(this.yaw,t)*Math.min(1,e*5)}update(e){for(let[e,t]of this.still)e.quaternion.copy(t);this.still.length=0,this.mixer.update(e),this.sync(this.ride?1:Math.min(1,e*12)),this.object.scale.setScalar(this.ride?rC:1),this.ride?.sick||this.shift.set(0,0,0),this.ride&&this.sitIn(this.ride)}sitIn({cabin:e,driving:t,steer:n,look:r,sick:i}){let a=this.bones,{object:o}=this,s=t=>nC+(t-e.hip[0])/rC,c=s(e.floor+.1);for(let e of[`Spine`,`Spine1`,`Neck`,`Head`,`L_UpperArm`,`L_Forearm`,`L_Hand`,`R_UpperArm`,`R_Forearm`,`R_Hand`,`L_Thigh`,`L_Calf`,`R_Thigh`,`R_Calf`])a[e]&&this.still.push([a[e],a[e].quaternion.clone()]);i&&o.position.sub(this.shift),o.updateMatrixWorld(!0);let l=new G(1,0,0).applyQuaternion(o.quaternion),u=new G(0,1,0),d=(e,t,n)=>o.localToWorld(new G(e,t,n)),f=(e,t,n)=>new G(e,t,n).applyQuaternion(o.quaternion),p=1-(i?.out??0);dC(a.Spine,new mi().setFromAxisAngle(l,(e.lean-.12)*p)),dC(a.Neck,new mi().setFromAxisAngle(l,-(e.lean-.12)*.8*p)),dC(a.Head,new mi().setFromAxisAngle(u,r*p)),i&&this.leanOut(e,i,l,u,d,s);let m=nC-c,h=Math.sqrt(Math.max(.1,.73**2-m*m));for(let[r,i]of[[`L`,-1],[`R`,1]]){if(pC(a[`${r}_Thigh`],a[`${r}_Calf`],a[`${r}_Foot`],d(i*.11,c,-h-(t&&i>0?.03:0)),f(i*.15,1,-.2)),!t)continue;let o=i*.165;pC(a[`${r}_UpperArm`],a[`${r}_Forearm`],a[`${r}_Hand`],d(o*Math.cos(n)-.05*Math.sin(n),s(e.wheel[0])+o*Math.sin(n)+.05*Math.cos(n),(e.wheel[1]-e.hip[1])/rC+.08),f(i*.5,-1,.1)),dC(a[`${r}_Hand`],new mi().setFromAxisAngle(l,-.8))}}leanOut(e,{out:t,gag:n,heave:r},i,a,o,s){let c=this.bones,{object:l}=this,u=-Math.sign(e.x),d=t=>u*(t-Math.abs(e.x))/rC,[f,p]=e.sill,m=o(d(p+.1),s(f+.13-r*.03),-.1),h=[[`L`,-1],[`R`,1]].map(([e,t])=>[e,o(d(p-.05),s(f+.05),-.16+t*u*.17)]),g=e=>new mi().setFromAxisAngle(a,-u*1.3*t*e),_=g(1),v=i.clone().applyQuaternion(_);dC(c.Spine,g(.5)),dC(c.Spine1,g(.5));let y=new mi().setFromAxisAngle(v,-t*(.85+r*.1)-n*.22),b=new mi().setFromAxisAngle(v,-t*(.1+r*.16)-n*.15);dC(c.Spine,y),dC(c.Neck,b),this.shift.copy(m).sub(c.Head.getWorldPosition(new G)).multiplyScalar(t),l.position.add(this.shift),l.updateMatrixWorld(!0),_.premultiply(y).premultiply(b),this.facing.set(0,-.12,-1).applyQuaternion(l.quaternion).applyQuaternion(_).normalize(),c.Head.getWorldPosition(this.mouth).addScaledVector(this.facing,.115).add(new G(0,.035,0).applyQuaternion(_));let x=(e,t,n,r)=>{n>.01&&pC(c[`${e}_UpperArm`],c[`${e}_Forearm`],c[`${e}_Hand`],c[`${e}_Hand`].getWorldPosition(new G).lerp(t,n),r)},S=Math.min(1,t*1.4),C=i.clone().multiplyScalar(u*.75).setY(-.66).normalize(),w=i.clone().multiplyScalar(-u*.66).setY(-.75).normalize(),T=new mi().setFromRotationMatrix(new q().makeBasis(C,w,new G().crossVectors(C,w)));for(let[e,t]of h){x(e,t,S,i.clone().multiplyScalar(-u*.8).setY(-.6));let n=c[`${e}_Hand`];dC(n,new mi().slerp(T.clone().multiply(n.getWorldQuaternion(new mi).invert()),S))}x(u>0?`L`:`R`,this.mouth.clone().addScaledVector(this.facing,.03).setY(this.mouth.y-.07),n,new G(0,-1,0))}sync(e){let t=this.object,n=this.y??s(this.x,this.z);t.position.set(this.x,t.position.y+(n-t.position.y)*e,this.z).add(this.shift),t.rotation.y=this.yaw}},hC=12.6,gC=145,_C=135,vC=class{assets;group=new J;paths=function(){let e=[],t=new Map,n=(n,r,i)=>{t.set(n,e.length),e.push({x:r,z:i,ways:[]})},r=(n,r,i,a=0,o=0)=>{let s=t.get(n),c=t.get(r);s!==void 0&&c!==void 0&&(e[s].ways.push({to:c,kind:i,row:a,col:o}),e[c].ways.push({to:s,kind:i,row:a,col:o}))};for(let e of rp)for(let t of l)for(let r of[-1,1])for(let i of[-1,1])n(`${e}|${t}|${r}|${i}`,e*160+r*hC,t*200+i*hC);for(let e of rp)for(let t of[-1,1])ne.forEach((i,a)=>{n(`a${e}|${a}|${t}`,e*160+t*hC,i),r(`${e}|${-a}|${t}|-1`,`a${e}|${a}|${t}`,`pavement`),r(`a${e}|${a}|${t}`,`${e}|${-a-1}|${t}|1`,`pavement`)});for(let e of l)for(let t of[-1,1])Cf.forEach((i,a)=>{n(`s${e}|${a}|${t}`,i,e*200+t*hC),r(`${a-1}|${e}|1|${t}`,`s${e}|${a}|${t}`,`pavement`),r(`s${e}|${a}|${t}`,`${a}|${e}|-1|${t}`,`pavement`)});for(let e of rp)for(let t of l)for(let n of[-1,1])r(`${e}|${t}|-1|${n}`,`${e}|${t}|1|${n}`,`avenue`,t,e),r(`${e}|${t}|${n}|-1`,`${e}|${t}|${n}|1`,`street`,t,e);for(let e of rp)ne.forEach((t,n)=>r(`a${e}|${n}|-1`,`a${e}|${n}|1`,`open`));for(let e of l)Cf.forEach((t,n)=>r(`s${e}|${n}|-1`,`s${e}|${n}|1`,`open`));return e}();rand=r8(4242);walkers=[];staff=[];actors=[];examiner;instructor;driver;active;constructor(e,t){this.assets=e;for(let[t,n]of e.people)this.dress(t,n);this.examiner=this.hire(`examiner`),this.instructor=this.hire(`instructor`),this.driver=this.hire(`m2`);for(let e of[this.examiner,this.instructor,this.driver])e.object.visible=!1;this.active=t;let n=[`w1`,`m1`,`w2`,`m2`,`m3`,`w4`,`m4`,`w3`,`m5`,`m6`,`m7`,`w5`,`m8`,`w6`,`m9`,`w7`,`m10`,`w8`,`m11`,`w9`,`m12`,`w10`,`m13`,`medic`,`guard`];for(let e=0;e<t;e++){let t=n[e%n.length];this.walkers.push({role:t,who:this.hire(t),from:0,to:0,kind:`pavement`,row:0,col:0,side:0,pace:1.3,waiting:!1,rest:0})}}dress(e,t){t.traverse(t=>{if(!t.isMesh)return;let n=t.material;t.material=bb(new lh({map:n.map,normalMap:n.normalMap,roughness:.8}),`person`,{light:`reflectedLight.indirectDiffuse *= 0.7 + 0.3 * smoothstep(0.0, 1.2, vW.y); reflectedLight.directDiffuse += diffuseColor.rgb * uSun * uSunPower * 0.05 * pow(1.0 - max(dot(N, normalize(cameraPosition - vW)), 0.0), 3.0);`}),t.name=e})}has(e){return this.assets.people.has(e)}arrive(e,t){this.dress(e,t),this.assets.people.set(e,t),e===`instructor`&&(this.group.remove(this.instructor.object),this.instructor=this.hire(e),this.instructor.object.visible=!1)}open(){let e=(e,t,n,r,i)=>{let a=this.hire(e);return a.place(t,n,r),a.play(i),this.staff.push(a),a};e(`desk`,62.5,f.door.z+.2,Math.PI/2,`idle`),e(`instructor`,53.6,-97.6,Math.PI*.8,`talk`),e(`w3`,54.9,-99.4,-Math.PI*.25,`idle`),e(`m6`,52.6,-100.2,Math.PI*.02,`look`);for(let[t,n]of[[`w6`,53.3],[`m9`,55.3]]){let r=e(t,n,-103.7,0,`sit`);r.y=.02,r.place(n,-103.7,0)}for(let[t,n]of[[`m10`,-122.3],[`w8`,-119.3]]){let r=e(t,61.78,n,-Math.PI/2,`sit`);r.y=.02,r.place(61.78,n,-Math.PI/2)}e(`mechanic`,39.6,-287.4,Math.PI*.85,`look`),e(`m4`,50.6,-300.6,-Math.PI*.3,`phone`)}hire(e){let{people:t}=this.assets,n=t.get(e),r=new mC(e,n??t.get(iC.test(e)?`w1`:`m1`),this.assets.clips);return r.standIn=!n,this.group.add(r.object),r}actor(e){let t=this.hire(e);return this.actors.push(t),t}dismiss(e){let t=this.actors.indexOf(e);t>=0&&this.actors.splice(t,1),this.group.remove(e.object)}gather(e,t){for(let n of this.walkers)this.settle(n,e,t,12)}settle(e,t,n,r=45,i){for(let a=0;a<60;a++){let a=Math.floor(this.rand()*this.paths.length),o=this.paths[a],s=i8(o.ways.filter(e=>e.kind===`pavement`),this.rand);if(!s)continue;let c=this.paths[s.to],l=this.rand(),u=o.x+(c.x-o.x)*l,d=o.z+(c.z-o.z)*l,f=Math.hypot(u-t,d-n);if(f<r||f>_C||f<105&&i?.(u,d))continue;Object.assign(e,{from:a,to:s.to,kind:`pavement`,side:this.rand()*1.5,pace:1.15+this.rand()*.45,waiting:!1,rest:this.rand()<.28?12+this.rand()*40:0}),e.who.standIn&&this.assets.people.has(e.role)&&(this.group.remove(e.who.object),e.who=this.hire(e.role));let[p,m]=this.aside(e);e.who.place(u+p,d+m,Math.atan2(-(c.x-o.x),-(c.z-o.z))),e.rest&&(e.who.yaw+=Math.PI*.5,e.who.play(i8([`phone`,`idle`,`look`],this.rand)));return}}aside(e){let t=this.paths[e.from],n=(e,t,n,r)=>{let i=e-Math.min(r,Math.max(n,Math.round(e/t)))*t;return Math.sign(i)};return Math.abs(this.paths[e.to].x-t.x)<1?[n(t.x,160,-1,1)*e.side,0]:[0,n(t.z,200,-3,0)*e.side]}update(e,t,n,r,i,a,o){for(let s=0;s<this.walkers.length;s++){let c=this.walkers[s];s>=this.active?c.who.object.visible=!1:((Math.hypot(c.who.x-n,c.who.z-r)>gC||c.from===c.to)&&this.settle(c,n,r,45,o),this.walk(c,e,t,i),c.who.object.visible=!0,c.who.update(e),T(c.who.x,c.who.z,-.3)&&a.push({x:c.who.x,z:c.who.z,r:.5}))}for(let t of this.actors)t.update(e);for(let t of this.staff){let i=Math.hypot(t.x-n,t.z-r)<110;t.object.visible=i,i&&t.update(e)}for(let t of[this.examiner,this.instructor,this.driver])t.object.visible&&t.update(e)}walk(e,t,n,r){let{who:i}=e,a=this.paths[e.from],o=this.paths[e.to];if(e.rest>0){e.rest-=t;return}let s=e.kind!==`pavement`;if(e.waiting){let s=e.col===0&&c.row!==e.row,l=!r.some(e=>e.v>.6&&Math.hypot(e.x-(a.x+o.x)/2,e.z-(a.z+o.z)/2)<26),u=e.kind===`open`?l:s?ca(e.row,e.kind===`avenue`,n):l;if(i.play(`idle`),i.face(t,Math.atan2(-(o.x-i.x),-(o.z-i.z))),!u)return;e.waiting=!1}let[l,u]=s?[0,0]:this.aside(e),d=s?1.65:e.pace;if(r.some(e=>{let t=e.x-i.x,n=e.z-i.z;return Math.hypot(t,n)<5.5&&(e.v>3||e.v>.4&&t*-Math.sin(i.yaw)+n*-Math.cos(i.yaw)>0)})){i.play(`idle`);return}if(i.step(t,o.x+l,o.z+u,d)>.3)return;let f=o.ways.filter(t=>t.to!==e.from&&!(s&&t.kind!==`pavement`)&&!(t.kind===`open`&&this.rand()<.6)),p=i8(f.length?f:o.ways,this.rand);Object.assign(e,{from:e.to,to:p.to,kind:p.kind,row:p.row,col:p.col,waiting:p.kind!==`pavement`})}near(e,t,n=6){let r=[];for(let i of[...this.walkers.slice(0,this.active).map(e=>e.who),...this.actors,...this.staff])Math.abs(i.x-e)<n&&Math.abs(i.z-t)<n&&r.push(i);return r}seat(e,t,n,r,i,a,o){let s=Math.cos(t.yaw),c=Math.sin(t.yaw),l=r?n.x:-n.x,u=n.hip[1];e.y=n.hip[0]-nC*rC,e.ride={cabin:n,driving:r,steer:i,look:a,sick:o},o||e.shift.set(0,0,0),e.object.visible=!0,e.play(`sit`),e.place(t.x+l*s+u*c,t.z-l*c+u*s,t.yaw)}},yC=Z.tonemapping_pars_fragment.match(/vec3 AgXToneMapping\( vec3 color \) \{[\s\S]*?\n\}/)[0].replace(`AgXToneMapping`,`CustomToneMapping`).replace(`color = agxDefaultContrastApprox( color );`,`color = agxDefaultContrastApprox( color );
    color = pow( color, vec3( 1.38 ) );
    color = max( mix( vec3( dot( color, vec3( 0.2126, 0.7152, 0.0722 ) ) ), color, 1.44 ), 0.0 );`);Z.tonemapping_pars_fragment=Z.tonemapping_pars_fragment.replace(`vec3 CustomToneMapping( vec3 color ) { return color; }`,yC);var bC=2.15,xC={x:64.86,y:1.3},SC={x:61.78,z:-120.8,up:61.12},CC=[{id:`prices`,x:55.5,z:-120.6,r:6.4,face:0,prompt:`Compare the prices`},{id:`book`,x:58.2,z:-110,r:4,face:-Math.PI/2,prompt:`Book at the desk`},{id:`questions`,x:60.5,z:-98.6,r:3.8,face:Math.PI,prompt:`Read the questions`},{id:`lessons`,x:51.4,z:-98.6,r:4.2,face:Math.PI,prompt:`See how lessons work`},{id:`written`,x:60,z:SC.z,r:3.4,face:-Math.PI/2,prompt:`Take the written test`}],wC=[{id:`cb500x`,x:49.2,z:-116.6,yaw:.7},{id:`avenger`,x:49.2,z:-103.2,yaw:2.3}],TC=bb(new lh({color:`#0b1210`,roughness:.04,metalness:0,transparent:!0,opacity:.12,depthWrite:!1,side:2}),`shop-glass`,{light:`diffuseColor.a = 0.08 + 0.75 * pow(1.0 - abs(dot(N, normalize(cameraPosition - vW))), 4.0);`});function EC(e,t,n,r){return new X(new wm(t,n),new sh({uniforms:{...pb,uMap:{value:e},uLight:{value:r}},vertexShader:`varying vec2 vUv; varying vec3 vW; void main() { vUv = uv; vW = (modelMatrix * vec4(position, 1.0)).xyz; gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`,fragmentShader:`${mb} uniform sampler2D uMap; uniform float uLight; varying vec2 vUv; varying vec3 vW; void main() { vec4 t = texture2D(uMap, vUv); if (t.a < 0.02) discard; gl_FragColor = vec4(haze(t.rgb * uLight, vW), 1.0); ${_b} }`}))}var ew=`#eceae4`,tw=`#006b54`,nw=`#17191d`,rw=(e,t,n,r=tw)=>d8(e,t,i=>{i.fillStyle=r,i.fillRect(0,0,e,t),i.strokeStyle=`#f4f7f2`,i.lineWidth=9,i.beginPath(),i.roundRect(16,16,e-32,t-32,36),i.stroke(),i.fillStyle=`#f4f7f2`,n(i)});function iw(e,t,n,r,i,a,o=500,s=1.28){e.font=`${o} ${a}px ${f8}`;for(let o of p8(e,t,i))e.fillText(o,n,r),r+=a*s;return r}var aw=e=>{let t=P[e];return rw(1024,660,e=>{m8(e,t.name,70,138,880,92),e.font=`850 170px ${f8}`;let n=`$${t.price}`;e.fillText(n,66,312);let r=e.measureText(n).width;m8(e,`or $${t.monthly} a month`,96+r,308,854-r,56,650),iw(e,t.text,70,402,884,41)})},ow=e=>d8(4096,512,t=>{e&&(t.translate(4096,0),t.scale(-1,1));let n=t.createLinearGradient(0,0,0,512);for(let[e,t]of[[0,`#2a2f6e`],[.4,`#a2407c`],[.72,`#f2683f`],[1,`#ffb347`]])n.addColorStop(e,t);t.fillStyle=n,t.fillRect(0,0,4096,512),t.fillStyle=`#ffe08a`;for(let e=0;e<9;e++)t.save(),t.beginPath(),t.rect(0,90+e*44,4096,44-e*4),t.clip(),t.beginPath(),t.arc(2950,290,200,0,7),t.fill(),t.restore();let r=r8(12);for(let[e,n,i,a]of[[`#6d2f70`,60,190,3],[`#3b1c50`,30,110,9]]){t.fillStyle=e;for(let e=-20,o=a;e<4096;o++){let a=40+r()*70,o=Math.exp(-(((e-1250)/520)**2)),s=n+r()*i*.6+o*i*1.1;t.fillRect(e,512-s,a,s),r()<.2&&t.fillRect(e+a/2-2,470-s,4,50),e+=a+(r()<.3?12:0)}}t.strokeStyle=t.fillStyle=`#170b26`,t.lineCap=`round`;for(let[e,n,r]of[[210,400,26],[330,320,-18],[2130,420,30],[2250,340,-20],[2350,250,14],[3640,410,-28],[3780,330,18]]){t.lineWidth=13,t.beginPath(),t.moveTo(e,512),t.quadraticCurveTo(e+r,512-n/2,e+r,512-n),t.stroke();for(let i=0;i<11;i++){let a=-Math.PI*1.12+i/10*Math.PI*1.24,o=74+i%3*12;t.lineWidth=9,t.beginPath(),t.moveTo(e+r,512-n),t.quadraticCurveTo(e+r+Math.cos(a)*o*.7,512-n+Math.sin(a)*o*.7-16,e+r+Math.cos(a)*o,512-n+Math.sin(a)*o*.6+34),t.stroke()}}}),sw=class{props;group=new J;solids=[];slides=[];open={school:0};constructor(e){this.props=e,this.school(),this.customs()}put(e,t,n,r,i=0){return e.position.set(t,n,r),e.rotation.y=i,this.group.add(e),e}school(){let e=new l8,{x0:t,x1:n,z0:r,z1:i}=f.hall,a=f.door.z;e.box(t,n+.3,0,5.1,r-.3,r,`#e8d9c3`),e.box(t,n+.3,0,5.1,i,i+.3,`#e8d9c3`),e.box(n,n+.3,0,5.1,r,i,`#e8d9c3`),e.box(t-2.6,n+.6,5.1,5.4,r-1,i+1,`#f3efe6`),e.box(t-.3,t,3.6,5.1,r-.3,i+.3,tw);for(let n of[r-.2,a-5.6,a+5.6,i+.2])e.add(new vf(.09,.09,5.1,10).translate(t-2.3,2.55,n),`#f3efe6`);e.box(t-2.5,t-2.42,5.02,5.08,r-.9,i+.9,`#ffd9a0`,2.4);for(let n=r;n<=i+.01;n+=(i-r)/12)Math.abs(n-a)>1.5&&e.box(t-.06,t+.06,0,3.6,n-.05,n+.05,nw);for(let n of[-1,1])e.box(t-.06,t+.06,0,3.6,a+n*1.75-.06,a+n*1.75+.06,nw);e.box(t-.05,t+.05,2.9,2.98,r,i,nw),e.indoors=1,e.box(t+.05,n,4.3,4.3999999999999995,r,i,`#d9d5cc`),e.box(t+.1,n-.02,0,4.3,r,r+.06,ew),e.box(t+.1,n-.02,0,4.3,i-.06,i,ew),e.box(n-.06,n,0,4.3,r,i,`#d8c7ad`),e.box(t,t+.05,3.6,4.3,r,i,ew);for(let[a,o]of[[r+.06,r+.1],[i-.1,i-.06]])e.box(t+.1,n,0,.14,a,o,tw);for(let r of[-12.5,-7.5,-2.5,2.5,7.5,12.5])for(let i=t+2;i<n-3;i+=4.6)e.box(i,i+3,4.25,4.29,a+r-.11,a+r+.11,`#fff6e6`,2.6);e.box(60.6,61.6,0,1.02,a-2.9,a+2.9,tw),e.box(60.45,61.8,1.02,1.08,a-3.05,a+3.05,ew),e.box(60.58,60.6,.14,.2,a-2.9,a+2.9,`#ffc72c`,1.5);let o=this.props;for(let e of[-1,1]){let t=a+e*6.4,n=e>0?Math.PI:0;for(let e of[53.3,55.3])o.want(`armchair`,e,0,t,n,1,[.4,.42]);o.want(`table`,54.3,0,t-e*1.35,Math.PI/2,1,[.65,.32]),o.want(`succulent`,54.05,.4,t-e*1.35,1,1)}for(let t=a-2.84;t<a+2.9;t+=.12)e.box(60.55,60.6,.24,.98,t,t+.07,`#a9794a`);o.want(`plant`,64.9,0,i-1,.4,1,[.35,.35],1.25),o.want(`monstera`,47.3,0,r+1.1,1,1,[.4,.4],1.3),o.want(`plant`,47.2,0,i-1.1,2,1,[.35,.35],1.25),o.want(`monstera`,56.6,0,a-6.4,3,1,[.4,.4],1.1),o.want(`laptop`,61.05,1.08,a+1.25,Math.PI/2,1),o.want(`lamp`,61.15,1.08,a-1.5,Math.PI*.6,1),o.want(`succulent`,60.85,1.08,a-2.4,2,1,void 0,1.2),o.want(`coffee`,65.2,0,-100.8,-Math.PI/2,1,[.55,1.05]),o.want(`display`,65.4,0,-104.2,Math.PI,1,[.3,.6]),o.want(`screen`,65.1,0,-120.8,-Math.PI/2,1,[.5,.6]);for(let e of[60.4,62.4])for(let t of[-122.3,-120.8,-119.3])o.want(`desk`,e,0,t,Math.PI/2,1,[.3,.35]),o.want(`chair`,e-.62,0,t,Math.PI/2,1,[.25,.25]);this.put(EC(d8(1024,1024,e=>{e.fillStyle=`#f7f7f2`,e.fillRect(0,0,1024,1024),e.fillStyle=`#ffc20e`,e.beginPath(),e.moveTo(512,90),e.lineTo(792,370),e.lineTo(512,650),e.lineTo(232,370),e.fill(),e.strokeStyle=`#17171a`,e.lineWidth=12,e.beginPath(),e.moveTo(512,122),e.lineTo(760,370),e.lineTo(512,618),e.lineTo(264,370),e.closePath(),e.stroke(),e.fillStyle=`#17171a`,e.fillRect(462,230,100,280),[`#e0232c`,`#ffc20e`,`#1fa35b`].forEach((t,n)=>{e.fillStyle=t,e.beginPath(),e.arc(512,282+n*88,34,0,7),e.fill()}),e.fillStyle=`#141a36`,e.textAlign=`center`,m8(e,`Written test`,512,800,860,130,850),m8(e,`What does this sign mean?`,512,900,860,64,650)}),1.2,1.2,.95),xC.x,xC.y,-120.8,-Math.PI/2),o.want(`camera`,t+.3,3.5,r+.5,Math.PI*.75,1);for(let[t,n]of[[46.9,a-2.6],[46.9,a+2.6]])e.add(new yf(.17,.62,16).translate(t,.33,n),`#ff5a1f`),e.add(new vf(.085,.115,.13,16).translate(t,.4,n),`#f6f6f2`),e.box(t-.2,t+.2,0,.04,n-.2,n+.2,`#ff5a1f`);for(let t of wC)e.add(new vf(1.45,1.5,.12,40).translate(t.x,.06,t.z),nw),e.add(new Em(1.47,.02,6,48).rotateX(Math.PI/2).translate(t.x,.12,t.z),`#ffc72c`,1.8),this.solids.push({x0:t.x-1.3,x1:t.x+1.3,z0:t.z-1.3,z1:t.z+1.3});this.group.add(e.mesh()),this.put(EC(d8(1600,128,e=>{e.fillStyle=tw,e.fillRect(0,0,1600,128),e.fillStyle=`#ffffff`,e.textAlign=`center`,m8(e,D.name,800,100,1500,112,850)}),17.5,1.4,1.5),t-.32,4.36,a,-Math.PI/2),P.forEach((e,t)=>this.put(EC(aw(t),4.9,3.16,.95),50.5+t*5.25,1.95,r+.09)),this.put(EC(rw(1600,660,e=>{m8(e,`How you’ll learn`,70,132,1400,92),oe.forEach((t,n)=>{let r=70+n%2*750,i=232+Math.floor(n/2)*208;m8(e,`${n+1}. ${t.title}`,r,i,690,50),iw(e,t.text,r,i+48,690,32)})}),7.8,3.22,.95),51.4,2.2,i-.09,Math.PI),this.put(EC(rw(1400,660,e=>{e.fillStyle=`#141a36`,m8(e,`Questions before you go`,70,132,1240,92),ae.forEach(([t],n)=>{m8(e,t,70,216+n*52,1250,38,600)})},`#f4f7f2`),6.8,3.2,.85),60.5,2.2,i-.09,Math.PI),this.put(EC(d8(4096,552,e=>{let t=e.createLinearGradient(0,0,0,552);for(let[e,n]of[[0,`#27336f`],[.5,`#c9536f`],[1,`#ffae5c`]])t.addColorStop(e,n);e.fillStyle=t,e.fillRect(0,0,4096,552),e.fillStyle=`#ffdf9b`,e.beginPath(),e.arc(3e3,262,96,0,7),e.fill();for(let[t,n,r,i]of[[`#7a3a72`,360,120,.0031],[`#552a63`,420,80,.0052],[`#2c1a4a`,480,48,.0083]]){e.fillStyle=t,e.beginPath(),e.moveTo(0,552);for(let t=0;t<=4096;t+=16)e.lineTo(t,n-r*(.5+.32*Math.sin(t*i)+.18*Math.sin(t*i*2.7+1)));e.lineTo(4096,552),e.fill()}e.fillStyle=`#fff`,e.textAlign=`center`,m8(e,`Book your first lesson`,2048,178,1100,108),m8(e,`${D.phone}. We pick you up at your front door.`,2048,246,1e3,48,600)}),31.8,4.28,.95),n-.09,2.15,a,-Math.PI/2),this.put(EC(d8(2048,68,e=>{e.fillStyle=`#ffc72c`,e.fillRect(0,0,2048,68),e.fillStyle=`#141a36`,m8(e,`Every plan includes: ${se.join(`, `).toLowerCase().replaceAll(`dmv`,`DMV`)}`,28,48,1990,44,700)}),15.4,.51,.95),55.75,3.86,r+.09);let s=(e,t)=>new X(new wm(t-e,3.6).rotateY(-Math.PI/2).translate(0,1.8,(e+t)/2),TC);this.put(s(r,a-1.75),t,0,0),this.put(s(a+1.75,i),t,0,0);for(let e of[-1,1]){let n=s(-.86,.86);n.userData.shut=a+e*.87,n.userData.side=e,this.slides.push(this.put(n,t+.1,0,a+e*.87))}let c=new l8;c.box(15.4,18.6,0,6.2,-80.8,-80.3,tw),c.box(15.3,18.7,6.2,6.35,-80.9,-80.2,`#ffc72c`,1.2),this.group.add(c.mesh());let l=d8(520,960,e=>{e.fillStyle=tw,e.fillRect(0,0,520,960),e.fillStyle=`#fff`,m8(e,`LA`,50,210,420,190,850),m8(e,`Driving`,50,330,420,110),m8(e,`School`,50,440,420,110),m8(e,`Prices and booking`,50,560,420,60,650),m8(e,`Turn in here`,50,640,420,60,650),e.strokeStyle=`#ffc72c`,e.lineWidth=34,e.lineCap=e.lineJoin=`round`,e.beginPath(),e.moveTo(80,800),e.lineTo(420,800),e.moveTo(320,710),e.lineTo(420,800),e.lineTo(320,890),e.stroke()});this.put(EC(l,3.1,5.72,1.05),17,3.2,-80.28),this.solids.push({x0:15.4,x1:18.6,z0:-80.8,z1:-80.3},{x0:t-.1,x1:t+.1,z0:r,z1:a-1.75},{x0:t-.1,x1:t+.1,z0:a+1.75,z1:i},{x0:t,x1:n+.3,z0:r-.3,z1:r+.1},{x0:t,x1:n+.3,z0:i-.1,z1:i+.3},{x0:n-.1,x1:n+.3,z0:r,z1:i},{x0:60.4,x1:61.8,z0:a-3.05,z1:a+3.05})}customs(){let e=new l8,{x0:t,x1:n,z0:r,z1:i}=y.hall,a=y.door.z,o=y.door.half,s=`#2b3440`;e.box(t-.4,n+.4,0,7.6,r-.4,r,s),e.box(t-.4,n+.4,0,7.6,i,i+.4,s),e.box(n,n+.4,0,7.6,r,i,s),e.box(t-.4,t,0,7.6,r,a-o,s),e.box(t-.4,t,0,7.6,a+o,i,s),e.box(t-.4,t,4.4,7.6,a-o,a+o,s),e.box(t,n,6.6,6.8,r,i,`#1a2028`);for(let n=r;n<=i;n+=.8)Math.abs(n-a)>o+.2&&e.box(t-.5,t-.4,1.3,7.6,n-.06,n+.06,`#36414f`);for(let[n,s]of[[r-.4,a-o],[a+o,i+.4]])e.box(t-.55,t-.4,0,1.3,n,s,`#7a2a22`);e.box(t-.6,t-.42,0,4.5200000000000005,a-o-.14,a-o,`#ff3b6b`,2.2),e.box(t-.6,t-.42,0,4.5200000000000005,a+o,a+o+.14,`#ff3b6b`,2.2),e.box(t-.6,t-.42,4.4,4.54,a-o,a+o,`#ff3b6b`,2.2),e.indoors=1;let c=`#8d9298`;e.box(t,n,0,6,r,r+.05,c),e.box(t,n,0,6,i-.05,i,c),e.box(n-.05,n,0,6,r,i,`#6b7177`),e.box(t,t+.05,0,6,r,a-o,c),e.box(t,t+.05,0,6,a+o,i,c),e.box(t,t+.05,4.4,6,a-o,a+o,c);for(let a of[r+.06,i-.08])e.box(t,n,1.2,1.26,a,a+.02,`#ffc72c`,1.1),e.box(t,n,0,.3,a,a+.02,`#15171a`);this.put(EC(ow(!1),23.8,2.95,.8),42,4.45,r+.07),this.put(EC(ow(!0),23.8,2.95,.8),42,4.45,i-.07,Math.PI);let l=(t,n,r,i)=>{e.box(t,t+i*1.1,.1,1.05,n,n+.7,`#b3261e`),e.box(t-.03,t+i*1.1+.03,1.05,1.1,n-.03,n+.73,`#1b1d20`);let a=r>0?n+.7:n-.02;for(let n=0;n<i;n++)for(let i=0;i<4;i++)e.box(t+n*1.1+.05,t+n*1.1+1.05,.16+i*.22,.35+i*.22,a,a+.02,`#d2352b`),e.box(t+n*1.1+.2,t+n*1.1+.9,.3+i*.22,.32+i*.22,a-(r>0?0:.03),a+(r>0?.05:.02),`#d9dde0`);this.put(EC((e=>d8(e*280,304,t=>{let n=e*280,r=`#c9ced3`;t.fillStyle=`#23282e`,t.fillRect(0,0,n,304),t.fillStyle=`#14171b`;for(let e=12;e<n;e+=24)for(let n=12;n<304;n+=24)t.fillRect(e,n,4,4);t.lineCap=`round`;let i=50;for(let e=0;i<n*.46;e++){let n=226-e*13,a=19-e*.7;t.strokeStyle=t.fillStyle=r,t.lineWidth=13-e*.4,t.beginPath(),t.moveTo(i,34),t.lineTo(i,34+n),t.stroke(),t.beginPath(),t.arc(i,34,a,0,7),t.arc(i,34+n,a,0,7),t.fill(),t.fillStyle=`#23282e`,t.beginPath(),t.arc(i,34+n,a*.5,0,7),t.fill(),t.fillRect(i-a*.42,12,a*.84,24),i+=50-e}for(let e of[`#7a4a26`,`#b3261e`])t.fillStyle=e,t.fillRect(i+22,78,15,190),t.fillStyle=r,t.beginPath(),t.roundRect(i-8,34,76,46,8),t.fill(),i+=104;for(let e=0;i<n-40;e++)t.fillStyle=r,t.fillRect(i-4,120,8,150-e%3*28),t.fillStyle=[`#ffc72c`,`#b3261e`,`#2f6fb0`][e%3],t.beginPath(),t.roundRect(i-13,36,26,92,9),t.fill(),i+=46}))(i),i*1.1,1.2,.9),t+i*.55,2.1,r>0?n-.08:n+.78,r>0?0:Math.PI)};l(36,r+.15,1,5),l(45,i-.85,-1,4);let u=this.props,d=new q,f=new q().makeRotationX(Math.PI/2).setPosition(0,.09,0);for(let t of[.55,1.45,2.35]){e.box(37,43.4,t-.43,t-.38,i-.75,i-.1,`#ffc72c`);for(let e=0;e<8;e++)u.set(`tyre`,o8(37.5+e*.77,t-.38,i-.42).multiply(d.makeRotationY(e%2*Math.PI)),1)}for(let t of[37,43.4])e.box(t-.04,t+.04,0,2.8,i-.75,i-.1,`#ffc72c`);for(let e=0;e<5;e++)for(let[t,n,i]of[[53,r+1,5],[52.2,r+1.15,3]])e<i&&u.set(`tyre`,o8(t+Math.sin(e*7)*.03,e*.18,n,e).multiply(f),1);u.set(`rim`,o8(51.6,0,r+1.2,1).multiply(f),1),u.want(`vice`,36.5,1.1,r+.5,0,1),u.want(`toolbox`,38.1,1.1,r+.45,.2,1),u.want(`boombox`,39.4,1.1,r+.42,-.15,1),u.want(`lamp`,40.9,1.1,r+.4,0,1),u.want(`press`,48.7,1.1,i-.5,Math.PI,1),u.want(`toolbox`,47.3,1.1,i-.48,Math.PI,1);for(let[e,t]of[[37.2,r+.4],[37.35,r+.55],[40.2,r+.6]])u.want(`can`,e,1.1,t,e,1);for(let e of[45.5,45.65,46.3])u.want(`can`,e,1.1,i-.5,e,1);u.want(`chest`,34.6,0,r+.5,0,1),u.want(`cart`,33,0,r+.7,.1,1),u.want(`welder`,43.2,0,r+.6,0,1),u.want(`compressor`,45,0,r+.75,Math.PI/2,1),u.want(`ladder`,46.6,0,r+.3,0,1),u.want(`shelves`,48,0,r+.42,0,1),u.want(`shelves`,49.15,0,r+.42,0,1);for(let[e,t,n]of[[47.8,.1,`crate`],[48.25,.1,`box`],[49,.1,`jerrycan`],[49.35,.1,`jerrycan`],[47.85,.78,`box`],[48.95,.78,`crate`],[49.35,.78,`crate`],[48.1,1.42,`crate`],[49.1,1.42,`box`]])u.want(n,e,t,r+.42,0,1);u.want(`barrel`,50.6,0,i-.6,0,1),u.want(`barrel`,51.35,0,i-.7,2,1),u.want(`barrel`,51,.93,i-.62,4,1),u.want(`jerrycan`,50,0,i-.6,.4,1),u.want(`trash`,35.9,0,i-.6,Math.PI,1),u.want(`wetfloor`,33.2,0,i-1.6,.6,1),u.want(`aircon`,t-.75,2.4,a+o+2.6,-Math.PI/2),u.want(`camera`,t-.75,4.6,a-o-.7,-Math.PI/2),u.want(`rat`,50.9,0,r+1.35,2.2,1),u.want(`covered`,51.2,0,a-4.8,.12,1,[1.1,2.3]),u.want(`crane`,51.4,3.7,a+1.5,Math.PI/2,1),e.box(t,n,6,6.1,r,i,`#101317`);let p=1.42,m=new Set;for(let t=-3;t<=3;t++)for(let n=-2;n<=2;n++){let r=y.spot.x-.5+t*p*1.5,i=a+(n+(t&1)/2)*p*Math.sqrt(3);if(!(Math.abs(i-a)>5.4))for(let t=0;t<6;t++){let n=t/6*Math.PI*2,a=n+Math.PI/3,o=r+(Math.cos(n)+Math.cos(a))*p/2,s=i+(Math.sin(n)+Math.sin(a))*p/2,c=`${o.toFixed(1)}|${s.toFixed(1)}`;if(m.has(c))continue;m.add(c);let l=-Math.atan2(Math.sin(a)-Math.sin(n),Math.cos(a)-Math.cos(n));e.add(new gf(p*.93,.07,.09).applyMatrix4(new q().makeRotationY(l)).translate(o,5.58,s),`#f2f8ff`,3)}}this.group.add(e.mesh());let h=(e,t,n)=>d8(e,t,r=>{r.textAlign=`center`,r.fillStyle=`#0c0f16`,n||r.fillRect(0,0,e,t);for(let[n,i]of[[60,`#ff2f6a`],[24,`#ff5c8a`],[0,`#fff0f4`]])r.shadowColor=`#ff2f6a`,r.shadowBlur=n,r.fillStyle=i,m8(r,`LA Customs`,e/2,t*.68,e-160,Math.round(t*.62),850)});this.put(EC(h(1400,300,!1),11.2,2.4,1.7),t-.52,6.05,a,-Math.PI/2),this.put(EC(h(1400,300,!1),8.4,1.8,1.5),n-.08,3.6,a,-Math.PI/2);let g=new l8;for(let e=0;e<11;e++)g.box(t-.3,t-.22,-(e+1)*.4+.02,-e*.4,a-o,a+o,e%2?`#aeb6bf`:`#98a1ab`);let _=g.mesh();_.position.y=4.4,this.group.add(_),this.solids.push({x0:t-.5,x1:t+.1,z0:r-.4,z1:i+.4},{x0:t-.4,x1:n+.4,z0:r-.4,z1:r+.9},{x0:t-.4,x1:n+.4,z0:i-.9,z1:i+.4},{x0:n-.1,x1:n+.4,z0:r,z1:i})}update(e,t){let n=this.open;n.school+=(+!!t-n.school)*Math.min(1,e*5);for(let e of this.slides)e.position.z=e.userData.shut+e.userData.side*n.school*1.55}},cw={L:[[0,0,4,0,4,1.4,1.4,1.4,1.4,7,0,7]],A:[[0,0,1.4,0,1.4,1.8,3.1,1.8,3.1,0,4.5,0,4.5,5.6,3.2,7,1.3,7,0,5.6],[1.4,3.1,3.1,3.1,3.1,5.1,2.7,5.6,1.8,5.6,1.4,5.1]],D:[[0,0,3.1,0,4.5,1.4,4.5,5.6,3.1,7,0,7],[1.4,1.4,2.6,1.4,3.1,1.9,3.1,5.1,2.6,5.6,1.4,5.6]],R:[[0,0,1.4,0,1.4,2.4,2.1,2.4,3.1,0,4.6,0,3.5,2.7,4.5,3.6,4.5,5.8,3.3,7,0,7],[1.4,3.8,2.8,3.8,3.1,4.1,3.1,5.3,2.8,5.6,1.4,5.6]],E:[[0,0,4,0,4,1.4,1.4,1.4,1.4,2.8,3.5,2.8,3.5,4.2,1.4,4.2,1.4,5.6,4,5.6,4,7,0,7]],I:[[0,0,1.4,0,1.4,7,0,7]],V:[[1.6,0,2.9,0,4.5,7,3.1,7,2.25,2.6,1.4,7,0,7]],N:[[0,0,1.4,0,1.4,4.2,3.1,0,4.5,0,4.5,7,3.1,7,3.1,2.8,1.4,7,0,7]],G:[[1.3,0,3.2,0,4.5,1.3,4.5,3.8,2.5,3.8,2.5,2.5,3.1,2.5,3.1,1.8,2.7,1.4,1.8,1.4,1.4,1.8,1.4,5.2,1.8,5.6,4.3,5.6,4.3,7,1.3,7,0,5.7,0,1.3]],S:[[0,0,3.2,0,4.5,1.3,4.5,2.9,3.3,4.2,1.6,4.2,1.4,4.4,1.4,5.4,1.6,5.6,4.3,5.6,4.3,7,1.2,7,0,5.8,0,4,1.2,2.8,2.9,2.8,3.1,2.6,3.1,1.6,2.9,1.4,0,1.4]],C:[[1.3,0,4.3,0,4.3,1.4,1.8,1.4,1.4,1.8,1.4,5.2,1.8,5.6,4.3,5.6,4.3,7,1.3,7,0,5.7,0,1.3]],H:[[0,0,1.4,0,1.4,2.8,3.1,2.8,3.1,0,4.5,0,4.5,7,3.1,7,3.1,4.2,1.4,4.2,1.4,7,0,7]],O:[[1.3,0,3.2,0,4.5,1.3,4.5,5.7,3.2,7,1.3,7,0,5.7,0,1.3],[1.8,1.4,2.7,1.4,3.1,1.8,3.1,5.2,2.7,5.6,1.8,5.6,1.4,5.2,1.4,1.8]],W:[[1.1,0,2.3,0,3,3,3.7,0,4.9,0,6,7,4.7,7,4.15,2.9,3.5,5.6,2.5,5.6,1.85,2.9,1.3,7,0,7]],Y:[[1.55,0,2.95,0,2.95,2.8,4.5,7,3.1,7,2.25,4.4,1.4,7,0,7,1.55,2.8]]};function lw(e,t){e.moveTo(t[0],t[1]);for(let n=2;n<t.length;n+=2)e.lineTo(t[n],t[n+1]);return e.closePath(),e}var uw={x:0,z:-1500,y:274,tall:20},dw=(e,t)=>{let n=Math.hypot(e,t),r=Math.atan2(e,-t),i=(n,r)=>Math.sin(e*n+r)*Math.cos(t*n*1.13+r*1.7),a=1-Math.abs(i(.0031,1.2)),o=1-Math.abs(i(.0092,4.1)),s=i(.027,2.2),c=.35+.65*Math.exp(-(r*r)/1.1),l=Math.min(1,Math.max(0,(n-1050)/1100)),u=l*l*(3-2*l),d=1-.62*Math.exp(-((r+.5)**2)/.09),f=Math.exp(-(((e-uw.x)/230)**2)-((t-uw.z)/(t>uw.z?230:70))**2),p=(380+90*a+50*o)*Math.exp(-(((e-uw.x)/560)**2)-((t-uw.z+330)/270)**2),m=Math.max(u*c*d*(190+210*a+80*o+16*s),p*l**.25)-8;return m+(uw.y+(e-uw.x)*.04-m)*Math.min(1,f*1.4)},fw=[`LOS ANGELES`,`HOLLYWOOD`],pw=e=>function(e,t,n){let r=t/7,i=e=>e===` `?3:Math.max(...cw[e][0].filter((e,t)=>t%2==0))+1.1,a=-[...e].reduce((e,t)=>e+i(t),0)*r/2,o=[];return[...e].forEach((e,t)=>{if(e!==` `){let[i,s]=cw[e],c=lw(new _p,i);s&&c.holes.push(lw(new gp,s));let l=new xm(c,{depth:.8,bevelEnabled:!1});l.scale(r,r,r),l.rotateZ(Math.sin(t*7.3)*.02),l.translate(a,n(a+2*r)+Math.sin(t*3.1)*.7,Math.sin(t*5.7)*2),o.push(l)}a+=i(e)*r}),c3(o)}(e,uw.tall,e=>Math.max(...[-10,20,50,80,110].map(t=>dw(e+uw.x,uw.z+t)))+21).translate(uw.x,0,uw.z+20),mw=class{group=new J;sign;name=0;constructor(e){let t=this.sign=new X(pw(fw[0]),bb(new lh({color:`#f4f2ea`,roughness:.8}),`letters`,{air:.06,dry:!0,light:`totalEmissiveRadiance += vec3(1.0, 0.95, 0.86) * max(N.z, 0.0) * uNight * 0.75;`}));this.group.add(function(){let e=[],t=[];for(let n=0;n<=300;n++)for(let r=0;r<=34;r++){let i=n/300*Math.PI*2,a=1e3+(r/34)**1.3*2600,o=Math.sin(i)*a,s=-Math.cos(i)*a;if(e.push(o,dw(o,s),s),n<300&&r<34){let e=n*35+r;t.push(e,e+34+1,e+1,e+1,e+34+1,e+34+2)}}let n=new gc;return n.setAttribute(`position`,new Es(new Float32Array(e),3)),n.setIndex(t),n.computeVertexNormals(),new X(n,bb(new lh({roughness:1}),`hills`,{air:.3,dry:!0,both:`varying vec3 vL;`,vertex:`vL = position;`,albedo:`
      vec3 n1 = texture2D(tNoise, vL.xz * 0.0011 + vL.y * 0.0007).rgb, n2 = texture2D(tNoise, vL.xz * 0.0067 + vL.y * 0.003).rgb;
      float scrub = smoothstep(0.38, 0.62, n1.r * 0.5 + n2.g * 0.5);
      diffuseColor.rgb = mix(vec3(0.3, 0.23, 0.13), vec3(0.085, 0.1, 0.05), scrub) * (0.7 + 0.6 * n2.r);`,normal:`
      vec2 b = texture2D(tNoise, vL.xz * 0.004).rg - 0.5;
      N = normalize(N + vec3(b.x, 0.0, b.y) * 1.1);
      normal = normalize((viewMatrix * vec4(N, 0.0)).xyz);`,light:`
      // House lights scattered over the slopes
      vec2 cell = floor(vL.xz * 0.045), q = fract(vL.xz * 0.045) - 0.5;
      totalEmissiveRadiance += step(0.8, hash(cell)) * smoothstep(0.12, 0.03, length(q)) * smoothstep(260.0, 40.0, vL.y) * vec3(1.0, 0.7, 0.38) * uNight * 1.6;`}))}(),t,function(e,t){let n=new _x,r=new l8,i=`#d9d2c4`,a=[2,1.9,1.7],o=(e,t,n,i,a,o=`#8b8780`)=>r.add(new vf(n,n,.6,a).translate(e,i,t),o);{let e=-1010;y8(n,330,e,44,20,-6,30,$.slab,a,903),y8(n,330,e,24,18,30,46,$.slab,a,903),y8(n,330,e,13,13,46,122,$.slab,[2.3,2.2,2],903),o(330,e,44,30.2,4,i),r.box(286,374,29.6,31,-1030,-990,i),r.box(306,354,45.6,47,-1028,-992,i),r.box(316.4,343.6,121,124,-1023.6,-996.4,i);for(let t of[-1,1])for(let n=-3;n<=3;n++)r.box(330+n*3.4-.7,330+n*3.4+.7,124,136,e+t*11-.7,e+t*11+.7,i),r.box(330+t*11-.7,330+t*11+.7,124,136,e+n*3.4-.7,e+n*3.4+.7,i);r.box(321,339,124,136,-1019,-1001,`#b9b2a4`),r.box(317.6,342.4,136,139,-1022.4,-997.6,i);for(let e=0;e<7;e++)r.box(319+e*1.45,341-e*1.45,139+e*2.6,141.6+e*2.6,-1021+e*1.45,-999-e*1.45,i);r.rod(330,157,e,.7,7,`#ffdf9b`,{glow:1.2},8,.3)}let s=new J;{let e=new l8,n={rough:.45,metal:.55},r=`#efe9dc`;e.box(-34,34,-30,9,-9,9,r),e.box(-13,13,-30,13,-12,14,r),e.box(-42,42,-46,-2,-14,18,`#8d7a58`);for(let[t,i,a]of[[0,11,13],[-30,6.4,9],[30,6.4,9]])e.add(new vf(i*1.04,i*1.04,4,24).translate(t,a+1.6,0),r),e.add(new Tm(i,24,10,0,6.2832,0,Math.PI/2).translate(t,a+3.6,0),`#4f8f7c`,n);for(let t=-8;t<=8;t++)Math.abs(t)>3&&e.box(t*3.8-.8,t*3.8+.8,1.5,7,9,9.3,`#ffe3a8`,.35);let i=e.mesh(x8);i.scale.setScalar(1.9),i.rotation.y=-.16,i.position.set(335,t(335,-1390)+9,-1390),s.add(i)}return s.add(n.mesh(gx(e,.42)),r.mesh(x8)),s}(e,dw)),this.group.traverse(e=>{e.frustumCulled=!1,e.castShadow=e.receiveShadow=!1})}rename(){this.sign.geometry.dispose(),this.sign.geometry=pw(fw[this.name=1-this.name])}update(e,t){this.group.position.set(e*.94-40+40*Math.min(1,Math.max(0,t/-500)),0,t*.8)}},hw=200,gw=80,_w=new q,vw=class{solids;group=new J;wanted=new Map;kinds=[];lastX=1e6;lastZ=1e6;constructor(e){this.solids=e}want(e,t,n,r,i=0,a=0,o,s=1){this.set(e,o8(t,n,r,i,s),a),o&&this.solids.push({x0:t-o[0],x1:t+o[0],z0:r-o[1],z1:r+o[1]})}set(e,t,n=0){this.wanted.has(e)||this.wanted.set(e,[]),this.wanted.get(e).push({at:t,x:t.elements[12],z:t.elements[14],room:n})}fill(e){let t=new J;e.updateMatrixWorld(!0);let n=new Map;for(let[r,i]of this.wanted){let a=e.getObjectByName(r);if(!a)continue;let o={meshes:[],own:[],spots:i};a.traverse(e=>{if(!e.isMesh)return;let r=e.material;n.has(r)||n.set(r,yw(r));let a=e.geometry.clone();a.setAttribute(`aRoom`,new td(new Float32Array(i.length),1));let s=new ld(a,n.get(r),i.length);s.castShadow=s.receiveShadow=!0,s.count=0,o.meshes.push(s),o.own.push(e.matrixWorld.clone()),t.add(s)}),this.kinds.push(o)}return this.lastX=1e6,t}update(e){if(!((e.x-this.lastX)**2+(e.z-this.lastZ)**2<64)){this.lastX=e.x,this.lastZ=e.z;for(let{meshes:t,own:n,spots:r}of this.kinds){let i=r.filter(t=>(t.x-e.x)**2+(t.z-e.z)**2<(t.room?gw:hw)**2);t.forEach((e,t)=>{let r=e.geometry.getAttribute(`aRoom`);i.forEach((i,a)=>{e.setMatrixAt(a,_w.multiplyMatrices(i.at,n[t])),r.setX(a,i.room)}),e.count=i.length,e.visible=i.length>0,e.instanceMatrix.needsUpdate=r.needsUpdate=!0,i.length&&e.computeBoundingSphere()})}}}},yw=e=>bb(e.clone(),`prop`,{both:`varying float vRoom;`,vertexHead:`attribute float aRoom;`,vertex:`vRoom = aRoom;`,light:`
    if (vRoom > 0.5) {
      vec3 room = vec3(1.0, 0.95, 0.88) * (0.62 + 0.36 * N.y + 0.1 * N.x) * (0.55 + 0.45 * smoothstep(0.0, 1.2, vW.y));
      reflectedLight.directDiffuse = diffuseColor.rgb * room;
      reflectedLight.indirectDiffuse *= 0.0;
      reflectedLight.directSpecular *= 0.0;
      reflectedLight.indirectSpecular *= 0.6;
    } else reflectedLight.indirectDiffuse *= 0.6 + 0.4 * smoothstep(0.0, 5.0, vW.y);`});function bw(){let e=new sh({side:1,depthWrite:!1,uniforms:pb,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * mat3(modelMatrix) * position, 1.0);
        gl_Position.z = gl_Position.w * 0.99999;
      }`,fragmentShader:`
      ${mb}
      varying vec3 vDir;
      float puffs(vec2 p) {
        float s = texture2D(tNoise, p * 0.035).b * 0.62 + texture2D(tNoise, p * 0.075 + 0.31).r * 0.3 + texture2D(tNoise, p * 0.31 + 0.7).r * 0.13;
        return s;
      }
      void main() {
        vec3 d = normalize(vDir);
        float h = max(d.y, 0.0);
        vec3 c = mix(uHorizon, uMid, smoothstep(0.0, 0.2, h));
        c = mix(c, uZenith, smoothstep(0.12, 0.75, h));

        float s = max(dot(d, uSunDir), 0.0), up = smoothstep(-0.05, 0.05, uSunDir.y);
        float open = 1.0 - smoothstep(0.75, 1.0, uClouds);
        c += uSun * (pow(s, 6.0) * 0.1 + pow(s, 48.0) * 0.28 + pow(s, 700.0) * 1.2) * uSunPower * 0.32 * open;
        c += uSun * smoothstep(0.99955, 0.9998, s) * 26.0 * up * open * (1.0 - 0.9 * uNight);

        // Clouds on a flat ceiling. The side that faces the sun is bright, the underside is not.
        if (h > 0.012) {
          vec2 q = d.xz / (h + 0.09) + vec2(uTime * 0.0025, 0.0);
          float a = puffs(q), b = puffs(q + uSunDir.xz * 0.16 / (abs(uSunDir.y) + 0.35));
          float edge = 0.66 - 0.36 * uClouds, cover = smoothstep(edge, edge + 0.16, a) * smoothstep(0.012, 0.13, h);
          float lit = clamp(0.55 + (a - b) * 3.4, 0.0, 1.0);
          vec3 shade = mix(uMid, uZenith, 0.35) * mix(0.62, 0.9, uClouds) + uHorizon * 0.12;
          vec3 bright = mix(vec3(1.0), uSun, 0.75) * (0.2 + 0.2 * uSunPower) + uHorizon * 0.22 + uSun * pow(s, 8.0) * uSunPower * 0.18;
          c = mix(c, mix(shade, bright, lit * open + 0.25 * (1.0 - open)), cover * (0.9 - 0.45 * uNight));
          c += uSun * uSunPower * 0.25 * pow(s, 24.0) * cover * (1.0 - cover) * open;
        }

        vec2 g = vec2(atan(d.x, -d.z), d.y) * 160.0, cell = floor(g);
        float star = hash(cell);
        c += smoothstep(0.24, 0.0, length(fract(g) - 0.5)) * step(0.991, star) * (0.25 + 0.75 * hash(cell + 9.0)) * (0.5 + 0.5 * sin(uTime * (1.0 + star * 3.0) + star * 90.0)) * smoothstep(0.7, 1.0, uNight) * smoothstep(0.06, 0.4, h);
        // Below the horizon: the city's own ground, which lights walls and car sills from underneath
        c = mix(c, uGround * (0.45 + 0.1 * uSunPower), smoothstep(0.0, -0.06, d.y));

        // Down in the street half of the sky is houses, and they are not blue
        if (uRound > 0.5) {
          float turn = atan(d.x, d.z) * 9.0, plot = floor(turn), open = smoothstep(0.03, 0.2, abs(d.x)) * smoothstep(0.03, 0.2, abs(d.z));
          float roof = (0.24 + 0.34 * hash(vec2(plot, 4.0))) * (0.25 + 0.75 * open);
          vec3 light = uSun * uSunPower * 0.32 * max(-dot(normalize(d.xz + 1e-4), uSunDir.xz), 0.0) + uMid * 0.36 + uGround * 0.3;
          float pane = step(0.45, fract(turn * 3.0)) * step(0.4, fract(d.y * 22.0));
          vec3 house = mix(vec3(0.62, 0.53, 0.43), vec3(0.42, 0.28, 0.2), step(0.6, hash(vec2(plot, 6.0)))) * light * (1.0 - 0.65 * pane) + pane * uNight * vec3(0.5, 0.32, 0.15) * step(0.5, hash(vec2(floor(turn * 3.0), floor(d.y * 22.0))));
          c = mix(c, house, smoothstep(roof + 0.01, roof - 0.01, d.y) * step(0.0, d.y));
        }

        c = mix(c, vec3(0.012, 0.05, 0.053) * exp(-h * 5.0) * smoothstep(0.0, 0.3, h) + 0.02, uStudio);
        gl_FragColor = vec4(c, 1.0);
        ${_b}
      }`}),t=new X(new Tm(10,32,20),e);return t.frustumCulled=!1,t.renderOrder=-10,t}var xw=.0254,Sw=`#f3f4ef`,Cw=`#141414`,ww=`#b3121f`,Tw=`#0a6b3c`,Ew=`#124a97`,eT=`#cbe21a`,tT=`#8d9398`,nT=`#9a9fa3`,rT={rough:.42,metal:.75},iT=(e,t,n,r,i=`rect`)=>({w:e,h:t,ppi:n,draw:r,shape:i,u:0,v:0,du:0,dv:0});function aT(e,t,n,r,i,a,o=1,s=700){e.save(),e.translate(n,r),e.scale(o/10,.1),m8(e,t,0,0,i/o*10,a*10,s),e.restore()}function oT(e,t,n,r,i,a=.45,o=.6,s=1.5){e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=e.fillStyle=i,e.lineWidth=o,e.beginPath(),e.roundRect(a+o/2,a+o/2,t-2*a-o,n-2*a-o,s),e.stroke(),e.textAlign=`center`}function sT(e,t,n,r,i,a=!1){e.save(),e.translate(t,n),e.lineWidth=i,e.lineCap=`butt`,e.beginPath(),e.moveTo(-r/2+i,0),e.lineTo(a?r/2-i:r/2,0),e.stroke();for(let t of a?[1,-1]:[1])e.beginPath(),e.moveTo(-r/2*t,0),e.lineTo((-r/2+i*2.2)*t,-i*1.5),e.lineTo((-r/2+i*2.2)*t,i*1.5),e.fill();e.restore()}var cT=(e,t)=>{e.beginPath();for(let n=0;n<8;n++)e.lineTo(18+t*Math.cos((n+.5)*Math.PI/4),18+t*Math.sin((n+.5)*Math.PI/4));e.closePath(),e.fill()},lT=iT(36,36,11,e=>{e.fillStyle=Sw,e.fillRect(0,0,36,36),e.fillStyle=ww,cT(e,18.6),e.fillStyle=Sw,e.textAlign=`center`,aT(e,`STOP`,18,23.2,29,16.8,.8)},`octagon`),uT=iT(18,6,12,e=>{oT(e,18,6,ww,Sw,.3,.35,.8),aT(e,`ALL WAY`,9,4.4,15.5,4,.9)}),dT=iT(30,36,11,e=>{oT(e,30,36,Sw,Cw,.5,.75,1.6),aT(e,`SPEED`,15,9.6,23,7.2,.92),aT(e,`LIMIT`,15,16.6,21,7.2,.92),aT(e,`35`,15,31.6,24,18.5,.95)}),fT=iT(30,30,11,e=>{oT(e,30,30,eT,Cw,.5,.7,1.5),e.translate(15,15),e.rotate(Math.PI/4),e.scale(1.22,1.22),e.lineCap=e.lineJoin=`round`,e.beginPath(),e.arc(-.4,-8.6,1.75,0,7),e.fill(),e.fill(new Path2D(`M-1.7-6.300Q.4-7.2 1.9-5.900L2.3.6Q.3 1.5-1.5.7z`)),e.lineWidth=2.1,e.stroke(new Path2D(`M-.4.5-2.3 5-5 9.6`)),e.stroke(new Path2D(`M1.2.500 2.7 4.7 5.4 9.2`)),e.lineWidth=1.5,e.stroke(new Path2D(`M-1-5.2-4.1-2.2-5.9-2.600M1.3-5 3.9-1.9 3.9.8`))},`diamond`),pT=iT(24,12,11,e=>{oT(e,24,12,eT,Cw,.4,.5,1),e.translate(12,6),e.rotate(-.62),sT(e,0,0,13,2.2)}),mT=iT(30,36,11,e=>{oT(e,30,36,Sw,Cw,.5,.6,1.5),aT(e,`LEFT TURN`,15,8,25,5.6,.8),aT(e,`YIELD`,15,14.8,24,5.6,.88),aT(e,`ON GREEN`,15,21.6,25,5.6,.82),e.fillStyle=`#0a8a4a`,e.beginPath(),e.arc(15,28.6,4.2,0,7),e.fill()}),hT=iT(12,18,20,e=>{oT(e,12,18,Sw,ww,.25,.25,.7),aT(e,`NO`,6,3.3,10,2.9,.85),aT(e,`PARKING`,6,6.1,10.6,2.8,.75),aT(e,`8 AM TO 10 AM`,6,8.7,10.4,1.95,.75),aT(e,`TUESDAY`,6,11.1,10.2,2.1,.8),e.fillRect(.9,11.9,10.2,3),e.fillStyle=Sw,aT(e,`STREET CLEANING`,6,14,9.6,1.8,.68),sT(e,6,16.3,8,.65,!0),e.fillStyle=e.strokeStyle=ww,sT(e,6,16.3,8,.65,!0)}),gT=iT(12,18,20,e=>{oT(e,12,18,Sw,Tw,.25,.25,.7),aT(e,`2`,3.7,6.8,5,7.2,.85),aT(e,`HOUR`,8.2,4.3,5,2.2,.7),aT(e,`PARKING`,8.2,6.8,5.2,1.9,.62),aT(e,`8 AM TO 6 PM`,6,9.8,10.4,2.1,.75),aT(e,`EXCEPT`,6,12.1,10,1.9,.8),aT(e,`SUNDAY`,6,14.3,10,1.9,.8),sT(e,6,16.3,8,.65,!0)}),_T=iT(12,18,20,e=>{oT(e,12,18,ww,Sw,.25,.25,.7),aT(e,`TOW-AWAY`,6,3.2,10.4,2.3,.7),e.fillRect(.9,4.1,10.2,.2),aT(e,`NO`,6,7.2,10,3,.85),aT(e,`STOPPING`,6,10.2,10.6,2.9,.7),aT(e,`ANY TIME`,6,13.2,10.4,2.6,.75),sT(e,6,16,8,.7,!0)}),vT=iT(66,18,10,e=>{oT(e,66,18,Ew,Sw,.6,.5,1.6),aT(e,`Historic Core`,33,11.9,58,9,.95)});function yT(e,t,n,r,i){let[,a,o=``]=e.match(/^(.*?)(?: (St|Av|Bl))?$/);return iT(n,r,i,e=>{oT(e,n,r,Ew,Sw,r*.045,r*.03,r*.1);let i=r*.68,s=r*.34,c=r*.16,l=n-r*.6;e.font=`700 ${i*10}px ${f8}`;let u=e.measureText(a).width/10;e.font=`700 ${s*10}px ${f8}`;let d=Math.max(e.measureText(t).width,e.measureText(o).width)/10,f=Math.min(1,(l-c-d)/u),p=(n-u*f-c-d)/2;e.textAlign=`left`,aT(e,a,p,r*.72,999,i,f),aT(e,o,p+u*f+c,r*.44,999,s),aT(e,t,p+u*f+c,r*.8,999,s*.86)})}var bT=(e,t,n)=>new q().makeTranslation(e,0,t).multiply(new q().makeRotationY(n*Math.PI/2)),xT=(e,t,n)=>!(n===0&&t===0||n===2&&t===-3||n===1&&e===1||n===3&&e===-1),ST=bT,CT=class{used=[];metal=new u8;hang(e,t,n,r,i,a=!1){let o=t.clone().multiply(new q().makeTranslation(n,r,i)),s=e.w*xw,c=e.h*xw,l=o.elements,u=this.metal.at(l[12],l[14],Math.atan2(l[8],l[10]),l[13]);e.shape===`octagon`?u.add(new vf(s/2/Math.cos(Math.PI/8),s/2/Math.cos(Math.PI/8),.008,8).rotateY(Math.PI/8).rotateX(Math.PI/2),nT,rT):u.add(new gf(s,c,.008).rotateZ(e.shape===`diamond`?Math.PI/4:0),nT,rT),this.used.push({s:e,at:o.clone().multiply(new q().makeTranslation(0,0,.008))}),a&&this.used.push({s:e,at:o.clone().multiply(new q().makeRotationY(Math.PI)).multiply(new q().makeTranslation(0,0,.008))})}post(e,t){let n=e.elements;this.metal.at(n[12],n[14]).rod(0,0,0,.03,t-Sb,tT,rT,8)}build(){let e=[...new Set(this.used.map(e=>e.s))].sort((e,t)=>t.h*t.ppi-e.h*e.ppi),t=2048,n=0,r=0,i=0;for(let a of e){let e=Math.ceil(a.w*a.ppi),o=Math.ceil(a.h*a.ppi);n+e+6>t&&(n=0,r+=i,i=0),Object.assign(a,{u:n,v:r,du:e,dv:o}),n+=e+6,i=Math.max(i,o+6)}let a=d8(t,t,n=>{n.fillStyle=`#80848a`,n.fillRect(0,0,t,t);for(let t of e)n.save(),n.beginPath(),n.rect(t.u,t.v,t.du,t.dv),n.clip(),n.translate(t.u,t.v),n.scale(t.ppi,t.ppi),t.draw(n),n.restore()});a.anisotropy=16;let o=[],s=[],c=[],l=new G,u=new G;for(let{s:e,at:n}of this.used){let r=e.w*xw/2,i=e.h*xw/2,a=1/Math.cos(Math.PI/8),d=Math.SQRT1_2,f=e.shape===`octagon`?Array.from({length:8},(e,t)=>[a*Math.cos((t+.5)*Math.PI/4),a*Math.sin((t+.5)*Math.PI/4)]):[[-1,-1],[1,-1],[1,1],[-1,1]];u.set(0,0,1).transformDirection(n);for(let a=1;a<f.length-1;a++)for(let[p,m]of[f[0],f[a],f[a+1]]){let a=p*r,f=m*i;e.shape===`diamond`?l.set((a-f)*d,(a+f)*d,0):l.set(a,f,0),l.applyMatrix4(n),o.push(l.x,l.y,l.z),s.push(u.x,u.y,u.z),c.push((e.u+1+(p+1)/2*(e.du-2))/t,1-(e.v+1+(1-m)/2*(e.dv-2))/t)}}let d=new gc;for(let[e,t,n]of[[`position`,o,3],[`normal`,s,3],[`uv`,c,2]])d.setAttribute(e,new Es(new Float32Array(t),n));let f=new X(d,h8(a,.42));return f.receiveShadow=!0,new J().add(f,this.metal.group())}};function wT(e,t,n,r){let i=(e,t)=>Math.abs(e-Math.round(e/t)*t);for(let a of rp)for(let o of[-1,1])for(let s=te+t;s<0;s+=e)i(s,200)>19&&!ne.some(e=>Math.abs(s-e)<6)&&r(a*160+o*n,s,o>0?-Math.PI/2:Math.PI/2,!0,a,o);for(let a of l)for(let o of[-1,1])for(let s=-160+t;s<160;s+=e)i(s,160)>19&&!Cf.some(e=>Math.abs(s-e)<6)&&r(s,a*200+o*n,o>0?Math.PI:0,!1,a,o)}function TT(e,t){let n=new Map,r=new J;for(let t of e){let e=`${Math.floor((t.elements[12]+80)/160)}|${Math.floor(t.elements[14]/100)}`;n.set(e,[...n.get(e)??[],t])}for(let e of n.values())for(let n of t(e))n.castShadow=n.receiveShadow=!0,r.add(n);return r}var ET=`#3b4046`,eE=[`#24272b`,{rough:.5,metal:.5}];function tE(e,t,n,r,i,a,o,s=.95){let c=e.at((t+n)/2,(r+i)/2),l=(n-t)/2,u=(i-r)/2;c.box(-l+.1,l-.1,0,s*.8,-u+.1,u-.1,`#1c3018`);for(let e=-l+.3;e<=l-.2;e+=.75)for(let t=-u+.3;t<=u-.2;t+=.75){if(Math.min(l-Math.abs(e),u-Math.abs(t))>1.2&&a()<.5)continue;let n=new Tm(.52+a()*.14,7,5).rotateY(a()*6).scale(1,.62,1).translate(e+a()*.2,s*.72+a()*.1,t+a()*.2);c.add(n,i8([`#35561f`,`#2c4b20`,`#466a2a`,`#3c5c26`],a),{rough:.95})}o.push({x0:t,x1:n,z0:r,z1:i})}var nE=`
  float behind = pow(max(dot(normalize(vW - cameraPosition), uSunDir), 0.0), 4.0);
  reflectedLight.directDiffuse += diffuseColor.rgb * uSun * uSunPower * (0.03 + 0.1 * behind);`,rE=`float far = max(transformed.y - 3.0, 0.0); transformed.xz += sin(uTime * vec2(0.9, 0.7) + instanceMatrix[3].z + transformed.y * 0.15) * far * far * 0.0009;`;function iE(e,t,n){let r=e.index.array,i=e.attributes.position,a=n?3:6,o=Math.floor(r.length/a),s=new G,c=new G,l=new G,u=(e,t)=>t.fromBufferAttribute(i,r[e]),d=Array.from({length:o},(e,t)=>({k:t,rank:n?-u(t*a,s).sub(u(t*a+1,c)).cross(u(t*a+2,l).sub(c)).lengthSq():t*.618034%1})).sort((e,t)=>e.rank-t.rank);e.setIndex(d.flatMap(({k:e})=>Array.from(r.slice(e*a,e*a+a))));let f=Math.round(o*t)*a;return t=>(t.onBeforeShadow=()=>e.setDrawRange(0,f),t.onAfterShadow=()=>e.setDrawRange(0,1/0),t)}function aE(e,t,n=!1){let r=d8(1024,384,r=>{r.fillStyle=`#04633f`,r.fillRect(0,0,1024,384),r.strokeStyle=r.fillStyle=`#f4f7f2`,r.lineWidth=9,r.beginPath(),r.roundRect(12,12,1e3,360,40),r.stroke(),r.textAlign=`center`;let i=n?430:512,a=n?700:880;m8(r,e,i,182,a,142,650),m8(r,t,i,306,a,84,650),n&&(r.translate(890,200),r.rotate(Math.PI/4),r.fill(new Path2D(`M0-128 74-34 48-14 20-48V118H-20V-48L-48-14-74-34z`)))}),i=new J,a=new l8,o=`#8b9196`,s={rough:.45,metal:.7};for(let e of[-10.6,10.6])a.rod(e,0,0,.2,8.4,o,s,12),a.box(e-.4,e+.4,.1,.4,-.4,.4,`#9b978f`);for(let e of[7,8.1])for(let t of[-.35,.35])a.beam([-10.6,e,t],[10.6,e,t],.06,o,s);for(let e=-10;e<10;e+=1.6)for(let t of[-.35,.35])a.beam([e,7,t],[e+.8,8.1,t],.03,o,s,4),a.beam([e+.8,8.1,t],[e+1.6,7,t],.03,o,s,4);return a.box(.2,8.6,5.55,8.7,.4,.48,`#6d7276`,s),a.box(.4,8.4,5.2,5.3,.9,1.15,`#54595e`,s),i.add(new X(new wm(8.4,3.15).translate(4.4,7.125,.5),h8(r,.75)),a.mesh()),i}var oE=new Image,sE={stop:[new Y(`#ff2a1a`),0],slow:[new Y(`#ffb21e`),1],go:[new Y(`#22ffa0`),2]},cE=class{group=new J;heads=[];lamps;shown=[];off=new Y(`#120d0b`);constructor(e){let t=[],n=[];for(let r of l)for(let i=0;i<4;i++){if(!xT(0,r,i))continue;let a=ST(0,r*200,i);t.push(a);let o=a.clone().multiply(new q().makeTranslation(11.6,0,-11.6)).elements;e.push({x0:o[12]-.2,x1:o[12]+.2,z0:o[14]-.2,z1:o[14]+.2}),this.heads.push({row:r,ns:i%2==0,at:n.length});for(let e of[3.6,11.2])for(let t=0;t<3;t++)n.push(a.clone().multiply(new q().makeTranslation(e,(e>5?3.6:6.3)-t*.4,-11.36)))}let r=new l8,i=`#7b8186`,a={rough:.45,metal:.6};r.rod(11.6,Sb,-11.6,.16,6.9,i,a,10,.11),r.rod(11.6,Sb,-11.6,.26,.3,i,a,10),r.beam([11.6,6.75,-11.75],[3.4,7,-11.75],.075,i,a,8);for(let[e,t]of[[3.6,6.3],[11.2,3.6]]){r.box(e-.23,e+.23,t-1.04,t+.24,-11.76,-11.4,`#1d1f21`,{rough:.6}),r.box(e-.36,e+.36,t-1.16,t+.36,-11.74,-11.7,`#141516`,{rough:.7});for(let n=0;n<3;n++){r.box(e-.17,e+.17,t-n*.4+.15,t-n*.4+.17,-11.4,-11.16,`#141516`);for(let i of[-1,1])r.box(e+i*.16-.01,e+i*.16+.01,t-n*.4-.05,t-n*.4+.16,-11.4,-11.2,`#141516`)}}r.box(11.4,11.8,2.3,2.7,-11.45,-11.2,`#1d1f21`),r.box(11.55,11.65,1.05,1.25,-11.42,-11.36,`#c9a227`);let o=s8(r.mesh().geometry,xb,t);o.castShadow=!0,this.group.add(o),this.lamps=s8(new _f(.15,18),new sh({vertexShader:`varying vec3 vC; varying vec2 vUv; void main() { vC = instanceColor; vUv = uv - 0.5; gl_Position = projectionMatrix * viewMatrix * instanceMatrix * vec4(position, 1.0); }`,fragmentShader:`varying vec3 vC; varying vec2 vUv; void main() { gl_FragColor = vec4(vC * (2.2 - length(vUv) * 2.0), 1.0); ${_b} }`}),n),n.forEach((e,t)=>this.lamps.setColorAt(t,this.off)),this.group.add(this.lamps)}update(e){this.heads.forEach((t,n)=>{let r=c.row===t.row,i=r?`stop`:g(t.row,t.ns,e),a=r&&e%1.2>.6,o=`${i}${a}`;if(this.shown[n]===o)return;this.shown[n]=o;let[s,l]=sE[i];for(let e=0;e<6;e++)this.lamps.setColorAt(t.at+e,e%3===l&&!a?s:this.off);this.lamps.instanceColor.needsUpdate=!0})}},lE=class{group=new J;signals;rain=function(){let e=new Float32Array(7200),t=r8(5);for(let n=0;n<e.length;n++)e[n]=t();let n=new wm(1,1);n.setAttribute(`aSeed`,new td(e,4));let r=new ld(n,new sh({transparent:!0,depthWrite:!1,uniforms:pb,vertexShader:`
      ${mb} attribute vec4 aSeed; varying float vA;
      void main() {
        vec3 b = vec3(30.0, 16.0, 30.0), p = vec3(aSeed.xy, aSeed.z) * b;
        p.y -= uTime * (13.0 + aSeed.w * 4.0); p.x += uTime * 1.2;
        p = mod(p - cameraPosition + b * 0.5, b) - b * 0.5 + cameraPosition;
        vec4 v = viewMatrix * vec4(p, 1.0);
        vec3 fall = normalize((viewMatrix * vec4(0.09, -1.0, 0.0, 0.0)).xyz);
        v.xyz += fall * position.y * 0.55; v.x += position.x * 0.008;
        vA = smoothstep(0.6, 2.0, -v.z) * (0.10 + 0.12 * aSeed.w);
        gl_Position = projectionMatrix * v;
      }`,fragmentShader:`${mb} varying float vA; void main() { gl_FragColor = vec4(uHorizon * 0.9 + vec3(1.0, 0.8, 0.5) * uNight * 0.15, vA); ${_b} }`}),1800);return r.frustumCulled=!1,r.renderOrder=9,r.visible=!1,r}();greenery=[];constructor(e,t,n,r){let a=r8(7331),{group:o,lamps:s}=function(e,t,n){let r=new u8,a=(e,n,r=.15)=>t.push({x0:e-r,x1:e+r,z0:n-r,z1:n+r}),o=[],s=(e,t,n)=>{if(!I(e,t))return;let i=r.at(e,t,n);i.rod(0,0,0,.17,.5,ET,void 0,10,.13),i.rod(0,.5,0,.1,7.3,ET,void 0,8,.065),i.beam([0,7.7,0],[0,8.1,1.2],.045,ET),i.beam([0,8.1,1.2],[0,8.2,2.7],.04,ET),i.box(-.17,.17,8.12,8.24,2.55,3.3,`#4c5157`,{rough:.5,metal:.6}),o.push(o8(e,Sb,t,n)),a(e,t)};for(let e of rp)for(let t of[-1,1])for(let n=te;n<=0;n+=40)n%200&&s(e*160+t*11,n,t>0?-Math.PI/2:Math.PI/2);for(let e of l)for(let t of[-1,1])for(let n=-160;n<=160;n+=40)n%160&&s(n,e*200+t*11,t>0?Math.PI:0);wT(7,3.4,10.25,(t,n,i)=>{if(!I(t,n)||e()<.25)return;let a=r.at(t,n,i);a.rod(0,0,0,.032,1.15,`#7d8388`,void 0,6),a.box(-.085,.085,1.12,1.36,-.06,.06,`#555b61`,{rough:.4,metal:.7}),a.box(-.055,.055,1.22,1.33,.06,.066,`#9fb0a8`,{rough:.2})}),i.length=0,wT(17,9,10.7,(o,s,c,l,u)=>{if(!I(o,s))return;let d=r.at(o,s,c),f=e();if(f<.16){if(u===0&&l&&o>0&&Math.abs(s- -500)<18)return;i.push([o,s]),d.rod(0,0,0,.13,.56,`#c9a227`,{rough:.45},12),d.rod(0,.56,0,.14,.16,`#c9a227`,{rough:.45},12,.05),d.beam([-.24,.4,0],[.24,.4,0],.06,`#c9a227`,{rough:.45},8),d.rod(0,0,0,.18,.05,`#c9a227`,{rough:.5},12),a(o,s)}else if(f<.42)d.rod(0,.06,0,.27,.86,`#23382f`,{rough:.5,metal:.3},14,.3),d.rod(0,.92,0,.32,.07,`#1b2c25`,{rough:.5,metal:.3},14),d.rod(0,.99,0,.2,.04,`#0d0f0e`,0,14),a(o,s,.25);else if(f<.62){for(let e of[0,1,2])d.box(-.9,.9,.42,.46,-.2+e*.15,-.08+e*.15,`#7a5232`,{rough:.7});for(let e of[0,1])d.box(-.9,.9,.6+e*.17,.73+e*.17,.27,.31,`#7a5232`,{rough:.7});for(let e of[-.7,.7])d.box(e-.03,e+.03,0,.42,-.18,.24,...eE),d.box(e-.03,e+.03,.42,.9,.24,.28,...eE);t.push({x0:o-.6,x1:o+.6,z0:s-.6,z1:s+.6})}else if(f<.76)[`#b3261e`,`#1f4a8a`,`#d9a520`,`#e6e4dc`].slice(0,2+Math.floor(e()*3)).forEach((e,t)=>{let n=t*.5-.6;d.box(n-.22,n+.22,.32,1.08,-.2,.2,e,{rough:.45}),d.box(n-.17,n+.17,.72,1.02,-.21,-.2,`#d8dad5`,{rough:.2}),d.box(n-.05,n+.05,0,.32,-.05,.05,...eE)}),t.push({x0:o-.8,x1:o+.8,z0:s-.5,z1:s+.5});else if(f<.84&&l&&u===0){for(let e of[-1.7,1.7])for(let t of[0,1.15])d.box(e-.04,e+.04,0,2.45,t-.04-.4,t+.04-.4,...eE);d.box(-1.95,1.95,2.45,2.55,-.6,.95,`#2c3136`,{rough:.4,metal:.6}),d.box(-1.95,1.95,2.4,2.45,-.5,.85,`#fff3d8`,.25),d.box(-1.2,1.2,.42,.48,.3,.66,`#8d949a`,{rough:.4,metal:.7}),d.box(-1.7,1.7,.3,.34,.74,.78,...eE),d.box(-1.7,1.7,2.1,2.14,.74,.78,...eE),d.box(1.62,1.7,.5,2.2,-.3,.65,`#d35a3a`,.35),t.push({x0:o-1,x1:o+1,z0:s-1.9,z1:s+1.9})}else if(f<.97){let e=f<.88?`cabinet`:f<.93?`utility`:`trash`;n.want(e,o,Sb,s,c,0,[.5,.5])}});for(let t of[-1,1]){let n=t*160+11.35,i=[-.95,-.35,.35,.95];for(let t=te+25;t<0;t+=50){let o=r.at(n,t);o.rod(0,0,0,.17,10.6,`#5c4633`,{rough:.95},8,.12);for(let e of[9.4,10.1])o.box(-1.1,1.1,e,e+.12,-.06,.06,`#4f3c2c`,{rough:.95});for(let e of i)o.rod(e,10.22,0,.04,.14,`#9db0a4`,{rough:.3},6);if(e()<.5&&o.rod(.36,8.1,0,.24,.85,`#8d9296`,{rough:.5,metal:.4},12),a(n,t),!(t+50>=0))for(let e of[...i,0]){let t=e?10.36:7.6,n=e?.9:1.1,r=r=>[e,t-n*4*r*(1-r),r*50];for(let t=0;t<6;t++)o.beam(r(t/6),r((t+1)/6),e?.012:.028,`#15161a`,{rough:.8},3)}}}let{lot:c,gate:u}=ge,d=(e,n,i,a)=>{let o=r.at(0,0,0,0);o.box(e,n,0,2.3,i,a,`#d9c3a5`),o.box(e-.06,n+.06,2.3,2.42,i-.06,a+.06,`#b9a084`),t.push({x0:e,x1:n,z0:i,z1:a})};d(c.x0-.6,c.x0-.35,c.z0-.6,c.z1+.6),d(c.x0-.6,c.x1,c.z0-.6,c.z0-.35),d(c.x0-.6,c.x1,c.z1+.35,c.z1+.6);for(let[n,i]of[[c.z0,u.z0-.5],[u.z1+.5,c.z1]])tE(r,c.x1+.3,c.x1+1.3,n,i,e,t);for(let e of[u.z0-.4,u.z1+.4])r.at(c.x1+.8,e).box(-.35,.35,0,2.9,-.35,.35,`#d9c3a5`),t.push({x0:c.x1+.4,x1:c.x1+1.2,z0:e-.4,z1:e+.4});for(let[n,i]of[[-93,-83],[-137,-127]])tE(r,46,66,n,i,e,t,1.1);return tE(r,9.9,12.6,-82.4,-78.6,e,t,.5),{group:r.group(),lamps:o}}(a,n,r);this.signals=new cE(n),this.greenery=[function(e,t,n){let r=new J,i=t.map(()=>[]);wT(16,13,11.6,(t,r,a,o,s)=>{!I(t,r,!0)||o&&s===0||e()<.3||(i[e()<.5?0:1].push(o8(t,Sb,r,e()*6.28,.8+e()*.35)),n.push({x0:t-.2,x1:t+.2,z0:r-.2,z1:r+.2}))});for(let[t,n,r]of[[1,56,-88],[0,56,-132.5],[0,63.5,-88],[1,-78,-150],[1,-78,-100],[0,-40,-151]])i[t].push(o8(n,Sb,r,e()*6,1));return t.forEach((e,t)=>{let n=bb(new lh({map:e.barkMap,roughness:.95}),`bark`,{vertex:rE}),a=bb(new lh({map:e.leafMap,alphaTest:.4,roughness:.85,side:2}),`leaf`,{both:`varying float vKind;`,vertex:`vKind = fract(instanceMatrix[3].x * 0.37 + instanceMatrix[3].z * 0.23); ${rE}`,albedo:`float lum = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
        diffuseColor.rgb = vKind < 0.3 ? vec3(0.40, 0.27, 0.66) * (0.16 + lum * 1.5) : diffuseColor.rgb * vec3(0.56, 0.57, 0.4) * (0.7 + vKind * 0.4);`,normal:`normal = normalize((viewMatrix * vec4(normalize(vec3(N.x, abs(N.y) + 0.5, N.z)), 0.0)).xyz); N = inverseTransformDirection(normal, viewMatrix);`,light:nE}),o=iE(e.bark,.25,!0),s=iE(e.leaf,.6,!1);r.add(TT(i[t],t=>[o(s8(e.bark,n,t)),s(s8(e.leaf,a,t))]))}),r}(a,t.trees,n)],this.group.add(o,function(e){let t=s8(new wm(1,1),new sh({uniforms:pb,transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      ${mb} varying vec2 vUv; varying float vFade;
      void main() {
        vUv = uv - 0.5;
        vec4 v = viewMatrix * vec4((instanceMatrix * vec4(0.0, 8.05, 2.95, 1.0)).xyz, 1.0);
        vFade = exp(v.z * 0.006) * (1.0 + uWet * 0.6);
        v.xy += position.xy * (3.2 + uWet * 2.0);
        gl_Position = uNight < 0.05 ? vec4(2.0) : projectionMatrix * v;
      }`,fragmentShader:`
      ${mb} varying vec2 vUv; varying float vFade;
      void main() {
        float d = length(vUv) * 2.0;
        gl_FragColor = vec4(vec3(1.0, 0.72, 0.42) * (exp(-d * 7.0) * 0.8 + smoothstep(0.12, 0.02, d) * 2.4) * uNight * vFade * smoothstep(1.0, 0.7, d), 1.0);
        ${_b}
      }`}),e);return t.frustumCulled=!1,t.renderOrder=5,t}(s),function(e,t,n){let r=new vf(.13,.21,12,9,9);{let e=r.getAttribute(`position`);for(let t=0;t<e.count;t++){let n=e.getY(t)/12+.5,r=(n<.06?1.5:1)*(Math.round(n*9)%2?1.05:.97);e.setXYZ(t,e.getX(t)*r+n*n*.7,n*12,e.getZ(t)*r)}r.computeVertexNormals()}let i=[],a=[],o=[],s=[],c=[];for(let t=0;t<46;t++){let n=t>35,r=t*2.399+e()*.3,l=n?-1.05-e()*.35:1.25-t/35*1.75,u=(n?1.6:2.7)+e()*.7,d=n?.2:1.35,[f,p]=[Math.cos(r),Math.sin(r)];for(let e=0;e<=6;e++){let r=e/6,m=r*u*Math.cos(l)*(1-.14*r)+.1,h=12.05+Math.sin(l)*r*u-d*r*r*u*.38,g=.5*(n?.8:1),_=.24*g;for(let e of[-1,0,1])i.push(.7+f*m-p*e*g,h-Math.abs(e)*_*(1+r),p*m+f*e*g),a.push(f*.45-p*e*.3,.8,p*.45+f*e*.3),o.push(.5+e*.5,r),s.push(+!!n);if(e)for(let n of[0,1]){let r=t*7*3+(e-1)*3+n;c.push(r,r+1,r+3,r+1,r+4,r+3)}}}let l=new gc;l.setAttribute(`position`,new Es(new Float32Array(i),3)),l.setAttribute(`normal`,new Es(new Float32Array(a),3)),l.setAttribute(`uv`,new Es(new Float32Array(o),2)),l.setAttribute(`aDry`,new Es(new Float32Array(s),1)),l.setIndex(c);let u=bb(new lh({roughness:.95}),`palm-bark`,{vertex:rE,albedo:`float ring = texture2D(tNoise, vec2(vW.x + vW.z, vW.y * 3.0) * 0.21).r; diffuseColor.rgb = vec3(0.235, 0.21, 0.18) * (0.45 + 0.8 * ring) * (0.86 + 0.14 * smoothstep(0.3, 0.6, fract(vW.y * 4.0 + ring * 0.7))) * (0.75 + 0.5 * texture2D(tNoise, vec2(vW.x - vW.z, vW.y * 0.2) * 1.7).g);`}),d=bb(new lh({map:t,alphaTest:.42,roughness:.85,side:2}),`frond`,{both:`varying float vDry;`,vertexHead:`attribute float aDry;`,vertex:`vDry = aDry; ${rE} transformed.y += sin(uTime * 2.0 + position.x * 2.0 + instanceMatrix[3].z) * 0.05 * length(position.xz) * (1.0 - aDry);`,albedo:`diffuseColor.rgb = mix(diffuseColor.rgb * vec3(0.66, 0.66, 0.46), vec3(0.24, 0.17, 0.1) * (0.5 + diffuseColor.g), vDry);`,light:nE}),f=[];wT(13.333,6.7,11.1,(t,r,i,a,o)=>{if(!I(t,r)||!(a&&o===0)&&e()<.62)return;let s=.72+e()*.5;f.push(o8(t,Sb,r,e()*6.28,1,s,1)),n.push({x0:t-.22,x1:t+.22,z0:r-.22,z1:r+.22})});for(let[t,n]of[[14,-80.4],[47.5,-89],[47.5,-131.5],[-76.5,-60.5],[-13,-115],[-13,-95]])f.push(o8(t,Sb,n,e()*6,1,.8+e()*.3,1));return TT(f,e=>[s8(r,u,e),s8(l,d,e)])}(a,t.frond,n),...this.greenery,this.signals.group,function(){let e=new CT,t=Sb+2.13;for(let n of[-1,1])for(let r of l){let i=yT(pe[-r].name,he[n+1].block,36,9,14),a=yT(he[n+1].name,pe[-r].block,36,9,14);for(let o=0;o<4;o++){if(!xT(n,r,o))continue;let s=bT(n*160,r*200,o).multiply(new q().makeTranslation(10.4,0,14.6)),c=s.clone().multiply(new q().makeRotationY(Math.PI/2));e.post(s,3.4),e.hang(uT,s,0,t+.08,.036),e.hang(lT,s,0,t+.63,.036),e.hang(o%2?a:i,s,0,3.51,0,!0),e.hang(o%2?i:a,c,0,3.77,0,!0)}}let n=he[1];for(let t of l){let r=yT(pe[-t].name,n.block,96,22,9.5),i=yT(n.name,pe[-t].block,72,22,9.5);for(let n=0;n<4;n++){if(!xT(0,t,n))continue;let a=bT(0,t*200,n),o=n%2?i:r;e.hang(o,a,7.4,6.48,-11.66),n===1&&t===0||n===3&&t===-3||e.hang(mT,a,4.5,6.32,-11.66)}}for(let n of rp)for(let r of[0,1,2])for(let i of[o8(n*160+10.4,0,-200*r-33),o8(n*160-10.4,0,-200*(r+1)+33,Math.PI)])e.post(i,t+.9),e.hang(dT,i,0,t+.457,.036);let r=[...rp.flatMap(e=>ne.flatMap(t=>[o8(e*160+10.4,0,t+3.4),o8(e*160-10.4,0,t-3.4,Math.PI)])),...l.flatMap(e=>Cf.flatMap(t=>[o8(t-3.4,0,e*200+10.4,-Math.PI/2),o8(t+3.4,0,e*200-10.4,Math.PI/2)]))];for(let n of r)e.post(n,t+1.4),e.hang(pT,n,0,t+.152,.036),e.hang(fT,n,0,t+.88,.036);let i=(n,r,i,a)=>{if(!I(n,r))return;let o=o8(n,0,r,i+Math.PI/4);e.post(o,t+a.length*.48),a.forEach((n,r)=>e.hang(n,o,0,t+.23+(a.length-1-r)*.475,.036))},a=(e,t)=>{for(let n of[23,e-23])t(n,[_T]);for(let n of e>160?[44,100,164]:[44,102])t(n,[hT,gT])};for(let e of rp)for(let t of[-1,1])for(let n=te;n<0;n+=200)a(200,(r,a)=>i(e*160+t*10.45,n+r,t>0?-Math.PI/2:Math.PI/2,a));for(let e of l)for(let t of[-1,1])for(let n=-160;n<160;n+=160)a(160,(r,a)=>i(n+r,e*200+t*10.45,t>0?Math.PI:0,a));let o=o8(10.6,0,-26);for(let n of[-.6,.6])e.post(o.clone().multiply(new q().makeTranslation(n,0,0)),t+.46);return e.hang(vT,o,0,t+.23,.036),e.build()}(),this.rain);let c=(e,t,n,r=0)=>{e.position.set(t,0,n),e.rotation.y=r,e.traverse(e=>{e.receiveShadow=!0}),this.group.add(e)};c(aE(`LA Customs`,`NEXT RIGHT`,!0),0,-236),c(aE(pe[3].name.replace(/ St$/,` Street`),`NEXT SIGNAL`),0,-440),e.slice(0,me.length).forEach((e,t)=>c(function(e,t){let[n,r]=[1600,800],i=i=>{i.fillStyle=`#2f3a42`,i.fillRect(0,0,n,r),oE.naturalWidth&&i.drawImage(oE,0,t%2*800,1600,800,0,0,n,r);let a=i.createLinearGradient(0,0,n,0);for(let[e,t]of[[0,.72],[.55,.45],[1,0]])a.addColorStop(e,`rgba(12,16,20,${t})`);i.fillStyle=a,i.fillRect(0,0,n,r),i.fillStyle=`#f6f2e8`;let o=104,s;do i.font=`700 ${o}px ${f8}`,s=p8(i,e.quote,n*.72),o-=4;while(s.length*o*1.06>r-250);s.forEach((e,t)=>i.fillText(e,80,60+o+t*o*1.08)),m8(i,e.author,80,r-70,n*.4,46,500),i.fillStyle=`rgba(0,0,0,.13)`;for(let e=200;e<n;e+=200)i.fillRect(e,0,2,r);i.fillRect(0,r/2,n,2);let c=i.createLinearGradient(0,0,0,r);c.addColorStop(0,`rgba(225,215,195,.16)`),c.addColorStop(1,`rgba(70,60,50,.12)`),i.fillStyle=c,i.fillRect(0,0,n,r)},a=d8(n,r,i);oE.addEventListener(`load`,()=>{i(a.image.getContext(`2d`)),a.needsUpdate=!0},{once:!0}),oE.src||=`/LA-Driving-School/textures/road.webp`;let[o,s,c]=[11,5.5,6.2],l=new J,u=new l8,d=`#575c61`,f={rough:.55,metal:.6};u.box(-o/2-.15,o/2+.15,c-.15,c+s+.15,-.12,.12,`#33373b`,f);for(let e of[-o/3,0,o/3])u.rod(e,0,-.5,.16,c+s*.7,d,f,8),u.beam([e,4.2,-2.6],[e,c+s*.6,-.5],.08,d,f);u.box(-o/2,o/2,c-.4,c-.34,.2,1.1,d,f);for(let e of[-4,-1.3,1.3,4])u.beam([e,c-.35,.3],[e,c-.5,1.5],.03,d,f,5),u.box(e-.25,e+.25,c-.55,c-.4,1.4,1.65,`#22262a`,f);return l.add(new X(new wm(o,s).translate(0,c+s/2,.14),h8(a,.9)),u.mesh()),l}(e,t),me[t].x,me[t].z,me[t].yaw))}update(e){this.signals.update(e),this.rain.visible=pb.uWet.value>.9}},uE={size:2048,half:46,away:170},dE={x:205,north:-645,south:45,top:70},fE=class{renderer;scene=new yo;ground;solids=[];props=new vw(this.solids);places=new sw(this.props);light=ES();look=0;street;city;backdrop;relief;sun=new f_(`#fff`,1);whole=new f_().shadow;nowhere=new u_;stale=!0;pmrem;envScene=new yo;tubes=new J;day;studio;from=0;mix=1;refreshed=1;focus=new G;constructor(e,t,n){var r,i;this.renderer=e,this.pmrem=new m0(e),this.ground=new e8(t.asphalt,t.concrete),this.street=new lE(n,t,this.solids,this.props),this.backdrop=new mw(t.facades),this.solids.push(...this.places.solids);let{group:s,relief:c}=function(e,t,n,r){let i=r8(20413),a=new J,o=new vx,s=gx(e),c=h8(r,.9),l=new Map,u=(e,t)=>{let n=`${Math.floor(e/80)}|${Math.floor(t/100)}`;return l.has(n)||l.set(n,{walls:new _x,trim:new l8,names:new r5,named:!1}),l.get(n)},d=e=>{let t=parseInt(e.slice(1),16);return[t>>16,t>>8&255,t&255].map(e=>(e/255)**2.2)},f=0,p=[],m=[],h=new r5,g=new r5,_=0,y=0,b=(e,t,n,r,a,o)=>{let s=Math.hypot(n-e,r-t),c=-(r-t)/s,l=(n-e)/s;if(s<10||o-a<8||o>62||i()<.35)return;let u=Math.min(12,s-1.5),d=u/1.5,f=_++%4,p=f%2*.375,m=f<2?.5:0;h.part((e+n)/2+c*.03,o-1-d/2,(t+r)/2+l*.03,c,l,u,d,[p,m,p+.375,m+.5])},x=[],S=e=>{let t=e.filter(e=>!x.includes(e)),n=i8(t.length?t:e,i);return e.length&&(x.push(n),x.length>14&&x.shift()),n},C=(e,t,n,r,a,o,s,c,l,u)=>{let{walls:d,trim:f}=e,p=s?i8(l5,i):l,m=i8(e5,i),h=0,g=S(m.names),_=c>1?Math.floor(i()*r):-1;r<3&&(_=-1);for(let c=0;c<r;c++){h--||(m=s&&i()<.2?i8([t5.shutter,t5.garage],i):i8(e5,i),h=+(i()<.35),g=S(m.names));let v=c===_?t5.lobby:m,[y,b]=t(c/r),[x,C]=t((c+1)/r),w=(y+x)/2,T=(b+C)/2,E=n/r,D=v===t5.shutter||v===t5.garage;if(d.quad(y,b,x,C,0,E8,1,1,v.front+v.room*.03,D?l:p,u+c*.13,c),!v.names.length)continue;e.named=!0,e.names.add(w+a*.09,3.42,T+o*.09,a,o,Math.min(3.9,E*.8),.65,g);let O=Math.atan2(a,o);if(i()<.3){let e=i8(d5,i),t=E/2-.35;f.at(w,0,T,O);let n=new gc,r=[[-t,3.02,.03],[t,3.02,.03],[t,2.5,1.25],[-t,2.5,1.25],[t,2.26,1.27],[-t,2.26,1.27]];n.setAttribute(`position`,new Es(new Float32Array([0,3,2,0,2,1,3,5,4,3,4,2,0,2,3,0,1,2,3,4,5,3,2,4].flatMap(e=>r[e])),3)),n.computeVertexNormals(),f.add(n,e,{rough:.95});for(let e of[-1,1])f.beam([e*t,2.5,1.22],[e*t,2.62,.05],.015,`#222428`)}else if(i()<.35){f.at(w+a*.62,0,T+o*.62,O),f.box(-.05,.05,3.9,4.75,-.42,.42,`#1c1d22`,{rough:.5}),f.home();for(let t of[-1,1])e.names.add(w+a*.62+o*t*.06,4.32,T+o*.62-a*t*.06,o*t,-a*t,.8,.5,g)}}f.home()},w=(e,t,n,r,a,s,c,l,u,d,f=99)=>{let{walls:h,trim:_}=e,v=f5.includes(a)?f5:p5.includes(a)?p5:null,b=v&&r>2&&i()<.75,x=b?i8(v,i):a,S=b?i8(v,i):a,C=rx(a)[0],w=Math.max(1,Math.round(n/C)),[T,E]=[t(0),t(1)],D=b?[[0,1,x],[1,r-1,a],[r-1,r,S]]:[[0,r,a]];for(let[e,n,r]of D){h.quad(T[0],T[1],E[0],E[1],E8+e*T8,E8+n*T8,w,n-e,r,s,c,0,e);for(let a=0;a<w;a++)for(let d=e;d<Math.min(n,f);d++)if(o.add(...t(a/w),...t((a+1)/w),E8+d*T8,T8,r,s,[a,d,r,c]),v&&r!==$.loft&&r!==$.arch&&i()<.07){let[e,n]=t((a+(i()<.5?.26:.74))/w);m.push(o8(e,E8+d*T8+(r===$.slim?.72:.5),n,Math.atan2(l,u)))}}if(!v)return;let O=Math.atan2(l,u),k=E8+r*T8;if(b)for(let e of r>3?[1,r-1]:[r-1])_.add(i5(n,[[0,-.1],[.36,-.1],[.42,0],[.42,.08],[0,.14]]).applyMatrix4(o8(T[0],E8+e*T8,T[1],O)),d);if(r>3&&i()<.55){let e=w>5?2:1,r=e>1?.3:.2;for(let i=0;i<=w;i+=e){let[e,a]=t(Math.min(1-r/n,Math.max(r/n,i/w)));_.at(e,0,a,O),_.box(-r,r,4.3,k-.5,.1,.4,d),_.box(-r-.06,r+.06,k-.95,k-.6,.1,.46,d),_.home()}}else if(v===p5&&r>1&&w>2){let e=Math.floor(i()*(w-1))+.5;if(i()<.75)for(let n=0;n<Math.min(r,7);n++){let[r,i]=t(e/w);p.push(o8(r,E8+n*T8+.28,i,O))}}if(r>3&&n>12&&i()<.3){let[e,r]=t(i()<.5?.6/n:1-.6/n),a=.75+y++%4/16;_.at(e,0,r,O),_.box(-.17,.17,7.919999999999999,16.32,.55,1.6,`#2a2826`,{rough:.6});for(let e of[-.4,0,.4])_.beam([0,12.12+e*8.4,.2],[0,12.12+e*8.4,.6],.04,`#2a2826`);_.home();for(let t of[-1,1])g.part(e+l*1.075+u*t*.18,12.12,r+u*1.075-l*t*.18,u*t,-l*t,1.05,8.4,[a,0,a+1/16,1])}if(i()<.6){let[e,r]=t(i()<.5?.12/n:1-.12/n);_.rod(e+l*.34,.1,r+u*.34,.055,k-.4,`#5d5a55`,{rough:.6,metal:.3},6)}},T=(e,n,r,a,o=!0)=>{let s=t=>e.x1>t.x0&&e.x0<t.x1&&e.z1>t.z0&&e.z0<t.z1;if(v.some(e=>e.tall&&s(e.r)))return;me.some(e=>s({x0:e.x-8,x1:e.x+8,z0:e.z-7,z1:e.z+22}))&&(n=0);let c=u((e.x0+e.x1)/2,(e.z0+e.z1)/2),{walls:l,trim:p}=c;f++,t.push(e);let m=tx(r),h=ex(r),g=h?`#a7a39c`:i8(s5,i),_=h?i8(u5,i):m?i8(c5,i):d(g),y=m?i8([`#8a7f70`,`#a39a8a`,`#6f675d`],i):h?`#8d8a85`:g,x=E8+n*T8,S=m?$.blankBrick:$.blank,T=[[e.x0,e.z1,e.x1,e.z1,a.south,0,1],[e.x1,e.z1,e.x1,e.z0,a.east,1,0],[e.x1,e.z0,e.x0,e.z0,a.north,0,-1],[e.x0,e.z0,e.x0,e.z1,a.west,-1,0]];for(let[e,t,a,s,u,d,p]of T){let g=Math.hypot(a-e,s-t),v=Math.max(1,Math.round(g/5)),[T,E,D]=rx(r),O=h?Math.max(1,Math.round(g/T*D))/D:Math.max(1,Math.round(g/T)),k=g/9,A=n=>[e+(a-e)*n,t+(s-t)*n],j=u||h||i()<.35,M=h?Math.floor(i()*D)/D:0;n&&(u&&!h?w(c,A,g,n,r,_,f,d,p,y):j?l.quad(e,t,a,s,E8,x,O,n/E,r,_,f,M):(l.quad(e,t,a,s,E8,x,k,n/3,S,_,f),b(e,t,a,s,E8,x))),!u||!o?l.quad(e,t,a,s,0,E8,h?O:k,E8/T8/(h?E:3),h?r:S,_,f):C(c,A,g,v,d,p,m,n,_,f)}p.home();let E=h?.05:.34;if(p.box(e.x0-E,e.x1+E,x-.02,x+.16,e.z0-E,e.z1+E,y),!h){let e=[a.south,a.east,a.north,a.west];n&&T.forEach(([t,n,r,i,,a,o],s)=>{e[s]&&(p.add(i5(Math.hypot(r-t,i-n),[[0,-.16],[.3,-.16],[.36,-.1],[.36,.02],[.27,.1],[0,.12]]).applyMatrix4(o8(t,E8,n,Math.atan2(a,o))),y),p.add(i5(Math.hypot(r-t,i-n),[[0,-.62],[.3,-.62],[.34,-.5],[.34,-.34],[.46,-.24],[.58,-.06],[.62,.16],[0,.16]]).applyMatrix4(o8(t,x,n,Math.atan2(a,o))),y),e[(s+1)%4]&&p.box(r-.3,r+.3,E8,x,i-.3,i+.3,y))}),r===$.spanish&&n&&T.forEach(([t,n,r,a,,o,s],c)=>{e[c]&&p.add(function(e){let t=Math.max(4,Math.round(e/.34)),n=e/t,r=[],i=(e,t)=>{let n=[t[0],t[1]-.62,t[2]+.85],i=[e[0],e[1]-.62,e[2]+.85];r.push(...e,...i,...n,...e,...n,...t)};for(let e=0;e<t;e++){let t=e*n,a=[[t,0,0],[t+n*.16,.09,0],[t+n*.4,.13,0],[t+n*.64,.09,0],[t+n*.8,0,0],[t+n,0,0]];for(let e=0;e<5;e++)i(a[e],a[e+1]);for(let e=1;e<4;e++)r.push(a[0][0],-.62,.85,a[e+1][0],a[e+1][1]-.62,.85,a[e][0],a[e][1]-.62,.85)}r.push(0,-.62,.85,0,-.72,.85,e,-.72,.85,0,-.62,.85,e,-.72,.85,e,-.62,.85),r.push(0,-.72,.85,0,-.72,0,e,-.72,0,0,-.72,.85,e,-.72,0,e,-.72,.85);let a=new gc;return a.setAttribute(`position`,new Es(new Float32Array(r),3)),a.computeVertexNormals(),a}(Math.hypot(r-t,a-n)).applyMatrix4(o8(t,x+.75,n,Math.atan2(o,s))),i8([`#b5603c`,`#a8553a`,`#bd6f48`],i),{rough:.9})})}let D=x+(h?.9:.75);p.box(e.x0,e.x1,x,D,e.z0,e.z0+.22,y),p.box(e.x0,e.x1,x,D,e.z1-.22,e.z1,y),p.box(e.x0,e.x0+.22,x,D,e.z0,e.z1,y),p.box(e.x1-.22,e.x1,x,D,e.z0,e.z1,y);let O=(e,t)=>e+1.2+i()*Math.max(.1,t-e-4);for(let t=0;t<1+i()*3;t++){let t=O(e.x0,e.x1),n=O(e.z0,e.z1),r=.8+i()*.8;p.box(t,t+1.7,x+.15,x+r,n,n+1.3,`#a9adb0`,{rough:.5,metal:.4}),p.rod(t+.85,x+r,n+.65,.42,.14,`#4c5054`,{rough:.6,metal:.4},12)}if(n>2&&i()<.5){let t=O(e.x0,e.x1),n=O(e.z0,e.z1);p.box(t,t+2.6,x,x+2.6,n,n+2.6,y)}i()<.4&&p.rod(O(e.x0,e.x1),x,O(e.z0,e.z1),.03,3+i()*3,`#8c9094`)},E=(e,t,n,r,i,a,o,s=0)=>{let c=Math.hypot(t.bx-t.ax,t.bz-t.az),[l,u,d]=rx(i),f=c/l*d;e.quad(t.ax,t.az,t.bx,t.bz,n,r,(f<1?f:Math.round(f))/d,(r-n)/T8/u,i,a,o,s,n/T8/u)},D=e=>e<2?0:E8+Math.max(0,Math.round((e-E8)/T8))*T8,O=e=>{let n=u(e.x,e.z),{walls:r,trim:a}=n,o=e.height>62?i8(A,i):e.height>24?i8(j,i):i8(k,i),s=tx(o),c=ex(o),l=i8(s5,i),p=s?$.blankBrick:$.blank,m=c?i8(u5,i).map(e=>e*1.6):s?i8(c5,i):d(l),h=s?i8([`#8a7f70`,`#a39a8a`,`#6f675d`],i):c?`#8d8a85`:l;f++;for(let l of e.walls){let e=D(l.y1),u=D(l.y0),d=Math.hypot(l.bx-l.ax,l.bz-l.az),g=-(l.bz-l.az)/d,_=(l.bx-l.ax)/d;if(e-u<.5)continue;if(!l.front||d<3){let n=l.cut||!c&&d>5&&i()<.5,a=n&&!c&&e-u>26?D(u+12+i()*10):e;E(r,l,u,a,n?p:o,m,f),a<e&&E(r,l,a,e,o,m,f),n&&!l.cut&&!c&&b(l.ax,l.az,l.bx,l.bz,u,a),l.cut&&t.push({x0:Math.min(l.ax,l.bx,l.ax-g*.5),x1:Math.max(l.ax,l.bx,l.ax-g*.5),z0:Math.min(l.az,l.bz,l.az-_*.5),z1:Math.max(l.az,l.bz,l.az-_*.5)});continue}t.push({x0:Math.min(l.ax,l.bx,l.ax-g*3),x1:Math.max(l.ax,l.bx,l.ax-g*3),z0:Math.min(l.az,l.bz,l.az-_*3),z1:Math.max(l.az,l.bz,l.az-_*3)});let v=e=>[l.ax+(l.bx-l.ax)*e,l.az+(l.bz-l.az)*e],y=Math.round((e-E8)/T8),x=Math.atan2(g,_);c?E(r,l,E8,e,o,m,f):y&&w(n,v,d,y,o,m,f,g,_,h,7),C(n,v,d,Math.max(1,Math.round(d/5)),g,_,s,y,m,f);let S=(e,t)=>a.add(i5(d,t).applyMatrix4(o8(l.ax,e,l.az,x)),h);y&&S(E8,[[0,-.16],[.3,-.16],[.36,-.1],[.36,.02],[.27,.1],[0,.12]]);let T=c?.4:y>7?1.9:1;S(e,[[0,-.62],[.3,-.62],[.34,-.5],[.34,-.34],[.46,-.24],[.58,-.06],[.62,.16],[0,.16]].map(([e,t])=>[e*T,t*T])),y>7&&!c&&S(10.8,[[0,-.12],[.22,-.12],[.26,.06],[0,.1]])}if(!e.roof.length)return;let g=v8(e.roof,D);g.computeVertexNormals(),a.add(g,i8([`#8d8a85`,`#a19c92`,`#77746f`,`#b5b0a6`],i));let _=g.getAttribute(`position`);for(let t=0,n=4;t<_.count&&n;t+=3){let[r,o]=[0,2].map(n=>(e.roof[t*3+n]+e.roof[t*3+3+n]+e.roof[t*3+6+n])/3),s=_.getY(t);if(Math.abs((e.roof[t*3+3]-e.roof[t*3])*(e.roof[t*3+8]-e.roof[t*3+2])-(e.roof[t*3+6]-e.roof[t*3])*(e.roof[t*3+5]-e.roof[t*3+2]))/2<60)continue;let c=.9+i()*1.4;a.box(r-1,r+1,s,s+c,o-.8,o+.8,`#a9adb0`,{rough:.5,metal:.4}),a.rod(r,s+c,o,.42,.14,`#4c5054`,{rough:.6,metal:.4},12),n--}},k=[$.wide,$.pair,$.long,$.spanish,$.deco,$.arch,$.loft,$.slim,$.wide,$.spanish],A=[$.grid,$.glass,$.ribbon,$.fins,$.office,$.slab],j=[$.arch,$.loft,$.deco,$.slim,$.pair,$.long,$.arch,$.loft,$.deco,$.slab],M=[],N=(e,t,r)=>{let[i,a,o,s]=t?[`z0`,`z1`,`x0`,`x1`]:[`x0`,`x1`,`z0`,`z1`],c=r>0?e[o]:e[s],l=[!1,!1];for(let[u,d]of[i,a].entries())for(let i of n)if(i.near)for(let n of i.walls){let[i,a,f,p]=t?[n.az,n.bz,n.ax,n.bx]:[n.ax,n.bx,n.az,n.bz];if(n.y0>4.2||Math.abs(i-e[d])>.6||Math.abs(a-e[d])>.6)continue;let m=Math.min((f-c)*r,(p-c)*r),h=Math.max((f-c)*r,(p-c)*r);m>e[s]-e[o]-.05||h<.05||l[u]||(m>=3?r>0?e[s]=c+m:e[o]=c-m:(e[d]+=u?-.45:.45,l[u]=!0))}return l},ee=(e,t,n,r,a,o,s)=>{let c=Math.min(t,t+n*o),l=Math.max(t,t+n*o);for(let i of[...v.filter(e=>e.tall).map(e=>e.r),...M]){let[u,d,f,p]=e?[i.x0,i.x1,i.z0,i.z1]:[i.z0,i.z1,i.x0,i.x1];if(!(u>=l-.01||d<=c+.01||f>=a-.01||p<=r+.01)){f-r>4&&ee(e,t,n,r,f,o,s),a-p>4&&ee(e,t,n,p,a,o,s);return}}for(let c=r;c<a-4;){let l=i8([10,10,15,15,20],i);a-c-l<8&&(l=a-c);let p={first:c===r,last:c+l>=a-.01},m=i()<.16&&!p.last?2.6:0,h=s(),g=i8(h>5?A:k,i),_=t+n*o,v=Math.min(t,_),y=Math.max(t,_),b=e?{x0:v,x1:y,z0:c,z1:c+l-m}:{x0:c,x1:c+l-m,z0:v,z1:y},x=N(b,e,n);x[0]&&(p.first=!1),x[1]&&(p.last=!1),M.push(b),e?T(b,h,g,{west:n>0,east:n<0,north:p.first,south:p.last}):T(b,h,g,{north:n>0,south:n<0,west:p.first,east:p.last}),x.forEach((r,i)=>{if(!r)return;let a=i?c+l-m-.45:c,o=u(e?t:a,e?a:t).walls,[s,p]=e===n>0?[a,a+.45]:[a+.45,a];e?o.quad(t,s,t,p,0,E8,.05,1,$.blank,d(s5[0]),f):o.quad(s,t,p,t,0,E8,.05,1,$.blank,d(s5[0]),f)}),c+=l}},P=15.2,ne=()=>Math.floor(i()*2.4);m5(n.filter(e=>e.near)),m5(n.filter(e=>!e.near));for(let e of n)e.near&&O(e);let re=(e,t,r,i,a)=>{let o=n.flatMap(e=>e.near?e.walls:[]).filter(n=>n.front&&Math.abs((e?n.ax:n.az)-t)<.2&&Math.abs((e?n.bx:n.bz)-t)<.2).map(t=>(e?[t.az,t.bz]:[t.ax,t.bx]).sort((e,t)=>e-t)).sort((e,t)=>e[0]-t[0]),s=i;for(let[n,i]of[...o,[a,a]])Math.min(n,a)-s>4&&ee(e,t,r,s,Math.min(n,a),12,ne),s=Math.max(s,i)};for(let e of[0,1])for(let t of[0,1,2]){let n=(e-1)*160+P,r=e*160-P,i=-200*t-P,a=-200*(t+1)+P;re(!0,n,1,a,i),re(!0,r,-1,a,i),re(!1,i,-1,n,r),re(!1,a,1,n,r)}for(let e of[-1,1])re(!0,e*175.2,e,te-P,P),re(!1,e>0?P:te-P,e,-175.2,175.2);let ie=new _x,ae=[];for(let e of n){if(e.near)continue;let t=e.height>300,n=t?$.slab:e.height>45?i8(A,i):i8([$.slab,$.office,$.grid,$.ribbon],i),r=1.3+i()*1.2,o=t?[2.5,2.4,2.2]:i8(u5,i).map(e=>e*r);f++;for(let t of e.walls)E(ie,t,t.y0,t.y1,n,o,f);for(let t of e.roof)ae.push(t);if(t){let t=e.walls.filter(t=>t.y1>e.height-1),n=e=>(Math.min(...e)+Math.max(...e))/2;a.add(b8(n(t.flatMap(e=>[e.ax,e.bx])),e.height,n(t.flatMap(e=>[e.az,e.bz])),15))}}let oe=v8(ae);oe.computeVertexNormals();let F=[ie.mesh(gx(e,.6)),new X(oe,bb(new lh({color:`#6a6762`,roughness:1}),`far-roof`,{air:.6,dry:!0}))];for(let e of F)e.castShadow=e.receiveShadow=!1,a.add(e);for(let e of l.values())if(e.walls.empty||a.add(e.walls.mesh(s)),e.trim.empty||a.add(e.trim.mesh()),e.named){let t=new X(e.names.geometry(),c);t.receiveShadow=!0,a.add(t)}for(let[e,t]of[[a5(),p],[o5(),m]]){let n=s8(e,xb,t);n.castShadow=n.receiveShadow=!0,a.add(n)}let I=vb(new yg().load(`/LA-Driving-School/textures/paint.webp`),!0);for(let[e,t]of[[h,n5(I)],[g,h8(I,.8)]]){let n=new X(e.geometry(),t);n.receiveShadow=!0,a.add(n)}return a.add(o.build(e).group),{group:a,relief:o}}(t.facades,this.solids,t.downtown,t.signs);this.relief=c,this.city=[bw(),this.backdrop.group,s,this.street.group,(r=this.solids,(i=new J).add(function(){let e=d8(2048,1536,e=>S8.forEach((t,n)=>{let r=n%4*512,i=Math.floor(n/4)*512,a=r8(40+n);e.fillStyle=`#2b2c30`,e.fillRect(r,i,512,512);for(let t=0;t<900;t++)e.fillStyle=[`#3d3e43`,`#1d1e21`,`#55565c`][t%3],e.fillRect(r+a()*512,i+a()*512,2+a()*3,2+a()*3);let o=t=>{e.beginPath();for(let n=0;n<10;n++){let a=-Math.PI/2+n*Math.PI/5,o=n%2?t*.44:t;e.lineTo(r+256+Math.cos(a)*o,i+271.36+Math.sin(a)*o)}e.closePath(),e.fill()};e.fillStyle=`#c89b4a`,o(246),e.fillStyle=`#d98a86`,o(232),e.fillStyle=`#f0c878`,e.textAlign=`center`,m8(e,t,r+256,i+256,236,54,800),e.strokeStyle=`#f0c878`,e.lineWidth=9,e.beginPath(),e.arc(r+256,i+322.56,34,0,7),e.moveTo(r+256-34,i+322.56),e.lineTo(r+256+34,i+322.56),e.moveTo(r+256,i+322.56),e.lineTo(r+256,i+322.56+34),e.stroke()})),t=[],n=0;for(let e of[-1,1])for(let r=-222;r>-388;r-=6.5){if(Math.abs(r+260)<6||e>0&&r<-280&&r>-312)continue;let i=n++%S8.length,a=new wm(1.7,1.7),o=a.getAttribute(`uv`);for(let e=0;e<4;e++)o.setXY(e,(i%4+o.getX(e))/4,1-(Math.floor(i/4)+1-o.getY(e))/3);t.push(a.rotateX(-Math.PI/2).applyMatrix4(o8(e*13.1,Sb+.012,r,e>0?-Math.PI/2:Math.PI/2)))}let r=new X(c3(t),h8(e,.05));return r.receiveShadow=!0,r}(),function(e){let{x:t,z:n,r}=o,i=new l8,a=`#efece4`;e.push({x0:t-r,x1:t+r,z0:n-r,z1:n+r}),i.add(new vf(r*1.02,r*1.06,4.4,48).translate(t,2.2,n),`#d8d2c4`),i.add(new vf(r*.93,r*.93,44,48).translate(t,24,n),`#33434d`,{rough:.08,metal:.6});for(let e=0;e<12;e++){let o=4.6+e*3.35;i.add(new vf(r*1.07,r*1.07,.42,48).translate(t,o,n),a),i.add(new vf(r*.96,r*.96,.9,48).translate(t,o+.55,n),`#cfcabd`);for(let e=0;e<24;e++){let s=e/24*Math.PI*2;i.at(t+Math.sin(s)*r*1.01,o,n+Math.cos(s)*r*1.01,s),i.box(-.05,.05,.2,3.2,-.5,.5,a)}i.home()}i.add(new vf(r*1.07,r*1.07,.5,48).translate(t,44.9,n),a),i.add(new vf(r*.5,r*.55,3,32).translate(t,46.6,n),a);for(let e=0;e<3;e++){let r=e/3*Math.PI*2;i.beam([t+Math.sin(r)*2.6,48,n+Math.cos(r)*2.6],[t,66,n],.11,`#c9ccd0`)}return i.rod(t,48,n,.12,22,`#c9ccd0`),i.add(new Tm(.4,12,8).translate(t,70,n),`#ff3a2a`,3),i.mesh()}(r),function(e){let{x0:t,x1:n,z0:r,z1:i}=a,o=new J,s=new l8,c=(t+n)/2,l=(r+i)/2;e.push(a),s.box(t,n,0,.9,r,i,`#8c4a34`),s.box(t+.1,n-.1,.9,2.9,r+.1,i-.1,`#2a2521`,{rough:.08,metal:.3});for(let e=0;e<=6;e++){let a=t+(n-t)*e/6;for(let e of[r,i])s.box(a-.07,a+.07,.9,2.9,e-.07,e+.07,`#a9a18f`)}for(let e=0;e<=6;e++){let a=r+(i-r)*e/6;for(let e of[t,n])s.box(e-.07,e+.07,.9,2.9,a-.07,a+.07,`#a9a18f`)}s.box(t-1.1,n+1.1,2.9,3.7,r-1.1,i+1.1,`#cfc3a8`),s.box(t-1.14,n+1.14,2.94,3.02,r-1.14,i+1.14,`#7d3527`);for(let e of[-1.6,1.6])s.beam([c+e,3.7,l],[c+e*1.5,5.9,l],.2,`#8d9298`);let u=new l8;u.at(c,9.4,l,-Math.PI/5);let d=new Em(3.9,1.75,40,120),f=d.getAttribute(`position`);for(let e=0;e<f.count;e++){let[t,n,r]=[f.getX(e),f.getY(e),f.getZ(e)],i=Math.atan2(n,t),a=Math.hypot(t,n),o=1+.012*Math.sin(i*7+r*2)+.01*Math.sin(i*19+a*5);f.setXYZ(e,t*o,n*o,r*(.94+.02*Math.sin(i*11)))}d.computeVertexNormals(),u.add(d,`#9a5f30`,{rough:.72});let p=new Em(5.623749999999999,.13,8,120);p.scale(1,1,3.2),u.add(p,`#c79a63`,{rough:.8});let m=new Em(2.17625,.1,8,90);m.scale(1,1,3.2),u.add(m,`#b98a55`,{rough:.8}),o.add(s.mesh(),u.mesh());let h=h8(d8(1024,150,e=>{e.fillStyle=`#d6cbb0`,e.fillRect(0,0,1024,150),e.fillStyle=`#8a2b1f`,e.textAlign=`center`,m8(e,`Angel Donuts`,512,116,960,122,850)}),1);for(let[e,n,r]of[[t-1.12,l,-Math.PI/2],[c,i+1.12,0]]){let t=new X(new wm(5.2,.76),h);t.position.set(e,3.32,n),t.rotation.y=r,o.add(t)}return o}(r),function(){let e=1024,t=r8(31),n=new J,r=n=>{n.fillStyle=`rgba(158,132,112,0.36)`,n.fillRect(0,0,e,512);for(let r=0;r<2600;r++){n.fillStyle=`rgba(${t()<.5?`40,28,30`:`205,190,170`},${.02+t()*.07})`;let r=4+t()*26;n.fillRect(t()*e,Math.floor(t()*52)*10,r,9)}for(let r=0;r<46;r++){let r=t()*e,i=t()<.6?512-t()**2*200:t()*512;for(let e=0;e<10;e++)n.fillStyle=`rgba(${t()<.5?`122,92,76`:`140,112,94`},${.3+t()*.4})`,n.fillRect(r+(t()-.5)*70,Math.floor((i+(t()-.5)*50)/10)*10,8+t()*22,9)}for(let r=0;r<60;r++){let r=t()*e,i=40+t()*260,a=n.createLinearGradient(0,0,0,i);a.addColorStop(0,`rgba(38,30,28,0.22)`),a.addColorStop(1,`rgba(38,30,28,0)`),n.fillStyle=a,n.fillRect(r,0,2+t()*12,i)}},i=(e,t,n,r,i)=>{e.strokeStyle=e.fillStyle=`#1d1233`,e.lineWidth=r*.035,e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(t+i*.2,n-r*.6,t+i,n-r),e.stroke();for(let a=0;a<9;a++){let o=-Math.PI*(.02+a/8*.96),s=r*.34,c=t+i+Math.cos(o)*s,l=n-r+Math.sin(o)*s*.55+s*.42;e.beginPath(),e.moveTo(t+i,n-r),e.quadraticCurveTo(t+i+Math.cos(o)*s*.6,n-r+Math.sin(o)*s*.9-s*.12,c,l),e.quadraticCurveTo(t+i+Math.cos(o)*s*.5,n-r+Math.sin(o)*s*.5,t+i,n-r),e.fill()}},a=d8(e,512,t=>{let n=t.createLinearGradient(0,0,0,330);for(let[e,t]of[[0,`#2b2a73`],[.45,`#c2407f`],[.8,`#ff8a4c`],[1,`#ffc65a`]])n.addColorStop(e,t);t.fillStyle=n,t.fillRect(0,0,e,512),t.save(),t.beginPath(),t.arc(512,300,150,0,7),t.clip(),t.fillStyle=`#ffe27a`,t.fillRect(300,100,424,400),t.fillStyle=`#f2694f`;for(let e=0;e<7;e++)t.fillRect(300,222+e*17,424,2+e*1.6);t.restore(),t.fillStyle=`#4b2466`,t.beginPath(),t.moveTo(0,330);for(let n=0;n<=e;n+=16)t.lineTo(n,300-26*Math.sin(n/90)-14*Math.sin(n/37+1)-Math.abs(n-512)*.07);t.lineTo(e,330),t.fill(),t.fillStyle=`#2a1746`,t.fillRect(0,326,e,190),t.fillStyle=`#3a3546`,t.beginPath(),t.moveTo(500,326),t.lineTo(524,326),t.lineTo(880,512),t.lineTo(144,512),t.fill(),t.fillStyle=`#ffcf3f`;for(let[e,n]of[[-1,-.35],[.35,1]])t.beginPath(),t.moveTo(512+e,326),t.lineTo(512+n,326),t.lineTo(512+n*17,512),t.lineTo(512+e*17,512),t.fill();for(let[e,n,r,a]of[[70,420,300,24],[170,380,210,-10],[872,380,220,12],[962,430,320,-26]])i(t,e,n,r,a);t.textAlign=`center`,t.fillStyle=`#1d1233`,m8(t,`Learn to drive in LA`,516,116,620,92,850),t.fillStyle=`#fff3da`,m8(t,`Learn to drive in LA`,512,111,620,92,850),r(t)}),o=d8(e,512,t=>{t.fillStyle=`#14131c`,t.fillRect(0,0,e,512),[`#ff4f8b`,`#ff8a3d`,`#ffd23f`,`#2ec4b6`,`#3a86ff`].forEach((n,r)=>{t.fillStyle=n,t.beginPath(),t.moveTo(0,470-r*34),t.lineTo(360,470-r*34),t.lineTo(620,210-r*34),t.lineTo(e,210-r*34),t.lineTo(e,236-r*34),t.lineTo(632,236-r*34),t.lineTo(372,496-r*34),t.lineTo(0,496-r*34),t.fill()}),t.fillStyle=`#fff3da`,t.textAlign=`left`,m8(t,`Built`,50,170,420,180,850),t.textAlign=`right`,m8(t,`in LA`,984,440,420,190,850),r(t)}),s=d8(2048,896,e=>{let n=e.createLinearGradient(0,0,0,720);for(let[e,t]of[[0,`#231f63`],[.3,`#6a2f83`],[.58,`#d0487c`],[.82,`#ff8a4c`],[1,`#ffc65a`]])n.addColorStop(e,t);e.fillStyle=n,e.fillRect(0,0,2048,896),e.save(),e.beginPath(),e.arc(940,560,210,0,7),e.clip(),e.fillStyle=`#ffe58a`,e.fillRect(700,300,480,520),e.fillStyle=`#f0705a`;for(let t=0;t<9;t++)e.fillRect(700,500+t*25,480,3+t*1.9);e.restore();let a=(t,n,r,i)=>{e.fillStyle=t,e.beginPath(),e.moveTo(0,896);for(let t=0;t<=2048;t+=16)e.lineTo(t,n-r*(.6+.4*Math.sin(t/210+i)+.22*Math.sin(t/74+i*3)));e.lineTo(2048,896),e.fill()};a(`#8f3a78`,680,90,1),a(`#5b2a6e`,720,60,4);let o=(n,r,i)=>{e.fillStyle=`#2f1a52`,e.fillRect(n,760-i,r,i),e.fillStyle=`#ffcf6a`;for(let a=772-i;a<744;a+=15)for(let i=n+7;i<n+r-8;i+=13)t()<.3&&e.fillRect(i,a,6,8)};for(let[e,t,n]of[[1180,60,150],[1232,74,250],[1300,58,330],[1352,80,220],[1424,66,390],[1484,72,270],[1550,60,340],[1606,90,190],[1690,70,130],[610,70,90],[690,56,130]])o(e,t,n);e.fillStyle=`#1d1233`,e.fillRect(0,752,2048,144);for(let[t,n,r]of[[90,560,30],[215,430,-18],[372,640,26],[520,470,22],[770,400,-16],[1130,520,20],[1800,620,-30],[1930,480,22]])i(e,t,762,n,r);e.save(),e.scale(2,1.75),r(e),e.restore()});for(let[e,t,r,i,c,l]of[[a,45,7.3,-78.05,24,Math.PI],[o,33,16.6,-307.95,24,0],[s,41.5,11.4,-141.94,50,0]]){let a=new X(new wm(c,c*e.image.height/e.image.width),h8(e,.35));a.position.set(t,r,i),a.rotation.y=l,a.receiveShadow=!0,n.add(a)}return n}()),i)],this.scene.add(...this.city,this.places.group,this.props.group,this.ground.group,this.sun,this.sun.target);let l=this.sun.shadow;this.sun.castShadow=!0,l.mapSize.set(uE.size,uE.size),Object.assign(l.camera,{left:-uE.half,right:uE.half,top:uE.half,bottom:-uE.half,near:1,far:uE.away*2}),l.bias=-4e-4,l.normalBias=.06,l.radius=2.5;let u=Math.min(e.capabilities.maxTextureSize,window.matchMedia(`(pointer: coarse)`).matches?2048:4096);this.whole.mapSize.set(u,u),this.sun.layers.enable(1),this.nowhere.layers.set(1),this.whole.camera.layers.enableAll(),this.envScene.add(bw(),this.tubes);let d=(e,t,n,r,i,a)=>{let o=new X(new wm(e,t),new xl({color:new Y(a,a,a),side:2}));o.position.set(n,r,i),o.lookAt(0,0,0),this.tubes.add(o)};for(let e of[-3.6,-1.2,1.2,3.6])d(9,.45,0,5,e,9);d(1,4.4,6,1.8,-2,3),d(1,4.4,-6,1.8,2,3),this.setLook(0,!0),this.studio=this.capture(!0)}shadows=!0;setShadows(e,t){this.shadows=e,t||(this.sun.castShadow=e),this.sun.shadow.intensity=+!!e,pb.uCityOn.value.y=+!e}setCity(e){for(let t of this.city)t.visible=e}renameSign(){this.backdrop.rename()}setLook(e,t=!1){this.from=t?e:this.look,this.look=e,this.mix=+!!t,this.refreshed=0,eC(this.from,e,this.mix,this.light),t&&(this.apply(),this.day?.dispose(),this.day=this.capture(!1),this.refreshed=1,this.stale=!0)}drawCity(){let{sun:e,whole:t,renderer:n,scene:r}=this,i=e.shadow,a=t.camera,o=this.light.sunDir,s=new G(0,1,0).cross(o).normalize(),c=new G().crossVectors(o,s),l=new G(0,0,(dE.north+dE.south)/2),u=new G,d=[0,0,0];for(let e of[-dE.x,dE.x])for(let t of[0,dE.top])for(let n of[dE.north,dE.south])u.set(e,t,n).sub(l),[s,c,o].forEach((e,t)=>{d[t]=Math.max(d[t],Math.abs(u.dot(e)))});let f=d[2]+200;Object.assign(a,{left:-d[0],right:d[0],top:d[1],bottom:-d[1],near:1,far:f+d[2]}),a.updateProjectionMatrix(),e.target.position.copy(l),e.position.copy(l).addScaledVector(o,f);let p=new Set([...this.city,this.places.group,e,e.target]),m=r.children.map(e=>e.visible);for(let e of r.children)e.visible=p.has(e);e.shadow=t,n.shadowMap.needsUpdate=!0,n.render(r,this.nowhere),e.shadow=i,r.children.forEach((e,t)=>{e.visible=m[t]}),pb.tCity.value=t.map.depthTexture,pb.uCity.value.copy(t.matrix),pb.uCityOn.value.x=1}capture(e){this.tubes.visible=e,pb.uStudio.value=+!!e,pb.uRound.value=+!e;let t=this.pmrem.fromScene(this.envScene,.012,.1,100);return pb.uStudio.value=pb.uRound.value=0,t}apply(){let e=this.light,t=pb;t.uZenith.value.copy(e.zenith),t.uMid.value.copy(e.mid),t.uHorizon.value.copy(e.horizon),t.uSun.value.copy(e.sun),t.uFog.value.copy(e.fog),t.uGround.value.copy(e.ground),t.uSunDir.value.copy(e.sunDir),t.uSunPower.value=e.sunPower,t.uNight.value=e.night,t.uHaze.value=e.haze,t.uClouds.value=e.clouds,t.uWet.value=e.wet,this.sun.color.copy(e.sun),this.sun.intensity=e.sunPower}update(e,t,n,r,i,a){this.mix<1&&(this.mix=Math.min(1,this.mix+e/2.5),eC(this.from,this.look,this.mix,this.light),this.apply(),this.mix-this.refreshed>.2||this.mix===1)&&(this.refreshed=this.mix,this.day?.dispose(),this.day=this.capture(!1),this.stale=!0),this.stale&&this.sun.castShadow&&(this.stale=!1,this.drawCity());let o=this.light;this.renderer.toneMappingExposure=(o.exposure+(1.1-o.exposure)*a)*bC,this.scene.environment=(a>.5?this.studio:this.day).texture,this.scene.environmentIntensity=a>.5?1:o.sky;let s=uE.half*2/uE.size,c=o.sunDir,l=new G(0,1,0).cross(c).normalize(),u=new G().crossVectors(c,l),d=Math.round(i.dot(l)/s)*s,f=Math.round(i.dot(u)/s)*s;this.focus.set(0,0,0).addScaledVector(l,d).addScaledVector(u,f).addScaledVector(c,i.dot(c)),this.sun.target.position.copy(this.focus),this.sun.position.copy(this.focus).addScaledVector(c,uE.away),this.backdrop.update(n.x,n.z),this.relief.update(n,r),this.props.update(n),this.street.update(t)}dispose(){this.day?.dispose(),this.studio?.dispose(),this.pmrem.dispose(),this.whole.dispose()}},pE=e=>{let[t,n]=C(e.x,e.z),r=Math.abs(t)<Math.abs(n)?0:Math.PI/2;return Math.cos(e.yaw-r)<0?r+Math.PI:r},mE=1.9,hE=4.6,gE=2.4,_E={go:new Y(`#3df5b0`),slow:new Y(`#ffc72c`),stop:new Y(`#ff3b30`)},vE={KeyW:`gas`,ArrowUp:`gas`,KeyS:`brake`,ArrowDown:`brake`,KeyA:`left`,ArrowLeft:`left`,KeyJ:`left`,KeyD:`right`,ArrowRight:`right`,KeyL:`right`,Space:`hand`,ShiftLeft:`run`,ShiftRight:`run`},yE=1.64,bE=[1.6,1.3,1.05,.85,.7],xE=37e5,{damp:SE,clamp:CE,lerp:wE}=pi,TE=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),EE=.55,eD=e=>[-Math.sin(e),-Math.cos(e)],tD=class{options;renderer;camera=new a_(40,1,.14,9e3);stage;facades;traffic;people;exam;line;mark;bikes=[];view=new G;tyres=new S7;cones=new p7;sick=new aS;ill=null;nausea;eggs=new y7((e,t)=>this.reveal(e,t));eggLeft=0;party=!1;ready=!1;ui={mode:`drive`,intro:!0,veil:!1,film:!1,prompt:null,view:`chase`,vehicle:`centenario`,loading:!0,build:{...ue},doors:!1,look:0,blink:0,drill:{...re},exam:cS,waypoint:null,egg:null};time=0;last=0;frame=0;width=1;height=1;drive=new F;held=new Set;paused=!1;shake=0;cars=new Map;car;scan=1;doors=0;studio=0;blinkFrom=0;blinkTurned=!1;folk=[];foot={x:0,z:0,yaw:0,pitch:0,step:0};clip=null;swing=1;span=1;reel=0;hurry=1;boom=1;drill=new k;coneHits=0;route=[];routeAt=0;routeAge=9;camYaw=0;orbit={yaw:0,pitch:0,held:!1,rest:0};eye=new G;look=new G;fromEye=new G;fromLook=new G;focus=new G;fromFov=40;fov=40;blend=1;offset={x:0,y:0};level=0;locked;samples=[];resizeObserver;disposed=!1;constructor(e){this.options=e;let{canvas:t}=e;this.renderer=new s3({canvas:t,antialias:!0,powerPreference:`high-performance`,alpha:!1}),this.renderer.toneMapping=5,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=1,this.renderer.shadowMap.autoUpdate=!1;let n=new URLSearchParams(location.search).get(`quality`);n===null?window.matchMedia(`(pointer: coarse)`).matches&&(this.level=1):this.level=this.locked=Number(n),this.resizeObserver=new ResizeObserver(()=>this.resize()),this.resizeObserver.observe(t),window.addEventListener(`resize`,this.resize),document.addEventListener(`visibilitychange`,this.onVisibility),window.addEventListener(`keydown`,this.onKey),window.addEventListener(`keyup`,this.onKey),window.addEventListener(`blur`,this.onBlur),document.addEventListener(`mousemove`,this.onMouse)}async start(){let{base:e,reviews:t,events:n}=this.options,r=window.matchMedia(`(pointer: coarse)`).matches,[i,a]=await Promise.all([y5(e,e=>n.progress(e*.8)),this.load(`centenario`)]);if(this.disposed)return;this.facades=i.facades,this.stage=new fE(this.renderer,i,t),this.traffic=new o9(i.traffic),this.people=new vC(i,r?8:20),this.exam=new yS(this.traffic,this.people,this.cones),this.line=new n8(this.stage.ground.guide),this.mark=new t8(this.stage.ground);let{scene:o}=this.stage;this.traffic.seen=(e,t)=>(this.ball.center.set(e,.7,t),this.frustum.intersectsSphere(this.ball)),o.add(this.traffic.group,this.people.group,this.tyres.group,this.cones.mesh,this.line.mesh,this.mark.group,this.exam.props,this.eggs.group,this.sick.group),a.setBuild(this.ui.build),o.add(a.group),this.car=a,this.beginExam(!0),n.progress(.88),this.stage.setShadows(this.level<4,!1),await this.warm(o),this.disposed||(n.progress(1),this.resize(),this.ready=!0,this.emit({loading:!1}),this.frame=requestAnimationFrame(this.tick),n.ready(),this.finish(r).catch(e=>console.warn(`Part of the city is missing.`,e)))}async finish(e){let{base:t}=this.options,{people:n}=this,r=v5(t);if(r.catch(()=>{}),await lx(t,this.facades,this.renderer,async()=>(await this.frameEnd(),!this.disposed)).catch(e=>console.warn(`The buildings stay a little soft.`,e)),this.disposed)return;let i=await r;if(await this.upload(i),this.disposed)return;let a=this.stage.props.fill(i);if(this.stage.props.update(this.camera.position),await this.renderer.compileAsync(a,this.camera,this.stage.scene),await this.frameEnd(),!this.disposed){this.sketch(a),this.stage.props.group.add(a);for(let e of g5){if(n.has(e))continue;let r=await _5(t,e);if(await this.upload(r),this.disposed)return;n.arrive(e,r)}if(n.open(),!e)for(let e of wC){let t=await this.prepare(e.id);if(this.disposed)return;t&&(t.group.position.set(e.x,.12,e.z),t.group.rotation.y=e.yaw,t.update({travel:0,steer:.25,lights:0,flare:0,brake:0,time:0}),this.stage.scene.add(t.group),this.bikes.push(t.group))}this.stocked=!0;for(let e of j.slice(0,5))this.disposed||await this.prepare(e.id);this.stock()}}stocked=!1;async stock(){if(this.stocked){this.stocked=!1;for(let e of j)if(!e.bike){if(this.disposed||this.ui.mode!==`customs`)break;for(;this.ui.film&&!this.disposed;)await this.frameEnd();await this.prepare(e.id)}this.stocked=!0}}async warm(e){let t=C9(),n=[],r=[];if(e.add(t),this.step(1/60),this.present(1/60),this.renderer.shadowMap.needsUpdate=!0,e.traverse(e=>{e.visible||=(n.push(e),!0),e.frustumCulled&&=(r.push(e),!1)}),await this.renderer.compileAsync(e,this.camera),!this.disposed){this.renderer.setPixelRatio(1),this.renderer.setSize(64,64,!1),this.renderer.render(this.stage.scene,this.camera);for(let e of n)e.visible=!1;for(let e of r)e.frustumCulled=!0;e.remove(t)}}frameEnd=()=>new Promise(e=>requestAnimationFrame(e));async upload(e){let t=new Set;e.traverse(e=>{let n=e.material;if(n)for(let e of[n].flat())for(let n of Object.values(e))n?.isTexture&&t.add(n)});for(let e of t){if(this.disposed)return;await this.frameEnd(),this.renderer.initTexture(e)}}prepared=new Map;prepare(e){let t=this.prepared.get(e);return t||(t=this.load(e).then(async e=>{if(e===this.car)return e;e.setBuild(this.ui.build),await this.upload(e.group),await this.renderer.compileAsync(e.group,this.camera,this.stage.scene);for(let t of[`#ffffff`,ue.rims,this.ui.build.rims]){if(await this.frameEnd(),this.disposed)break;e.setBuild({...this.ui.build,rims:t}),this.sketch(e.group)}return e}).catch(()=>(this.prepared.delete(e),null)),this.prepared.set(e,t)),t}sketch(e){let{renderer:t}=this,{scene:n}=this.stage,r=n.children.filter(e=>e.visible&&!e.isLight),i=[],a=[];for(let e of r)e.visible=!1;e.traverse(e=>{e.frustumCulled&&=(i.push(e),!1),e.visible||=(a.push(e),!0)}),n.add(e),t.setScissorTest(!0),t.setScissor(0,0,4,4),t.setViewport(0,0,4,4),t.render(n,this.camera),t.setScissorTest(!1),t.setViewport(0,0,this.width,this.height),n.remove(e);for(let e of i)e.frustumCulled=!0;for(let e of a)e.visible=!1;for(let e of r)e.visible=!0}load(e){let t=this.cars.get(e);return t||((t=d7.load(j.find(t=>t.id===e),this.options.base)).catch(()=>this.cars.delete(e)),this.cars.set(e,t)),t}emit(e){Object.assign(this.ui,e),this.options.events.ui({...this.ui})}onKey=e=>{let t=e.type===`keydown`,n=vE[e.code];if(!t){n&&this.held.delete(n);return}this.reel&&!e.repeat&&this.ill===null&&(this.hurry=4),this.ready&&!this.paused&&!e.repeat&&this.free&&this.eggs.key(e.code);let r=e.target;if(!this.ready||this.paused||e.metaKey||e.ctrlKey||e.altKey||r.closest?.(`input, textarea, select, [role="dialog"]`)||n===`hand`&&r.closest?.(`button, a`))return;let i=e.code===`ArrowLeft`||e.code===`KeyJ`?1:e.code===`ArrowRight`||e.code===`KeyL`?-1:0;this.ui.mode===`drive`&&i?(e.preventDefault(),r.closest?.(`button`)&&r.blur(),e.repeat||this.signal(i)):n?(n!==`run`&&e.preventDefault(),r.closest?.(`button`)&&r.blur(),n===`gas`&&this.begin(),this.held.add(n)):e.repeat||(e.code===`KeyF`||e.code===`KeyE`&&this.ui.mode===`walk`?this.act():e.code===`KeyQ`?this.signal(1):e.code===`KeyE`&&this.signal(-1),e.code===`KeyC`&&this.cycleView(),e.code===`KeyR`&&this.recover())};onBlur=()=>this.held.clear();onMouse=e=>{document.pointerLockElement===this.options.canvas&&(this.foot.yaw-=CE(e.movementX,-90,90)*.0023,this.foot.pitch=CE(this.foot.pitch-CE(e.movementY,-90,90)*.0021,-1.1,1.1))};press(e,t){t?(this.held.add(e),e===`gas`&&this.begin()):this.held.delete(e)}signal(e){this.ui.mode===`drive`&&(this.begin(),this.blinkFrom=this.drive.pose.yaw,this.blinkTurned=!1,this.emit({blink:this.ui.blink===e?0:e}))}pause(e){this.paused=e,e&&(this.held.clear(),document.pointerLockElement&&document.exitPointerLock())}begin(){this.ui.intro&&this.ready&&(this.cut(2.4),this.camYaw=this.drive.pose.yaw,this.emit({intro:!1}))}cycleView(){if(this.ui.mode!==`drive`||this.careful||this.ill!==null)return;let e=this.car?.spec.seat?[`chase`,`hood`,`inside`]:[`chase`,`hood`];this.cut(),this.emit({view:e[(e.indexOf(this.ui.view)+1)%e.length]})}get free(){return!this.ui.intro&&!this.ui.veil&&!this.ui.film&&this.ui.mode!==`customs`&&!this.exam.state.active&&!this.exam.state.report&&!this.drill.state.id}reveal(e,t){this.eggLeft=7,this.emit({egg:e}),t===`gold`&&this.setBuild({paint:`#d9a21b`,rims:`#d9a21b`,finish:`Chrome`,glow:`#ffb400`}),t===`sign`&&this.stage.renameSign(),t===`party`&&(this.party=!this.party),t===`warp`&&(this.shake=1,this.setLook(this.ui.look===3?1:3))}nextLook(){this.setLook((this.ui.look+1)%xS.length)}setLook(e,t=!1){this.stage.setLook(e,t),this.emit({look:e})}grab(){this.orbit.held=!0,this.reel&&this.ill===null&&(this.hurry=4)}drag(e,t){this.ui.mode===`walk`?(this.foot.yaw+=e*.0042,this.foot.pitch=CE(this.foot.pitch+t*.0036,-1.1,1.1)):(this.orbit.yaw-=e*.006,this.orbit.pitch=CE(this.orbit.pitch+t*.004,-.2,.85),this.orbit.rest=1.4)}release(){this.orbit.held=!1}act(){let{mode:e,prompt:t}=this.ui;if(!(this.ui.veil||this.clip)){if(t)return t.id===`out`?this.getOut():t.id===`in`?this.getIn():t.id===`parallel`?this.startDrill(`parallel`):t.id===`yard`?this.anyDrill():this.options.events.open(t.id);e===`drive`&&Math.abs(this.drive.speed)<.8&&!this.drill.state.id&&!this.exam.state.active&&this.getOut()}}sit(e){this.seated=e&&this.ui.mode===`walk`,this.ui.mode===`walk`&&(Object.assign(this.foot,{x:e?SC.x:SC.up,z:SC.z,yaw:-Math.PI/2,pitch:e?-.02:0}),this.cut(1.1))}seated=!1;getOut(){let{x:e,z:t,yaw:n}=this.drive.pose;this.drive.place(this.drive.pose);let[r,i]=[Math.cos(n),-Math.sin(n)],a=[e-r*1.75,t-i*1.75];for(let n of[-1.75,1.75]){let o=[e+r*n,t+i*n],s=fe(o[0],o[1],.35,this.stage.solids,this.traffic.boxes);if(Math.hypot(s[0]-o[0],s[1]-o[1])<.3){a=s;break}}Object.assign(this.foot,{x:a[0],z:a[1],pitch:0,yaw:d(f.lot,e,t)?Math.atan2(a[0]-f.door.x,a[1]-f.door.z):n}),this.doors=1,this.cut(1.9),this.roll(1.5),this.held.clear(),this.emit({mode:`walk`,prompt:null,blink:0}),this.lockPointer()}getIn(){document.pointerLockElement&&document.exitPointerLock(),this.doors=1,this.cut(1.9),this.roll(1.5),this.held.clear(),this.camYaw=this.drive.pose.yaw,this.emit({mode:`drive`,prompt:null})}lockPointer(){if(window.matchMedia(`(pointer: fine)`).matches&&!document.pointerLockElement)try{Promise.resolve(this.options.canvas.requestPointerLock()).catch(()=>{})}catch{}}recover(){if(!(this.ui.mode!==`drive`||this.ui.intro||this.exam.state.report||this.clip||this.ill!==null)){if(this.drill.state.id)return this.startDrill(this.drill.state.id);this.behind(()=>{if(this.exam.yard)this.drive.place(this.exam.yard.start);else if(this.exam.state.active)this.drive.place(this.exam.place);else{let{x:e,z:t,yaw:n}=this.drive.pose,[r,i]=C(e,t),[a,o]=eD(n);if(Math.abs(r)<Math.abs(i)){let n=Math.sign(o)||-1;this.drive.place({x:e-r-n*5.35,z:CE(t,-596,-4),yaw:n<0?0:Math.PI})}else{let n=Math.sign(a)||1;this.drive.place({x:CE(e,-156,156),z:t-i+n*5.35,yaw:n>0?-Math.PI/2:Math.PI/2})}}this.camYaw=this.drive.pose.yaw},!1)}}roll(e){this.reel=e,this.hurry=1,this.emit({film:!0})}behind(e,t=!0){this.ui.veil||(this.emit({veil:!0}),setTimeout(()=>{this.disposed||(this.held.clear(),e(),this.blend=1,this.wasCareful=this.careful,this.orbit.yaw=this.orbit.pitch=0,this.routeAge=9,this.people.gather(this.drive.pose.x,this.drive.pose.z),this.boom=1,typeof t==`function`?t():t&&this.arrive(),this.unveil())},t?620:280))}unveil(){let e=performance.now(),t=e,n=0,r=()=>{if(this.disposed)return;let i=performance.now();n=i-t<34?n+1:0,t=i,n>3||i-e>1200?this.emit({veil:!1}):requestAnimationFrame(r)};requestAnimationFrame(r)}arrive(){let{mode:e}=this.ui,{pose:t}=this.drive;if(e===`customs`)return;if(this.cut(3),this.roll(2.4),e===`walk`){this.fromEye.set(this.foot.x,yE,this.foot.z),this.fromFov=84,this.lean=!0;return}let[n,r]=N(t,-5,-15);this.fromEye.set(n,8.5,r),this.fromLook.set(t.x,1,t.z),this.fromFov=38}lean=!1;visit(e,t){if(this.ready){if(document.pointerLockElement&&document.exitPointerLock(),e===`exam`)return this.startExam();this.behind(()=>{if(this.leaveLessons(),this.clip=null,this.emit({intro:!1,prompt:null,view:`chase`,blink:0}),e===`school`){this.drive.place({...f.stall,yaw:-Math.PI/2});let e=CC.find(e=>e.id===t)??{x:47.6,z:f.door.z,face:-Math.PI/2};Object.assign(this.foot,{x:e.x,z:e.z,yaw:e.face,pitch:.04}),this.emit({mode:`walk`}),t&&this.options.events.open(t)}else e===`customs`?this.enterCustoms():(this.drive.place({x:ge.gate.x0-8,z:(ge.gate.z0+ge.gate.z1)/2,yaw:Math.PI/2}),this.camYaw=Math.PI/2,this.emit({mode:`drive`}))})}}setWaypoint(e){this.routeAge=9,this.route=[],this.emit({waypoint:e&&{x:CE(e.x,-169,169),z:CE(e.z,-609,9)}})}rollIn(){this.clip={from:{...this.drive.pose},t:0,out:!1,v:this.drive.speed},this.held.clear(),this.orbit.yaw=this.orbit.pitch=0,this.blend=1,this.roll(2.9),this.exam.state.active&&this.exam.finish(),this.emit({prompt:null,view:`chase`,blink:0,exam:this.exam.state,waypoint:null})}enterCustoms(){this.clip=null,this.drive.place({...y.spot,yaw:-Math.PI/2}),this.swing=0,this.roll(3.8),this.blend=1,this.emit({mode:`customs`,prompt:null,view:`chase`,blink:0,exam:this.exam.state,waypoint:null}),this.stock()}leaveCustoms(){this.ui.mode!==`customs`||this.ui.veil||(this.emit({doors:!1}),this.behind(()=>{let e={x:25,z:y.spot.z,yaw:Math.PI/2};this.drive.place(e),this.clip={from:e,t:0,out:!0,v:3.2},this.camYaw=e.yaw,this.traffic.clear(9,e.z,6,20),this.emit({mode:`drive`})},()=>{this.cut(3.2),this.roll(gE),this.fromEye.set(14.5,1.1,y.spot.z+7.5),this.fromLook.set(24,.9,y.spot.z),this.fromFov=40}))}playClip(e,t){let n=this.drive,{door:r}=y;if(e.t+=t*this.hurry/(e.out?gE:mE),e.out){let t=Math.min(1,e.t);n.place({...e.from,x:e.from.x-8*t*(.35+.65*t)}),n.speed=e.v,e.t>=1&&(this.clip=null,n.speed=1.5);return}let i=Math.min(1,e.t),a=e.v<0?-1:1,[o,s]=eD(e.from.yaw),c={x:26.6,z:r.z},l=Math.hypot(c.x-e.from.x,c.z-e.from.z),u=t=>{let n=2*t**3-3*t*t+1,r=t**3-2*t*t+t,i=1-n,u=t**3-t*t;return[n*e.from.x+r*l*o*a+i*c.x+u*l,n*e.from.z+r*l*s*a+i*c.z]},d=u(i),f=u(i+.01),p=i<.99?Math.atan2(-(f[0]-d[0])*a,-(f[1]-d[1])*a):n.pose.yaw;n.place({x:d[0],z:d[1],yaw:p}),n.speed=a*l/mE,e.t>.8&&!this.ui.veil&&this.behind(()=>this.enterCustoms(),!1)}toggleDoors(){this.emit({doors:!this.ui.doors})}setBuild(e){let t={...this.ui.build,...e};this.car?.setBuild(t),this.emit({build:t})}async selectVehicle(e){if(e===this.ui.vehicle&&this.car?.spec.id===e)return;this.emit({vehicle:e,loading:!0,doors:!1});let t=await this.prepare(e);t?this.disposed||this.ui.vehicle!==e||(this.car!==t&&(this.car&&(this.car.setScan(1),this.stage.scene.remove(this.car.group)),this.stage.scene.add(t.group),this.car=t,this.doors=0,this.scan=0),t.setBuild(this.ui.build),this.emit({loading:!1})):this.ui.vehicle===e&&this.car&&this.emit({vehicle:this.car.spec.id,loading:!1})}leaveLessons(){this.drill.state.id&&(this.drill.stop(),this.cones.set([]),this.traffic.setGuests([])),this.exam.state.active&&this.exam.stop(),this.emit({drill:{...this.drill.state},exam:this.exam.state})}anyDrill(){let e=this.drill.state.id,t=ce.filter(t=>t.id!==e&&t.id!==`parallel`);this.startDrill(t[Math.floor(Math.random()*t.length)].id)}moveExam(e){this.behind(()=>{if(!this.exam.state.active||this.exam.move!==e)return;let t=e===`yard`?this.exam.enterYard():null;this.cones.set(t?.cones??[]),this.traffic.setGuests(t?.cars??[]),this.drive.place(t?.start??this.exam.leaveYard()),this.camYaw=this.drive.pose.yaw,this.routeAt=0,this.emit({blink:0,exam:this.exam.state})})}startDrill(e){this.behind(()=>{this.leaveLessons(),this.clip=null,this.drill.start(e),this.cones.set(this.drill.drill.cones),this.traffic.setGuests(this.drill.drill.cars??[]),this.drive.place(this.drill.drill.start),e===`parallel`&&this.traffic.makeRoom(this.drive.pose,0,!0),this.camYaw=this.drive.pose.yaw,this.emit({mode:`drive`,intro:!1,prompt:null,view:`chase`,blink:0,drill:{...this.drill.state}})})}stopDrill(){this.leaveLessons(),this.cut(),this.camYaw=this.drive.pose.yaw}startExam(e){this.ready&&this.behind(()=>{this.leaveLessons(),this.beginExam(!1,e)})}beginExam(e,t){let n=e?[0,0,5,1]:xS.map((e,t)=>t).filter(e=>e!==this.ui.look);this.setLook(n[Math.floor(Math.random()*n.length)],!0),this.clip=null,this.drive.place(this.exam.start(t)),this.sick.clear(),this.ill=null,this.camYaw=this.drive.pose.yaw,this.people.gather(this.drive.pose.x,this.drive.pose.z),this.emit({mode:`drive`,intro:e,view:`chase`,prompt:null,blink:0,exam:this.exam.state,waypoint:null})}stopExam(){this.exam.state.active&&(this.exam.stop(),this.emit({exam:this.exam.state}))}get careful(){return!!this.drill.state.id&&this.drill.drill.careful||this.exam?.state.active&&this.exam.careful}get maneuver(){return this.drill.state.id?this.drill.drill:this.exam?.yard??null}resize=()=>{let e=this.options.canvas;this.width=e.clientWidth||window.innerWidth,this.height=e.clientHeight||window.innerHeight,this.applyLevel()};applyLevel(){this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,bE[this.level]??.7,Math.sqrt(xE/(this.width*this.height)))),this.renderer.setSize(this.width,this.height,!1),this.stage?.setShadows(this.level<4,this.ready)}slower=0;settled=!1;watch(e){if(this.locked!==void 0||e>250)return;if(this.ui.mode===`customs`||this.studio>.01){this.samples=[];return}if(this.samples.push(e),this.samples.length<40)return;let t=this.samples.sort((e,t)=>e-t)[20];this.samples=[],this.slower&&t>this.slower*.93?(this.level--,this.slower=0,this.settled=!0,this.applyLevel()):(this.slower=0,!this.settled&&t>19.5&&this.level<bE.length-1&&(this.slower=t,this.level++,this.applyLevel()))}onVisibility=()=>{cancelAnimationFrame(this.frame),this.held.clear(),!document.hidden&&!this.disposed&&this.ready&&(this.last=0,this.frame=requestAnimationFrame(this.tick))};tick=e=>{this.frame=requestAnimationFrame(this.tick);let t=this.last?e-this.last:16;this.last=e,this.watch(t);let n=Math.min(t/1e3,.25);this.step(n),this.present(Math.min(n,.1)),this.renderer.shadowMap.needsUpdate=this.stage.shadows&&(this.level===0||(this.odd=!this.odd)),this.renderer.render(this.stage.scene,this.camera)};odd=!1;hitNow=0;travel=0;slip=0;step(e){let t=e;for(;t>5e-4;){let e=Math.min(t,.025);this.simulate(e),t-=e}let{pose:n}=this.drive,r=this.ui.mode===`walk`?this.foot:n,i=Math.min(e,.1),a=this.traffic.cars.filter(e=>Math.abs(e.pose.x-r.x)<110&&Math.abs(e.pose.z-r.z)<110).map(e=>({x:e.pose.x,z:e.pose.z,v:e.v}));this.ui.mode===`drive`&&a.push({x:n.x,z:n.z,v:Math.abs(this.drive.speed)}),this.people.update(i,this.time,r.x,r.z,a,this.traffic.obstacles,this.traffic.seen),this.keepClear(i),this.traffic.update(i,this.time,n),this.traffic.obstacles.length=0,this.folk=this.people.near(r.x,r.z,7)}frustum=new pd;ball=new oc(new G,4);sight=new q;forward=9;keepClear(e){let{pose:t,speed:n}=this.drive,{traffic:r}=this,i=this.ui.mode===`drive`;this.forward=n<-.3?0:this.forward+e,i&&(this.drill.state.id===`parallel`||this.exam.maneuvering||this.forward<4)&&T(t.x,t.z)?(r.makeRoom(t,pE(t)),this.exam.turning&&r.makeRoom(t,pE(t)+Math.PI,!1,!0)):r.giveBack(t)}simulate(e){let{mode:t}=this.ui,n=this.drive,r=this.held;this.time+=e,this.reel&&!this.ui.veil&&(this.reel=Math.max(0,this.reel-e*this.hurry),this.reel||this.emit({film:!1}));let i=!!this.exam.state.report;if(this.clip)this.playClip(this.clip,e);else if(t===`drive`){let t=+!!r.has(`gas`)-!!r.has(`brake`),a=+!!r.has(`left`)-!!r.has(`right`),o=this.paused||this.ui.veil||this.ui.intro||this.drill.state.done||i||this.exam.boarding||this.exam.ill!==null,s=Math.abs(n.speed)<.2?[]:this.folk.filter(e=>Math.abs(e.x-n.pose.x)<5&&Math.abs(e.z-n.pose.z)<5).map(e=>[[e.x-.25,e.z-.25],[e.x+.25,e.z-.25],[e.x+.25,e.z+.25],[e.x-.25,e.z+.25]]),c=n.speed,l=n.step(e,o?{throttle:Math.abs(n.speed)>.6?-Math.sign(n.speed):0,steer:0,hand:!0}:{throttle:t>0&&this.exam.state.active&&!this.careful?.6:t,steer:a,hand:r.has(`hand`)},[],this.traffic.boxes,s,this.careful&&Math.abs(n.speed)<3.2);l?.what===`car`&&this.traffic.bump(n.pose),l&&(this.shake=Math.min(1,l.speed/6),this.hitNow=Math.max(this.hitNow,l.speed)),this.coneHits=this.cones.update(e,n.pose,c),this.coneHits&&(this.hitNow=Math.max(this.hitNow,2.2)),this.selfCancel(),this.drill.step(e,n.pose,Math.abs(n.speed)*2.237,t!==0||a!==0,this.coneHits+ +!!l)&&this.emit({drill:{...this.drill.state}}),!this.ui.intro&&!this.ui.veil&&!this.paused&&this.exam.update(e,this.time,n.pose,n.speed,{throttle:t,brake:r.has(`brake`),blink:this.ui.blink},n.onCurb,l,this.coneHits)&&this.emit({exam:this.exam.state}),this.feelSick(e),this.exam.move&&!this.ui.veil&&!this.paused&&this.moveExam(this.exam.move),!o&&!this.exam.yard&&d(y.apron,n.pose.x,n.pose.z)&&n.pose.x>14&&-Math.sin(n.pose.yaw)*n.speed>.4&&this.rollIn()}this.travel+=n.speed*e;let a=r.has(`gas`)&&n.speed>0&&n.speed<5&&t===`drive`&&!this.careful;this.slip=t===`drive`?CE(Math.abs(n.slide)/5+(r.has(`hand`)&&Math.abs(n.speed)>4?.4:0)+(a?.25:0)+(n.pull<-11?.3:0),0,1):0,this.tyres.update(e,n.pose,this.slip),this.eggs.update(e,this.time,n.pose,Math.abs(n.speed)*ie,t===`drive`&&r.has(`left`)!==r.has(`right`),t===`walk`?this.foot:null,this.free),this.eggLeft>0&&(this.eggLeft-=e)<=0&&this.emit({egg:null}),t===`walk`&&!this.paused&&this.walk(e),this.shake=Math.max(0,this.shake-e*2.5)}feelSick(e){var t,n;let r=this.ill,i=this.exam.ill;this.ill=i,this.nausea=i===null?void 0:(t=T9(i,w9.from-.25,w9.from)*(1-T9(i,w9.to-.3,w9.to)),n=Math.max(0,Math.sin((i-w9.from)*4.4))**.7,{gag:T9(i,.25,.8)*(1-T9(i,1.3,1.8)),pane:T9(i,.6,1.4)*(1-T9(i,w9.end-.2,w9.end+.8)),out:T9(i,1.3,2.25)*(1-T9(i,w9.to+.4,w9.end-.1)),heave:t*n,flow:t*(.45+.55*n)}),i!==null&&r===null&&(this.sick.clear(),this.roll(w9.end),this.orbit.yaw=this.orbit.pitch=0),i===null&&(pb.uFilm.value.w=0),i===null&&r!==null&&(this.reel=Math.min(this.reel,.01),this.blend=1,this.camYaw=this.drive.pose.yaw,this.boom=1);let{mouth:a,facing:o}=this.people.examiner;this.sick.update(e,this.nausea?.flow??0,a,o)}selfCancel(){this.ui.blink&&(Math.abs(TE(this.blinkFrom,this.drive.pose.yaw))>1.05&&(this.blinkTurned=!0),this.blinkTurned&&Math.abs(this.drive.steer)<.03&&this.emit({blink:0}))}walk(e){let t=this.foot,n=this.held,r=+!!n.has(`gas`)-!!n.has(`brake`),i=+!!n.has(`right`)-!!n.has(`left`),a=!!document.pointerLockElement;a||(t.yaw-=i*e*1.9);let o=n.has(`run`)?5:2.9,[s,c]=eD(t.yaw),l=s*r,u=c*r;a&&(l+=-c*i,u+=s*i);let d=Math.hypot(l,u);if(!d)return;let f=ee(this.drive.pose,M.half,M.front,M.back),p=this.folk.filter(e=>Math.hypot(e.x-t.x,e.z-t.z)<2).map(e=>({x0:e.x-.25,x1:e.x+.25,z0:e.z-.25,z1:e.z+.25})),[m,h]=fe(t.x+l/d*o*e,t.z+u/d*o*e,.32,[...this.stage.solids,...p],[f,...this.traffic.boxes]);t.step+=Math.hypot(m-t.x,h-t.z),t.x=CE(m,-174,174),t.z=CE(h,-614,14)}findPrompt(){let{mode:e}=this.ui,{pose:t,speed:n}=this.drive,r=Math.abs(n);if(e===`walk`){let e=this.foot,n=CC.filter(t=>Math.hypot(t.x-e.x,t.z-e.z)<t.r).sort((t,n)=>Math.hypot(t.x-e.x,t.z-e.z)-Math.hypot(n.x-e.x,n.z-e.z))[0];return n&&e.x>f.hall.x0?{id:n.id,text:n.prompt}:Math.hypot(t.x-e.x,t.z-e.z)<3.4?{id:`in`,text:`Get in`}:null}return e!==`drive`||this.ui.intro||this.drill.state.id||this.exam.state.active||r>3?null:d(f.lot,t.x,t.z)&&t.x>13&&r<1.2?{id:`out`,text:`Get out and walk in`}:d(ge.lot,t.x,t.z)?{id:`yard`,text:`Practice a maneuver`}:Math.cos(t.yaw)>.7&&t.x>1&&t.x<9&&Math.abs(t.z- -500)<22?{id:`parallel`,text:`Practice parking here`}:null}present(e){let t=this.drive,{pose:n}=t,{mode:r}=this.ui,i=this.car,{stage:a}=this,o=this.findPrompt();o?.id!==this.ui.prompt?.id&&this.emit({prompt:o});let s=d(y.hall,n.x,n.z)&&r!==`walk`;this.studio=SE(this.studio,+!!s,5,e),a.places.update(e,r===`walk`&&Math.abs(this.foot.x-f.door.x)<4&&Math.abs(this.foot.z-f.door.z)<3.4||this.exam.boarding);let c=r===`customs`;a.setCity(!c),this.traffic.group.visible=!c,this.scan=Math.min(1,this.scan+e/1.25),this.doors=SE(this.doors,+!!this.ui.doors,this.ui.doors?4:2.6,e);let{night:l,wet:u}=a.light,p=.25+.75*Math.max(l,u*.6),m=r===`drive`&&(this.held.has(`brake`)&&t.speed>.2||this.held.has(`hand`)||this.paused||this.ui.intro);if(i){i.group.position.set(n.x,t.onCurb?.05*Math.abs(Math.sin(this.travel*1.3))+.05:0,n.z),i.group.rotation.y=n.yaw,i.setScan(this.scan),i.setDoors(this.doors),i.showSign(!0),i.setPane(this.nausea?.pane??0),i.tint(this.ui.view===`inside`&&r===`drive`?.12:.72),i.lean(CE(t.pull*.0019,-.024,.02),CE(-t.turning*.0024,-.03,.03)),i.update({travel:this.travel,steer:t.steer,lights:p,flare:1-this.studio*.6,brake:+!!m,time:this.time,blink:this.ui.blink});let{glow:e}=this.ui.build;if(e&&i.spec.paintable){let t=new Y(e);pb.uGlow.value.set(t.r,t.g,t.b,.9+1.5*l)}else pb.uGlow.value.w=0;if(this.party){let e=new Y().setHSL(this.time*.45%1,1,.5);pb.uGlow.value.set(e.r,e.g,e.b,1.6+Math.sin(this.time*13)*.9)}pb.uCar.value.set(n.x,n.z,n.yaw,p*(1-this.studio*.8))}this.travel=0,this.seats(n,r),pb.uTime.value=this.time,this.guide(e,r),this.placeCamera(e),this.camera.updateMatrixWorld(),this.frustum.setFromProjectionMatrix(this.sight.multiplyMatrices(this.camera.projectionMatrix,this.camera.matrixWorldInverse));let h=this.camera.position;i&&(i.group.updateMatrixWorld(),i.faceLamps(i.group.worldToLocal(this.eye.copy(h)).z),this.eye.copy(h)),this.traffic.draw(h.x,h.z),this.focus.copy(this.look).sub(h).setY(0),this.focus.setLength(r===`drive`&&!this.careful?27:8).add(h).setY(0),a.update(e,this.time,h,this.camera.getWorldDirection(this.view),this.focus,this.studio);for(let e of this.bikes)e.visible=e.position.distanceToSquared(h)<12100;let g=Math.abs(t.speed)*ie,_=r===`walk`,v=this.traffic.cars.find(e=>e.siren);this.options.events.telemetry({mph:g,over:g>39,x:_?this.foot.x:n.x,z:_?this.foot.z:n.z,yaw:_?this.foot.yaw:n.yaw,throttle:this.held.has(`gas`)&&r===`drive`&&this.ill===null?1:0,sick:this.nausea?.flow??0,slip:this.slip,hit:this.hitNow,walking:_,blink:this.ui.blink,siren:v?CE(1-Math.hypot(v.pose.x-n.x,v.pose.z-n.z)/110,0,1):0,route:this.ui.waypoint&&this.route.length?this.route:null,at:this.routeAt}),this.hitNow=0}seats(e,t){let{examiner:n,instructor:r,driver:i}=this.people,{nausea:a}=this,o=this.car?.spec,s=this.scan>=1&&t!==`customs`?o?.cabin??(a&&a.out>.05?o?.dark:void 0):void 0,c=this.exam.state.active?n:this.drill.state.id?r:null,l=this.drive.steer,u=Math.max(0,Math.sin(this.time*.7)-.75)*3*Math.sign(s?.x??0);for(let t of[n,r])t.object.visible=t===n&&this.exam.boarding,s&&t===c&&!t.object.visible&&this.people.seat(t,e,s,!1,0,-u,t===n?a:void 0);i.object.visible=!1;let d=this.ill!==null&&this.ill>1?Math.min(1,(this.ill-1)*2)*Math.sign(s?.x??0)*.95:0;o?.cabin&&s&&t===`drive`&&(this.ui.view!==`inside`||this.blend!==1||this.ill!==null)&&this.people.seat(i,e,s,!0,CE(l*1.4,-.7,.7),l*.7+d)}guide(e,t){let{pose:n,speed:r}=this.drive,{ground:i}=this.stage,a=Math.abs(r)*ie,{drill:o,maneuver:s}=this;i.guide.value.lerp(a>47&&!s?_E.stop:a>39&&!s?_E.slow:_E.go,1-Math.exp(-e*6));let c=s?s.space:this.exam.state.active?this.exam.target:null;c?(i.bay.set(c.x,c.z,c.yaw,1),i.bayShape.set(c.half,c.long,o.state.done||de(n,c)?1:0,0)):i.bay.w=SE(i.bay.w,0,8,e),this.mark.update(!s,this.camera.position,this.time);let l=0;if(s){let{path:e}=s;if(s.careful)this.line.update(e,0,e.length/n8.POINTS,.3);else{let[t,r]=w(e,n.x,n.z,this.routeAt,25);r<7&&(this.routeAt=t),this.line.update(e,this.routeAt+2)}l=+!o.state.done}else if(this.ui.waypoint&&!this.exam.state.active&&t===`drive`){let t=this.ui.waypoint;this.routeAge+=e;let[r,i]=w(this.route,n.x,n.z,this.routeAt,60);if(i<10&&(this.routeAt=r),!this.route.length||i>10&&this.routeAge>.8){let e=((e,t)=>u9.find(n=>d(n.r,e,t,6)))(t.x,t.z);this.route=e?l9(S(n.x,n.z,n.yaw,{x:9,z:e.end.z+11}),e.end):S(n.x,n.z,n.yaw,t),this.routeAt=0,this.routeAge=0}let a=this.route[this.route.length-1];Math.hypot(a[0]-n.x,a[1]-n.z)<9?this.setWaypoint(null):(l=1,this.line.update(this.route,this.routeAt+3))}!s&&!this.ui.waypoint&&(this.routeAt=0),this.line.strength.value=SE(this.line.strength.value,l*(.6+.4*this.stage.light.night),6,e)}cut(e=1.2){this.span=e,this.hurry=1,this.lean=!1,this.fromEye.copy(this.eye.copy(this.camera.position)),this.fromLook.copy(this.look),this.fromFov=this.fov,this.blend=0}wasCareful=!1;placeCamera(e){let{pose:t,speed:n}=this.drive,{mode:r,view:i}=this.ui,a=this.width/this.height,o=a<.85,s=this.camera,c=this.orbit,l,u=[0,0],d=this.careful&&r===`drive`;if(d!==this.wasCareful&&(this.wasCareful=d,this.ui.veil||this.cut(),d||(this.camYaw=t.yaw)),!c.held&&r!==`customs`&&(c.rest-=e,c.rest<0&&(c.yaw=SE(TE(0,c.yaw),0,3,e),c.pitch=SE(c.pitch,0,3,e))),r===`customs`&&!c.held&&!this.paused&&(c.yaw+=e*.09),this.ui.intro){let e=a<1.25?1+(1.25-a)*.9:1,n=Math.sin(this.time*.17)*.35,[r,i]=N(t,-1.4,6),[s,c]=N(t,-4.6*e+n,-6.4*e);this.look.set(r,1.5,i),this.eye.set(s,1.55,c),l=42,u=o?[-.2,.2]:[.05,.05]}else if(r===`walk`){let e=this.foot,[t,n]=eD(e.yaw),r=Math.cos(e.pitch);this.eye.set(e.x,this.seated?1.18:yE+Math.sin(e.step*4.4)*.022,e.z),this.look.set(e.x+t*r*4,this.eye.y+Math.sin(e.pitch)*4,e.z+n*r*4),l=o?74:62}else if(r===`customs`){this.ui.veil||(this.swing=Math.min(1,this.swing+e*(this.swing<1?this.hurry:1)/hE));let n=this.swing*this.swing*(3-2*this.swing),r=c.yaw+2.5,i=Math.sin(Math.PI*n),a=r-TE(-2.4,r)*(1-n),s=wE(8.5,o?8:6.4,n),d=Math.max(.4,wE(3.2,CE(1.35+c.pitch*4.2,.4,4.6),n)-i*.8),f=t.x+Math.sin(a)*s,p=t.z+Math.cos(a)*s,{hall:m}=y;this.look.set(t.x,.62,t.z),this.eye.set(CE(f,m.x0+.9,m.x1-.9),d,CE(p,m.z0+1.5,m.z1-1.5)),l=wE(34,o?58:46,n),this.ui.film||(u=o?[0,this.exam.state.report?.2:-.16]:[this.exam.state.report?.2:-.15,.02])}else if(this.clip&&!this.clip.out)this.look.set(t.x,.7,t.z),this.eye.set(27.6,.9+this.clip.t*.25,y.door.z+5.6),l=o?62:44;else if(this.ill!==null&&this.ill>EE){let e=this.car?.spec.cabin??this.car?.spec.dark,n=-Math.sign(e?.x??-1),[r,i]=e?.sill??[.9,.9],a=e?.hip[1]??0,s=Math.min(1,this.ill/w9.end),[c,u]=N(t,n*(i+.12),.1-a),[d,f]=N(t,n*(i+.95),2.9-a-s*.6);this.look.set(c,r-.3,u),this.eye.set(d,r+.22,f),pb.uFilm.value.set(d+(d-t.x)*.4,r+1.3,f+(f-t.z)*.1,5),this.blend=1,l=o?58:40}else if(d){let n=this.maneuver,r=n?.space??this.exam.space??{...t},i=n?.start.yaw??r.yaw,a=Math.hypot(r.x-t.x,r.z-t.z),s=Math.min(.5,(o?3:7)/Math.max(a,1)),c=CE(a/10,1,1.5),[d,f]=N({x:wE(t.x,r.x,s),z:wE(t.z,r.z,s),yaw:i},-.6,.6),[p,m]=N({x:d,z:f,yaw:i},(o?-2:-3.4)*c,(o?-9.5:-9)*c),h=1-Math.exp(-e*3),g=this.blend===1&&Math.hypot(this.look.x-d,this.look.z-f)>12;this.look.set(g?d:wE(this.look.x,d,this.blend<1?1:h),0,g?f:wE(this.look.z,f,this.blend<1?1:h)),this.eye.set(this.look.x+p-d,(o?24:12.6)*c,this.look.z+m-f),l=43,o&&(u=[0,-.09])}else if(i===`chase`){let r=CE(this.drive.slide*.03,-.35,.35);this.camYaw+=TE(this.camYaw,t.yaw-r)*(1-Math.exp(-(2.6+Math.min(Math.abs(n),14)*.28)*e));let i=this.camYaw+c.yaw,a=Math.min(Math.abs(n)/38,1),s=(o?8:6.1)+a*1.3-CE(this.drive.pull*.05,-.5,.5),u=2.05+c.pitch*7,[d,f]=eD(i),p=1;for(;p>.3&&this.blocked(t.x-d*s*p,t.z-f*s*p);)p-=.02;this.boom=this.blend===0||e===0?p:SE(this.boom,p,p<this.boom?12:2.5,e);let m=this.boom;this.eye.set(t.x-d*s*m,u*(.7+.3*m),t.z-f*s*m),this.look.set(t.x+d*3.5,1.15-c.pitch*1.5,t.z+f*3.5),l=(o?62:50)+a*17}else{let e=i===`inside`,[r,a]=eD(t.yaw+c.yaw),[s,u]=this.car?.spec.hood??[1.3,.25],[d,f]=N(t,e?-.4:0,e?-.36:u),p=e?.97:s;this.eye.set(d,p,f),this.look.set(d+r*4,p-.18-c.pitch*3,f+a*4),l=o?80:64+Math.min(Math.abs(n)/38,1)*8}if(this.shake>.01&&(this.eye.x+=Math.sin(this.time*71)*this.shake*.09,this.eye.y+=Math.sin(this.time*57)*this.shake*.07),r===`drive`&&!d&&(this.eye.y+=Math.sin(this.time*31)*Math.min(Math.abs(n),40)*(this.drive.onCurb?.0016:12e-5)),this.ui.veil||(this.blend=Math.min(1,this.blend+e*this.hurry/this.span)),this.lean&&this.fromLook.copy(this.look),this.blend<1){let e=this.blend*this.blend*(3-2*this.blend);this.eye.lerpVectors(this.fromEye,this.eye,e),this.look.lerpVectors(this.fromLook,this.look,e),l=wE(this.fromFov,l,e)}this.fov=l,s.position.copy(this.eye),s.position.y=Math.max(.35,s.position.y),s.lookAt(this.look),s.fov=l,s.aspect=a;let f=this.blend===1&&this.ui.intro;this.offset.x=f?-u[0]:SE(this.offset.x,-u[0],5,e),this.offset.y=f?-u[1]:SE(this.offset.y,-u[1],5,e),s.setViewOffset(this.width,this.height,this.offset.x*this.width,this.offset.y*this.height,this.width,this.height),s.near=i===`inside`&&r===`drive`&&this.ill===null?.06:.2,s.updateProjectionMatrix()}blocked(e,t){let{pose:n}=this.drive,{hall:r,door:i}=y;if(Math.abs(t-i.z)<3.2&&e>r.x0-1.5&&e<r.x0+1.5)return!1;if(e<r.x0!=n.x<r.x0&&Math.abs(n.z-i.z)<6&&n.x>14&&n.x<r.x1){let a=wE(n.z,t,(r.x0-n.x)/(e-n.x));return Math.abs(a-i.z)>3.2}if(d(y.hall,n.x,n.z))return!d(y.hall,e,t,-.6)&&!d(O,e,t);let[a,o]=C(e,t);return Math.abs(a)<11.3||Math.abs(o)<11.3?!1:d(f.hall,e,t,.4)||d(y.hall,e,t,.4)||this.stage.solids.some(n=>d(n,e,t,.4))}dispose(){this.disposed=!0,cancelAnimationFrame(this.frame),this.resizeObserver.disconnect(),window.removeEventListener(`resize`,this.resize),document.removeEventListener(`visibilitychange`,this.onVisibility),window.removeEventListener(`keydown`,this.onKey),window.removeEventListener(`keyup`,this.onKey),window.removeEventListener(`blur`,this.onBlur),document.removeEventListener(`mousemove`,this.onMouse),document.pointerLockElement===this.options.canvas&&document.exitPointerLock(),this.stage?.dispose(),this.renderer.dispose()}};export{tD as Engine};