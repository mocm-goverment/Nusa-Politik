(()=>{/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var Pi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},yh=0,Fl=1,vh=2;var xr=1,Mh=2,Is=3,Li=0,Re=1,Xe=2,Yi=0,Ls=1,Zi=2,Ol=3,Bl=4,Sh=5;var Ki=100,bh=101,Th=102,wh=103,Eh=104,Ah=200,Ch=201,Rh=202,Ph=203,kl=204,zl=205,Ih=206,Lh=207,Dh=208,Nh=209,Uh=210,Fh=211,Oh=212,Bh=213,kh=214,ma=0,ga=1,_a=2,_s=3,xa=4,ya=5,va=6,Ma=7,Gl=0,zh=1,Gh=2,Qn=0,Vl=1,Hl=2,Wl=3,Xl=4,ql=5,Yl=6,Zl=7;var Kl=300,mi=301,Di=302,yr=303,vr=304,Sa=1e3,Zn=1001,ba=1002,He=1003,Qa=1004;var Jl=1005;var yn=1006,Vh=1007;var Ji=1008;var bn=1009,$l=1010,jl=1011,Ds=1012,to=1013,Vn=1014,hn=1015,Hn=1016,eo=1017,no=1018,$i=1020,Ql=35902,tc=35899,ec=1021,nc=1022,In=1023,$n=1026,ti=1027,on=1028,io=1029,Ni=1030,so=1031;var ro=1033,Mr=33776,Sr=33777,br=33778,Tr=33779,ao=35840,oo=35841,lo=35842,co=35843,ho=36196,uo=37492,fo=37496,po=37488,mo=37489,wr=37490,go=37491,_o=37808,xo=37809,yo=37810,vo=37811,Mo=37812,So=37813,bo=37814,To=37815,wo=37816,Eo=37817,Ao=37818,Co=37819,Ro=37820,Po=37821,Io=36492,Lo=36494,Do=36495,No=36283,Uo=36284,Er=36285,Fo=36286;var Ks=2300,Ta=2301,da=2302,Tl=2303,wl=2400,El=2401,Al=2402;var Hh=3200;var Oo=0,Wh=1,gi="",ze="srgb",Js="srgb-linear",$s="linear",Ce="srgb";var pa=7680;var Xh=519,qh=512,Yh=513,Zh=514,ic=515,Kh=516,Jh=517,sc=518,rc=519,$h=35044;var ac="300 es",Dn=2e3,xs=2001;function uf(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var ff={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ff.Float16Array=Float16Array);function df(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function js(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function jh(){let i=js("canvas");return i.style.display="block",i}var Lc={},ys=null;function oc(...i){let t="THREE."+i.shift();ys?ys("log",t,...i):console.log(t,...i)}function Qh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function oe(...i){i=Qh(i);let t="THREE."+i.shift();if(ys)ys("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ce(...i){i=Qh(i);let t="THREE."+i.shift();if(ys)ys("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Kn(...i){let t=i.join(" ");t in Lc||(Lc[t]=!0,oe(...i))}function tu(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var eu={[ma]:ma,[_a]:va,[xa]:xa,[_s]:ya,[ga]:ga,[va]:_a,[Ma]:Ma,[ya]:_s},zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Dc=1234567,ms=Math.PI/180,vs=180/Math.PI;function ji(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]).toLowerCase()}function ge(i,t,e){return Math.max(t,Math.min(e,i))}function lc(i,t){return(i%t+t)%t}function pf(i,t,e,n,s){return n+(i-t)*(s-n)/(e-t)}function mf(i,t,e){return i!==t?(e-i)/(t-i):0}function qs(i,t,e){return(1-e)*i+e*t}function gf(i,t,e,n){return qs(i,t,1-Math.exp(-e*n))}function _f(i,t=1){return t-Math.abs(lc(i,t*2)-t)}function xf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function yf(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function vf(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Mf(i,t){return i+Math.random()*(t-i)}function Sf(i){return i*(.5-Math.random())}function bf(i){i!==void 0&&(Dc=i);let t=Dc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Tf(i){return i*ms}function wf(i){return i*vs}function Ef(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function Af(i){return Math.pow(2,Math.ceil(Math.log2(i)))}function Ar(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Cf(i,t,e,n,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+n)/2),h=a((t+n)/2),u=r((t-n)/2),f=a((t-n)/2),d=r((n-t)/2),p=a((n-t)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*d,o*c);break;case"YXY":i.set(l*d,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*d,o*h,o*c);break;default:oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function cc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function iu(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=cc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var Bo={DEG2RAD:ms,RAD2DEG:vs,generateUUID:ji,clamp:ge,euclideanModulo:lc,mapLinear:pf,inverseLerp:mf,lerp:qs,damp:gf,pingpong:_f,smoothstep:xf,smootherstep:yf,randInt:vf,randFloat:Mf,randFloatSpread:Sf,seededRandom:bf,degToRad:Tf,radToDeg:wf,isPowerOfTwo:Ef,ceilPowerOfTwo:Af,floorPowerOfTwo:Ar,setQuaternionFromProperEuler:Cf,normalize:iu,denormalize:nu},Lt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ke=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],p=r[a+2],w=r[a+3];if(u!==w||l!==f||c!==d||h!==p){let m=l*f+c*d+h*p+u*w;m<0&&(f=-f,d=-d,p=-p,w=-w,m=-m);let g=1-o;if(m<.9995){let E=Math.acos(m),N=Math.sin(E);g=Math.sin(g*E)/N,o=Math.sin(o*E)/N,l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+w*o}else{l=l*g+f*o,c=c*g+d*o,h=h*g+p*o,u=u*g+w*o;let E=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=E,c*=E,h*=E,u*=E}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*d-c*f,t[e+1]=l*p+h*f+c*u-o*d,t[e+2]=c*p+h*d+o*f-l*u,t[e+3]=h*p-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"YXZ":this._x=f*h*u+c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"ZXY":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u-f*d*p;break;case"ZYX":this._x=f*h*u-c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u+f*d*p;break;case"YZX":this._x=f*h*u+c*d*p,this._y=c*d*u+f*h*p,this._z=c*h*p-f*d*u,this._w=c*h*u-f*d*p;break;case"XZY":this._x=f*h*u-c*d*p,this._y=c*d*u-f*h*p,this._z=c*h*p+f*d*u,this._w=c*h*u+f*d*p;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ge(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Nc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Nc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return $o.copy(this).projectOnVector(t),this.sub($o)}reflect(t){return this.sub($o.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ge(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},$o=new K,Nc=new ke,fe=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],p=n[8],w=s[0],m=s[3],g=s[6],E=s[1],N=s[4],C=s[7],V=s[2],I=s[5],y=s[8];return r[0]=a*w+o*E+l*V,r[3]=a*m+o*N+l*I,r[6]=a*g+o*C+l*y,r[1]=c*w+h*E+u*V,r[4]=c*m+h*N+u*I,r[7]=c*g+h*C+u*y,r[2]=f*w+d*E+p*V,r[5]=f*m+d*N+p*I,r[8]=f*g+d*C+p*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,p=e*u+n*f+s*d;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let w=1/p;return t[0]=u*w,t[1]=(s*c-h*n)*w,t[2]=(o*n-s*a)*w,t[3]=f*w,t[4]=(h*e-s*l)*w,t[5]=(s*r-o*e)*w,t[6]=d*w,t[7]=(n*l-c*e)*w,t[8]=(a*e-n*r)*w,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Kn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(t,e)),this}rotate(t){return Kn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-t)),this}translate(t,e){return Kn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},jo=new fe,Uc=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fc=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Rf(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ce&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ce&&(s.r=gs(s.r),s.g=gs(s.g),s.b=gs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gi?$s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:$s,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:t,whitePoint:n,transfer:Ce,toXYZ:Uc,fromXYZ:Fc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}}),i}var Me=Rf();function ci(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function gs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var es,wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{es===void 0&&(es=js("canvas")),es.width=t.width,es.height=t.height;let s=es.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=es}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ci(e[n]/255)*255):e[n]=ci(e[n]);return{data:e,width:t.width,height:t.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Pf=0,Ms=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Pf++}),this.uuid=ji(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qo(s[a].image)):r.push(Qo(s[a]))}else r=Qo(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Qo(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}var If=0,tl=new K,vn=class i extends zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zn,s=Zn,r=yn,a=Ji,o=In,l=bn,c=i.DEFAULT_ANISOTROPY,h=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:If++}),this.uuid=ji(),this.name="",this.source=new Ms(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Lt(0,0),this.repeat=new Lt(1,1),this.center=new Lt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(tl).x}get height(){return this.source.getSize(tl).y}get depth(){return this.source.getSize(tl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){oe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Sa:t.x=t.x-Math.floor(t.x);break;case Zn:t.x=t.x<0?0:1;break;case ba:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Sa:t.y=t.y-Math.floor(t.y);break;case Zn:t.y=t.y<0?0:1;break;case ba:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Kl;vn.DEFAULT_ANISOTROPY=1;var De=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ge(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],p=l[9],w=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-w)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+w)<.1&&Math.abs(p+m)<.1&&Math.abs(c+d+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let N=(c+1)/2,C=(d+1)/2,V=(g+1)/2,I=(h+f)/4,y=(u+w)/4,R=(p+m)/4;return N>C&&N>V?N<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(N),s=I/n,r=y/n):C>V?C<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),n=I/s,r=R/s):V<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(V),n=y/r,s=R/r),this.set(n,s,r,e),this}let E=Math.sqrt((m-p)*(m-p)+(u-w)*(u-w)+(f-h)*(f-h));return Math.abs(E)<.001&&(E=1),this.x=(m-p)/E,this.y=(u-w)/E,this.z=(f-h)/E,this.w=Math.acos((c+d+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ge(this.x,t.x,e.x),this.y=ge(this.y,t.y,e.y),this.z=ge(this.z,t.z,e.z),this.w=ge(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ge(this.x,t,e),this.y=ge(this.y,t,e),this.z=ge(this.z,t,e),this.w=ge(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ge(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ea=class extends zn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:yn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ms(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},An=class extends Ea{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Qs=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Aa=class extends vn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var me=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,p,w,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,w,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,p,w,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=d,g[7]=p,g[11]=w,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ns.setFromMatrixColumn(t,0).length(),r=1/ns.setFromMatrixColumn(t,1).length(),a=1/ns.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,p=o*h,w=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+p*c,e[5]=f-w*c,e[9]=-o*l,e[2]=w-f*c,e[6]=p+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,p=c*h,w=c*u;e[0]=f+w*o,e[4]=p*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-p,e[6]=w+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,p=c*h,w=c*u;e[0]=f-w*o,e[4]=-a*u,e[8]=p+d*o,e[1]=d+p*o,e[5]=a*h,e[9]=w-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,p=o*h,w=o*u;e[0]=l*h,e[4]=p*c-d,e[8]=f*c+w,e[1]=l*u,e[5]=w*c+f,e[9]=d*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,p=o*l,w=o*c;e[0]=l*h,e[4]=w-f*u,e[8]=p*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+p,e[10]=f-w*u}else if(t.order==="XZY"){let f=a*l,d=a*c,p=o*l,w=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+w,e[5]=a*h,e[9]=d*u-p,e[2]=p*u-d,e[6]=o*h,e[10]=w*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lf,t,Df)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),xi.crossVectors(n,wn),xi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),xi.crossVectors(n,wn)),xi.normalize(),Nr.crossVectors(wn,xi),s[0]=xi.x,s[4]=Nr.x,s[8]=wn.x,s[1]=xi.y,s[5]=Nr.y,s[9]=wn.y,s[2]=xi.z,s[6]=Nr.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],p=n[2],w=n[6],m=n[10],g=n[14],E=n[3],N=n[7],C=n[11],V=n[15],I=s[0],y=s[4],R=s[8],H=s[12],P=s[1],Y=s[5],et=s[9],W=s[13],Q=s[2],Z=s[6],ot=s[10],tt=s[14],ut=s[3],st=s[7],pt=s[11],It=s[15];return r[0]=a*I+o*P+l*Q+c*ut,r[4]=a*y+o*Y+l*Z+c*st,r[8]=a*R+o*et+l*ot+c*pt,r[12]=a*H+o*W+l*tt+c*It,r[1]=h*I+u*P+f*Q+d*ut,r[5]=h*y+u*Y+f*Z+d*st,r[9]=h*R+u*et+f*ot+d*pt,r[13]=h*H+u*W+f*tt+d*It,r[2]=p*I+w*P+m*Q+g*ut,r[6]=p*y+w*Y+m*Z+g*st,r[10]=p*R+w*et+m*ot+g*pt,r[14]=p*H+w*W+m*tt+g*It,r[3]=E*I+N*P+C*Q+V*ut,r[7]=E*y+N*Y+C*Z+V*st,r[11]=E*R+N*et+C*ot+V*pt,r[15]=E*H+N*W+C*tt+V*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],p=t[3],w=t[7],m=t[11],g=t[15],E=l*d-c*f,N=o*d-c*u,C=o*f-l*u,V=a*d-c*h,I=a*f-l*h,y=a*u-o*h;return e*(w*E-m*N+g*C)-n*(p*E-m*V+g*I)+s*(p*N-w*V+g*y)-r*(p*C-w*I+m*y)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],p=t[12],w=t[13],m=t[14],g=t[15],E=e*o-n*a,N=e*l-s*a,C=e*c-r*a,V=n*l-s*o,I=n*c-r*o,y=s*c-r*l,R=h*w-u*p,H=h*m-f*p,P=h*g-d*p,Y=u*m-f*w,et=u*g-d*w,W=f*g-d*m,Q=E*W-N*et+C*Y+V*P-I*H+y*R;if(Q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/Q;return t[0]=(o*W-l*et+c*Y)*Z,t[1]=(s*et-n*W-r*Y)*Z,t[2]=(w*y-m*I+g*V)*Z,t[3]=(f*I-u*y-d*V)*Z,t[4]=(l*P-a*W-c*H)*Z,t[5]=(e*W-s*P+r*H)*Z,t[6]=(m*C-p*y-g*N)*Z,t[7]=(h*y-f*C+d*N)*Z,t[8]=(a*et-o*P+c*R)*Z,t[9]=(n*P-e*et-r*R)*Z,t[10]=(p*I-w*C+g*E)*Z,t[11]=(u*C-h*I-d*E)*Z,t[12]=(o*H-a*Y-l*R)*Z,t[13]=(e*Y-n*H+s*R)*Z,t[14]=(w*N-p*V-m*E)*Z,t[15]=(h*V-u*N+f*E)*Z,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,p=r*u,w=a*h,m=a*u,g=o*u,E=l*c,N=l*h,C=l*u,V=n.x,I=n.y,y=n.z;return s[0]=(1-(w+g))*V,s[1]=(d+C)*V,s[2]=(p-N)*V,s[3]=0,s[4]=(d-C)*I,s[5]=(1-(f+g))*I,s[6]=(m+E)*I,s[7]=0,s[8]=(p+N)*y,s[9]=(m-E)*y,s[10]=(1-(f+w))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ns.set(s[0],s[1],s[2]).length(),o=ns.set(s[4],s[5],s[6]).length(),l=ns.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Fn.copy(this);let c=1/a,h=1/o,u=1/l;return Fn.elements[0]*=c,Fn.elements[1]*=c,Fn.elements[2]*=c,Fn.elements[4]*=h,Fn.elements[5]*=h,Fn.elements[6]*=h,Fn.elements[8]*=u,Fn.elements[9]*=u,Fn.elements[10]*=u,e.setFromRotationMatrix(Fn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=Dn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),f=(e+t)/(e-t),d=(n+s)/(n-s),p,w;if(l)p=r/(a-r),w=a*r/(a-r);else if(o===Dn)p=-(a+r)/(a-r),w=-2*a*r/(a-r);else if(o===xs)p=-a/(a-r),w=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=w,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Dn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),f=-(e+t)/(e-t),d=-(n+s)/(n-s),p,w;if(l)p=1/(a-r),w=a/(a-r);else if(o===Dn)p=-2/(a-r),w=-(a+r)/(a-r);else if(o===xs)p=-1/(a-r),w=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=p,c[14]=w,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ns=new K,Fn=new me,Lf=new K(0,0,0),Df=new K(1,1,1),xi=new K,Nr=new K,wn=new K,Oc=new me,Bc=new ke,an=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ge(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-ge(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Oc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Oc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bc.setFromEuler(this),this.setFromQuaternion(Bc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var Ss=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nf=0,kc=new K,is=new ke,si=new me,Ur=new K,Bs=new K,Uf=new K,Ff=new ke,zc=new K(1,0,0),Gc=new K(0,1,0),Vc=new K(0,0,1),Hc={type:"added"},Of={type:"removed"},ss={type:"childadded",child:null},el={type:"childremoved",child:null},nl=!0,il=!0,Mn=class i extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nf++}),this.uuid=ji(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new K,e=new an,n=new ke,s=new K(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new me},normalMatrix:{value:new fe}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=nl,this.matrixWorldAutoUpdate=il,this.matrixWorldNeedsUpdate=!1,this.layers=new Ss,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.multiply(is),this}rotateOnWorldAxis(t,e){return is.setFromAxisAngle(t,e),this.quaternion.premultiply(is),this}rotateX(t){return this.rotateOnAxis(zc,t)}rotateY(t){return this.rotateOnAxis(Gc,t)}rotateZ(t){return this.rotateOnAxis(Vc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(zc,t)}translateY(t){return this.translateOnAxis(Gc,t)}translateZ(t){return this.translateOnAxis(Vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ur.copy(t):Ur.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Bs,Ur,this.up):si.lookAt(Ur,Bs,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),is.setFromRotationMatrix(si),this.quaternion.premultiply(is.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ce("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Hc),ss.child=t,this.dispatchEvent(ss),ss.child=null):ce("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Of),el.child=t,this.dispatchEvent(el),el.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Hc),ss.child=t,this.dispatchEvent(ss),ss.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,t,Uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Bs,Ff,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),nl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Kn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),il=t}};Mn.DEFAULT_UP=new K(0,1,0);var Ae=class extends Mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bf={type:"move"},bs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let w of t.hand.values()){let m=e.getJointPose(w,n),g=this._getHandJoint(c,w);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,p=.005;c.inputState.pinching&&f>d+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ae;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},su={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},On={h:0,s:0,l:0},Bi={h:0,s:0,l:0};function sl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Me.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Me.workingColorSpace){return this.r=t,this.g=e,this.b=n,Me.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Me.workingColorSpace){if(t=lc(t,1),e=ge(e,0,1),n=ge(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=sl(a,r,t+1/3),this.g=sl(a,r,t),this.b=sl(a,r,t-1/3)}return Me.colorSpaceToWorking(this,s),this}setStyle(t,e=ze){function n(r){r!==void 0&&parseFloat(r)<1&&oe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:oe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);oe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let n=su[t.toLowerCase()];return n!==void 0?this.setHex(n,e):oe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=gs(t.r),this.g=gs(t.g),this.b=gs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Me.workingToColorSpace(pn.copy(this),t),Math.round(ge(pn.r*255,0,255))*65536+Math.round(ge(pn.g*255,0,255))*256+Math.round(ge(pn.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Me.workingColorSpace){Me.workingToColorSpace(pn.copy(this),e);let n=pn.r,s=pn.g,r=pn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Me.workingColorSpace){return Me.workingToColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=ze){Me.workingToColorSpace(pn.copy(this),t);let e=pn.r,n=pn.g,s=pn.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(On),this.setHSL(On.h+t,On.s+e,On.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(On),t.getHSL(Bi),On.s===0&&(On.h=Bi.h),Bi.s===0&&(Bi.h=On.h);let n=qs(On.h,Bi.h,e),s=qs(On.s,Bi.s,e),r=qs(On.l,Bi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Jt;Jt.NAMES=su;var tr=class i{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=n}clone(){return new i(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ln=class extends Mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Bn=new K,ri=new K,rl=new K,ai=new K,rs=new K,as=new K,Wc=new K,al=new K,ol=new K,ll=new K,cl=new De,hl=new De,ul=new De,Ts=class i{constructor(t=new K,e=new K,n=new K){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Bn.subVectors(t,e),s.cross(Bn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Bn.subVectors(s,e),ri.subVectors(n,e),rl.subVectors(t,e);let a=Bn.dot(Bn),o=Bn.dot(ri),l=Bn.dot(rl),c=ri.dot(ri),h=ri.dot(rl),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,p=(a*h-o*l)*f;return r.set(1-d-p,p,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ai.x),l.addScaledVector(a,ai.y),l.addScaledVector(o,ai.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return cl.setScalar(0),hl.setScalar(0),ul.setScalar(0),cl.fromBufferAttribute(t,e),hl.fromBufferAttribute(t,n),ul.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(cl,r.x),a.addScaledVector(hl,r.y),a.addScaledVector(ul,r.z),a}static isFrontFacing(t,e,n,s){return Bn.subVectors(n,e),ri.subVectors(t,e),Bn.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Bn.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Bn.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;rs.subVectors(s,n),as.subVectors(r,n),al.subVectors(t,n);let l=rs.dot(al),c=as.dot(al);if(l<=0&&c<=0)return e.copy(n);ol.subVectors(t,s);let h=rs.dot(ol),u=as.dot(ol);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(rs,a);ll.subVectors(t,r);let d=rs.dot(ll),p=as.dot(ll);if(p>=0&&d<=p)return e.copy(r);let w=d*c-l*p;if(w<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(as,o);let m=h*p-d*u;if(m<=0&&u-h>=0&&d-p>=0)return Wc.subVectors(r,s),o=(u-h)/(u-h+(d-p)),e.copy(s).addScaledVector(Wc,o);let g=1/(m+w+f);return a=w*g,o=f*g,e.copy(n).addScaledVector(rs,a).addScaledVector(as,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nn=class{constructor(t=new K(1/0,1/0,1/0),e=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Fr.copy(n.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ks),Or.subVectors(this.max,ks),os.subVectors(t.a,ks),ls.subVectors(t.b,ks),cs.subVectors(t.c,ks),!fl(kf,os,ls,cs,Or)))return!1;yi.subVectors(ls,os),vi.subVectors(cs,ls),ki.subVectors(os,cs);let e=[0,-yi.z,yi.y,0,-vi.z,vi.y,0,-ki.z,ki.y,yi.z,0,-yi.x,vi.z,0,-vi.x,ki.z,0,-ki.x,-yi.y,yi.x,0,-vi.y,vi.x,0,-ki.y,ki.x,0];return fl(e,os,ls,cs,Or)?(Br.crossVectors(yi,vi),e=[Br.x,Br.y,Br.z],fl(e,os,ls,cs,Or)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(oi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},oi=[new K,new K,new K,new K,new K,new K,new K,new K],kn=new K,Fr=new Nn,os=new K,ls=new K,cs=new K,yi=new K,vi=new K,ki=new K,ks=new K,Or=new K,Br=new K,zi=new K,kf=[1,0,0,0,1,0,0,0,1];function fl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){zi.fromArray(i,r);let o=s.x*Math.abs(zi.x)+s.y*Math.abs(zi.y)+s.z*Math.abs(zi.z),l=t.dot(zi),c=e.dot(zi),h=n.dot(zi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ye=new K,kr=new Lt,zf=0,Ve=class extends zn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:zf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=$h,this.updateRanges=[],this.gpuType=hn,this.version=0,this._normalizationScale=t!==void 0?cc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nu(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):iu(t,this.array)}};var ws=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Es=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var be=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Gf=new Nn,zs=new K,dl=new K,hi=class{constructor(t=new K,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(dl)),this.expandByPoint(zs.copy(t.center).sub(dl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vf=0,Ln=new me,pl=new Mn,hs=new K,En=new Nn,Gs=new Nn,qn=new K,zr=new K,Gr=new K,Ze=class i extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=ji(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uf(t)?Es:ws)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new fe().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Ln.makeRotationFromQuaternion(t),this.applyMatrix4(Ln),this}rotateX(t){return Ln.makeRotationX(t),this.applyMatrix4(Ln),this}rotateY(t){return Ln.makeRotationY(t),this.applyMatrix4(Ln),this}rotateZ(t){return Ln.makeRotationZ(t),this.applyMatrix4(Ln),this}translate(t,e,n){return Ln.makeTranslation(t,e,n),this.applyMatrix4(Ln),this}scale(t,e,n){return Ln.makeScale(t,e,n),this.applyMatrix4(Ln),this}lookAt(t){return pl.lookAt(t),pl.updateMatrix(),this.applyMatrix4(pl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(hs).negate(),this.translate(hs.x,hs.y,hs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new be(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(zr.addVectors(this.boundingBox.min,En.min),Gr.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(zr),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ce('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ce("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new K,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Gs.setFromBufferAttribute(o),this.morphTargetsRelative?(zr.addVectors(En.min,Gs.min),Gr.addVectors(En.max,Gs.max),En.expandByPoint(zr),En.expandByPoint(Gr)):(En.expandByPoint(Gs.min),En.expandByPoint(Gs.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)qn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(qn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)qn.fromBufferAttribute(o,c),l&&(hs.fromBufferAttribute(t,c),qn.add(hs)),s=Math.max(s,n.distanceToSquared(qn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ce('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ce("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ve(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let H=0;H<n.count;H++)o[H]=new K,l[H]=new K;let h=new K,u=new K,f=new K,d=new Lt,p=new Lt,w=new Lt,m=new K,g=new K;function E(H,P,Y){c[H]=c[P]=c[Y]=1,h.fromBufferAttribute(n,H),u.fromBufferAttribute(n,P),f.fromBufferAttribute(n,Y),d.fromBufferAttribute(r,H),p.fromBufferAttribute(r,P),w.fromBufferAttribute(r,Y),u.sub(h),f.sub(h),p.sub(d),w.sub(d);let et=1/(p.x*w.y-w.x*p.y);isFinite(et)&&(m.copy(u).multiplyScalar(w.y).addScaledVector(f,-p.y).multiplyScalar(et),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-w.x).multiplyScalar(et),o[H].add(m),o[P].add(m),o[Y].add(m),l[H].add(g),l[P].add(g),l[Y].add(g))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let H=0,P=N.length;H<P;++H){let Y=N[H],et=Y.start,W=Y.count;for(let Q=et,Z=Math.min(t.count,et+W);Q<Z;Q+=3)E(t.getX(Q+0),t.getX(Q+1),t.getX(Q+2))}let C=new K,V=new K,I=new K,y=new K;function R(H){I.fromBufferAttribute(s,H),y.copy(I);let P=o[H];C.copy(P),C.sub(I.multiplyScalar(I.dot(P))).normalize(),C.lengthSq()===0&&(Math.abs(y.x)<.9?C.set(1,0,0):C.set(0,1,0),C.crossVectors(y,C).normalize()),V.crossVectors(y,P);let et=V.dot(l[H])<0?-1:1;a.setXYZW(H,C.x,C.y,C.z,et)}for(let H=0,P=n.count;H<P;++H)c[H]&&R(H);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new K,r=new K,a=new K,o=new K,l=new K,c=new K,h=new K,u=new K;if(t)for(let f=0,d=t.count;f<d;f+=3){let p=t.getX(f+0),w=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,w),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,w),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(w,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)qn.fromBufferAttribute(t,e),qn.normalize(),t.setXYZ(e,qn.x,qn.y,qn.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,p=0;for(let w=0,m=l.length;w<m;w++){o.isInterleavedBufferAttribute?d=l[w]*o.data.stride+o.offset:d=l[w]*h;for(let g=0;g<h;g++)f[p++]=c[d++]}return new Ve(f,h,u)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ml=new K,Hf=new K,Wf=new fe,xn=class{constructor(t=new K(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ml.subVectors(n,e).cross(Hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ml),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wf.getNormalMatrix(t),s=this.coplanarPoint(ml).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xf=0,ui=class extends zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=ji(),this.name="",this.type="Material",this.blending=Ls,this.side=Li,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kl,this.blendDst=zl,this.blendEquation=Ki,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=_s,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pa,this.stencilZFail=pa,this.stencilZPass=pa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){oe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){oe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Jt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new xn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Lt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Lt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var li=new K,gl=new K,Vr=new K,Hr=new K,Si=class{constructor(t=new K,e=new K(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,li)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=li.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(li.copy(this.origin).addScaledVector(this.direction,e),li.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){gl.copy(t).add(e).multiplyScalar(.5),Vr.copy(e).sub(t).normalize(),Hr.copy(this.origin).sub(gl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Vr),o=Hr.dot(this.direction),l=-Hr.dot(Vr),c=Hr.lengthSq(),h=Math.abs(1-a*a),u,f,d,p;if(h>0)if(u=a*l-o,f=a*o-l,p=r*h,u>=0)if(f>=-p)if(f<=p){let w=1/h;u*=w,f*=w,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-p?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=p?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(gl).addScaledVector(Vr,f),d}intersectSphere(t,e){if(t.radius<0)return null;li.subVectors(t.center,this.origin);let n=li.dot(this.direction),s=li.dot(li)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,li)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,f=t.y-a.y,d=t.z-a.z,p=e.x-a.x,w=e.y-a.y,m=e.z-a.z,g=n.x-a.x,E=n.y-a.y,N=n.z-a.z,C=Math.abs(l),V=Math.abs(c),I=Math.abs(h),y,R,H,P,Y,et,W,Q,Z,ot,tt,ut;if(C>=V&&C>=I?(H=l,et=u,Z=p,ut=g,l>=0?(y=c,R=h,P=f,Y=d,W=w,Q=m,ot=E,tt=N):(y=h,R=c,P=d,Y=f,W=m,Q=w,ot=N,tt=E)):V>=I?(H=c,et=f,Z=w,ut=E,c>=0?(y=h,R=l,P=d,Y=u,W=m,Q=p,ot=N,tt=g):(y=l,R=h,P=u,Y=d,W=p,Q=m,ot=g,tt=N)):(H=h,et=d,Z=m,ut=N,h>=0?(y=l,R=c,P=u,Y=f,W=p,Q=w,ot=g,tt=E):(y=c,R=l,P=f,Y=u,W=w,Q=p,ot=E,tt=g)),H===0)return null;let st=y/H,pt=R/H,It=1/H,Pt=P-st*et,Bt=Y-pt*et,dt=W-st*Z,yt=Q-pt*Z,At=ot-st*ut,Nt=tt-pt*ut,wt=At*yt-Nt*dt,Ut=Pt*Nt-Bt*At,$t=dt*Bt-yt*Pt;if(s){if(wt<0||Ut<0||$t<0)return null}else if((wt<0||Ut<0||$t<0)&&(wt>0||Ut>0||$t>0))return null;let xt=wt+Ut+$t;if(xt===0)return null;let kt=It*(wt*et+Ut*Z+$t*ut);return(xt>0?kt<0:kt>0)?null:this.at(kt/xt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xe=class extends ui{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Xc=new me,Gi=new Si,Wr=new hi,qc=new K,Xr=new K,qr=new K,Yr=new K,Yc=new K,Zc=new K,Kc=new K,Zr=new Lt,Kr=new Lt,Jr=new Lt,_l=new De,$r=new De,Jc=new K,jr=new K,de=class extends Mn{constructor(t=new Ze,e=new xe){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){$r.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(_l.fromBufferAttribute(a[c],e),o?$r.addScaledVector(_l,u):$r.addScaledVector(_l.sub(n),u))}n.add($r)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(r),Gi.copy(t.ray).recast(t.near),!(Wr.containsPoint(Gi.origin)===!1&&(Gi.intersectSphere(Wr,qc)===null||Gi.origin.distanceToSquared(qc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),Gi.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&Gi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Gi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,w=f.length;p<w;p++){let m=f[p],g=a[m.materialIndex],E=Math.max(m.start,d.start),N=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let C=E,V=N;C<V;C+=3){let I=o.getX(C),y=o.getX(C+1),R=o.getX(C+2);s=Qr(this,g,t,n,c,h,u,I,y,R),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),w=Math.min(o.count,d.start+d.count);for(let m=p,g=w;m<g;m+=3){let E=o.getX(m),N=o.getX(m+1),C=o.getX(m+2);s=Qr(this,a,t,n,c,h,u,E,N,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,w=f.length;p<w;p++){let m=f[p],g=a[m.materialIndex],E=Math.max(m.start,d.start),N=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let C=E,V=N;C<V;C+=3){let I=C,y=C+1,R=C+2;s=Qr(this,g,t,n,c,h,u,I,y,R),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,d.start),w=Math.min(l.count,d.start+d.count);for(let m=p,g=w;m<g;m+=3){let E=m,N=m+1,C=m+2;s=Qr(this,a,t,n,c,h,u,E,N,C),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function qf(i,t,e,n,s,r,a,o){let l;if(t.side===Re?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===Li,o),l===null)return null;jr.copy(o),jr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:i}}function Qr(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Xr),i.getVertexAttribute("position",l,qr),i.getVertexAttribute("position",c,Yr);let h=qf(i,t,e,n,Xr,qr,Yr,Jc);if(h){let u=new K;Ts.getBarycoord(Jc,Xr,qr,Yr,u),s&&(i.getVertexAttribute("uv",o,Zr),i.getVertexAttribute("uv",l,Kr),i.getVertexAttribute("uv",c,Jr),h.uv=new Lt().addScaledVector(Zr,u.x).addScaledVector(Kr,u.y).addScaledVector(Jr,u.z)),r&&(i.getVertexAttribute("uv1",o,Zr),i.getVertexAttribute("uv1",l,Kr),i.getVertexAttribute("uv1",c,Jr),h.uv1=new Lt().addScaledVector(Zr,u.x).addScaledVector(Kr,u.y).addScaledVector(Jr,u.z)),a&&(i.getVertexAttribute("normal",o,Yc),i.getVertexAttribute("normal",l,Zc),i.getVertexAttribute("normal",c,Kc),h.normal=new K().addScaledVector(Yc,u.x).addScaledVector(Zc,u.y).addScaledVector(Kc,u.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new K,materialIndex:0};Ts.getNormal(Xr,qr,Yr,f.normal),h.face=f,h.barycoord=u}return h}var Ke=class extends vn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=He,h=He,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fi=class extends Ve{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},us=new me,$c=new me,ta=[],jc=new Nn,Yf=new me,Vs=new de,Hs=new hi,Sn=class extends de{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Yf)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Nn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),jc.copy(t.boundingBox).applyMatrix4(us),this.boundingBox.union(jc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,us),Hs.copy(t.boundingSphere).applyMatrix4(us),this.boundingSphere.union(Hs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Vs.geometry=this.geometry,Vs.material=this.material,Vs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Hs.copy(this.boundingSphere),Hs.applyMatrix4(n),t.ray.intersectsSphere(Hs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,us),$c.multiplyMatrices(n,us),Vs.matrixWorld=$c,Vs.raycast(t,ta);for(let a=0,o=ta.length;a<o;a++){let l=ta[a];l.instanceId=r,l.object=this,e.push(l)}ta.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new fi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ke(new Float32Array(s*this.count),s,this.count,on,hn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Vi=new hi,Zf=new Lt(.5,.5),ea=new K,bi=class{constructor(t=new xn,e=new xn,n=new xn,s=new xn,r=new xn,a=new xn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Dn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],d=r[7],p=r[8],w=r[9],m=r[10],g=r[11],E=r[12],N=r[13],C=r[14],V=r[15];if(s[0].setComponents(c-a,d-h,g-p,V-E).normalize(),s[1].setComponents(c+a,d+h,g+p,V+E).normalize(),s[2].setComponents(c+o,d+u,g+w,V+N).normalize(),s[3].setComponents(c-o,d-u,g-w,V-N).normalize(),n)s[4].setComponents(l,f,m,C).normalize(),s[5].setComponents(c-l,d-f,g-m,V-C).normalize();else if(s[4].setComponents(c-l,d-f,g-m,V-C).normalize(),e===Dn)s[5].setComponents(c+l,d+f,g+m,V+C).normalize();else if(e===xs)s[5].setComponents(l,f,m,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(t){Vi.center.set(0,0,0);let e=Zf.distanceTo(t.center);return Vi.radius=.7071067811865476+e,Vi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ea.x=s.normal.x>0?t.max.x:t.min.x,ea.y=s.normal.y>0?t.max.y:t.min.y,ea.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ea)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Qc=new me,Ca=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Qc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bi),n[s].setFromProjectionMatrix(Qc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new bi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ti=class extends ui{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ra=new K,Pa=new K,th=new me,Ws=new Si,na=new hi,xl=new K,eh=new K,Ia=class extends Mn{constructor(t=new Ze,e=new Ti){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ra.fromBufferAttribute(e,s-1),Pa.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ra.distanceTo(Pa);t.setAttribute("lineDistance",new be(n,1))}else oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),na.copy(n.boundingSphere),na.applyMatrix4(s),na.radius+=r,t.ray.intersectsSphere(na)===!1)return;th.copy(s).invert(),Ws.copy(t.ray).applyMatrix4(th);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,a.start),p=Math.min(h.count,a.start+a.count);for(let w=d,m=p-1;w<m;w+=c){let g=h.getX(w),E=h.getX(w+1),N=ia(this,t,Ws,l,g,E,w);N&&e.push(N)}if(this.isLineLoop){let w=h.getX(p-1),m=h.getX(d),g=ia(this,t,Ws,l,w,m,p-1);g&&e.push(g)}}else{let d=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let w=d,m=p-1;w<m;w+=c){let g=ia(this,t,Ws,l,w,w+1,w);g&&e.push(g)}if(this.isLineLoop){let w=ia(this,t,Ws,l,p-1,d,p-1);w&&e.push(w)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function ia(i,t,e,n,s,r,a){let o=i.geometry.attributes.position;if(Ra.fromBufferAttribute(o,s),Pa.fromBufferAttribute(o,r),e.distanceSqToSegment(Ra,Pa,xl,eh)>n)return;xl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(xl);if(!(c<t.near||c>t.far))return{distance:c,point:eh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var nh=new K,ih=new K,Hi=class extends Ia{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)nh.fromBufferAttribute(e,s),ih.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+nh.distanceTo(ih);t.setAttribute("lineDistance",new be(n,1))}else oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var er=class extends vn{constructor(t=[],e=mi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Cn=class extends vn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var di=class extends vn{constructor(t,e,n=Vn,s,r,a,o=He,l=He,c,h=$n,u=1){if(h!==$n&&h!==ti)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:u};super(f,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ms(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},nr=class extends di{constructor(t,e=Vn,n=mi,s,r,a=He,o=He,l,c=$n){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ir=class extends vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},he=class i extends Ze{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2));function p(w,m,g,E,N,C,V,I,y,R,H){let P=C/y,Y=V/R,et=C/2,W=V/2,Q=I/2,Z=y+1,ot=R+1,tt=0,ut=0,st=new K;for(let pt=0;pt<ot;pt++){let It=pt*Y-W;for(let Pt=0;Pt<Z;Pt++){let Bt=Pt*P-et;st[w]=Bt*E,st[m]=It*N,st[g]=Q,c.push(st.x,st.y,st.z),st[w]=0,st[m]=0,st[g]=I>0?1:-1,h.push(st.x,st.y,st.z),u.push(Pt/y),u.push(1-pt/R),tt+=1}}for(let pt=0;pt<R;pt++)for(let It=0;It<y;It++){let Pt=f+It+Z*pt,Bt=f+It+Z*(pt+1),dt=f+(It+1)+Z*(pt+1),yt=f+(It+1)+Z*pt;l.push(Pt,Bt,yt),l.push(Bt,dt,yt),ut+=6}o.addGroup(d,ut,H),d+=ut,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Wi=class i extends Ze{constructor(t=1,e=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:n,radialSegments:s,heightSegments:r},e=Math.max(0,e),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=e/2,u=Math.PI/2*t,f=e,d=2*u+f,p=n*2+r,w=s+1,m=new K,g=new K;for(let E=0;E<=p;E++){let N=0,C=0,V=0,I=0;if(E<=n){let H=E/n,P=H*Math.PI/2;C=-h-t*Math.cos(P),V=t*Math.sin(P),I=-t*Math.cos(P),N=H*u}else if(E<=n+r){let H=(E-n)/r;C=-h+H*e,V=t,I=0,N=u+H*f}else{let H=(E-n-r)/n,P=H*Math.PI/2;C=h+t*Math.sin(P),V=t*Math.cos(P),I=t*Math.sin(P),N=u+f+H*u}let y=Math.max(0,Math.min(1,N/d)),R=0;E===0?R=-.5/s:E===p&&(R=.5/s);for(let H=0;H<=s;H++){let P=H/s,Y=P*Math.PI*2,et=Math.sin(Y),W=Math.cos(Y);g.x=-V*W,g.y=C,g.z=V*et,o.push(g.x,g.y,g.z),m.set(-V*W,I,V*et),m.normalize(),l.push(m.x,m.y,m.z),c.push(P+R,y)}if(E>0){let H=(E-1)*w;for(let P=0;P<s;P++){let Y=H+P,et=H+P+1,W=E*w+P,Q=E*w+P+1;a.push(Y,et,W),a.push(et,Q,W)}}}this.setIndex(a),this.setAttribute("position",new be(o,3)),this.setAttribute("normal",new be(l,3)),this.setAttribute("uv",new be(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}};var Pe=class i extends Ze{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],p=0,w=[],m=n/2,g=0;E(),a===!1&&(t>0&&N(!0),e>0&&N(!1)),this.setIndex(h),this.setAttribute("position",new be(u,3)),this.setAttribute("normal",new be(f,3)),this.setAttribute("uv",new be(d,2));function E(){let C=new K,V=new K,I=0,y=(e-t)/n;for(let R=0;R<=r;R++){let H=[],P=R/r,Y=P*(e-t)+t;for(let et=0;et<=s;et++){let W=et/s,Q=W*l+o,Z=Math.sin(Q),ot=Math.cos(Q);V.x=Y*Z,V.y=-P*n+m,V.z=Y*ot,u.push(V.x,V.y,V.z),C.set(Z,y,ot).normalize(),f.push(C.x,C.y,C.z),d.push(W,1-P),H.push(p++)}w.push(H)}for(let R=0;R<s;R++)for(let H=0;H<r;H++){let P=w[H][R],Y=w[H+1][R],et=w[H+1][R+1],W=w[H][R+1];(t>0||H!==0)&&(h.push(P,Y,W),I+=3),(e>0||H!==r-1)&&(h.push(Y,et,W),I+=3)}c.addGroup(g,I,0),g+=I}function N(C){let V=p,I=new Lt,y=new K,R=0,H=C===!0?t:e,P=C===!0?1:-1;for(let et=1;et<=s;et++)u.push(0,m*P,0),f.push(0,P,0),d.push(.5,.5),p++;let Y=p;for(let et=0;et<=s;et++){let Q=et/s*l+o,Z=Math.cos(Q),ot=Math.sin(Q);y.x=H*ot,y.y=m*P,y.z=H*Z,u.push(y.x,y.y,y.z),f.push(0,P,0),I.x=Z*.5+.5,I.y=ot*.5*P+.5,d.push(I.x,I.y),p++}for(let et=0;et<s;et++){let W=V+et,Q=Y+et;C===!0?h.push(Q,Q+1,W):h.push(Q+1,Q,W),R+=3}c.addGroup(g,R,C===!0?1:2),g+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Xi=class i extends Pe{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var sa=new K,ra=new K,yl=new K,aa=new Ts,sr=class extends Ze{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){let s=Math.pow(10,4),r=Math.cos(ms*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,d=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:w,b:m,c:g}=aa;if(w.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),aa.getNormal(yl),u[0]=`${Math.round(w.x*s)},${Math.round(w.y*s)},${Math.round(w.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let E=0;E<3;E++){let N=(E+1)%3,C=u[E],V=u[N],I=aa[h[E]],y=aa[h[N]],R=`${C}_${V}`,H=`${V}_${C}`,P=f.get(H);P?(yl.dot(P.normal)<=r&&(d.push(I.x,I.y,I.z),d.push(y.x,y.y,y.z)),f.set(H,null)):f.has(R)||f.set(R,{index0:c[E],index1:c[N],normal:yl.clone()})}}for(let p of f.values())if(p){let{index0:w,index1:m}=p;sa.fromBufferAttribute(o,w),ra.fromBufferAttribute(o,m),d.push(sa.x,sa.y,sa.z),d.push(ra.x,ra.y,ra.z)}this.setAttribute("position",new be(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}},Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){oe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],f=n[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Lt:new K);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new K,s=[],r=[],a=[],o=new K,l=new me;for(let d=0;d<=t;d++){let p=d/t;s[d]=this.getTangentAt(p,new K)}r[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(ge(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,p))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(ge(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],d*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new Lt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,d=c-this.aY;l=f*h-d*u+this.aX,c=f*u+d*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},La=class extends As{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function hc(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var sh=new K,rh=new K,vl=new hc,Ml=new hc,Sl=new hc,Da=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new K){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(rh.subVectors(s[0],s[1]).add(s[0]),c=rh);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(sh.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=sh),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),d),w=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);w<1e-4&&(w=1),p<1e-4&&(p=w),m<1e-4&&(m=w),vl.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,p,w,m),Ml.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,p,w,m),Sl.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,p,w,m)}else this.curveType==="catmullrom"&&(vl.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Ml.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Sl.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return n.set(vl.calc(l),Ml.calc(l),Sl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new K().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ah(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Kf(i,t){let e=1-i;return e*e*t}function Jf(i,t){return 2*(1-i)*i*t}function $f(i,t){return i*i*t}function Ys(i,t,e,n){return Kf(i,t)+Jf(i,e)+$f(i,n)}function jf(i,t){let e=1-i;return e*e*e*t}function Qf(i,t){let e=1-i;return 3*e*e*i*t}function td(i,t){return 3*(1-i)*i*i*t}function ed(i,t){return i*i*i*t}function Zs(i,t,e,n,s){return jf(i,t)+Qf(i,e)+td(i,n)+ed(i,s)}var rr=class extends Rn{constructor(t=new Lt,e=new Lt,n=new Lt,s=new Lt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Na=class extends Rn{constructor(t=new K,e=new K,n=new K,s=new K){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Zs(t,s.x,r.x,a.x,o.x),Zs(t,s.y,r.y,a.y,o.y),Zs(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ar=class extends Rn{constructor(t=new Lt,e=new Lt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Lt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Lt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ua=class extends Rn{constructor(t=new K,e=new K){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new K){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new K){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},or=class extends Rn{constructor(t=new Lt,e=new Lt,n=new Lt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Lt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fa=class extends Rn{constructor(t=new K,e=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new K){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Ys(t,s.x,r.x,a.x),Ys(t,s.y,r.y,a.y),Ys(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lr=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Lt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ah(o,l.x,c.x,h.x,u.x),ah(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new Lt().fromArray(s))}return this}},Cl=Object.freeze({__proto__:null,ArcCurve:La,CatmullRomCurve3:Da,CubicBezierCurve:rr,CubicBezierCurve3:Na,EllipseCurve:As,LineCurve:ar,LineCurve3:Ua,QuadraticBezierCurve:or,QuadraticBezierCurve3:Fa,SplineCurve:lr}),Oa=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Cl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Cl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},cr=class extends Oa{constructor(t){super(),this.type="Path",this.currentPoint=new Lt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ar(this.currentPoint.clone(),new Lt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new or(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new rr(this.currentPoint.clone(),new Lt(t,e),new Lt(n,s),new Lt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new lr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new As(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wi=class extends cr{constructor(t){super(t),this.uuid=ji(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new cr().fromJSON(s))}return this}};function nd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=ru(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=od(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let f=e;f<s;f+=e){let d=i[f],p=i[f+1];d<o&&(o=d),p<l&&(l=p),d>h&&(h=d),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return hr(r,a,e,o,l,c,0),a}function ru(i,t,e,n,s){let r;if(s===xd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=oh(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=oh(a/n|0,i[a],i[a+1],r);return r&&Cs(r,r.next)&&(fr(r),r=r.next),r}function qi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Cs(e,e.next)||Ge(e.prev,e,e.next)===0)){if(fr(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function hr(i,t,e,n,s,r,a){if(!i)return;!a&&r&&fd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?sd(i,n,s,r):id(i)){t.push(l.i,i.i,c.i),fr(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=rd(qi(i),t),hr(i,t,e,n,s,r,2)):a===2&&ad(i,t,e,n,s,r):hr(qi(i),t,e,n,s,r,1);break}}}function id(i){let t=i.prev,e=i,n=i.next;if(Ge(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),d=Math.max(o,l,c),p=n.next;for(;p!==t;){if(p.x>=h&&p.x<=f&&p.y>=u&&p.y<=d&&Xs(s,o,r,l,a,c,p.x,p.y)&&Ge(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ge(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,d=Math.min(o,l,c),p=Math.min(h,u,f),w=Math.max(o,l,c),m=Math.max(h,u,f),g=Rl(d,p,t,e,n),E=Rl(w,m,t,e,n),N=i.prevZ,C=i.nextZ;for(;N&&N.z>=g&&C&&C.z<=E;){if(N.x>=d&&N.x<=w&&N.y>=p&&N.y<=m&&N!==s&&N!==a&&Xs(o,h,l,u,c,f,N.x,N.y)&&Ge(N.prev,N,N.next)>=0||(N=N.prevZ,C.x>=d&&C.x<=w&&C.y>=p&&C.y<=m&&C!==s&&C!==a&&Xs(o,h,l,u,c,f,C.x,C.y)&&Ge(C.prev,C,C.next)>=0))return!1;C=C.nextZ}for(;N&&N.z>=g;){if(N.x>=d&&N.x<=w&&N.y>=p&&N.y<=m&&N!==s&&N!==a&&Xs(o,h,l,u,c,f,N.x,N.y)&&Ge(N.prev,N,N.next)>=0)return!1;N=N.prevZ}for(;C&&C.z<=E;){if(C.x>=d&&C.x<=w&&C.y>=p&&C.y<=m&&C!==s&&C!==a&&Xs(o,h,l,u,c,f,C.x,C.y)&&Ge(C.prev,C,C.next)>=0)return!1;C=C.nextZ}return!0}function rd(i,t){let e=i;do{let n=e.prev,s=e.next.next;!Cs(n,s)&&ou(n,e,e.next,s)&&ur(n,s)&&ur(s,n)&&(t.push(n.i,e.i,s.i),fr(e),fr(e.next),e=i=s),e=e.next}while(e!==i);return qi(e)}function ad(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&md(a,o)){let l=lu(a,o);a=qi(a,a.next),l=qi(l,l.next),hr(a,t,e,n,s,r,0),hr(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function od(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=ru(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(pd(c))}s.sort(ld);for(let r=0;r<s.length;r++)e=cd(s[r],e);return e}function ld(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function cd(i,t){let e=hd(i,t);if(!e)return t;let n=lu(e,i);return qi(n,n.next),qi(e,e.next)}function hd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(Cs(i,e))return e;do{if(Cs(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&au(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ur(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&ud(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function ud(i,t){return Ge(i.prev,i,t.prev)<0&&Ge(t.next,i,i.next)<0}function fd(i,t,e,n){let s=i;do s.z===0&&(s.z=Rl(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dd(s)}function dd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function Rl(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function pd(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function au(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Xs(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&au(i,t,e,n,s,r,a,o)}function md(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!gd(i,t)&&(ur(i,t)&&ur(t,i)&&_d(i,t)&&(Ge(i.prev,i,t.prev)||Ge(i,t.prev,t))||Cs(i,t)&&Ge(i.prev,i,i.next)>0&&Ge(t.prev,t,t.next)>0)}function Ge(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Cs(i,t){return i.x===t.x&&i.y===t.y}function ou(i,t,e,n){let s=la(Ge(i,t,e)),r=la(Ge(i,t,n)),a=la(Ge(e,n,i)),o=la(Ge(e,n,t));return!!(s!==r&&a!==o||s===0&&oa(i,e,t)||r===0&&oa(i,n,t)||a===0&&oa(e,i,n)||o===0&&oa(e,t,n))}function oa(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function la(i){return i>0?1:i<0?-1:0}function gd(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&ou(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ur(i,t){return Ge(i.prev,i,i.next)<0?Ge(i,t,i.next)>=0&&Ge(i,i.prev,t)>=0:Ge(i,t,i.prev)<0||Ge(i,i.next,t)<0}function _d(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function lu(i,t){let e=Pl(i.i,i.x,i.y),n=Pl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function oh(i,t,e,n){let s=Pl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function fr(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Pl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Il=class{static triangulate(t,e,n=2){return nd(t,e,n)}},Jn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];lh(t),ch(n,t);let a=t.length;e.forEach(lh);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ch(n,e[l]);let o=Il.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function lh(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ch(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Ei=class i extends Ze{constructor(t=new wi([new Lt(.5,.5),new Lt(-.5,.5),new Lt(-.5,-.5),new Lt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new be(s,3)),this.setAttribute("uv",new be(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,f=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:d-.1,w=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,E=e.UVGenerator!==void 0?e.UVGenerator:yd,N,C=!1,V,I,y,R;if(g){N=g.getSpacedPoints(h),C=!0,f=!1;let ht=g.isCatmullRomCurve3?g.closed:!1;V=g.computeFrenetFrames(h,ht),I=new K,y=new K,R=new K}f||(m=0,d=0,p=0,w=0);let H=o.extractPoints(c),P=H.shape,Y=H.holes;!Jn.isClockWise(P)&&(P=P.reverse());for(let ht=0,Mt=Y.length;ht<Mt;ht++){let bt=Y[ht];Jn.isClockWise(bt)&&(Y[ht]=bt.reverse())}function W(ht){let bt=10000000000000001e-36,Ct=ht[0];for(let Tt=1;Tt<=ht.length;Tt++){let Ft=Tt%ht.length,Dt=ht[Ft],te=Dt.x-Ct.x,Xt=Dt.y-Ct.y,zt=te*te+Xt*Xt,q=Math.max(Math.abs(Dt.x),Math.abs(Dt.y),Math.abs(Ct.x),Math.abs(Ct.y)),ae=bt*q*q;if(zt<=ae){ht.splice(Ft,1),Tt--;continue}Ct=Dt}}W(P),Y.forEach(W);let Q=Y.length,Z=P;for(let ht=0;ht<Q;ht++){let Mt=Y[ht];P=P.concat(Mt)}function ot(ht,Mt,bt){return Mt||ce("ExtrudeGeometry: vec does not exist"),ht.clone().addScaledVector(Mt,bt)}let tt=P.length;function ut(ht,Mt,bt){let Ct,Tt,Ft,Dt=ht.x-Mt.x,te=ht.y-Mt.y,Xt=bt.x-ht.x,zt=bt.y-ht.y,q=Dt*Dt+te*te,ae=Dt*zt-te*Xt;if(Math.abs(ae)>Number.EPSILON){let Ht=Math.sqrt(q),ne=Math.sqrt(Xt*Xt+zt*zt),Rt=Mt.x-te/Ht,le=Mt.y+Dt/Ht,Yt=bt.x-zt/ne,Wt=bt.y+Xt/ne,F=((Yt-Rt)*zt-(Wt-le)*Xt)/(Dt*zt-te*Xt);Ct=Rt+Dt*F-ht.x,Tt=le+te*F-ht.y;let v=Ct*Ct+Tt*Tt;if(v<=2)return new Lt(Ct,Tt);Ft=Math.sqrt(v/2)}else{let Ht=!1;Dt>Number.EPSILON?Xt>Number.EPSILON&&(Ht=!0):Dt<-Number.EPSILON?Xt<-Number.EPSILON&&(Ht=!0):Math.sign(te)===Math.sign(zt)&&(Ht=!0),Ht?(Ct=-te,Tt=Dt,Ft=Math.sqrt(q)):(Ct=Dt,Tt=te,Ft=Math.sqrt(q/2))}return new Lt(Ct/Ft,Tt/Ft)}let st=[];for(let ht=0,Mt=Z.length,bt=Mt-1,Ct=ht+1;ht<Mt;ht++,bt++,Ct++)bt===Mt&&(bt=0),Ct===Mt&&(Ct=0),st[ht]=ut(Z[ht],Z[bt],Z[Ct]);let pt=[],It,Pt=st.concat();for(let ht=0,Mt=Q;ht<Mt;ht++){let bt=Y[ht];It=[];for(let Ct=0,Tt=bt.length,Ft=Tt-1,Dt=Ct+1;Ct<Tt;Ct++,Ft++,Dt++)Ft===Tt&&(Ft=0),Dt===Tt&&(Dt=0),It[Ct]=ut(bt[Ct],bt[Ft],bt[Dt]);pt.push(It),Pt=Pt.concat(It)}let Bt;if(m===0)Bt=Jn.triangulateShape(Z,Y);else{let ht=[],Mt=[];for(let bt=0;bt<m;bt++){let Ct=bt/m,Tt=d*Math.cos(Ct*Math.PI/2),Ft=p*Math.sin(Ct*Math.PI/2)+w;for(let Dt=0,te=Z.length;Dt<te;Dt++){let Xt=ot(Z[Dt],st[Dt],Ft);Ut(Xt.x,Xt.y,-Tt),Ct===0&&ht.push(Xt)}for(let Dt=0,te=Q;Dt<te;Dt++){let Xt=Y[Dt];It=pt[Dt];let zt=[];for(let q=0,ae=Xt.length;q<ae;q++){let Ht=ot(Xt[q],It[q],Ft);Ut(Ht.x,Ht.y,-Tt),Ct===0&&zt.push(Ht)}Ct===0&&Mt.push(zt)}}Bt=Jn.triangulateShape(ht,Mt)}let dt=Bt.length,yt=p+w;for(let ht=0;ht<tt;ht++){let Mt=f?ot(P[ht],Pt[ht],yt):P[ht];C?(y.copy(V.normals[0]).multiplyScalar(Mt.x),I.copy(V.binormals[0]).multiplyScalar(Mt.y),R.copy(N[0]).add(y).add(I),Ut(R.x,R.y,R.z)):Ut(Mt.x,Mt.y,0)}for(let ht=1;ht<=h;ht++)for(let Mt=0;Mt<tt;Mt++){let bt=f?ot(P[Mt],Pt[Mt],yt):P[Mt];C?(y.copy(V.normals[ht]).multiplyScalar(bt.x),I.copy(V.binormals[ht]).multiplyScalar(bt.y),R.copy(N[ht]).add(y).add(I),Ut(R.x,R.y,R.z)):Ut(bt.x,bt.y,u/h*ht)}for(let ht=m-1;ht>=0;ht--){let Mt=ht/m,bt=d*Math.cos(Mt*Math.PI/2),Ct=p*Math.sin(Mt*Math.PI/2)+w;for(let Tt=0,Ft=Z.length;Tt<Ft;Tt++){let Dt=ot(Z[Tt],st[Tt],Ct);Ut(Dt.x,Dt.y,u+bt)}for(let Tt=0,Ft=Y.length;Tt<Ft;Tt++){let Dt=Y[Tt];It=pt[Tt];for(let te=0,Xt=Dt.length;te<Xt;te++){let zt=ot(Dt[te],It[te],Ct);C?Ut(zt.x,zt.y+N[h-1].y,N[h-1].x+bt):Ut(zt.x,zt.y,u+bt)}}}At(),Nt();function At(){let ht=s.length/3;if(f){let Mt=0,bt=tt*Mt;for(let Ct=0;Ct<dt;Ct++){let Tt=Bt[Ct];$t(Tt[2]+bt,Tt[1]+bt,Tt[0]+bt)}Mt=h+m*2,bt=tt*Mt;for(let Ct=0;Ct<dt;Ct++){let Tt=Bt[Ct];$t(Tt[0]+bt,Tt[1]+bt,Tt[2]+bt)}}else{for(let Mt=0;Mt<dt;Mt++){let bt=Bt[Mt];$t(bt[2],bt[1],bt[0])}for(let Mt=0;Mt<dt;Mt++){let bt=Bt[Mt];$t(bt[0]+tt*h,bt[1]+tt*h,bt[2]+tt*h)}}n.addGroup(ht,s.length/3-ht,0)}function Nt(){let ht=s.length/3,Mt=0;wt(Z,Mt),Mt+=Z.length;for(let bt=0,Ct=Y.length;bt<Ct;bt++){let Tt=Y[bt];wt(Tt,Mt),Mt+=Tt.length}n.addGroup(ht,s.length/3-ht,1)}function wt(ht,Mt){let bt=ht.length;for(;--bt>=0;){let Ct=bt,Tt=bt-1;Tt<0&&(Tt=ht.length-1);for(let Ft=0,Dt=h+m*2;Ft<Dt;Ft++){let te=tt*Ft,Xt=tt*(Ft+1),zt=Mt+Ct+te,q=Mt+Tt+te,ae=Mt+Tt+Xt,Ht=Mt+Ct+Xt;xt(zt,q,ae,Ht)}}}function Ut(ht,Mt,bt){l.push(ht),l.push(Mt),l.push(bt)}function $t(ht,Mt,bt){kt(ht),kt(Mt),kt(bt);let Ct=s.length/3,Tt=E.generateTopUV(n,s,Ct-3,Ct-2,Ct-1);ie(Tt[0]),ie(Tt[1]),ie(Tt[2])}function xt(ht,Mt,bt,Ct){kt(ht),kt(Mt),kt(Ct),kt(Mt),kt(bt),kt(Ct);let Tt=s.length/3,Ft=E.generateSideWallUV(n,s,Tt-6,Tt-3,Tt-2,Tt-1);ie(Ft[0]),ie(Ft[1]),ie(Ft[3]),ie(Ft[1]),ie(Ft[2]),ie(Ft[3])}function kt(ht){s.push(l[ht*3+0]),s.push(l[ht*3+1]),s.push(l[ht*3+2])}function ie(ht){r.push(ht.x),r.push(ht.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return vd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Cl[s.type]().fromJSON(s)),new i(n,t.options)}},yd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new Lt(r,a),new Lt(o,l),new Lt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],f=t[s*3],d=t[s*3+1],p=t[s*3+2],w=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new Lt(a,1-l),new Lt(c,1-u),new Lt(f,1-p),new Lt(w,1-g)]:[new Lt(o,1-l),new Lt(h,1-u),new Lt(d,1-p),new Lt(m,1-g)]}};function vd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Je=class i extends Ze{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],p=[],w=[],m=[];for(let g=0;g<h;g++){let E=g*f-a;for(let N=0;N<c;N++){let C=N*u-r;p.push(C,-E,0),w.push(0,0,1),m.push(N/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let E=0;E<o;E++){let N=E+c*g,C=E+c*(g+1),V=E+1+c*(g+1),I=E+1+c*g;d.push(N,C,I),d.push(C,V,I)}this.setIndex(d),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(w,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ne=class i extends Ze{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new K,f=new K,d=[],p=[],w=[],m=[];for(let g=0;g<=n;g++){let E=[],N=g/n,C=a+N*o,V=t*Math.cos(C),I=Math.sqrt(t*t-V*V),y=0;g===0&&a===0?y=.5/e:g===n&&l===Math.PI&&(y=-.5/e);for(let R=0;R<=e;R++){let H=R/e,P=s+H*r;u.x=-I*Math.cos(P),u.y=V,u.z=I*Math.sin(P),p.push(u.x,u.y,u.z),f.copy(u).normalize(),w.push(f.x,f.y,f.z),m.push(H+y,1-N),E.push(c++)}h.push(E)}for(let g=0;g<n;g++)for(let E=0;E<e;E++){let N=h[g][E+1],C=h[g][E],V=h[g+1][E],I=h[g+1][E+1];(g!==0||a>0)&&d.push(N,C,I),(g!==n-1||l<Math.PI)&&d.push(C,V,I)}this.setIndex(d),this.setAttribute("position",new be(p,3)),this.setAttribute("normal",new be(w,3)),this.setAttribute("uv",new be(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Gn=class i extends Ze{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new K,d=new K,p=new K;for(let w=0;w<=n;w++){let m=a+w/n*o;for(let g=0;g<=s;g++){let E=g/s*r;d.x=(t+e*Math.cos(m))*Math.cos(E),d.y=(t+e*Math.cos(m))*Math.sin(E),d.z=e*Math.sin(m),c.push(d.x,d.y,d.z),f.x=t*Math.cos(E),f.y=t*Math.sin(E),p.subVectors(d,f).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(w/n)}}for(let w=1;w<=n;w++)for(let m=1;m<=s;m++){let g=(s+1)*w+m-1,E=(s+1)*(w-1)+m-1,N=(s+1)*(w-1)+m,C=(s+1)*w+m;l.push(g,E,C),l.push(E,N,C)}this.setIndex(l),this.setAttribute("position",new be(c,3)),this.setAttribute("normal",new be(h,3)),this.setAttribute("uv",new be(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function Qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(hh(s))s.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(hh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function mn(i){let t={};for(let e=0;e<i.length;e++){let n=Qi(i[e]);for(let s in n)t[s]=n[s]}return t}function hh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Md(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function uc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Me.workingColorSpace}var cu={clone:Qi,merge:mn},Sd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,jn=class extends ui{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sd,this.fragmentShader=bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Qi(t.uniforms),this.uniformsGroups=Md(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Jt().setHex(s.value);break;case"v2":this.uniforms[n].value=new Lt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new K().fromArray(s.value);break;case"v4":this.uniforms[n].value=new De().fromArray(s.value);break;case"m3":this.uniforms[n].value=new fe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new me().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Ba=class extends jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var tn=class extends ui{constructor(t){super(),this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new Jt(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Oo,this.normalScale=new Lt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.gradientMap=t.gradientMap,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.alphaMap=t.alphaMap,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ka=class extends ui{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},za=class extends ui{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function ca(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ai=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ga=class extends Ai{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:wl,endingEnd:wl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case El:r=t,o=2*e-n;break;case Al:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case El:a=t,l=2*n-e;break;case Al:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,p=(n-e)/(s-e),w=p*p,m=w*p,g=-f*m+2*f*w-f*p,E=(1+f)*m+(-1.5-2*f)*w+(-.5+f)*p+1,N=(-1-d)*m+(1.5+d)*w+.5*p,C=d*m-d*w;for(let V=0;V!==o;++V)r[V]=g*a[h+V]+E*a[c+V]+N*a[l+V]+C*a[u+V];return r}},Va=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Ha=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Wa=class extends Ai{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-e)/(s-e),w=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*w+a[l+m]*p;return r}let f=o*2,d=t-1;for(let p=0;p!==o;++p){let w=a[c+p],m=a[l+p],g=d*f+p*2,E=u[g],N=u[g+1],C=t*f+p*2,V=h[C],I=h[C+1],y=wd(n,e,E,V,s);r[p]=hu(y,w,N,I,m)}return r}};function hu(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Td(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function wd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=hu(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Td(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Pn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fs(e,this.TimeBufferType),this.values=fs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:fs(t.times,Array),values:fs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),ca(t.settings)&&(n.settings={inTangents:fs(t.settings.inTangents,Array),outTangents:fs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ha(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Va(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ga(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Wa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Ta:e=this.InterpolantFactoryMethodLinear;break;case da:e=this.InterpolantFactoryMethodSmooth;break;case Tl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return oe("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Ta;case this.InterpolantFactoryMethodSmooth:return da;case this.InterpolantFactoryMethodBezier:return Tl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;ca(this.settings)&&(uh(this.settings.inTangents,t),uh(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;ca(this.settings)&&(fh(this.settings.inTangents,t),fh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ce("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ce("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){ce("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){ce("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&df(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){ce("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===da,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let p=0;p!==n;++p){let w=e[u+p];if(w!==e[f+p]||w!==e[d+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,ca(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function uh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function fh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Pn.prototype.ValueTypeName="";Pn.prototype.TimeBufferType=Float32Array;Pn.prototype.ValueBufferType=Float32Array;Pn.prototype.DefaultInterpolation=Ta;var Ci=class extends Pn{constructor(t,e,n){super(t,e,n)}};Ci.prototype.ValueTypeName="bool";Ci.prototype.ValueBufferType=Array;Ci.prototype.DefaultInterpolation=Ks;Ci.prototype.InterpolantFactoryMethodLinear=void 0;Ci.prototype.InterpolantFactoryMethodSmooth=void 0;var Xa=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Xa.prototype.ValueTypeName="color";var qa=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};qa.prototype.ValueTypeName="number";var Ya=class extends Ai{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ke.slerpFlat(r,0,a,c-o,a,c,l);return r}},dr=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Ya(this.times,this.values,this.getValueSize(),t)}};dr.prototype.ValueTypeName="quaternion";dr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ri=class extends Pn{constructor(t,e,n){super(t,e,n)}};Ri.prototype.ValueTypeName="string";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ks;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Za=class extends Pn{constructor(t,e,n,s){super(t,e,n,s)}};Za.prototype.ValueTypeName="vector";var Ka=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],p=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},uu=new Ka,Ja=class{constructor(t){this.manager=t!==void 0?t:uu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ja.DEFAULT_MATERIAL_NAME="__DEFAULT";var pr=class extends Mn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},cn=class extends pr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},bl=new me,dh=new K,ph=new K,$a=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Lt(512,512),this.mapType=bn,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new bi,this._frameExtents=new Lt(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){bl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(bl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===xs||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(bl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},ha=new K,ua=new ke,Yn=new K,mr=class extends Mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(ha,ua,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Yn.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(ha,ua,Yn),Yn.x===1&&Yn.y===1&&Yn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ha,ua,Yn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Mi=new K,mh=new Lt,gh=new Lt,Le=class extends mr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=vs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ms*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return vs*2*Math.atan(Math.tan(ms*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Mi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z),Mi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mi.x,Mi.y).multiplyScalar(-t/Mi.z)}getViewSize(t,e){return this.getViewBounds(t,mh,gh),e.subVectors(gh,mh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ms*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var gr=class extends mr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ll=class extends $a{constructor(){super(new gr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$e=class extends pr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Mn.DEFAULT_UP),this.updateMatrix(),this.target=new Mn,this.shadow=new Ll}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ds=-90,ps=1,Rs=class extends Mn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Le(ds,ps,t,e);s.layers=this.layers,this.add(s);let r=new Le(ds,ps,t,e);r.layers=this.layers,this.add(r);let a=new Le(ds,ps,t,e);a.layers=this.layers,this.add(a);let o=new Le(ds,ps,t,e);o.layers=this.layers,this.add(o);let l=new Le(ds,ps,t,e);l.layers=this.layers,this.add(l);let c=new Le(ds,ps,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===xs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let w=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=w,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ja=class extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var fc="\\[\\]\\.:\\/",Ed=new RegExp("["+fc+"]","g"),dc="[^"+fc+"]",Ad="[^"+fc.replace("\\.","")+"]",Cd=/((?:WC+[\/:])*)/.source.replace("WC",dc),Rd=/(WCOD+)?/.source.replace("WCOD",Ad),Pd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",dc),Id=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",dc),Ld=new RegExp("^"+Cd+Rd+Pd+Id+"$"),Dd=["material","materials","bones","map"],fa=["__proto__","constructor","prototype"],Dl=class{constructor(t,e,n){let s=n||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ed,"")}static parseTrackName(t){let e=Ld.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Dd.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){oe("PropertyBinding: No target node found for track: "+this.path+".");return}if(fa.includes(n)||fa.includes(e.objectIndex)||fa.includes(s)||fa.includes(r)){ce("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ce("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ce("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ce("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ce("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ce("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){ce("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;ce("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ce("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){ce("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Dl;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Z_=new Float32Array(1);var _h=new me,pi=class{constructor(t,e,n=0,s=1/0){this.ray=new Si(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ss,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ce("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return _h.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_h),this}intersectObject(t,e=!0,n=[]){return Nl(t,this,n,e),n.sort(xh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Nl(t[s],this,n,e);return n.sort(xh),n}};function xh(i,t){return i.distance-t.distance}function Nl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Nl(r[a],t,e,!0)}}var Ps=class{constructor(t=1,e=0,n=0){this.radius=t,this.phi=e,this.theta=n}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ge(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(ge(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var Ul=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};var _r=class extends zn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function pc(i,t,e,n){let s=Nd(n);switch(e){case ec:return i*t;case on:return i*t/s.components*s.byteLength;case io:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case so:return i*t*2/s.components*s.byteLength;case nc:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case ro:return i*t*4/s.components*s.byteLength;case Mr:case Sr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case br:case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:case co:return Math.max(i,16)*Math.max(t,8)/4;case ao:case lo:return Math.max(i,8)*Math.max(t,8)/2;case ho:case uo:case po:case mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case fo:case wr:case go:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case yo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case vo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Mo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case So:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case bo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case To:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case wo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ao:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ro:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Po:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Io:case Lo:case Do:return Math.ceil(i/4)*Math.ceil(t/4)*16;case No:case Uo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Er:case Fo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Nd(i){switch(i){case bn:case $l:return{byteLength:1,components:1};case Ds:case jl:case Hn:return{byteLength:2,components:1};case eo:case no:return{byteLength:2,components:4};case Vn:case to:case hn:return{byteLength:4,components:1};case Ql:case tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Du(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Gd(i){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,f=h.byteLength,d=i.createBuffer();i.bindBuffer(c,d),i.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=i.HALF_FLOAT;else if(h instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function n(l,c,h){let u=c.array,f=c.updateRanges;if(i.bindBuffer(h,l),f.length===0)i.bufferSubData(h,0,u);else{f.sort(s);let d=0;for(let p=1;p<f.length;p++){let w=f[d],m=f[p];m.start<=w.start+w.count+1?w.count=Math.max(w.count,m.start+m.count-w.start):(++d,f[d]=m)}f.length=d+1;for(let p=0,w=f.length;p<w;p++){let m=f[p];i.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Vd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Hd=`#ifdef USE_ALPHAHASH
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
#endif`,Wd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zd=`#ifdef USE_AOMAP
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
#endif`,Kd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jd=`#ifdef USE_BATCHING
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
#endif`,$d=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,jd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Qd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ep=`#ifdef USE_IRIDESCENCE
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
#endif`,np=`#ifdef USE_BUMPMAP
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,cp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,hp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,up=`#define PI 3.141592653589793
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
} // validated`,fp=`vec3 transformedNormal = objectNormal;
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
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,_p="gl_FragColor = linearToOutputTexel( gl_FragColor );",xp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ep=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ap=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Cp=`#ifdef USE_GRADIENTMAP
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
}`,Rp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Pp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dp=`#ifdef USE_ANISOTROPY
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
#endif`,Np=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Up=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bp=`PhysicalMaterial material;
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
#endif`,kp=`uniform sampler2D dfgLUT;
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
}`,zp=`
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
#endif`,Gp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Kp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,$p=`#if defined( USE_POINTS_UV )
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
#endif`,jp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,em=`#if defined( USE_MORPHCOLORS )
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
#endif`,nm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,im=`#ifdef USE_MORPHTARGETS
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
#endif`,sm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,am=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,om=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,hm=`#ifdef USE_NORMALMAP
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
#endif`,um=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_m=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,xm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ym=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Mm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Sm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Em=`float getShadowMask() {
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
}`,Am=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Pm=`#ifdef USE_SKINNING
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
#endif`,Im=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Lm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Nm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Um=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#ifdef USE_TRANSMISSION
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,km=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Gm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Vm=`uniform sampler2D t2D;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform float backgroundBlurriness;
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
}`,Xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ym=`#include <common>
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
}`,Zm=`#if DEPTH_PACKING == 3200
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
}`,Km=`#define DISTANCE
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
}`,Jm=`#define DISTANCE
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
}`,$m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,jm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qm=`uniform float scale;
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#include <common>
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#define LAMBERT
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
}`,s0=`#define LAMBERT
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
}`,r0=`#define MATCAP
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
}`,a0=`#define MATCAP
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
}`,o0=`#define NORMAL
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
}`,l0=`#define NORMAL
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
}`,c0=`#define PHONG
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
}`,h0=`#define PHONG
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
}`,u0=`#define STANDARD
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
}`,f0=`#define STANDARD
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
}`,d0=`#define TOON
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
}`,p0=`#define TOON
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
}`,m0=`uniform float size;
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
}`,g0=`uniform vec3 diffuse;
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
}`,_0=`#include <common>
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
}`,x0=`uniform vec3 color;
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
}`,y0=`uniform float rotation;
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
}`,v0=`uniform vec3 diffuse;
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
}`,_e={alphahash_fragment:Vd,alphahash_pars_fragment:Hd,alphamap_fragment:Wd,alphamap_pars_fragment:Xd,alphatest_fragment:qd,alphatest_pars_fragment:Yd,aomap_fragment:Zd,aomap_pars_fragment:Kd,batching_pars_vertex:Jd,batching_vertex:$d,begin_vertex:jd,beginnormal_vertex:Qd,bsdfs:tp,iridescence_fragment:ep,bumpmap_pars_fragment:np,clipping_planes_fragment:ip,clipping_planes_pars_fragment:sp,clipping_planes_pars_vertex:rp,clipping_planes_vertex:ap,color_fragment:op,color_pars_fragment:lp,color_pars_vertex:cp,color_vertex:hp,common:up,defaultnormal_vertex:fp,displacementmap_pars_vertex:dp,displacementmap_vertex:pp,emissivemap_fragment:mp,emissivemap_pars_fragment:gp,colorspace_fragment:_p,colorspace_pars_fragment:xp,envmap_fragment:yp,envmap_common_pars_fragment:vp,envmap_pars_fragment:Mp,envmap_pars_vertex:Sp,envmap_physical_pars_fragment:Dp,envmap_vertex:bp,fog_vertex:Tp,fog_pars_vertex:wp,fog_fragment:Ep,fog_pars_fragment:Ap,gradientmap_pars_fragment:Cp,lightmap_pars_fragment:Rp,lights_lambert_fragment:Pp,lights_lambert_pars_fragment:Ip,lights_pars_begin:Lp,lights_toon_fragment:Np,lights_toon_pars_fragment:Up,lights_phong_fragment:Fp,lights_phong_pars_fragment:Op,lights_physical_fragment:Bp,lights_physical_pars_fragment:kp,lights_fragment_begin:zp,lights_fragment_maps:Gp,lights_fragment_end:Vp,lightprobes_pars_fragment:Hp,logdepthbuf_fragment:Wp,logdepthbuf_pars_fragment:Xp,logdepthbuf_pars_vertex:qp,logdepthbuf_vertex:Yp,map_fragment:Zp,map_pars_fragment:Kp,map_particle_fragment:Jp,map_particle_pars_fragment:$p,metalnessmap_fragment:jp,metalnessmap_pars_fragment:Qp,morphinstance_vertex:tm,morphcolor_vertex:em,morphnormal_vertex:nm,morphtarget_pars_vertex:im,morphtarget_vertex:sm,normal_fragment_begin:rm,normal_fragment_maps:am,normal_pars_fragment:om,normal_pars_vertex:lm,normal_vertex:cm,normalmap_pars_fragment:hm,clearcoat_normal_fragment_begin:um,clearcoat_normal_fragment_maps:fm,clearcoat_pars_fragment:dm,iridescence_pars_fragment:pm,opaque_fragment:mm,packing:gm,premultiplied_alpha_fragment:_m,project_vertex:xm,dithering_fragment:ym,dithering_pars_fragment:vm,roughnessmap_fragment:Mm,roughnessmap_pars_fragment:Sm,shadowmap_pars_fragment:bm,shadowmap_pars_vertex:Tm,shadowmap_vertex:wm,shadowmask_pars_fragment:Em,skinbase_vertex:Am,skinning_pars_vertex:Cm,skinning_vertex:Rm,skinnormal_vertex:Pm,specularmap_fragment:Im,specularmap_pars_fragment:Lm,tonemapping_fragment:Dm,tonemapping_pars_fragment:Nm,transmission_fragment:Um,transmission_pars_fragment:Fm,uv_pars_fragment:Om,uv_pars_vertex:Bm,uv_vertex:km,worldpos_vertex:zm,background_vert:Gm,background_frag:Vm,backgroundCube_vert:Hm,backgroundCube_frag:Wm,cube_vert:Xm,cube_frag:qm,depth_vert:Ym,depth_frag:Zm,distance_vert:Km,distance_frag:Jm,equirect_vert:$m,equirect_frag:jm,linedashed_vert:Qm,linedashed_frag:t0,meshbasic_vert:e0,meshbasic_frag:n0,meshlambert_vert:i0,meshlambert_frag:s0,meshmatcap_vert:r0,meshmatcap_frag:a0,meshnormal_vert:o0,meshnormal_frag:l0,meshphong_vert:c0,meshphong_frag:h0,meshphysical_vert:u0,meshphysical_frag:f0,meshtoon_vert:d0,meshtoon_frag:p0,points_vert:m0,points_frag:g0,shadow_vert:_0,shadow_frag:x0,sprite_vert:y0,sprite_frag:v0},Pr=class extends An{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new er(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new he(5,5,5),r=new jn({name:"CubemapFromEquirect",uniforms:Qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Re,blending:Yi});r.uniforms.tEquirect.value=e;let a=new de(s,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=yn),new Rs(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Go=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Rs(1,10,null),this._boxMesh=new de(new he(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===mi||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=du(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Vo(i,t,e){return new Pr(i,{minFilter:Ji,generateMipmaps:t,type:Hn,colorSpace:Js,depthBuffer:e})}function Us(i,t,e){return new jn({name:i,uniforms:t,vertexShader:_e.cube_vert,fragmentShader:e,side:Re,blending:Yi,depthTest:!1,depthWrite:!1})}function fu(i){return Us(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function du(i){return Us(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var M0=256,pu=256,S0=512,_c=class{constructor(t){this._cubeMapGenerator=new Go(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Ar(6/r),16),M0),o=Math.min(2*a,pu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Vo(a,!1,!1),n.texture.minFilter=yn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=b0());let f=this._blurMaterial.uniforms;return f.envMap.value=u.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(u.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===mi||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Ar(s),pu),S0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Vo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function b0(){return Us("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var qt={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new Lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},ni={basic:{uniforms:mn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.fog]),vertexShader:_e.meshbasic_vert,fragmentShader:_e.meshbasic_frag},lambert:{uniforms:mn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Jt(0)},envMapIntensity:{value:1}}]),vertexShader:_e.meshlambert_vert,fragmentShader:_e.meshlambert_frag},phong:{uniforms:mn([qt.common,qt.specularmap,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,qt.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:_e.meshphong_vert,fragmentShader:_e.meshphong_frag},standard:{uniforms:mn([qt.common,qt.envmap,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.roughnessmap,qt.metalnessmap,qt.fog,qt.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag},toon:{uniforms:mn([qt.common,qt.aomap,qt.lightmap,qt.emissivemap,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.gradientmap,qt.fog,qt.lights,{emissive:{value:new Jt(0)}}]),vertexShader:_e.meshtoon_vert,fragmentShader:_e.meshtoon_frag},matcap:{uniforms:mn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,qt.fog,{matcap:{value:null}}]),vertexShader:_e.meshmatcap_vert,fragmentShader:_e.meshmatcap_frag},points:{uniforms:mn([qt.points,qt.fog]),vertexShader:_e.points_vert,fragmentShader:_e.points_frag},dashed:{uniforms:mn([qt.common,qt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:_e.linedashed_vert,fragmentShader:_e.linedashed_frag},depth:{uniforms:mn([qt.common,qt.displacementmap]),vertexShader:_e.depth_vert,fragmentShader:_e.depth_frag},normal:{uniforms:mn([qt.common,qt.bumpmap,qt.normalmap,qt.displacementmap,{opacity:{value:1}}]),vertexShader:_e.meshnormal_vert,fragmentShader:_e.meshnormal_frag},sprite:{uniforms:mn([qt.sprite,qt.fog]),vertexShader:_e.sprite_vert,fragmentShader:_e.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:_e.background_vert,fragmentShader:_e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:_e.backgroundCube_vert,fragmentShader:_e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:_e.cube_vert,fragmentShader:_e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:_e.equirect_vert,fragmentShader:_e.equirect_frag},distance:{uniforms:mn([qt.common,qt.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:_e.distance_vert,fragmentShader:_e.distance_frag},shadow:{uniforms:mn([qt.lights,qt.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:_e.shadow_vert,fragmentShader:_e.shadow_frag}};ni.physical={uniforms:mn([ni.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new fe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:_e.meshphysical_vert,fragmentShader:_e.meshphysical_frag};var ko={r:0,b:0,g:0},T0=new me,Nu=new fe;Nu.set(-1,0,0,0,1,0,0,0,1);function w0(i,t,e,n,s,r){let a=new Jt(0),o=s===!0?0:1,l,c,h=null,u=0,f=null,d=new WeakMap,p=null;function w(V){let I=V.isScene===!0?V.background:null;if(I&&I.isTexture){let y=I.mapping;(y===mi||y===Di||y===yr||y===vr)&&V.backgroundBlurriness>0&&I.isPMREMTexture===!1?I=m(V):I=t.get(I)}return I}function m(V){let I=V.background,y=d.get(V);y===void 0&&(y={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){y.texture.removeEventListener("dispose",y.onTextureDispose),y.texture=null,y.renderTarget.dispose(),y.renderTarget=null}},d.set(V,y));let R=V.backgroundBlurriness;if(y.texture!==I||y.version!==I.pmremVersion||y.blurriness!==R){let H=I.image;if(!(H&&(I.isCubeTexture===!0?H.length===6&&H.includes(void 0)===!1:H.height>0)))return null;p===null&&(p=new _c(i)),y.renderTarget=p.fromTexture(I,R,y.renderTarget),y.texture!==I&&(y.texture!==null&&y.texture.removeEventListener("dispose",y.onTextureDispose),I.addEventListener("dispose",y.onTextureDispose),y.texture=I),y.version=I.pmremVersion,y.blurriness=R}return y.renderTarget.texture}function g(V){let I=!1,y=w(V);y===null?N(a,o):y&&y.isColor&&(N(y,1),I=!0);let R=i.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||I)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function E(V,I){let y=w(I);y&&y.isCubeTexture?(c===void 0&&(c=new de(new he(1,1,1),new jn({name:"BackgroundCubeMaterial",uniforms:Qi(ni.backgroundCube.uniforms),vertexShader:ni.backgroundCube.vertexShader,fragmentShader:ni.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,H,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(T0.makeRotationFromEuler(I.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Nu),c.material.toneMapped=Me.getTransfer(y.colorSpace)!==Ce,(h!==y||u!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),c.layers.enableAll(),V.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new de(new Je(2,2),new jn({name:"BackgroundMaterial",uniforms:Qi(ni.background.uniforms),vertexShader:ni.background.vertexShader,fragmentShader:ni.background.fragmentShader,side:Li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=Me.getTransfer(y.colorSpace)!==Ce,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||u!==y.version||f!==i.toneMapping)&&(l.material.needsUpdate=!0,h=y,u=y.version,f=i.toneMapping),l.layers.enableAll(),V.unshift(l,l.geometry,l.material,0,0,null))}function N(V,I){V.getRGB(ko,uc(i)),e.buffers.color.setClear(ko.r,ko.g,ko.b,I,r)}function C(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),d=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(V,I=1){a.set(V),o=I,N(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(V){o=V,N(a,o)},render:g,addToRenderList:E,dispose:C}}function E0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(Y,et,W,Q,Z){let ot=!1,tt=u(Y,Q,W,et);r!==tt&&(r=tt,c(r.object)),ot=d(Y,Q,W,Z),ot&&p(Y,Q,W,Z),Z!==null&&t.update(Z,i.ELEMENT_ARRAY_BUFFER),(ot||a)&&(a=!1,C(Y,et,W,Q),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return i.createVertexArray()}function c(Y){return i.bindVertexArray(Y)}function h(Y){return i.deleteVertexArray(Y)}function u(Y,et,W,Q){let Z=Q.wireframe===!0,ot=n[et.id];ot===void 0&&(ot={},n[et.id]=ot);let tt=Y.isInstancedMesh===!0?Y.id:0,ut=ot[tt];ut===void 0&&(ut={},ot[tt]=ut);let st=ut[W.id];st===void 0&&(st={},ut[W.id]=st);let pt=st[Z];return pt===void 0&&(pt=f(l()),st[Z]=pt),pt}function f(Y){let et=[],W=[],Q=[];for(let Z=0;Z<e;Z++)et[Z]=0,W[Z]=0,Q[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:et,enabledAttributes:W,attributeDivisors:Q,object:Y,attributes:{},index:null}}function d(Y,et,W,Q){let Z=r.attributes,ot=et.attributes,tt=0,ut=W.getAttributes();for(let st in ut)if(ut[st].location>=0){let It=Z[st],Pt=ot[st];if(Pt===void 0&&(st==="instanceMatrix"&&Y.instanceMatrix&&(Pt=Y.instanceMatrix),st==="instanceColor"&&Y.instanceColor&&(Pt=Y.instanceColor)),It===void 0||It.attribute!==Pt||Pt&&It.data!==Pt.data)return!0;tt++}return r.attributesNum!==tt||r.index!==Q}function p(Y,et,W,Q){let Z={},ot=et.attributes,tt=0,ut=W.getAttributes();for(let st in ut)if(ut[st].location>=0){let It=ot[st];It===void 0&&(st==="instanceMatrix"&&Y.instanceMatrix&&(It=Y.instanceMatrix),st==="instanceColor"&&Y.instanceColor&&(It=Y.instanceColor));let Pt={};Pt.attribute=It,It&&It.data&&(Pt.data=It.data),Z[st]=Pt,tt++}r.attributes=Z,r.attributesNum=tt,r.index=Q}function w(){let Y=r.newAttributes;for(let et=0,W=Y.length;et<W;et++)Y[et]=0}function m(Y){g(Y,0)}function g(Y,et){let W=r.newAttributes,Q=r.enabledAttributes,Z=r.attributeDivisors;W[Y]=1,Q[Y]===0&&(i.enableVertexAttribArray(Y),Q[Y]=1),Z[Y]!==et&&(i.vertexAttribDivisor(Y,et),Z[Y]=et)}function E(){let Y=r.newAttributes,et=r.enabledAttributes;for(let W=0,Q=et.length;W<Q;W++)et[W]!==Y[W]&&(i.disableVertexAttribArray(W),et[W]=0)}function N(Y,et,W,Q,Z,ot,tt){tt===!0?i.vertexAttribIPointer(Y,et,W,Z,ot):i.vertexAttribPointer(Y,et,W,Q,Z,ot)}function C(Y,et,W,Q){w();let Z=Q.attributes,ot=W.getAttributes(),tt=et.defaultAttributeValues;for(let ut in ot){let st=ot[ut];if(st.location>=0){let pt=Z[ut];if(pt===void 0&&(ut==="instanceMatrix"&&Y.instanceMatrix&&(pt=Y.instanceMatrix),ut==="instanceColor"&&Y.instanceColor&&(pt=Y.instanceColor)),pt!==void 0){let It=pt.normalized,Pt=pt.itemSize,Bt=t.get(pt);if(Bt===void 0)continue;let dt=Bt.buffer,yt=Bt.type,At=Bt.bytesPerElement,Nt=yt===i.INT||yt===i.UNSIGNED_INT||pt.gpuType===to;if(pt.isInterleavedBufferAttribute){let wt=pt.data,Ut=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,$t=pt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let xt=0;xt<st.locationSize;xt++)g(st.location+xt,wt.meshPerAttribute);Y.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let xt=0;xt<st.locationSize;xt++)m(st.location+xt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let xt=0;xt<st.locationSize;xt++)N(st.location+xt,Pt/st.locationSize,yt,It,Ut*At,($t+Pt/st.locationSize*xt)*At,Nt)}else{if(pt.isInstancedBufferAttribute){for(let wt=0;wt<st.locationSize;wt++)g(st.location+wt,pt.meshPerAttribute);Y.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=pt.meshPerAttribute*pt.count)}else for(let wt=0;wt<st.locationSize;wt++)m(st.location+wt);i.bindBuffer(i.ARRAY_BUFFER,dt);for(let wt=0;wt<st.locationSize;wt++)N(st.location+wt,Pt/st.locationSize,yt,It,Pt*At,Pt/st.locationSize*wt*At,Nt)}}else if(tt!==void 0){let It=tt[ut];if(It!==void 0)switch(It.length){case 2:i.vertexAttrib2fv(st.location,It);break;case 3:i.vertexAttrib3fv(st.location,It);break;case 4:i.vertexAttrib4fv(st.location,It);break;default:i.vertexAttrib1fv(st.location,It)}}}}E()}function V(){H();for(let Y in n){let et=n[Y];for(let W in et){let Q=et[W];for(let Z in Q){let ot=Q[Z];for(let tt in ot)h(ot[tt].object),delete ot[tt];delete Q[Z]}}delete n[Y]}}function I(Y){if(n[Y.id]===void 0)return;let et=n[Y.id];for(let W in et){let Q=et[W];for(let Z in Q){let ot=Q[Z];for(let tt in ot)h(ot[tt].object),delete ot[tt];delete Q[Z]}}delete n[Y.id]}function y(Y){for(let et in n){let W=n[et];for(let Q in W){let Z=W[Q];if(Z[Y.id]===void 0)continue;let ot=Z[Y.id];for(let tt in ot)h(ot[tt].object),delete ot[tt];delete Z[Y.id]}}}function R(Y){for(let et in n){let W=n[et],Q=Y.isInstancedMesh===!0?Y.id:0,Z=W[Q];if(Z!==void 0){for(let ot in Z){let tt=Z[ot];for(let ut in tt)h(tt[ut].object),delete tt[ut];delete Z[ot]}delete W[Q],Object.keys(W).length===0&&delete n[et]}}}function H(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:H,resetDefaultState:P,dispose:V,releaseStatesOfGeometry:I,releaseStatesOfObject:R,releaseStatesOfProgram:y,initAttributes:w,enableAttribute:m,disableUnusedAttributes:E}}function A0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let f=0;for(let d=0;d<h;d++)f+=c[d];e.update(f,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function C0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==In&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let R=y===Hn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==bn&&y!==hn&&!R&&n.convert(y)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),g=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),N=i.getParameter(i.MAX_VARYING_VECTORS),C=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),V=i.getParameter(i.MAX_SAMPLES),I=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:u,maxTextures:d,maxVertexTextures:p,maxTextureSize:w,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:E,maxVaryings:N,maxFragmentUniforms:C,maxSamples:V,samples:I}}function R0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new xn,o=new fe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let p=u.clippingPlanes,w=u.clipIntersection,m=u.clipShadows,g=i.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let E=r?0:n,N=E*4,C=g.clippingState||null;l.value=C,C=h(p,f,N,d);for(let V=0;V!==N;++V)C[V]=e[V];g.clippingState=C,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,p){let w=u!==null?u.length:0,m=null;if(w!==0){if(m=l.value,p!==!0||m===null){let g=d+w*4,E=f.matrixWorldInverse;o.getNormalMatrix(E),(m===null||m.length<g)&&(m=new Float32Array(g));for(let N=0,C=d;N!==w;++N,C+=4)a.copy(u[N]).applyMatrix4(E,o),a.normal.toArray(m,C),m[C+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=w,t.numIntersection=0,m}}var mu=256,P0=3,I0=20,Uu=256,Fu=16,L0=3,D0=new K,N0=new Jt,Ho=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Go(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=D0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,d=l.autoClearDepth,p=l.autoClearStencil,w=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,w===null&&(t.background=l.getClearColor(N0));let m=new Rs(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=d,l.autoClearStencil=p,t.background=w,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(mu,Ar(t))}_fromTexture(t,e){t.mapping===mi||t.mapping===Di?this._setSize(t.image.length===0?mu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Vo(t,!1,!1),n=Math.log2(t)-P0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Vo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=U0(),this._integrationMaterial=F0());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Fu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-L0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Uu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=O0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function U0(){return Us("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Uu}u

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
	`)}function F0(){return Us("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Fu}},`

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
	`)}function O0(){return Us("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${I0}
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
	`)}function B0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(f,d=!1){return f==null?null:d?a(f):r(f)}function r(f){if(f&&f.isTexture){let d=f.mapping;if(d===yr||d===vr)if(t.has(f)){let p=t.get(f).texture;return o(p,f.mapping)}else{let p=f.image;if(p&&p.height>0){let w=new Pr(p.height);return w.fromEquirectangularTexture(i,f),t.set(f,w),f.addEventListener("dispose",c),o(w.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let d=f.mapping,p=d===yr||d===vr,w=d===mi||d===Di;if(p||w){let m=e.get(f),g=m!==void 0?m.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==g)return n===null&&(n=new Ho(i)),m=p?n.fromEquirectangular(f,m):n.fromCubemap(f,m),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),m.texture;if(m!==void 0)return m.texture;{let E=f.image;return p&&E&&E.height>0||w&&E&&l(E)?(n===null&&(n=new Ho(i)),m=p?n.fromEquirectangular(f):n.fromCubemap(f),m.texture.pmremVersion=f.pmremVersion,e.set(f,m),f.addEventListener("dispose",h),m.texture):null}}}return f}function o(f,d){return d===yr?f.mapping=mi:d===vr&&(f.mapping=Di),f}function l(f){let d=0,p=6;for(let w=0;w<p;w++)f[w]!==void 0&&d++;return d===p}function c(f){let d=f.target;d.removeEventListener("dispose",c);let p=t.get(d);p!==void 0&&(t.delete(d),p.dispose())}function h(f){let d=f.target;d.removeEventListener("dispose",h);let p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function k0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Kn("WebGLRenderer: "+n+" extension not supported."),s}}}function z0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let w=r.get(p);w&&(t.remove(w),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,w){return s[w.id]!==void 0||(w.addEventListener("dispose",o),s[w.id]=new WeakRef(w),a.register(w,w.id,w),e.memory.geometries++),w}function h(p){let w=p.attributes;for(let m in w)t.update(w[m],i.ARRAY_BUFFER)}function u(p){let w=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let E=w!==null?w.count:m.count-1,N=m.count>=65535?Es:ws,C=new N(Math.ceil(E/3)*6,1),V=C.array;if(w!==null){let y=w.array;g=w.version;for(let R=0,H=0;R<E;R+=3){let P=y[R+0],Y=y[R+1],et=y[R+2];V[H++]=P,V[H++]=Y,V[H++]=Y,V[H++]=et,V[H++]=et,V[H++]=P}}else{g=m.version;for(let y=0,R=0;y<E;y+=3){let H=y+0,P=y+1,Y=y+2;V[R++]=H,V[R++]=P,V[R++]=P,V[R++]=Y,V[R++]=Y,V[R++]=H}}C.version=g;let I=r.get(p);I&&t.remove(I),r.set(p,C)}function f(p){let w=r.get(p);if(w){let m=p.index;m!==null&&w.version<m.version&&u(p)}else u(p);return r.get(p)}function d(){for(let p in s){let w=s[p].deref();w!==void 0&&l(w)}}return{get:c,update:h,getWireframeAttribute:f,dispose:d}}function G0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,f){i.drawElements(n,f,r,u*a),e.update(f,n,1)}function c(u,f,d){d!==0&&(i.drawElementsInstanced(n,f,r,u*a,d),e.update(f,n,d))}function h(u,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,u,0,d);let w=0;for(let m=0;m<d;m++)w+=f[m];e.update(w,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function V0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:ce("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function H0(i,t,e){let n=new WeakMap,s=new De;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let H=function(){y.dispose(),n.delete(o),o.removeEventListener("dispose",H)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,w=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],E=o.morphAttributes.color||[],N=0;d===!0&&(N=1),p===!0&&(N=2),w===!0&&(N=3);let C=o.attributes.position.count*N,V=1;C>t.maxTextureSize&&(V=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let I=new Float32Array(C*V*4*u),y=new Qs(I,C,V,u);y.type=hn,y.needsUpdate=!0;let R=N*4;for(let P=0;P<u;P++){let Y=m[P],et=g[P],W=E[P],Q=C*V*4*P;for(let Z=0;Z<Y.count;Z++){let ot=Z*R;d===!0&&(s.fromBufferAttribute(Y,Z),I[Q+ot+0]=s.x,I[Q+ot+1]=s.y,I[Q+ot+2]=s.z,I[Q+ot+3]=0),p===!0&&(s.fromBufferAttribute(et,Z),I[Q+ot+4]=s.x,I[Q+ot+5]=s.y,I[Q+ot+6]=s.z,I[Q+ot+7]=0),w===!0&&(s.fromBufferAttribute(W,Z),I[Q+ot+8]=s.x,I[Q+ot+9]=s.y,I[Q+ot+10]=s.z,I[Q+ot+11]=W.itemSize===4?s.w:1)}}f={count:u,texture:y,size:new Lt(C,V)},n.set(o,f),o.addEventListener("dispose",H)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let w=0;w<c.length;w++)d+=c[w];let p=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function W0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,f=t.get(c,u);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var X0={[Vl]:"LINEAR_TONE_MAPPING",[Hl]:"REINHARD_TONE_MAPPING",[Wl]:"CINEON_TONE_MAPPING",[Xl]:"ACES_FILMIC_TONE_MAPPING",[Yl]:"AGX_TONE_MAPPING",[Zl]:"NEUTRAL_TONE_MAPPING",[ql]:"CUSTOM_TONE_MAPPING"};function q0(i,t,e,n,s,r){let a=new An(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Ze;h.setAttribute("position",new be([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new be([0,2,0,0,2,0],2));let u=new Ba({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new de(h,u),d=new gr(-1,1,1,-1,0,1),p=null,w=null,m=!1,g,E=null,N=[],C=!1,V=performance.now();this.setSize=function(I,y){a.setSize(I,y),o!==null&&o.setSize(I,y),l!==null&&l.setSize(I,y);for(let R=0;R<N.length;R++){let H=N[R];H.setSize&&H.setSize(I,y)}},this.setEffects=function(I){N=I,C=N.length>0&&N[0].isRenderPass===!0;let y=a.width,R=a.height;N.length>0&&o===null&&(o=new An(y,R,{type:Hn,depthBuffer:!1,stencilBuffer:!1}),l=new An(y,R,{type:Hn,depthBuffer:!1,stencilBuffer:!1}));let H=s===!0&&N.some(P=>P.needsDepthTexture===!0);H!==(a.depthTexture!==null)&&(H===!0&&c===null&&(c=new di(y,R),r===!0&&(c.format=ti,c.type=$i)),a.dispose(),a.depthTexture=H?c:null,a.resolveDepthBuffer=H,a.storeMultisampledDepthBuffer=H);for(let P=0;P<N.length;P++){let Y=N[P];Y.setSize&&Y.setSize(y,R),H&&Y.needsDepthTexture===!0&&Y.setDepthTexture&&Y.setDepthTexture(c)}},this.begin=function(I,y){if(m||I.toneMapping===Qn&&N.length===0)return!1;if(E=y,y!==null){let R=y.width,H=y.height;(a.width!==R||a.height!==H)&&this.setSize(R,H)}return C===!1&&I.setRenderTarget(a),g=I.toneMapping,I.toneMapping=Qn,!0},this.hasRenderPass=function(){return C},this.end=function(I){I.toneMapping=g,m=!0;let y=performance.now(),R=(y-V)/1e3;V=y;let H=a,P=o;for(let Y=0;Y<N.length;Y++){let et=N[Y];et.enabled!==!1&&(et.render(I,P,H,R),et.needsSwap!==!1&&(H=P,P=P===o?l:o))}if(p!==I.outputColorSpace||w!==I.toneMapping){p=I.outputColorSpace,w=I.toneMapping,u.defines={},Me.getTransfer(p)===Ce&&(u.defines.SRGB_TRANSFER="");let Y=X0[w];Y&&(u.defines[Y]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=H.texture,I.setRenderTarget(E),I.render(f,d),E=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Ou=new vn,Bu=new di(1,1),ku=new nr(1),zu=new Qs,Gu=new Aa,Vu=new er,gu=[],_u=[],xu=new Float32Array(16),yu=new Float32Array(9),vu=new Float32Array(4);function Fs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=gu[s];if(r===void 0&&(r=new Float32Array(s),gu[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function en(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function nn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Wo(i,t){let e=_u[t];e===void 0&&(e=new Int32Array(t),_u[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Z0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2fv(this.addr,t),nn(e,t)}}function K0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;i.uniform3fv(this.addr,t),nn(e,t)}}function J0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4fv(this.addr,t),nn(e,t)}}function $0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;vu.set(n),i.uniformMatrix2fv(this.addr,!1,vu),nn(e,n)}}function j0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;yu.set(n),i.uniformMatrix3fv(this.addr,!1,yu),nn(e,n)}}function Q0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(en(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,n))return;xu.set(n),i.uniformMatrix4fv(this.addr,!1,xu),nn(e,n)}}function tg(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function eg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2iv(this.addr,t),nn(e,t)}}function ng(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3iv(this.addr,t),nn(e,t)}}function ig(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4iv(this.addr,t),nn(e,t)}}function sg(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function rg(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;i.uniform2uiv(this.addr,t),nn(e,t)}}function ag(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;i.uniform3uiv(this.addr,t),nn(e,t)}}function og(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;i.uniform4uiv(this.addr,t),nn(e,t)}}function Xo(i){return i.version===0&&(i.compareFunction=rc,i.needsUpdate=!0),i}function lg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Xo(Bu):r=Ou,e.setTexture2D(t||r,s)}function cg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gu,s)}function hg(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Xo(ku):r=Vu,e.setTextureCube(t||r,s)}function ug(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||zu,s)}function fg(i){switch(i){case 5126:return Y0;case 35664:return Z0;case 35665:return K0;case 35666:return J0;case 35674:return $0;case 35675:return j0;case 35676:return Q0;case 5124:case 35670:return tg;case 35667:case 35671:return eg;case 35668:case 35672:return ng;case 35669:case 35673:return ig;case 5125:return sg;case 36294:return rg;case 36295:return ag;case 36296:return og;case 35678:case 36198:case 36298:case 36306:case 35682:return lg;case 35679:case 36299:case 36307:return cg;case 35680:case 36300:case 36308:case 36293:return hg;case 36289:case 36303:case 36311:case 36292:return ug}}function dg(i,t){i.uniform1fv(this.addr,t)}function pg(i,t){let e=Fs(t,this.size,2);i.uniform2fv(this.addr,e)}function mg(i,t){let e=Fs(t,this.size,3);i.uniform3fv(this.addr,e)}function gg(i,t){let e=Fs(t,this.size,4);i.uniform4fv(this.addr,e)}function _g(i,t){let e=Fs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function xg(i,t){let e=Fs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function yg(i,t){let e=Fs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function vg(i,t){i.uniform1iv(this.addr,t)}function Mg(i,t){i.uniform2iv(this.addr,t)}function Sg(i,t){i.uniform3iv(this.addr,t)}function bg(i,t){i.uniform4iv(this.addr,t)}function Tg(i,t){i.uniform1uiv(this.addr,t)}function wg(i,t){i.uniform2uiv(this.addr,t)}function Eg(i,t){i.uniform3uiv(this.addr,t)}function Ag(i,t){i.uniform4uiv(this.addr,t)}function Cg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=Xo(Bu):a=Ou;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Rg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gu,r[a])}function Pg(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Xo(ku):a=Vu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Ig(i,t,e){let n=this.cache,s=t.length,r=Wo(e,s);en(n,r)||(i.uniform1iv(this.addr,r),nn(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zu,r[a])}function Lg(i){switch(i){case 5126:return dg;case 35664:return pg;case 35665:return mg;case 35666:return gg;case 35674:return _g;case 35675:return xg;case 35676:return yg;case 5124:case 35670:return vg;case 35667:case 35671:return Mg;case 35668:case 35672:return Sg;case 35669:case 35673:return bg;case 5125:return Tg;case 36294:return wg;case 36295:return Eg;case 36296:return Ag;case 35678:case 36198:case 36298:case 36306:case 35682:return Cg;case 35679:case 36299:case 36307:return Rg;case 35680:case 36300:case 36308:case 36293:return Pg;case 36289:case 36303:case 36311:case 36292:return Ig}}var xc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fg(e.type)}},yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lg(e.type)}},vc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},mc=/(\w+)(\])?(\[|\.)?/g;function Mu(i,t){i.seq.push(t),i.map[t.id]=t}function Dg(i,t,e){let n=i.name,s=n.length;for(mc.lastIndex=0;;){let r=mc.exec(n),a=mc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Mu(e,c===void 0?new xc(o,i,t):new yc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new vc(o),Mu(e,u)),e=u}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Dg(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Su(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Ng=37297,Ug=0;function Fg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var bu=new fe;function Og(i){Me._getMatrix(bu,Me.workingColorSpace,i);let t=`mat3( ${bu.elements.map(e=>e.toFixed(4))} )`;switch(Me.getTransfer(i)){case $s:return[t,"LinearTransferOETF"];case Ce:return[t,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Tu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Fg(i.getShaderSource(t),o)}else return r}function Bg(i,t){let e=Og(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kg={[Vl]:"Linear",[Hl]:"Reinhard",[Wl]:"Cineon",[Xl]:"ACESFilmic",[Yl]:"AgX",[Zl]:"Neutral",[ql]:"Custom"};function zg(i,t){let e=kg[t];return e===void 0?(oe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var zo=new K;function Gg(){Me.getLuminanceCoefficients(zo);let i=zo.x.toFixed(4),t=zo.y.toFixed(4),e=zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Vg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rr).join(`
`)}function Hg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Wg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rr(i){return i!==""}function wu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Eu(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Xg=/^[ \t]*#include +<([\w\d./]+)>/gm;function Mc(i){return i.replace(Xg,qg)}function qg(i,t){let e=_e[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Mc(e)}var Yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Au(i){return i.replace(Yg,Zg)}function Zg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Cu(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Kg={[xr]:"SHADOWMAP_TYPE_PCF",[Is]:"SHADOWMAP_TYPE_VSM"};function Jg(i){return Kg[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var $g={[Di]:"ENVMAP_MODE_REFRACTION"};function jg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":$g[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Qg={[Gl]:"ENVMAP_BLENDING_MULTIPLY",[zh]:"ENVMAP_BLENDING_MIX",[Gh]:"ENVMAP_BLENDING_ADD"};function t_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Qg[i.combine]||"ENVMAP_BLENDING_NONE"}function e_(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Jg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=jg(e),u=t_(e),f=Vg(e),d=Hg(r),p=s.createProgram(),w,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(w=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rr).join(`
`),w.length>0&&(w+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rr).join(`
`),m.length>0&&(m+=`
`)):(w=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rr).join(`
`),m=[Cu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Qn?"#define TONE_MAPPING":"",e.toneMapping!==Qn?_e.tonemapping_pars_fragment:"",e.toneMapping!==Qn?zg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",_e.colorspace_pars_fragment,Bg("linearToOutputTexel",e.outputColorSpace),Gg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rr).join(`
`)),a=Mc(a),a=wu(a,e),a=Eu(a,e),o=Mc(o),o=wu(o,e),o=Eu(o,e),a=Au(a),o=Au(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,w=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+w,m=["#define varying in",e.glslVersion===ac?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ac?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let E=g+w+a,N=g+m+o,C=Su(s,s.VERTEX_SHADER,E),V=Su(s,s.FRAGMENT_SHADER,N);s.attachShader(p,C),s.attachShader(p,V),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function I(P){if(i.debug.checkShaderErrors){let Y=s.getProgramInfoLog(p)||"",et=s.getShaderInfoLog(C)||"",W=s.getShaderInfoLog(V)||"",Q=Y.trim(),Z=et.trim(),ot=W.trim(),tt=!0,ut=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,C,V);else{let st=Tu(s,C,"vertex"),pt=Tu(s,V,"fragment");ce("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+Q+`
`+st+`
`+pt)}else Q!==""?oe("WebGLProgram: Program Info Log:",Q):(Z===""||ot==="")&&(ut=!1);ut&&(P.diagnostics={runnable:tt,programLog:Q,vertexShader:{log:Z,prefix:w},fragmentShader:{log:ot,prefix:m}})}s.deleteShader(C),s.deleteShader(V),y=new Ns(s,p),R=Wg(s,p)}let y;this.getUniforms=function(){return y===void 0&&I(this),y};let R;this.getAttributes=function(){return R===void 0&&I(this),R};let H=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return H===!1&&(H=s.getProgramParameter(p,Ng)),H},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ug++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=C,this.fragmentShader=V,this}var n_=0,Sc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bc(t),e.set(t,n)),n}},bc=class{constructor(t){this.id=n_++,this.code=t,this.usedTimes=0}};function i_(i){return i===Ni||i===wr||i===Er}function s_(i,t,e,n,s,r){let a=new Ss,o=new Sc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function p(y,R,H,P,Y,et){let W=P.fog,Q=Y.geometry,Z=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?P.environment:null,ot=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,tt=t.get(y.envMap||Z,ot),ut=f[y.type],st=n.precision;y.precision!==null&&(st=n.getMaxPrecision(y.precision),st!==y.precision&&oe("WebGLProgram.getParameters:",y.precision,"not supported, using",st,"instead."));let pt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,It=pt!==void 0?pt.length:0,Pt=0;Q.morphAttributes.position!==void 0&&(Pt=1),Q.morphAttributes.normal!==void 0&&(Pt=2),Q.morphAttributes.color!==void 0&&(Pt=3);let Bt,dt,yt,At;if(ut){let z=ni[ut];Bt=z.vertexShader,dt=z.fragmentShader}else{Bt=y.vertexShader,dt=y.fragmentShader;let z=o.getVertexShaderStage(y),rt=o.getFragmentShaderStage(y);o.update(y,z,rt),yt=z.id,At=rt.id}let Nt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Ut=Y.isInstancedMesh===!0,$t=Y.isBatchedMesh===!0,xt=!!y.map,kt=!!y.matcap,ie=!!tt,ht=ie&&tt.isPMREMTexture===!0,Mt=!!y.aoMap,bt=!!y.lightMap,Ct=!!y.bumpMap&&y.wireframe===!1,Tt=!!y.normalMap,Ft=!!y.displacementMap,Dt=!!y.emissiveMap,te=!!y.metalnessMap,Xt=!!y.roughnessMap,zt=y.anisotropy>0,q=y.clearcoat>0,ae=y.diffuseRoughness>0,Ht=y.dispersion>0,ne=y.retroreflectivity>0,Rt=y.iridescence>0,le=y.sheen>0,Yt=y.transmission>0,Wt=zt&&!!y.anisotropyMap,F=q&&!!y.clearcoatMap,v=q&&!!y.clearcoatNormalMap,J=q&&!!y.clearcoatRoughnessMap,lt=ae&&!!y.diffuseRoughnessMap,_=Rt&&!!y.iridescenceMap,D=Rt&&!!y.iridescenceThicknessMap,U=le&&!!y.sheenColorMap,S=le&&!!y.sheenRoughnessMap,b=!!y.specularMap,L=!!y.specularColorMap,T=!!y.specularIntensityMap,x=Yt&&!!y.transmissionMap,M=Yt&&!!y.thicknessMap,k=!!y.gradientMap,O=!!y.alphaMap,$=y.alphaTest>0,ct=!!y.alphaHash,St=!!y.extensions,G=Qn;y.toneMapped&&(Nt===null||Nt.isXRRenderTarget===!0)&&(G=i.toneMapping);let X=ht?tt.isCompressedCubeTexture?tt.image[0].mipmaps:tt.mipmaps:null,nt={shaderID:ut,shaderType:y.type,shaderName:y.name,vertexShader:Bt,fragmentShader:dt,defines:y.defines,customVertexShaderID:yt,customFragmentShaderID:At,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:st,batching:$t,batchingColor:$t&&Y._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&Y.instanceColor!==null,instancingMorph:Ut&&Y.morphTexture!==null,outputColorSpace:Nt===null?i.outputColorSpace:Nt.isXRRenderTarget===!0?Nt.texture.colorSpace:Me.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:xt,matcap:kt,envMap:ie,envMapMode:ie&&tt.mapping,envMapPMREM:ht,envMapMaxLod:ht?X.length-1:null,envMapSize:ht?X[0].width:null,aoMap:Mt,lightMap:bt,bumpMap:Ct,normalMap:Tt,displacementMap:Ft,emissiveMap:Dt,normalMapObjectSpace:Tt&&y.normalMapType===Wh,normalMapTangentSpace:Tt&&y.normalMapType===Oo,packedNormalMap:Tt&&y.normalMapType===Oo&&i_(y.normalMap.format),metalnessMap:te,roughnessMap:Xt,anisotropy:zt,anisotropyMap:Wt,clearcoat:q,clearcoatMap:F,clearcoatNormalMap:v,clearcoatRoughnessMap:J,diffuseRoughness:ae,diffuseRoughnessMap:lt,dispersion:Ht,retroreflection:ne,iridescence:Rt,iridescenceMap:_,iridescenceThicknessMap:D,sheen:le,sheenColorMap:U,sheenRoughnessMap:S,specularMap:b,specularColorMap:L,specularIntensityMap:T,transmission:Yt,transmissionMap:x,thicknessMap:M,gradientMap:k,opaque:y.transparent===!1&&y.blending===Ls&&y.alphaToCoverage===!1,alphaMap:O,alphaTest:$,alphaHash:ct,combine:y.combine,mapUv:xt&&d(y.map.channel),aoMapUv:Mt&&d(y.aoMap.channel),lightMapUv:bt&&d(y.lightMap.channel),bumpMapUv:Ct&&d(y.bumpMap.channel),normalMapUv:Tt&&d(y.normalMap.channel),displacementMapUv:Ft&&d(y.displacementMap.channel),emissiveMapUv:Dt&&d(y.emissiveMap.channel),metalnessMapUv:te&&d(y.metalnessMap.channel),roughnessMapUv:Xt&&d(y.roughnessMap.channel),anisotropyMapUv:Wt&&d(y.anisotropyMap.channel),clearcoatMapUv:F&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:v&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:lt&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:_&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:D&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:U&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:S&&d(y.sheenRoughnessMap.channel),specularMapUv:b&&d(y.specularMap.channel),specularColorMapUv:L&&d(y.specularColorMap.channel),specularIntensityMapUv:T&&d(y.specularIntensityMap.channel),transmissionMapUv:x&&d(y.transmissionMap.channel),thicknessMapUv:M&&d(y.thicknessMap.channel),alphaMapUv:O&&d(y.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Tt||zt),vertexNormals:!!Q.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!Q.attributes.uv&&(xt||O),fog:!!W,useFog:y.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||Q.attributes.normal===void 0&&Tt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:Q.attributes.position!==void 0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:Pt,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbeGrids:et.filter(z=>z.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:G,decodeVideoTexture:xt&&y.map.isVideoTexture===!0&&Me.getTransfer(y.map.colorSpace)===Ce,decodeVideoTextureEmissive:Dt&&y.emissiveMap.isVideoTexture===!0&&Me.getTransfer(y.emissiveMap.colorSpace)===Ce,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Xe,flipSided:y.side===Re,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:St&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(St&&y.extensions.multiDraw===!0||$t)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return nt.vertexUv1s=l.has(1),nt.vertexUv2s=l.has(2),nt.vertexUv3s=l.has(3),l.clear(),nt}function w(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let H in y.defines)R.push(H),R.push(y.defines[H]);return y.isRawShaderMaterial===!1&&(m(R,y),g(R,y)),R.push(y.customProgramCacheKey),R.join()}function m(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapPMREM),y.push(R.envMapMaxLod),y.push(R.envMapSize),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.diffuseRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.numSunLights),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numSunLightShadows),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbeGrids),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function g(y,R){a.disableAll(),R.instancing&&a.enable(0),R.instancingColor&&a.enable(1),R.instancingMorph&&a.enable(2),R.matcap&&a.enable(3),R.envMap&&a.enable(4),R.normalMapObjectSpace&&a.enable(5),R.normalMapTangentSpace&&a.enable(6),R.clearcoat&&a.enable(7),R.iridescence&&a.enable(8),R.alphaTest&&a.enable(9),R.vertexColors&&a.enable(10),R.vertexAlphas&&a.enable(11),R.vertexUv1s&&a.enable(12),R.vertexUv2s&&a.enable(13),R.vertexUv3s&&a.enable(14),R.vertexTangents&&a.enable(15),R.anisotropy&&a.enable(16),R.alphaHash&&a.enable(17),R.batching&&a.enable(18),R.dispersion&&a.enable(19),R.retroreflection&&a.enable(24),R.diffuseRoughness&&a.enable(25),R.batchingColor&&a.enable(20),R.gradientMap&&a.enable(21),R.packedNormalMap&&a.enable(22),R.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),R.fog&&a.enable(0),R.useFog&&a.enable(1),R.flatShading&&a.enable(2),R.logarithmicDepthBuffer&&a.enable(3),R.reversedDepthBuffer&&a.enable(4),R.skinning&&a.enable(5),R.morphTargets&&a.enable(6),R.morphNormals&&a.enable(7),R.morphColors&&a.enable(8),R.premultipliedAlpha&&a.enable(9),R.shadowMapEnabled&&a.enable(10),R.doubleSided&&a.enable(11),R.flipSided&&a.enable(12),R.useDepthPacking&&a.enable(13),R.dithering&&a.enable(14),R.transmission&&a.enable(15),R.sheen&&a.enable(16),R.opaque&&a.enable(17),R.pointsUvs&&a.enable(18),R.decodeVideoTexture&&a.enable(19),R.decodeVideoTextureEmissive&&a.enable(20),R.alphaToCoverage&&a.enable(21),R.numLightProbeGrids>0&&a.enable(22),R.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function E(y){let R=f[y.type],H;if(R){let P=ni[R];H=cu.clone(P.uniforms)}else H=y.uniforms;return H}function N(y,R){let H=h.get(R);return H!==void 0?++H.usedTimes:(H=new e_(i,R,y,s),c.push(H),h.set(R,H)),H}function C(y){if(--y.usedTimes===0){let R=c.indexOf(y);c[R]=c[c.length-1],c.pop(),h.delete(y.cacheKey),y.destroy()}}function V(y){o.remove(y)}function I(){o.dispose()}return{getParameters:p,getProgramCacheKey:w,getUniforms:E,acquireProgram:N,releaseProgram:C,releaseShaderCache:V,programs:c,dispose:I}}function r_(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function a_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ru(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pu(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(f){let d=0;return f.isInstancedMesh&&(d+=2),f.isSkinnedMesh&&(d+=1),d}function o(f,d,p,w,m,g){let E=i[t];return E===void 0?(E={id:f.id,object:f,geometry:d,material:p,materialVariant:a(f),groupOrder:w,renderOrder:f.renderOrder,z:m,group:g},i[t]=E):(E.id=f.id,E.object=f,E.geometry=d,E.material=p,E.materialVariant=a(f),E.groupOrder=w,E.renderOrder=f.renderOrder,E.z=m,E.group=g),t++,E}function l(f,d,p,w,m,g,E){E.reversedDepth===!0&&(m=-m);let N=o(f,d,p,w,m,g);p.transmission>0?n.push(N):p.transparent===!0?s.push(N):e.push(N)}function c(f,d,p,w,m,g){let E=o(f,d,p,w,m,g);p.transmission>0?n.unshift(E):p.transparent===!0?s.unshift(E):e.unshift(E)}function h(f,d){e.length>1&&e.sort(f||a_),n.length>1&&n.sort(d||Ru),s.length>1&&s.sort(d||Ru)}function u(){for(let f=t,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function o_(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Pu,i.set(n,[a])):s>=r.length?(a=new Pu,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function l_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new K,color:new Jt};break;case"SpotLight":e={position:new K,direction:new K,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new K,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new K,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new K,halfWidth:new K,halfHeight:new K};break}return i[t.id]=e,e}}}function c_(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Lt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var h_=0;function u_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function f_(i){let t=new l_,e=c_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new K,r=new me,a=new me;function o(c){let h=0,u=0,f=0,d=0,p=0,w=0,m=0,g=0,E=0,N=0,C=0,V=0,I=0,y=0,R=0,H=0;c.sort(u_);for(let Y=0,et=c.length;Y<et;Y++){let W=c[Y],Q=W.color,Z=W.intensity,ot=W.distance,tt=null;if(W.shadow&&W.shadow.map&&(W.shadow.map.texture.format===Ni?tt=W.shadow.map.texture:tt=W.shadow.map.depthTexture||W.shadow.map.texture),W.isAmbientLight)h+=Q.r*Z,u+=Q.g*Z,f+=Q.b*Z;else if(W.isSunLight){let ut=t.get(W);if(ut.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let st=W.shadow,pt=e.get(W);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize.copy(st.mapSize).multiply(st.getFrameExtents()),n.sunShadow[p]=pt,n.sunShadowMap[p]=tt;let It=st.getViewportCount();for(let Pt=0;Pt<It;Pt++)n.sunShadowMatrix[w+Pt]=st.getMatrix(Pt),n.sunShadowCascade[w+Pt]=st._cascadeData[Pt];w+=It,p++}n.sun[d]=ut,d++}else if(W.isDirectionalLight){let ut=t.get(W);if(ut.color.copy(W.color).multiplyScalar(W.intensity),W.castShadow){let st=W.shadow,pt=e.get(W);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,n.directionalShadow[m]=pt,n.directionalShadowMap[m]=tt,n.directionalShadowMatrix[m]=W.shadow.matrix,V++}n.directional[m]=ut,m++}else if(W.isSpotLight){let ut=t.get(W);ut.position.setFromMatrixPosition(W.matrixWorld),ut.color.copy(Q).multiplyScalar(Z),ut.distance=ot,ut.coneCos=Math.cos(W.angle),ut.penumbraCos=Math.cos(W.angle*(1-W.penumbra)),ut.decay=W.decay,n.spot[E]=ut;let st=W.shadow;if(W.map&&(n.spotLightMap[R]=W.map,R++,st.updateMatrices(W),W.castShadow&&H++),n.spotLightMatrix[E]=st.matrix,W.castShadow){let pt=e.get(W);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,n.spotShadow[E]=pt,n.spotShadowMap[E]=tt,y++}E++}else if(W.isRectAreaLight){let ut=t.get(W);ut.color.copy(Q).multiplyScalar(Z),ut.halfWidth.set(W.width*.5,0,0),ut.halfHeight.set(0,W.height*.5,0),n.rectArea[N]=ut,N++}else if(W.isPointLight){let ut=t.get(W);if(ut.color.copy(W.color).multiplyScalar(W.intensity),ut.distance=W.distance,ut.decay=W.decay,W.castShadow){let st=W.shadow,pt=e.get(W);pt.shadowIntensity=st.intensity,pt.shadowBias=st.bias,pt.shadowNormalBias=st.normalBias,pt.shadowRadius=st.radius,pt.shadowMapSize=st.mapSize,pt.shadowCameraNear=st.camera.near,pt.shadowCameraFar=st.camera.far,n.pointShadow[g]=pt,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=W.shadow.matrix,I++}n.point[g]=ut,g++}else if(W.isHemisphereLight){let ut=t.get(W);ut.skyColor.copy(W.color).multiplyScalar(Z),ut.groundColor.copy(W.groundColor).multiplyScalar(Z),n.hemi[C]=ut,C++}}N>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=qt.LTC_FLOAT_1,n.rectAreaLTC2=qt.LTC_FLOAT_2):(n.rectAreaLTC1=qt.LTC_HALF_1,n.rectAreaLTC2=qt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let P=n.hash;(P.sunLength!==d||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==E||P.rectAreaLength!==N||P.hemiLength!==C||P.numSunShadows!==p||P.numDirectionalShadows!==V||P.numPointShadows!==I||P.numSpotShadows!==y||P.numSpotMaps!==R)&&(n.sun.length=d,n.directional.length=m,n.spot.length=E,n.rectArea.length=N,n.point.length=g,n.hemi.length=C,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=w,n.sunShadowCascade.length=w,n.directionalShadow.length=V,n.directionalShadowMap.length=V,n.directionalShadowMatrix.length=V,n.pointShadow.length=I,n.pointShadowMap.length=I,n.pointShadowMatrix.length=I,n.spotShadow.length=y,n.spotShadowMap.length=y,n.spotLightMatrix.length=y+R-H,n.spotLightMap.length=R,n.numSpotLightShadowsWithMaps=H,P.sunLength=d,P.directionalLength=m,P.pointLength=g,P.spotLength=E,P.rectAreaLength=N,P.hemiLength=C,P.numSunShadows=p,P.numDirectionalShadows=V,P.numPointShadows=I,P.numSpotShadows=y,P.numSpotMaps=R,n.version=h_++)}function l(c,h){let u=0,f=0,d=0,p=0,w=0,m=0,g=h.matrixWorldInverse;for(let E=0,N=c.length;E<N;E++){let C=c[E];if(C.isSunLight){let V=n.sun[u];V.direction.setFromMatrixPosition(C.matrixWorld),V.direction.transformDirection(g),u++}else if(C.isDirectionalLight){let V=n.directional[f];V.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),V.direction.sub(s),V.direction.transformDirection(g),f++}else if(C.isSpotLight){let V=n.spot[p];V.position.setFromMatrixPosition(C.matrixWorld),V.position.applyMatrix4(g),V.direction.setFromMatrixPosition(C.matrixWorld),s.setFromMatrixPosition(C.target.matrixWorld),V.direction.sub(s),V.direction.transformDirection(g),p++}else if(C.isRectAreaLight){let V=n.rectArea[w];V.position.setFromMatrixPosition(C.matrixWorld),V.position.applyMatrix4(g),a.identity(),r.copy(C.matrixWorld),r.premultiply(g),a.extractRotation(r),V.halfWidth.set(C.width*.5,0,0),V.halfHeight.set(0,C.height*.5,0),V.halfWidth.applyMatrix4(a),V.halfHeight.applyMatrix4(a),w++}else if(C.isPointLight){let V=n.point[d];V.position.setFromMatrixPosition(C.matrixWorld),V.position.applyMatrix4(g),d++}else if(C.isHemisphereLight){let V=n.hemi[m];V.direction.setFromMatrixPosition(C.matrixWorld),V.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:n}}function Iu(i){let t=new f_(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,f)=>u.priority-f.priority||u.id-f.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function d_(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Iu(i),t.set(s,[o])):r>=a.length?(o=new Iu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var p_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,m_=`uniform sampler2D shadow_pass;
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
}`,g_=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],__=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],Lu=new me,Cr=new K,gc=new K;function x_(i,t,e){let n=new bi,s=new Lt,r=new Lt,a=new De,o=new ka,l=new za,c={},h=e.maxTextureSize,u={[Li]:Re,[Re]:Li,[Xe]:Xe},f=new jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Lt},radius:{value:4}},vertexShader:p_,fragmentShader:m_}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let p=new Ze;p.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let w=new de(p,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=xr;let g=this.type;this.render=function(I,y,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;this.type===Mh&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=xr);let H=i.getRenderTarget(),P=i.getActiveCubeFace(),Y=i.getActiveMipmapLevel(),et=i.state;et.setBlending(Yi),et.buffers.depth.getReversed()===!0?et.buffers.color.setClear(0,0,0,0):et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let W=g!==this.type;W&&y.traverse(function(Q){Q.material&&(Array.isArray(Q.material)?Q.material.forEach(Z=>Z.needsUpdate=!0):Q.material.needsUpdate=!0)});for(let Q=0,Z=I.length;Q<Z;Q++){let ot=I[Q],tt=ot.shadow;if(tt===void 0){oe("WebGLShadowMap:",ot,"has no shadow.");continue}if(tt.autoUpdate===!1&&tt.needsUpdate===!1)continue;s.copy(tt.mapSize);let ut=tt.getFrameExtents();s.multiply(ut),r.copy(tt.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ut.x),s.x=r.x*ut.x,tt.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ut.y),s.y=r.y*ut.y,tt.mapSize.y=r.y));let st=i.state.buffers.depth.getReversed();if(tt.camera._reversedDepth=st,tt.map===null||W===!0){if(tt.map!==null&&(tt.map.depthTexture!==null&&(tt.map.depthTexture.dispose(),tt.map.depthTexture=null),tt.map.dispose()),this.type===Is){if(ot.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}tt.map=new An(s.x,s.y,{format:Ni,type:Hn,minFilter:yn,magFilter:yn,generateMipmaps:!1}),tt.map.texture.name=ot.name+".shadowMap",tt.map.depthTexture=new di(s.x,s.y,hn),tt.map.depthTexture.name=ot.name+".shadowMapDepth",tt.map.depthTexture.format=$n,tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=He,tt.map.depthTexture.magFilter=He}else ot.isPointLight?(tt.map=new Pr(s.x),tt.map.depthTexture=new nr(s.x,Vn)):(tt.map=new An(s.x,s.y),tt.map.depthTexture=new di(s.x,s.y,Vn)),tt.map.depthTexture.name=ot.name+".shadowMap",tt.map.depthTexture.format=$n,this.type===xr?(tt.map.depthTexture.compareFunction=st?sc:ic,tt.map.depthTexture.minFilter=yn,tt.map.depthTexture.magFilter=yn):(tt.map.depthTexture.compareFunction=null,tt.map.depthTexture.minFilter=He,tt.map.depthTexture.magFilter=He);tt.camera.updateProjectionMatrix()}tt.map.isWebGLCubeRenderTarget!==!0&&(tt.map.width!==s.x||tt.map.height!==s.y)&&tt.map.setSize(s.x,s.y);let pt=tt.map.isWebGLCubeRenderTarget?6:tt.getViewportCount();ot.isPointLight!==!0&&tt.updateMatrices(ot,R);let It=(tt.camera.layers.mask&4294967294)!==0?tt.camera.layers:R.layers;for(let Pt=0;Pt<pt;Pt++){let Bt=tt.getCamera(Pt);if(ot.isPointLight){let dt=tt.camera,yt=tt.matrix,At=ot.distance||dt.far;At!==dt.far&&(dt.far=At,dt.updateProjectionMatrix()),Cr.setFromMatrixPosition(ot.matrixWorld),dt.position.copy(Cr),gc.copy(dt.position),gc.add(g_[Pt]),dt.up.copy(__[Pt]),dt.lookAt(gc),dt.updateMatrixWorld(),yt.makeTranslation(-Cr.x,-Cr.y,-Cr.z),Lu.multiplyMatrices(dt.projectionMatrix,dt.matrixWorldInverse),tt._frustum.setFromProjectionMatrix(Lu,dt.coordinateSystem,dt.reversedDepth)}if(tt.map.isWebGLCubeRenderTarget)i.setRenderTarget(tt.map,Pt),i.clear();else{Pt===0&&(i.setRenderTarget(tt.map),i.clear());let dt=tt.getViewport(Pt);a.set(r.x*dt.x,r.y*dt.y,r.x*dt.z,r.y*dt.w),et.viewport(a)}n=tt.getFrustum(Pt),C(y,R,Bt,ot,It,this.type)}tt.isPointLightShadow!==!0&&this.type===Is&&E(tt,R),tt.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(H,P,Y)};function E(I,y){let R=t.update(w);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null?I.mapPass=new An(s.x,s.y,{format:Ni,type:Hn}):(I.mapPass.width!==I.map.width||I.mapPass.height!==I.map.height)&&I.mapPass.setSize(I.map.width,I.map.height),f.uniforms.shadow_pass.value=I.map.depthTexture,f.uniforms.resolution.value.set(I.map.width,I.map.height),f.uniforms.radius.value=I.radius,i.setRenderTarget(I.mapPass),i.clear(),i.renderBufferDirect(y,null,R,f,w,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value.set(I.map.width,I.map.height),d.uniforms.radius.value=I.radius,i.setRenderTarget(I.map),i.clear(),i.renderBufferDirect(y,null,R,d,w,null)}function N(I,y,R,H){let P=null,Y=R.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(Y!==void 0)P=Y;else if(P=R.isPointLight===!0?l:o,i.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let et=P.uuid,W=y.uuid,Q=c[et];Q===void 0&&(Q={},c[et]=Q);let Z=Q[W];Z===void 0&&(Z=P.clone(),Q[W]=Z,y.addEventListener("dispose",V)),P=Z}if(P.visible=y.visible,P.wireframe=y.wireframe,H===Is?P.side=y.shadowSide!==null?y.shadowSide:y.side:P.side=y.shadowSide!==null?y.shadowSide:u[y.side],P.alphaMap=y.alphaMap,P.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,P.map=y.map,P.clipShadows=y.clipShadows,P.clippingPlanes=y.clippingPlanes,P.clipIntersection=y.clipIntersection,P.displacementMap=y.displacementMap,P.displacementScale=y.displacementScale,P.displacementBias=y.displacementBias,P.wireframeLinewidth=y.wireframeLinewidth,P.linewidth=y.linewidth,R.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let et=i.properties.get(P);et.light=R}return P}function C(I,y,R,H,P,Y){if(I.visible===!1)return;if(I.layers.test(P)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&Y===Is)&&(!I.frustumCulled||I.intersectsFrustum(n))){I.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,I.matrixWorld);let Q=t.update(I),Z=I.material;if(Array.isArray(Z)){let ot=Q.groups;for(let tt=0,ut=ot.length;tt<ut;tt++){let st=ot[tt],pt=Z[st.materialIndex];if(pt&&pt.visible){let It=N(I,pt,H,Y);I.onBeforeShadow(i,I,y,R,Q,It,st),i.renderBufferDirect(R,null,Q,It,I,st),I.onAfterShadow(i,I,y,R,Q,It,st)}}}else if(Z.visible){let ot=N(I,Z,H,Y);I.onBeforeShadow(i,I,y,R,Q,ot,null),i.renderBufferDirect(R,null,Q,ot,I,null),I.onAfterShadow(i,I,y,R,Q,ot,null)}}let W=I.children;for(let Q=0,Z=W.length;Q<Z;Q++)C(W[Q],y,R,H,P,Y)}function V(I){I.target.removeEventListener("dispose",V);for(let R in c){let H=c[R],P=I.target.uuid;P in H&&(H[P].dispose(),delete H[P])}}}function y_(i,t){function e(){let x=!1,M=new De,k=null,O=new De(0,0,0,0);return{setMask:function($){k!==$&&!x&&(i.colorMask($,$,$,$),k=$)},setLocked:function($){x=$},setClear:function($,ct,St,G,X){X===!0&&($*=G,ct*=G,St*=G),M.set($,ct,St,G),O.equals(M)===!1&&(i.clearColor($,ct,St,G),O.copy(M))},reset:function(){x=!1,k=null,O.set(-1,0,0,0)}}}function n(){let x=!1,M=!1,k=null,O=null,$=null;return{setReversed:function(ct){if(M!==ct){let St=t.get("EXT_clip_control");ct?St.clipControlEXT(St.LOWER_LEFT_EXT,St.ZERO_TO_ONE_EXT):St.clipControlEXT(St.LOWER_LEFT_EXT,St.NEGATIVE_ONE_TO_ONE_EXT),M=ct;let G=$;$=null,this.setClear(G)}},getReversed:function(){return M},setTest:function(ct){ct?wt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(ct){k!==ct&&!x&&(i.depthMask(ct),k=ct)},setFunc:function(ct){if(M&&(ct=eu[ct]),O!==ct){switch(ct){case ma:i.depthFunc(i.NEVER);break;case ga:i.depthFunc(i.ALWAYS);break;case _a:i.depthFunc(i.LESS);break;case _s:i.depthFunc(i.LEQUAL);break;case xa:i.depthFunc(i.EQUAL);break;case ya:i.depthFunc(i.GEQUAL);break;case va:i.depthFunc(i.GREATER);break;case Ma:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}O=ct}},setLocked:function(ct){x=ct},setClear:function(ct){$!==ct&&($=ct,M&&(ct=1-ct),i.clearDepth(ct))},reset:function(){x=!1,k=null,O=null,$=null,M=!1}}}function s(){let x=!1,M=null,k=null,O=null,$=null,ct=null,St=null,G=null,X=null;return{setTest:function(nt){x||(nt?wt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(nt){M!==nt&&!x&&(i.stencilMask(nt),M=nt)},setFunc:function(nt,z,rt){(k!==nt||O!==z||$!==rt)&&(i.stencilFunc(nt,z,rt),k=nt,O=z,$=rt)},setOp:function(nt,z,rt){(ct!==nt||St!==z||G!==rt)&&(i.stencilOp(nt,z,rt),ct=nt,St=z,G=rt)},setLocked:function(nt){x=nt},setClear:function(nt){X!==nt&&(i.clearStencil(nt),X=nt)},reset:function(){x=!1,M=null,k=null,O=null,$=null,ct=null,St=null,G=null,X=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},f={},d=new WeakMap,p=[],w=null,m=!1,g=null,E=null,N=null,C=null,V=null,I=null,y=null,R=new Jt(0,0,0),H=0,P=!1,Y=null,et=null,W=null,Q=null,Z=null,ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),tt=!1,ut=0,st=i.getParameter(i.VERSION);st.indexOf("WebGL")!==-1?(ut=parseFloat(/^WebGL (\d)/.exec(st)[1]),tt=ut>=1):st.indexOf("OpenGL ES")!==-1&&(ut=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),tt=ut>=2);let pt=null,It={},Pt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),dt=new De().fromArray(Pt),yt=new De().fromArray(Bt);function At(x,M,k,O){let $=new Uint8Array(4),ct=i.createTexture();i.bindTexture(x,ct),i.texParameteri(x,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(x,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let St=0;St<k;St++)x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY?i.texImage3D(M,0,i.RGBA,1,1,O,0,i.RGBA,i.UNSIGNED_BYTE,$):i.texImage2D(M+St,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,$);return ct}let Nt={};Nt[i.TEXTURE_2D]=At(i.TEXTURE_2D,i.TEXTURE_2D,1),Nt[i.TEXTURE_CUBE_MAP]=At(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Nt[i.TEXTURE_2D_ARRAY]=At(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Nt[i.TEXTURE_3D]=At(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(i.DEPTH_TEST),a.setFunc(_s),Tt(!1),Ft(Fl),wt(i.CULL_FACE),bt(Yi);function wt(x){h[x]!==!0&&(i.enable(x),h[x]=!0)}function Ut(x){h[x]!==!1&&(i.disable(x),h[x]=!1)}function $t(x,M){return x===i.FRAMEBUFFER?f[i.DRAW_FRAMEBUFFER]===M&&f[i.READ_FRAMEBUFFER]===M?!1:(i.bindFramebuffer(i.FRAMEBUFFER,M),f[i.DRAW_FRAMEBUFFER]=M,f[i.READ_FRAMEBUFFER]=M,!0):f[x]===M?!1:(i.bindFramebuffer(x,M),f[x]=M,!0)}function xt(x){return x===i.FRAMEBUFFER&&(x=i.DRAW_FRAMEBUFFER),f[x]||null}function kt(x,M){let k=p,O=!1;if(x){k=d.get(M),k===void 0&&(k=[],d.set(M,k));let $=x.textures;if(k.length!==$.length||k[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,St=$.length;ct<St;ct++)k[ct]=i.COLOR_ATTACHMENT0+ct;k.length=$.length,O=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,O=!0);O&&i.drawBuffers(k)}function ie(x){return w!==x?(i.useProgram(x),w=x,!0):!1}let ht={[Ki]:i.FUNC_ADD,[bh]:i.FUNC_SUBTRACT,[Th]:i.FUNC_REVERSE_SUBTRACT};ht[wh]=i.MIN,ht[Eh]=i.MAX;let Mt={[Ah]:i.ZERO,[Ch]:i.ONE,[Rh]:i.SRC_COLOR,[kl]:i.SRC_ALPHA,[Uh]:i.SRC_ALPHA_SATURATE,[Dh]:i.DST_COLOR,[Ih]:i.DST_ALPHA,[Ph]:i.ONE_MINUS_SRC_COLOR,[zl]:i.ONE_MINUS_SRC_ALPHA,[Nh]:i.ONE_MINUS_DST_COLOR,[Lh]:i.ONE_MINUS_DST_ALPHA,[Fh]:i.CONSTANT_COLOR,[Oh]:i.ONE_MINUS_CONSTANT_COLOR,[Bh]:i.CONSTANT_ALPHA,[kh]:i.ONE_MINUS_CONSTANT_ALPHA};function bt(x,M,k,O,$,ct,St,G,X,nt){if(x===Yi){m===!0&&(Ut(i.BLEND),m=!1);return}if(m===!1&&(wt(i.BLEND),m=!0),x!==Sh){if(x!==g||nt!==P){if((E!==Ki||V!==Ki)&&(i.blendEquation(i.FUNC_ADD),E=Ki,V=Ki),nt)switch(x){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFunc(i.ONE,i.ONE);break;case Ol:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ce("WebGLState: Invalid blending: ",x);break}else switch(x){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Ol:ce("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Bl:ce("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ce("WebGLState: Invalid blending: ",x);break}N=null,C=null,I=null,y=null,R.set(0,0,0),H=0,g=x,P=nt}return}$=$||M,ct=ct||k,St=St||O,(M!==E||$!==V)&&(i.blendEquationSeparate(ht[M],ht[$]),E=M,V=$),(k!==N||O!==C||ct!==I||St!==y)&&(i.blendFuncSeparate(Mt[k],Mt[O],Mt[ct],Mt[St]),N=k,C=O,I=ct,y=St),(G.equals(R)===!1||X!==H)&&(i.blendColor(G.r,G.g,G.b,X),R.copy(G),H=X),g=x,P=!1}function Ct(x,M){x.side===Xe?Ut(i.CULL_FACE):wt(i.CULL_FACE);let k=x.side===Re;M&&(k=!k),Tt(k),x.blending===Ls&&x.transparent===!1?bt(Yi):bt(x.blending,x.blendEquation,x.blendSrc,x.blendDst,x.blendEquationAlpha,x.blendSrcAlpha,x.blendDstAlpha,x.blendColor,x.blendAlpha,x.premultipliedAlpha),a.setFunc(x.depthFunc),a.setTest(x.depthTest),a.setMask(x.depthWrite),r.setMask(x.colorWrite);let O=x.stencilWrite;o.setTest(O),O&&(o.setMask(x.stencilWriteMask),o.setFunc(x.stencilFunc,x.stencilRef,x.stencilFuncMask),o.setOp(x.stencilFail,x.stencilZFail,x.stencilZPass)),te(x.polygonOffset,x.polygonOffsetFactor,x.polygonOffsetUnits),x.alphaToCoverage===!0?wt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Tt(x){Y!==x&&(x?i.frontFace(i.CW):i.frontFace(i.CCW),Y=x)}function Ft(x){x!==yh?(wt(i.CULL_FACE),x!==et&&(x===Fl?i.cullFace(i.BACK):x===vh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),et=x}function Dt(x){x!==W&&(tt&&i.lineWidth(x),W=x)}function te(x,M,k){x?(wt(i.POLYGON_OFFSET_FILL),(Q!==M||Z!==k)&&(Q=M,Z=k,a.getReversed()&&(M=-M,k=-k),i.polygonOffset(M,k))):Ut(i.POLYGON_OFFSET_FILL)}function Xt(x){x?wt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function zt(x){x===void 0&&(x=i.TEXTURE0+ot-1),pt!==x&&(i.activeTexture(x),pt=x)}function q(x,M,k){k===void 0&&(pt===null?k=i.TEXTURE0+ot-1:k=pt);let O=It[k];O===void 0&&(O={type:void 0,texture:void 0},It[k]=O),(O.type!==x||O.texture!==M)&&(pt!==k&&(i.activeTexture(k),pt=k),i.bindTexture(x,M||Nt[x]),O.type=x,O.texture=M)}function ae(){let x=It[pt];x!==void 0&&x.type!==void 0&&(i.bindTexture(x.type,null),x.type=void 0,x.texture=void 0)}function Ht(){try{i.compressedTexImage2D(...arguments)}catch(x){ce("WebGLState:",x)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(x){ce("WebGLState:",x)}}function Rt(){try{i.texSubImage2D(...arguments)}catch(x){ce("WebGLState:",x)}}function le(){try{i.texSubImage3D(...arguments)}catch(x){ce("WebGLState:",x)}}function Yt(){try{i.compressedTexSubImage2D(...arguments)}catch(x){ce("WebGLState:",x)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(x){ce("WebGLState:",x)}}function F(){try{i.texStorage2D(...arguments)}catch(x){ce("WebGLState:",x)}}function v(){try{i.texStorage3D(...arguments)}catch(x){ce("WebGLState:",x)}}function J(){try{i.texImage2D(...arguments)}catch(x){ce("WebGLState:",x)}}function lt(){try{i.texImage3D(...arguments)}catch(x){ce("WebGLState:",x)}}function _(x){return u[x]!==void 0?u[x]:i.getParameter(x)}function D(x,M){u[x]!==M&&(i.pixelStorei(x,M),u[x]=M)}function U(x){dt.equals(x)===!1&&(i.scissor(x.x,x.y,x.z,x.w),dt.copy(x))}function S(x){yt.equals(x)===!1&&(i.viewport(x.x,x.y,x.z,x.w),yt.copy(x))}function b(x,M){let k=c.get(M);k===void 0&&(k=new WeakMap,c.set(M,k));let O=k.get(x);O===void 0&&(O=i.getUniformBlockIndex(M,x.name),i.uniformBlockBinding(M,O,O),k.set(x,O))}function L(x,M,k){let $=c.get(M).get(x);l[$]!==k&&(i.bindBufferBase(i.UNIFORM_BUFFER,$,k),l[$]=k)}function T(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},pt=null,It={},f={},l={},d=new WeakMap,p=[],w=null,m=!1,g=null,E=null,N=null,C=null,V=null,I=null,y=null,R=new Jt(0,0,0),H=0,P=!1,Y=null,et=null,W=null,Q=null,Z=null,dt.set(0,0,i.canvas.width,i.canvas.height),yt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Ut,bindFramebuffer:$t,getBoundFramebuffer:xt,drawBuffers:kt,useProgram:ie,setBlending:bt,setMaterial:Ct,setFlipSided:Tt,setCullFace:Ft,setLineWidth:Dt,setPolygonOffset:te,setScissorTest:Xt,activeTexture:zt,bindTexture:q,unbindTexture:ae,compressedTexImage2D:Ht,compressedTexImage3D:ne,texImage2D:J,texImage3D:lt,pixelStorei:D,getParameter:_,updateUBOMapping:b,uniformBlockBinding:L,texStorage2D:F,texStorage3D:v,texSubImage2D:Rt,texSubImage3D:le,compressedTexSubImage2D:Yt,compressedTexSubImage3D:Wt,scissor:U,viewport:S,reset:T}}function v_(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Lt,h=new WeakMap,u=new Set,f,d=new WeakMap,p=new Set,w=new FinalizationRegistry(F=>p.delete(F)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(F,v){return m?new OffscreenCanvas(F,v):js("canvas")}function E(F,v,J){let lt=1,_=Wt(F);if((_.width>J||_.height>J)&&(lt=J/Math.max(_.width,_.height)),lt<1)if(typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&F instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&F instanceof ImageBitmap||typeof VideoFrame<"u"&&F instanceof VideoFrame){let D=Math.floor(lt*_.width),U=Math.floor(lt*_.height);f===void 0&&(f=g(D,U));let S=v?g(D,U):f;return S.width=D,S.height=U,S.getContext("2d").drawImage(F,0,0,D,U),oe("WebGLRenderer: Texture has been resized from ("+_.width+"x"+_.height+") to ("+D+"x"+U+")."),S}else return"data"in F&&oe("WebGLRenderer: Image in DataTexture is too big ("+_.width+"x"+_.height+")."),F;return F}function N(F){return F.type===hn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:F.generateMipmaps}function C(F){i.generateMipmap(F)}function V(F){return F.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:F.isWebGL3DRenderTarget?i.TEXTURE_3D:F.isWebGLArrayRenderTarget||F.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function I(F,v,J,lt,_,D=!1){if(F!==null){if(i[F]!==void 0)return i[F];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let U;lt&&(U=t.get("EXT_texture_norm16"),U||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let S=v;if(v===i.RED&&(J===i.FLOAT&&(S=i.R32F),J===i.HALF_FLOAT&&(S=i.R16F),J===i.UNSIGNED_BYTE&&(S=i.R8),J===i.UNSIGNED_SHORT&&U&&(S=U.R16_EXT),J===i.SHORT&&U&&(S=U.R16_SNORM_EXT)),v===i.RED_INTEGER&&(J===i.UNSIGNED_BYTE&&(S=i.R8UI),J===i.UNSIGNED_SHORT&&(S=i.R16UI),J===i.UNSIGNED_INT&&(S=i.R32UI),J===i.BYTE&&(S=i.R8I),J===i.SHORT&&(S=i.R16I),J===i.INT&&(S=i.R32I)),v===i.RG&&(J===i.FLOAT&&(S=i.RG32F),J===i.HALF_FLOAT&&(S=i.RG16F),J===i.UNSIGNED_BYTE&&(S=i.RG8),J===i.UNSIGNED_SHORT&&U&&(S=U.RG16_EXT),J===i.SHORT&&U&&(S=U.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(J===i.UNSIGNED_BYTE&&(S=i.RG8UI),J===i.UNSIGNED_SHORT&&(S=i.RG16UI),J===i.UNSIGNED_INT&&(S=i.RG32UI),J===i.BYTE&&(S=i.RG8I),J===i.SHORT&&(S=i.RG16I),J===i.INT&&(S=i.RG32I)),v===i.RGB_INTEGER&&(J===i.UNSIGNED_BYTE&&(S=i.RGB8UI),J===i.UNSIGNED_SHORT&&(S=i.RGB16UI),J===i.UNSIGNED_INT&&(S=i.RGB32UI),J===i.BYTE&&(S=i.RGB8I),J===i.SHORT&&(S=i.RGB16I),J===i.INT&&(S=i.RGB32I)),v===i.RGBA_INTEGER&&(J===i.UNSIGNED_BYTE&&(S=i.RGBA8UI),J===i.UNSIGNED_SHORT&&(S=i.RGBA16UI),J===i.UNSIGNED_INT&&(S=i.RGBA32UI),J===i.BYTE&&(S=i.RGBA8I),J===i.SHORT&&(S=i.RGBA16I),J===i.INT&&(S=i.RGBA32I)),v===i.RGB&&(J===i.UNSIGNED_SHORT&&U&&(S=U.RGB16_EXT),J===i.SHORT&&U&&(S=U.RGB16_SNORM_EXT),J===i.UNSIGNED_INT_5_9_9_9_REV&&(S=i.RGB9_E5),J===i.UNSIGNED_INT_10F_11F_11F_REV&&(S=i.R11F_G11F_B10F)),v===i.RGBA){let b=D?$s:Me.getTransfer(_);J===i.FLOAT&&(S=i.RGBA32F),J===i.HALF_FLOAT&&(S=i.RGBA16F),J===i.UNSIGNED_BYTE&&(S=b===Ce?i.SRGB8_ALPHA8:i.RGBA8),J===i.UNSIGNED_SHORT&&U&&(S=U.RGBA16_EXT),J===i.SHORT&&U&&(S=U.RGBA16_SNORM_EXT),J===i.UNSIGNED_SHORT_4_4_4_4&&(S=i.RGBA4),J===i.UNSIGNED_SHORT_5_5_5_1&&(S=i.RGB5_A1)}return(S===i.R16F||S===i.R32F||S===i.RG16F||S===i.RG32F||S===i.RGBA16F||S===i.RGBA32F)&&t.get("EXT_color_buffer_float"),S}function y(F,v){let J;return F?v===null||v===Vn||v===$i?J=i.DEPTH24_STENCIL8:v===hn?J=i.DEPTH32F_STENCIL8:v===Ds&&(J=i.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Vn||v===$i?J=i.DEPTH_COMPONENT24:v===hn?J=i.DEPTH_COMPONENT32F:v===Ds&&(J=i.DEPTH_COMPONENT16),J}function R(F,v){return N(F)===!0||F.isFramebufferTexture&&F.minFilter!==He&&F.minFilter!==yn?Math.log2(Math.max(v.width,v.height))+1:F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?v.mipmaps.length:1}function H(F){let v=new WeakRef(F);n.get(F).__ref=v,p.add(v),w.register(F,v,v)}function P(F){let v=n.get(F).__ref;v!==void 0&&(p.delete(v),w.unregister(v))}function Y(F){W(F.target)}function et(F){Q(F.target)}function W(F){F.removeEventListener("dispose",Y),P(F),ot(F),F.isVideoTexture&&h.delete(F),F.isHTMLTexture&&u.delete(F)}function Q(F){F.removeEventListener("dispose",et),P(F),ut(F)}function Z(){for(let F of p){let v=F.deref();v!==void 0&&(v.isRenderTarget===!0?Q(v):W(v))}p.clear(),u.clear()}function ot(F){let v=n.get(F);if(v.__webglInit===void 0)return;let J=F.source,lt=d.get(J);if(lt){let _=lt[v.__cacheKey];_.usedTimes--,_.usedTimes===0&&tt(F),Object.keys(lt).length===0&&d.delete(J)}n.remove(F)}function tt(F){let v=n.get(F);i.deleteTexture(v.__webglTexture);let J=F.source,lt=d.get(J);delete lt[v.__cacheKey],a.memory.textures--}function ut(F){let v=n.get(F);v.__depthDisposeCallback&&v.__depthDisposeCallback();let J=F.depthTexture;if(J&&J.renderTarget===F&&W(J),F.isWebGLCubeRenderTarget)for(let _=0;_<6;_++){if(Array.isArray(v.__webglFramebuffer[_]))for(let D=0;D<v.__webglFramebuffer[_].length;D++)i.deleteFramebuffer(v.__webglFramebuffer[_][D]);else i.deleteFramebuffer(v.__webglFramebuffer[_]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[_])}else{if(Array.isArray(v.__webglFramebuffer))for(let _=0;_<v.__webglFramebuffer.length;_++)i.deleteFramebuffer(v.__webglFramebuffer[_]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let _=0;_<v.__webglColorRenderbuffer.length;_++)v.__webglColorRenderbuffer[_]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[_]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let lt=F.textures;for(let _=0,D=lt.length;_<D;_++){let U=n.get(lt[_]);U.__webglTexture&&(i.deleteTexture(U.__webglTexture),a.memory.textures--),n.remove(lt[_])}n.remove(F)}let st=0;function pt(){st=0}function It(){return st}function Pt(F){st=F}function Bt(){let F=st;return F>=s.maxTextures&&oe("WebGLTextures: Trying to use "+(F+1)+" texture units while this GPU supports only "+s.maxTextures),st+=1,F}function dt(F){let v=[];return v.push(F.wrapS),v.push(F.wrapT),v.push(F.wrapR||0),v.push(F.magFilter),v.push(F.minFilter),v.push(F.anisotropy),v.push(F.internalFormat),v.push(F.format),v.push(F.type),v.push(F.generateMipmaps),v.push(F.mipmapsAutoUpdate),v.push(F.premultiplyAlpha),v.push(F.flipY),v.push(F.unpackAlignment),v.push(F.colorSpace),v.join()}function yt(F,v){let J=n.get(F);if(F.isVideoTexture&&le(F),F.isRenderTargetTexture===!1&&F.isExternalTexture!==!0&&F.version>0&&J.__version!==F.version){let lt=F.image;if(lt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(lt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(J,F,v);return}}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,J.__webglTexture,i.TEXTURE0+v)}function At(F,v){let J=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){bt(J,F,v);return}else F.isExternalTexture&&(J.__webglTexture=F.sourceTexture?F.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,J.__webglTexture,i.TEXTURE0+v)}function Nt(F,v){let J=n.get(F);if(F.isRenderTargetTexture===!1&&F.version>0&&J.__version!==F.version){bt(J,F,v);return}e.bindTexture(i.TEXTURE_3D,J.__webglTexture,i.TEXTURE0+v)}function wt(F,v){let J=n.get(F);if(F.version>0&&J.__version!==F.version){Ct(J,F,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture,i.TEXTURE0+v)}let Ut={[Sa]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[ba]:i.MIRRORED_REPEAT},$t={[He]:i.NEAREST,[Qa]:i.NEAREST_MIPMAP_NEAREST,[Jl]:i.NEAREST_MIPMAP_LINEAR,[yn]:i.LINEAR,[Vh]:i.LINEAR_MIPMAP_NEAREST,[Ji]:i.LINEAR_MIPMAP_LINEAR},xt={[qh]:i.NEVER,[rc]:i.ALWAYS,[Yh]:i.LESS,[ic]:i.LEQUAL,[Zh]:i.EQUAL,[sc]:i.GEQUAL,[Kh]:i.GREATER,[Jh]:i.NOTEQUAL};function kt(F,v){let J=v.magFilter,lt=v.minFilter;if(v.type===hn&&v.format!==$n&&v.format!==ti&&t.has("OES_texture_float_linear")===!1&&((J!==He||lt!==He&&lt!==Qa)&&Kn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),J=He,lt=lt!==He&&lt!==yn&&v.mipmaps.length>0?Qa:He),i.texParameteri(F,i.TEXTURE_WRAP_S,Ut[v.wrapS]),i.texParameteri(F,i.TEXTURE_WRAP_T,Ut[v.wrapT]),(F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY)&&i.texParameteri(F,i.TEXTURE_WRAP_R,Ut[v.wrapR]),i.texParameteri(F,i.TEXTURE_MAG_FILTER,$t[J]),i.texParameteri(F,i.TEXTURE_MIN_FILTER,$t[lt]),v.compareFunction&&(i.texParameteri(F,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(F,i.TEXTURE_COMPARE_FUNC,xt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===He||v.minFilter!==Jl&&v.minFilter!==Ji||v.type===hn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let _=t.get("EXT_texture_filter_anisotropic");i.texParameterf(F,_.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function ie(F,v){let J=!1;F.__webglInit===void 0&&(F.__webglInit=!0,v.addEventListener("dispose",Y),H(v));let lt=v.source,_=d.get(lt);_===void 0&&(_={},d.set(lt,_));let D=dt(v);if(D!==F.__cacheKey){_[D]===void 0&&(_[D]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,J=!0),_[D].usedTimes++;let U=_[F.__cacheKey];U!==void 0&&(_[F.__cacheKey].usedTimes--,U.usedTimes===0&&tt(v)),F.__cacheKey=D,F.__webglTexture=_[D].texture}return J}function ht(F,v,J){return Math.floor(Math.floor(F/J)/v)}function Mt(F,v,J,lt){let D=F.updateRanges;if(D.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,J,lt,v.data);else{D.sort((T,x)=>T.start-x.start);let U=0;for(let T=1;T<D.length;T++){let x=D[U],M=D[T],k=x.start+x.count,O=ht(M.start,v.width,4),$=ht(x.start,v.width,4);M.start<=k+1&&O===$&&ht(M.start+M.count-1,v.width,4)===O?x.count=Math.max(x.count,M.start+M.count-x.start):(++U,D[U]=M)}D.length=U+1;let S=e.getParameter(i.UNPACK_ROW_LENGTH),b=e.getParameter(i.UNPACK_SKIP_PIXELS),L=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let T=0,x=D.length;T<x;T++){let M=D[T],k=Math.floor(M.start/4),O=Math.ceil(M.count/4),$=k%v.width,ct=Math.floor(k/v.width),St=O,G=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ct),e.texSubImage2D(i.TEXTURE_2D,0,$,ct,St,G,J,lt,v.data)}F.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,S),e.pixelStorei(i.UNPACK_SKIP_PIXELS,b),e.pixelStorei(i.UNPACK_SKIP_ROWS,L)}}function bt(F,v,J){let lt=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(lt=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(lt=i.TEXTURE_3D);let _=ie(F,v),D=v.source;e.bindTexture(lt,F.__webglTexture,i.TEXTURE0+J);let U=n.get(D);if(D.version!==U.__version||_===!0){if(e.activeTexture(i.TEXTURE0+J),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let G=Me.getPrimaries(Me.workingColorSpace),X=v.colorSpace===gi?null:Me.getPrimaries(v.colorSpace),nt=v.colorSpace===gi||G===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,nt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let b=E(v.image,!1,s.maxTextureSize);b=Yt(v,b);let L=r.convert(v.format,v.colorSpace),T=r.convert(v.type),x=I(v.internalFormat,L,T,v.normalized,v.colorSpace,v.isVideoTexture);kt(lt,v);let M,k=v.mipmaps,O=v.isVideoTexture!==!0,$=U.__version===void 0||_===!0,ct=D.dataReady,St=R(v,b);if(v.isDepthTexture)x=y(v.format===ti,v.type),$&&(O?e.texStorage2D(i.TEXTURE_2D,1,x,b.width,b.height):e.texImage2D(i.TEXTURE_2D,0,x,b.width,b.height,0,L,T,null));else if(v.isDataTexture)if(k.length>0){O&&$&&e.texStorage2D(i.TEXTURE_2D,St,x,k[0].width,k[0].height);for(let G=0,X=k.length;G<X;G++)M=k[G],O?ct&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,M.width,M.height,L,T,M.data):e.texImage2D(i.TEXTURE_2D,G,x,M.width,M.height,0,L,T,M.data);v.generateMipmaps=!1}else O?($&&e.texStorage2D(i.TEXTURE_2D,St,x,b.width,b.height),ct&&Mt(v,b,L,T)):e.texImage2D(i.TEXTURE_2D,0,x,b.width,b.height,0,L,T,b.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){O&&$&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,x,k[0].width,k[0].height,b.depth);for(let G=0,X=k.length;G<X;G++)if(M=k[G],v.format!==In)if(L!==null)if(O){if(ct)if(v.layerUpdates.size>0){let nt=pc(M.width,M.height,v.format,v.type);for(let z of v.layerUpdates){let rt=M.data.subarray(z*nt/M.data.BYTES_PER_ELEMENT,(z+1)*nt/M.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,z,M.width,M.height,1,L,rt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,M.width,M.height,b.depth,L,M.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,G,x,M.width,M.height,b.depth,0,M.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?ct&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,G,0,0,0,M.width,M.height,b.depth,L,T,M.data):e.texImage3D(i.TEXTURE_2D_ARRAY,G,x,M.width,M.height,b.depth,0,L,T,M.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{O&&$&&e.texStorage2D(i.TEXTURE_2D,St,x,k[0].width,k[0].height);for(let G=0,X=k.length;G<X;G++)M=k[G],v.format!==In?L!==null?O?ct&&e.compressedTexSubImage2D(i.TEXTURE_2D,G,0,0,M.width,M.height,L,M.data):e.compressedTexImage2D(i.TEXTURE_2D,G,x,M.width,M.height,0,M.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?ct&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,M.width,M.height,L,T,M.data):e.texImage2D(i.TEXTURE_2D,G,x,M.width,M.height,0,L,T,M.data)}else if(v.isDataArrayTexture)if(O){if($&&e.texStorage3D(i.TEXTURE_2D_ARRAY,St,x,b.width,b.height,b.depth),ct)if(v.layerUpdates.size>0){let G=pc(b.width,b.height,v.format,v.type);for(let X of v.layerUpdates){let nt=b.data.subarray(X*G/b.data.BYTES_PER_ELEMENT,(X+1)*G/b.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,X,b.width,b.height,1,L,T,nt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,b.width,b.height,b.depth,L,T,b.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,x,b.width,b.height,b.depth,0,L,T,b.data);else if(v.isData3DTexture)O?($&&e.texStorage3D(i.TEXTURE_3D,St,x,b.width,b.height,b.depth),ct&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,b.width,b.height,b.depth,L,T,b.data)):e.texImage3D(i.TEXTURE_3D,0,x,b.width,b.height,b.depth,0,L,T,b.data);else if(v.isFramebufferTexture){if($)if(O)e.texStorage2D(i.TEXTURE_2D,St,x,b.width,b.height);else{let G=b.width,X=b.height;for(let nt=0;nt<St;nt++)e.texImage2D(i.TEXTURE_2D,nt,x,G,X,0,L,T,null),G>>=1,X>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let G=i.canvas;if(G.getAttribute("content")!=="drawable"&&G.setAttribute("content","drawable"),b.hasAttribute("drawable")||b.setAttribute("drawable",""),b.parentNode!==G){G.appendChild(b),u.add(v),G.onpaint=rt=>{let j=rt.changedElements;for(let gt of u)j.includes(gt.image)&&(gt.needsUpdate=!0)},G.requestPaint();return}let X;try{X=G.getElementImageDefaultSize(b)}catch(rt){if(rt.name!=="InvalidStateError")throw rt;G.requestPaint();return}let nt=Math.ceil(X.width),z=Math.ceil(X.height);if(nt===0||z===0)return;($||F.__width!==nt||F.__height!==z)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,nt,z,0,i.RGBA,i.UNSIGNED_BYTE,null),F.__width=nt,F.__height=z),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,b,{width:nt,height:z}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(k.length>0){if(O&&$){let G=Wt(k[0]);e.texStorage2D(i.TEXTURE_2D,St,x,G.width,G.height)}for(let G=0,X=k.length;G<X;G++)M=k[G],O?ct&&e.texSubImage2D(i.TEXTURE_2D,G,0,0,L,T,M):e.texImage2D(i.TEXTURE_2D,G,x,L,T,M);v.generateMipmaps=!1}else if(O){if($){let G=Wt(b);e.texStorage2D(i.TEXTURE_2D,St,x,G.width,G.height)}ct&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,L,T,b)}else e.texImage2D(i.TEXTURE_2D,0,x,L,T,b);N(v)&&v.mipmapsAutoUpdate===!0&&C(lt),U.__version=D.version,v.onUpdate&&v.onUpdate(v)}F.__version=v.version}function Ct(F,v,J){if(v.image.length!==6)return;let lt=ie(F,v),_=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+J);let D=n.get(_);if(_.version!==D.__version||lt===!0){e.activeTexture(i.TEXTURE0+J);let U=Me.getPrimaries(Me.workingColorSpace),S=v.colorSpace===gi?null:Me.getPrimaries(v.colorSpace),b=v.colorSpace===gi||U===S?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,b);let L=v.isCompressedTexture||v.image[0].isCompressedTexture,T=v.image[0]&&v.image[0].isDataTexture,x=[];for(let z=0;z<6;z++)!L&&!T?x[z]=E(v.image[z],!0,s.maxCubemapSize):x[z]=T?v.image[z].image:v.image[z],x[z]=Yt(v,x[z]);let M=x[0],k=r.convert(v.format,v.colorSpace),O=r.convert(v.type),$=I(v.internalFormat,k,O,v.normalized,v.colorSpace),ct=v.isVideoTexture!==!0,St=D.__version===void 0||lt===!0,G=_.dataReady,X=R(v,M);kt(i.TEXTURE_CUBE_MAP,v);let nt;if(v.isDepthTexture){if($=y(v.format===ti,v.type),St)if(ct)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,$,M.width,M.height);else for(let z=0;z<6;z++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,$,M.width,M.height,0,k,O,null)}else if(L){ct&&St&&e.texStorage2D(i.TEXTURE_CUBE_MAP,X,$,M.width,M.height);for(let z=0;z<6;z++){nt=x[z].mipmaps;for(let rt=0;rt<nt.length;rt++){let j=nt[rt];v.format!==In?k!==null?ct?G&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,rt,0,0,j.width,j.height,k,j.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,rt,$,j.width,j.height,0,j.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ct?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,rt,0,0,j.width,j.height,k,O,j.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,rt,$,j.width,j.height,0,k,O,j.data)}}}else{if(nt=v.mipmaps,ct&&St){nt.length>0&&X++;let z=Wt(x[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,X,$,z.width,z.height)}for(let z=0;z<6;z++)if(T){ct?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,x[z].width,x[z].height,k,O,x[z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,$,x[z].width,x[z].height,0,k,O,x[z].data);for(let rt=0;rt<nt.length;rt++){let gt=nt[rt].image[z].image;ct?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,rt+1,0,0,gt.width,gt.height,k,O,gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,rt+1,$,gt.width,gt.height,0,k,O,gt.data)}}else{ct?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,0,0,k,O,x[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,0,$,k,O,x[z]);for(let rt=0;rt<nt.length;rt++){let j=nt[rt];ct?G&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,rt+1,0,0,k,O,j.image[z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+z,rt+1,$,k,O,j.image[z])}}}N(v)&&v.mipmapsAutoUpdate===!0&&C(i.TEXTURE_CUBE_MAP),D.__version=_.version,v.onUpdate&&v.onUpdate(v)}F.__version=v.version}function Tt(F,v,J,lt,_,D){let U=r.convert(J.format,J.colorSpace),S=r.convert(J.type),b=I(J.internalFormat,U,S,J.normalized,J.colorSpace),L=n.get(v),T=n.get(J);if(T.__renderTarget=v,!L.__hasExternalTextures){let x=Math.max(1,v.width>>D),M=Math.max(1,v.height>>D);_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY?e.texImage3D(_,D,b,x,M,v.depth,0,U,S,null):e.texImage2D(_,D,b,x,M,0,U,S,null)}e.bindFramebuffer(i.FRAMEBUFFER,F),Rt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,lt,_,T.__webglTexture,0,ne(v)):(_===i.TEXTURE_2D||_>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&_<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,lt,_,T.__webglTexture,D),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(F,v,J){if(i.bindRenderbuffer(i.RENDERBUFFER,F),v.depthBuffer){let lt=v.depthTexture,_=lt&&lt.isDepthTexture?lt.type:null,D=y(v.stencilBuffer,_),U=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Rt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(v),D,v.width,v.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(v),D,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,D,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,U,i.RENDERBUFFER,F)}else{let lt=v.textures;for(let _=0;_<lt.length;_++){let D=lt[_],U=r.convert(D.format,D.colorSpace),S=r.convert(D.type),b=I(D.internalFormat,U,S,D.normalized,D.colorSpace);Rt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne(v),b,v.width,v.height):J?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne(v),b,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,b,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Dt(F,v,J){let lt=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,F),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let _=n.get(v.depthTexture);_.__renderTarget=v;let D=lt?v.depthTexture.image[0]:v.depthTexture.image;(!_.__webglTexture||D.width!==v.width||D.height!==v.height)&&(D.width=v.width,D.height=v.height,v.depthTexture.needsUpdate=!0),lt?wt(v.depthTexture,0):yt(v.depthTexture,0);let U=_.__webglTexture,S=ne(v),b=lt?i.TEXTURE_CUBE_MAP_POSITIVE_X+J:i.TEXTURE_2D,L=v.depthTexture.format===ti?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===$n)Rt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,b,U,0,S):i.framebufferTexture2D(i.FRAMEBUFFER,L,b,U,0);else if(v.depthTexture.format===ti)Rt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,L,b,U,0,S):i.framebufferTexture2D(i.FRAMEBUFFER,L,b,U,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function te(F){let v=n.get(F),J=F.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==F.depthTexture){let lt=F.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),lt){let _=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,lt.removeEventListener("dispose",_)};lt.addEventListener("dispose",_),v.__depthDisposeCallback=_}v.__boundDepthTexture=lt}if(F.depthTexture&&!v.__autoAllocateDepthBuffer)if(J)for(let lt=0;lt<6;lt++)Dt(v.__webglFramebuffer[lt],F,lt);else F.texture.mipmaps.length>0?Dt(v.__webglFramebuffer[0],F,0):Dt(v.__webglFramebuffer,F,0);else if(J){v.__webglDepthbuffer=[];for(let lt=0;lt<6;lt++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[lt]),v.__webglDepthbuffer[lt]===void 0)v.__webglDepthbuffer[lt]=i.createRenderbuffer(),Ft(v.__webglDepthbuffer[lt],F,!1);else{let _=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=v.__webglDepthbuffer[lt];i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,_,i.RENDERBUFFER,D)}}else if(F.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Ft(v.__webglDepthbuffer,F,!1);else{let _=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,D=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,D),i.framebufferRenderbuffer(i.FRAMEBUFFER,_,i.RENDERBUFFER,D)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Xt(F,v,J){let lt=n.get(F);v!==void 0&&Tt(lt.__webglFramebuffer,F,F.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),J!==void 0&&te(F)}function zt(F){let v=F.texture,J=n.get(F),lt=n.get(v);F.addEventListener("dispose",et),H(F);let _=F.textures,D=F.isWebGLCubeRenderTarget===!0,U=_.length>1;if(U||(lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture()),lt.__version=v.version,a.memory.textures++),D){J.__webglFramebuffer=[];for(let S=0;S<6;S++)if(v.mipmaps.length>0){J.__webglFramebuffer[S]=[];for(let b=0;b<v.mipmaps.length;b++)J.__webglFramebuffer[S][b]=i.createFramebuffer()}else J.__webglFramebuffer[S]=i.createFramebuffer()}else{if(v.mipmaps.length>0){J.__webglFramebuffer=[];for(let S=0;S<v.mipmaps.length;S++)J.__webglFramebuffer[S]=i.createFramebuffer()}else J.__webglFramebuffer=i.createFramebuffer();if(U)for(let S=0,b=_.length;S<b;S++){let L=n.get(_[S]);L.__webglTexture===void 0&&(L.__webglTexture=i.createTexture(),a.memory.textures++)}if(F.samples>0&&Rt(F)===!1){J.__webglMultisampledFramebuffer=i.createFramebuffer(),J.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let S=0;S<_.length;S++){let b=_[S];J.__webglColorRenderbuffer[S]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,J.__webglColorRenderbuffer[S]);let L=r.convert(b.format,b.colorSpace),T=r.convert(b.type),x=I(b.internalFormat,L,T,b.normalized,b.colorSpace,F.isXRRenderTarget===!0),M=ne(F);i.renderbufferStorageMultisample(i.RENDERBUFFER,M,x,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+S,i.RENDERBUFFER,J.__webglColorRenderbuffer[S])}i.bindRenderbuffer(i.RENDERBUFFER,null),F.depthBuffer&&(J.__webglDepthRenderbuffer=i.createRenderbuffer(),Ft(J.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(D){e.bindTexture(i.TEXTURE_CUBE_MAP,lt.__webglTexture),kt(i.TEXTURE_CUBE_MAP,v);for(let S=0;S<6;S++)if(v.mipmaps.length>0)for(let b=0;b<v.mipmaps.length;b++)Tt(J.__webglFramebuffer[S][b],F,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+S,b);else Tt(J.__webglFramebuffer[S],F,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+S,0);N(v)?C(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(U){for(let S=0,b=_.length;S<b;S++){let L=_[S],T=n.get(L),x=i.TEXTURE_2D;(F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(x=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(x,T.__webglTexture),kt(x,L),Tt(J.__webglFramebuffer,F,L,i.COLOR_ATTACHMENT0+S,x,0),N(L)&&C(x)}e.unbindTexture()}else{let S=i.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(S=F.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(S,lt.__webglTexture),kt(S,v),v.mipmaps.length>0)for(let b=0;b<v.mipmaps.length;b++)Tt(J.__webglFramebuffer[b],F,v,i.COLOR_ATTACHMENT0,S,b);else Tt(J.__webglFramebuffer,F,v,i.COLOR_ATTACHMENT0,S,0);N(v)?C(S):v.mipmaps.length>0&&i.texParameteri(S,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}F.depthBuffer&&te(F)}function q(F){let v=F.textures;for(let J=0,lt=v.length;J<lt;J++){let _=v[J];if(N(_)&&_.mipmapsAutoUpdate===!0){let D=V(F),U=n.get(_).__webglTexture;e.bindTexture(D,U),C(D),e.unbindTexture()}}}let ae=[];function Ht(F){if(F.samples>0){if(Rt(F)===!1){let v=F.textures,J=F.width,lt=F.height,_=i.COLOR_BUFFER_BIT,D=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,U=n.get(F),S=v.length>1;if(S)for(let L=0;L<v.length;L++)e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,U.__webglMultisampledFramebuffer),F.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglFramebuffer);for(let L=0;L<v.length;L++){if(F.resolveDepthBuffer&&(F.depthBuffer&&(_|=i.DEPTH_BUFFER_BIT),F.stencilBuffer&&F.resolveStencilBuffer&&(_|=i.STENCIL_BUFFER_BIT)),S){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,U.__webglColorRenderbuffer[L]);let T=n.get(v[L]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,T,0)}i.blitFramebuffer(0,0,J,lt,0,0,J,lt,_,i.NEAREST),l===!0&&(ae.length=0,ae.push(i.COLOR_ATTACHMENT0+L),F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&ae.push(D),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ae))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),S)for(let L=0;L<v.length;L++){e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.RENDERBUFFER,U.__webglColorRenderbuffer[L]);let T=n.get(v[L]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+L,i.TEXTURE_2D,T,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,U.__webglMultisampledFramebuffer)}else if(F.depthBuffer&&F.storeMultisampledDepthBuffer===!1&&l){let v=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function ne(F){return Math.min(s.maxSamples,F.samples)}function Rt(F){let v=n.get(F);return F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function le(F){let v=a.render.frame;h.get(F)!==v&&(h.set(F,v),F.update())}function Yt(F,v){let J=F.colorSpace,lt=F.format,_=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||J!==Js&&J!==gi&&(Me.getTransfer(J)===Ce?(lt!==In||_!==bn)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ce("WebGLTextures: Unsupported texture color space:",J)),v}function Wt(F){return typeof HTMLImageElement<"u"&&F instanceof HTMLImageElement?(c.width=F.naturalWidth||F.width,c.height=F.naturalHeight||F.height):typeof VideoFrame<"u"&&F instanceof VideoFrame?(c.width=F.displayWidth,c.height=F.displayHeight):(c.width=F.width,c.height=F.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=pt,this.getTextureUnits=It,this.setTextureUnits=Pt,this.setTexture2D=yt,this.setTexture2DArray=At,this.setTexture3D=Nt,this.setTextureCube=wt,this.rebindTextures=Xt,this.setupRenderTarget=zt,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=te,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=Rt,this.dispose=Z}function M_(i,t){function e(n,s=gi){let r,a=Me.getTransfer(s);if(n===bn)return i.UNSIGNED_BYTE;if(n===eo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===no)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Ql)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===$l)return i.BYTE;if(n===jl)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===to)return i.INT;if(n===Vn)return i.UNSIGNED_INT;if(n===hn)return i.FLOAT;if(n===Hn)return i.HALF_FLOAT;if(n===ec)return i.ALPHA;if(n===nc)return i.RGB;if(n===In)return i.RGBA;if(n===$n)return i.DEPTH_COMPONENT;if(n===ti)return i.DEPTH_STENCIL;if(n===on)return i.RED;if(n===io)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===so)return i.RG_INTEGER;if(n===ro)return i.RGBA_INTEGER;if(n===Mr||n===Sr||n===br||n===Tr)if(a===Ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Mr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Mr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Tr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ao||n===oo||n===lo||n===co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ao)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===oo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ho||n===uo||n===fo||n===po||n===mo||n===wr||n===go)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ho||n===uo)return a===Ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===po)return r.COMPRESSED_R11_EAC;if(n===mo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===wr)return r.COMPRESSED_RG11_EAC;if(n===go)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===_o||n===xo||n===yo||n===vo||n===Mo||n===So||n===bo||n===To||n===wo||n===Eo||n===Ao||n===Co||n===Ro||n===Po)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===_o)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===xo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===yo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Mo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===So)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===To)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Eo)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ao)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Co)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ro)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Po)return a===Ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Io||n===Lo||n===Do)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Io)return a===Ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Lo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Do)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===No||n===Uo||n===Er||n===Fo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===No)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Uo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Er)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===$i?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,b_=`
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

}`,Tc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new ir(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new jn({vertexShader:S_,fragmentShader:b_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Je(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},wc=class extends zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,p=null,w=typeof XRWebGLBinding<"u",m=new Tc,g={},E=e.getContextAttributes(),N=null,C=null,V=[],I=[],y=new Lt,R=null,H=null,P=new Le;P.viewport=new De;let Y=new Le;Y.viewport=new De;let et=[P,Y],W=new ja,Q=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(dt){let yt=V[dt];return yt===void 0&&(yt=new bs,V[dt]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(dt){let yt=V[dt];return yt===void 0&&(yt=new bs,V[dt]=yt),yt.getGripSpace()},this.getHand=function(dt){let yt=V[dt];return yt===void 0&&(yt=new bs,V[dt]=yt),yt.getHandSpace()};function ot(dt){let yt=I.indexOf(dt.inputSource);if(yt===-1)return;let At=V[yt];At!==void 0&&(At.update(dt.inputSource,dt.frame,c||a),At.dispatchEvent({type:dt.type,data:dt.inputSource}))}function tt(){s.removeEventListener("select",ot),s.removeEventListener("selectstart",ot),s.removeEventListener("selectend",ot),s.removeEventListener("squeeze",ot),s.removeEventListener("squeezestart",ot),s.removeEventListener("squeezeend",ot),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",ut);for(let dt=0;dt<V.length;dt++){let yt=I[dt];yt!==null&&(I[dt]=null,V[dt].disconnect(yt))}Q=null,Z=null,m.reset();for(let dt in g)delete g[dt];if(t.setRenderTarget(N),d=null,f=null,u=null,s=null,C=null,Bt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(y.width,y.height,!1),H!==null){let dt=H.camera;dt.fov=H.fov,dt.zoom=H.zoom,dt.updateProjectionMatrix(),H=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(dt){r=dt,n.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(dt){o=dt,n.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(dt){c=dt},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u===null&&w&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(dt){if(s=dt,s!==null){if(N=t.getRenderTarget(),s.addEventListener("select",ot),s.addEventListener("selectstart",ot),s.addEventListener("selectend",ot),s.addEventListener("squeeze",ot),s.addEventListener("squeezestart",ot),s.addEventListener("squeezeend",ot),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",ut),E.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(y),w&&"createProjectionLayer"in XRWebGLBinding.prototype){let At=null,Nt=null,wt=null;E.depth&&(wt=E.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,At=E.stencil?ti:$n,Nt=E.stencil?$i:Vn);let Ut={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(Ut),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),C=new An(f.textureWidth,f.textureHeight,{format:In,type:bn,depthTexture:new di(f.textureWidth,f.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,At),stencilBuffer:E.stencil,colorSpace:t.outputColorSpace,samples:E.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let At={antialias:E.antialias,alpha:!0,depth:E.depth,stencil:E.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,At),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),C=new An(d.framebufferWidth,d.framebufferHeight,{format:In,type:bn,colorSpace:t.outputColorSpace,stencilBuffer:E.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}C.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Bt.setContext(s),Bt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ut(dt){for(let yt=0;yt<dt.removed.length;yt++){let At=dt.removed[yt],Nt=I.indexOf(At);Nt>=0&&(I[Nt]=null,V[Nt].disconnect(At))}for(let yt=0;yt<dt.added.length;yt++){let At=dt.added[yt],Nt=I.indexOf(At);if(Nt===-1){for(let Ut=0;Ut<V.length;Ut++)if(Ut>=I.length){I.push(At),Nt=Ut;break}else if(I[Ut]===null){I[Ut]=At,Nt=Ut;break}if(Nt===-1)break}let wt=V[Nt];wt&&wt.connect(At)}}function st(dt,yt){yt===null?dt.matrixWorld.copy(dt.matrix):dt.matrixWorld.multiplyMatrices(yt.matrixWorld,dt.matrix),dt.matrixWorldInverse.copy(dt.matrixWorld).invert()}this.updateCamera=function(dt){if(s===null)return;let yt=dt.near,At=dt.far;m.texture!==null&&(m.depthNear>0&&(yt=m.depthNear),m.depthFar>0&&(At=m.depthFar)),W.near=Y.near=P.near=yt,W.far=Y.far=P.far=At,(Q!==W.near||Z!==W.far)&&(s.updateRenderState({depthNear:W.near,depthFar:W.far}),Q=W.near,Z=W.far),W.layers.mask=dt.layers.mask|6,P.layers.mask=W.layers.mask&-5,Y.layers.mask=W.layers.mask&-3;let Nt=dt.parent,wt=W.cameras;st(W,Nt);for(let Ut=0;Ut<wt.length;Ut++)st(wt[Ut],Nt);W.projectionMatrix.copy(P.projectionMatrix),W.projectionMatrixInverse.copy(P.projectionMatrixInverse),H===null&&dt.isPerspectiveCamera&&(H={camera:dt,fov:dt.fov,zoom:dt.zoom}),pt(dt,W,Nt)};function pt(dt,yt,At){At===null?dt.matrix.copy(yt.matrixWorld):(dt.matrix.copy(At.matrixWorld),dt.matrix.invert(),dt.matrix.multiply(yt.matrixWorld)),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.updateMatrixWorld(!0),dt.projectionMatrix.copy(yt.projectionMatrix),dt.projectionMatrixInverse.copy(yt.projectionMatrixInverse),dt.isPerspectiveCamera&&(dt.fov=vs*2*Math.atan(1/dt.projectionMatrix.elements[5]),dt.zoom=1)}this.getCamera=function(){return W},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(dt){l=dt,f!==null&&(f.fixedFoveation=dt),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=dt)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(W)},this.getCameraTexture=function(dt){return g[dt]};let It=null;function Pt(dt,yt){if(h=yt.getViewerPose(c||a),p=yt,h!==null){let At=h.views;d!==null&&(t.setRenderTargetFramebuffer(C,d.framebuffer),t.setRenderTarget(C));let Nt=!1;At.length!==W.cameras.length&&(W.cameras.length=0,Nt=!0);for(let xt=0;xt<At.length;xt++){let kt=At[xt],ie=null;if(d!==null)ie=d.getViewport(kt);else{let Mt=u.getViewSubImage(f,kt);ie=Mt.viewport,xt===0&&(t.setRenderTargetTextures(C,Mt.colorTexture,Mt.depthStencilTexture),t.setRenderTarget(C))}let ht=et[xt];ht===void 0&&(ht=new Le,ht.layers.enable(xt),ht.viewport=new De,et[xt]=ht),ht.matrix.fromArray(kt.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(kt.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ie.x,ie.y,ie.width,ie.height),xt===0&&(W.matrix.copy(ht.matrix),W.matrix.decompose(W.position,W.quaternion,W.scale)),Nt===!0&&W.cameras.push(ht)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&w){u=n.getBinding();let xt=u.getDepthInformation(At[0]);xt&&xt.isValid&&xt.texture&&m.init(xt,s.renderState)}if(wt&&wt.includes("camera-access")&&w){t.state.unbindTexture(),u=n.getBinding();for(let xt=0;xt<At.length;xt++){let kt=At[xt].camera;if(kt){let ie=g[kt];ie||(ie=new ir,g[kt]=ie);let ht=u.getCameraImage(kt);ie.sourceTexture=ht}}}}for(let At=0;At<V.length;At++){let Nt=I[At],wt=V[At];Nt!==null&&wt!==void 0&&wt.update(Nt,yt,c||a)}It&&It(dt,yt),yt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:yt}),p=null}let Bt=new Du;Bt.setAnimationLoop(Pt),this.setAnimationLoop=function(dt){It=dt},this.dispose=function(){}}},T_=new me,Hu=new fe;Hu.set(-1,0,0,0,1,0,0,0,1);function w_(i,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function n(m,g){g.color.getRGB(m.fogColor.value,uc(i)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,E,N,C){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),f(m,g),g.isMeshPhysicalMaterial&&d(m,g,C)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),w(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,E,N):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===Re&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===Re&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let E=t.get(g),N=E.envMap,C=E.envMapRotation;N&&(m.envMap.value=N,m.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(C)).transpose(),N.isCubeTexture&&N.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,E,N){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*E,m.scale.value=N*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function f(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function d(m,g,E){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Re&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=E.texture,m.transmissionSamplerSize.value.set(E.width,E.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function w(m,g){let E=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(E.matrixWorld),m.nearDistance.value=E.shadow.camera.near,m.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function E_(i,t,e,n){let s={},r={};function a(E,N){let C=N.program;n.uniformBlockBinding(E,C,s[E.id])}function o(E,N){let C=s[E.id];C===void 0&&(p(E),C=l(E),s[E.id]=C,E.addEventListener("dispose",m));let V=N.program;n.updateUBOMapping(E,V);let I=t.render.frame;r[E.id]!==I&&(c(E),r[E.id]=I)}function l(E){let N=i.createBuffer(),C=E.__size,V=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,N),i.bufferData(i.UNIFORM_BUFFER,C,V),i.bindBuffer(i.UNIFORM_BUFFER,null),N}function c(E){let N=s[E.id],C=E.uniforms,V=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,N);for(let I=0,y=C.length;I<y;I++){let R=C[I];if(Array.isArray(R))for(let H=0,P=R.length;H<P;H++)h(R[H],I,H,V);else h(R,I,0,V)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(E,N,C,V){if(f(E,N,C,V)===!0){let I=E.__offset,y=E.value;if(Array.isArray(y)){let R=0;for(let H=0;H<y.length;H++){let P=y[H],Y=w(P,!0);u(P,E.__data,R),R+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else u(y,E.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,I,E.__data)}}function u(E,N,C){typeof E=="number"||typeof E=="boolean"?N[C]=E:E.isMatrix3?(N[C]=E.elements[0],N[C+1]=E.elements[1],N[C+2]=E.elements[2],N[C+3]=0,N[C+4]=E.elements[3],N[C+5]=E.elements[4],N[C+6]=E.elements[5],N[C+7]=0,N[C+8]=E.elements[6],N[C+9]=E.elements[7],N[C+10]=E.elements[8],N[C+11]=0):ArrayBuffer.isView(E)?N.set(E.subarray(0,N.length-C),C):E.toArray(N,C)}function f(E,N,C,V){let I=E.value,y=N+"_"+C;if(Array.isArray(I)){V[y]===void 0&&(V[y]=[]);let R=V[y],H=!1;for(let P=0;P<I.length;P++)d(I[P],R,P)===!0&&(H=!0);return H}return d(I,V,y)}function d(E,N,C){if(N[C]===void 0)return typeof E=="number"||typeof E=="boolean"?N[C]=E:ArrayBuffer.isView(E)?N[C]=E.slice():N[C]=E.clone(),!0;{let V=N[C];if(typeof E=="number"||typeof E=="boolean"){if(V!==E)return N[C]=E,!0}else{if(ArrayBuffer.isView(E))return!0;if(V.equals(E)===!1)return V.copy(E),!0}}return!1}function p(E){let N=E.uniforms,C=0,V=16;for(let y=0,R=N.length;y<R;y++){let H=Array.isArray(N[y])?N[y]:[N[y]];for(let P=0,Y=H.length;P<Y;P++){let et=H[P],W=Array.isArray(et.value)?et.value:[et.value],Q=Array.isArray(N[y])||Array.isArray(et.value),Z=C;for(let tt=0,ut=W.length;tt<ut;tt++){let st=W[tt],pt=w(st,Q),It=C%V,Pt=It%pt.boundary,Bt=It+Pt;C+=Pt,Bt!==0&&V-Bt<pt.storage&&(C+=V-Bt),tt===0&&(Z=C),C+=pt.storage}let ot=et.type==="int"?Int32Array:et.type==="uint"?Uint32Array:Float32Array;et.__data=new ot((C-Z)/Float32Array.BYTES_PER_ELEMENT),et.__offset=Z}}let I=C%V;return I>0&&(C+=V-I),E.__size=C,E.__cache={},this}function w(E,N){let C={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(C.boundary=4,C.storage=4):E.isVector2?(C.boundary=8,C.storage=8):E.isVector3||E.isColor?(C.boundary=16,C.storage=12):E.isVector4?(C.boundary=16,C.storage=16):E.isMatrix3?(C.boundary=16,C.storage=48):E.isMatrix4?(C.boundary=16,C.storage=64):E.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(E)?(C.boundary=16,C.storage=E.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",E),N===!0&&(C.boundary=16,C.storage=Math.ceil(C.storage/16)*16),C}function m(E){let N=E.target;N.removeEventListener("dispose",m),i.deleteBuffer(s[N.id]),delete s[N.id],delete r[N.id]}function g(){for(let E in s)i.deleteBuffer(s[E]);s={},r={}}return{bind:a,update:o,dispose:g}}var A_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ei=null;function C_(){return ei===null&&(ei=new Ke(A_,16,16,Ni,Hn),ei.name="DFG_LUT",ei.minFilter=yn,ei.magFilter=yn,ei.wrapS=Zn,ei.wrapT=Zn,ei.generateMipmaps=!1,ei.needsUpdate=!0),ei}var gn=class{constructor(t={}){let{canvas:e=jh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:d=bn}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let w=d,m=new Set([ro,so,io]),g=new Set([bn,Vn,Ds,$i,eo,no]),E=new Uint32Array(4),N=new Int32Array(4),C={textures:[],min:[],max:[],resolution:[],intensity:[]},V=null,I=null,y=[],R=[],H=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Qn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,Y=!1,et=null,W=null,Q=null,Z=null;this._outputColorSpace=ze;let ot=0,tt=0,ut=null,st=-1,pt=null,It=new De,Pt=new De,Bt=null,dt=new Jt(0),yt=0,At=e.width,Nt=e.height,wt=1,Ut=null,$t=null,xt=new De(0,0,At,Nt),kt=new De(0,0,At,Nt),ie=!1,ht=new bi,Mt=new Ca,bt=!1,Ct=!1,Tt=new me,Ft=new K,Dt=new De,te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Xt=!1;function zt(){return ut===null?wt:1}let q=n;function ae(A,it){return e.getContext(A,it)}let Ht,ne,Rt,le,Yt,Wt,F,v,J,lt,_,D,U,S,b,L,T,x,M,k,O,$,ct;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",X,!1),e.addEventListener("webglcontextrestored",nt,!1),e.addEventListener("webglcontextcreationerror",z,!1),q===null){let it="webgl2";if(q=ae(it,A),q===null)throw ae(it)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}St()}catch(A){throw e.removeEventListener("webglcontextlost",X,!1),e.removeEventListener("webglcontextrestored",nt,!1),e.removeEventListener("webglcontextcreationerror",z,!1),ce("WebGLRenderer: "+A.message),A}function St(){Ht=new k0(q),Ht.init(),O=new M_(q,Ht),ne=new C0(q,Ht,t,O),Rt=new y_(q,Ht),ne.reversedDepthBuffer&&f&&Rt.buffers.depth.setReversed(!0),W=q.createFramebuffer(),Q=q.createFramebuffer(),Z=q.createFramebuffer(),le=new V0(q),Yt=new r_,Wt=new v_(q,Ht,Rt,Yt,ne,O,le),F=new B0(P),v=new Gd(q),$=new E0(q,v),J=new z0(q,v,le,$),lt=new W0(q,J,v,$,le),x=new H0(q,ne,Wt),b=new R0(Yt),_=new s_(P,F,Ht,ne,$,b),D=new w_(P,Yt),U=new o_,S=new d_(Ht),T=new w0(P,F,Rt,lt,p,l),L=new x_(P,lt,ne),ct=new E_(q,le,ne,Rt),M=new A0(q,Ht,le),k=new G0(q,Ht,le),le.programs=_.programs,P.capabilities=ne,P.extensions=Ht,P.properties=Yt,P.renderLists=U,P.shadowMap=L,P.state=Rt,P.info=le}w!==bn&&(H=new q0(w,e.width,e.height,o,s,r));let G=new wc(P,q);this.xr=G,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){let A=Ht.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ht.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(A){A===void 0||A===wt||(wt=A,this.setSize(At,Nt,!1))},this.getSize=function(A){return A.set(At,Nt)},this.setSize=function(A,it,_t=!0){if(G.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}At=A,Nt=it,e.width=Math.floor(A*wt),e.height=Math.floor(it*wt),_t===!0&&(e.style.width=A+"px",e.style.height=it+"px"),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,A,it)},this.getDrawingBufferSize=function(A){return A.set(At*wt,Nt*wt).floor()},this.setDrawingBufferSize=function(A,it,_t){At=A,Nt=it,wt=_t,e.width=Math.floor(A*_t),e.height=Math.floor(it*_t),H!==null&&H.setSize(e.width,e.height),this.setViewport(0,0,A,it)},this.setEffects=function(A){if(w===bn){ce("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let it=0;it<A.length;it++)if(A[it].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}H.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(It)},this.getViewport=function(A){return A.copy(xt)},this.setViewport=function(A,it,_t,ft){A.isVector4?xt.set(A.x,A.y,A.z,A.w):xt.set(A,it,_t,ft),Rt.viewport(It.copy(xt).multiplyScalar(zt()).round())},this.getScissor=function(A){return A.copy(kt)},this.setScissor=function(A,it,_t,ft){A.isVector4?kt.set(A.x,A.y,A.z,A.w):kt.set(A,it,_t,ft),Rt.scissor(Pt.copy(kt).multiplyScalar(zt()).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(A){Rt.setScissorTest(ie=A)},this.setOpaqueSort=function(A){Ut=A},this.setTransparentSort=function(A){$t=A},this.getClearColor=function(A){return A.copy(T.getClearColor())},this.setClearColor=function(){T.setClearColor(...arguments)},this.getClearAlpha=function(){return T.getClearAlpha()},this.setClearAlpha=function(){T.setClearAlpha(...arguments)},this.clear=function(A=!0,it=!0,_t=!0){let ft=0;if(A){let mt=!1;if(ut!==null){let Gt=ut.texture.format;mt=m.has(Gt)}if(mt){let Gt=ut.texture.type,jt=g.has(Gt),Vt=T.getClearColor(),Zt=T.getClearAlpha(),re=Vt.r,ue=Vt.g,ve=Vt.b;jt?(E[0]=re,E[1]=ue,E[2]=ve,E[3]=Zt,q.clearBufferuiv(q.COLOR,0,E)):(N[0]=re,N[1]=ue,N[2]=ve,N[3]=Zt,q.clearBufferiv(q.COLOR,0,N))}else ft|=q.COLOR_BUFFER_BIT}it&&(ft|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),_t&&(ft|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ft!==0&&q.clear(ft)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),et=A},this.dispose=function(){e.removeEventListener("webglcontextlost",X,!1),e.removeEventListener("webglcontextrestored",nt,!1),e.removeEventListener("webglcontextcreationerror",z,!1),H!==null&&H.dispose(),T.dispose(),U.dispose(),S.dispose(),Wt.dispose(),Yt.dispose(),F.dispose(),lt.dispose(),J.dispose(),$.dispose(),ct.dispose(),_.dispose(),G.dispose(),G.removeEventListener("sessionstart",Et),G.removeEventListener("sessionend",Ot),Kt.stop()};function X(A){A.preventDefault(),oc("WebGLRenderer: Context Lost."),Y=!0}function nt(){oc("WebGLRenderer: Context Restored."),Y=!1;let A=le.autoReset,it=L.enabled,_t=L.autoUpdate,ft=L.needsUpdate,mt=L.type;St(),le.autoReset=A,L.enabled=it,L.autoUpdate=_t,L.needsUpdate=ft,L.type=mt}function z(A){ce("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function rt(A){let it=A.target;it.removeEventListener("dispose",rt),j(it)}function j(A){gt(A),Yt.remove(A)}function gt(A){let it=Yt.get(A).programs;it!==void 0&&(it.forEach(function(_t){_.releaseProgram(_t)}),(A.isShaderMaterial||A.isNodeMaterial)&&_.releaseShaderCache(A))}this.renderBufferDirect=function(A,it,_t,ft,mt,Gt){it===null&&(it=te);let jt=mt.isMesh&&mt.matrixWorld.determinantAffine()<0,Vt=lf(A,it,_t,ft,mt);Rt.setMaterial(ft,jt);let Zt=_t.index,re=1;if(ft.wireframe===!0){if(Zt=J.getWireframeAttribute(_t),Zt===void 0)return;re=2}let ue=_t.drawRange,ve=_t.attributes.position,ee=ue.start*re,ye=(ue.start+ue.count)*re;Gt!==null&&(ee=Math.max(ee,Gt.start*re),ye=Math.min(ye,(Gt.start+Gt.count)*re)),Zt!==null?(ee=Math.max(ee,0),ye=Math.min(ye,Zt.count)):ve!=null&&(ee=Math.max(ee,0),ye=Math.min(ye,ve.count));let We=ye-ee;if(We<0||We===1/0)return;$.setup(mt,ft,Vt,_t,Zt);let Fe,Ie=M;if(Zt!==null&&(Fe=v.get(Zt),Ie=k,Ie.setIndex(Fe)),mt.isMesh)ft.wireframe===!0?(Rt.setLineWidth(ft.wireframeLinewidth*zt()),Ie.setMode(q.LINES)):Ie.setMode(q.TRIANGLES);else if(mt.isLine){let un=ft.linewidth;un===void 0&&(un=1),Rt.setLineWidth(un*zt()),mt.isLineSegments?Ie.setMode(q.LINES):mt.isLineLoop?Ie.setMode(q.LINE_LOOP):Ie.setMode(q.LINE_STRIP)}else mt.isPoints?Ie.setMode(q.POINTS):mt.isSprite&&Ie.setMode(q.TRIANGLES);if(mt.isBatchedMesh)if(Ht.get("WEBGL_multi_draw"))Ie.renderMultiDraw(mt._multiDrawStarts,mt._multiDrawCounts,mt._multiDrawCount);else{let un=mt._multiDrawStarts,Qt=mt._multiDrawCounts,_n=mt._multiDrawCount,we=Zt?v.get(Zt).bytesPerElement:1,Fi=Yt.get(ft).currentProgram.getUniforms();for(let fn=0;fn<_n;fn++)Fi.setValue(q,"_gl_DrawID",fn),Ie.render(un[fn]/we,Qt[fn])}else if(mt.isInstancedMesh)Ie.renderInstances(ee,We,mt.count);else if(_t.isInstancedBufferGeometry){let un=_t._maxInstanceCount!==void 0?_t._maxInstanceCount:1/0,Qt=Math.min(_t.instanceCount,un);Ie.renderInstances(ee,We,Qt)}else Ie.render(ee,We)};function B(A,it,_t,ft){et!==null&&A.isNodeMaterial&&et.setObject(ft,A),bt===!0&&b.setState(A,_t,!1),A.transparent===!0&&A.side===Xe&&A.forceSinglePass===!1?(A.side=Re,A.needsUpdate=!0,Wn(A,it,ft),A.side=Li,A.needsUpdate=!0,Wn(A,it,ft),A.side=Xe):Wn(A,it,ft)}this.compile=function(A,it,_t=null){_t===null&&(_t=A),et!==null&&et.renderStart(A,it,_t),I=S.get(_t),I.init(it),R.push(I),_t.traverseVisible(function(mt){mt.isLight&&mt.layers.test(it.layers)&&(I.pushLight(mt),mt.castShadow&&I.pushShadow(mt))}),A!==_t&&A.traverseVisible(function(mt){mt.isLight&&mt.layers.test(it.layers)&&(I.pushLight(mt),mt.castShadow&&I.pushShadow(mt))}),I.setupLights(),et!==null&&et.updateLights(I.state.lightsArray),Ct=this.localClippingEnabled,bt=b.init(this.clippingPlanes,Ct),bt===!0&&b.setGlobalState(this.clippingPlanes,it),et!==null&&L.render(I.state.shadowsArray,_t,it);let ft=new Set;return A.traverse(function(mt){if(!(mt.isMesh||mt.isPoints||mt.isLine||mt.isSprite))return;let Gt=mt.material;if(Gt)if(Array.isArray(Gt))for(let jt=0;jt<Gt.length;jt++){let Vt=Gt[jt];B(Vt,_t,it,mt),ft.add(Vt)}else B(Gt,_t,it,mt),ft.add(Gt)}),I=R.pop(),et!==null&&et.renderEnd(),ft},this.compileAsync=function(A,it,_t=null){let ft=this.compile(A,it,_t);return new Promise(mt=>{function Gt(){if(ft.forEach(function(jt){let Zt=Yt.get(jt).currentProgram;(Zt===void 0||Zt.isReady())&&ft.delete(jt)}),ft.size===0){mt(A);return}setTimeout(Gt,10)}Ht.get("KHR_parallel_shader_compile")!==null?Gt():setTimeout(Gt,10)})};let at=null;function vt(A){at&&at(A)}function Et(){Kt.stop()}function Ot(){Kt.start()}let Kt=new Du;Kt.setAnimationLoop(vt),typeof self<"u"&&Kt.setContext(self),this.setAnimationLoop=function(A){at=A,G.setAnimationLoop(A),A===null?Kt.stop():Kt.start()},G.addEventListener("sessionstart",Et),G.addEventListener("sessionend",Ot),this.render=function(A,it){if(it!==void 0&&it.isCamera!==!0){ce("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;et!==null&&et.renderStart(A,it);let _t=G.enabled===!0&&G.isPresenting===!0,ft=H!==null&&(ut===null||_t)&&H.begin(P,ut);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),it.parent===null&&it.matrixWorldAutoUpdate===!0&&it.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(H===null||H.isCompositing()===!1)&&(G.cameraAutoUpdate===!0&&G.updateCamera(it),it=G.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,it,ut),I=S.get(A,R.length),I.init(it),I.state.textureUnits=Wt.getTextureUnits(),R.push(I),Tt.multiplyMatrices(it.projectionMatrix,it.matrixWorldInverse),it.isArrayCamera?Mt.setFromArrayCamera(it):ht.setFromProjectionMatrix(Tt,Dn,it.reversedDepth),Ct=this.localClippingEnabled,bt=b.init(this.clippingPlanes,Ct),V=U.get(A,y.length),V.init(),y.push(V),this.info.render.frame++,G.enabled===!0&&G.isPresenting===!0){let jt=P.xr.getDepthSensingMesh();jt!==null&&se(jt,it,-1/0,P.sortObjects)}se(A,it,0,P.sortObjects),V.finish(),et!==null&&et.updateLights(I.state.lightsArray),P.sortObjects===!0&&V.sort(Ut,$t),Xt=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,Xt&&T.addToRenderList(V,A),this.info.autoReset===!0&&this.info.reset(),bt===!0&&b.beginShadows();let mt=I.state.shadowsArray;if(L.render(mt,A,it),bt===!0&&b.endShadows(),(ft&&H.hasRenderPass())===!1){let jt=V.opaque,Vt=V.transmissive;if(I.setupLights(),it.isArrayCamera){let Zt=it.cameras;if(Vt.length>0)for(let re=0,ue=Zt.length;re<ue;re++){let ve=Zt[re];pe(jt,Vt,A,ve)}Xt&&T.render(A);for(let re=0,ue=Zt.length;re<ue;re++){let ve=Zt[re];Te(V,A,ve,ve.viewport)}}else Vt.length>0&&pe(jt,Vt,A,it),Xt&&T.render(A),Te(V,A,it)}ut!==null&&tt===0&&(Wt.updateMultisampleRenderTarget(ut),Wt.updateRenderTargetMipmap(ut)),ft&&H.end(P),A.isScene===!0&&A.onAfterRender(P,A,it),$.resetDefaultState(),st=-1,pt=null,R.pop(),R.length>0?(I=R[R.length-1],Wt.setTextureUnits(I.state.textureUnits),bt===!0&&b.setGlobalState(P.clippingPlanes,I.state.camera)):I=null,y.pop(),y.length>0?V=y[y.length-1]:V=null,et!==null&&et.renderEnd()};function se(A,it,_t,ft){if(A.visible===!1)return;if(A.layers.test(it.layers)){if(A.isGroup)_t=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(it);else if(A.isLight)I.pushLight(A),A.castShadow&&I.pushShadow(A);else if(A.isSprite){let jt=it.isArrayCamera?Mt:ht;if(!A.frustumCulled||A.intersectsFrustum(jt)){ft&&Dt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Tt);let Vt=lt.update(A),Zt=A.material;Zt.visible&&V.push(A,Vt,Zt,_t,Dt.z,null,it)}}else if(A.isMesh||A.isLine||A.isPoints){let jt=it.isArrayCamera?Mt:ht;if(!A.frustumCulled||A.intersectsFrustum(jt)){let Vt=lt.update(A),Zt=A.material;if(ft&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Dt.copy(A.boundingSphere.center)):(Vt.boundingSphere===null&&Vt.computeBoundingSphere(),Dt.copy(Vt.boundingSphere.center)),Dt.applyMatrix4(A.matrixWorld).applyMatrix4(Tt)),Array.isArray(Zt)){let re=Vt.groups;for(let ue=0,ve=re.length;ue<ve;ue++){let ee=re[ue],ye=Zt[ee.materialIndex];ye&&ye.visible&&V.push(A,Vt,ye,_t,Dt.z,ee,it)}}else Zt.visible&&V.push(A,Vt,Zt,_t,Dt.z,null,it)}}}let Gt=A.children;for(let jt=0,Vt=Gt.length;jt<Vt;jt++)se(Gt[jt],it,_t,ft)}function Te(A,it,_t,ft){let{opaque:mt,transmissive:Gt,transparent:jt}=A;I.setupLightsView(_t),bt===!0&&b.setGlobalState(P.clippingPlanes,_t),ft&&Rt.viewport(It.copy(ft)),mt.length>0&&Ue(mt,it,_t),Gt.length>0&&Ue(Gt,it,_t),jt.length>0&&Ue(jt,it,_t),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function pe(A,it,_t,ft){if((_t.isScene===!0?_t.overrideMaterial:null)!==null)return;if(I.state.transmissionRenderTarget[ft.id]===void 0){let ee=Ht.has("EXT_color_buffer_half_float")||Ht.has("EXT_color_buffer_float");I.state.transmissionRenderTarget[ft.id]=new An(1,1,{generateMipmaps:!0,type:ee?Hn:bn,minFilter:Ji,samples:Math.max(4,ne.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Me.workingColorSpace})}let Gt=I.state.transmissionRenderTarget[ft.id],jt=ft.viewport||It;Gt.setSize(jt.z*P.transmissionResolutionScale,jt.w*P.transmissionResolutionScale);let Vt=P.getRenderTarget(),Zt=P.getActiveCubeFace(),re=P.getActiveMipmapLevel();P.setRenderTarget(Gt),P.getClearColor(dt),yt=P.getClearAlpha(),yt<1&&P.setClearColor(16777215,.5),P.clear(),Xt&&T.render(_t);let ue=P.toneMapping;P.toneMapping=Qn;let ve=ft.viewport;if(ft.viewport!==void 0&&(ft.viewport=void 0),I.setupLightsView(ft),bt===!0&&b.setGlobalState(P.clippingPlanes,ft),Ue(A,_t,ft),Wt.updateMultisampleRenderTarget(Gt),Wt.updateRenderTargetMipmap(Gt),Ht.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let ye=0,We=it.length;ye<We;ye++){let Fe=it[ye],{object:Ie,geometry:un,material:Qt,group:_n}=Fe;if(Qt.side===Xe&&Ie.layers.test(ft.layers)){let we=Qt.side;Qt.side=Re,Qt.needsUpdate=!0,je(Ie,_t,ft,un,Qt,_n),Qt.side=we,Qt.needsUpdate=!0,ee=!0}}ee===!0&&(Wt.updateMultisampleRenderTarget(Gt),Wt.updateRenderTargetMipmap(Gt))}P.setRenderTarget(Vt,Zt,re),P.setClearColor(dt,yt),ve!==void 0&&(ft.viewport=ve),P.toneMapping=ue}function Ue(A,it,_t){let ft=it.isScene===!0?it.overrideMaterial:null;for(let mt=0,Gt=A.length;mt<Gt;mt++){let jt=A[mt],{object:Vt,geometry:Zt,group:re}=jt,ue=jt.material;ue.allowOverride===!0&&ft!==null&&(ue=ft),Vt.layers.test(_t.layers)&&je(Vt,it,_t,Zt,ue,re)}}function je(A,it,_t,ft,mt,Gt){et!==null&&mt.isNodeMaterial&&et.setObject(A,mt),A.onBeforeRender(P,it,_t,ft,mt,Gt),A.modelViewMatrix.multiplyMatrices(_t.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),mt.onBeforeRender(P,it,_t,ft,A,Gt),mt.transparent===!0&&mt.side===Xe&&mt.forceSinglePass===!1?(mt.side=Re,mt.needsUpdate=!0,P.renderBufferDirect(_t,it,ft,mt,A,Gt),mt.side=Li,mt.needsUpdate=!0,P.renderBufferDirect(_t,it,ft,mt,A,Gt),mt.side=Xe):P.renderBufferDirect(_t,it,ft,mt,A,Gt),A.onAfterRender(P,it,_t,ft,mt,Gt)}function Ui(A){let it=0;for(let _t of A)_t.texture!==null&&it++;return it}function Wn(A,it,_t){it.isScene!==!0&&(it=te);let ft=Yt.get(A),mt=I.state.lights,Gt=I.state.shadowsArray,jt=mt.state.version,Vt=_.getParameters(A,mt.state,Gt,it,_t,I.state.lightProbeGridArray),Zt=_.getProgramCacheKey(Vt),re=ft.programs;ft.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?it.environment:null,ft.fog=it.fog;let ue=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ft.envMap=F.get(A.envMap||ft.environment,ue),ft.envMapRotation=ft.environment!==null&&A.envMap===null?it.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",rt),re=new Map,ft.programs=re,ft.programVariants=new Map);let ve=re.get(Zt);if(ve!==void 0){if(ft.currentProgram===ve&&ft.lightsStateVersion===jt)return Rc(A,Vt),ve}else Vt.uniforms=_.getUniforms(A),et!==null&&A.isNodeMaterial&&et.build(A,_t,Vt),A.onBeforeCompile(Vt,P),ve=_.acquireProgram(Vt,Zt),re.set(Zt,ve),ft.uniforms=Vt.uniforms;let ee=ft.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ee.clippingPlanes=b.uniform),Rc(A,Vt),ft.needsLights=hf(A),ft.lightsStateVersion=jt,ft.needsLights&&(ee.ambientLightColor.value=mt.state.ambient,ee.sunLights.value=mt.state.sun,ee.sunLightShadows.value=mt.state.sunShadow,ee.directionalLights.value=mt.state.directional,ee.directionalLightShadows.value=mt.state.directionalShadow,ee.spotLights.value=mt.state.spot,ee.spotLightShadows.value=mt.state.spotShadow,ee.rectAreaLights.value=mt.state.rectArea,ee.ltc_1.value=mt.state.rectAreaLTC1,ee.ltc_2.value=mt.state.rectAreaLTC2,ee.pointLights.value=mt.state.point,ee.pointLightShadows.value=mt.state.pointShadow,ee.hemisphereLights.value=mt.state.hemi,ee.sunShadowMatrix.value=mt.state.sunShadowMatrix,ee.sunShadowCascade.value=mt.state.sunShadowCascade,ee.directionalShadowMatrix.value=mt.state.directionalShadowMatrix,ee.spotLightMatrix.value=mt.state.spotLightMatrix,ee.spotLightMap.value=mt.state.spotLightMap,ee.pointShadowMatrix.value=mt.state.pointShadowMatrix),ft.numLightProbeGrids=Ui(I.state.lightProbeGridArray),ft.currentProgram=ve,ft.uniformsList=null,ve}function Os(A,it,_t,ft,mt){let Gt=Yt.get(A),jt=Gt.currentProgram.id+","+ft+","+mt,Vt=Gt.programVariants.get(jt);return Vt===void 0?(Vt=Wn(A,it,_t),Gt.programVariants.set(jt,Vt)):(Gt.currentProgram=Vt,Gt.uniformsList=null,Gt.outputColorSpace=ft,Gt.toneMapping=mt),Vt}function Lr(A){if(A.uniformsList===null){let it=A.currentProgram.getUniforms();A.uniformsList=Ns.seqWithValue(it.seq,A.uniforms)}return A.uniformsList}function Rc(A,it){let _t=Yt.get(A);_t.outputColorSpace=it.outputColorSpace,_t.batching=it.batching,_t.batchingColor=it.batchingColor,_t.instancing=it.instancing,_t.instancingColor=it.instancingColor,_t.instancingMorph=it.instancingMorph,_t.skinning=it.skinning,_t.morphTargets=it.morphTargets,_t.morphNormals=it.morphNormals,_t.morphColors=it.morphColors,_t.morphTargetsCount=it.morphTargetsCount,_t.numClippingPlanes=it.numClippingPlanes,_t.numIntersection=it.numClipIntersection,_t.vertexAlphas=it.vertexAlphas,_t.vertexTangents=it.vertexTangents,_t.toneMapping=it.toneMapping}function lf(A,it,_t,ft,mt){it.isScene!==!0&&(it=te),Wt.resetTextureUnits();let Gt=it.fog,jt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial?it.environment:null,Vt=ut===null?P.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Me.workingColorSpace,Zt=ft.isMeshStandardMaterial||ft.isMeshLambertMaterial&&!ft.envMap||ft.isMeshPhongMaterial&&!ft.envMap,re=F.get(ft.envMap||jt,Zt),ue=ft.vertexColors===!0&&!!_t.attributes.color&&_t.attributes.color.itemSize===4,ve=!!_t.attributes.tangent&&(!!ft.normalMap||ft.anisotropy>0),ee=!!_t.morphAttributes.position,ye=!!_t.morphAttributes.normal,We=!!_t.morphAttributes.color,Fe=Qn;ft.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(Fe=P.toneMapping);let Ie=_t.morphAttributes.position||_t.morphAttributes.normal||_t.morphAttributes.color,un=Ie!==void 0?Ie.length:0,Qt=Yt.get(ft),_n=I.state.lights;if(bt===!0&&(Ct===!0||A!==pt)){let Oe=A===pt&&ft.id===st;b.setState(ft,A,Oe)}let we=!1,Fi=!1;ft.version===Qt.__version?Qt.needsLights&&Qt.lightsStateVersion!==_n.state.version||mt.isBatchedMesh&&Qt.batching===!1||!mt.isBatchedMesh&&Qt.batching===!0||mt.isBatchedMesh&&Qt.batchingColor===!0&&mt._colorsTexture===null||mt.isBatchedMesh&&Qt.batchingColor===!1&&mt._colorsTexture!==null||mt.isInstancedMesh&&Qt.instancing===!1||!mt.isInstancedMesh&&Qt.instancing===!0||mt.isSkinnedMesh&&Qt.skinning===!1||!mt.isSkinnedMesh&&Qt.skinning===!0||mt.isInstancedMesh&&Qt.instancingColor===!0&&mt.instanceColor===null||mt.isInstancedMesh&&Qt.instancingColor===!1&&mt.instanceColor!==null||mt.isInstancedMesh&&Qt.instancingMorph===!0&&mt.morphTexture===null||mt.isInstancedMesh&&Qt.instancingMorph===!1&&mt.morphTexture!==null||Qt.envMap!==re||ft.fog===!0&&Qt.fog!==Gt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==b.numPlanes||Qt.numIntersection!==b.numIntersection)||Qt.vertexAlphas!==ue||Qt.vertexTangents!==ve||Qt.morphTargets!==ee||Qt.morphNormals!==ye||Qt.morphColors!==We||Qt.morphTargetsCount!==un||Qt.numLightProbeGrids!==Ui(I.state.lightProbeGridArray)?we=!0:(Qt.outputColorSpace!==Vt||Qt.toneMapping!==Fe)&&(Fi=!0):(we=!0,Qt.__version=ft.version);let fn=Qt.currentProgram;(we===!0||Fi===!0)&&(fn=Fi===!0?Os(ft,it,mt,Vt,Fe):Wn(ft,it,mt),et&&ft.isNodeMaterial&&et.onUpdateProgram(ft,fn,Qt));let Dr=!1,_i=!1,Oi=!1,Se=fn.getUniforms(),rn=Qt.uniforms;if(Rt.useProgram(fn.program)&&(Dr=!0,_i=!0,Oi=!0),ft.id!==st&&(st=ft.id,_i=!0),Dr||pt!==A){Rt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Se.setValue(q,"projectionMatrix",A.projectionMatrix),Se.setValue(q,"viewMatrix",A.matrixWorldInverse);let Qe=Se.map.cameraPosition;Qe!==void 0&&Qe.setValue(q,Ft.setFromMatrixPosition(A.matrixWorld)),ne.logarithmicDepthBuffer&&Se.setValue(q,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ft.isMeshPhongMaterial||ft.isMeshToonMaterial||ft.isMeshLambertMaterial||ft.isMeshBasicMaterial||ft.isMeshStandardMaterial||ft.isShaderMaterial)&&Se.setValue(q,"isOrthographic",A.isOrthographicCamera===!0),pt!==A&&(pt=A,_i=!0,Oi=!0)}if(Qt.needsLights&&(_n.state.sunShadowMap.length>0&&Se.setValue(q,"sunShadowMap",_n.state.sunShadowMap,Wt),_n.state.directionalShadowMap.length>0&&Se.setValue(q,"directionalShadowMap",_n.state.directionalShadowMap,Wt),_n.state.spotShadowMap.length>0&&Se.setValue(q,"spotShadowMap",_n.state.spotShadowMap,Wt),_n.state.pointShadowMap.length>0&&Se.setValue(q,"pointShadowMap",_n.state.pointShadowMap,Wt)),mt.isSkinnedMesh){Se.setOptional(q,mt,"bindMatrix"),Se.setOptional(q,mt,"bindMatrixInverse");let Oe=mt.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),Se.setValue(q,"boneTexture",Oe.boneTexture,Wt))}mt.isBatchedMesh&&(Se.setOptional(q,mt,"batchingTexture"),Se.setValue(q,"batchingTexture",mt._matricesTexture,Wt),Se.setOptional(q,mt,"batchingIdTexture"),Se.setValue(q,"batchingIdTexture",mt._indirectTexture,Wt),Se.setOptional(q,mt,"batchingColorTexture"),mt._colorsTexture!==null&&Se.setValue(q,"batchingColorTexture",mt._colorsTexture,Wt));let Un=_t.morphAttributes;if((Un.position!==void 0||Un.normal!==void 0||Un.color!==void 0)&&x.update(mt,_t,fn),(_i||Qt.receiveShadow!==mt.receiveShadow)&&(Qt.receiveShadow=mt.receiveShadow,Se.setValue(q,"receiveShadow",mt.receiveShadow)),(ft.isMeshStandardMaterial||ft.isMeshLambertMaterial||ft.isMeshPhongMaterial)&&ft.envMap===null&&it.environment!==null&&(rn.envMapIntensity.value=it.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=C_()),_i){if(Se.setValue(q,"toneMappingExposure",P.toneMappingExposure),Qt.needsLights&&cf(rn,Oi),Gt&&ft.fog===!0&&D.refreshFogUniforms(rn,Gt),D.refreshMaterialUniforms(rn,ft,wt,Nt,I.state.transmissionRenderTarget[A.id]),Qt.needsLights&&Qt.numLightProbeGrids>0){let Oe=C,Qe=0;for(let Xn of I.state.lightProbeGridArray)Xn.texture!==null&&(Oe.textures[Qe]=Xn.texture,Oe.min[Qe]=Xn.boundingBox.min,Oe.max[Qe]=Xn.boundingBox.max,Oe.resolution[Qe]=Xn.resolution,Oe.intensity[Qe]=Xn.intensity,Qe++);for(let Xn in Oe)Oe[Xn].length=Qe;rn.probesSH.value=Oe.textures,rn.probesMin.value=Oe.min,rn.probesMax.value=Oe.max,rn.probesResolution.value=Oe.resolution,rn.probesIntensity.value=Oe.intensity}Ns.upload(q,Lr(Qt),rn,Wt)}if(ft.isShaderMaterial&&ft.uniformsNeedUpdate===!0&&(Ns.upload(q,Lr(Qt),rn,Wt),ft.uniformsNeedUpdate=!1),ft.isSpriteMaterial&&Se.setValue(q,"center",mt.center),Se.setValue(q,"modelViewMatrix",mt.modelViewMatrix),Se.setValue(q,"normalMatrix",mt.normalMatrix),Se.setValue(q,"modelMatrix",mt.matrixWorld),ft.uniformsGroups!==void 0){let Oe=ft.uniformsGroups;for(let Qe=0,Xn=Oe.length;Qe<Xn;Qe++){let Ic=Oe[Qe];ct.update(Ic,fn),ct.bind(Ic,fn)}}return fn}function cf(A,it){A.ambientLightColor.needsUpdate=it,A.sunLights.needsUpdate=it,A.sunLightShadows.needsUpdate=it,A.directionalLights.needsUpdate=it,A.directionalLightShadows.needsUpdate=it,A.pointLights.needsUpdate=it,A.pointLightShadows.needsUpdate=it,A.spotLights.needsUpdate=it,A.spotLightShadows.needsUpdate=it,A.rectAreaLights.needsUpdate=it,A.hemisphereLights.needsUpdate=it}function hf(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return ot},this.getActiveMipmapLevel=function(){return tt},this.getRenderTarget=function(){return ut},this.setRenderTargetTextures=function(A,it,_t){let ft=Yt.get(A);ft.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ft.__autoAllocateDepthBuffer===!1&&(ft.__useRenderToTexture=!1),Yt.get(A.texture).__webglTexture=it,Yt.get(A.depthTexture).__webglTexture=ft.__autoAllocateDepthBuffer?void 0:_t,ft.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,it){let _t=Yt.get(A);_t.__webglFramebuffer=it,_t.__useDefaultFramebuffer=it===void 0},this.setRenderTarget=function(A,it=0,_t=0){ut=A,ot=it,tt=_t;let ft=null,mt=!1,Gt=!1;if(A){let Vt=Yt.get(A);if(Vt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(q.FRAMEBUFFER,Vt.__webglFramebuffer),It.copy(A.viewport),Pt.copy(A.scissor),Bt=A.scissorTest,Rt.viewport(It),Rt.scissor(Pt),Rt.setScissorTest(Bt),st=-1;return}else if(Vt.__webglFramebuffer===void 0)Wt.setupRenderTarget(A);else if(Vt.__hasExternalTextures)Wt.rebindTextures(A,Yt.get(A.texture).__webglTexture,Yt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let ue=A.depthTexture;if(Vt.__boundDepthTexture!==ue){if(ue!==null&&Yt.has(ue)&&(A.width!==ue.image.width||A.height!==ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Wt.setupDepthRenderbuffer(A)}}let Zt=A.texture;(Zt.isData3DTexture||Zt.isDataArrayTexture||Zt.isCompressedArrayTexture)&&(Gt=!0);let re=Yt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(re[it])?ft=re[it][_t]:ft=re[it],mt=!0):A.samples>0&&Wt.useMultisampledRTT(A)===!1?ft=Yt.get(A).__webglMultisampledFramebuffer:Array.isArray(re)?ft=re[_t]:ft=re,It.copy(A.viewport),Pt.copy(A.scissor),Bt=A.scissorTest}else It.copy(xt).multiplyScalar(wt).round(),Pt.copy(kt).multiplyScalar(wt).round(),Bt=ie;if(_t!==0&&(ft=W),Rt.bindFramebuffer(q.FRAMEBUFFER,ft)&&Rt.drawBuffers(A,ft),Rt.viewport(It),Rt.scissor(Pt),Rt.setScissorTest(Bt),mt){let Vt=Yt.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+it,Vt.__webglTexture,_t)}else if(Gt){let Vt=it;for(let Zt=0;Zt<A.textures.length;Zt++){let re=Yt.get(A.textures[Zt]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Zt,re.__webglTexture,_t,Vt)}}else if(A!==null&&_t!==0){let Vt=Yt.get(A.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Vt.__webglTexture,_t)}st=-1};function Pc(A){let it=Yt.get(A);return(it.__readFormat!==A.format||it.__readType!==A.type)&&(it.__readFormat=A.format,it.__readType=A.type,it.__formatReadable=ne.textureFormatReadable(A.format),it.__typeReadable=ne.textureTypeReadable(A.type)),it}this.readRenderTargetPixels=function(A,it,_t,ft,mt,Gt,jt,Vt=0){if(!(A&&A.isWebGLRenderTarget)){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Zt=Yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&jt!==void 0&&(Zt=Zt[jt]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt){let re=Rt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,Zt);try{let ue=A.textures[Vt],ve=ue.format,ee=ue.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Vt);let ye=Pc(ue);if(ye.__formatReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ye.__typeReadable===!1){ce("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}it>=0&&it<=A.width-ft&&_t>=0&&_t<=A.height-mt&&q.readPixels(it,_t,ft,mt,O.convert(ve),O.convert(ee),Gt)}finally{Rt.bindFramebuffer(q.READ_FRAMEBUFFER,re)}}},this.readRenderTargetPixelsAsync=async function(A,it,_t,ft,mt,Gt,jt,Vt=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Zt=Yt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&jt!==void 0&&(Zt=Zt[jt]),Array.isArray(Zt)&&(Zt=Zt[0]),Zt)if(it>=0&&it<=A.width-ft&&_t>=0&&_t<=A.height-mt){let re=Rt.getBoundFramebuffer(q.READ_FRAMEBUFFER);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,Zt);let ue=A.textures[Vt],ve=ue.format,ee=ue.type;A.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Vt);let ye=Pc(ue);if(ye.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ye.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let We=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,We),q.bufferData(q.PIXEL_PACK_BUFFER,Gt.byteLength,q.STREAM_READ),q.readPixels(it,_t,ft,mt,O.convert(ve),O.convert(ee),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(q.READ_FRAMEBUFFER,re);let Fe=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await tu(q,Fe,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,We),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Gt),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(We),q.deleteSync(Fe),Gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,it=null,_t=0){let ft=Math.pow(2,-_t),mt=Math.floor(A.image.width*ft),Gt=Math.floor(A.image.height*ft),jt=it!==null?it.x:0,Vt=it!==null?it.y:0;Wt.setTexture2D(A,0),Rt.activeTexture(q.TEXTURE0),q.copyTexSubImage2D(q.TEXTURE_2D,_t,0,0,jt,Vt,mt,Gt),Rt.unbindTexture()},this.copyTextureToTexture=function(A,it,_t=null,ft=null,mt=0,Gt=0){let jt,Vt,Zt,re,ue,ve,ee,ye,We,Fe=A.isCompressedTexture?A.mipmaps[Gt]:A.image;if(_t!==null)jt=_t.max.x-_t.min.x,Vt=_t.max.y-_t.min.y,Zt=_t.isBox3?_t.max.z-_t.min.z:1,re=_t.min.x,ue=_t.min.y,ve=_t.isBox3?_t.min.z:0;else{let Se=Math.pow(2,-mt);jt=Math.floor(A.width*Se),Vt=Math.floor(A.height*Se),A.isDataArrayTexture?Zt=Fe.depth:A.isData3DTexture?Zt=Math.floor(Fe.depth*Se):Zt=1,re=0,ue=0,ve=0}ft!==null?(ee=ft.x,ye=ft.y,We=ft.z):(ee=0,ye=0,We=0);let Ie=O.convert(it.format),un=O.convert(it.type),Qt;it.isData3DTexture?(Wt.setTexture3D(it,0),Qt=q.TEXTURE_3D):it.isDataArrayTexture||it.isCompressedArrayTexture?(Wt.setTexture2DArray(it,0),Qt=q.TEXTURE_2D_ARRAY):(Wt.setTexture2D(it,0),Qt=q.TEXTURE_2D),Rt.activeTexture(q.TEXTURE0),Rt.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,it.flipY),Rt.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,it.premultiplyAlpha),Rt.pixelStorei(q.UNPACK_ALIGNMENT,it.unpackAlignment);let _n=Rt.getParameter(q.UNPACK_ROW_LENGTH),we=Rt.getParameter(q.UNPACK_IMAGE_HEIGHT),Fi=Rt.getParameter(q.UNPACK_SKIP_PIXELS),fn=Rt.getParameter(q.UNPACK_SKIP_ROWS),Dr=Rt.getParameter(q.UNPACK_SKIP_IMAGES);Rt.pixelStorei(q.UNPACK_ROW_LENGTH,Fe.width),Rt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Fe.height),Rt.pixelStorei(q.UNPACK_SKIP_PIXELS,re),Rt.pixelStorei(q.UNPACK_SKIP_ROWS,ue),Rt.pixelStorei(q.UNPACK_SKIP_IMAGES,ve);let _i=A.isDataArrayTexture||A.isData3DTexture,Oi=it.isDataArrayTexture||it.isData3DTexture;if(A.isDepthTexture){let Se=Yt.get(A),rn=Yt.get(it),Un=Yt.get(Se.__renderTarget),Oe=Yt.get(rn.__renderTarget);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,Un.__webglFramebuffer),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Oe.__webglFramebuffer);for(let Qe=0;Qe<Zt;Qe++)_i&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Yt.get(A).__webglTexture,mt,ve+Qe),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Yt.get(it).__webglTexture,Gt,We+Qe)),q.blitFramebuffer(re,ue,re+jt,ue+Vt,ee,ye,ee+jt,ye+Vt,q.DEPTH_BUFFER_BIT,q.NEAREST);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(mt!==0||A.isRenderTargetTexture||Yt.has(A)){let Se=Yt.get(A),rn=Yt.get(it);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,Q),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,Z);for(let Un=0;Un<Zt;Un++)_i?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Se.__webglTexture,mt,ve+Un):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Se.__webglTexture,mt),Oi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,rn.__webglTexture,Gt,We+Un):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,rn.__webglTexture,Gt),mt!==0?q.blitFramebuffer(re,ue,re+jt,ue+Vt,ee,ye,ee+jt,ye+Vt,q.COLOR_BUFFER_BIT,q.NEAREST):Oi?q.copyTexSubImage3D(Qt,Gt,ee,ye,We+Un,re,ue,jt,Vt):q.copyTexSubImage2D(Qt,Gt,ee,ye,re,ue,jt,Vt);Rt.bindFramebuffer(q.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else Oi?A.isDataTexture||A.isData3DTexture?q.texSubImage3D(Qt,Gt,ee,ye,We,jt,Vt,Zt,Ie,un,Fe.data):it.isCompressedArrayTexture?q.compressedTexSubImage3D(Qt,Gt,ee,ye,We,Fe.width,Fe.height,Zt,Ie,Fe.data):q.texSubImage3D(Qt,Gt,ee,ye,We,jt,Vt,Zt,Ie,un,Fe):A.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Gt,ee,ye,jt,Vt,Ie,un,Fe.data):A.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Gt,ee,ye,Fe.width,Fe.height,Ie,Fe.data):q.texSubImage2D(q.TEXTURE_2D,Gt,ee,ye,jt,Vt,Ie,un,Fe);Rt.pixelStorei(q.UNPACK_ROW_LENGTH,_n),Rt.pixelStorei(q.UNPACK_IMAGE_HEIGHT,we),Rt.pixelStorei(q.UNPACK_SKIP_PIXELS,Fi),Rt.pixelStorei(q.UNPACK_SKIP_ROWS,fn),Rt.pixelStorei(q.UNPACK_SKIP_IMAGES,Dr),Gt===0&&it.generateMipmaps===!0&&it.mipmapsAutoUpdate===!0&&q.generateMipmap(Qt),Rt.unbindTexture()},this.initRenderTarget=function(A){Yt.get(A).__webglFramebuffer===void 0&&Wt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Wt.setTextureCube(A,0):A.isData3DTexture?Wt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Wt.setTexture2DArray(A,0):Wt.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){ot=0,tt=0,ut=null,Rt.reset(),$.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Me._getDrawingBufferColorSpace(t),e.unpackColorSpace=Me._getUnpackColorSpace()}};var Wu={type:"change"},Ac={type:"start"},qu={type:"end"},qo=new Si,Xu=new xn,R_=Math.cos(70*Bo.DEG2RAD),sn=new K,Tn=2*Math.PI,Ee={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Ec=1e-6,ii=class extends _r{constructor(t,e=null){super(t,e),this.state=Ee.NONE,this.target=new K,this.cursor=new K,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Pi.ROTATE,MIDDLE:Pi.DOLLY,RIGHT:Pi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new K,this._lastQuaternion=new ke,this._lastTargetPosition=new K,this._quat=new ke().setFromUnitVectors(t.up,new K(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ps,this._sphericalDelta=new Ps,this._scale=1,this._panOffset=new K,this._rotateStart=new Lt,this._rotateEnd=new Lt,this._rotateDelta=new Lt,this._panStart=new Lt,this._panEnd=new Lt,this._panDelta=new Lt,this._dollyStart=new Lt,this._dollyEnd=new Lt,this._dollyDelta=new Lt,this._dollyDirection=new K,this._mouse=new Lt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=I_.bind(this),this._onPointerDown=P_.bind(this),this._onPointerUp=L_.bind(this),this._onContextMenu=k_.bind(this),this._onMouseWheel=U_.bind(this),this._onKeyDown=F_.bind(this),this._onTouchStart=O_.bind(this),this._onTouchMove=B_.bind(this),this._onMouseDown=D_.bind(this),this._onMouseMove=N_.bind(this),this._interceptControlDown=z_.bind(this),this._interceptControlUp=G_.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Ee.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Wu),this.update(),this.state=Ee.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;sn.copy(e).sub(this.target),sn.applyQuaternion(this._quat),this._spherical.setFromVector3(sn),this.autoRotate&&this.state===Ee.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Tn:n>Math.PI&&(n-=Tn),s<-Math.PI?s+=Tn:s>Math.PI&&(s-=Tn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(sn.setFromSpherical(this._spherical),sn.applyQuaternion(this._quatInverse),e.copy(this.target).add(sn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=sn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new K(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new K(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=sn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(qo.origin.copy(this.object.position),qo.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(qo.direction))<R_?this.object.lookAt(this.target):(Xu.setFromNormalAndCoplanarPoint(this.object.up,this.target),qo.intersectPlane(Xu,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Ec||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Ec||this._lastTargetPosition.distanceToSquared(this.target)>Ec?(this.dispatchEvent(Wu),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Tn/60*this.autoRotateSpeed*t:Tn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){sn.setFromMatrixColumn(e,0),sn.multiplyScalar(-t),this._panOffset.add(sn)}_panUp(t,e){this.screenSpacePanning===!0?sn.setFromMatrixColumn(e,1):(sn.setFromMatrixColumn(e,0),sn.crossVectors(this.object.up,sn)),sn.multiplyScalar(t),this._panOffset.add(sn)}_pan(t,e){let n=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;sn.copy(s).sub(this.target);let r=sn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,a=n.width,o=n.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Tn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Tn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Tn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new Lt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function P_(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function I_(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function L_(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qu),this.state=Ee.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function D_(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Pi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Ee.DOLLY;break;case Pi.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}break;case Pi.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Ee.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Ee.PAN}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(Ac)}function N_(i){switch(this.state){case Ee.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Ee.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Ee.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function U_(i){this.enabled===!1||this.enableZoom===!1||this.state!==Ee.NONE||(i.preventDefault(),this.dispatchEvent(Ac),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(qu))}function F_(i){this.enabled!==!1&&this._handleKeyDown(i)}function O_(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1){this.state=Ee.NONE;break}this._handleTouchStartRotate(i),this.state=Ee.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1){this.state=Ee.NONE;break}this._handleTouchStartPan(i),this.state=Ee.TOUCH_PAN;break;default:this.state=Ee.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Ee.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Ee.TOUCH_DOLLY_ROTATE;break;default:this.state=Ee.NONE}break;default:this.state=Ee.NONE}this.state!==Ee.NONE&&this.dispatchEvent(Ac)}function B_(i){switch(this._trackPointer(i),this.state){case Ee.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Ee.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Ee.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Ee.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Ee.NONE}}function k_(i){this.enabled!==!1&&i.preventDefault()}function z_(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function G_(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Yu="#15151B",Zu=new Jt("#4a4a5c"),V_=new Jt("#FFE45C");function Ku(i){let t=i.kanvas,e=i.bekas,n=i.kawasan,s=n.length,r=-1,a=!1,o=0,l=new gn({canvas:t,antialias:!0,powerPreference:"low-power"}),c=Math.min(window.devicePixelRatio||1,2),h=c,u=c;l.setPixelRatio(u);let f=new ln;f.background=new Jt(Yu);let d=new Le(32,1,.1,400),p=new ii(d,t);p.maxPolarAngle=1.35,p.minDistance=3,p.maxDistance=120,p.zoomToCursor=!0,f.add(new cn(16777215,5921408,2));let w=new $e(16777215,1.9);w.position.set(-6,14,9),f.add(w);let m=new K,g=1/1e3,E=n.map(z=>{let rt=[];return z.d.split("M").slice(1).forEach(j=>{let gt=j.match(/-?\d+(\.\d+)?/g).map(Number),B=gt[0],at=gt[1],vt=[[B*g,at*g]];for(let Et=2;Et+1<gt.length;Et+=2)B+=gt[Et],at+=gt[Et+1],vt.push([B*g,at*g]);vt.length>3&&rt.push(vt)}),rt}),N=z=>{let rt=0;return z.forEach((j,gt)=>{let B=z[(gt+1)%z.length];rt+=j[0]*B[1]-B[0]*j[1]}),rt/2},C=n.map(z=>z.negeri==="12"||z.negeri==="13"||z.negeri==="15"),V=z=>{let rt=1e9,j=1e9,gt=-1e9,B=-1e9;return E.forEach((at,vt)=>{z(vt)&&at.forEach(Et=>Et.forEach(Ot=>{rt=Math.min(rt,Ot[0]),j=Math.min(j,Ot[1]),gt=Math.max(gt,Ot[0]),B=Math.max(B,Ot[1])}))}),[rt,j,gt,B]},I=V(z=>!C[z]),y=I,R=V(z=>C[z]),H=[],P=[],Y=[],et=[],W=[],Q=[],Z=[];E.forEach((z,rt)=>{let j=C[rt]?1:0;z.forEach(gt=>{let B=N(gt)>0?gt.slice().reverse():gt,at=B.map(Ot=>new Lt(Ot[0],Ot[1])),vt=[];try{vt=Jn.triangulateShape(at,[])}catch{return}let Et=(Ot,Kt,se,Te,pe,Ue)=>{H.push(Ot,Kt,se),P.push(Te,pe,Ue),Y.push(rt),et.push(j)};vt.forEach(Ot=>{let[Kt,se,Te]=Ot.map(pe=>B[pe]);(se[0]-Kt[0])*(Te[1]-Kt[1])-(Te[0]-Kt[0])*(se[1]-Kt[1])>0&&([se,Te]=[Te,se]),[Kt,se,Te].forEach(pe=>Et(pe[0],1,pe[1],0,1,0))}),B.forEach((Ot,Kt)=>{let se=B[(Kt+1)%B.length],Te=se[0]-Ot[0],pe=se[1]-Ot[1],Ue=Math.hypot(Te,pe)||1,je=pe/Ue,Ui=-Te/Ue;[[Ot,0],[Ot,1],[se,1],[Ot,0],[se,1],[se,0]].forEach(([Wn,Os])=>Et(Wn[0],Os,Wn[1],-je*-1,0,-Ui*-1)),W.push(Ot[0],1,Ot[1],se[0],1,se[1]),Q.push(rt,rt),Z.push(j,j)})})});let ot=new Ke(new Float32Array(s*2*4),s,2,In,hn),tt=ot.image.data,ut={value:new Lt},st={value:1},pt={value:0},It={value:-1},Pt=`attribute float kw;attribute float bor;uniform sampler2D tD;uniform vec2 uB;uniform float uS;uniform float uR;uniform float uA;varying vec3 vW;
`;function Bt(z,rt){return z.onBeforeCompile=j=>{j.uniforms.tD={value:ot},j.uniforms.uB=ut,j.uniforms.uS=st,j.uniforms.uR=pt,j.uniforms.uA=It,j.vertexShader=Pt+j.vertexShader.replace("#include <begin_vertex>",`vec4 a_=texelFetch(tD,ivec2(int(kw+.5),0),0);vec4 b_=texelFetch(tD,ivec2(int(kw+.5),1),0);float lain=uR*step(.5,abs(kw-uA));vW=mix(mix(a_.rgb,vec3(1.),b_.r),vec3(.045,.045,.065),lain*.62);float hh=mix(a_.a,.1,lain);float sk=mix(uS,1.,bor);vec3 transformed=vec3(position.x*sk+uB.x*bor,position.y*hh${rt?"+.006":""},position.z*sk+uB.y*bor);`),rt||(j.fragmentShader=`varying vec3 vW;
`+j.fragmentShader.replace("#include <color_fragment>","diffuseColor.rgb=vW;"))},z}let dt=(z,rt)=>new be(z,rt),yt=new Ke(new Uint8Array([110,190,255]),3,1,on);yt.needsUpdate=!0;let At=new Ze;At.setAttribute("position",dt(H,3)),At.setAttribute("normal",dt(P,3)),At.setAttribute("kw",dt(Y,1)),At.setAttribute("bor",dt(et,1));let Nt=new Ze;Nt.setAttribute("position",dt(W,3)),Nt.setAttribute("kw",dt(Q,1)),Nt.setAttribute("bor",dt(Z,1));let wt=new de(At,Bt(new tn({gradientMap:yt,side:Xe}))),Ut=new Hi(Nt,Bt(new Ti({color:Yu}),1));wt.frustumCulled=Ut.frustumCulled=!1,f.add(wt,Ut);let $t=E.map(z=>{let rt=0,j=[0,0];return z.forEach(gt=>Jn.triangulateShape(gt.map(B=>new Lt(B[0],B[1])),[]).forEach(B=>{let at=B.map(Et=>gt[Et]),vt=Math.abs(N(at));vt>rt&&(rt=vt,j=[(at[0][0]+at[1][0]+at[2][0])/3,(at[0][1]+at[1][1]+at[2][1])/3])})),j}),xt=z=>C[z]?[$t[z][0]+ut.value.x,$t[z][1]+ut.value.y]:[$t[z][0]*st.value,$t[z][1]*st.value],kt=new de(new Pe(.018,.018,.6,8),new xe({color:"#FFE45C"}));kt.visible=!1,f.add(kt);let ie=.09,ht=new Float32Array(s).fill(ie),Mt=new Float32Array(s).fill(ie),bt=new Float32Array(s),Ct=n.map(()=>Zu.clone()),Tt=[],Ft=!1,Dt=0,te=0,Xt=[],zt=null,q=1,ae="semua",Ht=0,ne={fps:0},Rt=z=>ie+.06+Math.max(0,Math.min(1,z))*.5,le=matchMedia("(prefers-reduced-motion: reduce)").matches;function Yt(){for(let z=0;z<s;z++){let rt=z*4,j=Ct[z];tt[rt]=j.r,tt[rt+1]=j.g,tt[rt+2]=j.b,tt[rt+3]=ht[z],tt[(s+z)*4]=bt[z]}if(ot.needsUpdate=!0,r>=0){let z=xt(r);kt.position.set(z[0],ht[r]+.3,z[1])}}function Wt(){!Ft&&!a&&(Ft=!0,requestAnimationFrame(F))}function F(z){if(Ft=!1,a)return;let rt=z-Dt,j=Math.min(120,rt||16);if(Dt=z,rt>0&&rt<250){if(Xt.push(rt),Xt.length>=24){let Ot=1e3*Xt.length/Xt.reduce((Kt,se)=>Kt+se,0);if(Xt=[],ne.fps=Math.round(Ot),Ot<45&&h>1)h=Math.max(1,h-.25);else if(Ot<12&&h<=1){if(++o===2&&i.perlahan&&(i.perlahan(Math.round(Ot)),a))return}else o=0}}else Xt=[];let gt=Tt;if(Tt=[],Tt=gt.filter(Ot=>Ot(z,j)!==!0).concat(Tt),a)return;let at=!1,vt=1-Math.pow(.004,j/600),Et=Math.pow(.02,j/600);for(let Ot=0;Ot<s;Ot++){let Kt=Mt[Ot]-ht[Ot];Math.abs(Kt)>.001?(ht[Ot]+=Kt*vt,at=!0):ht[Ot]=Mt[Ot],bt[Ot]>.01?(bt[Ot]*=Et,at=!0):bt[Ot]=0}Yt(),u!==h&&(u=h,l.setPixelRatio(u)),l.render(f,d),v(),clearTimeout(te),Tt.length||at?Wt():h<c&&(te=setTimeout(()=>{!Ft&&!a&&(u=c,l.setPixelRatio(u),l.render(f,d))},300))}function v(){let z=i.label;if(r<0){z.hidden=!0;return}let rt=xt(r);m.set(rt[0],ht[r]+.62,rt[1]).project(d),z.hidden=m.z>1||Math.abs(m.x)>1||Math.abs(m.y)>1,z.style.transform=`translate(${(m.x+1)/2*e.clientWidth}px,${(1-m.y)/2*e.clientHeight}px) translate(-50%,-100%)`}p.addEventListener("change",Wt);let J=!0;function lt(){let z=e.getBoundingClientRect();J=z.width/z.height<1.15,st.value=J?1.35:1;let rt=st.value;ut.value.set(J?I[0]*rt-.2-R[0]:I[2]+.5-R[0],J?I[3]*rt-.75-R[1]:(I[1]+I[3])/2-(R[1]+R[3])/2+.6)}function _(z){let rt=ut.value,j=y.map(B=>B*st.value),gt=[R[0]+rt.x,R[1]+rt.y,R[2]+rt.x,R[3]+rt.y];if(z==="sem")return j;if(z==="bor")return gt;if(z==="anda"){let B=xt(r),at=.62*st.value;return[B[0]-at,B[1]-at,B[0]+at,B[1]+at]}return[Math.min(j[0],gt[0]),Math.min(j[1],gt[1]),Math.max(j[2],gt[2]),Math.max(j[3],gt[3])]}function D(z,rt){let[j,gt,B,at]=_(z),vt=new K((j+B)/2,0,(gt+at)/2),Et=z==="anda"?.95:J?.98:.86,Ot=new K(Math.sin(rt||0)*Math.cos(Et),Math.sin(Et),Math.cos(rt||0)*Math.cos(Et)),Kt=d.clone(),se=1,Te=150,pe=J?.97:.93;for(let Ue=0;Ue<26;Ue++){let je=(se+Te)/2;Kt.position.copy(vt).addScaledVector(Ot,je),Kt.lookAt(vt),Kt.updateMatrixWorld();let Ui=!0;[[j,gt],[B,gt],[j,at],[B,at]].forEach(([Wn,Os])=>[0,.5].forEach(Lr=>{m.set(Wn,Lr,Os).project(Kt),(m.z>1||Math.abs(m.x)>pe||m.y>.8||m.y<-pe)&&(Ui=!1)})),Ui?Te=je:se=je}return[vt.clone().addScaledVector(Ot,Te),vt]}let U=0;function S(z,rt,j){z==="anda"&&r<0&&(z="semua"),z!=="anda"&&(ae=z),i.pandang&&i.pandang(z);let gt=++U,B=pt.value,at=z==="anda"?1:0,[vt,Et]=D(z),Ot=d.position.clone(),Kt=p.target.clone();p.enabled=!1;let se=Ue=>{pt.value=B+(at-B)*Ue,d.position.lerpVectors(Ot,vt,Ue),p.target.lerpVectors(Kt,Et,Ue),d.lookAt(p.target)},Te=()=>{p.enabled=!0,p.update(),Wt()};if(rt||le){se(1),Te();return}let pe=0;Tt.push(Ue=>{if(gt!==U)return!0;pe=pe||Ue;let je=Math.min(1,(Ue-pe)/(j||1100));if(se(je<.5?4*je*je*je:1-Math.pow(-2*je+2,3)/2),je>=1)return Te(),!0}),Wt()}function b(z,rt,j){Ct[rt].set(z.warna[rt]),Mt[rt]=Rt(z.tinggi[rt]),j||(bt[rt]=1),Ht++,z.isytihar(rt)}function L(z){zt=null,Tt=[],U++,Ht=0,r=z??-1,It.value=r,kt.visible=r>=0;for(let rt=0;rt<s;rt++)Mt[rt]=ie,ht[rt]=ie,bt[rt]=0,Ct[rt].copy(rt===r?V_:Zu);S("semua",!0)}function T(z){if(L(z.anda),zt=z,le){M();return}let rt=0,j=!1;Tt.push((gt,B)=>{if(zt!==z)return!0;if(j)return!1;rt+=B*q;let at=Math.min(1,rt/26e3),vt=Math.floor((at<.12?at*.45:.054+(at-.12)*1.075)*(s+.5));for(;Ht<Math.min(s,vt);){let Et=z.turut[Ht];if(Et===z.anda&&z.duel)return j=!0,x(z,()=>{j=!1}),!1;b(z,Et)}if(Ht>=s)return zt=null,z.siap(),!0}),Wt()}function x(z,rt){let j=0;S("anda",!1,1300),z.duelMula(),Tt.push((gt,B)=>{if(zt!==z)return!0;j+=B*q/z.duel.ms;let at=Math.min(1,Math.max(0,j-.18)/.82);if(at>.02&&Ct[r].set(z.duel.warna(at)),Mt[r]=.22+at*.3,z.duelKira(at),at>=1){b(z,r),Mt[r]=.6,z.duelTamat();let vt=0;return Tt.push((Et,Ot)=>{if(zt!==z)return!0;if(vt+=Ot*q,vt>2800)return S("semua"),rt(),!0}),!0}})}function M(){let z=zt;if(z){for(zt=null;Ht<s;)b(z,z.turut[Ht],!0);S("semua"),z.siap(),Wt()}}let k=new pi,O=new Lt,$=new xn(new K(0,1,0),0),ct=null,St=(z,rt,j)=>{let gt=!1;for(let B=0,at=z.length-1;B<z.length;at=B++)z[B][1]>j!=z[at][1]>j&&rt<(z[at][0]-z[B][0])*(j-z[B][1])/(z[at][1]-z[B][1])+z[B][0]&&(gt=!gt);return gt};function G(z,rt){let j=t.getBoundingClientRect();O.set((z-j.left)/j.width*2-1,1-(rt-j.top)/j.height*2),k.setFromCamera(O,d);for(let gt=.75;gt>=0;gt-=.02)if($.constant=-gt,!!k.ray.intersectPlane($,m))for(let B=0;B<s;B++){if((pt.value>.5&&B!==r?.1:ht[B])<gt-.02)continue;let at=C[B]?m.x-ut.value.x:m.x/st.value,vt=C[B]?m.z-ut.value.y:m.z/st.value;if(E[B].some(Et=>St(Et,at,vt)))return B}return-1}t.addEventListener("pointerdown",z=>{ct=[z.clientX,z.clientY]}),t.addEventListener("pointercancel",()=>{ct=null}),t.addEventListener("pointerup",z=>{ct&&Math.hypot(z.clientX-ct[0],z.clientY-ct[1])<=8&&i.ketik&&i.ketik(G(z.clientX,z.clientY))}),t.addEventListener("webglcontextlost",z=>{z.preventDefault(),!a&&i.hilang&&i.hilang()});function X(){let z=e.getBoundingClientRect();!z.width||!z.height||a||(l.setSize(z.width,z.height,!1),d.aspect=z.width/z.height,d.updateProjectionMatrix(),lt(),S(pt.value>.5?"anda":ae,!0))}let nt=new ResizeObserver(X);return nt.observe(e),X(),Object.assign(ne,{sedia:L,mula:T,langkau:M,ke:z=>S(z),laju:z=>{q=z},isytihar:()=>Ht,skrin:z=>{let rt=xt(z),j=t.getBoundingClientRect();return m.set(rt[0],ht[z],rt[1]).project(d),[j.left+(m.x+1)/2*j.width,j.top+(1-m.y)/2*j.height]},mati:()=>{a=!0,clearTimeout(te),nt.disconnect(),p.dispose(),At.dispose(),Nt.dispose(),ot.dispose(),wt.material.dispose(),Ut.material.dispose(),l.dispose()}})}function qe(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new Ze;l.morphTargetsRelative=o;let c=0;for(let h=0;h<i.length;++h){let u=i[h],f=0,d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(u.morphAttributes[p].length!==i[0].morphAttributes[p].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+p+'" morph attribute.'),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let p=0;p<d.count;++p)u.push(d.getX(p)+h);h+=i[f].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Ju(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let w=0;w<a[h].length;++w)d.push(a[h][w][f]);let p=Ju(d);if(!p)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(p)}}}return l}function Ju(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let u=h.isInterleavedBufferAttribute?hn:h.gpuType;if(s===-1&&(s=u),s!==u)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ve(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let f=0,d=h.count;f<d;f++)for(let p=0;p<e;p++){let w=h.getComponent(f,p);o.setComponent(f+u,p,w)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var H_=new Float64Array(1),jv=new Int32Array(H_.buffer);var Cc="#111111";function $u(i){let t=i.kanvas,e=i.bekas,n=!1,s=0,r=new gn({canvas:t,antialias:!0,powerPreference:"low-power"}),a=Math.min(window.devicePixelRatio||1,2),o=a,l=a;r.setPixelRatio(l);let c=new ln;c.background=new Jt("#FFE45C");let h=new Le(30,1,.1,300),u=new ii(h,t);u.enablePan=!1,u.minPolarAngle=.55,u.maxPolarAngle=1.42,u.minAzimuthAngle=.04,u.maxAzimuthAngle=1.35,u.minDistance=6,u.maxDistance=90;let f=new cn(16777215,13482378,2);c.add(f);let d=new $e(16777215,1.8);d.position.set(6,12,9),c.add(d);let p=new Ke(new Uint8Array([140,205,255]),3,1,on);p.needsUpdate=!0;let w=new tn({vertexColors:!0,gradientMap:p}),m=new xe({color:Cc,side:Re}),g=null,E=.045,N=new me,C=new ke,V=new an,I=new K,y=new K(1,1,1);function R(S,b,L,T,x,M,k,O,$){N.compose(I.set(T,x,M),C.setFromEuler(V.set(O||0,k||0,$||0)),y),S.applyMatrix4(N);let ct=new Jt(L),St=S.attributes.position.count,G=new Float32Array(St*3);for(let X=0;X<St;X++)G[X*3]=ct.r,G[X*3+1]=ct.g,G[X*3+2]=ct.b;S.setAttribute("color",new Ve(G,3)),g.g.push(S),b&&(b.applyMatrix4(N),g.h.push(b))}let H=(S,b,L,T,x,M,k,O,$,ct)=>R(new he(S,b,L),new he(S+E*2,b+E*2,L+E*2),T,x,M+b/2,k,O,$,ct),P=(S,b,L,T,x,M,k,O)=>R(new he(S,b,L),null,T,x,M+b/2,k,O),Y=(S,b,L,T,x,M,k,O,$,ct)=>R(new Pe(S,b,L,ct||14),new Pe(S+E,b+E,L+E*2,ct||14),T,x,M+L/2,k,0,O,$),et=(S,b,L,T,x,M)=>{let k=new Ne(S,14,10),O=new Ne(S+E,14,10);M&&(k.scale(1,M,1),O.scale(1,M,1)),R(k,O,b,L,T,x)},W=null,Q=[];function Z(S,b,L,T,x,M){M=M||{},g={g:[],h:[],t:[]},T();let k=new Ae;if(g.g.length){let O=new de(qe(g.g),w);O.userData.b=k,k.add(O)}return g.h.length&&k.add(new de(qe(g.h),m)),g.t.forEach(O=>{O.userData.b=k,k.add(O)}),k.position.set(b,M.y||0,L),k.rotation.y=M.ry||0,k.userData={nama:S,info:x,lantai:!!M.lantai},W.add(k),Q.push(k),k}function ot(S,b,L,T,x,M,k){let O=document.createElement("canvas"),$=180;O.width=Math.round(S*$),O.height=Math.round(b*$);let ct=O.getContext("2d");M(ct,O.width,O.height);let St=new Cn(O);St.colorSpace=ze,St.anisotropy=4;let G=new de(new Je(S,b),new xe({map:St}));G.position.set(L,T,x),G.rotation.y=k||0,g.t.push(G)}let tt=(S,b,L,T,x,M,k)=>{S.fillStyle=M||Cc,S.font=`800 ${x}px "Plus Jakarta Sans", sans-serif`,S.textAlign=k||"center",S.textBaseline="middle",S.fillText(b,L,T)},ut="#a9683a",st="#7a4524",pt=["#d9a97e","#c98f62","#e8bd95","#a86f45"];function It(S,b,L,T,x,M){let k=L?.55:.85;L||(Y(.13,.13,.85,"#2b2f3a",-.14,0,0),Y(.13,.13,.85,"#2b2f3a",.14,0,0)),Y(.3,.36,.75,S,0,k,0),Y(.09,.09,.55,S,-.4,k+.12,.12,-.5),Y(.09,.09,.55,S,.4,k+.12,.12,-.5),T?(et(.33,T,0,k+1,-.03,1.15),et(.24,pt[b],0,k+1.02,.13)):(et(.27,pt[b],0,k+1,0,1.1),et(.275,x||"#1b1713",0,k+1.12,-.06,.8),M&&et(.29,x||"#1b1713",0,k+.92,-.12,1.2)),P(.05,.06,.03,"#111",-.09,k+1,T?.36:.27),P(.05,.06,.03,"#111",.09,k+1,T?.36:.27)}let Pt=S=>{H(.62,.07,.6,S,0,.48,0),H(.62,.6,.07,S,0,.58,-.28),[[-.26,-.24],[.26,-.24],[-.26,.24],[.26,.24]].forEach(([b,L])=>H(.07,.48,.07,S,b,0,L))},Bt=(S,b)=>{Y(.34,.38,.08,"#30303a",0,0,0),Y(.06,.06,.4,"#30303a",0,.08,0),H(.75,.14,.7,S,0,.48,0),H(.75,b||.8,.13,S,0,.62,-.36)},dt=S=>{H(.8,.16,.75,S,0,.42,0),H(.8,.6,.14,S,0,.55,.36),H(.1,.5,.75,st,-.42,0,0),H(.1,.5,.75,st,.42,0,0)},yt=(S,b)=>{H(S,.4,.9,b,0,.12,0),H(S,.65,.25,b,0,.4,-.42),H(.25,.62,.95,b,-S/2,.12,0),H(.25,.62,.95,b,S/2,.12,0)},At=S=>{Y(.28*S,.2*S,.45*S,"#c8573a",0,0,0),[[0,1.1,0,.42],[-.28,.85,.1,.3],[.27,.9,-.05,.32],[.05,.8,.25,.28]].forEach(([b,L,T,x])=>et(x*S,"#2f8f4e",b*S,L*S,T*S,1.2))},Nt=S=>{H(.75,.5*S,.65,"#8f9bab",0,0,0);for(let b=0;b<S;b++)P(.62,.4,.03,"#b3becb",0,.05+.5*b,.33),P(.2,.06,.05,"#111",0,.24+.5*b,.36)},wt=(S,b,L)=>{H(S,b,.4,st,0,0,0);let T=Math.round(b/.7),x=["#C8102E","#2a4fc0","#137a55","#F2B705","#6b4bb5","#e8e3d0"];for(let M=0;M<T;M++){let k=.12+M*(b-.1)/T;if(P(S-.16,(b-.1)/T-.12,.02,"#4d2a14",0,k,.2),M<L)for(let O=-S/2+.2,$=M;O<S/2-.2;O+=.16,$++)P(.12,.34+$*7%3*.06,.2,x[($*5+M)%6],O,k,.22)}},Ut=(S,b,L,T)=>{Y(.13*T,.16*T,.1*T,"#4d2a14",S,b,L),Y(.03*T,.03*T,.14*T,"#F2B705",S,b+.1*T,L),Y(.17*T,.07*T,.24*T,"#F2B705",S,b+.24*T,L)},$t=S=>{if(Y(.26,.3,.1,"#7a4524",0,0,0),Y(.035,.035,2.5,"#d9b13b",0,.1,0),et(.08,"#F2B705",0,2.66,0),S==="my"){for(let b=0;b<7;b++)P(.9,.11,.05,b%2?"#ffffff":"#C8102E",.5,1.72+b*.11,0);P(.46,.46,.07,"#1f3a93",.27,2.03,0),P(.16,.16,.09,"#F2B705",.24,2.18,0,0),H(.9,.77,.02,"#ffffff",.5,1.72,0)}else H(.9,.77,.05,Mt.bendera.u,.5,1.72,0),P(.9,.18,.07,Mt.bendera.c,.5,2.015,0)};function xt(S,b,L){H(S+.2,b+.2,.1,"#fffdf0",0,-.1,0),P(S,b,.04,"#8fd3f7",0,0,.05);let T=S/2,x=.08;if(L===0&&(P(S,b*.3,.03,"#4da35a",0,0,x),P(.7,.45,.04,"#c98a4b",-T*.35,b*.22,x+.02),P(.9,.16,.05,"#8c2f20",-T*.35,b*.22+.45,x+.02),[[.35,.95],[.7,.75]].forEach(([M,k])=>{P(.06,k,.04,"#7a4524",T*M,b*.2,x+.02),P(.5,.1,.04,"#2f8f4e",T*M,b*.2+k,x+.03,0),P(.1,.3,.04,"#2f8f4e",T*M,b*.2+k-.08,x+.04)})),L===1&&(P(S,b*.18,.03,"#8b8f99",0,0,x),["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5"].forEach((M,k)=>{let O=-T+(k+.5)*S/5;P(S/5-.03,b*.5,.04,M,O,b*.16,x+.02),P(S/5-.12,.14,.05,"#3a4a63",O,b*.46,x+.03)})),L>=2){let M=Math.round(S*2.4),k=L===2?.55:L===3?.78:.6;L===4&&(P(S,b*.24,.03,"#4aa7d8",0,0,x),P(S,.06,.04,"#e8e3d0",0,b*.24,x+.01));for(let O=0;O<M;O++){let $=(O*73+17)%41/41,ct=b*(.2+$*k),St=["#5b7da6","#7f9cc0","#41618c","#9db4cf"][O%4],G=-T+(O+.5)*S/M;P(S/M-.02,ct,.03,St,G,L===4?b*.24:0,x+.02);for(let X=.15;X<ct-.12;X+=.2)P(S/M*.5,.06,.04,"#ffe9a0",G,(L===4?b*.24:0)+X,x+.03)}}P(.07,b,.1,"#fffdf0",0,0,.09),S>3&&(P(.07,b,.1,"#fffdf0",-S/4,0,.09),P(.07,b,.1,"#fffdf0",S/4,0,.09))}let kt=[{id:0,W:7,D:6,H:3,l:"#c9b79a",d1:"#e9e0c4",d2:"#dcd0ad"},{id:1,W:8.6,D:7,H:3.4,l:"#b9c3cc",d1:"#dfeaf0",d2:"#cddde6"},{id:2,W:10.4,D:8.2,H:3.9,l:"#c58f5c",d1:"#f3ead7",d2:"#e5d8bd"},{id:3,W:12.6,D:9.8,H:4.6,l:"#8a5a3a",d1:"#e6ecf4",d2:"#d3dce8"},{id:4,W:15.5,D:12,H:6,l:"#6f4126",d1:"#f4ecda",d2:"#e6d9ba"}],ie=kt[0],ht=0,Mt=null;function bt(S){Mt=S,ht=S.stres;let b=kt[S.tahap];ie=b;let{W:L,D:T,H:x,id:M}=b,k=-L/2,O=-T/2;W=new Ae,Q=[],Z("Bilik",0,0,()=>{H(L,.3,T,b.l,0,-.3,0);for(let j=1;j<L;j++)P(.03,.012,T,Ct(b.l,.86),k+j,0,0);if(H(L+.25,x,.25,b.d1,-.125,0,O-.125),H(.25,x,T,b.d2,k-.125,0,0),P(L,.22,.05,M>2?st:"#fffdf0",0,0,O+.03),P(.05,.22,T,M>2?st:"#fffdf0",k+.03,0,0),M===4){for(let j=0;j<6;j++){let gt=k+1+j*(L-2)/5;Math.abs(gt)>3.3&&Y(.28,.32,x,"#fffaf0",gt,0,O+.3)}P(L,.3,.12,"#d9b13b",0,x-.4,O+.06),P(.12,.3,T,"#d9b13b",k+.06,x-.4,0)}},null,{lantai:1}),M>=2&&Z("Permaidani",M===4?0:-.2,M===4?.8:.6,()=>{let j=L*.62,gt=T*.55;H(j,.05,gt,M===4?"#1f3a93":M===3?"#8f1d2c":"#2f6f62",0,0,0),P(j-.5,.06,gt-.5,M===4?"#2a4fc0":M===3?"#b3283a":"#3b8878",0,.001,0)},null,{lantai:1});let $=[2.2,2.6,3.2,4.8,6][M],ct=[1.3,1.5,1.8,2.5,3.6][M];Z("Tingkap",M===4?0:L*.12,O+.06,()=>xt($,ct,M),1,{y:[1.15,1.25,1.35,1.35,1.3][M]});let St=O+[1.9,2.1,2.5,2.9,3.6][M],G=M===4?0:L*.1,X=[1.8,2,2.4,2.9,3.8][M];Z("Meja",G,St,()=>{M===0?(H(X,.07,.8,"#f1f1f1",0,.78,0),[[-.8,0],[.8,0]].forEach(([B])=>{H(.05,.78,.05,"#7b818c",B,0,-.3),H(.05,.78,.05,"#7b818c",B,0,.3)})):(H(X,.12,1.05,M===4?st:ut,0,.78,0),H(X-.2,.74,.1,M===4?"#5f3319":st,0,.04,.38),H(.5,.78,.9,M===4?"#5f3319":st,-X/2+.32,0,0),H(.5,.78,.9,M===4?"#5f3319":st,X/2-.32,0,0),M===4&&P(X-.5,.1,.03,"#d9b13b",0,.6,.45));let j=M?.9:.85;M>=1&&(H(.75,.48,.05,"#22252e",-X*.24,j+.14,-.1,.25),P(.66,.38,.07,"#7cc7ee",-X*.24,j+.19,-.1,.25),H(.1,.14,.1,"#22252e",-X*.24,j,-.12));let gt=[1,3,5][ht];for(let B=0;B<gt;B++){let at=ht?.12+B%3*.13:.06;H(.36,at,.28,"#fffef4",X*(ht?-.02:.2)+B*.33-(ht?.1:0),j,B%2?.22:-.18,B*.4)}ht>1?[[.1,.4],[-.35,.35],[.62,.42]].forEach(([B,at])=>{Y(.07,.06,.15,"#fff",B,j,at)}):Y(.07,.06,.15,"#C8102E",-X*.02,j,.28),ot(M?1:.8,.2,0,j+.13,.46,(B,at,vt)=>{B.fillStyle=M===4?"#5f3319":"#111",B.fillRect(0,0,at,vt);let Et=String(Mt.plat||"").toUpperCase();tt(B,Et,at/2,vt/2+1,Math.min(vt*.5,at*1.45/Math.max(6,Et.length)),"#FFE45C")})},1),Z("Anda",G,St-.95,()=>{Bt(M===0?"#b8bec8":M===4?"#6b1f1f":"#2b2f3a",M===4?1.35:.75+M*.08),It(Mt.saya.baju,Mt.saya.kulit,1,Mt.saya.tudung,Mt.saya.rambut,Mt.saya.panjang),P(.12,.12,.04,Mt.saya.lencana,.16,1.08,.31)},1),Z("Papan",k+.08,M===0?.4:-.2,()=>{let j=[1.9,2.2,2.4,3,3.2][M],gt=[1.2,1.3,1.45,1.8,2][M];H(j+.12,gt+.12,.08,M<2?"#c9ced6":"#22252e",0,-.06,0),ot(j,gt,0,gt/2,.06,(B,at,vt)=>{B.fillStyle=M<2?"#fff":"#15151B",B.fillRect(0,0,at,vt);let Et=M<2?Cc:"#fff",Ot=String(Mt.papan.tajuk||"").toUpperCase();tt(B,Ot,at/2,vt*.15,Math.min(vt*.115,at*1.45/Math.max(8,Ot.length)),Et),Mt.papan.nilai.forEach((Kt,se)=>{B.fillStyle=["#C8102E","#2a4fc0","#137a55","#F2B705","#7b4fd0"][se];let Te=vt*.6*Math.max(.02,Math.min(1,Kt/100));B.fillRect(at*(.12+se*.165),vt*.92-Te,at*.11,Te)}),B.fillStyle=Et,B.fillRect(at*.07,vt*.92,at*.86,vt*.015)})},1,{y:[1.1,1.2,1.35,1.5,1.9][M],ry:Math.PI/2}),Z("Keluarga",M===0?k+.1:G-$/2-.8,M===0?-1.75:O+.08,()=>{H(.75,.6,.07,"#d9b13b",0,0,0),P(.62,.47,.09,"#bfe3f7",0,.065,0),Mt.keluarga.slice(0,5).map((j,gt,B)=>[(gt-(B.length-1)/2)*.13,j.dewasa?.3:.2,j.warna]).forEach(([j,gt,B])=>{P(.11,gt*.6,.11,B,j,.07,0),P(.1,.1,.115,pt[0],j,.07+gt*.6,0)})},1,{y:M===0?1.4:[0,1.7,1.9,2.3,2.6][M],ry:M===0?Math.PI/2:0});let nt=Math.max(0,Math.min([1,6,8,10,14][M],Mt.piala)),z=[.9,1.3,1.7,2.2,3][M];if(Z("Piala",M===4?L/2-2.3:L/2-z/2-.25,O+.35,()=>{M===0?H(.8,.75,.5,"#c98a4b",0,0,0):wt(z,[0,1.6,2.3,2.6,3.2][M],[0,1,2,2,3][M]);for(let j=0;j<nt;j++){let gt=Math.max(1,Math.floor(z/.42)),B=Math.floor(j/gt),at=-z/2+.25+j%gt*.42;M===0?Ut(0,.75,0,1):B===0?Ut(at,[0,1.6,2.3,2.6,3.2][M],0,.95):Ut(at,.12+(Math.round([0,1.6,2.3,2.6,3.2][M]/.7)-1)*([0,1.6,2.3,2.6,3.2][M]-.1)/Math.round([0,1.6,2.3,2.6,3.2][M]/.7),.26,.62)}},1),M===0&&(Z("Kipas",L/2-.7,-.3,()=>{Y(.3,.34,.08,"#e8e8ec",0,0,0),Y(.035,.035,1.25,"#9aa0aa",0,.08,0),Y(.42,.42,.1,"#c9ced6",0,1.3,0,Math.PI/2),Y(.09,.09,.2,"#2a4fc0",0,1.3,.06,Math.PI/2)},1,{ry:-.7}),Z("Risalah",k+.75,O+.75,()=>{H(.8,.55,.6,"#c98a4b",0,0,0),H(.7,.5,.55,"#c98a4b",.1,.57,.05,.25),P(.36,.06,.28,"#fff",.1,1.07,.05)},1),Z("Bunting",0,O+.12,()=>{for(let gt=0;gt<14;gt++){let B=k+.35+gt*(L-.7)/13,at=2.62-Math.sin(gt/13*Math.PI)*.22;P(.26,.24,.04,[Mt.bunting[0],"#ffffff",Mt.bunting[1]][gt%3],B,at,0)}P(L-.5,.03,.03,"#111",0,2.8,0)},1),[[-1.6,1.3,.3],[-.4,1.7,.1],[.9,1.5,-.2]].forEach(([j,gt,B],at)=>Z("Kerusi plastik",j,gt,()=>Pt("#d7262e"),1,{ry:Math.PI+B}))),M>=1&&Z("Penghawa dingin",L*.33,O+.22,()=>{H(1.3,.4,.32,"#fff",0,0,0),P(1.1,.05,.34,"#9aa0aa",0,.05,0)},1,{y:x-.75}),M>=1&&M<4&&Z("Kabinet fail",k+.55,O+.5,()=>Nt(3),1),M>=1&&[[-.55],[.55]].forEach(([j],gt)=>{M===1&&gt||Z("Kerusi tetamu",G+(M===1?0:j*1.3),St+1.75,()=>dt(["","#2a4fc0","#137a55","#8f1d2c","#1f3a93"][M]),1)}),M>=1&&Z("Bendera negara",G+X/2+.9,O+.75,()=>$t("my"),1),M>=2&&Mt.bendera&&Z("Bendera parti",G-X/2-1.7,O+.75,()=>$t("parti"),1),M>=1&&Z("Pokok",L/2-.6,T/2-.7,()=>At(M>2?1.35:1),1),M>=2&&(Z("Sofa",k+.75,T/2-2.1,()=>yt([0,0,1.9,2.4,3][M],["","","#c98a4b","#3a4a63","#6b1f1f"][M]),1,{ry:Math.PI/2}),Z("Meja kopi",k+2.1,T/2-2.1,()=>{H(.7,.1,1.2,st,0,.36,0),H(.5,.36,.9,ut,0,0,0),Y(.07,.06,.14,"#fff",.1,.46,.2),Y(.07,.06,.14,"#fff",-.1,.46,-.25)},1)),M>=3){let j=M===4?[L/2-3,T/2-2.9,3.4]:[L/2-2.6,T/2-2.4,2.6];Z("Meja mesyuarat",j[0],j[1],()=>{H(1.3,.12,j[2],ut,0,.74,0),H(.5,.74,j[2]-.8,st,0,0,0);for(let gt=0;gt<3;gt++)P(.3,.02,.22,"#fff",-.35,.87,-j[2]/2+.5+gt*(j[2]-1)/2),P(.3,.02,.22,"#fff",.35,.87,-j[2]/2+.5+gt*(j[2]-1)/2)},1),[-1,0,1].forEach(gt=>[-1,1].forEach(B=>Z("Kerusi mesyuarat",j[0]+B*1.05,j[1]+gt*(j[2]-1)/2,()=>Bt("#2b2f3a",.6),null,{ry:B>0?-Math.PI/2:Math.PI/2})))}if(M===4&&Z("Lampu gantung",0,1,()=>{Y(.03,.03,1.1,"#d9b13b",0,0,0),Y(.9,.7,.14,"#d9b13b",0,-.12,0,0,0,20);for(let j=0;j<8;j++){let gt=j*Math.PI/4;et(.13,"#fff6c9",Math.cos(gt)*.85,.12,Math.sin(gt)*.85)}},1,{y:x-1.1}),M>=1&&Z("Kerusi plastik lama",k+(M===4?.8:1.55),O+(M===4?.9:.65),()=>Pt("#d7262e"),1,{ry:.6}),[[],[[L*.28,.8,"#2a4fc0",1,"#e8344f"]],[[L*.33,.3,"#137a55",2,null],[k+3.3,T/2-1.1,"#e9c46a",1,"#3b6ea5"]],[[L*.36,-1.6,"#22252e",3,null],[-L*.28,-.9,"#8f1d2c",2,"#f1d9a8"]],[[L*.22,-1.9,"#22252e",3,null],[-L*.3,-1.5,"#1f3a93",1,"#C8102E"],[k+3.6,1.2,"#22252e",2,null]]][M].forEach(([j,gt,B,at,vt],Et)=>Z("Kakitangan",j,gt,()=>{It(B,at,0,vt),H(.3,.38,.05,"#c98a4b",.28,1.05,.32,0,-.2)},1,{ry:Math.atan2(G-j,St-gt)})),ht>1)for(let j=0;j<9+M*4;j++)Z("Kertas",G+(j*37%23/23-.5)*L*.5,St+.9+j*53%19/19*T*.35,()=>P(.32+M*.05,.015,.24+M*.04,"#fffef4",0,.06,0,j),null,{lantai:1});return W}function Ct(S,b){return"#"+new Jt(S).multiplyScalar(b).getHexString()}let Tt=!1,Ft=[],Dt=[],te=0,Xt=0,zt=null,q={fps:0},ae=matchMedia("(prefers-reduced-motion: reduce)").matches;function Ht(){!Tt&&!n&&(Tt=!0,requestAnimationFrame(ne))}function ne(S){if(Tt=!1,n)return;let b=S-te;if(te=S,b>0&&b<250){if(Dt.push(b),Dt.length>=24){let T=1e3*Dt.length/Dt.reduce((x,M)=>x+M,0);if(Dt=[],q.fps=Math.round(T),T<45&&o>1)o=Math.max(1,o-.25);else if(T<12&&o<=1){if(++s===2&&i.perlahan&&(i.perlahan(Math.round(T)),n))return}else s=0}}else Dt=[];let L=Ft;Ft=[],Ft=L.filter(T=>T(S)!==!0).concat(Ft),l!==o&&(l=o,r.setPixelRatio(l)),r.render(c,h),clearTimeout(Xt),Ft.length?Ht():o<a&&(Xt=setTimeout(()=>{!Tt&&!n&&(l=a,r.setPixelRatio(l),r.render(c,h))},300))}u.addEventListener("change",Ht);function Rt(){let{W:S,D:b,H:L}=ie,T=new K(0,L*.36,0),x=(h.aspect<1?new K(.72,.86,.8):new K(.56,.58,.82)).normalize(),M=h.clone(),k=5,O=120;for(let $=0;$<24;$++){let ct=(k+O)/2;M.position.copy(T).addScaledVector(x,ct),M.lookAt(T),M.updateMatrixWorld();let St=!0;[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([G,X])=>[-.3,L].forEach(nt=>{nt===L&&G>0&&X>0||(I.set(G*S/2,nt,X*b/2).project(M),(Math.abs(I.x)>.94||Math.abs(I.y)>.93)&&(St=!1))})),St?O=ct:k=ct}return[T.clone().addScaledVector(x,O),T]}let le=0;function Yt(S){let b=++le,[L,T]=Rt(),x=h.position.clone(),M=u.target.clone(),k=$=>{h.position.lerpVectors(x,L,$),u.target.lerpVectors(M,T,$),h.lookAt(u.target)};if(S||ae){k(1),u.enabled=!0,u.update(),Ht();return}u.enabled=!1;let O=0;Ft.push($=>{if(b!==le)return!0;O=O||$;let ct=Math.min(1,($-O)/900);if(k(1-Math.pow(1-ct,3)),ct>=1)return u.enabled=!0,u.update(),!0}),Ht()}function Wt(S){c.remove(S),S.traverse(b=>{b.geometry&&b.geometry.dispose(),b.material&&b.material!==w&&b.material!==m&&(b.material.map&&b.material.map.dispose(),b.material.dispose())})}function F(S,b){let L=zt;zt=bt(S),c.add(zt),L&&Wt(L),f.intensity=[2,1.75,1.35][S.stres],d.intensity=[1.8,1.6,1.25][S.stres];let T=Q.slice(),x=zt;if(!b&&!ae){T.forEach((k,O)=>{O&&k.scale.setScalar(.001)});let M=0;Ft.push(k=>{if(x!==zt)return!0;M=M||k;let O=!0;return T.forEach(($,ct)=>{if(!ct)return;let St=Math.max(0,Math.min(1,(k-M-250-ct*38)/380)),G=St<=0?.001:1+2.4*Math.pow(St-1,3)+1.4*Math.pow(St-1,2);$.scale.setScalar(Math.max(.001,G)),St<1&&(O=!1)}),O})}Yt(b)}function v(){Ft=[],le++,u.enabled=!0,Q.forEach(S=>S.scale.setScalar(1)),Yt(!0)}let J=new pi,lt=new Lt,_=null;t.addEventListener("pointerdown",S=>{_=[S.clientX,S.clientY]}),t.addEventListener("pointercancel",()=>{_=null}),t.addEventListener("pointerup",S=>{if(!zt||!_||Math.hypot(S.clientX-_[0],S.clientY-_[1])>8)return;let b=t.getBoundingClientRect();lt.set((S.clientX-b.left)/b.width*2-1,1-(S.clientY-b.top)/b.height*2),J.setFromCamera(lt,h);let L=J.intersectObject(zt,!0).map(x=>{let M=x.object;for(;M&&!(M.userData&&M.userData.nama);)M=M.parent;return M}).filter(Boolean)[0],T=L&&L.userData.info;if(i.ketik(T?L.userData.nama:null),T&&!ae){let x=0;Ft.push(M=>{x=x||M;let k=Math.min(1,(M-x)/360);return L.scale.setScalar(1+Math.sin(k*Math.PI)*.12),k>=1}),Ht()}}),t.addEventListener("webglcontextlost",S=>{S.preventDefault(),!n&&i.hilang&&i.hilang()});function D(){let S=e.getBoundingClientRect();n||!S.width||!S.height||(r.setSize(S.width,S.height,!1),h.aspect=S.width/S.height,h.updateProjectionMatrix(),zt&&Yt(!0),Ht())}let U=new ResizeObserver(D);return U.observe(e),D(),Object.assign(q,{pasang:F,siap:v,barang:()=>Q.map(S=>S.userData.nama),bil:S=>Q.filter(b=>b.userData.nama===S).length,skrin:S=>{let b=Q.find(x=>x.userData.nama===S);new Nn().setFromObject(b).getCenter(I).project(h);let T=t.getBoundingClientRect();return[T.left+(I.x+1)/2*T.width,T.top+(1-I.y)/2*T.height]},mati:()=>{n=!0,clearTimeout(Xt),U.disconnect(),u.dispose(),zt&&Wt(zt),w.dispose(),m.dispose(),p.dispose(),r.dispose()}})}var ju="#111111";function Qu(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=460,o=null,l=new gn({canvas:t,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2);l.setPixelRatio(h);let u=new ln,f=new Le(34,1,.1,300),d=new ii(f,t);d.enablePan=!1,d.minPolarAngle=.4,d.maxPolarAngle=1.5,d.minDistance=4,d.maxDistance=75;let p=new cn(13227263,5525642,2.1);u.add(p);let w=new $e(16773320,1.7);w.position.set(7,12,9),u.add(w);let m=new $e(16769696,1.2);m.position.set(0,7,-14),u.add(m);let g=new Ke(new Uint8Array([120,195,255]),3,1,on);g.needsUpdate=!0;let E=new tn({vertexColors:!0,gradientMap:g}),N=new xe({color:ju,side:Re}),C=new xe({vertexColors:!0}),V=null,I=.05,y=new me,R=new ke,H=new an,P=new K,Y=new K(1,1,1);function et(G,X){let nt=new Jt(X),z=G.attributes.position.count,rt=new Float32Array(z*3);for(let j=0;j<z;j++)rt[j*3]=nt.r,rt[j*3+1]=nt.g,rt[j*3+2]=nt.b;return G.setAttribute("color",new Ve(rt,3)),G}function W(G,X,nt,z,rt,j,gt,B,at,vt){y.compose(P.set(z,rt,j),R.setFromEuler(H.set(B||0,gt||0,at||0)),Y),G.applyMatrix4(y),et(G,nt),(vt?V.n:V.g).push(G),X&&(X.applyMatrix4(y),V.h.push(X))}let Q=(G,X,nt,z,rt,j,gt,B,at,vt)=>W(new he(G,X,nt),new he(G+I*2,X+I*2,nt+I*2),z,rt,j+X/2,gt,B,at,vt),Z=(G,X,nt,z,rt,j,gt,B)=>W(new he(G,X,nt),null,z,rt,j+X/2,gt,B),ot=(G,X,nt,z,rt,j,gt,B)=>W(new he(G,X,nt),null,z,rt,j+X/2,gt,B,0,0,1),tt=(G,X,nt,z,rt)=>W(new Ne(G,8,6),null,X,nt,z,rt,0,0,0,1),ut=(G,X,nt,z,rt,j,gt,B,at,vt)=>W(new Pe(G,X,nt,vt||12),new Pe(G+I,X+I,nt+I*2,vt||12),z,rt,j+nt/2,gt,0,B,at),st=(G,X,nt,z,rt,j)=>{let gt=new Ne(G,14,10),B=new Ne(G+I,14,10);j&&(gt.scale(1,j,1),B.scale(1,j,1)),W(gt,B,X,nt,z,rt)};function pt(G,X,nt,z,rt,j){let gt=V;V={g:[],h:[],n:[],t:[]},G();let B=new Ae;return[["g",E],["h",N],["n",C]].forEach(([at,vt])=>{V[at].length&&B.add(new de(qe(V[at]),vt))}),V.t.forEach(at=>B.add(at)),B.position.set(X||0,nt||0,z||0),B.rotation.y=rt||0,(j||Ct).add(B),V=gt,B}function It(G,X,nt,z,rt,j,gt){let B=document.createElement("canvas"),at=110;B.width=Math.round(G*at),B.height=Math.round(X*at),j(B.getContext("2d"),B.width,B.height);let vt=new Cn(B);vt.colorSpace=ze,vt.anisotropy=4;let Et=new de(new Je(G,X),new xe({map:vt}));Et.position.set(nt,z,rt),Et.rotation.y=gt||0,V.t.push(Et)}let Pt=(G,X,nt,z,rt,j)=>{G.fillStyle=j,G.font=`800 ${rt}px "Plus Jakarta Sans", sans-serif`,G.textAlign="center",G.textBaseline="middle",G.fillText(X,nt,z)},Bt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],dt=7,yt=()=>(dt=dt*16807%2147483647)/2147483647,At={uT:{value:0},uSorak:{value:0},uHadir:{value:0}};function Nt(G,X){return G.onBeforeCompile=nt=>{Object.assign(nt.uniforms,At),nt.vertexShader=nt.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT,uSorak,uHadir;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  float ck = clamp((uSorak * 1.45 - aP.w) * 3.0, 0.0, 1.0); float ada = smoothstep(0.0, .05, uHadir - aP.y);
  ${X?"transformed *= ck;":""} transformed *= step(.02, ada);
  transformed.y += ck * abs(sin(uT * 6.5 + aP.x)) * .32 + aP.z * ck * .3 + sin(uT * 1.6 + aP.x) * .012; transformed.z -= (1.0 - ada) * 7.0; transformed.y += (1.0 - ada) * abs(sin(uT * 9.0 + aP.x)) * .1;`)},G.customProgramCacheKey=()=>"orang"+(X?1:0),G}let wt=Nt(new tn({gradientMap:g})),Ut=Nt(new xe({color:ju,side:Re})),$t=Nt(new tn({gradientMap:g}),1),xt=Nt(new xe({})),kt=(G,X,nt,z)=>(G.translate(X,nt,z),G),ie=G=>(G.deleteAttribute("uv"),G),ht=(G,X,nt,z,rt)=>kt(new Pe(G,X,nt,rt||8),0,z,0),Mt=(G,X,nt,z)=>{let rt=new Ne(G,9,7);return rt.scale(1,z||1,1),kt(rt,0,X,nt||0)},bt={badan:ht(.2,.27,.8,.75),kaki:ht(.17,.15,.4,.2),kepala:Mt(.21,1.32,0,1.08),rambut:Mt(.225,1.4,-.05,.85),tudung:Mt(.265,1.29,-.045,1.2),muka:Mt(.18,1.32,.1,1),songkok:ht(.2,.22,.18,1.53),mata:qe([kt(new he(.04,.05,.03),-.07,1.35,1*.2),kt(new he(.04,.05,.03),.07,1.35,.2)]),mataT:qe([kt(new he(.04,.05,.03),-.07,1.35,.275),kt(new he(.04,.05,.03),.07,1.35,.275)]),luar:qe([ht(.245,.315,.88,.75),Mt(.265,1.34,-.02,1.12)]),luarT:qe([ht(.245,.315,.88,.75),Mt(.31,1.29,-.045,1.19)]),lengan:qe([(()=>{let G=new he(.1,.55,.1);return G.rotateZ(.3),kt(G,-.33,1.35,0)})(),(()=>{let G=new he(.1,.55,.1);return G.rotateZ(-.3),kt(G,.33,1.35,0)})()]),bendera:qe([kt(new he(.03,.9,.03),.42,1.75,0),kt(new he(.46,.3,.03),.66,2.04,0)]),telefon:kt(new he(.13,.2,.03),-.24,1.6,.28),kerusi:qe([kt(new he(.5,.06,.36),0,.42,-.12),kt(new he(.5,.5,.06),0,.72,-.24),kt(new he(.4,.42,.24),0,.21,-.12)])},Ct,Tt,Ft,Dt=[],te=[],Xt=null,zt="#C8102E",q="#ffffff",ae=G=>{let X=new Jt(G);return .3*X.r+.6*X.g+.1*X.b>.45},Ht=(G,X)=>"#"+new Jt(G).multiplyScalar(X).getHexString(),ne=G=>G.traverse(X=>{X.geometry&&X.geometry.dispose(),X.material&&![E,N,C,wt,Ut,$t,xt].includes(X.material)&&(X.material.map&&X.material.map.dispose(),X.material.dispose()),X.isInstancedMesh&&X.dispose()});function Rt(G){Tt&&(Tt.removeFromParent(),ne(Tt)),Tt=new Ae,Ct.add(Tt),dt=11;let X=[],nt=G===2?25:22;for(let B=0;B<19;B++)for(let at=0;at<nt;at++){let vt=(at-(nt-1)/2)*.98+(yt()-.5)*.34+B%2*.3,Et=-4+B*.94+(yt()-.5)*.3;if(Math.abs(vt)<.55&&B<7||Math.abs(vt)>10.4)continue;let Ot=B<7;!Ot&&yt()<.1||X.push({x:vt,z:Et,duduk:Ot,o:Math.min(.93,.02+(Ot?B*.035:.24+(B-7)*.045)+yt()*.14)})}if(X.length>a){let B=X.length/a,at=[];for(let vt=0;vt<a;vt++)at.push(X[Math.floor(vt*B)]);X.length=0,X.push(...at)}let z=[zt,"#ffffff","#ffffff",q,"#2a4fc0","#137a55","#F2B705","#7B4FD0","#e07a5f","#3a4a63","#81b29a"],rt=["#e8344f","#f8fafc","#2f6f9f","#f1d9a8","#1b1b20","#b86fa5","#7fc6b0"];X.forEach(B=>{B.j=yt()<o.tudung?"t":yt()<o.tudung*.5?"s":"r",B.b=z[Math.floor(yt()*z.length)],B.k=Bt[Math.floor(yt()*4)],B.td=rt[Math.floor(yt()*rt.length)],B.sk=.92+yt()*.16,B.ph=yt()*6.28,B.gh=yt()*.95,B.ry=Math.PI-Math.atan2(B.x,14)*-1+(yt()-.5)*.2});let j=(B,at,vt,Et)=>{if(!vt.length)return null;let Ot=bt[B].clone(),Kt=new Sn(Ot,at,vt.length),se=new Float32Array(vt.length*4),Te=new Jt;return vt.forEach((pe,Ue)=>{let je=pe.sk;y.compose(P.set(pe.x,pe.duduk&&B!=="kerusi"?-.12:0,pe.z),R.setFromEuler(H.set(0,Math.atan2(-pe.x,-7.5-pe.z)+(pe.ry-Math.PI)*.2,0)),new K(je,je,je)),Kt.setMatrixAt(Ue,y),Et&&Kt.setColorAt(Ue,Te.set(Et(pe,Ue))),se.set([pe.ph,B==="kerusi"?-9:pe.o,pe.duduk?1:0,B==="kerusi"?99:pe.gh],Ue*4)}),Ot.setAttribute("aP",new fi(se,4)),Kt.frustumCulled=!1,Tt.add(Kt),Kt},gt=B=>X.filter(at=>B.includes(at.j));j("badan",wt,X,B=>B.b),j("kaki",wt,X,()=>"#2b2f3a"),j("kepala",wt,gt("rs"),B=>B.k),j("rambut",wt,gt("r"),(B,at)=>at%9?"#1b1713":"#d5d7dd"),j("songkok",wt,gt("s"),()=>"#15151b"),j("tudung",wt,gt("t"),B=>B.td),j("muka",wt,gt("t"),B=>B.k),j("mata",xt,gt("rs"),()=>"#111"),j("mataT",xt,gt("t"),()=>"#111"),j("luar",Ut,gt("rs")),j("luarT",Ut,gt("t")),j("lengan",$t,X,B=>B.k),j("kerusi",wt,X.filter(B=>B.duduk),()=>"#d7262e"),j("bendera",wt,X.filter((B,at)=>!B.duduk&&at%5===0),(B,at)=>at%3?zt:q),j("telefon",xt,X.filter((B,at)=>at%9===4),()=>"#d8f2ff")}function le(G,X,nt){nt=nt||{};let z=nt.duduk?.5:.85;nt.duduk?Q(.4,.16,.5,"#2b2f3a",0,.42,.22):(ut(.13,.13,.85,"#2b2f3a",-.14,0,0),ut(.13,.13,.85,"#2b2f3a",.14,0,0)),ut(.3,.36,.75,G,0,z,0),nt.tanpaLengan||(ut(.09,.09,.55,G,-.4,z+.12,.12,-.5),ut(.09,.09,.55,G,.4,z+.12,.12,-.5)),nt.td?(st(.33,nt.td,0,z+1,-.03,1.15),st(.24,Bt[X],0,z+1.02,.13)):(st(.27,Bt[X],0,z+1,0,1.1),st(.275,nt.rambut||"#1b1713",0,z+1.12,-.06,.8),nt.panjang&&st(.29,nt.rambut||"#1b1713",0,z+.92,-.12,1.2),nt.songkok&&ut(.26,.28,.24,"#15151b",0,z+1.15,0)),Z(.05,.06,.03,"#111",-.09,z+1,nt.td?.36:.27),Z(.05,.06,.03,"#111",.09,z+1,nt.td?.36:.27)}function Yt(G){o=G,zt=G.warna.u,q=G.warna.c;let X=G.kaw,nt=ae(zt)?"#111111":"#ffffff";Ct&&(u.remove(Ct),ne(Ct),Tt=null),Ct=new Ae,u.add(Ct),Dt=[],te=[];let z=["#1b2050","#25205a","#1a1d3a"][X];u.background=new Jt(z),u.fog=new tr(u.background,46,95),pt(()=>{Z(90,.3,74,X===0?"#3f7d46":X===1?"#5a5c6b":"#467a4c",0,-.3,-2),dt=5;for(let B=0;B<46;B++)Z(1+yt()*1.6,.02,.5+yt(),X===1?"#6a6c7c":"#4b8f53",(yt()-.5)*46,0,(yt()-.5)*36);{tt(2,"#fff3c4",-24,27,-40);for(let B=0;B<50;B++)tt(.09+yt()*.08,"#ffffff",(yt()-.5)*90,14+yt()*26,-42)}}),pt(()=>{Q(14,1.2,5,"#2b2f3a",0,0,-9.2),Z(14,.5,.06,zt,0,.35,-6.66);for(let B=0;B<14;B++)Z(.5,.5,.08,B%2?q:zt,-6.5+B,.35,-6.65);Z(13.8,.05,4.8,Ht(zt,.62),0,1.2,-9.2),[0,1,2].forEach(B=>Q(1.5,.4*(3-B),.45,"#3a3f4d",7.9,0,-8+(B-1)*-0+B*.45)),Q(11.6,5,.2,"#111",0,1.2,-11.4),[-6.4,6.4].forEach(B=>{Q(.3,9,.3,"#9aa0aa",B,0,-11.2),Q(.3,9,.3,"#9aa0aa",B,0,-6.9),Q(.26,.26,4.4,"#9aa0aa",B,8.8,-9.05)}),Q(13,.28,.28,"#9aa0aa",0,8.8,-11.2),Q(13,.28,.28,"#9aa0aa",0,8.8,-6.9),[-5,-3,-1,1,3,5].forEach((B,at)=>{Q(.35,.4,.4,"#22252e",B,8.35,-6.85),tt(.17,["#ffe45c","#ff8a8a","#fff"][at%3],B,8.35,-6.75)}),[-7.9,7.9].forEach(B=>{for(let at=0;at<3;at++)Q(1.35,1.25,1,"#1d2029",B,0+at*1.3,-6.4-(B>0,0)),ut(.42,.42,.06,"#4a4f5e",B,.6+at*1.3,-5.88,Math.PI/2),ut(.16,.16,.08,"#111",B,.6+at*1.3,-5.85,Math.PI/2)}),It(11.2,4.7,0,3.75,-11.28,(B,at,vt)=>{let Et=B.createLinearGradient(0,0,0,vt);Et.addColorStop(0,zt),Et.addColorStop(1,Ht(zt,.55)),B.fillStyle=Et,B.fillRect(0,0,at,vt),B.save(),B.globalAlpha=.13,B.fillStyle="#fff";for(let pe=0;pe<24;pe+=2)B.beginPath(),B.moveTo(at/2,vt*1.05),B.arc(at/2,vt*1.05,at,Math.PI+pe*Math.PI/24,Math.PI+(pe+1)*Math.PI/24),B.fill();B.restore(),B.fillStyle="#FFE45C",B.fillRect(0,vt*.88,at,vt*.12);let Ot=(pe,Ue)=>Math.min(Ue,at*1.4/Math.max(6,pe.length)),Kt=G.tajuk.toUpperCase(),se=G.sub.toUpperCase(),Te=G.tempat.toUpperCase();Pt(B,Kt,at/2,vt*.2,Ot(Kt,vt*.17),nt),Pt(B,se,at/2,vt*.38,Ot(se,vt*.1),nt==="#ffffff"?"#FFE45C":nt),Pt(B,Te,at/2,vt*.945,Ot(Te,vt*.062),"#111")})}),[[-4.4,"#ffffff",1,G.tudung>.2?{td:zt}:{panjang:1}],[-3.2,"#ffffff",0,{songkok:G.tudung>.2}],[3.2,"#ffffff",3,{}],[4.4,"#ffffff",2,{td:G.tudung>.2?"#f8fafc":null}]].forEach(([B,at,vt,Et])=>pt(()=>{Q(.75,.14,.7,"#3a3f4d",0,.3,0),Q(.75,.9,.13,"#3a3f4d",0,.42,-.36),le(at,vt,Object.assign({duduk:1},Et))},B,1.25,-10,0)),pt(()=>{Q(.95,1.02,.55,"#a9683a",0,0,0),Q(1.1,.1,.7,"#7a4524",0,1.02,0),Z(.55,.5,.04,"#FFE45C",0,.3,.29),ut(.02,.02,.4,"#22252e",0,1.1,.1),st(.07,"#22252e",0,1.55,.1)},0,1.25,-7.35),Ft=pt(()=>{le(G.saya.baju,G.saya.kulit,{tanpaLengan:1,songkok:G.saya.songkok,td:G.saya.tudung,rambut:G.saya.rambut,panjang:G.saya.panjang}),Z(.12,.12,.04,G.saya.lencana,.16,1.4,.33)},0,1.25,-8.15),Ft.scale.setScalar(1.12),[-1,1].forEach(B=>{let at=pt(()=>{ut(.09,.09,.5,G.saya.baju,0,-.5,0),st(.1,Bt[0],0,-.55,0)},.33*B,1.52,0,0,Ft);at.userData.s=B,Dt.push(at)}),[-5,-1.7,1.7,5].forEach((B,at)=>{let vt=new Xi(1.7,11,18,1,!0);vt.translate(0,-5.5,0);let Et=new de(vt,new xe({color:["#ffe45c","#ffffff","#ffffff","#ffe45c"][at],transparent:!0,opacity:.1,depthWrite:!1,side:Xe,blending:Zi,fog:!1}));Et.position.set(B,8.4,-6.8),Et.userData.i=at,Ct.add(Et),te.push(Et)}),pt(()=>{let B=[[-11.6,-5],[-11.6,3],[-11.6,11],[11.6,-5],[11.6,3],[11.6,11]];B.forEach(([vt,Et])=>ut(.07,.07,5,"#d8dbe2",vt,0,Et));let at=(vt,Et)=>{for(let Ot=0;Ot<=12;Ot++){let Kt=Ot/12,se=4.95-Math.sin(Kt*Math.PI)*1;tt(.11,["#ffe9a0","#ffd24d","#fff6d8"][Ot%3],vt[0]+(Et[0]-vt[0])*Kt,se,vt[1]+(Et[1]-vt[1])*Kt)}};at(B[0],B[1]),at(B[1],B[2]),at(B[3],B[4]),at(B[4],B[5]),at(B[2],B[5]),[-9.6,9.6].forEach((vt,Et)=>[-1.2,0,1.2].forEach((Ot,Kt)=>{Math.abs(vt+Ot)<8.6||(ut(.04,.04,4,"#d9b13b",vt+Ot,0,-9.5),Q(.85,1.7,.05,Kt%2?q:zt,vt+Ot+.45,2.2,-9.5))}))});let rt=(B,at,vt,Et,Ot,Kt)=>pt(()=>{Q(2.9,.95,.95,"#c98a4b",0,0,.3),Z(2.7,.06,.9,"#fffdf0",0,.95,.3),[-1.4,1.4].forEach(se=>ut(.05,.05,2.5,"#d8dbe2",se,0,-.6));for(let se=0;se<6;se++)Z(.5,.1,2.1,se%2?"#ffffff":Ot,-1.25+se*.5,2.45,.1);ot(2.4,.07,.08,"#fff6d8",0,2.3,.4),Kt(),le(Ot,1,{td:Et==="BURGER"?null:"#f1d9a8"}),It(2.6,.55,0,2.95,.75,(se,Te,pe)=>{se.fillStyle="#111",se.fillRect(0,0,Te,pe),Pt(se,Et,Te/2,pe/2+2,pe*.6,"#FFE45C")})},B,0,at,vt),j=()=>["#ff7a3d","#8ed14f","#f06aa0","#f7d64a"].forEach((B,at)=>{ut(.17,.15,.42,B,-.95+at*.6,1.02,.4)}),gt=()=>{Q(1,.1,.6,"#22252e",-.5,1,.35),[-.75,-.3].forEach(B=>{ut(.13,.15,.14,"#e0a458",B,1.1,.35)}),ut(.08,.08,.3,"#d7262e",.5,1,.35),ut(.08,.08,.3,"#F2B705",.75,1,.35)};rt(-14,1,1.25,"AIR BALANG","#137a55",j),rt(14,0,-1.25,"BURGER","#d7262e",gt),rt(-14.3,6,1.35,"KEROPOK LEKOR","#2a4fc0",()=>{ut(.4,.3,.22,"#4a4f5e",-.3,1,.35);for(let B=0;B<5;B++)Z(.4,.09,.1,"#a77a5a",.6,1+B*.05,.2+B*.08)}),X===1&&(rt(14.3,5,-1.35,"APAM BALIK","#F2B705",gt),rt(-14.6,11,1.45,"NASI LEMAK","#e07a5f",j),rt(14.6,10,-1.45,"ABC","#7B4FD0",j)),pt(()=>{if(dt=21,X===0){let B=(at,vt,Et)=>{[-1.4,1.4].forEach(Ot=>[-1,1].forEach(Kt=>Q(.2,.9,.2,"#5f3319",at+Ot*Et,0,vt+Kt*Et))),Q(3.8*Et,1.9*Et,2.8*Et,"#9a6237",at,.9,vt),Q(4.7*Et,.25,2.2*Et,"#6d2a20",at,.9+2.2*Et,vt+.9*Et,0,.55),Q(4.7*Et,.25,2.2*Et,"#6d2a20",at,.9+2.2*Et,vt-.9*Et,0,-.55),ot(.7,.8,.06,"#ffd977",at-1*Et,1.6,vt+1.42*Et),ot(.7,.8,.06,"#ffd977",at+1*Et,1.6,vt+1.42*Et)};B(-17,-15,1.2),B(17,-16,1.3),B(-24,-8,1.1),B(24,-7,1.1),[[-11,-17,7],[-20.5,-13,6],[11,-18,8],[21,-12,6.5],[4,-20,7.5],[-4.5,-21,8.5],[-18,4,6.5],[19,9,6],[27,-14,8],[-28,-15,8]].forEach(([at,vt,Et])=>{ut(.14,.24,Et,"#7a5634",at,0,vt,0,.05);for(let Ot=0;Ot<7;Ot++){let Kt=Ot*.9;Q(2,.09,.42,Ot%2?"#2f8f4e":"#267a42",at-.15+Math.cos(Kt)*.9,Et-.1,vt+Math.sin(Kt)*.9,-Kt,0,-.35)}})}if(X===1){let B=["#e9c46a","#e07a5f","#81b29a","#f2cc8f","#6d9dc5","#d8a7b1"];for(let at=0;at<14;at++){let vt=-27.5+at*4.2,Et=-17;Q(4,6.4,3,B[at%6],vt,0,Et),Z(3.4,2,.1,"#3a4a63",vt,.2,Et+1.52),ot(3.6,.5,.12,["#ff6b6b","#ffe45c","#7ce0ff","#8ff0a4"][at%4],vt,2.5,Et+1.55),[-1.1,0,1.1].forEach(Ot=>(yt()<.6?ot:Z)(.7,1.2,.08,"#ffd977",vt+Ot,4,Et+1.53))}}X===2&&[[-24,-20,15],[-15,-24,19],[-6,-26,23],[4,-25,20],[13,-23,24],[23,-20,17]].forEach(([B,at,vt],Et)=>{Q(7,vt,4,["#5b6a94","#6f7fae","#4f5d86"][Et%3],B,0,at);for(let Kt=1.4;Kt<vt-1;Kt+=1.6){Z(7,.12,.3,"#8f9cc4",B,Kt-.35,at+2.1);for(let se=-2.8;se<=2.8;se+=1.12)yt()<.62&&ot(.62,.75,.06,yt()<.3?"#cfe8ff":"#ffd977",B+se,Kt,at+2.03)}}),[[-9,16.5,"#2a4fc0"],[-4.5,17,"#ffffff"],[5,16.8,"#F2B705"],[9.5,16.5,"#137a55"]].forEach(([B,at,vt])=>{Q(2.9,.7,1.5,vt,B,.3,at),Q(1.6,.6,1.35,"#9fd4ee",B-.1,1,at),[-.9,.9].forEach(Et=>ut(.32,.32,1.6,"#15151b",B+Et,.02,at,Math.PI/2))})}),Rt(X);{let at=new Je(.2,.13),vt=new xe({side:Xe});Xt=new Sn(at,vt,420);let Et=new Float32Array(420*4),Ot=new Jt;for(let Kt=0;Kt<420;Kt++)y.compose(P.set((yt()-.5)*20,0,-7+yt()*13),R.setFromEuler(H.set(yt()*6,yt()*6,0)),Y),Xt.setMatrixAt(Kt,y),Xt.setColorAt(Kt,Ot.set(["#FFE45C",zt,"#ffffff","#7ce0ff"][Kt%4])),Et.set([yt()*6.28,yt(),0,0],Kt*4);at.setAttribute("aP",new fi(Et,4)),vt.onBeforeCompile=Kt=>{Kt.uniforms.uT=At.uT,Kt.vertexShader=Kt.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aP; uniform float uT;`).replace("#include <project_vertex>","vec4 mvPosition = instanceMatrix * vec4(transformed, 1.0); float jt = mod(aP.y * 9.0 - uT * 1.9, 9.0); mvPosition.y += jt; mvPosition.x += sin(uT * 2.0 + aP.x) * .4; mvPosition = modelViewMatrix * mvPosition; gl_Position = projectionMatrix * mvPosition;")},Xt.frustumCulled=!1,Xt.visible=!1,Ct.add(Xt)}}let Wt=0,F=0,v=[];function J(G){let X=f.aspect<1,nt=X?.62:1;if(G===2)return{p:new K(X?1.7:2.6,X?5:4.1,X?-11.1:-10.9),q:new K(X?-.4:-1.2,.6,X?2:2.5),f:X?62:48};let z=G?new K(0,3.3,-9):new K(0,X?1.2:2.2,-2.5),rt=(G?new K(.2,.17,1):new K(X?.42:.5,X?.72:.5,1)).normalize(),j=f.clone(),gt=G?[[-7*nt,.6,-9],[7*nt,.6,-9],[-6.6*nt,6.8,-11],[6.6*nt,6.8,-11]]:[[-13*nt,0,-7],[13*nt,0,-7],[-11*nt,0,12],[11*nt,0,12],[-7*nt,8.9,-11],[7*nt,8.9,-11]];j.fov=34,j.updateProjectionMatrix();let B=5,at=74;for(let vt=0;vt<22;vt++){let Et=(B+at)/2;j.position.copy(z).addScaledVector(rt,Et),j.lookAt(z),j.updateMatrixWorld(),gt.every(([Ot,Kt,se])=>(P.set(Ot,Kt,se).project(j),Math.abs(P.x)<.97&&Math.abs(P.y)<(G?.8:.9)))?at=Et:B=Et}return{p:z.clone().addScaledVector(rt,at),q:z,f:34}}function lt(G,X){F=G;let nt=++Wt,z=J(G),rt=f.position.clone(),j=d.target.clone(),gt=f.fov,B=vt=>{f.position.lerpVectors(rt,z.p,vt),d.target.lerpVectors(j,z.q,vt),f.fov=gt+(z.f-gt)*vt,f.updateProjectionMatrix(),f.lookAt(d.target)};if(i.pandang(G),X||n||G===2||gt>40){B(1),d.enabled=!0,d.update(),M();return}d.enabled=!1;let at=0;v.push(vt=>{if(nt!==Wt)return!0;at=at||vt;let Et=Math.min(1,(vt-at)/1100);if(B(Et<.5?4*Et*Et*Et:1-Math.pow(-2*Et+2,3)/2),Et>=1)return d.enabled=!0,d.update(),!0}),M()}let _=!1,D=[],U=0,S=.08,b=0,L=0,T=-1,x={fps:0};function M(){!_&&!s&&(_=!0,requestAnimationFrame(k))}function k(G){if(_=!1,s)return;let X=G-U;if(U=G,X>0&&X<400){if(D.push(X),D.length>=30){let j=1e3*D.length/D.reduce((gt,B)=>gt+B,0);if(D=[],x.fps=Math.round(j),j<45&&h>1)h=Math.max(1,h-.25),l.setPixelRatio(h);else if(j<28&&h<=1&&a>240&&o)a=240,Rt(o.kaw);else if(j<12&&a<=240){if(++r===2&&i.perlahan&&(i.perlahan(x.fps),s))return}else r=0}}else D=[];let nt=Math.min(.05,X/1e3||0);At.uT.value+=n?0:nt;let z=At.uT.value;At.uSorak.value+=(S-At.uSorak.value)*Math.min(1,nt*5),At.uHadir.value+=Math.sign(b-At.uHadir.value)*Math.min(Math.abs(b-At.uHadir.value),nt*.42),n&&(At.uSorak.value=S,At.uHadir.value=b),At.uHadir.value!==T&&(T=At.uHadir.value,i.hadir(T)),Ft&&(Ft.rotation.y=Math.sin(z*.9)*.28*L,Ft.position.y=1.25+Math.abs(Math.sin(z*4))*.04*L,Dt.forEach(j=>{let gt=j.userData.s;j.rotation.z=gt*(.25+L*(gt>0?1.9+Math.sin(z*5)*.55:.55+Math.sin(z*3.1)*.4)),j.rotation.x=-.5-L*.35})),te.forEach(j=>{j.rotation.z=Math.sin(z*.7+j.userData.i*1.7)*.4,j.rotation.x=-.55+Math.sin(z*.5+j.userData.i)*.25,j.material.opacity=(.07+At.uSorak.value*.09)*(F===2?.35:1)});let rt=v;v=[],v=rt.filter(j=>j(G)!==!0).concat(v),l.render(u,f),(!document.hidden&&!n||v.length)&&M()}d.addEventListener("change",M),document.addEventListener("visibilitychange",M),t.addEventListener("webglcontextlost",G=>{G.preventDefault(),!s&&i.hilang&&i.hilang()});function O(){let G=e.getBoundingClientRect();s||!G.width||!G.height||(l.setSize(G.width,G.height,!1),f.aspect=G.width/G.height,f.updateProjectionMatrix(),lt(F,!0))}let $=0,ct=new ResizeObserver(()=>{cancelAnimationFrame($),$=requestAnimationFrame(O)});ct.observe(e),O();function St(G){G.hadir!==void 0&&(b=G.hadir),G.kini!==void 0&&(At.uHadir.value=G.kini),G.sorak!==void 0&&(S=G.sorak),G.cakap!==void 0&&(L=G.cakap),G.konfeti!==void 0&&Xt&&(Xt.visible=G.konfeti&&!n),M()}return Object.assign(x,{pasang:G=>{Yt(G),M()},kamera:lt,suasana:St,keadaan:()=>({hadir:At.uHadir.value,sorak:At.uSorak.value,tuju:S,sudut:F,konfeti:!!(Xt&&Xt.visible),bil:Tt?Tt.children[0].count:0}),mati:()=>{s=!0,cancelAnimationFrame($),ct.disconnect(),d.dispose(),document.removeEventListener("visibilitychange",M),Ct&&ne(Ct),[E,N,C,wt,Ut,$t,xt,g].forEach(G=>G.dispose()),Object.values(bt).forEach(G=>G.dispose()),l.dispose()}})}var tf="#111111";function ef(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new gn({canvas:t,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new ln,h=new Le(34,1,.1,300),u=new cn(16777215,14203274,2);c.add(u);let f=new $e(16773320,1.7);f.position.set(7,12,9),c.add(f);let d=new $e(16769696,1.2);d.position.set(0,7,-14),c.add(d);let p=new Ke(new Uint8Array([120,195,255]),3,1,on);p.needsUpdate=!0;let w=new tn({vertexColors:!0,gradientMap:p}),m=new xe({color:tf,side:Re}),g=new xe({vertexColors:!0}),E=null,N=.05,C=new me,V=new ke,I=new an,y=new K,R=new K(1,1,1);function H(T,x){let M=new Jt(x),k=T.attributes.position.count,O=new Float32Array(k*3);for(let $=0;$<k;$++)O[$*3]=M.r,O[$*3+1]=M.g,O[$*3+2]=M.b;return T.setAttribute("color",new Ve(O,3)),T}function P(T,x,M,k,O,$,ct,St,G,X){C.compose(y.set(k,O,$),V.setFromEuler(I.set(St||0,ct||0,G||0)),R),T.applyMatrix4(C),H(T,M),(X?E.n:E.g).push(T),x&&(x.applyMatrix4(C),E.h.push(x))}let Y=(T,x,M,k,O,$,ct,St,G,X)=>P(new he(T,x,M),new he(T+N*2,x+N*2,M+N*2),k,O,$+x/2,ct,St,G,X),et=(T,x,M,k,O,$,ct,St)=>P(new he(T,x,M),null,k,O,$+x/2,ct,St),W=(T,x,M,k,O,$,ct,St)=>P(new he(T,x,M),null,k,O,$+x/2,ct,St,0,0,1),Q=(T,x,M,k,O)=>P(new Ne(T,8,6),null,x,M,k,O,0,0,0,1),Z=(T,x,M,k,O,$,ct,St,G,X)=>P(new Pe(T,x,M,X||12),new Pe(T+N,x+N,M+N*2,X||12),k,O,$+M/2,ct,0,St,G),ot=(T,x,M,k,O,$)=>{let ct=new Ne(T,14,10),St=new Ne(T+N,14,10);$&&(ct.scale(1,$,1),St.scale(1,$,1)),P(ct,St,x,M,k,O)};function tt(T,x,M,k,O,$){let ct=E;E={g:[],h:[],n:[],t:[]},T();let St=new Ae;return[["g",w],["h",m],["n",g]].forEach(([G,X])=>{E[G].length&&St.add(new de(qe(E[G]),X))}),E.t.forEach(G=>St.add(G)),St.position.set(x||0,M||0,k||0),St.rotation.y=O||0,($||Bt).add(St),E=ct,St}function ut(T,x,M,k,O,$,ct){let St=document.createElement("canvas"),G=110;St.width=Math.round(T*G),St.height=Math.round(x*G),$(St.getContext("2d"),St.width,St.height);let X=new Cn(St);X.colorSpace=ze,X.anisotropy=4;let nt=new de(new Je(T,x),new xe({map:X}));nt.position.set(M,k,O),nt.rotation.y=ct||0,E.t.push(nt)}let st=(T,x,M,k,O,$)=>{T.fillStyle=$,T.font=`800 ${O}px PJS, sans-serif`,T.textAlign="center",T.textBaseline="middle",T.fillText(x,M,k)},pt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],It=7,Pt=()=>(It=It*16807%2147483647)/2147483647,Bt;function dt(T,x,M){M=M||{};let k=M.duduk?.5:.85;M.duduk?Y(.4,.16,.5,"#2b2f3a",0,.42,.22):(Z(.13,.13,.85,"#2b2f3a",-.14,0,0),Z(.13,.13,.85,"#2b2f3a",.14,0,0)),Z(.3,.36,.75,T,0,k,0),M.tanpaLengan||(Z(.09,.09,.55,T,-.4,k+.12,.12,-.5),Z(.09,.09,.55,T,.4,k+.12,.12,-.5)),M.td?(ot(.33,M.td,0,k+1,-.03,1.15),ot(.24,pt[x],0,k+1.02,.13)):(ot(.27,pt[x],0,k+1,0,1.1),ot(.275,"#1b1713",0,k+1.12,-.06,.8),M.songkok&&Z(.26,.28,.24,"#15151b",0,k+1.15,0)),et(.05,.06,.03,"#111",-.09,k+1,M.td?.36:.27),et(.05,.06,.03,"#111",.09,k+1,M.td?.36:.27)}let yt=[{n:8,r:1,w:"#dfe5ee",w2:"#aab4c4",b:"#2a4fc0"},{n:10,r:1.05,w:"#F2C230",w2:"#d99a12",b:"#C8102E"},{n:12,r:1.12,w:"#F2C230",w2:"#ffffff",b:"#137a55"},{n:16,r:1.22,w:"#F2C230",w2:"#ffe9a0",b:"#6B3FA0"}];function At(T,x,M){let k=new wi;for(let O=0;O<=T*2;O++){let $=O*Math.PI/T,ct=O%2?M:x;k[O?"lineTo":"moveTo"](Math.sin($)*ct,Math.cos($)*ct)}return k}function Nt(T,x,M,k){let O={depth:x,bevelEnabled:!0,bevelThickness:.03,bevelSize:.03,bevelSegments:1,curveSegments:20},$=new Ei(T,O);$.translate(0,0,k),$.deleteAttribute("uv");let ct=$.index?$.toNonIndexed():$;H(ct,M),E.g.push(ct)}function wt(T){let x=yt[T],M=new Ae,k=E;E={g:[],h:[],n:[],t:[]};let O=(nt,z,rt,j,gt)=>{let B=new Ei(At(nt,z,rt),{depth:j,bevelEnabled:!1});return B.translate(0,0,gt),B};if(Nt(At(x.n,x.r,x.r*.62),.1,x.w,-.05),T>=1&&Nt(At(x.n,x.r*.8,x.r*.5),.1,x.w2,.06),T>=3){let nt=At(24,x.r*1.28,x.r*.9);Nt(nt,.05,"#ffe9a0",-.12)}let $=new Pe(x.r*.42,x.r*.42,.34,28).toNonIndexed();$.rotateX(Math.PI/2),$.deleteAttribute("uv"),H($,x.w),E.g.push($);let ct=new Pe(x.r*.33,x.r*.33,.4,28).toNonIndexed();ct.rotateX(Math.PI/2),ct.deleteAttribute("uv"),H(ct,x.b),E.g.push(ct),Nt(At(5,x.r*.22,x.r*.1),.05,"#fff",.2);let St=new de(qe(E.g),w),G=T>=3?x.r*1.36:x.r*1.09,X=new de(O(T>=3?24:x.n,G,G*(T>=3?.72:.65),.1,T>=3?-.16:-.09),Ut);return M.add(St,X),E=k,M}let Ut=new xe({color:tf,side:Re}),$t,xt=[],kt=[],ie,ht,Mt=[],bt=null,Ct=[],Tt=0;function Ft(T,x){let M=x.jan;Tt=T,Bt&&(c.remove(Bt),Bt.traverse(X=>{X.geometry&&X.geometry.dispose(),X.material&&![w,m,g,Ut].includes(X.material)&&X.material.dispose(),X.isInstancedMesh&&X.dispose()})),Bt=new Ae,c.add(Bt),Mt=[],xt=[],kt=[],Ct=[],c.background=new Jt("#7a1326"),It=9,tt(()=>{et(24,.3,30,"#e9dcc0",0,-.3,0);for(let X=0;X<12;X++)for(let nt=0;nt<15;nt++)(X+nt)%2&&et(2,.01,2,"#dccba6",-11+X*2,0,-14+nt*2);Y(3,.04,20,"#F2B705",0,0,5),et(2.4,.05,20,"#C8102E",0,.001,5),Y(11,.35,5,"#8f1d2c",0,0,-8),Y(9.6,.35,4.2,"#a92338",0,.35,-8.4),et(9.4,.04,.1,"#F2C230",0,.62,-6.28),et(10.8,.04,.1,"#F2C230",0,.27,-5.48),Y(24,9,.4,"#f4ecda",0,0,-11.2);for(let X=0;X<15;X++)Z(.42,.42,7.2,X%2?"#F2C230":"#f7d25a",-5.6+X*.8,.7,-10.8);for(let X=0;X<9;X++)ot(.85,"#E0A90E",-5.6+X*1.4,7.9,-10.6,.55);Y(12.4,.5,.9,"#C8102E",0,8,-10.6),et(12.4,.12,.95,"#F2C230",0,8.02,-10.6),[-7.6,7.6].forEach(X=>[-9,-3.5,2,7.5].forEach(nt=>{Z(.42,.5,8.4,"#fffaf0",X,0,nt),Y(1.3,.4,1.3,"#F2C230",X,0,nt),Y(1.3,.35,1.3,"#F2C230",X,8.2,nt)})),[-1,1].forEach(X=>{Z(.32,.22,.6,"#c8573a",X*4.3,.7,-7.4),[[0,1.75,.5],[-.3,1.5,.38],[.3,1.5,.38]].forEach(([nt,z,rt])=>ot(rt,nt?"#ff9ab0":"#fff",X*4.3+nt,z,-7.4))})}),[2.5,-4].forEach(X=>tt(()=>{Z(.04,.04,1.4,"#d9b13b",0,.3,0),Z(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let nt=0;nt<10;nt++){let z=nt*Math.PI/5;Q(.16,"#fff6c9",Math.cos(z)*1.2,.5,Math.sin(z)*1.2)}},0,7,X));let k=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],O=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"];[-1,1].forEach(X=>{for(let nt=0;nt<5;nt++)for(let z=0;z<2;z++){let rt=X*(3.1+z*1.5),j=-2.2+nt*1.9,gt=Math.floor(Pt()*9),B=tt(()=>{Y(.75,.12,.7,"#8f1d2c",0,.3,0),Y(.75,.85,.12,"#8f1d2c",0,.42,-.36),dt(k[(gt+nt)%6],gt%4,{duduk:1,tanpaLengan:1,td:(gt+z)%2?O[gt%4]:null,songkok:!((gt+z)%2)&&gt%3<2})},rt,0,j,-X*.75+Math.PI),at=[-1,1].map(vt=>{let Et=tt(()=>{Z(.08,.08,.5,k[(gt+nt)%6],0,-.25,.22,-1.1),ot(.1,pt[gt%4],0,.12,.5)},.28*vt,1.05,.12,0,B);return Et.userData.q=vt,Et.userData.f=Pt()*6,Et});Mt.push(...at)}}),tt(()=>{Z(.35,.5,1.1,"#7a4524",0,0,0),Z(.62,.62,.1,"#F2C230",0,1.1,0,0,0,20),Y(.95,.2,.95,"#C8102E",0,1.2,0),[-1,1].forEach(X=>[-1,1].forEach(nt=>ot(.09,"#F2C230",X*.48,1.28,nt*.48)))},0,.7,-8.2),$t=new Ae,Bt.add($t);let $=M?"#1f3a93":"#22252e";tt(()=>{Z(.3,.36,.75,$,0,.85,0),M?Z(.36,.46,.85,$,0,.06,0):(Z(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(nt=>ot(.035,"#F2C230",0,1.2+nt*.15,.34))),x.tudung?(ot(.33,"#F2C230",0,1.85,-.03,1.15),ot(.24,pt[x.kulit||0],0,1.87,.13)):(ot(.27,pt[x.kulit||0],0,1.85,0,1.1),ot(.275,x.rambut||"#1b1713",0,1.97,-.06,.8),x.panjang&&ot(.29,x.rambut||"#1b1713",0,1.77,-.12,1.2),x.songkok&&Z(.26,.28,.24,"#15151b",0,2,0));let X=x.tudung?.36:.27;et(.05,.06,.03,"#111",-.09,1.85,X),et(.05,.06,.03,"#111",.09,1.85,X);{let nt=new Gn(.065,.016,6,10,Math.PI);nt.rotateZ(Math.PI),P(nt,null,"#7a2a20",0,1.75,X-.005)}},0,0,0,0,$t),M||[-1,1].forEach(X=>{let nt=tt(()=>Z(.13,.13,.8,"#22252e",0,-.8,0),.15*X,.82,0,0,$t);nt.userData.q=X,xt.push(nt)}),[-1,1].forEach(X=>{let nt=tt(()=>{Z(.09,.1,.55,$,0,-.55,0),ot(.1,pt[x.kulit||0],0,-.6,0)},.37*X,1.5,0,0,$t);nt.userData.q=X,kt.push(nt)});let ct=tt(()=>{[[.4,.2,["#2a4fc0","#F2C230","#F2C230","#F2C230"][T]],[.405,.05,T?"#C8102E":"#ffffff"]].forEach(([nt,z,rt])=>{let j=new Pe(nt,nt,z,28,1,!1);j.scale(1.5,1,1),P(j,null,rt,0,1.24,0,0,0,.86)})},0,0,0,0,$t);ct.visible=!1,$t.userData.sel=ct,ie=wt(T),Bt.add(ie),ht=new Ae;for(let X=0;X<14;X++){let nt=new Je(.16,9);nt.translate(0,4.9,0);let z=new de(nt,new xe({color:"#FFE45C",transparent:!0,opacity:.3,depthWrite:!1,side:Xe,blending:Zi}));z.rotation.z=X*Math.PI/7,ht.add(z)}ht.visible=!1,Bt.add(ht);let St=[90,160,260,420][T];bt=new Sn(new Je(.2,.13),new xe({side:Xe}),St),bt.userData.d=[...Array(St)].map(()=>(()=>{let X=(Pt()-.5)*13;return[X,Pt()*9,Math.abs(X)<1.5?-10+Pt()*3:-10+Pt()*8,Pt()*6.28,.8+Pt()]})());let G=new Jt;for(let X=0;X<St;X++)bt.setColorAt(X,G.set(["#FFE45C","#ffffff","#E4002B","#F2C230"][X%4]));bt.visible=!1,bt.frustumCulled=!1,Bt.add(bt)}let Dt=T=>(T=Math.max(0,Math.min(1,T)),T*T*(3-2*T)),te=T=>T<=0?0:T>=1?1:1+2.4*Math.pow(T-1,3)+1.4*Math.pow(T-1,2),Xt=2.4,zt=4.8,q=6.1,ae=0,Ht=!1,ne=new K,Rt=new K;function le(T,x,M){h.position.copy(T),h.fov=M,h.updateProjectionMatrix(),h.lookAt(x)}function Yt(T,x){let M=h.aspect<1,k=Dt(T/Xt),O=9-k*15.4,$=O>-5.6?0:O>-6.4?.35:.7,ct=T<Xt?1:0;$t.position.set(0,$+ct*Math.abs(Math.sin(T*9))*.05,O),$t.rotation.y=Math.PI+Dt((T-zt+.5)/.5)*Math.PI,xt.forEach(B=>{B.rotation.x=ct*Math.sin(T*9)*.6*B.userData.q});let St=Dt((T-3.6)/.5)*(1-Dt((T-4.4)/.4)),G=T>5?Math.sin(Math.min(1,(T-5)/.3)*Math.PI/2):0;kt.forEach(B=>{B.rotation.x=-ct*Math.sin(T*9)*.5*B.userData.q-St*1.2,B.rotation.z=B.userData.q*(.15+(B.userData.q>0?G*(2.5+Math.sin(x*8)*.25):0))});let X=Dt((T-Xt)/.7),nt=Dt((T-3.75)/.55),z=ne.set(.2,1.25,.42).applyAxisAngle(y.set(0,1,0),$t.rotation.y).add($t.position);ie.position.set(0,2.2+X*1.35,-8.2).lerp(z,nt);let rt=(.42+X*.5)*(1-nt)+.24*nt;ie.scale.setScalar(rt),ie.rotation.set((1-X)*-1.2,X*(1-nt)*(x*3.4)+nt*$t.rotation.y,0),ht.visible=T>Xt+.2&&T<4.1,ht.position.copy(ie.position).z-=.3,ht.rotation.z=x*.5,ht.scale.setScalar(Dt((T-Xt-.2)/.5)*(1-Dt((T-3.7)/.4))),$t.userData.sel.visible=T>4.15,$t.userData.sel.scale.setScalar(Math.max(.01,te((T-4.15)/.4)));let j=T>4.6?1:0;Mt.forEach(B=>{B.rotation.y=-B.userData.q*(j?.32+.3*Math.abs(Math.sin(x*11+B.userData.f)):.1)}),bt.visible=T>4.9,bt.visible&&(bt.userData.d.forEach((B,at)=>{let vt=((B[1]-(T-q)*B[4]*1.4)%9+9)%9;C.compose(y.set(B[0]+Math.sin(x*1.5+B[3])*.3,vt,B[2]),V.setFromEuler(I.set(x*2+B[3],x*1.4+B[3],0)),R),bt.setMatrixAt(at,C)}),bt.instanceMatrix.needsUpdate=!0);let gt=M?1.25:1;if(T<Xt){let B=Dt(T/Xt);le(ne.set(2.4-B*1.2,3.1+B*.5,O+6.2*gt),Rt.set(0,1.7+B*.7,O-5),44)}else if(T<4.05){let B=Dt((T-Xt)/1.4);le(ne.set(-1.6+B*.9,3.4,-8.2+(4.4-B*.9)*gt),Rt.set(0,3.2,-8.2),40)}else if(T<4.95){let B=Dt((T-4.05)/.9);le(ne.set((1-B)*1.7,2.75,-6.4+4.6*gt),Rt.set(0,2,-6.4),38)}else if(T<q){let B=Dt((T-4.95)/1.2);le(ne.set(-2.3+B*.5,3.7,-9.7),Rt.set(.5,1.3,-1.5),M?58:46)}else{let B=Dt((T-q)/1.4);le(ne.set((1-B)*-.9,2.5,-6.4+(5.6+B*.5)*gt),Rt.set(0,M?1.45:1.35,-6.4),38)}}let Wt=!1,F=0,v=[],J=!1,lt=!1,_={fps:0};function D(){!Wt&&!s&&J&&(Wt=!0,requestAnimationFrame(U))}function U(T){if(Wt=!1,s)return;let x=T-F;if(F=T,x>0&&x<400){if(v.push(x),v.length>=24){let M=1e3*v.length/v.reduce((k,O)=>k+O,0);if(v=[],_.fps=Math.round(M),M<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(M<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(_.fps),s))return}else r=0}}else v=[];ae+=Math.min(.05,Math.max(0,x/1e3)),S(),!s&&!document.hidden&&!(n&&Ht)&&D()}function S(){Yt(ae,ae),a.render(c,h),ae>4.6&&!lt&&(lt=!0,i.tepuk&&i.tepuk()),ae>=q&&!Ht&&(Ht=!0,i.kad())}function b(){let T=e.getBoundingClientRect();s||!T.width||!T.height||(a.setSize(T.width,T.height,!1),h.aspect=T.width/T.height,h.updateProjectionMatrix(),J&&(Yt(ae,ae),a.render(c,h)))}let L=new ResizeObserver(b);return L.observe(e),b(),document.addEventListener("visibilitychange",D),t.addEventListener("webglcontextlost",T=>{T.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(_,{pasang:T=>{Ft(T.tahap,T.saya),ae=n?q:0,Ht=lt=!1,J=!0,F=0,D()},langkau:()=>{ae<q&&(ae=q,D())},ke:T=>{ae=T,D()},masa:()=>ae,mati:()=>{s=!0,L.disconnect(),document.removeEventListener("visibilitychange",D),Bt&&Bt.traverse(T=>{T.geometry&&T.geometry.dispose(),T.material&&T.material.dispose(),T.isInstancedMesh&&T.dispose()}),[w,m,g,Ut,p].forEach(T=>T.dispose()),a.dispose()}})}var W_="#111111";function nf(i){let t=i.kanvas,e=i.bekas,n=matchMedia("(prefers-reduced-motion: reduce)").matches,s=!1,r=0,a=new gn({canvas:t,antialias:!0,powerPreference:"low-power"}),l=Math.min(window.devicePixelRatio||1,2);a.setPixelRatio(l);let c=new ln,h=new Le(34,1,.1,300),u=new cn(16777215,14203274,2);c.add(u);let f=new $e(16773320,1.7);f.position.set(7,12,9),c.add(f);let d=new $e(16769696,1.2);d.position.set(0,7,-14),c.add(d);let p=new Ke(new Uint8Array([120,195,255]),3,1,on);p.needsUpdate=!0;let w=new tn({vertexColors:!0,gradientMap:p}),m=new xe({color:W_,side:Re}),g=new xe({vertexColors:!0}),E=null,N=.05,C=new me,V=new ke,I=new an,y=new K,R=new K(1,1,1);function H(_,D){let U=new Jt(D),S=_.attributes.position.count,b=new Float32Array(S*3);for(let L=0;L<S;L++)b[L*3]=U.r,b[L*3+1]=U.g,b[L*3+2]=U.b;return _.setAttribute("color",new Ve(b,3)),_}function P(_,D,U,S,b,L,T,x,M,k){C.compose(y.set(S,b,L),V.setFromEuler(I.set(x||0,T||0,M||0)),R),_.applyMatrix4(C),H(_,U),(k?E.n:E.g).push(_),D&&(D.applyMatrix4(C),E.h.push(D))}let Y=(_,D,U,S,b,L,T,x,M,k)=>P(new he(_,D,U),new he(_+N*2,D+N*2,U+N*2),S,b,L+D/2,T,x,M,k),et=(_,D,U,S,b,L,T,x)=>P(new he(_,D,U),null,S,b,L+D/2,T,x),W=(_,D,U,S,b,L,T,x)=>P(new he(_,D,U),null,S,b,L+D/2,T,x,0,0,1),Q=(_,D,U,S,b)=>P(new Ne(_,8,6),null,D,U,S,b,0,0,0,1),Z=(_,D,U,S,b,L,T,x,M,k)=>P(new Pe(_,D,U,k||12),new Pe(_+N,D+N,U+N*2,k||12),S,b,L+U/2,T,0,x,M),ot=(_,D,U,S,b,L)=>{let T=new Ne(_,14,10),x=new Ne(_+N,14,10);L&&(T.scale(1,L,1),x.scale(1,L,1)),P(T,x,D,U,S,b)};function tt(_,D,U,S,b,L){let T=E;E={g:[],h:[],n:[],t:[]},_();let x=new Ae;return[["g",w],["h",m],["n",g]].forEach(([M,k])=>{E[M].length&&x.add(new de(qe(E[M]),k))}),E.t.forEach(M=>x.add(M)),x.position.set(D||0,U||0,S||0),x.rotation.y=b||0,(L||Bt).add(x),E=T,x}function ut(_,D,U,S,b,L,T){let x=document.createElement("canvas"),M=110;x.width=Math.round(_*M),x.height=Math.round(D*M),L(x.getContext("2d"),x.width,x.height);let k=new Cn(x);k.colorSpace=ze,k.anisotropy=4;let O=new de(new Je(_,D),new xe({map:k}));O.position.set(U,S,b),O.rotation.y=T||0,E.t.push(O)}let st=(_,D,U,S,b,L)=>{_.fillStyle=L,_.font=`800 ${b}px PJS, sans-serif`,_.textAlign="center",_.textBaseline="middle",_.fillText(D,U,S)},pt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],It=7,Pt=()=>(It=It*16807%2147483647)/2147483647,Bt;function dt(_,D,U){U=U||{};let S=U.duduk?.5:.85;U.duduk?Y(.4,.16,.5,"#2b2f3a",0,.42,.22):(Z(.13,.13,.85,"#2b2f3a",-.14,0,0),Z(.13,.13,.85,"#2b2f3a",.14,0,0)),Z(.3,.36,.75,_,0,S,0),U.tanpaLengan||(Z(.09,.09,.55,_,-.4,S+.12,.12,-.5),Z(.09,.09,.55,_,.4,S+.12,.12,-.5)),U.td?(ot(.33,U.td,0,S+1,-.03,1.15),ot(.24,pt[D],0,S+1.02,.13)):(ot(.27,pt[D],0,S+1,0,1.1),ot(.275,"#1b1713",0,S+1.12,-.06,.8),U.songkok&&Z(.26,.28,.24,"#15151b",0,S+1.15,0)),et(.05,.06,.03,"#111",-.09,S+1,U.td?.36:.27),et(.05,.06,.03,"#111",.09,S+1,U.td?.36:.27)}let yt=[],At,Nt=[],wt=null,Ut="ketua",$t=-1;function xt(_,D){let U=new Ae;Bt.add(U);let S=_.jan,b=pt[_.kulit||0];tt(()=>{Z(.3,.36,.75,D,0,.85,0),S?Z(.36,.46,.85,D,0,.06,0):(Z(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(M=>ot(.035,"#F2C230",0,1.2+M*.15,.34))),_.tudung?(ot(.33,_.tudung===!0?"#F2C230":_.tudung,0,1.85,-.03,1.15),ot(.24,b,0,1.87,.13)):(ot(.27,b,0,1.85,0,1.1),ot(.275,_.rambut||"#1b1713",0,1.97,-.06,.8),_.panjang&&ot(.29,_.rambut||"#1b1713",0,1.77,-.12,1.2),_.songkok&&Z(.26,.28,.24,"#15151b",0,2,0));let x=_.tudung?.36:.27;et(.05,.06,.03,"#111",-.09,1.85,x),et(.05,.06,.03,"#111",.09,1.85,x);{let M=new Gn(.06,.015,6,10,Math.PI);M.rotateZ(Math.PI),P(M,null,"#7a2a20",0,1.75,x-.005)}},0,0,0,0,U);let L=S?[]:[-1,1].map(x=>{let M=tt(()=>Z(.13,.13,.8,"#22252e",0,-.8,0),.15*x,.82,0,0,U);return M.userData.q=x,M}),T=[-1,1].map(x=>{let M=tt(()=>{Z(.09,.1,.55,D,0,-.55,0),ot(.1,b,0,-.6,0)},.37*x,1.5,0,0,U);return M.userData.q=x,M});return{G:U,kaki:L,tgn:T}}function kt(_,D,U,S,b){let L=tt(()=>{Y(.75,.12,.7,"#8f1d2c",0,.3,0),Y(.75,.85,.12,"#8f1d2c",0,.42,-.36),dt(D,_.kulit||0,{duduk:1,tanpaLengan:1,td:_.tudung?_.tudung===!0?"#F2C230":_.tudung:null,songkok:_.songkok})},U,0,S,b);return[-1,1].forEach(T=>{let x=tt(()=>{Z(.08,.08,.5,D,0,-.25,.22,-1.1),ot(.1,pt[_.kulit||0],0,.12,.5)},.28*T,1.05,.12,0,L);x.userData.q=T,x.userData.f=Pt()*6,Nt.push(x)}),L}function ie(_){Ut=_.cara,Bt&&(c.remove(Bt),Bt.traverse(O=>{O.geometry&&O.geometry.dispose(),O.material&&![w,m,g].includes(O.material)&&O.material.dispose(),O.isInstancedMesh&&O.dispose()})),Bt=new Ae,c.add(Bt),Nt=[],yt=[],At=null,c.background=new Jt(_.w2).multiplyScalar(.55),It=11;let D=_.w1,U=_.w2;tt(()=>{et(24,.3,30,"#e9dcc0",0,-.3,0);for(let O=0;O<12;O++)for(let $=0;$<15;$++)(O+$)%2&&et(2,.01,2,"#dccba6",-11+O*2,0,-14+$*2);Y(3,.04,20,"#F2B705",0,0,5),et(2.4,.05,20,U,0,.001,5),Y(12,.35,5,U,0,0,-8.6),Y(9.6,.35,4.2,U,0,.35,-9),et(9.4,.04,.1,"#F2C230",0,.62,-6.88),et(11.8,.04,.1,"#F2C230",0,.27,-6.08),Y(24,9,.4,"#f4ecda",0,0,-11.6);for(let O=0;O<15;O++)Z(.42,.42,7.2,D,-5.6+O*.8,.7,-11.2);for(let O=0;O<9;O++)ot(.85,"#E0A90E",-5.6+O*1.4,7.9,-11,.55);Y(12.4,.5,.9,U,0,8,-11),et(12.4,.12,.95,"#F2C230",0,8.02,-11),[-7.6,7.6].forEach(O=>[-9,-3.5,2,7.5].forEach($=>{Z(.42,.5,8.4,"#fffaf0",O,0,$),Y(1.3,.4,1.3,"#F2C230",O,0,$),Y(1.3,.35,1.3,"#F2C230",O,8.2,$)})),[_.takhta?[-1.05,1.05]:[0]].flat().forEach(O=>{Y(1.3,.3,1.1,"#F2C230",O,.7,-9.4),Y(1.1,.25,.95,U,O,1,-9.35),Y(1.2,_.takhta?2.3:1.7,.2,"#F2C230",O,1,-9.9),Y(.9,_.takhta?1.7:1.2,.1,U,O,1.35,-9.78),[-1,1].forEach($=>Y(.14,.55,.9,"#F2C230",O+$*.58,1.2,-9.4)),_.takhta&&(ot(.2,"#F2C230",O,3.5,-9.9),[-1,1].forEach($=>ot(.13,"#F2C230",O+$*.5,3.4,-9.9)))}),Y(1.9,.75,.9,"#7a4524",-2.3,0,-4.7),Y(2,.08,1,U,-2.3,.75,-4.7),et(.62,.03,.45,"#ffffff",-2.3,.84,-4.6),et(.5,.012,.04,"#777",-2.3,.87,-4.68),et(.5,.012,.04,"#777",-2.3,.87,-4.6),Z(.05,.07,.16,"#F2C230",-1.75,.83,-4.75),Z(.2,.24,.06,"#333",.5,0,-4),Z(.025,.025,1.2,"#555",.5,.05,-4),ot(.065,"#222",.46,1.3,-3.96),[-1,1].forEach(O=>{Z(.32,.22,.6,"#c8573a",O*5,.35,-7),[[0,1.45,.5],[-.3,1.2,.38],[.3,1.2,.38]].forEach(([$,ct,St])=>ot(St,$?"#ff9ab0":"#fff",O*5+$,ct,-7))})}),_.panji.forEach((O,$)=>{let ct=$%2?1:-1,St=ct*(3.3+Math.floor($/2)*.95);tt(()=>{Z(.05,.05,4,"#d9b13b",0,0,0),ot(.11,"#F2C230",0,4.1,0),O.forEach((G,X)=>{let nt=1.9/O.length;Y(.62,nt,.1,G,.1*ct,1.75+(O.length-1-X)*nt,.06)})},St,.7,-8.2)}),[2.5,-4].forEach(O=>tt(()=>{Z(.04,.04,1.4,"#d9b13b",0,.3,0),Z(1.3,1,.16,"#d9b13b",0,.2,0,0,0,20);for(let $=0;$<10;$++){let ct=$*Math.PI/5;Q(.16,"#fff6c9",Math.cos(ct)*1.2,.5,Math.sin(ct)*1.2)}},0,7,O));let S=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#e9e3cd"],b=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0"],L=_.rakan.length?_.rakan:S;[-1,1].forEach(O=>{for(let $=0;$<5;$++)for(let ct=0;ct<2;ct++){let St=O*(3.1+ct*1.5),G=-1.6+$*1.9,X=Math.floor(Pt()*9),nt=O*.75+Math.PI;if(Ut==="saksi"&&O===1&&$===0&&ct===0){At=kt(_.saya,_.saya.jan?"#1f3a93":"#22252e",St,G,nt);continue}kt({kulit:X%4,tudung:(X+ct)%2?b[X%4]:null,songkok:!((X+ct)%2)&&X%3<2},$<2?L[($*2+ct+(O>0?1:0))%L.length]:S[(X+$)%6],St,G,nt)}});let T=xt({songkok:!0,kulit:1},"#f7f2e2");if(T.G.position.set(2.2,0,-4.6),T.G.rotation.y=-1.15,T.tgn.forEach(O=>{O.rotation.x=-.9}),tt(()=>{Y(.5,.05,.36,U,0,1.12,.62),et(.44,.02,.3,"#fff",0,1.17,.62)},0,0,0,0,T.G),Ut==="ramai"){[-2.6,-1.3,0,1.3,2.6].forEach(($,ct)=>{let St=ct===2?_.saya:{jan:ct%2===0,tudung:ct===0?"#e8a0b4":null,panjang:ct===4,songkok:ct===1,kulit:ct*3%4},G=xt(St,St.jan?["#6B3FA0",0,"#1f3a93",0,"#137a55"][ct]:"#22252e");G.x=$,yt.push(G)});let O=xt(_.ketua,"#22252e");O.G.position.set(-4.4,0,-5.2),O.G.rotation.y=1,At=yt[2].G}else{let O=xt(Ut==="ketua"?_.saya:_.ketua,(Ut==="ketua"?_.saya:_.ketua).jan?"#1f3a93":"#22252e");O.x=0,yt.push(O),Ut==="ketua"&&(At=O.G)}let x=Ut==="ketua"?300:200;wt=new Sn(new Je(.2,.13),new xe({side:Xe}),x),wt.userData.d=[...Array(x)].map(()=>[(Pt()-.5)*13,Pt()*9,-9+Pt()*12,Pt()*6.28,.8+Pt()]);let M=new Jt,k=["#FFE45C","#ffffff",D,U];for(let O=0;O<x;O++)wt.setColorAt(O,M.set(k[O%4]));wt.visible=!1,wt.frustumCulled=!1,Bt.add(wt)}let ht=_=>(_=Math.max(0,Math.min(1,_)),_*_*(3-2*_)),Mt=2.4,bt=6,Ct=8.4,Tt=10.2,Ft=0,Dt=!1,te=new K,Xt=new K;function zt(_,D,U,S,b,L,T){h.position.set(_,D,U),h.fov=T,h.updateProjectionMatrix(),h.lookAt(S,b,L)}function q(_,D){let U=h.aspect<1,S=U?1.25:1,b=Ut==="ramai",L=Ut==="saksi",T=_<Mt&&!b?1:0,x=ht(_/Mt),M=_<Mt?0:_<bt?1:_<Ct&&!b?2:3;M!==$t&&($t=M,i.babak&&i.babak(M)),yt.forEach(($,ct)=>{let St=ht((_-Ct+.4)/.6),G=b?0:ht((_-bt)/.7)*(1-ht((_-Ct+.4)/.6));$.G.position.set($.x-2.3*G,T*Math.abs(Math.sin(_*9))*.05,b?-3.2:9-x*12.3),$.G.rotation.y=Math.PI*(1-St)+0,$.kaki.forEach(rt=>{rt.rotation.x=T*Math.sin(_*9)*.6*rt.userData.q});let X=ht((_-Mt-.4-ct*.06)/.5)*(1-ht((_-bt+.4)/.4)),nt=!b&&_>bt+.7&&_<Ct-.4?1:0,z=_>Ct+.3?Math.sin(Math.min(1,(_-Ct-.3)/.3)*Math.PI/2):0;$.tgn.forEach(rt=>{let j=rt.userData.q<0;rt.rotation.x=-T*Math.sin(_*9)*.5*rt.userData.q-(j?X*2.55+nt*(1.15+Math.sin(D*14)*.06):0)-(b&&_>Ct?1.1:0),rt.rotation.z=rt.userData.q*(.15+(j&&!b?z*(2.4+Math.sin(D*8)*.25):0))+(j?nt*Math.sin(D*14)*.08:0)+(b&&_>Ct?-rt.userData.q*(.3+.25*Math.abs(Math.sin(D*11))):0)})});let k=_>Ct?1:0;Nt.forEach($=>{$.rotation.y=-$.userData.q*(k?.32+.3*Math.abs(Math.sin(D*11+$.userData.f)):.1)}),wt.visible=_>Ct+.3,wt.visible&&(wt.userData.d.forEach(($,ct)=>{let St=(($[1]-(_-Tt)*$[4]*1.4)%9+9)%9;C.compose(y.set($[0]+Math.sin(D*1.5+$[3])*.3,St,$[2]),V.setFromEuler(I.set(D*2+$[3],D*1.4+$[3],0)),R),wt.setMatrixAt(ct,C)}),wt.instanceMatrix.needsUpdate=!0);let O=9-x*12.3;if(_<Mt)if(L)zt(4.6,2.3,.6+1.2*S,0-x*.3,1.5,O-1,U?66:50);else if(b){let $=ht(_/Mt);zt(4.5-$*4,3.2,3.5-$*.5+(S-1)*8,0,1.5,-5,U?58:44)}else zt(2.4-x*1.2,3.1,O+6.2*S,0,1.9,O-5,44);else if(_<bt){let $=ht((_-Mt)/3.4);L&&_>Mt+1.7?zt(5.1,2.15,.9+.6*S,.2,1.55,-4.4,U?58:46):zt((b?1.6:1.1)-$*.7,2.15,(b?-8-(S-1)*7:-6.6-(S-1)*3)+$*.3,0,1.5,-3.2,b?U?62:46:U?54:38)}else if(_<Ct&&!b){let $=ht((_-bt)/2.2);zt(-.3-$*.5,2.7,-6.7-(S-1)*2,-2.3,1.1,-4.1,U?60:44)}else if(L){let $=ht((_-Ct)/1.2);zt(1.35-$*.2,1.75,-3.6-.5*S,3.1,1.1,-1.6,U?52:44)}else{let $=ht((_-Ct)/1.6);zt((1-$)*-1.6,2.3+$*.2,-3.2+((b?6.6:5.4)+$*.4)*S,0,U?1.35:1.5,-3.2,b&&U?52:38)}}let ae=!1,Ht=0,ne=[],Rt=!1,le=!1,Yt={fps:0};function Wt(){!ae&&!s&&Rt&&(ae=!0,requestAnimationFrame(F))}function F(_){if(ae=!1,s)return;let D=_-Ht;if(Ht=_,D>0&&D<400){if(ne.push(D),ne.length>=24){let U=1e3*ne.length/ne.reduce((S,b)=>S+b,0);if(ne=[],Yt.fps=Math.round(U),U<45&&l>1)l=Math.max(1,l-.25),a.setPixelRatio(l);else if(U<12&&l<=1){if(++r===2&&i.perlahan&&(i.perlahan(Yt.fps),s))return}else r=0}}else ne=[];Ft+=Math.min(.05,Math.max(0,D/1e3)),v(),!s&&!document.hidden&&!(n&&Dt)&&Wt()}function v(){q(Ft,Ft),a.render(c,h),Ft>Ct+.2&&!le&&(le=!0,i.tepuk&&i.tepuk()),Ft>=Tt&&!Dt&&(Dt=!0,i.kad())}function J(){let _=e.getBoundingClientRect();s||!_.width||!_.height||(a.setSize(_.width,_.height,!1),h.aspect=_.width/_.height,h.updateProjectionMatrix(),Rt&&(q(Ft,Ft),a.render(c,h)))}let lt=new ResizeObserver(J);return lt.observe(e),J(),document.addEventListener("visibilitychange",Wt),t.addEventListener("webglcontextlost",_=>{_.preventDefault(),!s&&i.hilang&&i.hilang()}),Object.assign(Yt,{pasang:_=>{$t=-1,ie(_),Ft=n?Tt:0,Dt=le=!1,Rt=!0,Ht=0,Wt()},langkau:()=>{Ft<Tt&&(Ft=Tt,Wt())},ke:_=>{Ft=_,Wt()},masa:()=>Ft,mati:()=>{s=!0,lt.disconnect(),document.removeEventListener("visibilitychange",Wt),Bt&&Bt.traverse(_=>{_.geometry&&_.geometry.dispose(),_.material&&_.material.dispose(),_.isInstancedMesh&&_.dispose()}),[w,m,g,p].forEach(_=>_.dispose()),a.dispose()}})}var X_="#111111";function sf(i){let t=i.kanvas,e=i.bekas,n=i.warna||"#C8102E",s=i.warna2||"#F2C230",r=i.saya||{jan:!1,songkok:!0,kulit:0},a=matchMedia("(prefers-reduced-motion: reduce)").matches,o=!1,l=new gn({canvas:t,antialias:!0,powerPreference:"low-power"}),h=Math.min(window.devicePixelRatio||1,2),u=[],f=0;l.setPixelRatio(h);let d=new ln,p=new Le(40,1,.1,200);d.add(new cn(16777215,14203274,2));let w=new $e(16773320,1.8);w.position.set(6,12,9),d.add(w);let m=new Ke(new Uint8Array([120,195,255]),3,1,on);m.needsUpdate=!0;let g=new tn({vertexColors:!0,gradientMap:m}),E=new xe({color:X_,side:Re}),N=new xe({vertexColors:!0}),C=null,V=.05,I=new me,y=new ke,R=new an,H=new K,P=new K(1,1,1);function Y(_,D){let U=new Jt(D),S=_.attributes.position.count,b=new Float32Array(S*3);for(let L=0;L<S;L++)b[L*3]=U.r,b[L*3+1]=U.g,b[L*3+2]=U.b;return _.setAttribute("color",new Ve(b,3)),_}function et(_,D,U,S,b,L,T,x,M,k){I.compose(H.set(S,b,L),y.setFromEuler(R.set(x||0,T||0,M||0)),P),_.applyMatrix4(I),Y(_,U),(k?C.n:C.g).push(_),D&&(D.applyMatrix4(I),C.h.push(D))}let W=(_,D,U,S,b,L,T,x,M,k)=>et(new he(_,D,U),new he(_+V*2,D+V*2,U+V*2),S,b,L+D/2,T,x,M,k),Q=(_,D,U,S,b,L,T,x)=>et(new he(_,D,U),null,S,b,L+D/2,T,x),Z=(_,D,U,S,b,L,T,x)=>et(new he(_,D,U),null,S,b,L+D/2,T,x,0,0,1),ot=(_,D,U,S,b)=>et(new Ne(_,8,6),null,D,U,S,b,0,0,0,1),tt=(_,D,U,S,b,L,T,x,M,k)=>et(new Pe(_,D,U,k||12),new Pe(_+V,D+V,U+V*2,k||12),S,b,L+U/2,T,0,x,M),ut=(_,D,U,S,b,L)=>{let T=new Ne(_,14,10),x=new Ne(_+V,14,10);L&&(T.scale(1,L,1),x.scale(1,L,1)),et(T,x,D,U,S,b)};function st(_,D,U,S,b,L){let T=C;C={g:[],h:[],n:[],t:[]},_();let x=new Ae;return[["g",g],["h",E],["n",N]].forEach(([M,k])=>{C[M].length&&x.add(new de(qe(C[M]),k))}),C.t.forEach(M=>x.add(M)),x.position.set(D||0,U||0,S||0),x.rotation.y=b||0,(L||yt).add(x),C=T,x}function pt(_,D,U,S,b,L,T){let x=document.createElement("canvas"),M=110;x.width=Math.round(_*M),x.height=Math.round(D*M),L(x.getContext("2d"),x.width,x.height);let k=new Cn(x);k.colorSpace=ze,k.anisotropy=4;let O=new de(new Je(_,D),new xe({map:k}));O.position.set(U,S,b),O.rotation.y=T||0,C.t.push(O)}let It=(_,D,U,S,b,L)=>{_.fillStyle=L,_.font=`800 ${b}px PJS, sans-serif`,_.textAlign="center",_.textBaseline="middle",_.fillText(D,U,S)},Pt=["#d9a97e","#c98f62","#e8bd95","#8d5a38"],Bt=7,dt=()=>(Bt=Bt*16807%2147483647)/2147483647,yt;function At(_,D,U){U=U||{};let S=U.duduk?.5:.85;U.duduk?W(.4,.16,.5,"#2b2f3a",0,.42,.22):(tt(.13,.13,.85,"#2b2f3a",-.14,0,0),tt(.13,.13,.85,"#2b2f3a",.14,0,0)),tt(.3,.36,.75,_,0,S,0),U.tanpaLengan||(tt(.09,.09,.55,_,-.4,S+.12,.12,-.5),tt(.09,.09,.55,_,.4,S+.12,.12,-.5)),U.td?(ut(.33,U.td,0,S+1,-.03,1.15),ut(.24,Pt[D],0,S+1.02,.13)):(ut(.27,Pt[D],0,S+1,0,1.1),ut(.275,"#1b1713",0,S+1.12,-.06,.8),U.songkok&&tt(.26,.28,.24,"#15151b",0,S+1.15,0)),Q(.05,.06,.03,"#111",-.09,S+1,U.td?.36:.27),Q(.05,.06,.03,"#111",.09,S+1,U.td?.36:.27)}function Nt(_,D){let U=new Ae;yt.add(U);let S=_.jan,b=Pt[_.kulit||0];st(()=>{tt(.3,.36,.75,D,0,.85,0),S?tt(.36,.46,.85,D,0,.06,0):(tt(.375,.4,.34,"#F2C230",0,.72,0),[0,1,2].forEach(M=>ut(.035,"#F2C230",0,1.2+M*.15,.34))),_.tudung?(ut(.33,_.tudung===!0?"#F2C230":_.tudung,0,1.85,-.03,1.15),ut(.24,b,0,1.87,.13)):(ut(.27,b,0,1.85,0,1.1),ut(.275,_.rambut||"#1b1713",0,1.97,-.06,.8),_.panjang&&ut(.29,_.rambut||"#1b1713",0,1.77,-.12,1.2),_.songkok&&tt(.26,.28,.24,"#15151b",0,2,0));let x=_.tudung?.36:.27;Q(.05,.06,.03,"#111",-.09,1.85,x),Q(.05,.06,.03,"#111",.09,1.85,x);{let M=new Gn(.06,.015,6,10,Math.PI);M.rotateZ(Math.PI),et(M,null,"#7a2a20",0,1.75,x-.005)}},0,0,0,0,U);let L=S?[]:[-1,1].map(x=>{let M=st(()=>tt(.13,.13,.8,"#22252e",0,-.8,0),.15*x,.82,0,0,U);return M.userData.q=x,M}),T=[-1,1].map(x=>{let M=st(()=>{tt(.09,.1,.55,D,0,-.55,0),ut(.1,b,0,-.6,0)},.37*x,1.5,0,0,U);return M.userData.q=x,M});return{G:U,kaki:L,tgn:T}}let wt=["#22252e","#1f3a93","#137a55","#6B3FA0","#8f1d2c","#c8573a","#2f6fae"],Ut=["#F2C230","#f8fafc","#e8a0b4","#7fc6b0","#c9b6f2"],$t=_=>(_=Math.max(0,Math.min(1,_)),_*_*(3-2*_)),xt={},kt="",ie=0,ht=null;function Mt(_,D,U,S,b){b=b||{};let L=_%3===1?Ut[_%5]:null;return st(()=>{b.kerusi&&(W(.7,.1,.65,b.kerusi,0,.32,0),W(.7,.8,.1,b.kerusi,0,.42,-.34)),At(b.baju||wt[_%7],_%4,{duduk:!!b.kerusi,td:L,songkok:!L&&_%4===0,tanpaLengan:!!b.tanpa})},D,b.y||0,U,S)}function bt(_,D,U,S){return b=>st(()=>{tt(.09,.1,.5,U,0,0,0),ut(.11,Pt[D%4],0,.56,0)},.37*_,S,0,0,b)}function Ct(_,D,U,S){st(()=>{W(1.1,1.05,.7,"#7a4524",0,0,0),W(1.25,.1,.85,S,0,1.05,0),Z(.7,.45,.02,S,0,.35,.37),tt(.02,.02,.35,"#333",.2,1.15,.1),ut(.06,"#111",.2,1.52,.1)},_,0,D,U)}function Tt(_,D,U,S,b,L,T,x,M){st(()=>{W(_+.3,D+.3,.12,"#111",0,0,-.1),pt(_,D,0,D/2+.15,.02,(k,O,$)=>{k.fillStyle=x,k.fillRect(0,0,O,$),k.fillStyle="#F2C230",k.fillRect(0,$*.86,O,$*.05),It(k,i.logo||"",O/2,$*.45,Math.min($*.5,O/Math.max(3,String(i.logo||"").length)*1.3),"#fff")})},U,S,b,M)}function Ft(_,D,U,S){ht=new Sn(new Je(.2,.13),new xe({side:Xe}),_),ht.userData.d=[...Array(_)].map(()=>[(dt()-.5)*D,dt()*8,S+dt()*U,dt()*6.28,.8+dt()]);for(let b=0;b<_;b++)ht.setColorAt(b,new Jt(["#F2C230","#C8102E","#1f3a93","#159a50","#fff"][b%5]));ht.visible=!1,ht.frustumCulled=!1,yt.add(ht)}let Dt={pidato(){st(()=>{Q(26,.3,30,"#e8d6b0",0,-.3,0),W(16,.6,6,"#8f1d2c",0,0,-9),Q(15.8,.05,.12,"#F2C230",0,.5,-5.95),W(26,9,.4,"#f4ecda",0,0,-12.2),[-10,-8.6,8.6,10].forEach(D=>tt(.45,.5,8.6,"#fffaf0",D,0,-11)),[-6.8,6.8].forEach(D=>{W(1.1,2.4,1,"#22252e",D,.6,-7.2),ut(.34,"#555",D,2.1,-6.75),ut(.34,"#555",D,1.3,-6.75)})},0,0,0),Tt(10,3.6,0,3,-11.7,"","",n),st(()=>{[-3.6,-2.4,2.4,3.6].forEach((D,U)=>Xt(D,U))},0,.6,-9.6);let _=st(()=>{},0,.6,0);zt(_,0,-7.6,"#F2C230"),xt.saya=Nt(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(0,.6,-8.5),xt.baris=[];for(let D=0;D<6;D++)xt.baris.push(st(()=>{for(let U=0;U<9;U++){let S=-6.4+U*1.6+D%2*.5;te(D*9+U,S,0,Math.PI,"#8f1d2c")}},0,0,-3.4+D*1.7));xt.bendera=[...Array(16)].map((D,U)=>st(()=>{tt(.03,.03,1.5,"#7a4524",0,0,0),W(.75,.45,.05,U%2?"#C8102E":"#F2C230",.4,1.05,0)},-6+U%8*1.7,1,-3+Math.floor(U/8)*3.4+U%3*.5)),Ft(180,14,14,-8)},baris(){st(()=>{Q(26,.3,24,"#dfe6ef",0,-.3,0);for(let _=0;_<13;_++)for(let D=0;D<12;D++)(_+D)%2&&Q(2,.01,2,"#cfd8e4",-12+_*2,0,-11+D*2);W(26,7,.4,"#fffdf0",0,0,-5.2),W(26,.5,.5,"#C8102E",0,6.4,-5),[-9,-3,3,9].forEach(_=>{W(2.6,3,.15,"#111",_,2,-4.95),Z(2.3,2.7,.1,"#bfe3ff",_,2.15,-4.85)}),tt(.5,.4,.7,"#c8573a",-8,0,-3.6),ut(.8,"#137a55",-8,1.3,-3.6),tt(.5,.4,.7,"#c8573a",9,0,-3.6),ut(.8,"#137a55",9,1.3,-3.6)},0,0,0),xt.saya=Nt(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(-2.4,0,0),xt.saya.G.rotation.y=Math.PI/2,xt.q=[...Array(7)].map((_,D)=>{let U=Nt({jan:D%3===1,tudung:D%3===1?Ut[D%5]:null,songkok:D%3===0,kulit:D%4,panjang:!1},D%3===1?["#6B3FA0","#137a55"][D%2]:wt[D]);return U.no=D,U.G.rotation.y=-Math.PI/2,U}),xt.idx=0,xt.geser=1,Ft(60,8,4,-2)},kira(){st(()=>{Q(26,.3,26,"#3a3150",0,-.3,0),W(18,.5,9,"#4a3f66",0,0,-5),W(26,10,.4,"#241d38",0,0,-10);for(let _=0;_<9;_++)Z(.12,9,.05,_%2?"#F2C230":"#C8102E",-12+_*3,.5,-9.7);[-9,9].forEach(_=>{tt(.1,.1,7,"#888",_,0,-2),W(1,.7,.7,"#22252e",_,6.8,-2)})},0,0,0),Tt(9,2.4,0,6,-9.4,"","",n),xt.tiang=[-4.6,0,4.6].map((_,D)=>st(()=>W(2.2,1,1.6,["#1f3a93","#F2C230","#137a55"][D],0,0,0),_,.5,-6.6)),xt.calon=[-4.6,0,4.6].map((_,D)=>{let U=Nt(D===1?r:D?{jan:!0,tudung:"#7fc6b0",kulit:2}:{jan:!1,kulit:1},["#22252e",r.jan?"#6B3FA0":"#1f3a93","#137a55"][D]);return U.G.position.set(_,1.5,-6.6),U}),xt.peti=[-4.6,0,4.6].map((_,D)=>st(()=>{W(1.5,.1,1.1,"#fff",0,.75,0),[-.6,.6].forEach(U=>W(.12,.75,.9,"#777",U,0,0)),W(1,.9,.8,["#8fb0e8","#ffe9a0","#9fdcbc"][D],0,.85,0),W(1.1,.12,.9,"#111",0,1.75,0)},_,.5,-2.6)),xt.kertas=[...Array(18)].map((_,D)=>st(()=>Q(.4,.03,.3,"#ffffff",0,0,0),0,-5,0)),Ft(260,16,12,-10)},cawangan(){st(()=>{Q(15,.3,16,"#d9b98a",0,-.3,0);for(let _=0;_<15;_++)Q(.03,.01,16,"#b8935f",-7+_,0,0);W(15,5.4,.3,"#bfe3d2",0,0,-6.2),W(.3,5.4,16,"#cdeadd",-7.5,0,0),[-4.6,4.6].forEach(_=>{W(2.2,1.9,.12,"#7a4524",_,2.1,-6),Z(1.9,1.6,.1,"#cfeeff",_,2.25,-5.95),W(.08,1.6,.14,"#7a4524",_,2.25,-5.9)}),W(4.6,.9,1.3,"#C8102E",0,0,-4),W(4.8,.1,1.5,"#fff",0,.9,-4),[-1.4,1.4].forEach(_=>{tt(.09,.11,.3,"#cfeeff",_,1,-3.7)}),Q(.6,.03,.45,"#fff",0,1.01,-3.8),W(1.2,.9,.7,"#7a4524",6,0,-5),tt(.25,.3,.6,"#c9c9d2",6,.9,-5)},0,0,0),Tt(5.4,1.5,0,3.4,-5.9,"","",n),xt.kipas=st(()=>{tt(.06,.06,.9,"#555",0,0,0),tt(.25,.25,.16,"#777",0,-.12,0),[0,1,2].forEach(_=>W(1.7,.05,.34,"#f2f2f2",Math.cos(_*2.09)*.95,-.08,Math.sin(_*2.09)*.95,-_*2.09))},0,5,.2),xt.saya=Nt(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(0,0,-5),[-1.5,1.5].forEach((_,D)=>Mt(D+1,_,-5,0,{})),xt.ahli=[];for(let _=0;_<3;_++)for(let D=0;D<5;D++){let U=_*5+D,S=wt[U*3%7],b=Mt(U,-3.6+D*1.8,-1+_*1.9,Math.PI,{kerusi:["#d8263b","#2f6fae","#159a50"][_],baju:S,tanpa:1}),L=st(()=>{tt(.09,.1,.5,S,0,0,0),ut(.11,Pt[U%4],0,.55,0)},-.36,1.1,0,0,b),T=st(()=>{tt(.09,.09,.5,S,0,0,0)},.36,.7,.1,0,b),x=st(()=>{W(.16,.3,.08,"#FFE45C",0,.22,0),W(.16,.13,.08,"#FFE45C",0,0,0)},0,2.6,0,0,b);xt.ahli.push({g:b,a:L,p:x})}xt.angkat=[2,6,13]},debat(){st(()=>{Q(24,.3,26,"#d7dfe9",0,-.3,0),W(14,.4,6,"#1f2a44",0,0,-6),Q(13.8,.05,.1,"#F2C230",0,.33,-2.95),W(24,8.5,.4,"#e9eef6",0,0,-9.4)},0,0,0),st(()=>{W(5.4,5.6,.15,"#137a55",-3.4,1.1,-9.1),W(5.4,5.6,.15,"#C8102E",3.4,1.1,-9.1)}),st(()=>{pt(3.4,3.4,0,0,0,(_,D,U)=>{_.fillStyle="#111",_.beginPath(),_.arc(D/2,U/2,D*.49,0,7),_.fill(),_.fillStyle="#FFE45C",_.beginPath(),_.arc(D/2,U/2,D*.43,0,7),_.fill(),It(_,"VS",D/2,U/2+8,U*.42,"#111")}),C.t[0].material.transparent=!0},0,4.4,-8.6),[[-3.2,1,"#159a50"],[3.2,-1,"#e0364c"]].forEach(([_,D,U])=>{st(()=>{W(1.1,1.05,.7,"#7a4524",0,.4,0),W(1.25,.1,.85,U,0,1.45,0),Z(.7,.45,.02,U,0,.75,.37)},_+D*.85,0,-4.8,D*.75)}),xt.saya=Nt(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(-3.2,.4,-5.3),xt.saya.G.rotation.y=.75,xt.lawan=Nt({jan:!1,kulit:2},"#6b1420"),xt.lawan.G.position.set(3.2,.4,-5.3),xt.lawan.G.rotation.y=-.75,xt.ahli=[];for(let _=0;_<4;_++)for(let D=0;D<8;D++){let U=-5.6+D*1.6+_%2*.3;xt.ahli.push({g:Mt(_*8+D,U,-.4+_*1.6,Math.PI,{kerusi:"#39445e"}),x:U})}xt.kad=st(()=>{Z(1.2,.8,.06,"#fff",0,0,0)},0,-9,0),Ft(120,10,8,-7)},pau(){st(()=>{tt(19,19,.3,"#2a2440",0,-.3,0,0,0,40),W(13,.8,5,"#8f1d2c",0,0,-11),Q(12.8,.06,.12,"#F2C230",0,.68,-8.45),W(20,11,.4,"#1b1630",0,0,-14),[-7.6,7.6].forEach(_=>{W(3.4,5.4,.2,"#C8102E",_,2.2,-13.6),Z(3,.25,.1,"#F2C230",_,3,-13.4)})},0,0,0),Tt(9.6,4,0,3,-13.5,"","",n),Ct(0,-9.4,0,"#F2C230"),xt.saya=Nt(r,r.jan?"#6B3FA0":"#1f3a93"),xt.saya.G.position.set(0,.8,-10.3),st(()=>{[-4.4,-3.2,-2,2,3.2,4.4].forEach((_,D)=>te(D+2,_,0,0,"#F2C230"))},0,.8,-11.6),xt.blok=[];for(let _=0;_<2;_++)for(let D=0;D<3;D++){let U=(D-1)*6.2,S=-4.4+_*6.2,b=new xe({color:"#8a8f99"}),L=new de(new he(5.6,.14,5.4),b);L.position.set(U,.02,S),yt.add(L);let T=st(()=>{for(let M=0;M<4;M++)for(let k=0;k<5;k++)te(M*5+k+_*7+D*3,-2.1+k*1.05,-1.9+M*1.25,Math.PI,"#4a3f66")},U,.1,S),x=st(()=>{for(let M=0;M<4;M++)for(let k=0;k<5;k++)(M*3+k)%4&&(tt(.07,.08,.6,wt[(M+k)%7],-2.35+k*1.05,1.1,-1.9+M*1.25),ut(.1,Pt[k%4],-2.35+k*1.05,1.75,-1.9+M*1.25))},U,.1,S);x.visible=!1,xt.blok.push({g:T,lampu:b,tg:x,st:0})}Ft(260,20,18,-10)}};function te(_,D,U,S,b){let L=C,T=_%3===1?Ut[_%5]:null;C={g:[],h:[],n:[],t:[]},W(.7,.1,.65,b,0,.32,0),W(.7,.8,.1,b,0,.42,-.34),At(wt[_*5%7],_%4,{duduk:!0,td:T,songkok:!T&&_%4===0});let x=new me().makeRotationY(S).setPosition(D,0,U);[...C.g,...C.h].forEach(M=>M.applyMatrix4(x)),L.g.push(...C.g),L.h.push(...C.h),C=L}function Xt(_,D){te(D+5,_,0,0,"#F2C230")}function zt(_,D,U,S){let b=yt;yt=_,Ct(D,U,0,S),yt=b}let q={sorak:0,lompat:0,pusing:0,putusan:null,nilai:0,kira:0};function ae(_,D){q.sorak=Math.max(0,q.sorak-D*.35);let U=q.sorak,S=p.aspect<1,b=(L,T,x)=>{L.tgn.forEach(M=>{M.rotation.x=M.userData.q===T||T===0?x:0})};if(kt==="pidato")xt.baris.forEach((L,T)=>{L.position.y=Math.abs(Math.sin(_*9+T))*.28*U}),xt.bendera.forEach((L,T)=>{L.rotation.z=Math.sin(_*7+T)*.45*(.15+U),L.position.y=U>.05?1:-3}),b(xt.saya,0,-.9-Math.sin(_*3)*.3-U*1.4),Ht(Math.sin(_*.18)*1.6,3.7,S?7.4:5.4,0,1.9,-9,S?54:44);else if(kt==="baris")xt.geser=Math.min(1,xt.geser+D*1.6),xt.q.forEach((L,T)=>{let x=T-xt.idx+(1-$t(xt.geser)),M=-.9+x*1.7,k=0;x<0&&(M=-.9+x*1.2,k=-x*2.6,L.G.rotation.y=-Math.PI/2-.8),L.G.position.set(M,Math.abs(Math.sin(_*9))*.06*(xt.geser<1?1:0),k),L.kaki.forEach(O=>{O.rotation.x=xt.geser<1?Math.sin(_*9)*.5*O.userData.q:0}),L.G.visible=x>-2,L.tgn.forEach(O=>{O.rotation.x=Math.abs(x)<.1&&O.userData.q>0?-1.35+Math.sin(_*9)*.1*(U>0?1:0):0})}),b(xt.saya,-1,-1.35+(U>0?Math.sin(_*9)*.12:0)),Ht(-.7+Math.sin(_*.2)*.3,2.2,S?8.6:6.4,-.6,1.55,0,S?46:42);else if(kt==="kira"){let L=q.nilai;(q.tinggi||[.62,1,.8]).forEach((M,k)=>{let O=.2+$t(L)*M*3.4+(L>.1&&L<1?Math.sin(_*5+k*2)*.06:0);xt.tiang[k].scale.y=O,xt.calon[k].G.position.y=.5+O}),xt.kertas.forEach((M,k)=>{let O=(_*.7+k/18)%1,$=[-4.6,0,4.6][k%3];M.visible=L>0&&L<1,M.position.set($+Math.sin(k*7)*.3*O,2.4+O*2.2,-2.6-O*3),M.rotation.set(O*5,k,O*3)});let T=L>=1,x=q.juara==null?1:q.juara;T&&!q.sudah&&(q.sudah=1,q.sorak=1),xt.calon.forEach((M,k)=>b(M,0,T&&k===x?-2.8:0)),Ht(Math.sin(_*.2)*1.2,3.6+L*.6,S?14.5:7.5,0,(S?1.6:2.7)+L*.5,-6,S?48:42),T&&x===1&&(q.sorak=Math.max(q.sorak,.5))}else if(kt==="cawangan")xt.kipas.rotation.y=_*7,xt.ahli.forEach((L,T)=>{let x=xt.angkat.indexOf(T)>=0;L.a.position.y=1.1+(x?.28+Math.sin(_*6+T)*.05:-.42),L.p.visible=x,L.p.position.y=2+Math.sin(_*4+T)*.08,L.g.position.y=x?.06:Math.max(0,q.panas||0)*Math.abs(Math.sin(_*8+T))*.12}),b(xt.saya,1,-1.1-Math.sin(_*2)*.15),Ht(S?1.2+Math.sin(_*.2)*.4:2,S?4.5:4,S?9:7.2,0,S?-.3:1.2,-2.4,S?50:44);else if(kt==="debat"){let L=q.giliran||0;xt.ahli.forEach((T,x)=>{let M=x*7919%100/100<.5+(q.nilai||0)/200;T.g.position.y=U*Math.abs(Math.sin(_*9+x))*.3*(q.nilai>=0===M?1:.15)}),b(xt.saya,0,-.9-(L===1?.8+Math.sin(_*8)*.3:0)),b(xt.lawan,0,-.9-(L===2?.8+Math.sin(_*8)*.3:0)),xt.lawan.G.position.y=.4+(L===2?Math.abs(Math.sin(_*8))*.08:0),xt.saya.G.position.y=.4+(L===1?Math.abs(Math.sin(_*8))*.08:0),Ht((q.nilai||0)*-.012+Math.sin(_*.2)*.4,3.3,S?10:6.2,0,S?1.1:2.1,-6,S?50:44)}else kt==="pau"&&(xt.blok.forEach((L,T)=>{L.lampu.color.set(["#8a8f99","#22b463","#e0364c"][L.st]),L.tg.visible=q.undi&&L.st===1,L.tg.position.y=.1+Math.sin(_*6+T)*.06,L.g.position.y=.1+U*Math.abs(Math.sin(_*9+T))*.2*(L.st===1?1:0)}),b(xt.saya,0,-.9-Math.sin(_*2.4)*.5),Ht(Math.sin(_*.16)*2,S?9:7.4,S?14.5:10.5,0,S?-1.8:1.2,-6.5,S?54:44));ht&&(ht.visible=U>.35,ht.visible&&(ht.userData.d.forEach((L,T)=>{let x=((L[1]-_*L[4]*1.5)%8+8)%8;I.compose(H.set(L[0],x,L[2]),y.setFromEuler(R.set(_*2+L[3],_+L[3],0)),P),ht.setMatrixAt(T,I)}),ht.instanceMatrix.needsUpdate=!0))}function Ht(_,D,U,S,b,L,T){p.position.set(_,D,U),p.fov=T,p.updateProjectionMatrix(),p.lookAt(S,b,L)}function ne(_){yt&&(d.remove(yt),yt.traverse(D=>{D.geometry&&D.geometry.dispose()})),yt=new Ae,d.add(yt),xt={},ht=null,Bt=7,kt=_,Object.assign(q,{sorak:0,nilai:0,undi:0,giliran:0,sudah:0,panas:0,tinggi:null,juara:null}),d.background=new Jt({pidato:"#f3dfb6",baris:"#e9f1f8",kira:"#1b1630",cawangan:"#cdeadd",debat:"#dbe5f1",pau:"#120e22"}[_]),Dt[_]()}let Rt=0,le=0,Yt=!1,Wt={st:q,pasang:_=>{ne(_),F()},get A(){return xt},sorak:_=>{q.sorak=Math.max(q.sorak,_),F()},minta:F,ke:_=>{le=_,ae(_,.001),l.render(d,p)},mati:()=>{o=!0,lt.disconnect(),document.removeEventListener("visibilitychange",F),yt&&yt.traverse(_=>{_.geometry&&_.geometry.dispose(),_.material&&_.material.dispose(),_.isInstancedMesh&&_.dispose()}),[g,E,N,m].forEach(_=>_.dispose()),l.dispose(),l.forceContextLoss&&l.forceContextLoss()}};function F(){!Yt&&!o&&kt&&(Yt=!0,requestAnimationFrame(J))}function v(){let _=e.getBoundingClientRect();o||!_.width||!_.height||(l.setSize(_.width,_.height,!1),p.aspect=_.width/_.height,kt&&(ae(le,.001),l.render(d,p)))}function J(_){if(Yt=!1,o)return;let D=_-Rt,U=Math.min(.05,Math.max(0,D/1e3));if(Rt=_,le+=U,D>0&&D<400&&(u.push(D),u.length>=24)){let S=1e3*u.length/u.reduce((b,L)=>b+L,0);u=[],S<40&&h>.8?(h=Math.max(.75,h*.75),l.setPixelRatio(h),v()):S<12&&++f>=3&&i.perlahan&&i.perlahan(S)}ae(le,U),l.render(d,p),!document.hidden&&(!a||q.sorak>0||kt==="kira"&&q.nilai<1)&&F()}let lt=new ResizeObserver(v);return lt.observe(e),v(),document.addEventListener("visibilitychange",F),t.addEventListener("webglcontextlost",_=>{_.preventDefault(),!o&&i.hilang&&i.hilang()}),Wt}var Zo=.42,Ko=6.6,Jo=1.35,rf=1.05,Ir=6,Yo=1118481,q_=["#e0ac7e","#c98f62","#a86f45","#f0c9a0","#8a5636"];function of(i){let t=Math.PI/Ir,e=c=>Math.max(1,Math.round(((Ko+c*Jo)*t-rf)/.82))*Ir,n=1,s=e(0);for(;s<i&&n<12;)s+=e(n),n++;let r=[],a=i;for(let c=0;c<n;c++){let h=c===n-1?a:Math.min(a,Math.round(i*e(c)/s));r.push(h),a-=h}let o=[],l=[2,3,1,4,0,5];return r.forEach((c,h)=>{let u=Ko+h*Jo,f=rf/u,d=Array(Ir).fill(Math.floor(c/Ir));for(let p=0;p<c%Ir;p++)d[l[p]]++;d.forEach((p,w)=>{for(let m=0;m<p;m++){let g=w*t+f/2+(t-f)*(m+.5)/p;o.push({t:g,r:u,x:-u*Math.cos(g),z:u*Math.sin(g),y:h*Zo})}})}),o.sort((c,h)=>c.t-h.t||h.r-c.r),{pos:o,baris:n,luar:Ko+(n-1)*Jo+.9}}var af=i=>(i*2654435761>>>0)/4294967296;function Y_(i){let t=i.kanvas,e=i.bekas,n=i.label,s=new gn({canvas:t,antialias:!0,powerPreference:"low-power"}),r=Math.min(window.devicePixelRatio||1,2),a=r,o=r;s.setPixelRatio(o);let l=new ln,c=new Le(42,1,.1,250),h=new ii(c,t);h.enablePan=!1,h.maxPolarAngle=1.45,h.minDistance=.3,h.maxDistance=110,t.style.touchAction="pan-y",l.add(new cn(16777215,14272394,2.1));let u=new $e(16777215,1.7);u.position.set(-8,20,12),l.add(u);let f=new Ke(new Uint8Array([150,215,255]),3,1,on);f.needsUpdate=!0;let d=v=>new tn({color:v,gradientMap:f}),p=new xe({color:Yo,side:Re}),w=new Ti({color:Yo}),m=null,g=null,E=[],N=null,C=15.6,V=!1,I="dewan",y=[],R=!1,H=0,P=[],Y=0,et=0,W=null,Q=0,Z=0,ot=0,tt=!1,ut=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches,st=new me,pt=new K,It=new K(1,1,1),Pt=new K(1e-4,1e-4,1e-4),Bt=new K(0,1,0),dt=new Jt,yt=new Jt("#fffdf0");function At(v){v.traverse(J=>{J.geometry&&J.geometry.dispose(),J.material&&J.material!==p&&J.material!==w&&J.material.dispose(),J.isInstancedMesh&&J.dispose()}),l.remove(v)}function Nt(v,J,lt,_,D,U,S){let b=new de(new he(v,J,lt),d(_)),L=new de(new he(v+.1,J+.1,lt+.1),p);b.position.set(D,U,S),L.position.copy(b.position),m.add(b,L)}function wt(v){let J=C+4.4,lt=new de(new Pe(J,J,.3,64),d("#fffdf0"));lt.position.y=-.2,m.add(lt),lt=new de(new Pe(J+.25,J+.25,.3,64),new xe({color:Yo})),lt.position.y=-.32,m.add(lt);for(let U=1;U<v;U++){let S=new wi,b=.06;S.absarc(0,0,C,-b,Math.PI+b,!1),S.absarc(0,0,Ko+U*Jo-.72,Math.PI+b,-b,!0);let L=new Ei(S,{depth:Zo,bevelEnabled:!1,curveSegments:36});L.rotateX(Math.PI/2),lt=new de(L,d(U%2?"#fff2a8":"#fffdf0")),lt.position.y=U*Zo;let T=new Hi(new sr(L,40),w);T.position.y=U*Zo,m.add(lt,T)}Nt(9,.5,4,"#fff2a8",0,.2,-5.2),Nt(5.4,.5,2.8,"#fffdf0",0,.7,-5.6),Nt(3.2,1.3,.7,"#9b5a2c",0,1.6,-4.9),Nt(1.5,3,.35,"#C8102E",0,2.4,-6.7),Nt(3.4,.8,1.6,"#9b5a2c",0,.45,.4),Nt(2.4,.16,.16,"#F2B705",0,1,.4),Nt(13,5.4,.3,"#fffdf0",0,2.5,-8.2);let _=new de(new Wi(.36,.7,3,10),d("#222")),D=new de(new Ne(.3,14,10),d("#c98f62"));_.position.set(0,1.7,-5.9),D.position.set(0,2.6,-5.9),m.add(_,D)}function Ut(v,J,lt){let _=new Sn(v,J,lt);return _.frustumCulled=!1,m.add(_),_}function $t(v,J,lt,_,D,U){pt.set(lt.x+Math.sin(lt.ry)*D,lt.y+_,lt.z+Math.cos(lt.ry)*D),st.compose(pt,lt.q,U),v.setMatrixAt(J,st)}function xt(v,J){let lt=E[v],_=lt.naik*.55,D=V&&lt===N?Pt:It,U=g;$t(U.badan,v,lt,.62+_,0,D),$t(U.badanO,v,lt,.62+_,0,D),$t(U.kep,v,lt,1.28+_,0,D),$t(U.kepO,v,lt,1.28+_,0,D),J&&($t(U.ker,v,lt,.55,-.34,D),$t(U.meja,v,lt,.28,.5,D),$t(U.perabot,v,lt,0,0,D)),dt.set(lt.warna),lt.padam&&dt.lerp(yt,.72),U.badan.setColorAt(v,dt),U.ker.setColorAt(v,dt),dt.set(lt.kulit),lt.padam&&dt.lerp(yt,.6),U.kep.setColorAt(v,dt)}function kt(v){Object.keys(g).forEach(J=>{let lt=g[J];(v||!/^(ker|meja|perabot)$/.test(J))&&(lt.instanceMatrix.needsUpdate=!0,lt.boundingSphere=null),lt.instanceColor&&(lt.instanceColor.needsUpdate=!0)}),bt()}let ie="";function ht(v){let J=JSON.stringify(v);if(J===ie){bt();return}ie=J,zt(),m&&At(m),m=new Ae,l.add(m),V=!1;let lt=v.jumlah,_=of(lt);C=_.luar,wt(_.baris),E=[],N=null;let D=0;v.blok.forEach(S=>{for(let b=0;b<S.n&&D<lt;b++,D++){let L=_.pos[D],T=Math.atan2(-L.x,-L.z),x=!!v.anda&&v.anda.i===D,M={...L,i:D,ry:T,q:new ke().setFromAxisAngle(Bt,T),blok:S.nama,warna:x?"#FFC107":S.warna,warnaB:S.warna,kj:x?!!v.anda.kj:D<v.kj,me:x,nama:x?v.anda.nama:"",kulit:q_[Math.floor(af(D+1)*5)],naik:0,padam:!1};x&&(N=M),E.push(M)}});let U=E.length;if(g={badan:Ut(new Wi(.25,.42,2,8),d("#fff"),U),badanO:Ut(new Wi(.3,.42,2,8),p,U),kep:Ut(new Ne(.21,10,7),d("#fff"),U),kepO:Ut(new Ne(.255,10,7),p,U),ker:Ut(new he(.66,.85,.12),d("#fff"),U),meja:Ut(new he(.78,.5,.3),d("#c98a4b"),U),perabot:Ut(qe([new he(.75,.94,.21).translate(0,.55,-.34),new he(.86,.58,.38).translate(0,.28,.5)]),p,U)},E.forEach((S,b)=>xt(b,!0)),N){let S=new xe({color:Yo}),b=new de(new Gn(.62,.1,8,28),S),L=new de(new Xi(.3,.6,4),S);b.rotation.x=Math.PI/2,L.rotation.x=Math.PI,b.position.set(N.x,N.y+.06,N.z),L.position.set(N.x,N.y+2.5,N.z),N.tanda=[b,L],m.add(b,L)}kt(!0),Xt(I==="anda"&&!N?"dewan":I,!0)}function Mt(v){v!==o&&(o=v,s.setPixelRatio(v))}function bt(){!R&&!tt&&(R=!0,requestAnimationFrame(Ct))}function Ct(v){R=!1,!(tt||!t.isConnected||!e.clientWidth)&&(y=y.filter(J=>J(v)!==!0),Mt(a),s.render(l,c),Ft(),Tt(v),clearTimeout(ot),a<r&&!y.length&&(ot=setTimeout(()=>{!tt&&!R&&e.clientWidth&&(Mt(r),s.render(l,c))},300)),y.length&&bt())}function Tt(v){let J=v-H;if(H=v,J>250||J<=0){P=[];return}if(P.push(J),P.length<24)return;let lt=1e3*P.length/P.reduce((_,D)=>_+D,0);P=[],lt<45&&a>1?a=Math.max(1,a-.25):lt<15&&a<=1?++et===2&&i.perlahan&&i.perlahan(Math.round(lt)):et=0,F.fps=Math.round(lt)}function Ft(){if(n){if(!N||V){n.hidden=!0;return}pt.set(N.x,N.y+3,N.z).project(c),n.hidden=pt.z>1||Math.abs(pt.x)>1||Math.abs(pt.y)>1,n.style.transform=`translate(${(pt.x+1)/2*e.clientWidth}px,${(1-pt.y)/2*e.clientHeight}px) translate(-50%,-100%)`}}h.addEventListener("change",bt);function Dt(v){if(v==="anda"&&N){let D=new K(-N.x,0,-N.z).normalize();return[new K(N.x,N.y+2.45,N.z),new K(N.x,N.y+2.29,N.z).addScaledVector(D,.5),62]}if(v==="speaker")return[new K(0,6.2,-7.4),new K(0,1.6,6),68];let J=Math.atan(Math.tan(21*Math.PI/180)*c.aspect),lt=Math.max(.75,C/15.6),_=Math.max((C+1)/Math.tan(J),36*lt);return[new K(0,_*.74,3*lt+_*.67),new K(0,.5,3.4*lt),42]}function te(v){!N||V===v||(V=v,N.tanda.forEach(J=>{J.visible=!v}),xt(N.i,!0),kt(!0))}function Xt(v,J){I=v;let lt=++Z,[_,D,U]=Dt(v),S=c.position.clone(),b=h.target.clone(),L=c.fov,T=0;h.enabled=!1,te(!1);let x=k=>{c.position.lerpVectors(S,_,k),h.target.lerpVectors(b,D,k),c.fov=L+(U-L)*k,c.updateProjectionMatrix(),c.lookAt(h.target)},M=()=>{h.enabled=!0,h.update(),v==="anda"&&te(!0),bt()};if(J||ut){x(1),M();return}y.push(k=>{if(lt!==Z)return!0;T=T||k;let O=Math.min(1,(k-T)/1e3);if(x(O<.5?4*O*O*O:1-Math.pow(-2*O+2,3)/2),O>=1)return M(),!0}),bt()}function zt(){Q++,W=null,g&&E.some(v=>v.naik||v.padam)&&(E.forEach((v,J)=>{v.naik=0,v.padam=!1,xt(J)}),kt())}function q(v,J,lt){zt();let _=Q,D=E.length,U=ut?1:4200,S=0,b=E.map(x=>[x.i,(x.me?-9:0)+(x.kj?0:5)+af(x.i+7)]).sort((x,M)=>x[1]-M[1]),L=new Array(D).fill(!1);b.slice(0,v.sokong).forEach(x=>{L[x[0]]=!0});let T=x=>{let M=0,k=0,O=!1;E.forEach(($,ct)=>{let St=Math.max(0,Math.min(1,(x-ct/D)*14));St>0&&(L[ct]?M++:k++);let G=L[ct]?St:0,X=!L[ct]&&St>.5;(G!==$.naik||X!==$.padam)&&($.naik=G,$.padam=X,xt(ct),O=!0)}),O&&kt(),J(M,k)};W=()=>{W=null,Q++,T(2),lt&&lt()},Xt("dewan",!0),y.push(x=>{if(_!==Q)return!0;S=S||x;let M=(x-S)/U;if(M>1.08)return W(),!0;T(M)}),bt()}let ae=new pi,Ht=new Lt,ne=null;t.addEventListener("pointerdown",v=>{ne=[v.clientX,v.clientY]}),t.addEventListener("pointercancel",()=>{ne=null}),t.addEventListener("pointerup",v=>{if(!ne||!g||Math.hypot(v.clientX-ne[0],v.clientY-ne[1])>8)return;let J=t.getBoundingClientRect();Ht.set((v.clientX-J.left)/J.width*2-1,1-(v.clientY-J.top)/J.height*2),ae.setFromCamera(Ht,c);let lt=ae.intersectObjects([g.badanO,g.kepO,g.perabot],!1)[0];i.ketik&&i.ketik(lt?E[lt.instanceId]:null)}),e.addEventListener("wheel",v=>{v.ctrlKey||v.stopPropagation()},{capture:!0,passive:!0}),t.addEventListener("webglcontextlost",v=>{v.preventDefault(),!tt&&i.hilang&&i.hilang()});let Rt=0,le=0;function Yt(){let v=e.clientWidth,J=e.clientHeight;!v||!J||((v!==Rt||J!==le)&&(Rt=v,le=J,s.setSize(v,J,!1),c.aspect=v/J,c.updateProjectionMatrix(),Xt(I,!0)),bt())}let Wt=new ResizeObserver(Yt);Wt.observe(e);let F={data:ht,ke:Xt,undi:q,batalUndi:zt,langkau:()=>{W&&W()},saiz:Yt,fps:0,latar:v=>{l.background=new Jt(v),bt()},ahli:()=>E,skrin:v=>{let J=E[v];return pt.set(J.x,J.y+1.2,J.z).project(c),[(pt.x+1)/2*e.clientWidth,(1-pt.y)/2*e.clientHeight]},mati:()=>{tt=!0,Wt.disconnect(),h.dispose(),m&&At(m),s.dispose()}};return F}window.NusaDewan3DEnjin={buat:Y_,susun:of,buatUndi:Ku,buatPejabat:$u,buatCeramah:Qu,buatGelaran:ef,buatSumpah:nf,buatMini:sf};})();
